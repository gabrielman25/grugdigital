import { paletteDialog } from './palette.js';
import { studioDrag } from './handoff.js';
import { exportInfo, SIZE_ERROR } from './collision.js';
import { quickTools } from './quick.js';
import { painted, sourceItem } from './paint.js';
import { selected } from './capture.js';
import { blockViewer } from './viewer.js';
import { fileActions, access } from './entry.js';
import { MAX_PARTS, WARN_PARTS } from './blocks.js';
import { CHEST_WIDTH_M, MAX_DENSITY, labelSize, worldSize, densityLabel } from './world.js';
import { filename } from './roblox.js';
import { transfer, draft } from './cards.js';

const count = (n) => n.toLocaleString('en-US');
const modeWorker = () =>
  new Worker(new URL('./worker.js?view=items', import.meta.url), { type: 'module' });

export function mountItem(app, view, options) {
  const cur = app.cur,
    original = app.main.querySelector('.acts .get'),
    acts = original.parentElement;
  const person = view.closest('.person') !== null;
  const facts = app.main.querySelector('.facts');
  const file = facts?.querySelector('dd.tris')?.nextElementSibling?.nextElementSibling;
  const originalFile = file?.textContent;
  const tri = facts?.querySelector('dd.tris')?.previousElementSibling;
  const originalLabel = tri?.textContent;
  if (file) file.textContent = 'Roblox model (.rbxmx) · editable Parts';
  if (tri) tri.textContent = 'Source triangles';
  const stage = document.createElement('div');
  stage.className = 'mx-stage';
  stage.innerHTML = `<canvas role="img" tabindex="0" aria-label="Roblox Parts preview. Drag or use the arrow keys to rotate. Use plus or minus to zoom and Home to reset."></canvas>
    <div class="mx-caption" role="status"><span>Loading model…</span><progress max="100" aria-label="Building model" hidden></progress><button hidden>Retry</button></div>
    <div class="mx-stats" hidden>
      <button class="mx-meter" aria-haspopup="dialog"><strong></strong><span></span></button>
      <button class="mx-lower" hidden></button>
    </div>
    <div class="mx-reference" hidden>
      <button class="mx-r6" type="button" aria-pressed="false" title="Compare with Ben, a standard R6 player. Preview only.">R6 size <i aria-hidden="true"></i></button>
      <span role="status"></span>
    </div>
    <button class="mx-back" type="button" aria-haspopup="dialog" aria-label="Preview background" title="Preview background">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2ZM3 16l5-5 5 5m-2-2 4-4 6 6"/><circle cx="12.5" cy="8" r="1"/></svg>
    </button>
    <div class="mx-scenery" role="status" hidden></div>
    <button class="mx-reset" aria-label="Reset 3D view" title="Reset 3D view">${app.iconOf('arrow_counterclockwise') || 'Reset'}</button>`;
  const backdrop = document.createElement('canvas');
  backdrop.className = 'mx-draft';
  backdrop.hidden = true;
  backdrop.setAttribute('aria-hidden', 'true');
  stage.append(backdrop);
  const controls = document.createElement('div');
  controls.className = 'mx-controls';
  controls.innerHTML = `<div class="mx-state" role="status" hidden></div>
    <div class="mx-buttons">
    <button class="btn go mx-download" aria-live="polite" disabled>Download .rbxmx</button><button class="btn go mx-limit" hidden>Lower resolution</button>
    <a class="btn mx-license" hidden href="#cart" data-go="cart">License options</a></div>
    <div class="mx-secondary"><button class="mx-link mx-more" aria-haspopup="dialog">More download options</button><button class="mx-link mx-how" aria-haspopup="dialog">Help &amp; import</button></div>`;
  const query = (selector) => stage.querySelector(selector) || controls.querySelector(selector);
  const caption = query('.mx-caption'),
    status = query('.mx-state'),
    stats = query('.mx-stats'),
    canvas = query('canvas[role=img]'),
    download = query('.mx-download'),
    license = query('.mx-license'),
    meter = query('.mx-meter'),
    lower = query('.mx-lower'),
    reference = query('.mx-reference'),
    toggle = query('.mx-r6'),
    referenceNote = query('.mx-reference span'),
    retry = caption.querySelector('button');
  view.classList.add('mx-view');
  acts.classList.add('mx-acts');
  view.append(stage);
  acts.prepend(controls);
  // The native Add button, selection and cart keep their own event handlers.
  const add = acts.querySelector('[data-act=add]');
  if (add) query('.mx-buttons').append(add);
  const keep = app.main.querySelector('.item .costs .keep');
  const keepPlace = keep?.parentElement;
  if (keep) {
    keep.title = 'Save to collection';
    query('.mx-buttons').append(keep);
  }
  const paletteButton = document.createElement('button');
  paletteButton.type = 'button';
  paletteButton.className = 'mx-palette';
  paletteButton.setAttribute('aria-haspopup','dialog');
  paletteButton.innerHTML = '<span aria-hidden="true"></span>Palette';
  paletteButton.disabled = true;
  (keepPlace || query('.mx-secondary')).append(paletteButton);
  const stop = (e) => e.stopPropagation();
  for (const event of [
    'pointerdown',
    'pointermove',
    'pointerup',
    'pointercancel',
    'wheel',
    'click',
    'keydown',
  ])
    stage.addEventListener(event, stop);
  query('.mx-more').onclick = (e) => options.more(e.currentTarget);
  query('.mx-how').onclick = (e) => options.guide(e.currentTarget);
  meter.onclick = () => options.settings(meter);
  query('.mx-limit').onclick = () => options.settings(query('.mx-limit'));
  query('.mx-reset').onclick = () => preview?.reset();
  let disposed = false,
    preview,
    worker,
    result,
    originalStyles,
    pendingCache,
    source,
    token,
    model,
    tier,
    busy = false,
    saving = false,
    failed = false,
    choice = null;
  let generation = 0,
    captureTimer = 0,
    compareTimer = 0,
    saveTimer = 0,
    checkId = 0,
    saveTier = null,
    saveConfig = '',
    paused,
    suspendedMove,
    toggling = false,
    draftWorker,
    draftSeen,
    cachedDraftShown = false,
    firstPlan = true,
    allowCachedDraft = false,
    defaultMotion = !options.keepPose;
  const matches = (v) =>
    !disposed && app.cur === cur && v === view && app.main.contains(view) && view.contains(stage);
  const live = () => matches(view);
  // Preview decoration has a separate lifetime and never enters the
  // selected scene, palette, physics, license check, cart, or file worker.
  const back = query('.mx-back'), notice = query('.mx-scenery');
  let scene, job, requestId = 0, noticeTimer, custom = '#c1d6ec';
  stage.dataset.background = 'studio';
  back.hidden = person;
  const notify = (text,delay=0) => {
    clearTimeout(noticeTimer);
    notice.textContent = text;
    notice.hidden = !text;
    if (delay) noticeTimer = setTimeout(() => {notice.hidden=true;},delay);
  };
  const releaseJob = () => {
    ++requestId;
    job?.stop();
    job = null;
    back.removeAttribute('aria-busy');
    notify('');
  };
  async function decorate(kind) {
    releaseJob();
    const ticket = requestId;
    stage.dataset.background = kind;
    stage.style.setProperty('--mx-solid', custom);
    preview?.setGround(kind==='terrain' ? scene : null);
    if (kind!=='terrain' || scene) return;
    const active = () => live() && ticket===requestId;
    back.setAttribute('aria-busy','true');
    notify('Generating meadow…');
    try {
      // Real Grug plateau recipe. Ask for Studio’s own visual preview
      // only on a deliberate click, never as part of rendering the grid.
      const it = (await app.library('trplateau')).find(it => it.seed==='r4');
      if (!active()) return;
      if (!it || app.S.by[it.k]?.pack!=='terrain') throw Error('Terrain unavailable');
      job = app.work(it,'make',{prio:1,wide:true,q:{quick:true,file:false}});
      const data = await job.done;
      if (!active()) return;
      const g = app.draw.load(data);
      try { scene = draft(g,it,data); }
      finally { app.draw.drop(g); }
      if (!active()) return;
      preview?.setGround(scene);
      notify('');
    } catch {
      if (!active()) return;
      scene = null;
      stage.dataset.background = 'studio';
      notify('Meadow unavailable. Try again.',4200);
    } finally {
      if (active()) { job = null; back.removeAttribute('aria-busy'); }
    }
  }
  back.onclick = () => {
    const d = options.show('Preview background',
      '<div class="mx-backdrops"><button type="button" data-bg="studio"><i></i>Studio color</button>' +
      '<button type="button" data-bg="gray"><i></i>Light gray</button>' +
      '<label><input type="color" aria-label="Choose solid color">Custom color</label>' +
      '<button type="button" data-bg="terrain"><i></i>Grug meadow</button></div>' +
      '<p class="mx-hint">Only changes this view. The meadow is generated on demand and stays out of your model. R6 comparison uses a plain grid.</p>',
      '[data-bg="studio"]',back);
    d.classList.add('mx-backdrop-dialog');
    d.style.setProperty('--mx-example',getComputedStyle(view).getPropertyValue('--c').trim()||'#c1d6ec');
    for(const b of d.querySelectorAll('[data-bg]')){
      b.setAttribute('aria-pressed',String(stage.dataset.background===b.dataset.bg));
      b.onclick=()=>{d.close();decorate(b.dataset.bg);};
    }
    const color = d.querySelector('input[type=color]');
    color.value=custom;
    color.closest('label').classList.toggle('chosen',stage.dataset.background==='color');
    color.oninput=()=>{
      custom=color.value;
      decorate('color');
      d.querySelectorAll('[data-bg]').forEach(b=>b.setAttribute('aria-pressed','false'));
      color.closest('label').classList.add('chosen');
    };
    color.onchange=()=>{color.oninput();d.close();};
  };
  const signature = () =>
    JSON.stringify([
      app.same(cur.it),
      view.dataset.style,
      view.querySelector('[data-move][aria-pressed=true]')?.dataset.move,
      view.querySelector('[data-face][aria-pressed=true]')?.dataset.face,
      cur.motion?.face,
      cur.motion?.to,
    ]);
  function ready() {
    if (!live() || !app.draw) return false;
    if (!person) return !!(cur.m && cur.g?.root && view.dataset.done);
    const selectedStyle = view.querySelector('[data-style][aria-pressed=true]')?.dataset.style;
    return (
      !!view.dataset.style &&
      (!selectedStyle || selectedStyle === view.dataset.style) &&
      !view.querySelector('.ring.on')
    );
  }
  const valid = () => ready() && model === cur.m && token === signature();
  const adapter = access(app, cur, valid);
  const onPaint = (finish) => {
    if (!valid() || !result || saving || busy) return;
    const it = sourceItem(cur.it);
    if (finish && !originalStyles) return;
    const styles = painted(originalStyles, finish);
    clearTimeout(saveTimer);
    saveTimer = 0;
    cur.it = finish ? { ...it, p: { ...it.p, robloxPaint: finish }, edited: true } : it;
    token = signature();
    tier = undefined;
    cur.name();
    preview.repaint(styles);
    controlsState();
    check();
  };
  const quick = quickTools(app,cur,options,onPaint);
  paletteButton.onclick = () => {
    if (!valid() || !result || !originalStyles || busy || saving) return;
    const id = generation;
    paletteDialog(options,paletteButton,{
      result,source,styles:originalStyles,finish:cur.it.p.robloxPaint,
      current:()=>valid() && id===generation && !saving && !busy,
      apply:onPaint,commercial:tier==='commercial',
    });
  };
  function note(text = '', warn = false) {
    status.hidden = !text;
    status.classList.toggle('mx-warn', warn);
    status.textContent = text;
  }
  // Ben is a separate draw call. He never enters the generator, voxel
  // worker, Part count, export payload or the Studio's license decisions.
  let referenceState = false;
  toggle.onclick = () => {
    const cfg = options.get();
    options.apply({ ...cfg, r6: !cfg.r6 });
  };
  function syncReference() {
    const on = options.get().r6;
    reference.hidden = busy || failed || !result;
    toggle.disabled = saving;
    if (reference.hidden || !preview || referenceState === on) return;
    referenceState = on;
    toggle.setAttribute('aria-pressed', String(on));
    if (!on) {
      preview.setReference(null);
      referenceNote.textContent = '';
      delete stage.dataset.r6;
      return;
    }
    const renderer = preview;
    referenceNote.textContent = 'Loading Ben…';
    import('./r6.js')
      .then((m) => m.referenceRig())
      .then((rig) => {
        if (!live() || renderer !== preview || !options.get().r6) return;
        preview.setReference(rig, () => {
          const rect = canvas.getBoundingClientRect();
          const reserve = (px) => Math.max(0, Math.min(0.38, (px + 6) / rect.height));
          return [
            reserve(
              meter.getBoundingClientRect().bottom -
                rect.top +
                (app.phone && app.main.querySelector('.own:not([hidden])')
                  ? 0
                  : app.phone
                    ? 32
                    : 40)
            ),
            reserve(rect.bottom - reference.getBoundingClientRect().top),
          ];
        });
        referenceNote.textContent = 'Ben · preview only';
        stage.dataset.r6 = 'ready';
      })
      .catch(() => {
        if (!live() || renderer !== preview || !options.get().r6) return;
        options.apply({ ...options.get(), r6: false });
        referenceNote.textContent = 'Ben unavailable. Try again.';
      });
  }
  // Only an approved, fully merged model may supply drag data. The key
  // follows geometry revision, customization, export settings and license.
  let stagedKey,
    stageTicket = 0,
    stageTimer;
  function dragKey() {
    if (!result || !worker || tier !== 'commercial' || !options.grant.current() || busy || failed || result.limited || !valid()) return null;
    const cfg = options.get(),
      info = exportInfo(result, cfg);
    if (info.invalid || info.total > MAX_PARTS) return null;
    return JSON.stringify([generation, token, tier, cfg.scale, cfg.collision]);
  }
  const drag = studioDrag(stage, download, (key) =>
    !!key && key === stagedKey && key === dragKey(), options.grant);
  function invalidateDrag() {
    clearTimeout(stageTimer);
    stagedKey = null;
    stageTicket++;
    drag.clear();
  }
  function prepareDrag() {
    const key = dragKey();
    if (key === stagedKey) return;
    invalidateDrag();
    if (!key) return;
    stagedKey = key;
    const ticket = stageTicket;
    const cfg = options.get(),
      grant = tier;
    stageTimer = setTimeout(async () => {
      try {
        const readme = await fileActions(app, valid, source).readme(grant);
        if (ticket !== stageTicket || key !== dragKey() || (await adapter()) !== grant) return;
        if (ticket !== stageTicket || key !== dragKey()) return;
        worker.postMessage({
          action: 'stage',
          dragId: ticket,
          revision: generation,
          settings: { name: source.name, scale: cfg.scale, collision: cfg.collision, readme },
          finish: cur.it.p.robloxPaint,
        });
      } catch {
        // A staging failure must never remove the regular download path.
        if (ticket === stageTicket) drag.clear();
      }
    }, 70);
  }
  function receiveDrag(data) {
    if (data.dragId !== stageTicket || !data.file || !stagedKey || stagedKey !== dragKey()) return;
    try {
      const name = filename(
        source.name,
        result.resolution,
        exportInfo(result, options.get()).total
      );
      const image = options.snapshot(result, source).canvas;
      drag.ready(stagedKey, data.file, name, image);
    } catch {
      drag.clear();
    }
  }
  function controlsState() {
    prepareDrag();
    syncReference();
    quick?.refresh(result, originalStyles, saving || busy || !result || !valid());
    const locked = tier === null && !busy && !failed;
    const info = result && exportInfo(result, options.get());
    const tooLarge = !!(
      result &&
      !locked &&
      !busy &&
      (info.invalid || info.total > MAX_PARTS || result.limited)
    );
    download.hidden = (!failed && locked) || tooLarge;
    query('.mx-limit').hidden = !tooLarge;
    license.hidden = !locked;
    download.disabled = !!(
      saving ||
      busy ||
      !result ||
      !tier ||
      failed ||
      info.invalid ||
      info.total > MAX_PARTS ||
      result.limited ||
      !valid()
    );
    paletteButton.disabled = saving || busy || !result || !originalStyles || !valid();
    if (!paletteButton.disabled) {
      const swatches = [...new Set(result.styles.slice(1).map(s => s.rgb))].slice(0,5);
      const bar = paletteButton.firstElementChild;
      const colors = swatches.map(c=>'#'+c.toString(16).padStart(6,'0'));
      const key = colors.join(',');
      if (key !== bar.dataset.colors) {
        bar.dataset.colors = key;
        bar.replaceChildren(...colors.map(value=>{
          const dot = document.createElement('i');
          dot.style.backgroundColor = value;
          return dot;
        }));
      }
    }
    lower.disabled = saving;
    download.textContent = saving
      ? 'Preparing file…'
      : saveTimer
        ? 'Downloaded .rbxmx'
        : 'Download .rbxmx';
    if (!result || failed) return;
    const cfg = options.get(),
      { unit, size } = worldSize(result, cfg.scale);
    const label = labelSize(size);
    const warnings = [];
    if (result.limited)
      warnings.push(
        'Grid limit. Preview at ' +
          densityLabel(result.density) +
          '. Choose fewer cells to download.'
      );
    if (info.invalid) warnings.push(SIZE_ERROR);
    if (info.total > MAX_PARTS)
      warnings.push(
        result.limited
          ? 'Over 12,000 Parts.'
          : 'Over 12,000 Parts. Choose a lower resolution to download.'
      );
    else if (!result.limited && info.total > WARN_PARTS)
      warnings.push('Large model. Try fewer cells per meter for repeated props.');
    if (info.thin) warnings.push('Roblox simulates collision below 0.05 studs at 0.05 studs.');
    if (locked && !cur.it.p.robloxPaint)
      warnings.push('Preview only. A license is needed for this selection.');
    const headline = count(info.total) + (info.total === 1 ? ' Part' : ' Parts');
    const boxLabel = info.boxes.length
      ? info.boxes.length + (info.boxes.length === 1 ? ' collision box' : ' collision boxes')
      : 'Collision off';
    const detail = [
      count(result.count) + (result.count === 1 ? ' voxel' : ' voxels'),
      label,
      source.animated ? 'Static pose' : '',
      !result.solid || !result.closed ? 'Shell' : result.open ? 'Open shells' : '',
    ]
      .filter(Boolean)
      .join(' · ');
    meter.querySelector('strong').textContent = headline;
    meter.querySelector('strong').dataset.short =
      count(result.count) + ' voxels' + (source.animated ? ' · static' : '');
    meter.querySelector('span').textContent = detail;
    meter.title =
      result.dims.join(' × ') +
      ' cells · ' +
      label +
      ' · ' +
      +unit.toFixed(5) +
      ' studs per cell · ' +
      new Set(result.styles.slice(1).map((style) => style.rgb)).size +
      ' colors · Plaster · ' +
      boxLabel +
      (result.adaptive ? ' · Fine grid for small props' : '') +
      '. Change Roblox settings';
    meter.setAttribute('aria-label', headline + '. ' + detail + '. ' + meter.title);
    if (!saveTimer)
      note(
        warnings.join(' '),
        result.limited || info.total > WARN_PARTS || info.thin || info.invalid
      );
    stats.hidden = false;
    const finer =
      result.resolution <= 4 && cfg.density < MAX_DENSITY && !result.limited && !info.invalid;
    const suggestion = finer
      ? Math.min(MAX_DENSITY, Math.ceil(10 / Math.max(CHEST_WIDTH_M, source.span)))
      : choice?.density;
    lower.hidden = !suggestion;
    if (suggestion) {
      lower.dataset.density = String(suggestion);
      lower.textContent = finer
        ? `More detail at ${densityLabel(suggestion)}`
        : `Use ${densityLabel(suggestion)} for ${count(choice.partCount)} ${choice.partCount === 1 ? 'Part' : 'Parts'}`;
      lower.title = 'Change the grid for all models. World scale stays the same.';
    }
    stage.dataset.density = String(result.density);
    stage.dataset.limited = String(result.limited);
    stage.dataset.parts = String(info.total);
    stage.dataset.visibleParts = String(result.partCount);
    stage.dataset.colors = String(new Set(result.styles.slice(1).map((s) => s.rgb)).size);
    stage.dataset.unit = String(unit);
    stage.dataset.colliders = String(info.boxes.length);
    stage.dataset.cells = String(result.resolution);
  }
  async function check() {
    const id = ++checkId;
    const accessTier = await adapter().catch(() => null);
    if (accessTier === 'commercial') await options.grant.verify();
    if (!valid() || id !== checkId) return null;
    tier = accessTier;
    controlsState();
    return tier;
  }
  function stopDraft() {
    draftWorker?.terminate();
    draftWorker = null;
    caption.querySelector('progress').hidden = true;
  }
  function showDraft() {
    if (
      person ||
      cur.it.edited ||
      cur.m ||
      !cur.g?.root ||
      cur.g === draftSeen ||
      cachedDraftShown ||
      draftWorker ||
      !view.dataset.shown
    )
      return;
    draftSeen = cur.g;
    try {
      const mesh = draft(cur.g, cur.it);
      const draftSettings = options.get(),
        id = generation;
      const w = (draftWorker = new Worker(new URL('./worker.js?view=draft', import.meta.url), {
        type: 'module',
      }));
      w.onmessage = ({ data }) => {
        if (!live() || w !== draftWorker || generation !== id) return;
        if (data.result && options.get() === draftSettings) {
          try {
            updateImage(mesh, data.result);
            backdrop.hidden = true;
            caption.querySelector('span').textContent = 'Finishing textures…';
          } catch {} // The full preview has its own visible retry path.
        }
        if (data.result || data.error) {
          w.terminate();
          draftWorker = null;
        }
      };
      w.onerror = () => {
        w.terminate();
        if (w === draftWorker) draftWorker = null;
      };
      w.postMessage({ action: 'build', source: mesh, ...draftSettings }, transfer(mesh));
    } catch {
      stopDraft();
    }
  }
  function progress() {
    if (!busy || !live() || failed || (cur.m && !person)) return;
    const ring = view.querySelector('.ring.on circle+circle');
    if (!ring) return;
    const offset = ring.getAttribute('stroke-dashoffset');
    const bar = caption.querySelector('progress');
    if (offset == null) bar.removeAttribute('value');
    else bar.value = Math.max(2, Math.min(99, Math.round(100 - (100 * Number(offset)) / 88)));
    bar.hidden = false;
  }
  function detach() {
    invalidateDrag();
    stopDraft();
    cachedDraftShown = false;
    delete stage.dataset.interactive;
    clearTimeout(captureTimer);
    clearTimeout(compareTimer);
    clearTimeout(saveTimer);
    captureTimer = compareTimer = saveTimer = 0;
    worker?.terminate();
    worker = null;
    ++generation;
    ++checkId;
    choice = result = originalStyles = source = token = pendingCache = null;
    tier = undefined;
    failed = saving = false;
    delete stage.dataset.parts;
    delete stage.dataset.cells;
  }
  function loading(text) {
    busy = true;
    retry.hidden = true;
    caption.hidden = false;
    caption.querySelector('span').textContent = text;
    canvas.hidden = true;
    stats.hidden = true;
    note();
    // Orbit the actual generated card geometry while the native item's
    // pose, materials and license are checked. Never unlock export here.
    const draft =
      allowCachedDraft && !cur.it.edited && !person ? options.previewData(cur.it) : null;
    if (cachedDraftShown || draft) {
      try {
        if (!cachedDraftShown) updateImage(draft.orientation, { ...draft.result });
        cachedDraftShown = true;
        canvas.hidden = false;
        backdrop.hidden = true;
        caption.querySelector('span').textContent = 'Interactive preview · finishing model…';
        controlsState();
        return;
      } catch {
        cachedDraftShown = false;
      }
    }
    const cached = options.placeholder(cur.it);
    if (cached && !cur.it.edited) {
      backdrop.width = cached.width;
      backdrop.height = cached.height;
      backdrop.getContext('2d').drawImage(cached, 0, 0);
      backdrop.hidden = false;
    } else backdrop.hidden = true;
    controlsState();
  }
  function fail(message) {
    if (!live()) return;
    detach();
    failed = true;
    busy = false;
    options.prioritize(false);
    backdrop.hidden = true;
    retry.hidden = false;
    caption.hidden = false;
    caption.querySelector('span').textContent = message;
    canvas.hidden = true;
    stats.hidden = true;
    controlsState();
  }
  function switchMove(button) {
    toggling = true;
    try {
      button.click();
    } finally {
      toggling = false;
    }
  }
  function restoreMotion() {
    if (suspendedMove?.isConnected) {
      suspendedMove.classList.remove('mx-posed');
      suspendedMove.removeAttribute('aria-current');
      if (!view.querySelector('[data-move][aria-pressed=true]')) switchMove(suspendedMove);
    }
    suspendedMove = null;
    if (paused && paused.motion === cur.motion && !cur.motion.clip && cur.move === paused.move) {
      cur.motion.clip = paused.clip;
      cur.motion.step(0);
      cur.redraw?.();
    }
    paused = null;
  }
  function pauseMotion() {
    if (person) {
      // The native character player freezes on the current frame when its
      // active move is toggled off. Restore the same move on leaving this mode.
      const playing = view.querySelector('[data-move][aria-pressed=true]');
      if (playing) {
        suspendedMove?.classList.remove('mx-posed');
        suspendedMove?.removeAttribute('aria-current');
        suspendedMove = playing;
        switchMove(playing);
        playing.classList.add('mx-posed');
        playing.setAttribute('aria-current', 'true');
      }
    }
    const motion = cur.motion;
    if (motion?.clip && typeof motion.play === 'function') {
      paused = { motion, clip: motion.clip, move: cur.move };
      if (defaultMotion) motion.stand();
      motion.clip = null;
    }
    defaultMotion = false;
  }
  function updateImage(orient, blocks = result) {
    if (!preview)
      preview = blockViewer(canvas, (message) => {
        preview = null;
        referenceState = false;
        fail(message);
      });
    canvas.hidden = false;
    preview.setResult(blocks, orient);
    if (scene && stage.dataset.background==='terrain') preview.setGround(scene);
    preview.update('parts', false, worldSize(blocks, options.get().scale).unit * blocks.resolution);
    stage.dataset.interactive = blocks === result ? 'final' : 'draft';
  }
  const comparisonKey = () => options.get().collision + '/' + options.get().scale;
  let lastComparison;
  function scheduleComparison(job, revision) {
    clearTimeout(compareTimer);
    choice = null;
    lastComparison = comparisonKey();
    if (
      !result ||
      (!result.limited &&
        exportInfo(result, options.get()).total <= WARN_PARTS &&
        !exportInfo(result, options.get()).invalid)
    )
      return;
    compareTimer = setTimeout(() => {
      if (job === worker && valid() && revision === generation)
        job.postMessage({ action: 'compare', revision, ...options.get() });
    }, 180);
  }
  function build(fresh) {
    const job = worker;
    const revision = ++generation;
    const settings = options.get();
    clearTimeout(compareTimer);
    clearTimeout(saveTimer);
    saveTimer = 0;
    choice = result = originalStyles = null;
    saving = false;
    failed = false;
    lower.hidden = true;
    delete stage.dataset.parts;
    delete stage.dataset.cells;
    loading('Building Roblox Parts…');
    options.prioritize(true);
    pendingCache =
      fresh && !person
        ? options.voxels.probe(app.same(sourceItem(cur.it)), source, settings)
        : null;
    job.postMessage(
      {
        action: 'build',
        revision,
        ...settings,
        ...(fresh ? { source } : {}),
        cached: pendingCache?.result,
      },
      fresh && !pendingCache?.save ? transfer(source) : []
    );
  }
  async function start() {
    if (!ready()) return;
    const id = ++generation;
    model = cur.m;
    token = signature();
    try {
      pauseMotion();
      token = signature();
      stopDraft();
      const captured = await selected(app);
      if (id !== generation || !valid()) return;
      source = captured;
      if (person && suspendedMove) source.pose = suspendedMove.textContent;
      const job = (worker = modeWorker());
      job.onerror = () => {
        if (job === worker) fail('The voxel worker could not start. Try again.');
      };
      job.onmessage = ({ data }) => {
        if (job !== worker || !valid() || data.revision !== generation) return;
        if (data.dragId != null) return receiveDrag(data);
        if (data.error) return fail(data.error);
        if (data.stage) caption.querySelector('span').textContent = data.stage + '…';
        if ('alternative' in data) {
          if (data.collision !== options.get().collision || data.scale !== options.get().scale)
            return;
          choice = data.alternative;
          controlsState();
          return;
        }
        if (data.file) {
          received(data.file, data.revision);
          return;
        }
        if (data.result) {
          const first = !result && !preview;
          result = data.result;
          pendingCache?.save?.(result);
          pendingCache = null;
          busy = false;
          cachedDraftShown = allowCachedDraft = false;
          options.prioritize(false);
          try {
            originalStyles = result.styles;
            result.styles = painted(originalStyles, cur.it.p.robloxPaint);
            updateImage(first ? source : null);
          } catch (e) {
            fail(e.message);
            return;
          }
          caption.hidden = true;
          backdrop.hidden = true;
          controlsState();
          scheduleComparison(job, data.revision);
        }
      };
      build(true);
      check();
    } catch (e) {
      if (id === generation) fail(e.message || 'Could not read this pose.');
    }
  }
  function plan(wait = 0, sampleMove = false) {
    if (!live()) return;
    detach();
    allowCachedDraft = firstPlan;
    firstPlan = false;
    if (!app.draw || view.querySelector('.flat')) {
      fail('This model needs a browser with WebGL 2.');
      return;
    }
    loading('Loading model…');
    options.prioritize(true);
    let sampledMs = 0,
      previousFrame,
      previousTime,
      started;
    const begin = () => {
      if (!live()) return;
      if (!ready()) {
        if (view.querySelector('.flat')) return fail('Could not load this model.');
        progress();
        showDraft();
        captureTimer = setTimeout(begin, 150);
        return;
      }
      // The native People player blends clips for 250 ms, advancing by at
      // most 100 ms per rendered frame. A fixed delay on a slow device can
      // therefore capture the preceding move, especially after a style swap.
      if (sampleMove && person && view.querySelector('[data-move][aria-pressed=true]')) {
        const now = performance.now(),
          frame = view.dataset.frames;
        if (started == null) {
          started = previousTime = now;
          previousFrame = frame;
          caption.querySelector('span').textContent = 'Sampling pose…';
        }
        if (frame !== previousFrame) {
          sampledMs += Math.min(100, now - previousTime);
          previousTime = now;
          previousFrame = frame;
        }
        if (sampledMs < 360 && now - started < 5000) {
          captureTimer = setTimeout(begin, 25);
          return;
        }
      }
      // A door's destination is already explicit in its regular Studio control.
      // Wait until it has reached that transform before capturing the pose.
      if (cur.motion?.to != null && cur.motion.clip) {
        captureTimer = setTimeout(begin, 80);
        return;
      }
      start();
    };
    captureTimer = setTimeout(begin, wait);
  }
  function changed() {
    if (!live()) return;
    if (!ready() && !token) return;
    if (token && !valid()) plan(50);
  }
  // The native generator announces its ready pose through data-done.
  // Start capture promptly instead of waiting for the next 150 ms poll.
  const observer = new MutationObserver((records) => {
    if (
      !person &&
      !token &&
      busy &&
      ready() &&
      records.some((r) => r.attributeName === 'data-done')
    ) {
      clearTimeout(captureTimer);
      if (cur.motion?.to != null && cur.motion.clip) plan(50);
      else start();
      return;
    }
    changed();
  });
  observer.observe(view, {
    attributes: true,
    subtree: true,
    attributeFilter: ['data-done', 'data-style', 'data-tris', 'aria-pressed', 'class'],
  });
  function pose(e) {
    if (toggling) return;
    if (!e.target.closest('[data-move],[data-swing],[data-style],[data-face]')) return;
    defaultMotion = false;
    plan(person ? 0 : e.target.closest('[data-move],[data-face]') ? 240 : 65, person);
  }
  // The native People style loader rebuilds its move buttons and defaults to
  // the stock move if playback is paused. Give it the selected move before it
  // starts the new style, then capture and pause that new actor as usual.
  function beforeStyle(e) {
    if (person && !toggling && e.target.closest('[data-style][aria-pressed=false]'))
      restoreMotion();
  }
  view.addEventListener('click', beforeStyle, true);
  view.addEventListener('click', pose);
  function onInput() {
    if (!live()) return;
    queueMicrotask(changed);
  }
  app.main.addEventListener('input', onInput);
  const accessChanged = () => {
    invalidateDrag();
    if (valid()) check();
  };
  const offGrant = options.grant.listen(accessChanged);
  retry.onclick = () => plan();
  lower.onclick = () => {
    if (result && !lower.hidden && !saving)
      options.apply({ ...options.get(), density: +lower.dataset.density });
  };
  async function received(file, revision) {
    try {
      if (
        !saving ||
        !saveTier ||
        (await check()) !== saveTier ||
        !valid() ||
        revision !== generation ||
        JSON.stringify(options.get()) !== saveConfig
      )
        return;
      await fileActions(app, valid, source).save(
        file,
        filename(source.name, result.resolution, exportInfo(result, options.get()).total)
      );
      if (!valid() || revision !== generation) return;
      // A brief button confirmation avoids resizing the preview during an orbit.
      saveTimer = setTimeout(() => {
        saveTimer = 0;
        controlsState();
      }, 3000);
    } catch {
      note('Could not save this file. Please try again.', true);
    } finally {
      if (live() && revision === generation) {
        saving = false;
        controlsState();
      }
    }
  }
  download.onclick = async () => {
    if (
      !valid() ||
      download.disabled ||
      !result ||
      result.limited ||
      saving ||
      exportInfo(result, options.get()).total > MAX_PARTS
    )
      return;
    clearTimeout(saveTimer);
    saveTimer = 0;
    const revision = generation;
    const config = options.get();
    saving = true;
    saveConfig = JSON.stringify(config);
    controlsState();
    let sent = false;
    try {
      saveTier = await check();
      if (!saveTier || !valid() || revision !== generation) return;
      const cached = drag.get(dragKey());
      if (cached && config === options.get()) {
        sent = true;
        await received(cached.file, revision);
        return;
      }
      const readme = await fileActions(app, valid, source).readme(saveTier);
      if (!valid() || revision !== generation || options.get() !== config) return;
      worker.postMessage({
        action: 'save',
        revision,
        settings: { name: source.name, scale: config.scale, collision: config.collision, readme },
        finish: cur.it.p.robloxPaint,
      });
      sent = true;
    } catch {
      note('Could not load the usage notice. Try again.', true);
    } finally {
      if (!sent && live() && revision === generation) {
        saving = false;
        controlsState();
      }
    }
  };
  plan();
  return {
    matches,
    refresh(rebuild) {
      if (!valid() || !worker) {
        if (rebuild && (failed || (busy && !token))) {
          draftSeen = null;
          plan();
        }
        return;
      }
      if (rebuild) build(false);
      else {
        if (result && lastComparison !== comparisonKey()) {
          scheduleComparison(worker, generation);
        }
        if (result)
          preview?.update(
            'parts',
            false,
            worldSize(result, options.get().scale).unit * result.resolution
          );
        controlsState();
      }
    },
    dispose() {
      disposed = true;
      observer.disconnect();
      offGrant();
      view.removeEventListener('click', beforeStyle, true);
      view.removeEventListener('click', pose);
      app.main.removeEventListener('input', onInput);
      detach();
      options.prioritize(false);
      releaseJob();
      scene=null;
      preview?.dispose();
      if (app.cur === cur) restoreMotion();
      quick?.dispose();
      if (add) acts.append(add);
      if (keep) { keep.removeAttribute('title'); keepPlace.append(keep); }
      paletteButton.remove();
      if (file) file.textContent = originalFile;
      if (tri) tri.textContent = originalLabel;
      controls.remove();
      drag.dispose();
      stage.remove();
      view.classList.remove('mx-view');
      acts.classList.remove('mx-acts');
    },
  };
}
