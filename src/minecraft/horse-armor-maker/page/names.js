// What an armor is called. The generator puts a color word and a design word together; the few pairs that are a game's, a film's or somebody's name get another word here. gen/ stays as it is.
import A from '../gen/horse-armor.js';
const OURS = { 'Crimson Caravan': 'Crimson Wayfarer', 'Crimson Tide': 'Crimson Lagoon', 'Gray Warden': 'Gray Hauberk', 'Gray Knight': 'Gray Cavalier', 'Emerald Knight': 'Emerald Cavalier', 'Ember Knight': 'Ember Cavalier', 'Jade Falcon': 'Jade Heron', 'Desert Falcon': 'Desert Heron', 'Steel Hunter': 'Steel Raider', 'Iron Legion': 'Iron Centurion', 'Iron Forge': 'Iron Caldera', 'Iron Banner': 'Iron Daimyo', 'Storm Breaker': 'Storm Harbor' };
export const title = code => { const t = A.title(code); return OURS[t] || t; };
