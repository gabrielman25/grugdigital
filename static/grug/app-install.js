/* Every tool in the store is an app of its own: this decides what a visitor has, and installs it (the owner's call, December 2026).
   functions/_middleware.js puts it first in the <head> of each tool's address and of its store page (/store/<id>/), on phones AND computers. The tools are in
   static/grug/store/apps.mjs, written by src/phone/tools.py: a tool without a store page is not in it and works as it always did.

   THE DEMO. In a browser a tool works in full, only its files wait: a download, a print or a save opens one dialog that installs the app. The check stands where
   files really leave (a link with download, a blob, print, the save picker), so no tool needs code for it. The file that was made is kept in this browser and handed
   over as soon as the app is there.
   NOBODY IS LOCKED OUT (the owner's call, December 30, 2026): the files only wait where installing is really on offer. A browser that can install but hasn't offered it
   (waits(): Chrome sends beforeinstallprompt when it is ready to) lets the download through. Once it has offered it in this visit the demo holds, a dismissed
   dialog included. A browser that can't install at all is sent to Chrome, an iPhone to Share, Add to Home Screen.
   THE FULL VERSION is any of these, and one is enough, so nobody who installed is shut out: the tool's own installed app; the installed Grug Store; a browser that
   has seen either of them run or install; Chrome saying it is installed; a commercial license that is active here.
   Pages use: GrugApp.tool, .full(), .waits(), .install() and the 'grugapp' event on window. */
(function () {
  var W = window, D = document, me = D.currentScript, T; if (W.GrugApp || !me) return;
  try { T = JSON.parse(me.dataset.app); } catch (e) { return; }
  var page = me.dataset.page === '1', KEY = 'grug.apps.v1', LICENSE = 'grug.packshack.license.v1', framed = W.top !== W, UA = navigator.userAgent;
  var ios = /iPad|iPhone|iPod/.test(UA) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1), android = /Android/.test(UA), can = 'onbeforeinstallprompt' in W;
  function shell() { try { return framed ? W.parent.GrugPhone : W.GrugPhone; } catch (e) { return null; } }
  function read() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function mark(id, v) { try { var a = read(); if (v) a[id] = 1; else delete a[id]; localStorage.setItem(KEY, JSON.stringify(a)); } catch (e) {} }

  /* what is running: an installed app says which one in its first address (?app=cars, ?app=1 for the store) */
  var alone = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches || matchMedia('(display-mode: minimal-ui)').matches || (matchMedia('(display-mode: fullscreen)').matches && !D.fullscreenElement && !framed);
  if (framed) { var S = shell(); alone = alone || !!(S && S.installed); }
  var run = ''; try { run = sessionStorage.getItem('pa.app') || ''; if (alone && !run) { run = (/[?&]app=([\w-]+)/.exec(location.search) || [])[1] || 'store'; if (run === '1') run = 'store'; sessionStorage.setItem('pa.app', run); } } catch (e) { run = alone ? 'store' : ''; }
  if (alone) mark(run || 'store', true);
  function full() { var a = read(); try { if (localStorage.getItem(LICENSE)) return true; } catch (e) { return true; } return !!(a.store || a[T.id] || (alone && (run === 'store' || run === T.id))); }

  /* the manifest of this tool, and Chrome's own install dialog. In the frame on phones both belong to the window that stays (phone-app.js) */
  var link = D.createElement('link'); link.rel = 'manifest'; link.href = T.manifest; D.head.appendChild(link);
  var offer = null, was = full();
  function changed() { var now = full(); seen(); if (now && !was) release(); was = now; W.dispatchEvent(new CustomEvent('grugapp')); }
  if (!framed) {
    W.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); offer = e; if (!alone) mark(T.id, false); changed(); });
    W.addEventListener('appinstalled', function () { offer = null; mark(T.id, true); changed(); });
    if (navigator.getInstalledRelatedApps) navigator.getInstalledRelatedApps().then(function (l) { l.forEach(function (a) { mark(/\/static\/grug\/app\.webmanifest/.test(a.url || '') ? 'store' : T.id, true); }); if (l.length) changed(); }, function () {});
  }
  W.addEventListener('storage', function (e) { if (e.key === KEY) changed(); });
  // true: Chrome's dialog is up. 'hand': the bar at the bottom shows how to do it by hand. false: say it here
  function install() {
    var s = shell(); if (s && s.install) return s.install();
    if (!offer) return false; var o = offer; offer = null; o.prompt(); return true;
  }
  function ready() { var s = shell(); return !!(s && s.offered ? s.offered() : offer); }
  var SEEN = 'grug.offered.' + T.id;
  function seen() { try { if (ready()) sessionStorage.setItem(SEEN, '1'); return sessionStorage.getItem(SEEN) === '1'; } catch (e) { return ready(); } }
  function waits() { return !full() && (ios || !can || seen()); }
  var api = W.GrugApp = { tool: T, page: page, full: full, waits: waits, install: install, changed: changed, mark: mark, ios: ios, android: android, can: can, alone: alone, ready: ready };
  if (page) return;

  /* ---------- the demo: the files wait ---------- */
  var held = [], dlg = null, NAME = 'grug-held';
  function box(f) { try { var r = indexedDB.open(NAME, 1); r.onupgradeneeded = function () { r.result.createObjectStore('f'); }; r.onsuccess = function () { try { f(r.result.transaction('f', 'readwrite').objectStore('f')); } catch (e) {} }; } catch (e) {} }
  // the files behind the links: noted as they are made, because a page's own policy may not let a script read a blob address
  var made = {}, order = [], make = URL.createObjectURL;
  URL.createObjectURL = function (b) { var u = make.apply(URL, arguments); if (b instanceof Blob && !full()) { made[u] = b; order.push(u); if (order.length > 12) delete made[order.shift()]; } return u; };
  function blobOf(u) {
    if (made[u]) return made[u]; var m = /^data:([^;,]*)([^,]*),([\s\S]*)$/.exec(u); if (!m) return null;
    if (!/base64/.test(m[2])) return new Blob([decodeURIComponent(m[3])], { type: m[1] });
    var t = atob(m[3]), a = new Uint8Array(t.length); for (var i = 0; i < t.length; i++) a[i] = t.charCodeAt(i); return new Blob([a], { type: m[1] });
  }
  function hold(href, name) {
    if (!/^(blob:|data:)/.test(href)) return;
    Promise.resolve().then(function () { return blobOf(href); }).then(function (b) { if (!b) return; held = held.filter(function (h) { return h.name !== name; }); held.push({ name: name || T.name, blob: b, at: Date.now() }); held = held.slice(-6); box(function (s) { s.put(held, T.id); }); }, function () {});
  }
  function release() { if (dlg && dlg.open) draw(); }
  function give() {
    held.forEach(function (h, i) { setTimeout(function () { var a = D.createElement('a'), u = URL.createObjectURL(h.blob); a.href = u; a.download = h.name; click.call(a); setTimeout(function () { URL.revokeObjectURL(u); }, 60000); }, i * 350); });
    held = []; box(function (s) { s.delete(T.id); });
  }
  var click = HTMLAnchorElement.prototype.click, send = EventTarget.prototype.dispatchEvent, print = W.print, open = W.open;
  function leaves(a) { return a.hasAttribute('download') || /^(blob:|data:)/.test(a.href); }
  function stop(a) { if (a) hold(a.href, a.download); ask(); }
  // a maker's own "here is your file" sheet has nothing to say yet: it stays away for a moment after a download that waits
  var quiet = 0, modal = HTMLDialogElement.prototype.showModal;
  HTMLDialogElement.prototype.showModal = function () { if (this !== dlg && Date.now() < quiet) return; return modal.call(this); };
  HTMLAnchorElement.prototype.click = function () { if (waits() && leaves(this)) return stop(this); return click.apply(this, arguments); };
  HTMLAnchorElement.prototype.dispatchEvent = function (e) { if (e.type === 'click' && waits() && leaves(this)) { stop(this); return true; } return send.apply(this, arguments); };
  W.addEventListener('click', function (e) { if (!e.isTrusted || !waits()) return; var a = e.composedPath().find(function (n) { return n.tagName === 'A' && n.href; }); if (a && leaves(a)) { e.preventDefault(); e.stopImmediatePropagation(); stop(a); } }, true);
  W.print = function () { if (waits()) return ask(); return print.call(W); };
  W.open = function (u) { if (waits() && /^(blob:|data:)/.test(String(u))) { hold(String(u), ''); ask(); return null; } return open.apply(W, arguments); };
  W.addEventListener('keydown', function (e) { if ((e.ctrlKey || e.metaKey) && !e.altKey && (e.key || '').toLowerCase() === 'p' && waits()) { e.preventDefault(); ask(); } }, true);
  ['showSaveFilePicker', 'showDirectoryPicker'].forEach(function (n) { var f = W[n]; if (f) W[n] = function () { if (waits()) { ask(); return Promise.reject(new DOMException('The app saves files', 'AbortError')); } return f.apply(W, arguments); }; });
  if (navigator.share) { var share = navigator.share; try { navigator.share = function (d) { if (d && d.files && waits()) { ask(); return Promise.reject(new DOMException('The app saves files', 'AbortError')); } return share.call(navigator, d); }; } catch (e) {} }

  /* the dialog: the same one the Avatar Maker has */
  function ask() {
    if (!D.body) return;
    if (!dlg) {
      var host = D.createElement('div'), r = host.attachShadow({ mode: 'open' }); D.body.appendChild(host);
      r.innerHTML = "<style>:host{all:initial}*{box-sizing:border-box}dialog{border:0;padding:0;border-radius:1.6rem;background:#fff;color:#1F1A17;width:min(21rem,calc(100vw - 2.5rem));font:500 1rem/1.4 'Schibsted Grotesk','Helvetica Neue',Arial,sans-serif}dialog::backdrop{background:rgba(31,26,23,.55)}" +
        '.pop{padding:1.6rem 1.4rem 1.4rem;display:grid;gap:.8rem;justify-items:center;text-align:center}img{width:4rem;height:4rem;border-radius:28.5%}h2{margin:0;font-size:1.35rem;font-weight:900;line-height:1.1;letter-spacing:-.035em}p{margin:0;color:#5F5B55}p b{color:#1F1A17}' +
        'button,a{all:unset;box-sizing:border-box;cursor:pointer;width:100%;min-height:3.1rem;display:grid;place-items:center;border-radius:2rem;font-weight:800;font-size:1.08rem;letter-spacing:-.02em;-webkit-tap-highlight-color:transparent}.go{background:#9BE338}.no{background:#E9E9E5}button:active{transform:scale(.97)}:focus-visible{outline:3px solid #1F1A17;outline-offset:2px}[hidden]{display:none!important}</style>' +
        '<dialog aria-labelledby="t"><div class="pop"><img alt="" width="64" height="64"><h2 id="t"></h2><p></p><button type="button" class="go"></button><button type="button" class="no"></button></div></dialog>';
      dlg = r.querySelector('dialog'); dlg.r = r; r.querySelector('img').src = T.icon;
      dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
      r.querySelector('.no').addEventListener('click', function () { dlg.close(); });
      r.querySelector('.go').addEventListener('click', function () {
        if (dlg.act === 'give') { dlg.close(); return give(); }
        if (dlg.act === 'copy') { var b = this; return void navigator.clipboard.writeText(location.origin + T.page).then(function () { b.textContent = 'Copied'; }, function () {}); }
        var got = install(); if (got === 'hand') return dlg.close(); if (!got) { dlg.hand = true; draw(); }
      });
      dlg.addEventListener('close', function () { dlg.hand = false; });
    }
    draw(); if (!full()) quiet = Date.now() + 2500; if (dlg.open) dlg.close(); try { modal.call(dlg); } catch (e) {}
  }
  function draw() {
    var r = dlg.r, set = function (t, p, go, no, act) { r.querySelector('h2').textContent = t; r.querySelector('p').innerHTML = p; var g = r.querySelector('.go'); g.hidden = !go; g.textContent = go || ''; r.querySelector('.no').textContent = no; dlg.act = act; };
    if (full()) return set(T.name + ' is installed', held.length ? 'Your file is ready.' : 'Everything is open now.', held.length ? 'Download' : '', held.length ? 'Not now' : 'OK', 'give');
    if (ios) return set('Downloads are in the app', 'Tap <b>Share</b>, then <b>Add to Home Screen</b>. ' + T.name + ' is free.', '', 'Keep making');
    if (!can) return set('Downloads are in the app', 'Open this page in Chrome to install ' + T.name + '. It is free.', 'Copy link', 'Keep making', 'copy');
    if (dlg.hand) return set('Install ' + T.name, 'Open your browser’s menu <b>&#8942;</b>, then tap <b>Install app</b>.', '', 'OK');
    set('Downloads are in the app', 'Install ' + T.name + ', it is free. This page stays just as you left it.', 'Install', 'Keep making', 'install');
  }
  // in the app: a file that was made in the demo is handed over
  if (full()) box(function (s) { var q = s.get(T.id); q.onsuccess = function () { var l = (q.result || []).filter(function (h) { return Date.now() - h.at < 6048e5; }); if (!l.length) return; held = l; var go = function () { setTimeout(ask, 900); }; if (D.readyState === 'complete') go(); else W.addEventListener('load', go); }; });
})();
