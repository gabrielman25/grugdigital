// Builds recipes away from the page, so scrolling stays smooth. If a page may not start workers, the same runs in the page.
'use strict';
const { make, plan } = require('./gen.js');
const run = o => { const rec = make(o); return { rec, plan: plan(rec) }; };
if (typeof document === 'undefined' && typeof importScripts === 'function') self.onmessage = e => { let d; try { d = run(e.data.o); } catch (x) { d = { err: String(x) }; } self.postMessage({ n: e.data.n, d }); };

function crew(source) {
  const all = [], queue = []; let broken = false, n = 0;
  const most = Math.max(1, Math.min(3, (navigator.hardwareConcurrency || 2) - 1));
  const hire = () => { const w = new Worker(source()), h = { w, job: null }; w.onmessage = e => { const j = h.job; h.job = null; if (j) e.data.d.err ? j.no(new Error(e.data.d.err)) : j.ok(e.data.d); pump(); }; w.onerror = e => { if (e.preventDefault) e.preventDefault(); broken = true; const j = h.job; h.job = null; if (j) queue.unshift(j); pump(); }; all.push(h); return h; };
  function pump() {
    while (queue.length) {
      if (broken) { const j = queue.shift(); setTimeout(() => { try { j.ok(run(j.o)); } catch (e) { j.no(e); } }); continue; }
      let h = all.find(x => !x.job); if (!h) { if (all.length >= most) return; try { h = hire(); } catch (e) { broken = true; continue; } }
      h.job = queue.shift(); h.w.postMessage({ n: ++n, o: h.job.o });
    }
  }
  return {
    ask(o, first) { return new Promise((ok, no) => { queue[first ? 'unshift' : 'push']({ o, ok, no }); pump(); }); },
    drop(o) { const i = queue.findIndex(j => j.o === o); if (i >= 0) queue.splice(i, 1)[0].no(new Error('gone')); },
    get idle() { return !queue.length && all.every(h => !h.job); }, get broken() { return broken; },
  };
}
module.exports = { crew, run };
