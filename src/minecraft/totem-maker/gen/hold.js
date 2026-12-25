/* How a totem sits in the player's hand, in the first and in the third person. Everything is said the way one sees it, and turned into the game's own display settings here:
     x to the player's right, y up, z back towards the player; in units of 16 to a block. A totem that isn't turned looks at the player.
     first person: from the player's eyes. third person: from the ground under the player, whose hand hangs at about [6, 12, -3]
   r: [turn, tip, roll] in degrees, the roll first. n: how large, in units along its longer side. at: a place. by: which point of the totem goes there, -1 to 1 in each way ([0, -1, 0] is the middle of its foot, after it was turned)
   A pack can't move the player's arm. So every hold is built round the arm as the game holds it, and the left hand is the mirror of the right one */
import { ap, euler, R } from './math.js';
const rad = Math.PI / 180, mul = (A, B) => A.map(r => [0, 1, 2].map(j => r[0] * B[0][j] + r[1] * B[1][j] + r[2] * B[2][j])), flip = A => [0, 1, 2].map(i => A.map(r => r[i])), as = (v, w) => v.map((c, i) => c + w[i]);
export const HOLDS = {
  hand: { name: 'Standing on your hand', first: { r: [-26, 0, 0], n: 10, by: [0, -1, 0], at: [8.4, -9.7, -10.7] }, third: null },
  ahead: { name: 'Looking where you look', first: { r: [162, 0, 0], n: 10.5, by: [0, -1, 0], at: [8, -9.6, -11] }, third: { r: [180, 0, 0], n: 11, by: [0, -1, 0], at: [6, 12, -4.4] } },
  cradle: { name: 'Cradled', pose: 'curl', first: { r: [10, -44, -82], n: 18, by: [0, 0, 0], at: [6.6, -7.6, -14] }, third: { r: [-6, -128, -102], n: 17, by: [0, -1, 1], at: [1.2, 13.4, -2.7] } },
  shoulder: { name: 'On your shoulder', pose: 'perch', first: { r: [206, 0, 0], n: 9, by: [0, -1, 0], at: [10.6, -6.4, -11.5] }, third: { r: [180, 0, 0], n: 9.5, by: [-1, -1, 0], at: [4.7, 24.2, .4] } },
  palm: { name: 'Sitting on your hand', pose: 'sit', first: { r: [-24, 6, 0], n: 9.5, by: [0, -1, 0], at: [7.6, -9.2, -11] }, third: { r: [180, 0, 0], n: 9, by: [0, -1, 0], at: [6, 12.2, -6.4] } },
  high: { name: 'Held up high', pose: 'cheer', first: { r: [-16, 0, 0], n: 13, by: [0, -1, 0], at: [8.6, -8.6, -14] }, third: { r: [180, 0, 0], n: 15.5, by: [-.4, -1, 1], at: [5.4, 14, -4.6] } },
  hug: { name: 'Hugged', pose: 'open', first: { r: [180, -10, 0], n: 15, by: [0, 1, 0], at: [2.4, -3.2, -13] }, third: { r: [180, 0, 0], n: 14.5, by: [0, 0, 1], at: [-.4, 15.5, -2.5] } },
  piggy: { name: 'Piggyback', pose: 'cling', first: { r: [205, 0, -14], n: 13, by: [1, 1, 0], at: [15.4, .5, -10.5] }, third: { r: [168, 0, -14], n: 14.5, by: [0, 1, -1], at: [6.2, 32.4, 4.35] } },
  peek: { name: 'Peeking up', pose: 'stand', first: { r: [-10, -8, 0], n: 22, by: [0, 1, 0], at: [5.4, -3, -12.5] }, third: { r: [180, 0, -20], n: 14, by: [-1, 0, -1], at: [6.4, 17, 2.3] } },
  hang: { name: 'Hanging on', pose: 'hang', first: { r: [-24, 0, 8], n: 10.5, by: [0, 1, 0], at: [10, 7.6, -13] }, third: { r: [180, 0, 0], n: 11.5, by: [0, 1, 0], at: [6, 15, -5.4] } },
  feet: { name: 'Upside down', pose: 'flop', first: { r: [-24, 0, 180], n: 11, by: [0, 1, 0], at: [9.4, 5.4, -13] }, third: { r: [180, 0, 180], n: 11.5, by: [0, 1, 0], at: [6, 13, -4] } },
  fly: { name: 'Flying ahead', pose: 'fly', first: { r: [186, 62, 0], n: 15, by: [0, 0, 0], at: [8, -6.4, -15] }, third: { r: [180, 72, 0], n: 17, by: [0, 1, 0], at: [8.6, 14.4, -5] } },
};
/* where an item is before its own settings, while the player stands still: [turn, place]. The third person's arm hangs 18 degrees to the front and sways by up to 6 to the side: the middle of that */
const spun = (x, y, z) => mul(mul(euler([0, 0, z]), euler([0, y, 0])), euler([x, 0, 0])), F = [[-1, 0, 0], [0, -1, 0], [0, 0, 1]], ARM = mul(F, mul(spun(-18, 0, 2.86), mul(euler([-90, 0, 0]), euler([0, 180, 0]))));
export const HAND = { first: { m: euler([0, 0, 0]), at: [8.96, -8.32, -11.52] }, third: { m: ARM, at: as(as([0, 24.016, 0], ap(F, [-5, 2, 0])), ap(ARM, [1, 2, -10])) } };
// [turn, tip, roll] and the matrix it stands for
export const turned = ([y, x, z]) => mul(mul(euler([0, y, 0]), euler([x, 0, 0])), euler([0, 0, z]));
export const angles = m => { const x = Math.asin(Math.max(-1, Math.min(1, -m[1][2]))); return Math.abs(m[1][2]) > .9999 ? [Math.atan2(-m[2][0], m[0][0]) / rad, x / rad, 0] : [Math.atan2(m[0][2], m[2][2]) / rad, x / rad, Math.atan2(m[1][0], m[1][1]) / rad]; };
// the game's order of the three turns: about x, then y, then z
const game = m => { const y = Math.asin(Math.max(-1, Math.min(1, m[0][2]))); return Math.abs(m[0][2]) > .9999 ? [Math.atan2(m[2][1], m[1][1]) / rad, y / rad, 0] : [Math.atan2(-m[1][2], m[2][2]) / rad, y / rad, Math.atan2(-m[0][1], m[0][0]) / rad]; };
const span = (dots, m) => { const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; for (const d of dots) { const v = ap(m, [d[0] - 8, d[1] - 8, d[2] - 8]); for (let k = 0; k < 3; k++) { if (v[k] < lo[k]) lo[k] = v[k]; if (v[k] > hi[k]) hi[k] = v[k]; } } return { lo, hi }; };
const long = dots => { const { lo, hi } = span(dots, euler([0, 0, 0])); return Math.max(hi[1] - lo[1], (hi[0] - lo[0]) * 1.1); };
/* a hold as the model file says it, never beyond what the game takes: 80 units away, 4 times the size */
export function toGame(h, which, dots) { const m = turned(h.r), { lo, hi } = span(dots, m), s = Math.min(4, h.n / long(dots)), by = h.by || [0, 0, 0], c = lo.map((v, i) => (v + (hi[i] - v) * (by[i] + 1) / 2) * s), H = HAND[which], T = flip(H.m); return { rotation: game(mul(T, m)).map(v => R(v, 2)), translation: ap(T, h.at.map((v, i) => v - c[i] - H.at[i])).map(v => R(Math.min(80, Math.max(-80, v)), 2)), scale: [s, s, s].map(v => R(v, 3)) }; }
/* one of our own holds round any totem: in the first person a wide one is made smaller until the middle of the screen is free, in the third it moves out of the player's body */
export function fits(h, which, dots) { const m = turned(h.r), { lo, hi } = span(dots, m), by = h.by || [0, 0, 0]; if (which !== 'first') { const s = h.n / long(dots), end = (k, v) => h.at[k] + (v - (lo[k] + (hi[k] - lo[k]) * (by[k] + 1) / 2)) * s, z = end(2, hi[2]), wall = end(1, hi[1]) > 24 ? -4.3 : -2.1; return h.at[2] < -2 && end(0, lo[0]) < 4.2 && z > wall ? { ...h, at: [h.at[0], h.at[1], h.at[2] - Math.min(3, z - wall)] } : h; } let n = h.n; for (let i = 0; i < 24; i++) { const s = n / long(dots), P = [0, 1, 2].map(k => [lo, hi].map(v => h.at[k] + (v[k] - (lo[k] + (hi[k] - lo[k]) * (by[k] + 1) / 2)) * s)), near = Math.max(3, -P[2][1]), far = Math.max(3, -P[2][0]), top = P[1][1] / (P[1][1] < 0 ? far : near), left = P[0][0] / (P[0][0] > 0 ? far : near); if (top < -.07 || left > .07) break; n *= .95; } return n === h.n ? h : { ...h, n }; }
/* and back: what a setting looks like, measured to the totem's middle. The start of every change by hand */
export function toHold(d, which, dots) { const H = HAND[which], m = mul(H.m, euler(d.rotation)), { lo, hi } = span(dots, m), s = d.scale[0], c = lo.map((v, i) => (v + hi[i]) / 2 * s); return tidy({ r: angles(m), at: as(as(ap(H.m, d.translation), H.at), c), n: s * long(dots) }, which); }
/* how far a hand can go: in the first person it stays in view, in the third within an arm's length of the player */
export const ROOM = { first: { at: [[-6, 15], [-12, 10], [-26, -7]], n: [4, 26] }, third: { at: [[-10, 18], [2, 42], [-18, 14]], n: [4, 32] } };
const lap = v => { v = ((v + 180) % 360 + 360) % 360 - 180; return R(v, 1); };
export function tidy(h, which) { if (!h || typeof h !== 'object' || !Array.isArray(h.r) || !Array.isArray(h.at)) return null; const Q = ROOM[which], num = v => Number.isFinite(+v) ? +v : 0, to = (v, [a, b]) => R(Math.min(b, Math.max(a, num(v))), 1); return { r: [0, 1, 2].map(i => lap(num(h.r[i]))), at: [0, 1, 2].map(i => to(h.at[i], Q.at[i])), n: to(h.n, Q.n) }; }
