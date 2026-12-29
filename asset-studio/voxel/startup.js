import { expanded } from './search-index.js';
import { sameRuntime, sha } from './stock-model.js';

// The native search builder repeatedly checks every noun against all
// wildcards. These are its own exact matches, expanded to ordinary explicit
// tags in RAM for this pair of catalog and Studio checksums. The generated
// bundle, catalog file, standard app and actual search engine are unchanged.
async function indexed(response, runtime) {
  const buffer=await response.arrayBuffer();
  const data=JSON.parse(new TextDecoder().decode(buffer));
  try {
    if (!globalThis.crypto?.subtle || await sha(buffer)!==expanded.catalog || !await runtime) return data;
    const themes=structuredClone(data.themes);
    let first=true;
    for (const group of ['genres','places','items']) {
      for (const [key,row] of Object.entries(themes[group])) {
        const direct=row.kinds.split(/\s+/).filter(tag=>!tag.startsWith('~')).join(' ');
        // Mark previously implicit kinds with a zero weight. Their positive
        // matches are now explicit, avoiding a second full word scan.
        row.kinds=[first ? expanded.none : '', direct, expanded.add[key] || ''].join(' ');
        first=false;
      }
    }
    return {...data, themes};
  } catch { return data; }
}

export function mountRoblox(root, options) {
  if (options.files || options.onPick || !options.hash || !globalThis.crypto?.subtle)
    return GrugStudio.mount(root,options);
  const runtime=sameRuntime(new URL('studio.js',options.base).href);
  const initial={...options,async files(path,type) {
    const url=new URL(path,options.base);
    if (type==='url') return url.href;
    const response=await fetch(url);
    if (!response.ok) throw Error(path+' '+response.status);
    return path==='catalog.json' && type==='json' ? indexed(response,runtime) : response[type]();
  }};
  try {
    // mount starts its own font and catalog requests synchronously. The
    // adapter is never present for model generation, downloads or licensing.
    return GrugStudio.mount(root, initial);
  } finally { delete initial.files; }
}
