/* The proof by calculation: node tools/check.mjs [folder with more skins]      needs pdftoppm (poppler) to turn the PDF into pictures
   The expected places come from the game's own way of putting a skin on a box, written down here a second time and not taken from the generator.
   The colours are read from the finished PDF, turned into a picture. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { execFile } from 'node:child_process'; import { promisify } from 'node:util';
import { plan, papercraft, readSkin, SCALE, POSES } from '../src/papercraft.js'; import { fold, place, stand, move, aim, height } from '../src/fold.js'; import { MARGIN, Page } from '../src/sheet.js'; import { pdf } from '../src/pdf.js'; import { readPng } from './png.mjs';
const run = promisify(execFile), tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'craft-')), DPI = 200, bad = [], count = {}; const ok = (test, what, more = '') => { count[what] = (count[what] || 0) + 1; if (!test) bad.push(`${what}: ${more}`); };

// ---- the game's rule. A box from (0,0,0) to (w,h,d): x from the character's right to its left, y down, z from front to back. Its picture starts at u, v.
// Each side: the corner its picture's top left pixel sits at, and the way to go for a pixel to the right and a pixel down
const RULE = (w, h, d) => ({ T: [d, 0, w, d, [0, 0, d], [1, 0, 0], [0, 0, -1]], D: [d + w, 0, w, d, [0, h, d], [1, 0, 0], [0, 0, -1]], R: [0, d, d, h, [0, 0, d], [0, 0, -1], [0, 1, 0]], F: [d, d, w, h, [0, 0, 0], [1, 0, 0], [0, 1, 0]], L: [d + w, d, d, h, [w, 0, 0], [0, 0, 1], [0, 1, 0]], B: [2 * d + w, d, w, h, [w, 0, d], [-1, 0, 0], [0, 1, 0]] });
const BOX = slim => ({ head: [8, 8, 8, 0, 0, 32, 0], body: [8, 12, 4, 16, 16, 16, 32], armR: [slim ? 3 : 4, 12, 4, 40, 16, 40, 32], armL: [slim ? 3 : 4, 12, 4, 32, 48, 48, 48], legR: [4, 12, 4, 0, 16, 0, 32], legL: [4, 12, 4, 16, 48, 0, 48] });
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], sub = (a, b) => a.map((v, i) => v - b[i]), len = a => Math.hypot(...a), near = (a, b, e = .001) => len(sub(a, b)) < e;

const isPaper = (p, x, y) => { const c = Math.floor((x - p.x) / p.cw), r = Math.floor((y - p.y) / p.ch); return c >= 0 && c < p.cols && r >= p.from[c] && r < p.to[c]; };
// a point in space to the paper: the panel whose folded plane it lies on, and the place on it
function unfold(piece, frames, q) { for (const p of piece.panels) { const f = frames.panels[p.id], v = sub(q, f.o); if (Math.abs(dot(v, f.N)) > .001) continue; const x = dot(v, f.X), y = dot(v, f.Y); if (isPaper(p, x, y)) return { p, x, y }; } return null; }

function geometry(name, m) {
  for (const piece of m.pieces) {
    const f = fold(piece), by = Object.fromEntries(piece.panels.map(p => [p.id, p])), me = `${name} ${piece.id}`;
    for (const [i, t] of piece.tabs.entries()) {
      if (!t.under) continue;   // glued to another piece: checked with the bases
      const p = by[t.under[0]], side = t.under[1], q = by[t.panel], foot = [t.poly[0], t.poly[3]].map(a => place(f.panels[t.panel], a)), y0 = Math.max(p.from[side === 'right' ? p.cols - 1 : 0], q.from[q.cols - 1] * (t.dir === 'right')), y1 = Math.min(p.to[side === 'right' ? p.cols - 1 : 0], t.dir === 'right' && q.id === 'B' && p.id === 'R' ? q.to[q.cols - 1] : p.rows);
      const edge = { up: [[p.x, p.y], [p.x + p.w, p.y]], down: [[p.x, p.y + p.h], [p.x + p.w, p.y + p.h]], left: [[p.x, p.y + y0 * p.ch], [p.x, p.y + y1 * p.ch]], right: [[p.x + p.w, p.y + y0 * p.ch], [p.x + p.w, p.y + y1 * p.ch]] }[side].map(a => place(f.panels[p.id], a));
      ok(near(foot[0], edge[0]) && near(foot[1], edge[1]) || near(foot[0], edge[1]) && near(foot[1], edge[0]), 'edges that are glued together meet, and are equally long', `${me} ${t.panel} ${t.dir}`);
      // folded, the whole tab lies flat behind the paper of the side it is glued to
      const F = f.panels[p.id], T = f.tabs[i]; for (const a of t.poly.slice(1, 3)) { const v = sub(place(T, a), F.o), x = dot(v, F.X), y = dot(v, F.Y); ok(Math.abs(dot(v, F.N)) < .001 && isPaper(p, x, y), 'tabs end up hidden behind their side', `${me} ${t.panel} ${t.dir}`); }
    }
    // closed boxes: every side of every panel meets another one
    if (!/shell|plate|stand|step|wall|hold/.test(piece.id)) {
      const E = piece.panels.flatMap(p => [[0, 0, 1, 0], [1, 0, 1, 1], [1, 1, 0, 1], [0, 1, 0, 0]].map(([a, b, c, d]) => [[a, b], [c, d]].map(([s, t]) => place(f.panels[p.id], [p.x + s * p.w, p.y + t * p.h])))); let pairs = 0; E.forEach((e, i) => E.forEach((o, j) => { if (j > i && (near(e[0], o[1]) && near(e[1], o[0]) || near(e[0], o[0]) && near(e[1], o[1]))) pairs++; }));
      ok(pairs === 12 && piece.folds.filter(q => !q.tab).length === 5 && piece.tabs.length === 7, 'a closed box has 12 edges: 5 folds and 7 glued', `${me} ${pairs}`);
      const c = piece.dims; for (const p of piece.panels) ok(dot(sub(place(f.panels[p.id], [p.x + p.w / 2, p.y + p.h / 2]), c.map(v => v / 2)), f.panels[p.id].N) > 0, 'the print is on the outside', me);
    }
  }
  // no two pieces of paper on top of each other: separating lines between all shapes on a page
  for (const pg of m.pages) {
    const S = pg.items.flatMap(({ piece, x, y }) => { const o = [x - piece.box.x, y - piece.box.y], mv = P => P.map(q => [q[0] + o[0], q[1] + o[1]]); return [...piece.panels.flatMap(p => { if (piece.kind === 'shield') { const { x, y, w, h } = piece.box; return [[[x, y], [x + w, y], [x + w, y + h], [x, y + h]]]; } if (piece.id === 'stand' && p.cut) return [p.cut]; const r = []; let s = 0; for (let c = 1; c <= p.cols; c++) if (c === p.cols || p.from[c] !== p.from[s] || p.to[c] !== p.to[s]) { const [a, b, u, v] = [p.x + s * p.cw, p.y + p.from[s] * p.ch, p.x + c * p.cw, p.y + p.to[s] * p.ch]; r.push([[a, b], [u, b], [u, v], [a, v]]); s = c; } return r; }), ...piece.tabs.map(t => t.poly)].map(mv).map(P => ({ P, piece })); });
    const apart = (A, B) => [A, B].some(P => P.some((a, i) => { const b = P[(i + 1) % P.length], n = [b[1] - a[1], a[0] - b[0]], l = Math.hypot(...n); if (l < 1e-9) return false; const s = Q => Q.map(q => (q[0] * n[0] + q[1] * n[1]) / l), [p, q] = [s(A), s(B)]; return Math.max(...p) <= Math.min(...q) + 1e-6 || Math.max(...q) <= Math.min(...p) + 1e-6; }));
    for (let i = 0; i < S.length; i++) for (let j = i + 1; j < S.length; j++) ok(apart(S[i].P, S[j].P), 'no tab or side lies on another one', `${name} ${S[i].piece.id} ${S[j].piece.id}`);
    for (const { P, piece } of S) for (const [x, y] of P) ok(x > MARGIN - .01 && y > MARGIN - .01 && x < m.size[0] - MARGIN + .01 && y < m.size[1] - MARGIN + .01, 'every corner is inside the margins', `${name} ${piece.id}`);
  }
}
async function pictures(bytes, id, dpi = DPI) {
  const f = path.join(tmp, id + '.pdf'); fs.writeFileSync(f, bytes); await run('pdftoppm', ['-r', dpi, f, path.join(tmp, id)]); const out = [];
  for (const g of fs.readdirSync(tmp).filter(n => n.startsWith(id + '-') && n.endsWith('.ppm')).sort()) { const b = fs.readFileSync(path.join(tmp, g)), [, w, h] = /^P6\s(\d+)\s(\d+)\s255\s/.exec(b.toString('latin1', 0, 40)), d = b.subarray(b.length - w * h * 3); out.push({ w: +w, h: +h, at: (x, y) => { const i = (Math.floor(y * dpi / 25.4) * w + Math.floor(x * dpi / 25.4)) * 3; return [d[i], d[i + 1], d[i + 2]]; }, d }); fs.unlinkSync(path.join(tmp, g)); }
  return out;
}
async function colours(name, input, options) {
  const m = plan({ ...input, ...options }), id = name.replace(/\W+/g, '_'), made = await papercraft({ ...input, ...options }), pics = await pictures(made.pdf, id), { px, size, k, slim } = readSkin(input);
  ok(pics.length === m.pages.length && !Buffer.from(made.pdf).includes('/Image'), 'the PDF opens, has every page, and holds shapes only, no picture that could blur', name);
  for (const g of pics) { ok(Math.abs(g.w / DPI * 25.4 - m.size[0]) < .2 && Math.abs(g.h / DPI * 25.4 - m.size[1]) < .2, 'pages have the paper\'s true size', name);
    let l = 1e9, r = 0, t = 1e9, b = 0; for (let y = 0; y < g.h; y++) for (let x = 0; x < g.w; x++) { const i = (y * g.w + x) * 3; if (g.d[i] < 250 || g.d[i + 1] < 250 || g.d[i + 2] < 250) { if (x < l) l = x; if (x > r) r = x; if (y < t) t = y; b = y; } } const mm = 25.4 / DPI; ok(l * mm > MARGIN - .3 && t * mm > MARGIN - .3 && (g.w - r) * mm > MARGIN - .4 && (g.h - b) * mm > MARGIN - .4, 'no ink at all in the margins', `${name} ${[l, t, g.w - r, g.h - b].map(v => (v * mm).toFixed(1))}`); }
  const where = {}; m.pages.forEach((p, n) => p.items.forEach(i => { where[i.piece.id] = { ...i, n }; }));
  // the colour of the paper round a point: the middle one of nine, so a number or a line drawn there doesn't count
  const read = (id, x, y, s, want) => { const { piece, x: a, y: b, n } = where[id], g = []; for (const i of [-1, 0, 1]) for (const j of [-1, 0, 1]) g.push(pics[n].at(x - piece.box.x + a + i * s * .3, y - piece.box.y + b + j * s * .3));
    // right under one of the glue numbers: enough when the colour shows beside the number
    if (want && piece.marks.some(m => { const p = piece.panels.find(q => q.id === m.panel); return m.n && Math.abs(p.x + m.x - x) < m.size && Math.abs(p.y + m.y - y) < m.size || m.rect && Math.min(Math.abs(p.x + m.rect[0] - x), Math.abs(p.x + m.rect[0] + m.rect[2] - x), Math.abs(p.y + m.rect[1] - y), Math.abs(p.y + m.rect[1] + m.rect[3] - y)) < s || m.poly && m.poly.some((a, i) => { const b = m.poly[(i + 1) % m.poly.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]), X = x - p.x - a[0], Y = y - p.y - a[1], t = Math.max(0, Math.min(1, (X * (b[0] - a[0]) + Y * (b[1] - a[1])) / l / l)); return q0(X - t * (b[0] - a[0]), Y - t * (b[1] - a[1])) < s; }); })) { const v = g.find(v => same(v, want)); if (v) return v; }
    return [0, 1, 2].map(c => g.map(v => v[c]).sort((p, q) => p - q)[4]); };
  const pixel = (x, y) => px.subarray((y * size + x) * 4, (y * size + x) * 4 + 4), over = (a, b) => [0, 1, 2].map(c => b[c] * b[3] / 255 + a[c] * (1 - b[3] / 255)), same = (a, b) => Math.max(...a.map((v, i) => Math.abs(v - b[i]))) <= 3;
  const { u } = SCALE[options.scale || 'big'];
  for (const [part, [w, h, d, iu, iv, ou, ov]] of Object.entries(BOX(slim))) {
    const piece = where[part].piece, f = fold(piece);
    for (const [s, [a, b, sw, sh, o, X, Y]] of Object.entries(RULE(w, h, d))) for (let y = 0; y < sh * k; y++) for (let x = 0; x < sw * k; x++) {
      const at = o.map((v, i) => (v + X[i] * (x + .5) / k + Y[i] * (y + .5) / k) * u), q = unfold(piece, f, at), want = over(pixel((iu + a) * k + x, (iv + b) * k + y), pixel((ou + a) * k + x, (ov + b) * k + y));
      ok(q && same(read(part, q.x, q.y, u / k, want), want), 'every pixel of the skin is printed where the game shows it', `${name} ${part} ${s} ${x},${y} ${q && read(part, q.x, q.y, u / k)} for ${want.map(Math.round)}`);
    }
  }
  const sh = where.shell?.piece; if (sh) {   // the raised piece: the outer layer of the head at the same height, spread over a slightly wider box; where the outer layer is see-through, the head's own picture
    const f = fold(sh), wx = (8 + sh.off.R + sh.off.L) / 8, wz = (8 + 2 * sh.off.Z) / 8, by = [wx, 1, wz], K = Math.max(2, k); let solid = 0, caught = 0;
    for (const [s, [a, b, , , o, X, Y]] of Object.entries(RULE(8, 8, 8))) { if (s === 'D') continue;
      for (let y = 0; y < 8 * K; y++) for (let x = 0; x < 8 * K; x++) { const A = (x + .5) / K, C = (y + .5) / K, at = o.map((v, i) => (v + X[i] * A + Y[i] * C) * by[i] * u), q = unfold(sh, f, at), i = Math.floor(x * k / K), j = Math.floor(y * k / K), top = pixel((32 + a) * k + i, b * k + j), want = over(pixel(a * k + i, b * k + j), top);
        if (top[3] > 127) { solid++; caught += !!q; } if (q && (sh.kind === 'cap' || y < q.p.to[Math.floor((q.x - q.p.x) / q.p.cw)] - K / 2)) ok(same(read('shell', q.x, q.y, u / K), want), 'every pixel on the raised piece is the right one', `${name} ${s} ${x},${y}`); } }
    made.share = caught / solid;
  }
  // the little pictures never touch a piece
  const only = await Promise.all(m.pages.map(async (p, n) => { const g = new Page(...m.size); p.notes(g); return pictures(await pdf([g], 'x'), `${id}n${n}`, 100); }));
  only.forEach(([g], n) => { const all = m.pages[n].items.map(({ piece, x, y }) => [x, y, x + piece.box.w, y + piece.box.h, piece, x - piece.box.x, y - piece.box.y]); let hit = 0; for (let y = 0; y < g.h; y++) for (let x = 0; x < g.w; x++) if (g.d[(y * g.w + x) * 3] < 240) { const [X, Y] = [x * .254, y * .254]; for (const [a, b, c, d, piece, ox, oy] of all) if (X > a - 1 && X < c + 1 && Y > b - 1 && Y < d + 1 && [-1, 0, 1].some(i => [-1, 0, 1].some(j => piece.panels.some(p => isPaper(p, X - ox + i, Y - oy + j)) || piece.tabs.some(t => inside(t.poly, [X - ox + i, Y - oy + j]))))) hit++; } ok(!hit, 'the little pictures stay clear of the pieces', `${name} page ${n + 1}`); });
  return made;
}
// ---- arm poses. Each one is put together in space from its own sheet
function posed(name, input, pose, o = {}) {
  const m = plan({ ...input, ...o, pose }), P = Object.fromEntries(m.pieces.map(p => [p.id, p])), T = stand(m.pieces, m.pose), F = Object.fromEntries(m.pieces.map(p => [p.id, fold(p)])), u = m.u, me = `${name} ${JSON.stringify(pose)}`, world = (id, panel, [x, y]) => { const p = P[id].panels.find(q => q.id === panel); return move(T[id], place(F[id].panels[panel], [p.x + x, p.y + y])); };
  // a point in space, seen from inside a box: how deep it is under the nearest side, in mm
  const deep = (id, w) => { const d = w.map((v, i) => v - T[id].at[i]), q = [0, 1, 2].map(i => T[id].turn[0][i] * d[0] + T[id].turn[1][i] * d[1] + T[id].turn[2][i] * d[2]); return Math.min(...q.map((v, i) => Math.min(v, P[id].dims[i] - v))); };
  const grid = (id, n = 9) => { const [a, b, c] = P[id].dims, L = []; for (let i = 0; i <= n; i++) for (let j = 0; j <= 2 * n; j++) for (let k = 0; k <= n; k++) if (!(i % n && j % (2 * n) && k % n)) L.push(move(T[id], [a * i / n, b * j / (2 * n), c * k / n])); return L; };
  const res = { gap: 9e9 };
  for (const [s, num] of [['R', 2], ['L', 3]]) {
    const id = 'arm' + s, other = m.pose[s] === 'out' ? 'T' : s === 'R' ? 'L' : 'R', mark = (piece, panel, what) => P[piece].marks.filter(q => q.panel === panel && (what === 'n' ? q.n === num : q.poly))[0], a = mark('body', s, 'n'), b = mark(id, other, 'n');
    ok(a && b && near(world('body', s, [a.x, a.y]), world(id, other, [b.x, b.y]), .01), 'the two numbers of an arm lie on each other', me);
    // the lower end of both numbers points the same way: down
    const down = (piece, panel, q) => sub(world(piece, panel, [q.x - Math.sin(q.turn), q.y + Math.cos(q.turn)]), world(piece, panel, [q.x, q.y])); ok(near(down('body', s, a), [0, 1, 0]) && near(down(id, other, b), [0, 1, 0]), 'and both are the same way up', me);
    const pa = mark('body', s, 'p'), pb = mark(id, other, 'p'); if (pa && pb) ok(pa.poly.every((q, i) => near(world('body', s, q), world(id, other, pb.poly[i]), .01)), 'the outlines on both sides are the same shape in the same place', me);
    // drawn lines and numbers are hidden under the other part: inside its side, half a mm from the edge
    const under = (w, id2) => { const o = id2 === 'body' ? .3 : .3, n = w.map((v, i) => v + (i ? 0 : (id2 === 'body' ? (s === 'R' ? 1 : -1) : (s === 'R' ? -1 : 1)) * 1)); return deep(id2, n) > o; };
    if (pa) for (const q of pa.poly) ok(under(world('body', s, q), id), 'no mark can be seen on the finished figure', me + ' body'); if (pb) for (const q of pb.poly) ok(under(world(id, other, q), 'body'), 'no mark can be seen on the finished figure', me + ' arm');
    for (const c of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const w = world('body', s, [a.x + c[0] * a.size * .4, a.y + c[1] * a.size * .55]); ok(under(w, id) && under(w, 'body'), 'no mark can be seen on the finished figure', me + ' number'); }
    // glued area, counted in small squares
    let n = 0; const N = 48; for (let i = 0; i < N; i++) for (let j = 0; j < 3 * N; j++) { const w = world('body', s, [(i + .5) / N * 4 * u, (j + .5) / N * 4 * u]); if (deep(id, w.map((v, k) => k ? v : v + (s === 'R' ? -1 : 1))) > 0) n++; } res[s] = n * (4 * u / N) ** 2; ok(res[s] >= (P[id].dims[0] < 4 * u && m.pose[s] === 'out' ? 290 : 350) * (u / 5) ** 2, 'enough glued area on every arm', `${me} ${s} ${res[s].toFixed(0)} mm2`);
    // nothing inside anything else
    for (const q of ['head', 'legR', 'legL', 'body', ...(P.stand ? ['stand'] : [])]) { const d = Math.max(...grid(id).map(w => deep(q, w)), ...grid(q).map(w => deep(id, w))); ok(d < .01, 'no part cuts into another one', `${me} ${id} ${q} ${d.toFixed(2)}`); }
    if (P.shell) { let d = -9; for (const p of P.shell.panels) for (let c = 0; c < p.cols; c++) for (let r = p.from[c]; r < p.to[c]; r++) for (const [x, y] of [[c, r], [c + 1, r], [c, r + 1], [c + 1, r + 1]]) d = Math.max(d, deep(id, world('shell', p.id, [x * p.cw, y * p.ch]))); ok(d < .5, 'an arm presses the raised hair by less than half a mm', `${me} ${id} ${d.toFixed(2)}`); res.press = Math.max(res.press ?? -9, d); }
  }
  // the centre of weight: every panel and tab weighs what its paper measures. How far the figure can lean before it falls, on its own feet and with the stand
  const weigh = L => { let M = 0; const c = [0, 0, 0]; for (const id of L) for (const p of [...P[id].panels.map(q => { if (q.cut) { let a = 0, x = 0, y = 0; q.cut.forEach((c, i) => { const d = q.cut[(i + 1) % q.cut.length], k = c[0] * d[1] - d[0] * c[1]; a += k; x += (c[0] + d[0]) * k; y += (c[1] + d[1]) * k; }); return [Math.abs(a) / 2, place(F[id].panels[q.id], [q.x + x / 3 / a, q.y + y / 3 / a])]; } let a = 0, x = 0, y = 0; for (let i = 0; i < q.cols; i++) { const h = q.to[i] - q.from[i]; a += h; x += h * (i + .5); y += h * (q.from[i] + q.to[i]) / 2; } return [a * q.cw * q.ch, place(F[id].panels[q.id], [q.x + x / a * q.cw, q.y + y / a * q.ch])]; }), ...P[id].tabs.map((t, i) => [Math.abs(t.poly.reduce((s, a, j) => { const b = t.poly[(j + 1) % 4]; return s + a[0] * b[1] - b[0] * a[1]; }, 0)) / 2, place(F[id].tabs[i], [0, 1].map(k => t.poly.reduce((s, a) => s + a[k], 0) / 4))])]) { M += p[0]; move(T[id], p[1]).forEach((v, i) => { c[i] += v * p[0]; }); } return c.map(v => v / M); };
  const lean = (c, floor, x, z) => Math.atan2(Math.min(x - Math.abs(c[0]), z - Math.abs(c[2])), floor - c[1]) * 180 / Math.PI, all = m.pieces.map(p => p.id), ground = ['stand', 'step', 'wallF', 'wallB'], foot = P.step || P.stand; res.alone = lean(weigh(all.filter(i => !ground.includes(i))), 0, 4 * u, 2 * u); ok(Math.abs(res.alone - m.steady) < .2, 'the generator knows itself how steady it is', `${me} ${res.alone} ${m.steady}`); if (P.stand) { const c = weigh(all), mid = T[foot.id].at.map((v, i) => v + foot.dims[i] / 2); res.stand = lean([c[0] - mid[0], c[1], c[2] - mid[2]], height(m.pieces), foot.dims[0] / 2, foot.dims[2] / 2); ok(res.stand > 10, 'on the stand it stays up, even when it leans by 10 degrees', `${me} ${res.stand.toFixed(1)}`); } ok(o.hold || res.alone > 2, 'it also stands without the stand', `${me} ${res.alone.toFixed(1)}`);
  return res;
}
const q0 = Math.hypot, inside = (P, [x, y]) => { let c = false; P.forEach((a, i) => { const b = P[(i + 1) % P.length]; if ((a[1] > y) !== (b[1] > y) && x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0]) c = !c; }); return c; };

// ---- skins to try. A made up one has another colour on every pixel, so a side that is turned, mirrored or swapped can't pass
function every(size, slim, hat) {
  const px = new Uint8ClampedArray(size * size * 4), k = size / 64; for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) px.set([(x * 255 / size) | 0, (y * 255 / size) | 0, ((x * 7 + y * 13) % 32) * 8, 255], (y * size + x) * 4);
  const clear = (x, y, w, h) => { for (let j = y * k; j < (y + h) * k; j++) px.fill(0, (j * size + x * k) * 4, (j * size + (x + w) * k) * 4); };
  if (slim) for (const [x, y, w, h] of [[50, 16, 2, 4], [54, 20, 2, 12], [42, 48, 2, 4], [46, 52, 2, 12]]) clear(x, y, w, h);
  for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) { const outer = y >= 32 && y < 48 || y >= 48 && (x < 16 || x >= 48); if (outer && (x * 5 + y * 3) % 7 < 3) clear(x, y, 1, 1); }
  if (hat === 'ring') { clear(40, 0, 8, 8); clear(48, 0, 8, 8); clear(32, 12, 32, 4); for (let x = 32; x < 64; x += 4) clear(x, 8, 2, 1); } if (hat === 'cap') clear(41, 11, 6, 5); if (hat === 'none') clear(32, 0, 32, 16);
  return { pixels: px, width: size, height: size };
}
// ---- what the hands hold, and the bases (check-held.mjs)
export { ok, bad, count, geometry, posed, pictures, tmp, near, dot, sub, len, inside };
if (process.argv[1] === new URL(import.meta.url).pathname) {
const dir = new URL('../samples/', import.meta.url).pathname, load = f => readPng(fs.readFileSync(f)), jobs = [], share = [];
for (const f of fs.readdirSync(dir).filter(n => n.endsWith('.png')).sort()) for (const paper of ['letter', 'a4']) for (const scale of ['big', 'small']) jobs.push([`${path.basename(f, '.png')} ${paper} ${scale}`, load(dir + f), { paper, scale }]);
for (const [i, pose] of Object.keys(POSES).entries()) jobs.push([`${pose} in the PDF`, load(dir + fs.readdirSync(dir).filter(n => n.endsWith('.png')).sort()[i % 3]), { paper: i % 2 ? 'a4' : 'letter', pose }]);
for (const size of [64, 128]) for (const slim of [false, true]) for (const hat of ['cap', 'ring', 'none']) jobs.push([`every pixel different ${size} ${slim ? 'thin' : 'classic'} ${hat}`, every(size, slim, hat), { paper: size === 64 ? 'letter' : 'a4', scale: slim ? 'small' : 'big', want: hat, thin: slim }]);
const more = process.argv[2] ? fs.readdirSync(process.argv[2]).filter(n => n.endsWith('.png')).map(f => [f, load(path.join(process.argv[2], f)), {}]) : [];
for (const [name, input, o] of [...jobs, ...more]) for (const paper of ['letter', 'a4']) for (const scale of ['big', 'small']) geometry(`${name} ${paper} ${scale}`, plan({ ...input, ...o, paper, scale }));
const queue = [...jobs, ...more]; await Promise.all(Array.from({ length: 4 }, async () => { while (queue.length) { const [name, input, o] = queue.shift(), r = await colours(name, input, o); if (r.share) share.push([r.share, name]); if (o.want) ok((r.raised || 'none') === o.want && r.slim === o.thin, 'thin arms and the kind of raised piece are told apart', `${name}: ${r.raised} ${r.slim}`); } }));
{ const table = {}, skins = [...jobs.filter(j => /letter big$/.test(j[0])), ...jobs.filter(j => /every pixel/.test(j[0]) && j[2].want !== 'none'), ...more.filter((_, i) => i % 6 === 0)]; for (const [name, input, o] of skins) for (const pose of Object.keys(POSES)) { const r = posed(name, input, pose, { scale: o.scale }), t = table[pose] ||= { alone: 99, stand: 99, glue: 1e9 }; geometry(`${name} ${pose}`, plan({ ...input, ...o, pose })); t.alone = Math.min(t.alone, r.alone); t.stand = Math.min(t.stand, r.stand); if (o.scale !== 'small') t.glue = Math.min(t.glue, r.R, r.L); }
  for (const [name, input] of skins.slice(0, 3)) for (let a = -90; a <= 180; a += 9) posed(name, input, { R: a, L: 90 - a });
  console.log('\nPoses: how far it can lean before it falls, on its feet and on the stand, and the smallest glued side of an arm'); for (const [p, t] of Object.entries(table)) console.log(`  ${p.padEnd(8)} ${t.alone.toFixed(1).padStart(5)}°  ${t.stand.toFixed(1).padStart(5)}°  ${t.glue.toFixed(0)} mm²`); console.log(); }
// ---- skins that others made: the old layout, bigger files, broken ones
{ const e = every(64, false, 'cap'), old = { pixels: e.pixels.slice(0, 64 * 32 * 4), width: 64, height: 32 }, s = readSkin(old), at = (x, y) => [...s.px.subarray((y * 64 + x) * 4, (y * 64 + x) * 4 + 3)].join();
  // left limb = right limb in a mirror, by the game's rule: the same height and depth, the other way across
  for (const [r, l] of [['armR', 'armL'], ['legR', 'legL']]) { const [w, h, d, ru, rv] = BOX(false)[r], [, , , lu, lv] = BOX(false)[l], all = (U, V, flip) => { const o = new Map(); for (const [a, b, sw, sh, c, X, Y] of Object.values(RULE(w, h, d))) for (let y = 0; y < sh; y++) for (let x = 0; x < sw; x++) { const q = c.map((v, i) => v + X[i] * (x + .5) + Y[i] * (y + .5)); if (flip) q[0] = w - q[0]; o.set(q.join(), at(U + a + x, V + b + y)); } return o; }, A = all(ru, rv, true), B = all(lu, lv, false); ok(A.size === B.size && [...A].every(([q, c]) => B.get(q) === c), 'the old 64 x 32 layout: left limbs are the right ones in a mirror', l); }
  ok(!s.slim && (await papercraft(old)).pages === 3, 'the old 64 x 32 layout makes a sheet');
  const a = plan(every(128, true, 'cap')), base = every(128, true, 'cap'); for (const n of [2, 4, 8]) { const W = 128 * n, px = new Uint8ClampedArray(W * W * 4), from = new Uint32Array(base.pixels.buffer), to = new Uint32Array(px.buffer); for (let y = 0; y < W; y++) for (let x = 0; x < W; x++) to[y * W + x] = from[Math.floor(y / n) * 128 + Math.floor(x / n)]; const b = plan({ pixels: px, width: W }); ok(b.skin.slim && b.pieces.every((p, i) => p.cuts.length === a.pieces[i].cuts.length && p.panels.every((q, j) => { const r = a.pieces[i].panels[j], m = q.cols / r.cols; return Math.abs(q.w - r.w) < 1e-6 && q.cells.every((c, z) => c.join() === r.cells[Math.floor(Math.floor(z / q.cols) / m) * r.cols + Math.floor(z % q.cols / m)].join()); })), 'bigger skins give the same sheet', W); }
  const no = async (code, i) => { let got = 'nothing'; try { await papercraft(i); } catch (e) { got = e.code; } ok(got === code, 'files that are no skin are refused', `${code}: ${got}`); };
  await no('size', { pixels: new Uint8Array(100 * 100 * 4), width: 100, height: 100 }); await no('size', { pixels: new Uint8Array(4), width: 1, height: 1 }); await no('size', { pixels: null, width: 128, height: 32 }); await no('pixels', { pixels: new Uint8Array(50), width: 64, height: 64 }); await no('pixels', { width: 64, height: 64 }); await no('empty', { pixels: new Uint8Array(64 * 64 * 4), width: 64, height: 64 }); }
fs.rmSync(tmp, { recursive: true }); for (const [w, n] of Object.entries(count)) console.log(String(n).padStart(8), w);
share.sort((a, b) => a[0] - b[0]); if (share.length) console.log(`\nHow much of the outer layer of the head the raised piece holds: ${share.map(s => Math.round(s[0] * 100)).join(' ')} %`);
if (bad.length) { console.log(`\n${bad.length} WRONG`); for (const b of bad.slice(0, 20)) console.log(' -', b); process.exit(1); } console.log('\nAll right.');

}
