import { SPEC, STYLES, defaults } from '../gen/index.js';
// whole designs, and the one setting that tells them apart
export const designs = type => STYLES[type] || {}, designKey = type => { const L = Object.values(designs(type)), D = defaults(type); return L.length ? SPEC[type].find(c => c.kind === 'pick' && new Set(L.map(s => s.params[c.id] ?? D[c.id])).size === L.length)?.id : null; };
export const full = (type, name) => ({ ...defaults(type), ...designs(type)[name].params });
export const designOf = (type, t) => { const k = designKey(type), D = designs(type), all = Object.keys(D); return (k && all.find(n => full(type, n)[k] === t.params[k])) || (D[t.style] ? t.style : undefined); };
