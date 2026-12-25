// Model building for things that turn. Everything is built round the middle of the item: x to the right, y up on the face ("ahead" on a compass, noon on a clock), z out of the face toward the reader.
// One unit is one pixel at x8. The game file adds 8 to every place, and allows -16 to 32, so nothing may lie farther out than 24 units.
//
// Parts are made once (static) or for one step (moving). Every face is painted pixel by pixel, then shaded by what stands round it, and faces that look the same share one place in the picture.
import { tint, hash } from './brush.js';
const RAD = Math.PI / 180, STEP = 22.5;
export const LIMIT = 24;
/* the turns every version since 1.20.1 takes: -45 to 45 in steps of 22.5. A box turned further is the same box with its sides swapped */
export function legal(w, h, deg) { let a = Math.round(deg / STEP) * STEP % 180; if (a > 90) a -= 180; if (a <= -90) a += 180; if (a > 45) return [h, w, a - 90]; if (a < -45) return [h, w, a + 90]; return [w, h, a]; }
const turn = (v, r, back) => { if (!r) return v; const k = 'xyz'.indexOf(r[0]), a = (k + 1) % 3, b = (k + 2) % 3, t = r[1] * RAD * (back ? -1 : 1), o = v.slice(), x = v[a] - r[2][a], y = v[b] - r[2][b]; o[a] = r[2][a] + x * Math.cos(t) - y * Math.sin(t); o[b] = r[2][b] + x * Math.sin(t) + y * Math.cos(t); return o; };
const way = (v, r, back) => turn(v, r && [r[0], r[1], [0, 0, 0]], back);
// for each face: upper left corner, the way right, the way down, out. a: low corner, b: high corner
const LAY = { south: (a, b) => [[a[0], b[1], b[2]], [1, 0, 0], [0, -1, 0], [0, 0, 1]], north: (a, b) => [[b[0], b[1], a[2]], [-1, 0, 0], [0, -1, 0], [0, 0, -1]], east: (a, b) => [[b[0], b[1], b[2]], [0, 0, -1], [0, -1, 0], [1, 0, 0]], west: (a, b) => [[a[0], b[1], a[2]], [0, 0, 1], [0, -1, 0], [-1, 0, 0]], up: (a, b) => [[a[0], b[1], a[2]], [1, 0, 0], [0, 0, 1], [0, 1, 0]], down: (a, b) => [[a[0], a[1], b[2]], [1, 0, 0], [0, 0, -1], [0, -1, 0]] };
export const FACES = Object.keys(LAY);
export class Shape {
  constructor(d) { this.d = d; this.parts = []; }
  /* at: the middle. size: width, height, depth. turn: degrees round z, counterclockwise as seen from the front, any multiple of 22.5.
     rot: [axis, angle, place] for the other axes. live: painted anew for every step. light: 0 to 15, how bright it stays in the dark (1.21.2 on) */
  box(name, at, size, paint, { turn: deg = 0, rot, skip = [], only, live, light, cut, ghost } = {}) {
    let [w, h, z] = size; if (w <= 0 || h <= 0 || z < 0) return this;
    if (deg) { let a; [w, h, a] = legal(w, h, deg); if (a) rot = ['z', a, at.slice()]; }
    const from = [at[0] - w / 2, at[1] - h / 2, at[2] - z / 2], to = [at[0] + w / 2, at[1] + h / 2, at[2] + z / 2];
    this.parts.push({ name, from, to, rot, paint, live, light, cut, ghost, faces: (only || FACES).filter(f => !skip.includes(f)) }); return this;
  }
  /* a flat picture that looks to the front (or the back). The painter may leave pixels out */
  card(name, at, [w, h], paint, set = {}) { return this.box(name, at, [w, h, 0], paint, { only: [set.back ? 'north' : 'south'], cut: true, ...set }); }
}
/* the faces of a part with where they lie */
export const lay = e => e.faces.map(f => { const [o, r, dn, n] = LAY[f](e.from, e.to), size = e.to.map((v, i) => v - e.from[i]), len = q => Math.abs(q[0] * size[0] + q[1] * size[1] + q[2] * size[2]); return { e, f, W: len(r), H: len(dn), o: turn(o, e.rot), r: way(r, e.rot), dn: way(dn, e.rot), n: way(n, e.rot) }; });
// ---- shade: how much of the space in front of a pixel is taken by the model itself ----
const RAYS = (() => { const L = []; for (let i = 0; i < 18; i++) { const z = Math.sqrt(1 - (i + .5) / 18), a = i * 2.39996, s = Math.sqrt(1 - z * z); L.push([s * Math.cos(a), s * Math.sin(a), z]); } return L; })(), REACH = 6.5;
export const solid = e => { const m = e.from.map((v, i) => (v + e.to[i]) / 2), h = e.to.map((v, i) => (v - e.from[i]) / 2); return { e, m, h, r: Math.hypot(...h), c: turn(m, e.rot), rot: e.rot }; };
const inside = (B, p) => { const a = turn(p, B.rot, 1); return [0, 1, 2].every(k => Math.abs(a[k] - B.m[k]) < B.h[k] - .02); };
/* gets the parts near a face ready: their turn, and every ray as each of them sees it. Then the answer for a pixel is a few sums */
function shader(F, blocks) {
  const N = RAYS.length, n = F.n, reachOf = (B, w) => { const q = way(w, B.rot, 1); return Math.abs(q[0]) * B.h[0] + Math.abs(q[1]) * B.h[1] + Math.abs(q[2]) * B.h[2]; }, off = (B, w, o) => w.reduce((s, v, k) => s + v * (B.c[k] - o[k]), 0),
    // only what rises above the face, and lies within reach of it, can throw shade on it
    L = blocks.filter(B => { const a = off(B, n, F.o), x = off(B, F.r, F.o), y = off(B, F.dn, F.o), u = reachOf(B, F.r), v = reachOf(B, F.dn); return a + reachOf(B, n) > .08 && a - reachOf(B, n) < REACH && x + u > -REACH && x - u < F.W + REACH && y + v > -REACH && y - v < F.H + REACH; }).map(B => { const D = new Float64Array(N * 3), r = B.rot, k = r ? 'xyz'.indexOf(r[0]) : 2, a = (k + 1) % 3, b = (k + 2) % 3, t = r ? -r[1] * RAD : 0, c = Math.cos(t), s = Math.sin(t); RAYS.forEach(([x, y, z], i) => { const q = [0, 1, 2].map(j => F.r[j] * x + F.dn[j] * y + n[j] * z), u = q[a], v = q[b]; q[a] = u * c - v * s; q[b] = u * s + v * c; for (let j = 0; j < 3; j++) D[i * 3 + j] = 1 / (Math.abs(q[j]) < 1e-9 ? 1e-9 : q[j]); }); return { D, a, b, k, c, s, o: r ? r[2] : [0, 0, 0], m: B.m, h: B.h, C: B.c, R: B.r }; }), best = new Float64Array(N), O = [0, 0, 0];
  return p => { best.fill(0); let any = false;
    for (const B of L) { const x = p[0] - B.C[0], y = p[1] - B.C[1], z = p[2] - B.C[2], far = B.R + REACH; if (x * x + y * y + z * z > far * far || x * n[0] + y * n[1] + z * n[2] > B.R) continue; const u = p[B.a] - B.o[B.a], v = p[B.b] - B.o[B.b]; O[B.a] = B.o[B.a] + u * B.c - v * B.s; O[B.b] = B.o[B.b] + u * B.s + v * B.c; O[B.k] = p[B.k]; const D = B.D, a0 = B.m[0] - B.h[0] - O[0], a1 = B.m[0] + B.h[0] - O[0], b0 = B.m[1] - B.h[1] - O[1], b1 = B.m[1] + B.h[1] - O[1], c0 = B.m[2] - B.h[2] - O[2], c1 = B.m[2] + B.h[2] - O[2];
      for (let i = 0, j = 0; i < N; i++, j += 3) { if (best[i] > .97) continue; let t0 = .02, t1 = REACH, l = a0 * D[j], h = a1 * D[j]; if (l > h) { const w = l; l = h; h = w; } if (l > t0) t0 = l; if (h < t1) t1 = h; l = b0 * D[j + 1]; h = b1 * D[j + 1]; if (l > h) { const w = l; l = h; h = w; } if (l > t0) t0 = l; if (h < t1) t1 = h; l = c0 * D[j + 2]; h = c1 * D[j + 2]; if (l > h) { const w = l; l = h; h = w; } if (l > t0) t0 = l; if (h < t1) t1 = h; if (t0 <= t1) { const q = 1 - t0 / REACH; if (q > best[i]) { best[i] = q; any = true; } } } }
    if (!any) return 0; let s = 0; for (let i = 0; i < N; i++) s += best[i]; return s / N; }; }
const lin = v => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4, enc = v => Math.round(255 * (v <= .0031308 ? v * 12.92 : 1.055 * Math.min(1, v) ** (1 / 2.4) - .055));
/* lamps: what shines onto its surroundings. { at, color, power, reach } */
const lampsOf = (parts, d, t) => parts.filter(e => e.lamp).map(e => ({ ...e.lamp, e }));
/* one face to pixels. solids: what throws shade. add: shade that is already known for it */
export function paintFace(F, d, solids, lamps, info = {}) {
  const { e, f } = F, w = Math.max(1, Math.ceil(F.W * d - 1e-6)), h = Math.max(1, Math.ceil(F.H * d - 1e-6)), px = new Uint8Array(w * h * 4), S = e.to.map((v, i) => v - e.from[i]), mid = [0, 1, 2].map(k => F.o[k] + F.r[k] * F.W / 2 + F.dn[k] * F.H / 2), far = Math.hypot(F.W, F.H) / 2 + REACH, near = solids.filter(B => B.e !== e && !B.e.ghost && Math.hypot(...B.c.map((v, k) => v - mid[k])) < B.r + far), lit = lamps.filter(l => l.e !== e && Math.hypot(...l.at.map((v, k) => v - mid[k])) < l.reach + far - REACH), tones = [], shade = shader(F, near);
  const base = f === 'south' || f === 'north' ? [S[0], S[1]] : f === 'up' || f === 'down' ? [S[0], S[2]] : [S[2], S[1]];
  for (let v = 0; v < h; v++) for (let u = 0; u < w; u++) {
    const a = Math.min((u + .5) / d, F.W), b = Math.min((v + .5) / d, F.H), P = [0, 1, 2].map(k => F.o[k] + F.r[k] * a + F.dn[k] * b), l = turn(P, e.rot, 1), i = (v * w + u) * 4;
    const c = e.paint({ f, u, v, w, h, d, x: l[0] - e.from[0], y: l[1] - e.from[1], z: l[2] - e.from[2], W: Math.max(S[0], 1 / d), H: Math.max(S[1], 1 / d), D: Math.max(S[2], 1 / d), X: P[0], Y: P[1], Z: P[2], n: F.n, face: base, ...info });
    if (!c) continue; const [R, t, glow = 0] = c, at = [0, 1, 2].map(k => P[k] + F.n[k] * .06), s = glow > .5 ? 0 : shade(at);
    tones.push([i, R, t - Math.max(0, s - .06) * 4.6 * (glow ? .4 : 1), at, glow]);
  }
  for (const [i, R, t, P, glow] of tones) { let c = tint(R, t); if (glow < .5 && lit.length) { const L = [0, 0, 0]; let any = 0; for (const l of lit) { const q = l.at.map((v, k) => v - P[k]), r = Math.hypot(...q); if (r > l.reach) continue; const cos = (q[0] * F.n[0] + q[1] * F.n[1] + q[2] * F.n[2]) / (r || 1); if (cos < -.1) continue; const k = Math.round(l.power * (1 - r / l.reach) ** 2 * (.35 + .65 * Math.max(0, cos)) * 9) / 9; if (k <= 0) continue; any = 1; for (let j = 0; j < 3; j++) L[j] += lin(l.color[j]) * k; } if (any) c = c.map((v, j) => { const x = lin(v); return enc(x + L[j] * (.35 + x)); }); } px[i] = c[0]; px[i + 1] = c[1]; px[i + 2] = c[2]; px[i + 3] = 255; }
  return { w, h, px, uw: F.W * d, uh: F.H * d };
}
/* takes away faces that lie wholly inside other parts, where nobody sees them */
export function cull(parts, all = parts) { const B = all.filter(e => !e.cut && !e.ghost).map(solid); for (const e of parts) { if (e.cut) continue; e.faces = lay(e).filter(F => { const nx = Math.max(2, Math.ceil(F.W)), ny = Math.max(2, Math.ceil(F.H)); for (let y = 0; y <= ny; y++) for (let x = 0; x <= nx; x++) { const s = Math.min(.985, Math.max(.015, x / nx)), t = Math.min(.985, Math.max(.015, y / ny)), p = [0, 1, 2].map(k => F.o[k] + F.r[k] * F.W * s + F.dn[k] * F.H * t + F.n[k] * .06); if (!B.some(b => b.e !== e && inside(b, p))) return true; } return false; }).map(F => F.f); } return parts.filter(e => e.faces.length); }
/* faces in the very same plane flicker, because the game can't tell which is in front. The later part moves out by a hair, .02 at a time. Sizes grow by the same hair, too little to see */
const OV = (A, B) => { if (Math.abs(A.n[0] * B.n[0] + A.n[1] * B.n[1] + A.n[2] * B.n[2] - 1) > 1e-4) return false; const k = [0, 1, 2].reduce((s, i) => s + A.n[i] * (A.o[i] - B.o[i]), 0); if (Math.abs(k) > .012) return false;
  // two rectangles in one plane: apart if any of their sides separates them
  const dt = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], c = F => F.o.map((v, i) => v + F.r[i] * F.W / 2 + F.dn[i] * F.H / 2), D = c(A).map((v, i) => v - c(B)[i]); for (const w of [A.r, A.dn, B.r, B.dn]) { const s = [A, B].reduce((q, F) => q + Math.abs(dt(F.r, w)) * F.W / 2 + Math.abs(dt(F.dn, w)) * F.H / 2, 0); if (Math.abs(dt(D, w)) > s - .04) return false; } return true; };
export const clashes = (parts, fixed = []) => { const A = parts.flatMap(lay), B = fixed.flatMap(lay), out = []; for (let i = 0; i < A.length; i++) { for (let j = i + 1; j < A.length; j++) if (A[i].e !== A[j].e && (OV(A[i], A[j]) || OV(A[j], A[i]))) out.push([A[i], A[j]]); for (const b of B) if (OV(A[i], b) || OV(b, A[i])) out.push([b, A[i]]); } return out; };
const HAIR = .021;
/* gives every part the fewest hairs that keep its faces apart from all parts before it */
export function settle(parts, fixed = []) {
  const done = fixed.map(e => ({ L: lay(e), S: solid(e) })); let ok = true;
  for (const e of parts) { const a = e.from.slice(), b = e.to.slice(), n = e.cut ? lay(e)[0].n : null, S = solid(e), near = done.filter(q => Math.hypot(...q.S.c.map((v, k) => v - S.c[k])) < q.S.r + S.r + .5).flatMap(q => q.L); let k = 0, L;
    for (; k < 14; k++) { const g = k * HAIR; e.from = n ? a.map((v, i) => v + n[i] * g) : a.map(v => v - g); e.to = n ? b.map((v, i) => v + n[i] * g) : b.map(v => v + g); L = lay(e); if (!L.some(A => near.some(B => OV(A, B) || OV(B, A)))) break; }
    if (k === 14) ok = false; done.push({ L, S: solid(e) }); }
  return ok; }
/* places pictures of whole pixels on one square sheet */
export function pack(list) { const P = list.slice().sort((a, b) => b.h - a.h || b.w - a.w), area = P.reduce((s, p) => s + p.w * p.h, 0); let S = 16; while (S * S < area) S *= 2; for (; S <= 2048; S *= 2) { const sky = new Uint16Array(S); let ok = true; for (const p of P) { let best = null; for (let x = 0; x + p.w <= S;) { let y = 0, jump = 1; for (let i = 0; i < p.w; i++) if (sky[x + i] > y) y = sky[x + i]; if (y + p.h <= S && (!best || y < best[1])) best = [x, y]; const s = sky[x]; while (x + jump < S && sky[x + jump] === s) jump++; x += Math.max(1, Math.min(jump, p.w)); } if (!best) { ok = false; break; } p.at = best; sky.fill(best[1] + p.h, best[0], best[0] + p.w); } if (ok) return S; } throw new Error('too big for one sheet'); }
export { hash, turn, way, lampsOf };
