import { fresh, dress } from './make.js';
onmessage = e => { const { id, seed, like, o, tone } = e.data, r = o ? dress(o, tone) : fresh(seed, like); postMessage({ id, r }, o ? r.map(x => x.px.buffer) : [r.px.buffer]); };
