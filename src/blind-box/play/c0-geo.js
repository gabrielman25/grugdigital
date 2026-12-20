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
