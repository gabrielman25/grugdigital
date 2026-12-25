// What the shulker boxes in My pack are made of, and how they are kept: small and plain. The workers, the editor, the catalog and the checks all use it.
/* item: { t: 'shulker', name, params: { seed, density: 8 | 16, look, plain?, own } }, kept as shulkers/shulker_box. One item holds all seventeen boxes: the undyed one and the sixteen dyes.
   look: every setting in gen/spec.js, the design that every box wears in its own dye
   own: { red: { seed, name, look, plain }, none: ... } the boxes with a design of their own, 'none' is the undyed one. plain: it keeps its own colors, in place of its box's dye */
import { BLANK, DYE_NAMES, FORMS, KINDS, Rng, SPEC, STYLES, clean as settings, random } from '../gen/index.js'; import { readyName, title } from './names.js';
export const KEY = 'shulker_box', ALL = ['none', ...DYE_NAMES], dyeName = k => k === 'none' ? 'Undyed' : (s => s[0].toUpperCase() + s.slice(1))(k.replace('_', ' '));
const word = (v, n) => typeof v === 'string' ? v.slice(0, n) : '', known = id => Object.hasOwn(STYLES, id), seedOf = v => word(v, 24).replace(/[^\x20-\x7e]/g, '') || 'A1', object = v => v && typeof v === 'object' ? v : null;
/* one design. null when it isn't one */
export const design = o => object(o) && object(o.look) ? { seed: seedOf(o.seed), name: word(o.name, 40), look: settings(o.look), ...(o.plain === true ? { plain: true } : {}) } : null;
/* A pack is kept in the browser, where anything can change it: only what the maker knows comes through. null when it isn't a set of shulker boxes */
export function clean(it) {
  const p = object(it) && it.t === 'shulker' && object(it.params), d = p && design({ ...p, name: it.name }); if (!d) return null;
  return { t: 'shulker', name: d.name, params: { seed: d.seed, density: p.density === 16 ? 16 : 8, look: d.look, own: Object.fromEntries(ALL.map(k => [k, Object.hasOwn(object(p.own) || {}, k) ? design(p.own[k]) : null]).filter(([, v]) => v)) } };
}
/* the design that a box wears: its own, or the one they share */
export const worn = (it, k) => it.params.own[k] || { seed: it.params.seed, name: it.name, look: it.params.look };
export const item = (d, density = 8, own = {}) => ({ t: 'shulker', name: d.name, params: { seed: d.seed, density, look: d.look, own } });
/* what gen's make() takes. A finished design was painted from a seed of its own, and stays so while it is changed */
export const toMake = (d, density = 8) => ({ seed: known(d.seed) ? STYLES[d.seed].seed : d.seed, density, params: d.look, ...(d.plain ? { plain: true } : {}) });
const flat = d => [d.seed, d.plain ? 1 : 0, SPEC.map(c => d.look[c.id])];
/* the same text for the same boxes, whatever they are called and in whatever order their settings came */
export const sig = it => { const c = clean(it); return c && JSON.stringify([c.params.density, flat({ ...c.params }), ALL.filter(k => c.params.own[k]).map(k => [k, flat(c.params.own[k])])]); };
export const nameOf = d => d.name || title(d.look, d.seed);
/* a finished design, as the catalog and the maker start with it */
export const ready = id => known(id) ? { seed: id, name: readyName(id), look: settings(STYLES[id].params) } : null;
/* the one that Random makes out of a seed. hold: settings that stay, and { kind } for the kind of box. quick: without the last look at whether its colors stand apart (gen/spec.js) */
export const draw = (seed, hold = {}, quick = false) => random(new Rng('shulker|' + seed), hold, quick), rolled = (seed, hold) => ({ seed, name: '', look: draw(seed, hold) });
/* 'K7QX2', or 'K7QX2.barrel' and 'K7QX2.sweet': the seed of one of a certain type or kind, as the endless part of the catalog writes it. 'barrel' is a type and a kind: the type goes first */
export const fromSeed = id => { const m = /^([A-Za-z0-9]{3,24})(?:\.([a-z0-9]+))?$/.exec(id); if (!m) return null; const k = m[2]; return !k ? rolled(m[1]) : Object.hasOwn(FORMS, k) ? rolled(m[1], { form: k }) : Object.hasOwn(KINDS, k) ? rolled(m[1], { kind: k }) : null; };
export { BLANK };
