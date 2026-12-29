import { canConvert, draft, portrait, transfer } from './cards.js';
import { fileActions } from './entry.js';
import { MAX_MODELS } from './plate.js';
import { MAX_PARTS } from './blocks.js';
import { collisionLabel } from './collision.js';
import { densityLabel } from './world.js';

// Inspect the native checkout decision in an isolated, detached cost widget.
// A saved recipe is data only. No grant, price or payment state is persisted.
export function kindOf(app, it) {
  return it && Object.hasOwn(app.S.by, it.k) ? app.S.by[it.k] : null;
}
export function nameOf(app, it) {
  const k = kindOf(app, it);
  if (!k) return String(it?.k || 'Unknown asset').slice(0, 90);
  try {
    return app.S.title(k, it.p) || k.name;
  } catch {
    return k.name || it.k;
  }
}
const blocked = (app, it) => {
  const k = kindOf(app, it);
  if (!k) return 'Unavailable';
  if (!canConvert(k) || it.set || it.room) return 'Standard only';
  if (!it.p || typeof it.p !== 'object' || !it.seed) return 'Missing settings';
  return '';
};
export async function eligibility(app, items, current) {
  const status = items.map((it) => blocked(app, it));
  if (app.o.onPick || !current()) throw Error('Open the cart again.');
  const commercial = !!(await app.license.open().catch(() => null));
  if (!current()) throw Error('Cart changed.');
  const ctx = Object.create(app);
  ctx.main = document.createElement('div');
  ctx.main.innerHTML = '<p class="cost"></p><div class="get" hidden></div>';
  const cost = ctx.main.querySelector('.cost'),
    get = ctx.main.querySelector('.get');
  if (!commercial) {
    const keys = [...new Set(items.filter((_, i) => !status[i]).map((it) => it.k))];
    for (const k of keys) {
      if (!current()) throw Error('Cart changed.');
      if (!app.shelf.has(k)) await app.library(k);
    }
    items.forEach((it, i) => {
      if (status[i]) return;
      get.hidden = true;
      delete cost.dataset.free;
      ctx.cost({ it });
      if (get.hidden || cost.dataset.free !== 'true' || it.p.robloxPaint) status[i] = 'License needed';
    });
  }
  if (!current()) throw Error('Cart changed.');
  return { tier: commercial ? 'commercial' : 'free', status };
}
async function captureItem(app, it, ticket) {
  if (!app.draw) app.start3d();
  if (!app.draw) throw Error('Enable WebGL 2 to prepare these models.');
  if (kindOf(app, it).scene === 'people') return portrait(app, it, ticket);
  const work = (ticket.job = app.work(it, 'make', {
    wide: true,
    prio: 10,
    q: { quick: false, file: false },
  }));
  const data = await work.done;
  ticket.job = null;
  if (ticket.dead) throw Error('Cancelled.');
  const g = app.draw.load(data);
  try {
    if (data.toon || data.moves) {
      const ctx = Object.create(app);
      ctx.main = document.createElement('div');
      ctx.main.innerHTML = '<div class="view"></div>';
      const frame = { it, g, move: null };
      ctx.alive(frame, data);
      frame.motion.stand();
    }
    return draft(g, it, data);
  } finally {
    app.draw.drop(g);
  }
}

export function startCart(app, opts, trigger, plan) {
  const { items, settings, plate, separate, tier } = plan;
  const names = items.map((it) => nameOf(app, it));
  const d = opts.show(
    separate ? 'Separate models' : 'One baseplate',
    `<div class="mc-build" role="status" aria-live="polite">
   <h3>Checking your cart…</h3>
   <p></p>
   <progress aria-label="Models prepared" max="${items.length + 1}" value="0"></progress>
   <p class="mc-caption"></p>
  </div>
  <div class="mc-files"></div>
  <p class="mc-error" role="alert" hidden></p>
  <button type="button" class="btn go mx-full mc-reduce" hidden>Change resolution</button>
  <button type="button" class="btn mx-full mc-stop">Cancel</button>`,
    '.mc-stop',
    trigger
  );
  d.classList.add('mc-modal');
  const q = (s) => d.querySelector(s),
    heading = q('h3'),
    desc = q('.mc-build p'),
    caption = q('.mc-caption'),
    progress = q('progress'),
    stop = q('.mc-stop'),
    files = q('.mc-files'),
    warn = q('.mc-error'),
    adjust = q('.mc-reduce');
  const ticket = { dead: false, job: null };
  let worker,
    waiting,
    finished = false,
    queued = false,
    paused = false;
  const current = () => !ticket.dead && d.open && opts.current();
  const count = (n) => n.toLocaleString('en-US');
  const hint = densityLabel(settings.density) + ' · ' + settings.scale + '% world scale · ' + collisionLabel(settings.collision);
  caption.textContent = hint + ' · ' + count(MAX_PARTS) + ' Part limit';
  function requireCurrent() {
    if (!current())
      throw Error('Cart or settings changed. Download cancelled. Please review the new cart.');
  }
  function release() {
    ticket.job?.stop();
    ticket.job = null;
    worker?.terminate();
    worker = null;
    if (waiting) waiting.reject(Error('Download cancelled.'));
    waiting = null;
    if (paused) {
      paused = false;
      opts.prioritize(false);
    }
  }
  function cancel(reason) {
    if (ticket.dead) return;
    ticket.retry?.remove();
    ticket.dead = true;
    release();
    if (!d.open) return;
    heading.textContent = finished ? 'Review the cart' : 'Download cancelled';
    desc.textContent = reason || 'Nothing was downloaded.';
    progress.hidden = true;
    caption.textContent = '';
    files.replaceChildren();
    stop.textContent = 'Back to cart';
    stop.disabled = false;
  }
  function fail(e) {
    if (ticket.dead || !d.open) return;
    cancel(e.message || 'Try this cart again.');
    heading.textContent = 'Couldn’t prepare this cart';
    adjust.hidden = !e.limit;
  }
  stop.onclick = () => {
    if (!finished && !ticket.dead) cancel();
    d.close();
  };
  d.addEventListener('close', () => cancel(), { once: true });
  adjust.onclick = () => {
    d.close('settings');
    opts.settings(trigger);
  };
  function send(request, buffers = []) {
    requireCurrent();
    return new Promise((resolve, reject) => {
      waiting = { resolve, reject };
      worker.postMessage(request, buffers);
    });
  }
  async function check() {
    requireCurrent();
    const access = await eligibility(app, items, current);
    requireCurrent();
    if (access.tier !== tier || access.status.some(Boolean))
      throw Error('License or selection changed. Review the cart before downloading.');
  }
  async function download(file, button) {
    if (queued || !current()) return;
    queued = true;
    warn.hidden = true;
    const old = button?.textContent;
    if (button) button.disabled = true;
    try {
      await check();
      await fileActions(app, current, {}).save(file.blob, file.filename);
      requireCurrent();
      if (button) button.textContent = 'Download again';
      return true;
    } catch (e) {
      if (!current()) return;
      if (button) button.textContent = old;
      warn.hidden = false;
      warn.textContent = e.message || 'Could not save the file. Try again.';
      return false;
    } finally {
      queued = false;
      if (button) button.disabled = false;
    }
  }
  async function build() {
    try {
      if (!items.length || items.length > MAX_MODELS)
        throw Error('Choose 1 to ' + MAX_MODELS + ' models per batch.');
      opts.prioritize(true);
      paused = true;
      await check();
      worker = new Worker(new URL('./cart-worker.js', import.meta.url), { type: 'module' });
      worker.onerror = () =>
        fail(Error('The cart worker could not start. Please reload and try again.'));
      worker.onmessage = ({ data }) => {
        if (!current()) {
          cancel('Cart changed. Check the selection again.');
          return;
        }
        if (data.stage) {
          desc.textContent = data.stage + '…';
          return;
        }
        const w = waiting;
        waiting = null;
        if (data.error) w?.reject(Object.assign(Error(data.error), { limit: data.limit }));
        else w?.resolve(data);
      };
      worker.postMessage({ action: 'start', plan: { names, settings, plate, separate } });
      let total = 0;
      for (let index = 0; index < items.length; index++) {
        requireCurrent();
        const it = items[index];
        heading.textContent = index + 1 + ' of ' + items.length + ' · ' + names[index];
        desc.textContent = 'Generating the full model…';
        const source = await captureItem(app, it, ticket);
        requireCurrent();
        const buffers = transfer(source);
        if (buffers.reduce((n, b) => n + b.byteLength, 0) > 64 * 1024 * 1024)
          throw Error(names[index] + ' exceeds the 64 MB geometry limit. Choose a smaller model.');
        const r = await send({ action: 'build', index, source, finish: it.p.robloxPaint }, buffers);
        if (r.completed !== index + 1) throw Error('Unexpected cart order. Please try again.');
        progress.value = r.completed;
        total = r.total;
        caption.textContent = count(total) + ' Parts · ' + hint;
      }
      heading.textContent = 'Preparing your files…';
      desc.textContent = 'Checking permissions and usage notes.';
      const credits = items.map((it) => kindOf(app, it).credit || '');
      const combined = [...new Set(credits.filter(Boolean))].join('.\n- ');
      const notice = (credit) => fileActions(app, current, { credit }).readme(tier);
      const readme = await Promise.all((separate ? credits : [combined]).map(notice));
      await check();
      const pack = await send({ action: 'save', readme });
      requireCurrent();
      if (
        pack.files?.length !== (separate ? items.length : 1) ||
        pack.total !== total ||
        pack.meta?.length !== items.length ||
        pack.files.some((f) => !f.blob?.size) ||
        pack.files.reduce((n, f) => n + f.blob.size, 0) > 24 * 1024 * 1024
      )
        throw Error(
          'The batch could not be completed within the file limit. Split this cart into smaller collections.'
        );
      release();
      await check();
      const saved = !separate && (await download(pack.files[0]));
      requireCurrent();
      finished = true;
      heading.textContent = separate
        ? 'Choose a model'
        : saved
          ? 'Baseplate downloaded'
          : 'Baseplate ready';
      progress.hidden = true;
      desc.textContent = separate
        ? 'Save each editable .rbxmx directly to Downloads.'
        : pack.plate.width +
          ' × ' +
          pack.plate.depth +
          ' studs · ' +
          pack.meta.length +
          ' model' +
          (items.length === 1 ? '' : 's') +
          ' + baseplate';
      caption.textContent = count(total) + ' Parts · ' + hint;
      for (const [index, meta] of pack.meta.entries()) {
        const row = document.createElement('div'),
          label = document.createElement('span');
        row.className = 'mc-file';
        row.append(label);
        files.append(row);
        label.textContent = meta.name + ' · ' + count(meta.count) + (meta.count===1?' Part':' Parts') +
          (meta.boxes ? ' including ' + meta.boxes + (meta.boxes===1?' collision box':' collision boxes') : '') +
          (meta.thin ? ' · Physics uses at least 0.05 studs.' : '');
        if (separate) {
          const b = document.createElement('button');
          b.className = 'mx-link';
          b.type = 'button';
          b.textContent = 'Download';
          b.setAttribute('aria-label', 'Download ' + meta.name + ' .rbxmx');
          b.onclick = () => download(pack.files[index], b);
          row.append(b);
        }
      }
      if (!separate) {
        const b = document.createElement('button');
        b.className = 'btn go mx-full';
        b.type = 'button';
        b.textContent = saved ? 'Download again' : 'Download .rbxmx';
        b.onclick = () => download(pack.files[0], b);
        files.after(b);
        b.addEventListener('click', () => {
          if (!current()) b.remove();
        });
        ticket.retry = b;
      }
      const path = document.createElement('p');
      path.className = 'mc-path';
      const destination = document.createElement('b');
      destination.textContent = separate
        ? 'Check your Downloads folder.'
        : 'Downloads / ' + pack.files[0].filename;
      path.append(
        destination,
        'In Studio’s Explorer, right-click Workspace and choose Insert From File…'
      );
      files.append(path);
      stop.textContent = 'Done';
      (files.querySelector('button') || stop).focus({ preventScroll: true });
    } catch (e) {
      if (!ticket.dead) fail(e);
    }
  }
  build();
  return {
    d,
    cancel(reason) {
      ticket.retry?.remove();
      cancel(reason);
    },
  };
}
