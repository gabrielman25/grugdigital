/* Three helpers and a queue. ask(message, { group, rank }) → a promise. drop(group): what is still waiting of that group is not made any more. rank: lower goes first */
export function pool(make, many = 3) {
  const all = Array.from({ length: many }, () => ({ w: make(), busy: null })), wait = [], open = new Map(); let n = 0;
  const next = () => { for (const h of all) { if (h.busy || !wait.length) continue; const i = h === all[0] && many > 1 ? wait.findIndex(q => q.rank < 5) : 0; if (i < 0) continue; const [q] = wait.splice(i, 1); h.busy = q; h.w.postMessage(q.m); } };
  for (const h of all) { h.w.onmessage = e => { const q = open.get(e.data.n); if (!q) return; open.delete(e.data.n); if (h.busy === q) h.busy = null; e.data.err ? q.no(new Error(e.data.err)) : q.yes(e.data); next(); }; h.w.onerror = e => { e.preventDefault?.(); const q = h.busy; h.busy = null; if (q) { open.delete(q.m.n); q.no(new Error('helper: ' + e.message)); } next(); }; }
  return { ask(m, { group = '', rank = 5 } = {}) { return new Promise((yes, no) => { const q = { m: { ...m, n: ++n }, yes, no, group, rank }; open.set(q.m.n, q); let i = wait.length; while (i && wait[i - 1].rank > rank) i--; wait.splice(i, 0, q); next(); }); },
    /* the same to every helper, ahead of everything */
    tell(m) { return Promise.all(all.map(h => new Promise((yes, no) => { const q = { m: { ...m, n: ++n }, yes, no }; open.set(q.m.n, q); h.w.postMessage(q.m); }))); },
    drop(group) { for (let i = wait.length - 1; i >= 0; i--) if (wait[i].group === group) { const [q] = wait.splice(i, 1); open.delete(q.m.n); q.no(Object.assign(new Error('not needed any more'), { gone: true })); } },
    get size() { return wait.length; } };
}
