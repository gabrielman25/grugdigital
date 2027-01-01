import { selected } from './capture.js';

// Small opt-in extension of the app returned by GrugStudio.mount(). Avoid
// editing studio.js, changing existing actions or eagerly loading a 3D engine.
const styles = `
.acts.has-voxel .vx-open{background:var(--text);color:var(--bg);box-shadow:none;min-width:0;white-space:nowrap}
.acts.has-voxel .vx-open:disabled{opacity:.5;cursor:progress}
.acts.has-voxel .vx-open:hover:not(:disabled){filter:brightness(1.2)}
.acts.has-voxel .vx-open:focus-visible{outline-offset:3px}
.item .acts.has-voxel{display:flex;flex-wrap:nowrap}
.item .acts.has-voxel .get,.item .acts.has-voxel .btn{flex:1 1 auto;min-width:0}
.item .acts.has-voxel .btn{padding-inline:10px;gap:6px;white-space:nowrap;font-size:clamp(14px,1.45cqi,17px)}
.has-voxel:has(.get:not([hidden])) .vx-wide{display:none}
.scene.person .acts.has-voxel{flex-wrap:wrap;align-items:center}
.scene.person .acts.has-voxel .btn{min-height:46px;white-space:nowrap}
@container(max-width:1020px){
  .acts.has-voxel:has(.get:not([hidden])) .btn{font-size:14px;padding-inline:8px;gap:5px}
  .acts.has-voxel:has(.get:not([hidden])) .btn[data-act=add] .ic{display:none}
}
@container(max-width:760px){
  .acts.has-voxel:has(.get:not([hidden])) .btn{font-size:clamp(13px,3.8cqi,16px);padding-inline:6px}
  .scene.person .acts.has-voxel{display:flex;gap:6px;width:100%}
  .scene.person .acts.has-voxel .btn,.scene.person .acts.has-voxel .get{flex:1 1 auto;min-width:0}
}
@container(max-width:375px){
  .acts.has-voxel:has(.get:not([hidden])) .btn[data-act=zip] .ic{display:none}
}
`;
let loaded;
function dependencies() {
  if (loaded) return loaded;
  function asset(path, js = false) {
    const el = document.createElement(js ? 'script' : 'link');
    if (js) el.src = path;
    else {
      el.rel = 'stylesheet';
      el.href = path;
    }
    return new Promise((resolve, reject) => {
      el.onload = resolve;
      el.onerror = () => {
        el.remove();
        reject(Error('Could not load the preview. Try again.'));
      };
      document.head.append(el);
    });
  }
  loaded = Promise.all([
    import('./panel.js'),
    asset('/static/grug/grug.css'),
    window.GRUG ? null : asset('/static/grug/grug.js', true),
    asset(new URL('./panel.css', import.meta.url)),
  ])
    .then(([panel]) => panel)
    .catch((e) => {
      loaded = null;
      throw e;
    });
  return loaded;
}

// Use the same native cost() decision that controls this exact item's free
// download. Never cache a granted entitlement or copy the private stock list.
export function access(app, cur, isCurrent) {
  return async () => {
    if (!isCurrent() || app.o.onPick) return null;
    const license = await app.license.open().catch(() => null);
    if (!isCurrent()) return null;
    if (license) return 'commercial';
    await app.library(cur.it.k);
    if (!isCurrent()) return null;
    app.cost(cur);
    const get = app.main.querySelector('.get'),
      cost = app.main.querySelector('.cost');
    return get && !get.hidden && cost?.dataset.free === 'true' ? 'free' : null;
  };
}

export function attach(app, options = {}) {
  if (!app?.main || !app.host || app.o.onPick || typeof app.iconOf !== 'function') return;
  const style = document.createElement('style');
  style.textContent = styles;
  app.host.append(style);
  let viewObserver, active;
  function sync() {
    if (active && !active.valid()) active.close();
    const acts = app.main.querySelector('.item .pan>.acts,.scene.person .top>.acts');
    if (!acts || acts.querySelector('.vx-open')) return;
    const cur = app.cur,
      view = app.main.querySelector('.view');
    if (!cur || !view || !acts.querySelector('.get')) return;
    viewObserver?.disconnect();
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'btn vx-open';
    button.title = 'Voxelize for Roblox';
    button.setAttribute('aria-label', button.title);
    button.setAttribute('aria-haspopup', 'dialog');
    button.innerHTML =
      app.iconOf('cube') + '<span>Voxelize<span class="vx-wide"> for Roblox</span></span>';
    const person = !!acts.closest('.person');
    let loading = false;
    function ready() {
      if (active && !active.valid()) active.close();
      const chosen =
        person && view.querySelector('button[data-style][aria-pressed=true]')?.dataset.style;
      const full = person
        ? !!view.dataset.style &&
          (!chosen || chosen === view.dataset.style) &&
          !view.querySelector('.ring.on')
        : !!(cur.m && cur.g?.root && view.dataset.done);
      button.disabled = loading || !app.draw || !full;
      button.title = loading
        ? 'Opening the preview'
        : !app.draw
          ? '3D is unavailable'
          : full
            ? 'Voxelize for Roblox'
            : 'Waiting for the full model';
    }
    button.onclick = async (event) => {
      event.stopPropagation();
      if (app.cur !== cur || active || loading) return;
      loading = true;
      ready();
      const token = app.same(cur.it),
        model = cur.m,
        style = view.dataset.style;
      const valid = () =>
        button.isConnected &&
        app.cur === cur &&
        cur.m === model &&
        app.same(cur.it) === token &&
        style === view.dataset.style;
      try {
        // Capture first, before any network or lazy loading can advance a pose.
        const [source, panel] = await Promise.all([
          selected(app),
          (options.load || dependencies)(),
        ]);
        if (!valid()) return;
        const check = access(app, cur, valid);
        const close = panel.open(source, {
          check,
          valid,
          offline: !!options.offline,
          makeWorker: options.makeWorker,
          theme: app.root.dataset.theme,
          background: view.style.getPropertyValue('--c'),
          ...fileActions(app, valid, source),
          onClose: () => {
            active = null;
            if (valid()) button.focus({ preventScroll: true });
          },
        });
        active = { valid, close };
      } catch (e) {
        console.error(e);
        if (valid()) app.oops(button, e.message || 'Unable to open the voxel preview.');
      } finally {
        loading = false;
        ready();
      }
    };
    acts.classList.add('has-voxel');
    acts.querySelector('.get').after(button);
    viewObserver = new MutationObserver(ready);
    viewObserver.observe(view, {
      attributes: true,
      subtree: person,
      attributeFilter: ['data-done', 'data-style', 'data-tris', 'aria-pressed', 'class'],
    });
    ready();
  }
  new MutationObserver(sync).observe(app.main, { childList: true });
  sync();
}

// Both item paths must use the same license notices and native download adapter.
export function fileActions(app, valid, source) {
  return {
    readme: async (tier) => {
      const name = tier === 'commercial' ? 'zip-readme.md' : 'free-readme.md';
      let base = new TextDecoder().decode(await app.file(name, 'arrayBuffer')).trimEnd();
      // a free jam kit code (src/jam-kit) has its own license
      const jam = tier === 'commercial' && globalThis.PackCodes?.jam;
      if (jam && jam.on(await app.license.open())) base = (await jam.readme(base)).trimEnd();
      return base + (source.credit ? '\n\n## Made with\n\n- ' + source.credit + '.' : '') + '\n';
    },
    save: async (file, filename) => {
      const api = await app.downloads;
      if (!valid()) return;
      if (api) {
        await api.save({ filename, data: file });
        return;
      }
      const a = document.createElement('a');
      a.href = URL.createObjectURL(file);
      a.download = filename;
      document.body.append(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 60000);
    },
  };
}
