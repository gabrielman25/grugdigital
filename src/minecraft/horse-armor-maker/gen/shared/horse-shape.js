/* horse-shape.js: the Minecraft horse's shape and a 3D view of it, for any coat picture and any armor picture. Grug Digital.
   One file, no page, no other scripts. In a browser it is window.HorseShape; in Node, require('./horse-shape.js').
   HORSE-SHAPE.md beside this file says where every number comes from. No game picture is in here. */
(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(); else root.HorseShape = make(); })(typeof globalThis !== 'undefined' ? globalThis : this, function () {
'use strict';
/* ===== The horse's shape and a small painter that draws it =====
   Boxes, texture places and turns are the game's own numbers (HORSE-SHAPE.md says where each was read). y points down, the horse looks along -z,
   the ground is y 24. The picture is 64x64 at x8 and 128x128 at x16. The four legs share one place on it, the left ones mirrored. */
var DEG = Math.PI / 180;
// id: which part, uv: its place on the picture, o: corner, s: width height depth, at: which joint, m: mirrored, g: how far the armor stands out, h: how far the horse itself does
var BOXES = [
  { id: 'body', uv: [0, 32], o: [-5, -8, -17], s: [10, 10, 22], at: 'body', g: 0.05, h: 0.05 },
  { id: 'neck', uv: [0, 35], o: [-2.05, -6, -2], s: [4, 12, 7], at: 'neck', g: 0.05, h: 0.05 },
  { id: 'head', uv: [0, 13], o: [-3, -11, -2], s: [6, 5, 7], at: 'neck', g: 0.1, h: 0 },
  { id: 'nose', uv: [0, 25], o: [-2, -11, -7], s: [4, 5, 5], at: 'neck', g: 0.1, h: 0 },
  { id: 'mane', uv: [56, 36], o: [-1, -11, 5.01], s: [2, 16, 2], at: 'neck', g: 0.1, h: 0 },
  { id: 'ear', uv: [19, 16], o: [0.55, -13, 4], s: [2, 3, 1], at: 'neck', g: -0.001, h: -0.001 },
  { id: 'ear', uv: [19, 16], o: [-2.55, -13, 4], s: [2, 3, 1], at: 'neck', g: -0.001, h: -0.001 },
  { id: 'leg', uv: [48, 21], o: [-1, -1.01, -1], s: [4, 11, 4], at: 'backR', g: 0.1, h: 0 },
  { id: 'leg', uv: [48, 21], o: [-3, -1.01, -1], s: [4, 11, 4], at: 'backL', m: 1, g: 0.1, h: 0 },
  { id: 'leg', uv: [48, 21], o: [-1, -1.01, -1.9], s: [4, 11, 4], at: 'frontR', g: 0.1, h: 0 },
  { id: 'leg', uv: [48, 21], o: [-3, -1.01, -1.9], s: [4, 11, 4], at: 'frontL', m: 1, g: 0.1, h: 0 },
  { id: 'tail', uv: [42, 36], o: [-1.5, 0, -2], s: [3, 14, 4], at: 'tail', g: 0.1, h: 0 }
];
/* The saddle, reins and bridle, on the same picture layout. Up to 1.21.4 they are drawn from the horse's own picture, and from 1.21.5 from a picture of their own. */
var SADDLE = [
  { id: 'saddle', uv: [26, 0], o: [-5, -7, -9], s: [10, 9, 9], at: 'body', g: 0.5, h: 0.5 },
  { id: 'headpiece', uv: [1, 1], o: [-3, -11, -1.9], s: [6, 5, 6], at: 'neck', g: 0.2, h: 0.2 },
  { id: 'noseband', uv: [19, 0], o: [-2, -11, -4], s: [4, 5, 2], at: 'neck', g: 0.2, h: 0.2 },
  { id: 'bit', uv: [29, 5], o: [2, -9, -6], s: [1, 2, 2], at: 'neck', g: 0, h: 0 },
  { id: 'bit', uv: [29, 5], o: [-3, -9, -6], s: [1, 2, 2], at: 'neck', g: 0, h: 0 }
];
// joint: x y z and the turn around x
var N = [0, 3.17, -11.37, 30 * DEG];
var POSES = {
  stand: { body: [0, 11, 6, 0], neck: N, tail: [0, 4, 11, 25 * DEG], backR: [-4, 14, 8, 0], backL: [4, 14, 8, 0], frontR: [-4, 14, -9, 0], frontL: [4, 14, -9, 0] },
  walk: { body: [0, 11, 6, 0], neck: [0, 3.17, -11.37, 34 * DEG], tail: [0, 4, 11, 38 * DEG], backR: [-4, 14, 8, 24 * DEG], backL: [4, 14, 8, -24 * DEG], frontR: [-4, 14, -9, -24 * DEG], frontL: [4, 14, -9, 24 * DEG] }
};
/* The six faces of a box: its place on the picture, its first corner, and which way the picture runs. A mirrored box is the same one seen in a mirror. */
function faces(box, grow) {
  var u = box.uv[0], v = box.uv[1], w = box.s[0], h = box.s[1], d = box.s[2], g = grow || 0, o = [box.o[0] - g, box.o[1] - g, box.o[2] - g], W = w + 2 * g, H = h + 2 * g, L = d + 2 * g;
  function P(a, b, c) { return [o[0] + a * W, o[1] + b * H, o[2] + c * L]; }
  var out = [
    { f: 'front', r: [u + d, v + d, w, h], p: P(0, 0, 0), u: [W, 0, 0], v: [0, H, 0], n: [0, 0, -1] },
    { f: 'back', r: [u + 2 * d + w, v + d, w, h], p: P(1, 0, 1), u: [-W, 0, 0], v: [0, H, 0], n: [0, 0, 1] },
    { f: 'right', r: [u, v + d, d, h], p: P(0, 0, 1), u: [0, 0, -L], v: [0, H, 0], n: [-1, 0, 0] },
    { f: 'left', r: [u + d + w, v + d, d, h], p: P(1, 0, 0), u: [0, 0, L], v: [0, H, 0], n: [1, 0, 0] },
    { f: 'top', r: [u + d, v, w, d], p: P(0, 0, 1), u: [W, 0, 0], v: [0, 0, -L], n: [0, -1, 0] },
    { f: 'bottom', r: [u + d + w, v, w, d], p: P(0, 1, 1), u: [W, 0, 0], v: [0, 0, -L], n: [0, 1, 0] }   // the game runs this one from the far edge too
  ];
  if (box.m) { var mid = 2 * box.o[0] + w; out.forEach(function (F) { F.p = [mid - F.p[0], F.p[1], F.p[2]]; F.u = [-F.u[0], F.u[1], F.u[2]]; F.n = [-F.n[0], F.n[1], F.n[2]]; }); }
  return out;
}
function turn(p, r) { var c = Math.cos(r), s = Math.sin(r); return [p[0], c * p[1] - s * p[2], s * p[1] + c * p[2]]; }
function place(p, j) { var q = turn(p, j[3]); return [q[0] + j[0], q[1] + j[1], q[2] + j[2]]; }
/* The game's two lamps for animals. n is a direction with y down. */
var LL = Math.sqrt(0.04 + 1 + 0.49), L0 = [0.2 / LL, -1 / LL, -0.7 / LL], L1 = [-0.2 / LL, -1 / LL, 0.7 / LL];
function light(n) { var a = Math.max(0, n[0] * L0[0] + n[1] * L0[1] + n[2] * L0[2]), b = Math.max(0, n[0] * L1[0] + n[1] * L1[1] + n[2] * L1[2]); return Math.min(1, 0.4 + 0.6 * (a + b)); }

/* layers: [{ width, height, data, tint: [r,g,b] or null, kind: 'horse', 'armor' or 'saddle' }], later ones on top: the coat, its markings, the armor, the saddle. As in the game, where a layer lies exactly on the one before, it wins.
   view.soft, 0 to 1: how much lighter the shadows are than the game's. No WebGL: every pixel is looked up straight in the texture, so they stay square and see-through ones are cut out. */
function render(layers, view) {
  layers = [].concat(layers);
  var v = Object.assign({ width: 420, height: 380, yaw: 38, pitch: 14, pose: 'stand', x: 0, y: 0 }, view), W = v.width, HH = v.height, S = v.scale || Math.min(W / 43, HH / 41);
  var out = new Uint8ClampedArray(W * HH * 4), zb = new Float32Array(W * HH).fill(1e9), own = new Int8Array(W * HH).fill(-1);
  var cy = Math.cos(v.yaw * DEG), sy = Math.sin(v.yaw * DEG), cp = Math.cos(v.pitch * DEG), sp = Math.sin(v.pitch * DEG), mid = v.mid || [0, 6.6, -2.5], ox = W / 2 + v.x, oy = HH / 2 + v.y, pose = typeof v.pose === 'object' ? v.pose : POSES[v.pose];
  function cam(p) { var x = p[0] - mid[0], y = p[1] - mid[1], z = p[2] - mid[2], X = cy * x + sy * z, Z = -sy * x + cy * z; return [X * S + ox, (cp * y - sp * Z) * S + oy, sp * y + cp * Z]; }
  layers.forEach(function (T, n) {
    var q = T.width / 64;
    (T.kind === 'saddle' ? SADDLE : BOXES).forEach(function (box) {
      var j = pose[box.at];
      faces(box, T.kind === 'armor' ? box.g : box.h).forEach(function (F) {
        var A = cam(place(F.p, j)), B = cam(place([F.p[0] + F.u[0], F.p[1] + F.u[1], F.p[2] + F.u[2]], j)), D = cam(place([F.p[0] + F.v[0], F.p[1] + F.v[1], F.p[2] + F.v[2]], j));
        var ux = B[0] - A[0], uy = B[1] - A[1], uz = B[2] - A[2], vx = D[0] - A[0], vy = D[1] - A[1], vz = D[2] - A[2], det = ux * vy - uy * vx;
        if (Math.abs(det) < 1e-3) return;
        var x0 = Math.max(0, Math.floor(Math.min(A[0], B[0], D[0], B[0] + vx))), x1 = Math.min(W - 1, Math.ceil(Math.max(A[0], B[0], D[0], B[0] + vx)));
        var y0 = Math.max(0, Math.floor(Math.min(A[1], B[1], D[1], B[1] + vy))), y1 = Math.min(HH - 1, Math.ceil(Math.max(A[1], B[1], D[1], B[1] + vy))), k = light(turn(F.n, j[3])); k += (1 - k) * (v.soft || 0);
        for (var y = y0; y <= y1; y++) for (var x = x0; x <= x1; x++) {
          var px = x + 0.5 - A[0], py = y + 0.5 - A[1], a = (px * vy - py * vx) / det, b = (py * ux - px * uy) / det;
          if (a < 0 || a >= 1 || b < 0 || b >= 1) continue;
          var i = y * W + x, z = A[2] + a * uz + b * vz, gap = z - zb[i];
          if (gap > 1e-3 || (gap > -1e-3 && own[i] === n)) continue;
          var t = (Math.min(T.height - 1, (F.r[1] + b * F.r[3]) * q | 0) * T.width + Math.min(T.width - 1, (F.r[0] + a * F.r[2]) * q | 0)) * 4;
          if (T.data[t + 3] < 26) continue;                                              // the game leaves these out too
          var c = T.tint; zb[i] = z; own[i] = n; i *= 4;
          out[i] = T.data[t] * k * (c ? c[0] / 255 : 1); out[i + 1] = T.data[t + 1] * k * (c ? c[1] / 255 : 1); out[i + 2] = T.data[t + 2] * k * (c ? c[2] / 255 : 1); out[i + 3] = 255;
        }
      });
    });
  });
  return { width: W, height: HH, data: out };
}

/* A horse in one flat color, coat, mane, tail and hoofs alike, so that only the armor on it catches the eye. The color is the one of every figure in Pack Shack's catalog. */
var GRAY = [224, 227, 232];
function plain(color) { var c = color || GRAY, d = new Uint8ClampedArray(64 * 64 * 4); for (var i = 0; i < d.length; i += 4) { d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; d[i + 3] = 255; } return { width: 64, height: 64, data: d, kind: 'horse' }; }
/* A PNG file of a picture, as bytes. Not squeezed, so it needs nothing from the browser or Node. */
function png(t) {
  var raw = new Uint8Array((t.width * 4 + 1) * t.height), y, i, k, c, T = [];
  for (y = 0; y < t.height; y++) raw.set(t.data.subarray(y * t.width * 4, (y + 1) * t.width * 4), y * (t.width * 4 + 1) + 1);
  for (i = 0; i < 256; i++) { c = i; for (k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ c >>> 1 : c >>> 1; T[i] = c >>> 0; }
  var out = [137, 80, 78, 71, 13, 10, 26, 10];
  function u32(n) { return [n >>> 24, n >>> 16 & 255, n >>> 8 & 255, n & 255]; }
  function chunk(name, d) { var b = name.split('').map(function (x) { return x.charCodeAt(0); }).concat(d), q = 0xFFFFFFFF; b.forEach(function (x) { q = T[(q ^ x) & 255] ^ q >>> 8; }); out = out.concat(u32(d.length), b, u32((q ^ 0xFFFFFFFF) >>> 0)); }
  var z = [0x78, 1], a = 1, b = 0;
  for (i = 0; i < raw.length; i += 65535) { var n = Math.min(65535, raw.length - i); z.push(i + n >= raw.length ? 1 : 0, n & 255, n >> 8, ~n & 255, ~n >> 8 & 255); for (k = 0; k < n; k++) z.push(raw[i + k]); }
  for (i = 0; i < raw.length; i++) { a = (a + raw[i]) % 65521; b = (b + a) % 65521; }
  chunk('IHDR', u32(t.width).concat(u32(t.height), [8, 6, 0, 0, 0])); chunk('IDAT', z.concat(u32((b * 65536 + a) >>> 0))); chunk('IEND', []);
  return Uint8Array.from(out);
}
/* Between standing (0) and a stride, the other way round below 0: what an animation needs. render takes it as its pose. */
function stride(t) { var o = {}, a = POSES.stand, b = POSES.walk; Object.keys(a).forEach(function (k) { var way = /neck|tail/.test(k) ? Math.abs(t) : t; o[k] = a[k].slice(0, 3).concat(a[k][3] + (b[k][3] - a[k][3]) * way); }); return o; }
return { version: '1.2.0', stride: stride, BOXES: BOXES, SADDLE: SADDLE, POSES: POSES, faces: faces, turn: turn, place: place, light: light, render: render, GRAY: GRAY, plain: plain, png: png };
});
