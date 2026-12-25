// A finished bed as flat faces in space, for the big view and for small pictures. One list for everything that is drawn: { c: four corners, n: which way it looks, uv: four places in the picture from 0 to 1 }
import { F, turned } from '../gen/model.js'; import { shape } from '../gen/flat.js';
const face = (a, b, f, rot, dz, at) => { const K = F[f], c = [[0, 0], [1, 0], [1, 1], [0, 1]].map(([s, t]) => { const q = [0, 0, 0]; q[K.n] = (K.s > 0 ? b : a)[K.n]; for (const [w, [x, dir]] of [[s, K.u], [t, K.v]]) q[x] = dir > 0 ? a[x] + (b[x] - a[x]) * w : b[x] - (b[x] - a[x]) * w; const p = turned(q, rot); p[2] += dz; return p; }), n = [0, 0, 0]; n[K.n] = K.s; return { c, n: rot ? turned(n, { ...rot, origin: [0, 0, 0] }) : n, uv: [at(0, 0), at(1, 0), at(1, 1), at(0, 1)] }; };
/* r: what make() in gen/pack.js gives */
export const solid = r => [[r.head, 0], [r.foot, 16]].flatMap(([L, z]) => L.flatMap(e => Object.entries(e.faces).filter(([, g]) => !g.cullface).map(([f, g]) => { const [u0, v0, u1, v1] = g.uv.map(v => v / 16); return face(e.from, e.to, f, e.rotation, z, (s, t) => [u0 + (u1 - u0) * s, v0 + (v1 - v0) * t]); })));
/* the game's own shape with the painted picture on it, for versions before 1.21.4 */
export const painted = () => shape().filter(q => !(q.f === 'down' && q.a[1] === 0)).map(({ a, b, f, at }) => { const K = F[f], w = b[K.u[0]] - a[K.u[0]], h = b[K.v[0]] - a[K.v[0]]; return face(a, b, f, null, 0, (s, t) => at(s * w, t * h).map(v => v / 64)); });
/* somebody asleep in it, where the game puts them. over: the raised second layer of a skin */
export function sleeper(slim, over) {
  const w = slim ? 3 : 4, L = [[-4, 24, -4, 8, 8, 8, 0, 0, 32, 0, .5], [-4, 12, -2, 8, 12, 4, 16, 16, 16, 32, .25], [-4 - w, 12, -2, w, 12, 4, 40, 16, 40, 32, .25], [4, 12, -2, w, 12, 4, 32, 48, 48, 48, .25], [-4, 0, -2, 4, 12, 4, 0, 16, 0, 32, .25], [0, 0, -2, 4, 12, 4, 16, 48, 0, 48, .25]], S = .9375, to = ([x, y, z]) => [8 + x * S, 11 + z * S, 32.3 - y * S], Q = [];
  for (const [x, y, z, W, H, D, u1, v1, u2, v2, e] of L) { const g = over ? e : 0, [u, v] = over ? [u2, v2] : [u1, v1], [a, b, c, A, B, C] = [x - g, y - g, z - g, x + W + g, y + H + g, z + D + g], put = (P, n, s, t, p, q) => Q.push({ c: P.map(to), n: [n[0], n[2], -n[1]], uv: [[s, t], [s + p, t], [s + p, t + q], [s, t + q]].map(k => k.map(m => m / 64)) });
    put([[a, B, C], [A, B, C], [A, b, C], [a, b, C]], [0, 0, 1], u + D, v + D, W, H); put([[a, B, c], [a, B, C], [a, b, C], [a, b, c]], [-1, 0, 0], u, v + D, D, H); put([[A, B, C], [A, B, c], [A, b, c], [A, b, C]], [1, 0, 0], u + D + W, v + D, D, H); put([[A, B, c], [a, B, c], [a, b, c], [A, b, c]], [0, 0, -1], u + 2 * D + W, v + D, W, H); put([[a, B, c], [A, B, c], [A, B, C], [a, B, C]], [0, 1, 0], u + D, v, W, D); put([[a, b, C], [A, b, C], [A, b, c], [a, b, c]], [0, -1, 0], u + D + W, v, W, D); }
  return Q;
}
/* how bright the game draws a side: top 1, bottom half, north and south .8, east and west .6, and what lies between */
export const light = ([x, y, z]) => { const k = x * x * .6 + z * z * .8 + y * y * (y > 0 ? 1 : .5); return k / (x * x + y * y + z * z || 1); };
export const bounds = Q => { const lo = [9e9, 9e9, 9e9], hi = [-9e9, -9e9, -9e9]; for (const q of Q) for (const p of q.c) for (let i = 0; i < 3; i++) { lo[i] = Math.min(lo[i], p[i]); hi[i] = Math.max(hi[i], p[i]); } return { lo, hi }; };
/* the same faces as numbers for the graphics card: place, side, spot in the picture, 8 for each corner */
export function mesh(Q) { const o = new Float32Array(Q.length * 32); let i = 0; for (const q of Q) for (let k = 0; k < 4; k++) { o.set(q.c[k], i); o.set(q.n, i + 3); o.set(q.uv[k], i + 6); i += 8; } return o; }
