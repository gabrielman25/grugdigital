/* Fewer triangles for the older hats, and few() for the hair pieces (December 2026). hats-shapes.js makes a hat's parts finely, which is what her hair is fitted
   under and what the picture is laid out by. For drawing, a part keeps only the rows and columns its outline needs: every point
   that stays is where it was, with its own spot in the picture, so nothing about the look but the corners changes. */

// which of the lines 0..N to keep, so the surface moves no more than tol; pt(line, place 0..n) → point; at least `least` steps stay.
// pairs: line k and line N - k go together
export function few(N, n, pt, least, tol, pairs = false) {
  const far = (a, b) => { let worst = 0; for (let k = a + 1; k < b; k++) for (let q = 0; q <= n; q++) { const A = pt(a, q), B = pt(b, q), K = pt(k, q), u = [B[0] - A[0], B[1] - A[1], B[2] - A[2]], v = [K[0] - A[0], K[1] - A[1], K[2] - A[2]], uu = u[0] * u[0] + u[1] * u[1] + u[2] * u[2], g = uu > 1e-12 ? Math.min(1, Math.max(0, (u[0] * v[0] + u[1] * v[1] + u[2] * v[2]) / uu)) : 0, s = Math.hypot(v[0] - u[0] * g, v[1] - u[1] * g, v[2] - u[2] * g) + Math.abs(g - (k - a) / (b - a)) * Math.sqrt(uu) * 0.12; if (s > worst) { worst = s; if (worst > tol) return worst; } } return worst; };   // the last part: the picture may slide a little along the surface, not a lot
  const L = Array.from({ length: N + 1 }, (_, i) => i), C = new Map(), of = k => { const q = L[k - 1] * 1000 + L[k + 1]; let c = C.get(q); if (c === undefined) C.set(q, c = far(L[k - 1], L[k + 1])); return c; };
  while (L.length - 1 > least) { let b = -1, e = tol; for (let k = 1; k < L.length - 1; k++) { let c = of(k); if (pairs) { const m = L.indexOf(N - L[k]); if (m > 0 && m !== k) c = Math.max(c, of(m)); } if (c < e) { e = c; b = k; } } if (b < 0) break; const v = L[b]; L.splice(b, 1); if (pairs) { const m = L.indexOf(N - v); if (m > 0 && of(m) <= tol) L.splice(m, 1); } }
  return L;
}

// part: { name, G, w, h }, a grid of (w + 1) × (h + 1) points; tol: how far the surface may move, 15 to a stud; min: columns
// that stay; like: a part already done whose columns (and rows, when it has as many) are used, so the two never cross.
// → the points' shorter index; the rows and columns are left on the part
export function thin(part, tol, min = 14, like = null) {
  const { G, w, h } = part, P = G.attributes.position.array, I = G.index.array, at = (i, j) => (j * (w + 1) + i) * 3; if (!w || (w + 1) * (h + 1) * 3 !== P.length) return I;
  const v = k => [P[k], P[k + 1], P[k + 2]];
  const rows = part.rows = like && like.rows && like.h === h ? like.rows : few(h, w, (j, i) => v(at(i, j)), 1, tol), cols = part.cols = like && like.cols && like.w === w ? like.cols : few(w, h, (i, j) => v(at(i, j)), min, tol, true);
  const near = (L, N) => { const m = new Array(N + 1); let k = 0; for (let i = 0; i <= N; i++) { while (k < L.length - 1 && L[k + 1] <= i) k++; m[i] = k < L.length - 1 && i - L[k] > L[k + 1] - i ? L[k + 1] : L[k]; } return m; }, R = near(rows, h), S = near(cols, w), out = [];
  const to = k => { const j = Math.floor(k / (w + 1)), i = k - j * (w + 1); return R[j] * (w + 1) + S[i]; }, spot = k => P[k * 3].toFixed(3) + P[k * 3 + 1].toFixed(3) + P[k * 3 + 2].toFixed(3);
  for (let t = 0; t < I.length; t += 3) { const a = to(I[t]), b = to(I[t + 1]), c = to(I[t + 2]); if (a === b || b === c || a === c) continue; const A = spot(a), B = spot(b), D = spot(c); if (A !== B && B !== D && A !== D) out.push(a, b, c); }
  return out;
}
