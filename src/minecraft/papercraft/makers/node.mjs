// For Node only: lets the makers run without the zip package. Import this before index.js.
import { registerHooks } from 'node:module'; const url = new URL('./no-zip.js', import.meta.url).href;
registerHooks({ resolve: (s, c, next) => s === 'fflate' ? { url, shortCircuit: true, format: 'module' } : next(s, c) });
