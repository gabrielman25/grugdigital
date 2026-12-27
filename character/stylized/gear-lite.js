/* The workshop of gear-kit.js the way a PlayStation 1 game would use it: the same names and the same shapes with only as many sides
   as their size needs, and small things drawn instead of built.
   - ball, tube, box, plate… : light versions. What is small gets few sides; an outline or a path keeps only the points that bend it.
   - canvas(): a place on the piece's own picture that lies on a shape. lay() puts the shape on it; print() takes a small shape made
     the usual way (a stud, a mouth, a buckle), looks at it from the front and draws it there: colours, light side, dark side and
     its ink line. So a detail follows every control, and costs no triangles.
   - paint() finds room for the canvases on the picture and paints them; gear.js calls it in picture(). */
import * as THREE from 'three';
import * as K0 from './gear-kit.js';
import { charmsOf } from './gear-charms.js';
export * from './gear-kit.js';
const { TAU, PI, cl, mix, add, sub, mul, dot, cross, len, norm, circle, rrect, ccw, offset2, scale2, area2, frames } = K0;
export const full = K0;   // the smooth shapes, for what is only drawn

// ---------- how many sides ----------
const pick = (R, L) => { for (const [r, n] of L) if (R < r) return n; return L[L.length - 1][1]; };
const bent = (P, tol, a, b, keep) => { if (b - a < 2) return; const A = P[a], d = sub(P[b % P.length], A), l = len(d); let m = 0, k = -1; for (let i = a + 1; i < b; i++) { const v = sub(P[i], A), t = l > 1e-9 ? cl(dot(v, d) / l / l) : 0, e = len(sub(v, mul(d, t))); if (e > m) { m = e; k = i; } } if (m > tol) { keep.add(k); bent(P, tol, a, k, keep); bent(P, tol, k, b, keep); } };
// which points of a path (or a loop) matter
export function mainPoints(P, tol, loop = false) { const n = P.length, Q = P.map(p => p.length < 3 ? [p[0], p[1], 0] : p), keep = new Set([0]); if (loop) { let k = 0, m = 0; Q.forEach((p, i) => { const e = len(sub(p, Q[0])); if (e > m) { m = e; k = i; } }); keep.add(k); bent(Q, tol, 0, k, keep); bent(Q, tol, k, n, keep); } else { keep.add(n - 1); bent(Q, tol, 0, n - 1, keep); } return [...keep].sort((a, b) => a - b); }
const sizeOf = o => { let r = 0; for (const p of o) r = Math.max(r, Math.abs(p[0]), Math.abs(p[1])); return r; };
const FAT = { 3: 1.24, 4: 1.13, 5: 1.08, 6: 1.05 };   // with few sides a tube looks thinner than it was
export const simp = (o, tol) => o.length < 7 ? o : mainPoints(o, tol ?? cl(sizeOf(o) * 0.03, 0.004, 0.011), true).map(i => o[i]);
export const soft = (s, cr) => { s.cr = cr; return s; };   // up to which angle such a shape is shaded round

// ---------- one skin over rings; a cap that nobody sees is left out ----------
export function skin(R, { loop = false, a = true, b = true } = {}) {
  const m = R[0].length, p = R.flat().map(q => q.slice()), uv = p.map((_, i) => [Math.floor(i / m) / (R.length - 1 || 1), (i % m) / m]), f = [], n = R.length;
  for (let i = 0; i < (loop ? n : n - 1); i++) for (let j = 0; j < m; j++) { const A = i * m + j, B = i * m + (j + 1) % m, C = ((i + 1) % n) * m + j, D = ((i + 1) % n) * m + (j + 1) % m; f.push(A, C, B, B, C, D); }
  const cap = (i, fl) => { const T = [], r = R[i], c = mul(r.reduce((s, q) => add(s, q), [0, 0, 0]), 1 / m); let nn = [0, 0, 0]; for (let j = 0; j < m; j++) nn = add(nn, cross(sub(r[j], c), sub(r[(j + 1) % m], c))); if (len(nn) < 1e-9) return T; nn = norm(nn); const x = norm(Math.abs(nn[1]) > 0.9 ? cross([1, 0, 0], nn) : cross([0, 1, 0], nn)), y = cross(nn, x), q = r.map(v => new THREE.Vector2(dot(sub(v, c), x), dot(sub(v, c), y))); for (const [u, v, w] of THREE.ShapeUtils.triangulateShape(q, [])) { const A = i * m + u, B = i * m + v, C = i * m + w, up = dot(cross(sub(p[B], p[A]), sub(p[C], p[A])), nn) > 0; fl !== up ? T.push(A, B, C) : T.push(A, C, B); } return T; };
  const c0 = loop ? [] : cap(0, false), c1 = loop ? [] : cap(n - 1, true); let v = 0; for (const F of [f, c0, c1]) for (let i = 0; i < F.length; i += 3) v += dot(p[F[i]], cross(p[F[i + 1]], p[F[i + 2]]));
  const all = f.concat(a ? c0 : [], b ? c1 : []); if (v < 0) for (let i = 0; i < all.length; i += 3) { const t = all[i + 1]; all[i + 1] = all[i + 2]; all[i + 2] = t; } return { p, uv, f: all };
}
export const loft = (R, { closed = true, capA = true, capB = true, loop = false } = {}) => closed ? skin(R, { loop, a: capA, b: capB }) : K0.loft(R, { closed, capA, capB, loop });

// ---------- shapes ----------
const poles = (rx, ry, rz, n, m) => { const p = [[0, 0, rz]], uv = [[0.5, 0]], f = []; for (let i = 1; i < m; i++) { const t = PI * i / m; for (let j = 0; j < n; j++) { const a = (j + (i % 2) / 2) / n * TAU; p.push([Math.sin(t) * Math.cos(a) * rx, Math.sin(t) * Math.sin(a) * ry, Math.cos(t) * rz]); uv.push([j / n, i / m]); } } p.push([0, 0, -rz]); uv.push([0.5, 1]); const at = (i, j) => 1 + (i - 1) * n + (j + n) % n, z = p.length - 1; for (let j = 0; j < n; j++) { f.push(0, at(1, j), at(1, j + 1), z, at(m - 1, j + 1), at(m - 1, j)); for (let i = 1; i < m - 1; i++) { const A = at(i, j), B = at(i, j + 1), o = i % 2, C = at(i + 1, o ? j + 1 : j), D = at(i + 1, o ? j : j - 1); if (o) f.push(A, C, B, A, D, C); else f.push(A, C, B, A, D, C); } } return { p, uv, f }; };
export const ball = (rx, ry = rx, rz = rx, n = 14, m = 9) => { const R = Math.max(rx, ry, rz), N = Math.min(n, pick(R, [[0.05, 5], [0.09, 6], [0.16, 8], [0.3, 10], [9, 12]])), M = Math.min(m, pick(R, [[0.05, 3], [0.11, 4], [0.2, 5], [0.34, 6], [9, 8]]), rz < R * 0.45 ? 4 : 9); return soft(K0.outward(poles(rx, ry, rz, N, M)), 88); };
export function tube(path, r, n = 8, { loop = false, up, capA = true, capB = true } = {}) { const fn = typeof r === 'function', rr = fn ? Math.max(r(0), r(0.5), r(1)) : r, N = Math.min(n, pick(rr, [[0.02, 3], [0.045, 4], [0.075, 5], [0.12, 6], [9, 8]])), I = path.length > 3 ? mainPoints(path, Math.max(0.005, rr * 0.26), loop) : path.map((_, i) => i), q = I.map(i => path[i]), F = frames(q, up, loop); return soft(skin(F.map((g, i) => circle((fn ? r(I[i] / Math.max(1, path.length - 1)) : r) * (FAT[N] || 1), N, undefined, PI / N).map(([x, y]) => add(add(g.o, g.a, x), g.b, y))), { loop, a: capA, b: capB }), 105); }
export const sweep = (F, sec, opt) => loft(F.map((q, i) => (typeof sec === 'function' ? sec(i, i / (F.length - 1)) : sec).map(([x, y]) => add(add(q.o, q.a, x), q.b, y))), opt);
// frames of a path without the ones that change nothing
export const thin = (F, tol = 0.007, loop = false) => F.length < 4 ? F : mainPoints(F.map(q => q.o), tol, loop).map(i => F[i]);
export const ringOf = (R, r, n = 28, m = 8, ry = R) => { const N = Math.min(n, pick(R, [[0.05, 6], [0.12, 9], [0.24, 14], [0.42, 16], [9, 20]])), M = Math.min(m, pick(r, [[0.02, 3], [0.055, 4], [0.09, 5], [9, 7]])); return soft(skin(circle(1, N).map(([c, s]) => circle(r * (FAT[M] || 1), M, undefined, M === 4 ? 0 : 0.3).map(([x, z]) => [c * (R + x), s * (ry + x), z])), { loop: true }), 95); };
const round = r => pick(r, [[0.04, 6], [0.1, 8], [0.18, 10], [0.3, 14], [9, 18]]);
export const cyl = (r, d, n = 16, bev = 0.008) => { const N = Math.min(n, round(r)), c = (q, z) => circle(q, N).map(a => [a[0], a[1], z]); return soft(skin([c(r, -d / 2), c(r, d / 2)]), Math.max(38, 360 / N + 5)); };
export const cone = (r0, r1, h, n = 14) => { const N = Math.min(n, round(Math.max(r0, r1))); if (r1 > 0.012) return soft(skin([circle(r0, N).map(a => [a[0], a[1], 0]), circle(r1, N).map(a => [a[0], a[1], h])]), Math.max(38, 360 / N + 5)); const p = circle(r0, N).map(a => [a[0], a[1], 0]).concat([[0, 0, h]]), f = []; for (let i = 0; i < N; i++) f.push(i, (i + 1) % N, N); for (let i = 1; i < N - 1; i++) f.push(0, i + 1, i); return soft(K0.outward({ p, uv: p.map(() => [0.5, 0.5]), f }), 360 / N + 8); };
export const box = (w, h, d, r = 0.012) => { const big = Math.min(w, h, d) >= 0.045 && Math.max(w, h, d) >= 0.17 && r >= 0.015, o = big ? rrect(w, h, Math.min(r * 1.4, w / 2.01, h / 2.01), 1) : [[w / 2, h / 2], [-w / 2, h / 2], [-w / 2, -h / 2], [w / 2, -h / 2]]; return skin((big ? [[r, -d / 2], [0, -d / 2 + r], [0, d / 2 - r], [r, d / 2]] : [[0, -d / 2], [0, d / 2]]).map(([i, z]) => scale2(o, (w - 2 * i) / w, (h - 2 * i) / h).map(q => [q[0], q[1], z]))); };
// an outline pushed through depths; back: false leaves out the face that lies on something
export function plate(o, rows, { back = true, tol } = {}) { const q = simp(o, tol); return skin(rows.map(([k, z]) => (typeof k === 'number' ? scale2(q, k) : offset2(q, -k.in)).map(p => [p[0], p[1], z])), { a: back }); }
export const slab = (o, d, bev = 0.01, e) => plate(ccw(o), bev < 0.009 ? [[{ in: 0 }, 0], [{ in: 0 }, d]] : [[{ in: 0 }, 0], [{ in: 0 }, d - bev], [{ in: bev }, d]], e);
export const gem = (o, h = 0.5) => skin([[1, -h * 0.05], [0.55, h * 0.36]].map(([k, z]) => scale2(simp(o), k).map(q => [q[0], q[1], z])), { a: false });
// moving a shape keeps what it knows about itself
const keep = fn => (s, ...a) => { const q = fn(s, ...a); if (s.cr) q.cr = s.cr; if (s.bare) q.bare = s.bare; return q; };
export const [xf, lay, place, flip, move, lie, mirror, aim] = ['xf', 'lay', 'place', 'flip', 'move', 'lie', 'mirror', 'aim'].map(k => keep(K0[k]));
export class Kit extends K0.Kit { add(s, cell, e) { return super.add(s, cell, s.cr && !(e && e.c !== undefined) ? { ...e, c: s.cr } : e); } both(s, cell, o) { this.add(s, cell, o); return this.add(mirror(s), cell, o); } }
// only the faces that look the way test(normal, middle) says
export const only = (s, test) => { const f = []; for (let i = 0; i < s.f.length; i += 3) { const [a, b, c] = [s.p[s.f[i]], s.p[s.f[i + 1]], s.p[s.f[i + 2]]], n = norm(cross(sub(b, a), sub(c, a))); if (test(n, mul(add(add(a, b), c), 1 / 3))) f.push(s.f[i], s.f[i + 1], s.f[i + 2]); } return { ...s, f }; };

// ---------- drawn, not built ----------
/* A canvas: w × h of the piece's own units, px points of the picture to a unit, base: a colour's name or fn(x, w, h, d, T, col) that
   paints the ground (w, h in points). map(p) → [across, down] in units from its corner; without it the canvas lies flat, its middle at (cx, cy).
   back: the ground alone once more, k times as fine, for the faces that look away (so nothing drawn shows there); without it those
   faces take one plain spot of the ground (or, with back: 0, everything is on the one picture). */
let count = 0;
export function canvas({ w, h, px = 200, cx = 0, cy = 0, base = 'main', map, back = -1, depth, wrap = false, names }) {
  const cv = { id: '@' + (++count), w, h, px, base, map: map || (p => [p[0] - cx + w / 2, cy + h / 2 - p[1]]), back, depth: depth || (p => p[2]), wrap, prints: [], names: names || (typeof base === 'string' ? [base] : []) };
  cv.cell = { at: cv.id, cv };
  const U = p => { const [a, b] = cv.map(p); return [cl(a / w, 0.002, 0.998), cl(b / h, 0.002, 0.998), 0]; };
  // the shape with its picture on; a face counts as looking this way when front(normal, middle) says so
  cv.lay = (s, front = n => n[2] > 0.25) => { if (back === 0) return lay(s, U); const p = [], uv = [], f = [], at = new Map(), g = []; for (let i = 0; i < s.f.length; i += 3) { const V = [s.f[i], s.f[i + 1], s.f[i + 2]], [a, b, c] = V.map(v => s.p[v]), n = norm(cross(sub(b, a), sub(c, a))), side = front(n, mul(add(add(a, b), c), 1 / 3)) ? 0 : 1; for (const v of V) { const k = v * 2 + side; if (!at.has(k)) { at.set(k, p.length); p.push(s.p[v]); g.push(v); const q = U(s.p[v]); uv.push(side ? (back > 0 ? [q[0], q[1], 1] : [0, 0, 2]) : q); } f.push(at.get(k)); } } return { ...s, p, uv, f, from: g }; };
  cv.print = (s, cell, e = {}) => { cv.prints.push({ s, cell, g: e.g || 0, l: e.l ?? 1, n: e.flat, via: e.via }); return cv; };
  cv.draw = (fn, ...names) => { cv.prints.push({ fn, names }); return cv; };   // fn(x, col, d, T): drawn in units, y down, from the canvas's corner
  return cv;
}
export const inks = L => { const o = new Set(), seen = new Set(); for (const { cell } of L) { if (!cell || !cell.cv || seen.has(cell.cv)) continue; seen.add(cell.cv); for (const n of cell.cv.names) o.add(n); for (const p of cell.cv.prints) if (p.fn) (p.names || []).forEach(n => o.add(n)); else if (typeof p.cell === 'string') o.add(p.cell); } return o; };   // the colours that only show in what is drawn
const rgb = h => { const v = parseInt(h.slice(1), 16); return [v >> 16 & 255, v >> 8 & 255, v & 255]; }, css = c => `rgb(${c.map(v => Math.round(cl(v, 0, 255))).join()})`;
const LINE = 0.018, INK = '#1f1a17';   // as wide as the ink line round a built shape
// how light a drawn face is: the same steps the page's metal, plastic and matt have
function lit(c, n, g) {
  if (g === 2) { const h = n[1] * 0.85 + n[0] * 0.3 + n[2] * 0.12; let k = h < -0.32 ? 0.66 : h < 0.12 ? 0.86 : 1.02; c = c.map(v => v * k); if (h > 0.34 && h < 0.62) c = c.map(v => v + (255 - v) * 0.62); return c; }
  if (g === 3) { const q = Math.sin(n[0] * 11 + n[1] * 8); return c.map(v => v * (0.82 + 0.5 * (q > 0.1 ? 1 : 0))); }
  const d = dot(n, [-0.33, 0.66, 0.67]); if (g === 1 && d > 0.965) return c.map(v => v + (255 - v) * 0.55); return c.map(v => v * (d < -0.05 ? 0.74 : d < 0.38 ? 0.87 : 1));
}
function drawPrint(x, cv, e, col) {
  if (typeof e.cell !== 'string') return; const { p, f } = e.s, Q = p.map(v => cv.map(e.via ? e.via(v) : v)), T = [], c = rgb(col(e.cell)), near = (a, b) => !cv.wrap ? b : [b[0] - Math.round((b[0] - a[0]) / cv.w) * cv.w, cv.wrap === 2 ? b[1] - Math.round((b[1] - a[1]) / cv.h) * cv.h : b[1]];
  for (let i = 0; i < f.length; i += 3) { const [a, b, d] = [f[i], f[i + 1], f[i + 2]], A = Q[a], B = near(A, Q[b]), D = near(A, Q[d]), ar = (B[0] - A[0]) * (D[1] - A[1]) - (B[1] - A[1]) * (D[0] - A[0]); if (Math.abs(ar) < 1e-9) continue; T.push({ q: [A, B, D], ar, n: norm(cross(sub(p[b], p[a]), sub(p[d], p[a]))), z: (cv.depth(p[a]) + cv.depth(p[b]) + cv.depth(p[d])) / 3 }); }
  const F = T.filter(t => t.ar < 0).sort((a, b) => a.z - b.z), path = t => { x.moveTo(...t.q[0]); x.lineTo(...t.q[1]); x.lineTo(...t.q[2]); x.closePath(); }; x.lineJoin = 'round';
  // its ink line: only along the edges that no second face shares
  if (e.l > 0.1) { const E = new Map(), at = q => Math.round(q[0] * 4e3) + ',' + Math.round(q[1] * 4e3); for (const t of F) for (let i = 0; i < 3; i++) { const a = t.q[i], b = t.q[(i + 1) % 3], A = at(a), B = at(b), k = A < B ? A + '|' + B : B + '|' + A; if (A !== B) E.has(k) ? E.set(k, null) : E.set(k, [a, b]); } x.strokeStyle = INK; x.lineCap = 'round'; x.lineWidth = LINE * 2 * e.l * (cv.line || 0.78); x.beginPath(); for (const q of E.values()) if (q) { x.moveTo(...q[0]); x.lineTo(...q[1]); } x.stroke(); }
  // the whole of it in its own colour, then the faces that are lighter or darker
  const own = css(c); x.fillStyle = own; x.beginPath(); F.forEach(path); x.fill(); let was = own; const done = () => { if (was !== own) { x.fillStyle = was; x.fill(); } };
  for (const t of F) { const s = css(e.n ? c : lit(c, t.n, e.g)); if (s !== was) { done(); was = s; x.beginPath(); } if (s !== own) path(t); } done();
}
// finds room for every canvas of the parts L, paints it, and turns the parts' places on it into places on the picture (once)
export function paint(x, L, d, T, taken, TW, TH) {
  const S = [], seen = new Set(); for (const { cell } of L) if (cell && cell.cv && !seen.has(cell.cv)) { seen.add(cell.cv); S.push(cell.cv); } if (!S.length) return;
  const G = 4, gw = TW / G, gh = Math.floor((TH - 24) / G), col = k => d.cols[k] || (k[0] === '#' ? k : d.cols.main); let k = 1, spots = null;
  for (; k > 0.2 && !spots; k *= 0.9) { const map = new Uint8Array(gw * gh), mark = (X, Y, W, H) => { for (let j = Y; j < Y + H; j++) map.fill(1, j * gw + X, j * gw + X + W); }; for (const [X, Y, w, h] of taken) mark(Math.floor(X / G), Math.floor(Y / G), Math.min(gw, Math.ceil((X + w) / G)) - Math.floor(X / G), Math.min(gh, Math.ceil((Y + h) / G)) - Math.floor(Y / G));
    const want = []; for (const cv of S) { const W = Math.max(8, cv.w * cv.px * k), H = Math.max(8, cv.h * cv.px * k); want.push([cv, 0, W, H]); if (cv.back > 0) want.push([cv, 1, Math.max(8, W * cv.back), Math.max(8, H * cv.back)]); }
    want.sort((a, b) => b[3] - a[3] || b[2] - a[2]); spots = new Map(); for (const [cv, s, W, H] of want) { const a = Math.ceil((W + 2) / G), b = Math.ceil((H + 2) / G); let hit = null; for (let j = 0; j + b <= gh && !hit; j++) for (let i = 0; i + a <= gw; i++) { let ok = 1; for (let v = j; v < j + b && ok; v++) for (let u = i; u < i + a; u++) if (map[v * gw + u]) { ok = 0; i = u; break; } if (ok) { hit = [i, j]; break; } } if (!hit) { spots = null; break; } mark(hit[0], hit[1], a, b); spots.set(cv.id + s, [hit[0] * G, hit[1] * G, a * G, b * G]); } }
  if (!spots) throw new Error('no room on the picture');
  for (const cv of S) { cv.at = [0, 1].map(s => spots.get(cv.id + s)); for (const s of [0, 1]) { const r = cv.at[s]; if (!r) continue; const [X, Y, w, h] = r; x.save(); x.beginPath(); x.rect(X, Y, w, h); x.clip(); x.translate(X, Y); if (typeof cv.base === 'string') { x.fillStyle = col(cv.base); x.fillRect(0, 0, w, h); } else { x.save(); cv.base(x, w, h, d, T, col); x.restore(); }
      if (!s) { x.translate(1, 1); x.scale((w - 2) / cv.w, (h - 2) / cv.h); cv.now = (w - 2) / cv.w; for (const e of cv.prints) for (const o of cv.wrap ? [-cv.w, 0, cv.w] : [0]) for (const o2 of cv.wrap === 2 ? [-cv.h, 0, cv.h] : [0]) { x.save(); x.translate(o, o2); e.fn ? e.fn(x, col, d, T) : drawPrint(x, cv, e, col); x.restore(); } } x.restore(); } }
  for (const e of L) { const cv = e.cell && e.cell.cv; if (!cv || e.painted) continue; e.painted = 1; const on = ([a, b, s]) => { const r = cv.at[s === 1 ? 1 : 0]; return s === 2 ? [(r[0] + 1.5) / TW, (r[1] + 1.5) / TH] : [(r[0] + 1 + a * (r[2] - 2)) / TW, (r[1] + 1 + b * (r[3] - 2)) / TH]; }; e.s = { ...e.s, uv: e.s.uv.map(on) }; }
}
export const rectsOf = (L, rects) => { for (const { cell } of L) if (cell && cell.cv) rects[cell.at] = [0, 0, 1, 1]; };

// ---------- the charms of gear-charms.js, light, their small things drawn ----------
const lightOf = f => { const few = (n, k) => Math.min(n, Math.max(4, Math.round(k * f))); return charmsOf({ ...K0, loft, skin, plate: (o, r) => plate(o, r.length > 5 ? [r[0], r[2], r[3], r[4], r[6]].filter(Boolean) : r, { tol: 0.03 }), slab: (o, d, b) => plate(ccw(o), [[{ in: b }, 0], [{ in: 0 }, b], [{ in: 0 }, d - b], [{ in: b }, d]], { tol: 0.025 }), gem, soften: o => o,
  circle: (r, n = 28, ry, a0) => circle(r, few(n, 9), ry, a0), superE: (a, b, e, n = 32) => K0.superE(a, b, e, few(n, 10)), rrect: (w, h, r) => rrect(w, h, r, 1), heart: (r, n = 36) => K0.heart(r, few(n, 14)), flower: (R, k = 5, d, n, a0) => K0.flower(R, k, d, k * 4, a0),
  ball: (a, b, c, n = 14, m = 9) => soft(K0.outward(poles(a, b, c, few(n, a > 0.25 ? 8 : 6), few(m, a > 0.25 ? 5 : 4))), 88), cyl: (r, d) => { const c = z => circle(r, few(9, 7)).map(a => [a[0], a[1], z]); return soft(skin([c(-d / 2), c(d / 2)]), 60); }, cone: (a, b, h) => soft(skin([circle(a, few(9, 7)).map(q => [q[0], q[1], 0]), circle(b, few(9, 7)).map(q => [q[0], q[1], h])]), 60), box: (w, h, d, r) => Math.min(w, h, d) > 0.4 ? K0.box(w, h, d, r) : r >= 0.065 && f === 1 ? skin([[r, -d / 2], [0, -d / 2 + r], [0, d / 2 - r], [r, d / 2]].map(([i, z]) => scale2(rrect(w, h, r * 1.5, 1), 1 - 2 * i / Math.min(w, h)).map(q => [q[0], q[1], z]))) : skin([-d / 2, d / 2].map(z => [[w / 2, h / 2, z], [-w / 2, h / 2, z], [-w / 2, -h / 2, z], [w / 2, -h / 2, z]])),
  tube: (p, r, n, o = {}) => { const I = mainPoints(p, 0.03, o.loop), F = frames(I.map(i => p[i]), o.up, o.loop); return soft(skin(F.map((g, i) => circle(typeof r === 'function' ? r(I[i] / (p.length - 1)) : r, f === 1 ? 4 : 3).map(([x, y]) => add(add(g.o, g.a, x), g.b, y))), { loop: o.loop }), 105); }, sweep: (F, s, o) => { const I = mainPoints(F.map(q => q.o), 0.03); return sweep(I.map(i => F[i]), typeof s === 'function' ? (i) => s(I[i], I[i] / (F.length - 1)) : s, o); }, ringOf: (R, r, n, m) => { const N = few(n, R > 0.2 ? 12 : 7), M = R > 0.2 && f === 1 ? 5 : 3; return soft(skin(circle(1, N).map(([c, s]) => circle(r, M, undefined, 0.3).map(([x, z]) => [c * (R + x), s * (R + x), z])), { loop: true }), 100); }, curve: (p, n = 24, loop) => K0.curve(p, n, loop),
  xf, lay, place, flip, move, lie, aim }); }, light = lightOf(1), smooth = charmsOf(K0);
export const charmTiny = lightOf(0.62).charm;   // on a bracelet or an anklet, where a charm is a few points wide
/* A charm is modelled a unit high. Its body gets a canvas seen from the front; what is only a mark on it (a seed, a pip, a pad: thin
   ink line, not a stone) is drawn there. */
const FRONTS = { berry: ['a'], mushroom: ['a'], butterfly: ['a', 'b'], lock: ['a'], leaf: ['a'], potion: ['a'], donut: ['a'], paw: ['a'], coin: ['metal'], dice: ['a'] };
export const charmPx = 150;
export function charm(K, id, T, s = 1, o = {}) {
  const marks = [], hosts = [], own = FRONTS[id]; if (!own || !(K instanceof K0.Kit || K.cv)) return light.charm(K, id, T, s, o);   // a kit that gives it colours of its own gets it all built
  // the marks come from the smooth charm, everything else from the light one
  const isMark = e => (e.l ?? 1) <= 0.5 * (o.l ?? 1) + 1e-6 && e.g !== 3, id0 = q => q; smooth.charm({ add: (q, c, e) => { if (isMark(e)) marks.push([q, c, e]); } }, id, id0, s, o); light.charm({ add: (q, c, e) => { if (!isMark(e)) hosts.push([q, c, e]); } }, id, id0, s, o);
  const done = new Map(); for (const [q, c, e] of hosts) { if (!own.includes(c) || !marks.length) { K.add(T(q), c, e); continue; } let cv = done.get(c); if (!cv) { let x0 = 9, x1 = -9, y0 = 9, y1 = -9; for (const [Q, C] of hosts) if (C === c) for (const p of Q.p) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); } cv = canvas({ w: x1 - x0 + 0.01, h: y1 - y0 + 0.01, cx: (x0 + x1) / 2, cy: (y0 + y1) / 2, px: charmPx, base: c }); done.set(c, cv); for (const m of marks) cv.print(...m); } const l = cv.lay(q), t = T({ p: l.p, uv: l.uv, f: l.f }); if (q.cr) t.cr = q.cr; K.add(t, cv.cell, e); }
}
// a tassel: a cap and a skirt whose folds are its own sides
export function tasselOf(A, r, h, y0, cell, cap) { A(soft(skin([[r * 0.6, 0], [r * 0.95, -0.075]].map(([q, y]) => circle(q, 6).map(([a, b]) => [a, y0 + y, b])), { b: false }), 70), cap, { g: 2 }); A(skin([[0.82, -0.07], [1.02, -0.17], [1.12, -h]].map(([k, y]) => Array.from({ length: 10 }, (_, i) => { const a = i / 10 * TAU, q = r * k * (i % 2 ? 1.08 : 0.8); return [Math.cos(a) * q, y0 + y, Math.sin(a) * q]; })), { a: false }), cell, { c: 20 }); }
// a turned shape: prof [[radius, y]…] from the bottom up, n sides, squashed by kx and kz, its seam at the back. On a canvas from belt()
export function turned(prof, n, kx = 1, kz = kx, { a = true, b = true } = {}) { const p = [], uv = [], f = [], R = prof.length; prof.forEach(([r, y], i) => { for (let j = 0; j <= n; j++) { const t = -PI + j / n * TAU; p.push([Math.sin(t) * r * kx, y, Math.cos(t) * r * kz]); uv.push([j / n, y, 0]); } }); const at = (i, j) => i * (n + 1) + j; for (let i = 0; i < R - 1; i++) for (let j = 0; j < n; j++) f.push(at(i, j), at(i, j + 1), at(i + 1, j + 1), at(i, j), at(i + 1, j + 1), at(i + 1, j)); if (a) for (let j = 1; j < n - 1; j++) f.push(at(0, 0), at(0, j + 1), at(0, j)); if (b) for (let j = 1; j < n - 1; j++) f.push(at(R - 1, 0), at(R - 1, j), at(R - 1, j + 1)); return soft({ p, uv, f }, Math.max(50, 360 / n + 8)); }
// the canvas that goes round it: across = the way round, seen from outside
export function belt(prof, kx = 1, kz = kx, o = {}) { const y0 = prof[0][1], y1 = prof[prof.length - 1][1], W = o.w || TAU * Math.max(...prof.map(q => q[0])) * (kx + kz) / 2, cv = canvas({ px: 130, ...o, w: W, h: y1 - y0, back: 0, wrap: true, depth: p => Math.hypot(p[0] / kx, p[2] / kz), map: p => [(Math.atan2(p[0] / kx, p[2] / kz) / TAU + 0.5) * W, y1 - p[1]] }); cv.lay = s => lay(s, (p, uv) => [uv[0], cl((y1 - p[1]) / (y1 - y0)), 0]); return cv; }
