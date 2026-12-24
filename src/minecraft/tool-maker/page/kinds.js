// What the maker offers comes from the pack code: a new type, setting or color there shows up here by itself.
import { SPEC, SUITS, STYLES, EFFECTS, RUNES, LETTERS } from '../gen/index.js'; import { TABLES, mat } from '../gen/palette.js'; import CATALOG from '../gen/catalog.json'; import { SETS } from '../gen/glyphs.js'; import USES from './uses.json';
export { SUITS, EFFECTS };
export { designs, designKey, full, designOf } from './designs.js';
// the settings a design uses, until the worker has looked at the tool itself
export const usesOf = (type, name) => USES.uses[type]?.[name];
export const glyph = (l, set) => { const i = LETTERS.indexOf(l); return SETS[set] ? SETS[set][0][i][2] : RUNES[i][2]; };
const cap = s => s[0].toUpperCase() + s.slice(1), hex = c => '#' + c.map(v => Math.round(v).toString(16).padStart(2, '0')).join('');
// the color a player sees: the middle tone of the material, or the light a gem throws
const table = id => TABLES[id] ? id : TABLES[id.replace(/\d+$/, '')] ? id.replace(/\d+$/, '') : null;
const swatch = (c, name) => { const t = table(c.id) || Object.keys(TABLES).find(t => c.list.filter(n => TABLES[t][n]).length > 2); return t && TABLES[t][name] ? hex(mat(t, name).C[5]) : null; };
export const KINDS = Object.entries(SPEC).map(([id, list]) => ({ id, name: cap(id), controls: list.map(c => c.kind === 'color' ? { ...c, colors: Object.fromEntries(c.list.map(n => [n, swatch(c, n)])) } : c), ready: [...CATALOG.items.filter(i => i.type === id).map(i => ({ style: Object.keys(STYLES[id] || {}).find(n => STYLES[id][n].name === i.name), ...i, params: { ...STYLES[id]?.[i.style]?.params, ...i.params } })), ...Object.entries(STYLES[id] || {}).map(([style, s]) => ({ type: id, style, name: s.name, seed: 'A1', params: s.params, effect: s.effect }))].filter((r, i, L) => L.findIndex(q => q.name === r.name) === i) }));
export const kind = id => KINDS.find(k => k.id === id);
