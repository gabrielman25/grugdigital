/* The 90s look's extras (December 2026), on every page that wears static/retro*.css:
   - the Nightlight Ring box (Grug Digital is member #10 of the ring at /nightlight/), put just above the footer
   - a fake browser status bar along the bottom, with a scrolling line
   - a little trail of stars after the mouse (mouse only, never on touch, off when the system asks for less motion)
   - ads for Grug's asset packs on itch.io (static/itch-ads.js): a 468x60 banner under the page's header and another
     above the ring box (the Arcade has its own slots for them, in arcade/arcade.js)
   - now and then (SPOOKY of the banners, or always with ?spooky in the address) one of those banners is a strange one
     instead: never on the Arcade, the kids' and Pearls pages (retro-classic / retro-site) or the restaurants' page
   - a few GIFs from /nightlight/gif/ (GeoCities GIFs found on GifCities: decoration only, never promotional)
   It only adds things: it never changes or moves the page's own markup, so every page's scripts keep working.
   A page can say where the ring box goes with <div data-ring></div>, and set the status line with
   <body data-status="...">. <body data-no-trail> turns the trail off. */
(function () {
  if (window.GrugRetro) return;
  var RING = [
    ['Pinwheel Software', '/nightlight/pinwheel.html'],
    ['Glowworm Lane Fan Shrine', '/nightlight/glowshrine.html'],
    ['The Antechamber', '/nightlight/wg7/index.html'],
    ["Kestrel's Pixel Garden", '/nightlight/suspended.html'],
    ['Porch Light', '/nightlight/dana2600.html'],
    ["Kestrel's Pixel Garden 2.0", '/nightlight/kestrel_gbc.html'],
    ["sleepymoth's notebook", '/nightlight/sleepymoth.html'],
    ['FlashDisc Wiki', '/nightlight/vflash.html'],
    ['The Third Hour', '/nightlight/nesdev_thirdhour.html'],
    ['Grug Digital', '/']
  ];
  var ME = RING.length - 1;
  var SPOOKY = 0.06;
  var SPOOKS = [
    { href: 'https://rentahitman.com/rent-a-hitman', ext: true, cls: 'sp-hit', label: 'Rent-A-Hitman (a parody site)',
      html: '<b class="sp-t">RENT-A-HITMAN.COM</b><span class="sp-s">Problems? We make them go away. Discreet consultations, 24/7.</span><span class="sp-go">GET A QUOTE</span><span class="sp-fine">*results not typical</span>' },
    { href: 'https://enricks-mirror.github.io/index.html', ext: true, cls: 'sp-mir', label: "Enrick's Mirror",
      html: '<b class="sp-t">ENRICK\'S MIRROR</b><b class="sp-t sp-flip" aria-hidden="true">ENRICK\'S MIRROR</b><span class="sp-s">look into it. it has already looked into you.</span>' },
    { href: '/nightlight/orientation.html', ext: false, cls: 'sp-hos', label: 'Patient orientation video',
      html: '<span class="sp-h">H</span><span class="sp-mid"><b class="sp-t">PATIENT ORIENTATION</b><span class="sp-s">Your stay begins soon. Please watch the video before you are admitted.</span></span><span class="sp-go">WATCH NOW</span>' }
  ];
  var GIF = function (n, w, alt) { return '<img src="/nightlight/gif/' + n + '.gif" alt="' + (alt || '') + '" width="' + w + '" loading="lazy">'; };
  var GIFS = {
    home: [['moon_face_gold', 120], ['lantern_glow', 80], ['email_fire', 60, 'e-mail'], ['streetlamp_night', 70], ['new_yellow', 76]],
    dev: [['typing_pc', 90], ['floppy_spin', 54], ['smoking_pc', 60], ['heart_pc', 90], ['ha_pc', 60]],
    rest: [['mailbox', 70], ['clock_dancer', 70], ['digital_1200', 96], ['oil_lamp', 40]],
    legal: [['quill_ink', 90], ['hourglass', 70], ['floppy_question', 32]],
    site: [['floppy_dance', 80], ['heart_pc', 80], ['new_cyan', 66], ['firefly_cartoon', 80]],
    arcade: [['joystick_black', 80], ['arcade_stick', 90], ['siren_red', 50], ['floppy_spin', 50], ['new_fire', 50]]
  };
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  function el(tag, attrs, kids) {
    var e = document.createElement(tag);
    for (var k in attrs || {}) e.setAttribute(k, attrs[k]);
    (kids || []).forEach(function (c) { e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return e;
  }

  function ringBox() {
    var prev = RING[(ME - 1 + RING.length) % RING.length], next = RING[(ME + 1) % RING.length];
    var others = RING.filter(function (r, i) { return i !== ME; });
    var rand = el('a', { href: others[0][1] }, ['Random']);
    rand.addEventListener('click', function () { rand.href = others[Math.floor(Math.random() * others.length)][1]; });
    var box = el('div', { 'class': 'ring90', role: 'navigation', 'aria-label': 'Nightlight Ring' }, [
      el('div', {}, ['This site is a member of the ', el('a', { href: '/nightlight/' }, ['Nightlight Ring']), '.']),
      el('div', { 'class': 'ring90-nav' }, [
        '[ ', el('a', { href: prev[1], title: prev[0] }, ['<< Prev']), ' | ', rand, ' | ',
        el('a', { href: '/nightlight/' }, ['List Sites']), ' | ', el('a', { href: next[1], title: next[0] }, ['Next >>']), ' ]'
      ]),
      el('div', { 'class': 'ring90-fine' }, ['Best viewed at 800x600 in Netscape Navigator 4.0 (or anything newer)'])
    ]);
    return box;
  }

  function placeRing() {
    if (document.querySelector('.ring90')) return;
    var spot = document.querySelector('[data-ring]');
    var box = ringBox();
    if (spot) { spot.appendChild(box); return; }
    var foot = document.querySelector('footer.foot, #Footer, body > footer, main ~ footer');
    if (foot && foot.parentNode) { foot.parentNode.insertBefore(box, foot); return; }
    var main = document.querySelector('body > main') || document.body;
    main.appendChild(box);
  }

  function statusBar() {
    if (document.getElementById('status90')) return;
    var line = document.body.getAttribute('data-status') ||
      'Welcome to Grug Digital ... free blocky games, an avatar studio and free tools for restaurants ... a proud member of the Nightlight Ring since 2026 ... ';
    var bar = el('div', { id: 'status90', 'aria-hidden': 'true' }, [el('b', {}, ['Document: Done']), el('span', {}, [line])]);
    document.body.appendChild(bar);
    document.body.classList.add('has-status90');
  }

  function trail() {
    if (reduce || document.body.hasAttribute('data-no-trail')) return;
    if (!(window.matchMedia && matchMedia('(pointer: fine)').matches)) return;
    var last = 0, chars = ['*', '+', '.'], cols = ['#ffff66', '#ff66cc', '#66ffff', '#9be33c'];
    addEventListener('mousemove', function (e) {
      var now = Date.now(); if (now - last < 45) return; last = now;
      var d = el('span', { 'class': 'trail90', 'aria-hidden': 'true' }, [chars[Math.floor(Math.random() * 3)]]);
      d.style.left = (e.clientX + 10) + 'px'; d.style.top = (e.clientY + 10) + 'px';
      d.style.color = cols[Math.floor(Math.random() * cols.length)];
      document.body.appendChild(d);
      requestAnimationFrame(function () { d.style.transform = 'translateY(26px)'; d.style.opacity = '0'; });
      setTimeout(function () { d.remove(); }, 800);
    }, { passive: true });
  }

  function kind() {
    if (document.querySelector('link[href="/static/retro-classic.css"]')) return 'classic';
    if (document.querySelector('link[href="/static/retro-site.css"]')) return 'site';
    return 'modern';
  }
  function spookyHere() {
    var th = document.documentElement.getAttribute('data-theme');
    return kind() === 'modern' && th !== 'rest';
  }
  var forced = /[?&]spooky\b/.test(location.search), spooked = false;
  function spook() {
    var s = SPOOKS[Math.floor(Math.random() * SPOOKS.length)];
    return '<a class="spook ' + s.cls + '" href="' + s.href + '"' + (s.ext ? ' target="_blank" rel="noopener"' : '') + ' aria-label="' + s.label + '">' + s.html + '</a>';
  }
  function adSlot(where, before) {
    var IA = window.GrugItchAds;
    var box = el('div', { 'class': 'ad90' }, [el('span', { 'class': 'ad90-k' }, ['ADVERTISEMENT'])]);
    var holder = el('div', { 'class': 'ad90-in' });
    box.appendChild(holder);
    if (before) where.parentNode.insertBefore(box, where); else where.parentNode.insertBefore(box, where.nextSibling);
    if (spookyHere() && !spooked && (forced || Math.random() < SPOOKY)) { spooked = true; holder.innerHTML = spook(); return; }
    if (!IA) { box.remove(); return; }
    IA.load().then(function () { var p = IA.take(); if (p) holder.innerHTML = IA.banner(p); else box.remove(); });
  }
  function ads() {
    if (kind() === 'classic' || document.querySelector('.ad90')) return;   // the Arcade has its own ad slots
    var top = document.querySelector('header.top, header.hero, main.solo, main.doc, .site-top');
    if (top) adSlot(top, top.matches('main.solo, main.doc'));
    var ring = document.querySelector('.ring90'); if (ring) adSlot(ring, true);
  }
  function gifs() {
    if (document.querySelector('.gifs90')) return;
    var k = kind(), th = document.documentElement.getAttribute('data-theme');
    var set = k === 'classic' ? GIFS.arcade : k === 'site' ? GIFS.site : th === 'dev' ? GIFS.dev : th === 'rest' ? GIFS.rest :
      document.querySelector('link[href="/static/legal.css"]') ? GIFS.legal : GIFS.home;
    var strip = el('div', { 'class': 'gifs90', 'aria-hidden': 'true' });
    strip.innerHTML = set.map(function (g) { return GIF(g[0], g[1], g[2]); }).join('');
    var ring = document.querySelector('.ring90'); if (ring) ring.parentNode.insertBefore(strip, ring);
    if (k === 'classic') {   // a few more in the Arcade's own boxes
      var sh = document.querySelector('#Spotlight .StandardBoxHeader span'); if (sh) sh.insertAdjacentHTML('beforeend', ' ' + GIF('new_yellow', 46, 'new'));
      var gen = document.getElementById('Genres');
      if (gen) gen.insertAdjacentHTML('afterend', '<div class="gifbox90" aria-hidden="true">' + GIF('joystick_black', 60) + GIF('floppy_spin', 40) + '<br>' + GIF('siren_blue', 36) + GIF('siren_red', 36) + '<br><span>GRUG ARCADE<br>est. 2026</span></div>');
      var uc = document.querySelector('.UnderCon'); if (uc && !uc.querySelector('.uc90')) uc.insertAdjacentHTML('afterbegin', '<img class="uc90" src="/nightlight/gif/uc_barrier.gif" alt="Under construction" width="160">');
    }
    if (document.querySelector('main.solo') && !document.querySelector('.uc90')) {
      var h = document.querySelector('main.solo h1'); if (h) h.insertAdjacentHTML('beforebegin', '<img class="uc90" src="/nightlight/gif/uc_stickman.gif" alt="" width="200">');
    }
  }

  function start() { try { placeRing(); gifs(); ads(); statusBar(); trail(); } catch (e) { /* the page works without the extras */ } }
  window.GrugRetro = { ring: RING, spooks: SPOOKS, start: start };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
