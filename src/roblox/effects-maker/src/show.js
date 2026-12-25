// How a page plays a recipe: when it looks its best, and where a one-shot starts and ends so it never sits empty.
'use strict';
const { sample, normalize, length } = require('./core.js'), { figure } = require('./figure.js');
const smooth = u => u * u * (3 - 2 * u);
// -> { from, to, best } in played seconds
function plan(rec) {
  const n = normalize(rec), D = length(rec), N = 72, a = []; let top = 0;
  for (let i = 0; i < N; i++) { let v = 0; for (const p of sample(n, D * i / N)) if (p.on && p.p[1] > -p.s[1] / 2) v += Math.min(4, Math.pow(p.s[0] * p.s[1] * p.s[2], 2 / 3)) * (p.mat === 'neon' ? 1.6 : 1); a.push(v); top = Math.max(top, v); }
  const soft = a.map((v, i) => ((a[i - 1] || 0) + 2 * v + (a[i + 1] || 0)) / 4), k = soft.indexOf(Math.max(...soft)), at = i => D * i / N;
  if (rec.loop) return { from: 0, to: D, best: at(k) };
  const first = a.findIndex(v => v > top * 0.015), last = N - 1 - [...a].reverse().findIndex(v => v > top * 0.02);
  return { from: Math.max(0, at(first) - 0.45), to: Math.min(D, at(last + 1) + 0.12), best: at(k) };
}
// parts at a running clock. n: normalized recipe, p: its plan. The figure eases back into its first pose when a one-shot starts over
function play(n, p, clock, withFigure = true) {
  if (n.loop) return (withFigure ? figure(n, clock) : []).concat(sample(n, clock));
  const L = p.to - p.from, c = clock % L, t = p.from + c; let f = withFigure ? figure(n, t) : [];
  if (withFigure && clock >= L && c < 0.4) { const u = smooth(c / 0.4), g = figure(n, p.to); f = f.map((b, i) => { const a = g[i]; if (!a) return b; const s = a.q.reduce((m, v, j) => m + v * b.q[j], 0) < 0 ? -1 : 1, q = a.q.map((v, j) => v * s * (1 - u) + b.q[j] * u), l = Math.hypot(...q) || 1; return { ...b, p: a.p.map((v, j) => v + (b.p[j] - v) * u), q: q.map(v => v / l) }; }); }
  return f.concat(sample(n, t));
}
module.exports = { plan, play };
