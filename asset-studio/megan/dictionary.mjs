// A local dictionary for both of Megan's chat surfaces. No user-provided URL,
// query string, analytics or outbound dictionary requests. The two indexes
// are partitioned differently so large families do not require large reads.
import registry from './registry.mjs';

const cache = new Map();
export const licenseURL = '/asset-studio/megan/WordNet-LICENSE.txt';
const raw = word => String(word).toLowerCase().replace(/[_\s]+/g, ' ').trim();
export const normalize = text => raw(text).normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
  .replace(/[’']/g, '').replace(/[^a-z0-9]+/g, ' ').trim();

function bucket(word) {
  let n = 0;
  for (const c of word) n = (Math.imul(n, 31) + c.charCodeAt(0)) >>> 0;
  return n % registry.buckets;
}

async function unpack(key, version) {
  const url = new URL('./data/' + key + '.bin', import.meta.url);
  url.searchParams.set('v', version);
  const abort = new AbortController();
  const timer = setTimeout(() => abort.abort(), 4500);
  try {
    const res = await fetch(url, {mode:'same-origin', credentials:'omit', referrerPolicy:'no-referrer', signal:abort.signal});
    if (!res.ok || !res.body) throw Error('Missing dictionary part');
    const blob = await res.blob();
    if (blob.size > 180000) throw Error('Unexpected dictionary part');
    if (globalThis.crypto?.subtle) {
      const bytes = new Uint8Array(await crypto.subtle.digest('SHA-256', await blob.arrayBuffer()));
      const stamp = Array.from(bytes.subarray(0,6), n => n.toString(16).padStart(2,'0')).join('');
      if (stamp !== version) throw Error('Dictionary changed');
    }
    const body = blob.stream().pipeThrough(new DecompressionStream('gzip'));
    const packet = await new Response(body).json();
    if (packet.schema !== (key[0] === 'g' ? registry.schema : registry.searchSchema) || packet.license !== registry.license)
      throw Error('Mismatched dictionary release');
    return packet.data;
  } finally { clearTimeout(timer); }
}

function block(type, i) {
  const key = type + String(i).padStart(2, '0'), version = registry.versions[key];
  if (!version || typeof DecompressionStream === 'undefined') throw Error('Local dictionary unavailable');
  const job = cache.get(key) || unpack(key, version);
  if (!cache.has(key)) job.catch(() => { if (cache.get(key) === job) cache.delete(key); });
  cache.delete(key); cache.set(key, job);
  if (cache.size > 6) cache.delete(cache.keys().next().value);
  return job;
}

// Keep the uninflected spelling first. Only work on the last token of a phrase.
export function forms(input) {
  const key = raw(input);
  const out = [key];
  const space = key.lastIndexOf(' ')+1, first = key.slice(0,space), last = key.slice(space);
  if (Object.hasOwn(registry.exceptions, key)) out.push(...registry.exceptions[key]);
  if (space && Object.hasOwn(registry.exceptions, last))
    out.push(...registry.exceptions[last].map(s => first+s));
  if (last.length > 3) {
    if (/ies$/.test(last)) out.push(key.slice(0,-3)+'y');
    if (/(ches|shes|xes|zes|sses|oes)$/.test(last)) out.push(key.slice(0,-2));
    if (/s$/.test(last) && !/(ss|us|is)$/.test(last)) out.push(key.slice(0,-1));
  }
  return [...new Set(out)];
}

export async function lookup(input) {
  if (!input || input.length > 120) return null;
  const search = raw(input);
  for (const word of forms(search).slice(0, 3)) {
    if (!word || /[^\x20-\x7e]/.test(word)) continue;
    const index = await block('n', bucket(word));
    if (!Object.hasOwn(index, word)) continue;
    const items = index[word];
    const groups = Array.isArray(items) ? {n:items} : items;
    const parts = Object.entries(groups).map(([pos,refs]) => ({
      pos, senses:refs.map(value => Array.isArray(value)
        ? {id:value[0], category:registry.categoryKeys[value[1]], nodes:[].concat(value[2]), depth:value[3], domain:value[4]}
        : {id:value})
    }));
    return {word, parts};
  }
  return null;
}

export async function definition(id) {
  if (!Number.isInteger(id) || id < 0 || id >= registry.span * registry.buckets) return null;
  const table = await block('g', Math.floor(id/registry.span));
  return table[id % registry.span] || null;
}

// Same hashed, size-limited and license-checked transport as the dictionary.
export const inventory = () => block('m',0);
