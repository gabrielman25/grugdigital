// Pair the two fitted pieces with the design that will actually be under them.
// Use the kit's own cuts, patterns, prints and material painter for every mesh.
import * as S from './studio.mjs';

const cut=(slot,key)=>S.kitList.find(g=>g.kind===slot&&g.base[slot]===key)?.name;
const prints=new Set([...Object.keys(S.Kit3D.ART),...S.Kit3D.PATCHES,
  'leg-strip-icons','sleeve-band-stripes','leg-strip-grug','cave-art','cave-words']);
const kimiland={
  'kimi track jacket':'TrackJacket','kimi zip hoodie':'Hoodie','kimi hoodie':'Hoodie',
  'kimi panel tee':'TShirt','kimi raglan tee':'LongSleeveTee','kimi sweater':'Sweater',
  'kimi puffer vest':'PufferJacket','kimi varsity':'VarsityJacket','kimi tee':'TShirt',
  'kimi track pants':'Joggers','kimi baggy jeans':'Jeans','kimi tennis skirt':'Skirt',
  'kimi parachute pants':'Joggers','kimi cargo pants':'CargoPants'
};
function uniform({mrole:r}){
  if(['parade','officer'].includes(r))return ['Blazer','Chinos','plain'];
  if(['deck','recruit','groundcrew'].includes(r))return ['Polo','CargoPants','plain'];
  if(['pilot','jetpilot','tanker'].includes(r))return ['BikerJacket','CargoPants','plain'];
  if(['medic','trench','night'].includes(r))return ['BomberJacket','CargoPants','plain'];
  if(['snow','heavy','bombsuit'].includes(r))return ['PufferJacket','CargoPants','camo'];
  return ['BomberJacket','CargoPants','camo'];
}
function period({drole:r}){
  if(['dress','queen','lady'].includes(r))return ['Sweater','Skirt','plain'];
  if(['king','merchant'].includes(r))return ['Blazer','Chinos','plain'];
  if(['wizard','monk','rogue','archer'].includes(r))return ['Hoodie','LeatherPants','plain'];
  if(['blacksmith','villager','squire','jester'].includes(r))return ['LongSleeveTee','Chinos','plain'];
  return ['BikerJacket','LeatherPants','plain'];
}
// Native fitted wardrobe has no plate-armor or tactical-vest mesh. These are
// explicitly role-inspired matching jacket/trouser (or skirt) pairs, never
// advertised as 3D armor. Classic keeps the genuine native painted armor.
export function kimilandFitPair(d){
  if(!d?.kimilandTheme)return null;
  const [top,bottom,pattern]=d.kimilandTheme==='military'?uniform(d.p):period(d.p);
  const a=S.matchPiece(top,d,'top'),b=S.matchPiece(bottom,d,'bottom');
  Object.assign(a.p,{pat:pattern});Object.assign(b.p,{bpat:pattern});
  return {top:a,bottom:b};
}
// Military and Medieval store 'auto' on the template and have unrelated fallback
// t1/b1 values. Read the actual painted fabric on the front panels, skipping
// transparent pixels. Retain a second distinct swatch for trim and camo.
function swatches(canvas,slot){
  const x=canvas.getContext('2d');
  const panels=slot==='top'?[[231,74,128,128],[217,355,64,90],[308,355,64,90]]:
    [[217,355,64,91],[308,355,64,91],[231,154,128,48]];
  const bins=new Map();
  for(const rect of panels){
    const rgba=x.getImageData(...rect).data;
    for(let i=0;i<rgba.length;i+=8){
      if(rgba[i+3]<200)continue;
      const r=rgba[i],g=rgba[i+1],b=rgba[i+2];
      const k=(r>>5)*64+(g>>5)*8+(b>>5);
      const v=bins.get(k)||[0,0,0,0];v[0]+=r;v[1]+=g;v[2]+=b;v[3]++;
      bins.set(k,v);
    }
  }
  const rgb=[...bins.values()].sort((a,b)=>b[3]-a[3]).map(v=>v.slice(0,3).map(i=>Math.round(i/v[3])));
  if(!rgb.length)return ['charcoal','ink'];
  const main=rgb[0],trim=rgb.find(v=>v.some((c,i)=>Math.abs(c-main[i])>43))||rgb[1]||main;
  return [main,trim].map(v=>'#'+v.map(c=>c.toString(16).padStart(2,'0')).join(''));
}
function nativePiece(d,slot){
  const p={...S.Kit3D.DEF,...d.p};
  const name=cut(slot,p[slot])||cut(slot,S.Kit3D.DEF[slot]);
  const item=S.resolvePiece({name});
  for(const key of Object.keys(S.Kit3D.DEF)){
    if(key==='pics'||key==='top'||key==='bottom')continue;
    item.p[key]=p[key];
  }
  // The PSX and 3D libraries use different prefixes for the same Grug prints.
  // Only reference the kit's available artwork. Original PNGs remain intact.
  item.p.pics=(p.pics||[]).map(v=>({...v,img:String(v.img).split('/').pop()}))
    .filter(v=>prints.has(v.img));
  item.p.decals=0;
  return item;
}
async function fitted(d,slot){
  const themed=kimilandFitPair(d);if(themed)return themed[slot];
  if(d.line==='kimiland'){
    const name=kimiland[d.p[slot]]||(slot==='top'?'TShirt':'Jeans');
    return S.matchPiece(name,d,slot);
  }
  if(d.line==='grug'||d.line==='street')return nativePiece(d,slot);
  const [top,bottom,pattern]=d.line==='mil'?uniform(d.p):d.line==='med'?period(d.p):['TShirt','Jeans','plain'];
  const pair=await S.classicPair(d);
  const [color,trim]=swatches(slot==='top'?pair.shirt:pair.pants,slot);
  const item=S.resolvePiece({name:slot==='top'?top:bottom});
  Object.assign(item.p,{t1:color,t2:trim,t3:trim,t4:color,b1:color,b2:trim,
    pat:pattern,bpat:pattern,wash:0,wear:0,decals:0,pics:[],stripe:0,rips:0});
  return item;
}
export async function fitPair(out,match){
  const a=match(out.shirt),b=match(out.pants);
  const top=a?.top||await fitted(out.shirt,'top');
  const bottom=b?.bottom||await fitted(out.pants,'bottom');
  return {top,bottom};
}
