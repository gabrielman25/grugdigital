// A whole skin from one plain settings object. No page code here.
import { Skin } from '../experimental/heads/core.js'; import { INKS } from '../experimental/heads/prints.js'; import { TOPS } from './tops.js'; import { BOTTOMS, SHOES, SOCKS, drawShoes } from './bottoms.js'; import { both, all } from './kit.js';
import { drawHead, drawNeck, HEAD, NECK } from '../experimental/heads/head/index.js'; import { shift, light, mix } from '../experimental/heads/color.js';
export { TOPS, BOTTOMS, SHOES, SOCKS };
export const GLOVES = { none: 'None', short: 'Gloves', long: 'Long gloves', open: 'Fingerless', bands: 'Wristbands', watch: 'Watch' };
const TOP = { body: '#9ae02e', sleeve: '#f2f0ea', rib: '#26262c', tee: '#f2f0ea', p2: '#5a2be0', p3: '#f8d12f', ink: '#26262c', white: '#f6f4ee', metal: '#d5dbe4', zip: '#c9ced6', stitch: '#e0a54a', cord: '#fbf3e2', fur: '#eeeae2', tie: '#c22f35', gold: '#f0b23a', leather: '#7a4e2e', cream: '#d8cfb8', cape: '#2f55ac', spot: '#2b2830', robe: '#b92540', gem: '#27b394', gem2: '#d42f45', mail: '#8a919d', olive: '#8c9350', green: '#4f7c38', camoA: '#7aa04c', camoB: '#a98f57', camoC: '#4d7336', camoD: '#3d4a34', tan: '#b6935a', tan2: '#8e6b42', dark: '#464b55', glove: '#805c37', badge: '#f0912d', strapm: '#4a4f45' };
const BOT = { pants: '#3e64a6', side: '#97e02c', stitch: '#e0a54a', p2: '#26262c', p3: '#f2f0ea', metal: '#eab02e', white: '#f8f7f2', gold: '#f0b23a', leather: '#7a4e2e' }, KEEP = ['robe', 'cape', 'fur', 'spot', 'cream', 'gold', 'leather', 'camoA', 'camoB', 'camoC', 'camoD', 'tan', 'dark'];
const SHOE = { shoe: '#f2f0ea', sole: '#f1efe9', lace: '#f8f7f2', sock: '#f3f2ee', sock2: '#97e02c' };
export const BLANK = { top: { kind: 'tee', pat: 'plain', psize: 1, seed: 1, front: 'none', back: 'none', num: 7, mark: 'none', arm: 'none', neck: '', open: 0, sleeve: 0, tail: 0, C: {} }, bottom: { kind: 'jeans', pat: 'plain', psize: 1, seed: 1, len: 0, patch: 'none', C: {} }, shoes: { kind: 'sneaker', h: 0, sock: 'crew', C: {} }, extra: { gloves: 'none', gloveC: '#26262c', gloveC2: '#f2f0ea' }, head: HEAD, neck: NECK, shade: 1, folds: 2 };
export const fill = o => ({ ...BLANK, ...o, top: { ...BLANK.top, ...o.top }, bottom: { ...BLANK.bottom, ...o.bottom }, shoes: { ...BLANK.shoes, ...o.shoes }, extra: { ...BLANK.extra, ...o.extra }, head: { ...HEAD, ...o.head }, neck: { ...NECK, ...o.neck } });
function hands(s, x) {
  if (!x.gloves || x.gloves === 'none') return; const S = s.S, H = 12 * S, k = x.gloves; s.mats({ glv: x.gloveC, glv2: x.gloveC2 });
  both(q => { const a = s.limb('arm', q); if (k === 'watch') { if (q === 'R') return; return s.with('over', () => { if (S === 1) { a.ring.rect(0, 9, a.ring.w, 1, 'glv', 0); a.O.set(1, 9, 'glv2', 1).set(2, 9, 'glv2', 0); } else { a.ring.rect(0, 18, a.ring.w, 2, 'glv', (X, y) => y === 18 ? 0 : -1); a.O.rect(2, 17, 4, 4, 'glv', -1).rect(3, 18, 2, 2, 'glv2', (X, y) => y === 18 ? 1 : 0); } }); }
    if (k === 'bands') return s.with('over', () => a.ring.rect(0, 8 * S + (S - 1), a.ring.w, S === 1 ? 1 : 4, 'glv', (X, y) => S === 1 ? 0 : y === 17 ? 1 : y === 20 ? -1 : 0) && (S === 2 ? a.ring.rect(0, 18, a.ring.w, 1, 'glv2', 0) : 0));
    const from = { short: S === 1 ? 9 : 19, long: 7 * S, open: S === 1 ? 9 : 18 }[k], to = k === 'open' ? H - S * 1 : H, cuff = S === 1 ? 1 : 2;
    a.ring.rect(0, from, a.ring.w, to - from, 'glv', 0); a.ring.shade(0, from, a.ring.w, 1, 1); if (S === 2) { a.ring.shade(0, from + 2, a.ring.w, 1, -1); if (k !== 'open') a.ring.shade(0, H - 1, a.ring.w, 1, -1); } a.I.shade(0, from, S, to - from, -1); if (k !== 'open') a.D.fill('glv', -1); else a.ring.shade(0, to, a.ring.w, 1, -1);
    s.lift('arm' + q, (f, X, y) => 'RFLB'.includes(f) && y >= from && y < from + cuff); });
}
// names of the colours that can be seen on the finished skin
const seen = (s, names) => { const on = new Uint8Array(256); for (const m of s.m) on[m] = 1; return Object.keys(names).filter(k => on[names[k]]); };
// settings in, finished skin out. size 64 (Java) or 128 (Bedrock), slim = thin arms
export function makeSkin(o0, { size = 64, slim = false } = {}) {
  const o = fill(o0), s = new Skin(size / 64, slim), T = TOPS[o.top.kind] || TOPS.tee, B = BOTTOMS[o.bottom.kind] || BOTTOMS.jeans; s.shade = o.shade; s.folds = o.folds; const t = { ...TOP, ...o.top.C };
  s.mats({ skin: o.head.skin }); for (const k in INKS) s.mat('k' + k, INKS[k]); if (o.top.C.orange) s.mat('kO', o.top.C.orange); s.mats(t); s.mats({ ...BOT, ...Object.fromEntries(KEEP.map(k => [k, t[k]])), ...o.bottom.C, ...SHOE, ...o.shoes.C });
  const e = B.draw(s, o.bottom); drawShoes(s, o.shoes, e, B.tuck || B.short); const bottom = { ...s.names }; s.mats(t); T.draw(s, o.top); const top = { ...s.names }; hands(s, o.extra); const extra = { ...s.names };
  drawHead(s, o.head); const head = { ...s.names }; drawNeck(s, o.head, o.neck); const own = (a, b) => Object.fromEntries(Object.entries(a).filter(([k, i]) => b[k] !== i)); s.used = () => ({ bottom: seen(s, bottom), top: seen(s, own(top, bottom)), extra: seen(s, own(extra, top)), head: seen(s, own(head, extra)), neck: seen(s, own(s.names, head)) }); return s;
}


// Private candidate: expose the existing wardrobe's individual clothing raster without a new generator.
// All materials, drawing functions, palette defaults and UV methods above are reused.
// A transparent material mask preserves the captured body where the garment leaves skin bare.
export function makeGarmentLayer(o0, part, {size=128, slim=false}={}) {
  const o=fill(o0),s=new Skin(size/64,slim),T=TOPS[o.top.kind]||TOPS.tee,B=BOTTOMS[o.bottom.kind]||BOTTOMS.jeans;
  s.shade=o.shade;s.folds=o.folds;const t={...TOP,...o.top.C};
  s.mats({skin:o.head.skin});const skin=s.names.skin;
  for(const k in INKS)s.mat('k'+k,INKS[k]);if(o.top.C.orange)s.mat('kO',o.top.C.orange);
  s.mats(t);s.mats({...BOT,...Object.fromEntries(KEEP.map(k=>[k,t[k]])),...o.bottom.C,...SHOE,...o.shoes.C});
  if(part==='shirt'){s.mats(t);T.draw(s,o.top);}
  else if(part==='pants'){const e=B.draw(s,o.bottom);drawShoes(s,o.shoes,e,B.tuck||B.short);}
  else throw new Error('Unknown garment');
  const rgba=s.rgba();for(let i=0;i<s.m.length;i++)if(s.m[i]===skin){rgba[i*4]=rgba[i*4+1]=rgba[i*4+2]=rgba[i*4+3]=0;}
  return {size,rgba};
}

