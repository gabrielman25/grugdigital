// Links to one exact horse: #nebula-horse (a finished one), #<code>-horse (any). -x8 before the last part: at x8. The endless part of the catalog links here too.
import { finished, read as code, ready } from './items.js';
const ID = new Map(finished.map(x => [x.code, x.id]));
/* what a link says: { code, size }, or null when it isn't one */
export function read(hash) { let h; try { h = decodeURIComponent(hash); } catch { return null; } const m = h.match(/^(.+?)(-x8)?-horse$/), c = m && (ready(m[1]) || code(m[1])); return c ? { code: c, size: m[2] ? 8 : 16 } : null; }
export const link = (c, size) => `#${ID.get(c) || c}${size === 8 ? '-x8' : ''}-horse`;
