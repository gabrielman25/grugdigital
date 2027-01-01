/* ---------- Pack Shack (/pack-shack/): the pack, the maker bench and the finish page ----------
   The pages themselves are written by src/minecraft/pack_shack.py; this fills in what depends on the visitor's pack.
   Needs static/grug/grug.js and static/pack-shack/data.js, and on /pack-shack/finish/ codes.js and license-table.js.
   The pack is kept in this browser only (localStorage 'grug.packshack.v1').

   THE STAND-INS. Until a maker has  ready: true  in data.js, grugdigital.com shows it as "Coming soon" and nothing can be
   added, downloaded or bought. On any other address (a branch preview, a computer) the stand-in makers and the finish page
   work, so the whole way through can be tried. Add ?visitor to a preview's address to see what grugdigital.com shows, and
   ?standins to go back; it lasts for the tab. While SHOW_SOON in data.js is false there are no stand-ins anywhere: only what works is on show.

   A FINISHED MAKER has  editor  in data.js: its own script draws the bench and keeps its things here through
   window.PackShack, and its worker makes the real files on the finish page. A stand-in never ends up in a download. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var main = $('main[data-page]'); if (!main) return;
  var PAGE = main.dataset.page, HOME = '/pack-shack/', FINISH = HOME + 'finish/', DONE = HOME + 'done/';

  function tab(k, v) { try { if (v === undefined) return sessionStorage.getItem(k); if (v === null) sessionStorage.removeItem(k); else sessionStorage.setItem(k, v); } catch (e) {} return null; }
  var LIVE = /(^|\.)grugdigital\.com$/.test(location.hostname) || location.hostname === 'grugdigital.pages.dev';
  var q = new URLSearchParams(location.search);
  if (q.has('visitor')) tab('grug.packshack.visitor', '1');
  if (q.has('standins')) tab('grug.packshack.visitor', null);
  var STANDINS = SHOW_SOON && !LIVE && !q.has('visitor') && !tab('grug.packshack.visitor');

  function usable(m) { return STANDINS || (PACK_READY && !!m.ready); }
  var anyUsable = CATS.some(function (c) { return c.makers.some(usable); });
  var canSell = STANDINS || GAME_FILES.ready;

  /* ===== what is remembered: the pack, on this device only ===== */
  var KEY = 'grug.packshack.v1', state;
  function read() {
    state = { name: '', edition: '', items: {}, buy: {}, lic: false };   // items: 'maker/piece' -> { d: design, c: colour, v: volume, s: own sound }
    try { var old = JSON.parse(localStorage.getItem(KEY)); if (old && typeof old === 'object') Object.keys(state).forEach(function (k) { if (typeof old[k] === typeof state[k] && old[k]) state[k] = old[k]; }); } catch (e) {}
    Object.keys(state.items).forEach(function (k) {
      var f = find(k), it = state.items[k];
      if (!f || !usable(f.maker) || !it) { delete state.items[k]; return; }
      // stored values go back into the page: keep only what the makers write
      if (f.maker.editor) {   // the editor and its worker check the settings themselves (items.js)
        var name = typeof it.name === 'string' ? it.name.slice(0, 40) : '';
        if (!it.params || f.slot.t.indexOf(it.t) < 0) { delete state.items[k]; return; }
        it.name = name; if (!/^data:image\/png;base64,[A-Za-z0-9+/=]{1,60000}$/.test(it.pic || '')) delete it.pic;
        return;
      }
      state.items[k] = { d: DESIGNS[it.d] ? it.d : 0, c: COLOURS.indexOf(it.c) >= 0 ? it.c : COLOURS[0], v: +it.v >= 0 && +it.v <= 100 ? +it.v : 80, s: !!it.s };
    });
    if (state.edition !== 'java' && state.edition !== 'bedrock') state.edition = '';
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} count(); }

  /* ===== small helpers ===== */
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function ic(n) { return '<i data-g-icon="' + n + '"></i>'; }
  function pat(n) { return '<div class="g-pattern" data-g-pattern="' + n + '"></div>'; }
  function put(el, html) { if (el) { el.innerHTML = html; GRUG.hydrate(el); } }
  function keys() { return Object.keys(state.items); }
  function find(key) {   // 'totem/totem' -> its category, maker and piece. 'tools/diamond_sword' -> the same, with the game item it replaces
    var p = key.split('/'), hit = null;
    CATS.forEach(function (c) { c.makers.forEach(function (m) {
      if (m.id !== p[0] || !m.editor) return;
      var ids = keys().filter(function (k) { return k.split('/')[0] === m.id; }).map(function (k) { return k.split('/')[1]; }), slot = m.slot(p[1], ids); if (!slot) return;
      var it = state.items[key] || {}, kind = m.pieces.filter(function (x) { return x[0] === (it.t || slot.t[0]); })[0] || m.pieces[0];
      hit = { cat: c, maker: m, slot: slot, by: slot.by, piece: [p[1], kind[1], kind[2], it.name || kind[3]] };
    }); });
    if (hit) return hit;
    CATS.forEach(function (c) { c.makers.forEach(function (m) { if (m.id === p[0] && !m.editor) m.pieces.forEach(function (x) { if (x[0] === p[1]) hit = { cat: c, maker: m, piece: x }; }); }); });
    return hit;
  }
  function count() {
    var n = keys().length, b = $('.ps-mine'); if (!b) return;
    b.hidden = !anyUsable; $('[data-count]', b).textContent = n; b.setAttribute('aria-label', 'My pack, ' + n + (n === 1 ? ' thing' : ' things'));
  }

  /* ===== the pack's rows: in the drawer and on the finish page ===== */
  function thumb(key) {
    var f = find(key), it = state.items[key];
    if (it.pic) return '<span class="ps-thumb is-pic"><img src="' + it.pic + '" alt="" width="96" height="96"></span>';
    return '<span class="ps-thumb" data-g-accent="' + (f.maker.sound || f.maker.editor ? f.cat.accent : it.c) + '">' + ic(f.piece[2]) + '</span>';
  }
  function row(key) {
    var f = find(key);
    return '<li class="ps-row">' + thumb(key) +
      '<span class="ps-row-name"><b>' + esc(f.piece[3]) + '</b><small>' + esc(f.by || f.cat.name) + '</small></span>' +
      '<a class="g-btn g-btn--icon g-btn--sm" href="' + HOME + f.cat.slug + '/' + f.maker.slug + '/#' + f.piece[0] + '" aria-label="Edit ' + esc(f.piece[3]) + '">' + ic('pencil') + '</a>' +
      '<button class="g-btn g-btn--icon g-btn--sm" type="button" data-remove="' + key + '" aria-label="Remove ' + esc(f.piece[3]) + '">' + ic('trash_can') + '</button></li>';
  }
  function rows() { var l = keys().map(row); if (gone) l.splice(gone.i, 0, goneRow()); return (l.length ? '<ul class="ps-rows">' + l.join('') + '</ul>' : '') + (keys().length ? '' : '<div class="ps-empty">' + ic('backpack') + '<b>Empty</b></div>' + starts()); }
  function starts() {   // an empty pack: straight to the makers, by their pictures
    return '<div class="ps-starts">' + CATS.slice().sort(function (a, b) { return (b.id === 'animals') - (a.id === 'animals'); }).map(function (c) {
      var on = c.makers.filter(usable), one = on.length === 1 ? on[0] : null, pic = (one || c).pic; if (!on.length) return '';
      return '<a href="' + HOME + c.slug + '/' + (one ? one.slug + '/' : '') + '"><span class="g-cover" data-g-accent="' + c.accent + '">' + (pic ? '<img class="ps-art" src="/static/pack-shack/pics/' + pic[0] + '" width="' + pic[1] + '" height="' + pic[2] + '" alt="">' : '<span class="g-cover-icon">' + ic(c.icon[0]) + '</span>') + '</span><b>' + (one || c).name + '</b></a>';
    }).join('') + '</div>';
  }

  /* ===== the picture cards: how many of each maker's things are in the pack, and the pack ad's price today ===== */
  function category() {
    $$('[data-in]').forEach(function (el) {
      var has = new RegExp(el.dataset.in), n = keys().filter(function (k) { return has.test(k); }).length;
      if (!el.dataset.was) el.dataset.was = el.textContent;
      el.textContent = n ? n + ' in your pack' : el.dataset.was;
    });
  }
  function adPrice() {
    var ad = $('a[data-ad]'); if (!ad || !window.fetch) return;
    fetch('/api/itch-assets').then(function (r) { return r.json(); }).then(function (d) {
      var it = (d.items || []).filter(function (x) { return x.url === ad.href.replace(/\/$/, ''); })[0];
      if (it && /^\$[\d.]+$/.test(it.price || '')) $('[data-price]', ad).textContent = it.price;
    }).catch(function () {});   // the price written into the page stays
  }

  /* ===== a maker: the stand-in stage on the left, the choices on the right ===== */
  var C = null, M = null, draft = null;   // draft, what the maker shows now: { key, d, c, v, s }
  if (PAGE === 'maker') CATS.forEach(function (c) { c.makers.forEach(function (m) { if (m.id === main.dataset.maker) { C = c; M = m; } }); });
  function load(pieceId) {
    if (M.editor) return;
    var p = M.pieces.filter(function (x) { return x[0] === pieceId; })[0] ||
            M.pieces.filter(function (x) { return !state.items[M.id + '/' + x[0]]; })[0] || M.pieces[0];
    var key = M.id + '/' + p[0];
    draft = Object.assign({ d: 0, c: COLOURS[0], v: 80, s: false }, state.items[key], { key: key });
  }
  function same() { var h = state.items[draft.key]; return !!h && ['d', 'c', 'v', 's'].every(function (k) { return h[k] === draft[k]; }); }
  /* a finished maker: its own files, loaded only here. It keeps its things in the pack through window.PackShack */
  function editor() {
    if (window.PackShack) { if (window.PackShack.change) window.PackShack.change(); return; }
    var mine = function () { var o = {}; keys().forEach(function (k) { var p = k.split('/'); if (p[0] === M.id) o[p[1]] = state.items[k]; }); return o; };
    var full = function (k) { return k.indexOf('/') < 0 ? M.id + '/' + k : k; };   // a maker can reach another one's things: pets and wolf armor share an editor
    window.PackShack = {
      maker: M.id, items: mine, item: function (k) { return state.items[full(k)] || null; }, change: null,
      put: function (next, words, undo) {   // { game item: what replaces it, or null to take it out }
        var was = Object.assign({}, state.items);
        gone = null; Object.keys(next).forEach(function (k) { if (next[k]) state.items[full(k)] = next[k]; else delete state.items[full(k)]; });
        refresh(); say(words, undo ? function () { state.items = was; refresh(); } : null);
      },
      picture: function (k, url) { var it = state.items[full(k)]; if (it) { it.pic = url; save(); if (drawer && !drawer.hidden) { var d = document.activeElement.dataset || {}; drawPack(); focus('undo' in d ? '[data-undo]' : d.remove ? '[data-remove="' + d.remove + '"]' : '[data-close-pack]', drawer); } } },
      gameFile: function (k) { k = full(k); if (!state.lic) { state.lic = true; state.buy = {}; } state.buy[k] = 1; save(); location.href = FINISH + '#price'; },   // its game file, on the finish page with the license
      remove: function (k) { remove(full(k)); }, open: function () { openPack($('.tm-go .g-btn,.ps-do .g-btn')); }, close: closePack, say: say
    };
    var css = document.createElement('link'); css.rel = 'stylesheet'; css.href = M.editor + 'maker.css'; document.head.appendChild(css);
    put($('#bench'), '<div class="ps-stage ps-loading" data-g-accent="' + C.accent + '"><span class="ps-stage-icon">' + ic(M.icon[0]) + '</span></div>');
    css.onload = css.onerror = function () { var js = document.createElement('script'); js.src = M.editor + 'maker.js'; js.onerror = function () { put($('#bench'), '<p class="ps-notice">This didn\'t load. Reload the page.</p>'); }; document.body.appendChild(js); };
  }
  function bench() {
    if (M.editor) return editor();
    var pick = function (group, on, value, inner, label, cls) {
      return '<button type="button" class="' + cls + '" data-set="' + group + '" data-value="' + value + '" aria-pressed="' + on + '"' + (label ? ' aria-label="' + label + '"' : '') + '>' + inner + '</button>';
    };
    var pieces = M.pieces.length < 2 ? '' : '<div class="ps-group"><h2 class="g-field-label">Which one</h2><div class="ps-chips">' + M.pieces.map(function (p) {
      var key = M.id + '/' + p[0];
      return pick('piece', draft.key === key, p[0], (state.items[key] ? ic('checkmark') : '') + p[1], '', 'g-pill' + (draft.key === key ? ' g-pill--solid' : ' g-pill--line'));
    }).join('') + '</div></div>';
    var designs = '<div class="ps-group"><h2 class="g-field-label">Start from</h2><div class="ps-tiles">' + (M.sound ? SOUNDS.map(function (s, i) {
      return pick('d', draft.d === i, i, ic('waveform'), 'Sound ' + s.toLowerCase(), 'ps-tile');
    }) : DESIGNS.map(function (d, i) { return pick('d', draft.d === i, i, pat(d[0]), d[1], 'ps-tile'); })).join('') + '</div></div>';
    var tweak = M.sound
      ? '<div class="ps-group"><label class="g-field-label" for="vol">Volume</label><input class="g-range" id="vol" type="range" min="0" max="100" step="5" value="' + draft.v + '"></div>'
      : '<div class="ps-group"><h2 class="g-field-label">Color</h2><div class="ps-swatches">' + COLOURS.map(function (k) {
        return '<button type="button" class="ps-swatch" data-g-accent="' + k + '" data-set="c" data-value="' + k + '" aria-pressed="' + (draft.c === k) + '" aria-label="' + (k === 'ink' ? 'Black' : k[0].toUpperCase() + k.slice(1)) + '"></button>';
      }).join('') + '</div></div>';
    var voice = M.voice ? '<label class="ps-group ps-switch"><span class="g-field-label">Its own sound</span><input class="g-switch" type="checkbox" id="voice"' + (draft.s ? ' checked' : '') + '></label>' : '';
    var had = !!state.items[draft.key];
    var go = !had ? '<button class="g-btn g-btn--ink g-btn--lg" type="button" data-add>' + ic('backpack') + 'Add to my pack</button>'
      : !same() ? '<button class="g-btn g-btn--ink g-btn--lg" type="button" data-add>' + ic('checkmark') + 'Save changes</button>'
      : '<button class="g-btn g-btn--ink g-btn--lg" type="button" data-open-pack>' + ic('checkmark') + 'In my pack</button>';
    put($('#bench'), '<div class="ps-bench"><div class="ps-stage" data-g-accent="' + (M.sound ? C.accent : draft.c) + '">' + pat(M.sound ? 'wave' : DESIGNS[draft.d][0]) +
      '<span class="ps-stage-icon">' + ic(find(draft.key).piece[2]) + '</span>' + (M.ready ? '' : '<span class="ps-stage-note">Stand-in. The ' + M.name.toLowerCase() + ' maker goes here.</span>') + '</div>' +
      '<div class="ps-panel g-card">' + pieces + designs + tweak + voice +
      '<div class="ps-do">' + go + (had ? '<button class="g-btn g-btn--ghost" type="button" data-remove="' + draft.key + '">' + ic('trash_can') + 'Take out</button>' : '') + '</div></div></div>');
  }

  /* ===== finish: the pack, the game, the free download, then the license =====
     The license sits under the free download, never in front of it. */
  function fileMakers() {   // 'swords and tools', and the others once they work
    var n = []; CATS.forEach(function (c) { c.makers.forEach(function (m) { if (usable(m) && GAME_FILES.makers.indexOf(m.id) >= 0) n.push(m.name.toLowerCase()); }); }); return n.join(', ');
  }
  function sellable() { return keys().filter(function (k) { return GAME_FILES.makers.indexOf(k.split('/')[0]) >= 0; }); }   // only shapes that are Grug's own
  function bought() { return sellable().filter(function (k) { return state.buy[k]; }); }
  function files() { return bought().filter(function (k) { return find(k).maker.editor; }); }   // the ones that are real
  /* the browser keeps a code for 30 days, with the hour it was made for, and checks it against the table on every visit
     (the owner's call, December 24, 2026) */
  var KEEP = 30 * 24, KEYBOX = 'grug.packshack.license.v1', opened = 0, typed = '', wrong = false, table = null;   // opened: the hour of the code in use
  function codeTable() { return table || (table = atob(LICENSE.table)); }
  function readKey() {
    opened = 0;
    try {
      var k = JSON.parse(localStorage.getItem(KEYBOX)), now = PackCodes.hour(Date.now());
      if (k && k.hour <= now + 1 && (now - k.hour < KEEP || (PackCodes.jam && PackCodes.jam.is(k.code))) && PackCodes.match(k.code, codeTable(), LICENSE.first, k.hour)) opened = k.hour;
      else if (k) localStorage.removeItem(KEYBOX);
    } catch (e) {}
  }
  /* The key file's button opens this page with the code behind a # (the owner, December 24, 2026: an easy way back from itch.io). The part after # never
     leaves the browser. Unlock, turn the license on, and take the code out of the address. Returns the words to show, or ''. */
  function linkKey() {
    var m = /^#key=([A-Za-z0-9-]+)$/.exec(location.hash); if (!m) return '';
    history.replaceState(null, '', location.pathname + location.search);
    var h = PackCodes.find(m[1], codeTable(), LICENSE.first, Date.now());
    if (!h) return opened ? '' : (PackCodes.why && PackCodes.why(m[1])) || 'That code is too old. Open your key file again.';
    opened = h; keepKey(m[1]);
    if (!state.lic) { state.lic = true; state.buy = {}; sellable().forEach(function (k) { state.buy[k] = 1; }); save(); }
    return 'Unlocked until ' + until();
  }
  function jamCode() { try { return /^JAM/.test(JSON.parse(localStorage.getItem(KEYBOX)).code); } catch (e) { return false; } }   // the jam kit's free code (src/jam-kit)
  /* Game files made with a jam code carry the jam kit's license: the worker's zip with its README.md changed for the jam's, and the credit image added. */
  function jamZip(zip) {
    return Promise.all([PackCodes.jam.readme(''), PackCodes.jam.credit()]).then(function (got) {
      var b = new Uint8Array(zip), v = new DataView(b.buffer, b.byteOffset, b.length), e = b.length - 22; while (e >= 0 && v.getUint32(e, true) !== 0x06054b50) e--;
      if (e < 0) throw Error('not a zip');
      var n = v.getUint16(e + 10, true), at = v.getUint32(e + 16, true), end = at, parts = [b.subarray(0, at)], dir = [], count = 0, size = 0, text = new TextDecoder(), put = new TextEncoder(), i, c, k;
      for (i = 0; i < n; i++) {
        var long = 46 + v.getUint16(end + 28, true) + v.getUint16(end + 30, true) + v.getUint16(end + 32, true), name = text.decode(b.subarray(end + 46, end + 46 + v.getUint16(end + 28, true)));
        if (name !== 'README.md') { dir.push(b.subarray(end, end + long)); count++; size += long; } end += long;
      }
      var table = []; for (i = 0; i < 256; i++) { for (c = i, k = 0; k < 8; k++) c = c & 1 ? c >>> 1 ^ 0xEDB88320 : c >>> 1; table[i] = c; }
      [['README.md', put.encode(got[0])], [PackCodes.jam.image, got[1]]].forEach(function (f) {
        var name = put.encode(f[0]), crc = -1, head = new Uint8Array(30 + name.length), line = new Uint8Array(46 + name.length), h = new DataView(head.buffer), l = new DataView(line.buffer);
        for (i = 0; i < f[1].length; i++) crc = table[(crc ^ f[1][i]) & 255] ^ crc >>> 8; crc = ~crc >>> 0;
        h.setUint32(0, 0x04034b50, true); l.setUint32(0, 0x02014b50, true); l.setUint16(4, 20, true);
        [[h, 4], [l, 6]].forEach(function (x) { var d = x[0], o = x[1]; d.setUint16(o, 20, true); d.setUint16(o + 2, 2048, true); d.setUint16(o + 8, 33, true); d.setUint32(o + 10, crc, true); d.setUint32(o + 14, f[1].length, true); d.setUint32(o + 18, f[1].length, true); d.setUint16(o + 22, name.length, true); });
        l.setUint32(42, at, true); head.set(name, 30); line.set(name, 46); parts.push(head, f[1]); at += head.length + f[1].length; dir.push(line); count++; size += line.length;
      });
      var tail = new Uint8Array(22), t = new DataView(tail.buffer); t.setUint32(0, 0x06054b50, true); t.setUint16(8, count, true); t.setUint16(10, count, true); t.setUint32(12, size, true); t.setUint32(16, at, true);
      return new Blob(parts.concat(dir, [tail])).arrayBuffer();
    });
  }
  function keepKey(code) { try { localStorage.setItem(KEYBOX, JSON.stringify({ code: PackCodes.clean(code), hour: opened })); } catch (e) {} }
  function until() { return new Date(jamCode() ? (PackCodes.jam.ended - 1) * 3600000 : (opened + KEEP) * 3600000).toLocaleDateString('en-US', { month: 'long', day: 'numeric' }); }
  function fileName() { return (state.name.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'my-pack') + (state.edition === 'bedrock' ? '.mcpack' : '.zip'); }

  /* ===== the real files, made in the maker's worker ===== */
  function real(edition) { return keys().filter(function (k) { var m = find(k).maker; return m.editor && (!edition || m.editions.indexOf(edition) >= 0); }); }
  var making = false;
  /* Each editor's worker makes its own things. When a pack holds the things of several, all but one hand over their part, and the last puts
     the pack together (src/minecraft/pack-files.js). The tools go last, so theirs does.
     job: 'pack' or 'models'. button shows how far it is. then(): the file is saved */
  function make(job, list, name, button, then) {
    if (making || !list.length) return; making = true;
    var words = button.innerHTML, tell = function (i) { button.textContent = list.length > 1 ? 'Making ' + Math.min(i + 1, list.length) + ' of ' + list.length : 'Making it'; }, g = gameFor('java'), more = [], before = 0, w;
    var teams = []; list.forEach(function (k) { var e = find(k).maker.editor, t = teams.filter(function (x) { return x.editor === e; })[0]; if (!t) teams.push(t = { editor: e, list: [] }); t.list.push(k); });
    var place = function (t) { return /tools/.test(t.editor) ? job === 'models' ? 0 : 2 : 1; };   // of the game files the tools' go first: their worker joins nobody's, the others' join what came before
    teams.sort(function (a, b) { return place(a) - place(b); });
    var end = function (ok) { making = false; if (w) w.terminate(); button.innerHTML = words; button.removeAttribute('aria-busy'); if (ok) then(); else say('That didn\'t work. Try again.', null, button); };
    var next = function () {
      var team = teams.shift();
      try { w = new Worker(team.editor + 'worker.js'); } catch (e) { return end(false); }
      w.onerror = function () { end(false); };
      w.onmessage = function (e) {
        var d = e.data; if (d.step) return tell(before + d.step);
        if (d.part) { more.push(d.part); before += team.list.length; w.terminate(); return next(); }
        if (d.zip && teams.length) { more.push({ zip: d.zip }); before += team.list.length; w.terminate(); return next(); }
        if (!d.zip) { if (window.console) console.error(d.err); return end(false); }
        (job === 'models' && jamCode() ? jamZip(d.zip) : Promise.resolve(d.zip)).then(function (zip) {
          var url = URL.createObjectURL(new Blob([zip], { type: 'application/zip' })), a = document.createElement('a');
          a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(url); }, 60000); end(true);
        }).catch(function (err) { if (window.console) console.error(err); end(false); });
      };
      w.postMessage({ n: 1, job: teams.length && job === 'pack' ? 'part' : job, list: team.list.map(function (k) { return { key: k.split('/')[1], item: state.items[k] }; }), name: state.name.trim(), format: g.format, version: g.v, more: more });
    };
    button.setAttribute('aria-busy', 'true'); tell(0); next();
  }
  var MADE = 'grug.packshack.made';   // for this tab: the pack page was reached by making a file ('file'), or by trying the stand-ins ('standin')
  function getPack(button, then) { make('pack', real(state.edition), fileName(), button, function () { tab(MADE, 'file'); then(); }); }

  /* the Minecraft version the pack is for: { v, format, what: the things that need a later one } */
  function gameFor(edition) {
    var g = { v: GAME[edition].v, format: GAME[edition].format, what: [] };
    NEEDS.forEach(function (n) { if (n.when(state.items)) g = { v: n[edition].v, format: n[edition].format, what: g.what.concat(n.what) }; });   // they all need the same one today: with more, keep the latest version
    return g;
  }
  function names(list) { return list.map(function (k) { return find(k).maker.name; }).filter(function (n, i, l) { return l.indexOf(n) === i; }).join(', '); }
  /* the owner's call, December 24, 2026: say it at the download until somebody has opened a pack in the game. Then take it out here. */
  function untried() { return PACK_READY && anyUsable ? '<p class="ps-version is-up ps-untried">' + ic('eye') + '<span><b>These packs haven\'t been opened in Minecraft yet</b>Results may vary.</span></p>' : ''; }
  function versionLine() {
    if (!state.edition) return '';
    var not = real().filter(function (k) { return real(state.edition).indexOf(k) < 0; });
    if (not.length) return '<p class="ps-version is-up" role="status">' + ic('desktop') + '<span><b>Only for Java right now</b>' + names(not) + ' can\'t be made for ' + (state.edition === 'bedrock' ? 'Bedrock' : 'Java') + ' yet.</span></p>';
    var g = gameFor(state.edition), name = state.edition === 'bedrock' ? 'Bedrock ' : 'Java ';
    if (!g.v) return '';
    return '<p class="ps-version' + (g.what.length ? ' is-up' : '') + '">' + ic(g.what.length ? 'shield' : 'checkmark') + '<span><b>For ' + name + g.v + '</b>' + (g.what.length ? g.what.map(function (w, i) { return i ? w.charAt(0).toLowerCase() + w.slice(1) : w; }).join(' and ') + (g.what.length > 1 ? ' don\'t' : ' doesn\'t') + ' work in older versions.' : '') + '</span></p>';
  }

  /* no price on the switch (the owner's call, December 24, 2026): turning it on opens the price card, and the list under it */
  function licenseSwitch() {
    var can = sellable().length;
    if (!canSell || (!can && keys().length)) return '';   // nothing here has game files, like a pack of pets: don't bring it up
    return '<label class="ps-add' + (can ? '' : ' is-off') + '" data-g-accent="blue"><span><b>Add commercial license for game development</b>' +
      '<small>' + (can ? (can < keys().length ? 'Only for ' + names(sellable()).toLowerCase() + '. ' : '') + 'Models for Unity, Unreal, Godot' : 'For ' + fileMakers()) + '</small></span>' +
      '<input class="g-switch" type="checkbox" id="lic"' + (state.lic && can ? ' checked' : '') + (can ? '' : ' disabled') + '></label>';
  }
  function priceCard() {
    if (!canSell || !state.lic || !sellable().length) return '';
    var n = bought().length;
    return '<section class="g-card ps-price" data-g-accent="blue" aria-label="Commercial license"><div class="ps-total"><span>Commercial license<small>Pay once. Future game files included.</small></span><b class="g-num">' + (opened ? 'Yours' : '$' + GAME_FILES.price) + '</b></div>' +
      '<div class="ps-covers"><b>Not only this pack. Everything you make in the future too.</b><ul><li>' + ic('checkmark') + 'Every game file in this pack</li><li>' + ic('checkmark') + 'Every one you\'ve made before</li><li>' + ic('checkmark') + 'Every one you make in the future, with nothing more to pay</li><li>' + ic('checkmark') + 'Every model you get from the Grug asset studio</li></ul></div>' +
      (opened ? '<button class="g-btn g-btn--primary g-btn--lg" type="button" data-files' + (n ? '' : ' disabled') + '>' + ic('cube') + 'Download ' + n + (n === 1 ? ' game file' : ' game files') + '</button>' +
        '<p class="ps-open">' + ic('unlock') + '<span><b>Unlocked here until ' + until() + '</b>' + (jamCode() ? 'With the jam kit. Your jam game can keep what you download.' : 'Your license never runs out. Paste a fresh code after that.') + '</span></p>'
      : '<a class="g-btn g-btn--primary g-btn--lg" href="' + GAME_FILES.url + '" target="_blank" rel="noopener">' + ic('key') + 'Get it on itch.io</a>' +
        '<form class="ps-key" novalidate><label class="g-field-label" for="key">Have it already? Paste your code</label><div class="ps-key-row"><input class="g-input" id="key" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="GRUG-XXXX-XXXX-XXXX" value="' + esc(typed) + '"' + (wrong ? ' aria-invalid="true" aria-describedby="key-no"' : '') + '>' +
        '<button class="g-btn g-btn--ink" type="submit">' + ic('unlock') + 'Unlock</button></div>' + (wrong ? '<p class="ps-key-no" id="key-no" role="alert">' + ((PackCodes.why && PackCodes.why(typed)) || 'That code doesn\'t work. Copy a fresh one from your key file.') + '</p>' : '') + '</form>') +
      '<p class="ps-license">' + ic('cube') + '<span><b>.glb models that stand still</b>Moving effects are only in the Minecraft pack.</span></p>' +
      (opened && jamCode() ? '<p class="ps-license">' + ic('person') + '<span><b>Your jam kit\'s license</b>' + PackCodes.jam.terms + '</span></p>' :
      '<p class="ps-license">' + ic('checkmark') + '<span><b>You made them, so you can sell them</b>In your games, or as models on their own.</span></p>' +
      '<p class="ps-license">' + ic('person') + '<span><b>Credit required</b>Name Grug Digital in your game\'s credits.</span></p>') +
      '<p class="g-small ps-fine">Optional. Your Minecraft pack is free either way.' + (opened ? '' : ' Under 18? Ask a grown-up first.') + '</p></section>';
  }
  function gameFiles() {
    if (!canSell || !state.lic || !sellable().length) return '';
    var list = sellable(), all = bought().length === list.length;
    return '<section class="s-sec g-card ps-files" data-g-accent="blue"><div class="s-head"><h2 class="g-h3">Your game files</h2><button class="g-btn g-btn--sm" type="button" data-all="' + (all ? '' : 1) + '">' + (all ? 'Untick all' : 'Tick all') + '</button></div>' +
      '<ul class="ps-rows">' + list.map(function (k) {
        var f = find(k);
        return '<li><label class="ps-row">' + thumb(k) +
          '<span class="ps-row-name"><b>' + esc(f.piece[3]) + '</b><small>Unity, Unreal, Godot</small></span>' +
          '<input class="ps-check" type="checkbox" data-buy="' + k + '"' + (state.buy[k] ? ' checked' : '') + ' aria-label="' + esc(f.piece[3]) + ' game file"></label></li>';
      }).join('') + '</ul></section>';
  }
  function drawLicense() { put($('#add'), licenseSwitch()); put($('#price'), priceCard()); put($('#offer'), gameFiles()); }
  function finish() {
    var ok = keys().length && state.edition, none = ok && real().length === keys().length && !real(state.edition).length;   // nothing in it can be made for this Minecraft
    var game = function (id, icon, name, by) {
      return '<button type="button" class="ps-game" data-edition="' + id + '" aria-pressed="' + (state.edition === id) + '">' + ic(icon) + '<span><b>' + name + '</b><small>' + by + '</small></span></button>';
    };
    put($('#finish'), '<div class="ps-finish"><section class="g-card" aria-label="My pack"><label class="g-field-label" for="pname">Pack name</label><input class="g-input" id="pname" maxlength="32" autocomplete="off" placeholder="My pack" value="' + esc(state.name) + '">' +
      rows() + (keys().length ? '<a class="g-btn g-btn--sm" href="' + HOME + '">' + ic('plus') + 'Add more</a>' : '') + '</section>' +
      '<div class="ps-pay"><section class="g-card ps-get" aria-labelledby="h-game"><h2 class="g-field-label" id="h-game">Which Minecraft do you play?</h2><div class="ps-games">' +
      game('java', 'desktop', 'Java', 'PC, Mac and Linux') + game('bedrock', 'mobile_phone', 'Bedrock', 'phone, tablet, console, Windows') + '</div>' +
      versionLine() +
      (none ? '' : '<div class="ps-total"><span>Minecraft pack</span><b>Free</b></div>' +
      untried() +
      '<button class="g-btn g-btn--ink g-btn--lg" type="button" data-download' + (ok ? '' : ' disabled') + '>' + ic('arrow_down_to_bracket') + 'Download</button>' +
      '<p class="g-small ps-file">' + (ok ? esc(fileName()) : '&nbsp;') + '</p>') + '<p class="ps-license">' + ic('controller') + '<span><b>Personal license</b>For playing and videos. Not for selling, or for use in other games.</span></p><div id="add"></div></section><div id="price"></div></div></div>' +
      '<div id="offer"></div>');
    drawLicense();
  }
  function done() {
    var java = state.edition !== 'bedrock', file = tab(MADE) === 'file', left = keys().filter(function (k) { return real(state.edition).indexOf(k) < 0; });
    put($('#done'), '<div class="g-grid"><div class="g-item is-wide" data-g-accent="lime"><div class="g-cover ps-hero">' + pat('star') + '<span class="g-cover-icon ps-icons">' + ic('backpack') + '</span><h1 class="g-cover-word">Pack ready</h1></div>' +
      '<p class="g-title"><b>' + esc(fileName()) + '</b> <span class="g-by">for ' + (java ? 'Java' : 'Bedrock') + (gameFor(state.edition).v ? ' ' + gameFor(state.edition).v : '') + '</span></p>' + (!file ? '<p class="ps-notice">Stand-in. No file was made.</p>' : left.length ? '<p class="ps-notice">Not in the file: ' + esc(left.map(function (k) { return find(k).piece[3]; }).join(', ')) + '</p>' : '') + '</div></div>' +
      (file ? '<div class="ps-done-note">' + untried() + '</div>' : '') +
      '<div class="s-row s-gap">' + (file ? '<button class="g-btn" type="button" data-again>' + ic('arrow_down_to_bracket') + 'Download again</button>' : '') + '<a class="g-btn" href="' + FINISH + '">' + ic('pencil') + 'Change it</a><button class="g-btn" type="button" data-new>' + ic('plus') + 'New pack</button></div>' +
      '<details class="g-card ps-where"><summary>Where does the file go?</summary><p>' + (java ? 'In Minecraft: Options, Resource Packs, Open Pack Folder. Drop it in there.' : 'Open the file. Minecraft adds it by itself.') + '</p></details>');
  }

  /* ===== this page ===== */
  function draw() {
    count();
    category();
    if (PAGE === 'maker' && usable(M) && (!window.PackCatalog || PackCatalog.making(M.id, state.items))) bench();   // the catalog comes first: catalog.js
    else if (PAGE === 'finish' && anyUsable) finish();
    else if (PAGE === 'done') { if (anyUsable && keys().length && state.edition && tab(MADE)) done(); else location.replace(FINISH); }
  }

  /* ===== My pack, over any page ===== */
  var drawer = null, shade = null, from = null;
  function drawPack() {
    put(drawer, '<div class="ps-drawer-top"><h2 class="g-h3" id="pack-h">My pack</h2><button class="gm-close" type="button" data-close-pack aria-label="Close"><span></span><span></span></button></div>' +
      '<div class="ps-drawer-body">' + rows() + '</div>' + (keys().length ? '<div class="ps-drawer-end"><a class="g-btn g-btn--ink g-btn--lg" href="' + FINISH + '">Finish my pack' + ic('arrow_right') + '</a></div>' : ''));
  }
  function openPack(b) {
    if (!drawer) {
      shade = document.createElement('div'); shade.className = 'ps-shade'; shade.addEventListener('click', closePack);
      drawer = document.createElement('aside'); drawer.className = 'ps-drawer'; drawer.id = 'pack';
      drawer.setAttribute('role', 'dialog'); drawer.setAttribute('aria-modal', 'true'); drawer.setAttribute('aria-labelledby', 'pack-h');
      document.body.appendChild(shade); document.body.appendChild(drawer);
    }
    from = b; drawPack(); drawer.hidden = shade.hidden = false; document.documentElement.classList.add('gm-lock'); $('[data-close-pack]', drawer).focus();
  }
  function closePack() {
    if (!drawer || drawer.hidden) return;
    if (gone) { gone = null; if (PAGE === 'finish') finish(); }
    drawer.hidden = shade.hidden = true; document.documentElement.classList.remove('gm-lock');
    (from && from.isConnected ? from : $('.ps-mine')).focus();
  }

  /* ===== what happened, said where it was pressed (GRUG.said in the brand kit), never in a message over the page (the owner's call, December 24, 2026).
     The button says Added or Saved itself, a problem stands beside the button it is about, and Undo sits where the thing was ===== */
  function say(words, undo, at) { if (!words) return; /* a maker that says it on its own bar */ if (GRUG.said) GRUG.said(words, { undo: undo || null, at: at || null }); else GRUG.toast(words); }
  function hush(words) { if (GRUG.said) GRUG.said(words, { hush: true }); }   // for screen readers: the page itself shows it
  var gone = null;   // what was just taken out of the list: { key, i: its place, name, was: the pack before }. Its row says so and has Undo, until the pack changes again or closes
  function goneRow() { return '<li class="ps-row ps-gone"><span class="ps-row-name"><b>' + esc(gone.name) + '</b><small>Removed</small></span><button class="g-btn g-btn--sm" type="button" data-undo>Undo</button></li>'; }
  function undo() { var g = gone; if (!g) return; gone = null; state.items = g.was; refresh(); focus('[data-remove="' + g.key + '"]', drawer && !drawer.hidden ? drawer : document); hush('Put back'); }

  function refresh() { save(); if (drawer && !drawer.hidden) drawPack(); draw(); }
  function focus(s, r) { var el = $(s, r); if (el) el.focus({ preventScroll: true }); }
  function remove(key, listed) {   // listed: from the pack's own list, where its row stays for a moment with Undo
    var was = Object.assign({}, state.items), f = find(key), m = f.maker; gone = listed ? { key: key, i: keys().indexOf(key), name: f.piece[3], was: was } : null; delete state.items[key];
    if (m.first && key === m.id + '/' + m.first) {   // the main animal went: the next one takes its place, so one animal is a pack for 1.20.1 again
      var next = keys().filter(function (k) { return k.indexOf(key + '_') === 0; })[0]; if (next) { state.items[key] = state.items[next]; delete state.items[next]; }
    }
    refresh();
    if (gone) { focus('[data-undo]', drawer && !drawer.hidden ? drawer : document); return hush('Removed'); }
    say('Removed', function () { state.items = was; refresh(); });
  }

  /* ===== every tap ===== */
  document.addEventListener('click', function (e) {
    var t = e.target.closest('button,a'); if (!t) return;
    var d = t.dataset;
    if ('openPack' in d) return openPack(t);
    if ('closePack' in d) return closePack();
    if ('undo' in d) return undo();
    if (d.remove) return remove(d.remove, !!t.closest('.ps-rows'));
    if ('files' in d) {
      readKey(); if (!opened) return drawLicense();
      if (!files().length) return say('Stand-in. No files were made.');
      return make('models', files(), fileName().replace(/\.[a-z]+$/, '') + '-game-files.zip', t, function () { say('Saved', null, t); });
    }
    if ('all' in d) { state.buy = {}; if (d.all) sellable().forEach(function (k) { state.buy[k] = 1; }); save(); drawLicense(); return focus('[data-all]'); }
    if (d.set) {
      if (d.set === 'piece') { load(d.value); try { history.replaceState(null, '', '#' + d.value); } catch (x) {} }
      else draft[d.set] = d.set === 'd' ? +d.value : d.value;
      bench(); return focus('[data-set="' + d.set + '"][data-value="' + d.value + '"]');
    }
    if ('add' in d) {
      var had = !!state.items[draft.key]; gone = null; state.items[draft.key] = { d: draft.d, c: draft.c, v: draft.v, s: draft.s };
      save(); bench(); say(had ? 'Saved' : 'Added'); return focus('.ps-do .g-btn');
    }
    if (d.edition) { state.edition = d.edition; save(); finish(); return focus('[data-edition="' + d.edition + '"]'); }
    if ('download' in d) {
      if (!real(state.edition).length) { tab(MADE, 'standin'); location.href = DONE; return; }
      return getPack(t, function () { setTimeout(function () { location.href = DONE; }, 1200); });   // the browser takes the file first
    }
    if ('again' in d) return getPack(t, function () { say('Saved', null, t); });
    if ('new' in d) { state.name = ''; state.items = {}; state.buy = {}; state.lic = false; save(); location.href = HOME; }
  });
  document.addEventListener('submit', function (e) {
    if (!e.target.closest('.ps-key')) return;
    e.preventDefault(); typed = $('#key').value.trim();
    opened = PackCodes.find(typed, codeTable(), LICENSE.first, Date.now()); wrong = !opened; if (opened) { keepKey(typed); typed = ''; }
    drawLicense(); focus(opened ? '[data-files]' : '#key'); if (wrong) $('#key-no').scrollIntoView({ block: 'nearest' });
  });
  document.addEventListener('input', function (e) {
    if (e.target.id === 'key') { typed = e.target.value; return; }
    if (e.target.id === 'pname') { state.name = e.target.value; save(); var f = $('.ps-file'); if (f && keys().length && state.edition) f.textContent = fileName(); }
  });
  document.addEventListener('change', function (e) {
    var t = e.target;
    if (t.id === 'vol') { draft.v = +t.value; bench(); focus('#vol'); }
    if (t.id === 'voice') { draft.s = t.checked; bench(); focus('#voice'); }
    if (t.id === 'lic') {
      state.lic = t.checked; state.buy = {}; if (state.lic) sellable().forEach(function (k) { state.buy[k] = 1; });
      save(); drawLicense(); focus('#lic');
      if (state.lic) $('#price').scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }
    if (t.dataset.buy) { var b = t.dataset.buy; if (t.checked) state.buy[b] = 1; else delete state.buy[b]; save(); drawLicense(); focus('[data-buy="' + b + '"]'); }
  });
  document.addEventListener('keydown', function (e) {
    if (!drawer || drawer.hidden) return;
    if (e.key === 'Escape') return closePack();
    if (e.key === 'Tab') {   // keep the keyboard inside the drawer
      var f = $$('a[href],button', drawer), a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    }
  });
  window.addEventListener('hashchange', function () { if (M && M.editor) { if (window.PackCatalog && !window.PackShack) { closePack(); draw(); } return; }   // the pencil, over the catalog. An open maker listens for itself
    if (draft) { load(location.hash.slice(1)); if (drawer && !drawer.hidden) closePack(); bench(); } });   // Edit, for a piece of the maker you are on
  function again() { read(); if (PAGE === 'finish') readKey(); if (draft && !state.items[draft.key]) load(draft.key.split('/')[1]); if (drawer && !drawer.hidden) drawPack(); draw(); }
  window.addEventListener('pageshow', function (e) { if (e.persisted) again(); });   // Back, to a page the browser kept as it was
  window.addEventListener('storage', function (e) { if (e.key === KEY || e.key === KEYBOX) again(); });   // the pack changed in another tab

  read();
  var hello = ''; if (PAGE === 'finish') { readKey(); hello = linkKey(); }
  if (PAGE === 'maker' && usable(M)) load(location.hash.slice(1));
  draw();
  /* the key file's button: the card shows that it is open. A code that is too old is said by the switch that opens the card, or by the code box */
  function greet() { if (opened) hush(hello); else say(hello, null, $('.ps-key') || $('#add')); }
  if (hello) { greet(); if (opened && $('#price')) $('#price').scrollIntoView({ block: 'center' }); }
  if (PAGE === 'finish' && location.hash === '#price') $('#price').scrollIntoView({ block: 'center' });
  if (PAGE === 'finish') window.addEventListener('hashchange', function () { hello = linkKey(); if (hello) { draw(); greet(); } });
  if (PAGE === 'category') adPrice();
})();
