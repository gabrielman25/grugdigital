// What can be changed about a horse: the generator's twelve menus (../gen/src/horse-choices.js), each with a picture of every choice on the visitor's own horse. Every choice there changes something that can be seen.
/* TABS: { id, name, list: [[value, name]], view: from where its pictures look, at(h), set(h, value) }. h: the generator's horse, from open() in items.js. set() changes it in place, everything else stays */
import CH from '../gen/src/horse-choices.js';
const WHOLE = ['color', 'pattern', 'mix', 'paint'];   // these are about the whole horse, so their pictures show all of it
export const TABS = CH.menus.map(m => WHOLE.includes(m.id) ? { ...m, view: undefined } : m), SADDLE = CH.menu('tack').view, SWATCHES = CH.colors;
/* the Paint menu: what this horse has to paint, [part, name], and the color of each */
export const partsOf = h => CH.partsOf(h).map(p => [p.id, p.name]), paints = CH.paints, paint = CH.paint;
