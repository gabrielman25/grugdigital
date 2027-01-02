/* Grug Digital (Chrome extension) · the settings that say where things are on roblox.com: which addresses are which page,
   the selectors for cards and the Buy box, the button words, and an off switch per button.
   They come from grugdigital.com/skins/ext/config.json, so when Roblox changes its pages the fix is an edit to that file
   and every installed copy has it within the hour. config.json in this folder is the copy it starts with, and what it
   falls back to when the site can't be reached.
   It is data, never code (the Chrome Web Store doesn't allow code from a server): everything is checked here, and any
   value with the wrong shape is replaced by the built-in one. */
var GrugConfig = (function () {
  'use strict';
  var KINDS = ['shirt', 'tshirt', 'pants'];
  var isObj = function (o) { return !!o && typeof o === 'object' && !Array.isArray(o); };
  var text = function (v, max) { return typeof v === 'string' && v.trim() && v.length <= max ? v : null; };
  var list = function (v, ok) { return Array.isArray(v) && v.length && v.length <= 12 && v.every(ok) ? v.slice() : null; };
  var selector = function (s) { return !!text(s, 200); };                                     // tried with try/catch where it's used
  var path = function (s) { return typeof s === 'string' && /^\/[A-Za-z0-9_\-\/{}]{1,80}$/.test(s); };
  var kindMap = function (v) {
    if (!isObj(v)) return null;
    var out = {}, n = 0;
    Object.keys(v).slice(0, 60).forEach(function (k) { if (/^[A-Za-z0-9_-]{1,60}$/.test(k) && KINDS.indexOf(v[k]) >= 0) { out[k] = v[k]; n++; } });
    return n ? out : null;
  };
  var version = function (v) { return typeof v === 'string' && /^\d{1,5}(\.\d{1,5}){0,3}$/.test(v) ? v : null; };
  var link = function (v) {   // where "Update" may go: our site, our itch page or the Chrome Web Store
    try { var u = new URL(v); return u.protocol === 'https:' && /^(grugdigital\.com|polysw\.itch\.io|chromewebstore\.google\.com)$/.test(u.hostname) ? u.href : null; } catch (e) { return null; }
  };
  var roblox = function (v) { try { var u = new URL(v); return u.protocol === 'https:' && u.hostname === 'www.roblox.com' && v.length < 300 ? u.href : null; } catch (e) { return null; } };   // Find shirts, Find pants
  var px = function (v) { return typeof v === 'number' && v >= 0 && v <= 600 ? Math.round(v) : null; };

  // our own games in the toolbar button's window: Roblox place numbers, as in roblox.com/games/<number>/. The live file's "games" has more
  // in it, for copies 0.3 to 0.5, which put them in Roblox's Charts: this version doesn't read that, and has nothing that could
  var gameValue = function (v, k) {
    if (k === 'on') return typeof v === 'boolean' ? v : null;
    if (k === 'most') return typeof v === 'number' && v >= 1 && v <= 12 ? Math.round(v) : null;
    if (k === 'tag') return text(v, 28);                       // the heading over them
    if (k === 'about') return text(v, 400) && /Grug Digital/.test(v) && /extension/i.test(v) ? v : null;   // the line under it always says who, and why they're there
    if (k === 'ids') return Array.isArray(v) ? v.map(String).filter(function (x) { return /^\d{1,18}$/.test(x); }).slice(0, 40) : null;
    return null;
  };
  // new buttons on any Roblox page, each opening a page of ours in the panel: { id, on, pages, at, where, look, label, panel }
  var buttons = function (v) {
    if (!Array.isArray(v)) return null;
    return v.slice(0, 20).map(function (b) {
      if (!isObj(b) || !/^[a-z0-9-]{1,30}$/.test(b.id || '') || typeof b.on !== 'boolean') return null;
      var o = { id: b.id, on: b.on, pages: list(b.pages, path), at: list(b.at, selector), label: text(b.label, 40),
        where: ['after', 'before', 'inside'].indexOf(b.where) >= 0 ? b.where : 'after', look: ['standard', 'main', 'big', 'menu'].indexOf(b.look) >= 0 ? b.look : 'standard',
        panel: b.panel === 'home' || /^\/[a-z0-9\/_-]{1,80}\/$/.test(b.panel || '') && b.panel.indexOf('//') < 0 ? b.panel : null };   // 'home' (the skin tools), or a page on grugdigital.com, nowhere else
      return o.pages && o.at && o.label && o.panel ? o : null;
    }).filter(Boolean);
  };
  // style rules for Roblox's pages (move, hide, restyle). Looks only: nothing that could load or send anything
  var css = function (v) { return typeof v === 'string' && v.length <= 20000 && !/url\s*\(|image-set|@import|@font-face|@namespace|expression|javascript:|\\|<|src\s*\(/i.test(v) ? v : null; };

  function clean(raw, base) {   // raw laid over base, one checked value at a time
    if (!isObj(raw)) return base;
    var group = function (name, check) {
      var out = {}, from = isObj(raw[name]) ? raw[name] : {};
      Object.keys(base[name]).forEach(function (k) { var v = check(from[k], k); out[k] = v === null || v === undefined ? base[name][k] : v; });
      return out;
    };
    var sel = function (v) { return list(v, selector); };
    return {
      rev: typeof raw.rev === 'number' && isFinite(raw.rev) ? raw.rev : base.rev,
      extension: group('extension', function (v, k) { return k === 'latest' ? version(v) : link(v); }),
      on: group('on', function (v) { return typeof v === 'boolean' ? v : null; }),
      pages: group('pages', function (v) { return list(v, path); }),
      cards: group('cards', sel),
      item: group('item', sel),
      player: group('player', sel),
      nav: group('nav', sel),
      types: kindMap(raw.types) || base.types,
      sections: kindMap(raw.sections) || base.sections,
      links: group('links', roblox),
      games: group('games', gameValue),
      buttons: buttons(raw.buttons) || base.buttons,
      css: css(raw.css) === null ? base.css : raw.css,
      words: group('words', function (v) { return text(v, 40); }),
      quick: group('quick', px)
    };
  }
  function newer(a, b) {   // is version a newer than b?
    var x = String(a).split('.'), y = String(b).split('.');
    for (var i = 0; i < 4; i++) { var d = (+x[i] || 0) - (+y[i] || 0); if (d) return d > 0; }
    return false;
  }
  return { clean: clean, newer: newer };
})();
if (typeof module !== 'undefined') module.exports = GrugConfig;   // for test/config.test.cjs
