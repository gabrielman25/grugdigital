/* Grug Digital · the toolbar button's window.
   home    the way to grugdigital.com, News, the visitor's Roblox picture; today's skin; Make my skin; the last four of My skins; one of ours
   maker   the site's converter page (GRUG_PANEL in site.js), which makes the skins
   news    skins/ext/news.json on the site, four at most
   you     the Roblox picture, and three switches
   What is on the site is read from there, so it changes with no new download: the daily skin's card, the converter, the news, and what is advertised.
   One ad at a time, another one each time the window opens: our Roblox games ("games" in skins/ext/config.json) and our itch.io packs
   (static/grug/offers.json). This window is the only place they are shown, never on roblox.com (the owner's call, January 1, 2027). It says "Ad", and
   it can be turned off. Nothing is counted or sent when one is seen or pressed. */
(async function () {
  'use strict';
  var $ = function (q) { return document.querySelector(q); }, $$ = function (q) { return Array.from(document.querySelectorAll(q)); };
  var ask = function (m) { return new Promise(function (ok) { chrome.runtime.sendMessage(m, function (r) { void chrome.runtime.lastError; ok(r); }); }); };
  var keep = function (o) { chrome.storage.local.set(o); };
  var CALM = matchMedia('(prefers-reduced-motion: reduce)').matches, EASE = 'cubic-bezier(.2,.8,.2,1)', BOUNCE = 'cubic-bezier(.34,1.4,.64,1)';
  var play = function (el, frames, o) { if (!CALM) el.animate(frames, Object.assign({ duration: 420, easing: EASE, fill: 'backwards' }, o)); };

  // a low screen: Chrome gives the window less than it asks for. Then today's skin is the one that gets shorter
  function size() { if (innerHeight < 596 && innerHeight > 300) document.documentElement.style.setProperty('--h', innerHeight + 'px'); }
  setTimeout(size, 120); setTimeout(size, 500);

  /* ---------- haptics: browsers that run extensions on a phone. The same feels as the site's (static/grug/phone-app.js, strong) ---------- */
  var FEEL = { tick: [48], tap: [60], leave: [52], firm: [84], roll: [40, 34, 48, 32, 56, 30, 84], double: [54, 56, 86] };
  function feel(k) { if (FEEL[k] && navigator.vibrate) try { navigator.vibrate(FEEL[k]); } catch (e) {} }
  addEventListener('click', function (e) { var b = e.target.closest('[data-feel]'); if (b) feel(b.dataset.feel); }, true);

  /* ---------- between the views ---------- */
  var at = 'home';
  function go(to) {
    if (to === at) return; var a = $('#' + at), b = $('#' + to), back = to === 'home', was = at; at = to;
    b.hidden = false; b.style.zIndex = back ? 1 : 2; a.style.zIndex = back ? 2 : 1;
    var end = function () { a.hidden = true; if (was === 'maker') $('#maker iframe').src = 'about:blank'; };
    if (CALM) return end();
    (back ? a : b).animate([{ transform: 'translateX(100%)' }, { transform: 'none' }], { duration: 360, easing: EASE, direction: back ? 'reverse' : 'normal' }).onfinish = end;
    (back ? b : a).animate([{ transform: 'none' }, { transform: 'translateX(-22%)' }], { duration: 360, easing: EASE, direction: back ? 'reverse' : 'normal' });
  }
  $$('.back').forEach(function (b) { b.onclick = function () { go('home'); }; });
  var tab = function (url) { chrome.tabs.create({ url: url }); window.close(); };
  $$('[data-site]').forEach(function (a) { a.onclick = function (e) { e.preventDefault(); tab(GRUG_SITE + a.dataset.site); }; });

  /* ---------- today's skin ---------- */
  var T = GrugToday(), today = $('#today'), card = today.querySelector('iframe');
  today.dataset.gAccent = T.day.accent; today.querySelector('.g-pattern').dataset.gPattern = T.day.pattern; today.querySelector('.say b').textContent = T.day.name; today.querySelector('.say b').style.fontSize = 40 * Math.min(1, 7.6 / Math.max.apply(null, T.day.name.split(' ').map(function (w) { return w.length; }))) + 'px';
  card.hidden = false; card.src = GRUG_SITE + '/my-skins/today/';

  /* ---------- who ---------- */
  var S = await chrome.storage.local.get(['me', 'hideMe', 'hideQuick', 'hideGames', 'lastName', 'seen', 'lastAd']), C = null;
  function me() {
    var m = S.me, f = $('#make');
    $$('.face').forEach(function (s) { s.innerHTML = GRUG.icon('person'); if (m) { var i = new Image(); i.alt = ''; i.src = m.head; s.appendChild(i); } });
    f.classList.toggle('first', !m); if (!m) typing(true); else if (!f.u.value || f.u.value === S.lastName) typing(false);
    $('#body').hidden = !m || !(m.body || m.head); if (m) $('#body').src = m.body || m.head; $('#you .nobody').hidden = !!m;
    if (m) $('#you .name').textContent = m.display || m.name;
    $('#who').u.value = m ? m.name : '';
  }
  function typing(on) { $('#make').classList.toggle('typing', on); $('#else').innerHTML = GRUG.icon(on ? 'cross' : 'magnifying_glass'); $('#else').title = on ? 'Back' : 'Another player'; $('#else').setAttribute('aria-label', $('#else').title); }
  $('#else').onclick = function () { var on = !$('#make').classList.contains('typing'); typing(on); if (on) $('#make').u.focus(); };
  $('#me').onclick = function () { $('#bad').hidden = true; go('you'); };
  $('#who').onsubmit = async function (e) {
    e.preventDefault(); var b = this.querySelector('button'), u = this.u.value.trim(), bad = $('#bad'), say = function (t) { bad.textContent = t; bad.hidden = false; feel('leave'); };
    if (!/^[A-Za-z0-9_]{3,20}$/.test(u)) return say('Check the name');
    b.disabled = true; var r = await ask({ t: 'typed', name: u }); b.disabled = false;
    if (!r || r.error) return say(r && r.error === 'notfound' ? 'Player not found' : 'Roblox is busy');
    bad.hidden = true; feel('double'); play($('#you .card img'), [{ transform: 'translateY(30px) scale(.8)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 520, easing: BOUNCE });
  };
  [['#showMe', 'hideMe'], ['#quick', 'hideQuick'], ['#showGames', 'hideGames']].forEach(function (x) {
    var i = $(x[0]); i.checked = !S[x[1]]; i.onchange = function () { S[x[1]] = !i.checked; var o = {}; o[x[1]] = !i.checked; keep(o); if (x[1] === 'hideGames') ad(); if (x[1] === 'hideMe' && i.checked) ask({ t: 'fresh' }); };
  });
  $('#version').textContent = chrome.runtime.getManifest().version;

  /* ---------- making skins: the site's page, in the brand kit's look (no Roblox colours are sent to it) ---------- */
  var frame = $('#maker iframe'), showing = null, mine = GrugUI.keeper();
  function make(params, saved) { showing = GrugUI.card(saved); mine.start(saved); frame.src = GRUG_PANEL + '?' + new URLSearchParams(params); go('maker'); }
  frame.addEventListener('load', function () { if (frame.src === 'about:blank') return; try { frame.contentWindow.postMessage({ type: 'grug-ext', v: 3, show: showing }, GRUG_SITE); } catch (e) {} });
  $('#mine').onclick = function () { make({ user: S.me.id }); };
  $('#make').onsubmit = function (e) { e.preventDefault(); var u = this.u.value.trim(); if (!u) return; S.lastName = u; keep({ lastName: u }); make({ u: u }); };
  window.addEventListener('message', async function (e) {
    if (e.origin !== GRUG_SITE || !e.data) return;
    if (e.source === frame.contentWindow) {
      if (e.data.type === 'grug-made') mine.made(e.data.made);
      if (e.data.type === 'grug-dl') { feel('double'); ask({ t: 'save', name: e.data.name, url: e.data.url }); }
    }
    if (e.source === card.contentWindow) {
      if (e.data.type === 'grug-today') today.classList.add('up');
      if (e.data.type === 'grug-feel') feel(e.data.k);
      if (e.data.type === 'grug-open') { var s = (await GrugUI.skins()).filter(function (x) { return x.key === e.data.key; })[0]; if (s) make({ saved: 1 }, s); else tab(GRUG_SITE + '/my-skins/'); }
    }
  });

  /* ---------- my skins ---------- */
  var ACCENTS = ['yellow', 'teal', 'pink', 'lime'], shown = null;
  async function few() {
    var l = await GrugUI.skins(), box = $('#few'), first = shown && l[0] && shown !== l[0].key; shown = l[0] ? l[0].key : '-';
    $('#count').textContent = l.length || ''; box.textContent = '';
    for (var i = 0; i < 4; i++) {
      var s = l[i], b = document.createElement(s ? 'button' : 'span');
      if (s) { b.type = 'button'; b.dataset.gAccent = ACCENTS[i]; b.dataset.feel = 'tap'; b.title = s.name; b.setAttribute('aria-label', s.name); b.appendChild(GrugUI.paint(s, s.x16, 196)); b.onclick = (function (s) { return function () { make({ saved: 1 }, s); }; })(s); }
      else b.innerHTML = GRUG.icon('shirt');
      box.appendChild(b); if (first && !i) play(b, [{ transform: 'scale(.3)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 560, easing: BOUNCE });
    }
  }
  $('#all').onclick = function () { ask({ t: 'gallery' }); window.close(); };

  /* ---------- news ---------- */
  var site = function (u) { try { var x = new URL(u, GRUG_SITE); return x.origin === GRUG_SITE || /^(polysw\.itch\.io|www\.roblox\.com|discord\.gg|www\.youtube\.com|grugdigital\.com)$/.test(x.hostname) && x.protocol === 'https:' ? x.href : ''; } catch (e) { return ''; } };
  async function news() {
    var l = await fetch(GRUG_SITE + '/skins/ext/news.json', { cache: 'no-cache', credentials: 'omit' }).then(function (r) { return r.json(); }).then(function (d) { return d.news; }).catch(function () { return []; });
    l = (Array.isArray(l) ? l : []).filter(function (n) { return n && /^[a-z0-9-]{1,60}$/.test(n.id) && typeof n.title === 'string' && site(n.url) && /^\d{4}-\d\d-\d\d$/.test(n.date); });
    if (GrugConfig.newer(C.extension.latest, chrome.runtime.getManifest().version)) l.unshift({ id: 'v' + C.extension.latest.replace(/\./g, '-'), title: 'A new version is ready', url: C.extension.url, icon: 'arrow_down_to_line' });   // a zip never updates itself
    l = l.slice(0, 4); var seen = S.seen || [], fresh = l.filter(function (n) { return seen.indexOf(n.id) < 0; }).length, b = $('#toNews');
    b.classList.toggle('has', !!fresh); b.lastElementChild.textContent = fresh ? fresh + ' new' : 'News'; b.hidden = !l.length;
    l.forEach(function (n, i) {
      var a = document.createElement('a'), p = document.createElement('span'), w = document.createElement('span'), t = document.createElement('b'), d = document.createElement('small'), pic = n.pic && site(n.pic);
      a.href = site(n.url); a.dataset.feel = 'tap'; a.onclick = function (e) { e.preventDefault(); tab(a.href); }; p.className = 'pic'; p.dataset.gAccent = ['lime', 'yellow', 'teal', 'pink'][i];
      if (pic) { var im = new Image(); im.alt = ''; im.src = pic; p.appendChild(im); } else p.innerHTML = GRUG.icon(n.icon || 'star');
      t.textContent = n.title.slice(0, 60); w.appendChild(t);
      if (n.date) { d.textContent = new Date(n.date + 'T12:00').toLocaleDateString(undefined, { month: 'long', day: 'numeric' }); w.appendChild(d); }
      a.append(p, w); a.insertAdjacentHTML('beforeend', '<i>' + GRUG.icon('arrow_right') + '</i>'); $('#list').appendChild(a);
    });
    b.onclick = function () {
      go('news'); S.seen = l.map(function (n) { return n.id; }); keep({ seen: S.seen }); b.classList.remove('has'); b.lastElementChild.textContent = 'News';
      $$('#list a').forEach(function (a, i) { play(a, [{ transform: 'translateY(26px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { delay: 90 + i * 60, duration: 460 }); });
    };
  }

  /* ---------- one of ours ---------- */
  var any = function (l) { return l[Math.random() * l.length | 0]; }, chosen = null;
  async function pool() {   // → what can be shown: our Roblox games, and our packs on itch.io
    var G = C.games, l = await Promise.all([
      G.on && G.ids.length ? ask({ t: 'games', ids: G.ids }) : [],
      fetch(GRUG_SITE + '/static/grug/offers.json', { cache: 'no-cache', credentials: 'omit' }).then(function (r) { return r.json(); }).catch(function () { return {}; })]);
    var sale = Date.now() < Date.parse(l[1].saleEnds), money = function (n) { return n === 0 ? 'Free' : '$' + (n % 1 ? n.toFixed(2) : n); };
    return [(l[0] || []).map(function (g) { return { id: 'g' + g.id, game: true, name: g.name, what: 'Roblox game', by: 'Ad · Grug Digital', pic: g.icon, url: 'https://www.roblox.com/games/' + g.id + '/', go: 'Play' }; }),
      (Array.isArray(l[1].items) ? l[1].items : []).filter(function (o) { return /^[a-z0-9-]{1,80}$/.test(o.slug) && /^\/static\/grug\/packs\//.test(o.pic || '') && ['license', 'apps', 'craft'].indexOf(o.cat) < 0; }).map(function (o) {
        var p = sale && typeof o.sale === 'number' ? o.sale : o.price;
        return { id: o.slug, name: String(o.name), what: String(o.what || ''), by: 'Ad · Grug Digital' + (typeof p === 'number' ? ' · ' + money(p) : ''), pic: GRUG_SITE + o.pic, url: 'https://polysw.itch.io/' + o.slug, go: 'See it' }; })];
  }
  async function ad() {
    var a = $('#ad'); if (S.hideGames) { a.hidden = true; return; }
    if (!chosen) {
      var l = await pool(), other = function (x) { return x.filter(function (o) { return o.id !== S.lastAd; }); }, games = l[0], packs = other(l[1]);
      if (other(games).length) games = other(games); else if (packs.length && games.length && games[0].id === S.lastAd) games = [];   // never the same one twice in a row
      chosen = games.length && (!packs.length || Math.random() < 1 / 3) ? any(games) : packs.length ? any(packs) : null;
      if (!chosen) return; S.lastAd = chosen.id; keep({ lastAd: chosen.id });
      a.href = chosen.url; a.classList.toggle('game', !!chosen.game); a.querySelector('b').textContent = chosen.name; a.querySelector('em').textContent = chosen.what; a.querySelector('small').textContent = chosen.by; a.querySelector('.g-btn').textContent = chosen.go;
      var i = a.querySelector('img'); i.src = chosen.pic; await i.decode().catch(function () {});
    }
    if (S.hideGames) return; a.hidden = false; play(a, [{ transform: 'translateY(24px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 460 });
  }

  /* ---------- up ---------- */
  typing(false); if (S.lastName) $('#make').u.value = S.lastName; me(); few();
  play(today, [{ transform: 'scale(.94)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 520, easing: BOUNCE });
  [$('#make'), $('.skins')].forEach(function (x, i) { play(x, [{ transform: 'translateY(18px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { delay: 70 + i * 60 }); });
  chrome.storage.onChanged.addListener(function (ch) {
    if (ch.me) { S.me = ch.me.newValue || null; me(); }
    if (Object.keys(ch).some(function (k) { return k.indexOf('skin:') === 0; })) few();
  });
  C = await ask({ t: 'config' }); if (!C) return;
  $$('[data-find]').forEach(function (a) {
    a.href = C.links[a.dataset.find];
    a.onclick = async function (e) {   // in the tab being looked at if that's Roblox, otherwise a new one
      e.preventDefault(); var t = (await chrome.tabs.query({ active: true, currentWindow: true }))[0];
      if (t && /^https:\/\/www\.roblox\.com\//.test(t.url || '')) { await chrome.tabs.update(t.id, { url: a.href }); window.close(); } else tab(a.href);
    };
  });
  ad(); news(); ask({ t: 'fresh', now: !S.me });
})();
