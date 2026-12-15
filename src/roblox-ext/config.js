/* Grug Skins (Chrome extension) · the settings that say where things are on roblox.com: which addresses are which page,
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
