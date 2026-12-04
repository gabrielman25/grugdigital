/* Ads for Grug's asset packs on itch.io (https://polysw.itch.io/), in the 90s look (December 2026, the owner's call:
   the packs are most of Grug's revenue, so every page advertises them). Reads the live list (/api/itch-assets, which
   picks up a new upload within minutes) and falls back to static/itch-assets.json, so every pack gets its turn.
   window.GrugItchAds.load() -> a promise of the packs; then leader(pack) 728x90, rect(pack) 300x250, sky(pack) 160x600,
   banner(pack) 468x60 each return the ad's HTML. take() hands out a different pack each time it's called on a page.
   Styles: the itch ad block in static/retro.css. The Arcade's slots (arcade/arcade.js) and the other pages
   (static/retro.js) use it; Warpdrive and KimiLand keep their own ads. */
(function () {
  if (window.GrugItchAds) return;
  var STORE = 'https://polysw.itch.io/';
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var COLORS = [['#ffff00', '#cc0000'], ['#00ffff', '#000080'], ['#ff66cc', '#330033'], ['#99ff33', '#003300'], ['#ffcc00', '#660000'], ['#ffffff', '#000080']];
  var shuffle = function (a) { return a.map(function (v) { return [Math.random(), v]; }).sort(function (x, y) { return x[0] - y[0]; }).map(function (v) { return v[1]; }); };
  var packs = null, order = [], at = 0, loading = null;

  function load() {
    if (loading) return loading;
    var get = function (u) { return fetch(u, { cache: 'default' }).then(function (r) { if (!r.ok) throw r.status; return r.json(); }); };
    var ok = function (d) { var l = (d && d.items) || []; return l.filter(function (p) { return p && p.url && p.title; }); };
    loading = get('/api/itch-assets').then(ok).then(function (l) { if (!l.length) throw 0; return l; })
      .catch(function () { return get('/static/itch-assets.json').then(ok); })
      .catch(function () { return []; })
      .then(function (l) { packs = l; order = shuffle(l.slice()); at = 0; return l; });
    return loading;
  }
  function take() { if (!order.length) return null; var p = order[at % order.length]; at++; return p; }
  function price(p) { return p.price && !/^\$?0(\.00)?$|free/i.test(p.price) ? p.price : 'FREE'; }
  function color() { return COLORS[Math.floor(Math.random() * COLORS.length)]; }
  function a(cls, p, inner, style) {
    var label = p.title + ' on itch.io, ' + price(p) + ' (Grug Digital asset pack)';
    return '<a class="itchad ' + cls + '" href="' + esc(p.url) + '" target="_blank" rel="noopener" aria-label="' + esc(label) + '"' + (style ? ' style="' + style + '"' : '') + '>' + inner + '</a>';
  }
  function cover(p, cls) { return p.cover ? '<img class="' + cls + '" src="' + esc(p.cover) + '" alt="" loading="lazy" referrerpolicy="no-referrer">' : '<span class="' + cls + ' nocover">3D!</span>'; }
  function badge(p) { return '<span class="ia-price">' + (price(p) === 'FREE' ? 'FREE!' : 'ONLY ' + esc(price(p)) + '!') + '</span>'; }
  function isNew(p) { return p.new ? '<span class="ia-new blink90">NEW!</span>' : ''; }

  var ads = {
    load: load, take: take, store: STORE,
    banner: function (p) {   // 468x60
      var c = color();
      return a('ia-ban', p, cover(p, 'ia-cov') + '<span class="ia-mid"><b class="ia-t">' + esc(p.title) + '</b> ' + isNew(p) +
        '<span class="ia-s">3D asset pack for Roblox, Unity, Godot &amp; more</span></span>' + badge(p) + '<span class="ia-go">CLICK HERE!</span>',
        'background-color:' + c[0] + ';color:' + c[1]);
    },
    leader: function (p) {   // 728x90
      var c = color();
      return a('ia-lb', p, cover(p, 'ia-cov') + '<span class="ia-mid"><b class="ia-t">' + esc(p.title) + '</b> ' + isNew(p) +
        '<span class="ia-s">' + esc(p.text || '3D models for your game') + '</span><span class="ia-from">from Grug Digital on itch.io</span></span>' + badge(p) +
        '<span class="ia-go">DOWNLOAD NOW!</span>', 'background-color:' + c[0] + ';color:' + c[1]);
    },
    rect: function (p) {     // 300x250
      return a('ia-rect', p, cover(p, 'ia-big') + '<span class="ia-bar"><b class="ia-t">' + esc(p.title) + '</b>' + badge(p) + '</span>' + isNew(p) +
        '<span class="ia-tag">ASSET PACK</span>');
    },
    sky: function (p) {      // 160x600, a slot in the Arcade's side rotation
      var c = color();
      return a('ad ia-sky', p, '<span class="ia-k">!! HOT !!</span><b class="ia-t">' + esc(p.title) + '</b>' + cover(p, 'ia-cov') + isNew(p) +
        '<span class="ia-s">' + esc(p.text || '3D models for your game') + '</span>' + badge(p) +
        '<span class="ia-from">Grug Digital on itch.io</span><span class="ia-go">DOWNLOAD!</span>', 'background-color:' + c[0] + ';color:' + c[1]);
    }
  };
  window.GrugItchAds = ads;
})();
