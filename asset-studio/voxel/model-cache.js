// Reuse exact native generator output within a Roblox Mode session.
// Every cached byte came from the original generator and exact recipe;
// no thumbnail or texture substitution, no resampling, no license logic.
const ACCEPT = new Set(['quick', 'file']);

function bytes(value, seen = new Set()) {
  if (value == null) return 0;
  if (typeof value === 'string') return value.length * 2;
  if (typeof value !== 'object') return 8;
  if (seen.has(value)) return 0;
  seen.add(value);
  if (ArrayBuffer.isView(value)) return bytes(value.buffer, seen);
  if (value instanceof ArrayBuffer) return value.byteLength;
  if (Array.isArray(value)) return value.reduce((n, v) => n + bytes(v, seen), 16);
  return Object.entries(value).reduce((n, [k, v]) => n + k.length * 2 + bytes(v, seen), 32);
}

export function generatedModels(app, previous, mobile = false) {
  // The native Studio also keeps its own small ready-model cache. Bound
  // this separate Roblox cache so it cannot grow with infinite scrolling.
  const capacity = (mobile ? 12 : 40) * 1024 * 1024,
    entries = new Map();
  let used = 0,
    closed = false;
  const remove = (key) => {
    const item = entries.get(key);
    if (item) used -= item.size;
    entries.delete(key);
  };
  const put = (key, value) => {
    if (closed || !value?.prims?.length) return;
    const size = bytes(value);
    if (size > capacity / 2) return;
    // The generator's typed buffers are read-only from our perspective.
    // Copy before the native renderer can alter any data or transfer buffers.
    let copy;
    try {
      copy = structuredClone(value);
    } catch {
      return;
    }
    remove(key);
    while (used + size > capacity || entries.size >= 40) remove(entries.keys().next().value);
    entries.set(key, { value: copy, size });
    used += size;
  };
  return {
    hasFull(it) {
      return !closed && entries.has(JSON.stringify([app.same(it), false, true]));
    },
    work(it, op, opts = {}) {
      if (
        closed ||
        op !== 'make' ||
        !it?.p ||
        opts.q?.file ||
        app.S?.by[it.k]?.scene ||
        Object.keys(opts.q || {}).some((k) => !ACCEPT.has(k))
      )
        return previous.call(this, it, op, opts);
      // Keep native worker widths separate until texture parity is proven.
      // Quick and full bakes remain separate; false/absent file are equivalent.
      const key = JSON.stringify([app.same(it), !!opts.q?.quick, !!opts.wide]);
      const entry = entries.get(key);
      if (entry) {
        entries.delete(key);
        entries.set(key, entry);
        try {
          const result = structuredClone(entry.value);
          opts.progress?.(1);
          return { done: Promise.resolve(result), stop() {} };
        } catch {
          remove(key);
        }
      }
      const job = previous.call(this, it, op, opts);
      // Register before exposing the promise to the caller, which loads or
      // drops the generator's buffers on completion.
      job.done
        .then(
          (value) => put(key, value),
          () => {}
        )
        .catch(() => {});
      return job;
    },
    dispose() {
      closed = true;
      used = 0;
      entries.clear();
    },
  };
}
