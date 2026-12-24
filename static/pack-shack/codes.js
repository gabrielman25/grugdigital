/* Codes by the hour (UTC). The key file makes them with the secret; the site only holds a fingerprint of each one,
   so reading the site's own code never gives a working code away. Shared by the key file and the site. */
var PackCodes = (function () {
  var K = [], H0 = [];
  (function () {   // the constants SHA-256 is built on: fractions of the roots of the first primes
    var n = 2, isPrime = function (x) { for (var i = 2; i * i <= x; i++) if (x % i === 0) return false; return true; };
    while (K.length < 64) { if (isPrime(n)) { if (H0.length < 8) H0.push((Math.pow(n, 1 / 2) % 1) * 4294967296 | 0); K.push((Math.pow(n, 1 / 3) % 1) * 4294967296 | 0); } n++; }
  })();
  function sha(bytes) {
    var h = H0.slice(), b = bytes.slice(), len = bytes.length * 8, w = [];
    b.push(128); while (b.length % 64 !== 56) b.push(0);
    for (var s = 56; s >= 0; s -= 8) b.push(s > 31 ? 0 : (len >>> s) & 255);
    var r = function (x, n) { return (x >>> n) | (x << (32 - n)); };
    for (var o = 0; o < b.length; o += 64) {
      var v = h.slice(), i;
      for (i = 0; i < 64; i++) {
        w[i] = i < 16 ? (b[o + i * 4] << 24) | (b[o + i * 4 + 1] << 16) | (b[o + i * 4 + 2] << 8) | b[o + i * 4 + 3]
          : (w[i - 16] + (r(w[i - 15], 7) ^ r(w[i - 15], 18) ^ (w[i - 15] >>> 3)) + w[i - 7] + (r(w[i - 2], 17) ^ r(w[i - 2], 19) ^ (w[i - 2] >>> 10))) | 0;
        var t1 = (v[7] + (r(v[4], 6) ^ r(v[4], 11) ^ r(v[4], 25)) + ((v[4] & v[5]) ^ (~v[4] & v[6])) + K[i] + w[i]) | 0;
        var t2 = ((r(v[0], 2) ^ r(v[0], 13) ^ r(v[0], 22)) + ((v[0] & v[1]) ^ (v[0] & v[2]) ^ (v[1] & v[2]))) | 0;
        v = [(t1 + t2) | 0, v[0], v[1], v[2], (v[3] + t1) | 0, v[4], v[5], v[6]];
      }
      for (i = 0; i < 8; i++) h[i] = (h[i] + v[i]) | 0;
    }
    var out = []; h.forEach(function (x) { out.push((x >>> 24) & 255, (x >>> 16) & 255, (x >>> 8) & 255, x & 255); });
    return out;
  }
  function text(s) { return s.split('').map(function (c) { return c.charCodeAt(0); }); }
  function unhex(s) { return s.match(/../g).map(function (x) { return parseInt(x, 16); }); }
  function hmac(key, msg) {
    var k = key.slice(); while (k.length < 64) k.push(0);
    return sha(k.map(function (x) { return x ^ 92; }).concat(sha(k.map(function (x) { return x ^ 54; }).concat(msg))));
  }
  var ABC = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';   // no 0, 1, I or O, so a code is easy to read and type
  function hour(ms) { return Math.floor(ms / 3600000); }
  function make(secretHex, h) {
    var m = hmac(unhex(secretHex), text('pack-shack:' + h)), s = '';
    for (var i = 0; i < 12; i++) s += ABC[m[i] & 31];
    return s;
  }
  function show(c) { return 'GRUG-' + c.match(/.{4}/g).join('-'); }
  function clean(s) { s = String(s).toUpperCase().replace(/[^A-Z0-9]/g, ''); return s.length === 16 && s.indexOf('GRUG') === 0 ? s.slice(4) : s; }
  function print(c) { return sha(text('pack-shack-print:' + c)).slice(0, 8); }
  /* good for the hour it was made in, and the one after; the one before covers a slow clock */
  function match(typed, table, first, h) {   // is this the code of hour h?
    var c = clean(typed), i = h - first; if (c.length !== 12 || i < 0 || i * 8 + 8 > table.length) return false;
    return print(c).every(function (x, j) { return x === table.charCodeAt(i * 8 + j); });
  }
  function find(typed, table, first, now) {   // the hour a fresh code belongs to, or 0
    var at = hour(now); return [at, at - 1, at + 1].filter(function (h) { return match(typed, table, first, h); })[0] || 0;
  }
  function check(typed, table, first, now) { return !!find(typed, table, first, now); }
  return { hour: hour, make: make, show: show, clean: clean, print: print, match: match, find: find, check: check };
})();
