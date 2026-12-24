// The one file other code needs. Settings in, Minecraft item files out. Reads and writes no files, so it runs in Node and in a page.
import { build } from './tools.js'; import { SPEC, SUITS, STYLES, defaults, random } from './spec.js'; import { Rng } from './rng.js'; import { png } from './png.js'; import { EFFECTS } from './effects.js'; import { RUNES, LOW, LETTERS } from './brush.js';
/* RUNES[i][1 or 2] are the rows of letter LETTERS[i], '#' for a painted pixel, at x8 and x16. LOW is the same alphabet for pickaxe arms and hoes */
export { RUNES, LOW, LETTERS, SPEC, SUITS, STYLES, EFFECTS, defaults, random, Rng };
// the game item each kind stands in for: `${tier}_${BASE[type]}`, as in diamond_sword
export const BASE = { sword: 'sword', mace: 'sword', axe: 'axe', pickaxe: 'pickaxe', shovel: 'shovel', hoe: 'hoe' };
/* item: { id, base, type, style, seed, params, density: 8 | 16,
     finish: true | false | { shadow: { on, strength, reach }, glow: { on, strength, reach, color }, breathe: { on, strength, time } },
     effect: false | { on, type, color, strength, time }, hold }
   back: { model, sheets: [{ key, name, S, steps, px, animation }], count, params, files: { path: bytes } }. Unset params take those of the style, then the default of the type */
export function make(item, namespace = 'tools_and_weapons') {
  const params = { ...defaults(item.type), ...STYLES[item.type]?.[item.style]?.params, ...item.params }, texture = `${namespace}:item/${item.id}`, r = build(item.type, params, new Rng(item.seed + '|model'), { texture, hold: item.hold, density: item.density, finish: item.finish, effect: item.effect, seed: item.seed }), a = `assets/${namespace}/`, T = s => new TextEncoder().encode(s), files = { [`${a}models/item/${item.id}.json`]: T(modelText(r.model)) };
  for (const s of r.sheets) { const f = `${a}textures/item/${item.id}${s.name}.png`; files[f] = png(s.px, s.S, s.S * s.steps, 4, 9); if (s.animation) files[f + '.mcmeta'] = T(JSON.stringify({ animation: s.animation }, null, 2) + '\n'); }
  return { id: item.id, base: item.base, params, ...r, files };
}
// Resource pack numbers: 15 is 1.20 and 1.20.1, 104 is 26.4
export const FORMAT = { min: 15, max: 104 };
/* the files of a whole pack, which changes the look of the game items list[i].base. No commands */
export function packFiles(list, { namespace = 'tools_and_weapons', title = 'Tools and Weapons', readme = '' } = {}) {
  const { min, max } = FORMAT, T = s => new TextEncoder().encode(s), J = o => T(JSON.stringify(o, null, 2) + '\n'), out = { 'pack.mcmeta': J({ pack: { description: title + '. Not an official Minecraft product.', pack_format: min, supported_formats: [min, max], min_format: min, max_format: max } }) }; if (readme) out['README.txt'] = T(readme);
  for (const r of list) { out[`assets/minecraft/models/item/${r.base}.json`] = J({ parent: `${namespace}:item/${r.id}` }); Object.assign(out, r.files); } return out;
}
// one box per line, so the file can be read and compared
const modelText = m => { const { elements, display, ...top } = m, j = o => JSON.stringify(o); return '{\n' + Object.entries(top).map(([k, v]) => `  ${j(k)}: ${j(v)},\n`).join('') + '  "display": {\n' + Object.entries(display).map(([k, v]) => `    ${j(k)}: ${j(v)}`).join(',\n') + '\n  },\n  "elements": [\n' + elements.map(e => '    ' + j(e)).join(',\n') + '\n  ]\n}\n'; };
