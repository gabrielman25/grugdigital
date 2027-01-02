/* Update for the Grug Digital extension, on /skins/#update: the visitor picks the extension's folder once, and this puts the files of the newest version
   (static/roblox-ext/grug-skins-extension.zip) in it. No download, nothing to unzip, and the skins stay, because to Chrome it is still the same folder.
   Version 1.0 and later then start again by themselves. Older ones need the round arrow on chrome://extensions once. The folder is remembered in this
   browser, so the next time Chrome only asks for a yes. Only a folder with our manifest.json in it is ever written to. Chrome, Edge, Brave, Opera on a computer. */
const ZIP = '/static/roblox-ext/grug-skins-extension.zip';
export const can = 'showDirectoryPicker' in window && 'DecompressionStream' in window;

export async function unzip(buf) {   // → [{ name, data }]
  const v = new DataView(buf), b = new Uint8Array(buf), out = []; let e = b.length - 22;
  while (e >= 0 && v.getUint32(e, true) !== 0x06054b50) e--;
  if (e < 0) throw new Error('zip');
  for (let n = v.getUint16(e + 10, true), p = v.getUint32(e + 16, true); n--;) {
    const how = v.getUint16(p + 10, true), size = v.getUint32(p + 20, true), nl = v.getUint16(p + 28, true), at = v.getUint32(p + 42, true), name = new TextDecoder().decode(b.subarray(p + 46, p + 46 + nl));
    const s = at + 30 + v.getUint16(at + 26, true) + v.getUint16(at + 28, true), raw = b.slice(s, s + size);
    if (!name.endsWith('/')) out.push({ name, data: how ? new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer()) : raw });
    p += 46 + nl + v.getUint16(p + 30, true) + v.getUint16(p + 32, true);
  }
  return out;
}
async function manifest(dir) { try { return JSON.parse(await (await (await dir.getFileHandle('manifest.json')).getFile()).text()); } catch (e) { return null; } }
export async function find(dir, deep = 2) {   // the folder itself, or one in it: what Load unpacked wants and what people pick are not always the same
  const m = await manifest(dir); if (m && m.manifest_version === 3 && /^Grug (Skins|Digital)\b/.test(m.name || '') && m.action) return { dir, version: String(m.version) };
  if (deep) { let n = 0; for await (const h of dir.values()) if (h.kind === 'directory' && !h.name.startsWith('.') && n++ < 60) { const f = await find(h, deep - 1); if (f) return f; } }
  return null;
}
export async function write(dir, files) {   // the manifest last: if anything goes wrong before it, the old version is still the one Chrome reads
  for (const f of [...files].sort((a, b) => (a.name === 'manifest.json') - (b.name === 'manifest.json'))) {
    const parts = f.name.split('/'), last = parts.pop(); let d = dir; for (const p of parts) d = await d.getDirectoryHandle(p, { create: true });
    const w = await (await d.getFileHandle(last, { create: true })).createWritable(); await w.write(f.data); await w.close();
  }
}
const store = (mode, f) => new Promise(ok => { const r = indexedDB.open('grug-ext-folder', 1); r.onupgradeneeded = () => r.result.createObjectStore('dir'); r.onerror = () => ok(null); r.onsuccess = () => { const q = f(r.result.transaction('dir', mode).objectStore('dir')); q.onsuccess = () => ok(q.result || null); q.onerror = () => ok(null); }; });

/* press → { version, restarts } · throws 'AbortError' (closed the picker), 'notit' (another folder), 'no' (said no to Chrome), or something else */
export async function update() {
  let dir = await store('readonly', s => s.get('it'));
  if (dir && !await find(dir, 0).catch(() => null) && await dir.queryPermission({ mode: 'readwrite' }) === 'granted') dir = null;   // it was moved
  const picked = dir || await showDirectoryPicker({ id: 'grug-extension', mode: 'readwrite' });
  if (await picked.queryPermission({ mode: 'readwrite' }) !== 'granted' && await picked.requestPermission({ mode: 'readwrite' }) !== 'granted') { await store('readwrite', s => s.delete('it')); throw new Error('no'); }
  const it = await find(picked); if (!it) { await store('readwrite', s => s.delete('it')); throw new Error('notit'); }
  const r = await fetch(ZIP, { cache: 'no-cache' }); if (!r.ok) throw new Error('site');
  const files = await unzip(await r.arrayBuffer()), m = JSON.parse(new TextDecoder().decode(files.find(f => f.name === 'manifest.json').data));
  await write(it.dir, files); await store('readwrite', s => s.put(it.dir, 'it'));
  let restarts = false; if (parseInt(it.version) >= 1 && window.GrugExt && GrugExt.version) try { restarts = !!await GrugExt.reload(); } catch (e) {}
  return { version: m.version, restarts };
}
