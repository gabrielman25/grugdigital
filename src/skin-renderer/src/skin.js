/* SKIN: a Minecraft skin made ready: 64x64, the old 64x32, and bigger ones (128x128), classic or slim arms, and the character's shape from it:
   the six boxes, one square for every pixel, and the outer layer as little blocks that stand out of them.
   Sizes are in skin pixels (the character is 32 tall), y up, feet at 0, it looks along +z, and -x is its own right side. */
SR.skin = (() => {
'use strict';
const PARTS = ['head', 'body', 'rarm', 'larm', 'rleg', 'lleg'];
// how far the outer layer stands out (each a little different, so that two never lie in the same plane), and how much narrower a limb is for the same reason
const OUT = [.5, .36, .32, .33, .28, .29], THIN = [0, 0, .02, .021, .03, .031];
function boxes(slim) { const a = slim ? 3 : 4; return [
  { n: 'head', uv: [0, 0], ov: [32, 0], s: [8, 8, 8], p: [-4, 24, -4], j: [0, 24, 0] },
  { n: 'body', uv: [16, 16], ov: [16, 32], s: [8, 12, 4], p: [-4, 12, -2], j: [0, 12, 0] },
  { n: 'rarm', uv: [40, 16], ov: [40, 32], s: [a, 12, 4], p: [-4 - a, 12, -2], j: [slim ? -5 : -5.5, 22, 0] },
  { n: 'larm', uv: [32, 48], ov: [48, 48], s: [a, 12, 4], p: [4, 12, -2], j: [slim ? 5 : 5.5, 22, 0] },
  { n: 'rleg', uv: [0, 16], ov: [0, 32], s: [4, 12, 4], p: [-4, 0, -2], j: [-2, 12, 0] },
  { n: 'lleg', uv: [16, 48], ov: [0, 48], s: [4, 12, 4], p: [0, 0, -2], j: [2, 12, 0] }]; }
// where each side of a box is in the picture: 0 -x, 1 +x, 2 down, 3 up, 4 back, 5 front
function sides(uv, s) { const [u, v] = uv, [w, h, d] = s; return [[u, v + d], [u + d + w, v + d], [u + d + w, v], [u + d, v], [u + 2 * d + w, v + d], [u + d, v + d]]; }
// the pixel of a side at a cell of the box (cells in skin pixels x S)
function pix(f, x, y, z, nx, ny, nz) { return f === 0 ? [z, ny - 1 - y] : f === 1 ? [nz - 1 - z, ny - 1 - y] : f === 2 ? [x, z] : f === 3 ? [x, z] : f === 4 ? [nx - 1 - x, ny - 1 - y] : [x, ny - 1 - y]; }
/* any picture a skin can be → { S, W, rgba (square, 64 x S), slim }; throws 'size' when it can't be a skin */
function read(w, h, px) {
  if (!(w >= 64 && w % 64 === 0 && (h === w || h * 2 === w))) throw new Error('size');
  let S = w / 64, src = px; const keep = S > 2 ? 2 : S; if (S > 2) { const k = S / keep, W = 64 * keep, H = h / k, o = new Uint8ClampedArray(W * H * 4); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const a = (y * k * w + x * k) * 4; for (let c = 0; c < 4; c++) o[(y * W + x) * 4 + c] = px[a + c]; } src = o; w = W; h = H; S = keep; }
  const W = w, d = new Uint8ClampedArray(W * W * 4); d.set(src.subarray(0, w * h * 4)); const A = (x, y) => d[(y * W + x) * 4 + 3], all = (x, y, ww, hh, f) => { for (let j = y * S; j < (y + hh) * S; j++) for (let i = x * S; i < (x + ww) * S; i++) if (!f(i, j)) return false; return true; };
  const old = h * 2 === w;
  if (old) {   // the old skins have one arm and one leg: the left ones are those, mirrored
    const copy = (fu, fv, tu, tv, s) => { const a = sides([fu, fv], s), b = sides([tu, tv], s), [bw, bh, bd] = s; for (let f = 0; f < 6; f++) { const g = f === 0 ? 1 : f === 1 ? 0 : f, fw = (f < 2 ? bd : bw) * S, fh = (f === 2 || f === 3 ? bd : bh) * S; for (let y = 0; y < fh; y++) for (let x = 0; x < fw; x++) { const i = ((a[g][1] * S + y) * W + a[g][0] * S + fw - 1 - x) * 4, o = ((b[f][1] * S + y) * W + b[f][0] * S + x) * 4; for (let c = 0; c < 4; c++) d[o + c] = d[i + c]; } } };
    copy(0, 16, 16, 48, [4, 12, 4]); copy(40, 16, 32, 48, [4, 12, 4]);
    if (all(32, 0, 32, 16, (x, y) => A(x, y) > 127)) for (let y = 0; y < 16 * S; y++) for (let x = 32 * S; x < 64 * S; x++) d[(y * W + x) * 4 + 3] = 0;   // a hat that fills its whole sheet is an unused one
  }
  // thin arms: the fourth column of an arm's picture is empty (or one plain black or white)
  const col = [[50, 16, 2, 4], [54, 20, 2, 12]], plain = c => col.every(r => all(...r, (x, y) => { const i = (y * W + x) * 4; return d[i + 3] > 250 && d[i] === c && d[i + 1] === c && d[i + 2] === c; }));
  const slim = !old && (col.every(r => all(...r, (x, y) => A(x, y) === 0)) || plain(0) || plain(255));
  return { S, W, rgba: d, slim, old };
}
const lum = (d, i) => (d[i] * .3 + d[i + 1] * .59 + d[i + 2] * .11) / 255;
const AX = [[2, 1], [2, 1], [0, 2], [0, 2], [0, 1], [0, 1]];   // a side's own two directions (across, up), as axes
/* the shape: one square per pixel. A corner is 28 bytes: place (3 floats), colour (4), how much higher it is than the pixels left, right, below and above (4: 128 is level),
   side + part * 8, soft edges (bits left right below above), corner, layer (4), its width and height in thirty-seconds of a pixel (2) */
function shape(sk, slim) {
  const { S, W, rgba: d } = sk, B = boxes(slim); let cap = 9000 * S * S, n = 0, buf = new ArrayBuffer(cap * 112), F = new Float32Array(buf), U = new Uint8Array(buf); const late = [], ranges = [];
  const quad = (f, part, p, a0, a1, b0, b1, rgba, diff, edge, layer) => {   // p: the plane; a across, b up
    if (n === cap) { cap *= 2; const b = new ArrayBuffer(cap * 112); new Uint8Array(b).set(U); buf = b; F = new Float32Array(b); U = new Uint8Array(b); }
    const ax = f >> 1, [ua, va] = AX[f]; for (let k = 0; k < 4; k++) { const o = (n * 4 + k) * 28, q = o >> 2, r = k === 1 || k === 2, t = k >= 2; F[q + ax] = p; F[q + ua] = r ? a1 : a0; F[q + va] = t ? b1 : b0;
      U[o + 12] = rgba[0]; U[o + 13] = rgba[1]; U[o + 14] = rgba[2]; U[o + 15] = rgba[3]; for (let c = 0; c < 4; c++) U[o + 16 + c] = Math.max(0, Math.min(255, 128 + diff[c] * 127)); U[o + 20] = f | part << 3; U[o + 21] = edge; U[o + 22] = (r ? 1 : 0) | (t ? 2 : 0); U[o + 23] = layer; U[o + 24] = Math.min(255, (a1 - a0) * 32); U[o + 25] = Math.min(255, (b1 - b0) * 32); } n++; };
  const todo = [];
  B.forEach((b, part) => {
    const [nx, ny, nz] = b.s.map(v => v * S), a = sides(b.uv, b.s), ov = sides(b.ov, b.s), T = OUT[part], th = THIN[part], m = [nx + 2, ny + 2, nz + 2], cell = new Int32Array(m[0] * m[1] * m[2]).fill(-1), id = (x, y, z) => (z * m[1] + y) * m[0] + x, nn = [nx, ny, nz];
    const at = (t, f, x, y, z) => { const [i, j] = pix(f, x, y, z, nx, ny, nz); return ((t[f][1] * S + j) * W + t[f][0] * S + i) * 4; };
    const line = k => { const l = []; for (let i = 0; i <= nn[k]; i++) l.push(b.p[k] + i / S); if (k !== 1) { l[0] += th; l[nn[k]] -= th; } return [b.p[k] - T, ...l, b.p[k] + b.s[k] + T]; }, L = [line(0), line(1), line(2)];
    const cl = (v, k) => v < 0 ? 0 : v > k ? k : v;
    for (let z = 0; z < m[2]; z++) for (let y = 0; y < m[1]; y++) for (let x = 0; x < m[0]; x++) { const c = [x - 1, y - 1, z - 1]; let hit = -1, ok = true, any = false; for (const [f, on] of [[5, c[2] === nz], [1, c[0] === nx], [0, c[0] < 0], [3, c[1] === ny], [4, c[2] < 0], [2, c[1] < 0]]) if (on) { any = true; const p = at(ov, f, cl(c[0], nx - 1), cl(c[1], ny - 1), cl(c[2], nz - 1)); if (d[p + 3] < 13) ok = false; else if (hit < 0) hit = p; } if (any && ok) cell[id(x, y, z)] = hit; }
    const inside = (x, y, z) => x > 0 && y > 0 && z > 0 && x <= nx && y <= ny && z <= nz, get = (x, y, z) => x < 0 || y < 0 || z < 0 || x >= m[0] || y >= m[1] || z >= m[2] ? -1 : cell[id(x, y, z)];
    const color = (x, y, z, f) => { const p = [x, y, z], k = f >> 1, e = f & 1 ? nn[k] + 1 : 0; if (p[k] === e) return at(ov, f, cl(x - 1, nx - 1), cl(y - 1, ny - 1), cl(z - 1, nz - 1)); return get(x, y, z); };
    const D6 = [[-1, 0, 0], [1, 0, 0], [0, -1, 0], [0, 1, 0], [0, 0, -1], [0, 0, 1]];
    // the body itself (always solid, as in the game)
    for (let f = 0; f < 6; f++) { const k = f >> 1, [ua, va] = AX[f], plane = L[k][f & 1 ? nn[k] + 1 : 1]; for (let j = 0; j < nn[va]; j++) for (let i = 0; i < nn[ua]; i++) { const c = [0, 0, 0]; c[k] = f & 1 ? nn[k] - 1 : 0; c[ua] = i; c[va] = j; const up = [c[0] + 1, c[1] + 1, c[2] + 1]; up[k] += f & 1 ? 1 : -1; const over = get(...up); if (over >= 0 && d[over + 3] > 250) { /* covered: kept only where the layer is switched off */ }
      const p = at(a, f, c[0], c[1], c[2]), me = lum(d, p), df = [[-1, 0], [1, 0], [0, -1], [0, 1]].map(([di, dj]) => { const I = i + di, J = j + dj; if (I < 0 || J < 0 || I >= nn[ua] || J >= nn[va]) return 0; const q = c.slice(); q[ua] = I; q[va] = J; return me - lum(d, at(a, f, q[0], q[1], q[2])); }), edge = (i === 0 ? 1 : 0) | (i === nn[ua] - 1 ? 2 : 0) | (j === 0 ? 4 : 0) | (j === nn[va] - 1 ? 8 : 0);
      quad(f, part, plane, L[ua][i + 1], L[ua][i + 2], L[va][j + 1], L[va][j + 2], [d[p], d[p + 1], d[p + 2], 255], df, edge, 0); } }
    // the outer layer
    for (let z = 0; z < m[2]; z++) for (let y = 0; y < m[1]; y++) for (let x = 0; x < m[0]; x++) { if (get(x, y, z) < 0) continue; for (let f = 0; f < 6; f++) { const e = D6[f], nb = [x + e[0], y + e[1], z + e[2]]; if (inside(...nb)) continue; const p = color(x, y, z, f), o = get(...nb); if (o >= 0 && (d[o + 3] > 250 || d[p + 3] < 250)) continue;
      const k = f >> 1, [ua, va] = AX[f], c = [x, y, z], me = lum(d, p); let edge = 0; const df = [[-1, 0], [1, 0], [0, -1], [0, 1]].map(([di, dj], q) => { const t = c.slice(); t[ua] += di; t[va] += dj; if (get(...t) < 0) { edge |= 1 << q; return 0; } const s = t.slice(); s[k] += f & 1 ? 1 : -1; if (get(...s) >= 0) return -.3; return me - lum(d, color(t[0], t[1], t[2], f)); });
      const args = [f, part, L[k][c[k] + (f & 1)], L[ua][c[ua]], L[ua][c[ua] + 1], L[va][c[va]], L[va][c[va] + 1], [d[p], d[p + 1], d[p + 2], d[p + 3]], df, edge, 1]; if (d[p + 3] > 250) todo.push(args); else late.push(args); } }
  });
  const base = n; for (const a of todo) quad(...a); const solid = n; for (const a of late) quad(...a);
  return { data: new Uint8Array(buf, 0, n * 112), quads: n, base, solid, boxes: B }; }
return { PARTS, OUT, THIN, boxes, sides, pix, read, shape };
})();
