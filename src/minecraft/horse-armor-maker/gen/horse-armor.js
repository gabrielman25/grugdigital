/* horse-armor.js: draws Minecraft horse armor, made to match the wolf armor in wolf-pets.js. Grug Digital.
   No page, no other scripts but shared/horse-shape.js, which holds the horse's shape. In a browser it is window.HorseArmor (load window.HorseShape first);
   in Node, require('./horse-armor.js'). How to call it: README.md beside this file. Every picture is drawn by this code; nothing is taken from the game. */
(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(require('./shared/horse-shape.js')); else root.HorseArmor = make(root.HorseShape); })(typeof globalThis !== 'undefined' ? globalThis : this, function (SHAPE) {
'use strict';
var BOXES = SHAPE.BOXES, faces = SHAPE.faces;

/* ===== 1. Colors and the painter =====
   The same tones as the wolf armor's: eight of each color, shadows a little cooler and richer, lights a little warmer. */
function rng(seed) { var a = seed >>> 0; return function () { a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function hash(a, b, c) { var h = Math.imul(a | 0, 374761393) + Math.imul(b | 0, 668265263) + Math.imul(c | 0, 1274126177) | 0; h = Math.imul(h ^ h >>> 13, 1103515245); h = Math.imul(h ^ h >>> 16, 2246822519); return ((h ^ h >>> 15) >>> 0) / 4294967296; }
function smooth(t) { return t * t * (3 - 2 * t); }
function noise(x, y, s) { var X = Math.floor(x), Y = Math.floor(y), a = smooth(x - X), b = smooth(y - Y); return (hash(X, Y, s) * (1 - a) + hash(X + 1, Y, s) * a) * (1 - b) + (hash(X, Y + 1, s) * (1 - a) + hash(X + 1, Y + 1, s) * a) * b; }
function hex(h) { var n = parseInt(h.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; }
function toHex(q) { return '#' + q.map(function (v) { return (v + 256).toString(16).slice(1); }).join(''); }
function lin(v) { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }
function gam(v) { v = Math.max(0, Math.min(1, v)); return Math.round(255 * (v <= 0.0031308 ? v * 12.92 : 1.055 * Math.pow(v, 1 / 2.4) - 0.055)); }
function lab(c) {
  var r = lin(c[0]), g = lin(c[1]), b = lin(c[2]), l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b), m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b), s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s];
}
function rgb(o) {
  var l = Math.pow(o[0] + 0.3963377774 * o[1] + 0.2158037573 * o[2], 3), m = Math.pow(o[0] - 0.1055613458 * o[1] - 0.0638541728 * o[2], 3), s = Math.pow(o[0] - 0.0894841775 * o[1] - 1.291485548 * o[2], 3);
  return [gam(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s), gam(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s), gam(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s)];
}
function ramp(h, step) {   // out[4] is the color itself
  var o = lab(hex(h)), k = step || 0.05, out = [];
  for (var t = -4; t <= 3; t++) out.push(rgb([o[0] + t * k * (o[0] < 0.4 ? 0.7 : 1), o[1] + (t < 0 ? -t * 0.0035 : -t * 0.002), (o[2] + t * 0.005) * (t > 0 ? 1 - t * 0.04 : 1)]));
  return out;
}
function shift(h, l, ch, hue) { var o = lab(hex(h)), k = 1 + ch, c = Math.cos(hue), s = Math.sin(hue); return toHex(rgb([o[0] + l, (o[1] * c - o[2] * s) * k, (o[1] * s + o[2] * c) * k])); }
function mix(a, b, t) { var x = lab(hex(a)), y = lab(hex(b)); return toHex(rgb([0, 1, 2].map(function (i) { return x[i] + (y[i] - x[i]) * t; }))); }
function mod(a, n) { return ((a % n) + n) % n; }

/* Walk every pixel of every part once. D: pixels in one model pixel, 1 for x8 and 2 for x16. All lengths are model pixels.
   zone: body neck head nose mane ear leg tail. k: the face, by the horse: up side chest rump belly, in out front back top bottom.
   U, V: a place that runs on over the seams. Body: U from the chest (0) to the rump (22) and on around both, V from the spine down.
   Neck: U from its foot (0) to the poll (12), V from the crest (0) to the throat. Face: U from the poll (0) over the brow and down the nose (12), V from its middle.
   Legs: U down from the top, V around. x y z: the place inside the box, from its left, top and front. */
function each(D, fn) {
  var seen = {};
  BOXES.forEach(function (box) {
    if (seen[box.id]) return; seen[box.id] = 1; var s = box.s;
    faces(box).forEach(function (F) {
      var w = F.r[2] * D, h = F.r[3] * D;
      for (var b = 0; b < h; b++) for (var a = 0; a < w; a++) {
        var ta = (a + 0.5) / w, tb = (b + 0.5) / h, l = [0, 1, 2].map(function (i) { return F.p[i] + F.u[i] * ta + F.v[i] * tb - box.o[i]; });
        var c = { D: D, zone: box.id, f: F.f, a: a, b: b, w: w, h: h, X: F.r[0] * D + a, Y: F.r[1] * D + b, x: l[0], y: l[1], z: l[2], X0: Math.abs(l[0] - s[0] / 2), hw: s[0] / 2, sg: l[0] < s[0] / 2 ? -1 : 1, side: F.f === 'left' || F.f === 'right' };
        if (box.id === 'body') {
          c.k = { top: 'up', bottom: 'belly', left: 'side', right: 'side', front: 'chest', back: 'rump' }[F.f];
          c.U = c.k === 'chest' ? -(5 - c.X0) : c.k === 'rump' ? 22 + 5 - c.X0 : c.z; c.V = c.k === 'up' ? c.X0 : c.k === 'belly' ? 20 - c.X0 : 5 + c.y;
        } else if (box.id === 'neck') {
          c.k = c.side ? 'side' : { front: 'front', back: 'back', top: 'top', bottom: 'bottom' }[F.f]; c.U = 12 - c.y; c.V = c.side ? 7 - c.z : c.k === 'front' ? 7 + 2 - c.X0 : c.k === 'back' ? 0 : 7 - c.z;
        } else if (box.id === 'head' || box.id === 'nose') {
          var n = box.id === 'nose'; c.k = c.side ? 'side' : F.f; c.U = (n ? 12 : 7) - c.z + (c.k === 'front' ? c.y : 0); c.V = c.k === 'top' || c.k === 'front' ? c.X0 : c.k === 'side' ? c.hw + c.y : c.hw + 5 + c.X0; if (c.k === 'back') { c.U = -c.y; c.V = c.X0; }
        } else if (box.id === 'mane') { c.k = c.side ? 'side' : F.f; c.U = 11 - c.y + 0; c.V = c.side ? 2 - c.z : 0; }
        else if (box.id === 'leg') { c.k = { right: 'out', left: 'in', front: 'front', back: 'back', top: 'top', bottom: 'bottom' }[F.f]; c.U = c.y; c.V = c.k === 'out' ? c.z : c.k === 'front' ? -c.x : c.k === 'back' ? 4 + c.x : 8 + c.z; }
        else { c.k = c.side ? 'side' : F.f; c.U = c.y; c.V = c.side ? 3 + c.z : c.x; }
        fn(c);
      }
    });
  });
}
/* light and shadow from the shape, in tones */
function form(c) {
  var y = c.y, t;
  switch (c.zone) {
    case 'body':
      if (c.k === 'up') return 0.65 - (c.X0 < 0.5 ? 0.3 : 0) + (c.X0 > 4.4 ? 0.25 : 0);
      if (c.k === 'belly') return -1.6;
      t = (c.k === 'side' ? 1 : c.k === 'chest' ? 0.8 : 0.5) - 0.17 * y - (y > 8.6 ? 0.3 : 0);
      if (c.k === 'side') { if (c.z > 1.5 && c.z < 6 && y > 2 && y < 7.5) t += 0.35; else if (c.z > 15.5 && c.z < 20.5 && y > 1.6 && y < 7) t += 0.4; else if (c.z > 13.4 && c.z < 14.4 && y > 4) t -= 0.4; }   // shoulder, haunch, the crease before it
      return t;
    case 'neck': return c.k === 'side' ? 0.75 - 0.13 * c.V : c.k === 'front' ? -0.6 : c.k === 'back' ? 0.3 : 0;
    case 'head': return c.k === 'top' ? 0.6 - (c.X0 > 2.4 ? 0.2 : 0) : c.k === 'front' ? 0.1 - y * 0.2 : c.k === 'side' ? 0.55 - y * 0.24 : -1.3;
    case 'nose': return c.k === 'top' ? 0.55 : c.k === 'front' ? 0.3 - y * 0.22 : c.k === 'side' ? 0.4 - y * 0.24 : -1.5;
    case 'mane': return 0.3 - (c.k === 'side' ? 0 : -0.3);
    case 'ear': return c.k === 'front' ? -0.4 : 0.1;
    case 'leg': return c.k === 'top' || c.k === 'bottom' ? -1 : (y < 1 ? -0.7 : 0.25) - (c.k === 'in' ? 1 : c.k === 'back' ? 0.5 : 0) - (y > 5 && y < 5.6 ? 0.25 : 0);
    case 'tail': return (c.k === 'back' ? 0.5 : c.k === 'front' ? -0.9 : 0) - (y < 1 ? 0.5 : 0);
  }
  return 0;
}
/* pal: { letter: '#hex' }. at(c) gives [letter, tones lighter or darker, grain] or null for see-through. grain: metal, cloth, hide, hair or flat */
var GRAIN = {
  flat: function () { return 0; },
  metal: function (c, s) { return (noise(c.U * 0.6 + 40, c.V * 2.2, s) - 0.5) * 1.1; },
  cloth: function (c, s) { return ((c.a + c.b) & 1 ? 0.14 : -0.14) * (c.D === 2 ? 1 : 0) + (noise(c.U * 0.8 + 9, c.V * 0.5, s) - 0.5) * 0.9; },
  hide: function (c, s) { return (noise(c.U * 1.1 + 70, c.V * 1.1, s) - 0.5) * 1.6 + (hash(c.X, c.Y, s) - 0.5) * 0.7; },
  hair: function (c, s) { var al = c.zone === 'mane' || c.zone === 'tail' ? c.y : c.zone === 'leg' ? c.y : c.U, ac = Math.floor((c.zone === 'mane' ? c.V + (c.side ? 3 : c.x) : c.V) * c.D), st = Math.floor(al * c.D / 3 + hash(ac, 2, s) * 3); return (hash(ac, st, s) - 0.5) * 1.1 + (noise(c.U / 3, c.V / 2.5 + 20, s) - 0.5) * 1.1; }
};
function paint(o, D) {
  var W = 64 * D, px = new Uint8ClampedArray(W * W * 4), R = {}; Object.keys(o.pal).forEach(function (k) { R[k] = ramp(o.pal[k], o.step); });
  each(D, function (c) {
    var m = o.at(c); if (!m) return; var t = form(c) * (o.form == null ? 1 : o.form) + GRAIN[m[2] || o.grain || 'flat'](c, o.seed) + (m[1] || 0), q = R[m[0]][Math.max(0, Math.min(7, Math.round(t) + 4))], i = (c.Y * W + c.X) * 4;
    px[i] = q[0]; px[i + 1] = q[1]; px[i + 2] = q[2]; px[i + 3] = 255;
  });
  return { width: W, height: W, data: px };
}


/* ===== 2. Where armor sits, and what it is made of =====
   The colors, patterns and codes are the wolf armor's own (wolf-pets.js 1.4.0), so one code dresses a wolf and a horse alike. Twelve designs: the wolf's eight, and four that need a horse.
   The eyes, nostrils, the inside of the ears and the hoofs stay free, so it fits any coat. The big emblem sits on the haunch, where neither the saddle nor the rider's leg hides it.
   Letters: a main color, b the darker mix of both, s second color (the part a dye takes over), k dark gaps and straps, w light stitching, g metal fittings. */
var COLORS = [['Iron', { a: '#A9ADB0', s: '#8C2F2B' }], ['Steel', { a: '#6B747F', s: '#C8A24A' }], ['Gold', { a: '#D3A73C', s: '#7A2A3A' }], ['Copper', { a: '#B96F48', s: '#3F8F7E' }], ['Obsidian', { a: '#3A3546', s: '#8A5BC4' }], ['Jade', { a: '#5C9A74', s: '#E3D9B4' }], ['Crimson', { a: '#8E3330', s: '#D9B45A' }], ['Frost', { a: '#A8C6D6', s: '#3F5F93' }], ['Bone', { a: '#D8CDB0', s: '#6B4A34' }], ['Leaf', { a: '#6E7F42', s: '#B98A4C' }]];

/* d: what a design covers.
   flank, chest, rump: how far down each side of the body it hangs (a number, or by U). from, to: where it starts and ends along the body. girth: straps under the belly.
   neck: how far up. throat: how far round (7 the sides, 9 all of it). face: plate, strip, hood or halter. cheek: 1 with a jaw plate. ears: 1. leg: how far down the leg, or by V. crest: see CREST. tail: how far down. */
function val(v, x) { return typeof v === 'function' ? v(x) : v; }
function put(c, d) {
  function q(e, more) { return Object.assign({ e: e }, c, more); }
  var lo, e;
  if (c.zone === 'body') {
    if (c.k === 'belly') { var g = (d.girth || []).filter(function (s) { return c.z > s && c.z < s + 1.5; })[0]; return g == null ? null : q(Math.min(c.z - g, g + 1.5 - c.z), { strap: 1 }); }
    var from = d.from || 0, to = d.to || 22;
    if (c.k === 'chest') { lo = val(d.chest, c.X0); return !lo || from || c.y > lo ? null : q(lo - c.y); }
    if (c.k === 'rump') { lo = val(d.rump, c.X0); return !lo || to < 22 || c.y > lo ? null : q(lo - c.y); }
    if (c.z < from || c.z > to) return null;
    e = Math.min(from ? c.z - from : 99, to < 22 ? to - c.z : 99); if (c.k === 'up') return q(e);
    lo = val(d.flank, c.U); return c.y > lo ? null : q(Math.min(e, lo - c.y));
  }
  if (c.zone === 'neck') { if (!d.neck || c.k === 'top' || c.k === 'bottom' || c.U > d.neck || c.V > d.throat) return null; return q(Math.min(d.neck < 12 ? d.neck - c.U : 99, d.throat < 9 ? d.throat - c.V : 99)); }
  if (c.zone === 'head' || c.zone === 'nose') {
    var F = c.U, y = c.y;
    if (c.k === 'back' || c.k === 'bottom') return d.face === 'hood' && c.k === 'bottom' && F < 8 ? q(8 - F) : null;
    if (d.face === 'halter') {   // straps only: over the nose, behind the ears, along the cheek
      if (c.zone === 'head' && c.k === 'front') return null;
      var band = F > 8 && F < 9.5 ? Math.min(F - 8, 9.5 - F) : F > 0.5 && F < 2 ? Math.min(F - 0.5, 2 - F) : c.k === 'side' && y > 3.5 && y < 4.5 && F < 9 ? 0.5 : -1;
      return band < 0 ? null : q(band, { strap: 1 });
    }
    if (c.k === 'top') { if (d.face === 'strip' && c.X0 > 1.5) return null; lo = d.face === 'hood' ? 10 : 11; return F > lo ? null : q(Math.min(lo - F, d.face === 'strip' ? 1.5 - c.X0 : 9)); }
    if (c.k === 'front') return c.zone === 'nose' || d.face === 'strip' ? null : d.face === 'hood' || y < 1 ? q(d.face === 'hood' ? 9 : 1 - y) : null;
    if (d.face === 'strip') return null;
    if (d.face === 'hood') { var eye = F > 2.4 && F < 5.9 && y > 0.9 && y < 3.4; return eye || F > 10 ? null : q(Math.min(10 - F, F > 2 && F < 6.4 && y > 0.4 && y < 3.9 ? 0.2 : 9)); }
    if (y < 1) return F > 11 ? null : q(Math.min(1 - y + (F < 2.4 && d.cheek ? 9 : 0), 11 - F), { edge: 1 });
    if (d.cheek && c.zone === 'head' && F < 2.4) return y > 4.4 ? null : q(Math.min(2.4 - F, 4.4 - y), { edge: 1 });
    return null;
  }
  if (c.zone === 'ear') return d.ears && c.k !== 'front' && c.k !== 'top' ? q(3 - c.y) : null;
  if (c.zone === 'leg') { lo = val(d.leg, c.V); return !lo || c.k === 'top' || c.k === 'bottom' || c.y > lo ? null : q(lo - c.y); }
  if (c.zone === 'tail') return d.tail && c.y < d.tail && c.k !== 'top' && c.k !== 'bottom' ? q(d.tail - c.y) : null;
  if (c.zone === 'mane') { var t = d.crest && CREST[d.crest](c, c.D); return t ? q(9, { crest: t }) : null; }
  return null;
}
/* What stands along the neck, over the mane. z 0 lies on the neck, 2 is the outside. */
var CREST = {
  lames: function (c, D) { if (c.y < 1.5 || c.y > 13.5) return null; var t = mod(c.y - 1.5, 2); return t < 1 / D ? ['a', -2.2] : t < 2 / D && D === 2 ? ['a', 1.6] : ['a', 0.4]; },
  spikes: function (c, D) { if (c.y > 14) return null; var t = mod(c.y + 0.5, 3.5); if (c.k === 'back') return t < 2 && c.X0 < 1 - t * 0.35 ? ['s', t < 0.6 ? 1.8 : c.x < 1 ? 0.9 : -0.6] : null; if (c.k !== 'side' || c.z > 2.6 - t * 0.75) return null; return ['s', c.z > 1.5 ? 1.2 : t < 0.6 ? 0.8 : -0.5]; },
  plume: function (c, D) { var end = 8 + hash(Math.floor((c.x + c.z * 3) * D), 4, 5) * 3; if (c.y > end) return null; return ['s', (hash(Math.floor((c.x + c.z * 3) * D), Math.floor(c.y * D / 2.5), 9) - 0.4) * 2.4 - (end - c.y < 1 ? 0.8 : 0)]; },
  ridge: function (c, D) { if (c.y < 1 || c.y > 14) return null; return c.k === 'back' && mod(c.y, 2) < 1 / D * 1.01 && D === 2 && c.X0 < 0.6 ? ['g', 1.4] : ['a', c.k === 'back' ? 0.9 : c.z < 0.5 ? -1 : 0]; },
  fins: function (c, D) { var t = mod(c.y - 1, 3); if (c.y < 1 || c.y > 13 || t > 2) return null; return t > 0.9 && t < 1.6 && c.k !== 'top' ? ['s', 1.6] : ['k', t < 0.5 ? 1 : 0.2]; },
  bones: function (c, D) { var t = mod(c.y, 2); return c.y > 14 || t > 1.4 ? null : ['a', t < 0.5 ? 1 : -0.4]; },
  braid: function (c, D) { return c.y > 1 && mod(c.y - 1, 3) < 1 ? ['s', c.k === 'back' ? 0.6 : 0] : null; }
};
/* small helpers. Everything is counted in whole pixels, so it stays crisp at both sizes */
function P(v, D) { return Math.floor(v * D + 1e-6); }
function around(q) { return q.zone === 'body' ? q.V : q.zone === 'neck' ? q.V : q.zone === 'leg' ? q.V : q.V; }
/* overlapping scales, w wide and h high in pixels: gives [across, down] inside one */
function scale(q, D, w, h) { var i = Math.floor((P(q.V, D) + 60) / h), x = mod(P(q.U + 40, D) + (i & 1 ? w >> 1 : 0), w), y = mod(P(q.V, D) + 60, h); return [x, y]; }
/* a face plate: a ridge down the middle, a brow line, a boss on the forehead */
function chanfron(q, D, boss) {
  if (q.k === 'top') {
    if (boss && Math.hypot(q.U - 3.6, q.V) < 1.3) return Math.hypot(q.U - 3.6, q.V) < 0.8 ? ['s', 1.4] : ['g', q.U < 3.4 ? 1.2 : -0.6];
    if (q.V < 0.5) return ['a', 1.5]; if (D === 2 && q.V < 1) return ['a', 0.7];
    if (q.U > 6.6 && q.U < 6.6 + 1 / D) return ['a', -1.8];
    return ['a', q.V > (q.zone === 'nose' ? 1.5 : 2.5) ? -0.5 : 0.1];
  }
  if (q.k === 'side' && q.U < 2.4 && q.y > 1 && D === 2 && Math.abs(q.U - 1.25) < 0.26 && Math.abs(q.y - 2.75) < 0.26) return ['g', 1.2];
  return ['a', q.y < 0.5 ? 0.6 : -0.2];
}
function lamesAcross(v, D, n) { var t = mod(P(v + 40, D), n * D); return t === 0 ? ['a', -2.6] : t === 1 ? ['a', D === 2 ? 1.5 : 0.8] : t === n * D - 1 && D === 2 ? ['a', -0.7] : ['a', 0.15]; }
function folds(q, D) { var s = Math.sin((q.zone === 'leg' ? q.V * 1.7 + 1 : q.U * 1.25) + Math.sin(q.V * 0.5) * 0.3), y = q.zone === 'body' && q.k !== 'up' ? 0.35 + q.y * 0.1 : q.zone === 'leg' ? 1.35 : 0.2; return s * y * 0.9; }
function tassel(q, D, lo, every) {   // below the hem at y lo: a knot, then threads
  var t = mod(P(q.U + 40, D), every * D), y = q.y - lo; return t < D && y > 0 && y < 1.5 ? ['s', y < 0.5 ? 1.2 : -0.2 - (t ? 0.6 : 0)] : null;
}

var MAKE = {
  plate: { name: 'Plate', grain: 'metal', flank: function (u) { return u < 6 ? 8 : 7; }, chest: 9, rump: 7, girth: [6, 13], neck: 12, throat: 6, face: 'plate', cheek: 1, leg: 5, crest: ['lames', 'lames', 'ridge', 'plume'], boss: [0, 1],
    at: function (q, D, r) {
      if (q.zone === 'head' || q.zone === 'nose') return chanfron(q, D, r.boss); if (q.zone === 'neck') return lamesAcross(q.U, D, 2);
      if (q.zone === 'leg') return q.y < 3 ? lamesAcross(q.y, D, 1.5) : ['a', q.y < 3.5 ? 1.4 : 0];
      var m = lamesAcross(q.U - r.ph, D, 4), t = mod(P(q.U - r.ph + 40, D), 4 * D);
      if (D === 2 && t === 3 && q.k !== 'up' && mod(P(q.V, D), 4) === 1) return ['a', 2.4]; if (D === 2 && t === 3 && q.k !== 'up' && mod(P(q.V, D), 4) === 2) return ['a', -1];
      return q.k === 'up' && q.X0 < 0.5 ? ['a', 1.6] : m; } },
  scale: { name: 'Scales', grain: 'metal', flank: 8, chest: 8.5, rump: 8, girth: [7], neck: 12, throat: 9, face: 'plate', cheek: 1, leg: 6, crest: ['ridge', 'none', 'plume'],
    at: function (q, D) {
      if (q.zone === 'head' || q.zone === 'nose') return chanfron(q, D, 0); var p = scale(q, D, D === 2 ? 4 : 2, D === 2 ? 3 : 2), x = p[0], y = p[1];
      if (D === 1) return ['a', y ? (x ? -1.4 : -0.2) : x ? 0.2 : 1.2];
      return ['a', y === 2 ? (x === 1 || x === 2 ? -0.3 : -2.6) : y === 0 ? (x === 1 ? 1.8 : x === 2 ? 0.9 : -0.9) : x === 3 ? -1.2 : x === 0 ? -0.5 : 0.6]; } },
  chain: { name: 'Chain', grain: 'flat', flank: function (u) { return 8.4 + (mod(u, 3) < 1.5 ? 0 : 0.9); }, chest: 8.6, rump: 8.6, girth: [7], neck: 12, throat: 9, face: 'strip', leg: 5, crest: ['none'],
    at: function (q, D) {
      if (q.zone === 'head' || q.zone === 'nose') return ['k', q.V < 0.5 ? 1.8 : 0.6]; var x = P(q.U + 40, D), y = P(q.V + 40, D);
      return ['a', D === 2 ? (y & 1 ? ((x + (y >> 1)) & 1 ? 1.4 : -2.4) : ((x + (y >> 1)) & 1 ? -1.5 : 0.5)) : (x + y) & 1 ? 0.9 : -1.7]; } },
  leather: { name: 'Leather', grain: 'hide', soft: 1, flank: function (u) { return u < 7 ? 7 : u < 15 ? 5.5 : 6.5; }, chest: 6, rump: 5, girth: [4, 15], neck: 7, throat: 6, face: 'halter', leg: 0, crest: ['none', 'braid'],
    at: function (q, D, r) {
      if (q.strap) return (q.zone === 'head' || q.zone === 'nose') && q.k === 'side' && q.y > 1.5 && q.y < 2.6 ? ['g', 0.8] : ['a', -1.2];
      var seams = [7, 15].some(function (u) { return q.zone === 'body' && q.k !== 'chest' && q.k !== 'rump' && Math.abs(q.U - u) < 0.5 / D + 0.26; }); if (seams) return ['k', 0.4];
      if (D === 2 && q.zone === 'body' && [7, 15].some(function (u) { return Math.abs(Math.abs(q.U - u) - 1.25) < 0.26; }) && q.k !== 'chest' && q.k !== 'rump') return P(q.V, D) & 1 ? ['w', 0.4] : ['a', -0.3];
      if (D === 2 && q.e > 0.5 && q.e < 1) return P(q.zone === 'neck' ? q.V : q.U + 40, D) & 1 ? ['w', 0.2] : ['a', -0.2];
      if (q.zone === 'body' && q.k !== 'up' && (Math.abs(q.U - 4.75) < 0.76 || Math.abs(q.U - 15.75 - 0) < 0.51) && q.y > 2) return q.y > 3.4 && q.y < 5 ? (Math.abs(q.y - 4.2) < 0.3 && D === 2 ? ['k', 0] : ['g', q.y < 4 ? 1.4 : 0]) : ['k', 1];
      return ['a', 0]; } },
  samurai: { name: 'Lamellar', grain: 'cloth', flank: 8.5, chest: 8.5, rump: 8.5, girth: [7], neck: 12, throat: 7, face: 'plate', cheek: 1, leg: 6, crest: ['none', 'plume', 'ridge'], boss: [1],
    at: function (q, D, r) {
      if (q.zone === 'head' || q.zone === 'nose') return chanfron(q, D, r.boss); var n = D === 2 ? 4 : 2, v = q.zone === 'neck' ? P(12 - q.U, D) : q.zone === 'leg' ? P(q.y, D) : P(q.V, D), x = P((q.zone === 'neck' || q.zone === 'leg' ? q.V : q.U) + 40, D), t = mod(v, n);
      if (t === n - 1) return ['k', 0.5]; if (D === 2 ? t === 1 && x % 3 === 0 : x % 3 === 0) return ['s', 0.4]; if (D === 2 && t === 2 && x % 3 === 0) return ['s', -0.8];
      return ['a', t === 0 ? 1.4 : x % 3 === 2 && D === 2 ? -0.9 : 0]; } },
  barding: { name: 'Knight', grain: 'metal', flank: 10, chest: 9.4, rump: 10, neck: 12, throat: 7, face: 'plate', cheek: 1, leg: function (v) { return 4.2 - Math.abs(mod(v, 4) - 2) * 0.9; }, crest: ['plume', 'lames', 'spikes'], boss: [1], girth: [],
    at: function (q, D, r) {
      if (q.zone === 'head' || q.zone === 'nose') return chanfron(q, D, r.boss); if (q.zone === 'neck') return lamesAcross(q.U, D, 2);
      if (q.zone === 'body' && q.U < 6.5 && !(q.k === 'side' && q.y > 7.5)) { if (q.U > 6.5 - 1 / D) return ['a', -2.6]; var b = Math.hypot(q.U - 2.6, q.k === 'side' ? q.y - 4.4 : 9); if (b < 1.9) return b < 0.8 ? ['g', 1.6] : b < 1.4 ? ['a', q.y < 4.4 ? 1.8 : -1.4] : ['a', -2.2]; if (q.k === 'side' && q.y > 7) return ['a', -2.4]; return ['a', q.U > 6.5 - 2 / D ? 1.7 : q.k === 'chest' && q.X0 < 0.5 ? 1.7 : 0.2]; }   // the breastplate, with a round boss at the shoulder
      return ['b', folds(q, D), 'cloth', 1]; } },
  tech: { name: 'Mech', grain: 'flat', flank: function (u) { return u > 7 && u < 14.5 ? 6 : 8.5; }, chest: 9, rump: 7, girth: [8, 12], neck: 11, throat: 6.5, face: 'plate', cheek: 1, leg: 8, crest: ['fins', 'fins', 'ridge'],
    at: function (q, D, r) {
      var u = 1 / D;
      if (q.zone === 'head' || q.zone === 'nose') { if (q.k === 'top') return q.U > 4.9 && q.U < 5.9 ? ['s', 1.5] : q.V < u && q.U > 6 ? ['k', 0.6] : Math.abs(q.U - 2) < u / 2 + 0.01 ? ['k', 0.4] : ['a', q.V > 2 ? -0.4 : 0.6]; return ['a', q.y < 0.5 ? 0.4 : -0.6]; }
      if (q.zone === 'neck') { var t = mod(P(q.U + 40, D), 3 * D); return t === 0 ? ['k', 0.6] : t === 1 && D === 2 ? ['a', 1.3] : ['a', 0]; }
      if (q.zone === 'leg') { if (q.y > 3.5 && q.y < 4.5) return ['k', q.y < 4 ? 1.2 : 0]; if (q.k === 'out' && q.y > 5 && q.y < 7 && Math.abs(q.z - 2) < 0.6) return ['s', 1.4]; return ['a', q.y < 0.5 || (q.y > 4.5 && q.y < 5) ? 1.3 : 0]; }
      if (q.strap) return ['k', 0.4];
      var g = [[0, 7], [7, 14.5], [14.5, 22]].filter(function (p) { return q.U >= p[0] && q.U < p[1]; })[0] || (q.U < 0 ? [-9, 0] : [22, 31]), a = q.U - g[0], z = g[1] - q.U, h = q.k === 'up' ? 9 : q.y;
      if (a < u || (q.k !== 'up' && h > 4.5 && h < 4.5 + u)) return ['k', 0.2]; if (D === 2 && (a < 2 * u || (q.k !== 'up' && h > 5 && h < 5.5))) return ['a', 1.5]; if (D === 2 && z < u) return ['a', -1.3];
      if (q.k === 'side' && g[0] === 0 && h > 1.4 && h < 2.4 && a > 1.5 && a < 5.5) return ['s', 1.5];
      if (q.k === 'side' && g[0] === 7 && h > 1 && h < 4 && a > 2 && a < 5.5) return P(h, D) & 1 ? ['k', 0] : ['a', -0.8];
      if (q.k === 'side' && D === 2 && ((a > 1 && a < 1.5) || (z > 1 && z < 1.5)) && h > 0.9 && h < 1.4) return ['k', 1];
      if (q.k === 'up' && q.X0 < 1 && g[0] !== 7) return a > 2 && a < 5 ? ['s', 1] : ['k', 0.8]; if (q.k === 'chest' && q.X0 < 1.6 && q.y > 5.5 && q.y < 7.5) return ['s', 1.5];
      return ['a', q.k === 'up' ? 0.2 : 0]; } },
  bone: { name: 'Ribcage', grain: 'hide', soft: 0.6, flank: function (u) { return u < 13 ? 8.5 : 6; }, chest: 7, rump: 4, neck: 12, throat: 5.5, face: 'plate', cheek: 1, leg: 8.6, crest: ['bones'], girth: [],
    at: function (q, D, r) {
      if (q.zone === 'head' || q.zone === 'nose') { if (q.k === 'top') return q.zone === 'nose' && q.U > 9 && q.U < 10.5 && q.V > 0.5 && q.V < 1.5 ? ['k', -0.4] : ['a', q.V < 0.5 ? 1.2 : q.U > 2.5 && q.U < 3 && q.V < 2 ? -1.2 : 0.2]; return ['a', q.k === 'side' && q.y > 1 && mod(P(q.y, D), 2 * D) === 0 ? -1.5 : 0]; }
      if (q.zone === 'neck') { var v = mod(P(q.U - q.V * 0.35 + 40, D), 2 * D); return q.V < 1.5 || (v < D * 1.5 && q.V < 5) ? ['a', v === 0 ? 1.2 : v === 1 ? 0.2 : -1] : q.V < 5.5 ? ['k', 0.2] : null; }
      if (q.zone === 'leg') return q.k === 'in' || q.k === 'back' ? null : q.k === 'front' && Math.abs(q.x - 2) > 1 && Math.abs(q.x - 2) < 1.6 && D === 2 ? ['k', 0.4] : q.k === 'front' && Math.abs(q.x - 2) < 1 ? ['a', q.y < 1 || (q.y > 4 && q.y < 5.5) || q.y > 7.6 ? 1 : 0] : q.k === 'out' && ((q.y > 4 && q.y < 5.5) || q.y < 1 || q.y > 7.6) ? ['a', -0.2] : null;
      if (q.k === 'up' && q.X0 < 1) return ['a', mod(P(q.U + 40, D), 2 * D) < D ? (q.X0 < 0.5 ? 1.6 : 0.6) : -1.4];
      if (q.k === 'chest') return q.X0 < 1 ? ['a', 0.8] : mod(P(q.y, D), 2.5 * D | 0) < D ? ['a', q.X0 > 4 ? -0.6 : 0.2] : ['k', 0.2];
      if (q.U > 14.5 && q.k !== 'rump') { var hip = Math.hypot((q.U - 17.5) / 3, (q.V - 6.5) / 4); return hip < 1 && hip > 0.35 ? ['a', hip > 0.8 ? -1 : 0.6] : hip < 1.25 ? ['k', 0.2] : null; } if (q.k === 'rump') return q.X0 < 1 ? ['a', mod(P(q.y, D), 2) ? -1 : 0.8] : null;
      var t = mod(P(q.U + q.V * 0.16 - r.ph + 40, D), 3 * D); return t < 2 * D - (D === 2 ? 1 : 0) ? ['a', t === 0 ? 1.2 : t === (D === 2 ? 2 : 1) ? -1.5 : 0.1] : ['k', 0.2]; } },
  tournament: { name: 'Tournament', grain: 'cloth', flank: 10, chest: 10, rump: 10, neck: 12, throat: 9, face: 'hood', ears: 1, leg: function (v) { return 7.6 - Math.abs(mod(v, 4) - 2) * 1.1; }, crest: ['plume', 'none', 'none'], girth: [], tail: 0,
    at: function (q, D, r) {
      if ((q.zone === 'head' || q.zone === 'nose') && q.e < 0.5) return ['g', 0.4]; if (q.zone === 'ear') return ['a', 0]; if (q.zone === 'body' && q.k !== 'up' && q.y > 9) return ['g', q.y > 9.5 ? -0.5 : 0.6]; if (q.zone === 'neck' && q.U < 1) return ['a', -1];
      var x = mod(P(q.zone === 'leg' ? q.V - 2 : q.U - 1.5, D) + 80, 5 * D), y = mod(P(q.zone === 'leg' ? q.y - 1.5 : q.V, D), 4 * D), row = Math.floor(P(q.zone === 'leg' ? q.y - 1.5 : q.V, D) / (4 * D)) & 1; if (row) x = mod(x + (5 * D >> 1), 5 * D);
      var dx = Math.abs(x - 2 * D), dy = Math.abs(y - (2 * D - 1)), lily = q.zone !== 'neck' || true ? dx + dy : 9; if (q.zone !== 'nose' && lily <= (D === 2 ? 2 : 0)) return ['w', dx + dy === 2 ? -0.4 : 0.6];                                       // sown with little lozenges, as on a knight's own colors
      return ['a', folds(q, D)]; } },
  dragon: { name: 'Dragon', grain: 'metal', flank: function (u) { return 8 + 1.6 * (1 - Math.abs(mod(u, 3) - 1.5) / 1.5); }, chest: 9, rump: 8.6, neck: 12, throat: 7, face: 'plate', cheek: 1, leg: function (v) { return 6 + 1.6 * (1 - Math.abs(mod(v, 2) - 1)); }, crest: ['spikes'], girth: [7], tail: 5,
    at: function (q, D, r) {
      if (q.zone === 'nose' || q.zone === 'head') { if (q.k === 'top') { if (q.U > 2.6 && q.U < 5.6 && q.V < (5.6 - q.U) * 0.5 + 0.1) return ['s', q.V < 0.5 ? 1.6 : 0]; return ['a', mod(P(q.U - q.V * 0.8 + 40, D), 2 * D) === 0 ? -1.8 : q.V < 0.5 ? 1 : 0.2]; } return ['a', mod(P(q.U + q.y + 40, D), 2 * D) === 0 ? -1.6 : 0.2]; }
      if (q.zone === 'tail') return mod(P(q.y, D), 2 * D) === 0 ? ['a', -1.8] : ['a', 0.3];
      if (q.zone === 'body' && q.k === 'up' && q.X0 < 1.5) { var t = mod(q.U, 3); return q.X0 < 1.5 - t * 0.5 ? ['s', q.X0 < 0.5 ? 1.5 : 0] : ['a', -1.8]; }                                // a row of spines down the back
      var w = D === 2 ? 8 : 4, h = D === 2 ? 4 : 2, X = P((q.zone === 'neck' || q.zone === 'leg' ? q.V : q.U) + 40, D), Y = P(q.zone === 'neck' ? 12 - q.U : q.zone === 'leg' ? q.y : q.V, D) + 10 * h, i = Math.floor(Y / h) - 1, k, x, y, half;       // big pointed scales, each over the row below it, with a lit ridge
      for (k = 0; k < 2; k++, i++) { y = Y - i * h; x = Math.abs(mod(X + (i & 1 ? w / 2 : 0), w) + 0.5 - w / 2); half = y < h ? w / 2 : w / 2 - (y - h) * w / 2 / h; if (x <= half) break; }
      if (y >= h && x > half - 1.1) return ['a', D === 2 ? -2.8 : -1.6]; if (D === 1) return ['a', y < h ? -0.3 : 1];
      return ['a', x < 1 ? 1.9 - y * 0.12 : y < 3 && k ? -1.2 : x > 2 ? -0.3 : 0.5]; } },
  nomad: { name: 'Nomad', grain: 'cloth', from: 3, to: 20, flank: 9, chest: 0, rump: 0, neck: 4, throat: 9, face: 'halter', leg: 0, crest: ['braid'], girth: [11], at15: 1,
    at: function (q, D, r) {
      if (q.strap) return q.zone === 'body' ? ['k', 0.8] : mod(P(q.k === 'side' ? q.y : q.x, D), 2) ? ['a', 0] : ['s', 0.8];
      if (q.zone === 'neck') return q.U < 1.5 ? (P(q.V, D) & 1 ? null : ['s', -0.4]) : mod(P(q.V, D), 2 * D) < D ? ['s', q.U > 3 ? 1 : 0] : ['a', q.U > 3 ? 0.8 : -0.4];                                                                                 // a woven collar with a fringe
      if (q.k === 'side' && q.y > 7) return (P(q.U, D) & 1) && q.y > 7.5 ? null : ['s', q.y < 7.5 ? 1.2 : q.y > 8.5 ? -1.2 : -0.2];
      if (Math.min(q.U - 3, 20 - q.U) < 1) return ['b', P(q.V, D) & 1 ? -0.6 : 0.4];
      var v = q.V, z = Math.abs(mod(q.U - 11.5, 4) - 2);                                                                      // rows along the body: a border, zigzags, lozenges
      if (v < 1) return ['b', 0.3]; if (v < 1.5) return ['w', 0]; if (v < 4.5) return v - 1.8 < z && v - 1.8 > z - 1 ? ['w', 0.2] : v - 1.8 >= z ? ['s', 0] : ['a', 0]; if (v < 5) return ['w', 0]; if (v < 6) return ['b', P(q.U, D) & 1 ? 0.6 : -0.6]; if (v < 6.5) return ['w', -0.3];
      if (v < 10.5) { var n = Math.abs(v - 8.5) + z; return n < 0.8 ? ['w', 0.4] : n < 1.9 ? ['s', 0.4] : n < 2.4 ? ['k', 1] : ['a', 0]; } return ['w', v < 11 ? 0 : -0.4]; } },
  parade: { name: 'Parade', grain: 'cloth', flank: function (u) { var t = mod(u, 5.5) - 2.75; return 8.6 - t * t * 0.28; }, chest: function (x) { return 8.4 - x * x * 0.08; }, rump: 8, neck: 12, throat: 7, face: 'plate', boss: [1], leg: 0, crest: ['plume'], girth: [], tail: 2.5,
    at: function (q, D, r) {
      if (q.zone === 'head' || q.zone === 'nose') { var m = chanfron(q, D, 1); return m[0] === 'a' ? ['g', m[1]] : m; } if (q.zone === 'tail') return ['s', mod(P(q.y, D), 2) ? 0.8 : -0.4];
      var u = 1 / D; if (q.e < u) return ['g', 0.4]; if (q.e < 1 + u && q.e >= 1) return ['g', -0.2]; if (q.e < 1) return ['s', 0.2]; if (q.zone === 'neck') return q.V < 7 && mod(P(q.U + 40, D) + P(q.V, D), 4 * D) === 0 && mod(P(q.U + 40, D) - P(q.V, D), 4 * D) === 0 ? ['g', 0.8] : ['a', folds(q, D) * 0.5];
      var gx = mod(P(q.U, D) + P(q.V, D), 4 * D), gy = mod(P(q.U, D) - P(q.V, D) + 80, 4 * D); if (gx === 0 && gy === 0) return ['g', 1.4]; if (gx === 0 || gy === 0) return ['a', -1.3];                 // quilted in diamonds, a stud at each corner
      return ['a', gx === 1 || gy === 4 * D - 1 ? 0.8 : 0.1]; } }
};
/* Where the second color goes: gives its tone, or null to keep the armor's own. As on the wolf, with room for more. */
var PATTERN = {
  trim: { name: 'Trim', at: function (q, D) { if (q.strap) return null; if (q.zone === 'head' && q.k === 'top') return q.V > 2 ? 0.4 : null; if (q.zone === 'nose' && q.k === 'top') return q.V > 1 || q.e < 1 ? 0.4 : null; return q.e < 1 ? (D === 2 && q.e < 0.5 ? -0.5 : 0.7) : null; } },
  stripe: { name: 'Stripe', at: function (q, D) { return q.k === 'belly' ? null : q.zone === 'body' ? (q.k === 'up' ? (q.X0 < 2 ? (q.X0 > 1.5 && D === 2 ? -1 : 0.4) : null) : q.X0 < 2 && q.k !== 'side' ? 0.3 : null) : (q.zone === 'head' || q.zone === 'nose') && q.k === 'top' ? (q.X0 < 1 ? 0.4 : null) : q.zone === 'mane' ? 0.3 : q.zone === 'leg' && q.k === 'out' && Math.abs(q.z - 2) < 1 ? 0.2 : null; } },
  bands: { name: 'Bands', at: function (q) { return q.zone === 'body' && q.k !== 'belly' ? (mod(q.U - 1, 5) >= 3 ? 0.2 : null) : q.zone === 'neck' ? (mod(q.U, 4) >= 2 ? 0.2 : null) : q.zone === 'leg' ? (q.y > 1.5 && q.y < 3.5 ? 0.2 : null) : q.zone === 'head' && q.U > 1 && q.U < 2.5 ? 0.2 : q.zone === 'nose' && q.U > 8 && q.U < 9.5 ? 0.2 : null; } },
  emblem: { name: 'Emblem', at: function (q, D, r) {   // the sign itself is stamped on in spot(); this is the forehead and a fine edge
    if (q.zone === 'head') return q.k === 'top' && Math.abs(q.U - 3.5) + q.V < 1.6 ? 0.8 : null; return q.k !== 'belly' && q.e < 1 && !q.strap && q.zone !== 'nose' ? (q.e < 0.5 && D === 2 ? -0.5 : 0.5) : null; } },
  half: { name: 'Two-tone', at: function (q, D) { return q.k === 'belly' ? null : q.zone === 'body' ? (q.k !== 'up' && q.y > 4.6 + Math.sin(q.U * 0.7) * 0.9 ? 0.2 : null) : q.zone === 'leg' ? 0.2 : q.zone === 'neck' ? (q.V > 3.6 + Math.sin(q.U * 0.7) * 0.7 ? 0.2 : null) : (q.zone === 'head' || q.zone === 'nose') && q.k !== 'top' ? 0.2 : null; } },
  checks: { name: 'Checks', at: function (q) { return q.zone === 'body' && q.k !== 'belly' ? ((Math.floor(q.U / 2 + 20) + Math.floor(q.V / 2.5)) & 1 ? 0.2 : null) : q.zone === 'neck' ? ((Math.floor(q.U / 2) + Math.floor(q.V / 2.34)) & 1 ? 0.2 : null) : q.zone === 'head' && q.k === 'top' ? ((Math.floor(q.U / 1.5) + Math.floor(q.x / 1.5)) & 1 ? 0.2 : null) : q.zone === 'leg' ? ((Math.floor(q.y / 2) + Math.floor(q.V / 2)) & 1 ? 0.2 : null) : null; } },
  flames: { name: 'Flames', at: function (q, D, r) {
    function f(v, reach) { return reach + Math.abs(mod(v + r.ph, 3) - 1.5) * 2.6 + hash(P(v, D), 3, r.seed) * 1.6; }
    if (q.zone === 'body' && q.k !== 'belly') { var a = q.k === 'chest' ? 9 : f(q.V, 4); return q.U < a ? (q.U > a - 0.8 ? 1.5 : 0) : null; }
    if (q.zone === 'leg') { var b = f(q.V, -0.5); return q.e < b ? (q.e > b - 0.6 ? 1.4 : 0.2) : null; } if ((q.zone === 'head' || q.zone === 'nose') && q.k === 'top') { var c = 11 - f(q.x, 1.5); return q.U > c ? (q.U < c + 0.7 ? 1.4 : 0.1) : null; } return null; } }
};
/* The signs a haunch can carry. The first four are the wolf armor's own, drawn larger. The rest, and the star and the bolt, are icons of the Grug Digital brand kit, on a grid of 16. One flat color each. */
var ICONS = {
    ring: {e:1,p:[[8,0.5,15.5,8,8,15.5,0.5,8],[8,4.4,11.6,8,8,11.6,4.4,8]]},
    claw: {e:0,p:[[1,1,4.4,7.4,4.6,1.4,8,6.4,11.4,1.4,11.6,7.4,15,1,14.4,9.4,8,15.4,1.6,9.4]]},
    star: {e:0,p:[[7.5,1.2,7.7,0.9,8,0.9,8.3,0.9,8.5,1.2,9.9,4.7,10.1,4.9,10.3,5.1,14.7,5.8,15,5.9,15.2,6.2,15.1,6.5,14.9,6.7,11.6,8.9,11.4,9.1,11.4,9.4,12.2,13.7,12.2,14,12,14.2,11.7,14.3,11.4,14.2,8.3,11.7,8,11.6,7.7,11.7,4.6,14.2,4.3,14.3,4,14.2,3.8,14,3.8,13.7,4.6,9.4,4.6,9.1,4.4,8.9,1.1,6.7,0.9,6.5,0.9,6.2,1,5.9,1.3,5.8,5.7,5.1,6,4.9,6.1,4.7]]},
    lightning_bolt: {e:0,p:[[9,7,11.9,7,12.2,7.1,12.4,7.3,12.4,7.6,12.3,7.8,6,15,7,9,4.1,9,3.8,8.9,3.7,8.7,3.6,8.4,3.7,8.2,10,1]]},
    sun: {e:0,p:[[8,4,8.4,4,8.7,4.1,9,4.1,9.4,4.2,9.7,4.4,10,4.5,10.3,4.7,10.6,4.9,10.8,5.2,11.1,5.4,11.3,5.7,11.5,6,11.6,6.3,11.8,6.6,11.9,7,11.9,7.3,12,7.7,12,8,12,8.4,11.9,8.7,11.9,9,11.8,9.4,11.6,9.7,11.5,10,11.3,10.3,11.1,10.6,10.8,10.8,10.6,11.1,10.3,11.3,10,11.5,9.7,11.6,9.4,11.8,9,11.9,8.7,11.9,8.4,12,8,12,7.7,12,7.3,11.9,7,11.9,6.6,11.8,6.3,11.6,6,11.5,5.7,11.3,5.4,11.1,5.2,10.8,4.9,10.6,4.7,10.3,4.5,10,4.4,9.7,4.2,9.4,4.1,9,4.1,8.7,4,8.4,4,8,4,7.7,4.1,7.3,4.1,7,4.2,6.6,4.4,6.3,4.5,6,4.7,5.7,4.9,5.4,5.2,5.2,5.4,4.9,5.7,4.7,6,4.5,6.3,4.4,6.6,4.2,7,4.1,7.3,4.1,7.7,4,8,4],[10,3,13,3,13,6,15,8,13,10,13,13,10,13,8,15,6,13,3,13,3,10,1,8,3,6,3,3,6,3,8,1],[8,3,7.7,3,7.3,3.1,7,3.1,6.6,3.2,6.3,3.3,6,3.4,5.7,3.6,5.4,3.8,5.1,4,4.8,4.2,4.5,4.4,4.3,4.7,4.1,4.9,3.9,5.2,3.7,5.5,3.5,5.8,3.4,6.1,3.2,6.5,3.2,6.8,3.1,7.1,3,7.5,3,7.8,3,8.2,3,8.5,3.1,8.9,3.2,9.2,3.2,9.6,3.4,9.9,3.5,10.2,3.7,10.5,3.9,10.8,4.1,11.1,4.3,11.4,4.5,11.6,4.8,11.8,5.1,12.1,5.4,12.2,5.7,12.4,6,12.6,6.3,12.7,6.6,12.8,7,12.9,7.3,13,7.7,13,8,13,8.4,13,8.7,13,9,12.9,9.4,12.8,9.7,12.7,10,12.6,10.4,12.4,10.7,12.2,10.9,12.1,11.2,11.8,11.5,11.6,11.7,11.4,11.9,11.1,12.2,10.8,12.3,10.5,12.5,10.2,12.6,9.9,12.8,9.6,12.9,9.2,12.9,8.9,13,8.5,13,8.2,13,7.8,13,7.5,12.9,7.1,12.9,6.8,12.8,6.5,12.6,6.1,12.5,5.8,12.3,5.5,12.2,5.2,11.9,4.9,11.7,4.7,11.5,4.4,11.2,4.2,10.9,4,10.7,3.8,10.4,3.6,10,3.4,9.7,3.3,9.4,3.2,9,3.1,8.7,3.1,8.4,3,8,3]]},
    moon: {e:0,p:[[9.6,1.2,9.9,1.3,10.2,1.4,10.6,1.5,10.9,1.6,11.2,1.8,11.5,1.9,11.8,2.1,12.1,2.3,12.4,2.5,12.6,2.8,12.9,3,13.1,3.2,13.4,3.5,13.6,3.8,13.8,4,14,4.3,14.1,4.6,14.3,4.9,14.4,5.3,14.6,5.6,14.7,5.9,14.8,6.2,14.9,6.6,14.9,6.9,15,7.3,15,7.6,15,8,15,8.3,15,8.6,14.9,9,14.9,9.3,14.8,9.7,14.7,10,14.6,10.3,14.5,10.7,14.3,11,14.2,11.3,14,11.6,13.8,11.9,13.6,12.2,13.4,12.4,13.2,12.7,13,13,12.7,13.2,12.4,13.4,12.2,13.6,11.9,13.8,11.6,14,11.3,14.2,11,14.3,10.7,14.5,10.3,14.6,10,14.7,9.7,14.8,9.3,14.9,9,14.9,8.7,15,8.3,15,8,15,7.6,15,7.3,15,6.9,14.9,6.6,14.9,6.2,14.8,5.9,14.7,5.6,14.6,5.3,14.4,4.9,14.3,4.6,14.1,4.3,14,4,13.8,3.8,13.6,3.5,13.4,3.2,13.1,3,12.9,2.8,12.6,2.5,12.4,2.3,12.1,2.1,11.8,1.9,11.5,1.8,11.2,1.6,10.9,1.5,10.6,1.4,10.2,1.3,9.9,1.2,9.6,1.4,9.9,1.6,10.1,1.9,10.4,2.1,10.6,2.4,10.8,2.7,11,3,11.2,3.3,11.4,3.6,11.5,3.9,11.6,4.3,11.8,4.6,11.8,5,11.9,5.3,12,5.7,12,6,12,6.4,12,6.7,12,7,11.9,7.4,11.9,7.7,11.8,8.1,11.7,8.4,11.5,8.7,11.4,9,11.2,9.3,11,9.6,10.8,9.9,10.6,10.1,10.4,10.4,10.1,10.6,9.9,10.8,9.6,11,9.3,11.2,9,11.4,8.7,11.5,8.4,11.7,8.1,11.8,7.7,11.9,7.4,11.9,7,12,6.7,12,6.4,12,6,12,5.7,12,5.3,11.9,5,11.8,4.6,11.8,4.3,11.6,3.9,11.5,3.6,11.4,3.3,11.2,3,11,2.7,10.8,2.4,10.6,2.1,10.4,1.9,10.1,1.6,9.9,1.4,9.6,1.2]]},
    snowflake: {e:0,p:[[8,1,8.3,1.1,8.6,1.2,8.8,1.4,9,1.7,9,2,9,3,9.5,3,9.8,3.1,10,3.4,10,3.7,9.8,3.9,9.5,4,9,4,9,6.2,10.9,5.1,10.7,4.7,10.7,4.4,10.8,4.1,11,4,11.4,4,11.6,4.2,11.8,4.6,12.5,4.1,12.8,4,13.2,4,13.5,4.1,13.7,4.4,13.9,4.7,14,5,13.9,5.3,13.8,5.6,13.5,5.9,12.8,6.3,13.1,6.8,13.2,7.1,13,7.4,12.8,7.5,12.4,7.5,12.2,7.3,11.9,6.8,9.9,8,11.9,9.2,12.2,8.7,12.4,8.5,12.8,8.5,13,8.6,13.1,8.9,13.1,9.2,12.8,9.7,13.5,10.1,13.8,10.4,13.9,10.7,14,11,13.9,11.4,13.7,11.7,13.5,11.9,13.2,12,12.8,12,12.5,11.9,11.8,11.4,11.6,11.8,11.4,12,11,12,10.8,11.9,10.7,11.6,10.7,11.3,10.9,10.9,9,9.8,9,12,9.5,12,9.8,12.1,10,12.4,10,12.7,9.8,12.9,9.5,13,9,13,9,14,8.9,14.3,8.8,14.6,8.5,14.9,8.2,15,7.8,15,7.5,14.9,7.2,14.6,7.1,14.3,7,14,7,13,6.5,13,6.2,12.9,6,12.7,6,12.4,6.2,12.1,6.5,12,7,12,7,9.8,5.1,10.9,5.3,11.3,5.4,11.6,5.2,11.9,5,12,4.7,12,4.4,11.8,4.2,11.4,3.5,11.9,3.2,12,2.9,12,2.5,11.9,2.3,11.7,2.1,11.4,2,11,2.1,10.7,2.2,10.4,2.5,10.1,3.2,9.7,2.9,9.2,2.9,8.9,3,8.6,3.3,8.5,3.6,8.5,3.8,8.7,4.1,9.2,6.1,8,4.1,6.8,3.8,7.3,3.6,7.5,3.3,7.5,3,7.4,2.9,7.1,2.9,6.8,3.2,6.3,2.5,5.9,2.2,5.6,2.1,5.3,2,5,2.1,4.7,2.3,4.4,2.5,4.1,2.9,4,3.2,4,3.5,4.1,4.2,4.6,4.4,4.2,4.7,4,5,4,5.2,4.1,5.4,4.4,5.3,4.7,5.1,5.1,7,6.2,7,4,6.5,4,6.2,3.9,6,3.7,6,3.4,6.2,3.1,6.5,3,7,3,7,2,7.1,1.7,7.2,1.4,7.4,1.2,7.7,1.1,8,1]]},
    leaf: {e:0,p:[[2.8,1,3.1,1,3.4,1.1,3.8,1.1,4.1,1.1,4.4,1.2,4.8,1.2,5.1,1.3,5.4,1.3,5.7,1.4,6,1.5,6.4,1.6,6.7,1.7,7,1.8,7.3,1.9,7.6,2,8,2.1,8.3,2.2,8.6,2.4,8.9,2.5,9.2,2.6,9.5,2.8,9.8,3,10.1,3.1,10.4,3.3,10.7,3.5,11,3.7,11.3,3.9,11.6,4.1,11.9,4.3,12.1,4.6,12.4,4.8,12.7,5,12.9,5.3,13.1,5.5,13.3,5.8,13.4,6.1,13.6,6.4,13.7,6.7,13.8,7,13.9,7.3,13.9,7.6,14,8,14,8.3,14,8.6,14,9,14,9.3,13.9,9.6,13.8,10,13.7,10.3,13.6,10.6,13.5,10.9,13.3,11.3,13.1,11.5,12.9,11.8,13.9,13.5,14,13.8,14,14.2,13.9,14.5,13.6,14.8,13.3,14.9,13,15,12.6,14.9,12.3,14.8,12.1,14.5,11.4,13.2,11.1,13.4,10.9,13.5,10.6,13.6,10.3,13.8,9.9,13.8,9.6,13.9,9.3,14,9,14,8.6,14,8.4,14,8,14,7.7,14,7.4,13.9,7.1,13.9,6.8,13.8,6.5,13.7,6.2,13.6,5.9,13.4,5.6,13.3,5.4,13.1,5.1,12.9,4.9,12.7,4.7,12.5,4.5,12.3,4.3,12.1,4.1,11.8,3.9,11.6,3.8,11.3,3.6,11.1,3.5,10.8,3.4,10.5,3.3,10.2,3.2,9.9,3.2,9.6,3.1,9.2,3.1,8.9,3.1,8.6,3.2,8.3,3.2,7.9,3.2,7.6,3.2,7.3,3.2,6.9,3.2,6.6,3.2,6.3,3.2,6,3.1,5.6,3.1,5.3,3.1,5,3.1,4.7,3,4.3,3,4,2.9,3.7,2.8,3.4,2.7,3,2.7,2.7,2.6,2.4,2.4,2.1,2.3,1.7,2.3,1.5,2.4,1.2,2.5,1.1,2.8,1],[4.7,2.5,4.4,2.5,4.1,2.7,4,3,4.1,3.3,4.3,3.5,4.6,3.6,4.9,3.7,5.2,3.9,5.4,4.1,5.7,4.3,6,4.5,6.3,4.7,6.5,4.9,6.8,5.1,7,5.4,7.3,5.6,7.5,5.9,7.8,6.1,8,6.4,8.2,6.7,8.5,7,8.7,7.2,8.9,7.6,9.1,7.9,9.3,8.2,9.5,8.5,9.7,8.9,9.9,9.2,10.1,9.5,10.3,9.8,10.4,10.1,10.5,10.4,10.7,10.7,10.8,10.9,10.9,11.2,11,11.4,11,11.6,11.2,11.9,11.5,12,11.8,11.9,12,11.7,12,11.4,11.9,11.1,11.8,10.9,11.7,10.6,11.6,10.3,11.5,10.1,11.4,9.8,11.2,9.5,11.1,9.2,10.9,8.9,10.7,8.5,10.5,8.2,10.3,7.9,10.1,7.6,9.9,7.3,9.7,7,9.5,6.6,9.3,6.4,9.1,6.1,8.8,5.9,8.6,5.6,8.4,5.3,8.2,5.1,7.9,4.8,7.7,4.6,7.4,4.4,7.2,4.2,6.9,3.9,6.7,3.7,6.4,3.5,6.1,3.3,5.8,3.2,5.6,3,5.3,2.8,5,2.7,4.7,2.5]]},
    feather: {e:0,p:[[11.5,1,11.8,1,12.2,1.1,12.5,1.2,12.8,1.3,13.1,1.4,13.4,1.6,13.7,1.8,14,2,14.2,2.3,14.4,2.6,14.6,2.9,14.7,3.2,14.8,3.5,14.9,3.8,15,4.2,15,4.5,15,4.9,14.9,5.2,14.9,5.5,14.7,5.9,14.6,6.2,14.4,6.5,14.2,6.7,14,7,11,7,12.5,8.5,11,10,8,10,9.5,11.5,8.9,12.1,8.6,12.4,8.4,12.5,8.1,12.7,7.8,12.8,7.4,12.9,7.1,13,6.8,13,4,13,2.2,14.8,1.9,14.9,1.6,15,1.4,14.9,1.1,14.7,1,14.4,1.1,14.1,1.2,13.8,3,12,3,12,10.6,4.4,10.8,4.1,10.7,3.8,10.5,3.6,10.2,3.5,9.9,3.7,3,10.6,3,9.2,3,8.9,3.1,8.6,3.2,8.3,3.3,7.9,3.5,7.7,3.7,7.4,3.9,7.1,9,2,9.2,1.8,9.5,1.6,9.8,1.4,10.1,1.3,10.4,1.2,10.8,1.1,11.1,1,11.5,1]]},
    paw_print: {e:0,p:[[9.4,11.7,9.7,11.5,10,11.4,10.3,11.4,10.7,11.4,11,11.4,11.3,11.5,11.6,11.7,12.3,12.1,12.5,12.4,12.8,12.6,12.9,12.9,13,13.2,13,13.6,12.9,13.9,12.8,14.2,12.6,14.5,12.4,14.7,12.1,14.9,11.8,15,11.5,15,9.6,15,9.2,15,8.9,14.9,8.6,14.7,8.4,14.5,8.2,14.2,8.1,13.9,8,13.6,8,13.2,8.1,12.9,8.3,12.6,8.5,12.4,8.7,12.1],[7.5,9,7.8,9,8.2,9.2,8.4,9.3,8.7,9.6,8.9,9.9,9,10.2,9,10.5,9,10.8,8.9,11.2,8.7,11.4,8.4,11.7,8.2,11.9,7.8,12,7.5,12,7.2,12,6.9,11.9,6.6,11.7,6.3,11.4,6.2,11.2,6,10.8,6,10.5,6,10.2,6.2,9.9,6.3,9.6,6.6,9.3,6.9,9.2,7.2,9,7.5,9],[13.5,9,13.8,9,14.2,9.2,14.4,9.3,14.7,9.6,14.9,9.9,15,10.2,15,10.5,15,10.8,14.9,11.2,14.7,11.4,14.4,11.7,14.2,11.9,13.8,12,13.5,12,13.2,12,12.9,11.9,12.6,11.7,12.3,11.4,12.2,11.2,12,10.8,12,10.5,12,10.2,12.2,9.9,12.3,9.6,12.6,9.3,12.9,9.2,13.2,9,13.5,9],[10.5,7,10.8,7,11.2,7.2,11.4,7.3,11.7,7.6,11.9,7.9,12,8.2,12,8.5,12,8.8,11.9,9.2,11.7,9.4,11.4,9.7,11.2,9.9,10.8,10,10.5,10,10.2,10,9.9,9.9,9.6,9.7,9.3,9.4,9.2,9.2,9,8.8,9,8.5,9,8.2,9.2,7.9,9.3,7.6,9.6,7.3,9.9,7.2,10.2,7,10.5,7],[4.4,4.7,4.7,4.5,5,4.4,5.3,4.4,5.7,4.4,6,4.4,6.3,4.5,6.6,4.7,7.3,5.1,7.5,5.4,7.8,5.6,7.9,5.9,8,6.2,8,6.6,7.9,6.9,7.8,7.2,7.6,7.5,7.4,7.7,7.1,7.9,6.8,8,6.5,8,4.6,8,4.2,8,3.9,7.9,3.6,7.7,3.4,7.5,3.2,7.2,3.1,6.9,3,6.6,3,6.2,3.1,5.9,3.3,5.6,3.5,5.4,3.7,5.1],[2.5,2,2.8,2,3.2,2.2,3.4,2.3,3.7,2.6,3.9,2.9,4,3.2,4,3.5,4,3.8,3.9,4.2,3.7,4.4,3.4,4.7,3.2,4.9,2.8,5,2.5,5,2.2,5,1.9,4.9,1.6,4.7,1.3,4.4,1.2,4.2,1,3.8,1,3.5,1,3.2,1.2,2.9,1.3,2.6,1.6,2.3,1.9,2.2,2.2,2,2.5,2],[8.5,2,8.8,2,9.2,2.2,9.4,2.3,9.7,2.6,9.9,2.9,10,3.2,10,3.5,10,3.8,9.9,4.2,9.7,4.4,9.4,4.7,9.2,4.9,8.8,5,8.5,5,8.2,5,7.9,4.9,7.6,4.7,7.3,4.4,7.2,4.2,7,3.8,7,3.5,7,3.2,7.2,2.9,7.3,2.6,7.6,2.3,7.9,2.2,8.2,2,8.5,2],[5.5,0,5.8,0,6.2,0.2,6.4,0.3,6.7,0.6,6.9,0.9,7,1.2,7,1.5,7,1.8,6.9,2.2,6.7,2.4,6.4,2.7,6.2,2.9,5.8,3,5.5,3,5.2,3,4.9,2.9,4.6,2.7,4.3,2.4,4.2,2.2,4,1.8,4,1.5,4,1.2,4.2,0.9,4.3,0.6,4.6,0.3,4.9,0.2,5.2,0,5.5,0]]},
    shield: {e:0,p:[[8,15,7.9,15,7.7,14.9,7.6,14.9,7.4,14.9,7.3,14.8,7.1,14.7,6.9,14.7,6.8,14.6,6.6,14.5,6.4,14.4,6.3,14.3,6.1,14.1,5.9,14,5.7,13.9,5.6,13.7,5.4,13.5,5.2,13.4,5,13.2,4.9,13,4.7,12.8,4.5,12.5,4.3,12.3,4.2,12.1,4,11.8,3.8,11.5,3.7,11.2,3.5,10.9,3.4,10.6,3.3,10.3,3.1,10,3,9.6,2.9,9.2,2.7,8.8,2.6,8.4,2.5,8,2.4,7.6,2.4,7.2,2.3,6.7,2.2,6.2,2.1,5.7,2.1,5.2,2.1,4.7,2,4.1,2,3.6,2,3,8,1],[15,3,15,3.6,15,4.1,15,4.7,14.9,5.2,14.9,5.7,14.8,6.2,14.7,6.7,14.7,7.2,14.6,7.6,14.5,8,14.4,8.4,14.3,8.8,14.1,9.2,14,9.6,13.9,10,13.8,10.3,13.6,10.6,13.5,10.9,13.3,11.2,13.2,11.5,13,11.8,12.8,12.1,12.7,12.3,12.5,12.5,12.3,12.8,12.2,13,12,13.2,11.8,13.4,11.6,13.5,11.4,13.7,11.3,13.9,11.1,14,10.9,14.1,10.7,14.3,10.6,14.4,10.4,14.5,10.2,14.6,10.1,14.7,9.9,14.7,9.7,14.8,9.6,14.9,9.4,14.9,9.3,14.9,9.1,15,9,15,9,1]]},
    swords: {e:0,p:[[7.5,13.5,6.5,14.5,4.5,12.5,2.2,14.8,1.9,14.9,1.6,15,1.4,14.9,1.1,14.7,1,14.4,1.1,14.1,1.2,13.8,3.5,11.5,1.5,9.5,2.5,8.5],[14.5,9.5,12.5,11.5,14.8,13.8,14.9,14.1,15,14.4,14.9,14.7,14.7,14.9,14.4,15,14.1,14.9,13.8,14.8,11.5,12.5,9.5,14.5,8.5,13.5,13.5,8.5],[15,4,6.7,11.3,6.1,10.7,12.9,3.9,13,3.6,13,3.3,12.7,3.1,12.4,3,12.2,3.2,5.4,9.9,4.7,9.3,12,1,15,1],[9.9,10.7,9.3,11.3,8.8,10.9,9.5,10.2],[11.3,9.3,10.7,9.9,10.3,9.6,11,8.9],[7.3,4.8,6.5,5.7,3.9,3.2,3.6,3,3.3,3.1,3.1,3.3,3,3.6,3.2,3.9,5.8,6.5,4.9,7.5,1,4,1,1,4,1]]},
    chess_queen: {e:0,p:[[10.5,1,10.9,1,11.2,1.2,11.5,1.4,11.7,1.6,11.9,1.9,12,2.3,12,2.6,11.9,2.9,11.8,3.3,11.6,3.5,11.3,3.8,11,3.9,11,8,13.4,5.6,13.2,5.3,13.1,5,13,4.7,13,4.3,13.1,4,13.2,3.7,13.5,3.4,13.7,3.2,14.1,3.1,14.4,3,14.7,3,15.1,3.1,15.4,3.3,15.6,3.5,15.8,3.8,15.9,4.1,16,4.4,16,4.8,15.9,5.1,15.7,5.4,15.5,5.6,15.2,5.8,14.9,6,14.5,6,12,11.5,12,12.5,13,13.5,13,15,3,15,3,13.5,4,12.5,4,11.5,1.5,6,1.1,6,0.8,5.8,0.5,5.7,0.3,5.4,0.1,5.1,0,4.8,0,4.5,0,4.2,0.1,3.8,0.3,3.6,0.6,3.3,0.9,3.1,1.2,3,1.5,3,1.8,3,2.1,3.1,2.4,3.3,2.6,3.5,2.8,3.8,2.9,4.1,3,4.4,3,4.7,2.9,5,2.8,5.3,2.6,5.6,5,8,5,3.9,4.7,3.8,4.5,3.6,4.3,3.3,4.1,3,4,2.7,4,2.4,4.1,2.1,4.2,1.8,4.4,1.5,4.6,1.3,4.9,1.1,5.2,1,5.5,1,5.8,1,6.1,1.1,6.4,1.3,6.6,1.5,6.8,1.8,6.9,2.1,7,2.4,7,2.7,6.9,3,6.8,3.3,6.6,3.6,6.3,3.8,8,8,9.7,3.8,9.4,3.6,9.2,3.3,9.1,3,9,2.7,9,2.4,9.1,2.1,9.2,1.8,9.4,1.5,9.6,1.3,9.9,1.1,10.2,1,10.5,1]]},
    diamond_shape: {e:0,p:[[6.6,1.4,6.9,1.2,7.2,1,7.5,0.9,7.8,0.8,8.2,0.8,8.5,0.9,8.9,1,9.2,1.2,9.4,1.4,14.6,6.6,14.8,6.9,15,7.2,15.1,7.5,15.2,7.8,15.2,8.2,15.1,8.5,15,8.9,14.8,9.2,14.6,9.4,9.4,14.6,9.2,14.8,8.9,15,8.5,15.1,8.2,15.2,7.8,15.2,7.5,15.1,7.2,15,6.9,14.8,6.6,14.6,1.4,9.4,1.2,9.2,1,8.9,0.9,8.5,0.8,8.2,0.8,7.8,0.9,7.5,1,7.2,1.2,6.9,1.4,6.6]]},
    tree_evergreen: {e:0,p:[[7.6,1.4,7.9,1.3,8.1,1.3,8.4,1.4,13.3,7.2,13.4,7.4,13.4,7.7,13.2,7.9,12.9,8,10.6,8,13.3,11.2,13.4,11.4,13.4,11.7,13.2,11.9,12.9,12,9,12,9,15,7,15,7,12,3.1,12,2.8,11.9,2.6,11.7,2.6,11.4,2.7,11.2,5.4,8,3.1,8,2.8,7.9,2.6,7.7,2.6,7.4,2.7,7.2]]},
    heart: {e:0,p:[[11.6,2,12,2,12.3,2.1,12.6,2.2,12.9,2.3,13.2,2.4,13.5,2.6,13.8,2.8,14,3,14.2,3.2,14.4,3.5,14.6,3.8,14.7,4.1,14.9,4.4,14.9,4.7,15,5.1,15,5.4,15,5.6,15,6,14.9,6.3,14.9,6.6,14.8,6.9,14.6,7.2,14.5,7.5,14.3,7.8,14.1,8,8,15,1.9,8,1.7,7.8,1.5,7.5,1.4,7.2,1.2,6.9,1.1,6.6,1.1,6.3,1,6,1,5.6,1,5.4,1,5,1.1,4.7,1.2,4.4,1.3,4,1.4,3.7,1.6,3.4,1.8,3.2,2.1,2.9,2.3,2.7,2.6,2.5,2.9,2.3,3.3,2.2,3.6,2.1,3.9,2,4.3,2,4.6,2,5,2.1,5.3,2.1,5.6,2.2,6,2.4,6.3,2.6,6.5,2.8,6.8,3,7,3.3,8,4.5,9,3.3,9.2,3,9.5,2.8,9.7,2.6,10,2.4,10.3,2.3,10.6,2.2,11,2.1,11.3,2,11.6,2]]},
    hexagon: {e:0,p:[[7,1.6,7.3,1.5,7.6,1.4,7.9,1.3,8.2,1.3,8.5,1.4,8.7,1.5,9,1.6,13,3.9,13.3,4.1,13.5,4.4,13.7,4.7,13.9,5,14,5.3,14,5.7,14,10.4,14,10.7,13.9,11,13.7,11.4,13.5,11.6,13.3,11.9,13,12.1,9,14.4,8.7,14.5,8.5,14.6,8.2,14.7,7.9,14.7,7.6,14.6,7.3,14.5,7,14.4,3,12.1,2.7,11.9,2.5,11.6,2.3,11.4,2.1,11,2,10.7,2,10.4,2,5.7,2,5.3,2.1,5,2.3,4.7,2.5,4.4,2.7,4.1,3,3.9]]},
    anchor: {e:0,p:[[8,1,8.4,1,8.7,1.1,9,1.3,9.3,1.5,9.5,1.7,9.7,2,9.9,2.3,10,2.7,10,3,10,3.4,9.9,3.7,9.7,4,9.5,4.3,9.3,4.5,9,4.7,9,5,11,5,11.3,5.1,11.6,5.2,11.9,5.5,12,5.8,12,6.2,11.9,6.5,11.6,6.8,11.3,6.9,11,7,9,7,9,12.9,9.3,12.8,9.6,12.7,9.9,12.6,10.2,12.5,10.5,12.3,10.8,12.2,11.1,12,11.3,11.8,11.5,11.5,11.8,11.3,12,11,12.2,10.8,12.3,10.5,12.4,10.5,12.4,10.4,11,9,15,9,15,13,13.9,11.9,13.7,12.1,13.4,12.4,13.2,12.7,13,12.9,12.7,13.2,12.5,13.4,12.2,13.6,11.9,13.8,11.6,14,11.3,14.2,11,14.3,10.7,14.5,10.4,14.6,10.1,14.7,9.7,14.8,9.4,14.9,9,14.9,8.7,15,8.4,15,8,15,7.7,15,7.3,15,7,14.9,6.6,14.9,6.3,14.8,6,14.7,5.6,14.6,5.3,14.5,5,14.3,4.7,14.2,4.4,14,4.1,13.8,3.8,13.6,3.5,13.4,3.3,13.2,3,12.9,2.8,12.7,2.6,12.4,2.4,12.1,2.2,11.9,1,13,1,9,5,9,3.6,10.4,3.6,10.5,3.7,10.5,3.8,10.8,4,11,4.2,11.3,4.5,11.5,4.7,11.8,5,12,5.2,12.2,5.5,12.3,5.8,12.5,6.1,12.6,6.4,12.7,6.7,12.8,7,12.9,7,7,5,7,4.7,6.9,4.4,6.8,4.1,6.5,4,6.2,4,5.8,4.1,5.5,4.4,5.2,4.7,5.1,5,5,7,5,7,4.7,6.7,4.5,6.5,4.3,6.3,4,6.1,3.7,6,3.4,6,3,6,2.7,6.1,2.3,6.3,2,6.5,1.7,6.7,1.5,7,1.3,7.3,1.1,7.7,1,8,1],[8,2,7.7,2.1,7.4,2.2,7.1,2.5,7,2.8,7,3.2,7.1,3.5,7.4,3.8,7.7,3.9,8,4,8.3,3.9,8.6,3.8,8.9,3.5,9,3.2,9,2.8,8.9,2.5,8.6,2.2,8.3,2.1,8,2]]},
    bird: {e:0,p:[[10.7,1,11.1,1,11.4,1.1,11.7,1.2,12,1.3,12.3,1.4,12.6,1.6,12.9,1.8,13.1,2,13.3,2.3,13.5,2.5,13.7,2.8,13.8,3.1,13.9,3.5,14,3.8,16,5,14,6.2,14,7,14,7.3,14,7.7,13.9,8,13.9,8.3,13.8,8.7,13.7,9,13.5,9.3,13.4,9.6,13.3,9.9,13.1,10.2,12.9,10.5,12.7,10.7,12.5,11,12.2,11.2,12,11.5,11.7,11.7,11.5,11.9,11.2,12.1,10.9,12.3,10.6,12.4,10.3,12.5,10,12.7,9.7,12.8,9.3,12.9,9,12.9,9,14.5,8.9,14.8,8.7,15,8.4,15,8.1,14.8,8,14.5,8,13,6,13,6,14.5,5.9,14.8,5.7,15,5.4,15,5.1,14.8,5,14.5,5,13,2.9,13,2.6,13,2.3,12.8,2.1,12.6,1.9,12.3,1.9,12,1.9,11.7,2,11.5,3.6,9.2,3.3,9,3,8.8,2.7,8.5,2.5,8.3,2.3,8,2.1,7.8,1.9,7.5,1.7,7.2,1.5,6.9,1.4,6.6,1.3,6.2,1.2,5.9,1.1,5.6,1,5.2,1,4.9,1,4.5,1.1,4.3,1.3,4.1,1.6,4,7,4,8,2.5,8.2,2.2,8.4,2,8.7,1.7,8.9,1.6,9.2,1.4,9.5,1.3,9.8,1.1,10.1,1.1,10.4,1,10.7,1],[11,3,10.7,3.1,10.4,3.2,10.1,3.5,10,3.8,10,4.2,10.1,4.5,10.4,4.8,10.7,4.9,11,5,11.3,4.9,11.6,4.8,11.9,4.5,12,4.2,12,3.8,11.9,3.5,11.6,3.2,11.3,3.1,11,3]]},
    droplet: {e:0,p:[[7.3,1.3,7.5,1.1,7.8,1,8.2,1,8.5,1.1,8.7,1.3,8.9,1.5,9,1.7,9.2,1.9,9.4,2.2,9.5,2.4,9.7,2.6,9.9,2.9,10.1,3.2,10.3,3.5,10.5,3.8,10.7,4.1,10.9,4.4,11.1,4.7,11.3,5,11.5,5.3,11.7,5.7,11.8,6,12,6.3,12.1,6.7,12.3,7,12.4,7.3,12.6,7.7,12.7,8,12.8,8.4,12.9,8.7,12.9,9,13,9.4,13,9.7,13,10,13,10.4,13,10.7,12.9,11,12.8,11.4,12.7,11.7,12.6,12,12.4,12.4,12.2,12.7,12.1,12.9,11.8,13.2,11.6,13.5,11.4,13.7,11.1,13.9,10.8,14.2,10.5,14.3,10.2,14.5,9.9,14.6,9.6,14.8,9.2,14.9,8.9,14.9,8.5,15,8.2,15,7.8,15,7.5,15,7.1,14.9,6.8,14.9,6.5,14.8,6.1,14.6,5.8,14.5,5.5,14.3,5.2,14.2,4.9,13.9,4.7,13.7,4.4,13.5,4.2,13.2,4,12.9,3.8,12.7,3.6,12.4,3.4,12,3.3,11.7,3.2,11.4,3.1,11,3.1,10.7,3,10.4,3,10,3,9.7,3,9.4,3.1,9,3.2,8.7,3.2,8.4,3.3,8,3.5,7.7,3.6,7.3,3.7,7,3.9,6.7,4,6.3,4.2,6,4.4,5.7,4.5,5.3,4.7,5,4.9,4.7,5.1,4.4,5.3,4.1,5.5,3.8,5.7,3.5,5.9,3.2,6.1,2.9,6.3,2.6,6.5,2.4,6.6,2.2,6.8,1.9,7,1.7,7.1,1.5,7.3,1.3]]}
};
var EMBLEMS = ['ring', 'star', 'claw', 'lightning_bolt'].concat(Object.keys(ICONS).filter(function (k) { return ['ring', 'star', 'claw', 'lightning_bolt'].indexOf(k) < 0; }));
function inside(I, x, y) { var w = 0, n = 0; I.p.forEach(function (L) { for (var i = 0, j = L.length - 2; i < L.length; j = i, i += 2) { var a = L[j + 1], b = L[i + 1]; if ((b > y) !== (a > y) && x < (L[j] - L[i]) * (y - b) / (a - b) + L[i]) { n++; w += b > a ? 1 : -1; } } }); return I.e ? n & 1 : w !== 0; }
/* The same signs by hand for x8, 7 and 5 pixels across: shrunk icons turn to mush there. */
var SMALL = {
  ring: ['...x... ..xxx.. .xx.xx. xx...xx .xx.xx. ..xxx.. ...x...', '..x.. .x.x. x...x .x.x. ..x..'],
  star: ['...x... ...x... xxxxxxx .xxxxx. ..xxx.. .xx.xx. .x...x.', '..x.. xxxxx .xxx. .x.x. x...x'],
  claw: ['x..x..x x..x..x xx.x.xx xxxxxxx .xxxxx. ..xxx.. ...x...', 'x.x.x x.x.x xxxxx .xxx. ..x..'],
  lightning_bolt: ['....xx. ...xx.. ..xx... .xxxxx. ...xx.. ..xx... .xx....', '...x. ..x.. .xxx. ..x.. .x...'],
  sun: ['x..x..x ..xxx.. .xxxxx. xxxxxxx .xxxxx. ..xxx.. x..x..x', 'x.x.x .xxx. xxxxx .xxx. x.x.x'],
  moon: ['..xxx.. ...xxx. ....xxx ....xxx ....xxx ...xxx. ..xxx..', '.xx.. ..xx. ..xx. ..xx. .xx..'],
  snowflake: ['...x... .x.x.x. ..xxx.. xxx.xxx ..xxx.. .x.x.x. ...x...', 'x.x.x .x.x. x.x.x .x.x. x.x.x'],
  leaf: ['....xxx ..xxxxx .xxxx.x .xxx.xx .xx.xx. .x.xx.. x......', '..xxx .xx.x .x.xx .xxx. x....'],
  feather: ['.....xx ...xxxx ..xxx.x .xxx.xx .xx.xx. .x.xx.. x......', '...xx ..xx. .xxx. .xx.. x....'],
  paw_print: ['.x...x. .x.x.x. x..x..x x.xxx.x .xxxxx. .xxxxx. ..x.x..', '.x.x. x.x.x ..x.. .xxx. .xxx.'],
  shield: ['xxx.xxx xxx.xxx xxx.xxx xxx.xxx .xx.xx. .xx.xx. ..x.x..', 'xx.xx xx.xx xx.xx xx.xx .x.x.'],
  swords: ['x.....x xx...xx .xx.xx. ..xxx.. ...x... .xx.xx. xx...xx', 'x...x .x.x. ..x.. xx.xx xx.xx'],
  chess_queen: ['x..x..x x..x..x xx.x.xx xxxxxxx xxxxxxx ....... xxxxxxx', 'x.x.x x.x.x xxxxx ..... xxxxx'],
  diamond_shape: ['...x... ..xxx.. .xxxxx. xxxxxxx .xxxxx. ..xxx.. ...x...', '..x.. .xxx. xxxxx .xxx. ..x..'],
  tree_evergreen: ['...x... ..xxx.. .xxxxx. ..xxx.. .xxxxx. xxxxxxx ...x...', '..x.. .xxx. ..x.. .xxx. xxxxx'],
  heart: ['.xx.xx. xxxxxxx xxxxxxx xxxxxxx .xxxxx. ..xxx.. ...x...', '.x.x. xxxxx xxxxx .xxx. ..x..'],
  hexagon: ['..xxx.. xxxxxxx xxxxxxx xxxxxxx xxxxxxx xxxxxxx ..xxx..', '.xxx. xxxxx xxxxx xxxxx .xxx.'],
  anchor: ['..xxx.. ..x.x.. ...x... .xxxxx. x..x..x xx.x.xx .xxxxx.', '.xxx. ..x.. x.x.x x.x.x .xxx.'],
  bird: ['....xx. ....xxx x...xx. xxxxxx. .xxxxx. ..xxx.. ...x...', '...xx x..x. xxxx. .xxx. ..x..'],
  droplet: ['...x... ...x... ..xxx.. .xxxxx. .xxxxx. .xxxxx. ..xxx..', '..x.. ..x.. .xxx. .xxx. .xxx.']
};
function mark(id, n) {
  if (n === 7 || n === 5) return Uint8Array.from(SMALL[id][n === 7 ? 0 : 1].replace(/ /g, ''), function (z) { return z === 'x' ? 1 : 0; });
  var m = new Uint8Array(n * n), I = ICONS[id], lo = [16, 16], hi = [0, 0], u, v, a, c; I.p.forEach(function (L) { L.forEach(function (z, i) { lo[i & 1] = Math.min(lo[i & 1], z); hi[i & 1] = Math.max(hi[i & 1], z); }); });
  var long = Math.max(hi[0] - lo[0], hi[1] - lo[1]), q = long / n, X = (lo[0] + hi[0] - long) / 2, Y = (lo[1] + hi[1] - long) / 2;   // as large as the room allows
  for (v = 0; v < n; v++) for (u = 0; u < n; u++) { for (c = 0, a = 0; a < 16; a++) if (inside(I, X + (u + ((a & 3) + 0.5) / 4) * q, Y + (v + ((a >> 2) + 0.5) / 4) * q)) c++; m[v * n + u] = c >= 8 ? 1 : 0; }
  return m;
}

/* ===== 2b. Eighteen more, made for horses =====
   ic: the small picture. hem: its last row, cut: what is left out, px: material and tone of a spot. keep: letters a pattern leaves alone. */
function cell(x, y, s, seed) {   // broken into stones: how far to the nearest crack, and which stone this is
  var X = Math.floor(x / s), Y = Math.floor(y / s), a = 99, b = 99, id = 0, i, j; for (j = -1; j < 2; j++) for (i = -1; i < 2; i++) { var px = (X + i + 0.15 + 0.7 * hash(X + i, Y + j, seed)) * s, py = (Y + j + 0.15 + 0.7 * hash(X + i, Y + j, seed + 9)) * s, d = Math.hypot(x - px, y - py); if (d < a) { b = a; a = d; id = hash(X + i, Y + j, seed + 5); } else if (d < b) b = d; }
  return [b - a, id];
}
function flat(q) { return q.zone === 'neck' ? { u: q.V + 31, v: 12 - q.U } : q.zone === 'leg' ? { u: q.V + 50, v: q.y } : q.zone === 'body' ? { u: q.U + 10, v: q.V } : { u: q.x + 70, v: q.U }; }   // a spot as if its part lay flat, v pointing down
function isFace(q) { return q.zone === 'head' || q.zone === 'nose'; }
function zig(u, w, deep) { return deep * (1 - Math.abs(mod(u, w) - w / 2) * 2 / w); }   // points that hang down, w wide
function round(q, u, y, r) { return q.k === 'side' ? Math.hypot(q.U - u, q.y - y) - r : 9; }
Object.assign(CREST, {
  shards: function (c, D) { var n = Math.floor(c.y / 2.5), t = c.y - n * 2.5, tall = 1.2 + hash(n, 3, 8) * 1.2; if (c.y > 13.5) return null; if (c.k === 'back') return t < 1.6 && tall > 1.6 ? ['w', t < 0.6 ? 1 : -0.4] : null; return c.k === 'side' && c.z < tall * (1 - t / 2.5) + 0.3 ? ['a', c.z > tall * (1 - t / 2.5) - 0.4 ? 1.8 : -0.6] : c.k === 'top' ? ['w', 0] : null; },
  leaves: function (c, D) { var n = Math.floor(c.y / 2), t = mod(c.y, 2), h = hash(n, c.sg + 3, 21); return c.y > 14 || t > 1.5 || (c.k === 'side' && c.z > 2 - t * 0.7) ? null : h > 0.72 ? ['s', t < 0.6 ? 1 : 0] : [h > 0.35 ? 'a' : 'b', t < 0.6 ? 0.9 : -0.6]; },
  fur: function (c, D) { var x = P(c.z + c.x * 3, D); return c.y > 11 + hash(x, 2, 6) * 3 ? null : ['a', (hash(x, Math.floor(c.y * D / 3 + hash(x, 9, 4) * 3), 12) - 0.45) * 3]; },
  brush: function (c, D) { return c.y > 13 ? null : c.k === 'side' && c.z < 0.6 ? ['g', 0.2] : ['s', (P(c.y, D) & 1 ? 0.7 : -0.7) + (c.k === 'back' ? 0.4 : 0)]; },
  pipes: function (c, D) { var t = mod(c.y - 1, 4); return c.y < 1 || c.y > 13 ? null : c.k === 'back' ? (t < 0.6 ? ['g', 1] : Math.abs(c.x - 1) < 0.5 ? ['s', 1.2] : ['s', -0.8]) : c.z > 1 ? (t < 0.6 ? ['g', 0.4] : ['s', c.z > 1.5 ? 0.4 : -1]) : null; },
  flowers: function (c, D) { var n = Math.floor(c.y / 2.5), t = c.y - n * 2.5, h = hash(n, 7, 3); return c.y > 13.5 ? null : t < 1.5 && !(c.k === 'side' && c.z < 0.5) ? [h > 0.5 ? 's' : 'w', t < 0.5 ? 1 : t < 1 && c.k === 'back' ? -1.4 : 0.2] : ['a', P(c.y + c.z, D) & 1 ? 0.4 : -0.8]; },
  foam: function (c, D) { var t = mod(c.y, 4), up = 2.1 - Math.abs(t - 1.4) * 0.9; return c.y > 13.5 ? null : c.k === 'back' ? (t < 2.4 ? ['w', t < 1 ? 0.6 : -0.6] : ['s', 0]) : c.k === 'side' && c.z < up ? (c.z > up - 0.6 ? ['w', 0.4] : ['s', c.z < 0.6 ? -0.8 : 0.2]) : null; },
  bells: function (c, D) { var t = mod(c.y, 3.5); return c.y > 13 ? null : t > 2.4 && t < 3.4 ? (c.k === 'back' ? ['g', t < 2.9 ? 1.4 : -0.4] : c.z > 1 ? ['g', 0] : null) : c.k === 'side' && c.z > 2 - t * 0.5 ? null : [Math.floor(c.y / 3.5) & 1 ? 'a' : 's', c.k === 'back' ? 0.6 : 0]; }
});
var MORE = {
  winged: { name: 'Winged', grain: 'flat', flank: function (u) { return u < 6 ? 9.6 - (6 - u) * (6 - u) * 0.28 : u < 9 ? 9.6 : 9.6 - (u - 9) * 0.42; }, from: 1, chest: 0, rump: 0, neck: 0, throat: 0, face: 'strip', leg: 9, crest: ['plume'], keep: 'wbk', plain: 1,
    at: function (q, D, r) {
      if (isFace(q)) return ['g', q.V < 0.5 ? 1.4 : -0.2]; if (q.zone === 'leg') { var up = 9 - q.y; return q.k === 'out' && up < 3 && q.z > 0.4 && q.z < 1.4 + up ? [up > 2.2 ? 'a' : 'w', P(q.z + up, D) & 1 ? 0.8 : -1] : null; }   // a small wing on each foot
      if (q.k === 'up') { if (q.X0 < 1) return q.U < 14 ? ['k', P(q.U, D) % (3 * D) === 0 ? 1.8 : 0.4] : null; if (q.X0 < 2.5 || q.U > 13 && q.X0 < 3.5 || q.U > 18) return q.U > 3 && q.U < 5 || q.U > 10 && q.U < 12 ? ['k', 0.6] : null; }
      var y = q.k === 'up' ? q.X0 - 5 : q.y, low = val(MORE.winged.flank, q.U), off = low - y, small = q.U < 8 - Math.max(0, y) * 0.1;
      if (small || off > 8 - (q.U - 8) * 0.12) { var w = D === 2 ? 4 : 2, h = D === 2 ? 3 : 2, X = P(q.U, D), Y = P(y + 6, D) + 5 * h, i = Math.floor(X / h) - 1, k, x, d, half; for (k = 0; k < 2; k++, i++) { d = X - i * h; x = Math.abs(mod(Y + (i & 1 ? w / 2 : 0), w) + 0.5 - w / 2); half = d < h ? w / 2 : w / 2 - (d - h) * 0.8; if (x <= half) break; } return ['a', d >= h && x > half - 1.1 ? -2.2 : d < 1 && k ? -0.8 : 1.3 - d * 0.2]; }   // small round feathers over the shoulder
      var n = Math.floor(off / 2), end = 22.2 - n * 2.7, t = P(off - n * 2, D), T = 2 * D; if (q.U > end) return null; if (q.U > end - 0.75 && (t === 0 || t === T - 1)) return null;                                                                                         // long feathers that end one after another
      if (t === 0) return ['b', -2.6]; if (q.U > end - 2.6) return ['s', t === T - 1 ? 1 : 0]; if (D === 2 && t === 2) return ['w', -1.6]; return ['w', t === T - 1 ? 0.8 : -0.4 - (q.U < 9 ? 0.8 : 0)]; },
    ic: { hem: 11, cut: function (x, y) { return x > 7 && y > 12 - (x - 6) * 0.55; }, px: function (x, y) { return x > 8 ? [x > 13 - (11 - y) * 0 ? 's' : 'w', y & 1 ? -1.6 : 0.4] : ['a', (x + y) & 1 ? 0.8 : -0.6]; } } },
  crystal: { name: 'Crystal', grain: 'flat', flank: function (u) { var n = Math.floor(u / 2.75); return 5.6 + zig(u, 2.75, 1.6 + hash(n, 4, 17) * 2.6); }, chest: function (x) { return 6.5 + zig(x + 1.2, 2.5, 2.4); }, rump: function (x) { return 5.6 + zig(x, 2.5, 2.6); }, neck: 12, throat: 6, face: 'plate', cheek: 1, leg: function (v) { return 3.6 + zig(v, 2, 2.4); }, crest: ['shards'], keep: 'w',
    at: function (q, D, r) {
      if (q.zone === 'head' && q.k === 'top' && q.U > 2 && q.U < 6 && q.V < (6 - q.U) * 0.4) return [q.x < 3 ? 'w' : 's', q.x < 3 ? 0.8 : 0.4]; var f = flat(q), s = 3, X = Math.floor(f.u / s), Y = Math.floor(f.v / s), x = f.u / s - X, y = f.v / s - Y, turn1 = (X + Y) & 1, d = turn1 ? x - y : x + y - 1, half = d > 0, h = hash(X * 2 + (half ? 1 : 0), Y, r.seed);
      if (Math.abs(d) < 0.5 / D / s * 1.6 && h > 0.25) return ['w', 0.6]; return [h > 0.88 ? 's' : 'a', (h * 9 % 1 - 0.5) * 4.6 + (half ? 0.5 : -0.5)]; },
    ic: { hem: 12, cut: function (x, y) { return y > 9 && (y - 9) > (x % 3 === 1 ? 3 : 1); }, px: function (x, y) { return [(x * 5 + y * 3) % 11 ? 'a' : 'w', ((x + y) % 3 - 1) * 1.6]; } } },
  raider: { name: 'Raider', grain: 'flat', flank: function (u) { return (u < 8 ? 7.6 : u > 15.5 ? 7 : 5.5) + hash(Math.floor(u * 2), 3, 31) * (u < 8 || u > 15.5 ? 2.2 : 0); }, chest: function (x) { return 7.5 + hash(Math.floor(x * 2), 8, 31) * 1.8; }, rump: function (x) { return 6.6 + hash(Math.floor(x * 2), 5, 31) * 2; }, girth: [9, 13], neck: 5.5, throat: 9, face: 'halter', leg: 9.4, crest: ['fur', 'none', 'spikes'], keep: 'w',
    at: function (q, D, r) {
      if (q.strap) return P(q.k === 'side' ? q.y : q.x, D) % 3 ? ['k', 1] : ['g', 0.8]; var f = flat(q), cu = P(f.u, D), t = hash(cu, Math.floor((P(f.v, D) + hash(cu, 1, 7) * 4) / (D * 2)), 14), tuft = [t > 0.86 ? 'w' : 'a', (t - 0.45) * 2.8 - (q.e < 1 ? 0.9 : 0)];
      if (q.zone === 'leg') return q.y < 5.4 ? null : q.y < 6.2 ? ['k', 0.8] : tuft; if (q.zone === 'neck') return tuft; if (q.k === 'chest' || q.k === 'rump' || q.U < 8 || q.U > 15.5) { var o = round(q, 4, 4.4, 1.9); return o < 0 ? (o > -0.6 ? ['g', q.y < 4.4 ? 1.2 : -0.8] : ['s', o < -1.4 ? 1.4 : 0]) : tuft; }   // pelts over the shoulders and the back, a brooch
      var x = mod(P(q.U, D), 2 * D), y = mod(P(q.V, D), 2 * D); return x === 0 && y === 0 ? ['g', 1] : q.e < 1 ? ['s', 0] : ['b', D === 2 && x === 1 && y === 1 ? -1.4 : -0.4]; },                                                                                                  // studded hide between
    ic: { hem: 12, cut: function (x, y) { return y > 10 && (x * 7 + y * 3) % 5 < 2; }, px: function (x, y) { return x > 8 && x < 12 ? ['b', (x + y) & 1 ? 0.8 : -0.6] : ['a', ((x * 7 + y * 5) % 4 - 1.5) * 0.9]; } } },
  forest: { name: 'Leafy', grain: 'flat', flank: function (u) { var n = Math.floor(u / 2), h = hash(n, 6, 12); return h > 0.62 && mod(u, 2) < 1 ? 9.8 : 6.4 + zig(u, 2.6, 1.6); }, chest: function (x) { return 6.8 + zig(x, 2.6, 1.8); }, rump: function (x) { return 6.4 + zig(x, 2.6, 1.6); }, neck: 12, throat: 7, face: 'halter', leg: 3.4, crest: ['leaves'], keep: 'w',
    at: function (q, D, r) {
      if (q.strap) return P(q.k === 'side' ? q.y : q.x, D) % (2 * D) < D ? ['a', 0.8] : ['b', -0.8]; if (q.zone === 'leg') { var tw = mod(q.y - q.V * 0.4, 2.2); return tw < 1 ? [hash(P(q.V, D) >> 1, 4, 2) > 0.7 ? 's' : 'a', tw < 0.5 ? 0.9 : -0.8] : null; }
      if (q.zone === 'body' && q.k === 'side' && q.y > 8) return P(q.y, D) % 3 ? ['a', -0.6] : ['b', 1];
      var f = flat(q), L = D === 2 ? ['..rrrr..', '.roovor.', 'roovooor', 'rovvoovr', 'roovvvor', 'rooovoor', '.roovor.', '..rovr..', '...rr...', '........'] : ['.oo.', 'ovoo', 'roor', '.rr.'], w = L[0].length, h = L.length / 2, X = P(f.u, D), Y = P(f.v, D) + 40 * h, i = Math.floor(Y / h) - 1, k, x, y, c, id, sh;   // leaf over leaf, each with its veins
      for (k = 0; k < 2; k++, i++) { sh = i & 1 ? w >> 1 : 0; y = Y - i * h; x = mod(X + sh, w); c = L[y][x]; if (c !== '.') break; } if (k === 2) return ['b', -3]; id = hash(Math.floor((X + sh) / w), i, r.seed);
      var m = id > 0.86 ? 's' : id > 0.62 ? 'b' : 'a', t = (id * 7 % 1 - 0.4) * 1.4; return [m, c === 'r' ? -2.9 : c === 'v' ? t - 0.9 : t + 1.2 - y * 0.12]; },
    ic: { hem: 11, cut: function (x, y) { return y === 11 && x % 3 === 0; }, px: function (x, y) { var h = (x * 7 + y * 11) % 13; return h === 0 ? ['s', 1] : [h % 3 ? 'a' : 'b', (h % 4 - 1.5) * 0.9]; } } },
  legion: { name: 'Legion', grain: 'metal', flank: function (u) { return u < 7 ? 7.6 : 5 + (mod(u - 7, 2) < 1.5 ? 4.6 : 0); }, chest: 7.6, rump: function (x) { return 5 + (mod(x, 2) < 1.5 ? 4.6 : 0); }, neck: 3, throat: 9, face: 'plate', cheek: 1, leg: 9, crest: ['brush'], boss: [1],
    at: function (q, D, r) {
      if (isFace(q)) return chanfron(q, D, 1); if (q.zone === 'neck') return mod(P(q.U, D), 1.5 * D) < 1 ? ['a', -2] : ['a', 0.8]; if (q.zone === 'leg') return q.y < 3.5 || q.k === 'back' || q.k === 'in' ? null : q.k === 'out' && q.z > 2.5 ? null : q.y < 4 || q.y > 8.5 ? ['g', 0.6] : ['a', q.k === 'front' && Math.abs(q.x - 2) < 0.6 ? 1.8 : 0];
      if (q.k === 'chest' || q.U < 7 && q.k !== 'rump') { var c = q.k === 'chest' ? Math.hypot(q.x - 5, q.y - 5.6) : 9; if (c < 1.9) return c < 0.8 ? ['g', 1.6] : c < 1.4 ? ['g', -0.4] : ['a', -2]; if (q.U > 7 - 1 / D) return ['a', -2.4]; var m = q.k === 'up' ? 0 : Math.sin(q.U * 1.25) * 0.8 + Math.sin(q.y * 1.3 + 1) * 0.8; return ['a', m + (q.e < 1.5 && q.e > 1 ? 1.2 : 0)]; }   // a breastplate with its muscles
      if (q.k === 'up' || q.y < 3.6) return ['b', folds(q, D), 'cloth']; if (q.y < 5) return q.y < 4.1 ? ['g', 1] : ['g', P(q.U, D) % (2 * D) < D ? -0.2 : -1];
      var t = mod(P(q.k === 'rump' ? q.X0 : q.U - 7, D), 2 * D), z = q.k === 'rump' ? q.y : q.y; return z > 8.6 ? ['s', t === 0 ? 0.8 : -0.4] : D === 2 && t === 1 && P(z, D) % 3 === 1 ? ['g', 1.6] : ['s', t === 0 ? 0.6 : t === (D === 2 ? 2 : 0) ? -1 : -0.3, 'hide']; },                                       // a skirt of leather strips
    ic: { hem: 12, cut: function (x, y) { return y > 9 && x > 7 && (x & 1); }, px: function (x, y) { return x < 8 ? ['a', x === 6 ? 1.2 : 0] : y < 8 ? ['b', 0] : y === 8 ? ['g', 1] : ['s', y > 11 ? 0.9 : -0.2]; } } },
  beetle: { name: 'Beetle', grain: 'flat', flank: function (u) { return u < 5 ? 7.4 : Math.max(2, 9 * Math.sqrt(Math.max(0, 1 - Math.pow((u - 12) / 12.4, 2)))); }, chest: 7.4, rump: function (x) { return 4.6 + (5 - x) * 0; }, neck: 12, throat: 6.5, face: 'plate', cheek: 1, leg: 9, crest: ['ridge', 'spikes'], girth: [3],
    at: function (q, D, r) {
      if (isFace(q)) return q.k === 'top' ? ['a', q.V < 0.5 ? -1.6 : q.V < 1.5 ? 1.8 : q.V > 2.5 ? -1 : 0.4] : ['a', -0.4]; if (q.zone === 'neck') { var n = mod(P(q.U, D), 3 * D); return n === 0 ? ['k', 0.4] : ['b', n < 3 ? 1.4 : -0.2]; } if (q.zone === 'leg') { var s = mod(q.y, 3); return s < 0.5 ? ['k', 0.2] : ['b', s < 1.2 ? 1.6 : s > 2.4 ? -1 : 0]; }
      if (q.U < 5 && q.k !== 'rump') return q.U > 5 - 1 / D ? ['k', 0] : q.e < 1 ? ['s', 0] : ['b', q.k === 'up' ? (q.X0 > 2 && q.X0 < 3 ? 2 : 0.4) : 1.4 - q.y * 0.35];                                                                                                                      // the front shield
      if (q.k === 'up' && q.X0 < 1 / D) return ['k', 0.3]; if (q.e < 1) return ['a', -2.2]; var y = q.k === 'up' ? q.X0 : 5 + q.y, spot1 = [[8.5, 6.6], [13.5, 4], [14, 9.4], [18.8, 6.6], [8.5, 2]].some(function (p) { return Math.hypot(q.U - p[0], (y - p[1])) < 1.35; }) && q.k !== 'rump'; if (spot1) return ['s', y < 5 ? 1 : 0.2];
      return ['a', Math.abs(y - 2.6 - Math.sin(q.U * 0.3) * 0.5) < 0.6 ? 2.6 : Math.abs(y - 6.6) < 0.5 ? 1.5 : 0.9 - Math.max(0, y - 5) * 0.3]; },                                                                                                                                             // two smooth wing cases with a streak of light
    ic: { hem: 11, cut: function (x, y) { return y > 8 && x > 13 - (11 - y) * 0 && y > 9 || y === 6 && x > 13; }, px: function (x, y) { return x < 8 ? ['b', 0.4] : x === 8 ? ['k', 0.4] : (x === 10 && y === 9) || (x === 13 && y === 8) ? ['s', 0.6] : ['a', y === 7 ? 2 : 0]; } } },
  tide: { name: 'Tide', grain: 'flat', flank: function (u) { return 7.8 + Math.sin(u * Math.PI / 2.75) * 1.2; }, chest: function (x) { return 7.8 + Math.sin(x * 1.3) * 1; }, rump: function (x) { return 7.6 + Math.sin(x * 1.3 + 2) * 1; }, neck: 12, throat: 7, face: 'plate', cheek: 1, leg: function (v) { return 5.5 + Math.sin(v * Math.PI / 2) * 0.9; }, crest: ['foam'], girth: [7], keep: 'w',
    at: function (q, D, r) {
      if (q.zone === 'nose' || q.zone === 'head' && q.k !== 'top') return ['a', q.k === 'top' && q.V < 0.5 ? 1.2 : -0.2]; if (q.zone === 'head') { var a = Math.atan2(q.x - 3, 8 - q.U), rib = Math.abs(mod(a * 3.6 + 0.5, 1) - 0.5); return ['w', rib > 0.36 ? -2.6 : rib < 0.14 ? 0.8 : -0.2]; }   // a shell on the forehead
      if (q.strap) return ['k', 0.8]; if (q.e < (D === 2 ? 0.5 : 0.6)) return ['w', 0.8]; if (q.e < 1.5) return ['s', q.e < 1 ? 0.6 : -0.4];
      var f = flat(q), X = P(f.u, D), Y = P(f.v, D), R = D === 2 ? 20 : 10, s = D === 2 ? 5 : 3, row = Math.floor(Y / s), i, rr, off, best = 0; for (i = 4; i >= 1; i--) { rr = row + i; off = rr & 1 ? R / 2 : 0; best = Math.hypot(mod(X - off, R) + 0.5 - R / 2, Y + 0.5 - rr * s); if (best < R / 2 + 0.2) break; }          // rings behind rings, as waves are drawn in old prints
      if (i < 1) return ['a', -1.6]; if (D === 1) return best > 4 ? ['w', 0.2] : best > 3 ? ['a', -1.8] : best > 2 ? ['a', 1.2] : ['a', -0.8]; return best > 8.8 ? ['w', 0.4] : best > 7.6 ? ['a', -2.2] : best > 5.8 ? ['a', 1.6] : best > 4.7 ? ['a', -1.6] : best > 2.8 ? ['a', 1.2] : ['a', -1.2]; },
    ic: { hem: 11, cut: function (x, y) { return y === 11 && x % 4 < 2; }, px: function (x, y) { return y > 9 ? ['w', 0] : [(x + (y & 2)) % 4 === 0 ? 'w' : 'a', y % 2 ? 0.7 : -0.7]; } } },
  magma: { name: 'Magma', grain: 'flat', flank: function (u) { return 6.8 + hash(Math.floor(u / 1.5), 2, 44) * 2.4; }, chest: function (x) { return 7.4 + hash(Math.floor(x / 1.5), 7, 44) * 1.6; }, rump: function (x) { return 6.4 + hash(Math.floor(x / 1.5), 9, 44) * 2.2; }, neck: 12, throat: 6.5, face: 'plate', cheek: 1, leg: function (v) { return 4.4 + hash(Math.floor(v / 1.3), 5, 44) * 2.4; }, crest: ['spikes', 'shards'], girth: [],
    at: function (q, D, r) { var f = flat(q), c = cell(f.u, f.v, isFace(q) ? 2.6 : 3.3, r.seed), wide = D === 2 ? 0.42 : 0.7; if (c[0] < wide) return ['s', c[0] < wide * 0.6 || D === 1 ? 1.8 : 0.2]; if (c[0] < wide + 0.5 && D === 2) return ['b', -1.6]; return ['b', (c[1] - 0.5) * 2.2 - 1 + (c[0] > 1.6 ? 0.9 : 0) + (hash(q.X, q.Y, 3) - 0.5) * 0.9]; },     // slabs of rock, glowing in the cracks
    ic: { hem: 11, cut: function (x, y) { return y === 11 && (x * 5 % 7) < 3; }, px: function (x, y) { return (x * 3 + y * 5) % 7 === 0 || (x + y * 4) % 9 === 0 ? ['s', 1.6] : ['b', ((x >> 1) + (y >> 1)) & 1 ? 0 : -1.4]; } } },
  stargazer: { name: 'Stargazer', grain: 'cloth', flank: 10, chest: function (x) { return 5 + (5 - x) * 0.7; }, rump: 10, neck: 6, throat: 9, face: 'strip', leg: function (v) { return 2.5 + zig(v, 4, 3.4); }, crest: ['none', 'braid'], keep: 'wg',
    at: function (q, D, r) {
      if (isFace(q)) return q.zone === 'head' && Math.abs(q.U - 3.5) + q.V < 1.4 ? ['w', 1] : ['g', q.V < 0.5 ? 1 : -0.4]; if (q.zone === 'neck' && q.U > 5) return ['g', q.U > 5.5 ? 1 : -0.4]; if (q.k === 'chest' && q.e < 1 && q.e >= 0.5) return ['g', 0.4];
      if (q.zone === 'body' && q.k !== 'up' && q.k !== 'chest' && q.y > 7.4) { var n = Math.floor(q.U / 2.75), x = P(q.U, D) - Math.floor(n * 2.75 * D) - (D === 2 ? 2 : 1), y = P(q.y, D) - (D === 2 ? 17 : 8), ph = Math.abs(mod(n, 8) - 4), R = D === 2 ? 1.6 : 0.6; if (q.y < 8) return ['g', 0.4]; if (Math.hypot(x, y) > R) return ['b', -1.6]; return (mod(n, 8) < 4 ? x : -x) >= ph * R / 2 - R ? ['w', 0.8] : ['b', 0.8]; }              // the moon, waxing and waning along the hem
      var f = flat(q), s = 3, X = Math.floor(f.u / s), Y = Math.floor(f.v / s), h = hash(X, Y, r.seed + 2), px = P(f.u - X * s, D), py = P(f.v - Y * s, D), sx = 1 + Math.floor(h * 97 % (D === 2 ? 4 : 1)), sy = 1 + Math.floor(h * 53 % (D === 2 ? 4 : 1)), d1 = Math.abs(px - sx), d2 = Math.abs(py - sy);
      if (h > 0.18) { if (!d1 && !d2) return ['w', 1.2]; if (D === 2 && h > 0.66 && d1 + d2 === 1) return ['w', -0.4]; if (D === 2 && h > 0.86 && d1 + d2 === 2 && d1 !== 1) return ['w', -2]; } return ['b', folds(q, D) * 0.7 - 1.1]; },
    ic: { hem: 13, cut: function (x, y) { return y === 13 && x % 4 === 0; }, px: function (x, y) { return y === 11 ? ['g', 0.6] : (x * 5 + y * 7) % 11 === 0 ? ['w', 1] : ['b', x % 3 ? -0.4 : -1.4]; } } },
  harness: { name: 'Net', grain: 'hide', flank: 8, chest: 8, rump: 7.5, neck: 11, throat: 7, face: 'halter', leg: 0, crest: ['braid'], girth: [4, 15],
    at: function (q, D, r) {
      if (q.strap) return P(q.k === 'side' ? q.y : q.zone === 'body' ? q.x : q.x, D) % (3 * D) === 0 ? ['g', 1.2] : ['a', q.e < 0.5 ? -0.6 : 0.3]; if (q.e < 1) return P(q.U + q.V, D) % 3 === 0 ? ['s', -1.2] : ['s', q.e < 0.5 ? -0.2 : 0.9];                                                                     // rope along the edge
      if (q.k === 'up' && q.X0 < 1) return ['a', q.X0 < 0.5 ? 0.8 : -0.8]; var f = flat(q), s = D === 2 ? 16 : 8, X = P(f.u, D), Y = P(f.v, D), a = mod(X + Y, s), b = mod(X - Y + 400, s), w = D === 2 ? 3 : 1, near = function (v) { return v < w ? 0 : Math.min(v - w + 1, s - v); }; if (near(a) + near(b) < 1 || D === 2 && near(a) <= 2 && near(b) <= 2 && near(a) + near(b) < 3) return ['g', near(a) + near(b) > 1 ? -1.6 : a + b < 2 ? 1.6 : 0.2]; return a < w ? ['a', a === 0 ? 1.2 : a === 1 ? 0 : -1.4] : b < w ? ['a', b === 0 ? 0.8 : b === 1 ? -0.2 : -1.6] : null; },   // straps with rings where they cross, the coat in between
    ic: { hem: 11, strap: 1, cut: function (x, y) { return y > 6 && y < 11 && (x + y) % 4 !== 0 && (x - y + 16) % 4 !== 0; }, px: function (x, y) { return y === 11 ? ['s', 0.4] : (x + y) % 4 === 0 && (x - y + 16) % 4 === 0 ? ['g', 1] : ['a', 0.3]; } } },
  racer: { name: 'Racer', grain: 'flat', flank: function (u) { return 9.4 - Math.pow((u - 6) / 16, 2) * 4.6; }, chest: 9.4, rump: 4.6, neck: 12, throat: 9, face: 'hood', ears: 1, leg: 9.4, crest: ['none'], keep: 'wk',
    at: function (q, D, r) {
      if (isFace(q)) return q.e < 0.5 ? ['k', 0.4] : q.k === 'top' && q.X0 < 1 ? ['s', 0.4] : ['a', q.k === 'top' ? 0.6 : 0.3]; if (q.zone === 'ear') return ['s', 0]; if (q.zone === 'leg') return q.y < 5.4 ? null : q.y < 6 || q.y > 8.9 ? ['k', 0.6] : q.k === 'out' && mod(q.y + q.z, 2.4) < 1 ? ['w', 0.6] : ['s', 0.4];                                      // boots on the lower legs
      if (q.zone === 'neck') { var n = q.V - 2 - q.U * 0.25; return n > 0 && n < 1.6 ? ['s', 0.6] : n >= 1.6 && n < 2.1 ? ['w', 0.4] : ['a', 0.4]; } if (q.k === 'up') return q.X0 < 1.5 ? ['s', q.X0 < 0.5 ? 1 : 0.3] : q.X0 < 2 ? ['w', 0.4] : ['a', 0.3];
      if (q.e < 1.5 && q.k !== 'chest') return (P(q.U, D) / (D === 2 ? 1.5 : 1) & 1) ^ (q.e < 0.75) ? ['w', 0.6] : ['k', -0.4];                                                                                                                                                             // a checkered edge
      var s = q.y - (6.8 - Math.pow((q.U - 2) / 12, 2) * 2.6), t = q.k === 'chest' ? q.y - 5.6 : s; return t > 0 && t < 1.8 ? ['s', t < 0.6 ? 1.2 : 0.2] : t > -1 && t <= -0.4 ? ['w', 0.5] : ['a', t > 0 ? -0.5 : 0.5]; },
    ic: { hem: 11, cut: function (x, y) { return y > 9 && x > 9; }, px: function (x, y) { return y === 8 ? ['w', 0.4] : y === 9 ? ['s', 0.6] : y > 9 ? [x & 1 ? 'k' : 'w', 0] : ['a', 0.4]; } } },
  engineer: { name: 'Steam', grain: 'metal', flank: function (u) { return u > 7.5 && u < 15 ? 7 : 8.4; }, chest: 8.6, rump: 8, girth: [5, 16], neck: 12, throat: 6.5, face: 'plate', cheek: 1, leg: 7.6, crest: ['pipes'],
    at: function (q, D, r) {
      if (q.strap) return ['k', 0.6]; if (q.zone === 'head' && q.k === 'top') { var g = Math.hypot(q.X0 - 1.6, q.U - 3.6); if (g < 1.5) return g < 0.9 ? ['s', q.U < 3.4 ? 1.8 : 0] : ['g', q.U < 3.6 ? 1.2 : -0.8]; if (q.U > 3.2 && q.U < 4.1) return ['k', 0.6]; }                                                                 // goggles pushed up on the brow
      if (isFace(q)) return chanfron(q, D, 0); if (q.zone === 'neck') { var n = mod(P(q.U, D), 3 * D); return n === 0 ? ['a', -2.4] : n === 1 && P(q.V, D) % 3 === 1 ? ['g', 1.2] : ['a', n === 1 ? 0.9 : 0]; }
      if (q.zone === 'leg') { if (q.k === 'out' && Math.abs(q.z - 2) < 0.6) return ['g', q.y > 2.5 && q.y < 3.5 ? 1.6 : q.z < 2 ? 0.8 : -0.8]; return mod(q.y, 3.8) < 0.5 ? ['a', -2.2] : ['a', 0]; }
      if (q.k === 'chest') { var c = Math.hypot(q.x - 5, q.y - 6.2); if (c < 2.1) return c > 1.5 ? ['g', q.y < 6.2 ? 1.2 : -0.8] : Math.abs((q.x - 5) + (q.y - 6.2)) < 0.5 && q.y < 6.6 ? ['k', 0] : ['w', 0.4]; }                                                                                                                          // a gauge
      if (q.k !== 'up' && q.k !== 'chest' && q.y > 4.6 && q.y < 6.1) { var j = mod(q.U - 2, 6); return j < 1 ? ['g', q.y < 5.1 ? 1.6 : q.y < 5.6 ? 0.2 : -1.2] : ['s', q.y < 5.1 ? 1.4 : q.y < 5.6 ? 0 : -1.6]; } if (q.k !== 'up' && q.k !== 'chest' && q.y >= 6.1 && q.y < 6.6) return ['a', -2.2];                                    // a pipe along each side
      var t = mod(P(q.U - 1, D), 5.5 * D | 0), v = mod(P(q.V, D), 2 * D); return t === 0 ? ['a', -2.4] : (t === 1 || t === (5.5 * D | 0) - 1) && v === 0 ? ['g', 1.4] : t === 1 ? ['a', 0.8] : ['a', 0.1]; },
    ic: { hem: 12, cut: function () { return false; }, px: function (x, y) { return y === 9 ? ['s', 1] : (x === 8 || x === 12) ? ['a', -1.6] : (x + y) % 4 === 0 ? ['g', 0.6] : ['a', 0.2]; } } },
  patchwork: { name: 'Patchwork', grain: 'cloth', flank: function (u) { return 7.6 + zig(u, 2.2, 1.6); }, chest: function (x) { return 7.4 + zig(x, 2.2, 1.6); }, rump: function (x) { return 7.6 + zig(x, 2.2, 1.6); }, neck: 8, throat: 9, face: 'halter', leg: 6.5, crest: ['braid', 'flowers'], keep: 'wg',
    at: function (q, D, r) {
      if (q.strap) return ['b', P(q.k === 'side' ? q.y : q.x, D) & 1 ? 0.6 : -0.6]; if (q.zone === 'leg' && (q.y < 2.5 || q.k === 'in' || q.k === 'back')) return null; var f = flat(q), h = 3, row = Math.floor(f.v / h), wide = 3.5 + (hash(row, 1, 5) > 0.5 ? 1 : 0), u = f.u + row * 1.5, n = Math.floor(u / wide), x = P(u - n * wide, D), y = P(f.v - row * h, D), id = hash(n, row, r.seed + 6), kind = Math.floor(id * 41 % 5), m = ['a', 'b', 's', 'a', 'w'][Math.floor(id * 5)];
      if (x === 0 || y === 0) return (x + y) & 1 || D === 1 && x === 0 ? [m === 'w' ? 'k' : 'w', 0.4] : ['k', 1.2];                                                                                                                                                                                   // big stitches round every patch
      if (kind === 1 && (x + y) % 3 === 0) return [m === 's' ? 'a' : 's', 0]; if (kind === 2 && y % 2) return [m, -1.3]; if (kind === 3 && x % 3 === 1 && y % 3 === 1) return [m === 'w' ? 'b' : 'w', 0.6]; if (kind === 4 && ((x >> 1) + (y >> 1)) & 1) return [m === 'b' ? 's' : 'b', 0]; return [m, 0.3]; },
    ic: { hem: 11, strap: 1, cut: function (x, y) { return y === 11 && x % 3 === 0; }, px: function (x, y) { var n = ((x + (y > 9 ? 1 : 0)) / 3 | 0) + ((y - 1) / 3 | 0); return x % 3 === 0 || y % 3 === 0 ? ['w', 0] : [['a', 's', 'b'][n % 3], 0.2]; } } },
  timber: { name: 'Timber', grain: 'flat', flank: function (u) { return 8 + (hash(Math.floor(u / 5.5), 1, 3) > 0.5 ? 0 : -1) * 1; }, chest: 8, rump: 7, neck: 10, throat: 6, face: 'plate', cheek: 0, leg: 7, crest: ['leaves', 'none'], girth: [5, 16], keep: 'w',
    at: function (q, D, r) {
      if (q.strap) return ['w', P(q.x, D) & 1 ? 0 : -1.4]; var along, across, tie = false; if (q.zone === 'body' && q.k !== 'chest' && q.k !== 'rump') { along = q.U; across = q.V; tie = Math.abs(q.U - 5.75) < 0.76 || Math.abs(q.U - 16.75) < 0.76; } else if (q.zone === 'body') { along = q.y; across = q.x + 30; tie = Math.abs(q.y - 3.5) < 0.6; } else if (q.zone === 'neck') { along = q.V; across = q.U + 50; } else if (q.zone === 'leg') { along = q.y; across = q.V + 70; tie = Math.abs(q.y - 1.25) < 0.6 || Math.abs(q.y - 5.25) < 0.6; } else { along = q.U; across = q.x + 90; tie = Math.abs(q.U - 6.25) < 0.6; }
      if (tie) return ['w', P(across + along, D) % 3 ? 0 : -1.8]; var w = q.zone === 'body' ? 2 : 1.5, n = Math.floor(across / w), t = P(across - n * w, D), g = hash(n, Math.floor((along + hash(n, 2, 4) * 6) / 1.6), 9), joint = mod(along + hash(n, 3, r.seed) * 9, 9) < 0.5; if (joint || t === 0) return ['b', -2.2]; var knot = hash(n, Math.floor(along / 3), r.seed + 1) > 0.86 && mod(along, 3) < 1;
      return [hash(n, 8, r.seed) > 0.6 ? 'b' : 'a', knot ? -1.8 : (g - 0.5) * 2.2 + (t === 1 ? 0.7 : 0)]; },                                                                                                                                                                                             // planks and poles, tied with rope
    ic: { hem: 11, cut: function () { return false; }, px: function (x, y) { return x === 7 || x === 13 ? ['w', y & 1 ? 0 : -1.2] : [y % 2 ? 'a' : 'b', ((x * 3 + y) % 4 - 1.5) * 0.6]; } } },
  wrapped: { name: 'Wrapped', grain: 'flat', flank: function (u) { var h = hash(Math.floor(u), 5, 27); return h > 0.86 ? 10 : 8.4; }, chest: 8.4, rump: function (x) { return hash(Math.floor(x), 6, 27) > 0.8 ? 9.6 : 8; }, neck: 12, throat: 9, face: 'hood', leg: 9, crest: ['none'], girth: [2, 7, 12, 17], tail: 7,
    at: function (q, D, r) {
      if (isFace(q) && q.e < 0.5) return ['k', 0.8]; if (q.zone === 'body' && (q.k === 'chest' ? q.y < 6.5 : q.U < 4.4 && q.k !== 'rump' && q.k !== 'belly') || q.zone === 'neck' && q.U < 2.5) { var n = q.k === 'chest' ? P(q.y, D) : q.zone === 'neck' ? P(2.5 - q.U, D) : P(4.4 - q.U, D), t = mod(n, 3 * D); return t < D ? ['s', t ? -0.4 : 0.8] : t < 2 * D ? ['g', P(q.zone === 'neck' ? q.V : q.k === 'chest' ? q.x : q.V, D) & 1 ? 0.8 : -0.8] : ['b', -1]; }   // a wide jeweled collar
      var f = flat(q), up = q.zone === 'tail' || q.zone === 'leg', v = up ? q.y : isFace(q) || q.zone === 'neck' ? q.U : f.v, u = up || isFace(q) || q.zone === 'neck' ? q.V : f.u, x = u + v * 0.9, wide = 11, over = mod(x, wide), W = 2, ln = q.zone === 'body' && over < W + 0.5;
      if (ln) return over < 0.5 ? ['a', 1.8] : over > W ? ['a', -3] : ['a', 0.9];                                                                                                                                                                                                                 // one strip laid across the others
      var k = Math.floor((v + u * (up ? 0.25 : 0.12)) / W), y = P(v + u * (up ? 0.25 : 0.12) - k * W, D), z = hash(k, 3, r.seed), T = W * D; if (y === T - 1) return z > 0.8 ? ['k', 0] : ['a', -2.4]; return ['a', (y === 0 ? 1.3 : 0.2) + (z - 0.5) * 1.2]; },
    ic: { hem: 12, cut: function (x, y) { return y === 12 && x % 4 !== 1; }, px: function (x, y) { return x < 7 && y > 5 ? [y & 1 ? 's' : 'g', 0.3] : ['a', (y + (x >> 2)) % 2 ? 0.8 : -1.2]; } } },
  hex: { name: 'Hex', grain: 'flat', flank: 9.4, chest: 9, rump: 8.6, neck: 12, throat: 7, face: 'plate', cheek: 1, leg: 7.4, crest: ['fins'],
    at: function (q, D, r) {
      if (isFace(q)) return q.k === 'top' ? (q.U > 4.6 && q.U < 6.2 ? ['s', 1.6] : Math.abs(q.U - 4.3) < 0.3 || Math.abs(q.U - 6.5) < 0.3 ? ['k', 0.4] : ['a', q.V < 0.5 ? 1.4 : 0.2]) : ['a', -0.4]; if (q.zone === 'leg' && q.k === 'in') return null; var f = flat(q), s = 3.2, h = s * 0.875, r0 = Math.round(f.v / h), best = 99, id = 0, cv = 0, second = 99, i, j;
      for (j = r0 - 1; j <= r0 + 1; j++) for (i = -1; i <= 1; i++) { var c0 = Math.round((f.u - (j & 1 ? s / 2 : 0)) / s) + i, cx = c0 * s + (j & 1 ? s / 2 : 0), cy = j * h, dx = Math.abs(f.u - cx), dy = Math.abs(f.v - cy), d = Math.max(dx, dx * 0.5 + dy * 0.875); if (d < best) { second = best; best = d; id = hash(c0, j, r.seed); cv = cy; } else if (d < second) second = d; }
      var low = q.zone === 'body' ? (q.k === 'up' || q.k === 'chest' ? 99 : 11.6) : q.zone === 'leg' ? 5.6 : 99; if (cv > low + (id > 0.5 ? 1.4 : -0.6)) return null; if (s / 2 - best < (D === 2 ? 0.42 : 0.4)) return ['k', 0.3]; if (id > 0.84) return ['s', best < 0.7 ? 1.8 : 0.6]; return ['a', (id - 0.42) * 2.4 + (s / 2 - best < 0.95 && D === 2 ? 0.7 : 0)]; },   // six-sided plates, some of them lit
    ic: { hem: 12, cut: function (x, y) { return y > 10 && x % 4 === 0; }, px: function (x, y) { return (x + (y >> 1 & 1) * 2) % 4 === 0 || y % 3 === 0 && (x & 1) ? ['k', 0.4] : (x * 3 + y) % 13 === 0 ? ['s', 1.6] : ['a', 0.4]; } } },
  garland: { name: 'Garland', grain: 'flat', flank: 9, chest: 9.5, rump: 7.6, neck: 3, throat: 9, face: 'halter', leg: 9.6, crest: ['flowers'], tail: 3, keep: 'wgl', girth: [], leaf: '#5C8A3E',
    at: function (q, D, r) {
      var ROW = D === 2 ? ['.ooo.', 'oxoxo', 'oogoo', 'oxoxo', '.ooo.'] : ['.o.', 'ogo', '.o.'], m = D === 2 ? 2 : 1;
      function bloom(x, y, id) { var c = ROW[y + m] && ROW[y + m][x + m]; return !c || c === '.' ? null : c === 'g' ? ['g', 1.6] : [id & 1 ? 's' : 'a', c === 'x' ? -1.3 : y < 0 ? 1 : 0.2]; }   // x and y count pixels from the middle of a flower
      function row(u, v, step) { var i = Math.round(u / step); return bloom(P(u, D) - Math.floor(i * step * D), P(v, D), i); }
      function green(u, v) { var h = hash(P(u + 40, D), P(v + 40, D), 8); return ['l', h > 0.66 ? 1.4 : h > 0.33 ? 0 : -1.5]; }
      if (isFace(q)) { if (q.U > 6 || q.k === 'side' && q.y > 3) return ['l', P(q.V + q.y, D) & 1 ? 0.8 : -1]; return row(q.k === 'side' ? 5.5 + q.y : q.x - 3 + 0.25, q.U - 1.25, 2.75) || green(q.x + q.y, q.U); }
      if (q.zone === 'leg') return q.y < 7 || q.y > 9.5 ? null : row(q.V - 2, q.y - 8.25, 4) || (Math.abs(q.y - 8.25) < 0.8 ? green(q.V, q.y) : null); if (q.zone === 'tail') return q.y > 0.6 && q.y < 2.6 ? ['s', q.y < 1.4 ? 1 : -0.4] : null; if (q.zone === 'neck') return row(q.V, q.U - 1.5, 2.75) || green(q.V, q.U);
      if (q.k === 'up') { if (q.X0 < 1) return ['s', q.X0 < 0.5 ? 0.9 : -0.3]; var e = mod(q.U + 0.5, 7.33); return e < 1 ? ['s', e < 0.5 ? 0.8 : -0.4] : null; }
      var w = 7.33, side = q.k === 'side', t = side ? mod(q.U, w) - w / 2 : (q.x - 5) * 0.9, sag = function (t) { return 6.4 - t * t * 0.34; }, post = side && w / 2 - Math.abs(t) < 0.5;
      if (post && q.y < 5) return ['s', q.y < 1 ? 1.4 : P(q.y, D) & 1 ? 0.4 : -0.6]; if (side && w / 2 - Math.abs(t) < 1.3 && q.y > 0.4 && q.y < 2) return ['s', q.y < 1 ? 1 : -0.8];                                                                                                                                            // ribbons where the garland is tied up
      var spots = [-2.9, -1.45, 0, 1.45, 2.9], i, hit; for (i = 0; i < 5; i++) { hit = bloom(P(t + 20, D) - P(spots[i] + 20, D), P(q.y, D) - P(sag(spots[i]), D), i); if (hit) return hit; } return Math.abs(q.y - sag(t)) < (hash(P(t + 20, D), 3, r.seed) > 0.5 ? 2.1 : 1.5) ? green(t, q.y) : null; },
    ic: { hem: 11, strap: 1, cut: function (x, y) { var t = (x - 5) % 5, low = [8, 10, 11, 10, 8][t]; return !(y === 7 || y <= low && y > low - 2); }, px: function (x, y) { return y === 7 ? ['s', 0.4] : (x + y) % 3 === 0 ? ['a', 0.8] : (x + y) % 3 === 1 ? ['s', 0.6] : ['l', 0]; } } },
  jester: { name: 'Jester', grain: 'cloth', flank: function (u) { return 5 + Math.min(4.8, zig(u, 4.4, 8.4)); }, chest: function (x) { return 5 + Math.min(4.4, zig(x + 2.2, 4.4, 8)); }, rump: function (x) { return 5 + Math.min(4.8, zig(x + 2.2, 4.4, 8.4)); }, neck: 12, throat: 9, face: 'hood', ears: 1, leg: function (v) { return 1.4 + Math.min(3.6, zig(v, 4, 7)); }, crest: ['bells'], keep: 'g',
    at: function (q, D, r) {
      if (q.zone === 'ear') return q.y < 1 ? ['g', 0.8] : [q.sg < 0 ? 'a' : 's', 0]; if (isFace(q)) return q.e < 0.5 ? ['g', 0.4] : [(q.x < q.hw) ^ (q.U > 7) ? 'a' : 's', 0.3]; if (q.zone === 'neck') return [((q.x < 2) ^ (P(q.U / 3, 1) & 1)) ? 'a' : 's', mod(q.U, 3) < 0.5 ? -1.4 : 0.2]; if (q.zone === 'leg') { var pt = Math.abs(mod(q.V, 4) - 2); return q.e < 1.5 && pt < 1 ? ['g', q.e > 0.8 ? 1.4 : -0.6] : ['s', 0.2]; }
      var n = Math.floor((q.U + 8.8) / 4.4), tip = Math.abs(mod(q.k === 'side' ? q.U : q.X0 + 2.2, 4.4) - 2.2), lo = q.k === 'up' ? 9 : q.e; if (q.k !== 'up' && lo < 2 && tip < 1 && q.y > 7) return D === 2 && lo < 1 && tip < 0.5 && lo > 0.4 ? ['k', 0] : ['g', lo > 1.4 ? 1.4 : lo < 0.6 ? -1.2 : 0.3]; var who = (n + (q.sg < 0 ? 0 : 1)) & 1;                                                              // two colors turn about, a bell on every point
      var x = mod(q.U, 4.4) - 2.2, y = q.V - 4.4, di = Math.abs(x) / 1.1 + Math.abs(y) / 2; if (di < 1) return [who ? 'a' : 's', 0.6]; return [who ? 's' : 'a', Math.abs(Math.abs(x) - 2.2) < 0.5 / D + 0.01 ? -1.6 : folds(q, D) * 0.5]; },
    ic: { hem: 13, cut: function (x, y) { return y > 9 && Math.abs((x - 5) % 4 - 1.5) > (13 - y) * 0.7; }, px: function (x, y) { return y > 11 ? ['g', 0.8] : [((x - 5) >> 2) & 1 ? 's' : 'a', 0.2]; } } }
};
Object.keys(MORE).forEach(function (k) { MAKE[k] = MORE[k]; });
Object.assign(PATTERN, {
  chevrons: { name: 'Chevrons', at: function (q) { return q.k === 'belly' || q.strap ? null : q.zone === 'body' ? (mod(q.U - q.V * 0.75 + 30, 5.5) < 2.2 ? 0.2 : null) : q.zone === 'neck' ? (mod(q.U + q.V * 0.6, 4) < 1.6 ? 0.2 : null) : q.k === 'top' && (q.zone === 'head' || q.zone === 'nose') ? (mod(q.U - q.V, 4) < 1.6 ? 0.2 : null) : q.zone === 'leg' ? (mod(q.y + Math.abs(q.V - 2) * 0.8, 4) < 1.4 ? 0.2 : null) : null; } },
  dots: { name: 'Dots', at: function (q, D) { if (q.k === 'belly' || q.strap || q.zone === 'mane') return null; var f = flat(q), s = isFace(q) ? 2.5 : 4, row = Math.floor(f.v / s * 1.15), x = mod(f.u + (row & 1 ? s / 2 : 0), s) - s / 2, y = f.v - (row + 0.5) * s / 1.15; return Math.hypot(x, y) < (D === 2 ? 1.05 : 0.95) ? 0.5 : null; } },
  split: { name: 'Split', at: function (q) { return q.k === 'belly' ? null : q.zone === 'body' || q.zone === 'neck' || isFace(q) ? (q.x < q.hw ? 0.2 : null) : q.zone === 'leg' && q.y > 2 && q.y < 4 ? 0.2 : null; } },
  border: { name: 'Border', at: function (q, D) { if (q.strap || q.k === 'belly') return null; if (isFace(q)) return q.k === 'top' && q.V > (q.zone === 'nose' ? 1 : 2) ? 0.4 : null; return q.e < 3 && q.e >= 1.5 ? 0.3 : q.e < 1 / D ? 0.5 : null; } }
});
COLORS.push(['Midnight', { a: '#2F3B5C', s: '#EBCF7E' }], ['Ivory', { a: '#E4DFD0', s: '#C39A3B' }], ['Rose', { a: '#D98FA0', s: '#8C2F4E' }], ['Ember', { a: '#3B3634', s: '#E0722C' }], ['Teal', { a: '#2F7F84', s: '#F0A58A' }], ['Royal', { a: '#5A3F8E', s: '#E0BC57' }], ['Forest', { a: '#2F5A3C', s: '#D8C27A' }], ['Sand', { a: '#CDAF7A', s: '#2E6F80' }], ['Sky', { a: '#6FA8D8', s: '#F0C24A' }], ['Coal', { a: '#2C2D31', s: '#9BD13C' }]);

/* ===== 2c. Names, families, and which patterns suit which design ===== */
var FAMILY = [['knights', 'Knights', 'plate barding tournament chain scale legion'], ['fantasy', 'Fantasy', 'dragon winged crystal magma stargazer bone'], ['nature', 'Nature', 'forest garland timber tide beetle'], ['farlands', 'Far lands', 'samurai nomad wrapped raider parade'], ['machines', 'Machines', 'tech engineer hex racer'], ['cloth', 'Cloth and leather', 'leather patchwork jester harness']];
var CALM = 'trim stripe emblem border', SUIT = { plate: CALM + ' bands half flames chevrons split', scale: CALM + ' bands half flames split chevrons', chain: CALM + ' bands half checks flames split', leather: CALM + ' bands half', samurai: CALM + ' bands half split', barding: CALM + ' bands half checks flames chevrons', tech: CALM + ' bands flames split chevrons', bone: 'trim stripe emblem', tournament: CALM + ' bands half checks flames split chevrons', dragon: CALM + ' bands half flames split', nomad: 'trim stripe', parade: CALM + ' bands half checks split', winged: 'trim stripe', crystal: 'trim emblem half stripe', raider: 'trim emblem half', forest: 'trim emblem border half', legion: 'trim stripe emblem half chevrons', beetle: 'trim stripe emblem split border', tide: 'trim emblem half border', magma: 'trim emblem stripe', stargazer: 'trim emblem stripe border', harness: 'trim bands stripe', racer: 'trim emblem split', engineer: 'trim emblem bands stripe', patchwork: 'trim emblem', timber: 'trim emblem bands', wrapped: 'trim emblem', hex: 'trim emblem half stripe', garland: 'trim stripe', jester: 'trim emblem' };
var NOUN = { plate: 'Bulwark Sentinel Ironside Vanguard', scale: 'Serpent Pike Carp Basilisk', chain: 'Linkguard Warden Hauberk Footman', leather: 'Drifter Rancher Courier Outrider', samurai: 'Shogun Ronin Daimyo Banner', barding: 'Cavalier Paladin Crusader Knight', tech: 'Circuit Unit Titan Prototype', bone: 'Fossil Revenant Barrow Marrow', tournament: 'Joust Herald Champion Tourney', dragon: 'Drake Wyvern Wyrm Hatchling', nomad: 'Caravan Steppe Wayfarer Dune', parade: 'Pageant Majesty Procession Gala', winged: 'Pegasus Falcon Heron Gale', crystal: 'Shard Prism Geode Glacier', raider: 'Raider Longship Frostpelt Hunter', forest: 'Grove Thicket Canopy Bramble', legion: 'Legion Centurion Arena Tribune', beetle: 'Scarab Beetle Ladybird Firefly', tide: 'Tide Lagoon Breaker Harbor', magma: 'Caldera Cinder Forge Eruption', stargazer: 'Comet Eclipse Zodiac Nightfall', harness: 'Trawler Lattice Snare Rigging', racer: 'Racer Derby Sprint Slipstream', engineer: 'Boiler Piston Foundry Locomotive', patchwork: 'Quilt Scarecrow Ragbag Hayloft', timber: 'Stockade Lumberjack Barrel Palisade', wrapped: 'Pharaoh Tomb Sphinx Obelisk', hex: 'Hive Reactor Beacon Grid', garland: 'Festival Meadow Maypole Blossom', jester: 'Jester Carnival Trickster Masquerade' };
var TINT = { iron: 'Iron Gray Rustred', steel: 'Steel Storm Slate', gold: 'Golden Sunlit Gilded', copper: 'Copper Amber Verdigris', obsidian: 'Obsidian Violet Shadow', jade: 'Jade Mint Emerald', crimson: 'Crimson Scarlet Ruby', frost: 'Frost Icy Winter', bone: 'Bone Ivory Dusty', leaf: 'Mossy Olive Fern', midnight: 'Midnight Navy Moonlit', ivory: 'Ivory Pearl Cream', rose: 'Rose Blush Berry', ember: 'Ember Charcoal Smoldering', teal: 'Teal Coral Lagoon', royal: 'Royal Plum Amethyst', forest: 'Forest Pine Evergreen', sand: 'Sandy Desert Oasis', sky: 'Sky Azure Sunny', coal: 'Coal Neon Acid' };
/* a name for a code, always the same one: Crimson Shogun, Mossy Thicket */
function title(o) { var r = resolve(o), R = rng(r.seed * 613 + r.pattern.length * 31 + 17), a = TINT[r.color].split(' '), b = NOUN[r.design].split(' '), x = a[Math.floor(R() * a.length)], y = b[Math.floor(R() * b.length)]; return x === y ? a[(a.indexOf(x) + 1) % a.length] + ' ' + y : x + ' ' + y; }
/* A random armor in which the pattern suits the design, as in the endless catalog. hold: { design, color, pattern, emblem } stay as given; each may be a list to pick from. The seed is the whole recipe. */
function roll(seed, hold, size) {
  var R = rng(seed * 3571 + 29), h = hold || {}, some = function (v, all) { var l = v == null || Array.isArray(v) && !v.length ? all : [].concat(v), i = Math.floor(R() * l.length); return l[i]; }, d = some(h.design, DESIGNS), c = some(h.color, COLOR), suits = SUIT[d].split(' '), want = h.pattern == null ? null : [].concat(h.pattern), fit = want && suits.filter(function (p) { return want.indexOf(p) >= 0; }), p = some(want ? (fit.length ? fit : want) : null, suits), e = p === 'emblem' ? some(h.emblem, EMBLEMS) : null;
  return resolve({ code: [d, c, p, seed].concat(e || []).join('.'), size: size });
}

function slug(s) { return String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-'); }
function bad(what, got, list) { return new Error('horse-armor: no ' + what + ' "' + got + '". Choose from: ' + list.join(', ')); }
var DESIGNS = Object.keys(MAKE), PATTERNS = Object.keys(PATTERN), COLOR = COLORS.map(function (c) { return slug(c[0]); }), WOLF = DESIGNS.slice(0, 8), WOLFISH = { color: COLOR.slice(0, 10), pattern: PATTERNS.slice(0, 7) };   // the rest a wolf has no armor for

/* Everything one armor is made of, worked out once. The first five draws are the wolf armor's own, so the shade, the seams and the sign come out the same on both. */
function plan(pick, D) {
  var d = MAKE[pick.design], col = COLORS[COLOR.indexOf(pick.color)][1], R = rng(pick.seed * 31 + 11), sign = Math.floor(R() * 4), r = { seed: pick.seed, ph: Math.floor(R() * 4) * 0.5 }, jig = (R() - 0.5) * 0.04, hue = (R() - 0.5) * 0.08;
  var Q = rng(pick.seed * 97 + 5), some = function (list) { return list[Math.floor(Q() * list.length)]; }, own = Object.assign({}, d); own.crest = some(d.crest); r.boss = some(d.boss || [0]); if (own.crest === 'none') own.crest = null;
  var at = d.from ? 15.5 : 18.4, deep = Math.min(val(d.flank, at), 9.4) - (d.from ? 1.5 : 1), n = D === 1 ? (deep >= 6 ? 7 : 5) : Math.max(9, Math.min(13, Math.floor((deep - 0.4) * D)));
  r.emblem = pick.emblem || EMBLEMS[sign]; r.mark = { u: at, y: deep / 2 + 0.1, n: n, m: mark(r.emblem, n) };
  var a = shift(col.a, jig, 0, hue), warm = lab(hex(col.s)), gold = Math.hypot(warm[1] - 0.02, warm[2] - 0.1) < 0.06 && pick.design !== 'parade';
  return { d: own, r: r, steel: pick.design === 'barding', pt: PATTERN[pick.pattern], pal: { a: a, b: shift(mix(a, col.s, 0.35), -0.09, 0, 0), s: col.s, k: pick.design === 'bone' ? shift(a, 0.2 - lab(hex(a))[0], -0.4, 0) : shift(a, -0.26, -0.3, 0), w: shift(a, 0.17, -0.3, 0), g: gold ? '#B9BEC4' : '#CDA648', l: d.leaf || '#5C8A3E' } };
}
function spot(c, p, D) {
  var q = put(c, p.d), m, s; if (!q) return null;
  if (p.pt === PATTERN.emblem && q.zone === 'body' && q.k === 'side') {   // the sign: one flat color, whole, with a clear edge round it
    var M = p.r.mark, x = P(q.U - M.u, D) + (M.n >> 1), y = P(q.y - M.y, D) + (M.n >> 1), at = function (i, j) { return i >= 0 && j >= 0 && i < M.n && j < M.n && M.m[j * M.n + i]; };
    if (at(x, y)) return ['s', lab(hex(p.pal.s))[0] < lab(hex(p.steel ? p.pal.b : p.pal.a))[0] ? -0.8 : 0.8, 'flat']; if (at(x - 1, y) || at(x + 1, y) || at(x, y - 1) || at(x, y + 1)) return p.steel ? ['b', -0.8, 'cloth'] : ['a', D === 2 ? -0.8 : -0.4];
  }
  m = q.crest || p.d.at(q, D, p.r); if (!m) return null;
  if (q.e < 1 / D && m[0] === 'a' && !q.crest && !q.strap) m = ['a', D === 2 ? -1.7 : -0.9, m[2]];       // a dark rim, so it stands off the coat
  if (p.steel && q.zone === 'body' && !m[3] && p.pt !== PATTERN.trim) return m;                              // a knight's colors are on the cloth, the breastplate stays metal
  s = m[0] === 'k' || m[0] === 'g' || (p.d.keep && p.d.keep.indexOf(m[0]) >= 0) || q.crest && m[0] !== 'a' ? null : p.pt.at(q, D, p.r);
  if (s != null) return ['s', s + (m[0] === 's' ? 0 : m[1] * 0.6), m[2]];
  return m;
}
function draw(pick, D, leather) {
  var p = plan(pick, D), soft = p.d.soft, look = { seed: pick.seed, pal: p.pal, grain: p.d.grain, form: 0.85, step: 0.052, at: function (c) { return spot(c, p, D); } };
  if (!leather) return { full: paint(look, D), p: p };
  /* The part a dye takes over, in light greys, and all of the rest in its own colors: leather armor from 1.21.11 on */
  var part = function (want, pal, o) { return paint(Object.assign({}, look, { pal: pal || p.pal, at: function (c) { var m = spot(c, p, D); return m && want(m[0]) ? m : null; } }, o), D); };
  var grey = { a: '#BDBDBD', b: '#9C9C9C', s: '#EDEDED', k: '#6A6A6A', w: '#F4F4F4', g: '#D8D8D8', l: '#A8A8A8' }, plain = function (t) { for (var i = 0; i < t.data.length; i += 4) { var v = Math.round((t.data[i] + t.data[i + 1] + t.data[i + 2]) / 3); t.data[i] = t.data[i + 1] = t.data[i + 2] = v; } return t; };
  return { dye: plain(part(function (m) { return m === 's'; }, { s: '#D6D6D6' })), rest: part(function (m) { return m !== 's'; }), whole: plain(part(function () { return true; }, grey)), p: p, grey: grey };
}

/* The small picture in the inventory, 16 by 16: the armor by itself, seen from the side, with the head on the left. */
var SHAPE16 = ['................', '....aaac........', '...aaaaac.......', '..aaaaaaac......', '.aaaaaaaac......', '.aaa.aaaaac.....', '.aa..aaaaaaaaaa.', '.....aaaaaaaaaaa', '.....aaaaaaaaaaa', '.....aaaaaaaaaaa', '.....aaaaaaaaaaa', '.....aaaaaaaaaaa', '.....aaa.....aaa', '.....aaa.....aaa', '.....aaa.....aaa', '................'];
var HALTER16 = ['................', '.....aa.........', '....a..a........', '...a...a........', '..aa...a........', '.a.a..a.........', '.aa.aaa.........', '......aaaaaaaaaa', '......aaaaaaaaaa', '......aaaaaaaaaa', '......aaaaaaaaaa', '......aaaaaaaaaa', '......aaaaaaaaaa', '................', '................', '................'];   // for the two that wear straps on the face
var HEM16 = { plate: 11, scale: 12, chain: 11, leather: 10, samurai: 12, barding: 12, tech: 13, bone: 12, tournament: 14, dragon: 13, nomad: 12, parade: 12 };
function icon(pick, p, pal, want) {
  var out = { width: 16, height: 16, data: new Uint8ClampedArray(1024) }, R = {}, x, y, g = pick.design, ic = MAKE[g].ic, hem = ic ? ic.hem : HEM16[g], strap = g === 'leather' || g === 'nomad' || !!(ic && ic.strap) || p.d.face === 'halter', S = strap ? HALTER16 : SHAPE16, top = strap ? 7 : 6; Object.keys(pal).forEach(function (k) { R[k] = ramp(pal[k], 0.052); });
  var M = p.r.mark.small || (p.r.mark.small = mark(p.r.emblem, 7));
  function on(x, y) {
    if (x < 0 || y < 0 || x > 15 || y > 15) return false; var c = S[y][x]; if (c === '.') return false; if (c === 'c') return !!p.d.crest; if (y > hem) return false; if (ic && y >= top) return !ic.cut(x, y);
    if (g === 'nomad' && y > 6 && (x < 7 || x > 14)) return false;
    if (g === 'bone' && y > 7 && x > 6 && (x & 1) === 0 && x < 13) return false; if (g === 'dragon' && y === hem && x & 1) return false; if (g === 'chain' && y === hem && x % 3 === 0) return false;
    if (g === 'tournament' && y === hem && (x === 6 || x === 14)) return false; if (g === 'parade' && y === hem && (x === 8 || x === 12)) return false; if (g === 'nomad' && y === hem && x & 1) return false; return true;
  }
  for (y = 0; y < 16; y++) for (x = 0; x < 16; x++) {
    if (!on(x, y)) continue; var c = S[y][x], head = y < top && x < 8, body = y >= top && x > 4, q0 = null, m = 'a', o = 0.4 - (y - 6) * 0.12, last = !on(x, y + 1), k = pick.pattern;
    if (c === 'c') { m = 's'; o = (y & 1) ? 1.2 : 0; }
    else if (ic && body && (q0 = ic.px(x, y), (q0[0] === 'k' || q0[0] === 'g' || q0[0] === 's'))) { m = q0[0]; o = q0[1] + 0.2; }
    else {
      if (ic && body) { m = q0[0]; o += q0[1]; }
      else if (body) {
        if (g === 'plate' && (x - 4) % 3 === 0) o -= 1.4; if (g === 'scale' && ((x + (y & 1)) & 1)) o -= 1.3; if (g === 'chain') o += (x + y) & 1 ? 0.9 : -1.2; if (g === 'samurai') { if (y % 3 === 0) { m = 'k'; o = 0.6; } else if (y % 3 === 1 && x % 2 === 0) { m = 's'; } }
        if (g === 'barding' && x > 8) { m = 'b'; o += x % 3 === 0 ? -0.9 : 0.2; } if (g === 'barding' && x === 8) o -= 1.8; if (g === 'tech' && (x === 8 || x === 12 || y === 9)) { m = 'k'; o = 0.5; } if (g === 'tech' && y === 8 && (x === 6 || x === 14)) { m = 's'; o = 1.6; }
        if (g === 'leather' && (x === 8 || x === 13)) { m = 'k'; o = 0.8; } if (g === 'leather' && x === 8 && y === 9) { m = 'g'; o = 1; } if (g === 'tournament') o += [0.5, -0.8, 0.2][x % 3]; if (g === 'dragon' && ((x + y * 2) % 4 === 0)) o -= 1.7; if (g === 'parade' && ((x + y) % 4 === 0 || (x - y + 16) % 4 === 0)) o -= 0.9;
        if (g === 'nomad') { if (y === 7) m = 'w'; if (y === 8) m = x % 3 ? 'a' : 's'; if (y === 9) m = x % 3 ? 's' : 'a'; if (y >= 11) { m = 's'; o -= 0.6; } } if (g === 'parade' && last) { m = 'g'; o = 0.8; }
      } else if (head && g === 'parade') m = 'g'; if (head && !strap && x === 5 && y === 3) { m = 'k'; o = 0; }
      var s = false; if (m === 'a' || m === 'b') { if (k === 'trim') s = body && (y === hem || y === hem - 1 && last) || (head && !strap && x + y === 5); if (k === 'stripe') s = body && y < top + 2; if (k === 'bands') s = body && x % 4 > 1 || head && y === 4; if (k === 'half') s = body && y > 9; if (k === 'checks') s = body && ((x >> 1) + (y >> 1)) & 1; if (k === 'flames') s = body && x < 7 + (y & 1) * 2; if (k === 'chevrons') s = body && (x + y) % 5 < 2; if (k === 'dots') s = body && y % 3 === 1 && (x + y) % 3 === 0; if (k === 'split') s = body && x < 10; if (k === 'border') s = body && y >= hem - 2; if (k === 'emblem') s = body && (last || x > 7 && x < 15 && M[(y - 6) * 7 + (x - 8)]); }
      if (s) { m = 's'; o = o * 0.6 + 0.3; }
    }
    if (last || !on(x + 1, y)) o -= 1.3; else if (!on(x, y - 1) || !on(x - 1, y)) o += 1.1;
    if (want && !want(m)) continue; var q = R[m][Math.max(0, Math.min(7, Math.round(o) + 4))]; out.data.set([q[0], q[1], q[2], 255], (y * 16 + x) * 4);
  }
  return out;
}

/* ===== 3. What pages and other chats call ===== */
var DYES = [['White', '#F9FFFE'], ['Light gray', '#9D9D97'], ['Gray', '#474F52'], ['Black', '#1D1D21'], ['Brown', '#835432'], ['Red', '#B02E26'], ['Orange', '#F9801D'], ['Yellow', '#FED83D'], ['Lime', '#80C71F'], ['Green', '#5E7C16'], ['Cyan', '#169C9C'], ['Light blue', '#3AB3DA'], ['Blue', '#3C44AA'], ['Purple', '#8932B8'], ['Magenta', '#C74EBD'], ['Pink', '#F38BAA']], PLAIN = [160, 101, 64];   // PLAIN: what the game tints leather with before anybody dyes it
function options() {
  return { designs: DESIGNS.map(function (k) { return { id: k, name: MAKE[k].name, wolf: WOLF.indexOf(k) >= 0, family: FAMILY.filter(function (f) { return f[2].split(' ').indexOf(k) >= 0; })[0][0], suits: SUIT[k].split(' '), words: NOUN[k].split(' ') }; }), families: FAMILY.map(function (f) { return { id: f[0], name: f[1] }; }), colors: COLORS.map(function (c, i) { return { id: COLOR[i], name: c[0], swatch: [c[1].a, c[1].s], words: TINT[COLOR[i]].split(' ') }; }), patterns: PATTERNS.map(function (k) { return { id: k, name: PATTERN[k].name }; }),
    emblems: EMBLEMS.map(function (k) { return { id: k, name: k[0].toUpperCase() + k.slice(1).replace(/_/g, ' ') }; }), dyes: DYES.map(function (d) { return { id: slug(d[0]), name: d[0], swatch: d[1] }; }), slots: SLOTS.map(function (s) { return { id: s.id, name: s.name, since: s.since }; }) };
}
/* Fill in what isn't given; the seed picks it. A code is design.color.pattern.seed, as for the wolf, with an emblem behind it when one was chosen: plate.iron.emblem.7.sun */
function resolve(o) {
  o = typeof o === 'string' ? { code: o } : Object.assign({}, o);
  if (o.code) { var q = String(o.code).trim().split('.'); if (q.length !== 4 && q.length !== 5) throw new Error('horse-armor: a code looks like plate.iron.trim.7 or plate.iron.emblem.7.sun'); o = { size: o.size, design: q[0], color: q[1], pattern: q[2], seed: q[3], emblem: q[4] || null }; }
  var seed = o.seed == null ? 1 : Math.floor(Number(o.seed)); if (!(seed >= 1 && seed <= 999999999)) throw new Error('horse-armor: seed is a whole number from 1 to 999999999');
  var size = o.size == null ? 16 : Number(String(o.size).replace(/x$/, '')); if (size !== 8 && size !== 16) throw bad('size', o.size, ['8', '16']);
  var R = rng(seed * 7717 + 3), pick = function (list, v, what) { var r = list[Math.floor(R() * list.length)]; if (v == null) return r; v = String(v).toLowerCase(); if (list.indexOf(v) < 0) throw bad(what, v, list); return v; };
  var d = pick(DESIGNS, o.design, 'design'), c = pick(COLOR, o.color, 'color'), p = pick(PATTERNS, o.pattern, 'pattern'), e = pick(EMBLEMS, o.emblem, 'emblem'); if (p !== 'emblem' || o.emblem === null) e = null;
  return { design: d, color: c, pattern: p, emblem: e, seed: seed, size: size, code: [d, c, p, seed].concat(e || []).join('.') };
}
/* The four horse armors of every version from 1.20.1, and the two that came later */
var SLOTS = [{ id: 'leather', name: 'Leather', item: 'leather', since: '1.20.1' }, { id: 'iron', name: 'Iron', item: 'iron', since: '1.20.1' }, { id: 'gold', name: 'Gold', item: 'golden', since: '1.20.1' }, { id: 'diamond', name: 'Diamond', item: 'diamond', since: '1.20.1' }, { id: 'copper', name: 'Copper', item: 'copper', since: '1.21.9' }, { id: 'netherite', name: 'Netherite', item: 'netherite', since: '1.21.11' }];
/* One armor, for one slot (iron if none is named).
   Every slot but leather: { worn, icon }, both in full color.
   Leather, which the game always tints: { worn, icon } are all in greys, for versions up to 1.21.10, where the dye colors the whole armor.
   From 1.21.11 it has two layers: { dyed, dyedIcon } get the dye and { rest, restIcon } keep their own colors on top, so there a dye changes only the second color. */
function make(o) {
  var r = resolve(o), slot = slug(o && o.slot || 'iron'); if (!SLOTS.some(function (s) { return s.id === slot; })) throw bad('slot', slot, SLOTS.map(function (s) { return s.id; }));
  var t = draw(r, r.size / 8, slot === 'leather'), k = function (x) { x.kind = 'armor'; return x; }, second = function (m) { return m === 's'; }, not = function (m) { return m !== 's'; };
  if (slot !== 'leather') return { slot: slot, armor: r, worn: k(t.full), icon: icon(r, t.p, t.p.pal) };
  var g = { s: '#D6D6D6', a: '#D6D6D6', b: '#D6D6D6', k: '#D6D6D6', w: '#D6D6D6', g: '#D6D6D6', l: '#D6D6D6' };
  return { slot: slot, armor: r, worn: k(t.whole), icon: icon(r, t.p, t.grey), dyed: k(t.dye), rest: k(t.rest), dyedIcon: icon(r, t.p, g, second), restIcon: icon(r, t.p, t.p.pal, not) };
}
/* What to draw over the horse, for HorseShape.render. dye: a dye's id, or null for undyed. era: 'old' up to 1.21.10, 'new' from 1.21.11. Only leather asks for these two. */
function layers(m, dye, era) {
  if (m.slot !== 'leather') return [m.worn]; var d = dye == null ? null : DYES.filter(function (x) { return slug(x[0]) === slug(dye); })[0]; if (dye != null && !d) throw bad('dye', dye, DYES.map(function (x) { return slug(x[0]); }));
  var c = d ? hex(d[1]) : PLAIN, on = function (t) { return Object.assign({}, t, { tint: c }); }; return era === 'new' ? [on(m.dyed), m.rest] : [on(m.worn)];
}
/* The files for a pack. set: { leather: code, iron: code, ... }, slots left out keep the game's own. era: '1.20.1' (to 1.21.1), '1.21.2' (to 1.21.10) or '1.21.11' (and later). Gives [{ path, data }], data a finished PNG. */
function files(set, size, era) {
  var T = 'assets/minecraft/textures/', old = era === '1.20.1', late = era === '1.21.11', out = []; if (!old && !late && era !== '1.21.2') throw bad('era', era, ['1.20.1', '1.21.2', '1.21.11']);
  SLOTS.forEach(function (s) {
    if (!set[s.id] || (s.id === 'copper' && old) || (s.id === 'netherite' && !late)) return; var m = make({ code: set[s.id], size: size, slot: s.id }), two = s.id === 'leather' && late, worn = old ? T + 'entity/horse/armor/horse_armor_' + s.id : T + 'entity/equipment/horse_body/' + s.id, small = T + 'item/' + s.item + '_horse_armor';
    function add(path, t) { out.push({ path: path + '.png', data: SHAPE.png(t) }); }
    add(worn, two ? m.dyed : m.worn); add(small, two ? m.dyedIcon : m.icon); if (two) { add(worn + '_overlay', m.rest); add(small + '_overlay', m.restIcon); }
  });
  return out;
}
/* The wolf armor that goes with it: the code itself for the eight designs a wolf has too, or null. */
function wolf(o) { var r = resolve(o); return WOLF.indexOf(r.design) < 0 || WOLFISH.color.indexOf(r.color) < 0 || WOLFISH.pattern.indexOf(r.pattern) < 0 ? null : [r.design, r.color, r.pattern, r.seed].join('.'); }
return { version: '1.1.0', options: options, resolve: resolve, roll: roll, title: title, make: make, layers: layers, files: files, wolf: wolf, slots: SLOTS.map(function (s) { return s.id; }), png: SHAPE.png, render: SHAPE.render, inside: { paint: paint, hash: hash, noise: noise, each: each, ramp: ramp, hex: hex, mark: mark } };
});
