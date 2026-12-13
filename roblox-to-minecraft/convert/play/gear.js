/* ===== Pets for the lobby, and the Coins they are won with (December 2026, the owner's call) =====
   The shop is pets only: Kenney's Cube Pets (CC0, the owner's pack, play/pets/), in four rarities. Pets come from banners:
   each banner lists every pet it can give and the chance of each, shown in the shop. A pull costs a lot of Coins or a
   few Pearls (Pearls through GrugPearls.spend, so the household PIN applies). A pet you already have gives half the
   pull's Coins back. One pet follows you at a time.
   Coins are the lobby's own money, earned by playing (EARN), kept in this browser (localStorage 'grug.lobby.v1':
   { coins, owned, equip }). Loaded by the converter (the shop) and by the world (play/lobby.js draws pets, pays Coins).
   PEARL_PULLS: whether banners take Pearls at all. Paid random pulls are restricted in some countries (Belgium bans them,
   others require the odds shown, as here): set it to false to make banners Coins only. */
(() => {
'use strict';
const KEY = 'grug.lobby.v1';
const PEARL_PULLS = true;
// what you earn: a round you were in, a round you won (or were one of the winners of), the big obby round the outside
const EARN = { played: 5, won: 25, obby: 40 };
const RARITY = {
  common: { name: 'Common', color: '#9aa4b2' }, uncommon: { name: 'Uncommon', color: '#5fd068' },
  rare: { name: 'Rare', color: '#4aa8ff' }, legendary: { name: 'Legendary', color: '#ffb52e' },
};
const PETS = {
  common: ['chick', 'bunny', 'pig', 'dog', 'cat', 'fish', 'caterpillar', 'crab'],
  uncommon: ['beaver', 'bee', 'cow', 'deer', 'fox', 'hog', 'koala', 'penguin'],
  rare: ['monkey', 'panda', 'parrot', 'polar', 'elephant'],
  legendary: ['lion', 'tiger', 'giraffe'],
};
const NICE = { polar: 'Polar Bear' };
const ITEMS = [];
for (const [r, list] of Object.entries(PETS)) for (const n of list) ITEMS.push({ id: 'pet-' + n, kind: 'pet', name: NICE[n] || n[0].toUpperCase() + n.slice(1), rarity: r });
const byId = Object.fromEntries(ITEMS.map(i => [i.id, i]));
// the banners: a price, and a share of each rarity, split evenly between that rarity's pets (the shop shows each pet's %)
const BANNERS = [
  { id: 'meadow', name: 'Meadow Banner', color: '#5fd068', coins: 500, pearls: 3, odds: { common: 85, uncommon: 15 } },
  { id: 'jungle', name: 'Jungle Banner', color: '#4aa8ff', coins: 2000, pearls: 12, odds: { uncommon: 60, rare: 35, legendary: 5 } },
  { id: 'royal', name: 'Royal Banner', color: '#ffb52e', coins: 6000, pearls: 35, odds: { rare: 70, legendary: 30 } },
];
// every pet a banner can give, with its chance in percent
const chances = b => Object.entries(b.odds).flatMap(([r, pc]) => PETS[r].map(n => ({ id: 'pet-' + n, rarity: r, pc: pc / PETS[r].length })));

const load = () => {
  let o = null; try { o = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) {}
  o = o && typeof o === 'object' ? o : {};
  const eq = Object.assign({ pet: null }, o.equip || {});
  return { coins: Math.max(0, Math.floor(+o.coins || 0)), owned: Array.isArray(o.owned) ? o.owned.filter(id => byId[id]) : [],
    equip: { pet: byId[eq.pet] ? eq.pet : null } };
};
const save = s => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} try { dispatchEvent(new CustomEvent('grug:gear', { detail: s })); } catch (e) {} return s; };
const earn = (n, why) => { const s = load(); s.coins += Math.max(0, n | 0); save(s); return { coins: s.coins, n, why }; };
const owns = id => load().owned.includes(id);
function equip(id, on) {
  const s = load(); if (!byId[id] || !s.owned.includes(id)) return s;
  s.equip.pet = on === false || s.equip.pet === id && on == null ? null : id; return save(s);
}
// one pull: pay (Coins straight away, or Pearls through the wallet, which may say no with .code 'short' or 'pin'), then roll
async function pull(bannerId, how) {
  const b = BANNERS.find(x => x.id === bannerId); if (!b) throw new Error('No such banner');
  let s = load();
  if (how === 'coins') {
    if (s.coins < b.coins) { const e = new Error('Not enough Coins'); e.code = 'short'; throw e; }
    s.coins -= b.coins; save(s);
  } else {
    if (!PEARL_PULLS || !window.GrugPearls) { const e = new Error('Coins only'); e.code = 'coins'; throw e; }
    await GrugPearls.spend(b.pearls, 'Lobby pet banner: ' + b.name);
  }
  const list = chances(b); let r = Math.random() * 100, got = list[list.length - 1];
  for (const c of list) { if (r < c.pc) { got = c; break; } r -= c.pc; }
  s = load(); const dupe = s.owned.includes(got.id), back = dupe ? Math.round(b.coins / 2) : 0;
  if (dupe) s.coins += back; else { s.owned.push(got.id); s.equip.pet = got.id; }
  save(s); return { id: got.id, rarity: got.rarity, dupe, back };
}
addEventListener('storage', e => { if (e.key === KEY) try { dispatchEvent(new CustomEvent('grug:gear', { detail: load() })); } catch (x) {} });
window.GrugGear = { KEY, EARN, RARITY, PETS, ITEMS, BANNERS, PEARL_PULLS, byId, chances, load, save, earn, owns, equip, pull };
})();
