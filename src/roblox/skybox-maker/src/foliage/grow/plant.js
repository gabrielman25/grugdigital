// Growth engine. A species function drives this API: axis() grows a shoot, tube() skins it, put() places organs.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { V, RNG, clamp, mix, smooth, noise1, UP } from './util.js';
import { aim } from './shapes.js';

export const GOLD = 2.39996;
export const perp = (d, a) => { const x = Math.abs(d.y) > .95 ? V(1, 0, 0) : V(0, 1, 0), u = V().crossVectors(d, x).normalize(), w = V().crossVectors(d, u); return u.multiplyScalar(Math.cos(a)).addScaledVector(w, Math.sin(a)); };
export const lean = (d, out, a) => d.clone().multiplyScalar(Math.cos(a)).addScaledVector(out, Math.sin(a)).normalize();

export function axis(rng, p, d, len, o = {}) {
  const n = o.seg ?? 8, pts = [p.clone()], dirs = [], dir = d.clone().normalize(), a = noise1(rng), b = noise1(rng), w = (o.wander ?? .2) / Math.sqrt(n) * .8, f = o.freq ?? .7; let q = p.clone();
  for (let i = 0; i < n; i++) {
    const t = (i + 1) / n, u = perp(dir, 0), v = V().crossVectors(dir, u); dir.addScaledVector(u, a(i * f) * w).addScaledVector(v, b(i * f) * w); dir.y += ((o.up ?? 0) - (o.droop ?? 0) * t * 2) / n; if (o.pull) dir.addScaledVector(o.pull, 1 / n); dir.normalize();
    q = q.clone().addScaledVector(dir, len / n); if (o.floor !== undefined && q.y < o.floor) { q.y = o.floor; dir.y = Math.max(dir.y, 0); dir.normalize(); } dirs.push(dir.clone()); pts.push(q);
  }
  dirs.unshift(d.clone().normalize());
  return { pts, dirs, len, at(t) { const x = clamp(t) * n, i = Math.min(n - 1, Math.floor(x)), f = x - i; return { p: pts[i].clone().lerp(pts[i + 1], f), d: dirs[i].clone().lerp(dirs[i + 1], f).normalize() }; } };
}

export class Plant {
  constructor(rng) { this.rng = rng; this.tubes = {}; this.organs = {}; this.origin = V(); this.yaw = 0; this.sites = []; this.parts = []; this.cur = 0; this.grp = null; this.rests = []; this.foot = 0; this.patch = 0; this.rise = 0; this.feet = []; }
  // something heavy that lies on the soil or grows out of it, R wide at the ground. The first one a plant stands on is its foot
  rest(p, R) { this.rests.push({ p: this.place(p), R, pl: this.cur }); }
  // Skins a polyline. radius(t) is in metres; `flare` adds root buttresses at the base.
  tube(mat, ax, radius, o = {}) {
    const pts = ax.pts, n = pts.length, S = Math.max(3, Math.round(o.sides ?? 6)), T = this.tubes[mat] ??= { pos: [], nor: [], uv: [], col: [], idx: [] }, base = T.pos.length / 3, L = [0];
    for (let i = 1; i < n; i++) L.push(L[i - 1] + pts[i].distanceTo(pts[i - 1])); const len = L[n - 1] || 1, r0 = Math.max(1e-4, radius(.12));
    const reps = Math.max(1, Math.round(o.reps ?? 1)), vs = reps / (6.283 * r0) / (o.vstretch ?? 1), ph = this.rng.f(0, 6.3), lob = this.rng.i(4, 7), uo = this.rng.i(0, 7) / 8, vo = this.rng.r(), nz = o.bump ? noise1(this.rng) : null;
    let nrm = perp(ax.dirs[0], 0), prev = ax.dirs[0], P = []; const col = o.color ?? [1, 1, 1];
    for (let i = 0; i < n; i++) {
      const d = i ? (i < n - 1 ? ax.dirs[i].clone().add(ax.dirs[i + 1]).normalize() : ax.dirs[i]) : ax.dirs[0]; nrm.addScaledVector(d, -nrm.dot(d)).normalize(); const bi = V().crossVectors(d, nrm), t = L[i] / len, r = radius(t), row = [];
      for (let j = 0; j <= S; j++) { const a = j / S * 6.28318; let R = r; if (o.flare) { const y = pts[i].y - (o.ground ?? pts[0].y), k = Math.exp(-Math.max(0, y) / (r0 * 2.2)); R *= 1 + o.flare * k * (.45 + .75 * Math.pow(.5 + .5 * Math.cos(a * lob + ph + Math.sin(a + ph)), 2)); } if (nz) R *= 1 + o.bump * (nz(Math.cos(a) * 1.3 + L[i] / r0 * .35) + .6 * nz(Math.sin(a) * 2 + 30 + L[i] / r0 * .7)); if (o.ring) R *= 1 + o.ring(t, L[i]); row.push(pts[i].clone().addScaledVector(nrm, Math.cos(a) * R).addScaledVector(bi, Math.sin(a) * R)); } P.push(row);
    }
    const A = V(), B = V(); for (let i = 0; i < n; i++) for (let j = 0; j <= S; j++) {
      const jj = j % S; A.copy(P[i][(jj + 1) % S]).sub(P[i][(jj + S - 1) % S]); B.copy(P[Math.min(n - 1, i + 1)][jj]).sub(P[Math.max(0, i - 1)][jj]); const N = A.cross(B).normalize(); if (N.lengthSq() < .5) N.copy(P[i][jj]).sub(pts[i]).normalize(); if (N.dot(P[i][jj].clone().sub(pts[i])) < 0) N.negate();
      const p = this.place(P[i][j]), q = N.applyAxisAngle(UP, this.yaw), t = L[i] / len, k = o.shade ? o.shade(t) : 1; T.pos.push(p.x, p.y, p.z); T.nor.push(q.x, q.y, q.z); T.uv.push(uo + j / S * reps, vo + L[i] * vs); T.col.push(col[0] * k, col[1] * k, col[2] * k);
    }
    for (let i = 0; i < n - 1; i++) for (let j = 0; j < S; j++) { const a = base + i * (S + 1) + j, b = a + 1, c = a + S + 1; T.idx.push(a, b, c, b, c + 1, c); }
    // a tree goes on below the ground, wide as its root flare, so no edge shows on a slope
    let sink = null; this.thick = Math.max(this.thick ?? 0, r0); if (this.sink && pts[0].y < 1e-6 && r0 > this.thick * .35) { /* trunks and canes, not a twig that hangs to the floor */ let rr = 0; for (const q of P[0]) rr = Math.max(rr, Math.hypot(q.x - pts[0].x, q.z - pts[0].z)); const depth = this.sink(Math.hypot(pts[0].x, pts[0].z) + rr); sink = { depth, r: rr }; }
    this.parts.push({ sink, mat, ax, radius, flare: o.flare ?? 0, ground: o.ground, color: col, origin: this.origin, yaw: this.yaw, pl: this.cur, grp: this.grp, len, r0: radius(.08), v0: base, v1: T.pos.length / 3, i1: T.idx.length, i0: T.idx.length - (n - 1) * S * 6 });
    if (sink) { const b = T.pos.length / 3; sink.v0 = b; sink.i0 = T.idx.length; for (let r = 0; r < 2; r++) for (let j = 0; j <= S; j++) { const v = base + j, c = this.place(pts[0]), k = r ? 1.1 : 1; T.pos.push(c.x + (T.pos[v * 3] - c.x) * k, T.pos[v * 3 + 1] - r * sink.depth, c.z + (T.pos[v * 3 + 2] - c.z) * k); T.nor.push(T.nor[v * 3], T.nor[v * 3 + 1], T.nor[v * 3 + 2]); T.uv.push(T.uv[v * 2], T.uv[v * 2 + 1] - r * sink.depth * vs); T.col.push(T.col[v * 3], T.col[v * 3 + 1], T.col[v * 3 + 2]); } for (let j = 0; j < S; j++) { const d = b + j, a = b + S + 1 + j; T.idx.push(a, a + 1, d, a + 1, d + 1, d); } sink.i1 = T.idx.length; }
  }
  place(p) { return p.clone().applyAxisAngle(UP, this.yaw).add(this.origin); }
  // dir = growth direction, up = the way the upper face looks.
  put(name, p, dir, up, scale, tint) {
    if (!(scale > 0)) return; const O = this.organs[name] ??= []; O.push({ p: this.place(p), q: new THREE.Quaternion().setFromAxisAngle(UP, this.yaw).multiply(aim(dir, up)), s: scale, tint, r: this.rng.r(), pl: this.cur, grp: this.grp });
  }
  // Leaf with natural phototropic posture. `flat` 1 = turned fully to the sky.
  leaf(name, p, dir, scale, flat = .7, tint) { const up = V(this.rng.n() * .35, flat + .15, this.rng.n() * .35).addScaledVector(dir, -.2).add(this.rng.dir().multiplyScalar(.35 * (1.2 - flat))); this.put(name, p, dir, up, scale, tint); }
}

// Shades inner foliage by marching through a voxel grid of leaf area.
export function* occlusion(organs, cover) {
  const all = []; for (const k in organs) if (cover[k]) for (const o of organs[k]) all.push(o); if (all.length < 40) return;
  const lo = V(1e9, 1e9, 1e9), hi = V(-1e9, -1e9, -1e9), c = all.map(o => { const q = V(0, .5 * o.s, 0).applyQuaternion(o.q).add(o.p); lo.min(q); hi.max(q); return q; }); const size = hi.clone().sub(lo), cell = Math.max(size.x, size.y, size.z) / 26 + 1e-5, nx = Math.ceil(size.x / cell) + 1, ny = Math.ceil(size.y / cell) + 1, nz = Math.ceil(size.z / cell) + 1, G = new Float32Array(nx * ny * nz);
  const id = p => { const x = Math.floor((p.x - lo.x) / cell), y = Math.floor((p.y - lo.y) / cell), z = Math.floor((p.z - lo.z) / cell); return x < 0 || y < 0 || z < 0 || x >= nx || y >= ny || z >= nz ? -1 : x + nx * (y + ny * z); };
  for (const k in organs) if (cover[k]) for (const o of organs[k]) { const i = id(V(0, .5 * o.s, 0).applyQuaternion(o.q).add(o.p)); if (i >= 0) G[i] += o.s * o.s * cover[k] / (cell * cell); }
  const D = [[0, 1, 0], [.8, .6, 0], [-.8, .6, 0], [0, .6, .8], [0, .6, -.8], [.7, -.1, .7], [-.7, -.1, .7], [.7, -.1, -.7], [-.7, -.1, -.7]].map(a => V(...a).normalize()), w = [1.4, 1.1, 1.1, 1.1, 1.1, .6, .6, .6, .6];
  const memo = new Map(), at = p => { const key = id(p); if (key >= 0 && memo.has(key)) return memo.get(key); let s = 0, W = 0; D.forEach((d, i) => { let a = 0; for (let k = 1; k < 14; k++) { const j = id(p.clone().addScaledVector(d, cell * k)); if (j < 0) { if (k > 6) break; continue; } a += G[j]; } s += w[i] * Math.exp(-a * .27); W += w[i]; }); const r = clamp(s / W); if (key >= 0) memo.set(key, r); return r; };
  let n = 0; for (const k in organs) for (const o of organs[k]) { if (++n % 1500 === 0) yield; o.ao = clamp(.24 + .9 * at(V(0, .5 * o.s, 0).applyQuaternion(o.q).add(o.p))); }
  return at;
}

// ---------- shared architectures ----------
const ENV = { round: h => Math.sqrt(Math.max(0, 1 - Math.pow((h - .38) / .66, 2))), cone: h => Math.pow(1 - h, .85) * .95 + .05, column: h => .5 * Math.pow(Math.sin(Math.PI * clamp(h * .86 + .1)), .5), vase: h => .55 + .55 * h - .35 * h * h * h, umbrella: h => .35 + .75 * Math.pow(h, .8), oval: h => Math.pow(Math.sin(Math.PI * clamp(h * .82 + .14)), .7) };

// Branching woody plant: trunk(s), limbs, branches, twigs, then organs on the twigs.
export function* woody(P, g, c, pos = V()) {
  const { rng } = P, age = c.growth, H = g.H * mix(.22, 1, Math.pow(age, .85)) * c.size, stems = Math.max(1, rng.round((g.stems ?? 1) * (age < .4 ? .7 : 1))), env = ENV[g.env ?? 'round'], q = c.detail, spread = (g.spread ?? .4) * c.spread, W = .55 + .45 * age, dr = c.droop, budget = g.leaves * c.fullness * q * W;
  const bm = g.barkMat ?? 'bark', tm = g.twigMat ?? bm, tips = [];
  for (let s = 0; s < stems; s++) {
    const sa = s * GOLD + rng.f(0, 1), sout = V(Math.cos(sa), 0, Math.sin(sa)), Hs = H * (stems > 1 ? rng.f(.75, 1.05) : 1), d0 = lean(UP, sout, stems > 1 ? (g.stemLean ?? .45) * rng.f(.5, 1.2) : (g.lean ?? .06) * rng.n());
    const p0 = pos.clone().addScaledVector(sout, stems > 1 ? H * (g.stemGap ?? .02) : 0); const start = p0.clone(); start.y -= H * .012; const tr = axis(rng, start, d0, Hs * (g.trunkL ?? .92), { seg: g.seg ?? 16, wander: g.wander ?? .2, up: g.up ?? .3, freq: .5 }), rT = H * (g.thick ?? .02) / Math.pow(stems, .4) * mix(.6, 1, age), clear = (g.clear ?? .25) * mix(.5, 1, age) * (stems > 1 ? .8 : 1), tap = g.taper ?? .9, rTr = t => rT * Math.max(.05, Math.pow(1 - t * (1 - (g.tipR ?? .06)), tap));
    P.tube(bm, tr, rTr, { sides: g.sides ?? 22, flare: g.flare ?? .7, bump: g.bump ?? .06, reps: g.reps ?? 2, ground: 0 });
    const N1 = Math.max(2, rng.round((g.limbs ?? 20) * mix(.45, 1, age) * (stems > 1 ? .5 : 1) * clamp(.7 + .3 * c.branching, .4, 1.6))), az0 = rng.f(0, 6.3), wh = Math.round(g.whorl ?? 0), N2 = (g.branches ?? 10) * c.branching * mix(.7, 1, age), N3 = (g.twigs ?? 9) * mix(.75, 1, age);
    const twigs = [];
    for (let i = 0; i < N1; i++) {
      yield;
      let h = wh ? (Math.floor(i / wh) + rng.n() * .08) / Math.max(1, Math.ceil(N1 / wh) - 1) : (i + rng.f(.1, .9)) / N1; h = clamp(h, 0, .985); const t = mix(clear, .99, h), a = az0 + (wh ? (i % wh) / wh * 6.283 + Math.floor(i / wh) * .6 + rng.n() * .15 : i * GOLD + rng.n() * .35), { p, d } = tr.at(t), out = perp(d, a);
      const L1 = Math.max(.02, H * spread * env(h) * (1 + rng.n() * (g.irreg ?? .16))), ang = mix(g.ang0 ?? 1.25, g.ang1 ?? .6, h) + rng.n() * .1, r1 = Math.min(rTr(t) * .72, L1 * (g.slender ?? .022) + rT * .02);
      const l1 = axis(rng, p, lean(d, out, ang), L1, { seg: 9, wander: g.wander1 ?? .4, up: g.up1 ?? .35, droop: (g.droop1 ?? .15) * dr }), R1 = t => r1 * Math.max(.12, Math.pow(1 - t * .9, .85)) * (1 + .35 * Math.exp(-t * 26));
      P.tube(bm, l1, R1, { sides: Math.min(10, (g.sides ?? 22) * .45), reps: 1 });
      if (g.twigs === 0) { twigs.push([l1, R1, L1, h]); continue; }
      const n2 = Math.max(2, rng.round(N2 * (.45 + .55 * env(h)) * clamp(L1 / (H * spread), .35, 1.2)));
      for (let k = 0; k < n2; k++) {
        const u = mix(g.bare1 ?? .22, 1, (k + rng.f(0, .8)) / n2), at = l1.at(u), pl = g.planar ?? .35, side = k % 2 ? 1 : -1, horiz = V().crossVectors(at.d, UP).normalize().multiplyScalar(side), o2 = perp(at.d, k * GOLD + a).lerp(horiz, pl).normalize(), L2 = L1 * (g.r2 ?? .42) * (1 - u * .45) * (1 + rng.n() * .2), l2 = axis(rng, at.p, lean(at.d, o2, u > .97 ? .1 : (g.ang2 ?? .85) + rng.n() * .15), L2, { seg: 6, wander: g.wander2 ?? .5, up: g.up2 ?? .2, droop: (g.droop2 ?? .2) * dr }), r2 = Math.min(R1(u) * .75, L2 * .02 + rT * .006), R2 = t => r2 * Math.max(.15, 1 - t * .85);
        P.tube(bm, l2, R2, { sides: 5 }); const n3 = Math.max(2, rng.round(N3 * (.6 + .4 * rng.r() * 2)));
        for (let m = 0; m < n3; m++) {
          const v = mix(.18, 1, (m + rng.f(0, .9)) / n3), b = l2.at(v), hz = V().crossVectors(b.d, UP).normalize().multiplyScalar(m % 2 ? 1 : -1), o3 = perp(b.d, m * GOLD + k).lerp(hz, pl).normalize(), L3 = (g.twigL ?? .055) * H * rng.f(.65, 1.25) * (g.hang ? 1 : clamp(1.15 - v * .35)), l3 = axis(rng, b.p, lean(b.d, o3, v > .95 ? .15 : (g.ang3 ?? .8) + rng.n() * .2), L3, { seg: g.hang ? 7 : 3, wander: g.wander3 ?? .4, up: g.up3 ?? .15, droop: (g.droop3 ?? .15) * dr }), r3 = Math.min(R2(v) * .8, L3 * (g.twigR ?? .012) + H * .0002);
          P.tube(tm, l3, t => r3 * (1 - t * .6), { sides: 3 }); twigs.push([l3, null, L3, h]);
        }
      }
    }
    if (g.env === 'cone') { const r2 = new RNG(Math.round(H * 1e4) + s), e = tr.at(1), T = axis(r2, e.p, e.d.clone().lerp(UP, .7).normalize(), H * .055, { seg: 4, wander: .05 }); P.tube(tm, T, t => H * .0014 * (1 - t * .7), { sides: 4 }); P.tips = (P.tips || []).concat({ T, L: H * .055 }); for (let i = 0; i < 9; i++) { const q = T.at(.1 + .07 * i), l = axis(r2, q.p, lean(q.d, perp(q.d, i * GOLD), .75), H * .022 * (1.1 - i * .09), { seg: 3, wander: .1 }); P.tube(tm, l, t => H * .0006, { sides: 3 }); twigs.push([l, null, H * .02, 1]); } } // a leading shoot, so a conifer ends in a point
    tips.push(...twigs);
  }
  const per = budget / Math.max(1, tips.length), size = H * (g.leafS ?? .02) * c.leafSize * mix(1.5, 1, age) * Math.pow(1 / q, .45);
  let done = 0; if (!P.bare) for (const [l, , L] of tips) {
    if (++done % 60 === 0) yield;
    const n = rng.round(per * rng.f(.7, 1.3)), tw = rng.n() * .06, ph = rng.f(0, 6.3); if (g.leafMode === 'tuft') { const e = l.at(1); for (let i = 0; i < n; i++) { const b = l.at(mix(.55, 1, i / n)), o = perp(b.d, i * GOLD + ph); P.leaf('leaf', b.p, lean(b.d, o, mix(1.1, .25, i / n) + rng.n() * .15), size * rng.f(.8, 1.15), .2, 1 + tw + rng.n() * .07); } continue; }
    for (let i = 0; i < n; i++) {
      if (rng.r() < c.drop) continue; const t = mix(g.leaf0 ?? .1, 1, (i + rng.r() * .7) / n), b = l.at(t), sd = i % 2 ? 1 : -1, hz = V().crossVectors(b.d, UP); if (hz.lengthSq() < .01) hz.set(1, 0, 0); const o = perp(b.d, (g.phyl ?? GOLD) * i + ph).lerp(hz.normalize().multiplyScalar(sd), g.flat ?? .45).normalize(), d = lean(b.d, o, (g.leafAng ?? .95) * (1 - t * .35) + rng.n() * .2); d.y -= (g.leafDroop ?? .35) * dr * rng.f(.4, 1.3); d.normalize();
      P.leaf('leaf', b.p, d, size * rng.f(.68, 1.18) * (1 - .25 * Math.max(0, t - .7)), g.face ?? .7, 1 + tw + rng.n() * .08);
    }
  }
  if (!P.bare) for (const { T, L } of P.tips || []) { const r2 = new RNG(Math.round(L * 1e5)); for (let i = 0; i < 16; i++) { const t = i / 15, q = T.at(t); P.leaf('leaf', q.p, lean(q.d, perp(q.d, i * GOLD), mix(.75, .12, t)), Math.min(size, L * .5) * mix(.95, .8, t), .3, 1); } } P.tips = null;
  if (g.flowers && c.bloom > 0) { const n = Math.round(g.flowers * c.bloom * W * q); for (let i = 0; i < n; i++) { const [l] = tips[rng.i(0, tips.length - 1)], b = l.at(rng.f(.1, 1)), d = perp(b.d, rng.f(0, 6.3)).add(V(0, .45, 0)).add(b.d.clone().multiplyScalar(.4)).normalize(), e = b.p.clone().addScaledVector(d, H * (g.flowerS ?? .01) * .3); for (const k of g.flowerParts ?? ['flower']) P.put(k, e, d, rng.dir(), H * (g.flowerS ?? .01) * rng.f(.8, 1.12), 1 + rng.n() * .05); } }
  if (g.fruits && c.fruit > 0) { const n = Math.round(g.fruits * c.fruit * W * (.7 + .3 * q)), fs = H * (g.fruitS ?? .02) * c.fruitSize; hang(P, tips.map(t => t[0]), n, fs, g, c); }
  return { H, tips };
}

// Fruit on short stalks beneath shoots, spaced so that bodies don't intersect.
export function hang(P, shoots, n, fs, g, c) {
  const { rng } = P, done = []; let tries = 0;
  while (done.length < n && tries++ < n * 12 && shoots.length) {
    const b = shoots[rng.i(0, shoots.length - 1)].at(rng.f(.25, 1)), many = rng.i(1, Math.max(1, Math.round(g.perSpur ?? 1)));
    for (let k = 0; k < many && done.length < n; k++) {
      const o = rng.dir().setY(0).multiplyScalar(g.stalkSpread ?? .25), d0 = V(o.x, g.upright ? .9 : -.5, o.z).normalize(), L = fs * (g.stalkL ?? .4) * rng.f(.7, 1.25), st = axis(rng, b.p, d0, L, { seg: 4, wander: .12, droop: g.upright ? 0 : .8 }), e = st.at(1), dn = g.upright ? e.d.lerp(UP, .3) : e.d.lerp(V(0, -1, 0), .6).normalize(), s = fs * rng.f(.78, 1.12), ce = e.p.clone().addScaledVector(dn, s * .5), R = s * (g.fruitR ?? .5);
      if (ce.y - R < .02 * fs || done.some(q => q.c.distanceTo(ce) < (q.r + R) * .93)) continue; done.push({ c: ce, r: R }); const up = rng.dir();
      P.tube(g.stalkMat ?? g.twigMat ?? 'bark', st, () => fs * (g.stalkR ?? .022), { sides: 5 }); P.put('fruit', e.p.clone().addScaledVector(dn, -s * (g.sink ?? 0)), dn, up, s, 1 + rng.n() * .05); if (g.calyx) P.put('calyx', e.p, dn, up, s, 1);
    }
  }
}
