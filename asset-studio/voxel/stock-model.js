// Versioned Grug generator responses, never rendered previews or export
// files. Only the first unmodified, free featured seeds are eligible. The
// browser still runs the ordinary pose, voxel, renderer and license paths.
import { nativeSHA, stock } from './stock-index.js';
const types = new Map([Uint8Array, Uint8ClampedArray, Uint16Array, Uint32Array,
  Int8Array, Int16Array, Int32Array, Float32Array, Float64Array].map(t => [t.name,t]));

export async function sha(bytes) {
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256',bytes));
  return Array.from(digest,b=>b.toString(16).padStart(2,'0')).join('');
}

let runtimeCheck;
export function sameRuntime(url) {
  return runtimeCheck ||= fetch(url,{cache:'force-cache',redirect:'error'})
    .then(r=>r.arrayBuffer()).then(sha).then(code=>code===nativeSHA).catch(()=>false);
}
function restore(nodes) {
  if (!Array.isArray(nodes) || nodes.length > 8000) throw Error('Invalid stock record.');
  const result = nodes.map(([type, raw]) => {
    if (type === 'object') return {};
    if (type === 'array') return [];
    const Typed = types.get(type);
    if (!Typed) throw Error('Unsupported buffer.');
    const text = atob(raw), data = new Uint8Array(text.length);
    for (let i=0;i<data.length;i++) data[i] = text.charCodeAt(i);
    return new Typed(data.buffer);
  });
  function ref(v) {
    if (!Array.isArray(v)) return v;
    if (v[0] === 'u') return undefined;
    if (v[0] === '-') return -0;
    if (!Number.isInteger(v[0]) || !result[v[0]]) throw Error('Invalid reference.');
    return result[v[0]];
  }
  for (const [i,[type,raw]] of nodes.entries()) {
    if (type === 'array') for (const value of raw) result[i].push(ref(value));
    if (type === 'object') for (const [key,value] of raw) {
      if (['constructor','__proto__','prototype'].includes(key)) throw Error('Invalid field.');
      result[i][key] = ref(value);
    }
  }
  if (!result[0]?.prims?.length || result[0].glb) throw Error('Invalid stock geometry.');
  return result[0];
}

async function read(entry,signal) {
  const url = new URL('./stock/'+entry.payload.slice(0,20)+'.bin',import.meta.url);
  if (url.origin !== location.origin) throw Error('Unknown stock location.');
  // A separate anonymous connection can outlast the stock timeout. Use
  // the same first-party connection as the native generator and catalog.
  const response = await fetch(url,{mode:'same-origin',redirect:'error',signal});
  if (!response.ok) throw Error('Missing stock geometry.');
  const bytes = await response.arrayBuffer();
  if (bytes.byteLength !== entry.bytes || bytes.byteLength > 220000 ||
      await sha(bytes) !== entry.payload) throw Error('Version changed.');
  // The digest is checked before decompressing anything. Bound the only
  // supported revision to small native responses from our build.
  const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
  const raw = await new Response(stream).arrayBuffer();
  if (raw.byteLength !== entry.unpacked || raw.byteLength > 2400000) throw Error('Unknown size.');
  return restore(JSON.parse(new TextDecoder().decode(raw)));
}

function free(app,it) {
  const ctx = Object.create(app);
  ctx.main = document.createElement('div');
  ctx.main.innerHTML = '<p class="cost"></p><div class="get" hidden></div>';
  ctx.cost({it});
  return !ctx.main.querySelector('.get').hidden && ctx.main.querySelector('.cost').dataset.free === 'true';
}

export function stockModels(app,previous) {
  const code = new Map();
  const available = typeof DecompressionStream !== 'undefined' && !!globalThis.crypto?.subtle;
  const lookup = (it,op,opts) => {
    if (!available || op!=='make' || !it?.p || it.edited || it.set || it.room ||
        it.p.robloxPaint || app.o.onPick || app.o.files || !opts.wide ||
        opts.q?.file || opts.q?.quick || opts.step ||
        Object.keys(opts.q || {}).some(k=>k!=='file' && k!=='quick')) return;
    const entry = stock[it.k+'-'+it.seed], kind=app.S.by[it.k];
    if (entry && entry.widths.includes(app.threads.n) && !kind.scene &&
        kind.pack===entry.pack && kind.prop===entry.prop) return entry;
  };
  async function fetchModel(entry,it,key,signal) {
    const original = (await app.library(it.k)).find(row=>row.seed===it.seed);
    if (signal.aborted || !original || app.same(original)!==key || !free(app,it) ||
        await sha(new TextEncoder().encode(key)) !== entry.recipe) return;
    const pack=entry.pack;
    // The exact active native generator is the app's blob. Hash its
    // source once per pack. Also pin the supporting Studio runtime.
    if (!code.has(pack)) code.set(pack,app.code(pack).then(url=>fetch(url))
      .then(r=>r.arrayBuffer()).then(sha));
    const page = sameRuntime(app.url('studio.js'));
    const [runtime,generator,data] = await Promise.all([page,code.get(pack),read(entry,signal)]);
    if (signal.aborted || !runtime || generator!==entry.generator ||
        key!==app.same(it) || !free(app,it)) return;
    return data;
  }
  return function(it,op,opts={}) {
    const entry = lookup(it,op,opts);
    if (!entry) return previous.call(this,it,op,opts);
    const key=app.same(it), abort=new AbortController();
    let stopped=false, job, timer;
    const limit = new Promise(resolve => {
      timer=setTimeout(()=>{abort.abort();resolve(null);},3600);
    });
    const value = fetchModel(entry,it,key,abort.signal).catch(()=>null);
    return {
      done:Promise.race([value,limit]).then(data=>{
        clearTimeout(timer);
        if (stopped) throw Error('stopped');
        if (data && entry===lookup(it,op,opts) && key===app.same(it)) {
          opts.progress?.(1);
          return data;
        }
        job=previous.call(this,it,op,opts);
        return job.done;
      }),
      stop(){ stopped=true;abort.abort();job?.stop(); }
    };
  };
}
