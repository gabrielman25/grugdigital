/* The 90s look's extras (December 2026), on every page that wears static/retro*.css:
   - the Nightlight Ring box (Grug Digital is member #10 of the ring at /nightlight/), put just above the footer
   - a fake browser status bar along the bottom, with a scrolling line
   - a little trail of stars after the mouse (mouse only, never on touch, off when the system asks for less motion)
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

  function start() { try { placeRing(); statusBar(); trail(); } catch (e) { /* the page works without the extras */ } }
  window.GrugRetro = { ring: RING, start: start };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
