// The six pictures of a Roblox sky, in Studio's own directions. f: where the face lies, up: what its top edge points to; right = f x up.
// Ft -Z, Lf +X, Bk +Z, Rt -X. Up has +X at its top edge, Dn has -X at its top edge (see README for the sources).
export const FACES = { Ft: { f: [0, 0, -1], up: [0, 1, 0] }, Lf: { f: [1, 0, 0], up: [0, 1, 0] }, Bk: { f: [0, 0, 1], up: [0, 1, 0] }, Rt: { f: [-1, 0, 0], up: [0, 1, 0] }, Up: { f: [0, 1, 0], up: [1, 0, 0] }, Dn: { f: [0, -1, 0], up: [-1, 0, 0] } };
export const NAMES = ['Bk', 'Dn', 'Ft', 'Lf', 'Rt', 'Up'], KEYS = ['Ft', 'Lf', 'Bk', 'Rt', 'Up', 'Dn'];
// the same for a graphics card's own cube picture (+X -X +Y -Y +Z -Z), so it can be read with a plain world direction
export const GL_FACES = [{ f: [1, 0, 0], up: [0, -1, 0] }, { f: [-1, 0, 0], up: [0, -1, 0] }, { f: [0, 1, 0], up: [0, 0, 1] }, { f: [0, -1, 0], up: [0, 0, -1] }, { f: [0, 0, 1], up: [0, -1, 0] }, { f: [0, 0, -1], up: [0, -1, 0] }];
export const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const rightOf = q => cross(q.f, q.up);
/* Pixel (0,0) is top left. The outermost pixels lie exactly on the cube's edges, so two neighbors hold the very same directions there.
   u, v: -1..1 to the right and up */
export const dirOf = (q, u, v) => { const r = rightOf(q); return [0, 1, 2].map(i => q.f[i] + r[i] * u + q.up[i] * v); };
export const at = (n, i) => i / (n - 1) * 2 - 1;
/* The 12 edges as pairs of pixel rows: [face, side, face, side, turned]. Worked out from the directions, not written by hand */
export const EDGES = (() => {
  const side = { top: t => [t, 1], bottom: t => [t, -1], left: t => [-1, t], right: t => [1, t] }, out = [], same = (a, b) => a.every((v, i) => Math.abs(v - b[i]) < 1e-9);
  for (let i = 0; i < 6; i++) for (let j = i + 1; j < 6; j++) for (const s in side) for (const z in side) { const A = [-1, 1].map(t => dirOf(FACES[KEYS[i]], ...side[s](t))), B = [-1, 1].map(t => dirOf(FACES[KEYS[j]], ...side[z](t))); if (same(A[0], B[0]) && same(A[1], B[1])) out.push([KEYS[i], s, KEYS[j], z, false]); else if (same(A[0], B[1]) && same(A[1], B[0])) out.push([KEYS[i], s, KEYS[j], z, true]); }
  return out;
})();
// index of the t-th pixel along a side of an n x n picture whose first row is the top one; t runs left to right or bottom to top
export const edgePixel = (n, side, t) => side === 'top' ? t : side === 'bottom' ? (n - 1) * n + t : side === 'left' ? (n - 1 - t) * n : (n - 1 - t) * n + n - 1;
/* Makes the shared pixels of neighbors exactly equal (they already differ by a shade at most). F: { Ft: RGBA bytes, ... } */
export function weld(F, n) {
  const G = new Map(), id = (f, i) => f * n * n + i, find = a => { while (G.has(a) && G.get(a) !== a) a = G.get(a); return a; };
  for (const [a, s, b, z, turned] of EDGES) for (let t = 0; t < n; t++) { const p = find(id(KEYS.indexOf(a), edgePixel(n, s, t))), q = find(id(KEYS.indexOf(b), edgePixel(n, z, turned ? n - 1 - t : t))); G.has(p) || G.set(p, p); if (p !== q) G.set(q, p); }
  const L = new Map(); for (const k of G.keys()) { const r = find(k); L.has(r) || L.set(r, new Set([r])); L.get(r).add(k); }
  for (const s of L.values()) for (let c = 0; c < 3; c++) { let v = 0; for (const k of s) v += F[KEYS[Math.floor(k / (n * n))]][k % (n * n) * 4 + c]; v = Math.round(v / s.size); for (const k of s) F[KEYS[Math.floor(k / (n * n))]][k % (n * n) * 4 + c] = v; }
  return F;
}
// largest and mean difference along each of the 12 edges, 0..255
export function seams(F, n) { return EDGES.map(([a, s, b, z, turned]) => { let max = 0, sum = 0; for (let t = 0; t < n; t++) { const i = edgePixel(n, s, t) * 4, j = edgePixel(n, z, turned ? n - 1 - t : t) * 4; for (let c = 0; c < 3; c++) { const d = Math.abs(F[a][i + c] - F[b][j + c]); sum += d; if (d > max) max = d; } } return { edge: `${a} ${s} / ${b} ${z}${turned ? ' (turned)' : ''}`, max, mean: sum / n / 3 }; }); }
