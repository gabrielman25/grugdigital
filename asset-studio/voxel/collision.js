import { RECORD, MAX_PARTS } from './blocks.js';
import { worldSize } from './world.js';

export const MAX_BOXES = 6;
const STEPS = 40;
const cached = new WeakMap();

// Older saved carts used a boolean. Preserve an explicit choice of off.
// An absent setting on a new visit now means one box around each model.
export function collisionMode(value) {
  if (value === 'areas' || value === '2') return 'areas';
  if (value === false || value === 'off' || value === '0') return 'off';
  return 'box';
}
export function collisionLabel(mode) {
  return { box: 'One box', areas: 'Fitted boxes', off: 'Collision off' }[collisionMode(mode)];
}

// Internal boxes use half-open voxel coordinates [x,y,z, X,Y,Z]. The
// partitions below never change a voxel or allocate the model's dense grid.
const volume = (b) => (b[3] - b[0]) * (b[4] - b[1]) * (b[5] - b[2]);
function clip(box, pieces) {
  const tight = [Infinity, Infinity, Infinity, -Infinity, -Infinity, -Infinity];
  const inside = [];
  let mass = 0;
  for (const p of pieces) {
    const lo0 = Math.max(box[0], p[0]),
      hi0 = Math.min(box[3], p[3]);
    if (hi0 <= lo0) continue;
    const lo1 = Math.max(box[1], p[1]),
      hi1 = Math.min(box[4], p[4]);
    if (hi1 <= lo1) continue;
    const lo2 = Math.max(box[2], p[2]),
      hi2 = Math.min(box[5], p[5]);
    if (hi2 <= lo2) continue;
    const part = [lo0, lo1, lo2, hi0, hi1, hi2];
    for (let a = 0; a < 3; a++) {
      tight[a] = Math.min(tight[a], part[a]);
      tight[a + 3] = Math.max(tight[a + 3], part[a + 3]);
    }
    inside.push(part);
    mass += volume(part);
  }
  return inside.length ? { box: tight, pieces: inside, mass } : null;
}

// Find the largest clear rectangle through a projection using a bounded
// summed-area occupancy map and a histogram. A bin touched by any actual
// block is solid. We only remove space proven to be empty at every depth.
function opening({ box, pieces }, a, b) {
  const da = Math.ceil((box[a + 3] - box[a]) / STEPS);
  const db = Math.ceil((box[b + 3] - box[b]) / STEPS);
  const w = Math.ceil((box[a + 3] - box[a]) / da),
    h = Math.ceil((box[b + 3] - box[b]) / db);
  const stride = w + 1;
  const map = new Int32Array(stride * (h + 1));
  for (const p of pieces) {
    const x0 = Math.floor((p[a] - box[a]) / da),
      y0 = Math.floor((p[b] - box[b]) / db);
    const x1 = Math.ceil((p[a + 3] - box[a]) / da),
      y1 = Math.ceil((p[b + 3] - box[b]) / db);
    map[y0 * stride + x0]++;
    map[y0 * stride + x1]--;
    map[y1 * stride + x0]--;
    map[y1 * stride + x1]++;
  }
  const heights = new Int32Array(w + 1),
    stack = new Int32Array(w + 1);
  let area = 0,
    best = null;
  for (let y = 0; y < h; y++) {
    let sum = 0,
      n = 0;
    for (let x = 0; x <= w; x++) {
      if (x < w) {
        const i = y * stride + x;
        sum += map[i];
        map[i] = sum + (y ? map[i - stride] : 0);
        heights[x] = map[i] ? 0 : heights[x] + 1;
      }
      while (n && heights[stack[n - 1]] > heights[x]) {
        const high = heights[stack[--n]];
        const left = n ? stack[n - 1] + 1 : 0;
        const u = box[a] + left * da,
          v = box[b] + (y + 1 - high) * db;
        const right = Math.min(box[a + 3], box[a] + x * da);
        const top = Math.min(box[b + 3], box[b] + (y + 1) * db);
        const size = (right - u) * (top - v);
        if (size > area) {
          area = size;
          best = [u, right, v, top];
        }
      }
      stack[n++] = x;
    }
  }
  return best;
}

function candidates(node, root, mass) {
  const list = [];
  if (node.mass >= volume(node.box) * 0.96 || node.pieces.length < 2) return list;
  for (const [a, b] of [
    [0, 1],
    [2, 1],
    [0, 2],
  ]) {
    const hole = opening(node, a, b);
    if (!hole) continue;
    // Try both cuts. For instance the lintel of an arch stays continuous
    // when we split it off before trimming the two uprights below it.
    for (const [x, y, u, U, v, V] of [
      [a, b, ...hole],
      [b, a, hole[2], hole[3], hole[0], hole[1]],
    ]) {
      const next = [];
      const add = (x0, x1, y0, y1) => {
        if (x0 >= x1 || y0 >= y1) return;
        const box = node.box.slice();
        box[x] = x0;
        box[3 + x] = x1;
        box[y] = y0;
        box[3 + y] = y1;
        const region = clip(box, node.pieces);
        if (region) next.push(region);
      };
      const p = node.box;
      add(p[x], u, p[y], p[y + 3]);
      add(U, p[x + 3], p[y], p[y + 3]);
      add(u, U, p[y], v);
      add(u, U, V, p[y + 3]);
      if (next.length < 2 || next.some((s) => s.mass < Math.max(2, mass * 0.005))) continue;
      if (next.reduce((total, s) => total + s.mass, 0) !== node.mass) continue;
      const gain = volume(p) - next.reduce((total, s) => total + volume(s.box), 0);
      const score = gain / (next.length - 1);
      if (score >= root * 0.025) list.push({ score, next });
    }
  }
  return list;
}

function fitted(result, bounds) {
  const pieces = [];
  const { parts } = result;
  let mass = 0;
  for (let i = 0; i < parts.length; i += RECORD) {
    const p = [
      parts[i],
      parts[i + 1],
      parts[i + 2],
      parts[i] + parts[i + 3],
      parts[i + 1] + parts[i + 4],
      parts[i + 2] + parts[i + 5],
    ];
    pieces.push(p);
    mass += volume(p);
  }
  const leaves = [{ box: bounds, pieces, mass }];
  const root = volume(bounds);
  while (leaves.length < MAX_BOXES) {
    let top = null,
      index = -1;
    leaves.forEach((node, i) => {
      for (const c of (node.choices ??= candidates(node, root, mass))) {
        if (leaves.length - 1 + c.next.length > MAX_BOXES) continue;
        if (!top || c.score > top.score) {
          top = c;
          index = i;
        }
      }
    });
    if (!top) break;
    leaves.splice(index, 1, ...top.next);
  }
  return leaves.map((n) => n.box);
}

// This plan is shared by the meter, alternate-grid comparison, cart budget
// and XML writer. Never add a hidden Part after checking the export budget.
export function collisionPlan(result, value) {
  const mode = collisionMode(value);
  if (mode === 'off' || result.density == null) return [];
  const { min, max } = result.bounds;
  const full = [...min, ...max];
  if (mode === 'box' || result.partCount > MAX_PARTS) return [full];
  if (!cached.has(result.parts)) cached.set(result.parts, fitted(result, full));
  return cached.get(result.parts);
}
const minimumEdge = new WeakMap();
export function exportInfo(result, options) {
  const boxes = collisionPlan(result, options.collision);
  const { unit } = worldSize(result, options.scale);
  const parts = result.parts;
  let edge = minimumEdge.get(parts);
  if (edge == null) {
    edge = Infinity;
    for (let i = 0; i < parts.length; i += RECORD)
      edge = Math.min(edge, parts[i + 3], parts[i + 4], parts[i + 5]);
    minimumEdge.set(parts, edge);
  }
  const thin = boxes.some((b) => [0, 1, 2].some((a) => (b[3 + a] - b[a]) * unit < 0.05));
  const invalid =
    !(edge * unit >= 0.001) ||
    boxes.some((b) => [0, 1, 2].some((a) => (b[3 + a] - b[a]) * unit < 0.001));
  const total = result.partCount + boxes.length;
  return { boxes, thin, invalid, total };
}
export const SIZE_ERROR =
  'A Part would be below 0.001 studs. Choose a lower resolution or increase world scale.';
