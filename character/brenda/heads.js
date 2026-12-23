/* Her head shapes: one maker with named numbers, so every head can turn into every other one.
   Units are studs, y up from the bottom of the head (the neck joint is y 0), x to the side, z out of the face.
   The studio's own head is a round column 1.3 wide and 1.25 high; its hair and its face picture are drawn for that column.

   - make(P) a head from its numbers; carry(head) moves any point of the studio's hair to where it belongs on this head;
     blend(A, B, k) the numbers between two heads; points(head) FitCrown, FitTempleLeft ... (for whoever needs them).
   - HEADS is the list, SLIDE the sliders. What is saved in the character file is `headShape: { id, with, mix, fit }`: the head's
     name, the head it is mixed with and how much, and the sliders. No headShape: the studio's head, as before.
   - makeHeads(ctx) puts it into the page: three functions of the hidden studio (its head, its hair for the page, its hair for hats)
     answer for the head she has on, so hats, glasses, earrings, ears, blinking, saving the .glb work on it by themselves. */
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mx = (a, b, t) => a + (b - a) * t, sm = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };
const sp = (v, e) => Math.sign(v) * Math.pow(Math.abs(v), e), bell = (x, w) => Math.exp(-x * x / (w * w));
// a smooth curve through points that never overshoots
function curve(xs, ys) {
  const n = xs.length, d = [], m = []; for (let i = 0; i < n - 1; i++) d.push((ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i]));
  for (let i = 0; i < n; i++) m.push(i === 0 ? d[0] : i === n - 1 ? d[n - 2] : d[i - 1] * d[i] <= 0 ? 0 : 2 * d[i - 1] * d[i] / (d[i - 1] + d[i]));
  return x => { if (x <= xs[0]) return ys[0]; if (x >= xs[n - 1]) return ys[n - 1]; let i = 0; while (x > xs[i + 1]) i++; const h = xs[i + 1] - xs[i], t = (x - xs[i]) / h, t2 = t * t, t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * ys[i] + (t3 - 2 * t2 + t) * m[i] * h + (-2 * t3 + 3 * t2) * ys[i + 1] + (t3 - t2) * m[i + 1] * h; };
}
/* The numbers of a head. Widths are half widths; crown, cheek, jaw, chin are shares of the width at the temples */
const HER_NECK = { w: 0.225, f: 0.3, b: 0.12 };
export const BASE = {
  height: 1.27, width: 0.65, depth: 0.62, back: 0.62,          // how big: up, half across, out to the face, out to the back
  crown: 0.96, cheek: 1, jaw: 0.92, chin: 0.7,                 // the outline from the front, top to bottom
  yCrown: 0.88, yTemple: 0.62, yCheek: 0.4, yJaw: 0.2, yChin: 0.05,   // where those are (0 bottom, 1 top)
  top: 0.62, bottom: 0.6,                                      // how round the ends are (1 a ball, 0.3 a box)
  front: 2.5, rear: 2.2,                                       // the cut from above: 2 round, 4 nearly square
  chinOut: 0, chinDown: 0, chinWide: 0.2, jut: 0,              // the chin: out, down, how broad; the whole jaw standing forward of the neck
  cheeks: 0, cheekY: 0.34, cheekX: 0.62,                       // soft cheeks
  brow: 0, nape: 0.2, lean: 0,                                 // forehead forward, the back tucked in at the neck, the whole top leaning back
  notch: 0, bend: 0, facet: 0, drop: 0.03,                     // a dip on top, a bean's bend, flat faces, how far it sits down on the neck
  eyeY: 0.57, face: 1,                                          // the eyes' height (share), how big the face is drawn
  nose: 0, noseY: 0.4, noseWide: 0.1, ridge: 0, socket: 0, lips: 0,   // for the more human ones: nose (how far out, where its tip is, how wide), brow ridge, eye sockets, a muzzle
  neck: null,                                                  // the neck it stands on: { w, f, b } half across, to the front, to the back
  eyes: null, brows: null, mouth: null,                        // the face's own numbers (size, x apart, y down)
};
export const full = P => Object.assign({}, BASE, P);

export function make(P0, o = {}) {
  const P = full(P0), H = P.height, facet = P.facet > 0.5, fine = !!(P.nose || P.socket || P.ridge), C = o.cols || (facet ? 8 : fine ? 48 : 36), R = o.rows || (facet ? 6 : fine ? 40 : 26);
  const ys = [P.yChin, P.yJaw, P.yCheek, P.yTemple, P.yCrown], W = curve(ys, [P.chin, P.jaw, P.cheek, 1, P.crown]);
  const D = curve(ys, [P.chin, P.jaw, P.cheek, 1, P.crown].map(v => mx(1, v, 0.42)));
  const NK = P.neck || HER_NECK, nz = (NK.f - NK.b) / 2, nw = NK.w + 0.055, nd = (NK.f + NK.b) / 2 + 0.055; let jut = P.jut, plain = false;
  const mid = 0.5, surf = (th, s) => {   // th round from the face (0) over her left; s 0 bottom .. 1 top
    const ps = (s - 0.5) * Math.PI, up = ps >= 0, e = up ? P.top : P.bottom; let r = Math.pow(Math.max(0, Math.cos(ps)), e), h = mid + sp(Math.sin(ps), e) * 0.5;
    const sn = Math.sin(th), cs = Math.cos(th), f = cs > 0, k = 2 / (f ? P.front : P.rear), dir = [sp(sn, k), sp(cs, k)];
    let x = dir[0] * P.width * W(h) * r, z = dir[1] * (f ? P.depth * D(h) : P.back * mx(D(h), 1, 0.5)) * r, y = h * H;
    if (!f) { const t = 1 - sm(0, 0.34, h); z *= 1 - P.nape * t; y += P.nape * 0.22 * t * Math.min(1, -cs * 1.5) * (1 - h); }         // the skull rises toward the nape
    if (f) { const c = bell(sn * r * W(h) * P.width / P.chinWide, 1) * cs; z += P.chinOut * c * bell((h - 0.1) / 0.16, 1) * Math.min(1, r * 1.6); y -= P.chinDown * bell(sn * r * W(h) * P.width / (P.chinWide * 1.25), 1) * sm(0, 0.5, cs * r) * (1 - sm(0, 0.3, h)); }
    if (jut) z += jut * (1 - sm(0.05, 0.42, h)) * Math.min(1, r * 1.5) * (f ? 1 : 1 - Math.pow(-cs, 0.7));
    // round the sides and the back the jaw is never thinner than the neck, so the neck's edge never shows
    { const q = sm(-0.3, 0.3, -cs) * (1 - sm(0.12, 0.4, h)) * Math.min(1, r * 2.5), dz = z - nz, e = Math.hypot(x / nw, dz / nd); if (q > 0 && e > 1e-3 && e < 1) { const k = mx(1, 1 / e, q); x *= k; z = nz + dz * k; } }
    if (!plain && f) {
      const ax = Math.abs(x), yy = h;
      if (P.ridge) z += P.ridge * bell((yy - P.eyeY - 0.115 * P.face / H) / 0.045, 1) * sm(0.62, 0.2, ax / P.width) * cs;
      if (P.socket) z -= P.socket * bell((yy - P.eyeY + 0.02) / 0.075, 1) * bell((ax - 0.27 * P.face) / 0.17, 1) * cs;
      if (P.nose) { const t = (yy - P.noseY) * H, up = P.eyeY * H - P.noseY * H, v = t >= 0 ? Math.pow(1 - cl(t / up), 0.85) : Math.pow(1 - cl(-t / 0.1), 0.6), w = P.noseWide * mx(0.55, 1, v); z += P.nose * v * bell(x / w, 1); }
      if (P.lips) z += P.lips * bell((yy - P.noseY + 0.13) / 0.09, 1) * bell(x / 0.24, 1);
    }
    if (P.cheeks) { const a = Math.abs(th) - P.cheekX, b = bell(a, 0.42) * bell((h - P.cheekY) / 0.17, 1); x += Math.sign(sn) * P.cheeks * b * (0.35 + Math.abs(sn)); z += P.cheeks * 0.75 * b; y -= P.cheeks * 0.25 * b; }
    if (P.brow && f) z += P.brow * bell((h - 0.76) / 0.2, 1) * cs * r;
    if (P.notch) { const g = bell(x / 0.16, 1) * sm(0.6, 1, h); y -= P.notch * g; const l = bell((Math.abs(x) - 0.33) / 0.2, 1) * sm(0.6, 1, h); y += P.notch * 0.45 * l; }
    const q = h - 0.45; z -= P.lean * q; if (P.bend) z += P.bend * (q * q * 4 - 0.45);
    return [x, y - P.drop, z];
  };
  { const z0 = surf(0, 0.12)[2], need = NK.f + 0.085; if (z0 < need) jut += (need - z0) / Math.max(0.2, 1 - sm(0.05, 0.42, 0.1)); }   // the chin always stands clear of the neck
  const p = [], i = [], rows = [], dense = !!(P.nose || P.socket || P.ridge) && !facet;
  { // rows at even steps along the outline (front and side together), so flat tops and sharp chins get theirs
    const N = 400, len = [0]; let a = null; for (let k = 0; k <= N; k++) { const s = 0.5 - 0.5 * Math.cos(Math.PI * k / N), q = [surf(0, s), surf(Math.PI / 2, s)]; if (a) len.push(len[k - 1] + q.reduce((t, v, j) => t + Math.hypot(v[0] - a[j][0], v[1] - a[j][1], v[2] - a[j][2]), 0)); a = q; }
    for (let r = 0, k = 0; r <= R; r++) { const L = len[N] * r / R; while (k < N - 1 && len[k + 1] < L) k++; const f = (L - len[k]) / ((len[k + 1] - len[k]) || 1), t = (k + cl(f)) / N; rows.push(0.5 - 0.5 * Math.cos(Math.PI * t)); } }
  const turn = facet ? Math.PI / C : 0;
  rows.forEach(s => { for (let c = 0; c <= C; c++) { const u = (c / C - 0.5) * Math.PI * 2 + turn, th = dense ? u - 0.55 * Math.sin(u) : u; p.push(...surf(th, s)); } });
  for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) { const a = r * (C + 1) + c, b = a + 1, d = a + C + 1, e = d + 1; if (r) i.push(a, b, e); if (r < R - 1) i.push(a, e, d); else i.push(a, b, d); }
  if (facet) i.length = 0, (() => { for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) { const a = r * (C + 1) + c, b = a + 1, d = a + C + 1, e = d + 1; if ((r + c) % 2) { if (r) i.push(a, b, e); if (r < R - 1) i.push(a, e, d); } else { if (r) i.push(a, b, d); if (r < R - 1) i.push(b, e, d); } } })();
  let head = { P, p, i }; head.n = normals(p, i);
  // the face picture is laid on by walking over the surface from the point between the eyes, so nothing is stretched
  const eyeY = P.eyeY * H - P.drop; head.eyeY = eyeY; if (o.bare) return head;
  if (dense) { plain = true; const q = []; rows.forEach(s => { for (let c = 0; c <= C; c++) { const u = (c / C - 0.5) * Math.PI * 2; q.push(...surf(u - 0.55 * Math.sin(u), s)); } }); head.t = faceMap({ p: q, i }, eyeY, P.face); plain = false; } else head.t = faceMap(head, eyeY, P.face);   // the drawn face ignores the nose, or it would be pulled over it
  if (facet) { const q = { p: [], n: [], t: [], i: [] }; for (let t = 0; t < i.length; t += 3) { const v = [i[t], i[t + 1], i[t + 2]], A = v.map(k => [p[k * 3], p[k * 3 + 1], p[k * 3 + 2]]), n = nrm(cross(sub(A[1], A[0]), sub(A[2], A[0]))); const U = v.map(k => head.t[k * 2]), torn = Math.max(...U) - Math.min(...U) > 0.5;   // round the back the picture ends and starts again: only skin there
      v.forEach((k, j) => { q.p.push(...A[j]); q.n.push(...n); q.t.push(torn ? 0.004 : U[j], head.t[k * 2 + 1]); q.i.push(t + j); }); }
    head.smooth = { p, i, n: head.n }; Object.assign(head, q); }
  return head;
}
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], nrm = a => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
function normals(p, i) {
  const n = p.length / 3, m = new Map(), id = new Int32Array(n), A = []; for (let v = 0; v < n; v++) { const k = Math.round(p[v * 3] * 1e4) + ',' + Math.round(p[v * 3 + 1] * 1e4) + ',' + Math.round(p[v * 3 + 2] * 1e4); let j = m.get(k); if (j === undefined) { j = A.length; m.set(k, j); A.push([0, 0, 0]); } id[v] = j; }
  const V = k => [p[k * 3], p[k * 3 + 1], p[k * 3 + 2]]; for (let t = 0; t < i.length; t += 3) { const a = V(i[t]), f = cross(sub(V(i[t + 1]), a), sub(V(i[t + 2]), a)); for (let c = 0; c < 3; c++) { const q = A[id[i[t + c]]]; q[0] += f[0]; q[1] += f[1]; q[2] += f[2]; } }
  const out = []; for (let v = 0; v < n; v++) out.push(...nrm(A[id[v]])); return out;
}
// ---------- rays: how far out the head is ----------
function ray(h, o, d) { let best = 0; const { p, i } = h.smooth || h;
  for (let t = 0; t < i.length; t += 3) { const a = i[t] * 3, b = i[t + 1] * 3, c = i[t + 2] * 3, e1 = [p[b] - p[a], p[b + 1] - p[a + 1], p[b + 2] - p[a + 2]], e2 = [p[c] - p[a], p[c + 1] - p[a + 1], p[c + 2] - p[a + 2]], q = cross(d, e2), det = e1[0] * q[0] + e1[1] * q[1] + e1[2] * q[2]; if (Math.abs(det) < 1e-12) continue;
    const s = [o[0] - p[a], o[1] - p[a + 1], o[2] - p[a + 2]], u = (s[0] * q[0] + s[1] * q[1] + s[2] * q[2]) / det; if (u < -1e-4 || u > 1.0001) continue; const w = cross(s, e1), v = (d[0] * w[0] + d[1] * w[1] + d[2] * w[2]) / det; if (v < -1e-4 || u + v > 1.0001) continue; const x = (e2[0] * w[0] + e2[1] * w[1] + e2[2] * w[2]) / det; if (x > best) best = x; }
  return best; }
// ---------- the face ----------
const PX = 512, PY = 332, EYE_PX = 68, SX = 512 / (Math.PI * 2 * 0.65), SY = 164 / 1.25;   // the studio's picture: pixels a stud, the row the eyes are on
function faceMap(h, eyeY, k) {
  // straight ahead it is a flat picture; round the sides it follows the length of the surface, half and half
  const { p } = h, N = 48, prof = [], front = y => ray(h, [0, y, 0], [0, 0, 1]);
  let len = 0, last = null; const up = [[eyeY, 0]], dn = [[eyeY, 0]];
  for (const [list, dir] of [[up, 1], [dn, -1]]) { len = 0; last = [eyeY, front(eyeY)]; for (let j = 1; j <= 24; j++) { const y = eyeY + dir * j * 0.035, z = front(y); if (!z) break; len += Math.hypot(y - last[0], cl(z - last[1], -0.05, 0.05)); last = [y, z]; list.push([y, len * dir]); } }
  const vert = y => { const L = y >= eyeY ? up : dn; let j = 0; while (j < L.length - 1 && (y >= eyeY ? L[j + 1][0] < y : L[j + 1][0] > y)) j++; if (j >= L.length - 1) return L[L.length - 1][1] + (y - L[L.length - 1][0]) * 1.4; const f = (y - L[j][0]) / (L[j + 1][0] - L[j][0]); return mx(L[j][1], L[j + 1][1], f); };
  const rows = new Map(), side = y => { const key = Math.round(y / 0.05); let r = rows.get(key); if (!r) { const yy = cl(key * 0.05, eyeY - 0.62, eyeY + 0.3); r = [[0, 0]]; let a = null, s = 0; for (let j = 0; j <= N; j++) { const th = j / N * Math.PI * 0.62, q = ray(h, [0, yy, 0], [Math.sin(th), 0, Math.cos(th)]), b = [Math.sin(th) * q, Math.cos(th) * q]; if (a) { s += Math.hypot(b[0] - a[0], b[1] - a[1]); } a = b; r.push([th, s]); } rows.set(key, r); } return r; };
  const t = []; for (let v = 0; v < p.length; v += 3) { const x = p[v], y = p[v + 1], z = p[v + 2], th = Math.abs(Math.atan2(x, z)), r = side(y), f = cl(th / (Math.PI * 0.62) * N, 0, N), j = Math.min(N - 1, Math.floor(f)); let s = mx(r[j + 1][1], r[j + 2 > N ? N + 1 : j + 2][1], f - j); if (th > Math.PI * 0.6) s = 2;
    s = mx(Math.abs(x), s, 0.6) * Math.sign(x);
    t.push(cl((256 + s / k * SX) / PX, 0.004, 0.996), cl(EYE_PX - vert(y) / k * SY, 1.5, 162) / PY); }
  return t;
}
// ---------- the hair: every point of the studio's hair knows how far off the column it was; it is as far off this head ----------
const HR = 0.65, HB = 0.32, H1 = 1.25, EYE0 = 0.73;
const colR = y => y > H1 + 0.02 || y < -0.02 ? 0 : y > H1 - HB ? 0.33 + Math.sqrt(Math.max(0, HB * HB - (y - H1 + HB) ** 2)) : y < HB ? 0.33 + Math.sqrt(Math.max(0, HB * HB - (HB - y) ** 2)) : HR;
export function carry(h, o = {}) {
  const { P } = h, A = o.A || 72, B = o.B || 40; if (!(P.facet > 0.5)) h = { ...make(P, { cols: 28, rows: 20, bare: true }), eyeY: h.eyeY }; const top = ray(h, [0.013, 0.6, 0.017], [0, 1, 0]) + 0.6, k = P.face;
  const lift = P.hairline || 0, yMap = (() => { const xs = [0, 0.38, EYE0, 0.95, 1.27], y0 = -P.drop - P.chinDown * 0.5, e = h.eyeY, ys = [y0, 0, e, e + 0.21 * k + lift, top]; ys[1] = mx(y0, e, 0.52); if (ys[3] > top - 0.12) ys[3] = top - 0.12; const f = curve(xs, ys); return y => y < 0 ? y0 + y : y > 1.27 ? top + (y - 1.27) : f(y); })();
  const yc = yMap(0.8), c = [0, yc, 0];
  // the old column with its heights moved, seen from c
  const col = []; for (let j = 0; j <= 120; j++) { const y = 0.8 + 0.47 * j / 120; col.push([Math.min(colR(Math.min(y, 1.25)), HR), yMap(y)]); } col.push([0, yMap(1.27)]);
  const rhoM = new Float32Array(B + 1); for (let b = 0; b <= B; b++) { const f = b / B * Math.PI / 2, dx = Math.cos(f), dy = Math.sin(f); let best = 0; for (let j = 0; j < col.length - 1; j++) { const [x0, y0] = col[j], [x1, y1] = col[j + 1], Y0 = y0 - yc, Y1 = y1 - yc, ex = x1 - x0, ey = Y1 - Y0, D = dx * ey - dy * ex; if (Math.abs(D) < 1e-9) continue; const t = (x0 * ey - Y0 * ex) / D, u = (x0 * dy - Y0 * dx) / D; if (t > 0 && u >= -1e-3 && u <= 1.001) best = Math.max(best, t); } rhoM[b] = best || rhoM[b - 1] || HR; }
  // the same column with its hard top edge smoothed away: hair thickness is measured from this one, so it has no step on top
  const rhoS = new Float32Array(B + 1), hs = yMap(1.27) - yc; for (let b = 0; b <= B; b++) { const f = b / B * Math.PI / 2, e = o.round || 2.5; rhoS[b] = Math.pow(Math.pow(Math.cos(f) / HR, e) + Math.pow(Math.sin(f) / hs, e), -1 / e); }
  // this head from c: up (dome) and level by level below
  const dome = [], low = [], yLow = -0.15, L = B, dy = (yc - yLow) / L;
  for (let a = 0; a < A; a++) { const th = a / A * Math.PI * 2, s = Math.sin(th), q = Math.cos(th); const r = new Float32Array(B + 1); for (let b = 0; b <= B; b++) { const f = b / B * Math.PI / 2; r[b] = ray(h, c, [s * Math.cos(f), Math.sin(f), q * Math.cos(f)]); } dome.push(r);
    const l = new Float32Array(L + 1); for (let b = 0; b <= L; b++) l[b] = ray(h, [0, yc - b * dy, 0], [s, 0, q]); low.push(l); }
  // hair doesn't sink into dips, and it hangs from the widest place with a small pull inward
  const blur = (T, n, w) => { let S = T.map(r => r.slice()); for (let z = 0; z < w; z++) { const O = S.map(r => r.slice()); for (let a = 0; a < A; a++) for (let b = 0; b <= n; b++) S[a][b] = (O[a][b] * 2 + O[(a + 1) % A][b] + O[(a + A - 1) % A][b] + O[a][Math.min(n, b + 1)] + O[a][Math.max(0, b - 1)]) / 6; } return S; };
  const dB = blur(dome, B, 6).map((r, a) => r.map((v, b) => Math.max(v, dome[a][b])));
  const pull = P.hairPull == null ? 0.3 : P.hairPull, env = low.map(l => { const e = l.slice(); for (let b = 1; b <= L; b++) { const y = yc - b * dy; e[b] = Math.max(l[b], e[b - 1] - pull * dy * sm(-0.05, 0.25, y)); } return e; });
  const eB = blur(env, L, 6).map((r, a) => r.map((v, b) => Math.max(v, low[a][b]))); for (let a = 0; a < A; a++) { const j = dB[a][0] - eB[a][0]; for (let b = 0; b <= L; b++) eB[a][b] += j * (1 - sm(0, 8, b)); }
  const get = (T, n, a, b) => { a = (a / (Math.PI * 2) * A % A + A) % A; b = cl(b, 0, n - 1e-4); const i = Math.floor(a), j = Math.floor(b), f = a - i, g = b - j, u = T[i % A], v = T[(i + 1) % A]; return (u[j] * (1 - g) + u[j + 1] * g) * (1 - f) + (v[j] * (1 - g) + v[j + 1] * g) * f; };
  const near = d => d + 0.016 * sm(-0.05, -0.012, d) * (1 - sm(0.015, 0.06, d));   // hair that lies right on the skin is lifted off it a little, so no skin shows in its partings
  const map = (x, y, z) => {
    const Y = yMap(y), r = Math.hypot(x, z), th = Math.atan2(x, z);
    if (Y >= yc) { const rho = Math.hypot(r, Y - yc), f = Math.atan2(Y - yc, r) / (Math.PI / 2) * B, j = Math.min(B - 1, Math.floor(f)), d = near(rho - mx(rhoM[j], rhoM[j + 1], f - j)), n0 = get(dome, B, th, f), g = f / B * Math.PI / 2; let q;
      if (d > 0) q = Math.max(mx(n0, get(dB, B, th, f), cl(d / 0.02)) + mx(d, rho - mx(rhoS[j], rhoS[j + 1], f - j), sm(0, 0.03, d)), n0 + Math.min(d, 0.03)); else q = Math.max(0.02, n0 + d);
      return [Math.sin(th) * Math.cos(g) * q, yc + Math.sin(g) * q, Math.cos(th) * Math.cos(g) * q]; }
    const b = (yc - Y) / dy, real = colR(y), d = near(r - HR); let q;
    if (d >= 0) q = mx(get(low, L, th, b), get(eB, L, th, b), cl(d / 0.02)) + d; else if (real && r > real) q = get(eB, L, th, b) + d; else q = Math.max(0.02, get(low, L, th, b) + (y > 0.05 ? r - real : d));
    return [Math.sin(th) * q, Y, Math.cos(th) * q];
  };
  map.yMap = yMap; map.top = top; return map;
}
// ---------- between two heads ----------
export function blend(A, B, k) { A = full(A); B = full(B); const o = {}; for (const q in A) { const a = A[q], b = B[q]; o[q] = typeof a === 'number' && typeof b === 'number' ? mx(a, b, k) : a && b && typeof a === 'object' ? blendO(a, b, k) : k < 0.5 ? a : b; } return o; }
const blendO = (a, b, k) => { const o = {}; for (const q of new Set([...Object.keys(a), ...Object.keys(b)])) { const d = q === 'y' ? 0 : 1; o[q] = mx(a[q] ?? d, b[q] ?? d, k); } return o; };
// ---------- where things sit ----------
export function points(h) {
  const { P } = h, e = h.eyeY, side = (y, s, z = 0) => { const q = ray(h, [0, y, z], [s, 0, 0]); return [s * q, y, z]; }, f = y => ray(h, [0, y, 0], [0, 0, 1]), earY = e - 0.09 * P.face, z = -0.06, t = ray(h, [0.013, 0.5, -0.05], [0, 1, 0]) + 0.5;
  return { FitCrown: [0, t, -0.05], FitTempleLeft: side(e, 1, 0.18), FitTempleRight: side(e, -1, 0.18), FitEarLeft: side(earY, 1, z), FitEarRight: side(earY, -1, z), FitLobeLeft: side(earY - 0.17, 1, z), FitLobeRight: side(earY - 0.17, -1, z), FitEyes: [0, e, f(e)], FitBridge: [0, e - 0.03, f(e - 0.03)] };
}
// what the hats' maker calls the brow, the ears, the top (hats.js MARKS, 15 to a stud), and where the drawn eyes are
export function marks(h) { const e = h.eyeY, k = h.P.face, f = y => ray(h, [0, y, 0], [0, 0, 1]) * 15, b = e + 0.16 * k, t = (ray(h, [0.013, 0.5, 0.017], [0, 1, 0]) + 0.5) * 15; return { brow: b * 15, browZ: f(b), ear: (e + 0.01) * 15, earZ: 0, top: t, chin: -h.P.drop * 15, eye: [4 * k, (e - 0.06) * 15, f(e)], c: [0, (e - 0.06) * 15, 0] }; }
// where a spot of the face picture has landed on the head: { x, y } (the middle of her left eye, for glasses)
export function faceSpot(h, px, py) { const T = h.t, p = h.p, u = px / PX, v = py / PY; for (let k = 0; k < h.i.length; k += 3) { const [a, b, c] = [h.i[k], h.i[k + 1], h.i[k + 2]], ax = T[a * 2], ay = T[a * 2 + 1], bx = T[b * 2] - ax, by = T[b * 2 + 1] - ay, cx = T[c * 2] - ax, cy = T[c * 2 + 1] - ay, D = bx * cy - by * cx; if (Math.abs(D) < 1e-9) continue; const s = ((u - ax) * cy - (v - ay) * cx) / D, t = (bx * (v - ay) - by * (u - ax)) / D; if (s < -1e-3 || t < -1e-3 || s + t > 1.001) continue; const q = j => p[a * 3 + j] * (1 - s - t) + p[b * 3 + j] * s + p[c * 3 + j] * t; if (q(2) > 0) return { x: q(0), y: q(1) }; } return null; }
// ---------- the heads ----------
// id, name, numbers. The studio's own head is not in here: it is what she has when none of these is on.
export const HEADS = [
  ['egg', 'Egg', { jut: 0.08, height: 1.46, width: 0.64, depth: 0.6, back: 0.68, crown: 0.93, cheek: 0.95, jaw: 0.77, chin: 0.56, top: 0.92, bottom: 0.76, front: 2.1, yTemple: 0.64, eyeY: 0.53, face: 1.02, drop: 0.13, hairline: 0.06, brow: 0.03 }],
  ['heart', 'Heart', { jut: 0.17, height: 1.42, width: 0.8, depth: 0.64, back: 0.7, crown: 0.98, cheek: 0.86, jaw: 0.56, chin: 0.36, yTemple: 0.64, yCheek: 0.42, top: 0.78, bottom: 0.66, front: 2.2, notch: 0.08, chinDown: 0.07, chinWide: 0.17, chinOut: 0.06, brow: 0.03, eyeY: 0.52, face: 1.06, eyes: { size: 1.12, x: 1.04 }, mouth: { size: 0.9, y: 3 }, hairline: 0.06, drop: 0.1 }],
  ['cheeks', 'Soft cheeks', { height: 1.34, width: 0.65, depth: 0.6, back: 0.64, crown: 0.95, cheek: 1.02, jaw: 0.9, chin: 0.52, top: 0.88, bottom: 0.8, front: 2.1, cheeks: 0.155, cheekY: 0.3, cheekX: 0.95, eyeY: 0.56, face: 1, eyes: { size: 1.08, x: 1.06 }, hairline: 0.07, drop: 0.1 }],
  ['sharp', 'Sharp chin', { jut: 0.18, height: 1.46, width: 0.65, depth: 0.58, back: 0.68, crown: 0.92, cheek: 1, jaw: 0.66, chin: 0.34, yTemple: 0.64, yCheek: 0.44, yJaw: 0.2, top: 0.82, bottom: 0.62, front: 2.5, cheeks: 0.05, cheekY: 0.42, cheekX: 0.8, chinDown: 0.1, chinOut: 0.09, chinWide: 0.13, eyeY: 0.56, face: 1, drop: 0.08, hairline: 0.07, brows: { y: 14 } }],
  ['jaw', 'Square jaw', { height: 1.46, width: 0.62, depth: 0.58, back: 0.64, crown: 0.95, cheek: 1, jaw: 1.07, chin: 0.9, yChin: 0.03, yJaw: 0.17, yCheek: 0.42, top: 0.7, bottom: 0.28, front: 3.4, rear: 2.4, chinOut: 0.16, chinWide: 0.25, chinDown: 0.04, brow: 0.05, eyeY: 0.6, face: 0.97, mouth: { y: 10, size: 1.1 }, brows: { y: 6 }, hairline: 0.13, drop: 0.06 }],
  ['pill', 'Wide pill', { height: 1.14, width: 0.9, depth: 0.62, back: 0.64, crown: 0.95, cheek: 1, jaw: 0.95, chin: 0.82, top: 0.8, bottom: 0.72, front: 2.4, yTemple: 0.56, eyeY: 0.56, face: 1.06, eyes: { x: 1.3 }, brows: { x: 1.3 }, hairline: 0.03, drop: 0.05 }],
  ['bean', 'Bean', { height: 1.5, width: 0.54, depth: 0.52, back: 0.56, crown: 1, cheek: 0.97, jaw: 1, chin: 0.84, top: 0.9, bottom: 0.76, front: 2.1, bend: 0.34, eyeY: 0.57, face: 0.9, nape: 0, drop: 0.08, hairline: 0.08 }],
  ['pear', 'Pear', { height: 1.38, width: 0.53, depth: 0.56, back: 0.6, crown: 0.84, cheek: 1.28, jaw: 1.42, chin: 1.14, top: 0.95, bottom: 0.62, front: 2.2, yCheek: 0.42, yJaw: 0.24, eyeY: 0.6, face: 0.94, hairline: 0.13, mouth: { size: 1.1, y: 6 }, drop: 0.05 }],
  ['box', 'Rounded box', { height: 1.28, width: 0.7, depth: 0.6, back: 0.62, crown: 1, cheek: 1, jaw: 1, chin: 0.98, top: 0.34, bottom: 0.32, front: 4.6, rear: 4, eyeY: 0.56, face: 1.06, nape: 0, hairline: 0.04 }],
  ['capsule', 'Tall capsule', { height: 1.7, width: 0.51, depth: 0.52, back: 0.55, crown: 1, cheek: 1, jaw: 1, chin: 0.94, top: 0.62, bottom: 0.6, front: 2.2, eyeY: 0.57, face: 0.88, hairline: 0.12, mouth: { y: 8 } }],
  ['flat', 'Flat top', { height: 1.42, width: 0.65, depth: 0.58, back: 0.6, crown: 1.17, cheek: 0.93, jaw: 0.88, chin: 0.74, yCrown: 0.93, top: 0.2, bottom: 0.42, front: 3.4, rear: 3, brow: 0.07, eyeY: 0.53, face: 1, chinOut: 0.05, chinWide: 0.26, hairline: 0.06, drop: 0.05 }],
  ['brain', 'Big brain', { jut: 0.14, height: 1.58, width: 0.83, depth: 0.7, back: 0.8, crown: 0.99, cheek: 0.72, jaw: 0.5, chin: 0.38, yTemple: 0.66, yCheek: 0.38, yJaw: 0.18, top: 0.95, bottom: 0.64, front: 2.1, brow: 0.06, eyeY: 0.45, face: 1, eyes: { size: 1.2, x: 1.05 }, mouth: { y: 8, size: 0.8 }, hairline: 0.12, drop: 0.09 }],
  ['stone', 'Cut stone', { height: 1.4, width: 0.72, depth: 0.66, back: 0.68, crown: 0.84, cheek: 1, jaw: 0.84, chin: 0.56, top: 0.7, bottom: 0.52, front: 2.4, facet: 1, eyeY: 0.56, face: 1.02, drop: 0.08, hairline: 0.06 }],
  ['almond', 'Almond', { jut: 0.16, height: 1.5, width: 0.59, depth: 0.58, back: 0.72, crown: 0.86, cheek: 1.02, jaw: 0.76, chin: 0.42, yTemple: 0.6, yCheek: 0.44, top: 0.95, bottom: 0.7, front: 2.2, lean: 0.2, chinWide: 0.15, chinDown: 0.07, chinOut: 0.05, eyeY: 0.55, face: 0.96, drop: 0.1, hairline: 0.08, brows: { y: 6 } }],
  ['gumdrop', 'Gumdrop', { height: 1.56, width: 0.67, depth: 0.6, back: 0.63, crown: 0.62, cheek: 1.14, jaw: 1.06, chin: 0.76, yCrown: 0.84, yTemple: 0.6, yCheek: 0.36, top: 1.1, bottom: 0.7, front: 2.1, eyeY: 0.48, face: 1.05, drop: 0.08, hairline: 0.08 }],
  ['bigchin', 'Big chin', { height: 1.52, width: 0.57, depth: 0.56, back: 0.63, crown: 0.95, cheek: 0.98, jaw: 1, chin: 0.92, yJaw: 0.18, top: 0.8, bottom: 0.52, front: 2.7, chinOut: 0.2, chinWide: 0.25, chinDown: 0.05, eyeY: 0.66, face: 0.92, hairline: 0.08, drop: 0.05 }],
/*MORE*/
];
const BY = Object.fromEntries(HEADS.map(h => [h[0], h]));

// ---------- the sliders ----------
// each goes from -100 to 100, 0 is the head as it was drawn; how far a slider goes is a share of the head's own number
export const SLIDE = [
  ['tall', 'Height', (P, v) => { P.height *= 1 + 0.25 * v; }],
  ['wide', 'Width', (P, v) => { P.width *= 1 + 0.25 * v; P.depth *= 1 + 0.08 * v; P.back *= 1 + 0.08 * v; }],
  ['top', 'Top', (P, v) => { P.crown = cl(P.crown + 0.28 * v, 0.45, 1.35); }],
  ['cheeks', 'Cheeks', (P, v) => { P.cheek += 0.1 * v; P.cheeks = Math.max(-0.05, P.cheeks + (v > 0 ? 0.13 : 0.08) * v); }],
  ['jaw', 'Jaw', (P, v) => { P.jaw = cl(P.jaw + 0.28 * v, 0.4, 1.6); }],
  ['chin', 'Chin width', (P, v) => { P.chin = cl(P.chin + 0.3 * v, 0.26, 1.4); P.chinWide = cl(P.chinWide * (1 + 0.4 * v), 0.1, 0.4); }],
  ['long', 'Chin length', (P, v) => { P.chinDown = Math.max(0, P.chinDown + 0.1 * v); P.chinOut = Math.max(0, P.chinOut + 0.12 * v); P.height *= 1 + 0.05 * v; }],
  ['round', 'Roundness', (P, v) => { for (const k of ['top', 'bottom']) P[k] = cl(P[k] + (v > 0 ? 1 - P[k] : P[k] - 0.25) * v * 0.9, 0.18, 1.15); for (const k of ['front', 'rear']) P[k] = cl(v > 0 ? mx(P[k], 2, v * 0.9) : P[k] - 2.4 * v, 1.9, 6); }],
  ['face', 'Face size', (P, v) => { P.face *= 1 + 0.22 * v; }],
  ['eyes', 'Face height', (P, v) => { P.eyeY = cl(P.eyeY + 0.09 * v, 0.36, 0.74); }],
];
const DEF = { kind: 'grug-head', version: 1 };
const clean = d => { if (!d || !BY[d.id]) return null; const o = { ...DEF, id: d.id }; if (BY[d.with] && d.with !== d.id && +d.mix > 0) { o.with = d.with; o.mix = cl(Math.round(+d.mix), 0, 100); } for (const [k] of SLIDE) { const v = cl(Math.round(+(d.fit || {})[k] || 0), -100, 100); if (v) (o.fit = o.fit || {})[k] = v; } return o; };
export function numbers(d, neck) {   // a head as it is saved, to the maker's numbers
  let P = full(BY[d.id][2]); if (d.with && d.mix) P = blend(BY[d.id][2], BY[d.with][2], d.mix / 100); P = { ...P }; for (const [k, , f] of SLIDE) { const v = (d.fit || {})[k]; if (v) f(P, v / 100); } if (neck) P.neck = neck; return P;
}

export function makeHeads(ctx) {
  const { THREE, el, state, getFrame, renderer, ramp, outlineMat } = ctx;
  let cur = null, was = null, key = '', built = null, map = null, mapKey = '', neck = null, W = null, C = null, headNow = null, faceMine = false;
  const INK = 0.017;   // the ink line round these heads, in studs: as thick as the body's
  // the head as it is now: made once for its numbers, the hair's map once for the head and the roundness of the hair
  function now() { if (!cur) return null; const P = numbers(cur, neck), k = JSON.stringify(P); if (k !== key) { key = k; built = make(P); mapKey = ''; } return built; }
  function carrier() { const h = now(), s = C.CH.hair, round = s && s.round || 2.5, k = key + round; if (k !== mapKey) { mapKey = k; map = carry(h, { round }); } return map; }

  // ---------- in the hidden studio: three of its functions answer for this head, the rest of the page never knows ----------
  function install() {
    W = getFrame(); C = W && W.__creator; if (!C || was) return; was = { head: W.roundHeadGeo, hair: W.hairExport, geo: C.hairGeo };
    const plain = f => { const h = C.CH.head; C.CH.head = 0; try { return f(); } finally { C.CH.head = h; } };   // the studio's own shapes keep out of it
    const moved = (g, p, y0) => { const m = carrier(), q = new Array(p.length); for (let v = 0; v < p.length; v += 3) { const r = m(p[v], p[v + 1] - y0, p[v + 2]); q[v] = r[0]; q[v + 1] = r[1] + y0; q[v + 2] = r[2]; } return q; };
    W.roundHeadGeo = function (H) { const h = now(); if (!h) return was.head(H); return { p: h.p.map((v, i) => i % 3 === 1 ? v + 4 : v), n: h.n.slice(), t: h.t.slice(), i: h.i.slice() }; };
    W.roundHeadGeo.force = null;
    W.hairExport = () => { if (!now()) return was.hair(); const g = plain(was.hair); if (!g) return g; const c = split(g.pos, g.idx), u = scalp(g.pos, g.idx), n0 = c.p.length / 3; c.p.push(...u.p); for (const v of u.i) c.i.push(v + n0); const q = moved(g, c.p, 0); return Object.assign({}, g, { pos: new Float32Array(q), nor: new Float32Array(normals(q, c.i)), idx: new g.idx.constructor(c.i) }); };
    C.hairGeo = s => { if (!now()) return was.geo(s); const g = plain(() => was.geo(s)); if (!g) return g; const p = moved(g, g.p, 4); return Object.assign({}, g, { p, n: normals(p, g.i) }); };
  }
  // long straight edges of the hair cut in two until they can follow a round head (every triangle at an edge cuts it in the same place)
  function split(p, idx, L = 0.11) {
    p = Array.from(p); let I = Array.from(idx); const mid = new Map();
    const long = (a, b) => { const x = p[a * 3] - p[b * 3], y = p[a * 3 + 1] - p[b * 3 + 1], z = p[a * 3 + 2] - p[b * 3 + 2], l = x * x + y * y + z * z; return l > L * L && Math.max(p[a * 3 + 1], p[b * 3 + 1]) > -0.1 ? l : 0; };
    const cut = (a, b) => { if (a > b) [a, b] = [b, a]; const k = a * 1e6 + b; let m = mid.get(k); if (m === undefined) { m = p.length / 3; for (let j = 0; j < 3; j++) p.push((p[a * 3 + j] + p[b * 3 + j]) / 2); mid.set(k, m); } return m; };
    for (let pass = 0; pass < 6; pass++) { const O = []; let n = 0; for (let t = 0; t < I.length; t += 3) { const T = [I[t], I[t + 1], I[t + 2]], l = [long(T[0], T[1]), long(T[1], T[2]), long(T[2], T[0])], k = l.indexOf(Math.max(...l)); if (!l[k]) { O.push(...T); continue; } n++; const a = T[k], b = T[(k + 1) % 3], c = T[(k + 2) % 3], m = cut(a, b); O.push(a, m, c, m, b, c); } I = O; if (!n) break; }
    return { p, i: I };
  }
  // the skin under the hair in the colour of the hair, one cell inside every edge of it: where two locks meet no skin shows between them
  function scalp(p, idx) {
    // cells: around, and the angle up from a point in the middle of the column
    const A = 96, B = 32, Y = 0.6, F0 = -0.75, F1 = 1.52, on = new Uint8Array(A * B), cell = (a, b) => b >= 0 && b < B && on[((a % A) + A) % A * B + b], ang = v => Math.atan2(p[v * 3 + 1] - Y, Math.hypot(p[v * 3], p[v * 3 + 2]));
    const rim = f => { let lo = 0, hi = 1.2; for (let k = 0; k < 20; k++) { const m = (lo + hi) / 2, y = Y + Math.sin(f) * m; if (y > 0 && y < H1 && Math.cos(f) * m < colR(y)) lo = m; else hi = m; } return lo; }, RIM = []; for (let k = 0; k <= 120; k++) RIM.push(rim(-1.57 + k / 120 * 3.14));
    const far = v => { const f = ang(v); return Math.hypot(p[v * 3], p[v * 3 + 1] - Y, p[v * 3 + 2]) - RIM[Math.round((f + 1.57) / 3.14 * 120)]; };
    for (let t = 0; t < idx.length; t += 3) { const T = [idx[t], idx[t + 1], idx[t + 2]]; if (Math.min(...T.map(far)) < 0.012) continue; const y = T.map(v => (ang(v) - F0) / (F1 - F0) * B); let h = T.map(v => Math.atan2(p[v * 3], p[v * 3 + 2]) / (Math.PI * 2) * A); if (Math.max(...h) - Math.min(...h) > A / 2) h = h.map(v => v < 0 ? v + A : v);
      const D = (h[1] - h[0]) * (y[2] - y[0]) - (h[2] - h[0]) * (y[1] - y[0]); if (Math.abs(D) < 1e-9) continue;
      for (let a = Math.floor(Math.min(...h) - 0.5); a <= Math.max(...h) + 0.5; a++) for (let b = Math.max(0, Math.floor(Math.min(...y) - 0.5)); b <= Math.min(B - 1, Math.max(...y) + 0.5); b++) { const u = a + 0.5 - h[0], v = b + 0.5 - y[0], s = (u * (y[2] - y[0]) - (h[2] - h[0]) * v) / D, q = ((h[1] - h[0]) * v - u * (y[1] - y[0])) / D; if (s >= -0.02 && q >= -0.02 && s + q <= 1.02) on[((a % A) + A) % A * B + b] = 1; } }
    const shut = (a, b) => cell(a, b) || ((cell(a - 1, b) || cell(a - 2, b)) && (cell(a + 1, b) || cell(a + 2, b))), ok = (a, b) => { for (let i = -1; i < 3; i++) for (let j = -1; j < 3; j++) if (b + j >= 0 && b + j < B && !shut(a + i, b + j)) return false; return true; };
    const at = new Map(), P = [], I = [], pt = (a, b) => { a %= A; const k = a * 100 + b; if (!at.has(k)) { const g = F0 + b / B * (F1 - F0), r = rim(g), f = a / A * Math.PI * 2; at.set(k, P.length / 3); P.push(Math.sin(f) * r * Math.cos(g), Y + r * Math.sin(g), Math.cos(f) * r * Math.cos(g)); } return at.get(k); };
    for (let a = 0; a < A; a += 2) for (let b = 0; b < B; b += 2) if (ok(a, b)) { const q = [pt(a, b), pt(a + 2, b), pt(a + 2, b + 2), pt(a, b + 2)]; I.push(q[0], q[1], q[2], q[0], q[2], q[3]); }
    return { p: P, i: I };
  }
  // the face's own numbers for this head (eyes further apart on a wide one); the studio's plain ones when it comes off
  function face() {
    if (!C || (!cur && !faceMine)) return; const P = cur ? now().P : {}, F = C.FACE; let d = false;
    for (const [p, k] of [['eye', 'eyes'], ['brow', 'brows'], ['mouth', 'mouth']]) { const o = Object.assign({ size: 1, x: p === 'mouth' ? 0 : 1, y: 0, rot: 0, sx: 1, sy: 1 }, P[k] || {}); for (const q in o) if (F[p][q] !== o[q]) { F[p][q] = o[q]; d = true; } }
    faceMine = !!cur; if (d) C.touch();
  }

  // ---------- the neck she (or he) stands on, measured on the body with its sliders on ----------
  let rim = null, rimFor = null;
  function measureNeck() {
    const b = ctx.body && ctx.body(); if (!b) return null; const g = b.geometry, P = g.attributes.position, M = g.morphAttributes.position || [], I = b.morphTargetInfluences || [], hi = b.skeleton.bones.findIndex(q => q.name === 'head'); if (hi < 0) return null;
    if (rimFor !== g.index) { rimFor = g.index; const J = g.attributes.skinIndex, w = g.attributes.skinWeight, nk = b.skeleton.bones.findIndex(q => q.name === 'neck'); rim = [...new Set(g.index.array)].filter(i => { let s = 0; for (let k = 0; k < 4; k++) { const j = J.array[i * 4 + k]; if (j === hi || j === nk) s += w.getComponent(i, k); } return s > 0.35; }); }
    const j = new THREE.Vector3().setFromMatrixPosition(b.skeleton.boneInverses[hi].clone().invert()), on = []; for (let k = 0; k < M.length; k++) if (Math.abs(I[k]) > 1e-4) on.push(k);
    const L = rim.map(i => { let x = P.getX(i), y = P.getY(i), z = P.getZ(i); for (const k of on) { x += M[k].getX(i) * I[k]; y += M[k].getY(i) * I[k]; z += M[k].getZ(i) * I[k]; } return [x - j.x, y - j.y, z - j.z]; }); if (!L.length) return null;
    const top = Math.max(...L.map(q => q[1])), R = L.filter(q => q[1] > top - 0.03), s = 1 / (ctx.scale() * ((C && C.CH.headSize) || 1)), r = v => +(v * s).toFixed(2);
    return { w: r(Math.max(...R.map(q => Math.abs(q[0])))), f: r(Math.max(...R.map(q => q[2]))), b: r(-Math.min(...R.map(q => q[2]))) };
  }
  let neckAt = 0, neckNext = null;
  function watchNeck() {   // a few times a second while one of these heads is on; the head is made again once the neck stands still
    if (!cur || !C) return; const t = performance.now(); if (t - neckAt < 350) return; neckAt = t; const n = measureNeck(); if (!n) return;
    const far = (a, b) => !a || !b || ['w', 'f', 'b'].some(k => Math.abs(a[k] - b[k]) > 0.015); if (!far(n, neck)) { neckNext = null; return; } if (!far(n, neckNext)) { neck = n; neckNext = null; later(0); } else neckNext = n;
  }

  // ---------- putting one on ----------
  let timer = 0; const later = ms => { clearTimeout(timer); timer = setTimeout(() => ctx.rebuild(), ms); };
  function set(d, quiet) { const c = clean(d); if (JSON.stringify(c) === JSON.stringify(cur)) { sync(); return; } cur = c; if (cur) neck = measureNeck() || neck; sync(); if (!quiet) later(0); }
  // the new head is in the page: its line gets the body's thickness (and one normal a point where its faces are flat)
  function attach(m) {
    headNow = m && m.isMesh ? m : null; lineFor = null; draw(); if (!headNow || !cur) return;
    for (const k of headNow.children) if (k.userData.isOutline) { const lm = outlineMat(INK, null), lk = 'head-line' + INK; lm.customProgramCacheKey = () => lk; k.material.dispose(); k.material = lm; k.visible = ctx.outlineOn ? ctx.outlineOn() : true; } inkUp();
  }
  let lineFor = null, lineGeo = null;
  function inkUp() { if (!headNow || !cur || !(built && built.P.facet > 0.5) || lineFor === headNow.geometry) return; const g = headNow.geometry, k = headNow.children.find(q => q.userData.isOutline); if (!k) return; const l = g.clone(); l.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(normals(g.attributes.position.array, g.index.array)), 3)); if (lineGeo) lineGeo.dispose(); lineGeo = l; k.geometry = l; lineFor = g; }
  const tick = () => { watchNeck(); inkUp(); };

  // ---------- small pictures: this head with her own hair, face and skin ----------
  const TS = 176, pics = new Map(); let set3 = null, look = '';
  function stage() {
    if (set3) return set3; const scene = new THREE.Scene(); scene.background = new THREE.Color('#ecebe7'); scene.add(new THREE.HemisphereLight('#ffffff', '#8a8a92', 1.7)); const sun = new THREE.DirectionalLight('#ffffff', 2); sun.position.set(2.5, 4, 3); scene.add(sun);
    const rt = new THREE.WebGLRenderTarget(TS, TS, { samples: 4 }); rt.texture.colorSpace = THREE.SRGBColorSpace; const cam = new THREE.PerspectiveCamera(26, 1, 0.1, 40), mat = new THREE.MeshToonMaterial({ gradientMap: ramp }), hair = new THREE.MeshToonMaterial({ gradientMap: ramp }), line = outlineMat(0.022, null); line.customProgramCacheKey = () => 'head-pic-line';
    const root = new THREE.Group(); scene.add(root); return set3 = { scene, rt, cam, mat, hair, line, root };
  }
  const lookKey = () => { const g = C.CH, F = C.FACE; return JSON.stringify([g.head, g.hair && g.hair.on ? g.hair : 0, g.hairColor, F.eye.i, F.brow.i, F.mouth.i, F.brow.color, state.tone]); };
  function geoOf(p, n, i, t) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(p), 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(n), 3)); if (t) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(t), 2)); g.setIndex(i); return g; }
  // of a head as it is saved, { id, with, mix, fit }; null: the studio's own. Answers null while the head is still loading
  function picture(d) {
    if (!C || !headNow || !headNow.material.map) return null; const k = lookKey(); if (k !== look) { look = k; pics.clear(); } const id = d && d.id, pk = JSON.stringify(clean(d)); if (pics.has(pk)) return pics.get(pk);
    const S = stage(), spec = C.CH.hair && C.CH.hair.on ? C.CH.hair : C.HAIR.find(h => h.name === 'Bob & fringe').spec, H = { y0: 4, y1: 5.25, r: 0.625 }; let p, n, i, t, hp, hn, hi;
    if (id) { const h = make(numbers(clean(d))), hg = plainHair(spec), m = carry(h, { round: spec.round, A: 36, B: 20 }); hp = []; for (let v = 0; v < hg.p.length; v += 3) hp.push(...m(hg.p[v], hg.p[v + 1] - 4, hg.p[v + 2])); hi = hg.i; hn = normals(hp, hi); ({ p, n, i, t } = h); if (h.smooth) n = h.n; }
    else { const g = was.head(H), hg = was.geo(spec); p = g.p.map((v, q) => q % 3 === 1 ? v - 4 : v); ({ n, i, t } = g); hp = hg.p.map((v, q) => q % 3 === 1 ? v - 4 : v); hn = hg.n; hi = hg.i; }
    const im = headNow.material.map.image, k2 = 332 / im.height * (im.width / 512); t = t.map((v, q) => q % 2 ? v * k2 : v);
    S.mat.map = headNow.material.map; S.hair.color.set(C.CH.hairColor); const A = geoOf(p, n, wind(p, n, i), t), B = geoOf(hp, hn, wind(hp, hn, hi)), La = id && BY[id][2].facet ? geoOf(p, normals(p, i), wind(p, n, i)) : A;
    S.root.clear(); for (const [g, m] of [[A, S.mat], [B, S.hair], [La, S.line], [B, S.line]]) S.root.add(new THREE.Mesh(g, m));
    A.computeBoundingBox(); const b = A.boundingBox, c = new THREE.Vector3(0, 0.72, 0), far = 2.5 / 2 / Math.tan(13 * Math.PI / 180), yaw = 0.5; S.cam.position.set(Math.sin(yaw) * far, c.y + 0.35, Math.cos(yaw) * far); S.cam.lookAt(c);
    const back = renderer.getRenderTarget(); renderer.setRenderTarget(S.rt); renderer.render(S.scene, S.cam); const px = new Uint8Array(TS * TS * 4); renderer.readRenderTargetPixels(S.rt, 0, 0, TS, TS, px); renderer.setRenderTarget(back);
    const cv = el('canvas', { width: TS, height: TS }), x = cv.getContext('2d'), o = x.createImageData(TS, TS), row = TS * 4; for (let y = 0; y < TS; y++) o.data.set(px.subarray((TS - 1 - y) * row, (TS - y) * row), y * row); x.putImageData(o, 0, 0);
    S.root.clear(); new Set([A, B, La]).forEach(g => g.dispose()); const u = cv.toDataURL('image/webp', 0.85); pics.set(pk, u); return u;
  }
  const plainHair = spec => { const h = C.CH.head; C.CH.head = 0; try { return was.geo(spec); } finally { C.CH.head = h; } };
  // corners in the order the page draws from outside
  const wind = (p, n, i) => { const o = Array.from(i); for (let t = 0; t < o.length; t += 3) { const [a, b, c] = [o[t] * 3, o[t + 1] * 3, o[t + 2] * 3], f = cross([p[b] - p[a], p[b + 1] - p[a + 1], p[b + 2] - p[a + 2]], [p[c] - p[a], p[c + 1] - p[a + 1], p[c + 2] - p[a + 2]]); if (f[0] * (n[a] + n[b] + n[c]) + f[1] * (n[a + 1] + n[b + 1] + n[c + 1]) + f[2] * (n[a + 2] + n[b + 2] + n[c + 2]) < 0) [o[t + 1], o[t + 2]] = [o[t + 2], o[t + 1]]; } return o; };

  // ---------- the picker and the sliders (Character, Hair and face, Fine-tune) ----------
  const items = [[null, 'Classic'], ...HEADS.map(h => [h[0], h[1]])]; let UI = null, drawing = 0;
  function buildUI(host, slider, classic) {
    UI = { r: {}, classic, tiles: [] }; const row = el('div', { class: 'wb-tiles wb-heads' }); host.append(row);
    for (const [id, name] of items) { const b = el('button', { title: name, type: 'button' }); b.setAttribute('aria-label', name); b.onclick = () => pick(id); row.append(b); UI.tiles.push([id, b]); }
    const box = UI.box = el('div', { class: 'wb-headfit' }); host.append(box); const f = v => v > 0 ? '+' + v : v;
    const sel = UI.sel = el('select', { class: 'g-input g-input--pill' }); sel.setAttribute('aria-label', 'Mix with'); sel.append(el('option', { value: '', textContent: 'None' })); for (const h of HEADS) sel.append(el('option', { value: h[0], textContent: h[1] })); sel.onchange = () => { if (cur) change({ with: sel.value || undefined, mix: sel.value ? cur.mix || 50 : 0 }, 0); };
    box.append(el('div', { class: 'wb-step' }, el('label', { textContent: 'Mix with' }), sel)); UI.mix = slider(box, 'How much', 0, 100, 0, v => v + '%', v => { if (cur && cur.with && (cur.mix || 0) !== v) change({ mix: v }); });
    for (const [k, label] of SLIDE) UI.r[k] = slider(box, label, -100, 100, 0, f, v => { if (cur && ((cur.fit || {})[k] || 0) !== v) change({ fit: { ...(cur.fit || {}), [k]: v } }); });
    if (typeof IntersectionObserver !== 'undefined') new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) draw(); }).observe(row); sync();
  }
  function change(o, ms = 140) { const keepWith = 'with' in o ? o.with : cur.with, d = { ...cur, ...o, with: keepWith }; const c = clean(d); if (keepWith && !(c.mix > 0)) { c.with = keepWith; c.mix = 0; } cur = c; later(ms); sync(); }
  function pick(id) { if (!id) return set(null); set({ id }); }
  function sync() {
    if (!UI) return; const id = cur ? cur.id : null; for (const [k, b] of UI.tiles) b.classList.toggle('is-on', k === id); UI.box.hidden = !cur; if (UI.classic) UI.classic.hidden = !!cur; if (ctx.changed) ctx.changed(); if (!cur) return;
    UI.sel.value = cur.with || ''; const put = (r, v) => { if (+r.value !== v) { r.value = v; r.dispatchEvent(new Event('input')); } }; put(UI.mix, cur.mix || 0); UI.mix.closest('.wb-row').hidden = !cur.with; for (const [k, r] of Object.entries(UI.r)) put(r, (cur.fit || {})[k] || 0);
  }
  // one picture at a time, so the page never stands still
  function draw() { if (!UI || drawing || !C || !UI.tiles[0][1].offsetParent) return; const next = () => { const k = C && headNow ? lookKey() : ''; const q = UI.tiles.find(([, b]) => b.dataset.k !== k); if (!q || !k || !q[1].offsetParent || (ctx.busy && ctx.busy())) { drawing = q && q[1].offsetParent ? setTimeout(next, 400) : 0; return; } const u = picture(q[0] ? { id: q[0] } : null); if (u) { q[1].style.backgroundImage = `url(${u})`; q[1].dataset.k = k; } drawing = setTimeout(next, 30); }; drawing = setTimeout(next, 60); }

  const rnd = a => a[Math.floor(Math.random() * a.length)];
  // heads for the catalogue without an end: the list first, then mixes of two of them (number n is always the same head)
  function nth(n) {
    if (n === 0) return { d: null, name: 'Classic' }; if (n <= HEADS.length) return { d: { id: HEADS[n - 1][0] }, name: HEADS[n - 1][1] };
    let s = (n * 2654435761 + 11) >>> 0; const r = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; r(); const a = Math.floor(r() * HEADS.length), b = (a + 1 + Math.floor(r() * (HEADS.length - 1))) % HEADS.length, fit = {}; for (const [k] of SLIDE) if (k !== 'eyes' && r() < 0.35) fit[k] = Math.round((r() + r() - 1) * 50);
    return { d: { id: HEADS[a][0], with: HEADS[b][0], mix: 30 + Math.round(r() * 35), fit }, name: HEADS[a][1] + ' and ' + HEADS[b][1].toLowerCase() };
  }
  return { nth, wear: d => set(d), install, face, attach, tick, set, buildUI, draw, picture, items, HEADS, get worn() { return cur; }, get head() { return cur ? now() : null; }, get neck() { return neck; }, isOn: d => JSON.stringify(clean(d)) === JSON.stringify(cur),
    // what hats.js and gear.js ask: where the brow, the ears and the top are, and where the drawn eyes landed
    marks: () => cur ? marks(now()) : null,
    eyes: e => { if (!cur) return null; const h = now(), q = faceSpot(h, 256 + 39 * (e.x || 1) - 4.8, 76.7 + (e.y || 0) / 2), k = h.P.face * (e.size || 1); return q ? { x: q.x, y: q.y, w: 0.42 * k, h: 0.26 * k } : null; },
    points: () => cur ? points(now()) : null,
    // a new one, sometimes her own, sometimes a mix of two
    random: () => { const r = Math.random(); if (r < 0.12) return set(null, true); const a = rnd(HEADS)[0], d = { id: a, fit: {} }; if (Math.random() < 0.4) { d.with = rnd(HEADS)[0]; d.mix = 20 + Math.round(Math.random() * 60); } for (const [k] of SLIDE) if (Math.random() < 0.6) d.fit[k] = Math.round((Math.random() + Math.random() - 1) * 45); set(d, true); },
    exportHead: () => cur ? JSON.parse(JSON.stringify(clean(cur))) : null, importHead: d => set(d, true) };
}
