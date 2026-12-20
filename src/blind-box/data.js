/* =====================================================================
   BLIND BOX SIMULATOR: the game's data (src/blind-box/data.js; build.py puts it in the page). December 2026, v3.
   Every piece is rolled live by the Grug Accessory Generator (/agents/accessories/gen.js, GrugAccessories.piece) from its
   own seed, so no two are the same. On top of the seed, a piece has TRAITS, each rolled from a weighted list:
     kind, shape, colour (a named palette), pattern, finish, size
   A trait's rarity is how often it rolls (its weight against the others in its list). A piece's rarity is all of them
   together: the chance of that exact mix (the product), sorted into six tiers by how rare the mix is (TIER_Q). So a piece
   can tell you WHY it is rare: "Heart shape, 1 in 40 · Aurora colour, 1 in 160 · Holo finish, 1 in 30".
   ===================================================================== */
const BB = (() => {
'use strict';
// the six tiers: brand accents (white, green, blue, purple, yellow, pink). TIER_Q: the share of pieces from a plain box that
// are at least this rare (worked out from the weights by sampling, at start)
const TIERS = [
  { id: 'common', label: 'Common', hex: '#FFFFFF', rgb: [1, 1, 1], acc: 'ink' },
  { id: 'uncommon', label: 'Uncommon', hex: '#5FD38A', rgb: [0.37, 0.83, 0.54], acc: 'green' },
  { id: 'rare', label: 'Rare', hex: '#8AA8FF', rgb: [0.54, 0.66, 1], acc: 'blue' },
  { id: 'epic', label: 'Epic', hex: '#B48CFF', rgb: [0.7, 0.55, 1], acc: 'purple' },
  { id: 'legendary', label: 'Legendary', hex: '#FFC833', rgb: [1, 0.78, 0.2], acc: 'yellow' },
  { id: 'mythic', label: 'Mythic', hex: '#FF8FC2', rgb: [1, 0.56, 0.76], acc: 'pink' },
];
const TIER_Q = [1, 0.45, 0.2, 0.08, 0.025, 0.005];   // 55% common, 25% uncommon, 12% rare, 5.5% epic, 2% legendary, 0.5% mythic

/* ---- the traits. Each entry: [key, label, weight, the generator's design keys]; the bigger the weight, the more common ---- */
const KINDS = [['eyewear', 'Glasses', 10], ['sound', 'Headphones', 9], ['purses', 'Bag', 8], ['back', 'Sword', 4]];
const SHAPES = {
  eyewear: [['round', 'Round', 10], ['oval', 'Oval', 10], ['rect', 'Rectangle', 10], ['square', 'Square', 8], ['aviator', 'Aviator', 6], ['cateye', 'Cat-eye', 6], ['trap', 'Trapezoid', 5], ['hex', 'Hexagon', 4], ['octa', 'Octagon', 3], ['visor', 'Visor', 3], ['heart', 'Heart', 1.4], ['star', 'Star', 0.7], ['cat', 'Kitty', 0.5]].map(s => [s[0], s[1], s[2], { shape: s[0] }]),
  sound: [['over', 'Headphones', 10, { kind: 'over', top: 'none' }], ['muffs', 'Earmuffs', 6, { kind: 'muffs', top: 'none' }], ['bow', 'Bow headphones', 2.5, { kind: 'over', top: 'bow' }], ['cat', 'Cat-ear headphones', 1.8, { kind: 'over', top: 'cat' }], ['bear', 'Bear-ear earmuffs', 1.4, { kind: 'muffs', top: 'bear' }], ['bunny', 'Bunny-ear headphones', 0.9, { kind: 'over', top: 'bunny' }], ['devil', 'Devil-horn headphones', 0.5, { kind: 'over', top: 'devil' }]],
  purses: [['satchel', 'Satchel', 10], ['tote', 'Tote', 8], ['bucket', 'Bucket bag', 6], ['round', 'Moon bag', 5], ['clutch', 'Clutch', 4], ['heart', 'Heart bag', 1.2]].map(s => [s[0], s[1], s[2], { shape: s[0] }]),
  back: [['back1', 'Sword', 10, { kind: 'back1' }], ['back2', 'Twin swords', 3.5, { kind: 'back2' }]],
};
const PATTERNS = {   // 'P': a pattern from the generator's pattern pack, picked by the piece's seed
  eyewear: [['solid', 'Solid', 10, { pattern: 'solid' }], ['two', 'Two-tone', 4, { pattern: 'two' }], ['fade', 'Fade', 3, { pattern: 'fade' }], ['tortoise', 'Tortoiseshell', 1.2, { pattern: 'tortoise' }]],
  sound: [['plain', 'Plain', 10, { cupPat: -1, bandPat: -1 }], ['print', 'Printed cups', 3, { cupPat: 'P', bandPat: -1 }], ['allover', 'All-over print', 1, { cupPat: 'P', bandPat: 'P' }]],
  purses: [['solid', 'Solid', 10], ['dots', 'Polka dots', 5], ['stripes', 'Stripes', 5], ['gingham', 'Gingham', 4], ['checks', 'Checks', 4], ['quilt', 'Quilted', 3], ['print', 'Print', 1.5]].map(s => [s[0], s[1], s[2], { pattern: s[0] }]),
  back: [['plain', 'Plain', 10, { sheathPat: -1, gripPat: -1, bladePat: -1 }], ['grip', 'Wrapped grip', 3, { gripPat: 'P' }], ['engraved', 'Engraved', 1.2, { sheathPat: 'P', gripPat: 'P' }]],
};
// colours: named palettes, given to the generator as the piece's theme (cols: main, second, light, dark, accent; metal)
const PALETTES = [
  ['meadow', 'Meadow', 10, ['#7fca5c', '#3f8a3a', '#e8f5d0', '#24412a', '#f5d21f'], ['#c8ccd2']],
  ['sky', 'Sky', 10, ['#8ac7ff', '#2f6fd6', '#eef6ff', '#1b2a55', '#ffffff'], ['#c8ccd2']],
  ['berry', 'Berry', 10, ['#ff8fc2', '#d83e7a', '#fff0f6', '#5a1838', '#ffd1e3'], ['#d4af37']],
  ['sunny', 'Sunny', 10, ['#ffc833', '#ef7a23', '#fff6d6', '#6b4428', '#ffffff'], ['#d4af37']],
  ['lagoon', 'Lagoon', 10, ['#4fd8c4', '#14a3a0', '#e6fbf7', '#0a4a46', '#ffffff'], ['#c8ccd2']],
  ['plum', 'Plum', 9, ['#9a6ee8', '#5a2fa8', '#f1e8ff', '#2a1450', '#ffd1e3'], ['#c8ccd2']],
  ['cocoa', 'Cocoa', 8, ['#a66a3f', '#6b4428', '#f3e2cf', '#2e1c12', '#f5d21f'], ['#d4af37']],
  ['snow', 'Snow', 8, ['#f4f6f8', '#c8ccd2', '#ffffff', '#5b5d67', '#8ac7ff'], ['#c8ccd2']],
  ['coral', 'Coral Reef', 5, ['#ff7a6b', '#4fd8c4', '#fff1e6', '#1b2a55', '#ffc833'], ['#d4af37']],
  ['mint', 'Mint Cream', 5, ['#9df2c6', '#fff6f2', '#ffffff', '#3a7a5a', '#ff8fc2'], ['#c8ccd2']],
  ['lavender', 'Lavender Fog', 5, ['#c9b3f2', '#8a7ab8', '#f6f0ff', '#3a3458', '#ffffff'], ['#c8ccd2']],
  ['ember', 'Ember', 4, ['#ef5023', '#ffc833', '#ffe8c2', '#3a1a10', '#ff8fc2'], ['#d4af37']],
  ['midnight', 'Midnight', 2, ['#1b2a55', '#3a3b80', '#8ac7ff', '#0b0f22', '#ffffff'], ['#c8ccd2']],
  ['rosegold', 'Rose Gold', 2, ['#f2b8a8', '#d98c7a', '#fff1ec', '#7a4a40', '#ffffff'], ['#e8a890']],
  ['moss', 'Enchanted Moss', 1.8, ['#4f7a3a', '#9be338', '#d8f0b8', '#1a2410', '#c98a2b'], ['#c98a2b']],
  ['aurora', 'Aurora', 0.7, ['#4fd8c4', '#b48cff', '#ff8fc2', '#1b2a55', '#9be338'], ['#c8ccd2']],
  ['obsidian', 'Obsidian', 0.6, ['#16161a', '#3a3b40', '#d4af37', '#000000', '#8a1c2b'], ['#d4af37']],
  ['pearl', 'Pearl', 0.25, ['#fff6f2', '#f2e8ff', '#e6fbf7', '#c8b8d8', '#ffd1e3'], ['#e8e0f0']],
  ['dragon', 'Dragonfire', 0.2, ['#c41e1e', '#ffc833', '#ff7a23', '#1a0808', '#16161a'], ['#d4af37']],
  ['starlight', 'Starlight', 0.06, ['#0b0f22', '#ff8fc2', '#8aa8ff', '#ffffff', '#ffc833'], ['#e8e0f0']],
].map(p => ({ id: p[0], label: p[1], w: p[2], cols: p[3], metal: p[4] }));
// finishes: done by the game on the piece's picture (and how it is drawn)
const FINISHES = [['plain', 'Plain', 60], ['pastel', 'Pastel', 10], ['frost', 'Frost', 7], ['chrome', 'Chrome', 6], ['neon', 'Neon', 5], ['glitter', 'Glitter', 3.5], ['holo', 'Holo', 2.5], ['gold', 'Gold', 1], ['prism', 'Prismatic', 0.25]];
const SIZES = [['normal', 'Regular', 90, 1], ['giant', 'Giant', 6, 1.45], ['mini', 'Mini', 4, 0.72]];

/* ---- boxes: ROLL is free. A roll gives a box of a tier (its own odds, better with Box Luck), with a seeded name and
   colours; the tier's boost leans every trait list towards its rare end. ---- */
const BOX_TIERS = [['wood', 'Wooden Box', 60, 1, '#B07A45'], ['silver', 'Silver Box', 25, 1.7, '#C8CCD2'], ['gold', 'Golden Box', 10, 2.6, '#FFC833'], ['royal', 'Royal Box', 4, 3.8, '#6C00FF'], ['dragon', 'Dragon Box', 1, 5.5, '#EF5023']];
const BOX_ADJ = ['Moonlit', 'Gilded', 'Enchanted', 'Whispering', 'Starlit', 'Crystal', 'Royal', 'Mossy', 'Ember', 'Frosted', 'Velvet', 'Twilight', 'Sunlit', 'Dragon', 'Fairy', 'Wizard’s', 'Ancient', 'Hidden', 'Silver', 'Golden', 'Misty', 'Thistle', 'Lantern', 'Clockwork'];
const BOX_NOUN = ['Grove', 'Vault', 'Hoard', 'Market', 'Garden', 'Tower', 'Chest', 'Bazaar', 'Cellar', 'Library', 'Meadow', 'Harbor', 'Attic', 'Orchard', 'Keep', 'Atelier', 'Bloom', 'Hollow', 'Spire', 'Parlor'];
const BOX_ICON = ['star', 'gem', 'cat', 'magic_wand', 'trophy', 'gift', 'box', 'stars'];

/* ---- upgrades: what coins are for. Each has 10 levels; cost: base × grow^level ---- */
const UPGRADES = [
  { id: 'boxluck', label: 'Box Luck', icon: 'box', base: 60, grow: 1.75, what: 'Better boxes' },
  { id: 'luck', label: 'Lucky Rolls', icon: 'stars', base: 90, grow: 1.8, what: 'Rarer everything' },
  { id: 'fin', label: 'Shiny Finishes', icon: 'magic_wand', base: 70, grow: 1.7, what: 'Holo, gold, prismatic' },
  { id: 'pal', label: 'Rare Colours', icon: 'gem', base: 70, grow: 1.7, what: 'Aurora, pearl, starlight' },
  { id: 'pat', label: 'Fancy Patterns', icon: 'star', base: 50, grow: 1.65, what: 'Prints and engravings' },
  { id: 'shape', label: 'Odd Shapes', icon: 'cat', base: 50, grow: 1.65, what: 'Hearts, stars, kitties' },
  { id: 'size', label: 'Giants & Minis', icon: 'trophy', base: 40, grow: 1.6, what: 'Bigger and smaller' },
  { id: 'shelves', label: 'More Shelves', icon: 'shop', base: 80, grow: 1.55, what: 'Room to sell more' },
  { id: 'crowd', label: 'More Customers', icon: 'coins', base: 100, grow: 1.7, what: 'They come sooner' },
];
const MAX_LEVEL = 10;

// coins: only from selling. Never real money.
const PRICE = {
  sell: [10, 25, 60, 150, 400, 1200],   // what a customer pays for a piece, by tier
  shelves0: 3, shelvesMax: 12,          // shelves open at the start; all of them
};
const CUSTOMER_GAP = l => 7 * Math.pow(0.8, l);   // seconds between customers, by the More Customers level
// the townsfolk (the template's strollers): their names over their heads
const TOWNSFOLK = ['Old Brom', 'Squire Tilly', 'Mira', 'Sir Pippin', 'Gwen', 'Tobias', 'Nell', 'Bart', 'Rosie', 'Fennick', 'Odo', 'Willa', 'Hugo', 'Ivy', 'Barnaby', 'Maud'];

/* THE TOWN (x runs east, z south; feet at y = 16), seen from above, the camera looking north. Your shop is the middle of the
   market square: a row of shelves along a timber wall. North: the castle. West: the tavern. East: the forge and stalls.
   South: the well and the cottages. Walls round the square's places are three blocks high, nothing has a roof. */
const L = {
  spawn: [0.5, 1.5],
  shelves: { z: -7, x0: -11, step: 2, n: 12 },   // pedestals at x = x0 + i * step, z; customers stand south of them
  square: { x0: -17, x1: 17, z0: -12, z1: 13 },
};

/* THE TOWNS: your shop moves on as you grow. Each is its own small world round the same market square (zones/NN-id.js
   builds it; the shelves, the counter and the routes are the same everywhere). Unlocked with coins, in order; you can go
   back to any you've opened. mult: what pieces sell for there; crowd: customers come that much sooner.
   shelf: the open and the locked pedestal's blocks. posters: [word, colour, icon, x, y, z, yaw] signs on the town's
   buildings. sky: 'day', 'sunset' or 'night' (the engine's three). */
const TOWNS = [
  { id: 'market', name: 'Market Town', price: 0, sky: 'sunset', shelf: ['spruce_planks', 'cobblestone'], tag: 'Where it all starts',
    posters: [['Tavern', '#FFC833', 'star', -20.97, 3.7, 3.5, -Math.PI / 2], ['Forge', '#EF5023', 'magic_wand', 21.97, 3.7, -4.5, Math.PI / 2]] },
  { id: 'forum', name: 'Roman Forum', price: 1500, sky: 'day', shelf: ['white_marble', 'light_stone'], tag: 'Marble, columns, a crowd with coin' },
  { id: 'grove', name: 'Mushroom Grove', price: 5000, sky: 'night', shelf: ['moss', 'mossy_cobblestone'], tag: 'Glowing caps under the stars' },
  { id: 'bazaar', name: 'Desert Bazaar', price: 12000, sky: 'sunset', shelf: ['cut_sandstone', 'sandstone'], tag: 'Tents, palms and spice' },
  { id: 'harbor', name: 'Frost Harbor', price: 25000, sky: 'day', shelf: ['spruce_planks', 'snow_block'], tag: 'Snow, ships and warm lamps' },
  { id: 'spire', name: "Wizard's Spire", price: 50000, sky: 'night', shelf: ['bb_purple', 'stone_bricks'], tag: 'Magic in every stone' },
  { id: 'cove', name: 'Pirate Cove', price: 90000, sky: 'sunset', shelf: ['dark_oak_planks', 'sand'], tag: 'Treasure on the tide' },
  { id: 'shrine', name: 'Blossom Shrine', price: 150000, sky: 'day', shelf: ['rose_marble', 'polished_andesite'], tag: 'Petals on the wind' },
  { id: 'caverns', name: 'Crystal Caverns', price: 250000, sky: 'night', shelf: ['sea_lantern', 'cliff'], tag: 'Gems that light the dark' },
  { id: 'clouds', name: 'Cloud Kingdom', price: 400000, sky: 'day', shelf: ['gold_block', 'quartz_pillar'], tag: 'A golden town above the sky' },
].map((t, i) => Object.assign({ i, mult: 1 + i * 0.5, crowd: Math.pow(0.9, i), posters: [] }, t));
// the town you're in: ?town=<id or number> in the address (for testing), else the one saved in this browser
function townNow() {
  let k = new URLSearchParams(location.search).get('town');
  if (k == null) try { const s = JSON.parse(localStorage.getItem('grug.blindbox.v4')); k = s && s.town; } catch (e) {}
  const t = TOWNS.find(t => t.id === k) || TOWNS[+k] || TOWNS[0]; return t;
}
const TOWN = townNow();
return { TOWNS, TOWN, TIERS, TIER_Q, KINDS, SHAPES, PATTERNS, PALETTES, FINISHES, SIZES, BOX_TIERS, BOX_ADJ, BOX_NOUN, BOX_ICON, UPGRADES, MAX_LEVEL, PRICE, CUSTOMER_GAP, TOWNSFOLK, L };
})();
