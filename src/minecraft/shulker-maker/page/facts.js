// What the catalog's filters and its search know about a shulker box, read out of its settings: so a new one that nobody has seen can be found just like the finished ones.
import { FORMS, KINDS, ramp } from '../gen/index.js'; import { lab } from '../gen/color.js'; import { mainColor } from '../gen/names.js';
const slug = s => s.toLowerCase().replace(/'/g, '').replace(/[^a-z0-9]+/g, '-'), hex = c => '#' + c.map(v => Math.round(v).toString(16).padStart(2, '0')).join(''), uniq = l => [...new Set(l.filter(Boolean))];
export const TYPES = Object.entries(KINDS), MADE = [['wood', 'Wood'], ['metal', 'Metal'], ['plastic', 'Plastic'], ['cloth', 'Cloth and leather'], ['paper', 'Paper and card'], ['stone', 'Stone and brick'], ['plants', 'Plants and wicker'], ['sweets', 'Cake and candy'], ['ice', 'Ice and crystal'], ['fur', 'Fur and scales']];
const OF = { wood: 'planks wide narrow boards clap slats ply shavings staves herring log', metal: 'bars smooth ribbed corrugated panel tread hammered plates mesh circuit', plastic: 'polymer shell crate', cloth: 'canvas quilted hide knit punched', paper: 'card wrap dots', stone: 'stone blocks bricks cobble marble tiles shingles', plants: 'woven bamboo leaves rind pumpkin hexes', sweets: 'candy biscuit chocolate', ice: 'ice crystal', fur: 'fur scales' };
export const madeOf = Object.fromEntries(Object.entries(OF).flatMap(([k, l]) => l.split(' ').map(w => [w, k])));
/* the color a choice shows as a dot */
export const swatch = id => ramp(id).mid;
/* the color filter's name for a color: the headpiece maker's rule */
export function colorName(c) { const [L, a, b] = lab(c), s = Math.hypot(a, b), h = (Math.atan2(b, a) * 180 / Math.PI + 360) % 360; return s < .035 ? L > .82 ? 'white' : L > .42 ? 'gray' : 'black' : L < .27 ? 'black' : h < 5 || h >= 340 ? 'pink' : h < 38 ? L > .66 ? 'pink' : 'red' : h < 72 ? L < .56 || s < .1 ? 'brown' : 'orange' : h < 112 ? s < .07 ? 'white' : L < .55 ? 'brown' : 'yellow' : h < 162 ? 'green' : h < 215 ? 'teal' : h < 283 ? 'blue' : 'purple'; }
/* patterns that are half of what one sees */
const BOLD = ['stripes', 'broad', 'bars', 'checks', 'small', 'plaid', 'diamonds', 'slants', 'chevrons', 'halves', 'quarters', 'patches'], PATTERN = { stripes: 'striped', broad: 'striped', bars: 'striped', slants: 'striped', checks: 'checkered', small: 'checkered', plaid: 'plaid', diamonds: 'checkered', chevrons: 'zigzag', waves: 'wavy', dots: 'dotted', camo: 'camouflage', digital: 'camouflage', spots: 'dotted', splash: 'painted', drips: 'painted', patches: 'patchwork' };
const COVER = { moss: 'mossy', snow: 'snowy', dust: 'sandy', slime: 'slimy', honey: 'honey', sugar: 'iced', frost: 'frozen', web: 'cobwebs', petals: 'blossoms', autumn: 'autumn', ash: 'sooty' };
export function boxFacts(p) {
  const F = FORMS[p.form], c = swatch(mainColor(p)), two = p.lidColor !== 'same' && p.lidColor !== p.color ? colorName(swatch(p.lidColor)) : BOLD.includes(p.pattern) ? colorName(swatch(p.color2)) : null;
  return { g: F.kind, tags: uniq([madeOf[p.wall], slug(F.name), PATTERN[p.pattern], COVER[p.cover], p.mark !== 'none' && 'emblem']), colors: uniq([colorName(c), two]), hex: hex(c) };
}
export const SUGGEST = ['treasure-chest', 'barrel', 'cake', 'suitcase', 'gift-box', 'radio', 'haunted-chest', 'crystal-box'];
