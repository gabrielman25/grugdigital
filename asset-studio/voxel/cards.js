import { compactBounds, compactRecipe, compactResult } from './compact.js';
import { stockModels } from './stock-model.js';
import { desktopGrant } from './desktop.js';
import { cardDrag } from './card-drag.js';
import { marketplace, discoverable } from './market.js';
import { convertedModels } from './converted-cache.js';
import { generatedModels } from './model-cache.js';
import { painted, sourceItem } from './paint.js';
import { worldSize, labelSize, decimal } from './world.js';
import { capture } from './capture.js';
import { blockViewer } from './viewer.js';

export const canConvert = (kind) => !!kind && (!kind.scene || kind.scene === 'people');
const stopped = () => new DOMException('Card left the viewport', 'AbortError');

const orient = (g) => ({ az: g.az ?? -32, el: g.el ?? 15 });

// Take a requested portrait from the Studio's own offscreen character pipeline.
// Only this call sees the observer. Never override the live item's renderer.
export async function portrait(app, it, task) {
  let result;
  const ctx = Object.create(app);
  const r = app.draw.r,
    draw = app.draw;
  const renderer = new Proxy(r, {
    get(o, k) {
      if (k === 'render')
        return function (scene, camera, ...other) {
          const value = o.render(scene, camera, ...other);
          if (!task.dead && !result && camera.fov === 38) {
            const meshes = [];
            scene.traverseVisible((m) => {
              if (m.isMesh && m.lit && m.material === m.lit && m.lit.uniforms?.tone) meshes.push(m);
            });
            if (meshes.length)
              result = capture(meshes, {
                kind: it.k,
                seed: it.seed,
                az: (Math.atan2(camera.position.x, camera.position.z) * 180) / Math.PI,
                el: 10,
                ps1: it.p.real === false,
              });
          }
          return value;
        };
      const v = o[k];
      return typeof v === 'function' ? v.bind(o) : v;
    },
  });
  ctx.draw = new Proxy(draw, {
    get(o, k) {
      return k === 'r' ? renderer : o[k];
    },
  });
  const copy = {
    ...it,
    uid: null,
    p: { ...it.p },
    pic: null,
    ready: null,
    kept: null,
    live: false,
  };
  await ctx.small(copy, { size: [96, 112] });
  if (!result) throw Error('No posed character frame');
  return result;
}

// A draft comes from the native generator's quick bake. It is never used
// by the full item worker for a count, license decision or download.
export function draft(g, it, data = {}) {
  const meshes = [];
  g.root.updateMatrixWorld(true);
  g.root.traverseVisible((m) => {
    if (m.isMesh) meshes.push(m);
  });
  return capture(meshes, {
    kind: it.k,
    seed: it.seed,
    toon: !!data.toon,
    smooth: !!data.petFinish && !data.petFinish.nearest,
    ...orient(g),
  });
}

async function make(app, it, task) {
  const kind = app.S.by[it.k];
  if (kind.scene === 'people') return portrait(app, it, task);
  // Use exactly the native item's full recipe and worker width. A ready
  // card can be reopened without a second texture bake. Downloads still
  // require the selected item, its actual pose and the native license check.
  const job = app.work(it, 'make', { prio: 0.15, wide: true, q: { quick: false, file: false } });
  task.job = job;
  const data = await job.done;
  task.job = null;
  if (task.dead || !app.draw) throw stopped();
  const g = app.draw.load(data);
  try {
    // draw.load applies the generator's starting pose and expression.
    return draft(g, it, data);
  } finally {
    app.draw.drop(g);
  }
}

// Only private copies created by capture() are transferred.
export function transfer(source) {
  const buffers = new Set();
  for (const p of source.parts) for (const v of [p.pos, p.nrm, p.uv, p.idx]) buffers.add(v.buffer);
  source.textures.forEach((t) => buffers.add(t.data.buffer));
  return Array.from(buffers);
}

function convert(slot, task, source, options, buffers) {
  return new Promise((resolve, reject) => {
    const worker = (slot.worker ||= new Worker(new URL('./worker.js', import.meta.url), {
      type: 'module',
    }));
    task.reject = reject;
    worker.onerror = () => {
      worker.terminate();
      slot.worker = null;
      reject(Error('Preview worker unavailable'));
    };
    worker.onmessage = ({ data }) => {
      if (data.result) resolve(data.result);
      if (data.error) reject(Error(data.error));
    };
    worker.postMessage({ action: 'build', source, ...options }, buffers);
  });
}

export function cards(app, getOptions, dialogs) {
  const rows = new Map(),
    waiting = new Map(),
    running = new Map(),
    sources = new Map(),
    cache = new Map();
  const mobile = app.phone || matchMedia('(pointer:coarse)').matches;
  // A full-width native task fans out across the generator pool. Keep one
  // active card at a time so separate families do not starve one another.
  const slots = Array.from({ length: 1 }, () => ({
    worker: null,
    task: null,
  }));
  // Retain the nearest previously seen canvases as the viewport moves.
  // This is a separate, bounded display buffer (at most 4.7 / 13.5 MiB).
  // No hidden cards run generators or keep drag permissions alive.
  const resting = new Set(), keep = mobile ? 12 : 24;
  function releaseCanvas(row) {
    resting.delete(row);
    row.canvas.width = row.canvas.height = 1;
    row.pic.dataset.mx = 'idle';
    row.badge.textContent = '';
    row.key = row.frame = null;
  }
  const budget = mobile ? 6 * 1024 * 1024 : 16 * 1024 * 1024;
  // A separate small RAM budget keeps the recent, generated card inputs
  // reusable across setting changes. Never write them to disk, never put
  // interim voxel data in the Studio's own mesh cache.
  const sourceBudget = (mobile ? 4 : 10) * 1024 * 1024;
  let sourceBytes = 0;
  let used = 0,
    scheduled = 0,
    closed = false,
    renderer,
    blocked = false;
  const original = {};
  // Keep the Studio's hover/hold loupe from fetching a second mesh preview
  // over the voxel cards. Click, native scrolling and cart actions stay live.
  app.unpeek?.(true);
  const stopPeek = (e) => e.stopPropagation();
  const peekEvents = ['pointerover', 'focusin', 'pointerdown'];
  function detachPeek(card) {
    for (const event of peekEvents) card.removeEventListener(event, stopPeek);
  }
  function hook(name, fn) {
    original[name] = app[name];
    app[name] = fn;
  }
  // Scope the catalog to single models while the native store builds its
  // results. Keep the original library, collections, seeds and cost() intact.
  const market = marketplace(app, dialogs);
  const browse = new Proxy(app, {
    get(target, prop) {
      if (prop === 'S') return market.index();
      if (prop === 'feed') return market.feed;
      if (prop === 'sets') return undefined;
      if (prop === 'kits') return [];
      if (prop === 'library') return market.library;
      return target[prop];
    },
  });
  // Roblox finishes travel with the cart recipe, never through the geometry generator.
  const memo = generatedModels(app, stockModels(app, app.work), mobile);
  const voxels = convertedModels(mobile);
  const grant = desktopGrant(app);
  const handoff = cardDrag(app, grant, getOptions, (card) =>
    cache.get(cacheKey(card.item)), (card) => {
      const row = rows.get(card);
      if (!row || !row.visible) return;
      const task = row.task;
      if (task && waiting.get(task.key) === task) {
        waiting.delete(task.key);
        const others = [...waiting];
        waiting.clear();
        waiting.set(task.key, task);
        for (const [key, pending] of others) waiting.set(key,pending);
      }
      schedule();
    });
  hook('work', function (it, op, options) {
    // Native direct opens normally bake twice. Only the full bake can
    // support export. Use an existing orbitable voxel card when available
    // and let the native loop advance straight to the full-quality job.
    if (
      op === 'make' &&
      options?.wide &&
      options.prio === 10 &&
      options.q?.quick &&
      !options.q.file &&
      app.cur?.it === it &&
      !app.o?.onPick &&
      !app.S.by[it.k]?.scene && !app.o?.files && !options.step
    )
      return { done: Promise.resolve(null), stop() {} };
    return memo.work.call(this, op === 'make' ? sourceItem(it) : it, op, options);
  });
  hook('prepare', () => {});
  // The native cart also asks for a mesh thumbnail when a saved recipe has
  // no stored picture. The visible-card queue already handles that work.
  hook('small', function (it, cfg) {
    if (app.page === 'cart' && it.uid && it.p && !cfg && canConvert(app.S.by[it.k]))
      return Promise.resolve(it);
    return original.small.call(this, it, cfg);
  });
  for (const name of ['front', 'results'])
    hook(name, function (...args) {
      if (name === 'results' && market.vehicles()) return;
      const result = original[name].apply(browse, args);
      market.enhance();
      market.sync();
      return result;
    });
  // Direct old links still open the requested model. Never expand an
  // excluded model into twelve expensive "More like this" jobs.
  const heldRows=new WeakMap();
  function hold(section) {
    if (!heldRows.has(section)) heldRows.set(section,{hidden:section.hidden});
    section.hidden=true;
    return heldRows.get(section);
  }
  hook('feed', function (grid, stream, tint, ...args) {
    const near=grid.closest('.near');
    if (near && app.cur?.it && !market.visible(app.cur.it)) {
      hold(near).feed=[grid,stream,tint,...args];
      return () => {};
    }
    if (near) {
      const source=stream;
      stream=(async function*(){
        for await (const it of source) if (market.visible(it)) yield it;
      })();
    }
    return original.feed.call(app,grid,stream,tint,...args);
  });
  hook('near', function (card, x, y) {
    if (x == null) return original.near.call(app, card, x, y);
  });
  hook('paint', function (canvas, it) {
    const card = canvas.closest('.card');
    if (card && canConvert(app.S.by[it.k])) {
      watch(card);
      return Promise.resolve();
    }
    if (canvas.closest('.view') && canConvert(app.S.by[it.k])) return Promise.resolve();
    return original.paint.call(app, canvas, it);
  });
  hook('build', function (card, tint, options = {}) {
    if (!card.classList.contains('card') || !canConvert(app.S.by[card.item?.k]) || options.show)
      return original.build.call(app, card, tint, options);
    const state = watch(card);
    if (state) state.tint = tint;
    card.named = card.seen = card.over = Promise.resolve();
    return Promise.resolve(card.item);
  });

  function watch(card) {
    if (closed || !canConvert(app.S.by[card.item?.k])) return;
    if (rows.has(card)) {
      handoff.watch(card);
      return rows.get(card);
    }
    const pic = card.querySelector('.pic');
    if (!pic?.querySelector('canvas')) return;
    // Never share a drawing surface with late Standard artwork, animated
    // thumbnails, or the native transition. Keep that canvas first in DOM.
    const canvas = document.createElement('canvas');
    canvas.setAttribute('aria-hidden', 'true');
    canvas.dataset.voxel = '';
    canvas.width = canvas.height = 1;
    pic.append(canvas);
    if (card.turn) original.near.call(app, card, null);
    const badge = document.createElement('span');
    badge.className = 'mx-tag';
    const state = { card, canvas, pic, badge, visible: false, key: null, task: null };
    rows.set(card, state);
    for (const event of peekEvents) card.addEventListener(event, stopPeek);
    (card.querySelector('.gm-meta') || pic).append(badge);
    pic.dataset.mx = 'idle';
    handoff.watch(card);
    observer.observe(pic);
    return state;
  }
  function scan() {
    if (closed) return;
    for (const [card, s] of rows)
      if (!app.main.contains(card)) {
        unqueue(s);
        observer.unobserve(s.pic);
        resting.delete(s);
        rows.delete(card);
        detachPeek(card);
        s.badge.remove();
        delete s.pic.dataset.mx;
        handoff.clear(card);
        s.canvas.remove();
      }
    if (app.cur?.it && !market.visible(app.cur.it))
      for (const section of app.main.querySelectorAll('.near')) hold(section);
    for (const card of app.main.querySelectorAll('.card'))
      if (!heldRows.has(card.closest('.near'))) watch(card);
    market.sync();
  }
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const row = rows.get(entry.target.closest('.card'));
        if (!row) continue;
        const visible =
          entry.isIntersecting &&
          entry.intersectionRect.width > 6 &&
          entry.intersectionRect.height > 6;
        if (visible === row.visible) continue;
        row.visible = visible;
        if (visible) {
          const warm = resting.delete(row);
          queue(row);
          if (warm) reframe();
        } else {
          unqueue(row);
          handoff.clear(row.card);
          if (row.pic.dataset.mx === 'ready') {
            resting.add(row);
            if (resting.size > keep) releaseCanvas(resting.values().next().value);
          } else releaseCanvas(row);
          reframe();
        }
      }
    },
    { root: app.root, threshold: [0, 0.02, 0.04, 0.1] }
  );
  function destroy(entry) {
    used -= entry.bytes;
    entry.image.width = entry.image.height = 1;
  }
  function remember(key, entry) {
    if (cache.has(key)) destroy(cache.get(key));
    cache.set(key, entry);
    used += entry.bytes;
    while (used > budget) {
      const oldest = cache.keys().next().value;
      destroy(cache.get(oldest));
      cache.delete(oldest);
    }
  }
  // Fitted orthographic snapshots stay in the bounded bitmap cache.
  // Apply the same displayed pixels/meter across visible catalog cards when
  // comparing. Neither option creates a new model or changes its voxel data.
  let layout = 0;
  function reframe() {
    if (layout || closed) return;
    layout = requestAnimationFrame(() => {
      layout = 0;
      const { compare, scale } = getOptions();
      const active = [];
      let least = Infinity;
      for (const row of rows.values()) {
        if (!row.visible || !row.frame || row.pic.dataset.mx !== 'ready') continue;
        const { canvas, frame } = row;
        // CSS card widths can be fractional. A transformed DOMRect includes
        // the previous zoom, so compare against the unscaled CSS dimensions.
        const box = getComputedStyle(canvas);
        const ppm =
          frame.pixelsPerMeter *
          Math.min(parseFloat(box.width) / canvas.width, parseFloat(box.height) / canvas.height);
        if (!(ppm > 0)) continue;
        if (compare && !row.pic.closest('.strip')) least = Math.min(least, ppm);
        active.push({ row, ppm });
      }
      for (const { row, ppm } of active) {
        const { canvas, frame, badge, pic } = row;
        const zoom = compare && !pic.closest('.strip') ? Math.min(1, least / ppm) : 1;
        canvas.style.setProperty('--mx-zoom', String(zoom));
        const { size } = worldSize(frame, scale);
        const longest = Math.max(...size);
        const axis = ['wide', 'tall', 'deep'][size.indexOf(longest)];
        badge.textContent =
          decimal(longest) + ' studs' + (frame.limited ? ' · ' + frame.density + '/m' : '');
        badge.title =
          labelSize(size) +
          ' · ' +
          decimal(longest) +
          ' studs ' +
          axis +
          ' · ' +
          frame.resolution +
          ' cells across the longest edge' +
          (frame.limited ? ' · coarser preview at ' + frame.density + ' cells/m' : '');
        badge.setAttribute('aria-label', badge.title);
        badge.classList.toggle('mx-limited', frame.limited);
      }
    });
  }
  const resize = new ResizeObserver(reframe);
  resize.observe(app.root);
  function show(row, key, entry) {
    if (!row.visible || closed || !app.main.contains(row.card) || row.key !== key) return;
    const { canvas, pic } = row;
    canvas.width = entry.image.width;
    canvas.height = entry.image.height;
    canvas.getContext('2d').drawImage(entry.image, 0, 0);
    pic.dataset.mx = 'ready';
    row.frame = entry.frame;
    handoff.shown(row.card);
    reframe();
  }
  const sourceKey = (it) => JSON.stringify([app.same(it), it.q || '', it.locks]);
  function cacheKey(it) {
    const opts = getOptions();
    // Physical scale and collision leave every voxel and projected pixel unchanged.
    return [sourceKey(it), opts.density, opts.limit, opts.solid].join('|');
  }
  async function input(it, task) {
    const key = sourceKey(it);
    const hit = sources.get(key);
    if (hit) {
      sources.delete(key);
      sources.set(key, hit);
      return { source: hit.source, buffers: [] };
    }
    const source = await make(app, it, task);
    if (task.dead || closed) throw stopped();
    const buffers = transfer(source);
    const bytes = buffers.reduce((total, b) => total + b.byteLength, 0);
    if (bytes > sourceBudget / 2 || sources.has(key)) return { source, buffers };
    while (sourceBytes + bytes > sourceBudget || sources.size >= 24) {
      const first = sources.keys().next().value;
      sourceBytes -= sources.get(first).bytes;
      sources.delete(first);
    }
    sourceBytes += bytes;
    sources.set(key, { source, bytes });
    return { source, buffers: [] };
  }
  function queue(s) {
    if (!s.visible || closed || !app.main.contains(s.card)) return;
    const it=s.card.item;
    if (!market.visible(it)) {
      if (s.card.closest('.gm-browse,.near')) market.omit(s.card);
      else {
        // A saved cart or collection can still open the original recipe.
        // No unbounded preview is created just by visiting the saved list.
        s.pic.dataset.mx='saved';
        s.badge.textContent='Open to preview';
      }
      return;
    }
    const key = cacheKey(s.card.item);
    if (key === s.key && (s.task || s.pic.dataset.mx === 'ready')) return;
    unqueue(s);
    s.key = key;
    const hit = cache.get(key);
    if (hit) {
      cache.delete(key);
      cache.set(key, hit);
      show(s, key, hit);
      return;
    }
    handoff.clear(s.card);
    s.pic.dataset.mx = 'wait';
    s.badge.textContent = '';
    s.frame = null;
    const task = running.get(key) ||
      waiting.get(key) || { key, rows: new Set(), dead: false, opts: getOptions() };
    task.rows.add(s);
    s.task = task;
    if (!running.has(key)) waiting.set(key, task);
    schedule();
  }
  function unqueue(row) {
    const task = row.task;
    row.task = null;
    if (!task) return;
    task.rows.delete(row);
    if (task.rows.size) return;
    cancel(task);
  }
  function cancel(task) {
    task.dead = true;
    task.job?.stop();
    task.reject?.(stopped());
    if (task.slot?.worker && task.reject) {
      task.slot.worker.terminate();
      task.slot.worker = null;
    }
    if (waiting.get(task.key) === task) waiting.delete(task.key);
    if (running.get(task.key) === task) running.delete(task.key);
  }
  // Share one offscreen viewer. Item handoff art is drawn from the full
  // approved block result, never the live camera, R6 rig or a quick bake.
  function snapshot(result, source) {
    if (!renderer) {
      const canvas = document.createElement('canvas');
      canvas.width = canvas.height = mobile ? 320 : 384;
      renderer = blockViewer(
        canvas,
        () => {
          renderer = null;
        },
        true
      );
    }
    return renderer.thumbnail(result, source);
  }
  async function run(slot, task) {
    try {
      const sample = task.rows.values().next().value,
        it = sample.card.item;
      if (!app.draw) throw Error('This preview needs WebGL 2.');
      if (!it.p) {
        await app.small(it, { roll: true, prio: 0.2, job: (j) => (task.job = j) });
        task.job = null;
        if (task.dead || closed) throw stopped();
        for (const row of task.rows) {
          row.card.item.p = it.p;
          app.fill(row.card, row.tint || ((x) => app.warm(x)));
        }
      }
      const browsing=()=>[...task.rows].every((row)=>row.card.closest('.gm-browse,.near'));
      const omit=()=>{for(const row of task.rows)market.omit(row.card);};
      if (!compactRecipe(app.S.by[it.k],it) && browsing()) return omit();
      const name = cacheKey(it);
      const { source, buffers } = await input(it, task);
      if (task.dead || closed) throw stopped();
      if (browsing() && !compactBounds(app.S.by[it.k],source)) return omit();
      const proof =
        discoverable(app.S.by[it.k]) && voxels.probe(app.same(sourceItem(it)), source, task.opts);
      const result = proof?.result
        ? { ...proof.result }
        : await convert(slot, task, source, task.opts, proof ? [] : buffers);
      task.reject = null;
      if (task.dead || closed) throw stopped();
      if (browsing() && !compactResult(result,task.opts)) return omit();
      proof?.save?.(result);
      result.styles = painted(result.styles, it.p.robloxPaint);
      const { canvas: snap, pixelsPerMeter } = snapshot(result, source);
      const image = document.createElement('canvas');
      image.width = snap.width;
      image.height = snap.height;
      image.getContext('2d').drawImage(snap, 0, 0);
      const { density, limited, bounds, pitch, resolution, adaptive } = result;
      const bitmapBytes = image.width * image.height * 4;
      const meshBytes =
        result.parts.byteLength +
        result.grid.byteLength +
        (result.indices?.byteLength || 0) +
        result.styles.length * 80 +
        1024;
      // Never substitute a card for the selected model's authority to save.
      const preview =
        meshBytes + bitmapBytes <= budget / 2
          ? { result, orientation: { az: source.az, el: source.el } }
          : null;
      const entry = {
        image,
        preview,
        bytes: bitmapBytes + (preview ? meshBytes : 0),
        frame: { pixelsPerMeter, density, limited, bounds, pitch, resolution, adaptive },
      };
      remember(name, entry);
      for (const row of task.rows) show(row, task.key, entry);
    } catch (err) {
      if (task.dead || closed) return;
      for (const row of task.rows) {
        row.pic.dataset.mx = 'unavailable';
        row.badge.textContent = 'Open for preview';
        row.badge.title = String(err.message || 'Preview unavailable');
      }
    } finally {
      if (slot.worker) {
        slot.worker.onmessage = slot.worker.onerror = null;
      }
      for (const s of task.rows) if (s.task === task) s.task = null;
      if (running.get(task.key) === task) running.delete(task.key);
      slot.task = null;
      schedule();
    }
  }
  function schedule() {
    if (closed || blocked || scheduled || !waiting.size || document.hidden) return;
    scheduled = requestAnimationFrame(() => {
      scheduled = 0;
      if (closed || blocked) return;
      for (const slot of slots) {
        if (slot.task) continue;
        const task = waiting.values().next().value;
        if (!task) return;
        waiting.delete(task.key);
        if (task.dead || !task.rows.size) continue;
        running.set(task.key, task);
        slot.task = task;
        task.slot = slot;
        run(slot, task);
      }
    });
  }
  let resumeTimer;
  function pause(paused) {
    clearTimeout(resumeTimer);
    blocked = true;
    if (!paused) {
      // Give the selected preview a chance to paint and stage its drag
      // payload before scheduling unrelated cards in More like this.
      resumeTimer = setTimeout(
        () => {
          blocked = false;
          schedule();
        },
        app.page.startsWith('item-') ? 380 : 0
      );
      return;
    }
    for (const task of [...running.values()]) {
      const refs = [...task.rows];
      for (const row of refs) unqueue(row);
      for (const row of refs) queue(row);
    }
  }
  function visibility() {
    if (!document.hidden) schedule();
  }
  document.addEventListener('visibilitychange', visibility);
  return {
    scan,
    pause,
    snapshot,
    grant,
    voxels,
    placeholder(it) {
      return cache.get(cacheKey(it))?.image;
    },
    previewData(it) {
      return cache.get(cacheKey(it))?.preview;
    },
    refresh(rebuild = true) {
      handoff.update();
      if (rebuild) {
        for (const row of resting) if (row.key !== cacheKey(row.card.item)) releaseCanvas(row);
        for (const row of rows.values()) if (row.visible) queue(row);
      }
      reframe();
    },
    dispose() {
      closed = true;
      document.removeEventListener('visibilitychange', visibility);
      observer.disconnect();
      clearTimeout(resumeTimer);
      resize.disconnect();
      cancelAnimationFrame(layout);
      cancelAnimationFrame(scheduled);
      for (const task of [...waiting.values(), ...running.values()]) cancel(task);
      for (const slot of slots) slot.worker?.terminate();
      renderer?.dispose();
      for (const e of cache.values()) destroy(e);
      cache.clear();
      sources.clear();
      handoff.dispose();
      grant.dispose();
      memo.dispose();
      voxels.dispose();
      market.dispose();
      Object.assign(app, original);
      for (const row of rows.values()) {
        const { card, canvas, badge, pic } = row;
        detachPeek(card);
        delete pic.dataset.mx;
        canvas.remove();
        const native = pic.querySelector('canvas');
        badge.remove();
        if (!app.main.contains(card) || app.page === 'store' || app.page?.startsWith('search-'))
          continue;
        if (!native) continue;
        native.width = native.height = 1;
        const it = card.item;
        const p =
          it.pic || it.kept || it.ready != null
            ? app.paint(native, it)
            : app.build(card, row.tint || ((x) => app.warm(x)));
        p.catch(() => {});
      }
      resting.clear();
      rows.clear();
      // Restore the normal native stream if the user switched modes
      // without leaving a large item's page. Detached pages stay idle.
      for (const section of app.main.querySelectorAll('.near')) {
        const saved=heldRows.get(section);
        if (!saved) continue;
        section.hidden=saved.hidden;
        if (saved.feed) app.feed(...saved.feed);
      }
    },
  };
}
