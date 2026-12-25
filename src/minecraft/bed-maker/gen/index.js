// The door to the bed generator. No page code, no DOM: it runs in a browser worker and in Node alike.
export { make, part, pack, COLORS, FORMAT, DISPLAY } from './pack.js';
export { build } from './build.js'; export { flat, shape } from './flat.js'; export { SPEC, THEMES, clean, random } from './spec.js'; export { GROUPS, STYLES } from './designs.js';

export { frameSwatch, trimSwatch, clothSwatch, pillowSwatch, iconMask, tint } from './swatch.js';
export { useful, colorsOf } from './useful.js';
