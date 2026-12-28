import { quickTools } from './quick.js';
import { painted, sourceItem } from './paint.js';
import { selected } from './capture.js';
import { blockViewer } from './viewer.js';
import { fileActions, access } from './entry.js';
import { MAX_PARTS, WARN_PARTS } from './blocks.js';
import { MAX_DENSITY, labelSize, worldSize, densityLabel } from './world.js';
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
    defaultMotion = !options.keepPose;
  const matches = (v) =>
    !disposed && app.cur === cur && v === view && app.main.contains(view) && view.contains(stage);
  const live = () => matches(view);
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
  const quick = quickTools(app, cur, options, (finish) => {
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
  });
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
            reserve(meter.getBoundingClientRect().bottom - rect.top + (app.phone && app.main.querySelector('.own:not([hidden])') ? 0 : app.phone ? 32 : 40)),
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
  function controlsState() {
    syncReference();
    quick?.refresh(result, originalStyles, saving || busy || !result || !valid());
    const locked = tier === null && !busy && !failed;
    const tooLarge = !!(result && !locked && !busy && (result.partCount > MAX_PARTS || result.limited));
    download.hidden = (!failed && locked) || tooLarge;
    query('.mx-limit').hidden = !tooLarge;
    license.hidden = !locked;
    download.disabled = !!(
      saving ||
      busy ||
      !result ||
      !tier ||
      failed ||
      result.partCount > MAX_PARTS ||
      result.limited ||
      !valid()
    );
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
        'Grid limit. Preview at ' + densityLabel(result.density) + '. Choose fewer cells to download.'
      );
    if (result.partCount > MAX_PARTS)
      warnings.push(result.limited
        ? 'Over 12,000 Parts.'
        : 'Over 12,000 Parts. Choose a lower resolution to download.');
    else if (!result.limited && result.partCount > WARN_PARTS)
      warnings.push('Large model. Try fewer cells per meter for repeated props.');
    if (cfg.collision && unit < 0.05) warnings.push('Collision may extend beyond thin blocks.');
    if (locked && !cur.it.p.robloxPaint) warnings.push('Preview only. A license is needed for this selection.');
    const headline = count(result.partCount) + (result.partCount === 1 ? ' Part' : ' Parts');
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
      +unit.toFixed(4) +
      ' studs per cell. Change Roblox settings';
    meter.setAttribute('aria-label', headline + '. ' + detail + '. Change Roblox settings');
    if (!saveTimer)
      note(
        warnings.join(' '),
        result.limited || result.partCount > WARN_PARTS || (cfg.collision && unit < 0.05)
      );
    stats.hidden = false;
    const finer = result.resolution <= 4 && cfg.density < MAX_DENSITY && !result.limited;
    const suggestion = finer ? Math.min(MAX_DENSITY, Math.ceil(10 / source.span)) : choice?.density;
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
    stage.dataset.parts = String(result.partCount);
    stage.dataset.cells = String(result.resolution);
  }
  async function check() {
    const id = ++checkId;
    const accessTier = await adapter().catch(() => null);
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
      !backdrop.hidden ||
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
    stopDraft();
    clearTimeout(captureTimer);
    clearTimeout(compareTimer);
    clearTimeout(saveTimer);
    captureTimer = compareTimer = saveTimer = 0;
    worker?.terminate();
    worker = null;
    ++generation;
    ++checkId;
    choice = result = originalStyles = source = token = null;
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
    preview.update('parts', false, worldSize(blocks, options.get().scale).unit * blocks.resolution);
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
    job.postMessage(
      { action: 'build', revision, ...settings, ...(fresh ? { source } : {}) },
      fresh ? transfer(source) : []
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
        if (data.error) return fail(data.error);
        if (data.stage) caption.querySelector('span').textContent = data.stage + '…';
        if ('alternative' in data) {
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
          busy = false;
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
          compareTimer = setTimeout(() => {
            if (job === worker && valid() && data.revision === generation)
              job.postMessage({ action: 'compare', revision: generation, ...options.get() });
          }, 180);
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
  const observer = new MutationObserver(changed);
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
    if (person && !toggling && e.target.closest('[data-style][aria-pressed=false]')) restoreMotion();
  }
  view.addEventListener('click', beforeStyle, true);
  view.addEventListener('click', pose);
  function onInput() {
    if (!live()) return;
    queueMicrotask(changed);
  }
  app.main.addEventListener('input', onInput);
  const accessChanged = () => {
    if (valid()) check();
  };
  window.addEventListener('storage', accessChanged);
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
        filename(source.name, result.resolution, result.partCount)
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
      result.partCount > MAX_PARTS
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
      window.removeEventListener('storage', accessChanged);
      view.removeEventListener('click', beforeStyle, true);
      view.removeEventListener('click', pose);
      app.main.removeEventListener('input', onInput);
      detach();
      options.prioritize(false);
      preview?.dispose();
      if (app.cur === cur) restoreMotion();
      quick?.dispose();
      if (add) acts.append(add);
      if (file) file.textContent = originalFile;
      if (tri) tri.textContent = originalLabel;
      controls.remove();
      stage.remove();
      view.classList.remove('mx-view');
      acts.classList.remove('mx-acts');
    },
  };
}
