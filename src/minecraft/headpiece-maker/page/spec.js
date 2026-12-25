// gen/spec.js, with the words that people read changed where they are somebody's trademark or the name of a film, a game or a hero. The ids stay, so links, packs and gen/ go on matching. The page takes these from here, never from gen/
import * as G from '../gen/spec.js';
export { SPEC, choices, clean, defaults, random, useful } from '../gen/spec.js';
/* finished designs, by the name gen/ gives them */
const NEW = { 'Black Flag': 'Midnight Pirate', Triumph: 'Victory Parade', 'Skull Squadron': 'Bone Squadron', 'Golden Demon': 'Gilded Demon', 'Crimson Guard': 'Crimson Sentry', Witchfire: 'Witch Flame', 'Red Hood': 'Scarlet Hood' }, said = n => NEW[n] || n.replace(/\bMarine\b/, 'Trooper');
export const FAMILIES = { ...G.FAMILIES, marine: 'Space soldiers' }, FORMS = { ...G.FORMS, marine: { ...G.FORMS.marine, name: 'Trooper helmet' } };
export const STYLES = Object.fromEntries(Object.entries(G.STYLES).map(([id, s]) => [id, { ...s, name: said(s.name) }]));
