// The bed cards: each bed by itself, as large as the picture allows, seen from one of eight sides. Never from behind, where the headboard hides the bed.
// Runs in Node for the finished designs (make.mjs), and in a worker for the new ones that come as long as somebody scrolls (bed-maker/page/fresh.js).
import { make } from '../bed-maker/gen/index.js'; import { solid } from '../bed-maker/page/quads.js'; import { photo } from '../bed-maker/page/photo.js';
export const W = 400, H = 320;
/* [from which side: 0 is the foot end, from how high], in degrees */
export const POSES = [[37, 27], [-40, 30], [58, 24], [-24, 34], [30, 20], [-60, 30], [46, 38], [-34, 22]];
const R = Math.PI / 180, FAR = 120, dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
/* where the camera stands so that the whole bed fills the card: the middle and the angle of view, measured on the bed's own corners */
function camera(Q, n) {
  const [yaw, up] = POSES[n % POSES.length].map(v => v * R), Z = [-Math.sin(yaw) * Math.cos(up), -Math.sin(up), -Math.cos(yaw) * Math.cos(up)], X = [Math.cos(yaw), 0, -Math.sin(yaw)], Y = [X[1] * Z[2] - X[2] * Z[1], X[2] * Z[0] - X[0] * Z[2], X[0] * Z[1] - X[1] * Z[0]]; let at = [8, 8, 16], k = 1;
  for (let i = 0; i < 4; i++) { const from = at.map((v, j) => v - Z[j] * FAR); let l = 9, r = -9, b = 9, t = -9; for (const q of Q) for (const p of q.c) { const d = p.map((v, j) => v - from[j]), z = dot(d, Z), x = dot(d, X) / z, y = dot(d, Y) / z; l = Math.min(l, x); r = Math.max(r, x); b = Math.min(b, y); t = Math.max(t, y); } at = at.map((v, j) => v + (X[j] * (l + r) + Y[j] * (b + t)) / 2 * FAR); k = Math.max((r - l) / (W * .9), (t - b) / (H * .88)); }
  return { from: at.map((v, j) => v - Z[j] * FAR), at, fov: 2 * Math.atan(k * Math.min(W, H) / 2) / R };
}
/* a picture of W x H, see-through round the bed, with its soft shadow on the ground. item: from bed-maker/page/items.js, n: which pose. scale: larger, ground: false leaves the shadow out */
export function shoot(item, n = 0, { scale = 1, ground = true } = {}) { const r = make(item, { rays: 12 }), Q = solid(r); return new Uint8Array(photo(Q, { S: r.sheet.S, px: r.sheet.px }, W * scale, H * scale, { ...camera(Q, n), ground, ss: 3 }).px.buffer); }
