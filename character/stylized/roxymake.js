/* roxymake.js: Roxy's random clothes maker (roxy/maker/live-maker.js, hers, unchanged) wired into the catalogue. Everything
   heavy runs in her worker, one piece at a time, and only while the catalogue is on screen.
   - watch({ on, room, show }): while on() says a list with clothes is up, fresh pieces are made one after the other and
     given to show(piece). It holds still while the catalogue is off screen or when WAIT pieces wait to be shown.
   - make(want): one piece now, ahead of the others. want: what the list is filtered to ({ kind, part, col }).
   - remake(save): the same piece again from its recipe (a saved character, an imported file).
   Pictures are kept as small files and only opened when a card or the character needs them. Where the browser can't do it
   (no WebGL 2 in a worker) nothing here runs and the ready-made pieces are all there is. */
export function makeRoxyMaker(ctx) {
  const { rcat, kimiland, base = './roxy/maker/' } = ctx, dir = new URL(base, location.href).href, WAIT = 6;
  const LINE = { street: 'street', grug: 'grug', military: 'mil', medieval: 'med', kimiland: 'kimiland' }, ID = Object.fromEntries(Object.entries(LINE).map(([a, b]) => [b, a]));
  let maker = null, starting = null, off = false, run = null; const times = [];
  const hash = o => { let h = 5381; for (const c of JSON.stringify(o)) h = (h * 33 ^ c.charCodeAt(0)) >>> 0; return h.toString(36); };
  function start() {
    if (off) return Promise.reject(new Error('This browser can not make new clothes'));
    return starting ||= import(dir + 'live-maker.js').then(m => m.createMaker({ base: dir, kimiland: !!kimiland })).then(m => maker = m).catch(e => { off = true; ctx.onOff && ctx.onOff(); throw e; });
  }
  // one of the maker's pieces as a catalogue piece
  async function take(it) {
    const id = 'new:' + hash(it.recipe), had = rcat.byId.get(id); if (had) { maker.free(it); return had; }
    if (it.maps) {
      const c = document.createElement('canvas'); c.width = c.height = 512; c.getContext('2d').drawImage(it.maps.color, 0, 0, 512, 512); maker.free(it);
      const blob = await new Promise(ok => c.toBlob(ok, 'image/webp', 0.88)), g = it.garment;
      return rcat.add({ n: id, name: it.name, slot: rcat.slotOf(g), line: ID[it.line] || 'street', kind: rcat.titleOf(g), main: it.color, d3: true, w: { g, look: URL.createObjectURL(blob) }, save: { r: it.recipe } }, 'fresh');
    }
    maker.free(it);
    return rcat.add({ n: id, name: it.name, slot: it.part, line: ID[it.line] || 'street', kind: String(it.kind), main: it.color, src: URL.createObjectURL(it.png), footwear: !!it.footwear, mate: it.pairWith ? 'new:' + hash(it.pairWith) : null, pairWith: it.pairWith, together: !!it.onePiece, save: { r: it.recipe } }, 'fresh');
  }
  // a robe or a suit of armour comes with its other half
  async function whole(it) { const p = await take(it); if (p.together && p.pairWith && !rcat.byId.get(p.mate)) { try { const m = await take(await maker.again(p.pairWith)); p.mate = m.n; m.mate = p.n; } catch (e) { p.together = false; } } return p; }

  const pick = a => a[Math.floor(Math.random() * a.length)];
  let now = 0;            // pieces somebody waits for: those are made whatever else is going on
  // what is being made in the background gives way at once, nothing may hold the maker still, and after `ms` it is given up
  const urgent = (f, ms) => async (...a) => {
    now++; const off = new AbortController(); let timer = 0;
    try { return await Promise.race([(async () => { await start(); if (run) { run.cancel(); run = null; } maker.resume(); return f(off.signal, ...a); })(), new Promise((_, no) => { timer = setTimeout(() => no(Object.assign(new Error('too slow'), { name: 'TimeoutError' })), ms); })]); }
    finally { clearTimeout(timer); off.abort(); now--; }
  };
  const make = urgent(async (signal, want = {}) => {
    const t = performance.now(), info = maker.info, line = LINE[want.kind], jackets = want.part === 'jackets' || want.kind === 'jackets', part = jackets ? 'jackets' : want.part || (['tops', 'bottoms'].includes(want.kind) ? want.kind : null);
    const cols = want.col ? Object.entries(info.colors).filter(([, h]) => ctx.famOf(h) === want.col).map(e => e[0]) : [], color = cols.length ? pick(cols) : undefined;
    const d3 = want.kind === '3d' || (jackets && !line) || (want.kind !== 'flat' && !line && Math.random() < 0.5);
    const G = d3 && info.garments.filter(g => { const s = rcat.slotOf(g.name); return jackets ? s === 'jacket' : part === 'tops' ? s !== 'bottom' : part === 'bottoms' ? s === 'bottom' : true; });
    const it = await (d3 ? maker.next3d({ garment: pick(G).name, color, size: 512, signal }) : maker.next({ signal, line, color, part: part === 'bottoms' ? 'pants' : part ? 'shirt' : undefined }));
    times.push(Math.round(performance.now() - t)); return whole(it);
  }, 30000);
  const again = urgent((signal, save) => maker.again(save.r, save.r.garment ? { size: 512, signal } : { signal }).then(whole), 90000);
  async function remake(save) {
    if (!save || !save.r) return null; const had = rcat.byId.get('new:' + hash(save.r)); if (had) return had;
    try { return await again(save); } catch (e) { console.warn('new clothes', e); return null; }
  }
  // 2: somebody waits for a piece, 1: one is being made in the background, 0: nothing. The page draws less meanwhile
  // (`mayDraw` in wip.js), because without a fast graphics card its own drawing leaves the maker no turn
  const working = () => off ? 0 : now > 0 ? 2 : maker && run && W && W.on() && W.waiting() < WAIT && !document.hidden ? 1 : 0;
  // ---------- while the catalogue is on screen ----------
  let W = null;
  function look() {
    if (!W || off || now) return; if (!starting && W.up()) start().catch(() => {});      // ready before New is pressed
    const go = !document.hidden && W.on() && W.waiting() < WAIT;
    if (!run) { if (!go) return; const mine = run = { pause() {}, resume() {}, cancel() {} };
      start().then(m => { if (run !== mine || now) { if (run === mine) run = null; return; } let t = performance.now(); run = m.start({ want: 1e6, garments: true, every: 2, size: 512, onItem: async it => { times.push(Math.round(performance.now() - t)); try { W.show(await whole(it)); } catch (e) { console.warn('new clothes', e); } t = performance.now(); look(); }, onError: e => console.warn('new clothes', e) }); look(); }).catch(() => {}); return; }
    go ? run.resume() : run.pause();
    if (maker) W.on() ? maker.resume() : maker.pause();       // off screen it stops at once, also in the middle of a piece
  }
  function watch(w) { W = w; setInterval(look, 700); document.addEventListener('visibilitychange', look); }
  return { working, make, remake, watch, look, times, get off() { return off; }, get maker() { return maker; } };
}
