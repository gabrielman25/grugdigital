/* Things to hold. A tool is flat: its picture and the same one in a mirror, folded and glued back to back, then cut out through both. A shield is one flat piece.
   thing: { kind: 'tool' | 'shield', w, h, px: RGBA, unit: how many skin pixels one of its pixels is, grip: [x, y] }, as makers/index.js gives it.
   It is glued to the side of the hand that looks forward, so it is seen from the front. The square of paper at its grip carries the picture of the hand, so the hand seems to close round it. */
import { outline, within } from './outline.js'; import { fold, place, move, stand } from './fold.js'; import { finish } from './nets.js';
const add = (a, b, k = 1) => a.map((v, i) => v + b[i] * k), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], unit = a => { const l = Math.hypot(...a); return a.map(v => v / l); };
const LONG = 22, MOST = 30, SHIELD = .8, HAND = 4, WIDE = 184, HIGH = 253;   // in skin pixels. A tool longer than LONG shrinks, so that none is much longer than MOST

// a thing at the size it has beside the figure. g: mm for each of its pixels
const SIZED = new WeakMap(), ROUND = { margin: 1.5, gap: 10 };
export function sized(t, u) { let m = SIZED.get(t); if (!m) SIZED.set(t, m = {}); return m[u] ||= size(t, u); }
function size(t, u, less = 1) {
  const long = t.h * t.unit, k = t.kind === 'shield' ? SHIELD : long > LONG ? (LONG + (MOST - LONG) * (1 - Math.exp(-(long - LONG) / 14))) / long : 1, g = t.unit * k * u * less; let [gx, gy] = t.grip;
  // a bent handle is held where it is, not where a straight one would be
  if (t.kind === 'tool') { const row = Math.max(0, Math.min(t.h - 1, Math.round(gy))), has = x => t.px[(row * t.w + x) * 4 + 3], best = []; for (let x = 0; x < t.w; x++) if (has(x)) { let e = x; while (e < t.w && has(e)) e++; best.push([(x + e) / 2, Math.max(0, x - gx, gx - e)]); x = e; } if (best.length) gx = best.sort((a, b) => a[1] - b[1])[0][0]; }
  const on = (x, y) => { const c = Math.floor(x / g + gx), r = Math.floor(y / g + gy); return c >= 0 && r >= 0 && c < t.w && r < t.h && t.px[(r * t.w + c) * 4 + 3] > 0; }, box = [-gx * g, -gy * g, (t.w - gx) * g, (t.h - gy) * g];
  let heavy = 0; for (let i = 0; i < t.w * t.h; i++) if (t.px[i * 4 + 3]) heavy += i % t.w + .5 - gx;
  const line = outline(on, box, t.kind === 'shield' ? { margin: .3, gap: 3, loose: .6 } : ROUND), wide = Math.max(...line.map(q => q[0])) - Math.min(...line.map(q => q[0])) + 9, high = Math.max(...line.map(q => q[1])) - Math.min(...line.map(q => q[1])) + 9;
  if (t.kind === 'tool' && !(2 * wide <= WIDE && high <= HIGH || wide <= WIDE && 2 * high <= HIGH)) return size(t, u, less * .96);   // both halves have to fit on one page
  return { t, g, gx, gy, on, box, heavy, line };   // round 0, 0 where the hand is
}

/* ---- where it goes ---- */
const FACES = { F: [0, 0, -1], B: [0, 0, 1], D: [0, 1, 0] };
// one way to glue thing z (from sized) to arm s: which side of the hand, turned outwards by `lean`, moved by [across, up]
function way(s, arm, aw, u, face, z, lean, [across, up]) {
  const out = s === 'R' ? -1 : 1, n0 = face === 'O' ? [out, 0, 0] : FACES[face], T = v => arm.turn.map(r => dot(r, v)), N = T(n0), w = aw * u, spot = { F: [w / 2, 10 * u, 0], B: [w / 2, 10 * u, 4 * u], D: [w / 2, 12 * u, 2 * u], O: [out < 0 ? 0 : w, 10 * u, 2 * u] }[face], C = move(arm, spot);
  let U = add([0, -1, 0], N, -dot([0, -1, 0], N)); if (Math.hypot(...U) < .2) U = add([0, 0, -1], N, -dot([0, 0, -1], N)); U = unit(U); const X0 = cross(N, U.map(v => -v)), side = Math.abs(X0[0]) > .3 ? Math.sign(X0[0]) * out : -1, a = lean * Math.PI / 180, up1 = add(U.map(v => v * Math.cos(a)), X0, side * Math.sin(a)), Y = up1.map(v => -v), X = cross(N, Y);
  const flip = z.heavy * side < 0, at = add(add(add(C, X0, across * side * u), U, up * u), N, .3), turn = [0, 1, 2].map(i => [flip ? -X[i] : X[i], Y[i], flip ? N[i] : -N[i]]);
  return { face, lean, N, flip, at, turn, put: ([x, y]) => [0, 1, 2].map(i => at[i] + turn[i][0] * x + turn[i][1] * y), home: p => { const q = add(p, at, -1); return [0, 1].map(j => turn[0][j] * q[0] + turn[1][j] * q[1] + turn[2][j] * q[2]); } };
}
// points all over a thing, for looking whether it runs into something
const dots = (P, step) => { const x = P.map(p => p[0]), y = P.map(p => p[1]), out = P.slice(); P.forEach((p, i) => { const q = P[(i + 1) % P.length], n = Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / step); for (let j = 1; j < n; j++) out.push([p[0] + (q[0] - p[0]) * j / n, p[1] + (q[1] - p[1]) * j / n]); }); for (let a = Math.min(...x) + step / 2; a < Math.max(...x); a += step) for (let b = Math.min(...y) + step / 2; b < Math.max(...y); b += step) if (within(P, [a, b])) out.push([a, b]); return out; };
/* How deep, in mm, points run into the boxes of the figure, and into the ground */
function into(points, boxes) { let deep = 0; for (const p of points) { deep = Math.max(deep, p[1]); for (const b of boxes) { let d = 1e9; for (let i = 0; i < 3 && d > .02; i++) { const v = b.turn[0][i] * (p[0] - b.at[0]) + b.turn[1][i] * (p[1] - b.at[1]) + b.turn[2][i] * (p[2] - b.at[2]); d = Math.min(d, v - b.lo[i], b.hi[i] - v); } if (d > .02) deep = Math.max(deep, d); } } return deep; }
const meet = (w, P, v, Q) => { const c = add(w.at, v.at, -1); return P.some(p => { const q = w.put(p), k = dot(add(q, v.at, -1), v.N); return Math.abs(k) < .6 && within(Q, v.home(q)); }) || false; };

/* hold: { R: thing, L: thing }, either may be missing. Gives the pieces, with everything glued where it is seen best and touches nothing.
   Each carries grip: { at, turn }, its place beside the arm; stand() uses it */
export function held(pieces, pose, hold, u, slim) {
  const at = stand(pieces, pose), by = Object.fromEntries(pieces.map(p => [p.id, p])), aw = slim ? 3 : 4, boxes = {}, hair = by.shell ? { lo: [-by.shell.off.R * u, -.5 * u, -by.shell.off.Z * u], hi: [8 * u + by.shell.off.L * u, 8 * u, 8 * u + by.shell.off.Z * u] } : null;
  for (const id of ['head', 'body', 'armR', 'armL', 'legR', 'legL']) boxes[id] = { ...at[id], lo: [0, 0, 0], hi: by[id].dims, ...(id === 'head' ? hair : {}) };
  const found = {}, todo = ['R', 'L'].filter(s => hold[s]), Z = Object.fromEntries(todo.map(s => [s, sized(hold[s], u)])), D = Object.fromEntries(todo.map(s => [s, dots(Z[s].line, .5 * u)]));
  const ways = s => { const z = Z[s], arm = at['arm' + s], look = f => -arm.turn[2].reduce((n, v, i) => n + v * (f === 'O' ? [s === 'R' ? -1 : 1, 0, 0] : FACES[f])[i], 0), faces = [...['F', 'D', 'B'].map(f => [f, look(f)]).filter(f => f[1] > .3).sort((a, b) => b[1] - a[1]).map(f => f[0]), 'O'], out = [];
    for (const f of faces) if (z.t.kind === 'tool') for (const lean of [24, 32, 16, 40, 8, 50, 60, 72, 0, 85, 100, 120]) out.push(way(s, arm, aw, u, f, z, lean, [0, 0])); else for (const [a, b] of [[0, 0], [1.2, 0], [0, 1.5], [0, -1.5], [2.2, 0], [3.2, 0], [1.2, 1.5], [1.2, -1.5], [3.2, 1.5], [3.2, -1.5], [3.2, 3], [3.2, -3], [0, 3], [0, -3], [4, 0], [4, 3], [4, -3]]) out.push(way(s, arm, aw, u, f, z, 0, [a, b]));
    return out; };
  const deep = (s, w) => into(D[s].map(w.put), Object.entries(boxes).filter(([id]) => id !== 'arm' + s).map(e => e[1]));
  const covers = (s, w, k) => Z[s].t.kind === 'tool' || spots(by['arm' + s], at['arm' + s], w, u, k).every(q => within(Z[s].line, q));   // is the mark on the hand under the shield
  let best = null; const all = todo.map(s => { const L = ways(s).map(w => ({ w, d: deep(s, w) })); const ok = L.filter(l => l.d < .3), fit = k => ok.filter(l => covers(s, l.w, k)), front = l => l.w.face !== 'O', list = [...fit(1).filter(front), ...fit(.7).filter(front), ...fit(1), ...fit(.55), ...ok]; return list.length ? list : [L.sort((a, b) => a.d - b.d)[0]]; });
  if (todo.length === 2) { search: for (let sum = 0; sum < all[0].length + all[1].length; sum++) for (let i = 0; i <= sum; i++) { const a = all[0][i], b = all[1][sum - i]; if (!a || !b || meet(a.w, D.R, b.w, Z.L.line) || meet(b.w, D.L, a.w, Z.R.line)) continue; best = [a, b]; break search; } } best ||= all.map(L => L[0]);
  todo.forEach((s, i) => { const { w, d } = best[i]; found[s] = net(s, Z[s], w, by['arm' + s], at['arm' + s], u, aw, d); }); return Object.values(found);
}

// the hand's end of a side of the arm, on its panel: [x, y, w, h]
const palm = (p, e) => { const from = p.id === 'D' ? 0 : p.rows * (12 - HAND) / 12; return [e, from * p.ch + e, p.w - 2 * e, p.h - from * p.ch - 2 * e]; }, smaller = ([x, y, w, h], k) => [x + w * (1 - k) / 2, y + h * (1 - k) / 2, w * k, h * k], sideOf = (w, s) => w.face === 'O' ? s : w.face;
function spots(armPiece, arm, w, u, k) { const p = armPiece.panels.find(q => q.id === sideOf(w, armPiece.id.slice(3))), f = fold(armPiece).panels[p.id], [x, y, a, b] = smaller(palm(p, .8), k), L = []; for (let i = 0; i <= 1; i += .125) for (let j = 0; j <= 1; j += .125) L.push(w.home(move(arm, place(f, [p.x + x + a * i, p.y + y + b * j])))); return L; }
/* ---- the paper ---- */
function net(s, z, w, armPiece, arm, u, aw, deep) {
  const tool = z.t.kind === 'tool', { g, t } = z, f = fold(armPiece), side = sideOf(w, s), p = armPiece.panels.find(q => q.id === side), hp = f.panels[side], from = side === 'D' ? 0 : p.rows * (12 - HAND) / 12;
  const spot = ([x, y]) => w.home(move(arm, place(hp, [p.x + x, p.y + y]))), rim = .1 * u, R = tool ? [[rim, from * p.ch + rim], [p.w - rim, from * p.ch + rim], [p.w - rim, p.h - rim], [rim, p.h - rim]] : null, patch = tool ? R.map(spot) : null;
  const line = tool ? outline(z.on, around(z.box, patch), { ...ROUND, also: (x, y) => within(patch, [x, y]) }) : z.line;
  // the picture on a grid with room for the line round it. A shield's colors run on a little under the line, so no white shows at its edge
  const xs = line.map(q => q[0]), ys = line.map(q => q[1]), room = tool ? 2.5 : 1.5, c0 = Math.floor((Math.min(...xs) - room) / g + z.gx), c1 = Math.ceil((Math.max(...xs) + room) / g + z.gx), r0 = Math.floor((Math.min(...ys) - room) / g + z.gy), r1 = Math.ceil((Math.max(...ys) + room) / g + z.gy), cols = c1 - c0, rows = r1 - r0;
  const get = (c, r) => { if (c < 0 || r < 0 || c >= t.w || r >= t.h) return null; const i = (r * t.w + c) * 4; return t.px[i + 3] ? [t.px[i], t.px[i + 1], t.px[i + 2]] : null; }, near = (c, r) => { for (const [a, b] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1], [1, -1], [-1, -1]]) { const v = get(c + a, r + b); if (v) return v; } return null; };
  const cells = Array.from({ length: cols * rows }, (_, i) => (tool ? get : near)(i % cols + c0, Math.floor(i / cols) + r0)), W = cols * g, H = rows * g, ox = (z.gx - c0) * g, oy = (z.gy - r0) * g, here = ([x, y]) => [x + ox, y + oy], down = 2 * W > WIDE, mirror = ([x, y]) => down ? [x, H - y] : [W - x, y];   // a wide one is folded over its lower side
  const full = { cols, rows, w: W, h: H, cw: g, ch: g, x: 0, y: 0, from: new Array(cols).fill(0), to: new Array(cols).fill(rows) }, F = { ...full, id: 'F', cells, parent: null, hinge: null, cut: line.map(here) }, panels = [F], art = [];
  if (tool) panels.push({ ...full, id: 'M', ...(down ? { y: H } : { x: W }), cells: cells.map((_, i) => down ? cells[(rows - 1 - Math.floor(i / cols)) * cols + i % cols] : cells[i - i % cols + cols - 1 - i % cols]), parent: 'F', hinge: down ? 'down' : 'right', bend: 2, cut: F.cut.map(mirror) });
  // the hand round the grip, on both sides, a hair larger than the spot so that no white shows
  if (tool) { const K = p.w / p.cols; for (let r = Math.floor(from); r < p.rows; r++) for (let c = 0; c < p.cols; c++) { const e = r === Math.floor(from) ? .6 : 0, o = v => v === 0 ? -.6 : 0, x0 = c * K + o(c), x1 = (c + 1) * K + (c === p.cols - 1 ? .6 : .08), y0 = r * p.ch - e, y1 = (r + 1) * p.ch + (r === p.rows - 1 ? .6 : .08), q = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]].map(spot).map(here); art.push({ panel: 'F', poly: q, color: p.cells[r * p.cols + c] }, { panel: 'M', poly: q.map(mirror), color: p.cells[r * p.cols + c] }); } }
  const piece = finish({ id: 'hold' + s, kind: t.kind, hand: s, side, dims: [W, H, 0], panels, tabs: [] }); piece.art = art; piece.trim = [{ panel: 'F', poly: F.cut }]; piece.spot = patch?.map(here); piece.deep = deep; piece.lean = w.lean; piece.flip = w.flip; piece.at0 = here([0, 0]);
  if (!tool) { piece.cuts = []; const x = F.cut.map(q => q[0]), y = F.cut.map(q => q[1]), e = 1.5; piece.box = { x: Math.min(...x) - e, y: Math.min(...y) - e, w: Math.max(...x) - Math.min(...x) + 2 * e, h: Math.max(...y) - Math.min(...y) + 2 * e }; }
  // its place beside the arm: the piece's top left corner, and which way it is turned
  const at = [0, 1, 2].map(i => w.at[i] - w.turn[i][0] * ox - w.turn[i][1] * oy), into = v => [0, 1, 2].map(i => arm.turn[0][i] * v[0] + arm.turn[1][i] * v[1] + arm.turn[2][i] * v[2]); piece.grip = { at: into(add(at, arm.at, -1)), turn: [0, 1, 2].map(i => [0, 1, 2].map(j => arm.turn[0][i] * w.turn[0][j] + arm.turn[1][i] * w.turn[1][j] + arm.turn[2][i] * w.turn[2][j])) };
  // where on the hand: its whole end, or as much of it as a narrow shield covers
  const k = tool ? 1 : [1, .85, .7, .55, .4].find(k => spots(armPiece, arm, w, u, k).every(q => within(z.line, q))) || .3; piece.mark = { panel: side, rect: tool ? palm(p, rim + 1.1) : smaller(palm(p, rim + .6), k) }; return piece;
}
const around = ([a, b, c, d], P) => [Math.min(a, ...P.map(p => p[0])), Math.min(b, ...P.map(p => p[1])), Math.max(c, ...P.map(p => p[0])), Math.max(d, ...P.map(p => p[1]))];
