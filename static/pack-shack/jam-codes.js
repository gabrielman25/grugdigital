/* The Asmongold jam kit (src/jam-kit/README.md): one free pass for everyone in the jam, until the jam ends. No codes to copy: opening
   /asmongold-game-jam/unlocked/ saves it in that browser, in the same place as a paid code. Load this AFTER codes.js: it teaches PackCodes the pass.
   Everything else, every paid GRUG code included, goes to codes.js exactly as before. */
(function (P) {
  if (!P || P.jam) return;
  var PASS = 'JAMASMONGOLD027', ENDED = Date.UTC(2027, 1, 2, 6) / 3600000;   // the first hour after the jam: midnight Central after February 1, 2027
  var clean = P.clean, match = P.match, find = P.find, hour = P.hour;
  function bare(s) { return String(s).toUpperCase().replace(/[^A-Z0-9]/g, ''); }
  function jam(s) { return bare(s) === PASS; }
  function on(now) { return hour(now) < ENDED; }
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
    pass: PASS, ended: ENDED, is: jam,
    on: function (license) { return !!license && /^JAM/.test(license.code); },
    image: 'grug-digital-credit.png',
    terms: 'Only for a game made for Asmongold’s AI Game Jam. Put our credit image in its itch.io description, with no link.',
    readme: function (was) { return files().then(function (f) { var rest = String(was || '').split(/^The full license is in the key file.*$/m)[1]; return new TextDecoder().decode(f[0]).trim() + (rest && rest.trim() ? '\n\n' + rest.trim() : '') + '\n'; }); },
    credit: function () { return files().then(function (f) { return f[1]; }); }
  };
  /* until when a saved { code, hour } is good, as a time: the jam's end for the pass, 30 days for a paid code */
  P.until = function (k) { return (jam(k.code) ? ENDED - 1 : k.hour + 720) * 3600000; };
  /* why the pass, or an old JAM- code, didn't open anything, in plain words; '' for any other code */
  P.why = function (s) {
    if (!/^JAM/.test(bare(s))) return '';
    return on(Date.now()) ? 'The jam kit has no codes any more. Open grugdigital.com/asmongold-game-jam/unlocked and everything unlocks by itself.'
      : 'The jam kit ended on February 1, 2027. Your jam game can keep what you downloaded.';
  };
})(typeof PackCodes === 'undefined' ? null : PackCodes);
