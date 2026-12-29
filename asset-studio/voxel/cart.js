import { eligibility, startCart, nameOf } from './cart-jobs.js';
import {
  CART,
  COLLECTIONS,
  collections,
  countSaved,
  persisted,
  recipes,
  version,
} from './collections.js';
import { MODE, PLATE, SETTINGS, preference, remember } from './preferences.js';
import { collisionLabel, collisionMode } from './collision.js';
import { densityLabel } from './world.js';
import { MAX_MODELS, MAX_EDGE } from './plate.js';

const defaults = { separate: false, gap: 2, width: null, depth: null };
const number = (n, min, max) => Number.isInteger(n) && n >= min && n <= max;
export function plateOptions(p) {
  const { separate, gap, width, depth } = p;
  if (typeof separate !== 'boolean' || !number(gap, 1, 32))
    throw Error('Set the spacing to a whole number from 1 to 32 studs.');
  if (!(width === null && depth === null) && !(number(width, 1, MAX_EDGE) && number(depth, 1, MAX_EDGE)))
    throw Error('Enter a width and depth from 1 to 2,048 whole studs.');
  return { separate, gap, width, depth };
}
function initial() {
  try {
    return plateOptions(JSON.parse(preference(PLATE)));
  } catch {
    return { ...defaults };
  }
}
const models = (n) => n + (n === 1 ? ' model' : ' models');
const changed = 'Another tab changed your cart, collection or settings. Review the cart and try again.';
const tooMany = 'Split this cart into groups of ' + MAX_MODELS + ' models or fewer.';
export function checkout(app, opts) {
  let panel,
    aside,
    lic,
    native,
    top,
    form,
    run,
    plate = initial(),
    revision = 0,
    access,
    subset = false,
    snapshot,
    closed = false;
  const q = (s) => panel.querySelector(s);
  const here = () => !closed && app.page === 'cart' && panel?.isConnected;
  function halt(reason) {
    run?.cancel(reason);
    run = null;
  }
  function saved() {
    const count = countSaved();
    top.querySelector('.mc-saved-button').textContent =
      'Saved carts' + (count ? ' (' + count + ')' : '');
  }
  function readForm() {
    const separate = q('#mc-separate').checked;
    const custom = q('#mc-custom').checked;
    if (separate) return { ...plate, separate };
    return plateOptions({
      separate,
      gap: q('#mc-gap').valueAsNumber,
      width: custom ? q('#mc-width').valueAsNumber : null,
      depth: custom ? q('#mc-depth').valueAsNumber : null,
    });
  }
  function drawForm() {
    q('#mc-one').checked = !plate.separate;
    q('#mc-separate').checked = plate.separate;
    q('#mc-custom').checked = plate.width != null;
    q('#mc-gap').value = plate.gap;
    q('#mc-width').value = plate.width ?? 32;
    q('#mc-depth').value = plate.depth ?? 32;
    toggle();
  }
  function toggle() {
    q('.mc-dimensions').hidden = !q('#mc-custom').checked;
    q('.mc-layout').hidden = q('#mc-separate').checked;
    q('.mc-layout').disabled = q('#mc-separate').checked;
    q('.mc-dimensions').disabled = !q('#mc-custom').checked;
  }
  function setForm() {
    toggle();
    try {
      plate = readForm();
      q('.mc-invalid').textContent = '';
      if (!remember(PLATE, JSON.stringify(plate)))
        q('.mc-storage').textContent =
          'Layout changes apply to this visit only. Site storage is unavailable.';
    } catch (e) {
      q('.mc-invalid').textContent = e.message;
    }
    paint();
  }
  function validate(c) {
    const previous = { ...c.settings };
    if (typeof previous.collision === 'boolean' || previous.collision == null)
      previous.collision = collisionMode(previous.collision);
    const normalized = opts.normalize(previous);
    if (Object.entries(normalized).some(([k, v]) => previous[k] !== v))
      throw Error('These settings are not supported in this version. The active cart is unchanged.');
    return { plate: plateOptions(c.plate), settings: normalized };
  }
  function showList(event, action) {
    if (action === 'save') {
      try {
        readForm();
      } catch (e) {
        q('.mc-invalid').textContent = e.message;
        form.reportValidity();
        return;
      }
    }
    collections(
      app,
      {
        ...opts,
        saved,
        validate,
        config: () => ({ plate: readForm(), settings: opts.get() }),
        restore: (next) => {
          plate = next.plate;
          remember(PLATE, JSON.stringify(plate));
          opts.apply(next.settings);
          sync();
        },
      },
      event.currentTarget,
      action
    );
  }
  function pick() {
    const all = app.store.cart;
    return subset ? all.filter((_, i) => !access.status[i]) : all;
  }
  function paint() {
    if (!here()) return;
    const all = app.store.cart,
      count = all.length;
    const cfg = opts.get();
    const separate = q('#mc-separate').checked;
    q('.mc-grid').textContent =
      densityLabel(cfg.density) +
      ' · ' +
      cfg.scale +
      '% · ' +
      (cfg.limit ? cfg.limit + ' colors' : 'Exact colors') + ' · ' + collisionLabel(cfg.collision);
    const start = q('.mc-download'),
      info = q('.mc-info'),
      action = q('.mc-scope'),
      unlock = q('.mc-unlock');
    top.querySelector('.mc-save').disabled = !count;
    q('.mc-count').textContent = models(count);
    start.disabled = true;
    action.hidden = unlock.hidden = true;
    form.hidden = !count;
    q('.mc-empty').hidden = !!count;
    if (!count) return;
    if (!access) {
      info.textContent = count > MAX_MODELS ? tooMany : 'Checking the selection…';
      return;
    }
    const eligible = access.status.filter((v) => !v).length,
      held = count - eligible;
    const missing = access.status.some((v) => v === 'Unavailable' || v === 'Missing settings');
    const locked = access.status.includes('License needed');
    const chosen = subset ? eligible : count;
    info.textContent = missing
      ? 'Remove unavailable items before downloading. Nothing will be skipped.'
      : held && !subset
        ? eligible +
          ' of ' +
          count +
          ' ready. ' +
          (locked ? 'Unlock the licensed models or remove them.' : 'Open Standard for scenes and packs.')
        : (subset ? 'Only ' + models(eligible) + ' selected. ' + held + ' excluded. ' : '') +
          (access.tier === 'free'
            ? 'Free for non-commercial use.'
            : 'Commercial license active. Credit Grug Digital.');
    unlock.hidden = !locked || subset;
    action.hidden = !eligible || !held || missing;
    action.textContent = subset
      ? 'Include all ' + count
      : 'Select ' +
        eligible +
        ' ' +
        (access.tier === 'free' ? 'free' : 'supported') +
        (eligible === 1 ? ' model only' : ' models only');
    start.disabled = missing || !chosen || (!subset && !!held) || !!q('.mc-invalid').textContent;
    start.textContent = separate
      ? 'Choose ' + (chosen === 1 ? '1 file' : chosen + ' files')
      : 'Download .rbxmx';
  }
  function problems(items, status) {
    const list = q('.mc-problems');
    list.replaceChildren();
    for (let i = 0; i < items.length; i++)
      if (status[i]) {
        const row = document.createElement('li'),
          label = document.createElement('span'),
          button = document.createElement('button');
        const it = items[i];
        label.textContent = nameOf(app, it) + ' · ' + status[i];
        button.className = 'mx-link';
        button.type = 'button';
        button.textContent = 'Remove';
        button.setAttribute('aria-label', 'Remove ' + nameOf(app, it));
        button.onclick = () => {
          if (app.store.cart.includes(it)) app.remove(it);
        };
        row.append(label, button);
        list.append(row);
      }
  }
  async function refresh() {
    if (!here()) return;
    halt('Settings changed. Review your cart and try again.');
    const id = ++revision;
    const all = app.store.cart;
    snapshot = version(all);
    subset = false;
    access = null;
    q('.mc-error-access').textContent = '';
    q('.mc-retry').hidden = true;
    q('.mc-storage').textContent =
      all.length && !persisted(app)
        ? 'This cart is available in this tab. It could not be confirmed in browser storage.'
        : '';
    paint();
    if (!all.length) return;
    const current = () => id === revision && here() && snapshot === version(app.store.cart);
    try {
      if (all.length > MAX_MODELS) {
        problems(
          all,
          all.map((it) => (!Object.hasOwn(app.S.by, it.k) ? 'Unavailable' : ''))
        );
        return;
      }
      const granted = await eligibility(app, all, current);
      if (!current()) return;
      access = granted;
      problems(all, access.status);
      paint();
    } catch {
      if (!current()) return;
      q('.mc-info').textContent = '';
      q('.mc-error-access').textContent =
        'Could not check every license. Check the connection and retry.';
      q('.mc-retry').hidden = false;
    }
  }
  function submit(event) {
    event.preventDefault();
    if (!here() || !access || q('.mc-download').disabled) return;
    if (version(app.store.cart) !== snapshot) {
      refresh();
      return;
    }
    const selected = structuredClone(recipes(pick()));
    const trigger = q('.mc-download'),
      cfg = opts.get(),
      start = revision;
    const layout = readForm(),
      separate = layout.separate;
    const current = () =>
      here() &&
      revision === start &&
      snapshot === version(app.store.cart) &&
      cfg === opts.get() &&
      location.hash === '#cart';
    const started = startCart(app, { ...opts, current }, trigger, {
      items: selected,
      tier: access.tier,
      settings: cfg,
      plate: layout,
      separate,
    });
    run = started;
    started.d.addEventListener(
      'close',
      () => {
        if (run === started) {
          run = null;
          refresh();
        }
      },
      { once: true }
    );
  }
  function unmount() {
    revision++;
    native?.disconnect();
    if (aside?.isConnected) {
      aside.parentElement.classList.remove('mc-active');
      aside.replaceWith(lic);
    }
    aside = null;
    panel = null;
    top?.remove();
    top = lic = null;
  }
  function sync() {
    if (closed) return;
    const buy = app.page === 'cart' ? app.main.querySelector('.buy') : null;
    if (!buy) {
      if (panel) {
        halt('Cart closed.');
        unmount();
      }
      return;
    }
    if (panel && buy.contains(panel)) return;
    if (panel) {
      halt(changed);
      unmount();
    }
    lic = buy.querySelector('.lic');
    if (!lic) return;
    top = document.createElement('div');
    top.className = 'mc-tools';
    top.innerHTML =
      '<button type="button" class="btn mc-save">Save cart</button><button type="button" class="btn mc-saved-button" aria-haspopup="dialog">Saved carts</button>';
    app.main.querySelector('.top').append(top);
    top.querySelector('.mc-save').onclick = (e) => showList(e, 'save');
    top.querySelector('.mc-saved-button').onclick = (e) => showList(e, 'browse');
    saved();
    aside = document.createElement('aside');
    aside.className = 'mc-aside';
    buy.classList.add('mc-active');
    lic.before(aside);
    aside.append(lic);
    panel = document.createElement('section');
    panel.className = 'mc-checkout';
    panel.setAttribute('aria-label', 'Roblox checkout');
    panel.innerHTML = `
     <div class="mc-head"><h2>Roblox checkout</h2><span class="mc-count"></span></div>
     <div class="mc-empty" hidden><p>Add a model or load a saved cart to get started.</p><a class="btn go" href="#store" data-go="store">Browse assets</a></div>
     <form>
       <fieldset class="mc-choices"><legend>Download as</legend>
       <label><input type="radio" id="mc-one" name="mc-format" value="plate"><span>One baseplate</span></label>
       <label><input type="radio" id="mc-separate" name="mc-format" value="files"><span>Separate models</span></label>
       </fieldset>
       <fieldset class="mc-layout"><legend>Baseplate in studs</legend>
         <div class="mc-size"><label><input type="checkbox" id="mc-custom"> Custom size</label><label>Spacing <input type="number" id="mc-gap" min="1" max="32" step="1" required inputmode="numeric"></label></div>
         <fieldset class="mc-dimensions" hidden><legend>Size in studs</legend>
           <label>Width <input type="number" id="mc-width" min="1" max="2048" required inputmode="numeric"></label>
           <label>Depth <input type="number" id="mc-depth" min="1" max="2048" required inputmode="numeric"></label>
         </fieldset>
         <p>Auto fit leaves space around every model. Size and spacing are in studs.</p>
       </fieldset>
       <p class="mc-invalid mc-error" role="alert"></p>
       <button type="button" class="mx-link mc-grid" aria-label="Change grid settings"></button>
       <p class="mc-info" role="status"></p>
       <ul class="mc-problems"></ul>
       <p class="mc-error mc-error-access" role="alert"></p>
       <button type="button" class="mx-link mc-retry" hidden>Retry license check</button>
       <button type="button" class="mx-link mc-unlock" hidden>Go to license options</button>
       <button type="button" class="mx-link mc-scope" hidden></button>
       <button type="submit" class="btn go mc-download" disabled>Download .rbxmx</button>
       <p>Editable, anchored Parts in static poses. No preview guides.</p>
     </form>
     <p class="mc-storage mc-error" role="status"></p>
     <div class="mx-secondary"><button class="mx-link mc-more">More download options</button><button class="mx-link mc-help">Help &amp; import</button></div>`;
    aside.prepend(panel);
    form = q('form');
    drawForm();
    q('.mc-more').onclick = (e) => opts.more(e.currentTarget);
    q('.mc-help').onclick = (e) => opts.guide(e.currentTarget);
    q('.mc-grid').onclick = (e) => opts.settings(e.currentTarget);
    q('.mc-scope').onclick = () => {
      subset = !subset;
      paint();
    };
    q('.mc-unlock').onclick = () => {
      lic.scrollIntoView({ block: 'center' });
      lic.querySelector('input')?.focus({ preventScroll: true });
    };
    q('.mc-retry').onclick = refresh;
    form.oninput = setForm;
    form.onsubmit = submit;
    native = new MutationObserver(() => {
      if (here()) refresh();
    });
    native.observe(lic, { childList: true });
    refresh();
  }
  function storage(e) {
    if (!here()) return;
    if (
      e.key == null ||
      [CART, COLLECTIONS, MODE, SETTINGS, PLATE, 'grug.packshack.license.v1'].includes(e.key)
    ) {
      halt(changed);
      saved();
      if (e.key == null) {
        app.store.cart = [];
        app.badge();
        app.cart();
      }
      if (e.key === CART || e.key == null || e.key === 'grug.packshack.license.v1') sync();
    }
  }
  window.addEventListener('storage', storage);
  return {
    sync,
    refresh,
    dispose() {
      closed = true;
      window.removeEventListener('storage', storage);
      halt('Roblox Mode closed.');
      unmount();
    },
  };
}
