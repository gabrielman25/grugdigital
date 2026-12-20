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
function boxAt(tex, x, y, z, yaw, s, rx, rz, lidUp, lidRot) {   // a box with its lid (tex: its picture)
  s = s || 1;
  put(G.body, tex, x, y, z, yaw, s, rx, rz);
  const ly = y + BOX.h * s * Math.cos(rx || 0) * Math.cos(rz || 0) + (lidUp || 0);
  put(G.lid, tex, x - Math.sin(rz || 0) * BOX.h * s, ly, z + Math.sin(rx || 0) * BOX.h * s, yaw + (lidRot || 0), s, rx, rz);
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


