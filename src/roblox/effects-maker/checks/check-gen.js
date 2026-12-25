// Checks the generator alone, with Node and nothing else: node check-gen.js [how many of each, 6]. PART=1/4 runs a quarter
'use strict';
const S = '../src/', C = require(S + 'catalog.js'), core = require(S + 'core.js'), K = require(S + 'code.js'), { plan, play } = require(S + 'show.js'), { figure } = require(S + 'figure.js'), F = require(S + 'file.js'), { LIMIT } = require(S + 'calm.js'), fs = require('fs'), path = require('path');
const N = +process.argv[2] || 6, [p, of] = (process.env.PART || '1/1').split('/').map(Number), player = fs.readFileSync(path.join(__dirname, '../roblox/EffectPlayer.lua'), 'utf8'), bad = [], list = [];
// for every kind: catalog-like ones, sliders at their ends in every direction, and sliders anywhere
for (const id of C.IDS) for (let i = 0; i < N * 3; i++) {
  const r = d => core.rnd(i + 1, C.IDS.indexOf(id), d, 5), T = C.themesFor(id), o = { family: id, theme: T[Math.floor(r(1) * T.length)], seed: 1 + Math.floor(r(2) * 9e6) }, mode = i % 3;
  if (mode) { const at = (d, lo, hi) => (mode === 1 ? (r(d) < 0.5 ? lo : hi) : lo + (hi - lo) * r(d)); o.settings = {}; Object.entries(C.FAMILIES[id].settings).forEach(([k, [, lo, hi, w]], j) => { const v = at(10 + j, lo, hi); o.settings[k] = w ? Math.round(v) : +v.toFixed(3); }); Object.entries(C.RANGE).forEach(([k, [lo, hi]], j) => { o[k] = +at(20 + j, lo, hi).toFixed(2); }); if (mode === 1 && r(30) < 0.5) o.tempo = 1.5; if (r(31) < 0.4) o.colors = '#' + Math.floor(r(32) * 0xffffff).toString(16).padStart(6, '0'); }
  list.push(C.clean(o));
}
let top = 0, over = 0, slow = 0, parts = [], rest = 0, n = 0; const mine = list.filter((_, i) => i % of === p - 1);
for (const o of mine) {
  const code = K.encode(o), t0 = performance.now(), r = C.make(o); slow = Math.max(slow, performance.now() - t0); n++; const say = x => bad.push(`${code}: ${x}`), q = core.normalize(r), D = core.length(r), pl = plan(r);
  if (JSON.stringify(K.decode(code)) !== JSON.stringify(o)) say('its code gives another effect'); top = Math.max(top, r.flicker); if (r.flicker > LIMIT) { over++; if (r.flicker > 0.08) say('flicker ' + r.flicker); }
  let most = 0, w = []; for (let k = 0; k < 40; k++) { const a = core.sample(q, D * k / 40), on = a.filter(x => x.on); most = Math.max(most, on.length); w.push(on.reduce((s, x) => s + (x.p[1] > -x.s[1] ? Math.cbrt(x.s[0] * x.s[1] * x.s[2]) : 0), 0)); for (const x of on) if ([...x.p, ...x.q, ...x.s, ...x.c].some(v => !isFinite(v))) { say('a broken number'); break; } } parts.push(most);
  for (const l of q.layers) if (!['block', 'ball', 'cylinder', 'wedge', 'corner'].includes(l.shape) || !['neon', 'plastic'].includes(l.mat) || l.tr) say('not a standard part');
  if (r.loop) { const a = core.sample(q, 0), b = core.sample(q, D - 1e-7); const far = (x, y) => Math.hypot(...x.p.map((v, j) => v - y.p[j]), ...x.c.map((v, j) => v - y.c[j])); if (a.some((x, i) => x.on && b[i].on && far(x, b[i]) > 0.02 && !b.some(y => y.on && y.shape === x.shape && far(x, y) < 0.02))) say('the loop jumps'); } // a turning ring may end where its next mark began
  else { const seen = []; for (let k = 0; k < 90; k++) { const c = (pl.to - pl.from) * k / 90; seen.push(play(q, pl, c, false).some(x => x.on && x.p[1] > -x.s[1] / 2)); } let run = 0, long = 0; for (const s of [...seen, ...seen]) { run = s ? 0 : run + 1; long = Math.max(long, run); } const e = long * (pl.to - pl.from) / 90; rest = Math.max(rest, e); if (e > 1) say(`empty for ${e.toFixed(1)} s`); }
  if (!play(q, pl, Math.max(0, pl.best - pl.from), false).some(x => x.on)) say('the still shows the figure alone');
  if (n % 7 === 0) { const s = F.safe(F.rbxmx([{ ...r, code }], player)); if (s.scripts !== 3 || s.bad.length) say('scripts: ' + s.bad); }
}
parts.sort((a, b) => a - b); console.log(`${n} effects: flicker estimate ${(top * 100).toFixed(1)}% at most, ${over} over ${LIMIT * 100}%; seen at once ${parts[n >> 1]} parts in the middle, ${parts[n - 1]} at most; empty for ${rest.toFixed(2)} s at most between two runs; slowest build ${slow.toFixed(0)} ms`);
console.log(bad.length ? `WRONG ${bad.length}\n` + bad.slice(0, 12).join('\n') : 'no trouble'); process.exit(bad.length ? 1 : 0);
