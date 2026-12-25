// What the catalog's filters and its search know about a headpiece, read out of its settings: so a new one that nobody has seen can be found just like the finished ones.
import { FORMS, FAMILIES } from '../gen/spec.js'; import { mat } from '../gen/palette.js'; import { lab } from '../gen/color.js'; import { mainColor } from './names.js';
const slug = s => s.toLowerCase().replace(/'/g, '').replace(/[^a-z0-9]+/g, '-');
export const TYPES = Object.entries(FAMILIES), MADE = [['plates', 'Metal'], ['gilded', 'Gold and silver'], ['painted', 'Painted'], ['cloth', 'Cloth'], ['leather', 'Leather'], ['hide', 'Scales and fur'], ['bone', 'Bone'], ['camo', 'Camouflage'], ['stone', 'Stone'], ['wood', 'Wood and leaves']];
/* the setting that colors most of it, and what that is made of */
const KIND = { blade: 'plates', metal: 'gilded', paint: 'painted', cloth: 'cloth', cloth2: 'cloth', leather: 'leather', leather2: 'leather', skin: 'hide', skin2: 'hide', camo: 'camo', rock: 'stone', wood: 'wood', leaf: 'wood', gem: 'stone' }, TABLE = { cloth2: 'cloth', leather2: 'leather', skin2: 'skin', rock: 'stone', leaf: 'skin' };
const CAMO = { woodland: '#5c6b3c', desert: '#c0a070', urban: '#7c8188', snow: '#dfe4e8', night: '#2c3038', navy: '#34507c', autumn: '#a0602c', olive: '#6a7040', tan: '#b89c6c', black: '#2a2a2e' }, rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
/* the color a choice shows as a dot */
export function swatch(id, v) { try { return id === 'camo' ? rgb(CAMO[v]) : mat(TABLE[id] || id, v).mid; } catch { return [128, 128, 128]; } }
/* the color filter's name for a color */
export function colorName(c) { const [L, a, b] = lab(c), s = Math.hypot(a, b), h = (Math.atan2(b, a) * 180 / Math.PI + 360) % 360; return s < .035 ? L > .82 ? 'white' : L > .42 ? 'gray' : 'black' : L < .27 ? 'black' : h < 5 || h >= 340 ? 'pink' : h < 38 ? L > .66 ? 'pink' : 'red' : h < 72 ? L < .56 || s < .1 ? 'brown' : 'orange' : h < 112 ? s < .07 ? 'white' : L < .55 ? 'brown' : 'yellow' : h < 162 ? 'green' : h < 215 ? 'teal' : h < 283 ? 'blue' : 'purple'; }
const SIDE = { bull: 'horns', ram: 'horns', demon: 'horns', swept: 'horns', antlers: 'antlers', wings: 'wings', discs: null, fins: 'fins', none: null }, TOP = { plume: 'feathers', brush: 'crest', ridge: 'crest', spike: 'spikes', flame: 'flames', crystals: 'crystals', none: null }, BEAST = { pelt: 'beast', bird: 'bird', plush: 'pet', beetle: 'beetle' };
/* a skull is bone whatever its colors are, and is known by that */
const BONE = [226, 216, 190], uniq = l => [...new Set(l.filter(Boolean))], hex = c => '#' + c.map(v => Math.round(v).toString(16).padStart(2, '0')).join('');
export function headFacts(p) {
  const F = FORMS[p.form], id = mainColor(p), bone = p.form === 'skull', c = bone ? BONE : swatch(id, p[id]), cloth = ['plume', 'brush'].includes(p.crest) && F.crests.includes(p.crest) ? colorName(swatch('cloth', p.cloth)) : null;
  return { g: F.family, tags: uniq([bone ? 'bone' : KIND[id] || 'plates', slug(F.name), F.sides.includes(p.sides) && SIDE[p.sides], F.crests.includes(p.crest) && TOP[p.crest], BEAST[p.form] && slug(String(p[BEAST[p.form]])), p.form === 'field' && p.cover, p.emblem !== 'none' && 'emblem']), colors: uniq([colorName(c), cloth]).slice(0, 2), hex: hex(c) };
}
export const SUGGEST = ['dragon', 'samurai-helmet', 'space-helmet', 'crown', 'skull', 'wizard-hat', 'knights-visor', 'cat'];
