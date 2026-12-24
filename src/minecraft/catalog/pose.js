// The catalog's pictures: a one-color figure that holds a tool at the size it has in a player's hand, and the animals in the game's own poses. README.md says how to change them
import { quads, block, draw, X } from '../tool-maker/gen/view.js'; import { euler } from '../tool-maker/gen/display.js'; import { fitted } from '../tool-maker/page/gen.js'; import { order } from '../tool-maker/page/order.js'; import { readPack, frameAt } from '../tool-maker/page/pack.js';
export const W = 400, H = 320;
const R = Math.PI / 180, add = (a, b, k = 1) => a.map((v, i) => v + b[i] * k), sub = (a, b) => add(a, b, -1), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], len = a => Math.hypot(...a), unit = a => a.map(v => v / (len(a) || 1)), cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const frame = (o, x, y, z) => [x[0], y[0], z[0], o[0], x[1], y[1], z[1], o[1], x[2], y[2], z[2], o[2]], flip = v => v && [-v[0], ...v.slice(1)];

/* ===== the camera: az 0 looks at the front, -60 has the figure facing right. at: the middle of the picture. tall: how many player pixels fit in its height */
export const eye = c => X.chain(X.rot(c.up ?? 8, 0, 0), X.rot(0, -c.az, 0), X.move(...c.at.map(v => -v)));

/* ===== the figure: a player's own measures and joints (32 pixels tall). Arms and legs are one stiff block each, as in the game: they only turn at the shoulder and the hip (the owner's call).
   One pixel is one, y is up, it faces z, its right is -x. lean, turn, tilt: the body, in degrees. arms: where the right and the left one point. legs: how far each swings forward, in degrees */
const SHOULDER = [[-5.5, 10, 0], [5.5, 10, 0]], FIST = 8.5;
export const body = p => { const l = p.legs.map(d => d * R), hip = 12 * Math.max(...l.map(Math.cos)), trunk = X.chain(X.move(0, hip, 0), X.rot(0, p.turn || 0, 0), X.rot(p.lean || 0, 0, p.tilt || 0)); return { hip, trunk, at: v => X.pt(trunk, v), side: X.pt(X.rot(0, p.turn || 0, 0), [1, 0, 0]) }; };
const bone = (from, way, side, box) => { const y = unit(way), x = unit(sub(side, y.map(k => k * dot(side, y)))); return { quads: block(...box), m: frame(from, x, y, cross(x, y)) }; };
export function figure(p) {
  const { hip, trunk, at, side } = body(p), L = [{ quads: block([-4, 0, -2], [4, 12, 2]), m: trunk, key: 1 }, { quads: block([-3.9, 11, -1.9], [3.9, 14, 1.9]), m: trunk }, { quads: block([-4, 0, -4], [4, 8, 4]), m: X.chain(trunk, X.move(0, 12, 0), X.rot(...[0, 1, 2].map(i => p.head?.[i] || 0))), key: 1 }], half = X.rot(0, (p.turn || 0) / 2, 0);
  for (const i of [0, 1]) {
    L.push({ ...bone(at(SHOULDER[i]), p.arms[i], side, [[-1.5, -2, -2], [1.5, 10, 2]]), key: 1, arm: 1 });
    const a = p.legs[i] * R; L.push(bone(add([0, hip, 0], X.pt(half, [i ? 2 : -2, 0, 0])), X.pt(half, [0, -Math.cos(a), Math.sin(a)]), side, [[-1.98, i ? -.02 : 0, -2], [1.98, 12, 2]]));
  }
  for (const [f, t] of p.near || []) L.push({ quads: block(f, t), m: X.id() });
  return L;
}

/* ===== a tool, with its handle's middle and its size in the hand (the packs' own third person numbers) */
export function tool(item) {
  const r = fitted(order(item)), it = readPack({ [`assets/minecraft/models/item/${r.base}.json`]: new TextEncoder().encode(JSON.stringify({ parent: `tools_and_weapons:item/${r.base}` })), ...r.files })[0];
  const tex = Object.fromEntries(Object.entries(it.tex).map(([k, s]) => { const n = s.w * s.h * 4, f = frameAt(s, 20)[0]; return [k.slice(1), { S: s.w, px: s.px.subarray(f * n, f * n + n) }]; })), E = it.model.elements.filter(e => !/^effect/.test(e.name || '')), h = it.model.display.thirdperson_righthand, s = h.scale[0];
  const ap = (M, v) => M.map(q => q[0] * v[0] + q[1] * v[1] + q[2] * v[2]), M = euler(h.rotation), q = sub(add([0, 4, .5], ap(euler([0, -90, 55]), [-4.6 * .85, -4.6 * .85, 0])), h.translation), grip = [0, 1, 2].map(i => (M[0][i] * q[0] + M[1][i] * q[1] + M[2][i] * q[2]) / s + 8);   // where the packs put the hand
  const middle = y => { const l = E.filter(e => !e.rotation && e.from[1] <= y && e.to[1] >= y); if (!l.length) return [grip[0], y, grip[2]]; const b = l.sort((a, c) => (a.to[0] - a.from[0]) * (a.to[2] - a.from[2]) - (c.to[0] - c.from[0]) * (c.to[2] - c.from[2])); const e = b[b.length - 1], w = e.to[0] - e.from[0]; return w * s > 5 ? [grip[0], y, grip[2]] : [(e.from[0] + e.to[0]) / 2, y, (e.from[2] + e.to[2]) / 2]; };
  const ys = E.flatMap(e => [e.from[1], e.to[1]]);
  const solid = E.flatMap(e => quads({ elements: [e] }, { px: 1 }).flatMap(q => q.p));
  return { quads: quads(it.model, tex), solid, s, grip, middle, head: (Math.max(...ys) - grip[1]) * s, foot: (grip[1] - Math.min(...ys)) * s };
}
/* where the tool goes: at: the fist, dir: along the handle to the head, edge: where the working side looks, slide: how far up the handle that fist is, in player pixels */
export function held(t, { at, dir, edge, slide = 0 }) {
  const y = unit(dir), e = unit(sub(edge, y.map(k => k * dot(edge, y)))), x = e.map(v => -v), z = cross(x, y), g = t.middle(t.grip[1] + slide / t.s);
  return { quads: t.quads, m: X.chain(frame(at, x, y, z), X.scale(t.s), X.move(-g[0], -g[1], -g[2])), on: k => X.pt(X.chain(frame(at, x, y, z), X.scale(t.s), X.move(-g[0], -g[1], -g[2])), t.middle(t.grip[1] + (slide + k) / t.s)) };
}

/* a pose, for the tool it is given. arm: where the right arm points. dir: along the handle to the head, or tip: how high the head comes down, and across. edge: where the working side looks, forward and down if left out.
   both: the left hand takes the handle too, where a stiff arm can reach it. Otherwise it points to free. mirror: the same, facing the other way */
export function stage(p, t) {
  const f = p.mirror ? flip : v => v, slide = p.slide || 0, B = body(p), fist = add(B.at(SHOULDER[0]), unit(p.arm), FIST);
  let dir = p.dir; if (p.tip != null) { const y = Math.max(-.97, (p.tip - fist[1]) / (t.head - slide)), x = p.across || 0; dir = [x, y, Math.sqrt(Math.max(.01, 1 - y * y - x * x))]; } dir = unit(dir);
  const edge = p.edge || [0, -dir[2], dir[1]], G = held(t, { at: fist, dir, edge, slide }), S = B.at(SHOULDER[1]); let left = p.free, two = false;
  if (p.both) { let best = 1.3; for (let k = -t.foot - slide + 1; k < t.head * .55; k += .25) if (Math.abs(k) > 3.4) { const h = G.on(k), m = Math.abs(len(sub(h, S)) - FIST); if (m < best) { best = m; left = sub(h, S); two = true; } } }
  const T = held(t, { at: f(fist), dir: f(dir), edge: f(edge), slide }), near = (p.near ? p.near(add(fist, dir, t.head - slide)) : []);
  const F = figure(p.mirror ? { ...p, arms: [f(left), f(p.arm)], legs: [p.legs[1], p.legs[0]], turn: -(p.turn || 0), tilt: -(p.tilt || 0), head: p.head && [p.head[0], -p.head[1], -(p.head[2] || 0)], near: near.map(([a, b]) => [[-b[0], a[1], a[2]], [-a[0], b[1], b[2]]]) } : { ...p, arms: [p.arm, left], near });
  const cam = { az: p.mirror ? -p.cam[0] : p.cam[0], up: p.cam[1] ?? 8, at: [0, 0, 0], tall: 1 };
  /* the frame: the tool from end to end, as big as it gets (the owner's call). The figure is cut off wherever that takes it */
  const V = eye(cam), lo = [1e9, 1e9], hi = [-1e9, -1e9]; for (const v of t.solid) { const c = X.pt(V, X.pt(T.m, v)); for (const k of [0, 1]) { lo[k] = Math.min(lo[k], c[k]); hi[k] = Math.max(hi[k], c[k]); } }
  cam.tall = Math.max((hi[1] - lo[1]) * 1.09, (hi[0] - lo[0]) * 1.09 / W * H); cam.mid = [(lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2];
  return { figure: F, tool: T, two, cam };
}
const paint = (list, cam, bg, o = {}) => { const V = X.mul(X.move(-(cam.mid?.[0] || 0), -(cam.mid?.[1] || 0), 0), eye(cam)); return draw(W, H, list.map(l => ({ quads: l.quads, m: X.mul(V, l.m) })), { view: X.id(), ortho: cam.tall }, { ss: o.ss || 2, light: 'front', bg: bg && (() => bg) }); };
const tone = (list, v) => list.map(l => ({ ...l, quads: l.quads.map(q => ({ p: q.p, color: [v, v, v], glow: 1 })) }));
/* two pictures: the figure alone (how light each spot is, as a mask that the page fills with one color), and the tool. Where an arm is in front of the tool, the tool shows through it (the owner's call): THROUGH is how strongly */
const THROUGH = .72;
export function shoot(s) {
  const f = paint(s.figure.map(l => ({ ...l, quads: l.quads.map(q => ({ p: q.p, color: Array(3).fill(l.arm ? 255 : 232) })) })), s.cam), a = paint([...tone(s.figure, 0), s.tool], s.cam, [0, 0, 0]), b = paint([...tone(s.figure, 255), s.tool], s.cam, [255, 255, 255]), t = paint([s.tool], s.cam), n = new Uint8Array(f.length);
  for (let i = 0; i < a.length; i += 4) {
    const seen = 1 - Math.max(0, Math.min(1, (b[i] - a[i] + b[i + 1] - a[i + 1] + b[i + 2] - a[i + 2]) / 765)), all = t[i + 3] / 255; t[i + 3] = 255 * Math.min(all, seen + Math.max(0, all - seen) * THROUGH);
    if (f[i + 3]) { const s = f[i] / 255; n[i + 3] = f[i + 3] * Math.max(0, Math.min(1, 1 - (1 - s) * 1.7)); }
  }
  return { tool: t, figure: n };
}

/* ===== the animals. The shapes and the poses are the game's own (a wolf and a cat, y points down, they look along -z); a pose here is one that animal really takes in the game */
const Q = Math.PI / 2, T = .55 * Math.PI, sw = (a, b = a) => ({ backR: a, backL: -a, frontR: -b, frontL: b });
const WOLF = {
  boxes: [['head', [0, 0], [-2, -3, -2], [6, 6, 4]], ['head', [16, 14], [-2, -5, 0], [2, 2, 1]], ['head', [16, 14], [2, -5, 0], [2, 2, 1]], ['head', [0, 10], [-.5, -.02, -5], [3, 3, 4]], ['body', [18, 14], [-3, -2, -3], [6, 9, 6]], ['mane', [21, 0], [-3, -3, -3], [8, 6, 7]], ...['backR', 'backL', 'frontR', 'frontL'].map(k => [k, [0, 18], [0, 0, -1], [2, 8, 2]]), ['tail', [9, 18], [0, 0, -1], [2, 8, 2]]],
  stand: { head: [-1, 13.5, -7], body: [0, 14, 2, Q], mane: [-1, 14, -3, Q], tail: [-1, 12, 8, T], backR: [-2.5, 16, 7], backL: [.5, 16, 7], frontR: [-2.5, 16, -4], frontL: [.5, 16, -4] },
  sit: { head: [-1, 13.5, -7], body: [0, 18, 0, Math.PI / 4], mane: [-1, 16, -3, .4 * Math.PI], tail: [-1, 21, 6, T], backR: [-2.5, 22.7, 2, 1.5 * Math.PI], backL: [.5, 22.7, 2, 1.5 * Math.PI], frontR: [-2.49, 17, -4, 1.85 * Math.PI], frontL: [.51, 17, -4, 1.85 * Math.PI] } };
const CAT = {
  boxes: [['head', [0, 0], [-2.5, -2, -3], [5, 4, 5]], ['head', [0, 24], [-1.5, -.001, -4], [3, 2, 2]], ['head', [0, 10], [-2, -3, 0], [1, 1, 2]], ['head', [6, 10], [1, -3, 0], [1, 1, 2]], ['body', [20, 0], [-2, 3, -8], [4, 16, 6]], ['tail', [0, 15], [-.5, 0, 0], [1, 8, 1]], ['tip', [4, 15], [-.5, 0, 0], [1, 8, 1]], ['backL', [8, 13], [-1, 0, 1], [2, 6, 2]], ['backR', [8, 13], [-1, 0, 1], [2, 6, 2]], ['frontL', [40, 0], [-1, 0, 0], [2, 10, 2]], ['frontR', [40, 0], [-1, 0, 0], [2, 10, 2]]],
  stand: { head: [0, 15, -9], body: [0, 12, -10, Q], tail: [0, 15, 8, .9], tip: [0, 20, 14, 1.7278761], backL: [1.1, 18, 5], backR: [-1.1, 18, 5], frontL: [1.2, 14.1, -5], frontR: [-1.2, 14.1, -5] },
  sit: { head: [0, 11.7, -8], body: [0, 8, -5, Q / 2], tail: [0, 23, 6, 1.7278761], tip: [0, 22, 13.2, 2.670354], backL: [1.1, 21, 1, -Q], backR: [-1.1, 21, 1, -Q], frontL: [1.2, 16.1, -7, -.157], frontR: [-1.2, 16.1, -7, -.157] },
  sneak: { head: [0, 17, -9], body: [0, 13, -10, Q], tail: [0, 16, 8, Q], tip: [0, 16, 16, Q], backL: [1.1, 18, 5], backR: [-1.1, 18, 5], frontL: [1.2, 14.1, -5], frontR: [-1.2, 14.1, -5] },
  run: { head: [0, 15, -9], body: [0, 12, -10, Q], tail: [0, 15, 8, Q], tip: [0, 15, 16, Q], backL: [1.1, 18, 5], backR: [-1.1, 18, 5], frontL: [1.2, 14.1, -5], frontR: [-1.2, 14.1, -5] },
  lie: { head: [0, 15, -9, 0, 1.27, -1.27], body: [0, 12, -10, Q], tail: [0, 15, 8, .8], tip: [0, 20, 14, -.4], backL: [1.1, 18, 5, -.4], backR: [-.3, 20, 5, .5, 0, -.5], frontL: [1.2, 14.1, -5, -1.27], frontR: [-.2, 14.1, -5, -.47, 0, -.2] } };
/* a box's six sides, each with its place on the 64 x 32 picture */
function sides([, [u, v], o, [w, h, d]], g) {
  o = o.map(k => k - g); const a = w + 2 * g, b = h + 2 * g, c = d + 2 * g, P = (i, j, k) => [o[0] + i * a, o[1] + j * b, o[2] + k * c];
  return [[[u + d, v + d, w, h], P(0, 0, 0), [a, 0, 0], [0, b, 0]], [[u + 2 * d + w, v + d, w, h], P(1, 0, 1), [-a, 0, 0], [0, b, 0]], [[u, v + d, d, h], P(0, 0, 1), [0, 0, -c], [0, b, 0]], [[u + d + w, v + d, d, h], P(1, 0, 0), [0, 0, c], [0, b, 0]], [[u + d, v, w, d], P(0, 0, 1), [a, 0, 0], [0, 0, -c]], [[u + d + w, v, w, d], P(0, 1, 1), [a, 0, 0], [0, 0, -c]]];
}
const TURNS = { pad: sw(.3), step: sw(.55), stride: sw(-.5), dash: sw(.95), leap: sw(-.9) };
/* pose: { as: 'stand' or another of the shape's, legs: one of TURNS or 'pounce', head: [up and down, left and right, tilt] and tail: [up, wag] in radians, az, up, roll } */
export function animal(layers, cat, p) {
  const A = cat ? CAT : WOLF, J = A[p.as || 'stand'], legs = p.legs === 'pounce' ? { backL: .8, backR: .55, frontL: -.6, frontR: -.85 } : TURNS[p.legs] || {}, X0 = [1, 0, 0, 0, 0, -1, 0, 24, 0, 0, -1, 0], lie = p.as === 'lie' ? X.chain(X.move(0, 24, 0), X.rot(0, 0, 90), X.move(-4, -18, 0)) : X.id();
  const joint = k => { const [x, y, z, a = 0, b = 0, c = 0] = J[k], h = k === 'head' && p.head || [0, 0, 0], t = /tail|tip/.test(k) && p.tail || [0, 0]; return X.chain(X.move(x, y, z), X.rot(0, 0, (c + (h[2] || 0)) / R), X.rot(0, (b + (h[1] || 0) + (t[1] || 0)) / R, 0), X.rot((a + (h[0] || 0) + (t[0] || 0) + (legs[k] || 0)) / R, 0, 0)); };
  const L = []; for (const l of layers) { const S = l.width, px = new Uint8ClampedArray(S * S * 4); px.set(l.data); if (l.tint) for (let i = 0; i < l.data.length; i++) if (i % 4 < 3) px[i] = px[i] * l.tint[i % 4] / 255;
    for (const b of A.boxes) L.push({ m: X.chain(X0, lie, joint(b[0])), quads: sides(b, l.grow || 0).map(([[u, v, w, h], o, x, y]) => { const e = .004, k = 16 / 64; return { p: [o, add(o, y), add(add(o, x), y), add(o, x)], uv: [[u + e, v + e], [u + e, v + h - e], [u + w - e, v + h - e], [u + w - e, v + e]].map(q => q.map(n => n * k)), tex: { S, px } }; }) }); }
  const cam = { az: p.az, up: p.up ?? 15, at: [0, 0, 0], tall: 1 }, V = eye(cam), lo = [1e9, 1e9], hi = [-1e9, -1e9]; let low = 1e9;
  for (const l of L) for (const g of l.quads) for (const v of g.p) { const w = X.pt(l.m, v), c = X.pt(V, w); low = Math.min(low, w[1]); for (const k of [0, 1]) { lo[k] = Math.min(lo[k], c[k]); hi[k] = Math.max(hi[k], c[k]); } }
  cam.tall = Math.max(cat ? 19 : 25, (hi[1] - lo[1]) * 1.16, (hi[0] - lo[0]) * 1.12 / W * H); cam.mid = [(lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2 - cam.tall * .01];
  return { list: L, cam, low };
}
export function shootAnimal(a) {
  const V = X.mul(X.move(-a.cam.mid[0], -a.cam.mid[1], 0), eye(a.cam)), go = (list, ss) => draw(W, H, list.map(l => ({ quads: l.quads, m: X.mul(V, l.m) })), { view: X.id(), ortho: a.cam.tall }, { ss, light: 'world' });
  const pic = go(a.list, 2), flat = go(a.list.map(l => ({ m: X.mul([1, 0, 0, .8, 0, 0, 0, a.low, 0, 0, 1, -.8], l.m), quads: l.quads.flatMap(q => [q.p, [...q.p].reverse()].map(p => ({ p, color: [0, 0, 0] }))) })), 1), out = new Uint8Array(pic.length);
  let s = Float32Array.from({ length: W * H }, (_, i) => flat[i * 4 + 3]); const r = 6;
  for (let n = 0; n < 4; n++) { const o = new Float32Array(W * H), row = n % 2 === 0, N = row ? W : H, M = row ? H : W, at = (i, j) => row ? j * W + i : i * W + j; for (let j = 0; j < M; j++) { let c = 0; for (let i = -r; i < N; i++) { if (i + r < N) c += s[at(i + r, j)]; if (i - r - 1 >= 0) c -= s[at(i - r - 1, j)]; if (i >= 0) o[at(i, j)] = c / (2 * r + 1); } } s = o; }
  for (let i = 0; i < W * H; i++) { const b = pic[i * 4 + 3] / 255, c = s[i] / 255 * .3 * (1 - b), k = b + c; if (!k) continue; const ink = [31, 26, 23]; for (const j of [0, 1, 2]) out[i * 4 + j] = Math.min(255, (pic[i * 4 + j] * 1.06 * b + ink[j] * c) / k); out[i * 4 + 3] = k * 255; }
  return out;
}
