/* Where the game shows a totem, and how each place holds it. One setting, "fixed", is both the item frame and the big totem that flies up when it saves you (see README.md), so it is sized for the two together:
   that moment draws 16 units about 225 points high on a screen 240 to 360 points high, and a frame shows everything at half size in an opening of 12. 17 units fill both and are cut off in neither */
import { euler, ap, R } from './math.js'; import { HOLDS, toGame, tidy, fits } from './hold.js';
export const SIZE = { gui: 15.6, fixed: [17, 17], ground: 10, shelf: 14.5 };
/* dots: the corners of all that is drawn, in the model file's own units. hold: one of HOLDS in hold.js. own: { first, third }, a hold that was changed by hand.
   Slots, frames and the big moment never depend on the hold: there it stands upright and looks at you */
export function display(dots, { turn = 24, tip = 12, hand = 1 } = {}, hold = 'hand', own = {}) {
  const span = M => { const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; for (const d of dots) { const v = ap(M, d.map(c => c - 8)); for (let k = 0; k < 3; k++) { lo[k] = Math.min(lo[k], v[k]); hi[k] = Math.max(hi[k], v[k]); } } return { lo, hi }; };
  const fit = (rotation, w, h, lift = 0, sits) => { const { lo, hi } = span(euler(rotation)), s = R(Math.min(4, w / (hi[0] - lo[0]), h / (hi[1] - lo[1])), 3); return { rotation, translation: [R(-(lo[0] + hi[0]) / 2 * s, 2), R((sits ? -lo[1] * s - 8 : -(lo[1] + hi[1]) / 2 * s) + lift, 2), 0], scale: [s, s, s] }; };
  const { lo, hi } = span(euler([0, 0, 0])), tall = hi[1] - lo[1], wide = hi[0] - lo[0], size = Math.max(tall, wide * 1.1);
  /* in a hand it stands upright on the fist, whatever way the arm points. from: where its foot goes, [x, y, z] in the hand's own turn */
  const held = (rotation, n, to) => { const s = R(n / size, 3), p = ap(euler(rotation), [0, lo[1] * s, 0]); return { rotation, translation: to.map((v, i) => R(v - p[i], 2)), scale: [s, s, s] }; };
  // the first person's own view: large enough to know the face, clear of the middle of the screen, looking at the player
  const H = Object.hasOwn(HOLDS, hold) ? HOLDS[hold] : HOLDS.hand, base = H === HOLDS.hand, at = (which, d) => tidy(own?.[which], which) ? toGame(tidy(own[which], which), which, dots) : base ? d() : toGame(fits(H[which], which, dots), which, dots);
  const third = at('third', () => held([72, 180, 0], 9.2 * hand, [0, 1.6, 1.4])), first = at('first', () => held([0, -26, 0], 10 * hand, [-.6, -1.4, .8]));
  // on a wall its back touches the frame, instead of sinking half into it
  const wall = d => { const { lo } = span(euler([0, 0, 0])); return { ...d, translation: [d.translation[0], d.translation[1], R(Math.max(-4.5, lo[2] * d.scale[0]), 2)] }; };
  return { thirdperson_righthand: third, thirdperson_lefthand: third, firstperson_righthand: first, firstperson_lefthand: first, gui: fit([tip, turn, 0], SIZE.gui, SIZE.gui), head: { ...fit([0, 180, 0], 14, 14, 13) }, ground: fit([0, 0, 0], SIZE.ground, SIZE.ground, 2), fixed: wall(fit([0, 180, 0], ...SIZE.fixed)), on_shelf: fit([0, 180, 0], 14.5, 14.5, 0) };
}
