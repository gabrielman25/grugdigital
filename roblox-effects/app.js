(function () {
var defs = {
"./core.js": function (module, exports, require) {
// Recipe + time -> every part. Plain math only, no state, so the page
// preview and the Luau player (roblox/EffectPlayer.lua) give the same numbers.
// Keep the two files in step: tools/compare.py checks them against each other.
'use strict';
const TAU = Math.PI * 2, M = 2147483647;
const { sin, cos, sqrt, exp, floor, abs, min, max, atan2, pow } = Math;

// Repeatable random number 0..1 from four whole numbers.
function rnd(a, b, c, d) {
  let h = (a * 7919 + b * 104729 + c * 1299709 + d * 15485863 + 12345) % M;
  for (let i = 0; i < 4; i++) h = (h * ((h % 32749) + 16807) + 12043) % M;
  return h / M;
}
const lerp = (a, b, u) => a + (b - a) * u;
const clamp = (x, a, b) => (x < a ? a : x > b ? b : x);
const mod = (a, b) => { const m = a % b; return m < 0 ? m + b : m; };
const smooth = u => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));

const EASE = {
  lin: u => u, in2: u => u * u, in3: u => u * u * u,
  out2: u => 1 - (1 - u) * (1 - u), out3: u => 1 - (1 - u) * (1 - u) * (1 - u),
  out5: u => 1 - pow(1 - u, 5), io: smooth,
  back: u => { const v = u - 1; return 1 + 2.4 * v * v * v + 1.4 * v * v; },
  hump: u => sin(Math.PI * u),
};
// K: a named ease, or flat keys [u0,v0,u1,v1,...] joined smoothly.
function K(k, u) {
  if (typeof k === 'number') return k;
  if (typeof k === 'string') return EASE[k](clamp(u, 0, 1));
  const n = k.length;
  if (u <= k[0]) return k[1];
  for (let i = 2; i < n; i += 2) if (u < k[i]) return lerp(k[i - 1], k[i + 1], smooth((u - k[i - 2]) / (k[i] - k[i - 2])));
  return k[n - 1];
}

// quaternions [x,y,z,w]
const qmul = (a, b) => [
  a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1],
  a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0],
  a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3],
  a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]];
const qaxis = (x, y, z, a) => { const s = sin(a / 2); return [x * s, y * s, z * s, cos(a / 2)]; };
function qrot(q, v) {
  const [x, y, z, w] = q, [a, b, c] = v;
  const tx = 2 * (y * c - z * b), ty = 2 * (z * a - x * c), tz = 2 * (x * b - y * a);
  return [a + w * tx + y * tz - z * ty, b + w * ty + z * tx - x * tz, c + w * tz + x * ty - y * tx];
}
// turn that points a part's own Y axis along d
function qalong(d) {
  const l = sqrt(d[0] * d[0] + d[1] * d[1] + d[2] * d[2]);
  if (l < 1e-6) return [0, 0, 0, 1];
  const y = d[1] / l;
  if (y < -0.99999) return [1, 0, 0, 0];
  const w = 1 + y, x = d[2] / l, z = -d[0] / l, m = sqrt(x * x + z * z + w * w);
  return [x / m, 0, z / m, w / m];
}
function qslerp(a, b, u) { // normalized lerp, short way round
  const s = a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3] < 0 ? -1 : 1;
  const r = [0, 1, 2, 3].map(i => lerp(a[i], b[i] * s, u));
  const m = sqrt(r[0] * r[0] + r[1] * r[1] + r[2] * r[2] + r[3] * r[3]);
  return r.map(v => v / m);
}

const DEF = {
  shape: 'block', mat: 'neon', n: 10, strands: 1,
  t0: 0, spread: 0, order: 'rnd', life: [1, 1], cyc: 0,
  at: [0, 0, 0], pitch: 0, yaw: 0, bank: 0, turn: 0,
  path: 'cyl', size: [1, 1], dim: [1, 1, 1], jit: 0, sk: [0, 0, 0.15, 1, 1, 0], syk: 1, sf: 1, stretch: 0,
  col: [0], colBy: 'u', cj: 0, tr: 0, env: 1, floor: 0,
  // cyl
  a0: 0, arc: 1, aj: 0, w: [0, 0], ak: 'lin', r0: [0, 0], r1: null, rk: 'lin', y0: [0, 0], y1: null, yk: 'lin',
  fr: 0, fy: 0, disc: 0, sway: 0, swayN: 1,
  // bal
  wk: 1, gk: 1,
  box: [0, 0, 0], vy: [0, 0], vo: [0, 0], g: 30, drag: 0, bounce: 0,
  // rot
  rot: 'tumble', spin: [0, 0], tilt: [0, 0], roll: 1,
};
function normalize(r) { return { ...r, layers: r.layers.map(l => ({ ...DEF, ...l, mem: null, lag: null })) }; }

function anchorAt(a, t, T, st) {
  if (!a) return [0, 0, 0];
  if (a.type === 'go') { // travel from a to b with an arc of height h
    const u = clamp((t - a.t0) / (a.t1 - a.t0), 0, 1), e = K(a.e, u);
    return [lerp(a.a[0], a.b[0], e), lerp(a.a[1], a.b[1], e) + a.h * 4 * e * (1 - e), lerp(a.a[2], a.b[2], e)];
  }
  // orbit: whole turns per loop, so it always joins
  const p = t / T, g = TAU * (a.turns * p + a.ph + st), r = a.r + a.rv * sin(TAU * (a.rn * p + st));
  return [r * cos(g), a.y + a.yv * sin(TAU * (a.yn * p + st + 0.25)), r * sin(g)];
}

// Position in the layer's own space. e: { u, age, life, f, st, i, c, R }
function pathAt(L, e, u, age) {
  const R = e.R;
  if (L.path === 'cyl') {
    const pick = L.disc ? sqrt(R(1)) : R(1);
    const r0 = lerp(L.r0[0], L.r0[1], pick), r1 = L.r1 ? lerp(L.r1[0], L.r1[1], pick) : r0;
    const y0 = lerp(L.y0[0], L.y0[1], R(2)), y1 = L.y1 ? lerp(L.y1[0], L.y1[1], R(3)) : y0;
    const a = TAU * (L.a0 + e.f * L.arc + e.st + (R(4) - 0.5) * L.aj) + lerp(L.w[0], L.w[1], R(5)) * K(L.ak, u);
    const r = lerp(r0, r1, K(L.rk, u)) + e.f * L.fr, y = lerp(y0, y1, K(L.yk, u)) + e.f * L.fy;
    let x = r * cos(a), z = r * sin(a);
    if (L.sway) {
      const s = L.sway * smooth(u * 2.5);
      x += s * sin(TAU * (L.swayN * u + R(6))); z += s * sin(TAU * (L.swayN * 0.8 * u + R(7)));
    }
    return [x, y, z];
  }
  if (L.path === 'bal') {
    const a = TAU * (L.a0 + e.f * L.arc + e.st + (R(4) - 0.5) * L.aj);
    const r0 = lerp(L.r0[0], L.r0[1], R(1)), vo = lerp(L.vo[0], L.vo[1], R(5));
    const d = L.drag > 0 ? (1 - exp(-L.drag * age)) / L.drag : age;
    let y = L.box[1] * (R(9) * 2 - 1) + lerp(L.y0[0], L.y0[1], R(2)), v = lerp(L.vy[0], L.vy[1], R(3)), t = age;
    let h = r0 + vo * d;
    if (L.bounce > 0) {
      for (let b = 0; b < 4; b++) {
        const hit = (v + sqrt(max(0, v * v + 2 * L.g * (y - e.fl)))) / L.g;
        if (t < hit || b === 3) { if (b === 3) { y = e.fl; v = 0; t = 0; } break; }
        t -= hit; v = (L.g * hit - v) * L.bounce; y = e.fl;
      }
    }
    y += v * t - 0.5 * L.g * t * t;
    return [h * cos(a) + L.box[0] * (R(8) * 2 - 1), y, h * sin(a) + L.box[2] * (R(10) * 2 - 1)];
  }
  return [0, 0, 0];
}
// time at which a bouncing piece comes to rest
function restTime(L, e) {
  let y = L.box[1] * (e.R(9) * 2 - 1) + lerp(L.y0[0], L.y0[1], e.R(2)), v = lerp(L.vy[0], L.vy[1], e.R(3)), s = 0;
  for (let b = 0; b < 3; b++) {
    const hit = (v + sqrt(max(0, v * v + 2 * L.g * (y - e.fl)))) / L.g;
    s += hit; v = (L.g * hit - v) * L.bounce; y = e.fl;
  }
  return s;
}

// Corner j of a jagged bolt strand; moves smoothly, whole waves per loop.
function boltPt(L, S, li, st, j, p) {
  const u = j / L.segs, R = d => rnd(S, li, 1000 + st * 64 + j, d);
  let a = L.from, b = L.to;
  if (L.sph) { // ends wander over a ball
    const th = TAU * (rnd(S, li, st, 901) + L.sphTurn * p * (st % 2 ? -1 : 1)), y = rnd(S, li, st, 902) * 1.6 - 0.8, q = sqrt(1 - y * y);
    const yy = y + 0.18 * sin(TAU * (p + rnd(S, li, st, 903)));
    b = [L.to[0] + L.sph * q * cos(th), L.to[1] + L.sph * yy, L.to[2] + L.sph * q * sin(th)];
  } else if (st > 0) { // side branch: leaves the main strand part way
    const k = 1 + (st * 2 - 1) % (L.segs - 2), m = boltPt(L, S, li, 0, k, p), g = TAU * (st * 0.382 + rnd(S, li, st, 904) * 0.2);
    a = m; b = [m[0] + L.br * cos(g), m[1] - L.br * 0.75, m[2] + L.br * sin(g)];
  }
  const A = L.amp * (st > 0 && !L.sph ? 0.45 : 1) * sin(Math.PI * clamp(u, 0, 1)) ;
  const wob = (d, k) => (R(d) * 2 - 1) + L.wob * sin(TAU * (k * p + R(d + 5)));
  return [lerp(a[0], b[0], u) + A * wob(1, L.wn), lerp(a[1], b[1], u) + A * 0.35 * wob(2, L.wn + 1), lerp(a[2], b[2], u) + A * wob(3, L.wn)];
}

const mixCol = (P, idx, v) => {
  const n = idx.length - 1, x = clamp(v, 0, 1) * n, i = min(floor(x), max(n - 1, 0)), a = P[idx[i]], b = P[idx[min(i + 1, n)]], k = x - i;
  return [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
};

const late = (L, S, li, i) => { const m = L.lag || (L.lag = new Float64Array(L.n).fill(-1)); return m[i] >= 0 ? m[i] : (m[i] = rnd(S, li, i, 77)); };

// Everything at time t. out: list of { on, p, q, s, c, tr, shape, mat }
function sample(rec, time) {
  const T = rec.dur, out = [];
  const SC = rec.scale || 1;
  let t = time * (rec.speed || 1);
  if (rec.loop) t = mod(t, T);
  for (let li = 0; li < rec.layers.length; li++) {
    const L = rec.layers[li], S = rec.seed, P = rec.pal;
    const per = floor(L.n / L.strands), env = K(L.env, t / T);
    const frame = qmul(qmul(qaxis(0, 1, 0, L.yaw * TAU + L.turn * TAU * t / T), qaxis(0, 0, 1, L.bank * TAU)), qaxis(1, 0, 0, L.pitch * TAU));
    for (let i = 0; i < L.n; i++) {
      const st = floor(i / per), fi = i % per, f = per > 1 ? fi / (L.arc % 1 === 0 && L.path !== 'bolt' && L.path !== 'grid' && L.order !== 'seq' ? per : per - 1) : 0;
      const part = { on: false, p: [0, 0, 0], q: [0, 0, 0, 1], s: [0, 0, 0], c: [0, 0, 0], tr: 0, shape: L.shape, mat: L.mat };
      out.push(part);
      if (st >= L.strands) continue;
      let c = 0, birth, age;
      if (L.cyc > 0) {
        const D = T / L.cyc, ph = (L.order === 'seq' ? f * (per - 1) / per : (i + late(L, S, li, i) * 0.9) / L.n * 0.99999) * (L.spread > 0 ? L.spread : 1) + L.t0;
        const x = t / D - ph, k = floor(x);
        c = mod(k, L.cyc); age = (x - k) * D; birth = mod((k + ph) * D, T);
      } else {
        birth = L.t0 + L.spread * (L.order === 'seq' ? f : L.order === 'ctr' ? abs(f * 2 - 1) : late(L, S, li, i));
        // a side branch waits until the main bolt has reached the corner it leaves from
        if (L.path === 'bolt' && st > 0 && !L.sph) birth = L.t0 + L.spread * ((1 + (st * 2 - 1) % (L.segs - 2)) / L.segs + f * 0.6);
        age = t - birth;
      }
      const base = (i * max(1, L.cyc) + c) * 42, mem = L.mem || (L.mem = new Float64Array(L.n * max(1, L.cyc) * 42).fill(-1));
      const R = d => { const m = mem[base + d]; return m >= 0 ? m : (mem[base + d] = rnd(S, li, i + c * 512, d)); };
      const life = lerp(L.life[0], L.life[1], R(20));
      if (age < 0 || age >= life) continue;
      const u = age / life, e = { u, age, life, f, st: st / L.strands, i, c, R, fl: 0 };
      const s0 = lerp(L.size[0], L.size[1], R(21)) * K(L.sk, u) * K(L.sf, f) * env;
      const s = [s0 * L.dim[0] * (1 + L.jit * (R(22) * 2 - 1)), s0 * L.dim[1] * (1 + L.jit * (R(23) * 2 - 1)) * K(L.syk, u), s0 * L.dim[2] * (1 + L.jit * (R(24) * 2 - 1))];
      e.fl = L.path === 'bal' ? L.floor + 0.45 * lerp(L.size[0], L.size[1], R(21)) * L.dim[1] - L.at[1] : 0;
      let p, q, cv = L.colBy === 'f' ? f : u;
      if (L.path === 'bolt') {
        const pt = t / T, a = boltPt(L, S, li, st, fi, pt), b = boltPt(L, S, li, st, fi + 1, pt);
        const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], len = sqrt(d[0] * d[0] + d[1] * d[1] + d[2] * d[2]);
        p = [a[0] + d[0] / 2, a[1] + d[1] / 2, a[2] + d[2] / 2]; q = qalong(d); s[1] = len + s0 * 0.7;
        if (st > 0 && !L.sph) { s[0] *= 0.6; s[2] *= 0.6; }
      } else if (L.path === 'grid') {
        const gx = fi % L.nx, gz = floor(fi / L.nx), x = (gx - (L.nx - 1) / 2) * L.gap, z = (gz - (L.nx - 1) / 2) * L.gap, r = sqrt(x * x + z * z);
        if (r > L.gr) continue;
        let h = 0;
        for (const w of L.waves) h += w[0] * sin(TAU * ((w[1] ? r : 0) * w[2] + x * w[3] + z * w[4] - w[5] * (L.cyc > 0 ? t / T : age))) * (w[6] ? exp(-w[6] * r) : 1);
        const k = K(L.gk, r / L.gr), H = max(0.05, (L.base + h * K(L.wk, u)) * k);
        s[0] = L.gap * L.fill * K(L.sk, u); s[2] = s[0]; s[1] = H * K(L.sk, u);
        p = [x, s[1] / 2, z]; q = [0, 0, 0, 1]; cv = (h * K(L.wk, u) / L.wmax + 1) / 2;
      } else {
        p = pathAt(L, e, u, age);
        const roll = L.roll ? qaxis(0, 1, 0, R(30) * TAU) : [0, 0, 0, 1];
        if (L.rot === 'tumble') {
          const y = R(31) * 2 - 1, g = R(32) * TAU, m = sqrt(1 - y * y), w = lerp(L.spin[0], L.spin[1], R(33));
          const ang = R(34) * TAU + w * (L.drag > 0 ? (1 - exp(-L.drag * age)) / L.drag : age);
          q = qmul(qaxis(m * cos(g), y, m * sin(g), ang), roll);
          if (L.path === 'bal' && L.bounce > 0) q = qslerp(q, roll, smooth((age / restTime(L, e) - 0.45) / 0.55));
        } else if (L.rot === 'up') {
          q = qmul(roll, qaxis(0, 1, 0, lerp(L.spin[0], L.spin[1], R(33)) * age));
        } else if (L.rot === 'out') { // lean away from the middle, own Y axis leads
          const g = atan2(p[2], p[0]), tl = lerp(L.tilt[0], L.tilt[1], R(35));
          q = qmul(qmul(qaxis(0, 1, 0, -g), qaxis(0, 0, 1, -tl)), qmul(roll, qaxis(0, 1, 0, lerp(L.spin[0], L.spin[1], R(33)) * age)));
        } else if (L.rot === 'disc') { // cylinder lying flat, its own X axis up
          q = qaxis(0, 0, 1, Math.PI / 2);
        } else { // vel: own Y axis follows the motion
          const h = 0.004, a = pathAt(L, e, max(0, u - h), max(0, age - h * life)), b = pathAt(L, e, u + h, age + h * life);
          const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
          q = qmul(qalong(d), roll);
          if (L.stretch) s[1] *= 1 + min(3, L.stretch * sqrt(d[0] * d[0] + d[1] * d[1] + d[2] * d[2]) / (2 * h * life));
        }
      }
      p = qrot(frame, p); q = qmul(frame, q);
      const an = anchorAt(L.anchor, L.bornOn ? birth : t, T, st / L.strands);
      p = [p[0] + an[0] + L.at[0], p[1] + an[1] + L.at[1], p[2] + an[2] + L.at[2]];
      if (max(s[0], s[1], s[2]) < 0.04 || min(s[0], s[1], s[2]) <= 0.004) continue;
      if (L.shape === 'ball') { const m = min(s[0], s[1], s[2]); s[0] = m; s[1] = m; s[2] = m; }
      part.on = true; part.q = q;
      part.p = [p[0] * SC, p[1] * SC, p[2] * SC]; part.s = [s[0] * SC, s[1] * SC, s[2] * SC];
      part.c = mixCol(P, L.col, cv + (R(40) - 0.5) * L.cj); part.tr = K(L.tr, u);
    }
  }
  return out;
}
const count = rec => rec.layers.reduce((a, l) => a + l.n, 0);
const length = rec => rec.dur / (rec.speed || 1); // seconds as played
// four telling times: evenly through a loop, or spread over where most of a one-shot can be seen
function moments(n, k = 4) {
  const D = length(n); if (n.loop) return [...Array(k)].map((_, i) => D * (i + 0.3) / k);
  const a = [], N = 60; let sum = 0;
  for (let i = 0; i < N; i++) { let v = 0; for (const p of sample(n, D * i / N)) if (p.on) v += Math.min(3, pow(p.s[0] * p.s[1] * p.s[2], 2 / 3)) * (p.mat === 'neon' ? 2 : 0.5); sum += v; a.push(sum); }
  return [0.05, 0.3, 0.6, 0.88].slice(0, k).map(q => D * a.findIndex(v => v >= q * sum) / N);
}
module.exports = { moments, length, qmul, qaxis, qrot, anchorAt, rnd, lerp, clamp, smooth, K, EASE, DEF, normalize, sample, count, TAU };

},
"./pieces.js": function (module, exports, require) {
// Reusable pieces of motion and shape. Each returns one or more layers for core.js.
// o overrides anything, so a new effect family is mostly a new arrangement of these.
'use strict';
const L = (d, o) => ({ ...d, ...o });
const T = 4; // every effect lasts 4 seconds, so clips and catalog tiles line up

module.exports = {
  T,
  // always there (loops only)
  still: o => L({ cyc: 1, life: [T, T], sk: 1, spin: [0, 0] }, o),
  // tongues of fire: big low blocks that rise, turn, narrow and shrink
  flames: o => L({ n: 40, cyc: 4, aj: 1, life: [0.7, 1], r0: [0, 1.6], r1: [0, 0.5], disc: 1, rk: 'io', y0: [0.3, 0.9], y1: [3, 6], yk: 'lin', sway: 0.35,
    size: [0.8, 1.4], jit: 0.2, sk: [0, 0.2, 0.18, 1, 1, 0], spin: [1, 3.5], col: [0, 1, 2, 3], cj: 0.3 }, o),
  embers: o => L({ n: 18, cyc: 2, aj: 1, life: [1.3, 2], r0: [0.2, 1.8], r1: [0.5, 2.6], y0: [0.5, 2], y1: [6, 10], yk: 'out2', sway: 0.9, swayN: 1.5,
    size: [0.14, 0.32], sk: [0, 0, 0.15, 1, 0.6, 0.8, 1, 0], spin: [2, 6], col: [1, 2], cj: 0.4 }, o),
  // pieces thrown out that fall, bounce, roll and come to rest flat, then shrink
  debris: o => L({ path: 'bal', mat: 'plastic', n: 22, life: [1.5, 2.3], arc: 1, aj: 0.06, r0: [0.5, 1.5], y0: [0.4, 1], vo: [4, 9], vy: [8, 16], g: 34, bounce: 0.38, drag: 0.9,
    spin: [5, 11], size: [0.4, 1], jit: 0.25, sk: [0, 0.3, 0.06, 1, 0.72, 1, 1, 0], col: [4, 5, 6], colBy: 'f', cj: 0.9 }, o),
  // droplets: pulled long by their speed
  drops: o => L({ path: 'bal', n: 30, aj: 0.12, life: [0.8, 1.2], r0: [0.6, 1.2], vo: [2, 5], vy: [8, 13], g: 26, rot: 'vel', stretch: 0.09, size: [0.3, 0.6],
    sk: [0, 0.2, 0.12, 1, 0.7, 0.9, 1, 0], col: [0, 1, 2], cj: 0.6 }, o),
  // flat ring of blocks that races outward along the ground
  shock: o => L({ n: 26, life: [0.6, 0.6], r0: [0.8, 0.8], r1: [8, 8], rk: 'out3', y0: [0.25, 0.25], rot: 'out', roll: 0, size: [1, 1], dim: [0.6, 0.4, 1.6],
    sk: [0, 0.3, 0.25, 1, 1, 0], col: [0, 1, 2] }, o),
  // stones punched up out of the ground, leaning outward; hold, then sink back
  upheave: o => L({ mat: 'plastic', n: 11, life: [2, 2.5], arc: 1, aj: 0.05, r0: [3, 3.5], y0: [-2, -1.6], y1: [0.3, 0.7], yk: [0, 0, 0.09, 1.25, 0.16, 1, 0.72, 1, 1, 0],
    rot: 'out', roll: 0, tilt: [0.35, 0.75], size: [1.5, 2.3], dim: [0.75, 1.3, 0.95], jit: 0.22, sk: [0, 0.6, 0.08, 1, 0.8, 1, 1, 0.35], col: [4, 5, 6], colBy: 'f', cj: 1 }, o),
  // soft puffs that swell, slow down and shrink away
  dust: o => L({ mat: 'plastic', n: 18, life: [0.9, 1.5], arc: 1, aj: 0.1, r0: [1, 2.5], r1: [4.5, 7], rk: 'out3', y0: [0.3, 0.6], y1: [1, 2.6], yk: 'out2',
    size: [0.8, 1.7], sk: [0, 0.2, 0.22, 1, 0.5, 0.8, 1, 0], spin: [0.5, 1.8], col: [5, 6], cj: 1 }, o),
  // bits drawn in from all around, speeding up as they arrive
  gather: o => L({ n: 26, spread: 0.7, life: [0.6, 0.8], r0: [5, 7], r1: [0.1, 0.4], rk: 'in2', y0: [0.5, 7], y1: [3, 3.4], yk: 'in2', w: [1.5, 2.6], ak: 'in2',
    size: [0.25, 0.55], sk: [0, 0, 0.3, 1, 0.85, 0.9, 1, 0], spin: [3, 7], col: [2, 1, 0], cj: 0.4 }, o),
  // ribbon: blocks dropped behind a runner that circles upward
  spiral: o => L({ n: 44, strands: 2, order: 'seq', spread: 0.9, life: [0.6, 0.7], rot: 'out', roll: 0, arc: 1.5, r0: [2.6, 2.6], fy: 8, y0: [0.3, 0.3],
    size: [0.5, 0.5], dim: [0.45, 1, 1.5], sk: [0, 0, 0.18, 1, 0.45, 0.85, 1, 0], col: [0, 1, 2] }, o),
  // ring of ground marks that turns. Many marks passing one spot would flicker there, so a full ring turns only
  // part of the way each loop; all its marks are alike, so it still joins
  sigil: o => { const l = L({ cyc: 1, life: [T, T], sk: 1, n: 16, rot: 'out', roll: 0, r0: [3.4, 3.4], y0: [0.12, 0.12], size: [1, 1], dim: [0.22, 0.16, 0.8], turn: 1, col: [1, 0], colBy: 'f' }, o); return l.n * Math.abs(l.turn) > 10 ? { ...l, turn: Math.sign(l.turn) * 8 / l.n, col: [l.col[1]], spread: 0.0001 } : l; },
  // rising motes
  motes: o => L({ n: 22, cyc: 2, aj: 1, life: [1.4, 2], r0: [1.8, 3.8], y0: [0.2, 1], y1: [4.5, 8], yk: 'lin', w: [0.4, 1.4], size: [0.18, 0.42], sk: [0, 0, 0.25, 1, 0.6, 0.8, 1, 0],
    spin: [1, 4], sway: 0.3, col: [0, 1, 2], cj: 0.5 }, o),
  // jagged bolt made of long blocks; ends taper through sf
  bolt: o => L({ path: 'bolt', n: 9 * 4, strands: 4, segs: 9, from: [0, 15, 0], to: [0, 0, 0], amp: 1.7, wob: 0.16, wn: 3, br: 3.6, sph: 0, sphTurn: 0,
    order: 'seq', spread: 0.22, life: [1, 1.05], size: [0.5, 0.5], sk: [0, 0, 0.16, 1, 0.4, 0.72, 1, 0], sf: [0, 1, 1, 0.6], col: [0, 1, 2] }, o),
  // square of columns whose tops ride waves: [height, radial?, per stud r, per stud x, per stud z, cycles, fade by r]
  waves: o => L({ path: 'grid', cyc: 1, life: [T, T], sk: 1, nx: 11, n: 121, gap: 1, gr: 5.4, fill: 0.94, base: 0.7, wk: 1, gk: [0, 1, 0.7, 1, 1, 0.45], wmax: 0.55,
    waves: [[0.32, 1, 0.22, 0, 0, 2, 0], [0.18, 0, 0, 0.13, 0.09, 1, 0]], col: [3, 2, 1, 0], colBy: 'h', cj: 0.12 }, o),
};

},
"./figure.js": function (module, exports, require) {
// The preview figure: plain light gray blocks that act out how an effect is used.
// One-piece arms and legs, no face, no clothes, one color. Preview only: exports leave it out.
// Poses are keys on the recipe's own clock, so they always fit the effect.
// Everything faces +Z. The figure's right hand is on -X.
'use strict';
const { K, qmul, qaxis, qrot, anchorAt, lerp, smooth, clamp, TAU } = require('./core.js');
const GRAY = [0.66, 0.67, 0.69], { sqrt, cos, sin, abs, max, atan2 } = Math;
const unit = v => { const l = sqrt(v[0] * v[0] + v[1] * v[1] + v[2] * v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };
const REST_R = [-0.14, -1, 0.04], REST_L = [0.14, -1, 0.04];

// aim keys: [time, x, y, z, ease into this key: 's' smooth, 'l' steady, 'o' slows down, 'i' speeds up]
function aim(keys, t) {
  if (t <= keys[0][0]) return unit(keys[0].slice(1, 4));
  for (let i = 1; i < keys.length; i++) {
    const a = keys[i - 1], b = keys[i];
    if (t < b[0]) {
      let u = (t - a[0]) / (b[0] - a[0]); const e = b[4] || 's';
      u = e === 'l' ? u : e === 'o' ? 1 - (1 - u) * (1 - u) : e === 'i' ? u * u : smooth(u);
      const A = unit(a.slice(1, 4)), B = unit(b.slice(1, 4)), v = [0, 1, 2].map(k => lerp(A[k], B[k], u));
      if (abs(v[0]) + abs(v[1]) + abs(v[2]) < 0.25) v[2] += 0.5; // opposite ways: go round the front
      return unit(v);
    }
  }
  return unit(keys[keys.length - 1].slice(1, 4));
}
// turn that takes a hanging arm (0,-1,0) to d
function hang(d) {
  const w = 1 - d[1]; if (w < 1e-4) return [1, 0, 0, 0];
  const x = -d[2], z = d[0], m = sqrt(x * x + z * z + w * w); return [x / m, 0, z / m, w / m];
}
const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];

function figure(rec, time) {
  const F = rec.fig; if (!F) return [];
  let t = time * (rec.speed || 1); if (rec.loop) t %= rec.dur; t = Math.min(t, rec.dur);
  const k = (key, d = 0) => (F[key] === undefined ? d : K(F[key], t)), SC = rec.scale || 1;
  let yaw = F.yaw || 0, at = [(F.at ? F.at[0] : 0) * SC, 0, (F.at ? F.at[1] : 0) * SC];
  if (F.orbit) { const a = anchorAt(F.orbit, t, rec.dur, 0), b = anchorAt(F.orbit, t + 0.01, rec.dur, 0); at = [a[0] * SC, 0, a[2] * SC]; yaw = atan2(b[0] - a[0], b[2] - a[2]); }
  const base = qaxis(0, 1, 0, yaw), go = qrot(base, [k('x'), k('y'), k('z')]);
  const lr = k('lr'), ll = k('ll'), drop = 2 * (1 - cos(max(abs(lr), abs(ll))));
  const root = add(at, go), hip = [root[0], root[1] + 2 - drop, root[2]];
  const low = qmul(base, qaxis(0, 1, 0, k('turn') + TAU * (F.spin || 0) * t / rec.dur)), top = qmul(qmul(low, qaxis(0, 1, 0, k('tw'))), qaxis(1, 0, 0, k('ln')));
  const out = [], put = (p, q, s) => out.push({ on: true, p, q, s, c: GRAY, tr: 0, shape: 'block', mat: 'plastic' });
  put(add(hip, qrot(top, [0, 1, 0])), top, [2, 2, 1]);
  const hq = qmul(top, qaxis(1, 0, 0, k('nod'))); put(add(hip, qrot(top, [0, 2.6, 0])), hq, [1.2, 1.2, 1.2]);
  for (const s of [-1, 1]) { // legs: right (-X) then left
    const q = qmul(low, qaxis(1, 0, 0, -(s < 0 ? lr : ll))); put(add(add(hip, qrot(low, [s * 0.5, 0, 0])), qrot(q, [0, -1, 0])), q, [0.98, 2, 0.98]);
  }
  for (const s of [-1, 1]) {
    const d0 = aim((s < 0 ? F.r : F.l) || [[0, ...(s < 0 ? REST_R : REST_L)]], t), d = F.own ? qrot(top, d0) : qrot(base, d0);
    const sh = add(hip, qrot(top, [s * 1.5, 1.5, 0])), q = hang(d);
    put(add(sh, d.map(v => v * 0.5)), q, [0.98, 2, 0.98]);
    if (F.stick && (s < 0 || F.stick === 2)) { const n = F.reach || 3.4; put(add(sh, d.map(v => v * (1.35 + n / 2))), q, [0.26, n, 0.26]); }
  }
  return out;
}

// ------------------------------------------------ acts
const R0 = REST_R, L0 = REST_L;
const stance = (a, b, w = 0.38) => ({ lr: [a, 0, a + 0.25, -w, b, -w, b + 0.4, 0], ll: [a, 0, a + 0.25, w, b, w, b + 0.4, 0] });
// where the tip of a swing is: same frame as the layers in core.js
function tip(w, f) {
  const a = TAU * (w.a0 + w.arc * f), q = qmul(qmul(qaxis(0, 1, 0, (w.yaw || 0) * TAU), qaxis(0, 0, 1, (w.bank || 0) * TAU)), qaxis(1, 0, 0, (w.pitch || 0) * TAU));
  const p = qrot(q, [w.R * cos(a), 0, w.R * sin(a)]); return add(p, w.at || [0, 3.2, 0]);
}
const ACT = {
  idle: () => ({ r: [[0, ...R0], [2, -0.2, -1, 0.1], [4, ...R0]], l: [[0, ...L0], [2, 0.2, -1, 0.1], [4, ...L0]], ln: [0, 0, 2, 0.03, 4, 0] }),
  // arm (or both) follows the leading edge of every swing
  swing(list, o = {}) {
    const keys = { r: [], l: [] }, tw = [], first = list[0].t0, last = list[list.length - 1], end = last.t0 + last.dur;
    const from = v => { const s = unit(add(v, [1.5, -3.5, 0])); return s; };
    for (const h of ['r', 'l']) {
      const mine = list.filter(w => (w.hand || 'r') === h), rest = h === 'r' ? R0 : L0, sx = h === 'r' ? 1.5 : -1.5;
      if (!mine.length) { keys[h] = [[0, ...rest], [first, 0.75, -0.6, -0.35], [end, 0.8, -0.45, -0.3], [end + 0.55, ...rest]]; continue; }
      keys[h].push([Math.max(0, mine[0].t0 - 0.45), ...rest]);
      mine.forEach((w, i) => {
        const d = f => unit(add(tip(w, f), [sx, -3.5, 0]));
        keys[h].push([w.t0 - 0.06, ...d(-0.12), 's'], [w.t0, ...d(0), 'i']);
        for (let j = 1; j <= 8; j++) keys[h].push([w.t0 + w.dur * j / 8, ...d(j / 8), 'l']);
        const nx = mine[i + 1], gap = nx ? nx.t0 - w.t0 - w.dur : 9;
        if (gap > 0.2) keys[h].push([w.t0 + w.dur + 0.1, ...d(1.08), 'o']);
        if (!nx) keys[h].push([w.t0 + w.dur + 0.3, ...d(1.1), 's'], [w.t0 + w.dur + 0.85, ...rest, 's']);
      });
      keys[h] = keys[h].filter((q, i, a) => !i || q[0] > a[i - 1][0] + 1e-4);
    }
    if (!o.noTwist) {
      tw.push(Math.max(0, first - 0.45), 0);
      list.forEach(w => { if (w.t0 <= tw[tw.length - 2]) return; const z = f => { const p = tip(w, f); return clamp(atan2(p[0], Math.max(p[2], 0.6)) * 0.5, -0.7, 0.7); }; tw.push(w.t0, z(0), w.t0 + w.dur, z(1)); });
      tw.push(end + 0.7, 0);
    }
    return { ...keys, ...(tw.length ? { tw } : {}), stick: o.both ? 2 : 1, ...stance(Math.max(0, first - 0.5), end + 0.2) };
  },
  // both hands up, jump, and down at t
  slam: t => ({ r: [[0, ...R0], [t - 0.4, -0.25, 1, -0.25], [t - 0.12, -0.2, 1, -0.1], [t, -0.12, -0.75, 0.75, 'i'], [t + 0.9, -0.12, -0.75, 0.7], [t + 1.5, ...R0]], l: [[0, ...L0], [t - 0.4, 0.25, 1, -0.25], [t - 0.12, 0.2, 1, -0.1], [t, 0.12, -0.75, 0.75, 'i'], [t + 0.9, 0.12, -0.75, 0.7], [t + 1.5, ...L0]],
    y: [t - 0.6, 0, t - 0.25, 2.2, t - 0.18, 2.2, t, 0], ln: [t - 0.6, 0, t - 0.25, -0.2, t, 0.75, t + 0.9, 0.7, t + 1.5, 0], lr: [t - 0.6, 0, t - 0.3, 0.4, t, -0.75, t + 0.9, -0.72, t + 1.5, 0], ll: [t - 0.6, 0, t - 0.3, -0.5, t, 0.75, t + 0.9, 0.72, t + 1.5, 0] }),
  stomp: t => ({ r: [[0, ...R0], [t - 0.3, -0.8, -0.2, 0.3], [t, -0.9, -0.6, 0], [t + 0.7, -0.6, -0.8, 0], [t + 1.2, ...R0]], l: [[0, ...L0], [t - 0.3, 0.8, -0.2, 0.3], [t, 0.9, -0.6, 0], [t + 0.7, 0.6, -0.8, 0], [t + 1.2, ...L0]],
    lr: [t - 0.65, 0, t - 0.22, 1.15, t - 0.15, 1.15, t, 0.12, t + 0.8, 0.12, t + 1.2, 0], ll: [0, 0], y: [t - 0.65, 0, t - 0.22, 1.15, t - 0.15, 1.15, t, 0], ln: [t - 0.6, 0, t - 0.2, -0.12, t, 0.2, t + 0.9, 0] }),
  // one hand pushes out at t and holds until e
  cast: (t, e = t + 0.7, both = 0) => ({ r: [[0, ...R0], [t - 0.45, -0.7, -0.5, -0.4], [t - 0.15, -0.5, -0.2, -0.6], [t, -0.05, 0.02, 1, 'i'], [e, -0.05, 0.02, 1], [e + 0.6, ...R0]],
    l: both ? [[0, ...L0], [t - 0.45, 0.7, -0.5, -0.4], [t - 0.15, 0.5, -0.2, -0.6], [t, 0.05, 0.02, 1, 'i'], [e, 0.05, 0.02, 1], [e + 0.6, ...L0]] : [[0, ...L0], [t - 0.2, 0.3, -0.6, 0.7], [t, 0.6, -0.8, -0.3], [e + 0.5, ...L0]],
    tw: both ? 0 : [t - 0.5, 0, t - 0.15, -0.55, t, 0.35, e, 0.3, e + 0.6, 0], ...stance(Math.max(0, t - 0.5), e, 0.42) }),
  // hold a charge between the hands, then push
  charge: (a, t, e) => ({ r: [[0, ...R0], [a, -0.15, -0.35, 0.8], [t - 0.25, -0.2, -0.3, 0.8], [t - 0.1, -0.35, -0.45, 0.45], [t, 0.12, 0, 1, 'i'], [e, 0.12, 0, 1], [e + 0.6, ...R0]], l: [[0, ...L0], [a, 0.15, -0.35, 0.8], [t - 0.25, 0.2, -0.3, 0.8], [t - 0.1, 0.35, -0.45, 0.45], [t, -0.12, 0, 1, 'i'], [e, -0.12, 0, 1], [e + 0.6, ...L0]],
    ln: [a, 0, t - 0.1, -0.12, t, 0.14, e, 0.1, e + 0.5, 0], ...stance(a, e, 0.42) }),
  // overarm throw, lets go at t
  toss: t => ({ r: [[0, ...R0], [t - 0.35, -0.5, 0.25, -0.9], [t - 0.16, -0.45, 0.6, -0.8], [t - 0.06, -0.25, 1, 0.1, 'i'], [t + 0.02, -0.1, 0.5, 0.9, 'l'], [t + 0.18, 0.35, -0.6, 0.7, 'o'], [t + 0.8, ...R0]], l: [[0, ...L0], [t - 0.3, 0.2, 0.2, 1], [t, 0.7, -0.5, -0.2], [t + 0.8, ...L0]],
    tw: [t - 0.6, 0, t - 0.2, -0.75, t + 0.05, 0.5, t + 0.4, 0.4, t + 0.9, 0], ln: [t - 0.6, 0, t - 0.2, -0.15, t + 0.1, 0.25, t + 0.9, 0], ...stance(Math.max(0, t - 0.6), t + 0.35, 0.45) }),
  punch: t => ({ r: [[0, ...R0], [t - 0.3, -0.7, -0.45, -0.5], [t - 0.12, -0.7, -0.4, -0.6], [t, 0.15, 0, 1, 'i'], [t + 0.35, 0.15, 0, 1], [t + 0.9, ...R0]], l: [[0, ...L0], [t - 0.3, 0.1, 0.1, 1], [t, 0.55, -0.4, -0.5], [t + 0.35, 0.55, -0.4, -0.5], [t + 0.9, ...L0]],
    tw: [t - 0.5, 0, t - 0.12, -0.7, t, 0.6, t + 0.35, 0.55, t + 0.9, 0], z: [t - 0.3, 0, t, 0.6, t + 0.5, 0.6, t + 1, 0], ...stance(Math.max(0, t - 0.5), t + 0.4, 0.5) }),
  // arms spread and rise from a to t, body floats a little
  rise: (a, t, e, h = 0.9) => ({ r: [[0, ...R0], [a, -0.5, -0.9, 0.25], [t, -0.75, 0.9, 0.1], [e, -0.7, 0.95, 0.1], [e + 0.7, ...R0]], l: [[0, ...L0], [a, 0.5, -0.9, 0.25], [t, 0.75, 0.9, 0.1], [e, 0.7, 0.95, 0.1], [e + 0.7, ...L0]], y: [a, 0, t, h, e, h, e + 0.6, 0], ln: [a, 0.12, t, -0.12, e, -0.1, e + 0.6, 0], nod: [a, 0.2, t, -0.3, e, -0.3, e + 0.6, 0] }),
  // one hand up to the sky, brought down at t
  call: (a, t) => ({ r: [[0, ...R0], [a, -0.2, 1, 0.12], [t - 0.22, -0.25, 1, -0.2], [t, -0.05, 0, 1, 'i'], [t + 0.7, -0.05, -0.1, 1], [t + 1.3, ...R0]], l: [[0, ...L0], [a, 0.5, -0.8, 0.1], [t, 0.7, -0.6, -0.4], [t + 1.2, ...L0]], nod: [0, 0, a, -0.35, t - 0.2, -0.35, t, 0.1, t + 1.2, 0], ln: [a, -0.08, t, 0.2, t + 0.7, 0.15, t + 1.3, 0], ...stance(Math.max(0, a - 0.3), t + 0.6, 0.35) }),
  // hands press out to hold a shield, loops
  brace: () => ({ r: [[0, -0.35, 0.25, 1], [2, -0.45, 0.32, 1], [4, -0.35, 0.25, 1]], l: [[0, 0.35, 0.25, 1], [2, 0.45, 0.32, 1], [4, 0.35, 0.25, 1]], lr: [0, -0.35], ll: [0, 0.35], ln: [0, 0.05, 2, 0.1, 4, 0.05] }),
  // arms out low, hovering, loops
  hover: (h = 0.8) => ({ r: [[0, -0.75, -0.55, 0.3], [2, -0.85, -0.3, 0.3], [4, -0.75, -0.55, 0.3]], l: [[0, 0.75, -0.55, 0.3], [2, 0.85, -0.3, 0.3], [4, 0.75, -0.55, 0.3]], y: [0, h, 2, h + 0.35, 4, h], lr: [0, -0.12], ll: [0, 0.1], ln: [0, 0, 2, -0.05, 4, 0] }),
  // cup a floating thing in front, loops
  hold: () => ({ r: [[0, -0.02, -0.15, 1], [2, -0.08, -0.05, 1], [4, -0.02, -0.15, 1]], l: [[0, 0.02, -0.15, 1], [2, 0.08, -0.05, 1], [4, 0.02, -0.15, 1]], lr: [0, -0.2], ll: [0, 0.2], nod: [0, 0.1] }),
  warm: () => ({ r: [[0, -0.05, -0.35, 1], [2, -0.12, -0.25, 1], [4, -0.05, -0.35, 1]], l: [[0, 0.05, -0.35, 1], [2, 0.12, -0.25, 1], [4, 0.05, -0.35, 1]], nod: [0, 0.18], ln: [0, 0.05, 2, 0.08, 4, 0.05] }),
  // n steps a loop, arms against legs
  run(orbit, n = 10) {
    const r = [], l = [], lr = [], ll = [], y = [];
    for (let i = 0; i <= n; i++) { const t = 4 * i / n, s = i % 2 ? 1 : -1; lr.push(t, 0.75 * s); ll.push(t, -0.75 * s); r.push([t, -0.15, -0.8, -0.75 * s]); l.push([t, 0.15, -0.8, 0.75 * s]); }
    return { orbit, own: 1, r, l, lr, ll, ln: [0, 0.18] };
  },
  // up out of the ground from a to t
  emerge: (a, t) => ({ y: [0, -7, a, -7, t, 0], r: [[0, -0.7, 0.5, 0.2], [t - 0.1, -0.7, 0.6, 0.2], [t + 0.5, ...R0]], l: [[0, 0.7, 0.5, 0.2], [t - 0.1, 0.7, 0.6, 0.2], [t + 0.5, ...L0]], nod: [a, -0.2, t, 0] }),
  reach: t => ({ r: [[0, ...R0], [t - 0.1, -0.1, -0.1, 1], [t + 0.25, -0.12, 0.5, 0.8], [t + 0.9, -0.15, 1, 0.2], [t + 1.6, -0.15, 1, 0.2], [t + 2.2, ...R0]], l: [[0, ...L0]], ln: [t - 0.6, 0, t, 0.15, t + 0.6, 0], nod: [t, 0, t + 0.8, -0.3, t + 1.6, -0.3, t + 2.2, 0] }),
};
module.exports = { figure, ACT, tip, GRAY };

},
"./elements.js": function (module, exports, require) {
// Elements: colors plus how that matter behaves. Families ask an element for a burst, a flow, a tail or a
// blade and get pieces that move like fire, water, stone and so on. Palette: 0-3 bright to deep neon, 4-6 solid.
'use strict';
const { TAU } = require('./core.js');
const hex = a => a.split(' ').map(h => [1, 3, 5].map(i => +(parseInt(h.slice(i - 1, i + 1), 16) / 255).toFixed(4)));
const THEMES = [
  ['Ember', 'fire', 'ffe27a ff9d2e ff5a1f c22a1c 6b5350 57423f 8a7068'], ['Blue flame', 'fire', 'd9fbff 6fd6ff 2f8dff 3a3fd0 55596e 444860 6f748c'],
  ['Magma', 'magma', 'ffd873 ff8f28 f04a1c a3231a 4e4446 3c3436 655a5c'], ['Tide', 'water', 'e6fbff 90e2ff 2fa8f2 1762cc 8d98a8 74808f a9b4c2'],
  ['Lagoon', 'water', 'e9fff6 8df5dc 22c9b7 0f7f96 8a9c98 70837f a6b8b3'], ['Quarry', 'stone', 'ffe3a8 ffc163 e08c3a 8f5a2e 9c9a96 807e7a b8b5ae'],
  ['Sandstone', 'stone', 'fff0c4 ffd98a e8ae58 a8743a d2ad78 b8935f e6c795'], ['Frost', 'ice', 'f3feff b0eeff 66caf6 3a84d8 cfeaf5 a8d5ea e8f7fc'],
  ['Storm', 'storm', 'f2eeff bba8ff 836fff 4e40d6 6e7288 565a70 868aa2'], ['Volt', 'storm', 'fffbd0 ffee6a ffcf2a d98c14 77756a 5f5d54 918f82'],
  ['Venom', 'toxic', 'efffa6 aef442 56cc30 23853c 6a4a8c 533a70 8560aa'], ['Bubblegum', 'toxic', 'ffe6f6 ffa6dc ff66bf c93a9e 7cc8e8 5fa9cc 9adcf5'],
  ['Grove', 'leaf', 'eaffc8 b4ee84 66c85a 2c8a54 7cc044 58a03c e0a040'], ['Blossom', 'leaf', 'fff0f6 ffb7d6 ff7ab0 d9407e f7c9da eb9fbd ffe3ec'],
  ['Autumn', 'leaf', 'ffeeb0 ffc65c f58a34 b84a28 e08a34 c4602c f0b850'], ['Gale', 'wind', 'f4fffb c2f5e6 8adcc8 4fa39c a9b8b4 8d9e9a c4d0cc'],
  ['Hex', 'dark', 'ffd0f8 f07ae8 b03ae0 5f22b0 2c2238 221a2c 3f3250'], ['Crimson', 'dark', 'ffc9bf ff6a5e d8263a 7d1430 2e1f24 23171b 45303a'],
  ['Dawn', 'light', 'fffbe0 ffea86 ffc83e ee9422 d9b878 bf9a58 efd6a0'], ['Moon', 'light', 'f7f9ff cfd9ff 98a8f0 5a68c0 a4a9ba 8a8fa2 c0c5d4'],
  ['Steel', 'metal', 'fff2d8 ffc98a ff934a c4562a a9b0bb 868d99 cdd3dc'], ['Rosegold', 'metal', 'fff0ea ffc4b0 ff947e cf5a5c dba898 c08878 f0c8ba'],
];
const LOOK = { // one loose piece
  fire: { spin: [1, 3.5], col: [0, 1, 2, 3], cj: 0.5 }, water: { rot: 'vel', roll: 0, stretch: 0.09, dim: [0.8, 0.9, 0.8], col: [0, 1, 2], cj: 0.7 },
  stone: { mat: 'plastic', jit: 0.22, spin: [3, 8], col: [4, 5, 6], cj: 1.8 }, magma: { mat: 'plastic', jit: 0.22, spin: [3, 8], col: [4, 5, 6], cj: 1.8 },
  ice: { mat: 'plastic', shape: 'corner', dim: [0.75, 1.6, 0.75], spin: [2, 6], col: [4, 5, 6], cj: 1.8 }, storm: { dim: [0.3, 1.7, 0.3], spin: [1, 4], col: [0, 1, 2], cj: 0.8 },
  toxic: { shape: 'ball', spin: [0, 0], col: [1, 2, 1, 0], cj: 0.7 }, leaf: { mat: 'plastic', shape: 'wedge', dim: [0.75, 0.17, 1.15], spin: [2, 5], col: [4, 5, 6], cj: 1.8 },
  wind: { rot: 'vel', dim: [0.32, 3, 0.32], col: [0, 1, 2], cj: 0.8 }, dark: { spin: [1, 4], col: [1, 2, 3], cj: 1 },
  light: { rot: 'up', dim: [0.18, 2, 0.18], spin: [0, 0], col: [0, 1, 2], cj: 0.8 }, metal: { mat: 'plastic', shape: 'wedge', dim: [0.55, 0.3, 1.3], spin: [4, 9], col: [4, 5, 6], cj: 1.8 },
};
const THROWN = { water: 1, stone: 1, magma: 1, ice: 1, storm: 1, metal: 1 }, HARD = { stone: 1, magma: 1, ice: 1, metal: 1 };
const SHRINK = [0, 0.2, 0.15, 1, 0.5, 0.82, 1, 0], SWELL = [0, 0, 0.25, 1, 0.65, 0.85, 1, 0];

function element(theme) {
  const [name, kind, pal] = theme, look = LOOK[kind], hard = !!HARD[kind], sparkKind = hard || kind === 'leaf';
  const glow = { spin: [2, 5], col: [0, 1, 2], cj: 0.8 }; // small neon bits that go with solid matter
  const E = {
    name, kind, pal: hex(pal), look, hard,
    solid: { mat: 'plastic', shape: kind === 'ice' ? 'corner' : kind === 'leaf' || kind === 'metal' ? 'wedge' : 'block', col: [4, 5, 6], cj: 1.8 },
    // thrown out from a point at t0. fwd: mostly ahead (+Z)
    burst({ t0, at = [0, 0.4, 0], n = 22, pow = 1, size = 1, fwd = 0 }) {
      const aim = fwd ? { a0: 0.25, arc: 0, aj: 0.28 } : { arc: 1, aj: 0.12 }, out = [], g = 28;
      if (THROWN[kind]) {
        const m = hard ? Math.round(n * 0.6) : n;
        out.push({ path: 'bal', n: m, t0, spread: 0.06, ...aim, at, r0: [0.2, 0.7], y0: [0, 0.4], vo: [2.5 * pow, 7 * pow], vy: [4.5 * pow, 11.5 * pow], g, life: hard ? [1.3, 1.9] : [0.7, 1.15], size: hard ? [0.35 * size, 0.85 * size] : [0.28 * size, 0.62 * size],
          sk: hard ? [0, 0.3, 0.06, 1, 0.7, 1, 1, 0] : SHRINK, ...(hard ? { bounce: 0.36, drag: 0.7 } : {}), ...look });
        if (hard) out.push({ path: 'bal', n: n - m, t0, spread: 0.08, ...aim, at, r0: [0.1, 0.5], vo: [3 * pow, 8 * pow], vy: [5 * pow, 12 * pow], g, life: [0.6, 1], size: [0.16 * size, 0.36 * size], sk: SHRINK, ...glow });
      } else {
        const slow = kind === 'leaf' ? 1.5 : 1;
        out.push({ n, t0, spread: 0.08, ...aim, aj: fwd ? 0.28 : 1, at, r0: [0.1, 0.8], r1: [1.6 * pow, 4.8 * pow], rk: 'out3', y0: [0, 0.5], y1: [0.2, 4.2 * pow], yk: 'out3', w: [0.1, 0.8], life: [0.7 * slow, 1.25 * slow], sway: kind === 'leaf' ? 0.5 : 0,
          size: [0.4 * size, 1.05 * size], sk: SHRINK, ...look });
      }
      return out;
    },
    // always in the air around the middle. one-shots pass t0 and spread instead of cyc
    flow({ r = [1, 3.6], h = [0.2, 6], n = 22, cyc = 2, t0 = 0, spread = 0, size = 1, at = [0, 0, 0], w = 0.8, life }) {
      const T = 4, D = cyc ? T / cyc : 1.4, lf = life || [D * 0.7, D * 0.98], down = kind === 'leaf' || kind === 'ice', o = { n, cyc, t0, spread, aj: 1, at, life: lf, r0: r, r1: down ? r.map(v => v * 1.15) : r, disc: 0, w: [w * 0.5, w * 1.6], sway: kind === 'leaf' ? 0.7 : 0.25, sk: SWELL };
      const y = down ? { y0: [h[1] * 0.75, h[1]], y1: [h[0], h[0] + 0.6] } : { y0: [h[0], h[0] + 1], y1: [h[1] * 0.6, h[1]] };
      const z = { fire: [0.3, 0.75], toxic: [0.25, 0.7], light: [0.5, 1], leaf: [0.45, 0.85], stone: [0.2, 0.5], magma: [0.2, 0.5], metal: [0.25, 0.5], ice: [0.2, 0.42], wind: [0.25, 0.42], storm: [0.3, 0.55] }[kind] || [0.22, 0.5];
      return [{ ...o, ...y, size: z.map(v => v * size), ...look, ...(kind === 'water' ? { stretch: 0.05 } : {}), ...(hard ? { spin: [0.8, 2.5] } : {}), ...(sparkKind ? { n: Math.ceil(n * 0.6) } : {}) },
        ...(sparkKind ? [{ ...o, n: Math.floor(n * 0.4), y0: [h[0], h[0] + 1], y1: [h[1] * 0.6, h[1]], r1: r, size: [0.14 * size, 0.32 * size], ...glow }] : [])];
    },
    // dropped behind something that moves
    tail({ anchor, n = 40, t0 = 0, spread = 1, cyc = 0, strands = 1, size = 1, wide = 0.35, life = [0.4, 0.7], drift }) {
      const up = drift !== undefined ? drift : { fire: 1.1, toxic: 0.6, light: 0.3, water: -0.9, stone: -1, magma: -0.6, ice: -0.8, leaf: -0.6 }[kind] || 0;
      const o = { n, strands, cyc, t0, spread, order: strands > 1 || cyc ? 'seq' : 'rnd', life, anchor, bornOn: 1, aj: 1, r0: [0, wide * 0.6], r1: [wide * 0.4, wide * 1.7], y0: [-wide, wide], y1: [up - wide, up * 1.6 + wide], sk: [0, 0.75, 0.2, 1, 1, 0], size: [0.5 * size, 1.05 * size] };
      const lk = { ...look, ...(look.rot ? { rot: 'tumble', stretch: 0, spin: [2, 5], roll: 1 } : {}), ...(kind === 'wind' ? { dim: [0.5, 1.4, 0.5] } : {}) };
      if (!hard && kind !== 'leaf') return [{ ...o, ...lk }];
      const m = strands * Math.ceil(n * 0.5 / strands);
      return [{ ...o, n: m, ...lk, size: [0.3 * size, 0.7 * size] }, { ...o, n: m, ...glow, size: [0.35 * size, 0.8 * size], col: [0, 1, 2, 3] }];
    },
    // a swept blade. a: { t0, dur, a0, arc, R, w, bank, pitch, yaw, at, anchor, life }
    blade(a) {
      const R = a.R, len = Math.abs(a.arc) * TAU * R, w = a.w || 1.1, life = a.life || [0.42, 0.52], big = kind === 'stone' || kind === 'magma' || kind === 'ice' ? 0.62 : 1;
      const n = Math.max(12, Math.min(44, Math.round(len * 1.75 * big))), seg = len / n;
      const base = { order: 'seq', t0: a.t0, spread: a.dur, at: a.at || [0, 3.2, 0], pitch: a.pitch || 0, yaw: a.yaw || 0, bank: a.bank || 0, a0: a.a0, arc: a.arc, anchor: a.anchor, rk: 'out2', rot: 'out', roll: 0, size: [1, 1] };
      const taper = [0, 0.1, 0.55, 1, 1, 0.25], sk = [0, 0, 0.18, 1, 0.45, 0.9, 1, 0], out = [];
      const edge = (o = {}) => ({ ...base, n, life, r0: [R, R], r1: [R + 0.55, R + 0.55], dim: [w, 0.2, seg * 1.35], sf: taper, sk, col: [0, 1, 2, 3], ...o });
      const line = (dr, o = {}) => ({ ...base, n: Math.round(n * 0.6), t0: a.t0 + 0.02, life: life.map(v => v * 0.75), r0: [R + dr, R + dr], r1: [R + dr + 0.6, R + dr + 0.6], dim: [0.24, 0.24, seg * 2.1], sf: taper, sk, col: [0, 0, 1], ...o });
      const bits = (o = {}) => ({ ...base, n: Math.round(n * 0.4), rot: 'tumble', roll: 1, t0: a.t0 + 0.04, spread: a.dur * 1.1, life: [0.5, 0.95], r0: [R - 0.2, R + 0.7], r1: [R + 1.2, R + 2.8], rk: 'out3', y0: [-0.2, 0.2], y1: [-0.7, 0.9], w: [0.15, 0.5].map(v => v * Math.sign(a.arc)), size: [0.26, 0.6], sk: SHRINK, ...look, ...(look.rot ? { rot: look.rot } : {}), ...o });
      if (kind === 'fire') out.push(edge({ r0: [R - 0.15, R + 0.15], cj: 0.2 }), bits({ n: Math.round(n * 0.75), size: [0.45, 0.95], r1: [R + 0.5, R + 2], y1: [0.4, 1.8] }));
      else if (kind === 'water') out.push(edge({ dim: [w * 1.15, 0.26, seg * 1.35], col: [1, 2, 3] }), line(w * 0.62), bits({ n: Math.round(n * 0.5), y1: [-1.4, 0.8] }));
      else if (kind === 'stone' || kind === 'magma') out.push(edge({ ...E.solid, rot: 'out', dim: [w, 0.75, seg * 1.02], jit: 0.2, r0: [R - 0.2, R + 0.2], life: [0.55, 0.7] }), line(w * 0.65, { n: Math.round(n * 0.9), dim: [0.3, 0.3, seg * 1.45], col: [0, 1, 2] }), bits());
      else if (kind === 'ice') out.push(edge({ ...E.solid, tilt: [0.25 * TAU, 0.25 * TAU], roll: 1, dim: [0.7, w * 1.9, 0.7], jit: 0.2, r0: [R + 0.2, R + 0.5], r1: [R + 0.6, R + 0.9], life: [0.55, 0.7] }), edge({ dim: [w * 0.5, 0.2, seg * 1.35], r0: [R - 0.4, R - 0.4], r1: [R, R], col: [0, 1, 2] }), bits());
      else if (kind === 'storm') out.push(edge({ r0: [R - 0.45, R + 0.45], r1: [R - 0.2, R + 0.9], y0: [-0.25, 0.25], dim: [w * 0.42, 0.24, seg * 1.8], col: [0, 1, 2] }), edge({ n: Math.round(n * 0.6), r0: [R - 0.9, R + 0.9], y0: [-0.4, 0.4], dim: [0.2, 0.2, seg * 2.4], col: [1, 2, 3] }), bits({ size: [0.2, 0.42] }));
      else if (kind === 'toxic') out.push(edge({ shape: 'ball', dim: [w, w, w], cj: 0.3, r0: [R - 0.15, R + 0.15] }), bits({ size: [0.3, 0.75], y1: [-1.2, 0.3] }));
      else if (kind === 'leaf') out.push(edge({ dim: [w * 0.55, 0.16, seg * 1.35] }), bits({ n: Math.round(n * 0.8), size: [0.45, 0.85], life: [0.8, 1.3] }));
      else if (kind === 'wind') out.push(edge({ dim: [w * 0.4, 0.16, seg * 1.4], col: [0, 1, 2] }), line(w * 0.65, { col: [1, 2] }), line(-w * 0.7, { col: [1, 2, 3], t0: a.t0 + 0.05 }), bits({ size: [0.2, 0.34] }));
      else if (kind === 'dark') out.push(edge({ mat: 'plastic', col: [5, 4], dim: [w * 0.9, 0.34, seg * 1.35] }), line(w * 0.5, { n, dim: [0.36, 0.3, seg * 1.35], col: [0, 1, 2, 3], life }), bits({ n: Math.round(n * 0.5) }));
      else if (kind === 'light') out.push(edge({ dim: [w * 0.8, 0.18, seg * 1.35], col: [0, 0, 1, 2] }), bits({ rot: 'out', roll: 0, tilt: [TAU / 4, TAU / 4], size: [0.5, 1.1], r0: [R + 0.6, R + 1], r1: [R + 1.4, R + 2.6], y1: [-0.1, 0.1] }));
      else out.push(edge({ ...E.solid, shape: 'block', dim: [w * 0.8, 0.16, seg * 1.35], cj: 0.6 }), line(w * 0.5, { col: [0, 1, 2] }), bits({ ...glow, shape: 'block', mat: 'neon', dim: [1, 1, 1], size: [0.16, 0.34] }));
      return out;
    },
  };
  return E;
}
module.exports = { THEMES, element, hex };

},
"./families.js": function (module, exports, require) {
// Effect families: the choreography. Each has its own settings (label, lowest, highest; whole = whole numbers).
// build(s, E, c) gets the setting values, an element (elements.js) and seeded helpers, and returns
// { loop, layers, cam, fig }. Everything faces +Z, so it fits the front of a Roblox part or character.
'use strict';
const P = require('./pieces.js'), { TAU } = require('./core.js'), { ACT } = require('./figure.js'), T = 4;
const F = {}, whole = 1, QUIET = 0, SWELL = [0, 0, 0.25, 1, 0.65, 0.85, 1, 0];
const fam = (id, name, tags, settings, build, x = {}) => { F[id] = { id, name, tags, settings, build, ...x }; };
const AHEAD = { yaw: -0.25 };              // local X runs forward
const SIDE = { az: -58, el: 13 }, FRONT = { az: -36, el: 15 };
const slashFx = (E, list) => list.flatMap(w => E.blade(w));
const ring = o => P.shock({ rk: 'out3', ...o });
const POP = [0, 0, 0.09, 1.2, 0.17, 1, 0.75, 1, 1, 0]; // out of the ground, hold, sink

// ================================================= slashes
fam('slash', 'Slash', ['slash'], { reach: ['Reach', 4.4, 5.8], width: ['Blade width', 0.9, 1.7], tilt: ['Tilt', -0.13, 0.13], sweep: ['Sweep', 0.42, 0.62] }, (s, E, c) => {
  const d = c.sgn(), a = 0.25 + d * s.sweep / 2, w = [{ t0: 0.6, dur: 0.24, a0: a, arc: -d * s.sweep, bank: s.tilt, pitch: 0.02, R: s.reach, w: s.width, life: [0.5, 0.62] }];
  return { layers: [...slashFx(E, w), ...E.burst({ t0: 0.82, at: [0, 2.6, s.reach], n: c.n(14), pow: 0.6, size: 0.7, fwd: 1 })], cam: { r: 11, y: 3.4, ...FRONT }, fig: ACT.swing(w) };
});
fam('cross', 'Cross slash', ['slash'], { reach: ['Reach', 4.4, 5.6], width: ['Blade width', 0.9, 1.5], angle: ['Cross angle', 0.09, 0.17], gap: ['Pause between', 0.4, 0.6] }, (s, E, c) => {
  const w = [{ t0: 0.55, dur: 0.22, a0: 0.52, arc: -0.54, bank: s.angle, R: s.reach, w: s.width }, { t0: 0.55 + s.gap, dur: 0.22, a0: -0.02, arc: 0.54, bank: -s.angle, R: s.reach, w: s.width }], t = 0.55 + s.gap + 0.24;
  return { layers: [...slashFx(E, w), ...E.burst({ t0: t, at: [0, 3, s.reach], n: c.n(24), pow: 0.95, fwd: 1 }), ring({ t0: t, at: [0, 3.2, s.reach], pitch: 0.25, n: 22, r0: [0.6, 0.6], r1: [4, 4], life: [0.6, 0.6], dim: [0.3, 0.25, 1.1] })], cam: { r: 11.5, y: 3.5, ...FRONT }, fig: ACT.swing(w) };
});
fam('combo', 'Slash combo', ['slash'], { hits: ['Hits', 3, 4, whole], reach: ['Reach', 4.2, 5.4], width: ['Blade width', 0.8, 1.4], gap: ['Pause between', 0.42, 0.56] }, (s, E, c) => {
  const w = []; let d = c.sgn();
  for (let i = 0; i < s.hits; i++) { const last = i === s.hits - 1, t0 = 0.5 + i * s.gap;
    if (last && c.maybe(0.6)) w.push({ t0: t0 + 0.08, dur: 0.24, a0: -0.12, arc: 0.52, bank: 0.25 - 0.03, R: s.reach + 0.3, w: s.width * 1.2 });
    else w.push({ t0, dur: 0.2, a0: 0.25 + d * 0.27, arc: -d * 0.54, bank: c.rr(-0.11, 0.11), pitch: c.rr(-0.03, 0.05), R: s.reach, w: s.width });
    d = -d; }
  const e = w[w.length - 1], t = e.t0 + e.dur;
  return { layers: [...slashFx(E, w), ring({ t0: t, at: [0, 0.1, e.bank > 0.2 ? s.reach * 0.7 : 0], n: 24, r0: [0.8, 0.8], r1: [5.5, 5.5], life: [0.65, 0.65], dim: [0.35, 0.25, 1.4] }), ...(e.bank > 0.2 ? E.burst({ t0: t, at: [0, 0.4, s.reach * 0.8], n: c.n(18), pow: 0.8 }) : [])], cam: { r: 11.8, y: 3.8, ...FRONT }, fig: ACT.swing(w) };
});
fam('spin', 'Spin slash', ['slash'], { turns: ['Turns', 1, 3, whole], reach: ['Reach', 4.2, 5.4], width: ['Blade width', 0.8, 1.4], climb: ['Climb', 0, 1.3] }, (s, E, c) => {
  const w = [], per = 0.46; for (let i = 0; i < s.turns; i++) w.push({ t0: 0.55 + i * per, dur: per, a0: 0.55, arc: -1, pitch: c.rr(-0.03, 0.03), R: s.reach + i * 0.25, w: s.width, at: [0, 2.6 + i * s.climb, 0], life: [0.4, 0.5] });
  const e = 0.55 + s.turns * per, sw = ACT.swing(w, { noTwist: 1 });
  return { layers: [...slashFx(E, w), ...E.burst({ t0: e - 0.1, at: [0, 0.4, 0], n: c.n(20), pow: 1 }), ring({ t0: 0.6, n: 26, r0: [2, 2], r1: [6.5, 6.5], life: [0.8, 0.8], dim: [0.35, 0.22, 1.5], col: [1, 2, 3] })], cam: { r: 12, y: 3.8, ...FRONT }, fig: { ...sw, turn: [0.45, 0, e + 0.1, TAU * s.turns], y: s.climb > 0.4 ? [0.5, 0, e - 0.2, s.climb * s.turns * 0.6, e + 0.5, 0] : 0 } };
});
fam('uppercut', 'Rising slash', ['slash'], { reach: ['Reach', 4.4, 5.6], width: ['Blade width', 1, 1.7], leap: ['Leap', 1, 3.4] }, (s, E, c) => {
  const w = [{ t0: 0.62, dur: 0.28, a0: 0.44, arc: -0.54, bank: 0.24, R: s.reach, w: s.width, at: [0, 3.6, 0.6], life: [0.5, 0.65] }];
  return { layers: [...slashFx(E, w), ...E.flow({ cyc: QUIET, t0: 0.7, spread: 0.45, n: c.n(26), r: [0.6, 1.8], h: [0.5, 8], life: [0.7, 1.1], at: [0, 0, 2.4], w: 2 }), ...E.burst({ t0: 0.64, at: [0, 0.4, 3.4], n: c.n(16), pow: 0.8 })], cam: { r: 12.5, y: 4.6, ...SIDE, az: -52 }, fig: { ...ACT.swing(w), y: [0.6, 0, 0.98, s.leap, 1.1, s.leap, 1.55, 0] } };
});
fam('chop', 'Ground splitter', ['slash', 'stone'], { reach: ['Reach', 4.4, 5.2], width: ['Blade width', 1, 1.6], length: ['Crack length', 7, 12], lanes: ['Cracks', 1, 3, whole], height: ['Spike height', 1.4, 2.8] }, (s, E, c) => {
  const w = [{ t0: 0.6, dur: 0.26, a0: -0.12, arc: 0.53, bank: 0.25, R: s.reach, w: s.width, at: [0, 3.2, -4] }], t = 0.86, L = [];
  for (let k = 0; k < s.lanes; k++) { const side = (k - (s.lanes - 1) / 2) * 0.07, n = c.n(s.lanes > 1 ? 7 : 11);
    L.push({ ...E.solid, n, ...AHEAD, order: 'seq', t0: t, spread: 0.55, life: [1.3, 1.5], at: [0, 0, 0], arc: 0, a0: side, aj: 0.02, r0: [0.4, 0.4], fr: s.length, y0: [-2.4, -2.1], y1: [0.5, 0.9], yk: POP, rot: 'out', tilt: [-0.1, 0.5], size: [0.95, 1.35], dim: [0.9, s.height, 0.9], jit: 0.15, sf: [0, 0.7, 0.5, 1.1, 1, 0.8], sk: [0, 1, 0.8, 1, 1, 0.4] },
      { n: Math.round(n * 1.2), ...AHEAD, order: 'seq', t0: t - 0.04, spread: 0.55, life: [0.7, 0.9], arc: 0, a0: side, r0: [0.2, 0.2], fr: s.length, y0: [0.12, 0.12], rot: 'out', roll: 0, size: [1, 1.2], dim: [s.length / n * 0.8, 0.16, 0.5], sk: [0, 0, 0.15, 1, 1, 0], col: [0, 1, 2, 3] }); }
  return { layers: [...slashFx(E, w), ...L, ...E.burst({ t0: t, at: [0, 0.4, 0.6], n: c.n(18), pow: 0.85, fwd: 1 })], cam: { r: 13, y: 3, z: 2, ...SIDE }, fig: { ...ACT.swing(w), at: [0, -4] } };
});
fam('leap', 'Leap slash', ['slash', 'hit'], { reach: ['Reach', 4.6, 5.8], width: ['Blade width', 1.2, 1.9], leap: ['Leap', 3, 5], rocks: ['Ground pieces', 7, 12, whole] }, (s, E, c) => {
  const w = [{ t0: 0.95, dur: 0.26, a0: -0.14, arc: 0.56, bank: 0.25, R: s.reach, w: s.width, at: [0, 3.4, -0.4], life: [0.45, 0.6] }], t = 1.18, z = 3.6;
  return { layers: [...slashFx(E, w), P.upheave({ ...E.solid, t0: t, n: s.rocks, at: [0, 0, z], r0: [2.2, 2.6], size: [1.1, 1.6], life: [1.3, 1.7] }), ring({ t0: t, n: 28, at: [0, 0, z], r1: [7, 7], life: [0.75, 0.75] }), ...E.burst({ t0: t, at: [0, 0.5, z], n: c.n(26), pow: 1.1 })], cam: { r: 13.5, y: 4.4, z: 1, ...SIDE, az: -50 },
    fig: { ...ACT.swing(w), y: [0.35, 0, 0.8, s.leap, 0.92, s.leap, 1.2, 0], z: [0.35, -4.5, 1.2, 0], ln: [0.3, 0, 0.8, -0.25, 1.2, 0.45, 1.8, 0.4, 2.3, 0] } };
});
fam('thrust', 'Lunge', ['slash', 'hit'], { reach: ['Reach', 6, 10], width: ['Width', 0.5, 1.1], rings: ['Rings', 1, 3, whole] }, (s, E, c) => {
  const t = 0.72, z0 = 1.2, L = [];
  L.push({ n: c.n(18), ...AHEAD, at: [0, 3.4, z0], arc: 0, aj: 0.02, t0: t - 0.04, spread: 0.12, order: 'seq', life: [0.42, 0.55], r0: [0.6, 0.6], fr: s.reach * 0.75, r1: [2.2, 2.6], rk: 'out3', rot: 'out', roll: 0, size: [1, 1], dim: [s.reach * 0.14, s.width, s.width], sf: [0, 0.8, 0.5, 1, 1, 0.15], sk: [0, 0, 0.2, 1, 0.5, 0.75, 1, 0], col: [0, 1, 2, 3] });
  L.push({ n: c.n(16), pitch: 0.25, at: [0, 3.4, z0], aj: 1, t0: t, spread: 0.1, life: [0.35, 0.6], r0: [0.5, 1.2], r1: [0.3, 0.8], y0: [0, 2], y1: [s.reach * 0.7, s.reach * 1.1], yk: 'out3', rot: 'vel', size: [0.18, 0.3], dim: [0.8, 7, 0.8], sk: SK_STREAK, col: [0, 1, 2], cj: 0.8 });
  for (let k = 0; k < s.rings; k++) L.push(ring({ t0: t + 0.03 + k * 0.08, pitch: 0.25, at: [0, 3.4, z0 + 2 + k * s.reach * 0.26], n: 20, r0: [0.4, 0.4], r1: [2.6 - k * 0.5, 2.6 - k * 0.5], life: [0.5, 0.5], dim: [0.26, 0.26, 0.85] }));
  return { layers: [...L, ...E.burst({ t0: t + 0.1, at: [0, 3.2, z0 + s.reach], n: c.n(20), pow: 0.75, fwd: 1 })], cam: { r: 11.5, y: 3.4, z: 2.4, ...SIDE }, fig: { ...ACT.punch(t), stick: 1, at: [0, -1.6] } };
});
const SK_STREAK = [0, 0, 0.25, 1, 1, 0];
fam('crescent', 'Flying crescent', ['slash', 'projectile'], { size: ['Size', 2.6, 4.2], width: ['Blade width', 0.9, 1.5], tilt: ['Tilt', -0.2, 0.2], count: ['Crescents', 1, 2, whole] }, (s, E, c) => {
  const w = [], L = []; for (let k = 0; k < s.count; k++) { const t0 = 0.55 + k * 0.6, d = k % 2 ? -1 : 1, bank = d * s.tilt, go = { type: 'go', a: [0, 3.2, -4 - s.size * 0.2], b: [0, 3.2, 7.5], t0: t0 + 0.14, t1: t0 + 1.05, h: 0, e: 'lin' };
    w.push({ t0, dur: 0.2, a0: 0.25 + d * 0.26, arc: -d * 0.52, bank, R: 4.4, w: 0.7, at: [0, 3.2, -5] });
    L.push(...E.blade({ t0: t0 + 0.14, dur: 0.1, a0: 0.25 + d * 0.2, arc: -d * 0.4, bank, R: s.size, w: s.width, at: [0, 0, 0], anchor: go, life: [0.85, 0.92] }), ...E.tail({ anchor: go, t0: t0 + 0.2, spread: 0.8, n: c.n(18), size: 0.75, wide: s.size * 0.5 })); }
  const tE = 0.55 + (s.count - 1) * 0.6 + 1.02;
  return { layers: [...slashFx(E, w).filter((_, i) => i % 1 === 0 && s.count < 2 || i < 2), ...L, ...E.burst({ t0: tE, at: [0, 3, 7.5], n: c.n(20), pow: 0.8, fwd: 1 })], cam: { r: 12.5, y: 3.4, z: 1.2, ...SIDE, az: -50 }, fig: { ...ACT.swing(w), at: [0, -5] } };
});
fam('dash', 'Dash slash', ['slash', 'trail'], { length: ['Distance', 10, 14], width: ['Blade width', 0.6, 1.1], cuts: ['After cuts', 2, 4, whole] }, (s, E, c) => {
  const h = s.length / 2, t = 0.7, d = 0.3, L = [], go = { type: 'go', a: [0, 2.6, -h], b: [0, 2.6, h], t0: t, t1: t + d, h: 0, e: 'lin' };
  const n = c.n(26); L.push({ n, ...AHEAD, at: [0, 3.1, 0], arc: 0, order: 'seq', t0: t, spread: d, life: [0.6, 0.75], r0: [-h, -h], fr: s.length, rot: 'out', roll: 0, size: [1, 1], dim: [s.length / n * 1.3, s.width, 0.24], sf: [0, 0.15, 0.6, 1, 1, 0.3], sk: [0, 0, 0.12, 1, 0.5, 0.75, 1, 0], col: [0, 1, 2, 3] });
  L.push(...E.tail({ anchor: go, t0: t, spread: d, n: c.n(26), wide: 1.1, life: [0.6, 1] }));
  for (let k = 0; k < s.cuts; k++) L.push(...E.blade({ t0: t + d + 0.25 + k * 0.16, dur: 0.14, a0: c.rr(0, 1), arc: 0.4 * c.sgn(), bank: c.rr(-0.2, 0.2), pitch: c.rr(-0.1, 0.1), R: c.rr(1.6, 2.4), w: 0.5, at: [0, 3, -h * 0.4 + k * s.length * 0.22] }).slice(0, 1));
  const w = [{ t0: t + 0.02, dur: d, a0: 0.5, arc: -0.4, R: 4.4, at: [0, 3.2, 0] }];
  return { layers: L, cam: { r: 13, y: 3, ...SIDE }, fig: { ...ACT.swing(w), z: [t - 0.05, -h, t + d + 0.03, h], ln: [t - 0.4, 0, t - 0.05, 0.4, t + d, 0.3, t + d + 0.7, 0] } };
});
fam('flurry', 'Flurry', ['slash'], { hits: ['Hits', 4, 6, whole], reach: ['Reach', 3.8, 4.8], width: ['Blade width', 0.5, 0.8] }, (s, E, c) => {
  const w = []; let d = 1; for (let i = 0; i < s.hits; i++) { const last = i === s.hits - 1; w.push({ t0: 0.5 + i * 0.27 + (last ? 0.2 : 0), dur: 0.16, a0: 0.25 + d * 0.2, arc: -d * 0.4, bank: c.rr(0.03, 0.2) * d, R: s.reach + (last ? 0.8 : 0), w: s.width * (last ? 1.9 : 1), at: [0, c.rr(2.6, 3.8), 0], life: last ? [0.5, 0.6] : [0.34, 0.42] }); d = -d; }
  const t = w[w.length - 1].t0 + 0.16;
  return { layers: [...w.flatMap((x, i) => E.blade(x).slice(0, i === w.length - 1 ? 3 : 2)), ...E.burst({ t0: t, at: [0, 3, s.reach], n: c.n(24), pow: 0.9, fwd: 1 })], cam: { r: 11, y: 3.4, ...FRONT }, fig: ACT.swing(w) };
});
fam('twin', 'Twin blades', ['slash'], { reach: ['Reach', 4, 5.2], width: ['Blade width', 0.7, 1.2], spread: ['Tilt', 0.05, 0.16] }, (s, E, c) => {
  const b = s.spread, w = [{ t0: 0.55, dur: 0.24, a0: 0.55, arc: -0.44, bank: b, R: s.reach, w: s.width, hand: 'r' }, { t0: 0.55, dur: 0.24, a0: -0.05, arc: 0.44, bank: -b, R: s.reach + 0.4, w: s.width, hand: 'l' },
    { t0: 1.2, dur: 0.26, a0: 0.1, arc: 0.48, bank: -b * 0.6, R: s.reach + 0.4, w: s.width, hand: 'r' }, { t0: 1.2, dur: 0.26, a0: 0.4, arc: -0.48, bank: b * 0.6, R: s.reach, w: s.width, hand: 'l' }];
  return { layers: [...slashFx(E, w), ...E.burst({ t0: 1.4, at: [0, 3, 1], n: c.n(18), pow: 0.9 })], cam: { r: 11.5, y: 3.4, ...FRONT }, fig: { ...ACT.swing(w, { both: 1, noTwist: 1 }) } };
});
fam('cyclone', 'Blade cyclone', ['slash', 'aura'], { tail: ['Blade tail', 0.24, 0.4], reach: ['Reach', 4, 5.2], width: ['Blade width', 0.7, 1.2], turns: ['Turns a loop', 1, 2, whole] }, (s, E, c) => {
  const L = []; for (let k = 0; k < 2; k++) { const n = c.n(20), a0 = 0.5 + k / 2; // each blade is brightest at its tip and thins out behind it
    L.push(P.still({ ...(E.hard ? E.solid : {}), shape: E.kind === 'toxic' ? 'ball' : 'block', n, order: 'seq', spread: 0.001, arc: -s.tail, a0, turn: -s.turns, r0: [s.reach, s.reach], y0: [3 + k * 0.6, 3 + k * 0.6], rot: 'out', roll: 0, size: [1, 1], dim: [s.width, 0.22, TAU * s.reach * s.tail / n * 1.35], sf: [0, 1.1, 0.4, 0.7, 1, 0.08], ...(E.hard ? {} : { col: [1, 2, 3] }), colBy: 'f' })); }
  return { loop: true, layers: [...L, ...E.flow({ r: [2.6, s.reach + 0.6], h: [0.3, 5.5], n: c.n(22), w: -2 }), P.sigil({ n: 18, r0: [s.reach + 0.6, s.reach + 0.6], turn: -1, dim: [0.2, 0.14, 0.9], col: [2, 3, 2] })], cam: { r: 11, y: 3.4, ...FRONT }, fig: { own: 1, stick: 2, spin: -s.turns, r: [[0, -1, -0.12, 0.1]], l: [[0, 1, 0.05, -0.1]], lr: [0, -0.15], ll: [0, 0.15] } };
});
// a sword made of blocks: blade, guard and grip share one layout, so they stay together
const swords = (E, o, len) => {
  const tl = o.tilt[0], up = d => ({ r0: o.r0.map(v => v + d * Math.sin(tl)), y0: o.y0.map(v => v + d * Math.cos(tl)), ...(o.y1 ? { y1: o.y1.map(v => v + d * Math.cos(tl)) } : {}) }), b = { rot: 'out', roll: 0, size: [1, 1], ...o }, hilt = { ...E.solid, shape: 'block', cj: 0.3 };
  return [{ ...b, dim: [0.22, len, 0.62], col: [1, 2, 1], colBy: 'f' }, { ...b, ...hilt, dim: [0.3, 0.26, 1.5], ...up(len / 2 + 0.1) }, { ...b, ...hilt, dim: [0.28, 0.95, 0.28], ...up(len / 2 + 0.65) }];
};
fam('swordrain', 'Falling blades', ['slash', 'hit'], { blades: ['Blades', 5, 9, whole], length: ['Blade length', 2.6, 3.8], area: ['Area', 3, 4.6] }, (s, E, c) => {
  const n = s.blades, z = 3.5, t = 0.9, o = { n, order: 'seq', t0: t, spread: 0.7, life: [1.7, 1.7], at: [0, 0, z], arc: 1.62, r0: [0.5, 0.5], fr: s.area, y0: [14, 14], y1: [s.length * 0.32, s.length * 0.32], yk: [0, 0, 0.12, 1, 1, 1], tilt: [0, 0], sk: [0, 0, 0.05, 1, 0.8, 1, 1, 0] };
  return { layers: [...swords(E, o, s.length), ring({ t0: t + 0.2, n: 26, at: [0, 0, z], r1: [6, 6], life: [0.8, 0.8] }), ...[0, 1, 2].flatMap(k => E.burst({ t0: t + 0.2 + k * 0.28, at: [[0, 0.3, z], [-1.8, 0.3, z + 1], [1.6, 0.3, z - 1.4]][k], n: c.n(12), pow: 0.6 }))], cam: { r: 14, y: 4.6, z: 1, ...SIDE, az: -48 }, fig: { ...ACT.call(0.5, 1.1), at: [0, -4] } };
});
fam('swordring', 'Circling blades', ['slash', 'shield', 'aura'], { blades: ['Blades', 4, 8, whole], length: ['Blade length', 2.2, 3.2], radius: ['Radius', 3, 4], lean: ['Lean', 0, 0.45] }, (s, E, c) => {
  const o = { n: s.blades, cyc: 1, life: [T, T], order: 'rnd', turn: 1, r0: [s.radius, s.radius], y0: [3, 3], sk: 1, tilt: [s.lean, s.lean] };
  return { loop: true, layers: [...swords(E, o, s.length), ...E.flow({ r: [1.6, s.radius + 0.4], h: [0.2, 6], n: c.n(22) }), P.sigil({ n: 16, r0: [s.radius + 0.7, s.radius + 0.7], turn: -1, col: [1, 2, 1] })], cam: { r: 10, y: 3.6, ...FRONT }, fig: ACT.hover(0.5) };
});

// ================================================= hits
fam('punch', 'Impact punch', ['hit'], { force: ['Force', 0.8, 1.3], rings: ['Rings', 1, 3, whole] }, (s, E, c) => {
  const t = 0.7, at = [0, 3.4, 3];
  return { layers: [...Array(s.rings)].map((_, k) => ring({ t0: t + k * 0.1, at: [0, 3.4, 3 + k * 0.7], pitch: 0.25, n: 24, r0: [0.5, 0.5], r1: [(4.4 - k) * s.force, (4.4 - k) * s.force], life: [0.6, 0.6], dim: [0.34, 0.26, 1.15] })).concat(
    { n: 9, t0: t, at, spread: 0.04, life: [0.4, 0.55], aj: 1, r0: [0, 0.4], y0: [-0.4, 0.4], size: [0.8, 1.3], sk: [0, 0.3, 0.25, 1, 1, 0], spin: [2, 5], col: [0, 1, 2], cj: 0.8 },
    { n: 14, pitch: 0.25, at, t0: t, spread: 0.05, arc: 1, aj: 0.05, life: [0.4, 0.6], r0: [0.8, 1], r1: [3, 4.6 * s.force], rk: 'out3', y0: [0, 0], y1: [0.6, 2.4], rot: 'vel', size: [0.2, 0.32], dim: [0.8, 5.5, 0.8], sk: SK_STREAK, col: [0, 1, 2], cj: 0.8 }, E.burst({ t0: t, at, n: c.n(26), pow: s.force, fwd: 1 })), cam: { r: 10.5, y: 3.5, z: 1.6, ...SIDE, az: -52 }, fig: { ...ACT.punch(t), at: [0, 0] } };
});
fam('stomp', 'Shock stomp', ['hit', 'stone'], { rings: ['Rings', 1, 3, whole], reach: ['Reach', 5.5, 8], rocks: ['Ground pieces', 8, 14, whole] }, (s, E, c) => {
  const t = 0.8, L = []; for (let k = 0; k < s.rings; k++) L.push(ring({ t0: t + k * 0.18, n: 28, r0: [1.2, 1.2], r1: [s.reach - k * 0.8, s.reach - k * 0.8], life: [0.8, 0.8], dim: [0.5, 0.35, 1.6] }));
  return { layers: [...L, P.upheave({ ...E.solid, t0: t + 0.04, n: s.rocks, r0: [3, 3.5], size: [0.95, 1.5], life: [1.3, 1.7] }), ...E.burst({ t0: t, at: [0, 0.2, 0], n: c.n(26), pow: 1 })], cam: { r: 12.5, y: 3, ...FRONT, el: 19 }, fig: ACT.stomp(t) };
});
fam('slam', 'Ground slam', ['hit', 'stone'], { rings: ['Stone rings', 1, 2, whole], tall: ['Height', 1.2, 2.2], reach: ['Reach', 6, 9] }, (s, E, c) => {
  const t = 1, z = 3.4, L = []; for (let k = 0; k < s.rings; k++) L.push(P.upheave({ ...E.solid, t0: t + k * 0.13, at: [0, 0, z], n: 7 + k * 3, a0: k * 0.05, r0: [1.9 + k * 2.9, 2.1 + k * 2.9], aj: 0.02, tilt: [0.2 + k * 0.15, 0.4 + k * 0.17], size: [1.7 - k * 0.3, 2.1 - k * 0.35], dim: [0.8, s.tall, 0.95], life: [1.6 - k * 0.15, 1.9 - k * 0.15] }));
  return { layers: [...L, ring({ t0: t, at: [0, 0, z], n: 30, r0: [1.4, 1.4], r1: [s.reach, s.reach], life: [0.75, 0.75], dim: [0.5, 0.3, 1.6] }), ...E.burst({ t0: t, at: [0, 0.4, z], n: c.n(16), pow: 1.15 }), P.dust({ t0: t + 0.08, at: [0, 0, z], n: c.n(7), r0: [2, 3], r1: [5, 7.5] })], cam: { r: 13, y: 3, z: 1, ...FRONT, az: -46, el: 18 }, fig: ACT.slam(t) };
});
fam('spikes', 'Spike line', ['hit', 'ice', 'stone'], { length: ['Length', 9, 13], tall: ['Height', 2.2, 3.6], count: ['Spikes', 9, 15, whole], wide: ['Width', 0.6, 1.4] }, (s, E, c) => {
  const t = 0.75, z = -3.4, o = { ...AHEAD, order: 'seq', t0: t, spread: 0.7, at: [0, 0, z], arc: 0, r0: [0, 0], fr: s.length, rot: 'out' };
  const solid = E.hard || E.kind === 'leaf' ? E.solid : { shape: E.kind === 'toxic' ? 'ball' : c.pick(['corner', 'block']), mat: 'neon', col: [1, 2, 3], cj: 1.4 };
  return { layers: [{ ...o, ...solid, n: s.count, aj: 0.02, life: [1.6, 1.8], y0: [-3.4, -3], y1: [1.4, 1.9], yk: POP, tilt: [-0.25, 0.4], size: [1.3, 1.75], dim: [1, s.tall, 1], jit: 0.12, sf: [0, 0.6, 1, 1.25], sk: [0, 1, 0.85, 1, 1, 0.4] },
    { ...o, shape: solid.shape, n: Math.round(s.count * 0.8), t0: t + 0.03, aj: 0.02 + s.wide * 0.03, life: [1.5, 1.7], y0: [-3, -3], y1: [0.7, 1.1], yk: POP, tilt: [-0.7, 0.7], size: [0.8, 1.15], dim: [1, s.tall * 0.8, 1], sk: [0, 1, 0.8, 1, 1, 0.4], col: [1, 2, 3], cj: 1 },
    { ...o, n: c.n(16), t0: t - 0.12, life: [0.7, 0.9], aj: 0.02, y0: [0.12, 0.12], rot: 'up', size: [0.7, 1.3], dim: [1, 0.16, 1], jit: 0.3, col: [0, 1, 2], cj: 0.6 },
    ...[0, 1, 2].flatMap(k => E.burst({ t0: t + 0.12 + k * 0.24, at: [0, 0.3, z + s.length * (0.2 + k * 0.33)], n: c.n(11), pow: 0.65, size: 0.8 }))], cam: { r: 12.8, y: 2.9, z: 0.6, ...SIDE }, fig: { ...ACT.cast(t - 0.05, t + 0.7), at: [0, -5.6] } };
});
fam('spikering', 'Spike ring', ['hit', 'shield', 'ice'], { count: ['Spikes', 9, 15, whole], radius: ['Radius', 3, 4.6], tall: ['Height', 2, 3.6], lean: ['Lean', -0.35, 0.8] }, (s, E, c) => {
  const t = 0.85, solid = E.hard || E.kind === 'leaf' ? E.solid : { mat: 'neon', shape: E.kind === 'toxic' ? 'ball' : 'corner', col: [1, 2, 3], cj: 1.4 };
  return { layers: [P.upheave({ ...solid, colBy: 'u', order: 'seq', spread: 0.35, t0: t, n: s.count, r0: [s.radius, s.radius + 0.3], y0: [-3.6, -3.4], y1: [1.2, 1.6], yk: POP, tilt: [s.lean - 0.1, s.lean + 0.1], roll: 1, size: [1.2, 1.6], dim: [1, s.tall, 1], life: [1.7, 1.9] }),
    P.upheave({ shape: solid.shape, mat: 'neon', order: 'seq', spread: 0.35, t0: t + 0.05, n: s.count, a0: 0.5 / s.count, r0: [s.radius + 0.7, s.radius + 1], y0: [-2.6, -2.4], y1: [0.4, 0.8], yk: POP, tilt: [s.lean, s.lean + 0.3], roll: 1, size: [0.7, 1], dim: [1, s.tall * 0.75, 1], life: [1.5, 1.7], col: [1, 2, 3], colBy: 'u' }), ring({ t0: t, n: 26, r0: [1, 1], r1: [s.radius + 3, s.radius + 3], life: [0.8, 0.8], dim: [0.4, 0.25, 1.5] }), ...E.burst({ t0: t + 0.15, at: [0, 0.3, 0], n: c.n(18), pow: 1.1 })], cam: { r: 12, y: 3, ...FRONT, el: 19 }, fig: ACT.stomp(t) };
});
fam('nova', 'Nova burst', ['hit', 'magic'], { pieces: ['Pieces', 34, 54, whole], reach: ['Reach', 5, 8], rings: ['Rings', 1, 3, whole] }, (s, E, c) => {
  const t = 1.35, at = [0, 3.4, 0], L = []; for (let k = 0; k < s.rings; k++) L.push(ring({ t0: t + k * 0.14, n: 28, at, pitch: c.rr(-0.16, 0.16), yaw: c.r(), r0: [1, 1], r1: [s.reach, s.reach], life: [0.85, 0.85], dim: [0.4, 0.3, 1.5] }));
  return { layers: [P.gather({ ...(E.look.shape === 'ball' ? { shape: 'ball' } : {}), t0: 0.1, spread: 0.65, n: c.n(26), at, r0: [4, 6.5], y0: [-3, 3.5], y1: [-0.2, 0.2], w: [1.5, 3], col: [3, 2, 1] }), ...L, ...E.burst({ t0: t, at, n: c.n(s.pieces), pow: s.reach / 5 })], cam: { r: 12.5, y: 4, ...FRONT }, fig: { ...ACT.rise(0.3, t - 0.05, t + 0.5, 1.2), r: [[0, -0.14, -1, 0.04], [0.5, 0.3, -0.2, 0.8], [t - 0.12, 0.35, -0.3, 0.7], [t, -1, 0.15, 0.1, 'o'], [t + 0.6, -1, 0.1, 0.1], [t + 1.2, -0.14, -1, 0.04]], l: [[0, 0.14, -1, 0.04], [0.5, -0.3, -0.2, 0.8], [t - 0.12, -0.35, -0.3, 0.7], [t, 1, 0.15, 0.1, 'o'], [t + 0.6, 1, 0.1, 0.1], [t + 1.2, 0.14, -1, 0.04]] } };
});
fam('implode', 'Collapse', ['hit', 'magic'], { size: ['Core size', 2, 3.2], arms: ['Disc arms', 2, 4, whole], pieces: ['Pieces', 30, 46, whole] }, (s, E, c) => {
  const at = [0, 4.2, 3.6], t = 2, st = s.arms, per = Math.floor(42 / st);
  return { layers: [P.gather({ t0: 0.4, spread: 1, n: c.n(30), r0: [5, 7.5], r1: [0.9, 1.3], y0: [-3, 3], y1: [-0.3, 0.3], at, life: [0.7, 1], w: [1.5, 3.2], col: [3, 2, 1], size: [0.3, 0.65] }), { ...E.solid, shape: c.pick(['ball', 'block']), cj: 0, n: 1, t0: 0.55, life: [1.5, 1.5], at, size: [s.size, s.size], spin: [0.8, 0.8], sk: [0, 0, 0.35, 0.7, 0.82, 1, 0.93, 0.9, 1, 0], col: [5, 5] },
    { n: st * per, strands: st, order: 'seq', t0: 0.7, spread: 0.3, life: [1.05, 1.1], at, pitch: 0.06, arc: 0.9 / st, r0: [s.size * 0.75, s.size * 0.75], fr: 1.3, r1: [s.size * 0.6, s.size * 0.6], w: [7, 7], ak: 'in2', rot: 'out', roll: 0, dim: [0.45, 0.18, 1], sk: [0, 0, 0.3, 1, 0.8, 1, 1, 0], col: [3, 2, 1, 0], cj: 0.4 },
    ring({ t0: t, n: 30, at, pitch: 0.05, r0: [1, 1], r1: [7.5, 7.5], life: [0.9, 0.9], dim: [0.4, 0.3, 1.6] }), ...E.burst({ t0: t, at, n: c.n(s.pieces), pow: 1.3 })], cam: { r: 13, y: 4, z: 1.5, ...SIDE, az: -50 }, fig: { ...ACT.cast(0.5, 1.75, 1), at: [0, -4.2] } };
});
fam('pillar', 'Pillar strike', ['hit', 'storm', 'light'], { radius: ['Width', 0.8, 1.6], strikes: ['Strikes', 1, 3, whole], tall: ['Height', 11, 14] }, (s, E, c) => {
  const L = [], n = s.strikes; for (let k = 0; k < n; k++) { const t = 1 + k * 0.42, x = n > 1 ? (k - (n - 1) / 2) * 3.6 : 0, z = 3.6 + (k % 2) * 1.4, at = [x, 0, z];
    if (E.kind === 'storm') L.push(P.bolt({ t0: t - 0.2, at, from: [c.rr(-1, 1), s.tall, 0], strands: n > 1 ? 2 : 3, n: 9 * (n > 1 ? 2 : 3), life: [0.95, 1.05], size: [0.5, 0.55], col: [0, 1, 1, 2] }));
    else L.push({ ...E.look, ...(E.look.rot ? { rot: 'tumble', stretch: 0 } : {}), ...(E.kind === 'light' ? { rot: 'up' } : {}), n: c.n(n > 1 ? 16 : 30), aj: 1, at, t0: t - 0.25, spread: 0.45, life: [0.32, 0.42], r0: [0, s.radius], r1: [0, s.radius * 0.8], y0: [s.tall - 1, s.tall], y1: [0.2, 0.6], yk: 'in2', size: [0.7, 1.4], sk: [0, 0, 0.2, 1, 0.9, 1, 1, 0.1] });
    L.push(ring({ t0: t, at, n: 22, r0: [0.8, 0.8], r1: [4.4, 4.4], life: [0.7, 0.7], dim: [0.35, 0.25, 1.2] }), ...E.burst({ t0: t, at: [x, 0.3, z], n: c.n(n > 1 ? 12 : 22), pow: 0.85 })); }
  if (E.kind === 'storm' || c.maybe(0.4)) L.push({ ...E.solid, shape: 'block', n: 14, t0: 0.1, spread: 0.4, life: [2.2, 2.5], at: [0, s.tall, 4], r0: [0.4, 3.4], disc: 1, aj: 0.4, y0: [-0.5, 0.6], rot: 'up', size: [1.5, 2.5], dim: [1.25, 0.7, 1.1], jit: 0.15, sk: [0, 0, 0.2, 1, 0.75, 1, 1, 0] });
  return { layers: L, cam: { r: 15, y: 6, z: 1, ...SIDE, az: -48, el: 9 }, fig: { ...ACT.call(0.4, 1), at: [0, -4.4] } };
});
fam('meteor', 'Meteor drop', ['hit', 'fire', 'stone'], { size: ['Rock size', 1.1, 2], ground: ['Ground pieces', 8, 13, whole], height: ['Height', 11, 15] }, (s, E, c) => {
  const z = 4, go = { type: 'go', a: [c.rr(-5, 5), s.height, z + c.rr(4, 7)], b: [0, 0.6, z], t0: 0.5, t1: 1.4, h: 0, e: 'in2' }, t = 1.4;
  return { layers: [{ ...E.solid, shape: E.kind === 'ice' ? 'block' : E.solid.shape, n: 6, t0: 0.5, life: [0.92, 0.92], r0: [0.2, 0.45 * s.size], aj: 0.05, y0: [-0.3 * s.size, 0.3 * s.size], turn: 2, anchor: go, size: [0.85 * s.size, 1.15 * s.size], jit: 0.15, sk: [0, 0, 0.25, 1, 1, 1], spin: [4, 5] }, ...E.tail({ anchor: go, t0: 0.58, spread: 0.8, n: c.n(46), size: 1.5 * s.size, wide: 0.55 * s.size, life: [0.35, 0.6] }),
    P.upheave({ ...E.solid, t0: t, at: [0, 0, z], n: s.ground, r0: [2.6, 3.1], size: [1.3, 1.9], life: [1.7, 2.1] }), ring({ t0: t, at: [0, 0, z], n: 30, r1: [8, 8], life: [0.75, 0.75], dim: [0.55, 0.35, 1.7] }), ...E.burst({ t0: t, at: [0, 0.5, z], n: c.n(34), pow: 1.35, size: 1.4 }), P.dust({ t0: t + 0.1, at: [0, 0, z], n: c.n(10), r1: [4, 6.5], col: [5, 6] })], cam: { r: 15, y: 4.8, z: 1.4, ...SIDE, az: -46 }, fig: { ...ACT.call(0.35, t - 0.15), at: [0, -4.6] } };
});
fam('geyser', 'Geyser', ['hit', 'water'], { height: ['Height', 6, 10], width: ['Width', 0.6, 1.5], rocks: ['Ground pieces', 6, 11, whole] }, (s, E, c) => {
  const at = [0, 0.2, 3.4], t = 0.95, thrown = !E.hard && E.kind !== 'leaf', g = s.height * 2.7;
  // flat or solid pieces alone leave gaps, so those columns get a glowing core and thicker pieces
  const thick = { leaf: [0.9, 0.34, 1.2], metal: [0.8, 0.5, 1.3] }[E.kind];
  const core = { path: 'bal', n: c.n(26), t0: t, spread: 0.95, aj: 1, at, life: [0.9, 1.2], r0: [0, s.width * 0.3], vo: [0.2, 1], vy: [s.height * 1.7, s.height * 2.2], g, rot: 'vel', roll: 0, size: [0.7, 1.1], dim: [0.5, 1.9, 0.5], sk: [0, 0.3, 0.12, 1, 0.7, 0.8, 1, 0], col: [0, 1, 2], cj: 0.6 };
  return { layers: [{ ...E.solid, n: c.n(9), at, t0: 0.4, spread: 0.25, life: [0.5, 0.7], aj: 1, r0: [0.4, 2], y0: [0, 0], y1: [0.4, 1.2], yk: [0, 0, 0.7, 1, 1, 0.6], size: [0.25, 0.5], spin: [1, 3], sk: [0, 0, 0.2, 1, 0.85, 1, 1, 0] }, P.upheave({ ...E.solid, t0: t - 0.05, at: [0, 0, 3.4], n: s.rocks, r0: [1.7, 2], size: [0.95, 1.4], life: [1.9, 2.3] }),
    { path: 'bal', n: c.n(46), t0: t, spread: 0.95, aj: 1, at, life: [0.9, 1.3], r0: [0, s.width * 0.5], vo: [0.4, 1.8], vy: [s.height * 1.9, s.height * 2.3], g, size: [0.5, 1.05], sk: [0, 0.3, 0.12, 1, 0.7, 0.9, 1, 0], ...E.look, ...(thrown ? {} : { bounce: 0, spin: [1.5, 4], size: [0.6, 1.15], ...(thick ? { dim: thick } : {}) }) }, ...(thrown ? [] : [core]), ring({ t0: t, at: [0, 0, 3.4], n: 24, r1: [5, 5], life: [0.7, 0.7] })], cam: { r: 13, y: 4.4, z: 1, ...SIDE, az: -50 }, fig: { ...ACT.rise(0.4, t, t + 1, 0), at: [0, -3] } };
});
fam('wall', 'Rising wall', ['shield', 'stone', 'ice'], { width: ['Width', 7, 11], tall: ['Height', 3, 5], blocks: ['Blocks', 7, 11, whole], rows: ['Rows', 1, 2, whole] }, (s, E, c) => {
  const t = 0.8, z = 3, L = [], bw = s.width / s.blocks;
  const R = s.width * 0.9; // gentle curve, so it reads as a shield
  for (let k = 0; k < s.rows; k++) L.push({ ...E.solid, shape: 'block', n: s.blocks, order: 'ctr', t0: t + k * 0.12, spread: 0.3, life: [1.9, 1.95], at: [0, 0, z - R + k * 1.1], a0: 0.25 - s.width / R / TAU / 2, arc: s.width / R / TAU, r0: [R, R], y0: [-s.tall * 0.75, -s.tall * 0.75], y1: [s.tall * 0.42 - k * 0.8, s.tall * 0.5 - k * 0.6], yk: [0, 0, 0.09, 1.08, 0.16, 1, 0.8, 1, 1, 0], rot: 'out', roll: 0, tilt: [-0.06, 0.06], size: [1, 1], dim: [0.9, s.tall, bw * 1.02], jit: 0.08, sk: [0, 1, 0.9, 1, 1, 0.5] });
  L.push({ n: s.blocks, order: 'ctr', t0: t + 0.1, spread: 0.3, life: [1.6, 1.7], at: [0, 0, z - R], a0: 0.25 - s.width / R / TAU / 2, arc: s.width / R / TAU, r0: [R + 0.52, R + 0.52], y0: [s.tall * 0.15, s.tall * 0.55], rot: 'out', roll: 0, size: [1, 1], dim: [0.12, 1.1, 0.2], sk: [0, 0, 0.2, 1, 0.8, 1, 1, 0], col: [0, 1, 2] });
  return { layers: [...L, ...E.burst({ t0: t + 0.05, at: [0, 0.3, z], n: c.n(22), pow: 1 }), P.dust({ t0: t + 0.1, at: [0, 0, z], n: c.n(8), r0: [1.5, 3], r1: [3, 4.6] })], cam: { r: 11.5, y: 2.9, z: 1, ...FRONT, az: -58 }, fig: { ...ACT.rise(0.35, t + 0.05, 2.1, 0), at: [0, -1.6] } };
});
fam('wave', 'Rolling wave', ['hit', 'water', 'projectile'], { width: ['Width', 7, 11], tall: ['Height', 2.4, 4.2], speed: ['Travel', 9, 13] }, (s, E, c) => {
  const t = 0.8, n = c.n(15), z0 = -2.4, go = k => ({ type: 'go', a: [0, 0, z0 - k * 0.9], b: [0, 0, z0 + s.speed - k * 0.9], t0: t, t1: t + 1.9, h: 0, e: 'lin' });
  const row = (k, o) => ({ n, order: 'ctr', t0: t + k * 0.08, spread: 0.22, life: [1.6, 1.7], anchor: go(k), a0: 0, arc: 0, r0: [-s.width / 2, -s.width / 2], fr: s.width, rot: 'none', ...o });
  const flat = { rot: 'up', roll: 0, spin: [0, 0] }, body = E.hard ? { ...E.solid, shape: 'block' } : { shape: E.kind === 'toxic' ? 'ball' : 'block', col: [2, 3], cj: 1.2 }, bw = s.width / n * 1.04, grow = [0, 0, 0.18, 1, 0.8, 0.95, 1, 0];
  return { layers: [row(0, { ...flat, ...body, size: [1, 1], dim: [bw, s.tall * 1.5, 1.1], jit: 0.12, y0: [0.2, 0.4], sf: [0, 0.5, 0.5, 1, 1, 0.5], sk: grow }), row(0.8, { ...flat, ...body, size: [1, 1], dim: [bw, s.tall, 1.2], jit: 0.14, y0: [0.1, 0.3], sf: [0, 0.5, 0.5, 1, 1, 0.5], sk: grow }),
    { ...row(-0.45, { size: [0.75, 1.15], col: [0, 0, 1], cj: 0.8, spin: [1, 3], sk: grow }), rot: 'tumble', roll: 1, y0: [s.tall * 0.78, s.tall * 0.98], sf: 1 }, ...[0.35, 0.8, 1.25].flatMap(d => E.burst({ t0: t + d, at: [c.rr(-2, 2), 0.4, z0 + s.speed * d / 1.9 + 0.8], n: c.n(12), pow: 0.75, fwd: 1, size: 0.9 }))], cam: { r: 13.5, y: 2.8, z: 1.4, ...SIDE, az: -44, el: 17 }, fig: { ...ACT.cast(t, t + 0.8, 1), at: [0, -5.4] } };
});

// ================================================= projectiles
const ball = (E, go, t0, life, size, spin = 6) => { const core = E.hard ? { ...E.solid, shape: 'block' } : { shape: E.kind === 'toxic' || E.kind === 'water' ? 'ball' : 'block', col: [0, 1], cj: 1 };
  return { ...core, n: 4, t0, life: [life, life], anchor: go, aj: 0.1, r0: [0.1 * size, 0.28 * size], y0: [-0.2 * size, 0.2 * size], size: [0.7 * size, size], spin: [spin * 0.7, spin], sk: [0, 0.4, 0.15, 1, 1, 1] }; };
fam('throw', 'Thrown shot', ['projectile'], { size: ['Size', 0.8, 1.6], arc: ['Arc', 0.6, 4], blast: ['Blast', 0.8, 1.4] }, (s, E, c) => {
  const t = 0.75, e = 1.5, b = [0, 0.6, 6.5], go = { type: 'go', a: [-0.6, 5, -5], b, t0: t, t1: e, h: s.arc, e: 'lin' };
  return { layers: [ball(E, go, t, e - t, s.size), ...E.tail({ anchor: go, t0: t + 0.02, spread: e - t - 0.03, n: c.n(34), size: s.size, wide: 0.4 * s.size }), ring({ t0: e, at: [0, 0, 6.5], n: 26, r1: [5 * s.blast, 5 * s.blast], life: [0.7, 0.7] }), ...E.burst({ t0: e, at: b, n: c.n(34), pow: s.blast, size: 1.1 })], cam: { r: 12.8, y: 3.8, z: 0.8, ...SIDE }, fig: { ...ACT.toss(t), at: [0, -6] } };
});
fam('volley', 'Volley', ['projectile'], { shots: ['Shots', 3, 5, whole], size: ['Size', 0.7, 1.15], fan: ['Fan', 0, 3.4] }, (s, E, c) => {
  const L = [], r = [[0, -0.14, -1, 0.04]], l = [[0, 0.14, -1, 0.04]]; for (let k = 0; k < s.shots; k++) { const t = 0.6 + k * 0.32, e = t + 0.62, x = (k - (s.shots - 1) / 2) * s.fan, side = k % 2 ? 1 : -1, b = [x, 2.6, 7], go = { type: 'go', a: [side * 0.9, 3.4, -4.2], b, t0: t, t1: e, h: 0.4, e: 'lin' };
    L.push(ball(E, go, t, e - t, s.size), ...E.tail({ anchor: go, t0: t + 0.02, spread: 0.56, n: c.n(13), size: s.size * 0.95, wide: 0.25 }), ...E.burst({ t0: e, at: b, n: c.n(11), pow: 0.55, size: 0.8 }));
    (side < 0 ? r : l).push([t - 0.18, side * 0.4, -0.3, 0.3], [t, x * 0.05, 0, 1, 'i'], [t + 0.16, x * 0.05, 0, 1]); }
  const e = 0.6 + s.shots * 0.32 + 0.6; r.push([e, -0.14, -1, 0.04]); l.push([e, 0.14, -1, 0.04]);
  return { layers: L, cam: { r: 12, y: 3.3, z: 1, ...SIDE, az: -52 }, fig: { r, l, lr: [0.1, 0, 0.45, -0.4, e - 0.4, -0.4, e, 0], ll: [0.1, 0, 0.45, 0.4, e - 0.4, 0.4, e, 0], ln: [0.2, 0, 0.5, 0.1, e - 0.3, 0.1, e, 0], at: [0, -5.8] } };
});
fam('blast', 'Charged blast', ['projectile', 'magic'], { size: ['Size', 1.2, 2.2], charge: ['Charge time', 0.7, 1.1], blast: ['Blast', 1, 1.5] }, (s, E, c) => {
  const a = 0.35, t = a + s.charge + 0.2, e = t + 0.7, at = [0, 3, -3.2], b = [0, 2.6, 7], go = { type: 'go', a: at, b, t0: t, t1: e, h: 0, e: 'in2' };
  return { layers: [P.gather({ t0: a, spread: s.charge * 0.7, n: c.n(26), at, r0: [2.6, 4], r1: [0.1, 0.3], y0: [-2, 2.4], y1: [-0.1, 0.1], life: [0.4, 0.55], w: [1, 2.4], size: [0.18, 0.42], col: [2, 1, 0] }), { ...ball(E, go, a, e - a, s.size, 4), sk: [0, 0, (t - a) / (e - a), 1, 1, 1.05] }, ...E.tail({ anchor: go, t0: t + 0.02, spread: 0.66, n: c.n(34), size: s.size * 0.9, wide: 0.45 * s.size }),
    ring({ t0: t, pitch: 0.25, at: [0, 3, -2.4], n: 22, r0: [0.6, 0.6], r1: [3.4, 3.4], life: [0.5, 0.5], dim: [0.28, 0.24, 1] }), ring({ t0: e, at: b, pitch: 0.25, n: 26, r1: [5.2 * s.blast, 5.2 * s.blast], life: [0.75, 0.75] }), ...E.burst({ t0: e, at: b, n: c.n(34), pow: s.blast, size: 1.2 })], cam: { r: 12.5, y: 3.4, z: 1, ...SIDE }, fig: { ...ACT.charge(a, t, t + 0.6), at: [0, -5.2] } };
});
fam('beam', 'Beam', ['projectile', 'magic', 'light'], { length: ['Length', 9, 13], width: ['Width', 0.7, 1.5], hold: ['Hold', 0.9, 1.4], coils: ['Coils', 0, 2, whole] }, (s, E, c) => {
  const a = 0.35, t = 1.1, z = -3.2, y = 3.1, n = 12, seg = s.length / n, at = [0, y, z], env = [0, 0, 0.12, 1, 0.75, 0.92, 1, 0], L = [];
  const core = E.hard ? { ...E.solid, shape: 'block', col: [4, 6] } : { shape: 'block', col: [0, 1], cj: 0.5 };
  L.push({ ...core, n, ...AHEAD, at, arc: 0, order: 'seq', t0: t, spread: 0.2, life: [s.hold, s.hold + 0.1], r0: [seg / 2, seg / 2], fr: s.length - seg, rot: 'out', roll: 0, size: [1, 1], dim: [seg * 1.04, s.width * 0.62, s.width * 0.62], sk: [0, 0, 0.14, 1, 0.8, 0.95, 1, 0], jit: 0 });
  L.push({ n: c.n(22), pitch: 0.25, at, aj: 1, cyc: 0, t0: t + 0.05, spread: s.hold - 0.3, life: [0.4, 0.5], r0: [s.width * 0.5, s.width * 0.75], y0: [0, 1.5], y1: [s.length * 0.9, s.length * 1.05], rot: 'vel', size: [0.16, 0.28], dim: [1, 7, 1], sk: SK_STREAK, w: [1, 3], col: [1, 2, 3], cj: 0.6 });
  for (let k = 0; k < s.coils; k++) L.push({ n: c.n(24), pitch: 0.25, at, order: 'seq', a0: k * 0.5, arc: 2.6, t0: t + 0.05, spread: 0.3, life: [s.hold - 0.1, s.hold], w: [6, 6], r0: [s.width * 0.95, s.width * 0.95], fy: s.length * 0.95, rot: 'out', roll: 0, size: [1, 1], dim: [0.22, 0.34, 0.6], sk: env, col: [1, 2] });
  return { layers: [P.gather({ t0: a, spread: 0.4, n: c.n(18), at, r0: [2.4, 3.8], r1: [0.1, 0.3], y0: [-1.8, 2.2], y1: [-0.1, 0.1], life: [0.35, 0.5], size: [0.18, 0.4], col: [2, 1, 0] }), ...L, ...[0.18, 0.55, 0.92].filter(d => d < s.hold).flatMap(d => E.burst({ t0: t + d, at: [0, y - 0.4, z + s.length], n: c.n(12), pow: 0.8 }))], cam: { r: 12.2, y: 3.4, z: 1.2, ...SIDE }, fig: { ...ACT.charge(a, t, t + s.hold), at: [0, -5.4] } };
});
fam('twister', 'Rolling twister', ['projectile', 'wind'], { tall: ['Height', 5, 8], wide: ['Width', 2, 3.4], pieces: ['Pieces', 48, 66, whole] }, (s, E, c) => {
  // the same clear bands as Whirl, made of pieces that hold on for the whole ride
  const t = 0.7, ride = 2.3, go = { type: 'go', a: [0, 0, -2.6], b: [0, 0, 7.5], t0: t + 0.1, t1: t + ride, h: 0, e: 'lin' }, still = E.look.rot === 'vel' ? { rot: 'tumble', stretch: 0, dim: [0.45, 1.3, 0.45] } : E.kind === 'light' ? { dim: [0.6, 1.2, 0.6] } : {}, st = 3, n = st * Math.round(c.n(s.pieces) / st);
  const band = { strands: st, order: 'seq', t0: t, spread: 0.45, life: [ride - 0.35, ride - 0.35], anchor: go, arc: 1.05, turn: -3.2, at: [0, 0, 0], r0: [0.75, 0.85], fr: s.wide - 0.7, y0: [0.35, 0.45], fy: s.tall, sk: [0, 0, 0.12, 1, 0.84, 1, 1, 0], sf: [0, 0.6, 1, 1.15] };
  return { layers: [{ ...E.look, ...still, ...band, n, aj: 0.03, spin: [1, 2.4], size: [0.8, 1.2] },
    { ...band, n: 30, a0: 0.13, rot: 'out', roll: 0, size: [1, 1], dim: [0.22, 0.34, 1.05], col: [1, 2, 3], cj: 0.3, colBy: 'f' },
    { n: c.n(10), aj: 1, t0: t, spread: 1.4, life: [0.6, 0.75], anchor: go, r0: [0.8, 1.6], r1: [s.wide * 0.8, s.wide * 1.1], y0: [0.4, 3], y1: [2.5, s.tall], w: [3.6, 4.2], rot: 'vel', size: [0.18, 0.26], dim: [0.8, 8, 0.8], sk: SK_STREAK, col: [0, 1, 2], cj: 0.8 }, P.dust({ t0: t + 0.1, spread: 1.3, anchor: go, aj: 1, n: c.n(12), r0: [0.6, 1.2], r1: [2, 3], size: [0.4, 0.8] })], cam: { r: 13, y: 3.8, z: 1.4, ...SIDE, az: -50 }, fig: { ...ACT.cast(t, t + 0.7), at: [0, -5.4] } };
});

// ================================================= buffs and appearances
fam('levelup', 'Level up', ['buff'], { rings: ['Rings', 2, 4, whole], height: ['Height', 6, 8.5], radius: ['Radius', 2.4, 3.2], confetti: ['Confetti', 16, 30, whole] }, (s, E, c) => {
  const L = [], R = s.radius, h = s.height; for (let k = 0; k < s.rings; k++) L.push({ n: 14, t0: 0.65 + k * 0.22, life: [1.15, 1.15], r0: [R, R], r1: [R * 0.76, R * 0.76], y0: [0.2, 0.2], y1: [h - k * 0.9, h - k * 0.9], yk: 'out3', w: [2.2, 2.2].map(v => v * (k % 2 ? -1 : 1)), ak: 'out2', rot: 'out', roll: 0, size: [1, 1], dim: [0.3, 0.45, TAU * R / 14 * 0.9], sk: [0, 0.2, 0.15, 1, 0.55, 0.9, 1, 0], col: k % 2 ? [0, 1, 2] : [1, 2, 3] });
  return { layers: [P.gather({ t0: 0, spread: 0.3, n: c.n(18), r0: [4.6, 6], r1: [2.2, 2.4], y0: [0.2, 0.4], y1: [0.2, 0.4], life: [0.5, 0.62], col: [3, 2, 1] }), ...L, { n: c.n(26), t0: 0.7, spread: 1.1, aj: 1, life: [0.7, 1], r0: [1.9, 2.6], y0: [0.2, 1], y1: [h * 0.7, h], yk: 'in2', rot: 'up', size: [1.2, 2.4], dim: [0.09, 1, 0.09], sk: [0, 0, 0.3, 1, 1, 0], col: [0, 1, 2], cj: 0.8 }, ring({ t0: 0.65, r0: [2, 2], r1: [6.8, 6.8], life: [0.8, 0.8], n: 26 }), ...E.burst({ t0: 1.55, at: [0, h - 0.6, 0], n: s.confetti, pow: 0.7, size: 0.75 })], cam: { r: 12.5, y: 4.8, ...FRONT, el: 12 }, fig: ACT.rise(0.45, 1.1, 1.9) };
});
fam('heal', 'Soft heal', ['buff', 'aura'], { pieces: ['Pieces', 20, 34, whole], height: ['Height', 5, 7.5], petals: ['Petals', 8, 14, whole] }, (s, E, c) => ({ loop: true, layers: [
  // little plus signs: two bars that share a layout
  ...[[0.78, 0.26, 0.2], [0.26, 0.78, 0.2]].map(dim => ({ n: 9, cyc: 2, order: 'rnd', life: [1.9, 1.9], arc: 5, r0: [2, 2], fr: 1.1, y0: [0.6, 0.6], y1: [s.height, s.height], yk: 'lin', rot: 'none', roll: 0, spin: [0, 0], rot: 'up', size: [1, 1], dim, sk: SWELL, col: [0, 1, 2] })),
  P.still({ n: s.petals, r0: [3.3, 3.3], y0: [0.3, 0.3], rot: 'out', roll: 0, tilt: [0.9, 0.9], turn: 1, size: [1, 1], dim: [0.16, 1.5, 0.7], sk: [0, 0.8, 0.5, 1.1, 1, 0.8], col: [1, 2, 1] }), ...E.flow({ r: [1.4, 3.4], h: [0.2, s.height], n: c.n(s.pieces) }), P.sigil({ n: 14, r0: [2.4, 2.4], turn: -1, dim: [0.18, 0.14, 0.7], col: [0, 1] })], cam: { r: 9.8, y: 3.6, ...FRONT }, fig: ACT.hover(0.4) }));
fam('spawn', 'Arrival', ['spawn', 'magic'], { radius: ['Radius', 2.6, 3.8], slabs: ['Slabs', 6, 11, whole], height: ['Height', 5, 8] }, (s, E, c) => ({ layers: [
  { n: 16, order: 'seq', t0: 0.05, spread: 0.45, life: [2.4, 2.5], r0: [s.radius, s.radius], y0: [0.12, 0.12], arc: 0.94, w: [1.6, 1.6], rot: 'out', roll: 0, size: [1, 1], dim: [0.28, 0.16, TAU * s.radius / 16 * 0.85], sk: SWELL, col: [1, 0, 1, 2] }, { ...E.solid, shape: 'block', n: s.slabs, order: 'seq', t0: 0.4, spread: 0.4, life: [1.8, 1.9], r0: [s.radius + 0.9, s.radius + 0.9], y0: [-2, -2], y1: [1.1, 1.5], yk: POP, rot: 'out', roll: 0, tilt: [-0.15, -0.05], size: [1, 1], dim: [0.5, 2.7, 1.1], jit: 0.1, sk: 1 },
  { n: c.n(30), t0: 0.55, spread: 1, aj: 1, life: [0.7, 1], r0: [s.radius * 0.5, s.radius * 0.9], y0: [0.1, 0.5], y1: [s.height * 0.6, s.height], yk: 'in2', rot: 'up', size: [1, 2.2], dim: [0.1, 1, 0.1], sk: [0, 0, 0.3, 1, 1, 0], col: [0, 1, 2], cj: 0.8 }, ...E.burst({ t0: 1.55, at: [0, 0.3, 0], n: c.n(24), pow: 1 }), ring({ t0: 1.55, n: 26, r0: [s.radius, s.radius], r1: [7.4, 7.4], life: [0.8, 0.8] })], cam: { r: 11.5, y: 3.4, ...FRONT }, fig: ACT.emerge(0.6, 1.55) }));
fam('collect', 'Pickup pop', ['pickup'], { bits: ['Pieces', 16, 30, whole], size: ['Item size', 0.8, 1.3], height: ['Height', 4, 7] }, (s, E, c) => {
  const t = 1, at = [0, 3.4, 2.6], d = c.pick([[1, 1, 1], [0.35, 1.2, 1.2], [0.8, 1.4, 0.8]]), big = s.size * 1.35, star = { n: 1, t0: 0, life: [t + 0.1, t + 0.1], at, y0: [0, 0], y1: [0.4, 0.4], yk: 'hump', rot: 'up', roll: 0, spin: [2.6, 2.6], size: [big, big], sk: [0, 0, 0.15, 1, 0.8, 1.15, 1, 0] };
  return { layers: [{ ...star, dim: d, col: [1, 1] }, { ...star, ...E.solid, shape: 'block', life: [t + 0.08, t + 0.08], dim: [d[0] * 1.15, d[1] * 0.3, d[2] * 1.15], cj: 0 },
    P.gather({ t0: 0.15, spread: 0.35, n: c.n(12), at, r0: [2.2, 3.2], r1: [0.3, 0.5], y0: [-1.6, 1.8], y1: [-0.1, 0.1], life: [0.5, 0.6], size: [0.2, 0.36] }), // little bits home in on it
    ring({ t0: t, at, pitch: 0.25, n: 20, r0: [0.6, 0.6], r1: [3.6, 3.6], life: [0.65, 0.65], dim: [0.3, 0.24, 1.1] }), ring({ t0: t + 0.14, at, pitch: 0.25, n: 16, r0: [0.4, 0.4], r1: [2.3, 2.3], life: [0.6, 0.6], dim: [0.22, 0.2, 0.8], col: [1, 2, 3] }), ring({ t0: t + 0.1, n: 22, r0: [1, 1], r1: [4.2, 4.2], life: [0.75, 0.75], dim: [0.3, 0.2, 1.1] }),
    // long pieces shoot straight out like the points of a star
    { n: 10, t0: t, spread: 0.02, order: 'seq', arc: 1, at, pitch: 0.25, life: [0.5, 0.6], r0: [0.7, 0.7], r1: [3.4, 4.2], rk: 'out3', rot: 'out', tilt: [TAU / 4, TAU / 4], roll: 0, size: [1, 1], dim: [0.24, 1.3, 0.24], sk: [0, 0, 0.2, 1, 0.5, 0.8, 1, 0], col: [0, 1, 2] },
    ...E.burst({ t0: t, at, n: c.n(s.bits * 1.3), pow: 0.8, size: 0.85 }),
    { n: 30, strands: 2, t0: t + 0.05, spread: 0.6, order: 'seq', arc: 1.5, life: [0.75, 0.85], r0: [2, 2], fr: -0.9, at: [0, 0, 0], y0: [0.5, 0.5], fy: s.height + 0.6, rot: 'out', roll: 0, size: [1, 1], dim: [0.26, 0.42, 0.85], sk: SWELL, sf: [0, 1, 1, 0.6], col: [0, 1, 2] }], cam: { r: 9.8, y: 3.7, z: 0.8, ...SIDE, az: -48 }, fig: { ...ACT.reach(t), at: [0, 0] } };
});

// ================================================= loops around a character
fam('aura', 'Aura', ['aura', 'magic'], { ring: ['Ring', 2.8, 4], marks: ['Ring marks', 10, 20, whole], comets: ['Comets', 0, 2, whole], pieces: ['Pieces', 24, 40, whole] }, (s, E, c) => {
  const L = [P.sigil({ n: s.marks, r0: [s.ring, s.ring], dim: [0.22, 0.16, TAU * s.ring / s.marks * 0.62], turn: c.sgn(), col: [1, 2, 1] }), P.sigil({ n: Math.round(s.marks / 2), r0: [s.ring * 0.76, s.ring * 0.76], turn: -1, dim: [0.17, 0.14, 0.9], col: [0, 1] }), ...E.flow({ r: [1.5, s.ring], h: [0.1, 6], n: c.n(s.pieces), cyc: 2 })];
  if (s.comets) { const a = { type: 'orbit', r: s.ring - 0.5, rv: 0, rn: 1, y: 3.1, yv: 1.7, yn: 1, turns: 2, ph: 0 }; L.push(...E.tail({ anchor: a, cyc: 4, spread: 0, n: s.comets * 20, strands: s.comets, size: 0.85, wide: 0.12, life: [0.8, 0.95], drift: 0 })); }
  return { loop: true, layers: L, cam: { r: 9.8, y: 3.5, ...FRONT }, fig: ACT.hover(0.7) };
});
fam('chargeup', 'Power up', ['aura', 'buff'], { height: ['Height', 5, 8.5], pieces: ['Pieces', 36, 56, whole], rocks: ['Lifted pieces', 6, 12, whole] }, (s, E, c) => ({ loop: true, layers: [
  ...(E.hard || E.kind === 'leaf' ? [{ n: c.n(26), cyc: 3, aj: 1, life: [0.9, 1.25], r0: [1.4, 2.1], r1: [0.9, 1.7], y0: [0.1, 0.6], y1: [s.height * 0.6, s.height], rot: 'up', size: [0.9, 1.7], dim: [0.22, 1, 0.22], sk: SWELL, col: [1, 2, 3], cj: 0.8 }, ...E.flow({ r: [1.6, 2.8], h: [0.1, s.height], n: c.n(16), cyc: 3 })] : E.flow({ r: [1.3, 2.2], h: [0.1, s.height], n: c.n(s.pieces), cyc: 3, size: 1.25, life: [0.9, 1.25] })),
  { mat: 'plastic', col: [4, 5, 6], cj: 1.8, n: s.rocks, cyc: 1, aj: 0.4, life: [2.4, 3.6], r0: [2.8, 4.6], y0: [-0.3, 0], y1: [2.5, 5], yk: 'in2', size: [0.3, 0.75], jit: 0.2, spin: [0.5, 1.5], sk: [0, 0, 0.15, 1, 0.85, 1, 1, 0] }, { n: 24, cyc: 2, strands: 2, arc: 1, order: 'rnd', life: [1.9, 1.9], r0: [2, 2], r1: [4.6, 4.6], rk: 'out2', y0: [0.12, 0.12], rot: 'out', roll: 0, size: [1, 1], dim: [0.24, 0.14, 0.8], sk: SWELL, col: [1, 2, 3] }],
  cam: { r: 10.5, y: 3.8, ...FRONT }, fig: { r: [[0, -0.55, -0.8, 0.25], [2, -0.65, -0.72, 0.25], [4, -0.55, -0.8, 0.25]], l: [[0, 0.55, -0.8, 0.25], [2, 0.65, -0.72, 0.25], [4, 0.55, -0.8, 0.25]], lr: [0, -0.25], ll: [0, 0.25], ln: [0, 0.08, 2, 0, 4, 0.08] } }));
fam('guard', 'Orbit guard', ['shield', 'stone', 'aura'], { slabs: ['Slabs', 4, 8, whole], radius: ['Radius', 3.6, 4.8], tall: ['Slab height', 0.9, 2.2] }, (s, E, c) => {
  const t = c.sgn(), R = s.radius, bob = { y0: [2.1, 2.1], y1: [3.6, 3.6], yk: [0, 0, 0.5, 1, 1, 0], turn: t, rot: 'out', roll: 0, size: [1.35, 1.35] };
  return { loop: true, layers: [P.still({ ...E.solid, shape: 'block', n: s.slabs, r0: [R, R], ...bob, dim: [0.5, s.tall, 1], cj: 1.4 }), P.still({ n: s.slabs, r0: [R + 0.36, R + 0.36], ...bob, dim: [0.1, s.tall * 0.6, 0.2], col: [1, 2], colBy: 'f' }), P.still({ ...E.solid, n: 8, r0: [R - 1.3, R - 0.8], y0: [0.9, 1.5], turn: -2 * t, spin: [TAU / 4, TAU / 4], size: [0.35, 0.65] }), ...E.flow({ r: [1.6, R], h: [0.2, 6], n: c.n(18) }), P.sigil({ n: 12, r0: [R + 0.6, R + 0.6], turn: -t, dim: [0.28, 0.14, 1.2], col: [2, 1, 2] })], cam: { r: 10.8, y: 3.4, ...FRONT }, fig: ACT.brace() };
});
fam('dome', 'Dome shield', ['shield'], { radius: ['Radius', 4, 5.2], rows: ['Rows', 3, 4, whole], open: ['Gaps', 0.62, 0.84] }, (s, E, c) => {
  const L = [], R = s.radius; for (let k = 0; k < s.rows; k++) { const lat = 0.1 + k * (1.15 / s.rows), r = R * Math.cos(lat), n = Math.max(6, Math.round(r * 2.6)), hgt = R * 1.15 / s.rows;
    L.push(P.still({ ...(E.hard ? { ...E.solid, shape: 'block', cj: 1.2 } : { shape: 'block', col: [1, 2, 3], cj: 0.7 }), n, a0: k * 0.5 / n, r0: [r, r], y0: [R * Math.sin(lat) + 0.35, R * Math.sin(lat) + 0.35], rot: 'out', roll: 0, tilt: [-lat, -lat], turn: k % 2 ? 1 : 0, size: [1, 1], dim: [0.14, hgt * s.open, TAU * r / n * s.open], sk: [0, 0.62, 0.5, 1, 1, 0.62] })); }
  return { loop: true, layers: [...L, P.sigil({ n: 20, r0: [R + 0.3, R + 0.3], dim: [0.25, 0.16, 1], col: [0, 1, 0], turn: 1 }), ...E.flow({ r: [0.8, R - 0.8], h: [0.2, R], n: c.n(16) })], cam: { r: 11, y: 3, ...FRONT, el: 17 }, fig: ACT.brace() };
});
fam('runtrail', 'Run trail', ['trail'], { width: ['Width', 0.4, 0.9], pieces: ['Pieces', 40, 60, whole], size: ['Piece size', 0.8, 1.3] }, (s, E, c) => {
  const a = { type: 'orbit', r: 4.4, rv: 0, rn: 1, y: 1, yv: 0, yn: 1, turns: -1, ph: 0.1 };
  return { loop: true, layers: [...E.tail({ anchor: a, cyc: 3, n: c.n(s.pieces), size: s.size, wide: s.width, life: [1, 1.3] }), ...E.tail({ anchor: { ...a, y: 3.2 }, cyc: 3, n: c.n(16), size: s.size * 0.5, wide: s.width * 1.3, life: [0.7, 1] }), { n: 26, cyc: 2, order: 'seq', life: [1.6, 1.8], anchor: { ...a, y: 0.12 }, bornOn: 1, r0: [0, 0], aj: 1, rot: 'up', size: [0.55, 0.8], dim: [1, 0.14, 1], sk: [0, 0, 0.12, 1, 1, 0], col: [1, 2, 3], cj: 0.3 }], cam: { r: 11, y: 2.6, ...FRONT, el: 19 }, fig: ACT.run(a, 10) };
});
fam('orb', 'Held orb', ['magic', 'aura'], { size: ['Orb size', 0.45, 0.8], arms: ['Arcs', 3, 6, whole], shells: ['Shell pieces', 8, 16, whole] }, (s, E, c) => {
  const at = [0, 3.3, 2.7], z = s.size, core = E.hard ? { ...E.solid, shape: 'block' } : { shape: E.kind === 'toxic' || E.kind === 'water' ? 'ball' : 'block', col: [0, 1, 2], cj: 1.4 };
  // small separate blocks around a clear middle, each with its own shade
  return { loop: true, layers: [P.still({ shape: core.shape, n: 1, at, r0: [0, 0], y0: [0, 0], size: [z * 1.3, z * 1.3], spin: [TAU / 4, TAU / 4], col: [0, 0] }), P.still({ ...core, n: s.shells, aj: 0.05, at, r0: [z * 1.6, z * 1.9], y0: [-z * 0.9, z * 0.9], turn: 2, size: [z * 0.5, z * 0.85], spin: [TAU / 4, TAU / 2] }),
    { path: 'bolt', cyc: 1, n: s.arms * 4, strands: s.arms, segs: 4, from: at, to: at, sph: z * 3.4, sphTurn: 1, amp: 0.45, wob: 0.3, wn: 2, br: 0, life: [T, T], order: 'seq', spread: 0.001, size: [0.14, 0.18], sk: 1, sf: [0, 1, 1, 0.45], col: [1, 2, 3], colBy: 'f' }, P.gather({ cyc: 3, spread: 0, aj: 1, n: c.n(18), at, r0: [2.6, 3.8], y0: [-2, 2.4], y1: [-0.1, 0.1], life: [0.95, 1.3], size: [0.16, 0.36], w: [1, 2] }), ...E.flow({ r: [1.2, 2.8], h: [0.2, 5], n: c.n(12) })], cam: { r: 8.6, y: 3.3, z: 0.8, ...SIDE, az: -44 }, fig: ACT.hold() };
});
fam('comets', 'Circling comets', ['aura', 'magic', 'trail'], { count: ['Comets', 2, 4, whole], radius: ['Radius', 2.8, 4], wave: ['Up and down', 0.6, 2.2] }, (s, E, c) => {
  const a = { type: 'orbit', r: s.radius, rv: c.rr(0, 0.6), rn: 1, y: 3.2, yv: s.wave, yn: c.ri(1, 2), turns: c.sgn() * (s.count > 3 ? 1 : c.ri(1, 2)), ph: 0 }, per = Math.round(60 / s.count);
  return { loop: true, layers: [P.still({ shape: E.kind === 'toxic' ? 'ball' : 'block', n: s.count, strands: s.count, anchor: a, size: [0.7, 0.7], spin: [TAU / 2, TAU / 2], col: [0, 0] }), ...E.tail({ anchor: a, cyc: 4, n: per * s.count, strands: s.count, size: 0.95, wide: 0.16, life: [0.75, 0.95], drift: 0 }), P.sigil({ n: 14, r0: [s.radius, s.radius], turn: 1, col: [2, 3, 2] })], cam: { r: 10.4, y: 3.5, ...FRONT }, fig: ACT.idle() };
});
fam('whirl', 'Whirl', ['wind', 'aura', 'scenery'], { height: ['Height', 6.5, 9.5], top: ['Top width', 2.8, 4.4], pieces: ['Pieces', 50, 70, whole], bands: ['Bands', 2, 3, whole] }, (s, E, c) => {
  // pieces ride two or three clear bands instead of filling the air
  const d = c.sgn(), st = s.bands, n = st * Math.round(c.n(s.pieces) / st), still = E.look.rot === 'vel' ? { rot: 'tumble', stretch: 0, dim: [0.45, 1.3, 0.45] } : E.kind === 'light' ? { dim: [0.6, 1.2, 0.6] } : {}, ang = d * 6.6;
  return { loop: true, layers: [{ ...E.look, ...still, n, strands: st, cyc: 1, order: 'seq', arc: 0, aj: 0.03, turn: -d, life: [T, T], r0: [1, 1.15], r1: [s.top, s.top + 0.2], rk: 'in2', y0: [0.4, 0.6], y1: [s.height, s.height + 0.3], w: [ang, ang * 1.01], spin: [0.8, 2.2], size: [0.7, 1.1], sk: [0, 0, 0.1, 1, 0.86, 1, 1, 0] },
    { n: c.n(E.kind === 'leaf' ? 5 : 9), cyc: 2, aj: 1, life: [1.5, 1.95], r0: [1.4, 2], r1: [2.4, s.top], y0: [0.6, 3.4], y1: [4, s.height], w: [-4 * d, -5 * d], rot: 'vel', size: [0.18, 0.26], dim: [0.7, 9, 0.7], sk: SK_STREAK, col: [1, 2], cj: 0.6 }, P.dust({ cyc: 2, n: c.n(8), aj: 1, r0: [0.9, 1.6], r1: [2.4, 3.4], y0: [0.2, 0.3], y1: [0.5, 1.2], life: [1.2, 1.9], size: [0.3, 0.6], ...(E.hard ? {} : { mat: 'neon', col: [1, 2] }) })], cam: { r: 11.5, y: 4.4, x: 1, ...FRONT }, fig: { ...ACT.idle(), at: [6.2, 0.4], yaw: -1.3 } };
});

// ================================================= scenery
const beside = (x, z, yaw, act = ACT.idle()) => ({ ...act, at: [x, z], yaw });
fam('firepit', 'Fire pit', ['scenery', 'fire'], { height: ['Flame height', 4.4, 8], width: ['Width', 1.2, 2.2], stones: ['Stones', 8, 12, whole], twist: ['Twist', -2.4, 2.4] }, (s, E, c) => ({ loop: true, layers: [
  ...(c.maybe(0.6) ? [P.still({ shape: 'cylinder', mat: 'plastic', n: 5, r0: [1.2, 1.2], y0: [0.72, 0.72], rot: 'out', roll: 0, tilt: [0.42, 0.42], size: [1, 1], dim: [3, 0.6, 0.6], col: [5, 4], colBy: 'f', cj: 0.5 })] : [P.still({ ...E.solid, shape: 'cylinder', n: 1, rot: 'disc', r0: [0, 0], y0: [0.4, 0.4], size: [1, 1], dim: [0.8, 4, 4], cj: 0 })]),
  P.still({ ...E.solid, shape: 'block', n: s.stones, r0: [s.width + 1.2, s.width + 1.35], y0: [0.3, 0.4], rot: 'out', tilt: [-0.1, 0.25], size: [0.95, 1.25], jit: 0.16 }), P.flames({ n: c.n(38), shape: E.kind === 'toxic' ? 'ball' : 'block', r0: [0.2, s.width], r1: [0, 0.35], y0: [0.5, 0.9], y1: [s.height * 0.5, s.height], w: [s.twist, s.twist], size: [0.7, 1.3], col: [1, 2, 3], cj: 0.7 }), P.flames({ n: c.n(14), shape: E.kind === 'toxic' ? 'ball' : 'block', r0: [0, s.width * 0.55], r1: [0, 0.2], y1: [s.height * 0.3, s.height * 0.58], w: [s.twist, s.twist], size: [0.55, 1], col: [0, 0, 1], cj: 0.4 }), P.embers({ n: c.n(12), y1: [s.height, s.height + 2.5] })], cam: { r: 10.4, y: 3.7, x: 1, ...FRONT }, fig: beside(s.width + 3.7, 0.9, -1.45, ACT.warm()) }), { kinds: ['fire', 'magma', 'dark', 'toxic', 'light', 'storm'] });
fam('waterfall', 'Waterfall', ['scenery', 'water'], { width: ['Width', 1.8, 3], height: ['Height', 6.5, 9], rocks: ['Rocks', 7, 11, whole] }, (s, E, c) => { const h = s.height, g = 14.5, fall = Math.sqrt(2 * h / g) + 0.03; return { loop: true, layers: [
  P.still({ ...E.solid, shape: 'block', n: 5, at: [0, h * 0.5, -3.2], a0: 0, arc: 0, r0: [-4.4, -4.4], fr: 8.8, y0: [-0.3, 0.2], rot: 'up', roll: 0, size: [2.3, 2.6], dim: [1, h / 2.5, 1.05], jit: 0.06, cj: 2 }), P.still({ ...E.solid, shape: 'block', n: s.rocks, at: [0, 0, -0.6], a0: -0.02, arc: 0.54 * s.rocks / (s.rocks - 1), r0: [s.width + 2.8, s.width + 3.4], y0: [0.4, 0.7], size: [1.3, 2.1], jit: 0.2, rot: 'out', tilt: [-0.2, 0.3] }),
  { path: 'grid', cyc: 1, life: [T, T], sk: 1, nx: 8, n: 64, gap: 1.35, gr: 5.4, fill: 0.95, at: [0, 0, 1], base: 0.5, gk: [0, 1, 0.7, 1, 1, 0.45], wmax: 0.4, waves: [[0.2, 1, 0.2, 0, 0, 2, 0.05], [0.12, 0, 0, 0.12, 0.1, 1, 0]], col: [3, 3, 3, 2, 1], colBy: 'h', cj: 0.1 },
  { path: 'bal', n: c.n(46), cyc: 3, aj: 0, life: [fall, fall + 0.04], at: [0, h, -2.4], box: [s.width, 0.1, 0.35], a0: 0.25, arc: 0, vo: [2, 2.5], vy: [0.1, 0.4], g, rot: 'vel', roll: 0, stretch: 0.13, size: [0.8, 1.15], dim: [1, 0.9, 0.4], sk: [0, 0.2, 0.12, 1, 0.92, 0.95, 1, 0.1], col: [2, 3, 2, 1], cj: 0.7 }, P.drops({ cyc: 4, n: c.n(16), aj: 1, at: [0, 0.6, 0.4], box: [s.width, 0, 0.4], r0: [0, 0.2], vo: [0.6, 2.4], vy: [3.5, 6.5], g: 18, life: [0.6, 0.9], size: [0.35, 0.65], col: [0, 1] }), P.dust({ mat: 'neon', cyc: 2, n: 8, aj: 1, at: [0, 0.5, 0.6], r0: [0.4, 2], r1: [2, 3.2], y0: [0, 0.3], y1: [0.7, 1.6], size: [0.5, 0.95], life: [1.4, 1.9], col: [0, 1], cj: 0.5 })], cam: { r: 12.5, y: 4.2, az: -30, el: 15 } }; }, { kinds: ['water', 'magma', 'toxic'] });
fam('fountain', 'Fountain', ['scenery', 'water'], { height: ['Height', 4, 7], jets: ['Jets', 1, 6, whole], wide: ['Spread', 1.8, 3.4] }, (s, E, c) => {
  const g = 17, vy = Math.sqrt(2 * g * s.height), fl = Math.min(1.95, 2 * vy / g), k = s.jets, n = k > 1 ? k * Math.round(c.n(44) / k) : c.n(44);
  return { loop: true, layers: [P.still({ ...E.solid, shape: 'cylinder', n: 1, r0: [0, 0], y0: [0.35, 0.35], rot: 'disc', size: [1, 1], dim: [0.7, 9, 9], cj: 0, col: [5, 5] }), P.still({ shape: 'cylinder', n: 1, r0: [0, 0], y0: [0.62, 0.62], rot: 'disc', size: [1, 1], dim: [0.3, 8, 8], col: [2, 2] }), P.still({ ...E.solid, shape: 'cylinder', n: 1, r0: [0, 0], y0: [1.1, 1.1], rot: 'disc', size: [1, 1], dim: [1.6, 1.5, 1.5], cj: 0, col: [6, 6] }), P.still({ ...E.solid, shape: 'block', n: 12, r0: [4.4, 4.4], y0: [0.55, 0.55], rot: 'out', roll: 0, size: [1, 1], dim: [0.7, 1.1, 1.8], cj: 1 }),
    P.drops({ shape: E.kind === 'toxic' ? 'ball' : 'block', cyc: 2, n, strands: k, arc: 0, aj: k > 1 ? 0.03 : 1, turn: k > 1 ? c.sgn() : 0, life: [fl * 0.94, fl], at: [0, 1.7, 0], r0: [0.1, 0.3], vo: [s.wide * 0.7 / fl, s.wide / fl], vy: [vy * 0.9, vy], g, size: [0.45, 0.85], col: [0, 1, 2, 3], cj: 0.4 }), P.dust({ mat: 'neon', cyc: 2, n: 10, aj: 1, at: [0, 0.6, 0], r0: [1.6, 3], r1: [2.4, 3.8], y0: [0.1, 0.2], y1: [0.4, 0.9], size: [0.3, 0.6], col: [0, 1], life: [1, 1.7] })], cam: { r: 11, y: 3.4, ...FRONT }, fig: beside(6.8, 0.6, -1.4) };
}, { kinds: ['water', 'magma', 'toxic', 'light'] });
fam('pool', 'Bubbling pool', ['scenery', 'poison'], { radius: ['Radius', 2.6, 3.8], bubbles: ['Bubbles', 10, 18, whole], rise: ['Bubble rise', 1.6, 4] }, (s, E, c) => { const R = s.radius, sh = E.kind === 'magma' || E.kind === 'fire' ? 'block' : 'ball'; return { loop: true, layers: [
  P.still({ shape: 'cylinder', n: 4, r0: [0, R * 0.55], aj: 0.1, y0: [0.12, 0.2], rot: 'disc', size: [R * 1.4, R * 1.75], dim: [0.05, 1, 1], col: [3, 2], colBy: 'f', cj: 0.4 }), P.still({ ...E.solid, shape: 'block', n: 14, r0: [R + 1, R + 1.5], y0: [0.1, 0.35], aj: 0.03, rot: 'out', tilt: [-0.2, 0.4], size: [0.8, 1.35], jit: 0.2 }),
  { shape: sh, n: s.bubbles, cyc: 2, aj: 1, life: [1.5, 1.95], r0: [0.3, R - 0.3], disc: 1, y0: [0.1, 0.3], y1: [s.rise * 0.6, s.rise], yk: [0, 0, 0.35, 0.06, 1, 1], sway: 0.25, size: [0.7, 1.5], spin: [0.5, 1.5], sk: [0, 0, 0.45, 0.85, 0.85, 1.06, 1, 0], col: [2, 1, 1, 0], cj: 0.5 }, { shape: sh, n: 10, cyc: 3, aj: 1, life: [0.9, 1.3], r0: [0.3, R], disc: 1, y0: [0.15, 0.2], size: [0.4, 0.85], sk: [0, 0, 0.7, 1, 1, 0], col: [1, 0], cj: 0.6 }, P.drops({ cyc: 3, n: c.n(14), aj: 1, at: [0, 0.3, 0], r0: [0.4, R - 0.4], vo: [0.4, 1.6], vy: [4, 7], g: 17, life: [0.6, 0.9], size: [0.22, 0.42] }), P.motes({ ...E.solid, shape: 'block', n: c.n(9), r0: [0.4, R], y1: [3, 6], size: [0.35, 0.8], sway: 0.6 })], cam: { r: 9.8, y: 2.6, ...FRONT, el: 19 }, fig: beside(R + 3.1, -1.2, -1.1) }; }, { kinds: ['toxic', 'magma', 'water', 'dark', 'fire'] });
fam('portal', 'Portal', ['scenery', 'magic', 'spawn'], { arms: ['Swirl arms', 2, 6, whole], swirl: ['Swirl', 4, 7.5], frame: ['Frame blocks', 12, 20, whole], runners: ['Runners', 0, 2, whole] }, (s, E, c) => {
  const a = s.arms, n = a * Math.floor(66 / a), at = [0, 4.6, 0], d = c.sgn(), L = [P.still({ ...E.solid, shape: 'block', n: s.frame, at, pitch: 0.25, r0: [4.15, 4.3], rot: 'out', roll: 0, size: [1, 1], dim: [1.2, 1.25, 27.3 / s.frame], jit: 0.1 }), P.still({ ...E.solid, shape: 'block', n: 2, at: [0, 0.4, 0], arc: 1, r0: [2.7, 2.7], rot: 'up', roll: 0, size: [2, 2], dim: [1.2, 0.6, 1.3] }), P.still({ mat: 'plastic', shape: 'cylinder', n: 1, at: [0, 4.6, -0.55], pitch: 0.25, rot: 'disc', size: [7.8, 7.8], dim: [0.03, 1, 1], col: [7, 7] }),
    { n, strands: a, cyc: 1, order: 'seq', life: [T, T], at: [0, 4.6, -0.1], pitch: 0.25, arc: 0, r0: [3.65, 3.65], r1: [0.1, 0.1], w: [s.swirl * d, s.swirl * d], ak: c.pick(['in2', 'lin', 'out2']), rot: 'out', roll: 0, size: [1, 1], dim: [0.44, 0.3, 1], sk: [0, 0, 0.06, 1, 0.5, 0.72, 0.94, 0.16, 1, 0], col: [3, 3, 2, 1, 0], cj: 0.2 }, P.motes({ n: c.n(12), at, pitch: 0.25, r0: [2.6, 3.6], r1: [0.3, 1.6], y0: [0.2, 0.2], y1: [2, 5], yk: 'out2', w: [1, 2.5] })];
  if (s.runners) L.push(P.still({ n: 9 * s.runners, strands: s.runners, order: 'seq', at: [0, 4.6, 0.8], pitch: 0.25, arc: 0, r0: [4.2, 4.2], w: [TAU * 2 * d, TAU * 2 * d], spread: 0.08, rot: 'out', roll: 0, size: [0.5, 0.5], dim: [0.6, 0.35, 1.6], sf: [0, 0.35, 1, 1], col: [2, 1, 0], colBy: 'f' }));
  return { loop: true, layers: L, cam: { r: 10.4, y: 4.4, az: -26, el: 9 }, fig: beside(5.8, 2.2, -1.9) }; }, { extra: '15101f' });
fam('rain', 'Rain cloud', ['scenery', 'water', 'storm'], { height: ['Height', 7.5, 10], width: ['Width', 2.4, 3.6], drops: ['Drops', 20, 32, whole], puffs: ['Cloud blocks', 12, 18, whole] }, (s, E, c) => { const lk = E.hard || E.kind === 'leaf' || E.kind === 'toxic' ? E.look : { rot: 'up', roll: 0, dim: [0.34, 1.7, 0.34], col: [2, 3], cj: 1 }; return { loop: true, layers: [
  P.still({ mat: 'plastic', col: [4, 6], cj: 1.6, n: s.puffs, r0: [0.3, s.width], disc: 1, aj: 0.5, y0: [s.height, s.height + 0.9], y1: [s.height + 0.25, s.height + 1.15], yk: [0, 0, 0.5, 1, 1, 0], rot: 'up', size: [1.5, 2.5], dim: [1.2, 0.7, 1.1], jit: 0.15 }),
  // long slow drops: each one crosses a spot once, so nothing twinkles
  { ...lk, n: s.drops, cyc: 2, aj: 1, life: [1.75, 1.95], r0: [0.4, s.width], y0: [s.height - 0.6, s.height - 0.3], y1: [0.2, 0.2], yk: [0, 0, 1, 1], size: [0.6, 0.95], sk: [0, 0, 0.12, 1, 0.94, 1, 1, 0.1], ...(lk.spin ? { spin: [0.5, 1.6] } : {}) }, { n: 14, cyc: 2, aj: 1, life: [0.9, 1.3], r0: [0.4, s.width], y0: [0.1, 0.1], rot: 'up', size: [0.6, 1.1], dim: [1, 0.12, 1], sk: SWELL, col: [2, 3], cj: 0.8 }], cam: { r: 12.6, y: 5.3, az: -30, el: 11 }, fig: ACT.idle() }; }, { kinds: ['water', 'storm', 'toxic', 'leaf', 'ice', 'wind'] });
fam('crystals', 'Crystal cluster', ['scenery', 'ice', 'pickup'], { count: ['Crystals', 7, 13, whole], tall: ['Height', 2.4, 4.2], motes: ['Pieces', 14, 24, whole] }, (s, E, c) => { const sh = c.pick(['corner', 'corner', 'block']); return { loop: true, layers: [
  P.still({ shape: sh, n: 3, aj: 0.1, r0: [0.7, 0.9], y0: [s.tall * 0.4, s.tall * 0.68], rot: 'out', tilt: [0.05, 0.2], size: [sh === 'block' ? 0.85 : 1.25, sh === 'block' ? 1.1 : 1.55], dim: [1, s.tall, 1], col: [1, 2], cj: 1, sk: [0, 0.96, 0.5, 1.04, 1, 0.96] }), P.still({ ...E.solid, shape: sh, n: s.count, aj: 0.05, r0: [1.2, 2.2], y0: [0.5, 1.1], rot: 'out', tilt: [0.3, 0.75], size: [0.9, 1.4], dim: [1, s.tall * 0.8, 1], jit: 0.12 }), P.still({ shape: sh, n: Math.round(s.count * 0.6), aj: 0.05, r0: [2, 2.9], y0: [0.2, 0.5], rot: 'out', tilt: [0.5, 1], size: [0.6, 0.9], dim: [1, s.tall * 0.6, 1], col: [1, 2, 3], cj: 1.4 }), ...E.flow({ r: [1, 3.4], h: [0.3, s.tall + 3], n: c.n(s.motes), cyc: 1 }), P.still({ ...E.solid, shape: 'block', n: 8, r0: [3, 3.6], y0: [0.1, 0.25], size: [0.6, 1], jit: 0.2 })], cam: { r: 9.2, y: 2.9, ...FRONT }, fig: beside(5.2, 0.6, -1.4) }; });
fam('pickup', 'Floating pickup', ['pickup', 'scenery'], { size: ['Item size', 0.9, 1.5], ring: ['Ring', 1.6, 2.4], pieces: ['Pieces', 12, 22, whole] }, (s, E, c) => { const d = c.pick([[1, 1, 1], [0.35, 1.3, 1.3], [0.8, 1.6, 0.8], [1.5, 0.6, 1]]), bob = { at: [0, 0, 0], y0: [2.3, 2.3], y1: [2.9, 2.9], yk: [0, 0, 0.5, 1, 1, 0], n: 1, rot: 'up', roll: 0, spin: [TAU / 4, TAU / 4], size: [s.size, s.size] }; return { loop: true, layers: [
  P.still({ ...bob, dim: d, col: [1, 1] }), P.still({ ...bob, ...E.solid, shape: 'block', cj: 0, dim: [d[0] * 1.14, d[1] * 0.28, d[2] * 1.14] }), P.still({ ...bob, ...E.solid, shape: 'block', cj: 0, dim: [d[0] * 0.3, d[1] * 1.14, d[2] * 1.14] }), P.sigil({ n: 12, r0: [s.ring, s.ring], turn: 1, dim: [0.2, 0.14, 0.7], col: [1, 2, 1] }), P.still({ n: 6, r0: [s.ring * 0.85, s.ring * 0.85], y0: [2.2, 2.2], y1: [3, 3], yk: [0, 0, 0.5, 1, 1, 0], turn: -1, size: [0.24, 0.3], spin: [TAU / 4, TAU / 4], col: [0, 1] }), ...E.flow({ r: [0.6, s.ring], h: [0.1, 4.6], n: c.n(s.pieces) }), P.still({ ...E.solid, shape: 'cylinder', n: 1, r0: [0, 0], y0: [0.2, 0.2], rot: 'disc', size: [1, 1], dim: [0.4, s.ring * 1.5, s.ring * 1.5], cj: 0, col: [5, 5] })], cam: { r: 7.8, y: 2.6, x: 0.8, ...FRONT }, fig: beside(4.2, 0, -1.5) }; });
fam('waves', 'Block sea', ['scenery', 'water'], { swell: ['Swell', 0.2, 0.5], ripple: ['Ripple', 0.1, 0.24], radial: ['Rings', 0, 1, whole] }, (s, E, c) => ({ loop: true, layers: [
  { path: 'grid', cyc: 1, life: [T, T], sk: 1, nx: 11, n: 121, gap: 1.15, gr: 6.2, fill: 0.95, base: 0.75, gk: [0, 1, 0.75, 1, 1, 0.5], wmax: s.swell + 0.15, waves: [s.radial ? [s.swell, 1, -s.ripple, 0, 0, 1, 0] : [s.swell, 0, 0, s.ripple, s.ripple * 0.6, 1, 0], [0.13, 0, 0, 0.12, -0.1, 1, 0]], col: [3, 3, 3, 2, 1], colBy: 'h', cj: 0.1 }, ...E.flow({ r: [0.6, 5], h: [0.8, 4.6], n: c.n(20) }), P.still({ ...E.solid, shape: 'block', n: 3, aj: 0.2, r0: [1.6, 3.4], y0: [1, 1.2], y1: [1.4, 1.6], yk: [0, 0, 0.5, 1, 1, 0], rot: 'up', size: [0.9, 1.3], jit: 0.15 })], cam: { r: 10.5, y: 1.8, ...FRONT, el: 21 } }), { kinds: ['water', 'magma', 'toxic', 'light', 'dark', 'ice'] });
fam('drift', 'Falling drift', ['scenery', 'nature'], { area: ['Area', 4, 6], height: ['Height', 6.5, 9], pieces: ['Pieces', 30, 50, whole] }, (s, E, c) => ({ loop: true, layers: [
  { ...E.look, ...(E.look.rot === 'vel' ? { rot: 'tumble', stretch: 0, dim: [0.4, 1.2, 0.4] } : {}), n: c.n(s.pieces), cyc: 1, aj: 1, life: [3, 3.9], r0: [0.4, s.area], r1: [0.8, s.area + 0.4], disc: 1, y0: [s.height * 0.8, s.height], y1: [0.15, 0.15], w: [0.2, 0.7], sway: 0.9, swayN: 1.4, spin: [0.6, 1.6], size: [0.4, 0.75], sk: [0, 0, 0.12, 1, 0.9, 1, 1, 0] }, { n: c.n(10), cyc: 1, aj: 1, life: [2.6, 3.8], r0: [0.6, s.area], y0: [0.5, 2], y1: [3, 6], sway: 0.8, size: [0.16, 0.3], sk: SWELL, col: [0, 1, 2], cj: 0.8 }], cam: { r: 11, y: 3.6, ...FRONT }, fig: ACT.idle() }), { kinds: ['leaf', 'ice', 'light', 'dark', 'fire', 'wind'] });
fam('totem', 'Rune totem', ['scenery', 'magic', 'buff'], { blocks: ['Blocks', 3, 5, whole], rings: ['Rings', 1, 2, whole], pieces: ['Pieces', 14, 24, whole] }, (s, E, c) => { const L = [], h = 1.5; for (let k = 0; k < s.blocks; k++) { const o = { n: 1, r0: [0, 0], y0: [1 + k * h, 1 + k * h], y1: [1.15 + k * h * 1.06, 1.15 + k * h * 1.06], yk: [0, 0, 0.5, 1, 1, 0], turn: k % 2 ? -1 : 1, rot: 'none', roll: 0, rot: 'up', size: [1, 1] }, w = 1.9 - k * 0.2; L.push(P.still({ ...E.solid, shape: 'block', cj: 0, col: [4 + k % 3, 4 + k % 3], ...o, dim: [w, 1.2, w] }), P.still({ ...o, dim: [w * 1.06, 0.2, w * 1.06], col: [1, 1] })); }
  for (let k = 0; k < s.rings; k++) L.push(P.sigil({ n: 14, r0: [2.2 + k * 0.9, 2.2 + k * 0.9], y0: [2 + k * 1.6, 2 + k * 1.6], y1: [2.6 + k * 1.6, 2.6 + k * 1.6], yk: [0, 0, 0.5, 1, 1, 0], turn: k ? -1 : 1, dim: [0.16, 0.4, 0.6], col: [1, 2, 1] }));
  return { loop: true, layers: [...L, P.sigil({ n: 18, r0: [4, 4], turn: 1, col: [2, 3, 2] }), ...E.flow({ r: [1.6, 3.8], h: [0.2, s.blocks * h + 2], n: c.n(s.pieces) })], cam: { r: 10.4, y: 3.8, ...FRONT }, fig: beside(5.6, 0.8, -1.4) }; });

module.exports = { FAMILIES: F };

},
"./calm.js": function (module, exports, require) {
// Flicker guard. Estimates, without drawing, how much of the picture would flicker (blocks crossing the same
// spot again and again count too), then slows and softens a recipe until it is calm.
'use strict';
const { sample, normalize, length, qrot } = require('./core.js'), { figure } = require('./figure.js');
const W = 24, H = 14, FPS = 20, LIMIT = 0.02, SPOT = 0.08, TOP = { whirl: 0.85, spin: 0.6, dome: 0.9 }; // of the whole picture, and of the busiest spot (about a third of the width and height: what one looks at)
const lin = v => (v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)), lum = (r, g, b) => 0.2126 * r + 0.7152 * g + 0.0722 * b;
// strong red counts by itself, as in WCAG 2.3.1: a swing of 20 on its scale is a red flash
const red = (r, g, b) => (r > 0.8 * (r + g + b) ? Math.max(0, r - g - b) * 320 : 0);

// share of picture cells that go over three flashes (swings of 0.1 in brightness, or of strong red, there and back) in any second.
// Many of them in one spot count as much as more of them all over
function flicker(rec) {
  const n = normalize(rec), D = length(rec), N = Math.round(D * FPS), c = rec.cam || {}, R = (c.r || 12) * 1.5, el = (c.el || 15) * Math.PI / 180, az = (c.az || 0) * Math.PI / 180, S = rec.scale || 1;
  const ce = Math.cos(el), se = Math.sin(el), ca = Math.cos(az), sa = Math.sin(az), f = 1 / Math.tan(19 * Math.PI / 180) * H / 2;
  const STEP = 0.08, frames = []; // WCAG counts swings of 0.1; a little less here, because this is an estimate. Neon counts wider and brighter than it is, for its glow
  for (let k = 0; k < N; k++) {
    const g = new Float32Array(W * H * 3).fill(0.055), list = [];
    for (const p of figure(n, k / FPS).concat(sample(n, k / FPS))) if (p.on !== false) { // the figure's own quick turns count too
      // a long piece (a blade, a beam) counts as a row of blobs, or its sweep would be missed
      const s = p.s, big = s[0] > s[1] ? (s[0] > s[2] ? 0 : 2) : s[1] > s[2] ? 1 : 2, mid = Math.max(s[(big + 1) % 3], s[(big + 2) % 3]), m = Math.min(6, Math.max(1, Math.round(s[big] / mid))), v = [0, 0, 0]; v[big] = s[big] / m; const ax = m > 1 ? qrot(p.q, v) : v, wide = Math.cbrt(s[0] * s[1] * s[2] / m) / S * (p.mat === 'neon' ? 1.2 : 0.62);
      const l = p.c.map(v => lin(v) * (p.mat === 'neon' ? 1.4 : 0.7));
      for (let b = 0; b < m; b++) {
        const o = b - (m - 1) / 2, x = (p.p[0] + ax[0] * o) / S - (c.x || 0), y = (p.p[1] + ax[1] * o) / S - (c.y || 4), z = (p.p[2] + ax[2] * o) / S - (c.z || 0), h = x * sa + z * ca, d = R - (h * ce + y * se);
        if (d < 1) continue;
        const r = Math.min(wide, 1.5) * f / d; // half width, in cells
        if (r > 0.12) list.push([d, W / 2 + (x * ca - z * sa) * f / d, H / 2 - (y * ce - h * se) * f / d, r, l]);
      }
    }
    list.sort((a, b) => b[0] - a[0]);
    for (const [, px, py, r, l] of list) for (let j = Math.max(0, Math.floor(py - r)); j <= Math.min(H - 1, Math.floor(py + r)); j++) for (let i = Math.max(0, Math.floor(px - r)); i <= Math.min(W - 1, Math.floor(px + r)); i++) {
      const cov = Math.max(0, Math.min(i + 1, px + r) - Math.max(i, px - r)) * Math.max(0, Math.min(j + 1, py + r) - Math.max(j, py - r)), q = (j * W + i) * 3, k = Math.min(1, cov); for (let c = 0; c < 3; c++) g[q + c] += (l[c] - g[q + c]) * k;
    }
    const light = new Float32Array(W * H), hot = new Float32Array(W * H); for (let q = 0; q < W * H; q++) { light[q] = lum(g[q * 3], g[q * 3 + 1], g[q * 3 + 2]); hot[q] = red(g[q * 3], g[q * 3 + 1], g[q * 3 + 2]) / 150; } // 20 of red then weighs a little more than 0.1 of brightness
    frames.push([light, hot]);
  }
  let worst = 0; const M = rec.loop ? N * 2 : N;
  for (const way of [0, 1]) {
    const on = new Uint8Array(W * H); let hit = 0, spot = 0;
    for (let q = 0; q < W * H; q++) {
      let ref = frames[0][way][q], d = 0; const ev = [];
      for (let k = 1; k < M; k++) { const v = frames[k % N][way][q]; if (d === 0) { if (Math.abs(v - ref) >= STEP) { d = v > ref ? 1 : -1; ref = v; ev.push(k); } } else if (d * (v - ref) > 0) ref = v; else if (d * (ref - v) >= STEP) { d = -d; ref = v; ev.push(k); } }
      for (let a = 0; a + 6 < ev.length; a++) if (ev[a + 6] - ev[a] < FPS) { hit++; on[q] = 1; break; }
    }
    if (hit) for (let y = 0; y + 6 <= H; y++) for (let x = 0; x + 9 <= W; x++) { let n = 0; for (let j = 0; j < 6; j++) for (let i = 0; i < 9; i++) n += on[(y + j) * W + x + i]; spot = Math.max(spot, n / 54); }
    worst = Math.max(worst, hit / (W * H), spot * LIMIT / SPOT);
  }
  return worst;
}
// one step calmer: slower, less tumbling, less contrast between neighbors
function soften(rec) {
  return { ...rec, speed: +(rec.speed * 0.88).toFixed(3), layers: rec.layers.map(l => ({ ...l, ...(l.turn && !rec.loop ? { turn: l.turn * 0.8 } : {}), ...(l.spin ? { spin: l.spin.map(v => (rec.loop && l.life && l.life[0] === rec.dur ? v : v * 0.6)) } : {}), ...(l.cj ? { cj: l.cj * 0.6 } : {}),
    ...(l.mat !== 'plastic' && (l.col || [0]).length > 2 ? { col: l.col.map(v => (v === 0 ? 1 : v)) } : {}) })) };
}
// last resort: fewer loose pieces, so fewer of them cross the same spot
const thin = rec => ({ ...rec, layers: rec.layers.map(l => (l.n >= 8 && !l.strands && l.order !== 'seq' && l.path !== 'grid' && l.path !== 'bolt' && l.sk !== 1 ? { ...l, n: Math.ceil(l.n * 0.65), size: (l.size || [1, 1]).map(v => v * 0.9) } : l)) });
function calm(rec) {
  if (rec.speed > TOP[rec.family]) rec = { ...rec, speed: TOP[rec.family] }; // the estimate is too kind to these kinds, so their speed has a ceiling, measured on drawn pictures
  let v = flicker(rec), steps = 0;
  while (v > LIMIT && steps < 18) { rec = steps < 3 || steps > 7 ? soften(rec) : thin(rec); v = flicker(rec); steps++; }
  return { ...rec, calmed: steps, flicker: +v.toFixed(3) };
}
module.exports = { calm, flicker, soften, LIMIT };

},
"./catalog.js": function (module, exports, require) {
// Entry point. make({ family, theme, seed, colors, settings, tempo, scale, amount }) -> finished recipe.
// colors: another theme's name or '#rrggbb', to dress an element in other colors.
// entry(i, tag, kind) -> the i-th effect of the endless catalog. Same number, same effect, every time.
'use strict';
const { rnd, DEF, normalize } = require('./core.js'), { THEMES, element, hex } = require('./elements.js'), { FAMILIES } = require('./families.js'), { calm } = require('./calm.js');
const IDS = Object.keys(FAMILIES), KINDS = [...new Set(THEMES.map(t => t[1]))];
const fits = (f, th) => !f.kinds || f.kinds.includes(th[1]);
const themesFor = id => THEMES.filter(t => fits(FAMILIES[id], t)).map(t => t[0]), kindOf = name => (THEMES.find(t => t[0] === name) || THEMES[0])[1];
const RANGE = { tempo: [0.5, 1.5], scale: [0.5, 2], amount: [0.6, 1.4] }; // speed, size and number of pieces; no family has a setting by these names
const hold = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

// colors made from one color: bright to deep for the glow, then three quiet ones for solid pieces
function ramp(color) {
  const [r, g, b] = hex(color.slice(1))[0], hi = Math.max(r, g, b), lo = Math.min(r, g, b), d = hi - lo, l0 = (hi + lo) / 2, s = d ? d / (1 - Math.abs(2 * l0 - 1)) : 0;
  const h = d ? ((hi === r ? (g - b) / d : hi === g ? (b - r) / d + 2 : (r - g) / d + 4) * 60 + 360) % 360 : 0;
  const hsl = (H, S, L) => [0, 8, 4].map(n => { const k = (n + H / 30) % 12; return +(L - S * Math.min(L, 1 - L) * Math.max(-1, Math.min(k - 3, 9 - k, 1))).toFixed(4); });
  return [hsl(h, s, 0.9), hsl(h, s, 0.73), hsl(h, s * 0.95, 0.56), hsl(h, s * 0.9, 0.37), hsl(h, s * 0.3, 0.6), hsl(h, s * 0.32, 0.47), hsl(h, s * 0.35, 0.72)];
}
const isColor = c => typeof c === 'string' && /^#[0-9a-f]{6}$/i.test(c), themeOf = n => THEMES.find(t => t[0] === n);
const paletteOf = o => (isColor(o.colors) ? ramp(o.colors) : hex((themeOf(o.colors) || themeOf(o.theme) || THEMES[0])[2]));

// Only what make() can use: a hand-written link or an old saved effect can hold anything.
function clean(o) {
  const family = FAMILIES[o && o.family] && IDS.includes(o.family) ? o.family : IDS[0], can = themesFor(family), theme = can.includes(o && o.theme) ? o.theme : can[0], r = { family, theme, seed: Math.abs(Math.floor(+(o && o.seed) || 1)) % 1e7 || 1 };
  if (o && o.colors !== theme && (isColor(o.colors) || themeOf(o.colors))) r.colors = isColor(o.colors) ? o.colors.toLowerCase() : o.colors;
  const st = {}; for (const [k, [, lo, hi, whole]] of Object.entries(FAMILIES[family].settings)) { const v = o && o.settings && o.settings[k]; if (typeof v === 'number' && isFinite(v)) st[k] = whole ? Math.round(hold(v, lo, hi)) : +hold(v, lo, hi).toFixed(3); }
  if (Object.keys(st).length) r.settings = st;
  for (const [k, [lo, hi]] of Object.entries(RANGE)) if (o && typeof o[k] === 'number' && isFinite(o[k])) r[k] = +hold(o[k], lo, hi).toFixed(2);
  return r;
}
// every setting comes from the seed unless it was set by hand
function settle(o, r) {
  if (!r) { let k = 0; r = () => rnd(o.seed, 733, 5, ++k); }
  const settings = {};
  for (const [key, [, lo, hi, whole]] of Object.entries(FAMILIES[o.family].settings)) { const v = lo + (hi - lo + (whole ? 1 : 0)) * r(); settings[key] = o.settings && o.settings[key] !== undefined ? o.settings[key] : whole ? Math.min(hi, Math.floor(v)) : +v.toFixed(3); }
  return { settings, tempo: o.tempo || +(0.92 + 0.16 * rnd(o.seed, 1, 2, 3)).toFixed(2), scale: o.scale || 1, amount: o.amount || 1 };
}
const nameOf = o => `${o.colors && !isColor(o.colors) ? o.colors : o.theme} ${FAMILIES[o.family].name.toLowerCase()}`;

function make(o) {
  const f = FAMILIES[o.family], seed = o.seed, th = themeOf(o.theme) || THEMES[0];
  let k = 0; const r = () => rnd(seed, 733, 5, ++k), { settings, tempo, scale, amount } = settle(o, r);
  const c = { r, rr: (a, b) => a + (b - a) * r(), ri: (a, b) => Math.floor(a + (b - a + 1) * r()), pick: a => a[Math.floor(r() * a.length)], maybe: p => r() < p, sgn: () => (r() < 0.5 ? 1 : -1), n: n => Math.max(1, Math.round(n * amount)) };
  const E = element(th); if (o.colors) E.pal = paletteOf(o);
  const b = f.build(settings, E, c), loop = !!b.loop;
  const layers = b.layers.filter(l => l && l.n > 0), end = Math.max(...layers.map(l => (l.t0 || 0) + (l.spread || 0) * (l.path === 'bolt' ? 1.6 : 1) + (l.life ? l.life[1] : 1)));
  const rec = { id: `${o.family}-${o.theme.toLowerCase().replace(/ /g, '')}-${seed}`, name: nameOf(o), family: o.family, theme: o.theme, tags: f.tags, seed, settings, dur: loop ? 4 : Math.ceil(end * 10 + 2) / 10, loop, speed: tempo, scale,
    pal: E.pal.concat(hex(f.extra || '15101f')), layers, cam: b.cam, fig: b.fig };
  return o.raw ? rec : calm(rec);
}

// Catalog order: every family once per round, shuffled, never the same element twice in a row.
const pools = {};
const pool = (tag, kind) => { const key = (tag || '') + '|' + (kind || ''); return (pools[key] = pools[key] || IDS.filter(id => (!tag || FAMILIES[id].tags.includes(tag)) && (!kind || !FAMILIES[id].kinds || FAMILIES[id].kinds.includes(kind)))); };
function entry(i, tag, kind) {
  const ids = pool(tag, kind), n = ids.length, round = Math.floor(i / n), salt = (tag ? 97 : 0) + (kind ? 13 * (KINDS.indexOf(kind) + 1) : 0);
  if (!n) return null;
  const order = q => ids.map((id, j) => [rnd(q, 41, j, salt), id]).sort((a, b) => a[0] - b[0]).map(x => x[1]), o = order(round);
  if (round && n > 2 && order(round - 1)[n - 1] === o[0]) o.push(o.shift());
  const family = o[i % n], t = themesFor(family).filter(x => !kind || kindOf(x) === kind);
  return { family, theme: t[Math.floor(rnd(i, 59, 7, salt) * t.length)], seed: 1000 + i + (tag ? 500000 : 0) + (kind ? 1000000 * (KINDS.indexOf(kind) + 1) : 0) };
}
module.exports = { make, clean, settle, entry, pool, nameOf, paletteOf, isColor, kindOf, FAMILIES, THEMES, IDS, KINDS, RANGE, themesFor, TAGS: [...new Set(IDS.flatMap(id => FAMILIES[id].tags))] };

},
"./code.js": function (module, exports, require) {
// The short code that makes exactly the same effect again, also the end of its link:
//   slash-frost-1042                          family, element, seed
//   slash-frost-1042~reach5.2~tempo1.2~cd94f8f   plus whatever was set by hand (c and a color, or c- and a palette)
'use strict';
const { clean, FAMILIES, THEMES, RANGE, isColor } = require('./catalog.js');
const slug = s => s.toLowerCase().replace(/ /g, ''), num = v => String(+v.toFixed(3));
function encode(o) {
  o = clean(o); let c = `${o.family}-${slug(o.theme)}-${o.seed}`;
  if (o.colors) c += isColor(o.colors) ? '~c' + o.colors.slice(1) : '~c-' + slug(o.colors);
  for (const [k, v] of Object.entries(o.settings || {})) c += `~${k}${num(v)}`;
  for (const k of Object.keys(RANGE)) if (o[k] !== undefined) c += `~${k}${num(o[k])}`;
  return c;
}
function decode(text) {
  const [head, ...rest] = String(text).trim().replace(/^.*#/, '').slice(0, 400).split('~'), m = /^([a-z]+)-([a-z]+)-(\d{1,7})$/.exec(head); // a whole link works too
  if (!m || !Object.prototype.hasOwnProperty.call(FAMILIES, m[1])) return null;
  const theme = THEMES.find(t => slug(t[0]) === m[2]); if (!theme) return null;
  const o = { family: m[1], theme: theme[0], seed: +m[3], settings: {} };
  for (const x of rest) {
    let q; if ((q = /^c([0-9a-f]{6})$/.exec(x))) o.colors = '#' + q[1];
    else if ((q = /^c-([a-z]+)$/.exec(x))) { const t = THEMES.find(t => slug(t[0]) === q[1]); if (t) o.colors = t[0]; }
    else if ((q = /^([a-z]+)(-?\d+(?:\.\d+)?)$/.exec(x))) { if (q[1] in RANGE) o[q[1]] = +q[2]; else o.settings[q[1]] = +q[2]; }
  }
  return clean(o);
}
module.exports = { encode, decode };

},
"./show.js": function (module, exports, require) {
// How a page plays a recipe: when it looks its best, and where a one-shot starts and ends so it never sits empty.
'use strict';
const { sample, normalize, length } = require('./core.js'), { figure } = require('./figure.js');
const smooth = u => u * u * (3 - 2 * u);
// -> { from, to, best } in played seconds
function plan(rec) {
  const n = normalize(rec), D = length(rec), N = 72, a = []; let top = 0;
  for (let i = 0; i < N; i++) { let v = 0; for (const p of sample(n, D * i / N)) if (p.on && p.p[1] > -p.s[1] / 2) v += Math.min(4, Math.pow(p.s[0] * p.s[1] * p.s[2], 2 / 3)) * (p.mat === 'neon' ? 1.6 : 1); a.push(v); top = Math.max(top, v); }
  const soft = a.map((v, i) => ((a[i - 1] || 0) + 2 * v + (a[i + 1] || 0)) / 4), k = soft.indexOf(Math.max(...soft)), at = i => D * i / N;
  if (rec.loop) return { from: 0, to: D, best: at(k) };
  const first = a.findIndex(v => v > top * 0.015), last = N - 1 - [...a].reverse().findIndex(v => v > top * 0.02);
  return { from: Math.max(0, at(first) - 0.45), to: Math.min(D, at(last + 1) + 0.12), best: at(k) };
}
// parts at a running clock. n: normalized recipe, p: its plan. The figure eases back into its first pose when a one-shot starts over
function play(n, p, clock, withFigure = true) {
  if (n.loop) return (withFigure ? figure(n, clock) : []).concat(sample(n, clock));
  const L = p.to - p.from, c = clock % L, t = p.from + c; let f = withFigure ? figure(n, t) : [];
  if (withFigure && clock >= L && c < 0.4) { const u = smooth(c / 0.4), g = figure(n, p.to); f = f.map((b, i) => { const a = g[i]; if (!a) return b; const s = a.q.reduce((m, v, j) => m + v * b.q[j], 0) < 0 ? -1 : 1, q = a.q.map((v, j) => v * s * (1 - u) + b.q[j] * u), l = Math.hypot(...q) || 1; return { ...b, p: a.p.map((v, j) => v + (b.p[j] - v) * u), q: q.map(v => v / l) }; }); }
  return f.concat(sample(n, t));
}
module.exports = { plan, play };

},
"./file.js": function (module, exports, require) {
// The Roblox model file (.rbxmx) as text. Used by the page and by tools/export.js.
// rbxmx(list, player): list of recipes, player: the text of roblox/EffectPlayer.lua. Refuses anything but standard parts.
'use strict';
const core = require('./core.js');
const lua = v => v === null || v === undefined ? 'nil' : typeof v === 'number' ? String(+v.toPrecision(12)) : typeof v === 'string' ? JSON.stringify(v) : typeof v === 'boolean' ? String(v)
  : Array.isArray(v) ? '{' + v.map(lua).join(', ') + '}' : '{ ' + Object.entries(v).filter(([, x]) => x !== null && x !== undefined).map(([k, x]) => `${k} = ${lua(x)}`).join(', ') + ' }';
const SHAPES = ['block', 'ball', 'cylinder', 'wedge', 'corner'], MATS = ['neon', 'plastic'];
const player = source => source.replace('--DEFAULTS--', 'local DEF = ' + lua(core.DEF));
// Only what plays: the preview figure, camera and page settings stay out.
function check(r) { for (const l of r.layers) { const s = l.shape || 'block', m = l.mat || 'neon'; if (!SHAPES.includes(s) || !MATS.includes(m)) throw new Error(`${r.id}: ${s}/${m} is not a standard part`); } return r; }
const recipe = r => `-- ${check(r).name}. ${core.length(r).toFixed(1)} seconds${r.loop ? ', loops' : ''}. Standard parts only.\n-- Made with the effects maker on grugdigital.com${r.code ? `. Its code there: ${r.code}` : ''}\nreturn {\n\tname = ${lua(r.name)}, seed = ${r.seed}, dur = ${r.dur}, speed = ${r.speed || 1}, scale = ${r.scale || 1}, loop = ${!!r.loop},\n\tpal = ${lua(r.pal)},\n\tlayers = {\n${r.layers.map(l => '\t\t' + lua(l) + ',').join('\n')}\n\t},\n}\n`;
const demo = r => `-- Plays the effect in front of the part named Origin. Move or turn Origin and the effect goes with it.
-- To play it when something happens in your game, turn this script off and do the same three steps in a client script of yours.
local model = script.Parent
local EffectPlayer = require(model:WaitForChild("EffectPlayer"))
local recipe = require(model:WaitForChild("Recipe"))
local origin = model:WaitForChild("Origin")
origin.Transparency = 1
${r.loop ? 'EffectPlayer.play(recipe, origin)' : `while origin.Parent do
	EffectPlayer.play(recipe, origin)
	task.wait(recipe.dur / recipe.speed + 0.5)
end`}
`;
const esc = s => s.replace(/[^\x20-\x7e]/g, '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const cd = s => '<![CDATA[' + s.replace(/]]>/g, ']]]]><![CDATA[>') + ']]>';
function rbxmx(list, source) {
  if (!Array.isArray(list)) list = [list];
  let id = 0; const ref = () => 'FX' + String(++id).padStart(8, '0'), code = player(source);
  const script = (cls, name, src, extra = '') => `<Item class="${cls}" referent="${ref()}"><Properties><string name="Name">${name}</string><ProtectedString name="Source">${cd(src)}</ProtectedString>${extra}</Properties></Item>`;
  // several stand in rows of four, 30 studs apart, so none plays inside another
  const model = (r, i) => `<Item class="Model" referent="${ref()}"><Properties><string name="Name">${esc(r.name)}</string></Properties>
<Item class="Part" referent="${ref()}"><Properties><string name="Name">Origin</string><bool name="Anchored">true</bool><bool name="CanCollide">false</bool><bool name="CanTouch">false</bool><bool name="CanQuery">false</bool><bool name="CastShadow">false</bool><CoordinateFrame name="CFrame"><X>${i % 4 * 30}</X><Y>0</Y><Z>${Math.floor(i / 4) * 30}</Z><R00>1</R00><R01>0</R01><R02>0</R02><R10>0</R10><R11>1</R11><R12>0</R12><R20>0</R20><R21>0</R21><R22>1</R22></CoordinateFrame><Color3uint8 name="Color3uint8">${(0xFF000000 + r.pal[1].reduce((a, v) => a * 256 + Math.round(v * 255), 0))}</Color3uint8><token name="Material">288</token><token name="shape">1</token><Vector3 name="size"><X>2</X><Y>0.2</Y><Z>2</Z></Vector3></Properties></Item>
${script('ModuleScript', 'EffectPlayer', code)}
${script('ModuleScript', 'Recipe', recipe(r))}
${script('Script', 'Play', demo(r), '<token name="RunContext">2</token>')}
</Item>`;
  const items = list.map(model).join('\n');
  return `<roblox version="4">\n<Meta name="ExplicitAutoJoints">true</Meta>\n${list.length > 1 ? `<Item class="Folder" referent="${ref()}"><Properties><string name="Name">My effects</string></Properties>\n${items}\n</Item>` : items}\n</roblox>\n`;
}
// what every script in a file must keep to: nothing from the web, nothing from outside the model
function safe(xml) {
  const bad = [], src = [...xml.matchAll(/<!\[CDATA\[([\s\S]*?)\]\]><\/ProtectedString>/g)].map(m => m[1]);
  for (const s of src) {
    const code = s.replace(/--[^\n]*/g, '');
    for (const w of ['HttpService', 'GetAsync', 'PostAsync', 'RequestAsync', 'http', 'loadstring', 'getfenv', 'setfenv', 'InsertService', 'LoadAsset', 'MarketplaceService', 'TeleportService', 'DataStore', 'rbxasset', 'RemoteEvent', 'FireServer']) if (code.includes(w)) bad.push('uses ' + w);
    for (const m of code.matchAll(/require\s*\(([^\n]*)\)/g)) if (!/^model:WaitForChild\("(EffectPlayer|Recipe)"\)$/.test(m[1])) bad.push('require of ' + m[1]);
    for (const m of code.matchAll(/GetService\(([^)]*)\)/g)) if (m[1] !== '"RunService"') bad.push('service ' + m[1]);
  }
  return { scripts: src.length, bad };
}
// a zip without compression: [[name, text or bytes]] -> bytes
const TABLE = Uint32Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1; return n >>> 0; });
function zip(files) {
  const enc = new TextEncoder(), head = [], tail = []; let at = 0;
  const num = L => { const o = []; for (const [v, n] of L) for (let i = 0; i < n; i++) o.push(Math.floor(v / 2 ** (8 * i)) & 255); return Uint8Array.from(o); };
  for (const [name, data] of files) {
    const d = typeof data === 'string' ? enc.encode(data) : data, n = enc.encode(name); let c = -1; for (let i = 0; i < d.length; i++) c = TABLE[(c ^ d[i]) & 255] ^ (c >>> 8);
    const same = [[20, 2], [2048, 2], [0, 2], [0, 2], [23585, 2], [~c >>> 0, 4], [d.length, 4], [d.length, 4], [n.length, 2], [0, 2]];
    head.push(num([[0x04034b50, 4], ...same]), n, d); tail.push(num([[0x02014b50, 4], [20, 2], ...same, [0, 2], [0, 2], [0, 2], [0, 4], [at, 4]]), n); at += 30 + n.length + d.length;
  }
  const size = tail.reduce((s, b) => s + b.length, 0), all = [...head, ...tail, num([[0x06054b50, 4], [0, 2], [0, 2], [files.length, 2], [files.length, 2], [size, 4], [at, 4], [0, 2]])], out = new Uint8Array(at + size + 22);
  let p = 0; for (const b of all) { out.set(b, p); p += b.length; } return out;
}
module.exports = { player, recipe, rbxmx, safe, zip };

},
"./gen.js": function (module, exports, require) {
module.exports = Object.assign({}, require('./core.js'), require('./figure.js'), require('./calm.js'), require('./catalog.js'), require('./code.js'), require('./show.js'), require('./file.js'));
},
"./work.js": function (module, exports, require) {
// Builds recipes away from the page, so scrolling stays smooth. If a page may not start workers, the same runs in the page.
'use strict';
const { make, plan } = require('./gen.js');
const run = o => { const rec = make(o); return { rec, plan: plan(rec) }; };
if (typeof document === 'undefined' && typeof importScripts === 'function') self.onmessage = e => { let d; try { d = run(e.data.o); } catch (x) { d = { err: String(x) }; } self.postMessage({ n: e.data.n, d }); };

function crew(source) {
  const all = [], queue = []; let broken = false, n = 0;
  const most = Math.max(1, Math.min(3, (navigator.hardwareConcurrency || 2) - 1));
  const hire = () => { const w = new Worker(source()), h = { w, job: null }; w.onmessage = e => { const j = h.job; h.job = null; if (j) e.data.d.err ? j.no(new Error(e.data.d.err)) : j.ok(e.data.d); pump(); }; w.onerror = e => { if (e.preventDefault) e.preventDefault(); broken = true; const j = h.job; h.job = null; if (j) queue.unshift(j); pump(); }; all.push(h); return h; };
  function pump() {
    while (queue.length) {
      if (broken) { const j = queue.shift(); setTimeout(() => { try { j.ok(run(j.o)); } catch (e) { j.no(e); } }); continue; }
      let h = all.find(x => !x.job); if (!h) { if (all.length >= most) return; try { h = hire(); } catch (e) { broken = true; continue; } }
      h.job = queue.shift(); h.w.postMessage({ n: ++n, o: h.job.o });
    }
  }
  return {
    ask(o, first) { return new Promise((ok, no) => { queue[first ? 'unshift' : 'push']({ o, ok, no }); pump(); }); },
    drop(o) { const i = queue.findIndex(j => j.o === o); if (i >= 0) queue.splice(i, 1)[0].no(new Error('gone')); },
    get idle() { return !queue.length && all.every(h => !h.job); }, get broken() { return broken; },
  };
}
module.exports = { crew, run };

},
"./view.js": function (module, exports, require) {
// Draws effects with WebGL 1: parts as instanced shapes, ground, flat shadows and a soft glow for Neon.
// One graphics context serves every preview: draw() paints a picture that the page copies into its own canvas.
'use strict';
const FOV = 38, SHAPE = ['block', 'ball', 'cylinder', 'wedge', 'corner'], STRIDE = 14;
const LOOK = { night: { top: [0.102, 0.125, 0.212], hor: [0.227, 0.271, 0.384], base: [0.256, 0.283, 0.339], sky: [0.627, 0.637, 0.674], gnd: [0.265, 0.256, 0.281], sun: [0.764, 0.731, 0.689], glow: 1 }, day: { top: [0.498, 0.698, 0.902], hor: [0.812, 0.886, 0.949], base: [0.545, 0.565, 0.588], sky: [0.557, 0.584, 0.637], gnd: [0.352, 0.345, 0.335], sun: [0.828, 0.788, 0.717], glow: 0.6 } };
const SUN = [-14, 34, 24].map(v => v / Math.hypot(14, 34, 24));

function shapes() { // [x,y,z, nx,ny,nz] a corner
  const out = {}, face = (o, ...p) => { const [a, b, c] = p, u = b.map((v, i) => v - a[i]), w = c.map((v, i) => v - a[i]), n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]], l = Math.hypot(...n), m = p.reduce((s, v) => s.map((x, i) => x + v[i] / p.length), [0, 0, 0]), k = n.reduce((s, v, i) => s + v * (m[i] - o.mid[i]), 0) < 0 ? -1 / l : 1 / l; for (let i = 1; i + 1 < p.length; i++) for (const v of [p[0], p[i], p[i + 1]]) o.v.push(...v, ...n.map(x => x * k)); };
  const solid = (mid, V, F) => { const o = { v: [], mid }; F.forEach(f => face(o, ...f.map(i => V[i]))); return o.v; }, h = 0.5;
  const box = [[-h, -h, -h], [h, -h, -h], [h, -h, h], [-h, -h, h], [-h, h, -h], [h, h, -h], [h, h, h], [-h, h, h]];
  out.block = solid([0, 0, 0], box, [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [3, 2, 6, 7], [0, 3, 7, 4], [1, 2, 6, 5]]);
  out.wedge = solid([0, -0.17, 0.17], box, [[0, 1, 2, 3], [3, 2, 6, 7], [0, 1, 6, 7], [0, 3, 7], [1, 2, 6]]); // tall at the back
  out.corner = solid([0.2, -0.25, -0.2], box, [[0, 1, 2, 3], [0, 1, 5], [1, 2, 5], [2, 3, 5], [3, 0, 5]]);
  const cyl = [], ball = [], N = 16, ring = (i, x) => { const a = i / N * Math.PI * 2; return [x, h * Math.cos(a), h * Math.sin(a)]; };
  for (let i = 0; i < N; i++) { const a = ring(i, -h), b = ring(i + 1, -h), c = ring(i + 1, h), d = ring(i, h), na = [0, a[1] * 2, a[2] * 2], nb = [0, b[1] * 2, b[2] * 2]; cyl.push(...a, ...na, ...b, ...nb, ...c, ...nb, ...a, ...na, ...c, ...nb, ...d, ...na, -h, 0, 0, -1, 0, 0, ...b, -1, 0, 0, ...a, -1, 0, 0, h, 0, 0, 1, 0, 0, ...d, 1, 0, 0, ...c, 1, 0, 0); }
  const at = (i, j) => { const a = i / N * Math.PI * 2, b = j / 10 * Math.PI; return [Math.sin(b) * Math.cos(a), Math.cos(b), Math.sin(b) * Math.sin(a)]; };
  for (let i = 0; i < N; i++) for (let j = 0; j < 10; j++) for (const [x, y] of [[0, 0], [1, 0], [1, 1], [0, 0], [1, 1], [0, 1]]) { const p = at(i + x, j + y); ball.push(...p.map(v => v * h), ...p); }
  out.cylinder = cyl; out.ball = ball; return out;
}
// camera for a recipe: turned by yaw and tilt (degrees), near < 1 comes closer
function camera(rec, W, H, o) {
  const c = rec.cam || {}, a = W / H, S = Math.max(1, rec.scale || 1), sc = 1 + (S - 1) * 0.85, R = (c.r || 12) * 1.75 * sc * Math.max(1, Math.pow(1.6 / a, 0.9)) * (o.near || 1), el = Math.max(-2, Math.min(86, (c.el === undefined ? 15 : c.el) + (o.tilt || 0))) * Math.PI / 180, az = ((c.az || 0) + (o.yaw || 0)) * Math.PI / 180;
  const at = [(c.x || 0) * sc, (c.y === undefined ? 4 : c.y) * sc, (c.z || 0) * sc], back = [Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)], eye = at.map((v, i) => v + back[i] * R); if (eye[1] < 0.4) eye[1] = 0.4;
  const z = eye.map((v, i) => v - at[i]), l = Math.hypot(...z); z.forEach((v, i) => { z[i] = v / l; }); const x = [z[2], 0, -z[0]], m = Math.hypot(...x) || 1; x[0] /= m; x[2] /= m; const y = [z[1] * x[2] - z[2] * x[1], z[2] * x[0] - z[0] * x[2], z[0] * x[1] - z[1] * x[0]];
  return { eye, x, y, z, f: 1 / Math.tan(FOV * Math.PI / 360), a };
}
const project = c => { const n = 0.5, r = 900, d = v => -(v[0] * c.eye[0] + v[1] * c.eye[1] + v[2] * c.eye[2]), A = -(r + n) / (r - n), B = -2 * r * n / (r - n), p = (v, k) => v.map(q => q * k), X = p(c.x, c.f / c.a), Y = p(c.y, c.f), Z = c.z; return new Float32Array([X[0], Y[0], Z[0] * A, -Z[0], X[1], Y[1], Z[1] * A, -Z[1], X[2], Y[2], Z[2] * A, -Z[2], d(X), d(Y), d(Z) * A + B, -d(Z)]); };

const INST = `attribute vec3 v,n,ip,is;attribute vec4 iq,ic;uniform mat4 M;varying vec3 col;varying float mat;
vec3 rot(vec4 q,vec3 p){return p+2.*cross(q.xyz,cross(q.xyz,p)+q.w*p);}`;
const SRC = {
  part: [INST + `uniform vec3 sky,gnd,sun,L;void main(){vec3 w=ip+rot(iq,v*is);vec3 N=normalize(rot(iq,n/max(is,vec3(.001))));mat=ic.a;
vec3 lit=ic.rgb*(mix(gnd,sky,.5+.5*N.y)+sun*max(dot(N,L),0.));col=mix(min(lit,vec3(1.)),ic.rgb+(1.-ic.rgb)*.06,mat);gl_Position=M*vec4(w,1.);}`,
    'varying vec3 col;varying float mat;void main(){gl_FragColor=vec4(col,mat);}'],
  shade: [INST + `uniform vec3 L;void main(){vec3 w=ip+rot(iq,v*is);w.xz-=L.xz/L.y*max(w.y,0.);w.y=.02;col=vec3(.62);mat=1.;gl_Position=ic.a>.5?vec4(2.,2.,2.,1.):M*vec4(w,1.);}`,
    'varying vec3 col;varying float mat;void main(){gl_FragColor=vec4(col,mat);}'],
  sky: ['attribute vec2 v;varying vec2 u;void main(){u=v;gl_Position=vec4(v,.9999,1.);}',
    `varying vec2 u;uniform vec3 X,Y,Z,top,hor;void main(){vec3 d=normalize(X*u.x+Y*u.y-Z);gl_FragColor=vec4(mix(hor,top,smoothstep(-.02,.45,d.y)),0.);}`],
  ground: ['attribute vec2 v;uniform mat4 M;varying vec2 g;void main(){g=v*220.;gl_Position=M*vec4(g.x,0.,g.y,1.);}',
    `varying vec2 g;uniform vec3 base,hor,eye;uniform float px;float line(float s,float w,float d){vec2 q=abs(fract(g/s-.5)-.5)*s;vec2 m=1.-smoothstep(vec2(w),vec2(w+d),q);return max(m.x,m.y)*min(1.,(w+.35*s)/(w+d));}
void main(){float r=distance(vec3(g.x,0.,g.y),eye),d=r*r*px/max(eye.y,2.);vec3 c=base*(1.-line(4.,.03,d)*.16-line(1.,.01,d)*.05*smoothstep(.5,.1,d));gl_FragColor=vec4(mix(c,hor,smoothstep(26.,120.,length(g))),0.);}`],
  half: ['attribute vec2 v;varying vec2 u;void main(){u=v*.5+.5;gl_Position=vec4(v,0.,1.);}',
    `varying vec2 u;uniform sampler2D t;uniform vec2 d;uniform float k;vec3 g(vec2 o){vec4 c=texture2D(t,u+d*o);return c.rgb*mix(1.,c.a,k);}void main(){gl_FragColor=vec4((g(vec2(-1.,-1.))+g(vec2(1.,-1.))+g(vec2(-1.,1.))+g(vec2(1.,1.)))*.25,1.);}`],
  blur: ['', `varying vec2 u;uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,u).rgb*.1964;c+=(texture2D(t,u+d*1.411).rgb+texture2D(t,u-d*1.411).rgb)*.2969;c+=(texture2D(t,u+d*3.294).rgb+texture2D(t,u-d*3.294).rgb)*.0945;c+=(texture2D(t,u+d*5.176).rgb+texture2D(t,u-d*5.176).rgb)*.0104;gl_FragColor=vec4(c,1.);}`],
  last: ['', `varying vec2 u;uniform sampler2D t,a,b;uniform float k;void main(){vec3 s=texture2D(t,u).rgb;vec3 g=(texture2D(a,u).rgb*.42+texture2D(b,u).rgb*.52)*k;gl_FragColor=vec4(1.-(1.-s)*(1.-min(g,vec3(1.))),1.);}`],
};
SRC.blur[0] = SRC.last[0] = SRC.half[0];

class View {
  constructor(canvas) { this.canvas = canvas; canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); this.lost = true; }); canvas.addEventListener('webglcontextrestored', () => { this.lost = false; this.begin(); if (this.onback) this.onback(); }); this.begin(); }
  begin() {
    const gl = this.gl = this.canvas.getContext('webgl', { alpha: false, antialias: false, depth: false, preserveDrawingBuffer: false }); if (!gl) throw new Error('no 3D here');
    const ext = this.ext = gl.getExtension('ANGLE_instanced_arrays'); if (!ext) throw new Error('no instancing here');
    this.sets = new Map(); this.P = {};
    for (const [k, [v, f]] of Object.entries(SRC)) { const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const h = gl.createShader(t); gl.shaderSource(h, 'precision highp float;' + s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(k + ': ' + gl.getShaderInfoLog(h)); gl.attachShader(p, h); } gl.linkProgram(p); this.P[k] = { p, u: new Proxy({}, { get: (o, n) => (n in o ? o[n] : (o[n] = gl.getUniformLocation(p, n))) }), a: n => gl.getAttribLocation(p, n) }; }
    const S = shapes(); this.G = SHAPE.map(n => { const b = gl.createBuffer(), i = gl.createBuffer(), d = new Float32Array(S[n]); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW); return { b, i, n: d.length / 6, d: new Float32Array(64 * STRIDE), c: 0 }; });
    this.quad = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, this.quad); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  }
  // pictures to draw into, kept for the few sizes a page uses
  set(W, H) {
    const key = W + 'x' + H, was = this.sets.get(key); if (was) { this.sets.delete(key); this.sets.set(key, was); return was; }
    const gl = this.gl, made = [], tex = (w, h, deep) => { const t = gl.createTexture(), f = gl.createFramebuffer(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); let r = null; if (deep) { r = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, r); gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_STENCIL, w, h); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_STENCIL_ATTACHMENT, gl.RENDERBUFFER, r); } const o = { t, f, r, w, h }; made.push(o); return o; };
    const k = W * H < 900000 ? 2 : W * H < 2000000 ? 1.5 : 1, s = { full: tex(Math.round(W * k), Math.round(H * k), true), down: [], made }; let w = s.full.w, h = s.full.h;
    while (h > 130) { w = Math.max(1, Math.ceil(w / 2)); h = Math.max(1, Math.ceil(h / 2)); s.down.push(tex(w, h)); } if (!s.down.length) s.down.push(tex(w, h));
    s.a = s.down[s.down.length - 1]; s.a2 = tex(w, h); s.b = tex(Math.ceil(w / 2), Math.ceil(h / 2)); s.b2 = tex(Math.ceil(w / 2), Math.ceil(h / 2));
    this.sets.set(key, s); if (this.sets.size > 5) { const [old, o] = this.sets.entries().next().value; this.sets.delete(old); for (const m of o.made) { gl.deleteTexture(m.t); gl.deleteFramebuffer(m.f); if (m.r) gl.deleteRenderbuffer(m.r); } } return s;
  }
  fill(prog, into, set) { const gl = this.gl, P = this.P[prog]; gl.bindFramebuffer(gl.FRAMEBUFFER, into ? into.f : null); gl.viewport(0, 0, into ? into.w : this.W, into ? into.h : this.H); gl.useProgram(P.p); set(P.u); this.flat(P); }
  flat(P) { const gl = this.gl, a = P.a('v'); this.only([a]); gl.bindBuffer(gl.ARRAY_BUFFER, this.quad); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0); this.ext.vertexAttribDivisorANGLE(a, 0); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
  only(list) { const gl = this.gl; for (let i = 0; i < 8; i++) list.includes(i) ? gl.enableVertexAttribArray(i) : gl.disableVertexAttribArray(i); }
  parts(prog, g) { // one shape, all its pieces
    const gl = this.gl, P = this.P[prog], at = ['v', 'n', 'ip', 'iq', 'is', 'ic'].map(P.a), size = [3, 3, 3, 4, 3, 4], off = [0, 12, 0, 12, 28, 40]; this.only(at);
    at.forEach((a, i) => { if (a < 0) return; const inst = i > 1; gl.bindBuffer(gl.ARRAY_BUFFER, inst ? g.i : g.b); gl.vertexAttribPointer(a, size[i], gl.FLOAT, false, inst ? STRIDE * 4 : 24, off[i]); this.ext.vertexAttribDivisorANGLE(a, inst ? 1 : 0); });
    this.ext.drawArraysInstancedANGLE(gl.TRIANGLES, 0, g.n, g.c);
  }
  // list: parts from show.js. Leaves a W by H picture in the lower left of the canvas; copy it in the same turn
  draw(rec, list, W, H, o = {}) {
    const gl = this.gl; if (this.lost || gl.isContextLost()) return false; if (this.canvas.width < W || this.canvas.height < H) { this.canvas.width = Math.max(W, this.canvas.width); this.canvas.height = Math.max(H, this.canvas.height); } this.W = W; this.H = H;
    const s = this.set(W, H), C = camera(rec, W, H, o), M = project(C), K = LOOK[o.day ? 'day' : 'night']; for (const g of this.G) g.c = 0;
    for (const p of list) { if (!p.on) continue; const g = this.G[SHAPE.indexOf(p.shape)]; if ((g.c + 1) * STRIDE > g.d.length) { const d = new Float32Array(g.d.length * 2); d.set(g.d); g.d = d; } const d = g.d, i = g.c++ * STRIDE; d[i] = p.p[0]; d[i + 1] = p.p[1]; d[i + 2] = p.p[2]; d[i + 3] = p.q[0]; d[i + 4] = p.q[1]; d[i + 5] = p.q[2]; d[i + 6] = p.q[3]; d[i + 7] = p.s[0]; d[i + 8] = p.s[1]; d[i + 9] = p.s[2]; d[i + 10] = p.c[0]; d[i + 11] = p.c[1]; d[i + 12] = p.c[2]; d[i + 13] = p.mat === 'neon' ? 1 : 0; }
    for (const g of this.G) if (g.c) { gl.bindBuffer(gl.ARRAY_BUFFER, g.i); gl.bufferData(gl.ARRAY_BUFFER, g.d.subarray(0, g.c * STRIDE), gl.DYNAMIC_DRAW); }
    gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST); gl.disable(gl.STENCIL_TEST); gl.disable(gl.CULL_FACE); gl.activeTexture(gl.TEXTURE0);
    gl.bindFramebuffer(gl.FRAMEBUFFER, s.full.f); gl.viewport(0, 0, s.full.w, s.full.h); gl.depthMask(true); gl.clearColor(0, 0, 0, 0); gl.clearDepth(1); gl.clearStencil(0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT | gl.STENCIL_BUFFER_BIT);
    this.fill('sky', s.full, u => { const k = 1 / C.f; gl.uniform3fv(u.X, C.x.map(v => v * k * C.a)); gl.uniform3fv(u.Y, C.y.map(v => v * k)); gl.uniform3fv(u.Z, C.z); gl.uniform3fv(u.top, K.top); gl.uniform3fv(u.hor, K.hor); });
    gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL);
    this.fill('ground', s.full, u => { gl.uniformMatrix4fv(u.M, false, M); gl.uniform3fv(u.base, K.base.map(v => v * (o.day ? 1 : 0.92))); gl.uniform3fv(u.hor, K.hor); gl.uniform3fv(u.eye, C.eye); gl.uniform1f(u.px, 1.3 / (C.f * s.full.h)); });
    // shadows: solid parts flattened onto the ground, each spot darkened once
    let P = this.P.shade; gl.useProgram(P.p); gl.uniformMatrix4fv(P.u.M, false, M); gl.uniform3fv(P.u.L, SUN); gl.enable(gl.BLEND); gl.blendFunc(gl.ZERO, gl.SRC_COLOR); gl.depthMask(false); gl.enable(gl.STENCIL_TEST); gl.stencilFunc(gl.EQUAL, 0, 255); gl.stencilOp(gl.KEEP, gl.KEEP, gl.INCR); for (const g of this.G) if (g.c) this.parts('shade', g);
    gl.disable(gl.STENCIL_TEST); gl.disable(gl.BLEND); gl.depthMask(true);
    P = this.P.part; gl.useProgram(P.p); gl.uniformMatrix4fv(P.u.M, false, M); gl.uniform3fv(P.u.sky, K.sky); gl.uniform3fv(P.u.gnd, K.gnd); gl.uniform3fv(P.u.sun, K.sun); gl.uniform3fv(P.u.L, SUN); for (const g of this.G) if (g.c) this.parts('part', g);
    gl.disable(gl.DEPTH_TEST);
    // the glow: what is Neon, made small step by step, blurred twice, laid over
    const pass = (prog, from, into, d, k) => this.fill(prog, into, u => { gl.bindTexture(gl.TEXTURE_2D, from.t); gl.uniform1i(u.t, 0); gl.uniform2f(u.d, d[0] / from.w, d[1] / from.h); if (prog === 'half') gl.uniform1f(u.k, k); });
    let from = s.full; s.down.forEach((t, i) => { pass('half', from, t, [0.5, 0.5], i ? 0 : 1); from = t; });
    pass('half', s.a, s.b, [0.5, 0.5], 0); pass('blur', s.b, s.b2, [1, 0]); pass('blur', s.b2, s.b, [0, 1]); pass('blur', s.b, s.b2, [1.6, 0]); pass('blur', s.b2, s.b, [0, 1.6]); pass('blur', s.a, s.a2, [1, 0]); pass('blur', s.a2, s.a, [0, 1]);
    this.fill('last', null, u => { [[u.t, s.full], [u.a, s.a], [u.b, s.b]].forEach(([l, t], i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t.t); gl.uniform1i(l, i); }); gl.uniform1f(u.k, K.glow); }); gl.activeTexture(gl.TEXTURE0);
    return true;
  }
  // the same, copied into a canvas of the page
  paint(ctx, rec, list, o) { const c = ctx.canvas, W = c.width, H = c.height; if (!this.draw(rec, list, W, H, o)) return false; ctx.drawImage(this.canvas, 0, this.canvas.height - H, W, H, 0, 0, W, H); return true; }
}

// For a device without 3D: the same picture from flat shapes, no glow
const CORNERS = [[-1, -1, -1], [1, -1, -1], [1, -1, 1], [-1, -1, 1], [-1, 1, -1], [1, 1, -1], [1, 1, 1], [-1, 1, 1]].map(v => v.map(x => x / 2)), SIDES = [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [3, 2, 6, 7], [0, 3, 7, 4], [1, 2, 6, 5]], OUT = [[0, -1, 0], [0, 1, 0], [0, 0, -1], [0, 0, 1], [-1, 0, 0], [1, 0, 0]];
class Flat {
  paint(ctx, rec, list, o = {}) {
    const W = ctx.canvas.width, H = ctx.canvas.height, C = camera(rec, W, H, o), K = LOOK[o.day ? 'day' : 'night'], css = c => `rgb(${c.map(v => Math.round(Math.min(1, v) * 255))})`, dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], rot = (q, p) => { const x = 2 * (q[1] * p[2] - q[2] * p[1]), y = 2 * (q[2] * p[0] - q[0] * p[2]), z = 2 * (q[0] * p[1] - q[1] * p[0]); return [p[0] + q[3] * x + q[1] * z - q[2] * y, p[1] + q[3] * y + q[2] * x - q[0] * z, p[2] + q[3] * z + q[0] * y - q[1] * x]; };
    const put = w => { const d = w.map((v, i) => v - C.eye[i]), z = -dot(d, C.z); return [W / 2 + dot(d, C.x) * C.f / z * H / 2, H / 2 - dot(d, C.y) * C.f / z * H / 2, z]; }, far = put([C.eye[0] - C.z[0] * 400, 0, C.eye[2] - C.z[2] * 400])[1];
    ctx.fillStyle = css(K.hor); ctx.fillRect(0, 0, W, H); ctx.fillStyle = css(K.base); ctx.fillRect(0, Math.max(0, far), W, H); const F = [];
    for (const p of list) if (p.on) { const w = CORNERS.map(c => { const v = rot(p.q, c.map((x, i) => x * p.s[i])); return v.map((x, i) => x + p.p[i]); }), q = w.map(put); if (q.some(v => v[2] < 0.5) || p.p[1] + Math.max(...p.s) / 2 < 0) continue; SIDES.forEach((s, i) => { const n = rot(p.q, OUT[i]); if (dot(n, C.eye.map((e, k) => e - w[s[0]][k])) <= 0) return; F.push([q[s[0]][2] + q[s[2]][2], s.map(k => q[k]), p.mat === 'neon' ? p.c : p.c.map((v, k) => v * ((K.sky[k] + K.gnd[k]) / 2 + n[1] * (K.sky[k] - K.gnd[k]) / 2 + K.sun[k] * Math.max(0, dot(n, SUN))))]); }); }
    F.sort((a, b) => b[0] - a[0]); for (const [, q, c] of F) { ctx.fillStyle = css(c); ctx.beginPath(); q.forEach((v, i) => (i ? ctx.lineTo(v[0], v[1]) : ctx.moveTo(v[0], v[1]))); ctx.fill(); } return true;
  }
}
module.exports = { View, Flat, camera, LOOK };

},
"./license.js": function (module, exports, require) {
// What is free, and the commercial license for the rest. Playing, changing and picking is open to everybody; only the download asks.
'use strict';
const { encode, decode } = require('./gen.js');
// THE ONE PLACE that says which designs are free (the owner's call: ten, the rest needs the license). Codes as in the link of an effect.
// A design that was changed by hand is another design. STAND-INS until the ten are picked.
const FREE = ['slash-frost-1042', 'cross-ember-31', 'portal-hex-5', 'dome-lagoon-3', 'levelup-dawn-3', 'slam-magma-6', 'aura-hex-4', 'spawn-moon-4', 'collect-dawn-3', 'waterfall-tide-3'];
const own = new Set(FREE), isFree = o => own.has(encode(o)), freeOnes = () => FREE.map(decode).filter(Boolean);

// The same $15 license, codes and saved box as Pack Shack and the asset studio. codes.js and license-table.js are shared: never change them here
const SHOP = 'https://polysw.itch.io/pack-shack-license', PRICE = 15, BASE = '/static/pack-shack/', BOX = 'grug.packshack.license.v1', KEEP = 30 * 24;
let opened = 0, table = null, loading = null; // opened: the hour of the code in use
const asks = !!window.FX_SITE; // a copy of the page away from the site has no codes to check, so nothing is locked there
const add = f => new Promise((ok, no) => { const s = document.createElement('script'); s.src = BASE + f; s.onload = ok; s.onerror = () => { s.remove(); no(new Error(f)); }; document.head.append(s); });
const load = () => loading || (loading = Promise.all([add('codes.js'), add('license-table.js')]).then(() => { table = atob(window.LICENSE.table); }).catch(e => { loading = null; throw e; }));
function read() { opened = 0; try { const k = JSON.parse(localStorage.getItem(BOX)), now = window.PackCodes.hour(Date.now()); if (k && k.hour <= now + 1 && now - k.hour < KEEP && window.PackCodes.match(k.code, table, window.LICENSE.first, k.hour)) opened = k.hour; } catch (e) { /* nothing kept */ } return opened; }
const kept = () => { try { return !!localStorage.getItem(BOX); } catch (e) { return false; } }, ready = asks && kept() ? load().then(read, () => 0) : Promise.resolve(0);
const until = () => new Date((opened + KEEP) * 3600000).toLocaleDateString('en-US', { month: 'long', day: 'numeric' });
const locked = list => asks && !opened && list.some(o => !isFree(o));

// The card. go: what to do once the code is in
function card({ el, icon, btn }, go, changed) {
  const box = el('dialog', { class: 'fx-lic g-card', 'aria-label': 'Commercial license' }), shut = () => box.close(), line = (ic, b, t) => el('p', { class: 'fx-lic-line' }, icon(ic), el('span', {}, el('b', {}, b), ' ' + t));
  const draw = wrong => {
    const top = el('div', { class: 'fx-lic-top' }, el('h2', { class: 'g-h3' }, 'Commercial license'), el('b', { class: 'g-num' }, opened ? 'Yours' : '$' + PRICE), btn('fx-ic', shut, { title: 'Close', 'aria-label': 'Close' }, icon('cross')));
    if (opened) return box.replaceChildren(top, btn('g-btn g-btn--ink g-btn--lg', () => { shut(); go(); }, { autofocus: true }, icon('arrow_down_to_bracket'), 'Download'), line('unlock', `Unlocked here until ${until()}.`, 'Your license never runs out. Paste a fresh code after that.'));
    const input = el('input', { class: 'g-input', 'aria-label': 'Your code', placeholder: 'GRUG-XXXX-XXXX-XXXX', autocomplete: 'off', autocapitalize: 'characters', spellcheck: 'false', ...(wrong ? { 'aria-invalid': 'true', value: wrong[0] } : {}) });
    const form = el('form', { class: 'fx-lic-key', novalidate: true, onsubmit: async e => { e.preventDefault(); const typed = input.value; try { await load(); } catch (x) { return draw([typed, "The code couldn't be checked. Look at your connection and try again."]); } opened = window.PackCodes.find(typed, table, window.LICENSE.first, Date.now()); if (!opened) return draw([typed, "That code doesn't work. Copy a fresh one from your key file."]); try { localStorage.setItem(BOX, JSON.stringify({ code: window.PackCodes.clean(typed), hour: opened })); } catch (x) { /* private window: open until the page closes */ } changed(); draw(); } }, input, el('button', { type: 'submit', class: 'g-btn g-btn--ink' }, 'Unlock'));
    box.replaceChildren(top, line('checkmark', 'Pay once.', 'Every effect here, and everything you make in the future too.'), line('checkmark', 'You made them, so you can sell them.', 'In your games, or on their own.'), line('person', 'Credit required.', "Name Grug Digital in your game's credits."),
      el('a', { class: 'g-btn g-btn--primary g-btn--lg', href: SHOP, target: '_blank', rel: 'noopener' }, icon('key'), 'Get it on itch.io'), el('p', { class: 'fx-lic-have' }, 'Have it already? Paste your code'), form, ...(wrong ? [el('p', { class: 'fx-lic-no', role: 'alert' }, wrong[1])] : []), el('p', { class: 'fx-lic-fine' }, `${FREE.length} effects are free without it. Under 18? Ask a grown-up first.`)); if (wrong) input.focus();
  };
  draw(); box.addEventListener('close', () => box.remove()); box.addEventListener('click', e => { if (e.target === box) shut(); }); document.body.append(box); box.showModal(); load().catch(() => {});
}
module.exports = { FREE, isFree, freeOnes, locked, card, ready };

},
"./app.js": function (module, exports, require) {
// The effects maker: a catalog without an end, and one screen where a visitor makes an effect their own.
'use strict';
const G = require('./gen.js'), { View, Flat } = require('./view.js'), { crew } = require('./work.js'), LIC = require('./license.js');
const { make, clean, settle, entry, pool, nameOf, paletteOf, isColor, kindOf, themesFor, FAMILIES, THEMES, IDS, KINDS, RANGE, encode, decode, normalize, plan, play, rbxmx, zip } = G;
const KEY = 'grug.effects.v1', doc = document, root = doc.getElementById('app'), quiet = matchMedia('(prefers-reduced-motion: reduce)');
const el = (t, a = {}, ...c) => { const e = doc.createElement(t); for (const [k, v] of Object.entries(a)) k === 'class' ? (e.className = v) : k.startsWith('on') ? e.addEventListener(k.slice(2), v) : v === true ? e.setAttribute(k, '') : v !== false && v !== undefined && v !== null && e.setAttribute(k, v); e.append(...c); return e; };
const icon = n => { const t = doc.createElement('template'); t.innerHTML = `<svg class="g-icon" viewBox="0 0 16 16" aria-hidden="true">${window.FX_ICONS[n] || ''}</svg>`; return t.content.firstChild; };
const btn = (cls, act, a, ...c) => el('button', { type: 'button', class: cls, onclick: act, ...a }, ...c), on = v => ({ 'aria-pressed': String(!!v) });
const round = (ic, name, act, a = {}) => btn('fx-ic', act, { title: name, 'aria-label': name, 'data-f': name, ...a }, icon(ic));
const $ = s => root.querySelector(s), css = c => `rgb(${c.map(v => Math.round(v * 255))})`, any = L => L[Math.floor(Math.random() * L.length)], seed = () => 1 + Math.floor(Math.random() * 9999998), same = (a, b) => encode(a) === encode(b);
function keepFocus(box, act) { const f = box.contains(doc.activeElement) ? doc.activeElement.dataset.f : null; act(); if (f) { const e = [...box.querySelectorAll('[data-f]')].find(x => x.dataset.f === f); if (e) e.focus({ preventScroll: true }); } }

/* ---- what the page knows ---- */
const S = { view: 'shelf', it: null, tag: '', kind: '', locks: {}, picks: [], tab: 'Kind', open: null, figure: true, day: false, still: false }, past = [];
const USES = [['', 'All'], ['slash', 'Slashes'], ['hit', 'Hits'], ['projectile', 'Shots'], ['shield', 'Shields'], ['aura', 'Auras'], ['trail', 'Trails'], ['buff', 'Boosts'], ['spawn', 'Arrivals'], ['pickup', 'Pickups'], ['magic', 'Magic'], ['scenery', 'Scenery']];
const USE_PIC = { '': 'comets-storm-12', slash: 'slash-ember-8', hit: 'slam-magma-6', projectile: 'throw-magma-5', shield: 'dome-lagoon-3', aura: 'aura-hex-4', trail: 'runtrail-volt-4', buff: 'levelup-dawn-3', spawn: 'spawn-moon-4', pickup: 'collect-dawn-3', magic: 'portal-hex-5', scenery: 'waterfall-tide-3' };
const KIND_NAME = { fire: 'Fire', magma: 'Lava', water: 'Water', stone: 'Stone', ice: 'Ice', storm: 'Storm', toxic: 'Goo', leaf: 'Leaves', wind: 'Wind', dark: 'Dark', light: 'Light', metal: 'Metal' };
const first = decode('slash-frost-1042'), read = c => { try { return decode(c); } catch (e) { return null; } };
try { const o = JSON.parse(localStorage.getItem(KEY)); if (o) { S.it = read(o.it); S.picks = (Array.isArray(o.picks) ? o.picks : []).map(read).filter(Boolean).slice(0, 24); S.figure = o.figure !== false; S.day = !!o.day; for (const k in o.locks || {}) if (/^[a-z]{1,12}$/i.test(k)) S.locks[k] = 1; } } catch (e) { /* nothing kept, or not ours */ }
S.it = S.it || first;
const keep = () => { try { localStorage.setItem(KEY, JSON.stringify({ it: encode(S.it), picks: S.picks.map(encode), figure: S.figure, day: S.day, locks: S.locks })); } catch (e) { /* private window */ } };

/* ---- the painter: one graphics context for everything ---- */
let V; try { V = new View(doc.createElement('canvas')); V.onback = () => { for (const c of live) c.painted = false; big.dirty = true; }; } catch (e) { V = new Flat(); }
const flat = V instanceof Flat, crewed = crew(() => URL.createObjectURL(new Blob([window.FX_WORKER], { type: 'text/javascript' })));
const known = new Map(); // recipes built so far, oldest let go
function build(o, now) { const k = (o.raw ? 'raw ' : '') + encode(o), was = known.get(k); if (was) { known.delete(k); known.set(k, was); return Promise.resolve(was); } return crewed.ask(o, now).then(d => { d.n = normalize(d.rec); known.set(k, d); if (known.size > 160) known.delete(known.keys().next().value); return d; }); }
const clockOf = (d, t) => Math.max(0, t - d.plan.from), bestList = (d, fig = true) => play(d.n, d.plan, clockOf(d, d.plan.best), fig);

/* ---- small pictures for menus: drawn once, a few each frame ---- */
const chores = [], shots = new Map();
function pic(code, o = {}) { // a canvas that fills itself in
  const c = el('canvas', { class: 'fx-pic', width: 120, height: 96, 'aria-hidden': 'true' }), key = code + JSON.stringify(o), was = shots.get(key), g = c.getContext('2d');
  if (was) { g.drawImage(was, 0, 0); c.classList.add('is-in'); return c; }
  const e = decode(code); if (!e) return c; e.raw = true;
  build(e).then(d => { chores.push(() => { const s = doc.createElement('canvas'); s.width = 120; s.height = 96; V.paint(s.getContext('2d'), d.rec, bestList(d, o.figure !== false), { near: o.near || 0.86, yaw: o.yaw }); shots.set(key, s); g.drawImage(s, 0, 0); c.classList.add('is-in'); }); wake(); }, () => {});
  return c;
}
const kindCode = (id, th) => `${id}-${(th || themesFor(id)[(IDS.indexOf(id) * 5 + 2) % themesFor(id).length]).toLowerCase().replace(/ /g, '')}-7`, themeCode = th => `slash-${th.toLowerCase().replace(/ /g, '')}-8`, NEAR = { figure: false, near: 0.62 };

/* ---- the page ---- */
const shelf = el('main', { class: 'fx-shelf' }), stage = el('div', { class: 'fx-stage' }), side = el('div', { class: 'fx-side g-card' }, el('div', { class: 'fx-head' }), el('div', { class: 'fx-tabs', role: 'tablist' }), el('div', { class: 'fx-body' }), el('div', { class: 'fx-foot' })), shop = el('main', { class: 'fx-shop', hidden: true }, stage, side), dock = el('div', { class: 'fx-dock', hidden: true, role: 'region', 'aria-label': 'My effects' });
root.append(shelf, shop, dock);
const small = el('p', { class: 'fx-small' }, 'Not tried in Roblox Studio yet, so results may vary. Not sponsored or endorsed by Roblox Corporation.'); // the catalog has no end, so this stands at its top

/* ---- the catalog ---- */
let cards = [], upTo = 0, end = null, grid = null, down = 0; const live = new Set();
const near = new IntersectionObserver(L => { for (const e of L) e.isIntersecting ? e.target.card.come() : e.target.card.go(); }, { rootMargin: '700px 0px' }), seen = new IntersectionObserver(L => { for (const e of L) { e.target.card.seen = e.intersectionRatio >= 0.35; } wake(); }, { threshold: [0, 0.35, 0.7] }), last = new IntersectionObserver(L => { if (L.some(e => e.isIntersecting)) more(); }, { rootMargin: '1400px 0px' });
const picked = o => S.picks.findIndex(p => same(p, o));
function pick(o) { const i = picked(o); if (i >= 0) S.picks.splice(i, 1); else if (S.picks.length < 24) S.picks.push(clean(o)); keep(); docked(); for (const c of cards) c.mark(); if (S.view === 'shop') foot(); }
class Card {
  constructor(o) {
    this.o = clean(o); this.clock = 0; const name = nameOf(this.o);
    this.canvas = el('canvas', { width: 1, height: 1, 'aria-hidden': 'true' }); this.ctx = this.canvas.getContext('2d');
    this.plus = btn('fx-plus', () => pick(this.o), {}, icon('plus')); this.mark();
    this.node = el('article', { class: 'fx-card' }, btn('fx-shot', () => open(this.o), { 'aria-label': `Make ${name} yours` }, this.canvas), el('div', { class: 'fx-under' }, el('b', {}, name), ...(LIC.isFree(this.o) ? [el('span', { class: 'fx-free' }, 'Free')] : []), this.plus));
    this.node.card = this; near.observe(this.node); seen.observe(this.node);
    this.node.addEventListener('pointerenter', () => { this.over = true; }); this.node.addEventListener('pointerleave', () => { this.over = false; });
  }
  mark() { const y = picked(this.o) >= 0; if (this.was === y) return; this.was = y; this.plus.replaceChildren(icon(y ? 'checkmark' : 'plus')); this.plus.setAttribute('aria-pressed', String(y)); const t = `${y ? 'Remove from' : 'Add to'} my effects: ${nameOf(this.o)}`; this.plus.setAttribute('aria-label', t); this.plus.title = y ? 'Remove from my effects' : 'Add to my effects'; }
  come() { if (this.here) return; this.here = true; live.add(this); build(this.o).then(d => { if (!this.here) return; this.d = d; this.clock = clockOf(d, d.plan.best); this.painted = false; wake(); }, () => {}); }
  go() { this.here = this.seen = this.moves = false; live.delete(this); crewed.drop(this.o); this.d = null; this.canvas.width = this.canvas.height = 1; this.canvas.classList.remove('is-in'); this.painted = false; }
  size() { const w = this.canvas.clientWidth, k = Math.min(devicePixelRatio || 1, 2), W = Math.max(2, Math.min(760, Math.round(w * k))), H = Math.round(W * 2 / 3); if (Math.abs(this.canvas.width - W) > 1) { this.canvas.width = W; this.canvas.height = H; } }
  draw() { this.size(); const ok = V.paint(this.ctx, this.d.rec, play(this.d.n, this.d.plan, this.clock), { near: 0.88 }); if (ok && !this.painted) { this.painted = true; this.canvas.classList.add('is-in'); } }
  off() { this.node.remove(); near.unobserve(this.node); seen.unobserve(this.node); this.go(); }
}
function more() { if (S.view !== 'shelf' || !grid) return; const L = []; if (!upTo) L.push(...LIC.freeOnes().filter(o => (!S.tag || FAMILIES[o.family].tags.includes(S.tag)) && (!S.kind || kindOf(o.theme) === S.kind)).map(o => new Card(o))); // the free ones first
  for (let i = 0; i < 16; i++) { const e = entry(upTo++, S.tag, S.kind); if (e) L.push(new Card(e)); } cards.push(...L); grid.append(...L.map(c => c.node)); last.unobserve(end); if (L.length) last.observe(end); }
addEventListener('scroll', () => { if (S.view === 'shelf' && end && end.isConnected && end.getBoundingClientRect().top < innerHeight + 900) more(); }, { passive: true }); // an observer alone can stay silent after a fast scroll
function shelve(fresh) {
  if (grid && !fresh) return; for (const c of cards) c.off(); cards = []; upTo = 0; last.disconnect(); end = end || el('i', { class: 'fx-end' }); grid = el('div', { class: 'fx-grid' });
  const row = (name, L, at, set, pics) => el('div', { class: 'fx-row', role: 'group', 'aria-label': name }, ...L.map(([k, n]) => btn('fx-tile', () => { set(k); keepFocus(shelf, () => shelve(true)); }, { ...on(at === k), 'data-f': name + k, disabled: !pool(name === 'Use' ? k : S.tag, name === 'Use' ? S.kind : k).length }, pics(k), el('span', {}, n))));
  const was = [...shelf.querySelectorAll('.fx-row')].map(r => r.scrollLeft);
  shelf.replaceChildren(el('div', { class: 'fx-title' }, el('h1', { class: 'g-h1' }, 'Your Roblox effects'), btn('g-btn g-btn--primary g-btn--lg', () => { const o = roll({}); open(o); }, { 'data-f': 'go' }, icon('dice'), 'Surprise me')), small,
    row('Use', USES, S.tag, k => { S.tag = k; }, k => pic(USE_PIC[k], { near: k === 'scenery' || k === 'spawn' ? 0.95 : 0.8 })), row('Element', [['', 'Any'], ...KINDS.map(k => [k, KIND_NAME[k]])], S.kind, k => { S.kind = k; }, k => (k ? pic(themeCode(THEMES.find(t => t[1] === k)[0]), NEAR) : pic('nova-bubblegum-3', { figure: false, near: 0.7 }))), grid, end);
  shelf.querySelectorAll('.fx-row').forEach((r, i) => { r.scrollLeft = was[i] || 0; }); more();
}
/* which previews move: those in view, the middle of the screen first, as many as this device draws with ease */
let most = matchMedia('(pointer: coarse)').matches || innerWidth < 700 ? 3 : 6, slow = 0, quick = 0;
function choose() {
  const mid = innerHeight / 2, L = [...live].filter(c => c.seen && c.d).map(c => { const r = c.node.getBoundingClientRect(); return [c.over ? -1 : Math.abs((r.top + r.bottom) / 2 - mid) + (c.moves ? -60 : 0) + r.left * 0.01, c]; }).sort((a, b) => a[0] - b[0]);
  const go = quiet.matches || flat ? 0 : most; L.forEach(([, c], i) => { if (i < go) { c.moves = true; c.rests = false; } else if (c.moves) c.rests = true; }); for (const c of live) if (!c.seen && c.moves) { c.moves = false; c.painted = false; c.clock = clockOf(c.d, c.d.plan.best); }
}
let before = 0, tick = 0, looked = 0, awake = false, work = 0;
function wake() { if (!awake) { awake = true; requestAnimationFrame(frame); } }
function frame(t) {
  awake = false; const gap = Math.min(250, t - before); before = t; const began = performance.now(); let busy = false;
  for (let i = 0; i < 3 && chores.length; i++) chores.shift()(); if (chores.length) busy = true;
  if (S.view === 'shelf') {
    if (t - looked > 200) { looked = t; choose(); }
    tick += gap; const go = tick >= 30, dt = go ? Math.min(100, tick) / 1000 : 0; if (go) tick = 0; let stills = 0;
    for (const c of live) {
      if (!c.d) continue;
      if (c.moves && go && !doc.hidden) { const a = c.clock; c.clock += dt; if (c.rests) { const D = c.d.plan.to - c.d.plan.from, b = clockOf(c.d, c.d.plan.best), k = Math.floor((a - b) / D + 1e-6); if (Math.floor((c.clock - b) / D) > k) { c.clock = b; c.moves = c.rests = false; } } c.draw(); } // stops only once it looks its best
      else if (!c.painted) { if (stills++ < 2) c.draw(); else busy = true; }
      if (c.moves) busy = true;
    }
    if (go) { work = work * 0.9 + (performance.now() - began) * 0.1; if (gap > 45 || work > 14) { if (++slow > 20) { most = Math.max(1, most - 1); slow = quick = 0; } } else if (gap < 24 && work < 7) { if (++quick > 60) { most = Math.min(12, most + 1); slow = quick = 0; } } }
  } else busy = bigFrame(gap) || busy;
  if (busy) wake();
}

/* ---- the big view ---- */
const canvas = el('canvas', { class: 'fx-gl', role: 'img', width: 2, height: 2 }), big = { ctx: canvas.getContext('2d'), d: null, clock: 0, dirty: true, yaw: 0, tilt: 0, near: 1, turn: 0 }, hold = new Map(); let two = 0, moved = 0, tapped = 0, asked = 0;
stage.append(canvas, el('div', { class: 'fx-tl' }), el('div', { class: 'fx-tr' }), el('p', { class: 'fx-name' }));
function bigFrame(gap) {
  if (!big.d) return false; const runs = !S.still; if (runs && !doc.hidden) big.clock += gap / 1000; if (!runs && !big.dirty) return false;
  big.dirty = false; V.paint(big.ctx, big.d.rec, play(big.d.n, big.d.plan, big.clock, S.figure), { yaw: big.yaw, tilt: big.tilt, near: big.near, day: S.day }); return runs;
}
function show(again) { // build what is chosen now; the old one keeps playing until the new one is there
  keep(); const mine = ++asked, o = S.it; stage.querySelector('.fx-name').textContent = nameOf(o); canvas.setAttribute('aria-label', nameOf(o)); address(o);
  build(o, true).then(d => { if (mine !== asked) return; const other = !big.d || big.d.rec.family !== d.rec.family || again; big.d = d; if (other || S.still) big.clock = S.still ? clockOf(d, d.plan.best) : 0; big.dirty = true; wake(); }, () => {});
}
function fit() { const b = stage.getBoundingClientRect(); if (shop.hidden || !b.width) return; const k = Math.min(2, devicePixelRatio || 1, Math.sqrt(2200000 / (b.width * b.height))), W = Math.max(2, Math.round(b.width * k)), H = Math.max(2, Math.round(b.height * k)); if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; big.dirty = true; if (big.d) V.paint(big.ctx, big.d.rec, play(big.d.n, big.d.plan, big.clock, S.figure), { yaw: big.yaw, tilt: big.tilt, near: big.near, day: S.day }); wake(); } }
new ResizeObserver(fit).observe(stage);
const turned = () => { big.dirty = true; wake(); }, zoom = k => { big.near = Math.max(0.35, Math.min(1.8, big.near * k)); turned(); }, apart = () => { const [a, b] = [...hold.values()]; return Math.hypot(a.x - b.x, a.y - b.y) || 1; };
canvas.addEventListener('pointerdown', e => { try { canvas.setPointerCapture(e.pointerId); } catch (x) { /* fine without */ } hold.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (hold.size === 1) moved = 0; two = hold.size === 2 ? apart() : 0; });
canvas.addEventListener('pointermove', e => { const p = hold.get(e.pointerId); if (!p) return; const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY; moved += Math.abs(dx) + Math.abs(dy); if (hold.size === 2) { const d = apart(); zoom(two / d); two = d; } else { big.yaw -= dx * 0.45; big.tilt = Math.max(-20, Math.min(70, big.tilt + dy * 0.3)); turned(); } });
for (const n of ['pointerup', 'pointercancel']) canvas.addEventListener(n, e => { if (!hold.delete(e.pointerId) || n !== 'pointerup' || moved > 6 || hold.size) return; if (e.timeStamp - tapped < 330) { big.yaw = big.tilt = 0; big.near = 1; turned(); } tapped = e.timeStamp; });
canvas.addEventListener('wheel', e => { e.preventDefault(); zoom(Math.exp(e.deltaY * (e.deltaMode ? 0.05 : 0.0012))); }, { passive: false });
function bar() {
  keepFocus(stage, () => { stage.querySelector('.fx-tl').replaceChildren(btn('g-btn fx-back', () => home(), { 'data-f': 'back' }, icon('arrow_left'), 'Catalog'));
    stage.querySelector('.fx-tr').replaceChildren(round(S.still ? 'play' : 'pause', S.still ? 'Play' : 'Pause', () => { S.still = !S.still; bar(); turned(); }, { 'data-f': 'play' }), round('person_body', 'Figure', () => { S.figure = !S.figure; keep(); bar(); turned(); }, on(S.figure)), round('moon', 'Night', () => { S.day = !S.day; keep(); bar(); turned(); }, on(!S.day))); });
}

/* ---- the choices ---- */
const step = () => { past.push(encode(S.it)); if (past.length > 80) past.shift(); }, all = again => { head(); panel(); foot(); bar(); show(again); };
const set = (ch, live) => { if (!live) step(); S.it = clean({ ...S.it, ...ch }); show(); if (!live) { head(); foot(); } };
// Random: a new seed, and new values for whatever isn't locked. from: what to hold on to
function roll(from) {
  const L = S.locks, it = from || S.it, now = it.family ? settle(it) : null, o = { seed: seed(), settings: {} };
  o.theme = L.theme && it.theme ? it.theme : any(THEMES)[0]; const ids = IDS.filter(id => themesFor(id).includes(o.theme) && (it.family || !S.tag || FAMILIES[id].tags.includes(S.tag)) && id !== it.family); o.family = L.family && it.family ? it.family : any(ids);
  if (!themesFor(o.family).includes(o.theme)) o.theme = any(themesFor(o.family)); if (L.colors && it.theme) o.colors = it.colors || it.theme;
  if (now) { for (const k in now.settings) if (L[k] && k in FAMILIES[o.family].settings) o.settings[k] = now.settings[k]; for (const k in RANGE) if (L[k]) o[k] = now[k]; }
  return clean(o);
}
const lock = (id, name) => round(S.locks[id] ? 'lock' : 'unlock', `Keep ${name.toLowerCase()}`, () => { S.locks[id] ? delete S.locks[id] : (S.locks[id] = 1); keep(); panel(); }, { ...on(S.locks[id]), 'data-f': 'lock' + id });
function head() {
  keepFocus(side, () => { const back = btn('g-btn g-btn--icon', () => { const p = past.pop(); if (p) { S.it = decode(p); all(true); } }, { title: 'Undo', 'aria-label': 'Undo', 'data-f': 'undo', disabled: !past.length }, icon('arrow_uturn_up_left'));
    side.querySelector('.fx-head').replaceChildren(back, btn('g-btn g-btn--primary fx-random', () => { step(); S.it = roll(); S.open = null; big.yaw = big.tilt = 0; big.near = 1; all(true); }, { 'data-f': 'random' }, icon('dice'), 'Random'), round('link', 'Code', () => { S.open = S.open === 'code' ? null : 'code'; panel(); }, { ...on(S.open === 'code'), 'data-f': 'code' })); });
}
const TABS = [['Kind', 'swords'], ['Element', 'fire'], ['Colors', 'pipette'], ['Shape', 'cube']];
const show2 = v => String(+v.toFixed(v < 10 ? 1 : 0)), pct = v => Math.round(v * 100) + '%';
function slider(id, name, min, max, stepBy, value, say, put, cls = '') {
  const out = el('b', { class: 'g-num' }, say(value)), i = el('input', { type: 'range', class: 'g-range ' + cls, min, max, step: stepBy, value, 'aria-label': name, 'data-f': id }); let live = false;
  i.addEventListener('input', () => { out.textContent = say(+i.value); put(+i.value, live); live = true; }); i.addEventListener('change', () => { live = false; head(); foot(); });
  return el('div', { class: 'fx-set' }, el('div', { class: 'fx-set-top' }, el('span', {}, name), out, id === 'hue' || id === 'strong' ? '' : lock(id, name)), i);
}
/* The panel never scrolls: what doesn't fit lies on the next leaf */
let flip = () => {}; const leaf = {};
const pager = (n, at, to) => { flip = d => { if (n > 1) to((at + d + n) % n); }; return n < 2 ? [] : [el('div', { class: 'fx-pager' }, round('arrow_left', 'Back', () => flip(-1), { 'data-f': 'pageback' }), el('span', { class: 'g-num' }, `${at + 1}/${n}`), round('arrow_right', 'More', () => flip(1), { 'data-f': 'pagemore' }))]; };
function panel() {
  keepFocus(side, () => {
    const body = side.querySelector('.fx-body'), tab = S.tab, o = S.it, rem = parseFloat(getComputedStyle(doc.documentElement).fontSize) || 16; side.querySelector('.fx-tabs').replaceChildren(...TABS.map(([t, ic]) => btn('', () => { S.tab = t; S.open = null; delete leaf[t]; panel(); head(); }, { role: 'tab', 'aria-selected': String(tab === t && !S.open), 'data-f': 'tab' + t }, icon(ic), el('span', {}, t))));
    const top = (name, ...x) => el('div', { class: 'fx-top' }, el('b', {}, name), ...x), room = t => { body.replaceChildren(t, el('div', { class: 'fx-view' })); return [body.lastChild, body.lastChild.clientWidth || 300, body.lastChild.clientHeight || 300]; };
    flip = () => {}; if (S.open === 'code') return codeLeaf(body, top); if (S.open === 'done') return doneLeaf(body, top);
    // pictures to pick from, as many as fit
    const pictures = (id, name, L, at, cell) => { const [, W, H] = room(top(name, lock(id, tab))), cols = Math.max(3, Math.floor(W / (4.7 * rem))), tall = W / cols * 0.8 + 1.1 * rem, rows = Math.max(1, Math.floor(H / (tall * 0.84))), per = cols * rows, n = Math.ceil(L.length / per), page = Math.min(n - 1, leaf[tab] === undefined ? Math.max(0, Math.floor(at / per)) : leaf[tab]); body.replaceChildren(top(name, lock(id, tab), ...pager(n, page, i => { leaf[tab] = i; panel(); })), el('div', { class: 'fx-view fx-cells', style: `--w:${100 / cols}%;--h:${Math.floor(Math.min(H / rows, tall))}px` }, ...L.slice(page * per, page * per + per).map(cell))); };
    if (tab === 'Kind') return pictures('family', FAMILIES[o.family].name, IDS, IDS.indexOf(o.family), id => btn('fx-cell', () => { const can = themesFor(id); set({ family: id, theme: can.includes(o.theme) ? o.theme : can.find(t => kindOf(t) === kindOf(o.theme)) || can[0], settings: {} }); panel(); }, { ...on(id === o.family), 'data-f': 'kind' + id }, pic(kindCode(id)), el('span', {}, FAMILIES[id].name)));
    if (tab === 'Element') { const can = themesFor(o.family); return pictures('theme', o.theme, can, can.indexOf(o.theme), t => btn('fx-cell', () => { set({ theme: t }); panel(); }, { ...on(t === o.theme), 'data-f': 'el' + t }, pic(themeCode(t), NEAR), el('span', {}, t))); }
    if (tab === 'Colors') {
      const own = isColor(o.colors), at = o.colors || o.theme, P = paletteOf(o), hsl = own ? toHsl(o.colors) : toHsl(hexOf(P[2])), put = (h, s, live) => { S.hs = [h, s]; set({ colors: fromHsl(h, s) }, live); marks(); }, hs = own && S.hs && fromHsl(...S.hs) === o.colors ? S.hs : [hsl[0], hsl[1]], [view, W, H] = room(top(own ? 'Your own' : at, lock('colors', 'Colors')));
      const sw = THEMES.map(t => { const p = paletteOf({ theme: t[0] }); return btn('fx-sw', () => { set({ colors: t[0] }); panel(); }, { ...on(!own && at === t[0]), title: t[0], 'aria-label': t[0], 'data-f': 'sw' + t[0], style: `background:linear-gradient(135deg,${css(p[0])} 0%,${css(p[0])} 24%,${css(p[1])} 24%,${css(p[1])} 50%,${css(p[2])} 50%,${css(p[2])} 76%,${css(p[3])} 76%,${css(p[3])} 100%)` }); });
      const marks = () => { sw.forEach(b => b.setAttribute('aria-pressed', 'false')); body.querySelector('.fx-top b').textContent = 'Your own'; }, cols = H > 230 ? 8 : 11;
      const grid = el('div', { class: 'fx-sws', style: `grid-template-columns:repeat(${cols},minmax(0,1fr))` }, ...sw), sets = el('div', { class: H < 230 ? 'fx-sets is-two' : 'fx-sets' }, slider('hue', 'Any color', 0, 359, 1, Math.round(hs[0]), () => '', (v, l) => put(v, hs[1] = hs[1] || 0.8, l) || (hs[0] = v), 'fx-hue'), slider('strong', 'Strength', 0, 1, 0.02, hs[1], pct, (v, l) => { hs[1] = v; put(hs[0], v, l); })); view.append(grid, sets);
      if (view.scrollHeight > H + 1) sets.classList.add('is-two'); if (view.scrollHeight > H + 1) grid.style.gridTemplateColumns = 'repeat(11,minmax(0,1fr))'; return; // measured, so nothing is cut off
    }
    const now = settle(o), rows = Object.entries(FAMILIES[o.family].settings).map(([k, [n, lo, hi, whole]]) => slider(k, n, lo, hi, whole ? 1 : +((hi - lo) / 60).toFixed(3) || 0.01, now.settings[k], whole ? String : show2, (v, l) => set({ settings: { ...S.it.settings, [k]: v } }, l)))
      .concat([['tempo', 'Speed'], ['scale', 'Size'], ['amount', 'Amount']].filter(([k]) => k !== 'amount' || !FAMILIES[o.family].settings.pieces).map(([k, n]) => slider(k, n, ...RANGE[k], 0.02, now[k], pct, (v, l) => set({ [k]: v }, l))));
    const [view, , H] = room(top(FAMILIES[o.family].name)); view.classList.add('fx-sets'); view.append(...rows);
    const tall = rows[0].offsetHeight || 60, two = tall * rows.length > H + 4; view.classList.toggle('is-two', two); const fits = Math.max(1, Math.floor((H + 4) / tall)) * (two ? 2 : 1), n = Math.ceil(rows.length / fits); if (n > 1) { const at = Math.min(n - 1, leaf[tab] || 0); view.replaceChildren(...rows.slice(at * fits, at * fits + fits)); body.querySelector('.fx-top').append(...pager(n, at, i => { leaf[tab] = i; panel(); })); }
  });
}
const hexOf = c => '#' + c.map(v => Math.round(v * 255).toString(16).padStart(2, '0')).join('');
const toHsl = x => { const [r, g, b] = [1, 3, 5].map(i => parseInt(x.slice(i, i + 2), 16) / 255), hi = Math.max(r, g, b), lo = Math.min(r, g, b), d = hi - lo, l = (hi + lo) / 2; return [d ? ((hi === r ? (g - b) / d : hi === g ? (b - r) / d + 2 : (r - g) / d + 4) * 60 + 360) % 360 : 0, d ? Math.min(1, d / (1 - Math.abs(2 * l - 1))) : 0]; };
const fromHsl = (h, s) => '#' + [0, 8, 4].map(n => { const k = (n + h / 30) % 12; return Math.round(255 * (0.55 - s * 0.45 * Math.max(-1, Math.min(k - 3, 9 - k, 1)))).toString(16).padStart(2, '0'); }).join('');
{ const body = side.querySelector('.fx-body'); let size = '', wheel = 0, x0 = null, y0 = 0; new ResizeObserver(() => { const s = body.clientWidth + 'x' + body.clientHeight; if (s !== size && !shop.hidden) { size = s; panel(); } }).observe(body); if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(() => { if (!shop.hidden) panel(); });
  body.addEventListener('wheel', e => { e.preventDefault(); if (Math.abs(e.deltaY) < 8 || e.timeStamp - wheel < 260) return; wheel = e.timeStamp; flip(e.deltaY > 0 ? 1 : -1); }, { passive: false });
  body.addEventListener('touchstart', e => { const t = e.touches[0]; x0 = e.touches.length === 1 && !e.target.closest('input') ? t.clientX : null; y0 = t.clientY; }, { passive: true }); body.addEventListener('touchend', e => { if (x0 === null) return; const t = e.changedTouches[0], d = t.clientX - x0; if (Math.abs(d) > 45 && Math.abs(d) > Math.abs(t.clientY - y0) * 1.5) flip(d < 0 ? 1 : -1); x0 = null; }); }

/* ---- the code of an effect, and its link where the page has an address ---- */
const ours = () => /^https?:$/.test(location.protocol) && !inClaude && !!window.FX_SITE, linkOf = o => (ours() ? location.origin + location.pathname + '#' : '') + encode(o);
function codeLeaf(body, top) {
  const box = el('input', { class: 'g-input', 'aria-label': 'Code', 'data-f': 'codebox', value: linkOf(S.it), autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', onfocus: e => e.target.select() }), copy = btn('g-btn', async () => { let ok = true; try { await navigator.clipboard.writeText(box.value); } catch (e) { box.focus(); box.select(); try { ok = doc.execCommand('copy'); } catch (x) { ok = false; } } said(copy, ok ? 'checkmark' : 'cross', ok ? 'Copied' : 'Select and copy it'); }, { 'data-f': 'copy' }, icon('sticker'), 'Copy');
  const go = btn('g-btn g-btn--primary', () => { const o = decode(box.value); if (!o) return said(go, 'cross', 'Not a code'); step(); S.it = o; S.open = null; all(true); }, { 'data-f': 'usecode' }, 'Open'); box.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); go.click(); } });
  body.replaceChildren(top(ours() ? 'Link to this effect' : 'Code of this effect', round('cross', 'Close', () => { S.open = null; panel(); head(); }, { 'data-f': 'close' })), el('div', { class: 'fx-view fx-code' }, box, el('div', { class: 'fx-two' }, copy, go), el('p', {}, ours() ? 'It makes exactly this effect again. Paste one here to open it.' : 'It makes exactly this effect again. Paste one here and press Open.')));
}
function said(b, ic, text) { if (b.busy) return; const was = [...b.childNodes]; b.busy = true; b.style.minWidth = b.offsetWidth + 'px'; b.setAttribute('aria-live', 'polite'); b.replaceChildren(icon(ic), text); setTimeout(() => { b.busy = false; b.style.minWidth = ''; if (b.isConnected) b.replaceChildren(...was); }, 1700); }

/* ---- download ---- */
let inClaude = null; if (window.claude && window.claude.use) window.claude.use('downloads').then(d => { inClaude = d; if (S.view === 'shop') foot(); }, () => {});
const HOW = n => ['In Studio, open the Model tab and choose Insert from File. It may sit under Advanced.', n > 1 ? 'Pick the file. Your effects arrive in one folder, each with a flat part named Origin.' : 'Pick the file. Your effect arrives with a flat part named Origin.', 'Press Play. The effect plays wherever Origin is.'];
const fileName = s => s.replace(/[^A-Za-z0-9 -]/g, '').trim() || 'My effect';
async function save(list, b, then) {
  await LIC.ready; if (LIC.locked(list)) { LIC.card({ el, icon, btn }, then, () => { if (S.view === 'shop') foot(); docked(); }); return null; }
  b.disabled = true; let ok = true;
  try {
    const recs = []; for (const o of list) recs.push({ ...(await build(o, true)).rec, code: encode(o) }); const name = fileName(list.length > 1 ? 'My effects' : recs[0].name), xml = rbxmx(recs, window.FX_PLAYER);
    if (inClaude) await inClaude.save({ filename: name.replace(/ /g, '-') + '.zip', data: new Blob([zip([[name + '.rbxmx', xml], ['How to use it.txt', ['Unzip this first.', ...HOW(list.length)].map((s, i) => `${i + 1}. ${s}`).concat('', 'Results may vary: nobody has opened one of these files in Roblox Studio yet.', '', 'Codes to make them again:', ...list.map(encode), '').join('\r\n')]])], { type: 'application/zip' }) });
    else { const a = el('a', { href: URL.createObjectURL(new Blob([xml], { type: 'application/octet-stream' })), download: name + '.rbxmx' }); doc.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); }
  } catch (e) { ok = (e && e.name === 'AbortError') || /declin|cancel|den/i.test((e && (e.code || e.message)) || '') ? null : false; }
  b.disabled = false; if (ok === false) said(b, 'cross', 'Try again'); return ok;
}
function doneLeaf(body, top) { body.replaceChildren(top('Bring it into your game', round('cross', 'Close', () => { S.open = null; panel(); head(); }, { 'data-f': 'close' })), el('div', { class: 'fx-view fx-how' }, el('ol', {}, ...(inClaude ? ['Unzip the file you just saved.'] : []).concat(HOW(1)).map(s => el('li', {}, s))), el('p', {}, 'Results may vary: nobody has opened one in Studio yet.'))); }
function foot() {
  keepFocus(side, () => { const y = picked(S.it) >= 0, add = btn('g-btn g-btn--lg fx-add', () => pick(S.it), { ...on(y), title: y ? 'Remove from my effects' : 'Add to my effects', 'aria-label': y ? 'Remove from my effects' : 'Add to my effects', 'data-f': 'add' }, icon(y ? 'checkmark' : 'plus'), ...(S.picks.length ? [el('b', { class: 'g-num' }, String(S.picks.length))] : []));
    const get = btn('g-btn g-btn--ink g-btn--lg fx-get', () => take(), { 'data-f': 'get' }, icon(LIC.locked([S.it]) ? 'lock' : 'arrow_down_to_bracket'), 'Download'), take = async () => { if (await save([S.it], get, () => side.querySelector('[data-f=get]').click())) { S.open = 'done'; panel(); head(); } }; side.querySelector('.fx-foot').replaceChildren(add, get); });
}
/* what was picked, along the bottom of the catalog */
function docked() {
  const n = S.picks.length; dock.hidden = !n || S.view !== 'shelf'; root.classList.toggle('has-dock', !dock.hidden); if (dock.hidden) return;
  const get = btn('g-btn g-btn--ink g-btn--lg', () => take(), { 'data-f': 'getall' }, icon(LIC.locked(S.picks) ? 'lock' : 'arrow_down_to_bracket'), n > 1 ? `Download ${n}` : 'Download'), take = async () => { if (await save(S.picks, get, () => dock.querySelector('[data-f=getall]').click())) { S.how = true; docked(); } };
  keepFocus(dock, () => dock.replaceChildren(...(S.how ? [el('div', { class: 'fx-how' }, el('ol', {}, ...(inClaude ? ['Unzip the file you just saved.'] : []).concat(HOW(n)).map(s => el('li', {}, s)))), round('cross', 'Close', () => { S.how = false; docked(); }, { 'data-f': 'how' })] : [el('div', { class: 'fx-picks' }, ...S.picks.map(o => el('div', { class: 'fx-one' }, btn('fx-pick', () => open(o), { 'aria-label': `Change ${nameOf(o)}`, title: nameOf(o) }, pic(encode(o))), btn('fx-x', () => pick(o), { 'aria-label': `Remove ${nameOf(o)}`, title: 'Remove' }, icon('cross'))))), get])));
}

/* ---- from the catalog into the maker and back, with the browser's own Back button too ---- */
const hist = (how, h) => { try { history[how]({ fx: 1 }, '', h); } catch (e) { /* a page without an address of its own */ } }, address = o => { if (S.view === 'shop' && window.FX_SITE) hist('replaceState', '#' + encode(o)); };
function view(v) { if (S.view === 'shelf' && v === 'shop') down = scrollY; S.view = v; doc.documentElement.classList.toggle('is-shop', v === 'shop'); shelf.hidden = v === 'shop'; shop.hidden = v !== 'shop'; if (v === 'shop') { scrollTo(0, 0); for (const c of live) c.moves = c.rests = false; fit(); S.still = quiet.matches; big.yaw = big.tilt = 0; big.near = 1; all(true); fit(); } else { shelve(); scrollTo(0, down); } docked(); wake(); }
let came = false;
function open(o) { if (!same(o, S.it)) step(); S.it = clean(o); S.open = null; S.tab = S.tab || 'Kind'; for (const k in leaf) delete leaf[k]; if (window.FX_SITE) { hist('pushState', '#' + encode(o)); came = true; } view('shop'); }
function home() { if (came) { came = false; history.back(); setTimeout(() => { if (S.view === 'shop') view('shelf'); }, 250); } else { if (window.FX_SITE) hist('replaceState', location.pathname + location.search); view('shelf'); } }
function follow() { const h = location.hash, o = h.length > 3 ? decode(h) : null; if (o) { S.it = o; S.open = null; if (S.view === 'shop') all(true); else view('shop'); } else if (S.view !== 'shelf' || !grid) { came = false; view('shelf'); } }
addEventListener('popstate', follow); addEventListener('resize', () => { for (const c of live) c.painted = false; wake(); }); doc.addEventListener('visibilitychange', wake); quiet.addEventListener && quiet.addEventListener('change', () => { S.still = quiet.matches; if (S.view === 'shop') { bar(); show(); } for (const c of live) { c.moves = false; if (c.d) c.clock = clockOf(c.d, c.d.plan.best); c.painted = false; } wake(); });
addEventListener('keydown', e => { if (e.key === 'Escape' && S.view === 'shop' && S.open) { S.open = null; panel(); head(); } });
follow(); LIC.ready.then(on => { if (on) { if (S.view === 'shop') foot(); docked(); } });
window.EffectsMaker = { LIC, S, fit, open, home, roll, save, big, live, get cards() { return cards; }, get most() { return most; }, set most(v) { most = v; }, get idle() { return crewed.idle && !chores.length; }, flat, V, all, G }; // for tests

}
}, got = {};
function require(n) { if (!got[n]) { var m = got[n] = { exports: {} }; defs[n](m, m.exports, require); } return got[n].exports; }
require('./app.js');
})();
