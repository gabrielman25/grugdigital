// The game's shulker box, in model units (16 to a block). Its shape is built into the game; a pack can only change the picture.
// The picture is laid out on 64 x 64 units: the lid (16 x 12 x 16) at 0, 0, the base (16 x 8 x 16) at 0, 28 and the head of the End's shulker (6 x 6 x 6) at 0, 52.
// Closed, lid and base share the same four units of height (4 to 8 from the ground), side on side. The game leaves one of the two see-through there, so nothing flickers. So do we.
export const SIZE = 64, CELL = 2, SIDES = ['south', 'east', 'north', 'west'];
/* where each face lies: x, y, w, h. Sides read upright from outside. On top the lower edge is the south side, west is left. A bottom is drawn as seen from above, through the box */
export const LID = { top: [16, 0, 16, 16], bottom: [32, 0, 16, 16], west: [0, 16, 16, 12], south: [16, 16, 16, 12], east: [32, 16, 16, 12], north: [48, 16, 16, 12] };
export const BASE = { top: [16, 28, 16, 16], bottom: [32, 28, 16, 16], west: [0, 44, 16, 8], south: [16, 44, 16, 8], east: [32, 44, 16, 8], north: [48, 44, 16, 8] };
export const HEAD = { top: [6, 52, 6, 6], bottom: [12, 52, 6, 6], west: [0, 58, 6, 6], south: [6, 58, 6, 6], east: [12, 58, 6, 6], north: [18, 58, 6, 6] };
// four corners of a box face: top left, bottom left, bottom right, top right of its picture. South is +z, east is +x
const C = { south: (a, b) => [[a[0], b[1], b[2]], [a[0], a[1], b[2]], [b[0], a[1], b[2]], [b[0], b[1], b[2]]], north: (a, b) => [[b[0], b[1], a[2]], [b[0], a[1], a[2]], [a[0], a[1], a[2]], [a[0], b[1], a[2]]], east: (a, b) => [[b[0], b[1], b[2]], [b[0], a[1], b[2]], [b[0], a[1], a[2]], [b[0], b[1], a[2]]], west: (a, b) => [[a[0], b[1], a[2]], [a[0], a[1], a[2]], [a[0], a[1], b[2]], [a[0], b[1], b[2]]], top: (a, b) => [[a[0], b[1], a[2]], [a[0], b[1], b[2]], [b[0], b[1], b[2]], [b[0], b[1], a[2]]], bottom: (a, b) => [[a[0], a[1], a[2]], [a[0], a[1], b[2]], [b[0], a[1], b[2]], [b[0], a[1], a[2]]] };
const N = { south: [0, 0, 1], north: [0, 0, -1], east: [1, 0, 0], west: [-1, 0, 0], top: [0, 1, 0], bottom: [0, -1, 0] };
/* the box for a 3D view: quads of { p: four corners, uv: four corners in units, n: outward }, both sides visible, middle of the block at 8, 8, 8.
   open: 0 to 1. The lid rises half a block and turns three quarters of a circle on the way */
export function boxQuads(open = 0) {
  const a = -open * 1.5 * Math.PI, c = Math.cos(a), s = Math.sin(a), turn = ([x, y, z]) => [x * c + z * s, y, -x * s + z * c], out = [];
  for (const [part, from, to, faces] of [['base', [0, 0, 0], [16, 8, 16], BASE], ['lid', [0, 4, 0], [16, 16, 16], LID]]) for (const [f, [u, v, w, h]] of Object.entries(faces)) {
    let p = C[f](from, to), n = N[f]; if (part === 'lid') { p = p.map(([x, y, z]) => { const q = turn([x - 8, y, z - 8]); return [q[0] + 8, y + open * 8, q[2] + 8]; }); n = turn(n); } out.push({ part, face: f, p, n, uv: [[u, v], [u, v + h], [u + w, v + h], [u + w, v]] }); }
  return out;
}
