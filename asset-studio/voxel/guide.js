import { GUIDE, preference, remember } from './preferences.js';

export function shouldGuide() {
  return preference(GUIDE) !== 'hide';
}

// A single sheet rendered with the shared viewer from the three export fixtures.
// All art is illustrative and inert. Nothing in this dialog operates the real cart.
function steps(app) {
  const icon = (key) => app.iconOf(key);
  const block = (key) => `<span class="mg-model mg-${key}"></span>`;
  const arrow = `<svg class="mg-pointer" viewBox="0 0 30 36"><path d="M3 2 26 20 16 21 22 32 16 34 10 23 3 30Z" fill="#201b17" stroke="white" stroke-width="2.4" stroke-linejoin="round"/></svg>`;
  const file = `<span class="mg-file">${icon('cube')}</span><b>Grug-3-…-parts<b>.rbxmx</b></b>`;
  return [
    {
      name: 'Add your models',
      copy: 'Hover over a model and choose <strong>Add</strong>, or tap <strong>+</strong> on a phone. Open the <strong>bag</strong> at the top to see your cart.',
      note: 'Use Save cart to keep a collection in this browser.',
      scene: 'pick',
      art: `<div class="mg-asset mg-white">
          <div class="mg-photo">${block('chest')}</div>
          <div class="mg-label">Sea treasure chest</div>
          <div class="mg-add"><span>Add</span><span>${icon('checkmark')} Added</span></div>
        </div>
        <div class="mg-bag mg-white">${icon('shopping_bag')}<b><i>2</i><i>3</i></b></div>
        <div class="mg-stack">${block('toad')}${block('potion')}</div>${arrow}`,
    },
    {
      name: 'Choose your download',
      copy: 'For one file, select <strong>One baseplate</strong> and tap <strong>Download .rbxmx</strong>. For individual files, choose <strong>Separate models</strong>.',
      note: 'Unlock licensed items before downloading.',
      scene: 'buy',
      art: `<div class="mg-checkout mg-white">
        <b>Roblox checkout</b><span>3 models</span>
        <div class="mg-options"><b>One baseplate</b><span>Separate models</span></div>
        <div class="mg-sizes"><i></i> Custom size <span>Spacing</span><b>2</b></div>
        <div class="mg-save">Download .rbxmx</div>
      </div>${arrow}`,
    },
    {
      name: 'Find your .rbxmx file',
      copy: 'Open <strong>Downloads</strong> in your browser and find the completed file. You can also use the Downloads folder on your computer.',
      note: 'No converter needed. On a phone? Send the file to your computer with Roblox Studio.',
      scene: 'downloads',
      art: `<div class="mg-browser mg-white">
        <div class="mg-chrome"><i></i><i></i><i></i><b>grugdigital.com</b><span>${icon('arrow_down_to_line')}</span></div>
        <div class="mg-result">Baseplate</div>
        <p>11 × 14 studs</p>${block('plate')}
        <div class="mg-bubble mg-white"><b>Downloads</b><div>${file}</div><span>${icon('checkmark')} Done</span></div>
      </div>${arrow}`,
    },
    {
      name: 'Drag from Downloads',
      copy: "Try <strong>Drag into Studio</strong> on a model in Windows Chrome or Edge. If the drop fails, choose <strong>Download .rbxmx</strong> and drag from the browser’s Downloads tray.",
      note: 'Direct drops are experimental. Use Insert From File if Studio ignores the drag.',
      scene: 'drag',
      art: `<div class="mg-source mg-white">
        <div class="mg-chrome"><i></i><i></i><i></i><span>${icon('arrow_down_to_line')}</span></div>
        <b>Downloads</b>
        <div class="mg-complete"><span class="mg-file">${icon('cube')}</span>
          <div><b>.rbxmx</b><span>${icon('checkmark')} Done</span></div>
        </div>
      </div>
      <div class="mg-destination mg-white"><b>Roblox Studio</b>
        <div class="mg-viewport"><div class="mg-floor"></div><div class="mg-target"></div></div>
      </div>
      <svg class="mg-route" viewBox="0 0 240 130" fill="none" stroke="#275066" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
        <path d="M82 73 Q128 10 174 70" stroke-dasharray="4 5"/>
        <path d="M163 68 175 72 174 59"/>
      </svg>
      <div class="mg-carry"><span>${icon('cube')} .rbxmx</span>${arrow}</div>`,
    },
    {
      name: 'Insert into Roblox Studio',
      copy: 'Open a place. In <strong>Explorer</strong>, right-click <strong>Workspace</strong>, choose <strong>Insert From File…</strong> and open the downloaded <strong>.rbxmx</strong>.',
      note: 'If your model is already in Workspace, skip this step.',
      scene: 'insert',
      art: `<div class="mg-studio mg-white"><b>Explorer</b>
        <div class="mg-workspace"><span>⌄</span>${icon('cube')} Workspace</div>
        <div class="mg-tree"></div><div class="mg-tree"></div>
        <div class="mg-menu mg-white"><span>Insert From File…</span></div>
      </div>${arrow}`,
    },
    {
      name: 'Edit the Parts',
      copy: 'Select the model and press <strong>F</strong> to frame it. Expand the collection in Explorer to move each model or edit its individual blocks.',
      note: 'Models are anchored with shadows off. Each has one invisible collision box by default. The R6 guide stays in the preview.',
      scene: 'done',
      art: `<div class="mg-floor"></div>${block('plate')}
        <span class="mg-key mg-white">F</span><b class="mg-total mg-white">1,261 Parts</b>`,
    },
  ];
}

export function welcome(app, show, trigger) {
  const pages = steps(app);
  const d = show(
    'From cart to Roblox Studio',
    `<div class="mg-track">
        <span class="mg-index"></span>
        <div class="mg-marks" role="group" aria-label="Guide steps">
          ${pages.map((p, i) => `<button type="button" aria-label="Step ${i + 1} of ${pages.length}, ${p.name}" data-step="${i}"></button>`).join('')}
        </div>
        <button class="mg-replay" type="button" aria-label="Replay illustration" title="Replay illustration">${app.iconOf('arrow_counterclockwise')}</button>
      </div>
      <div class="mc-steps">
        <div class="mc-demo" aria-hidden="true"></div>
        <div class="mg-copy" role="status" aria-live="polite" aria-atomic="true"></div>
      </div>
      <p class="mc-error" hidden role="alert"></p>
      <div class="mc-dismiss">
        <div class="mg-nav">
          <button type="button" class="btn" data-mc-back>${app.iconOf('arrow_left')} Back</button>
          <button type="button" class="btn go" data-mc-next>Next ${app.iconOf('arrow_right')}</button>
        </div>
        <div class="mg-exit">
          <button type="button" class="mx-link" data-mc-ok>OK, close for now</button>
          <button type="button" class="mx-link" data-mc-never>Don't show again</button>
        </div>
      </div>`,
    '[data-mc-next]',
    trigger
  );
  d.classList.add('mc-tour');
  const q = (s) => d.querySelector(s);
  const demo = q('.mc-demo'),
    copy = q('.mg-copy'),
    back = q('[data-mc-back]'),
    next = q('[data-mc-next]'),
    ok = q('[data-mc-ok]'),
    marks = d.querySelectorAll('[data-step]');
  const forward = next.innerHTML;
  let index = -1;
  function play() {
    const p = pages[index];
    demo.innerHTML = `<div class="mg-scene mg-${p.scene}">${p.art}<small>Illustration</small></div>`;
  }
  function go(i) {
    if (i < 0 || i >= pages.length || index === i) return;
    index = i;
    const last = i === pages.length - 1,
      label = `Step ${i + 1} of ${pages.length}`,
      p = pages[i];
    q('.mg-index').textContent = label;
    marks.forEach((button, n) => {
      button.classList.toggle('mg-past', n < i);
      if (n === i) button.setAttribute('aria-current', 'step');
      else button.removeAttribute('aria-current');
    });
    play();
    copy.innerHTML = `<h3><span class="mg-sr">${label}. </span>${p.name}</h3><p>${p.copy}</p><p class="mg-note">${p.note}</p>`;
    const focus = d.querySelector(':focus');
    next.innerHTML = last ? 'OK' : forward;
    back.disabled = !i;
    ok.hidden = last;
    if ((!i && focus === back) || (last && focus === ok)) next.focus({ preventScroll: true });
    q('.mc-steps').scrollTop = 0;
  }
  next.onclick = () => (index === pages.length - 1 ? d.close() : go(index + 1));
  back.onclick = () => go(index - 1);
  ok.onclick = () => d.close();
  marks.forEach((el, i) => (el.onclick = () => go(i)));
  q('.mg-replay').onclick = play;
  d.addEventListener('keydown', (e) => {
    if (e.altKey || e.metaKey || e.ctrlKey || e.shiftKey) return;
    const keys = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: pages.length - 1 };
    if (!Object.hasOwn(keys, e.key)) return;
    e.preventDefault();
    go(keys[e.key]);
  });
  // A horizontal swipe is optional. Vertical scrolling stays native on short screens.
  let start;
  const body = q('.mc-steps');
  body.addEventListener(
    'touchstart',
    (e) => {
      start = e.touches.length === 1 ? e.touches[0] : null;
    },
    { passive: true }
  );
  // Claim horizontal motion before the browser treats a quick swipe as a fling
  // and suppresses the next button tap. Leave taps, pans and pinches alone.
  body.addEventListener(
    'touchmove',
    (e) => {
      if (!start || !e.cancelable || e.touches.length !== 1) return;
      const dx = Math.abs(e.touches[0].clientX - start.clientX);
      const dy = Math.abs(e.touches[0].clientY - start.clientY);
      if (dx > 10 && dx > dy * 1.7) e.preventDefault();
    },
    { passive: false }
  );
  body.addEventListener('touchcancel', () => {
    start = null;
  });
  body.addEventListener(
    'touchend',
    (e) => {
      if (!start) return;
      const end = e.changedTouches[0],
        x = end.clientX - start.clientX,
        y = end.clientY - start.clientY;
      start = null;
      if (Math.abs(x) > 42 && Math.abs(x) > Math.abs(y) * 1.7) go(index + (x < 0 ? 1 : -1));
    },
    { passive: true }
  );
  q('[data-mc-never]').onclick = () => {
    if (remember(GUIDE, 'hide')) d.close();
    else {
      const msg = q('.mc-error');
      msg.hidden = false;
      msg.textContent = 'This browser couldn’t remember that choice. OK closes the guide for now.';
    }
  };
  go(0);
  return d;
}
