// From flat pieces on a table to the finished figure. t: 0 flat, 1 folded and glued. Everything moves smoothly and nothing jumps.
import { fold, place, stand, move, up as upright, height } from '../src/fold.js'; import { triangles } from '../src/outline.js';
const ease = v => { v = Math.max(0, Math.min(1, v)); return v * v * v * (v * (v * 6 - 15) + 10); }, part = (t, a, b) => ease((t - a) / (b - a)), mul = (A, B) => A.map(r => [0, 1, 2].map(j => r[0] * B[0][j] + r[1] * B[1][j] + r[2] * B[2][j]));
const turnX = a => { const c = Math.cos(a), s = Math.sin(a); return [[1, 0, 0], [0, c, s], [0, -s, c]]; }, turnZ = a => { const c = Math.cos(a), s = Math.sin(a); return [[c, -s, 0], [s, c, 0], [0, 0, 1]]; };
// turning evenly from one way to another
const quat = m => { const t = m[0][0] + m[1][1] + m[2][2]; let q; if (t > 0) { const s = Math.sqrt(t + 1) * 2; q = [s / 4, (m[2][1] - m[1][2]) / s, (m[0][2] - m[2][0]) / s, (m[1][0] - m[0][1]) / s]; } else { const i = m[0][0] > m[1][1] && m[0][0] > m[2][2] ? 0 : m[1][1] > m[2][2] ? 1 : 2, j = (i + 1) % 3, k = (i + 2) % 3, s = Math.sqrt(Math.max(1e-12, 1 + m[i][i] - m[j][j] - m[k][k])) * 2; q = []; q[0] = (m[k][j] - m[j][k]) / s; q[i + 1] = s / 4; q[j + 1] = (m[j][i] + m[i][j]) / s; q[k + 1] = (m[k][i] + m[i][k]) / s; } return q; };
export function between(A, B, t) { const a = quat(A); let b = quat(B), d = a.reduce((s, v, i) => s + v * b[i], 0); if (d < 0) { b = b.map(v => -v); d = -d; } const w = Math.acos(Math.min(1, d)), s = Math.sin(w), p = s < 1e-4 ? 1 - t : Math.sin((1 - t) * w) / s, q = s < 1e-4 ? t : Math.sin(t * w) / s; let [e, x, y, z] = a.map((v, i) => v * p + b[i] * q); const l = Math.hypot(e, x, y, z); [e, x, y, z] = [e / l, x / l, y / l, z / l]; return [[1 - 2 * (y * y + z * z), 2 * (x * y - e * z), 2 * (x * z + e * y)], [2 * (x * y + e * z), 1 - 2 * (x * x + z * z), 2 * (y * z - e * x)], [2 * (x * z - e * y), 2 * (y * z + e * x), 1 - 2 * (x * x + y * y)]]; }
const ORDER = { step: 0, wallF: 0, wallB: .01, stand: .01, legR: .02, legL: .04, body: .08, armR: .13, armL: .15, head: .19, plate: .2, shell: .24, holdR: .26, holdL: .28 };

// just before they are glued the pieces hang a little apart: how far to the side and how far up, in mm
const APART = { step: [0, 0], stand: [0, 0], wallF: [0, 0], wallB: [0, 0], legR: [-7, 24], legL: [7, 24], body: [0, 50], armR: [-34, 50], armL: [34, 50], head: [0, 84], plate: [0, 112], shell: [0, 134], holdR: [-62, 60], holdL: [62, 60] };

/* The pieces laid out on the table, in mm, seen from above. wide: is the screen wider than high */
function table(by, wide) {
  const at = {}, G = 14, b = id => by[id]?.box || { w: 0, h: 0 }, put = (id, x, y) => { if (by[id]) at[id] = [x, y]; }, limb = Math.max(b('armR').w, b('legR').w), mid = Math.max(b('head').w, b('body').w), high = b('head').h + G + b('body').h;
  const cx = mid / 2 + G + limb / 2, y1 = -high / 2 + b('head').h / 2, y2 = high / 2 - b('body').h / 2; put('head', 0, y1); put('body', 0, y2); put('armR', -cx, y1); put('armL', cx, y1); put('legR', -cx, y2); put('legL', cx, y2);
  // a pile of pieces, one after the other from its middle: down a column, or along a row
  const pile = (ids, x, y, down) => { const L = ids.filter(id => by[id]), size = id => down ? b(id).h : b(id).w; let p = -L.reduce((n, id) => n + size(id) + G, -G) / 2; for (const id of L) { p += size(id) / 2; put(id, down ? x : x + p, down ? y + p : y); p += size(id) / 2 + G; } }, most = (ids, k) => Math.max(0, ...ids.map(id => b(id)[k]));
  const more = [['shell', 'stand', 'plate'], ['step', 'wallF', 'wallB', 'holdR', 'holdL']].map(l => l.filter(id => by[id])), side = cx + limb / 2 + G;
  if (wide) { const [l, r] = [more[1], more[0]]; pile(r, side + most(r, 'w') / 2, 0, true); pile(l, -side - most(l, 'w') / 2, 0, true); }
  else { const top = more[1], low = ['stand', 'plate'].filter(id => by[id]); let y = -high / 2 - G; if (by.shell) { put('shell', 0, y - b('shell').h / 2); y -= b('shell').h + G; } const hold = top.filter(id => id.startsWith('hold')), base = top.filter(id => !id.startsWith('hold')); if (hold.length) pile(hold, 0, y - most(hold, 'h') / 2, false); y = high / 2 + G; pile(low, 0, y + most(low, 'h') / 2, false); y += most(low, 'h') + G; if (base.length) pile(base, 0, y + most(base, 'h') / 2, false); }
  return at;
}
/* m: from plan(). Gives { quads, count, set(t, pose, wide) }. quads: what never changes, [{ id, page, uv: [4 corners in mm on the page], tab }]; set() fills pos and nor, 4 corners each */
export function figure(m) {
  const by = Object.fromEntries(m.pieces.map(p => [p.id, p])), quads = [], jobs = [];
  m.pages.forEach((pg, page) => { for (const { piece, x, y } of pg.items) { const ox = x - piece.box.x, oy = y - piece.box.y, job = { piece, list: [] }, add = (q, where) => { quads.push({ id: piece.id, page, uv: q.map(p => [p[0] + ox, p[1] + oy]), tab: where.tab }); job.list.push({ n: quads.length - 1, q, ...where }); };
    for (const p of piece.panels) if (p.cut) for (const [a, b, c] of triangles(p.cut.map(q => [p.x + q[0], p.y + q[1]]))) add([a, b, c, c], { panel: p.id }); else { let a = 0; for (let i = 1; i <= p.cols; i++) if (i === p.cols || p.from[i] !== p.from[a] || p.to[i] !== p.to[a]) { const [x0, y0, x1, y1] = [p.x + a * p.cw, p.y + p.from[a] * p.ch, p.x + i * p.cw, p.y + p.to[a] * p.ch]; add([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], { panel: p.id }); a = i; } }
    piece.tabs.forEach((t, i) => add(t.poly, { tab: true, i })); jobs.push(job); } });
  const pos = new Float32Array(quads.length * 12), nor = new Float32Array(quads.length * 12), ground = height(m.pieces), roots = Object.fromEntries(m.pieces.map(p => [p.id, p.panels.find(q => !q.parent)]));
  // grips: other places in the hands than those of the pieces, while something changes hands
  function set(t, pose = m.pose, wide = false, grips) {
    const last = stand(m.pieces, pose, grips), flat = table(by, wide);
    for (const { piece, list } of jobs) {
      const late = ORDER[piece.id], f = fold(piece, Math.PI / 2 * part(t, late * .6, .5 + late * .5)), up = part(t, .4 + late * .4, .72 + late * .5), near = part(t, .66 + late * .45, .86 + late * .55), root = roots[piece.id], lies = !upright(root), c = place(f.panels[root.id], [root.x + root.w / 2, root.y + root.h / 2]);
      // how far it has turned: from lying on its back to standing up, and an arm into its pose
      const s = piece.id === 'armR' ? 'R' : piece.id === 'armL' ? 'L' : '', own = !s ? turnX(0) : pose[s] === 'out' ? turnZ((s === 'R' ? 1 : -1) * Math.PI / 2 * up) : turnX(pose[s] * Math.PI / 180 * up), turn = piece.grip || piece.id === 'wallB' ? between(turnX(Math.PI / 2), last[piece.id].turn, up) : lies ? own : mul(turnX(Math.PI / 2 * (1 - up)), own);
      const goal = move(last[piece.id], c), [lx, ly] = flat[piece.id], start = [lx + root.x + root.w / 2 - piece.box.x - piece.box.w / 2, ground - .4, -(ly + root.y + root.h / 2 - piece.box.y - piece.box.h / 2)];
      const [aside, above] = APART[piece.id], mid = [0, 1, 2].map(i => start[i] + (goal[i] + [aside, -above, 0][i] * (1 - near) - start[i]) * up), at = mid.map((v, i) => v - turn[i][0] * c[0] - turn[i][1] * c[1] - turn[i][2] * c[2]), T = { at, turn }; let low = -1e9;
      for (const e of list) { const fr = e.tab ? f.tabs[e.i] : f.panels[e.panel], n = turn.map(r => r[0] * fr.N[0] + r[1] * fr.N[1] + r[2] * fr.N[2]), k = e.n * 12, in2 = e.tab ? .25 : piece.grip ? -.12 : 0; e.q.forEach((q, j) => { const w = move(T, place(fr, q)); for (let i = 0; i < 3; i++) { pos[k + j * 3 + i] = w[i] - n[i] * in2; nor[k + j * 3 + i] = n[i]; } if (pos[k + j * 3 + 1] > low) low = pos[k + j * 3 + 1]; }); }
      const over = low - ground + .15 * (1 - up); if (over > 0) for (const e of list) for (let j = 0; j < 4; j++) pos[e.n * 12 + j * 3 + 1] -= over;   // never through the table
    }
  }
  return { quads, pos, nor, set, ground, pieces: by };
}
