/* wolf-pets.js: draws Minecraft wolf pictures that turn a pet wolf into another animal. Grug Digital.
   One file, no page, no other scripts. In a browser it is window.WolfPets; in Node, require('./wolf-pets.js').
   How to call it: README.md beside this file. Every picture is drawn by this code; nothing is taken from the game. */
(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make({}); else root.WolfPets = make({}); })(typeof globalThis !== 'undefined' ? globalThis : this, function (PM) {
'use strict';
/* ===== 1. The wolf's shape, its two poses, and a small painter that draws it.
   Boxes, texture places and turns are the game's own numbers (Java 1.20.1). y points down, the wolf looks along -z.
   No WebGL: every pixel is looked up straight in the texture, so they stay square and see-through ones are cut out. */
(function (PM) {
  'use strict';
  var H = Math.PI / 2;
  // id: which picture part, uv: its place on the 64x32 picture, o: corner, s: width height depth, at: which joint
  var BOXES = [
    { id: 'head', uv: [0, 0], o: [-2, -3, -2], s: [6, 6, 4], at: 'head' },
    { id: 'ear', uv: [16, 14], o: [-2, -5, 0], s: [2, 2, 1], at: 'head' },
    { id: 'ear', uv: [16, 14], o: [2, -5, 0], s: [2, 2, 1], at: 'head' },
    { id: 'nose', uv: [0, 10], o: [-0.5, -0.02, -5], s: [3, 3, 4], at: 'head' },
    { id: 'body', uv: [18, 14], o: [-3, -2, -3], s: [6, 9, 6], at: 'body' },
    { id: 'mane', uv: [21, 0], o: [-3, -3, -3], s: [8, 6, 7], at: 'mane' },
    { id: 'leg', uv: [0, 18], o: [0, 0, -1], s: [2, 8, 2], at: 'backR' },
    { id: 'leg', uv: [0, 18], o: [0, 0, -1], s: [2, 8, 2], at: 'backL' },
    { id: 'leg', uv: [0, 18], o: [0, 0, -1], s: [2, 8, 2], at: 'frontR' },
    { id: 'leg', uv: [0, 18], o: [0, 0, -1], s: [2, 8, 2], at: 'frontL' },
    { id: 'tail', uv: [9, 18], o: [0, 0, -1], s: [2, 8, 2], at: 'tail' }
  ];
  // joint: x y z and the turn around x. A tame wolf at full health holds its tail out straight (0.55 pi).
  var TAIL = 0.55 * Math.PI;
  var POSES = {
    stand: { head: [-1, 13.5, -7, 0], body: [0, 14, 2, H], mane: [-1, 14, -3, H], tail: [-1, 12, 8, TAIL],
      backR: [-2.5, 16, 7, 0], backL: [0.5, 16, 7, 0], frontR: [-2.5, 16, -4, 0], frontL: [0.5, 16, -4, 0] },
    sit: { head: [-1, 13.5, -7, 0], body: [0, 18, 0, Math.PI / 4], mane: [-1, 16, -3, 0.4 * Math.PI], tail: [-1, 21, 6, TAIL],
      backR: [-2.5, 22.7, 2, 1.5 * Math.PI], backL: [0.5, 22.7, 2, 1.5 * Math.PI], frontR: [-2.49, 17, -4, 1.85 * Math.PI], frontL: [0.51, 17, -4, 1.85 * Math.PI] }
  };

  /* The six faces of a box: where each sits on the picture, its first corner, and which way the picture runs.
     "top" and "bottom" are the box's own; the body and mane lie on their side, so there "back" is the animal's back. */
  function faces(box, grow) {   // grow: how far each side sticks out, as armor does
    var u = box.uv[0], v = box.uv[1], w = box.s[0], h = box.s[1], d = box.s[2], g = grow || 0, o = [box.o[0] - g, box.o[1] - g, box.o[2] - g], W = w + 2 * g, H = h + 2 * g, L = d + 2 * g;
    function P(a, b, c) { return [o[0] + a * W, o[1] + b * H, o[2] + c * L]; }
    return [
      { f: 'front', r: [u + d, v + d, w, h], p: P(0, 0, 0), u: [W, 0, 0], v: [0, H, 0], n: [0, 0, -1] },
      { f: 'back', r: [u + 2 * d + w, v + d, w, h], p: P(1, 0, 1), u: [-W, 0, 0], v: [0, H, 0], n: [0, 0, 1] },
      { f: 'right', r: [u, v + d, d, h], p: P(0, 0, 1), u: [0, 0, -L], v: [0, H, 0], n: [-1, 0, 0] },
      { f: 'left', r: [u + d + w, v + d, d, h], p: P(1, 0, 0), u: [0, 0, L], v: [0, H, 0], n: [1, 0, 0] },
      { f: 'top', r: [u + d, v, w, d], p: P(0, 0, 1), u: [W, 0, 0], v: [0, 0, -L], n: [0, -1, 0] },
      { f: 'bottom', r: [u + d + w, v, w, d], p: P(0, 1, 1), u: [W, 0, 0], v: [0, 0, -L], n: [0, 1, 0] }  // the game runs this one from the far edge too
    ];
  }
  function turn(p, r) { var c = Math.cos(r), s = Math.sin(r); return [p[0], c * p[1] - s * p[2], s * p[1] + c * p[2]]; }
  function place(p, j) { var q = turn(p, j[3]); return [q[0] + j[0], q[1] + j[1], q[2] + j[2]]; }

  /* The game's two lamps for animals. n is a direction with y down. */
  var L = Math.sqrt(0.04 + 1 + 0.49), L0 = [0.2 / L, -1 / L, -0.7 / L], L1 = [-0.2 / L, -1 / L, 0.7 / L];
  function light(n) {
    var a = Math.max(0, n[0] * L0[0] + n[1] * L0[1] + n[2] * L0[2]), b = Math.max(0, n[0] * L1[0] + n[1] * L1[1] + n[2] * L1[2]);
    return Math.min(1, 0.4 + 0.6 * (a + b));
  }

  /* Draw. layers: [{ w, h, px (RGBA), tint: [r,g,b] or null }], later ones on top. Returns RGBA pixels, clear where nothing is.
     view: { yaw, pitch (degrees), scale (screen pixels for one model pixel), pose, cx, cy } */
  function draw(layers, view, W, HH, map) {   // map: takes down which pixel of the lowest layer each spot shows (from 1, 0 where another layer covers it) and how lit it is
    var out = new Uint8ClampedArray(W * HH * 4), zb = new Float32Array(W * HH).fill(1e9);
    var ya = view.yaw * Math.PI / 180, pi = view.pitch * Math.PI / 180, S = view.scale;
    var cy = Math.cos(ya), sy = Math.sin(ya), cp = Math.cos(pi), sp = Math.sin(pi), mid = view.mid || [0, 17, 0];
    var ox = W / 2 + (view.cx || 0), oy = HH / 2 + (view.cy || 0), body = view.model || PM.model, pose = body.POSES[view.pose || 'stand'];
    function cam(p) {
      var x = p[0] - mid[0], y = p[1] - mid[1], z = p[2] - mid[2], X = cy * x + sy * z, Z = -sy * x + cy * z;
      return [X * S + ox, (cp * y - sp * Z) * S + oy, sp * y + cp * Z];
    }
    var sizes = layers.map(function (l) { return l.grow || 0; }).filter(function (g, i, a) { return a.indexOf(g) === i; });
    sizes.forEach(function (grow) {
    var on = layers.filter(function (l) { return (l.grow || 0) === grow; });
    body.BOXES.forEach(function (box) {
      var j = pose[box.at];
      faces(box, grow).forEach(function (F) {
        var A = cam(place(F.p, j)), B = cam(place([F.p[0] + F.u[0], F.p[1] + F.u[1], F.p[2] + F.u[2]], j)), D = cam(place([F.p[0] + F.v[0], F.p[1] + F.v[1], F.p[2] + F.v[2]], j));
        var ux = B[0] - A[0], uy = B[1] - A[1], uz = B[2] - A[2], vx = D[0] - A[0], vy = D[1] - A[1], vz = D[2] - A[2], det = ux * vy - uy * vx;
        if (Math.abs(det) < 1e-3) return;
        var x0 = Math.max(0, Math.floor(Math.min(A[0], B[0], D[0], B[0] + vx))), x1 = Math.min(W - 1, Math.ceil(Math.max(A[0], B[0], D[0], B[0] + vx)));
        var y0 = Math.max(0, Math.floor(Math.min(A[1], B[1], D[1], B[1] + vy))), y1 = Math.min(HH - 1, Math.ceil(Math.max(A[1], B[1], D[1], B[1] + vy)));
        var k = light(turn(F.n, j[3]));
        for (var y = y0; y <= y1; y++) for (var x = x0; x <= x1; x++) {
          var px = x + 0.5 - A[0], py = y + 0.5 - A[1], a = (px * vy - py * vx) / det, b = (py * ux - px * uy) / det;
          if (a < 0 || a >= 1 || b < 0 || b >= 1) continue;
          var i = y * W + x, z = A[2] + a * uz + b * vz;
          if (z >= zb[i] - 1e-3) continue;   // where two faces lie in one plane the first stays, so they don't speckle
          var left = 1, seen = 0, r = 0, g = 0, bl = 0;                                      // from the top layer down, until one is solid
          for (var l = on.length - 1; l >= 0 && left > 0; l--) {
            var T = on[l], q = T.w / 64, t = (Math.min(T.h - 1, (F.r[1] + b * F.r[3]) * q | 0) * T.w + Math.min(T.w - 1, (F.r[0] + a * F.r[2]) * q | 0)) * 4, al = T.px[t + 3];
            if (al < 26) continue;
            var c = T.tint, m = left * k * (al / 255); r += T.px[t] * m * (c ? c[0] / 255 : 1); g += T.px[t + 1] * m * (c ? c[1] / 255 : 1); bl += T.px[t + 2] * m * (c ? c[2] / 255 : 1); if (l === 0 && left === 1 && al === 255 && !grow) seen = t / 4 + 1; left = al === 255 ? 0 : left * (1 - al / 255);
          }
          if (left === 1) continue; if (map && (left === 0 || !map.at[i])) { map.at[i] = seen; map.lit[i] = k; } else if (map) map.at[i] = 0;
          i *= 4; if (left > 0) { r += out[i] * left; g += out[i + 1] * left; bl += out[i + 2] * left; }
          out[i] = r; out[i + 1] = g; out[i + 2] = bl; out[i + 3] = 255; zb[i / 4] = z;
        }
      });
    });
    });
    return out;
  }
  PM.model = { BOXES: BOXES, POSES: POSES, faces: faces, place: place, turn: turn, draw: draw };
})(PM);

/* ===== 2. The painter. A coat says which material a spot has; this shades it.
   A pixel's tone comes from where it sits on the animal (lit back, dark belly, shadow behind the ruff) and from tufts of fur
   that run away from the nose, so nothing is plain noise. */
(function (PM) {
  'use strict';
  /* ---- chance that repeats: the same seed gives the same pet ---- */
  function rng(seed) { var a = seed >>> 0; return function () { a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function hash(a, b, c) { var h = Math.imul(a | 0, 374761393) + Math.imul(b | 0, 668265263) + Math.imul(c | 0, 1274126177) | 0; h = Math.imul(h ^ h >>> 13, 1103515245); h = Math.imul(h ^ h >>> 16, 2246822519); return ((h ^ h >>> 15) >>> 0) / 4294967296; }
  function smooth(t) { return t * t * (3 - 2 * t); }
  function noise3(x, y, z, s) {
    var X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z), a = smooth(x - X), b = smooth(y - Y), c = smooth(z - Z), r = 0;
    for (var i = 0; i < 8; i++) r += hash(X + (i & 1), Y + (i >> 1 & 1), (Z + (i >> 2)) * 57 + s) * ((i & 1) ? a : 1 - a) * ((i >> 1 & 1) ? b : 1 - b) * ((i >> 2) ? c : 1 - c);
    return r;
  }

  /* ---- colours: seven tones of each, shadows a little cooler and richer, lights a little warmer ---- */
  function hex(h) { var n = parseInt(h.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; }
  function lin(v) { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }
  function gam(v) { v = Math.max(0, Math.min(1, v)); return Math.round(255 * (v <= 0.0031308 ? v * 12.92 : 1.055 * Math.pow(v, 1 / 2.4) - 0.055)); }
  function lab(c) {
    var r = lin(c[0]), g = lin(c[1]), b = lin(c[2]);
    var l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b), m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b), s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
    return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s];
  }
  function rgb(o) {
    var l = Math.pow(o[0] + 0.3963377774 * o[1] + 0.2158037573 * o[2], 3), m = Math.pow(o[0] - 0.1055613458 * o[1] - 0.0638541728 * o[2], 3), s = Math.pow(o[0] - 0.0894841775 * o[1] - 1.291485548 * o[2], 3);
    return [gam(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s), gam(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s), gam(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s)];
  }
  function ramp(h, step) {
    var o = lab(hex(h)), k = step || 0.048, out = [];
    for (var t = -4; t <= 3; t++) out.push(rgb([o[0] + t * k * (o[0] < 0.4 ? 0.7 : 1), o[1] + (t < 0 ? -t * 0.0035 : -t * 0.002), (o[2] + t * 0.005) * (t > 0 ? 1 - t * 0.04 : 1)]));
    return out;   // out[4] is the colour itself
  }

  /* ---- walk every art pixel of every part. D: art pixels in one model pixel, 1 for 8x (the game's own size) and 2 for 16x.
     a b w h: its place on that face, in art pixels. p: its place on the standing animal, in model pixels. For the trunk (mane and body):
     k: up, side, belly, front, rear. sg: which side. z: 0 at the front of the ruff, 15 at the rump. y: 0 at the ruff's top, 7 at the belly.
     s: how far from the spine, over the edge and down the side. All in model pixels, so a pattern runs on over every seam. ---- */
  function each(D, fn, model) {
    var seen = {}, mo = model || PM.model, trunk = model ? model.trunk : { body: [6, 10, 3], mane: [6, 10, 4] };
    mo.BOXES.forEach(function (box) {
      if (seen[box.id]) return; seen[box.id] = 1;
      PM.model.faces(box).forEach(function (F) {
        var w = F.r[2] * D, h = F.r[3] * D;
        for (var b = 0; b < h; b++) for (var a = 0; a < w; a++) {
          var ta = (a + 0.5) / w, tb = (b + 0.5) / h, l = [0, 1, 2].map(function (i) { return F.p[i] + F.u[i] * ta + F.v[i] * tb; });
          var p = PM.model.place(l, mo.POSES.stand[box.at]);
          var c = { D: D, part: box.id, f: F.f, a: a, b: b, w: w, h: h, p: p, X: F.r[0] * D + a, Y: F.r[1] * D + b };
          c.half = a < w / 2 ? a : w - 1 - a;                       // 0 at the outside, up to the middle
          c.fz = F.f === 'right' ? w - 1 - a : a;                    // on a side: 0 at the face
          c.side = F.f === 'left' || F.f === 'right';
          if (trunk[box.id]) {
            c.hw = trunk[box.id][2]; var top = box.id === 'mane' ? 0 : 1;
            c.k = { back: 'up', front: 'belly', right: 'side', left: 'side', top: 'front', bottom: 'rear' }[F.f];
            c.z = p[2] + trunk[box.id][0]; c.y = p[1] - trunk[box.id][1]; c.x = p[0]; c.sg = p[0] < 0 ? -1 : 1;
            c.s = c.k === 'up' ? Math.abs(p[0]) : c.k === 'side' ? (model ? c.hw : 4) + c.y : c.k === 'belly' ? (model ? 10 : 15) - Math.abs(p[0]) : Math.max(Math.abs(p[0]), c.y + 1);
          }
          fn(c);
        }
      });
    });
  }

  /* ---- which way the fur lies: along (away from the nose) and across, in art pixels ---- */
  function lie(c) {
    var D = c.D;
    switch (c.part) {
      case 'body': case 'mane':
        var zp = Math.floor(c.z * D), xp = Math.floor(c.x * D);
        if (c.k === 'up') return [zp, xp];
        if (c.k === 'side') return [zp + (Math.floor(c.y * D) >> 2), Math.floor(c.y * D) + 40 * c.sg];
        if (c.k === 'belly') return [zp, xp + 200];
        return [Math.floor(c.y * D), xp + 300];
      case 'head': return c.f === 'top' ? [c.h - 1 - c.b, c.a + 400] : c.side ? [c.fz + (c.b >> 2), c.b + 440 + (c.f === 'left' ? 30 : 0)] : [c.b, c.a + 500];
      case 'nose': return c.f === 'top' ? [c.h - 1 - c.b, c.a + 600] : [c.fz, c.b + 640];
      case 'leg': return [c.b, c.a + 700 + 9 * 'frblt'.indexOf(c.f[0])];
      case 'tail': return [c.b, c.a + 800 + 9 * 'frblt'.indexOf(c.f[0])];
      default: return [c.b, c.a + 900];
    }
  }
  /* ---- light and shadow from the shape, in tones ---- */
  function form(c) {
    var t, y = (c.b + 0.5) / c.D, d = c.half / c.D, fz = (c.fz + 0.5) / c.D;   // model pixels from the top of the face, and from its outside
    switch (c.part) {
      case 'mane': case 'body':
        if (c.k === 'up') t = 0.7 - (c.s < 0.55 ? 0.45 : 0) + (c.s > c.hw - 0.6 ? 0.3 : 0);
        else if (c.k === 'side') t = 1.15 - 0.29 * c.y - (c.y > 6 ? 0.3 : 0);
        else if (c.k === 'belly') t = -1.3;
        else t = 0.8 - 0.28 * c.y;
        if (c.part === 'body' && c.k !== 'front') {
          if (c.z < 6.6) t -= 1.2; else if (c.z < 7.2) t -= 0.5;                                     // under the ruff's edge
          if (c.k === 'side') { if (c.z > 10.4 && c.z < 11.2 && c.y > 2.5) t -= 0.7; else if (c.z > 11.2 && c.z < 14 && c.y > 1.8 && c.y < 5.6) t += 0.55; }   // flank crease, thigh
          if (c.k === 'side' && c.z > 14.2) t -= 0.35;
        }
        if (c.part === 'mane' && c.k === 'side') { if (c.z > 1.6 && c.z < 4.6 && c.y > 1.6 && c.y < 5) t += 0.4; if (c.z > 5.4) t += 0.25; }   // the shoulder
        return t;
      case 'head':
        if (c.f === 'top') return 0.7 - (c.half === 0 ? 0.2 : 0);
        if (c.f === 'front') return 0.5 - y * 0.2 - (y > 3 && d > 1 ? 1 : 0) - (y > 5 ? 0.4 : 0);
        if (c.f === 'bottom') return -1.5; if (c.f === 'back') return -0.8;
        return 0.65 - y * 0.3 - (fz > 3 ? 0.7 : 0);
      case 'nose':
        if (c.f === 'top') return 0.55 - (y < 0.6 ? 0.8 : 0) - (c.half === 0 ? 0.3 : 0);
        if (c.f === 'bottom') return -1.7;
        return c.f === 'front' ? 0.3 - y * 0.35 : 0.2 - y * 0.5 - (fz > 3 ? 0.7 : 0);
      case 'ear': return c.f === 'top' ? 0.5 : 0.2 - (y > 1 ? 0.7 : 0);
      case 'leg': return (y < 1 ? -1.3 : y < 2 ? -0.6 : 0.15) + (y > 6.4 && y < 7.4 ? 0.35 : 0) - (y > 7.4 ? 0.5 : 0) - (c.f === 'back' ? 0.5 : 0) - (y > 3.6 && y < 4.6 ? 0.3 : 0);
      case 'tail': return (c.f === 'back' ? 0.6 : c.f === 'front' ? -1 : 0) - (y < 1 ? 0.8 : 0);
    }
    return 0;
  }
  /* ---- tufts: short strokes, each with a lit root and a darker tip ---- */
  function fur(c, seed, long) {
    var D = c.D, g = lie(c), col = g[1], base = (D === 2 ? 3 : 2) * (long || 1), len = base + (hash(col, 8, seed) > 0.6 ? 1 : 0), al = g[0] + Math.floor(hash(col, 7, seed) * 5), st = Math.floor(al / len), at = al - st * len;
    var r = hash(col, st, seed), clump = noise3(g[0] / (3.4 * D * (long || 1)), col / (2.4 * D), 0.5, seed + 3) - 0.5, t = (r - 0.5) * 0.8 + clump * 1.5;
    if (r > 0.7 && at === len - 1) t -= 0.8; else if (r < 0.22 && at === 0) t += 0.7;
    return t;
  }
  /* a wobble for the edge of a marking: the same along one tuft, so edges break up like fur */
  function rag(c, seed) { var g = lie(c); return hash(g[1], Math.floor((g[0] + (g[1] & 1)) / (c.D + 1)), seed + 11) - 0.5; }
  /* how much of a pixel a marking covers: none, half or all. in: model pixels inside its edge */
  function cover(inside, D) { var v = inside * D + 0.5; return v < 0.28 ? 0 : v < 0.72 ? 0.5 : 1; }

  /* Paint a coat. pal: { letter: '#hex' }. at(ctx) gives { m: letter, o: tones lighter or darker, over: [[letter, cover, tones], ...] }, or null for see-through. */
  function W2(D) { return 2048 * D * D; }
  function paint(coat, D) {   // glow: letters that glow. With it the picture also says how much each pixel glows, and where in the wave it is
    var glows = coat.glow, gl = glows && new Uint8Array(W2(D)), pl = glows && new Float32Array(W2(D)), W = 64 * D, HH = 32 * D, px = new Uint8ClampedArray(W * HH * 4), labs = {}, seed = coat.seed || 1, flat = coat.flat || '';
    Object.keys(coat.pal).forEach(function (k) { labs[k] = ramp(coat.pal[k], coat.step).map(lab); });
    function tone(m, t) { return labs[m][Math.max(0, Math.min(7, Math.round(t) + 4))]; }
    each(D, function (c) {
      var r = coat.at(c); if (!r) return;
      var t = (coat.shape || form)(c) * (coat.form == null ? 1 : coat.form) + fur(c, seed, r.long) * (coat.fur == null ? 1 : coat.fur) * (D === 1 ? 0.85 : 1), col = flat.indexOf(r.m) >= 0 ? tone(r.m, r.o || 0) : tone(r.m, t + (r.o || 0)), g = 0;
      (r.over || []).forEach(function (o) {
        if (!o[1]) return;
        var q = flat.indexOf(o[0]) >= 0 ? tone(o[0], o[2] || 0) : tone(o[0], t * 0.8 + (o[2] || 0));
        col = o[1] >= 1 ? q : [0, 1, 2].map(function (i) { return col[i] + (q[i] - col[i]) * o[1]; }); if (glows) { var a = Math.min(1, o[1]); g += ((glows.indexOf(o[0]) >= 0 ? 1 : 0) - g) * a; }
      });
      col = rgb(col); var i = (c.Y * W + c.X) * 4;
      px[i] = col[0]; px[i + 1] = col[1]; px[i + 2] = col[2]; px[i + 3] = 255; if (glows) { gl[i / 4] = flat.indexOf(r.m) >= 0 ? 0 : g * 255; pl[i / 4] = coat.place(c); }
    }, coat.model);
    return { w: W, h: HH, px: px, glow: gl, place: pl };
  }
  /* a colour moved a little: lighter or darker, richer or greyer, warmer or cooler */
  function shift(h, l, ch, hue) {
    var o = lab(hex(h)), k = 1 + ch, c = Math.cos(hue), s = Math.sin(hue), q = rgb([o[0] + l, (o[1] * c - o[2] * s) * k, (o[1] * s + o[2] * c) * k]);
    return '#' + q.map(function (v) { return (v + 256).toString(16).slice(1); }).join('');
  }
  function mix(a, b, t) { var x = lab(hex(a)), y = lab(hex(b)); return '#' + rgb([0, 1, 2].map(function (i) { return x[i] + (y[i] - x[i]) * t; })).map(function (v) { return (v + 256).toString(16).slice(1); }).join(''); }
  function light(h) { return lab(hex(h))[0]; }
  PM.paint = { light: light, mix: mix, rng: rng, hash: hash, noise3: noise3, hex: hex, shift: shift, each: each, lie: lie, rag: rag, cover: cover, paint: paint };
})(PM);

/* ===== 3. The animals =====
   Everything is drawn for the wolf's boxes, by hand where it shows most (faces) and by rule on the body.
   8x and 16x have faces of their own: neither is a shrunk or blown up copy of the other.

   Letters in the drawings:  . fur   b lit fur   B shaded fur   w light fur   W light fur in shade   v half light
   k dark marking   K half dark   q half dark over light   s second colour   S half of it   d second colour in shade
   e iris   p pupil   r dark rim   g glint   n nose   m mouth line   M mouth line on the second colour   _ see-through
   Fronts and tops are drawn as their left half, from the outside to the middle. Sides start at the face. Tops start at the back. */
(function (PM) {
  'use strict';
  var P = PM.paint, cover = P.cover, rag = P.rag, hash = P.hash;
  var LET = {
    '.': { m: 'b' }, b: { m: 'b', o: 1 }, B: { m: 'b', o: -1.2 }, w: { m: 'w' }, W: { m: 'w', o: -1.3 }, v: { m: 'b', over: [['w', 0.5]] },
    k: { m: 'k' }, K: { m: 'b', over: [['k', 0.5]] }, q: { m: 'w', over: [['k', 0.5]] }, s: { m: 's' }, S: { m: 'b', over: [['s', 0.5]] }, d: { m: 's', o: -1.3 },
    e: { m: 'e' }, p: { m: 'p' }, r: { m: 'r' }, g: { m: 'g' }, n: { m: 'n' }, N: { m: 'n', o: -1 }, m: { m: 'w', over: [['r', 0.75]] }, M: { m: 's', over: [['r', 0.6]] }, h: { m: 'h' }, H: { m: 'h', o: -1.6 }
  };
  function letter(ch) { return ch === '_' ? null : LET[ch] || LET['.']; }
  function read(map, row, col) { var r = map[Math.min(map.length - 1, row)]; return letter(r[Math.min(r.length - 1, col)]); }
  /* Closed eyes. A lid takes the coat's colour from above the eye, and its lower edge is a dark line; at 8x an eye is one pixel, so there the lid is just a shade darker */
  function eyeAt(map, row, col) { var r = map[row], ch = r && r[Math.min(r.length - 1, col)]; return ch === 'e' || ch === 'p' || ch === 'g'; }
  function readShut(map, row, col, D) {
    var rim = map[row] && map[row][Math.min(map[row].length - 1, col)] === 'r' && eyeAt(map, row + 1, col); if (!eyeAt(map, row, col) && !rim) return read(map, row, col);
    if (D === 2 && !rim && !eyeAt(map, row + 1, col) && (map[row + 1] || '')[col] !== 'r') return letter('r');
    for (var i = row - 1; i >= 0; i--) if ('eprgn'.indexOf(map[i][Math.min(map[i].length - 1, col)]) < 0) break; var L = i < 0 ? letter('.') : read(map, i, col);
    return { m: L.m, o: (L.o || 0) - (D === 1 ? 2 : 0.8), over: (L.over || []).slice() };
  }
  function lidded(art, c, D) {   // the same for eyes that sit on the ears
    function eye(b) { if (b >= c.h) return false; var q = Object.create(c); q.b = b; var L = art(q, D); return L && 'epr'.indexOf(L.m) >= 0; }
    var L = art(c, D); if (!L || c.f === 'top' || 'epr'.indexOf(L.m) < 0) return L; return eye(c.b + 1) ? { m: 'b', o: -0.4 } : D === 2 ? letter('r') : { m: 'b', o: -2 };
  }
  function turnOf(c) { return 9 * 'frbl'.indexOf(c.f[0]); }

  /* ---- body patterns, in model pixels ---- */
  // light underside with a ragged edge that starts y0 below the back
  function under(c, seed, y0, to) { return [to || 'w', c.k === 'belly' ? 1 : cover((c.y - y0 + rag(c, seed) * 1.5) * 0.7, c.D)]; }

  /* Stripes that start at the spine or the belly, lean, thin out, break and fork. */
  function stripes(seed, D, o) {
    var R = P.rng(seed), list = [];
    [-1, 1].forEach(function (sg) {
      var z = 0.4 + R() * 0.8;
      while (z < 15) {
        var gap = o.gap * (0.8 + R() * 0.45), lean = (R() - 0.35) * 0.16, wob = R() * 6, amp = 0.15 + R() * 0.35, end = 7.5 + R() * 3, w = o.wide * (0.8 + R() * 0.45);
        list.push({ sg: sg, z: z, a: R() < 0.8 ? -1 : 1.2, e: end, w: w, lean: lean, wob: wob, amp: amp, cut: o.dash ? 1.4 + R() * 3.4 : R() < o.broken ? 4.6 + R() * 1.6 : 99 });
        if (R() < o.fork) list.push({ sg: sg, z: z + 0.25, a: 3.6 + R(), e: end + 0.6, w: w * 0.75, lean: lean + 0.2 + R() * 0.12, from: 3.6, wob: wob, amp: amp, cut: 99 });
        if (R() < o.up) list.push({ sg: sg, z: z + gap * (0.42 + R() * 0.16), a: 8 + R() * 1.2, e: 12.5, w: w * 0.75, lean: lean * 0.6, wob: wob + 2, amp: amp, cut: 99, up: 1 });   // from the belly up
        z += gap;
      }
    });
    return function (c) {
      var best = 0;
      for (var i = 0; i < list.length; i++) {
        var q = list[i]; if (q.sg !== c.sg && (c.s > 0.8 || c.k !== 'up') || c.s < q.a || c.s > q.e) continue;
        var t = (c.s - q.a) / (q.e - q.a), w = q.w * (q.up ? Math.pow(t, 0.7) : Math.pow(Math.max(0, 1 - Math.pow(Math.abs(t * 2 - 0.75) / 1.25, 2.4)), 0.8)), cut = o.dash ? Math.abs((c.s - q.cut + 34) % 3.6 - 1.8) - 0.5 : Math.abs(c.s - q.cut) - 0.55;
        if (cut < 0) continue;
        var zc = q.z + (c.s - (q.from || 0)) * q.lean + q.amp * Math.sin(c.s * 0.8 + q.wob);
        best = Math.max(best, cover(w / 2 - Math.abs(c.z - zc) + rag(c, seed) * 0.16, D));
      }
      return best;
    };
  }

  /* Spots, stamped on the hide as if it were laid flat, so they fold over the back's edge. stamps: rows of k (dark), K (half), s (centre). */
  function spots(seed, D, o) {
    var R = P.rng(seed), map = {}, row = 0;
    function put(z, u) {
      var set = R() < (o.small || 0) ? o.little : o.stamps, t = set[Math.floor(R() * set.length)], fx = R() < 0.5, fy = R() < 0.5, sw = D === 1 && R() < 0.3;
      t.forEach(function (line, j) { for (var i = 0; i < line.length; i++) { var ch = line[i]; if (ch === '.') continue; var x = fx ? line.length - 1 - i : i, y = fy ? t.length - 1 - j : j, key = sw ? (z + y) + ',' + (u + x) : (z + x) + ',' + (u + y); if (!map[key] || ch !== 's') map[key] = ch; } });
    }
    for (var u = -12 * D; u < 12 * D; u += o.du) { row++; for (var z = (row % 2 ? 0 : o.dz / 2) - 1; z < 15 * D; z += o.dz) if (R() > (o.skip || 0)) put(Math.round(z + (R() - 0.5) * o.jit), Math.round(u + (R() - 0.5) * o.jit)); }
    return function (c) { return map[Math.floor(c.z * D + 0.01) + ',' + Math.floor((c.k === 'up' ? c.x : c.sg * c.s) * D + 0.01)]; };
  }
  var ROSE = { 2: { stamps: [['.kkK.', 'kssk', 'kssk.', '.K.k.'], ['.kk..', 'kssk.', 'KsssK', '.kk.'], ['kkK.', 'kssk', '.ssk', 'kk..'], ['.kk.', 'ksss', 'kssk', '.kK.']], little: [['kk', 'K.'], ['k', 'k'], ['kK']], big: [['.kkk.', 'ksssk', 'kss.k', '.sssk', '.kk.K'], ['.kkK..', 'kssskk', 'ksss.k', '.kss.', '.k.kk'], ['kkk.', 'ksskk', '.sssk', 'kss.k', '.kkK']] },
    1: { stamps: [['kk', 'ks'], ['ks', '.k'], ['.k.', 'ksk'], ['kK', 'sk']], little: [['k'], ['K'], ['kK']], big: [['.kk', 'ksk', 'k.k'], ['kk.', 'ksk', '.kk']] } };
  var BLOT = { 2: { stamps: [['Kk', 'kk'], ['kk.', 'Kkk'], ['kk', 'kK'], ['.k', 'kk', 'K.']], little: [['k'], ['kK'], ['K', 'k']] }, 1: { stamps: [['k'], ['kK'], ['k']], little: [['K']] } };
  /* Big soft-edged patches that run on over every edge. */
  function patches(seed, D, size, share) { return function (c) { var n = P.noise3((c.x + 20) / size, c.y / size, (c.z + 9) / size, seed) * 0.75 + P.noise3((c.x + 20) / size * 2.1, c.y / size * 2.1, c.z / size * 2.1, seed + 5) * 0.25; return cover((n - 1 + share) * size * 1.6 + rag(c, seed) * 0.3, D); }; }

  function rings(c, seed, at, half, m) {   // dark rings round a leg or tail: at: how far down each one sits
    var y = (c.b + 0.5) / c.D, turn = (c.a / c.w - 0.5) * 0.4 + (hash((c.a >> 1) + turnOf(c), 3, seed) - 0.5) * 0.3, best = 0;
    for (var i = 0; i < at.length; i++) { if (half && c.f === (i & 1 ? 'front' : 'back') && c.half > 0) continue; best = Math.max(best, cover((m || 0.55) / 1.6 - Math.abs(y - at[i] - turn), c.D)); }
    return best;
  }
  function dip(c, seed, y0) { return cover(((c.b + 0.5) / c.D - y0 + (hash(c.a + turnOf(c), 5, seed) - 0.5) * 1.6), c.D); }   // the lower end of a leg or tail, ragged

  /* ---- outlines, cut with see-through pixels ----
     Both ears share one picture and it isn't mirrored, so an ear or horn has to be the same on its left and right. */
  var EAR = {   // the front at 16x, four across and four down; at 8x there are only two by two, so they stay square
    square: ['xxxx', 'xxxx', 'xxxx', 'xxxx'], round: ['_xx_', 'xxxx', 'xxxx', 'xxxx'], point: ['_xx_', '_xx_', 'xxxx', 'xxxx'], horn: ['_xx_', '_xx_', 'xxxx', 'xxxx'], pin: ['_xx_', '_xx_', '_xx_', '_xx_'], small: ['____', '____', 'xxxx', 'xxxx'],
    fork: ['x__x', 'x__x', 'xxxx', '_xx_'], gill: ['_xx_', 'xxxx', '_xx_', 'xxxx']
  };
  function earCut(shape, c) {
    if (shape === 'none') return true;
    if (c.D === 2 && (shape === 'fork' && c.f === 'top' || shape === 'gill' && (c.f === 'top' || c.f === 'back'))) return true;
    var m = EAR[shape]; if (!m) return false;
    if (c.D === 2 && c.f === 'back' && c.b === 3) return true;                        // half a pixel that lies in the same plane as the ruff's front
    if (c.D === 1) return shape === 'small' && (c.f === 'top' || (c.f !== 'bottom' && c.b === 0));
    if (shape === 'horn' && (c.f === 'top' || (c.f === 'back' && c.b < 2))) return true;   // a horn's tip is one flat blade: with a back and a lid it looks like a handle from the side
    if (c.f === 'front' || c.f === 'back') return m[c.b][c.a] === '_';
    if (c.f === 'top') return m[0][c.a] === '_';
    if (c.f === 'bottom') return false;
    return m[c.b][0] === '_';                                                       // the sides go wherever the front is narrower than the box
  }
  /* A thin tail: one strip on top and one down the left side meet in a corner and read as a cord half as thick. from, to: in model pixels. */
  function cord(c, from, to) {
    var y = (c.b + 0.5) / c.D; if (y < from || y > to || c.f === 'bottom' || c.f === 'top') return false;
    return (c.f === 'back' && c.a < c.D) || (c.f === 'left' && c.a >= c.w - c.D);
  }

  /* ---- what the later patterns lay over a coat: each gives a list of [letter, how much, tones] for one spot ---- */
  function tips(m, share, much) { return function (c, seed, D) { var g = c.k ? [Math.floor(c.z * D), Math.floor(c.s * D) + 60 * c.sg] : P.lie(c); return [[m, hash(g[0], g[1], seed + 31) > 1 - share ? much : 0]]; }; }   // hair tips
  function spine(m, wide, much) { return function (c, seed, D) { return [[m, c.k === 'belly' || c.k === 'front' ? 0 : cover((wide - c.s + rag(c, seed) * 2) * 0.7, D) * much]]; }; }
  function band(m, from, to, much) { return function (c, seed, D) { return [[m, cover(Math.min(c.z - from, to - c.z) + rag(c, seed) * 0.8, D) * much]]; }; }
  function low(m, y0, much) { return function (c, seed, D) { return [[m, (c.k === 'belly' ? 1 : c.k === 'up' ? 0 : cover((c.y - y0 + rag(c, seed) * 1.8) * 0.7, D)) * much]]; }; }
  function foot(m, y0, much) { return function (c, seed, D) { return [[m, dip(c, seed, y0) * much]]; }; }
  function specks(m, size, share, much) { return function (c, seed, D) { return [[m, c.k ? gauze(c, seed, size, share) * much : cover((P.noise3((c.a + turnOf(c)) / D / size, c.b / D / size, 2, seed + 21) - 1 + share) * size * 1.6, D) * much]]; }; }
  function both() { var f = arguments; return function (c, seed, D) { return [].concat.apply([], [].map.call(f, function (g) { return g(c, seed, D); })); }; }

  var EYES = { amber: '#B8892F', gold: '#C9A23C', green: '#8A9450', brown: '#6A4526', hazel: '#8E6A34', dark: '#33241A', blue: '#8FB0B8' };
  var A = {}, SKIN = '#8E5A50', INK = '#2C2422';

  /* Each animal: colours and patterns people can name, then its drawings, then a rule for trunk, legs and tail. Only what is listed can come out,
     so every pet still reads as its animal. colours: [name, palette, eye]. patterns: [name, settings for make(), drawings that replace the usual ones]. */
  A.tiger = { name: 'Tiger', bits: { ribs: 'slim', hide: 3, tail: 1 }, fang: true, eyes: ['gold', 'amber', 'green'], nose: SKIN, ear: 'round',
    colors: [['Orange', { b: '#BF7336', w: '#E2D2B4', k: '#2E221E' }], ['Golden', { b: '#C99A5C', w: '#E9DCC0', k: '#8A5730' }], ['White', { b: '#D5CFC2', w: '#EAE6DC', k: '#4A423E' }, 'blue'], ['Pale', { b: '#D8C3A0', w: '#EDE4D0', k: '#9A7650' }], ['Dark', { b: '#8A4722', w: '#B99B74', k: '#1C1514' }]],
    patterns: [['Classic', { gap: [2.9, 3.5], wide: [1, 1.15], broken: 0.35, fork: 0.3, up: 0.6 }], ['Thin', { gap: [2, 2.7], wide: [0.55, 0.9], broken: 0.15, fork: 0.1, up: 0.8 }], ['Broad', { gap: [3.9, 4.5], wide: [1.75, 1.9], broken: 0.15, fork: 0.45, up: 0.5 }], ['Broken', { gap: [2.6, 3.2], wide: [0.95, 1.1], dash: 1, fork: 0, up: 0.5 }], ['Double', { gap: [3.7, 4.6], wide: [2, 3], split: [0.75, 1], broken: 0, fork: 0, up: 0.3 }], ['Dark back', { gap: [2.9, 3.5], wide: [1, 1.15], broken: 0.35, fork: 0.3, up: 0.6, plus: { trunk: spine('k', 1.5, 0.95) } }], ['White belly', { gap: [2.9, 3.5], wide: [1, 1.15], broken: 0.35, fork: 0.3, up: 0.6, lo: -2 }]],
    face: { 2: ['..K..k', '.K.kk.', 'K.vv.K', '.wrrr.', 'kvep..', '.wwwv.', 'Kwwv..', 'kKww..', 'wwww..', 'KKww..', 'Wwww..', '.WWw..'], 1: ['.K.', 'bwb', 'wp.', 'wwB', 'kw.', 'wW.'] },
    snout: { 2: ['vnn', 'wnn', 'wwN', 'wwm', 'wmW', 'WWW'], 1: ['vn', 'wm', 'WW'] },
    side: { 2: ['...K...k', '...k..kK', 'K...k.k.', '.K..k...', '....Kk..', 'w....k.K', 'wv.....k', 'KkkK..kK', 'wwwv.kK.', 'wKkkkK..', 'wwwWv...', 'WWWWv.K.'], 1: ['.K.k', '...k', 'K.k.', 'v..k', 'wkk.', 'ww.K'] },
    top: { 2: ['K....k', 'kK..kk', '..kkK.', '......', 'K....K', '.kK..k', '..kk..', '....K.'], 1: ['.k.', 'k.k', '.k.', 'K.k'] },
    earBack: function (c) { return c.D === 2 && c.f === 'back' && c.b === 1 && c.half === 1 ? 'w' : 'k'; }, earIn: 'v',
    make: function (o, D, R, p) {
      var t = D - 1 ? 0 : 1, st = p.split ? stripes(o.seed, D, { gap: p.gap[t], wide: p.wide[t], broken: p.broken, fork: 0, up: p.up }) : stripes(o.seed, D, { gap: p.gap[t] * (0.92 + R() * 0.18), wide: p.wide[t] * (0.92 + R() * 0.2), broken: p.broken, fork: t ? 0 : p.fork, up: p.up, dash: p.dash }), lo = 4.9 + R() * 0.8 + (p.lo || 0), core = p.split && stripes(o.seed, D, { gap: p.gap[t], wide: p.split[t], broken: p.broken, fork: 0, up: p.up }), thin = p.wide[0] < 0.7;
      return { trunk: function (c) { return { m: 'b', over: [under(c, o.seed, lo), ['k', st(c) * (c.k === 'belly' ? 0.5 : 1)], ['s2', core ? core(c) : 0]] }; },
        leg: function (c) { return { m: 'b', over: [['w', Math.max(dip(c, o.seed, p.lo ? 3.6 : 6.6), c.f === 'back' ? 0.5 : 0)], ['k', rings(c, o.seed, t ? [1.5, 4.5] : thin ? [1, 2.3, 3.7, 5.1] : [1.2, 2.9, 4.7], true, thin ? 0.32 : p.wide[0] > 1.5 ? 0.75 : 0.42)]] }; },
        tail: function (c) { return { m: 'b', over: [['w', c.f === 'front' ? 0.5 : 0], ['k', Math.max(rings(c, o.seed, t ? [1.5, 3.5, 5.5] : [1.2, 2.7, 4.2, 5.6]), dip(c, o.seed, 7))]] }; } };
    } };

  var BARE = {
      face: { 2: ['..bb..', '..b.B.', '..vvv.', '..rrr.', '.vep..', '.wwwv.', '.vwW..', '.vWw..', '..vW..', '.Bvw..', '.Bvw..', '.BWW..'], 1: ['..b', 'bvb', 'vp.', '.vB', '.v.', 'BW.'] },
      side: { 2: ['........', '...b....', '.....b..', '..b.....', '........', 'v...B...', 'wv....B.', 'wwv.B...', 'wwv...B.', 'vwv..B..', '.vwv..B.', 'BvWv.B.B'], 1: ['....', '.b..', '...B', 'v...', 'wv.B', 'vW.B'] }, top: null, back: '.', chin: 'w' };   // a lion without a mane
  A.lion = { name: 'Lion', bits: { ribs: 'slim', mane: 1, hide: 1 }, fang: true, eyes: ['amber', 'gold', 'brown'], ear: 'round',
    colors: [['Tawny', { b: '#B98D55', w: '#DCC8A0', k: '#4A2F20', s: '#7A4A28' }], ['Dark mane', { b: '#AE8450', w: '#D3BE96', k: '#2C201B', s: '#4B3122' }], ['Red mane', { b: '#B78650', w: '#DBC49B', k: '#5C2B1A', s: '#94502A' }], ['Sandy', { b: '#C9A878', w: '#E4D6B6', k: '#7A5834', s: '#A67C4A' }], ['White', { b: '#D3C6AC', w: '#E9E2D0', k: '#8E7A5E', s: '#B9A684' }, 'blue']],
    patterns: [['Full mane', { full: 6.5, vary: 1.8 }], ['Short mane', { full: 3.6, vary: 1, short: 1 }], ['Long mane', { full: 9.8, vary: 1.8, belly: 1 }], ['No mane', { none: 1, rare: 1 }, BARE], ['Cub', { none: 1, rare: 1, plus: { trunk: function (c, seed, D) { return c.k === 'belly' ? [] : specks('s', 0.8, 0.44, 0.6)(c, seed, D); }, leg: specks('s', 0.8, 0.44, 0.6) } }, BARE], ['Crest', { none: 1, rare: 1, plus: { trunk: function (c, seed, D) { return [['s', cover((c.k === 'up' ? 3.4 - c.s : c.k === 'side' ? 0.8 - c.y : -9) - Math.max(0, c.z - 6) * 0.45 + rag(c, seed) * 2, D)], ['k', c.k === 'up' ? cover((1.1 - c.s - Math.max(0, c.z - 6) * 0.3 + rag(c, seed) * 1.4), D) * 0.8 : 0]]; } } }, Object.assign({}, BARE, { top: { 2: ['skksks', 'sskksk', 'sSsksk', '.Sssks', '.sSssk', '..Sssk', '...Sss', '....Ss'], 1: ['.sk', '.sk', '.ss', '..s'] }, back: 's' })], ['Two-tone mane', { full: 7, vary: 1.4, plus: { trunk: function (c, seed, D) { return [['k', c.k !== 'belly' && c.part === 'mane' ? cover((c.z - 2.6 + c.y * 0.35 + rag(c, seed) * 2.4) * 0.6, D) * 0.95 : 0]]; } } }], ['Wild mane', { full: 8.6, vary: 3.4, belly: 1, plus: { trunk: function (c, seed, D) { return [['s', c.k === 'up' ? cover((1.4 - c.s + rag(c, seed) * 2) * 0.7, D) * (c.z < 12 ? 0.9 : 0.4) : 0]]; } } }], ['Streaked mane', { full: 6.5, vary: 1.2, plus: { trunk: function (c, seed) { return [['b', c.z < 6 && c.k !== 'belly' && hash(P.lie(c)[1], Math.floor(P.lie(c)[0] / 7), seed + 2) > 0.7 ? 0.75 : 0]]; } } }]],
    face: { 2: ['sSbb..', 'sS.b.B', 'S.vv..', 's.rrr.', 'S.ep..', 's.wwv.', 'SvwW..', 'svWw..', 'ssvW..', 'ksSw..', 'kssw..', 'kkss..'], 1: ['s.b', 'Sbb', 'Sp.', 'svB', 'ks.', 'kk.'] },
    snout: { 2: ['bnn', 'vnn', 'wwN', 'wwm', 'wmW', 'vWW'], 1: ['bn', 'wm', 'WW'] },
    side: { 2: ['.Sssksks', '..Sskssk', '..Ssssks', '...Sskss', '...Sssks', '..Ssskss', '.Ssksssk', '.sskssks', 'Sssksksk', 'ssksskkk', 'kskkskkk', 'kkskkkkk'], 1: ['.Ssk', '..ss', '..sk', '.ssk', 'sskk', 'kkkk'] },
    top: { 2: ['skssks', 'ssksss', 'sssSss', 'sSsSss', 'sS.bSs', 'S..b..', '...b..', '..bb..'], 1: ['sks', 'sSs', 'S.b', '..b'] }, back: 's', chin: 'k',
    earBack: function () { return 'b'; }, earIn: 'v',
    make: function (o, D, R, p) {
      var full = (p.full || 0) + (R() - 0.4) * (p.vary || 0);
      return { trunk: function (c) {
        if (p.none) return { m: 'b', over: [under(c, o.seed, 5.2)] };
        var r = rag(c, o.seed), edge = full + r * (p.short ? 2 : 3.4) - (c.k === 'side' ? Math.abs(c.y - 3.5) * 0.25 : 0) - (c.k === 'up' ? 0.3 * c.s : 0), g = c.z + c.y * 0.55 + r * 2.2;
        if (p.short ? c.z < edge : c.part === 'mane' || c.k === 'front' || c.z < edge) return { m: 's', long: 2, o: c.z < 1.5 ? 0.7 : 0.1, over: [['k', cover((g - (p.short ? 4 : 5.6)) * 0.45, D)], ['b', cover((1.1 - g * 0.8) * 0.8, D)]] };
        return { m: 'b', over: [under(c, o.seed, 5.4), ['s', cover((edge + 0.6 - c.z) * 0.8, D) * 0.5], ['s', p.belly ? cover((c.y - 5.3 + r * 1.8) * 0.8, D) : 0], ['k', p.belly && c.k === 'belly' ? 0.6 : 0]] };
      },
        leg: function (c) { return { m: 'b', over: [['w', dip(c, o.seed, 6.8) * 0.5], ['s', p.belly ? cover((1.6 - (c.b + 0.5) / D + rag(c, o.seed) * 1.6), D) * 0.8 : 0]] }; },
        tail: function (c) { var y = (c.b + 0.5) / D; if (!cord(c, 0, 5.6) && y < 5.5) return null; return { m: y > 5.4 ? 'k' : 'b', long: 1.4, over: [['s', y > 5.4 && y < 6.5 ? 0.6 : y > 4.6 ? 0.4 : 0]] }; } };
    } };

  A.hyena = { name: 'Hyena', bits: { crest: 1 }, fang: true, eyes: ['dark', 'brown', 'amber'], ear: 'round',
    colors: [['Sand', { b: '#A98F68', w: '#C6B28C', k: '#352A24', s: '#6E5A44' }], ['Grey', { b: '#978C79', w: '#B8AE98', k: '#2D2826', s: '#5F564C' }], ['Rust', { b: '#A67E54', w: '#C8A87C', k: '#38251D', s: '#6D4930' }], ['Dark', { b: '#7A6852', w: '#9C8A70', k: '#211B19', s: '#463A30' }]],
    patterns: [['Spotted', { spot: 1 }], ['Fine spots', { spot: 1, fine: 1 }], ['Striped', { stripe: 1 }], ['Shaggy', { shaggy: 1 }], ['Blotched', { spot: 1, plus: { trunk: specks('k', 1.7, 0.42, 0.85) } }], ['Dark saddle', { spot: 1, plus: { trunk: function (c, seed, D) { return c.z > 4 && c.z < 14 ? [['k', cover((5.4 - Math.abs(c.z - 9) * 0.35 - c.s + rag(c, seed) * 2) * 0.6, D) * 0.75]] : []; } } }], ['Pale mane', { stripe: 1, plus: { trunk: function (c, seed, D) { return [['w', c.part === 'mane' && c.k !== 'belly' ? cover((5.6 - c.z - c.y * 0.3 + rag(c, seed) * 3) * 0.6, D) * 0.85 : 0]]; } } }]],
    face: { 2: ['.bbbSs', '..bb.S', '.vv...', '.SrrrS', '..epS.', '.vvSs.', '.vSsss', '..Sss.', 'v.Sk..', '.vSk..', '..vS..', '.B.S..'], 1: ['.bS', 'bv.', '.pS', 'vSs', '.S.', 'Bv.'] },
    snout: { 2: ['Bkn', 'skn', 'skk', 'skr', 'srk', 'Bss'], 1: ['kn', 'sr', 'ss'] }, muzzle: 's', muzzleTop: 's',
    side: { 2: ['....b.Ss', '.....bSk', '.....b.S', '..K...bS', '.....K..', 'S..K..b.', 'sS....K.', 'S..K..b.', '.B...K..', '.K.B...K', 'B..K.B..', '.B..B..B'], 1: ['..bs', '..bS', 'S.K.', 'sK..', '.BK.', 'B.B.'] },
    top: { 2: ['..SskK', '...sSk', '..bSsS', '..b.Ss', '..bbSs', '.bbb.S', '.bb..S', '..bb.S'], 1: ['.Ss', '.bs', '.bS', 'bbS'] },
    earBack: function () { return 's'; }, earIn: 'S',
    make: function (o, D, R, p) {
      var sp = p.spot && spots(o.seed, D, D === 2 ? { stamps: p.fine ? BLOT[2].little : BLOT[2].stamps, little: BLOT[2].little, small: 0.4, dz: (p.fine ? 3 : 4.4) + R(), du: p.fine ? 2.6 : 3.3, jit: p.fine ? 1.6 : 2.4, skip: 0.12 } : { stamps: BLOT[1].stamps, little: BLOT[1].little, small: p.fine ? 0.8 : 0.3, dz: p.fine ? 2.4 : 3.2, du: 2, jit: 1.4, skip: 0.2 });
      var st = p.stripe && stripes(o.seed, D, { gap: D === 2 ? 2.5 : 3, wide: D === 2 ? 0.75 : 1, broken: 0.4, fork: 0.1, up: 0.2 }), crest = (p.stripe || p.shaggy ? 1.6 : 0.9) + R() * 0.8, far = p.stripe ? 14 : 7 + R() * 5;
      return { trunk: function (c) {
        var ov = [under(c, o.seed, 5.6)], w = c.z < far ? crest : crest * (1 - (c.z - far) / 6), r = rag(c, o.seed);
        if (p.shaggy) return { m: 's', long: 2.2, over: [['w', cover((3.4 - c.z + r * 2 - (c.k === 'side' ? 0 : 0.4)) * 0.8, D) * 0.9], ['k', cover((c.y - 4.4 + r * 2) * 0.5, D) * 0.5], ['b', c.k === 'up' && c.z > 3.4 ? 0.3 : 0]] };
        if (sp) { var q = sp(c); if (q && c.k !== 'belly' && c.s > w && (c.y < 6 || c.k === 'up')) ov.push(['k', q === 'k' ? (c.part === 'mane' && c.z < 2.5 ? 0.5 : 0.8) : 0.4]); }
        if (st) ov.push(['k', c.s > 1 ? st(c) * (c.k === 'belly' ? 0.4 : 0.85) : 0], ['k', c.z < 1.6 && c.y > 3.5 ? 0.6 : 0]);
        if (c.k === 'up' || (c.k === 'side' && c.y < 1.5 && c.part === 'mane')) ov.push(['k', cover((w - (c.k === 'side' ? 0.8 + c.y : c.s) + r * 1.6) * 0.8, D) * 0.9]);
        return { m: 'b', over: ov, long: c.k === 'up' ? 1.5 : 1 };
      },
        leg: function (c) { if (st || p.shaggy) return { m: 'b', over: [['k', rings(c, o.seed, D === 2 ? [1.4, 3, 4.6] : [2.5, 4.5], true, 0.4) * 0.85], ['k', dip(c, o.seed, 7)]] }; var q = hash(c.a + turnOf(c), Math.floor(c.b / 2), o.seed) > 0.8 && c.b > D && c.b < 5 * D; return { m: 'b', over: [['k', q ? 0.6 : 0], ['s', cover(((c.b + 0.5) / D - 4 + rag(c, o.seed)) * 0.5, D)], ['k', dip(c, o.seed, 7)]] }; },
        tail: function (c) { return { m: 's', long: 1.5, over: [['k', dip(c, o.seed, 3.2)]] }; } };
    } };

  A.bear = { name: 'Bear', bits: { ribs: 'broad', ears: 1 }, bald: true, eyes: ['dark', 'brown'], ear: 'round',
    colors: [['Brown', { b: '#80593D', w: '#C09A70', k: '#46301F', s: '#A98058' }], ['Black', { b: '#48403C', w: '#A98359', k: '#282323', s: '#615650' }], ['Grizzly', { b: '#876545', w: '#C5A77D', k: '#4A3526', s: '#C2A278' }], ['Cinnamon', { b: '#99603A', w: '#C99A6A', k: '#573420', s: '#B97F4B' }], ['Polar', { b: '#D6CFBD', w: '#E9E4D6', k: '#A99F8A', s: '#E8E1CE' }]],
    patterns: [['Plain', {}], ['Silver back', { hump: 1 }], ['Chest mark', { bib: 1 }], ['Dark legs', { legs: 1 }], ['Spectacled', { bib: 1 }, { face: { 2: ['.bbbb.', '.bwwb.', '.w..w.', 'w.rrbw', 'w.ep.w', 'w.b.ww', '.w..w.', '.ww...', '..ww..', '.B.B..', 'B.B...', '.B.B..'], 1: ['.wb', 'wb.', 'wp.', '.ww', '.B.', 'BB.'] } }], ['Collar', { plus: { trunk: band('w', 0.9, 2.9, 0.9) } }], ['Frosted', { plus: { trunk: tips('s', 0.42, 0.85), leg: tips('s', 0.2, 0.7), head: tips('s', 0.35, 0.7) } }]],
    face: { 2: ['.bbbb.', '..bb..', '.bb...', '.brrb.', 'B.ep..', 'B.b.vv', '.BB...', '..Bv..', 'B..v..', '.B.B..', 'B.B...', '.B.B..'], 1: ['.bb', 'bSb', 'bp.', '.vv', '.B.', 'BB.'] },
    snout: { 2: ['vnn', 'vnn', 'wwN', 'wwm', 'vmW', 'BWW'], 1: ['vn', 'wm', 'WW'] }, muzzleTop: 'v',
    side: { 2: ['........', '...b....', '.b....B.', '...b..B.', '.B...B..', '...B...B', 'v..B..B.', 'v...B..B', '.B...B..', '...B..B.', '.B...B.B', 'B..B..BB'], 1: ['....', '.b..', '...B', 'v.B.', '.B.B', 'B.BB'] },
    earBack: function () { return 'B'; }, earIn: 'K',
    make: function (o, D, R, p) {
      var legs = p.legs ? 0.4 : 3.5 + R() * 1.5;
      return { trunk: function (c) {
        var ov = [], r = rag(c, o.seed), tips = hash(Math.floor(c.z * D), Math.floor(c.s * D * 0.5) + 40 * c.sg, o.seed) > 0.62;
        if (p.hump) ov.push(['s', cover(((c.part === 'mane' ? 3.6 - Math.abs(c.z - 3.4) * 0.4 : 1.7 - (c.z - 6) * 0.12) - (c.k === 'side' ? c.y : c.s * 0.3) * 0.55 + r * 1.8) * 0.6, D) * (tips ? 0.95 : 0.6)]);
        ov.push(['k', cover((c.y - (p.legs ? 4.2 : 5) + r * 2) * 0.5, D) * (c.k === 'side' || c.k === 'rear' ? (p.legs ? 0.8 : 0.5) : c.k === 'belly' ? 0.6 : 0)]);
        if (p.bib && c.part === 'mane' && c.k !== 'up') ov.push(['w', cover((c.y - 2.9 - Math.max(0, c.z - 0.6) * 1.5 + r * 0.8) * 0.8, D)]);
        return { m: 'b', over: ov, long: 1.4 };
      },
        leg: function (c) { var y = (c.b + 0.5) / D, claw = y > 7.4 && c.f === 'front' && (D === 1 || c.a % 2 === 0); return { m: 'b', long: 1.3, over: [['k', cover((y - legs + rag(c, o.seed) * 1.5) * 0.4, D) * (p.legs ? 0.85 : 0.6)], ['w', claw ? 0.6 : 0]] }; },
        tail: function () { return null; } };
    } };

  A.redpanda = { name: 'Red panda', bits: { ribs: 'slim', legs: 1, tail: 1, ears: 1, hide: 1 }, eyes: ['dark', 'brown'], ear: 'point',
    colors: [['Russet', { b: '#9C4F28', w: '#E3D3B8', k: '#2B1D1A', s: '#C98A4E' }], ['Chestnut', { b: '#7E3D22', w: '#DCC9AC', k: '#241918', s: '#B0703E' }], ['Honey', { b: '#B0733F', w: '#E9DBC1', k: '#3B2820', s: '#D6AA72' }], ['Crimson', { b: '#8C3522', w: '#E0CCB2', k: '#241615', s: '#C07444' }]],
    patterns: [['Classic', {}], ['Pale face', {}, { face: { 2: ['wv..b.', 'wwv.b.', 'wwwwwv', 'wwrrwv', 'wwpewv', 'wwKKwv', 'wwKwww', 'wwKw..', 'wvK.v.', 'vKK...', 'KkK...', 'kkkK..'], 1: ['w.b', 'www', 'wpv', 'wKw', 'wK.', 'kk.'] } }],
      ['Dark face', { low: -0.6 }, { face: { 2: ['...Kb.', 'v..K..', '.vvv..', 'v.rr..', 'K.pe..', 'vkkK.v', 'vkKk.w', '.kKk..', '.Kk...', 'KkK...', 'kkK...', 'kkkK..'], 1: ['..b', '.v.', 'vpK', 'kkw', 'vk.', 'kk.'] } }], ['Bold tail', { bold: 1 }], ['Dark back', { plus: { trunk: spine('k', 2.4, 0.85) } }], ['Frosted', { plus: { trunk: tips('s', 0.34, 0.8) } }], ['Pale tail', { plus: { tail: function (c) { var y = (c.b + 0.5) / c.D; return [['w', y > 1 && y < 7.2 ? 0.7 : 0]]; } } }]],
    face: { 2: ['v...b.', 'wv..b.', '.wwwv.', 'v.rr..', 'w.pe.v', 'wwKK.v', 'wwKk.w', 'wvKk..', 'vKk...', '.KK...', 'KkK...', 'kkkK..'], 1: ['v.b', 'vw.', 'wp.', 'wKw', 'vK.', 'kk.'] },
    snout: { 2: ['wnn', 'wnn', 'wwN', 'wwm', 'wmw', 'WWW'], 1: ['wn', 'wm', 'WW'] }, muzzleTop: 'w',
    side: { 2: ['...b.b..', '..b.....', 'v....b..', '.b......', 'w..b..B.', 'wwv....B', 'wwwv.B..', 'wwv.B..K', 'v..B..K.', '.K..K..K', 'K.KkkKkk', 'kkkkkkkk'], 1: ['.b..', '...B', 'v.b.', 'wv.B', '.BKk', 'kkkk'] },
    earBack: function () { return 'w'; }, earIn: 's', chin: 'k',
    make: function (o, D, R, p) {
      var lo = 4.7 + R() * 0.9 + (p.low || 0), n = D === 2 ? [1.4, 3, 4.6, 6.1] : [1.5, 3.5, 5.5], off = R() * 0.2;
      return { trunk: function (c) { return { m: 'b', long: 1.3, over: [['s', c.k === 'up' ? cover((1.2 - c.s + rag(c, o.seed) * 2.2) * 0.6, D) * 0.5 : 0], under(c, o.seed, lo, 'k')] }; },
        leg: function (c) { return { m: 'k', over: [['b', c.f !== 'front' ? cover((1.4 - (c.b + 0.5) / D + rag(c, o.seed) * 1.6), D) : 0]] }; },
        tail: function (c) { return { m: 'b', long: 1.2, over: [['s', rings(c, o.seed, n.map(function (v) { return v + off; }), false, p.bold ? 1.15 : 0.95)], ['k', Math.max(dip(c, o.seed, 7.2), p.bold ? rings(c, o.seed, n.map(function (v) { return v + 0.85 + off; }), false, 0.7) * 0.9 : 0)]] }; } };
    } };

  A.raccoon = { name: 'Raccoon', bits: { ribs: 'slim', mask: 1, tail: 1, hide: 1 }, eyes: ['hazel', 'brown'], ear: 'round',
    colors: [['Grey', { b: '#837C71', w: '#D3CBBB', k: '#29241F', s: '#A79D8D' }], ['Brown', { b: '#836E56', w: '#D2C2A6', k: '#2E221B', s: '#A48C6C' }], ['Silver', { b: '#9E9A92', w: '#E2DED3', k: '#3A3735', s: '#C1BBAF' }], ['Dark', { b: '#5E564F', w: '#BDB3A2', k: '#1E1A18', s: '#80766A' }], ['Blond', { b: '#B49A72', w: '#E6D9BE', k: '#6A4A30', s: '#D0BA94' }]],
    patterns: [['Classic', {}], ['Wide mask', {}, { face: { 2: ['.s..SK', 'S.S.Sk', 'vwwvSk', 'kkkkkk', 'kkepkk', 'kkkkkw', 'kkkkww', 'qkkqww', 'vwww..', 'vwwW..', '.vwW..', '..vW..'], 1: ['.SK', 'vwk', 'kek', 'kkk', 'kq.', 'vW.'] }, side: { 2: ['.s..s...', 'S..S..s.', '.v..s...', 'kkkq.S..', 'kkkkkq..', 'kkkkkq.S', 'kkkqwv..', 'kqwv..S.', 'wwv.S...', 'wv...S..', '.v.S...S', '...S..S.'], 1: ['.S..', 'v..S', 'kkq.', 'kkkv', 'qv.S', '.S.B'] } }],
      ['Small mask', {}, { face: { 2: ['.s...K', 'S.S..K', 'wwwwvK', 'wqkkqv', 'vkepkv', 'wqkkww', 'wwwwww', 'vwwwww', 'vwww..', '.vwW..', '.vwW..', '..vW..'], 1: ['..K', 'wwv', 'vek', 'wqw', 'wv.', 'vW.'] }, side: { 2: ['.s..s...', 'S..S..s.', 'wv..s...', 'wwv...S.', 'qwv..S..', 'wwwv...S', 'wwv.....', 'wwv..S..', 'wv..S...', 'v....S..', '...S...S', '...S..S.'], 1: ['.S..', 'wv.S', 'wv..', 'wv..', 'v..S', '.S.B'] } }], ['Dark back', { dark: 2.6 }], ['Frosted', { plus: { trunk: tips('w', 0.36, 0.7), leg: tips('w', 0.2, 0.6) } }], ['Dark legs', { plus: { leg: foot('k', 1.6, 1), trunk: low('k', 5.6, 0.6) } }], ['Pale belly', { plus: { trunk: low('w', 3.8, 0.9) } }]],
    face: { 2: ['.s..SK', 'S.S.Sk', 'wwwvSk', 'wkkkkK', 'kkpekk', 'kkkkqw', 'qkkqww', 'wqqwww', 'wwww..', 'vwwW..', '.vwW..', '..vW..'], 1: ['.SK', 'wwk', 'kek', 'kkw', 'wq.', 'vW.'] },
    snout: { 2: ['wnn', 'wnn', 'wwN', 'wwm', 'wmw', 'WWW'], 1: ['wn', 'wm', 'WW'] }, muzzleTop: 'w', muzzleLine: 'k',
    side: { 2: ['.s..s...', 'S..S..s.', 'wv..s...', 'wwv...S.', 'kkqv.S..', 'kkkqv..S', 'kkqwv...', 'qwwv..S.', 'wwv.S...', 'wv...S..', '.v.S...S', '...S..S.'], 1: ['.S..', 'wv.S', 'kqv.', 'kqv.', 'wv.S', '.S.B'] },
    top: { 2: ['..S.sK', '.s..Sk', '...S.K', 'S..s.k', '.s..Sk', '..S..k', '.S..SK', 's..S.k'], 1: ['.Sk', 'S.k', '.sK', '.Sk'] },
    earBack: function (c) { return c.b === 0 || c.f === 'top' ? 'w' : 'k'; }, earIn: 'q',
    make: function (o, D, R, p) {
      var lo = 5 + R() * 0.8, off = R() * 0.2, dark = p.dark || 0.7 + R() * 0.8;
      return { trunk: function (c) {
        var tip = hash(Math.floor(c.z * D + c.s * D * 0.5), Math.floor(c.s * D) + 60 * c.sg, o.seed), clump = P.noise3(c.z / 2.6, c.s / 2.2, c.sg, o.seed + 9);
        return { m: 'b', long: 1.3, over: [['s', tip > 0.7 ? 0.6 : clump > 0.6 ? 0.35 : 0], ['k', c.k === 'up' || (p.dark && c.k === 'side') ? cover((dark - (c.k === 'side' ? 1.6 + c.y : c.s) + rag(c, o.seed) * 1.8) * 0.6, D) * (p.dark ? 0.8 : 0.55) : tip < 0.09 ? 0.4 : 0], under(c, o.seed, lo, 's')] }; },
        leg: function (c) { return { m: 'b', over: [['s', cover(((c.b + 0.5) / D - 3.4 + rag(c, o.seed) * 2) * 0.4, D) * 0.5], ['k', dip(c, o.seed, 6.3)]] }; },
        tail: function (c) { return { m: 's', long: 1.2, over: [['k', Math.max(rings(c, o.seed, (D === 2 ? [1.2, 2.8, 4.4, 5.9] : [1.5, 3.5, 5.5]).map(function (v) { return v + off; }), false, 0.95), dip(c, o.seed, 7.1))]] }; } };
    } };

  A.snowleopard = { name: 'Snow leopard', bits: { ribs: 'slim', tail: 1 }, fang: true, eyes: ['blue', 'green', 'gold'], nose: SKIN, ear: 'round',
    colors: [['Snow', { b: '#B4AEA0', w: '#E2DDD0', k: '#3C3835', s: '#8F887C' }], ['Cream', { b: '#C2B598', w: '#E9E0CC', k: '#463A30', s: '#9F8F72' }], ['Slate', { b: '#959593', w: '#D0CEC6', k: '#2C2C2E', s: '#6E6E6E' }], ['Dusk', { b: '#A39A94', w: '#DAD2C8', k: '#3B3034', s: '#7C6F6C' }]],
    patterns: [['Rosettes', { dz: [6.6, 4], du: [5.6, 3] }], ['Big rosettes', { dz: [8.2, 5], du: [7, 4.2], big: 1 }], ['Small spots', { dz: [4, 2.6], du: [3.2, 2], little: 1 }], ['Few spots', { dz: [8, 4.8], du: [6.6, 3.8], skip: 0.15 }], ['Clouds', { dz: [9, 9], du: [9, 9], skip: 1, plus: { trunk: function (c, seed, D) { if (c.k === 'belly') return []; var f = flat(c), q = cells(seed, D === 2 ? 3.7 : 4.6)(f[0], f[1])[0]; return [['s', cover(q - 0.35, D) * 0.8], ['k', q > 0.3 && q < (D === 2 ? 0.95 : 1.1) && hash(Math.floor(c.z), Math.floor(c.s), seed) > 0.25 ? 0.9 : 0]]; } } }], ['Dark back', { dz: [6.6, 4], du: [5.6, 3], plus: { trunk: spine('k', 2.4, 0.9) } }], ['White belly', { dz: [6.6, 4], du: [5.6, 3], plus: { trunk: low('w', 3.4, 1), leg: foot('w', 3, 1) } }]],
    face: { 2: ['.k..k.', '...K..', 'K.vv.K', '.vrrr.', '.vep..', 'vwwwv.', 'wwwv..', 'KwKw..', 'wwww..', 'wKww..', 'vWww..', '.WWw..'], 1: ['K.K', '.w.', 'wp.', 'vwB', 'Kw.', 'vW.'] },
    snout: { 2: ['vnn', 'wnn', 'wwN', 'wwm', 'wmW', 'WWW'], 1: ['vn', 'wm', 'WW'] },
    side: { 2: ['.k....k.', '....K...', '..K....k', 'k....k..', '...k...K', 'K.....k.', 'v..k....', 'wv....k.', 'wwv.K...', 'wwwv...K', 'wWWv.K..', 'vWWW....'], 1: ['.k.K', 'K..k', '..k.', 'v..k', 'wvK.', 'wW.K'] },
    top: { 2: ['..k...', 'k...K.', '.K..k.', '......', '.k...K', '...K..', 'k...k.', '.K....'], 1: ['k.K', '.k.', 'K.k', '.k.'] },
    earBack: function (c) { return c.D === 2 && c.f === 'back' && c.b > 0 && c.b < 3 && c.half === 1 ? 'v' : 'k'; }, earIn: 'v',
    make: function (o, D, R, p) {
      var t = 2 - D, set = ROSE[D], sp = spots(o.seed, D, { stamps: p.little ? set.little : p.big ? set.big : set.stamps, little: set.little, small: p.little ? 0 : t ? 0.3 : 0.12, dz: p.dz[t] * (1 + R() * 0.12), du: p.du[t], jit: t ? 1 : 1.4, skip: (p.skip || 0) + (t ? 0.05 : 0) }), lo = 5 + R() * 0.7;
      return { trunk: function (c) {
        var q = sp(c), ov = [under(c, o.seed, lo)];
        if (q && c.k !== 'belly') ov.push(q === 's' ? ['s', 0.8] : ['k', q === 'k' ? 0.9 : 0.5]);
        return { m: 'b', over: ov, long: 1.2 };
      },
        leg: function (c) { var y = Math.floor(c.b / D), q = hash(Math.floor((c.a + turnOf(c) / 9 * c.w + (y % 2)) / D), y, o.seed); return { m: 'b', over: [['w', dip(c, o.seed, 6.4)], ['k', q > (p.skip ? 0.78 : 0.66) && y > 0 && y < 7 && (t || (c.a + c.b * 3 + y) % 4 !== 0) ? 0.8 : 0]] }; },
        tail: function (c) { return { m: 'b', long: 1.3, over: [['w', c.f === 'front' ? 0.7 : 0], ['k', Math.max(rings(c, o.seed, t ? [1.5, 3.5, 5.5] : [1.4, 3.1, 4.8, 6.2], true), dip(c, o.seed, 7.2))]] }; } };
    } };

  /* ---- animals that change the wolf's outline ---- */
  A.cow = { name: 'Cow', bits: { ribs: 'broad', hide: 3 }, eyes: ['dark', 'brown'], ear: 'horn', flat: true,
    colors: [['Black', { b: '#3A3432', w: '#DDD6C8', k: '#25201F', s: '#C08C82' }], ['Brown', { b: '#70462C', w: '#DFD3BE', k: '#38251B', s: '#C49184' }], ['Red', { b: '#8E4A2C', w: '#E2D6C2', k: '#4A281B', s: '#C99686' }], ['Cream', { b: '#C4A678', w: '#E9DFCB', k: '#6E543A', s: '#CFA08E' }], ['Grey', { b: '#7D7972', w: '#DAD6CC', k: '#3A3734', s: '#B98E86' }]],
    patterns: [['Patches', { patch: [4.6, 0.52] }], ['Small patches', { patch: [2.7, 0.5] }], ['Belted', { belt: 1 }], ['Plain', {}], ['Shaggy', { shaggy: 1 }, { face: { 2: ['bB.bB.', 'b.Bb.b', '.Bb.Bb', 'Bb.Bb.', '.gB.b.', '.B..B.', '......', '..ssss', '.ssnss', '.ssnss', '.ssMMM', '..dddd'], 1: ['bBb', 'Bb.', 'gBb', '...', 'sns', 'dss'] }, top: null }], ['Speckled', { plus: { trunk: specks('w', 0.75, 0.55, 0.95), leg: specks('w', 0.75, 0.5, 0.95) } }], ['White back', { plus: { trunk: function (c, seed, D) { return spine('w', 2.3, 1)(c, seed, D).concat(low('w', 5.4, 1)(c, seed, D)); } } }], ['White face', { plus: { trunk: function (c, seed, D) { return low('w', 5.2, 1)(c, seed, D).concat([['w', c.part === 'mane' && c.z < 1.6 && c.k !== 'up' ? 1 : 0]]); }, leg: foot('w', 4.4, 1) } }, { face: { 2: ['.wwwww', 'wwwwww', 'vwwwww', 'vrrwww', 'wgpwww', 'wwwwww', 'wwwwww', 'wwssss', 'wssnss', 'wssnss', 'wssMMM', 'wwdddd'], 1: ['.ww', 'www', 'gpw', 'www', 'sns', 'dss'] }, side: { 2: ['w.......', 'ww......', 'wwkKKk..', 'wwKSSSk.', 'wwwkSSk.', 'www.kk..', 'wwww....', 'swww.B..', 'sswww.B.', 'sswwww.B', 'dswwwww.', 'dwwwwwwB'], 1: ['w...', 'wkKk', 'w.Sk', 'ww..', 'swwB', 'dwwB'] } }]],
    face: { 2: ['...www', '....ww', '.....w', '.rr..w', '.gp..w', '.B...w', '.....w', '..ssss', '.ssnss', '.ssnss', '.ssMMM', '..dddd'], 1: ['..w', '..w', 'gp.', '..w', 'sns', 'dss'] },
    side: { 2: ['........', '........', '..kKKk..', '..KSSSk.', '...kSSk.', '....kk..', '........', 's..B....', 'ss...B..', 'ss..B..B', 'ds.B..B.', 'd.B..B.B'], 1: ['....', '.kKk', '..Sk', '....', 's..B', 'd.B.'] },
    top: { 2: ['......', '.b....', '...b..', '.b..b.', '....vw', '...vww', '..vwww', '...www'], 1: ['...', '.b.', '..w', '..w'] },
    earBack: function (c) { return c.f === 'top' || c.b < c.D ? 'H' : 'h'; }, earIn: 'h', chin: 's', horn: '#D2C3A0',
    make: function (o, D, R, p) {
      var pt = p.patch && patches(o.seed, D, p.patch[0], p.patch[1] + (R() - 0.5) * 0.1), a = 4.6 + R(), w = 3.4 + R() * 1.6, sock = R() < 0.6 && !p.shaggy;
      return { trunk: function (c) {
        var r = rag(c, o.seed), ov = [];
        if (pt) ov.push(['w', 1 - pt(c)]); else if (p.belt) ov.push(['w', cover(Math.min(c.z - a, a + w - c.z) + r * 0.7, D)]);
        if (c.k === 'belly' && c.part === 'body') ov.push(['s', c.z > 10.5 && c.z < 14 && Math.abs(c.x) < 2 ? 1 : c.z > 7 ? 0.3 : 0]);
        if (p.shaggy) ov.push(['s2', cover((P.noise3(c.z / 1.1, c.s / 0.8, c.sg, o.seed) - 0.52) * 1.6, D) * 0.5]);
        return { m: 'b', long: p.shaggy ? 2.4 : 0.8, over: ov };
      },
        leg: function (c) { var y = (c.b + 0.5) / D; return y > 7 ? { m: 'k', o: 0.5 } : { m: 'b', long: p.shaggy ? 1.8 : 0.8, over: [['w', sock || pt ? dip(c, o.seed, 4.6) : 0]] }; },
        tail: function (c) { var y = (c.b + 0.5) / D; if (!cord(c, 0, 5.6) && y < 5.5) return null; return y > 5.4 ? { m: 'k', long: 1.6 } : { m: 'b', over: [['w', pt ? 0.6 : 0]] }; } };
    } };

  A.pig = { name: 'Pig', bits: { ribs: 'broad', snout: 1, ears: 1 }, stub: true, eyes: ['dark', 'blue'], ear: 'point', flat: true,
    colors: [['Pink', { b: '#D69A8E', w: '#E9C3B4', k: '#7A4A44', s: '#BC756C' }], ['Ginger', { b: '#A8623A', w: '#CB9468', k: '#5A3322', s: '#B9776A' }], ['Black', { b: '#4A4242', w: '#C99A8E', k: '#292424', s: '#7E5C5A' }], ['Sandy', { b: '#C9A07A', w: '#E3C8A8', k: '#7A5540', s: '#C28476' }]],
    patterns: [['Plain', {}], ['Spotted', { patch: [2.6, 0.38], k: '#43383A' }], ['Saddle', { belt: 1, k: '#43383A' }], ['Muddy', { mud: 1, k: '#6A4C36' }], ['Boar', { boar: 1, k: '#3A2C24', mix: ['#6B5140', 0.55] }], ['Striped', { mix: ['#7A5038', 0.6], plus: { trunk: function (c, seed, D) { var h = c.k === 'side' ? 4 + c.y : c.s; return [['w', c.k === 'belly' ? 0 : cover((D === 2 ? 0.45 : 0.5) - Math.abs((h + 0.4) % (D === 2 ? 1.9 : 2) - 1) + rag(c, seed) * 0.5, D) * (hash(Math.floor(c.z / 2.4), Math.floor((h + 0.4) / 2) + 40 * c.sg, seed) > 0.12 ? 1 : 0.2)]]; } } }], ['Dark ends', { k: '#43383A', flip: '#C99A8E', plus: { trunk: function (c, seed, D) { return [['k', cover(Math.max(2.4 - c.z, c.z - 11.5) + rag(c, seed) * 0.9, D) * 0.9]]; }, head: function (c, seed, D) { return [['k', c.f === 'back' || (c.side && c.fz >= 2 * D) || (c.f === 'top') ? 0.9 : 0]]; } } }], ['Speckled', { k: '#43383A', flip: '#C99A8E', plus: { trunk: specks('k', 0.75, 0.38, 0.85), leg: specks('k', 0.75, 0.34, 0.85) } }]],
    face: { 2: ['......', '.b..b.', '......', '.rr...', '.gp...', '......', '...sss', '..ssss', '..ssns', '..ssns', '..dsss', '...MM.'], 1: ['...', '.b.', 'gp.', '.ss', '.ns', '...'] },
    side: { 2: ['........', '...b....', '........', '.....b..', '..b.....', '........', '...B..B.', '.B...B..', '....B..B', '.B...B..', '..B..B.B', 'B..B.B.B'], 1: ['....', '.b..', '....', '..B.', 'B..B', '.B.B'] },
    earBack: function (c) { return c.f === 'top' || c.b === 0 ? 'd' : 'S'; }, earIn: 's', chin: 'B',
    make: function (o, D, R, p) {
      var pt = p.patch && patches(o.seed, D, p.patch[0], p.patch[1] + (R() - 0.5) * 0.08), dark = o.color === 2 && !p.mud ? 'w' : 'k', a = 0.6 + R() * 1.4, w = 3.6 + R() * 1.2, mud = 3.6 + R() * 1.6;
      return { trunk: function (c) {
        var r = rag(c, o.seed), ov = [['w', c.k === 'belly' ? 0.6 : 0]];
        var band = p.belt ? cover(Math.min(c.z - a, a + w - c.z) + r * 0.6, D) : 0;
        if (pt) ov.push([dark, pt(c) * 0.9]);
        if (p.belt) ov.push([dark, (dark === 'w' ? band : 1 - band) * 0.9]);
        if (p.mud) ov.push(['k', cover((c.y - mud + r * 2.4 + P.noise3(c.z / 2, c.x / 2, 3, o.seed) * 2 - 1) * 0.8, D) * 0.9]);
        if (p.boar) ov.push(['k', c.k === 'up' ? cover((1.7 - c.s + r * 2) * 0.7, D) * 0.9 : 0.3], ['k', c.k === 'side' ? cover((c.y - 4 + r * 2) * 0.5, D) * 0.5 : 0]);
        return { m: 'b', long: p.boar ? 2 : 1, over: ov };
      },
        leg: function (c) { var y = (c.b + 0.5) / D; return y > 7 ? { m: 'k' } : { m: 'b', over: [['k', p.mud ? dip(c, o.seed, 2.8) * 0.9 : p.belt && dark === 'k' ? 0.9 : p.boar ? 0.5 : 0]] }; },
        tail: function (c) {   // a curl drawn on one flat side of the tail's box
          if (c.f !== 'left') return null; var y = c.b, x = c.a;
          return (D === 2 ? ['..xx', '..xx', '.xx.', 'xx..', 'x..x', 'xxxx', '.xx.'] : ['.x', 'x.', 'xx'])[y] && (D === 2 ? ['..xx', '..xx', '.xx.', 'xx..', 'x..x', 'xxxx', '.xx.'] : ['.x', 'x.', 'xx'])[y][x] === 'x' ? { m: 's' } : null; } };
    } };

  A.goat = { name: 'Goat', bits: { }, stub: true, eyes: ['hazel', 'amber', 'blue'], ear: 'horn',
    colors: [['White', { b: '#D9D2C2', w: '#EEE9DD', k: '#8C7F6C', s: '#B4A78F' }], ['Tan', { b: '#B08A5E', w: '#DEC9A4', k: '#4A3325', s: '#8A6440' }], ['Brown', { b: '#7A5236', w: '#CBAE86', k: '#33231B', s: '#5A3A28' }], ['Grey', { b: '#8F8A82', w: '#D6D1C6', k: '#36322F', s: '#686259' }], ['Black', { b: '#453F3C', w: '#C2B59E', k: '#242020', s: '#5E5550' }]],
    patterns: [['Plain', {}], ['Dark back', { back: 1 }], ['Two-tone', { half: 1 }], ['Patches', { patch: [3.6, 0.42] }], ['Shaggy', { shaggy: 1 }], ['Belted', { plus: { trunk: function (c, seed, D) { return [['k', cover(Math.max(4.4 - c.z, c.z - 9.6) + rag(c, seed) * 0.9, D) * 0.9]]; }, leg: function () { return [['k', 0.75]]; } } }], ['Speckled', { plus: { trunk: specks('k', 0.8, 0.42, 0.7), leg: specks('k', 0.8, 0.38, 0.7) } }], ['White face', { plus: { trunk: function (c, seed, D) { return [['s', 0.35], ['w', c.part === 'mane' ? cover((2.2 - c.z + rag(c, seed) * 1.6), D) : 0]]; }, leg: foot('w', 4.6, 0.95) } }, { face: { 2: ['.wwwww', '.wwwww', 'wwwwww', 'wrrrww', 'wepeww', 'wwwwww', 'wwwwww', '.wwwww', '.wwwww', '..wwww', '..wwww', '.wwwww'], 1: ['.ww', 'www', 'wpw', 'www', '.ww', 'www'] }, muzzleTop: 'w', muzzle: 'w', tip: 'w' }]],
    face: { 2: ['..bb..', '...b..', '.K.b..', 'vrrr..', 'vepe..', '.vv...', 'kv....', '.kv...', '.Kv...', '..vv..', '..vww.', '.vwww.'], 1: ['.bb', 'K..', 'vp.', 'kv.', '.v.', 'vww'] },
    snout: { 2: ['.bb', 'vnv', 'vnv', 'WmW', '_ww', '__w'], 1: ['.b', 'nW', '_w'] }, tip: '.', muzzleTop: '.', beard: true,
    side: { 2: ['........', '........', '...b....', '..KkkK..', '..KSSkK.', '...KSSk.', 'v...KkK.', '.v......', '..v..B..', 'vv..B..B', 'wwv..B..', 'wwwv..B.'], 1: ['....', '.KkK', '..Sk', 'v...', '.v.B', 'wwB.'] },
    earBack: function (c) { return c.f === 'top' ? 'h' : (D2(c) ? c.b & 1 : c.b) ? 'H' : 'h'; }, earIn: 'h', chin: 'w', horn: '#A08C6E',
    make: function (o, D, R, p) {
      var pt = p.patch && patches(o.seed, D, p.patch[0], p.patch[1] + (R() - 0.5) * 0.08), a = 5.2 + R() * 2;
      return { trunk: function (c) {
        var r = rag(c, o.seed), ov = [under(c, o.seed, 5.6)];
        if (pt) ov.push(['k', pt(c) * 0.9]);
        if (p.half) ov.push(['k', cover(a - c.z + r * 1.4, D) * 0.95]);
        if (p.back || p.shaggy) ov.push(['s', c.k === 'up' ? cover((1.5 - c.s + r * 2) * 0.7, D) : 0]);
        if (p.back) ov.push(['k', c.k === 'up' ? cover((0.8 - c.s + r) * 0.8, D) * 0.9 : 0], ['s', c.k === 'side' ? cover((c.y - 4.6 + r * 1.4), D) * 0.8 : 0]);
        if (c.part === 'mane' && c.z < 2.4) ov.push(['w', cover((c.y - 2.4 - c.z + r * 1.8) * 0.9, D)]);                 // the beard, falling on the chest
        return { m: 'b', long: p.shaggy ? 2.6 : 1.3, over: ov };
      },
        leg: function (c) { var y = (c.b + 0.5) / D; return y > 7 ? { m: 'k' } : { m: 'b', over: [['k', p.back && c.f === 'front' ? 0.7 : p.half ? 0.5 * dip(c, o.seed, 5) : 0], ['s', dip(c, o.seed, 5.2) * 0.5]] }; },
        tail: function (c) { var y = (c.b + 0.5) / D; return y > 2.5 ? null : { m: p.back ? 's' : 'b', long: 1.5, over: [['w', c.f === 'front' ? 0.8 : 0]] }; } };
    } };
  function D2(c) { return c.D === 2; }

  A.panda = { name: 'Panda', bits: { ribs: 'broad', mask: 1, ears: 1, hide: 1, legs: 1 }, bald: true, eyes: ['dark', 'brown'], ear: 'round', flat: true,
    colors: [['Black', { b: '#DAD4C6', w: '#EFEBE0', k: '#2B2727', s: '#322D2C' }], ['Brown', { b: '#DDD0B8', w: '#EFE7D6', k: '#4E3525', s: '#5E412E' }], ['Grey', { b: '#D3D0C9', w: '#EAE8E2', k: '#4E4B4A', s: '#5C5857' }], ['Honey', { b: '#E0CDA8', w: '#F0E5CC', k: '#6B4224', s: '#7E5130' }]],
    patterns: [['Classic', { a: 0.6, z: 5.8 }], ['Wide band', { a: -1, z: 7.6 }], ['Thin band', { a: 1.8, z: 4.6 }], ['Dark belly', { a: 0.6, z: 5.8, belly: 1 }], ['Dappled', { a: 0.6, z: 5.8, plus: { trunk: function (c, seed, D) { return c.z > 7 ? specks('k', 1.3, 0.38, 0.95)(c, seed, D) : []; } } }], ['Saddle', { a: 0.6, z: 5.8, plus: { trunk: function (c, seed, D) { return [['k', c.z > 5 && c.k !== 'belly' ? cover((3.9 - c.s + rag(c, seed) * 1.6 - Math.max(0, c.z - 12)) * 0.8, D) : 0]]; } } }], ['Dark rump', { a: 0.6, z: 4.8, plus: { trunk: function (c, seed, D) { return [['k', cover(c.z - 11.6 + rag(c, seed) * 1.2, D)]]; } } }]],
    face: { 2: ['......', '.b..b.', '..ss..', '.ssss.', 'ssgps.', 'ssss..', '.ss...', '...bbb', '...bnn', 'B..bvn', '.B..mm', 'B.B...'], 1: ['...', '.s.', 'sp.', 's.b', '..n', 'B.K'] },
    side: { 2: ['........', '...b....', '........', '.....B..', '........', '...B..B.', '........', '.B...B..', '....B..B', '.B..B...', '..B..B.B', 'B..B.B.B'], 1: ['....', '.b..', '...B', '....', '.B.B', 'B.B.'] },
    earBack: function () { return 's'; }, earIn: 's', chin: 'B',
    make: function (o, D, R, p) {
      var lean = 0.12 + R() * 0.16, da = (R() - 0.5) * 0.7;
      return { trunk: function (c) {
        var r = rag(c, o.seed), q = c.k === 'side' ? (c.y - 2) * lean : 0;
        return { m: 'b', long: 1.4, over: [['k', cover(Math.min(c.z - p.a - da + q * 2 + (c.k === 'belly' ? 1.5 : 0), p.z + da + q * 2 - c.z) + r * 1.1, D)], ['k', p.belly ? cover((c.y - 5 + r * 1.6) * 0.8, D) : 0]] };
      },
        leg: function () { return { m: 's', long: 1.3 }; }, tail: function () { return null; } };
    } };

  A.capybara = { name: 'Capybara', bits: { ribs: 'broad', ears: 1, hide: 3 }, bald: true, eyes: ['dark', 'brown'], ear: 'small',
    colors: [['Brown', { b: '#8C6643', w: '#B69468', k: '#4A3324', s: '#A98257' }], ['Reddish', { b: '#95583A', w: '#BE8860', k: '#4E2C20', s: '#B0754E' }], ['Golden', { b: '#AE8752', w: '#D2B482', k: '#5E432B', s: '#C7A26A' }], ['Dark', { b: '#604A3A', w: '#8E745A', k: '#30241E', s: '#7A614A' }], ['Grey', { b: '#857B6C', w: '#AFA592', k: '#3E3832', s: '#9E9483' }]],
    patterns: [['Plain', {}], ['Grizzled', { tips: 1 }], ['Dark legs', { legs: 1 }], ['Wet', { wet: 1 }], ['Dark back', { plus: { trunk: spine('k', 4.4, 0.9) } }], ['Pale belly', { plus: { trunk: low('w', 3.2, 1), leg: foot('w', 4.4, 0.8) } }], ['Spotted', { plus: { trunk: specks('w', 1.1, 0.42, 0.75) } }]],
    face: { 2: ['.b..b.', 'BB....', 'rrB...', 'pg.b..', 'bb....', '.B..B.', '..B...', '.B....', 'B..B..', '.B.B..', 'B.B...', '.B.B..'], 1: ['.b.', 'b..', 'p..', 'B..', '.B.', 'B..'] },
    snout: { 2: ['Kkk', 'Knk', '.KK', '.BK', 'KKB', 'BBB'], 1: ['kk', '.K', 'BB'] }, tip: 'K', muzzle: '.', muzzleTop: '.',
    side: { 2: ['........', '...b....', 'rr...b..', 'pB.b....', 'B....B..', '..B....B', '.....B..', '.B......', '...B..B.', '.B...B..', '..B.B..B', 'B..B.B.B'], 1: ['....', '.b..', 'p...', '...B', '.B..', 'B.BB'] },
    earBack: function () { return 'K'; }, earIn: 'k', chin: 'B',
    make: function (o, D, R, p) {
      var line = 3.4 + R() * 1.4;
      return { trunk: function (c) {
        var r = rag(c, o.seed), tip = hash(Math.floor(c.z * D), Math.floor(c.s * D) + 60 * c.sg, o.seed);
        return { m: 'b', long: 1.6, over: [['s', p.tips ? (tip > 0.62 ? 0.75 : 0) : c.k === 'up' ? cover((1.6 - c.s + r * 2) * 0.5, D) * 0.5 : 0], ['k', p.tips && tip < 0.16 ? 0.5 : 0], ['w', c.k === 'belly' ? 0.5 : 0], ['k', p.wet ? cover((c.y - line + r * 0.9 + Math.sin(c.z * 0.9) * 0.3) * 0.9, D) * 0.7 : 0]] };
      },
        leg: function (c) { return { m: 'b', long: 1.2, over: [['k', p.wet ? 0.7 : p.legs ? cover(((c.b + 0.5) / D - 1.6 + rag(c, o.seed) * 1.5) * 0.6, D) * 0.85 : dip(c, o.seed, 6.8) * 0.7]] }; },
        tail: function () { return null; } };
    } };

  /* ===== the second dozen ===== */
  function flat(c) { return [c.z, c.k === 'up' ? c.x : c.sg * c.s]; }   // the hide laid flat: along, and out from the spine
  function gauze(c, seed, size, share) { return cover((P.noise3(c.z / size, c.s / size, c.sg * 3, seed + 21) - 1 + share) * size * 1.6 + rag(c, seed) * 0.5, c.D); }
  /* Closed cells with a light line between them, as on a giraffe. Gives how deep inside its cell a spot is, in model pixels. */
  function cells(seed, size) {
    function pt(i, j) { return [(i + 0.5 + (hash(i, j, seed) - 0.5) * 0.7 + (j & 1) * 0.5) * size, (j + 0.5 + (hash(i, j, seed + 1) - 0.5) * 0.6) * size]; }
    return function (z, u) {
      var I = Math.floor(z / size), J = Math.floor(u / size), a = null, da = 1e9, b = 1e9, i, j, q, d, k;
      for (i = I - 2; i <= I + 2; i++) for (j = J - 2; j <= J + 2; j++) { q = pt(i, j); d = Math.pow(q[0] - z, 2) + Math.pow(q[1] - u, 2); if (d < da) { da = d; a = q; k = hash(i, j, seed + 2); } }
      for (i = I - 2; i <= I + 2; i++) for (j = J - 2; j <= J + 2; j++) { q = pt(i, j); if (q[0] === a[0] && q[1] === a[1]) continue; var nx = q[0] - a[0], ny = q[1] - a[1], n = Math.sqrt(nx * nx + ny * ny); d = ((a[0] + q[0]) / 2 - z) * nx / n + ((a[1] + q[1]) / 2 - u) * ny / n; if (d < b) b = d; }
      return [b, k];
    };
  }

  A.fox = { name: 'Fox', bits: { ribs: 'slim', tail: 1, ears: 1, legs: 1 }, fang: true, eyes: ['amber', 'gold', 'brown'], ear: 'point',
    colors: [['Red', { b: '#BE6530', w: '#E8DECB', k: '#2B201D', s: '#8A4322' }], ['Arctic', { b: '#D9D7D0', w: '#F0EEE8', k: '#8D8A86', s: '#BDBAB3' }, 'blue'], ['Silver', { b: '#4A4848', w: '#CFCBC2', k: '#201E1F', s: '#8E8C88' }], ['Sandy', { b: '#CFA670', w: '#EFE3CA', k: '#7A5638', s: '#B28754' }], ['Chestnut', { b: '#8F4F2E', w: '#E2D3BA', k: '#241A18', s: '#6A3620' }]],
    patterns: [['Classic', {}], ['Cross', { cross: 1 }], ['Dark legs', { high: 1 }], ['Frosted', { frost: 1 }], ['Pale belly', { lo: 3.7, pale: 1 }]],
    face: { 2: ['......', '..b...', '...b..', '..rrr.', '.vep..', '.wwv..', 'wwww..', 'wwww..', 'wwww..', 'vwww..', '.Www..', '.vWW..'], 1: ['...', '.b.', '.p.', 'wwB', 'ww.', '.W.'] },
    snout: { 2: ['bnn', 'bnn', 'wwN', 'wwm', 'wmW', 'WWW'], 1: ['bn', 'wm', 'WW'] }, muzzleTop: '.',
    side: { 2: ['........', '........', '...b....', '......B.', '........', 'wv......', 'wwv....B', 'wwwv....', 'wwwwv..B', 'vwwwwv..', '.WwwwwvB', '.vWWWwwv'], 1: ['....', '.b..', '....', 'wv..', 'wwv.', '.Wwv'] },
    earBack: function (c) { return c.f === 'front' && c.b >= c.D ? '.' : 'k'; }, earIn: 'v', chin: 'w',
    make: function (o, D, R, p) {
      var lo = (p.lo || 5.2) + R() * 0.7, leg = p.high ? 1.4 : p.pale ? 5.6 : 3.4 + R();
      return { trunk: function (c) {
        var r = rag(c, o.seed), ov = [['s', c.k === 'up' ? cover((1.3 - c.s + r * 2) * 0.6, D) * 0.5 : 0]];
        if (p.cross) ov.push(['k', c.k === 'up' ? cover((1 - c.s + r) * 0.8, D) : 0], ['k', c.k === 'side' || c.k === 'up' ? cover(1.1 - Math.abs(c.z - 3.6 + (c.k === 'side' ? c.y * 0.1 : 0)) + r * 0.8, D) * (c.y > 5 && c.k === 'side' ? 0.4 : 1) : 0]);
        if (p.frost) ov.push(['w', hash(Math.floor(c.z * D), Math.floor(c.s * D) + 60 * c.sg, o.seed) > 0.68 ? 0.55 : 0]);
        ov.push(under(c, o.seed, lo)); return { m: 'b', long: 1.4, over: ov };
      },
        leg: function (c) { return { m: 'b', over: [['k', dip(c, o.seed, leg)]] }; },
        tail: function (c) { return { m: 'b', long: 1.6, over: [['k', cover(1.2 - Math.abs((c.b + 0.5) / D - 5) + (hash(c.a + turnOf(c), 6, o.seed) - 0.5), D) * 0.5], ['w', dip(c, o.seed, 5.9)]] }; } };
    } };

  A.zebra = { name: 'Zebra', bits: { ribs: 'broad', crest: 1, hide: 2, ears: 1 }, eyes: ['dark', 'brown'], ear: 'point',
    colors: [['Black', { b: '#DDD9CE', w: '#EFECE4', k: '#262324' }], ['Brown', { b: '#E0D2B8', w: '#EFE6D3', k: '#5A3A28' }], ['Grey', { b: '#D3D1CB', w: '#E9E8E3', k: '#63605F' }], ['Golden', { b: '#EBDCBB', w: '#F3EAD5', k: '#B0813F' }], ['Night', { b: '#39363A', w: '#57535A', k: '#D5D0C4' }]],
    patterns: [['Classic', { gap: [2.2, 3], wide: [1.05, 1.15] }], ['Thin', { gap: [1.55, 2], wide: [0.6, 0.85] }], ['Broad', { gap: [3.4, 4.2], wide: [1.8, 2.1] }], ['Shadow', { gap: [3.1, 4], wide: [1.1, 1.15], shade: 1 }], ['Half', { gap: [2.1, 3], wide: [1, 1.1], half: 1 }]],
    face: { 2: ['k..k.k', '.k.k.k', '.k.k.k', '.krrr.', 'k.ep.k', 'k..k.k', '.k..k.', '.k.k..', 'k..k..', '.k.K..', '.KkK..', 'KKKK..'], 1: ['k.k', '.k.', 'kp.', '.kB', 'k..', '.K.'] },
    snout: { 2: ['.k.', 'kkK', 'knk', 'knk', 'kkk', 'KKK'], 1: ['Kk', 'nk', 'kk'] }, tip: 'k', muzzle: 'k', muzzleTop: 'K',
    side: { 2: ['.k..k..k', '.k..k..k', '.k...k..', 'k...k...', '...k...k', 'kk...k..', '..kk..k.', 'k...k..k', '.kk..k..', 'K..k..k.', 'KK..k..k', 'KKK..k..'], 1: ['k.k.', 'k.k.', '.k.k', 'k..k', 'K.k.', 'KK.k'] },
    top: { 2: ['k..kkk', '.k..kk', 'k..kkk', '.k..kk', 'k..k.k', '.k..kk', 'k..k.k', '.k...k'], 1: ['k.k', '.kk', 'k.k', '.kk'] },
    earBack: function (c) { return c.f === 'top' || c.b === 0 ? 'k' : '.'; }, earIn: 'K', chin: 'k', back: 'k',
    make: function (o, D, R, p) {
      var t = 2 - D, gap = p.gap[t] * (0.95 + R() * 0.12), ph = R() * gap, st = bands, end = p.half ? 7 + R() * 2 : 99;
      function bands(c) {   // upright bands that lean back over the rump and thin out at the belly
        var lean = c.z > 9 ? (c.z - 9) * 0.05 * Math.max(0, 8 - c.s) : 0, u = c.z + lean + ph + (P.noise3(c.z / 3, c.s / 2.6, c.sg * 2, o.seed) - 0.5) * (t ? 0.9 : 1.7), i = Math.floor(u / gap), w = p.wide[t] * (0.85 + hash(i, c.sg, o.seed) * 0.35);
        return cover(w / 2 * Math.min(1, (11.6 - c.s) / 3.4) - Math.abs(u - (i + 0.5) * gap) + rag(c, o.seed) * 0.12, D);
      }
      return { trunk: function (c) {
        var q = st(c) * (c.k === 'belly' ? 0.35 : 1), r = rag(c, o.seed), ov = [];
        if (c.z > end) q *= cover((end + 3 - c.z + r * 2) * 0.4, D) ? 0.6 : 0;
        if (p.shade) ov.push(['k', cover(0.45 - Math.abs((c.z + ph) % gap - (t ? 0 : 0.1)), D) * 0.35]);
        if (p.half) ov.push(['s2', 0], ['k', c.z > end - 1 && c.k !== 'belly' ? 0.28 : 0]);
        ov.push(['k', q]);
        if (c.k === 'up' && c.part === 'mane' && c.s < 1) ov.push(['k', Math.floor(c.z * (D === 2 ? 1 : 1)) % 2 || c.s < 0.5 ? 1 : 0]);                 // the standing mane
        else if (c.k === 'up' && c.s < 0.6) ov.push(['k', 0.9]);
        return { m: 'b', long: 0.7, over: ov };
      },
        leg: function (c) { var y = (c.b + 0.5) / D; return y > 7 ? { m: 'r' , o: 1 } : { m: 'b', over: [['k', p.half ? 0 : rings(c, o.seed, D === 2 ? [0.9, 2.2, 3.5, 4.8, 6] : [1.5, 3.5, 5.5], false, 0.5)]] }; },
        tail: function (c) { var y = (c.b + 0.5) / D; if (!cord(c, 0, 5.2) && y < 5) return null; return y > 4.9 ? { m: 'k', long: 1.6 } : { m: 'b', over: [['k', Math.floor(y * D / (D === 2 ? 2 : 1)) % 2 ? 0.9 : 0]] }; } };
    } };

  A.skunk = { name: 'Skunk', bits: { ribs: 'slim', crest: 1, tail: 1, hide: 1 }, eyes: ['hazel', 'dark'], ear: 'small',
    colors: [['Black', { b: '#353133', w: '#EAE6DB', k: '#1E1B1D', s: '#5A5456' }], ['Brown', { b: '#553B2C', w: '#EADFCB', k: '#2E1F18', s: '#7A5A44' }], ['Grey', { b: '#6A6769', w: '#EFECE5', k: '#383637', s: '#8F8C8C' }], ['Cream', { b: '#B79468', w: '#F2E9D6', k: '#6F5236', s: '#CDB089' }]],
    patterns: [['Two stripes', { a: 0.9, b: 3 }], ['One stripe', { a: -1, b: 1.8 }], ['White back', { a: -1, b: 5.4, hood: 1 }, { top: { 2: ['...www'], 1: ['.ww'] } }], ['Spotted', { dash: 1 }], ['Swirled', { swirl: 1 }]],
    face: { 2: ['....ww', '....ww', '....vw', '.srr.w', '.gep.w', '.S...w', '.....v', '..b...', '......', '.B.B..', '..B...', '.B.B..'], 1: ['..w', '..w', 'gpw', '...', '.b.', 'B..'] },
    snout: { 2: ['.nn', 'bnn', '..N', 'SSm', 'SmS', '...'], 1: ['.n', 'Sm', '..'] }, muzzle: '.', muzzleTop: '.',
    side: { 2: ['........', '...b....', '......b.', '.b......', '...b..B.', '........', '..B..b..', '.b....B.', '....B...', '.B....b.', '...B..B.', 'B..B.B.B'], 1: ['....', '.b..', '...b', '....', '.B.b', 'B.B.'] },
    top: { 2: ['...www', '...www', '....ww', '....ww'], 1: ['.ww', '..w'] },
    earBack: function () { return 'S'; }, earIn: 's', chin: '.', back: '.',
    make: function (o, D, R, p) {
      var w = (R() - 0.5) * 0.5, join = 1.6 + R() * 1.6, sp = p.dash && P.rng(o.seed * 3), rows = [];
      if (sp) for (var i = 0; i < 4; i++) for (var z = sp() * 2; z < 15; z += 2.6 + sp() * 1.6) rows.push([z, 1.6 + i * 2.2 + (sp() - 0.5) * 0.5, 0.8 + sp() * 0.6]);
      return { trunk: function (c) {
        var r = rag(c, o.seed), v = 0;
        if (c.k !== 'belly') {
          if (sp) rows.forEach(function (q) { v = Math.max(v, cover(Math.min(q[2] - Math.abs(c.z - q[0]), 0.55 - Math.abs(c.s - q[1])) + r * 0.2, D)); });
          else if (p.swirl) v = cover(0.8 - Math.abs(c.s - 3.4 - Math.sin(c.z * 0.75 + (c.sg > 0 ? 0 : 1)) * 1.5) + r * 0.5, D);
          else { var lift = c.z > 9 ? (c.z - 9) * 0.22 : 0; v = cover(Math.min(p.b + w + lift - c.s, c.s - (p.a < 0 || c.z < join || p.hood ? -9 : p.a + (c.z - join > 1 ? 0 : 0.4 - (c.z - join) * 0.4))) + r * 0.7, D); }
          if (c.k === 'front') v = c.y < 1.5 ? v : 0;
        }
        return { m: 'b', long: 1.5, over: [['w', v]] };
      },
        leg: function (c) { return { m: 'b', long: 1.2, over: [['k', dip(c, o.seed, 6.6) * 0.7]] }; },
        tail: function (c) { var y = (c.b + 0.5) / D, m = hash(c.a + turnOf(c), Math.floor(y / 1.6), o.seed); return { m: 'b', long: 2, over: [['w', c.f === 'back' || c.f === 'bottom' ? 1 : (y > 5 || m > 0.55) ? 0.9 : 0]] }; } };
    } };

  A.badger = { name: 'Badger', bits: { ribs: 'broad', mask: 1, hide: 2, legs: 1 }, fang: true, stub: true, eyes: ['hazel', 'dark', 'brown'], ear: 'small',
    colors: [['Grey', { b: '#8E8A84', w: '#ECE8DD', k: '#262223', s: '#BAB5AB' }], ['Brown', { b: '#8A7156', w: '#EFE6D2', k: '#33231B', s: '#B49A78' }], ['Silver', { b: '#B0AEA9', w: '#F2F0EA', k: '#46444A', s: '#D3D1CB' }], ['Sandy', { b: '#B89467', w: '#F0E5CE', k: '#7A4A28', s: '#D2B88E' }], ['Dark', { b: '#5B5654', w: '#DDD8CC', k: '#1C191A', s: '#7E7977' }]],
    patterns: [['Classic', {}], ['Broad mask', {}, { face: { 2: ['vkkkkw', 'wkkkkw', 'wkkkkw', 'kkkkkw', 'kkgekw', 'kkkkkw', 'wkkkk.', 'wkkkk.', 'wwkkk.', 'wwkkw.', 'WWww..', 'KWWW..'], 1: ['kkw', 'kkw', 'kew', 'kkw', 'wkw', 'WWW'] } }], ['White line', { line: 1 }], ['Honey', { honey: 1 }, { face: { 2: ['wwwwww', 'wwwwww', 'qqwwww', 'kkqqqq', 'kkgekk', 'kkkkkk', 'kkkk..', 'kkkk..', 'kkkk..', 'kkkk..', 'kkkk..', 'kkkk..'], 1: ['www', 'wqw', 'kek', 'kkk', 'kkk', 'kkk'] }, side: { 2: ['wwwwwwww', 'wwwwwwww', 'qqwwwwww', 'kkqqqwww', 'kkkkkqqq', 'kkkkkkkk'], 1: ['wwww', 'qwww', 'kkqq', 'kkkk'] }, top: { 2: ['wwwwww'], 1: ['www'] }, snout: { 2: ['knn', 'knn', 'kkN', 'kkM', 'kMk', 'kkk'], 1: ['kn', 'kk', 'kk'] }, muzzle: 'k', muzzleTop: 'k', chin: 'k' }]],
    face: { 2: ['wwkkww', 'wwkkww', 'wwkkww', 'wkkkkw', 'wkgekw', 'wwkkww', 'wwkk..', 'wwkk..', 'wwwk..', 'Wwww..', 'KWww..', 'kKWW..'], 1: ['wkw', 'wkw', 'wew', 'wkw', 'wkw', 'KWW'] },
    snout: { 2: ['wnn', 'wnn', 'wwN', 'wwm', 'wmW', 'WWW'], 1: ['wn', 'wm', 'WW'] }, muzzleTop: 'w',
    side: { 2: ['kkkkk.s.', 'wkkkkk..', 'wwwkkkks', 'wwwwwkk.', 'wwwwwwS.', 'wwwwww.s', 'wwwwwS..', 'wwwwwS.s', 'wwwwS...', 'Wwwqkkkk', 'kkkkkkkk', 'kkkkkkkk'], 1: ['kkk.', 'wwkk', 'www.', 'wwwS', 'wwqk', 'kkkk'] },
    top: { 2: ['.kk.ww', 'kkk.ww', 'wkkwww', 'wkkkww', 'wwkkww'], 1: ['kkw', 'wkw'] },
    earBack: function (c) { return c.f === 'front' ? 'w' : 'k'; }, earIn: 'k', chin: 'k', back: 'k',
    make: function (o, D, R, p) {
      var lo = 4.6 + R() * 0.8, back = 2.6 + R() * 1.2;
      return { trunk: function (c) {
        var r = rag(c, o.seed), tip = hash(Math.floor(c.z * D), Math.floor(c.s * D * 0.5) + 60 * c.sg, o.seed), ov = [];
        if (p.honey) return { m: 'k', long: 1.6, over: [['w', c.k === 'belly' ? 0 : cover(back + 1.6 - c.s + r * 1.4, D)], ['s', c.k !== 'belly' && c.s < back + 1 && tip > 0.6 ? 0.6 : 0], ['b', c.k !== 'belly' ? cover(0.6 - Math.abs(c.s - back - 1.4) + r, D) * 0.5 : 0]] };
        ov.push(['s', tip > 0.6 ? 0.7 : 0], ['k', tip < 0.14 ? 0.5 : 0]);
        if (p.line) ov.push(['w', c.k === 'up' ? cover(0.9 - c.s + r * 0.5, D) : 0], ['k', c.k === 'up' ? cover(0.6 - Math.abs(c.s - 1.6) + r * 0.5, D) * 0.6 : 0]);
        ov.push(under(c, o.seed, lo, 'k')); return { m: 'b', long: 2, over: ov };
      },
        leg: function (c) { var y = (c.b + 0.5) / D; return { m: 'k', long: 1.2, over: [['w', y > 7.4 && c.f === 'front' && (D === 1 || c.a % 2 === 0) ? 0.6 : 0]] }; },
        tail: function (c) { var y = (c.b + 0.5) / D; return y > 4 ? null : { m: p.honey ? 'k' : 's', long: 1.6, over: [['w', p.honey ? (c.f === 'back' ? 1 : 0) : 0.4]] }; } };
    } };

  A.leopard = { name: 'Leopard', bits: { ribs: 'slim', tail: 1, hide: 2 }, fang: true, eyes: ['gold', 'green', 'amber'], nose: SKIN, ear: 'round',
    colors: [['Golden', { b: '#C8954C', w: '#E9D9B6', k: '#2E211B', s: '#9A6328' }], ['Pale', { b: '#D9C08E', w: '#EFE4C8', k: '#4A382A', s: '#B08C54' }], ['Black', { b: '#393539', w: '#4C474C', k: '#19171A', s: '#2B282C' }], ['Rosy', { b: '#CF8A5E', w: '#EBD2BA', k: '#6E3426', s: '#A85E3C' }]],
    patterns: [['Rosettes', { dz: [5, 3.4], du: [4.6, 2.8] }], ['Big rosettes', { dz: [6.6, 4.4], du: [6, 4], big: 1 }], ['Small spots', { dz: [3.4, 2.4], du: [2.8, 2], little: 1 }], ['Dark back', { dz: [5, 3.4], du: [4.6, 2.8], back: 1 }], ['Clouds', { cloud: 1 }]],
    face: { 2: ['.k.k.k', 'k..k..', '.k..k.', '.wrrr.', 'k.ep..', '.wwwv.', 'wwwv..', 'wkwk..', 'wwww..', 'kwkw..', 'vWww..', '.WWw..'], 1: ['k.k', '.b.', 'wp.', 'kwB', 'wk.', 'vW.'] },
    snout: { 2: ['bnn', 'vnn', 'wwN', 'wwm', 'wmW', 'WWW'], 1: ['bn', 'wm', 'WW'] },
    side: { 2: ['.k..k..k', '...k..k.', 'k.k..k..', '.....k.k', 'k..k....', '..k..k.k', 'w...k...', 'wwk...k.', 'wwwv.k..', 'wkwwv..k', 'wwwwwk..', 'WWWWwv.k'], 1: ['.k.k', 'k.k.', '...k', 'vk..', 'ww.k', 'wWv.'] },
    top: { 2: ['.k..k.', 'k..k.k', '..k...', '.k..k.', 'k..k..', '..k..k', '.k..k.', 'k..k..'], 1: ['k.k', '.k.', 'k..', '.k.'] },
    earBack: function (c) { return c.D === 2 && c.f === 'back' && c.b > 0 && c.b < 3 && c.half === 1 ? 'w' : 'k'; }, earIn: 'v',
    make: function (o, D, R, p) {
      var t = 2 - D, set = ROSE[D], lo = 5 + R() * 0.7, sp = p.cloud ? null : spots(o.seed, D, { stamps: p.little ? BLOT[D].stamps : p.big ? set.big : set.stamps, little: set.little, small: p.little ? 0 : 0.16, dz: p.dz[t] * (1 + R() * 0.08), du: p.du[t], jit: t ? 0.9 : 1.3, skip: 0 }), cl = p.cloud && cells(o.seed, D === 2 ? 3.7 : 4.6);
      return { trunk: function (c) {
        var ov = [under(c, o.seed, lo)], r = rag(c, o.seed), q;
        if (cl) { var f = flat(c); q = cl(f[0], f[1])[0]; if (c.k !== 'belly') ov.push(['s', cover(q - 0.35 + r * 0.2, D) * 0.8], ['k', q > 0.3 && q < (D === 2 ? 0.95 : 1.1) && hash(Math.floor(c.z), Math.floor(c.s), o.seed) > 0.25 ? 0.9 : 0]); }
        else { q = sp(c); if (q && c.k !== 'belly') ov.push(q === 's' ? ['s', 0.85] : ['k', q === 'k' ? 1 : 0.6]); else if (q === 'k') ov.push(['k', 0.5]); }
        if (p.back) ov.push(['k', c.k === 'up' ? cover((1.9 - c.s + r * 2) * 0.7, D) * 0.9 : 0]);
        return { m: 'b', over: ov, long: 0.9 };
      },
        leg: function (c) { var y = Math.floor(c.b / D), q = hash(Math.floor((c.a + turnOf(c) / 9 * c.w + (y % 2)) / D), y, o.seed); return { m: 'b', over: [['w', dip(c, o.seed, 6.2) * 0.8], ['k', q > 0.52 && y < 7 && (t || (c.a + c.b * 3 + y) % 4 !== 0) ? 0.95 : 0]] }; },
        tail: function (c) { return { m: 'b', over: [['w', c.f === 'front' ? 0.7 : 0], ['k', Math.max(rings(c, o.seed, t ? [1.5, 3.5, 5.5] : [1, 2.5, 4, 5.5], true), dip(c, o.seed, 6.9))]] }; } };
    } };

  A.cheetah = { name: 'Cheetah', bits: { ribs: 'slim', tail: 1, hide: 1 }, fang: true, eyes: ['amber', 'gold'], ear: 'small',
    colors: [['Golden', { b: '#D0A05C', w: '#F0E4C8', k: '#2A1F1B', s: '#B07F40' }], ['Pale', { b: '#E0CBA0', w: '#F4EDDC', k: '#5A4634', s: '#C6A874' }], ['Red', { b: '#C07F48', w: '#ECD8BA', k: '#38211A', s: '#9A5C30' }], ['Snow', { b: '#DCD7CC', w: '#F2EFE8', k: '#5E5650', s: '#BDB6AA' }]],
    patterns: [['Spotted', {}], ['King', { king: 1 }], ['Fine spots', { fine: 1 }], ['Woolly', { wool: 1 }]],
    face: { 2: ['..b...', '.k..k.', '...b..', '..rrr.', '.wep..', '.wwwk.', 'bwwk..', '.wwk..', 'wwkw..', 'wwkw..', 'vWkw..', '.WWk..'], 1: ['.b.', 'k.k', 'wp.', 'wk.', 'wk.', 'Wk.'] },
    snout: { 2: ['bnn', 'wnn', 'wwN', 'wwm', 'wmW', 'WWW'], 1: ['bn', 'wm', 'WW'] }, muzzleTop: '.',
    side: { 2: ['........', '..k..k..', '........', '....k..k', '........', '..k..k..', 'w.......', 'ww..k..k', 'wwv.....', 'wwwv.k..', 'wwwww..k', 'WWWWwv..'], 1: ['....', '.k.k', '....', 'v.k.', 'wv..', 'wWvk'] },
    earBack: function (c) { return c.f === 'front' ? '.' : 'k'; }, earIn: 'w',
    make: function (o, D, R, p) {
      var t = 2 - D, lo = 5 + R() * 0.7, sp = spots(o.seed, D, D === 2 ? { stamps: p.fine ? [['k'], ['kk']] : [['kk', 'kk'], ['kk', 'kK'], ['Kk', 'kk']], little: [['k', 'k'], ['kk']], small: 0.25, dz: p.fine ? 2.8 : 3.6, du: p.fine ? 2.2 : 3, jit: 0.9 } : { stamps: [['k']], little: [['K']], small: p.fine ? 0.5 : 0.1, dz: p.fine ? 2 : 2.8, du: 2, jit: 0.6 });
      return { trunk: function (c) {
        var q = sp(c), r = rag(c, o.seed), ov = [under(c, o.seed, lo)];
        if (p.wool) ov.push(['w', c.k === 'up' && c.s < 1.6 + r ? 0.6 : 0]);
        if (p.king) { ov.push(['k', c.k === 'up' ? cover(0.55 - Math.abs(c.s - 1.1 - Math.sin(c.z * 0.9) * 0.25) + r * 0.2, D) : 0], ['k', c.k === 'side' ? gauze(c, o.seed, 1.7, 0.46) : 0]); if (q && c.k === 'up' && c.s > 2) ov.push(['k', 0.9]); }
        else if (q) ov.push(['k', c.k === 'belly' ? 0.3 : q === 'k' ? 1 : 0.55]);
        return { m: 'b', long: p.wool ? 2.4 : 0.8, over: ov };
      },
        leg: function (c) { var y = Math.floor(c.b / D), q = D === 2 ? ((c.a >> 1) + (c.b >> 1)) % 2 === 0 && (c.b >> 1) % 2 === 0 && c.a % 2 === 0 : hash(c.a + turnOf(c), y, o.seed) > 0.66; return { m: 'b', over: [['k', q && y < 7 ? 0.9 : 0], ['w', dip(c, o.seed, 7) * 0.7]] }; },
        tail: function (c) { var y = (c.b + 0.5) / D; return { m: 'b', over: [['k', y < 4 ? (hash(c.a + turnOf(c), Math.floor(y), o.seed) > 0.72 ? 0.9 : 0) : rings(c, o.seed, D === 2 ? [4.4, 5.9] : [4.5, 6.5], false, 0.8)], ['w', dip(c, o.seed, 6.9)]] }; } };
    } };

  A.sheep = { name: 'Sheep', bits: { ribs: 'broad', hide: 4, mane: 1, ears: 1 }, stub: true, eyes: ['dark', 'brown', 'gold'], ear: 'none',
    colors: [['White', { b: '#DFD9CB', w: '#F3EFE5', k: '#4A403A', s: '#C9AC94' }], ['Black', { b: '#4B4544', w: '#6A6361', k: '#201D1D', s: '#7A6C64' }], ['Brown', { b: '#83614A', w: '#A5836A', k: '#33241D', s: '#C2A488' }], ['Grey', { b: '#9C9892', w: '#BFBBB4', k: '#36322F', s: '#54504E' }], ['Pink', { b: '#DDA3AC', w: '#F0C6CB', k: '#4A403A', s: '#D8BFA8' }]],
    patterns: [['Woolly', {}], ['Dark face', { dark: 1 }], ['Ram', { ram: 1 }, { side: { 2: ['w..w..w.', '.HHHH.w.', 'HhhhhH..', 'hhHHhhH.', 'hH..HhhH', 'H.hh.HhH', '.Hhh.HhH', 'HhH..hhH', 'hhHHhhH.', 'HhhhhH..', '.HHHH..w', 'w..w..w.'], 1: ['.HH.', 'HhhH', 'h.HH', 'HHhH', '.hH.', 'w..w'] }, face: { 2: ['.w..w.', 'w..w..', '.w..w.', 'Hrrrss', 'h.gpss', 'hSssss', 'Hsssss', '.sssss', 'dsssss', '.sssss', 'w.dsss', '.w.ddd'], 1: ['w.w', '.ws', 'hps', 'hss', '.ss', 'w.d'] } }], ['Shorn', { shorn: 1 }], ['Patched', { patch: 1 }]],
    face: { 2: ['.w..w.', 'w..w..', '.w..w.', '.rrrss', 'w.gpss', '.sssss', 'dsssss', '.sssss', 'dsssss', '.dssss', 'w.dsss', '.w.ddd'], 1: ['w.w', '.ws', '.ps', '.ss', 'dss', 'w.d'] },
    snout: { 2: ['sss', 'sns', 'sSn', 'ssm', 'dMs', 'ddd'], 1: ['ss', 'sn', 'dd'] }, tip: 's', muzzle: 's', muzzleTop: 's',
    side: { 2: ['.w..w..w', 'w..w..w.', '.w..w..w', '..sssss.', '.ssdddss', '..ssssd.', 's..ddd.w', 'ss..w..w', 'ds.w..w.', 'd.w..w..', '.w..w..w', 'w..w..w.'], 1: ['w.w.', '.w.w', '.sss', 's.d.', 'd.w.', '.w.w'] },
    top: { 2: ['.w..w.', 'w..w..', '..w..w', '.w..w.'], 1: ['w.w', '.w.'] },
    earBack: function () { return 's'; }, earIn: 'd', chin: 's', horn: '#D8C49A',
    make: function (o, D, R, p) {
      var pt = p.patch && patches(o.seed, D, 3.6, 0.42), lo = 3.4 + R() * 1.4, S = D === 2 ? 3 : 2, dark = p.dark ? 'k' : 's';
      function curl(c) {   // small round tufts, lit at the top, dark where they meet
        var g = P.lie(c), i = g[0] + (Math.floor(g[1] / S) & 1 ? S >> 1 : 0), x = ((i % S) + S) % S, y = ((g[1] % S) + S) % S, h = hash(Math.floor(i / S), Math.floor(g[1] / S), o.seed);
        return S === 3 ? (y === 0 && x < 2 ? 1.5 : x === 2 || y === 2 ? -1.7 : 0.2) + (h - 0.5) * 1.4 : (x + y === 0 ? 1.1 : x + y === 2 ? -1.3 : 0) + (h - 0.5);
      }
      return { trunk: function (c) {
        if (p.shorn) return { m: 'b', long: 0.7, over: [['s', 0.45], ['w', c.part === 'mane' && c.z < 1.6 ? 0.7 : 0], ['w', gauze(c, o.seed, 1.6, 0.36) * 0.7]] };
        return { m: 'b', o: curl(c), over: pt ? [['k', pt(c) * 0.75]] : [] };
      },
        leg: function (c) { var y = (c.b + 0.5) / D, wool = !p.shorn && y < lo + (hash((c.a >> (D - 1)) + turnOf(c), 2, o.seed) - 0.5) * 0.9; return y > 7 ? { m: 'k' } : wool ? { m: 'b', o: curl(c) } : { m: dark, o: p.dark ? 0.6 : -0.3 }; },
        tail: function (c) { var y = (c.b + 0.5) / D; return y > 3 ? null : { m: 'b', o: curl(c) }; },
        skin: p.dark ? { s: ['k', 0.9], d: ['k', -0.4] } : null };
    } };

  A.deer = { name: 'Deer', bits: { ribs: 'slim', hide: 2 }, stub: true, eyes: ['dark', 'brown'], ear: 'fork',
    colors: [['Tawny', { b: '#AD7442', w: '#EBDCC0', k: '#4A2F20', s: '#8A5630', h: '#5B3F2A' }], ['Brown', { b: '#7E583C', w: '#DCCBAE', k: '#35241B', s: '#5F4030', h: '#C09A66' }], ['Red', { b: '#A2532F', w: '#E8D2B4', k: '#44241A', s: '#7E3E24', h: '#4A3224' }], ['Grey', { b: '#8D857A', w: '#E0DACC', k: '#3A3430', s: '#6C645B', h: '#4F3A2C' }], ['Cream', { b: '#D0B78E', w: '#F3EBDA', k: '#6E4E34', s: '#AE9068', h: '#6A4A32' }]],
    patterns: [['Spotted', { spot: 1 }], ['Plain', {}], ['Dark back', { back: 1 }], ['Reindeer', { rein: 1 }, { face: { 2: ['s.bb..', '.s.b..', 's.....', '.srrr.', 's.ep..', '.sss..', 'sSs...', 'ssss..', 'Ssss..', 'wSss..', 'wwSs..', 'wwwS..'], 1: ['s.b', '.s.', 'sp.', 'ss.', 'ws.', 'ww.'] } }], ['Piebald', { pie: 1 }]],
    face: { 2: ['..bb..', '...b..', '..s.S.', '.vrr..', '.vep..', '.wvv..', '.v....', '.b....', '..v...', '.vv...', 'vwwv..', 'wwww..'], 1: ['.bb', '.s.', 'wp.', '.v.', '...', 'vw.'] },
    snout: { 2: ['.nn', '.nn', 'wnN', 'wwm', 'wwW', 'WWW'], 1: ['.n', 'wm', 'WW'] }, muzzleTop: '.',
    side: { 2: ['....KKk.', '...KvvK.', '..KvvvK.', '..KvvK..', '...KK...', '........', '.....B..', 'v...B...', 'vv....B.', 'wv..B..B', 'wwv..B..', 'wwwwv..B'], 1: ['..Kk', '.KvK', '..K.', '....', 'v.B.', 'wwv.'] },
    earArt: function (c, D) { var up = c.f === 'top' || c.b < D; return D === 2 ? (up && (c.b === 0 || c.f === 'top') ? { m: 't', o: 1 } : c.b === 1 ? { m: 'h', o: 0.9 } : { m: 'h', o: -0.8 }) : up ? { m: 't', o: 0.6 } : { m: 'h', o: -0.3 }; },   // pale tips on dark beams, so antlers show on any background
    earBack: function () { return 'h'; }, earIn: 'h', chin: 'w', horn: '#5B3F2A',
    make: function (o, D, R, p) {
      var sp = (p.spot || p.pie) && spots(o.seed, D, D === 2 ? { stamps: [['w'], ['ww'], ['w', 'w'], ['ww', 'w.']], little: [['w']], small: 0.3, dz: 3.4, du: 2.7, jit: 1.2, skip: 0.08 } : { stamps: [['w']], little: [['w']], small: 0, dz: 2.8, du: 2, jit: 0.9, skip: 0.12 }), pt = p.pie && patches(o.seed, D, 3.4, 0.46), lo = 5.4 + R() * 0.6;
      return { trunk: function (c) {
        var r = rag(c, o.seed), ov = [];
        if (p.rein) return { m: 's', long: 1.8, over: [['b', cover((c.z - 7 + r * 3) * 0.4, D) * 0.5], ['w', c.part === 'mane' ? cover((4.6 - c.z + c.y * 0.22 + r * 2.4 - (c.k === 'up' ? 1.6 : 0)) * 0.7, D) : 0], ['w', c.k === 'side' && c.part === 'body' ? cover(0.7 - Math.abs(c.y - 5.2) + r, D) * 0.7 : 0], ['w', c.k === 'rear' ? 0.9 : 0]] };
        if (c.k === 'up') ov.push(['s', cover((1.1 - c.s + r * 1.2) * 0.7, D) * (p.back ? 1 : 0.6)]);
        if (p.back) ov.push(['k', c.k === 'up' ? cover((2.2 - c.s + r * 2) * 0.6, D) * 0.65 : 0]);
        if (pt) ov.push(['w', pt(c)]);
        if (sp && p.spot && c.s > 1 && (c.k === 'up' || (c.k === 'side' && c.y < 4.8)) && c.z > 1.5 && sp(c)) ov.push(['w', 0.9]);
        ov.push(under(c, o.seed, lo), ['w', c.k === 'rear' && Math.abs(c.x) < 2.6 ? cover((5 - c.y + r) * 0.8, D) : c.part === 'mane' && c.z < 1.6 ? cover((c.y - 3 + r) * 0.7, D) * 0.8 : 0]);
        return { m: 'b', long: 0.9, over: ov };
      },
        leg: function (c) { var y = (c.b + 0.5) / D; return y > 7 ? { m: 'k' } : { m: 'b', over: [['w', c.f === 'back' ? 0.4 : 0], ['s', cover((y - 4 + rag(c, o.seed)) * 0.5, D) * 0.6], ['w', p.rein && y > 6 ? 0.8 : 0]] }; },
        tail: function (c) { var y = (c.b + 0.5) / D; return y > 3 ? null : { m: 'b', long: 1.4, over: [['s', c.f === 'back' ? 0.5 : 0], ['w', c.f !== 'back' ? 0.95 : 0]] }; } };
    } };

  A.giraffe = { name: 'Giraffe', bits: { ribs: 'broad', hide: 4, crest: 1 }, eyes: ['dark', 'brown'], ear: 'horn',
    colors: [['Tan', { b: '#E2C894', w: '#F1E4C6', k: '#8C5226', s: '#6E3D1C' }], ['Dark', { b: '#D8BC88', w: '#EADBBB', k: '#4E2F20', s: '#33201A' }], ['Golden', { b: '#EFDDB2', w: '#F7EED8', k: '#C08436', s: '#9A6426' }], ['Red', { b: '#E6CBA2', w: '#F3E5CC', k: '#98452A', s: '#74301F' }], ['White', { b: '#EFEBE0', w: '#F8F6F0', k: '#C9B99A', s: '#A8967A' }]],
    patterns: [['Patches', { size: 3.3, line: 0.36 }], ['Small patches', { size: 2.3, line: 0.3 }], ['Leafy', { size: 3.7, line: 0.55, leaf: 1 }], ['Wide lines', { size: 3.6, line: 0.72 }], ['Half', { size: 3.3, line: 0.36, half: 1 }]],
    face: { 2: ['..KKKK', '.b.KKK', '..k.KK', '..rrr.', '.vep.K', 'k.v...', '.k....', '...b..', 'k.v...', '.k.v..', '..vv..', '.vvw..'], 1: ['.KK', 'k.K', '.p.', 'k..', '.k.', '.v.'] },
    snout: { 2: ['...', 'bnb', '.r.', '.w.', 'wmm', 'WWW'], 1: ['..', 'nw', 'WW'] }, tip: '.', muzzle: '.', muzzleTop: '.',
    side: { 2: ['k..KKK..', '..KvvvK.', '...KKvvK', 'kk...KK.', 'kk..kk..', '...kkk.k', 'k...k..k', '..k...k.', '.kk..kk.', '.....kk.', 'v..k...k', 'vv...k.k'], 1: ['.KKk', '..vK', 'k.k.', '..k.', '.k.k', 'v..k'] },
    earBack: function (c) { return c.f === 'top' || c.b < (c.D === 2 ? 2 : 1) ? 's' : '.'; }, earIn: 's', chin: '.',
    make: function (o, D, R, p) {
      var g = cells(o.seed, p.size * (D === 1 ? 1.25 : 1)), line = D === 1 ? Math.max(0.42, p.line * 0.95) : p.line, far = p.half ? 8 + R() * 3 : 99;
      return { trunk: function (c) {
        var f = flat(c), q = g(f[0], f[1]), d = q[0] - line - (p.leaf ? Math.max(0, P.noise3(c.z * 1.1, c.s * 1.1, 2, o.seed) - 0.42) * 1.8 : 0), v = cover(d + 0.02, D) * (c.k === 'belly' ? 0.45 : 1) * (c.z > far ? 0.35 : 1);
        if (c.k === 'up' && c.s < (D === 2 ? 0.5 : 1) && c.part === 'mane') return { m: 's', o: c.z * D % 2 < 1 ? 0.6 : -0.4 };              // the short mane
        return { m: 'b', long: 0.6, over: [['w', c.k === 'belly' ? 0.4 : 0], ['k', v], ['s', v === 1 && q[0] > line + 0.55 ? 0.35 + (q[1] - 0.5) * 0.5 : 0]] };
      },
        leg: function (c) { var y = (c.b + 0.5) / D, q = g((c.a / D + turnOf(c)) * 1.2 + 40, y * 1.2); return y > 7 ? { m: 's' } : { m: 'b', over: [['k', y < 4.6 ? cover(q[0] - line, D) * 0.95 : 0], ['w', cover((y - 4 + rag(c, o.seed)) * 0.4, D) * 0.6]] }; },
        tail: function (c) { var y = (c.b + 0.5) / D; if (!cord(c, 0, 5.2) && y < 5) return null; return y > 4.9 ? { m: 's', long: 1.8, o: -1 } : { m: 'b' }; } };
    } };

  A.elephant = { name: 'Elephant', bits: { ribs: 'broad', hide: 4, snout: 1 }, stub: true, eyes: ['brown', 'dark', 'amber'], ear: 'none', fur: 0.5,
    colors: [['Grey', { b: '#8B8883', w: '#EFE6CF', k: '#4B4845', s: '#B39A92' }], ['Dark', { b: '#625F60', w: '#E6DCC4', k: '#312F31', s: '#94807C' }], ['Brown', { b: '#8F7A66', w: '#EDE2C8', k: '#4A3C31', s: '#B8957F' }], ['Pale', { b: '#BDB6AE', w: '#F4EDDC', k: '#6F6862', s: '#D8B3AA' }]],
    patterns: [['Plain', {}], ['Speckled', { speck: 1 }], ['Dusty', { dust: 1 }], ['Muddy', { mud: 1 }], ['Painted', { paint: 1 }]],
    face: { 2: ['.b..bb', '...b..', 'B.....', '.brr.B', 'B.gp.b', '..BB.B', 'B..KBB', '..BKBB', '...KBB', 'B..KBB', '.B....', 'B..B..'], 1: ['.bb', '...', '.p.', 'B.B', '.KB', 'B..'] },
    side: { 2: ['....kKKK', '...kSSSS', '..k.SsSs', '..k.ssss', '..k.SsSs', '..k.ssss', '..k.SsSs', '...kSsss', '....kSSs', 'B....kSS', '.B....kk', 'B..B....'], 1: ['..kK', '.kSS', '.kss', '.kSS', '..ks', 'B..k'] },
    noseArt: function (c) {   // a trunk that comes out and hangs down, ringed with folds, and a thick tusk on each side of it with air below
      var D = c.D, y = c.b, x = c.half, wide = D === 2, ring = wide ? (y % 2 ? -1.9 : 0.9) : y === 1 ? -0.9 : 0.8, wr = { m: 'b', o: ring - (wide && x === 1 ? 0.8 : 0) }, tusk = { m: 't', o: 0.6 };
      if (c.f === 'back' || c.f === 'bottom') return null;
      if (c.f === 'top') return { m: 'b', o: wide ? (c.b % 2 ? -1.6 : 0.9) : c.b % 2 ? -0.8 : 0.6 };
      if (c.f === 'front') return x > 0 ? (y === c.h - 1 ? (wide && x === 1 ? { m: 's' } : { m: wide ? 'k' : 's' }) : wr) : y < D ? wr : wide ? (y < 5 ? { m: 't', o: y === 4 ? -0.6 : 1 } : null) : y === 1 ? tusk : null;
      if (y < D) return { m: 'b', o: wide ? (c.fz % 2 ? -1.6 : 0.4) : c.fz % 2 ? -0.7 : 0.3 };
      return wide ? (y === 2 ? tusk : y === 3 ? { m: 't', o: -1.2 } : y === 4 && c.fz === 0 ? { m: 't', o: -0.6 } : null) : y === 1 ? tusk : null;
    },
    earBack: function () { return '.'; }, earIn: '.', chin: 'B',
    make: function (o, D, R, p) {
      var a = 3.4 + R() * 1.2, col = P.rng(o.seed * 5)() < 0.5 ? 's' : 'w';
      function ear(c) {   // the ears hang over the shoulders
        if (c.part !== 'mane') return 0;
        if (c.k === 'front') return Math.abs(c.x) > 2.9 && c.y < 5.2 ? 1 : 0;
        if (c.k !== 'side') return 0;
        var e = 2.9 - Math.max(0, c.y - 3.2) * 0.75; return c.y > 5.9 || c.z > e + 0.9 ? 0 : c.z > e || c.y > 5.3 ? 2 : 1;
      }
      return { trunk: function (c) {
        var r = rag(c, o.seed), e = ear(c), g = P.lie(c), fold = hash(Math.floor(g[0] / (D * 2) + (g[1] & 1) * 0.5), g[1] >> 1, o.seed) > 0.78 ? -0.9 : 0, ov = [];
        if (e === 2) return { m: 'k', o: 1 }; if (e) return { m: 'b', o: -0.4, over: [['s', 0.75]] };
        if (p.speck) ov.push(['s', gauze(c, o.seed, 0.9, 0.42) * 0.8]);
        if (p.dust) ov.push(['s', c.k === 'belly' ? 0 : cover((3 - c.s + r * 3 + P.noise3(c.z / 2, c.s / 2, 5, o.seed) * 2) * 0.4, D) * 0.75]);
        if (p.mud) ov.push(['k', cover((c.y - a + r * 2 + P.noise3(c.z / 2, c.x / 2, 3, o.seed) * 2 - 1) * 0.7, D) * 0.75]);
        if (p.paint) { var z = c.z - 7.4, s = c.s; if (c.part === 'body' && c.k !== 'belly' && c.k !== 'rear') { var edge = s > 6.4 && s < 7.4, dia = Math.abs((c.z * 1 + 20) % 3 - 1.5) + Math.abs((s + 0.5) % 3 - 1.5); ov.push([col, z > -0.6 && z < 5 && s < 7.4 ? (edge || z < 0.4 || z > 4 ? 1 : dia < 0.9 ? 0.85 : 0) : 0]); } }
        return { m: 'b', o: fold, over: ov };
      },
        leg: function (c) { var y = (c.b + 0.5) / D; return { m: 'b', o: (Math.floor(y * D) % (D * 2) === 1 && y > 3 && y < 6 ? -0.6 : 0), over: [['k', p.mud ? dip(c, o.seed, 3) * 0.75 : 0], [p.paint ? col : 'w', y > 7 && c.f === 'front' && (D === 1 || c.a % 2) ? 0.7 : 0]] }; },
        tail: function (c) { var y = (c.b + 0.5) / D; if (!cord(c, 0, 4.4) && (y < 4.4 || y > 5.6)) return null; if (y > 5.6 || c.f === 'bottom') return null; return y > 4.4 ? (c.f === 'back' || c.f === 'left' ? { m: 'k' } : null) : { m: 'b' }; } };
    } };

  A.koala = { name: 'Koala', bits: { ribs: 'broad', ears: 1, hide: 3, snout: 1 }, bald: true, eyes: ['brown', 'dark', 'amber'], ear: 'square', flat: true,
    colors: [['Grey', { b: '#928F8E', w: '#E6E1D8', k: '#55504F', s: '#393334' }], ['Brown', { b: '#8E7460', w: '#E6D8C2', k: '#54402F', s: '#3A2B24' }], ['Silver', { b: '#B9B7B4', w: '#F0EDE7', k: '#7E7A78', s: '#4A4446' }], ['Dark', { b: '#67625F', w: '#C9C1B4', k: '#393534', s: '#262122' }]],
    patterns: [['Plain', {}], ['White chest', { bib: 1 }], ['Grizzled', { tips: 1 }], ['Dark back', { back: 1 }]],
    face: { 2: ['.b..b.', '...b..', 'b.....', '.rr...', '.gp..s', '.B..ss', 'v...ss', 'vv..ss', 'wvB.ss', 'wwv.Bs', '.wwwmm', '.vWWww'], 1: ['.b.', '...', 'p.s', 'v.s', 'v.s', '.wm'] },
    side: { 2: ['........', '...b....', '......B.', '.b......', '....b...', '......B.', 'v..B....', 'vv....B.', 'wvv.B...', 'wwvv...B', 'WwwvvB..', 'WWWwvv.B'], 1: ['....', '.b..', '...B', 'v...', 'wv.B', 'Wwv.'] },
    earBack: function (c) { return c.f === 'front' ? 'w' : (c.a + c.b) % 3 === 0 ? 'v' : '.'; }, earIn: 'K', chin: 'w',
    make: function (o, D, R, p) {
      return { trunk: function (c) {
        var r = rag(c, o.seed), tip = hash(Math.floor(c.z * D), Math.floor(c.s * D) + 60 * c.sg, o.seed);
        return { m: 'b', long: 1.7, over: [['k', p.back ? (c.k === 'belly' ? 0 : cover((3.4 - c.s + r * 2.4) * 0.5, D) * 0.8) : 0], ['w', p.tips && tip > 0.66 ? 0.55 : 0], ['k', p.tips && tip < 0.14 ? 0.5 : 0], ['w', c.k === 'belly' ? 0.85 : c.part === 'mane' ? cover((c.y - (p.bib ? 1.8 : 4) - c.z * (p.bib ? 0.9 : 1.3) + r * 1.4) * 0.8, D) : 0], ['w', c.k === 'rear' ? gauze(c, o.seed, 1.2, 0.45) * 0.7 : 0]] };
      },
        leg: function (c) { var y = (c.b + 0.5) / D; return { m: 'b', long: 1.3, over: [['w', c.f === 'back' ? 0.4 : 0], ['k', y > 7.4 && c.f === 'front' && (D === 1 || c.a % 2 === 0) ? 1 : 0]] }; },
        tail: function () { return null; } };
    } };

  A.crocodile = { name: 'Crocodile', bits: { ribs: 'slim', crest: 1, tail: 1, ears: 1, hide: 3 }, fang: true, eyes: ['gold', 'green', 'amber'], ear: 'small', fur: 0.35,
    colors: [['Green', { b: '#66753F', w: '#CFC792', k: '#36412A', s: '#8A9A55' }], ['Swamp', { b: '#5B5E3C', w: '#B8AC7C', k: '#2E3022', s: '#7B7C4E' }], ['Sandy', { b: '#9A8A5A', w: '#DDD0A2', k: '#5C4E32', s: '#B9A873' }], ['Dark', { b: '#474B42', w: '#9A967E', k: '#23261F', s: '#636859' }], ['White', { b: '#D9D6C6', w: '#F0EDE0', k: '#A79F8C', s: '#EAE6D6' }, 'blue']],
    patterns: [['Banded', { band: 1 }], ['Plain', {}], ['Mossy', { moss: 1 }], ['Spotted', { spot: 1 }]],
    face: { 2: ['.s..s.', 's..s..', '..K...', '.K..KK', 'K..K..', '.s....', '..K...', 'K.....', '.vv...', 'vwww..', 'wwww..', 'wWww..'], 1: ['.s.', 'K.K', '...', '.K.', 'vw.', 'wW.'] },
    snout: { 2: ['.bb', 'nr.', '...', 'wrw', 'rwr', 'WWW'], 1: ['n.', 'gr', 'WW'] },
    noseArt: function (c, D) {
      if (c.f === 'front' || c.f === 'back') return 0;
      if (c.f === 'top') { var last = c.h - 1 - c.b; return D === 2 ? (last === 1 && c.half === 1 ? letter('r') : letter(c.half === 0 ? 'b' : (c.b + c.half) % 3 ? '.' : 'K')) : letter(last === 0 && c.half === 0 ? 'r' : c.b % 2 ? '.' : 'K'); }
      if (c.f === 'bottom') return letter('w');
      if (D === 2) return letter(c.b < 3 ? ((c.b * 3 + c.fz) % 5 ? '.' : 'K') : c.b === 3 ? (c.fz % 2 ? 'r' : 'g') : c.b === 4 ? (c.fz % 2 ? 'g' : 'r') : 'W');
      return letter(c.b === 0 ? '.' : c.b === 1 ? (c.fz % 2 ? 'r' : 'g') : 'W');
    },
    side: { 2: ['.s..s..s', 's..K..s.', '..K..s..', '.s..K..K', 'K..s..K.', '..K..s..', '.s..K..s', 'v..s..K.', 'rrrr..s.', 'wgwgrr..', 'wwwwwwvv', 'WwWwWwWw'], 1: ['.s.s', 'K.s.', '.K.K', 's..s', 'grg.', 'wWwW'] },
    top: { 2: ['.k..k.', 's.s.s.', '.k..k.', 's..s..'], 1: ['k.k', '.s.', 'k.k', 's..'] },
    earArt: function (c) { return c.f === 'front' || c.side ? (c.D === 2 ? (c.b === 3 && c.half === 0 ? letter('.') : c.side ? letter(c.b === 2 ? 'e' : 'K') : letter(c.b === 2 ? (c.half === 1 ? 'r' : 'e') : 'e')) : letter('e')) : letter('K'); },
    earBack: function () { return 'K'; }, earIn: 'e', chin: 'w',
    make: function (o, D, R, p) {
      var ph = R() * 3;
      return { trunk: function (c) {
        var r = rag(c, o.seed), ov = [], zi = Math.floor(c.z * D), si = Math.floor(c.s * D), knob = 0;
        if (c.k !== 'belly' && c.k !== 'front') knob = D === 2 ? (zi % 3 === 2 || si % 3 === 2 ? -1.1 : zi % 3 === 0 && si % 3 === 0 ? 1 : 0) : (zi + si) % 2 ? -0.6 : 0.5;
        if (p.band) ov.push(['k', c.k === 'belly' ? 0 : cover(0.95 - Math.abs((c.z + ph) % 3.8 - 1.9) + r * 0.6, D) * 0.7]);
        if (p.moss) ov.push(['s', gauze(c, o.seed, 1.8, 0.48) * 0.8]);
        if (p.spot) ov.push(['k', gauze(c, o.seed, 1, 0.38) * 0.8]);
        ov.push(under(c, o.seed, 5.4));
        if (c.k === 'up' && (D === 2 ? (si === 1 || si === 4) && zi % 3 !== 2 : si === 1 && zi % 2 === 0)) return { m: 'k', o: zi % 3 === 0 ? 1.6 : 0 };                                  // two rows of ridges
        return { m: 'b', o: knob * (c.s > 9 ? 0.5 : 1), over: ov };
      },
        leg: function (c) { var y = (c.b + 0.5) / D; return { m: 'b', o: D === 2 ? ((c.a + c.b) % 3 === 0 ? -1 : 0) : (c.a + c.b) % 2 ? -0.5 : 0.3, over: [['k', p.band ? rings(c, o.seed, [2, 4.6], false, 0.8) * 0.6 : 0], ['w', y > 7.2 && c.f === 'front' && (D === 1 || c.a % 2 === 0) ? 0.9 : 0]] }; },
        tail: function (c) { var y = (c.b + 0.5) / D; return { m: 'b', o: D === 2 ? (c.b % 3 === 2 ? -1 : 0.2) : c.b % 2 ? -0.6 : 0.3, over: [['k', c.f === 'back' ? (c.b % 3 ? 0.7 : 0) : p.band ? rings(c, o.seed, [1.5, 4, 6.4], false, 1) * 0.7 : 0]] }; } };
    } };

  A.axolotl = { name: 'Axolotl', bits: { ribs: 'slim', ears: 1, tail: 1, hide: 2 }, eyes: ['dark'], ear: 'gill', flat: true, fur: 0.4,
    colors: [['Pink', { b: '#E8B4B4', w: '#F7DCD8', k: '#B06A78', s: '#CF5F78' }], ['Golden', { b: '#E3BE62', w: '#F5E3AA', k: '#A87A2E', s: '#D98438' }], ['Wild', { b: '#6E6148', w: '#A59876', k: '#3A3226', s: '#8E5A4C' }], ['Blue', { b: '#7F92C8', w: '#C2CCEA', k: '#46548C', s: '#D9925A' }], ['White', { b: '#E6E0E0', w: '#F8F5F4', k: '#B49CA4', s: '#D87F92' }], ['Dark', { b: '#46444C', w: '#6E6C78', k: '#242228', s: '#7A4A5C' }]],
    patterns: [['Plain', {}], ['Speckled', { speck: 1 }], ['Dark back', { back: 1 }], ['Two-tone', { half: 1 }]],
    face: { 2: ['.b..bb', '...b..', '......', 'rr....', 'gp....', 'rr....', 'S.....', 'SS....', 'r.....', '.rrrrr', 'v.....', 'vvwwww'], 1: ['.bb', '...', 'p..', 'S..', 'rrr', 'vww'] },
    side: { 2: ['.....s..', '...b..ss', '......ss', '..s....s', '...sssss', '........', '......ss', '..ssssss', '........', 'r.....ss', 'v.vsssss', 'vwvv....'], 1: ['...s', '.ss.', '...s', '.sss', 'r...', 'vsss'] },
    earArt: function (c) { return { m: 's', o: c.f === 'top' ? 1 : c.D === 2 ? (c.half === 1 ? -1 : 0.8) : c.b ? -0.8 : 0.8 }; }, earBack: function () { return 's'; }, earIn: 's', chin: 'w',
    make: function (o, D, R, p) {
      var a = 6 + R() * 4;
      return { trunk: function (c) {
        var r = rag(c, o.seed), ov = [['w', c.k === 'belly' ? 0.9 : c.k === 'side' ? cover((c.y - 5.2) * 0.8, D) * 0.8 : 0]];
        if (p.speck && c.k !== 'belly') { var q = hash(Math.floor(c.z * D / 1.5), Math.floor(c.s * D / 1.5) + 60 * c.sg, o.seed); ov.push(['k', q > 0.8 ? 0.75 : 0], ['w', q < 0.07 ? 0.7 : 0]); }
        if (p.back) ov.push(['k', c.k === 'belly' ? 0 : cover((3.6 - c.s + r * 1.2) * 0.7, D) * 0.7]);
        if (p.half) ov.push(['k', cover(c.z - a + r * 1.2, D) * 0.75]);
        if (c.k === 'up' && c.s < (D === 2 ? 0.5 : 0.9) && c.z > 5) ov.push(['s', 0.7]);                                                                      // the fin along the back
        if (c.part === 'body' && c.k === 'side' && c.z > 7 && c.z < 11 && c.y > 1.5 && c.y < 5 && Math.floor(c.z * D) % (D * 2) === 0) return { m: 'b', o: -1.2, over: ov };
        return { m: 'b', over: ov };
      },
        leg: function (c) { var y = (c.b + 0.5) / D; return { m: 'b', over: [['k', p.half || p.back ? 0.4 : 0], ['s', y > 7 ? (D === 1 || c.a % 2 === 0 ? 0.8 : 0.2) : 0]] }; },
        tail: function (c) {   // a flat fin: only the two upright sides, cut to a leaf
          if (!c.side) return null; var y = (c.b + 0.5) / D, x = (c.f === 'left' ? c.w - 1 - c.a : c.a) / D;
          if (D === 2 && (y > 7.5 && (x === 0 || x === 1.5) || y < 0.5 && x === 0)) return null;
          return { m: 'b', over: [['s', x < 0.5 || x > 1 || y > 6 ? 0.75 : 0], ['k', p.half ? 0.5 : 0]] }; } };
    } };

  A.frog = { name: 'Frog', bits: { ribs: 'slim', ears: 1, hide: 3, legs: 1 }, bald: true, eyes: ['gold', 'amber', 'green'], ear: 'square', flat: true, fur: 0.3,
    colors: [['Green', { b: '#6E9A3E', w: '#DDE0A8', k: '#34551F', s: '#A6C45C' }], ['Orange', { b: '#CC7A35', w: '#F0D9A8', k: '#7A3A1C', s: '#E8A552' }], ['Brown', { b: '#7E6440', w: '#CFC094', k: '#42321F', s: '#A2875A' }], ['Blue', { b: '#4A86B4', w: '#C4DDE2', k: '#1E3350', s: '#7FB6D2' }], ['Yellow', { b: '#D8B93C', w: '#F4EBB4', k: '#2E2A22', s: '#EED76E' }], ['Red', { b: '#B8432F', w: '#EBC4A2', k: '#2C2228', s: '#D96A48' }]],
    patterns: [['Plain', {}], ['Spotted', { spot: 1 }], ['Striped', { stripe: 1 }], ['Dart', { dart: 1 }], ['Two-tone', { tone: 1 }]],
    face: { 2: ['s..s..', '..s...', '......', '......', '....n.', '......', 'rr....', 'wwrrrr', 'wwwwww', 'vwwwww', 'vwwwww', '.vWWWW'], 1: ['s.s', '.n.', '...', 'rrr', 'www', 'vWW'] },
    side: { 2: ['.s...s..', '...s....', '......s.', '.....KK.', '....KssK', '....KssK', 'rrr..KK.', 'wwwrrr..', 'wwwwwwv.', 'wwwwwv..', 'vwwwv...', '.vvv....'], 1: ['.s..', '...s', '..KK', 'rr..', 'wwwv', 'vwv.'] },
    earArt: function (c) { return c.f === 'top' ? letter('b') : c.f === 'back' ? letter('.') : c.side ? letter(c.D === 2 ? (c.b === 1 || c.b === 2 ? 'e' : 'b') : c.b ? '.' : 'e') : c.D === 2 ? letter(['.rr.', 'eeee', 'rppr', '.ee.'][c.b][c.a]) : letter(c.b ? 'p' : 'e'); },
    earBack: function () { return '.'; }, earIn: 'e', chin: 'w',
    make: function (o, D, R, p) {
      var pt = p.dart && patches(o.seed, D, 2.4, 0.5);
      return { trunk: function (c) {
        var r = rag(c, o.seed) * 0.4, ov = [], q;
        if (p.spot) { q = spot(c); ov.push(['k', q * 0.85]); }
        if (p.stripe) ov.push(['s', c.k === 'up' ? cover(0.6 - c.s, D) : 0], ['s', c.k !== 'belly' ? cover(0.55 - Math.abs(c.s - 4.2), D) : 0], ['k', c.k !== 'belly' ? cover(0.6 - Math.abs(c.s - 5.3) + r, D) * 0.8 : 0]);
        if (pt) ov.push(['k', c.k === 'belly' ? pt(c) * 0.6 : pt(c)]);
        if (p.tone) ov.push(['k', c.k === 'belly' ? 0 : cover((3.8 - c.s + r) * 0.9, D) * 0.6]);
        if (!pt) ov.push(['w', c.k === 'belly' ? 1 : c.k === 'side' ? cover((c.y - 4.8 + r) * 0.9, D) : 0]);
        return { m: 'b', over: ov };
      },
        leg: function (c) { var y = (c.b + 0.5) / D; return { m: 'b', over: [['k', pt ? 0.9 * (hash(c.a + turnOf(c), c.b >> (D - 1), o.seed) > 0.5 ? 1 : 0) : p.spot || p.tone ? rings(c, o.seed, [2.2, 4.8], false, 0.6) * 0.8 : 0], ['s', y > 7 ? (D === 1 || c.a % 2 === 0 ? 1 : 0.2) : 0]] }; },
        tail: function () { return null; } };
      function spot(c) { var f = flat(c), S = D === 2 ? 2.7 : 3, i = Math.floor(f[0] / S), j = Math.floor(f[1] / S), v = 0; for (var a = i - 1; a <= i + 1; a++) for (var b = j - 1; b <= j + 1; b++) { if (hash(a, b, o.seed) < 0.2) continue; v = Math.max(v, cover(0.6 + hash(a, b, o.seed + 4) * 0.45 - Math.sqrt(Math.pow((a + 0.3 + hash(a, b, o.seed + 1) * 0.5) * S - f[0], 2) + Math.pow((b + 0.3 + hash(a, b, o.seed + 2) * 0.5) * S - f[1], 2)), D)); } return c.k === 'belly' ? 0 : v; }
    } };

  /* ---- undead: a state laid over any animal ----
     Zombie: its own markings on sickly, patchy fur, a torn ear and a few holes with ribs behind them.
     Skeleton: see-through between the bones. Horns, snout, tail and a stain of the old markings tell the animals apart. */
  function eyeBox(F, D, any) {   // where the living face has its eye, in its left half
    var r0 = 99, r1 = -1, c0 = 99, c1 = -1;
    F.forEach(function (row, r) { if (r < 4 * D) for (var i = 0; i < row.length; i++) if ((D === 1 && !any ? 'ep' : 'epg').indexOf(row[i]) >= 0) { r0 = Math.min(r0, r); r1 = Math.max(r1, r); c0 = Math.min(c0, i); c1 = Math.max(c1, i); } });
    return { r0: r0, r1: r1, c0: c0, c1: c1 };
  }
  function zombie(seed, D, F, whole) {
    var R = P.rng(seed * 31 + 5), holes = [], E = eyeBox(F, D);
    [-1, 1].forEach(function (sg) { var z = 1.8 + R() * 2.6; for (var i = 0; i < 2; i++) { holes.push({ sg: sg, z: z, y: 2.5 + R() * 1.8, rz: 1.25 + R() * 0.8, ry: 1.2 + R() * 0.7 }); z += 5 + R() * 3.4; } });
    return function (c, L) {
      if (!L) return null;
      if (c.part === 'ear' && D === 2 && whole && (((c.f === 'front' && c.a === 3) || (c.f === 'back' && c.a === 0) || (c.f === 'top' && c.a === 3)) && c.b < (c.f === 'top' ? 2 : 1) || (c.f === 'left' && c.b < 1))) return null;                      // a bite out of the ear
      if (c.part === 'tail' && c.f !== 'top' && c.f !== 'bottom' && c.b > 6 * D && hash(c.a + turnOf(c), c.b, seed) > 1.02 - 0.09 * (c.b - 6 * D) / D * 2.4) return null;                                  // a ragged tail
      var trunk = c.part === 'mane' || c.part === 'body', over = (L.over || []).slice(), q;
      if (trunk && c.k === 'side') for (var i = 0; i < holes.length; i++) {
        var h = holes[i]; if (h.sg !== c.sg) continue;
        if (D === 1) { q = ['.xx.', 'oxox', '.ox.'][Math.floor(c.y) - Math.round(h.y) + 1]; q = q && q[Math.floor(c.z) - Math.round(h.z) + 1]; if (q === 'x' || q === 'o') return { m: q, o: q === 'o' ? -0.5 : 0 }; continue; }
        q = Math.pow((c.z - h.z) / h.rz, 2) + Math.pow((c.y - h.y) / h.ry, 2) + rag(c, seed) * 0.3;
        if (q < 0.72) return (D === 2 ? (Math.floor((c.z - h.z) * D - (c.y > h.y ? 0.6 : 0)) + 30) % 3 !== 0 : (Math.floor(c.z - h.z + 0.5) + 30) % 2 === 0) ? { m: 'o', o: c.y < h.y - 0.4 ? 0 : -1 } : { m: 'x' };
        if (q < 1.15) return { m: 'x', o: 1 };
      }
      if ('eprgn'.indexOf(L.m) >= 0) return L;
      var n = trunk || c.part === 'head' ? P.noise3((c.p[0] + 20) / 2.3, c.p[1] / 1.9, (c.p[2] + 20) / 2.3, seed + 77) : P.noise3((c.a + turnOf(c)) / D / 1.4, c.b / D / 1.7, 4, seed + 77);
      over.push(['z', cover((n - (D === 1 ? 0.66 : 0.62) + rag(c, seed) * 0.14) * 5, D) * (D === 1 ? 0.6 : 0.7)]);
      if (c.part === 'head' && c.f === 'front') { var d = Math.max(E.r0 - c.b, c.b - E.r1, E.c0 - c.half, c.half - E.c1); if (d <= 1) over.push(['x', D === 2 ? 0.5 : 0.35]); }          // sunken eyes
      return { m: L.m, o: L.o, long: L.long, over: over };
    };
  }
  /* bits: what is left of the animal. ribs: 'broad' or 'slim'. hide: scraps of skin on each side. mane, mask, tail, legs, ears, crest, snout: which of its own parts it keeps. */
  function skeleton(seed, D, F, a, socket) {   // socket: what shows in the eye holes
    var E = eyeBox(F, D, socket !== 'p' && F.join('').search(/[ep]/) < 0), R = P.rng(seed * 17 + 3), K = a.bits || {}, gap = K.ribs === 'broad' ? (D === 2 ? 2.5 : 3) : K.ribs === 'slim' ? (D === 2 ? 1.5 : 2) : 2, wide = K.ribs === 'broad' ? (D === 2 ? 1.5 : 2) : K.ribs === 'slim' && D === 2 ? 0.5 : 1, off = R() < 0.5 ? 0 : D === 2 ? 0.5 : 0, hide = [];
    function rib(z) { var t = ((z + off) % gap + gap) % gap; return t < wide; }
    [-1, 1].forEach(function (sg) { var z = 2.4 + R() * 2; for (var i = 0; i < (K.hide == null ? 2 : K.hide); i++) { hide.push({ sg: sg, z: z, s: 4.6 + R() * 3.4, rz: 1.2 + R() * 0.7, rs: 1.3 + R() * 1.1 }); z += 5 + R() * 3; } });
    function scrap(c) {   // a ragged bit of hide, hanging over bone and gap alike
      if (c.k !== 'side' && c.k !== 'up') return false;
      var r = rag(c, seed) * 0.7;
      if (K.mane && c.part === 'mane' && P.noise3(c.z / 1.5 + 9, c.s / 1.3, c.sg, seed) + r * 0.25 > (c.s < 7 ? 0.5 : 0.62)) return true;
      if (K.crest && c.k === 'up' && c.s < 1.1 + r && c.z < 11) return true;
      return hide.some(function (h) { return h.sg === c.sg && Math.pow((c.z - h.z) / h.rz, 2) + Math.pow((c.s - h.s) / h.rs, 2) + r < 0.95; });
    }
    function stain(L, k) { if (!L) return 0; if (L.m === 'k') return k; var v = 0; (L.over || []).forEach(function (o) { if (o[0] === 'k') v = Math.max(v, o[1]); }); return v * k; }
    function hole(c) { return Math.max(E.r0 - (D === 2 ? 1 : 0) - c.b, c.b - E.r1 - (D === 2 ? 1 : 0), E.c0 - c.half, c.half - E.c1 - (D === 2 && E.c1 - E.c0 < 2 ? 1 : 0)); }
    function d2eye(c) { return c.f === 'front' && hole(c) <= 0 && !(D === 2 && (c.b === E.r0 - 1 || c.b === E.r1 + 1) && c.half === E.c0); }
    return function (c, L) {
      var y = (c.b + 0.5) / D, d, bone = function (o, st) { return { m: 'o', o: o || 0, over: st ? [['k', st]] : [] }; };
      switch (c.part) {
        case 'mane': case 'body':
          if (c.k === 'front') return null;
          if (scrap(c)) return L;
          if (c.k === 'rear') { if (c.part === 'mane') return null; return c.y < 3.2 && (Math.abs(c.x) > 1 || c.y < 2.4) ? bone(c.y > 2.4 ? -1.4 : -0.5) : null; }
          var hips = c.part === 'body' && c.z > 12, chest = c.z < 11;
          if (c.k === 'up') {
            if (c.s < 1) return bone(Math.floor(c.z * (D === 2 ? 1 : 1)) % 2 ? 0.6 : -1.2);                                                        // the spine, bone by bone
            if (hips) return bone(-0.4);
            return chest && rib(c.z) ? bone(c.s < 1.6 ? -0.8 : 0.2, stain(L, 0.45)) : null;
          }
          if (c.k === 'side') {
            if (hips) return c.y < 3.2 ? (c.z > 13 || c.y < 3.2 - (13 - c.z) * 1.2 ? bone(-0.2 - (c.y > 2.4 ? 0.7 : 0)) : null) : c.z >= 12.5 - (D === 1 ? 0.5 : 0) && c.z < 13.5 - (D === 1 ? 0.5 : 0) ? bone(c.y > 6 ? 0.2 : -0.7) : null;   // hip and the top of the leg
            if (c.part === 'mane' && c.z > 1 && c.z < 3 + (D === 2 ? 0.5 : 0)) { if (c.y < 3.6) return bone(c.y < 1 ? 0.5 : c.z < 1.5 ? -0.9 : 0, stain(L, 0.45)); if (c.z >= (D === 2 ? 1.5 : 1) && c.z < (D === 2 ? 2.5 : 2)) return bone(c.y > 6 ? 0.2 : -0.7); return null; }   // shoulder blade, and the arm below it
            var low = (c.part === 'mane' ? 6.2 : 6.6 - (c.z - 6) * 0.55);
            return chest && c.y < low && rib(c.z - (D === 2 ? Math.max(0, c.y - 3.5) * 0.18 : 0)) ? bone(0.4 - c.y * 0.12, stain(L, 0.45)) : null;    // ribs, bending back a little, shorter towards the waist
          }
          return c.part === 'mane' ? (Math.abs(c.x) < 1 && c.z > 0.5 ? bone(-0.5) : c.y > 0 && rib(c.z) && c.z > 0.5 ? bone(-1) : null) : c.z < 8 && Math.abs(c.x) < 1 ? bone(-0.8) : null;   // breastbone
        case 'leg':
          if (K.legs && y > 3.4 + (hash(c.a + turnOf(c), 5, seed) - 0.5) * 2.4) return L;
          if (c.f === 'top' || c.f === 'bottom') return bone(-0.6);
          if (y < 1 || (y > 3.5 && y < 4.5 + (D === 1 ? 0.6 : 0)) || y > 7) { if (D === 2 && y > 7 && c.f === 'front' && c.b === 8 * D - 1 && c.a % 2) return bone(-2); return bone(y > 7 ? -0.2 : 0.4); }                                       // hip, knee, foot
          return (c.f === 'front' && c.a >= c.w - D) || (c.f === 'left' && c.a < D) ? bone(-0.5) : null;                                             // a thin bone in one corner of the box
        case 'tail':
          if (K.tail && L && y > 1.6 && P.noise3((c.a + turnOf(c)) / D / 1.2, y / 1.1, 2, seed) < 0.72) return L;
          if (!L && c.f !== 'left' && c.f !== 'back') return null;
          if (a.stub) return L ? (a.flat ? bone(-0.3) : cord(c, 0, 2.5) ? bone() : null) : null;
          if (a.bald) return null;
          return cord(c, 0, 7.4) ? bone(Math.floor(y * (D === 2 ? 1 : 1)) % 2 ? 0.3 : -1.3, stain(L, 0.45)) : null;
        case 'ear': return a.ear === 'horn' || a.ear === 'fork' || K.ears ? L : null;
        case 'head':
          if (c.f === 'bottom') return null;
          if (c.f === 'back') return c.b < 4 * D ? bone(-0.8) : null;
          if (K.mask && L && c.f !== 'top' && (stain(L, 1) > 0.6 || L.m === 'p')) return d2eye(c) ? { m: socket || 'p' } : L;
          if (K.mane && c.side && c.b < 4 * D && c.fz >= 2 * D && P.noise3(c.b / D, c.fz / D, c.f === 'left' ? 1 : 5, seed) > 0.5) return L;
          if (c.f === 'top') return bone(c.half === c.w / 2 - 1 ? -0.7 : 0.2, stain(L, 0.55));
          if (c.side) {
            if (c.b >= 4 * D && c.fz >= (a.flat ? 2.5 : 1) * D) return null;                                                                          // the jaw's hinge: open behind the cheek
            if (D === 2 && c.fz >= 3 && c.fz <= 4 && c.b >= 6 && c.b <= 7) return { m: 'x' };                                                        // the hollow behind the eye
            return bone((c.fz < D ? 0.2 : 0) - c.b / D * 0.12, stain(L, 0.55));
          }
          d = hole(c);
          if (d2eye(c)) return { m: socket || 'p' };
          if (K.snout && a.flat && L && L.m === 's' && c.b < 5.4 * D) return L;
          if (a.flat) {
            if (L && (L.m === 'n' || L.m === 'N')) return { m: 'p' };
            var t = c.b - (6 * D - (D === 2 ? 3 : 1)); if (t >= 0 && c.half >= D) return t === 0 && D === 2 ? { m: 'x' } : (c.a >> (D - 1)) % 2 ? bone(0.6) : { m: 'x' };                 // teeth
          }
          return bone(d === 1 ? -0.8 : 0.1 - c.b / D * 0.1, stain(L, 0.55));
        case 'nose':
          if (a.noseArt && K.snout) return L;
          if (a.flat || c.f === 'bottom') return null;
          if (a.beard && c.b >= 2 * D) return L;
          if (c.f === 'top') return c.half === (D === 2 ? 2 : 1) && c.h - 1 - c.b < D ? { m: 'p' } : bone(0.2, stain(L, 0.55));
          var row = c.b / D, i = c.f === 'front' ? c.a : c.fz, back = c.side && c.fz >= 3 * D;
          if (c.f === 'front' && c.b < D && c.half === (D === 2 ? 2 : 1)) return { m: 'p' };
          if (row < 1.5) return back && row >= 1 ? bone(-1) : bone(0.1 - row * 0.3, stain(L, 0.55));
          if (back) return null;
          if (D === 1) return c.b === 1 ? bone(-0.4) : i % 2 ? { m: 'x' } : bone(0.4);
          if (c.b === 3) return i % 2 === 0 ? bone(0.8) : { m: 'x' };                                                                                // teeth above, jaw below
          return c.b === 4 ? (a.fang && c.f === 'front' && c.half === 0 || a.fang && c.side && c.fz === 0 ? bone(1.2) : i % 2 ? bone(0.4) : { m: 'x' }) : bone(-1);
      }
      return null;
    };
  }

  /* ---- elements: laid over any animal ----
     The coat keeps its light and dark (that is what says tiger or panda) and takes the element's colours for them; then the element draws its own marks:
     cracks, waves, stars. Faces stay clear. y and Y glow: no shadow or fur falls on them. */
  function cells3(seed, size) {   // broken stone, in the round, so cracks run on over every edge. Gives how far inside its piece a spot is, the piece's number, how far below its middle, and the number of the piece next to it
    var memo = {};
    function pt(i, j, k) { var key = i + ',' + j + ',' + k; return memo[key] || (memo[key] = [(i + 0.15 + hash(i, j + 91 * k, seed) * 0.7) * size, (j + 0.15 + hash(i, j + 91 * k, seed + 1) * 0.7) * size, (k + 0.15 + hash(i, j + 91 * k, seed + 2) * 0.7) * size, hash(i, j + 91 * k, seed + 3)]); }
    return function (p) {
      var I = Math.floor(p[0] / size), J = Math.floor(p[1] / size), K = Math.floor(p[2] / size), l = [], a = null, da = 1e9, b = 1e9, next = 0, i, j, k, q, d;
      for (i = I - 1; i <= I + 1; i++) for (j = J - 1; j <= J + 1; j++) for (k = K - 1; k <= K + 1; k++) { q = pt(i, j, k); d = Math.pow(q[0] - p[0], 2) + Math.pow(q[1] - p[1], 2) + Math.pow(q[2] - p[2], 2); l.push(q); if (d < da) { da = d; a = q; } }
      l.forEach(function (q) { if (q === a) return; var n = [q[0] - a[0], q[1] - a[1], q[2] - a[2]], m = Math.sqrt(n[0] * n[0] + n[1] * n[1] + n[2] * n[2]), d = ((a[0] + q[0]) / 2 - p[0]) * n[0] / m + ((a[1] + q[1]) / 2 - p[1]) * n[1] / m + ((a[2] + q[2]) / 2 - p[2]) * n[2] / m; if (d < b) { b = d; next = q[3]; } });
      return [b, a[3], p[1] - a[1], next];
    };
  }
  function at2(c) { return c.k ? [c.z, c.k === 'up' ? c.x : c.sg * c.s] : [c.a / c.D + 40 + 9 * 'frblt'.indexOf(c.f[0]) + 60 * 'hnelt'.indexOf(c.part[0]), c.b / c.D + 30]; }   // any spot, on one flat sheet
  function fall(c) { return Math.max(0, Math.min(1, (c.p[1] - 10) / 14)); }                                                   // 0 at the back, 1 at the feet
  function puffs(c, seed, size) { return P.noise3((c.p[0] + 30) / size, c.p[1] / size * 1.25, (c.p[2] + 30) / size, seed) * 0.7 + P.noise3((c.p[0] + 30) / size * 2.2, c.p[1] / size * 2.4, (c.p[2] + 30) / size * 2.2, seed + 6) * 0.3; }
  function hang(c, seed, deep, vary) {   // something that lies on the back and hangs down the sides in strands: how far inside it a spot is
    if (c.k === 'belly' || c.part === 'leg' || c.part === 'nose') return -9; var col = Math.floor((c.k ? (c.k === 'side' ? c.z : c.x + 30) : c.a / c.D + 50) * (c.D === 2 ? 2 : 1));
    var h = deep + P.noise3(col / (2.4 * c.D), c.sg || 1, 3, seed) * vary + hash(col, c.sg || 1, seed + 4) * vary * 0.45;
    return c.k === 'up' || c.f === 'top' ? 2 : c.k === 'side' ? h - c.y : c.k === 'front' || c.k === 'rear' ? h * 0.7 - c.y : c.part === 'head' && (c.side || c.f === 'back') ? h * 0.45 - (c.b + 0.5) / c.D : -9;
  }
  function stamp(c, seed, gap, share, kinds) {   // small drawings scattered over the coat. Gives the letter under a spot, and the drawing's number
    var D = c.D, q = at2(c), g = gap, i = Math.floor(q[0] / g), j = Math.floor(q[1] / g), a, b;
    for (a = i - 1; a <= i + 1; a++) for (b = j - 1; b <= j + 1; b++) {
      if (hash(a, b, seed) > share) continue; var S = kinds[Math.floor(hash(a, b, seed + 1) * kinds.length)], cx = Math.round((a + 0.25 + hash(a, b, seed + 2) * 0.5) * g * D), cy = Math.round((b + 0.25 + hash(a, b, seed + 3) * 0.5) * g * D);
      var x = Math.floor(q[0] * D + 0.01) - cx + (S[0].length >> 1), y = Math.floor(q[1] * D + 0.01) - cy + (S.length >> 1), ch = S[y] && S[y][x]; if (ch && ch !== '.') return [ch, hash(a, b, seed + 5)];
    }
    return null;
  }
  var STAR = { 2: [['x'], ['x'], ['.x.', 'xXx', '.x.'], ['X']], 1: [['x']] }, FLOWER = { 2: [['.xx.xx.', 'xxxoxxx', '.xoooxx', 'xxxoxxx', '.xx.xx.'].map(function (r) { return r.slice(0, 7); }), ['.x.', 'xox', '.x.']], 1: [['.x.', 'xox', '.x.'], ['x']] }, BUBBLE = { 2: [['.xx.', 'xX.x', 'x..x', '.xx.'], ['xX', 'xx'], ['x']], 1: [['x'], ['X']] };
  var ELEMENTS = {
    magma: { name: 'Magma', map: ['#140F12', '#271C1D', '#3E2A2A', '#5E3E38', '#8E6350'], y: '#F0661D', Y: '#FFC64F', u: '#8E3018', eye: '#FFB63A', move: { on: 'yY', lit: 0.85, dim: 0.5, at: function (c, s) { return c.p[1] / 16 + puffs(c, s, 4) * 0.9; } }, mark: 0.95, make: function (o, D) {
      var C = cells3(o.seed, D === 2 ? 4 : 5.4); return function (c) { var q = C(c.p), w; if (D === 1) {   // at 8x a crack is one pixel wide: where the piece of stone changes from one pixel to the next
          var n = c.k || c.f, ax = n === 'side' || n === 'left' || n === 'right' ? [1, 2] : n === 'front' || n === 'rear' || n === 'back' ? [0, 1] : [0, 2], seam = (c.k || c.f === 'top') && c.part !== 'leg' && c.part !== 'tail' && ax.some(function (a) { var p = c.p.slice(); p[a] += 1; return C(p)[1] !== q[1]; });
          return { o: (q[1] - 0.5) * 1.6, over: [['u', c.part === 'leg' ? dip(c, o.seed, 5.6) : c.part === 'tail' ? dip(c, o.seed, 4) : 0], ['y', seam ? 1 : c.part === 'leg' ? dip(c, o.seed, 6.8) : c.part === 'tail' ? dip(c, o.seed, 6.2) : 0]] };
        }
        w = 0.16 + fall(c) * 0.3; var on = P.noise3(c.p[0] / 4 + 9, c.p[1] / 4, c.p[2] / 4 + 9, o.seed + 4) > 0.33 - fall(c) * 0.25; return { o: (q[1] - 0.5) * 1.6, over: on ? [['u', cover(w + 0.35 - q[0], D) * 0.55], ['y', cover(w - q[0], D)], ['Y', cover(w * 0.4 - q[0], D)]] : [] }; }; } },
    flame: { name: 'Flame', map: ['#4A1314', '#8E2718', '#C9481C', '#E77F2B', '#F6BE62'], y: '#FF9A2B', Y: '#FFE27A', u: '#E2521B', eye: '#FFF0A0', move: { on: 'yYu', lit: 0.85, dim: 0.34, at: function (c, s) { return c.p[1] / 9 + puffs(c, s, 3) * 0.8; } }, make: function (o, D) {
      return function (c) {   // tongues that climb from the feet and the belly, and from the root of the tail to its tip
        if (c.part === 'tail') { var t = (c.b + 0.5) / D + (hash(c.a + turnOf(c), 1, o.seed) - 0.5) * 3; return { over: [['u', cover(t - 1.4, D)], ['y', cover(t - 3.4, D)], ['Y', cover(t - 5.8, D)]] }; }
        if (c.part === 'ear') return { over: [['y', c.b < D || c.f === 'top' ? 0.9 : 0]] }; if (c.part === 'head' || c.part === 'nose') return { over: c.f === 'top' ? [['u', (c.a * 7 + c.b * 3 + o.seed) % 5 < 2 ? 0.6 : 0]] : [] };
        var leg = c.part === 'leg', U = leg ? c.a / D + turnOf(c) : c.k === 'side' ? c.z + 50 * c.sg : c.x + 90, k = leg ? 1.5 : 2.6, i = Math.floor(U / k + 0.3), f = U / k + 0.3 - i, peak = Math.pow(1 - Math.abs(f - 0.5) * 2, 0.8), h = leg ? 3.2 + hash(i, 5, o.seed) * 2 + peak * 2.6 : (c.k === 'belly' ? 9 : 0.9 + hash(i, 5, o.seed) * 2.2 + peak * 3.4), v = leg ? 8 - (c.b + 0.5) / D : c.k === 'side' ? 7 - c.y : c.k === 'belly' ? 0 : 9;
        return { over: [['u', cover(h - v, D)], ['y', cover(h * 0.66 - v, D)], ['Y', cover(h * 0.3 - v, D)]] };
      }; } },
    frost: { name: 'Frost', map: ['#27496E', '#4C7FAB', '#82B4D3', '#B5D9EA', '#E6F5FB'], y: '#CFF3FF', Y: '#FFFFFF', u: '#3F74A6', eye: '#BFF4FF', move: { on: 'yY', sheen: 0.4, lit: 0.1, at: function (c) { return 0.32 + (c.p[2] + c.p[1] * 0.6) / 62; } }, make: function (o, D) {
      var C = cells3(o.seed, D === 2 ? 3.4 : 4.4); return function (c) { var q = C(c.p), s = hang(c, o.seed, 0.1, 3.4); return { o: (q[1] - 0.5) * 2.4 + (q[2] < 0 ? 0.5 : -0.4), over: [['y', cover((D === 2 ? 0.2 : 0.3) - q[0], D) * 0.75], ['Y', cover(s, D) * 0.92], ['y', c.part === 'leg' ? dip(c, o.seed, 6.8) * 0.8 : c.part === 'tail' ? dip(c, o.seed, 6) * 0.9 : 0]] }; }; } },
    storm: { name: 'Storm', map: ['#15182B', '#2A304F', '#454E74', '#6C779C', '#A6B1CE'], y: '#5DB8FF', Y: '#F4FBFF', u: '#4B7FC4', eye: '#CFF3FF', move: { on: 'yY', lit: 0.85, dim: 0.45, at: function (c, s) { return -c.p[1] / 13 + hash(c.sg || 0, 3, s) * 0.5; } }, mark: 0.7, through: true, make: function (o, D) {
      var BOLT = ['...Xx.', '..Xx..', '.Xx...', '.XXXX.', '....Xx', '...Xx.', '..Xx..', '.Xx...'], R = P.rng(o.seed * 41 + 3), B = []; [-1, 1].forEach(function (sg) { var way = R() < 0.5 ? 1 : -1; for (var z = 2 + R() * 2; z < 14; z += 5 + R() * 1.6) B.push([sg, z, way, 0.2 + R() * 1.2, 5.6 + R() * 1.6]); });
      return function (c) {
        var n = puffs(c, o.seed, 4.5), v = 9;
        if (D === 1) {
          var ov = [['y', c.part === 'tail' ? dip(c, o.seed, 6.4) : 0]], z0 = 8 + (o.seed + (c.sg > 0 ? 1 : 0)) % 2, flip = (o.seed >> 1) % 2;
          if (c.k === 'side') { var bx = Math.floor(c.z) - z0, bit = function (x, y) { return (BOLT[Math.floor(c.y) + y] || '')[flip ? 5 - x : x]; }, ch = bit(bx, 0); if (ch === 'X') ov.push(['Y', 1]); else if (ch === 'x') ov.push(['y', 1]); else if ([[1, 0], [-1, 0], [0, 1], [0, -1]].some(function (d) { return bit(bx + d[0], d[1]) > '.'; })) ov.push(['k', 0.65]); }   // the cloud goes dark around it
          return { o: (n - 0.5) * 4 - 0.4, over: ov };
        }
        if (c.k === 'side') B.forEach(function (b) { if (b[0] !== c.sg || c.y < b[3] - 0.4 || c.y > b[4] + 0.3) return; var t = (c.y - b[3]) / 2.3, i = Math.floor(t), f = t - i, x = b[1] + b[2] * (f * 2.1 - i * 0.7); v = Math.min(v, Math.abs(c.z - x) * 0.8); if (f < 0.2 && i > 0) { var lo = Math.min(x, x + b[2] * 1.5), hi = Math.max(x, x + b[2] * 1.5); if (c.z > lo - 0.2 && c.z < hi + 0.2) v = Math.min(v, 0.1); } });
        if (c.part === 'leg' && (c.f === 'front' || c.f === 'left') && c.b >= 2 * D && c.b < 7 * D) { var x2 = (c.f === 'front' ? [9, 9, 9, 9, 3, 2, 2, 1, 1, 0] : [2, 2, 1, 1, 0, 9, 9, 9, 9, 9])[c.b - 4]; v = c.a === x2 ? 0 : c.a === x2 + 1 ? 0.5 : 9; }
        return { o: (n - 0.5) * 4 - 0.4, over: [['y', cover(0.7 - v, D)], ['Y', cover(0.3 - v, D)], ['y', c.part === 'tail' ? dip(c, o.seed, 6.4) : 0]] };
      }; } },
    ocean: { name: 'Ocean', map: ['#10304F', '#1D5C82', '#3390A8', '#69BFC4', '#C2ECE4'], y: '#EAFBF6', Y: '#FFFFFF', u: '#174A72', eye: '#D9FFF4', move: { on: 'y', lit: 0.1, dim: 0.4, at: function (c) { return -c.p[2] / 11 + c.p[1] / 13; } }, make: function (o, D) {
      return function (c) {
        var V = c.k ? (c.k === 'side' ? c.y : c.k === 'belly' ? 8 : c.k === 'up' ? -9 : c.y) : c.part === 'leg' ? 7 + (c.b + 0.5) / D : -9, U = c.k === 'side' ? c.z + 30 : c.k ? c.x + 60 : c.a / D + turnOf(c), w = c.part === 'leg' ? 2 : D === 2 ? 4 : 5, lev = 0, crest = 9, i;
        for (i = 0; i < 5; i++) { var f = mod1(U / w + i * 0.5 + (o.seed % 7) / 7), y = 1.9 + i * 2.5 - Math.sqrt(1 - Math.pow(2 * f - 1, 2)) * 1.3; if (c.part === 'leg') y = [9.2, 99, 99, 99, 99][i] + ((c.a >> (D - 1)) + c.f.length) % 2 * 0.5; if (V > y) { lev = c.part === 'leg' ? 4 : i + 1; crest = V - y; } }
        var b = c.k === 'up' || c.part === 'tail' || (c.part === 'head' && c.f !== 'front') ? stamp(c, o.seed, 3.4, 0.45, BUBBLE[D]) : null;
        return { o: lev ? -lev * 0.4 : 0, over: [['u', lev ? Math.min(0.65, lev * 0.16) : 0], ['y', lev && crest < (D === 2 ? 0.6 : 0.8) ? 0.95 : lev && D === 2 && crest < 1.1 && hash(Math.floor(U * 2), lev, o.seed) > 0.5 ? 0.45 : 0], ['y', b ? (b[0] === 'X' ? 1 : 0.6) : 0], ['y', c.part === 'tail' ? dip(c, o.seed, 6.6) * 0.9 : 0]] };
      }; } },
    stone: { name: 'Stone', map: ['#2B2A2C', '#55534F', '#7F7B74', '#A5A096', '#CFCBBE'], y: '#8DA35A', Y: '#B4C77A', u: '#5F7A3A', eye: '#E8C860', make: function (o, D) {
      var C = cells3(o.seed, D === 2 ? 3.5 : 4.4); return function (c) { var q = C(c.p), n = puffs(c, o.seed + 9, 3.2) + (c.k === 'up' || c.f === 'top' ? 0.14 : c.k === 'side' ? 0.1 - c.y * 0.04 : -0.04); return { o: (q[1] - 0.5) * 2.2 + (q[2] < -0.4 ? 0.7 : 0), over: [['k', cover((D === 2 ? 0.24 : 0.34) - q[0], D) * 0.75], ['u', cover((n - 0.62) * 7, D) * 0.95], ['y', n > 0.66 && hash(c.X, c.Y, o.seed) > 0.72 ? 0.7 : 0]] }; }; } },
    forest: { name: 'Forest', map: ['#2B1D15', '#523A27', '#7A5A3A', '#A28356', '#D2BC8B'], y: '#8CBF4A', Y: '#F6D75E', u: '#4C7E30', eye: '#D8F07A', make: function (o, D) {
      return function (c) {
        var h = hang(c, o.seed, 0.9, 5), f = h > 0.8 ? stamp(c, o.seed + 3, 3, 0.45, D === 2 ? [['.x.', 'xox', '.x.'], ['x'], ['xx']] : [['x']]) : null, bark = c.part === 'leg' ? (hash(c.a + turnOf(c), c.b >> D, o.seed) > 0.66 ? -1.6 : 0) : c.k === 'side' && hash(Math.floor(c.z * D), Math.floor(c.y * D / 4), o.seed) > 0.74 ? -1.2 : 0;
        var leaf = c.part === 'tail' ? 1 : c.part === 'ear' && c.b < D ? 0.9 : c.part === 'leg' ? cover((c.b + 0.5) / D - 6.2 + (hash(c.a + turnOf(c), 2, o.seed) - 0.5) * 2, D) : 0, sh = hash(c.X >> 0, c.Y >> 1, o.seed + 1);
        return { o: h > 0 || leaf ? (sh - 0.5) * 2.4 : bark, over: [['u', Math.max(cover(h, D), leaf) * 0.96], ['y', (h > 0 || leaf > 0.5) && sh > 0.6 ? 0.75 : 0], ['Y', f ? 1 : 0]] };
      }; } },
    sky: { name: 'Sky', map: ['#4C6FA6', '#6D97CB', '#94BCE4', '#BCD8F0', '#E4F0FA'], y: '#FFFFFF', Y: '#FFFFFF', u: '#CFE2F4', eye: '#FFF3B8', make: function (o, D) {
      return function (c) {   // heaped clouds: flat below, round above
        if (c.part === 'tail') return { over: [['u', dip(c, o.seed, 3)], ['y', dip(c, o.seed, 4.6) * 0.95]] }; if (c.part === 'leg') { var y = (c.b + 0.5) / D + Math.sin(c.a / D * 3 + turnOf(c)) * 0.6; return { over: [['u', cover(y - 5, D)], ['y', cover(y - 5.8, D) * 0.95]] }; }
        if (c.part !== 'body' && c.part !== 'mane') return { over: [] };
        var q = [c.z, c.k === 'up' ? c.x + 20 : c.sg * 20 + c.y], best = 0, sh = 0;
        for (var i = -1; i < 5; i++) for (var j = 0; j < 3; j++) { var zc = (i + 0.3 + hash(i, j, o.seed + c.sg) * 0.6 + (j & 1) * 0.5) * 4.2, yb = (c.k === 'up' ? 17.5 : c.sg * 20 + 2.6) + j * 3 + hash(i, j, o.seed + 2) * 0.8; if (hash(i, j + 9, o.seed + c.sg) > 0.72 || q[1] > yb) continue;
          [[0, 1.5], [-1.3, 0.95], [1.4, 1.05]].forEach(function (b) { var r = b[1] * (0.85 + hash(i, j, 5 + o.seed) * 0.4), d = r - Math.sqrt(Math.pow(q[0] - zc - b[0], 2) + Math.pow(q[1] - yb + r * 0.55, 2)); if (d > best) { best = d; sh = yb - q[1]; } }); }
        return { over: [['y', best ? cover(best + 0.1, D) : 0], ['u', best && sh < 0.6 ? 0.8 : 0]] };
      }; } },
    galaxy: { name: 'Galaxy', map: ['#0F0A1E', '#24164A', '#43277A', '#6E459F', '#AE84CC'], y: '#7FD6F0', Y: '#FFFFFF', u: '#B04AAE', eye: '#9FF0FF', move: { on: 'yY', lit: 0.75, dim: 0.6, at: function (c, s) { return hash(Math.floor(c.p[0] / 3 + 40), Math.floor(c.p[1] / 3) + 60 * Math.floor(c.p[2] / 3 + 40), s); } }, make: function (o, D) {
      return function (c) { var n = puffs(c, o.seed, 5), m = puffs(c, o.seed + 30, 3.6), b = 1 - Math.abs(n - 0.5) / 0.1, s = stamp(c, o.seed + 8, D === 2 ? 2.1 : 2.6, D === 2 ? 0.5 : 0.36, STAR[D]); return { o: (m - 0.5) * 3, over: [['u', b > 0 ? Math.round(b * 3) / 3 * 0.75 : 0], ['y', b > 0.5 && m > 0.52 ? 0.45 : 0], ['Y', s ? (s[1] > 0.4 || s[0] === 'X' ? 1 : 0.6) : 0], ['u', c.part === 'tail' ? dip(c, o.seed, 4) * 0.8 : 0], ['y', c.part === 'tail' ? dip(c, o.seed, 6.2) * 0.8 : 0]] }; }; } },
    crystal: { name: 'Crystal', map: ['#0F3B3A', '#1D6E66', '#39A48F', '#77D0B4', '#CFF5E2'], y: '#B8FFE2', Y: '#FFFFFF', u: '#2A8FA0', eye: '#E9FFF6', move: { on: 'yY', sheen: 0.44, lit: 0.25, at: function (c) { return 0.32 + (c.p[2] + c.p[1] * 0.6) / 62; } }, make: function (o, D) {
      var C = cells3(o.seed, D === 2 ? 4 : 5); return function (c) { var q = C(c.p), up = q[2] + (q[1] - 0.5) * 3; return { o: (q[1] - 0.5) * 3.4 + (up < 0 ? 1.4 : -1.2), over: [['u', q[1] > 0.66 ? 0.6 : 0], ['y', cover((D === 2 ? 0.24 : 0.3) - q[0], D) * (up < 0.4 ? 0.95 : 0.35)], ['Y', D === 2 && q[0] < 0.3 && up < -0.4 && hash(c.X, c.Y, o.seed) > 0.72 ? 1 : 0]] }; }; } },
    shadow: { name: 'Shadow', map: ['#0B0A10', '#1C1922', '#2F2B38', '#494354', '#7A7288'], y: '#B02A50', Y: '#FF5A6E', u: '#5E2140', eye: '#FF4458', move: { on: 'u', lit: 0.6, dim: 0.75, at: function (c, s) { return puffs(c, s, 5); } }, mark: 0.85, make: function (o, D) {
      return function (c) { var n = puffs(c, o.seed, 3.4), y = (c.b + 0.5) / D; if ((c.part === 'leg' || c.part === 'tail') && c.f !== 'top' && y > 5.8 && (c.f === 'bottom' || y > 6.2 + hash((c.a >> (D - 1)) + turnOf(c), 3, o.seed) * 1.8)) return null;   // feet and tail go up in smoke
        return { o: (n - 0.5) * 4, over: [['u', cover((n - 0.6) * 6, D) * 0.6], ['s2', n < 0.36 ? 0.7 : 0]] }; }; } },
    toxic: { name: 'Toxic', map: ['#20251A', '#3C4530', '#5B6845', '#87935F', '#C6CC96'], y: '#8FDE2F', Y: '#E4FF8A', u: '#5BA022', eye: '#D7FF5A', move: { on: 'yY', lit: 0.55, dim: 0.28, at: function (c, s) { return -c.p[1] / 12 + puffs(c, s, 4); } }, make: function (o, D) {
      return function (c) { var h = hang(c, o.seed, 0.7, 5.6), b = h > 0.6 ? stamp(c, o.seed + 5, 3, 0.5, BUBBLE[D]) : null, leg = c.part === 'leg' ? dip(c, o.seed, 6.4) : c.part === 'tail' ? dip(c, o.seed, 4) : c.part === 'ear' && c.b < D ? 1 : 0; return { over: [['u', cover(h + 0.55, D)], ['y', Math.max(cover(h, D), leg)], ['u', h > 0 && h < 2 && c.k === 'side' && hash(Math.floor(c.z * D), 5, o.seed) > 0.7 ? 0.5 : 0], ['Y', b ? 0.9 : h > 0 && h < 0.6 && c.k === 'side' ? 0.7 : 0]] }; }; } },
    blossom: { name: 'Blossom', map: ['#5C3440', '#9C6272', '#CE97A4', '#EBC4CB', '#FBEAEC'], y: '#E0628C', Y: '#FBE08A', u: '#6E9A50', eye: '#FFDCE6', make: function (o, D) {
      return function (c) { var q = c.part === 'head' && c.f === 'front' ? null : stamp(c, o.seed, D === 2 ? 4.2 : 4.4, 0.8, FLOWER[D]), l = q ? null : stamp(c, o.seed + 12, 3, 0.55, D === 2 ? [['.xx', 'xxx', 'xx.'], ['xx.', 'xxx', '.xx']] : [['x'], ['xx']]); return { over: q ? [[q[0] === 'o' ? 'Y' : 'y', 0.95], ['w', q[0] !== 'o' && q[1] > 0.55 ? 0.6 : 0]] : [['u', l ? 0.85 : 0], ['y', c.part === 'tail' ? dip(c, o.seed, 5) * 0.8 : 0]] }; }; } }
  };
  function mod1(v) { return ((v % 1) + 1) % 1; }
  function tinted(el, h) {   // a colour of the coat, looked up by how light it is
    var l = Math.max(0, Math.min(0.999, (P.light(h) - 0.2) / 0.72)) * 4, i = Math.floor(l); return P.mix(P.mix(el.map[i], el.map[i + 1], l - i), h, 0.1);
  }
  /* L: the coat's own answer for a spot. The element goes on top, but not over eyes, nose or the animal's own marks */
  var THIN = ['tiger', 'zebra', 'leopard', 'cheetah', 'snowleopard', 'hyena'];   // marks thin enough to glow
  function charged(el, make, c, L, D, animal) {
    if (!L) return L; if ('eprgn'.indexOf(L.m) >= 0) return L; var a = make(c); if (!a) return null;
    var k = L.m === 'k' ? 1 : 0, face = c.part === 'nose' ? 0.25 : c.part === 'head' ? (c.f === 'front' ? 0 : 0.6) : 1; (L.over || []).forEach(function (o) { if (o[0] === 'k') k = Math.max(k, o[1]); else if (o[0] !== 'k' && o[1] >= 0.95) k = 0; });
    if (L.m === 'h' || L.m === 't') face = 0; if (c.part === 'ear') face = 1;
    var over = (L.over || []).slice(); if (el.mark && k > 0.4) over.push([THIN.indexOf(animal) >= 0 && el.mark > 0.9 && D === 2 ? 'y' : 'u', k * el.mark]);
    a.over.forEach(function (o) { var v = o[1] * face * (el.through && c.part !== 'head' && c.part !== 'nose' ? 1 : k > 0.6 && (c.part === 'head' || c.part === 'nose' || el.mark) ? 0 : k > 0.6 ? 0.55 : 1); if (v > 0.12) over.push([o[0], face < 1 && v < 0.35 ? 0.35 : v]); });
    return { m: L.m, o: (L.o || 0) + (a.o || 0) * (face || 0.3) * (k > 0.6 ? 0.4 : 1), long: L.long, over: over };
  }

  /* ---- one animal, drawn. pick: { animal, color, pattern: places in the lists, eyes: name, seed, state } ---- */
  function eyesOf(k, color) { var c = A[k].colors[color]; return c[2] ? [c[2]].concat(A[k].eyes.filter(function (e) { return e !== c[2]; })) : A[k].eyes; }
  function end(c) { return c.f === 'top' || c.f === 'bottom' ? Object.assign({}, c, { b: c.f === 'top' ? 0 : 8 * c.D - 1, fb: c.b }) : c; }   // the two ends of a leg or tail belong to its first and last row
  function coat(pick, D) {
    var a = A[pick.animal], R = P.rng(pick.seed * 7919 + 13), pal = {}, col = a.colors[pick.color][1], pat = a.patterns[pick.pattern], l = 0.03 + (R() - 0.5) * 0.04, ch = -0.08 + (R() - 0.5) * 0.18, hue = (R() - 0.5) * 0.08;
    Object.keys(col).forEach(function (k) { pal[k] = P.shift(col[k], l * (k === 'k' ? 0.4 : 1), ch, hue); });
    if (pat[1].k) pal.k = pat[1].k;
    if (pat[1].flip && P.hex(pal.b)[0] < 100) pal.k = pat[1].flip;                                        // on a dark coat the marks are light
    if (pat[1].mix) pal.b = P.mix(pal.b, pat[1].mix[0], pat[1].mix[1]);
    if (!pal.s) pal.s = pal.k;
    pal.s2 = P.shift(pal.b, 0.07, 0.1, 0);
    pal.e = EYES[pick.eyes]; pal.t = '#F3E9CF'; pal.p = '#1A1412'; pal.r = '#2A1E1A'; pal.g = '#E9E4D8'; pal.n = a.nose || INK; pal.h = col.h ? pal.h : a.horn || pal.w;
    var el = pick.element && ELEMENTS[pick.element], charge = el && el.make({ seed: pick.seed }, D);
    if (el) {
      Object.keys(pal).forEach(function (k) { if (k !== 'e' && k !== 'g') pal[k] = tinted(el, pal[k]); });
      pal.e = el.eye; pal.g = D === 1 ? pal.r : el.eye; pal.y = el.y; pal.Y = el.Y; pal.u = el.u; pal.r = P.shift(pal.r, -0.06, 0, 0); if (D === 1 && pick.state !== 'skeleton') pal.p = el.eye;                 // at 8x an eye is one pixel, so it is the bright one
    }
    function art(name) { return pat[2] && name in pat[2] ? pat[2][name] : a[name]; }
    if (pick.state === 'zombie' && el) { Object.keys(pal).forEach(function (k) { if ('eprgnyY'.indexOf(k) < 0) pal[k] = P.shift(P.mix(pal[k], '#66735A', 0.1), -0.02, -0.25, 0); }); pal.z = P.shift(tinted(el, '#7A8268'), -0.05, -0.3, 0); pal.x = tinted(el, '#241F1E'); pal.o = tinted(el, '#D8D2BE'); }
    else if (pick.state === 'zombie') { Object.keys(pal).forEach(function (k) { if ('eprgn'.indexOf(k) < 0) pal[k] = P.shift(P.mix(pal[k], '#66735A', k === 'k' ? 0.12 : 0.34), k === 'k' ? -0.05 : -0.01, -0.22, 0); }); pal.z = P.shift('#7A8268', (R() - 0.5) * 0.04, 0, 0); pal.x = '#34382C'; pal.o = '#C9C2A6'; pal.e = '#B9B684'; pal.n = P.mix(pal.n, '#3A4032', 0.5); }
    if (pick.state === 'skeleton') { pal.o = el ? P.mix('#D3CBB4', tinted(el, '#D3CBB4'), 0.8) : P.mix('#D3CBB4', pal.b, 0.16); pal.x = el ? el.u : '#3B342C'; }
    var m = a.make({ seed: pick.seed, color: pick.color }, D, R, pat[1]), F = art('face')[D], S = art('side')[D], T = art('top'), N = art('snout') && art('snout')[D], ear = art('ear'), mz = art('muzzle'), mzt = art('muzzleTop'), plus = pat[1].plus || {};
    T = T && T[D];
    var dead = pick.state === 'zombie' ? zombie(pick.seed, D, F, (ear === 'round' || ear === 'square') && !a.earArt) : pick.state === 'skeleton' ? skeleton(pick.seed, D, F, a, el ? (pick.blink ? 'r' : 'e') : 'p') : null;
    return P.paint({ seed: pick.seed, pal: pal, flat: 'eprgnyY', glow: el && el.move ? el.move.on : '', place: function (c) { return el.move.at(c, pick.seed); }, fur: (pick.state === 'skeleton' ? 0.55 : 1) * (a.fur || 1), at: function (c) { var L = live(c); if (el) L = charged(el, charge, c, L, D, pick.animal); return dead ? dead(c, L) : L; } }, D);
    function live(c) {   // the coat, then what the pattern lays over it
      var q = bare(c), f = plus[c.part === 'mane' || c.part === 'body' ? 'trunk' : c.part];
      if (m.skin && q && c.part === 'head' && q.m === 's') { var k = m.skin[q.o ? 'd' : 's']; q = { m: k[0], o: k[1] }; }
      return q && f && 'eprgn'.indexOf(q.m) < 0 ? { m: q.m, o: q.o, long: q.long, over: (q.over || []).concat(f(c.part === 'leg' || c.part === 'tail' ? end(c) : c, pick.seed, D)) } : q;
    }
    function bare(c) {
      switch (c.part) {
        case 'mane': case 'body': return m.trunk(c);
        case 'leg': return m.leg(end(c));
        case 'tail': return m.tail(end(c));
        case 'head':
          if (c.f === 'front') return pick.blink ? readShut(F, c.b, c.half, D) : read(F, c.b, c.half);
          if (c.side) return pick.blink ? readShut(S, c.b, c.fz, D) : read(S, c.b, c.fz);
          if (c.f === 'top') return T ? read(T, c.b, c.half) : letter('.');
          return letter(c.f === 'back' ? art('back') || '.' : art('chin') || 'w');
        case 'nose':
          if (a.noseArt) { var g = a.noseArt(c, D); if (g !== 0) return g; }
          if (a.flat) return null;                                               // no snout: the face carries it
          if (c.f === 'front') return read(N, c.b, c.half);
          if (a.beard && c.f === 'bottom') return null;
          if (a.beard && c.side && c.b >= 2 * D) return c.fz < 2 * D - (c.b - 2 * D) - (D === 1 ? 1 : 0) ? letter('w') : null;   // the lower third is cut down to a beard
          var last = c.h - 1 - c.b, tip = a.tip || 'n';                           // art pixels from the snout's tip, on top
          if (c.f === 'top') return last === 0 && (D === 2 ? c.half > 0 : c.half === 1) ? letter(tip) : a.muzzleLine && c.half >= c.w / 2 - 1 ? { m: mzt, over: [[a.muzzleLine, last < 3 * D ? 0.5 : 0.8]] } : letter(mzt === 'w' ? 'w' : c.half === 0 || last < D ? (mzt || 'v') : (mzt || '.'));
          if (c.side) {
            var low = c.b >= c.h / 2, mouth = a.beard ? D === 2 && c.b === 3 && c.fz < 5 : D === 2 ? c.b === 4 && c.fz < 6 : c.b === 1 && c.fz < 2;
            if (c.fz === 0 && c.b < D) return letter(D === 2 && c.b === 0 ? tip : (mz || 'v'));
            if (mouth) return letter(mz === '.' ? 'K' : D === 2 ? 'm' : mz ? 'k' : 'q');
            if (mz === '.') return letter(low ? 'B' : '.');
            return mz ? { m: 'b', over: [[mz, c.fz < 2.6 * D ? 1 : 0.5]] } : letter(c.fz > 3 * D ? (low ? 'v' : mzt === 'w' ? 'w' : '.') : low ? 'w' : (mzt || 'v'));
          }
          return letter(mz || 'w');
        case 'ear':
          if (c.f === 'bottom' || earCut(ear, c)) return null;                  // the ear's underside lies on the head's top: leave it out so the two can't flicker
          if (a.earArt) return pick.blink ? lidded(a.earArt, c, D) : a.earArt(c, D);
          if (c.f === 'front' && (D === 1 ? c.b === 1 : c.half === 1 && c.b > 0)) return letter(a.earIn === 'h' ? a.earBack(c) : a.earIn);
          return letter(a.earBack(c));
      }
      return null;
    }
  }
  PM.cells = cells;
  PM.elements = ELEMENTS;
  PM.coats = { list: A, EYES: EYES, eyesOf: eyesOf, coat: coat };
})(PM);

/* ===== 4. Accessories =====
   The game lays the collar's picture over the pet and tints it with a dye, so everything here is drawn in greys only and one dye colours all of it.
   Each kind has its own place on the body and one thing is worn in each, so nothing hides another; where two meet the lower one gets a dark edge. */
(function (PM) {
  'use strict';
  var P = PM.paint;
  var DYES = [['White', '#F9FFFE'], ['Light gray', '#9D9D97'], ['Gray', '#474F52'], ['Black', '#1D1D21'], ['Brown', '#835432'], ['Red', '#B02E26'], ['Orange', '#F9801D'], ['Yellow', '#FED83D'],
    ['Lime', '#80C71F'], ['Green', '#5E7C16'], ['Cyan', '#169C9C'], ['Light blue', '#3AB3DA'], ['Blue', '#3C44AA'], ['Purple', '#8932B8'], ['Magenta', '#C74EBD'], ['Pink', '#F38BAA']];
  // greys: l lightest, a light, m middle, d dark, k darkest
  function g(m, o) { return { m: m, o: o || 0 }; }
  function px(map, y, x) { var r = map[y], ch = r && r[x]; return !ch || ch === '.' ? null : g(ch); }
  function mod(a, n) { return ((a % n) + n) % n; }
  function trunk(c) { return c.part === 'mane' || c.part === 'body'; }
  function around(c) { return c.k === 'side' ? 4 + c.y : c.k === 'belly' ? 15 - Math.abs(c.x) : Math.abs(c.x); }   // how far round the body from the spine
  function neck(c) { return c.part === 'mane' && c.k !== 'rear'; }
  function fold(c, D) { var f = c.z - 0.45 * c.y, o = 0; if (c.k === 'side') { if (f > 3 && f < 3 + 1 / D) o -= 1; if (D === 2 && f > 3.5 && f < 4) o += 0.6; if (c.z > 5.5 && c.z < 6) o -= 0.7; } return o; }
  function cloth(c, D, inner) {   // a shirt's cut: ribbed neck, stitched hem
    if (!trunk(c) || c.z > 9 || (c.part === 'mane' && c.k === 'rear')) return null;
    var u = 1 / D;
    if (c.k === 'front' || c.z < 1 + u) return g(Math.floor(around(c) * D) & 1 ? 'd' : 'm', c.k === 'front' ? -0.5 : 0);
    if (c.z > 9 - u) return g('d'); if (D === 2 && c.z > 8 && c.z < 8.5) return g('m', 0.4);
    var r = inner(c); r.o = (r.o || 0) + fold(c, D) * 0.8; return r;
  }
  function ribs(c, D) { return Math.floor((c.part === 'head' ? c.a : around(c) * D)) & 1; }

  var NECK = {
    collar: function (c, D) {
      if (!neck(c) || c.k === 'front' || c.z < 1 || c.z > (D === 2 ? 2.5 : 2)) return null;
      if (D === 2) { if (c.k === 'side' && c.y > 3 && c.y < 4.5) return c.z > 1.5 && c.z < 2 && c.y > 3.5 && c.y < 4 ? g('k') : g('l'); return c.z < 1.5 ? g('a') : c.z < 2 ? g('a', 0.6) : g('m', -0.6); }
      return c.k === 'side' && c.y > 3 && c.y < 4 ? g('l', 1) : g('m', 1);
    },
    bell: function (c, D) {
      if (!neck(c) || c.k === 'front' || c.z > 4) return null;
      if (c.k === 'side') { var b = px(D === 2 ? ['..k..', '.lla.', 'llaam', 'laamm', 'aammd', 'dkkkd', '..k..'] : ['.k.', 'lla', 'aam', '.k.'], Math.floor(c.y * D) - (D === 2 ? 6 : 3), Math.floor(c.z * D) - (D === 2 ? 1 : 0)); if (b) return b; }
      return c.z > 1 && c.z < 2 ? g('m', c.z < 1.5 || D === 1 ? 0.6 : -0.6) : null;
    },
    bandana: function (c, D) {
      if (!neck(c)) return null; if (c.k === 'front') return g('m');
      var end = c.k === 'up' ? 1.6 + Math.max(0, 3.7 - Math.abs(c.x)) * 1.15 : c.k === 'side' ? 1.6 + Math.max(0, 1.5 - c.y) * 0.3 : 1.6, u = 1 / D;
      if (c.z > end) return null; if (c.z > end - u) return g('d'); if (c.z < u) return g('m');
      var q = mod(Math.floor(c.z * D) + 2 * Math.floor((c.x + 10) * D), 5); return D === 2 ? (q === 0 && c.z < end - 1 ? g('l', 1) : g('a', q === 3 ? -0.6 : 0)) : g(mod(Math.floor(c.z) + Math.floor(c.x + 10), 2) && c.k === 'up' && c.z > 1 ? 'l' : 'a');
    },
    scarf: function (c, D) {
      if (!neck(c)) return null; var t = Math.floor((around(c) + c.z * 0.5) / 2) & 1;
      if (c.k === 'side' && c.z > 1 && c.z < 4 && c.y > 2.5) {   // the end that hangs down
        if (c.z > 4 - 1 / D && D === 2 || c.y < 3) return g('d'); if (c.y > 6.4) return Math.floor(c.z * D) & 1 ? g('l') : g('d'); return g(Math.floor(c.y - 0.5) & 1 ? 'l' : 'm', D === 2 && Math.floor(c.z * D) & 1 ? -0.5 : 0);
      }
      if (c.k === 'front' || c.z < 2.5) return g(t ? 'l' : 'm', c.z > 2 ? -1.2 : c.z < 0.5 ? -0.6 : 0.3); return c.z < 3 && D === 2 ? g('d') : null;
    },
    bow: function (c, D) {
      if (!neck(c) || c.k === 'front' || c.z > 5) return null;
      if (c.k === 'up') { var x = Math.floor((c.x + 4) * D), z = Math.floor(c.z * D), b = D === 2 ? px(['.kkk......kkk.', 'klaak....kaalk', 'klaaakddkaaalk', 'klaaakmmkaaalk', 'kmaaakddkaaamk', 'kmaak....kaamk', '.kkk......kkk.'], z, x - 1) : px(['la.al', 'aldla', 'am.ma'], z, x - 1 - (x > 3 ? 1 : 0)); if (b) return b; if (D === 1 && z === 1 && x === 3) return g('d'); }
      return c.z > 1 && c.z < 2 ? g('m', 0.4) : null;
    },
    garland: function (c, D) {
      if (!neck(c) || c.k === 'front' || c.z > 3.5) return null; var s = around(c), i = Math.floor(s / (D === 2 ? 1.5 : 2)), u = mod(Math.floor(s * D), D === 2 ? 3 : 2), v = Math.floor(c.z * D) - (D === 2 ? 2 : 1) - (i & 1 ? 1 : 0);
      if (D === 1) return v === 0 ? g(u ? 'l' : 'd') : v === 1 && !u ? g('m') : null;
      return v < 0 || v > 2 ? (v === -1 || v === 3 ? null : null) : u === 1 && v === 1 ? g('k') : (u + v) % 2 ? g(i & 1 ? 'l' : 'a', 0.4) : g('d', 0.6);
    }
  };
  var BODY = {
    shirt: function (c, D) { return cloth(c, D, function () { return g('a', -0.2); }); },
    stripes: function (c, D) { return cloth(c, D, function () { return Math.floor(c.z / (D === 2 ? 1 : 1) + 0.01) & 1 ? g('d', 0.5) : g('l', -0.4); }); },
    dots: function (c, D) { return cloth(c, D, function () { var i = Math.floor(c.z * D), j = Math.floor(around(c) * D); return D === 2 ? g(mod(i, 4) < 2 && mod(j + (mod(i, 8) < 4 ? 0 : 3), 6) < 2 ? 'l' : 'm', mod(i, 4) < 2 ? 0.6 : 0) : g(i & 1 && mod(j + (i & 2), 4) < 1 ? 'l' : 'm'); }); },
    sweater: function (c, D) { return cloth(c, D, function () { var z = c.z * D, w = D === 2 ? Math.abs(mod(Math.floor(around(c) * 2), 6) - 3) : Math.abs(mod(Math.floor(around(c)), 4) - 2), q = Math.floor(z) - w; return D === 2 ? (q === 5 || q === 6 ? g('l', 0.6) : q === 8 || q === 3 ? g('d') : q === 10 && w === 0 ? g('l') : g('m', Math.floor(z) & 1 ? 0.5 : -0.2)) : (q === 3 ? g('l', 0.6) : q === 5 ? g('d') : g('m')); }); },
    vest: function (c, D) {
      if (!trunk(c) || c.z > 9 || c.k === 'front' || (c.part === 'mane' && c.k === 'rear') || (c.k === 'belly' && Math.abs(c.x) < 1.6)) return null; var u = 1 / D;
      if (c.k === 'side') { var e = Math.max(Math.abs(c.z - 3.5) - 1.5, 2.6 - c.y); if (e < 0) return null; if (e < u) return g('d'); }
      if (c.z < 1 || c.z > 9 - u) return g('d'); var q = mod(Math.floor(c.z * D) + 1, D === 2 ? 4 : 3); return q === 0 ? g('d', 0.6) : g('a', q === 1 ? 0.8 : -0.2);     // quilted
    },
    saddle: function (c, D) {
      if (c.part !== 'body' || c.k === 'front' || c.k === 'rear') return null; var z = c.z - 6.5, u = 1 / D, s = around(c);
      if (c.k === 'belly') return z > 2 && z < 3 ? g('d') : null;
      if (z < 0 || z > 5) return null; if (c.k === 'side' && c.y > 5.4) return c.y < 6.4 && Math.floor(c.z * D) & 1 ? g('l') : null;            // fringe
      if (z < u || z > 5 - u || (c.k === 'side' && c.y > 5.4 - u)) return g('k', 0.8);
      var q = Math.abs(mod(s + 0.01, 3) - 1.5) + Math.abs(z - 2.5); return D === 2 ? (q < 0.9 ? g('l', 0.6) : q < 1.6 ? g('d') : g(z < 1 || z > 4 ? 'l' : 'a', -0.2)) : g(Math.abs(z - 2.5) < 0.6 ? (Math.floor(s) % 2 ? 'l' : 'd') : 'a');
    },
    backpack: function (c, D) {
      if (!trunk(c)) return null; var x = Math.abs(c.x), u = 1 / D, z = c.z;
      if (c.part === 'body' && z > 6.5 && z < 12.5 && (c.k === 'up' || (c.k === 'side' && c.y < 3))) {
        var s = c.k === 'up' ? x : 2 + c.y; if (z < 6.5 + u || z > 12.5 - u || (c.k === 'side' && c.y > 3 - u)) return g('k', 0.6);
        if (z > 9.5 && z < 11.5 && s < 1.6) return z < 9.5 + u || s > 1.6 - u ? g('d') : g('l', -0.2);                                             // the pocket
        if (z > 7.5 && z < 7.5 + u) return g('d'); if (s < 0.6 && z > 7.5 && z < 9) return g('l', 1); return g('a', s > 2.6 ? -1 : 0);
      }
      if (c.part !== 'mane' && !(c.k === 'up' && z < 7)) return null;
      if (c.k === 'up') return x > 1.4 && x < 1.5 + (D === 2 ? 1 : 1) && z > 2 ? g(D === 2 && x > 2 ? 'd' : 'm') : null;
      if (c.k === 'side') return z > 2 && z < 3 ? (c.y > 3 && c.y < 4 ? g('l') : g(D === 2 && z > 2.5 ? 'd' : 'm')) : null;
      return c.k === 'belly' && z > 2 && z < 3 ? g('d') : null;
    },
    cape: function (c, D) {
      if (!trunk(c) || c.k === 'belly' || c.k === 'front' && c.part === 'body') return null; var u = 1 / D;
      if (c.k === 'front') return g('d'); if (c.k === 'rear') return c.part === 'body' && c.y < 4 ? g(c.y > 4 - u ? 'k' : Math.floor(c.x * D + 20) % 3 ? 'm' : 'd') : null;
      var end = 1.2 + c.z * 0.27 + Math.sin(c.z * 1.1) * 0.3; if (c.k === 'side' && c.y > end) return null;
      if (c.z < 1) return g('l'); if (c.z < 1 + u) return g('d'); if (c.k === 'side' && c.y > end - u) return g('k', 0.5);
      return g('a', (mod(Math.floor((c.k === 'up' ? c.x : 4 + c.y) * D + c.z * 0.4), 4) === 0 ? -1.1 : 0.2));
    },
    harness: function (c, D) {
      if (!trunk(c) || c.k === 'front' || c.k === 'rear') return null; var u = 1 / D, ring = (c.z > 2 && c.z < 3) || (c.z > 7 && c.z < 8), bar = c.z > 2 && c.z < 8 && ((c.k === 'up' && Math.abs(c.x) < 1) || (c.k === 'side' && c.y > 3 && c.y < 4) || (c.k === 'belly' && Math.abs(c.x) < 1));
      if (ring && bar) return g(D === 2 && (mod(c.z, 1) < 0.5) ? 'l' : 'l', -0.4); if (ring) return g(D === 2 && mod(c.z, 1) > 0.5 ? 'd' : 'm', 0.4); return bar ? g(D === 2 && c.k === 'side' && c.y > 3.5 ? 'd' : 'm', 0.4) : null;
    },
    skirt: function (c, D) {
      if (c.part !== 'body' || c.k === 'front' || c.k === 'rear' || c.z < 8.5) return null; var s = Math.floor(around(c) * D), z = c.z - 8.5, zig = D === 2 ? Math.abs(mod(s, 4) - 2) * 0.35 : (s & 1) * 0.5;
      if (z < 1) return g('d', z < 0.5 ? 0.6 : -0.4); var i = Math.floor((z - 1 + zig) / 1.4); return i > 2 || z > 4.6 + zig ? null : g(['l', 'a', 'm'][i], mod(z - 1 + zig, 1.4) > 0.95 ? -1.6 : s & 1 ? 0.3 : -0.3);
    }
  };
  function sides(c) { return c.side || c.f === 'back'; }
  var FLOWER = { 2: ['.la.al.', 'laalaal', 'aalkkaa', '.lkkkl.', 'aalkkaa', 'laalaal', '.la.al.'], 1: ['.l.', 'lkl', '.l.'] };
  function onto(c, D, map, a0, down) {   // a drawing folded over the head's front top edge: its last rows, down, hang on the face
    var y = c.f === 'top' ? map.length - down - (c.h - c.b) : c.f === 'front' ? map.length - down + c.b : -1; return y < 0 || (c.f === 'top' && y >= map.length - down) ? null : px(map, y, c.a - a0);
  }
  var HEAD = {
    hat: function (c, D) {   // a full crown with a light ribbon, and a dark brim that runs all the way round and onto the neck
      if (c.part === 'mane') return c.k === 'up' && D === 2 && c.z < 1 && Math.abs(c.x) < 3.5 ? g('k', c.z < 0.5 ? 0.6 : -0.4) : null;
      if (c.part !== 'head' || c.f === 'bottom') return null; var u = c.b;
      if (c.f === 'top') return D === 1 ? g(c.half === 2 && c.b > 0 && c.b < 3 ? 'l' : 'a', 0.4) : c.half === 5 ? g('m', -0.6) : c.half === 4 && c.b > 0 && c.b < 7 ? g('l', 0.8) : g('a', c.half === 0 || c.b === 0 || c.b === 7 ? 1 : 0.2);
      if (D === 1) return u === 0 ? g('k', 0.8) : null;
      return u === 0 ? g('a', 0.6) : u === 1 ? g('l', 0.8) : u === 2 ? g('k') : null;
    },
    cap: function (c, D) {   // a full crown in panels, a button on top, and a dark visor over the eyes
      if (c.part !== 'head' || c.f === 'bottom') return null; var y = c.b, D2 = D === 2;
      if (c.f === 'top') return c.half >= c.w / 2 - 1 && Math.abs(c.b - c.h / 2 + 0.5) < 1 ? g('k') : D2 ? (c.half === 5 || Math.abs(c.b - 3.5) < 1 && c.half > 0 ? g('m', -0.4) : g('l', c.b > 3 ? 0 : -0.8)) : g(c.half === 2 ? 'a' : 'l', -0.4);
      if (c.f === 'front') return D2 ? (y === 0 ? g('l', -0.5) : y === 1 ? (c.half > 3 ? g('l', 1) : g('a', -0.4)) : y === 2 ? g('k', 0.8) : y === 3 && c.half > 3 ? g('k', -0.6) : null) : y === 0 ? g('k', 0.6) : null;
      if (c.side) return D2 ? (c.fz < 2 ? (y < 2 ? g('a', y ? -0.8 : 0.3) : y === 2 ? g('k', 0.2) : null) : y < 4 ? g('a', y === 3 ? -1.6 : 0) : null) : y === 0 || (c.fz > 1 && y < 2) ? g(c.fz === 0 ? 'k' : 'a', y ? -0.9 : 0.3) : null;
      return y < 4 * D / 2 ? (D2 && c.half > 3 && y > 1 ? null : g('a', y > D ? -1 : 0)) : null;
    },
    beanie: function (c, D) {
      if (c.part !== 'head' || c.f === 'bottom') return null; var D2 = D === 2, y = c.b, low = c.f === 'front' ? 0 : c.side ? (c.fz < 2 * D ? 0 : D) : 2 * D;
      if (c.f === 'top') { var pom = Math.max(Math.abs(c.half - (c.w / 2 - 1)), Math.abs(c.b - (c.h / 2 - 0.5)) - 0.5); if (D2 ? pom < 2 && !(pom === 1 && false) : pom < 0.6) return g('l', 1); return g(c.a & 1 ? 'a' : 'm', D2 && pom < 3 ? -1.2 : 0); }
      if (y >= (D2 ? 3 : 1) + low) return null; return y >= (D2 ? 1 : 0) + low ? g(ribs(c, D) ? 'l' : 'a', D2 && y === 2 + low ? -1 : 0.3) : g(c.a & 1 ? 'a' : 'm');
    },
    headband: function (c, D) {
      if (c.part !== 'head' || c.f === 'bottom' || c.f === 'top') return null; var y = c.b;
      if (c.side && c.fz >= 2 * D) { var t = px(D === 2 ? ['', '.kk.', 'mlam', 'kalk', '.aka', '.a.a', 'l..l'] : ['.k', 'la', 'a.', '.l'], y, c.fz - 2 * D); if (t) return t; }   // the knot and its two ends
      return D === 2 ? (y === 1 ? g('l') : y === 2 ? g('m') : null) : y === 0 ? g('a') : null;
    },
    crown: function (c, D) {
      if (c.part !== 'head' || c.f === 'bottom') return null; var i = c.f === 'front' || c.f === 'back' ? c.half : c.side ? c.fz : 0, y = c.b;
      if (c.f === 'top') { var r = Math.min(c.half, c.b, c.h - 1 - c.b); return r > 0 ? null : (D === 2 ? mod(c.half === 0 ? c.b : c.half, 3) === 1 : (c.half + c.b) % 2 === 0) ? g('l', 0.5) : D === 2 ? null : g('m'); }
      if (D === 1) return y === 0 ? g(i & 1 ? 'k' : 'l') : null;
      return y === 0 ? g(mod(i, 3) === 1 ? 'l' : 'a', 0.4) : y === 1 ? (mod(i, 3) === 1 ? g('k') : g('l')) : y === 2 ? g('d') : null;
    },
    flower: function (c, D) { return c.part !== 'head' ? null : onto(c, D, FLOWER[D], D === 2 ? 1 : 1, D === 2 ? 3 : 1); },
    ribbon: function (c, D) { return c.part !== 'head' ? null : onto(c, D, D === 2 ? ['kkk....kkk', 'klak..kalk', 'klaakkaalk', 'kaaalmaaak', 'klaakkaalk', 'kmmk..kmmk', 'kkk....kkk'] : ['la.al', 'aldla'], D === 2 ? 1 : 0, D === 2 ? 3 : 1); },
    party: function (c, D) {   // drawn flat on the forehead, as if it stood up from there
      if (c.part !== 'head') return null; return onto(c, D, D === 2 ? ['....ll....', '...klmk...', '...mlmm...', '..kllmmk..', '..mmllmm..', '.kllmmllk.', '.dddddddd.'] : ['..l...', '.lm.', 'mlml'], D === 2 ? 1 : 1, 1);
    }
  };
  delete HEAD.party;
  var FACE = {
    glasses: function (c, D) {
      if (c.part !== 'head') return null;
      if (c.f === 'front') {
        if (D === 1) return ((c.b === 1 || c.b === 3) && c.half === 1) || (c.b === 2 && c.half !== 1) ? g('l', c.b === 1 ? 0.6 : 0) : null;   // round frames, one pixel thick
        var h = c.half, b = c.b; if (h === 5) return b === 3 ? g('a') : null;
        return b < 2 || b > 5 ? null : b === 2 || b === 5 || h === 0 || h === 4 ? g('l', b === 2 ? 0.6 : -0.3) : null;
      }
      return c.side && c.b === (D === 2 ? 3 : 2) && c.fz < 3.4 * D ? g('a', -0.2) : null;
    },
    shades: function (c, D) {
      if (c.part !== 'head') return null;
      if (c.f === 'front') { if (D === 1) return c.b === 2 ? g(c.half === 2 ? 'm' : 'k', c.half === 0 ? 1.6 : 0) : c.b === 1 ? g('a') : null; var h = c.half, b = c.b; return b === 2 ? g('a', 0.6) : b < 3 || b > 5 ? null : h === 5 ? (b === 3 ? g('a') : null) : b === 5 && (h === 0 || h === 4) ? null : b === 3 && h === 1 || b === 4 && h === 2 ? g('m') : g('k'); }
      return c.side && c.b === (D === 2 ? 2 : 1) && c.fz < 3.4 * D ? g('a', -0.2) : null;
    },
    goggles: function (c, D) {
      if (c.part !== 'head' || c.f === 'top' || c.f === 'bottom') return null; var b = c.b, h = c.half;
      if (c.f === 'front') { if (D === 1) return b === 2 ? (h === 1 ? null : g('m')) : b === 1 ? g(h === 1 ? 'l' : 'd') : b === 3 && h === 1 ? g('d') : null;
        if (b < 1 || b > 6) return null; if (h === 5) return b === 3 || b === 4 ? g('d') : null; if ((b === 1 || b === 6) && (h === 0 || h === 4)) return null; return h > 0 && h < 4 && b > 1 && b < 6 ? (h > 0 && b > 2 && b < 5 ? null : g(b === 2 ? 'l' : 'a', b === 2 ? 0.5 : -0.6)) : g('d'); }
      return D === 2 ? (b === 3 ? g('l', -0.6) : b === 4 ? g('m', -0.6) : null) : b === 2 ? g('m') : null;
    },
    patch: function (c, D) {
      if (c.part !== 'head' || c.f === 'top' || c.f === 'bottom') return null; var b = c.b, a = c.a;
      if (c.f === 'front') { if (D === 1) return a >= 4 && b === 2 || a === 4 && b === 3 ? g('d') : b === 1 ? g(a > 3 ? 'a' : 'm') : null; var q = px(['', '', 'dddddd', 'dmaamd', 'dammmd', '.dmmd.', '..dd..'], b, a - 6); if (q) return q; return b === 2 - (a < 3 ? 1 : 0) && a < 6 ? g('d', 0.6) : null; }
      return D === 2 ? (b === (c.f === 'left' ? 2 : 1) ? g('d', 0.6) : null) : b === 1 ? g('m') : null;
    },
    mask: function (c, D) {
      if (c.part !== 'head' || c.f === 'top' || c.f === 'bottom') return null; var b = c.b, h = c.half;
      if (c.f === 'front') { if (D === 1) return b === 1 ? g('a') : b === 2 ? (h === 1 ? null : g('m')) : null; return b < 2 || b > 5 ? null : b === 5 && h > 3 ? null : (b === 3 || b === 4) && h > 0 && h < 4 ? null : g(b === 2 ? 'a' : 'm', b === 5 ? -0.8 : 0.2); }
      if (c.side && c.fz >= 2 * D && b > (D === 2 ? 4 : 2) && b < (D === 2 ? 9 : 5)) return D === 2 ? ((c.fz - 4 === b - 5 || c.fz - 5 === b - 5 && b < 7 || c.fz === 4 && b < 8) ? g('m') : null) : c.fz === 2 ? g('m') : null;   // the ends of the knot
      return D === 2 ? (b > 1 && b < 5 ? g(b === 2 ? 'a' : 'm', b === 4 ? -0.8 : 0) : null) : b === 1 || b === 2 ? g('m', b === 1 ? 0.8 : 0) : null;
    }
  };
  function leg(c, D, from, f) { if (c.part !== 'leg' || c.f === 'top') return null; var y = c.f === 'bottom' ? 8 - 0.5 / D : (c.b + 0.5) / D; return y < from ? null : f(y - from, y); }
  var LEGS = {
    socks: function (c, D) { return leg(c, D, 4, function (d, y) { return d < 1 ? g(c.a & 1 ? 'l' : 'a', 0.6) : d < 1 + 1 / D && D === 2 ? g('d') : y > 7 ? g('m') : g('a', -0.2); }); },
    'striped-socks': function (c, D) { return leg(c, D, 3, function (d) { return Math.floor(d) & 1 ? g('d') : g('l'); }); },
    boots: function (c, D) { return leg(c, D, 4.5 - (D === 1 ? 0.5 : 0), function (d, y) { return y > 8 - 1 / D || (D === 2 && y > 7 && c.f === 'bottom') ? g('k') : d < 1 ? g('l', 0.4) : D === 2 && y > 7 ? g('m', 0.6) : D === 2 && c.f === 'front' && (c.a === 1 || c.a === 2) && c.b % 2 ? g('l') : g('m', -0.3); }); },
    warmers: function (c, D) { return leg(c, D, 2, function (d) { return d > 4 ? null : d < 1 || d > 3 ? g(c.a & 1 ? 'l' : 'a', D === 2 && (d > 0.5 && d < 1 || d > 3.5) ? -1 : 0.4) : g(c.a & 1 ? 'm' : 'd', 0.8); }); }
  };
  var KINDS = [
    ['neck', 'Neck', NECK, { collar: 'Collar', bell: 'Bell', bandana: 'Bandana', scarf: 'Scarf', bow: 'Bow', garland: 'Garland' }],
    ['head', 'Head', HEAD, { hat: 'Hat', cap: 'Cap', beanie: 'Beanie', headband: 'Headband', crown: 'Crown', flower: 'Flower', ribbon: 'Ribbon' }],
    ['face', 'Face', FACE, { glasses: 'Glasses', shades: 'Sunglasses', goggles: 'Goggles', patch: 'Eye patch', mask: 'Mask' }],
    ['body', 'Body', BODY, { shirt: 'Shirt', stripes: 'Striped shirt', dots: 'Dotted shirt', sweater: 'Sweater', vest: 'Vest', cape: 'Cape', saddle: 'Saddle blanket', backpack: 'Backpack', harness: 'Harness', skirt: 'Skirt' }],
    ['legs', 'Legs', LEGS, { socks: 'Socks', 'striped-socks': 'Striped socks', boots: 'Boots', warmers: 'Leg warmers' }]];
  var GROUPS = KINDS.map(function (k) { return { id: k[0], name: k[1], items: Object.keys(k[3]).map(function (i) { return { id: i, name: k[3][i] }; }) }; });
  /* wear: names of what is worn, as a list or as { collar: true, hat: true }. One of each kind; the last one named counts. */
  function worn(wear) {
    var names = Array.isArray(wear) ? wear : Object.keys(wear || {}).filter(function (k) { return wear[k]; }), on = {};
    names.forEach(function (n) { var k = KINDS.filter(function (q) { return q[3][n]; })[0]; if (!k) throw new Error('wolf-pets: no accessory "' + n + '". Choose from: ' + KINDS.map(function (q) { return Object.keys(q[3]).join(', '); }).join(', ')); on[k[0]] = n; });
    return on;
  }
  function layer(wear, D) {
    var on = worn(wear), f = function (k) { return on[k] && KINDS.filter(function (q) { return q[0] === k; })[0][2][on[k]]; }, nk = f('neck'), bd = f('body'), hd = f('head'), fc = f('face'), lg = f('legs');
    var t = P.paint({ seed: 1, fur: 0, form: 0.5, step: 0.045, pal: { l: '#F6F6F6', a: '#CACACA', m: '#9C9C9C', d: '#696969', k: '#3C3C3C' }, at: function (c) {
      if (c.part === 'head') {
        var up = fc && fc(c, D); if (up) return up; up = hd && hd(c, D); if (!up) return null;
        return D === 2 && fc && c.f === 'front' && fc(Object.assign({}, c, { b: c.b + 1 }), D) ? g('k', 0.6) : up;                             // a line between hat and glasses
      }
      if (c.part === 'leg') return lg ? lg(c, D) : null;
      if (!trunk(c)) return null;
      var r = hd && hd(c, D); if (r) return r; r = nk && nk(c, D); if (r) return r; r = bd && bd(c, D); if (!r) return null;
      if (nk && c.z > 1 / D && c.k !== 'front' && nk(Object.assign({}, c, { z: c.z - 1 / D }), D)) return g('k', 0.4);   // the shirt is dark where the collar lies on it
      return r;
    } }, D);
    for (var i = 0; i < t.px.length; i += 4) { var v = Math.round(t.px[i] * 0.3 + t.px[i + 1] * 0.59 + t.px[i + 2] * 0.11); t.px[i] = t.px[i + 1] = t.px[i + 2] = v; }
    return t;
  }
  PM.dye = { DYES: DYES, GROUPS: GROUPS, WEAR: [].concat.apply([], GROUPS.map(function (q) { return q.items.map(function (i) { return i.id; }); })), worn: worn, layer: layer };
})(PM);

/* ===== 5. Wolf armor (1.20.5 to 1.21.1) =====
   The game draws it on the same boxes, each 0.2 bigger, over the pet and its collar. Three kinds of picture: the armor itself, the part a dye tints
   (light greys, shown only once it is dyed), and three stages of cracks. A pattern says where the second colour goes, and that is the part the dye takes over.
   It leaves ears, snout and tail free, so it fits horns, trunks and animals with neither. */
(function (PM) {
  'use strict';
  var P = PM.paint, hash = P.hash, cover = P.cover;
  function mod(a, n) { return ((a % n) + n) % n; }
  var COLORS = [['Iron', { a: '#A9ADB0', s: '#8C2F2B' }], ['Steel', { a: '#6B747F', s: '#C8A24A' }], ['Gold', { a: '#D3A73C', s: '#7A2A3A' }], ['Copper', { a: '#B96F48', s: '#3F8F7E' }], ['Obsidian', { a: '#3A3546', s: '#8A5BC4' }], ['Jade', { a: '#5C9A74', s: '#E3D9B4' }], ['Crimson', { a: '#8E3330', s: '#D9B45A' }], ['Frost', { a: '#A8C6D6', s: '#3F5F93' }], ['Bone', { a: '#D8CDB0', s: '#6B4A34' }], ['Leaf', { a: '#6E7F42', s: '#B98A4C' }]];
  /* Where armor sits. Gives { u: along the body or down a face, v: across, e: model pixels inside its edge, zone } or null. */
  function place(c, D, d) {
    var u = 1 / D;
    if (c.part === 'mane' || c.part === 'body') {
      if (c.k === 'front' || (c.part === 'mane' && c.k === 'rear')) return null;
      var low = c.part === 'mane' ? d.chest : d.flank, to = d.to || 14.6;
      if (c.k === 'rear') return c.y < low - 1 && d.to == null ? { zone: 'body', u: 15, v: 4 + c.y, e: low - 1 - c.y } : null;
      if (c.k === 'belly') { var st = [[2, 3.5], [8, 9]].filter(function (q) { return c.z > q[0] && c.z < q[1]; })[0]; return st && st[0] < to ? { zone: 'strap', u: c.z, v: 15 - Math.abs(c.x), e: Math.min(c.z - st[0], st[1] - c.z) } : null; }
      if (c.z < 0.5 || c.z > to) return null;
      var y = c.k === 'side' ? c.y : -4 + Math.abs(c.x); if (y > low) return null;
      return { zone: 'body', u: c.z, v: c.s, e: Math.min(low - y, c.z - 0.5, d.to ? to - c.z : 9), sg: c.sg, up: c.k === 'up' };
    }
    if (c.part === 'head') {
      if (d.bare || c.f === 'bottom') return null;
      var b = (c.b + 0.5) / D, h = (c.half + 0.5) / D, z = (c.fz + 0.5) / D;
      if (c.f === 'top') return { zone: 'head', u: (c.h - c.b - 0.5) / D, v: 3 - h, e: 9 };
      if (c.f === 'back') return { zone: 'head', u: 5, v: 3 - h, e: 9 };
      if (c.f === 'front') { var lim = D === 2 ? (h > 2.5 && d.guard ? 3 : 1.5) : 1; return b > lim ? null : { zone: 'head', u: -b, v: 3 - h, e: lim - b, brow: 1 }; }
      var s = z < 1.5 ? (D === 2 ? 1.5 : 1) : z < 2.5 ? (D === 2 ? 3 : 2) : d.cheek; return b > s ? null : { zone: 'head', u: z, v: 3 + b, e: Math.min(s - b, z < 2.5 && z > 1.5 ? 9 : 9), side: 1 };
    }
    if (c.part === 'leg') { var y2 = (c.b + 0.5) / D; return c.f === 'top' || c.f === 'bottom' || y2 > d.leg ? null : { zone: 'leg', u: y2, v: c.half / D, e: d.leg - y2 }; }
    return null;
  }
  /* What each kind is made of: a tone for a spot, and the letters a (main), s (second), k (dark gap). */
  var D1 = function (D) { return D === 1; };
  var MAKE = {
    plate: { name: 'Plate', chest: 5.6, flank: 4.6, leg: 3, cheek: 4.5, guard: 1, at: function (q, D, r) {
      if (q.zone === 'strap') return ['k', 1.2]; var n = q.zone === 'leg' ? 1.5 : q.zone === 'head' ? 99 : 3, t = mod(q.u - r.ph, n), u = 1 / D;
      if (q.zone !== 'head' && t < u) return ['a', -2.6]; if (q.zone !== 'head' && t < 2 * u) return ['a', 1.6];
      if (D === 2 && q.zone === 'body' && t > n - 1 && t < n - 0.5 && mod(q.v, 2) < 0.5) return ['a', 2]; return ['a', q.zone === 'body' && q.up && q.v < u ? 1 : 0.2]; } },
    scale: { name: 'Scales', chest: 6, flank: 5.4, leg: 3.4, cheek: 5, at: function (q, D) {
      var w = D === 2 ? 1.5 : 2, h = D === 2 ? 1.5 : 1, i = Math.floor(q.v / h), x = mod(Math.floor((q.u + (i & 1 ? w / 2 : 0)) * D), w * D), y = mod(Math.floor(q.v * D), h * D);
      if (D === 1) return ['a', x ? -1.3 : 0.9]; return ['a', y === 2 ? (x === 1 ? 0 : -2.4) : y === 0 ? (x === 1 ? 1.7 : 0.6) : x === 2 ? -1 : 0.5]; } },
    chain: { name: 'Chain', chest: 6.4, flank: 5.8, leg: 4, cheek: 5.5, at: function (q, D) { var x = Math.floor(q.u * D + 40), y = Math.floor(q.v * D + 40); return ['a', D === 2 ? (y & 1 ? ((x + (y >> 1)) & 1 ? 1.2 : -2.2) : ((x + (y >> 1)) & 1 ? -1.2 : 0.4)) : (x + y) & 1 ? 0.8 : -1.6]; } },
    leather: { name: 'Leather', chest: 5, flank: 4.2, leg: 2, cheek: 3, bare: false, soft: 1, at: function (q, D, r) {
      if (q.zone === 'strap') return ['k', 0.8]; if (D === 2 && q.e > 0.5 && q.e < 1) return Math.floor(q.u * D) & 1 ? ['a', 2.2] : ['a', -0.4];
      if (q.zone === 'body' && mod(q.u - r.ph, 3.5) < 1 && q.v > 1) return mod(q.v, 2) < 1 / D ? ['w', 0.5] : ['k', 0.9]; return ['a', 0]; } },
    samurai: { name: 'Lamellar', chest: 6, flank: 5.6, leg: 3.6, cheek: 5, guard: 1, at: function (q, D) {
      var n = D === 2 ? 1.5 : 2, t = mod(Math.floor(q.v * D), n * D), x = Math.floor(q.u * D); if (q.zone === 'head') return ['a', (mod(Math.floor(q.v * D), 2) ? -0.9 : 0.8)];
      if (t === n * D - 1) return ['k', 0.6]; if (D === 2 ? t === 1 && x % 2 === 0 : x % 2 === 0) return ['s', 0]; return ['a', t === 0 ? 1.2 : -0.3]; } },
    barding: { name: 'Knight', chest: 7, flank: 6.6, leg: 0, cheek: 4.5, guard: 1, at: function (q, D) {
      if (q.zone === 'head') return ['a', q.side ? 0 : 0.5]; if (q.zone === 'strap') return null; var u = 1 / D;
      if (q.u < 5.5 && q.v < 7) return q.u > 5.5 - u ? ['a', -2.4] : ['a', q.u < 1 + u ? 1.3 : mod(q.u, 2) < u ? -1.4 : 0.2];          // a plate collar over a cloth cover
      return ['c', mod(Math.floor(q.u * D), 5) === 0 ? -1 : 0.2]; }, cut: function (q, D) { return q.zone === 'body' && q.e < 0.9 && mod(q.u, 2) < 1; } },
    tech: { name: 'Mech', chest: 6, flank: 5, leg: 4, cheek: 4.5, at: function (q, D, r) {
      if (q.zone === 'strap') return ['k', 0]; var u = 1 / D, g = mod(q.u - r.ph, 4.5), h = mod(q.v, 3.5); if (g < u || h < u) return ['k', 0.4]; if (D === 2 && (g < 2 * u || h < 2 * u)) return ['a', 1.4];
      if (g > 1.8 && g < 3.4 && h > 1.4 && h < 1.4 + (D === 2 ? 0.6 : 1)) return ['s', 1.4]; return ['a', D === 2 && g > 4 && h > 3 ? -1 : 0]; } },
    bone: { name: 'Ribcage', chest: 6, flank: 5.4, leg: 3, cheek: 4, at: function (q, D, r) {
      if (q.zone === 'head') return ['a', D === 2 && mod(Math.floor(q.v * D), 3) === 2 ? -1.4 : 0.4]; if (q.zone === 'strap') return null;
      if (q.zone === 'leg') return q.u < 1 || q.u > 2 ? ['a', 0.3] : null; if (q.up && q.v < 1) return ['a', Math.floor(q.u) & 1 ? 1 : -1.2];
      var t = mod(q.u + q.v * 0.12 - r.ph, 2.5); return t < 1.5 ? ['a', t < 0.5 ? 1 : t > 1 ? -1.4 : 0] : null; } }
  };
  /* Where the second colour goes: gives its tone, or null to keep the armor's own. */
  var PATTERN = {
    trim: { name: 'Trim', at: function (q, D) { return q.e < (D === 2 ? 0.6 : 1) || (q.zone === 'head' && q.v < (D === 2 ? 0.5 : 1) && !q.side && !q.brow) ? 0.4 : null; } },
    stripe: { name: 'Stripe', at: function (q, D) { return q.zone === 'head' ? (!q.side && q.v < 1 ? 0.3 : null) : q.zone === 'body' && q.v < 1.5 ? (q.v > 1.5 - 1 / D && D === 2 ? -1 : 0.4) : null; } },
    bands: { name: 'Bands', at: function (q) { return q.zone === 'body' && mod(q.u - 0.5, 4) >= 2.5 ? 0.2 : q.zone === 'leg' && q.u > 1 && q.u < 2 ? 0.2 : q.zone === 'head' && !q.side && q.u > 1 && q.u < 2.5 ? 0.2 : null; } },
    emblem: { name: 'Emblem', at: function (q, D, r) {
      if (q.zone === 'head') return q.brow && q.v < 1 ? 0.8 : null; if (q.zone !== 'body') return null; if (q.e < 1 / D) return 0.2;
      var x = Math.floor((q.u - 9.5) * D + (D === 2 ? 4 : 2)), y = Math.floor((q.v - 4.2) * D), M = D === 2 ? r.sign : r.sign1; return M[y] && M[y][x] === 'x' ? 0.7 : null; } },
    half: { name: 'Two-tone', at: function (q, D) { return q.zone === 'body' && q.v > 4 && q.v > 5 + Math.sin(q.u * 0.8) * 0.8 ? 0.2 : q.zone === 'leg' ? 0.2 : q.zone === 'head' && q.side ? 0.2 : null; } },
    checks: { name: 'Checks', at: function (q) { return q.zone === 'body' && (Math.floor(q.u / 1.5) + Math.floor(q.v / 1.5)) & 1 ? 0.2 : q.zone === 'head' && !q.side && (Math.floor(q.u) + Math.floor(q.v)) & 1 ? 0.2 : null; } },
    flames: { name: 'Flames', at: function (q, D, r) { if (q.zone === 'body') { var f = 3.6 + Math.abs(mod(q.v + r.ph, 3) - 1.5) * 2.4 + hash(Math.floor(q.v * D), 3, r.seed) * 1.6; return q.u < f ? (q.u > f - 0.8 ? 1.4 : 0) : null; } return q.zone === 'leg' && q.e < 1 + hash(Math.floor(q.v * D), 5, r.seed) ? 0.4 : null; } }
  };
  var SIGNS = [[['...xx...', '..xxxx..', '.xx..xx.', 'xx....xx', '.xx..xx.', '..xxxx..', '...xx...'], ['.xx.', 'x..x', '.xx.']],            // ring
    [['...xx...', '...xx...', 'xxxxxxxx', '.xxxxxx.', '..xxxx..', '.xx..xx.', '.x....x.'], ['.xx.', 'xxxx', 'x..x']],                          // star
    [['x..xx..x', 'xx.xx.xx', '.x.xx.x.', '.xxxxxx.', '..xxxx..', '...xx...', '...xx...'], ['x.x.', 'xxx.', '.x..']],                          // claw
    [['......xx', '....xxx.', '..xxx...', 'xxxxxxx.', '...xxx..', '.xxx....', 'xx......'], ['..x.', 'xxx.', '.x..']]];                         // bolt

  function slugs(list) { return list.map(function (x) { return x.toLowerCase().replace(/[^a-z0-9]+/g, '-'); }); }
  var DESIGNS = Object.keys(MAKE), PATTERNS = Object.keys(PATTERN);
  function draw(pick, D) {
    var d = MAKE[pick.design], pt = PATTERN[pick.pattern], col = COLORS[slugs(COLORS.map(function (c) { return c[0]; })).indexOf(pick.color)][1], R = P.rng(pick.seed * 31 + 11), sg = SIGNS[Math.floor(R() * SIGNS.length)], r = { seed: pick.seed, ph: Math.floor(R() * 4) * 0.5, sign: sg[0], sign1: sg[1] }, jig = (R() - 0.5) * 0.04, hue = (R() - 0.5) * 0.08;
    function spot(c) {
      var q = place(c, D, d); if (!q || (d.cut && d.cut(q, D))) return null; var m = d.at(q, D, r); if (!m) return null;
      if (m[0] === 'c') m = ['c', m[1]];
      if (q.e < 1 / D && m[0] === 'a') m = ['a', D === 2 ? -1.6 : -0.8];                                           // a dark rim, so it stands off the fur
      var s = m[0] === 'k' && q.zone !== 'body' ? null : pt.at(q, D, r); if (s != null && m[0] !== 'k') m = ['s', s + m[1] * 0.6]; else if (m[0] === 'c') m = ['a2', m[1]];
      return { m: m[0], o: m[1] };
    }
    var a = P.shift(col.a, jig, 0, hue), pal = { a: a, a2: P.shift(P.mix(a, col.s, 0.35), -0.09, 0, 0), s: col.s, k: P.shift(a, -0.24, -0.2, 0), w: P.shift(a, 0.16, -0.2, 0) }, grey = { s: '#D6D6D6' };
    var base = P.paint({ seed: pick.seed, pal: pal, fur: d.soft ? 0.5 : 0.22, form: 0.8, step: 0.052, at: spot }, D);
    var over = P.paint({ seed: pick.seed, pal: grey, fur: 0.15, form: 0.6, step: 0.05, at: function (c) { var m = spot(c); return m && m.m === 's' ? m : null; } }, D);
    var i, v; for (i = 0; i < over.px.length; i += 4) { v = Math.round((over.px[i] + over.px[i + 1] + over.px[i + 2]) / 3); over.px[i] = over.px[i + 1] = over.px[i + 2] = v; }
    /* cracks: lines between broken cells, more of them and wider apart at each stage */
    var cracks = [0, 1, 2].map(function (n) {
      var px = new Uint8ClampedArray(base.px.length);
      P.each(D, function (c) {
        var at = (c.Y * base.w + c.X) * 4; if (!base.px[at + 3]) return; var g = c.k ? [c.z, c.sg * c.s] : [c.a / D + 40 + 13 * 'frblt'.indexOf(c.f[0]), c.b / D + (c.part === 'leg' ? 30 : 60)];
        var q = PM.cells(5 + n * 0, D === 2 ? 2.8 : 3.4)(g[0], g[1])[0], on = P.noise3(g[0] / 3.4, g[1] / 3.4, 1.5, 91), wide = D === 2 ? (n === 2 ? 0.28 : 0.25) : 0.4;
        if (on < [0.42, 0.62, 1][n] && q < wide) { px[at] = px[at + 1] = px[at + 2] = 22; px[at + 3] = [150, 175, 200][n]; }
        else if (D === 2 && on < [0.42, 0.62, 1][n] && q < wide + 0.45 && hash(c.X, c.Y, 4) > 0.55) { px[at] = px[at + 1] = px[at + 2] = 235; px[at + 3] = 60; }   // chipped edges
      });
      return { w: base.w, h: base.h, px: px };
    });
    return { base: base, overlay: over, cracks: cracks, icon: icon(pal, false), iconOverlay: icon({ s: '#DCDCDC' }, true) };
  }
  /* The small picture in the inventory, 16 by 16: a coat of armor seen from the side. */
  var ICON = ['................', '...hh...........', '..haah..........', '..aaaakhhhhhh...', '..aaakhaaaaaah..', '..daakaaaaaaaah.', '...dkhaaaaaaaaa.', '....ksssssssssd.', '....kaaaaaaaaad.', '....kaaaaaaaaad.', '....ksssssssssd.', '....daaakkkaaad.', '....daad...daad.', '....dssd...dssd.', '.....dd.....dd..', '................'];
  function icon(pal, dyed) {
    var px = new Uint8ClampedArray(16 * 16 * 4), T = { h: ['a', 0.12], a: ['a', 0], d: ['a', -0.13], k: ['a', -0.24], s: ['s', 0] };
    ICON.forEach(function (row, y) { for (var x = 0; x < 16; x++) { var t = T[row[x]]; if (!t || (dyed && t[0] !== 's')) continue; var c = P.hex(P.shift(pal[t[0]], t[1] + (t[0] === 's' ? (y === 7 || y === 13 ? 0.02 : -0.05) : (8 - y) * 0.008), 0, 0)); px.set([c[0], c[1], c[2], 255], (y * 16 + x) * 4); } });
    return { w: 16, h: 16, px: px };
  }
  PM.armor = { DESIGNS: DESIGNS, PATTERNS: PATTERNS, COLORS: COLORS, NAMES: { design: DESIGNS.map(function (k) { return MAKE[k].name; }), pattern: PATTERNS.map(function (k) { return PATTERN[k].name; }) }, slugs: slugs, draw: draw };
})(PM);

/* ===== 6. Cats =====
   A cat has a body of its own, so it stays a cat: a colour, a pattern, eyes and a seed. The numbers are the game's own (Java 1.20.1 to 1.21.1, 64x32).
   A tame cat's picture is one of eleven coats, and each coat can hold any cat made here. */
(function (PM) {
  'use strict';
  var P = PM.paint, cover = P.cover, rag = P.rag, hash = P.hash, H = Math.PI / 2;
  var BOXES = [
    { id: 'head', uv: [0, 0], o: [-2.5, -2, -3], s: [5, 4, 5], at: 'head' }, { id: 'nose', uv: [0, 24], o: [-1.5, -0.001, -4], s: [3, 2, 2], at: 'head' },
    { id: 'ear', uv: [0, 10], o: [-2, -3, 0], s: [1, 1, 2], at: 'head' }, { id: 'ear2', uv: [6, 10], o: [1, -3, 0], s: [1, 1, 2], at: 'head' },
    { id: 'body', uv: [20, 0], o: [-2, 3, -8], s: [4, 16, 6], at: 'body' }, { id: 'tail', uv: [0, 15], o: [-0.5, 0, 0], s: [1, 8, 1], at: 'tail' }, { id: 'tip', uv: [4, 15], o: [-0.5, 0, 0], s: [1, 8, 1], at: 'tip' },
    { id: 'leg', uv: [8, 13], o: [-1, 0, 1], s: [2, 6, 2], at: 'backL' }, { id: 'leg', uv: [8, 13], o: [-1, 0, 1], s: [2, 6, 2], at: 'backR' },
    { id: 'arm', uv: [40, 0], o: [-1, 0, 0], s: [2, 10, 2], at: 'frontL' }, { id: 'arm', uv: [40, 0], o: [-1, 0, 0], s: [2, 10, 2], at: 'frontR' }];
  var MODEL = { trunk: { body: [7, 14, 2] }, mid: [0, 17.5, 1.5], BOXES: BOXES, POSES: {
    stand: { head: [0, 15, -9, 0], body: [0, 12, -10, H], tail: [0, 15, 8, 0.9], tip: [0, 20, 14, 1.7278761], backL: [1.1, 18, 5, 0], backR: [-1.1, 18, 5, 0], frontL: [1.2, 14.1, -5, 0], frontR: [-1.2, 14.1, -5, 0] },
    sit: { head: [0, 11.7, -8, 0], body: [0, 8, -5, H / 2], tail: [0, 23, 6, 1.7278761], tip: [0, 22, 13.2, 2.670354], backL: [1.1, 21, 1, -H], backR: [-1.1, 21, 1, -H], frontL: [1.2, 16.1, -7, -0.157], frontR: [-1.2, 16.1, -7, -0.157] } } };

  /* light and shadow, in tones */
  function shape(c) {
    var y = (c.b + 0.5) / c.D, z = (c.fz + 0.5) / c.D;
    if (c.part === 'body') return c.k === 'up' ? 0.7 - (c.s < 0.5 ? 0.4 : 0) : c.k === 'side' ? 0.9 - c.y * 0.3 + (c.z > 11 && c.z < 15 && c.y > 1.5 ? 0.5 : 0) + (c.z > 1.5 && c.z < 4.5 && c.y > 2 ? 0.4 : 0) - (c.z > 10 && c.z < 11 && c.y > 2 ? 0.5 : 0) : c.k === 'belly' ? -1.2 : 0.2 - c.y * 0.15;
    if (c.part === 'head') return c.f === 'top' ? 0.7 : c.f === 'front' ? 0.5 - y * 0.18 : c.f === 'bottom' ? -1.4 : c.f === 'back' ? -0.6 : 0.6 - y * 0.25 - (z > 4 ? 0.6 : 0);
    if (c.part === 'nose') return c.f === 'top' ? 0.5 : c.f === 'bottom' ? -1.4 : 0.2 - y * 0.4;
    if (c.part === 'ear' || c.part === 'ear2') return 0.2;
    if (c.part === 'tail' || c.part === 'tip') return c.f === 'back' ? 0.5 : c.f === 'front' ? -0.8 : 0;
    return (y < 1 ? -0.7 : 0.1) - (c.f === 'back' ? 0.5 : 0) + (c.part === 'arm' && y > 7 ? 0.2 : 0);
  }

  var EYES = { green: '#8FA84E', gold: '#D0A03A', copper: '#B9692F', blue: '#7FB2CE', hazel: '#A08C44' };
  // b: main, k: marks, w: white parts, s: third colour of a calico
  var COLORS = [['Brown', { b: '#8E7250', k: '#33271F', s: '#B0793F' }], ['Orange', { b: '#CC8142', k: '#94501F', s: '#3A2C26' }], ['Grey', { b: '#8F8E8C', k: '#3E3D40', s: '#C29A6E' }], ['Black', { b: '#3B3839', k: '#1D1B1D', s: '#B8692F' }], ['White', { b: '#E6E1D6', k: '#B9AE9C', s: '#C98A4E' }],
    ['Cream', { b: '#E0C79C', k: '#B98F58', s: '#7C6A60' }], ['Blue grey', { b: '#76808C', k: '#4B545F', s: '#C3A98A' }], ['Chocolate', { b: '#6A4632', k: '#38241B', s: '#B98A5C' }], ['Silver', { b: '#C3C2BE', k: '#4C4B4D', s: '#9A8F86' }]];
  var FACE = { 2: ['.....', '.....', 'rep..', '.ep..', '.....', '.....', '.....', '.....'], 1: ['...', 'ep.', '...', '...'] };
  function flat(c) { return c.k === 'up' ? c.x : c.sg * c.s; }
  /* Patterns. Each gets a spot and gives what lies over the main colour. z: 0 at the chest, 16 at the rump. s: out from the spine, 2 at the edge of the back, 8 at the belly's. */
  function headline(c, D, seed) {   // the tabby's face: lines on the brow and cheeks
    if (c.part !== 'head') return 0; var h = (c.half + 0.5) / D, y = (c.b + 0.5) / D, z = (c.fz + 0.5) / D;
    if (c.f === 'front') return D === 2 ? (y < 1 && (c.half === 1 || c.half === 3) ? 1 : c.half === 0 && c.b === 5 ? 1 : 0) : y < 1 && c.half === 1 ? 0.7 : 0;
    if (c.f === 'top') return (D === 2 ? c.half === 1 || c.half === 3 : c.half === 1) ? 0.9 : 0;
    if (c.side) return D === 2 ? (c.b === 3 || c.b === 6) && c.fz > (c.b === 3 ? 1 : 0) && hash(c.fz >> 1, c.b, seed) > 0.12 ? 0.9 : 0 : c.b === 2 && c.fz > 0 ? 0.6 : 0;
    return 0;
  }
  function ringed(c, D, gap, wide) { var y = (c.b + 0.5) / D + (c.part === 'tip' ? 8 : 0); return cover(wide / 2 - Math.abs((y + 0.4) % gap - gap / 2), D); }
  function limb(c) { return c.part === 'leg' || c.part === 'arm'; }
  function tailed(c) { return c.part === 'tail' || c.part === 'tip'; }
  var PATTERNS = {
    tabby: { name: 'Tabby', at: function (c, D, o) {
      if (c.k) { var u = c.z + (P.noise3(c.z / 2.5, c.s / 2, c.sg, o.seed) - 0.5) * 1.6 + o.ph, g = D === 2 ? 2 : 2.4; return [['k', c.k === 'belly' ? 0 : Math.max(c.k === 'up' && c.s < 0.6 ? 0.9 : 0, cover((D === 2 ? 0.42 : 0.5) * Math.min(1, (7.4 - c.s) / 2) - Math.abs((u % g + g) % g - g / 2) + rag(c, o.seed) * 0.15, D) * 0.9)]]; }
      return [['k', limb(c) ? ringed(c, D, 2.2, 0.8) * 0.8 : tailed(c) ? Math.max(ringed(c, D, 2.2, 1), c.part === 'tip' && c.b > 6.5 * D ? 1 : 0) : headline(c, D, o.seed)]]; } },
    swirl: { name: 'Swirled', at: function (c, D, o) {
      if (c.k) { var dx = c.z - 9.5, dy = c.s - 4.8, r = Math.sqrt(dx * dx * 0.5 + dy * dy), v = c.k === 'side' && c.z > 5 ? cover(0.5 - Math.abs((r + 0.3) % 2 - 0.8), D) : c.k === 'side' ? cover(0.5 - Math.abs((c.z + c.y * 0.3) % 2.2 - 1.1), D) : 0; return [['k', c.k === 'belly' ? 0 : c.k === 'up' ? (c.s < 0.6 || (c.s > 1.2 && c.s < 1.8) ? 0.95 : 0) : v * 0.95]]; }
      return [['k', limb(c) ? ringed(c, D, 2.6, 1.1) * 0.8 : tailed(c) ? ringed(c, D, 2.8, 1.5) : headline(c, D, o.seed)]]; } },
    spotted: { name: 'Spotted', at: function (c, D, o) {
      if (c.k) { var i = Math.floor(c.z / (D === 2 ? 1.5 : 2)), j = Math.floor((c.s + (i & 1) * (D === 2 ? 0.8 : 1)) / (D === 2 ? 1.5 : 2)), fz = c.z % (D === 2 ? 1.5 : 2), fs = (c.s + (i & 1) * (D === 2 ? 0.8 : 1)) % (D === 2 ? 1.5 : 2); return [['k', c.k === 'belly' ? 0 : c.k === 'up' && c.s < 0.6 ? 0.6 : fz < 1 && fs < 1 && hash(i, j + 50 * c.sg, o.seed) > 0.2 ? 0.95 : 0]]; }
      return [['k', limb(c) || tailed(c) ? (tailed(c) ? ringed(c, D, 2.2, 1) : hash(c.a >> (D - 1), c.b >> (D - 1), o.seed) > 0.7 ? 0.8 : 0) : headline(c, D, o.seed)]]; } },
    solid: { name: 'Plain', at: function () { return []; } },
    tuxedo: { name: 'Tuxedo', at: function (c, D, o) {
      var y = (c.b + 0.5) / D; if (c.k) return [['w', c.k === 'belly' ? 1 : c.k === 'front' ? cover(c.y - 0.6, D) : c.k === 'side' ? cover(Math.max(c.y - 1.6 - c.z * 0.9, c.y - 5.2) + rag(c, o.seed) * 0.8, D) : 0]];
      return [['w', limb(c) ? cover(y - (c.part === 'arm' ? 7.4 : 4) + rag(c, o.seed), D) : c.part === 'tip' ? cover(y - 6.4, D) : c.part === 'nose' ? 1 : c.part === 'head' && c.f === 'front' ? (y > 2 && c.half > 0 || (D === 2 && c.half === 4) ? 1 : 0) : c.part === 'head' && (c.f === 'bottom' || (c.side && y > 3 && c.fz < 3 * D)) ? 1 : 0]]; } },
    van: { name: 'White with cap', at: function (c, D, o) {
      if (c.k) return [['w', 1], ['b', c.k !== 'belly' && P.noise3(c.z / 2.6, c.s / 2.4, c.sg, o.seed + 5) > 0.66 ? 1 : 0]];
      return tailed(c) || c.part === 'ear' || c.part === 'ear2' ? [] : c.part === 'head' ? [['w', c.f === 'top' ? (c.half === (D === 2 ? 4 : 2) ? 1 : 0) : c.f === 'back' ? 0 : c.f === 'bottom' ? 1 : (c.b + 0.5) / D > 1.6 || (c.f === 'front' && c.half >= (D === 2 ? 4 : 2)) ? 1 : 0]] : [['w', 1]]; } },
    calico: { name: 'Calico', at: function (c, D, o) {
      var p = c.p, n = P.noise3((p[0] + 20) / 2.6, p[1] / 2.6, (p[2] + 20) / 2.8, o.seed + 40), m = P.noise3((p[0] + 20) / 3, p[1] / 3, (p[2] + 20) / 3, o.seed + 80), y = (c.b + 0.5) / D, white = c.k === 'belly' || (c.k === 'side' && c.y > 4.6 + rag(c, o.seed)) || (limb(c) && y > 2) || c.part === 'nose' || (c.part === 'head' && c.f === 'front' && (c.half === (D === 2 ? 4 : 2) || y > 2));
      return [['s', cover((n - 0.5) * 6, D)], ['w', white || m > 0.6 ? 1 : 0]]; } },
    points: { name: 'Dark points', at: function (c, D) {
      var y = (c.b + 0.5) / D, L = [['w', 0.55]]; if (c.k) return L.concat([['k', c.k === 'up' ? 0.15 : 0]]);
      return L.concat([['k', limb(c) ? cover((y - (c.part === 'arm' ? 5 : 2.4)) * 0.5, D) * 0.95 : tailed(c) ? (c.part === 'tip' ? 1 : 0.8) : c.part === 'nose' ? 0.9 : c.part === 'head' ? (c.f === 'front' ? (c.half > 0 || y > 1 ? 0.8 : 0.4) : c.side ? cover((2.4 - (c.fz + 0.5) / D) * 0.5, D) * 0.7 : 0) : 1]]); } },
    patched: { name: 'White patches', at: function (c, D, o) {
      var p = c.p, m = P.noise3((p[0] + 20) / 3.4, p[1] / 3.4, (p[2] + 20) / 3.6, o.seed + 80), y = (c.b + 0.5) / D; return [['w', c.k === 'belly' || c.part === 'nose' || (limb(c) && y > 3) || m > 0.52 && !tailed(c) ? 1 : 0]]; } },
    smoke: { name: 'Smoke', at: function (c, D, o) { var g = P.lie(c); return [['w', c.k === 'belly' || (c.k === 'side' && c.y > 4.4) ? 0.55 : hash(g[1], g[0], o.seed) > 0.72 ? 0.35 : 0], ['k', c.k === 'up' ? 0.5 : tailed(c) || c.part === 'head' && c.f === 'top' ? 0.4 : 0]]; } }
  };
  function draw(pick, D) {
    var col = COLORS[pick.color][1], R = P.rng(pick.seed * 5231 + 9), l = (R() - 0.5) * 0.05, ch = (R() - 0.5) * 0.16, hue = (R() - 0.5) * 0.08, o = { seed: pick.seed, ph: R() * 2 }, pt = PATTERNS[pick.pattern], long = R() < 0.3 ? 2 : 1, pal = { w: '#EFEAE0' };
    Object.keys(col).forEach(function (k) { pal[k] = P.shift(col[k], l * (k === 'k' ? 0.4 : 1), ch, hue); }); if (pick.color === 3 && pick.pattern !== 'points') pal.k = P.shift(pal.b, -0.1, 0, 0);
    if (pick.pattern === 'points') pal.b = P.mix(pal.b, '#E6DAC4', 0.72);
    pal.e = EYES[pick.eyes]; pal.p = '#171213'; pal.r = '#2A2020'; pal.n = pick.color === 4 || pick.color === 5 || pick.color === 1 ? '#C98276' : '#4A3230'; pal.i = '#C49088';
    return P.paint({ model: MODEL, shape: shape, seed: pick.seed, pal: pal, flat: 'eprn', at: function (c) {
      var over = pt.at(c, D, o);
      if (c.part === 'head' && c.f === 'front') { var row = FACE[D][c.b], x = row[Math.min(row.length - 1, c.half)]; if (pick.blink && 'epr'.indexOf(x) >= 0) x = 'epr'.indexOf(((FACE[D][c.b + 1] || '')[Math.min(row.length - 1, c.half)]) || '.') >= 0 ? '.' : 'r'; if ('epr'.indexOf(x) >= 0) return { m: x, o: x === 'e' && D === 2 && c.b === 2 ? 0.6 : 0 }; }
      if (c.part === 'nose' && c.f === 'front') { if (D === 2 ? c.b === 0 && c.half === 2 : c.b === 0 && c.half === 1) return { m: 'n' }; if (D === 2 && (c.b === 1 && c.half === 2 || c.b === 2 && c.half === 1)) return { m: 'b', over: over.concat([['r', 0.6]]) }; }
      if (c.part === 'nose' && c.f === 'top' && D === 2 && c.b === c.h - 1 && c.half === 2) return { m: 'n', o: 1 };
      if ((c.part === 'ear' || c.part === 'ear2') && c.f === 'front') return D === 2 && c.b === 0 ? { m: 'b', over: over } : { m: 'i' };
      if (limb(c) && c.f === 'front' && D === 2 && c.b === c.h - 1 && c.a % 2) return { m: 'b', o: -1.4, over: over };
      return { m: 'b', long: long * 0.8, over: over };
    } }, D);
  }
  /* The collar's picture, in greys for the dye. */
  var COLLARS = { collar: 'Collar', bell: 'Bell', bandana: 'Bandana' };
  function collar(kind, D) {
    var t = P.paint({ model: MODEL, shape: shape, form: 0.4, seed: 1, fur: 0, step: 0.045, pal: { l: '#F6F6F6', a: '#CACACA', m: '#9C9C9C', d: '#696969', k: '#3C3C3C' }, at: function (c) {
      if (c.part !== 'body') return null; var u = 1 / D, g = function (m, o) { return { m: m, o: o || 0 }; };
      if (kind === 'bandana') { if (c.k === 'front') return g(c.y > 0.5 ? 'a' : 'm'); var e = c.k === 'up' ? 1 + (2 - c.s) * 1.2 : c.k === 'side' ? 1 : 1 + (2 - Math.abs(c.x)) * 1.1; return c.z > e ? null : c.z > e - u ? g('d') : g((Math.floor(c.z * D) + Math.floor(flat(c) * D + 40)) % 3 ? 'a' : 'l'); }
      if (kind === 'bell' && c.k === 'side' && c.z < 2.5 && c.y > 3 && c.y < 5.5) { var b = (D === 2 ? ['.lla.', 'llaam', 'aaamm', 'dkkkd', '..k..'] : ['ll', 'am', 'kd'])[Math.floor((c.y - 3) * D)], q = b && b[Math.floor(c.z * D)]; if (q && q !== '.') return g(q); }
      if (c.k === 'front') return null; return c.z < 1 ? g(D === 2 && c.z > 0.5 ? 'm' : 'a') : null;
    } }, D);
    for (var i = 0; i < t.px.length; i += 4) { var v = Math.round((t.px[i] + t.px[i + 1] + t.px[i + 2]) / 3); t.px[i] = t.px[i + 1] = t.px[i + 2] = v; } return t;
  }
  /* The eleven coats: [file, name in the game, what it holds until someone picks] */
  var COATS = [['tabby', 'Tabby', 'brown.tabby.gold'], ['black', 'Tuxedo', 'black.tuxedo.green'], ['red', 'Red', 'orange.swirl.gold'], ['siamese', 'Siamese', 'chocolate.points.blue'], ['british_shorthair', 'British shorthair', 'blue-grey.solid.copper'], ['calico', 'Calico', 'black.calico.gold'],
    ['persian', 'Persian', 'silver.smoke.copper'], ['ragdoll', 'Ragdoll', 'orange.van.blue'], ['white', 'White', 'white.solid.blue'], ['jellie', 'Jellie', 'grey.patched.green'], ['all_black', 'Black', 'black.solid.gold']];
  PM.cats = { MODEL: MODEL, COLORS: COLORS, PATTERNS: PATTERNS, EYES: EYES, COATS: COATS, COLLARS: COLLARS, draw: draw, collar: collar };
})(PM);

/* ===== 7. What other pages and chats call ===== */
var A = PM.coats.list, STATES = ['living', 'zombie', 'skeleton'], ELEMENTS = Object.keys(PM.elements);
function slug(s) { return String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-'); }
function title(s) { return s[0].toUpperCase() + s.slice(1); }
function bad(what, got, list) { return new Error('wolf-pets: no ' + what + ' "' + got + '". Choose from: ' + list.join(', ')); }
function names(list) { return list.map(function (x) { return slug(x[0]); }); }
function findAnimal(v) { var k = Object.keys(A).filter(function (id) { return id === v || slug(A[id].name) === slug(v); })[0]; if (!k) throw bad('animal', v, Object.keys(A)); return k; }

var KIN = [['cats', 'Big cats', 'tiger lion leopard cheetah snowleopard'], ['forest', 'Forest', 'bear fox redpanda raccoon badger skunk deer panda koala'], ['farm', 'Farm', 'cow pig sheep goat'], ['savanna', 'Savanna', 'zebra giraffe elephant hyena'], ['water', 'Water', 'frog axolotl crocodile capybara']];
var kinOf = function (id) { return KIN.filter(function (k) { return k[2].split(' ').indexOf(id) >= 0; })[0]; };
/* Every animal with its choices: [{ id, name, group, colors: [{ id, name, swatch }], patterns: [{ id, name }], eyes: [{ id, name, swatch }] }] */
function animals() {
  return Object.keys(A).map(function (id) {
    var a = A[id];
    return { id: id, name: a.name, group: kinOf(id)[0], colors: a.colors.map(function (c) { return { id: slug(c[0]), name: c[0], swatch: id === 'lion' || id === 'panda' ? [c[1].s, c[1].b] : [c[1].b] }; }),
      patterns: a.patterns.map(function (p) { return { id: slug(p[0]), name: p[0] }; }), eyes: a.eyes.concat(a.eyes.indexOf('blue') < 0 && a.colors.some(function (c) { return c[2] === 'blue'; }) ? ['blue'] : []).map(function (e) { return { id: e, name: title(e), swatch: [PM.coats.EYES[e]] }; }) };
  });
}
/* Fill in what isn't given. The seed picks it, so the same animal and seed always give the same pet. */
function resolve(o) {
  o = typeof o === 'string' ? { code: o } : Object.assign({}, o);
  if (o.code) { var q = String(o.code).trim().split('.'); if (q.length < 5 || q.length > 7) throw new Error('wolf-pets: a pet code looks like tiger.white.thin.blue.48213'); o = { size: o.size, animal: q[0], color: q[1], pattern: q[2], eyes: q[3], seed: q[4] }; q.slice(5).forEach(function (w) { o[STATES.indexOf(w) >= 0 ? 'state' : 'element'] = w; }); }
  var id = findAnimal(o.animal || 'tiger'), a = A[id], seed = o.seed == null ? 1 : Math.floor(Number(o.seed)); if (!(seed >= 1 && seed <= 999999999)) throw new Error('wolf-pets: seed is a whole number from 1 to 999999999');
  var size = o.size == null ? 16 : Number(String(o.size).replace(/x$/, '')); if (size !== 8 && size !== 16) throw bad('size', o.size, ['8', '16']);
  var R = PM.paint.rng(seed * 104729 + 7), r1 = R(), r2 = R(), r3 = R(), cs = names(a.colors), ps = names(a.patterns);
  var c = o.color == null ? cs[Math.floor(r1 * cs.length)] : slug(o.color), often = [].concat.apply([], a.patterns.map(function (q, i) { return q[1].rare ? [i] : a.patterns.some(function (z) { return z[1].rare; }) ? [i, i, i] : [i]; })), p = o.pattern == null ? ps[often[Math.floor(r2 * often.length)]] : slug(o.pattern);
  if (cs.indexOf(c) < 0) throw bad('color for ' + id, o.color, cs); if (ps.indexOf(p) < 0) throw bad('pattern for ' + id, o.pattern, ps);
  var es = PM.coats.eyesOf(id, cs.indexOf(c)), e = o.eyes == null ? es[Math.floor(r3 * r3 * es.length)] : slug(o.eyes), all = es.concat(a.eyes, ['blue']); if (all.indexOf(e) < 0) throw bad('eyes for ' + id, o.eyes, es);
  var st = o.state == null ? 'living' : slug(o.state); if (STATES.indexOf(st) < 0) throw bad('state', o.state, STATES);
  var el = o.element == null || o.element === 'none' ? null : slug(o.element); if (el && ELEMENTS.indexOf(el) < 0) throw bad('element', o.element, ELEMENTS);
  return { animal: id, size: size, seed: seed, color: c, pattern: p, eyes: e, state: st, element: el, code: [id, c, p, e, seed].concat(st === 'living' ? [] : st, el || []).join('.') };
}
/* The wolf picture: { width, height, data: RGBA bytes, pet: everything that was chosen } */
function make(o) {
  var r = resolve(o), a = A[r.animal], t = PM.coats.coat({ animal: r.animal, color: names(a.colors).indexOf(r.color), pattern: names(a.patterns).indexOf(r.pattern), eyes: r.eyes, seed: r.seed, state: r.state, element: r.element, blink: !!(o && o.blink && (r.element || r.state !== 'skeleton')) }, r.size / 8);
  return { width: t.w, height: t.h, data: t.px, pet: r, glow: t.glow, place: t.place };
}
/* The same movement for a resource pack, in the shape coat-motion.js takes: { still: a finished picture, code, tracks, at }, for a pet from make() or cat().
   Up to four tracks glow, two hold the colors of the closed eyes. The game then blinks and glows on its own; without coat-motion's shader the still picture shows. */
function motion(t) {
  var s = t.width / 64, still = { width: t.width, height: t.height, data: alive(t, 0) }, n = t.width * t.height, code = new Uint8Array(n), tracks = [], el = t.glow && PM.elements[t.pet.element], mv = el && el.move, i, k, c, full = Math.PI * 2, H = PM.paint.hash;
  function groups(list, many) {   // sorts colors into a few groups that lie close together; each entry then gets .in, each group is its middle
    var mid = [], d = function (a, b) { return Math.pow(a[0] - b[0], 2) + Math.pow(a[1] - b[1], 2) + Math.pow(a[2] - b[2], 2); }, far, best, r;
    if (!list.length) return mid; mid.push(list[0].v); while (mid.length < many) { best = 0; far = null; list.forEach(function (q) { var m = Math.min.apply(null, mid.map(function (w) { return d(w, q.v); })); if (m > best) { best = m; far = q.v; } }); if (!far || best < 12) break; mid.push(far); }
    for (r = 0; r < 8; r++) { var sum = mid.map(function () { return [0, 0, 0, 0]; }); list.forEach(function (q) { var b = 0; mid.forEach(function (w, j) { if (d(w, q.v) < d(mid[b], q.v)) b = j; }); q.in = b; for (c = 0; c < 3; c++) sum[b][c] += q.v[c]; sum[b][3]++; }); mid = mid.map(function (w, j) { return sum[j][3] ? [0, 1, 2].map(function (c) { return sum[j][c] / sum[j][3]; }) : w; }); }
    return mid;
  }
  if (mv) {
    var low = PM.paint.hex(PM.paint.mix(el.u, el.map[1], mv.on.indexOf('u') >= 0 ? 0.8 : 0.35)), list = [], f = [], j;
    for (j = 0; j < 8; j++) f.push(mv.sheen ? Math.pow(0.5 + 0.5 * Math.cos(full * j / 8), 14) : 0.5 - 0.5 * Math.cos(full * j / 8));
    for (i = 0; i < n; i++) { k = i * 4; if (!t.data[k + 3] || !(mv.sheen || t.glow[i])) continue; var w = mv.sheen ? mv.sheen * (0.45 + 0.55 * t.glow[i] / 255) : t.glow[i] / 255 * mv.dim, v = [0, 1, 2].map(function (c) { return ((mv.sheen ? 255 : low[c]) - t.data[k + c]) * w; }); if (Math.abs(v[0]) + Math.abs(v[1]) + Math.abs(v[2]) > 9) list.push({ i: i, v: v }); else for (c = 0; c < 3; c++) still.data[k + c] = t.data[k + c]; }
    groups(list, 4).forEach(function (g) { tracks.push({ sec: 6, glow: mv.lit, keys: f.map(function (x) { return g.map(function (d) { return Math.round((d < 0 ? 255 : 0) + d * x); }); }) }); });
    list.forEach(function (q) { var a = ((Math.round(t.place[q.i] * 8) * (mv.sheen ? -1 : 1)) % 8 + 8) % 8, K = tracks[q.in].keys[a]; code[q.i] = (q.in + 1) * 8 + a; for (c = 0; c < 3; c++) still.data[q.i * 4 + c] = t.data[q.i * 4 + c] + (K[c] > 127 ? K[c] - 255 : K[c]); });
  }
  var shut = t.pet ? make(Object.assign({}, t.pet, { blink: true })) : cat(Object.assign({}, t.cat, { blink: true })), lids = [];
  for (i = 0; i < n; i++) { k = i * 4; if (t.data[k + 3] && (t.data[k] !== shut.data[k] || t.data[k + 1] !== shut.data[k + 1] || t.data[k + 2] !== shut.data[k + 2])) lids.push({ i: i, v: [shut.data[k], shut.data[k + 1], shut.data[k + 2]] }); }
  if (lids.length) {
    var cols = groups(lids, 16), one = tracks.length, id = (t.pet || t.cat).code, sum = 7, q; for (q = 0; q < id.length; q++) sum = (sum * 31 + id.charCodeAt(q)) % 99991; var sec = 13 + H(sum, 5, 3) * 7;   // its own timing, or every pet would blink at once
    for (q = 0; q < cols.length; q += 8) tracks.push({ blink: true, sec: sec, keys: [0, 1, 2, 3, 4, 5, 6, 7].map(function (j) { return (cols[q + j] || cols[q]).map(Math.round); }) });
    lids.forEach(function (l) { code[l.i] = (one + 1 + (l.in >> 3)) * 8 + (l.in & 7); for (c = 0; c < 3; c++) still.data[l.i * 4 + c] = t.data[l.i * 4 + c]; });
  }
  return { still: still, code: code, tracks: tracks, at: [55 * s, 0] };
}
/* The element's glow at a moment t of its loop, from 0 to 1 (about 6 seconds): slow and soft, never a flash. Gives pixels for the same picture; into: an array to write them in. Elements that keep still give the picture as it is. */
function alive(t, at, into) {
  var out = into || new Uint8ClampedArray(t.data.length), el = t.glow && PM.elements[t.pet.element], i, k, w, s; out.set(t.data); if (!el || !el.move) return out;
  var mv = el.move, low = PM.paint.hex(PM.paint.mix(el.u, el.map[1], mv.on.indexOf('u') >= 0 ? 0.8 : 0.35)), full = Math.PI * 2;
  for (i = 0; i < t.glow.length; i++) {
    k = i * 4; if (!out[k + 3]) continue;
    if (mv.sheen) { s = Math.pow(0.5 + 0.5 * Math.cos(full * (at - t.place[i])), 14) * mv.sheen * (0.45 + 0.55 * t.glow[i] / 255); if (s < 0.01) continue; out[k] += (255 - out[k]) * s; out[k + 1] += (255 - out[k + 1]) * s; out[k + 2] += (255 - out[k + 2]) * s; continue; }
    if (!t.glow[i]) continue; w = t.glow[i] / 255 * mv.dim * (0.5 - 0.5 * Math.cos(full * (at + t.place[i])));
    out[k] += (low[0] - out[k]) * w; out[k + 1] += (low[1] - out[k + 1]) * w; out[k + 2] += (low[2] - out[k + 2]) * w;
  }
  return out;
}
/* A picture of the pet in 3D: { width, height, data }. tex: one texture, or a list drawn over each other, all of a pet or all of a cat, each with an optional tint: [r, g, b], and grow: 0.2 for armor. view: { width, height, yaw, pitch (degrees), pose: 'stand' or 'sit', scale, x, y } */
function render(tex, view) {
  var v = Object.assign({ width: 320, height: 280, yaw: 38, pitch: 18, pose: 'stand', x: 0, y: 0 }, view), s = v.scale || Math.min(v.width / 28, v.height / 24), cat = [].concat(tex)[0].cat;
  var map = v.map ? { at: new Uint32Array(v.width * v.height), lit: new Float32Array(v.width * v.height) } : null;
  return { width: v.width, height: v.height, map: map, data: PM.model.draw([].concat(tex).map(function (t) { return { w: t.width, h: t.height, px: t.data, tint: t.tint, grow: t.grow }; }), { yaw: v.yaw, pitch: v.pitch, pose: v.pose, scale: s, cx: v.x, cy: v.y, model: cat ? PM.cats.MODEL : null, mid: cat ? (v.pose === 'sit' ? [0, 15.8, 1.5] : PM.cats.MODEL.mid) : [0, 17, 0.5] }, v.width, v.height, map) };
}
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
/* What a dye colours: accessories() lists it all, wear() draws it as the collar's picture, in greys. dye is only for looking at it with render(). */
function wear(what, o) {
  o = o || {}; var t = PM.dye.layer(what, (o.size === 8 || o.size === '8x' ? 8 : 16) / 8), d = o.dye == null ? null : PM.dye.DYES.filter(function (q) { return slug(q[0]) === slug(o.dye); })[0]; if (o.dye != null && !d) throw bad('dye', o.dye, names(PM.dye.DYES));
  return { width: t.w, height: t.h, data: t.px, tint: d ? PM.paint.hex(d[1]) : null, wear: PM.dye.worn(what) };
}
/* Wolf armor: { width, height, base, overlay, cracks: [3], icon, iconOverlay, armor }. Each picture is { width, height, data, grow }. */
var AR = PM.armor, ACOL = AR.slugs(AR.COLORS.map(function (c) { return c[0]; }));
function armors() { function l(ids, nm) { return ids.map(function (id, i) { return { id: id, name: nm[i] }; }); } return { designs: l(AR.DESIGNS, AR.NAMES.design), patterns: l(AR.PATTERNS, AR.NAMES.pattern), colors: AR.COLORS.map(function (c, i) { return { id: ACOL[i], name: c[0], swatch: [c[1].a, c[1].s] }; }) }; }
function resolveArmor(o) {
  o = typeof o === 'string' ? { code: o } : Object.assign({}, o);
  if (o.code) { var q = String(o.code).trim().split('.'); if (q.length !== 4) throw new Error('wolf-pets: an armor code looks like plate.iron.trim.7'); o = { size: o.size, design: q[0], color: q[1], pattern: q[2], seed: q[3] }; }
  var seed = o.seed == null ? 1 : Math.floor(Number(o.seed)); if (!(seed >= 1 && seed <= 999999999)) throw new Error('wolf-pets: seed is a whole number from 1 to 999999999');
  var size = o.size == null ? 16 : Number(String(o.size).replace(/x$/, '')); if (size !== 8 && size !== 16) throw bad('size', o.size, ['8', '16']);
  var R = PM.paint.rng(seed * 7717 + 3), pick = function (list, v, what) { var r = list[Math.floor(R() * list.length)]; if (v == null) return r; v = slug(v); if (list.indexOf(v) < 0) throw bad(what, v, list); return v; };
  var d = pick(AR.DESIGNS, o.design, 'armor design'), c = pick(ACOL, o.color, 'armor color'), p = pick(AR.PATTERNS, o.pattern, 'armor pattern');
  return { design: d, color: c, pattern: p, seed: seed, size: size, code: [d, c, p, seed].join('.') };
}
function armor(o) {
  var r = resolveArmor(o), t = AR.draw(r, r.size / 8), pic = function (x) { return { width: x.w, height: x.h, data: x.px, grow: 0.2 }; };
  return { width: t.base.w, height: t.base.h, base: pic(t.base), overlay: pic(t.overlay), cracks: t.cracks.map(pic), icon: pic(t.icon), iconOverlay: pic(t.iconOverlay), armor: r };
}
/* Cats: { width, height, data, cat: everything that was chosen }. cats() lists the choices and the eleven coats; collar(kind) draws cat_collar.png. */
var CT = PM.cats, CCOL = names(CT.COLORS), CPAT = Object.keys(CT.PATTERNS), CEYE = Object.keys(CT.EYES);
function cats() {
  return { colors: CT.COLORS.map(function (c, i) { return { id: CCOL[i], name: c[0], swatch: [c[1].b] }; }), patterns: CPAT.map(function (k) { return { id: k, name: CT.PATTERNS[k].name }; }), eyes: CEYE.map(function (e) { return { id: e, name: title(e), swatch: [CT.EYES[e]] }; }),
    coats: CT.COATS.map(function (c) { return { id: c[0], name: c[1], file: c[0] + '.png', code: 'cat.' + c[2] + '.7' }; }), collars: Object.keys(CT.COLLARS).map(function (k) { return { id: k, name: CT.COLLARS[k] }; }) };
}
function resolveCat(o) {
  o = typeof o === 'string' ? { code: o } : Object.assign({}, o);
  if (o.code) { var q = String(o.code).trim().split('.'); if (q.length !== 5 || q[0] !== 'cat') throw new Error('wolf-pets: a cat code looks like cat.orange.tabby.green.7'); o = { size: o.size, color: q[1], pattern: q[2], eyes: q[3], seed: q[4] }; }
  var seed = o.seed == null ? 1 : Math.floor(Number(o.seed)); if (!(seed >= 1 && seed <= 999999999)) throw new Error('wolf-pets: seed is a whole number from 1 to 999999999');
  var size = o.size == null ? 16 : Number(String(o.size).replace(/x$/, '')); if (size !== 8 && size !== 16) throw bad('size', o.size, ['8', '16']);
  var R = PM.paint.rng(seed * 8887 + 5), pick = function (list, v, what) { var r = list[Math.floor(R() * list.length)]; if (v == null) return r; v = slug(v); if (list.indexOf(v) < 0) throw bad(what, v, list); return v; };
  var c = pick(CCOL, o.color, 'cat color'), p = pick(CPAT, o.pattern, 'cat pattern'), e = pick(CEYE, o.eyes, 'cat eyes');
  return { color: c, pattern: p, eyes: e, seed: seed, size: size, code: ['cat', c, p, e, seed].join('.') };
}
function cat(o) { var r = resolveCat(o), t = CT.draw({ color: CCOL.indexOf(r.color), pattern: r.pattern, eyes: r.eyes, seed: r.seed, blink: !!(o && o.blink) }, r.size / 8); return { width: t.w, height: t.h, data: t.px, cat: r }; }
function catCollar(kind, o) { if (!CT.COLLARS[kind || 'collar']) throw bad('cat collar', kind, Object.keys(CT.COLLARS)); o = o || {}; var t = CT.collar(kind || 'collar', o.size === 8 ? 1 : 2), d = PM.dye.DYES.filter(function (q) { return o.dye != null && slug(q[0]) === slug(o.dye); })[0]; return { width: t.w, height: t.h, data: t.px, tint: d ? PM.paint.hex(d[1]) : null, cat: {} }; }
return { version: '1.6.0', elements: ELEMENTS.map(function (k) { var e = PM.elements[k]; return { id: k, name: e.name, swatch: [e.map[2], e.y], moves: !!e.move }; }), cats: cats, cat: cat, resolveCat: resolveCat, catCollar: catCollar, armors: armors, armor: armor, resolveArmor: resolveArmor, groups: KIN.map(function (k) { return { id: k[0], name: k[1], animals: k[2].split(' ') }; }), states: STATES.slice(), dyes: PM.dye.DYES.map(function (d) { return { id: slug(d[0]), name: d[0], swatch: d[1] }; }), accessories: function () { return JSON.parse(JSON.stringify(PM.dye.GROUPS)); }, wear: wear, animals: animals, resolve: resolve, make: make, alive: alive, motion: motion, render: render, png: png, inside: PM };
});
