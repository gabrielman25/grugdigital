/* =====================================================================
   BLIND BOX SIMULATOR: the game's data (src/blind-box/data.js; build.py puts it in the page). December 2026, v2.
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

/* ---- boxes: made from a seed (a name, colours, what they favour). Plain ones change every day, deluxe every six hours,
   limited every two (with a countdown). Each shows the six pieces its next open can give: you get one of the six,
   each 1 in 6, and the six are rolled again. boost: how much more the rare end of every trait list weighs. ---- */
const BOXES = { plain: { n: 4, price: 100, every: 24 * 3600e3, boost: 1 }, deluxe: { n: 2, price: 260, every: 6 * 3600e3, boost: 2.5 }, limited: { n: 2, price: 600, every: 2 * 3600e3, boost: 6 } };
const BOX_ADJ = ['Moonlit', 'Gilded', 'Enchanted', 'Whispering', 'Starlit', 'Crystal', 'Royal', 'Mossy', 'Ember', 'Frosted', 'Velvet', 'Twilight', 'Sunlit', 'Dragon', 'Fairy', 'Wizard’s', 'Ancient', 'Hidden', 'Silver', 'Golden', 'Misty', 'Thistle', 'Lantern', 'Clockwork'];
const BOX_NOUN = ['Grove', 'Vault', 'Hoard', 'Market', 'Garden', 'Tower', 'Chest', 'Bazaar', 'Cellar', 'Library', 'Meadow', 'Harbor', 'Attic', 'Orchard', 'Keep', 'Atelier', 'Bloom', 'Hollow', 'Spire', 'Parlor'];
const BOX_ICON = ['star', 'gem', 'cat', 'magic_wand', 'trophy', 'gift', 'box', 'stars'];

// coins: what things cost and pay. Coins come only from play: never real money.
const PRICE = {
  start: 400,
  sell: [12, 25, 60, 150, 400, 1200],   // selling a piece, by tier
  crate: 120, crateN: 6, sellBox: 40,     // My Stall: stocking a table (6 boxes), what a customer pays for one
  tables: [0, 300, 700, 1500], sign: [250, 700, 1800],
  charm: 5,
};
const CUSTOMER_GAP = [14, 10, 7, 5];
const RAIN_SECONDS = 30;

/* THE TOWN (x runs east, z south; feet at y = 16). Top-down: the camera looks north, so every back wall is a north wall.
   Walls are three blocks high at most and nothing has a roof, so everything reads from above. */
const L = {
  spawn: [0.5, 12.5],
  fountain: [0, 0],
  gift: { x: 6, z: 8 },
  shop: { x0: -18, x1: 18, z0: -46, z1: -24, stands: [[-12, -32], [-6, -35], [0, -36], [6, -35], [12, -32]] },   // the Box Shop square; stands: podiums
  gallery: { x0: -54, x1: -26, z0: -16, z1: 12, podiums: [[-48, 4], [-43, 4], [-38, 4], [-33, 4], [-48, -3], [-43, -3], [-38, -3], [-33, -3]], desk: [-40, 9] },
  stall: { x0: 26, x1: 54, z0: -16, z1: 12, tables: [[33, -6, 's'], [44, -6, 's'], [33, 4, 'n'], [44, 4, 'n']], till: [50, 0], board: [30, -15] },
  rain: { x0: -44, x1: -26, z0: 20, z1: 38, pad: [-28, 29] },
};
const ZONES = [   // the buttons that take you there
  { id: 'shop', label: 'Boxes', icon: 'shop', to: [0.5, -33.4, 0] },   // in front of the middle stand: the shop opens
  { id: 'gallery', label: 'Gallery', icon: 'star', to: [-39.5, 15.5, 0] },
  { id: 'stall', label: 'My Stall', icon: 'coins', to: [40.5, 13.5, 0] },
  { id: 'rain', label: 'Charm Rain', icon: 'gem', to: [-23.5, 29.5, Math.PI / 2] },
  { id: 'gift', label: 'Gift', icon: 'gift', to: [3.5, 8.5, -Math.PI / 2] },
];
return { TIERS, TIER_Q, KINDS, SHAPES, PATTERNS, PALETTES, FINISHES, SIZES, BOXES, BOX_ADJ, BOX_NOUN, BOX_ICON, PRICE, CUSTOMER_GAP, RAIN_SECONDS, L, ZONES };
})();
