/* A skin on its way from the Chrome extension to the catalog on grugdigital.com/skins/: GrugToSite.link(site, skin) → the address to open.
   The panel (index.html here) uses it, and the extension's My skins, from the copy that src/roblox-ext/build.py puts in it. The other side is
   /skins/kit/from-ext.js.

     skin  { x8, x16 }   the two files as PNG data addresses, as My skins keeps them. How the head is set is read from them (the 'grug-skin' chunk), or
                         given: { head, bare }. res: 64 or 128, what was picked. Arms: the files say it
     →     <site>/skins/#made=1.<settings>.<8x file>.<16x file>   each part base64url. About 10 to 40 KB

   The panel is a frame inside roblox.com, so what it keeps in the browser is kept apart from the site's own: only the address gets across. What comes after
   the # is never sent to a server, and the page takes it out of the address before anything else runs. Nothing about a player goes along: no username, no
   Roblox number, no item, no name of the skin. Only the pictures and how the head is set. */
var GrugToSite = (function () {
  'use strict';
  var PNG = /^data:image\/png;base64,([A-Za-z0-9+\/=]{60,400000})$/, KEEP = { IHDR: 1, PLTE: 1, tRNS: 1, IDAT: 1, IEND: 1 };
  var url64 = function (s) { return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
  function chunks(s) {   // a PNG's bytes → [{ type, all, data }]
    var out = [], at = 8, n;
    for (; at + 12 <= s.length; at += 12 + n) { n = (s.charCodeAt(at) << 24 | s.charCodeAt(at + 1) << 16 | s.charCodeAt(at + 2) << 8 | s.charCodeAt(at + 3)) >>> 0; out.push({ type: s.substr(at + 4, 4), all: s.substr(at, 12 + n), data: s.substr(at + 8, n) }); }
    return out;
  }
  function file(url) {   // → { png: only what the picture needs, how: the note in it, or null }
    var m = PNG.exec(url); if (!m) throw new Error('not a skin');
    var s = atob(m[1]), l = chunks(s), how = null;
    l.forEach(function (c) { if (c.type === 'tEXt' && c.data.substr(0, 10) === 'grug-skin\0') try { how = JSON.parse(c.data.substr(10)); } catch (e) {} });
    return { png: s.substr(0, 8) + l.filter(function (c) { return KEEP[c.type]; }).map(function (c) { return c.all; }).join(''), how: how };
  }
  function link(site, skin) {
    var a = file(skin.x8), b = file(skin.x16), how = skin.head ? skin : b.how || a.how || {}, say = { head: how.head || null, bare: how.bare || null, res: skin.res === 64 ? 64 : 128 };
    return site + '/skins/#made=1.' + [JSON.stringify(say).replace(/[^\x20-\x7e]/g, ''), a.png, b.png].map(url64).join('.');
  }
  return { link: link };
})();
