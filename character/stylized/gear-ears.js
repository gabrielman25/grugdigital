/* Headphones, headsets and earmuffs, built round the head they are for (gear-fit.js) with the shapes of gear-kit.js.
   The cups rest on her hair (or her skin, or her ears) where it is thickest, leaning the way the side of her head leans; the
   band goes over the top as one clean arch that clears her hair. buildSound(d, H) → { kit, press }.
   Few triangles (December 2026): what lies on a cup, an ear or a slider is drawn on it (canvas() in gear-lite.js). */
import { TAU, PI, cl, mix, ss, add, sub, mul, dot, cross, len, norm, lerp, circle, superE, rrect, poly, star, heart, flower, ccw, soften, offset2, scale2, loft, frames, sweep, tube, plate, slab, box, ball, cyl, ringOf, cone, gem, xf, place, move, mirror, lay, aim, curve, Kit, full as F0, canvas, mainPoints, skin, thin } from './gear-lite.js';
import { taut, around } from './gear-fit.js';

const round = r => circle(r, 30), CLOTHY = { pat: 0.4 };
export const EAR_MODELS = {
  studio: ['studio headphones', 'phones', { r: 0.33 }],
  cat:    ['cat-ear headphones', 'phones', { r: 0.32, top: 'cat' }],
  gamer:  ['gaming headset', 'phones', { r: 0.33, o: r => superE(r * 0.94, r * 1.1, 3.2, 32), mic: 1, glow: 1, band: 'rails', yoke: 'block' }],
  heart:  ['heart headphones', 'phones', { r: 0.37, o: r => heart(r, 40), yoke: 'block', cap: { k: 'plain' }, design: (d, r, pick) => { d.dome = 1; void pick; void r; } }],
  retro:  ['foam headphones', 'phones', { r: 0.25, foam: 1, band: 'wire', yoke: 'wire', design: (d, r, pick, u) => { d.cols.pad = pick([u.VIVID.orange[0], d.cols.second, d.cols.main, u.VIVID.black[0]]); d.cols.metal = u.SILVER; } }],
  vinyl:  ['record headphones', 'phones', { r: 0.36, cap: { k: 'vinyl' }, capR: 0.93 }],
  muff:   ['fluffy earmuffs', 'muffs', { r: 0.33, fluff: 1, band: 'slim', yoke: 'none', design: (d, r, pick, u) => { if (r() < 0.4) d.cols.main = pick(u.VIVID.white); d.cols.band = d.cols.second; } }],
  bunny:  ['bunny-ear headphones', 'phones', { r: 0.32, top: 'bunny' }],
  donut:  ['donut headphones', 'phones', { r: 0.35, donut: 1, yoke: 'block', design: (d, r, pick, u) => { d.cols.dough = '#f0b469'; if (u.lum(d.cols.main) < 0.12) d.cols.main = '#7a4326'; d.cols.band = d.cols.main; for (const [k, f] of [['sA', 'yellow'], ['sB', 'blue'], ['sC', 'white']]) d.cols[k] = u.VIVID[f][0] === d.cols.main ? u.VIVID.pink[0] : u.VIVID[f][0]; } }],
  dj:     ['DJ headphones', 'phones', { r: 0.345, yoke: 'block', band: 'wide', knurl: 1, capR: 0.7 }],
  flower: ['flower headphones', 'phones', { r: 0.39, o: r => flower(r, 6, 0.24, 48), yoke: 'block', middle: 1, cap: { k: 'plain' } }],
  bear:   ['bear-ear headphones', 'phones', { r: 0.32, top: 'bear' }],
  pilot:  ['pilot headset', 'phones', { r: 0.32, o: r => superE(r * 0.88, r * 1.16, 2.4, 32), dome: 1, mic: 2, band: 'rails', yoke: 'wire' }],
  star:   ['star headphones', 'phones', { r: 0.41, o: r => poly(soften(star(r * 1.06, r * 0.56, 5), 1, 0.06), 0.09), yoke: 'block', cap: { k: 'plain' }, design: d => { d.dome = 1; } }],
  fruit:  ['citrus headphones', 'phones', { r: 0.35, cap: { k: 'fruit' }, capR: 0.95, design: (d, r, pick, u) => { const [a, b] = pick([['#ff8a1f', '#ffb04a'], ['#ffd23a', '#fff07a'], ['#5cc83a', '#c4f07a'], ['#ff5f6e', '#ff9a8a']]); Object.assign(d.cols, { main: a, rind: a, flesh: b, band: r() < 0.5 ? '#2fb866' : a }); void u; } }],
  frog:   ['froggy headphones', 'phones', { r: 0.32, top: 'frog' }],
  boxy:   ['boxy headphones', 'phones', { r: 0.32, o: r => rrect(r * 1.86, r * 1.86, 0.1, 5), capR: 0.78 }],
  bow:    ['bow headphones', 'phones', { r: 0.32, top: 'bow' }],
  gem:    ['gem headphones', 'phones', { r: 0.34, o: r => circle(r, 8, r, PI / 8), cut: 1, yoke: 'block', design: (d, r, pick) => { d.cols.stone = d.cols.second; void r; void pick; } }],
  horn:   ['little devil headphones', 'phones', { r: 0.32, top: 'horn' }],
  robot:  ['robot headphones', 'phones', { r: 0.31, o: r => circle(r, 6, r, PI / 6).flatMap((a, i, L) => [0, 1, 2].map(k => [mix(a[0], L[(i + 1) % 6][0], k / 3), mix(a[1], L[(i + 1) % 6][1], k / 3)])), top: 'antenna', bolt: 1 }],
  paw:    ['paw headphones', 'phones', { r: 0.34, paw: 1, cap: { k: 'plain' } }],
  puff:   ['teddy earmuffs', 'muffs', { r: 0.33, teddy: 1, band: 'slim', yoke: 'none', design: d => { d.cols.band = d.cols.main; d.cols.inner = d.cols.second; } }],
};
void CLOTHY;
/* What the cups can be on any band. A pair that keeps its own cups is built as its model says; other cups bring their own size,
   outline and arms, and leave the band, the ears on top and the microphone as they are. */
const E = m => EAR_MODELS[m][2], cupOf = (m, L) => Object.fromEntries(['r', ...L].filter(k => E(m)[k] !== undefined).map(k => [k, E(m)[k]]));
export const CUPS = { round: { r: 0.33, face: 1 }, oval: { ...cupOf('gamer', ['o', 'yoke']), face: 1 }, boxy: { ...cupOf('boxy', ['o', 'capR']), face: 1 }, hex: { ...cupOf('robot', ['o', 'bolt']), face: 1 }, heart: cupOf('heart', ['o', 'yoke']), star: cupOf('star', ['o', 'yoke']), flower: cupOf('flower', ['o', 'yoke', 'middle']), donut: cupOf('donut', ['donut', 'yoke']), paw: cupOf('paw', ['paw']), gem: cupOf('gem', ['o', 'cut', 'yoke']), dj: { ...cupOf('dj', ['yoke', 'knurl', 'capR']), face: 1 }, dome: cupOf('pilot', ['o', 'dome']), record: { ...cupOf('vinyl', ['capR']), face: 1 }, foam: cupOf('retro', ['foam', 'yoke']), fluffy: cupOf('muff', ['fluff', 'yoke']), teddy: cupOf('puff', ['teddy', 'yoke']) };
const OWN = { gamer: 'oval', heart: 'heart', retro: 'foam', vinyl: 'record', muff: 'fluffy', donut: 'donut', dj: 'dj', flower: 'flower', pilot: 'dome', star: 'star', boxy: 'boxy', gem: 'gem', robot: 'hex', paw: 'paw', puff: 'teddy' };
export const soundNow = d => { const S = E(d.model); return { cup: d.cup || OWN[d.model] || 'round', top: d.top || S.top || 'none', band: d.band || S.band || 'pad', mic: d.mic || ['none', 'boom', 'wire'][S.mic || 0], line: d.line || (S.glow ? 'glow' : 'metal') }; };
function shapeOf(d) { const S = E(d.model), n = soundNow(d), base = n.cup === (OWN[d.model] || 'round') ? S : { ...CUPS[n.cup] }; return { ...base, top: n.top === 'none' ? 0 : n.top, band: n.band, mic: ['none', 'boom', 'wire'].indexOf(n.mic), glow: n.line === 'glow', line: n.line !== 'none', cup: n.cup, r: base.r * (1 + (d.cs || 0) / 100) }; }
const chamfer = (w, h, r, x = 0, y = 0) => rrect(w, h, r, 1).map(q => [q[0] + x, q[1] + y]);

export function buildSound(d, H) {
  const K = new Kit(), S = shapeOf(d), dm = S.cup === 'heart' || S.cup === 'star', out = { kit: K, press: [] }, u = cl(H.half / 0.6, 0.85, 1.3), sz = (d.size || 1) * u, r = S.r * sz, up = ((H.fit && H.fit.up) || 0) / 100, plain = { k: 'plain' };
  const cups = [1, -1].map(sg => {
    const E = sg > 0 ? H.ear.L : H.ear.R, y = E[1] + up, z = E[2], M = H.side(sg, true), B = H.side(sg, false), v = M.around(-sg * z, y, r * 0.86), b = B.around(-sg * z, y, r * 0.6), base = b[Math.floor(b.length * 0.9)] ?? H.half, x0 = Math.min(v[Math.floor(v.length * 0.8)] ?? base, base + 0.19) - 0.012;
    const s = (a, c) => { const q = M.around(-sg * z + a, y + c, r * 0.3); return q.length ? Math.min(q[q.length >> 1], base + 0.19) : x0; }, sy = cl((s(0, r * 0.55) - s(0, -r * 0.55)) / (r * 1.1), -0.22, 0.12), sz2 = cl((s(r * 0.55, 0) - s(-r * 0.55, 0)) / (r * 1.1), -0.2, 0.2);
    // out of the cup; right as seen by somebody looking at it; up
    const X0 = [0, 0, -sg], n = norm([sg, -sy, sg * sz2]), Y = norm(sub([0, 1, 0], mul(n, n[1]))), X = cross(Y, n); void X0; return { sg, o: [sg * x0, y, z], n, X, Y, x0 };
  });
  const each = (s, cell, o) => { for (const c of cups) K.add(place(s, c.o, c.X, c.Y, c.n), cell, o); };
  const o = ccw((S.o || round)(r)), capR = S.capR || 0.8, D = 0.235 * mix(1, sz, 0.5);   // how far the cup stands out
  // the face of a cup: one picture both cups carry, with everything that lies on it
  const face = (base, k = 2.12) => canvas({ w: r * k, h: r * k, px: 250 * 0.33 / Math.max(r, 0.3), base });
  const hoop = (k, z0, z1) => skin([z0, z1].map(z => scale2(simpO, k).map(q => [q[0], q[1], z])), { a: false, b: false }), simpO = mainPoints(o, 0.007, true).map(i => o[i]);
  let top = 0; o.forEach((q, i) => { const p = o[(i + 1) % o.length]; if (q[0] * p[0] <= 0 && q[0] !== p[0]) top = Math.max(top, mix(q[1], p[1], -q[0] / (p[0] - q[0]))); });   // the cup's top edge, where the arm comes in
  // ---------- the cups ----------
  if (S.fluff || S.teddy) {
    // a ball of tufts, and the little padded plate it sits on
    const seedOf = (i, j) => { const x = Math.sin(i * 127.1 + j * 311.7 + d.seed) * 43758.5; return x - Math.floor(x); };
    if (S.fluff) { each(move(ball(r * 0.86, r * 0.86, r * 0.42, 18, 8), [0, 0, 0.1]), 'main', { c: 60 });
      for (const [m, t, h] of [[15, 0.1, 0.2], [13, 0.5, 0.2], [10, 0.92, 0.18], [5, 1.28, 0.16]]) for (let i = 0; i < m; i++) { const a = (i + (t * 7 % 1)) / m * TAU + 0.3 * (seedOf(i, m) - 0.5), q = Math.cos(t), dr = [q * Math.cos(a), q * Math.sin(a), Math.sin(t) * 0.9], b = [r * 0.72 * dr[0], r * 0.72 * dr[1], 0.1 + r * 0.33 * Math.sin(t)], hh = h * (0.85 + 0.4 * seedOf(m, i)) * sz, droop = [0.05 * Math.cos(a * 3), -0.045, 0.03]; const F = frames([b, add(b, dr, hh * 0.55), add(add(b, dr, hh), droop)], [0, 0, 1]); each(skin(F.map((q, k) => circle([0.108, 0.078, 0.001][k] * sz, 3).map(([x, y]) => add(add(q.o, q.a, x), q.b, y))), { a: false, b: false }), 'main', { c: 80, l: 0.6 }); } }
    else { const cv = face('main'); cv.print(move(F0.ball(r * 0.6, r * 0.6, r * 0.16, 24, 10), [0, 0, 0.12 + r * 0.42]), 'inner', { l: 0.7 }); each(cv.lay(move(ball(r * 1.02, r * 1.02, r * 0.53), [0, 0, 0.12]), n => n[2] > 0.1), cv.cell, { c: 60 }); }
  } else {
    const oc = S.o ? o : o;
    if (S.foam) { const cv = face('pad', 2.2); cv.print(move(F0.cyl(r * 0.78, 0.05, 36, 0.012), [0, 0, 0.13]), 'main', { g: 1 }).print(move(F0.cyl(r * 0.44, 0.03, 30, 0.008), [0, 0, 0.165]), 'metal', { g: 2, l: 0.7 }); each(cv.lay(plate(o, [[0.82, -0.005], [1.05, 0.05], [0.98, 0.105], [0.82, 0.15], [0.44, 0.185]], { back: false }), n => n[2] > 0.4), cv.cell, { c: 60 }); }
    else if (S.donut) {
      each(cushion(), 'pad', { c: 60 }); each(move(cyl(r * 0.8, 0.09, 24, 0.012), [0, 0, 0.1]), 'band', { g: 1 });
      const cv = face('dough'); cv.print(xf(F0.ringOf(r * 0.66, r * 0.35, 56, 16), p => { const a = Math.atan2(p[1], p[0]), R = Math.hypot(p[0], p[1]), w = 0.025 * Math.sin(a * 7 + d.seed), z = Math.max(p[2], 0.02 + w), q = R > r * 0.66 ? 0.95 + w * 1.6 : 0.88 + w; return [p[0] / R * (r * 0.66 + (R - r * 0.66) * q), p[1] / R * (r * 0.66 + (R - r * 0.66) * q), 0.18 + z + 0.014]; }), 'main', { g: 1, l: 0.7 });
      for (let i = 0; i < 16; i++) { const a = i / 16 * TAU + 0.2, q = r * (0.56 + 0.2 * ((i * 7 % 5) / 5)), t = (i * 2.4) % PI; cv.print(place(F0.box(0.05, 0.02, 0.018, 0.006), [q * Math.cos(a), q * Math.sin(a), 0.5], [Math.cos(t), Math.sin(t), 0], [-Math.sin(t), Math.cos(t), 0]), ['sA', 'sB', 'sC'][i % 3], { l: 0.4, flat: 1 }); }
      each(cv.lay(move(ringOf(r * 0.66, r * 0.35, 14, 6), [0, 0, 0.18]), n => n[2] > 0.02), cv.cell, { g: 0, c: 70 });
    } else {
      each(cushion(), 'pad', { c: 60 });
      const domed = S.dome || dm, F = face('main'), shell = domed ? [[1, 0.1], [0.985, D * 0.62], [0.76, D * 1.06], [0.42, D * 1.26], ...(S.dome ? [[0.24, D * 1.27 + 0.05]] : [])] : [[1.02, 0.1], [1.02, D - 0.04], [0.93, D], ...(S.paw ? [[0.6, D + 0.05]] : [])];
      each(F.lay(plate(oc, shell, { back: false, tol: S.middle ? 0.013 : 0.007 }), n => n[2] > 0.3), F.cell, { g: 1, c: domed ? 60 : 46 });
      // a bright line round the shell, and the plate on its face
      if (S.glow) each(hoop(1.036, 0.128, 0.16), 'glow', { l: 0.5, c: 60 });
      else if (S.line && !dm && !S.dome && !S.knurl) each(hoop(1.034, 0.13, 0.153), 'metal', { g: 2, l: 0.4, c: 60 });
      if (S.knurl) { const W = TAU * r, cv = canvas({ w: W, h: 0.075, px: 90, base: 'main', back: 0 }); cv.draw((x, col, dd, T) => { const m = col('main'); for (let i = 0; i < 26; i++) { const u = i / 26 * W; x.fillStyle = '#1f1a17'; x.fillRect(u, 0, W / 26 * 0.42, 0.075); x.fillStyle = T.tint(m, 0.25); x.fillRect(u + W / 26 * 0.5, 0, W / 26 * 0.22, 0.075); } }); const q = hoop(1.05, 0.11, 0.19), n = simpO.length; each(lay(q, (p, uv, i) => [Math.abs((i % n) / n * 2 - 1), Math.floor(i / n), 0]), cv.cell, { g: 1, l: 0.8, c: 60 }); }
      if (!S.dome && !dm && !S.cut && !S.middle && !S.paw) { const k = capR, c2 = S.o ? oc : circle(r, 40), g = d.cap && d.cap.k === 'vinyl' ? 0 : 1; F.names.push('cap'); F.print(F0.plate(c2, [[k + 0.035, D - 0.012], [k + 0.03, D + 0.012], [k - 0.02, D + 0.022], [k - 0.04, D + 0.01]]), 'metal', { g: 2, l: 0.45 });
        F.draw((x, col, dd, T) => { const c = document.createElement('canvas'), m = r * F.w / r / 2, R = r * capR; c.width = c.height = 144; T.PAINT.cap(c.getContext('2d', { willReadFrequently: true }), 144, 144, dd); x.beginPath(); for (const q of scale2(c2, k - 0.035)) x.lineTo(m + q[0], m - q[1]); x.closePath(); x.save(); x.clip(); x.drawImage(c, m - R, m - R, 2 * R, 2 * R); x.restore(); x.strokeStyle = '#1f1a17'; x.lineWidth = 0.008; x.stroke(); if (g && k < 0.86 && !S.o) { x.strokeStyle = T.tint(col('main'), 0.62); x.lineCap = 'round'; x.lineWidth = 0.022; x.beginPath(); x.arc(m, m, r * (k + 1) / 2 + 0.006, PI * 1.12, PI * 1.36); x.stroke(); } }); }
      if (dm) F.print(F0.plate(oc, [[0.52, D * 1.14], [0.52, D * 1.22], [0.46, D * 1.32], [0.3, D * 1.38]]), 'second', { g: 1, l: 0.8 });
      if (S.dome) F.print(move(F0.cyl(r * 0.3, 0.05, 30, 0.012), [0, 0, D * 1.27]), 'metal', { g: 2, l: 0.8 }).print(move(F0.cyl(r * 0.16, 0.05, 24, 0.012), [0, 0, D * 1.27 + 0.03]), 'second', { g: 1, l: 0.6 });
      if (S.middle) { each(move(ball(r * 0.42, r * 0.42, 0.09, 9, 4), [0, 0, D]), 'second', { g: 1 }); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + PI / 2; F.print(aim(F0.box(0.022, 0.13, 0.016, 0.006), [r * 0.68 * Math.cos(a), r * 0.68 * Math.sin(a), D + 0.002], [0, 0, 1], [Math.cos(a), Math.sin(a), 0]), 'second', { l: 0.4 }); } }
      if (S.cut) { F.print(F0.plate(circle(r, 8, r, PI / 8), [[0.86, D - 0.01], [0.86, D + 0.02], [0.78, D + 0.026]]), 'metal', { g: 2, l: 0.8 }); each(move(gem(circle(r * 0.74, 8, r * 0.74, PI / 8), 0.3), [0, 0, D + 0.02]), 'stone', { g: 3, c: 5, l: 0.8 }); }
      if (S.paw) { F.print(F0.plate(oc, [[0.86, D - 0.01], [0.86, D + 0.01], [0.8, D + 0.022], [0.4, D + 0.03]]), 'main', { l: 0.5 }).print(move(F0.ball(r * 0.36, r * 0.29, 0.05, 30, 12), [0, -r * 0.2, D + 0.03]), 'second', { g: 1, l: 0.8 }); for (const [a, b, q] of [[-0.46, 0.13, 0.13], [-0.17, 0.4, 0.145], [0.17, 0.4, 0.145], [0.46, 0.13, 0.13]]) F.print(move(F0.ball(r * q, r * q * 1.2, 0.04, 20, 10), [a * r, b * r, D + 0.03]), 'second', { g: 1, l: 0.8 }); }
      if (S.bolt) for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + PI / 6; F.print(move(F0.cyl(0.03, 0.03, 6, 0.006), [r * 0.93 * Math.cos(a), r * 0.93 * Math.sin(a), D + 0.004]), 'metal', { g: 2, l: 0.6 }); }
    }
  }
  function cushion() { const oc = S.o && !S.cut ? o : circle(r, 28); return plate(oc, [[0.62, -0.006], [0.94, -0.004], [1.025, 0.05], [0.95, 0.1]], { back: false, tol: S.middle ? 0.016 : undefined }); }

  // ---------- the band ----------
  const style = S.band || 'pad', bw = { pad: 0.17, wide: 0.23, rails: 0.17, wire: 0.05, slim: 0.12 }[style] * mix(1, sz, 0.6) * (1 + (d.bw || 0) / 100), c0 = [0, (cups[0].o[1] + cups[1].o[1]) / 2, (cups[0].o[2] + cups[1].o[2]) / 2], e2 = [0, 1, 0], n = [0, 0, -1];
  const all = taut(H.loop(c0, e2, bw / 2 + 0.02, true)), bare = taut(H.loop(c0, e2, bw / 2 + 0.02, false)), R = all.map((q, i) => Math.min(q, bare[i] + 0.17)), padT = style === 'pad' || style === 'wide' ? 0.055 : style === 'rails' ? 0.05 : 0.0, bt = { pad: 0.045, wide: 0.05, rails: 0.03, wire: 0.022, slim: 0.05 }[style];
  const inX = S.fluff || S.teddy ? 0.1 : S.foam ? 0.17 : D * 0.6, X = (cups[0].x0 + cups[1].x0) / 2 + inX, Y = around(R, 0) + padT + bt / 2 - 0.014;
  let e = 2; const arch = (t, k = e) => [X * Math.sign(Math.sin(t)) * Math.abs(Math.sin(t)) ** (2 / k), Y * Math.abs(Math.cos(t)) ** (2 / k)];
  for (; e < 3.6; e += 0.1) { let ok = true; for (let i = 1; i < 30 && ok; i++) { const [x, y] = arch(i / 30 * PI / 2 * 0.86), a = Math.atan2(x, y); if (Math.hypot(x, y) < Math.max(around(R, a), around(R, -a)) + padT * (i < 18 ? 1 : 0.5) + bt / 2 - 0.02) ok = false; } if (ok) break; }
  // how low the band comes: down to where the arms of the cups take over
  const low = S.fluff || S.teddy ? 0.02 : top + (style === 'wire' ? 0.06 : 0.13) * sz, tEnd = (() => { for (let i = 60; i > 0; i--) { const t = i / 60 * PI / 2; if (arch(t)[1] >= low) return t; } return 0.6; })();
  const P = (a, b, m, dr = 0) => Array.from({ length: m + 1 }, (_, i) => { const t = mix(a, b, i / m), [x, y] = arch(t), q = arch(t + 0.01), tx = [q[0] - x, q[1] - y], l = Math.hypot(...tx) || 1, nx = tx[1] / l, ny = -tx[0] / l, s = nx * x + ny * y < 0 ? -1 : 1; return { o: add(c0, [x + nx * s * dr, y + ny * s * dr, 0]), a: [nx * s, ny * s, 0], b: [0, 0, 1], t: [tx[0] / l, tx[1] / l, 0] }; });
  const strapSec = (w, t) => [[t / 2, w / 2], [-t / 2, w / 2], [-t / 2, -w / 2], [t / 2, -w / 2]], T_ = (F, tol = 0.006) => thin(F, tol), bandUV = p => [0.5 + (Math.atan2(p[0], p[1] - c0[1])) / (tEnd * 2.1), 0.5 + (p[2] - c0[2]) / bw];
  if (style === 'wire') { for (const z of [0.018, -0.018]) K.add(tube(P(-tEnd, tEnd, 30).map(q => add(q.o, [0, 0, z])), 0.011, 6), 'metal', { g: 2, l: 0.6 }); for (const s of [1, -1]) K.add(sweep(P(s * tEnd * 0.8, s * tEnd * 1.0, 1), strapSec(0.075, 0.045)), 'main', { g: 1, l: 0.8 }); }
  else if (style === 'rails') { for (const z of [0.062, -0.062]) K.add(tube(P(-tEnd, tEnd, 32, 0.012).map(q => add(q.o, [0, 0, z * sz])), 0.02, 7), S.mic === 2 ? 'metal' : 'main', { g: S.mic === 2 ? 2 : 1 }); { const Q = P(-tEnd * 0.74, tEnd * 0.74, 26, -padT * 0.5 + 0.004), I = mainPoints(Q.map(q => q.o), 0.009); K.add(sweep(I.map(i => Q[i]), k => strapSec(bw * 1.15 * (0.72 + 0.28 * Math.sin(PI * cl(I[k] / 26, 0.08, 0.92))), padT * 0.8)), 'band', { c: 40 }); } for (const s of [1, -1]) K.add(sweep(P(s * tEnd * 0.9, s * tEnd, 1, 0.008), strapSec(0.2 * sz, 0.06)), 'second', { g: 1 }); }
  else { const slim = style === 'slim';
    K.add(lay(sweep(T_(P(-tEnd, tEnd, 34)), strapSec(bw, bt)), bandUV), slim ? 'band' : { at: 'band' }, { g: slim ? 0 : d.pat ? 0 : 1, c: 50 });
    // the soft pad under it, its seams drawn
    if (!slim) { const N = 45, Q = P(-tEnd * 0.66, tEnd * 0.66, N, -(bt + padT) / 2 + 0.006), I = [...new Set([...mainPoints(Q.map(q => q.o), 0.009), 2, N - 2])].sort((a, b) => a - b), cv = canvas({ w: 1.6, h: 0.05, px: 150, base: 'bandIn', back: 0 }); cv.draw((x, col, dd, T) => { const c = col('bandIn'); x.fillStyle = T.lum(c) < 0.14 ? T.tint(c, 0.2) : T.shade(c, 0.2); for (let i = 1; i < 9; i++) x.fillRect(i / 9 * 1.6 - 0.013, 0, 0.026, 0.05); });
      K.add(lay(sweep(I.map(i => Q[i]), k => { const t = I[k] / N, ed = ss(0, 0.05, Math.min(t, 1 - t)); return strapSec(bw * 0.86 * (0.7 + 0.3 * ed), padT * 0.94 * (0.5 + 0.5 * ed)); }), (p, uv, j) => [I[Math.floor(j / 4)] / N, 0.5, 0]), cv.cell, { c: 40 });
      for (const s of [1, -1]) K.add(sweep(P(s * tEnd * 0.86, s * tEnd, 1), strapSec(bw + 0.022, bt + 0.026)), 'second', { g: 1 }); } }
  // ---------- the arms from the band to the cups ----------
  const block = canvas({ w: 0.17 * sz, h: 0.13, px: 190, base: 'second' }); block.print(move(F0.cyl(0.033, 0.02, 20, 0.006), [0, 0.02, 0.05]), 'metal', { g: 2, l: 0.6 });
  for (const c of cups) { const E = P(c.sg * tEnd, c.sg * tEnd * 1.001, 1)[0], at = (x, y, z) => add(add(add(c.o, c.X, x), c.Y, y), c.n, z), sty = S.yoke || 'fork';
    if (sty === 'none') { const m = at(0, 0, 0.1); K.add(sweep(frames([add(E.o, E.t, -0.02 * c.sg), m], [0, 0, 1]), strapSec(bt * 0.9, bw * 0.9)), 'band', {}); continue; }
    const z0 = sty === 'fork' ? D * 0.56 : S.foam ? 0.13 : D * 0.5, yT = sty === 'fork' ? top + 0.075 : top - 0.02, foot = at(0, yT, z0), dir = norm(sub(foot, E.o)), start = add(E.o, dir, -0.05);
    if (sty === 'wire') { K.add(tube([start, foot, at(0, S.foam ? r * 0.3 : top - 0.06, S.foam ? 0.165 : z0 + 0.02)], 0.016, 7), 'metal', { g: 2, l: 0.6 }); if (S.dome) { K.add(place(box(0.1, 0.07, 0.07), at(0, top + 0.01, z0), c.X, c.Y, c.n), 'second', { g: 1 }); K.add(tube(curve([at(-r * 0.93, 0, z0 * 1.1), at(-r * 0.8, r * 0.95, z0 * 1.1), at(0, top + 0.03, z0 * 1.1), at(r * 0.8, r * 0.95, z0 * 1.1), at(r * 0.93, 0, z0 * 1.1)], 16), 0.016, 7), 'metal', { g: 2, l: 0.6 }); } continue; }
    // the steel slider with its notches
    const w = 0.085 * sz, F = frames([start, foot], c.X), up2 = norm(sub(foot, start)); 
    const L = len(sub(foot, start)), cv = canvas({ w, h: L, px: 170, base: 'metal', back: 0, map: p => [cl(dot(sub(p, start), F[0].a) + w / 2, 0, w), cl(dot(sub(p, start), up2), 0, L)] }), L0 = len(sub(foot, E.o)); cv.draw((x, col) => { x.fillStyle = '#26242b'; for (let k = 0.3; k < 0.95; k += Math.max(0.24, 0.03 / L0)) x.fillRect(w * 0.2, L - L0 + k * L0 - 0.008, w * 0.6, 0.016); void col; });
    K.add(cv.lay(sweep(F, [[w / 2, 0.012], [-w / 2, 0.012], [-w / 2, -0.012], [w / 2, -0.012]])), cv.cell, { g: 2, l: 0.8 });
    if (sty === 'fork') { const rr = r + 0.05, Q0 = Array.from({ length: 19 }, (_, i) => { const t = PI * i / 18; const ox = S.o ? Math.max(...o.map(q => q[0])) + 0.05 : rr, oy = top + 0.055; return at(ox * Math.cos(t), oy * Math.sin(t) ** (S.o && S.cup === 'boxy' ? 0.5 : 1), z0); }); const I = mainPoints(Q0, 0.009), Q = I.map(i => Q0[i]), e = Q.length - 1; K.add(sweep(Q.map((q, i) => { const t = norm(sub(Q[Math.min(e, i + 1)], Q[Math.max(0, i - 1)])); return { o: q, t, a: norm(cross(c.n, t)), b: c.n }; }), i => strapSec(mix(0.05, 0.085, Math.sin(PI * I[i] / 18)), 0.032)), 'second', { g: 1 }); for (const s of [1, -1]) K.add(aim(cyl(0.038, 0.05, 12, 0.008), at(s * (rr - 0.012), 0, z0), mul(c.X, s)), 'metal', { g: 2, l: 0.6 }); K.add(place(box(0.13 * sz, 0.07, 0.055), at(0, top + 0.07, z0), c.X, c.Y, c.n), 'second', { g: 1 }); }
    else K.add(place(block.lay(box(0.17 * sz, 0.13, 0.09, 0.022)), at(0, top + 0.0, z0), c.X, c.Y, c.n), block.cell, { g: 1 });
  }
  // ---------- what sits on top ----------
  const spot = t => { const q = P(t, t + 0.001, 1)[0]; return { o: add(q.o, q.a, bt / 2 - 0.006), y: q.a, x: q.t }; };
  const ears = (t, fn) => { for (const s of [1, -1]) { const q = spot(s * t); fn(q, s, (sh, cell, o) => K.add(place(sh, q.o, mul(q.x, 1), q.y, cross(q.x, q.y)), cell, o)); } };
  if (S.top === 'cat') ears(0.56, (q, s, put) => { const T = (w, h, dz, z) => loft([[1, 0], [0.62, h * 0.55], [0.12, h]].map(([k, y]) => rrect(w * k, dz * mix(1, 0.5, y / h), 0.026 * k, 1).filter((_, i, A) => A.length < 5 || 1).map(a => [a[0] - 0.03 * s * y / h, y, a[1] + z]))), cv = canvas({ w: 0.34 * sz, h: 0.31 * sz, cy: 0.155 * sz, px: 190, base: 'main' }); cv.print(T(0.18 * sz, 0.21 * sz, 0.06, 0.052), 'second', { l: 0.6 }); put(cv.lay(T(0.3 * sz, 0.31 * sz, 0.12, 0)), cv.cell, { g: 1, c: 46 }); });
  if (S.top === 'horn') ears(0.5, (q, s) => { const c = curve([q.o, add(q.o, [s * 0.05, 0.12, 0]), add(q.o, [s * 0.03, 0.24, 0.02]), add(q.o, [-s * 0.045, 0.33, 0.05])], 10); K.add(tube(c, t => mix(0.085, 0.008, t ** 0.8) * sz, 10), 'main', { g: 1 }); K.add(aim(ringOf(0.088 * sz, 0.02, 16, 6), add(q.o, q.y, 0.02), q.y), 'metal', { g: 2, l: 0.6 }); });
  if (S.top === 'bunny') ears(0.3, (q, s, put) => { const lop = s < 0 && d.seed % 2, h = 0.62 * sz, path = curve([[0, 0, 0], [0.02 * s, h * 0.4, 0], [0.05 * s, h * 0.78, 0.01], lop ? [0.17 * s, h * 0.84, 0.05] : [0.07 * s, h, 0.02]], 14), F = frames(path, [1, 0, 0]), W = t => 0.045 + 0.075 * Math.sin(PI * cl(t * 0.86 + 0.1)) ** 0.8; const F2 = F.slice(2, 12).map(f => ({ ...f, o: add(f.o, f.b, (f.b[2] > 0 ? 1 : -1) * 0.02) })), cv = canvas({ w: 0.42 * sz, h: 0.68 * sz, cx: 0.04 * s * sz, cy: 0.31 * sz, px: 150, base: 'main' }); cv.print(F0.sweep(F2, (i, t) => superE(W((i + 2) / 14) * 0.55 * sz * (0.5 + 0.5 * Math.sin(PI * cl(t, 0.1, 0.9))), 0.022, 2.2, 10)), 'second', { l: 0.6 }); const I = lop ? [0, 3, 6, 9, 11, 12, 13, 14] : [0, 3, 6, 9, 12, 14]; put(cv.lay(sweep(I.map(i => F[i]), k => superE(W(I[k] / 14) * sz, 0.036, 2.4, 6)), n => n[2] > 0.2), cv.cell, { g: 1, c: 60 }); });
  if (S.top === 'bear') ears(0.62, (q, s, put) => { const cv = canvas({ w: 0.29 * sz, h: 0.29 * sz, cy: 0.085 * sz, px: 190, base: 'main' }); cv.print(move(F0.plate(circle(0.085 * sz, 30), [[1, 0.03], [1, 0.05], [0.88, 0.058]]), [0, 0.085 * sz, 0]), 'second', { l: 0.7, flat: 1 }); put(cv.lay(move(plate(circle(0.137 * sz, 20), [[1, -0.04], [1, 0.03], [0.82, 0.05]]), [0, 0.085 * sz, 0])), cv.cell, { g: 1, c: 60 }); });
  if (S.top === 'frog') ears(0.46, (q, s, put) => { const cv = canvas({ w: 0.28 * sz, h: 0.28 * sz, cy: 0.09 * sz, px: 200, base: 'main' }); cv.print(move(F0.ball(0.092 * sz, 0.092 * sz, 0.05, 26, 10), [0, 0.1 * sz, 0.085 * sz]), 'white', { g: 0, l: 0.8, flat: 1 }).print(move(F0.ball(0.05 * sz, 0.055 * sz, 0.03, 20, 10), [0, 0.1 * sz, 0.122 * sz]), 'dark', { g: 1, l: 0.3 }); put(cv.lay(move(ball(0.13 * sz, 0.125 * sz, 0.125 * sz, 10, 6), [0, 0.09 * sz, 0]), n => n[2] > 0.1), cv.cell, { g: 1 }); });
  if (S.top === 'antenna') ears(0.5, (q, s) => { const b = add(q.o, [0.13 * s, 0.27, 0]); K.add(aim(cone(0.055, 0.03, 0.06, 12), q.o, q.y), 'second', { g: 1 }); K.add(tube([add(q.o, q.y, 0.03), b], 0.013, 6), 'metal', { g: 2, l: 0.6 }); K.add(move(ball(0.055, 0.055, 0.055, 12, 8), b), 'glow', { g: 1 }); });
  if (S.top === 'bow') { const q = spot(d.seed % 3 ? -0.62 : 0), put = (s, cell, o2) => K.add(place(s, add(q.o, q.y, 0.03), q.x, q.y, cross(q.x, q.y)), cell, o2), lobe = s => loft([0, 0.3, 0.6, 0.9, 1].map(t => { const x = s * mix(0.02, 0.27, t) * sz, h = mix(0.045, 0.15, Math.sin(PI * t * 0.62) ** 0.9) * (t > 0.9 ? 0.86 : 1) * sz, w = mix(0.035, 0.065, Math.sin(PI * t * 0.7)); return superE(w, h, 2.8, 8).map(([a, b]) => [x, b + 0.05 * t, a + 0.03]); }));
    for (const s of [1, -1]) { put(lobe(s), 'second', { g: 0, c: 50 }); put(loft([[0, 0.05], [0.5, 0.07], [1, 0.1]].map(([t, w]) => [[w * sz / 2, 0.015], [-w * sz / 2, 0.015], [-w * sz / 2, -0.015], [w * sz / 2, -0.015]].map(([a, b]) => [s * (0.05 + 0.1 * t) * sz + a, -0.16 * t * sz, b + 0.06 + 0.02 * t]))), 'second', { c: 40 }); } put(place(box(0.085 * sz, 0.12 * sz, 0.12, 0.024), [0, 0.0, 0.035]), 'main', { g: 1 }); }
  // ---------- the microphone ----------
  if (S.mic) { const c = cups[1], at = (x, y, z) => add(add(add(c.o, c.X, x), c.Y, y), c.n, z), f = Math.sign(c.X[2]) || 1, m = [c.o[0] * 0.5, H.eye.y - 0.32, H.eye.z + 0.15], a = at(f * r * 0.5, -r * 0.45, D * 0.55), P2 = curve([a, at(f * r * 1.15, -r * 0.7, D * 0.62), [c.o[0] * 0.98, m[1] + 0.02, H.eye.z * 0.72], m], 18);
    K.add(aim(cyl(0.075, 0.07, 16, 0.014), at(f * r * 0.62, -r * 0.5, D * 0.6), c.n), 'second', { g: 1 }); K.add(tube(P2, S.mic === 2 ? 0.013 : 0.02, 7), S.mic === 2 ? 'metal' : 'dark', { g: S.mic === 2 ? 2 : 1, l: 0.7 }); const t = norm(sub(P2[18], P2[16])); K.add(aim(ball(0.055, 0.055, 0.085, 14, 8), add(m, t, 0.05), t), 'pad2', { c: 60 }); K.add(aim(cyl(0.042, 0.035, 12, 0.008), add(m, t, -0.02), t), 'second', { g: 1, l: 0.6 }); }
  d.cols.pad2 = d.cols.pad2 || '#2c2a33'; d.cols.white = '#ffffff';
  out.press.push({ kind: 'loop', c: c0, e2, n, half: bw / 2, R: Array.from(R), from: -Math.max(tEnd, PI / 2 - 0.45), to: Math.max(tEnd, PI / 2 - 0.45) });
  out.low = cups[0].o[1] - r;   // how low the cups come: earrings hang below
  for (const c of cups) out.press.push({ kind: 'disc', o: c.o, n: c.n, r: r * 0.98 });
  return out;
}
