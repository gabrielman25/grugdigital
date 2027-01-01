// Drag is a commercial feature even when the stock item has a free download.
// Validate with the Studio's own license adapter. Do not persist a second
// grant, key or item list. A dragstart cannot wait for asynchronous work.
export function desktopGrant(app) {
  let until = 0, epoch = 0, timer, closed = false, checking;
  const listeners = new Set();
  const current = () => !closed && until > Date.now() && !app.o.onPick;
  function set(value) {
    const changed = !!until !== !!value;
    until = value;
    clearTimeout(timer);
    if (until) timer = setTimeout(invalidate, Math.min(2147483000, Math.max(0, until - Date.now())));
    app.root.classList.toggle('mx-desktop', current());
    if (changed) for (const listener of listeners) listener();
  }
  async function verify() {
    if (closed || app.o.onPick) return false;
    if (checking) return checking;
    const token = epoch;
    checking = Promise.resolve().then(() => app.license.open()).catch(() => null).then((license) => {
      if (closed || token !== epoch) return false;
      // Same validity boundary as Grug Studio's license.open(). Recheck on
      // every staging, focus, storage change and pointer press as well.
      const expires = Number.isInteger(license?.hour) ? globalThis.PackCodes?.until?.(license) ?? (license.hour + 720) * 3600000 : 0;
      set(expires > Date.now() ? expires : 0);
      return current();
    }).finally(() => { if (token === epoch) checking = null; });
    return checking;
  }
  function invalidate() {
    if (closed) return;
    epoch++;
    checking = null;
    set(0);
    verify();
  }
  const rescan = () => { if (!document.hidden) verify(); };
  window.addEventListener('storage', invalidate);
  window.addEventListener('focus', rescan);
  window.addEventListener('pageshow', rescan);
  window.addEventListener('hashchange', rescan);
  document.addEventListener('visibilitychange', rescan);
  verify();
  return {
    current, verify,
    listen(fn) { listeners.add(fn); return () => listeners.delete(fn); },
    dispose() {
      closed = true;
      listeners.clear();
      clearTimeout(timer);
      app.root.classList.remove('mx-desktop');
      window.removeEventListener('storage', invalidate);
      window.removeEventListener('focus', rescan);
      window.removeEventListener('pageshow', rescan);
      window.removeEventListener('hashchange', rescan);
      document.removeEventListener('visibilitychange', rescan);
    },
  };
}

const safe = /^[-A-Za-z0-9]{1,128}\.rbxmx$/;
export function dragFile(event, bundle) {
  event.stopPropagation();
  if (!bundle || !event.isTrusted || !event.dataTransfer || !safe.test(bundle.name) ||
      !(bundle.file instanceof Blob) || !bundle.file.size) {
    event.preventDefault();
    return;
  }
  const url = URL.createObjectURL(bundle.file);
  try {
    event.dataTransfer.clearData();
    event.dataTransfer.effectAllowed = 'copy';
    event.dataTransfer.setData('DownloadURL','application/octet-stream:' + bundle.name + ':' + url);
  } catch {
    URL.revokeObjectURL(url);
    event.preventDefault();
    return;
  }
  // The OS can finish its copy after the drag ends. Keep the URL alive
  // even if the user changes pages or the thumbnail is recycled.
  let timeout = setTimeout(cleanup, 10 * 60 * 1000);
  const el = event.currentTarget;
  function cleanup() {
    el.removeEventListener('dragend', release);
    URL.revokeObjectURL(url);
  }
  function release() {
    clearTimeout(timeout);
    timeout = setTimeout(cleanup, 120000);
  }
  el.addEventListener('dragend', release, { once: true });
}
