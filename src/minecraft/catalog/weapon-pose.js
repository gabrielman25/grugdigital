// The gun, bow and crossbow cards: a light gray figure, the same on every card (body.js), that aims, draws or carries one, and the weapon from end to end. See Poses in README.md.
// Runs in Node for the finished designs (make.mjs), and in a worker for the new ones that come as long as somebody scrolls (weapon-maker/page/fresh.js).
import { quads, X } from '../tool-maker/gen/view.js'; import { build, FORMS, states } from '../weapon-maker/gen/index.js'; import { BODY } from './body.js'; import { body, eye, figure, flip, frame, paint, tone, W, H } from './pose.js';
export { W, H };
const add = (a, b, k = 1) => a.map((v, i) => v + b[i] * k), sub = (a, b) => add(a, b, -1), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], len = a => Math.hypot(...a), unit = a => a.map(v => v / (len(a) || 1)), cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
/* the numbers are those of poses.js. dir: where it points, up: which way its upper side looks, arm: the right arm, free: the left one when it can't reach the front end or the string, cam: from which side, and from above.
   step: how far it is loaded. Bows and crossbows are bent on most cards, because that is how people know them */
const walk = [26, -26], brace = [-24, 24], easy = [-8, 10], kneel = [58, -40], down = [.35, -1, .1], swing = [.3, -1, -.5], out = [.85, -.6, .1], DRAWN = '_draw_7', HALF = '_draw_4';
export const POSES = {
  gun: [
    { turn: -14, legs: brace, arm: [.05, 0, 1], dir: [.05, .02, 1], both: 1, cam: [-58, 8] },                                    // taking aim
    { lean: 8, turn: -8, legs: walk, arm: [-.05, -.75, .8], dir: [.1, -.35, 1], both: 1, cam: [-66, 6] },                      // on the move, low
    { turn: 10, legs: easy, arm: [-.1, -.1, 1], dir: [-.1, 1, 1.1], up: [0, .3, -1], free: down, cam: [-64, 4] },             // ready, pointing up
    { turn: -12, legs: brace, arm: [.05, .35, 1], dir: [.05, .42, 1], both: 1, cam: [-60, -8] },                                 // up at something big, from below
    { turn: -4, legs: easy, arm: [.55, -.45, .75], dir: [1, .42, .12], free: [.5, -.5, .8], cam: [-6, 6] },                     // across the chest
    { lean: 4, turn: -16, legs: kneel, arm: [.05, .02, 1], dir: [.05, -.12, 1], both: 1, cam: [-44, 22] },                      // from the front and above
    { turn: 6, legs: easy, arm: [-1, .05, .25], dir: [-1, .3, .3], free: swing, cam: [-16, 4] }                                   // held out to the side
  ],
  bow: [
    { turn: 24, legs: brace, arm: [.05, .02, 1], dir: [.05, .02, 1], string: 1, step: DRAWN, cam: [-62, 6] },                   // drawn
    { turn: 24, legs: brace, arm: [.05, .55, 1], dir: [.05, .55, 1], string: 1, step: DRAWN, cam: [-66, -4] },                   // at the sky
    { turn: 8, legs: easy, arm: [-1, .15, .3], dir: [-1, 1, .2], up: [.4, 1, 0], free: down, step: '', cam: [-10, 6] },                        // held out
    { lean: 6, turn: 26, legs: kneel, arm: [.05, -.12, 1], dir: [.05, -.12, 1], string: 1, step: DRAWN, cam: [-46, 14], roll: 16 }, // from the front, tilted
    { lean: 5, turn: 14, legs: walk, arm: [.05, -.5, 1], dir: [.05, -.3, 1], string: 1, step: HALF, cam: [-68, 4], roll: -10 }    // on the move
  ],
  crossbow: [
    { turn: -14, legs: brace, arm: [.05, 0, 1], dir: [.05, .02, 1], both: 1, step: DRAWN, cam: [-42, 26] },                      // taking aim, from above
    { turn: 8, legs: easy, arm: [-.6, .1, 1], dir: [-.75, 1, .2], up: [-.2, .1, 1], free: down, step: DRAWN, cam: [-24, 4] },  // held up, its upper side to us
    { lean: 6, turn: -8, legs: walk, arm: [-.05, -.7, .8], dir: [.1, -.25, 1], both: 1, step: DRAWN, cam: [-58, 30] },           // on the move
    { turn: -12, legs: kneel, arm: [.05, .3, 1], dir: [.05, .2, 1], both: 1, step: DRAWN, cam: [-30, 36] },                     // up from one knee
    { turn: -4, legs: easy, arm: [.5, -.35, .8], dir: [1, .4, .3], up: [-.3, .7, .75], free: [.5, -.5, .8], step: '', cam: [-8, 12] }  // across the chest
  ]
};
export const kindOf = form => FORMS[form].hold === 'bow' ? 'bow' : FORMS[form].family === 'crossbow' ? 'crossbow' : 'gun';
/* which pose the nth of a kind gets: { pose, mirror } */
export const nth = (form, n) => { const k = POSES[kindOf(form)].length; return { pose: n % k, mirror: (n + (n / k | 0)) % 2 === 1 }; };
/* a weapon, with its size in the hand. m: what gen's build takes, { seed, density, params } */
export function weapon(m, step = '') {
  const state = states(m.params.replaces).find(s => s.key === step), r = build(m.params, { seed: m.seed, density: m.density, state, finish: { shadow: { rays: 24 } } }), Q = quads(r.model, Object.fromEntries(r.sheets.map(s => [s.key, { S: s.S, px: s.px.subarray(0, s.S * s.S * 4) }])));
  return { quads: Q, s: r.model.display.thirdperson_righthand.scale[0], hand: r.hand };
}
const SHOULDER = [[-5.5, 10, 0], [5.5, 10, 0]], FIST = 8.5, THROUGH = .72, R = Math.PI / 180;   // THROUGH: where an arm is in front of the weapon, the weapon shows through it, as on the tools' cards
/* a picture of W x H, see-through round the figure. n: which pose of its kind */
export function shoot(m, n = 0, mirror = false) {
  const L = POSES[kindOf(m.params.form)], p = L[n % L.length], t = weapon(m, p.step), f = mirror ? flip : v => v, B = body(p), fist = add(B.at(SHOULDER[0]), unit(p.arm), FIST), x = unit(p.dir), u0 = p.up || [0, 1, 0], y0 = unit(sub(u0, x.map(v => v * dot(u0, x)))), z0 = cross(x, y0), a = (p.roll || 0) * R, y = y0.map((v, i) => v * Math.cos(a) + z0[i] * Math.sin(a));
  // the left hand: under the front end, or at the string, where a stiff arm can reach it
  const S = B.at(SHOULDER[1]), ends = t.quads.flatMap(q => q.p.map(v => (v[0] - t.hand[0]) * t.s)), front = Math.max(...ends), from = p.string ? -9 : 3.5, to = p.string ? -2 : front * .8; let left = p.free || down, best = 1.6;
  if (p.both || p.string) for (let k = from; k <= to; k += .25) { const h = sub(add(fist, x, k), S), miss = Math.abs(len(h) - FIST); if (miss < best) { best = miss; left = h; } } if (best === 1.6 && (p.both || p.string)) left = sub(add(fist, x, p.string ? -5 : 4), S);
  /* on a mirrored card the weapon is not turned into its own mirror image: only the figure, and where it points */
  const X1 = f(x), Y1 = f(y), M = X.chain(frame(f(fist), X1, Y1, cross(X1, Y1)), X.scale(t.s), X.move(...t.hand.map(v => -v))), F = figure(mirror ? { ...p, arms: [f(left), f(p.arm)], legs: [p.legs[1], p.legs[0]], turn: -(p.turn || 0) } : { ...p, arms: [p.arm, left] }), item = { quads: t.quads, m: M }, cam = { az: mirror ? -p.cam[0] : p.cam[0], up: p.cam[1], at: [0, 0, 0], tall: 1 };
  /* the frame: the weapon from end to end, as big as it gets. The figure is cut off wherever that takes it */
  const V = eye(cam), lo = [1e9, 1e9], hi = [-1e9, -1e9]; for (const q of t.quads) for (const v of q.p) { const c = X.pt(V, X.pt(M, v)); for (const k of [0, 1]) { lo[k] = Math.min(lo[k], c[k]); hi[k] = Math.max(hi[k], c[k]); } } cam.tall = Math.max((hi[1] - lo[1]) * 1.1, (hi[0] - lo[0]) * 1.1 / W * H); cam.mid = [(lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2];
  const g = paint(F.map(l => ({ ...l, quads: l.quads.map(q => ({ p: q.p, color: Array(3).fill(l.arm ? 255 : 236) })) })), cam), A = paint([...tone(F, 0), item], cam, [0, 0, 0]), C = paint([...tone(F, 255), item], cam, [255, 255, 255]), T = paint([item], cam), px = new Uint8Array(g.length);
  for (let i = 0; i < px.length; i += 4) {
    const seen = 1 - Math.max(0, Math.min(1, (C[i] - A[i] + C[i + 1] - A[i + 1] + C[i + 2] - A[i + 2]) / 765)), all = T[i + 3] / 255, on = Math.min(all, seen + Math.max(0, all - seen) * THROUGH), under = g[i + 3] / 255 * (1 - on), light = 1 - (1 - g[i] / 255) * 1.3, sum = on + under;
    if (sum > .004) { for (const k of [0, 1, 2]) px[i + k] = Math.min(255, (T[i + k] * on + BODY[k] * light * under) / sum); px[i + 3] = 255 * sum; }
  }
  return px;
}
