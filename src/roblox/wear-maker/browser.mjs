// A headless Chrome with software 3D, and the site on this computer. MODULES=/folder says where playwright-core and @sparticuz/chromium are, when not in src/phone.
import path from 'path'; import { createRequire } from 'module'; import { fileURLToPath, pathToFileURL } from 'url'; import { serve } from '../../phone/serve.mjs';
export const HERE = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.resolve(HERE, '../../..');
export async function open() {
  const need = createRequire((process.env.MODULES || ROOT + '/src/phone') + '/x.js'), load = async n => { const m = await import(pathToFileURL(need.resolve(n))); return m.default || m; };
  const { chromium } = await load('playwright-core'), Chromium = await load('@sparticuz/chromium');
  const b = await chromium.launch({ executablePath: process.env.CHROME || await Chromium.executablePath(), args: [...Chromium.args.filter(a => a !== '--single-process'), '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'], headless: true });
  return { b, HOME: 'http://localhost:' + (await serve(0)).address().port };
}
