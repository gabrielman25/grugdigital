// Pieces on paper: where each one goes, and how it is drawn.
import { Page } from './pdf.js';

export const PAPER = { letter: [215.9, 279.4], a4: [210, 297] };
export const MARGIN = 12.7;   // half an inch, on every side: more than any home printer needs
const INK = [58, 60, 66], SOFT = [150, 153, 160], TAB = [243, 243, 244], HATCH = [205, 206, 210], WHITE = [255, 255, 255];
const lum = c => (.2126 * c[0] + .7152 * c[1] + .0722 * c[2]) / 255, mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const seen = (c = WHITE) => lum(c ||= WHITE) > .42 ? mix(c, [0, 0, 0], .45) : mix(c, WHITE, .42);   // a line that shows on this colour and still belongs to it
const paper = (p, c, r) => c >= 0 && c < p.cols && r >= p.from[c] && r < p.to[c];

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
    if (m.rect) { const [a, b, w, h] = m.rect, Q = [[X + a, Y + b], [X + a + w, Y + b], [X + a + w, Y + b + h], [X + a, Y + b + h]]; Q.forEach((q, i) => line(q, Q[(i + 1) % 4])); if (m.split) line([X + a + w / 2, Y + b], [X + a + w / 2, Y + b + h]); }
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
// which number goes where. 34u wide and 51u high
function together(pg, x, y, u, slim, pose) {
  const a = slim ? 3 : 4, X = x + 7.5 * u + 4 * u, B = (bx, by, w, h, d) => block(pg, bx, by, w * u, h * u, d * u); y += 3.4 * u;
  const by = y + 13 * u, ly = by + 17 * u, g = 5 * u;
  B(X, ly, 4, 12, 4); B(X + 4 * u + 2 * u, ly, 4, 12, 4); if (pose.R === 'out') B(X - g - 5 * u, by, 6, a, 4); else B(X - g - a * u + u, by, a, 12, 4); B(X + u, by, 8, 12, 4); if (pose.L === 'out') B(X + 9 * u + g, by, 6, a, 4); else B(X + 9 * u + g, by, a, 12, 4); B(X + u, y, 8, 8, 8);
  const r = Math.min(2.1, 1.7 * u); num(pg, 1, X + 5 * u, y + 10 * u, r); const h = s => by + (pose[s] === 'out' ? a / 2 : 6) * u; num(pg, 2, X - g / 2 + 1.7 * u, h('R'), r); num(pg, 3, X + 9 * u + g / 2 + .7 * u, h('L'), r); num(pg, 4, X + 2 * u, by + 14.1 * u, r); num(pg, 5, X + 8 * u, by + 14.1 * u, r);
}
// scissors and a line, a fold and a dashed line, glue and stripes. 24 x 27 mm
function key(pg, x, y) {
  pg.pen(INK, .45).circle(x + 1.6, y + 1.5, 1.3).circle(x + 1.6, y + 5.5, 1.3).line([x + 2.7, y + 2.2], [x + 8.6, y + 5.4]).line([x + 2.7, y + 4.8], [x + 8.6, y + 1.6]); pg.pen(INK, .25).line([x + 11.5, y + 3.5], [x + 24, y + 3.5]);
  pg.pen(INK, .45).path([[x, y + 13], [x + 5, y + 11], [x + 8.6, y + 13]], 'S', false).path([[x, y + 13], [x, y + 16.4], [x + 5, y + 14.4], [x + 8.6, y + 16.4], [x + 8.6, y + 13]], 'S', false); pg.pen(INK, .45).line([x + 5, y + 11], [x + 5, y + 14.4]);
  pg.pen(SOFT, .3, 0); for (let i = 0; i < 5; i++) pg.line([x + 11.8 + i * 2.6, y + 13.6], [x + 13.1 + i * 2.6, y + 13.6]);
  pg.pen(INK, .45).path([[x + 4.3, y + 20.4], [x + 6, y + 23.2]], 'S', false).path([[x + 4.3, y + 20.4], [x + 2.6, y + 23.2]], 'S', false); pg.curve([x + 2.6, y + 23.2], [x + 1.4, y + 25.6, x + 3, y + 26.8, x + 4.3, y + 26.8], [x + 5.6, y + 26.8, x + 7.2, y + 25.6, x + 6, y + 23.2]);
  const T = [[x + 11.5, y + 26], [x + 13.3, y + 21.8], [x + 22.2, y + 21.8], [x + 24, y + 26]]; pg.fill(TAB).path(T).clip(T, () => { pg.pen(HATCH, .25); for (let q = 0; q < 18; q += 1.8) pg.line([x + 7.5 + q, y + 26], [x + 11.7 + q, y + 21.8]); }); pg.pen(INK, .25).path(T, 'S');
}
// the raised piece going on. Gives how wide and high it is when there is no pg
function shellSteps(pg, x, y, u, shell) {
  const cap = shell.kind === 'cap', w = 9.4 * u; if (!pg) return [13.4 * u, (cap ? 38.2 : 26.2) * u];
  if (cap) { block(pg, x, y + 4 * u, w, 5.5 * u, 9.4 * u); arrow(pg, x + w / 2, y + 11 * u, 2.2 * u); pg.pen(INK, .3).fill(WHITE).path([[x + .3 * u, y + 20 * u], [x + 3.7 * u, y + 16.6 * u], [x + 12.5 * u, y + 16.6 * u], [x + 9.1 * u, y + 20 * u]], 'B'); arrow(pg, x + w / 2, y + 21 * u, 2.2 * u); block(pg, x + .7 * u, y + 30 * u, 8 * u, 8 * u, 8 * u); }
  else { const s = 9.4 * u * .4; pg.pen(INK, .3).fill(WHITE).path([[x + s, y + 4 * u - s], [x + w + s, y + 4 * u - s], [x + w + s, y + 7 * u - s], [x + s, y + 7 * u - s]], 'B').path([[x, y + 4 * u], [x + s, y + 4 * u - s], [x + s, y + 7 * u - s], [x, y + 7 * u]], 'B').path([[x + w, y + 4 * u], [x + w + s, y + 4 * u - s], [x + w + s, y + 7 * u - s], [x + w, y + 7 * u]], 'B').path([[x, y + 4 * u], [x + w, y + 4 * u], [x + w, y + 7 * u], [x, y + 7 * u]], 'B'); arrow(pg, x + w / 2, y + 9 * u, 2.6 * u); block(pg, x + .7 * u, y + 18 * u, 8 * u, 8 * u, 8 * u); }
}
// the feet going on the ground, and the ground on its lower step or its wall
function standSteps(pg, x, y, u, low, wall) {
  const w = low ? 15 : 14, d = low ? 11 : 10, W = (w + d * .4 + .4) * u, more = low || wall ? 14 : 0; if (!pg) return [W, (31.2 + more) * u]; const cx = x + 7 * u;
  block(pg, cx - 3.8 * u, y + 4 * u, 4 * u, 12 * u, 4 * u); block(pg, cx + .2 * u, y + 4 * u, 4 * u, 12 * u, 4 * u); arrow(pg, cx + .2 * u, y + 17.2 * u, 2.4 * u);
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

/* Puts boxes on pages: each one goes on the first page with room, as high and as far left as it fits. list: [{ w, h, ... }]. Gives a list for each page, with x and y */
function pack(list, W, H, gap) {
  const pages = []; for (const b of list) { const w = b.w + gap, h = b.h + gap; let hit = null; for (const p of pages) { for (const f of p.free) if (f.w >= w - .001 && f.h >= h - .001 && (!hit || f.y < hit.y - .01 || Math.abs(f.y - hit.y) < .01 && f.x < hit.x)) hit = { x: f.x, y: f.y, p }; if (hit) break; } if (!hit) { const p = { free: [{ x: 0, y: 0, w: W + gap, h: H + gap }], items: [] }; if (w > W + gap + .01 || h > H + gap + .01) throw new Error(`does not fit: ${b.w.toFixed(1)} x ${b.h.toFixed(1)} on ${W.toFixed(1)} x ${H.toFixed(1)}`); pages.push(p); hit = { x: 0, y: 0, p }; }
    const { x, y, p } = hit; p.items.push({ ...b, x, y }); p.free = p.free.flatMap(f => { if (x >= f.x + f.w || x + w <= f.x || y >= f.y + f.h || y + h <= f.y) return [f]; return [{ ...f, w: x - f.x }, { ...f, x: x + w, w: f.x + f.w - x - w }, { ...f, h: y - f.y }, { ...f, y: y + h, h: f.y + f.h - y - h }].filter(q => q.w > 1 && q.h > 1); }); p.free = p.free.filter((f, i) => !p.free.some((g, j) => j !== i && g.x <= f.x && g.y <= f.y && g.x + g.w >= f.x + f.w && g.y + g.h >= f.y + f.h && (j < i || g.w * g.h > f.w * f.h))); }
  return pages.map(p => p.items);
}

/* Where everything goes. Returns [{ page, items: [{ piece, x, y }], notes(page) }] */
export function layout(pieces, u, small, [pw, ph], slim, pose) {
  const by = Object.fromEntries(pieces.map(p => [p.id, p])), W = pw - 2 * MARGIN, H = ph - 2 * MARGIN, pages = [], G = 4, base = [];
  const put = (list, id, x, y) => { const p = by[id]; list.push({ piece: p, x, y }); return [p.box.w, p.box.h]; };
  // moves a finished group to the middle of the page
  const page = (items, w, h, notes) => { const dx = MARGIN + (W - w) / 2, dy = MARGIN + (H - h) / 2; if (dx < MARGIN - .01 || dy < MARGIN - .01) throw new Error(`does not fit: ${w.toFixed(1)} x ${h.toFixed(1)} on ${W.toFixed(1)} x ${H.toFixed(1)}`); pages.push({ items: items.map(i => ({ ...i, x: i.x + dx, y: i.y + dy })), notes: pg => notes?.(pg, dx, dy) }); };
  const limb = by.armR.box.w > by.legR.box.w ? by.armR.box : by.legR.box;
  if (small) {
    const [hw, hh] = put(base, 'head', 0, 0), x2 = hw + G, [bw, bh] = put(base, 'body', 0, hh + G); put(base, 'legR', 0, hh + bh + 2 * G); let y = 0; for (const id of ['armR', 'armL', 'legL']) y += put(base, id, x2, y)[1] + G;
    const nx = by.legR.box.w + 8, ny = hh + bh + 2 * G + 6; page(base, x2 + limb.w, hh + bh + by.legR.box.h + 2 * G, (pg, dx, dy) => { together(pg, dx + nx + 1, dy + ny - 4, .84, slim, pose); key(pg, dx + nx + 8, dy + ny + 42); });
  } else {
    const [hw, hh] = put(base, 'head', 0, 0), [bw, bh] = put(base, 'body', 0, hh + G); page(base, hw, hh + G + bh, (pg, dx, dy) => { const x = dx + bw + 8; together(pg, x - 6, dy + hh + 6, 1.35, slim, pose); key(pg, x + 6, dy + hh + 80); });
    const two = [], a = by.armR.box, l = by.legR.box, x2 = Math.max(a.w, l.w) + 6, y2 = a.h + 8; put(two, 'armR', 0, 0); put(two, 'armL', x2, 0); put(two, 'legR', 0, y2); put(two, 'legL', x2, y2); page(two, x2 + Math.max(a.w, l.w), y2 + l.h);
  }
  // everything else: the raised hair or hat, the base, the things to hold, each with its little pictures
  const e = small ? 1.2 : 1.45, box = id => ({ id, w: by[id].box.w, h: by[id].box.h }), note = (f, ...a) => { const [w, h] = f(null, 0, 0, ...a); return { w, h, draw: (pg, x, y) => f(pg, x, y, ...a) }; }, list = [];
  if (by.shell) list.push(box('shell')); if (by.stand) for (const id of ['stand', 'step', 'wallF', 'wallB']) if (by[id]) list.push(box(id)); if (by.plate) list.push(box('plate')); if (by.shell) list.push(note(shellSteps, e, by.shell)); if (by.stand) list.push(note(standSteps, e, by.step, by.wallF));
  const hold = ['holdR', 'holdL'].filter(id => by[id]).sort((a, b) => by[b].box.h - by[a].box.h); for (const id of hold) { const a = box(id), b = note(holdSteps, by[id]), beside = a.w + 6 + b.w <= W && a.h < 130, w = beside ? a.w + 6 + b.w : Math.max(a.w, b.w), h = beside ? Math.max(a.h, b.h) : a.h + 5 + b.h;   // a thing and its pictures stay together, if one page can hold both
    if (w > W || h > H) { list.push(a, b); continue; }
    list.push({ w, h, of: [{ ...a, x: 0, y: 0 }, { ...b, x: beside ? a.w + 6 : 0, y: beside ? 0 : a.h + 5 }] }); }
  for (const q of pack(list, W, H, 6)) { const p = q.flatMap(b => b.of ? b.of.map(o => ({ ...o, x: b.x + o.x, y: b.y + o.y })) : [b]); const w = Math.max(...p.map(b => b.x + b.w)), h = Math.max(...p.map(b => b.y + b.h)); page(p.filter(b => b.id).map(b => ({ piece: by[b.id], x: b.x, y: b.y })), w, h, (pg, dx, dy) => { for (const b of p) b.draw?.(pg, b.x + dx, b.y + dy); }); }
  return pages;
}
export { Page };
