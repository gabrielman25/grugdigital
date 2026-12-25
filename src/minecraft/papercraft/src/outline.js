// The line to cut round a picture made of pixels: simple, a little outside, with narrow gaps filled in. No single pixels to follow with scissors.
// how far every cell is from the nearest one that is on, squared, in cells
function far(on, w, h) {
  const BIG = 1e12, d = Float64Array.from(on, v => v ? 0 : BIG), line = (n, get, put) => { const f = new Float64Array(n), v = new Int32Array(n), z = new Float64Array(n + 1); for (let i = 0; i < n; i++) f[i] = get(i); let k = 0; z[0] = -BIG; z[1] = BIG; for (let q = 1; q < n; q++) { let s; do { const r = v[k]; s = (f[q] + q * q - f[r] - r * r) / (2 * q - 2 * r); } while (s <= z[k] && --k >= 0); k++; v[k] = q; z[k] = s; z[k + 1] = BIG; } k = 0; for (let q = 0; q < n; q++) { while (z[k + 1] < q) k++; put(q, (q - v[k]) ** 2 + f[v[k]]); } };
  for (let x = 0; x < w; x++) line(h, i => d[i * w + x], (i, v) => { d[i * w + x] = v; }); for (let y = 0; y < h; y++) line(w, i => d[y * w + i], (i, v) => { d[y * w + i] = v; }); return d;
}
// the parts that hang together, biggest first
function parts(on, w, h) { const seen = new Uint8Array(w * h), out = []; for (let s = 0; s < w * h; s++) if (on[s] && !seen[s]) { const L = [s]; seen[s] = 1; for (let i = 0; i < L.length; i++) { const x = L[i] % w, y = L[i] / w | 0; for (const [a, b] of [[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]]) if (a >= 0 && b >= 0 && a < w && b < h && on[b * w + a] && !seen[b * w + a]) { seen[b * w + a] = 1; L.push(b * w + a); } } out.push(L); } return out.sort((a, b) => b.length - a.length); }
const off = (p, a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l < 1e-9) return Math.hypot(p[0] - a[0], p[1] - a[1]); const t = Math.max(0, Math.min(1, ((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])) / l / l)); return Math.hypot(p[0] - a[0] - t * (b[0] - a[0]), p[1] - a[1] - t * (b[1] - a[1])); };
function fewer(P, e) { if (P.length < 3) return P; let m = 0, k = 0; for (let i = 1; i < P.length - 1; i++) { const d = off(P[i], P[0], P[P.length - 1]); if (d > m) { m = d; k = i; } } return m <= e ? [P[0], P[P.length - 1]] : [...fewer(P.slice(0, k + 1), e).slice(0, -1), ...fewer(P.slice(k), e)]; }
export const within = (P, [x, y]) => { let r = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [a, b] = P[i], [c, d] = P[j]; if (b > y !== d > y && x < (c - a) * (y - b) / (d - b) + a) r = !r; } return r; };

/* on(x, y): is there something at this place, in mm. box: [x0, y0, x1, y1] around all of it. margin: how far outside the line runs. gap: gaps this wide are closed.
   also(x, y): paper that has to stay, with no margin. Gives the corners of one closed line, clockwise */
export function outline(on, [x0, y0, x1, y1], { margin, gap, loose = .8, also = () => false, g = .5 }) {
  for (let close = gap / 2; ; close += 1.5) {
    const pad = margin + close + 3 * g, X = x0 - pad, Y = y0 - pad, w = Math.ceil((x1 - x0 + 2 * pad) / g), h = Math.ceil((y1 - y0 + 2 * pad) / g), at = i => [X + (i % w + .5) * g, Y + ((i / w | 0) + .5) * g], M = new Uint8Array(w * h).map((_, i) => on(...at(i)) ? 1 : 0);
    const r = (margin + close) / g, big = far(M, w, h).map(v => v <= r * r ? 1 : 0), back = far(big.map(v => v ? 0 : 1), w, h), S = new Uint8Array(w * h).map((_, i) => back[i] > (close / g) ** 2 || also(...at(i)) ? 1 : 0), P = parts(S, w, h);
    if (P.length > 1 && P[1].length * g * g > 1 && close < 12) continue;
    const one = new Uint8Array(w * h); for (const i of P[0]) one[i] = 1; const out = parts(one.map(v => v ? 0 : 1), w, h).find(L => L.includes(0)), S1 = new Uint8Array(w * h).fill(1); for (const i of out) S1[i] = 0;   // no holes
    // walk round it with the paper on the right
    const is = (x, y) => x >= 0 && y >= 0 && x < w && y < h && S1[y * w + x], s = S1.indexOf(1), sx = s % w, sy = s / w | 0, L = []; let x = sx, y = sy, d = 0; do { L.push([X + x * g, Y + y * g]); [x, y] = [[x + 1, y], [x, y + 1], [x - 1, y], [x, y - 1]][d]; const [a, b] = [[[x, y - 1], [x, y]], [[x, y], [x - 1, y]], [[x - 1, y], [x - 1, y - 1]], [[x - 1, y - 1], [x, y - 1]]][d]; if (is(...a)) d = (d + 3) % 4; else if (!is(...b)) d = (d + 1) % 4; } while (x !== sx || y !== sy || d !== 0);
    // the middles of the little steps, so that a slanted side becomes one line
    const Q = L.map((p, i) => { const q = L[(i + 1) % L.length]; return [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; }); let a = 0; Q.forEach((p, i) => { if (p[0] + p[1] < Q[a][0] + Q[a][1]) a = i; }); const R = [...Q.slice(a), ...Q.slice(0, a)]; let b = 0; R.forEach((p, i) => { if (Math.hypot(p[0] - R[0][0], p[1] - R[0][1]) > Math.hypot(R[b][0] - R[0][0], R[b][1] - R[0][1])) b = i; });
    return [...fewer(R.slice(0, b + 1), loose).slice(0, -1), ...fewer([...R.slice(b), R[0]], loose).slice(0, -1)];
  }
}
// a shape cut into triangles
export function triangles(P) {
  const area = P.reduce((s, p, i) => { const q = P[(i + 1) % P.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0), L = area > 0 ? P.slice() : P.slice().reverse(), out = [], turn = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
  for (let guard = 0; L.length > 3 && guard < 9999; guard++) { let hit = false; for (let i = 0; i < L.length; i++) { const a = L[(i + L.length - 1) % L.length], b = L[i], c = L[(i + 1) % L.length]; if (turn(a, b, c) <= 1e-9) { if (Math.abs(turn(a, b, c)) <= 1e-9) { L.splice(i, 1); hit = true; break; } continue; } if (L.some(p => p !== a && p !== b && p !== c && turn(a, b, p) >= 0 && turn(b, c, p) >= 0 && turn(c, a, p) >= 0)) continue; out.push([a, b, c]); L.splice(i, 1); hit = true; break; } if (!hit) break; }
  out.push(L.slice(0, 3)); return out;
}
