// What a shield in My pack is made of, and how it is kept: small and plain. The worker, the editor and the checks all use it.
/* item: { t: 'shield', name, params: { seed, density: 8 | 16, look: { every setting in gen/spec.js } } }, kept as shields/shield: the game has one shield, so a pack has one */
import { SPEC, STYLES, clean as settings } from '../gen/spec.js';
export const KEY = 'shield';
const word = (v, n) => typeof v === 'string' ? v.slice(0, n) : '';
/* A pack is kept in the browser, where anything can change it: only what the maker knows comes through. null when it isn't a shield */
export function clean(it) {
  const p = it && it.t === 'shield' && it.params; if (!p || typeof p !== 'object' || !p.look || typeof p.look !== 'object') return null;
  return { t: 'shield', name: word(it.name, 40), params: { seed: word(p.seed, 24) || 'A1', density: p.density === 16 ? 16 : 8, look: settings(p.look) } };
}
/* what gen's make() and picture() take */
export const toMake = it => ({ id: 'shield', seed: it.params.seed, density: it.params.density, params: it.params.look });
/* the same text for the same shield, whatever it is called and in whatever order its settings came */
export const sig = it => { const c = clean(it); return c && JSON.stringify([c.params.seed, c.params.density, SPEC.map(s => c.params.look[s.id])]); };
/* a finished design, as the catalog and the maker start with it */
export const ready = id => STYLES[id] ? { t: 'shield', name: STYLES[id].name, params: { seed: id, density: 8, look: settings(STYLES[id].params) } } : null;
