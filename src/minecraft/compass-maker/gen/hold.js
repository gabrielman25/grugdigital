// How a compass or clock sits in the hand, in a slot, on the ground and in a frame.
import { euler } from './display.js';
const R = (v, n = 3) => +v.toFixed(n) + 0, ap = (M, v) => M.map(r => r[0] * v[0] + r[1] * v[1] + r[2] * v[2]);
/* dots: corners of all steps together, counted from the middle, so the item keeps its place while it turns.
   In the hand it is held like a phone or a watch that is being read: the face toward the reader, leaning back, "ahead" pointing away.
   lean: how far it leans back in first person. What stands upright (a lamp, a radio, an owl) leans little, and others see its face when it is carried. */
export function hold(dots, { size = 1, lean = -24, gui = [12, -18, 0] } = {}) {
  const box = rot => { const M = euler(rot), lo = [99, 99, 99], hi = [-99, -99, -99]; for (const p of dots) { const v = ap(M, p); for (let k = 0; k < 3; k++) { lo[k] = Math.min(lo[k], v[k]); hi[k] = Math.max(hi[k], v[k]); } } return { lo, hi }; };
  const fit = (rotation, n, lift = 0) => { const { lo, hi } = box(rotation), s = R(Math.min(4, n / Math.max(hi[0] - lo[0], hi[1] - lo[1]))); return { rotation, translation: [R(-(lo[0] + hi[0]) / 2 * s), R(-(lo[1] + hi[1]) / 2 * s + lift), 0], scale: [s, s, s] }; };
  const { lo, hi } = box([0, 0, 0]), span = Math.max(hi[0] - lo[0], (hi[1] - lo[1]) * .9), at = (rotation, n, [x, y, z]) => { const s = R(n / span), m = ap(euler(rotation), [(lo[0] + hi[0]) / 2 * s, (lo[1] + hi[1]) / 2 * s, 0]); return { rotation, translation: [R(x - m[0]), R(y - m[1]), R(z - m[2])], scale: [s, s, s] }; }, left = q => ({ ...q, rotation: [q.rotation[0], -q.rotation[1], -q.rotation[2]] });
  const first = at([lean, -8, 0], 9.8 * size, [-2.8, 5.8, -.6]), third = lean > -15 ? at([74, 180, 0], 9.6 * size, [0, 2.6, 3.4]) : at([-46, 0, 0], 9.4 * size, [0, 3, -.2]);
  return { thirdperson_righthand: third, thirdperson_lefthand: left(third), firstperson_righthand: first, firstperson_lefthand: left(first), gui: fit(gui, 15.8), ground: fit([0, 0, 0], 9, 2), fixed: fit([0, 180, 0], 14.5), on_shelf: fit([0, 180, 0], 14), head: { ...fit([0, 180, 0], 13), translation: [0, 6, -7] } };
}
