// The bed as boxes. Units are Minecraft's: 16 to a block, x across, y up, z from the head (0) to the foot (32).
// All pixels lie on one grid through the whole bed, so boxes at odd places still show whole pixels that line up, also where the bed is cut into its two halves at z = 16.
import { colorAt, hash } from './materials.js';
export const FACES = ['north', 'south', 'west', 'east', 'up', 'down'];
/* for each face: its axis and side, and what runs to the right and down in its picture (axis, direction) */
export const F = { north: { n: 2, s: -1, u: [0, -1], v: [1, -1] }, south: { n: 2, s: 1, u: [0, 1], v: [1, -1] }, west: { n: 0, s: -1, u: [2, 1], v: [1, -1] }, east: { n: 0, s: 1, u: [2, -1], v: [1, -1] }, up: { n: 1, s: 1, u: [0, 1], v: [2, 1] }, down: { n: 1, s: -1, u: [0, 1], v: [2, -1] } };
const RAD = Math.PI / 180;
export const turned = (p, r, back = false) => { if (!r) return p; const k = 'xyz'.indexOf(r.axis), a = (k + 1) % 3, b = (k + 2) % 3, t = (back ? -r.angle : r.angle) * RAD, c = Math.cos(t), s = Math.sin(t), x = p[a] - r.origin[a], y = p[b] - r.origin[b], q = p.slice(); q[a] = r.origin[a] + x * c - y * s; q[b] = r.origin[b] + x * s + y * c; return q; };

export class Model {
  constructor(d) { this.d = d; this.boxes = []; }
  /* set: { rot: { axis, angle (steps of 22.5 up to 45), origin }, along: the axis the grain runs, high: true for what stands over the bed and is left out of the painted one, skip: faces } */
  box(name, a, b, paint, set = {}) {
    for (let i = 0; i < 3; i++) if (b[i] - a[i] < .02) return this;
    const r = set.rot && set.rot.angle ? { ...set.rot, origin: set.rot.origin || a.map((v, i) => (v + b[i]) / 2) } : null;
    this.boxes.push({ name, id: this.boxes.length, a: a.slice(), b: b.slice(), paint, rot: r, along: set.along, high: !!set.high, skip: set.skip || [], faces: {} });
    return this;
  }
  /* cuts everything that crosses the middle, takes away faces nobody can see, paints the rest and works out the soft shadows */
  finish({ shade = true, rays = 28 } = {}) {
    this.settle(); const out = [];
    for (const e of this.boxes) {
      const free = !e.rot || e.rot.axis === 'z';
      if (free && e.a[2] < 16 && e.b[2] > 16) { out.push({ ...e, whole: e, b: [e.b[0], e.b[1], 16], skip: [...e.skip, 'south'], half: 'head' }, { ...e, whole: e, a: [e.a[0], e.a[1], 16], skip: [...e.skip, 'north'], half: 'foot' }); }
      else { const m = e.rot ? turned(e.a.map((v, i) => (v + e.b[i]) / 2), e.rot)[2] : (e.a[2] + e.b[2]) / 2; out.push({ ...e, whole: e, half: m < 16 ? 'head' : 'foot' }); }
    }
    this.parts = out; this.shapes = this.boxes.map(e => { const P = corners(e); return { e, lo: [0, 1, 2].map(i => Math.min(...P.map(p => p[i]))), hi: [0, 1, 2].map(i => Math.max(...P.map(p => p[i]))) }; });
    for (const p of out) { p.faces = {}; for (const f of FACES) { if (p.skip.includes(f)) continue; if (f === 'down' && !p.rot && p.a[1] < .02) { p.faces[f] = { cull: true }; continue; } if (this.hidden(p, f)) continue; p.faces[f] = {}; } }
    this.parts = out.filter(p => Object.keys(p.faces).length);
    for (const p of this.parts) for (const f of Object.keys(p.faces)) this.paint(p, f, shade, rays);
    return this;
  }
  /* two faces in one place would flicker in the game. The box that was put there later comes out a hair, .03 units, until it lies on top */
  settle() {
    const flat = (e, i) => !e.rot || 'xyz'[i] === e.rot.axis, span = e => { const P = e.rot ? corners(e) : [e.a, e.b]; return [[0, 1, 2].map(i => Math.min(...P.map(p => p[i]))), [0, 1, 2].map(i => Math.max(...P.map(p => p[i])))]; };
    const L = []; for (const e of this.boxes) { for (let i = 0; i < 3; i++) for (const side of ['a', 'b']) { if (!flat(e, i) || (i === 1 && side === 'a' && e.a[1] < .02)) continue; for (let n = 0; n < 8; n++) { const [lo, hi] = span(e), at = e[side][i]; let clash = false; for (const o of L) if (flat(o.e, i) && Math.abs(o.e[side][i] - at) < .024 && [0, 1, 2].every(k => k === i || Math.min(hi[k], o.hi[k]) - Math.max(lo[k], o.lo[k]) > .03)) { clash = true; break; } if (!clash) break; e[side] = e[side].slice(); e[side][i] += side === 'a' ? -.03 : .03; } } const [lo, hi] = span(e); L.push({ e, lo, hi }); }
  }
  inside(q, self, tol = .004) { for (const { e, lo, hi } of this.shapes) { if (e === self || q[0] < lo[0] + tol || q[1] < lo[1] + tol || q[2] < lo[2] + tol || q[0] > hi[0] - tol || q[1] > hi[1] - tol || q[2] > hi[2] - tol) continue; if (!e.rot) return e; const p = turned(q, e.rot, true); if (p.every((v, i) => v > e.a[i] + tol && v < e.b[i] - tol)) return e; } return null; }
  /* a point on a face: s, t from 0 to 1 */
  on(p, f, s, t, lift = 0) { const K = F[f], q = [0, 0, 0]; q[K.n] = (K.s > 0 ? p.b : p.a)[K.n] + K.s * lift; for (const [w, [ax, dir]] of [[s, K.u], [t, K.v]]) q[ax] = dir > 0 ? p.a[ax] + (p.b[ax] - p.a[ax]) * w : p.b[ax] - (p.b[ax] - p.a[ax]) * w; return q; }
  hidden(p, f) { const K = F[f], nu = Math.max(2, Math.ceil((p.b[K.u[0]] - p.a[K.u[0]]) * 2.3)), nv = Math.max(2, Math.ceil((p.b[K.v[0]] - p.a[K.v[0]]) * 2.3)); for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const s = Math.min(.995, Math.max(.005, i / nu)), t = Math.min(.995, Math.max(.005, j / nv)); if (!this.inside(turned(this.on(p, f, s, t, .012), p.rot), p.whole)) return false; } return true; }
  /* where the pixels of a face lie: from the grid of the whole bed. Edges a hair off the grid count as on it */
  grid(p, f) { const K = F[f], d = this.d, one = ([ax, dir]) => { let a = (dir > 0 ? p.a[ax] : -p.b[ax]) * d, b = (dir > 0 ? p.b[ax] : -p.a[ax]) * d; const snap = v => Math.abs(v - Math.round(v)) < .23 ? Math.round(v) : v; a = snap(a); b = snap(b); if (b - a < .25) { a = Math.floor(a); b = a + 1; } const i0 = Math.floor(a + 1e-6), i1 = Math.ceil(b - 1e-6); return { ax, dir, i0, n: Math.max(1, i1 - i0), from: a - i0, to: b - i0 }; }; return { u: one(K.u), v: one(K.v) }; }
  paint(p, f, shade, rays) {
    const { u: U, v: V } = this.grid(p, f), d = this.d, K = F[f], B = p.whole, face = p.faces[f], w = U.n, h = V.n, px = new Uint8Array(w * h * 3), tone = new Float32Array(w * h), R = new Array(w * h);
    const wg = this.grid(B, f), dirs = shade && !face.cull ? RAYS(rays) : [], N = [0, 0, 0]; N[K.n] = K.s; const T1 = [0, 0, 0], T2 = [0, 0, 0]; T1[K.u[0]] = 1; T2[K.v[0]] = 1;
    const spin = v => { if (!p.rot) return v; const o = turned([0, 0, 0], { ...p.rot, origin: [0, 0, 0] }), q = turned(v, { ...p.rot, origin: [0, 0, 0] }); return q.map((x, i) => x - o[i]); };
    const D = dirs.map(([a, b, c, k]) => [...spin([0, 1, 2].map(i => T1[i] * a + T2[i] * b + N[i] * c)), k]);
    const mid = turned(this.on(p, f, .5, .5), p.rot), reach = 7 + Math.hypot(...[0, 1, 2].map(i => i === K.n ? 0 : p.b[i] - p.a[i])) / 2, near = this.shapes.filter(({ e, lo, hi }) => (e !== B) && Math.hypot(...[0, 1, 2].map(i => Math.max(lo[i] - mid[i], 0, mid[i] - hi[i]))) < reach);
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      const q = [0, 0, 0]; q[K.n] = (K.s > 0 ? p.b : p.a)[K.n]; q[K.u[0]] = K.u[1] * (U.i0 + i + .5) / d; q[K.v[0]] = K.v[1] * (V.i0 + j + .5) / d;
      const iu = U.i0 + i - wg.u.i0, iv = V.i0 + j - wg.v.i0, c = { f, x: q[0], y: q[1], z: q[2], box: B, l: iu, r: wg.u.n - 1 - iu, t: iv, k: wg.v.n - 1 - iv, d }, [r, t] = B.paint(c);
      let dark = 0; if (D.length) { const o = q.map((v, n) => Math.min(p.b[n] - .02, Math.max(p.a[n] + .02, v))); o[K.n] = q[K.n] + K.s * .03; dark = this.dark(turned(o, p.rot), D, near); }
      R[j * w + i] = r; tone[j * w + i] = Math.max(-1.6, Math.min(6, t - dark * 3.4));
    }
    for (let i = 0; i < w * h; i++) px.set(colorAt(R[i], tone[i]), i * 3);
    Object.assign(face, { w, h, px, u0: U.from, u1: U.to, v0: V.from, v1: V.to });
  }
  /* how shut in a point is, 0 to 1. Things further than 7 units off, and the floor, count little */
  dark(o, D, near) { let sum = 0, all = 0; for (const [x, y, z, k] of D) { let far = 7; for (const { e, lo, hi } of near) { let t = hit(o, x, y, z, lo, hi, far); if (t < far && e.rot) { const a = turned(o, e.rot, true), b = turned([o[0] + x, o[1] + y, o[2] + z], e.rot, true); t = hit(a, b[0] - a[0], b[1] - a[1], b[2] - a[2], e.a, e.b, far); } if (t < far) far = t; } if (y < -.01) { const t = -o[1] / y; if (t >= 0 && t < far) far = 7 - (7 - t) * .75; } sum += k * (1 - far / 7) ** 1.3; all += k; } return sum / all; }
}
export const corners = e => { const P = []; for (let i = 0; i < 8; i++) P.push(turned([i & 1 ? e.b[0] : e.a[0], i & 2 ? e.b[1] : e.a[1], i & 4 ? e.b[2] : e.a[2]], e.rot)); return P; };
const hit = (o, x, y, z, a, b, far) => { let lo = 0, hi = far; for (let i = 0; i < 3; i++) { const v = i === 0 ? x : i === 1 ? y : z; if (Math.abs(v) < 1e-7) { if (o[i] <= a[i] || o[i] >= b[i]) return Infinity; continue; } let s = (a[i] - o[i]) / v, t = (b[i] - o[i]) / v; if (s > t) { const q = s; s = t; t = q; } if (s > lo) lo = s; if (t < hi) hi = t; if (lo >= hi) return Infinity; } return lo; };
const bank = {}; const RAYS = n => bank[n] ||= Array.from({ length: n }, (_, i) => { const r = Math.sqrt((i + .5) / n), a = i * 2.399963; return [Math.cos(a) * r, Math.sin(a) * r, Math.sqrt(1 - r * r), 1]; });

/* the color somebody sees along a ray, for the painted bed and for checks: { t, part, px } */
export function look(M, o, dir, { high = false } = {}) {
  let best = Infinity, got = null;
  for (const p of M.parts) { if (p.whole.high && !high) continue; const a = p.rot ? turned(o, p.rot, true) : o, e = p.rot ? turned(o.map((v, i) => v + dir[i]), p.rot, true).map((v, i) => v - a[i]) : dir, t = hit(a, e[0], e[1], e[2], p.a, p.b, best); if (t >= best || t <= 0) continue; const q = a.map((v, i) => v + e[i] * t); let f = null, near = 1e-3; for (const k of FACES) { const K = F[k]; if (e[K.n] * K.s >= 0) continue; const g = Math.abs(q[K.n] - (K.s > 0 ? p.b : p.a)[K.n]); if (g < near) { near = g; f = k; } } if (!f) continue; best = t; got = { t, part: p, face: f, q }; }
  if (!got) return null; const face = got.part.faces[got.face]; if (!face || !face.px) return { ...got, px: null };
  const { u, v } = M.grid(got.part, got.face), i = Math.max(0, Math.min(face.w - 1, Math.floor(u.dir * got.q[u.ax] * M.d - u.i0))), j = Math.max(0, Math.min(face.h - 1, Math.floor(v.dir * got.q[v.ax] * M.d - v.i0))); return { ...got, px: face.px.subarray((j * face.w + i) * 3, (j * face.w + i) * 3 + 3) };
}

/* all faces on one square picture. Same pictures share a place. The rest is filled up with colors from nearby, so nothing dark creeps in from far away in the game */
export function sheet(M) {
  const L = [], seen = new Map(); for (const p of M.parts) for (const f of Object.keys(p.faces)) { const c = p.faces[f]; c.key = c.w + 'x' + c.h + ':' + c.px.join(); const s = seen.get(c.key); if (s) c.same = s; else { seen.set(c.key, c); L.push(c); } }
  L.sort((a, b) => b.h - a.h || b.w - a.w);
  for (let S = 32; S <= 512; S *= 2) { const sky = [[0, 0, S]]; let ok = true; for (const c of L) { let best = null; for (let i = 0; i < sky.length; i++) { const x = sky[i][0]; if (x + c.w > S) break; let y = 0, left = c.w; for (let j = i; left > 0 && j < sky.length; j++) { y = Math.max(y, sky[j][1]); left -= sky[j][2]; } if (y + c.h <= S && (!best || y < best.y)) best = { x, y }; } if (!best) { ok = false; break; } c.x = best.x; c.y = best.y; const next = [], x1 = best.x + c.w; for (const [x, y, w] of sky) { const e = x + w; if (e <= best.x || x >= x1) { next.push([x, y, w]); continue; } if (x < best.x) next.push([x, y, best.x - x]); if (e > x1) next.push([x1, y, e - x1]); } next.push([best.x, best.y + c.h, c.w]); next.sort((a, b) => a[0] - b[0]); sky.length = 0; sky.push(...next); }
    if (!ok) continue; const px = new Uint8Array(S * S * 4), set = new Uint8Array(S * S); for (const c of L) for (let y = 0; y < c.h; y++) for (let x = 0; x < c.w; x++) { const i = (c.y + y) * S + c.x + x; px.set(c.px.subarray((y * c.w + x) * 3, (y * c.w + x) * 3 + 3), i * 4); px[i * 4 + 3] = 255; set[i] = 1; }
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const i = y * S + x; if (set[i]) continue; const j = x ? i - 1 : i - S; px.set(px.subarray(j * 4, j * 4 + 3), i * 4); px[i * 4 + 3] = 255; }
    for (const p of M.parts) for (const f of Object.keys(p.faces)) { const c = p.faces[f]; if (c.same) { c.x = c.same.x; c.y = c.same.y; } delete c.key; } return { S, px }; }
  throw new Error('too much for one picture');
}
const R3 = v => Math.round(v * 1000) / 1000;
/* a block model's boxes. half: 'head', 'foot' or null for both. shift: where the half's own block starts */
export function elements(M, half, S, shift = 0) {
  return M.parts.filter(p => !half || p.half === half).map(p => { const mv = v => [R3(v[0]), R3(v[1]), R3(v[2] - shift)], k = 16 / S, faces = {}; for (const f of Object.keys(p.faces)) { const c = p.faces[f]; faces[f] = { uv: [c.x + c.u0, c.y + c.v0, c.x + c.u1, c.y + c.v1].map(v => Math.round(v * k * 1e4) / 1e4), texture: '#bed', ...(c.cull ? { cullface: 'down' } : {}) }; } return { from: mv(p.a), to: mv(p.b), ...(p.rot ? { rotation: { origin: mv(p.rot.origin), axis: p.rot.axis, angle: p.rot.angle } } : {}), faces }; });
}
