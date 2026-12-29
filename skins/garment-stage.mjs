import {randomClothes,CAMOS} from './feed/clothes.js';
import {makeGarmentLayer,TOPS,BOTTOMS} from './feed/outfit.js';
import {faces,toLch} from './experimental/heads/core.js';
import {shift,mix,light} from './experimental/heads/color.js';
export const TOP_PARTS=['body','armR','armL'],BOTTOM_PARTS=['legR','legL'];
export const cnv=(n)=>Object.assign(document.createElement('canvas'),{width:n,height:n});
export const ctx=c=>c.getContext('2d',{willReadFrequently:true});
export const rgba=c=>ctx(c).getImageData(0,0,c.width,c.height).data;
export function copy(c){if(!c)return null;const out=cnv(c.width);ctx(out).drawImage(c,0,0);return out}
export function fromRGBA(r,n){const c=cnv(n);ctx(c).putImageData(new ImageData(new Uint8ClampedArray(r),n,n),0,0);return c}
export function readFaces(c,parts,layers=[0]){if(!c)return[];const a=rgba(c),S=c.width/64,r=[];for(const p of parts)for(const l of layers)for(const [f,[u,v,w,h]] of Object.entries(faces(p,l,false)))for(let y=v*S;y<(v+h)*S;y++)for(let x=u*S;x<(u+w)*S;x++){const i=(y*c.width+x)*4;if(a[i+3]>127)r.push([a[i],a[i+1],a[i+2]])}return r}
const hex=a=>'#'+a.map(v=>Math.round(v).toString(16).padStart(2,'0')).join(''),dist=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]));
const arr=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
export function signature(c,part){
 const px=readFaces(c,part==='shirt'?TOP_PARTS:BOTTOM_PARTS);if(px.length<8)return null;
 const bins=new Map();let hash=2166136261;
 for(const p of px){const key=p.map(n=>n>>4).join(',');const b=bins.get(key)||[0,0,0,0];b[0]++;for(let i=0;i<3;i++)b[i+1]+=p[i];bins.set(key,b);for(const n of p){hash=Math.imul(hash^n,16777619)}}
 const groups=[...bins.values()].sort((a,b)=>b[0]-a[0]).map(b=>({count:b[0],rgb:b.slice(1).map(v=>v/b[0])}));
 // Measure the actual front of the garment, separately from sleeves and footwear.
 // Global sorting over a UV sheet makes white sleeves outweigh a blue jacket body.
 const raw=rgba(c),S=c.width/64;
 const region=(parts,y0=0,y1=1)=>{const out=[];for(const p of parts){const [u,v,w,h]=faces(p,0,false).F;for(let y=Math.floor(v*S+h*S*y0);y<Math.floor(v*S+h*S*y1);y++)for(let x=u*S;x<(u+w)*S;x++){const i=(y*c.width+x)*4;if(raw[i+3]>127)out.push([raw[i],raw[i+1],raw[i+2]])}}return out};
 const cluster=ps=>{const z=new Map();for(const p of ps){const k=p.map(n=>n>>4).join(','),q=z.get(k)||[0,0,0,0];q[0]++;for(let j=0;j<3;j++)q[j+1]+=p[j];z.set(k,q)}return [...z.values()].sort((a,b)=>b[0]-a[0]).map(b=>({count:b[0],rgb:b.slice(1).map(v=>v/b[0])}));};
 const mainPx=region(part==='shirt'?['body']:BOTTOM_PARTS,.12,.76),main=cluster(mainPx),limb=cluster(region(part==='shirt'?['armR','armL']:BOTTOM_PARTS,part==='shirt'?.12:.81,part==='shirt'?.78:1));
 const primary=main[0]?.rgb||groups[0].rgb,sleeve=limb[0]?.rgb||primary;
 const other=groups.find(b=>dist(b.rgb,primary)>46&&dist(b.rgb,sleeve)>40)?.rgb||groups.find(b=>dist(b.rgb,primary)>46)?.rgb||arr(shift(hex(primary),light(hex(primary))>.48?-.14:.14));
 const third=groups.find(b=>dist(b.rgb,primary)>55&&dist(b.rgb,other)>45&&dist(b.rgb,sleeve)>40)?.rgb||arr(mix(hex(primary),hex(other),.45));
 let earth=0,muted=0,olive=0,tan=0,gray=0;
 for(const g of groups){const [r,gg,b]=g.rgb,L=Math.max(r,gg,b),d=L-Math.min(r,gg,b);const isOlive=gg>=b*1.07&&r>=b*.96&&gg>=r*.65&&gg<r*1.55&&d<110&&gg>35&&gg<205;const isTan=r>=gg*.99&&gg>=b*1.12&&d<115&&r>70&&r<241;const isGray=d<30&&L>29&&L<218;if(isOlive||isTan||isGray)earth+=g.count;if(d<80)muted+=g.count;if(isOlive)olive+=g.count;if(isTan)tan+=g.count;if(isGray)gray+=g.count;}
 const n=px.length,military=muted/n>.62&&earth/n>.55&&((olive+tan)/n>.20||gray/n>.60);
 const a=hex(primary),b=hex(other),cc=hex(third),dark=shift(a,-.22),bright=shift(a,.18),ink=light(a)>.48?'#26262c':'#f2f0ea';
 const arm=part==='shirt'?readFaces(c,['armR','armL']).length/(2*(4*4*2+4*12*4)*(c.width/64)**2):1;
 return {primary:a,secondary:b,accent:cc,dark,bright,ink,hash:(hash>>>0).toString(16),military,armCoverage:clamp(arm,0,1),variety:groups.filter(x=>x.count/n>.035).length,sleeve:hex(sleeve),trim:hex(other),mainUniform:mainPx.length>0&&main.filter(g=>dist(g.rgb,primary)<45).reduce((z,g)=>z+g.count,0)/mainPx.length>.65,colors:[a,hex(sleeve),b,cc],sampleCount:n}
}
const TOP_LIST={short:['tee','polo','raglan','tank','jersey'],long:['varsity','hoodie','bomber','flannel','denim','longtee','sweater','track','blazer'],mil:['field','infantry','parka','officer','flight']};
const BOT_LIST={street:['jeans','cargo','joggers','track','slacks','leggings','shorts'],mil:['fatigues','uniform']};
function nearestCamo(p){return Object.entries(CAMOS).map(([name,cs])=>[name,cs,Math.min(...cs.slice(0,3).map(c=>dist(arr(c),arr(p.primary))))]).sort((a,b)=>a[2]-b[2])[0]}
function chooseOpts(part,sig,i,round,used){
 const wantMil=sig.military&&(i===0||i===2);const set=wantMil?'military':'street';
 let allowed=part==='shirt'?(wantMil?TOP_LIST.mil:sig.armCoverage<.62?TOP_LIST.short:TOP_LIST.long):(wantMil?BOT_LIST.mil:BOT_LIST.street);
 const contrast=dist(arr(sig.primary),arr(sig.sleeve));
 let preferred=part==='shirt'&&!wantMil&&sig.armCoverage>=.62&&contrast>70?['varsity','bomber','hoodie'][(i+round)%3]:null;
 let found=null,alternate=null;
 for(let j=0;j<110;j++){const seed='capture-'+part+'-'+sig.hash+'-'+round+'-'+i+'-'+j,opt=randomClothes(seed,{set,wild:0}),kind=part==='shirt'?opt.top.kind:opt.bottom.kind;
  if(!found)found={opt,seed,kind,set};
  if(!used.has(kind)&&allowed.includes(kind)){alternate||={opt,seed,kind,set};if(!preferred||preferred===kind){found={opt,seed,kind,set};break}}
  if(j===109&&alternate)found=alternate;
 }
 const o=found.opt,P=sig;
 // Only roles, never artwork or body/identity information. The exact procedural draw engine creates the details.
 const cam=nearestCamo(P)[1],mil=wantMil;
 const C={...o.top.C,body:P.primary,sleeve:P.sleeve,rib:dist(arr(P.primary),arr(P.trim))>65?P.trim:P.dark,p2:P.secondary,p3:P.accent,ink:P.ink,tee:P.bright,cord:P.bright,zip:P.ink,leather:P.dark};
 const B={...o.bottom.C,pants:P.primary,side:P.secondary,p2:P.secondary,p3:P.accent,stitch:P.bright};
 if(mil){Object.assign(C,{camoA:P.primary,camoB:P.secondary,camoC:P.accent,camoD:P.dark,tan:mix(P.primary,cam[4],.45),tan2:P.dark,olive:P.primary,green:shift(P.primary,-.05),strapm:P.dark,dark:P.dark,glove:P.dark});Object.assign(B,{camoA:C.camoA,camoB:C.camoB,camoC:C.camoC,camoD:C.camoD,tan:C.tan,dark:C.dark});}
 o.top.C=C;o.bottom.C=B;o.shoes.C={...o.shoes.C,shoe:part==='pants'?P.sleeve:P.dark,sole:shift(P.sleeve,-.13),lace:P.bright,sock:P.dark};
 o.top.front='none';o.top.back='none';o.top.mark='none';o.top.arm='none';o.top.tail=0;o.bottom.patch='none';o.extra={...o.extra,gloves:'none'};
 if(P.variety<3||P.mainUniform&&!mil){o.top.pat='plain';o.bottom.pat='plain';}
 found.opt=o;used.add(found.kind);
 return found
}
export function candidates(part,source,round=0){
 const sig=signature(source,part);if(!sig)return{signature:null,choices:[]};
 const choices=[],used=new Set();
 for(let i=0;i<3;i++){const f=chooseOpts(part,sig,i,round,used),layers={};for(const n of [64,128]){const p=makeGarmentLayer(f.opt,part,{size:n,slim:false});layers[n]=fromRGBA(p.rgba,n)}
  const def=(part==='shirt'?TOPS:BOTTOMS)[f.kind];
  choices.push({id:f.seed,kind:f.kind,set:f.set,title:def?.name||f.kind,layers,generated:true,palette:sig.colors})
 }
 return{signature:sig,choices}
}
function drawPieces(target,src,parts,layers){if(!src)return;const S=target.width/64,g=ctx(target);g.imageSmoothingEnabled=false;for(const p of parts)for(const l of layers)for(const [u,v,w,h] of Object.values(faces(p,l,false)))g.drawImage(src,u*S,v*S,w*S,h*S,u*S,v*S,w*S,h*S)}
function hands(c,bare){const S=c.width/64,g=ctx(c);for(const p of ['armR','armL'])for(let l=0;l<2;l++)for(const [f,[u,v,w,h]] of Object.entries(faces(p,l,false))){if(f==='T')continue;const row=f==='D'?[u*S,v*S,w*S,h*S]:[u*S,(v+h-1)*S,w*S,S];g.clearRect(...row);if(l===0)g.drawImage(bare,...row,...row)}}
export function compose(capture,shirt,pants,n=128){
 // 'original' means use the captured processor result, not a reconstruction. Both-original fast path is exact.
 if(shirt==='original'&&pants==='original')return copy(capture.original[n]);
 const c=copy(capture.bare[n]);
 const top=shirt==='original'?capture.top?.[n]:shirt?.layers?.[n],bottom=pants==='original'?capture.bottom?.[n]:pants?.layers?.[n];
 if(pants==='original'&&capture.under)drawPieces(c,bottom,TOP_PARTS,[0]);
 drawPieces(c,top,TOP_PARTS,shirt==='original'?[0]:[0,1]);
 drawPieces(c,bottom,BOTTOM_PARTS,pants==='original'?[0]:[0,1]);
 hands(c,capture.bare[n]);return c
}
export function slim(src){
 // Byte-for-byte geometry mapping from current /skins/index.html, slim(src), unchanged.
 const S=src.width/64,c=copy(src),g=ctx(c);g.imageSmoothingEnabled=false;
 [[40,16],[40,32],[32,48],[48,48]].forEach(p=>{const[u,v]=p;g.clearRect(u*S,v*S,16*S,16*S);
 [[4,0,4,4,4,3],[8,0,4,4,7,3],[0,4,4,12,0,4],[4,4,4,12,4,3],[8,4,4,12,7,4],[12,4,4,12,11,3]].forEach(f=>g.drawImage(src,(u+f[0])*S,(v+f[1])*S,f[2]*S,f[3]*S,(u+f[4])*S,(v+f[1])*S,f[5]*S,f[3]*S));});return c
}
