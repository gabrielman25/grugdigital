// What the catalog's filters and its search know about a horse, read out of its design: so a new one that nobody has seen can be found just like the finished ones.
import CAT from '../gen/src/horse-catalog.js'; import { N, open, spec } from './items.js';
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-');
export const TYPES = CAT.kinds.slice(1), PATTERNS = Object.entries(N.pattern);
/* other words people look for them with */
const ALSO = { solid: ['simple'], tobiano: ['pinto'], leopard: ['appaloosa'], threecolor: ['cat'], galaxy: ['stars', 'planets'], bones: ['skeleton'], bolts: ['thunder'], quilt: ['patchwork'], checker: ['checkerboard'], circuit: ['robot'], moss: ['leaves'], blossoms: ['flowers'], drip: ['dessert'], scales: ['dragon'], ore: ['gems'], cracks: ['lava'], rainbow: ['rainbow'] }, HEARTS = { heart: 'hearts', moon: 'moons', snow: 'snowflakes', star: 'stars' };
/* a word that is already a pattern's name on the page isn't a tag of its own: "Lightning" would be in the list twice */
const SAID = new Set(PATTERNS.map(([, n]) => slug(n)));
/* the color filter's name for a color */
export function named(hex) {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255), hi = Math.max(r, g, b), lo = Math.min(r, g, b), l = (hi + lo) / 2, c = hi - lo, s = c && c / (1 - Math.abs(2 * l - 1)), h = !c ? 0 : (hi === r ? (g - b) / c + 6 : hi === g ? (b - r) / c + 2 : (r - g) / c + 4) * 60 % 360;
  if (l < .13 || (l < .2 && c < .12)) return 'black'; if (l > .86 && c < .16) return 'white'; if (c < .1) return l > .8 ? 'white' : 'gray'; const warm = h < 48 || h > 345; if (h > 18 && h < 48 && l > .8) return 'white'; if (warm && l < .42 && c < .55 || warm && c < .4 && l < .8) return 'brown';
  return h < 14 || h >= 346 ? l > .68 ? 'pink' : 'red' : h < 42 ? 'orange' : h < 68 ? 'yellow' : h < 158 ? 'green' : h < 192 ? 'teal' : h < 243 ? 'blue' : h < 292 ? 'purple' : 'pink';
}
export function horseFacts(code) {
  const s = spec(code), h = open(code), w = h.want, k = CAT.kind(s), p = s.pattern;
  return { g: k, tags: [...new Set([p.id, ...(w.magic ? [slug(N.magic[w.magic])] : w.coat ? [slug(N.coat[w.coat])] : []), ...(ALSO[p.id] || []), p.id === 'shapes' && HEARTS[p.stamp], w.mane + '-mane', w.feather && 'feathered-hooves', k !== 'wild' && k !== 'natural' && slug(TYPES.find(t => t[0] === k)[1])].filter((t, i) => t && t !== 'medium-mane' && (!i || !SAID.has(t))))],
    colors: [...new Set([s.coat.base, ...(p.id === 'solid' ? [] : [p.two]), s.hair.a].map(named))], hex: s.coat.base };
}
export const SUGGEST = ['zebra', 'galaxy', 'skeleton', 'dragon', 'rainbow', 'hearts', 'flowers', 'long-mane'];
