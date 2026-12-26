// Pieces on paper: where each one goes, and how it is drawn.
import { Page } from './pdf.js';

export const PAPER = { letter: [215.9, 279.4], a4: [210, 297] };
export const MARGIN = 12.7;   // half an inch, on every side: more than any home printer needs
const INK = [58, 60, 66], SOFT = [150, 153, 160], TAB = [243, 243, 244], HATCH = [205, 206, 210], WHITE = [255, 255, 255];
const lum = c => (.2126 * c[0] + .7152 * c[1] + .0722 * c[2]) / 255, mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const seen = (c = WHITE) => lum(c ||= WHITE) > .42 ? mix(c, [0, 0, 0], .45) : mix(c, WHITE, .42);   // a line that shows on this colour and still belongs to it
const paper = (p, c, r) => c >= 0 && c < p.cols && r >= p.from[c] && r < p.to[c];

// a place on a piece (mm, in the piece) to its place on the page. An item is { piece, x, y, turn }: its box has its top left corner at x, y. turn: it lies there a quarter turn to the right
export const onPage = ({ piece: { box }, x, y, turn }) => turn ? ([a, b]) => [x + box.y + box.h - b, y + a - box.x] : ([a, b]) => [a - box.x + x, b - box.y + y];
// a page to draw on as if it lay a quarter turn round. at: from its places to those on the page
class Turned {
  constructor(pg, at) { this.p = pg; this.at = at; }
  fill(c) { this.p.fill(c); return this; } pen(...a) { this.p.pen(...a); return this; }
  rect(x, y, w, h) { const [a, b] = this.at([x, y + h]); this.p.rect(a, b, h, w); return this; }
  path(P, ...a) { this.p.path(P.map(this.at), ...a); return this; } line(a, b) { this.p.line(this.at(a), this.at(b)); return this; }
  clip(P, f) { this.p.clip(P.map(this.at), f); return this; } text(t, x, y, size, turn = 0) { this.p.text(t, ...this.at([x, y]), size, turn + Math.PI / 2); return this; }
}
export const lay = (pg, i) => i.turn ? draw(new Turned(pg, onPage(i)), i.piece, i.piece.box.x, i.piece.box.y) : draw(pg, i.piece, i.x, i.y);
// one piece with its box at x, y on the page
export function draw(pg, piece, x, y) {
  const ox = x - piece.box.x, oy = y - piece.box.y, at = ([a, b]) => [a + ox, b + oy], by = Object.fromEntries(piece.panels.map(p => [p.id, p]));
  const color = ([a, b]) => { for (const p of piece.panels) { const c = Math.floor((a - p.x) / p.cw), r = Math.floor((b - p.y) / p.ch); if (paper(p, c, r)) return p.cells[r * p.cols + c]; } return null; };
  // glue tabs: striped, with a little of the picture running on to them, so a seam that isn't quite shut shows colour and no white
  for (const t of piece.tabs) {
    const P = t.poly.map(at), p = by[t.panel], x0 = Math.min(...P.map(q => q[0])), x1 = Math.max(...P.map(q => q[0])), y0 = Math.min(...P.map(q => q[1])), y1 = Math.max(...P.map(q => q[1]));
    pg.fill(TAB).path(P).clip(P, () => {
      pg.pen(HATCH, .25); for (let q = x0 - (y1 - y0); q < x1; q += 1.8) pg.line([q, y1], [q + y1 - y0, y0]);
      const B = .9, across = t.dir === 'up' || t.dir === 'down', n = across ? p.cols : p.rows, edge = { up: 0, left: 0, down: p.rows - 1, right: p.cols - 1 }[t.dir];
      for (let i = 0; i < n; i++) { const [c, r] = across ? [i, edge] : [edge, i]; if (!paper(p, c, r)) continue; pg.fill(p.cells[r * p.cols + c]);
        const X = p.x + ox, Y = p.y + oy; if (across) pg.rect(X + i * p.cw, t.dir === 'up' ? Y - B : Y + p.h - .2, p.cw + .05, B + .2); else pg.rect(t.dir === 'left' ? X - B : X + p.w - .2, Y + i * p.ch, B + .2, p.ch + .05); }
    });
  }
  // the picture: runs of one colour. Each reaches a hair under the next, so no screen shows white lines between them
  const O = .15;
  for (const p of piece.panels) {
    const X = p.x + ox, Y = p.y + oy, key = (c, r) => paper(p, c, r) ? p.cells[r * p.cols + c]?.join() || '' : '';
    for (let r = 0; r < p.rows; r++) for (let c = 0; c < p.cols;) { const k = key(c, r); if (!k) { c++; continue; } let e = c + 1, low = paper(p, c, r + 1); while (e < p.cols && key(e, r) === k) { if (!paper(p, e, r + 1)) low = false; e++; } pg.fill(p.cells[r * p.cols + c]).rect(X + c * p.cw, Y + r * p.ch, (e - c) * p.cw + (paper(p, e, r) ? O : 0), p.ch + (low ? O : 0)); c = e; }
  }
  for (const a of piece.art || []) { const p = by[a.panel]; pg.fill(a.color).path(a.poly.map(([a, b]) => at([p.x + a, p.y + b]))); }
  // folds: short dashes, darker or lighter than what they lie on
  for (const f of piece.folds) {
    const n = Math.hypot(f.b[0] - f.a[0], f.b[1] - f.a[1]), d = [(f.b[0] - f.a[0]) / n, (f.b[1] - f.a[1]) / n], step = n / Math.max(1, Math.round(n / 2.6));
    for (let s = step * .25; s < n; s += step) { const m = [f.a[0] + d[0] * (s + step * .25), f.a[1] + d[1] * (s + step * .25)], two = [color([m[0] - d[1] * .3, m[1] + d[0] * .3]), color([m[0] + d[1] * .3, m[1] - d[0] * .3])].filter(Boolean), c = two.length === 2 ? mix(two[0], two[1], .5) : two[0];
      pg.pen(seen(c), .25, 0).line(at([f.a[0] + d[0] * s, f.a[1] + d[1] * s]), at([f.a[0] + d[0] * (s + step * .5), f.a[1] + d[1] * (s + step * .5)])); }
  }
  // where something is glued on: an outline, and the number that has a twin on the other piece. All of it is hidden afterwards
  for (const m of piece.marks) {
    const p = by[m.panel], X = p.x, Y = p.y;
    const line = (a, b) => { for (const [i, lo, hi] of [[0, X, X + p.w], [1, Y, Y + p.h]]) if (Math.abs(a[i] - b[i]) < .01 && (a[i] < lo + .01 || a[i] > hi - .01)) return;   // the side of the panel itself: there is a fold already
      const n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / Math.min(p.cw, 5))); for (let i = 0; i < n; i++) { const q = j => mix(a, b, j / n), h = q(i + .5); pg.pen(seen(color([h[0] + .01, h[1] + .01])), .2, 0).line(at(q(i)), at(q(i + 1))); } };
    if (m.rect) { const [a, b, w, h] = m.rect, Q = [[X + a, Y + b], [X + a + w, Y + b], [X + a + w, Y + b + h], [X + a, Y + b + h]]; Q.forEach((q, i) => line(q, Q[(i + 1) % 4])); }
    if (m.poly) m.poly.forEach((q, i) => { const e = m.poly[(i + 1) % m.poly.length]; line([X + q[0], Y + q[1]], [X + e[0], Y + e[1]]); });
    if (m.n) { const c = [X + m.x, Y + m.y]; pg.fill(seen(color([c[0] + .01, c[1] + .01]))).text(String(m.n), ...at(c), m.size, m.turn); }
  }
  pg.pen(INK, .25); for (const c of piece.cuts) pg.line(at(c.a), at(c.b)); for (const t of piece.trim || []) { const p = by[t.panel], P = t.poly.map(([a, b]) => at([p.x + a, p.y + b])); pg.pen(WHITE, .6).path(P, 'S').pen(INK, .25).path(P, 'S'); }   // with a little white beside it, so it shows on a dark picture too
}

// ---- small pictures instead of words, all in one ink
function block(pg, x, y, w, h, d, open) {   // a box seen from the front, a little from the right and above
  const s = d * .4; pg.pen(INK, .3).fill(WHITE); pg.path([[x, y], [x + s, y - s], [x + w + s, y - s], [x + w + s, y + h - s], [x + w, y + h], [x, y + h]], 'B');
  pg.line([x, y], [x + w, y]).line([x + w, y], [x + w, y + h]).line([x + w, y], [x + w + s, y - s]); if (open) pg.line([x + s, y - s], [x + s, y - .01]);
}
const num = (pg, n, x, y, r = 2.1) => pg.fill(INK).circle(x, y, r, 'f').fill(WHITE).text(String(n), x, y, r * 1.05);
function arrow(pg, x, y, l) { pg.pen(INK, .45).line([x, y], [x, y + l]).fill(INK).path([[x - 1.3, y + l - .4], [x + 1.3, y + l - .4], [x, y + l + 1.6]]); }
// the four cutouts and which number goes where
function together(pg, x, y, u, slim, pose) {
  const wide = s => pose[s] === 'out' ? 6 : slim ? 3 : 4, left = 5 + wide('R') - 1; if (!pg) return [(left + 1 + 8 + 5 + 1 + wide('L') + 1.8) * u, 42 * u];
  const a = slim ? 3 : 4, X = x + left * u, B = (bx, by, w, h, d) => block(pg, bx, by, w * u, h * u, d * u); y += 3.4 * u;
  const by = y + 13 * u, g = 5 * u;
  if (pose.R === 'out') B(X - g - 5 * u, by, 6, a, 4); else B(X - g - a * u + u, by, a, 12, 4); B(X + u, by, 8, 24, 4); if (pose.L === 'out') B(X + 9 * u + g, by, 6, a, 4); else B(X + 9 * u + g, by, a, 12, 4); B(X + u, y, 8, 8, 8);
  const r = Math.min(2.1, 1.7 * u); num(pg, 1, X + 5 * u, y + 10 * u, r); const h = s => by + (pose[s] === 'out' ? a / 2 : 6) * u; num(pg, 2, X - g / 2 + 1.7 * u, h('R'), r); num(pg, 3, X + 9 * u + g / 2 + .7 * u, h('L'), r);
}
// scissors and a line, a fold and a dashed line, glue and stripes. 24 x 27 mm
function key(pg, x, y) {
  if (!pg) return [24, 27];
  pg.pen(INK, .45).circle(x + 1.6, y + 1.5, 1.3).circle(x + 1.6, y + 5.5, 1.3).line([x + 2.7, y + 2.2], [x + 8.6, y + 5.4]).line([x + 2.7, y + 4.8], [x + 8.6, y + 1.6]); pg.pen(INK, .25).line([x + 11.5, y + 3.5], [x + 24, y + 3.5]);
  pg.pen(INK, .45).path([[x, y + 13], [x + 5, y + 11], [x + 8.6, y + 13]], 'S', false).path([[x, y + 13], [x, y + 16.4], [x + 5, y + 14.4], [x + 8.6, y + 16.4], [x + 8.6, y + 13]], 'S', false); pg.pen(INK, .45).line([x + 5, y + 11], [x + 5, y + 14.4]);
  pg.pen(SOFT, .3, 0); for (let i = 0; i < 5; i++) pg.line([x + 11.8 + i * 2.6, y + 13.6], [x + 13.1 + i * 2.6, y + 13.6]);
  pg.pen(INK, .45).path([[x + 4.3, y + 20.4], [x + 6, y + 23.2]], 'S', false).path([[x + 4.3, y + 20.4], [x + 2.6, y + 23.2]], 'S', false); pg.curve([x + 2.6, y + 23.2], [x + 1.4, y + 25.6, x + 3, y + 26.8, x + 4.3, y + 26.8], [x + 5.6, y + 26.8, x + 7.2, y + 25.6, x + 6, y + 23.2]);
  const T = [[x + 11.5, y + 26], [x + 13.3, y + 21.8], [x + 22.2, y + 21.8], [x + 24, y + 26]]; pg.fill(TAB).path(T).clip(T, () => { pg.pen(HATCH, .25); for (let q = 0; q < 18; q += 1.8) pg.line([x + 7.5 + q, y + 26], [x + 11.7 + q, y + 21.8]); }); pg.pen(INK, .25).path(T, 'S');
}
// the feet going on the ground, and the ground on its lower step or its wall
function standSteps(pg, x, y, u, low, wall) {
  const w = low ? 15 : 14, d = low ? 11 : 10, W = (w + d * .4 + .4) * u, more = low || wall ? 14 : 0; if (!pg) return [W, (31.2 + more) * u]; const cx = x + 7 * u;
  block(pg, cx - 3.8 * u, y + 4 * u, 8 * u, 12 * u, 4 * u); arrow(pg, cx + .2 * u, y + 17.2 * u, 2.4 * u);
  if (low) { block(pg, x + 1.5 * u, y + 28 * u, 11 * u, 3 * u, 7 * u); arrow(pg, x + 7 * u, y + 32.2 * u, 2 * u); block(pg, x, y + 43 * u, 15 * u, 2 * u, 11 * u); }
  else if (wall) { const e = (Y, h) => { const C = 2.5, k = .4, q = ([a, b]) => [x + (a + (10 - b) * k) * u, Y - (10 - b) * k * u], T = [[0, 7.5], [C, 10], [14 - C, 10], [14, 7.5], [14, C], [14 - C, 0], [C, 0], [0, C]].map(q); pg.pen(INK, .3).fill(WHITE); if (h) pg.path([T[0], T[1], T[2], T[3], T[4], ...[4, 3, 2, 1, 0].map(i => [T[i][0], T[i][1] + h])], 'B'); if (h !== 0 || !h) pg.path(T, h ? 'S' : 'B'); if (h) for (const i of [1, 2, 3]) pg.line(T[i], [T[i][0], T[i][1] + h]); }; e(y + 28 * u, 0); arrow(pg, x + 7 * u, y + 30 * u, 2 * u); e(y + 41 * u, 3 * u); }
  else block(pg, x, y + 28 * u, 14 * u, 3 * u, 10 * u);
}
const scissors = (pg, x, y) => pg.pen(INK, .45).circle(x + 1.6, y + 1.5, 1.3).circle(x + 1.6, y + 5.5, 1.3).line([x + 2.7, y + 2.2], [x + 8.6, y + 5.4]).line([x + 2.7, y + 4.8], [x + 8.6, y + 1.6]);
const glue = (pg, x, y) => { pg.pen(INK, .45).path([[x + 1.7, y], [x + 3.4, y + 2.8]], 'S', false).path([[x + 1.7, y], [x, y + 2.8]], 'S', false); pg.curve([x, y + 2.8], [x - 1.2, y + 5.2, x + .4, y + 6.4, x + 1.7, y + 6.4], [x + 3, y + 6.4, x + 4.6, y + 5.2, x + 3.4, y + 2.8]); };
/* What to do with a thing to hold, in its own shape. A tool: fold it in the middle, glue it back to back, cut it out through both. Then on to the hand with the same number */
function holdSteps(pg, x, y, piece) {
  const P = piece.trim[0].poly, xs = P.map(q => q[0]), ys = P.map(q => q[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), k = 20 / Math.max(y1 - y0, (x1 - x0)), w = (x1 - x0) * k, h = (y1 - y0) * k, tool = piece.kind === 'tool', far = !tool ? 0 : 2 * w + 20, all = far + w + 12 + 32; if (!pg) return [all, 27];
  const shape = (X, m) => P.map(([a, b]) => [X + (m ? x1 - a : a - x0) * k, y + 3 + (b - y0) * k]), draw1 = (X, m) => pg.pen(INK, .3).fill(WHITE).path(shape(X, m), 'B'); let X = x;
  if (tool) { draw1(X); draw1(X + w + 4, true); pg.pen(SOFT, .3, 0); for (let i = 0; i < 9; i++) pg.line([X + w + 2, y + 2 + i * 2.6], [X + w + 2, y + 3.3 + i * 2.6]); const a = X + w * 1.5 + 4, b = X + w / 2; pg.pen(INK, .45).curve([a, y + 1.6], [a - w * .3, y - 1.2, b + w * .3, y - 1.2, b, y + 1.6]); pg.fill(INK).path([[b - .4, y + 2.4], [b - .1, y + .2], [b + 1.9, y + 1.3]]); glue(pg, X + 2 * w + 8.5, y + 9); X += far; }
  scissors(pg, X, y + 9); draw1(X + 11); X += w + 13;
  pg.pen(INK, .45).line([X, y + 13], [X + 3.4, y + 13]).fill(INK).path([[X + 3, y + 11.7], [X + 3, y + 14.3], [X + 5, y + 13]]); const cx = X + 17, cy = y + 19, out = piece.hand === 'R' ? -1 : 1, c = Math.cos(piece.lean * Math.PI / 180), s = Math.sin(piece.lean * Math.PI / 180) * out, e = .62, [gx, gy] = piece.at0;
  block(pg, cx - 2 * 1.2, cy - 9.6 * 1.2, 4 * 1.2, 12 * 1.2, 4 * 1.2); pg.pen(INK, .3).fill(WHITE); const turned = P.map(([a, b]) => { const u = (a - gx) * (piece.flip ? -1 : 1) * k * e, v = (b - gy) * k * e; return [cx + u * c - v * s, cy + u * s + v * c]; }); pg.path(turned, 'B'); num(pg, piece.n, cx, cy, 1.9);
}

/* Puts boxes on pages: each one goes on the first page with room, as high and as far left as it fits. A little picture goes beside its own piece if it can.
   list: [{ id, w, h, near, turn }]. Gives a list for each page, with x and y, or null when one is too big or it takes more than `most` pages */
function pack(list, W, H, gap, most = 99) {
  const pages = [], on = {}; for (const b of list) { const w = b.w + gap, h = b.h + gap; let hit = null; const first = pages[on[b.near]]; for (const p of first ? [first, ...pages] : pages) { for (const f of p.free) if (f.w >= w - .001 && f.h >= h - .001 && (!hit || f.y < hit.y - .01 || Math.abs(f.y - hit.y) < .01 && f.x < hit.x)) hit = { x: f.x, y: f.y, p }; if (hit) break; } if (!hit) { const p = { free: [{ x: 0, y: 0, w: W + gap, h: H + gap }], items: [] }; if (w > W + gap + .01 || h > H + gap + .01 || pages.length === most) return null; pages.push(p); hit = { x: 0, y: 0, p }; }
    const { x, y, p } = hit; p.items.push({ ...b, x, y }); on[b.id] = pages.indexOf(p); p.free = p.free.flatMap(f => { if (x >= f.x + f.w || x + w <= f.x || y >= f.y + f.h || y + h <= f.y) return [f]; return [{ ...f, w: x - f.x }, { ...f, x: x + w, w: f.x + f.w - x - w }, { ...f, h: y - f.y }, { ...f, y: y + h, h: f.y + f.h - y - h }].filter(q => q.w > 1 && q.h > 1); }); p.free = p.free.filter((f, i) => !p.free.some((g, j) => j !== i && g.x <= f.x && g.y <= f.y && g.x + g.w >= f.x + f.w && g.y + g.h >= f.y + f.h && (j < i || g.w * g.h > f.w * f.h))); }
  return pages.map(p => p.items);
}
/* The fewest pages: tries the pieces in a few orders, upright and turned, and the little pictures in two sizes. It keeps the first way with the fewest pages, so pieces turn only when that saves one */
const KNOWN = new Map(), GAP = 4;
function fewest(pieces, notes, W, H) {
  const name = JSON.stringify([W, H, pieces, notes]); if (KNOWN.has(name)) return KNOWN.get(name);
  const least = Math.ceil([...pieces, ...notes[notes.length - 1]].reduce((n, p) => n + (p.w + GAP) * (p.h + GAP), 0) / (W + GAP) / (H + GAP) - 1e-6), can = pieces.map((p, i) => i).filter(i => pieces[i].id !== 'head' && pieces[i].id !== 'armL'), masks = Array.from({ length: 1 << can.length }, (_, m) => m).filter(m => bits(m) < 4).sort((a, b) => bits(a) - bits(b) || a - b);
  const orders = [L => L, L => L.slice().sort((a, b) => b.w * b.h - a.w * a.h), L => L.slice().sort((a, b) => b.h - a.h), L => L.slice().sort((a, b) => b.w - a.w)]; let best = null;
  search: for (const m of masks) { const turned = new Set(can.filter((_, i) => m >> i & 1).map(i => pieces[i].id)); if (turned.has('armR')) turned.add('armL'); const L = pieces.map(p => turned.has(p.id) ? { ...p, w: p.h, h: p.w, turn: true } : p);
    const most = () => best ? best.length - 1 : 99, ways = orders.map(o => o(L)).filter(l => !best || pack(l, W, H, GAP, most()));
    for (const pics of notes) for (const l of ways) { const got = pack([...l, ...pics], W, H, GAP, most()); if (got) { best = got; if (best.length <= least) break search; } } }
  if (!best) throw new Error('does not fit'); if (KNOWN.size > 400) KNOWN.clear(); const first = q => Math.min(...q.map(b => (pieces.findIndex(p => p.id === b.id) + 1) || 99)); best.sort((a, b) => first(a) - first(b)); KNOWN.set(name, best); return best;
}
const bits = n => { let c = 0; for (; n; n &= n - 1) c++; return c; };

/* Where everything goes. Returns [{ page, items: [{ piece, x, y, turn }], notes(page) }] */
export function layout(pieces, u, small, [pw, ph], slim, pose) {
  const by = Object.fromEntries(pieces.map(p => [p.id, p])), W = pw - 2 * MARGIN, H = ph - 2 * MARGIN, there = id => by[id], note = (id, near, f, ...a) => { const [w, h] = f(null, 0, 0, ...a); return { id, near, w, h, how: [f, a] }; };
  const list = ['head', 'armR', 'armL', 'body', 'stand', 'step', 'wallF', 'wallB', 'holdR', 'holdL'].filter(there).map(id => ({ id, w: by[id].box.w, h: by[id].box.h }));
  // each size of the little pictures: which cutout goes where, what to do with scissors and glue, the feet on the base, the things on the hands
  const sizes = (small ? [[.95, 1.1], [.8, .95]] : [[1.35, 1.45], [1.05, 1.15], [.85, .95]]).map(([a, e]) => [note('together', '', together, a, slim, pose), note('key', '', key), ...(by.stand ? [note('steps', 'stand', standSteps, e, by.step, by.wallF)] : []), ...['holdR', 'holdL'].filter(there).map(id => note(id + '?', id, holdSteps, by[id]))]);
  const where = fewest(list, sizes.map(l => l.map(({ how, ...b }) => b)), W, H);
  return where.map(q => { const w = Math.max(...q.map(b => b.x + b.w)), h = Math.max(...q.map(b => b.y + b.h)), dx = MARGIN + (W - w) / 2, dy = MARGIN + (H - h) / 2, how = b => sizes.flat().find(s => s.id === b.id && s.w === b.w && s.h === b.h).how;   // the whole group in the middle of its page
    return { items: q.filter(b => by[b.id]).map(b => ({ piece: by[b.id], x: b.x + dx, y: b.y + dy, turn: !!b.turn })), notes: pg => { for (const b of q) if (!by[b.id]) { const [f, a] = how(b); f(pg, b.x + dx, b.y + dy, ...a); } } }; });
}
export { Page };
