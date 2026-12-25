export const V = {
  add: (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]],
  mul: (a, s) => [a[0] * s, a[1] * s, a[2] * s], mad: (a, b, s) => [a[0] + b[0] * s, a[1] + b[1] * s, a[2] + b[2] * s],
  dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
  cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
  len: a => Math.hypot(a[0], a[1], a[2]), dist: (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]),
  norm: a => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; },
  lerp: (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t],
};
// 3x4 affine matrices as 12 numbers, column major: [xAxis, yAxis, zAxis, origin]
export const M = {
  id: () => [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0],
  mul: (a, b) => { const r = new Array(12); for (let c = 0; c < 4; c++) for (let k = 0; k < 3; k++) r[c * 3 + k] = a[k] * b[c * 3] + a[3 + k] * b[c * 3 + 1] + a[6 + k] * b[c * 3 + 2] + (c === 3 ? a[9 + k] : 0); return r; },
  chain: (...m) => m.reduce(M.mul),
  move: (x, y, z) => [1, 0, 0, 0, 1, 0, 0, 0, 1, x, y, z],
  scale: (x, y = x, z = x) => [x, 0, 0, 0, y, 0, 0, 0, z, 0, 0, 0],
  rx: a => { const c = Math.cos(a), s = Math.sin(a); return [1, 0, 0, 0, c, s, 0, -s, c, 0, 0, 0]; },
  ry: a => { const c = Math.cos(a), s = Math.sin(a); return [c, 0, -s, 0, 1, 0, s, 0, c, 0, 0, 0]; },
  rz: a => { const c = Math.cos(a), s = Math.sin(a); return [c, s, 0, -s, c, 0, 0, 0, 1, 0, 0, 0]; },
  axis: (ax, a) => { const [x, y, z] = V.norm(ax), c = Math.cos(a), s = Math.sin(a), t = 1 - c; return [t * x * x + c, t * x * y + s * z, t * x * z - s * y, t * x * y - s * z, t * y * y + c, t * y * z + s * x, t * x * z + s * y, t * y * z - s * x, t * z * z + c, 0, 0, 0]; },
  // frame with +Z along n and +Y as close to up as possible: put flat things on surfaces with this
  face: (o, n, up = [0, 1, 0]) => { const z = V.norm(n); let x = V.cross(up, z); if (V.len(x) < 1e-6) x = V.cross([0, 0, -1], z); x = V.norm(x); const y = V.cross(z, x); return [...x, ...y, ...z, ...o]; },
  frame: (x, y, z, o) => [...x, ...y, ...z, ...o],
  pt: (m, p) => [m[0] * p[0] + m[3] * p[1] + m[6] * p[2] + m[9], m[1] * p[0] + m[4] * p[1] + m[7] * p[2] + m[10], m[2] * p[0] + m[5] * p[1] + m[8] * p[2] + m[11]],
  dir: (m, p) => [m[0] * p[0] + m[3] * p[1] + m[6] * p[2], m[1] * p[0] + m[4] * p[1] + m[7] * p[2], m[2] * p[0] + m[5] * p[1] + m[8] * p[2]],
  det: m => m[0] * (m[4] * m[8] - m[7] * m[5]) - m[3] * (m[1] * m[8] - m[7] * m[2]) + m[6] * (m[1] * m[5] - m[4] * m[2]),
  inv: m => { // general affine inverse
    const d = 1 / M.det(m), a = m, r = [(a[4] * a[8] - a[7] * a[5]) * d, (a[7] * a[2] - a[1] * a[8]) * d, (a[1] * a[5] - a[4] * a[2]) * d, (a[6] * a[5] - a[3] * a[8]) * d, (a[0] * a[8] - a[6] * a[2]) * d, (a[3] * a[2] - a[0] * a[5]) * d, (a[3] * a[7] - a[6] * a[4]) * d, (a[6] * a[1] - a[0] * a[7]) * d, (a[0] * a[4] - a[3] * a[1]) * d];
    return [...r, -(r[0] * a[9] + r[3] * a[10] + r[6] * a[11]), -(r[1] * a[9] + r[4] * a[10] + r[7] * a[11]), -(r[2] * a[9] + r[5] * a[10] + r[8] * a[11])]; },
};
export const rad = d => d * Math.PI / 180;
export const mm = v => v / 1000;
const s2l = c => c <= .04045 ? c / 12.92 : Math.pow((c + .055) / 1.055, 2.4);
export const srgb = hex => { const t = typeof hex === 'string' ? hex.replace('#', '') : 0, n = t ? parseInt(t.length === 3 ? [...t].map(c => c + c).join('') : t, 16) : hex; return [s2l((n >> 16 & 255) / 255), s2l((n >> 8 & 255) / 255), s2l((n & 255) / 255)]; };
export const toLinear = s2l;
export const toSrgb = c => c <= 0 ? 0 : c >= 1 ? 1 : c <= .0031308 ? c * 12.92 : 1.055 * Math.pow(c, 1 / 2.4) - .055;
// shift a linear colour: hue in degrees, saturation and value as multipliers
export function tint(c, dh = 0, ds = 1, dv = 1) {
  const l = .2126 * c[0] + .7152 * c[1] + .0722 * c[2], a = dh * Math.PI / 180, co = Math.cos(a), si = Math.sin(a), k = 1 / Math.sqrt(3);
  const v = [c[0] - l, c[1] - l, c[2] - l], x = V.cross([k, k, k], v), d = (v[0] + v[1] + v[2]) * k * (1 - co) * k;
  return [0, 1, 2].map(i => Math.max(0, (l + (v[i] * co + x[i] * si + d) * ds) * dv));
}
