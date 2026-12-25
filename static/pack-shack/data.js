/* ---------- Pack Shack (/pack-shack/): the categories, the makers and the switches. ----------
   Read by the browser (static/pack-shack/shack.js) and by src/minecraft/pack_shack.py, which writes the pages.
   After a change here: python3 src/minecraft/pack_shack.py. How it all fits: src/minecraft/PACK-SHACK.md.

   On grugdigital.com a maker without  ready: true  says "Coming soon" and search engines are told to skip its page. Adding it
   opens its page, its category and the front page. */

/* Only what works is on show (the owner's call, December 24, 2026: with all the "Coming soon" cards people didn't know what to pick).
   false: makers without  ready: true  are on no page, menu or sitemap, and their old addresses go to the nearest page that works.
   true: they are back, as "Coming soon". A maker that gets  ready: true  shows up by itself, whatever this says. */
var SHOW_SOON = false;

var PACK_READY = true;   // the pack builder (the free Minecraft download) works: needed before any maker can be ready

/* The commercial license (the owner's plan, December 24, 2026): $15 once on itch.io, for every
   game file the buyer has made and will make here. Its
   key file makes a new code every hour, and a code opens the game files of the pack being finished.
   ready: the game files really download AND the itch.io page is public. Until then grugdigital.com doesn't offer it. */
var GAME_FILES = { ready: true, price: 15, url: 'https://polysw.itch.io/pack-shack-license', makers: ['tools', 'totem', 'spyglass', 'shields'] };   // a shield's game file is its custom shape, a body of our own

/* Which Minecraft the finished pack is for (the owner's plan, December 24, 2026). Java packs are made for 1.20.1, unless
   the pack holds something that only exists in a later version: then the whole pack moves up to that one.
   format: Java's pack_format for pack.mcmeta. NEEDS: when() gets the pack's things and says whether they need that version. */
var GAME = { java: { v: '1.20.1', format: 15 }, bedrock: { v: '' } };
var NEEDS = [
  { what: 'Wolf armor', when: function (items) { return Object.keys(items).some(function (k) { return k.split('/')[0] === 'wolf-armor'; }); }, java: { v: '1.20.5', format: 32 }, bedrock: { v: '1.20.80' } },
  // 1.20.1 has one kind of wolf, 1.20.5 has nine: a second animal needs one of the new ones (the owner's call)
  { what: 'More than one wolf animal', when: function (items) {
    var code = function (k) { return items[k] && items[k].params ? items[k].params.code : ''; };
    return Object.keys(items).some(function (k) { return /^pets\/wolf_/.test(k) && code(k) !== code('pets/wolf'); });
  }, java: { v: '1.20.5', format: 32 }, bedrock: { v: '1.20.80' } }
];

/* What a finished maker's things are kept under, and what they change in the game: slot(id, ids in the pack) gives the kinds of thing that
   may sit there (t) and the words under its name (by), or null when there is no such place. */
var TOOL_SLOT = function (id) {
  var m = /^(diamond|netherite|iron|golden|stone|wooden)_(sword|pickaxe|axe|shovel|hoe)$/.exec(id), w = id.replace('_', ' ');
  return m && { t: m[2] === 'sword' ? ['sword', 'mace'] : [m[2]], by: w.charAt(0).toUpperCase() + w.slice(1) };   // 1.20.1 has no mace: it takes a sword's place
};
var PET_SLOT = function (id, ids) {
  var coat = /^wolf_(ashen|black|chestnut|rusty|snowy|spotted|striped|woods)$/.exec(id);
  if (coat) return { t: ['wolf'], by: coat[1].charAt(0).toUpperCase() + coat[1].slice(1) + ' wolf' };
  return { wolf: { t: ['wolf'], by: ids.some(function (k) { return /^wolf_/.test(k); }) ? 'Every other wolf' : 'Every wolf' }, collar: { t: ['wear'], by: 'On every wolf' },
    cats: { t: ['cat'], by: 'All eleven coats' }, cries: { t: ['cries'], by: 'Wolf sounds' }, cries_cat: { t: ['cries'], by: 'Cat sounds' } }[id] || null;
};

/* armor: by the piece it takes the place of ('armor/iron_helmet'), and a trim by its number ('armor/trim_4'). The game's trims go by their numbers only (the owner's call, December 24, 2026) */
var ARMOR_SLOT = function (id) {
  var m = /^(leather|copper|chainmail|iron|golden|diamond|netherite|turtle)_(helmet|chestplate|leggings|boots)$/.exec(id), t = /^trim_([1-9]|1[0-8])$/.exec(id);
  if (t) return { t: ['trim'], by: 'Trim ' + t[1] + (t[1] > 16 ? ', from 1.21' : '') };
  if (!m || (m[1] === 'turtle' && m[2] !== 'helmet')) return null;
  return { t: ['armor'], by: m[1] === 'turtle' ? 'Turtle shell' : (m[1] === 'golden' ? 'Gold' : m[1].charAt(0).toUpperCase() + m[1].slice(1)) + ' ' + m[2] + (m[1] === 'copper' ? ', from 1.21.9' : '') };
};

/* the visitor's own horses, in order ('horses/horse_1' to 'horse_7'). The game has seven coats: one horse goes on all of them, more share them out. The horse maker says the same (shows() in src/minecraft/horse-maker/page/items.js) */
var HORSE_SLOT = function (id, ids) {
  var i = ids.filter(function (k) { return /^horse_[1-7]$/.test(k); }).sort().indexOf(id), n = ids.length; if (i < 0) return null; if (n < 2) return { t: ['horse'], by: 'Every horse' };
  var l = ['white', 'creamy', 'chestnut', 'brown', 'black', 'gray', 'dark brown'].filter(function (c, k) { return k % n === i; }), s = l.length > 1 ? l.slice(0, -1).join(', ') + ' and ' + l[l.length - 1] : l[0];
  return { t: ['horse'], by: s.charAt(0).toUpperCase() + s.slice(1) + ' horses' };
};

var PAINTING_SLOT = function (id) {   // the game's paintings, by size. The same list is in src/minecraft/painting-maker/gen/canvases.js
  var size = { '1 x 1': 'kebab aztec alban aztec2 bomb plant wasteland', '1 x 2': 'wanderer graham', '2 x 1': 'pool courbet sea sunset creebet', '2 x 2': 'match bust stage void skull_and_roses wither', '4 x 2': 'fighters', '4 x 3': 'skeleton donkey_kong', '4 x 4': 'pointer pigscene burning_skull' };
  var known = { alban: 'Albanian', aztec2: 'Aztec 2', bomb: 'Target', sea: 'Seaside', skull_and_roses: 'Roses', skeleton: 'Mortal Coil', donkey_kong: 'Kong', burning_skull: 'Skull' };
  if (id === 'back') return { t: ['back'], by: 'Every painting' };
  for (var s in size) if (size[s].split(' ').indexOf(id) >= 0) return { t: ['painting'], by: (known[id] || id.charAt(0).toUpperCase() + id.slice(1)) + ' painting, ' + s };
  return null;
};

/* pic: [file in static/pack-shack/pics/, width, height, what it shows]: real models, made by src/minecraft/pictures/. A maker or
   category without one gets its icon. A category with one maker on show opens that maker, under the maker's own name.
   act: the words under its big card on the front page.
   doors: a maker that needs more than one card on its category's page. go: the part of the maker the card opens. has: which things in the pack it counts */
/* store: false keeps a maker out of the site's one store (/store/, static/pack-shack/store.json by src/minecraft/store_feed.py). Its page and its place in Pack Shack stay */
/* piece: [id, word on its button, brand kit icon, its name in the pack] */

/* the game's sixteen beds, by the color of their wool: 'beds/light_blue'. The 3D bed is only drawn from 1.21.4 on; before that it is the game's own shape with the bed's picture on it */
var BED_SLOT = function (id) {
  return /^(white|orange|magenta|light_blue|yellow|lime|pink|gray|light_gray|cyan|purple|blue|brown|green|red|black)$/.test(id) ? { t: ['bed'], by: id.charAt(0).toUpperCase() + id.slice(1).replace('_', ' ') + ' bed, 3D from 1.21.4' } : null;
};

var CATS = [
  { id: 'held', slug: 'held-items', name: 'Held items', by: 'swords, tools, spyglass', accent: 'blue', icon: ['sword'], pattern: 'weapon', makers: [
    // a finished maker. editor: where its built files are (src/minecraft/tool-maker/). editions: what it can make a pack for.
    // Its things are kept by the game item they replace ('tools/diamond_sword'), so a pack can hold several swords: slot, above
    { id: 'tools', slug: 'swords-and-tools', name: 'Swords and tools', act: ['Make a sword', 'or a pickaxe, axe, shovel, mace or hoe'], icon: ['sword', 'pickaxe'], ready: true, pic: ['tools.webp', 1120, 620, 'A bone shovel, a battle axe, a pink crystal sword, a pickaxe and a gold mace'], editor: '/static/pack-shack/tools/', editions: ['java'], slot: TOOL_SLOT, pieces: [
      ['sword', 'Sword', 'sword', 'Sword'], ['pickaxe', 'Pickaxe', 'pickaxe', 'Pickaxe'], ['axe', 'Axe', 'axe', 'Axe'], ['shovel', 'Shovel', 'shovel', 'Shovel'], ['mace', 'Mace', 'sledgehammer', 'Mace'], ['hoe', 'Hoe', 'sprout', 'Hoe']] },
    { id: 'spyglass', slug: 'spyglass', name: 'Spyglass', icon: ['telescope'], pieces: [['spyglass', 'Spyglass', 'telescope', 'Spyglass']] }] },

  // a door of its own. Guns, bows and crossbows, all of our own shapes (src/minecraft/weapon-maker/). The game has one bow and one crossbow, so a pack holds one of each: weapons/bow and weapons/crossbow. Right from 1.20 on
  { id: 'weapon', slug: 'guns-and-bows', name: 'Guns and bows', by: 'yours replace the bow and crossbow', accent: 'green', icon: ['bow_and_arrow'], pattern: 'spark', makers: [
    { id: 'weapons', slug: 'weapon-maker', name: 'Guns and bows', by: 'yours replace the bow and crossbow', act: ['Make a gun or bow', 'yours replace the bow and crossbow'], icon: ['bow_and_arrow'], ready: true, pic: ['weapons.webp', 1120, 620, 'A red dragon gun, a red bow, a gold revolver, a white blaster and a crossbow with a glowing string'], editor: '/static/pack-shack/weapons/', editions: ['java'], slot: function (id) { return id === 'bow' ? { t: ['weapon'], by: 'Replaces the bow' } : id === 'crossbow' ? { t: ['weapon'], by: 'Replaces the crossbow' } : null; }, pieces: [['weapon', 'Gun or bow', 'bow_and_arrow', 'Gun or bow']] }] },

  // one maker, and a door of its own on the front page (the owner's call, December 24, 2026). The game has one shield, so a pack holds one: shields/shield.
  // Its files are right from 1.20 on, so it needs no later version. In the pack it is a picture on the game's own shape, as a game file it has a custom shape of our own
  { id: 'shield', slug: 'shields', name: 'Shields', by: 'your own shield', accent: 'yellow', icon: ['shield'], pattern: 'metal', makers: [
    { id: 'shields', slug: 'shield-maker', name: 'Shields', by: 'classic, police or road signs', act: ['Make a shield', 'classic, police or road signs'], icon: ['shield'], ready: true, pic: ['shields.webp', 1120, 620, 'A stop sign shield, a blue ice shield and a SWAT shield'], editor: '/static/pack-shack/shields/', editions: ['java'], slot: function (id) { return id === 'shield' ? { t: ['shield'], by: 'The shield' } : null; }, pieces: [['shield', 'Shield', 'shield', 'Shield']] }] },

  // a door of its own too. The game has one flint and steel, so a pack holds one: wands/flint_and_steel. People read "Flint and steel" (the owner's call, December 24, 2026); the code, the ids and the addresses say wand. Right from 1.20 on, and a shape of our own (src/minecraft/wand-maker/)
  { id: 'wand', slug: 'fire-wands', name: 'Flint and steel', by: 'yours replaces Minecraft\'s', accent: 'purple', icon: ['magic_wand'], pattern: 'flame', makers: [
    { id: 'wands', slug: 'wand-maker', name: 'Flint and steel', by: 'yours replaces Minecraft\'s', act: ['Make flint and steel', 'yours replaces Minecraft\'s'], icon: ['magic_wand'], ready: true, pic: ['wands.webp', 1120, 620, 'A candle staff, a dragon claw, a phoenix, a skull with a blue flame and a lotus'], editor: '/static/pack-shack/wands/', editions: ['java'], slot: function (id) { return id === 'flint_and_steel' ? { t: ['wand'], by: 'Flint and steel' } : null; }, pieces: [['wand', 'Flint and steel', 'magic_wand', 'Flint and steel']] }] },

  // totems, compasses and clocks: one door for the two makers, so that the front page keeps its three rows of three. The address stays clocks/
  // The game has one totem of undying, so a pack holds one: totem/totem (src/minecraft/totem-maker/). It is made of the visitor's own character, which it carries with it. Right from 1.20 on. As a game file it is boxes of our own
  // The game has one compass and one clock, so a pack holds one of each: compasses/compass, compasses/clock. The recovery compass shares the compass's model.
  // Right from 1.20.1 on, and shapes of our own, 32 or 64 of them for one that turns (src/minecraft/compass-maker/). In the free pack only, no game files
  { id: 'clock', slug: 'clocks', name: 'Totems and clocks', act: ['Make a totem', 'or a compass or a clock'], by: 'totems, compasses and clocks', accent: 'teal', icon: ['person_body', 'clock'], pattern: 'spiral', pic: ['totems-and-clocks.webp', 1120, 620, 'A golden idol made of a player, a cuckoo clock and a goldfish bowl with a compass'], makers: [
    { id: 'totem', slug: 'totem-maker', name: 'Totems', by: 'you, as your own totem', act: ['Make a totem', 'of your own character'], icon: ['person_body'], ready: true, pic: ['totem.webp', 1120, 620, 'A snow globe, a golden idol and a jack in the box, each made of a player'], editor: '/static/pack-shack/totem/', editions: ['java'], slot: function (id) { return id === 'totem' ? { t: ['totem'], by: 'Totem of undying' } : null; }, pieces: [['totem', 'Totem', 'person_body', 'Totem']] },
    { id: 'compasses', slug: 'compass-and-clock-maker', name: 'Compass and clock', by: 'they turn in 3D', act: ['Make a compass', 'or a clock. They turn in 3D'], icon: ['clock'], ready: true, store: false, pic: ['compasses.webp', 1120, 620, 'A phone with a map and an arrow, a goldfish bowl, a cuckoo clock and a small world with a house'], editor: '/static/pack-shack/compasses/', editions: ['java'], slot: function (id) { return id === 'compass' || id === 'clock' ? { t: [id], by: id === 'clock' ? 'Clock' : 'Compass' } : null; }, pieces: [['compass', 'Compass', 'globe', 'Compass'], ['clock', 'Clock', 'clock', 'Clock']] }] },

  { id: 'worn', slug: 'worn', name: 'Worn', by: 'armor and the pumpkin view', accent: 'lime', icon: ['armor_chestplate'], pattern: 'metal', makers: [
    // painted armor and armor trims, one editor (src/minecraft/armor-maker/). Its files are right from 1.20 on. Pictures on the game's own shapes, so there are no game files of them
    { id: 'armor', slug: 'armor', name: 'Armor', by: 'armor and armor trims', act: ['Make armor', '23 kinds, and your own armor trims'], icon: ['armor_chestplate'], ready: true, pic: ['armor.webp', 1120, 620, 'Three players in armor: a samurai, a duke in a crown and a space marine'], editor: '/static/pack-shack/armor/', editions: ['java'], slot: ARMOR_SLOT, pieces: [['armor', 'Armor', 'armor_chestplate', 'Armor'], ['trim', 'Trim', 'magic_wand', 'Armor trim']] },
    { id: 'pumpkin', slug: 'pumpkin-view', name: 'Carved pumpkin view', icon: ['sprout', 'eye'], pieces: [['view', 'View', 'eye', 'Pumpkin view']] }] },

  // a door of its own beside Armor. The game has one carved pumpkin to wear, so a pack holds one headpiece: headpieces/carved_pumpkin. Right from 1.20 on, and shapes of our own (src/minecraft/headpiece-maker/).
  // It also clears the pumpkin's view, so a "Carved pumpkin view" maker (above, hidden) would write the same file
  { id: 'headpiece', slug: 'headpieces', name: 'Headpieces', by: 'your own carved pumpkin', accent: 'orange', icon: ['armor_helmet'], pattern: 'diamond', makers: [
    { id: 'headpieces', slug: 'headpiece-maker', name: 'Headpieces', by: 'your own carved pumpkin', act: ['Make a headpiece', 'you wear it as a carved pumpkin'], icon: ['armor_helmet'], ready: true, pic: ['headpieces.webp', 1120, 620, 'A purple wizard hat, a space helmet, a green dragon, a red samurai helmet and a crown'], editor: '/static/pack-shack/headpieces/', editions: ['java'], slot: function (id) { return id === 'carved_pumpkin' ? { t: ['headpiece'], by: 'Carved pumpkin' } : null; }, pieces: [['headpiece', 'Headpiece', 'armor_helmet', 'Headpiece']] }] },

  { id: 'animals', slug: 'animals', name: 'Animals', act: ['Make a pet', 'or cats, horses and their armor'], by: 'pets, cats, horses and armor', accent: 'teal', icon: ['paw_print'], pattern: 'voronoi', pic: ['animals.webp', 1000, 620, 'A fox, a panda, a tiger and a pink axolotl'], makers: [
    // pets and wolf armor are one editor (src/minecraft/pet-maker/). They are pictures on the game's own shapes, so there are no game files of them.
    // first: when this one is taken out, the next animal takes its place
    { id: 'pets', slug: 'pets', name: 'Pets', icon: ['cat', 'dog'], ready: true, editor: '/static/pack-shack/pets/', editions: ['java'], slot: PET_SLOT, first: 'wolf', pic: ['pets.webp', 800, 460, 'A zebra, a frog and a red panda'], doors: [
      { name: 'Pets', by: 'turn your wolf into 26 animals', has: '^pets/(?!cat|cries_cat)' },
      { name: 'Cats', by: 'new coats for every cat', go: '#all-cats', has: '^pets/(cat|cries_cat)', pic: ['cats.webp', 800, 460, 'A calico, a Siamese and an orange tabby cat'] }], pieces: [
      ['wolf', 'Wolf pets', 'dog', 'Wolf pet'], ['cat', 'Cats', 'cat', 'Cats'], ['wear', 'Accessories', 'shirt', 'Accessories'], ['cries', 'Cries', 'speaker', 'New cries']] },
    { id: 'wolf-armor', slug: 'wolf-armor', name: 'Wolf armor', by: 'eight designs, ten colors', icon: ['dog', 'shield'], ready: true, pic: ['wolf-armor.webp', 800, 460, 'A fox in red armor and a tiger in gold armor'], editor: '/static/pack-shack/pets/', editions: ['java'], slot: function (id) { return id === 'wolf_armor' ? { t: ['wolf-armor'], by: 'Wolf armor' } : null; }, pieces: [['wolf-armor', 'Wolf armor', 'shield', 'Wolf armor']] },
    // horses (src/minecraft/horse-maker/), up to seven, with foals, donkeys and mules. Right from 1.20 on. Pictures on the game's own shape, so there are no game files of them. They stand still (the owner's call)
    { id: 'horses', slug: 'horses', name: 'Horses', by: 'galaxy, lava, zebra and real coats', icon: ['chess_knight'], ready: true, pic: ['horses.webp', 800, 460, 'A purple galaxy horse and a black and orange lava horse'], editor: '/static/pack-shack/horses/', editions: ['java'], slot: HORSE_SLOT, pieces: [['horse', 'Horse', 'chess_knight', 'Horse']] },
    // painted horse armor (src/minecraft/horse-armor-maker/), kept by the one it takes the place of ('horse-armor/iron'). Right from 1.20.1 on. Pictures on the game's own shape, so there are no game files of them.
    // The wolf armor that goes with one is kept as the wolf armor maker's own thing, wolf-armor/wolf_armor
    { id: 'horse-armor', slug: 'horse-armor', name: 'Horse armor', by: '30 designs, 20 colors', icon: ['chess_knight', 'shield'], ready: true, pic: ['horse-armor.webp', 800, 460, 'A horse in black and orange dragon armor and a horse in gold armor'], editor: '/static/pack-shack/horse-armor/', editions: ['java'], slot: function (id) { return /^(leather|iron|gold|diamond)$/.test(id) ? { t: ['horse-armor'], by: id.charAt(0).toUpperCase() + id.slice(1) + ' horse armor' } : null; }, pieces: [['horse-armor', 'Horse armor', 'chess_knight', 'Horse armor']] }] },

  { id: 'home', slug: 'home', name: 'Home', act: ['Make a bed', 'or paintings and shulker boxes'], by: 'beds, paintings and shulker boxes', accent: 'pink', icon: ['house'], pattern: 'tile', pic: ['home.webp', 1120, 620, 'A red and gold bed with a canopy, a framed autumn forest and a gold chest as a shulker box'], makers: [
    // src/minecraft/painting-maker/. Kept by the game's painting they take the place of ('paintings/kebab'), and paintings/back: the one back all of them share
    { id: 'paintings', slug: 'paintings', name: 'Paintings', by: 'your pictures in your own frames', act: ['Make a painting', 'your own pictures, in your own frames'], icon: ['image'], ready: true, pic: ['paintings.webp', 1120, 620, 'A framed laundromat, a framed orc and a framed autumn forest'], editor: '/static/pack-shack/paintings/', editions: ['java'], slot: PAINTING_SLOT, pieces: [['painting', 'Painting', 'image', 'Painting'], ['back', 'Back and sides', 'image', 'Back and sides']] },
    // src/minecraft/bed-maker/. Kept by the game's bed they take the place of. Right from 1.20.1 on. A shape of our own, but free pack only for now, so not in GAME_FILES
    { id: 'beds', slug: 'beds', name: 'Beds', by: 'your own 3D beds', act: ['Make a bed', 'your own, in 3D'], icon: ['moon'], ready: true, pic: ['beds.webp', 1120, 620, 'A green bed with a teal and gold blanket, a sailor bed with an anchor and a pink candy bed'], editor: '/static/pack-shack/beds/', editions: ['java'], slot: BED_SLOT, pieces: [['bed', 'Bed', 'moon', 'Bed']] },
    // painted shulker boxes (src/minecraft/shulker-maker/). The game has seventeen, and a pack holds one set of them: shulkers/shulker_box. Right from 1.20 on. Pictures on the game's own shape, so there are no game files of them
    { id: 'shulkers', slug: 'shulker-boxes', name: 'Shulker boxes', by: 'chests, barrels, cakes, radios', act: ['Make a shulker box', 'chests, barrels, cakes, radios'], icon: ['box'], ready: true, pic: ['shulkers.webp', 1120, 620, 'Shulker boxes made to look like a treasure chest, a cake, a radio, a present and a barrel'], editor: '/static/pack-shack/shulkers/', editions: ['java'], slot: function (id) { return id === 'shulker_box' ? { t: ['shulker'], by: 'All 17 shulker boxes' } : null; }, pieces: [['shulker', 'Shulker boxes', 'box', 'Shulker boxes']] }] },

  { id: 'sound', slug: 'sound', name: 'Sound', by: 'music discs and game sounds', accent: 'pink', icon: ['note_double'], pattern: 'wave', makers: [
    { id: 'discs', slug: 'music-discs', name: 'Music discs', icon: ['note'], sound: true, pieces: [1, 2, 3, 4].map(function (n) { return ['disc-' + n, 'Disc ' + n, 'note', 'Music disc ' + n]; }) },
    { id: 'sounds', slug: 'game-sounds', name: 'Game sounds', icon: ['speaker'], sound: true, pieces: [
      ['door', 'Door', 'door', 'Door sound'], ['chest', 'Chest', 'chest', 'Chest sound'], ['rain', 'Rain', 'rain', 'Rain sound'], ['steps', 'Footsteps', 'footsteps', 'Footsteps sound']] }] }
];

/* Stand-ins for the designs a maker will offer: four of the kit's own pixel patterns, and the kit's colours. */
var DESIGNS = [['star', 'Star'], ['flame', 'Flame'], ['spiral', 'Spiral'], ['mosaic', 'Mosaic']];
var SOUNDS = ['One', 'Two', 'Three', 'Four'];
var COLOURS = ['blue', 'purple', 'pink', 'orange', 'yellow', 'lime', 'teal', 'ink'];
