import { lookup } from './sparse.js';

// The grid is X-fastest. 0 is always air. A positive ID means one exact
// (source material, sRGB, opacity) tuple, shared by preview and RBXMX.
export const MIN_RESOLUTION = 8,
  MAX_RESOLUTION = 96;
export const WARN_PARTS = 2500,
  MAX_PARTS = 12000;
// Even at 96 cells a 0.1-stud model keeps each visual axis above 0.001.
export const MIN_STUDS = 0.1,
  MAX_STUDS = 512;
export const RECORD = 7; // x, y, z, width, height, depth, style
const orders = [
  [0, 1, 2],
  [0, 2, 1],
  [1, 0, 2],
  [1, 2, 0],
  [2, 0, 1],
  [2, 1, 0],
];

export function greedy(grid, dims, indices) {
  const [w, h, d] = dims,
    step = [1, w, w * h];
  if (grid.length !== (indices ? indices.length : w * h * d)) throw Error('Invalid grid length');
  const locate = indices ? lookup(indices).at : (key) => key;
  // Grow in three dimensions. Every new slab must match in its entirety.
  // Clearing a claimed cell makes it impossible for later Parts to overlap.
  const remaining = new Uint32Array(grid.length);
  // All six passes reuse one fixed buffer. At most one Part per
  // occupied cell is possible, even on a fine, highly fragmented canopy.
  let count = indices ? grid.length : 0;
  if (!indices) for (let i = 0; i < grid.length; ++i) if (grid[i]) ++count;
  const out = new Uint32Array(count * RECORD);
  let best = null;
  for (const [a, b, c] of orders) {
    remaining.set(grid);
    const sa = step[a],
      sb = step[b],
      sc = step[c],
      size = [1, 1, 1],
      origin = [0, 0, 0];
    let end = 0;
    for (let i = 0; i < remaining.length; ++i) {
      const style = remaining[i];
      if (!style) continue;
      const base = indices ? indices[i] : i;
      origin[0] = base % w;
      origin[1] = Math.floor(base / w) % h;
      origin[2] = Math.floor(base / (w * h));
      let A = 1,
        B = 1,
        C = 1;
      while (origin[a] + A < dims[a] && remaining[locate(base + A * sa)] === style) ++A;
      rows: while (origin[b] + B < dims[b]) {
        const j = base + B * sb;
        for (let x = 0; x < A; ++x) if (remaining[locate(j + x * sa)] !== style) break rows;
        ++B;
      }
      planes: while (origin[c] + C < dims[c]) {
        for (let y = 0; y < B; ++y) {
          const j = base + C * sc + y * sb;
          for (let x = 0; x < A; ++x) if (remaining[locate(j + x * sa)] !== style) break planes;
        }
        ++C;
      }
      size[a] = A;
      size[b] = B;
      size[c] = C;
      for (let z = 0; z < C; ++z)
        for (let y = 0; y < B; ++y) {
          const j = base + z * sc + y * sb;
          for (let x = 0; x < A; ++x) remaining[locate(j + x * sa)] = 0;
        }
      out[end++] = origin[0];
      out[end++] = origin[1];
      out[end++] = origin[2];
      out[end++] = size[0];
      out[end++] = size[1];
      out[end++] = size[2];
      out[end++] = style;
      if (best && end >= best.length) break;
    }
    if (!best || end < best.length) best = out.slice(0, end);
    if (best.length <= RECORD) break;
  }
  return best;
}

// Quantize the colors the surface actually uses. Weighted variance splitting
// retains small contrasting details. RGB is reduced before merging, never alpha
// or material. Exact mode (limit=0) bypasses palette reduction completely.
function palette(histogram, limit) {
  if (!limit || histogram.size <= limit) return null;
  const rows = Array.from(histogram, ([rgb, count]) => [
    rgb >> 16,
    (rgb >> 8) & 255,
    rgb & 255,
    Math.sqrt(count),
    rgb,
  ]);
  function bucket(items) {
    let total = 0;
    const mean = [0, 0, 0],
      sum2 = [0, 0, 0];
    for (const row of items) {
      const weight = row[3];
      total += weight;
      for (let i = 0; i < 3; i++) {
        mean[i] += row[i] * weight;
        sum2[i] += row[i] * row[i] * weight;
      }
    }
    const loss = sum2.map((v, i) => v - (mean[i] * mean[i]) / total);
    const score = items.length === 1 ? 0 : Math.max(...loss);
    return { items, mean: mean.map((v) => v / total), axis: loss.indexOf(score), score };
  }
  const list = [bucket(rows)],
    remap = new Map();
  while (list.length < limit) {
    let at = 0;
    for (let i = 1; i < list.length; i++) if (list[i].score > list[at].score) at = i;
    const { items, axis, mean, score } = list[at];
    if (!score) break;
    const left = [],
      right = [];
    for (const row of items) (row[axis] <= mean[axis] ? left : right).push(row);
    if (!left.length || !right.length) break;
    list[at] = bucket(left);
    list.push(bucket(right));
  }
  for (const { mean, items } of list) {
    const [r, g, b] = mean.map(Math.round),
      rgb = r * 65536 + g * 256 + b;
    for (const row of items) remap.set(row[4], rgb);
  }
  return remap;
}

export function reduceColors(colors, materials, limit) {
  const histogram = new Map();
  for (let i = 0; i < colors.length; i++)
    if (colors[i]) {
      const rgb = colors[i] & 0xffffff;
      histogram.set(rgb, (histogram.get(rgb) || 0) + 1);
    }
  const map = palette(histogram, limit),
    grid = new Uint32Array(colors.length);
  const styles = [null],
    keys = new Map(),
    seen = new Set();
  let count = 0;
  for (let i = 0; i < grid.length; i++) {
    if (!colors[i]) continue;
    const raw = colors[i] & 0xffffff,
      rgb = map?.get(raw) ?? raw;
    const alpha = colors[i] >>> 24,
      material = materials[i];
    const key = material * 4294967296 + alpha * 16777216 + rgb;
    if (!keys.has(key)) {
      keys.set(key, styles.length);
      styles.push({ rgb, alpha, material });
      seen.add(rgb);
    }
    grid[i] = keys.get(key);
    ++count;
  }
  return { grid, styles, count, colorCount: seen.size, fullColors: histogram.size };
}

// The tight occupied bounds, in grid coordinates. Transparent margins don't
// move the pivot or change the requested longest side.
export function boundsOf(parts) {
  const min = [Infinity, Infinity, Infinity],
    max = [-Infinity, -Infinity, -Infinity];
  for (let i = 0; i < parts.length; i += RECORD)
    for (let a = 0; a < 3; a++) {
      min[a] = Math.min(min[a], parts[i + a]);
      max[a] = Math.max(max[a], parts[i + a] + parts[i + 3 + a]);
    }
  const span = max.map((n, i) => n - min[i]);
  return { min, max, span, pivot: [(min[0] + max[0]) / 2, min[1], (min[2] + max[2]) / 2] };
}

export function measure(result, studs) {
  if (!Number.isFinite(studs) || studs < MIN_STUDS || studs > MAX_STUDS)
    throw Error('Choose a size from ' + MIN_STUDS + ' to ' + MAX_STUDS + ' studs.');
  const { pivot, span } = result.bounds;
  const unit = studs / Math.max(...span);
  return { unit, pivot, size: span.map((n) => n * unit) };
}
