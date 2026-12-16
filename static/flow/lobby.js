/* The game lobby (/arcade/): who you are playing as, then the games. The games are GAMES in arcade/arcade.js (the list the
   classic game pages use too); the words on the tiles are WORDS here. Every game's own Leave button comes back to this page. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); }, O = window.GrugOutfits, A = window.GrugArcade;
  var STAR = 'zone-royale';
  var WORDS = { 'zone-royale': 'Last one standing wins', 'slide-999': "Don't fall off", 'grug-city': '16 jobs, cars and mansions', 'pet-zones': 'Catch wild cube pets', 'zombie-zones': 'Four teams and zombies', 'grug-kingdom': '12 swords, 5 bosses', brickbound: 'Fight goblins side on', 'sunny-patch': 'A farm in your tab', 'grug-studio': 'Build a house at real size', 'grug-64': 'A real Nintendo 64 game' };
  var ORDER = ['slide-999', 'grug-city', 'pet-zones', 'zombie-zones', 'grug-kingdom', 'brickbound', 'sunny-patch', 'grug-studio', 'grug-64'];
  var KINDS = [['All', function () { return true; }], ['Action', function (g) { return g.genres.some(function (x) { return x === 'war' || x === 'scary' || x === 'medieval'; }); }],
    ['Explore', function (g) { return g.genres.indexOf('town-and-city') >= 0 || g.genres.indexOf('sci-fi') >= 0; }], ['2+ players', function (g) { return !!g.coop; }]];
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var games = ORDER.map(function (s) { return A.GAMES.find(function (g) { return g.slug === s; }); }).filter(Boolean)
    .concat(A.GAMES.filter(function (g) { return g.slug !== STAR && ORDER.indexOf(g.slug) < 0; }));   // a new game shows up by itself, last
  function draw(kind) {
    $('games').innerHTML = games.filter(kind).map(function (g) {
      return '<a class="f-game" href="/arcade/' + g.slug + '/"><img src="/arcade/' + g.slug + '/' + g.slug + '-grug-arcade.jpg" alt="" loading="lazy"><span><b>' + esc(g.name.replace(/ for FREE ADMIN!!| RP$/, '')) + '</b><small>' + esc(WORDS[g.slug] || g.tag) + '</small></span></a>';
    }).join('');
  }
  KINDS.forEach(function (k, i) { var b = document.createElement('button'); b.type = 'button'; b.textContent = k[0]; b.setAttribute('aria-pressed', !i); b.addEventListener('click', function () { [].forEach.call($('chips').children, function (x) { x.setAttribute('aria-pressed', x === b); }); draw(k[1]); }); $('chips').appendChild(b); });
  draw(KINDS[0][1]);

  var urls = [];
  function me() {
    O.list().then(function (l) {
      urls.splice(0).forEach(function (u) { URL.revokeObjectURL(u); });
      var id = O.active(), cur = l.find(function (o) { return o.id === id; }) || l.find(function (o) { return o.id === 'starter-grug'; });
      var src = function (o) { if (!o.preview) return '/character/looks/grug/preview.png'; var u = URL.createObjectURL(o.preview); urls.push(u); return u; };
      if (cur) { $('pic').src = src(cur); $('name').textContent = cur.name; }
      var mine = l.some(function (o) { return !/^starter-/.test(o.id); }), own = cur && !/^starter-/.test(cur.id);
      $('change').lastChild.textContent = own ? 'Change look' : mine ? 'New look' : 'Make yours';
      $('others').replaceChildren.apply($('others'), l.slice(0, 12).map(function (o) {
        var b = document.createElement('button'); b.type = 'button'; b.title = o.name; b.setAttribute('aria-label', 'Play as ' + o.name); b.setAttribute('aria-pressed', !!cur && o.id === cur.id);
        b.innerHTML = '<img alt="" src="' + src(o) + '">'; b.addEventListener('click', function () { O.setActive(o.id); }); return b;
      }));
    }).catch(function () {});
  }
  addEventListener('grug:outfits', me); me();
})();
