// Links to one exact headpiece: #emeralddragon-headpiece (a finished one), #K7QX2-headpiece (the Random one of that seed), #K7QX2.beast-headpiece (from one kind), #K7QX2.crown-headpiece (with that shape)
// or #~seed.code-headpiece (every setting). -x16 before the last part: at x16. The endless part of the catalog links here too.
import { SPEC, FORMS, clean as settings } from '../gen/spec.js'; import { fromSeed, ready } from './items.js';
const same = (a, b) => SPEC.every(c => a[c.id] === b[c.id]), code = p => btoa(JSON.stringify(Object.fromEntries(SPEC.filter(c => p[c.id] !== c.def).map(c => [c.id, p[c.id]])))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
/* what a link says: a headpiece, or null when it isn't one */
export function read(hash) {
  let h; try { h = decodeURIComponent(hash); } catch { return null; } const m = h.match(/^(.+?)(-x16)?-headpiece$/); if (!m) return null; const id = m[1]; let it = null;
  try { if (id[0] === '~') { const [seed, c] = id.slice(1).split('.'); it = { t: 'headpiece', name: '', params: { seed: seed.slice(0, 24) || 'A1', density: 8, look: settings(JSON.parse(atob(c.replace(/-/g, '+').replace(/_/g, '/')))) } }; } else it = ready(id) || fromSeed(id); } catch { }
  if (it && m[2]) it.params.density = 16; return it;
}
/* the shortest link that gives the same one again */
export function link({ params: { seed, density, look } }) {
  const p = settings(look), is = it => it && same(p, it.params.look), s = /^[A-Z0-9]{3,12}$/.test(seed) && seed, k = s && !is(fromSeed(s)) && [FORMS[p.form].family, p.form].find(k => is(fromSeed(s + '.' + k)));
  return '#' + (is(ready(seed)) ? seed : s && is(fromSeed(s)) ? s : k ? s + '.' + k : '~' + seed.replace(/[^A-Za-z0-9]/g, '') + '.' + code(p)) + (density === 16 ? '-x16' : '') + '-headpiece';
}
