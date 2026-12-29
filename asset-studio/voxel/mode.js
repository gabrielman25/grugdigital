export { mountRoblox } from './startup.js';
import { collisionMode, collisionLabel } from './collision.js';
import { checkout } from './cart.js';
import { welcome, shouldGuide } from './guide.js';
import { cards, canConvert } from './cards.js';
import { mountItem } from './item.js';
import {
  DEFAULT_DENSITY,
  minimumCells,
  MIN_DENSITY,
  MAX_DENSITY,
  DEFAULT_SCALE,
  MIN_SCALE,
  MAX_SCALE,
  cellStuds,
  studsPerMeter,
  densityLabel,
  densityValue,
  decimal,
} from './world.js';

const defaults = {
  density: DEFAULT_DENSITY,
  limit: 8,
  scale: DEFAULT_SCALE,
  solid: true,
  collision: 'box',
  compare: false,
  r6: false,
};
const palettes = [8, 16, 32, 64, 0];
const fields = {
  density: 'density',
  limit: 'colors',
  scale: 'scale',
  compare: 'compare',
  r6: 'r6',
  solid: 'shell',
  collision: 'collision',
};
export function readSettings(url) {
  const p = url.searchParams;
  function number(key, min, max, whole = false) {
    // Older links can still set detail. Never interpret a per-item longest
    // side as the conversion between meters and studs.
    const text = p.get(fields[key]) ?? (key === 'density' ? p.get('cells') : null);
    const v = Number(text);
    return text &&
      text.trim() &&
      Number.isFinite(v) &&
      v >= min &&
      v <= max &&
      (!whole || Number.isInteger(v))
      ? v
      : defaults[key];
  }
  const limit = number('limit', 0, 64, true);
  const density = number('density', MIN_DENSITY, MAX_DENSITY);
  return {
    density: density === decimal(density) ? densityValue(density) : DEFAULT_DENSITY,
    limit: palettes.includes(limit) ? limit : defaults.limit,
    scale: number('scale', MIN_SCALE, MAX_SCALE, true),
    solid: p.get('shell') !== '1',
    collision: collisionMode(p.get('collision')),
    compare: p.get('compare') === '1',
    r6: p.get('r6') === '1',
  };
}

export function writeSettings(url, options) {
  url.searchParams.delete('cells');
  url.searchParams.delete('studs');
  for (const [name, key] of Object.entries(fields)) {
    const v = name === 'collision' ? collisionMode(options.collision) : options[name] ?? defaults[name];
    if (v === defaults[name]) url.searchParams.delete(key);
    else if (name === 'collision') url.searchParams.set(key, v === 'areas' ? '2' : '0');
    else url.searchParams.set(key, typeof v === 'boolean' ? '1' : String(v));
  }
  return url;
}

// Only public, reconstructible item and browse routes go on the clipboard.
// Never share a key, a private cart reference or arbitrary query parameters.
export function shareURL(url, settings) {
  const next = new URL(url.pathname, url.origin);
  next.searchParams.set('mode', 'roblox');
  const [route, ...filters] = url.hash.split('&');
  if (/^#(?:store|item-[a-z]+-[a-z0-9]+(?:-[a-z0-9-]+)?)$/.test(route)) next.hash = route;
  if (/^#search-[a-z0-9-]+$/i.test(route)) {
    const safe = filters.filter((v) =>
      /^(?:in|like|type|tag|color|price|size|more|sort)=[a-zA-Z0-9.,_-]+$/.test(v)
    );
    next.hash = [route, ...safe].join('&');
  }
  return writeSettings(next, settings).href;
}

const styleURL = new URL('./mode.css', import.meta.url);
function dialog(app, title, content, initial, returnTo) {
  const d = document.createElement('dialog');
  d.className = 'mx-dialog';
  d.setAttribute('aria-labelledby', 'mx-title');
  d.innerHTML = `<div class="mx-title"><h2 id="mx-title">${title}</h2><button type="button" class="mx-close" aria-label="Close">×</button></div>${content}`;
  const trigger = returnTo || app.host.activeElement;
  app.root.append(d);
  const close = () => d.close();
  d.querySelector('.mx-close').onclick = close;
  d.addEventListener('click', (e) => {
    if (e.target !== d) return;
    const r = d.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) close();
  });
  // Native Escape dismissal still runs. Studio shortcuts behind the modal do not.
  d.addEventListener('keydown', (event) => event.stopPropagation());
  d.onclose = () => {
    d.remove();
    if (!d.returnValue && trigger?.isConnected) trigger.focus({ preventScroll: true });
  };
  d.showModal();
  d.querySelector(initial)?.focus({ preventScroll: true });
  return d;
}

export function activate(app, tools, goStandard, remember) {
  let options = readSettings(new URL(location.href)),
    item,
    disposed = false,
    scanFrame = 0,
    activeDialog = null;
  const css = document.createElement('link');
  css.rel = 'stylesheet';
  css.href = styleURL;
  const checkoutCSS = document.createElement('link');
  checkoutCSS.rel='stylesheet';
  checkoutCSS.href=new URL('./cart.css', import.meta.url);
  app.host.append(css,checkoutCSS);
  const get = () => options;
  let initial = app.cur;
  const grid = cards(app, get, {settings, guide});
  let intro = shouldGuide();
  const cart=checkout(app,{get,apply,settings,show,guide,more,prioritize:grid.pause,
    normalize: value=>readSettings(writeSettings(new URL(location.origin),value))});
  function tell() {
    tools.querySelector('b').textContent = densityLabel(options.density);
    tools.querySelector('b').dataset.short = decimal(options.density) + '/m';
    const details =
      decimal(options.density) +
      ' cells per meter, ' +
      decimal(cellStuds(options.density, options.scale)) +
      ' studs per base cell, ' + minimumCells(options.density) + ' cells for small props, ' +
      collisionLabel(options.collision) + ', ' + options.scale +
      '% world scale, ' +
      (options.limit ? options.limit + ' colors' : 'exact colors');
    tools.title = details;
    tools.setAttribute('aria-label', 'Roblox settings and help, ' + details);
    remember({ ...options });
  }
  tell();
  function apply(next, update = true) {
    if (JSON.stringify(next) === JSON.stringify(options)) return;
    const rebuild =
      options.limit !== next.limit || options.density !== next.density || options.solid !== next.solid;
    options = next;
    if (update) history.replaceState(history.state, '', writeSettings(new URL(location.href), next));
    tell();
    item?.refresh(rebuild);
    grid.refresh(rebuild);
    cart.refresh();
  }
  function closeDialog() {
    if (activeDialog?.open) activeDialog.close('leaving');
    activeDialog = null;
  }
  function show(title, body, first, el) {
    closeDialog();
    return (activeDialog = dialog(app, title, body, first, el));
  }
  function more(trigger) {
    const d = show(
      'More download options',
      `
      <p>Standard Asset Studio has the original model formats and cart downloads. You’ll keep the same selection. Roblox Part colors and the baseplate apply to .rbxmx downloads only.</p>
      <p>Stay here to download editable Roblox Parts as a <b>.rbxmx</b> file.</p>
      <div class="mx-confirm">
        <button class="btn" data-mx-standard>Go to Standard Asset Studio</button>
        <button class="btn go" data-mx-stay>Stay in Roblox Mode</button>
      </div>`,
      '[data-mx-stay]',
      trigger
    );
    d.querySelector('[data-mx-stay]').onclick = () => d.close();
    d.querySelector('[data-mx-standard]').onclick = () => {
      d.close('switch');
      goStandard();
      const download = app.main.querySelector(
        '.acts .get:not([hidden]) [data-act=zip],.lic [data-act=zip]'
      );
      if (download?.getClientRects().length) download.focus({ preventScroll: true });
    };
  }
  function guide(trigger=tools) {
    intro=false;
    return welcome(app,show,trigger);
  }
  function settings(trigger = tools) {
    const d = show(
      'Roblox settings',
      `
      <p class="mx-explain">Resolution changes detail. World scale changes the size of every model together.</p>
      <form class="mx-form">
        <label class="mx-line" for="mx-res">Resolution <output for="mx-res"></output></label>
        <input id="mx-res" type="range" min="${MIN_DENSITY}" max="${MAX_DENSITY}" step="0.01" value="${decimal(options.density)}">
        <div class="mx-choices" role="group" aria-label="Cells per meter">${[5, 10, decimal(DEFAULT_DENSITY), 40].map((v) => `<button type="button" data-mx-cells="${v}">${v === decimal(DEFAULT_DENSITY) ? 'Default' : v + '/m'}</button>`).join('')}</div>
        <p class="mx-hint"><span class="mx-floor"></span> Larger models use the shared grid. The 12,000 Part limit includes collision boxes and the baseplate.</p>
        <label class="mx-line">World scale <span><input id="mx-size" type="number" min="${MIN_SCALE}" max="${MAX_SCALE}" step="1" inputmode="numeric" required value="${options.scale}"> %</span></label>
        <input id="mx-scale" aria-label="World scale in percent" type="range" min="${MIN_SCALE}" max="${MAX_SCALE}" step="1" value="${options.scale}">
        <p class="mx-hint mx-pitch" aria-live="polite"></p>
        <label class="mx-line" for="mx-r6">R6 size reference <input type="checkbox" id="mx-r6"></label>
        <p class="mx-hint">Ben stands beside your model in the preview only. His neck is 4 studs above the ground.</p>
        <label class="mx-line" for="mx-compare">Compare catalog sizes <input type="checkbox" id="mx-compare"></label>
        <p class="mx-hint">Use the same zoom for visible cards. This only changes the camera.</p>
        <label class="mx-line">Palette <select id="mx-colors">${palettes.map((v) => `<option value="${v}">${v ? v + ' colors' : 'Exact colors'}</option>`).join('')}</select></label>
        <label class="mx-line">Fill <select id="mx-fill"><option value="auto">Auto</option><option value="shell">Shell only</option></select></label>
        <p class="mx-hint">Auto fills closed opaque meshes. Open, cutout or transparent pieces stay hollow.</p>
        <label class="mx-line" for="mx-collision">Collision <select id="mx-collision"><option value="box">One box</option><option value="areas">Fitted boxes</option><option value="off">Off</option></select></label>
        <p class="mx-hint mx-hit" aria-live="polite"></p>
        <div class="mx-buttons"><button type="button" class="btn" data-mx-cancel>Cancel</button><button type="submit" class="btn go">Apply settings</button></div>
      </form>
      <div class="mx-share"><button class="mx-link" data-mx-copy>Copy current Roblox link</button><button class="mx-link" data-mx-help>Help &amp; import</button></div>
      <p class="mx-hint mx-copy-status" role="status">The link shares the current page and applied settings. Unsaved edits and poses stay on this device.</p>`,
      '#mx-res',
      trigger
    );
    const q = (s) => d.querySelector(s),
      range = q('#mx-res'),
      size = q('#mx-size'),
      scale = q('#mx-scale'),
      palette = q('#mx-colors'),
      fill = q('#mx-fill'),
      collision = q('#mx-collision'),
      compare = q('#mx-compare');
    compare.checked = options.compare;
    q('#mx-r6').checked = options.r6;
    palette.value = String(options.limit);
    collision.value = collisionMode(options.collision);
    fill.value = options.solid ? 'auto' : 'shell';
    const choices = Array.from(d.querySelectorAll('[data-mx-cells]'));
    function sync(event) {
      if (event?.target === scale) size.value = scale.value;
      const n = densityValue(+range.value);
      q('output').textContent = decimal(n) + (n === 1 ? ' cell per meter' : ' cells per meter');
      range.setAttribute('aria-valuetext', q('output').textContent);
      const valid = size.validity.valid;
      if (valid) {
        scale.value = size.value;
        scale.setAttribute('aria-valuetext', size.value + '%');
      }
      q('.mx-pitch').textContent = valid
        ? '1 m = ' +
          decimal(studsPerMeter(+size.value)) +
          ' studs · ' +
          +cellStuds(n, +size.value).toFixed(4) +
          ' studs per base cell'
        : 'Choose a whole percentage from ' + MIN_SCALE + ' to ' + MAX_SCALE + '.';
      for (const c of choices) c.setAttribute('aria-pressed', String(c.dataset.mxCells === range.value));
      const floor = minimumCells(n);
      q('.mx-floor').textContent = 'Props smaller than the treasure chest get ' + floor +
        (floor === 1 ? ' cell' : ' cells') + ' along their longest side. They keep their size.';
      q('.mx-hit').textContent = ({
        box:'One invisible box fits each model. Openings are covered.',
        areas:'Up to six invisible boxes per model leave larger openings clear where possible.',
        off:'Models are decorative. The baseplate stays solid.'
      })[collision.value] + ' Visible blocks have no collision. All Part shadows are off.';
    }
    for (const c of choices)
      c.onclick = () => {
        range.value = c.dataset.mxCells;
        sync();
      };
    q('form').oninput = sync;
    sync();
    q('[data-mx-cancel]').onclick = () => d.close();
    q('form').onsubmit = (e) => {
      e.preventDefault();
      if (!size.reportValidity()) return;
      apply({
        density: densityValue(+range.value),
        limit: +palette.value,
        scale: +size.value,
        solid: fill.value === 'auto',
        collision: collision.value,
        compare: compare.checked,
        r6: q('#mx-r6').checked,
      });
      d.close();
    };
    q('[data-mx-copy]').onclick = async () => {
      const origin = new URL(location.href);
      // An actual Randomize seed is reproducible. Slider edits and the
      // current animation frame have no public identifier in native Studio.
      const current = app.cur?.it;
      if (
        /^#item-/.test(origin.hash) &&
        current &&
        current.seed !== app.cur.seed &&
        !app.S.by[current.k]?.scene
      ) {
        origin.hash = app.key(current);
      }
      const href = shareURL(origin, options);
      const note = q('.mx-copy-status');
      try {
        await navigator.clipboard.writeText(href);
        note.textContent = app.cur?.it.edited
          ? 'Link copied for this seed and applied settings. Unsaved edits and poses stay here.'
          : 'Link copied. It opens Roblox Mode with the applied settings.';
      } catch {
        const input = document.createElement('input');
        input.readOnly = true;
        input.value = href;
        input.setAttribute('aria-label', 'Roblox link');
        note.replaceChildren(input);
        input.select();
      }
    };
    q('[data-mx-help]').onclick = () => guide(trigger);
  }

  // Keep original ZIP actions behind an explicit switch to Standard.
  function intercept(e) {
    const zip = e.target.closest('.lic [data-act=zip],.acts .get [data-act=zip]');
    if (!zip) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    more(zip);
  }
  app.root.addEventListener('click', intercept, true);
  let previous = app.page;
  function sync() {
    scanFrame = 0;
    if (disposed) return;
    if (previous !== app.page) {
      previous = app.page;
      closeDialog();
    }
    const view = app.main.querySelector('.item>.view,.scene.person>.view');
    if (item && (!view || !item.matches(view))) {
      item.dispose();
      item = null;
    }
    if (
      view &&
      app.cur &&
      !item &&
      canConvert(app.S?.by[app.cur.it.k]) &&
      app.main.querySelector('.acts .get')
    ) {
      item = mountItem(app, view, {
        get,
        apply,
        settings,
        more,
        guide,
        prioritize: grid.pause,
        placeholder: grid.placeholder,
        previewData: grid.previewData,
        voxels: grid.voxels,
        snapshot: grid.snapshot,
        grant: grid.grant,
        show,
        keepPose: initial === app.cur,
      });
    }
    grid.scan();
    cart.sync();
    if(intro && app.page && !activeDialog && !app.root.querySelector('dialog[open]') && !/^#(code|key|license)/.test(location.hash)){
      guide(tools);
    }
    const unsupported = app.main.querySelector('.scene:not(.person) .acts');
    const target = unsupported || app.main.querySelector('.rest .none');
    if (target && !target.querySelector('.mx-note')) {
      const note = document.createElement('div');
      note.className = 'mx-note';
      note.innerHTML = unsupported
        ? '<p>Roblox Mode supports single assets. Open Standard for full scenes, packs and other formats.</p><button class="mx-link">More download options</button>'
        : '<p>Roblox Mode focuses on lighter models. Try Standard for trees, large models and full scenes.</p><button class="mx-link">Show in Standard</button>';
      note.querySelector('button').onclick = (e) => unsupported ? more(e.currentTarget) : goStandard();
      target.prepend(note);
    }
  }
  const observer = new MutationObserver((records) => {
    if (
      !scanFrame &&
      records.some((r) =>
        [...r.addedNodes, ...r.removedNodes].some(
          (n) => n.nodeType === 1 && !n.closest?.('.mx-dialog,.mx-controls,.mx-stats')
        )
      )
    )
      scanFrame = requestAnimationFrame(sync);
  });
  observer.observe(app.main, { childList: true, subtree: true });
  function browseAgain() {
    app.rest?.clear();
    if (!app.page || !(app.page === 'store' || app.page.startsWith('search-'))) return;
    app.fresh = true;
    app.whole = '';
    app.route();
  }
  browseAgain();
  sync();
  return {
    settings,
    help:guide,
    readURL: () => apply(readSettings(new URL(location.href)), false),
    dispose() {
      disposed = true;
      closeDialog();
      observer.disconnect();
      cancelAnimationFrame(scanFrame);
      app.root.removeEventListener('click', intercept, true);
      item?.dispose();
      cart.dispose();
      grid.dispose();
      for (const note of app.main.querySelectorAll('.mx-note')) note.remove();
      css.remove();
      checkoutCSS.remove();
      browseAgain();
    },
  };
}
