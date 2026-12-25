// Links to one exact gun, bow or crossbow: #corsair-weapon (a finished one), #K7QX2-weapon (the Random one of that seed), #K7QX2.powder-weapon (from one kind), #K7QX2.musket-weapon (with that shape)
// or #~seed.code-weapon (every setting). -x16 before the last part: at x16, and -bow or -crossbow after that: in place of that item. The endless part of the catalog links here too.
import { clean as settings } from '../gen/index.js'; import { fromSeed, put, ready, suits } from './items.js'; import { FORMS, SPEC } from './said.js';
const all = SPEC.filter(c => c.id !== 'replaces'), same = (a, b) => all.every(c => a[c.id] === b[c.id]), code = p => btoa(JSON.stringify(Object.fromEntries(all.filter(c => p[c.id] !== c.def).map(c => [c.id, p[c.id]])))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
/* what a link says: { item, key: the item it takes the place of, or '' when the link leaves that open }, or null when it isn't one */
export function read(hash) {
  let h; try { h = decodeURIComponent(hash); } catch { return null; } const m = h.match(/^(.+?)(-x16)?(?:-(bow|crossbow))?-weapon$/); if (!m) return null; const id = m[1]; let it = null;
  try { if (id[0] === '~') { const [seed, c] = id.slice(1).split('.'), look = settings(JSON.parse(atob(c.replace(/-/g, '+').replace(/_/g, '/')))); it = { t: 'weapon', name: '', params: { seed: seed.slice(0, 24) || 'A1', density: 8, arrow: false, look: { ...look, replaces: FORMS[look.form].suits[0] } } }; } else it = ready(id) || fromSeed(id); } catch { }
  if (!it) return null; if (m[2]) it.params.density = 16; const key = m[3] && suits(it.params.look, m[3]) ? m[3] : ''; return { item: key ? put(it, key) : it, key };
}
/* the shortest link that gives the same one again */
export function link({ params: { seed, density, look } }) {
  const p = settings(look), is = it => it && same(p, it.params.look), s = /^[A-Z0-9]{3,12}$/.test(seed) && seed, k = s && !is(fromSeed(s)) && [FORMS[p.form].family, p.form].find(k => is(fromSeed(s + '.' + k)));
  return '#' + (is(ready(seed)) ? seed : s && is(fromSeed(s)) ? s : k ? s + '.' + k : '~' + seed.replace(/[^A-Za-z0-9]/g, '') + '.' + code(p)) + (density === 16 ? '-x16' : '') + (p.replaces === FORMS[p.form].suits[0] ? '' : '-' + p.replaces) + '-weapon';
}
