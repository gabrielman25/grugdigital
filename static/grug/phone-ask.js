/* Quick finder, on the phone's Menu and makers (docs/MOBILE.md). phone-app.js loads this when it is first wanted and keeps it in the window that stays.
   People say what they want to make and get the maker or the 3D model for it. Everything happens in this browser: no service, no account, and nothing that is
   typed is kept or sent. It looks in three places: the store's list (/static/grug/store.mjs), Megan's own ear for clothes and skins
   (/asset-studio/megan-catalog.mjs) and her 3D models (/static/grug/store/models.json, written by src/phone/models.py).
   She also knows her way around (PLACES: "take me to the packs", "where is the menu"), and says what goes with something: after an answer, and when somebody opens
   her after making something in a tool (made(): phone-app.js notes the last download of this visit). What goes with what comes from next() in the store's list, so
   a new tool joins by itself. One pack from the shop at most, and once a chat (static/grug/offers.json, never with a price: those move) */
window.GrugPhoneAsk = function (o) {
  var host = o.host, r = host.attachShadow({ mode: 'open' }), S = null, M = null, tools = [], models = [], byId = {}, last = '', n = 0, packs = null, sold = false, PAGE = {};
  var FACE = '/asset-studio/pics/megan/', COLORS = { black: 'ink', white: 'white', gray: 'stone', grey: 'stone', red: 'red', orange: 'orange', yellow: 'lemon', gold: 'lemon', brown: 'brown', green: 'forest', teal: 'teal', blue: 'sky', purple: 'lilac', pink: 'pink', cream: 'cream' };
  var IDEAS = [['A treasure chest', 'find'], ['Clothes for Roblox', 'wearables'], ['A Minecraft sword', 'swords'], ['A person for my game', 'people'], ['My skin on paper', 'papercraft'], ['A galaxy horse', 'horses']];
  var DICE = ['a haunted room', 'a treasure chest', 'a purple dragon pet', 'a medieval sword', 'an orange hoodie', 'a gold chain', 'an aquarium', 'a spooky painting', 'a racing car', 'a pink sky', 'a potion bottle', 'a snowy mountain', 'glasses for my avatar',
    'a knight skin', 'a health bar', 'a paper figure of my skin', 'an arcade machine', 'a goblin', 'horse armor', 'a map for my game', 'a bunk bed for Minecraft', 'a cherry tree', 'a pizza', 'a retro computer'];
  r.innerHTML = "<style>:host{all:initial;display:flex!important;flex-direction:column;background:#EFEFEF;color:#1F1A17;font:600 1rem/1.3 " + o.font + ";letter-spacing:-.015em;-webkit-user-select:none;user-select:none}:host([hidden]){display:none!important}" +
    '*{box-sizing:border-box;margin:0}a,button{all:unset;box-sizing:border-box;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation}[hidden]{display:none!important}:focus-visible{outline:3px solid #1F1A17;outline-offset:2px}' +
    '.top{flex:none;display:flex;align-items:center;justify-content:space-between;height:3.5rem;padding:0 .75rem 0 1.25rem;font-weight:900;font-size:1.3rem;letter-spacing:-.045em}.new{display:flex;align-items:center;height:2.4rem;padding:0 1rem;border-radius:2rem;background:#fff;font-weight:750;font-size:.9rem;letter-spacing:-.02em}' +
    '.log{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:none;padding:.25rem 1rem 1rem;display:flex;flex-direction:column;gap:.7rem}.log::-webkit-scrollbar,.row::-webkit-scrollbar{display:none}.log>:first-child{margin-top:auto}' +
    '.hi{display:grid;justify-items:center;gap:1.1rem;text-align:center;margin-bottom:auto}.hi>img{width:min(8.5rem,17vh);height:min(8.5rem,17vh);border-radius:50%;background:#D8C6A2;object-fit:cover;object-position:50% 0}.hi h2{font:900 1.9rem/1 ' + o.font + ';letter-spacing:-.055em}' +
    '.ideas{width:100%;display:grid;grid-template-columns:1fr 1fr;gap:.65rem;text-align:left}.ideas button{display:flex;align-items:center;gap:.6rem;padding:.45rem;border-radius:1.2rem;background:#fff;font-weight:750;font-size:.93rem;line-height:1.12;letter-spacing:-.03em;transition:transform .15s}.ideas img{flex:none;width:3.4rem;height:3.4rem;border-radius:.9rem;object-fit:cover;background:#E9E9E5}' +
    'button:active,.card:active,.mo:active{transform:scale(.97)}' +
    '.me{align-self:flex-end;max-width:82%;padding:.75rem 1.05rem;border-radius:1.4rem 1.4rem .4rem;background:#1F1A17;color:#fff;font-weight:650;overflow-wrap:anywhere;-webkit-user-select:text;user-select:text}' +
    '.it{display:grid;grid-template-columns:2.2rem minmax(0,1fr);gap:.55rem;align-items:start}.it>img{width:2.2rem;height:2.2rem;border-radius:50%;background:#D8C6A2;object-fit:cover}.it>div{display:grid;gap:.6rem;justify-items:start;min-width:0}.say{padding:.7rem 1rem;border-radius:.4rem 1.4rem 1.4rem;background:#fff;font-weight:650}' +
    '.dots{display:flex;gap:.3rem;padding:.95rem 1rem}.dots i{width:.5rem;height:.5rem;border-radius:50%;background:#5F5B55;animation:d 1s ease-in-out infinite}.dots i:nth-child(2){animation-delay:.14s}.dots i:nth-child(3){animation-delay:.28s}@keyframes d{0%,60%,100%{transform:none;opacity:.45}30%{transform:translateY(-.28rem);opacity:1}}' +
    '.card{display:block;width:100%;overflow:hidden;border-radius:1.5rem;background:#fff;transition:transform .15s}.card>img{display:block;width:100%;height:min(9.5rem,21vh);object-fit:cover;background:#E9E9E5}.card>span{display:flex;align-items:center;gap:.75rem;padding:.75rem .8rem .8rem 1.05rem}.card b{display:block;font-weight:900;font-size:1.2rem;line-height:1.05;letter-spacing:-.045em}.card small{display:block;margin-top:.2rem;color:#5F5B55;font-size:.88rem;line-height:1.2}.card span span{flex:1;min-width:0}' +
    '.card i,.li i{flex:none;font-style:normal;padding:.7rem 1.1rem;border-radius:2rem;background:#9BE338;font-weight:850;font-size:.92rem;line-height:1;letter-spacing:-.02em}' +
    '.li{display:flex;align-items:center;gap:.7rem;width:100%;padding:.45rem .6rem .45rem .45rem;border-radius:1.2rem;background:#fff}.li img{flex:none;width:3rem;height:3rem;border-radius:.8rem;object-fit:cover;background:#E9E9E5}.li b{flex:1;min-width:0;font-weight:800;line-height:1.1;letter-spacing:-.03em}.li i{background:#E9E9E5}' +
    '.row{display:flex;gap:.55rem;width:calc(100% + 3.75rem);margin-left:-2.75rem;padding:0 1rem 0 2.75rem;overflow-x:auto;scroll-snap-type:x proximity;scroll-padding:0 2.75rem;scrollbar-width:none;overscroll-behavior-x:contain}.mo{flex:0 0 8.2rem;scroll-snap-align:start;display:block;overflow:hidden;border-radius:1.2rem;background:#fff;font-weight:750;font-size:.88rem;line-height:1.1;letter-spacing:-.03em;transition:transform .15s}.mo i{display:block;width:8.2rem;height:6.56rem;background-size:65.6rem 39.36rem;background-color:#E9E9E5}.mo span{display:block;padding:.6rem .7rem .7rem}' +
    '.mo .nm{display:grid;place-items:center;padding:.6rem;background:#9BE338;color:#1F1A17;font-style:normal;font-weight:900;font-size:1.1rem;line-height:1.02;text-align:center;letter-spacing:-.04em}.with{padding:.1rem 0 0 .2rem;color:#5F5B55;font-weight:750;font-size:.9rem;letter-spacing:-.02em}.mo img{display:block;width:8.2rem;height:6.56rem;object-fit:cover;background:#E9E9E5}.mo small{display:block;margin-top:.2rem;color:#5F5B55;font-weight:600;font-size:.8rem;line-height:1.15;letter-spacing:-.015em}' +
    '.live{flex:none;display:flex;gap:.45rem;padding:0 1rem .55rem;overflow-x:auto;scrollbar-width:none}.live a{flex:none;display:flex;align-items:center;gap:.45rem;padding:.3rem .9rem .3rem .3rem;border-radius:2rem;background:#fff;font-weight:750;font-size:.9rem;letter-spacing:-.025em}.live img{width:2.1rem;height:2.1rem;border-radius:50%;object-fit:cover}' +
    'form{flex:none;display:flex;align-items:flex-end;gap:.45rem;margin:0 .75rem .7rem;padding:.35rem;border-radius:1.9rem;background:#fff;box-shadow:0 6px 22px rgba(31,26,23,.09)}textarea{all:unset;flex:1;min-width:0;height:1.35rem;max-height:4.05rem;padding:.72rem .1rem;overflow-y:auto;scrollbar-width:none;font:650 1.05rem/1.35rem ' + o.font + ';letter-spacing:-.02em;white-space:pre-wrap;overflow-wrap:anywhere;-webkit-user-select:text;user-select:text}textarea::placeholder{color:#5F5B55;opacity:1}' +
    'textarea:focus-visible{outline:none}form:focus-within{box-shadow:0 0 0 .18rem #1F1A17}form button{flex:none;display:grid;place-items:center;width:2.8rem;height:2.8rem;border-radius:50%;background:#E9E9E5;transition:transform .15s,background-color .2s}form svg{width:1.15rem;height:1.15rem}form .go{background:#9BE338}form .go[disabled]{background:#E9E9E5;color:#5F5B55}' +
    '@media (max-height:460px){.ideas button:nth-child(n+5){display:none}}@media (max-height:300px){.hi>img{display:none}}@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}</style>' +
    '<div class="top">Quick finder<button type="button" class="new" hidden>New chat</button></div><div class="log" role="log" aria-live="polite"></div><div class="live" hidden></div>' +
    '<form><button type="button" class="dice" aria-label="Surprise me">' + o.icon('dice') + '</button><textarea rows="1" maxlength="300" enterkeyhint="send" autocomplete="off" placeholder="Find a tool or a page\u2026" aria-label="Find a tool or a page"></textarea><button type="submit" class="go" aria-label="Send" disabled>' + o.icon('arrow_up') + '</button></form>';
  host.setAttribute('role', 'dialog'); host.setAttribute('aria-label', 'Megan’s quick finder');
  var $ = function (q) { return r.querySelector(q); }, log = $('.log'), live = $('.live'), form = $('form'), ta = $('textarea'), send = $('.go'), fresh = $('.new');

  /* what there is to find */
  var ready = Promise.all([import('/static/grug/store.mjs'), import('/asset-studio/megan-catalog.mjs').catch(function () { return null; }), o.load('/static/grug/store/models.json').catch(function () { return []; }), new Promise(o.menu), import('/static/grug/store/apps.mjs')]).then(function (a) {
    S = a[0]; M = a[1]; tools = S.tools(a[3]); tools.forEach(function (t) { byId[t.id] = t; }); (a[4].default || []).forEach(function (p) { PAGE[p.id] = '/store/' + p.id + '/'; });
    models = a[2].map(function (m, i) { return { i: i, name: m[0], group: '', w: [[S.split(m[0]), 10], [S.split(m[1]), 4], [S.split(m[2]), 5]] }; });
  });
  function pic(t) { return '<img src="' + o.esc(t.pic) + '" alt="" decoding="async"' + (t.pos ? ' style="object-position:' + t.pos + '"' : '') + '>'; }
  function hello() {
    log.innerHTML = '<div class="hi"><img src="' + FACE + 'hello.webp" alt="Megan" width="136" height="136"><h2>What do you need?</h2><div class="ideas"></div></div>'; fresh.hidden = true; last = ''; lastMeaning = null;
    ready.then(function () { var d = $('.ideas'); if (d) d.innerHTML = IDEAS.filter(function (i) { return byId[i[1]]; }).map(function (i) { return '<button type="button" data-say="' + i[0] + '">' + pic(byId[i[1]]) + i[0] + '</button>'; }).join(''); });
  }

  /* an answer: a line, and where to go */
  var card = function (href, img, name, line, word) { return '<a class="card" href="' + o.esc(href) + '"' + (/^http/.test(href) ? ' target="_blank" rel="noopener"' : '') + '>' + img + '<span><span><b>' + o.esc(name) + '</b><small>' + o.esc(line) + '</small></span><i>' + (word || 'Open') + '</i></span></a>'; };
  var to = function (t) { return PAGE[t.id] || t.href; }, word = function (t) { return PAGE[t.id] ? 'Get' : 'Open'; };   // a tool with a page in the store opens that
  var tool = function (t) { return card(to(t), pic(t), t.name, t.line, word(t)); }, line = function (t) { return '<a class="li" href="' + o.esc(to(t)) + '">' + pic(t) + '<b>' + o.esc(t.name) + '</b><i>' + word(t) + '</i></a>'; };
  var small = function (href, img, name, line) { return '<a class="mo" href="' + o.esc(href) + '"' + (/^http/.test(href) ? ' target="_blank" rel="noopener"' : '') + '>' + img + '<span>' + o.esc(name) + '<small>' + o.esc(line) + '</small></span></a>'; };

  /* the parts of the app: what people call it (all of it, not a word in a sentence), where it is, its name, a few words, its picture */
  var P = '/static/grug/menu-previews/', PLACES = [
    [/home|start|main|first|beginning/, '/', 'Home', 'New and popular tools', P + 'tools.webp'],
    [/swip(e|ing)( through)?( clothes| wearables)?/, '/roblox-classic-clothing/', 'Swipe', 'Clothes for Roblox, one by one', '/static/grug/app/swipe.webp'],
    [/(asset |model |3d )*packs?|(things|stuff) to buy|buy (something|packs?|assets?)/, '/packs/', 'Packs', 'Ready-made characters, pets and props', P + 'packs.webp'],
    [/(app |grug |tool )?store|(all )?(the |your )?(tools|apps|makers)|everything|toolbox/, '/store/', 'Store', 'Every tool, with a search', P + 'tools.webp'],
    [/menu|settings?|options|vibrations?|haptics?|buzz(ing)?/, '#menu', 'Menu', 'Everything in one list, and the vibration', '/static/grug/app/grug-192.png'],
    [/(grug )?gold|member(ship)?|subscription|pearls?/, '/gold/', 'Grug Gold', 'The membership', P + 'gold.webp'],
    [/(my )?(wallet|account|profile|licen[sc]e key)/, '/wallet/', 'Wallet', 'Your name, Pearls and Gold', P + 'wallet.webp'],
    [/help|support|contact( you| us)?|refunds?|(report )?a? ?(bug|problem)|customer service|questions?/, '/support.html', 'Help', 'Questions, contact and refunds', P + 'questions.webp'],
    [/pack shack|(minecraft )?(resource|texture) packs?/, '/pack-shack/', 'Pack Shack', 'Your own Minecraft resource pack', '/static/pack-shack/pics/tools.webp'],
    [/(all pages|site ?map|(site )?directory)/, '/directory/', 'All pages', 'Every page on the site', P + 'game-room.webp'],
    [/(grug )?research|trends?/, '/research/', 'Grug Research', 'What people search for', P + 'research-trends.webp'],
    [/discord( server)?|community/, 'https://discord.gg/3ENePvNGJy', 'Discord', 'Talk with other makers', P + 'discord.webp']
  ];
  var GROUP = { roblox: /roblox|rbx/, minecraft: /minecraft|mc/, games: /games?/, experimental: /experimental|experiments?|beta|new/, people: /characters?|people/, worlds: /worlds?( and scenes?)?|scenes?/, models: /3d|3d models?|models?/, crafts: /print( and measure)?|crafts?|printables?/, legacy: /legacy|old/ };
  function whole(x, w) { return new RegExp('^(?:' + x.source + ')$').test(w); }
  function place(w) {
    var bare = w.replace(/^(the|my|your|a) /, ''), short = bare.replace(/ (page|tab|section|screen|category|area|part|row)$/, ''), h = PLACES.find(function (x) { return whole(x[0], bare) || whole(x[0], short); });
    if (h) return card(h[1], '<img src="' + h[4] + '" alt="" decoding="async">', h[2], h[3], 'Go');
    var g = Object.keys(GROUP).find(function (k) { return whole(GROUP[k], short.replace(/ (tools?|makers?|apps?|stuff|things)$/, '')); }), t = g && tools.filter(function (x) { return g === 'experimental' ? x.experimental : !x.experimental && (x.group === g || x.group2 === g); });
    return t && t.length ? card('/store/#all=' + g, pic(t[0]), S.GROUPS[g][0], t.length + (t.length > 1 ? ' tools' : ' tool') + ' in the store', 'Go') : '';
  }

  /* what goes with it */
  function goes(src, shown, most, sell) {
    var l = S.next(src, tools.filter(function (t) { return shown.indexOf('href="' + o.esc(to(t)) + '"') < 0; }), most), p = sell && !sold && packs && pack(src);
    if (p) { l = l.slice(0, most - 1); sold = true; }
    return l.map(function (t) { return small(to(t), pic(t), t.name, t.line); }).join('') + (p ? small('https://polysw.itch.io/' + p.slug, '<img src="' + o.esc(p.pic) + '" alt="" decoding="async">', p.name, 'Pack on itch.io') : '');
  }
  var PLAIN = /^(and|with|for|the|your|skin|\d+|minecraft|roblox|3d|model|maker|make|made|studio|tool|custom|free|ready|use|pack|kit|piece|style|character|avatar|game|new|own|more|color|prop|asset|low|poly|ps1|psx|texture)$/;   // says nothing about what a pack holds
  function pack(src) {   // the one that shares most words with it. None is better than one that doesn't fit
    var who = /^(wearables|hair|accessories|chains|lanyards)$/.test(src.id) ? 'wear' : { roblox: 'roblox', minecraft: 'minecraft', crafts: 'print' }[src.group] || 'engine', best = null, top = .5;
    packs.forEach(function (p) { if (p['for'].indexOf(who) < 0 || !p.pic || /^(license|apps)$/.test(p.cat)) return; var w = S.split(p.name + ' ' + p.what), c = (src.words || []).filter(function (x, k, l) { return l.indexOf(x) === k && !PLAIN.test(x) && w.indexOf(x) >= 0; }).length - p['for'].indexOf(who) * .1; if (c > top) { top = c; best = p; } });
    return best;
  }
  function about(t, q) { return { id: t.id, group: t.group, words: S.split((q || '') + ' ' + t.name + ' ' + t.tags.join(' ')) }; }
  // the tool behind an address: the longest one it begins with
  function owner(path) { return tools.filter(function (t) { var h = t.href.split(/[?#]/)[0]; return h !== '/' && path.indexOf(h) === 0; }).sort(function (a, b) { return b.href.split(/[?#]/)[0].length - a.href.split(/[?#]/)[0].length; })[0]; }
  function made(path) {
    var shop = fetch('/static/grug/offers.json').then(function (x) { return x.json(); }).then(function (d) { packs = d.items; }, function () {});
    Promise.all([ready, shop]).then(function () {
      var t = owner(path), mc = /^\/(pack-shack|mcskins|minecraft|roblox-to-minecraft)/.test(path), src = t ? about(t) : mc ? { group: 'minecraft', words: [] } : null, h = src && goes(src, '', 3, true); if (!h) return;
      if ($('.hi')) log.textContent = ''; fresh.hidden = false;
      add('<div class="it"><img src="' + FACE + 'cheerful.webp" alt="Megan" width="35" height="35"><div><div class="say">A little company for your find! These might go nicely together.</div><div class="row">' + h + '</div></div></div>');
    }, function () {});
  }
  function model(m, color, hint) {
    // Profiles link directly to a stock recipe. Show its actual tile in
    // Studio's six-column sheet, not the family's generic finder thumbnail.
    if (hint && Number.isInteger(hint.tile) && hint.tile >= 0 && /^[a-z0-9]+$/.test(hint.asset)) {
      var tile = hint.tile, sheet = '/asset-studio/pics/' + hint.asset + '.webp';
      return '<a class="mo" href="' + o.esc(hint.href) + '"><i style="background-image:url(' + sheet + ');background-size:600% auto;background-position:' +
        -(tile % 6) * 8.2 + 'rem ' + -Math.floor(tile / 6) * 6.56 + 'rem"></i><span>' + o.esc(hint.name) + '</span></a>';
    }
    var s = Math.floor(m.i / 48), k = m.i % 48; return '<a class="mo" href="' + (hint ? o.esc(hint.href) : '/asset-studio/#search-' + encodeURIComponent((color ? color + '-' : '') + m.name.replace(/\s+/g, '-'))) + '"><i style="background-image:url(/static/grug/store/models-' + s + '.webp);background-position:' + -(k % 8) * 8.2 + 'rem ' + -Math.floor(k / 8) * 6.56 + 'rem"></i><span>' + o.esc(hint ? hint.name : m.name.charAt(0).toUpperCase() + m.name.slice(1)) + '</span></a>';
  }
  function catalog(q) {   // clothes, accessories and skins, by the same ear Megan has in the asset studio
    var c = M && M.recognize(q); if (!c) return '';
    var u = new URLSearchParams(), set = function (k, v) { if (v) u.set(k, v); };
    if (c.route === 'skins') { set('mode', c.mode); set('style', c.style); set('size', c.size); set('q', c.q); if (c.slim) u.set('slim', '1'); return card('/minecraft-skins/?' + u, pic(byId.skins), c.label, 'Swipe through them', 'Swipe'); }
    var worn = /^(shirt|pants|tops|bottoms)$/.test(c.kind);
    set('kind', c.kind); if (worn) set('line', c.line); else set('color', /^#/.test(c.color || '') ? '' : c.color); set('q', c.q || (worn && c.color && !/^#/.test(c.color) ? c.color : ''));
    var name = (c.color && !/^#/.test(c.color) ? c.color + ' ' : '') + c.label; return card('/roblox-classic-clothing/?' + u, pic(byId.wearables), name.charAt(0).toUpperCase() + name.slice(1), 'Swipe through them', 'Swipe');
  }
  // Share the Studio's same-origin sense and category index. This overlay
  // stays a finder: a tap opens a real page, recipe or native Studio search.
  // No query is stored. Loading errors preserve the original shop finder.
  var words, lastMeaning, speech;
  async function meaning(q) {
    try {
      var w = await (words || (words = import('/asset-studio/megan/intent.mjs')));
      speech = w;
      var prior = lastMeaning ? [{catalog:{meaning:lastMeaning}}] : [];
      var plan = w.classify(q,prior);
      if (!plan) return;
      // Keep native mode, color, pack and garment handling.
      if (M && M.recognize(q) && plan.kind === 'word' && !plan.define && !plan.omit.length && plan.key !== 'object:satchel') return;
      var c = await w.resolve(plan), reply = w.response(c), record = reply.catalog.meaning;
      var result = '', src, title = c.say;
      if (c.kind === 'wear') {
        if (c.wear !== 'satchel') return;
        title = 'A little home for your belongings! Look for the satchel shape in Roblox bags.';
        result = card('/roblox-classic-clothing/?kind=purses&q=satchel',pic(byId.wearables),'Satchel','Roblox bags','Open');
        src = about(byId.wearables,'bag satchel');
      } else if (c.kind === 'model') {
        if (!c.key && !c.selection && !c.omit.length) return;
        var hint = w.phoneRecipe(c);
        if (!hint) return;
        if (c.omit.length) return ['I can’t promise to leave that out here. Shall we pick the finish in Asset Studio?',line(byId.find),null,null,w.portraits.conflict];
        title = hint.note || w.voice.finder(c,hint.name);
        record.recipe = plan;
        result = hint.chat ? '<a class="li" href="' + o.esc(hint.href) + '"><b>Ask in Asset Studio</b><i>Open</i></a>' :
          '<div class="row">' + model(models[hint.index],hint.color, hint) + '</div>';
        if (!hint.chat) src = {group:'models',id:'find',words:S.split(hint.name)};
      } else {
        if (c.kind === 'missing' && !plan.define && place(q.toLowerCase())) return;
        if (c.suggest) {
          var stock = w.phoneRecipe({asset:c.suggest},true);
          if (stock) result += '<div class="row">' + model(models[stock.index],null,stock) + '</div>';
        }
        (c.links || []).forEach(function (href) {
          var p = w.pages.get(href); if (!p) return;
          result += card(href,pic(p),p.name,href === '/aquarium-studio/' ? 'Design a tank and print its background' : p.out,'Open');
          if (!src && p.store && byId[p.store]) src=about(byId[p.store],p.name);
        });
      }
      if (c.definition || c.offline) {
        var def = c.definition;
        var wordsLine = def ? o.esc(def.word) + ' (' + w.posName(def.pos) + ') · ' + o.esc(def.gloss) : 'The local dictionary didn’t load.';
        result = '<div class="say">' + wordsLine + ' <a style="text-decoration:underline" href="/asset-studio/megan/WordNet-LICENSE.txt">WordNet 3.0</a></div>' + result;
      }
      var labels = Array.from(new Set((c.tags || []).filter(function (k) { return k.indexOf('action:') !== 0; }).map(w.describeTag).filter(Boolean)));
      if (labels.length) result = '<div class="with">' + o.esc(labels.slice(0,6).join(' · ')) + '</div>' + result;
      if (c.kind === 'clarify' || c.kind === 'social') result = c.chips.map(function (s) { return '<button type="button" class="li" data-say="' + o.esc(s) + '"><b>' + o.esc(s) + '</b><i>Choose</i></button>'; }).join('');
      return [title,result,src,record,reply.mood];
    } catch (_) { words=null; return [speech ? speech.voice.offline : 'Oh dear, my word map didn’t open. Could you try again?', '', null, null, speech ? speech.portraits.retry : 'crying']; }
  }
  function answer(q) {
    var low = q.toLowerCase().replace(/[^\p{L}\p{N}\s']/gu, ' ').replace(/\s+/g, ' ').trim(), color = (low.match(/\b(black|white|gray|grey|red|orange|yellow|gold|brown|green|teal|blue|purple|pink|cream)\b/) || [])[1];
    if (/^(hi+|hey+|hello|yo|sup|good (morning|evening|afternoon))( megan)?$/.test(low)) return ['Hello, Earth maker! What shape are we hunting for?', ''];
    if (/^(thanks?|thank you|ty|thx|cool|nice|great|awesome|perfect)( megan| so much)?$/.test(low)) return ['You’re very welcome. I’m delighted it helped!', '', null, null, speech.portraits.thanks];
    if (/\b(are you (an? )?(ai|bot|robot|real|human)|who are you|what are you)\b/.test(low)) return ['I’m Megan, Grug’s little alien guide! My matching rules run in your browser. There’s no person or AI model typing here.', ''];
    if (/^(help|what can (you|i) (do|make)|what is this|ideas?)\b/.test(low)) return ['I know a few little corners of this studio. Let’s peek inside!', S.FEATURED.slice(0, 4).map(function (i) { return byId[i] ? line(byId[i]) : ''; }).join('')];
    // a place in the app, by its name or in a sentence that asks for the way
    var way = /^(?:(?:please|megan|ok|hey|can you|could you|i want to|i wanna|let'?s|how do i|how can i) )*(?:(?:go|get|take me|bring me|send me|get me)(?: back)? to|go|open(?: up)?|show(?: me)?|see|where(?: is|s|'s| are| can i (?:find|see|get)| do i (?:find|see|get)))(?: me)? (.+?)(?: please)?$/.exec(low), at = place((way ? way[1] : low).replace(/^(?:i )?(?:need|want|would like|give me)(?: some)? /, ''));
    if (at) return ['I’ve got my bearings! Here’s the way.', at];
    if (way) low = way[1].replace(/^(the|my|your) /, '');
    // "make it blue", "in red": the thing from before, in that colour
    var bare = low.replace(/\b(make|it|them|in|a|the|one|please|now|but|instead|and|what about|how about|colou?r)\b/g, ' ').trim(); if (last && color && bare === color) low = last.replace(new RegExp('\\b(' + Object.keys(COLORS).join('|') + ')\\b', 'g'), ' ').replace(/\s+/g, ' ').trim() + ' ' + color;
    last = low;
    var plain = color ? low.replace(new RegExp('\\b' + color + '\\b', 'g'), ' ') : low, want = S.wordsOf(plain).length ? plain : low;
    var c = catalog(low), t = S.find(want, tools), t2 = want === low ? t : S.find(low, tools), m = S.find(want.replace(/\b(3d|model|models|roblox|minecraft|game|unity|low poly|ps1|psx)\b/g, ' '), models).filter(function (x) { return x.hit; });
    if (t2.length && (!t.length || t2[0].s > t[0].s)) t = t2;
    if (/\b(roblox|minecraft|mc)\b/.test(low)) { var g = /\broblox\b/.test(low) ? 'roblox' : 'minecraft', own = t.filter(function (x) { return x.t.group === g || x.t.group2 === g; }); if (own.length) t = own; }
    var best = t[0] ? t[0].s : 0, top = m[0] ? m[0].s : 0, mine = !/\bminecraft\b/.test(low) && top >= 6 && top >= best * .8;
    m = m.filter(function (x) { return x.s > top * .55; }).slice(0, 10).map(function (x) { return x.t; });
    var rows = m.length && (top >= 6 || (best < 3.5 && top >= 1.5)) && !/\bminecraft\b/.test(low) ? '<div class="row">' + m.map(function (x) { return model(x, color); }).join('') + '</div>' : '';
    if (c) return ['I found the wardrobe! Pick a favorite and take a closer look.', c + t.filter(function (x) { return !/^(wearables|skins)$/.test(x.t.id) && x.s > 7 && x.s > best * .75; }).slice(0, 1).map(function (x) { return line(x.t); }).join(''), about(byId[/minecraft-skins/.test(c) ? 'skins' : 'wearables'], low)];
    if (mine && rows && (top > best * 1.15 || !t.length)) return ['Look what turned up on the model shelf! Pick one to see what you can change.', rows + t.filter(function (x) { return x.s > 4; }).slice(0, 1).map(function (x) { return line(x.t); }).join(''), { group: 'models', id: 'find', words: S.split(low) }];
    if (t.length) return [t[0].s > 5 ? 'I found a tool for that! Shall we have a look?' : 'I’m a little unsure. Could this tool help?', tool(t[0].t) + t.slice(1).filter(function (x) { return x.s > best * .6; }).slice(0, 1).map(function (x) { return line(x.t); }).join('') + rows, about(t[0].t, low)];
    if (rows) return ['These are my nearest shapes. Could we borrow one?', rows, { group: 'models', id: 'find', words: S.split(low) }];
    last = ''; return [speech.voice.unknown(q.slice(0,65),n), ['find', 'people', 'skins'].map(function (i) { return byId[i] ? line(byId[i]) : ''; }).join(''), null, null, speech.portraits.missing];
  }

  r.addEventListener('error', function (e) { var i = e.target, c = i.tagName === 'IMG' && i.closest('.mo[target]'); if (!c) return; var s = document.createElement('i'); s.className = 'nm'; s.textContent = c.querySelector('span').firstChild.textContent; i.replaceWith(s); }, true);   // a pack whose picture doesn't come shows its name
  /* the chat */
  function add(html) { var d = document.createElement('div'); d.innerHTML = html; d = d.firstChild; log.appendChild(d); if (d.animate && !o.calm.matches) d.animate([{ transform: 'translateY(.9rem)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 240, easing: 'cubic-bezier(.22,.8,.26,1)' }); down(); return d; }
  function down() { log.scrollTo({ top: log.scrollHeight, behavior: o.calm.matches ? 'auto' : 'smooth' }); }
  function say(q) {
    q = String(q || '').trim(); if (!q) return; var id = ++n; if ($('.hi')) log.textContent = '';
    ta.value = ''; typed(); ta.blur(); fresh.hidden = false; add('<div class="me">' + o.esc(q) + '</div>');
    var it = add('<div class="it"><img src="' + FACE + 'thinking.webp" alt="Megan" width="35" height="35"><div><div class="say dots" aria-label="Thinking"><i></i><i></i><i></i></div></div></div>');
    Promise.all([ready, new Promise(function (f) { o.later(f, o.calm.matches ? 0 : 520); })]).then(async function () {
      if (!it.isConnected) return;
      var a = await meaning(q);
      if (!it.isConnected) return;
      if (id === n) { lastMeaning = a && a[3]; if (a) last = q.toLowerCase(); }
      if (!a) a = answer(q);
      var face = it.querySelector('img'), d = it.querySelector('div');
      face.src = FACE + (a[4] || speech.portraits.model) + '.webp'; d.innerHTML = '<div class="say">' + o.esc(a[0]) + '</div>' + a[1]; var w = a[2] && goes(a[2], a[1], 3); if (w) d.insertAdjacentHTML('beforeend', '<div class="with">Goes well with it</div><div class="row">' + w + '</div>'); o.feel('tick');
      if (d.animate && !o.calm.matches) [].forEach.call(d.children, function (x, i) { x.animate([{ transform: 'translateY(.8rem)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 260, delay: i * 55, easing: 'cubic-bezier(.22,.8,.26,1)', fill: 'backwards' }); });
      var y = it.previousElementSibling; log.scrollTo({ top: Math.min(log.scrollHeight, (y || it).offsetTop - log.offsetTop - 8), behavior: o.calm.matches ? 'auto' : 'smooth' });
    }).catch(function () {
      if (!it.isConnected) return;
      it.querySelector('img').src = FACE + (speech ? speech.portraits.retry : 'crying') + '.webp';
      it.querySelector('div').innerHTML = '<div class="say">Oh dear, my shelf didn’t open. Could you try again in a moment?</div>';
    });
  }
  function typed() {   // the field grows with the words, and what fits already shows over it
    ta.style.height = ''; ta.style.height = Math.min(ta.scrollHeight - 1.44 * parseFloat(getComputedStyle(document.documentElement).fontSize), 65) + 'px'; var q = ta.value.trim(); send.disabled = !q;
    var l = S && q.length > 1 ? S.find(q, tools).slice(0, 3) : []; live.hidden = !l.length; live.innerHTML = l.map(function (x) { return '<a href="' + o.esc(to(x.t)) + '">' + pic(x.t) + o.esc(x.t.name) + '</a>'; }).join('');
  }
  ta.addEventListener('input', typed);
  ta.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); say(ta.value); } });
  form.addEventListener('submit', function (e) { e.preventDefault(); say(ta.value); });
  $('.dice').addEventListener('click', function () { say(DICE[Math.floor(Math.random() * DICE.length)]); }); $('.dice').dataset.haptic = 'roll'; send.dataset.haptic = 'firm';
  fresh.addEventListener('click', function () { n++; sold = false; hello(); });
  r.addEventListener('click', function (e) {
    var b = e.target.closest('[data-say]'), a = e.target.closest('a[href]'); if (b) return say(b.dataset.say);
    if (a && a.target !== '_blank' && !e.ctrlKey && !e.metaKey) { e.preventDefault(); e.stopPropagation(); ta.blur(); o.go(a.getAttribute('href')); }
  });
  host.addEventListener('keydown', function (e) { if (e.key === 'Escape') o.hide(); });

  /* the keyboard: the box stands on it. A press on a button keeps the keyboard up until the press is done, or the button would move away */
  var vk = navigator.virtualKeyboard, vv = window.visualViewport;
  function keys() { var a = vk ? vk.boundingRect.height : 0, b = vv ? innerHeight - vv.height - vv.offsetTop : 0; document.documentElement.style.setProperty('--pa-keys', Math.max(0, a, b > 80 ? b : 0) + 'px'); if (!$('.hi')) down(); }
  if (vk) vk.addEventListener('geometrychange', keys); if (vv) { vv.addEventListener('resize', keys); vv.addEventListener('scroll', keys); }
  ta.addEventListener('focus', function () { if (vk) vk.overlaysContent = true; o.typing(true); keys(); });
  ta.addEventListener('blur', function () { if (vk) vk.overlaysContent = false; o.typing(false); });
  [form, live].forEach(function (f) { f.addEventListener('mousedown', function (e) { if (!e.target.closest('textarea')) e.preventDefault(); }); });
  hello();
  return { send: say, made: made };
};
