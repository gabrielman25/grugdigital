// How a wand sits in the hand, in a slot and on the ground. After the tool maker's display.js: the grip is moved to where the game holds the lower left corner of a flat tool picture.
// A wand is held up like a torch, so its fire is above the fist and in sight, and not straight ahead like a sword
import { euler } from './display.js';
const R3 = (v, n = 4) => +v.toFixed(n) + 0, ap = (M, v) => M.map(r => r[0] * v[0] + r[1] * v[1] + r[2] * v[2]);
export const TURN = { third: [0, -90, -28], first: [0, -76, 16] };
const mul = (A, B) => A.map((r, i) => B[0].map((_, j) => A[i][0] * B[0][j] + A[i][1] * B[1][j] + A[i][2] * B[2][j]));
// a wand turned round its own length before it is put in the hand, as one turn that the file can hold
const turned = (r, yaw) => { if (!yaw) return r; const M = mul(euler(r), euler([0, yaw, 0])), k = 180 / Math.PI; return [Math.atan2(-M[1][2], M[2][2]) * k, Math.asin(Math.max(-1, Math.min(1, M[0][2]))) * k, Math.atan2(-M[0][1], M[0][0]) * k].map(v => R3(v, 2)); };
/* yaw: for heads with a face, so that it looks ahead and not to the side. grip: the middle of the hand on the model, in the file's units, counted from the model's middle. third, first: how many units of the hand one unit of the file is. dots: the corners of everything that is drawn, fire included */
export function hold({ grip, third, first, dots, yaw = 0, shift = [0, 0, 0] }) {
  const hand = [-4.6, -4.6, 0], held = (rot, scale, tr, turn, s, more = [0, 0, 0]) => { s = R3(s, 3); const p = ap(euler(rot), hand.map(v => v * scale)), q = ap(euler(turn), grip.map(v => v * s)); return { rotation: turn, translation: tr.map((v, i) => R3(v + p[i] - q[i] + more[i], 2)), scale: [s, s, s] }; };
  const a = held([0, -90, 55], .85, [0, 4, .5], turned(TURN.third, yaw), third), b = held([0, -90, 25], .68, [1.13, 3.2, 1.13], TURN.first, first, shift), left = d => ({ ...d, rotation: [0, 180 + d.rotation[1], -d.rotation[2]] });
  const fit = (rotation, n, lift = 0) => { const M = euler(rotation), lo = [99, 99], hi = [-99, -99]; for (const v0 of dots) { const v = ap(M, v0.map(c => c - 8)); for (let k = 0; k < 2; k++) { lo[k] = Math.min(lo[k], v[k]); hi[k] = Math.max(hi[k], v[k]); } } const s = R3(Math.min(4, n / Math.max(hi[0] - lo[0], hi[1] - lo[1])), 3); return { rotation, translation: [R3(-(lo[0] + hi[0]) / 2 * s, 2), R3(-(lo[1] + hi[1]) / 2 * s + lift, 2), 0], scale: [s, s, s] }; };
  return { thirdperson_righthand: a, thirdperson_lefthand: left(a), firstperson_righthand: b, firstperson_lefthand: left(b), gui: fit([0, 0, -45], 15.8), ground: fit([0, 0, -45], 9, 2), fixed: fit([0, 180, -45], 15), on_shelf: fit([0, 180, -45], 14), head: { ...fit([0, 180, -45], 14, 13), translation: [0, 13, 7] } }; }
