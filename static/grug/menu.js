/* The storefront's menu (the owner's call, December 2026): the button at the right of the top bar opens a full-screen sheet
   with the site's sections stacked one under another: Asset studio, Minecraft, Roblox (coming soon, greyed out), Sketch, Games, Asset packs,
   then More. The sections are MENU below: change them here and every page that loads this file changes with it.
   A page needs, in its top bar, <button class="gm-open" …> (see index.html), and in <head>:
     <link rel="stylesheet" href="/static/grug/menu.css">   <script src="/static/grug/menu.js" defer></script>
   Games link to their itch.io pages; Asset packs open /packs/ on a category (#characters, #accessories…, read there). */
(function () {
  var MENU = [
    { name: 'Asset studio', icon: 'chest', accent: 'yellow', links: [
      ['Find a 3D model', '/asset-studio/', 'magnifying_glass'],
      ['Treasure', '/asset-studio/#search-treasure', 'coins'],
      ['Gems', '/asset-studio/#search-gems-and-crystals', 'gem'],
      ['Game room', '/asset-studio/#search-game-room', 'joystick']] },
    { name: 'Minecraft', icon: 'cube', accent: 'lime', links: [
      ['Roblox to Minecraft', '/skins/', 'magic_wand'],
      ['Pack Shack', '/pack-shack/', 'shop'],
      ['Character editor', '/roblox-to-minecraft/convert/', 'shirt'],
      ['Skins', '/mcskins/', 'person'],
      ['Skin editor', '/mcskins/#/editor', 'pencil'],
      ['Servers', '/mcskins/#/servers', 'globe'],
      ['Capes', '/mcskins/#/capes', 'trophy'],
      ['Questions', '/mcskins/#/faq', 'book']] },
    { name: 'Roblox', icon: 'brick_wall', soon: true },
    { name: 'Sketch', icon: 'pencil', accent: 'pink', links: [
      ['Make hair and accessories', '/ugc/', 'pencil'],
      ['My pieces', '/ugc/#stuff', 'box'],
      ['Wear them', '/character/', 'shirt']] },
    { name: 'Games', icon: 'controller', accent: 'blue', links: [
      ['Wizard Arcade', '/skins/#play', 'joystick'],
      ['Drawbridge Simulator', 'https://polysw.itch.io/drawbridge-sim-2027', 'https://img.itch.zone/aW1nLzMzNzkxNDI3LmdpZg==/315x250%23c/%2FFQ75%2B.gif'],
      ['Spillway: Dam Simulator', 'https://polysw.itch.io/spillway-dam-simulator', 'https://img.itch.zone/aW1nLzMzNzkxMTIzLmdpZg==/315x250%23c/8zAf8U.gif'],
      ['Tides & Tackle', 'https://polysw.itch.io/tidesandtackle', 'https://img.itch.zone/aW1nLzMyNDcxNTU0LnBuZw==/315x250%23c/vMyFwm.png']] },
    { name: 'Asset packs', icon: 'box', accent: 'teal', links: [
      ['All packs', '/packs/', 'box'],
      ['Characters', '/packs/#characters', 'people'],
      ['Hats', '/packs/#accessories', 'shirt'],
      ['Pets', '/packs/#pets', 'paw_print'],
      ['Kits', '/packs/#kits', 'hammer']] },
    { name: 'More', icon: 'star', accent: 'purple', links: [
      ['Grug Gold', '/gold/', 'gem'],
      ['Tools', '/toolbox/', 'wrench'],
      ['Wallet', '/wallet/', 'coins'],
      ['Discord', 'https://discord.gg/3ENePvNGJy', 'speech_bubble'],
      ['itch.io', 'https://polysw.itch.io/', 'heart']] }
  ];
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  function tile(l) {
    var here = location.pathname + location.hash;
    var out = /^https:/.test(l[1]), pic = /^https:/.test(l[2]);
    var on = !out && here === l[1];
    return '<a class="gm-tile' + (pic ? ' gm-pic' : '') + '" href="' + esc(l[1]) + '"' + (out ? ' target="_blank" rel="noopener"' : '') + (on ? ' aria-current="page"' : '') + '>' +
      (pic ? '<img data-src="' + esc(l[2]) + '" alt="" width="315" height="250" referrerpolicy="no-referrer">' : '<i data-g-icon="' + l[2] + '"></i>') + '<b>' + esc(l[0]) + '</b></a>';
  }
  function sheet() {
    var d = document.createElement('div');
    d.className = 'gm'; d.id = 'gmenu'; d.hidden = true;
    d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-label', 'Menu');
    d.innerHTML = '<div class="gm-top"><a href="/" aria-label="Grug Digital home"><span data-g-logo="lockup"></span></a><button class="gm-close" type="button" aria-label="Close menu"><span></span><span></span></button></div>' +
      '<div class="gm-body">' + MENU.map(function (s) {
        if (s.soon) return '<section class="gm-sec gm-soon" aria-disabled="true"><h2><span class="gm-ic"><i data-g-icon="' + s.icon + '"></i></span>' + esc(s.name) + '<span class="g-pill g-pill--sm">Coming soon</span></h2></section>';
        return '<section class="gm-sec" data-g-accent="' + s.accent + '"><h2><span class="gm-ic"><i data-g-icon="' + s.icon + '"></i></span>' + esc(s.name) + '</h2><div class="gm-grid">' + s.links.map(tile).join('') + '</div></section>';
      }).join('') + '</div>';
    document.body.appendChild(d);
    if (window.GRUG && GRUG.hydrate) GRUG.hydrate(d);
    return d;
  }
  function wire() {
    var btns = [].slice.call(document.querySelectorAll('.gm-open'));
    if (!btns.length) return;
    var d = null, from = null;
    var close = function () {
      if (!d || d.hidden) return;
      d.hidden = true; document.documentElement.classList.remove('gm-lock');
      btns.forEach(function (b) { b.setAttribute('aria-expanded', 'false'); });
      if (from) try { from.focus(); } catch (e) {}
    };
    var open = function (b) {
      if (d) d.remove();   // built fresh each time, so the page you are on is marked
      {
        d = sheet();
        d.querySelector('.gm-close').addEventListener('click', close);
        d.addEventListener('click', function (e) { if (e.target.closest('a')) setTimeout(close, 0); });
      }
      d.querySelectorAll('img[data-src]').forEach(function (im) { im.src = im.getAttribute('data-src'); im.removeAttribute('data-src'); });
      from = b; d.hidden = false; d.scrollTop = 0; document.documentElement.classList.add('gm-lock');
      btns.forEach(function (x) { x.setAttribute('aria-expanded', 'true'); });
      d.querySelector('.gm-close').focus();
    };
    btns.forEach(function (b) { b.addEventListener('click', function () { open(b); }); });
    document.addEventListener('keydown', function (e) {
      if (!d || d.hidden) return;
      if (e.key === 'Escape') return close();
      if (e.key === 'Tab') {   // keep the keyboard inside the sheet
        var f = d.querySelectorAll('a[href],button'), first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    window.addEventListener('hashchange', close);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wire); else wire();
})();
