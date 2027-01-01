/* The Asmongold jam kit (src/jam-kit/README.md): one free pass for everyone in the jam, until the jam ends. No codes to copy: opening
   /asmongold-game-jam/unlocked/ saves it in that browser, in the same place as a paid code. Load this AFTER codes.js: it teaches PackCodes the pass.
   Everything else, every paid GRUG code included, goes to codes.js exactly as before. */
(function (P) {
  if (!P || P.jam) return;
  var PASS = 'JAMASMONGOLD027', ENDED = Date.UTC(2027, 1, 2, 6) / 3600000;   // the first hour after the jam: midnight Central after February 1, 2027
  var clean = P.clean, match = P.match, find = P.find, hour = P.hour;
  function bare(s) { return String(s).toUpperCase().replace(/[^A-Z0-9]/g, ''); }
  function jam(s) { return bare(s) === PASS; }
  /* The jam's terms, accepted in this browser (the owner's call, January 1, 2027): without it the pass opens nothing anywhere, typed or saved, new or old. Only the
     unlock page's "I accept" writes it: { terms: VERSION }, nothing about the visitor. A change to what the terms allow gets a new VERSION, and everyone is asked again. */
  var TERMS = 'grug.jam.terms.v1', VERSION = 1;
  function accepted() { try { return (JSON.parse(localStorage.getItem(TERMS)) || {}).terms === VERSION; } catch (e) { return false; } }
  function on(now) { return hour(now) < ENDED && accepted(); }
  P.clean = function (s) { return jam(s) ? PASS : clean(s); };
  P.match = function (typed, t, first, h) { return jam(typed) ? on(Date.now()) : match(typed, t, first, h); };
  P.find = function (typed, t, first, now) { return jam(typed) ? on(now) ? hour(now) : 0 : find(typed, t, first, now); };
  P.check = function (typed, t, first, now) { return !!P.find(typed, t, first, now); };
  /* What the jam kit's downloads come with: its own license (jam/README.md) in place of the paid one's, and the credit image.
     readme(was): the README a zip would have had; what it says about the files themselves, after the license, stays */
  var at = typeof document !== 'undefined' && document.currentScript ? document.currentScript.src : '/static/pack-shack/jam-codes.js', got;
  function file(name) { return fetch(at.replace(/[^\/]*$/, '') + 'jam/' + name).then(function (r) { if (!r.ok) throw Error('No ' + name); return r.arrayBuffer(); }).then(function (b) { return new Uint8Array(b); }); }
  function files() { return got = got || Promise.all([file('README.md'), file('grug-digital-credit.png')]).catch(function (e) { got = null; throw e; }); }
  P.jam = {
    pass: PASS, ended: ENDED, is: jam, accepted: accepted,
    accept: function () { try { localStorage.setItem(TERMS, JSON.stringify({ terms: VERSION })); } catch (e) {} return accepted(); },
    on: function (license) { return !!license && /^JAM/.test(license.code); },
    image: 'grug-digital-credit.png',
    terms: 'Only for your game in Asmongold’s AI Game Jam, which can keep them for good. Put our credit image in its itch.io description, with no link. Any other project needs the $40 license. Don’t resell or share the files on their own.',
    readme: function (was) { return files().then(function (f) { var rest = String(was || '').split(/^The full license is in the key file.*$/m)[1]; return new TextDecoder().decode(f[0]).trim() + (rest && rest.trim() ? '\n\n' + rest.trim() : '') + '\n'; }); },
    credit: function () { return files().then(function (f) { return f[1]; }); }
  };
  /* until when a saved { code, hour } is good, as a time: the jam's end for the pass, 30 days for a paid code */
  P.until = function (k) { return (jam(k.code) ? ENDED - 1 : k.hour + 720) * 3600000; };
  /* why the pass, or an old JAM- code, didn't open anything, in plain words; '' for any other code */
  P.why = function (s) {
    if (!/^JAM/.test(bare(s))) return '';
    return hour(Date.now()) < ENDED ? 'The jam kit needs no code. Open grugdigital.com/asmongold-game-jam/unlocked and press I accept.'
      : 'The jam kit ended on February 1, 2027. Your jam game can keep what you downloaded.';
  };
  /* who unlocked the kit before there were terms: shown them once, as the page they opened loads, and not while they are at work on it */
  try {
    var old = JSON.parse(localStorage.getItem('grug.packshack.license.v1'));
    if (old && jam(old.code) && hour(Date.now()) < ENDED && !accepted() && performance.now() < 8000 && !/^\/asmongold-game-jam\//.test(location.pathname)) location.href = '/asmongold-game-jam/unlocked/';
  } catch (e) {}
})(typeof PackCodes === 'undefined' ? null : PackCodes);
