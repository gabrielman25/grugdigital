// The headpiece cards: a light gray figure, the same on every card (body.js), who wears the headpiece, seen from the chest up and as large as it gets. See Poses in README.md.
// Runs in Node for the finished designs (make.mjs), and in a worker for the new ones that come as long as somebody scrolls (headpiece-maker/page/fresh.js).
import { place, quads, X } from '../tool-maker/gen/view.js'; import { build } from '../headpiece-maker/gen/index.js'; import { BODY } from './body.js'; import { body, eye, figure, paint, W, H } from './pose.js';
export { W, H };
/* the numbers are those of poses.js: lean, turn and head in degrees, arms: where the right and the left one point, cam: from which side, and from above. The face always looks nearly at us, and no arm comes in front of it */
const down = [.12, -1, .1], easy = [-8, 10], walk = [22, -22];
export const POSES = [
  { legs: easy, arms: [[-.3, -1, .15], [.3, -1, .15]], cam: [-28, 6] },                                  // ready
  { lean: 6, turn: 8, legs: walk, arms: [[-.25, -.8, -.7], [.25, -.6, .9]], head: [-4, -8, 0], cam: [-34, 8] },   // on the move
  { legs: easy, arms: [[-.9, .75, .1], down], head: [-6, 0, 0], cam: [-20, 4] },                          // a fist in the air
  { turn: -10, legs: easy, arms: [[-.7, -.75, .1], [.7, -.75, .1]], head: [4, 14, 0], cam: [-26, 12] },   // hands on the hips
  { turn: 14, legs: walk, arms: [[-1, .1, .3], [.35, -.95, -.2]], head: [0, -16, 0], cam: [-22, 6] },     // pointing the way
  { lean: -4, legs: easy, arms: [[-.85, .7, 0], [.85, .7, 0]], head: [-8, 4, 0], cam: [-18, 2] }          // won
];
/* m: what gen's build takes, { seed, density, params } */
export function headpiece(m) { const r = build(m.params, { seed: m.seed, density: m.density, finish: { shadow: { rays: 24 } }, only: 'head' }); return { quads: quads(r.model, Object.fromEntries(r.sheets.map(s => [s.key, { S: s.S, px: s.px.subarray(0, s.S * s.S * 4) }]))), at: r.model.display.head }; }
const flip = v => [-v[0], ...v.slice(1)], turned = p => ({ ...p, turn: -(p.turn || 0), arms: [flip(p.arms[1]), flip(p.arms[0])], legs: [p.legs[1], p.legs[0]], head: p.head && [p.head[0], -p.head[1], -p.head[2]], cam: [-p.cam[0], p.cam[1]] });
/* a picture of W x H, see-through round the figure. n: which pose */
export function shoot(t, n = 0, mirror = false) {
  const p0 = { lean: 0, ...POSES[n % POSES.length] }, p = mirror ? turned(p0) : p0, F = figure(p), cam = { az: p.cam[0], up: p.cam[1], at: [0, 0, 0] }, V = eye(cam);
  // the game's own place for something on a head: a quarter of a block up from the neck, turned half round, .625 of its size. The game counts y down there
  const neck = X.chain(body(p).trunk, X.move(0, 12, 0), X.rot(...(p.head || [0, 0, 0]))), item = { quads: t.quads, m: X.chain(neck, X.scale(16, -16, -16), X.move(0, -.25, 0), X.rot(0, 180, 0), X.scale(.625, -.625, -.625), place(t.at)) };
  /* the frame: the whole headpiece, and the figure down to its chest. Both sides get the same, so the head stays in the middle */
  const lo = [1e9, 1e9], hi = [-1e9, -1e9], grow = v => { for (const k of [0, 1]) { lo[k] = Math.min(lo[k], v[k]); hi[k] = Math.max(hi[k], v[k]); } }; for (const q of t.quads) for (const v of q.p) grow(X.pt(V, X.pt(item.m, v)));
  const o = X.pt(V, X.pt(neck, [0, 0, 0])), chest = o[1] - 4.5; lo[1] = Math.min(lo[1], chest); const mid = (lo[0] + hi[0]) / 2; cam.tall = Math.max((hi[1] - lo[1]) * 1.05, (hi[0] - lo[0]) * 1.1 / W * H, 15); cam.mid = [mid, lo[1] + cam.tall / 2 + (hi[1] - lo[1]) * .012];
  const flat = (v, glow) => F.map(l => ({ ...l, quads: l.quads.map(q => ({ p: q.p, color: [v, v, v], glow })) })), a = paint([...flat(0, 1), item], cam, [0, 0, 0]), b = paint([...flat(255, 1), item], cam, [255, 255, 255]), f = paint(flat(255, 0), cam), px = new Uint8Array(a.length);
  for (let i = 0; i < a.length; i += 4) {
    const seen = 1 - Math.max(0, Math.min(1, (b[i] - a[i] + b[i + 1] - a[i + 1] + b[i + 2] - a[i + 2]) / 765)), under = f[i + 3] / 255 * (1 - seen), light = 1 - (1 - f[i] / 255) * 1.3, all = seen + under;   // the headpiece, and the figure where nothing covers it
    if (all > .004) { for (const k of [0, 1, 2]) px[i + k] = Math.min(255, (a[i + k] + BODY[k] * light * under) / all); px[i + 3] = 255 * all; }
  }
  return px;
}
