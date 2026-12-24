// Only for the build and its checks
import { SPEC, STYLES, Rng } from '../gen/index.js'; import { build } from '../gen/tools.js'; import { hashStr } from '../gen/rng.js';
import { full } from './designs.js'; import { used } from './used.js';

// which settings each design makes use of, so the page can show the right ones before the tool is made
export const jobs = () => Object.keys(SPEC).flatMap(type => Object.keys(STYLES[type] || {}).map(name => ({ type, name })));
import { picture as draw } from './picture.js'; import { LOOK } from './items.js';
export const picture = ({ type, name }, size) => draw({ t: type, made: 'A1', params: full(type, name), effect: { type: 'none' }, look: { ...LOOK, particles: false } }, size);
export const uses = ({ type, name }) => used(type, full(type, name)) || SPEC[type].map(c => c.id);

const print = (type, params) => { const r = build(type, params, new Rng('A1|model'), { texture: 'a:item/b', density: 8, finish: false, effect: false, seed: 'A1' }); let h = hashStr(JSON.stringify(r.model.elements)); for (const s of r.sheets) for (let i = 0; i < s.px.length; i++) h = Math.imul(h ^ s.px[i], 16777619); return h >>> 0; };
const tries = c => c.kind === 'number' ? [c.min, c.max] : c.kind === 'flag' ? [true, false] : c.kind === 'letters' ? ['abc', 'fgh'] : [...new Set([c.list[0], c.list[1], c.list.at(-1)])];
// the slow way, to check with: change each setting and see if the tool changes
export const awake = (type, P) => { const was = print(type, P); return SPEC[type].filter(c => tries(c).some(v => v !== P[c.id] && print(type, { ...P, [c.id]: v }) !== was)).map(c => c.id); };
