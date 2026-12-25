// The fire wand cards: a light gray figure, the same on every card (body.js), that holds the wand up as a torch, and the wand from end to end. See Poses in README.md.
// Runs in Node for the finished designs (make.mjs), and in a worker for the new ones that come as long as somebody scrolls (wand-maker/page/fresh.js).
import { quads, X } from '../tool-maker/gen/view.js'; import { build } from '../wand-maker/gen/index.js'; import { BODY } from './body.js'; import { eye, flip, paint, stage, tone, W, H } from './pose.js';
export { W, H };
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], unit = a => { const l = Math.hypot(...a) || 1; return a.map(v => v / l); }, cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
/* the numbers are those of poses.js. Fire burns upward, so no wand points down here. face: how far its front is turned away from whoever looks, in degrees */
const walk = [26, -26], brace = [-24, 24], easy = [-8, 10], swing = [.3, -1, -.5], out = [.8, -.7, -.3], ahead = [.1, -.25, 1], down = [.35, -1, .1];
export const POSES = [
  { lean: 4, turn: -12, legs: brace, arm: [-.05, -.1, 1], dir: [-.05, 1, .95], free: swing, cam: [-68], face: 24 },                     // lighting the way
  { lean: 2, legs: easy, arm: [-1, -.2, .35], dir: [-.9, 1, .1], free: down, cam: [-14], face: -20 },                                   // held out at its side
  { lean: 0, turn: 14, legs: brace, arm: [-.05, .3, 1], dir: [-.05, 1, -.95], free: ahead, cam: [-66], face: -22 },                     // drawn back over the shoulder
  { lean: 4, turn: -8, legs: walk, arm: [-.1, .8, 1], dir: [-.05, 1, .8], free: out, cam: [-60, 4], face: 18 },                          // held high
  { lean: 6, turn: -8, legs: walk, arm: [-.1, -1, .75], dir: [-.05, 1, 1], free: swing, cam: [-62], face: 26 },                         // from below
  { lean: -3, turn: 8, legs: easy, arm: [-.8, .35, .55], dir: [-.85, 1, .25], free: out, cam: [-24, 6], face: -16 }                      // raised
];
/* where something is on a flat piece of the model: a flame doesn't fill its card */
const solid = Q => Q.flatMap(q => {
  const { S, px } = q.tex, u = q.uv.map(t => t[0]), v = q.uv.map(t => t[1]), x0 = Math.round(Math.min(...u) / 16 * S), x1 = Math.round(Math.max(...u) / 16 * S), y0 = Math.round(Math.min(...v) / 16 * S), y1 = Math.round(Math.max(...v) / 16 * S); let a = 1e9, b = -1, c = 1e9, d = -1;
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) if (px[(y * S + x) * 4 + 3] > 25) { a = Math.min(a, x); b = Math.max(b, x + 1); c = Math.min(c, y); d = Math.max(d, y + 1); } if (b < 0) return [];
  const at = (s, t) => { const [p0, p1, , p3] = q.p, U = (s / S * 16 - q.uv[0][0]), V = (t / S * 16 - q.uv[0][1]), e = [q.uv[3][0] - q.uv[0][0], q.uv[3][1] - q.uv[0][1]], f = [q.uv[1][0] - q.uv[0][0], q.uv[1][1] - q.uv[0][1]], D = e[0] * f[1] - e[1] * f[0] || 1, i = (U * f[1] - V * f[0]) / D, j = (e[0] * V - e[1] * U) / D; return p0.map((k, n) => k + (p3[n] - k) * i + (p1[n] - k) * j); };
  return [at(a, c), at(b, c), at(a, d), at(b, d)]; });
/* a wand, with its size in the hand: what stage() in pose.js takes. m: what gen's build takes, { seed, density, params } */
export function wand(m) {
  const r = build(m.params, { seed: m.seed, density: m.density, finish: { breathe: { on: false }, shadow: { rays: 24 } }, still: true }), Q = quads(r.model, Object.fromEntries(r.sheets.map(s => [s.key, { S: s.S, px: s.px.subarray(0, s.S * s.S * 4) }]))), s = r.model.display.thirdperson_righthand.scale[0], g = r.origin, all = solid(Q), ys = all.map(p => p[1]);
  return { quads: Q, solid: all, s, grip: g, middle: y => [g[0], y, g[2]], head: (Math.max(...ys) - g[1]) * s, foot: (g[1] - Math.min(...ys)) * s };
}
const THROUGH = .72;   // where the arm is in front of the wand, the wand shows through it, as on the tools' cards
/* a picture of W x H, see-through round the figure. n: which pose */
export function shoot(t, n = 0, mirror = false) {
  const p = POSES[n % POSES.length], f = mirror ? flip : v => v, az = mirror ? -p.cam[0] : p.cam[0], V = eye({ az, up: p.cam[1] ?? 8, at: [0, 0, 0] }), to = [V[8], V[9], V[10]] /* toward whoever looks */, y = unit(f(p.dir)), a = (mirror ? -1 : 1) * p.face * Math.PI / 180, z0 = unit(to.map((v, i) => v - y[i] * dot(to, y))), z = z0.map((v, i) => v * Math.cos(a) + cross(y, z0)[i] * Math.sin(a));
  const s = stage({ ...p, mirror, edge: f(cross(y, z).map(v => -v)) }, t), arms = s.figure.map(l => ({ ...l, quads: l.quads.map(q => ({ p: q.p, color: Array(3).fill(l.arm ? 255 : 236) })) }));
  const m = paint(arms, s.cam), A = paint([...tone(s.figure, 0), s.tool], s.cam, [0, 0, 0]), B = paint([...tone(s.figure, 255), s.tool], s.cam, [255, 255, 255]), T = paint([s.tool], s.cam), px = new Uint8Array(m.length);
  for (let i = 0; i < px.length; i += 4) {
    const seen = 1 - Math.max(0, Math.min(1, (B[i] - A[i] + B[i + 1] - A[i + 1] + B[i + 2] - A[i + 2]) / 765)), all = T[i + 3] / 255, on = Math.min(all, seen + Math.max(0, all - seen) * THROUGH), under = m[i + 3] / 255 * (1 - on), light = 1 - (1 - m[i] / 255) * 1.3, sum = on + under;
    if (sum > .004) { for (const k of [0, 1, 2]) px[i + k] = Math.min(255, (T[i + k] * on + BODY[k] * light * under) / sum); px[i + 3] = 255 * sum; }
  }
  return px;
}
