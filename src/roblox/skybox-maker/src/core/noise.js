// 3D noise on integer hashes. Works in metres on object-space positions, so textures never tile and never show UV seams.
const imul = Math.imul, floor = Math.floor;
export function hash3(x, y, z, s) {
  let h = imul(x, 374761393) ^ imul(y, 668265263) ^ imul(z, 1440662683) ^ imul(s, 1274126177);
  h = imul(h ^ h >>> 15, 2246822519); h = imul(h ^ h >>> 13, 3266489917); return (h ^ h >>> 16) >>> 0;
}
export const rand3 = (x, y, z, s) => hash3(x, y, z, s) / 4294967296;
// value noise, 0..1
export function vnoise(x, y, z, s) {
  const X = floor(x), Y = floor(y), Z = floor(z); x -= X; y -= Y; z -= Z;
  const u = x * x * (3 - 2 * x), v = y * y * (3 - 2 * y), w = z * z * (3 - 2 * z);
  const a = hash3(X, Y, Z, s), b = hash3(X + 1, Y, Z, s), c = hash3(X, Y + 1, Z, s), d = hash3(X + 1, Y + 1, Z, s);
  const e = hash3(X, Y, Z + 1, s), f = hash3(X + 1, Y, Z + 1, s), g = hash3(X, Y + 1, Z + 1, s), h = hash3(X + 1, Y + 1, Z + 1, s);
  const p = a + (b - a) * u, q = c + (d - c) * u, r = e + (f - e) * u, t = g + (h - g) * u;
  const m = p + (q - p) * v, n = r + (t - r) * v; return (m + (n - m) * w) / 4294967296;
}
function gr(h, x, y, z) { h &= 15; const u = h < 8 ? x : y, v = h < 4 ? y : h === 12 || h === 14 ? x : z; return ((h & 1) ? -u : u) + ((h & 2) ? -v : v); }
// gradient noise, about -1..1
export function gnoise(x, y, z, s) {
  const X = floor(x), Y = floor(y), Z = floor(z); x -= X; y -= Y; z -= Z;
  const u = x * x * x * (x * (x * 6 - 15) + 10), v = y * y * y * (y * (y * 6 - 15) + 10), w = z * z * z * (z * (z * 6 - 15) + 10);
  const a = gr(hash3(X, Y, Z, s), x, y, z), b = gr(hash3(X + 1, Y, Z, s), x - 1, y, z), c = gr(hash3(X, Y + 1, Z, s), x, y - 1, z), d = gr(hash3(X + 1, Y + 1, Z, s), x - 1, y - 1, z);
  const e = gr(hash3(X, Y, Z + 1, s), x, y, z - 1), f = gr(hash3(X + 1, Y, Z + 1, s), x - 1, y, z - 1), g = gr(hash3(X, Y + 1, Z + 1, s), x, y - 1, z - 1), h = gr(hash3(X + 1, Y + 1, Z + 1, s), x - 1, y - 1, z - 1);
  const p = a + (b - a) * u, q = c + (d - c) * u, r = e + (f - e) * u, t = g + (h - g) * u, m = p + (q - p) * v, n = r + (t - r) * v;
  return m + (n - m) * w;
}
// fractal gradient noise, about -1..1. f = cycles per metre
export function fbm(x, y, z, f, oct, s) { let a = 1, t = 0, n = 0; x *= f; y *= f; z *= f; for (let i = 0; i < oct; i++) { t += a * gnoise(x, y, z, s + i * 131); n += a; a *= .5; x = x * 2.03 + 11.3; y = y * 2.03 + 5.7; z = z * 2.03 + 3.1; } return t / n * 1.55; }
export function ridged(x, y, z, f, oct, s) { let a = 1, t = 0, n = 0; x *= f; y *= f; z *= f; for (let i = 0; i < oct; i++) { t += a * (1 - Math.abs(gnoise(x, y, z, s + i * 131)) * 2); n += a; a *= .5; x *= 2.07; y *= 2.07; z *= 2.07; } return t / n; }
// cellular noise. Returns F1 distance; W.id and W.f2 hold the cell id and second distance
export const W = { id: 0, f2: 0 };
export function worley(x, y, z, s) {
  const X = floor(x), Y = floor(y), Z = floor(z); let d1 = 9, d2 = 9, id = 0;
  for (let k = -1; k < 2; k++) for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) {
    const h = hash3(X + i, Y + j, Z + k, s), dx = X + i + (h & 1023) / 1023 - x, dy = Y + j + (h >>> 10 & 1023) / 1023 - y, dz = Z + k + (h >>> 20 & 1023) / 1023 - z, d = dx * dx + dy * dy + dz * dz;
    if (d < d1) { d2 = d1; d1 = d; id = h; } else if (d < d2) d2 = d;
  }
  W.id = id; W.f2 = Math.sqrt(d2); return Math.sqrt(d1);
}
export const clamp = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x;
export const mix = (a, b, t) => a + (b - a) * t;
export function smooth(a, b, x) { let t = (x - a) / (b - a); t = t < 0 ? 0 : t > 1 ? 1 : t; return t * t * (3 - 2 * t); }
