// What the catalog's filters and its search know about a compass or a clock, read out of its settings. Its colors come out of its picture (../../catalog/colors.js).
import { KINDS } from '../gen/index.js'; import { FAMILIES, familyOf } from './families.js';
const list = t => Object.keys(KINDS).filter(k => KINDS[k].item === t);
/* the lists of the catalog: compasses and clocks. types: the groups of kinds. kinds: every kind */
export const LISTS = Object.fromEntries([['compasses', 'compass'], ['clocks', 'clock']].map(([k, t]) => [k, { t, kinds: list(t).map(x => [x, KINDS[x].label]), types: Object.entries(FAMILIES).filter(([, f]) => f[1].some(x => KINDS[x].item === t)).map(([id, f]) => [id, f[0]]) }]));
export const SUGGEST = { compasses: ['phone', 'critter', 'blade', 'dragon', 'pizza', 'orb', 'rocket', 'skillet'], clocks: ['cat', 'robot', 'owl', 'world', 'cake', 'watch', 'koi', 'train'] };
/* choices that say what one sees: a tag each */
const SEEN = { map: ['night', 'nether', 'sea', 'snow', 'desert', 'neon', 'end'], pet: ['turtle', 'ladybug', 'bee', 'frog', 'duck', 'mouse', 'crab'], arm: ['sword', 'spear', 'axe', 'trident', 'dagger'], pointer: ['arrow', 'sword', 'key', 'feather', 'bolt', 'hand'], breath: ['fire', 'frost', 'gem'], hand: ['skeleton', 'iron'], sign: ['arrow', 'star', 'hand'], shape: ['arrow', 'star'], place: ['pines', 'castle', 'dunes', 'island', 'city', 'mushroom', 'snowman', 'volcano'], tale: ['forest', 'castle', 'sea'], land: ['snow', 'desert', 'ice', 'candy'], field: ['tulips', 'snow'], petals: ['sunflower', 'daisy', 'lotus'], roof: ['snow'] };
export const facts = p => ({ g: familyOf[p.kind], tags: [...new Set([p.kind, ...Object.entries(SEEN).flatMap(([k, l]) => Object.hasOwn(KINDS[p.kind].opts, k) && l.includes(p[k]) ? [p[k]] : [])])] });
