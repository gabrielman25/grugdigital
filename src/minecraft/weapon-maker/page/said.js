// What people read of gen/: a real gun's, a brand's, a game's or a hero's name goes by another one here. The ids stay, so links, packs and gen/ go on matching. The page, the catalog and the packs take these from here, never from gen/.
import * as G from '../gen/index.js';
/* finished designs, by the name gen/ gives them */
export const NEW = { 'Black Flag': 'Midnight Pirate', Marshal: 'Town Marshal', 'Night Rider': 'Moonlight Trail', 'Black Mesa': 'Painted Mesa', Farsight: 'Long Look', 'Ice Breaker': 'Thin Ice', Sandstorm: 'Dust Storm', Copperhead: 'Copper Rattle', Polaris: 'North Star', 'Orange Popsicle': 'Orange Ice Pop', 'Goblin King': 'Goblin Grin', 'Red Hawk': 'Red Kestrel', 'Sea Hawk': 'Sea Kestrel', 'Soul Fire': 'Spirit Fire', 'Golden Eye': 'Gilded Eye', 'The Watcher': 'Watchful Eye', 'White Widow': 'Pale Weaver', 'Black Widow': 'Dark Weaver', 'Crimson Coil': 'Crimson Storm' };
/* the last word of a name that Random puts together, where some color before it would make it somebody's */
const WORD = { Hawk: 'Kestrel', Falcon: 'Kestrel', Widow: 'Orb Weaver', Lantern: 'Candle', Rider: 'Wagon', Trooper: 'Sentinel', Popsicle: 'Ice Pop', 'Jaws of the Deep': 'Teeth of the Deep', Stalker: 'Rambler', Tube: 'Torpedo', Soldier: 'Tin Soldier', Hornet: 'Bumblebee', Elf: 'Elf Leaf' };
/* and whole ones */
const PAIR = { 'Blue Beetle': 'Sapphire Beetle', 'Golden Eye': 'Gilded Eye', 'Desert Storm': 'Dust Storm', 'Red Skull': 'Red Bones', 'Black Bolt': 'Black Spark', 'Crimson Guard': 'Crimson Sentry', 'Scarlet Spider': 'Scarlet Orb Weaver', 'Night Wings': 'Midnight Wings', 'Black Pearl': 'Dark Pearl', 'Purple Rain': 'Violet Shower', 'Green Archer': 'Green Bowman', 'Emerald Archer': 'Emerald Bowman', 'Red Rocket': 'Scarlet Rocket', 'Pink Knocker': 'Pink Doorbell' };
const last = Object.keys(WORD).sort((a, b) => b.length - a.length);
export const tame = n => { if (PAIR[n]) return PAIR[n]; const w = last.find(w => n.endsWith(' ' + w)); return w && !n.endsWith(' ' + WORD[w]) ? n.slice(0, -w.length) + WORD[w] : n; };
export const title = p => tame(G.title(p));
export const FORMS = { ...G.FORMS, compact: { ...G.FORMS.compact, name: 'Compact gun' }, carbine: { ...G.FORMS.carbine, name: 'Field rifle' } }, FAMILIES = G.FAMILIES;
export const STYLES = Object.fromEntries(Object.entries(G.STYLES).map(([id, s]) => [id, { ...s, name: NEW[s.name] || s.name }]));
const NAMED = { warm: 'Painted tip', frame2: 'Second color', frame: 'Main color', stripe: 'Color stripe', charm: 'Lanyard ring', gem: 'Glow', shot: 'What it shoots' };
export const SPEC = G.SPEC.map(c => NAMED[c.id] ? { ...c, name: NAMED[c.id] } : c);
export const ITEMS = { bow: 'Bow', crossbow: 'Crossbow' };
export const label = (id, v) => id === 'form' ? FORMS[v].name : id === 'shot' ? G.SHOTS[v] || 'Nothing' : G.label(id, v);
