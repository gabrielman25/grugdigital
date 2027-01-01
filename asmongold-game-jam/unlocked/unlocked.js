// The moment after the jam code: read it from the address, save it the way the Asset Studio does, open the chest,
// let real models fly out of it and settle around the one button. Reduced motion gets the last picture at once.
(() => {
  const KIT = 'https://polysw.itch.io/asmongold-ai-game-jam-kit', KEY = 'grug.packshack.license.v1', HOUR = 36e5, DAYS30 = 720;
  const MODELS = 13968;   // the rows in asset-studio/stock.json
  const $ = (s) => document.querySelector(s), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const stage = $('.un-stage'), wall = $('.un-wall'), mid = $('.un-mid'), chest = $('.un-chest'), codeLine = $('.un-code');
  const wait = (ms) => new Promise((r) => setTimeout(r, calm || skip ? 0 : ms));
  let skip = false;

  /* the code */
  const typed = decodeURIComponent(location.hash.slice(1)).replace(/^(code|key)=/i, '').trim();
  if (typed) history.replaceState(null, '', location.pathname);   // a shared address or a screenshot shouldn't carry it
  const ready = typeof PackCodes !== 'undefined' && typeof LICENSE !== 'undefined';
  const table = ready ? atob(LICENSE.table) : '';
  const saved = () => {
    try {
      const s = JSON.parse(localStorage.getItem(KEY)), age = Math.floor(Date.now() / HOUR) - s.hour;
      return age >= -1 && age < DAYS30 && PackCodes.match(s.code, table, LICENSE.first, s.hour) ? s : null;
    } catch { return null; }
  };
  function enter() {
    if (!ready) return { state: 'off' };
    const had = saved(), hour = typed ? PackCodes.find(typed, table, LICENSE.first, Date.now()) : 0;
    if (hour) {
      if (had && !PackCodes.jam?.is(had.code)) return { state: 'open', hour: had.hour };   // a paid license is wider than the jam's: leave it
      const mine = { code: PackCodes.clean(typed), hour };
      try { localStorage.setItem(KEY, JSON.stringify(mine)); } catch { return { state: 'shut' }; }
      return saved() ? { state: 'open', hour } : { state: 'shut' };
    }
    if (had) return { state: 'open', hour: had.hour };
    if (PackCodes.jam && Date.now() / HOUR > PackCodes.jam.ended) return { state: 'over' };
    return { state: typed ? 'old' : 'none' };
  }

  /* the models */
  const small = matchMedia('(max-width:760px)').matches;
  const SHEET = small ? { src: 'models-phone.webp', cols: 13, n: 117 } : { src: 'models.webp', cols: 18, n: 288 };
  const sheet = new Image(); sheet.src = SHEET.src;
  const ctx = wall.getContext('2d');
  let W, H, cw, ch, items = [], clear, start = 0, settled = false, mx = 0, my = 0, px = 0, py = 0, dim = 1;
  const ease = (t) => 1 - Math.pow(1 - t, 3), clamp = (v) => Math.max(0, Math.min(1, v));
  function rnd(i) { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }

  function lay() {
    const r = stage.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1);
    W = r.width; H = r.height; wall.width = Math.round(W * d); wall.height = Math.round(H * d); ctx.setTransform(d, 0, 0, d, 0, 0);
    cw = Math.max(small ? 84 : 124, Math.sqrt(W * H / (SHEET.n * .74) * 1.25)); ch = cw * .8;
    const cols = Math.ceil(W / cw) + 2, rows = Math.ceil(H / ch);
    items = [];
    const c = chest.getBoundingClientRect(), ox = c.left - r.left + c.width * .46, oy = c.top - r.top + c.height * .5, far = Math.hypot(W, H) / 2;
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
      const i = items.length, tx = (x - .5) * cw + (y % 2 ? cw * .5 : 0), ty = (y + .5) * (H / rows);
      items.push({ s: (y * cols + x) % SHEET.n, y, tx, ty, ox, oy, span: cols * cw, big: 0,
        delay: 260 + rnd(i) * 900 + Math.hypot(tx - ox, ty - oy) / far * 620, time: 850 + rnd(i + 99) * 500, turn: (rnd(i + 7) - .5) * 2.4, up: 60 + rnd(i + 3) * H * .3 });
    }
  }
  function zone() {   // where the words are: models fade out before they reach them
    const r = stage.getBoundingClientRect(); let a = 9e9, b = 9e9, c = 0, d = 0;
    for (const e of mid.children) { const q = e.getBoundingClientRect(); if (!q.width || e === chest && dim < 1) continue; a = Math.min(a, q.left); b = Math.min(b, q.top); c = Math.max(c, q.right); d = Math.max(d, q.bottom); }
    clear = { x0: a - r.left, y0: b - r.top, x1: c - r.left, y1: d - r.top };
  }
  function draw(now) {
    ctx.clearRect(0, 0, W, H);
    const t = now - start, drift = settled ? (now - settled) / 1000 * (small ? 5 : 9) : 0, edge = cw * .62; let busy = false;
    px += (mx - px) * .06; py += (my - py) * .06;
    for (const o of items) {
      const k = calm || dim < 1 ? 1 : clamp((t - o.delay) / o.time); if (k <= 0) { busy = true; continue; }
      if (k < 1) busy = true;
      const e = ease(k), dir = o.y % 2 ? 1 : -1;
      let x = o.tx, y = o.ty;
      if (k >= 1) { x = (((o.tx + dir * drift + cw) % o.span) + o.span) % o.span - cw; x += px * -14 * (1 + o.y % 3 * .5); y += py * -10; }
      else { x = o.ox + (o.tx - o.ox) * e; y = o.oy + (o.ty - o.oy) * e - Math.sin(k * Math.PI) * o.up; }
      let a = 1;
      if (clear) {
        const dx = Math.max(clear.x0 - x, x - clear.x1, 0), dy = Math.max(clear.y0 - y, y - clear.y1, 0), near = clamp((Math.hypot(dx, dy) - edge * .55) / (edge * .7));
        a = k < 1 ? near + (1 - near) * clamp((1 - k) * 4) : near;
      }
      if ((a *= dim) < .01) continue;
      const hot = k >= 1 && dim === 1 && Math.abs(x - hx) < cw * .5 && Math.abs(y - hy) < ch * .5; o.big += ((hot ? 1 : 0) - o.big) * .16;
      const s = (.12 + .88 * e + Math.sin(k * Math.PI) * .25) * .96 * (1 + o.big * .22), w = cw * s, h = ch * s;
      ctx.globalAlpha = a; ctx.save(); ctx.translate(x, y); if (k < 1) ctx.rotate(o.turn * (1 - e));
      ctx.drawImage(sheet, o.s % SHEET.cols * 150, Math.floor(o.s / SHEET.cols) * 120, 150, 120, -w / 2, -h / 2, w, h); ctx.restore();
    }
    ctx.globalAlpha = 1;
    return busy;
  }
  let hx = -9999, hy = -9999, raf = 0;
  function loop(now) {
    raf = 0; const busy = draw(now);
    if (!busy && !settled) { settled = now; wall.classList.remove('front'); }
    if (!calm && dim === 1 && !document.hidden) raf = requestAnimationFrame(loop);
  }
  const go = () => { raf ||= requestAnimationFrame(loop); };
  addEventListener('visibilitychange', () => { if (!document.hidden && start) go(); });
  addEventListener('resize', () => { if (!start) return; lay(); zone(); start = -1e9; go(); });
  stage.addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse') return; const r = stage.getBoundingClientRect(); hx = e.clientX - r.left; hy = e.clientY - r.top; mx = hx / W * 2 - 1; my = hy / H * 2 - 1; });
  stage.addEventListener('pointerleave', () => { hx = hy = -9999; mx = my = 0; });

  /* the chest and the words */
  const lid = (f) => { chest.style.backgroundPosition = `${f / 11 * 100}% 0`; };
  async function openLid() {
    if (calm) return lid(11);
    for (let f = 1; f < 12; f++) { lid(f); await wait(38); }
  }
  async function spell(code) {
    if (calm) return;
    codeLine.replaceChildren(...[...code].map((c) => Object.assign(document.createElement('i'), { textContent: c }))); codeLine.hidden = false;
    await wait(250);
    for (const c of codeLine.children) { c.className = 'on'; await wait(45); }
    await wait(350); codeLine.hidden = true;
  }
  function say({ n = '', h, p, go: label, icon, href, note }) {
    $('#n').textContent = n; $('#h').textContent = h; $('#p').textContent = p;
    const b = $('#go'), i = document.createElement('i'); i.dataset.gIcon = icon; b.href = href; b.replaceChildren(i, label);
    $('#note').textContent = note || '';
    for (const e of [$('.un-say'), b, ...(note ? [$('#note')] : [])]) { e.hidden = false; e.classList.add('un-in'); }
    window.GRUG?.hydrate?.(b);
  }
  function count() {
    const el = $('#n'), full = MODELS.toLocaleString('en-US'); if (calm || skip) { el.textContent = full; return; }
    const t0 = performance.now(), step = (t) => { const k = clamp((t - t0) / 1500); el.textContent = Math.round(MODELS * ease(k)).toLocaleString('en-US'); if (k < 1) requestAnimationFrame(step); }; requestAnimationFrame(step);
  }

  async function run() {
    const got = enter(), pics = sheet.decode().catch(() => {});
    if (got.state === 'open') {
      const until = new Date((got.hour + DAYS30) * HOUR).toLocaleDateString('en-US', { month: 'long', day: 'numeric' });
      const end = { n: MODELS.toLocaleString('en-US'), h: 'models unlocked', p: 'All free for your Asmongold AI Game Jam game.', go: 'Open the Asset Studio', icon: 'arrow_right', href: '/asset-studio/',
        note: `Downloads stay open in this browser until ${until}.` };
      addEventListener('pointerdown', () => { skip = true; }, { once: true });
      await Promise.all([typed ? spell(typed.toUpperCase()) : wait(300), pics]);
      await openLid();
      say({ ...end, n: '0' }); zone(); lay(); wall.classList.toggle('front', !calm); count(); start = performance.now(); if (skip) start = -1e9; go();
      return;
    }
    const bad = {
      old: { h: 'That code has run out', p: 'A new one comes every hour, so grab the one on the page now. It takes a few seconds.', go: 'Get a new code', icon: 'arrows_clockwise', href: KIT },
      none: { h: 'Open it with your free code', p: 'One press on the kit’s itch.io page opens the chest.', go: 'Get your free code', icon: 'arrow_right', href: KIT },
      over: { h: 'The jam kit has ended', p: 'The codes stopped when the jam did. What you downloaded stays in your jam game.', go: 'See every pack', icon: 'arrow_right', href: '/packs/' },
      shut: { h: 'Your browser can’t save the code', p: `Copy it, then paste it in the Asset Studio cart: ${typed}`, go: 'Open the cart', icon: 'arrow_right', href: '/asset-studio/#cart' },
      off: { h: 'The code check didn’t load', p: 'Your code is fine. Check your connection and try again.', go: 'Try again', icon: 'arrows_clockwise', href: location.pathname + (typed ? '#' + typed : '') },
    }[got.state];
    if (got.state === 'off') $('#go').addEventListener('click', (e) => { e.preventDefault(); if (typed) location.hash = typed; location.reload(); });
    say(bad); await pics; dim = .2; lay(); dim = 1; zone(); dim = .2; start = performance.now(); draw(start);
  }
  run();
})();
