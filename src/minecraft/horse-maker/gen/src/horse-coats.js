/* horse-coats.js: draws Minecraft horse coats from a seed or from options. Grug Digital.
   One file, no page. Needs ../shared/horse-shape.js, horse-layout.js and coat-motion.js. In a browser it is window.HorseCoats; in Node, require('./horse-coats.js').
   How to call it: README.md one folder up. Every picture is painted by this code; nothing is taken from the game. */
(function (root, make) { function maybe() { try { return require('../shared/coat-motion.js'); } catch (e) { return null; } } if (typeof module === 'object' && module.exports) module.exports = make(require('../shared/horse-layout.js'), maybe()); else root.HorseCoats = make(root.HorseLayout, root.CoatMotion || null); })(typeof globalThis !== 'undefined' ? globalThis : this, function (HL, CM) {
/* Coats stand still. Movement is only made with make(design, { motion: true }) and only where coat-motion.js is there; the page and the pack never ask for it. */
'use strict';
/* ===== 1. Chance that repeats, noise and color ===== */
function rng(seed) { var a = seed >>> 0; return function () { a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function num(s) { if (typeof s === 'number') return s >>> 0; var h = 2166136261, i; for (i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h >>> 0; }
function hash(a, b, c) { var h = Math.imul(a | 0, 374761393) + Math.imul(b | 0, 668265263) + Math.imul(c | 0, 1274126177) | 0; h = Math.imul(h ^ h >>> 13, 1103515245); h = Math.imul(h ^ h >>> 16, 2246822519); return ((h ^ h >>> 13) >>> 0) / 4294967296; }
function smooth(t) { return t * t * (3 - 2 * t); }
function noise(x, y, z, s) {
  var X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z), a = smooth(x - X), b = smooth(y - Y), c = smooth(z - Z), r = 0, i;
  for (i = 0; i < 8; i++) r += hash(X + (i & 1), Y + (i >> 1 & 1), (Z + (i >> 2)) * 57 + s) * ((i & 1) ? a : 1 - a) * ((i >> 1 & 1) ? b : 1 - b) * ((i >> 2) ? c : 1 - c);
  return r;
}
function noise2(x, y, z, s) { return noise(x, y, z, s) * 0.68 + noise(x * 2.1 + 9, y * 2.1, z * 2.1, s + 7) * 0.32; }
function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
function hex(h) { var n = parseInt(h.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; }
function str(c) { return '#' + c.map(function (v) { return (v + 256).toString(16).slice(1); }).join(''); }
function lin(v) { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }
function gam(v) { v = clamp(v, 0, 1); return Math.round(255 * (v <= 0.0031308 ? v * 12.92 : 1.055 * Math.pow(v, 1 / 2.4) - 0.055)); }
function lab(c) {
  var r = lin(c[0]), g = lin(c[1]), b = lin(c[2]), l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b), m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b), s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s];
}
function rgb(o) {
  var l = Math.pow(o[0] + 0.3963377774 * o[1] + 0.2158037573 * o[2], 3), m = Math.pow(o[0] - 0.1055613458 * o[1] - 0.0638541728 * o[2], 3), s = Math.pow(o[0] - 0.0894841775 * o[1] - 1.291485548 * o[2], 3);
  return [gam(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s), gam(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s), gam(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s)];
}
var MIX = {}, RAMP = {};
function mix(a, b, t) { t = Math.round(clamp(t, 0, 1) * 16) / 16; if (!t || a === b) return a; if (t === 1) return b; var k = a + b + t; if (MIX[k]) return MIX[k]; var x = lab(hex(a)), y = lab(hex(b)); return MIX[k] = str(rgb([0, 1, 2].map(function (i) { return x[i] + (y[i] - x[i]) * t; }))); }
function shift(h, l, ch, hue) { var o = lab(hex(h)), k = 1 + (ch || 0), c = Math.cos(hue || 0), s = Math.sin(hue || 0); return str(rgb([clamp(o[0] + l, 0.04, 0.99), (o[1] * c - o[2] * s) * k, (o[1] * s + o[2] * c) * k])); }
function light(h) { return lab(hex(h))[0]; }
/* eight tones of a color, shadows cooler and richer, lights warmer. [4] is the color itself */
function ramp(h) {
  if (RAMP[h]) return RAMP[h]; var o = lab(hex(h)), out = [], t, k = 0.044 * (o[0] < 0.35 ? 0.72 : o[0] > 0.85 ? 0.85 : 1);
  for (t = -4; t <= 3; t++) out.push(rgb([clamp(o[0] + t * k, 0.05, 0.985), o[1] + (t < 0 ? -t * 0.003 : -t * 0.002), (o[2] + t * 0.005) * (t > 0 ? 1 - t * 0.04 : 1)]));
  return RAMP[h] = out;
}

/* ===== 2. Light and shadow from the horse's own build, in tones ===== */
function blob(a, a0, ra, b, b0, rb) { var d = Math.pow((a - a0) / ra, 2) + Math.pow((b - b0) / rb, 2); return d < 1 ? 1 - d : 0; }
function form(c) {
  var y = c.l[1], z = c.l[2], x = Math.abs(c.l[0]), g, t;
  switch (c.id) {
    case 'body':
      g = y + 8; z += 6;                                       // g: 0 at the back, 10 at the belly. z: -11 chest, 11 rump
      if (c.f === 'top') return 0.95 - (x < 0.6 && z > -4 ? 0.5 : 0) + (x > 4 ? 0.25 : 0);
      if (c.f === 'bottom') return -1.9;
      if (c.f === 'front') return 0.2 - g * 0.14 - (x < 0.6 ? 0.6 : 0) + 0.6 * blob(x, 2.6, 2, g, 5, 3.4);
      if (c.f === 'back') return 0.5 - g * 0.16 - (x < 1 && g > 3 ? 0.8 : 0) + 0.6 * blob(x, 3, 2.2, g, 4, 3.6);
      t = 0.85 - g * 0.17 - (g > 8 ? 0.55 : 0);
      t += 1.0 * blob(z, -7.4, 3.2, g, 4.4, 4.2) + 1.1 * blob(z, 7, 3.9, g, 3.8, 4.4) + 0.5 * blob(z, 0, 4.5, g, 4.2, 3);     // shoulder, thigh, ribs
      t -= 1.0 * blob(z - (g - 5) * 0.25, 2.9, 1.3, g, 7, 4) + 0.9 * blob(z + (g - 5) * 0.15, -3.9, 1.1, g, 6.8, 4.2);           // flank crease, behind the shoulder
      return t;
    case 'neck':
      if (c.f === 'back') return -0.6; if (c.f === 'front') return -0.5 - (y > 3 ? 0.4 : 0);
      return 0.45 - (y + 6) * 0.05 + 0.6 * blob(z, 1.6, 2.4, y, 0, 5) - (z < -1 ? 0.7 : 0) - (y < -4.6 ? 0.7 : 0);
    case 'head':
      if (c.f === 'top') return 1.0 - (x > 2 ? 0.2 : 0); if (c.f === 'bottom') return -1.8; if (c.f === 'back') return -0.8; if (c.f === 'front') return -0.1 - (y + 11) * 0.2;
      return 0.55 - (y + 11) * 0.22 + 1.0 * blob(z, 2, 2.6, y, -8, 2.2) - (y > -7 ? 0.5 : 0) - (z < -1 && y > -9 ? 0.4 : 0);
    case 'nose':
      if (c.f === 'top') return 0.95 - (x > 1 ? 0.35 : 0); if (c.f === 'bottom') return -1.8; if (c.f === 'front') return 0.35 - (y + 11) * 0.22; if (c.f === 'back') return -1.5;
      return 0.3 - (y + 11) * 0.2 - (z > -3 ? 0.4 : 0) + (z < -5 ? 0.25 : 0);
    case 'ear': return c.f === 'front' ? -0.4 : 0.5;
    case 'leg':
      y += 1; t = (y < 2 ? -0.7 + y * 0.35 : 0.1) + 0.6 * blob(y, 5.2, 1.4, 0, 0, 1) * (c.f === 'front' ? 1 : 0.5) - 0.55 * blob(y, 6.8, 1, 0, 0, 1);
      return t + (c.f === 'front' ? 0.3 : c.f === 'back' ? -0.45 : c.f === 'left' ? -0.9 : c.f === 'bottom' ? -1.6 : 0.2 - 0.3 * Math.abs(z - 1) / 2);
  }
  return 0;
}
/* short tufts that lie from nose to tail, in clumps; finer at x16 */
function fur(c, seed) {
  var D = c.D, al, ac;
  if (c.id === 'leg') { al = c.u; ac = c.v * c.side + 220; } else { al = c.u + c.v * 0.25; ac = c.v * c.side + ({ body: 0, neck: 60, head: 120, nose: 120, ear: 170 }[c.id] || 0); }
  var clump = noise(al / 3.6 + 20, ac / 1.9 + 40, 0.5, seed + 3) - 0.5, row = Math.floor(ac * D + 400), len = D === 1 ? 2 : 4, st = Math.floor((al * D + 200 + hash(row, 7, seed) * 5) / len), r = hash(row, st, seed);
  return clump * 1.5 + (r > 0.8 ? 0.55 : r < 0.2 ? -0.55 : 0) * (D === 1 ? 0.8 : 1);
}
/* a wobble for the edge of a marking, in model pixels, so it breaks up like fur */
function rag(c, seed, k) { return (hash(Math.floor((c.v * c.side + 40) * c.D), Math.floor((c.u + 40) * c.D / 2) + c.id.length * 31, seed + 11) - 0.5) * (k == null ? 1 : k); }

/* ===== 3. Patterns =====
   Each takes the design and gives a function that changes a pixel. q: { c: color, t: tones up or down, g: glows, so no shadow falls on it, soft: less fur showing, flat: none,
   m: [track, where in the round it starts, 0 to 1], from e.track(). The color of a moving pixel is its track's color at the start }
   s: the coat's own numbers: scale 0.7 to 1.4, amount 0 to 1. */
function near(pts, c, leg) {   // the two nearest points to a pixel, with their distance
  var a = 1e9, b = 1e9, p = null, X = leg ? c.l[0] : c.x, Y = leg ? c.l[1] : c.y, Z = leg ? c.l[2] : c.z;
  for (var i = 0; i < pts.length; i++) { var q = pts[i], d = (q.x - X) * (q.x - X) + (q.y - Y) * (q.y - Y) + (q.z - Z) * (q.z - Z); if (d < a) { b = a; a = d; p = q; } else if (d < b) b = d; }
  return { d: Math.sqrt(a), e: Math.sqrt(b), p: p };
}
function cells(e, gap, legGap) { var A = HL.scatter(e.R, gap), B = HL.scatter(e.R, legGap || Math.min(gap, 3), 'leg'); return function (c) { return near(c.id === 'leg' ? B : A, c, c.id === 'leg'); }; }
function grain(c, e) { return hash(Math.floor((c.u + 50) * e.D), Math.floor((c.v * c.side + 50) * e.D) + c.id.length * 77, e.n); }   // one chance for each pixel of the hide
/* where a pixel lies along the whole animal: 0 at the nose, 1 at the rump */
function along(c) { return c.id === 'nose' || c.id === 'head' ? (c.u + 7) / 60 : c.id === 'neck' ? 0.2 + (12 - c.u) / 75 : c.id === 'leg' ? 0.6 : 0.4 + (c.u + 11) / 38; }
/* how far down: 0 on the back, 1 at the belly, on to 2 at the hooves */
function down(c) { return c.id === 'leg' ? 1 + c.u / 11 : c.id === 'body' ? clamp((c.y - 3) / 10, 0, 1) : c.id === 'neck' ? clamp((c.v - 1) / 9, 0, 1) * 0.8 : clamp((c.l[1] + 11) / 5, 0, 1) * 0.6; }
/* small shapes of one color, laid on the hide. x8 and x16 have drawings of their own */
var STAMP = {
  star: [['.k.', 'kkk', '.k.'], ['..k..', '..k..', 'kkkkk', '.kkk.', '.k.k.']], blossom: [['.k.', 'kkk', '.k.'], ['.kk.kk.', '.kkkkk.', 'kkkkkkk', '.kkkkk.', 'kkk.kkk', '.k...k.']].map(function (s, i) { return i ? ['.kk.kk.', 'kkkkkkk', '.kkkkk.', '.kkkkk.', 'kkkkkkk', '.k...k.'] : s; }),
  heart: [['k.k', 'kkk', '.k.'], ['.k.k.', 'kkkkk', 'kkkkk', '.kkk.', '..k..']], leaf: [['kk', 'kk'], ['..kk', '.kkk', 'kkk.', 'kk..']], moon: [['kk', 'k.', 'kk'], ['.kkk', 'kk..', 'k...', 'kk..', '.kkk']], dot: [['k'], ['kk', 'kk']], spark: [['k'], ['.k.', 'kkk', '.k.']],
  snow: [['k.k', '.k.', 'k.k'], ['k.k.k', '.kkk.', 'kkkkk', '.kkk.', 'k.k.k']], sprinkle: [['kk'], ['kkk']], sprinkle2: [['k', 'k'], ['k', 'k', 'k']]
};
function stamps(e, kinds, gap, where) {   // where(p): whether one may sit there. Gives back the number of the stamp on a pixel, or 0
  var D = e.D, map = {}, n = 0, P = HL.scatter(e.R, gap), G = HL.scatter(e.R, Math.max(2.4, gap * 0.8), 'leg');
  function key(id, U, V) { return id + ',' + U + ',' + V; }
  P.concat(G).forEach(function (p) {
    var pick = e.R(), flip = e.R() < 0.5; if (where && !where(p)) return;
    var kind = kinds[Math.floor(pick * kinds.length)], S = STAMP[kind][D - 1], id = p.id === 'nose' ? 'head' : p.id, leg = p.id === 'leg', U = Math.floor((leg ? p.u : p.u + 40) * D), V = Math.floor((leg ? 0 : p.v * p.side + 40) * D); n++;
    S.forEach(function (row, j) { for (var i = 0; i < row.length; i++) if (row[i] === 'k') { var ii = (flip ? row.length - 1 - i : i) - (row.length >> 1), jj = j - (S.length >> 1); map[leg ? key('leg' + p.f, V + ii, U + jj) : key(id, U + ii, V + jj * p.side)] = n; } });
  });
  return function (c) { return (c.id === 'leg' ? map[key('leg' + c.f, Math.floor((c.a - c.w / 2)), Math.floor(c.u * D))] : map[key(c.id === 'nose' ? 'head' : c.id, Math.floor((c.u + 40) * D), Math.floor((c.v * c.side + 40) * D))]) || 0; };
}
function stripePhase(c, lean) {   // runs along the horse so that stripes stand upright on the barrel, lie flat on the rump and ring the neck and legs
  if (c.id === 'body') { var g = clamp(c.v - 5, 0, 10), r = clamp((c.u - 3) / 8, 0, 1); return c.u + c.v * lean * (c.u < 0 ? -0.5 : 1) + r * g * 0.55 + (c.f === 'back' ? (g - 4) * 0.35 : 0); }
  if (c.id === 'neck') return 30 + c.u + c.v * 0.18; if (c.id === 'leg') return 60 + c.u * 1.05; return 45 + c.u * 0.8 + c.v * 0.45;
}
/* Keys for things that brighten and dim again: a list of eight, each how far a color goes from a toward b */
function keys(a, b, list) { return list.map(function (t) { return mix(a, b, t); }); }
/* a change of light that adds to whatever is painted: d is a color difference [r, g, b] or one number for all three */
function adds(d, list) { return list.map(function (t) { return typeof d === 'number' ? [d * t, d * t, d * t] : d.map(function (v) { return v * t; }); }); }
function diff(a, b, k) { var x = hex(a), y = hex(b); return [0, 1, 2].map(function (i) { return (y[i] - x[i]) * (k || 1); }); }
var GLINT = [0, 0, 0, 0, 0, 0.45, 1, 0.45], TWINKLE = [0, 0.15, 0.5, 0.8, 0.9, 0.8, 0.5, 0.15];
var PATTERNS = {
  solid: function () { return function () {}; },
  dapple: function (e) { var F = cells(e, 2.5 * e.s.scale, 2.4); return function (c, q) { if (c.id === 'head' || c.id === 'nose') { q.c = mix(q.c, e.two, 0.25); return; } var n = F(c), w = c.id === 'leg' ? clamp(1 - c.u / 5, 0, 1) : c.id === 'neck' ? 0.6 : c.f === 'top' ? 0.8 : 1; var r = (0.75 + hash(n.p.n, 3, e.n) * 0.5) * e.s.scale; q.soft = 1; if (n.d < r) q.c = mix(q.c, e.two, 0.7 * w); else if (n.d < r + 0.55) q.c = mix(q.c, e.two, 0.3 * w); else q.t -= 0.5 * w; }; },
  roan: function (e) {   // white hairs mixed through the coat; head and lower legs stay dark
    return function (c, q) { var b = c.id === 'body' ? 1 : c.id === 'neck' ? 0.8 - c.u / 20 : c.id === 'leg' ? 0.65 - c.u / 6 : 0; if (b <= 0) return; var n = noise2(c.u / 3 + 30, c.v * c.side / 3 + 50, 1, e.n), r = hash(Math.floor((c.u + 60) * e.D + Math.floor((c.v + 40) * e.D) % 2 * 0.5), Math.floor((c.v * c.side + 60) * e.D), e.n); q.soft = 1; q.c = mix(q.c, e.two, b * (0.34 + (n - 0.5) * 0.5 + (r > 0.72 ? 0.2 : r < 0.2 ? -0.16 : 0))); };
  },
  tobiano: function (e) {   // rounded patches, white over the back and on all four legs
    return function (c, q) { if (c.id === 'head' || c.id === 'nose') return; if (c.id === 'leg') { if (c.u > 1.2 + rag(c, e.n, 1.2)) q.c = e.two; return; } var k = 6.6 * e.s.scale, n = noise2(c.x / k + 5, c.y / k + 5, c.z / k + 5, e.n) + (c.id === 'body' ? 0.10 - 0.012 * c.v : c.id === 'neck' && c.u > 8 ? -0.3 : 0); if (n + rag(c, e.n, 0.05) > 0.6 - e.s.amount * 0.18) q.c = e.two; };
  },
  overo: function (e) {   // jagged white from the belly up, the back stays dark
    return function (c, q) { if (c.id === 'leg') return; if (c.id === 'nose' || c.id === 'head') { if (c.f === 'top' || c.f === 'front' || c.v < 4.6 + rag(c, e.n, 1.6)) if (c.id === 'nose' || Math.abs(c.l[2]) < 6) q.c = e.two; return; } var d = c.id === 'body' ? 1 - Math.abs(c.v - 11) / 6 : 1 - Math.abs(c.v - 6) / 4, k = 5 * e.s.scale, n = noise2(c.u / k + 9, c.v * c.side / (k * 0.7) + 20, c.id === 'neck' ? 3.5 : 0.5, e.n); if (d > 0 && n + d * 0.3 + rag(c, e.n, 0.14) > 0.72 - e.s.amount * 0.14) q.c = e.two; };
  },
  patches: function (e) { return function (c, q) { var k = 5.4 * e.s.scale, leg = c.id === 'leg', n = leg ? noise2(c.l[0] / 4 + 3, c.l[1] / 4 + 3, c.l[2] / 4 + 3, e.n) : noise2(c.x / k + 5, c.y / k + 5, c.z / k + 5, e.n); if (n + rag(c, e.n, 0.04) > 0.62 - e.s.amount * 0.2) q.c = e.two; }; },
  threecolor: function (e) { var p = PATTERNS.patches(e); return function (c, q) { p(c, q); var k = 5 * e.s.scale, leg = c.id === 'leg', n = leg ? noise2(c.l[0] / 4 + 13, c.l[1] / 4 + 3, c.l[2] / 4 + 3, e.n + 50) : noise2(c.x / k + 5, c.y / k + 5, c.z / k + 5, e.n + 50); if (n > 0.57) q.c = e.acc; }; },
  blanket: function (e) {   // a pale rug over the rump with dark spots in it
    var F = cells(e, 2.7); return function (c, q) { if (c.id !== 'body') return; var edge = -1.5 + (c.v - 5) * 0.55 + (noise(c.v * c.side / 2.2 + 20, 1, 1, e.n) - 0.5) * 6 + rag(c, e.n, 1.4) - e.s.amount * 3; if (c.u < edge) return; q.c = e.two; var n = F(c); if (n.d < 0.75 + hash(n.p.n, 3, e.n) * 0.5) q.c = e.first; };
  },
  leopard: function (e) { var F = cells(e, 2.75 * e.s.scale, 2.8); return function (c, q) { var n = F(c), r = (c.id === 'body' ? 1.05 : c.id === 'neck' ? 0.9 : 0.72) * (0.6 + hash(n.p.n, 5, e.n) * 0.6) * e.s.scale; if (c.id === 'nose' || (c.id === 'head' && c.f !== 'top' && n.p.n % 2)) return; if (n.d < r) q.c = n.p.n % 4 === 0 ? e.acc : e.two; }; },
  snowflake: function (e) { var F = cells(e, 2.5 * e.s.scale, 3); return function (c, q) { var n = F(c), w = c.id === 'body' ? 1 : c.id === 'neck' ? 0.7 : 0; if (hash(n.p.n, 9, e.n) < w * 0.85 && n.d < 0.6 + hash(n.p.n, 5, e.n) * 0.45) q.c = e.two; }; },
  zebra: function (e) {
    var p = 3.1 * e.s.scale; return function (c, q) { if (c.id === 'nose') { if (c.u < -4.5) return; } if (c.id === 'body' && c.v > 18) return; var f = stripePhase(c, 0.12) + (noise(c.u / 4 + 9, c.v * c.side / 3 + 30, 1, e.n) - 0.5) * 2.6, k = c.id === 'leg' ? 2.6 : c.id === 'head' || c.id === 'nose' ? 2.1 : p, w = c.id === 'body' ? 0.5 - Math.max(0, c.v - 13) * 0.05 : 0.46; if (((f / k) % 1 + 1) % 1 < w) q.c = e.two; };
  },
  tiger: function (e) {
    var p = 3.9 * e.s.scale; return function (c, q) { if (c.id === 'nose') return; if (c.id === 'body' && c.v > 12.6 + rag(c, e.n, 1.6)) q.c = mix(q.c, e.acc, c.v > 13.8 ? 0.75 : 0.4); else if (c.id === 'leg' && c.v > 6) q.c = mix(q.c, e.acc, 0.5); var f = stripePhase(c, 0.1) + (noise(c.u / 3.4 + 9, c.v * c.side / 2.4 + 30, 1, e.n) - 0.5) * 2.4, leg = c.id === 'leg', k = leg ? 3 : c.id === 'head' ? 2.6 : p, i = Math.floor(f / k), g = hash(i, c.side, e.n), top = leg ? 0 : c.v, L = leg ? 9 : (c.id === 'body' ? 9 + g * 8 : 5 + g * 5), t = top / L; if (leg && c.f === 'left') return; if (t > 1) return; var w = (0.44 * Math.pow(1 - Math.abs(t * 1.5 - 0.5) / 1.5, 0.6)); if (((f / k) % 1 + 1) % 1 < w) q.c = e.two; };
  },
  brindle: function (e) { return function (c, q) { if (c.id === 'nose') return; var f = stripePhase(c, 0.2) + (noise(c.u / 2.2 + 9, c.v * c.side / 3 + 30, 1, e.n) - 0.5) * 3.4, n = noise(c.u / 2 + 3, c.v * c.side / 2.4 + 30, 7, e.n); if (((f / 2) % 1 + 1) % 1 < 0.42 && n > 0.36) q.c = mix(q.c, e.two, 0.8); }; },
  rosettes: function (e) { var F = cells(e, 3.5 * e.s.scale, 3); return function (c, q) { if (c.id === 'nose') return; var n = F(c), leg = c.id === 'leg' || c.id === 'head', R = (leg ? 1 : 1.62) * e.s.scale * (0.85 + hash(n.p.n, 5, e.n) * 0.25), a = Math.atan2(c.v - n.p.v, c.u - n.p.u) + n.p.n; if (n.d > R) return; if (leg || n.d > R - 0.95) { if (leg || Math.sin(a * 1.5) > -0.75) q.c = e.two; } else q.c = e.acc; }; },
  giraffe: function (e) { var F = cells(e, 3.7 * e.s.scale, 3); return function (c, q) { if (c.id === 'nose') return; if (c.id === 'leg' && c.u > 7.5) return; var n = F(c); if (n.e - n.d > (e.D === 1 ? 1.05 : 0.85)) { q.c = e.two; q.t += (hash(n.p.n, 2, e.n) - 0.5) * 1.1; } }; },
  scales: function (e) {   // rows of round scales, each over the one below, dark at its rim. A gleam runs along them
    var w = 4 * e.s.scale, G = e.track(adds(46, GLINT), 8, 0.15, 1); w = Math.round(w * e.D / 2) * 2 / e.D; return function (c, q) {
      if (c.id === 'nose' && c.u < -4) return; var U = c.id === 'leg' ? c.v * c.side + 60 : c.u + 60, V = c.id === 'leg' ? c.u + 0.5 : c.v, h = w * 0.5, H = h * 1.95, r = Math.floor(V / h), id = 0, d = 2, dy = 0, i;
      for (i = 1; i >= 0; i--) { var R = r - i, off = (R & 1) * w / 2, m = Math.round((U - off) / w), dx = (U - off - m * w) / (w / 2); dy = (V - R * h) / H; d = Math.pow(Math.abs(dx), 2.4) + dy * dy; if (d <= 1.02) { id = R * 97 + m; break; } }
      var f = hash(id, 4, e.n); q.c = mix(q.c, e.two, clamp(down(c) * 0.9 - 0.1 + (f - 0.5) * 0.3, 0, 1)); if (f > 0.9) q.c = mix(q.c, e.acc, 0.6); q.t += d > (e.D === 1 ? 0.62 : 0.68) ? -1.7 : dy < 0.55 && d < 0.4 ? 1.3 : 0.2; q.flat = 1; if (d <= 0.68) q.m = [G, along(c) * 1.2 + down(c) * 0.25];
    };
  },
  cracks: function (e) {   // glowing cracks, thicker and closer toward the hooves. Heat climbs through them
    var F = cells(e, 4.2 * e.s.scale, 3.2), T = e.track(keys(e.two, e.acc, [0, 0.3, 0.7, 1, 1, 0.8, 0.4, 0.1]), 8, 0.9); return function (c, q) { var n = F(c), dn = down(c), w = e.D === 1 ? 0.8 + dn * 0.15 : 0.42 + dn * 0.42, g = n.e - n.d + (noise(c.x / 1.7 + 9, c.y / 1.7 + 9, c.z / 1.7 + 9, e.n) - 0.5) * (e.D === 1 ? 0.3 : 0.9); q.soft = 1; if (c.id === 'nose' && c.u < -5) return; q.t += (hash(n.p.n, 3, e.n) - 0.5) * 1.2; if (noise(c.x / 5 + 3, c.y / 5, c.z / 5 + 3, e.n + 4) < 0.36 - dn * 0.2) return;
      if (g < w) { q.g = 1; q.m = [T, dn * 0.9 + noise(c.x / 5 + 3, c.y / 5, c.z / 5 + 3, e.n + 8) * 1.2 + (e.D === 2 && g < w * 0.5 ? 0.12 : 0)]; } else if (e.D === 2 && g < w + 0.7) q.c = mix(q.c, e.two, 0.3); };
  },
  crystal: function (e) {   // cut faces, each lit from above, with a bright upper edge. A gleam passes over them
    var one = e.D === 1, F = cells(e, (one ? 5 : 3.9) * e.s.scale, one ? 5 : 4), G = e.track(adds(58, GLINT), 8, 0.3, 1); return function (c, q) { var n = F(c), leg = c.id === 'leg', dy = (leg ? c.l[1] : c.y) - n.p.y, dz = (leg ? c.l[2] : c.z) - n.p.z, r = hash(n.p.n, 3, e.n), a = hash(n.p.n, 5, e.n) * 2 - 1, g = n.e - n.d; q.c = mix(q.c, e.two, Math.round(r * 4) / 4); q.flat = 1; q.t += (hash(n.p.n, 8, e.n) - 0.5) * (one ? 1 : 1.6) + (dy + dz * a * 0.8 < 0 ? 0.9 : -0.8) * (one ? 0.35 : 1); if (e.D === 2 && g < 0.5) { if (dy + dz * 0.4 < 0.1) { q.c = mix(q.c, e.acc, 0.85); q.t = 0.9; } else q.t -= 0.9; } else if (e.D === 1 && g < 0.4 && dy < -0.6) { q.c = mix(q.c, e.acc, 0.4); } q.m = [G, along(c) * 0.9 + down(c) * 0.35 + r * 0.25]; };
  },
  veins: function (e) {   // polished stone with a few thin veins that catch the light
    var F = cells(e, 7.5 * e.s.scale, 5.5), T = e.track(keys(e.acc, '#ffffff', [0, 0, 0, 0.2, 0.6, 0.2, 0, 0]), 8, 0.35); return function (c, q) { var n = F(c), wob = (noise(c.x / 2.6 + 9, c.y / 2.6 + 9, c.z / 2.6 + 9, e.n) - 0.5) * 3, g = Math.abs(n.e - n.d + wob * 0.6), cl = noise2(c.x / 6 + 4, c.y / 4 + 4, c.z / 6 + 4, e.n + 2); if (cl > 0.56) q.c = mix(q.c, e.two, 0.5); if (g < (e.D === 1 ? 0.5 : 0.36)) { q.m = [T, along(c) * 1.4 + down(c) * 0.5]; q.t += 0.5; } };
  },
  galaxy: function (e) {   // clouds of light that drift, with stars that come and go
    var S = stamps(e, e.D === 1 ? ['spark'] : ['dot', 'dot', 'spark'], 3.8, function () { return e.R() < 0.6; }), T = e.track([mix(e.first, e.two, 0.25), mix(e.first, e.two, 0.6), e.two, mix(e.two, e.acc, 0.55), e.acc, mix(e.two, e.acc, 0.4), e.two, mix(e.first, e.two, 0.6)], 30, 0.35), W = e.track(keys('#ffffff', e.first, TWINKLE), 7.5, 0.8);
    return function (c, q) { var k = 6.5 * e.s.scale, X = c.id === 'leg' ? c.l[0] + 20 : c.x, n = noise2(X / k + 4, c.y / (k * 0.7) + 4, c.z / k + 4, e.n), m = noise2(X / 5 + 14, c.y / 4 + 4, c.z / 5 + 4, e.n + 9), b = 1 - Math.abs(n - 0.52) / 0.2; q.t *= 0.5; if (b > 0.36) q.m = [T, b * 0.62 - 0.24 + (m - 0.5) * 0.5]; var r = grain(c, e), s = S(c); if (s || r > (e.D === 1 ? 0.972 : 0.985)) { q.m = [W, s ? hash(s, 3, e.n) * 0.3 : r * 97]; q.g = 1; q.t = 0; } };
  },
  flames: function (e) {   // tongues that climb from the belly and legs, and lick
    var T = e.track([e.two, mix(e.two, e.acc, 0.35), mix(e.two, e.acc, 0.8), e.acc, mix(e.two, e.acc, 0.6), e.two, mix(e.two, e.first, 0.2), e.two], 5, 0.85), L = e.track(keys(e.first, e.two, [1, 0.7, 0.3, 0.05, 0.1, 0.5, 0.9, 1]), 6, 0.6);
    return function (c, q) { if (c.id === 'head' || c.id === 'nose') return; var leg = c.id === 'leg', U = leg ? c.v * c.side + 50 : c.u + (c.id === 'neck' ? 70 : 0), base = leg ? 11 - c.u : c.id === 'body' ? 15 - c.v + 5 : c.u + 4, k = 3.2 * e.s.scale, i = Math.floor(U / k), f = U / k - i, pk = 1 - Math.abs(f - 0.5 - (hash(i, 6, e.n) - 0.5) * 0.5) * 2, H = 3.4 + hash(i, 5, e.n * (c.side > 0 ? 1 : 3)) * 5 * (0.6 + e.s.amount), h = (leg ? 8 : c.id === 'neck' ? 4 : 6) + pk * H; if (leg) h = 7 + pk * 4; if (c.f === 'top') return; if (base < h * 0.74) { q.g = 1; q.m = [T, 0.42 - base * 0.1 + hash(i, 9, e.n) * 0.3]; } else if (base < h * 1.02) { q.g = 1; q.m = [L, hash(i, 7, e.n) * 0.5 - base * 0.06 + (base / h - 0.74) * 1.2]; } };
  },
  drip: function (e) {   // icing that runs down from the back, with sprinkles
    var S = stamps(e, ['sprinkle', 'sprinkle2'], 2.3), leg = e.D; return function (c, q) { if (c.id === 'leg') return; var U = c.u + 40 + (c.id === 'neck' ? 40 : c.id === 'body' ? 0 : 80), k = 2.6 * e.s.scale, i = Math.floor(U / k), f = Math.abs(U / k - i - 0.5) * 2, H = (c.id === 'body' ? 7.5 : c.id === 'neck' ? 4.5 : 3.6) + hash(i, c.side + 3, e.n) * (c.id === 'body' ? 5.5 : 2.2), edge = H - f * f * 2; if (c.v < edge) { q.c = e.two; if (c.v > edge - 1) q.t -= 0.9; else if (c.f !== 'top' && c.v < 6.2 && c.id === 'body') q.t += 0.7; var n = S(c); if (n && c.v < edge - 1.2) { q.c = [e.acc, e.hair[1], e.first][n % 3]; q.t += 0.6; } } else if (c.v < edge + 1) q.t -= 0.7; };
  },
  waves: function (e) {   // rows of waves with a pale crest that roll, deeper toward the feet
    var w = 7 * e.s.scale, T = e.track(adds(diff(mix(e.first, e.two, 0.5), e.acc, 0.8), [1, 0.35, 0, 0, 0, -0.05, -0.05, 0.25]), 10, 0.1, 1); return function (c, q) { if (c.id === 'head' || c.id === 'nose') return; var U = c.id === 'neck' ? -c.u - 3 : c.id === 'leg' ? c.v * c.side + 30 : c.u, V = c.id === 'leg' ? 16.5 + c.u : c.id === 'neck' ? c.v + 5.5 : c.v, i = Math.floor((V - 5) / 3.7), f = (((U / w + 9) % 1) + 1) % 1, y = (V - 5 + Math.sqrt(1 - (2 * f - 1) * (2 * f - 1)) * 2.6) / 3.7; q.c = mix(e.first, e.two, clamp((V - 5) / 18, 0, 1)); q.t *= 0.7; if (V > 5) q.m = [T, y - 0.02]; };
  },
  clouds: function (e) {   // heaped clouds with flat undersides
    var L = [], s, i, k; for (s = -1; s <= 1; s += 2) { var u = -11 + e.R() * 3; for (i = 0; u < 13; i++) { var big = 1.5 + e.R() * 1.1, C = { s: s, v: (i % 2 ? 9 : 13.2) + e.R() * 2.2, p: [[u, big]] }; for (k = 0; k < 2; k++) { C.p.push([u + (k ? 1 : -1) * (big * 0.9 + 0.5), big * (0.55 + e.R() * 0.25)]); } if (e.R() < 0.6) C.p.push([u + (e.R() < 0.5 ? -1 : 1) * (big * 1.9), big * 0.45]); L.push(C); u += big * 2.1 + 0.8 + e.R() * 2.4; } }
    return function (c, q) { if (c.id === 'leg') { var h = 2.2 + Math.sin(c.v * c.side * 1.3 + 1) * 1.1; if (c.u < h) { q.c = e.two; q.t += c.u > h - 1 ? -0.9 : 0.3; } return; } if (c.id === 'head' || c.id === 'nose') return; var U = c.id === 'neck' ? 40 : c.u, V = c.v, best = 0; if (c.id === 'neck') { if (V > 5.4 + Math.sin(c.u * 1.2) && V < 9 && c.u < 6) { q.c = e.two; q.t += 0.2; } return; } for (var i = 0; i < L.length; i++) { var C = L[i]; if (C.s !== c.side || V > C.v || V < C.v - 6) continue; for (var k = 0; k < C.p.length; k++) { var r = C.p[k][1], d = Math.hypot(U - C.p[k][0], (V - C.v + r * 0.55) * 1.05); if (d < r) best = Math.max(best, C.v - V < 0.95 ? 1 : V < C.v - r * 1.05 ? 3 : 2); } } if (best) { q.c = e.two; q.t = q.t * 0.4 + [0, -1.1, 0.1, 0.9][best]; } };
  },
  blossoms: function (e) {
    var one = e.D === 1, S = stamps(e, ['blossom'], (one ? 5.8 : 4.3) * e.s.scale, function (p) { return p.id !== 'head' && p.id !== 'nose' && (p.id !== 'leg' || (p.u < 7 && e.R() < 0.5)); }), L = stamps(e, ['leaf'], 3.4, function (p) { return p.id !== 'head' && p.id !== 'nose' && e.R() < (one ? 0.3 : 0.75); });
    return function (c, q) { var n = S(c); if (one) q.t *= 0.6; if (n) { q.c = (one && (e.spec.sure || '').indexOf('a') < 0) || n % 3 ? e.two : e.acc; q.t = q.t * 0.4 + 0.5; } else if (L(c)) { q.c = one ? mix(q.c, e.leaf || '#5d8a4a', 0.55) : e.leaf || '#5d8a4a'; q.t *= 0.6; } };
  },
  shapes: function (e) { var T = e.track(adds(70, [0, 0, 0.1, 0.5, 1, 0.5, 0.1, 0]), 7.5, 0.3, 1), S = stamps(e, [e.s.stamp || 'star'], 3.5 * e.s.scale, function (p) { return p.id !== 'nose' && p.id !== 'head' && (p.id !== 'leg' || e.R() < 0.6); }); return function (c, q) { var n = S(c); if (n) { q.c = n % 3 ? e.two : e.acc; q.t = q.t * 0.35 + 0.4; q.m = [T, hash(n, 3, e.n)]; } }; },
  moss: function (e) {   // greenery that grows over the back and hangs down in strands
    var S = stamps(e, ['dot'], 3.1), T = e.track(keys(e.acc, e.two, [0, 0, 0.35, 0.8, 0.9, 0.6, 0.2, 0]), 8, 0.85); return function (c, q) { var leg = c.id === 'leg'; if (c.id === 'nose' && c.u < -4.5) return; var U = c.u + (c.id === 'neck' ? 50 : c.id === 'body' ? 0 : 90), col = Math.floor(U * (e.D === 1 ? 1 : 1.5) + 200), H = c.id === 'body' ? 6 + noise(U / 3 + 9, c.side + 3, 1, e.n) * 7 + hash(col, c.side, e.n) * 4 : c.id === 'neck' ? 3 + noise(U / 3 + 9, c.side + 3, 1, e.n) * 6 : 1.5 + hash(col, c.side, e.n) * 2.6; if (leg) { if (c.u < 2.6 + hash(c.a + c.f.length * 9, 1, e.n) * 3 && hash(c.a + c.f.length * 9, 2, e.n) > 0.35) { q.c = e.two; q.t += hash(c.b, c.a, e.n) - 0.6; } return; } if (c.v < H) { q.c = e.two; q.t += (hash(Math.floor(c.u * e.D + 90), Math.floor(c.v * e.D * c.side + 90), e.n) - 0.5) * 2.2 - (c.v > H - 1.1 ? 0.7 : 0); var n = S(c); if (n && c.v < H - 1) { q.m = [T, hash(n, 3, e.n) * 0.5 - 0.15]; q.t = 0.6; } } };
  },
  bolts: function (e) {   // forked lightning down the sides
    var A = e.track(keys(e.acc, e.first, [0, 0, 0.15, 0.35, 0.5, 0.5, 0.3, 0.1]), 12, 0.9), B = e.track(keys(e.two, e.first, [0.1, 0.15, 0.3, 0.48, 0.62, 0.62, 0.45, 0.25]), 12, 0.7), L = []; [-1, 1].forEach(function (s) { var u = -8.5 + e.R() * 2.5; while (u < 11.5) { var x = u, v = 4.4 + e.R(), pts = [[x, v]], way = e.R() < 0.5 ? 1 : -1; while (v < 13.5) { v += 2.4 + e.R() * 0.9; x -= way * 1.7; pts.push([x, v]); v += 0.2; x += way * (2.6 + e.R() * 0.6); pts.push([x, v]); } L.push({ s: s, p: pts }); var m = pts[1]; L.push({ s: s, p: [m, [m[0] - way * 2.2, m[1] + 2.2]] }); u += (7 + e.R() * 2) * e.s.scale; } });
    var NL = [[2, 1], [5, 3], [3.6, 3.6], [6.4, 6]];
    function seg(a, b, x, y) { var dx = b[0] - a[0], dy = b[1] - a[1], t = clamp(((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy), 0, 1), ex = a[0] + t * dx - x, ey = a[1] + t * dy - y; return Math.sqrt(ex * ex + ey * ey); }
    return function (c, q) { var d = 9, i, k, id = 0, z; if (c.id === 'body') for (i = 0; i < L.length; i++) { if (L[i].s !== c.side) continue; for (k = 1; k < L[i].p.length; k++) { z = seg(L[i].p[k - 1], L[i].p[k], c.u, c.v); if (z < d) { d = z; id = i >> 1; } } } else if (c.id === 'neck') for (k = 1; k < NL.length; k++) d = Math.min(d, seg([NL[k - 1][1] * 1.2 + 1, NL[k - 1][0] + 1.4], [NL[k][1] * 1.2 + 1, NL[k][0] + 1.4], c.u, c.v));  if (d < (e.D === 1 ? 0.6 : 0.42)) { q.g = 1; q.m = [A, id * (e.moves ? 0.17 : 0.06) - (e.moves ? 0.1 : 0)]; } else if (d < (e.D === 1 ? (e.spec.sure || '').indexOf('p') < 0 ? 0.6 : 1 : 0.85)) { q.g = 1; q.m = [B, id * (e.moves ? 0.17 : 0.06) - (e.moves ? 0.1 : 0)]; } else { var n = noise2(c.x / 5 + 4, c.y / 3.4 + 4, c.z / 5 + 4, e.n); if (n > 0.52) q.t += 1.1; else if (n < 0.4) q.t -= 0.8; } };
  },
  bones: function (e) {   // a painted skeleton
    return function (c, q) { var on = 0, z = c.u, g = c.v - 5, x = Math.abs(c.l[0]), m; if (c.id === 'body') { if (c.f === 'top') on = x < 1.05 && Math.floor(z + 40) % 2 === 0 || x < 0.55 || (z > -5.6 && z < 3 && (((z + 40 + x * 0.3) / 2) % 1) < 0.5); else if (c.f === 'back') on = g < 7 && Math.abs(x - 2.6) < 1; else if (c.f === 'front') on = x < 1 && g < 8 && Math.floor(g) % 2 === 0; else if (c.f !== 'bottom') { on = z > -5.6 && z < 3.2 && g < 8 - Math.max(0, z) * 0.9 && (((z + 40 - g * 0.12) / 2) % 1) < 0.5; if (blob(z, -8, 1.7, g, 3.4, 3.4) > 0 || (Math.abs(z + 8 + (g - 6) * 0.3) < 0.8 && g >= 5)) on = 1; if (blob(z, 7, 2.6, g, 2.8, 2.6) > 0 && blob(z, 7.2, 1.2, g, 3, 1.1) <= 0 || (Math.abs(z - 8 + (g - 6) * 0.12) < 0.9 && g >= 5)) on = 1; } } else if (c.id === 'neck') on = c.f !== 'front' && Math.abs(c.v - 5 - (6 - c.u) * 0.12) < 1.3 && Math.floor(c.u * 0.75 + 0.2) % 2 === 0 || (c.v > 4 && c.v < 5.2); else if (c.id === 'leg') { m = c.f === 'front' || c.f === 'back' ? c.a / c.D - 2 : c.l[2] - 1; on = Math.abs(m) < 1.02 && c.u < 8.6 || (Math.abs(m) < 2 && Math.abs(c.u - 5.1) < 0.7); if (c.f === 'left') on = 0; } else if (c.id === 'head' || c.id === 'nose') { on = c.f !== 'bottom'; if (c.id === 'nose' && (c.f === 'right' || c.f === 'left') && Math.abs(c.l[1] + 7.5) < 0.6) on = c.D === 1 ? Math.floor(c.l[2] + 20) % 2 : Math.floor((c.l[2] + 20) * 1) % 2; } if (on) { q.c = e.two; q.t = q.t * 0.6 + 0.3; } };
  },
  circuit: function (e) {   // signals run along the lines
    var P = e.track(keys(e.two, mix(e.two, '#ffffff', 0.65), [0, 0, 0, 0.1, 0.6, 1, 0.4, 0.05]), 5, 0.9), Q = e.track(keys(e.acc, mix(e.acc, e.first, 0.55), [0, 0.1, 0.4, 0.8, 1, 0.8, 0.4, 0.1]), 6, 0.9), L = [], i, s; for (s = -1; s <= 1; s += 2) for (i = 0; i < 7; i++) { var u = -10.5 + (i % 2) * 9 + e.R() * 4, v = 2 + i * 2, len = 3 + e.R() * 5, st = (e.R() < 0.5 ? -1 : 1); L.push({ s: s, a: Math.floor(u) + 0.5, b: Math.floor(u + len) + 0.5, v: Math.floor(v) + 0.5, st: st, c: Math.floor(u + len + 2 + e.R() * 5) + 0.5 }); }
    return function (c, q) { var D = e.D, r = 0.5 / D + 0.01, U = c.u, V = c.v, on = 0, node = 0; if (c.id === 'body') L.forEach(function (l) { if (l.s !== c.side) return; if (Math.abs(V - l.v) < r && U > l.a && U < l.b) on = 1; if (Math.abs(U - l.b) < r && (V - l.v) * (V - l.v - l.st) <= 0.3) on = 1; if (Math.abs(V - l.v - l.st) < r && U > l.b && U < l.c) on = 1; if (Math.abs(V - l.v) < 0.6 && Math.abs(U - l.a) < 0.6 || Math.abs(V - l.v - l.st) < 0.6 && Math.abs(U - l.c) < 0.6) node = 1; }); else if (c.id === 'neck') { on = Math.abs(V - 5.5) < r && U < 9 || Math.abs(U - 4.5) < r && V > 3 && V < 8 || Math.abs(V - 7.5) < r && U < 5; node = Math.abs(U - 9.5) < 0.6 && Math.abs(V - 5.5) < 0.6; } else if (c.id === 'leg') { var m = c.v; on = Math.abs(m - 4.5) < r && c.side > 0 && c.u < 7.5 || Math.abs(m - 0.5) < r && c.side > 0 && c.u < 4.5; node = Math.abs(m - 4.5) < 0.6 && c.side > 0 && Math.abs(c.u - 8) < 0.6 || Math.abs(m - 0.5) < 0.6 && c.side > 0 && Math.abs(c.u - 5) < 0.6; } else if (c.id === 'head') { on = c.f !== 'top' && Math.abs(c.l[1] + 7.5) < r; } if (node) { q.g = 1; q.m = [Q, U * 0.13]; } else if (on) { q.g = 1; q.m = [P, c.id === 'leg' ? -c.u / 9 : -U / 12 + V * 0.17]; } else { q.t = q.t * 0.7; if (hash(Math.floor((U + 40) / 3), Math.floor((V * c.side + 40) / 3), e.n) > 0.6) q.t -= 0.6; } };
  },
  honeycomb: function (e) { var G = e.track(adds(48, GLINT), 8, 0.15, 1), w = 3.3 * e.s.scale; return function (c, q) { if (c.id === 'nose') return; var leg = c.id === 'leg', U = leg ? c.v * c.side + 60 : c.u + 60, V = leg ? c.u + 40 : c.v * c.side + 60, h = w * 0.866, r = Math.round(V / h), a = 1e9, b = 1e9, id = 0, i, j; for (i = r - 1; i <= r + 1; i++) { var off = (i & 1) * w / 2, m = Math.round((U - off) / w); for (j = m - 1; j <= m + 1; j++) { var d = Math.hypot(U - off - j * w, V - i * h); if (d < a) { b = a; a = d; id = i * 57 + j; } else if (d < b) b = d; } } var f = hash(id, 3, e.n); if (b - a < (e.D === 1 ? 0.85 : 0.6)) q.c = e.two; else { if (f < 0.34) { q.c = e.acc; q.t += 0.3; } q.t += (f - 0.5) * 0.8; q.m = [G, along(c) + down(c) * 0.3]; } }; },
  quilt: function (e) { var k = 3 * Math.round(e.s.scale * 1.34); k = k < 3 ? 3 : k; return function (c, q) { if (c.id === 'nose' || c.id === 'head') return; var leg = c.id === 'leg', U = leg ? c.v * c.side + 42 : c.u + 41, V = leg ? c.u + 20 : c.v * c.side + 42, i = Math.floor(U / k), j = Math.floor(V / k), h = Math.floor(hash(i, j, e.n) * 4), fu = U - i * k, fv = V - j * k, D = e.D; q.c = [q.c, e.two, e.acc, mix(e.first, e.two, 0.5)][(i + 2 * j + (h > 2 ? 1 : 0)) % 4 < 0 ? 0 : (i + 2 * j + (h > 2 ? 1 : 0)) % 4]; q.t *= 0.7; if (fu < 1 / D || fv < 1 / D) q.t -= 1.6; else if (D === 2 && (fu < 2 / D || fv < 2 / D) && Math.floor(U * D + V * D) % 2) q.t += 1.8; }; },
  checker: function (e) { var k = 2 * Math.max(1, Math.round(e.s.scale * 1.2)); return function (c, q) { if (c.id === 'nose' || c.id === 'head') return; var leg = c.id === 'leg', U = leg ? c.v * c.side + 42 : c.u + 42, V = leg ? c.u + 20 : c.v * c.side + 40, on = (Math.floor(U / k) + Math.floor(V / k)) & 1; if (on) q.c = e.two; }; },
  swirl: function (e) {   // candy stripes that wind round the whole horse
    var k = 4.6 * e.s.scale; return function (c, q) { if (c.id === 'nose' && c.u < -5) return; var f = c.id === 'leg' ? c.u * 0.9 + c.v * c.side * k / 16 : (c.id === 'neck' ? -c.u : c.u) + c.v * 0.75, t = ((f / k) % 1 + 1) % 1; if (t < 0.46) q.c = e.two; else if (c.id === 'body' && t > 0.66 && t < 0.66 + (e.D === 1 ? 0.22 : 0.14)) q.c = e.acc; };
  },
  rainbow: function (e) { var N = ['#f25c6a', '#f79a4c', '#f9d65c', '#8fd06a', '#4fc7b8', '#5fa8ee', '#8f7be6', '#e071c4'], T = e.track(N, 40, 0.1); return function (c, q) { if (c.id === 'nose' || c.id === 'head') return; var f = c.id === 'leg' ? 20 + c.u : c.id === 'neck' ? c.v * 1.4 + 2 : c.v + Math.sin(c.u / 3.6 + e.n % 7) * 1.5, k = c.id === 'leg' ? 1.9 : 2.5 * e.s.scale, i = Math.floor(f / k); q.m = [T, i / 8 + 0.01]; q.t *= 0.8; }; },
  aurora: function (e) {   // curtains of light that sway, under quiet stars
    var A = e.track(adds(diff(e.two, e.acc, 0.8), [0, 0.15, 0.6, 1, 0.8, 0.3, 0, -0.1]), 12, 0.75, 1), W = e.track(keys('#ffffff', e.first, TWINKLE), 7.5, 0.8);
    return function (c, q) { var X = c.id === 'leg' ? c.v * c.side : c.u, f = Math.sin(X / 3 + e.n % 9 + Math.sin(X / 1.9) * 0.6) * 2.4 + 9, V = c.id === 'leg' ? c.u + 14 : c.id === 'neck' ? c.v + 4 : c.id === 'body' ? c.v : c.v + 5, d = V - f, ray = hash(Math.floor((X + 50) * (e.D === 1 ? 1 : 2)), 5, e.n), L = 4.5 + ray * 3.5, r = grain(c, e); q.t *= 0.6; if (d < 0 && d > -L) { var t = -d / L; q.c = t < 0.4 ? mix(e.acc, e.two, 0.35 + t) : mix(e.two, q.c, (t - 0.4) / 0.6); if (t < 0.6) { q.g = 1; q.t = ray - 0.9; q.m = [A, X / 11 + ray * 0.25]; } } else if (r > 0.985) { q.m = [W, r * 97]; q.g = 1; q.t = 0; } };
  },
  ripples: function (e) {   // rings that spread on water
    var F = cells(e, 6.2 * e.s.scale, 5), T = e.track(adds(diff(mix(e.first, e.two, 0.5), e.acc, 0.62), [1, 0.4, 0.05, 0, -0.12, -0.12, 0, 0.3]), 6, 0.1, 1); return function (c, q) { if (c.id === 'nose' && c.u < -5) return; var n = F(c), k = c.id === 'leg' ? 2.8 : 3.3; q.c = mix(q.c, e.two, clamp(down(c) * 0.7 - 0.05, 0, 1)); q.t *= 0.6; if (n.d < 4.4) q.m = [T, 1.02 - n.d / k + hash(n.p.n, 3, e.n)]; };
  },
  fall: function (e) {   // snow and rain that fall, or embers and bubbles that rise
    var up = e.s.rise, T = e.track(adds(diff(e.first, e.acc, 0.92), [1, 0.45, 0, 0, 0, 0, 0, 0]), e.s.quick ? 3 : up ? 7.5 : 10, up ? 0.7 : 0.45, 1), T2 = e.track(adds(diff(e.first, up ? e.two : e.acc, up ? 0.9 : 0.8), [1, 0.45, 0, 0, 0, 0, 0, 0]), e.s.quick ? 4 : 12, up ? 0.6 : 0.35, 1);
    return function (c, q) { if (c.id === 'nose' && c.u < -5) return; var leg = c.id === 'leg', U = leg ? c.v * c.side + 30 : c.u + (c.id === 'neck' ? 60 : c.id === 'head' || c.id === 'nose' ? 90 : 0) + 40, V = leg ? c.u + 15 : c.v, i = Math.floor(U), h = hash(i, c.side, e.n), small = e.D === 2 && hash(i, 5, e.n) > 0.5, L = 8; q.t *= 0.7;
      if (e.s.cover && !leg && c.v < (c.id === 'body' ? 5.6 : 1.6) + hash(Math.floor(U * e.D), c.side + 5, e.n) * 2.2) { q.c = e.acc; q.t += 0.3; return; } if (e.s.cover && leg && c.u > 7.6 - hash(Math.floor((c.v * c.side + 9) * e.D), 2, e.n) * 2) { q.c = e.acc; return; }
      q.c = mix(q.c, e.two, clamp(up ? down(c) * 0.55 - 0.2 : 0.35 - down(c) * 0.4, 0, 1)); if (h < 0.42 || (small && (U * 2 | 0) % 2)) return; q.m = [h > 0.7 ? T : T2, (up ? 1 : -1) * V / L + hash(i, c.side + 9, e.n)]; };
  },
  smoke: function (e) {   // dark wisps that rise
    var T = e.track(keys(e.first, e.two, [0, 0, 0.25, 0.6, 1, 0.7, 0.3, 0.05]), 16, 0.3); return function (c, q) { var X = c.id === 'leg' ? c.l[0] + 20 : c.x, y = c.id === 'leg' ? c.y + 1 : c.y, n = noise2(X / 6 + 4, y / 5 + 4, c.z / 5.5 + 4, e.n), w = noise(X / 2.6 + 4, y / 3 + 4, c.z / 2.6 + 4, e.n + 3); q.t *= 0.45; q.soft = 1; q.m = [T, n * 2.1 + w * 0.35 + y * 0.06]; if (c.id === 'nose' && c.u < -5) q.m = null; };
  },
  rays: function (e) {   // a sun on each flank, its rays turning slowly
    var T = e.track(adds(diff(e.first, e.acc, 0.85), [1, 0.7, 0.15, 0, 0, 0, 0.15, 0.7]), 15, 0.55, 1), S = e.track(keys(e.acc, e.two, [0, 0.1, 0.3, 0.45, 0.5, 0.45, 0.3, 0.1]), 7.5, 0.7); return function (c, q) { if (c.id === 'head' || c.id === 'nose') return; q.t *= 0.7; if (c.id === 'leg') { q.c = mix(q.c, e.two, clamp(0.5 - c.u / 9, 0, 1)); return; } var U = c.id === 'neck' ? -11 - (12 - c.u) * 0.9 : c.u, V = c.id === 'neck' ? c.v + 1 : c.v, d = Math.hypot(U + 0.5, V - 9.5), a = Math.atan2(V - 9.5, U + 0.5) / (2 * Math.PI) * 8; if (d < 2.5 * e.s.scale) { q.g = 1; q.m = [S, d * 0.1]; return; } q.c = mix(e.two, q.c, clamp((d - 2.5) / 9, 0, 1)); if (d > 3.4 * e.s.scale) q.m = [T, a * c.side + 0.5]; };
  },
  ore: function (e) {   // rock with gems in it that catch the light
    var F = cells(e, 4.6 * e.s.scale, 4.4), K = cells(e, 2.6, 2.4), T = e.track(keys(e.two, '#ffffff', [0, 0, 0, 0.15, 0.6, 0.15, 0, 0]), 8, 0.35), T2 = e.track(keys(e.acc, '#ffffff', [0, 0, 0, 0.15, 0.6, 0.15, 0, 0]), 10, 0.35);
    return function (c, q) { if (c.id === 'nose' && c.u < -5) return; var r = K(c), n = F(c), h = hash(Math.floor((c.u + 40) * (e.D === 1 ? 1 : 1.34)), Math.floor((c.v * c.side + 40) * (e.D === 1 ? 1 : 1.34)), e.n); q.flat = 1; q.t += (hash(r.p.n, 4, e.n) - 0.5) * 2.2 + (r.e - r.d < 0.5 ? -0.9 : 0); if (n.d < 1.75 && h < 0.5 - Math.max(0, n.d - 1) * 0.3) { q.m = [n.p.n % 3 ? T : T2, hash(n.p.n, 6, e.n) + h * 0.3]; q.t = h < 0.16 ? 1 : 0; } else if (n.d < 2.3) q.t -= 0.5; };
  },
  wind: function (e) {   // gusts that stream from nose to tail
    var T = e.track(adds(diff(e.first, e.acc, 0.9), [1, 0.8, 0.45, 0.15, 0, 0, 0, 0.5]), 6, 0.3, 1), T2 = e.track(adds(diff(e.first, e.two, 0.85), [1, 0.7, 0.35, 0.1, 0, 0, 0, 0.5]), 8, 0, 1); return function (c, q) { if (c.id === 'leg') { q.c = mix(q.c, e.two, clamp(c.u / 12, 0, 1)); return; } var U = c.id === 'neck' ? -11 - c.u : c.id === 'head' || c.id === 'nose' ? -24 + c.u : c.u, w = Math.sin(U / 4.2 + e.n % 7) * 1.5, r = Math.floor((c.v + w + 20) / (e.D === 1 ? 1 : 0.5)), h = hash(r, c.side, e.n); q.t *= 0.7; if (h < 0.45 || (e.D === 2 && hash(r >> 1, c.side + 3, e.n) < 0.35)) return; q.m = [h > 0.72 ? T : T2, 1 - U / 13 + hash(r, 7, e.n)]; };
  }
};
/* ground: which coat a pattern suits. the numbers: how likely each is within its family */
var KIND = {
  natural: { solid: 5, dapple: 4, roan: 3, tobiano: 4, overo: 3, blanket: 3, leopard: 3, snowflake: 2, brindle: 1 }, wild: { zebra: 3, tiger: 3, rosettes: 3, giraffe: 3, patches: 3, threecolor: 2, leopard: 1, bones: 1 },
  fantasy: { galaxy: 3, cracks: 3, crystal: 3, scales: 3, flames: 2, drip: 2, waves: 2, clouds: 2, blossoms: 3, shapes: 3, moss: 2, bolts: 2, veins: 2, circuit: 2, honeycomb: 1, quilt: 2, checker: 1, swirl: 2, rainbow: 1, aurora: 2, bones: 1, dapple: 1, zebra: 1, tiger: 1 }
};

/* ===== 4. Hair, feet, face ===== */
/* Mane and tail styles. L: how far the mane falls down the neck, model pixels. cut: how ragged the ends are. slant: how the locks lie */
var MANES = { short: { L: 1.1, r: 0.8, slant: 0.5, fore: 2.6 }, medium: { L: 2.4, r: 1.4, slant: 1.1, fore: 4 }, long: { L: 4.1, r: 2, slant: 1.4, fore: 5.4 }, curly: { L: 3.6, r: 1.3, slant: 0.9, fore: 4.6, curl: 1 }, braided: { L: 2.2, r: 0, slant: 0, fore: 2.4, braid: 1 }, spiky: { L: 0.3, r: 0.4, slant: 0.4, fore: 1.4, spike: 1 } };
var TAILS = { full: { end: 13.6, r: 2.4 }, trimmed: { end: 11, r: 1 }, curly: { end: 13.4, r: 2, curl: 1 }, braided: { end: 13, r: 1, braid: 1 }, tied: { end: 13.6, r: 2.6, tie: 1 } };
var HAIR = {   // how the hair's three colors run from root (0) to tip (1); k: which lock
  plain: function (t, k, H) { return H[0]; }, tips: function (t, k, H) { return t > 0.62 + (k - 0.5) * 0.25 ? H[1] : H[0]; }, roots: function (t, k, H) { return t < 0.32 + (k - 0.5) * 0.2 ? H[1] : H[0]; }, streaks: function (t, k, H) { return k > 0.68 ? H[1] : H[0]; },
  fade: function (t, k, H) { return t < 0.5 ? mix(H[0], H[1], Math.round(t * 8) / 4) : mix(H[1], H[2], Math.round((t - 0.5) * 8) / 4); }, bands: function (t, k, H) { return H[Math.floor(clamp(t, 0, 0.999) * 6) % 3]; }, mixed: function (t, k, H) { return H[Math.floor(k * 2.999)]; }
};
function hair(c, e) {   // a pixel of mane, tail or forelock, or of the neck and head where hair falls over it. null: no hair here
  var D = c.D, H = e.hair, sp = e.spec, fx = HAIR[sp.hair.look] || HAIR.plain, M = MANES[sp.mane], T, z = c.l[2], y = c.l[1], q, k, t, len, x = c.l[0], tone, lock;
  function out(c0, tn, cut) { return { c: c0, t: tn, g: sp.hair.glow ? 1 : 0, cut: cut, m: e.flow ? [e.flow, 1 - tt * 1.1 + kk * 0.35] : null }; }
  var tt = 0, kk = 0;
  if (c.id === 'tail') {
    T = TAILS[sp.tail]; var ang = c.f === 'back' ? x : c.f === 'left' ? 1.5 + (2 - z) : c.f === 'front' ? 5.5 + (1.5 - x) : c.f === 'right' ? -1.5 - (2 - z) : x; ang = ang + 20; t = y / 14;
    if (c.f === 'top') return out(fx(0, 0.5, H), 0.4); lock = Math.floor(ang * D / (D === 1 ? 1 : 1.5) + (T.curl ? Math.sin(y * 1.1) * 0.9 * D : Math.sin(y * 0.4 + 1) * 0.5 * D)); k = hash(lock, 21, e.n); tt = t; kk = k; len = T.end + (k - 0.75) * T.r;
    if (T.tie && Math.abs(y - 4) < 0.8) return out(sp.ribbon || H[1], c.f === 'back' ? 0.6 : 0, 0);
    tone = (k - 0.5) * 2.6 + (c.f === 'back' ? 0.5 : c.f === 'front' ? -1.2 : 0) + (t < 0.12 ? -0.7 : 0) + (T.curl ? Math.sin(y * 2.2 + k * 6) * 0.9 : 0.5 * blob(y, 4.5, 3, 0, 0, 1)) - (T.tie && y > 4 && y < 5.8 ? 0.8 : 0);
    if (T.braid) tone = (Math.floor(y / 1.6 + (ang * 0.5) % 1) % 2 ? 0.8 : -0.8) + (c.f === 'front' ? -1 : 0);
    if (c.f === 'bottom') return out(fx(1, 0.5, H), -1.5, 1); return out(fx(clamp(t, 0, 1), k, H), tone, y > len);
  }
  if (c.id === 'mane' || (c.id === 'neck' && c.f !== 'front' && c.f !== 'top' && c.f !== 'bottom')) {
    var depth = 5 - z, dp = Math.floor(depth * D + 8), sl = M.slant * 0.45, wave = M.curl ? Math.round(Math.sin(depth * 1.5 + 1) * 0.8 * D) : 0; lock = Math.floor((Math.floor((y + 40) * D) - Math.floor(dp * sl) + wave) / (D === 1 ? 1 : 3)); k = hash(lock, c.side > 0 ? 5 : 6, e.n); len = M.L + (k - 0.45) * M.r * 1.6;
    if (M.braid) { lock = Math.floor((y + 40) / 2.5); var f = (y + 40) / 2.5 - lock; k = hash(lock, 5, e.n); len = f > 0.12 && f < 0.88 ? M.L : 0.2; tone = (f < 0.5 ? 0.8 : -0.4) - (depth > 1.3 ? 0.4 : 0); if (depth > M.L - 0.8 && depth < M.L && f > 0.2 && f < 0.8) return out(sp.ribbon || H[1], 0.3); }
    else tone = (k - 0.5) * 2.8 + (M.curl ? Math.sin(depth * 2.4 + k * 6) * 0.9 : 0) + (c.id === 'mane' ? 0.35 : 0);
    if (c.id === 'neck') { if (c.f === 'back') return out(H[0], -1); if (depth > len || y < -5.4 && depth > 1.5) return null; if (y > 4.6 - depth * 0.35) return depth < len * 0.5 && y < 5.4 ? out(fx(0.3, k, H), tone - 0.8) : null; }
    t = c.id === 'mane' ? clamp((c.f === 'back' ? 0 : (5 - z + 2) / 2 * 0.25), 0, 1) : 0.25 + 0.75 * clamp(depth / Math.max(1, M.L), 0, 1);
    if (M.spike) t = c.f === 'back' ? 1 : c.id === 'mane' ? clamp((z - 5) / 2, 0, 1) : 0;
    tt = t; kk = k; var gone = false; if (c.id === 'mane') { if (M.spike && z > 6 && Math.floor((y + 40) * (D === 1 ? 0.5 : 0.8)) % 2) gone = true; if (y > 4 && !M.spike && D === 2 && y > 4.4 && k > 0.5) gone = true; if (c.f === 'back') tone += 0.4; if (c.f === 'top') tone = 0.8; }
    return out(fx(t, k, H), tone, gone);
  }
  if (c.id === 'head') {
    if (c.f === 'top') { lock = Math.floor((x + 10) * (D === 1 ? 1 : 1.34)); k = hash(lock, 9, e.n); tt = clamp((5 - z) / M.fore, 0, 1); kk = k; len = M.fore * (1.05 - Math.abs(x) * 0.2) + (k - 0.5) * 1.6; if (Math.abs(x) > 2.1 && z < 4) return null; if (5 - z < len) return out(fx(clamp((5 - z) / M.fore, 0, 1), k, H), (k - 0.5) * 2.4 + 0.4); }
    else if (c.f === 'back') return out(H[0], -1); else if ((c.f === 'left' || c.f === 'right') && z > 4 && M.L > 0.5 && y < -7.4) return out(fx(0.3, 0.5, H), -0.4);
  }
  return null;
}
var FACES = {   // x: from the middle of the face, u: -7 at the nose to 5 at the back of the head, going on past -7 down the front of the nose
  none: function () { return 0; }, star: function (x, u, r) { return Math.abs(x) + Math.abs(u - 0) * 0.8 < 1.35 + r * 0.3; }, snip: function (x, u, r) { return u < -5.6 && u > -9.2 && x < 1.05; }, stripe: function (x, u, r) { return x < 0.55 + (u > -1.5 && u < 1 ? 0.55 : 0) && u < 1.6 && u > -9; },
  blaze: function (x, u, r) { return x < 1.05 + r * 0.6 + (u > -2 ? 0.5 : 0) && u < 2; }, bald: function (x, u, r) { return u < 2.2 + r; }, broken: function (x, u, r) { return (Math.abs(x) + Math.abs(u - 0) * 0.8 < 1.35) || (u < -4 && x < 1.05); }
};
/* high is only ever chosen by somebody: random() never picks it */
var LEGS = { none: 0, coronet: 1.2, fetlock: 2.6, sock: 4.3, stocking: 7, high: 9.3 };
function skinAt(c) {   // the bare muzzle
  if (c.id !== 'nose') return false; if (c.f === 'front') return c.l[1] > -9.7 || Math.abs(c.l[0]) > 1.05; if (c.f === 'top') return c.l[2] < -6.4 && Math.abs(c.l[0]) > 1; return c.l[2] < -4.9 + (c.l[1] + 9) * 0.35 && c.l[1] > -10.4;
}

/* ===== 5. Painting one design ===== */
/* opt: { size: 8 or 16, animal: 'horse' (donkeys and mules too) or 'foal' (its own picture from 26.1 on), saddle: false to leave it out, still: true for no movement }
   The picture that comes back holds its own movement: CoatMotion.play(picture, seconds) shows it, and the pack's shader does the same in the game */
function make(spec, opt) {
  spec = clean(spec); var size = opt && opt.size || 8, D = size / 8, W = 64 * D, px = new Uint8ClampedArray(W * W * 4), n = num(spec.seed), C = spec.coat;
  var e = { D: D, n: n % 100003, R: rng(n ^ 0x51ED), s: spec.pattern, spec: spec, first: C.base, two: spec.pattern.two || C.base, acc: spec.pattern.accent || spec.pattern.two || C.base, leaf: spec.pattern.leaf, hair: [spec.hair.a, spec.hair.b || spec.hair.a, spec.hair.c || spec.hair.b || spec.hair.a] };
  var tracks = [], code = new Uint8Array(W * W), motion = !!(CM && opt && opt.motion), moves = spec.move && motion, foal = opt && opt.animal === 'foal', blink = 0;
  e.moves = moves; e.track = function (list, sec, glow, add) { if (tracks.length > 5) return 0; tracks.push({ keys: add ? list.map(function (d) { return d.map(function (v) { return clamp(Math.round(110 + v), 0, 255); }); }) : list, sec: sec / spec.pace, glow: glow, add: add }); return tracks.length; };
  if (spec.family === 'fantasy' && spec.hair.flow) e.flow = e.track(adds(diff(mix(spec.hair.a, spec.hair.b || spec.hair.a, 0.5), spec.hair.glow ? '#fff3c8' : '#ffffff', spec.hair.glow ? 0.34 : 0.26), [0, 0, 0.15, 0.6, 1, 0.6, 0.15, 0]), 6, spec.hair.glow ? 0.7 : 0.1, 1);
  var pat = PATTERNS[spec.pattern.id](e), face = FACES[spec.face], white = spec.white, sock = LEGS[spec.legs], skin = spec.skin, dark = light(C.base) < 0.42;
  function put(c, hx, t, a, m) {
    var i = c.ty * W + c.tx, d = null, n = 0, T = m && tracks[m[0] - 1]; if (T) { n = Math.floor((m[1] - Math.floor(m[1])) * 8) & 7; if (T.add) d = T.keys[n]; else hx = T.keys[n]; if (moves) code[i] = m[0] * 8 + n; }
    var r = ramp(hx)[clamp(Math.round(t) + 4, 0, 7)]; i *= 4; for (n = 0; n < 3; n++) px[i + n] = d ? r[n] + d[n] - 110 : r[n]; px[i + 3] = a === 0 ? 0 : 255;
  }
  function eyelid(c, base) {   // what the eye's pixels show while it is shut: lid, and a dark lash line along the bottom
    if (!spec.blink || spec.pattern.id === 'bones' || !motion) return; var y = (c.l[1] + 11) * D; if (!blink) { var lid = shift(base, -0.05, 0); tracks[6] = { keys: [str(ramp(lid)[4]), str(ramp(lid)[3]), str(ramp(shift(base, -0.24, 0))[2]), '#000000', '#000000', '#000000', '#000000', '#000000'], sec: 1200 / (60 + num(spec.seed + 'blink') % 32), blink: true }; blink = 1; }
    code[c.ty * W + c.tx] = 56 + (D === 1 ? 2 : y < 2 ? 0 : y < 3 ? 1 : 2);
  }
  function coat(c) {   // a pixel of the coat and its pattern, before white marks, hair, eyes and hooves
    var q = { c: C.base, t: 0, g: 0 };
    // the coat's own second color: a slow change along or down the horse
    if (C.fade) { var f = C.way === 'down' ? down(c) / (C.reach || 1.6) : C.way === 'back' ? (along(c) - 0.12) * 1.2 : C.way === 'ends' ? (c.id === 'leg' ? c.u / 7 : c.id === 'body' ? 0 : c.id === 'neck' ? c.u / 16 : 0.8 + (c.id === 'nose' ? 0.2 : 0)) : 0; f += (noise(c.u / 2 + 9, c.v * c.side / 1.6 + 30, 2, e.n) - 0.5) * 0.22; q.c = mix(q.c, C.fade, Math.round(clamp(f, 0, 1) * 6) / 6); }
    // pale belly, inside legs and muzzle
    if (C.under) { var b = c.id === 'body' ? (c.f === 'bottom' ? 1 : (c.v - 12.4 + rag(c, e.n, 1.6)) / 3) : c.id === 'leg' ? (c.f === 'left' && c.u < 5 ? 0.7 : 0) : c.id === 'nose' ? (c.u < -4 ? 0.7 : 0.2) : c.id === 'head' ? (c.v > 6.5 ? 0.6 : 0) : c.v > 8.5 ? 0.6 : 0; q.c = mix(q.c, C.under, Math.round(clamp(b, 0, 1) * 3) / 3); }
    // dark legs, muzzle and ears
    if (C.points) { var p = c.id === 'leg' ? (c.u - 1.4 + rag(c, e.n, 1.6)) / 2.6 : c.id === 'nose' ? (-c.u - 4.6) / 2.4 + 0.2 : c.id === 'ear' ? 0.8 : c.id === 'head' ? 0.1 : 0; q.c = mix(q.c, C.points, Math.round(clamp(p, 0, 1) * 4) / 4); }
    if (C.dorsal && c.id === 'body' && c.f === 'top' && c.v < 0.95) { q.c = C.dorsal; }
    if (C.bars && c.id === 'leg' && c.u < 6 && c.f !== 'left' && Math.floor(c.u + rag(c, e.n, 0.8) + 8) % 2 && c.u > 1) q.c = mix(q.c, C.bars, 0.6);
    if (c.id !== 'ear') pat(c, q); return q;
  }
  var each = foal ? HL.eachFoal : HL.each, sure = spec.sure || '', whiteFace = white, whiteLegs = white, high = sure.indexOf('f') >= 0 ? foal ? MANES[spec.mane].fore > 3 ? -4.4 : 0 : Math.min(0, 3 - MANES[spec.mane].fore) : 0;   // a star below the forelock
  if (sure.indexOf('l') >= 0 && sock) sock = spec.feather ? { coronet: 5, fetlock: 5.6, sock: 8.2, stocking: 9.4, high: 10.6 }[spec.legs] : sock + (foal ? 0.7 : 0);
  if (sure.indexOf('f') >= 0 && spec.face !== 'none') whiteFace = apart(function (c) { return (c.id === 'head' || c.id === 'nose') && marked(c, 0); });
  if (sure.indexOf('l') >= 0 && sock) whiteLegs = apart(function (c) { return c.id === 'leg' && c.f !== 'bottom' && c.u < 9.4 && 11 - c.u < sock; });
  function marked(c, fr) {   // is this pixel in the white mark on the face
    if (!((c.id === 'head' && c.f === 'top') || (c.id === 'nose' && (c.f === 'top' || c.f === 'front')))) return 0; var u = c.id === 'nose' && c.f === 'front' ? -7 - (c.l[1] + 11) : c.u, x = Math.abs(c.l[0]);
    if (sure.indexOf('f') < 0) return face(x, u, fr);
    if (spec.face === 'star' || spec.face === 'broken') { var small = D === 1 ? 0.72 : 1; if (FACES.star(x * small, (u - high) * small, fr)) return 1; return spec.face === 'broken' && u < (high ? foal ? -6.9 : -5.6 : -4) && x < 1.05; }
    if (D === 1 && spec.face === 'blaze') x -= 0.55; return face(x, u, fr);
  }
  /* a white mark that somebody chose has to show: where the coat is as pale as the mark, it takes another of the horse's colors */
  function apart(where) {
    var n = 0, L = [], i; each(D, function (c) { if (!where(c)) return; var q = coat(c), T = q.m && tracks[q.m[0] - 1], h = hex(c.id === 'nose' && skinAt(c) ? skin : c.id === 'leg' && spec.feather && 11 - c.u < 4.4 ? spec.feather : T && !T.add ? T.keys[Math.floor((q.m[1] - Math.floor(q.m[1])) * 8) & 7] : q.c); L.push(h); n++; }); if (!n) return white;
    function share(hx) { var a = hex(hx), s = 0; L.forEach(function (b) { if (Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) + Math.abs(a[2] - b[2]) > 75) s++; }); return s / n; }   // how much of the place it stands out from
    if (share(white) > 0.7) return white; var all = [C.base, spec.hair.a, spec.pattern.two, spec.hair.b, shift(white, light(white) > 0.5 ? -0.34 : 0.4, 0), '#2d2a2c', '#f0ebe0'].filter(Boolean), best = white, top = share(white) + 0.05; for (i = 0; i < all.length; i++) { var h = share(all[i]); if (h > top + 0.05) { top = h; best = all[i]; } if (top > 0.85) break; } return best;
  }
  each(D, function (c) {
    var sh = form(c), tuft = fur(c, e.n) * (spec.pattern.id === 'solid' ? 1 : 0.7), q, h, y, x = Math.abs(c.l[0]);
    if (c.id === 'tail' || c.id === 'mane') { h = hair(c, e); return put(c, h.c, h.t, h.cut && (!foal || (sure.indexOf('t') >= 0 && spec.tail === 'trimmed' && c.l[1] > 9.5)) ? 0 : 255, h.m); }
    q = coat(c); sh += tuft * (q.soft ? 0.45 : 1);
    // white face and legs
    var u = c.id === 'nose' && c.f === 'front' ? -7 - (c.l[1] + 11) : c.u, onface = (c.id === 'head' && c.f === 'top') || (c.id === 'nose' && (c.f === 'top' || c.f === 'front')), fr = hash(Math.floor((u + 20) * D), 3, e.n) - 0.5, on = onface && marked(c, fr);
    if (on) { q.c = whiteFace; q.g = 0; q.t = 0.2; q.m = null; }
    if (spec.face === 'bald' && ((c.id === 'nose') || (c.id === 'head' && c.f !== 'top' && c.l[2] < 0.8 + (c.l[1] + 11) * 0.3 && c.f !== 'back')) && c.l[1] < -6.9) { q.c = whiteFace; q.g = 0; q.m = null; }
    var lw = 11 - c.u; if (c.id === 'leg' && sock && lw < sock + rag(c, e.n, 1.1)) { q.c = whiteLegs; q.g = 0; q.t = 0; q.m = null; }
    if (spec.feather && c.id === 'leg' && lw < 4.4 + (hash(c.a + 9 * 'frbl'.indexOf(c.f[0]), 2, e.n) - 0.5) * 1.6 && c.f !== 'bottom') { q.c = sock ? whiteLegs : spec.feather; q.g = 0; q.m = null; q.t = (hash(c.a + 9 * 'frbl'.indexOf(c.f[0]), 4, e.n) - 0.5) * 2.4 + (lw > 3.4 ? 0.8 : 0); sh *= 0.4; }
    // hooves
    if (c.id === 'leg') { var top = spec.feather ? 1 + (hash(c.a, 8, e.n) > 0.5 ? 0.5 : 0) : 1.6; if (D === 1 && !spec.feather) top = 2; if (c.f === 'bottom') return put(c, spec.hoof, -2); if (lw < top) return put(c, spec.hoof, spec.hoofGlow ? 0 : (c.f === 'left' ? -1 : 0) + (lw > top - 1 / D ? 1 : 0) - (lw < 0.5 ? 0.8 : 0) + (c.a === 0 || c.a === c.w - 1 ? -0.6 : 0)); }
    // the muzzle, its nostrils and mouth
    if (skinAt(c) && !(on && (spec.face === 'blaze' || spec.face === 'bald' || spec.face === 'snip' || sure.indexOf('f') >= 0) && c.l[1] < -8)) { q.c = spec.pattern.id === 'bones' ? e.two : skin; q.g = 0; q.t = 0.1; q.m = null; }
    if (c.id === 'nose') {
      y = c.l[1] + 11; var z = c.l[2] + 7, line = shift(q.c === skin ? skin : mix(q.c, skin, 0.6), -0.16, 0.1);
      if (c.f === 'front' && (D === 1 ? x > 1 && y > 1 && y < 2 : x > 0.95 && x < 1.6 && y > 1.4 && y < 2.6)) return put(c, line, -1.6);
      if ((c.f === 'left' || c.f === 'right') && (D === 1 ? z < 1 && y > 1 && y < 2 : z > 0.4 && z < 1.1 && y > 1.4 && y < 2.5)) return put(c, line, -1.6);
      if (spec.pattern.id !== 'bones' && ((c.f === 'front' && y > (D === 1 ? 3 : 3.5) && y < 4) || ((c.f === 'left' || c.f === 'right') && z < 2.6 + (D - 1) * 0.4 && y > (D === 1 ? 3 : 3.5) && y < 4))) return put(c, line, -0.6);
    }
    // ears: the inside faces front
    if (c.id === 'ear') { y = c.l[1] + 13; if (c.f === 'front' && y > 0.9 && (D === 1 ? Math.abs(c.a - 0.5) < 9 && c.a === (0) : c.a > 0 && c.a < 3)) return put(c, mix(skin, '#d99a94', dark ? 0.15 : 0.45), -0.8); return put(c, spec.pattern.id === 'solid' || C.points ? q.c : mix(q.c, C.fade && C.way !== 'down' ? C.fade : q.c, 1), 0.3 + (y < 1 ? 0.4 : 0)); }
    // eyes, on the side of the head and round its front corner
    if (c.id === 'head') { var eye = eyeAt(c, D); if (eye) { if (eye !== 'l') eyelid(c, q.g || q.m ? C.base : q.c); if (eye === 'p') return put(c, '#15110f', 0); if (eye === 'i') return put(c, spec.eye, 0.4); if (eye === 'e' && sure.indexOf('e') >= 0) return put(c, mix(light(spec.eye) < 0.55 ? '#efe9dd' : '#ffffff', spec.eye, 0.62), 0); if (eye === 'e') return put(c, light(spec.eye) < 0.55 ? mix('#efe9dd', spec.eye, 0.2) : mix(spec.eye, '#ffffff', 0.25), 0); if (eye === 'g') return put(c, '#ffffff', 0); if (eye === 'l') return put(c, shift(q.c, -0.13, 0), -1.2); } }
    h = hair(c, e); if (h && !h.cut) return put(c, h.c, h.g ? h.t * 0.5 : h.t + (c.id === 'neck' ? sh * 0.25 : 0), 255, h.m);
    // a soft shadow of the mane on the neck
    if (c.id === 'neck' && (c.f === 'left' || c.f === 'right')) { var up = hair(Object.assign({}, c, { l: [c.l[0], c.l[1] - 0.6, c.l[2] + 0.9] }), e); if (up && !up.cut) sh -= 1.1; }
    put(c, q.c, q.g ? q.t : (q.flat ? form(c) * 0.8 : sh * (spec.pattern.id === 'crystal' ? 0.7 : 1)) + q.t, 255, q.m);
  });
  if (!foal) mulish(spec, D, C.fade && C.way !== 'down' ? C.fade : C.points ? mix(C.base, C.points, 0.75) : C.base, put);
  if (!foal && (!opt || opt.saddle !== false)) tack(spec, D, function (tx, ty, hx, t) { put({ tx: tx, ty: ty }, hx, t); });
  var out = { width: W, height: W, data: px, kind: 'horse' }, any = false; for (var i = 0; i < code.length && !any; i++) any = code[i] > 7;
  if (any) CM.pack(out, code, tracks.map(function (t) { return t; }), HL.ROOM.map(function (v) { return v * D; })); return out;
}
function eyeAt(c, D) {   // p pupil, i iris, e the one bright pixel of a small eye, g glint, l lid
  var z = c.l[2] + 2, y = c.l[1] + 11;                         // z: 0 at the front edge of the head, y: 0 at its top
  if (c.f === 'front') { if (Math.abs(c.l[0]) < 2.02) return ''; return D === 1 ? (y > 1 && y < 2 ? 'p' : '') : (y > 1 && y < 2.5 && Math.abs(c.l[0]) > 2.5 ? 'p' : ''); }
  if (c.f !== 'left' && c.f !== 'right') return '';
  if (D === 1) { if (y < 1) return z < 3 && z > 0 ? 'l' : ''; if (y > 2) return ''; return z < 1 ? 'p' : z < 2 ? 'e' : ''; }
  var a = Math.floor(z * 2), b = Math.floor(y * 2) - 1, M = ['lllll', 'pgpi.', 'pppi.', '.pil.']; return b < 0 || b > 3 || a > 4 ? '' : M[b][a] === '.' ? '' : M[b][a];
}
/* Long ears and two bags, in corners the horse doesn't use, so that the same picture also fits donkeys and mules */
function mulish(spec, D, base, put) {
  var K = spec.tack, S = HL.shape;
  function walk(box, at) { S.faces(box).forEach(function (F) { var w = F.r[2] * D, h = F.r[3] * D; for (var b = 0; b < h; b++) for (var a = 0; a < w; a++) { var r = at(F.f, (a + 0.5) / D, (b + 0.5) / D, F.r[2], F.r[3]); put({ tx: F.r[0] * D + a, ty: F.r[1] * D + b }, r[0], r[1]); } }); }
  walk(HL.LONG_EARS[0], function (f, x, y) { if (f === 'front' && y > 1 && y < 6.6 && (D === 1 ? x > 1 : x > 0.5 && x < 1.5)) return [mix(spec.skin, '#d99a94', 0.45), -0.8]; return [y < 1.1 && f !== 'bottom' ? shift(base, -0.12, 0) : base, f === 'top' ? 0.6 : 0.4 - y * 0.1]; });
  walk(HL.BAGS[0], function (f, x, y, w, h) { var edge = x < 1 || x > w - 1 || y < 1 || y > h - 1; if (f === 'front' || f === 'back') { if (y > 2.4 && y < 3.4) return [K.leather, -2]; if (x > 3.4 && x < 4.6 && y > 2 && y < 5) return [K.metal, y < 3 ? 0.8 : -0.4]; if (y > 0.9 && y < 2.5 && !edge) return [K.leather, 0.9]; } return [K.leather, edge ? -1 : f === 'top' ? 0.9 : 0.2]; });
}
/* Our own saddle and bridle. Up to 1.21.4 the game draws them from the coat's picture, so every coat carries one. */
function tack(spec, D, put) {
  var K = spec.tack, S = HL.shape;
  function walk(box, at) { S.faces(box).forEach(function (F) { var w = F.r[2] * D, h = F.r[3] * D; for (var b = 0; b < h; b++) for (var a = 0; a < w; a++) { var s = (a + 0.5) / w, t = (b + 0.5) / h, l = [0, 1, 2].map(function (i) { return F.p[i] + F.u[i] * s + F.v[i] * t; }), r = at(F.f, l, (a + 0.5) / D, (b + 0.5) / D, F); if (r) put(F.r[0] * D + a, F.r[1] * D + b, r[0], r[1]); } }); }
  S.SADDLE.forEach(function (box) {
    if (box.id === 'saddle') walk(box, function (f, l) {
      var z = l[2] - box.o[2], y = l[1] - box.o[1], x = Math.abs(l[0]);              // z 0 front to 9 back
      if (f === 'top') { if (z < 1.4) return [K.trim, 0.4]; if (z > 8) return [K.trim, 0]; if (x > 3.6 && (z < 2 || z > 7.4)) return [K.trim, -0.6]; if (z < 2.6) return [K.leather, 1.6]; if (z > 6.8) return [K.leather, 1.4]; return [K.leather, x < 1 ? -0.9 : 0.2]; }
      if (f === 'left' || f === 'right') {
        if (y < 4.4 && z > 1 && z < 7.6 - Math.max(0, y - 3)) { var edge = z < 1.6 || z > 6.8 || y > 3.6; if (z > 2.2 && z < 6 && y < 3) return [K.leather, 0.6 - y * 0.35 + (z > 5 ? -0.8 : 0)]; return [K.trim, edge ? -0.8 : 0.3]; }
        if (z > 3 && z < 4 && y < 6) return [K.leather, -1.4]; if (z > 2.4 && z < 4.6 && y > 6 && y < 7) return [K.metal, 0.6]; if (z > 1.9 && z < 2.6 + (D === 1 ? 0.4 : 0) && y > 4) return [K.leather, -1.8]; return null;
      }
      if (f === 'bottom') return z > 1.9 && z < 3 ? [K.leather, -2] : null; return null;
    });
    if (box.id === 'headpiece') walk(box, function (f, l) { var z = l[2] + 1.9, y = l[1] + 11; if (f === 'left' || f === 'right') { if (z > 4 && z < 5) return [K.leather, 0]; if (y > 4 && z < 4.6) return [K.leather, -0.6]; if (y < 1 && z > 1.8 && z < 5) return [K.leather, 0.4]; } if (f === 'top' && (z > 4 && z < 5)) return [K.leather, 0.8]; if (f === 'top' && z > 1.8 && z < 2.8) return [K.leather, 0.8]; if (f === 'bottom' && z > 4 && z < 5) return [K.leather, -1.4]; return null; });
    if (box.id === 'noseband') walk(box, function (f, l) { var z = l[2] + 4; if (f === 'front' || f === 'back') return null; if (z > 1) return null; return [K.leather, f === 'top' ? 0.8 : f === 'bottom' ? -1.2 : 0]; });
    if (box.id === 'bit' && !box.done) walk(box, function () { return [K.metal, 0.4]; });
  });
  // the reins: two flat strips the rider holds, at 32,2: 16 long and 3 high on the inside and the outside
  for (var b = 0; b < 3 * D; b++) for (var a = 0; a < 32 * D; a++) { var X = a % (16 * D) / D, m = a < 16 * D ? X : 16 - X, Y = b / D; if (Math.abs(Y - 0.8 - Math.sin(m / 16 * Math.PI) * 0.9) < 0.55) put(32 * D + a, 18 * D + b, K.leather, 0); }
}

/* ===== 6. Colors that suit each other ===== */
/* natural coats. h: hair, k: muzzle, f: hooves. points: black legs and ears. two: the color for its white or pale pattern */
var COATS = {
  bay: { base: '#8a4b26', points: '#241a17', h: ['#231b19', '#3a2a22'], k: '#3b2f2c' }, bloodbay: { base: '#a2431f', points: '#1f1614', h: ['#1e1716', '#3b2219'], k: '#3a2c29' }, chestnut: { base: '#a65a2c', h: ['#a2582a', '#c27a42'], k: '#6b4637' }, flaxen: { base: '#96512a', h: ['#e3c48c', '#f3dfb4'], k: '#6b4637' }, liver: { base: '#5a3324', h: ['#4a2a1f', '#70422c'], k: '#3e2a25' },
  black: { base: '#2b2829', h: ['#1b1a1d', '#33313a'], k: '#232022' }, sealbrown: { base: '#46312a', points: '#1d1716', under: '#8a603f', h: ['#1d1817', '#33251f'], k: '#7a5a45' }, palomino: { base: '#d9a452', h: ['#f4e6c8', '#fffaf0'], k: '#8d6a55', under: '#ecc98c' }, buckskin: { base: '#cfa468', points: '#2b211c', h: ['#241c1a', '#4a3a2d'], k: '#3d322d' }, dun: { base: '#c0986a', points: '#4a3527', dorsal: '#4a3527', bars: '#4a3527', h: ['#33261f', '#c9a87c'], k: '#4a3a32' },
  grullo: { base: '#8d8781', points: '#2f2b2c', dorsal: '#2f2b2c', bars: '#2f2b2c', h: ['#2a2729', '#8f8a86'], k: '#3b3637' }, steel: { base: '#767980', points: '#3a3b41', h: ['#4b4d55', '#c9ccd2'], k: '#3b3b40', two: '#c5c9cf' }, silver: { base: '#a9adb3', points: '#55575e', h: ['#e4e6ea', '#8f939b'], k: '#5a5a60', two: '#e6e9ec' }, white: { base: '#e6e2da', h: ['#f4f1ea', '#d8d2c6'], k: '#b79a90' }, cremello: { base: '#eedcbd', h: ['#fbf4e2', '#efdfbf'], k: '#dba896' },
  champagne: { base: '#b99a78', h: ['#e8d6b8', '#a07f5f'], k: '#b98a7a' }, chocolate: { base: '#4f3a34', h: ['#cfc4b8', '#f0e9df'], k: '#3b2e2b', two: '#8b7566' }, rosegray: { base: '#b08d84', h: ['#5e4a48', '#d6c3bd'], k: '#5a4745', two: '#e0d0ca' }, amber: { base: '#c9843f', h: ['#3a261b', '#8a5227'], k: '#5b4132', points: '#5b3620' }
};
/* wild looks: [base, two, accent, hair, hair 2, muzzle] */
var WILD = {
  zebra: [['#ece7dc', '#26232a', '#26232a', '#26232a', '#ece7dc', '#37323a'], ['#e9d3a4', '#4a2f22', '#4a2f22', '#4a2f22', '#e9d3a4', '#4a332a']], tiger: [['#df8a35', '#2a2020', '#f6e6c8', '#2a2020', '#df8a35', '#5a3a32'], ['#e8e6e2', '#33323a', '#ffffff', '#33323a', '#e8e6e2', '#c08f8a'], ['#c99a4e', '#3b2a20', '#f0ddb0', '#5a3b25', '#c99a4e', '#4a352b']],
  rosettes: [['#dfab58', '#33241d', '#b87a35', '#33241d', '#b87a35', '#4b382f'], ['#d6d8d6', '#3d4149', '#a5a9ab', '#eceeee', '#8b9097', '#5f6067'], ['#5a5268', '#231e2c', '#78698a', '#231e2c', '#78698a', '#2c2636']], giraffe: [['#ead3a0', '#a3622e', '#a3622e', '#8a4e25', '#ead3a0', '#6b4a38'], ['#e7d9bf', '#6a4130', '#6a4130', '#4f3026', '#e7d9bf', '#54392f']],
  patches: [['#ece6da', '#2d2a2c', '#2d2a2c', '#2d2a2c', '#ece6da', '#d79a92'], ['#f0e4cf', '#9a5a30', '#9a5a30', '#7c4524', '#f0e4cf', '#cf9484']], threecolor: [['#f0e9dd', '#d0803a', '#2f2a2a', '#2f2a2a', '#d0803a', '#d79a92']], leopard: [['#e9c06a', '#3a281e', '#5e3d25', '#3a281e', '#b98a3e', '#4b382f']], bones: [['#26242c', '#ebe5d3', '#ebe5d3', '#6d6880', '#9a95a8', '#26242c'], ['#3a2030', '#f3dcc0', '#f3dcc0', '#c4502f', '#ee8a52', '#2a1622']]
};
/* fantasy: [base, two, accent, hair, hair 2, hair 3, muzzle, eye]. for: patterns that look right with it. fade: a second color for the coat itself */
var MAGIC = [
  { id: 'nebula', el: 'space', c: ['#1d1a3e', '#6a3fa8', '#e36bb8', '#7d4fd0', '#e079c8', '#7fd4f5', '#14122b', '#8fe0ff'], for: ['galaxy', 'aurora', 'shapes', 'bolts'] }, { id: 'deepspace', el: 'space', c: ['#12203a', '#23659a', '#63d6d0', '#2d7fb8', '#7fe3d8', '#e8fbff', '#0d1626', '#fff1a8'], for: ['galaxy', 'aurora', 'shapes', 'circuit'] },
  { id: 'magma', el: 'fire', c: ['#2e2527', '#f0641e', '#ffd257', '#e84a1a', '#ff9a2e', '#ffe07a', '#1c1718', '#ffcf3f'], for: ['cracks', 'flames', 'scales', 'tiger', 'bones'], glow: 1 }, { id: 'soulfire', el: 'fire', c: ['#22303a', '#2fb7c4', '#b8fff0', '#25a6bd', '#6fe6e0', '#e2fff8', '#161f27', '#b8fff0'], for: ['flames', 'cracks', 'smoke', 'bones', 'bolts'], glow: 1 }, { id: 'poison', el: 'nature', c: ['#2c3327', '#7ecb35', '#e4ff7a', '#69b52e', '#a7e84a', '#e4ff7a', '#1e241b', '#e4ff7a'], for: ['cracks', 'circuit', 'scales', 'bolts', 'honeycomb'], glow: 1 },
  { id: 'glacier', el: 'ice', c: ['#9fcbe6', '#5b93c9', '#f2fcff', '#eef9ff', '#a9dcf5', '#5b93c9', '#6f9fc4', '#2f6db0'], for: ['crystal', 'scales', 'shapes', 'dapple', 'waves'], stamp: 'snow' }, { id: 'amethyst', el: 'earth', c: ['#8a62c4', '#5b3a96', '#e8c9ff', '#d9b3f7', '#a97be0', '#5b3a96', '#4d3280', '#ffd9fb'], for: ['crystal', 'scales', 'veins', 'shapes', 'zebra'], stamp: 'moon' }, { id: 'emerald', el: 'earth', c: ['#2f9a6a', '#176048', '#a8f0c0', '#1c6d50', '#5fd39a', '#d7ffe2', '#17503c', '#fff2a0'], for: ['crystal', 'scales', 'moss', 'circuit'] },
  { id: 'forest', el: 'nature', c: ['#7a5d43', '#5d8a3c', '#f2c94c', '#4c7531', '#83ad4b', '#c9dc7c', '#4a382b', '#d9b24a'], for: ['moss'], leaf: '#4f7d38' }, { id: 'mossstone', el: 'nature', c: ['#8b8d88', '#6c9145', '#d9d36a', '#56793a', '#8fb35a', '#cfe08c', '#55585a', '#cfe08c'], for: ['moss', 'veins'] }, { id: 'sakura', el: 'nature', c: ['#f7e3e4', '#ee8fae', '#d85f8c', '#f2a3bd', '#fbd3de', '#ffffff', '#d99aa4', '#8c5a72'], for: ['blossoms', 'shapes', 'swirl', 'patches'], leaf: '#8fb07a', stamp: 'heart' }, { id: 'meadow', el: 'nature', c: ['#e9efcf', '#f28f6b', '#f5c945', '#8dbb5e', '#c7dc83', '#f5f0c4', '#b79a7a', '#5a7d3a'], for: ['blossoms', 'quilt', 'rainbow'], leaf: '#6f9d4c' },
  { id: 'berrycake', el: 'sweet', c: ['#f3d9b5', '#e8648c', '#fff4e6', '#a83c62', '#e8648c', '#ffc2d2', '#c98a78', '#5a2f3f'], for: ['drip', 'swirl', 'checker', 'quilt'] }, { id: 'mintchoc', el: 'sweet', c: ['#9fdcc0', '#53352b', '#f7efe2', '#53352b', '#83584a', '#9fdcc0', '#6a4a3f', '#53352b'], for: ['drip', 'patches', 'swirl', 'giraffe'] }, { id: 'peppermint', el: 'sweet', c: ['#fbf4f1', '#d6353f', '#4f9d63', '#d6353f', '#fbf4f1', '#ff9a9a', '#e0a8a6', '#3f7d50'], for: ['swirl', 'zebra', 'checker', 'shapes'], stamp: 'star' }, { id: 'cottoncandy', el: 'sweet', c: ['#f9c3dc', '#a9d6f7', '#fff3fa', '#a9d6f7', '#f9c3dc', '#fff3fa', '#e08fb4', '#6f8fd0'], for: ['clouds', 'swirl', 'shapes', 'patches', 'rainbow'], fade: '#bcd7fa', stamp: 'heart' },
  { id: 'skyline', el: 'air', c: ['#6fb3ea', '#ffffff', '#ffe08a', '#f5fbff', '#bfe0fb', '#ffe08a', '#4e86bd', '#28527f'], for: ['clouds', 'shapes', 'rainbow', 'waves'], fade: '#a9d6f7' }, { id: 'sunset', el: 'air', c: ['#f08a4b', '#ffd9a0', '#fff0c9', '#7a3d7d', '#c9527d', '#f9a35a', '#8a4256', '#ffe9a8'], for: ['clouds', 'waves', 'flames', 'solid', 'shapes'], fade: '#7a3d7d', stamp: 'star' }, { id: 'storm', el: 'lightning', c: ['#4a5468', '#8fb4e8', '#fff7b0', '#2f3646', '#6f7f9c', '#cfe0f5', '#2b313f', '#fff7b0'], for: ['bolts', 'clouds', 'waves'] },
  { id: 'lagoon', el: 'water', c: ['#58c4cc', '#1f6f9e', '#f4fff8', '#1b5f8c', '#3aa6bd', '#f4fff8', '#2d7f97', '#f5d06a'], for: ['waves', 'ripples', 'scales', 'dapple'] }, { id: 'koi', el: 'water', c: ['#f8f1e6', '#ea6a2c', '#26262c', '#ea6a2c', '#f8b27e', '#f8f1e6', '#d99a86', '#26262c'], for: ['threecolor', 'scales', 'patches'] }, { id: 'marblegold', el: 'earth', c: ['#eceae6', '#c9c9cc', '#d6a437', '#d6a437', '#f2d27a', '#fff3cf', '#a9a5a3', '#a9781e'], for: ['veins', 'crystal', 'shapes', 'dapple'], stamp: 'star' }, { id: 'obsidian', el: 'earth', c: ['#2a2634', '#433b57', '#d6a437', '#d6a437', '#f2d27a', '#8a6420', '#1b1822', '#f2d27a'], for: ['veins', 'scales', 'honeycomb', 'shapes'], stamp: 'moon' },
  { id: 'golden', el: 'light', c: ['#dda12e', '#a86a1a', '#fff0a8', '#f7dc85', '#fff6cf', '#dda12e', '#8a5a1f', '#6b3f12'], for: ['scales', 'dapple', 'honeycomb', 'solid', 'zebra'] }, { id: 'honey', el: 'sweet', c: ['#f0b63a', '#7a4418', '#ffdf7e', '#4a2c18', '#7a4418', '#f0b63a', '#5b3720', '#3a2212'], for: ['honeycomb', 'drip', 'tiger'] }, { id: 'neon', el: 'lightning', c: ['#20222e', '#19d3e0', '#ff4fa0', '#ff4fa0', '#19d3e0', '#b06bff', '#161822', '#ff4fa0'], for: ['circuit', 'zebra', 'bolts', 'tiger'], glow: 1 }, { id: 'ghost', el: 'shadow', c: ['#cfe3e0', '#8fb9bd', '#f7fffd', '#a9d3d3', '#e6f7f4', '#7fa9b5', '#7fa3a8', '#3f6d78'], for: ['clouds', 'dapple', 'bones', 'veins'] },
  { id: 'watermelon', el: 'sweet', c: ['#3f9a4c', '#22643a', '#f4617a', '#f4617a', '#ff9aa6', '#e8f7d4', '#285f38', '#2a1c1c'], for: ['zebra', 'tiger', 'patches'] }, { id: 'rosequartz', el: 'earth', c: ['#eab4b8', '#c97f8e', '#fff0ee', '#f8dcd9', '#fff6f3', '#c97f8e', '#a8606f', '#7b3f52'], for: ['crystal', 'veins', 'dapple', 'shapes'], stamp: 'heart' }, { id: 'autumn', el: 'nature', c: ['#b5662c', '#d99a2f', '#8c2f24', '#7a2f22', '#c9502a', '#e8a93a', '#5e3423', '#f0c050'], for: ['blossoms', 'quilt', 'scales', 'flames'], leaf: '#6d4a20', fade: '#7d3a26' },
  { id: 'midnight', el: 'space', c: ['#26335e', '#dfe7ff', '#ffe28a', '#dfe7ff', '#8fa3e0', '#4a5aa0', '#1a2342', '#ffe28a'], for: ['shapes', 'clouds', 'aurora', 'snowflake', 'waves'], stamp: 'star' }, { id: 'toybox', el: 'sweet', c: ['#4f8fd6', '#f2c230', '#e2503f', '#e2503f', '#f2c230', '#4f8fd6', '#345f94', '#2a2f3f'], for: ['quilt', 'checker', 'swirl', 'shapes'], stamp: 'star' }, { id: 'aurorapole', el: 'light', c: ['#16283a', '#37c98b', '#a7f7c4', '#37c98b', '#5fb8e8', '#a06be0', '#101c29', '#a7f7c4'], for: ['aurora', 'galaxy', 'crystal'] },
  { id: 'tide', el: 'water', c: ['#3f93c8', '#1c5690', '#d6f7ff', '#1d5f97', '#58b7dc', '#e6fbff', '#1b4a78', '#d8f7ff'], for: ['ripples', 'waves', 'fall'], rise: 1 }, { id: 'gale', el: 'air', c: ['#93c4d0', '#5f9db6', '#ffffff', '#eefafa', '#b3dbe6', '#ffffff', '#8fb3c2', '#3c7f9a'], for: ['wind', 'clouds'] }, { id: 'granite', el: 'earth', c: ['#7f7972', '#45c4ec', '#f2c14a', '#544e49', '#8a8279', '#b9b0a5', '#4b4642', '#f2c14a'], for: ['ore'] }, { id: 'deepstone', el: 'earth', c: ['#46484f', '#38c97c', '#e2566c', '#2f3036', '#38c97c', '#a5f0c5', '#2b2c31', '#a5f0c5'], for: ['ore', 'cracks'] },
  { id: 'snowfall', el: 'ice', c: ['#4f7fb0', '#7fabd0', '#fbfeff', '#fbfeff', '#d5ebf6', '#7fb2d6', '#5f87a8', '#2f5f8f'], for: ['fall', 'shapes'], stamp: 'snow', cover: 1 }, { id: 'abyss', el: 'shadow', c: ['#1a1524', '#6a45a8', '#c79bff', '#33244d', '#6a45a8', '#c79bff', '#100d17', '#e0b8ff'], for: ['smoke', 'cracks', 'smoke'], glow: 1 }, { id: 'sunlight', el: 'light', c: ['#eda733', '#ffe48a', '#fffbe0', '#fff1b0', '#ffd166', '#f08a24', '#b8722a', '#8a4210'], for: ['rays', 'rays', 'scales'], glow: 1 },
  { id: 'ember', el: 'fire', c: ['#3a2622', '#c4481d', '#ffb257', '#c2401c', '#ff8a3c', '#ffd08a', '#241715', '#ffb347'], for: ['fall', 'smoke', 'cracks'], glow: 1, rise: 1 }, { id: 'slime', el: 'nature', c: ['#86cf55', '#4f9a35', '#eaffb0', '#5fb13d', '#a9e66f', '#eaffb0', '#57913c', '#2f5a1f'], for: ['fall', 'drip', 'ripples'], rise: 1 }, { id: 'thunderhead', el: 'lightning', c: ['#30375a', '#6d8dff', '#f3f0ff', '#3c4a86', '#7f9bff', '#f3f0ff', '#1c2035', '#b9c8ff'], for: ['bolts', 'fall'], glow: 1, quick: 1 }
];
var TACK = { brown: { leather: '#7a4a2a', trim: '#b0473c', metal: '#c9ccd0' }, dark: { leather: '#3d2b26', trim: '#4b6a8f', metal: '#c9ccd0' }, tan: { leather: '#a8733f', trim: '#5f7f4f', metal: '#e0c060' }, black: { leather: '#2b2829', trim: '#7d5aa6', metal: '#e0c060' } };
var EYES = ['#5a3820', '#5a3820', '#6b4423', '#3f2a1c', '#a8752f', '#6fa8d6'];

/* ===== 7. Options, random picks and names ===== */
var OPTIONS = { family: ['natural', 'wild', 'fantasy'], coat: Object.keys(COATS), magic: MAGIC.map(function (m) { return m.id; }), pattern: Object.keys(PATTERNS), mane: Object.keys(MANES), tail: Object.keys(TAILS), look: Object.keys(HAIR), face: Object.keys(FACES), legs: Object.keys(LEGS), tack: Object.keys(TACK), stamp: ['star', 'heart', 'moon', 'snow', 'dot'] };
function pick(R, list) { return list[Math.floor(R() * list.length)]; }
function weigh(R, o) { var s = 0, k, r; for (k in o) s += o[k]; r = R() * s; for (k in o) { r -= o[k]; if (r < 0) return k; } return k; }
/* a whole design from a seed. want: any of { family, coat, magic, pattern, mane, tail, look, face, legs, feather: true or false } is kept, the rest is chosen to suit */
function random(seed, want) {
  want = want || {}; var R = rng(num(seed) ^ 0x2F6E2B1), odds = { natural: 42, wild: 16, fantasy: 42 }, r0 = R(), has = function (f) { return !want.pattern || KIND[f][want.pattern] > 0; }, could = Object.keys(odds).filter(has), fam = want.magic ? 'fantasy' : want.coat ? 'natural' : want.family && has(want.family) ? want.family : could.length ? weigh(function () { return r0; }, could.reduce(function (o, f) { o[f] = odds[f]; return o; }, {})) : 'fantasy', s = { seed: seed, family: fam }, w, m, K, pat, j = function (h, a) { return shift(h, (R() - 0.5) * a, (R() - 0.5) * 0.24, (R() - 0.5) * 0.16); };
  s.mane = want.mane || weigh(R, fam === 'natural' ? { short: 2, medium: 4, long: 4, curly: 1, braided: 1 } : { short: 1, medium: 3, long: 4, curly: 2, braided: 1, spiky: 2 }); s.tail = want.tail || weigh(R, fam === 'natural' ? { full: 6, trimmed: 2, braided: 1, tied: 1 } : { full: 5, curly: 2, trimmed: 1, tied: 1, braided: 1 }); if (!want.tail && s.mane === 'curly') s.tail = 'curly'; if (!want.tail && s.mane === 'braided') s.tail = 'braided';
  var scale = 0.85 + R() * 0.35, amount = R();
  if (fam === 'natural') {
    var cn = want.coat || pick(R, Object.keys(COATS)); m = COATS[cn]; s.name0 = cn; s.coat = { base: j(m.base, 0.05), points: m.points, under: m.under, dorsal: m.dorsal, bars: m.bars }; var lum = light(m.base);
    K = Object.assign({}, KIND.natural); if (lum > 0.84) { K.dapple = K.roan = K.snowflake = K.tobiano = K.overo = K.blanket = K.brindle = 0; K.leopard = 6; } else K.leopard = 0; if (!m.two) K.dapple = 0; if (lum > 0.6) K.snowflake = 0; if (lum > 0.66) K.roan = 0; if (cn === 'steel' || cn === 'silver') K.dapple = 9; if (m.dorsal) { K.solid = 9; K.dapple = K.brindle = 0; }
    pat = want.pattern || weigh(R, K); var cream = pick(R, ['#eee8dc', '#f3efe6', '#ebe0cc']); s.pattern = { id: pat, two: pat === 'dapple' ? m.two || shift(m.base, 0.13, 0.05) : pat === 'roan' ? '#ddd7d2' : pat === 'brindle' ? shift(m.base, -0.16, 0) : pat === 'leopard' ? pick(R, ['#2f2826', '#7a4426', '#4a3a36']) : cream, scale: scale, amount: amount }; if (pat === 'leopard') s.pattern.accent = shift(s.pattern.two, 0.06, 0);
    var look = want.look || weigh(R, { plain: 5, streaks: 3, tips: 2 }); s.hair = { a: m.h[0], b: m.h[1], look: look }; if ((pat === 'tobiano' || pat === 'overo') && R() < 0.4) s.hair = { a: m.h[0], b: cream, look: 'mixed', c: m.h[0] }; if (pat === 'blanket' && R() < 0.5) s.hair.b = cream;
    s.skin = lum > 0.84 && pat === 'leopard' ? '#8d706a' : m.k; s.eye = pick(R, EYES); if (cn === 'cremello' || (pat === 'overo' && R() < 0.5)) s.eye = '#7fb4dc';
    s.face = want.face || (pat === 'overo' ? 'none' : weigh(R, lum > 0.84 ? { none: 1 } : { none: 3, star: 2, stripe: 2, blaze: 3, snip: 1, bald: pat === 'tobiano' ? 2 : 0.5, broken: 1 })); s.legs = want.legs || (pat === 'tobiano' || lum > 0.84 ? 'none' : weigh(R, { none: 4, coronet: 1, fetlock: 2, sock: 3, stocking: 2 })); s.white = cream;
    s.hoof = s.legs !== 'none' || pat === 'tobiano' || lum > 0.7 ? '#a08a72' : '#453a36'; if (want.feather || (want.feather == null && R() < 0.16)) s.feather = pat === 'tobiano' ? cream : m.h[0];
  } else if (fam === 'wild') {
    pat = want.pattern && WILD[want.pattern] ? want.pattern : weigh(R, KIND.wild); m = pick(R, WILD[pat]); w = m.map(function (h) { return j(h, 0.03); }); s.name0 = pat; s.coat = { base: w[0], under: pat === 'rosettes' && light(w[0]) > 0.6 ? shift(w[0], 0.08, -0.2) : undefined }; s.pattern = { id: pat, two: w[1], accent: w[2], scale: scale, amount: amount };
    s.hair = { a: m[3], b: m[4], look: want.look || weigh(R, pat === 'zebra' ? { bands: 3, plain: 1 } : { plain: 2, tips: 3, streaks: 2 }) }; s.skin = m[5]; s.eye = pick(R, ['#5a3820', '#c9902f', '#7fa04a']); s.face = want.face || 'none'; s.legs = want.legs || 'none'; s.white = w[0]; s.hoof = pick(R, ['#3a3233', '#5b4a40']); if (pat === 'bones') { s.eye = '#f0c040'; s.hoof = m[1]; s.hair.look = want.look || 'streaks'; } if (pat === 'zebra' && !want.mane) { s.mane = 'spiky'; if (!want.tail) s.tail = 'trimmed'; }
  } else {
    var fits = MAGIC.filter(function (x) { return (!want.magic || x.id === want.magic) && (!want.pattern || x.for.indexOf(want.pattern) >= 0); }); if (!fits.length) fits = MAGIC.filter(function (x) { return !want.magic || x.id === want.magic; }); m = pick(R, fits); w = m.c.map(function (h, i) { return i === 2 || i > 6 ? h : j(h, 0.03); }); pat = want.pattern || pick(R, m.for); s.name0 = m.id;
    s.coat = { base: w[0] }; if (m.fade && R() < 0.8) { s.coat.fade = m.fade; s.coat.way = pick(R, ['down', 'back', 'ends']); } s.pattern = { id: pat, two: w[1], accent: w[2], scale: scale, amount: amount, leaf: m.leaf, stamp: m.stamp };
    s.hair = { a: w[3], b: w[4], c: w[5], look: want.look || weigh(R, m.glow ? { fade: 5, tips: 1 } : { fade: 4, tips: 2, streaks: 2, bands: 1, mixed: 2, plain: 1 }), glow: m.glow }; s.skin = w[6]; s.eye = w[7]; s.face = want.face || weigh(R, m.glow || ['bones', 'galaxy', 'scales', 'crystal', 'flames'].indexOf(pat) >= 0 ? { none: 1 } : { none: 5, star: 2, blaze: 1, stripe: 1 }); s.legs = want.legs || 'none';
    s.white = light(w[5]) > 0.8 ? w[5] : light(w[2]) > 0.8 ? w[2] : w[4]; s.hoof = m.glow ? w[1] : pick(R, [w[3], w[2], shift(w[0], -0.2, 0)]); if (m.glow) s.hoofGlow = 1; if (want.feather || (want.feather == null && R() < 0.22)) s.feather = w[3];
  }
  s.move = want.move === false ? 0 : 1; s.blink = want.blink === false ? 0 : 1; s.pace = 1; if (fam === 'fantasy') { s.hair.flow = m.glow || R() < 0.5 ? 1 : 0; s.pattern.rise = m.rise; s.pattern.quick = m.quick; s.pattern.cover = m.cover; }
  s.ribbon = fam === 'natural' ? pick(R, ['#b0473c', '#4b6a8f', '#5f7f4f', '#d6a437']) : s.pattern.accent || s.hair.b; s.tack = TACK[want.tack] || TACK[pick(R, Object.keys(TACK))];
  return clean(s);
}
/* lets only known things through and fills in what is missing, so a saved design always draws */
function clean(s) {
  function col(v, d) { return typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v) ? v.toLowerCase() : d; } function one(v, list, d) { return list.indexOf(v) >= 0 ? v : d; } function n(v, a, b, d) { v = +v; return isFinite(v) ? clamp(v, a, b) : d; }
  s = s || {}; var c = s.coat || {}, p = s.pattern || {}, h = s.hair || {}, t = s.tack || {}, base = col(c.base, '#8a4b26'), a = col(h.a, '#231b19');
  var out = { seed: typeof s.seed === 'number' ? s.seed : String(s.seed == null ? 1 : s.seed).slice(0, 60), family: one(s.family, OPTIONS.family, 'natural'), name0: /^[a-z]{1,20}$/.test(s.name0) ? s.name0 : '',
    coat: { base: base, points: col(c.points), under: col(c.under), dorsal: col(c.dorsal), bars: col(c.bars), fade: col(c.fade), way: one(c.way, ['down', 'back', 'ends'], 'down') },
    pattern: { id: one(p.id, OPTIONS.pattern, 'solid'), two: col(p.two, '#eee8dc'), accent: col(p.accent), scale: n(p.scale, 0.6, 1.6, 1), amount: n(p.amount, 0, 1, 0.5), leaf: col(p.leaf), stamp: one(p.stamp, OPTIONS.stamp, 'star'), rise: p.rise ? 1 : 0, quick: p.quick ? 1 : 0, cover: p.cover ? 1 : 0 }, move: s.move === 0 || s.move === false ? 0 : 1, blink: s.blink === 0 || s.blink === false ? 0 : 1, pace: n(s.pace, 0.5, 2, 1),
    hair: { a: a, b: col(h.b, a), c: col(h.c), look: one(h.look, OPTIONS.look, 'plain'), glow: h.glow ? 1 : 0, flow: h.flow ? 1 : 0 }, mane: one(s.mane, OPTIONS.mane, 'medium'), tail: one(s.tail, OPTIONS.tail, 'full'), face: one(s.face, OPTIONS.face, 'none'), legs: one(s.legs, OPTIONS.legs, 'none'), feather: col(s.feather),
    white: col(s.white, '#f0ebe0'), skin: col(s.skin, '#3b2f2c'), hoof: col(s.hoof, '#453a36'), hoofGlow: s.hoofGlow ? 1 : 0, eye: col(s.eye, '#5a3820'), ribbon: col(s.ribbon), tack: { leather: col(t.leather, TACK.brown.leather), trim: col(t.trim, TACK.brown.trim), metal: col(t.metal, TACK.brown.metal) } };
  if (typeof s.sure === 'string' && /^[aefhlpt]{1,7}$/.test(s.sure)) out.sure = s.sure; return out;   // marks that somebody chose: a detail, e eyes, f face, h hair, l legs, p pattern color, t tail. They are painted so that they show
}
/* only the saddle and bridle, for the picture that 1.21.5 and later keep on their own */
function saddle(spec, opt) { spec = clean(spec); var D = (opt && opt.size || 8) / 8, W = 64 * D, px = new Uint8ClampedArray(W * W * 4); tack(spec, D, function (x, y, hx, t) { var r = ramp(hx)[clamp(Math.round(t) + 4, 0, 7)], i = (y * W + x) * 4; px[i] = r[0]; px[i + 1] = r[1]; px[i + 2] = r[2]; px[i + 3] = 255; }); return { width: W, height: W, data: px, kind: 'saddle' }; }
return { version: '1.1.0', motion: CM, options: OPTIONS, tack: TACK, eyes: EYES, coats: COATS, wild: WILD, magic: MAGIC, random: random, clean: clean, make: make, saddle: saddle, layout: HL, color: { mix: mix, shift: shift, light: light } };
});
