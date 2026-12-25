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
