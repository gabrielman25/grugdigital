/* horse-choices.js: everything a visitor can change about a horse: the twelve menus, their choices, the five paints and their colors. Used by the page, the checks and any other page. Grug Digital.
   A horse is { seed, want, own }, settled (HorseCatalog.settle). menu.set(horse, choice) changes it in place, menu.at(horse) says what it has now, menu.view is where a picture of the choice looks. */
(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(require('./horse-coats.js'), require('./horse-catalog.js')); else root.HorseChoices = make(root.HorseCoats, root.HorseCatalog); })(typeof globalThis !== 'undefined' ? globalThis : this, function (HC, CAT) {
'use strict';
var N = CAT.names;
var FACE = { yaw: 40, pitch: 10, mid: [0, -5.5, -16.5], zoom: 2.3 }, NECK = { yaw: 78, pitch: 8, mid: [0, -0.5, -11], zoom: 1.75 }, REAR = { yaw: 128, pitch: 8, mid: [0, 10, 12], zoom: 1.7 }, LEGS = { yaw: 56, pitch: 6, mid: [0, 18, -3], zoom: 1.65 }, EYE = { yaw: 72, pitch: 4, mid: [0, -6.5, -15.5], zoom: 3.6 }, SEAT = { yaw: 64, pitch: 22, mid: [0, 4, 0], zoom: 1.5 }, HAUNCH = { yaw: 90, pitch: 0, mid: [0, 7.5, 1], zoom: 1.7 };
function pairs(o) { return Object.keys(o).map(function (k) { return [k, o[k]]; }); }
var EYES = [['#5a3820', 'Brown'], ['#a8752f', 'Amber'], ['#ffcf3f', 'Gold'], ['#e2503f', 'Red'], ['#ff8fc2', 'Pink'], ['#b06bff', 'Purple'], ['#3f6fe0', 'Blue'], ['#7fc8ee', 'Ice blue'], ['#3fc9b4', 'Teal'], ['#5fae3f', 'Green'], ['#d8dde2', 'Silver'], ['#2a2522', 'Dark']];
/* Marks somebody chose are painted so that they show (own.sure). The ones a horse was found with stay as they were, and one that can't be seen on it counts as none */
function sure(h, k, on) { var s = String(h.own.sure || '').replace(k, '') + (on ? k : ''); if (s) h.own.sure = s; else delete h.own.sure; }
var known = {}, count = 0;
function unseen(h, k) {   // the horse has this mark, but hair, hooves or a coat as pale as the mark hide it
  if (h.want[k] === 'none') return false; var s = CAT.spec(h), id = k + JSON.stringify(s), t, n = 0, o; if (known[id] != null) return known[id]; if (++count > 300) { known = {}; count = 0; }
  o = JSON.parse(JSON.stringify(s)); o[k] = 'none'; var A = HC.make(s, { size: 16, saddle: false }).data, B = HC.make(o, { size: 16, saddle: false }).data; for (t = 0; t < A.length; t += 4) if (Math.abs(A[t] - B[t]) + Math.abs(A[t + 1] - B[t + 1]) + Math.abs(A[t + 2] - B[t + 2]) > 20) n++; return known[id] = n < 10;
}
function oneColor(h) { if (String(h.own.sure || '').indexOf('h') >= 0) return false; var c = CAT.spec(h).hair; return CAT.far(c.a, c.b) < 0.03 && (!c.c || CAT.far(c.a, c.c) < 0.03); }   // no stripes or tips to see in it
function now(h, k, l) { return k !== 'tail' && String(h.own.sure || '').indexOf(l) < 0 && unseen(h, k) ? 'none' : h.want[k]; }
function mark(h, k, l, v) { var c = JSON.parse(JSON.stringify(h)), found = CAT.base(h)[k]; c.want[k] = found; sure(c, l, false); h.want[k] = v; sure(h, l, v !== found || (k !== 'tail' && v !== 'none' && unseen(c, k))); }
var TABS = [
  { id: 'color', name: 'Color', view: HAUNCH, list: pairs(N.magic).concat(pairs(N.coat)), at: function (h) { return h.want.magic || h.want.coat; }, set: function (h, v) { var w = h.want; delete w.magic; delete w.coat; delete w.family; w[N.magic[v] ? 'magic' : 'coat'] = v; delete h.own.colors; delete h.own.eye; sure(h, 'e', false); delete h.own.tack; } },
  { id: 'pattern', name: 'Pattern', list: pairs(N.pattern), at: function (h) { return h.want.pattern; }, set: function (h, v) { h.want.pattern = v; } },
  { id: 'paint', name: 'Paint', view: SEAT },
  { id: 'mix', name: 'Layout', list: ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11'].map(function (n) { return [n, String(+n + 1)]; }), at: function (h) { return String(h.own.mix || 0); }, set: function (h, v) { h.own.mix = +v; } },
  { id: 'mane', name: 'Mane', view: NECK, list: pairs(N.mane), at: function (h) { return h.want.mane; }, set: function (h, v) { h.want.mane = v; } },
  { id: 'tail', name: 'Tail', view: REAR, list: pairs(N.tail), at: function (h) { return now(h, 'tail', 't'); }, set: function (h, v) { mark(h, 'tail', 't', v); } },
  { id: 'look', name: 'Hair', view: NECK, list: pairs(N.look), at: function (h) { return oneColor(h) ? 'plain' : h.want.look; }, set: function (h, v) { sure(h, 'h', false); var one = oneColor(h); h.want.look = v; sure(h, 'h', v !== 'plain' && (one || v !== CAT.base(h).hair.look)); } },
  { id: 'face', name: 'Face', view: FACE, list: pairs(N.face), at: function (h) { return now(h, 'face', 'f'); }, set: function (h, v) { mark(h, 'face', 'f', v); } },
  { id: 'eye', name: 'Eyes', view: EYE, list: EYES, at: function (h) { return h.own.eye; }, set: function (h, v) { var same = v === CAT.base(h).eye; h.own.eye = v; sure(h, 'e', !same); } },
  { id: 'legs', name: 'Legs', view: LEGS, list: pairs(N.legs).filter(function (p) { return p[0] !== 'coronet'; }), at: function (h) { var v = now(h, 'legs', 'l'); return v === 'coronet' ? 'none' : v; }, set: function (h, v) { mark(h, 'legs', 'l', v); } },
  { id: 'feather', name: 'Hooves', view: { yaw: 56, pitch: 6, mid: [0, 20.5, -9], zoom: 2.3 }, list: [['no', 'Smooth'], ['yes', 'Feathered']], at: function (h) { return h.want.feather ? 'yes' : 'no'; }, set: function (h, v) { h.want.feather = v === 'yes'; } },
  { id: 'tack', name: 'Saddle', view: SEAT, saddle: true, list: pairs(N.tack), at: function (h) { return h.own.tack; }, set: function (h, v) { h.own.tack = v; } }
];
/* the paints. on(design): whether this horse has something to paint there */
var ACCENT = 'threecolor leopard tiger rosettes scales cracks crystal veins galaxy flames drip waves blossoms shapes moss bolts circuit honeycomb quilt swirl aurora ripples fall rays ore wind'.split(' '), PARTS = [
  { id: 'body', name: 'Body', on: function () { return true; } }, { id: 'two', name: 'Pattern', on: function (s) { return s.pattern.id !== 'solid' && s.pattern.id !== 'rainbow'; } }, { id: 'accent', name: 'Detail', on: function (s) { return ACCENT.indexOf(s.pattern.id) >= 0; } },
  { id: 'mane', name: 'Mane', on: function () { return true; } }, { id: 'tips', name: 'Tips', on: function () { return true; } }, { id: 'hoof', name: 'Hooves', on: function () { return true; } }, { id: 'ribbon', name: 'Ribbon', on: function (s) { return s.mane === 'braided' || s.tail === 'tied'; } }
];
function partsOf(h) { var s = CAT.spec(h); return PARTS.filter(function (p) { return p.on(s); }); }
var SWATCH = (function () { var L = ['#fbfaf6', '#d9d7d2', '#a5a4a3', '#6b6a6c', '#3a393d', '#1d1b1e'], hues = [[0, .72], [18, .8], [34, .85], [46, .9], [78, .6], [130, .45], [165, .55], [190, .65], [212, .7], [236, .62], [268, .6], [300, .5], [332, .68]]; hues.forEach(function (h) { [86, 70, 55, 40, 24].forEach(function (l, i) { L.push(hsl(h[0], h[1] * (i === 0 ? 1.05 : i === 4 ? 0.8 : 1), l / 100)); }); }); ['#efdcc3', '#d2ab7c', '#a9743f', '#7a4a2a', '#4a2d1d'].forEach(function (h) { L.push(h); }); return L;
  function hsl(h, s, l) { var a = Math.min(1, s) * Math.min(l, 1 - l); return '#' + [0, 8, 4].map(function (n) { var k = (n + h / 30) % 12; return Math.round(255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)))).toString(16).padStart(2, '0'); }).join(''); } })();
function menuOf(id) { return TABS.filter(function (t) { return t.id === id; })[0]; }
function colorsOf(h) { var s = CAT.spec(h); return { body: s.coat.base, two: s.pattern.two, accent: s.pattern.accent || s.pattern.two, mane: s.hair.a, tips: s.hair.b || s.hair.a, hoof: s.hoof, ribbon: s.ribbon }; }
/* one change on a copy of a horse, settled again */
function change(h, go) { var c = JSON.parse(JSON.stringify(CAT.settle(h))); delete c.name; go(c); return CAT.settle(c); }
function choose(h, menu, v) { return change(h, function (c) { menuOf(menu).set(c, v); }); }
function paint(h, part, color) { return change(h, function (c) { c.own.colors = Object.assign({}, c.own.colors); c.own.colors[part] = color; if (part === 'accent') sure(c, 'a', true); if (part === 'two') sure(c, 'p', true); if (part === 'tips' && c.want.look === 'plain') c.want.look = 'tips'; }); }   // plain hair has no tips yet
return { menus: TABS, menu: menuOf, parts: PARTS, partsOf: partsOf, colors: SWATCH, paints: colorsOf, change: change, choose: choose, paint: paint };
});
