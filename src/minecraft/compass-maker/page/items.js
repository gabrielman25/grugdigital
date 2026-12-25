// What a compass or a clock in My pack is made of, and how it is kept: small and plain. The workers, the editor, the catalog and the checks all use it.
/* item: { t: 'compass' | 'clock', name, params: { seed, density: 8 | 16, look: { kind, every setting of gen/spec.js and of its kind }, recovery } }, kept as compasses/compass and compasses/clock: the game has one of each, so a pack has one of each.
   recovery: only a compass has it. true: the recovery compass gets the same model */
import { DESIGNS, KINDS, SPEC, clean as settings, random, title } from '../gen/index.js';
export const SIDES = ['compass', 'clock'], sideOf = look => KINDS[look.kind].item, STYLES = Object.assign(Object.create(null), Object.fromEntries(DESIGNS.map(d => [d.id, d])));
const word = (v, n) => typeof v === 'string' ? v.slice(0, n) : '';
const made = (t, name, seed, density, look, recovery) => ({ t, name, params: { seed, density, look, ...(t === 'compass' ? { recovery: recovery !== false } : {}) } });
/* A pack is kept in the browser, where anything can change it: only what the maker knows comes through. null when it isn't one of ours */
export function clean(it) {
  const p = it && SIDES.includes(it.t) && it.params; if (!p || typeof p !== 'object' || !p.look || typeof p.look !== 'object' || !Object.hasOwn(KINDS, p.look.kind) || KINDS[p.look.kind].item !== it.t) return null;
  return made(it.t, word(it.name, 40), word(p.seed, 40) || 'A1', p.density === 16 ? 16 : 8, settings(p.look), p.recovery);
}
/* what gen's builder() and make() take */
export const toMake = ({ params: { seed, density, look } }) => ({ what: { ...look, seed }, density });
/* the settings a look has, always in the same order */
export const fields = look => ['kind', ...Object.keys(SPEC), ...Object.keys(KINDS[look.kind].opts)];
/* the same text for the same thing, whatever it is called and in whatever order its settings came */
export const sig = it => { const c = clean(it); return c && JSON.stringify([c.params.seed, c.params.density, c.params.recovery ?? 0, fields(c.params.look).map(k => c.params.look[k])]); };
export const nameOf = it => it.name || title(it.params.look, it.params.seed);
/* a finished design, as the catalog and the maker start with it */
export const ready = id => STYLES[id] ? made(KINDS[STYLES[id].kind].item, STYLES[id].name, id, 8, settings(STYLES[id])) : null;
/* the one that Random makes out of a seed. hold: { item: 'compass' | 'clock' } or { kind }, and settings that stay */
export const rolled = (seed, hold = {}) => { const { seed: s, ...look } = random(seed, hold); return made(sideOf(look), '', s, 8, look); };
/* 'K7QX2.phone': the seed of one of a certain kind, as the endless part of the catalog writes it. 'K7QX2' and t: any of that side */
export const fromSeed = (id, t) => { const m = /^([A-Za-z0-9]{3,24})(?:\.([a-z]+))?$/.exec(id); if (!m) return null; return !m[2] ? rolled(m[1], { item: t }) : Object.hasOwn(KINDS, m[2]) ? rolled(m[1], { kind: m[2] }) : null; };
