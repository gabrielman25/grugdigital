// The painted bed for versions before 1.21.4: the same bed, seen straight from above, from the sides and the ends, put on the game's 64 x 64 bed picture (128 x 128 at x16).
// The game's shape: a mattress 16 x 6 x 32 at 3 to 9 units over the floor and four legs 3 x 3 x 3. Which part of the picture goes where: README, "The game's bed picture".
import { look } from './model.js';
/* [x, y, w, h, half] in the picture, and for a place in it (a to the right, b down, in units) the point and the way somebody looks at it */
const Z = h => h === 'foot' ? 16 : 0, DOWN = [0, -1, 0];
const PLACES = [];
for (const [half, v] of [['head', 0], ['foot', 22]]) { const z = Z(half);
  PLACES.push([6, v + 6, 16, 16, (a, b) => [[a, 60, z + b], DOWN]]);
  PLACES.push([0, v + 6, 6, 16, (a, b) => [[-30, 3 + a, z + b], [1, 0, 0]]]);
  PLACES.push([22, v + 6, 6, 16, (a, b) => [[46, 9 - a, z + b], [-1, 0, 0]]]);
  PLACES.push([28, v + 6, 16, 16, (a, b) => [[a, -10, z + b], [0, 1, 0]]]); }
PLACES.push([6, 0, 16, 6, (a, b) => [[a, 3 + b, -30], [0, 0, 1]]], [22, 22, 16, 6, (a, b) => [[a, 3 + b, 62], [0, 0, -1]]]);
/* the two cut faces in the middle of the bed: nobody sees them */
PLACES.push([22, 0, 16, 6, (a, b) => [[a, 3 + b, 62], [0, 0, -1]]], [6, 22, 16, 6, (a, b) => [[a, 3 + b, 62], [0, 0, -1]]]);
/* legs: v in the picture, corner, and its four sides at u = 50, 53, 56, 59 */
const SIDE = { west: (x, z) => (a, b) => [[-30, 3 - b, z + a], [1, 0, 0]], east: (x, z) => (a, b) => [[46, 3 - b, z + 3 - a], [-1, 0, 0]], south: (x, z) => (a, b) => [[x + a, 3 - b, 62], [0, 0, -1]], north: (x, z) => (a, b) => [[x + 3 - a, 3 - b, -30], [0, 0, 1]] };
/* an inner side is nowhere to be seen from outside the bed: it looks like the outer one across from it */
const LEGS = [[0, 0, 29, ['west', 'south', 'west', 'south']], [6, 0, 0, ['north', 'west', 'north', 'west']], [12, 13, 29, ['south', 'east', 'south', 'east']], [18, 13, 0, ['east', 'north', 'east', 'north']]];
for (const [v, x, z, four] of LEGS) { four.forEach((f, i) => PLACES.push([50 + i * 3, v + 3, 3, 3, SIDE[f](x, z)])); PLACES.push([53, v, 3, 3, SIDE[four[0]](x, z)], [56, v, 3, 3, SIDE[four[1]](x, z)]); }
/* M: a finished model without what stands over it. Gives { w, h, px } with every pixel solid: the game draws no see-through pixels here */
export function flat(M) {
  const d = M.d, S = 64 * d, px = new Uint8Array(S * S * 4), set = new Uint8Array(S * S), high = new Float32Array(S * S).fill(NaN);
  for (const [x, y, w, h, at] of PLACES) for (let j = 0; j < h * d; j++) for (let i = 0; i < w * d; i++) { const [o, dir] = at((i + .5) / d, (j + .5) / d), r = look(M, o, dir), k = (y * d + j) * S + x * d + i; if (!r || !r.px) continue; px.set(r.px, k * 4); px[k * 4 + 3] = 255; set[k] = 1; if (dir === DOWN) high[k] = 60 - r.t; }
  // a step down gets a thin dark line and a step up a light one, so pillows, folds and the headboard still read as things on the flat top
  const src = px.slice(), dark = (k, f) => { for (let c = 0; c < 3; c++) px[k * 4 + c] = Math.max(0, Math.min(255, src[k * 4 + c] * f)); };
  for (const [v] of [[6], [28]]) for (let y = v * d; y < (v + 16) * d; y++) for (let x = 6 * d; x < 22 * d; x++) { const k = y * S + x, n = high[k]; if (Number.isNaN(n)) continue; const up = y === 28 * d ? high[(22 * d - 1) * S + x] : y > v * d ? high[k - S] : n, dn = y < (v + 16) * d - 1 ? high[k + S] : n, lf = x > 6 * d ? high[k - 1] : n, rt = x < 22 * d - 1 ? high[k + 1] : n; if (up > n + .45 || lf > n + .7 || rt > n + .7) dark(k, .74); else if (dn > n + .7) dark(k, .84); else if (dn < n - .45) dark(k, .93); else if (up < n - .45) dark(k, 1.08); }
  // unused places take the frame's color
  const base = [0, 0, 0]; let n = 0; for (let y = 9 * d; y < 12 * d; y++) for (let x = 50 * d; x < 53 * d; x++) { const k = (y * S + x) * 4; base[0] += px[k]; base[1] += px[k + 1]; base[2] += px[k + 2]; n++; } for (let k = 0; k < S * S; k++) if (!set[k]) { px.set(base.map(v => v / n), k * 4); px[k * 4 + 3] = 255; }
  return { w: S, h: S, px };
}
/* the game's shape with this picture on it, for previews. For each face: its box, and where (s to the right, t down, in units) lies in the picture, in units of 64 */
export function shape() {
  const Q = [], add = (a, b, f, at) => Q.push({ a, b, f, at });
  for (const [z, v] of [[0, 0], [16, 22]]) { const a = [0, 3, z], b = [16, 9, z + 16]; add(a, b, 'up', (s, t) => [6 + s, v + 6 + t]); add(a, b, 'west', (s, t) => [6 - t, v + 6 + s]); add(a, b, 'east', (s, t) => [22 + t, v + 22 - s]); add(a, b, 'down', (s, t) => [28 + s, v + 22 - t]); if (z) add(a, b, 'south', (s, t) => [22 + s, 28 - t]); else add(a, b, 'north', (s, t) => [22 - s, 6 - t]); }
  for (const [v, x, z, four] of [[0, 0, 29, ['west', 'south', 'east', 'north']], [6, 0, 0, ['north', 'west', 'south', 'east']], [12, 13, 29, ['south', 'east', 'north', 'west']], [18, 13, 0, ['east', 'north', 'west', 'south']]]) four.forEach((f, i) => add([x, 0, z], [x + 3, 3, z + 3], f, (s, t) => [50 + i * 3 + s, v + 3 + t]));
  return Q;
}
