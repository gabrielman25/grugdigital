// Where the game puts a shield: on the player's left arm, resting and blocking, with the numbers of Minecraft Java 1.20.1. Plain matrices, so another page can use them.
import { X, place } from '../gen/view.js'; import { HOLD } from '../gen/layout.js';
const P = 1 / 16, mix = (a, b, k) => a + (b - a) * k, soft = k => k * k * (3 - 2 * k);
export const BODY = X.chain(X.scale(.9375), X.scale(-1, -1, 1), X.move(0, -1.501, 0));   // from the game's upside-down blocks to ours: feet on the ground, looking to -Z. The same as in tool-maker/page/player.js
const turn = (x, y, z) => X.chain(X.rot(0, 0, z), X.rot(0, y, 0), X.rot(x, 0, 0));
const pose = (id, k) => { const a = HOLD.rest[id], b = HOLD.block[id]; return { rotation: a.rotation.map((v, i) => mix(v, b.rotation[i], k)), translation: a.translation.map((v, i) => mix(v, b.translation[i], k)), scale: a.scale }; };
/* up: 0 at rest, 1 blocking. age: ticks, for the light sway of someone who stands still.
   back: armL and armR, matrices in blocks for a part whose box is in pixels / 16 (as Player's meshes), and shield: for shieldQuads() */
export function offhand(up = 0, { age = 0, slim = false } = {}) {
  const k = soft(up), DEG = 180 / Math.PI, bob = (Math.cos(age * .09) * .05 + .05) * DEG, sway = Math.sin(age * .067) * .05 * DEG, sh = slim ? 2.5 : 2;
  const arm = (x, m) => X.chain(BODY, X.move(x * P, sh * P, 0), m), L = turn(mix(-18, -54, k) - sway, mix(0, 30, k), -bob), in1 = slim ? -.5 : 0;   // thin arms hold it half a pixel further in
  return { armL: arm(5, L), armR: arm(-5, turn(sway, 0, bob)), shield: X.chain(arm(5 + in1, L), X.rot(-90, 0, 0), X.rot(0, 180, 0), X.move(-P, .125, -.625), place(pose('thirdperson_lefthand', k), true)) };
}
/* in first person, seen from the eye. The game draws no arm while a shield is held */
export const firstPerson = (up = 0) => X.chain(X.move(-.56, -.52, -.72), place(pose('firstperson_lefthand', soft(up)), true));
/* in a slot, sixteen units across */
export const inSlot = () => X.chain(X.scale(16), place(HOLD.rest.gui));
