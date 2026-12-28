import { sparseCells, MAX_OCCUPIED, GridBudget } from './sparse.js';
import { MIN_RESOLUTION, MAX_RESOLUTION, greedy, reduceColors, boundsOf, RECORD } from './blocks.js';
import { worldGrid } from './world.js';
import { sampler } from './texture.js';

// Geometry for topology and rasterization stays separate. Welding coincident
// positions is only for detecting closed components across split UV/normal
// seams. UVs and normals always come from the original triangle's corners.
function topology(parts, wide) {
  const total = parts.reduce((n, p) => n + p.idx.length / 3, 0);
  const parent = new Int32Array(total),
    boundary = new Uint8Array(total),
    edges = new Map();
  const points = new Map(),
    stride = 3 * total + 1;
  let t = 0;
  function find(i) {
    while (parent[i] !== i) {
      parent[i] = parent[parent[i]];
      i = parent[i];
    }
    return i;
  }
  function edge(a, b) {
    const key = a < b ? a * stride + b : b * stride + a,
      first = edges.get(key);
    if (first === undefined) {
      edges.set(key, t + 1);
      return;
    }
    const i = find(t),
      j = find(Math.abs(first) - 1);
    if (i !== j) parent[Math.max(i, j)] = Math.min(i, j);
    if (first < 0)
      boundary[t] = 1; // non-manifold junction
    else edges.set(key, -first);
  }
  for (const p of parts) {
    const ids = new Uint32Array(p.pos.length / 3);
    p.start = t;
    for (let i = 0; i < p.idx.length; i += 3, ++t) {
      const id = (j) => {
        const k = p.idx[i + j];
        if (ids[k]) return ids[k];
        // Short grids fit in 3 x 17 bits. Keep the same weld tolerance on
        // long axes without carrying high bits into an adjacent coordinate.
        const x = Math.round(p.pos[k * 3] * 1024),
          y = Math.round(p.pos[k * 3 + 1] * 1024),
          z = Math.round(p.pos[k * 3 + 2] * 1024);
        const code = wide ? x + ',' + y + ',' + z : (x * 131072 + y) * 131072 + z;
        if (!points.has(code)) points.set(code, points.size + 1);
        return (ids[k] = points.get(code));
      };
      const a = id(0),
        b = id(1),
        c = id(2);
      parent[t] = t;
      if (a === b || b === c || c === a) {
        boundary[t] = 2;
        continue;
      }
      edge(a, b);
      edge(b, c);
      edge(c, a);
    }
  }
  for (const first of edges.values()) if (first > 0) boundary[first - 1] = 1;
  const groups = new Map();
  for (let i = 0; i < t; i++) {
    if (boundary[i] === 2) {
      parent[i] = -1;
      continue;
    }
    const root = (parent[i] = find(i));
    if (!groups.has(root)) groups.set(root, { closed: true, volume: 0, marked: 0 });
    if (boundary[i]) groups.get(root).closed = false;
  }
  // The sign is used only for an exactly grid-aligned plane. Reversed winding
  // changes neither the intersection test nor the odd-even interior rule.
  for (const p of parts)
    for (let i = 0; i < p.idx.length; i += 3) {
      const group = groups.get(parent[p.start + i / 3]);
      if (!group?.closed) continue;
      const a = 3 * p.idx[i],
        b = 3 * p.idx[i + 1],
        c = 3 * p.idx[i + 2],
        v = p.pos;
      group.volume +=
        v[a] * (v[b + 1] * v[c + 2] - v[b + 2] * v[c + 1]) +
        v[a + 1] * (v[b + 2] * v[c] - v[b] * v[c + 2]) +
        v[a + 2] * (v[b] * v[c + 1] - v[b + 1] * v[c]);
    }
  for (const g of groups.values()) if (Math.abs(g.volume) < 1e-9) g.closed = false;
  return { parent, groups };
}

// Clip an actual triangle against each occupied unit box. The dominant-plane
// sweep visits covered rows only, even for long diagonal faces. This catches
// sub-voxel sheets that center-ray-only voxelizers miss.
function clip(poly, axis, bound, sign) {
  const result = [];
  let a = poly[poly.length - 1],
    da = (a[axis] - bound) * sign;
  for (const b of poly) {
    const db = (b[axis] - bound) * sign;
    if (da < 0 !== db < 0) {
      const f = da / (da - db);
      result.push([a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f]);
    }
    if (db >= 0) result.push(b);
    a = b;
    da = db;
  }
  return result;
}
function slabs(poly, axis, dim, towardsLow, visit) {
  if (poly.length < 3) return;
  let lo = Infinity,
    hi = -Infinity;
  for (const v of poly) {
    lo = Math.min(lo, v[axis]);
    hi = Math.max(hi, v[axis]);
  }
  const first = Math.max(0, Math.floor(lo + 1e-7)),
    last = Math.min(dim - 1, Math.ceil(hi - 1e-7) - 1);
  // A sheet exactly on a grid line belongs to one cell, never two.
  if (first > last) {
    visit(Math.max(0, Math.min(dim - 1, towardsLow ? last : first)), poly);
    return;
  }
  for (let i = first; i <= last; i++) {
    let face = poly;
    if (lo < i) face = clip(face, axis, i, 1);
    if (face.length >= 3 && hi > i + 1) face = clip(face, axis, i + 1, -1);
    if (face.length >= 3) visit(i, face);
  }
}

// Interior scan conversion is deliberately independent of the surface mask.
// A coarse raster can seal a gap in an open mesh. Such a seal must never turn
// the entire interior into solid Parts. Only closed, opaque components qualify.
function crossSections(g, a, b, c, dims, limits) {
  const dy = 0.500037,
    dx = 0.500071;
  const first = Math.max(0, Math.ceil(Math.min(a[1], b[1], c[1]) - dy));
  const end = Math.min(dims[1], Math.ceil(Math.max(a[1], b[1], c[1]) - dy));
  let x0, x1, z0, z1, hits;
  function intersect(p, q, y) {
    if (p[1] > y === q[1] > y) return;
    const t = (y - p[1]) / (q[1] - p[1]),
      x = p[0] + t * (q[0] - p[0]),
      z = p[2] + t * (q[2] - p[2]);
    if (hits++) {
      x1 = x;
      z1 = z;
    } else {
      x0 = x;
      z0 = z;
    }
  }
  for (let j = first; j < end; j++) {
    const y = j + dy;
    hits = 0;
    intersect(a, b, y);
    intersect(b, c, y);
    intersect(c, a, y);
    if (hits !== 2 || Math.abs(x1 - x0) < 1e-12) continue;
    const left = Math.max(0, Math.ceil(Math.min(x0, x1) - dx));
    const right = Math.min(dims[0], Math.ceil(Math.max(x0, x1) - dx));
    for (let i = left; i < right; i++) {
      if (++limits.hits > 400000 && limits.sparse) throw new GridBudget();
      if (limits.hits > 4000000)
        throw Error('Too many internal surfaces. Use Shell or lower the resolution.');
      const col = i + j * dims[0],
        z = z0 + ((z1 - z0) * (i + dx - x0)) / (x1 - x0);
      g.columns ??= new Map();
      if (!g.columns.has(col)) g.columns.set(col, []);
      g.columns.get(col).push(z);
    }
  }
}

function rasterTriangle(p, i, g, state) {
  const { dims, step, colors, materials, scores, limits, solid } = state;
  const [ia, ib, ic] = [p.idx[i], p.idx[i + 1], p.idx[i + 2]];
  const point = (k) => [p.pos[k * 3], p.pos[k * 3 + 1], p.pos[k * 3 + 2]];
  const a = point(ia),
    b = point(ib),
    c = point(ic);
  const ab = [b[0] - a[0], b[1] - a[1], b[2] - a[2]],
    ac = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
  const n = [
    ab[1] * ac[2] - ab[2] * ac[1],
    ab[2] * ac[0] - ab[0] * ac[2],
    ab[0] * ac[1] - ab[1] * ac[0],
  ];
  let z = 0;
  if (Math.abs(n[1]) > Math.abs(n[z])) z = 1;
  if (Math.abs(n[2]) > Math.abs(n[z])) z = 2;
  if (Math.abs(n[z]) < 1e-13) return;
  const x = (z + 1) % 3,
    y = (z + 2) % 3,
    mat = p.mat;
  if (!mat.solid) g.perforated = true;
  if (solid && g.closed && !g.perforated && Math.abs(n[2]) > 1e-12)
    crossSections(g, a, b, c, dims, limits);

  slabs([a, b, c], x, dims[x], false, (u, row) => {
    slabs(row, y, dims[y], false, (v, column) => {
      slabs(column, z, dims[z], n[z] * g.volume > 0, (w, face) => {
        if (++limits.tests > 1500000 && limits.sparse) throw new GridBudget();
        if (limits.tests > 10000000) throw Error('Too many overlapping faces. Try fewer cells.');
        // Area-weighted centroid of the intersection polygon. Its barycentric
        // coordinates always sample this face, never a neighboring atlas island.
        const o = face[0];
        let area = 0,
          px = 0,
          py = 0;
        for (let j = 2; j < face.length; j++) {
          const q = face[j - 1],
            r = face[j];
          const A = (q[x] - o[x]) * (r[y] - o[y]) - (q[y] - o[y]) * (r[x] - o[x]);
          area += A;
          px += (o[x] + q[x] + r[x]) * A;
          py += (o[y] + q[y] + r[y]) * A;
        }
        if (Math.abs(area) < 1e-13) return;
        px /= 3 * area;
        py /= 3 * area;
        const B = ((px - a[x]) * ac[y] - (py - a[y]) * ac[x]) / n[z];
        const C = ((py - a[y]) * ab[x] - (px - a[x]) * ab[y]) / n[z];
        const A = 1 - B - C;
        const interp = (arr, stride, j) =>
          A * arr[ia * stride + j] + B * arr[ib * stride + j] + C * arr[ic * stride + j];
        const color = p.sample(interp(p.uv, 2, 0), interp(p.uv, 2, 1));
        if (!color) {
          g.perforated = true;
          return;
        }
        ++g.marked;
        if (solid && g.closed && !g.perforated) {
          // A single material for a component's hidden core keeps the Part
          // count low. Never overwrite painted or cutout surface cells.
          const key = p.material * 4294967296 + color;
          g.hist ??= new Map();
          const weight = (g.hist.get(key) || 0) + Math.abs(area);
          g.hist.set(key, weight);
          if (weight > (g.weight || 0)) {
            g.weight = weight;
            g.color = color;
            g.material = p.material;
          }
        }
        const key = u * step[x] + v * step[y] + w * step[z];
        const at = state.sparse ? state.sparse.at(key) : key;
        const dx = px - u - 0.5,
          dy = py - v - 0.5,
          dz = a[z] + B * ab[z] + C * ac[z] - w - 0.5;
        const outward = p.nrm
          ? dx * interp(p.nrm, 3, x) + dy * interp(p.nrm, 3, y) + dz * interp(p.nrm, 3, z)
          : 0;
        // Resolve shared cells deterministically in favor of outer surfaces,
        // larger overlaps and real face/screen overlays. Never bake lighting.
        const score =
          (mat.face || mat.film ? 1 : 0) +
          outward * 0.48 +
          Math.min(2, Math.abs(area)) * 0.1 -
          (dx * dx + dy * dy + dz * dz) * 0.22 -
          ((255 - (color >>> 24)) / 255) * 0.34;
        if (!colors[at] || score > scores[at] + 1e-7) {
          scores[at] = score;
          colors[at] = color;
          materials[at] = p.material;
        }
      });
    });
  });
}

export function raster(source, resolution, solid = true, progress = () => {}) {
  if (!Number.isInteger(resolution) || resolution < MIN_RESOLUTION || resolution > MAX_RESOLUTION)
    throw Error('Resolution must be an integer from ' + MIN_RESOLUTION + ' to ' + MAX_RESOLUTION + '.');
  const { min, max, span } = source;
  if (!Number.isFinite(span) || !(span > 0)) throw Error('No usable model bounds.');
  const pitch = span / resolution;
  const dims = min.map((v, a) =>
    Math.max(1, Math.min(resolution, Math.ceil((max[a] - v) / pitch - 1e-6)))
  );
  return sample(source, { resolution, dims, pitch }, solid, progress);
}

// Roblox Mode has a density in source meters. Standard's opt-in converter
// continues to use the manually chosen number of cells on the longest edge.
export function rasterWorld(source, density, solid = true, progress = () => {}) {
  const layout = worldGrid(source, density);
  try {
    return sample(source, layout, solid, progress);
  } catch (e) {
    if (!(e instanceof GridBudget) || !layout.sparse) throw e;
    // Never return a partial object. Rebuild a complete, clearly labeled
    // preview using the original dense budget and keep export disabled.
    progress('Grid limit · measuring a coarser preview');
    return sample(source, worldGrid(source, density, true), solid, progress);
  }
}

function sample(source, layout, solid, progress) {
  const { dims, pitch, resolution } = layout;
  const origin = source.min.map((v, a) => (v + source.max[a] - dims[a] * pitch) / 2);
  const parts = source.parts
    .filter((p) => !source.materials[p.material].outline)
    .map((p) => {
      const pos = new Float64Array(p.pos.length);
      for (let i = 0; i < pos.length; i++)
        pos[i] = Math.max(0, Math.min(dims[i % 3], (p.pos[i] - origin[i % 3]) / pitch));
      const mat = source.materials[p.material];
      return { ...p, pos, mat, sample: sampler(mat, source.textures) };
    });
  const step = [1, dims[0], dims[0] * dims[1]],
    sparse = layout.sparse ? sparseCells() : null,
    len = sparse ? MAX_OCCUPIED : step[2] * dims[2];
  const colors = new Uint32Array(len),
    materials = new Uint16Array(len);
  const state = {
    dims,
    step,
    colors,
    materials,
    solid,
    scores: new Float32Array(len),
    sparse,
    limits: { hits: 0, tests: 0, sparse: !!sparse },
  };
  progress('Checking edges');
  const { parent, groups } = topology(parts, resolution >= 128);
  progress('Sampling surfaces');
  const tiny = { closed: false, volume: 0, marked: 0 };
  for (const p of parts)
    for (let i = 0; i < p.idx.length; i += 3)
      rasterTriangle(p, i, groups.get(parent[p.start + i / 3]) || tiny, state);

  let closed = 0,
    open = 0,
    interior = 0;
  if (tiny.marked) ++open;
  for (const g of groups.values()) {
    if (!g.marked) continue;
    if (
      !g.closed ||
      g.perforated ||
      (g.columns && Array.from(g.columns.values()).some((c) => c.length % 2))
    ) {
      ++open;
      continue;
    }
    ++closed;
    if (!solid || !g.columns || !g.color) continue;
    for (const [col, hits] of g.columns) {
      hits.sort((a, b) => a - b);
      for (let n = 0; n < hits.length; n += 2) {
        const first = Math.max(0, Math.ceil(hits[n] - 0.5)),
          end = Math.min(dims[2], Math.ceil(hits[n + 1] - 0.5));
        for (let z = first; z < end; z++) {
          const key = col + z * step[2];
          const i = sparse ? sparse.at(key) : key;
          if (!colors[i]) {
            colors[i] = g.color;
            materials[i] = g.material;
            ++interior;
          }
        }
      }
    }
  }
  const cells = sparse ? sparse.ordered(colors, materials) : { colors, materials };
  return { ...cells, ...layout, origin, closed, open, interior, solid };
}

export function merge(raw, limit, keepGrid = false) {
  if (!Number.isInteger(limit) || limit < 0 || limit > 256) throw Error('Invalid palette size.');
  const { colors, materials, ...info } = raw;
  const { grid, ...palette } = reduceColors(colors, materials, limit);
  if (!palette.count) throw Error('No visible cells. Try a higher resolution or a different model.');
  const parts = greedy(grid, raw.dims, raw.indices),
    bounds = boundsOf(parts);
  return {
    ...info,
    ...palette,
    parts,
    bounds,
    partCount: parts.length / RECORD,
    ...(keepGrid ? { grid } : {}),
  };
}
