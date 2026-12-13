/* ===== Gear for the lobby: trails, effects and pets, and the Coins they are bought with (December 2026, the owner's call) =====
   Coins are the lobby's own money: earned by playing the minigames and the obby, kept in this browser
   (localStorage 'grug.lobby.v1': { coins, owned, equip }). Everything here can be had for a lot of Coins or a few Pearls
   (Pearls through GrugPearls.spend, so the household PIN still applies). One trail, one effect and one pet at a time.
   Loaded by the converter (the shop) and by the world (play/lobby.js draws the gear and pays the Coins). */
(() => {
'use strict';
const KEY = 'grug.lobby.v1';
// what you earn: a round you were in, a round you won (or were one of the winners of), the big obby round the outside
const EARN = { played: 5, won: 25, obby: 40 };
// [id, kind, name, coins, pearls, colours…]: a trail's colours run along it; an effect's are its particles'
const ITEMS = [
  ['trail-neon', 'trail', 'Neon', 300, 3, '#9be338', '#d8ff7a'],
  ['trail-bubblegum', 'trail', 'Bubblegum', 300, 3, '#ff7ac8', '#ffc2e6'],
  ['trail-ocean', 'trail', 'Ocean', 600, 5, '#1fa2ff', '#12d8fa', '#a6ffcb'],
  ['trail-fire', 'trail', 'Fire', 1500, 10, '#ff3b1f', '#ff8a00', '#ffd23f'],
  ['trail-gold', 'trail', 'Gold', 2500, 15, '#ffb800', '#fff1a8', '#ffd84a'],
  ['trail-rainbow', 'trail', 'Rainbow', 4000, 25, '#ff4b4b', '#ff9a3a', '#ffe14a', '#6be35a', '#38b6ff', '#9b6bff'],
  ['fx-sparkles', 'fx', 'Sparkles', 500, 4, '#ffffff', '#fff3a0'],
  ['fx-snow', 'fx', 'Snow', 600, 5, '#ffffff', '#d8efff'],
  ['fx-hearts', 'fx', 'Hearts', 800, 6, '#ff4f8b', '#ff9ac0'],
  ['fx-bubbles', 'fx', 'Bubbles', 800, 6, '#9fe8ff', '#e6fbff'],
  ['fx-notes', 'fx', 'Music', 1200, 8, '#7a5cff', '#ff5cc8', '#21c7ff'],
  ['fx-flames', 'fx', 'Flames', 2000, 12, '#ff5a1f', '#ffb21f', '#ffe066'],
  // pets: Kenney's Cube Pets (CC0, www.kenney.nl), the owner's pack: play/pets/ (src/minecraft/lobby/kenney_pets.py)
  ['pet-chick', 'pet', 'Chick', 800, 6],
  ['pet-bunny', 'pet', 'Bunny', 800, 6],
  ['pet-pig', 'pet', 'Pig', 800, 6],
  ['pet-dog', 'pet', 'Dog', 800, 6],
  ['pet-cat', 'pet', 'Cat', 800, 6],
  ['pet-fish', 'pet', 'Fish', 800, 6],
  ['pet-caterpillar', 'pet', 'Caterpillar', 800, 6],
  ['pet-crab', 'pet', 'Crab', 800, 6],
  ['pet-beaver', 'pet', 'Beaver', 1500, 10],
  ['pet-bee', 'pet', 'Bee', 1500, 10],
  ['pet-cow', 'pet', 'Cow', 1500, 10],
  ['pet-deer', 'pet', 'Deer', 1500, 10],
  ['pet-fox', 'pet', 'Fox', 1500, 10],
  ['pet-hog', 'pet', 'Hog', 1500, 10],
  ['pet-koala', 'pet', 'Koala', 1500, 10],
  ['pet-penguin', 'pet', 'Penguin', 1500, 10],
  ['pet-monkey', 'pet', 'Monkey', 3000, 18],
  ['pet-panda', 'pet', 'Panda', 3000, 18],
  ['pet-parrot', 'pet', 'Parrot', 3000, 18],
  ['pet-polar', 'pet', 'Polar Bear', 3000, 18],
  ['pet-elephant', 'pet', 'Elephant', 3000, 18],
  ['pet-lion', 'pet', 'Lion', 6000, 35],
  ['pet-tiger', 'pet', 'Tiger', 6000, 35],
  ['pet-giraffe', 'pet', 'Giraffe', 6000, 35],
].map(([id, kind, name, coins, pearls, ...cols]) => ({ id, kind, name, coins, pearls, cols }));
const byId = Object.fromEntries(ITEMS.map(i => [i.id, i]));
const KINDS = { trail: 'Trails', fx: 'Effects', pet: 'Pets' };

const load = () => {
  let o = null; try { o = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) {}
  o = o && typeof o === 'object' ? o : {};
  return { coins: Math.max(0, Math.floor(+o.coins || 0)), owned: Array.isArray(o.owned) ? o.owned.filter(id => byId[id]) : [],
    equip: Object.assign({ trail: null, fx: null, pet: null }, o.equip || {}) };
};
const save = s => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} try { dispatchEvent(new CustomEvent('grug:gear', { detail: s })); } catch (e) {} return s; };
const earn = (n, why) => { const s = load(); s.coins += Math.max(0, n | 0); save(s); return { coins: s.coins, n, why }; };
const owns = id => load().owned.includes(id);
function equip(id, on) {
  const it = byId[id], s = load(); if (!it || !s.owned.includes(id)) return s;
  s.equip[it.kind] = on === false || s.equip[it.kind] === id && on == null ? null : id; return save(s);
}
// buy with Coins (straight away) or Pearls (through the wallet: it may say no, with .code 'short' or 'pin')
async function buy(id, how) {
  const it = byId[id]; if (!it) throw new Error('No such thing');
  let s = load(); if (s.owned.includes(id)) return s;
  if (how === 'coins') {
    if (s.coins < it.coins) { const e = new Error('Not enough Coins'); e.code = 'short'; throw e; }
    s.coins -= it.coins;
  } else {
    if (!window.GrugPearls) throw new Error('No wallet');
    await GrugPearls.spend(it.pearls, 'Lobby ' + KINDS[it.kind].toLowerCase().replace(/s$/, '') + ': ' + it.name);
    s = load();
  }
  s.owned.push(id); s.equip[it.kind] = id; return save(s);
}
addEventListener('storage', e => { if (e.key === KEY) try { dispatchEvent(new CustomEvent('grug:gear', { detail: load() })); } catch (x) {} });
window.GrugGear = { KEY, EARN, ITEMS, KINDS, byId, load, save, earn, owns, equip, buy };
})();
