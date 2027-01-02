/* Today's skin: make(seed, like) → { x8, x16 }, two PNG files as data addresses, with how the head is set written in them, as the converter's panel
   does it (skins/ext/index.html, writeHow): so it opens there, and in the catalog on /skins/, with the same head and can be changed further.
   The generator is the one behind /skins/ (skins/feed/, heads in skins/experimental/heads/): new clothes and hair there turn up here by themselves. */
const FEED = '../../skins/feed/', HEADS = '../../skins/experimental/heads/heads.js';
let helper = null, here = null, n = 0;
function far(m) {
  return new Promise((ok, no) => {
    helper = helper || new Worker(new URL(FEED + 'worker.js', import.meta.url), { type: 'module' }); const id = ++n, t = setTimeout(() => end(no, new Error('worker')), 20000);
    const got = e => { if (e.data.id === id) end(ok, e.data.r); }, bad = e => { e.preventDefault(); end(no, new Error('worker')); }, end = (f, v) => { clearTimeout(t); helper.removeEventListener('message', got); helper.removeEventListener('error', bad); f(v); };
    helper.addEventListener('message', got); helper.addEventListener('error', bad); helper.postMessage({ id, ...m });
  });
}
async function ask(m) {
  if (!here) try { return await far(m); } catch (e) { here = import(FEED + 'make.js'); }   // a browser with no module workers
  const k = await here; return m.o ? k.dress(m.o) : k.fresh(m.seed, m.like);
}
const CRC = b => { let c = -1; for (const v of b) { c ^= v; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ c >>> 1 : c >>> 1; } return (c ^ -1) >>> 0; };
function note(head) {
  const t = 'tEXtgrug-skin\0' + JSON.stringify({ v: 1, head, bare: [head.skin] }).replace(/[^\x20-\x7e]/g, ''), b = new Uint8Array(t.length + 8), v = new DataView(b.buffer);
  v.setUint32(0, t.length - 4); for (let i = 0; i < t.length; i++) b[4 + i] = t.charCodeAt(i); v.setUint32(4 + t.length, CRC(b.subarray(4, 4 + t.length))); return b;
}
const address = blob => new Promise((ok, no) => { const f = new FileReader(); f.onload = () => ok('data:image/png;base64,' + String(f.result).split(',')[1]); f.onerror = no; f.readAsDataURL(blob); });
export async function make(seed, like) {
  const [{ o }, KIT] = await Promise.all([ask({ seed, like }), import(HEADS)]), head = { ...o.head, ...o.neck, flow: 1 }, out = {};
  for (const x of await ask({ o })) {
    if (x.slim) continue;
    const c = document.createElement('canvas'); c.width = c.height = x.size; c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(x.px), x.size, x.size), 0, 0);
    const b = await (await KIT.png(KIT.put(c, false, head))).arrayBuffer();
    out[x.size === 64 ? 'x8' : 'x16'] = await address(new Blob([b.slice(0, 33), note(head), b.slice(33)], { type: 'image/png' }));   // 33: after the file's first chunk
  }
  return out;
}
