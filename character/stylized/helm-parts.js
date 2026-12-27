/* The workbench a helmet is put together on, and the things that can go on any of them: straps, goggles, lamps, leaves, scarves,
   shields, plumes. Everything asks the mould where it is, so it fits every head and every bowl, and is pushed clear of it. */
import { TAU, PI, cl, mix, ss, add, sub, mul, dot, cross, len, norm, lerp, circle as circle0, rrect as rrect0, star, loft, tube as tube0, plate, slab, cone, xf, place, aim, mirror, curve, flip, outward, Kit } from './gear-kit.js';
import { round, swing, dirOf, wrap } from './helm-shell.js';
import { rngOf, n3 } from './helm-paint.js';
export const rad = a => a * PI / 180;
// The kit's shapes with only as many sides as show at this size. Anything finer (stitches, rivets, flaps, labels) is painted.
const sides = r => r < 0.03 ? 6 : r < 0.09 ? 8 : r < 0.14 ? 10 : 12;
const circle = (r, n = 12, ry = r, a0 = 0) => circle0(r, n <= 8 ? n : Math.min(n, sides(Math.max(r, ry))), ry, a0);
const rrect = (w, h, r, k = 2) => rrect0(w, h, r, Math.max(w, h) < 0.2 ? 1 : Math.min(k, 2));
const box = (w, h, d) => loft([-d / 2, d / 2].map(z => [[w / 2, h / 2, z], [-w / 2, h / 2, z], [-w / 2, -h / 2, z], [w / 2, -h / 2, z]]));
const ball = (rx, ry = rx, rz = rx, n = 8, m = 5) => { const s = Math.max(rx, ry, rz) < 0.045; n = Math.min(n, s ? 6 : 8); m = Math.min(m, s ? 4 : 5); return loft(Array.from({ length: m + 1 }, (_, i) => { const t = PI * cl(i / m, 0.02, 0.98); return circle0(Math.sin(t), n).map(([a, b]) => [a * rx, b * ry, Math.cos(t) * rz]); })); };
const cyl = (r, d, n = 8) => loft([-d / 2, d / 2].map(z => circle0(r, Math.min(n, sides(r))).map(a => [a[0], a[1], z])));
const tube = (path, r, n = 5, o) => tube0(path, r, Math.min(n, 5), o);

// ---------- painted things: on the bowl's own picture, each with a dark line round it, so they look laid on ----------
const INKC = '#1f1a17';
// a drawing at a spot of a picture (the bowl's, if none is named): fn(x, C) in studs, x along, y down
export function ink(B, f, y, fn, S = B.main) { (S.over = S.over || []).push((x, spot, C) => { for (const g of Math.abs(f) > 2.4 ? [f, f - Math.sign(f) * TAU] : [f]) { const q = spot(g, y); x.save(); x.translate(q.x, q.y); x.scale(q.sx, q.sy); fn(x, C); x.restore(); } }); }
export const shapeOn = (x, o, col, w = 0.01) => { x.beginPath(); o.forEach(([a, b], i) => i ? x.lineTo(a, -b) : x.moveTo(a, -b)); x.closePath(); x.lineJoin = 'round'; x.lineWidth = w * 2; x.strokeStyle = INKC; x.stroke(); x.fillStyle = col; x.fill(); };
export const dotOn = (x, a, b, r, col, shine = 0.45) => { x.beginPath(); x.arc(a, -b, r + 0.009, 0, TAU); x.fillStyle = INKC; x.fill(); x.beginPath(); x.arc(a, -b, r, 0, TAU); x.fillStyle = col; x.fill(); if (shine) { x.beginPath(); x.arc(a - r * 0.3, -b - r * 0.35, r * 0.42, 0, TAU); x.fillStyle = `rgba(255,255,255,${shine})`; x.fill(); } };
// a strap painted along [f, y] points
export function strapOn(B, pts, w, cell, { shine = 0.16, S = B.main } = {}) {
  (S.over = S.over || []).push((x, spot, C) => { const far = pts.some(p => Math.abs(p[0]) > PI - 0.3); for (const o of far ? [0, -TAU, TAU] : [0]) { const Q = pts.map(([f, y]) => spot(f + o, y)), n = Q.length, N = Q.map((q, i) => { const a = Q[Math.max(0, i - 1)], b = Q[Math.min(n - 1, i + 1)], dx = (b.x - a.x) / q.sx, dy = (b.y - a.y) / q.sy, l = Math.hypot(dx, dy) || 1; return [-dy / l * q.sx, dx / l * q.sy]; }), run = (h0, h1, c, e = 0) => { const at = (i, h) => x.lineTo(Q[i].x + N[i][0] * h + (i === 0 ? -e : i === n - 1 ? e : 0) * Q[i].sx * Math.sign(Q[n - 1].x - Q[0].x || 1), Q[i].y + N[i][1] * h); x.beginPath(); for (let i = 0; i < n; i++) at(i, h0); for (let i = n - 1; i >= 0; i--) at(i, h1); x.closePath(); x.fillStyle = c; x.fill(); }; run(-w / 2 - 0.01, w / 2 + 0.01, INKC, 0.01); run(-w / 2, w / 2, C[cell]); if (shine) { const up = N[0][1] > 0 ? 1 : -1; run(-w / 2 * up, -w * 0.18 * up, `rgba(255,255,255,${shine})`); } } });
}
export const ringPts = (y, n = 48, a = -PI, b = PI) => Array.from({ length: n + 1 }, (_, i) => { const f = mix(a, b, i / n); return [f, typeof y === 'function' ? y(wrap(f)) : y]; });
// a shape with a small picture on its front: fn(x, C) draws in 0..1 × 0..1; the sides take the picture's edge
export function pictured(B, s, w, h, px, py, fn) { const S = B.sheet(px, py, { base: 'main' }); S.draw = fn; const [X, Y, W, H] = S.rect; return { ...s, uv: s.p.map(p => [(X + 1 + cl(p[0] / w + 0.5) * (W - 2)) / 1024, (Y + 1 + cl(0.5 - p[1] / h) * (H - 2)) / 512]) }; }
// a small picture wrapped round a tube or a can: along it 0..1, round it 0..1
export function wrapped(B, s, px, py, fn) { const S = B.sheet(px, py, { base: 'main' }); S.draw = fn; const [X, Y, W, H] = S.rect; return { ...s, uv: s.uv.map(([u, v]) => [(X + 1 + u * (W - 2)) / 1024, (Y + 1 + v * (H - 2)) / 512]) }; }
export const ALL = { at: 'all' };

export class Bench {
  constructor(M, d, C, uvOf) { this.M = M; this.d = d; this.C = C; this.uvOf = uvOf; this.kit = new Kit(); this.glass = new Kit(); this.sheets = []; this.r = rngOf((d.rnd || 1) * 7919 + 13); this.X = 0; this.Y = 0; this.H = 0; this.cov = []; this.hood = false; this.face = true; this.shut = false; }
  pick(a) { return a[Math.floor(this.r() * a.length)]; }
  // a place on the picture (1024 × 488), with the colours of its lip and its inside
  sheet(w, h, fin, { lip = 'edge', ins = 'lining', un } = {}) { if (this.X + w > 1024) { this.X = 0; this.Y += this.H; this.H = 0; } if (this.Y + h > 488) { h = Math.max(24, 488 - this.Y); } const X = this.X, Y = this.Y, P = 3; this.X += w; this.H = Math.max(this.H, h); const S = { rect: [X, Y, w, h], fin, lip: this.uvOf(lip), ins: this.uvOf(ins), un: this.uvOf(un || ins), uv: (a, b) => [(X + P + a * (w - 2 * P)) / 1024, (Y + P + b * (h - 2 * P)) / 512] }; this.sheets.push(S); return S; }
  add(s, cell, o) { this.kit.add(s, cell, o); return this; }
  both(s, cell, o) { this.kit.add(s, cell, o); this.kit.add(mirror(s), cell, o); return this; }
  // the bowl itself
  bowl(sp, fin, { g = 1, w = 1024, h = 320, c = 44, lip, ins, un } = {}) {
    const M = this.M, W = fin.wear || {}, D = []; if (W.dent) { const r = rngOf(this.d.rnd * 31 + 7), n = Math.round(1 + W.dent * 6); for (let i = 0; i < n; i++) D.push({ f: (r() * 2 - 1) * (i % 2 ? 1.2 : 3), y: mix(M.brow + 0.1, M.top + 0.05, r()), r: 0.09 + 0.09 * r() * (0.6 + W.dent), k: 0.8 + r() * 0.6 }); }
    const gap = sp.gap ?? 0.06, own = sp.bump, spots = D.map(q => { const d = dirOf(q.f), R = 0.72; return [d[0] * R, q.y, d[2] * R]; }); if (D.length) sp = { ...sp, bump: (f, y, v) => { let z = own ? own(f, y, v) : 0; const d = dirOf(f), R = 0.72; for (let i = 0; i < D.length; i++) { const e = Math.hypot(d[0] * R - spots[i][0], y - spots[i][1], d[2] * R - spots[i][2]) / D[i].r; if (e < 1.2) z -= Math.min(0.05, gap * 0.6) * (1 - ss(0.2, 1.1, e)); } return z; } };
    const S = M.shell(sp), sh = this.sheet(w, h, fin, { lip, ins, un }); sh.P = S.P; sh.N = S.N; sh.F = S.F; sh.rows = S.rows; sh.arcTot = Math.max(...S.arc.map(a => a[a.length - 1])); fin.dents = D.map(q => { const a = M.at(q.f, q.y); return { p: sub(a.o, M.c), n: a.n, x: a.x, y: a.y, r: q.r, k: q.k }; });
    this.main = sh; this.add(M.solid(S, sh), { at: 'all' }, { g, c }); this.S = S; const [p, I] = M.tris(S.In, 0, S.rows); this.cov.push(sp.hole ? cutTris(S, sp.hole) : [p, I, 1]); if (S.nb) { const [p2, I2] = M.tris(S.In, S.rows, S.rows + S.nb); this.cov.push([p2, I2, 0]); } return S;
  }
  // a plate with the bowl's kind of picture on it; `map` moves it (a visor on its pins)
  plate(o, fin, { g = 1, w = 384, h = 96, c = 44, lip, ins, kit, cover = false } = {}) { const sh = this.sheet(w, h, fin, { lip, ins }); sh.patch = 1; const s = this.M.patch({ ...o, sheet: sh }); (kit || this.kit).add(s, { at: 'all' }, { g, c }); if (cover) this.cover(s); return s; }
  // anything that hides hair: its triangles
  cover(s, crown = 1) { const p = new Float32Array(s.p.length * 3); s.p.forEach((q, i) => { p[i * 3] = q[0] * 15; p[i * 3 + 1] = q[1] * 15; p[i * 3 + 2] = q[2] * 15; }); this.cov.push([p, s.f, crown]); }
}
function cutTris(S, hole) { const p = [], I = [], h = S.rows + 1, ok = []; S.In.forEach((c, i) => { for (let j = 0; j <= S.rows; j++) { p.push(c[j][0] * 15, c[j][1] * 15, c[j][2] * 15); ok.push(hole(S.F[i], S.P[i][j][1], S.P[i][j]) > 0); } }); for (let i = 0; i < S.cols; i++) for (let j = 0; j < S.rows; j++) { const a = i * h + j; for (const t of [[a, a + 1, a + h], [a + h, a + 1, a + h + 1]]) if (t.every(q => ok[q])) I.push(...t); } return [p, I, 1]; }

// ---------- small things ----------
// a frame at a spot, tipped: things stand on it along n
export const stand = (s, A, up = 0, turn = 0) => { const c = Math.cos(turn), q = Math.sin(turn), x = add(mul(A.x, c), A.y, q), y = add(mul(A.y, c), A.x, -q); return place(s, add(A.o, A.n, up), x, y, A.n); };
export const bolt = (B, f, y, r = 0.022, cell = 'metal') => ink(B, f, y, (x, C) => dotOn(x, 0, 0, r, C[cell]));
export const bolts = (B, f0, f1, n, y, r, cell) => { for (let i = 0; i < n; i++) { const f = n === 1 ? f0 : mix(f0, f1, i / (n - 1)); bolt(B, f, typeof y === 'function' ? y(f) : y, r, cell); } };
// where something hangs or runs when it leaves the bowl: on the bowl above the rim, on her face or hair below it
export function onOrOff(B, f, y, out = 0.02) { const M = B.M, r = M.rimY(f); if (y > r + 0.02) return M.at(f, y, out); return M.face(f, y, out); }

// ---------- chin straps ----------
// from the rim at f0 down her cheek, under her chin and up the other side
export function chinStrap(B, { f0 = rad(72), w = 0.055, cup = 0, cell = 'strap', y0 = null, low = -0.8, buckle = 1, back = 0 } = {}) {
  const M = B.M, n = 14, L = [], c = M.c, top = y0 ?? M.rimY(f0) + 0.04, R = M.reach(f0, top) || 0.6, e0 = Math.atan2(top - c[1], R); for (let i = 0; i <= n; i++) { const t = i / n * 2 - 1, a = Math.abs(t), f = Math.sign(t) * f0 * Math.pow(a, 0.62), e = mix(low, e0, Math.pow(a, 1.7)), o = M.skin(f, e, 0.018 + 0.02 * ss(0.8, 1, a)); L.push({ o, n: norm(sub(o, c)) }); }
  B.add(M.strip(L, w, 0.018), cell, { l: 0.8 }); const at = t => { const i = Math.round((t + 1) / 2 * n), q = L[i], T = norm(sub(L[Math.min(n, i + 1)].o, L[Math.max(0, i - 1)].o)); return { o: q.o, n: q.n, x: norm(cross(q.n, T)), y: T }; };
  if (cup) { const q = at(0), A = { o: q.o, n: q.n, x: [1, 0, 0], y: norm(cross(q.n, [1, 0, 0])) }; const cu = (r, k) => rrect(0.3 * r, 0.17 * r, 0.075 * r, 3).map(([x, y]) => [x, y, 0.02 + k - 0.5 * x * x]); const s = loft([cu(1, -0.02), cu(1, 0.012), cu(0.86, 0.026)], {}); B.add(stand(s, A), cup === 2 ? 'leather' : cell, { g: 0, l: 0.9 }); }
  if (buckle) for (const t of buckle === 2 ? [-0.55, 0.55] : [0.5]) { const q = at(t); B.add(stand(box(w * 1.35, 0.05, 0.03, 0.008), q, 0.018), 'gear', { g: 1, l: 0.8 }); }
  if (back) for (const sg of [1, -1]) { const fb = back, yb = M.rimY(fb) + 0.03, j = L[Math.round((sg * 0.52 + 1) / 2 * n)].o, P = []; for (let i = 0; i <= 5; i++) { const t = i / 5, f = mix(sg * fb, Math.atan2(j[0], j[2]), t), y = mix(yb, j[1], Math.pow(t, 0.8)), q = M.face(f, y, 0.014 + 0.008 * t); P.push(q); } B.add(M.strip(P, w * 0.85, 0.016), cell, { l: 0.8 }); }
  return L;
}
// the strap laid over the front of the bowl (how it is worn when it is not done up)
export function strapUp(B, { w = 0.05, cell = 'strap', y } = {}) { const M = B.M, yy = y ?? M.rimY(0) + 0.07, F = rad(82); strapOn(B, ringPts(f => mix(yy, M.rimY(F) + 0.03, (f / F) ** 2), 18, -F, F), w, cell); ink(B, rad(20), yy, (x, C) => shapeOn(x, [[-0.028, w * 0.7], [0.028, w * 0.7], [0.028, -w * 0.7], [-0.028, -w * 0.7]], C.metal)); }

// ---------- goggles ----------
// kind: wide (one lens), twin (two round cups), split (two flat panes), slim (a thin band); up on the bowl or down over her eyes
export function goggles(B, kind, up) {
  const M = B.M, d = B.d, y0 = up ? (up === true ? M.rimY(0) + 0.24 : up) : M.eye[1], F = kind === 'twin' ? rad(44) : kind === 'slim' ? rad(56) : rad(50), h = kind === 'slim' ? 0.095 : 0.135, outF = up ? 0.075 + (B.lift || 0) : 0.085;
  const surf = (f, y, o) => { if (up) return M.at(f, y, o).o; const r = Math.max(M.reach(f, y), M.reach(f * 0.8, y0)) + o, q = dirOf(f); return [q[0] * r, y, q[2] * r]; }, ex = f => 0.42 + 0.58 * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(f) / F, 7)), 0.5), hi = f => y0 + h * ex(f), lo = f => y0 - h * 0.92 * ex(f) + (up ? 0.3 : 1) * 0.065 * Math.exp(-((f / rad(9)) ** 2));
  const eye = M.eye[0], glassUV = (a, b, i = 0) => [i ? 0.02 + a * 0.46 : 0.02 + a * 0.46, 0.02 + b * 0.96];
  if (kind === 'twin') {
    for (const sg of [1, -1]) { const f = sg * Math.asin(cl(eye * 1.04 / Math.max(0.4, M.reach(0.3, M.eye[1])), 0, 0.6)), A = up ? M.at(f, y0) : { ...M.face(f, y0), y: [0, 1, 0] }, rr = 0.135, N = norm([A.n[0] * 0.7, A.n[1] * (up ? 1 : 0), A.n[2]]), X = norm(cross(A.y, N)), Q = { o: A.o, n: N, x: X, y: cross(N, X) };
      B.add(stand(plate(circle(rr, 18), [[1.12, -0.06], [1.14, 0.05]]), Q), 'pad', { l: 0.8 }); B.add(stand(plate(circle(rr, 18), [[1.0, 0.05], [1.02, 0.12], [0.84, 0.13]]), Q), 'frame', { g: 2 }); const s = stand(plate(circle(rr * 0.84, 16), [[1, 0.132], [0.55, 0.142]]), Q); s.uv = s.p.map(p => { const v = sub(p, Q.o); return glassUV(dot(v, Q.x) / rr / 1.75 + 0.5, 0.5 - dot(v, Q.y) / rr / 1.75); }); B.glass.add(s, { at: 'lens' }, { g: 0 }); }
    const a = up ? M.at(0, y0, 0.05) : M.face(0, y0, 0.055); B.add(stand(box(0.09, 0.04, 0.035, 0.01), a), 'metal', { g: 2 });
  } else {
    const fr = { uv: () => B.uvOf('frame'), lip: B.uvOf('frame'), ins: B.uvOf('pad') }, P0 = { f0: -F, f1: F, nf: 14, ny: 2, one: 1 };
    const s = M.patch({ ...P0, hi, lo, at: (f, y) => surf(f, y, outF), th: outF + 0.01, sheet: fr }); B.add(s, { at: 'all' }, { g: 1 });
    const k = kind === 'slim' ? 0.72 : 0.76, split = kind === 'split', lensAt = (a, b, i) => { const mid = (a + b) / 2, half = (b - a) / 2, e = f => Math.pow(Math.max(0, 1 - Math.pow(Math.abs(f - mid) / half, 6)), 0.3), sh = { uv: (u, v) => glassUV(u, v, i), lip: [0.7, 0.5], ins: [0.7, 0.5] }; const q = M.patch({ f0: a, f1: b, nf: split ? 6 : 12, ny: 2, hi: f => mix(y0, hi(f), k) * 1 * e(f) + y0 * (1 - e(f)), lo: f => mix(y0, lo(f), k) * e(f) + y0 * (1 - e(f)), at: (f, y) => surf(f, y, outF + 0.012 + 0.012 * e(f)), th: 0.01, one: 1, sheet: sh }); B.glass.add(q, { at: 'lens' }, { g: 0 }); };
    if (split) { lensAt(-F * 0.86, -rad(3), 0); lensAt(rad(3), F * 0.86, 0); } else lensAt(-F * 0.88, F * 0.88, 0);
  }
  // the strap: painted where it lies on the bowl, built where it runs down to her eyes
  const e0 = kind === 'twin' ? (up ? rad(25) : rad(34)) : F * 0.95, hy = f => { const g = wrap(f), k = Math.min(1, Math.min(f - e0, TAU - e0 - f) / (TAU - 2 * e0) * 5.5); return up ? Math.max(mix(y0, M.rimY(g) + 0.15, k * 0.75), M.rimY(g) + 0.05) : mix(y0, M.rimY(g) + 0.11, ss(0, 1, k)); };
  if (up) { strapOn(B, ringPts(0, 40, e0 * 0.9, TAU - e0 * 0.9).map(([f]) => [f, hy(cl(f, e0, TAU - e0))]), 0.075, 'gstrap'); for (const f of [e0 + 0.5, -e0 - 0.5]) ink(B, f, hy(f < 0 ? f + TAU : f), (x, C) => shapeOn(x, [[-0.026, 0.052], [0.026, 0.052], [0.026, -0.052], [-0.026, -0.052]], C.metal)); }
  else { const on = []; for (let i = 0; i <= 44; i++) { const f = mix(e0, TAU - e0, i / 44); if (hy(f) > M.rimY(wrap(f)) - 0.02) on.push([f, hy(f)]); } if (on.length > 1) strapOn(B, on, 0.075, 'gstrap'); for (const sg of [1, -1]) { const P = [], end = on.length ? on[0][0] + 0.08 : e0 + 0.6; for (let i = 0; i <= 4; i++) { const f = mix(e0, end, i / 4); P.push(M.face(sg * f, hy(f), 0.008)); } B.add(M.strip(P, 0.075, 0.018), 'gstrap', { l: 0.9 }); } }
  void d; if (!up) B.shut = true;
}

// ---------- a clear shield in front of her face, on two pins ----------
export function shield(B, up, { low = 0.0, tint = 0, high = null, f1 = rad(78), frame = 1 } = {}) {
  const M = B.M, y1 = high ?? M.rimY(0) + 0.12, y0 = M.chin + low, R = f => Math.max(M.reach(f, 0.3), M.reach(f, 0.6), M.reach(f, y1), M.star().rho(Math.sin(f), 0.3, Math.cos(f)) / 15) + 0.09, pin = [0, M.rimY(rad(80)) + 0.09, 0.06], a = up ? rad(72) : 0, mv = swing(pin, a), sh = { uv: (u, v) => [0.02 + u * 0.46, 0.02 + v * 0.96], lip: [0.7, 0.5], ins: [0.7, 0.5] };
  const lo = f => y0 + 0.3 * Math.pow(Math.abs(f) / f1, 3), hi = () => y1, at = (f, y) => { const r = R(f) + 0.02 * ss(0.8, 0, y), q = dirOf(f); return [q[0] * r, y, q[2] * r]; }; const s = M.patch({ f0: -f1, f1, nf: 12, ny: 4, hi, lo, at, th: 0.012, one: 1, sheet: sh, map: p => mv(p) }), cl2 = up ? M.clear(s, 0.03) : s; B.glass.add(cl2, { at: 'shield' }, { g: 0 }); void tint;
  if (frame) { const L = []; for (let i = 0; i <= 12; i++) { const f = mix(-f1, f1, i / 12), p = at(f, y1 - 0.02), n = norm([p[0], 0, p[2]]); L.push({ o: p, n }); } let r = M.strip(L, 0.06, 0.03); r = xf(r, mv); if (up) r = M.clear(r, 0.02); B.add(r, 'gear', { g: 1 }); }
  for (const sg of [1, -1]) { const A = M.at(sg * rad(82), pin[1]); B.add(stand(plate(circle(0.075, 14), [[1, -0.01], [1, 0.07], [0.7, 0.095]]), A), 'gear', { g: 1 }); }
  if (!up) B.shut = B.shut || false;
}

// ---------- leaves, strips of cloth, twigs ----------
export const leafShape = (l, w, bend = 0.25) => { const z = t => bend * l * t * t, o = [[0, 0], [0.5, 0.34], [0.38, 0.7], [0, 1], [-0.38, 0.7], [-0.5, 0.34]], p = o.map(([a, t]) => [a * w, t * l, z(t)]).concat([[0, 0.45 * l, z(0.45) + w * 0.16 + 0.004], [0, 0.45 * l, z(0.45) - 0.006]]), f = []; for (let i = 0; i < 6; i++) { const k = (i + 1) % 6; f.push(i, k, 6, k, i, 7); } return outward({ p, uv: p.map(() => [0, 0]), f }); };   // twelve triangles
export function leaves(B, n, { y = null, spread = 0.2, size = 1, strips = 0, cells = ['leaf', 'leaf2'] } = {}) {
  const M = B.M, r = B.r; for (let i = 0; i < n; i++) { const f = -PI + TAU * (i + r() * 0.8) / n, lo = M.rimY(f) + 0.08, yy = (y ?? lo) + r() * spread, A = M.at(f, yy), t = (r() - 0.5) * 2.4, l = (0.19 + r() * 0.1) * size, s = strips && r() < strips ? loft([0, 1].map(q => [[-0.018, 0], [0.018, 0], [0.018, 0.012], [-0.018, 0.012]].map(([a, b]) => [a + 0.02 * Math.sin(q * 5 + i), q * l * 1.1, b + q * q * l * 0.4]))) : leafShape(l, (0.13 + r() * 0.05) * size, 0.1 + r() * 0.2); const c = cells[Math.floor(r() * cells.length)]; B.add(M.clear(stand(s, A, 0.008, t), 0.008, null), c, { l: 0.75, c: 30 }); }
}

// ---------- cloth round her face ----------
export function balaclava(B, { eyes = 'band', cell = 'under', pat = null, make = 'knit' } = {}) {
  const M = B.M, yT = M.eye[1] + 0.3, e = M.eye, y0 = M.low - 0.13, sh = B.sheet(256, 72, { base: cell, make, pat, wear: {} }, { lip: cell + 'D', ins: cell + 'D' }); sh.patch = 0;
  const kx = cl(M.reach(PI / 2, e[1]) / Math.max(0.3, M.reach(0, e[1])) / 1.1, 0.9, 1.3), fe = [0, 0, 0, 0].reduce(q => Math.asin(cl(M.eyeX / Math.max(0.3, M.reach(q, e[1])), 0, 0.9)), 0.4), hole = (f, y) => { f /= kx; if (Math.abs(f) > 1.2) return 1; const x = f / 0.62, v = (y - e[1] - 0.01) / 0.15; if (eyes === 'two') { const a = Math.hypot((Math.abs(f) * kx - fe) / 0.27, v) - 1; return a; } if (eyes === 'face') { const up = M.m.tall ? e[1] + 0.27 : 0.86; return Math.hypot(f / 0.72, (y - (up + 0.14) / 2) / ((up - 0.14) / 2)) - 1; } return Math.pow(Math.abs(x), 4) + Math.pow(Math.abs(v), 4) - 1; };
  const s = M.patch({ f0: -PI, f1: PI, nf: 32, ny: 10, rim: 0, dense: t => { const u = t * 2 - 1; return 0.5 + 0.5 * Math.sign(u) * (0.72 * Math.abs(u) + 0.28 * Math.abs(u) ** 3); }, hi: f => Math.min(yT, M.rimY(f) + 0.06), lo: () => y0, at: (f, y, t) => { const k = ss(M.low + 0.12, M.low - 0.13, y), g = M.low - M.chin + 0.1, r = Math.max((M.reach(f, Math.max(y, g)) + 0.045) * (1 - 0.32 * k), M.reach(f, y) > 0.02 ? M.reach(f, y) + 0.045 + 0.03 * k : 0), q = dirOf(f); void t; return [q[0] * r, y, q[2] * r]; }, th: 0.014, one: 1, hole, sheet: sh }); B.add(s, { at: 'all' }, { g: 0 }); B.cover(s); B.hood = true;
}
export function scarf(B, { high = 0.4, cell = 'scarf', pat = { k: 'checks', cols: ['scarf', 'scarfB'] }, tail = 1 } = {}) {
  const M = B.M, o = B.d.rnd % 17, sh = B.sheet(384, 72, { base: cell, make: 'cloth', pat, wear: {}, noEdge: 1 }, { lip: cell, ins: cell + 'D' }), y0 = M.chin - 0.2, fold = (f, y) => 0.028 * Math.sin(y * 34 + 3 * Math.sin(f * 1.3 + o)) + 0.03 * n3(f * 2 + 9, y * 7, o);
  const s = M.patch({ f0: -PI, f1: PI, nf: 24, ny: 5, hi: f => M.chin + high * (0.62 + 0.38 * Math.cos(f)) + 0.03 * Math.sin(f * 3 + o), lo: () => y0, at: (f, y, t) => { const k = ss(0.05, -0.2, y), r = Math.max(M.reach(f, Math.max(0.1, y)), 0.45) + 0.05 + 0.05 * Math.sin(t * PI) + fold(f, y) - 0.1 * k, q = dirOf(f); return [q[0] * r, y, q[2] * r + 0.02]; }, th: 0.03, one: 1, sheet: sh }); B.add(s, { at: 'all' }, { g: 0, c: 60 });
  if (tail) { const A = M.face(rad(28), M.chin + 0.02, 0.09), L = [0, 1, 2, 3].map(i => { const t = i / 3; return { o: add(add(A.o, [0.05 * t, -0.34 * t, 0]), A.n, 0.02 + 0.03 * Math.sin(t * 4)), n: A.n }; }); B.add(M.strip(L, t => 0.1 + 0.1 * t, 0.025), 'scarfB', { l: 0.9 }); B.add(stand(ball(0.07, 0.06, 0.045, 10, 6), A, 0.02), cell, { l: 0.9 }); }
}
// a curtain behind her neck: cloth, leather, or rows of plates
export function neckFlap(B, { kind = 'cloth', f0 = rad(95), long = 0.42, cell = 'main', pat, wear, w = 0.0 } = {}) {
  const M = B.M, o = B.d.rnd % 13, out = f => Math.max(M.reach(f, M.rimY(f)), Math.hypot(...[0, 2].map(e => M.edge(f, 1).o[e])) - 0.045), y0 = f => M.rimY(f) - long * (0.75 + 0.25 * Math.sin((Math.abs(f) - f0) / (PI - f0) * PI / 2));
  if (kind === 'plates') { for (let k = 2; k >= 0; k--) { const h = long / 2.6, L = []; for (let i = 0; i <= 10; i++) { const f = f0 + (TAU - 2 * f0) * i / 10, g = wrap(f), y = M.rimY(g) - h * (k + 0.35), r = out(g) + 0.035 + 0.045 * k, q = dirOf(g); L.push({ o: [q[0] * r, y, q[2] * r], n: norm([q[0], 0.35, q[2]]) }); } const s = M.strip(L, h * 1.3, 0.022); B.add(s, k % 2 ? 'trim' : 'plateC', { g: 1 }); B.cover(s); } return; }
  // one piece round the back, the numbers running on past half a turn
  const T = B.sheet(256, 72, { base: cell, make: kind === 'leather' ? 'leather' : 'cloth', pat, wear: wear || {}, scale: B.d.psc ? B.d.psc / 100 : 1, off: o, lines: (f, p, ed) => ed > 0.022 && ed < 0.034 ? 0.8 : 0 }, { lip: 'edge', ins: 'lining' }); T.patch = 1; const s = M.patch({ f0, f1: TAU - f0, nf: 12, ny: 4, hi: f => M.rimY(f) + 0.05, lo: f => y0(wrap(f)), at: (f, y, t) => { const q = dirOf(f), g = wrap(f), r = Math.max(out(g), M.reach(g, Math.max(0.05, y)) + 0.03) + w * t + 0.11 * t * t + (kind === 'cloth' ? 0.024 * Math.sin(f * 6 + o) * t : 0); return [q[0] * r, y, q[2] * r]; }, th: 0.02, sheet: T }); B.add(s, { at: 'all' }, { g: 0 }); B.cover(s);
}
export { round, swing, dirOf, wrap, circle, rrect, star, loft, tube, plate, slab, box, ball, cyl, cone, xf, place, aim, mirror, curve, flip, add, sub, mul, dot, cross, len, norm, lerp, cl, mix, ss, TAU, PI, rngOf, n3, outward };
