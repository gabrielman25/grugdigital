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
