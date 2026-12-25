// The player who wears the headpiece, built the way the game builds it. The big view, the small pictures and the flat picture all use this, so they always agree.
// Units are blocks, y up. A list of { quads, m }: faces with four corners, their place on the picture (0 to 16), and the matrix that puts them where they belong
import { X, place } from '../gen/view.js';
const P = 1 / 16, BODY = X.chain(X.scale(.9375), X.scale(-1, -1, 1), X.move(0, -1.501, 0)), DEG = 180 / Math.PI, turn = (x, y, z) => X.chain(X.rot(0, 0, z), X.rot(0, y, 0), X.rot(x, 0, 0));
const parts = slim => { const w = slim ? 3 : 4; return { head: [[-4, -8, -4, 8, 8, 8], [0, 0], [32, 0], .5], body: [[-4, 0, -2, 8, 12, 4], [16, 16], [16, 32], .25], armR: [[1 - w, -2, -2, w, 12, 4], [40, 16], [40, 32], .25], armL: [[-1, -2, -2, w, 12, 4], [32, 48], [48, 48], .25], legR: [[-2, 0, -2, 4, 12, 4], [0, 16], [0, 32], .25], legL: [[-2, 0, -2, 4, 12, 4], [16, 48], [0, 48], .25] }; };
function faces([x, y, z, w, h, d], [u, v], off = 0) {
  const [a, b, c, X1, Y1, Z1] = [x - off, y - off, z - off, x + w + off, y + h + off, z + d + off], at = (L, back) => back ? [L[0], L[3], L[2], L[1]] : L, side = (p, s, t, W, H, back) => ({ p: at(p, back), uv: at([[s, t], [s, t + H], [s + W, t + H], [s + W, t]].map(q => q.map(k => k / 4)), back) });
  return [side([[a, b, Z1], [a, b, c], [X1, b, c], [X1, b, Z1]], u + d, v, w, d), side([[a, Y1, Z1], [a, Y1, c], [X1, Y1, c], [X1, Y1, Z1]], u + d + w, v, w, d, true), side([[a, b, Z1], [a, Y1, Z1], [a, Y1, c], [a, b, c]], u, v + d, d, h), side([[a, b, c], [a, Y1, c], [X1, Y1, c], [X1, b, c]], u + d, v + d, w, h), side([[X1, b, c], [X1, Y1, c], [X1, Y1, Z1], [X1, b, Z1]], u + d + w, v + d, d, h), side([[X1, b, Z1], [X1, Y1, Z1], [a, Y1, Z1], [a, b, Z1]], u + 2 * d + w, v + d, w, h)]; }
/* the boxes of a player: skin, then the second layer over it */
export const people = slim => Object.fromEntries(Object.entries(parts(slim)).map(([k, [box, a, b, off]]) => [k, [faces(box, a), faces(box, b, off)]]));
/* where everything is. turned: how far the player is turned, 0 looks at the viewer. step and pace: walking. age: seconds, for breathing. back: { head, body, armR, ... , item } matrices. How the game puts an item on a head: a quarter of a block up from the neck, turned half round, 0.625 of its size */
export function pose({ turned = 0, slim = false, step = 0, pace = 0, age = 0, still = true, display } = {}) {
  const at = (x, y, m) => X.chain(X.rot(0, 180 + turned, 0), BODY, X.move(x * P, y * P, 0), m), a = Math.sin(step) * 35 * pace, z = 4 + (still ? 0 : Math.sin(age * 1.5) * 1.4), x = still ? 0 : Math.sin(age * 1.1) * 1.7, y = slim ? 2.5 : 2;
  const J = { head: at(0, 0, X.id()), body: at(0, 0, X.id()), armR: at(-5, y, turn(-a + x, 0, z)), armL: at(5, y, turn(a - x, 0, -z)), legR: at(-1.9, 12, turn(a * .9, 0, 0)), legL: at(1.9, 12, turn(-a * .9, 0, 0)) }, S = X.scale(P);
  return { ...Object.fromEntries(Object.entries(J).map(([k, m]) => [k, X.mul(m, S)])), ...(display ? { item: X.chain(J.head, X.move(0, -.25, 0), X.rot(0, 180, 0), X.scale(.625, -.625, -.625), place(display)) } : {}) };
}
/* the camera. It stands still, however large the headpiece is. az, el: degrees round and up. zoom 1 shows from the chest to above the tallest hats. pan: parts of the picture's height */
export const EYE = { fov: 24, up: 1.74, span: 2.3, wide: 1.75 };
export function camera({ w, h, el = 8, zoom = 1, pan = [0, 0] }) { const k = 2 * Math.tan(EYE.fov / 2 * Math.PI / 180), span = Math.max(EYE.span, EYE.wide * h / w) / zoom, far = span / k; return { fov: EYE.fov, far, view: X.chain(X.move(pan[0] * span, -pan[1] * span, -far), X.rot(el, 0, 0), X.move(0, -EYE.up, 0)) }; }
export { DEG };
