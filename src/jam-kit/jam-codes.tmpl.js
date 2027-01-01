/* The Asmongold jam kit's codes (src/jam-kit/README.md): JAM-XXXX-XXXX-XXXX, from the free key file on itch.io.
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
  P.jam = { first: JAM.first, ended: ended, is: function (s) { return !!jam(s); } };
  /* why a jam code didn't open anything, in plain words; '' when it isn't a jam code */
  P.why = function (s) {
    var c = jam(s), h; if (!c) return '';
    if (hour(Date.now()) > ended) return 'The jam kit’s codes ended on February 1, 2027. The models you downloaded are still yours to use.';
    for (h = JAM.first; h < ended; h++) if (good(c, h)) return 'That jam code is too old. Open your jam key file and copy the new one.';
    return 'That isn’t a jam code. Copy it again from your jam key file.';
  };
})(typeof PackCodes === 'undefined' ? null : PackCodes);
