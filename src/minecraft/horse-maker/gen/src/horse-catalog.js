/* horse-catalog.js: names for every horse, and an endless list of finished ones in which neighbors never look alike. Grug Digital.
   A horse here is { seed, want, own }: HorseCoats.random(seed, want) plus the choices a visitor made (own). spec(h) gives the design that make() draws. */
(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(require('./horse-coats.js')); else root.HorseCatalog = make(root.HorseCoats); })(typeof globalThis !== 'undefined' ? globalThis : this, function (HC) {
'use strict';
var NAMES = {
  coat: { bay: 'Bay', bloodbay: 'Red bay', chestnut: 'Chestnut', flaxen: 'Flaxen', liver: 'Dark chestnut', black: 'Black', sealbrown: 'Seal brown', palomino: 'Palomino', buckskin: 'Buckskin', dun: 'Dun', grullo: 'Mouse gray', steel: 'Steel gray', silver: 'Silver', white: 'White', cremello: 'Cream', champagne: 'Champagne', chocolate: 'Chocolate', rosegray: 'Rose gray', amber: 'Amber' },
  magic: { nebula: 'Nebula', deepspace: 'Deep space', magma: 'Magma', soulfire: 'Blue fire', poison: 'Poison', glacier: 'Glacier', amethyst: 'Amethyst', emerald: 'Emerald', forest: 'Forest', mossstone: 'Mossy stone', sakura: 'Cherry', meadow: 'Meadow', berrycake: 'Berry cake', mintchoc: 'Mint chocolate', peppermint: 'Peppermint', cottoncandy: 'Cotton candy', skyline: 'Sky', sunset: 'Sunset', storm: 'Storm', lagoon: 'Lagoon', koi: 'Koi', marblegold: 'Gold marble', obsidian: 'Obsidian', golden: 'Golden', honey: 'Honey', neon: 'Neon', ghost: 'Ghost', watermelon: 'Watermelon', rosequartz: 'Rose quartz', autumn: 'Autumn', midnight: 'Midnight', toybox: 'Toy box', aurorapole: 'Polar', tide: 'Tide', gale: 'Gale', granite: 'Granite', deepstone: 'Deep stone', snowfall: 'Snow', abyss: 'Shadow', sunlight: 'Sunlight', ember: 'Ember', slime: 'Slime', thunderhead: 'Thunder' },
  pattern: { solid: 'Plain', dapple: 'Dapples', roan: 'Roan', tobiano: 'Paint', overo: 'Splash', patches: 'Patches', threecolor: 'Calico', blanket: 'Blanket', leopard: 'Spots', snowflake: 'Flecks', zebra: 'Zebra', tiger: 'Tiger', brindle: 'Brindle', rosettes: 'Leopard', giraffe: 'Giraffe', scales: 'Scales', cracks: 'Cracks', crystal: 'Crystal', veins: 'Veins', galaxy: 'Galaxy', flames: 'Flames', drip: 'Icing', waves: 'Waves', clouds: 'Clouds', blossoms: 'Blossoms', shapes: 'Stars', moss: 'Moss', bolts: 'Lightning', bones: 'Bones', circuit: 'Circuit', honeycomb: 'Honeycomb', quilt: 'Quilt', checker: 'Checkers', swirl: 'Swirls', rainbow: 'Rainbow', aurora: 'Northern lights', ripples: 'Ripples', fall: 'Falling', smoke: 'Smoke', rays: 'Sun rays', ore: 'Gems', wind: 'Wind' },
  stamp: { star: 'stars', heart: 'hearts', moon: 'moons', snow: 'snowflakes', dot: 'dots' },
  mane: { short: 'Short', medium: 'Medium', long: 'Long', curly: 'Curly', braided: 'Braided', spiky: 'Spiky' }, tail: { full: 'Full', trimmed: 'Trimmed', curly: 'Curly', braided: 'Braided', tied: 'Tied' },
  look: { plain: 'Plain', tips: 'Tips', roots: 'Roots', streaks: 'Streaks', fade: 'Fade', bands: 'Bands', mixed: 'Mixed' }, face: { none: 'Plain', star: 'Star', snip: 'Snip', stripe: 'Stripe', blaze: 'Blaze', bald: 'Full', broken: 'Broken stripe' }, legs: { none: 'Plain', coronet: 'Low', fetlock: 'Ankles', sock: 'Socks', stocking: 'Stockings', high: 'High' }, tack: { brown: 'Brown', dark: 'Dark', tan: 'Tan', black: 'Black' }
};
/* the kinds in the catalog's menu. The words after a magic color's el in horse-coats.js, plus the natural and the wild coats */
var KINDS = [['all', 'All'], ['fire', 'Fire'], ['water', 'Water'], ['ice', 'Ice'], ['lightning', 'Lightning'], ['space', 'Space'], ['light', 'Light'], ['shadow', 'Shadow'], ['nature', 'Nature'], ['earth', 'Stone'], ['air', 'Sky'], ['sweet', 'Candy'], ['wild', 'Wild'], ['natural', 'Classic']];
var FIRST = [['Nebula', 'm0', 'nebula', 'galaxy', 'long'], ['Magma', 'mg3', 'magma', 'cracks', 'spiky'], ['Water', 'm6', 'tide', 'ripples', 'long'], ['Lightning', 'm1', 'thunderhead', 'bolts', 'long'], ['Northern lights', 'm8', 'aurorapole', 'aurora', 'long'], ['Flames', 'm3', 'magma', 'flames', 'long'], ['Ice', 'm4', 'glacier', 'crystal', 'spiky'], ['Forest lights', 'm11', 'forest', 'moss', 'long'],
  ['Sunlight', 'm12', 'sunlight', 'rays', 'long'], ['Shadow smoke', 'm13', 'abyss', 'smoke', 'long'], ['Snowfall', 'm5', 'snowfall', 'fall', 'long'], ['Circuit', 'm15', 'neon', 'circuit', 'spiky'], ['Embers', 'm14', 'ember', 'fall', 'spiky'], ['Lagoon waves', 'm7', 'lagoon', 'waves', 'curly'], ['Gemstone', 'm10', 'granite', 'ore', 'medium'], ['Wind', 'm9', 'gale', 'wind', 'long']];
var EL = {}; HC.magic.forEach(function (m) { EL[m.id] = m.el; });
function lower(s) { return s.charAt(0).toLowerCase() + s.slice(1); }
function rgb(h) { var n = parseInt(String(h || '#888888').slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; }
function far(a, b) { a = rgb(a); b = rgb(b); var r = (a[0] + b[0]) / 2, x = a[0] - b[0], y = a[1] - b[1], z = a[2] - b[2]; return Math.sqrt((2 + r / 256) * x * x + 4 * y * y + (2 + (255 - r) / 256) * z * z) / 765; }

/* the design of a horse. want: what HorseCoats.random() was asked to keep; own: what a visitor chose on top.
   own: { eye, tack, mix: another layout of the same pattern, colors: { body, two, accent, mane, tips, hoof, ribbon }, from, sure }
   from: the want this horse was found with. random() picks a few colors afresh when it is asked to keep more, so a horse in somebody's hands is always built from the same first want,
   and what is different in its want now is laid over it. A horse without from (kept by version 1, or a link) is built from its want alone, exactly as before.
   sure: the marks somebody chose, painted so that they show: a detail, e eyes, f face, h hair, l legs, p pattern color, t tail */
function full(s) { var w = { pattern: s.pattern.id, mane: s.mane, tail: s.tail, look: s.hair.look, face: s.face, legs: s.legs, feather: !!s.feather }; if (s.family === 'fantasy') w.magic = s.name0; else if (s.family === 'natural') w.coat = s.name0; else w.family = 'wild'; return w; }
function base(h) { var o = h.own || {}; return HC.random(h.seed, o.from && typeof o.from === 'object' ? o.from : h.want); }
function hooves(s) { return s.family === 'natural' ? (s.legs !== 'none' || s.pattern.id === 'tobiano' || HC.color.light(s.coat.base) > 0.7 ? '#a08a72' : '#453a36') : s.hoof; }
function design(h) {
  var s = base(h), w = h.want || {}, o = h.own || {}, sure = String(o.sure || ''), d, was;
  if (o.from) {
    var other = w.magic ? s.family !== 'fantasy' || s.name0 !== w.magic : w.coat ? s.family !== 'natural' || s.name0 !== w.coat : false;
    if (other) { d = full(s); delete d.magic; delete d.coat; delete d.family; d[w.magic ? 'magic' : 'coat'] = w.magic || w.coat; d = HC.random(h.seed, d); d.pattern.scale = s.pattern.scale; d.pattern.amount = s.pattern.amount; s = d; }   // other colors, the same horse
    if (HC.options.pattern.indexOf(w.pattern) >= 0 && w.pattern !== s.pattern.id) { if (s.family === 'natural') { d = HC.random(h.seed, Object.assign(full(s), { pattern: w.pattern })); d.pattern.scale = s.pattern.scale; d.pattern.amount = s.pattern.amount; s.pattern = d.pattern; } else s.pattern.id = w.pattern; }
    was = s.legs; ['mane', 'tail', 'face', 'legs'].forEach(function (k) { if (w[k]) s[k] = w[k]; }); if (s.legs !== was) s.hoof = hooves(s); if (w.feather === false) s.feather = undefined;
  }
  if (w.look) s.hair.look = w.look; if (w.feather && !s.feather) s.feather = s.family === 'natural' && s.pattern.id === 'tobiano' ? s.white : s.hair.a;   // random() takes these two only on some coats
  if (sure.indexOf('h') >= 0 && far(s.hair.a, s.hair.b) < 0.16) { d = [s.pattern.accent, s.pattern.two, s.coat.base, HC.color.light(s.hair.a) > 0.55 ? '#6b4a34' : '#d9c9a8'].filter(function (c) { return c && far(c, s.hair.a) >= 0.16; }); s.hair.b = d[0]; if (!s.hair.c || far(s.hair.c, s.hair.a) < 0.16) s.hair.c = undefined; }   // hair of one color shows no tips, bands or streaks
  if (/^[aefhlpt]{1,7}$/.test(sure)) { s.sure = sure; if (sure.indexOf('t') >= 0 && s.tail === 'tied' && far(s.ribbon, s.hair.a) < 0.16) s.ribbon = [s.hair.b, s.pattern.two, s.coat.base, '#b0473c', '#e6e2da'].filter(function (c) { return c && far(c, s.hair.a) >= 0.16; })[0] || s.ribbon; }
  return s;
}
function spec(h) {
  var s = design(h), o = h.own || {}, c = o.colors || {};
  if (o.eye) s.eye = o.eye; if (HC.tack[o.tack]) s.tack = HC.tack[o.tack]; if (o.mix) { s.seed = h.seed + '~' + o.mix; s.pattern.scale = [1, 0.7, 1.4][o.mix % 3]; }
  if (c.body) { s.coat = { base: c.body }; }
  if (c.two) s.pattern.two = c.two; if (c.accent) s.pattern.accent = c.accent; if (c.mane) { s.hair.a = c.mane; if (s.feather) s.feather = c.mane; } if (c.tips) { s.hair.b = c.tips; s.hair.c = c.tips; } if (c.hoof) s.hoof = c.hoof; if (c.ribbon) s.ribbon = c.ribbon;
  return HC.clean(s);
}
/* Hold on to everything a horse has now, so that changing one thing leaves the rest alone. It looks exactly the same before and after */
function settle(h) {
  var s = design(h), o = Object.assign({}, h.own); if (!o.eye) o.eye = s.eye; if (!o.tack) Object.keys(HC.tack).forEach(function (k) { if (HC.tack[k].leather === s.tack.leather) o.tack = k; });
  if (!o.from) o.from = Object.assign({}, h.want); return { seed: h.seed, want: full(s), own: o };
}
function kind(s) { return s.family === 'fantasy' ? EL[s.name0] : s.family; }
function name(h) {
  if (h.name) return h.name; var s = design(h), p = s.pattern.id, w = NAMES.pattern[p], b = rgb(s.coat.base), v = (b[0] + b[1] + b[2]) / 3; if (h.own && h.own.colors && h.own.colors.body) return p === 'solid' ? 'Your own horse' : 'Your own ' + lower(w); if (s.family === 'wild' && p !== s.name0) return 'Your own ' + lower(w);
  if (p === 'shapes') w = NAMES.stamp[s.pattern.stamp || 'star']; if (p === 'fall') w = s.pattern.cover ? 'flurry' : s.name0 === 'ember' ? 'sparks' : s.pattern.rise ? 'bubbles' : 'rain';
  if (s.family === 'wild') { var t = { zebra: b[2] < 180 ? 'Desert zebra' : 'Zebra', tiger: v > 200 ? 'White tiger' : b[0] < 212 ? 'Sand tiger' : 'Tiger', rosettes: v > 190 ? 'Snow leopard' : v < 110 ? 'Night leopard' : 'Leopard', giraffe: b[2] > 175 ? 'Dark giraffe' : 'Giraffe', patches: b[2] > 212 ? 'Black patches' : 'Brown patches', leopard: 'Cheetah', bones: b[0] > 48 ? 'Red bones' : 'Bones' }; return t[p] || w; }
  if (s.family === 'natural') { var n = NAMES.coat[s.name0], l = lower(n); return p === 'solid' ? n : p === 'dapple' ? 'Dappled ' + l : p === 'leopard' ? 'Spotted ' + l : p === 'snowflake' ? 'Flecked ' + l : p === 'brindle' ? 'Brindle ' + l : n + ' ' + lower(w); }
  n = NAMES.magic[s.name0]; if (s.name0 === 'sunlight' && p === 'rays') return 'Sun rays'; if (s.name0 === 'snowfall') return p === 'fall' ? 'Snow flurry' : p === 'shapes' ? 'Snowflakes' : 'Snow ' + lower(w); return p === 'solid' || n.split(' ')[0] === w.slice(0, n.split(' ')[0].length) && p !== 'solid' && n.length > 4 && w.indexOf(n) === 0 ? n : n + ' ' + lower(w);
}

/* An endless list. list(seed, kind).next() gives the next horse. The same seed gives the same list.
   Each new horse is the best of up to 16 tries: no pattern of the last seven, no color of the last eight, and a coat far from the last four (the ones beside it and above it) */
function list(seed, want) {
  var n = 0, k = 0, back = [], seen = [], magics = HC.magic.filter(function (m) { return m.el === want; }), queue = want && want !== 'all' ? FIRST.filter(function (f) { return EL[f[2]] === want; }) : FIRST.slice(), turn = ['fantasy', 'fantasy', 'wild', 'fantasy', 'natural', 'fantasy', 'fantasy', 'natural'];
  function note(h) { var s = HC.random(h.seed, h.want); back.unshift({ p: s.pattern.id, c: s.name0, b: s.coat.base, two: s.pattern.two, h: s.hair.a }); back.length = Math.min(back.length, 8); seen.unshift(s.name0 + s.pattern.id); seen.length = Math.min(seen.length, 40); return h; }
  function cost(s) { var v = seen.indexOf(s.name0 + s.pattern.id) < 0 ? 0 : 5; back.forEach(function (o, i) { if (i < 7 && o.p === s.pattern.id) v += 9 - i; if (o.c === s.name0) v += 8 - i * 0.6; if (i < 4) { var d = far(o.b, s.coat.base) + 0.4 * far(o.h, s.hair.a) + 0.3 * far(o.two || o.b, s.pattern.two || s.coat.base); v += Math.max(0, 0.5 - d) * (i === 0 ? 9 : 5); } }); return v; }
  return { next: function () {
    var f = queue.shift(), best = null, low = 1e9, i = n++; if (f) return note({ seed: f[1], want: { magic: f[2], pattern: f[3], mane: f[4] }, own: {}, name: f[0] });
    for (var t = 0; t < 16 && low > 0.4; t++) { var id = seed + '.' + k++, w = {}; if (magics.length) w.magic = magics[(i + t) % magics.length].id; else w.family = want === 'wild' || want === 'natural' ? want : turn[i % turn.length]; var s = HC.random(id, w), c = cost(s); if (c < low) { low = c; best = { seed: id, want: w, own: {} }; } }
    return note(best);
  } };
}
return { names: NAMES, kinds: KINDS, first: FIRST, spec: spec, base: base, settle: settle, name: name, kind: kind, list: list, far: far };
});
