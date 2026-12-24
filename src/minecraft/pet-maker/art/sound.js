/* Pet maker: the cries. A small chip like the ones in old handhelds, written here: two square waves and a noise channel, stepped 60 times a second.
   One seed gives one creature: a short tune of its own that every sound is cut, bent or slowed from. Nothing is sampled or copied. */
(function (PM) {
  'use strict';
  var RATE = 44100, FPS = 60, DUTY = [0.125, 0.25, 0.5, 0.75];

  /* frames: one entry each 1/60 s: { a, da, va, b, db, vb, n, vn, short }: pitch (Hz), duty and loudness (0-15) of each wave; the noise's clock (Hz) */
  function chip(frames) {
    var OS = 4, per = RATE / FPS, N = Math.round(frames.length * per), out = new Float32Array(N + 400), pa = 0, pb = 0, pn = 0, reg = 0x7FFF, dc = 0;
    for (var i = 0; i < N; i++) {
      var f = frames[Math.min(frames.length - 1, i / per | 0)], s = 0;
      for (var o = 0; o < OS; o++) {
        if (f.va) { pa = (pa + f.a / RATE / OS) % 1; s += (pa < DUTY[f.da] ? 1 : -1) * f.va; }
        if (f.vb) { pb = (pb + f.b / RATE / OS) % 1; s += (pb < DUTY[f.db] ? 1 : -1) * f.vb; }
        if (f.vn) { pn += f.n / RATE / OS; while (pn >= 1) { pn--; var x = (reg ^ reg >> 1) & 1; reg = reg >> 1 | x << 14; if (f.short) reg = reg & ~64 | x << 6; } s += (reg & 1 ? 1 : -1) * f.vn; }
      }
      s /= OS * 45; dc += (s - dc) * 0.004; out[i] = s - dc;
    }
    var top = 0, y = 0;                                                     // take the fizz off, fade the last few hundredths, even the loudness
    for (i = 0; i < out.length; i++) { y += (out[i] - y) * 0.62; out[i] = i > N - 500 ? y * Math.max(0, (N - i) / 500) : y; if (Math.abs(out[i]) > top) top = Math.abs(out[i]); }
    for (i = 0; i < out.length; i++) out[i] *= top ? 0.8 / top : 0;
    return out;
  }
  function step(hz) { return 131072 / Math.max(1, Math.round(131072 / Math.max(64, hz))); }   // the chip only knows some pitches

  /* the creature: its register, how it bends, which waves, and a tune of three to five notes */
  function creature(seed) {
    var R = PM.paint.rng(seed * 6007 + 101), base = 150 * Math.pow(2, R() * 2.1), n = 3 + Math.floor(R() * 3), notes = [], at = 0;
    for (var i = 0; i < n; i++) {
      notes.push({ st: at, len: 5 + Math.floor(R() * 9), bend: (R() - 0.45) * 9, duty: Math.floor(R() * 4), wob: R() < 0.4 ? 0.5 + R() * 2.5 : 0, vol: 10 + Math.floor(R() * 6), hiss: R() < 0.35 ? 3 + Math.floor(R() * 5) : 0 });
      at += Math.round((R() - 0.5) * 14); at = Math.max(-9, Math.min(12, at));
    }
    return { base: base, notes: notes, gap: [1.006, 1.012, 1.5, 0.5, 1.26, 2][Math.floor(R() * 6)], duty2: Math.floor(R() * 3), v2: 5 + Math.floor(R() * 6), rate: 7 + R() * 14, clock: 1800 + R() * 9000, short: R() < 0.3 };
  }
  /* play some of the tune. o: { pitch: half steps up or down, slow, from, to: which notes, fall: half steps lost by the end, noise, rough, vol } */
  function sing(c, o) {
    var fr = [], list = c.notes.slice(o.from || 0, o.to || 99), total = 0, done = 0, sum = 0, k = o.slow || 1;
    list.forEach(function (q) { sum += q.len; }); k = Math.max(k, (o.least || 0) / sum);   // least: never shorter than this many steps
    list.forEach(function (q) { total += Math.max(2, Math.round(q.len * k)); });
    list.forEach(function (q, j) {
      var len = Math.max(2, Math.round(q.len * k));
      for (var i = 0; i < len; i++, done++) {
        var t = i / len, st = q.st + (o.pitch || 0) + q.bend * t - (o.fall || 0) * done / total + Math.sin(done / FPS * c.rate * 6.283) * (q.wob + (o.wob || 0));
        if (o.rough && done % 2) st -= o.rough;
        var hz = step(c.base * Math.pow(2, st / 12)), v = q.vol * (o.vol || 1) * Math.min(1, (i + 1) / 2) * (1 - t * (j === list.length - 1 ? 0.85 : 0.35));
        fr.push({ a: hz, da: o.duty == null ? q.duty : o.duty, va: Math.round(v), b: step(hz * c.gap), db: c.duty2, vb: Math.round(v * c.v2 / 15), n: c.clock * Math.pow(2, st / 24), vn: Math.round(((o.noise || 0) + q.hiss * 0.6) * v / 15), short: c.short });
      }
    });
    return fr;
  }
  function hush(n) { var q = []; while (n--) q.push({ va: 0, vb: 0, vn: 0 }); return q; }
  function puff(len, clock, vol, slide) { var q = []; for (var i = 0; i < len; i++) q.push({ va: 0, vb: 0, vn: Math.round(vol * Math.sin((i + 0.6) / len * 3.1416)), n: clock * Math.pow(2, (slide || 0) * i / len), short: false }); return q; }

  /* every file the wolf has in 1.20.1, and what the page calls it */
  var MAKE = {
    bark1: function (c) { return sing(c, { to: 3, least: 18 }); }, bark2: function (c) { return sing(c, { to: 2, pitch: 2, least: 14 }); }, bark3: function (c) { return sing(c, { from: 1, pitch: -1, least: 18 }); },
    growl1: function (c) { return sing(c, { least: 45, to: 3, pitch: -14, slow: 2.2, rough: 5, noise: 4 }); }, growl2: function (c) { return sing(c, { least: 40, from: 1, pitch: -16, slow: 1.8, rough: 4, noise: 5 }); }, growl3: function (c) { return sing(c, { least: 50, to: 2, pitch: -12, slow: 3, rough: 6, noise: 4 }); },
    howl1: function (c) { return sing(c, { least: 90, slow: 3.2, pitch: 1, wob: 0.5, fall: 3 }); }, howl2: function (c) { return sing(c, { least: 100, slow: 3.6, pitch: -2, wob: 0.4, fall: 5 }); },
    hurt1: function (c) { return sing(c, { least: 13, to: 1, pitch: 7, fall: 9, noise: 5 }); }, hurt2: function (c) { return sing(c, { least: 14, from: 1, to: 2, pitch: 9, fall: 12, noise: 4 }); }, hurt3: function (c) { return sing(c, { least: 17, to: 1, pitch: 4, fall: 7, noise: 7, slow: 1.2 }); },
    death: function (c) { return sing(c, { least: 50, slow: 2, pitch: 2, fall: 26, noise: 3, wob: 0.6 }); },
    whine: function (c) { return sing(c, { least: 32, to: 2, slow: 2.2, pitch: 12, fall: 5, duty: 2, vol: 0.7, wob: 0.4 }); },
    panting: function (c) { var q = [], k = c.clock * 0.6; for (var i = 0; i < 5; i++) q = q.concat(puff(7, k * 1.5, 9, 0.5), hush(3), puff(6, k, 6, -0.6), hush(4)); return q; },
    shake: function (c) { var q = []; for (var i = 0; i < 11; i++) q = q.concat(puff(3, c.clock * (i & 1 ? 1.4 : 0.8), 12 - i * 0.7, 0.3), i % 3 === 2 ? sing(c, { from: 0, to: 1, slow: 0.3, pitch: i, vol: 0.5 }) : hush(1)); return q; }
  };
  [1, 2, 3, 4, 5].forEach(function (i) { MAKE['step' + i] = function (c) { var b = 90 * Math.pow(1.12, i) * (0.8 + c.base / 900), q = puff(4, c.clock * (0.35 + 0.07 * i), 8, -1); q.forEach(function (f, j) { f.a = step(b * (1 - j * 0.12)); f.da = 2; f.va = Math.max(0, 7 - j * 2); }); return q; }; });
  var GROUPS = [['Bark', ['bark1', 'bark2', 'bark3']], ['Growl', ['growl1', 'growl2', 'growl3']], ['Howl', ['howl1', 'howl2']], ['Whine', ['whine']], ['Hurt', ['hurt1', 'hurt2', 'hurt3']], ['Pant', ['panting']], ['Shake', ['shake']], ['Step', ['step1', 'step2', 'step3', 'step4', 'step5']], ['Death', ['death']]];

  /* the cat's files: the same chip, sung higher and sliding down, with a purr made of slow low pulses */
  function purr(c, len, rate) { var q = []; for (var i = 0; i < len; i++) { var on = (i * rate / FPS) % 1 < 0.5, k = Math.sin((i + 0.5) / len * 3.1416); q.push({ a: step(c.base * 0.22 * (on ? 1 : 0.94)), da: 1, va: Math.round((on ? 11 : 3) * k), vb: 0, n: 900 + c.clock * 0.08, vn: Math.round((on ? 4 : 1) * k), short: false }); } return q; }
  function meow(c, up, least, fall) { return sing(c, { to: 3, pitch: up, least: least, fall: fall, wob: 0.3, duty: 2, vol: 0.85 }); }
  var CAT = {
    meow1: function (c) { return meow(c, 9, 30, 8); }, meow2: function (c) { return meow(c, 12, 24, 5); }, meow3: function (c) { return meow(c, 7, 38, 10); }, meow4: function (c) { return sing(c, { from: 1, pitch: 10, least: 28, fall: 7, wob: 0.4, duty: 1 }); },
    beg1: function (c) { return meow(c, 12, 34, -4); }, beg2: function (c) { return meow(c, 14, 30, -6); }, beg3: function (c) { return meow(c, 11, 40, -3); },
    hitt1: function (c) { return sing(c, { to: 1, pitch: 14, least: 13, fall: 10, noise: 5 }); }, hitt2: function (c) { return sing(c, { from: 1, to: 2, pitch: 16, least: 12, fall: 13, noise: 4 }); }, hitt3: function (c) { return sing(c, { to: 1, pitch: 11, least: 16, fall: 8, noise: 7 }); },
    hiss1: function (c) { return puff(34, c.clock * 2.6 + 4000, 13, 0.4); }, hiss2: function (c) { return puff(26, c.clock * 3 + 4000, 12, -0.4); }, hiss3: function (c) { return puff(10, c.clock * 2 + 4000, 10, 0.5).concat(puff(30, c.clock * 2.8 + 4000, 13, -0.3)); },
    purr1: function (c) { return purr(c, 110, 22 + c.rate * 0.2); }, purr2: function (c) { return purr(c, 130, 20 + c.rate * 0.2); }, purr3: function (c) { return purr(c, 95, 25 + c.rate * 0.2); },
    purreow1: function (c) { return purr(c, 34, 26).concat(meow(c, 10, 26, 4)); }, purreow2: function (c) { return purr(c, 42, 24).concat(meow(c, 13, 22, -3)); },
    eat1: function (c) { return puff(4, c.clock * 0.5, 9, -0.6).concat(hush(3), puff(4, c.clock * 0.6, 8, -0.6), hush(3), puff(4, c.clock * 0.45, 7, -0.6)); }, eat2: function (c) { return puff(5, c.clock * 0.55, 9, -0.8).concat(hush(4), puff(4, c.clock * 0.7, 8, 0.4)); }
  };
  [1, 2, 3, 4].forEach(function (i) { CAT['stray/idle' + i] = function (c) { return sing(c, { from: i & 1, to: 2 + (i > 2 ? 1 : 0), pitch: 4 + i, least: 22 + i * 4, fall: 6, wob: 0.5, duty: i & 1, vol: 0.8 }); }; });
  var CATS = [['Meow', ['meow1', 'meow2', 'meow3', 'meow4']], ['Purr', ['purr1', 'purr2', 'purr3', 'purreow1', 'purreow2']], ['Beg', ['beg1', 'beg2', 'beg3']], ['Hiss', ['hiss1', 'hiss2', 'hiss3']], ['Hurt', ['hitt1', 'hitt2', 'hitt3']], ['Eat', ['eat1', 'eat2']], ['Stray', ['stray/idle1', 'stray/idle2', 'stray/idle3', 'stray/idle4']]];

  PM.sound = { RATE: RATE, FILES: Object.keys(MAKE), GROUPS: GROUPS, make: function (seed, name) { return chip(MAKE[name](creature(seed))); },
    cat: { FILES: Object.keys(CAT), GROUPS: CATS, make: function (seed, name) { return chip(CAT[name](creature(seed))); } } };
})(WolfPets.inside);
