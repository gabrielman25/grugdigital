import { dragFile } from './desktop.js';
import { fileActions } from './entry.js';
import { filename } from './roblox.js';
import { exportInfo } from './collision.js';
import { MAX_PARTS } from './blocks.js';

// One intent and at most one XML Blob per grid. Never serialize while
// scrolling, on a touch tap, or from the native seed artwork. This path
// only accepts a fully rendered, exact voxel result from the card LRU.
export function cardDrag(app, grant, getOptions, entryFor, prioritize) {
  let target, prepared, ticket = 0, worker, timer;
  const root = app.main;
  const rowOf = (e) => e.target.closest('.gm-browse .grid .card[data-market]');
  const picOf = (c) => c?.querySelector('.pic');
  const identify = (c) => {
    if (!c?.item?.p || !root.contains(c) || picOf(c)?.dataset.mx !== 'ready') return '';
    const {scale, collision, solid, limit, density} = getOptions();
    return JSON.stringify([app.same(c.item),scale,collision,solid,limit,density]);
  };
  function show(card, state, text) {
    const pic = picOf(card);
    if (!pic) return;
    const label = pic.querySelector('.gm-drop');
    pic.draggable = state === 'ready';
    pic.dataset.drag = state;
    pic.title = text;
    if (label) label.textContent = text;
    const a = pic.closest('a');
    if (!a) return;
    if (state === 'ready') {
      a.setAttribute('aria-keyshortcuts','Shift+Enter');
      a.setAttribute('aria-description','Drag to desktop or press Shift and Enter to download. Enter opens this model.');
    } else {
      a.removeAttribute('aria-keyshortcuts');
      if(state==='locked') a.setAttribute('aria-description','Desktop drag requires a commercial license. Open the model to see download options.');
      else a.removeAttribute('aria-description');
    }
  }
  const idle = (c) => show(c, grant.current() ? 'idle' : 'locked',
    grant.current() ? 'Hover to prepare file' : 'Desktop drag requires a license');
  function leave() {
    clearTimeout(timer);
    ticket++;
    worker?.terminate();
    worker = null;
    prepared = null;
    if (target) idle(target);
    target = null;
  }
  const valid = (c,key,id) => id === ticket && !!key && target === c && grant.current() && key === identify(c);
  async function stage(c,id) {
    if (target !== c || ticket !== id) return;
    try {
      if (!(await grant.verify()) || ticket !== id || target !== c) return;
      const key = identify(c);
      if (!key) {
        show(c,'busy','Loading model…');
        prioritize(c);
        return;
      }
      const it = c.item, kind = app.S.by[it.k];
      const result = entryFor(c)?.preview?.result;
      if (!result || it.set || it.room || kind.scene || result.limited) {
        show(c,'open','Open for options');
        return;
      }
      const cfg = getOptions();
      const info = exportInfo(result,cfg);
      if (info.total > MAX_PARTS || info.invalid) {
        show(c,'open','Change resolution');
        return;
      }
      show(c,'busy','Preparing file…');
      const name = app.S.title(kind,it.p) || kind.name;
      const readme = await fileActions(app, () => valid(c,key,id), kind).readme('commercial');
      if (!valid(c,key,id)) return;
      const job = worker = new Worker(new URL('./worker.js?view=card-file',import.meta.url), {type:'module'});
      job.onerror = () => {
        if (ticket !== id) return;
        job.terminate();
        worker = null;
        show(c,'open','Open to download');
      };
      job.onmessage = async ({data}) => {
        job.terminate();
        if (ticket !== id) return;
        worker = null;
        if (!data.file?.size) { show(c,'open','Open to download'); return; }
        if (!(await grant.verify()) || !valid(c,key,id)) return;
        prepared = { key, id, file:data.file, name:filename(name,result.resolution,info.total) };
        show(c,'ready','Drag to desktop');
      };
      // A structured copy keeps the preview buffers alive in the renderer.
      const { parts,styles,bounds,density,pitch,partCount,resolution } = result;
      job.postMessage({action:'cardFile',result:{parts,styles,bounds,density,pitch,partCount,resolution},
        settings:{name,scale:cfg.scale,collision:cfg.collision,readme}});
    } catch {
      if (id === ticket) show(c,'open','Open to download');
    }
  }
  function begin(c,delay=140) {
    if (!c || c === target) return;
    leave();
    target = c;
    const id = ticket;
    timer = setTimeout(() => stage(c,id),delay);
  }
  function enter(e) {
    if (e.pointerType === 'touch') return;
    const c = rowOf(e);
    if (!c || !e.target.closest('.pic') || picOf(c)?.contains(e.relatedTarget)) return;
    begin(c);
  }
  function focus(e) {
    const c = rowOf(e);
    if (c && e.target.matches('a')) begin(c,0);
  }
  function out(e) {
    if (!target || target.contains(e.relatedTarget) || !target.contains(e.target)) return;
    leave();
  }
  function press(e) {
    if (rowOf(e) === target && e.pointerType !== 'touch') grant.verify();
  }
  function start(e) {
    const c = rowOf(e);
    if (!c) return;
    const b = prepared;
    dragFile(e,b && e.target.closest('.pic') && valid(c,b.key,b.id) ? b : null);
  }
  async function keydown(e) {
    if (e.key !== 'Enter' || !e.shiftKey || !e.target.matches('a')) return;
    const c = rowOf(e);
    if (!c) return;
    e.preventDefault();
    e.stopPropagation();
    const b = prepared;
    if (!b || !valid(c,b.key,b.id)) {
      app.tell(grant.current() ? 'Wait for Drag to desktop, or open the model.' : 'Desktop drag requires a commercial license.');
      return;
    }
    if (!(await grant.verify()) || !valid(c,b.key,b.id)) return;
    try { await fileActions(app, () => valid(c,b.key,b.id), {}).save(b.file,b.name); }
    catch { app.tell('Open the model to download.'); }
  }
  const listeners = {pointerover:enter, pointerout:out, pointerdown:press, focusin:focus, focusout:out, dragstart:start, keydown};
  for (const [name,fn] of Object.entries(listeners)) root.addEventListener(name,fn,true);
  const update = () => {
    const current = target;
    leave();
    for (const c of root.querySelectorAll('.gm-browse .card[data-market]')) idle(c);
    if (current && grant.current() && root.contains(current)) begin(current,0);
  };
  const stop = grant.listen(update);
  return {
    watch(card) {
      const pic = picOf(card);
      if (!pic || !card.closest('.gm-browse .grid') || pic.querySelector('.gm-drop')) return;
      pic.closest('a').draggable = false;
      const text = document.createElement('span');
      text.className = 'gm-drop';
      text.setAttribute('aria-hidden','true');
      pic.append(text);
      idle(card);
    },
    shown(card) {
      if (card !== target) return;
      const id = ++ticket;
      clearTimeout(timer);
      worker?.terminate();
      prepared = null;
      timer = setTimeout(() => stage(card,id),60);
    },
    clear(card) {
      if (target === card) leave();
    },
    update,
    dispose() {
      leave(); stop();
      for (const [name,fn] of Object.entries(listeners)) root.removeEventListener(name,fn,true);
      for (const label of root.querySelectorAll('.gm-drop')) {
        const pic = label.parentElement;
        pic.closest('a')?.removeAttribute('draggable');
        pic.removeAttribute('draggable');
        pic.removeAttribute('title');
        delete pic.dataset.drag;
        label.remove();
      }
    },
  };
}
