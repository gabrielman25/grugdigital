/* The Asmongold jam kit's codes (src/jam-kit/README.md): JAM-XXXX-XXXX-XXXX, from the free page on itch.io.
   Load it AFTER codes.js. It teaches PackCodes the jam's own table, which holds only a fingerprint of each hour's code. A jam code starts with JAM and has
   15 letters and digits; everything else, every paid GRUG code included, goes to codes.js exactly as before. */
var JAM = { first: __FIRST__, table: "__TABLE__" };
(function (P) {
  if (!P || P.jam) return;
  var clean = P.clean, match = P.match, find = P.find, hour = P.hour, table = atob(JAM.table), n = table.length / 8, ended = JAM.first + n;
  function jam(s) { s = String(s).toUpperCase().replace(/[^A-Z0-9]/g, ''); return s.length === 15 && s.indexOf('JAM') === 0 ? s.slice(3) : ''; }
  function good(c, h) { return match(c, table, JAM.first, h); }
  P.clean = function (s) { var c = jam(s); return c ? 'JAM' + c : clean(s); };
  P.match = function (typed, t, first, h) { var c = jam(typed); return c ? good(c, h) : match(typed, t, first, h); };
  P.find = function (typed, t, first, now) {
    var c = jam(typed); if (!c) return find(typed, t, first, now);
    var at = hour(now); return [at, at - 1, at + 1].filter(function (h) { return good(c, h); })[0] || 0;
  };
  P.check = function (typed, t, first, now) { return !!P.find(typed, t, first, now); };
  /* What a jam code's downloads come with: its own license (jam/README.md) in place of the paid one's, and the credit image.
     readme(was): the README a zip would have had; what it says about the files themselves, after the license, stays */
  var at = typeof document !== 'undefined' && document.currentScript ? document.currentScript.src : '/static/pack-shack/jam-codes.js', got;
  function file(name) { return fetch(at.replace(/[^\/]*$/, '') + 'jam/' + name).then(function (r) { if (!r.ok) throw Error('No ' + name); return r.arrayBuffer(); }).then(function (b) { return new Uint8Array(b); }); }
  function files() { return got = got || Promise.all([file('README.md'), file('grug-digital-credit.png')]).catch(function (e) { got = null; throw e; }); }
  P.jam = {
    first: JAM.first, ended: ended, is: function (s) { return !!jam(s); },
    on: function (license) { return !!license && /^JAM/.test(license.code); },
    image: 'grug-digital-credit.png',
    terms: 'Only for a game made for Asmongold’s AI Game Jam. Put our credit image and “3D models by Grug Digital (grugdigital.com)” in its itch.io description.',
    readme: function (was) { return files().then(function (f) { var rest = String(was || '').split(/^The full license is in the key file.*$/m)[1]; return new TextDecoder().decode(f[0]).trim() + (rest && rest.trim() ? '\n\n' + rest.trim() : '') + '\n'; }); },
    credit: function () { return files().then(function (f) { return f[1]; }); }
  };
  /* why a jam code didn't open anything, in plain words; '' when it isn't a jam code */
  P.why = function (s) {
    var c = jam(s), h; if (!c) return '';
    if (hour(Date.now()) > ended) return 'The jam kit’s codes ended on February 1, 2027. Your jam game can keep what you downloaded.';
    for (h = JAM.first; h < ended; h++) if (good(c, h)) return 'That jam code is too old. Copy the new one from the jam kit’s page on itch.io.';
    return 'That isn’t a jam code. Copy it again from the jam kit’s page on itch.io.';
  };
})(typeof PackCodes === 'undefined' ? null : PackCodes);
