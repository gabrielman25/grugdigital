/* The feed at the bottom left of the skin converter: every few seconds a whole new Minecraft skin is made, here, in this browser, and its flat PNG
   is shown with "A skin was just generated" (the owner's words, December 24, 2026). The line says only what happened: nobody made it, so no name,
   no flag, no number, and nothing is asked of a server or sent to one. Never show a skin here that wasn't generated at that moment.

   It lives in the bar (.bar in ../index.html), so it covers nothing. On the first screen of a wide window it stands in the free corner over the
   bar, with the ones before it. Press one there: the character wears it. A part of the page, not a pop-up: it stays, and changes in place, part by
   part, slowly. It rests while the tab is hidden, while a skin is being made, and where it can't be seen. It loads when the page has settled; if
   anything fails, the page is as if it wasn't there. */
import { figure } from '../experimental/heads/heads.js';
import { PARTS, faces } from '../experimental/heads/core.js';
const EVERY = 6500, KEEP = 3, B = document.body, bar = document.querySelector('.bar'), CALM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const wait = ms => new Promise(ok => setTimeout(ok, ms)), cnv = n => { const c = document.createElement('canvas'); c.width = c.height = n; return c; };
const paint = (c, px) => { c.width = c.height = Math.sqrt(px.length / 4); c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(px), c.width, c.width), 0, 0); return c; };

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

/* ---------- what it looks like ---------- */
const box = document.createElement('aside'), S = 64; box.className = 'feed'; box.setAttribute('aria-label', 'Freshly generated skins');
box.innerHTML = '<button type="button" class="f-new" aria-label="Wear this skin"><canvas width="64" height="64"></canvas></button><p>A skin was <span>just generated</span></p><div class="f-old"></div>';
const face = box.querySelector('.f-new'), pic = face.firstChild, words = box.querySelector('p'), old = box.querySelector('.f-old');
// the parts in the order they are painted: head, body, arms, legs. Each with its raised layer
const BOXES = ['head', 'body', 'armR', 'armL', 'legR', 'legL'].map(p => [0, 1].map(l => { const f = Object.values(faces(p, l)), x = Math.min(...f.map(r => r[0])), y = Math.min(...f.map(r => r[1])); return [x, y, Math.max(...f.map(r => r[0] + r[2])) - x, Math.max(...f.map(r => r[1] + r[3])) - y]; }));
let now = null;   // { o, px, c }
// one part after the other turns from the last skin into the new one: never empty, never a flash
function turn(from, to) {
  const g = pic.getContext('2d'), T = 420, GAP = 190; if (!from || CALM) { g.clearRect(0, 0, S, S); g.drawImage(to, 0, 0); return Promise.resolve(); }
  const t0 = performance.now(), end = GAP * (BOXES.length - 1) + T, a = from.getContext('2d').getImageData(0, 0, S, S), b = to.getContext('2d').getImageData(0, 0, S, S), out = new ImageData(S, S);
  out.data.set(a.data);
  return new Promise(ok => (function frame() {
    const t = performance.now() - t0;
    BOXES.forEach((l, i) => { let k = Math.max(0, Math.min(1, (t - i * GAP) / T)); if (!k) return; k = k * k * (3 - 2 * k);
      for (const [x, y, w, h] of l) for (let v = y; v < y + h; v++) for (let u = x; u < x + w; u++) { const q = (v * S + u) * 4, A = a.data[q + 3] / 255 * (1 - k), Z = b.data[q + 3] / 255 * k, s = A + Z; for (let c = 0; c < 3; c++) out.data[q + c] = s ? (a.data[q + c] * A + b.data[q + c] * Z) / s : 0; out.data[q + 3] = s * 255; } });
    g.putImageData(out, 0, 0);
    if (t < end) requestAnimationFrame(frame); else { g.clearRect(0, 0, S, S); g.drawImage(to, 0, 0); ok(); }
  })());
}
// the last one joins the ones before it, which move along
function shelve(it) {
  const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', 'Wear this skin'); b.appendChild(it.c); b.onclick = () => put(it); b.disabled = face.disabled;
  old.prepend(b); while (old.children.length > KEEP) old.lastChild.remove(); if (CALM || !b.animate) return;
  const step = b.offsetWidth + parseFloat(getComputedStyle(old).columnGap || 0), ease = { duration: 700, easing: 'cubic-bezier(.3,.8,.2,1)' };
  [...old.children].forEach((x, i) => i ? x.animate([{ transform: `translateX(${-step}px)` }, { transform: 'none' }], ease) : x.animate([{ opacity: 0 }, { opacity: 1 }], ease));
}
async function next() {
  const r = await ask({ seed: Math.random().toString(36).slice(2) + performance.now() }), it = { ...r, c: paint(cnv(S), r.px) }, was = now;
  if (!was) { bar.appendChild(box); bar.classList.add('has-feed'); void box.offsetWidth; box.classList.add('is-on'); }
  now = it; if (was) shelve(was);
  if (was && !CALM && words.animate) words.animate([{ opacity: 1 }, { opacity: .4, offset: .25 }, { opacity: .4, offset: .6 }, { opacity: 1 }], { duration: 1900, easing: 'ease-in-out' });
  await turn(was && was.c, it.c);
}

/* ---------- wearing one: only on the first screen, where there is no skin of the visitor's own to lose ---------- */
function put(it) {
  const page = window.GrugSkins; if (!page || !it || B.dataset.step !== 'start') return;
  const base = tone => ask({ o: it.o, tone }).then(l => { const b = { 64: {}, 128: {} }; for (const x of l) b[x.size][x.slim ? 'slim' : 'default'] = paint(cnv(x.size), x.px); return b; });
  page.make(Promise.resolve({ name: 'example', face: '', pic: Promise.resolve(page.trim(figure(cnv(8), { size: S, rgba: it.px }, false, -.4, 700))),
    out: base().then(b => ({ base: b, clothes: true, head: { ...it.o.head, neck: it.o.neck.neck, neckC: it.o.neck.neckC, neckG: it.o.neck.neckG, clothC: it.o.neck.clothC, clothC2: it.o.neck.clothC2, flow: 1 }, tone: base })) }));
}
face.onclick = () => put(now);
const can = () => { const y = !!window.GrugSkins && B.dataset.step === 'start'; box.querySelectorAll('button').forEach(b => { b.disabled = !y; }); };
let at = B.dataset.step; new MutationObserver(() => { can(); if (B.dataset.step === at) return; at = B.dataset.step; if (!CALM && box.animate) box.animate([{ opacity: 0 }, { opacity: 0, offset: .4 }, { opacity: 1 }], { duration: 900, easing: 'ease-out' }); }).observe(B, { attributes: true, attributeFilter: ['data-step'] });

/* ---------- when ---------- */
const quiet = () => document.hidden || /\b(busy|is-more|is-off)\b/.test(B.className) || face.matches(':hover,:focus-visible') || old.matches(':hover,:focus-within');
const style = () => new Promise((ok, no) => { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = new URL('./feed.css', import.meta.url); l.onload = ok; l.onerror = () => no(new Error('style')); document.head.appendChild(l); });
(async () => {
  await style(); can(); while (B.classList.contains('busy')) await wait(500);
  for (;;) { await next(); can(); do await wait(EVERY); while (quiet()); }
})().catch(e => { console.warn('feed:', e); if (!now) box.remove(); });
