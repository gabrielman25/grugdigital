// Links to one exact armor or trim, after the armor chat's own page: #harborwatch-armor (a finished one), #K7QX2-armor (the Random one of that seed), #K7QX2.samurai-armor (from one family)
// or #~seed.code-armor (every setting). -trim in place of -armor: a trim. -x16 before the last part: at x16. The endless part of the catalog links here too.
import { BLANK } from '../gen/emblem.js'; import { THEMES } from '../gen/themes.js'; import { KIND, fromSeed, ready } from './items.js';
const same = (a, b, K) => K.spec.every(c => c.id === 'drawing' && !['headSign', 'armSign', 'emblem'].some(k => a[k] === 'own') || a[c.id] === b[c.id]);
const code = (p, K) => btoa(JSON.stringify(Object.fromEntries(K.spec.filter(c => p[c.id] !== c.def).map(c => [c.id, p[c.id]])))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
/* what a link says: an item, or null when it isn't one */
export function read(hash) {
  let h; try { h = decodeURIComponent(hash); } catch { return null; } const m = h.match(/^(.+?)(-x16)?-(armor|trim)$/); if (!m) return null; const [, id, fine, t] = m; let it = null;
  try { if (id[0] === '~') { const [seed, c] = id.slice(1).split('.'); it = { t, name: '', params: { seed: seed.slice(0, 24) || 'A1', density: 8, look: KIND[t].clean(JSON.parse(atob(c.replace(/-/g, '+').replace(/_/g, '/')))) } }; } else it = ready(t, id) || fromSeed(t, id); } catch { }
  if (it && fine) it.params.density = 16; return it;
}
/* the shortest link that gives the same one again */
export function link({ t, params: { seed, density, look } }) {
  const K = KIND[t], p = K.clean(look), is = it => it && same(p, it.params.look, K), s = /^[A-Z0-9]{3,12}$/.test(seed) && seed, f = s && t === 'armor' && !is(fromSeed(t, s)) && Object.keys(THEMES).find(k => is(fromSeed(t, s + '.' + k)));
  return '#' + (is(ready(t, seed)) ? seed : s && is(fromSeed(t, s)) ? s : f ? s + '.' + f : '~' + seed.replace(/[^A-Za-z0-9]/g, '') + '.' + code(p, K)) + (density === 16 ? '-x16' : '') + '-' + t;
}
export { BLANK };
