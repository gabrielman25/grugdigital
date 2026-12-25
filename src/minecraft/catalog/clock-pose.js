// The compass and clock cards: a light gray figure, the same on every card (body.js), that shows what it holds to whoever looks, and the thing as large as it gets. See Poses in README.md.
// Runs in Node for the finished designs (make.mjs), and in a worker for the new ones that come as long as somebody scrolls (compass-maker/page/fresh.js).
import { draw, quads, X } from '../compass-maker/gen/view.js'; import { builder, sheet } from '../compass-maker/gen/index.js'; import { BODY } from './body.js'; import { colors } from './colors.js'; import { body, eye, figure, flip, paint, W, H } from './pose.js';
export { W, H };
/* the numbers are those of poses.js: lean, turn and head in degrees, arms: where the right and the left one point, cam: from which side, and from above. two: both hands are on it. face: how the thing is turned, in degrees */
const down = [.3, -1, .1], easy = [-8, 10], walk = [24, -24];
export const POSES = [
  { turn: -4, legs: easy, arms: [[0, -.22, 1], down], cam: [-62, 8], face: -14 },                                          // here, look
  { legs: easy, arms: [[-.95, .12, .45], [.4, -1, -.1]], head: [4, -18, 0], cam: [-10, 6], face: 14 },                       // held out at its side
  { lean: 3, legs: walk, arms: [[0, .5, 1], [.3, -.8, -.8]], head: [-8, 0, 0], cam: [-64, 4], face: -18 },                  // held up, on the way
  { turn: 10, legs: easy, arms: [[-.55, .85, .35], [.7, -.75, .1]], head: [-4, -12, 0], cam: [-18, 4], face: 12 },          // high over the shoulder
  { legs: easy, arms: [[.06, -.12, 1], [-.06, -.12, 1]], head: [10, 0, 0], cam: [-56, 6], face: -12, two: 1 },              // reading it, in both hands
  { turn: -8, legs: walk, arms: [[-1, .45, .1], [.8, -.7, .2]], head: [0, -14, 0], cam: [-4, 8], face: 16 }                 // look what I have
];
export const SHOW = { compass: 3, clock: 5 };   // the step on the cards: a compass that points a little to the right, a clock in the afternoon
/* a compass or a clock, with its size in the hand. m: what gen's builder takes */
export function thing({ what, density }) {
  const b = builder(what, { density }), { S, px, models } = sheet([b.step(SHOW[b.K.item])]), Q = quads(models[0], { S, px }).map(q => ({ ...q, glow: q.glow * .85 })), lo = [99, 99, 99], hi = [-99, -99, -99];
  for (const q of Q) for (const p of q.p) for (const k of [0, 1, 2]) { lo[k] = Math.min(lo[k], p[k]); hi[k] = Math.max(hi[k], p[k]); }
  return { quads: Q, lo, hi, s: b.display().thirdperson_righthand.scale[0] / .9375, stands: (b.K.hold?.lean ?? -24) > -15 };   // stands: a lamp or an owl, which stays upright. The rest leans back, like a phone that is being read
}
/* its colors, by the names of the filter: { hex, colors }. A small picture of it alone is enough */
export function look(t) { const mid = t.lo.map((v, k) => (v + t.hi[k]) / 2), high = Math.max(t.hi[0] - t.lo[0], t.hi[1] - t.lo[1]) * 1.1; return colors(draw(56, 56, [{ quads: t.quads.map(q => ({ ...q, glow: 0 })), m: X.chain(X.rot(14, 0, 0), X.move(...mid.map(v => -v))) }], { view: X.id(), ortho: high }, { ss: 1, light: 'front' }), true); }
/* a picture of W x H, see-through round the figure. n: which pose */
export function shoot(t, n = 0, mirror = false) {
  const p0 = POSES[n % POSES.length], f = v => mirror ? flip(v) : v, p = mirror ? { ...p0, turn: -(p0.turn || 0), arms: [f(p0.arms[1]), f(p0.arms[0])], legs: [p0.legs[1], p0.legs[0]], head: p0.head && [p0.head[0], -p0.head[1], 0], cam: [-p0.cam[0], p0.cam[1]] } : p0;
  const F = figure(p), cam = { az: p.cam[0], up: p.cam[1], at: [0, 0, 0] }, V = eye(cam), B = body(p), fist = i => { const a = p.arms[i], l = Math.hypot(...a); return X.pt(V, B.at([i ? 5.5 : -5.5, 10, 0]).map((v, k) => v + a[k] / l * 9)); };
  // the thing is in front of the fist, seen from here: whatever stands is held at its foot, the rest by its middle
  const h = p.two ? [0, 1, 2].map(k => (fist(0)[k] + fist(1)[k]) / 2) : fist(mirror ? 1 : 0), mid = t.lo.map((v, k) => (v + t.hi[k]) / 2), tall = (t.hi[1] - t.lo[1]) * t.s, deep = Math.max(t.hi[2] - t.lo[2], 4) * t.s;
  const item = { quads: t.quads, m: X.chain(X.move(h[0], h[1] + (t.stands ? tall * .22 : tall * .1), h[2] + 7 + deep / 2), X.rot(t.stands ? 8 : 24, 0, 0), X.rot(0, mirror ? -p0.face : p0.face, 0), X.scale(t.s), X.move(...mid.map(v => -v))) };
  const lo = [1e9, 1e9], hi = [-1e9, -1e9]; for (const q of t.quads) for (const v of q.p) { const c = X.pt(item.m, v); for (const k of [0, 1]) { lo[k] = Math.min(lo[k], c[k]); hi[k] = Math.max(hi[k], c[k]); } }
  /* the frame: the whole thing, never cut, and as much of the figure as then fits, more of it toward the head */
  const high = Math.max((hi[1] - lo[1]) * 1.4, (hi[0] - lo[0]) * 1.3 / W * H, 12.8), head = X.pt(V, B.at([0, 16, 0])), pull = (k, room) => Math.max(-room, Math.min(room, head[k] - (lo[k] + hi[k]) / 2)), at = [0, 1].map(k => (lo[k] + hi[k]) / 2 + pull(k, Math.max(0, (high * (k ? 1 : W / H) - (hi[k] - lo[k])) / 2 - high * .05)));
  cam.tall = high; cam.mid = at; const back = X.chain(X.rot(0, cam.az, 0), X.rot(-cam.up, 0, 0)), it = { quads: t.quads, m: X.chain(back, item.m) };
  const flat = (v, glow) => F.map(l => ({ ...l, quads: l.quads.map(q => ({ p: q.p, color: [v, v, v], glow })) })), a = paint([...flat(0, 1), it], cam, [0, 0, 0]), b = paint([...flat(255, 1), it], cam, [255, 255, 255]), g = paint(flat(255, 0), cam), px = new Uint8Array(a.length);
  for (let i = 0; i < a.length; i += 4) {
    const seen = 1 - Math.max(0, Math.min(1, (b[i] - a[i] + b[i + 1] - a[i + 1] + b[i + 2] - a[i + 2]) / 765)), under = g[i + 3] / 255 * (1 - seen), light = 1 - (1 - g[i] / 255) * 1.3, all = seen + under;   // the thing, and the figure where nothing covers it
    if (all > .004) { for (const k of [0, 1, 2]) px[i + k] = Math.min(255, (a[i + k] + BODY[k] * light * under) / all); px[i + 3] = 255 * all; }
  }
  return px;
}
