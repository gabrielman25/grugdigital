// Build-time adapter for the site's live, local menu, finder and phone store.
// The two browser scripts publish their records during startup. No browser,
// scraper or network is needed and no third-party scripts are run.
import { tools } from '../../static/grug/store.mjs';
globalThis.window = {GrugPhone: {}, addEventListener() {}};
globalThis.document = {readyState: 'interactive', querySelectorAll: () => [], addEventListener() {}};
globalThis.location = {pathname: '/'};
await import('../../static/grug/menu.js');
await import('../../static/grug/finder.js');
// Left out of what Megan knows, each because the owner said so. Only these: every other tool still has to be in her
// knowledge before a release. To let her learn one, take it off this list and run src/megan/sync.py.
const LEFT_OUT = new Set([
  '/minecraft-skin-renderer/'   // Minecraft Skin Renderer: the owner's choice, January 1, 2027
]);
const byRoute = new Map();
const pages = tools(window.GRUG_MENU.sections);
for (const page of pages) {
  if (LEFT_OUT.has(page.href)) continue;
  if (byRoute.has(page.href)) throw Error('Duplicate store route ' + page.href);
  byRoute.set(page.href, {
    url: page.href, name: page.name, pic: page.pic, out: page.line || '',
    tags: page.tags, words: page.w[2][0], platforms: [page.group, page.group2].filter(Boolean),
    experimental: page.experimental, store: page.id
  });
}
const seen = new Set();
for (const f of window.GrugFinder.things) {
  if (!f.url.startsWith('/')) continue; // Never send a visitor to a third party.
  if (LEFT_OUT.has(f.url)) continue;
  if (seen.has(f.url)) throw Error('Duplicate finder route ' + f.url);
  seen.add(f.url);
  const row = byRoute.get(f.url) || {tags: [], words: [], platforms: []};
  byRoute.set(f.url, {
    ...row, url: f.url, name: f.name, pic: f.pic, out: f.out,
    words: [...new Set([...row.words, ...f.words.split(' ')])],
    platforms: [...new Set([...row.platforms,...f.who.filter(Boolean)])],
    experimental: f.x === 1 || !!row.experimental
  });
}
process.stdout.write(JSON.stringify([...byRoute.values()]));
