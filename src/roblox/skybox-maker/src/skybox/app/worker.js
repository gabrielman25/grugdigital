// Works out a land away from the page, so nothing stutters
import { layout, buffers } from '../land.js';
onmessage = e => { const { id, S, dims, q } = e.data; try { const D = layout(S, dims, q); postMessage({ id, D }, buffers(D)); } catch (x) { postMessage({ id, error: String(x) }); } };
