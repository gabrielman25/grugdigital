// The game's own armor, as numbers. Every armor and every trim we make keeps to this one layout, so any trim fits any armor.
// One unit is one unit of the game's model: x8 has 1 pixel to a unit (64 x 32), x16 has 2 (128 x 64), as in the skin converter.
// Where each number was read: README.md, "How the game does it".
export const W = 64, H = 32;
/* w, h, d: size of the box. uv: its corner on the picture. mirror: the left arm and leg use the same pixels, mirrored */
export const BOX = { head: { w: 8, h: 8, d: 8, uv: [0, 0] }, hat: { w: 8, h: 8, d: 8, uv: [32, 0] }, body: { w: 8, h: 12, d: 4, uv: [16, 16] }, arm: { w: 4, h: 12, d: 4, uv: [40, 16] }, leg: { w: 4, h: 12, d: 4, uv: [0, 16] } };
// a box on the picture: a strip that runs round it (right side, front, left side, back, as seen from outside) and its top and bottom.
// Top and bottom have the back edge on their first row and the front edge on their last
export const places = b => { const { w, h, d, uv: [u, v] } = BOX[b]; return { ring: [u, v + d, 2 * (w + d), h], top: [u + d, v, w, d], bottom: [u + d + w, v, w, d] }; };
// which boxes each piece wears, on which of the two pictures, and how far the game blows the box up
export const PIECES = {
  helmet: { sheet: 'outer', boxes: ['head', 'hat'], grow: { head: 1, hat: 1.5 } }, chestplate: { sheet: 'outer', boxes: ['body', 'arm'], grow: { body: 1, arm: 1 } },
  leggings: { sheet: 'inner', boxes: ['body', 'leg'], grow: { body: .5, leg: .4 } }, boots: { sheet: 'outer', boxes: ['leg'], grow: { leg: .9 } }
};
export const PIECE_IDS = Object.keys(PIECES);
const fx = (x, mid) => Math.abs(x - mid);
/* MUST: always painted, in every armor. It covers every pixel that a trim of the game draws on (checks.mjs), so no trim ever floats in the air.
   KEEP: painted too when the game's own picture lies under ours (one piece of a set replaced), so that nothing of it peeks out. x, y in units on the strip */
export const MUST = {
  head: (x, y) => y < 4 || (x < 8 || x >= 16) && y < 5 || x >= 24 && y < 7, body: (x, y) => y < 9 || (x >= 4 && x < 12 ? fx(x, 8) : x >= 16 ? fx(x, 20) : 99) < (y < 10 ? 4 : y < 11 ? 3 : 2), arm: (x, y) => y < 6, boot: (x, y) => y >= 6, hips: (x, y) => y >= 7, leg: (x, y) => y < 9
};
export const KEEP = { head: (x, y) => x < 8 || x >= 16 || y < 4 || (y < 5 ? fx(x, 12) >= 3 || fx(x, 12) < 1 : fx(x, 12) >= 2), body: (x, y) => MUST.body(x, y), arm: (x, y) => y < 7, boot: MUST.boot, hips: MUST.hips, leg: MUST.leg };
