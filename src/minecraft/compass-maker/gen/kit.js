// The building kit for compasses and clocks: round things, pointers that turn to any angle, and paints that know where they are on the face.
import { T, hash, ramp7 } from './brush.js'; import { mat, lightOf } from './palette.js'; import { lab } from './color.js'; import { Shape } from './shape.js'; import * as look from './look.js';
const RAD = Math.PI / 180, { sin, cos, hypot, atan2, min, max, abs, floor, round, PI } = Math;
export const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
/* a ramp from any color */
const memo = {}; export const ink = (h, set = {}) => memo[h + JSON.stringify(set)] ||= ramp7(hex(h), { pop: 1.12, L: Math.min(.9, Math.max(.3, lab(hex(h))[0])), ...set });
export const LIGHT = [-.5, .74, .45], toLight = n => n[0] * LIGHT[0] + n[1] * LIGHT[1] + n[2] * LIGHT[2];
export const mod = (a, n) => ((a % n) + n) % n;
/* degrees clockwise from "up" of a place on the face */
export const bearing = (x, y) => mod(atan2(x, y) / RAD, 360);
/* the shortest way from one angle to another, -180 to 180 */
export const apart = (a, b) => mod(a - b + 180, 360) - 180;
export const lerp = (a, b, t) => a + (b - a) * t, clamp = (v, a = 0, b = 1) => max(a, min(b, v)), smooth = t => { t = clamp(t); return t * t * (3 - 2 * t); };
export { T, hash, mat, lightOf, look, RAD };

/* ---- paints ---- */
/* what is turned on a lathe: bright toward the light, with a bevel. at: the middle, R: outer radius, w: width of the band */
export const turned = (ramp, [cx, cy], R, w, { tone = 0, bevel = 1, notch = 0, inlay, every = 2, seed = 0 } = {}) => c => {
  const n = c.n; if (abs(n[2]) < .5) return T(ramp, 2.7 + tone + toLight(n) * 2 + (c.d > 1 && notch && mod(floor(bearing(c.X - cx, c.Y - cy) / notch), 2) ? -1 : 0));
  const x = c.X - cx, y = c.Y - cy, r = hypot(x, y) || 1, k = clamp((r - (R - w)) / w), l = (x * -.56 + y * .83) / r; let t = 3.3 + tone;
  if (k > .62) t += l * 1.9 * bevel; else if (k < .3) t += -l * 1.7 * bevel - .2; else t += 1.1 * bevel + l * .5;
  if (inlay && k > .25 && k < .75 && mod(round(bearing(x, y) / 22.5 * 2), every * 2) === 0) return T(inlay, 4.4 + l * .8);
  if (hash(floor(x * c.d), floor(y * c.d), seed) > .965) t += .8; return T(ramp, t); };
/* plain faces of a box by where they look: for small moving things */
export const plain = (ramp, { tone = 0, light = 0, rim = .7 } = {}) => c => { let t = 2.9 + tone + toLight(c.n) * 1.9; if (rim && abs(c.n[2]) > .5) { const e = min(c.x, c.y, c.W - c.x, c.H - c.y); if (e < 1 / c.d && min(c.W, c.H) > 2) t += (c.y > c.H - 1 / c.d || c.x < 1 / c.d) ? rim : -rim; } return T(ramp, t, light); };
/* a pointer with a ridge down its middle: one side catches the light. head: color ahead, tail: color behind */
export const ridge = (head, tail = head, { split = 0, light = 0, tone = 0 } = {}) => c => { const R = c.s > split ? head : tail; if (c.n[2] > .5) return T(R, (c.q * c.lq < 0 ? 5 : 2.9) + tone, light); if (c.n[2] < -.5) return T(R, 1.4, light); return T(R, 2.4 + tone + toLight(c.n) * 1.6, light); };
/* smooth on top, for hands and arrows */
export const flatTop = (R, { light = 0, tone = 0, edge = 1 } = {}) => c => c.n[2] > .5 ? T(R, 4 + tone + (c.q * c.lq < 0 ? .5 : -.3) * edge, light) : T(R, 2.4 + tone + toLight(c.n) * 1.7, light);
/* a round thing out of flat picture: light on a ball */
export const round3 = (x, y, r) => { const k = hypot(x, y) / r; if (k > 1) return -9; const z = Math.sqrt(1 - k * k); return (x / r) * -.5 + (y / r) * .62 + z * .6; };

export function kit({ P, d, seed, rng }) {
  const o = { P, d, seed, rng, S: new Shape(d), M: null };
  /* the colors that a kind takes from its settings. uses: which settings it really takes, so a page can show only those */
  o.uses = new Set(); o.P = Object.defineProperty({ ...P }, 'skin', { enumerable: true, get: () => { o.uses.add('skin'); return P.skin; } }); for (const [k, id, get] of [['A', 'metal', () => mat('metal', P.metal)], ['A2', 'metal', () => mat('metal', P.metal, { L: .42, span: .9 })], ['W', 'wood', () => mat('wood', P.wood)], ['W2', 'wood', () => mat('wood', P.wood, { L: .34 })], ['R', 'stone', () => mat('stone', P.stone)], ['N', 'paint', () => mat('paint', P.paint)], ['N2', 'paint2', () => mat('paint', P.paint2)], ['L', 'leather', () => mat('leather', P.leather)], ['G', 'gem', () => mat('gem', P.gem)], ['GL', 'gem', () => lightOf(P.gem)]]) { let v; Object.defineProperty(o, k, { get: () => { o.uses.add(id); return v ||= get(); } }); }
  o.dark = ink('#23202c', { pop: 1.2 }); o.white = ink('#efeadb', { L: .86, span: .8 }); o.paper = ink('#dcc79a', { L: .78, span: .9 }); o.black = ink('#2b2a33', { L: .34 });
  Object.defineProperty(o, 'glow', { get: () => o.GL.C[6] });
  const S = () => o.M || o.S;
  /* a box: middle on the face, size on the face, from depth z0 to z1 */
  o.box = (name, [x, y], [w, h], [z0, z1], paint, set = {}) => { S().box(name, [x, y, (z0 + z1) / 2], [w, h, z1 - z0], paint, set); return S().parts.at(-1); };
  o.card = (name, [x, y], [w, h], z, paint, set = {}) => { S().card(name, [x, y, z], [w, h], paint, set); return S().parts.at(-1); };
  /* a flat circle. The painter gets the place from its middle as i, j */
  o.face = (name, [x, y], R, z, paint, set = {}) => { const W = Math.ceil(R - .01) * 2; return o.card(name, [x, y], [W, W], z, c => { c.i = c.X - x; c.j = c.Y - y; return hypot(c.i, c.j) <= R + .02 ? paint(c) : null; }, set); };
  /* a ring of straight pieces, 16 or 8 of them, exactly on the turns the game allows. skipAt: leaves pieces out */
  o.ring = (name, at, R, w, z, paint, { n = 16, skipAt, set = {}, each } = {}) => { const a = 360 / n, L = 2 * R * Math.tan(PI / n), m = R - w / 2; for (let k = 0; k < n; k++) { if (skipAt?.(k)) continue; const p = [at[0] + sin(k * a * RAD) * m, at[1] + cos(k * a * RAD) * m]; o.box(`${name} ${k}`, p, [L, w], z, each ? each(k) : paint, { turn: -k * a, ...set }); } return o; };
  /* a round body: straight pieces outside, whole inside, with round faces */
  o.drum = (name, at, R, [z0, z1], paint, { n = 16, front = paint, back = paint } = {}) => { o.ring(name + ' side', at, R, max(2, R * .3), [z0, z1], paint, { n, set: { skip: ['south', 'north'] } }); if (front) o.face(name + ' front', at, R, z1, front); if (back) o.face(name + ' back', at, R, z0, back, { back: true }); return o; };
  /* a ball seen from all sides, three boxes */
  o.ball = (name, [x, y], r, z, paint, set = {}) => { const a = r * 2, b = r * 1.36, k = r * 1.72; o.box(name, [x, y], [a, b], [z - b / 2, z + b / 2], paint, set); o.box(name + ' high', [x, y], [b, a], [z - b / 2, z + b / 2], paint, set); o.box(name + ' deep', [x, y], [b, b], [z - r, z + r], paint, set); if (r > 1.9) o.box(name + ' round', [x, y], [k, k], [z - k / 2 * .8, z + k / 2 * .8], paint, set); return o; };
  /* a big round ball: three belts of eight sides each, with the corners filled */
  o.globe = (name, [x, y], r, z, paint, set = {}) => { const a = r * 2, b = r * .83, c = [z - b / 2, z + b / 2]; for (const k of [0, 45, 90, 135]) o.box(`${name} a${k}`, [x, y], [a, b], c, paint, { turn: k, ...set }); o.box(name + ' b0', [x, y], [b, b], [z - r, z + r], paint, set); for (const k of [45, -45]) { o.box(`${name} b${k}`, [x, y], [b, a], c, paint, { rot: ['x', k, [x, y, z]], ...set }); o.box(`${name} c${k}`, [x, y], [a, b], c, paint, { rot: ['y', k, [x, y, z]], ...set }); } o.box(name + ' core', [x, y], [r * 1.24, r * 1.24], [z - r * .62, z + r * .62], paint, set); return o; };
  /* light that falls on what is near. Put it on the last part or on its own */
  o.lamp = ([x, y, z], color, power = 1, reach = 7) => { S().parts.at(-1).lamp = { at: [x, y, z], color, power, reach }; return o; };
  /* ---- things that turn ----
     deg: clockwise from up. Everything is placed exactly at that angle. Its boxes can only be turned in steps of 22.5, so in between a pointer is laid out of short pieces with their middles exactly on the line */
  o.turner = (deg, [cx, cy] = [0, 0]) => {
    const t = deg * RAD, D = [sin(t), cos(t)], Q = [cos(t), -sin(t)], lq = Math.sign(Q[0] * LIGHT[0] + Q[1] * LIGHT[1]) < 0 ? 1 : -1, lo = floor(deg / 22.5 + 1e-6) * 22.5, part = (deg - lo) / 22.5, even = part < 1e-4, know = paint => c => { const x = c.X - cx, y = c.Y - cy; c.s = x * D[0] + y * D[1]; c.q = x * Q[0] + y * Q[1]; c.lq = lq; return paint(c); };
    const U = { deg, D, Q, at: (q, s) => [cx + Q[0] * q + D[0] * s, cy + Q[1] * q + D[1] * s],
      /* a long part on the line itself. runs: [[from, to, width]], along the line from the middle outward */
      spine(name, runs, z, paint, set = {}) { const pt = know(paint); let n = 0; for (const [a, b, w] of runs) { if (b - a < .05) continue; if (even) { o.box(`${name} ${++n}`, U.at(0, (a + b) / 2), [w, b - a], z, pt, { turn: -lo, ...set }); continue; }
          // short and wide: side by side in columns, leaning left on the left and right on the right
          if (w > (b - a) * 1.25 && w > 2.6) { const k = max(2, round(w / 2.6)); for (let i = 0; i < k; i++) { const q = ((i + .5) / k - .5) * w, hi = abs(part - .5) < 1e-4 ? q < -.01 || (abs(q) < .01 && round(a) % 2) : part > .5; o.box(`${name} ${++n}`, U.at(q, (a + b) / 2), [w / k + .3, b - a + .2], z, pt, { turn: -(lo + (hi ? 22.5 : 0)), ...set }); } continue; }
          // everything else: short pieces one after the other, each with its middle on the line and all leaning the same way. The edge steps by about a tenth of the piece's length
          const L = max(.8, min(1.5, w * .6)), hi = part > .5 - 1e-4, N = max(1, round((b - a) / L)), len = (b - a) / N, lean = abs(hi ? 22.5 - part * 22.5 : part * 22.5) * RAD; for (let k = 0; k < N; k++) o.box(`${name} ${++n}`, U.at(0, a + (k + .5) * len), [w, len + (N > 1 ? w * sin(lean) * .9 + .05 : 0)], z, pt, { turn: -(lo + (hi ? 22.5 : 0)), ...set }); } return U; },
      /* a part beside the line, or one with a turn of its own (clockwise, a multiple of 22.5). Its middle is exact, its turn the nearest one, mirrored left and right */
      piece(name, [q, s], [w, h], z, paint, { turn = 0, still, ...set } = {}) { const near = part === .5 || abs(part - .5) < 1e-4 ? (q < -.01 ? 1 : q > .01 ? 0 : mod(round(s), 2)) : round(part), a = still ? 0 : lo + near * 22.5 + turn; o.box(name, U.at(q, s), [w, h], z, know(paint), { turn: -a, ...set }); return U; } };
    return U; };
  return o;
}
