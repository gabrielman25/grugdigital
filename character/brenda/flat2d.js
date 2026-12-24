/* flat2d.js: keeps the prints on Roxy's painted shirts flat. Her bust stretches the middle of a shirt's front (words came
   out squashed or cut in two), so the front and the back of the template are redrawn first: for every spot of the front as
   the body wears it, the picture is taken from where that spot is seen from straight ahead, at one scale both ways. Near
   the sides it eases back to the template's own places, so the pattern still meets the side pieces.
   flat(img) gives a 585 x 559 template back. */
export function makeFlat2D({ THREE, body, panel, state, influencesOf, sliders, SKIN_X, AW, AH, man = null }) {
  const N = 128, Y0 = 4, CELLS = { F: { at: [192], rect: [231, 74], dir: 1, zoom: 1.12 }, B: { at: [0, 384], rect: [427, 74], dir: -1, zoom: 1.35 } };
  const maps = {}, cache = new WeakMap();
  function shaped(me, inf) { const g = me.geometry, A = g.attributes.position, M = g.morphAttributes.position, P = new Float32Array(A.count * 3); for (let i = 0; i < A.count; i++) for (let a = 0; a < 3; a++) { let v = A.getComponent(i, a); for (let k = 0; k < inf.length; k++) if (inf[k]) v += inf[k] * M[k].getComponent(i, a); P[i * 3 + a] = v; } return P; }
  // his map goes by his size, in five steps
  const step = () => man && man.on ? Math.round(man.v.build / 25) : -1, keyNow = () => (state.shortTop ? 'uv2' : 'uv1') + (man && man.on ? 'm' + step() : '');
  function build() {
    const his = man && man.on, uv = state.shortTop ? 'uv2' : 'uv1', key = keyNow(); if (maps[key]) return maps[key];
    const inf = his ? body.morphTargetInfluences : influencesOf(sliders()), out = {};
    for (const [k, C] of Object.entries(CELLS)) {
      const X = new Float32Array(N * N).fill(NaN), Y = new Float32Array(N * N).fill(NaN), D = new Float32Array(N * N).fill(-9);
      for (const me of [body, his ? null : panel]) { if (!me) continue; const g = me.geometry, U = g.attributes[uv], T = g.index.array, P = shaped(me, inf); if (!U) continue;
        for (const at of C.at) for (let t = 0; t < T.length; t += 3) { const v = [T[t], T[t + 1], T[t + 2]], u = v.map(i => [U.getX(i) * AW - at, U.getY(i) * AH - Y0]);
          if (u.some(([, b]) => b < -4 || b > N + 5) || u.every(a => a[0] < 0) || u.every(a => a[0] > N)) continue;
          const [p, q, r] = v.map(i => [P[i * 3], P[i * 3 + 1], P[i * 3 + 2]]), nz = (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]), front = nz * C.dir > 0 ? 1 : 0;
          const den = (u[1][1] - u[2][1]) * (u[0][0] - u[2][0]) + (u[2][0] - u[1][0]) * (u[0][1] - u[2][1]); if (Math.abs(den) < 1e-6) continue;
          for (let y = Math.max(0, Math.floor(Math.min(...u.map(a => a[1])))); y <= Math.min(N - 1, Math.ceil(Math.max(...u.map(a => a[1])))); y++) for (let x = Math.max(0, Math.floor(Math.min(...u.map(a => a[0])))); x <= Math.min(N - 1, Math.ceil(Math.max(...u.map(a => a[0])))); x++) {
            const a = ((u[1][1] - u[2][1]) * (x + 0.5 - u[2][0]) + (u[2][0] - u[1][0]) * (y + 0.5 - u[2][1])) / den, b = ((u[2][1] - u[0][1]) * (x + 0.5 - u[2][0]) + (u[0][0] - u[2][0]) * (y + 0.5 - u[2][1])) / den, c = 1 - a - b; if (a < -0.02 || b < -0.02 || c < -0.02) continue;
            const z = (a * p[2] + b * q[2] + c * r[2]) * C.dir + (me === panel ? 1 : 0) + front * 0.001, i = y * N + x; if (z <= D[i]) continue; D[i] = z; X[i] = (a * p[0] + b * q[0] + c * r[0]) * C.dir; Y[i] = a * p[1] + b * q[1] + c * r[1]; } } }
      // the shirt's top and bottom, at the middle
      const mid = y => { const L = []; for (let x = 52; x < 76; x++) { const v = Y[y * N + x]; if (v === v) L.push(v); } L.sort((a, b) => a - b); return L.length > 12 ? L[L.length >> 1] : NaN; };
      let ya = 0, yb = N - 1; while (ya < N && !(mid(ya) === mid(ya))) ya++; while (yb > 0 && !(mid(yb) === mid(yb))) yb--;
      const top = mid(ya), bot = mid(yb), s = (yb - ya) / (top - bot), y0 = top + (ya + 0.5) / s, SX = new Float32Array(N * N), SY = new Float32Array(N * N), z = C.zoom, zy = v => { const m = 0.62, a = 0.13, u = v / N, A = 0.45 - (0.45 - a) * z, b = a + m, B = 0.45 + (b - 0.45) * z; return N * (u < a ? u * A / a : u > b ? B + (u - b) * (1 - B) / (1 - b) : 0.45 + (u - 0.45) * z); }, ease = t => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };
      // he is flat in front and gets very wide: the picture goes straight down him, as wide as his chest, and only part of the way in with his waist
      if (his) { let wide = 0; for (let i = 0; i < N * N; i++) if (X[i] === X[i] && Math.abs(X[i]) > wide) wide = Math.abs(X[i]); for (let i = 0; i < N * N; i++) if (X[i] === X[i]) { const x = i % N + 0.5 - 64; X[i] = (0.62 * X[i] / wide * 62 + 0.38 * x) / (s * z); Y[i] = y0 - (Math.floor(i / N) + 0.5 - (Math.floor(i / N) + 0.5 - (y0 - Y[i]) * s) * 0.7) / s; } }
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const i = y * N + x, w = X[i] === X[i] ? 1 - ease((Math.abs(x + 0.5 - 64) / 64 - 0.7) / 0.3) : 0; SX[i] = w ? (x + 0.5) * (1 - w) + (64 + X[i] * s * z) * w : x + 0.5; SY[i] = w ? (y + 0.5) * (1 - w) + (his ? (y0 - Y[i]) * s : zy((y0 - Y[i]) * s)) * w : y + 0.5; }
      out[k] = { SX, SY, s, top, bot, ya, yb };
    }
    return maps[key] = out;
  }
  function flat(img) {
    const key = keyNow(), had = cache.get(img); if (had && had.key === key) return had.c;
    const M = build(), c = document.createElement('canvas'); c.width = 585; c.height = 559; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0, 585, 559);
    for (const [k, C] of Object.entries(CELLS)) { const m = M[k], src = x.getImageData(C.rect[0], C.rect[1], N, N), a = src.data, out = x.createImageData(N, N), b = out.data, cl = v => v < 0 ? 0 : v > N - 1 ? N - 1 : v;
      for (let i = 0; i < N * N; i++) { const fx = m.SX[i] - 0.5, fy = m.SY[i] - 0.5, x0 = Math.floor(fx), y0 = Math.floor(fy), tx = fx - x0, ty = fy - y0; const o = [[x0, y0, (1 - tx) * (1 - ty)], [x0 + 1, y0, tx * (1 - ty)], [x0, y0 + 1, (1 - tx) * ty], [x0 + 1, y0 + 1, tx * ty]]; let r = 0, g = 0, bl = 0, al = 0;
        for (const [px, py, w] of o) { const j = (cl(py) * N + cl(px)) * 4, q = w * a[j + 3]; r += a[j] * q; g += a[j + 1] * q; bl += a[j + 2] * q; al += q; }
        if (al) { b[i * 4] = r / al; b[i * 4 + 1] = g / al; b[i * 4 + 2] = bl / al; } b[i * 4 + 3] = al; }
      x.putImageData(out, C.rect[0], C.rect[1]); }
    cache.set(img, { key, c }); return c;
  }
  return { flat, build, step };
}
