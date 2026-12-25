/* horse-pack.js: puts horses into a Minecraft Java resource pack. Works in a browser, a worker and Node. Grug Digital.
   HorsePack.build({ name, horses: [spec, up to 7], size: 8 or 16, foals, donkeys, icon: RGBA picture }) gives a promise of the zip's bytes.
   One horse goes on all seven of the game's coats; several share them out. The game's own white markings are switched off with empty pictures, so nothing is laid over a design. */
(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(require('./horse-coats.js')); else root.HorsePack = make(root.HorseCoats); })(typeof globalThis !== 'undefined' ? globalThis : this, function (HC) {
'use strict';
var COATS = ['white', 'creamy', 'chestnut', 'brown', 'black', 'gray', 'darkbrown'], MARKS = ['white', 'whitefield', 'whitedots', 'blackdots'], FORMAT = [15, 104], VERSIONS = '1.20 to 26.4.1';
var CRC = []; for (var i = 0; i < 256; i++) { var c = i; for (var k = 0; k < 8; k++) c = c & 1 ? c >>> 1 ^ 0xEDB88320 : c >>> 1; CRC[i] = c >>> 0; }
function crc(b) { var c = 0xFFFFFFFF; for (var i = 0; i < b.length; i++) c = CRC[(c ^ b[i]) & 255] ^ c >>> 8; return (c ^ 0xFFFFFFFF) >>> 0; }
function bytes(s) { return new TextEncoder().encode(s); }
function join(list) { var n = 0, o; list.forEach(function (b) { n += b.length; }); o = new Uint8Array(n); n = 0; list.forEach(function (b) { o.set(b, n); n += b.length; }); return o; }
function num(v, n) { var o = new Uint8Array(n); for (var i = 0; i < n; i++) o[i] = v >>> i * 8 & 255; return o; }
function big(v) { return new Uint8Array([v >>> 24, v >>> 16 & 255, v >>> 8 & 255, v & 255]); }
function plainZlib(b) { var L = [new Uint8Array([0x78, 1])], a = 1, d = 0, i; for (i = 0; i < b.length || !i; i += 65535) { var p = b.subarray(i, i + 65535); L.push(new Uint8Array([i + 65535 >= b.length ? 1 : 0]), num(p.length, 2), num(~p.length & 65535, 2), p); } for (i = 0; i < b.length; i++) { a = (a + b[i]) % 65521; d = (d + a) % 65521; } L.push(big((d << 16 | a) >>> 0)); return join(L); }
function squeeze(b) { if (typeof CompressionStream === 'undefined') return Promise.resolve(plainZlib(b)); return new Response(new Blob([b]).stream().pipeThrough(new CompressionStream('deflate'))).arrayBuffer().then(function (r) { return new Uint8Array(r); }, function () { return plainZlib(b); }); }
function png(t) {
  var W = t.width, H = t.height, raw = new Uint8Array((W * 4 + 1) * H), y; for (y = 0; y < H; y++) raw.set(new Uint8Array(t.data.buffer, t.data.byteOffset + y * W * 4, W * 4), y * (W * 4 + 1) + 1);
  function part(n, d) { var b = join([bytes(n), d]); return join([big(d.length), b, big(crc(b))]); }
  return squeeze(raw).then(function (z) { return join([new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]), part('IHDR', join([big(W), big(H), new Uint8Array([8, 6, 0, 0, 0])])), part('IDAT', z), part('IEND', new Uint8Array(0))]); });
}
function zip(files) {   // PNGs are packed already, so everything is stored as it is
  var L = [], C = [], at = 0, names = Object.keys(files).sort(), day = num((2026 - 1980) << 9 | 1 << 5 | 1, 2);
  names.forEach(function (n) { var b = files[n], N = bytes(n), s = join([num(20, 2), num(0x800, 2), num(0, 2), num(0, 2), day, num(crc(b), 4), num(b.length, 4), num(b.length, 4), num(N.length, 2), num(0, 2)]); L.push(num(0x04034b50, 4), s, N, b); C.push(num(0x02014b50, 4), num(20, 2), s, num(0, 2), num(0, 2), num(0, 2), num(0, 4), num(at, 4), N); at += 30 + N.length + b.length; });
  var c = join(C); return join(L.concat([c, num(0x06054b50, 4), num(0, 4), num(names.length, 2), num(names.length, 2), num(c.length, 4), num(at, 4), num(0, 2)]));
}
function files(o) {   // { path: bytes or picture }
  var H = o.horses.slice(0, 7), size = o.size === 16 ? 16 : 8, F = {}, T = 'assets/minecraft/textures/entity/', E = 'assets/minecraft/textures/entity/equipment/', none = { width: 64, height: 64, data: new Uint8ClampedArray(64 * 64 * 4) };
  var big_ = H.map(function (s) { return HC.make(s, { size: size }); }), young = o.foals === false ? null : H.map(function (s) { return HC.make(s, { size: size, animal: 'foal' }); });
  COATS.forEach(function (c, i) { F[T + 'horse/horse_' + c + '.png'] = big_[i % H.length]; if (young) F[T + 'horse/horse_' + c + '_baby.png'] = young[i % H.length]; });
  MARKS.forEach(function (m) { F[T + 'horse/horse_markings_' + m + '.png'] = none; if (young) F[T + 'horse/horse_markings_' + m + '_baby.png'] = none; });
  if (o.donkeys) ['donkey', 'mule'].forEach(function (n, i) { F[T + 'horse/' + n + '.png'] = big_[i % H.length]; if (young) F[T + 'horse/' + n + '_baby.png'] = young[i % H.length]; });
  var sad = HC.saddle(H[0], { size: size }); (o.donkeys ? ['horse', 'donkey', 'mule'] : ['horse']).forEach(function (n) { F[E + n + '_saddle/saddle.png'] = sad; });   // read from 1.21.5 on; before, the saddle is in the coat
  var title = String(o.name || 'My horses').replace(/[^\x20-\x7e]/g, '').slice(0, 60) || 'My horses', pack = { pack: { description: title + '. Not an official Minecraft product.', pack_format: FORMAT[0], supported_formats: FORMAT, min_format: FORMAT[0], max_format: FORMAT[1] } };
  F['pack.mcmeta'] = bytes(JSON.stringify(pack, null, 2) + '\n'); if (o.icon) F['pack.png'] = o.icon;
  F['README.txt'] = bytes([title, 'Made with the horse maker by Grug Digital (grugdigital.com)', '', 'NOT AN OFFICIAL MINECRAFT PRODUCT. NOT APPROVED BY OR ASSOCIATED WITH MOJANG OR MICROSOFT.', '', 'For Minecraft Java Edition ' + VERSIONS + '. Put this zip in the resourcepacks folder and turn it on in Options, Resource Packs.', '',
    'What it changes:', (H.length > 1 ? 'The horses, ' + H.length + ' designs shared out over the seven coats' : 'All horses') + (o.donkeys ? ', donkeys and mules' : '') + (young ? '. Foals have their own pictures from 26.1 on' : ''), 'The saddle'].concat(['', 'Personal license: for playing and videos. Not for selling, or for use in other games.', '']).join('\r\n'));
  return F;
}
function build(o) {
  var F = files(o), names = Object.keys(F), seen = new Map();
  return Promise.all(names.map(function (n) { var f = F[n]; if (f instanceof Uint8Array) return f; if (!seen.has(f)) seen.set(f, png(f)); return seen.get(f); })).then(function (B) { var o = {}; names.forEach(function (n, i) { o[n] = B[i]; }); return zip(o); });
}
return { build: build, files: files, png: png, zip: zip, coats: COATS, format: FORMAT, versions: VERSIONS };
});
