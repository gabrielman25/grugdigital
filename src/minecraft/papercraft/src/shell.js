// The raised piece for the head: hair, a hood, a helmet, a crown. It is one open box that sits a little outside the head.
// Its lower edge follows the hair in a few big steps, so it can be cut with scissors: no windows, no single pixels.
// Everything is also printed on the head itself. So where the steps cut a little hair off, or leave a little face on, the same picture is right behind it.
import { side } from './skin.js';

const RING = ['R', 'F', 'L', 'B'], N = 64, H = 16;   // all in half u: four sides of 16 columns, 16 rows

// How much of each half u is covered by the outer layer
function cover(skin) {
  const g = new Float32Array(N * H), top = new Float32Array(16 * 16);
  const add = (s, put) => { for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const n = Math.max(1, s.cols / 16); let a = 0; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) a += s.over[Math.floor(y * s.rows / 16 + j) * s.cols + Math.floor(x * s.cols / 16 + i)] >= .5 ? 1 : 0; put(x, y, a / n / n); } };
  RING.forEach((f, n) => add(side(skin, 'head', f), (x, y, a) => { g[y * N + n * 16 + x] = a; })); add(side(skin, 'head', 'T'), (x, y, a) => { top[y * 16 + x] = a; });
  return { g, top: top.reduce((a, b) => a + b) / 256 };
}

// The cheapest line of steps around the head. cost(column, depth); every step costs `step`; min: the narrowest piece between two steps.
function steps(cost, lo, hi, min, grid, step) {
  const D = []; for (let d = lo; d <= hi; d += grid) D.push(d); if (D[D.length - 1] !== hi) D.push(hi);
  const sum = D.map(d => { const s = [0]; for (let c = 0; c < N; c++) s.push(s[c] + cost(c, d)); return s; });
  const at = []; for (let c = 0; c <= N; c += grid) { const m = c % 16; if (!m || (m >= min && 16 - m >= min)) at.push(c); }
  let best = null;
  D.forEach((_, first) => {   // the strip closes on itself: it ends as deep as it starts
    const T = at.map(() => D.map(() => [Infinity, 0, 0])); D.forEach((_, d) => { T[0][d][0] = d === first ? 0 : Infinity; });
    // T[i][d]: the best way to have reached at[i] with the piece that ends there being d deep
    for (let i = 1; i < at.length; i++) for (let j = 0; j < i; j++) {
      if (at[i] - at[j] < min) continue;
      const least = j ? T[j].reduce((m, q, e) => q[0] < T[j][m][0] ? e : m, 0) : 0;
      D.forEach((_, d) => {
        const stay = T[j][d][0], jump = j ? T[j][least][0] + step : Infinity, c = Math.min(stay, jump) + sum[d][at[i]] - sum[d][at[j]];
        if (c < T[i][d][0]) T[i][d] = [c, j, stay <= jump ? d : least];
      });
    }
    const end = T[at.length - 1][first]; if (!best || end[0] < best.cost - 1e-9) best = { cost: end[0], T, first };
  });
  const out = new Array(N); let i = at.length - 1, d = best.first;
  while (i > 0) { const [, j, e] = best.T[i][d]; for (let c = at[j]; c < at[i]; c++) out[c] = D[d]; d = e; i = j; }
  return out;
}

/* null: nothing worth raising. Otherwise { kind: 'cap' | 'ring', from[64], to[64] }: for each half u around the head (its right side, front, left side, back)
   the first and the last row of paper, in half u from the top of the head.
   cap: the top of the head is covered too. ring: a crown, a headband. least: the smallest height of paper, in half u, that still folds well. */
export function shape(skin, least = 2) {
  const { g, top } = cover(skin), grid = skin.k === 1 ? 2 : 1, up = n => Math.ceil(n / grid) * grid, min = up(least), front = c => c >= 16 && c < 32;
  const solid = (c, y) => g[y * N + c], cols = Array.from({ length: N }, (_, c) => c), rows = Array.from({ length: H }, (_, y) => y);
  if (top >= .5) {
    const cost = (c, d) => { let s = 0; for (const y of rows) s += y < d ? (1 - solid(c, y)) * (front(c) ? 2 : 1.4) : solid(c, y); return s; };
    return { kind: 'cap', from: cols.map(() => 0), to: steps(cost, up(least + .4), H, min, grid, 6) };
  }
  // a ring: something solid all the way round
  const start = cols.map(c => rows.find(y => solid(c, y) >= .5) ?? -1); if (start.filter(y => y >= 0).length < N * .85) return null;
  const last = Math.max(...start), fromCost = (c, d) => { if (start[c] < 0) return 0; let s = 0; for (const y of rows) { if (y < d) s += solid(c, y); else if (y < start[c]) s += 1.2 * (1 - solid(c, y)); } return s; };
  const from = steps(fromCost, 0, Math.max(grid, up(last)), min, grid, 2), floor = Math.min(H, Math.max(...from) + up(least + 1));
  const toCost = (c, d) => { let s = 0; for (const y of rows) if (y >= from[c]) s += y < d ? (1 - solid(c, y)) * (front(c) ? 2 : 1.4) : solid(c, y); return s; };
  const to = steps(toCost, floor, H, min, grid, 6);
  let wrong = 0, all = 0; for (const c of cols) for (let y = from[c]; y < to[c]; y++) { all++; wrong += 1 - solid(c, y); }
  return wrong / all > .4 ? null : { kind: 'ring', from, to };
}
