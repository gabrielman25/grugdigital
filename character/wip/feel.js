/* How the editor feels (December 2026): soft UI sounds on hover, click and the editor's own events, from the site's one
   synth (static/sfx.js, GrugSfx.tap: the same soft "tok" the games use, never a loud beep), and the hooks the CSS
   transitions in wip.css hang on (a pane that just opened, cards that just arrived).
   Sounds start after the first tap or key (browsers keep audio off until then). "Sounds" in Backgrounds turns them off;
   the choice is kept in this browser (localStorage 'grug.newbody.sounds'). */
const KEY = 'grug.newbody.sounds';
let ctx = null, out = null, on = true, lastHover = 0, lastAny = 0;
try { on = localStorage.getItem(KEY) !== 'off'; } catch (e) {}

function audio() {
  if (!window.GrugSfx) return null;
  if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); out = ctx.createGain(); out.gain.value = 0.9; out.connect(ctx.destination); } catch (e) { return null; } }
  if (ctx.state === 'suspended') ctx.resume().catch(() => {});
  return ctx;
}
// kind: select (a pick), open (a tab or a sheet), close (taking off, going back), count (a surprise / random), deny, hover
export function sound(kind = 'select', o = {}) {
  if (!on) return; const now = performance.now();
  if (kind === 'hover') { if (now - lastHover < 70 || now - lastAny < 120) return; lastHover = now; } else lastAny = now;
  const c = audio(); if (!c || c.state !== 'running') return;
  try { GrugSfx.tap(c, out, Object.assign({ kind }, o)); } catch (e) {}
}
export const sounds = { get on() { return on; }, set(v) { on = !!v; try { localStorage.setItem(KEY, on ? 'on' : 'off'); } catch (e) {} if (on) sound('select'); } };

// what plays for what: read from the element itself, so every button on the page is covered, old and new
function kindOf(t) {
  if (t.closest('#tabs button, #modeSeg button, .wb-subtabs button')) return 'open';
  if (t.closest('.wb-wearing button, [aria-label="Resize"]')) return 'close';
  if (t.closest('.wb-rand, #randomHead, .wb-qbtn.is-main')) return 'count';
  if (t.closest('.wb-card.is-on')) return 'close';   // tapping what she has on: off again (or back to what was before)
  return 'select';
}
const CLICKABLE = 'button, .g-pill, .wb-card, .wb-choice, .wb-dot, .wb-pat, summary, label.g-btn, input[type=range]';
addEventListener('pointerdown', e => {
  const t = e.target.closest && e.target.closest(CLICKABLE); audio();
  if (!t || t.disabled) return;
  if (t.matches('input[type=range]')) { sound('hover', { pitch: -3 }); return; }
  sound(kindOf(t), t.closest('.wb-card, .wb-choice, .wb-dot, .wb-pat') ? { pitch: (Math.random() - 0.5) * 2 } : {});
}, true);
addEventListener('keydown', () => audio(), { once: true });
// hovering: a very small, high tick as the pointer reaches something new (mouse only; not on touch)
let hoverEl = null;
addEventListener('pointerover', e => {
  if (e.pointerType !== 'mouse') return;
  const t = e.target.closest && e.target.closest(CLICKABLE); if (t === hoverEl) return; hoverEl = t;
  if (t && !t.disabled) sound('hover');
}, true);
// sliders: the filled part of the track follows the value (--p), the number gives a little bump
export function paintRange(r) { const p = (+r.value - +r.min) / Math.max(1e-9, +r.max - +r.min) * 100; r.style.setProperty('--p', p.toFixed(1) + '%'); }
export function paintRanges(root = document) { root.querySelectorAll('input[type=range]').forEach(paintRange); }
addEventListener('input', e => { const r = e.target; if (r.matches && r.matches('input[type=range]')) { paintRange(r); const o = r.parentNode && r.parentNode.querySelector('output');
  if (o) { o.classList.remove('bump'); void o.offsetWidth; o.classList.add('bump'); clearTimeout(o._t); o._t = setTimeout(() => o.classList.remove('bump'), 160); } } }, true);
addEventListener('wip:ready', () => paintRanges());
addEventListener('click', () => setTimeout(paintRanges, 30), true);
// a slider being dragged: a soft tick every few steps
addEventListener('input', e => { const r = e.target; if (!r.matches || !r.matches('input[type=range]')) return;
  const step = Math.round(+r.value / Math.max(1, (+r.max - +r.min) / 16)); if (step !== r._feelStep) { r._feelStep = step; sound('hover', { pitch: (+r.value - +r.min) / (+r.max - +r.min) * 8 - 4 }); } }, true);

// the panes: whichever one just opened plays its entrance (wip.css .wb-enter), the cards arrive one after another
const mo = new MutationObserver(list => {
  for (const m of list) {
    if (m.type === 'attributes' && m.target.classList.contains('wb-pane') && m.target.classList.contains('is-on') && !(m.oldValue || '').includes('is-on')) {
      const p = m.target; p.classList.remove('wb-enter'); void p.offsetWidth; p.classList.add('wb-enter');
    }
    if (m.type === 'childList') { let i = 0; for (const n of m.addedNodes) if (n.classList && n.classList.contains('wb-card')) { n.style.setProperty('--d', Math.min(i++, 12) * 28 + 'ms'); n.classList.add('wb-in'); } }
  }
});
addEventListener('DOMContentLoaded', () => mo.observe(document.querySelector('#panel') || document.body, { subtree: true, attributes: true, attributeFilter: ['class'], attributeOldValue: true, childList: true }));
if (document.readyState !== 'loading') mo.observe(document.querySelector('#panel') || document.body, { subtree: true, attributes: true, attributeFilter: ['class'], attributeOldValue: true, childList: true });
// a picture arriving in a card fades in (the grey stand-in fades out under it)
new MutationObserver(list => { for (const m of list) for (const n of m.addedNodes) if (n.tagName === 'IMG' && !n.classList.contains('wb-skel') && n.closest && n.closest('.wb-pic')) n.classList.add('wb-fadein'); })
  .observe(document.body, { subtree: true, childList: true });

// the editor's look: light or dark, and the accent colour (a kit colour, or any colour) - kept in this browser
const LOOK = 'grug.newbody.look';
export const ACCENTS = ['lime', 'yellow', 'orange', 'pink', 'purple', 'blue', 'teal', 'green'];
export function look(o) {
  let cur = { theme: 'light', accent: 'lime', custom: null };
  try { Object.assign(cur, JSON.parse(localStorage.getItem(LOOK) || '{}')); } catch (e) {}
  if (o) { Object.assign(cur, o); try { localStorage.setItem(LOOK, JSON.stringify(cur)); } catch (e) {} }
  const b = document.body; b.dataset.gTheme = cur.theme;
  for (const k of ['--g-accent', '--g-accent-lo', '--g-accent-deep', '--g-accent-glow', '--g-accent-text', '--g-on-accent']) b.style.removeProperty(k);
  if (cur.custom) {   // her own colour: the accent and its lighter, deeper and readable sides worked out from it
    const c = cur.custom, lum = (() => { const n = parseInt(c.slice(1), 16), r = n >> 16, g = n >> 8 & 255, bl = n & 255; return (0.299 * r + 0.587 * g + 0.114 * bl) / 255; })();
    b.dataset.gAccent = 'custom'; b.style.setProperty('--g-accent', c); b.style.setProperty('--g-accent-glow', `color-mix(in srgb, ${c} 60%, white)`);
    b.style.setProperty('--g-accent-lo', `color-mix(in srgb, ${c} 80%, black)`); b.style.setProperty('--g-accent-deep', `color-mix(in srgb, ${c} 70%, black)`);
    b.style.setProperty('--g-accent-text', cur.theme === 'dark' ? `color-mix(in srgb, ${c} 70%, white)` : `color-mix(in srgb, ${c} 75%, black)`);
    b.style.setProperty('--g-on-accent', lum > 0.6 ? '#1F1A17' : '#FFFFFF');
  } else b.dataset.gAccent = cur.accent;
  return cur;
}
look();
