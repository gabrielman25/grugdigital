// What an armor and a trim in My pack are made of, and how they are kept: small and plain. The workers, the editor, the catalog and the checks all use it.
/* item: { t: 'armor' | 'trim', name, params: { seed, density: 8 | 16, look: { every setting in gen/spec.js, or gen/trims.js for a trim } } }
   It is kept by what it replaces: 'armor/iron_helmet' (SLOTS in gen/pack.js), 'armor/trim_1' to 'armor/trim_18' (GAME_TRIMS in gen/trims.js, in that order). One armor on four pieces is there four times */
import { SPEC, STYLES, THEMES, clean as settings, random, Rng, SLOTS, GAME_TRIMS, TRIM_STYLES, TRIM_SPEC, cleanTrim, randomTrim } from '../gen/index.js'; import { title, trimTitle } from '../gen/names.js';
export const KIND = {
  armor: { styles: STYLES, spec: SPEC, clean: settings, title, draw: (seed, hold) => random(new Rng('armor|' + seed), hold || {}) },
  trim: { styles: TRIM_STYLES, spec: TRIM_SPEC, clean: p => cleanTrim(p), title: trimTitle, draw: (seed, hold) => randomTrim(new Rng('trim|' + seed), hold || {}) }
};
const word = (v, n) => typeof v === 'string' ? v.slice(0, n) : '';
export const trimOf = key => { const m = /^trim_(\d{1,2})$/.exec(key); return m && GAME_TRIMS[m[1] - 1] || null; }, kindOf = key => trimOf(key) ? 'trim' : Object.hasOwn(SLOTS, key) ? 'armor' : null, TRIMS = GAME_TRIMS.map((_, i) => 'trim_' + (i + 1));
/* A pack is kept in the browser, where anything can change it: only what the maker knows comes through. null when it is neither */
export function clean(it) {
  const K = it && Object.hasOwn(KIND, it.t) && KIND[it.t], p = K && it.params; if (!p || typeof p !== 'object' || !p.look || typeof p.look !== 'object') return null;
  return { t: it.t, name: word(it.name, 40), params: { seed: word(p.seed, 24) || 'A1', density: p.density === 16 ? 16 : 8, look: K.clean(p.look) } };
}
/* what gen's make(), makeTrim() and iconOf() take */
export const toMake = it => ({ id: it.t, seed: it.params.seed, density: it.params.density, params: it.params.look });
/* the same text for the same armor, whatever it is called and in whatever order its settings came */
export const sig = it => { const c = clean(it); return c && JSON.stringify([c.t, c.params.seed, c.params.density, KIND[c.t].spec.map(s => c.params.look[s.id])]); };
export const nameOf = it => it.name || KIND[it.t].title(it.params.look);
/* a finished design, as the catalog and the maker start with it */
export const ready = (t, id) => { const K = KIND[t], d = Object.hasOwn(K.styles, id) && K.styles[id]; return d ? { t, name: d.name, params: { seed: id, density: 8, look: K.clean({ ...K.clean({}), ...d.params }) } } : null; };
/* the one that Random makes out of a seed. theme: from one family */
export const rolled = (t, seed, hold) => ({ t, name: '', params: { seed, density: 8, look: KIND[t].draw(seed, hold) } });
/* 'K7QX2', or 'K7QX2.samurai': the seed of one from a family, as the endless part of the catalog writes it */
export const fromSeed = (t, id) => { const m = /^([A-Za-z0-9]{3,24})(?:\.([a-z]+))?$/.exec(id); return m && (!m[2] || t === 'armor' && Object.hasOwn(THEMES, m[2])) ? rolled(t, m[1], m[2] && { theme: m[2] }) : null; };
