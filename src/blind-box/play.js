/* =====================================================================
   PLAY: BLIND BOX SIMULATOR (src/blind-box/play.js; build.py puts it at the top of the script block "lobby"). December 2026.
   You walk about an island with five zones, each with its own place so one thing is on screen at a time (BB.L, the island in map.js):
     Box Bar        a tower of boxes for each series. Open one: the camera comes in close, tap to shake it (it rattles, and the
                    light that leaks out takes the colour of what's inside), tap again, tap to tear it open, the piece rises and turns.
     Collection     a shelf unit of 12 cubbies per series. What you have stands there, turning; what you don't is a dark shape.
     My Shop        stock your tables with boxes (wholesale), customers walk in, take one, pay at the till; collect the coins.
                    Unlock tables, a bigger sign brings customers sooner.
     Charm Rain     30 seconds: charms fall from the sky (their shadows show where), run to catch them, miss the orange spikes.
     Free gift      one free box a day.
   Coins come only from play. No real money, no accounts: everything is kept in this browser (localStorage 'grug.blindbox.v2').
   The prizes are pieces from the Grug Accessory Generator, baked into the page (bb/pieces.bin, bb/<series>-<nn>.webp; see
   src/blind-box/pieces/). The interface is the Grug Digital brand kit (grug.css), dark theme, in the DOM block #bb.
   Test handle: window.GrugBlindBox (state, give, open, rain, go).
   ===================================================================== */
const PLAY = (() => {
'use strict';
const L = BB.L, SER = BB.SERIES, PR = BB.PRICE, RAR = BB.RAR;
const $ = id => document.getElementById(id);
const now = () => performance.now() / 1000;
const today = () => { const d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };
const ease = k => 1 - Math.pow(1 - clamp(k, 0, 1), 3), back = k => { k = clamp(k, 0, 1); const c = 1.7; return 1 + (c + 1) * Math.pow(k - 1, 3) + c * Math.pow(k - 1, 2); };
let YY = 16;   // the island's floor (LOBBY.Y), read at start

/* ---------------- the save ---------------- */
const KEY = 'grug.blindbox.v2';
const fresh = () => ({ v: 2, coins: PR.start, own: {}, done: {}, pity: {}, since: {}, opened: 0, best: 0, daily: '', shop: { open: [1, 0, 0, 0], stock: [0, 0, 0, 0], till: 0, sign: 0, sold: 0 } });
let S = fresh();
try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.v === 2) S = Object.assign(fresh(), s, { shop: Object.assign(fresh().shop, s.shop || {}) });
  else { const o = JSON.parse(localStorage.getItem('grug.blindbox.v1')); if (o && typeof o.coins === 'number') S.coins = Math.max(PR.start, o.coins | 0); } } catch (e) {}
let saveT = 0; const save = () => { clearTimeout(saveT); saveT = setTimeout(() => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }, 250); };
const owned = (sid, i) => ((S.own[sid] || {})[i] | 0);
const haveN = sid => Object.keys(S.own[sid] || {}).length;

/* ---------------- sound: a few soft synth sounds on the engine's AudioContext (AC), nothing loud ---------------- */
const SFX = (() => {
  let bus = null;
  const ok = () => typeof AC !== 'undefined' && AC && AC.state === 'running' && opts.sound !== false && !document.hidden;
  const out = () => { if (!bus) { bus = AC.createGain(); bus.gain.value = 0.7; bus.connect(AC.destination); } return bus; };
  function tone(type, f0, f1, at, dur, v, attack) {
    const t = AC.currentTime + (at || 0), o = AC.createOscillator(), g = AC.createGain(); o.type = type;
    o.frequency.setValueAtTime(f0, t); if (f1 && f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + (attack || 0.008)); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(out()); o.start(t); o.stop(t + dur + 0.05); }
  function hiss(at, dur, v, type, f0, f1, q) {
    if (typeof NOISE === 'undefined' || !NOISE) return; const t = AC.currentTime + (at || 0), s = AC.createBufferSource(), f = AC.createBiquadFilter(), g = AC.createGain();
    s.buffer = NOISE; f.type = type; f.Q.value = q || 0.8; f.frequency.setValueAtTime(f0, t); if (f1) f.frequency.exponentialRampToValueAtTime(f1, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(out()); s.start(t, Math.random() * 0.5); s.stop(t + dur + 0.05); }
  const note = n => 440 * Math.pow(2, (n - 69) / 12);
  const play = f => { try { if (ok()) f(); } catch (e) {} };
  return {
    tap: () => play(() => tone('sine', 560, 420, 0, 0.07, 0.05)),
    thump: () => play(() => { tone('sine', 150, 55, 0, 0.22, 0.28); hiss(0, 0.09, 0.07, 'lowpass', 700); }),
    rattle: (r, k) => play(() => { const n = 6 + k * 2; for (let i = 0; i < n; i++) { const at = i * 0.055 + Math.random() * 0.02;
      if (r === 'secret') { tone('sine', 120 + Math.random() * 40, 70, at, 0.12, 0.16); hiss(at, 0.05, 0.05, 'bandpass', 900, 0, 2); }
      else hiss(at, 0.035, r === 'rare' ? 0.09 : 0.12, 'bandpass', 2600 + Math.random() * 1600, 0, 3);
      if (r !== 'common' && i % 2) tone('sine', note(88 + (Math.random() * 7 | 0)), 0, at, 0.25, r === 'secret' ? 0.035 : 0.05); } }),
    rip: () => play(() => { hiss(0, 0.32, 0.18, 'highpass', 700, 5200, 0.7); tone('sine', 240, 820, 0.26, 0.12, 0.2); }),
    reveal: r => play(() => { const seq = r === 'secret' ? [72, 76, 79, 84, 88, 91] : r === 'rare' ? [72, 76, 79, 84] : [76, 83];
      seq.forEach((n, i) => { tone('triangle', note(n), 0, i * (r === 'secret' ? 0.09 : 0.08), r === 'secret' ? 0.9 : 0.6, 0.09); tone('sine', note(n + 12), 0, i * 0.08 + 0.01, 0.4, 0.03); });
      if (r === 'secret') for (let i = 0; i < 10; i++) tone('sine', note(96 + (Math.random() * 12 | 0)), 0, 0.5 + i * 0.07, 0.3, 0.025); }),
    coin: (v) => play(() => { tone('square', 1568, 1568, 0, 0.06, 0.025 * (v || 1)); tone('square', 2093, 2093, 0.06, 0.16, 0.025 * (v || 1)); tone('sine', 2093, 0, 0.06, 0.3, 0.05 * (v || 1)); }),
    gem: k => play(() => { const n = 79 + Math.min(14, k); tone('sine', note(n), 0, 0, 0.18, 0.08); tone('triangle', note(n + 7), 0, 0.04, 0.2, 0.04); }),
    bad: () => play(() => { tone('sine', 110, 45, 0, 0.3, 0.3); hiss(0, 0.15, 0.08, 'lowpass', 400); }),
    deny: () => play(() => tone('sine', 300, 220, 0, 0.12, 0.06)),
    win: () => play(() => [72, 76, 79, 84, 79, 84].forEach((n, i) => tone('triangle', note(n), 0, i * 0.1, 0.35, 0.08))),
    complete: () => play(() => [60, 64, 67, 72, 76, 79, 84].forEach((n, i) => { tone('triangle', note(n), 0, i * 0.08, 0.7, 0.08); tone('sine', note(n + 12), 0, i * 0.08, 0.5, 0.03); })),
  };
})();

/* ---------------- meshes made here: the boxes, coins, charms, spikes, stars ---------------- */
const G = {};   // mesh ids and textures, made at start
function geo() { const g = { P: [], N: [], T: [], I: [] }; return g; }
function quadF(g, a, b, c, d, n, uv) {   // four corners anticlockwise from outside, uv [u0, v0, u1, v1] of the picture
  const k = g.P.length / 3; for (const p of [a, b, c, d]) { g.P.push(p[0], p[1], p[2]); g.N.push(n[0], n[1], n[2]); }
  g.T.push(uv[0], uv[3], uv[2], uv[3], uv[2], uv[1], uv[0], uv[1]); g.I.push(k, k + 1, k + 2, k, k + 2, k + 3); }
function cuboid(g, w, h, d, y0, uvSide, uvTop, uvBot) {   // a box from y0 up, centred on x and z
  const x = w / 2, z = d / 2, y1 = y0 + h;
  quadF(g, [-x, y0, z], [x, y0, z], [x, y1, z], [-x, y1, z], [0, 0, 1], uvSide); quadF(g, [x, y0, -z], [-x, y0, -z], [-x, y1, -z], [x, y1, -z], [0, 0, -1], uvSide);
  quadF(g, [x, y0, z], [x, y0, -z], [x, y1, -z], [x, y1, z], [1, 0, 0], uvSide); quadF(g, [-x, y0, -z], [-x, y0, z], [-x, y1, z], [-x, y1, -z], [-1, 0, 0], uvSide);
  quadF(g, [-x, y1, z], [x, y1, z], [x, y1, -z], [-x, y1, -z], [0, 1, 0], uvTop); quadF(g, [-x, y0, -z], [x, y0, -z], [x, y0, z], [-x, y0, z], [0, -1, 0], uvBot);
}
function tri(g, a, b, c) { const k = g.P.length / 3, ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
  let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; const l = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1; nx /= l; ny /= l; nz /= l;
  for (const p of [a, b, c]) { g.P.push(p[0], p[1], p[2]); g.N.push(nx, ny, nz); g.T.push(0.5, 0.5); } g.I.push(k, k + 1, k + 2); }
function octa(g, cx, cy, cz, rx, ry, rz, ax) {   // a diamond; ax: which axis is long
  const V = [[rx, 0, 0], [-rx, 0, 0], [0, ry, 0], [0, -ry, 0], [0, 0, rz], [0, 0, -rz]].map(v => [v[0] + cx, v[1] + cy, v[2] + cz]);
  const F = [[4, 0, 2], [0, 5, 2], [5, 1, 2], [1, 4, 2], [0, 4, 3], [5, 0, 3], [1, 5, 3], [4, 1, 3]]; for (const f of F) tri(g, V[f[0]], V[f[1]], V[f[2]]); }
function coinGeo(g, r, t) { const n = 18; for (let i = 0; i < n; i++) { const a = i / n * TAU, b = (i + 1) / n * TAU, A = [Math.cos(a) * r, 0, Math.sin(a) * r], Bv = [Math.cos(b) * r, 0, Math.sin(b) * r];
  tri(g, [0, t, 0], [Bv[0], t, Bv[2]], [A[0], t, A[2]]); tri(g, [0, 0, 0], [A[0], 0, A[2]], [Bv[0], 0, Bv[2]]);
  tri(g, [A[0], 0, A[2]], [A[0], t, A[2]], [Bv[0], t, Bv[2]]); tri(g, [A[0], 0, A[2]], [Bv[0], t, Bv[2]], [Bv[0], 0, Bv[2]]); } }
function starGeo(g, R, r, t) { const pts = []; for (let i = 0; i < 10; i++) { const a = PI / 2 + i / 10 * TAU, k = i & 1 ? r : R; pts.push([Math.cos(a) * k, Math.sin(a) * k]); }
  for (let i = 0; i < 10; i++) { const a = pts[i], b = pts[(i + 1) % 10]; tri(g, [0, 0, t], [a[0], a[1], t * 0.4], [b[0], b[1], t * 0.4]); tri(g, [0, 0, -t], [b[0], b[1], -t * 0.4], [a[0], a[1], -t * 0.4]);
    tri(g, [a[0], a[1], t * 0.4], [a[0], a[1], -t * 0.4], [b[0], b[1], -t * 0.4]); tri(g, [a[0], a[1], t * 0.4], [b[0], b[1], -t * 0.4], [b[0], b[1], t * 0.4]); } }
const toMesh = g => GFX.mesh({ P: new Float32Array(g.P), N: new Float32Array(g.N), T: new Float32Array(g.T), I: new Uint32Array(g.I) });
const cnv = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
function rrect(x, a, b, w, h, r) { x.beginPath(); x.moveTo(a + r, b); x.arcTo(a + w, b, a + w, b + h, r); x.arcTo(a + w, b + h, a, b + h, r); x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + w, b, r); x.closePath(); }
function shade(hex, f) { const n = parseInt(hex.slice(1), 16), ch = s => { const v = (n >> s) & 255; return Math.round(f < 0 ? v * (1 + f) : v + (255 - v) * f); }; return 'rgb(' + [16, 8, 0].map(ch).join(',') + ')'; }
// a box's picture, 256 x 256: the side (left top), the lid's top (right top), the lid's side (right bottom), the bottom (left bottom)
function boxArt(hex, on, mark, ribbon) {
  const c = cnv(256, 256), x = c.getContext('2d');
  x.fillStyle = hex; x.fillRect(0, 0, 256, 256);
  x.fillStyle = shade(hex, 0.22); x.fillRect(128, 0, 128, 128); x.fillStyle = shade(hex, -0.18); x.fillRect(128, 128, 128, 128); x.fillStyle = shade(hex, -0.3); x.fillRect(0, 128, 128, 128);
  x.globalAlpha = 0.09; x.fillStyle = on; for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) if ((i + j) & 1) x.fillRect(4 + i * 16, 4 + j * 16, 4, 4); x.globalAlpha = 1;   // a faint pixel pattern, as the kit's covers have
  if (ribbon) { x.fillStyle = ribbon; x.fillRect(54, 0, 20, 128); x.fillRect(128 + 54, 0, 20, 128); x.fillRect(128, 54, 128, 20); x.fillRect(128 + 54, 128, 20, 128); }
  if (mark) { x.save(); x.translate(64, 66); x.rotate(-4 * PI / 180); x.fillStyle = '#ffffff'; rrect(x, -30, -30, 60, 60, 9); x.fill();
    x.fillStyle = '#1F1A17'; x.font = '700 50px Fredoka, ui-rounded, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(mark, 0, 3); x.restore();
    x.save(); x.translate(192, 64); x.rotate(-4 * PI / 180); x.fillStyle = '#ffffff'; rrect(x, -22, -22, 44, 44, 7); x.fill(); x.fillStyle = '#1F1A17'; x.font = '700 36px Fredoka, ui-rounded, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(mark, 0, 2); x.restore(); }
  return c;
}
const UV = { side: [0.01, 0.01, 0.49, 0.49], top: [0.51, 0.01, 0.99, 0.49], lid: [0.51, 0.51, 0.99, 0.99], bot: [0.01, 0.51, 0.49, 0.99] };
const BOX = { w: 0.5, h: 0.42, lid: 0.1, lw: 0.54 }, OS = 1.35;   // OS: how big the box you open is, next to the ones on the shelves
function makeMeshes() {
  let g = geo(); cuboid(g, BOX.w, BOX.h, BOX.w, 0, UV.side, UV.bot, UV.bot); G.body = toMesh(g);
  g = geo(); cuboid(g, BOX.lw, BOX.lid, BOX.lw, 0, UV.lid, UV.top, UV.lid); G.lid = toMesh(g);
  g = geo(); coinGeo(g, 0.13, 0.035); G.coin = toMesh(g);
  g = geo(); octa(g, 0, 0, 0, 0.17, 0.26, 0.17); G.gem = toMesh(g);
  g = geo(); octa(g, 0, 0, 0, 0.42, 0.09, 0.09); octa(g, 0, 0, 0, 0.09, 0.42, 0.09); octa(g, 0, 0, 0, 0.09, 0.09, 0.42); octa(g, 0, 0, 0, 0.2, 0.2, 0.2); G.spike = toMesh(g);
  g = geo(); starGeo(g, 0.34, 0.15, 0.07); G.star = toMesh(g);
  const white = cnv(4, 4), wx = white.getContext('2d'); wx.fillStyle = '#fff'; wx.fillRect(0, 0, 4, 4); G.white = LOBBY.texture(white, true);
  G.box = SER.map(s => LOBBY.texture(boxArt(s.hex, s.on, '?'), true));
  G.gift = LOBBY.texture(boxArt('#9BE338', '#1F1A17', null, '#FFFFFF'), true);
  g = geo(); quadF(g, [-0.5, -0.25, 0], [0.5, -0.25, 0], [0.5, 0.25, 0], [-0.5, 0.25, 0], [0, 0, 1], [0, 0, 1, 1]); G.quad = toMesh(g);
  G.poster = SER.map(s => LOBBY.texture(poster(s), true));
}
// a series' poster, 512 x 256: its colour, the kit's faint pixel pattern, its name in Fredoka, a "?" sticker (a cover card, as the brand kit has them)
function poster(s) {
  const c = cnv(512, 256), x = c.getContext('2d'); x.fillStyle = s.hex; x.fillRect(0, 0, 512, 256);
  x.globalAlpha = 0.07; x.fillStyle = s.on; for (let j = 0; j < 16; j++) for (let i = 0; i < 32; i++) if ((i + j) % 3 === 0) x.fillRect(i * 16 + 4, j * 16 + 4, 6, 6); x.globalAlpha = 1;
  x.save(); x.translate(92, 128); x.rotate(-4 * PI / 180); x.fillStyle = '#ffffff'; rrect(x, -54, -54, 108, 108, 14); x.fill(); x.fillStyle = '#1F1A17'; x.font = '700 92px Fredoka, ui-rounded, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('?', 0, 6); x.restore();
  x.fillStyle = s.on; x.textAlign = 'left'; x.textBaseline = 'middle'; let fs = 92; x.font = `700 ${fs}px Fredoka, ui-rounded, sans-serif`; while (x.measureText(s.name).width > 320 && fs > 40) { fs -= 4; x.font = `700 ${fs}px Fredoka, ui-rounded, sans-serif`; }
  x.fillText(s.name, 172, 132); return c;
}

/* ---------------- the pieces: baked meshes and pictures (bb/pieces.bin: per piece nv, ni, size, the box it fills, then quantised
   positions, normals, uvs and indices) ---------------- */
const PC = {};   // sid → [{ m: mesh, tex, dy: its height (biggest side 1) }]
let piecesReady = false;
async function loadPieces() {
  const buf = await ASSET.bin('bb/pieces.bin'), dv = new DataView(buf); let o = 0;
  const pad = () => { o = (o + 3) & ~3; };
  for (const s of SER) PC[s.id] = [];
  for (const s of SER) for (let k = 0; k < 12; k++) {
    const nv = dv.getUint32(o, true), nr = dv.getUint32(o + 4, true), big = !!(nr & 0x80000000), ni = nr & 0x7fffffff, dy = dv.getFloat32(o + 16, true); o += 24;
    const qp = new Int16Array(buf, o, nv * 3); o += nv * 6; const qn = new Int8Array(buf, o, nv * 3); o += nv * 3; pad();
    const qt = new Uint16Array(buf, o, nv * 2); o += nv * 4; const qi = big ? new Uint32Array(buf, o, ni) : new Uint16Array(buf, o, ni); o += ni * (big ? 4 : 2); pad();
    const P = new Float32Array(nv * 3), N = new Float32Array(nv * 3), T = new Float32Array(nv * 2);
    for (let i = 0; i < nv * 3; i++) { P[i] = qp[i] / 65534; N[i] = qn[i] / 127; } for (let i = 0; i < nv * 2; i++) T[i] = qt[i] / 65535;
    PC[s.id].push({ m: GFX.mesh({ P, N, T, I: Uint32Array.from(qi) }), tex: null, dy });
  }
  await Promise.all(SER.map(s => Promise.all(PC[s.id].map(async (p, k) => { p.tex = LOBBY.texture(await ASSET.img('bb/' + s.id + '-' + String(k).padStart(2, '0') + '.webp'), true); }))));
  piecesReady = true; shelfDirty = true;
}

/* ---------------- drawing objects: a matrix (turn yaw, tilt, roll, scale, at x, y, z) ---------------- */
const M = new Float32Array(16);
function mat(x, y, z, yaw, s, rx, rz) {
  const cy = Math.cos(yaw), sy = Math.sin(yaw), cx = Math.cos(rx || 0), sx = Math.sin(rx || 0), cz = Math.cos(rz || 0), sz = Math.sin(rz || 0);
  // R = Ry * Rx * Rz
  const a00 = cy * cz + sy * sx * sz, a01 = -cy * sz + sy * sx * cz, a02 = sy * cx, a10 = cx * sz, a11 = cx * cz, a12 = -sx, a20 = -sy * cz + cy * sx * sz, a21 = sy * sz + cy * sx * cz, a22 = cy * cx;
  M[0] = a00 * s; M[1] = a10 * s; M[2] = a20 * s; M[3] = 0; M[4] = a01 * s; M[5] = a11 * s; M[6] = a21 * s; M[7] = 0; M[8] = a02 * s; M[9] = a12 * s; M[10] = a22 * s; M[11] = 0; M[12] = x; M[13] = y; M[14] = z; M[15] = 1; return M; }
const LK = new Map(); const lampKey = k => { let e = LK.get(k); if (!e) LK.set(k, e = {}); return e; };
let EX = 0, EY = 0, EZ = 0;
// put a mesh down: world x, y, z; tint [r, g, b] or null; glow true for things that shine
function put(m, tex, x, y, z, yaw, s, rx, rz, tint, glow, key) {
  const dx = x - EX, dy = y - EY, dz = z - EZ; if (!GFX.seen(dx, dy, dz, s * 1.2 + 0.3)) return;
  const o = GFX.add(m, tex); if (o < 0) return; GFX.matrix(o, mat(dx, dy, dz, yaw, s, rx, rz));
  const X = Math.floor(x), V = Math.floor(y + 0.2), Z = Math.floor(z); GFX.lampsFor(lampKey(key || (X * 7919 + V * 131 + Z)), x, y, z, 0.6); GFX.light(o, getSky(X, V, Z), getBlk(X, V, Z));
  if (tint) { GFX.I[o + 16] = tint[0]; GFX.I[o + 17] = tint[1]; GFX.I[o + 18] = tint[2]; } if (glow) GFX.I[o + 19] = 1;
}
function boxAt(sid, x, y, z, yaw, s, rx, rz, lidUp, lidRot) {   // a box with its lid; sid -1: the gift
  const tex = sid < 0 ? G.gift : G.box[sid]; s = s || 1;
  put(G.body, tex, x, y, z, yaw, s, rx, rz);
  const ly = y + BOX.h * s * Math.cos(rx || 0) * Math.cos(rz || 0) + (lidUp || 0);
  put(G.lid, tex, x - Math.sin(rz || 0) * BOX.h * s, ly, z + Math.sin(rx || 0) * BOX.h * s, yaw + (lidRot || 0), s, rx, rz);
}
function pieceAt(sid, k, x, y, z, yaw, s, tint, glow) {   // y: where its bottom goes
  const p = PC[SER[sid].id][k]; if (!p || !p.tex) return; put(p.m, p.tex, x, y + p.dy * s / 2, z, yaw, s, 0, 0, tint, glow, 'p' + sid + '-' + k);
}

/* ---------------- glow: confetti, sparkles and bursts as camera-facing quads (LOBBY.glowQuad) ---------------- */
const PARTS = [];   // { x, y, z, vx, vy, vz, life, t, size, c, spin, kind: 0 sparkle, 1 confetti, 2 ring }
function emit(x, y, z, n, c, o) {
  o = o || {}; for (let i = 0; i < n; i++) { if (PARTS.length > 420) PARTS.shift(); const a = Math.random() * TAU, sp = (o.speed || 2) * (0.4 + Math.random() * 0.8), up = o.up === undefined ? 2.5 : o.up;
    PARTS.push({ x, y, z, vx: Math.cos(a) * sp, vy: up * (0.5 + Math.random()), vz: Math.sin(a) * sp, life: (o.life || 1) * (0.6 + Math.random() * 0.6), t: 0, size: (o.size || 0.06) * (0.6 + Math.random() * 0.8),
      c: Array.isArray(c[0]) ? c[(Math.random() * c.length) | 0] : c, spin: Math.random() * TAU, kind: o.kind || 0, g: o.g === undefined ? 6 : o.g }); } }
function ring(x, y, z, c, r, life) { PARTS.push({ x, y, z, vx: 0, vy: 0, vz: 0, life: life || 0.5, t: 0, size: r, c, spin: 0, kind: 2, g: 0 }); }
const QC = [0, 0, 0];   // the glow quads take colours as bytes
const CONF = [[0.61, 0.89, 0.22], [1, 0.78, 0.2], [0.31, 0.85, 0.77], [1, 0.56, 0.76], [0.55, 0.3, 1], [0.35, 0.5, 1], [0.94, 0.31, 0.14], [1, 1, 1]];
function drawParts(dt) {
  const pose = POSE; if (!pose) return; const cy = Math.cos(pose.yaw), sy = Math.sin(pose.yaw), cp = Math.cos(pose.pitch), sp = Math.sin(pose.pitch);
  const rx = cy, rz = -sy, ux = sy * sp, uy = cp, uz = cy * sp;   // the camera's right and up
  for (let i = PARTS.length - 1; i >= 0; i--) { const p = PARTS[i]; p.t += dt; if (p.t >= p.life) { PARTS.splice(i, 1); continue; }
    p.vy -= p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; if (p.kind === 1) { p.vx *= 0.97; p.vz *= 0.97; if (p.vy < -1.2) p.vy = -1.2; p.spin += dt * 9; }
    const k = p.t / p.life, X = p.x - EX, Yy = p.y - EY, Z = p.z - EZ; let s = p.size;
    if (p.kind === 2) s = p.size * ease(k) ; else if (p.kind === 0) s *= Math.sin(k * PI); else s *= 1 - k * 0.3;
    if (!(s > 0.002)) continue; const f = p.kind === 2 ? 255 * (1 - k) : 255, c = QC; QC[0] = p.c[0] * f; QC[1] = p.c[1] * f; QC[2] = p.c[2] * f;
    if (p.kind === 1) { const a = Math.cos(p.spin), b = Math.sin(p.spin), w = s * 1.6;
      LOBBY.glowQuad(X - rx * w * a, Yy - s * b, Z - rz * w * a, X + rx * w * a, Yy - s * b, Z + rz * w * a, X + rx * w * a, Yy + s * b, Z + rz * w * a, X - rx * w * a, Yy + s * b, Z - rz * w * a, c); }
    else LOBBY.glowQuad(X - rx * s - ux * s, Yy - uy * s, Z - rz * s - uz * s, X + rx * s - ux * s, Yy - uy * s, Z + rz * s - uz * s, X + rx * s + ux * s, Yy + uy * s, Z + rz * s + uz * s, X - rx * s + ux * s, Yy + uy * s, Z - rz * s + uz * s, c);
  }
}

/* ---------------- coins that fly from the till to you ---------------- */
const FLY = [];
function flyCoins(x, y, z, n) { for (let i = 0; i < n; i++) FLY.push({ x, y, z, d: i * 0.05, t: 0, a: Math.random() * TAU, h: 0.8 + Math.random() * 0.6 }); }
function drawFly(dt) { for (let i = FLY.length - 1; i >= 0; i--) { const f = FLY[i]; f.t += dt; const k = (f.t - f.d) / 0.55; if (k < 0) continue; if (k >= 1) { FLY.splice(i, 1); if (!(i % 3)) SFX.tap(); continue; }
  const e = ease(k), sx = Math.cos(f.a) * 0.4 * Math.sin(k * PI), x = lerp(f.x, P.x, e) + sx, z = lerp(f.z, P.z, e) + Math.sin(f.a) * 0.4 * Math.sin(k * PI), y = lerp(f.y, P.y + 1.2, e) + Math.sin(k * PI) * f.h;
  put(G.coin, G.white, x, y, z, f.t * 12, 1.2 * (1 - k * 0.5), PI / 2, 0, [1, 0.78, 0.2], true, 'fly'); } }

/* ---------------- words over the world: the zones' names from afar, and floating +coins (drawn on the HUD canvas) ---------------- */
const FLOATS = [];   // { x, y, z, text, col, t }
const floatAt = (x, y, z, text, col) => { FLOATS.push({ x, y, z, text, col: col || '#FFC833', t: 0 }); if (FLOATS.length > 24) FLOATS.shift(); };
const ICON_IMG = {};
function iconImg(name, colour) { const k = name + colour; if (ICON_IMG[k]) return ICON_IMG[k]; const im = new Image(); im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="64" height="64" style="color:' + colour + '">' + BB_ICONS[name] + '</svg>'); return ICON_IMG[k] = im; }
const ZONES = [
  { name: 'Box Bar', icon: 'box', at: () => [0.5, YY + 9.2, -9] },
  { name: 'Collection', icon: 'star', at: () => [(L.hall.x0 + L.hall.x1) / 2 + 0.5, YY + 10, -4] },
  { name: 'My Shop', icon: 'shop', at: () => [(L.shop.x0 + L.shop.x1) / 2 + 0.5, YY + 10, -4] },
  { name: 'Charm Rain', icon: 'gem', at: () => [(L.rain.x0 + L.rain.x1) / 2 + 0.5, YY + 4, (L.rain.z0 + L.rain.z1) / 2 + 0.5] },
];
const LBL = new Map();
function label(text, icon, fs) {   // a white pill with an ink icon and the name, drawn once
  const k = text + icon + fs; let l = LBL.get(k); if (l) return l;
  const c = cnv(4, 4); let x = c.getContext('2d'); const font = `800 ${fs}px "Schibsted Grotesk", system-ui, sans-serif`; x.font = font;
  const tw = Math.ceil(x.measureText(text).width), pad = Math.round(fs * 0.7), ic = icon ? Math.round(fs * 1.1) : 0, gap = icon ? Math.round(fs * 0.4) : 0, h = Math.round(fs * 2.1);
  c.width = pad * 2 + ic + gap + tw; c.height = h; x = c.getContext('2d'); x.font = font;
  x.fillStyle = '#FFFFFF'; rrect(x, 0, 0, c.width, h, h / 2); x.fill();
  const im = icon && iconImg(icon, '#1F1A17'); if (im && im.complete) x.drawImage(im, pad, (h - ic) / 2, ic, ic);
  x.fillStyle = '#1F1A17'; x.textBaseline = 'middle'; x.fillText(text, pad + ic + gap, h / 2 + 1);
  l = { c, w: c.width, h, ok: !icon || (im && im.complete) }; if (l.ok) LBL.set(k, l); return l;
}

/* ---------------- the stations: what you can do where you stand ---------------- */
const ST = [];
function stations() {
  const b = L.bar; YY = LOBBY.Y;
  b.towers.forEach((tx, i) => ST.push({ kind: 'tower', s: i, x: tx, z: b.stand, r: 2.4, at: [tx, YY + 2.85, b.tz + 0.2] }));
  ST.push({ kind: 'gift', x: L.gift.x + 0.5, z: L.gift.z + 0.5, r: 2.4, at: [L.gift.x + 0.5, YY + 2.2, L.gift.z + 0.5] });
  L.hall.units.forEach(([x0, w], i) => { const pz = w === 'n' ? L.hall.z0 + 1.5 : L.hall.z1 - 0.5; ST.push({ kind: 'shelf', s: i, x: x0 + 5, z: w === 'n' ? pz + 2.8 : pz - 2.8, r: 3.6, at: [x0 + 5, YY + 6.0, pz + (w === 'n' ? 1 : -1)] }); });
  L.shop.tables.forEach(([tx, tz, side], i) => ST.push({ kind: 'table', s: i, x: tx + 0.5, z: side === 's' ? tz + 2.7 : tz - 0.7, r: 2.1, at: [tx + 0.5, YY + 2.0, tz + 1] }));
  ST.push({ kind: 'till', x: L.shop.till[0] - 1.3, z: L.shop.till[1] + 0.5, r: 2.1, at: [L.shop.till[0] + 0.5, YY + 2.0, L.shop.till[1] + 0.5] });
  ST.push({ kind: 'board', x: L.shop.board[0] + 0.5, z: L.shop.board[1] + 1.8, r: 2.2, at: [L.shop.board[0] + 0.5, YY + 4.4, L.shop.board[1] + 1.2] });
  ST.push({ kind: 'rain', x: L.rain.pad[0] + 0.5, z: L.rain.pad[1] + 0.5, r: 1.9, at: [L.rain.pad[0] + 0.5, YY + 2.0, L.rain.pad[1] + 0.5] });
}
let near = null, promptKey = '';
function nearest() {
  if (OPEN.on || RAIN.on || RES.on || MENU.on) return null; let best = null, bd = 1e9;
  for (const s of ST) { const dx = P.x - s.x, dz = P.z - s.z, d = dx * dx + dz * dz; if (d < s.r * s.r && d < bd && Math.abs(P.y - YY) < 2) { bd = d; best = s; } } return best;
}
// what a station offers: { name, info, act, price, acc, odds }
function offer(s) {
  const sh = S.shop;
  switch (s.kind) {
    case 'tower': { const sr = SER[s.s]; return { name: sr.name, info: haveN(sr.id) + ' / 12', act: 'Open', price: PR.box, acc: sr.acc, odds: true }; }
    case 'gift': return S.daily === today() ? { name: 'Free box', info: 'Back tomorrow' } : { name: 'Free box', info: 'One a day', act: 'Open', acc: 'lime' };
    case 'shelf': { const sr = SER[s.s], n = haveN(sr.id); return { name: sr.name, info: n + ' / 12', done: !!S.done[sr.id] }; }
    case 'table': { const sr = SER[s.s];
      if (!sh.open[s.s]) return { name: sr.name + ' table', act: 'Unlock', price: PR.tables[s.s], acc: sr.acc };
      if (sh.stock[s.s] >= PR.crateN) return { name: sr.name + ' table', info: 'Full' };
      return { name: sr.name + ' table', info: sh.stock[s.s] + ' / ' + PR.crateN, act: 'Stock up', price: PR.crate, acc: sr.acc }; }
    case 'till': return sh.till > 0 ? { name: 'Till', act: 'Collect', price: sh.till, acc: 'yellow', give: true } : { name: 'Till', info: 'Empty' };
    case 'board': return sh.sign >= PR.sign.length ? { name: 'Shop sign', info: 'Biggest' } : { name: 'Bigger sign', info: 'More customers', act: 'Upgrade', price: PR.sign[sh.sign], acc: 'orange' };
    case 'rain': return { name: 'Charm Rain', info: S.best ? 'Best ' + S.best : '30 seconds', act: 'Play', acc: 'lime' };
  }
  return null;
}
function act(s) {
  if (!s) return; const o = offer(s); if (!o || !o.act) return; const sh = S.shop;
  if (o.price && !o.give && S.coins < o.price) { broke(); return; }
  SFX.tap();
  switch (s.kind) {
    case 'tower': startOpen(s.s, false); break;
    case 'gift': S.daily = today(); save(); startOpen(Math.floor(Math.random() * SER.length), true, [L.gift.x + 0.5, YY + 1, L.gift.z + 0.5], [-1, 0]); break;
    case 'table': addCoins(-o.price); if (!sh.open[s.s]) { sh.open[s.s] = 1; emit(s.at[0], YY + 1.2, s.at[2], 26, CONF, { kind: 1, speed: 2, up: 3 }); }
      else { sh.stock[s.s] = PR.crateN; SFX.thump(); emit(s.at[0], YY + 1.3, s.at[2], 14, [SER[s.s].rgb, [1, 1, 1]], { speed: 1.5 }); } save(); break;
    case 'till': { const n = sh.till; sh.till = 0; addCoins(n); flyCoins(s.at[0], YY + 1.1, s.at[2], Math.min(14, 4 + (n / 40 | 0))); SFX.coin(1.4); for (let i = 0; i < 3; i++) setTimeout(() => SFX.coin(0.8), 120 + i * 90); emit(s.at[0], YY + 1.3, s.at[2], 30, [[1, 0.78, 0.2], [1, 0.95, 0.6]], { speed: 1.4, up: 3.5 }); floatAt(s.at[0], YY + 2.4, s.at[2], '+' + n); save(); break; }
    case 'board': addCoins(-o.price); sh.sign++; SFX.win(); emit(s.at[0], s.at[1] - 1, s.at[2] + 0.5, 30, CONF, { kind: 1, speed: 2, up: 2 }); save(); break;
    case 'rain': startRain(); break;
  }
  promptKey = '';
}
function broke() { SFX.deny(); const c = $('bbCoins'); c.classList.remove('bb-shake'); void c.offsetWidth; c.classList.add('bb-shake'); toast('Not enough coins'); }

/* ---------------- coins ---------------- */
let shownCoins = S.coins;
function addCoins(n) { S.coins = Math.max(0, S.coins + n); save(); if (n > 0) { const c = $('bbCoins'); c.classList.remove('bb-bump'); void c.offsetWidth; c.classList.add('bb-bump'); } }
function coinTick() { if (shownCoins === S.coins) return; const d = S.coins - shownCoins; shownCoins += Math.abs(d) < 4 ? d : Math.round(d * 0.25); $('bbCoinN').textContent = shownCoins.toLocaleString(); }
let toastT = 0; function toast(t) { const e = $('bbToast'); e.textContent = t; e.classList.add('is-on'); clearTimeout(toastT); toastT = setTimeout(() => e.classList.remove('is-on'), 1800); }

/* ---------------- opening a box ---------------- */
const OPEN = { on: false };
function roll(sid) {
  const id = SER[sid].id, pity = S.pity[id] | 0, since = (S.since[id] | 0) + 1, r = Math.random() * 100; let rar;
  if (since >= BB.PITY_SECRET || r < BB.ODDS.secret) rar = 'secret'; else if (r < BB.ODDS.secret + BB.ODDS.rare || pity >= BB.PITY_RARE - 1) rar = 'rare'; else rar = 'common';
  S.pity[id] = rar === 'common' ? pity + 1 : 0; S.since[id] = rar === 'secret' ? 0 : since;
  const pool = rar === 'secret' ? [11] : rar === 'rare' ? [9, 10] : [0, 1, 2, 3, 4, 5, 6, 7, 8];
  return { k: pool[(Math.random() * pool.length) | 0], rar };
}
function startOpen(sid, free, spot, dir) {
  if (!piecesReady) { toast('Filling the boxes…'); return; }
  if (!free) { if (S.coins < PR.box) { broke(); return; } addCoins(-PR.box); }
  const r = roll(sid); S.opened++; save();
  const sx = spot ? spot[0] : L.bar.towers[sid], sz = spot ? spot[2] : L.bar.counter + 0.5, d = dir || [0, 1];
  Object.assign(OPEN, { on: true, sid, k: r.k, rar: r.rar, free, st: 'drop', t: 0, taps: 0, shake: 0, x: sx, y: YY + 1, z: sz, dir: d, lid: null, rise: 0, out: 0, shown: false, hintT: 0,
    cam: { x: sx + d[0] * 2.35, y: YY + 2.3, z: sz + d[1] * 2.35, yaw: Math.atan2(d[0], d[1]), pitch: -0.14 }, blend: OPEN.on ? 1 : 0, stand: [sx + d[0] * 1.7, sz + d[1] * 1.7] });
  $('bbCard').hidden = true; $('bbTap').hidden = true; hidePrompt();
}
function tapOpen() {
  if (!OPEN.on) return;
  if (OPEN.st === 'idle') { OPEN.taps++; $('bbTap').hidden = true;
    if (OPEN.taps < 3) { OPEN.st = 'shake'; OPEN.t = 0; SFX.rattle(OPEN.rar, OPEN.taps); }
    else { OPEN.st = 'pop'; OPEN.t = 0; reveal(); } }
  else if (OPEN.st === 'show') doneOpen();
}
function reveal() {
  const sr = SER[OPEN.sid], rc = RAR[OPEN.rar].rgb, had = owned(sr.id, OPEN.k);
  S.own[sr.id] = S.own[sr.id] || {}; S.own[sr.id][OPEN.k] = had + 1; OPEN.dupe = had > 0; OPEN.completed = false;
  if (OPEN.dupe) addCoins(PR.dupe);
  if (!S.done[sr.id] && haveN(sr.id) === 12) { S.done[sr.id] = 1; OPEN.completed = true; addCoins(PR.complete); }
  save(); shelfDirty = true;
  SFX.rip(); OPEN.lid = { x: OPEN.x, y: OPEN.y + BOX.h * OS, z: OPEN.z, vx: (Math.random() - .5) * 1.4, vy: 4.2, vz: -0.8, r: 0, vr: (Math.random() < .5 ? -1 : 1) * 7 };
  emit(OPEN.x, OPEN.y + BOX.h * OS, OPEN.z, OPEN.rar === 'secret' ? 70 : OPEN.rar === 'rare' ? 45 : 25, rc, { speed: OPEN.rar === 'common' ? 2.5 : 3.5, up: 1.5, g: 1, size: 0.05, life: 0.7 });
  emit(OPEN.x, OPEN.y + 0.45, OPEN.z, OPEN.rar === 'secret' ? 140 : OPEN.rar === 'rare' ? 90 : 55, OPEN.rar === 'common' ? CONF : [rc, rc, [1, 1, 1], sr.rgb], { kind: 1, speed: 2.2, up: 4, life: 1.6, size: 0.05 });
  setTimeout(() => SFX.reveal(OPEN.rar), 260);
}
function showCard() {
  const sr = SER[OPEN.sid], rar = RAR[OPEN.rar], card = $('bbCard');
  card.setAttribute('data-g-accent', sr.acc);
  $('bbRarW').textContent = rar.label; $('bbRarS').textContent = sr.name; $('bbRar').className = 'bb-sticker bb-' + OPEN.rar;
  $('bbName').textContent = BB.NAMES[sr.id][OPEN.k];
  $('bbNew').hidden = OPEN.dupe; $('bbDupe').hidden = !OPEN.dupe; $('bbDupeN').textContent = '+' + PR.dupe; $('bbHave').textContent = haveN(sr.id) + ' / 12';
  $('bbDoneSeries').hidden = !OPEN.completed;
  $('bbAgain').hidden = OPEN.free; $('bbAgainP').textContent = PR.box;
  card.hidden = false; card.classList.remove('g-pop'); void card.offsetWidth; card.classList.add('g-pop');
  if (OPEN.completed) setTimeout(() => { SFX.complete(); emit(OPEN.x, OPEN.y + 1, OPEN.z, 120, CONF, { kind: 1, speed: 3, up: 5, life: 2 }); }, 700);
}
function doneOpen() { if (!OPEN.on) return; SFX.tap(); OPEN.st = 'out'; OPEN.t = 0; $('bbCard').hidden = true; }
function againOpen() { if (!OPEN.on) return; if (S.coins < PR.box) { broke(); return; } SFX.tap(); startOpen(OPEN.sid, false); }
function openTick(dt) {
  const O = OPEN; O.t += dt;
  if (O.st === 'drop' && O.t > 0.5) { O.st = 'idle'; O.t = 0; SFX.thump(); emit(O.x, O.y + 0.05, O.z, 10, [[1, 1, 1]], { speed: 1.2, up: 0.6, size: 0.04, life: 0.5 }); $('bbTap').hidden = false; }
  if (O.st === 'shake' && O.t > 0.6) { O.st = 'idle'; O.t = 0; $('bbTap').hidden = false; }
  if (O.st === 'pop' && O.t > 0.8 && !O.shown) { O.shown = true; O.st = 'show'; showCard(); }
  if (O.st === 'out' && O.t > 0.45) { O.on = false; promptKey = ''; }
  if ((O.st === 'shake' || (O.st === 'idle' && O.taps > 0)) && (O.hintT -= dt) < 0) {   // the light leaking out of the box: what's inside
    O.hintT = O.st === 'shake' ? 0.03 : 0.16; const c = RAR[O.rar].rgb, a = Math.random() * TAU;
    emit(O.x + Math.cos(a) * 0.26 * OS, O.y + BOX.h * OS + 0.02, O.z + Math.sin(a) * 0.26, 1, c, { speed: 0.25, up: 1.2, g: -0.5, size: O.rar === 'common' ? 0.035 : 0.05, life: 0.9 }); }
  if (O.st === 'show' && O.rar !== 'common' && Math.random() < (O.rar === 'secret' ? 0.5 : 0.2)) emit(O.x + (Math.random() - .5) * 0.8, O.y + 0.7 + Math.random() * 0.6, O.z + (Math.random() - .5) * 0.6, 1, RAR[O.rar].rgb, { speed: 0.1, up: 0.4, g: 0, size: 0.05, life: 0.8 });
  if (O.lid) { const l = O.lid; l.vy -= 12 * dt; l.x += l.vx * dt; l.y += l.vy * dt; l.z += l.vz * dt; l.r += l.vr * dt; if (l.y < YY + 0.95) { l.y = YY + 0.95; l.vy = Math.abs(l.vy) > 1.5 ? -l.vy * 0.35 : 0; l.vx *= 0.6; l.vz *= 0.6; l.vr *= 0.5; } }
  // stand still in front of the counter while the box is open
  P.x = P.px = O.stand[0]; P.z = P.pz = O.stand[1]; P.mx = P.mz = 0;
}
function drawOpen() {
  const O = OPEN, t = O.t; let y = O.y, rx = 0, rz = 0, s = 1, yaw = O.cam.yaw + 0.35;
  if (O.st === 'drop') { const k = clamp(t / 0.5, 0, 1); y = O.y + 0.9 * (1 - k) * (1 - k) + Math.abs(Math.sin(k * PI * 2)) * 0.12 * (1 - k); }
  if (O.st === 'idle') s = 1 + Math.sin(now() * 6) * 0.015 * (1 + O.taps);
  if (O.st === 'shake') { const k = 1 - t / 0.6, f = (0.18 + O.taps * 0.08) * k; rz = Math.sin(t * 38) * f; rx = Math.cos(t * 31) * f * 0.6; y += Math.abs(Math.sin(t * 19)) * 0.07 * k; }
  if (O.st === 'out') s = 1 - ease(t / 0.45) * 0.9;
  s *= OS;
  if (O.st === 'drop' || O.st === 'idle' || O.st === 'shake') boxAt(O.free ? -1 : O.sid, O.x, y, O.z, yaw, s, rx, rz);
  else { put(G.body, O.free ? G.gift : G.box[O.sid], O.x, O.y, O.z, yaw, s, 0, 0);   // the body; the lid flies on its own
    if (O.lid) put(G.lid, O.free ? G.gift : G.box[O.sid], O.lid.x, O.lid.y, O.lid.z, yaw + O.lid.r, OS, O.lid.r * 0.6, 0); }
  if (O.st === 'pop' || O.st === 'show' || O.st === 'out') {
    const k = O.st === 'pop' ? t / 0.8 : 1, py = O.y + 0.25 + ease(k) * 0.95 + (O.st === 'show' ? Math.sin(now() * 2) * 0.04 : 0), ps = 1.25 * back(k) * (O.st === 'out' ? 1 - ease(t / 0.45) : 1);
    const spin = O.st === 'pop' ? (1 - k) * (1 - k) * 14 + now() * 1.4 : now() * 1.4;
    if (ps > 0.01) pieceAt(O.sid, O.k, O.x, py, O.z, spin, ps, null, O.rar === 'secret' || (O.st === 'pop' && k < 0.25)); }
}

/* ---------------- the shelves ---------------- */
let shelfDirty = true;
const SH_POS = [];   // per series: 12 { x, y, z, yaw }
function shelfSpots() {
  L.hall.units.forEach(([x0, w], i) => { const z = w === 'n' ? L.hall.z0 + 1.5 : L.hall.z1 - 0.5, yaw = w === 'n' ? PI : 0, list = [];   // a piece's front is -z: turned to face the room
    for (let k = 0; k < 12; k++) { const row = Math.floor(k / 4), c = k % 4; list.push({ x: x0 + 2 + c * 2, y: YY + 4.5 - row * 2, z, yaw }); } SH_POS.push(list); });
}
const DARK = [0.07, 0.07, 0.09];
function drawShelves() {
  const h = L.hall; if (EX < h.x0 - 14 || EX > h.x1 + 22 || EZ < h.z0 - 14 || EZ > h.z1 + 14) return;
  const t = now();
  SER.forEach((sr, i) => { const list = SH_POS[i];
    for (let k = 0; k < 12; k++) { const p = list[k], have = owned(sr.id, k) > 0;
      pieceAt(i, k, p.x, p.y + 0.02, p.z, have ? t * 0.7 + k : p.yaw + 0.4, 1.02, have ? null : DARK, have && k === 11); }
    const x0 = h.units[i][0], done = !!S.done[sr.id];
    put(G.star, G.white, x0 + 5, YY + 6.85, list[0].z, done ? t * 1.2 : list[0].yaw, 1, 0, 0, done ? [1, 0.8, 0.2] : [0.25, 0.25, 0.28], done); });
}

/* ---------------- the shop: tables, customers, the till ---------------- */
const CUST = new Map(); let custT = 6, shoppers = 0;
const SHOP_PTS = { out: [L.shop.x0 - 2.5, L.shop.door], in: [L.shop.x0 + 2.5, L.shop.door], till: [L.shop.till[0] - 1.2, L.shop.till[1] + 0.5], back: [7, 12] };
const standOf = i => { const [tx, tz, side] = L.shop.tables[i]; return [tx + 0.5, side === 's' ? tz + 2.6 : tz - 0.6]; };
function shopTick(dt) {
  custT -= dt; const sh = S.shop, stocked = [0, 1, 2, 3].filter(i => sh.open[i] && sh.stock[i] > 0);
  if (custT <= 0) { custT = BB.CUSTOMER_GAP[Math.min(sh.sign, 3)] * (0.75 + Math.random() * 0.5);
    if (stocked.length && shoppers < 3) { const free = LOBBY.NPCS.filter(e => e.ready && !e.sit && !CUST.get(e)); if (free.length) { const e = free[(Math.random() * free.length) | 0], i = stocked[(Math.random() * stocked.length) | 0];
      CUST.set(e, { st: 'in', table: i, path: [SHOP_PTS.out, SHOP_PTS.in, standOf(i)], n: 0, wait: 0, stuck: 0, carry: -1 }); shoppers++; } } }
}
function npc(e) {   // a customer's own steps; anyone else strolls as the engine has them
  const c = CUST.get(e); if (!c) return false;
  if (c.wait > 0) { c.wait--; if (c.face !== undefined) e.yaw += angD(e.yaw, c.face) * 0.2; LOBBY.move(e, 0, 0, false); return true; }
  const p = c.path[c.n]; if (!p) return arrive(e, c);
  const dx = p[0] - e.x, dz = p[1] - e.z, d = Math.sqrt(dx * dx + dz * dz);
  if (d < 0.4) { c.n++; c.stuck = 0; if (c.n >= c.path.length) return arrive(e, c); return true; }
  const k = 0.55 / d; LOBBY.move(e, dx * k, dz * k, false);
  if (++c.stuck > 160) { e.x = e.px = p[0]; e.z = e.pz = p[1]; c.stuck = 0; }   // walked into something: step on
  return true;
}
const angD = (a, b) => { let d = (b - a) % TAU; if (d > PI) d -= TAU; if (d < -PI) d += TAU; return d; };
function arrive(e, c) {
  const sh = S.shop;
  if (c.st === 'in') {   // at the table: take a box, or find another table, or leave
    if (sh.stock[c.table] > 0) { sh.stock[c.table]--; c.carry = c.table; save(); c.face = L.shop.tables[c.table][2] === 's' ? 0 : PI; c.wait = 18; c.st = 'pay'; c.path = [SHOP_PTS.till]; c.n = 0; SFX.tap(); }
    else { const other = [0, 1, 2, 3].filter(i => sh.open[i] && sh.stock[i] > 0); if (other.length) { c.table = other[0]; c.path = [standOf(c.table)]; c.n = 0; } else { c.st = 'out'; c.path = [SHOP_PTS.in, SHOP_PTS.out, SHOP_PTS.back]; c.n = 0; } }
    return true; }
  if (c.st === 'pay') { c.face = -PI / 2; c.wait = 14; c.st = 'out'; c.path = [SHOP_PTS.in, SHOP_PTS.out, SHOP_PTS.back]; c.n = 0; c.carry = -1;
    sh.till += PR.sell; sh.sold++; save(); const [kx, kz] = L.shop.till; floatAt(kx + 0.5, YY + 2.2, kz + 0.5, '+' + PR.sell);
    const dx = P.x - kx, dz = P.z - kz; if (dx * dx + dz * dz < 400) SFX.coin(0.6); return true; }
  CUST.delete(e); shoppers = Math.max(0, shoppers - 1); e.to = -1; e.wait = 40;
  let bi = 0, bd = 1e9; LOBBY.SPOTS.forEach((p, i) => { const dx = p[0] - e.x, dz = p[1] - e.z, d = dx * dx + dz * dz; if (d < bd) { bd = d; bi = i; } }); e.at = bi; e.from = -1;   // back to strolling from the nearest spot
  return false;
}
function drawShop() {
  const s = L.shop; if (EX < s.x0 - 30 || EX > s.x1 + 20 || EZ < s.z0 - 20 || EZ > s.z1 + 24) return;
  const sh = S.shop;
  s.tables.forEach(([tx, tz], i) => { for (let n = 0; n < sh.stock[i]; n++) { const c = n % 3, r = Math.floor(n / 3); boxAt(i, tx - 0.5 + c, YY + 1, tz + 0.5 + r, (n * 1.7) % 0.6 - 0.3, 0.8); }
  });
  const coins = Math.min(24, Math.ceil(sh.till / 35)), [kx, kz] = s.till;
  for (let n = 0; n < coins; n++) { const st = n % 4, h = Math.floor(n / 4); put(G.coin, G.white, kx + 0.3 + (st & 1) * 0.36, YY + 1 + h * 0.04, kz + 0.25 + (st >> 1) * 0.36, n, 1, 0, 0, [1, 0.78, 0.2]); }
  for (const [e, c] of CUST) if (c.carry >= 0 && e.ready) { const fx = -Math.sin(e.yaw), fz = -Math.cos(e.yaw); boxAt(c.carry, e.x + fx * 0.42, e.y + 0.95, e.z + fz * 0.42, e.yaw, 0.65); }
}

/* ---------------- Charm Rain ---------------- */
const RAIN = { on: false, items: [] };
function startRain() {
  Object.assign(RAIN, { on: true, t: 0, left: BB.RAIN_SECONDS, score: 0, combo: 0, items: [], next: 0.4 });
  $('bbRain').hidden = false; $('bbRainN').textContent = '0'; hidePrompt(); SFX.win();
}
function rainTick(dt) {
  const R = L.rain; RAIN.t += dt; RAIN.left = Math.max(0, BB.RAIN_SECONDS - RAIN.t); RAIN.next -= dt;
  const sec = Math.ceil(RAIN.left); if (sec !== RAIN.sec) { RAIN.sec = sec; $('bbRainT').textContent = sec; if (sec <= 5 && sec > 0) SFX.tap(); }
  if (RAIN.next <= 0 && RAIN.left > 0.5) { RAIN.next = 0.28 + Math.random() * 0.3 - Math.min(0.12, RAIN.t * 0.004);
    let x, z; if (Math.random() < 0.6) { x = P.x + (Math.random() - .5) * 9; z = P.z + (Math.random() - .5) * 9; } else { x = R.x0 + 2 + Math.random() * (R.x1 - R.x0 - 3); z = R.z0 + 2 + Math.random() * (R.z1 - R.z0 - 3); }
    x = clamp(x, R.x0 + 1.6, R.x1 - 0.6); z = clamp(z, R.z0 + 1.6, R.z1 - 0.6);
    const spike = Math.random() < 0.2 + Math.min(0.1, RAIN.t * 0.004), sr = SER[(Math.random() * SER.length) | 0];
    RAIN.items.push({ x, z, y: YY + 13 + Math.random() * 3, vy: -2, spike, c: spike ? [0.94, 0.31, 0.14] : sr.rgb, land: 0, rot: Math.random() * TAU, alive: true }); }
  for (const it of RAIN.items) { if (!it.alive) continue;
    if (!it.land) { it.vy -= 14 * dt; if (it.vy < -11) it.vy = -11; it.y += it.vy * dt; if (it.y <= YY + 0.3) { it.y = YY + 0.3; it.land = RAIN.t; if (!it.spike) emit(it.x, YY + 0.2, it.z, 4, it.c, { speed: 0.8, up: 1, size: 0.035, life: 0.4 }); } }
    else if (RAIN.t - it.land > (it.spike ? 3 : 2.4)) { it.alive = false; continue; }
    const dx = it.x - P.x, dz = it.z - P.z, dy = it.y - (P.y + 0.9);
    if (dx * dx + dz * dz < 0.9 * 0.9 && Math.abs(dy) < 1.25) { it.alive = false;
      if (it.spike) { RAIN.score = Math.max(0, RAIN.score - 3); RAIN.combo = 0; SFX.bad(); emit(it.x, it.y, it.z, 18, [[0.94, 0.31, 0.14], [0.2, 0.2, 0.2]], { speed: 2, up: 2 }); floatAt(it.x, it.y + 0.8, it.z, '-3', '#EF5023'); }
      else { RAIN.score++; RAIN.combo++; SFX.gem(RAIN.combo); emit(it.x, it.y, it.z, 12, [it.c, [1, 1, 1]], { speed: 1.6, up: 2.2, size: 0.05 }); floatAt(it.x, it.y + 0.8, it.z, '+1', '#FFFFFF'); }
      $('bbRainN').textContent = RAIN.score; } }
  if (RAIN.items.length > 80) RAIN.items = RAIN.items.filter(i => i.alive);
  if (RAIN.left <= 0) endRain();
}
function drawRain() {
  const t = now(); for (const it of RAIN.items) { if (!it.alive) continue; const fade = it.land ? clamp(1 - (RAIN.t - it.land - (it.spike ? 2.5 : 1.9)) / 0.5, 0, 1) : 1;
    if (it.spike) put(G.spike, G.white, it.x, it.y, it.z, t * 2 + it.rot, 0.8 * fade, t * 1.3, 0, [0.94, 0.31, 0.14]);
    else put(G.gem, G.white, it.x, it.y + Math.sin(t * 4 + it.rot) * (it.land ? 0.08 : 0), it.z, t * 3 + it.rot, 1.15 * fade, 0, 0, it.c, true); }
}
const RES = { on: false };
function endRain() {
  RAIN.on = false; $('bbRain').hidden = true; const n = RAIN.score, coins = n * PR.charm, best = n > S.best;
  if (best) S.best = n; addCoins(coins); save(); SFX.win(); if (coins) setTimeout(() => SFX.coin(1.2), 300);
  emit(P.x, P.y + 1.5, P.z, 60, CONF, { kind: 1, speed: 2.5, up: 4, life: 1.6 });
  RES.on = true; $('bbResN').textContent = n; $('bbResC').textContent = '+' + coins; $('bbResBest').hidden = !best; const r = $('bbResult'); r.hidden = false; r.classList.remove('g-pop'); void r.offsetWidth; r.classList.add('g-pop');
}
function closeResult(again) { RES.on = false; $('bbResult').hidden = true; SFX.tap(); promptKey = ''; if (again) startRain(); }

/* ---------------- the camera: in close at the counter while a box is open ---------------- */
let camK = 0, POSE = null;   // POSE: where the camera is this frame (for the glow quads to face it)
function cam(pose, dt) {
  const want = OPEN.on && OPEN.st !== 'out' ? 1 : 0; camK += (want - camK) * (1 - Math.exp(-(want ? 7 : 9) * dt)); if (Math.abs(camK - want) < 0.002) camK = want;
  if (!camK || !OPEN.cam) { POSE = pose; return null; } const c = OPEN.cam, k = ease(camK);
  return POSE = { x: lerp(pose.x, c.x, k), y: lerp(pose.y, c.y, k), z: lerp(pose.z, c.z, k), yaw: pose.yaw + angD(pose.yaw, c.yaw) * k, pitch: lerp(pose.pitch, c.pitch, k), hide: k > 0.5 };
}

/* ---------------- the prompt over the thing you're next to ---------------- */
function hidePrompt() { $('bbPrompt').hidden = true; promptKey = ''; near = null; }
function showPrompt(s) {
  const o = offer(s), el = $('bbPrompt'); if (!o) { el.hidden = true; return; }
  const key = s.kind + s.s + JSON.stringify(o); if (key === promptKey && !el.hidden) return; promptKey = key;
  el.setAttribute('data-g-accent', o.acc || 'lime'); $('bbPName').textContent = o.name; $('bbPInfo').textContent = o.info || ''; $('bbPInfo').hidden = !o.info;
  $('bbPDone').hidden = !o.done; const a = $('bbPAct'); a.hidden = !o.act; if (o.act) { $('bbPLabel').textContent = o.act; $('bbPPrice').hidden = !o.price; $('bbPPriceN').textContent = o.price ? o.price.toLocaleString() : ''; a.classList.toggle('is-broke', !!o.price && !o.give && S.coins < o.price); }
  $('bbPOdds').hidden = !o.odds; el.hidden = false;
}
let promptXY = [0, 0];
function placePrompt() {
  const el = $('bbPrompt'); if (el.hidden || !near) return; const p = LOBBY.spot(near.at[0], near.at[1], near.at[2]); if (!p) { el.style.visibility = 'hidden'; return; }
  const d = HUDS.d || 1, x = Math.round(p[0] / d), y = Math.round(p[1] / d); el.style.visibility = '';
  if (x !== promptXY[0] || y !== promptXY[1]) { promptXY = [x, y]; el.style.transform = `translate(${x}px,${y}px) translate(-50%,-100%)`; }
}

/* ---------------- the menu ---------------- */
const MENU = { on: false };
function menu(on) { MENU.on = on === undefined ? !MENU.on : on; $('bbMenu').hidden = !MENU.on; if (MENU.on) { hidePrompt(); syncSound(); SFX.tap(); } }
function syncSound() { const on = opts.sound !== false; $('bbSoundW').textContent = on ? 'Sound on' : 'Sound off'; $('bbSoundI').innerHTML = svgIcon(on ? 'speaker' : 'speaker_mute'); }
const svgIcon = n => '<svg viewBox="0 0 16 16" aria-hidden="true">' + (BB_ICONS[n] || '') + '</svg>';   // the brand kit's icons: 16 x 16, one colour (currentColor)

/* ---------------- wiring the page ---------------- */
function bindUI() {
  document.querySelectorAll('#bb [data-i]').forEach(e => { e.innerHTML = svgIcon(e.getAttribute('data-i')); });
  const on = (id, f) => { const e = $(id); if (e) e.addEventListener('click', ev => { ev.stopPropagation(); f(ev); }); };
  on('bbPAct', () => act(near)); on('bbAgain', againOpen); on('bbDone', doneOpen);
  on('bbMenuBtn', () => menu()); on('bbResume', () => menu(false));
  on('bbSound', () => { opts.sound = opts.sound === false; try { saveOpts(); } catch (e) {} syncSound(); SFX.tap(); });
  on('bbAgainRain', () => closeResult(true)); on('bbResDone', () => closeResult(false));
  for (const id of ['bbCtaChar', 'bbCtaPacks']) on(id, () => {});   // placeholders: where these go is still to be decided (the itch.io pages)
  $('bbOdds').textContent = `Common ${BB.ODDS.common}% · Rare ${BB.ODDS.rare}% · Secret ${BB.ODDS.secret}%`;
  ['bbPOddsC', 'bbPOddsR', 'bbPOddsS'].forEach((id, i) => { $(id).textContent = ['Common', 'Rare', 'Secret'][i] + ' ' + [BB.ODDS.common, BB.ODDS.rare, BB.ODDS.secret][i] + '%'; });
  $('bbCoinN').textContent = S.coins.toLocaleString();
  if (window.matchMedia && matchMedia('(pointer: coarse)').matches) document.body.classList.add('bb-touch');
}

let lastT = 0;
return {
  start() {
    YY = LOBBY.Y; stations(); shelfSpots(); bindUI(); makeMeshes();
    (document.fonts ? document.fonts.load('700 50px Fredoka') : Promise.resolve()).then(() => { G.box = SER.map(s => LOBBY.texture(boxArt(s.hex, s.on, '?'), true)); G.poster = SER.map(s => LOBBY.texture(poster(s), true)); }).catch(() => {});
    loadPieces().catch(e => console.warn('pieces', e));
    window.GrugBlindBox = { state: () => S, give: n => { addCoins(n | 0); }, open: (i, k) => { startOpen(i | 0, false); if (k !== undefined) { OPEN.k = k; OPEN.rar = BB.rarityOf(k); } }, tap: tapOpen, rain: startRain,
      go: (x, z, yaw) => { LOBBY.toSpot(x, YY, z); if (yaw !== undefined) { P.yaw = yaw; P.byaw = P.pbyaw = yaw; } }, ready: () => piecesReady, OPEN, RAIN, reset: () => { S = fresh(); save(); shownCoins = -1; }, series: SER };
  },
  tick() {
    const dt = 0.05; coinTick();
    const busy = OPEN.on || MENU.on || RES.on; if (busy !== document.body.classList.contains('bb-busy')) document.body.classList.toggle('bb-busy', busy);
    if (OPEN.on) openTick(dt);
    if (RAIN.on) rainTick(dt);
    shopTick(dt);
    const n = nearest(); if (n !== near) { near = n; if (!n) $('bbPrompt').hidden = true; } if (near) showPrompt(near);
    else if (!OPEN.on && !RAIN.on) $('bbPrompt').hidden = true;
  },
  click(x, y, hit) { if (OPEN.on) tapOpen(); },
  key(code) {
    if (code === 'Escape') return false;
    if (OPEN.on && (code === 'KeyE' || code === 'Space' || code === 'Enter')) { if (OPEN.st === 'show' && code !== 'Space') doneOpen(); else tapOpen(); return true; }
    if (RES.on && (code === 'KeyE' || code === 'Enter')) { closeResult(false); return true; }
    if (code === 'KeyE' || code === 'Enter') { if (near) act(near); return true; }
    return false;
  },
  draw(partial, ex, ey, ez) {
    EX = ex; EY = ey; EZ = ez; const t = now(), dt = lastT ? Math.min(0.05, t - lastT) : 0.016; lastT = t;
    // the towers of boxes at the Box Bar
    L.bar.towers.forEach((tx, i) => { const z = L.bar.tz, b = YY + 1, rows = [[-0.62, 0, 0.62], [-0.31, 0.31], [0]];
      rows.forEach((r, j) => r.forEach((dx, n) => boxAt(i, tx + dx, b + j * (BOX.h + BOX.lid + 0.005), z + (j === 0 ? 0.05 : 0), ((i * 3 + j * 5 + n * 7) % 5 - 2) * 0.09))); });
    SER.forEach((sr, i) => {   // the posters: over each tower, and behind each shop table
      put(G.quad, G.poster[i], L.bar.towers[i], YY + 4.4, L.bar.z0 + 1.03, 0, 3.4, 0, 0, null, true, 'pb' + i);
      const [tx, tz, side] = L.shop.tables[i]; put(G.quad, G.poster[i], tx + 0.5, YY + 3.6, side === 's' ? L.shop.z0 + 1.03 : L.shop.z1 - 0.03, side === 's' ? 0 : PI, 3.6, 0, 0, null, true, 'ps' + i); });
    if (S.daily !== today() && !(OPEN.on && OPEN.free)) boxAt(-1, L.gift.x + 0.5, YY + 1, L.gift.z + 0.5, t * 0.5, 1.25 + Math.sin(t * 3) * 0.02);
    if (OPEN.on) drawOpen();
    if (piecesReady) drawShelves();
    drawShop(); if (RAIN.on) drawRain();
    drawFly(dt); drawParts(dt);
  },
  hud(ctx, s) {
    placePrompt();
    const d = HUDS.d || 1;
    if (!OPEN.on && !RAIN.on) for (const zn of ZONES) { const a = zn.at(), dx = a[0] - P.x, dz = a[2] - P.z, dist = Math.sqrt(dx * dx + dz * dz); if (dist < 13 || dist > 80) continue;
      if (!LOBBY.spot(a[0], a[1], a[2])) continue; const p = LOBBY.spot(a[0], a[1], a[2]), l = label(zn.name, zn.icon, Math.round(15 * d)); const x = Math.round(p[0] - l.w / 2), y = Math.round(p[1] - l.h);
      ctx.globalAlpha = clamp((dist - 13) / 6, 0, 1) * 0.95; ctx.drawImage(l.c, x, y); LOBBY.ink(x, y, x + l.w, y + l.h); }
    ctx.globalAlpha = 1;
    for (let i = FLOATS.length - 1; i >= 0; i--) { const f = FLOATS[i]; f.t += 1 / 60; if (f.t > 1.2) { FLOATS.splice(i, 1); continue; }
      const p = LOBBY.spot(f.x, f.y + f.t * 0.8, f.z); if (!p) continue; const fs = Math.round(30 * d); ctx.font = `700 ${fs}px Fredoka, ui-rounded, sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.globalAlpha = clamp(1.6 - f.t * 1.4, 0, 1); ctx.lineWidth = Math.max(3, fs * 0.16); ctx.strokeStyle = '#1F1A17'; ctx.strokeText(f.text, p[0], p[1]); ctx.fillStyle = f.col; ctx.fillText(f.text, p[0], p[1]);
      const w = fs * 3; LOBBY.ink(p[0] - w, p[1] - fs, p[0] + w, p[1] + fs); }
    ctx.globalAlpha = 1;
  },
  npc, cam, menu: () => menu(), hideNames: true,
};
})();
