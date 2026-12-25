// The same flat piece, folded: where every panel and tab ends up in space. x: to the right as you look at the character, y: down, z: away from you.
import { swing } from './pose.js';
const add = (a, b, s = 1) => a.map((v, i) => v + b[i] * s);
const START = { front: { X: [1, 0, 0], Y: [0, 1, 0], N: [0, 0, -1] }, top: { X: [1, 0, 0], Y: [0, 0, -1], N: [0, -1, 0] } };
// the frame of a panel or tab folded back at one side of another, by `a` (a quarter turn when finished). line: where that side is on the paper
function turn(f, dir, line, a) {
  const c = Math.cos(a), s = Math.sin(a), t = (u, v, k) => u.map((n, i) => (Math.abs(c) < 1e-12 ? 0 : n * c) + v[i] * s * k);
  const X = { right: t(f.X, f.N, -1), left: t(f.X, f.N, 1) }[dir] || f.X, Y = { up: t(f.Y, f.N, 1), down: t(f.Y, f.N, -1) }[dir] || f.Y, N = { right: t(f.N, f.X, 1), left: t(f.N, f.X, -1), up: t(f.N, f.Y, -1), down: t(f.N, f.Y, 1) }[dir];
  const p = dir === 'left' || dir === 'right' ? [line, 0] : [0, line], P = place(f, p); return { X, Y, N, o: add(add(P, X, -p[0]), Y, -p[1]) };
}
// a point on the paper (mm, in the piece) to a point in space
export const place = (f, [x, y]) => add(add(f.o, f.X, x), f.Y, y);
// does this side stand upright in the finished figure, or lie flat
export const up = p => p.id === 'F' || p.id === 'B';
/* { panels: { id: frame }, tabs: [frame] }. The front, or the top of the stand, stays where it is. angle: a quarter turn, or less for a piece
   that is only half folded. The folded piece has its
   front, top, left corner (seen from the front) at 0, 0, 0 */
export function fold(piece, angle = Math.PI / 2) {
  const done = {}, root = piece.panels.find(p => !p.parent), s = START[up(root) ? 'front' : 'top'], by = Object.fromEntries(piece.panels.map(p => [p.id, p]));
  done[root.id] = { ...s, o: add(add([0, 0, 0], s.X, -root.x), s.Y, -root.y - (up(root) ? 0 : root.h)) };
  for (let left = piece.panels.length - 1, n = 0; left && n < 9; n++) for (const p of piece.panels) if (!done[p.id] && done[p.parent]) { const q = by[p.parent]; done[p.id] = turn(done[p.parent], p.hinge, { left: q.x, right: q.x + q.w, up: q.y, down: q.y + q.h }[p.hinge], angle * (p.bend || 1)); left--; }
  const tabs = piece.tabs.map(t => { const q = by[t.panel]; return turn(done[t.panel], t.dir, { left: q.x, right: q.x + q.w, up: q.y, down: q.y + q.h }[t.dir], angle * (t.bend || 1)); });
  return { panels: done, tabs };
}
/* Where each piece goes in the finished character: { at, turn }. A point q of the folded piece goes to turn * q + at (move() below), in mm.
   Middle of the body at x = 0, z = 0; the feet at y = 0. A sheet of paper counts as 0.25 mm where one lies on another. pose: { R, L }, from pose.js */
const AS_IS = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
export const move = ({ at, turn }, q) => turn.map((r, i) => r[0] * q[0] + r[1] * q[1] + r[2] * q[2] + at[i]);
export const aim = ({ turn }, v) => turn.map(r => r[0] * v[0] + r[1] * v[1] + r[2] * v[2]);
// how high the figure stands over the table, in mm
export const height = pieces => pieces.reduce((n, p) => n + (p.id === 'stand' || p.id === 'step' ? p.dims[1] : 0), 0);
export function stand(pieces, pose = { R: 0, L: 0 }, grips = {}) {
  const out = {}, d = id => pieces.find(p => p.id === id)?.dims, put = (id, at, turn = AS_IS) => { out[id] = { at, turn }; }; const [bw, bh, bd] = d('body'), [hw, hh, hd] = d('head'), [lw, lh, ld] = d('legR'), [aw, , ad] = d('armR'), u = ad / 4, neck = -lh - bh, top = neck - hh;
  put('legR', [-lw, -lh, -ld / 2]); put('legL', [0, -lh, -ld / 2]); put('body', [-bw / 2, neck, -bd / 2]); put('head', [-hw / 2, top, -hd / 2]);
  for (const [s, side] of [['R', -1], ['L', 1]]) { const a = pose[s];
    if (a === 'out') put('arm' + s, side < 0 ? [-bw / 2, neck, -ad / 2] : [bw / 2, neck + aw, -ad / 2], side < 0 ? [[0, -1, 0], [1, 0, 0], [0, 0, 1]] : [[0, 1, 0], [-1, 0, 0], [0, 0, 1]]);
    else { const [y, z] = swing(a, [0, -2]), r = a * Math.PI / 180, c = Math.cos(r), n = Math.sin(r); put('arm' + s, [side < 0 ? -bw / 2 - aw : bw / 2, neck + y * u, z * u], [[1, 0, 0], [0, c, n], [0, -n, c]]); } }
  const s = pieces.find(p => p.id === 'shell'), p = pieces.find(q => q.id === 'plate'), g = pieces.find(q => q.id === 'stand');
  if (s) put('shell', [-hw / 2 - s.off.R * u, top - s.lift - (p ? .5 : 0), -s.dims[2] / 2]); if (p) put('plate', [-hw / 2 - s.off.R * u + .3, top - .25, -p.dims[2] / 2]); if (g) { const [x, z] = g.shift || [0, 0]; put('stand', [x - g.dims[0] / 2, 0, z - g.dims[2] / 2]);
    const low = pieces.find(q => q.id === 'step'), wall = pieces.find(q => q.id === 'wallF'); if (low) put('step', [x - low.dims[0] / 2, g.dims[1], z - low.dims[2] / 2]);
    if (wall) { const f = wall.panels.find(q => q.id === 'F'); put('wallF', [x - f.w / 2, 0, z - g.dims[2] / 2]); put('wallB', [x + f.w / 2, 0, z + g.dims[2] / 2], [[-1, 0, 0], [0, 1, 0], [0, 0, -1]]); } }
  for (const h of pieces) if (h.grip) { const a = out['arm' + h.hand], g = grips[h.id] || h.grip; put(h.id, move(a, g.at), a.turn.map(r => [0, 1, 2].map(j => r[0] * g.turn[0][j] + r[1] * g.turn[1][j] + r[2] * g.turn[2][j]))); }   // what the hands hold
  return out;
}
