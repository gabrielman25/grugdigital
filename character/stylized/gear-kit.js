/* A small workshop for the accessories: solid shapes with real thickness, put together into one mesh.
   A shape is { p: [[x, y, z]…], uv: [[u, v]…], f: [a, b, c, …] }. Kit collects shapes, each with a colour cell or a place on
   the picture, a gloss (0 matt, 1 plastic, 2 metal, 3 gem) and a line weight, and bakes them: edges sharper than a crease
   stay sharp, the rest is smooth, and every point carries the one normal its outline grows along (aN), so lines never split. */
import * as THREE from 'three';
export const TAU = Math.PI * 2, PI = Math.PI;
export const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, t) => a + (b - a) * t, ss = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };
export const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], mul = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
export const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const len = a => Math.hypot(a[0], a[1], a[2]), norm = a => { const l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }, lerp = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);

// ---------- outlines (2D, anticlockwise) ----------
export const circle = (r, n = 28, ry = r, a0 = 0) => Array.from({ length: n }, (_, i) => [r * Math.cos(a0 + i / n * TAU), ry * Math.sin(a0 + i / n * TAU)]);
export const superE = (a, b, e, n = 32) => Array.from({ length: n }, (_, i) => { const t = (i + 0.5) / n * TAU, c = Math.cos(t), s = Math.sin(t); return [a * Math.sign(c) * Math.abs(c) ** (2 / e), b * Math.sign(s) * Math.abs(s) ** (2 / e)]; });
// a rectangle with rounded corners
export function rrect(w, h, r, k = 3) { const o = [], a = w / 2 - r, b = h / 2 - r; [[a, b, 0], [-a, b, 1], [-a, -b, 2], [a, -b, 3]].forEach(([x, y, q]) => { for (let i = 0; i <= k; i++) { const t = (q + i / k) * PI / 2; o.push([x + r * Math.cos(t), y + r * Math.sin(t)]); } }); return o; }
// corners joined by straight sides, points spread evenly, corners kept
export function poly(c, per = 0.05) { const o = []; c.forEach((a, i) => { const b = c[(i + 1) % c.length], m = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / per)); for (let k = 0; k < m; k++) o.push([mix(a[0], b[0], k / m), mix(a[1], b[1], k / m)]); }); return o; }
export const star = (R, r, n = 5, a0 = PI / 2) => Array.from({ length: n * 2 }, (_, i) => { const q = i % 2 ? r : R, t = a0 + i / (n * 2) * TAU; return [q * Math.cos(t), q * Math.sin(t)]; });
export const heart = (s, n = 36) => Array.from({ length: n }, (_, i) => { const t = PI / 2 - (i + 0.0) / n * TAU, q = PI / 2 - t; const x = 16 * Math.sin(q) ** 3, y = 13 * Math.cos(q) - 5 * Math.cos(2 * q) - 2 * Math.cos(3 * q) - Math.cos(4 * q); return [-x * s / 17, (y + 2.5) * s / 17]; });
export const flower = (R, k = 5, d = 0.2, n = k * 8, a0 = PI / 2) => Array.from({ length: n }, (_, i) => { const t = i / n * TAU + a0, q = R * (1 - d + d * Math.abs(Math.cos(k * (t - a0) / 2)) ** 0.7 * 1.6 - d * 0.6); return [q * Math.cos(t), q * Math.sin(t)]; });
export const area2 = o => o.reduce((s, a, i) => { const b = o[(i + 1) % o.length]; return s + a[0] * b[1] - b[0] * a[1]; }, 0) / 2;
export const ccw = o => area2(o) < 0 ? o.slice().reverse() : o;
// rounds an outline's corners off a little
export function soften(o, times = 1, k = 0.25) { for (let t = 0; t < times; t++) o = o.map((a, i) => { const p = o[(i + o.length - 1) % o.length], q = o[(i + 1) % o.length]; return [a[0] * (1 - 2 * k) + (p[0] + q[0]) * k, a[1] * (1 - 2 * k) + (p[1] + q[1]) * k]; }); return o; }
// outward normals of an outline, longer in a corner so a rim keeps its width there
export function normals2(o, lim = 1.6) { return o.map((a, i) => { const n = o.length, p = o[(i + n - 1) % n], q = o[(i + 1) % n], u = [a[1] - p[1], p[0] - a[0]], v = [q[1] - a[1], a[0] - q[0]], lu = Math.hypot(...u) || 1, lv = Math.hypot(...v) || 1, x = u[0] / lu + v[0] / lv, y = u[1] / lu + v[1] / lv, l = Math.hypot(x, y) || 1, c = Math.max(1 / lim, (x / l) * u[0] / lu + (y / l) * u[1] / lu); return [x / l / c, y / l / c]; }); }
export const offset2 = (o, d, lim) => { const n = normals2(o, lim); return o.map((a, i) => [a[0] + n[i][0] * d, a[1] + n[i][1] * d]); };
export const scale2 = (o, k, ky = k) => o.map(a => [a[0] * k, a[1] * ky]);

// ---------- solids ----------
// a skin over rings of the same number of points; ends closed flat with 'a' and 'b' caps (fan from the middle), or open
export function loft(rings, { closed = true, capA = true, capB = true, loop = false } = {}) {
  const m = rings[0].length, p = [], uv = [], f = [], w = closed ? m + 1 : m, R = loop ? rings.concat([rings[0]]) : rings;
  R.forEach((r, i) => { for (let j = 0; j < w; j++) { p.push(r[j % m].slice()); uv.push([i / (R.length - 1), j / (w - 1)]); } });
  for (let i = 0; i < R.length - 1; i++) for (let j = 0; j < w - 1; j++) { const a = i * w + j, b = a + 1, c = a + w, d = c + 1; f.push(a, c, b, b, c, d); }
  const cap = (i, flip) => { const c = p.length, r = R[i], q = r.reduce((s, x) => add(s, x), [0, 0, 0]).map(v => v / m), b = c + 1; p.push(q); uv.push([i ? 1 : 0, 0.5]); for (let j = 0; j < w; j++) { p.push(r[j % m].slice()); uv.push([i ? 1 : 0, j / (w - 1)]); } for (let j = 0; j < w - 1; j++) flip ? f.push(c, b + j + 1, b + j) : f.push(c, b + j, b + j + 1); };
  if (!loop && closed) { if (capA) cap(0, false); if (capB) cap(R.length - 1, true); }
  return outward({ p, uv, f }, !(closed && (loop || (capA && capB))));
}
// turns a closed shape right side out
export function outward(s, open) { if (open) return s; let v = 0; const { p, f } = s; for (let i = 0; i < f.length; i += 3) v += dot(p[f[i]], cross(p[f[i + 1]], p[f[i + 2]])); if (v < 0) for (let i = 0; i < f.length; i += 3) { const t = f[i + 1]; f[i + 1] = f[i + 2]; f[i + 2] = t; } return s; }
export const flip = s => { const f = s.f.slice(); for (let i = 0; i < f.length; i += 3) [f[i + 1], f[i + 2]] = [f[i + 2], f[i + 1]]; return { ...s, f }; };
// a path's frames, turning as little as it can: t along, a and b across; `up` steers a at the start
export function frames(path, up = [0, 1, 0], loop = false) {
  const n = path.length, T = path.map((p, i) => norm(sub(path[loop ? (i + 1) % n : Math.min(n - 1, i + 1)], path[loop ? (i + n - 1) % n : Math.max(0, i - 1)]))); let a = norm(sub(up, mul(T[0], dot(up, T[0])))); if (len(a) < 0.5) a = norm(cross(T[0], [1, 0, 0.1]));
  return T.map((t, i) => { a = norm(sub(a, mul(t, dot(a, t)))); return { o: path[i], t, a, b: cross(t, a) }; });
}
// a section [[a, b]…] (or fn(i, 0..1) → section) carried along frames
export const sweep = (F, sec, opt) => loft(F.map((q, i) => (typeof sec === 'function' ? sec(i, i / (F.length - 1)) : sec).map(([x, y]) => add(add(q.o, q.a, x), q.b, y))), opt);
export const tube = (path, r, n = 8, { loop = false, up } = {}) => sweep(frames(path, up, loop), typeof r === 'function' ? (i, t) => circle(r(t), n) : circle(r, n), { loop });
// an outline pushed through depths: rows [[scale or -inset, z]…]; inset rows are { in: d }
export function plate(o, rows) { return loft(rows.map(([k, z]) => (typeof k === 'number' ? scale2(o, k) : offset2(o, -k.in)).map(q => [q[0], q[1], z]))); }
// like plate, but the flat face is cut properly, for outlines that aren't round (letters, icons, hands of a star)
export function slab(o, d, bev = 0.01, capUV) {
  o = ccw(o); const s = loft([[bev, 0], [0, bev], [0, d - bev], [bev, d]].map(([i, z]) => offset2(o, -i).map(q => [q[0], q[1], z])), { capA: false, capB: false }), T = THREE.ShapeUtils.triangulateShape(o.map(q => new THREE.Vector2(...q)), []), top = offset2(o, -bev);
  outward2(s, d);
  for (const [z, fl] of [[0, 1], [d, 0]]) { const b = s.p.length; top.forEach(q => { s.p.push([q[0], q[1], z]); s.uv.push([0.5, 0.5]); }); T.forEach(([i, j, k]) => fl ? s.f.push(b + i, b + k, b + j) : s.f.push(b + i, b + j, b + k)); }
  return s;
}
function outward2(s, d) { const [a, b, c] = [s.p[s.f[0]], s.p[s.f[1]], s.p[s.f[2]]]; const n = cross(sub(b, a), sub(c, a)); if (n[2] > 0) { for (let i = 0; i < s.f.length; i += 3) [s.f[i + 1], s.f[i + 2]] = [s.f[i + 2], s.f[i + 1]]; } }
export const box = (w, h, d, r = 0.012) => { const o = rrect(w, h, Math.min(r * 1.4, w / 2.01, h / 2.01), 2); return loft([[r, -d / 2], [0, -d / 2 + r], [0, d / 2 - r], [r, d / 2]].map(([i, z]) => scale2(o, (w - 2 * i) / w, (h - 2 * i) / h).map(q => [q[0], q[1], z]))); };
export const ball = (rx, ry = rx, rz = rx, n = 14, m = 9) => loft(Array.from({ length: m + 1 }, (_, i) => { const t = PI * cl(i / m, 0.004, 0.996); return circle(Math.sin(t), n).map(([a, b]) => [a * rx, b * ry, Math.cos(t) * rz]); }));
export const cyl = (r, d, n = 16, bev = 0.008) => loft([[r - bev, -d / 2], [r, -d / 2 + bev], [r, d / 2 - bev], [r - bev, d / 2]].map(([q, z]) => circle(q, n).map(a => [a[0], a[1], z])));
export const ringOf = (R, r, n = 28, m = 8, ry = R) => tube(circle(R, n, ry).map(q => [q[0], q[1], 0]), r, m, { loop: true, up: [0, 0, 1] });
export const cone = (r0, r1, h, n = 14) => loft([circle(r0, n).map(a => [a[0], a[1], 0]), circle(Math.max(r1, 0.002), n).map(a => [a[0], a[1], h])]);
// a cut stone: table, crown, girdle, point
export const gem = (o, h = 0.5) => loft([[0.55, h * 0.36], [1, 0], [0.94, -h * 0.08], [0.06, -h * 0.64]].map(([k, z]) => scale2(o, k).map(q => [q[0], q[1], z])));

// ---------- moving them ----------
// lays a picture on a shape by where its points are, before it is moved anywhere
export const lay = (s, fn) => ({ ...s, uv: s.p.map((p, i) => fn(p, s.uv[i], i)) });
export const xf = (s, fn) => ({ ...s, p: s.p.map(fn) });
export const place = (s, o, x = [1, 0, 0], y = [0, 1, 0], z = cross(x, y)) => { const q = { p: s.p.map(p => add(add(add(o, x, p[0]), y, p[1]), z, p[2])), uv: s.uv, f: s.f }; return dot(cross(x, y), z) < 0 ? flip(q) : q; };
export const move = (s, o) => xf(s, p => add(p, o));
// a ring or a disc laid flat: its own z turned up
export const lie = (s, k = 1) => flip(xf(s, p => [p[0], p[2] * k, p[1]]));
export const mirror = s => flip(xf(s, p => [-p[0], p[1], p[2]]));
export const aim = (s, o, z, up = [0, 1, 0]) => { z = norm(z); let x = cross(up, z); x = len(x) < 0.05 ? norm(cross([1, 0, 0], z)) : norm(x); return place(s, o, x, cross(z, x), z); };   // its own z turned to z
export function curve(pts, n = 24, loop = false) { const c = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p)), loop, 'centripetal'); return Array.from({ length: loop ? n : n + 1 }, (_, i) => c.getPointAt(i / n).toArray()); }

// ---------- one mesh ----------
export class Kit {
  constructor() { this.parts = []; }
  // cell: a colour's name, or { at: a picture's name, uv: fn(p, uv, i) → [u, v] }
  add(s, cell, { g = 0, l = 1, c = 38, group = 0 } = {}) { this.parts.push({ s, cell, g, l, c, group }); return this; }
  both(s, cell, o) { this.add(s, cell, o); return this.add(mirror(s), cell, o); }
  // cells → [u, v] on the picture, rects → [x0, y0, x1, y1] there (0..1)
  bake(cells, rects, map = p => p, mapN = n => n) {
    const P = [], N = [], L = [], U = [], G = [], W = [], Q = [], I = []; let tris = 0;
    for (const { s, cell, g, l, c, group } of this.parts) {
      const { p, uv, f } = s, cos = Math.cos(c * PI / 180), key = a => Math.round(a[0] * 4e3) + ',' + Math.round(a[1] * 4e3) + ',' + Math.round(a[2] * 4e3), at = new Map(), faces = [], id = p.map(a => { const k = key(a); if (!at.has(k)) at.set(k, []); return at.get(k); });
      for (let i = 0; i < f.length; i += 3) { const A = p[f[i]], B = p[f[i + 1]], C = p[f[i + 2]], n = cross(sub(B, A), sub(C, A)), q = len(n); if (q < 1e-10) continue; const F = { v: [f[i], f[i + 1], f[i + 2]], n: mul(n, 1 / q), w: q }; faces.push(F); for (const v of new Set(F.v.map(k => id[k]))) v.push(F); }
      const seen = new Map(), all = new Map();
      for (const F of faces) { F.v.forEach(v => { const near = id[v]; let n = [0, 0, 0]; for (const E of near) if (dot(E.n, F.n) > cos) n = add(n, E.n, E.w); n = norm(n);
          const k = v + '|' + n.map(q => Math.round(q * 50)).join(); let i = seen.get(k); if (i === undefined) { i = P.length / 3; seen.set(k, i); let o = all.get(near); if (!o) { o = [0, 0, 0]; const dirs = []; for (const E of near) if (!dirs.some(q => dot(q, E.n) > 0.96)) { dirs.push(E.n); o = add(o, E.n); } o = len(o) < 0.05 ? n : norm(o); all.set(near, o); }
            const q = map(p[v]), nn = mapN(n), oo = mapN(o); P.push(...q); N.push(...nn); L.push(...oo); G.push(g); W.push(l); Q.push(typeof group === 'function' ? group(v) : group);
            if (typeof cell === 'string') { if (!cells[cell]) throw new Error('no colour ' + cell); U.push(...cells[cell]); } else { const r = rects[cell.at], [a, b] = uv[v]; if (!r) throw new Error('no picture ' + cell.at); U.push(mix(r[0], r[2], cl(a)), mix(r[1], r[3], cl(b))); } }
          I.push(i); }); tris++; }
    }
    const geo = new THREE.BufferGeometry(), set = (k, a, n) => geo.setAttribute(k, new THREE.BufferAttribute(new Float32Array(a), n)); set('position', P, 3); set('normal', N, 3); set('aN', L, 3); set('uv', U, 2); set('aG', G, 1); set('aL', W, 1); geo.setIndex(I);
    geo.userData = { tris, group: Q }; geo.computeBoundingSphere(); geo.computeBoundingBox(); return geo;
  }
}
