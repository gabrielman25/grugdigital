// node src/roblox-ext/test/config.test.cjs · the settings checker: a bad value never gets past it. Run it after editing
// skins/ext/config.json too: it checks that every value in the live file is accepted as written.
const assert = require('assert'), fs = require('fs'), path = require('path');
const C = require('../config.js');
const live = JSON.parse(fs.readFileSync(path.join(__dirname, '../../../skins/ext/config.json'), 'utf8'));
// what copies 0.3 to 0.5 read: they still have the code that puts games in Roblox's Charts, so the live file has to keep sending them nowhere.
// Without these keys they'd go back to the ones they came with.
const OLD = ['contact', 'pages', 'row', 'tile', 'picture', 'name', 'stats'];
assert.deepStrictEqual(live.games.pages, ['/none'], 'games.pages must stay ["/none"]: older copies put games on the Roblox page it names');
for (const k of ['row', 'tile', 'picture', 'name', 'stats']) assert.deepStrictEqual(live.games[k], ['.grug-none']);
assert(/^https:\/\/grugdigital\.com\//.test(live.games.contact));
for (const k of OLD) delete live.games[k];
const copy = () => JSON.parse(JSON.stringify(live));
const blank = copy(); for (const g of ['pages', 'cards', 'item', 'player', 'nav']) for (const k in blank[g]) blank[g][k] = ['/x'];
for (const k in blank.words) blank.words[k] = 'x'; blank.links = { shirts: 'https://www.roblox.com/', pants: 'https://www.roblox.com/' }; blank.games = { on: true, ids: ['1'], tag: 'x', about: 'x', most: 1 }; blank.css = 'x'; blank.buttons = []; blank.types = { X: 'shirt' }; blank.sections = { X: 'shirt' };
assert.deepStrictEqual(C.clean(live, blank), live, 'a value in config.json was refused, or its group is unknown');
for (const bad of [null, 5, 'x', [], {}]) assert.deepStrictEqual(C.clean(bad, live), live);
const m = copy(); m.cards.card = 'not a list'; m.words.shirt = 'x'.repeat(99); m.extension.url = 'https://evil.example/'; m.on.cards = 'yes'; m.links.shirts = 'https://evil.example/catalog'; m.pages.item = ['javascript:alert(1)']; m.types = { Shirt: 'hat' }; m.quick.right = -5;
assert.deepStrictEqual(C.clean(m, live), live);
const n = copy(); n.games.ids = ['123', 'x', 45]; n.games.tag = ''; n.games.about = 'An ad.'; n.games.pages = ['/charts']; n.css = '.a{background:url(https://evil.example)}';
n.buttons = [{ id: 'golf', on: true, pages: ['/games/{id}'], at: ['.x'], label: 'Golf', panel: '/skins/ext/' }, { id: 'bad', on: true, pages: ['/games/{id}'], at: ['.x'], label: 'Bad', panel: 'https://evil.example/' }, { id: 'bad2', on: true, pages: ['/games/{id}'], at: ['.x'], label: 'Bad', panel: '//evil.example/' }];
const q = C.clean(n, live); assert(!('pages' in q.games)); assert.deepStrictEqual([q.games.ids, q.games.tag, q.games.about, q.css, q.buttons.map(b => b.id)], [['123', '45'], live.games.tag, live.games.about, live.css, ['golf']]);
n.css = '.ad{display:none}'; assert.strictEqual(C.clean(n, live).css, '.ad{display:none}');
const g = copy(); g.cards.card = ['.new']; g.words.shirt = 'MC shirt'; const o = C.clean(g, live);
assert.deepStrictEqual([o.cards.card, o.words.shirt, o.cards.name], [['.new'], 'MC shirt', live.cards.name]);
assert(C.newer('0.10.0', '0.9.9') && !C.newer('0.2.0', '0.2.0') && !C.newer('0.1.9', '0.2'));
console.log('settings ok');
// the news file: what the window takes as it is (popup.js, news)
const N = JSON.parse(fs.readFileSync(path.join(__dirname, '../../../skins/ext/news.json'), 'utf8')).news, root = path.join(__dirname, '../../..');
assert(N.length >= 1 && new Set(N.map(n => n.id)).size === N.length);
for (const n of N) { assert(/^[a-z0-9-]{1,60}$/.test(n.id) && /^\d{4}-\d\d-\d\d$/.test(n.date) && n.title && n.title.length <= 60, n.id); if (n.pic) assert(fs.existsSync(path.join(root, n.pic)), n.pic); if (n.url[0] === '/') assert(fs.existsSync(path.join(root, n.url, 'index.html')), n.url); else assert(/^https:\/\/(polysw\.itch\.io|www\.roblox\.com|discord\.gg|www\.youtube\.com)\//.test(n.url), n.url); }
console.log('news ok');
