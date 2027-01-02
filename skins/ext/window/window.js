/* The Grug Digital extension's window (index.html here says how a change reaches people).
   home    the way to grugdigital.com, News, the visitor's Roblox picture; today's skin; Make my skin; the last four of My skins; one of ours
   maker   the converter page (/skins/ext/), which makes the skins
   news    skins/ext/news.json, four at most
   you     the Roblox picture, and three switches
   One ad at a time, another one each time the window opens: our Roblox games ("games" in skins/ext/config.json) and our itch.io packs
   (static/grug/offers.json). This window is the only place they are shown, never on roblox.com (the owner's call, January 1, 2027). It says "Ad", and
   it can be turned off. Nothing is counted or sent when one is seen or pressed.
   Everything it needs of the extension goes through GrugExt (static/grug/ext.js): ext('state'), ext('set'), ext('box')... Installed copies never
   change, so what bridge.js in version 1.0.0 answers is all there is: look at GrugExt.version before using anything that came later. */
(async function () {
  'use strict';
  var $ = function (q) { return document.querySelector(q); }, $$ = function (q) { return Array.from(document.querySelectorAll(q)); };
  var SITE = window.GRUG_SITE || location.origin, up = function (m) { parent.postMessage(m, '*'); };   // GRUG_SITE: the copy inside the extension
  var ext = function (what, v) { return GrugExt.window(what, v).catch(function () { return null; }); };
  var box = function (o) { Object.assign(S.box, o); ext('box', o); };   // what this window remembers
  var CALM = matchMedia('(prefers-reduced-motion: reduce)').matches, EASE = 'cubic-bezier(.2,.8,.2,1)', BOUNCE = 'cubic-bezier(.34,1.4,.64,1)';
  var play = function (el, frames, o) { if (!CALM) el.animate(frames, Object.assign({ duration: 420, easing: EASE, fill: 'backwards' }, o)); };

  var S = await ext('state'), C = S && S.config; if (!S) { if (parent === window) location.replace('/my-skins/'); return; }   // only the extension's window gets an answer
  S.box = S.box || {};

  /* ---------- haptics: browsers that run extensions on a phone. The same feels as the site's (static/grug/phone-app.js, strong) ---------- */
  var FEEL = { tick: [48], tap: [60], leave: [52], firm: [84], roll: [40, 34, 48, 32, 56, 30, 84], double: [54, 56, 86] };
  function feel(k) { if (FEEL[k]) up({ type: 'grug-feel', buzz: FEEL[k] }); }   // the frame around this one does it: Chrome lets no framed page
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
  var tab = function (url, here) { ext('go', { url: url, here: !!here }).then(function (ok) { if (!ok) window.open(url, '_blank', 'noopener'); up({ type: 'grug-close' }); }); };
  $$('[data-site]').forEach(function (a) { a.onclick = function (e) { e.preventDefault(); tab(SITE + a.dataset.site); }; });

  /* ---------- today's skin ---------- */
  var T = GrugToday(), today = $('#today'), card = today.querySelector('iframe');
  today.dataset.gAccent = T.day.accent; today.querySelector('.g-pattern').dataset.gPattern = T.day.pattern; today.querySelector('.say b').textContent = T.day.name; today.querySelector('.say b').style.fontSize = 40 * Math.min(1, 7.6 / Math.max.apply(null, T.day.name.split(' ').map(function (w) { return w.length; }))) + 'px';
  card.hidden = false; card.src = SITE + '/my-skins/today/';

  /* ---------- who ---------- */
  function me() {
    var m = S.me, f = $('#make');
    $$('.face').forEach(function (s) { s.innerHTML = GRUG.icon('person'); if (m) { var i = new Image(); i.alt = ''; i.src = m.head; s.appendChild(i); } });
    f.classList.toggle('first', !m); if (!m) typing(true); else if (!f.u.value || f.u.value === S.box.lastName) typing(false);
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
    b.disabled = true; var r = await GrugExt.name(u).catch(function () { return null; }); b.disabled = false;
    if (!r || r.error) return say(r && r.error === 'notfound' ? 'Player not found' : 'Roblox is busy');
    bad.hidden = true; feel('double'); play($('#you .card img'), [{ transform: 'translateY(30px) scale(.8)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 520, easing: BOUNCE });
  };
  [['#showMe', 'hideMe'], ['#quick', 'hideQuick'], ['#showGames', 'hideGames']].forEach(function (x) {
    var i = $(x[0]); i.checked = !S[x[1]]; i.onchange = function () { S[x[1]] = !i.checked; var o = {}; o[x[1]] = !i.checked; ext('set', o); if (x[1] === 'hideGames') ad(); if (x[1] === 'hideMe' && i.checked) ext('fresh'); };
  });
  $('#version').textContent = S.version;

  /* ---------- making skins: the site's page, in the brand kit's look (no Roblox colours are sent to it) ---------- */
  var frame = $('#maker iframe'), showing = null, was = '';
  function make(params, saved) { showing = GrugUI.card(saved); was = saved ? saved.key : ''; frame.src = SITE + '/skins/ext/?' + new URLSearchParams(params); go('maker'); }
  frame.addEventListener('load', function () { if (frame.src === 'about:blank') return; try { frame.contentWindow.postMessage({ type: 'grug-ext', v: 3, show: showing }, SITE); } catch (e) {} });
  $('#mine').onclick = function () { make({ user: S.me.id }); };
  $('#make').onsubmit = function (e) { e.preventDefault(); var u = this.u.value.trim(); if (!u) return; box({ lastName: u }); make({ u: u }); };
  window.addEventListener('message', async function (e) {
    if (e.origin !== SITE || !e.data) return;
    if (e.source === frame.contentWindow) {
      if (e.data.type === 'grug-made') { var m = e.data.made; GrugExt.keep(m, m && m.edit ? was : '').then(function (k) { was = k || was; }).catch(function () {}); }   // the same skin with another head takes the first one's place
      if (e.data.type === 'grug-dl') { feel('double'); ext('download', { name: e.data.name, url: e.data.url }); }
    }
    if (e.source === card.contentWindow) {
      if (e.data.type === 'grug-today') today.classList.add('up');
      if (e.data.type === 'grug-feel') feel(e.data.k);
      if (e.data.type === 'grug-open') { var s = (await GrugExt.skins()).filter(function (x) { return x.key === e.data.key; })[0]; if (s) make({ saved: 1 }, s); else tab(SITE + '/my-skins/'); }
    }
  });

  /* ---------- my skins ---------- */
  var ACCENTS = ['yellow', 'teal', 'pink', 'lime'], shown = null;
  async function few() {
    var l = await GrugExt.skins(), row = $('#few'), first = shown && l[0] && shown !== l[0].key; shown = l[0] ? l[0].key : '-';
    $('#count').textContent = l.length || ''; row.textContent = '';
    for (var i = 0; i < 4; i++) {
      var s = l[i], b = document.createElement(s ? 'button' : 'span');
      if (s) { b.type = 'button'; b.dataset.gAccent = ACCENTS[i]; b.dataset.feel = 'tap'; b.title = s.name; b.setAttribute('aria-label', s.name); b.appendChild(GrugUI.paint(s, s.x16, 196)); b.onclick = (function (s) { return function () { make({ saved: 1 }, s); }; })(s); }
      else b.innerHTML = GRUG.icon('shirt');
      row.appendChild(b); if (first && !i) play(b, [{ transform: 'scale(.3)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 560, easing: BOUNCE });
    }
  }
  $('#all').onclick = function () { tab(SITE + '/my-skins/'); };

  /* ---------- news ---------- */
  var site = function (u) { try { var x = new URL(u, SITE); return x.origin === SITE || /^(polysw\.itch\.io|www\.roblox\.com|discord\.gg|www\.youtube\.com|grugdigital\.com)$/.test(x.hostname) && x.protocol === 'https:' ? x.href : ''; } catch (e) { return ''; } };
  var newer = function (a, b) { a = String(a).split('.'); b = String(b).split('.'); for (var i = 0; i < 4; i++) { var d = (+a[i] || 0) - (+b[i] || 0); if (d) return d > 0; } return false; };
  async function news() {
    var l = await fetch(SITE + '/skins/ext/news.json', { cache: 'no-cache', credentials: 'omit' }).then(function (r) { return r.json(); }).then(function (d) { return d.news; }).catch(function () { return []; });
    l = (Array.isArray(l) ? l : []).filter(function (n) { return n && /^[a-z0-9-]{1,60}$/.test(n.id) && typeof n.title === 'string' && site(n.url) && /^\d{4}-\d\d-\d\d$/.test(n.date); });
    if (newer(C.extension.latest, S.version)) l.unshift({ id: 'v' + C.extension.latest.replace(/\./g, '-'), title: 'A new version is ready', url: C.extension.url, icon: 'arrow_down_to_line' });   // a zip never updates itself
    l = l.slice(0, 4); var seen = S.box.seen || [], fresh = l.filter(function (n) { return seen.indexOf(n.id) < 0; }).length, b = $('#toNews');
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
      go('news'); box({ seen: l.map(function (n) { return n.id; }) }); b.classList.remove('has'); b.lastElementChild.textContent = 'News';
      $$('#list a').forEach(function (a, i) { play(a, [{ transform: 'translateY(26px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { delay: 90 + i * 60, duration: 460 }); });
    };
  }

  /* ---------- one of ours ---------- */
  var any = function (l) { return l[Math.random() * l.length | 0]; }, chosen = null;
  function games(ids) {   // what our own games are called and look like
    return fetch(SITE + '/api/roblox?games=' + ids.join(','), { credentials: 'omit' }).then(function (r) { return r.json(); })
      .then(function (d) { return (d && Array.isArray(d.games) ? d.games : []).filter(function (g) { return /^\d{1,18}$/.test(g.id) && g.name && /^https:\/\/[a-z0-9.]+\.rbxcdn\.com\//.test(g.icon || ''); }); }).catch(function () { return []; });
  }
  async function pool() {   // → what can be shown: our Roblox games, and our packs on itch.io
    var G = C.games, l = await Promise.all([
      G.on && G.ids.length ? games(G.ids) : [],
      fetch(SITE + '/static/grug/offers.json', { cache: 'no-cache', credentials: 'omit' }).then(function (r) { return r.json(); }).catch(function () { return {}; })]);
    var sale = Date.now() < Date.parse(l[1].saleEnds), money = function (n) { return n === 0 ? 'Free' : '$' + (n % 1 ? n.toFixed(2) : n); };
    return [(l[0] || []).map(function (g) { return { id: 'g' + g.id, game: true, name: g.name, what: 'Roblox game', by: 'Ad · Grug Digital', pic: g.icon, url: 'https://www.roblox.com/games/' + g.id + '/', go: 'Play' }; }),
      (Array.isArray(l[1].items) ? l[1].items : []).filter(function (o) { return /^[a-z0-9-]{1,80}$/.test(o.slug) && /^\/static\/grug\/packs\//.test(o.pic || '') && ['license', 'apps', 'craft'].indexOf(o.cat) < 0; }).map(function (o) {
        var p = sale && typeof o.sale === 'number' ? o.sale : o.price;
        return { id: o.slug, name: String(o.name), what: String(o.what || ''), by: 'Ad · Grug Digital' + (typeof p === 'number' ? ' · ' + money(p) : ''), pic: SITE + o.pic, url: 'https://polysw.itch.io/' + o.slug, go: 'See it' }; })];
  }
  async function ad() {
    var a = $('#ad'); if (S.hideGames) { a.hidden = true; return; }
    if (!chosen) {
      var l = await pool(), other = function (x) { return x.filter(function (o) { return o.id !== S.box.lastAd; }); }, games = l[0], packs = other(l[1]);
      if (other(games).length) games = other(games); else if (packs.length && games.length && games[0].id === S.box.lastAd) games = [];   // never the same one twice in a row
      chosen = games.length && (!packs.length || Math.random() < 1 / 3) ? any(games) : packs.length ? any(packs) : null;
      if (!chosen) return; box({ lastAd: chosen.id });
      a.href = chosen.url; a.classList.toggle('game', !!chosen.game); a.querySelector('b').textContent = chosen.name; a.querySelector('em').textContent = chosen.what; a.querySelector('small').textContent = chosen.by; a.querySelector('.g-btn').textContent = chosen.go;
      var i = a.querySelector('img'); i.src = chosen.pic; await i.decode().catch(function () {});
    }
    if (S.hideGames) return; a.hidden = false; play(a, [{ transform: 'translateY(24px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 460 });
  }

  /* ---------- up ---------- */
  typing(false); if (S.box.lastName) $('#make').u.value = S.box.lastName; me(); few();
  play(today, [{ transform: 'scale(.94)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 520, easing: BOUNCE });
  [$('#make'), $('.skins')].forEach(function (x, i) { play(x, [{ transform: 'translateY(18px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { delay: 70 + i * 60 }); });
  GrugExt.on(function (what) {
    if (what === 'me') ext('state').then(function (v) { if (v) { S.me = v.me; me(); } });
    if (what === 'skins') few();
  });
  up({ type: 'grug-up' });
  $$('[data-find]').forEach(function (a) { a.href = C.links[a.dataset.find]; a.onclick = function (e) { e.preventDefault(); tab(a.href, true); }; });   // in the tab being looked at if that's Roblox, otherwise a new one
  ad(); news(); ext('fresh', !S.me);
})();
