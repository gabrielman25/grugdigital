/* man-page.js: him in the page. The Her | Him switch over the view, his body types and sliders (Character, Body, Shape), what
   the character file says about him, and what Randomize does for him.
   Each body keeps its own look: switching puts the one that leaves away (an exportLook, for this visit) and brings the other
   back as it was. The first time he comes as default-him.json. A character file is one character: with him in it, it has
   him: { on, sliders }; a file without that is her, as before. */
import { MAN_SLIDERS } from './man.js';
const TYPES = [['slim', 'Slim', 0], ['fit', 'Fit', 35], ['big', 'Big', 70], ['max', 'Maxed', 100]];
const HAIR = ['Buzz', 'Crop', 'Side part', 'Spiky', 'Curtains', 'Mohawk', 'Swoop & flick', 'Puff', 'Buzz', 'Side part'], HAIR_COL = ['#1b1b1f', '#3b2418', '#5a3a22', '#8a5a2c', '#c98f3a', '#e3c06a', '#b5482a', '#8c8c94'];
const FACES = ['simple dot', 'white almond eye', 'huge round stare', 'shocked wide eye', 'angry squint', 'half-lidded dot', 'bored half-lid', 'tall oval', 'bored white eye', 'raised small dot', 'tilted white eye', 'white half-moon eye'], BROWS = ['bold thick arch', 'bold thick slant', 'flat straight', 'short flat', 'bold sharp slant', 'flat squared', 'scar cut', 'long flat taper'];
const pick = a => a[Math.floor(Math.random() * a.length)];
export function makeManPage(ctx) {
  const { man, setMan, manShape, el, $, slider, setSlider, setMorphRows, exportLook, importLook, studioSet, studioOpts, busyHead } = ctx;
  const bank = { her: null, him: null }, S = {}; let busy = false, seg = null, shape = null;
  // ---------- his numbers ----------
  function put(v) { for (const [k, , lo, hi, def] of MAN_SLIDERS) { const x = v && v[k] != null ? +v[k] : def; man.v[k] = Math.max(lo, Math.min(hi, isFinite(x) ? x : def)); if (S[k]) { S[k].value = man.v[k]; S[k].parentNode.querySelector('output').textContent = Math.round(man.v[k]); } } if (man.on) reshape(); mark(); }
  // his body and what he wears change in one go, so nothing is torn while a slider moves: as often as sewing them again allows
  let due = 0, timer = 0;
  function reshape() { if (timer) return; const run = () => { timer = 0; const t = performance.now(); manShape(); ctx.refit(); due = performance.now() + Math.min(300, (performance.now() - t) * 0.5); }; const wait = due - performance.now(); if (wait <= 0) run(); else timer = setTimeout(run, wait); }
  const write = () => man.on ? { on: true, sliders: { ...man.v } } : null;
  function read(h) { const on = !!(h && h.on); if (!on && !man.on) return; if (on) put(h.sliders); if (on !== man.on) { setMan(on); show(); } }
  // ---------- the switch ----------
  const css = el('style', { textContent: `.wb-who{position:absolute;left:1rem;top:1rem;z-index:4;display:flex;gap:.2rem;padding:.25rem;border-radius:999px;background:var(--g-surface);box-shadow:var(--g-shadow,0 4px 14px rgba(0,0,0,.12))}
.wb-who button{border:0;border-radius:999px;padding:.45rem .95rem;min-height:2.2rem;background:none;color:var(--g-text);font:800 var(--g-fs-sm)/1 var(--g-font);cursor:pointer}
.wb-who button.is-on{background:var(--g-lime,#9be338);color:#14210a}
.wb-who.is-busy{pointer-events:none}
body.is-playing .wb-who{display:none}
.wb-status{top:4.6rem}
.wb-still{position:absolute;pointer-events:none;transition:opacity .22s ease;z-index:1}` }); document.head.append(css);
  seg = el('div', { class: 'wb-who', role: 'group' }); for (const [on, t] of [[false, 'Her'], [true, 'Him']]) { const b = el('button', { textContent: t }); b.dataset.him = on ? '1' : ''; b.onclick = () => swap(on); seg.append(b); } $('#view').append(seg);
  function mark(on = man.on) { if (seg) seg.querySelectorAll('button').forEach(b => { const y = !!b.dataset.him === on; b.classList.toggle('is-on', y); b.setAttribute('aria-pressed', y); });
    if (shape) shape.querySelectorAll('.wb-choice').forEach((b, i) => b.classList.toggle('is-on', Math.abs(TYPES[i][2] - man.v.build) < 1)); }
  // the one that leaves stays in the picture, still, until the other is ready; then one fades into the other
  let pic = null;
  function cover(V) { const c = ctx.still(), b = c.getBoundingClientRect(), v = V.getBoundingClientRect(); pic = el('canvas', { className: 'wb-still' }); pic.width = c.width; pic.height = c.height; pic.getContext('2d').drawImage(c, 0, 0); Object.assign(pic.style, { left: b.left - v.left + 'px', top: b.top - v.top + 'px', width: b.width + 'px', height: b.height + 'px' }); c.after(pic); }
  function uncover() { const p = pic; pic = null; if (!p) return; p.style.opacity = 0; setTimeout(() => p.remove(), 260); }
  async function swap(on) {
    if (busy || on === man.on) return; busy = true; seg.classList.add('is-busy'); mark(on); const V = $('#view');
    try { bank[man.on ? 'him' : 'her'] = JSON.parse(JSON.stringify(exportLook())); if (ctx.catalog()) ctx.catalog().hold(true); cover(V);
      const kept = bank[on ? 'him' : 'her'] || await (await fetch(on ? './default-him.json' : './default.json')).json(), o = JSON.parse(JSON.stringify(kept)); delete o.view; delete o.textures; if (o.studio) o.studio = { accessories: {}, ...o.studio };
      ctx.bareShoes(); await importLook(o, true); await new Promise(r => setTimeout(r, 120));
    } catch (e) { console.warn('switch', e); } finally { dispatchEvent(new Event('wip:who')); uncover(); busy = false; seg.classList.remove('is-busy'); mark(); if (ctx.catalog()) { ctx.catalog().swapped(); ctx.catalog().hold(false); } }
  }
  // ---------- Character, Body, Shape ----------
  let herShape = [];
  function shapeUI(presets) {
    const host = $('#bodyPresets').parentNode; herShape = [$('#bodyPresets'), host.querySelector('details')];
    shape = el('div'); const row = el('div'), more = el('details', { class: 'wb-adv' }), box = el('div'); more.append(el('summary', { textContent: 'Fine tune' }), box); shape.append(row, more); host.append(shape);
    presets(row, TYPES.map(([id, label, b]) => [id, label, () => put({ ...man.v, build: b })]));
    for (const [k, label, lo, hi, def] of MAN_SLIDERS) S[k] = slider(box, k === 'build' ? 'Size' : label, lo, hi, def, v => Math.round(v), v => { man.v[k] = v; reshape(); mark(); });
    S.hand = slider(box, 'Hand size', 80, 240, 160, v => (v / 100).toFixed(1) + '×', v => setSlider('handSize', v)); show();
  }
  function show() {
    const on = man.on; for (const e of herShape) if (e) e.hidden = on; if (shape) shape.hidden = !on; setMorphRows(['Ankle', 'Calf', 'Thigh'], !on);
    const s = document.querySelector('#startFresh span'); if (s) s.textContent = `Take off all ${on ? 'his' : 'her'} clothes and accessories`; mark();
  }
  // ---------- Randomize ----------
  function randomBody() { const v = { build: Math.round(Math.random() ** 0.9 * 100) }; for (const [k, , lo, hi] of MAN_SLIDERS) if (k !== 'build') v[k] = k === 'ManBelly' ? (Math.random() < 0.25 ? Math.round(Math.random() * 60) : 0) : Math.round((Math.random() + Math.random() - 1) * 0.45 * (Math.random() < 0.5 ? hi : -lo)); put(v); }
  function randomHead() { const o = studioOpts(); if (!o) return; const at = (L, names) => { const i = L.findIndex(q => (q.name || q) === pick(names)); return i < 0 ? 0 : i; }, c = pick(HAIR_COL);
    studioSet({ head: pick(o.heads), headSize: +(0.95 + Math.random() * 0.2).toFixed(2), hair: pick(HAIR), hairColor: c, browColor: c, eyes: at(o.eyes, FACES), brows: at(o.brows, BROWS), mouth: Math.floor(Math.random() * o.mouths.length) }); setTimeout(ctx.syncHeadUI, 400); if (ctx.toon()) ctx.toon().roll(); }
  return { on: () => man.on, busy: () => busy, write, read, swap, shapeUI, randomBody, randomHead, bank };
}
