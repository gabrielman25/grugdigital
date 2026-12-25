/* horse-layout.js: walks every pixel of a horse picture and says where on the animal it sits. Grug Digital.
   Needs horse-shape.js (the boxes). In a browser: window.HorseLayout; in Node: require('./horse-layout.js'). README.md beside this file.
   It lets paint run on over every seam: ask for the place of a pixel on the horse, not for its place on the picture. */
(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(require('./horse-shape.js')); else root.HorseLayout = make(root.HorseShape); })(typeof globalThis !== 'undefined' ? globalThis : this, function (HS) {
'use strict';
var SIZE = 64;                                   // model pixels: the picture is 64x64 at x8, 128x128 at x16

/* u runs along a part, v around it, both in model pixels, so a pattern in u and v wraps over the edges of its box.
   body: u = z, -11 chest to 11 rump (past that on the rump and chest themselves). v = 0 on the spine, 5 to 15 down the side, 20 under the belly.
   neck: u = 0 at the withers to 12 at the head. v = 0 on the crest, 2 to 9 on the side, 11 at the throat.
   head and nose: u = -7 at the nose to 5 at the back of the head. v = 0 on the bridge of the nose, then down the cheek.
   leg: u = 0 at the top to 11 at the ground. v = 0 in the middle of the outer side, 2 to 6 round the front and back, 8 inside. side: 1 the front half, -1 the back half. The four legs share one place.
   tail and mane: u = along the hair from the top, v around it, 0 at the back. */
function flat(id, f, l) {
  var x = l[0], y = l[1], z = l[2], ax = Math.abs(x);
  if (id === 'body') { var g = y + 8; return f === 'top' ? [z + 6, ax] : f === 'bottom' ? [z + 6, 20 - ax] : f === 'front' ? [-16 + ax, 5 + g] : f === 'back' ? [16 - ax, 5 + g] : [z + 6, 5 + g]; }
  if (id === 'neck') { var nx = Math.abs(x + 0.05); return f === 'back' ? [6 - y, nx] : f === 'front' ? [6 - y, 11 - nx] : f === 'top' || f === 'bottom' ? [6 - y, 5] : [6 - y, 7 - z]; }
  if (id === 'head') return f === 'top' ? [z, ax] : f === 'bottom' ? [z, 11 - ax] : f === 'front' || f === 'back' ? [z, 3 + y + 11] : [z, 3 + y + 11];
  if (id === 'nose') return f === 'top' ? [z, ax] : f === 'bottom' ? [z, 9 - ax] : f === 'front' ? [-7 - (y + 11), ax] : [z, 2 + y + 11];
  return [0, 0];
}
/* each(D, fn, boxes): D is 1 for x8, 2 for x16. fn gets, for every pixel of every part:
   tx ty: its place on the picture. id: the part. f: the face (front back right left top bottom; the nose points to the front).
   a b w h: its place on that face and the face's size, in art pixels. x y z: its place on the standing horse in the world. l: the same inside the part.
   u v: see above. side: -1 or 1, the horse's right or left. For legs f 'right' is the outer side and 'left' the inner one, on all four. */
function each(D, fn, boxes) {
  var seen = {};
  (boxes || HS.BOXES).forEach(function (box) {
    if (seen[box.id]) return; seen[box.id] = 1;            // both ears and all four legs share their place
    var j = HS.POSES.stand[box.at];
    HS.faces(box).forEach(function (F) {
      var w = F.r[2] * D, h = F.r[3] * D;
      for (var b = 0; b < h; b++) for (var a = 0; a < w; a++) {
        var s = (a + 0.5) / w, t = (b + 0.5) / h, l = [0, 1, 2].map(function (i) { return F.p[i] + F.u[i] * s + F.v[i] * t; }), p = HS.place(l, j), uv = flat(box.id, F.f, l);
        if (box.id === 'leg') uv = [l[1] - box.o[1], F.f === 'right' ? Math.abs(l[2] - 1) : F.f === 'left' ? 8 - Math.abs(l[2] - 1) : 3 + l[0]];   // the box is x -1 to 3, z -1 to 3
        else if (box.id === 'tail' || box.id === 'mane') uv = [l[1] - box.o[1], F.f === 'back' ? Math.abs(l[0]) : F.f === 'front' ? 6 : box.s[0] / 2 + box.o[2] + box.s[2] - l[2]];
        fn({ tx: F.r[0] * D + a, ty: F.r[1] * D + b, id: box.id, f: F.f, a: a, b: b, w: w, h: h, D: D, l: l, x: p[0], y: p[1], z: p[2], u: uv[0], v: uv[1], side: box.id === 'leg' ? (l[2] < 1 ? 1 : -1) : l[0] < 0 ? -1 : 1 });
      }
    });
  });
}
/* Donkeys and mules: the horse without its ears, with long ones, and two bags once they carry a chest. [template, HORSE-SHAPE.md] Only the places on the picture are sure, not how the ears lean */
var LONG_EARS = [{ id: 'longear', uv: [0, 12], o: [0.5, -17, 4], s: [2, 7, 1], at: 'neck', h: 0 }, { id: 'longear', uv: [0, 12], o: [-2.5, -17, 4], s: [2, 7, 1], at: 'neck', h: 0 }];
var BAGS = [{ id: 'bag', uv: [26, 21], o: [-4, 0, -3], s: [8, 8, 3], at: 'bagL', h: 0 }, { id: 'bag', uv: [26, 21], o: [-4, 0, -3], s: [8, 8, 3], at: 'bagR', h: 0 }];
/* The foal of 26.1 and later: its own boxes and its own places on a 64x64 picture. No mane, and every leg has a place of its own. How its neck leans is not known yet */
var FOAL = {
  BOXES: [{ id: 'body', uv: [0, 13], o: [-4, -3.5, -7], s: [8, 7, 14], at: 'body' }, { id: 'neck', uv: [30, 0], o: [-2, -6, -2], s: [4, 8, 4], at: 'neck' }, { id: 'head', uv: [0, 0], o: [-3, -10, -7], s: [6, 4, 9], at: 'neck' },
    { id: 'ear', n: 1, uv: [0, 4], o: [-3, -12.8, 0.85], s: [2, 3, 1], at: 'neck' }, { id: 'ear', n: 2, uv: [0, 0], o: [1, -12.8, 0.85], s: [2, 3, 1], at: 'neck' },
    { id: 'leg', n: 3, uv: [0, 34], o: [-1.5, -1, -1.5], s: [3, 9, 3], at: 'frontR' }, { id: 'leg', n: 4, left: 1, uv: [12, 34], o: [-1.5, -1, -1.5], s: [3, 9, 3], at: 'frontL' }, { id: 'leg', n: 5, uv: [0, 46], o: [-1.5, -1, -1.5], s: [3, 9, 3], at: 'backR' }, { id: 'leg', n: 6, left: 1, uv: [12, 46], o: [-1.5, -1, -1.5], s: [3, 9, 3], at: 'backL' },
    { id: 'tail', uv: [24, 34], o: [-1.5, -1.5, -1], s: [3, 3, 8], at: 'tail' }],
  POSES: { stand: { body: [0, 12.5, 0, 0], neck: [0, 10, -6, 20 * Math.PI / 180], tail: [0, 11.5, 7, -42.5 * Math.PI / 180], frontR: [-2.4, 16, -5.4, 0], frontL: [2.4, 16, -5.4, 0], backR: [-2.4, 16, 5.4, 0], backL: [2.4, 16, 5.4, 0] } }
};
/* the spot on a grown horse that a spot on the foal stands for: [part, face, place inside the part], so that a foal wears its parent's design */
function grown(box, f, l) {
  var x = l[0], y = l[1], z = l[2], t;
  if (box.id === 'body') return ['body', f, [x * 1.25, (y + 3.5) / 7 * 10 - 8, z * 11 / 7 - 6]];
  if (box.id === 'neck') return ['neck', f, [x, (y + 6) / 8 * 12 - 6, z + 3]];
  if (box.id === 'head') { t = z + 7; return t < 3.5 && f !== 'back' ? ['nose', f, [x * 2 / 3, y - 1, t - 7]] : ['head', f, [x, y - 1, t - 5.5]]; }
  if (box.id === 'ear') return ['ear', f, [x, y - 0.2, 4.5]];
  if (box.id === 'leg') { if (box.left) { x = -x; f = f === 'left' ? 'right' : f === 'right' ? 'left' : f; } return ['leg', f, [(x + 1.5) / 3 * 4 - 1, (y + 1) / 9 * 11 - 1.01, z / 3 * 4 + 1]]; }
  return ['tail', { top: 'back', bottom: 'front', back: 'bottom', front: 'top' }[f] || f, [x, (z + 1) / 8 * 14, -y * 4 / 3]];
}
/* each() for the foal: fn gets the foal's own pixel, and everything else as if it were the grown horse's */
function eachFoal(D, fn) {
  var J = HS.POSES.stand, at = { body: 'body', neck: 'neck', head: 'neck', nose: 'neck', ear: 'neck', leg: 'backR', tail: 'tail' };
  FOAL.BOXES.forEach(function (box) { HS.faces(box).forEach(function (F) { var w = F.r[2] * D, h = F.r[3] * D; for (var b = 0; b < h; b++) for (var a = 0; a < w; a++) {
    var s = (a + 0.5) / w, t = (b + 0.5) / h, g = grown(box, F.f, [0, 1, 2].map(function (i) { return F.p[i] + F.u[i] * s + F.v[i] * t; })), id = g[0], f = g[1], l = g[2], p = HS.place(l, J[at[id]]), uv = flat(id, f, l);
    if (id === 'leg') uv = [l[1] + 1.01, f === 'right' ? Math.abs(l[2] - 1) : f === 'left' ? 8 - Math.abs(l[2] - 1) : 3 + l[0]]; else if (id === 'tail') uv = [l[1], f === 'back' ? Math.abs(l[0]) : f === 'front' ? 6 : 3.5 - l[2]];
    fn({ tx: F.r[0] * D + a, ty: F.r[1] * D + b, id: id, f: f, a: a, b: b, w: w, h: h, D: D, l: l, x: p[0], y: p[1], z: p[2], u: uv[0], v: uv[1], side: id === 'leg' ? (l[2] < 1 ? 1 : -1) : l[0] < 0 ? -1 : 1, young: 1 });
  } }); });
}
/* An even spread of points over the skin of the horse's trunk, neck and head, or of its leg. The same for x8 and x16, since it knows no pixels.
   next: a function that gives chances 0 to 1. gap: least distance between two. Returns [{ x, y, z, u, v, id, f, side, n }]. Legs: x y z are inside the leg. */
function scatter(next, gap, what, tries) {
  var ids = what === 'leg' ? ['leg'] : ['body', 'neck', 'head', 'nose'], F = [], sum = 0, out = [], seen = {}, i, k;
  HS.BOXES.forEach(function (box) { if (ids.indexOf(box.id) < 0 || seen[box.id]) return; seen[box.id] = 1; HS.faces(box).forEach(function (f) { sum += f.r[2] * f.r[3]; F.push({ box: box, f: f, to: sum }); }); });
  for (i = 0; i < (tries || 1400); i++) {
    var at = next() * sum, s = next(), t = next(); k = 0; while (F[k].to < at) k++;
    var f = F[k].f, box = F[k].box, l = [0, 1, 2].map(function (n) { return f.p[n] + f.u[n] * s + f.v[n] * t; }), p = what === 'leg' ? l : HS.place(l, HS.POSES.stand[box.at]), ok = true;
    for (k = 0; k < out.length && ok; k++) { var dx = out[k].x - p[0], dy = out[k].y - p[1], dz = out[k].z - p[2]; if (dx * dx + dy * dy + dz * dz < gap * gap) ok = false; }
    if (ok) { var uv = box.id === 'leg' ? [l[1] - box.o[1], 0] : flat(box.id, f.f, l); out.push({ x: p[0], y: p[1], z: p[2], u: uv[0], v: uv[1], id: box.id, f: f.f, side: l[0] < 0 ? -1 : 1, n: out.length }); }
  }
  return out;
}
return { SIZE: SIZE, ROOM: [55, 0], each: each, eachFoal: eachFoal, scatter: scatter, LONG_EARS: LONG_EARS, BAGS: BAGS, FOAL: FOAL, shape: HS };
});
