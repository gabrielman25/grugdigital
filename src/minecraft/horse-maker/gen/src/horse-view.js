/* horse-view.js: shows a painted horse in 3D on a page, fast enough to turn it by hand. Grug Digital.
   HorseView.look(picture, view) works out which picture pixel every screen pixel shows; HorseView.draw(look, colors, out) fills in the colors. */
(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(require('../shared/horse-layout.js')); else root.HorseView = make(root.HorseLayout); })(typeof globalThis !== 'undefined' ? globalThis : this, function (HL) {
'use strict';
var HS = HL.shape, DEG = Math.PI / 180, LL = Math.sqrt(1.53), LAMPS = [[0.2 / LL, -1 / LL, -0.7 / LL], [-0.2 / LL, -1 / LL, 0.7 / LL]], S0 = HS.POSES.stand;
var SADDLE = HS.SADDLE.map(function (b) { return b.id === 'saddle' ? Object.assign({}, b, { o: [-5, -8, -9] }) : b; }), BODY = HS.BOXES.filter(function (b) { return b.id !== 'ear'; });   // the seat one pixel higher than in the shared file: shared/README.md
var ANIMALS = { horse: [HS.BOXES, S0, SADDLE], donkey: [BODY.concat(HL.LONG_EARS), S0, SADDLE], mule: [BODY.concat(HL.LONG_EARS, HL.BAGS), Object.assign({}, S0, { bagL: [5.05, 3, 5, 0, -Math.PI / 2], bagR: [-5.05, 3, 5, 0, Math.PI / 2] }), SADDLE], foal: [HL.FOAL.BOXES, HL.FOAL.POSES.stand, []] };
function turned(p, j) { var c = Math.cos(j[4]), n = Math.sin(j[4]); return [c * p[0] + n * p[2] + j[0], p[1] + j[1], -n * p[0] + c * p[2] + j[2]]; }
function place(p, j) { return j[4] ? turned(p, j) : HS.place(p, j); }
var FACES = new Map(); function facesOf(box) { if (!FACES.has(box)) FACES.set(box, HS.faces(box, box.h || 0)); return FACES.get(box); }
/* view: { width, height, yaw, pitch, scale, mid: [x, y, z], animal, saddle: true or false, ss: looks for each pixel's side, x, y }. use: an old look to fill again */
function look(T, view, use) {
  var v = Object.assign({ yaw: 56, pitch: 19, heading: 62, mid: [0, 8.5, -3], ss: 1, x: 0, y: 0, animal: 'horse' }, view), N = v.ss, W = v.width * N, H = v.height * N, S = v.scale * N, A0 = ANIMALS[v.animal] || ANIMALS.horse, P = A0[1], n = W * H, D = T.data, tw = T.width, q = tw / 64;
  var L = use && use.at.length === n ? use : { at: new Int32Array(n), k: new Float32Array(n), z: new Float32Array(n) }, at = L.at, kk = L.k, zb = L.z; at.fill(-1); zb.fill(1e9); L.w = v.width; L.h = v.height; L.ss = N;
  var cy = Math.cos(v.yaw * DEG), sy = Math.sin(v.yaw * DEG), cp = Math.cos(v.pitch * DEG), sp = Math.sin(v.pitch * DEG), hc = Math.cos(v.heading * DEG), hs = Math.sin(v.heading * DEG), m = v.mid;
  function cam(p) { var x = p[0] - m[0], y = p[1] - m[1], z = p[2] - m[2], X = cy * x + sy * z, Z = -sy * x + cy * z; return [X * S + W / 2 + v.x * N, (cp * y - sp * Z) * S + H / 2 + v.y * N, sp * y + cp * Z]; }
  function light(n) { var x = hc * n[0] + hs * n[2], z = -hs * n[0] + hc * n[2], a = 0; LAMPS.forEach(function (l) { a += Math.max(0, x * l[0] + n[1] * l[1] + z * l[2]); }); return Math.min(1, 0.4 + 0.6 * a); }
  (v.saddle ? A0[0].concat(A0[2]) : A0[0]).forEach(function (box) { var j = P[box.at];
    facesOf(box).forEach(function (F) {
      function pt(s, t) { return cam(place([F.p[0] + F.u[0] * s + F.v[0] * t, F.p[1] + F.u[1] * s + F.v[1] * t, F.p[2] + F.u[2] * s + F.v[2] * t], j)); }
      var A = pt(0, 0), B = pt(1, 0), C = pt(0, 1), ux = B[0] - A[0], uy = B[1] - A[1], uz = B[2] - A[2], vx = C[0] - A[0], vy = C[1] - A[1], vz = C[2] - A[2], det = ux * vy - uy * vx; if (Math.abs(det) < 1e-3) return;
      var x0 = Math.max(0, Math.floor(Math.min(A[0], B[0], C[0], B[0] + vx))), x1 = Math.min(W - 1, Math.ceil(Math.max(A[0], B[0], C[0], B[0] + vx))), y0 = Math.max(0, Math.floor(Math.min(A[1], B[1], C[1], B[1] + vy))), y1 = Math.min(H - 1, Math.ceil(Math.max(A[1], B[1], C[1], B[1] + vy)));
      var k = light(j[4] ? turned(F.n, [0, 0, 0, 0, j[4]]) : HS.turn(F.n, j[3])), da = vy / det, db = -uy / det, dz = da * uz + db * vz, r0 = F.r[0] * q, r1 = F.r[1] * q, r2 = F.r[2] * q, r3 = F.r[3] * q;
      for (var y = y0; y <= y1; y++) {
        var py = y + 0.5 - A[1], px = x0 + 0.5 - A[0], a = (px * vy - py * vx) / det, b = (py * ux - px * uy) / det, lo = 0, hi = x1 - x0, t;
        if (da > 0) { lo = Math.max(lo, -a / da); hi = Math.min(hi, (1 - a) / da); } else if (da < 0) { lo = Math.max(lo, (1 - a) / da); hi = Math.min(hi, -a / da); } else if (a < 0 || a >= 1) continue;
        if (db > 0) { lo = Math.max(lo, -b / db); hi = Math.min(hi, (1 - b) / db); } else if (db < 0) { lo = Math.max(lo, (1 - b) / db); hi = Math.min(hi, -b / db); } else if (b < 0 || b >= 1) continue;
        lo = Math.ceil(lo); hi = Math.floor(hi); if (lo > hi) continue; a += lo * da; b += lo * db; var z = A[2] + a * uz + b * vz, i = y * W + x0 + lo;
        for (var e = i + hi - lo; i <= e; i++, a += da, b += db, z += dz) { if (z - zb[i] > -1e-3) continue; var tx = a * r2 | 0, ty = b * r3 | 0; if (tx >= r2) tx = r2 - 1; if (ty >= r3) ty = r3 - 1; t = (r1 + ty) * tw + r0 + tx; if (D[t * 4 + 3] < 26) continue; zb[i] = z; at[i] = t; kk[i] = k; }
      }
    });
  });
  L.feet = cam([0, 24, v.animal === 'foal' ? 0 : -1]); L.feet = [L.feet[0] / N, L.feet[1] / N]; return L;
}
/* out: RGBA of L.w x L.h */
function draw(L, D, out) {
  var N = L.ss, W = L.w * N, n = L.w * L.h, at = L.at, kk = L.k, full = N * N;
  for (var p = 0; p < n; p++) { var X = p % L.w, Y = (p - X) / L.w, r = 0, g = 0, b = 0, c = 0, o = p * 4;
    for (var j = 0; j < N; j++) for (var i = 0; i < N; i++) { var s = (Y * N + j) * W + X * N + i, t = at[s] * 4, k = kk[s]; if (t < 0) continue; r += D[t] * k; g += D[t + 1] * k; b += D[t + 2] * k; c++; }
    if (c) { out[o] = r / c; out[o + 1] = g / c; out[o + 2] = b / c; out[o + 3] = 255 * c / full; } else out[o + 3] = 0; }
  return out;
}
return { look: look, draw: draw, animals: Object.keys(ANIMALS) };
});
