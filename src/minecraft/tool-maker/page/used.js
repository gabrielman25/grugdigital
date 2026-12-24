// Which settings a tool as it is makes use of, found by building it and watching what is asked for
import { build } from '../gen/tools.js'; import { SPEC, defaults, Rng } from '../gen/index.js';
const RUNE = ['runeSet', 'letters', 'shuffle', 'count', 'runeColor'], GEM = ['cut', 'gemSize'];
function watch(type, P) {
  const C = new Set(SPEC[type].filter(c => c.kind === 'color').map(c => c.id)), on = new Set(), times = {}; let last;
  const W = new Proxy(P, { get: (o, k) => { last = k; times[k] = (times[k] || 0) + 1; if (!C.has(k)) on.add(k); return o[k]; } });
  // build.mjs makes mat() report here. A color counts when something is painted with it
  globalThis.onMat = r => { const k = last; last = null; return C.has(k) && !on.has(k) ? new Proxy(r, { get: (o, p) => { on.add(k); return o[p]; } }) : r; };
  try { build(type, W, new Rng('A1|model'), { texture: 'a:item/b', density: 8, finish: false, effect: false, seed: 'A1' }); } finally { globalThis.onMat = null; }
  return { on, times };
}
/* back: ids. A gem or runes that are off count when the tool has a place for them */
export function used(type, params) {
  const P = { ...defaults(type), ...params }, ids = SPEC[type].map(c => c.id), has = id => ids.includes(id); let a, b;
  try { a = watch(type, P); const full = { ...P, ...(has('gem') && P.gem === 'none' ? { gem: 'ruby' } : {}), ...(has('runes') && P.runes === 'none' ? { runes: 'glow' } : {}) }; b = JSON.stringify(full) === JSON.stringify(P) ? a : watch(type, full); } catch { return null; }
  const { on } = a, gem = b.on.has('gem') || GEM.some(k => b.on.has(k)), runes = b.times.runes > 1, put = (k, v) => v ? on.add(k) : on.delete(k);
  put('gem', gem || (runes && P.runes === 'glow' && P.runeColor === 'gem')); put('runes', runes); if (!runes || P.runes === 'none') for (const k of RUNE) on.delete(k); else put('runeColor', P.runes === 'glow');
  return ids.filter(k => on.has(k));
}
