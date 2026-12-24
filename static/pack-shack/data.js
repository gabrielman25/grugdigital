/* ---------- Pack Shack (/pack-shack/): the categories, the makers and the switches. ----------
   Read by the browser (static/pack-shack/shack.js) and by src/minecraft/pack_shack.py, which writes the pages.
   After a change here: python3 src/minecraft/pack_shack.py. How it all fits: src/minecraft/PACK-SHACK.md.

   On grugdigital.com a maker without  ready: true  says "Coming soon" and search engines are told to skip its page. Adding it
   opens its page, its category and the front page. */

var PACK_READY = true;   // the pack builder (the free Minecraft download) works: needed before any maker can be ready

/* The commercial license (the owner's plan, December 24, 2026): $15 once on itch.io, for every
   game file the buyer has made and will make here. Its
   key file makes a new code every hour, and a code opens the game files of the pack being finished.
   ready: the game files really download AND the itch.io page is public. Until then grugdigital.com doesn't offer it. */
var GAME_FILES = { ready: false, price: 15, url: 'https://polysw.itch.io/pack-shack-license', makers: ['tools', 'totem', 'spyglass'] };

/* Which Minecraft the finished pack is for (the owner's plan, December 24, 2026). Java packs are made for 1.20.1, unless
   the pack holds something that only exists in a later version: then the whole pack moves up to that one.
   format: Java's pack_format for pack.mcmeta. NEEDS goes by the maker's id. */
var GAME = { java: { v: '1.20.1', format: 15 }, bedrock: { v: '' } };
var NEEDS = { 'wolf-armor': { what: 'Wolf armor', java: { v: '1.20.5', format: 32 }, bedrock: { v: '1.20.80' } } };

/* piece: [id, word on its button, brand kit icon, its name in the pack] */
var METALS = function (what, icon) {
  return ['Leather', 'Iron', 'Gold', 'Diamond'].map(function (m) { return [m.toLowerCase(), m, icon, m + ' ' + what]; });
};

var CATS = [
  { id: 'held', slug: 'held-items', name: 'Held items', by: 'swords, tools, totem, spyglass', accent: 'blue', icon: ['sword'], pattern: 'weapon', makers: [
    // a finished maker. editor: where its built files are (src/minecraft/tool-maker/). editions: what it can make a pack for.
    // Its things are kept by the game item they replace ('tools/diamond_sword'), so a pack can hold several swords
    { id: 'tools', slug: 'swords-and-tools', name: 'Swords and tools', icon: ['sword', 'pickaxe'], ready: true, editor: '/static/pack-shack/tools/', editions: ['java'], pieces: [
      ['sword', 'Sword', 'sword', 'Sword'], ['pickaxe', 'Pickaxe', 'pickaxe', 'Pickaxe'], ['axe', 'Axe', 'axe', 'Axe'], ['shovel', 'Shovel', 'shovel', 'Shovel'], ['mace', 'Mace', 'sledgehammer', 'Mace'], ['hoe', 'Hoe', 'sprout', 'Hoe']] },
    { id: 'totem', slug: 'totem', name: 'Totem', icon: ['heart', 'recover'], pieces: [['totem', 'Totem', 'heart', 'Totem']] },
    { id: 'spyglass', slug: 'spyglass', name: 'Spyglass', icon: ['telescope'], pieces: [['spyglass', 'Spyglass', 'telescope', 'Spyglass']] }] },

  { id: 'worn', slug: 'worn', name: 'Worn', by: 'armor and the pumpkin view', accent: 'lime', icon: ['armor_chestplate'], pattern: 'metal', makers: [
    { id: 'armor', slug: 'armor', name: 'Armor', icon: ['armor_helmet', 'armor_boots'], pieces: METALS('armor', 'armor_chestplate') },
    { id: 'pumpkin', slug: 'pumpkin-view', name: 'Carved pumpkin view', icon: ['sprout', 'eye'], pieces: [['view', 'View', 'eye', 'Pumpkin view']] }] },

  { id: 'animals', slug: 'animals', name: 'Animals', by: 'pets, wolf armor, horse armor', accent: 'teal', icon: ['paw_print'], pattern: 'voronoi', makers: [
    { id: 'pets', slug: 'pets', name: 'Pets', icon: ['cat', 'dog'], voice: true, pieces: [
      ['cat', 'Cat', 'cat', 'Cat'], ['wolf', 'Wolf', 'dog', 'Wolf'], ['parrot', 'Parrot', 'bird', 'Parrot'], ['rabbit', 'Rabbit', 'rabbit', 'Rabbit']] },
    { id: 'wolf-armor', slug: 'wolf-armor', name: 'Wolf armor', icon: ['dog', 'shield'], pieces: [['wolf-armor', 'Wolf armor', 'shield', 'Wolf armor']] },
    { id: 'horse-armor', slug: 'horse-armor', name: 'Horse armor', icon: ['chess_knight', 'shield'], pieces: METALS('horse armor', 'chess_knight') }] },

  { id: 'home', slug: 'home', name: 'Home', by: 'paintings, beds, shulker boxes', accent: 'yellow', icon: ['house'], pattern: 'tile', makers: [
    { id: 'paintings', slug: 'paintings', name: 'Paintings', icon: ['image'], pieces: [
      ['small', 'Small', 'image', 'Small painting'], ['wide', 'Wide', 'image', 'Wide painting'], ['tall', 'Tall', 'image', 'Tall painting'], ['big', 'Big', 'image', 'Big painting']] },
    { id: 'beds', slug: 'beds', name: 'Beds', icon: ['moon'], pieces: ['Red', 'Blue', 'White', 'Black'].map(function (c) { return [c.toLowerCase(), c, 'moon', c + ' bed']; }) },
    { id: 'shulkers', slug: 'shulker-boxes', name: 'Shulker boxes', icon: ['box'], pieces: ['Purple', 'Red', 'White', 'Black'].map(function (c) { return [c.toLowerCase(), c, 'box', c + ' shulker box']; }) }] },

  { id: 'sound', slug: 'sound', name: 'Sound', by: 'music discs and game sounds', accent: 'pink', icon: ['note_double'], pattern: 'wave', makers: [
    { id: 'discs', slug: 'music-discs', name: 'Music discs', icon: ['note'], sound: true, pieces: [1, 2, 3, 4].map(function (n) { return ['disc-' + n, 'Disc ' + n, 'note', 'Music disc ' + n]; }) },
    { id: 'sounds', slug: 'game-sounds', name: 'Game sounds', icon: ['speaker'], sound: true, pieces: [
      ['door', 'Door', 'door', 'Door sound'], ['chest', 'Chest', 'chest', 'Chest sound'], ['rain', 'Rain', 'rain', 'Rain sound'], ['steps', 'Footsteps', 'footsteps', 'Footsteps sound']] }] }
];

/* Stand-ins for the designs a maker will offer: four of the kit's own pixel patterns, and the kit's colours. */
var DESIGNS = [['star', 'Star'], ['flame', 'Flame'], ['spiral', 'Spiral'], ['mosaic', 'Mosaic']];
var SOUNDS = ['One', 'Two', 'Three', 'Four'];
var COLOURS = ['blue', 'purple', 'pink', 'orange', 'yellow', 'lime', 'teal', 'ink'];
