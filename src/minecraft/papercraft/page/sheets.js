// From a skin to everything the page shows: the pieces, the sheets as pictures, and the file. No buttons and no 3D in here, so the converter can use it as it is.
import { plan, papercraft } from '../src/papercraft.js'; import { draw } from '../src/sheet.js'; import { Paint } from './paint.js';
export const model = input => plan(input);
export const file = input => papercraft(input).then(r => r.pdf);
// page n of the sheets on a canvas of w x h pixels
export function sheet(m, n, canvas, w, h) { canvas.width = w; canvas.height = h; const c = canvas.getContext('2d'); c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); const p = new Paint(c, w / m.size[0], h / m.size[1]); for (const i of m.pages[n].items) draw(p, i.piece, i.x, i.y); m.pages[n].notes(p); return canvas; }
export const sheets = (m, make, scale) => m.pages.map((_, n) => sheet(m, n, make(), Math.round(m.size[0] * scale), Math.round(m.size[1] * scale)));
