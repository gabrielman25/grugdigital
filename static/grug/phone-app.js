/* The site as an app, on phones only (the owner's call, December 2026).
   functions/_middleware.js puts a few lines first in every page's <body> (PHONE there): a phone loads this file and
   phone-app.css, a computer or a tablet loads neither. What it does:

   1. FULL SCREEN is a button on the bar at the bottom, on every page (the owner's call, December 30, 2026: offered, never asked for, and
      nothing stands over a page). In full screen the same button says Exit. A phone whose browser can't do it (iPhone) has no such
      button, nor has the installed app, which is full screen already.
   2. ONE WINDOW. A browser drops full screen on every page load, so links open in a frame that
      fills the screen while this window stays: the pages slide, and the address, the title and Back stay right. The page
      left behind is really gone (its 3D, timers and workers are stopped). Other sites open in a new tab. A phone
      without full screen opens pages the usual way, with a soft fade (@view-transition in the CSS).
   3. THE LOOK. The page's own top bar becomes an app bar (Back, the name), and pages that scroll get the tabs at the
      bottom: Home, Swipe, Ask Megan, Packs, Menu (tabBar). A maker's page has no tabs: Back is in its bar. TABS lists the pages with tabs, NAMES the short names.

   4. ASK MEGAN is the actual Studio chat. Quick finder (phone-ask.js) opens over a maker or from Menu. A finger moves from tab to tab (swipeStart, swipeMove, swipeEnd; the
      page listens, see "from tab to tab with a finger"): the next page comes along with it, and the tabs stand still meanwhile (#pa-dock).

   5. THE INSTALL BAR, at the very bottom of every page (the owner's call), under the tabs. Install goes once the site is installed. It
      belongs to the window that stays, so it holds still while pages slide. Under it is a safe zone (--pa-zone) in the bar's own colour:
      Android writes its "to exit full screen" message over the bottom edge for a few seconds, and would cover the bar. It opens the browser's own install dialog
      (static/grug/app.webmanifest; no service worker, Chrome doesn't need one, so nothing old is ever served). Chrome
      only offers that dialog after a tap and half a minute on the site; before that, and on iPhone, the bar shows how to
      add it by hand. Games fill the screen and have no bar. The Avatar Maker and the skin converter are apps of their own
      (OWN): they open outside the frame, with their own manifests and no bar.

      Beside it stands Full screen or Exit, and at the left the previous and the next page (steps, turn): they move through what was opened
      here, never out of the site, and the one with nowhere to go is grey. The installed app keeps the bar for those two.

   6. HAPTICS (the owner's call): the phone answers a finger with a very short vibration. FEEL has the few feels, kind() picks one
      for whatever is touched, so a page needs no code. data-haptic="roll" (or any other name) on an element picks its feel,
      data-haptic="off" keeps it still, and a script may call GrugPhone.feel('edge'). Android only: iPhone has none for websites.
      At the end of the menu people pick Off, Light, Medium or Strong; Strong is the default.

   A page with steps of its own (the store) sets window.GRUG_STEP(url, y): Back and links inside it stay in the page.
   window.GrugPhone: go(url), back(), full(), canFull(), turnFull(), install(), feel(name), ask(text) */
(function () {
  if (window.GrugPhone) return;
  var W = window, D = document, H = D.documentElement, framed = W.top !== W, path = location.pathname;
  var shell = framed ? W.parent.GrugPhone : null;
  var calm = matchMedia('(prefers-reduced-motion:reduce)');
  var raf = W.requestAnimationFrame.bind(W);

  var ICON = {   // the brand kit's own icons
    arrow_right_from_bracket: 'M4 1a1 1 0 0 1 0 2H3v10h1a1 1 0 1 1 0 2H2a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1z M9.293 3.293a1 1 0 0 1 1.414 0l4 4a1 1 0 0 1 0 1.414l-4 4a1 1 0 1 1-1.414-1.414L11.586 9H6a1 1 0 0 1 0-2h5.586L9.293 4.707a1 1 0 0 1 0-1.414',
    arrow_up: 'M8 1a1 1 0 0 1 .707.293l6 6a1 1 0 1 1-1.414 1.414L9 4.414V14a1 1 0 0 1-2 0V4.414L2.707 8.707a1 1 0 1 1-1.414-1.414l6-6 .073-.066A1 1 0 0 1 8 1',
    dice: 'M13.5 5A1.5 1.5 0 0 1 15 6.5v7a1.5 1.5 0 0 1-1.5 1.5h-7A1.5 1.5 0 0 1 5 13.5V12h4.5A2.5 2.5 0 0 0 12 9.5V5z M9.5 1A1.5 1.5 0 0 1 11 2.5v7A1.5 1.5 0 0 1 9.5 11h-7A1.5 1.5 0 0 1 1 9.5v-7A1.5 1.5 0 0 1 2.5 1zM3 8a1 1 0 1 0 0 2 1 1 0 0 0 0-2m3-3a1 1 0 1 0 0 2 1 1 0 0 0 0-2m3-3a1 1 0 1 0 0 2 1 1 0 0 0 0-2',
    magnifying_glass: 'M6.5 1a5.5 5.5 0 0 1 4.437 8.749l3.556 2.846a1.351 1.351 0 1 1-1.898 1.898l-2.846-3.556A5.5 5.5 0 1 1 6.5 1m0 2a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7',
    house: 'M7.316 1.14a1 1 0 0 1 1.368 0l6.394 5.995a.5.5 0 0 1-.342.865H13v7h-3v-3a2 2 0 0 0-4 0v3H3V8H1.264a.5.5 0 0 1-.341-.865z',
    magic_wand: 'M11.647 6.354 3 15l-2-2 8.646-8.646zM13.269 10.308 15 11l-1.731.691L12.5 14l-.77-2.309L10 11l1.73-.692L12.5 8zM4 5h1v1H4v1H3V6H2V5h1V4h1zM15 3l-2.646 2.646-2-2L13 1zM7 2h1v1H7v1H6V3H5V2h1V1h1z',
    heart: 'M11.623 2A3.377 3.377 0 0 1 15 5.377v.258c0 .88-.32 1.73-.9 2.392L8 15 1.9 8.027A3.63 3.63 0 0 1 1 5.635v-.258a3.377 3.377 0 0 1 6.014-2.11L8 4.5l.986-1.232A3.38 3.38 0 0 1 11.623 2',
    box: 'M11 5v9.817c-.258.118-.54.183-.828.183H3a2 2 0 0 1-2-2V5.828c0-.289.065-.57.183-.828zM14.72 1.985c.177.298.28.644.28 1.015v7.172a2 2 0 0 1-.586 1.414L12 14V4.707zM13 1c.37 0 .716.103 1.014.278L11.293 4H2l2.414-2.414A2 2 0 0 1 5.828 1z',
    grid_fine: 'M13 1a2 2 0 0 1 2 2v10a2 2 0 0 1-1.796 1.99L13 15H3l-.204-.01a2 2 0 0 1-1.785-1.786L1 13V3a2 2 0 0 1 2-2zM3 11v2h2v-2zm4 0v2h2v-2zm4 0v2h2v-2zM3 9h2V7H3zm4 0h2V7H7zm4 0h2V7h-2zM3 5h2V3H3zm4 0h2V3H7zm4 0h2V3h-2z',
    arrow_right: 'M7.293 1.293a1 1 0 0 1 1.414 0l6 6a1 1 0 0 1 0 1.414l-6 6a1 1 0 0 1-1.414-1.414L11.586 9H2a1 1 0 0 1 0-2h9.586L7.293 2.707a1 1 0 0 1 0-1.414',
    arrow_left: 'M7.293 1.293a1 1 0 1 1 1.414 1.414L4.414 7H14a1 1 0 0 1 0 2H4.414l4.293 4.293a1 1 0 0 1-1.414 1.414l-6-6a1 1 0 0 1 0-1.414z',
    cross: 'M12.293 2.293a1 1 0 0 1 1.414 1.414L9.414 8l4.293 4.293a1 1 0 1 1-1.414 1.414L8 9.414l-4.293 4.293a1 1 0 1 1-1.414-1.414L6.586 8 2.293 3.707a1 1 0 1 1 1.414-1.414L8 6.586z',
    share: 'M14 11a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1v-2a1 1 0 1 1 2 0v1h10v-1a1 1 0 0 1 1-1 M7.37 1.225a1 1 0 0 1 1.337.068l4 4a1 1 0 0 1-1.414 1.414L9 4.414V10a1 1 0 0 1-2 0V4.414L4.707 6.707a1 1 0 0 1-1.414-1.414l4-4z',
    add: 'M13 1a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2zM8.005 3.005a1 1 0 0 0-1 1V7H4a1 1 0 0 0 0 2h3.005v3.005a1 1 0 0 0 2 0V9H12a1 1 0 0 0 0-2H9.005V4.005a1 1 0 0 0-1-1',
    expand: 'M5.293 9.293a1 1 0 1 1 1.414 1.414L4.414 13H5a1 1 0 1 1 0 2H2a1 1 0 0 1-1-1v-3a1 1 0 1 1 2 0v.586zM9.293 9.293a1 1 0 0 1 1.414 0L13 11.586V11a1 1 0 1 1 2 0v3a1 1 0 0 1-1 1h-3a1 1 0 1 1 0-2h.586l-2.293-2.293a1 1 0 0 1 0-1.414M5 1a1 1 0 0 1 0 2h-.586l2.293 2.293a1 1 0 1 1-1.414 1.414L3 4.414V5a1 1 0 0 1-2 0V2a1 1 0 0 1 1-1zM14 1a1 1 0 0 1 1 1v3a1 1 0 1 1-2 0v-.586l-2.293 2.293a1 1 0 1 1-1.414-1.414L11.586 3H11a1 1 0 1 1 0-2z'
  };
  function icon(n) { return '<svg viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="' + ICON[n] + '"/></svg>'; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var OWN = /^\/(avatar-maker|roblox-to-minecraft\/convert)\//;               // apps with their own manifest
  var BARE = /^\/(arcade\/.|living-wallpaper\/play\/|sketch\/|book-restoration-simulator\/)/;   // full-screen games: no install bar. A game page of the Games section has Full screen and Install in its own menu instead (the owner's call, January 1, 2027): GrugPhone.canFull(), .full(), .turnFull(), .offered(), .install()
  function store(k, v) { try { if (v === undefined) return sessionStorage.getItem(k); if (v === null) sessionStorage.removeItem(k); else sessionStorage.setItem(k, v); } catch (e) { return null; } }

  /* ---------- haptics ---------- */
  // milliseconds: on, off, on… A browser has no strength setting, only time: a motor needs about 50 to reach full speed, so a longer
  // hit is a harder one. 5 to 22 could not be felt at all on the owner's phone, 16 to 48 was too weak ("same length, but stronger").
  // Three strengths, light, medium, strong: people pick one at the end of the menu. Over about 90 in one go it is a buzz, not a hit
  var FEEL = {
    notch: [[12], [18], [26]],     // a slider passing a step
    tick: [[25], [36], [48]],      // a tab, a chip, a colour, a tile
    tap: [[32], [45], [60]],       // a button, a link to another page
    edge: [[40], [55], [70]],      // a swiped card is far enough to count
    leave: [[28], [40], [52]],     // a card is skipped
    firm: [[48], [64], [84]],      // the round buttons
    roll: [[20, 32, 24, 30, 28, 28, 45], [30, 32, 36, 30, 42, 28, 64], [40, 34, 48, 32, 56, 30, 84]],   // Shuffle, Random
    double: [[28, 60, 50], [40, 58, 66], [54, 56, 86]]   // Like, a download that is ready, installed
  };
  var RANK = { notch: 0, tick: 1, leave: 1, tap: 1, edge: 2, firm: 2, roll: 3, double: 3 }, HKEY = 'grug.phone.haptics', LEVELS = ['off', 'light', 'medium', 'strong'];
  var motor = 'vibrate' in navigator && !/iPhone|iPod/.test(navigator.userAgent), until = 0, strong = 0, refused = '';
  function haptics(v) {   // 0 off, 1 light, 2 medium, 3 strong; with a value, sets it. Strong unless picked: a phone set to less motion still answers a finger
    var n = -1; try { if (v !== undefined) localStorage.setItem(HKEY, LEVELS[v]); n = LEVELS.indexOf(localStorage.getItem(HKEY)); } catch (e) {}
    return motor ? n < 0 ? 3 : n : 0;
  }
  // this window makes every vibration, also for the page in the frame: it is the one that was tapped first.
  // true only means the browser took it: a phone on silent, in battery saver or with touch feedback off stays still and says nothing
  function feel(n) {
    var at = haptics(), f = FEEL[n] && at && FEEL[n][at - 1], now = performance.now(), ok = false; if (!f) return false;
    if (now < until && RANK[n] <= strong) return true;   // one press, one feel; nothing cuts a longer one short
    try { ok = navigator.vibrate(f); } catch (e) {}
    refused = ok ? '' : n;   // before the first finger has lifted a browser says no: again() asks once more when it has
    if (ok) { strong = RANK[n]; until = now + Math.max(n === 'notch' ? 62 : 80, f.reduce(function (a, b) { return a + b; }, 0) + (n === 'notch' ? 34 : 0)); }
    return ok;
  }
  function again() { if (refused) { var n = refused; refused = ''; feel(n); refused = ''; } }

  /* ---------- the tabs: Home, Swipe, Megan's chat box, Packs, Menu. A page draws them; the window that stays draws the same ones while pages move ---------- */
  var ORDER = ['home', 'swipe', 'ask', 'packs', 'menu'], URLS = { home: '/', swipe: '/roblox-classic-clothing/', ask: '/asset-studio/?mode=standard#ask', packs: '/packs/' };
  var FONT = "'Schibsted Grotesk','Helvetica Neue',Arial,sans-serif";
  function tabBar(here) {
    return '<style>:host{all:initial}*{box-sizing:border-box}a,button{all:unset;box-sizing:border-box;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation}' +
      '.tabs{position:fixed;z-index:2147483000;left:0;right:0;bottom:var(--pa-low,0px);display:flex;align-items:center;height:calc(var(--pa-tab) + var(--pa-safe,0px));padding:0 .2rem var(--pa-safe,0px);background:var(--g-surface,#fff);color:var(--g-muted,#5F5B55);box-shadow:0 -6px 20px rgba(31,26,23,.07);font:750 .72rem/1 ' + FONT + ';letter-spacing:-.01em;-webkit-user-select:none;user-select:none}' +
      '.tabs>*{flex:1 1 0;min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.3rem;height:var(--pa-tab);transition:color .2s}' +
      '.tabs i{display:grid;place-items:center;width:3.1rem;height:1.95rem;border-radius:1rem;transition:background-color .25s,transform .2s cubic-bezier(.3,1.6,.5,1)}svg{width:1.35rem;height:1.35rem;display:block}' +
      '.tabs .on{color:var(--g-text,#1F1A17)}.tabs .on i{background:#9BE338;color:#1F1A17}.tabs>*:active i{transform:scale(.88)}:focus-visible{outline:3px solid var(--g-text,#1F1A17);outline-offset:-3px;border-radius:.8rem}' +
      '.tabs .ask{flex:0 0 8.1rem;height:2.9rem;flex-direction:row;justify-content:flex-start;gap:.45rem;padding:0 .4rem;margin:0 .15rem;border-radius:2rem;background:var(--g-surface-3,#E9E9E5);color:var(--g-text,#1F1A17);font-size:.88rem;font-weight:800;letter-spacing:-.03em;white-space:nowrap;transition:background-color .25s,transform .2s cubic-bezier(.3,1.6,.5,1)}' +
      '.tabs .ask img{width:2.15rem;height:2.15rem;border-radius:50%;background:#D8C6A2;object-fit:cover}.tabs .ask.on{background:#9BE338;color:#1F1A17}.tabs .ask:active{transform:scale(.95)}' +
      '@media (max-width:370px){.tabs .ask{flex-basis:7.7rem;font-size:.82rem;gap:.35rem;margin:0}.tabs i{width:2.8rem}}@media (prefers-reduced-motion:reduce){*{transition:none!important}}</style><nav class="tabs" aria-label="App">' +
      [['Home', 'home', 'house'], ['Swipe', 'swipe', 'heart'], ['Ask Megan', 'ask'], ['Packs', 'packs', 'box'], ['Menu', 'menu', 'grid_fine']].map(function (t) {
        var at = ' data-t="' + t[1] + '" class="' + (t[1] === 'ask' ? 'ask' : '') + (t[1] === here ? ' on" aria-current="page"' : '"');
        var face = t[2] ? '<i>' + icon(t[2]) + '</i>' : '<img src="/static/grug/tools/megan-head-128.webp" alt="" width="34" height="34">';
        return URLS[t[1]] ? '<a href="' + URLS[t[1]] + '"' + at + '>' + face + t[0] + '</a>' : '<button type="button" aria-haspopup="dialog"' + at + '>' + face + t[0] + '</button>';
      }).join('') + '</nav>';
  }
  function light(r, k) { [].forEach.call(r.querySelectorAll('.tabs>*'), function (a) { a.classList.toggle('on', a.dataset.t === k); }); }

  /* ---------- the window that stays: the box, full screen, the frames ---------- */
  function Shell() {
    var wide = H.requestFullscreen || H.webkitRequestFullscreen;
    var can = !!wide && !!(D.fullscreenEnabled || D.webkitFullscreenEnabled) && store('pa.nofs') !== '1';
    var installed = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches ||
      (matchMedia('(display-mode: fullscreen)').matches && !D.fullscreenElement);
    var here = history.state && history.state.pa, idx = here || 0, top = here === undefined || here === null ? 0 : Math.max(+store('pa.top') || 0, idx), on = false, view = null, seq = 0, warm = { gl: [], work: [], audio: [] };
    var BLOCK = ['resize', 'scroll', 'keydown', 'keyup', 'pointerdown', 'pointermove', 'pointerup', 'mousemove', 'touchstart', 'touchmove', 'touchend', 'wheel', 'click', 'message', 'hashchange', 'storage', 'blur', 'focus', 'visibilitychange', 'beforeunload', 'error', 'unhandledrejection'];

    function full() { return installed || !!(D.fullscreenElement || D.webkitFullscreenElement); }

    // what the first page starts is noted, so it can be stopped when that page is left
    if (!OWN.test(path)) {
      try {
        var get = HTMLCanvasElement.prototype.getContext;
        HTMLCanvasElement.prototype.getContext = function (t) { var c = get.apply(this, arguments); if (c && /webgl/.test(t) && warm.gl.indexOf(c) < 0) warm.gl.push(c); return c; };
        [['Worker', warm.work], ['AudioContext', warm.audio]].forEach(function (p) {
          var K = W[p[0]]; if (!K || !W.Proxy) return;
          W[p[0]] = new Proxy(K, { construct: function (T, a, n) { var o = Reflect.construct(T, a, n === W[p[0]] ? T : n); p[1].push(o); return o; } });
        });
      } catch (e) {}
    }

    /* the box */
    // full screen is offered, never asked for (the owner's call, December 30, 2026): the button on the bar at the bottom, and nothing over the page
    function enter() {
      var p, no = function () { can = false; store('pa.nofs', '1'); paint(); };   // the phone said no
      try { p = wide.call(H, { navigationUI: 'hide' }); } catch (e) { return no(); }
      if (p && p.catch) p.catch(no);
    }
    function exit() { try { (D.exitFullscreen || D.webkitExitFullscreen).call(D); } catch (e) {} }
    D.addEventListener('fullscreenchange', paint); D.addEventListener('webkitfullscreenchange', paint);
    var quiet = false, active = function () { return !quiet && (on || can || full()); };   // pages open in the frame, so a tap on Full screen holds from then on
    function sameSite(u) { return u.origin === location.origin; }
    function follow(u, w, replace) {   // true: this window takes it from here
      if (!/^https?:$/.test(u.protocol)) return false;
      if (!sameSite(u)) { W.open(u.href, '_blank', 'noopener'); return true; }
      if (OWN.test(u.pathname) && !OWN.test(path)) { setTimeout(function () { stop = {}; quiet = true; W.location.href = u.href; }, 0); return true; }
      if (/\.(?!html?$)[a-z0-9]{2,5}$/i.test(u.pathname)) return false;   // a file
      go(u.href, { replace: replace }); return true;
    }
    // every page that shows, wherever it came from, hands its links over
    function adopt(w) {
      try { if (w.__pa || !w.document) return; w.__pa = 1; } catch (e) { return; }
      if (w.navigation && w.navigation.addEventListener) {
        w.navigation.addEventListener('navigate', function (e) {
          if (!active() || !e.cancelable || e.hashChange || e.downloadRequest != null || e.formData || e.navigationType === 'traverse') return;
          if (e.destination.sameDocument) return;
          if (e.navigationType === 'reload' && w !== W) return;
          if (follow(new URL(e.destination.url), w, e.navigationType !== 'push')) e.preventDefault();
        });
      }
      w.addEventListener('click', function (e) {
        if (!active() || e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey) return;
        var a = e.composedPath ? e.composedPath().find(function (n) { return n.tagName === 'A' && n.href; }) : e.target.closest('a[href]');
        if (!a || a.hasAttribute('download')) return;
        var u = new URL(a.href), blank = /^_blank$/i.test(a.target);
        if (blank ? !sameSite(u) : !!w.navigation) return;
        if (!blank && u.hash && u.href.split('#')[0] === w.location.href.split('#')[0]) return;
        if (follow(u, w)) e.preventDefault();
      });
      if (w !== W) {
        ['hashchange', 'popstate'].forEach(function (n) { w.addEventListener(n, function () { sync(w); }); });
        ['pushState', 'replaceState'].forEach(function (n) { var f = w.history[n]; w.history[n] = function () { var r = f.apply(w.history, arguments); sync(w); return r; }; });
      }
    }
    function sync(w) {
      if (!view || view.win() !== w) return;
      try {
        if (w.location.href !== location.href && /^http/.test(w.location.href)) history.replaceState(Object.assign({}, history.state, { pa: idx }), '', w.location.href);
        if (w.document.title) D.title = w.document.title;
      } catch (e) {}
    }
    function go(url, o) {
      o = o || {};
      var u = new URL(url, location.href);
      if (step(u)) { mind(); if (o.replace) history.replaceState({ pa: idx }, '', u.href); else push(u.href); cur().GRUG_STEP(u.href); arrows(); return; }
      if (!active()) { if (o.replace) location.replace(u.href); else location.href = u.href; return; }
      mind();
      if (o.replace) history.replaceState({ pa: idx }, '', u.href);
      else push(u.href);
      show(u.href, o.how || 'push');
    }
    function push(u) { top = ++idx; store('pa.top', top); history.pushState({ pa: idx }, '', u); }
    function mind() { try { history.replaceState(Object.assign({}, history.state, { pa: idx, y: cur().scrollY }), ''); } catch (e) {} }
    // the page on show has steps of its own (GRUG_STEP: the store's tools) and this is one of them: it draws it, no new frame
    function step(u) { try { return !!cur().GRUG_STEP && u.pathname === cur().location.pathname; } catch (e) { return false; } }
    function cur() { return view ? view.win() : W; }
    function page() { try { return cur().__paPage || {}; } catch (e) { return {}; } }
    W.addEventListener('popstate', function (e) {
      var s = e.state || {}, n = s.pa || 0, how = n < idx ? 'back' : 'push';
      if (step(location)) { idx = n; e.stopImmediatePropagation(); if (asking) hush2('back'); cur().GRUG_STEP(location.href, s.y || 0); return arrows(); }
      if (!on && (s.pa === undefined || location.pathname === path)) return arrows();   // after a reload the pages before it are still steps of ours
      e.stopImmediatePropagation();
      idx = n; show(location.href, how, s.y);
    });

    /* previous and next page, on the bar at the very bottom. They move through what was opened here and never out of the site: at either end the button is grey.
       An open menu or chat is what "previous" closes first. navigation: the browser's own list, for pages that load whole (an iPhone, or no full screen) */
    function steps() {
      var f = view && cur().navigation, n = W.navigation, whole = !on && !active(), p = page();
      return { shut: asking || !!(p.menu && p.menu.up()),
        prev: idx > 0 || !!(f && f.canGoBack) || whole && (n ? n.canGoBack : D.referrer.indexOf(location.origin + '/') === 0 && history.length > 1),
        next: idx < top || !!(f && f.canGoForward) || whole && !!(n && n.canGoForward) };
    }
    function arrows() {   // and Megan's face, on the pages without tabs (the makers)
      if (!strip) return; var s = {}, r = strip.shadowRoot; try { s = steps(); } catch (e) {}
      r.querySelector('.prev').disabled = !(s.shut || s.prev); r.querySelector('.next').disabled = !s.next;
      try { r.querySelector('.meg').hidden = !!cur().document.getElementById('pa-tabs') || asking; } catch (e) {}
    }
    function turn(d) {
      if (busy) return; var s = steps();
      if (d < 0 && s.shut) { if (asking) hush2('back'); else page().menu.close(); return arrows(); }
      if (d < 0 ? s.prev : s.next) { mind(); if (d < 0) history.back(); else history.forward(); }
    }

    // a page in its frame. done(): it is drawn and can be shown
    function mount(url, y, done) {
      var box = D.createElement('div'), f = D.createElement('iframe'), me = { box: box, f: f, win: function () { return f.contentWindow; } };
      box.className = 'pa-view'; f.id = 'pa-frame'; f.title = 'Grug Digital';
      f.setAttribute('allow', 'fullscreen; autoplay; clipboard-read; clipboard-write; camera; microphone; gamepad; accelerometer; gyroscope; screen-wake-lock; web-share');
      f.setAttribute('allowfullscreen', ''); box.appendChild(f);
      me.fit = function () {   // a page made for a fixed width (the 90s pages) is shown whole
        var m, n = 0;
        try { m = f.contentDocument.querySelector('meta[name=viewport]'); n = m && +(/width\s*=\s*(\d+)/.exec(m.content) || [])[1]; } catch (e) {}
        var s = n > innerWidth ? innerWidth / n : 1;
        f.style.width = 100 / s + '%'; f.style.height = 100 / s + '%'; f.style.transform = s < 1 ? 'scale(' + s + ')' : '';
      };
      me.ready = function () {
        if (me.done || me.dead) return; me.done = true;
        adopt(f.contentWindow); me.fit(); if (view === me) settle(me);
        if (y) { var t0 = Date.now(), again = function () { try { var w = f.contentWindow; if (Math.abs(w.scrollY - y) > 2) w.scrollTo(0, y); if (w.scrollY < y - 2 && Date.now() - t0 < 2500) setTimeout(again, 120); } catch (e) {} }; again(); }
        done(me);
      };
      f.addEventListener('load', function () {
        try { if (f.contentWindow.location.href === 'about:blank') return; } catch (e) {}
        me.ready(); if (!me.dead) { adopt(f.contentWindow); me.fit(); sync(f.contentWindow); }
      });
      f.src = url; H.appendChild(box); setTimeout(me.ready, 1600);
      return me;
    }
    var after = null;   // what to do once the page that is on its way stands
    function settle(me) { if (after) { setTimeout(after, 420); after = null; } if (strip) strip.close(); try { bottom(me.win().location.pathname); } catch (e) {} sync(me.win()); appNow(); }
    function begin() { if (!on) { on = true; setTimeout(leave, 0); } }
    function tidy(me) {   // only the page on show is left
      me.box.style.zIndex = '';
      [].forEach.call(D.querySelectorAll('.pa-view'), function (b) { if (b !== me.box && (!view || b !== view.box)) b.remove(); });
      if (D.body) D.body.style.display = 'none';
      try { if (!asking) me.win().focus(); } catch (e) {}
    }
    var EASE = 'cubic-bezier(.22,.8,.26,1)';
    function show(url, how, y) {
      var old = view, ask = asking; if (old) { old.dead = !old.done; old.f.id = 'pa-old'; }
      begin();
      var me = mount(url, y, function () {
        var box = me.box, end = function () { tidy(me); }, a; if (view !== me) return;
        box.style.visibility = '';
        if (ask && asking) { end(); return hush2(how); }   // Megan's chat slides away over the new page
        if (!box.animate || calm.matches) return end();
        var ease = { duration: 300, easing: EASE, fill: 'both' };
        if (how === 'back') {
          if (old) { old.box.style.zIndex = 2; old.box.animate([{ transform: 'none' }, { transform: 'translate3d(100%,0,0)' }], ease); }
          a = box.animate([{ transform: 'translate3d(-24%,0,0)' }, { transform: 'none' }], ease);
        } else {
          box.style.zIndex = 2;
          if (old) old.box.animate([{ transform: 'none' }, { transform: 'translate3d(-24%,0,0)' }], ease);
          a = box.animate([{ transform: 'translate3d(100%,0,0)' }, { transform: 'none' }], ease);
        }
        a.onfinish = function () { a.cancel(); end(); };
      });
      me.box.style.visibility = 'hidden'; view = me;
    }

    /* Megan's quick finder (phone-ask.js, loaded when first wanted), and the tabs that stand still while things move */
    var chat = null, dock = null, asking = false, watch = null, busy = false, drag = null;
    function chatbox() {
      if (chat) return chat;
      chat = { host: D.createElement('div'), waiting: [] }; chat.host.id = 'pa-ask'; chat.host.hidden = true; H.appendChild(chat.host);
      var s = D.createElement('script'); s.src = '/static/grug/phone-ask.js?v=3d47b568ab';
      s.onload = function () {
        chat.box = W.GrugPhoneAsk({ host: chat.host, icon: icon, esc: esc, font: FONT, feel: feel, later: setTimeout, calm: calm, raf: raf, go: function (u) { if (u === '#menu') tab('menu'); else go(u); }, load: function (u) { return cur().fetch(u).then(function (r) { return r.json(); }); },
          menu: function (f) { var w = cur(); if (w.GRUG_MENU) f(w.GRUG_MENU.sections); else if (page().need) page().need(function () { f(w.GRUG_MENU.sections); }); else f([]); },
          typing: function (v) { H.classList.toggle('pa-typing', v); }, hide: function () { hush2('back'); } });
        chat.waiting.forEach(function (f) { f(); }); chat.waiting = [];
      };
      D.head.appendChild(s); return chat;
    }
    function bar2(v, k) {   // the tabs that stay: over everything while the chat is open or a page follows the finger
      if (!dock) { if (!v) return; dock = D.createElement('div'); dock.id = 'pa-dock'; dock.attachShadow({ mode: 'open' }).innerHTML = tabBar(k); H.appendChild(dock);
        dock.shadowRoot.addEventListener('click', function (e) { var b = e.target.closest('[data-t]'); if (b) { e.preventDefault(); e.stopPropagation(); tab(b.dataset.t); } }); }
      dock.hidden = !v; if (k !== undefined) light(dock.shadowRoot, k);
    }
    function key() { return asking ? 'ask' : page().menu && page().menu.up() ? 'menu' : page().root || ''; }
    function opened() {
      asking = true; bar2(true, 'ask'); H.classList.add('pa-asking'); arrows();
      if (W.CloseWatcher) try { watch = new CloseWatcher(); watch.onclose = function () { watch = null; hush2('back'); }; } catch (e) {}   // the phone's own Back closes it
    }
    function ask(text) {
      if (busy) return; chatbox();
      if (text) { var say = function () { chat.box.send(text); }; if (chat.box) say(); else chat.waiting.push(say); }
      if (asking) return;
      var did = store('pa.made'); if (did && !text) { store('pa.made', null); var tell = function () { chat.box.made(did); }; if (chat.box) tell(); else chat.waiting.push(tell); }   // something was made: she says what goes with it
      var from = ORDER.indexOf(key()) > 2 ? -1 : 1, h = chat.host; h.hidden = false; opened();
      if (h.animate && !calm.matches) h.animate([{ transform: 'translate3d(' + from * 30 + '%,0,0)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 260, easing: EASE });
    }
    function gone() { asking = false; if (watch) { try { watch.destroy(); } catch (e) {} watch = null; } if (chat) { chat.host.hidden = true; chat.host.style.cssText = ''; } H.classList.remove('pa-asking', 'pa-typing'); arrows(); }
    function hush2(how) {   // the chat goes away, to the side the next thing doesn't come from
      if (!asking) return; var h = chat.host, end = function () { gone(); bar2(false); }, a;
      light(dock.shadowRoot, page().root || ''); try { D.activeElement && D.activeElement.blur(); } catch (e) {}
      if (!h.animate || calm.matches) return end();
      a = h.animate([{ transform: 'none' }, { transform: 'translate3d(' + (how === 'push' ? -100 : 100) + '%,0,0)' }], { duration: 260, easing: EASE, fill: 'both' }); a.onfinish = function () { a.cancel(); end(); };
    }
    // a tab is pressed, on the page's bar or on the one that stays
    function tab(k) {
      if (busy) return; var f = key(), p = page();
      // Stay in the current conversation on a second tap. In particular, do
      // not put the lightweight tool finder over Studio or lose a draft.
      if (k === 'ask' && p.root === 'ask') {
        if (asking) return hush2('back');
        if (f === 'menu') return p.menu.close();
        var studio = cur().document.getElementById('studio');
        var field = studio && studio.shadowRoot && studio.shadowRoot.querySelector('.chat textarea');
        if (field) field.focus({ preventScroll: true });
        return;
      }
      if (k === 'menu') { if (!p.menu) { after = function () { page().menu && page().menu.open(); }; return go('/', { how: 'back' }); } if (asking) hush2('push'); p.menu.up() ? p.menu.close() : p.menu.open(); return; }   // a maker has no menu of its own: Home has
      var how = ORDER.indexOf(k) < ORDER.indexOf(f) ? 'back' : 'push';
      if (p.path === URLS[k]) { if (asking) return hush2(how); if (f === 'menu') return p.menu.close(); return cur().scrollTo({ top: 0, behavior: calm.matches ? 'auto' : 'smooth' }); }
      if (f === 'menu') p.menu.close();
      if (dock) light(dock.shadowRoot, k);
      go(URLS[k], { how: how });
    }

    /* a finger moves from tab to tab: the next one comes along with it. dir 1 is the tab to the right */
    var SKIN = { home: 'Grug Digital', swipe: 'Roblox wearables', ask: 'Ask Megan', packs: 'Packs' };
    function swipeStart(dir) {
      if (busy || drag || (strip && strip.busy())) return false;
      var f = key(), at = ORDER.indexOf(f), to = ORDER[at + dir]; if (at < 0 || !to) return false;
      var p = page(), d = { dir: dir, from: f, to: to, w: innerWidth, x: 0 };
      if (to === 'menu') { d.into = p.menu && p.menu.open(true); if (!d.into) return false; }
      else if (f !== p.root && p.root === to) { d.out = f === 'ask' ? chat.host : p.menu.el(); d.bare = true; }   // it is still there, underneath
      else {
        d.view = mount(URLS[to], 0, function (me) { me.f.style.opacity = ''; if (me.cover) { var c = me.cover; me.cover = null; if (c.animate && !calm.matches) c.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200, fill: 'both' }).onfinish = function () { c.remove(); }; else c.remove(); } if (me.landed) me.landed(); });
        var c = d.view.cover = D.createElement('div'); c.className = 'pa-cover'; c.innerHTML = '<b>' + SKIN[to] + '</b><i></i><i></i><i></i><i></i><i></i><i></i>'; d.view.box.appendChild(c);
        d.into = d.view.box; d.into.classList.add('pa-moving'); d.out = asking ? null : view && view.box;
      }
      bar2(true, f); drag = d; swipeMove(0); return true;
    }
    function place(d, x) {
      if (d.into) d.into.style.transform = 'translate3d(' + d.dir * (d.w - x) + 'px,0,0)';
      if (d.out) d.out.style.transform = 'translate3d(' + -d.dir * x * (d.bare ? 1 : .24) + 'px,0,0)';
    }
    function swipeMove(dx) {
      var d = drag; if (!d) return; d.x = Math.max(0, Math.min(d.w, -dx * d.dir)); place(d, d.x);
      var far = d.x > d.w * .34; if (far !== !!d.far) { d.far = far; light(dock.shadowRoot, far ? d.to : d.from); if (far) feel('edge'); }
    }
    function swipeEnd(v) {   // v: how fast, in pixels a millisecond, towards the next tab
      var d = drag; if (!d) return; drag = null; busy = true;
      var yes = v < -.25 ? false : d.far || v > .45 && d.x > 20, to = yes ? d.w : 0, from = d.x, t0 = performance.now(), ms = calm.matches ? 0 : Math.max(110, 260 * Math.abs(to - from) / d.w);
      light(dock.shadowRoot, yes ? d.to : d.from); if (yes && !d.far) feel('edge');
      (function step() {
        var n = ms ? Math.min(1, (performance.now() - t0) / ms) : 1; place(d, from + (to - from) * (1 - Math.pow(1 - n, 3)));
        if (n < 1) return raf(step); swipeDone(d, yes);
      })();
    }
    function swipeDone(d, yes) {
      var p = page(), clean = function () { [d.into, d.out].forEach(function (e) { if (e) e.style.transform = ''; }); busy = false; };
      if (d.view) {
        if (!yes) { d.view.dead = true; clean(); d.view.box.remove(); return bar2(asking, d.from); }
        mind();
        push(URLS[d.to]);
        if (view) view.f.id = 'pa-old'; view = d.view; begin(); if (asking) gone();
        view.landed = function () { settle(view); tidy(view); bar2(false); }; clean(); view.box.classList.remove('pa-moving');
        [].forEach.call(D.querySelectorAll('.pa-view'), function (b) { if (b !== view.box) b.remove(); }); if (D.body) D.body.style.display = 'none';
        if (view.done) view.landed(); return;
      }
      if (d.bare) { if (yes) { if (d.from === 'ask') gone(); else p.menu.close(); } clean(); return bar2(!yes && d.from === 'ask', d.from); }
      if (yes) p.menu.landed(); else p.menu.close(); clean(); bar2(false);
    }
    // the first page is left for good: it saves what it saves when a page closes, then everything it runs is stopped
    function leave() {
      try { W.dispatchEvent(new PageTransitionEvent('pagehide', { persisted: false })); } catch (e) {}
      BLOCK.forEach(function (n) { stop[n] = 1; });
      var was = D.querySelector('link[href*="phone-app.css"]'), look = D.createElement('link'); look.rel = 'stylesheet'; look.href = was ? was.href : '/static/grug/phone-app.css'; D.head.appendChild(look);   // the first one goes with the page
      W.requestAnimationFrame = function () { return 0; };
      var last = setTimeout(function () {}, 0), i; for (i = 1; i < last && i < 200000; i++) if (!keep[i]) { clearTimeout(i); clearInterval(i); }
      warm.work.forEach(function (w) { try { w.terminate(); } catch (e) {} });
      warm.audio.forEach(function (a) { try { a.close(); } catch (e) {} });
      warm.gl.forEach(function (c) { try { var x = c.getExtension('WEBGL_lose_context'); x && setTimeout(function () { x.loseContext(); }, 1900); } catch (e) {} });
      warm = { gl: [], work: [], audio: [] };
      setTimeout(function () {
        D.querySelectorAll('video,audio').forEach(function (m) { try { m.pause(); } catch (e) {} });
        if (D.body) { D.body.replaceChildren(); D.body.style.display = 'none'; }
        var v = D.querySelector('meta[name=viewport]'); if (v) v.content = 'width=device-width,initial-scale=1';
        H.className = 'pa pa-shell' + (strip && !strip.hidden ? ' pa-strip' : '') + (asking ? ' pa-asking' : ''); paint(); H.removeAttribute('style'); dispatchFit();
      }, 1950);
    }
    var keep = {}, stop = {}, realTimeout = W.setTimeout;
    var setTimeout = function (f, ms) { var id = realTimeout.call(W, function () { delete keep[id]; f(); }, ms || 0); keep[id] = 1; return id; };
    var clearTimeout = function (id) { W.clearTimeout(id); delete keep[id]; };
    BLOCK.forEach(function (n) { W.addEventListener(n, function (e) { if (stop[n]) { if (n === 'resize') dispatchFit(); if (mine(e)) return; e.stopImmediatePropagation(); if (/error|reject/.test(n)) e.preventDefault(); } }, true); });
    function mine(e) { var p = e.composedPath ? e.composedPath() : []; return [strip, dock, chat && chat.host].some(function (n) { return n && p.indexOf(n) >= 0; }); }
    function dispatchFit() { if (view) try { view.fit(); } catch (e) {} }

    /* the install bar */
    var strip = null, offer = null, own = OWN.test(path);
    var now = null, APPS = 'grug.apps.v1', STORE = '/static/grug/app.webmanifest';   // now: the tool on show, when it is an app of its own (app-install.js)
    function mark(id, v) { try { var a = JSON.parse(localStorage.getItem(APPS)) || {}; if (v) a[id] = 1; else delete a[id]; localStorage.setItem(APPS, JSON.stringify(a)); } catch (e) { if (v) try { localStorage.setItem(APPS, '{"' + id + '":1}'); } catch (x) {} } }
    function has(id) { try { var a = JSON.parse(localStorage.getItem(APPS)) || {}; return !!(a[id] || a.store); } catch (e) { return false; } }
    // the window that stays offers to install what is on show: a tool, or else Grug Store. Chrome looks again when the manifest's address changes
    function appNow() {
      if (own) return; var g = null; try { g = cur().GrugApp; } catch (e) {} g = g ? g.tool : null;
      if ((g && g.id) !== (now && now.id)) { now = g; var l = D.querySelector('link[rel=manifest]'), want = g ? g.manifest : STORE;
        if (!l || l.getAttribute('href') !== want) { offer = null; if (l) l.remove(); l = D.createElement('link'); l.rel = 'manifest'; l.href = want; D.head.appendChild(l); } }
      paint();
    }
    function tellApp() { try { cur().GrugApp && cur().GrugApp.changed(); } catch (e) {} }
    function install() { if (!offer) return byHand(); var o = offer; offer = null; o.prompt(); return true; }
    function kept(v) { mark2(v); try { if (v === undefined) return localStorage.getItem('pa.installed') === '1'; if (v) localStorage.setItem('pa.installed', '1'); else localStorage.removeItem('pa.installed'); } catch (e) { return false; } }
    function mark2(v) { if (v !== undefined) mark('store', v); }
    if (!own) {
      W.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); offer = e; if (now) mark(now.id, false); else kept(false); if (strip) paint(); else bottom(path); tellApp(); });
      W.addEventListener('appinstalled', function () { offer = null; if (now) mark(now.id, true); else kept(true); if (strip) strip.close(); paint(); tellApp(); feel('double'); });
      if (navigator.getInstalledRelatedApps) navigator.getInstalledRelatedApps().then(function (a) { if (a.some(function (n) { return n.url && n.url.indexOf(STORE) > 0; })) { kept(true); bottom(); tellApp(); } }, function () {});
    }
    // p: the page on show
    function bottom(p) {
      var want = !own && !(p && BARE.test(p));
      if (p === undefined && !strip) want = false;
      H.classList.toggle('pa-strip', want);
      if (!strip && want) make();
      if (strip) strip.hidden = !want;
      paint(); dispatchFit();
    }
    function paint() {   // the bar's two buttons, and the safe zone under it: only where full screen can still begin or is on
      H.classList.toggle('pa-full', can && !installed && full());
      if (!strip) return; var r = strip.shadowRoot, b = r.querySelector('.fs'), v = full();
      b.hidden = !can || installed; arrows(); b.innerHTML = icon(v ? 'arrow_right_from_bracket' : 'expand') + (v ? 'Exit' : 'Full screen'); b.setAttribute('aria-label', v ? 'Exit full screen' : 'Full screen');
      r.querySelector('.get').hidden = installed || (now ? has(now.id) : kept()); r.querySelector('.get').setAttribute('aria-label', 'Install ' + (now ? now.name : 'Grug Store'));
      r.querySelector('.bar b').textContent = now ? now.name : 'Grug Store'; var im = r.querySelector('.bar>img'), src = now ? now.icon : '/static/grug/app/grug-192.png'; if (im.getAttribute('src') !== src) im.src = src;
    }
    // from the browser's own menu: that needs the browser back
    function byHand() { if (!strip || strip.hidden) return false; strip.shadowRoot.querySelector('.how').hidden = false; if (full() && !installed) try { (D.exitFullscreen || D.webkitExitFullscreen).call(D); } catch (e) {} return 'hand'; }
    function make() {
      strip = D.createElement('div'); strip.id = 'pa-install';
      var r = strip.attachShadow({ mode: 'open' }), ios = /iPhone|iPod/.test(navigator.userAgent);
      r.innerHTML = '<style>:host{all:initial;position:fixed;z-index:2147483100;left:0;right:0;bottom:0;color:#1F1A17;' + "font:800 .95rem/1.2 'Schibsted Grotesk','Helvetica Neue',Arial,sans-serif;letter-spacing:-.025em;-webkit-user-select:none;user-select:none}:host([hidden]){display:none}" +
        '*{box-sizing:border-box}button{all:unset;box-sizing:border-box;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation}' +
        '.bar{display:flex;align-items:center;gap:.5rem;width:100%;height:calc(var(--pa-in) + env(safe-area-inset-bottom,0px));padding:0 .5rem calc(var(--pa-zone,0px) + env(safe-area-inset-bottom,0px)) .25rem;background:#1F1A17;color:#fff}' +
        '.bar img{width:1.75rem;height:1.75rem;border-radius:.45rem}.bar b{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:800}button[hidden]{display:none!important}.bar button{display:flex;align-items:center;gap:.45rem;min-height:2.25rem;padding:0 1rem;border-radius:2rem;white-space:nowrap;transition:transform .15s}.bar button:active{transform:scale(.95)}.fs{background:#3A332E}.fs svg{width:.95rem;height:.95rem}.get{background:#9BE338;color:#1F1A17}' +
        '.bar .step{justify-content:center;width:2.75rem;height:2.75rem;padding:0}.step+.step{margin-left:-.35rem}.step svg{width:1.25rem;height:1.25rem}.bar .step:disabled{opacity:.32;transform:none;cursor:default}.gap{flex:1}.bar .meg{padding:0}.bar .meg img{width:2.25rem;height:2.25rem;border-radius:50%;object-fit:cover;object-position:50% 0;background:#D8C6A2}@media (max-width:429px){.bar b,.bar>img{display:none}}@media (max-width:379px){.bar .fs,.bar .get{padding:0 .75rem}}' +
        'button:focus-visible{outline:3px solid #9BE338;outline-offset:-3px}' +
        '.how{position:absolute;left:0;right:0;bottom:100%;padding:1.35rem 1.25rem;border-radius:1.5rem 1.5rem 0 0;background:#fff;box-shadow:0 -14px 40px rgba(31,26,23,.2)}.how[hidden]{display:none}' +
        'p{display:flex;align-items:center;gap:.9rem;margin:0;font-size:1.1rem}p+p{margin-top:.85rem}p span{flex:none;display:grid;place-items:center;width:2.75rem;height:2.75rem;border-radius:.9rem;background:#EFEFEF;font-size:1.5rem;font-weight:900}p svg{width:1.35rem;height:1.35rem}</style>' +
        '<div class="how" role="status" hidden><p><span>' + (ios ? icon('share') : '\u22ee') + '</span>' + (ios ? 'Tap Share' : 'Open your browser\u2019s menu') + '</p><p><span>' + icon('add') + '</span>' + (ios ? 'Add to Home Screen' : 'Add to Home screen') + '</p></div>' +
        '<div class="bar"><button type="button" class="step prev" aria-label="Previous page" disabled>' + icon('arrow_left') + '</button><button type="button" class="step next" aria-label="Next page" disabled>' + icon('arrow_right') + '</button><button type="button" class="meg" aria-label="Megan’s quick finder" hidden><img src="/asset-studio/pics/megan/hello.webp" alt="" width="36" height="36"></button><span class="gap"></span><button type="button" class="fs"></button><img src="/static/grug/app/grug-192.png" alt="" width="28" height="28"><b>Grug Store</b><button type="button" class="get" aria-label="Install Grug Store">Install</button></div>';
      var how = r.querySelector('.how');
      r.querySelector('.fs').addEventListener('click', function () { if (full()) exit(); else enter(); });
      r.querySelector('.get').addEventListener('click', function () {
        if (!offer && !how.hidden) { how.hidden = true; return; }
        how.hidden = true; install();
      });
      r.querySelector('.prev').addEventListener('click', function () { turn(-1); }); r.querySelector('.next').addEventListener('click', function () { turn(1); });
      r.querySelector('.meg').addEventListener('click', function () { ask(); });
      strip.close = function () { how.hidden = true; };
      strip.busy = function () { return !how.hidden; };
      H.appendChild(strip);
    }
    // the Avatar Maker opens only inside an app: this one counts (its pwa-guard.js reads the note)
    if (installed) {
      store('pwa-app', '1');
      if (!store('pa.app')) { var ran = (/[?&]app=([\w-]+)/.exec(location.search) || [])[1] || 'store'; store('pa.app', ran === '1' ? 'store' : ran); }
      mark(store('pa.app') || 'store', true);
    }

    adopt(W);
    try { now = W.GrugApp ? W.GrugApp.tool : null; } catch (e) {}
    bottom(path);
    return {
      feel: feel, again: again, haptics: haptics, go: go, full: full, adopt: adopt, sync: sync, active: active, installed: installed, install: install, canFull: function () { return can && !installed; }, turnFull: function () { if (full()) exit(); else enter(); }, offered: function () { return !!offer; },
      ask: ask, tab: tab, moved: function () { if (strip) arrows(); }, swipeStart: swipeStart, swipeMove: swipeMove, swipeEnd: swipeEnd,
      ready: function (w) { [view, drag && drag.view].forEach(function (v) { if (v && v.win() === w) v.ready(); }); },
      back: function () {
        if (idx > 0) history.back();
        else if (!on && D.referrer.indexOf(location.origin + '/') === 0 && history.length > 1) history.back();
        else go('/', { how: 'back' });
      }
    };
  }

  var app = W.GrugPhone = framed && shell ? shell : framed ? { go: function (u) { location.href = u; }, back: function () { history.back(); }, moved: function () {}, full: function () { return true; }, ask: function () {}, tab: function (k) { location.href = URLS[k] || '/'; }, swipeStart: function () { return false; }, feel: function () {}, again: function () {}, haptics: function () { return 0; }, ready: function () {}, sync: function () {}, adopt: function () {} } : Shell();
  if (framed) app.adopt(W);

  /* ---------- what is touched, and how it feels ---------- */
  var PRESS = 'button,a[href],summary,select,label,input[type=checkbox],input[type=radio],input[type=color],input[type=file],[role=button],[role=tab],[role=switch],[role=option],[role=radio],[data-haptic]';
  function kind(b) {
    var h = b.closest('[data-haptic]'); if (h) return h.dataset.haptic;
    if (b.disabled || b.getAttribute('aria-disabled') === 'true') return 'off';
    var words = (b.getAttribute('aria-label') || b.dataset.name || b.textContent || '').trim();
    if (/^(shuffle|random|surprise)/i.test(words) || b.matches('.mk-act.hot')) return 'roll';
    if (b.matches('.gc-deck-like')) return 'double';
    if (b.matches('.mk-act,.gc-act') || /^(download|get my|install|export|save)\b/i.test(words)) return 'firm';
    if (b.matches('label') && !b.querySelector('input:not([type=range]):not([type=text]):not([type=number]):not([type=search])') && !(b.control && /^(checkbox|radio|file|color)$/.test(b.control.type))) return 'off';
    if (b.matches('[role=tab],[role=option],[role=radio],[aria-pressed],[aria-selected],summary,select,input,label,.tile,[data-t]')) return 'tick';
    return 'tap';
  }
  // in something that scrolls a finger may be about to scroll: wait until it lifts
  function scrolls(path) {
    return path.some(function (n) {
      if (n === D.documentElement) return n.scrollHeight > innerHeight + 2 && !/hidden|clip/.test(getComputedStyle(n).overflowY + getComputedStyle(D.body).overflowY);
      if (n.nodeType !== 1 || n === D.body) return false;
      var c = getComputedStyle(n); if (c.position === 'fixed') fixed = true;
      return !fixed && (/auto|scroll/.test(c.overflowY) && n.scrollHeight > n.clientHeight + 2 || /auto|scroll/.test(c.overflowX) && n.scrollWidth > n.clientWidth + 2);
    }) && !fixed;
  }
  var fixed = false, wait = null, slide = null;
  W.addEventListener('pointerdown', function (e) {
    wait = slide = null; if (e.pointerType === 'mouse' || !e.isPrimary || !app.haptics()) return;
    var path = e.composedPath(), t = path[0]; if (!t.closest) return;
    if (t.matches('input[type=range]')) { slide = { el: t, at: null }; return; }
    var b = path.find(function (n) { return n.matches && n.matches(PRESS); }); if (!b) return;
    var k = kind(b); if (!FEEL[k]) return;
    fixed = false;
    if (scrolls(path)) wait = { k: k, x: e.clientX, y: e.clientY }; else app.feel(k);
  }, true);
  W.addEventListener('pointerup', function (e) { if (wait && Math.hypot(e.clientX - wait.x, e.clientY - wait.y) < 12) app.feel(wait.k); else app.again(); wait = slide = null; }, true);
  W.addEventListener('pointercancel', function () { wait = null; }, true);
  W.addEventListener('input', function (e) {
    var t = e.composedPath()[0]; if (!slide || slide.el !== t || !e.isTrusted) return;
    var lo = +t.min || 0, hi = t.max === '' ? 100 : +t.max, steps = (hi - lo) / (+t.step || 1), n = steps > 20 || !(steps > 0) ? 20 : steps, at = Math.round((t.value - lo) / (hi - lo) * n);
    if (at === slide.at) return;
    var first = slide.at === null; slide.at = at; app.feel(!first && (+t.value === lo || +t.value === hi) ? 'tick' : 'notch');
  }, true);
  // a download that is ready says so, and Megan knows what was made when she is opened next (phone-ask.js, made)
  (function () {
    function made() { try { sessionStorage.setItem('pa.made', location.pathname); } catch (e) {} }
    W.addEventListener('click', function (e) { if (e.isTrusted && e.composedPath().some(function (n) { return n.tagName === 'A' && n.hasAttribute('download'); })) made(); }, true);
    var c = HTMLAnchorElement.prototype.click;
    HTMLAnchorElement.prototype.click = function () { if (this.hasAttribute('download')) { made(); if (!(W.GrugApp && W.GrugApp.waits())) W.setTimeout(function () { app.feel('double'); }, 180); } return c.apply(this, arguments); };
  })();

  /* ---------- the look ---------- */
  var TABS = /^\/($|index\.html|agents\/asset-studio\/|grug-flatpack\/|packs\/|asset-studio\/(index\.html)?$|pack-shack\/|toolbox\/|gold\/|wallet\/|my-skins\/$|mcskins\/|research\/|studio\/$|store\/|minecraft-skins\/|roblox-classic-clothing\/|roblox-skyboxes\/|asmongold-game-jam\/|roblox-to-minecraft\/$)/;
  var ROOTS = { '/': 'home', '/packs/': 'packs', '/roblox-classic-clothing/': 'swipe', '/minecraft-skins/': 'swipe' };
  var NAMES = {
    '/book-restoration-simulator/': 'Book Restoration', '/agents/asset-studio/': 'Connect your AI', '/grug-flatpack/': 'Flatpack',
    '/': '', '/store/': 'Store', '/packs/': 'Packs', '/pack-shack/': 'Pack Shack', '/toolbox/': 'Tools', '/gold/': 'Grug Gold', '/wallet/': 'Wallet', '/my-skins/': 'My skins', '/mcskins/': 'Minecraft', '/skins/': 'Roblox to Minecraft',
    '/minecraft-skins/': 'Minecraft skins', '/roblox-classic-clothing/': 'Roblox wearables', '/roblox-skyboxes/': 'Skyboxes', '/roblox-faces/': 'Face Maker', '/research/': 'Research', '/roblox-to-minecraft/': 'Skin converter',
    '/roblox-pet-maker/': 'Pet Maker', '/voxel-pet-maker/': 'Voxel Pets', '/minecraft-skin-renderer/': 'Skin Renderer', '/living-wallpaper/': 'Living wallpaper', '/aquarium-studio/': 'Aquarium', '/avatar-maker/': 'Avatar Maker', '/miniature-horse-tack/': 'Horse tack', '/grug-glass-kit/': 'Glass Kit',
    '/pack-shack/animals/': 'Animals', '/pack-shack/clocks/': 'Totems and clocks', '/pack-shack/home/': 'Home', '/pack-shack/finish/': 'Finish', '/pack-shack/done/': 'Your pack',
    '/packs/grug-characters-general-1/': 'Characters', '/asmongold-game-jam/': 'Free jam kit', '/asmongold-game-jam/unlocked/': 'Free jam kit'
  };
  var tabs = TABS.test(path), root = ROOTS[path.replace(/index\.html$/, '')];
  H.classList.add('pa'); if (tabs) H.classList.add('pa-tabs'); if (root) H.classList.add('pa-root', 'pa-' + root);

  function name() {
    var p = path.replace(/index\.html$/, ''); if (p in NAMES) return NAMES[p];
    var m = W.GRUG_MENU && find(p); if (m) return m[0].replace(/^Roblox (Custom )?/, '').replace(/ · WIP$/, '');
    return (D.title || '').split(/ [·|:–—-] |[:|]/)[0].trim();
  }
  function find(p) { var r; W.GRUG_MENU.sections.some(function (s) { return (s.links || []).some(function (l) { if (l[1] === p) { r = l; return true; } }); }); return r; }

  function button(cls, label, ic) { var b = D.createElement('button'); b.type = 'button'; b.className = cls; b.setAttribute('aria-label', label); b.innerHTML = icon(ic); return b; }
  function bar() {
    var mark = [].filter.call(D.querySelectorAll('a[href="/"]'), function (a) { return a.querySelector('[data-g-logo],.g-logo,svg') && !a.closest('footer,#pa-tabs,.gm') && !/^Back/.test(a.getAttribute('aria-label') || ''); })[0];
    var nav = D.querySelector('.mk-bar') || D.querySelector('.g-nav') || (mark && mark.closest('header,nav')); if (!nav || nav.querySelector('.pa-back')) return;
    var logo = mark && nav.contains(mark) ? mark : nav.querySelector(':scope > .g-logo');
    nav.classList.add('pa-bar');
    if (root !== 'home') {
      if (logo) logo.classList.add('pa-logo');
      if (!root) {
        var b = button('pa-back', 'Back', 'arrow_left'); b.addEventListener('click', function () { app.back(); });
        if (logo) logo.before(b); else nav.prepend(b);
      }
      if (nav.matches('.g-nav') && ![].some.call(nav.querySelectorAll('h1,h2,[class*=title],[class*=name],form'), function (n) { return n.offsetWidth > 1; })) {
        var t = D.createElement('span'); t.className = 'pa-name'; t.textContent = name();
        if (logo) logo.after(t); else nav.prepend(t);
        var here = nav.querySelector('.ps-here'); if (here) here.classList.add('pa-logo');
      }
    }
  }

  /* the tabs, and the menu as a sheet over the page */
  var ui = null;
  function build() {
    if (!tabs) W.__paPage = { root: '', path: path, need: function (f) { need(f, true); } };   // a maker: no tabs, no menu, but Megan still asks for the list
    if (!tabs || !D.body || ui) return;
    var host = D.createElement('div'); host.id = 'pa-tabs'; D.body.appendChild(host);
    var up = false, watch = null;
    function current() { return /^\/asset-studio\/(?:index\.html)?$/.test(path) && /^#ask(?:-|$)/.test(location.hash) ? 'ask' : root; }
    ui = host.attachShadow({ mode: 'open' }); ui.innerHTML = tabBar(current()); app.moved();
    if (path.indexOf('/asset-studio/') === 0) {
      // Studio changes its hash in place when moving between chat and the shop.
      var mark = function () {
        var a = ui.querySelector('[data-t=ask]'), selected = current() === 'ask';
        if (selected) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
        if (!up) light(ui, current());
      };
      W.addEventListener('hashchange', mark);
      if (W.navigation) W.navigation.addEventListener('currententrychange', mark);
    }
    function close(quiet) {
      if (!up) return; up = false; if (watch) { try { watch.destroy(); } catch (e) {} watch = null; }
      if (!quiet) { var x = D.querySelector('.gm:not([hidden]) .gm-close'); if (x) x.click(); }
      H.classList.remove('pa-pulled'); light(ui, current()); app.moved();
    }
    function sheet() { return D.querySelector('.gm:not([hidden])'); }
    function fill() {
      up = true; light(ui, 'menu'); W.GRUG_MENU.open(ui.querySelector('[data-t=menu]'));
      var end = D.querySelector('.gm .gm-body'); if (!end) return;
      // the store first; at the end what the footer has on a computer, and the vibration
      end.insertAdjacentHTML('afterbegin', '<a class="pa-store" href="/store/"><img src="/static/grug/app/grug-192.png" alt="" width="56" height="56"><span><b>Store</b>Every tool, with pictures</span><i>Open</i></a>');
      end.querySelector('.pa-store').insertAdjacentHTML('afterend', '<button type="button" class="pa-store pa-find" style="border:0;text-align:left" aria-haspopup="dialog"><img src="/static/grug/tools/megan-head-128.webp" alt="" width="56" height="56"><span><b>Quick finder</b>Find a tool or a page</span><i>Find</i></button>');
      end.querySelector('.pa-find').addEventListener('click', function () { close(); app.ask(); });
      end.insertAdjacentHTML('beforeend', '<div class="pa-about">' + [['Help', '/support.html'], ['Privacy', '/privacy.html'], ['Terms', '/terms.html'], ['All pages', '/directory/'], ['Site history', '/history/']].map(function (l) { return '<a href="' + l[1] + '">' + l[0] + '</a>'; }).join('') + (motor ? '<div class="pa-buzz" role="radiogroup" aria-label="Vibration"><i data-g-icon="mobile_phone"></i>Vibration<span>' + ['Off', 'Light', 'Medium', 'Strong'].map(function (n, i) { return '<button type="button" role="radio" data-haptic="off" data-n="' + i + '">' + n + '</button>'; }).join('') + '</span></div>' : '') + '</div>');
      var buzz = D.querySelector('.gm .pa-buzz'); if (!buzz) return;
      if (W.GRUG && GRUG.hydrate) GRUG.hydrate(buzz);
      var paint = function () { [].forEach.call(buzz.querySelectorAll('button'), function (n) { n.setAttribute('aria-checked', String(+n.dataset.n === app.haptics())); }); }; paint();
      buzz.addEventListener('click', function (e) { var n = e.target.closest('button'); if (!n) return; app.haptics(+n.dataset.n); paint(); app.feel('firm'); });   // each one plays itself
    }
    function landed() { app.moved(); if (W.CloseWatcher) try { watch = new CloseWatcher(); watch.onclose = function () { watch = null; close(); }; } catch (e) {} }   // the phone's own Back closes it
    W.__paPage = { get root() { return current(); }, path: path.replace(/index\.html$/, ''), menu: {
      need: need, up: function () { return up; }, el: sheet, close: function () { close(); }, landed: landed,
      open: function (pulled) {   // pulled: it comes in under a finger, and is there at once or not at all
        if (pulled) { if (!W.GRUG_MENU) { need(function () {}); return null; } H.classList.add('pa-pulled'); fill(); return sheet(); }
        need(function () { fill(); landed(); });
      }
    } };
    ui.addEventListener('click', function (e) { var b = e.target.closest('[data-t]'); if (!b) return; e.preventDefault(); e.stopPropagation(); app.tab(b.dataset.t); });
    new MutationObserver(function () { if (up && !H.classList.contains('gm-lock')) close(true); }).observe(H, { attributes: true, attributeFilter: ['class'] });
    if (root === 'packs' && !W.GRUG_MENU) W.setTimeout(function () { need(function () {}); }, 1500);
  }
  // a page without the storefront's menu gets it when it is first asked for
  function need(f, bare) {   // bare: the list only, nothing of its looks
    if (W.GRUG_MENU) return f();
    if (!bare) ['/static/grug/grug.css', '/static/grug/menu.css'].forEach(function (h) { if (!D.querySelector('link[href^="' + h + '"]')) { var l = D.createElement('link'); l.rel = 'stylesheet'; l.href = h; D.head.appendChild(l); } });
    var add = function (s, g) { var e = D.createElement('script'); e.src = s; e.onload = g; D.head.appendChild(e); };
    var menu = function () { add('/static/grug/menu.js?app', f); };
    if (W.GRUG) menu(); else add('/static/grug/grug.js', menu);
  }
  /* from tab to tab with a finger: on the background and everything that has no sideways use of its own. A deck, a slider, a 3D stage, a row that slides, a
     field, a dialog and the edges of the screen (the phone's own Back) are left alone. data-no-swipe on an element keeps it out too */
  (function () {
    var s = null;
    function still(path) {
      return path.some(function (n) {
        if (n.nodeType !== 1 || n === H || n === D.body) return false;
        if (n.matches('input,textarea,select,canvas,video,iframe,dialog,[contenteditable],[data-no-swipe],.gc-deck,[role=slider]') || (n.matches('[role=dialog],[aria-modal=true]') && !n.matches('.gm') && n.id !== 'pa-ask')) return true;
        var c = getComputedStyle(n);
        return /none|pan-y|pan-x/.test(c.touchAction) || (/auto|scroll/.test(c.overflowX) && n.scrollWidth > n.clientWidth + 2);
      });
    }
    W.addEventListener('touchstart', function (e) {
      if (s && s.on) { s.on = false; app.swipeEnd(-9); } s = null;
      var t = e.touches[0]; if (e.touches.length > 1 || t.clientX < 28 || t.clientX > innerWidth - 28) return;
      var path = e.composedPath(); if (path[0].nodeType !== 1 && path[0].nodeType !== 3 || still(path)) return;
      s = { x: t.clientX, y: t.clientY, id: t.identifier, at: [] };
    }, { capture: true, passive: true });
    W.addEventListener('touchmove', function (e) {
      if (!s) return; var t = [].find.call(e.touches, function (n) { return n.identifier === s.id; }); if (!t) return;
      if (e.touches.length > 1) { if (s.on) app.swipeEnd(-9); s = null; return; }
      var dx = t.clientX - s.x, dy = t.clientY - s.y;
      if (!s.on) {
        if (Math.abs(dx) < 9 && Math.abs(dy) < 9) return;
        if (!e.cancelable || Math.abs(dx) < Math.abs(dy) * 1.4 || !app.swipeStart(dx < 0 ? 1 : -1)) { s = null; return; }
        s.on = true; s.dir = dx < 0 ? 1 : -1; s.x = t.clientX - (dx < 0 ? -8 : 8); dx = t.clientX - s.x; wait = null;
      }
      if (e.cancelable) e.preventDefault(); e.stopPropagation();
      s.at.push([e.timeStamp, t.clientX]); while (s.at.length > 2 && e.timeStamp - s.at[0][0] > 90) s.at.shift();
      app.swipeMove(dx);
    }, { capture: true, passive: false });
    ['touchend', 'touchcancel'].forEach(function (n) {
      W.addEventListener(n, function (e) {
        if (!s) return; var g = s; s = null; if (!g.on) return;
        var a = g.at[0], b = g.at[g.at.length - 1], v = a && b && b[0] > a[0] && e.timeStamp - b[0] < 60 ? (a[1] - b[1]) / (b[0] - a[0]) * g.dir : 0;
        app.swipeEnd(n === 'touchend' ? v : -9);
      }, true);
    });
  })();

  /* the home page: its own cards, laid out like an app's first screen */
  function home() {
    if (root !== 'home') return;
    var col = D.querySelector('main .s-col.s-top'); if (!col) return;
    var wide = [].slice.call(col.querySelectorAll(':scope > .g-grid > a.is-wide:not(.s-gold)'));
    if (!wide.length) return;
    var f = D.createElement('div'); f.className = 'pa-feature';
    var swipe = D.createElement('a'); swipe.className = 'g-item is-wide pa-swipe'; swipe.href = '/roblox-classic-clothing/'; swipe.dataset.gAccent = 'pink';
    swipe.innerHTML = '<div class="g-cover"><div class="pa-pic"><img src="/static/grug/app/swipe.webp" alt="" decoding="async"></div><span class="g-cover-word">Swipe clothes</span></div>';
    var rank = function (a) { var h = a.getAttribute('href'); return h === '/asset-studio/' ? 0 : h === '/pack-shack/' ? 1 : h === '/asset-studio/characters/' ? 2 : 3; };
    wide.sort(function (a, b) { return rank(a) - rank(b); });
    wide.forEach(function (a) { [].forEach.call(a.querySelectorAll('source'), function (s) { s.remove(); }); if (/itch\.io\/roblox-to-minecraft/.test(a.href)) a.href = '/skins/'; });
    f.append(wide[0], swipe); wide.slice(1).forEach(function (a) { f.appendChild(a); });
    var g = D.createElement('nav'); g.className = 'pa-apps'; g.setAttribute('aria-label', 'Apps');
    g.innerHTML = [
      ['Avatar Maker', '/avatar-maker/', '/avatar-maker/icons/icon-192.png'], ['Skins', '/minecraft-skins/', '/static/grug/menu-previews/skins.webp'], ['Skin converter', '/skins/', '/static/grug/tools/roblox-import-demo-result.webp'],
      ['Faces', '/roblox-classic-clothing/?kind=faces&view=browse', '/static/grug/experimental/roblox-faces.webp'], ['People', '/asset-studio/characters/', '/static/grug/menu-previews/grugsapiens.webp'], ['Swords', '/pack-shack/held-items/swords-and-tools/', '/static/pack-shack/pics/makers/swords-and-tools.webp'],
      ['Skies', '/roblox-skyboxes/', '/static/grug/experimental/roblox-skyboxes.webp'], ['Papercraft', '/papercraft/', '/static/pack-shack/pics/makers/papercraft.webp']
    ].map(function (l) { return '<a href="' + l[1] + '"><img src="' + l[2] + '" alt="" width="192" height="192" decoding="async">' + l[0] + '</a>'; }).join('');
    var q = D.createElement('a'); q.className = 'pa-search'; q.href = '/store/'; q.innerHTML = icon('magnifying_glass') + 'What do you want to make?';
    col.prepend(q, f, g);
    g.insertAdjacentHTML('afterend', '<a class="pa-more" href="/store/">Open the store</a>');
    [].forEach.call(col.querySelectorAll(':scope > .g-grid'), function (x) { if (!x.children.length) x.remove(); });
    var m = col.querySelector('.s-makers'); if (m) m.insertAdjacentHTML('beforebegin', '<h2 class="g-h2 pa-h">Minecraft</h2>');
    H.classList.add('pa-home-ready');
  }

  function start() {
    if (start.done || !D.body) return; start.done = 1;
    try { home(); } catch (e) { console.error(e); }
    try { bar(); build(); } catch (e) { console.error(e); }
    [500, 1500, 4000].forEach(function (ms) { W.setTimeout(function () { if (!D.querySelector('.pa-bar')) try { bar(); } catch (e) {} }, ms); });   // a page that draws its own bar
    if (!framed) { var short = function () { if (H.classList.contains('pa-strip') && !H.classList.contains('pa-shell') && !D.body.classList.contains('pa-short') && Math.abs(D.body.offsetHeight - innerHeight) < 2 && !tabs) D.body.classList.add('pa-short'); }; short(); setTimeout(short, 600); }
    if (framed) {
      var t = D.querySelector('title'); if (t) new MutationObserver(function () { app.sync(W); }).observe(t, { childList: true });
      raf(function () { raf(function () { app.ready(W); }); });
    }
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', start); else start();
})();
