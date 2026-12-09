/* ===== Packs for itch.io: GrugStudio.pack (both studios) =====
   The owner's agents make characters to sell as itch.io asset packs, and a pack page needs a cover, GIFs and
   screenshots. Taking those by hand costs an agent a lot of screenshots, so the studio makes them:

     GrugStudio.pack.sheet()                      one picture of the character from four sides (a data URL): look at it instead of four screenshots
     await GrugStudio.pack.add({ spendPearls })   put the character as it stands in the pack: a turn of 16 pictures and its .glb
                                                  (the .glb follows downloadR6's rules and price; { glb: false } takes the pictures only)
     GrugStudio.pack.list() · remove(i) · clear()
     await GrugStudio.pack.kit({ title, free, tags, blurb })   downloads <slug>-itch-kit.zip: the cover, the GIFs, the screenshots,
                                                               the upload zips and the page's words (GrugItchMedia.kit, /static/itch-media.js)

   The pack lives in the page: it is gone on a reload, so make every character in one visit. The pictures are drawn by the
   renderer that takes a saved character's picture (renderThumb), with the Clothing pieces on. Not inside the Grug Studio game. */
(() => {
'use strict';
if (/[?&]embed\b/.test(location.search)) return;
const S = window.GrugStudio; if (!S || typeof renderThumb !== 'function' || typeof GLR === 'undefined') return;
const $q = s => document.querySelector(s), T = 16, chars = [];
const media = () => window.GrugItchMedia ? Promise.resolve(GrugItchMedia) : new Promise((ok, no) => { const s = document.createElement('script'); s.src = '/static/itch-media.js'; s.onload = () => ok(window.GrugItchMedia); s.onerror = () => no(new Error('could not load /static/itch-media.js')); document.head.appendChild(s); });
// the character from each of these angles, on a clear background
function shots(yaws, size) {
  renderThumb();   // makes sure the picture renderer exists and wears the current body
  const r = thumbR, gl = r.gl, rgb = hexRgb($q('#skin').value), comp = composites(state.shirt, state.pants, rgb, { shirt: true, pants: true });
  const tx = { upper: r.tex(comp.upper), legs: r.tex(comp.legs), head: r.tex(state.head ? state.head.open : headTex(rgb)), tint: [1, 1, 1], skin: rgb.map(v => v/255) };
  const P = m4persp(30*D2R, 1, 0.1, 100), out = [], wear = window.GrugAcc && GrugAcc.shoot ? GrugAcc.shoot : f => f();
  for (const yaw of yaws) {
    gl.viewport(0, 0, 480, 480); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    const mv = m4mul(m4T(0, 0, -13), m4mul(m4RX(0.14), m4mul(m4RY(yaw), m4T(0, -2.85, 0))));
    wear(() => r.drawChar(mv, P, tx));
    const c = cnv(size, size), x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(thumbC, 0, 0, size, size); out.push(c);
  }
  [tx.upper, tx.legs, tx.head].forEach(t => gl.deleteTexture(t));
  return out;
}
const turn = () => shots(Array.from({ length: T }, (_, f) => -0.5 + f/T*Math.PI*2), 256);
function sheet() {
  const v = shots([0, -0.75, -Math.PI/2, Math.PI], 320), c = cnv(1280, 320), x = c.getContext('2d'); x.fillStyle = '#d9dde3'; x.fillRect(0, 0, 1280, 320); v.forEach((s, i) => x.drawImage(s, i*320, 0)); return c.toDataURL('image/png');
}
const bytes = b64 => { const s = atob(b64), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return u; };
async function add(o) {
  o = o || {}; const name = (S.get().name || 'Character').trim() || 'Character';
  let glb = null; if (o.glb !== false) glb = bytes(await S.r6Base64(o));   // refuses without a painted outfit or the person's yes to the price, as downloadR6 does
  const rec = { name, frames: turn(), glb, look: S.get() }, at = chars.findIndex(c => c.name === name);
  if (at >= 0) chars[at] = rec; else chars.push(rec);
  return list();
}
const list = () => chars.map((c, i) => ({ i, name: c.name, glb: !!c.glb }));
async function kit(o) {
  o = o || {}; if (!chars.length) throw new Error('The pack is empty. Make a character, then await GrugStudio.pack.add({ spendPearls: true }) (ask the person about the Pearls first).');
  const M = await media(), withFile = chars.filter(c => c.glb), title = o.title || 'Blocky characters';
  const readme = `${title}\n${chars.length} blocky characters as .glb files, by Grug Digital (https://grugdigital.com).\n\nEach one is a rigged Roblox R6 character: HumanoidRootPart, Torso, Head, Right Arm, Left Arm, Right Leg, Left Leg, with\nits hair, face and clothes, and any accessories as their own meshes under the Head and Torso. 1 unit = 1 stud.\nMade in the Grug Avatar Studio, https://grugdigital.com/character/.\n\nUse them in your own games, free or sold. Don't resell the files on their own.\n\n${chars.map(c => c.name + '.glb').join('\n')}\n`;
  const k = await M.kit({ title, slug: o.slug, what: 'characters', items: chars.map(c => ({ name: c.name, frames: c.frames })), models: withFile.length === chars.length ? chars.map(c => ({ name: c.name.replace(/[^\w -]+/g, '').trim() + '.glb', data: c.glb })) : [],
    extra: [{ name: 'README.txt', data: readme }], free: o.free == null ? Math.min(2, chars.length) : o.free, price: o.price, tags: o.tags || ['characters', 'low-poly', '3d', 'roblox', 'blocky', 'npc', 'asset-pack', 'rigged'],
    blurb: o.blurb || `${chars.length} blocky characters for your game, each a rigged R6 model with 3D hair, a face and painted clothes.`,
    bullets: o.bullets || [`${chars.length} characters as rigged .glb files (Roblox R6: six parts on joints)`, '3D hair, a painted face and outfit, accessories as separate meshes', 'Use them in your own games, free or sold'] });
  if (o.download !== false) k.download(); last = k;
  return { file: k.slug + '-itch-kit.zip', downloaded: o.download !== false, files: k.list, note: withFile.length === chars.length ? undefined : 'Some characters have no .glb (added with { glb: false }), so there are no upload zips: pictures and page words only.' };
}
let last = null;
S.pack = { add, list, remove: i => { chars.splice(i, 1); return list(); }, clear: () => { chars.length = 0; return []; }, kit, sheet,
  gif: async () => { const M = await media(), f = turn().map(c => { const o = cnv(256, 256), x = o.getContext('2d'); x.fillStyle = '#4fa8ff'; x.fillRect(0, 0, 256, 256); x.drawImage(c, 0, 0); return o; }); return M.gif(f, { delay: 70 }); },
  lastKit: () => last,
  help: 'One picture from four sides: GrugStudio.pack.sheet(). A pack for itch.io: await GrugStudio.pack.add({ spendPearls: true }) after each finished character (same price and rules as downloadR6; { glb: false } for pictures only), then await GrugStudio.pack.kit({ title, free, tags, blurb }) downloads <slug>-itch-kit.zip (cover.gif, cover.png, all.gif, screenshots, upload zips, page.md).' };
})();
