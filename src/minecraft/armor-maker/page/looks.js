// The small pictures beside the choices in a menu, for the armor, headpiece and flint and steel makers: each shows what is on right now with that one thing changed. After the armor chat's own.
// The generator draws them in a worker of their own, so the big view never waits for them, and only those that can be seen. The picture that stood there stays until the new one is ready, so nothing blinks.
/* still(place, m, one): a canvas for the job m (worker.js). one: takes the picture out of an answer that holds several. place: what it is a picture of, whatever is on: the last one from there shows until the new one is done
   room: how many answers are kept */
export function looks(el, paint, url, room = 260) {
  const kept = new Map(), last = new Map(), waits = new Map(), asks = new WeakMap(), queue = [], crew = [], most = Math.max(1, Math.min(2, (navigator.hardwareConcurrency || 2) - 1)); let n = 0;
  const store = (M, k, v, max) => { M.delete(k); M.set(k, v); if (M.size > max) M.delete(M.keys().next().value); }, put = (c, p) => { paint(c, p); c.classList.add('is-in'); };
  function hire() { const w = new Worker(url); w.onmessage = ({ data }) => { if (w.job && data.n === w.job.n) done(w, data.err ? null : data); }; w.onerror = e => { e.preventDefault?.(); done(w, null); }; crew.push(w); return w; }
  function done(w, d) { const j = w.job; w.job = null; if (j) { waits.delete(j.key); if (d) { store(kept, j.key, d, room); for (const c of j.who) asks.get(c)?.show(d); } } pump(); }
  function pump() { while (queue.length) { const j = queue[0]; if (!j.who.some(c => c.isConnected)) { waits.delete(j.key); queue.shift(); continue; } const w = crew.find(w => !w.job) || (crew.length < most ? hire() : null); if (!w) return; queue.shift(); j.n = ++n; w.job = j; w.postMessage({ n, ...j.m }); } }
  const eye = new IntersectionObserver(L => { for (const { target: c, isIntersecting } of L) { const a = asks.get(c); if (!a || !isIntersecting) continue; const d = kept.get(a.key); if (d) { a.show(d); continue; } let j = waits.get(a.key); if (!j) { waits.set(a.key, j = { key: a.key, m: a.m, who: [] }); queue.push(j); } if (!j.who.includes(c)) j.who.push(c); } pump(); });
  function still(place, m, one = d => d) {
    const c = el('canvas', { width: 1, height: 1, class: 'am-look' + (m.flat ? ' is-flat' : ''), 'aria-hidden': 'true' }), key = JSON.stringify(m), d = kept.get(key), show = d => { eye.unobserve(c); asks.delete(c); const p = one(d); if (p) { store(last, place, p, 600); put(c, p); } };
    if (d) { show(d); return c; } if (last.has(place)) put(c, last.get(place)); asks.set(c, { key, m, show }); eye.observe(c); return c;
  }
  return { still, get idle() { return !queue.length && crew.every(w => !w.job); } };
}
/* how many side by side, so that all of them are on the screen at once */
export const across = n => { const low = innerHeight <= 700 || innerWidth <= 860; return Math.max(1, Math.min(Math.floor((innerWidth - 24) / 132), Math.max(n > 6 ? 2 : 1, Math.ceil(n * (low ? 41 : 57) / (innerHeight - 40))))); };
