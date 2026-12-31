// Presses Download in every tool that is an app (static/grug/store/apps.mjs), on a phone and on a computer, and says what isn't right:
// in the browser nothing may leave and the dialog must show; with Grug Store or the tool installed the file must come.
//   cd src/phone && node demo.mjs            all of them        node demo.mjs cars papercraft
// The demo only holds where installing is on offer: 'demo' gives the page Chrome's offer (a made-up event), 'no offer' doesn't, and there the file must come too.
import { chromium } from 'playwright-core'; import Chromium from '@sparticuz/chromium'; import { serve } from './serve.mjs'; import APPS from '../../static/grug/store/apps.mjs';
const server = await serve(0), HOME = 'http://localhost:' + server.address().port, want = process.argv.slice(2);
const b = await chromium.launch({ executablePath: process.env.CHROME || await Chromium.executablePath(), args: [...Chromium.args, '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--window-size=1500,1100'], headless: true });
// what to press until a file comes, when the round Download button alone isn't enough
const PRESS = { 'shirts-3d': ['#export', '#get-zip'], 'pants-3d': ['#export', '#get-zip'], chains: ['#export', '.mk-btn:has-text("Save GLB")'], lanyards: ['#export', '.mk-btn:has-text("Save GLB")'], cursors: ['.mk-act[aria-label*=Download i]', 'button:has-text("Save for Studio")'], skyboxes: ['#go', 'button:has-text("Save all six")'], papercraft: ['button:has-text("Get my PDF")'] };
let wrong = 0;
async function run(t, phone, state) {
  const x = await b.newContext(phone ? { viewport: { width: 390, height: 844 }, screen: { width: 390, height: 844 }, hasTouch: true, isMobile: true } : { viewport: { width: 1440, height: 810 } }), g = await x.newPage(), files = [], errors = [];
  g.on('download', d => files.push(d.suggestedFilename())); g.on('pageerror', e => errors.push(e.message.slice(0, 100)));
  const free = state === 'no offer';
  if (state && !free) await g.addInitScript(s => localStorage.setItem('grug.apps.v1', JSON.stringify({ [s]: 1 })), state);
  await g.goto(HOME + t.path + (t.id === 'skyboxes' ? '#sky-2' : ''), { waitUntil: 'domcontentloaded' }); await g.waitForTimeout(7000);
  if (!state) await g.evaluate(() => { const e = new Event('beforeinstallprompt', { cancelable: true }); e.prompt = () => {}; dispatchEvent(e); }); if (phone) { await g.tap('#pa-install .fs'); await g.waitForTimeout(800); }
  const steps = PRESS[t.id] || ['.mk-act[aria-label*=Download i], .mk-act:has(.g-icon[data-g-icon*=download])'];
  for (const s of steps) { const l = g.locator(s).locator('visible=true').first(); try { phone ? await l.tap({ timeout: 90000 }) : await l.click({ timeout: 90000 }); } catch (e) { errors.push('could not press ' + s); break; } await g.waitForTimeout(3000); }
  await g.waitForTimeout(9000);
  const asked = await g.evaluate(() => [...document.querySelectorAll('*')].some(n => n.shadowRoot?.querySelector('dialog[open] .go')));
  const ok = !errors.length && (state ? files.length > 0 && !asked : !files.length && asked); if (!ok) wrong++;
  console.log(ok ? 'ok   ' : 'WRONG', t.id.padEnd(11), phone ? 'phone   ' : 'computer', (free ? state : state ? state + ' installed' : 'demo').padEnd(18), '|', files.join(', ') || 'no file', asked ? '| asks to install' : '', errors.join(' ; '));
  if (!state && process.env.SHOT) await g.screenshot({ path: `${process.env.SHOT}/${t.id}-${phone ? 'phone' : 'computer'}.png` });
  await x.close();
}
const jobs = APPS.filter(t => !want.length || want.includes(t.id)).flatMap(t => [[t, true, ''], [t, false, ''], [t, true, 'store'], [t, false, t.id], [t, true, 'no offer'], [t, false, 'no offer']]);
await Promise.all([...Array(+process.env.AT_ONCE || 3)].map(async () => { for (let j; (j = jobs.shift());) await run(...j); }));
await b.close(); server.close(); console.log(wrong ? `\n${wrong} wrong` : '\nAll as meant.'); process.exit(wrong ? 1 : 0);
