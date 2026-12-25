/* Pet maker: the resource pack. Pictures, sounds and the zip are all made in the browser; nothing is sent anywhere.
   WolfPets.inside.pack.files(state) gives the list of files, so a bigger pack can take them in; pack.build(state) gives a finished zip.
   state: { size: 8 or 16, main: pet code, own: { ashen: pet code, ... }, wear: a list like ['collar', 'hat'], sounds: true or false, voice: seed, armor: an armor code or null,
     still: true for a pack where nothing moves, wolves: false to leave the wolves out, cats: null or { coats: { tabby: cat code, ... }, collar: 'collar', sounds: true or false, voice: seed } } */
(function (PM) {
  'use strict';
  var TEX = 'assets/minecraft/textures/entity/wolf/', SND = 'assets/minecraft/sounds/mob/wolf/', ITEM = 'assets/minecraft/textures/item/', CAT = 'assets/minecraft/textures/entity/cat/';
  /* The wolf coats of 1.20.5 and later. 'main' is the only one in 1.20.1 and the pale one after that. */
  var COATS = [['main', 'Pale', 'wolf_tame'], ['ashen', 'Ashen', 'wolf_ashen_tame'], ['black', 'Black', 'wolf_black_tame'], ['chestnut', 'Chestnut', 'wolf_chestnut_tame'], ['rusty', 'Rusty', 'wolf_rusty_tame'],
    ['snowy', 'Snowy', 'wolf_snowy_tame'], ['spotted', 'Spotted', 'wolf_spotted_tame'], ['striped', 'Striped', 'wolf_striped_tame'], ['woods', 'Woods', 'wolf_woods_tame']];

  var TABLE = null;
  function crc(d) { var i, k, c; if (!TABLE) { TABLE = []; for (i = 0; i < 256; i++) { c = i; for (k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ c >>> 1 : c >>> 1; TABLE[i] = c >>> 0; } } c = 0xFFFFFFFF; for (i = 0; i < d.length; i++) c = TABLE[(c ^ d[i]) & 255] ^ c >>> 8; return (c ^ 0xFFFFFFFF) >>> 0; }
  function join(list) { var n = 0, o; list.forEach(function (a) { n += a.length; }); o = new Uint8Array(n); n = 0; list.forEach(function (a) { o.set(a, n); n += a.length; }); return o; }
  function text(s) { return new TextEncoder().encode(s); }
  function png(t) { return WolfPets.png(t.px ? { width: t.w, height: t.h, data: t.px } : t); }
  function zip(files) {   // stored, not squeezed: pictures and sounds already are
    var parts = [], dir = [], at = 0;
    files.forEach(function (f) {
      var n = text(f.path), c = crc(f.data), h = new Uint8Array(30 + n.length), v = new DataView(h.buffer), d = new Uint8Array(46 + n.length), w = new DataView(d.buffer);
      v.setUint32(0, 0x04034b50, true); v.setUint16(4, 20, true); v.setUint16(6, 0x800, true); v.setUint16(12, 0x21, true); v.setUint32(14, c, true); v.setUint32(18, f.data.length, true); v.setUint32(22, f.data.length, true); v.setUint16(26, n.length, true); h.set(n, 30);
      w.setUint32(0, 0x02014b50, true); w.setUint16(4, 20, true); w.setUint16(6, 20, true); w.setUint16(8, 0x800, true); w.setUint16(14, 0x21, true); w.setUint32(16, c, true); w.setUint32(20, f.data.length, true); w.setUint32(24, f.data.length, true); w.setUint16(28, n.length, true); w.setUint32(42, at, true); d.set(n, 46);
      parts.push(h, f.data); dir.push(d); at += h.length + f.data.length;
    });
    var end = new Uint8Array(22), e = new DataView(end.buffer), size = dir.reduce(function (s, d) { return s + d.length; }, 0);
    e.setUint32(0, 0x06054b50, true); e.setUint16(8, files.length, true); e.setUint16(10, files.length, true); e.setUint32(12, size, true); e.setUint32(16, at, true);
    return join(parts.concat(dir, [end]));
  }

  /* Browsers can't save Ogg Vorbis, the only sound the game takes, so libvorbis itself runs here (vendor/, WebAssembly). */
  var enc = null;
  function encoder() {
    if (!enc) enc = Promise.resolve(PM.oggWasm || (PM.base || '') + 'vendor/ogg.wasm').then(function (w) { return globalThis.WasmMediaEncoder.createEncoder('audio/ogg', w); });
    enc.catch(function () { enc = null; });
    return enc;
  }
  function ogg(samples) {
    return encoder().then(function (e) {
      e.configure({ sampleRate: PM.sound.RATE, channels: 1, vbrQuality: 4 });   // one channel, or the game can't place it in the world
      var a = Uint8Array.from(e.encode([samples])), b = Uint8Array.from(e.finalize());
      return join([a, b]);
    });
  }

  /* A pet that blinks and glows: share/coat-motion.js hides the movement in its picture. A plain skeleton has nothing to move */
  function moving(t, state) { var m = state.still ? null : WolfPets.motion(t); return m && m.tracks.length ? CoatMotion.pack(m.still, m.code, m.tracks, m.at) : t; }
  function icon(state) {   // the pack's own picture: the main pet, on the maker's teal
    var t = state.wolves === false ? WolfPets.render(WolfPets.cat({ code: state.cats.coats.tabby, size: state.size }), { width: 128, height: 128, yaw: 34, pitch: 18, scale: 4.6, x: 2, y: 2 }) : WolfPets.render(WolfPets.make({ code: state.main, size: state.size }), { width: 128, height: 128, yaw: 38, pitch: 18, scale: 4.5, x: -2, y: 5 }), px = t.data;
    for (var i = 0; i < px.length; i += 4) if (!px[i + 3]) { px[i] = 79; px[i + 1] = 216; px[i + 2] = 196; px[i + 3] = 255; }
    return t;
  }
  function files(state) {
    var out = [], done = {}, chain = Promise.resolve();
    function sing(names, make, where) { names.forEach(function (n) { chain = chain.then(function () { return ogg(make(n)); }).then(function (d) { out.push({ path: where + n + '.ogg', data: d }); }); }); }
    if (state.wolves !== false) {
    COATS.forEach(function (c) { var code = state.own[c[0]] || state.main; out.push({ path: TEX + c[2] + '.png', data: done[code] || (done[code] = png(moving(WolfPets.make({ code: code, size: state.size }), state))) }); });
    out.push({ path: TEX + 'wolf_collar.png', data: png(PM.dye.layer(state.wear, state.size / 8)) });
    if (state.armor) {   // the armor on the wolf, the part a dye tints, three stages of cracks, and its two pictures in the inventory
      var a = WolfPets.armor({ code: state.armor, size: state.size });
      [['', a.base], ['_overlay', a.overlay], ['_crackiness_low', a.cracks[0]], ['_crackiness_medium', a.cracks[1]], ['_crackiness_high', a.cracks[2]]].forEach(function (f) { out.push({ path: TEX + 'wolf_armor' + f[0] + '.png', data: png(f[1]) }); });
      out.push({ path: ITEM + 'wolf_armor.png', data: png(a.icon) }, { path: ITEM + 'wolf_armor_overlay.png', data: png(a.iconOverlay) });
    }
    if (state.sounds) sing(PM.sound.FILES, function (n) { return PM.sound.make(state.voice, n); }, SND);
    }
    if (state.cats) {   // eleven coats, the collar and the cries. The file names are the same from 1.20.1 to 1.21.1
      WolfPets.cats().coats.forEach(function (c) { out.push({ path: CAT + c.file, data: png(moving(WolfPets.cat({ code: state.cats.coats[c.id] || c.code, size: state.size }), state)) }); });
      out.push({ path: CAT + 'cat_collar.png', data: png(WolfPets.catCollar(state.cats.collar, { size: state.size })) });
      if (state.cats.sounds) sing(PM.sound.cat.FILES, function (n) { return PM.sound.cat.make(state.cats.voice, n); }, 'assets/minecraft/sounds/mob/cat/');
    }
    return chain.then(function () { return out; });
  }
  /* Gabe's rule: one animal goes in a pack for 1.20.1 and later; a second look on any coat, or wolf armor, needs 1.20.5. */
  function version(state) {
    var more = state.wolves !== false && COATS.slice(1).some(function (c) { var k = state.own[c[0]]; return k && k !== state.main; });
    return more || (state.wolves !== false && state.armor) ? { format: 32, formats: [32, 34], java: '1.20.5 to 1.21.1' } : { format: 15, formats: [15, 34], java: '1.20.1 to 1.21.1' };
  }
  function build(state) {
    var ver = version(state);
    return files(state).then(function (list) {
      var names = (state.wolves === false ? [] : COATS).map(function (c) { var p = WolfPets.resolve(state.own[c[0]] || state.main); return (p.element ? p.element + ' ' : '') + (p.state === 'living' ? '' : p.state + ' ') + PM.coats.list[p.animal].name.toLowerCase(); }).concat(state.cats ? ['cats'] : []).filter(function (n, j, a) { return a.indexOf(n) === j; }), line = names.slice(0, 3).join(', ') + (names.length > 3 ? ' and more' : '');
      var meta = { pack: { pack_format: ver.format, supported_formats: ver.formats, description: line[0].toUpperCase() + line.slice(1) + '\nMade with Grug Digital' } }, motion = state.still ? null : CoatMotion.files();
      if (motion) meta.overlays = { entries: motion.overlays };
      return zip([{ path: 'pack.mcmeta', data: text(JSON.stringify(meta, null, 2) + '\n') }, { path: 'pack.png', data: png(icon(state)) }].concat(list, motion ? Object.keys(motion.files).map(function (p) { return { path: p, data: text(motion.files[p]) }; }) : []));
    });
  }
  PM.pack = { COATS: COATS, files: files, version: version, build: build, png: png, zip: zip, ogg: ogg, icon: icon };
})(WolfPets.inside);
