// What the page needs to know about the settings: which tab each is on, and which do nothing right now. After the armor chat's page/rules.js.
import { ROOM } from '../gen/index.js';
export const TABS = { armor: { Look: ['stuff', 'split', 'edge', 'lining'], Colors: ['color', 'color2', 'second', 'third', 'metal', 'accent', 'under'], Head: ['helmet', 'crest', 'face'], Chest: ['chest', 'shoulder', 'arms', 'hem'], Legs: ['legs', 'boots', 'belt'], Signs: ['headSign', 'headColor', 'headSize', 'headSpot', 'headPaint', 'armSign', 'armColor', 'armBand', 'bandColor', 'emblem', 'emblemColor', 'size', 'spot'], Age: ['weather', 'shade'] }, trim: { Edges: ['band', 'band2', 'border', 'weight'], Middle: ['sign', 'spine', 'places'], Color: ['show'] } };
const shows = p => p.emblem !== 'none' && ROOM[p.chest] > 0;
const WHEN = { color2: p => p.split !== 'none', face: p => ['kabuto', 'hood', 'combat'].includes(p.helmet), emblemColor: shows, size: shows, spot: shows, headColor: p => p.headSign !== 'none', headSize: p => p.headSign !== 'none' && p.headSpot !== 'brow', headSpot: p => p.headSign !== 'none', headPaint: p => p.headSign !== 'none', armColor: p => p.armSign !== 'none' && p.armBand !== 'none', bandColor: p => ['band', 'plate'].includes(p.armBand), sign: p => p.places !== 'few' };
export const useful = (id, p) => WHEN[id] ? !!WHEN[id](p) : true;
/* the three places for a sign, and what stays with a drawing of one's own when Random goes over the rest: a clan keeps its emblem */
export const PLACES = { headSign: ['headSpot', 'headSize'], armSign: ['armBand'], emblem: ['spot', 'size'] }, PLACE = { headSign: 'Helmet', armSign: 'Shoulders', emblem: 'Chest' }, INK = { headSign: 'headColor', armSign: 'armColor', emblem: 'emblemColor' };
export const paintedBy = (id, p) => id === 'armSign' ? p.armBand === 'sign' ? p.color : p.bandColor : id === 'headSign' && ['marine', 'breacher', 'recon', 'bubble', 'panorama', 'visor'].includes(p.helmet) ? p.accent : p.color;   // the color under a sign
/* a new value, and what has to come along so that it shows */
export function change(p, id, v) {
  p = { ...p, [id]: v }; if (id === 'emblem' && v !== 'none' && !ROOM[p.chest]) p.chest = ['cloth', 'silk', 'knit', 'quilted', 'mail', 'fur', 'leather', 'stitched'].includes(p.stuff) ? 'tabard' : 'plate';   // a chest with room for it
  if (id === 'armSign') p.armBand = v === 'none' ? p.armBand === 'sign' ? 'none' : p.armBand : p.armBand === 'none' ? 'sign' : p.armBand; if (id === 'armBand' && v === 'sign' && p.armSign === 'none') p.armSign = 'skull'; if (id === 'armBand' && v === 'none') p.armSign = 'none'; return p;
}
