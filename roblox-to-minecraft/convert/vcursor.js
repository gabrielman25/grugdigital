/* ===== The converter's own mouse cursor (December 2026, the owner's call) =====
   The page keeps the mouse locked (pointer lock) and draws its own arrow, so turning the camera with the right button
   never hides the cursor or brings up the browser's "press Esc" notice. The browser still shows that notice
   whenever the lock starts: once at the first click, and again after Esc or after the window loses focus.

   The cursors are the owner's (Kenney's Cursor Pack, cursors/): an arrow, a pointing hand on things to press, an open hand
   over the world (drag it round) and a closed one while you do, an I-beam in the username bar, arrows on the drag handles,
   the 'opens elsewhere' arrow on links and billboards, a no-entry sign on what can't be pressed, a spinner while a
   username is looked up, a shovel over Spleef's snow.
   The arrow is moved straight from each mouse event (a transform on one element), never waiting for the game's frame,
   so it is always where the mouse is. What the arrow does:
   - over the panel and the buttons: presses, clicks, drags (the panel's edge, sliders) and the wheel (scrolling), sent
     to whatever is under it;
   - over the world (#scenery): left click is the world's click (Spleef, the billboards), the wheel zooms, and the
     right button held turns the camera, with the arrow staying where it is;
   - in shift lock and first person (while playing) the arrow goes and the mouse turns the camera; a click is the
     middle of the screen.
   Esc (the browser frees the mouse) is passed on as an Escape key press. The next click locks it again. Pushing the
   arrow against the very top or bottom of the screen lets the mouse go too (for the browser's bar or the taskbar).
   Phones and tablets never use any of this. window.GRUG_VC is what the world (play/lobby.js) calls. */
(() => {
'use strict';
const FINE = matchMedia('(pointer: fine)').matches && !matchMedia('(pointer: coarse)').matches;
if (window.GRUG_IN || !FINE || !document.documentElement.requestPointerLock) { window.GRUG_VC = { on: false }; return; }

const root = document.documentElement, stage = () => document.getElementById('scenery');
const world = () => { const f = stage(); try { return f && f.contentWindow && f.contentWindow.GRUG_LOBBY; } catch (e) { return null; } };
const st = { edge: 0, x: innerWidth / 2, y: innerHeight / 2, locked: false, mine: false, away: false, rmb: false, left: null, range: null, hand: false, hidden: false };

/* ---------- the arrow (and a hand over things that can be clicked) ---------- */
// the cursors: Kenney's Cursor Pack (vector, outline; the owner's), one for each thing under the arrow.
// [file, hotspot x, hotspot y] in the pictures' own 32 x 32
const CUR = { arrow: ['arrow', 3, 3], hand: ['hand', 10, 2], open: ['open', 16, 14], grab: ['grab', 16, 14], text: ['text', 16, 16], ew: ['ew', 16, 16],
  ns: ['ns', 16, 16], link: ['link', 2, 2], no: ['no', 2, 2], busy: ['busy', 16, 16], dig: ['dig', 6, 6] };
const BASE = new URL('cursors/', document.currentScript ? document.currentScript.src : location.href).href, SIZE = 40;
const cur = document.createElement('img');
cur.id = 'vcursor'; cur.alt = ''; cur.setAttribute('aria-hidden', 'true'); cur.draggable = false;
cur.style.cssText = `position:fixed;left:0;top:0;width:${SIZE}px;height:${SIZE}px;z-index:2147483647;pointer-events:none;display:none;will-change:transform`;
let kind = 'arrow'; cur.src = BASE + 'arrow.svg';
Object.values(CUR).forEach(([f]) => { const i = new Image(); i.src = BASE + f + '.svg'; });   // ready before they're needed
const style = document.createElement('style');
// without the lock (before the first click, after Esc) the same pictures are the real cursor
const css = k => `url(${BASE}${CUR[k][0]}.svg) ${CUR[k][1]} ${CUR[k][2]}`;
style.textContent = 'html.vlock,html.vlock *{cursor:none!important}html.vlock .vhov{filter:brightness(1.07)}'
  + `html{cursor:${css('arrow')},auto}button,a[href],label,[role=tab],[role=button],summary,.t,.tile{cursor:${css('hand')},pointer}`
  + `a[target=_blank]{cursor:${css('link')},alias}input[type=search],input[type=text]{cursor:${css('text')},text}`
  + `#resizer{cursor:${css('ew')},col-resize}#grip{cursor:${css('ns')},row-resize}button:disabled{cursor:${css('no')},not-allowed}`;
document.head.appendChild(style);
const mount = () => document.body.appendChild(cur);
if (document.body) mount(); else addEventListener('DOMContentLoaded', mount);
const place = () => { const c = CUR[kind], k = SIZE / 32; cur.style.transform = `translate3d(${st.x - c[1] * k}px,${st.y - c[2] * k}px,0)`; };
const setKind = k => { if (k === kind || !CUR[k]) return; kind = k; cur.src = BASE + CUR[k][0] + '.svg'; place(); };
const setHand = on => setKind(on ? 'hand' : 'arrow');
const show = () => { const hide = !st.locked || capturing(); if (hide !== st.hidden || cur.style.display === '') { st.hidden = hide; cur.style.display = hide ? 'none' : 'block'; } };
const capturing = () => { const w = world(); return !!(w && w.captures()); };

/* ---------- what is under the arrow ---------- */
const at = () => document.elementFromPoint(st.x, st.y);
const onWorld = el => el === stage();
const local = () => { const r = stage().getBoundingClientRect(); return [st.x - r.left, st.y - r.top]; };
const CLICKABLE = 'button,a[href],label,[role=tab],[role=button],input,summary,[data-body],[data-res],.t,.tile,.chip';
let hov = null, hovQueued = false;
const hover = () => {
  hovQueued = false; if (!st.locked) return;
  const el = at(); let k = 'arrow', h = null;
  if (st.rmb) k = 'grab';
  else if (el && onWorld(el)) { const w = world(), [x, y] = local(), hot = w && w.hot(x, y); k = hot === 'ad' ? 'link' : hot === 'snow' ? 'dig' : 'open'; }
  else if (el) {
    h = el.closest(CLICKABLE);
    if (el.closest('#resizer')) k = 'ew'; else if (el.closest('#grip')) k = 'ns';
    else if (el.closest('input[type=search],input[type=text],textarea')) k = 'text';
    else if (h && (h.disabled || h.getAttribute('aria-disabled') === 'true')) k = 'no';
    else if (h && h.matches('a[target=_blank]')) k = 'link';
    else if (h) k = 'hand';
  }
  if (k !== 'grab' && document.querySelector('#whoSpin:not([hidden])') && (k === 'arrow' || k === 'open')) k = 'busy';   // a username is being looked up
  if (h !== hov) { if (hov) hov.classList.remove('vhov'); hov = h; if (h) h.classList.add('vhov'); }
  setKind(k);
};
const queueHover = () => { if (!hovQueued) { hovQueued = true; requestAnimationFrame(hover); } };

/* ---------- pressing things that aren't the world: the same events a real mouse would send ---------- */
const opts = (b, extra) => Object.assign({ bubbles: true, cancelable: true, composed: true, view: window, clientX: st.x, clientY: st.y, screenX: st.x, screenY: st.y, button: b, buttons: b === 0 ? 1 : b === 2 ? 2 : 4, pointerId: 1, pointerType: 'mouse', isPrimary: true }, extra || {});
const fire = (el, type, b, extra) => { if (!el) return; const E = /^pointer/.test(type) ? PointerEvent : MouseEvent; el.dispatchEvent(new E(type, opts(b, extra))); };
const common = (a, b) => { if (!a || !b) return null; for (let n = a; n; n = n.parentElement) if (n.contains(b)) return n; return null; };
const FOCUSABLE = 'input,textarea,select,button,a[href],[tabindex]';
const rangeAt = (el, x) => { const r = el.getBoundingClientRect(), lo = +el.min || 0, hi = el.max === '' ? 100 : +el.max, stp = +el.step || 1;
  let v = lo + Math.min(1, Math.max(0, (x - r.left) / r.width)) * (hi - lo); v = Math.round((v - lo) / stp) * stp + lo;
  if (String(v) !== el.value) { el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); } };

function down(b) {
  const el = at(); if (!el) return;
  if (b === 2) { st.rmb = true; const w = world(); if (w) w.rmb(true); setKind('grab'); return; }   // the camera turns, anywhere (as in Roblox)
  if (b !== 0) return;
  if (onWorld(el) || capturing()) { const w = world(); if (w) { const [x, y] = local(); w.click(x, y); } try { stage().focus(); } catch (e) {} return; }
  fire(el, 'pointerdown', 0); fire(el, 'mousedown', 0);
  const f = el.closest(FOCUSABLE);
  if (f) { try { f.focus({ preventScroll: true }); } catch (e) {} }
  else if (document.activeElement && document.activeElement !== document.body) try { document.activeElement.blur(); } catch (e) {}
  if (el.matches('input[type=range]')) { st.range = el; rangeAt(el, st.x); }
  st.left = el;
}
function up(b) {
  if (b === 2) { st.rmb = false; const w = world(); if (w) w.rmb(false); queueHover(); return; }
  if (b !== 0 || !st.left) return;
  const el = at() || st.left, from = st.left; st.left = null;
  fire(el, 'pointerup', 0, { buttons: 0 }); fire(el, 'mouseup', 0, { buttons: 0 });
  if (st.range) { st.range.dispatchEvent(new Event('change', { bubbles: true })); st.range = null; return; }
  const c = common(from, el);
  if (c) {
    const file = c.closest('label') ? c.closest('label').querySelector('input[type=file]') || (c.closest('label').htmlFor && document.getElementById(c.closest('label').htmlFor)) : c.matches('input[type=file]') ? c : null;
    if (file || c.closest('a[href][target=_blank]')) st.away = true;   // a file picker or a new tab is about to take the focus: that isn't Esc
    fire(c, 'click', 0, { buttons: 0, detail: 1 });
  }
}

/* ---------- the lock ---------- */
function lock(x, y) {
  if (x != null) { st.x = x; st.y = y; place(); }
  if (document.pointerLockElement === root) return;
  try { const p = root.requestPointerLock(); if (p && p.catch) p.catch(() => {}); } catch (e) {}
}
document.addEventListener('pointerlockchange', () => {
  const was = st.locked; st.locked = document.pointerLockElement === root; root.classList.toggle('vlock', st.locked);
  show(); place();
  if (st.locked) { st.away = false; queueHover(); return; }
  if (hov) { hov.classList.remove('vhov'); hov = null; }
  const w = world(); if (w) w.unlocked(); st.rmb = false; st.left = null; st.range = null;
  if (!was || st.mine) { st.mine = false; return; }
  // the browser let go of the mouse: Esc, unless the window lost the focus (another tab, a file picker, alt-tab)
  setTimeout(() => { if (!st.away && document.hasFocus() && document.visibilityState === 'visible') dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', code: 'Escape', bubbles: true })); st.away = false; }, 80);
});
document.addEventListener('pointerlockerror', () => { st.locked = false; root.classList.remove('vlock'); show(); });
addEventListener('blur', () => { st.away = true; });
document.addEventListener('visibilitychange', () => { if (document.visibilityState !== 'visible') st.away = true; });

/* ---------- the mouse ---------- */
// without the lock the real cursor is used as it is: the arrow just keeps up with it, and the first press locks
addEventListener('mousemove', e => {
  if (!e.isTrusted) return;
  if (!st.locked) { st.x = e.clientX; st.y = e.clientY; return; }
  const dx = e.movementX, dy = e.movementY;
  if (st.rmb || capturing()) { const w = world(); if (w) w.look(dx, dy); show(); return; }   // the arrow stays put while the camera turns
  show();
  // pushed against the very top or bottom of the screen: you're after the browser's bar or the taskbar, so the mouse is
  // let go (the owner's call). The browser puts its own cursor back where the lock began; the next click takes it again.
  if ((st.y <= 0 && dy < -1) || (st.y >= innerHeight - 1 && dy > 1)) { if (++st.edge > 2) { st.edge = 0; GRUG_VC.free(); return; } } else st.edge = 0;
  st.x = Math.min(innerWidth - 1, Math.max(0, st.x + dx)); st.y = Math.min(innerHeight - 1, Math.max(0, st.y + dy)); place();
  if (st.left) { fire(st.left, 'pointermove', 0); fire(st.left, 'mousemove', 0); if (st.range) rangeAt(st.range, st.x); }
  queueHover();
}, true);
addEventListener('mousedown', e => {
  if (!e.isTrusted) return;
  if (e.button === 3 || e.button === 4) { e.preventDefault(); return; }
  if (!st.locked) {   // a real press: it does its own thing, and the mouse is ours from now on
    if (e.button === 2) { lock(e.clientX, e.clientY); st.rmb = true; const w = world(); if (w) w.rmb(true); e.preventDefault(); return; }
    lock(e.clientX, e.clientY); if (e.button === 0) st.left = e.target; return;   // its release may come after the lock: up() finishes the click then
  }
  e.preventDefault(); e.stopPropagation(); down(e.button);
}, true);
addEventListener('mouseup', e => {
  if (!e.isTrusted) return;
  if (e.button === 3 || e.button === 4) { e.preventDefault(); return; }
  if (!st.locked) { if (e.button === 0) st.left = null; if (e.button === 2 && st.rmb) { st.rmb = false; const w = world(); if (w) w.rmb(false); } return; }
  e.preventDefault(); e.stopPropagation(); up(e.button);
}, true);
addEventListener('auxclick', e => { if (e.button === 3 || e.button === 4) e.preventDefault(); }, true);
const open0 = window.open; window.open = function () { st.away = true; return open0.apply(window, arguments); };   // a new tab takes the focus: that isn't Esc
addEventListener('click', e => { if (e.target && e.target.matches && e.target.matches('input[type=file]')) st.away = true; }, true);
addEventListener('click', e => { if (st.locked && e.isTrusted) { e.preventDefault(); e.stopPropagation(); } }, true);   // the lock's own click lands on <html>: only ours count
addEventListener('wheel', e => {
  if (!e.isTrusted || !st.locked) return;
  e.preventDefault();
  const el = at(); if (!el) return;
  if (onWorld(el) || capturing()) { const w = world(); if (w) w.wheel(e.deltaY); return; }
  for (let n = el; n && n !== document.body; n = n.parentElement) {
    const cs = getComputedStyle(n);
    if (/(auto|scroll)/.test(cs.overflowY) && n.scrollHeight > n.clientHeight + 1) { n.scrollBy({ top: e.deltaY * (e.deltaMode === 1 ? 32 : 1) }); return; }
    if (/(auto|scroll)/.test(cs.overflowX) && n.scrollWidth > n.clientWidth + 1 && Math.abs(e.deltaX) > 0) { n.scrollBy({ left: e.deltaX }); return; }
  }
}, { capture: true, passive: false });
addEventListener('resize', () => { st.x = Math.min(st.x, innerWidth - 1); st.y = Math.min(st.y, innerHeight - 1); place(); });
setInterval(show, 250);   // shift lock or first person may start from a key in the world

window.GRUG_VC = {
  on: true,
  lock: () => lock(),
  press(b, x, y) { lock(x, y); if (b === 2) { st.rmb = true; const w = world(); if (w) w.rmb(true); } else if (b === 0) { const w = world(); if (w) { const [lx, ly] = local(); w.click(lx, ly); } } },
  away() { st.away = true; },   // about to open a new tab or a file picker
  free() { if (document.pointerLockElement === root) { st.mine = true; document.exitPointerLock(); } },
  get locked() { return st.locked; },
  get state() { return Object.assign({}, st, { left: !!st.left, range: !!st.range }); },
};
})();
