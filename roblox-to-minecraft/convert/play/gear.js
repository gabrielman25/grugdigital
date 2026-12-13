/* ===== Pets for the lobby, and the Coins they are won with (December 2026, the owner's call) =====
   The shop is pets only: Kenney's Cube Pets (CC0, the owner's pack, play/pets/), in four rarities. Pets come from banners:
   each banner lists every pet it can give and the chance of each, shown in the shop. A pull costs a lot of Coins or a
   few Pearls (Pearls through GrugPearls.spend, so the household PIN applies). A pet you already have gives half the
   pull's Coins back. One pet follows you at a time. Every pet also has finishes (VARIANTS: golden, shiny, rainbow and
   more), 264 pets in all.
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
/* VARIANTS: every pet also comes in finishes, rolled after the pet itself (the chances are shown in the shop). In the world
   (play/lobby.js) a finish is the pet's own colour map ('base'), a grey one tinted ('gray'), or one with every colour turned
   round ('hue'); some glow, rainbow and galaxy shift colour as they go. css: the same look for the shop's pictures. */
const VARIANTS = {
  normal:  { name: '', pc: 72, tex: 'base' },
  frost:   { name: 'Frost', pc: 5, tex: 'gray', tint: [0.7, 0.95, 1.3], css: 'grayscale(1) sepia(.35) hue-rotate(160deg) saturate(2.2) brightness(1.1)' },
  candy:   { name: 'Candy', pc: 5, tex: 'gray', tint: [1.35, 0.72, 1.05], css: 'grayscale(1) sepia(.5) hue-rotate(290deg) saturate(3) brightness(1.1)' },
  toxic:   { name: 'Toxic', pc: 4, tex: 'gray', tint: [0.72, 1.4, 0.42], css: 'grayscale(1) sepia(.6) hue-rotate(50deg) saturate(4)' },
  shadow:  { name: 'Shadow', pc: 4, tex: 'gray', tint: [0.42, 0.36, 0.55], css: 'grayscale(1) brightness(.45) sepia(.3) hue-rotate(220deg)' },
  golden:  { name: 'Golden', pc: 4, tex: 'gray', tint: [1.5, 1.12, 0.36], css: 'grayscale(1) sepia(1) saturate(4) hue-rotate(-8deg) brightness(1.15)' },
  shiny:   { name: 'Shiny', pc: 3, tex: 'hue', tint: [1.15, 1.15, 1.15], css: 'hue-rotate(180deg) saturate(1.4) brightness(1.1)' },
  diamond: { name: 'Diamond', pc: 1.5, tex: 'gray', tint: [0.78, 1.12, 1.4], glow: true, css: 'grayscale(1) sepia(.2) hue-rotate(170deg) saturate(2) brightness(1.35)' },
  neon:    { name: 'Neon', pc: 0.9, tex: 'base', tint: [1.25, 1.25, 1.25], glow: true, css: 'saturate(2.4) brightness(1.25)' },
  rainbow: { name: 'Rainbow', pc: 0.5, tex: 'gray', anim: 'rainbow', glow: true, css: 'grayscale(1) sepia(1) saturate(5) hue-rotate(0deg)' },
  galaxy:  { name: 'Galaxy', pc: 0.1, tex: 'gray', anim: 'galaxy', glow: true, css: 'grayscale(1) sepia(1) saturate(4) hue-rotate(220deg) brightness(.9)' },
};
// a pet's id is pet-<animal> or pet-<animal>@<finish>
const split = id => { const [b, v] = String(id).split('@'); return { base: b, v: v && VARIANTS[v] ? v : 'normal' }; };
const valid = id => { const { base } = split(id); return !!byIdBase(base) && (!String(id).includes('@') || !!VARIANTS[String(id).split('@')[1]]); };
const byIdBase = b => byIdMap[b];
function petInfo(id) { const { base, v } = split(id), it = byIdMap[base]; if (!it) return null; const V = VARIANTS[v];
  return { id, base, variant: v, V, rarity: it.rarity, name: (V.name ? V.name + ' ' : '') + it.name }; }
const ITEMS = [];
for (const [r, list] of Object.entries(PETS)) for (const n of list) ITEMS.push({ id: 'pet-' + n, kind: 'pet', name: NICE[n] || n[0].toUpperCase() + n.slice(1), rarity: r });
const byIdMap = Object.fromEntries(ITEMS.map(i => [i.id, i])), byId = byIdMap;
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
  return { coins: Math.max(0, Math.floor(+o.coins || 0)), owned: Array.isArray(o.owned) ? o.owned.filter(valid) : [],
    equip: { pet: valid(eq.pet) ? eq.pet : null } };
};
const save = s => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} try { dispatchEvent(new CustomEvent('grug:gear', { detail: s })); } catch (e) {} return s; };
const earn = (n, why) => { const s = load(); s.coins += Math.max(0, n | 0); save(s); return { coins: s.coins, n, why }; };
const owns = id => load().owned.includes(id);
function equip(id, on) {
  const s = load(); if (!valid(id) || !s.owned.includes(id)) return s;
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
  const { id, rarity, variant: v } = roll(b.id);
  s = load(); const dupe = s.owned.includes(id), back = dupe ? Math.round(b.coins / 2) : 0;
  if (dupe) s.coins += back; else { s.owned.push(id); s.equip.pet = id; }
  save(s); return { id, rarity, variant: v, dupe, back };
}
// one pull's result from a banner, by its odds and the finishes' (nothing paid, nothing saved: pull() and the lobby's other players use it)
function roll(bannerId) {
  const b = BANNERS.find(x => x.id === bannerId) || BANNERS[0], list = chances(b); let r = Math.random() * 100, got = list[list.length - 1];
  for (const c of list) { if (r < c.pc) { got = c; break; } r -= c.pc; }
  const v = rollVariant(); return { id: v === 'normal' ? got.id : got.id + '@' + v, rarity: got.rarity, variant: v };
}
function rollVariant() { let r = Math.random() * 100; for (const [k, V] of Object.entries(VARIANTS)) { if (r < V.pc) return k; r -= V.pc; } return 'normal'; }
addEventListener('storage', e => { if (e.key === KEY) try { dispatchEvent(new CustomEvent('grug:gear', { detail: load() })); } catch (x) {} });
window.GrugGear = { KEY, EARN, RARITY, PETS, ITEMS, BANNERS, VARIANTS, PEARL_PULLS, byId, petInfo, rollVariant, roll, chances, load, save, earn, owns, equip, pull };
})();
