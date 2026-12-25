// The kinds in groups, for the menu of the catalog and for Random. pic: the finished design that stands for the group in a list
import { KINDS } from '../gen/kinds.js';
export const FAMILIES = {
  travel: ['Travel', ['phone', 'pocket', 'helm', 'plane', 'signpost', 'sonar', 'watch', 'train'], 'trail-phone'], animals: ['Animals', ['critter', 'bowl', 'scarab', 'dragon', 'owl', 'cat', 'koi', 'serpent'], 'harbor-ginger-cat'], magic: ['Magic', ['eye', 'stones', 'lantern', 'orb', 'blade', 'stained'], 'harbor-crystal-ball'], space: ['Space', ['rocket', 'orrery', 'planet', 'neon'], 'rocket-orbit'], food: ['Food', ['pizza', 'skillet', 'cake'], 'harbor-pepperoni-pizza'],
  machines: ['Machines', ['tank', 'cannon', 'magnet', 'game', 'robot', 'works', 'radio', 'ferris'], 'harbor-robot'], places: ['Places', ['world', 'tower', 'lighthouse', 'windmill', 'popup'], 'little-world'], classic: ['Old times', ['cuckoo', 'hourglass', 'sundial', 'grandfather', 'fossil', 'glove', 'bloom'], 'cuckoo-clock'] };
export const familyOf = Object.fromEntries(Object.entries(FAMILIES).flatMap(([k, [, list]]) => list.map(x => [x, k])));
for (const k of Object.keys(KINDS)) if (!familyOf[k]) throw new Error('no group for ' + k);
