import * as S from './studio.mjs';
import { fitPair, kimilandFitPair } from './outfit.mjs';
import { THEMES } from '../engines/roblox-face.mjs';
export const types={classic:['shirt','Classic','#2f4be0'],wear:['clothes_hanger','3D wear','#4fd8c4'],hair:['hair','Hair','#ef5023'],face:['smiley_face','Faces','#9be338'],body:['person_body','Body','#6c00ff'],gear:['glasses','Gear','#ff8fc2'],pose:['person_jump','Pose','#ffc833']};
export const slots={classic:['Sets','Shirts','Pants'],wear:['Tops','Bottoms'],hair:['Styles','Fringe','Extras'],face:['Classic','Drawn','Custom']};
export const themes=Object.keys(THEMES);
const special=[
  ['kimi-velour-set','Hoodie','Joggers',14,'#603427','Tess'],
  ['kimi-sky-rush','TrackJacket','Joggers',18,'#241d2c','Odo the Merchant'],
  ['kimi-letterman','VarsityJacket','Jeans',8,'#46271b','Greta the Farmer'],
  ['kimi-cargo-pop','BomberJacket','CargoPants',16,'#ffe0a4','Zoe'],
  ['kimi-argyle','Sweater','Skirt',5,'#c25542','Cleo'],
  ['kimi-star-vest','DenimJacket','Jeans',19,'#211e29','Sister Wren'],
  ['kimi-track-star','TShirt','SportShorts',15,'#673929','Cass'],
  ['kimi-center-court','Polo','Skirt',12,'#45241b','Greta the Farmer'],
  ['kimi-respawn','PufferJacket','Jeans',10,'#ef89af','Mira the Innkeeper']
];
export const previewSet=special.map(a=>a[0]);
export const preset=id=>S.catalog.find(x=>x.id===id);
export const pieceName=name=>S.kitList.find(g=>g.name===name)?.title||'3D clothing';
export const cap=w=>String(w||'').slice(0,1).toUpperCase()+String(w||'').slice(1);
export const lineTitle=d=>S.lines[d?.line]||'Custom';
export const outfitName=d=>d?.name?cap(d.name):d?.line?'Mix '+String(d.seed||'').slice(-4):'Your design';
export const hairName=d=>d===null?'No hair':S.Hair.STYLES[d?.style]?.name||'Custom hair';
export const faceName=d=>d?.illustrated|| (d?.png?'My face':d?.family==='classic'?'Classic '+String(d.seed||'').slice(-3):cap(d?.theme)||'Studio face');
export const defaultFilters=()=>({classic:{slot:0,line:'all'},wear:{slot:0,shape:'all'},hair:{slot:0},face:{slot:0,theme:'all'}});
const look=(id,rig='R6')=>{
  const d=preset(id);
  return {rig,name:'',skin:'#eab892',head:0,headSize:1.08,shirt:d,pants:d,
    top:null,bottom:null,face:{illustrated:'Cleo'},width:192,
    hair:S.makeHair(10,'#492d20','#ff8fc2','tips')};
};
export function match(d){
  const themed=kimilandFitPair(d);if(themed)return themed;
  const a=special.find(a=>a[0]===d?.id);if(!a)return;
  const [id,top,bottom]=a;
  return {top:{...S.matchPiece(top,d,'top'),ready:id+'-top'},bottom:{...S.matchPiece(bottom,d,'bottom'),ready:id+'-bottom'}};
}
export function coordinated(i,rig='R6',wear=true){
  const [id,,,hair,color,illustrated]=special[i%special.length],r=look(id,rig),d=r.shirt;
  r.skin=['#ffcc99','#cc8e69','#a05f35','#ffe1bd','#eab892','#694028','#cc8e69','#a05f35','#ffcc99'][i%special.length];
  r.hair=S.makeHair(hair,color,S.palette[i%2?'sky':'pink'],['tips','streaks','none','roots'][i%4]);
  r.face={illustrated};r.width=192;
  if(wear)Object.assign(r,match(d));
  return r;
}
export function start(){
  const r=coordinated(1,'R6',false);
  r.name=GrugStudio.get().name||'Sky';
  return r;
}
const helpNames=['Velour','Sky','Letterman','Cargo','Argyle','Star','Track','Center','Respawn'];
export function ordinal(n){return String(n+1).padStart(2,'0')}
export function seedList(seed){
  const a=S.dice(seed);
  return ()=>a(1000000000);
}
function wardrobe(line){
  const start=S.starters.map(preset).filter(Boolean);
  const rest=S.catalog.filter(d=>!S.starters.includes(d.id));
  if(line!=='all')return start.concat(rest).filter(x=>x.line===line);
  const first=['kimi-sky-rush','grug-works-in-my-cave','kimi-velour-set','street-mix-1','kimi-letterman','grug-bomber','med-knight','street-mix-7','grug-keyboard','mil-medic','kimi-argyle','street-mix-6','kimi-track-star','grug-layers','mil-infantry','med-archer'];
  return [...first.map(preset),...start.filter(d=>!first.includes(d.id)),...rest];
}
export function listing(type,filter,r,base){
  const f={...filter},faces=f.slot===0?'classic':'drawn',hair=r.hair||S.Hair.fresh();
  const drawings=type==='face'&&f.slot===0?[...new Set(['Cleo','Ben','Tess','Odo the Merchant','Sister Wren','Yara','Mira the Innkeeper','Hollis',...Object.keys(S.illustrated)])]:[];
  const items=type==='classic'?wardrobe(f.line):type==='wear'?
    S.pieces.map((p,i)=>({...S.resolvePiece(p),at:i})).filter(p=>S.isSlot(p,f.slot?'bottom':'top')&&(f.shape==='all'||p.name===f.shape)).sort((a,b)=>a.i-b.i):[];
  const pool=type==='wear'?S.kitList.filter(d=>d.kind===(f.slot?'bottom':'top')&&(f.shape==='all'||d.name===f.shape)):[];
  const slot=type==='classic'?['set','shirt','pants'][f.slot]:type==='wear'?['top','bottom'][f.slot]:type;
  const limit=type==='hair'&&f.slot===1?S.Hair.FRINGES.length:type==='hair'&&f.slot===2?S.Hair.EXTRAS.length:Infinity;
  async function item(n){
    const seed=(base+n*2719)%1000000079,random=S.dice(seed);
    let d,title,key,sub='';
    if(type==='classic'){
      d=items[n]||await S.roll(f.line==='all'||f.line==='fresh'?Object.keys(S.lines)[random(Object.keys(S.lines).length)]:f.line,seed);
      title=outfitName(d);key=d.id||d.line+'-'+d.seed;sub=lineTitle(d);
    }else if(type==='wear'){
      if(n<items.length)d=items[n];
      else{const g=pool[random(pool.length)];d={name:g.name,p:S.Kit3D.randomLook(g.name,seed,{})}}
      title=pieceName(d.name);key=d.name+'-'+(d.i??seed);sub=d.i!=null?'Style '+(d.i+1):'Mix '+n;
    }else if(type==='hair'){
      d=S.clone(hair);d.spec.on=true;
      if(f.slot===1){S.Hair.pickFringe(d,n);title=S.Hair.FRINGES[n].name}
      else if(f.slot===2){const extra=S.Hair.EXTRAS[n];S.Hair.toggleExtra(d,extra.id);title=extra.name}
      else if(n<S.Hair.STYLES.length){S.Hair.pickStyle(d,n);title=hairName(d)}
      else{S.Hair.random(d,null,seed);title='Mix '+(n-S.Hair.STYLES.length+1)}
      key=n;
    }else if(type==='face'){
      if(n<drawings.length)return {d:{illustrated:drawings[n]},title:drawings[n].split(' the ')[0],sub:'General 1',key:drawings[n],n};
      const s=n===0?(faces==='drawn'?8:45):seed;
      const theme=f.theme==='all'?(n===0?'sweet':undefined):f.theme;
      d=S.randomFace(s,{family:faces,theme});
      title=faces==='drawn'?cap(d.theme):S.CLASSIC.eyes[d.preset.eye.i];
      key=s;
    }
    return {d,title,sub,key,n};
  }
  const selected=({n,d},cur)=>{
    const eq=(a,b)=>a?.id||b?.id?a?.id===b?.id:!!a&&!!b&&a.line===b.line&&a.seed===b.seed;
    if(type==='classic')return slot==='set'?eq(cur.shirt,d)&&eq(cur.pants,d):eq(cur[slot],d);
    if(type==='wear')return cur[slot]?.name===d.name&&JSON.stringify(cur[slot].p)===JSON.stringify(d.p);
    if(type==='hair'){
      if(f.slot===1)return cur.hair?.fringe===n;
      if(f.slot===2)return !!cur.hair&&S.Hair.has(cur.hair.spec,S.Hair.EXTRAS[n].id);
      return cur.hair?.style===n||JSON.stringify(cur.hair)===JSON.stringify(d);
    }
    return JSON.stringify(cur.face)===JSON.stringify(d);
  };
  function choose(row,cur){
    const d=S.clone(row.d);
    if(type==='classic'){
      if(slot!=='pants'){cur.shirt=d;cur.top=null}
      if(slot!=='shirt'){cur.pants=d;cur.bottom=null}
    }else if(type==='wear')cur[slot]=selected(row,cur)?null:d;
    else if(type==='hair'){
      if(!cur.hair)cur.hair=S.Hair.fresh();
      if(f.slot===1)S.Hair.pickFringe(cur.hair,row.n);
      else if(f.slot===2)S.Hair.toggleExtra(cur.hair,S.Hair.EXTRAS[row.n].id);
      else if(row.n<S.Hair.STYLES.length)S.Hair.pickStyle(cur.hair,row.n);
      else cur.hair=d;
      cur.hair.spec.on=true;
    }else if(type==='face'){cur.face=d;cur.width=d.illustrated?192:144}
  }
  return {type,limit,slot,item,selected,choose};
}
export async function shuffle(r,seed,{locks={},line='all',style='mixed',index=0,randomOnly=false,collection=false,variation=0,start=0}={}){
  const a=S.dice(seed),one=list=>list[a(list.length)],out=S.clone(r);
  const lines=Object.keys(S.lines);
  const picked=line==='all'?(collection?lines[(start+index+variation)%lines.length]:one(lines)):line;
  const source=wardrobe(picked);
  const turn=(line==='all'?Math.floor(index/lines.length):index)+variation;
  const choice=collection?(turn>=source.length?null:source[(turn+start)%source.length]):one(source.filter(d=>S.starters.includes(d.id)));
  const d=locks.classic?r.shirt:randomOnly||!choice||(!collection&&a(4)===0)?await S.roll(picked,seed):choice;
  if(!locks.classic)out.shirt=out.pants=d;
  const set=S.clone(out.shirt);
  const coordinated=set.line==='kimiland';
  if(!locks.hair){
    const h=S.Hair.fresh();
    if(collection){
      // Keep the authored fringe of the collection styles so the face stays readable.
      const cuts=coordinated?special.map(s=>s[3]):[0,2,3,5,6,8,9,10,12,14,15,16,18,19];
      S.Hair.pickStyle(h,cuts[(start+index+variation*5)%cuts.length]);
      S.Hair.random(h,'color',seed);
    }else S.Hair.random(h,null,seed);
    if(coordinated){h.color=one(S.Hair.COLORS.slice(0,7));h.where=one(['tips','fringe','streaks','none']);h.color2=one([S.palette.pink,S.palette.sky,S.palette.lilac])}
    out.hair=h;
  }
  if(!locks.face){
    out.face={illustrated:one(Object.keys(S.illustrated))};
    out.width=192;
  }
  if(!locks.body){out.regions=undefined;out.skin=one(GrugStudio.options().skins.slice(0,6)).hex;out.head=one([0,0,1,2,3,5]);out.headSize=1.03+a(10)/100}
  if(!locks.wear){
    out.top=null;out.bottom=null;
    if(style==='both'||(style==='mixed'&&(collection?index%2!==0:a(3)>0))){
      Object.assign(out,await fitPair(out,match));
    }
  }
  return out;
}
