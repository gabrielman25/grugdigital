// What a headpiece in My pack is made of, and how it is kept: small and plain. The workers, the editor, the catalog and the checks all use it.
/* item: { t: 'headpiece', name, params: { seed, density: 8 | 16, look: { every setting in gen/spec.js } } }, kept as headpieces/carved_pumpkin: the game has one carved pumpkin, so a pack has one headpiece */
import { SPEC, STYLES, FORMS, FAMILIES, clean as settings, defaults, random } from './spec.js'; import { Rng } from '../gen/rng.js'; import { title } from './names.js';
export const KEY = 'carved_pumpkin';
const word = (v, n) => typeof v === 'string' ? v.slice(0, n) : '', known = id => Object.hasOwn(STYLES, id);
/* A pack is kept in the browser, where anything can change it: only what the maker knows comes through. null when it isn't a headpiece */
export function clean(it) {
  const p = it && it.t === 'headpiece' && it.params; if (!p || typeof p !== 'object' || !p.look || typeof p.look !== 'object') return null;
  return { t: 'headpiece', name: word(it.name, 40), params: { seed: word(p.seed, 24) || 'A1', density: p.density === 16 ? 16 : 8, look: settings(p.look) } };
}
/* what gen's make() and build() take. A finished design was painted from a seed of its own, and stays so while it is changed */
export const toMake = it => { const { seed, density, look } = it.params; return { id: 'headpiece', seed: known(seed) ? STYLES[seed].seed ?? seed : seed, density, params: look }; };
/* the same text for the same headpiece, whatever it is called and in whatever order its settings came */
export const sig = it => { const c = clean(it); return c && JSON.stringify([c.params.seed, c.params.density, SPEC.map(s => c.params.look[s.id])]); };
export const nameOf = it => it.name || title(it.params.look);
/* a finished design, as the catalog and the maker start with it */
export const ready = id => known(id) ? { t: 'headpiece', name: STYLES[id].name, params: { seed: id, density: 8, look: settings({ ...defaults(), ...STYLES[id].params }) } } : null;
/* the one that Random makes out of a seed. hold: settings that stay, and { family } for the kind of headpiece */
export const draw = (seed, hold = {}) => random(new Rng('headpiece|' + seed), hold);
export const rolled = (seed, hold) => ({ t: 'headpiece', name: '', params: { seed, density: 8, look: draw(seed, hold) } });
/* 'K7QX2', or 'K7QX2.dragon' and 'K7QX2.beast': the seed of one with a certain shape or from a kind, as the endless part of the catalog writes it. 'marine' is a shape and a kind: the shape goes first */
export const fromSeed = id => { const m = /^([A-Za-z0-9]{3,24})(?:\.([a-z]+))?$/.exec(id); if (!m) return null; const k = m[2]; return !k ? rolled(m[1]) : Object.hasOwn(FORMS, k) ? rolled(m[1], { form: k }) : Object.hasOwn(FAMILIES, k) ? rolled(m[1], { family: k }) : null; };
/* another shape takes over all that fits it. What doesn't, goes back to the usual */
export function reshape(p, form) { const F = FORMS[form], q = { ...p, form }; for (const [id, L] of [['sides', F.sides], ['crest', F.crests], ['badge', F.badges]]) if (!L.includes(q[id])) q[id] = L.includes('none') ? 'none' : L[0]; return settings(q); }
