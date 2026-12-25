// What the catalog's filters and its search know about a gun, a bow or a crossbow, read out of its settings: so a new one that nobody has seen can be found just like the finished ones.
import { mat } from '../gen/palette.js'; import '../gen/stuff.js'; import { lab } from '../gen/color.js'; import { kindOf, tone, TONE_COLORS } from '../gen/names.js'; import { FAMILIES, FORMS } from './said.js';
const slug = s => s.toLowerCase().replace(/'/g, '').replace(/[^a-z0-9]+/g, '-'), uniq = l => [...new Set(l.filter(Boolean))];
export const TYPES = Object.entries(FAMILIES), PLACES = [['for-bow', 'The bow'], ['for-crossbow', 'The crossbow']];
/* the color filter's name for a color */
function colorName(c) { const [L, a, b] = lab(c), s = Math.hypot(a, b), h = (Math.atan2(b, a) * 180 / Math.PI + 360) % 360; return s < .035 ? L > .82 ? 'white' : L > .42 ? 'gray' : 'black' : L < .27 ? 'black' : h < 5 || h >= 340 ? 'pink' : h < 38 ? L > .66 ? 'pink' : 'red' : h < 72 ? L < .56 || s < .1 ? 'brown' : 'orange' : h < 112 ? s < .07 ? 'white' : L < .55 ? 'brown' : 'yellow' : h < 162 ? 'green' : h < 215 ? 'teal' : h < 283 ? 'blue' : 'purple'; }
const TONE = { red: 'red', orange: 'orange', gold: 'yellow', green: 'green', teal: 'teal', blue: 'blue', violet: 'purple', pink: 'pink', light: 'white', dark: 'black' };
/* the color a choice is shown in */
export const swatch = (id, v) => mat(kindOf(id), v).C[5];
/* what it wears, as tags */
const WEARS = p => ({ scopeOn: p.scopeOn && 'scope', sight: p.sight === 'scope' && 'scope', bayonet: p.bayonet && 'bayonet', camo: p.camo && 'camouflage', twin: p.twin && 'two-barrels', bipod: p.bipod && 'two-legs', lampOn: p.lampOn && 'lamp', trinket: p.trinket !== 'none' && p.trinket !== 'gem' && p.trinket, string: p.string === 'light' && 'glowing-string', muzzle: p.muzzle === 'can' && 'silencer' });
export function weaponFacts(p) {
  const F = FORMS[p.form], t = tone(p), W = WEARS(p), gun = F.hold !== 'bow' && F.family !== 'crossbow', C = F.colors.slice(0, 3).map(id => colorName(swatch(id, p[id])));
  return { g: F.family, tags: uniq([...F.suits.map(k => 'for-' + k), gun ? 'gun' : F.family === 'crossbow' ? 'crossbow' : 'bow', slug(F.name), ...F.uses.map(id => W[id])]), colors: uniq([TONE[t], ...C]).slice(0, 3), hex: TONE_COLORS[t], by: F.suits.length > 1 ? 'Replaces bow or crossbow' : `Replaces ${F.suits[0]}` };
}
export const SUGGEST = ['gun', 'bow', 'crossbow', 'musket', 'revolver', 'rocket-launcher', 'blaster', 'dragon-gun'];
