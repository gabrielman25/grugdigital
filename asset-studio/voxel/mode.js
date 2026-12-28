import { cards, canConvert } from './cards.js';
import { mountItem } from './item.js';
import { MIN_RESOLUTION, MAX_RESOLUTION, MIN_STUDS, MAX_STUDS } from './blocks.js';

const defaults = { resolution: 20, limit: 16, studs: 12, solid: true, collision: false };
const palettes = [8, 16, 32, 64, 0];
const fields = {
  resolution: 'cells',
  limit: 'colors',
  studs: 'studs',
  solid: 'shell',
  collision: 'collision',
};
export function readSettings(url) {
  const p = url.searchParams;
  function number(key, min, max, whole = false) {
    const text = p.get(fields[key]);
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
  return {
    resolution: number('resolution', MIN_RESOLUTION, MAX_RESOLUTION, true),
    limit: palettes.includes(limit) ? limit : defaults.limit,
    studs: number('studs', MIN_STUDS, MAX_STUDS),
    solid: p.get('shell') !== '1',
    collision: p.get('collision') === '1',
  };
}

export function writeSettings(url, options) {
  for (const [name, key] of Object.entries(fields)) {
    const v = options[name];
    if (v === defaults[name]) url.searchParams.delete(key);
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
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
      close();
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
  app.host.append(css);
  const get = () => options;
  let initial = app.cur;
  const grid = cards(app, get);
  function tell() {
    tools.querySelector('b').textContent = options.resolution + ' cells';
    const details =
      options.resolution +
      ' cells, ' +
      options.studs +
      ' studs, ' +
      (options.limit ? options.limit + ' colors' : 'exact colors');
    tools.title = details;
    tools.setAttribute('aria-label', 'Roblox settings, ' + details);
    remember({ ...options });
  }
  tell();
  function apply(next, update = true) {
    if (JSON.stringify(next) === JSON.stringify(options)) return;
    const rebuild =
      options.limit !== next.limit ||
      options.resolution !== next.resolution ||
      options.solid !== next.solid;
    options = next;
    if (update)
      history.replaceState(history.state, '', writeSettings(new URL(location.href), next));
    tell();
    item?.refresh(rebuild);
    if (rebuild) grid.refresh();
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
      <p>Standard Asset Studio has the original model formats and cart downloads. You’ll keep this selection and its current settings.</p>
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
  function guide(trigger) {
    const d = show(
      'Insert into Roblox Studio',
      `
      <ol><li>Select <b>Download .rbxmx</b> on an asset.</li>
      <li>Open a place in Studio. In <b>Explorer</b>, right-click <b>Workspace</b> and choose <b>Insert From File…</b></li>
      <li>Open the downloaded model. Select it in Explorer and press <b>F</b> to find it. Expand it to edit individual Parts.</li></ol>
      <p>Anchored blocks keep a single pose. The pivot is at the middle of the base. Y points up. There are no rigs, scripts or mesh uploads.</p>
      <p>Try a lower resolution for repeated models and test the result in your own place.</p>
      <button class="btn go mx-full" data-mx-done>Got it</button>`,
      '[data-mx-done]',
      trigger
    );
    d.querySelector('[data-mx-done]').onclick = () => d.close();
  }
  function settings(trigger = tools) {
    const d = show(
      'Roblox settings',
      `
      <p class="mx-explain">Applies to previews and downloads across this Studio.</p>
      <form class="mx-form">
        <label class="mx-line" for="mx-res">Resolution <output for="mx-res"></output></label>
        <input id="mx-res" type="range" min="${MIN_RESOLUTION}" max="${MAX_RESOLUTION}" value="${options.resolution}">
        <div class="mx-choices" role="group" aria-label="Resolution presets">${[12, 20, 32, 40].map((v) => `<button type="button" data-mx-cells="${v}">${v} cells</button>`).join('')}</div>
        <p class="mx-hint">Fewer cells usually mean fewer Parts. Above 12,000 Parts, lower the resolution to download.</p>
        <label class="mx-line">Longest side <span><input id="mx-size" type="number" min="${MIN_STUDS}" max="${MAX_STUDS}" step="any" required value="${options.studs}"> studs</span></label>
        <label class="mx-line">Palette <select id="mx-colors">${palettes.map((v) => `<option value="${v}">${v ? v + ' colors' : 'Exact colors'}</option>`).join('')}</select></label>
        <label class="mx-line">Fill <select id="mx-fill"><option value="auto">Auto</option><option value="shell">Shell only</option></select></label>
        <p class="mx-hint">Auto fills closed opaque meshes. Open, cutout or transparent pieces stay hollow.</p>
        <label class="mx-line" for="mx-collision">Collision <input type="checkbox" id="mx-collision"></label>
        <p class="mx-hint mx-size-warning" hidden>Collision may be thicker than the visible blocks below 0.05 studs.</p>
        <div class="mx-buttons"><button type="button" class="btn" data-mx-cancel>Cancel</button><button type="submit" class="btn go">Apply settings</button></div>
      </form>
      <div class="mx-share"><button class="mx-link" data-mx-copy>Copy current Roblox link</button><button class="mx-link" data-mx-help>How to import</button></div>
      <p class="mx-hint mx-copy-status" role="status">The link shares the current page and applied settings. Unsaved edits and poses stay on this device.</p>`,
      '#mx-res',
      trigger
    );
    const q = (s) => d.querySelector(s),
      range = q('#mx-res'),
      size = q('#mx-size'),
      palette = q('#mx-colors'),
      fill = q('#mx-fill'),
      collision = q('#mx-collision');
    palette.value = String(options.limit);
    collision.checked = options.collision;
    fill.value = options.solid ? 'auto' : 'shell';
    const choices = Array.from(d.querySelectorAll('[data-mx-cells]'));
    function sync() {
      q('output').textContent = range.value + ' cells';
      for (const c of choices)
        c.setAttribute('aria-pressed', String(c.dataset.mxCells === range.value));
      q('.mx-size-warning').hidden = !collision.checked || +size.value / +range.value >= 0.05;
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
        resolution: +range.value,
        limit: +palette.value,
        studs: +size.value,
        solid: fill.value === 'auto',
        collision: collision.checked,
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

  // Existing saved carts still contain the original formats. Don't present
  // a ZIP as though it were an individual Roblox model.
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
        keepPose: initial === app.cur,
      });
    }
    grid.scan();
    const unsupported = app.main.querySelector('.scene:not(.person) .acts');
    const target = unsupported || app.main.querySelector('.lic,.rest .none');
    if (target && !target.querySelector('.mx-note')) {
      const note = document.createElement('div');
      note.className = 'mx-note';
      note.innerHTML = `<p>${target.matches('.lic') ? 'Open a single item to download Roblox Parts. Cart ZIP files use Standard formats.' : 'Roblox Mode supports single assets. Open Standard for full scenes, packs and other formats.'}</p><button class="mx-link">More download options</button>`;
      note.querySelector('button').onclick = (e) => more(e.currentTarget);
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
    readURL: () => apply(readSettings(new URL(location.href)), false),
    dispose() {
      disposed = true;
      closeDialog();
      observer.disconnect();
      cancelAnimationFrame(scanFrame);
      app.root.removeEventListener('click', intercept, true);
      item?.dispose();
      grid.dispose();
      for (const note of app.main.querySelectorAll('.mx-note')) note.remove();
      css.remove();
      browseAgain();
    },
  };
}
