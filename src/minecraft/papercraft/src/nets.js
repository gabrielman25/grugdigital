// Flat pieces that fold into boxes. A piece is panels (rectangles of coloured cells), glue tabs, folds and cuts, in mm, x to the right and y down.
// Every fold goes the same way: backwards, away from the print.
import { side, size } from './skin.js';

const box4 = p => [[p.x, p.y], [p.x + p.w, p.y], [p.x + p.w, p.y + p.h], [p.x, p.y + p.h]];
// a grid of colours as one panel. from, to: the first and last row of paper in each column (left out: all of it)
function panel(id, x, y, cw, ch, pic, more = {}) {
  const { cols, rows, flat } = pic, from = pic.from || new Array(cols).fill(0), to = pic.to || new Array(cols).fill(rows);
  return { id, x, y, w: cols * cw, h: rows * ch, cw, ch, cols, rows, cells: flat, from, to, parent: null, hinge: null, ...more };
}
// the outline of a panel, as straight edges that run clockwise
function edges(p) {
  const X = c => p.x + c * p.cw, Y = r => p.y + r * p.ch, out = [], push = (a, b, dir) => { if (Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) > 1e-9) out.push({ a, b, dir, panel: p.id }); };
  const runs = arr => { const r = []; let s = 0; for (let c = 1; c <= p.cols; c++) if (c === p.cols || arr[c] !== arr[s]) { r.push([s, c, arr[s]]); s = c; } return r; }, T = runs(p.from), B = runs(p.to);
  T.forEach(([s, e, r], i) => { push([X(s), Y(r)], [X(e), Y(r)], 'up'); if (T[i + 1]) push([X(e), Y(r)], [X(e), Y(T[i + 1][2])], 'step'); });
  push([X(p.cols), Y(p.from[p.cols - 1])], [X(p.cols), Y(p.to[p.cols - 1])], 'right');
  B.slice().reverse().forEach(([s, e, r], i, all) => { push([X(e), Y(r)], [X(s), Y(r)], 'down'); if (all[i + 1]) push([X(s), Y(r)], [X(s), Y(all[i + 1][2])], 'step'); });
  push([X(0), Y(p.to[0])], [X(0), Y(p.from[0])], 'left');
  return out;
}
// a tab on one side of a panel, narrower at its free end, so its corners never touch the piece next to it. under: the panel it is glued behind, and at which side
function tab(p, dir, deep, under, span) {
  const [x0, y0, x1, y1] = [p.x, p.y, p.x + p.w, p.y + p.h], [s0, s1] = span || (dir === 'up' || dir === 'down' ? [x0, x1] : [y0, y1]), d = Math.min(deep, (s1 - s0) * .4), n = Math.min(d * .8, (s1 - s0) * .3);
  const poly = { up: [[s0, y0], [s0 + n, y0 - d], [s1 - n, y0 - d], [s1, y0]], down: [[s1, y1], [s1 - n, y1 + d], [s0 + n, y1 + d], [s0, y1]], right: [[x1, s0], [x1 + d, s0 + n], [x1 + d, s1 - n], [x1, s1]], left: [[x0, s1], [x0 - d, s1 - n], [x0 - d, s0 + n], [x0, s0]] }[dir];
  return { panel: p.id, dir, poly, under };
}
// cuts and folds: an outer edge that two panels share is a fold, and so is the foot of a tab. Everything else is cut.
export function finish(piece) {
  const all = piece.panels.flatMap(edges), folds = [], cuts = [], E = 1e-6;
  const flat = e => Math.abs(e.a[1] - e.b[1]) < E, lo = e => flat(e) ? Math.min(e.a[0], e.b[0]) : Math.min(e.a[1], e.b[1]), hi = e => flat(e) ? Math.max(e.a[0], e.b[0]) : Math.max(e.a[1], e.b[1]), at = e => flat(e) ? e.a[1] : e.a[0];
  const feet = piece.tabs.map(t => ({ a: t.poly[0], b: t.poly[3], tab: true }));
  for (const [i, e] of all.entries()) {
    const holes = []; for (const [j, o] of [...all, ...feet].entries()) {
      if (j === i || flat(o) !== flat(e) || Math.abs(at(o) - at(e)) > E) continue; const s = Math.max(lo(o), lo(e)), t = Math.min(hi(o), hi(e)); if (t - s < E) continue;
      holes.push([s, t]); if (o.tab || j > i) folds.push({ a: flat(e) ? [s, at(e)] : [at(e), s], b: flat(e) ? [t, at(e)] : [at(e), t], tab: !!o.tab });
    }
    holes.sort((p, q) => p[0] - q[0]); let c = lo(e); const add = (s, t) => { if (t - s > E) cuts.push(flat(e) ? { a: [s, at(e)], b: [t, at(e)] } : { a: [at(e), s], b: [at(e), t] }); };
    for (const [s, t] of holes) { add(c, s); c = Math.max(c, t); } add(c, hi(e));
  }
  for (const t of piece.tabs) for (let i = 0; i < 3; i++) cuts.push({ a: t.poly[i], b: t.poly[i + 1] });
  const P = [...cuts.flatMap(c => [c.a, c.b])], x = Math.min(...P.map(p => p[0])), y = Math.min(...P.map(p => p[1]));
  Object.assign(piece, { folds, cuts, box: { x, y, w: Math.max(...P.map(p => p[0])) - x, h: Math.max(...P.map(p => p[1])) - y } }); piece.marks ||= []; return piece;
}

/* A closed box: the head, the body, an arm, a leg.      T
                                                      R  F  L  B |     | the long tab
                                                         D                            */
export function boxNet(skin, part, u, deep) {
  const { w, h, d } = size(part, skin.slim), c = u / skin.k, pic = f => side(skin, part, f), [W, H, D] = [w, h, d].map(n => n * u);
  const bottom = pic('D'), n = bottom.cols; bottom.flat = bottom.flat.map((_, i) => bottom.flat[(bottom.rows - 1 - Math.floor(i / n)) * n + i % n]);   // under the front, so its front row comes first
  const F = panel('F', D, D, c, c, pic('F')), on = (id, x, y, p, parent, hinge) => panel(id, x, y, c, c, p, { parent, hinge });
  const R = on('R', 0, D, pic('R'), 'F', 'left'), L = on('L', D + W, D, pic('L'), 'F', 'right'), B = on('B', 2 * D + W, D, pic('B'), 'L', 'right'), T = on('T', D, 0, pic('T'), 'F', 'up'), U = on('D', D, D + H, bottom, 'F', 'down');
  const tabs = [tab(T, 'left', deep, ['R', 'up']), tab(T, 'up', deep, ['B', 'up']), tab(T, 'right', deep, ['L', 'up']), tab(U, 'left', deep, ['R', 'down']), tab(U, 'down', deep, ['B', 'down']), tab(U, 'right', deep, ['L', 'down']), tab(B, 'right', deep, ['R', 'left'])];
  return finish({ id: part, dims: [W, H, D], panels: [T, U, R, F, L, B], tabs });
}

// The raised piece for the head (shell.js), open at the bottom. off: how far it stands away from the head in front and behind, and on the character's right and left, in u.
export function shellNet(skin, s, u, deep, off) {
  const K = Math.max(2, skin.k), ring = s.kind === 'ring', per = K / 2, wide = u * (8 + off.R + off.L), long = u * (8 + 2 * off.Z), cw = wide / (8 * K), cd = long / (8 * K), ch = u / K, W = wide, Z = long;
  // a ring stands half a u higher than its picture on the head, as in the game, and reaches just as far down: its last row is there twice
  const lift = ring ? K / 2 : 0, rows = 8 * K + lift, panels = {};
  const pic = (f, cut) => { const p = side(skin, 'head', f), m = K / skin.k, get = (x, y) => p.flat[Math.floor(y / m) * p.cols + Math.floor(x / m)], n = ['R', 'F', 'L', 'B'].indexOf(f) * 16;
    if (!cut) return { cols: 8 * K, rows: 8 * K, flat: Array.from({ length: 64 * K * K }, (_, i) => get(i % (8 * K), Math.floor(i / (8 * K)))) };
    const col = a => Array.from({ length: 8 * K }, (_, x) => a[n + Math.floor(x / per)] * per), from = col(s.from), to = col(s.to).map(v => v + lift);
    return { cols: 8 * K, rows, from, to, flat: Array.from({ length: 8 * K * rows }, (_, i) => { const x = i % (8 * K), y = Math.floor(i / (8 * K)); return get(x, Math.min(y, to[x] - lift - 1, 8 * K - 1)); }) }; };
  const y0 = ring ? 0 : Z; ['R', 'F', 'L', 'B'].forEach((f, i) => { panels[f] = panel(f, [0, Z, Z + W, 2 * Z + W][i], y0, i % 2 ? cw : cd, ch, pic(f, true), f === 'F' ? {} : { parent: f === 'B' ? 'L' : 'F', hinge: f === 'R' ? 'left' : 'right' }); });
  const { R, F, L, B } = panels, top = Math.max(R.from[0], B.from[B.cols - 1]), low = Math.min(R.to[0], B.to[B.cols - 1]);
  const tabs = [tab(B, 'right', deep, ['R', 'left'], [B.y + top * ch, B.y + low * ch])], list = [F, R, L, B];
  if (!ring) { const T = panel('T', Z, 0, cw, cd, pic('T'), { parent: 'F', hinge: 'up' }); list.unshift(T); tabs.push(tab(T, 'left', deep, ['R', 'up']), tab(T, 'up', deep, ['B', 'up']), tab(T, 'right', deep, ['L', 'up'])); }
  return finish({ id: 'shell', kind: s.kind, dims: [W, rows * ch, Z], off, lift: lift * ch, panels: list, tabs });
}

// A flat square that goes inside the cap: the drawn square on it is where the head goes, so the cap sits in the middle and a little higher
export function plateNet(shell, u, color) {
  const w = shell.dims[0] - .6, d = shell.dims[2] - .8, P = panel('P', 0, 0, w, d, { cols: 1, rows: 1, flat: [color] }), x = Math.max(0, shell.off.R * u - .3), y = shell.off.Z * u - .4;
  return finish({ id: 'plate', dims: [w, 0, d], panels: [P], tabs: [], marks: [{ panel: 'P', rect: [x, y, Math.min(8 * u, w - x), 8 * u] }] });
}

// What the figure stands on, from the drawings of bases.js. A box open at the bottom, a box on a wider one, or a top with cut corners on two strips of wall
export function baseNets(art, u, k, deep) {
  const out = []; if (art.cut) out.push(...roundNets(art, u, k, deep)); else out.push(standNet('stand', art, u, k, deep)); if (art.under) out.push(standNet('step', art.under, u, k, deep)); return out;
}
function standNet(id, pics, u, k, deep) {
  const { w, d, h } = pics, c = u / k, [W, D, H] = [w, d, h].map(n => n * u), T = panel('T', H, H, c, c, pics.T), on = (id, x, y, p, hinge) => panel(id, x, y, c, c, p, { parent: 'T', hinge });
  // the walls are drawn as they are seen from outside, so around the top they lie turned; only the front one is upright
  const turn = (p, how) => { const { cols: a, rows: b, flat } = p, at = { back: [a, b, (x, y) => [a - 1 - x, b - 1 - y]], left: [b, a, (x, y) => [y, b - 1 - x]], right: [b, a, (x, y) => [a - 1 - y, x]] }[how], [n, m, f] = at; return { cols: n, rows: m, flat: Array.from({ length: n * m }, (_, i) => { const [x, y] = f(i % n, Math.floor(i / n)); return flat[y * a + x]; }) }; };
  const F = on('F', H, H + D, pics.F, 'down'), B = on('B', H, 0, turn(pics.B, 'back'), 'up'), R = on('R', 0, H, turn(pics.R, 'left'), 'left'), L = on('L', H + W, H, turn(pics.L, 'right'), 'right');
  const tabs = [tab(R, 'up', deep, ['B', 'left']), tab(R, 'down', deep, ['F', 'left']), tab(L, 'up', deep, ['B', 'right']), tab(L, 'down', deep, ['F', 'right'])];
  return finish({ id, dims: [W, H, D], panels: [T, F, B, R, L], tabs });
}
// the top is cut out along a line, as the held things are. Each wall has a tab that goes under it
function roundNets(art, u, k, deep) {
  const c = u / k, [W, D, C, H] = [art.w, art.d, art.cut, art.h].map(n => n * u), T = panel('T', 0, 0, c, c, art.T), line = [[C, 0], [W - C, 0], [W, C], [W, D - C], [W - C, D], [C, D], [0, D - C], [0, C]]; T.cut = line;
  T.cells = T.cells.map((q, i) => { const x = (i % T.cols + .5) * c, y = (Math.floor(i / T.cols) + .5) * c, a = Math.min(x, W - x), b = Math.min(y, D - y); return (C - a - b) / Math.SQRT2 > 1.4 ? null : q; });   // the cut off corners stay white, with a little colour past the line
  const top = finish({ id: 'stand', dims: [W, H, D], panels: [T], tabs: [] }); top.trim = [{ panel: 'T', poly: line }]; top.cuts = []; top.solid = line;
  const strip = (id, names, root) => { let x = 0; const wide = { F: W - 2 * C, B: W - 2 * C, R: D - 2 * C, L: D - 2 * C }, P = names.map(n => { const p = art[n], w = wide[n] ?? C * Math.SQRT2, q = panel(n, x, 0, w / p.cols, c, p); x += w; return q; }), r = names.indexOf(root); P.forEach((p, i) => { if (i !== r) Object.assign(p, { parent: names[i < r ? i + 1 : i - 1], hinge: i < r ? 'left' : 'right', bend: .5 }); });
    const end = tab(P[P.length - 1], 'right', deep, null); end.bend = .5; return finish({ id, dims: [x, H, 0], panels: P, tabs: [...P.map(p => tab(p, 'up', Math.min(deep, p.w * .3), null)), end] }); };
  return [top, strip('wallF', ['R', 'FR', 'F', 'FL'], 'F'), strip('wallB', ['L', 'BL', 'B', 'BR'], 'B')];
}
export { box4 };
