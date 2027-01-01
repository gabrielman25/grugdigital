// A pet split into limbs that move: every cell goes to one limb, and every limb turns around its own joint.
import {boxes} from './core.js'; import {SPECIES} from './model.js'; import {MAIN,BLACK,SHINE,IRIS,EYE,GLOW} from './core.js';
const LIDS=17,lum=h=>{const n=parseInt(h,16);return .3*(n>>16)+.59*((n>>8)&255)+.11*(n&255);},mix=(a,b,t)=>[0,2,4].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
const GAITS={cube:'trot',quad:'trot',tall:'trot',biped:'waddle',bird:'waddle',fish:'swim',crawl:'crawl',coil:'slither',blob:'hop',bug:'scuttle',shell:'plod'};
const OWN={bunny:'hop',frog:'hop',snowman:'hop',bee:'fly',moth:'fly',bat:'fly',ptero:'fly',ghost:'float',cloud:'float',jelly:'float',octopus:'scuttle',kraken:'scuttle',goose:'waddle',vulture:'waddle',ostrich:'waddle'};
const ONE=new Set(['cube','bird','fish','blob']); // head and body are one piece
export const kindOf=id=>(OWN[id]||GAITS[SPECIES[id].plan])+(ONE.has(SPECIES[id].plan)?'1':'');
export const PARENT={root:null,body:'root',head:'body',headL:'body',headR:'body',lids:'head',earL:'head',earR:'head',armL:'body',armR:'body',wingL:'body',wingR:'body',tail:'body',legL:'root',legR:'root',legFL:'root',legFR:'root',legBL:'root',legBR:'root',legA:'root',legB:'root',seg2:'root',seg3:'root',seg4:'root'};
const ORDER=Object.keys(PARENT);

// Which limb a cell belongs to, from the name of the piece it was drawn with and where it is.
function namer(m){ const A=m.a,plan=A.plan,id=m.spec.animal,one=ONE.has(plan),H=one?'body':'head',R=m.R,[fx,fy,fz]=m.from; const two=SPECIES[id].p.two,four=(plan==='quad'||plan==='cube'||plan==='shell'||plan==='tall'&&!two);
  const side=(n,x)=>n+(x>0?'L':'R'); // the pet looks along +Z, so its left is +X
  const legMid=(()=>{let a=1e9,b=-1e9;const G=m.grid,g=G.names.indexOf('leg');if(g<1)return 0;for(let i=0;i<G.mat.length;i++)if(G.mat[i]&&G.grp[i]===g){const z=Math.floor(i/(G.w*G.h));if(z<a)a=z;if(z>b)b=z;}return((a+b)/2-1+fz+.5)/R;})();
  const rows=A.legz; const near=z=>rows.reduce((b,v,i)=>Math.abs(v-z)<Math.abs(rows[b]-z)?i:b,0);
  const seg=z=>{if(!A.cuts)return'body';let i=0;while(i+1<A.cuts.length&&z<A.cuts[i+1])i++;return i?'seg'+(i+1):'body';};
  return(g,ix,iy,iz)=>{ const x=(ix-1+fx+.5)/R-.5,y=(iy-1+fy+.5)/R,z=(iz-1+fz+.5)/R; switch(g){
    case'head':case'snout':case'horn':case'hat':case'frill':case'flame':return H;
    case'ear':return Math.abs(x)<.06?H:side('ear',x);
    case'mane':return H;
    case'neck':return one||plan==='biped'?'body':'head';
    case'neck2':case'head2':return Math.abs(x)<.14&&g==='neck2'?H:side('head',x);
    case'arm':return Math.abs(x)<.14?'body':side('arm',x);
    case'fin':return Math.abs(x)>A.body.w/2-.1?side('arm',x):'body';
    case'wing':return side('wing',x);
    case'tail':return'tail';
    case'back':return(plan==='biped'||plan==='coil')&&y>A.h.y0+.4*A.h.h?H:seg(z);
    case'rain':return Math.abs(x)<.14?'legA':side('leg',x);
    case'leg': if(rows)return Math.abs(x)<.1?'legA':(near(z)+(x>0?1:0))%2?'legA':'legB'; if(A.cuts)return seg(z); if(four&&id==='frog')return'leg'+(z>legMid&&Math.abs(x)<.42?'F':'B')+(x>0?'L':'R'); if(four)return'leg'+(z>legMid?'F':'B')+(x>0?'L':'R'); return side('leg',x);
    default:return seg(z); } }; }

// {kind, unit, leg, bones:[{name,parent,at}], limbs:[{name, grid}], lids}. All numbers are in cells of the pet's own tight grid.
export function rig(m){ const G=m.grid,{w,h,d,mat,grp}=G,N=mat.length,S=[1,w,w*h],nm=namer(m),own=new Uint8Array(N); const P=i=>[i%w,Math.floor(i/w)%h,Math.floor(i/S[2])];
  const one=ONE.has(m.a.plan),has={}; for(let i=0;i<N;i++)if(mat[i]){const b=ORDER.indexOf(nm(G.names[grp[i]]||'body',...P(i)));own[i]=b;(has[ORDER[b]]??=[]).push(i);}
  if(!has.body){has.body=[];} const hang={},parent=n=>{if(hang[n])return hang[n];let p=PARENT[n];if(p==='head'&&!has.head)p='body';return p;};
  // A limb of one or two cells isn't worth a joint.
  for(const n of Object.keys(has))if(n!=='body'&&n!=='head'&&has[n].length<2){const p=parent(n)==='root'?'body':parent(n);for(const i of has[n]){own[i]=ORDER.indexOf(p);has[p].push(i);}delete has[n];}
  const inside=i=>mat[i]&&S.every(s=>mat[i+s]&&mat[i-s]); const R=m.R; const names=ORDER.filter(n=>has[n]);
  // A limb hangs on what it really touches: the wings of a big-headed pet can grow from its head, and then they move with the head.
  for(const n of [...names]){ if(/^(body|head|leg|seg)/.test(n))continue; const on={},id=ORDER.indexOf(n); for(const i of has[n])for(const s of S)for(const j of [i+s,i-s])if(mat[j]&&own[j]!==id)on[ORDER[own[j]]]=(on[ORDER[own[j]]]||0)+1; const p=parent(n); if(on[p]||p==='head'&&on.body)continue;
    const best=Object.keys(on).filter(k=>/^(body|head|seg)/.test(k)).sort((a,b)=>on[b]-on[a])[0]; if(!best)continue; hang[n]=best; if(names.indexOf(best)>names.indexOf(n)){names.splice(names.indexOf(n),1);names.push(n);} } const box=c=>{const a=[1e9,1e9,1e9],b=[-1e9,-1e9,-1e9];for(const i of c)P(i).forEach((v,k)=>{a[k]=Math.min(a[k],v);b[k]=Math.max(b[k],v+1);});return[a,b];};
  const holder=n=>{const before=names[names.indexOf(n)-1];return n.startsWith('seg')?before?.startsWith('seg')?before:'body':parent(n)==='root'?'body':parent(n);}; // a back segment holds on to the one before it
  const out=[],hook={},at={root:[m.size[0]/2,0,m.size[2]/2]}; const depth=Math.max(1,Math.round(R*.14));
  for(const n of names){ const cells=has[n],id=ORDER.indexOf(n),b=box(cells); let touch=[0,0,0],k=0;const side=[0,0,0]; const hold=holder(n),pid=ORDER.indexOf(hold),grow=new Map();
    if(n!=='body')for(const i of cells)for(let a=0;a<3;a++)for(const s of [1,-1]){const j=i+s*S[a];if(!mat[j]||own[j]===id)continue;const near=own[j]===pid||hold==='head'&&own[j]===ORDER.indexOf('body');if(!near)continue;const p=P(i);touch[0]+=p[0]+.5+(a===0?s/2:0);touch[1]+=p[1]+.5+(a===1?s/2:0);touch[2]+=p[2]+.5+(a===2?s/2:0);k++;side[a]+=s;
      // The joint runs on a little inside, so no gap shows when the limb turns.
      for(let q=0,t=j;q<depth&&inside(t)&&own[t]!==id;q++,t+=s*S[a])if(!grow.has(t))grow.set(t,mat[i]); }
    const mine=k?touch.map(v=>v/k-1):null; let c=k?touch.map(v=>v/k):[0,1,2].map(a=>(b[0][a]+b[1][a])/2); const leg=n.startsWith('leg'); if(n==='body')c=[(b[0][0]+b[1][0])/2,b[0][1],(b[0][2]+b[1][2])/2]; if(n.startsWith('seg'))c=[(b[0][0]+b[1][0])/2,b[0][1],(b[0][2]+b[1][2])/2];
    if(leg)c=[(b[0][0]+b[1][0])/2,Math.max(c[1],b[0][1]+1),(b[0][2]+b[1][2])/2]; if((n==='armL'||n==='armR')&&b[1][1]-b[0][1]>b[1][0]-b[0][0])c=[c[0],b[1][1]-.5,(b[0][2]+b[1][2])/2];
    if(!leg&&!/[LR]$/.test(n))c[0]=Math.round(c[0]*2)/2; at[n]=c.map((v,a)=>v-(a===0||a===1||a===2?1:0)); const g=new Uint8Array(N); for(const i of cells)g[i]=mat[i]; for(const [i,t] of grow)g[i]=t; out.push({name:n,mat:g,cells,grow}); if(mine&&!/^(body|leg|seg)/.test(n)){const a=side.map(Math.abs),x=a.indexOf(Math.max(...a)); hook[n]=n.startsWith('arm')&&!hang[n]?[...mine,Math.max(.6,depth*.35),(x+1)*Math.sign(side[x])]:[...mine,grow.size?depth*.45:0,0];} }
  // body first in the list of bones, then what hangs on it
  const bones=[{name:'root',parent:'',at:at.root},...names.map(n=>({name:n,parent:parent(n),at:at[n],...(hook[n]?{hook:hook[n]}:{})}))];
  // Each limb stands a hair closer to what it hangs on, as a whole and every limb by its own hair, so no two limbs ever share a face and flicker.
  const mid=n=>{const b=box(has[n]);return b[0].map((v,a)=>v+b[1][a]);}; names.forEach((n,i)=>{ if(n==='body')return; const a=mid(n),b=mid(parent(n)==='root'?'body':parent(n)),e=.03+.006*(i%8); bones[i+1].hair=a.map((v,k)=>k===1&&n.startsWith('leg')?0:b[k]<v?-e:e); });
  // Eyelids wait one cell behind the eyes and slide out to close them.
  let lids=null; if(m.eyes.length){ // lids take the color around the eyes, a little darker
    const near={}; for(const [x,y,z,n,e] of m.eyes)for(let j=-1;j<=e;j++)for(let i=-1;i<=n;i++){if(i>=0&&i<n&&j>=0&&j<e)continue;const t=mat[x+1+i+(y+1+j)*w+(z+1)*S[2]];if(t&&![BLACK,SHINE,IRIS,EYE,GLOW].includes(t))near[t]=(near[t]||0)+1;} const skin=m.colors[Object.keys(near).sort((a,b)=>near[b]-near[a])[0]??MAIN],deep=lum(skin)<74; m.colors[LIDS]=mix(skin,deep?'f7f3e9':'1d1a1c',.16); const dark=deep?EYE:BLACK;
    const H=one?'body':'head',L=[]; for(const [x,y,z,n,e] of m.eyes){ const line=e>1?Math.max(1,Math.round(e*.3)):0; const f=.06; L.push([x-f,y+line-(line?0:f),z-1,n+2*f,e-line+(line?f:2*f),1+f,LIDS]); if(line)L.push([x-f,y-f,z-1,n+2*f,line+f,1+f,dark]); } lids=L; const e=m.eyes; bones.push({name:'lids',parent:H,at:[(Math.min(...e.map(q=>q[0]))+Math.max(...e.map(q=>q[0]+q[3])))/2,e[0][1]+e[0][4]/2,Math.min(...e.map(q=>q[2]))-2.5],slide:1}); }
  const legs=names.filter(n=>n.startsWith('leg')); let low=m.size[1]; for(const i of has.body)low=Math.min(low,P(i)[1]-1); const foot=legs.length?low:0;
  return{kind:kindOf(m.spec.animal),unit:R,leg:foot,bones,limbs:out,lids,grid:G}; }

// The limbs as boxes: {size, colors, boxes:[x,y,z,w,h,d,color,bone], bones}. The boxes of one limb never overlap;
// where a limb runs on inside another they do, out of sight.
export function limbBoxes(m,r=rig(m),fast){ const {w,h}=m.grid,used=new Map(),colors=[],list=[]; const tone=c=>{const k=m.colors[c];if(!used.has(k)){used.set(k,colors.length);colors.push(k);}return used.get(k);};
  for(const l of r.limbs){ const bone=r.bones.findIndex(b=>b.name===l.name),T=crop(l.mat,m.grid); // only what shows in the whole pet keeps its color; the rest takes what's next to it
    const main=common(l.cells,m.grid); for(let i=0;i<T.mat.length;i++)if(T.mat[i]){const j=T.back(i);if(!seen(m.grid,j))T.mat[i]=main;}
    const a=boxes(T,true),b=fast?a:boxes(T,false),q=b.length<=a.length?b:a; for(const [x,y,z,bw,bh,bd,c] of q)list.push([x+T.o[0]-1,y+T.o[1]-1,z+T.o[2]-1,bw,bh,bd,tone(c),bone]); }
  const lid=r.bones.findIndex(b=>b.name==='lids'); if(r.lids)for(const [x,y,z,a,b,c,t] of r.lids)list.push([x,y,z,a,b,c,tone(t),lid]);
  const bones=r.bones.map((b,i)=>{ const L=list.filter(x=>x[7]===i); const arm=b.hook?.[4]; if(!L.length||!arm&&!/^(body|leg|seg)/.test(b.name))return b; const lo=[0,1,2].map(a=>Math.min(...L.map(x=>x[a]))-0),hi=[0,1,2].map(a=>Math.max(...L.map(x=>x[a]+x[a+3]))); const near=lo.map((v,a)=>v-b.at[a]),far=hi.map((v,a)=>v-b.at[a]); return arm?{...b,reach:L.map(x=>[x.slice(0,3).map((v,a)=>v-b.at[a]),x.slice(0,3).map((v,a)=>v+x[a+3]-b.at[a])])}:{...b,lo:near,hi:far}; });
  list.sort((a,b)=>b[3]*b[4]*b[5]-a[3]*a[4]*a[5]||a[0]-b[0]||a[1]-b[1]||a[2]-b[2]); return{size:m.size,colors,boxes:list,bones,kind:r.kind,unit:r.unit,leg:r.leg}; }
const seen=(G,i)=>{const {w,h,mat}=G;return!(mat[i-1]&&mat[i+1]&&mat[i-w]&&mat[i+w]&&mat[i-w*h]&&mat[i+w*h]);};
const common=(cells,G)=>{const n={};let b=0;for(const i of cells){const t=G.mat[i];n[t]=(n[t]||0)+1;if(n[t]>(n[b]||0))b=t;}return b;};
function crop(src,G){ const {w,h,d}=G; let a=[w,h,d],b=[0,0,0]; for(let i=0;i<src.length;i++)if(src[i]){const p=[i%w,Math.floor(i/w)%h,Math.floor(i/(w*h))];p.forEach((v,k)=>{a[k]=Math.min(a[k],v);b[k]=Math.max(b[k],v+1);});} const W=b[0]-a[0]+2,H=b[1]-a[1]+2,D=b[2]-a[2]+2,mat=new Uint8Array(W*H*D); for(let z=a[2];z<b[2];z++)for(let y=a[1];y<b[1];y++)for(let x=a[0];x<b[0];x++)mat[x-a[0]+1+(y-a[1]+1)*W+(z-a[2]+1)*W*H]=src[x+y*w+z*w*h];
  return{w:W,h:H,d:D,mat,o:a.map(v=>v-1),back:i=>(i%W-1+a[0])+(Math.floor(i/W)%H-1+a[1])*w+(Math.floor(i/(W*H))-1+a[2])*w*h}; }
