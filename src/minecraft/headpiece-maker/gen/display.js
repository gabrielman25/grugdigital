// How an item sits in the hand, in a slot and on the ground
const R3 = (v, n = 4) => +v.toFixed(n) + 0;
const rad = Math.PI / 180, mul = (A, B) => A.map((r, i) => B[0].map((_, j) => r.reduce((s, _2, k) => s + A[i][k] * B[k][j], 0))), ap = (M, v) => M.map(r => r[0] * v[0] + r[1] * v[1] + r[2] * v[2]);
export const euler = ([x, y, z]) => { const c = Math.cos, s = Math.sin; x *= rad; y *= rad; z *= rad; return mul(mul([[1, 0, 0], [0, c(x), -s(x)], [0, s(x), c(x)]], [[c(y), 0, s(y)], [0, 1, 0], [-s(y), 0, c(y)]]), [[c(z), -s(z), 0], [s(z), c(z), 0], [0, 0, 1]]); };
/* The game holds a flat tool picture by its lower left corner, tilted 45 degrees. Our tools stand upright, so the tilt is taken out of the turn and the grip is moved to where that corner would be */
export function display(g, elements, hold) {
  const { W, H } = g, grip = [g.grip[0] - W / 2, Math.max(g.grip[1], H * .1) - (g.mid ?? H / 2), 0], hand = [-4.6, -4.6, 0];
  const held = (rot, scale, tr, turn, len, shift = [0, 0, 0]) => { const s = R3(len / (g.ref || H), 3), p = ap(euler(rot), hand.map(v => v * scale)), q = ap(euler(turn), grip.map(v => v * s)); return { rotation: turn, translation: tr.map((v, i) => R3(v + p[i] - q[i] + shift[i], 2)), scale: [s, s, s] }; };
  // third person: exactly the default hold. First person: the same hand, but turned a little to the player and leaning in, because a tool this detailed should be seen
  const third = held([0, -90, 55], .85, [0, 4, .5], [0, -90, 10], hold.third ?? 21), first = held([0, -90, 25], .68, [1.13, 3.2, 1.13], [0, -72, 8], hold.first ?? 14.5, hold.shift ?? [-1.2, .9, -1.5]), left = d => ({ ...d, rotation: [0, 180 + d.rotation[1], -d.rotation[2]] });
  // fits the whole tool into a slot of n units, centred
  const fit = (rotation, n, lift = 0) => { const M = euler(rotation), lo = [99, 99, 99], hi = [-99, -99, -99]; for (const e of elements) for (let i = 0; i < 8; i++) { const v = ap(M, [0, 1, 2].map(k => (i >> k & 1 ? e.to : e.from)[k] - 8)); for (let k = 0; k < 3; k++) { lo[k] = Math.min(lo[k], v[k]); hi[k] = Math.max(hi[k], v[k]); } } const s = R3(Math.min(4, n / Math.max(hi[0] - lo[0], hi[1] - lo[1])), 3); return { rotation, translation: [R3(-(lo[0] + hi[0]) / 2 * s, 2), R3(-(lo[1] + hi[1]) / 2 * s + lift, 2), 0], scale: [s, s, s] }; };
  return { thirdperson_righthand: third, thirdperson_lefthand: left(third), firstperson_righthand: first, firstperson_lefthand: left(first), gui: fit([0, 0, -45], 15.6), ground: fit([0, 0, -45], 9, 2), fixed: fit([0, 180, -45], 15), on_shelf: fit([0, 180, -45], 14), head: { ...fit([0, 180, -45], 14, 13), translation: [0, 13, 7] } };
}
