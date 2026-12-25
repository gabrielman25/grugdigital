// What a bed in My pack is made of, its name, and links to one exact bed. No page code: the workers, the editor, the catalog and the checks all use it.
/* item: { t: 'bed', seed, density: 8 | 16, name, params }, kept by the bed it takes the place of: beds/red, beds/light_blue ... One design can lie in several */
import { COLORS, SPEC, STYLES, THEMES, clean as known, random } from '../gen/index.js'; import { FRAMES } from '../gen/materials.js'; import { HEADS } from '../gen/frame.js';
/* the sixteen beds of the game, the most common ones first, and the color of their wool */
export const WOOL = { red: '#a8322c', white: '#e4e6e6', blue: '#3a40a0', yellow: '#f6c62e', lime: '#74b923', light_blue: '#43aeda', pink: '#ec92ad', orange: '#ee7a1c', purple: '#7b34aa', green: '#5a7220', cyan: '#1a8b92', magenta: '#bb4bb1', brown: '#775034', black: '#232428', gray: '#4a5054', light_gray: '#97978f' }, ORDER = Object.keys(WOOL);
export const word = (n = 5) => Array.from(crypto.getRandomValues(new Uint8Array(n)), v => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[v % 32]).join('');
/* a finished one goes by another name here where the generator's is somebody's work */
const OTHER = { swan: 'Swan Feathers' }, ID = new Map(STYLES.map(s => [s.id, { ...s, name: OTHER[s.id] || s.name }]));
export const finished = [...ID.values()].map(({ id, name, theme }) => ({ id, name, theme }));
/* two words that are together the name of a film or a comic get another one */
const AGAIN = { 'Gold eye': 'Gold lookout', 'Iron heart': 'Iron hearts' };
const called = it => { const f = FRAMES[it.params.frame].name.replace(/ (paint|blocks|leather|wood)$/, ''), h = HEADS[it.params.head]; return f + ' ' + (h.icon ? it.params.headIcon.replace(/_/g, ' ').replace(/^(chess|note) /, m => m === 'note ' ? 'music note ' : '').replace('music note double', 'music note').replace('tree evergreen', 'pine tree').replace('sauropod', 'dinosaur') : h.name.toLowerCase().replace('metal rails', 'rails')).trim(); };
export const title = it => { const t = called(it); return AGAIN[t] || t; };
const bed = it => ({ t: 'bed', seed: it.seed, density: it.density, name: it.name, params: it.params });
/* a finished design by its id */
export const ready = (id, density = 16) => ID.has(id) ? { ...bed(known({ ...ID.get(id), density })), name: ID.get(id).name } : null;
/* 'royal-K7QX2': the one that Random makes from that theme and seed, 'K7QX2' from any theme */
export const rolled = (id, density = 16, keep) => { const m = /^(?:([a-z]+)-)?([A-Z0-9]{3,12})$/.exec(id); if (!m || (m[1] && !Object.hasOwn(THEMES, m[1]))) return null; const it = random(id, { density, theme: m[1], keep }); it.name = title(it); return bed(it); };
/* A pack is kept in the browser, where anything can change it: only what the maker knows comes through. null when it isn't a bed */
export function clean(it) { return it && it.t === 'bed' && it.params && typeof it.params === 'object' ? bed(known(it)) : null; }
const P = it => SPEC.map(s => it.params[s.id]).join(); export const nameOf = it => it.name || title(it);
/* what it looks like, in one word: two beds with the same are the same */
export const sig = it => { const c = clean(it); return c && c.seed + ' ' + c.density + ' ' + P(c); }, same = (a, b) => sig(a) === sig(b);
export { COLORS };
// Links to one exact bed: #fireside-bed (a finished one), #royal-K7QX2-bed (a new one, by its seed). -x8 before the last part: at x8. The endless part of the catalog links here too
export const link = it => { for (const make of [ready, rolled]) { const o = make(it.seed, it.density); if (o && same(o, it)) return `#${it.seed}${it.density === 8 ? '-x8' : ''}-bed`; } return ''; };
export function follow(hash) { let h; try { h = decodeURIComponent(hash); } catch { return null; } const m = /^([A-Za-z0-9-]{2,30}?)(-x8)?-bed$/.exec(h); return m ? ready(m[1], m[2] ? 8 : 16) || rolled(m[1], m[2] ? 8 : 16) : null; }
