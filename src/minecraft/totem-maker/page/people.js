// The made-up characters that a totem is made of while the visitor has none: our own, drawn for this site. ash to ida came with the fire wand maker, outfit-0 to 7 out of the skin converter's own wardrobe.
import ash from '../people/ash.png'; import bea from '../people/bea.png'; import cy from '../people/cy.png'; import dee from '../people/dee.png'; import eli from '../people/eli.png'; import fay from '../people/fay.png'; import gus from '../people/gus.png'; import ida from '../people/ida.png';
import o0 from '../people/outfit-0.png'; import o1 from '../people/outfit-1.png'; import o2 from '../people/outfit-2.png'; import o3 from '../people/outfit-3.png'; import o4 from '../people/outfit-4.png'; import o5 from '../people/outfit-5.png'; import o6 from '../people/outfit-6.png'; import o7 from '../people/outfit-7.png';
import { readPng } from '../gen/readpng.js';
const FILES = { ash, bea, cy, dee, eli, fay, gus, ida, 'outfit-0': o0, 'outfit-1': o1, 'outfit-2': o2, 'outfit-3': o3, 'outfit-4': o4, 'outfit-5': o5, 'outfit-6': o6, 'outfit-7': o7 }, made = {};
export const sample = k => made[k] ||= (p => ({ S: p.S, px: new Uint8Array(p.px), slim: false }))(readPng(FILES[k]));
