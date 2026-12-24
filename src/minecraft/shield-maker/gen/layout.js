// The game's own shield, as numbers: two boxes on a 64 x 64 picture. The game names them plate and handle.
// Here one unit is half a unit of the game, so one pixel at x8 is one unit: that is the size of a pixel on our swords when both are held (README, "How big a pixel is").
export const UNIT = 2;                       // our units in one unit of the game
export const SIZE = 64 * UNIT;               // the picture's side at x8: 128. x16: 256
/* name: [x, y, width, height] on the 64 x 64 picture. Seen from outside, every face reads upright; the lower edges (bottom, gripBottom) are upside down, with the front along their lower side */
export const FACES = {
  front: [1, 1, 12, 22], back: [14, 1, 12, 22], top: [1, 0, 12, 1], bottom: [13, 0, 12, 1], left: [0, 1, 1, 22], right: [13, 1, 1, 22],
  gripTop: [32, 0, 2, 6], gripBottom: [34, 0, 2, 6], gripLeft: [26, 6, 6, 6], gripHidden: [32, 6, 2, 6], gripRight: [34, 6, 6, 6], gripBack: [40, 6, 2, 6]
};
/* A box the way the game builds it: min corner, size, place on the picture. Then the game turns the shield half round the x axis (scale 1, -1, -1), which is done here too.
   back: faces as { p: four corners counterclockwise from outside, uv: in sixteenths of the picture } in the units of an item model */
function box([x, y, z], [w, h, d], [u, v]) {
  const X = x + w, Y = y + h, Z = z + d, A = [x, y, z], B = [X, y, z], C = [X, Y, z], D = [x, Y, z], E = [x, y, Z], F = [X, y, Z], G = [X, Y, Z], H = [x, Y, Z], a = u + d, b = a + w, c = b + d, t = v + d, l = t + h;
  const face = (P, u1, v1, u2, v2) => { const uv = [[u2, v1], [u1, v1], [u1, v2], [u2, v2]], o = [1, 2, 3, 0]; return { p: o.map(i => [P[i][0], -P[i][1], -P[i][2]]), uv: o.map(i => uv[i].map(q => q / 4)) }; };
  return { top: face([F, E, A, B], a, v, b, t), bottom: face([C, D, H, G], b, t, b + w, v), left: face([A, E, H, D], u, t, a, l), front: face([B, A, D, C], a, t, b, l), right: face([F, B, C, G], b, t, c, l), back: face([E, F, G, H], c, t, c + w, l) };
}
export const PLATE = box([-6, -11, -2], [12, 22, 1], [0, 0]), GRIP = box([-1, -3, -1], [2, 6, 6], [26, 0]);
/* for the 3D view (view.js draw): the shield with a picture { S, px } on it */
export const shieldQuads = tex => [...Object.values(PLATE), ...Object.values(GRIP)].map(f => ({ ...f, tex }));
// How the game holds a shield, 1.20.1. 1.21.4 turns the blocking hand 20 degrees further. A resource pack may change these numbers; ours leaves them alone
export const HOLD = {
  rest: { thirdperson_righthand: { rotation: [0, 90, 0], translation: [10, 6, -4], scale: [1, 1, 1] }, thirdperson_lefthand: { rotation: [0, 90, 0], translation: [10, 6, 12], scale: [1, 1, 1] }, firstperson_righthand: { rotation: [0, 180, 5], translation: [-10, 2, -10], scale: [1.25, 1.25, 1.25] }, firstperson_lefthand: { rotation: [0, 180, 5], translation: [10, 0, -10], scale: [1.25, 1.25, 1.25] }, gui: { rotation: [15, -25, -5], translation: [2, 3, 0], scale: [.65, .65, .65] }, fixed: { rotation: [0, 180, 0], translation: [-4.5, 4.5, -5], scale: [.55, .55, .55] }, ground: { rotation: [0, 0, 0], translation: [2, 4, 2], scale: [.25, .25, .25] } },
  block: { thirdperson_righthand: { rotation: [45, 135, 0], translation: [3.51, 11, -2], scale: [1, 1, 1] }, thirdperson_lefthand: { rotation: [45, 135, 0], translation: [13.51, 3, 5], scale: [1, 1, 1] }, firstperson_righthand: { rotation: [0, 180, -5], translation: [-15, 5, -11], scale: [1.25, 1.25, 1.25] }, firstperson_lefthand: { rotation: [0, 180, -5], translation: [5, 5, -11], scale: [1.25, 1.25, 1.25] }, gui: { rotation: [15, -25, -5], translation: [2, 3, 0], scale: [.65, .65, .65] } }
};
