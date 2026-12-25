// Settings: what can be chosen, sets of colors that go together, the finished designs and Random.
import { KINDS } from './kinds.js'; import { Rng } from './rng.js'; import { MORE } from './designs.js'; import { METALS, WOODS, STONES, PAINTS, LEATHERS, GEMS } from './palette.js'; import { SKINS } from './skins.js';
/* settings that every kind has. Each design uses the ones it is made of */
export const SPEC = { metal: Object.keys(METALS), wood: Object.keys(WOODS), stone: Object.keys(STONES), paint: Object.keys(PAINTS), paint2: Object.keys(PAINTS), leather: Object.keys(LEATHERS), gem: Object.keys(GEMS), skin: Object.keys(SKINS) };
const S = (metal, wood, stone, paint, paint2, leather, gem, skin) => ({ metal, wood, stone, paint, paint2, leather, gem, skin });
export const SCHEMES = {
  harbor: S('brass', 'cherry', 'slate', 'blue', 'red', 'brown', 'sapphire', 'teal'), ember: S('copper', 'walnut', 'obsidian', 'red', 'orange', 'oxblood', 'amber', 'crimson'), meadow: S('gold', 'oak', 'moss', 'green', 'yellow', 'green', 'emerald', 'emerald'), frost: S('silver', 'birch', 'granite', 'teal', 'white', 'blue', 'moonstone', 'frost'), royal: S('gold', 'ebony', 'granite', 'lilac', 'blue', 'purple', 'amethyst', 'violet'), candy: S('rose', 'birch', 'bone', 'pink', 'teal', 'white', 'rose', 'sand'), forge: S('dark', 'ebony', 'flint', 'orange', 'yellow', 'black', 'ruby', 'night'), desert: S('bronze', 'ash', 'sandstone', 'teal', 'orange', 'tan', 'turquoise', 'sand'), workshop: S('steel', 'oak', 'granite', 'yellow', 'red', 'black', 'amber', 'bronze'), lagoon: S('brass', 'driftwood', 'slate', 'teal', 'pink', 'teal', 'turquoise', 'teal'), midnight: S('silver', 'ebony', 'obsidian', 'blue', 'lilac', 'black', 'sapphire', 'night'), garden: S('copper', 'birch', 'moss', 'pink', 'green', 'tan', 'rose', 'emerald'), sunny: S('gold', 'ash', 'sandstone', 'yellow', 'blue', 'red', 'amber', 'bronze'), plain: S('steel', 'walnut', 'granite', 'white', 'red', 'brown', 'ruby', 'crimson'),
  holiday: S('gold', 'birch', 'granite', 'red', 'green', 'green', 'emerald', 'frost'), spooky: S('dark', 'ebony', 'obsidian', 'orange', 'lilac', 'purple', 'amethyst', 'night'), autumn: S('bronze', 'cherry', 'moss', 'orange', 'red', 'tan', 'amber', 'sand'), ink: S('dark', 'ebony', 'granite', 'white', 'red', 'black', 'moonstone', 'night'), blush: S('rose', 'ash', 'bone', 'pink', 'lilac', 'white', 'rose', 'sand'), jungle: S('brass', 'driftwood', 'moss', 'green', 'orange', 'green', 'turquoise', 'emerald')
};
export const options = kind => ({ ...KINDS[kind].opts });
export const defaults = kind => ({ kind, ...SCHEMES.harbor, ...Object.fromEntries(Object.entries(KINDS[kind].opts).map(([k, v]) => [k, v[0]])) });
/* makes any settings safe: what is missing or unknown becomes the first choice */
export function clean(D) { const kind = Object.hasOwn(KINDS, D?.kind) ? D.kind : 'phone', base = { ...defaults(kind), ...(Object.hasOwn(SCHEMES, D?.scheme) ? SCHEMES[D.scheme] : {}) }, out = { kind }; for (const [k, list] of [...Object.entries(SPEC), ...Object.entries(KINDS[kind].opts)]) out[k] = list.includes(D?.[k]) ? D[k] : base[k]; return out; }
/* Random: a kind, a set of colors with one or two of them changed, and every option of the kind free. given: settings to hold on to, or { item: 'compass' | 'clock' } */
export function random(seed, given = {}) { const g = new Rng('random|' + seed), kinds = Object.keys(KINDS).filter(k => !given.item || KINDS[k].item === given.item), kind = given.kind || g.pick(kinds), scheme = given.scheme || g.pick(Object.keys(SCHEMES)), P = { kind, ...SCHEMES[scheme] }; for (const k of ['paint', 'gem', 'metal', 'wood', 'stone', 'paint2', 'leather', 'skin']) if (g.chance(.16)) P[k] = g.pick(SPEC[k]); if (P.paint === P.paint2) P.paint2 = g.pick(SPEC.paint.filter(x => x !== P.paint)); for (const [k, list] of Object.entries(KINDS[kind].opts)) P[k] = g.pick(list); const { item, ...held } = given; return { ...clean({ ...P, ...held }), seed: String(seed) }; }
/* the finished designs. More of them are in designs.js */
const D = (id, name, kind, scheme, set = {}) => ({ id, name, kind, scheme, seed: id, ...set });
export const DESIGNS = [
  D('trail-phone', 'Trail Phone', 'phone', 'harbor', { map: 'day', nav: 'chevron', back: 'bar' }),
  D('old-explorer', 'Old Explorer', 'pocket', 'harbor', { pointer: 'needle', dial: 'paper', lid: 'open', studs: 'none' }),
  D('captains-wheel', 'Captain\'s Wheel', 'helm', 'harbor', { tip: 'arrow', rope: 'yes', face: 'brass' }),
  D('seeking-eye', 'Seeking Eye', 'eye', 'meadow', { pupil: 'slit', lids: 'skin', spikes: 'horns', veins: 'yes' }),
  D('standing-stones', 'Standing Stones', 'stones', 'midnight', { floor: 'grass', heart: 'shard', stone: 'granite', gem: 'turquoise' }),
  D('treasure-sonar', 'Treasure Sonar', 'sonar', 'workshop', { screen: 'green', body: 'square', find: 'chest' }),
  D('goldfish-bowl', 'Goldfish Bowl', 'bowl', 'lagoon', { fish: 'gold', bed: 'gravel', plants: 'lily' }),
  D('paper-plane', 'Paper Plane', 'plane', 'harbor', { chart: 'island', wings: 'wide', sheet: 'white' }),
  D('rocket-orbit', 'Rocket Orbit', 'rocket', 'plain', { world: 'sea', rings: 'no', moonlet: 'yes', paint: 'red' }),
  D('that-way', 'That Way', 'glove', 'sunny', { hand: 'white', badge: 'star', cuff: 'band', paint: 'red', paint2: 'yellow' }),
  D('golden-scarab', 'Golden Scarab', 'scarab', 'desert', { shell: 'gem', prize: 'sun', wings: 'closed', slab: 'sandstone', metal: 'gold', gem: 'sapphire' }),
  D('crystal-lantern', 'Crystal Lantern', 'lantern', 'royal', { cage: 'arched', shape: 'arrow', motes: 'yes', metal: 'dark' }),
  D('little-world', 'Little World', 'world', 'meadow', { place: 'house', frame: 'metal', cloud: 'yes', paint: 'red' }),
  D('bedside-radio', 'Bedside Radio', 'radio', 'harbor', { shell: 'wood', numbers: 'red', count: '24' }),
  D('cuckoo-clock', 'Cuckoo Clock', 'cuckoo', 'garden', { roof: 'paint', bird: 'yellow', carving: 'leaves', wood: 'oak', paint: 'red', paint2: 'green', metal: 'gold' }),
  D('day-and-night-sand', 'Day and Night Sand', 'hourglass', 'harbor', { posts: 'twist', caps: 'wood', stand: 'yes' }),
  D('garden-sundial', 'Garden Sundial', 'sundial', 'garden', { base: 'round', moss: 'yes', fin: 'metal', stone: 'granite' }),
  D('open-clockwork', 'Open Clockwork', 'works', 'harbor', { plate: 'wood', small: 'two', pipes: 'yes', wood: 'walnut' }),
  D('field-watch', 'Field Watch', 'watch', 'frost', { face: 'round', strap: 'leather', dial: 'dark', leather: 'brown' }),
  D('time-serpent', 'Time Serpent', 'serpent', 'royal', { crest: 'horns', belly: 'metal', heart: 'orb', skin: 'emerald', paint2: 'green' }),
  D('big-wheel', 'Big Wheel', 'ferris', 'sunny', { bulbs: 'yes', stand: 'tent', cabins: 'cup', paint: 'red', paint2: 'blue' }),
  D('day-train', 'Day Train', 'train', 'harbor', { land: 'meadow', middle: 'mountain', cars: 'two', paint: 'red', paint2: 'blue', stone: 'granite' }),
  D('night-owl', 'Night Owl', 'owl', 'workshop', { coat: 'wood', eyes: 'amber', ears: 'tufts', wood: 'oak', metal: 'gold' }),
  D('sun-follower', 'Sun Follower', 'bloom', 'garden', { petals: 'sunflower', pot: 'painted', guest: 'fireflies', paint: 'teal', paint2: 'white' }),
  ...MORE.map(([name, kind, scheme, set]) => D(name.toLowerCase().replace(/'/g, '').replace(/[^a-z0-9]+/g, '-'), name, kind, scheme, set))
];
