import {
  measure,
  WARN_PARTS,
  MAX_PARTS,
  MIN_RESOLUTION,
  MAX_RESOLUTION,
  MIN_STUDS,
  MAX_STUDS,
} from './blocks.js';
import { filename } from './roblox.js';
import { viewer } from './viewer.js';

const format = (n) => n.toLocaleString('en-US');
const round = (v, n = 2) => Number(v.toFixed(n));
const label = (n, s) => format(n) + ' ' + s + (n === 1 ? '' : 's');
const markup = `
<header class="vx-top">
  <div class="vx-brand"><span data-g-logo="lockup"></span></div>
  <h1 id="vx-title">Voxelize</h1>
  <span class="vx-name"></span>
  <button class="g-btn vx-close" aria-label="Back to asset" autofocus><i data-g-icon="arrow_left"></i><span>Back to asset</span></button>
</header>
<div class="vx-work">
  <section class="vx-preview" aria-label="3D comparison">
    <div class="vx-stage">
      <div class="vx-tools">
        <div class="g-seg" role="group" aria-label="Preview">
          <button data-view="original" aria-pressed="false">Original</button>
          <button data-view="parts" aria-pressed="true">Parts</button>
          <button data-view="compare" aria-pressed="false">Compare</button>
        </div>
        <div class="vx-camera">
          <button class="g-btn g-btn--icon" data-option="edges" aria-pressed="false" title="Show merged Part edges" aria-label="Show merged Part edges"><i data-g-icon="grid_fine"></i></button>
          <button class="g-btn g-btn--icon" data-option="back" aria-pressed="false" title="Toggle asset background" aria-label="Toggle asset background"><i data-g-icon="image"></i></button>
          <button class="g-btn g-btn--icon" data-option="reset" title="Reset view" aria-label="Reset view"><i data-g-icon="recover"></i></button>
        </div>
      </div>
      <div class="vx-surface">
        <canvas tabindex="0" aria-label="Orbit the 3D preview with the arrow keys. Use plus or minus to zoom and Home to reset."></canvas>
        <div class="vx-compare" hidden aria-hidden="true"><span>Original</span><span>Roblox Parts</span></div>
      </div>
      <div class="vx-caption"><span><i data-g-icon="rotate"></i><span class="vx-mouse">Drag to rotate · Scroll to zoom</span><span class="vx-touch">Drag to rotate · Pinch to zoom</span></span><span class="vx-grid"></span></div>
    </div>
    <div class="vx-stats" aria-live="polite" aria-atomic="true">
      <div><strong data-metric="cells">…</strong><span>Voxels</span></div>
      <i data-g-icon="arrow_right"></i>
      <div><strong data-metric="parts">…</strong><span>Roblox Parts</span></div>
      <div class="vx-saving"><strong data-metric="saved">…</strong><span>Fewer blocks</span></div>
    </div>
  </section>
  <section class="vx-card" aria-label="Roblox export settings">
    <div class="vx-scroll">
      <div class="vx-heading"><h2><i data-g-icon="cube"></i>Roblox Parts</h2><button class="g-btn g-btn--sm vx-import"><i data-g-icon="book"></i>How to import</button></div>
      <p class="vx-pose vx-sub" hidden></p>
      <div class="vx-field">
        <div class="vx-row"><label for="vx-range">Resolution</label><span class="vx-unit"><output for="vx-range"></output> cells</span></div>
        <input type="range" id="vx-range" class="g-range" min="${MIN_RESOLUTION}" max="${MAX_RESOLUTION}" step="1" aria-describedby="vx-res-hint">
        <div role="group" class="vx-presets" aria-label="Resolution presets"></div>
        <p id="vx-res-hint" class="vx-sub">Cells along the longest side.</p>
        <button class="vx-alternative" hidden></button>
      </div>
      <div class="vx-field">
        <div class="vx-row">
          <label for="vx-palette">Palette</label>
          <select class="g-input" id="vx-palette">
            <option value="8">8 colors</option><option value="16" selected>16 colors</option><option value="32">32 colors</option>
            <option value="64">64 colors</option><option value="0">Exact colors</option>
          </select>
        </div>
        <div class="vx-swatches" role="img" aria-label="Sampled colors"></div>
        <p class="vx-sub">Greedy meshing joins matching colors, opacity and materials.</p>
      </div>
      <div class="vx-field">
        <div class="vx-row">
          <span>Fill</span>
          <div class="g-seg" role="group" aria-label="Fill">
            <button data-fill="auto" aria-pressed="true">Auto</button>
            <button data-fill="shell" aria-pressed="false">Shell</button>
          </div>
        </div>
        <p class="vx-sub vx-fill"></p>
      </div>
      <div class="vx-field">
        <div class="vx-row">
          <label for="vx-studs">Longest side</label>
          <div class="vx-studs"><input id="vx-studs" type="number" class="g-input" min="${MIN_STUDS}" max="${MAX_STUDS}" step="any" inputmode="decimal" required aria-describedby="vx-size"><span>studs</span></div>
        </div>
        <p id="vx-size" class="vx-sub"></p>
      </div>
      <div class="vx-field">
        <label class="vx-row" for="vx-collide">Collision<input class="g-switch" type="checkbox" id="vx-collide"></label>
        <p class="vx-sub">Anchored blocks · Bottom-center pivot · Y up</p>
      </div>
      <p class="vx-credit vx-sub" hidden></p>
    </div>
    <div class="vx-export">
      <p class="vx-warning" role="status" hidden></p>
      <div class="vx-busy" hidden><span role="status"></span><button class="g-btn g-btn--sm">Cancel</button></div>
      <button class="g-btn g-btn--primary g-btn--lg vx-download" disabled><i data-g-icon="arrow_down_to_line"></i><span>Download .rbxmx</span></button>
      <a class="g-btn g-btn--ink vx-unlock" hidden target="_blank" rel="noopener" href="#cart"><i data-g-icon="lock"></i>License options</a>
      <p class="vx-license vx-sub"></p>
    </div>
  </section>
</div>
<dialog class="vx-help" aria-labelledby="vx-guide">
  <div class="vx-heading"><h2 id="vx-guide">Import into Roblox Studio</h2><button class="g-btn g-btn--icon" aria-label="Close guide"><i data-g-icon="cross"></i></button></div>
  <ol>
    <li>Download the <b>.rbxmx</b> model.</li>
    <li>Open a place in Roblox Studio. In <b>Explorer</b>, right-click <b>Workspace</b> and choose <b>Insert From File…</b></li>
    <li>Open your downloaded file. Select the Model in Explorer, press <b>F</b> to frame it and move it into place.</li>
  </ol>
  <p>Each merged block is an anchored SmoothPlastic Part. No mesh upload, plugin or script is needed. The preview palette and transparency carry over. Lighting comes from your place.</p>
  <p>The longest side sets the size in studs. X, Y and Z follow the model, with the base centered at the origin. Rotating the camera only changes the preview.</p>
  <p>Animations become one static pose. Turn on collision if players should bump into the blocks. Touch events stay off.</p>
  <p>For repeated props, try fewer cells. The Part limit is an export safeguard. Test performance in your own place.</p>
  <button class="vx-notes g-btn" hidden>Download usage notes</button>
</dialog>`;

export function defaults(source, coarse) {
  const extent = source.max.map((n, i) => (n - source.min[i]) / source.span);
  const tall = extent[1] > 0.95 && Math.min(extent[0], extent[2]) < 0.6;
  const landscape = extent[1] < 0.38;
  const mid = tall ? (coarse ? 36 : 48) : coarse ? 24 : 32;
  return {
    presets: [mid / 2, mid, Math.min(80, Math.round(mid * 1.5))],
    studs: landscape ? 24 : tall ? 6 : 12,
  };
}

export function open(source, options) {
  const dialog = document.createElement('dialog');
  dialog.className = 'g-root vx-dialog';
  dialog.setAttribute('aria-labelledby', 'vx-title');
  dialog.dataset.gTheme =
    options.theme || (matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light');
  dialog.dataset.gAccent = 'lime';
  dialog.innerHTML = markup;
  const $ = (selector) => dialog.querySelector(selector);
  const all = (selector) => [...dialog.querySelectorAll(selector)];
  const { presets, studs } = defaults(source, matchMedia('(pointer:coarse)').matches);
  $('.vx-name').textContent = source.name;
  $('.vx-name').title = source.name;
  $('.vx-presets').innerHTML = presets
    .map(
      (n, i) =>
        `<button class="g-btn g-btn--sm" data-preset="${n}">${['Coarse', 'Balanced', 'Fine'][i]} ${n}</button>`
    )
    .join('');
  if (source.animated) {
    $('.vx-pose').hidden = false;
    $('.vx-pose').textContent =
      (source.pose ? source.pose + ' · ' : '') +
      'Static pose only. The rig and animation stay in the original.';
  }
  if (source.credit) {
    $('.vx-credit').hidden = false;
    $('.vx-credit').textContent = source.credit;
  }
  window.GRUG.hydrate(dialog);
  document.body.append(dialog);
  const range = $('#vx-range'),
    palette = $('#vx-palette'),
    size = $('#vx-studs'),
    collision = $('#vx-collide');
  const help = $('.vx-help'),
    busy = $('.vx-busy'),
    status = $('.vx-warning'),
    download = $('.vx-download');
  const stage = $('.vx-stage'),
    edges = $('[data-option=edges]'),
    back = $('[data-option=back]');
  const alternative = $('.vx-alternative'),
    hint = $('#vx-res-hint');
  const store = options.background;
  back.hidden = !store?.startsWith('#');
  if (!back.hidden) stage.style.setProperty('--vx-cover', store);
  range.value = presets[1];
  size.value = studs;
  let preview,
    worker,
    waiting = false,
    timer,
    result,
    tier,
    mode = 'parts',
    solid = true,
    closed = false;
  let alternativeTimer,
    saveTier,
    saving = false,
    failed = '',
    generation = 0,
    accessId = 0,
    renderIssue = '',
    savedTimer;
  const isLive = () => !closed && options.valid();
  const pressed = (btn, on) => btn.setAttribute('aria-pressed', String(on));
  const setMode = () => {
    all('[data-view]').forEach((b) => pressed(b, b.dataset.view === mode));
    $('.vx-compare').hidden = mode !== 'compare' || !result;
    edges.disabled = mode === 'original';
    preview?.update(
      mode,
      edges.getAttribute('aria-pressed') === 'true',
      size.validity.valid ? +size.value : studs
    );
  };
  function info() {
    busy.hidden = !waiting;
    alternative.disabled = saving;
    const problem = renderIssue || failed;
    const over = result?.partCount > MAX_PARTS,
      warn = result?.partCount > WARN_PARTS;
    const invalid = !size.validity.valid;
    const message =
      problem ||
      (invalid
        ? 'Enter a size from ' + MIN_STUDS + ' to ' + MAX_STUDS + ' studs.'
        : over
          ? 'This exporter allows up to ' + format(MAX_PARTS) + ' Parts. Reduce resolution or colors.'
          : warn
            ? 'Large model. Lower the resolution for a faster import.'
            : '');
    status.hidden = !message;
    status.textContent = message;
    status.classList.toggle('vx-error', !!(problem || invalid || over));
    size.setAttribute('aria-invalid', String(invalid));
    const license = $('.vx-license');
    license.textContent =
      tier === 'commercial'
        ? 'Commercial license · Credit Grug Digital'
        : tier === 'free'
          ? 'Free for non-commercial use'
          : tier === null
            ? options.offline
              ? 'Customized preview. Undo your edits to download free.'
              : 'This version needs a commercial license.'
            : 'Checking download access…';
    const unlock = tier === null && !options.offline;
    $('.vx-unlock').hidden = !unlock;
    download.hidden = waiting || (!failed && unlock);
    download.disabled =
      waiting || saving || !!renderIssue || (!failed && (!result || !tier || invalid || over));
    $('.vx-notes').hidden = !tier;
    $('.vx-download i').hidden = !!failed;
    if (!savedTimer)
      $('.vx-download span').textContent = saving
        ? 'Preparing file…'
        : failed
          ? 'Try again'
          : 'Download .rbxmx';
    if (result && !invalid) {
      const { unit, size: axes } = measure(result, +size.value);
      const fmt = (n) => round(n, n < 0.01 ? 4 : n < 1 ? 3 : 2);
      $('#vx-size').textContent =
        axes.map(fmt).join(' × ') +
        ' studs · ' +
        round(unit, unit < 0.01 ? 4 : 3) +
        ' per cell' +
        (collision.checked && unit < 0.05
          ? ' · Studio treats collision dimensions below 0.05 studs as 0.05.'
          : '');
    } else $('#vx-size').textContent = invalid ? 'Size is measured in studs.' : 'Calculating the size…';
  }
  async function recheck() {
    const current = ++accessId;
    const access = await options.check().catch(() => null);
    if (!isLive() || current !== accessId) return null;
    tier = access;
    info();
    return tier;
  }
  function paint() {
    const values = result
      ? [
          format(result.count),
          format(result.partCount),
          round((1 - result.partCount / result.count) * 100, 1) + '%',
        ]
      : ['—', '—', '—'];
    all('[data-metric]').forEach((el, i) => (el.textContent = values[i]));
    $('.vx-grid').textContent = result ? result.dims.join(' × ') + ' cells' : '';
    $('.vx-fill').textContent = !solid
      ? 'Shell only. Hollow inside.'
      : !result
        ? 'Fills closed pieces and keeps open surfaces as shells.'
        : !result.closed
          ? 'Open or transparent surfaces. Shell only.'
          : result.interior
            ? label(result.interior, 'interior cell') +
              ' filled.' +
              (result.open ? ' Open or transparent pieces stay hollow.' : '')
            : result.open
              ? 'Shell only. Open or thin pieces have no interior cells.'
              : 'No room for interior cells at this resolution.';
    const swatches = $('.vx-swatches');
    swatches.replaceChildren();
    if (result) {
      const colors = [...new Set(result.styles.slice(1).map((s) => s.rgb))].sort((a, b) => a - b);
      const n = Math.min(colors.length, 32);
      for (let i = 0; i < n; i++) {
        const rgb = colors[n === 1 ? 0 : Math.round((i * (colors.length - 1)) / (n - 1))];
        const s = document.createElement('span');
        s.style.background = s.title = '#' + rgb.toString(16).padStart(6, '0');
        swatches.append(s);
      }
      swatches.title =
        label(result.colorCount, 'color') + ' from ' + format(result.fullColors) + ' sampled';
      swatches.setAttribute('aria-label', swatches.title);
    }
    preview?.setResult(result);
    setMode();
    info();
  }
  function showChoice(choice) {
    alternative.hidden = !choice;
    hint.hidden = !!choice;
    if (!choice) return;
    alternative.disabled = saving;
    alternative.dataset.value = choice.resolution;
    alternative.textContent =
      'Use ' + choice.resolution + ' cells for ' + label(choice.partCount, 'Part');
  }
  function compare(job) {
    if (result.partCount < 500 || result.resolution <= MIN_RESOLUTION) return;
    const revision = generation;
    alternativeTimer = setTimeout(() => {
      if (!isLive() || revision !== generation || job !== worker) return;
      job.postMessage({
        action: 'compare',
        revision,
        resolution: result.resolution,
        solid,
        limit: +palette.value,
      });
    }, 110);
  }
  function stop() {
    clearTimeout(alternativeTimer);
    clearTimeout(timer);
    if (worker) {
      worker.terminate();
      worker = null;
    }
    waiting = false;
    saving = false;
  }
  function fail(message) {
    stop();
    failed = message;
    if (!result) paint();
    else info();
  }
  async function received(file, revision) {
    try {
      const before = saveTier;
      if ((await recheck()) !== before || !before || !isLive() || revision !== generation) return;
      await options.save(file, filename(source.name, result.resolution, result.partCount));
      if (!isLive() || revision !== generation) return;
      $('.vx-download span').textContent = 'File ready';
      savedTimer = setTimeout(() => {
        savedTimer = null;
        info();
      }, 2000);
    } catch {
      failed = 'Could not save the file. Try again.';
    } finally {
      if (revision === generation) {
        saving = false;
        info();
      }
    }
  }
  function start() {
    if (!isLive()) return;
    try {
      const fresh = !worker;
      if (fresh) {
        const job = (worker = options.makeWorker
          ? options.makeWorker()
          : new Worker(new URL('./worker.js', import.meta.url), { type: 'module' }));
        job.onerror = (e) => {
          if (job === worker) {
            console.error(e.message);
            fail('The voxel worker could not start. Check your connection.');
          }
        };
        job.onmessage = ({ data }) => {
          if (job !== worker || !isLive()) return;
          if ('alternative' in data) {
            if (data.revision === generation) showChoice(data.alternative);
            return;
          }
          if (data.error) return fail(data.error);
          if (data.stage) {
            $('.vx-busy span').textContent = data.stage + '…';
            return;
          }
          if (data.file) {
            received(data.file, generation);
            return;
          }
          result = data.result;
          waiting = false;
          paint();
          compare(job);
        };
      }
      worker.postMessage({
        action: 'build',
        resolution: +range.value,
        limit: +palette.value,
        solid,
        ...(fresh ? { source } : {}),
      });
    } catch (e) {
      fail(e.message || 'Unable to start voxelization.');
    }
  }
  function clearSaved() {
    clearTimeout(savedTimer);
    savedTimer = null;
  }
  function build(delay = 0) {
    if (waiting || saving) stop();
    clearTimeout(alternativeTimer);
    showChoice(null);
    clearSaved();
    ++generation;
    waiting = true;
    result = null;
    failed = '';
    $('.vx-busy span').textContent = 'Building preview…';
    $('output').textContent = range.value;
    range.setAttribute('aria-valuetext', range.value + ' cells');
    all('[data-preset]').forEach((b) => pressed(b, b.dataset.preset === range.value));
    all('[data-fill]').forEach((b) => pressed(b, (b.dataset.fill === 'auto') === solid));
    paint();
    timer = setTimeout(start, delay);
  }
  async function save(notesOnly = false) {
    if (failed && !notesOnly) {
      build();
      return;
    }
    if (saving || (!notesOnly && download.disabled)) return;
    const revision = generation;
    clearSaved();
    saving = true;
    info();
    try {
      const access = await recheck();
      if (!access || !isLive() || revision !== generation) {
        saving = false;
        info();
        return;
      }
      const readme = await options.readme(access);
      if (!isLive() || revision !== generation) return;
      if (notesOnly) {
        await options.save(new Blob([readme], { type: 'text/markdown' }), 'README.md');
        saving = false;
        info();
        return;
      }
      saveTier = access;
      worker.postMessage({
        action: 'save',
        settings: { name: source.name, studs: +size.value, collision: collision.checked, readme },
      });
    } catch (e) {
      if (isLive() && revision === generation)
        fail('Could not prepare the file. Check your connection and try again.');
    }
  }
  function refreshSettings() {
    if (saving) {
      build();
      return;
    }
    clearSaved();
    setMode();
    info();
  }
  function close() {
    if (closed) return;
    closed = true;
    ++generation;
    stop();
    clearSaved();
    preview?.dispose();
    window.removeEventListener('focus', recheck);
    window.removeEventListener('storage', recheck);
    if (help.open) help.close();
    dialog.close();
    dialog.remove();
    options.onClose();
  }
  dialog.oncancel = (e) => {
    e.preventDefault();
    close();
  };
  $('.vx-close').onclick = close;
  $('.vx-import').onclick = () => help.showModal();
  $('.vx-help .vx-heading button').onclick = () => help.close();
  $('.vx-notes').onclick = () => save(true);
  $('.vx-busy button').onclick = () => fail('Preview canceled.');
  download.onclick = () => save();
  alternative.onclick = () => {
    range.value = alternative.dataset.value;
    build();
  };
  range.oninput = () => build(140);
  palette.onchange = () => build();
  size.oninput = collision.onchange = refreshSettings;
  all('[data-view]').forEach(
    (b) =>
      (b.onclick = () => {
        mode = b.dataset.view;
        setMode();
      })
  );
  all('[data-preset]').forEach(
    (b) =>
      (b.onclick = () => {
        range.value = b.dataset.preset;
        build();
      })
  );
  all('[data-fill]').forEach(
    (b) =>
      (b.onclick = () => {
        solid = b.dataset.fill === 'auto';
        build();
      })
  );
  edges.onclick = () => {
    pressed(edges, edges.getAttribute('aria-pressed') !== 'true');
    setMode();
  };
  back.onclick = () => pressed(back, stage.classList.toggle('vx-cover'));
  $('[data-option=reset]').onclick = () => preview?.reset();
  dialog.showModal();
  try {
    preview = viewer($('canvas'), source, (msg) => {
      renderIssue = msg;
      info();
    });
  } catch (e) {
    console.error(e);
    close();
    throw Error('3D preview unavailable. Enable WebGL 2 and try again.');
  }
  window.addEventListener('focus', recheck);
  window.addEventListener('storage', recheck);
  recheck();
  build();
  return close;
}
