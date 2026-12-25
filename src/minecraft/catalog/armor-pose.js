// The armor cards: the same one-color figure as on the other cards, in a player's own size, who wears the armor (or an armor with a trim on it) in an action pose. See Poses in README.md.
// Runs in Node for the finished designs (make.mjs), and in a worker for the new ones that come as long as somebody scrolls (armor-maker/page/fresh.js).
import { draw, X } from '../tool-maker/gen/view.js'; import { model } from '../armor-maker/gen/view3d.js';
export const W = 400, H = 320, SOLID = .82;   // SOLID: how strongly the figure covers what is behind it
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
/* L: { outer, inner }, what an armor is painted on. back: two pictures of W x H, the armor by itself and the figure (how light each spot is, a mask that the page fills with one color) */
export function shoot(L, n = 0, mirror = false, { w = W, h = H, ss = 2, pose = POSES[n % POSES.length] } = {}) {
  const p = mirror ? turned(pose) : pose, M = stand(p), V0 = X.chain(X.rot(p.up ?? 7, 0, 0), X.rot(0, -p.cam, 0)), lo = [1e9, 1e9], hi = [-1e9, -1e9], T = { inner: square(L.inner), outer: square(L.outer) }, armor = [], man = [];
  for (const [part, m] of Object.entries(M)) {
    for (const k of ['skin', 'inner', 'outer']) for (const q of PARTS[part][k]) for (const v of q.p) { const c = X.pt(V0, X.pt(m, v)); for (const i of [0, 1]) { lo[i] = Math.min(lo[i], c[i]); hi[i] = Math.max(hi[i], c[i]); } }
    man.push({ quads: both(PARTS[part].skin).map(q => ({ p: q.p, part })), m });
    for (const k of ['inner', 'outer']) if (PARTS[part][k].length) armor.push({ quads: both(PARTS[part][k]).map(q => ({ p: q.p, uv: q.uv.map(([a, b]) => [a * 16, b * 16 * T[k].k]), tex: T[k] })), m });
  }
  const tall = Math.max(hi[1] - lo[1], (hi[0] - lo[0]) / w * h) * 1.07, V = X.mul(X.move(-(lo[0] + hi[0]) / 2, -(lo[1] + hi[1]) / 2, 0), V0), paint = (list, bg) => draw(w, h, list.map(l => ({ quads: l.quads, m: X.mul(V, l.m) })), { view: X.id(), ortho: tall }, { ss, light: 'front', bg: bg && (() => bg) }), tone = (v, glow) => man.map(l => ({ ...l, quads: l.quads.map(q => ({ p: q.p, color: [v, v, v], glow })) }));
  const a = paint([...tone(0, 1), ...armor], [0, 0, 0]), b = paint([...tone(255, 1), ...armor], [255, 255, 255]), f = paint(tone(255, 0)), t = new Uint8Array(a.length), g = new Uint8Array(a.length);
  for (let i = 0; i < a.length; i += 4) {
    const seen = 1 - Math.max(0, Math.min(1, (b[i] - a[i] + b[i + 1] - a[i + 1] + b[i + 2] - a[i + 2]) / 765)); if (seen > .004) { for (const k of [0, 1, 2]) t[i + k] = Math.min(255, a[i + k] / seen); t[i + 3] = 255 * seen; }
    if (f[i + 3]) g[i + 3] = f[i + 3] * Math.max(0, Math.min(1, 1 - (1 - f[i] / 255) * 1.7)) * SOLID;
  }
  return { tool: t, figure: g };
}
