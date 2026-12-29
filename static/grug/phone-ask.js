/* Ask Megan, the chat box on the phone's bottom bar (docs/MOBILE.md). phone-app.js loads this when it is first wanted and keeps it in the window that stays.
   People say what they want to make and get the maker or the 3D model for it. Everything happens in this browser: no service, no account, and nothing that is
   typed is kept or sent. It looks in three places: the store's list (/static/grug/store.mjs), Megan's own ear for clothes and skins
   (/asset-studio/megan-catalog.mjs) and her 3D models (/static/grug/store/models.json, written by src/phone/models.py). */
window.GrugPhoneAsk = function (o) {
  var host = o.host, r = host.attachShadow({ mode: 'open' }), S = null, M = null, tools = [], models = [], byId = {}, last = '', n = 0;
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
    '.live{flex:none;display:flex;gap:.45rem;padding:0 1rem .55rem;overflow-x:auto;scrollbar-width:none}.live a{flex:none;display:flex;align-items:center;gap:.45rem;padding:.3rem .9rem .3rem .3rem;border-radius:2rem;background:#fff;font-weight:750;font-size:.9rem;letter-spacing:-.025em}.live img{width:2.1rem;height:2.1rem;border-radius:50%;object-fit:cover}' +
    'form{flex:none;display:flex;align-items:flex-end;gap:.45rem;margin:0 .75rem .7rem;padding:.35rem;border-radius:1.9rem;background:#fff;box-shadow:0 6px 22px rgba(31,26,23,.09)}textarea{all:unset;flex:1;min-width:0;height:1.35rem;max-height:4.05rem;padding:.72rem .1rem;overflow-y:auto;scrollbar-width:none;font:650 1.05rem/1.35rem ' + o.font + ';letter-spacing:-.02em;white-space:pre-wrap;overflow-wrap:anywhere;-webkit-user-select:text;user-select:text}textarea::placeholder{color:#5F5B55;opacity:1}' +
    'textarea:focus-visible{outline:none}form:focus-within{box-shadow:0 0 0 .18rem #1F1A17}form button{flex:none;display:grid;place-items:center;width:2.8rem;height:2.8rem;border-radius:50%;background:#E9E9E5;transition:transform .15s,background-color .2s}form svg{width:1.15rem;height:1.15rem}form .go{background:#9BE338}form .go[disabled]{background:#E9E9E5;color:#5F5B55}' +
    '@media (max-height:460px){.ideas button:nth-child(n+5){display:none}}@media (max-height:300px){.hi>img{display:none}}@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}</style>' +
    '<div class="top">Ask Megan<button type="button" class="new" hidden>New chat</button></div><div class="log" role="log" aria-live="polite"></div><div class="live" hidden></div>' +
    '<form><button type="button" class="dice" aria-label="Surprise me">' + o.icon('dice') + '</button><textarea rows="1" maxlength="300" enterkeyhint="send" autocomplete="off" placeholder="I want to make\u2026" aria-label="Tell Megan what you want to make"></textarea><button type="submit" class="go" aria-label="Send" disabled>' + o.icon('arrow_up') + '</button></form>';
  host.setAttribute('role', 'dialog'); host.setAttribute('aria-label', 'Ask Megan');
  var $ = function (q) { return r.querySelector(q); }, log = $('.log'), live = $('.live'), form = $('form'), ta = $('textarea'), send = $('.go'), fresh = $('.new');

  /* what there is to find */
  var ready = Promise.all([import('/static/grug/store.mjs'), import('/asset-studio/megan-catalog.mjs').catch(function () { return null; }), o.load('/static/grug/store/models.json').catch(function () { return []; }), new Promise(o.menu)]).then(function (a) {
    S = a[0]; M = a[1]; tools = S.tools(a[3]); tools.forEach(function (t) { byId[t.id] = t; });
    models = a[2].map(function (m, i) { return { i: i, name: m[0], group: '', w: [[S.split(m[0]), 10], [S.split(m[1]), 4], [S.split(m[2]), 5]] }; });
  });
  function pic(t) { return '<img src="' + o.esc(t.pic) + '" alt="" decoding="async"' + (t.pos ? ' style="object-position:' + t.pos + '"' : '') + '>'; }
  function hello() {
    log.innerHTML = '<div class="hi"><img src="' + FACE + 'hello.webp" alt="Megan" width="136" height="136"><h2>What are you making?</h2><div class="ideas"></div></div>'; fresh.hidden = true; last = '';
    ready.then(function () { var d = $('.ideas'); if (d) d.innerHTML = IDEAS.filter(function (i) { return byId[i[1]]; }).map(function (i) { return '<button type="button" data-say="' + i[0] + '">' + pic(byId[i[1]]) + i[0] + '</button>'; }).join(''); });
  }

  /* an answer: a line, and where to go */
  var card = function (href, img, name, line, word) { return '<a class="card" href="' + o.esc(href) + '">' + img + '<span><span><b>' + o.esc(name) + '</b><small>' + o.esc(line) + '</small></span><i>' + (word || 'Open') + '</i></span></a>'; };
  var tool = function (t) { return card(t.href, pic(t), t.name, t.line); }, line = function (t) { return '<a class="li" href="' + o.esc(t.href) + '">' + pic(t) + '<b>' + o.esc(t.name) + '</b><i>Open</i></a>'; };
  function model(m, color) {
    var s = Math.floor(m.i / 48), k = m.i % 48; return '<a class="mo" href="/asset-studio/#search-' + encodeURIComponent((color ? color + '-' : '') + m.name.replace(/\s+/g, '-')) + '"><i style="background-image:url(/static/grug/store/models-' + s + '.webp);background-position:' + -(k % 8) * 8.2 + 'rem ' + -Math.floor(k / 8) * 6.56 + 'rem"></i><span>' + o.esc(m.name.charAt(0).toUpperCase() + m.name.slice(1)) + '</span></a>';
  }
  function catalog(q) {   // clothes, accessories and skins, by the same ear Megan has in the asset studio
    var c = M && M.recognize(q); if (!c) return '';
    var u = new URLSearchParams(), set = function (k, v) { if (v) u.set(k, v); };
    if (c.route === 'skins') { set('mode', c.mode); set('style', c.style); set('size', c.size); set('q', c.q); if (c.slim) u.set('slim', '1'); return card('/minecraft-skins/?' + u, pic(byId.skins), c.label, 'Swipe through them', 'Swipe'); }
    var worn = /^(shirt|pants|tops|bottoms)$/.test(c.kind);
    set('kind', c.kind); if (worn) set('line', c.line); else set('color', /^#/.test(c.color || '') ? '' : c.color); set('q', c.q || (worn && c.color && !/^#/.test(c.color) ? c.color : ''));
    var name = (c.color && !/^#/.test(c.color) ? c.color + ' ' : '') + c.label; return card('/roblox-classic-clothing/?' + u, pic(byId.wearables), name.charAt(0).toUpperCase() + name.slice(1), 'Swipe through them', 'Swipe');
  }
  function answer(q) {
    var low = q.toLowerCase().replace(/[^\p{L}\p{N}\s']/gu, ' ').replace(/\s+/g, ' ').trim(), color = (low.match(/\b(black|white|gray|grey|red|orange|yellow|gold|brown|green|teal|blue|purple|pink|cream)\b/) || [])[1];
    if (/^(hi+|hey+|hello|yo|sup|good (morning|evening|afternoon))( megan)?$/.test(low)) return ['Hi! Tell me what you want to make.', ''];
    if (/^(thanks?|thank you|ty|thx|cool|nice|great|awesome|perfect)( megan| so much)?$/.test(low)) return ['Have fun making it!', ''];
    if (/\b(are you (an? )?(ai|bot|robot|real|human)|who are you|what are you)\b/.test(low)) return ['I\u2019m Megan, a helper made of code, not a person. I find the right maker or model for you.', ''];
    if (/^(help|what can (you|i) (do|make)|what is this|ideas?)\b/.test(low)) return ['Lots of things. Here are a few.', S.FEATURED.slice(0, 4).map(function (i) { return byId[i] ? line(byId[i]) : ''; }).join('')];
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
    if (c) return ['Here you go. Pick one, then make it yours.', c + t.filter(function (x) { return !/^(wearables|skins)$/.test(x.t.id) && x.s > 7 && x.s > best * .75; }).slice(0, 1).map(function (x) { return line(x.t); }).join('')];
    if (mine && rows && (top > best * 1.15 || !t.length)) return ['Pick one and change it any way you like.', rows + t.filter(function (x) { return x.s > 4; }).slice(0, 2).map(function (x) { return line(x.t); }).join('')];
    if (t.length) return [t[0].s > 5 ? 'Make it here.' : 'This one comes closest.', tool(t[0].t) + t.slice(1).filter(function (x) { return x.s > best * .6; }).slice(0, 2).map(function (x) { return line(x.t); }).join('') + rows];
    if (rows) return ['These come closest.', rows];
    last = ''; return ['I don\u2019t have that yet. Try one of these.', ['find', 'people', 'skins'].map(function (i) { return byId[i] ? line(byId[i]) : ''; }).join('')];
  }

  /* the chat */
  function add(html) { var d = document.createElement('div'); d.innerHTML = html; d = d.firstChild; log.appendChild(d); if (d.animate && !o.calm.matches) d.animate([{ transform: 'translateY(.9rem)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 240, easing: 'cubic-bezier(.22,.8,.26,1)' }); down(); return d; }
  function down() { log.scrollTo({ top: log.scrollHeight, behavior: o.calm.matches ? 'auto' : 'smooth' }); }
  function say(q) {
    q = String(q || '').trim(); if (!q) return; var id = ++n; if ($('.hi')) log.textContent = '';
    ta.value = ''; typed(); ta.blur(); fresh.hidden = false; add('<div class="me">' + o.esc(q) + '</div>');
    var it = add('<div class="it"><img src="' + FACE + 'thinking.webp" alt="Megan" width="35" height="35"><div><div class="say dots" aria-label="Thinking"><i></i><i></i><i></i></div></div></div>');
    Promise.all([ready, new Promise(function (f) { o.later(f, o.calm.matches ? 0 : 520); })]).then(function () {
      if (id !== n && !it.isConnected) return; var a = answer(q), face = it.querySelector('img'), d = it.querySelector('div');
      face.src = FACE + 'cheerful.webp'; d.innerHTML = '<div class="say">' + o.esc(a[0]) + '</div>' + a[1]; o.feel('tick');
      if (d.animate && !o.calm.matches) [].forEach.call(d.children, function (x, i) { x.animate([{ transform: 'translateY(.8rem)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 260, delay: i * 55, easing: 'cubic-bezier(.22,.8,.26,1)', fill: 'backwards' }); });
      var y = it.previousElementSibling; log.scrollTo({ top: Math.min(log.scrollHeight, (y || it).offsetTop - log.offsetTop - 8), behavior: o.calm.matches ? 'auto' : 'smooth' });
    }, function () { it.querySelector('div').innerHTML = '<div class="say">I can\u2019t look right now. Try again in a moment.</div>'; });
  }
  function typed() {   // the field grows with the words, and what fits already shows over it
    ta.style.height = ''; ta.style.height = Math.min(ta.scrollHeight - 1.44 * parseFloat(getComputedStyle(document.documentElement).fontSize), 65) + 'px'; var q = ta.value.trim(); send.disabled = !q;
    var l = S && q.length > 1 ? S.find(q, tools).slice(0, 3) : []; live.hidden = !l.length; live.innerHTML = l.map(function (x) { return '<a href="' + o.esc(x.t.href) + '">' + pic(x.t) + o.esc(x.t.name) + '</a>'; }).join('');
  }
  ta.addEventListener('input', typed);
  ta.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); say(ta.value); } });
  form.addEventListener('submit', function (e) { e.preventDefault(); say(ta.value); });
  $('.dice').addEventListener('click', function () { say(DICE[Math.floor(Math.random() * DICE.length)]); }); $('.dice').dataset.haptic = 'roll'; send.dataset.haptic = 'firm';
  fresh.addEventListener('click', function () { n++; hello(); });
  r.addEventListener('click', function (e) {
    var b = e.target.closest('[data-say]'), a = e.target.closest('a[href]'); if (b) return say(b.dataset.say);
    if (a && !e.ctrlKey && !e.metaKey) { e.preventDefault(); e.stopPropagation(); ta.blur(); o.go(a.getAttribute('href')); }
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
  return { send: say };
};
