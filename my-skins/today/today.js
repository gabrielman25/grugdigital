/* The daily skin: one a day, a surprise until it is opened, then kept (in My skins) or thrown away, and the next one at midnight.
   mount(el, { open(skin) }): the card, in el. open: the visitor wants to use the skin they kept. Used on /my-skins/ and, in a frame (index.html here), at the
   top of the Grug Digital extension's window. What is kept of it is GrugExt.today(): { seed, id, state: 'open' | 'kept' | 'gone', days, x8, x16, key }.
   Each person has a seed of their own, so everybody gets a different skin; the kind goes by the day of the week (../days.js).
   Motion: every move is one smooth ease, nothing blinks, and with reduced motion things are just there. Haptics go through GrugPhone.feel on phones. */
import { make } from './skin.js';
const CALM = matchMedia('(prefers-reduced-motion: reduce)').matches, BOUNCE = 'cubic-bezier(.34,1.56,.64,1)', EASE = 'cubic-bezier(.2,.8,.2,1)';
const wait = ms => new Promise(ok => setTimeout(ok, CALM ? 0 : ms)), feel = k => { const p = window.GrugPhone; if (p && p.feel) p.feel(k); else if (window.GRUG_FEEL) window.GRUG_FEEL(k); };
const play = (el, frames, o) => CALM || !el.animate ? Promise.resolve() : el.animate(frames, { easing: EASE, fill: 'none', ...o }).finished.catch(() => {});
const seedOf = () => Array.from(crypto.getRandomValues(new Uint8Array(8)), v => v.toString(36).padStart(2, '0')).join('').slice(0, 16);

export async function mount(el, on = {}) {
  const X = window.GrugExt; let now = GrugToday(), kept = null, view = null, busy = false, early = null, tick = 0;
  el.classList.add('td');
  el.innerHTML = '<div class="g-pattern"></div><div class="td-say"><small></small><b></b><p class="g-num"></p><div class="td-do"></div></div>' +
    '<div class="td-stage"><span class="td-icon"></span><span class="td-floor"></span><canvas hidden></canvas></div><button class="td-open" type="button" data-haptic="roll"></button>';
  const $ = q => el.querySelector(q), small = $('small'), big = $('b'), left = $('p'), box = $('.td-do'), icon = $('.td-icon'), stage = $('.td-stage'), open = $('.td-open');
  const button = (word, pic, cls, haptic, f) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'g-btn ' + cls; b.dataset.haptic = haptic; b.innerHTML = GRUG.icon(pic); if (word) b.append(word); b.onclick = f; return b; };
  const only = (b, name) => { b.setAttribute('aria-label', name); b.title = name; return b; };
  const picture = name => { icon.innerHTML = GRUG.icon(name); };

  function dress() {   // the card, as things stand
    const s = !kept || kept.id !== now.id ? 'closed' : kept.state, next = s === 'gone', d = now.day;   // the words are about what the picture shows: today's skin, or, once it is in the trash, tomorrow's
    el.dataset.gAccent = d.accent; $('.g-pattern').dataset.gPattern = d.pattern; el.dataset.s = s;
    small.textContent = next ? 'Tomorrow' : 'Today’s skin'; big.textContent = next ? now.next.name : d.name; fit(); left.hidden = !next && s !== 'kept'; clock();
    open.hidden = s !== 'closed'; open.setAttribute('aria-label', 'Open today’s skin: ' + d.name);
    box.replaceChildren(...(s === 'closed' ? [Object.assign(document.createElement('span'), { className: 'g-btn g-btn--ink', textContent: 'Open' })] :
      s === 'open' ? [only(button('', 'trash_can', 'g-btn--icon td-bin', 'leave', bin), 'Trash it'), button('Keep', 'heart', 'g-btn--ink', 'firm', keep)] :
      s === 'kept' ? [button('Use it', 'arrow_right', 'g-btn--ink', 'tap', use)] : [button('Bring it back', 'arrow_uturn_up_left', 'g-btn--ink', 'tap', back)]));
    picture(s === 'gone' ? now.next.icon : 'gift'); icon.hidden = s === 'open' || s === 'kept';
    if (s === 'open' || s === 'kept') person(kept); else nobody();
  }
  const fit = () => big.style.setProperty('--k', Math.min(1, 7.6 / Math.max(...big.textContent.split(' ').map(w => w.length))));   // Wednesday is a long word
  function clock() {
    const t = GrugToday(); if (t.id !== now.id) { now = t; early = null; dress(); return; }
    const m = Math.ceil(t.left / 60000); left.textContent = (el.dataset.s === 'kept' ? 'Next one in ' : 'in ') + (m >= 60 ? (m / 60 | 0) + ' h ' + m % 60 + ' min' : m + ' min');
  }

  /* ---------- the character ---------- */
  let mood = { f: null, t: 0 };
  const MOVES = {   // u: 0 to 1, w: up and down again
    land: (u, w) => ({ y: 26 * Math.pow(1 - Math.min(1, u * 1.6), 2) + 1.2 * Math.sin(Math.max(0, u - .62) * Math.PI / .38), turn: 2 * Math.PI * (1 - Math.pow(1 - u, 3)), rx: 2.2 * (1 - u), lx: 2.2 * (1 - u) }),
    cheer: (u, w) => ({ y: 5 * Math.abs(Math.sin(u * 2 * Math.PI)) * (1 - u * .4), rx: 2.8 * w, lx: 2.8 * w, hx: -.2 * w }),
    wave: (u, w) => ({ rz: 0, rx: 2.7 * Math.min(1, w * 2), wag: .35 * Math.sin(u * 6 * Math.PI) * w, hz: .12 * w })
  }, LONG = { land: 1.15, cheer: 1.3, wave: 1.8 }, off = {};
  const act = k => { if (view && !CALM) mood = { f: MOVES[k], t: 0, s: LONG[k] }; };
  function walk(p, t, dt) {
    const k = p.skin; let g = {}; dt = Math.min(dt, .05);
    if (mood.f) { mood.t += dt / mood.s; if (mood.t >= 1) { mood.f = null; off.turn = 0; } else g = mood.f(mood.t, Math.sin(mood.t * Math.PI)); }
    for (const n of ['y', 'hx', 'hz', 'rx', 'lx', 'wag']) off[n] = (off[n] || 0) + ((g[n] || 0) - (off[n] || 0)) * (1 - Math.exp(-dt * 26));
    k.head.rotation.set(.03 * Math.sin(t * 1.3) + off.hx, .09 * Math.sin(t * .7), off.hz); k.rightArm.rotation.set(.06 * Math.sin(t * 1.5) - off.rx, 0, -.07 - .03 * Math.sin(t * 1.5) + off.wag); k.leftArm.rotation.set(-.06 * Math.sin(t * 1.5) - off.lx, 0, .07 + .03 * Math.sin(t * 1.5));
    p.position.y = off.y + .12 * Math.sin(t * 1.5); p.rotation.y = g.turn || 0; floor.style.scale = String(Math.max(.35, 1 - off.y / 30));
  }
  const floor = $('.td-floor');
  async function person(s, how) {
    const c = $('canvas'), skin = s.x8; if (person.on === skin && view) { c.hidden = false; floor.hidden = false; if (how) act(how); return; } person.on = skin;
    c.hidden = false; floor.hidden = false;
    try {
      if (!view) { await script(); view = new skinview3d.SkinViewer({ canvas: c, width: stage.clientWidth, height: stage.clientHeight }); view.fov = 30; view.zoom = .8; view.controls.enablePan = view.controls.enableZoom = false; view.playerWrapper.rotation.y = -.42;
        new ResizeObserver(() => { if (stage.clientWidth) { view.width = stage.clientWidth; view.height = stage.clientHeight; } }).observe(stage); if (!CALM) view.animation = new skinview3d.FunctionAnimation(walk); }
      view.loadSkin(s.x16, { model: 'default' }); view.renderPaused = false; if (how) act(how);
    } catch (e) {   // no WebGL: the same character, standing still
      view = null; const KIT = await import('../../skins/experimental/heads/heads.js'), i = new Image(); i.src = s.x16; await i.decode(); const f = document.createElement('canvas'); f.width = f.height = 128; const x = f.getContext('2d'); x.drawImage(i, 0, 0);
      const flat = document.createElement('canvas'); flat.className = 'is-flat'; KIT.figure(flat, { size: 128, rgba: x.getImageData(0, 0, 128, 128).data }, false, -.42, 420); $('canvas').replaceWith(flat);
    }
  }
  function nobody() { person.on = null; $('canvas').hidden = true; floor.hidden = true; if (view) view.renderPaused = true; }

  /* ---------- a shower of the brand's colours: each piece falls once ---------- */
  function shower() {
    if (CALM || !el.animate) return; const d = document.createElement('div'), W = el.clientWidth, H = el.clientHeight; d.className = 'td-rain'; d.setAttribute('aria-hidden', 'true');
    const C = ['lime', 'yellow', 'teal', 'pink', 'white', 'blue', 'orange'].filter(c => c !== now.day.accent);
    for (let i = 0; i < 34; i++) { const s = document.createElement('i'), r = Math.random, w = 6 + r() * 8; s.style.cssText = `left:${W * (.5 + r() * .46)}px;width:${w}px;height:${w * (i % 3 ? 1 : .5)}px;border-radius:${i % 4 ? 2 : 50}${i % 4 ? 'px' : '%'};background:var(--g-${C[i % C.length]})`; d.appendChild(s);
      const x = (r() - .6) * W * .6, up = H * (.35 + r() * .5), turn = (r() - .5) * 700; s.animate([{ transform: `translate(0,${H}px) rotate(0)`, easing: 'cubic-bezier(.15,.7,.4,1)' }, { transform: `translate(${x * .6}px,${H - up - H * .1}px) rotate(${turn * .5}deg)`, offset: .38, easing: 'cubic-bezier(.5,0,.8,.6)' }, { transform: `translate(${x}px,${H + 20}px) rotate(${turn}deg)` }], { duration: 1500 + r() * 900, delay: r() * 120, fill: 'both' }); }
    el.appendChild(d); setTimeout(() => d.remove(), 2700);
  }

  /* ---------- what the visitor does ---------- */
  const ready = () => early || (early = make((kept && kept.seed || (ready.seed = ready.seed || seedOf())) + '-' + now.id, now.day.like)), put = o => X.today(kept = { ...kept, ...o });
  open.onpointerenter = () => { ready().catch(() => { early = null; }); };   // a head start: it is made while the finger is still on its way
  open.onclick = async () => {
    if (busy) return; busy = true; feel('roll'); el.dataset.s = 'busy'; big.textContent = now.day.name; fit();
    const shake = CALM || !icon.animate ? null : icon.animate([{ transform: 'none' }, { transform: 'scale(1.1,.92) rotate(-5deg)' }, { transform: 'scale(.96,1.08) rotate(5deg)' }, { transform: 'scale(1.08,.95) rotate(-4deg)' }, { transform: 'none' }], { duration: 620, easing: 'ease-in-out', iterations: Infinity });
    try {
      const day = now.id, seed = kept && kept.seed || (ready.seed = ready.seed || seedOf()), [files] = await Promise.all([ready(), wait(900)]);
      await put({ seed, id: day, state: 'open', days: (kept && kept.days || 0) + 1, key: '', ...files });
      await play(icon, [{ transform: 'none', opacity: 1 }, { transform: 'scale(.86)', opacity: 1, offset: .35 }, { transform: 'scale(1.7)', opacity: 0 }], { duration: 420 });
      feel('double'); dress(); act('land'); shower(); rise();
    } catch (e) { console.error(e); early = null; dress(); small.textContent = 'Try again'; }
    if (shake) shake.cancel(); busy = false; if (early) setTimeout(() => { const b = box.lastElementChild; if (b && document.activeElement === document.body) b.focus({ preventScroll: true }); }, 60);
  };
  const rise = all => { [...box.children].forEach((b, i) => play(b, [{ transform: 'translateY(14px) scale(.9)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 420, delay: 90 + i * 70, easing: BOUNCE, fill: 'backwards' })); if (all) [small, big, left].forEach((t, i) => play(t, [{ transform: 'translateY(10px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 380, delay: i * 45, fill: 'backwards' })); };
  const skin = () => ({ kind: 'daily', ids: [kept.id], name: now.day.name, x8: kept.x8, x16: kept.x16 });
  async function keep() {
    if (busy) return; busy = true; feel('double');
    try { const key = await X.keep(skin()); await put({ state: 'kept', key }); dress(); act('cheer'); shower(); rise(true); } catch (e) { console.error(e); }
    busy = false;
  }
  async function bin() {
    if (busy) return; busy = true; feel('leave');
    try { await play($('canvas'), [{ transform: 'none', opacity: 1 }, { transform: 'scale(1.06)', opacity: 1, offset: .25 }, { transform: 'translateY(40%) scale(.1) rotate(-14deg)', opacity: 0 }], { duration: 460, easing: 'cubic-bezier(.5,0,.8,.5)' }); await put({ state: 'gone', key: '' }); dress(); play(icon, [{ transform: 'scale(.4)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 480, easing: BOUNCE }); rise(true); } catch (e) { console.error(e); }
    busy = false;
  }
  async function back() { if (busy) return; busy = true; feel('tap'); try { await put({ state: 'open' }); dress(); act('land'); rise(true); } catch (e) { console.error(e); } busy = false; }
  function use() { feel('tap'); act('wave'); if (on.open) on.open({ key: kept.key, ...skin() }); }

  X.on(async what => { if (what !== 'today' || busy) return; const v = await X.today(); if (JSON.stringify(v) !== JSON.stringify(kept)) { kept = v; dress(); } });
  kept = await X.today().catch(() => null); dress();
  tick = setInterval(clock, 20000); document.addEventListener('visibilitychange', () => { if (!document.hidden) clock(); if (view) view.renderPaused = document.hidden || !person.on; });
  if (el.dataset.s === 'kept') setTimeout(() => act('wave'), 500);
  return { stop: () => clearInterval(tick) };
}
let loading = null;
function script() { if (window.skinview3d) return Promise.resolve(); return loading || (loading = new Promise((ok, no) => { const s = document.createElement('script'); s.src = '/static/vendor/skinview3d-3.4.2.bundle.js'; s.onload = ok; s.onerror = no; document.head.appendChild(s); })); }
