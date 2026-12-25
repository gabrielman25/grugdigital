// Links to one exact totem: #idol-1-totem (a finished one), #globe-3k-c120-hcradle.ash-totem (any code: every setting, the pose, the hold, and the sample it is made of). The endless part of the catalog links here too.
import { code, decode, ready } from './items.js';
/* what a link says, or null when it isn't one. who: the visitor's own character, if there is one: a totem is always made of them */
export function read(hash, who) { let h; try { h = decodeURIComponent(hash); } catch { return null; } const m = h.match(/^(.+)-totem$/); if (!m) return null; const d = ready(m[1]); return d ? { ...d, who: who || d.who } : decode(m[1], who); }
export const link = s => `#${code(s)}-totem`;
