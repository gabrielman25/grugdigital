// What a gun, a bow or a crossbow in My pack is made of, and how it is kept: small and plain. The workers, the editor, the catalog and the checks all use it.
/* item: { t: 'weapon', name, params: { seed, density: 8 | 16, arrow, look: { every setting in gen/spec.js } } }, kept as weapons/bow or weapons/crossbow, by the game's item it takes the place of: the game has one of each, so a
   pack has at most two. look.replaces always says the same. arrow: the arrows in flight look like its own (the game has one picture for all of them, so only one of the two can) */
import { clean as settings, defaults, random, Rng } from '../gen/index.js'; import { FAMILIES, FORMS, ITEMS, SPEC, STYLES, title } from './said.js';
export const KEYS = Object.keys(ITEMS);
const word = (v, n) => typeof v === 'string' ? v.slice(0, n) : '', known = id => Object.hasOwn(STYLES, id);
/* can this shape take the place of that item? A standing bow only that of the bow */
export const suits = (look, key) => FORMS[look.form].suits.includes(key);
const right = look => suits(look, look.replaces) ? look : { ...look, replaces: FORMS[look.form].suits[0] };
/* A pack is kept in the browser, where anything can change it: only what the maker knows comes through. null when it isn't one, or (with key) when it can't be there */
export function clean(it, key) {
  const p = it && it.t === 'weapon' && it.params; if (!p || typeof p !== 'object' || !p.look || typeof p.look !== 'object') return null; let look = right(settings(p.look)); if (key) { if (!suits(look, key)) return null; look = { ...look, replaces: key }; }
  return { t: 'weapon', name: word(it.name, 40), params: { seed: word(p.seed, 24) || 'A1', density: p.density === 16 ? 16 : 8, arrow: p.arrow === true && look.shot !== 'none', look } };
}
/* the same one, in place of the other item */
export const put = (it, key) => ({ ...it, params: { ...it.params, look: { ...it.params.look, replaces: key } } });
/* what gen's make() and build() take. A finished design was painted from a seed of its own, and stays so while it is changed */
export const toMake = it => { const { seed, density, look } = it.params; return { id: look.replaces, seed: known(seed) ? STYLES[seed].seed ?? seed : seed, density, params: look }; };
/* the same text for the same weapon, whatever it is called and in whatever order its settings came */
export const sig = it => { const c = clean(it); return c && JSON.stringify([c.params.seed, c.params.density, c.params.arrow, SPEC.map(s => c.params.look[s.id])]); };
export const nameOf = it => it.name || title(it.params.look);
/* a new one goes to the place its shape is made for: guns and bows to the bow's, crossbows to the crossbow's */
const homely = look => ({ ...look, replaces: FORMS[look.form].suits[0] });
/* a finished design, as the catalog and the maker start with it */
export const ready = id => known(id) ? { t: 'weapon', name: STYLES[id].name, params: { seed: id, density: 8, arrow: false, look: homely(settings({ ...defaults(), ...STYLES[id].params })) } } : null;
/* the one that Random makes out of a seed. hold: settings that stay, and { family } for the kind */
export const draw = (seed, hold = {}) => random(new Rng('weapon|' + seed), hold);
export const rolled = (seed, hold = {}) => { const look = draw(seed, hold); return { t: 'weapon', name: '', params: { seed, density: 8, arrow: false, look: hold.replaces ? right(look) : homely(look) } }; };
/* 'K7QX2', or 'K7QX2.musket' and 'K7QX2.powder': the seed of one with a certain shape or from a kind, as the endless part of the catalog writes it. A word that is both a shape and a kind is the shape */
export const fromSeed = id => { const m = /^([A-Za-z0-9]{3,24})(?:\.([a-z0-9]+))?$/.exec(id); if (!m) return null; const k = m[2]; return !k ? rolled(m[1]) : Object.hasOwn(FORMS, k) ? rolled(m[1], { form: k }) : Object.hasOwn(FAMILIES, k) ? rolled(m[1], { family: k }) : null; };
