/* Grug Dashboard · the reader: turns the notes in the staff's Discord channel into records.
   Reads the four shapes the notes have had (src/discord/README.md describes the current one):
   - "grug/1 {json}" in the card's footer (December 14, 2026 on): read as it is;
   - the emoji cards before that ("🆕 Parrot-464 · visit 7 · Skins page", "🧱 Skin made on Skins");
   - the first plain-text lines ("Plays both · looking around · desktop · from itch.io · …").
   Anything else in the channel (people talking, other bots) is left alone. Values are only ever matched against the
   fixed lists below, so nothing a stranger posts through the webhook can turn into a link or a script. */
(function (G) {
  'use strict';
  var EPOCH = 1420070400000n;
  var tsOf = function (id) { try { return Number((BigInt(id) >> 22n) + EPOCH); } catch (e) { return 0; } };

  var rev = function (o) { var r = {}; Object.keys(o).forEach(function (k) { r[o[k].toLowerCase()] = k; }); return r; };
  var SURVEY = { convert: 'Convert their Roblox avatar', skin: 'Looking for a Minecraft skin', play: 'Play a game', assets: 'Looking for game assets', curious: 'Just curious' };
  var PLAYS = { roblox: 'Roblox player', minecraft: 'Minecraft player', both: 'Plays both' };
  var WHY = { skin: 'wants a skin', dress: 'wants to dress up', play: 'wants to play', look: 'looking around' };
  var FROM = { itch: 'itch.io', youtube: 'YouTube', google: 'Google', bing: 'Bing', discord: 'Discord', roblox: 'Roblox', tiktok: 'TikTok', reddit: 'Reddit', grug: 'grugdigital.com', app: 'the app', direct: 'direct', other: 'another site' };
  var PICK = { username: 'typed a username', example: 'picked an example', item: 'used catalog pieces' };
  var BODY = { mc: 'Minecraft', avatar: 'Blocky', kenney: 'Kenney' };
  var FOLLOW = { discord: 'Discord', itch: 'itch.io', roblox: 'Roblox group', youtube: 'YouTube', tools: 'More Tools' };
  var TABS = { skins: 'Skins', skin: 'a skin’s page', editor: 'Editor', servers: 'Servers', capes: 'Capes', faq: 'FAQ' };
  var HOW = { site: 'website', discord: 'Discord', ip: 'copied IP' };
  var R = { survey: rev(SURVEY), plays: rev(PLAYS), why: rev(WHY), from: rev(FROM), pick: rev(PICK), body: rev(BODY), follow: rev(FOLLOW), tabs: rev(TABS), how: rev(HOW) };
  var TAG = /^[A-Z][a-z]+-\d{3}$/, NAME = /^[A-Za-z0-9_]{1,20}$/, SLUG = /^[a-z0-9-]{1,60}$/;

  // the text of an element, with Discord's emoji pictures put back as the emoji they show
  function text(el) {
    var s = '';
    if (!el) return s;
    el.childNodes.forEach(function (n) {
      if (n.nodeType === 3) s += n.nodeValue;
      else if (n.nodeType === 1) { if (n.tagName === 'IMG' && n.alt) s += n.alt; else if (n.tagName === 'BR') s += '\n'; else s += text(n); }
    });
    return s;
  }
  var clean = function (s) { return String(s || '').replace(/️/g, '').replace(/\*\*/g, '').trim(); };
  var num = function (v, max) { v = Math.floor(+v || 0); return Math.max(0, Math.min(max || 9999, v)); };
  var list = function (s) { return clean(s).split(/\s*,\s*/).filter(Boolean); };

  // a blank visit, in the footer's shape
  function blank() {
    return { k: 'visit', page: 'converter', tag: '', n: 0, part: 1, device: '', from: '', survey: [], plays: '', why: '', pick: '', users: [], more: 0, items: 0,
      dl: 0, res: 0, tpl: 0, game: false, joins: 0, shop: 0, bodies: [], follow: [], ads: 0, adHits: [], skins: [], servers: [], path: [], min: 0 };
  }
  // keep only what the lists allow (the footer is checked the same way as the older cards)
  function tidy(o) {
    var b = blank(), arr = function (a) { return Array.isArray(a) ? a : []; };
    b.page = o.page === 'skins' ? 'skins' : 'converter';
    b.tag = TAG.test(o.tag || '') ? o.tag : ''; b.n = num(o.n); b.part = Math.max(1, num(o.part, 50));
    b.device = o.device === 'phone' ? 'phone' : o.device === 'desktop' ? 'desktop' : '';
    b.from = FROM[o.from] ? o.from : (o.from ? 'other' : '');
    b.survey = arr(o.survey).filter(function (k) { return SURVEY[k]; });
    b.plays = PLAYS[o.plays] ? o.plays : ''; b.why = WHY[o.why] ? o.why : ''; b.pick = PICK[o.pick] ? o.pick : '';
    b.users = arr(o.users).filter(function (u) { return typeof u === 'string' && NAME.test(u); }).slice(0, 10);
    b.more = num(o.more, 99); b.items = num(o.items, 99); b.dl = num(o.dl, 99); b.res = o.res === 64 || o.res === 128 ? o.res : 0; b.tpl = num(o.tpl, 99);
    b.game = o.game === true; b.joins = num(o.joins, 99); b.shop = num(o.shop, 99);
    b.bodies = arr(o.bodies).filter(function (k) { return BODY[k]; });
    b.follow = arr(o.follow).filter(function (k) { return FOLLOW[k]; });
    b.ads = num(o.ads, 99); b.adHits = arr(o.adHits).filter(function (x) { return typeof x === 'string' && SLUG.test(x); }).slice(0, 20);
    b.skins = arr(o.skins).filter(function (x) { return Array.isArray(x) && /^\d{1,6}$/.test(String(x[0])) && NAME.test(String(x[1])); }).map(function (x) { return [+x[0], String(x[1])]; });
    b.servers = arr(o.servers).filter(function (x) { return Array.isArray(x) && typeof x[0] === 'string' && x[0].length <= 40 && HOW[x[1]]; }).map(function (x) { return [x[0], x[1]]; });
    b.path = arr(o.path).filter(function (t) { return typeof t === 'string' && t.length <= 70; }).slice(0, 40);
    b.min = num(o.min, 600);
    if (!b.ads && b.adHits.length) b.ads = b.adHits.length;
    return b;
  }

  // what people picked in the converter: ids are checked by shape, so new hats and animals need no change here
  var IDS = /^[a-z0-9][a-z0-9-]{0,31}$/, STEPS = ['skin', 'pet', 'wolf-armor', 'cat', 'horse', 'horse-armor', 'sword', 'shield', 'armor', 'headpiece', 'flint-and-steel', 'guns-and-bows', 'bed', 'shulker-box', 'finish'];
  function group(g) {
    var o = {}; if (!g || typeof g !== 'object' || Array.isArray(g)) return null;
    Object.keys(g).slice(0, 16).forEach(function (k) {
      var v = g[k]; if (!/^[a-z][a-z0-9]{0,15}$/.test(k)) return;
      if (typeof v === 'number') o[k] = num(v, 999); else if (Array.isArray(v)) o[k] = v.filter(function (x) { return typeof x === 'string' && IDS.test(x); }).slice(0, 8); else if (typeof v === 'string' && IDS.test(v)) o[k] = v;
    });
    return o;
  }
  function picks(o) {
    var b = { k: 'picks', id: /^[0-9a-f]{8}$/.test(o.id || '') ? o.id : '', part: Math.max(1, num(o.part, 50)), device: o.device === 'phone' ? 'phone' : 'desktop', from: o.from === 'itch' ? 'itch' : 'other', skins: num(o.skins, 99),
      arms: o.arms === 'thin' || o.arms === 'standard' ? o.arms : '', res: o.res === 64 || o.res === 128 ? o.res : 0, head: group(o.head), dl: {} };
    b.want = group(o.want); STEPS.slice(1, -1).forEach(function (k) { b[k] = o[k] === 'skip' ? 'skip' : group(o[k]); });
    b.steps = STEPS.filter(function (s) { return Array.isArray(o.steps) && o.steps.indexOf(s) >= 0; });
    ['skin8', 'skin16', 'pack'].forEach(function (k) { var n = num(o.dl && o.dl[k], 99); if (n) b.dl[k] = n; });
    return b.id ? b : null;
  }

  // ---- the older emoji cards ----
  function oldVisit(title, desc) {
    var m = /^(?:\u{1F195}|\u{1F501})\s*(?:Update\s*·\s*)?(?:([A-Z][a-z]+-\d{3})|no tag)(?:\s*·\s*visit\s*(\d+))?(\s*·\s*Skins page)?/u.exec(clean(title));
    if (!m) return null;
    var o = blank();
    o.tag = m[1] || ''; o.n = num(m[2]); o.page = m[3] ? 'skins' : 'converter'; o.part = /Update/.test(title) ? 2 : 1;
    clean(desc).split('\n').forEach(function (raw) {
      var l = clean(raw), e = l.codePointAt(0), body = l.replace(/^\S+\s*/, '');
      switch (e) {
        case 0x1F4DD: o.survey = list(body.replace(/^itch\.io survey:\s*/i, '')).map(function (x) { return R.survey[x.toLowerCase()]; }).filter(Boolean); break;
        case 0x1F3AE: o.plays = R.plays[body.toLowerCase()] || ''; break;
        case 0x1F3AF: o.why = R.why[body.toLowerCase()] || ''; break;
        case 0x1F4BB: case 0x1F4F1: {
          o.device = e === 0x1F4F1 ? 'phone' : 'desktop';
          var f = /from\s+(.+)$/i.exec(body); if (f) o.from = R.from[f[1].toLowerCase()] || 'other';
          break;
        }
        case 0x1F50E: {
          var p = /^([^:(·]+)/.exec(body); o.pick = p ? (R.pick[p[1].trim().toLowerCase()] || '') : '';
          var u = /:\s*([^(·]+)/.exec(body); if (u && o.pick === 'username') o.users = list(u[1]).filter(function (x) { return NAME.test(x); });
          var mo = /\+(\d+)\s+more lookup/.exec(body); if (mo) o.more = +mo[1];
          var it = /(\d+)\s+catalog piece/.exec(body); if (it) o.items = +it[1];
          break;
        }
        case 0x1F4D1: list(body.replace(/^Looked at\s*/i, '')).forEach(function (x) { var k = R.tabs[x.toLowerCase()]; if (k) o.path.push(k); }); break;
        case 0x1F455: o.bodies = body.split(/\s*\+\s*/).map(function (x) { return R.body[x.toLowerCase()]; }).filter(Boolean); break;
        case 0x2B07: {
          var d = /(\d+)\s+skin download/.exec(body); if (d) o.dl = +d[1];
          if (/\(x8\)/.test(body)) o.res = 64; else if (/\(x16\)/.test(body)) o.res = 128;
          var t = /(\d+)\s+template download/.exec(body); if (t) o.tpl = +t[1];
          break;
        }
        case 0x1F579: {
          o.game = /Tried the game|Went to the game/.test(body);
          var j = /(\d+)\s+join/.exec(body); if (j) o.joins = +j[1];
          var s = /(\d+)\s+pet shop/.exec(body); if (s) o.shop = +s[1];
          break;
        }
        case 0x1F517: o.follow = list(body.replace(/^Opened\s*/i, '')).map(function (x) { return R.follow[x.toLowerCase()]; }).filter(Boolean); break;
        case 0x1F6CD: {
          var h = /ads clicked:\s*(.+)$/i.exec(body);
          if (h) o.adHits = list(h[1]).filter(function (x) { return SLUG.test(x); });
          var n = /^(\d+)\s+itch\.io ad/.exec(body); o.ads = n ? +n[1] : o.adHits.length;
          break;
        }
        case 0x1F440: o.skins = list(body.replace(/^Skins opened:\s*/i, '')).filter(function (x) { return NAME.test(x); }).map(function (x) { return [0, x]; }); break;
        case 0x1F5A5: list(body.replace(/^Servers:\s*/i, '')).forEach(function (x) { var q = /^(.+?)\s*\(([^)]+)\)$/.exec(x); if (q && R.how[q[2].toLowerCase()]) o.servers.push([q[1], R.how[q[2].toLowerCase()]]); }); break;
        case 0x23F1: { var mi = /(\d+)\s*min/.exec(body); o.min = mi && !/Under/i.test(body) ? +mi[1] : 0; break; }
      }
    });
    return tidy(o);
  }
  function oldSkin(desc, img) {
    var o = { k: 'skin', user: '', id: '', from: 'user', res: 64, img: img || '' };
    clean(desc).split('\n').forEach(function (raw) {
      var l = clean(raw), e = l.codePointAt(0), body = l.replace(/^\S+\s*/, '');
      if (e === 0x1F464) { var u = /^([A-Za-z0-9_]{3,20})/.exec(body); if (u) o.user = u[1]; }
      if (e === 0x1F5BC) o.from = 'item';
      if (e === 0x1F4CF && /x16|128/.test(body)) o.res = 128;
    });
    return o;
  }
  // the first plain lines: "Plays both · looking around · desktop · from itch.io · picked nobody · …"
  function plainVisit(content) {
    var parts = clean(content).split(/\s*·\s*/);
    if (parts.length < 4 || !/^plays/i.test(parts[0]) || !parts.some(function (p) { return /^from /i.test(p); })) return null;
    var o = blank();
    parts.forEach(function (p) {
      var x = p.toLowerCase();
      if (R.plays[x]) o.plays = R.plays[x];
      else if (R.why[x]) o.why = R.why[x];
      else if (x === 'desktop' || x === 'phone') o.device = x;
      else if (/^from /.test(x)) o.from = R.from[x.slice(5)] || 'other';
      else if (R.pick[x.split(':')[0]]) { o.pick = R.pick[x.split(':')[0]]; var u = /:\s*(.+)$/.exec(p); if (u) o.users = list(u[1]).filter(function (y) { return NAME.test(y); }); }
      else if (R.body[x]) o.bodies.push(R.body[x]);
      else if (/skin download/.test(x)) { var d = /(\d+)/.exec(x); o.dl = d ? +d[1] : 1; }
      else if (/tried the game/.test(x)) o.game = true;
    });
    return tidy(o);
  }

  // one message (an <li> in the channel) → a record, or null
  var IMG_OK = /^https:\/\/(?:cdn\.discordapp\.com|media\.discordapp\.net)\//;
  function read(li) {
    var id = (li.id || '').split('-').pop();
    if (!/^\d{15,22}$/.test(id)) return null;
    var ts = tsOf(id);
    var title = text(li.querySelector('[class*="embedTitle"]')), desc = text(li.querySelector('[class*="embedDescription"]'));
    var foot = clean(text(li.querySelector('[class*="embedFooterText"]')));
    var pics = [].slice.call(li.querySelectorAll('[class*="embed"] img:not([class*="emoji"])')).map(function (i) { return i.currentSrc || i.src; }).filter(function (u) { return IMG_OK.test(u); });
    var big = li.querySelector('[class*="embedImage"] img, [class*="embedMedia"] img'), img = big && IMG_OK.test(big.src) ? big.src : '';
    var rec = null;
    if (foot.indexOf('grug/1 ') === 0) {
      try {
        var j = JSON.parse(foot.slice(7, foot.lastIndexOf('}') + 1));
        if (j.k === 'visit') rec = tidy(j);
        else if (j.k === 'picks') rec = picks(j);
        else if (j.k === 'skin') rec = { k: 'skin', user: NAME.test(j.user || '') ? j.user : '', id: /^\d{1,15}$/.test(String(j.id || '')) ? String(j.id) : '', from: j.from === 'item' ? 'item' : 'user', res: j.res === 128 ? 128 : 64, img: img || pics[pics.length - 1] || '' };
      } catch (e) { rec = null; }
    } else if (/Skin made on Skins/.test(title)) rec = oldSkin(desc, img || pics[pics.length - 1] || '');
    else if (title) rec = oldVisit(title, desc);
    else rec = plainVisit(text(li.querySelector('[id^="message-content-"]')));
    if (!rec) return null;
    rec.mid = id; rec.ts = ts;
    if (rec.k === 'visit' && pics.length) rec.pic = pics[0];
    return rec;
  }

  G.GrugParse = { read: read, tsOf: tsOf, SURVEY: SURVEY, PLAYS: PLAYS, WHY: WHY, FROM: FROM, PICK: PICK, BODY: BODY, FOLLOW: FOLLOW, TABS: TABS, HOW: HOW };
})(typeof window !== 'undefined' ? window : globalThis);
