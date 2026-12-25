/* The modeling kit: boxes and flat cards with painted faces, as in Blockbench. Units are the game's: 16 to a block. x and z are 0 on the middle line, y is 0 at the foot, the front is +z.
   d: picture pixels per unit, 1 for an 8x skin and 2 for a 16x one, so everything built round a character has pixels of the character's own size. */
import { R, spin, clamp, mix, lum } from './math.js';
export class Pic {
  constructor(w, h) { this.w = w; this.h = h; this.px = new Uint8ClampedArray(w * h * 4); }
  set(x, y, c) { const o = (y * this.w + x) * 4; this.px[o] = c[0]; this.px[o + 1] = c[1]; this.px[o + 2] = c[2]; this.px[o + 3] = c[3] ?? 255; }
  at(x, y) { const o = (y * this.w + x) * 4; return this.px.subarray(o, o + 4); }
  on(x, y) { return this.px[(y * this.w + x) * 4 + 3] > 127; }
  any() { for (let i = 3; i < this.px.length; i += 4) if (this.px[i] > 25) return true; return false; }
  full() { for (let i = 3; i < this.px.length; i += 4) if (this.px[i] < 255) return false; return true; }
  copy() { const p = new Pic(this.w, this.h); p.px.set(this.px); return p; }
  map(f) { const p = new Pic(this.w, this.h); for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w; x++) { const c = this.at(x, y); if (!c[3]) continue; const q = f([c[0], c[1], c[2], c[3]], x, y, this.w, this.h); if (q) p.set(x, y, q); } return p; }
  // q over this one
  over(q) { const p = this.copy(); for (let y = 0; y < p.h; y++) for (let x = 0; x < p.w; x++) { const c = q.at(x, y); if (c[3] > 127) p.set(x, y, c); } return p; }
  part(x, y, w, h) { const p = new Pic(w, h); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) p.set(i, j, this.at(x + i, y + j)); return p; }
}
export const SIDES = ['south', 'north', 'east', 'west', 'up', 'down'];
// each side as the game lays a picture on it: upper left corner, the ways right and down, and out
const LAY = { south: (a, b) => [[a[0], b[1], b[2]], [1, 0, 0], [0, -1, 0], [0, 0, 1]], north: (a, b) => [[b[0], b[1], a[2]], [-1, 0, 0], [0, -1, 0], [0, 0, -1]], east: (a, b) => [[b[0], b[1], b[2]], [0, 0, -1], [0, -1, 0], [1, 0, 0]], west: (a, b) => [[a[0], b[1], a[2]], [0, 0, 1], [0, -1, 0], [-1, 0, 0]], up: (a, b) => [[a[0], b[1], a[2]], [1, 0, 0], [0, 0, 1], [0, 1, 0]], down: (a, b) => [[a[0], a[1], b[2]], [1, 0, 0], [0, 0, -1], [0, -1, 0]] };
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], along = (r, s) => Math.abs(dot(r, s)), OF = n => SIDES.find(f => dot(LAY[f]([0, 0, 0], [0, 0, 0])[3], n) > .5);
const G = .02;
export class Model {
  constructor(d = 1) { this.d = d; this.els = []; }
  /* paint(side, u, v, w, h, d) => [r, g, b, a?] or null for a hole, in pixels from the side's upper left. at: middle of x, foot of y, middle of z.
     fine: more or fewer pixels per unit. soft: glass and ghosts: throws no shadow. emit: 0 to 15, shines in the dark. lamp: [r, g, b, reach]: lights what is near it */
  box(name, at, [w, h, z], paint, { skip = [], only, fine = 1, rot, soft, emit, lamp, thick = 1 } = {}) {
    const from = [at[0] - w / 2, at[1], at[2] - z / 2], to = [at[0] + w / 2, at[1] + h, at[2] + z / 2], faces = {}, n = v => Math.max(1, Math.round(v * this.d * fine));
    for (const f of only || SIDES) { if (skip.includes(f)) continue; const [a, b] = f === 'south' || f === 'north' ? [w, h] : f === 'east' || f === 'west' ? [z, h] : [w, z], p = new Pic(n(a), n(b)); for (let v = 0; v < p.h; v++) for (let u = 0; u < p.w; u++) { const c = paint(f, u, v, p.w, p.h, this.d * fine); if (c) p.set(u, v, c); } if (p.any()) faces[f] = p; }
    return this.add({ name, from, to, faces, rot, soft, emit, lamp });
  }
  /* a flat card, seen from both sides. axis: the way it looks. at: middle of its foot (for y: its middle). pic(u, v, w, h) */
  card(name, axis, at, w, h, pic, { rot, fine = 1, soft, emit, lamp, sides = 'both' } = {}) {
    const n = v => Math.max(1, Math.round(v * this.d * fine)), p = new Pic(n(w), n(h)); for (let v = 0; v < p.h; v++) for (let u = 0; u < p.w; u++) { const c = pic(u, v, p.w, p.h); if (c) p.set(u, v, c); }
    const back = new Pic(p.w, p.h); for (let v = 0; v < p.h; v++) for (let u = 0; u < p.w; u++) back.set(u, v, axis === 'y' ? p.at(u, p.h - 1 - v) : p.at(p.w - 1 - u, v));
    const [F, B] = { z: ['south', 'north'], x: ['east', 'west'], y: ['up', 'down'] }[axis], s = axis === 'z' ? [w, h, 0] : axis === 'x' ? [0, h, w] : [w, 0, h], from = [at[0] - s[0] / 2, at[1], at[2] - s[2] / 2], to = from.map((v, i) => v + s[i]), k = 'xyz'.indexOf(axis); from[k] -= G; to[k] += G;
    return this.add({ name, from, to, faces: { ...(sides !== 'back' ? { [F]: p } : {}), ...(sides !== 'front' ? { [B]: back } : {}) }, rot, soft, emit, lamp, flat: true });
  }
  add(e) { e.solid = !e.flat && !e.soft && SIDES.every(f => !e.faces[f] || e.faces[f].full()); if (e.rot) e.rot = [e.rot[0], e.rot[1], e.rot[2].slice()]; this.els.push(e); return e; }
  /* everything built inside is then sized, turned by quarters, tilted (one axis, 22.5 or 45 degrees: all that old versions of the game can do) and moved, in this order */
  group({ scale = 1, quarters = [], tilt, move = [0, 0, 0] }, build) {
    const start = this.els.length; build(); for (const e of this.els.slice(start)) {
      if (scale !== 1) { e.from = e.from.map(v => v * scale); e.to = e.to.map(v => v * scale); if (e.rot) e.rot[2] = e.rot[2].map(v => v * scale); if (e.lamp) e.lamp = [...e.lamp.slice(0, 3), e.lamp[3] * scale]; }
      for (const q of quarters) turn(e, q);
      if (tilt && tilt[1]) { if (!e.rot) e.rot = [tilt[0], tilt[1], tilt[2].slice()]; else if (e.rot[0] === tilt[0]) { if (e.rot[1] + tilt[1]) e.rot = same(e.rot, tilt); else { const o = spin(spin([0, 0, 0], e.rot), tilt); e.from = e.from.map((v, i) => v + o[i]); e.to = e.to.map((v, i) => v + o[i]); e.rot = undefined; } } else throw new Error(`${e.name}: turned on two axes`); }
      e.from = e.from.map((v, i) => v + move[i]); e.to = e.to.map((v, i) => v + move[i]); if (e.rot) e.rot = [e.rot[0], e.rot[1], e.rot[2].map((v, i) => v + move[i])];
    } return this;
  }
  /* the game draws see-through sides from far to near by their middle, and each hides what is drawn after it behind it. A big pane has its middle far from what stands behind its corner, so big panes are laid in tiles */
  tiles(n = 6) { const out = []; for (const e of this.els) { if (!e.soft || e.keep === 'whole') { out.push(e); continue; } const F = Object.entries(e.faces); if (F.every(([f, p]) => { const [, r, dn] = LAY[f](e.from, e.to), s = e.to.map((v, i) => v - e.from[i]); return along(r, s) <= n * 1.35 && along(dn, s) <= n * 1.35; })) { out.push(e); continue; }
    for (const [f, p] of F) { const [o, r, dn, nn] = LAY[f](e.from, e.to), s = e.to.map((v, i) => v - e.from[i]), a = along(r, s), b = along(dn, s), A = Math.max(1, Math.min(p.w, Math.round(a / n))), B = Math.max(1, Math.min(p.h, Math.round(b / n))); for (let j = 0; j < B; j++) for (let i = 0; i < A; i++) { const x0 = Math.round(i * p.w / A), x1 = Math.round((i + 1) * p.w / A), y0 = Math.round(j * p.h / B), y1 = Math.round((j + 1) * p.h / B), q = p.part(x0, y0, x1 - x0, y1 - y0); if (!q.any()) continue; const at = (u, v) => o.map((c, k) => c + r[k] * a * u / p.w + dn[k] * b * v / p.h), P = at(x0, y0), Q = at(x1, y1); out.push({ ...e, lamp: undefined, solid: false, flat: true, from: P.map((c, k) => Math.min(c, Q[k])), to: P.map((c, k) => Math.max(c, Q[k])), faces: { [f]: q } }); } } } this.els = out; return this; }
  places() { return this.els.flatMap((e, el) => Object.entries(e.faces).map(([f, pic]) => { const [o, r, dn, n] = LAY[f](e.from, e.to), s = e.to.map((v, i) => v - e.from[i]); return { el, f, pic, e, o: spin(o, e.rot), U: spin(r.map(v => v * along(r, s)), e.rot, 1), V: spin(dn.map(v => v * along(dn, s)), e.rot, 1), n: spin(n, e.rot, 1) }; })); }
  // sides that are inside something solid are never seen: out they go
  hide() { const S = this.els.filter(e => e.solid), F = this.places(); for (const q of F) { if (q.e.keep) continue; let seen = false; for (let v = 0; !seen && v < q.pic.h; v++) for (let u = 0; u < q.pic.w; u++) { if (!q.pic.px[(v * q.pic.w + u) * 4 + 3]) continue; const p = point(q, u, v, .03); if (!S.some(e => { if (e === q.e) return false; const a = e.rot ? spin(p, [e.rot[0], -e.rot[1], e.rot[2]]) : p; return a.every((c, k) => c > e.from[k] && c < e.to[k]); })) { seen = true; break; } } if (!seen) delete q.e.faces[q.f]; } this.els = this.els.filter(e => Object.keys(e.faces).length); return this; }
  // where two parts show a side in the very same plane the smaller one grows by a hair, so the game never has to choose between them
  settle() { for (let round = 0; round < 8; round++) { const F = this.places().map(f => ({ ...f, k: dot(f.n, f.o), uu: dot(f.U, f.U), vv: dot(f.V, f.V) })), grow = new Set(), vol = e => e.to.reduce((s, v, i) => s * Math.max(.1, v - e.from[i]), 1); for (let i = 0; i < F.length; i++) for (let j = i + 1; j < F.length; j++) { const A = F[i], B = F[j]; if (A.el === B.el || Math.abs(A.k - B.k) > .012 || dot(A.n, B.n) < .9999) continue; if (meet(A, B)) grow.add(A.e.flat ? B.e : B.e.flat ? A.e : vol(A.e) < vol(B.e) ? A.e : B.e); } if (!grow.size) return this; for (const e of grow) { e.from = e.from.map(v => v - .017); e.to = e.to.map(v => v + .017); } } return this; }
  /* ambient occlusion and the light of lamps, painted into the pictures, in whole steps like a pixel artist's. ao: 0 to 1 */
  bake({ ao = .62, reach = 6, rays = 40, steps = 9 } = {}) {
    const F = this.places(), Q = F.filter(f => !f.e.soft).map(f => ({ ...f, dn: dot(f.o, f.n), uu: dot(f.U, f.U), vv: dot(f.V, f.V), ends: ends(f) })), lamps = this.els.filter(e => e.lamp).map(e => ({ e, c: e.lamp, p: spin(e.from.map((v, i) => (v + e.to[i]) / 2), e.rot) })), RAY = Array.from({ length: rays }, (_, i) => { const t = (i + .5) / rays, a = i * 2.399963, r = Math.sqrt(t); return [r * Math.cos(a), r * Math.sin(a), Math.sqrt(1 - t)]; }), done = [];
    for (const f of F) { if (f.e.soft || f.e.emit) continue; const { w, h } = f.pic, uu = unit(f.U), vv = unit(f.V), near = Q.filter(q => { if (q.el === f.el && q.f === f.f) return false; const e = ends(f); for (let k = 0; k < 3; k++) if (q.ends[k][0] > e[k][1] + reach || q.ends[k][1] < e[k][0] - reach) return false; return Math.max(...[[0, 0], [1, 0], [0, 1], [1, 1]].map(([a, b]) => dot([0, 1, 2].map(k => q.o[k] + q.U[k] * a + q.V[k] * b), f.n))) - dot(f.o, f.n) > .001; });
      const occ = new Float32Array(w * h), light = lamps.length ? new Float32Array(w * h * 3) : null;
      for (let v = 0; v < h; v++) for (let u = 0; u < w; u++) { if (!f.pic.px[(v * w + u) * 4 + 3]) continue; const p = point(f, u, v, .07); if (near.length) { let s = 0; for (const r of RAY) { const t = hit(near, p, [0, 1, 2].map(k => uu[k] * r[0] + vv[k] * r[1] + f.n[k] * r[2]), reach); s += 1 - t / reach; } occ[v * w + u] = s / rays; }
        for (const L of lamps) { if (L.e === f.e) continue; const t = L.p.map((c, k) => c - p[k]), D = Math.hypot(...t), m = L.c[3]; if (D > m) continue; const r = t.map(c => c / D), face = dot(r, f.n); if (face <= 0) continue; if (hit(near.filter(q => q.e !== L.e), p, r, D) < D - .6) continue; const k = (1 - D / m) ** 1.4 * (.35 + .65 * face); for (let q = 0; q < 3; q++) light[(v * w + u) * 3 + q] += L.c[q] / 255 * k; } }
      done.push([f, calm(occ, f.pic), light]); }
    for (const [f, occ, light] of done) { const p = f.pic; for (let i = 0; i < p.w * p.h; i++) { const o = i * 4; if (!p.px[o + 3]) continue; const k = Math.round(clamp(occ[i] * 1.25) * steps) / steps * ao, s = light ? [0, 1, 2].map(q => Math.round(light[i * 3 + q] * steps) / steps) : [0, 0, 0]; for (let q = 0; q < 3; q++) { const v = p.px[o + q] * (1 - k * [1, .97, .84][q]); p.px[o + q] = v + s[q] * (60 + v * .75); } } }
    return this;
  }
}
const unit = v => { const l = Math.hypot(...v); return v.map(c => c / l); }, ends = f => [0, 1, 2].map(k => { const a = f.o[k], b = a + f.U[k], c = a + f.V[k], e = b + f.V[k]; return [Math.min(a, b, c, e), Math.max(a, b, c, e)]; });
const point = (f, u, v, out) => { const s = (u + .5) / f.pic.w, t = (v + .5) / f.pic.h; return [0, 1, 2].map(k => f.o[k] + f.U[k] * s + f.V[k] * t + f.n[k] * out); };
function hit(Q, p, r, max) { let best = max; for (const q of Q) { const k = r[0] * q.n[0] + r[1] * q.n[1] + r[2] * q.n[2]; if (k > -1e-6 && k < 1e-6) continue; const t = (q.dn - (p[0] * q.n[0] + p[1] * q.n[1] + p[2] * q.n[2])) / k; if (t <= 1e-3 || t >= best) continue; const x = p[0] + r[0] * t - q.o[0], y = p[1] + r[1] * t - q.o[1], z = p[2] + r[2] * t - q.o[2], s = (x * q.U[0] + y * q.U[1] + z * q.U[2]) / q.uu; if (s < 0 || s >= 1) continue; const v = (x * q.V[0] + y * q.V[1] + z * q.V[2]) / q.vv; if (v < 0 || v >= 1) continue; if (!q.pic.on(Math.floor(s * q.pic.w), Math.floor(v * q.pic.h))) continue; best = t; } return best; }
// the middle value of a pixel and its neighbors: shadows come out as clean shapes with no stray dots
function calm(L, p) { const o = L.slice(), { w, h } = p; for (let v = 0; v < h; v++) for (let u = 0; u < w; u++) { if (!p.px[(v * w + u) * 4 + 3]) continue; const n = [L[v * w + u], L[v * w + u]]; for (let b = -1; b < 2; b++) for (let a = -1; a < 2; a++) if (u + a >= 0 && v + b >= 0 && u + a < w && v + b < h && p.px[((v + b) * w + u + a) * 4 + 3]) n.push(L[(v + b) * w + u + a]); n.sort((x, y) => x - y); o[v * w + u] = n[n.length >> 1]; } return o; }
function meet(A, B) { const w = Math.min(24, Math.ceil(Math.sqrt(A.uu) * 2)), h = Math.min(24, Math.ceil(Math.sqrt(A.vv) * 2)), see = (f, s, t) => f.pic.px[(Math.floor(t * f.pic.h) * f.pic.w + Math.floor(s * f.pic.w)) * 4 + 3] > 0; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const s = (x + .5) / w, t = (y + .5) / h; if (!see(A, s, t)) continue; const p = [0, 1, 2].map(q => A.o[q] + A.U[q] * s + A.V[q] * t - B.o[q]), S = dot(p, B.U) / B.uu, T = dot(p, B.V) / B.vv; if (S > .001 && S < .999 && T > .001 && T < .999 && see(B, S, T)) return true; } return false; }
/* a quarter turn, or two or three: the box takes its new shape and every picture moves to its new side, turned as it has to be */
function turn(e, [ax, n, at]) {
  const deg = n * 90, rot = [ax, deg, at], a = spin(e.from, rot), b = spin(e.to, rot), from = a.map((v, i) => Math.min(v, b[i])), to = a.map((v, i) => Math.max(v, b[i])), faces = {};
  for (const [f, p] of Object.entries(e.faces)) { const [o, r, dn, nn] = LAY[f](e.from, e.to), s = e.to.map((v, i) => v - e.from[i]), O = spin(o, rot), Rr = spin(r, rot, 1), D = spin(dn, rot, 1), g = OF(spin(nn, rot, 1)), [O2, r2, d2] = LAY[g](from, to), s2 = to.map((v, i) => v - from[i]), flip = Math.abs(dot(r2, Rr)) < .5, q = new Pic(flip ? p.h : p.w, flip ? p.w : p.h), lr = along(r, s), ld = along(dn, s), l2 = along(r2, s2), m2 = along(d2, s2);
    for (let v = 0; v < q.h; v++) for (let u = 0; u < q.w; u++) { const P = [0, 1, 2].map(k => O2[k] + r2[k] * l2 * (u + .5) / q.w + d2[k] * m2 * (v + .5) / q.h - O[k]), x = clamp(Math.floor(dot(P, Rr) / lr * p.w), 0, p.w - 1), y = clamp(Math.floor(dot(P, D) / ld * p.h), 0, p.h - 1); q.set(u, v, p.at(x, y)); } faces[g] = q; }
  e.from = from; e.to = to; e.faces = faces; if (e.rot) { const k = [0, 0, 0]; k['xyz'.indexOf(e.rot[0])] = 1; const w = spin(k, rot, 1), i = w.findIndex(v => Math.abs(v) > .5); e.rot = ['xyz'[i], e.rot[1] * Math.sign(w[i]), spin(e.rot[2], rot)]; }
}
// two turns on the same axis are one, round another point
function same(a, b) { const deg = a[1] + b[1], ax = a[0]; const f = p => spin(spin(p, a), b), o = f([0, 0, 0]), k = 'xyz'.indexOf(ax), i = (k + 1) % 3, j = (k + 2) % 3, t = deg * Math.PI / 180, c = 1 - Math.cos(t), s = Math.sin(t), D = c * c + s * s, at = [0, 0, 0]; at[i] = (c * o[i] - s * o[j]) / D; at[j] = (s * o[i] + c * o[j]) / D; return [ax, deg, at]; }
/* puts every picture on the smallest square sheet. The same picture is there only once */
export function sheet(pics) {
  const by = new Map(), P = []; for (const p of pics) { const k = p.w + 'x' + p.h + ':' + hash(p.px); const q = by.get(k); if (q && same8(q.px, p.px)) p.twin = q; else { by.set(k, p); p.twin = null; P.push(p); } } P.sort((a, b) => b.h - a.h || b.w - a.w); let S = 16; for (; ;) { S *= 2; if (S > 512) throw new Error('too big for one sheet'); if (P.reduce((s, p) => s + p.w * p.h, 0) > S * S) continue; const used = new Uint8Array(S * S); let ok = true, y0 = 0; for (const p of P) { p.place = null; for (let y = 0; !p.place && y + p.h <= S; y++) for (let x = 0; x + p.w <= S; x++) { let bad = 0; for (let j = 0; !bad && j < p.h; j++) for (let i = p.w - 1; i >= 0; i--) if (used[(y + j) * S + x + i]) { bad = i + 1; break; } if (!bad) { p.place = [x, y]; break; } x += bad - 1; } if (!p.place) { ok = false; break; } for (let j = 0; j < p.h; j++) used.fill(1, (p.place[1] + j) * S + p.place[0], (p.place[1] + j) * S + p.place[0] + p.w); } if (ok) break; }
  const px = new Uint8Array(S * S * 4); for (const p of P) for (let j = 0; j < p.h; j++) px.set(p.px.subarray(j * p.w * 4, (j + 1) * p.w * 4), ((p.place[1] + j) * S + p.place[0]) * 4); for (const p of pics) if (p.twin) p.place = p.twin.place; return { S, px };
}
const hash = a => { let h = 7; for (let i = 0; i < a.length; i++) h = Math.imul(h ^ a[i], 16777619); return h; }, same8 = (a, b) => a.length === b.length && a.every((v, i) => v === b[i]);
