/* =====================================================================
   BLIND BOX SIMULATOR: the game's data (series, pieces, prices, the island's layout). Read by MAP (the island) and PLAY (the game).
   Written in src/blind-box/data.js; build.py puts it in the page. December 2026.
   ===================================================================== */
const BB = (() => {
'use strict';
// four series of 12: pieces 0-8 common, 9-10 rare, 11 the secret (a golden one). Each series owns one brand accent.
const SERIES = [
  { id: 'ocean', name: 'Deep Sea', acc: 'teal', hex: '#4FD8C4', on: '#1F1A17', deep: '#0A7065', rgb: [0.31, 0.85, 0.77] },
  { id: 'sweet', name: 'Sweet Shop', acc: 'pink', hex: '#FF8FC2', on: '#1F1A17', deep: '#A43F70', rgb: [1, 0.56, 0.76] },
  { id: 'night', name: 'Night Owl', acc: 'purple', hex: '#6C00FF', on: '#FFFFFF', deep: '#6C00FF', rgb: [0.55, 0.3, 1] },
  { id: 'snow', name: 'Snow Day', acc: 'blue', hex: '#2F4BE0', on: '#FFFFFF', deep: '#2F4BE0', rgb: [0.35, 0.5, 1] },
];
const NAMES = {
  ocean: ['Kitty Wave Specs', 'Splash Shades', 'Navy Diver Cans', 'Sea Glass Headphones', 'Bubble Shades', 'Lagoon Crossbody', 'Anchor Satchel', 'Coral Twin Blades', 'Tide Greatsword', 'Deep Dive Goggles', 'Kraken Earmuffs', 'Golden Sea Bear Cans'],
  sweet: ['Blueberry Specs', 'Lemon Drop Headphones', 'Gumball Shades', 'Lilac Taffy Cans', 'Bubblegum Bag', 'Candy Lens Glasses', 'Mint Chip Shades', 'Mint Cookie Cans', 'Grape Gummy Tote', 'Cocoa Teddy Cans', 'Strawberry Twin Blades', 'Golden Caramel Headset'],
  night: ['Midnight Goggle Shades', 'Moonbeam Over-Ears', 'Starfall Swords', 'Dusk Duo Shades', 'Owl Print Headphones', 'Night Visor Shades', 'Silver Moon Cans', 'Plum Shopper', 'Shadow Greatsword', 'Froggy Night Headset', 'Owl Eye Goggles', 'Golden Moon Blade'],
  snow: ['Pine Frame Glasses', 'Candy Cane Cans', 'Sunny Snow Shades', 'Evergreen Ear Warmers', 'Frosty Aviators', 'Gingerbread Satchel', 'Icicle Shades', 'Cranberry Tote', 'Snowflake Swords', 'Snow Bunny Cans', 'Holly Jolly Cans', 'Golden Gift Bag'],
};
const rarityOf = i => i === 11 ? 'secret' : i >= 9 ? 'rare' : 'common';
// the odds shown on every box, in percent; pity: a rare or better at least every PITY_RARE boxes of a series, the secret by box PITY_SECRET
const ODDS = { common: 80, rare: 17, secret: 3 }, PITY_RARE = 10, PITY_SECRET = 40;
const RAR = {   // how each rarity looks: its word, its colour (brand accents: white, purple glow, yellow)
  common: { label: 'Common', hex: '#FFFFFF', rgb: [1, 1, 1] },
  rare: { label: 'Rare', hex: '#B48CFF', rgb: [0.7, 0.55, 1] },
  secret: { label: 'Secret', hex: '#FFC833', rgb: [1, 0.78, 0.2] },
};
// coins: what things cost and pay. Coins come only from play: there is no way to buy them, and boxes never cost real money.
const PRICE = {
  start: 300,        // coins a new player starts with (3 boxes)
  box: 100,          // one box at the Box Bar
  dupe: 30,          // a piece you already had pays this back
  complete: 500,     // finishing a series, once
  crate: 120,        // stocking a shop table: 6 boxes, wholesale
  crateN: 6,
  sell: 40,          // what a customer pays for one box (6 sold: 240, so a table doubles its coins)
  tables: [0, 300, 700, 1500],   // unlocking each shop table (the first is open)
  sign: [250, 700, 1800],        // the shop sign's upgrades: each brings customers sooner
  charm: 5,          // coins for each charm caught in Charm Rain
};
const CUSTOMER_GAP = [14, 10, 7, 5];   // seconds between customers, by sign level
const RAIN_SECONDS = 30;

/* THE ISLAND (x runs east, z south; feet stand at y = 16). Each zone has its own place, so one thing is on screen at a time. */
const L = {
  spawn: [0.5, 23.5],
  plaza: [0, 20],
  gift: { x: 7, z: 20 },                                       // the daily free box, on a plinth at the plaza's east edge
  bar: { x0: -11, x1: 11, z0: -16, z1: -4, towers: [-7.5, -2.5, 2.5, 7.5], tz: -13, counter: -9, stand: -6.6 },
  hall: { x0: -40, x1: -17, z0: -14, z1: 6, units: [[-39, 'n'], [-27, 'n'], [-39, 's'], [-27, 's']] },   // shelf units: their west end and wall
  shop: { x0: 17, x1: 40, z0: -14, z1: 6, tables: [[22, -10, 's'], [30, -10, 's'], [22, -1, 'n'], [30, -1, 'n']], till: [36, -4], door: -3.5, board: [20, -14] },
  rain: { x0: -34, x1: -18, z0: 18, z1: 34, pad: [-20, 26] },
};
return { SERIES, NAMES, rarityOf, ODDS, PITY_RARE, PITY_SECRET, RAR, PRICE, CUSTOMER_GAP, RAIN_SECONDS, L };
})();
