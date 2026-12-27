/* The workshop for what she (or he) wears on the back: a bench to build a piece on, the straps that hold it, and what moves on it.
   A piece is modelled the way it is seen from behind: x to the right, y up, z out of the back, the middle of the panel that lies on
   the back at the origin. seat() leans that panel on whatever back it gets, harness() lays the straps round the body it finds
   there: nothing about a body is typed in. */
import * as THREE from 'three';
import { TAU, PI, cl, mix, ss, add, sub, mul, dot, cross, len, norm, lerp, circle, superE, rrect, poly, star, heart, flower, ccw, soften, offset2, normals2, scale2, loft, frames, gem, xf, place, lie, flip, move, mirror, aim, curve, lay, Kit, tube as tube0, plate as plate0, slab as slab0, ball as ball0, sweep } from './gear-kit.js';
import { belt } from './gear-body.js';
import { charm } from './gear-charms.js';
import { tasselOf } from './gear-neck.js';

export const words = s => s.split(' ');

// ---------- light shapes ----------
/* The same shapes as in gear-kit.js with only as many sides as their size needs: what is small gets few, a path or an outline
   keeps only the points that bend it. cr: up to which angle such a shape is still shaded round. */
const pick = (R, L) => { for (const [r, n] of L) if (R < r) return n; return L[L.length - 1][1]; };
const bent = (P, tol, a, b, keep) => { if (b - a < 2) return; const A = P[a], d = sub(P[b % P.length], A), l = len(d); let m = 0, k = -1; for (let i = a + 1; i < b; i++) { const v = sub(P[i], A), t = l > 1e-9 ? cl(dot(v, d) / l / l) : 0, e = len(sub(v, mul(d, t))); if (e > m) { m = e; k = i; } } if (m > tol) { keep.add(k); bent(P, tol, a, k, keep); bent(P, tol, k, b, keep); } };
// which points of a path (or a loop) matter
export function mainPoints(P, tol, loop = false) { const n = P.length, Q = P.map(p => p.length < 3 ? [p[0], p[1], 0] : p), keep = new Set([0]); if (loop) { let k = 0, m = 0; Q.forEach((p, i) => { const e = len(sub(p, Q[0])); if (e > m) { m = e; k = i; } }); keep.add(k); bent(Q, tol, 0, k, keep); bent(Q, tol, k, n, keep); } else { keep.add(n - 1); bent(Q, tol, 0, n - 1, keep); } return [...keep].sort((a, b) => a - b); }
export const simp = (o, tol = 0.007) => o.length < 9 ? o : mainPoints(o, tol, true).map(i => o[i]);
const soft = (s, cr) => { s.cr = cr; return s; };
export const ball = (rx, ry = rx, rz = rx, n = 14, m = 9) => { const R = Math.max(rx, ry, rz), N = Math.min(n, pick(R, [[0.036, 5], [0.07, 6], [0.12, 8], [0.21, 10], [0.34, 14], [9, 16]])), M = Math.min(m, pick(R, [[0.036, 3], [0.07, 4], [0.12, 5], [0.21, 6], [0.34, 8], [9, 9]]), rz < R * 0.45 ? 4 : 9); return soft(ball0(rx, ry, rz, N, M), 85); };
export function tube(path, r, n = 8, { loop = false, up } = {}) { const fn = typeof r === 'function', rr = fn ? Math.max(r(0), r(0.5), r(1)) : r, N = Math.min(n, pick(rr, [[0.017, 3], [0.036, 4], [0.062, 5], [0.1, 6], [9, 8]])), I = path.length > 3 ? mainPoints(path, Math.max(0.005, rr * 0.22), loop) : path.map((_, i) => i), q = I.map(i => path[i]); return soft(tube0(q, fn ? t => r(I[Math.round(t * (I.length - 1))] / Math.max(1, path.length - 1)) : r, N, { loop, up }), 105); }
export const ringOf = (R, r, n = 28, m = 8, ry = R) => soft(tube0(circle(R, Math.min(n, pick(R, [[0.05, 6], [0.1, 8], [0.2, 12], [0.42, 16], [9, 20]])), ry).map(q => [q[0], q[1], 0]), r, Math.min(m, pick(r, [[0.03, 4], [0.07, 5], [9, 6]])), { loop: true, up: [0, 0, 1] }), 95);
const round = r => pick(r, [[0.04, 6], [0.09, 8], [0.16, 12], [0.3, 16], [9, 20]]);
export const cyl = (r, d, n = 16, bev = 0.008) => { const N = Math.min(n, round(r)), c = (q, z) => circle(q, N).map(a => [a[0], a[1], z]); return soft(loft(r < 0.1 || bev < 0.009 ? [c(r, -d / 2), c(r, d / 2)] : [c(r - bev, -d / 2), c(r, -d / 2 + bev), c(r, d / 2 - bev), c(r - bev, d / 2)]), Math.max(38, 360 / N + 5)); };
export const cone = (r0, r1, h, n = 14) => { const N = Math.min(n, round(Math.max(r0, r1))); return soft(loft([circle(r0, N).map(a => [a[0], a[1], 0]), circle(Math.max(r1, 0.002), N).map(a => [a[0], a[1], h])]), Math.max(38, 360 / N + 5)); };
export const box = (w, h, d, r = 0.012) => { const big = Math.min(w, h, d) >= 0.045 && Math.max(w, h, d) >= 0.17 && r >= 0.015, o = big ? rrect(w, h, Math.min(r * 1.4, w / 2.01, h / 2.01), 1) : [[w / 2, h / 2], [-w / 2, h / 2], [-w / 2, -h / 2], [w / 2, -h / 2]]; return loft((big ? [[r, -d / 2], [0, -d / 2 + r], [0, d / 2 - r], [r, d / 2]] : [[0, -d / 2], [0, d / 2]]).map(([i, z]) => scale2(o, (w - 2 * i) / w, (h - 2 * i) / h).map(q => [q[0], q[1], z]))); };
export const slab = (o, d, bev = 0.01) => { const q = simp(ccw(o)); return bev < 0.009 ? pile(q, [[{ in: 0 }, 0], [{ in: 0 }, d]]) : slab0(q, d, bev); };
export const plate = (o, rows) => plate0(simp(o), rows);
export const puff = (o, d, k = 0.55) => plate0(simp(o), [[k, -d], [1, -d * 0.2], [1, d * 0.2], [k, d]]);
// an outline as one flat face, a little crowned
export const disc = (o, h = 0.012) => { const q = simp(ccw(o)), m = mul(q.reduce((a, p) => [a[0] + p[0], a[1] + p[1]], [0, 0]).concat(0), 1 / q.length); return soft({ p: [[m[0], m[1], h], ...q.map(p => [p[0], p[1], 0])], uv: Array.from({ length: q.length + 1 }, () => [0.5, 0.5]), f: q.flatMap((_, i) => [0, i + 1, (i + 1) % q.length + 1]) }, 60); };
// half of a ball: what looks out (front) or in; it has no lid
export const half = (rx, ry, rz, front = 1, n = 16, m = 5) => { const s = loft(Array.from({ length: m + 1 }, (_, i) => { const t = PI / 2 * cl(i / m, 0.01, 1); return circle(Math.sin(t), n).map(([a, b]) => [a * rx, b * ry, Math.cos(t) * rz * front]); }), { capB: false }); let v = 0; for (let i = 0; i < s.f.length; i += 3) { const [a, b, c] = [0, 1, 2].map(k => s.p[s.f[i + k]]); v += dot(cross(sub(b, a), sub(c, a)), a); } return soft(v < 0 ? flip(s) : s, 60); };

// ---------- drawn, not built ----------
/* Small things (a face, stitches, webbing, patches, a swirl) are drawn into the piece's own picture. A canvas says how a picture lies
   on a shape: u = 0.5 + (x - cx) * sx, v = 0.5 - (y - cy) * sy. B.mark(fn) puts fn(x, col, d) on it, drawn in the piece's own units, y up.
   The marks of the piece built last are what back.js paints right after. */
export const Marks = { now: null };
export function drawMarks(x, w, h, d, at, T) { const M = Marks.now; if (!M) return; const col = k => d.cols[k] || { ink: '#26242b' }[k] || k; for (const { cv, fn } of M.on[at] || []) { x.save(); x.translate(w * (0.5 - cv.cx * cv.sx), h * (0.5 + cv.cy * cv.sy)); x.scale(w * cv.sx, -h * cv.sy); x.lineCap = 'round'; x.lineJoin = 'round'; fn(x, col, d, T); x.restore(); } }
export const baseOf = at => (Marks.now && Marks.now.base[at]) || 'main';
export const oval = (x, cx, cy, rx, ry, c, a = 0) => { x.fillStyle = c; x.beginPath(); x.ellipse(cx, cy, rx, ry, a, 0, TAU); x.fill(); };
export const line = (x, pts, w, c) => { x.strokeStyle = c; x.lineWidth = w; x.beginPath(); pts.forEach(p => x.lineTo(p[0], p[1])); x.stroke(); };
export const fillOf = (x, pts, c) => { x.fillStyle = c; x.beginPath(); pts.forEach(p => x.lineTo(p[0], p[1])); x.closePath(); x.fill(); };
const bow2 = (x, X, Y, r, w, c, up2) => { x.strokeStyle = c; x.lineWidth = w; x.beginPath(); x.ellipse(X, Y, r[0], r[1], 0, up2 ? 0 : PI, up2 ? PI : TAU); x.stroke(); };
export const OUT = { heart: r => heart(r, 34), star: r => star(r * 1.15, r * 0.6, 5), flower: r => flower(r, 6, 0.25, 48), bolt: r => [[0.1, 0.52], [-0.3, -0.06], [-0.04, -0.06], [-0.16, -0.54], [0.32, 0.12], [0.05, 0.12], [0.3, 0.52]].map(v => [v[0] * r * 1.9, v[1] * r * 1.9]) };
// eyes and a mouth
export function paintFace(x, col, mood, X, Y, k, { gap = 0.15, ink = 'ink', cheeks = true, nose = null, mouthY = -0.045, big = 1, noMouth = false, white = false, eyeY = 0.012 } = {}) {
  x.save(); x.translate(X, Y); x.scale(k, k); const I = col(ink), W = col(ink) === col('white') ? col('dark') : '#ffffff', E = white ? '#ffffff' : I;
  for (const s of [1, -1]) { const g = s * gap; if (mood === 'sleepy' || (mood === 'wink' && s > 0)) bow2(x, g, 0.035, [0.056 * big, 0.05 * big], 0.03, E, false); else if (mood === 'happy') bow2(x, g, -0.015, [0.056 * big, 0.056 * big], 0.03, E, true); else { if (white) oval(x, g, eyeY, 0.056, 0.062, '#ffffff'); oval(x, g, eyeY, (white ? 0.04 : 0.05) * big, (white ? 0.046 : 0.066) * big, I); oval(x, g + 0.017 * big, eyeY + 0.027 * big, 0.02 * big, 0.023 * big, W); if (mood === 'grumpy') line(x, [[s * (gap - 0.08), 0.07 * big], [s * (gap + 0.07), 0.125 * big]], 0.034, I); } if (cheeks) oval(x, s * (gap + 0.088 * big), -0.07, 0.047, 0.03, col('cheek')); }
  if (nose) oval(x, 0, mouthY + 0.05, 0.042, 0.031, col(nose)); if (!noMouth) { if (mood === 'wow') oval(x, 0, mouthY - 0.045, 0.034, 0.045, col('dark')); else if (mood === 'grumpy') bow2(x, 0, mouthY - 0.062, [0.045, 0.03], 0.026, I, true); else if (mood === 'happy' || mood === 'tongue') { x.fillStyle = col('dark'); x.beginPath(); x.ellipse(0, mouthY - 0.004, 0.062, 0.07, 0, PI, TAU); x.fill(); oval(x, 0, mouthY - 0.05, 0.034, mood === 'tongue' ? 0.03 : 0.02, col('cheek')); } else if (nose) for (const s of [1, -1]) bow2(x, s * 0.035, mouthY + 0.004, [0.035, 0.03], 0.022, I, false); else bow2(x, 0, mouthY + 0.01, [0.05, 0.038], 0.026, I, false); }
  x.restore();
}
// a dashed seam along an outline, and a zip along a line
export const seamOn = (x, pts, c, w = 0.014, loop = true) => { x.strokeStyle = c; x.lineWidth = w; x.lineCap = 'butt'; x.setLineDash([0.05, 0.036]); x.beginPath(); pts.forEach(p => x.lineTo(p[0], p[1])); if (loop) x.closePath(); x.stroke(); x.setLineDash([]); };
export const zipOn = (x, pts, metal, tape = '#2b2833', w = 0.07) => { x.lineCap = 'butt'; line(x, pts, w, tape); x.strokeStyle = metal; x.lineWidth = w * 0.5; x.setLineDash([0.026, 0.02]); x.beginPath(); pts.forEach(p => x.lineTo(p[0], p[1])); x.stroke(); x.setLineDash([]); };

// ---------- outlines ----------
export const even2 = (o, n) => { const N = o.length, L = [0]; for (let i = 0; i < N; i++) L.push(L[i] + Math.hypot(o[(i + 1) % N][0] - o[i][0], o[(i + 1) % N][1] - o[i][1])); let k = 0; return Array.from({ length: n }, (_, i) => { const s = L[N] * i / n; while (L[k + 1] < s) k++; const t = (s - L[k]) / (L[k + 1] - L[k] || 1), a = o[k], b = o[(k + 1) % N]; return [mix(a[0], b[0], t), mix(a[1], b[1], t)]; }); };
export const longOf = o => o.reduce((s, a, i) => s + Math.hypot(o[(i + 1) % o.length][0] - a[0], o[(i + 1) % o.length][1] - a[1]), 0);
// a panel with a round top and small corners below; rt, rb: how round, 0..1 of half its width
export function arch(w, h, rt = 0.8, rb = 0.25, n = 44) { const a = w / 2, b = h / 2, T = Math.min(a * rt, h * 0.6), B = Math.min(a * rb, h * 0.4), o = []; const c = (x, y, r, a0) => { const m = Math.max(2, Math.round(r / 0.05)); for (let i = 0; i <= m; i++) { const t = a0 + i / m * PI / 2; o.push([x + r * Math.cos(t), y + r * Math.sin(t)]); } }; c(a - T, b - T, T, 0); c(-a + T, b - T, T, PI / 2); c(-a + B, -b + B, B, PI); c(a - B, -b + B, B, PI * 1.5); return even2(poly(o, 0.12), n); }
export const SHAPES = { round: [0.85, 0.35], square: [0.18, 0.16], dome: [1, 0.2], soft: [0.5, 0.5], egg: [1, 0.9], tall: [0.6, 0.25] };
export const shapeOf = (k, w, h, n) => k === 'trap' ? arch(w, h, 0.5, 0.3, n).map(([x, y]) => [x * mix(1.12, 0.82, (y + h / 2) / h), y]) : k === 'hex' ? even2(poly([[-0.5, 0.18], [-0.5, -0.32], [-0.3, -0.5], [0.3, -0.5], [0.5, -0.32], [0.5, 0.18], [0.24, 0.5], [-0.24, 0.5]].map(([x, y]) => [x * w, y * h]).reverse().reverse(), 0.1), n || 44) : arch(w, h, ...(SHAPES[k] || SHAPES.round), n);
// like plate, but a row can also draw together to its middle: [{ to: 0..1 }, z]; what is left is closed properly, dents and all
export function pile(q, rows) { q = simp(ccw(q)); const m = mul(q.reduce((a, p) => [a[0] + p[0], a[1] + p[1]], [0, 0]).concat(0), 1 / q.length), R = rows.map(([k, z]) => (typeof k === 'number' ? q.map(p => [m[0] + (p[0] - m[0]) * k, m[1] + (p[1] - m[1]) * k]) : k.to !== undefined ? q.map(p => [mix(p[0], m[0], k.to), mix(p[1], m[1], k.to)]) : k.in ? offset2(q, -k.in, 1.25) : q).map(p => [p[0], p[1], z])), s = loft(R, { capA: false, capB: false }), n = q.length; { let v = 0; for (let i = 0; i < s.f.length; i += 3) { const a = s.p[s.f[i]], b = s.p[s.f[i + 1]], c = s.p[s.f[i + 2]]; const N = cross(sub(b, a), sub(c, a)); v += N[0] * (a[0] - m[0]) + N[1] * (a[1] - m[1]); } if (v < 0) for (let i = 0; i < s.f.length; i += 3) [s.f[i + 1], s.f[i + 2]] = [s.f[i + 2], s.f[i + 1]]; }
  for (const [r, up2] of [[R[0], 0], [R[R.length - 1], 1]]) { const T = THREE.ShapeUtils.triangulateShape(r.map(p => new THREE.Vector2(p[0], p[1])), []), b = s.p.length; r.forEach(p => { s.p.push(p.slice()); s.uv.push([0.5, 0.5]); }); for (const [i, j, k] of T) { const a = r[i], c = r[j], e = r[k], cw = (c[0] - a[0]) * (e[1] - a[1]) - (c[1] - a[1]) * (e[0] - a[0]) < 0; (cw ? !up2 : up2) ? s.f.push(b + i, b + j, b + k) : s.f.push(b + i, b + k, b + j); } } void n; return s; }
// a picture wrapped round a body d deep: the front as it is, the sides folded back
export const wrap = (w, h, d, zoom = 1) => { const S = Math.max(w, h) + d * 1.2; return p => { const e = Math.max(0, d - p[2]) * 0.8; let [x, y] = p; if (Math.abs(x) / w >= Math.abs(y) / h) x += Math.sign(x) * e; else y += Math.sign(y) * e; return [0.5 + x / S * zoom, 0.5 - y / S * zoom]; }; };
export const flat = (w, h, cx = 0, cy = 0) => p => [0.5 + (p[0] - cx) / w, 0.5 - (p[1] - cy) / h];
export const turn = (s, a, o = [0, 0, 0]) => xf(s, p => { const x = p[0] - o[0], y = p[1] - o[1]; return [o[0] + x * Math.cos(a) - y * Math.sin(a), o[1] + x * Math.sin(a) + y * Math.cos(a), p[2]]; });
export const tiltX = (s, a, o = [0, 0, 0]) => xf(s, p => { const y = p[1] - o[1], z = p[2] - o[2]; return [p[0], o[1] + y * Math.cos(a) - z * Math.sin(a), o[2] + y * Math.sin(a) + z * Math.cos(a)]; });
export const turnY = (s, a, o = [0, 0, 0]) => xf(s, p => { const x = p[0] - o[0], z = p[2] - o[2]; return [o[0] + x * Math.cos(a) + z * Math.sin(a), p[1], o[2] - x * Math.sin(a) + z * Math.cos(a)]; });
export const up = (s, o = [0, 0, 0]) => place(s, o, [1, 0, 0], [0, 0, -1], [0, 1, 0]);   // its own z turned up
// a turned shape: [[radius, y]…]
export const lathe = (prof, n = 20, kz = 1) => { const N = Math.min(n, pick(Math.max(...prof.map(p => p[0])), [[0.07, 6], [0.13, 8], [0.26, 12], [0.42, 16], [9, 20]])); return soft(loft(prof.map(([r, y]) => circle(Math.max(r, 0.003), N).map(([a, b]) => [a, y, b * kz]))), Math.max(40, 360 / N + 6)); };
// path points and which way is out at each → frames
export const fr = (pts, outs, loop) => { const n = pts.length; return pts.map((o, i) => { const t = norm(sub(pts[loop ? (i + 1) % n : Math.min(n - 1, i + 1)], pts[loop ? (i + n - 1) % n : Math.max(0, i - 1)])); let a = Array.isArray(outs[0]) ? outs[i] : outs; a = norm(sub(a, mul(t, dot(a, t)))); return { o, t, a, b: cross(t, a) }; }); };
// a flat band along frames, w wide and t thick; its picture runs along it (u) and across it (v)
const SEC = [[0.5, 0.5], [-0.5, 0.5], [-0.5, -0.5], [0.5, -0.5]];
export const strip = (F, w, t, { loop, mid = 0, all = false } = {}) => { if (!all && F.length > 3) F = mainPoints(F.map(q => q.o), 0.007, loop).map(i => F[i]); const W = typeof w === 'function' ? w : () => w, n = F.length, L = [0]; for (let i = 1; i <= n; i++) L.push(L[i - 1] + len(sub(F[i % n].o, F[i - 1].o))); const T = loop ? L[n] : L[n - 1] || 1; return lay(loft(F.map((q, i) => SEC.map(([x, y]) => add(add(q.o, q.b, x * W(i / (n - 1))), q.a, y * t + mid))), { loop }), (p, uv, i) => { const r = Math.floor(i / 5); return r <= n - (loop ? 0 : 1) ? [L[r] / T, SEC[i % 5 % 4][0] + 0.5] : [uv[0], 0.5]; }); };

const cre = (q, e) => q.cr && !(e && e.c !== undefined) ? { ...e, c: q.cr } : e;
// ---------- the bench ----------
export function bench(o = {}) {
  const K = new Kit(), glass = new Kit(), moving = [], both = fn => { for (const k of [1, -1]) fn(k); }, B = { K, glass, moving, both, o };
  const M = Marks.now = { on: {}, base: {} }, P = (q, c, e) => K.add(q, c, cre(q, e)); const say = f => (B.P = f, f); say(P);
  B.on = to => ({ ...B, P: to });
  // a part that moves: how(…) is what tick() does with it. Its shapes are put where they stand on the piece
  B.mover = (at, how) => { const kit = new Kit(), m = { kit, at, ...how }; moving.push(m); m.P = (q, c, e) => kit.add(q, c, cre(q, e)); return m; };
  B.canvas = (at, sx, sy = sx, cx = 0, cy = 0, base) => { if (base) M.base[at] = base; M.on[at] = M.on[at] || []; return (B.cv = { at, sx, sy, cx, cy }); };
  B.mark = (fn, cv = B.cv) => { if (cv) M.on[cv.at].push({ cv, fn }); return !!cv; };
  B.lens = (q, w, h, cx = 0, cy = 0) => glass.add(lay(q, flat(w, h, cx, cy)), { at: 'lens' }, { l: 0 });
  // how far out the piece is at a spot, whatever it is made of so far
  // or, with far = -1, where its back is there; kits: which shapes count
  const probe = (x, y, far) => { let z = -9 * far, hit = false; for (const { s: q } of K.parts) { const p = q.p, F = q.f; for (let i = 0; i < F.length; i += 3) { const A = p[F[i]], C = p[F[i + 1]], D = p[F[i + 2]]; if ((A[0] > x && C[0] > x && D[0] > x) || (A[0] < x && C[0] < x && D[0] < x) || (A[1] > y && C[1] > y && D[1] > y) || (A[1] < y && C[1] < y && D[1] < y) || (hit && (A[2] - z) * far <= 0 && (C[2] - z) * far <= 0 && (D[2] - z) * far <= 0)) continue; const e = (C[1] - D[1]) * (A[0] - D[0]) + (D[0] - C[0]) * (A[1] - D[1]); if (Math.abs(e) < 1e-9) continue; const u = ((C[1] - D[1]) * (x - D[0]) + (D[0] - C[0]) * (y - D[1])) / e, v = ((D[1] - A[1]) * (x - D[0]) + (A[0] - D[0]) * (y - D[1])) / e; if (u < -1e-6 || v < -1e-6 || u + v > 1 + 1e-6) continue; const w = u * A[2] + v * C[2] + (1 - u - v) * D[2]; if (!hit || (w - z) * far > 0) z = w; hit = true; } } return hit ? z : null; };
  B.front = (x, y, none = 0) => { const z = probe(x, y, 1); return z === null ? none : z; };
  // where a strap can hold on to it at a height, on one side (s) and not further out than x: [x, y, how deep]
  B.hold = (s, x, y) => { for (let dy = 0; dy < 0.5; dy += 0.06) for (const yy of dy ? [y + dy * Math.sign(-y || 1)] : [y]) { let last = null; const L = []; for (let i = -14; i <= 14; i++) { const X = i * 0.06; const z = probe(X, yy, -1); if (z !== null) L.push([X, z]); } if (!L.length) continue; const E = s > 0 ? L[L.length - 1] : L[0]; last = E; let X = E[0] - s * 0.05; if (L.length < 3) X = E[0]; X = s > 0 ? Math.min(X, x) : Math.max(X, -x); const z = probe(X, yy, -1); void last; return [X, yy, (z ?? E[1]) + 0.045]; } return [s * x, y, 0.04]; };
  B.faces = (x, y, e = 0.05) => { const f = B.front, n = norm([-(f(x + e, y) - f(x - e, y)) / (2 * e), -(f(x, y + e) - f(x, y - e)) / (2 * e), 1]); return n[2] < 0.6 ? [0, 0, 1] : n; };
  B.pin = (q, x, y, c, e = {}, lift = 0) => { const n = B.faces(x, y); B.P(aim(q, add([x, y, B.front(x, y)], n, lift), n), c, e); };
  // ---- a body: an outline puffed out, its back flat on the panel ----
  B.pod = (q, d, c = { at: 'cloth' }, { r = 0.1, w, h, z = 0, ...e } = {}) => { const xs = q.map(p => p[0]), ys = q.map(p => p[1]), W = w || Math.max(...xs) - Math.min(...xs), H = h || Math.max(...ys) - Math.min(...ys), R = Math.min(r, d * 0.6), s = pile(q, [[{ in: R * 0.5 }, z], [{ in: 0 }, z + R * 0.8], [{ in: 0 }, z + d - R], [{ in: R * 0.3 }, z + d - R * 0.3], [{ in: R }, z + d], [{ to: 0.6 }, z + d + 0.018]]); if (c.at === 'cloth') { const S = Math.max(W, H) + (z + d) * 1.2; B.canvas('cloth', 1 / S); } B.P(typeof c === 'object' ? lay(s, wrap(W, H, z + d)) : s, c, { g: 0, c: 50, ...e }); };
  // piping round an outline at a depth
  B.pipe = (q, z, c = 'trim', r = 0.022, e = {}) => B.P(tube(q.map(p => [p[0], p[1], z]), r, 6, { loop: true, up: [0, 0, 1] }), c, { g: e.g ?? 1, l: 0.7 });
  // a zip along part of an outline (from, to: angles from its middle), on its rim at depth z
  B.zip = (q, z, a0, a1, w = 0.085, pull = 1, c = 'second') => { const N = normals2(q, 1.2), an = p => Math.atan2(p[1], p[0]), S = q.map((p, i) => ({ p, n: N[i], a: an(p) })).filter(v => v.a > a0 && v.a < a1).sort((x, y) => x.a - y.a); if (S.length < 3) return; B.P(strip(fr(S.map(v => [v.p[0], v.p[1], z]), S.map(v => norm([v.n[0], v.n[1], 0.001]))), w, 0.03), { at: 'zip' }, { g: 0, l: 0.5 }); if (pull) { const v = S[1]; B.pull(v.p[0] + v.n[0] * 0.03, v.p[1] + v.n[1] * 0.03, z + 0.02, c); } };
  B.zipLine = (x0, x1, y, z, c = 'second') => { const pts = Array.from({ length: 9 }, (_, i) => [mix(x0, x1, i / 8), y, z]); B.P(strip(fr(pts, [0, 0, 1]), 0.075, 0.026), { at: 'zip' }, { l: 0.5 }); if (c) B.pull(x0 + 0.05 * Math.sign(x1 - x0), y, z + 0.03, c); };
  B.pull = (x, y, z, c = 'second', k = 1) => { B.P(move(box(0.03 * k, 0.05 * k, 0.026), [x, y - 0.02, z]), 'metal', { g: 2, l: 0.6 }); B.P(move(box(0.06 * k, 0.13 * k, 0.03), [x, y - 0.1 * k, z]), c, { g: 1, l: 0.8 }); };
  B.buckle = (x, y, z, W = 0.14, H = 0.12, c = 'metal') => { B.P(move(tube(rrect(W, H, 0.026, 2).map(p => [p[0], p[1], 0]), 0.02, 6, { loop: true, up: [0, 0, 1] }), [x, y, z]), c, { g: c === 'metal' ? 2 : 1, l: 0.7 }); B.P(move(box(0.022, H * 0.9, 0.02, 0.005), [x, y, z + 0.012]), c, { g: 2, l: 0 }); };
  // a plastic clip, the kind on hiking packs
  B.clip = (x, y, z, k = 1, c = 'dark') => { B.P(move(box(0.13 * k, 0.1 * k, 0.045), [x, y, z]), c, { g: 1, l: 0.8 }); B.P(move(box(0.05 * k, 0.03, 0.052), [x, y - 0.052 * k, z]), 'second', { g: 1, l: 0.4 }); };
  B.bow = (at, s, c = 'second', c2 = c) => { for (const k of [1, -1]) { const q = xf(ball(0.5, 0.36, 0.2, 9, 5), p => add(at, [k * (p[0] + 0.45) * s * 0.62, p[1] * s * (0.5 + 0.75 * cl(p[0] + 0.5)) * 0.9, p[2] * s])); B.P(k < 0 ? flip(q) : q, c, { l: 0.85 }); const t = move(turn(box(0.15 * s, 0.36 * s, 0.05, 0.01), k * 0.45), add(at, [k * 0.12 * s, -0.22 * s, -0.02])); B.P(t, c, { l: 0.85 }); } B.P(move(ball(0.13 * s, 0.15 * s, 0.2 * s, 7, 5), at), c2, { l: 0.85 }); };
  B.tassel = (x, y, z, k = 0.9, c = 'second') => tasselOf((q, c2, e) => B.P(move(xf(q, p => mul(p, k)), [x, y, z]), c2 === 'metal' ? c2 : c, e), 0.07, 0.34, 0, 'second', 'metal');
  B.stud = (x, y, z, r = 0.03, c = 'metal') => B.P(move(ball(r, r, r * 0.7, 9, 5), [x, y, z]), c, { g: 2, l: 0.5 });
  // a loop to carry it by
  B.grab = (y, z, W = 0.16, c = 'trim', H = 0.13, r = 0.032) => B.P(tube(curve([[-W, y - 0.04, z], [-W * 0.95, y + H * 0.7, z], [-W * 0.4, y + H, z], [W * 0.4, y + H, z], [W * 0.95, y + H * 0.7, z], [W, y - 0.04, z]], 14), r, 7), c, { l: 0.85 });
  B.badge = (x, y, r = 0.16) => { let Z = B.front(x, y); for (const [a, b] of [[r, 0], [-r, 0], [0, r], [0, -r]]) Z = Math.max(Z, B.front(x + a * 0.8, y + b * 0.8) - 0.01); B.P(lay(move(pile(circle(r, 14), [[{ in: 0 }, -0.02], [{ in: 0 }, 0.022]]), [x, y, Z]), p => [0.5 + (p[0] - x) / (r * 1.96), 0.5 - (p[1] - y) / (r * 1.96)]), { at: 'badge' }, { l: 0.8 }); };
  B.motif = (k, x, y, r, c = 'second', g = 1) => { if (k === 'none') return; if (g < 2 && k !== 'bow' && B.cv) { B.mark((X, col) => { X.save(); X.translate(x, y); const q = OUT[k](r * 1.08); X.lineWidth = r * 0.24; X.strokeStyle = '#1f1a17'; X.beginPath(); q.forEach(p => X.lineTo(p[0], p[1])); X.closePath(); X.stroke(); fillOf(X, q, col(c)); if (k === 'flower') oval(X, 0, 0, r * 0.3, r * 0.3, col('eye')); X.restore(); }); return; } const z = B.front(x, y); if (k === 'bow') { B.bow([x, y, z + 0.05], r * 2.4, c, 'third'); return; } const q = k === 'heart' ? heart(r, 34) : k === 'star' ? soften(star(r * 1.15, r * 0.6, 5), 1, 0.08) : k === 'bolt' ? [[0.1, 0.52], [-0.3, -0.06], [-0.04, -0.06], [-0.16, -0.54], [0.32, 0.12], [0.05, 0.12], [0.3, 0.52]].map(v => mul([...v, 0], r * 1.9).slice(0, 2)) : flower(r, 6, 0.25, 48); if (k === 'bolt') { B.P(move(slab(q, 0.06, 0.018), [x, y, z - 0.01]), c, { g, c: 24 }); return; } B.P(move(plate(q, [[1, -0.04], [1, 0], [0.9, 0.05], [0.5, 0.078]]), [x, y, z]), c, { g, c: k === 'star' ? 24 : 45 }); if (k === 'flower') B.P(move(ball(r * 0.26, r * 0.26, 0.04, 12, 5), [x, y, z + 0.05]), 'eye', { l: 0.5 }); };
  // eyes and a mouth on whatever is there. ink: the cell they are drawn in
  B.face = (mood, x, y, k = 1, { gap = 0.15, ink = 'ink', cheeks = true, nose = null, mouthY = -0.045, big = 1 } = {}) => {
    if (B.cv) { B.mark((X, col) => paintFace(X, col, mood, x, y, k, { gap, ink, cheeks, nose, mouthY, big })); return; }
    const D = (q, dx, dy, c, e = {}, li = 0) => B.pin(xf(q, p => mul(p, k)), x + dx * k, y + dy * k, c, e, li);
    const arc = (dx, dy, r, a0, a1, w = 0.015, c = ink, ry = r) => { const pts = Array.from({ length: 9 }, (_, i) => { const a = mix(a0, a1, i / 8), px = x + (dx + Math.cos(a) * r) * k, py = y + (dy + Math.sin(a) * ry) * k; return [px, py, B.front(px, py) + 0.007]; }); B.P(tube(pts, w * k, 5), c, { l: 0 }); };
    both(s => { const shut = mood === 'sleepy' || (mood === 'wink' && s > 0); if (shut) arc(s * gap, 0.03, 0.055 * big, PI, TAU); else if (mood === 'happy') arc(s * gap, -0.01, 0.055 * big, 0, PI); else { D(ball(0.047 * big, 0.062 * big, 0.022, 12, 6), s * gap, 0.015, ink, { g: 1, l: 0 }); D(ball(0.017 * big, 0.02 * big, 0.01, 8, 4), s * gap + 0.016 * big, 0.04 * big, 'white', { l: 0 }, 0.016); if (mood === 'grumpy') { const a = [x + s * (gap - 0.075) * k, y + 0.075 * k * big], b = [x + s * (gap + 0.07) * k, y + 0.12 * k * big]; B.P(tube([0, 0.5, 1].map(t => { const p = [mix(a[0], b[0], t), mix(a[1], b[1], t)]; return [...p, B.front(...p) + 0.01]; }), 0.018 * k, 5), ink, { l: 0 }); } } if (cheeks) D(ball(0.045, 0.028, 0.012, 11, 4), s * (gap + 0.085 * big), -0.065, 'cheek', { l: 0 }); });
    if (nose) D(ball(0.036, 0.027, 0.024, 10, 5), 0, mouthY + 0.05, nose, { g: 1, l: 0.5 });
    if (mood === 'wow') D(ball(0.034, 0.044, 0.016, 11, 5), 0, mouthY - 0.04, ink, { l: 0 }); else if (mood === 'grumpy') arc(0, mouthY - 0.06, 0.045, 0, PI, 0.013, ink, 0.03); else if (mood === 'happy' || mood === 'tongue') { const q = [[-0.06, 0], [0.06, 0]]; for (let i = 1; i < 9; i++) { const a = -i / 9 * PI; q.push([Math.cos(a) * 0.06, Math.sin(a) * 0.066]); } D(slab(ccw(q), 0.016, 0.004), 0, mouthY, ink, { l: 0 }, 0.002); D(ball(0.03, 0.02, 0.01, 9, 4), 0, mouthY - 0.045, 'cheek', { l: 0 }, 0.018); } else if (nose) both(s => arc(s * 0.035, mouthY + 0.0, 0.035, PI, TAU, 0.011, ink, 0.028)); else arc(0, mouthY + 0.01, 0.05, PI, TAU, 0.013, ink, 0.036); };
  return B;
}

// ---------- on the body ----------
// how much bigger than hers the back is (his grows a lot wider than tall)
export const bigness = S => { const u = S.rest('upper_arm.L'); return cl(mix(1, Math.abs(u ? u[0] : 0.6) / 0.6, 0.55), 0.92, 1.62); };
/* the panel leaned on the back: w, h in the piece's own units, k its scale, drop: how far its top is under the shoulders.
   → { o, x, y, z, put(p), spot(p), k } */
export function seat(S, { w, h, k, drop = 0.1, gap = 0.012, lean = 0.42, low = null }) {
  const L = S.shoulder(1), R = S.shoulder(-1), top = Math.min(L[1], R[1]) - drop * k, H = h * k, W = w * k * 0.46, C = [], y0 = top - H; void low;
  for (let i = 0; i <= 12; i++) { const y = top - H * i / 12; let b = 9; for (let j = -4; j <= 4; j++) { const q = S.back(W * j / 4, y, 9); if (q < b) b = q; } if (b < 8) C.push([y, b - gap]); }
  if (!C.length) C.push([top, -0.4], [y0, -0.4]);
  // of all the slopes that clear it, the one that lies closest
  let best = [1e9, -0.5, 0]; for (let q = -lean; q <= lean; q += 0.03) { const z = Math.min(...C.map(([y, b]) => b - q * (y - top))), g = C.reduce((s, [y, b]) => s + Math.min(b - q * (y - top) - z, 0.5), 0) + Math.abs(q) * 0.7; if (g < best[0]) best = [g, z, q]; }
  const Y = norm([0, 1, best[2]]), X = [-1, 0, 0], Z = cross(X, Y), o = add([0, top, best[1]], Y, -H / 2), F = { o, x: X, y: Y, z: Z, k, top }; F.put = p => add(add(add(o, X, p[0] * k), Y, p[1] * k), Z, p[2] * k); F.back = p => { const d = sub(p, o); return [dot(d, X) / k, dot(d, Y) / k, dot(d, Z) / k]; }; return F;
}
const LOOP = (S, n, T, r, low) => { const m = norm(n), e2 = cross(m, norm(sub([0, 0, 1], mul(m, m[2])))); return belt(S, T, n, 0.055, r, w => T[1] + e2[1] * w[1] > low); };   // only what is above `low` counts: a strap runs under the arm, not round the hips
/* a strap from the piece's upper hold A (over the shoulder T, down the front, under the arm) to its lower hold D: both on the
   piece, in the body's space. side: which arm it goes round; n: the plane it runs in on the front */
export function strapPath(S, T, n, A, D, r, low) {
  const F = LOOP(S, n, T, r, low), N = F.length; let i0 = 0; F.forEach((q, i) => { if (len(sub(q.o, T)) < len(sub(F[i0].o, T))) i0 = i; });
  const d = F[(i0 + 3) % N].o[2] > F[(i0 + N - 3) % N].o[2] ? 1 : -1, at = i => F[((i0 + d * i) % N + N) % N], I = []; let a = 0; while (a > -N / 2 && at(a).a[2] > -0.55) a--; let b = 1; while (b < N && !(at(b).a[2] < -0.3 && b > 6)) b++;
  for (let i = a; i <= b; i++) I.push(at(i)); let P = I.map(q => q.o), O = I.map(q => q.a);
  const back = [0, 0, -1], join = (p, q, m) => Array.from({ length: m }, (_, i) => { const t = (i + 1) / (m + 1), v = lerp(p, q, t), z = S.back(v[0], v[1], 9); if (z < 8 && v[2] > z - r) v[2] = z - r; return v; });
  const m1 = Math.max(1, Math.round(len(sub(A, P[0])) / 0.05)), m2 = Math.max(1, Math.round(len(sub(D, P[P.length - 1])) / 0.05)), J1 = join(A, P[0], m1), J2 = join(P[P.length - 1], D, m2), o0 = O[0], o1 = O[O.length - 1];
  O = [back, ...J1.map((_, i) => norm(lerp(back, o0, (i + 1) / (m1 + 1)))), ...O, ...J2.map((_, i) => norm(lerp(o1, back, (i + 1) / (m2 + 1)))), back]; P = [A, ...J1, ...P, ...J2, D]; const own = [1, ...J1.map((_, i) => 1 - i / m1 * 0.9), ...I.map(() => 0), ...J2.map((_, i) => i / m2), 1];
  for (let k = 0; k < 5; k++) { P = P.map((p, i) => i && i < P.length - 1 ? mul(add(add(P[i - 1], P[i + 1]), p, 2), 0.25) : p); O = O.map((p, i) => i && i < O.length - 1 ? norm(add(add(O[i - 1], O[i + 1]), p, 1.5)) : p); }
  const from = m1 + 1, to = P.length - m2 - 1, keep = mainPoints(P, 0.011); for (const i of [from, to]) if (!keep.includes(i)) keep.push(i); keep.sort((a, b) => a - b); for (let i = keep.length - 1; i > 0; i--) if (keep[i] - keep[i - 1] > 7) keep.splice(i, 0, Math.round((keep[i] + keep[i - 1]) / 2)); const F2 = fr(P, O); for (let r = 0; r < 3; r++) for (let i = keep.length - 1; i > 0; i--) { const a = keep[i - 1], b = keep[i]; if (b - a > 1 && (dot(F2[a].b, F2[b].b) < 0.955 || dot(F2[a].a, F2[b].a) < 0.75)) keep.splice(i, 0, Math.round((a + b) / 2)); } const Q = keep.map(i => F2[i]); Q.own = keep.map(i => own[i]); Q.from = keep.indexOf(from); Q.to = keep.indexOf(to); return Q;
}
/* the straps of a piece. holds: { top: [x, y], low: [x, y] } on its panel. style: pad thin wide rope chest belt
   → { kit, at: spots, own: how much each spot belongs to the piece (0: to the body) } */
export function harness(S, F, holds, style, { r = 0.035, cell = { at: 'bstrap' }, across = 0, arms = null } = {}) {
  const K = new Kit(), at = [], own = [], g = (p, w = 0) => (at.push(p), own.push(w), at.length - 1), k = Math.min(1.35, F.k), sk = (Q, s, c, e) => { const G = Q.map((q, i) => g(q.o, Q.own ? Q.own[i] : 0)), per = s.p.length; return K.add(s, c, { ...e, group: v => { const m = s.ring; return G[Math.min(Q.length - 1, v < per - s.caps ? Math.floor(v / m) : v < per - s.caps / 2 ? 0 : Q.length - 1)]; } }); };
  // a band along a path whose points know which ring they are in
  const band = (Q, w, t, mid, c, e) => { const s = strip(Q, w, t, { mid, all: true }), m = 5; s.ring = m; s.caps = s.p.length - Q.length * m; sk(Q, s, c, { l: 0.7, c: 50, ...e }); }, rope = (Q, R, c, e) => { e = { c: 85, ...e }; const s = sweep(Q, typeof R === 'function' ? (i, t) => circle(R(t), 7) : circle(R, 5)); s.ring = (typeof R === 'function' ? 7 : 5) + 1; s.caps = s.p.length - Q.length * s.ring; sk(Q, s, c, { l: 0.85, c: 60, ...e }); };
  const set = (q, s, c, e, lift = 0.03) => K.add(place(s, add(q.o, q.a, lift), q.b, q.t, q.a), c, { ...e, group: g(q.o, 0) }), out = [];
  const lines = across ? [across] : [1, -1];
  for (const sg of lines) {
    const T = S.shoulder(sg), u = S.rest('upper_arm.L'), ux = Math.abs(u ? u[0] : 0.6); let n, D, A, low;
    if (across) { low = T[1] - 1.75; n = cross([-sg * Math.sin(0.8), -Math.cos(0.8), 0], [0, 0, 1]); A = F.put(holds.at(-sg, 'top')); D = F.put(holds.at(sg, 'low')); }
    else { T[0] = sg * mix(Math.abs(T[0]), ux, 0.12); const R = [sg * (ux + 0.02), T[1] - Math.max(0.9, 0.62 + ux * 0.45), 0]; low = R[1] - 0.12; n = cross(norm(sub(R, T)), [0, 0, 1]); A = F.put(holds.at(-sg, 'top')); D = F.put(holds.at(-sg, 'low')); }
    const Q = strapPath(S, T, n, A, D, r, low); out.push(Q); const N = Q.length, f = t => t * (N - 1), far = t => { const L = [0]; for (let i = Q.from + 1; i <= Q.to; i++) L.push(L[L.length - 1] + len(sub(Q[i].o, Q[i - 1].o))); let b = 0; L.forEach((v, i) => { if (Math.abs(v / L[L.length - 1] - t) < Math.abs(L[b] / L[L.length - 1] - t)) b = i; }); return Q.from + b; }; void f;
    if (arms) { rope(Q.slice(0, far(arms.to) + 1), t => 0.085 * k * (t > 0.9 ? 1.25 : 1), arms.cell, { g: 0 }); const q = Q[far(arms.to)]; K.add(place(ball(0.115 * k, 0.115 * k, 0.1 * k, 14, 8), add(q.o, q.a, 0.03), q.b, q.t, q.a), arms.cell, { group: g(q.o, 0) }); K.add(place(ball(0.055 * k, 0.05 * k, 0.03 * k, 10, 5), add(q.o, q.a, 0.115 * k), q.b, q.t, q.a), arms.pad || 'second', { l: 0.4, group: g(q.o, 0) }); continue; }
    if (style === 'rope') { rope(Q, 0.032 * k, cell === 'x' ? 'strap' : 'strap', { g: 0 }); continue; }
    const wide = style === 'wide' ? 0.24 : style === 'thin' ? 0.115 : across ? 0.17 : 0.19, thick = style === 'thin' ? 0.028 : 0.05;
    if (across || style === 'thin') { band(Q, wide * k, thick * 0.8, 0.012, cell); const q = Q[far(0.5)]; set(q, tube(rrect(wide * k * 1.35, wide * k * 0.95, 0.03, 2).map(p => [p[0], p[1], 0]), 0.022 * k, 6, { loop: true, up: [0, 0, 1] }), 'metal', { g: 2, l: 0.7 }, 0.03); set(q, box(0.022, wide * k * 0.95, 0.022, 0.006), 'metal', { g: 2, l: 0.4 }, 0.045); continue; }
    // padded down to the ribs, webbing from there on, a slider where they meet
    const cut = far(0.7), one = Object.assign(Q.slice(0, cut + 1), { own: Q.own.slice(0, cut + 1) }), two = Object.assign(Q.slice(cut - 1), { own: Q.own.slice(cut - 1) }); band(two, 0.085 * k, 0.026, 0.008, 'trim', { l: 0.7 }); band(one, t => wide * k * (t > 0.9 ? mix(1, 0.62, (t - 0.9) / 0.1) : 1), thick, 0.016, cell); set(Q[cut], tube(rrect(0.15 * k, 0.1 * k, 0.024, 2).map(p => [p[0], p[1], 0]), 0.02 * k, 6, { loop: true, up: [0, 0, 1] }), 'metal', { g: 2, l: 0.6 }, 0.03);
  }
  // across the chest between the two, and round the waist
  if (style === 'chest' && out.length === 2) { const pick = Q => { let b = null; const y = Math.min(S.shoulder(1)[1], S.shoulder(-1)[1]) - 0.42 * Math.max(1, k * 0.9); for (const q of Q) if (q.a[2] > 0.3 && (!b || Math.abs(q.o[1] - y) < Math.abs(b.o[1] - y))) b = q; return b; }, a = pick(out[0]), b = pick(out[1]); if (a && b) { const m = 15, y = (a.o[1] + b.o[1]) / 2; let z = Array.from({ length: m }, (_, i) => { const x = mix(a.o[0], b.o[0], i / (m - 1)); return Math.max(S.front(x, y + 0.04, -9), S.front(x, y, -9), S.front(x, y - 0.04, -9)) + r; }); z[0] = Math.max(z[0], a.o[2]); z[m - 1] = Math.max(z[m - 1], b.o[2]); for (let i = 1; i < m - 1; i++) for (let p = 0; p < i; p++) for (let q = i + 1; q < m; q++) z[i] = Math.max(z[i], mix(z[p], z[q], (i - p) / (q - p))); const pts = z.map((v, i) => [mix(a.o[0], b.o[0], i / (m - 1)), y, v + 0.02]), Q = fr(pts, pts.map((_, i) => norm([-(z[Math.min(m - 1, i + 1)] - z[Math.max(0, i - 1)]) / ((pts[Math.min(m - 1, i + 1)][0] - pts[Math.max(0, i - 1)][0]) || 1), 0, 1]))); band(Q, 0.085 * k, 0.026, 0.02, 'trim', { l: 0.7 }); const q = Q[m >> 1]; set(q, box(0.13 * k, 0.17 * k, 0.05, 0.016), 'dark', { g: 1, l: 0.8 }, 0.05); set(q, box(0.05 * k, 0.05 * k, 0.03, 0.01), 'second', { g: 1, l: 0.4 }, 0.08); } }
  if (style === 'belt') { const y = mix(S.belly().waist.y, S.belly().y, 0.12), W = belt(S, [0, y, (S.front(0, y, 0) + S.back(0, y, 0)) / 2], [0, 1, 0], 0.05, r, w => Math.hypot(w[0], w[1]) < 1.7), n = W.length; let i0 = 0; W.forEach((q, i) => { if (q.o[2] < W[i0].o[2]) i0 = i; }); const Q0 = Array.from({ length: n + 1 }, (_, i) => W[(i0 + i) % n]), Q = mainPoints(Q0.map(q => q.o), 0.012, false).map(i => Q0[i]); band(Q, 0.1 * k, 0.03, 0.012, 'trim', { l: 0.7 }); let f = Q[0]; for (const q of Q) if (q.a[2] > f.a[2] || (q.a[2] > 0.95 && Math.abs(q.o[0]) < Math.abs(f.o[0]))) f = q; set(f, box(0.14 * k, 0.17 * k, 0.05, 0.016), 'dark', { g: 1, l: 0.8 }, 0.045); set(f, box(0.05 * k, 0.06 * k, 0.03, 0.01), 'second', { g: 1, l: 0.4 }, 0.075); }
  return { kit: K, at, own, paths: out };
}
export { THREE, TAU, PI, cl, mix, ss, add, sub, mul, dot, cross, len, norm, lerp, circle, superE, rrect, poly, star, heart, flower, ccw, soften, offset2, normals2, scale2, loft, frames, sweep, gem, xf, place, lie, flip, move, mirror, aim, curve, lay, Kit, charm, tasselOf };
