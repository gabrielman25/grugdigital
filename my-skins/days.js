/* A kind of daily skin for each day of the week, Sunday first as in Date.getDay(): what it is called, its brand colour, icon and pattern, and which
   outfits the generator picks from (skins/feed/clothes.js: a set, and the tops in it). The card on /my-skins/ and in the extension's window reads
   it (today/), and the window wears the day's colour while that loads: src/roblox-ext/build.py puts a copy in the extension. */
var GrugDays = [
  { name: 'Cozy Sunday', accent: 'green', icon: 'house', pattern: 'wave', like: { set: 'street', tops: ['sweater', 'flannel', 'turtle', 'puffer', 'puffvest', 'coat'] } },
  { name: 'Knight Monday', accent: 'blue', icon: 'swords', pattern: 'weapon', like: { set: 'medieval', tops: ['plate', 'tabard', 'jerkin'] } },
  { name: 'Hoodie Tuesday', accent: 'teal', icon: 'shirt', pattern: 'diamond', like: { set: 'street', tops: ['hoodie', 'track'] } },
  { name: 'Pilot Wednesday', accent: 'orange', icon: 'airplane', pattern: 'wind', like: { set: 'military', tops: ['flight'] } },
  { name: 'Team Thursday', accent: 'yellow', icon: 'trophy', pattern: 'hexagone', like: { set: 'street', tops: ['varsity', 'jersey', 'bomber'] } },
  { name: 'Party Friday', accent: 'pink', icon: 'balloon', pattern: 'spark', like: { set: 'street', tops: ['hawaii', 'biker', 'blazer', 'denim'] } },
  { name: 'Royal Saturday', accent: 'purple', icon: 'castle', pattern: 'crystal', like: { set: 'medieval', tops: ['king', 'robe'] } }
];
/* the day it is where the visitor is: { id: '20270102', day: GrugDays[6], next: GrugDays[0], left: milliseconds to midnight } */
var GrugToday = function (now) {
  now = now || new Date();
  var two = function (n) { return (n < 10 ? '0' : '') + n; }, d = now.getDay();
  return { id: '' + now.getFullYear() + two(now.getMonth() + 1) + two(now.getDate()), day: GrugDays[d], next: GrugDays[(d + 1) % 7], left: new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1) - now };
};
