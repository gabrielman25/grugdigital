/* ui.js: how the character page answers (December 2026). Works on top of wip.js and catalog.js through three hooks that add-ui.py
   puts in (window.__wipUI, window.__wipKit, window.__wipWorn); it never changes how she is made.
   Here: the camera that turns to the part being changed, the pointer on what she wears (its outline lights up, a click opens
   it), the happy answer to a new piece, cards that follow the pointer, the slider's bubble. The panel itself is ui-shell.js. */
import './ui-icons.js';
export const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
export const calm = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
export const phone = () => matchMedia('(max-width:760px)').matches;
export const fine = () => matchMedia('(hover:hover) and (pointer:fine)').matches;
export const hydrate = n => window.GRUG && GRUG.hydrate && GRUG.hydrate(n || document);
export const icon = n => `<i data-g-icon="${n}"></i>`;
export const make = (tag, cls, html, at) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; if (at) for (const [k, v] of Object.entries(at)) e.setAttribute(k, v); return e; };
export const ready = new Promise(res => { const go = () => document.body.classList.contains('wb-ready') && window.__wip && window.__wipUI && window.__wipKit; if (go()) return res(); addEventListener('wip:ready', () => { const t = setInterval(() => { if (go()) { clearInterval(t); res(); } }, 60); }, { once: true }); });

// ---------- the camera: a gentle move to the part that is being looked at ----------
// each frame: the middle and the size (metres, on her) and the side it is seen from
const scaleOf = () => { const m = window.__wip.man; return m && m.on && m.height ? m.height() / 1.95 : 1; };
const headOf = () => { const m = window.__wip.man; return m && m.on && m.head ? m.head() : 1; };
export function frameOf(kind) {
  const w = window.__wip, V = w.THREE.Vector3, at = n => w.B(n).getWorldPosition(new V()), k = scaleOf(), hk = headOf(), h = at('head'), hips = at('hips'), neck = at('neck'), kn = (at('lower_leg.L').y + at('lower_leg.R').y) / 2, wide = k > 1 ? 1.25 : 1;
  const mid = (y, z = 0.02) => new V(hips.x, y, hips.z + z), top = h.y + 0.56 * hk;
  switch (kind) {
    case 'head': return { c: new V(h.x, h.y + 0.14 * hk, h.z), h: 0.86 * hk, w: 0.86 * hk, yaw: 0.38, pitch: 0.05 };
    case 'crown': return { c: new V(h.x, h.y + 0.24 * hk, h.z), h: 1.02 * hk, w: 1.02 * hk, yaw: 0.42, pitch: 0.1 };
    case 'neck': return { c: mid(neck.y - 0.02 * k, 0.05), h: 0.72 * k, w: 0.72 * k, yaw: 0.25, pitch: 0.08 };
    case 'top': return { c: mid((neck.y + hips.y) / 2 + 0.05 * k), h: (neck.y - hips.y) * 1.95 * wide, w: 0.95 * k * wide, yaw: 0.35, pitch: 0.05 };
    case 'waist': return { c: mid(hips.y + 0.06 * k), h: 0.78 * k * wide, w: 0.8 * k * wide, yaw: 0.45, pitch: 0.05 };
    case 'side': return { c: mid(hips.y + 0.12 * k), h: 1.15 * k * wide, w: 1.0 * k * wide, yaw: -0.6, pitch: 0.05 };
    case 'legs': return { c: mid(hips.y / 2 + 0.06 * k), h: (hips.y + 0.2 * k) * 1.12, w: 0.8 * k * wide, yaw: 0.4, pitch: 0.06 };
    case 'feet': { const f = at('foot.L').add(at('foot.R')).multiplyScalar(0.5); return { c: new V(f.x, 0.16 * k, f.z + 0.04 * k), h: 0.74 * k, w: 0.92 * k, yaw: 0.5, pitch: 0.3 }; }
    case 'back': return { c: mid(neck.y - 0.12 * k), h: 1.6 * k * wide, w: 1.2 * k * wide, yaw: Math.PI - 0.45, pitch: 0.08 };
    default: { const g = w.gear && w.gear().worn, up = g && g.eyewear && g.eyewear.up || w.hats && w.hats().design ? 0.12 : 0; return { c: mid((top + up * hk) / 2 - 0.02), h: (top + up * hk) * 1.06, w: 1.1 * k * wide, yaw: 0.19, pitch: 0.075, full: 1 }; }
  }
}
let move = null, nowAt = 'full';
export const camAt = () => nowAt;
export function focus(kind = 'full', o = {}) {
  const w = window.__wip, u = window.__wipUI; if (!w || !u || u.play.on) return; const was = nowAt; nowAt = kind; document.body.classList.toggle('ui-near', kind !== 'full');
  const F = frameOf(kind), C = w.camera, T = w.controls, th = Math.tan(C.fov * Math.PI / 360), asp = Math.max(0.2, C.aspect), d = Math.max(F.h / 2 / th, F.w / 2 / th / asp) * 1.06, V = w.THREE.Vector3;
  const off = C.position.clone().sub(T.target), d0 = off.length(), y0 = Math.atan2(off.x, off.z), p0 = Math.asin(Math.max(-1, Math.min(1, off.y / d0))), base = (w.pose.yaw0 || 0);
  // the way round is always the short one; near the same place already: the view she was turned to stays
  let yaw = F.yaw + base; if (!F.full && was !== 'back' && kind !== 'back' && Math.abs(wrap(y0 - base)) < 0.9 && !o.turn) yaw = y0;
  const dy = wrap(yaw - y0), pitch = F.pitch, t0 = performance.now(), dur = calm() || o.now ? 0 : 620 + Math.min(380, Math.abs(dy) * 160), c0 = T.target.clone();
  move = { step(t) { const q = dur ? Math.min(1, (t - t0) / dur) : 1, e = q < 0.5 ? 4 * q * q * q : 1 - Math.pow(-2 * q + 2, 3) / 2, yy = y0 + dy * e, pp = p0 + (pitch - p0) * e, dd = d0 + (d - d0) * e; T.target.lerpVectors(c0, F.c, e); C.position.set(T.target.x + Math.sin(yy) * Math.cos(pp) * dd, T.target.y + Math.sin(pp) * dd, T.target.z + Math.cos(yy) * Math.cos(pp) * dd); return q < 1; } };
  requestAnimationFrame(run); void V;
}
const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
let running = false; function run(t) { if (running && t === running) return; running = t; if (!move) return; if (window.__wipUI.play.on) { move = null; return; } if (move.step(performance.now())) requestAnimationFrame(run); else move = null; }
// is this part in the picture now?
export function inPicture(kind) { const w = window.__wip, p = frameOf(kind).c.clone().project(w.camera); return Math.abs(p.x) < 0.92 && Math.abs(p.y) < 0.92 && p.z < 1 && (kind !== 'back' || Math.abs(wrap(Math.atan2(w.camera.position.x - w.controls.target.x, w.camera.position.z - w.controls.target.z) - (w.pose.yaw0 || 0))) > 1.6); }

// ---------- where things are on her: for the camera, for the sparkle, for the pointer ----------
export const SPOT = { top: 'top', jacket: 'top', bottom: 'legs', shoes: 'feet', hat: 'crown', eyewear: 'head', sound: 'crown', earrings: 'head', necklaces: 'neck', purses: 'side', back: 'back', belt: 'waist', keychain: 'waist', anklets: 'feet', underwear: 'waist' };
export const CATSPOT = { hats: 'crown', head: 'crown', face: 'head', neck: 'neck', front: 'side', back: 'back', waist: 'waist', ankles: 'feet', hands: 'waist', wrists: 'waist' };
export function spotOf(id) { if (SPOT[id]) { if (id === 'back' && window.__wip.gear().swordInHand && window.__wip.gear().swordInHand()) return 'full'; return SPOT[id]; } const G = window.__wip.gear(), f = G.frame && G.frame(id); return { head: 'head', crown: 'crown', top: 'top', waist: 'waist', ankles: 'feet', full: 'full' }[f] || 'full'; }

// ---------- a happy answer: a few shapes in one colour fly out from the new piece ----------
const BITS = ['star', 'heart', 'stars', 'flower', 'lightning_bolt'], INKS = ['--g-lime', '--g-pink', '--g-yellow', '--g-purple-glow', '--g-teal', '--g-orange-glow'];
export function sparkle(spot) {
  if (calm() || !window.__wip) return; const w = window.__wip, view = $('#view'), r = view.getBoundingClientRect(), F = frameOf(spot === 'back' ? 'top' : spot), p = F.c.clone().project(w.camera); if (Math.abs(p.x) > 1.1 || Math.abs(p.y) > 1.1) return;
  const th = Math.tan(w.camera.fov * Math.PI / 360), dist = w.camera.position.distanceTo(F.c), px = r.height / 2 / th / dist, R = Math.min(r.height * 0.46, Math.max(46, F.w * 0.42 * px)), box = make('div', 'ui-burst'); box.style.cssText = `left:${(p.x + 1) / 2 * r.width}px;top:${(1 - p.y) / 2 * r.height}px;color:var(${INKS[Math.floor(Math.random() * INKS.length)]})`;
  const bit = BITS[Math.floor(Math.random() * BITS.length)], n = 9, a0 = Math.random() * 6.28; box.innerHTML = Array(n).fill(icon(bit)).join(''); view.append(box); hydrate(box);
  [...box.children].forEach((e, i) => { const a = a0 + i / n * 6.283, l = R * (0.85 + Math.random() * 0.5), x = Math.cos(a) * l, y = Math.sin(a) * l * 0.9, s = 0.7 + Math.random() * 0.7, z = (Math.random() - 0.5) * 120;
    e.animate([{ transform: `translate(${x * 0.45}px,${y * 0.45}px) scale(0)`, opacity: 1 }, { transform: `translate(${x * 0.95}px,${y * 0.95}px) scale(${s}) rotate(${z * 0.6}deg)`, opacity: 1, offset: 0.45, easing: 'ease-in' }, { transform: `translate(${x * 1.1}px,${y * 1.1 + 26}px) scale(${s * 0.3}) rotate(${z}deg)`, opacity: 0 }], { duration: 620 + Math.random() * 220, easing: 'cubic-bezier(.15,.8,.3,1)', fill: 'both' }); });
  setTimeout(() => box.remove(), 900);
}
// what she has on, as short words, to see what is new
export function wornNow() { const K = window.__wipKit, o = {}; for (const it of K.wornList()) { const id = idOf(it); o[id] = it.key; } return o; }
export function idOf(it) { if (it.gear) return it.gear; if (it.key && it.key.startsWith('acc:')) return it.key.split(':')[1]; if (it.key && it.key.startsWith('hat:')) return 'hat'; if (it.name === 'top' || it.name === 'bottom' || it.name === 'shoes' || it.name === 'belt' || it.name === 'keychain' || it.name === 'anklets' || it.name === 'underwear') return it.name; const R = window.__wip.roxy && window.__wip.roxy.worn ? window.__wip.roxy.worn() : {}; for (const s of ['jacket', 'top', 'bottom']) if (R[s] && it.key && it.key.includes(R[s].id)) return s; return it.kind === 'legs' ? 'bottom' : 'top'; }
let lastWorn = null, watchT = 0, watchUntil = 0; export const onWorn = [];
export function watchWorn(ms = 6000) { watchUntil = performance.now() + ms; if (watchT) return; watchT = setInterval(() => { look(); if (performance.now() > watchUntil) { clearInterval(watchT); watchT = 0; } }, 220); }
let picked = 0;   // when a card or a Randomize was last pressed: only then is there something to be happy about
function look() {
  let now; try { now = wornNow(); } catch (e) { return; } const was = lastWorn; lastWorn = now; if (!was) return;
  const news = Object.keys(now).filter(k => now[k] !== was[k]), gone = Object.keys(was).filter(k => !(k in now)); if (!news.length && !gone.length) return;
  for (const f of onWorn) f(news, gone);
  if (news.length && performance.now() - picked < 9000) { const id = news.find(k => !['top', 'bottom', 'shoes'].includes(k)) || news[0], spot = spotOf(id); picked = 0; if (nowAt !== 'full' && !inPicture(spot)) focus(spot); setTimeout(() => { sparkle(spot); pop(id); if (!['top', 'bottom', 'shoes', 'jacket'].includes(id)) window.__wip.reactTo({ necklaces: 'top', belt: 'pants', keychain: 'pants', purses: 'pants', anklets: 'shoes', back: 'top' }[id] || (['hat', 'sound'].includes(id) ? 'hair' : 'face')); }, 60); }
}
export const pleased = () => { picked = performance.now(); watchWorn(9000); };
// the new piece itself lands with a little squeeze (only what sits on her head: it hangs on one point there)
function pop(id) {
  if (calm()) return; const w = window.__wip, G = w.gear(), m = id === 'hat' ? headKid('Hat') : G.on && G.on[id] && G.on[id].mesh; if (!m || !m.parent || m.isSkinnedMesh || !/head/i.test(m.parent.name)) return;
  const s0 = m.scale.clone(), t0 = performance.now(), go = () => { if (!m.parent) return; const q = Math.min(1, (performance.now() - t0) / 420), k = 1 + 0.16 * Math.exp(-4.2 * q) * Math.cos(q * 13) * (1 - q); m.scale.copy(s0).multiplyScalar(k); if (q < 1) requestAnimationFrame(go); else m.scale.copy(s0); }; go();
}
function headKid(name) { let r = null; const h = window.__wip.B('head'); h.traverse(o => { if (!r && o.name === name && o.isMesh) r = o; }); return r; }

// ---------- the pointer on her ----------
// small things (hat, glasses, bag, sword…) by a ray on their own shapes; clothes, shoes, hair and face by where she is under it
let ray = null, ptr = null;
function meshesWorn() { const w = window.__wip, G = w.gear(), L = []; for (const [id, q] of Object.entries(G.on || {})) if (q.mesh && q.mesh.visible) q.mesh.traverse(o => { if (o.isMesh && !o.userData.isOutline && o.visible) L.push([o, id]); }); const h = headKid('Hat'); if (h) L.push([h, 'hat']); return L; }
const cap = (px, py, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], t = Math.max(0, Math.min(1, ((px - a[0]) * dx + (py - a[1]) * dy) / (dx * dx + dy * dy + 1e-6))); return Math.hypot(px - a[0] - dx * t, py - a[1] - dy * t); };
export function under(cx, cy) {
  const w = window.__wip, r = w.renderer.domElement.getBoundingClientRect(); if (cx < r.left || cx > r.right || cy < r.top || cy > r.bottom) return null; if (!ray) { ray = new w.THREE.Raycaster(); ptr = new w.THREE.Vector2(); }
  ptr.set((cx - r.left) / r.width * 2 - 1, 1 - (cy - r.top) / r.height * 2); ray.setFromCamera(ptr, w.camera); let best = null; const px = cx - r.left, py = cy - r.top;
  const scr = n => { const v = w.B(n).getWorldPosition(new w.THREE.Vector3()), d = v.distanceTo(w.camera.position); v.project(w.camera); return [(v.x + 1) / 2 * r.width, (1 - v.y) / 2 * r.height, d]; };
  for (const [m, id] of meshesWorn()) { let h = null; try { h = ray.intersectObject(m, false)[0]; } catch (e) {} if (h && (!best || h.distance < best.d)) best = { id, d: h.distance }; }
  const hd = scr('head'), per = r.height / 2 / Math.tan(w.camera.fov * Math.PI / 360) / hd[2], k = scaleOf(), hk = headOf();
  if (best) { const back = w.camera.position.clone().sub(w.B('chest').getWorldPosition(new w.THREE.Vector3())); void back; return best.id; }
  const up = -(py - hd[1]) / per / hk; if (Math.abs(px - hd[0]) / per / hk < 0.34 && up > -0.12 && up < 0.5) return up > 0.27 || Math.abs(px - hd[0]) / per / hk > 0.2 ? 'hair' : 'face';
  const P = {}, S = n => P[n] || (P[n] = scr(n)), near = (a, b, m) => cap(px, py, S(a), S(b)) / per < m * k;
  for (const s of ['L', 'R']) if (near('foot.' + s, 'toes.' + s, 0.1)) return 'shoes';
  if (near('hips', 'neck', 0.2) && py < S('hips')[1] - 0.1 * per * k) return 'top'; for (const s of ['L', 'R']) if (near('upper_leg.' + s, 'lower_leg.' + s, 0.15) || near('lower_leg.' + s, 'foot.' + s, 0.1) || near('hips', 'upper_leg.' + s, 0.17)) return 'bottom';
  for (const s of ['L', 'R']) if (near('upper_arm.' + s, 'lower_arm.' + s, 0.09) || near('lower_arm.' + s, 'hand.' + s, 0.08)) return 'top';
  return null;
}
const LIT = '#9BE338'; let lit = null;
// the piece's own black line turns lime and back
export function light(id) {
  if (lit && lit.id === id) return; if (lit) for (const [m, c] of lit.mats) m.color.copy(c); lit = null; if (!id) return; const w = window.__wip, mats = [], add = o => { if (o.userData.isOutline && o.material && o.material.color) mats.push([o.material, o.material.color.clone()]); };
  const G = w.gear(), q = G.on && G.on[id]; if (q) for (const m of [q.mesh, ...(q.also || [])]) m.traverse(add); if (id === 'hat') { const h = headKid('Hat'); if (h) h.traverse(add); }
  for (const [m] of mats) m.color.set(LIT); lit = { id, mats };
}
export const names = { hair: 'Hair', face: 'Face', ears: 'Ears', top: 'Top', bottom: 'Bottom', shoes: 'Shoes', jacket: 'Jacket' };
export function labelOf(id) { if (id === 'hair' || id === 'face' || id === 'ears') return names[id]; for (const it of window.__wipKit.wornList()) if (idOf(it) === id || (id === 'top' && idOf(it) === 'jacket')) return it.label; return names[id] || ''; }
let opener = null; export const setOpener = f => { opener = f; };
export const open = id => opener && opener(id);
ready.then(() => {
  lastWorn = wornNow(); const w = window.__wip, u = window.__wipUI, cv = w.renderer.domElement, tag = make('div', 'ui-tag', '', { 'aria-hidden': 'true' }); $('#view').append(tag);
  let t = 0, busy = false, at = null, cost = 4, down = null, last = null;
  const put = e => { const r = $('#view').getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, wd = tag.offsetWidth; tag.style.transform = `translate(${x + 16 + wd > r.width - 6 ? Math.max(6, x - wd - 10) : x + 16}px,${Math.min(r.height - 34, y + 18)}px)`; };
  const clear = () => { at = null; light(null); tag.classList.remove('is-on'); cv.classList.remove('ui-over'); for (const f of onHover) f(null); };
  const see = () => { busy = false; if (!last || u.play.on || down || move) return; const t0 = performance.now(), id = under(last.clientX, last.clientY); cost = cost * 0.7 + (performance.now() - t0) * 0.3; 
    if (id === at) return; at = id; light(id); cv.classList.toggle('ui-over', !!id); const l = id && labelOf(id); tag.textContent = l || ''; tag.classList.toggle('is-on', !!l); put(last); for (const f of onHover) f(id); };
  cv.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; last = e; if (at) put(e); if (busy || e.buttons || u.play.on) return; busy = true; clearTimeout(t); t = setTimeout(see, Math.max(70, cost * 8)); });      // never more than an eighth of the time
  cv.addEventListener('pointerleave', () => { last = null; clear(); });
  cv.addEventListener('pointerdown', e => { move = null; down = { x: e.clientX, y: e.clientY, t: performance.now(), id: e.pointerId }; }, true);
  cv.addEventListener('wheel', () => { move = null; document.body.classList.add('ui-near'); }, { passive: true });
  addEventListener('pointerup', e => { const d = down; down = null; if (!d || d.id !== e.pointerId || e.target !== cv || u.play.on || document.body.classList.contains('ui-posing')) return; const far = Math.hypot(e.clientX - d.x, e.clientY - d.y); if (far > 14) document.body.classList.add('ui-near'); if (far > 6 || performance.now() - d.t > 450) return; const id = under(e.clientX, e.clientY); if (id) { clear(); open(id); } });
  addEventListener('pointercancel', () => { down = null; });
  setInterval(() => { if (at && u.play.on) clear(); }, 600);
});
export const onHover = [];

// ---------- cards, buttons, sliders ----------
// a card leans a little towards the pointer
let leaned = null;
addEventListener('pointermove', e => {
  if (e.pointerType !== 'mouse' || calm()) return; const c = e.target.closest && e.target.closest('.wb-card .wb-pic, .wb-pick, .ui-slot, .wb-rand'); if (leaned && leaned !== c) { leaned.style.removeProperty('--rx'); leaned.style.removeProperty('--ry'); leaned = null; }
  if (!c) return; const r = c.getBoundingClientRect(); c.style.setProperty('--ry', (((e.clientX - r.left) / r.width - 0.5) * 9).toFixed(1) + 'deg'); c.style.setProperty('--rx', ((0.5 - (e.clientY - r.top) / r.height) * 9).toFixed(1) + 'deg'); leaned = c;
}, { passive: true });
addEventListener('click', e => { const t = e.target.closest && e.target.closest('.wb-card, .wb-rand, #randParts .wb-chip, .wb-qbtn, .ui-dice'); if (t && !t.disabled) pleased(); else if (e.target.closest && e.target.closest('#panel, #view')) watchWorn(3000); }, true);
// the slider's value rides on its thumb while it is held
let bub = null;
const ride = r => { if (!bub) { bub = make('div', 'ui-bubble', '', { 'aria-hidden': 'true' }); document.body.append(bub); } const b = r.getBoundingClientRect(), p = (r.value - r.min) / Math.max(1e-9, r.max - r.min), o = r.parentNode.querySelector('output'); bub.textContent = o ? o.textContent : r.value; bub.style.transform = `translate(${b.left + 11 + p * (b.width - 22)}px,${b.top - 10}px)`; };
addEventListener('pointerdown', e => { const r = e.target; if (!r.matches || !r.matches('input[type=range]')) return; r.classList.add('is-held'); requestAnimationFrame(() => { ride(r); bub.classList.add('is-on'); }); const off = () => { r.classList.remove('is-held'); bub && bub.classList.remove('is-on'); removeEventListener('pointerup', off); removeEventListener('pointercancel', off); }; addEventListener('pointerup', off); addEventListener('pointercancel', off); }, true);
addEventListener('input', e => { if (e.target.matches && e.target.matches('input[type=range].is-held')) requestAnimationFrame(() => ride(e.target)); }, true);
// no emoji in buttons: the kit's dice
const dice = n => { for (const b of n.querySelectorAll ? n.querySelectorAll('.wb-qbtn') : []) if (b.textContent.startsWith('🎲')) { b.innerHTML = icon('dice') + `<span>${b.textContent.replace('🎲', '').trim()}</span>`; hydrate(b); } };
new MutationObserver(L => { for (const m of L) for (const n of m.addedNodes) if (n.nodeType === 1) { if (n.matches('.wb-qbtn')) dice(n.parentNode); else dice(n); } }).observe(document.body, { subtree: true, childList: true }); dice(document.body);

simple();
// ---------- without ui-shell.js: the page's own tabs, with the camera ----------
function simple() {
  ready.then(() => { const K = window.__wipKit, S = () => { const t = K.tab(); return t === 'extras' ? CATSPOT[K.ac.cat] || 'full' : t === 'clothes' ? { tops: 'top', bottoms: 'legs', shoes: 'feet' }[K.cl.cat] || 'full' : t === 'head' ? 'head' : t === 'body' ? { 'Legs and feet': 'legs', 'Nails and toes': 'feet' }[($('#subtabs .is-on') || {}).textContent] || 'full' : 'full'; };
    addEventListener('click', e => { if (e.target.closest('#tabs button, #subtabs button, #sectionSeg button')) setTimeout(() => { const s = S(); if (s !== nowAt) focus(s); }, 30); const g = e.target.closest('[data-gear]'); if (g && spotOf(g.dataset.gear) !== nowAt) focus(spotOf(g.dataset.gear)); }, true);
    const tap = s => { const b = $(s); if (b) b.click(); }, sub = l => { const b = $$('#subtabs button').find(x => x.textContent === l); if (b) b.click(); };
    setOpener(id => { const G = window.__wip.gear(); if (id === 'hair' || id === 'face') { tap('#sectionSeg [data-sec=character]'); tap('#tabs [data-tab=head]'); tap('#modeSeg [data-mode=shop]'); sub(id === 'hair' ? 'Hair' : 'Faces'); return focus('head'); }
      if (id === 'ears') { tap('#sectionSeg [data-sec=character]'); tap('#tabs [data-tab=head]'); tap('#modeSeg [data-mode=custom]'); setTimeout(() => $('#earRow').scrollIntoView({ block: 'center', behavior: 'smooth' }), 60); return focus('head'); }     // her ears have sliders, not a card
      const cloth = ['top', 'bottom', 'shoes', 'jacket'].includes(id); tap('#sectionSeg [data-sec=outfit]'); tap(`#tabs [data-tab=${cloth ? 'clothes' : 'extras'}]`); if (G.has(id)) { tap('#modeSeg [data-mode=custom]'); setTimeout(() => G.open(id), 60); } else { tap('#modeSeg [data-mode=shop]'); sub({ top: 'Tops', bottom: 'Bottoms', shoes: 'Shoes', hat: 'Hats' }[id]); } setTimeout(() => focus(spotOf(id)), 90); });
    addEventListener('wip:who', () => focus(nowAt === 'full' ? 'full' : S(), { now: 1 }));      // her or him just came in: in the picture, whole or the part that is open
    focus('full', { now: 1 }); });
}
