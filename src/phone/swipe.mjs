// Moves from tab to tab with a finger, opens Megan's chat, leaves full screen with Exit and walks the store and Back, and says what isn't right.
//   cd src/phone && node swipe.mjs
import { chromium } from 'playwright-core'; import Chromium from '@sparticuz/chromium'; import { serve } from './serve.mjs';
const server = await serve(0), HOME = 'http://localhost:' + server.address().port;
const b = await chromium.launch({ executablePath: process.env.CHROME || await Chromium.executablePath(), args: [...Chromium.args, '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--window-size=600,1100'], headless: true });
const x = await b.newContext({ viewport: { width: 390, height: 844 }, screen: { width: 390, height: 844 }, hasTouch: true, isMobile: true }), g = await x.newPage(), cdp = await x.newCDPSession(g);
let wrong = 0; g.on('pageerror', e => { wrong++; console.log('WRONG script error:', e.message.slice(0, 160)); });
const finger = async (x0, y0, x1, y1) => { const send = (type, p) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: p }); await send('touchStart', [{ x: x0, y: y0 }]); for (let i = 1; i <= 12; i++) { await send('touchMove', [{ x: x0 + (x1 - x0) * i / 12, y: y0 + (y1 - y0) * i / 12 }]); await g.waitForTimeout(16); } await send('touchEnd', []); await g.waitForTimeout(2600); };
const page = () => g.frames().find(f => f.parentFrame() === g.mainFrame() && /^http/.test(f.url())) || g.mainFrame();
const now = async (what, want) => {
  await g.locator('#pa-old').waitFor({ state: 'detached' }); // Old and new frames briefly coexist during a slide.
  const top = await g.evaluate(() => ({ at: location.pathname + location.hash, ask: !!document.querySelector('#pa-ask:not([hidden])'), views: document.querySelectorAll('.pa-view').length, dock: !!document.querySelector('#pa-dock:not([hidden])'), fs: !!document.fullscreenElement}));
  const menu = await page().evaluate(() => !!document.querySelector('.gm:not([hidden])')), got = (top.ask ? 'finder' : menu ? 'menu' : top.at) + (top.fs ? '' : ' browser');
  const ok = got === want && top.views < 2 && top.dock === top.ask; if (!ok) wrong++; console.log(ok ? 'ok   ' : 'WRONG', what, '|', got, ok ? '' : `(should be ${want}; ${top.views} pages, tabs ${top.dock ? 'still' : 'gone'})`);
};
const LEFT = y => finger(300, y, 60, y), RIGHT = y => finger(60, y, 300, y), CLOTHES = '/roblox-classic-clothing/', ASK = '/asset-studio/#ask'; // now() compares pathname + hash
await g.goto(HOME + '/'); await g.waitForTimeout(1500); await now('the first look', '/ browser'); await g.tap('#pa-install .fs'); await g.waitForTimeout(900); await now('tapped Full screen', '/');
await finger(300, 600, 270, 602); await now('a small pull goes back', '/'); await finger(330, 250, 90, 250); await now('the slideshow on Home keeps its own swipe', '/');
await finger(10, 560, 260, 560); await now('the edge belongs to the phone', '/'); await finger(200, 600, 230, 300); await now('scrolling only scrolls', '/');
await g.evaluate(() => scrollTo(0, 0)); await g.waitForTimeout(400); await LEFT(500); await now('left', CLOTHES); await finger(200, 450, 60, 450); await now('the deck keeps its cards', CLOTHES);
await LEFT(30); await now('left', ASK); await LEFT(130); await now('left', '/packs/'); await LEFT(640); await now('left', 'menu'); await RIGHT(500); await now('right', '/packs/'); await RIGHT(640); await now('right', ASK); await RIGHT(130); await now('right', CLOTHES); await RIGHT(30); await now('right', '/');
await g.goBack(); await g.waitForTimeout(1800); await now('Back', CLOTHES);
await g.locator('#pa-install .fs').tap(); await g.waitForTimeout(1800); await now('Exit', CLOTHES + ' browser');
const beforeChat = g.url(); // The swipe deck keeps its filters and seed in the query.
await page().locator('#pa-tabs [data-t=ask]').tap();
const draft = g.frameLocator('#pa-frame').locator('#studio .chat textarea');
await draft.waitFor(); await now('the tab opens Studio chat', ASK + ' browser');
await draft.fill('a treasure chest'); await page().locator('#pa-tabs [data-t=ask]').tap(); await g.waitForTimeout(700);
await now('pressed again, still in Studio', ASK + ' browser');
if (await draft.inputValue() !== 'a treasure chest') { wrong++; console.log('WRONG lost the draft'); }
await g.locator('#pa-install .prev').tap(); await g.waitForURL(beforeChat, { waitUntil: 'commit' }); await now('Back from chat', CLOTHES + ' browser');
await g.locator('#pa-install .fs').tap(); await g.waitForTimeout(1200); await now('Full screen', CLOTHES);
await g.evaluate(() => GrugPhone.go('/store/')); await g.waitForTimeout(2500); await page().locator('.st-chips [data-g=experimental]').tap(); await g.waitForTimeout(700); await now('a group in the store', '/store/#all=experimental');
await page().locator('.st-hits a[href="/store/cars/"]').first().tap(); await g.waitForTimeout(3000); await now('a tool in the store', '/store/cars/'); await finger(300, 640, 60, 640); await now('its pictures keep their own swipe', '/store/cars/');
const step = async (k, want, prev, next) => { await g.locator('#pa-install .' + k).tap(); await g.waitForTimeout(2600); await now(k === 'prev' ? 'the previous page button' : 'the next page button', want); const on = await g.evaluate(() => ['prev', 'next'].map(n => !document.querySelector('#pa-install').shadowRoot.querySelector('.' + n).disabled).join()); if (on !== [prev, next].join()) { wrong++; console.log('WRONG the two buttons:', on); } };
await step('prev', '/store/#all=experimental', true, true); await step('prev', '/store/', true, true); await step('next', '/store/#all=experimental', true, true); await step('next', '/store/cars/', true, false);
await page().locator('#pa-tabs [data-t=menu]').tap(); await page().locator('.gm .pa-find').tap(); await g.waitForTimeout(900); await now('Quick finder', 'finder');
await step('prev', '/store/cars/', true, false);
for (const want of ['/store/#all=experimental', '/store/', CLOTHES]) { await page().locator('.pa-back').tap(); await g.waitForTimeout(2500); await now('Back', want); }
await g.evaluate(() => document.exitFullscreen()); await g.waitForTimeout(1800); await now('left the phone\'s own way', CLOTHES + ' browser');
// The chat now has a real, reloadable page between the deck and Packs.
await g.reload(); await g.waitForTimeout(2500);
await step('prev', ASK + ' browser', true, true); await step('prev', '/packs/ browser', true, true);
await step('next', ASK + ' browser', true, true); await step('next', CLOTHES + ' browser', true, true);
await b.close(); server.close(); console.log(wrong ? `\n${wrong} wrong` : '\nAll as meant.'); process.exit(wrong ? 1 : 0);
