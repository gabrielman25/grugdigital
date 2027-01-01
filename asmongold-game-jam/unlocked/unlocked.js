// The jam kit's one address. It shows the terms; "I accept" gives this browser the jam pass until the jam ends (once accepted, it isn't asked again), then the chest opens and
// real models fly out of it and settle around the one button. Reduced motion gets the last picture at once.
(() => {
  const KIT = 'https://polysw.itch.io/asmongold-ai-game-jam-kit', KEY = 'grug.packshack.license.v1', HOUR = 36e5;
  const MODELS = 13968;   // the rows in asset-studio/stock.json
  const $ = (s) => document.querySelector(s), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const stage = $('.un-stage'), wall = $('.un-wall'), mid = $('.un-mid'), chest = $('.un-chest');
  const wait = (ms) => new Promise((r) => setTimeout(r, calm || skip ? 0 : ms));
  let skip = false;

  /* the pass: saved where the Asset Studio, the makers and the catalogs look for a license (static/pack-shack/jam-codes.js) */
  const ready = typeof PackCodes !== 'undefined' && typeof LICENSE !== 'undefined' && !!PackCodes.jam;
  function enter() {
    if (!ready) return 'off';
    const now = Math.floor(Date.now() / HOUR), jam = PackCodes.jam, table = atob(LICENSE.table);
    const good = (k) => k && Number.isInteger(k.hour) && now - k.hour >= -1 && (now - k.hour < 720 || jam.is(k.code)) && PackCodes.match(k.code, table, LICENSE.first, k.hour);
    const read = () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; } };
    const had = read(), paid = good(had) && !jam.is(had.code);
    if (now >= jam.ended) return paid ? 'paid' : 'over';
    if (paid) return 'paid';   // a paid license is wider than the jam's: leave it
    if (!jam.accepted()) return 'ask';
    try { localStorage.setItem(KEY, JSON.stringify({ code: jam.pass, hour: now })); } catch { return 'shut'; }
    return good(read()) ? 'open' : 'shut';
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
    cw = Math.max(small ? 80 : 112, Math.sqrt(W * H / (SHEET.n * .74) * 1.25)); ch = cw * .8;
    const cols = Math.ceil(W / cw) + 2, rows = Math.ceil(H / ch);
    items = [];
    const c = chest.getBoundingClientRect(), ox = c.left - r.left + c.width * .46, oy = c.top - r.top + c.height * .5, far = Math.hypot(W, H) / 2;
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
      const i = items.length, tx = (x - .5) * cw + (y % 2 ? cw * .5 : 0), ty = (y + .5) * (H / rows);
      items.push({ s: (y * cols + x) % SHEET.n, y, tx, ty, ox, oy, span: cols * cw, big: 0,
        delay: 260 + rnd(i) * 900 + Math.hypot(tx - ox, ty - oy) / far * 620, time: 850 + rnd(i + 99) * 500, turn: (rnd(i + 7) - .5) * 2.4, up: 60 + rnd(i + 3) * H * .3 });
    }
  }
  function zone() {   // where the words are: models fade out before they reach them (on a computer they pass behind the pictured characters)
    const r = stage.getBoundingClientRect(), b = [chest, ...mid.querySelectorAll('#n,#h,#p,#go,#note'), ...(small ? [$('#people')] : [])].map((e) => e.getBoundingClientRect()).filter((q) => q.width);
    clear = b.map((q) => [q.left - r.left, q.top - r.top, q.right - r.left, q.bottom - r.top]);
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
        let far = 9e9; for (const [x0, y0, x1, y1] of clear) far = Math.min(far, Math.hypot(Math.max(x0 - x, x - x1, 0), Math.max(y0 - y, y - y1, 0) * 1.15));
        const near = clamp((far - edge * .75) / (edge * .5));
        a = k < 1 ? near + (1 - near) * clamp((1 - k) * 4) : near;
      }
      if ((a *= dim) < .01) continue;
      const hot = k >= 1 && dim === 1 && Math.abs(x - hx) < cw * .5 && Math.abs(y - hy) < ch * .5; o.big += ((hot ? 1 : 0) - o.big) * .16;
      const s = (.12 + .88 * e + Math.sin(k * Math.PI) * .25) * 1.04 * (1 + o.big * .22), w = cw * s, h = ch * s;
      ctx.globalAlpha = a; ctx.save(); ctx.translate(x, y); if (k < 1) ctx.rotate(o.turn * (1 - e));
      ctx.drawImage(sheet, o.s % SHEET.cols * 150 + 1, Math.floor(o.s / SHEET.cols) * 120 + 1, 148, 118, -w / 2, -h / 2, w, h); ctx.restore();
    }
    ctx.globalAlpha = 1;
    return busy;
  }
  let hx = -9999, hy = -9999, raf = 0;
  function loop(now) {
    raf = 0; const busy = draw(now);
    if (!busy && !settled) settled = now;
    if (!calm && dim === 1 && !document.hidden) raf = requestAnimationFrame(loop);
  }
  const go = () => { raf ||= requestAnimationFrame(loop); };
  addEventListener('visibilitychange', () => { if (!document.hidden && start) go(); });
  addEventListener('resize', () => { if (!start) return; lay(); zone(); start = -1e9; go(); });
  stage.addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse' || !W) return; const r = stage.getBoundingClientRect(); hx = e.clientX - r.left; hy = e.clientY - r.top; mx = hx / W * 2 - 1; my = hy / H * 2 - 1; });
  stage.addEventListener('pointerleave', () => { hx = hy = -9999; mx = my = 0; });

  /* the chest and the words */
  const lid = (f) => { chest.style.backgroundPosition = `${f / 11 * 100}% 0`; };
  async function openLid() {
    if (calm) return lid(11);
    for (let f = 1; f < 12; f++) { lid(f); await wait(38); }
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

  /* the terms: nothing is saved or opened until I accept. No thanks also takes back a pass from before there were terms */
  function ask() {
    const box = $('#ask'); box.hidden = false; mid.hidden = true; box.focus?.();
    $('#no').onclick = () => { try { if (PackCodes.jam.is((JSON.parse(localStorage.getItem(KEY)) || {}).code || '')) localStorage.removeItem(KEY); } catch {} };
    return new Promise((go) => { $('#yes').onclick = () => { const kept = PackCodes.jam.accept(); box.hidden = true; mid.hidden = false; scrollTo(0, 0); go(kept); }; });
  }

  async function run() {
    let got = enter();
    if (got === 'ask') got = await ask() ? enter() : 'shut';
    const pics = sheet.decode().catch(() => {});
    if (got === 'open' || got === 'paid') {
      const until = ready && new Date(PackCodes.until({ code: PackCodes.jam.pass })).toLocaleDateString('en-US', { month: 'long', day: 'numeric', timeZone: 'America/Chicago' });
      addEventListener('pointerdown', () => { skip = true; }, { once: true });
      await Promise.all([wait(650), pics]);
      say({ n: '0', h: 'models unlocked', p: 'Use them free in your game for Asmongold’s AI Game Jam.', go: 'Open the Asset Studio', icon: 'arrow_right', href: '/asset-studio/',
        note: got === 'paid' ? 'You already have the license here, so nothing changes.' : `Everything stays open in this browser through ${until}.` });
      $('#people').hidden = false; stage.classList.add('un-full');
      zone(); lay(); count();   // the words have their place before the models are aimed around them
      start = performance.now() + 220; if (skip) start = -1e9; go(); openLid();
      return;
    }
    const bad = {
      over: { h: 'The jam kit has ended', p: 'It closed with the jam on February 1. Your jam game can keep everything you downloaded.', go: 'See every pack', icon: 'arrow_right', href: '/packs/' },
      shut: { h: 'Your browser won’t let us save this', p: 'Turn off private browsing or allow storage for this site, then try again.', go: 'Try again', icon: 'arrows_clockwise', href: '' },
      off: { h: 'This didn’t load all the way', p: 'Check your connection and try again.', go: 'Try again', icon: 'arrows_clockwise', href: '' },
    }[got];
    say(bad); await pics; dim = .2; lay(); dim = 1; zone(); dim = .2; start = performance.now(); draw(start);
  }
  run();
})();
