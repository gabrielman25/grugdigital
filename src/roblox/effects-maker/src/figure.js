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
