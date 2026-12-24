// Links to one exact shield, the same as the shield chat's own page writes: #seawarden-minecraft (a finished design), #K7QX2-minecraft (the Random shield of that
// seed) or #~seed.code-minecraft (every setting). -x16 before the last part: at x16. -shape in place of -minecraft: its custom shape. The asset store links here.
import { SPEC, STYLES, clean as settings, random } from '../gen/spec.js'; import { Rng } from '../gen/rng.js'; import { ready } from './items.js';
const rolled = seed => random(new Rng('shield|' + seed), {}), known = id => Object.hasOwn(STYLES, id), same = (a, b) => SPEC.every(c => (c.id === 'drawing' && a.emblem !== 'own' && a.emblem2 !== 'own') || a[c.id] === b[c.id]);
const code = p => btoa(JSON.stringify(Object.fromEntries(SPEC.filter(c => p[c.id] !== c.def).map(c => [c.id, p[c.id]])))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
/* what a link says: { item, as }, or null when it isn't one */
export function read(hash) {
  let h; try { h = decodeURIComponent(hash); } catch { return null; } const m = h.match(/^(.+?)(-x16)?(?:-(minecraft|shape))?$/); if (!m) return null; const id = m[1]; let item = null;
  try { if (id[0] === '~') { const [seed, c] = id.slice(1).split('.'); item = { t: 'shield', name: '', params: { seed: seed.slice(0, 24) || 'A1', density: 8, look: settings(JSON.parse(atob(c.replace(/-/g, '+').replace(/_/g, '/')))) } }; } else if (known(id)) item = ready(id); else if (/^[A-Za-z0-9]{3,24}$/.test(id)) item = { t: 'shield', name: '', params: { seed: id, density: 8, look: rolled(id) } }; } catch { }
  if (!item) return null; if (m[2]) item.params.density = 16; return { item, as: m[3] === 'shape' ? 'shape' : m[3] ? 'game' : '' };
}
/* the shortest link that gives the same shield again */
export function link(item, as = 'game') { const { seed, density, look } = item.params, p = settings(look); return '#' + (known(seed) && same(p, ready(seed).params.look) ? seed : /^[A-Z0-9]{3,12}$/.test(seed) && same(p, rolled(seed)) ? seed : '~' + seed.replace(/[^A-Za-z0-9]/g, '') + '.' + code(p)) + (density === 16 ? '-x16' : '') + (as === 'shape' ? '-shape' : '-minecraft'); }
