/* The feed at the bottom left of the skin converter: every few seconds a whole new Minecraft skin is made, here, in this browser. Its flat PNG comes in
   at the bottom with "A skin was just generated" (the owner's words, December 24, 2026), and the ones before it move up and fade out at the top. The
   line says only what happened: nobody made it, so no name, no flag, no number, and nothing is asked of a server or sent to one. Never show a skin
   here that wasn't generated at that moment.

   It lives in the bar (.bar in ../index.html), so it covers nothing. On the first screen of a wide window it stands in the free corner over the bar;
   anywhere else, and on a phone, one at a time goes by in the bar. A press opens that skin (look.js). A part of the page, not a pop-up: one slow
   move, never a flash, and no move at all for people who ask for less. It rests while the tab is hidden, while a skin is being made or looked at, while
   the pointer is on it, and where it can't be seen. It loads when the page has settled; if anything fails, the page is as if it wasn't there. */
const EVERY = 6500, SOON = 1900, KEEP = 6, B = document.body, bar = document.querySelector('.bar'), CALM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const wait = ms => new Promise(ok => setTimeout(ok, ms)), cnv = n => { const c = document.createElement('canvas'); c.width = c.height = n; return c; };
const paint = px => { const c = cnv(Math.sqrt(px.length / 4)); c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(px), c.width, c.width), 0, 0); return c; };

/* ---------- making them ---------- */
let helper = null, here = null, n = 0;   // the worker; or, where that can't be, make.js on the page
function far(m) {
  return new Promise((ok, no) => {
    helper = helper || new Worker(new URL('./worker.js', import.meta.url), { type: 'module' }); const id = ++n, t = setTimeout(no, 20000, new Error('worker')), end = () => { clearTimeout(t); helper.removeEventListener('message', got); };
    const got = e => { if (e.data.id === id) { end(); ok(e.data.r); } };
    helper.addEventListener('message', got); helper.addEventListener('error', e => { e.preventDefault(); end(); no(new Error('worker')); }, { once: true }); helper.postMessage({ id, ...m });
  });
}
async function ask(m) {
  if (!here) try { return await far(m); } catch (e) { here = import('./make.js'); }
  const k = await here; return m.o ? k.dress(m.o, m.tone) : k.fresh(m.seed);
}
// one skin, for the converter: its body in a skin tone { 64: { default, slim }, 128: {...} }, and its head and all that is worn on it as the catalog's parts
const body = (it, tone) => ask({ o: it.o, tone }).then(l => { const b = { 64: {}, 128: {} }; for (const x of l) b[x.size][x.slim ? 'slim' : 'default'] = paint(x.px); return b; });
const parts = it => ({ ...it.o.head, ...it.o.neck, flow: 1 });

/* ---------- what it looks like ---------- */
const box = document.createElement('aside'); box.className = 'feed'; box.setAttribute('aria-label', 'Freshly generated skins');
box.innerHTML = '<div class="f-col"><div class="f-up"></div></div><p>A skin was <span>just generated</span></p>';
const up = box.querySelector('.f-up'), words = box.querySelector('p'), ease = { duration: 1100, easing: 'cubic-bezier(.45,.05,.2,1)' };
let open = false, count = 0;
async function next() {
  const r = await ask({ seed: Math.random().toString(36).slice(2) + performance.now() }), it = { o: r.o, c: paint(r.px) }, b = document.createElement('button');
  b.type = 'button'; b.setAttribute('aria-label', 'Look at this skin'); b.appendChild(it.c); b.onclick = () => look(it, b);
  if (up.lastChild) up.lastChild.tabIndex = -1;   // the keyboard goes to the newest: the ones above may be out of sight
  up.append(b); if (!count++) { bar.appendChild(box); bar.classList.add('has-feed'); void box.offsetWidth; box.classList.add('is-on'); return; }
  const old = up.children.length > KEEP ? up.firstChild : null;
  if (CALM || !up.animate) { if (old) old.remove(); return; }
  // all of them go up by one place, the new one from below
  up.animate([{ transform: `translateY(${b.offsetHeight + parseFloat(getComputedStyle(up).rowGap || 0)}px)` }, { transform: 'none' }], ease).onfinish = () => { if (old) old.remove(); };
  b.animate([{ opacity: 0 }, { opacity: 1 }], ease); words.animate([{ opacity: .45 }, { opacity: 1 }], ease);
}
let at = B.dataset.step; new MutationObserver(() => { if (B.dataset.step === at) return; at = B.dataset.step; if (!CALM && box.animate) box.animate([{ opacity: 0 }, { opacity: 0, offset: .4 }, { opacity: 1 }], { duration: 900, easing: 'ease-out' }); }).observe(B, { attributes: true, attributeFilter: ['data-step'] });

/* ---------- a press: the skin, big ---------- */
async function look(it, from) {
  const page = window.GrugSkins; if (open || !page) return; open = true;
  try {
    it.body = it.body || body(it); it.body.catch(() => { it.body = null; });
    const { show } = await import('./look.js'), start = await show({ picture: it.c, page, skin: it.body.then(b => page.put(b[128][page.arms()], parts(it))) });
    if (start) page.make(it.body.then(async b => { const s = page.put(b[128].default, parts(it)), { figure } = await import('../experimental/heads/heads.js');
      return { name: 'example', face: '', pic: Promise.resolve(page.trim(figure(cnv(8), s, false, -.4, 700))), out: Promise.resolve({ base: b, clothes: true, head: parts(it), tone: t => body(it, t) }) }; }));
    else if (from.isConnected) from.focus({ preventScroll: true });
  } catch (e) { console.warn('feed:', e); }
  open = false;
}

/* ---------- when ---------- */
const quiet = () => open || document.hidden || /\b(busy|is-more|is-off)\b/.test(B.className) || up.matches(':hover') || !!up.querySelector(':focus-visible');
const style = () => new Promise((ok, no) => { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = new URL('./feed.css', import.meta.url); l.onload = ok; l.onerror = () => no(new Error('style')); document.head.appendChild(l); });
(async () => {
  await style(); while (B.classList.contains('busy')) await wait(500);
  for (;;) { await next(); do await wait(count < 4 ? SOON : EVERY); while (quiet()); }   // the first few come sooner, so there is a feed to see
})().catch(e => { console.warn('feed:', e); if (!count) box.remove(); });
