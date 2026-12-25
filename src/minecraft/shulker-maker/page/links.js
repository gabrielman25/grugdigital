// Links to one exact design: #emeraldchest-shulker-box (a finished one), #K7QX2-shulker-box (the Random one of that seed), #K7QX2.barrel-shulker-box (of that type), #K7QX2.sweet-shulker-box (of that kind)
// or #~seed.code-shulker-box (every setting). -x16 before the last part: at x16. The endless part of the catalog links here too. The designs of single colors don't go into a link.
import { FORMS, SPEC, clean as settings } from '../gen/index.js'; import { fromSeed, ready } from './items.js';
const same = (a, b) => SPEC.every(c => a[c.id] === b[c.id]), code = p => btoa(JSON.stringify(Object.fromEntries(SPEC.filter(c => p[c.id] !== c.base).map(c => [c.id, p[c.id]])))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
/* what a link says: { design, density }, or null when it isn't one */
export function read(hash) {
  let h; try { h = decodeURIComponent(hash); } catch { return null; } const m = h.match(/^(.+?)(-x16)?-shulker-box$/); if (!m) return null; const id = m[1]; let d = null;
  try { if (id[0] === '~') { const [seed, c] = id.slice(1).split('.'); d = { seed: seed.slice(0, 24) || 'A1', name: '', look: settings(JSON.parse(atob(c.replace(/-/g, '+').replace(/_/g, '/')))) }; } else d = ready(id) || fromSeed(id); } catch { }
  return d && { design: d, density: m[2] ? 16 : 8 };
}
/* the shortest link that gives the same one again */
export function link({ seed, look }, density = 8) {
  const p = settings(look), is = d => d && same(p, d.look), s = /^[A-Z0-9]{3,12}$/.test(seed) && seed, k = s && !is(fromSeed(s)) && [FORMS[p.form].kind, p.form].find(k => is(fromSeed(s + '.' + k)));
  return '#' + (is(ready(seed)) ? seed : s && is(fromSeed(s)) ? s : k ? s + '.' + k : '~' + seed.replace(/[^A-Za-z0-9]/g, '') + '.' + code(p)) + (density === 16 ? '-x16' : '') + '-shulker-box';
}
