/* One skin of the feed, big: a window over the page with the character turning in 3D, its flat PNG, "Start from this skin" and "Close". The same 3D
   view as the page's own (skinview3d); without WebGL the head pictures' renderer. Escape and a press outside close it too, and the page under it rests.
   show({ picture: canvas, skin: Promise of { size, rgba }, page: GrugSkins }) → Promise: true for Start, false for closed */
import { figure } from '../experimental/heads/heads.js';
const CALM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const COLORS = ['purple', 'teal', 'yellow', 'pink', 'blue', 'orange']; let turn = Math.random() * COLORS.length | 0;
export function show({ picture, skin, page }) {
  const d = document.createElement('dialog'), thin = page.arms() === 'slim'; d.className = 'look'; d.setAttribute('aria-label', 'A freshly generated skin'); d.dataset.gAccent = COLORS[turn++ % COLORS.length];
  d.innerHTML = `<div class="l-in"><div class="l-stage"><span class="g-pattern" data-g-pattern="mosaic"></span><canvas class="l-3d"></canvas></div><div class="l-side"><div class="l-png"></div><button type="button" class="g-btn g-btn--primary g-btn--lg l-go" data-g-accent="lime">Start from this skin</button><button type="button" class="g-btn g-btn--lg l-no">Close</button></div></div>`;
  const c = document.createElement('canvas'); c.width = c.height = picture.width; c.getContext('2d').drawImage(picture, 0, 0); d.querySelector('.l-png').appendChild(c);
  const stage = d.querySelector('.l-stage'), cv = d.querySelector('.l-3d'); let view = null, tick = 0, on = true, ro = null;
  document.body.appendChild(d); if (window.GRUG && GRUG.hydrate) GRUG.hydrate(d); d.showModal(); page.rest(true); d.querySelector('.l-go').focus({ preventScroll: true });
  skin.then(s => {
    if (!on) return; const size = () => [Math.max(120, stage.clientWidth), Math.max(120, stage.clientHeight)];
    try {
      const [w, h] = size(); view = new skinview3d.SkinViewer({ canvas: cv, width: w, height: h }); view.fov = 32; view.zoom = .88; view.controls.enablePan = false; view.controls.minDistance = 24; view.controls.maxDistance = 110;
      const t = document.createElement('canvas'); t.width = t.height = s.size; t.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(s.rgba), s.size, s.size), 0, 0);
      view.loadSkin(t, { model: thin ? 'slim' : 'default' }); view.playerWrapper.rotation.y = -.5;
      if (!CALM) { view.autoRotate = true; view.autoRotateSpeed = .9; view.animation = new skinview3d.FunctionAnimation((p, t) => { const k = p.skin, a = t * 2.3; k.leftLeg.rotation.x = .42 * Math.sin(a); k.rightLeg.rotation.x = -k.leftLeg.rotation.x; k.leftArm.rotation.x = -.34 * Math.sin(a); k.rightArm.rotation.x = -k.leftArm.rotation.x; k.leftArm.rotation.z = .05 + .02 * Math.sin(t * 1.7); k.rightArm.rotation.z = -k.leftArm.rotation.z; k.head.rotation.y = .07 * Math.sin(a * .5); p.position.y = .22 * Math.abs(Math.cos(a)); }); }
      ro = new ResizeObserver(() => { const [a, b] = size(); if (view) { view.width = a; view.height = b; } }); ro.observe(stage);
    } catch (e) {
      view = null; const n = document.createElement('canvas'); n.className = 'l-3d is-flat'; cv.replaceWith(n); let yaw = -.5, x = null; const draw = () => figure(n, s, thin, yaw, 460); draw();
      if (!CALM) tick = setInterval(() => { if (x === null) { yaw += .05; draw(); } }, 110);
      n.onpointerdown = e => { x = [e.clientX, yaw]; n.setPointerCapture(e.pointerId); }; n.onpointermove = e => { if (x) { yaw = x[1] - (e.clientX - x[0]) * .012; draw(); } }; n.onpointerup = n.onpointercancel = () => { x = null; };
    }
    stage.classList.add('is-in');
  }).catch(e => { console.warn('look:', e); d.close(); });
  return new Promise(ok => {
    let start = false, down = null; d.querySelector('.l-go').onclick = () => { start = true; d.close(); }; d.querySelector('.l-no').onclick = () => d.close();
    d.onpointerdown = e => { down = e.target; }; d.onclick = e => { if (e.target === d && down === d) d.close(); };   // a drag that ends outside doesn't close it
    d.onclose = () => { on = false; clearInterval(tick); if (ro) ro.disconnect(); if (view) { const l = view.renderer; view.dispose(); if (l && l.forceContextLoss) l.forceContextLoss(); } d.remove(); page.rest(false); ok(start); };
  });
}
