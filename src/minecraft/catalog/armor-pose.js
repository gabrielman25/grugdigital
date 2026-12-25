// The armor cards: a light gray figure, the same on every card (the owner's call, December 24, 2026), in a player's own size, who wears the armor (or an armor with a trim on it) in an action pose. See Poses in README.md.
// Runs in Node for the finished designs (make.mjs), and in a worker for the new ones that come as long as somebody scrolls (armor-maker/page/fresh.js).
import { draw, X } from '../tool-maker/gen/view.js'; import { model } from '../armor-maker/gen/view3d.js';
export const W = 400, H = 320, BODY = [224, 227, 232];   // BODY: light enough to be white beside the colors, gray enough to stand apart from white armor and a cream card
const R = Math.PI / 180, dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], unit = a => { const l = Math.hypot(...a) || 1; return a.map(v => v / l); }, cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const frame = (o, x, y, z) => [x[0], y[0], z[0], o[0], x[1], y[1], z[1], o[1], x[2], y[2], z[2], o[2]], flip = v => [-v[0], ...v.slice(1)];
/* how it stands. The figure looks to +z, its right is -x, y is up, a pixel is one. lean, turn, tilt: the body in degrees. arms: where the right and the left one point. legs: how far each swings forward, in degrees.
   cam: how far the picture is taken from the side, and from above. Arms and legs are one stiff block each, as in the game */
export const POSES = [
  { arms: [[-.5, -1, .25], [.5, -1, .1]], legs: [6, -8], cam: -26 },                                     // ready
  { lean: 14, arms: [[-.12, -.75, -.8], [.12, -.35, 1]], legs: [40, -38], head: [-10, 0, 0], cam: -52 },   // running
  { arms: [[-.45, 1, .2], [.55, -.9, .15]], legs: [4, -6], head: [-6, 12, 0], cam: -24 },                  // a fist in the air
  { turn: 10, arms: [[-1, .12, .45], [.45, -.95, -.2]], legs: [18, -18], head: [0, -14, 0], cam: -12 },                      // pointing the way
  { arms: [[-.9, -.45, .25], [.9, -.45, .25]], legs: [9, -11], cam: -20 },                                // arms wide
  { lean: 8, arms: [[-.2, .15, 1], [.35, -.35, .9]], legs: [-24, 26], head: [-4, 10, 0], cam: -36 },       // on guard
  { lean: -4, arms: [[-.6, .85, .1], [.6, .85, .1]], legs: [12, -14], head: [-10, 0, 0], cam: -22 },       // won
  { lean: 4, arms: [[-.1, -1, .42], [.1, -1, -.42]], legs: [-22, 22], cam: -44 }                          // walking
];
const PARTS = model(false), both = Q => Q.flatMap(q => [q, { ...q, p: [q.p[0], q.p[3], q.p[2], q.p[1]], uv: [q.uv[0], q.uv[3], q.uv[2], q.uv[1]] }]);   // a helmet has an inside too
/* where each part goes, from the game's own way of counting (y down, the front at -z) */
function stand(p) {
  const l = p.legs.map(d => d * R), hip = 12 * Math.max(...l.map(Math.cos)), T = X.chain(X.move(0, hip, 0), X.rot(0, p.turn || 0, 0), X.rot(p.lean || 0, 0, p.tilt || 0)), side = X.pt(X.rot(0, p.turn || 0, 0), [1, 0, 0]), over = X.scale(1, -1, -1), half = X.rot(0, (p.turn || 0) / 2, 0);
  const hang = (o, way, s) => { const y = unit(way), x = unit(s.map((k, i) => k - y[i] * dot(s, y))); return frame(o, x, y, cross(x, y)); }, hipAt = i => X.pt(half, [i ? 1.9 : -1.9, 0, 0]).map((v, k) => v + (k === 1 ? hip : 0));
  return { body: X.chain(T, X.move(0, 12, 0), over), head: X.chain(T, X.move(0, 12, 0), X.rot(...(p.head || [0, 0, 0])), over), armR: hang(X.pt(T, [-5, 10, 0]), p.arms[0], side), armL: hang(X.pt(T, [5, 10, 0]), p.arms[1], side), ...Object.fromEntries([0, 1].map(i => [i ? 'legL' : 'legR', hang(hipAt(i), X.pt(half, [0, -Math.cos(l[i]), Math.sin(l[i])]), X.pt(half, [1, 0, 0]))])) };
}
const turned = p => ({ ...p, cam: -p.cam, turn: -(p.turn || 0), tilt: -(p.tilt || 0), head: p.head && [p.head[0], -p.head[1], -p.head[2]], arms: [flip(p.arms[1]), flip(p.arms[0])], legs: [p.legs[1], p.legs[0]] });
const square = S => { const px = new Uint8Array(S.w * S.w * 4); px.set(S.px); return { S: S.w, px, k: S.h / S.w }; };
/* a trim lies on its armor: one picture, as fine as both of them */
export const over = (a, t) => { const on = (A, B) => { const px = A.px.slice(); for (let i = 0; i < px.length; i += 4) if (B.px[i + 3]) px.set(B.px.subarray(i, i + 4), i); return { w: A.w, h: A.h, px }; }; return { outer: on(a.outer, t.outer), inner: on(a.inner, t.inner) }; };
/* L: { outer, inner }, what an armor is painted on. back: a picture of W x H, see-through round the figure. body: another color for whoever wears it */
export function shoot(L, n = 0, mirror = false, { w = W, h = H, ss = 2, body = BODY, pose = POSES[n % POSES.length] } = {}) {
  const p = mirror ? turned(pose) : pose, M = stand(p), V0 = X.chain(X.rot(p.up ?? 7, 0, 0), X.rot(0, -p.cam, 0)), lo = [1e9, 1e9], hi = [-1e9, -1e9], T = { inner: square(L.inner), outer: square(L.outer) }, armor = [], man = [];
  for (const [part, m] of Object.entries(M)) {
    for (const k of ['skin', 'inner', 'outer']) for (const q of PARTS[part][k]) for (const v of q.p) { const c = X.pt(V0, X.pt(m, v)); for (const i of [0, 1]) { lo[i] = Math.min(lo[i], c[i]); hi[i] = Math.max(hi[i], c[i]); } }
    man.push({ quads: both(PARTS[part].skin).map(q => ({ p: q.p, part })), m });
    for (const k of ['inner', 'outer']) if (PARTS[part][k].length) armor.push({ quads: both(PARTS[part][k]).map(q => ({ p: q.p, uv: q.uv.map(([a, b]) => [a * 16, b * 16 * T[k].k]), tex: T[k] })), m });
  }
  const tall = Math.max(hi[1] - lo[1], (hi[0] - lo[0]) / w * h) * 1.07, V = X.mul(X.move(-(lo[0] + hi[0]) / 2, -(lo[1] + hi[1]) / 2, 0), V0), paint = (list, bg) => draw(w, h, list.map(l => ({ quads: l.quads, m: X.mul(V, l.m) })), { view: X.id(), ortho: tall }, { ss, light: 'front', bg: bg && (() => bg) }), tone = (v, glow) => man.map(l => ({ ...l, quads: l.quads.map(q => ({ p: q.p, color: [v, v, v], glow })) }));
  const a = paint([...tone(0, 1), ...armor], [0, 0, 0]), b = paint([...tone(255, 1), ...armor], [255, 255, 255]), f = paint(tone(255, 0)), px = new Uint8Array(a.length);
  for (let i = 0; i < a.length; i += 4) {
    const seen = 1 - Math.max(0, Math.min(1, (b[i] - a[i] + b[i + 1] - a[i + 1] + b[i + 2] - a[i + 2]) / 765)), under = f[i + 3] / 255 * (1 - seen), light = 1 - (1 - f[i] / 255) * 1.3, all = seen + under;   // the armor, and the body where nothing covers it
    if (all > .004) { for (const k of [0, 1, 2]) px[i + k] = Math.min(255, (a[i + k] + body[k] * light * under) / all); px[i + 3] = 255 * all; }
  }
  return px;
}
