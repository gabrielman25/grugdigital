// The horse armor cards: the same light gray horse on every card (body.js), in the armor, as large as the picture allows. See Poses in README.md.
// Runs in Node for the finished designs (make.mjs), and in a worker for the new ones that come as long as somebody scrolls (horse-armor-maker/page/fresh.js).
import A from '../horse-armor-maker/gen/horse-armor.js'; import S from '../horse-armor-maker/gen/shared/horse-shape.js'; import { BODY } from './body.js';
export const W = 400, H = 320;
/* Only what the game's own horses do: stand, look round a little up or down, walk, run, graze and rear. joints as in horse-shape.js: x y z and the turn around x, in degrees here */
const joints = o => Object.fromEntries(Object.entries({ ...S.POSES.stand, ...Object.fromEntries(Object.entries(o).map(([k, v]) => [k, [...v.slice(0, 3), v[3] * Math.PI / 180]])) })), legs = (a, b) => ({ backR: [-4, 14, 8, a], backL: [4, 14, 8, -a], frontR: [-4, 14, -9, b], frontL: [4, 14, -9, -b] }), neck = a => [0, 3.17, -11.37, a], tail = a => [0, 4, 11, a];
/* yaw: from which side, 90 is the side itself. up: from how high */
export const POSES = [
  { yaw: 50, up: 14 },                                                                       // standing
  { yaw: 62, up: 10, joints: { ...legs(20, -20), neck: neck(34), tail: tail(36) } },         // walking
  { yaw: 34, up: 12, joints: { neck: neck(20) } },                                           // head up, from the front
  { yaw: 74, up: 8, joints: { ...legs(-34, 34), neck: neck(42), tail: tail(62) } },          // running
  { yaw: 48, up: 22, joints: { neck: neck(26), tail: tail(30), ...legs(-10, 6) } },          // from higher up
  { yaw: 66, up: 12, joints: { neck: [0, 10.4, -11.6, 104], tail: tail(25) } },              // grazing
  { yaw: 58, up: 6, joints: { body: [0, 11, 6, -45], neck: [0, -4.6, -3.6, 15], tail: [0, 11, 12, 34], backR: [-4, 14, 8, 15], backL: [4, 14, 8, 15], frontR: [-4, 2, -6, -68], frontL: [4, 2, -6, -46] } }   // rearing
];
const horse = S.plain(BODY), fit = new Map();
/* how large, and where: measured once for each pose */
function frame(n, mirror) {
  const key = n + (mirror ? 'm' : ''); if (fit.has(key)) return fit.get(key); const p = POSES[n], v = { yaw: mirror ? -p.yaw : p.yaw, pitch: p.up, pose: p.joints ? joints(p.joints) : 'stand' }, w = 360, h = 360, s = 5, r = S.render([horse], { ...v, width: w, height: h, scale: s }); let l = w, t = h, b = 0, q = 0;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (r.data[(y * w + x) * 4 + 3]) { l = Math.min(l, x); q = Math.max(q, x + 1); t = Math.min(t, y); b = Math.max(b, y + 1); }
  const k = Math.min(W * .95 / (q - l), H * .94 / (b - t)), f = { ...v, scale: s * k, x: -((l + q) / 2 - w / 2) * k, y: -((t + b) / 2 - h / 2) * k }; fit.set(key, f); return f;
}
/* a picture of W x H, see-through round the horse. code: the armor's, n: which pose */
export function shoot(code, n = 0, mirror = false) {
  const Q = 3, f = frame(n % POSES.length, mirror), r = S.render([horse, ...A.layers(A.make({ code, size: 16 }))], { ...f, width: W * Q, height: H * Q, scale: f.scale * Q, x: f.x * Q, y: f.y * Q, soft: .35 }), px = new Uint8Array(W * H * 4);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { let R = 0, G = 0, B = 0, n = 0; for (let j = 0; j < Q; j++) for (let i = 0; i < Q; i++) { const o = ((y * Q + j) * W * Q + x * Q + i) * 4; if (r.data[o + 3]) { R += r.data[o]; G += r.data[o + 1]; B += r.data[o + 2]; n++; } } if (n) px.set([R / n, G / n, B / n, 255 * n / (Q * Q)], (y * W + x) * 4); }
  return px;
}
