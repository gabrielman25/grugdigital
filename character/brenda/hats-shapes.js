/* The shapes of the 31 hats (hats.js puts them on her).

   Taken from Gabe's Hat Blender: the table of types, the crown and brim maths, the band, bow, buckle, horns, ears and
   crests are its code, with the seat (seatHat: a tilted plane over the brow and the ear, and the outline of the head
   there) from the head-fitting version. What is not here: its materials, bakes and photo textures. A shape comes out as
   named parts with plain grid UVs, and hats.js paints them flat and vivid in this page's look.

   Units: a hat is built in hat units (about 15 to a stud) and F.out() turns them into head space, 15 to a stud too, with
   y 0 at the chin and +z out of the face. */
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const TAU=Math.PI*2,PI=Math.PI;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), mixn=(a,b,t)=>a+(b-a)*t, ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)}, ga=x=>Math.exp(-x*x);
const RIGID=new Set([21,22,26]);
const CUT=new Set([0,1,2,10,11,12,13,14,15,18,16]);           // cloth that has to be cut and sewn
const GRID=new Set([1,2,4,5,6,7,8,9,10,13,17,18,20]);
const D={H:12,n:3,top:.85,bulge:0,bulF:0,tilt:0,shift:0,lean:0,front:0,crease:0,creW:.32,dents:0,pinch:0,tele:0,slouch:0,open:0,arch:0,puff:0,
 wF:0,wS:0,wB:0,bill:0,bCurve:0,slF:0,slS:0,slB:0,cuF:0,cuS:0,cuB:0,cuP:2,wave:0,th:.22,bandH:0,sit:4.8,faceH:0,faceW:1,pts:0,tri:0};
const HD={r:9,h:18,f:3.1,u:15,lim:22.2,gap:.5};        // cylinder head, 15 units to a stud; brims stay inside 3 x 3 studs
const DET={panels:0,frontOne:0,ring:0,band:'None',top:'None',side:'None',eyelets:0,strap:0,meshB:0,rows:0,bind:0,horns:'None',ears:'None',crest:'None',mask:'None'};
const BRIMK=new Set(['wF','wS','wB','bill','bCurve','slF','slS','slB','cuF','cuS','cuB','cuP','wave','th','tri']);
const s_=(m,c1,x={})=>({m,m2:3,mx:0,p:0,c1,c2:'#e9e2d2',c3:'#b23a2e',ps:1,pr:0,ms:1,...x});
const T=[
['Baseball',{H:8.5,n:3.7,top:.92,front:.13,shift:.4,arch:1.1,puff:.22,bill:7,bCurve:2.5,slF:-.2,th:.34},{panels:6,top:'Button',eyelets:1,strap:1,rows:6},[s_(0,'#1f3a63'),s_(0,'#1f3a63'),s_(0,'#3f6b4c'),s_(18,'#e9e2d2')],'#efe9dc'],
['Golf rope',{H:8.7,n:4.1,top:.92,front:.17,shift:.5,arch:.8,puff:.16,bill:7.2,bCurve:1.5,slF:-.16,th:.34},{panels:6,frontOne:1,top:'Button',strap:1,rows:6,band:'Rope'},[s_(0,'#ece7db'),s_(0,'#1f5a45'),s_(0,'#ece7db'),s_(18,'#f4f0e6',{c2:'#1f5a45'})],'#1f5a45'],
['Trucker',{H:9.5,n:4,top:.91,front:.2,shift:.6,tilt:.07,arch:.8,puff:.14,bill:7.1,bCurve:1.5,slF:-.14,th:.34},{panels:6,frontOne:1,top:'Button',strap:1,meshB:1,rows:6},[s_(17,'#f0ebe0',{c2:'#c2452d'}),s_(0,'#c2452d'),s_(0,'#c2452d'),s_(18,'#c2452d')],'#c2452d'],
['Visor',{H:9,n:3.4,top:.96,front:.1,open:.68,arch:1,bill:7.6,bCurve:2.4,slF:-.2,th:.34},{strap:1,rows:5},[s_(0,'#f3f1ec'),s_(0,'#f3f1ec'),s_(0,'#8fb0a0'),s_(18,'#f3f1ec')],'#a9a69e'],
['Flat cap',{H:7.9,n:3.1,top:.96,bulge:.07,bulF:3.2,tilt:-.42,slouch:.16,bill:4.6,bCurve:1.5,slF:-.34,th:.36},{panels:0,ring:0,rows:0},[s_(11,'#5c5648',{c2:'#2f3b34'}),s_(11,'#5c5648'),s_(11,'#5c5648'),s_(18,'#40382c')],'#40382c'],
['Newsboy',{H:7.9,n:3.1,top:.98,bulge:.25,bulF:1.7,tilt:-.14,slouch:.34,puff:.3,bill:5,bCurve:1.5,slF:-.26,th:.36},{panels:8,top:'Button'},[s_(11,'#6d4b35'),s_(11,'#6d4b35'),s_(11,'#6d4b35'),s_(18,'#3b2a20')],'#3b2a20'],
['Bucket',{H:8.4,n:7,top:.84,slouch:.08,wF:6.2,wS:5.8,wB:6.2,slF:-.82,slS:-.78,slB:-.82,cuF:.18,cuS:.18,cuB:.18,wave:.16,th:.16},{ring:1,rows:9},[s_(1,'#b9a77c'),s_(1,'#b9a77c'),s_(1,'#b9a77c'),s_(18,'#4d4a36')],'#efe6cd'],
['Sun hat',{H:8.3,n:4,top:.86,wF:14.5,wS:14,wB:13.5,slF:-.1,slS:-.12,slB:-.1,cuF:-.32,cuS:-.4,cuB:-.3,cuP:1.5,wave:1.25,th:.16,bandH:2.8},{band:'Ribbon',side:'Bow'},[s_(7,'#d9b777'),s_(7,'#d9b777'),s_(7,'#d9b777'),s_(18,'#22242b')],'#d9b777'],
['Cowboy',{H:11.4,n:5,top:.80,crease:2.6,creW:.30,dents:1.25,pinch:1.7,tilt:.05,wF:9.6,wS:10.4,wB:9.4,slF:-.16,slS:.06,slB:-.12,cuF:-.12,cuS:1.75,cuB:-.05,cuP:1.7,th:.28,bandH:1.9},{band:'Leather',side:'Buckle'},[s_(3,'#8a5f3c'),s_(3,'#8a5f3c'),s_(3,'#8a5f3c'),s_(5,'#3a2114')],'#d8b98a'],
['Fedora',{H:10.9,n:5.2,top:.80,crease:2.4,creW:.38,pinch:1.9,wF:6.7,wS:6.1,wB:6.3,slF:-.32,slS:.02,slB:.1,cuS:.45,cuB:.8,cuP:2,th:.24,bandH:3.8},{band:'Ribbon',side:'Bow'},[s_(3,'#4b4f55'),s_(3,'#4b4f55'),s_(3,'#4b4f55'),s_(18,'#17181b')],'#17181b'],
['Boater',{H:7.4,n:16,top:.97,wF:6.6,wS:6.2,wB:6.6,th:.42,bandH:3.8},{band:'Ribbon',side:'Bow'},[s_(7,'#e3c687'),s_(7,'#e3c687'),s_(7,'#e3c687'),s_(18,'#1d2c55',{p:3,c2:'#b5282f',c3:'#f2ede0',ps:.55})],'#e3c687'],
['Bowler',{H:8.9,n:3.5,top:.94,wF:5.2,wS:5.2,wB:5.2,slF:-.12,slS:.12,slB:-.12,cuF:.75,cuS:1.8,cuB:.75,cuP:3.4,th:.3,bandH:2.4},{band:'Ribbon',side:'Bow',bind:.4},[s_(3,'#1c1b1e'),s_(3,'#1c1b1e'),s_(3,'#1c1b1e'),s_(18,'#101012')],'#101012'],
['Top hat',{H:13,n:18,top:1.02,bulge:-.07,wF:5.6,wS:5.4,wB:5.6,slF:-.16,slS:.12,slB:-.16,cuF:.2,cuS:1.35,cuB:.2,cuP:2.2,th:.3,bandH:4.4},{band:'Ribbon',side:'Bow',bind:.4},[s_(13,'#17161a'),s_(13,'#17161a'),s_(12,'#17161a'),s_(18,'#0e0e10')],'#0e0e10'],
['Sombrero',{H:13.5,n:1.8,top:.72,wF:18,wS:18,wB:18,slF:-.02,slS:-.02,slB:-.02,cuF:1.5,cuS:1.5,cuB:1.5,cuP:3.6,th:.4,bandH:2.6},{band:'Braid',bind:.8},[s_(7,'#d8a94f'),s_(7,'#d8a94f',{p:3,c2:'#b3243a',c3:'#0f7a6a',ps:1.4}),s_(7,'#d8a94f'),s_(18,'#b3243a',{c2:'#f2e6c8'})],'#b3243a'],
['Beanie',{H:12.4,sit:6.8,n:3.1,top:.88,bulge:.05,slouch:.42,th:.3,bandH:5},{band:'Cuff',top:'Pom-pom'},[s_(9,'#a33b34'),s_(9,'#a33b34'),s_(9,'#a33b34'),s_(9,'#e8e0d0')],'#e8e0d0'],
['Beret',{H:7.4,sit:4.4,n:2.8,top:1,bulge:.46,tilt:.06,lean:.8,slouch:.34,bandH:1.3},{band:'Leather',top:'Stem'},[s_(3,'#7c1f2d'),s_(3,'#7c1f2d'),s_(3,'#7c1f2d'),s_(5,'#22191a')],'#22191a'],
['Conical',{H:8.6,sit:1.5,n:1.06,top:1,wF:13,wS:13.6,wB:13,slF:-.74,slS:-.80,slB:-.74,th:.2},{bind:.5},[s_(8,'#d6be86'),s_(8,'#d6be86'),s_(8,'#d6be86'),s_(18,'#7d5a34')],'#7d5a34'],
['Safari',{H:9.6,n:3.3,top:.96,wF:7,wS:5.6,wB:8.4,slF:-.52,slS:-.72,slB:-.62,cuF:.1,cuS:.1,cuB:.1,wave:0,th:.42,bandH:3.6},{panels:6,top:'Button',band:'Scarf',bind:.45},[s_(1,'#c9b78f'),s_(1,'#c9b78f'),s_(1,'#5f6b48'),s_(1,'#b09a6c')],'#a08a5c'],
['Viking',{H:9.6,n:2.7,top:.98,th:.3,bandH:2.2},{panels:4,band:'Plate',horns:'Viking'},[s_(22,'#8d8f93'),s_(22,'#8d8f93'),s_(22,'#8d8f93'),s_(21,'#a8793a',{c2:'#e0c58a'}),s_(19,'#e3d3ac',{c2:'#3b2a1c'})],'#a8793a'],
['Norman',{H:12.6,n:1.95,top:1,th:.3,bandH:2},{panels:4,band:'Plate'},[s_(21,'#9a9ea4'),s_(21,'#9a9ea4'),s_(21,'#9a9ea4'),s_(21,'#7d8187')],'#7d8187'],
['Kettle',{H:9,n:2.6,top:1,wF:5.6,wS:5.6,wB:5.6,slF:-.5,slS:-.5,slB:-.5,cuF:.35,cuS:.35,cuB:.35,cuP:3,th:.26,bandH:1.6},{band:'Plate',panels:2,rows:1,bind:0},[s_(22,'#8b9097'),s_(22,'#8b9097'),s_(22,'#8b9097'),s_(21,'#6f747b')],'#6f747b'],
['Great helm',{H:18.4,sit:16.8,n:14,top:.93,th:.3,faceH:12.6,faceW:1,bandH:1.2},{band:'Plate',panels:4},[s_(21,'#a3a7ad'),s_(21,'#a3a7ad'),s_(21,'#a3a7ad'),s_(21,'#c39a4a')],'#c39a4a'],
['Corinthian',{H:19.2,sit:16.6,n:5.5,top:.97,th:.3,faceH:12.6,faceW:1,bandH:1.1},{band:'Plate',crest:'Plume'},[s_(21,'#b98742'),s_(21,'#b98742'),s_(21,'#b98742'),s_(21,'#dcb46a'),s_(25,'#9c1f22',{c2:'#5a0f12'})],'#dcb46a'],
['Galea',{H:9.2,n:2.9,top:.98,wB:5.2,wS:1.2,bill:2.6,slB:-.55,slS:-.5,slF:-.1,th:.3,bandH:1.8},{band:'Plate',crest:'Brush'},[s_(21,'#b8bcc2'),s_(21,'#b8bcc2'),s_(21,'#b8bcc2'),s_(21,'#c89b45'),s_(25,'#b0201f',{c2:'#6a0f12'})],'#c89b45'],
['Kabuto',{H:9.4,n:2.7,top:.97,wB:9,wS:8,bill:3.2,slB:-.85,slS:-.72,slF:-.25,cuS:.3,cuB:.3,th:.3,bandH:1.5},{panels:8,band:'Plate',horns:'Kuwagata',rows:1},[s_(21,'#2b2a30'),s_(24,'#7f1d22'),s_(21,'#2b2a30'),s_(21,'#c9a04a'),s_(21,'#d8ad50',{c2:'#f0d284'})],'#c9a04a'],
['Coif',{H:17.8,sit:16.2,n:3.8,top:.97,faceH:12.6,faceW:1.05,slouch:.12,th:.3,bandH:1},{band:'Leather'},[s_(23,'#9b9fa5'),s_(23,'#9b9fa5'),s_(23,'#9b9fa5'),s_(5,'#4a2d1b')],'#d8b98a'],
['Royal crown',{H:7.4,sit:3.2,n:12,top:1.08,open:.60,pts:4.6,th:.3,bandH:2.2},{band:'Plate',side:'Gems'},[s_(21,'#d9ad45'),s_(21,'#d9ad45'),s_(21,'#d9ad45'),s_(21,'#e8c46a',{c2:'#a3122f',c3:'#1f4fa8'})],'#d9ad45'],
['Wizard',{H:24,sit:3.6,n:1.12,top:1,shift:-4.5,lean:1.6,slouch:.75,wF:11,wS:11,wB:11,slF:-.12,slS:-.1,slB:-.1,cuF:.1,cuS:.25,cuB:.3,wave:.9,th:.22,bandH:2.6},{band:'Leather',side:'Buckle'},[s_(3,'#3a2f6b',{p:18,c2:'#e2c25e',ps:1.5}),s_(3,'#3a2f6b'),s_(3,'#3a2f6b'),s_(5,'#4a2d1b')],'#e2c25e'],
['Tricorn',{H:8.2,n:3.6,top:.94,wF:9.5,wS:9.2,wB:9.2,slF:.1,slS:.25,slB:.25,cuP:1.15,tri:1.35,th:.24,bandH:1.2},{band:'Ribbon',bind:.6},[s_(5,'#33241c'),s_(5,'#33241c'),s_(5,'#33241c'),s_(18,'#c39a4a')],'#c39a4a'],
['Jester',{H:7.8,n:3.2,top:.97,th:.24,bandH:2.4},{panels:6,horns:'Jester',band:'Leather'},[s_(13,'#7a1f5c',{p:1,c2:'#e3b23c'}),s_(13,'#7a1f5c'),s_(13,'#7a1f5c'),s_(13,'#1f6b5c'),s_(13,'#7a1f5c',{c2:'#e3b23c'})],'#e3b23c'],
['Beast hood',{H:18.4,sit:16.2,n:3.6,top:1,bulge:.05,faceH:12.8,faceW:1.0,slouch:.25,th:.4,bandH:2.2},{ears:'Bear',band:'Cuff'},[s_(25,'#6b4a2f'),s_(25,'#6b4a2f'),s_(25,'#6b4a2f'),s_(25,'#a9835a'),s_(25,'#6b4a2f',{c2:'#c99a86'})],'#a9835a'],
].map(([name,p,d,surf,st])=>({name,p:{...D,...p},d:{...DET,...d},surf:surf[4]?surf:[...surf,s_(19,'#e3d3ac',{c2:'#3b2a1c'})],st}));
const GROUPS={Hats:[0,18],Helms:[18,26],Fantasy:[26,31]},AX={len:1,thick:1,curl:1,spread:0,pos:0,ear:1,crest:1};
const N=T.length;
const SHAPE=[['Crown',[['H','Height',5,24],['n','Dome to box',1,18],['top','Taper',.45,1.15],['bulge','Fullness',-.15,.6],['bulF','Front overhang',0,5],['tilt','Crown tilt',-.6,.4],['shift','Lean',-8,8],['lean','Side slouch',-3,3],['front','Front lift',-.1,.4],['crease','Top crease',0,5],['creW','Crease width',.15,.7],['dents','Side dents',0,2.5],['pinch','Front pinch',0,3.2],['tele','Ring crease',0,3],['slouch','Wrinkles',0,1.2],['puff','Panel puff',0,.7],['open','Open top',0,.8],['pts','Crown points',0,8],['faceW','Opening width',.95,1.5]]],
['Brim',[['wF','Front',0,28],['wS','Sides',0,28],['wB','Back',0,28],['bill','Bill',0,12],['bCurve','Bill curve',0,5],['slF','Front angle',-1.1,.8],['slS','Side angle',-1.1,.8],['slB','Back angle',-1.1,.8],['cuF','Front curl',-1.5,2.8],['cuS','Side curl',-1.5,2.8],['cuB','Back curl',-1.5,2.8],['cuP','Curl tightness',1,6],['tri','Three-corner fold',0,2],['wave','Waves',0,3],['th','Thickness',.1,.8]]],
['Band',[['sit','Sit depth',1,17],['size','Looseness',1,1.25],['bandH','Band width',0,8]]]];
let HEAD=null;   // the head being fitted (makeShape)
const blank=()=>({cw:Array(N).fill(0),bw:Array(N).fill(0),off:{},det:{},surf:T[0].surf.map(s=>({...s})),st:'#efe9dc',lin:'#3a3a40',text:'',tsize:1,ax:{...AX},size:1,ht:1,rd:0,hs:1,tip:0,hair:'Long',hdrop:0,fit:'Her',nrm:1,rgh:1,wear:.12,dirt:0,seed:1});
const pick=(w)=>{let b=0;w.forEach((x,i)=>{if(x>w[b])b=i});return b};
function resolve(S){
 const norm=w=>{const t=w.reduce((a,b)=>a+b,0);return t>1e-4?w.map(x=>x/t):w.map((_,i)=>i?0:1)};
 const c=norm(S.cw),b=norm(S.bw),P={};
 for(const k in D){const w=BRIMK.has(k)?b:c;let v=0;for(let i=0;i<N;i++)v+=w[i]*T[i].p[k];P[k]=v+(S.off[k]||0)}
 P.base={};for(const k in D)P.base[k]=P[k]-(S.off[k]||0);
 P.size=S.size;P.rb=S.fit!=='Human';P.top=Math.max(.25,P.top);P.H=Math.max(2,P.H*S.ht);if(S.fit!=='Human')P.H=Math.min(P.H,P.sit+28);P.n=Math.max(1,P.n);P.n=S.rd>0?mixn(P.n,Math.min(P.n,2.15),S.rd):1+(P.n-1)*Math.pow(2,-1.7*S.rd);for(const k of['wF','wS','wB','bill','bandH','open'])P[k]=Math.max(0,P[k]);P.th=Math.max(.08,P.th);P.open=Math.min(.85,P.open);if(P.open<.12)P.open=0;P.faceH=Math.max(0,P.faceH);P.pts=Math.max(0,P.pts);
 { // a hat either goes round the whole head or stays over the brows; a mix never stops half way over the eyes
  const shut=[21,22],hood=[25,30],q=shut.reduce((a,i)=>a+c[i],0),r=hood.reduce((a,i)=>a+c[i],0),deep=q+r>.55?1:0,w=c.map((v,i)=>(shut.includes(i)||hood.includes(i))===!!deep?v:0),W=w.reduce((a,b)=>a+b,0)||1,typ=k=>w.reduce((a,v,i)=>a+v*T[i].p[k],0)/W,so=deep?Math.min(S.off.sit||0,1.5):S.off.sit||0;
  if(!deep)P.faceH=0;else {P.faceH=Math.max(12.4,typ('faceH'));P.faceW=cl(P.faceW,.95,1.5);P.rig=q/(q+r)}
  const F=P.F=seatHat(HEAD,w,{sit:so,tip:S.tip||0,room:S.size,face:P.faceH>2});
  P.H=deep?F.sit+Math.max(1.6,typ('H')-typ('sit')+(S.off.H||0))*S.ht:P.H-(P.base.sit-typ('sit'));
  if(!P.open)P.H=Math.max(P.H,F.sit+1.1);if(P.faceH>2)P.faceH*=F.forehead/12.7;P.sit=F.sit;P.size=1;if(P.bill>2)P.slF-=.08;{const m=F.hd.m,z=F.hd.size,yb=F.O[1]+(m.browZ*z-F.O[2])*Math.tan(F.a),w=(P.wF+P.bill)*F.k,room=(yb-(m.brow-.9)*z)/Math.max(.5,w);if(room<1)P.slF=Math.max(P.slF,-Math.asin(cl(room,.02,1))-F.a)}
  P.dp=deep&&!P.faceH?1:0;P.hug=P.faceH?mixn(.62,.12,P.rig):S.surf[0].m===9?.5:0;}
 const dc=T[pick(S.cw)].d,db=T[pick(S.bw)].d,d={};
 for(const k in DET){d[k]=(k==='rows'||k==='bind'?db:dc)[k];if(S.det[k]!==undefined&&S.det[k]!=='Auto')d[k]=S.det[k]}
 if(S.det.panels!==undefined&&S.det.panels!=='Auto'){const q=S.det.panels;d.frontOne=q==='5'?1:0;d.panels=q==='5'?6:+q}
 P.baseY=t=>{if(!P.faceH)return 0;const a=Math.abs(t)/P.faceW;return P.faceH*(1-ss(.72,1.12,a))*(1-.12*Math.min(1,a)**2)};
 for(const k of['horns','ears','crest'])if((S.det[k]===undefined||S.det[k]==='Auto')&&d[k]==='None'){let bi=-1;c.forEach((w,i)=>{if(w>.24&&T[i].d[k]!=='None'&&(bi<0||w>c[bi]))bi=i});if(bi>=0)d[k]=T[bi].d[k]}
 if(d.crest==='Propeller')d.top='None';
 // trims shared across the blend: a rope or band from either parent survives
 for(const k of['horns','ears','crest'])if(d[k]==='Auto')d[k]='None';d.mask='None';
 if(S.det.band===undefined||S.det.band==='Auto'){if(d.band==='None'){let bi=-1;c.forEach((w,i)=>{if(w>.24&&T[i].d.band!=='None'&&(bi<0||w>c[bi]))bi=i});if(bi>=0)d.band=T[bi].d.band}
  if(d.band!=='None'&&d.band!=='Rope'&&d.band!=='Braid'&&P.bandH<1.3)P.bandH=1.3+(S.off.bandH||0)}
 else if(!['None','Rope','Braid'].includes(d.band)&&P.bandH<.8)P.bandH=2.4+(S.off.bandH||0);
 if(P.open>0){d.top='None';d.eyelets=0;d.panels=0;d.ring=0}
 for(const k of['eyelets','strap','meshB'])d[k]=d[k]==='On'?1:d[k]==='Off'?0:d[k];
 const s0=S.surf[0];
 d.needRing=d.panels?0:(P.open>0?0:(d.ring||CUT.has(s0.m)||(GRID.has(s0.p)&&s0.m!==7&&s0.m!==9)||(s0.mx>0&&CUT.has(s0.m2)))?1:0);
 d.soft=d.panels||d.needRing?1:0;
 return{P,d};
}

/* ============================================================================
   FIT: seats a hat on a real head.
   HeadShape  how far the skin reaches in every direction from the middle of the skull (cm), ears and face included
   seatHat    puts the hat's band on the head: a tilted plane set by two heights, over the brow and over the ear,
              and the outline of the head there. Hats keep their old units: one unit is k cm, so the look carries over.
   ============================================================================ */
const NT=180,NE=91;
class HeadShape{
 constructor(P,I,m,size=1){this.m=m;this.size=size;this.c=m.c;if(!I){this.T=P;return}const low=this.L=new Float32Array(NT*NE);const T=this.T=new Float32Array(NT*NE),[cx,cy,cz]=m.c,D=PI/180;
  for(let t=0;t<I.length;t+=3){const v=[0,1,2].map(k=>{const i=I[t+k]*3;return[P[i]-cx,P[i+1]-cy,P[i+2]-cz]}),[a,b,c]=v,u=v.map(p=>{const l=Math.hypot(...p);return p.map(x=>x/l)});
   let mx=u[0][0]+u[1][0]+u[2][0],my=u[0][1]+u[1][1]+u[2][1],mz=u[0][2]+u[1][2]+u[2][2];const ml=Math.hypot(mx,my,mz)||1;mx/=ml;my/=ml;mz/=ml;let cs=1;for(const q of u)cs=Math.min(cs,q[0]*mx+q[1]*my+q[2]*mz);const an=Math.acos(cl(cs,-1,1))+.002,el=Math.asin(cl(my,-1,1)),az=Math.atan2(mx,mz);
   const e1=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],e2=[c[0]-a[0],c[1]-a[1],c[2]-a[2]],n=[e1[1]*e2[2]-e1[2]*e2[1],e1[2]*e2[0]-e1[0]*e2[2],e1[0]*e2[1]-e1[1]*e2[0]],dn=n[0]*a[0]+n[1]*a[1]+n[2]*a[2],nn=n[0]**2+n[1]**2+n[2]**2;
   const r0=Math.max(0,Math.floor((el-an)/D/2+45)),r1=Math.min(NE-1,Math.ceil((el+an)/D/2+45));
   for(let r=r0;r<=r1;r++){const E=(r-45)*2*D,ce=Math.cos(E),se=Math.sin(E),all=Math.abs(el)+an>PI/2-.05||ce<.05,w=all?PI:Math.asin(Math.min(1,Math.sin(an)/Math.max(ce,1e-3)))+.04,i0=Math.floor((az-w)/D/2),i1=Math.ceil((az+w)/D/2);
    for(let i=i0;i<=i1;i++){const A=i*2*D,d=[Math.sin(A)*ce,se,Math.cos(A)*ce],q=n[0]*d[0]+n[1]*d[1]+n[2]*d[2];if(Math.abs(q)<1e-9)continue;const h=dn/q;if(h<=0)continue;const p=[d[0]*h-a[0],d[1]*h-a[1],d[2]*h-a[2]];
     const c1=(p[1]*e2[2]-p[2]*e2[1])*n[0]+(p[2]*e2[0]-p[0]*e2[2])*n[1]+(p[0]*e2[1]-p[1]*e2[0])*n[2],c2=(e1[1]*p[2]-e1[2]*p[1])*n[0]+(e1[2]*p[0]-e1[0]*p[2])*n[1]+(e1[0]*p[1]-e1[1]*p[0])*n[2],B=c1/nn,G=c2/nn;if(B<-.01||G<-.01||B+G>1.01)continue;
     const k=r*NT+((i%NT)+NT)%NT;if(h>T[k])T[k]=h;if(!low[k]||h<low[k])low[k]=h}}}
 }
 // reach of the skin along a direction from the middle (unit not needed)
 rho(x,y,z){const L=Math.hypot(x,y,z)||1,e=Math.asin(cl(y/L,-1,1))*90/PI+45,a=((Math.atan2(x,z)*90/PI)+NT)%NT,r=Math.min(NE-2,Math.floor(e)),i=Math.floor(a)%NT,f=e-r,g=a-Math.floor(a),j=(i+1)%NT,T=this.T,p=T[r*NT+i],q=T[r*NT+j],u=T[(r+1)*NT+i],v=T[(r+1)*NT+j];return this.size*mixn(mixn(mixn(p,q,g),mixn(u,v,g),f),Math.max(p,q,u,v),.5)} // leans to the larger side, for the thin edge of the ear
 // the skull itself: the first skin met on the way out, so an ear does not count
 skull(x,y,z){const L=Math.hypot(x,y,z)||1,e=Math.asin(cl(y/L,-1,1))*90/PI+45,a=((Math.atan2(x,z)*90/PI)+NT)%NT,r=Math.min(NE-2,Math.floor(e)),i=Math.floor(a)%NT,f=e-r,g=a-Math.floor(a),j=(i+1)%NT,T=this.L;return this.size*mixn(mixn(T[r*NT+i],T[r*NT+j],g),mixn(T[(r+1)*NT+i],T[(r+1)*NT+j],g),f)}
 // how deep a point (cm, head space) is in the skin; negative outside
 depth(p){const s=this.size,x=p[0]-this.c[0]*s,y=p[1]-this.c[1]*s,z=p[2]-this.c[2]*s;return this.rho(x,y,z)-Math.hypot(x,y,z)}
}
/* where each type sits: [cm over the brows at the front, cm over the ears] or a depth from the chin for closed helms */
const SEAT=[[.8,1.3],[.8,1.3],[.8,1.3],[.8,1.2],[.8,1.2],[.8,1.2],[1.3,1.4],[1,1.5],[.9,1.5],[.8,1.4],[1.4,2],[.9,1.6],[.9,1.6],[1.2,1.7],[.7,1.35],[1.3,1.6],[5,5],[1.1,1.5],[.9,1.2],[.8,1],[1.1,1.5],'chin',['chin',-.6],[.8,1.2],[.9,1.3],'chin',[1.8,2.3],[1.2,1.8],[.8,1.6],[.8,.9],'chin'];
const STD=[1.6,1];
// a hat may lean back only so far (radians): past that the sides ride higher over the ears instead
const LEAN=[.17,.17,.17,.17,.17,.17,.15,.14,.14,.14,.12,.14,.14,.13,.26,.18,.11,.15,.16,.16,.15,0,0,.16,.15,0,.17,.16,.14,.2,0];
const seatY=(q,m)=>q==='chin'||q[0]==='chin'?[m.chin+(q==='chin'?0:q[1]),m.chin+(q==='chin'?0:q[1])]:[m.brow+q[0],m.ear+q[1]];
const plane=(m,yf,ye,sz)=>{const zf=m.browZ-.28*Math.max(0,yf-m.brow-1),a=Math.atan2(yf-ye,zf-m.earZ);return{a,p:[0,ye*sz,m.earZ*sz],U:[0,Math.cos(a),-Math.sin(a)],F:[0,Math.sin(a),Math.cos(a)]}};
const add3=(a,b,s)=>[a[0]+b[0]*s,a[1]+b[1]*s,a[2]+b[2]*s],dot3=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
function ray(hd,O,dir){let a=0,b=26;for(let i=0;i<13;i++){const m=(a+b)/2;if(hd.depth(add3(O,dir,m))>0)a=m;else b=m}return b}
function seatHat(hd,w,o={}){ // w: weights of the types; o: sit (units, + deeper), tip (radians), room, face (closed hood with a face opening)
 const m=hd.m,sz=hd.size;let yf=0,ye=0,t=0;SEAT.forEach((q,i)=>{if(!w[i])return;let[a,b]=seatY(q,m);b=Math.max(b,a-Math.tan(LEAN[i])*(m.browZ-m.earZ));yf+=a*w[i];ye+=b*w[i];t+=w[i]});yf/=t;ye/=t;
 const mk=(pl)=>{const O0=add3(pl.p,pl.F,(m.c[2]*sz-pl.p[2])/pl.F[2]),f=ray(hd,O0,pl.F),b=ray(hd,O0,pl.F.map(x=>-x));return add3(O0,pl.F,(f-b)/2)};
 const s=plane(m,...seatY(STD,m),sz),sO=mk(s),K=(hd=>{let q=0;for(let i=0;i<36;i++){const a=i/36*TAU;q+=ray(hd,sO,[Math.sin(a),s.F[1]*Math.cos(a),s.F[2]*Math.cos(a)])}return q/36+.2})(hd)/9.62;
 let pl=plane(m,yf,ye,sz);if(o.sit)pl.p=add3(pl.p,pl.U,-o.sit*K);if(o.tip){const O=mk(pl),a=pl.a+o.tip;pl={a,p:O,U:[0,Math.cos(a),-Math.sin(a)],F:[0,Math.sin(a),Math.cos(a)]}}
 if(!o.face){const t=Math.tan(pl.a),y=pl.p[1]+(m.browZ*sz-pl.p[2])*t,d=(m.brow+.55)*sz-y;if(d>0)pl.p=add3(pl.p,pl.U,d*Math.cos(pl.a))}
 // height of the usual band line in this hat's frame: a hat that perches still has a full-size band, a closed helm goes round all it covers
 const hs=dot3(pl.U,[0,sO[1]-pl.p[1],sO[2]-pl.p[2]]);
 let O;{const y=Math.max(0,hs),q=add3(pl.p,pl.U,y>1.5?y:Math.min(0,hs)),c=mk({...pl,p:q});O=add3(c,pl.U,-(y>1.5?y:Math.min(0,hs)))}
 const M=72,raw=new Float32Array(M+1),h0=Math.min(0,hs),h1=Math.max(1.2,hs>1.5?hs+1:hs),nh=Math.max(4,Math.ceil((h1-h0)/.8));
 for(let i=0;i<=M;i++){const a=i/M*PI,d=[Math.sin(a),pl.F[1]*Math.cos(a),pl.F[2]*Math.cos(a)],d2=[-d[0],d[1],d[2]];let r=0;for(let j=0;j<=nh;j++){const h=mixn(h0,h1,j/nh);if(o.face&&a<1.15&&h<hs)continue;const Q=add3(O,pl.U,h);r=Math.max(r,ray(hd,Q,d),ray(hd,Q,d2))}
  // the ear swells out right under the rim: leave room for it and for hair on top of it
  if(!o.face&&h0>-2&&a>1.1&&a<2.3)for(const h of[.4,.8,1.1]){const Q=add3(O,pl.U,h0-h);r=Math.max(r,Math.min(r+.75,Math.max(ray(hd,Q,d),ray(hd,Q,d2))))}if(o.face&&a>1.15)for(const h of[.5,1,1.5])r=Math.max(r,Math.min(r+1.2,ray(hd,add3(O,pl.U,h0-h),d)));raw[i]=r}
 // smooth, even outline: a few waves, then let out until nothing pokes through
 const nw=6,A=[];for(let n=0;n<nw;n++){let q=0;for(let i=0;i<=M;i++)q+=raw[i]*Math.cos(n*i/M*PI)*(i===0||i===M?.5:1);A.push(q*(n?2:1)/M)}
 const sm=a=>A.reduce((q,v,n)=>q+v*Math.cos(n*a),0);let gap=0;for(let i=0;i<=M;i++)gap=Math.max(gap,raw[i]-sm(i/M*PI));
 const room=(o.room||1),R_=a=>(sm(a)+Math.min(gap,.5)+(o.face?.36:.42))*room/K;
 const L=361,pts=[],cum=[0];for(let i=0;i<L;i++){const a=i/(L-1)*PI,r=R_(a);pts.push([Math.sin(a)*r,Math.cos(a)*r]);if(i)cum.push(cum[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]))}
 const E=[];let j=0;for(let i=0;i<L;i++){const q=cum[L-1]*i/(L-1);while(j<L-2&&cum[j+1]<q)j++;const f=cl((q-cum[j])/(cum[j+1]-cum[j]));E.push([mixn(pts[j][0],pts[j+1][0],f),mixn(pts[j][1],pts[j+1][1],f),mixn(j,j+1,f)/(L-1)*PI])}
 E[0][0]=0;E[L-1][0]=0;const inv=[];{let q=0;for(let i=0;i<L;i++){const a=i/(L-1)*PI;while(q<L-2&&E[q+1][2]<a)q++;inv.push((q+cl((a-E[q][2])/(E[q+1][2]-E[q][2])))/(L-1)*PI)}}
 const at=(t,k)=>{t=Math.atan2(Math.sin(t),Math.cos(t));const u=Math.abs(t)/PI*(L-1),i=Math.min(L-2,Math.floor(u)),f=u-i;return mixn(E[i][k],E[i+1][k],f)*(k===0&&t<0?-1:1)};
 const c=hd.c.map(x=>x*sz),F={hd,k:K,O,U:pl.U,F:pl.F,a:pl.a,E:t=>[at(t,0),at(t,1)],ox:Math.max(...E.map(e=>e[0])),oz:(E[0][1]-E[L-1][1])/2,
  N:t=>{const e=.02,a=F.E(t-e),b=F.E(t+e);let x=-(b[1]-a[1]),z=b[0]-a[0];const l=Math.hypot(x,z)||1;return[x/l,z/l]},
  inv:(x,z)=>{const a=Math.atan2(x,z),u=Math.abs(a)/PI*(L-1),i=Math.min(L-2,Math.floor(u));return mixn(inv[i],inv[i+1],u-i)*Math.sign(a||1)},
  out:(x,y,z)=>[O[0]+K*x,O[1]+K*(y*pl.U[1]+z*pl.F[1]),O[2]+K*(y*pl.U[2]+z*pl.F[2])],
  into:p=>{const d=[p[0]-O[0],p[1]-O[1],p[2]-O[2]];return[d[0]/K,dot3(d,pl.U)/K,dot3(d,pl.F)/K]},
  // move a point of the hat out of the head along the line from the middle of the skull
  push:(x,y,z,g,soft=.45,hug=0)=>{const p=F.out(x,y,z),d=[p[0]-c[0],p[1]-c[1],p[2]-c[2]],l=Math.hypot(...d)||1,e=(hd.rho(...d)+g*K-l)/K,q=e<=-soft?hug*Math.min(0,e+soft):e>=soft?e:(e+soft)**2/(4*soft);if(!q)return[x,y,z];const s=(l+q*K)/l;return F.into([c[0]+d[0]*s,c[1]+d[1]*s,c[2]+d[2]*s])}};
 F.sit=F.into([0,m.top*sz,m.c[2]*sz])[1];F.eye=F.into([m.eye[0]*sz,m.eye[1]*sz,m.eye[2]*sz]);F.forehead=F.into([0,(m.brow+1.7)*sz,m.browZ*sz])[1];return F}
/* last step on the finished low-poly faces: any face that still dips into the skin has its corners moved out */
function settle(pos,idx,F,{skip=[],kin=[],g=.48}={}){
 const hd=F.hd,c=hd.c.map(x=>x*hd.size),n=pos.length/3,H=[],key=new Map(),grp=new Int32Array(n);for(let i=0;i<n;i++){const k=[0,1,2].map(e=>Math.round(pos[i*3+e]*20)).join();if(!key.has(k)){key.set(k,key.size)}grp[i]=key.get(k);H.push(F.out(pos[i*3],pos[i*3+1],pos[i*3+2]))}
 let left=0,most=0;const tot=new Float32Array(key.size);for(let it=0;it<10;it++){const mv=new Float32Array(key.size);left=0;
  for(let t=0;t<idx.length;t+=3){if(skip.some(q=>t>=q[0]&&t<q[1]))continue;const a=H[idx[t]],b=H[idx[t+1]],d=H[idx[t+2]],e=Math.max(Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]),Math.hypot(a[0]-d[0],a[1]-d[1],a[2]-d[2]),Math.hypot(d[0]-b[0],d[1]-b[1],d[2]-b[2]));if(Math.min(hd.depth(a),hd.depth(b),hd.depth(d))<-e)continue;const s=cl(Math.ceil(e/.5),1,14);
   for(let i=0;i<=s;i++)for(let j=0;j<=s-i;j++){const w=[i/s,j/s,1-(i+j)/s],p=[0,1,2].map(q=>a[q]*w[0]+b[q]*w[1]+d[q]*w[2]),dp=hd.depth(p)+g;if(dp>.004){left++;const q=dp/(w[0]**2+w[1]**2+w[2]**2);for(let e2=0;e2<3;e2++){const G=grp[idx[t+e2]];mv[G]=Math.max(mv[G],Math.min(q*w[e2],1.4-tot[G]))}}}}
  for(let i=0;i<mv.length;i++)tot[i]+=mv[i];
  if(!left)break;for(let i=0;i<n;i++){const m=mv[grp[i]];if(!m)continue;most=Math.max(most,m);const p=H[i],d=[p[0]-c[0],p[1]-c[1],p[2]-c[2]],l=Math.hypot(...d);H[i]=[0,1,2].map(e=>p[e]+d[e]/l*m)}}
 for(const[i,j]of kin)if(j!==undefined){const p=F.out(pos[j*3],pos[j*3+1],pos[j*3+2]);H[i]=H[i].map((v,e)=>v+H[j][e]-p[e])}
 for(let i=0;i<n;i++){const q=F.into(H[i]);pos[i*3]=q[0];pos[i*3+1]=q[1];pos[i*3+2]=q[2]}
 return{left,most}}
/* ---------- crown and brim maths (hat units) ---------- */
const nz3=(x,y,z)=>{const f=(a,b,c)=>Math.sin(a*1.7+1.3*Math.sin(b*1.1+c*.7))*Math.cos(b*1.9+1.1*Math.sin(c*1.3+a*.6));return .6*f(x,y,z)+.3*f(x*2.1+3,y*2.2,z*2+1)+.15*f(x*4.3,y*4.1+2,z*4.4)};
function makeCrown(P,d,seed,rows){
 const ox=P.F.ox,oz=P.F.oz,K=700,pr=[],py=[],al=[0];
 for(let i=0;i<=K;i++){const a=(1-i/K)*PI/2,c=Math.cos(a),s=Math.sin(a),r=Math.pow(Math.pow(c,P.n)+Math.pow(s,P.n),-1/P.n);pr.push(i?r*c:0);py.push(i===K?0:r*s)}
 const rad=(p,y)=>p*mixn(1,P.top,y)*(1+P.bulge*Math.sin(PI*Math.pow(cl(y),.85)));
 for(let i=1;i<=K;i++)al.push(al[i-1]+Math.hypot((rad(pr[i],py[i])-rad(pr[i-1],py[i-1]))*(ox+oz)/2,(py[i]-py[i-1])*P.H));
 const tot=al[K],st=P.open*tot,qs=[];let j=0;
 for(let r=0;r<=rows;r++){const t=st+(tot-st)*r/rows;while(j<K-1&&al[j+1]<t)j++;const f=cl((t-al[j])/Math.max(1e-6,al[j+1]-al[j]));qs.push([mixn(pr[j],pr[j+1],f),mixn(py[j],py[j+1],f)])}
 const cor=al[K>>1],np=d.panels,cr=Math.min(P.crease,P.H*.4),sl=P.slouch;
 const fn=(th,r)=>{
  let[p,y]=qs[r];const s=Math.sin(th),c=Math.cos(th),cf=Math.max(0,c);let q=rad(p,y);
  q*=1+P.front*cf*cf*4*y*(1-y)*.6*ss(0,.4,p)+0;
  if(np&&P.puff){const w=TAU/np,g=(th+PI)/w;let ds=Math.abs(g-Math.round(g))*w;if(d.frontOne&&Math.abs(th)<w)ds=w-Math.abs(th);q*=1-P.puff*.11*ga(ds/.16)*ss(0,.35,p)*ss(0,.12,y)*(1-.3*y)}
  const e_=P.F.E(th);let x=q*e_[0],z=q*e_[1],h=y;
  z+=P.bulF*Math.pow(cf,1.2)*Math.sin(PI*Math.pow(cl(y),.62))*ss(0,.3,p)+P.shift*y*y;x+=P.lean*y;
  h=P.H*y*(1+P.tilt*(q*c));
  const m=ss(.62,.98,y),nx=x/(ox*P.top),nzz=z/oz;
  if(cr)h-=cr*ga(nx/P.creW)*m*(1-.25*ss(.2,.9,-nzz))*(1+.12*ss(.3,.8,nzz));
  if(P.dents)h-=P.dents*(ga((nx-.66)/.24)+ga((nx+.66)/.24))*ga((nzz+.05)/.55)*m,x*=1-.035*P.dents*ga((y-.8)/.3)*ga(c/.7);
  if(P.pinch){const g=ga((Math.abs(th)-.72)/.36)*ga((y-.84)/.26)*ss(.02,.45,p);x-=Math.sign(th)*P.pinch*g*1.1;z-=P.pinch*g*.45}
  if(P.tele){const ro=Math.hypot(nx,nzz/P.top);h-=P.tele*ga((ro-.62)/.15)*m}
  if(sl){const a=nz3(x*.26+seed,h*.42,z*.26),b=nz3(x*.12+seed*2,h*.75+4,z*.12),e=ss(.0,.22,y)*ss(0,.25,p+.12);const k=sl*e;const kp=k*ss(0,.25,p);x+=kp*(a*.8+b*.4)*s;z+=kp*(a*.8+b*.4)*c;h+=k*(b*.55)*(.4+y)}
  h+=P.arch*cf*cf*Math.pow(1-y,2);
  if(P.faceH){const b=P.baseY(th);h=b+h*(1-b/(P.H*(1+P.tilt*c*.5)+1e-6))}
  if(P.pts&&P.open){const f=1-r/rows,k=Math.pow(Math.abs(Math.cos(th*4)),1.6);h+=(P.pts*k-.5)*f*f;const e=1+.10*f*f*k*P.pts/5;x*=e;z*=e}
  if(P.F)return P.F.push(x,h,z,P.faceH?.4:.46,.45+1.3*P.dp,P.faceH?mixn(.93,P.hug,ss(1.3,2.1,Math.abs(th)))*(1-ss(P.sit*.72,P.sit*.95,h))*(.45+.55*ss(0,4.5,h)):P.hug*(1-ss(P.sit*.25,P.sit*.7,h)));
  if(P.rb){ // keep the shell outside the head: push along rays from inside it, so nothing folds
   const g=HD.gap,A=HD.r+g,To=P.sit+g,f=HD.f+g,cy=P.sit-HD.r,rho=Math.hypot(x,z),L=Math.hypot(rho,h-cy)||1,u=rho/L,v=(h-cy)/L;
   let t=Math.min(u>1e-4?A/u:1e9,v>1e-4?(To-cy)/v:1e9);
   if(t*u>A-f&&cy+t*v>To-f){const X=A-f,Y=To-f-cy,b=u*X+v*Y;t=b+Math.sqrt(Math.max(0,b*b-X*X-Y*Y+f*f))}
   const k=.45,e=t-L;let q2=e<=-k?0:e>=k?e:(e+k)*(e+k)/(4*k);if(q2){const m=(L+q2)/L;x*=m;z*=m;h=cy+(h-cy)*m}}
  return[x,h,z];
 };
 return{fn,rows,ox,oz,W:tot,st,cor,crDepth:(x,z,y)=>cr*ga(x/(ox*P.top)/P.creW)*ss(.62,.98,y),ys:qs};
}
function makeBrim(P,C,seed){
 const thm=Math.min(1.36,P.F.inv(Math.sin(1.0),Math.cos(1.0)));
 const wR=t=>{const c=Math.cos(t),s=Math.sin(t);return P.wF*Math.max(0,c)**2+P.wB*Math.max(0,-c)**2+P.wS*s*s};
 const wL=t=>{const a=Math.abs(t)/thm;return a<1?P.bill*Math.pow(1-Math.pow(a,2.6),mixn(.56,1.7,cl(wR(t)/4))):0};
 const lim=24-C.ox,W=t=>{const a=wR(t),b=wL(t),w=a+b*(1-.35*cl(a/14)),k=1.6;return w<lim-k?w:w>lim+k?lim:lim-(lim+k-w)**2/(4*k)-0};
 const col=(t,n)=>{ // mid-surface along one ray: point, normal
  const s=Math.sin(t),c=Math.cos(t),a=wR(t),b=wL(t),w=W(t),E0=P.F.E(t);let[nx,nz]=P.F.N(t);
  const bl=b/(a+b+1e-6);let bx=s*.34,bz=1,bL=Math.hypot(bx,bz);let dx=mixn(nx,bx/bL,bl),dz=mixn(nz,bz/bL,bl);const dl=Math.hypot(dx,dz);dx/=dl;dz/=dl;
  const f=Math.max(0,c)**2,k=Math.max(0,-c)**2,si=s*s,sl=P.slF*f+P.slB*k+P.slS*si,cu=P.cuF*f+P.cuB*k+P.cuS*si+P.tri*Math.pow(.5-.5*Math.cos(3*t),1.3);
  const cf=Math.max(0,c),x0=E0[0],z0=E0[1],y0=P.arch*cf*cf+P.baseY(Math.abs(t)>PI?0:t);let r=-.25,y=0;const out=[];
  for(let j=0;j<=n;j++){const q=j/n,a_=sl+cu*Math.pow(q,P.cuP);if(j){const qm=(j-.5)/n,am=sl+cu*Math.pow(qm,P.cuP);r+=Math.cos(am)*(w+.25)/n;y+=Math.sin(am)*(w+.25)/n}
   const x=x0+dx*r,z=z0+dz*r,big=cl(w/14)*Math.pow(q,1.6);
   const wv=P.wave*(.5*Math.sin(5*t+seed*1.7)+.35*Math.sin(3*t+seed*3.1)+.25*Math.sin(8*t+seed*.9))*(w>9?1:.45)*(w>9?big:Math.pow(q,1.6));
   // (the bill's droop fades out where it narrows, or its ends dig into her temples)
   const pp=P.F.push(x,y0+y+wv-P.bCurve*(x/C.ox)**2*q*bl*ss(.6,5,w),z,.42,.2);out.push([pp[0],pp[1],pp[2], x0+dx*w*q,z0+dz*w*q, a_,dx,dz,w*q])}
  return out;
 };
 return{W,col,wR};
}

/* ---------- grid meshes ---------- */
// fn(i,j)->[x,y,z]; u runs left to right seen from outside, v runs down/out
const META=new WeakMap(),meta=(G,o)=>{META.set(G,{...META.get(G),...o});return G};
const mg=gs=>{let off=0;const parts=gs.map(g=>{const p={...META.get(g),off};off+=g.attributes.position.count;return p});return meta(mergeGeometries(gs),{parts})};
function grid(w,h,fn,o={}){
 const n=(w+1)*(h+1),P=new Float32Array(n*3),Nn=new Float32Array(n*3),U=new Float32Array(n*2),id=(i,j)=>j*(w+1)+i;
 for(let j=0;j<=h;j++)for(let i=0;i<=w;i++){const p=fn(i,j),k=id(i,j);P.set([p[0],p[1],p[2]],k*3);U[k*2]=o.u?o.u(i,j):i/w;U[k*2+1]=o.v?o.v(i,j):j/h}
 const g=(i,j)=>{const k=id(i,j)*3;return[P[k],P[k+1],P[k+2]]};
 for(let j=0;j<=h;j++)for(let i=0;i<=w;i++){
  let a,b;if(o.wrap){a=g((i-1+w)%w,j);b=g((i+1)%w,j)}else{a=g(Math.max(0,i-1),j);b=g(Math.min(w,i+1),j)}
  let c,e;if(o.wrapV){c=g(i,(j-1+h)%h);e=g(i,(j+1)%h)}else{c=g(i,Math.max(0,j-1));e=g(i,Math.min(h,j+1))}
  const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=e[0]-c[0],vy=e[1]-c[1],vz=e[2]-c[2];
  let x=vy*uz-vz*uy,y=vz*ux-vx*uz,z=vx*uy-vy*ux,l=Math.hypot(x,y,z)||1;const f=o.flip?-1:1;Nn.set([x/l*f,y/l*f,z/l*f],id(i,j)*3)}
 if(o.pole){let x=0,y=0,z=0;for(let i=0;i<w;i++){const k=id(i,1)*3;x+=Nn[k];y+=Nn[k+1];z+=Nn[k+2]}const l=Math.hypot(x,y,z)||1;for(let i=0;i<=w;i++)Nn.set([x/l,y/l,z/l],i*3)}
 const I=[];
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){if(o.skip&&o.skip(i,j))continue;const a=id(i,j),b=id(i,j+1),c=id(i+1,j),d=id(i+1,j+1);
  if(o.flip){if(!(o.pole&&j===0))I.push(a,c,b);I.push(b,c,d)}else{if(!(o.pole&&j===0))I.push(a,b,c);I.push(b,d,c)}}
 const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(P,3));G.setAttribute('normal',new THREE.BufferAttribute(Nn,3));G.setAttribute('uv',new THREE.BufferAttribute(U,2));G.setIndex(I);
 meta(G,{w,h,wrap:o.wrap});return{G,P,N:Nn,w,h,id};
}

/* ---------- the hat: named parts, low in triangles ---------- */
const Q={cu:56,cr:18,br:7,s:.3};
class Hat{
 constructor(){this.q=3;this.parts=[]}
 // a part's stand-in for a material: its name and, for plain parts, its own colour
 mat(name,_a,_b,o={}){return{name,color:o.color,clone(){return{...this}}}}
 add(G,m,name){this.parts.push({name,G,color:m&&m.color});return G}
 build(S){this.B=this.BD=null;this.parts=[];
  const{P,d}=resolve(S),q=Q,sd=S.seed%97,C=makeCrown(P,d,sd,q.cr),W=q.cu,H=q.cr;this.P=P;this.d=d;
  const th=i=>-PI+TAU*i/W,sf=S.surf;
  const g=grid(W,H,(i,j)=>C.fn(i===W?-PI:th(i),j),{wrap:true,pole:!P.open});
  // row means for the cloth metric
  const Rm=[],bm=[C.st];for(let j=0;j<=H;j++){let s=0,b=0;for(let i=0;i<W;i++){const k=g.id(i,j)*3,l=g.id(i+1,j)*3;s+=Math.hypot(g.P[k]-g.P[l],g.P[k+1]-g.P[l+1],g.P[k+2]-g.P[l+2]);if(j){const u=g.id(i,j-1)*3;b+=Math.hypot(g.P[k]-g.P[u],g.P[k+1]-g.P[u+1],g.P[k+2]-g.P[u+2])}}Rm.push(s/TAU);if(j)bm.push(bm[j-1]+b/W)}
  const bW=bm[H],B=makeBrim(P,C,sd);
  let mw=0;for(let i=0;i<64;i++)mw=Math.max(mw,B.W(i/64*TAU));const brim=mw>.35;
  const ctx={cor:C.cor*(bW/C.W)};
  const cm=this.mat('Crown');this.add(g.G,cm,'Crown');
  // lining
  const ls=this.q===3?2:1,li=grid(W,H/ls,(i,j)=>{j*=ls;const k=g.id(i,j)*3,e=(P.open?ss(0,1.5,j):1)*ss(H,H-2,j)*.2+.02;return[g.P[k]-g.N[k]*e,g.P[k+1]-g.N[k+1]*e,g.P[k+2]-g.N[k+2]*e]},{wrap:true,flip:true,pole:!P.open});
  this.add(li.G,null,'Lining');
  // brim
  if(brim){
   const K=512,cum=[0];for(let i=0;i<K;i++){const t=-PI+TAU*(i+.5)/K,w=B.W(t);cum.push(cum[i]+.05+(9+w)*cl(w/1.2)/9)}
   const ths=[];let a=0;for(let i=0;i<=W;i++){const t=cum[K]*i/W;while(a<K-1&&cum[a+1]<t)a++;ths.push(-PI+TAU*(a+(t-cum[a])/(cum[a+1]-cum[a]))/K)}ths[W]=PI;
   const lo=this.q===3,n=q.br+Math.round(cl((mw-8)/14)*q.br*.6),E=lo?1:q.s>.6?4:2,cols=ths.map((t,i)=>B.col(i===W?-PI:t,n)),wd=ths.map(t=>B.W(t));
   const mid=grid(W,n,(i,j)=>cols[i][j],{wrap:true});
   const tk=i=>P.th*ss(0,1.1,wd[i]);const bnd=(i,j)=>d.bind>.05&&wd[i]*(1-j/n)<d.bind?.06:0;
   const tan=(i)=>{const p=cols[i][n],o=cols[i][n-1];let x=p[0]-o[0],y=p[1]-o[1],z=p[2]-o[2],L=Math.hypot(x,y,z)||1;return[x/L,y/L,z/L]};
   const sk=i=>wd[i]<.9&&wd[i+1]<.9;   // a bill stops where it is thinner than a line
   const off=(i,j,s)=>{const k=mid.id(i,j)*3,p=cols[i][j],t=(tk(i)/2+bnd(i,j)*ss(0,1,wd[i]))*s;return[p[0]+mid.N[k]*t,p[1]+mid.N[k+1]*t,p[2]+mid.N[k+2]*t]};
   const T_=n+E,top=grid(W,T_,(i,j)=>{if(j<=n)return off(i,j,1);const f=lo?PI*.5:(j-n)/E*PI,k=mid.id(i,n)*3,p=cols[i][n],t=tan(i),h=tk(i)/2+(d.bind>.05?.06*ss(0,1,wd[i]):0),c=Math.cos(f)*h,s=Math.sin(f)*h;return[0,1,2].map(a=>p[a]+mid.N[k+a]*c+t[a]*s)},{wrap:true,skip:sk});
   const un=grid(W,n+1,(i,j)=>{if(j<=n)return off(i,j,-1);const k=top.id(i,T_)*3;return[top.P[k],top.P[k+1],top.P[k+2]]},{wrap:true,flip:true,skip:sk});   // meets the top side at the edge
   const RR=(m,i,j)=>{const a=m.id(Math.max(0,i-1),j)*3,b=m.id(Math.min(W,i+1),j)*3,dt=ths[Math.min(W,i+1)]-ths[Math.max(0,i-1)];return Math.max(.05,Math.hypot(m.P[a]-m.P[b],m.P[a+1]-m.P[b+1],m.P[a+2]-m.P[b+2])/Math.max(dt,1e-5))};
   this.B={mid,cols,ths,wd,n,top,un};
   this.add(top.G,null,'Brim');
   this.add(un.G,null,'Underbrim');
  }
  this.K={g,li,bm,Rm,bW,W,H,cor:ctx.cor};this.wide=brim&&d.rows>1;this.rows=d.rows;
  // sampling the crown surface at angle t, h cm above the base, pushed out by o
  const at=(t,h,o)=>{let u=((t+PI)/TAU)%1;if(u<0)u++;u*=W;const i=Math.floor(u)%W,f=u-Math.floor(u),b=Math.max(bm[0],bW-h);let j=H-1;while(j>0&&bm[j]>b)j--;const e=cl((b-bm[j])/(bm[j+1]-bm[j]));const r=[],nn=[];
   for(let a=0;a<3;a++){const v=(A,x,y)=>A[g.id(x,y)*3+a],m=A=>mixn(mixn(v(A,i,j),v(A,i+1,j),f),mixn(v(A,i,j+1),v(A,i+1,j+1),f),e);r[a]=m(g.P);nn[a]=m(g.N)}
   const L=Math.hypot(...nn)||1;return{p:r.map((x,a)=>x+nn[a]/L*o-(h<0&&a===1?-h:0)),n:nn.map(x=>x/L)}};
  this.at=at;
  // band
  let bandRT=null,bh=Math.min(P.bandH,bW*.6),bs=sf[3];const bt=d.band,Rb=Rm[H];
  if(['Ribbon','Leather','Plate','Cuff','Scarf'].includes(bt)&&bh>.3){
   const tk={Ribbon:this.q===3?.24:.13,Leather:.3,Plate:.34,Cuff:.62,Scarf:.34}[bt],K=this.q===3?(bt==='Ribbon'||bt==='Leather'||bt==='Plate'?bh>2.6?3:1:4):bt==='Ribbon'?6:bt==='Leather'||bt==='Plate'?6:16,rowsN=K+4,h0=bt==='Cuff'?-.35:.12,h1=h0+bh;
   const pf=[];for(let j=0;j<=rowsN;j++){let h,o;if(j===0){h=h1;o=bt==='Cuff'?-.3:-.05}else if(j===1){h=h1;o=tk*.55}else if(j===rowsN){h=h0;o=P.faceH?-.1:-.05}else if(j===rowsN-1){h=h0;o=tk*.55}else{const f=(j-2)/(rowsN-4);h=mixn(h1-tk*.25,h0+tk*.25,f);o=tk;if(bt==='Cuff')o+=.22*Math.sin(PI*f);if(bt==='Scarf')o+=0}pf.push([h,o])}
   const bg=grid(W,rowsN,(i,j)=>{let[h,o]=pf[j];const t=i===W?-PI:th(i);if(bt==='Scarf'&&j>1&&j<rowsN-1)o+=.13*Math.sin(h*7+1.2*Math.sin(t*3+sd)+t*2)+.06*Math.sin(h*13-t*4);return at(t,h,o+.03).p},{wrap:true});
   
   bandRT=1;
   this.bandMat=this.mat('Band');this.add(bg.G,this.bandMat,'Band');this.BD={bg,pf,rowsN,h1,bt};
  }
  // ropes
  if(bt==='Rope'||bt==='Braid'){
   const full=B.wR(PI/2)>1.2||!brim,n=bt==='Braid'?2:1,lim=full?PI:1.3,rad=.36;const gs=[];
   for(let q_=0;q_<n;q_++){const n1=Math.round(W*(this.q===3?1:full?1.6:1)),m1=this.q===3?5:q.s>.7?12:7;
    const rg=grid(n1,m1,(i,j)=>{const t=-lim+2*lim*(full?i%n1:i)/n1,a=j/m1*TAU,wob=1+.13*Math.cos(3*(a)+3*TAU*t*Rb/1.15),e=full?1:Math.sqrt(cl((1-Math.abs(t)/lim)*22+.02));const c=at(t,.42+q_*.74+(full?0:.1),rad*.85+.05);const up=[0,1,0],r=rad*wob*e;return[0,1,2].map(k=>c.p[k]+c.n[k]*Math.sin(a+PI)*-r+up[k]*Math.cos(a)*r)},{wrap:full,wrapV:true});
    gs.push(rg.G)}
   const G=mg(gs);gs.forEach(x=>x.dispose());this.add(G,null,'Rope');
  }
  const frame=(t,h,o)=>{const a=at(t,h,o),n=new THREE.Vector3(...a.n).normalize(),x=new THREE.Vector3(P.F.N(t)[1],0,-P.F.N(t)[0]);x.addScaledVector(n,-x.dot(n)).normalize();const y=new THREE.Vector3().crossVectors(n,x);return new THREE.Matrix4().makeBasis(x,y,n).setPosition(...a.p)};
  const metal=()=>this.mat('Metal');
  const t0=1.35,hc=bandRT?.12+bh/2:1.4,sideOK=bandRT||bt==='Rope'||bt==='Braid';
  // bow
  if(d.side==='Bow'&&bandRT){
   const gs=[],w=bh*.94,L=Math.max(2.6,bh*1.05),tk=.3;const pt=(x,y,z)=>{const a=at(t0+x/Rb,hc+y,tk+z);return a.p};const uv=(x,v)=>.5+(t0+x/Rb)/TAU;
   for(const s of[-1,1]){const n=this.q===3?12:26,m=this.q===3?2:5;gs.push(grid(m,n,(i,j)=>{const a=j/n*TAU,r=(1-Math.cos(a))/2,x=s*L*r,pin=.60+.40*ss(0,.7,r),y=(i/m-.5)*w*pin,z=.30*Math.sin(a)*(.35+.65*Math.sqrt(r))+.32+.10*r;return pt(x,y,z)},{flip:s<0?false:true,u:(i,j)=>.70+s*(j/n)*L*2/(TAU*Rb),v:(i)=>.06+.88*(i/m)}).G)}
   const kn=this.q===3?4:8;gs.push(grid(kn,kn,(i,j)=>{const x=(i/kn-.5)*1.5*(.8+.2*bh/4),y=(.5-j/kn)*w*.98,e=Math.sqrt(Math.max(0,1-Math.pow(Math.abs(i/kn*2-1),4)));return pt(x,y,.1+.62*e)},{u:(i)=>.62+i/kn*.03,v:(i,j)=>.05+.9*j/kn}).G);
   const G=mg(gs);gs.forEach(x=>x.dispose());const bm_=this.bandMat.clone();bm_.name='Bow';this.add(G,bm_,'Bow');
  }
  if(d.side==='Buckle'&&bandRT&&bt!=='Cuff'){
   const lq=this.q===3,gs=[],r=bh/2+.32,sh=new THREE.Shape(),rr=(p,w,h,c)=>{p.moveTo(-w+c,-h);p.lineTo(w-c,-h);p.quadraticCurveTo(w,-h,w,-h+c);p.lineTo(w,h-c);p.quadraticCurveTo(w,h,w-c,h);p.lineTo(-w+c,h);p.quadraticCurveTo(-w,h,-w,h-c);p.lineTo(-w,-h+c);p.quadraticCurveTo(-w,-h,-w+c,-h)};
   rr(sh,r*.95,r,.35);const ho=new THREE.Path();rr(ho,r*.95-.34,r-.34,.2);sh.holes.push(ho);
   const bk=new THREE.ExtrudeGeometry(sh,{depth:.12,bevelEnabled:true,bevelSize:.06,bevelThickness:.08,bevelSegments:lq?1:3,curveSegments:lq?1:6});const pin=new THREE.CapsuleGeometry(.1,r*1.5,lq?1:4,lq?4:8).rotateZ(PI/2).translate(.1,0,.22).toNonIndexed(),tip=new THREE.BoxGeometry(.5,bh*.55,.12).translate(r*2.1,0,.05).toNonIndexed();
   const pa=bk.index?bk.toNonIndexed():bk;const G=mg([pa,pin,tip]);const fb=frame(t0,hc+.36,.36);G.applyMatrix4(fb);meta(G,{card:fb});this.add(G,metal(),'Buckle');
  }
  if(d.side==='Studs'&&sideOK){const n=Math.round(TAU*Rb/2.6),gs=[];for(let i=0;i<n;i++)gs.push(new THREE.SphereGeometry(.42,this.q===3?6:14,this.q===3?2:7,0,TAU,0,PI/2).rotateX(PI/2).scale(1,1,.6).applyMatrix4(frame(i/n*TAU,hc,bt==='Leather'?.32:.2)));this.add(mg(gs),metal(),'Studs')}
  if(d.side==='Feather'){
   const Lf=12,fr=frame(t0+.1,hc,.42);const fw=y=>Math.max(.05,Math.pow(Math.sin(PI*Math.pow(y,.72)),.55)*(.86-.25*y)-.05||.05),fa=this.q===3?2:8,fb=this.q===3?10:28,fg=grid(fa,fb,(i,j)=>{const y=j/fb,x=(i/fa*2-1)*1.5*(this.q===3?fw(y):1),v=new THREE.Vector3(1.5*x-1.6*y*y*1.4+y*-3.5,y*Lf*.93-.5,.35-.12*Math.abs(x)+y*y*1.9).applyMatrix4(fr);return[v.x,v.y,v.z]},{flip:true,u:this.q===3?(i,j)=>.5+(i/fa-.5)*fw(j/fb):undefined});
   let FG=fg.G;if(this.q===3){const b=fg.G.clone(),x=b.index.array,n=b.attributes.normal;for(let i=0;i<x.length;i+=3){const t=x[i];x[i]=x[i+1];x[i+1]=t}for(let i=0;i<n.array.length;i++)n.array[i]*=-1;FG=mg([fg.G,b]);fg.G.dispose();b.dispose()}this.add(FG,null,'Feather')}
  // closure strap
  if(d.strap){
   const n=this.q===3?8:24,sg=grid(n,6,(i,j)=>{const t=PI+(i/n-.5)*(10/Rb),h=[2,2,1.95,1.2,.45,.4,.4][j],o=[-.1,.1,.18,.18,.18,.1,-.1][j];return at(t,h,o-.06).p});
   const gs=[sg.G.toNonIndexed()];for(let i=-3;i<=3;i++)gs.push(new THREE.CylinderGeometry(.17,.21,.26,this.q===3?5:14).rotateX(PI/2).applyMatrix4(frame(PI+i*.8/Rb,1.2,.2)).toNonIndexed());
   const m=null;this.add(mg(gs),m,'Strap')}
  // top ornament
  const top=at(0,1e3,0),tn=new THREE.Vector3(g.N[0],g.N[1],g.N[2]);const tf=new THREE.Matrix4().makeRotationFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),tn)).setPosition(g.P[0],g.P[1],g.P[2]);
  if(d.top==='Button'||d.top==='Stem'){
   const b=d.top==='Button',G=b?new THREE.SphereGeometry(.78,this.q===3?10:24,this.q===3?3:10,0,TAU,0,PI/2).scale(1,.52,1).translate(0,-.03,0):new THREE.CapsuleGeometry(.2,1.1,this.q===3?1:6,this.q===3?6:12).translate(0,.55,0);
   meta(G,{cuv:G.attributes.uv.array.slice(),size:b?[4,1.2]:[1.6,1.6],low:k=>(b?new THREE.ConeGeometry(.82,.5,k>.6?8:6,1,true).translate(0,.2,0):new THREE.CylinderGeometry(.14,.24,1.5,4).translate(0,.7,0)).applyMatrix4(tf)});const p=G.attributes.position,u=G.attributes.uv,cu=d.meshB?.5:d.panels?(Math.floor(d.panels*.75)+.5)/d.panels:.72,v=d.meshB?.3:.72;for(let i=0;i<p.count;i++)u.setXY(i,cu+p.getX(i)/(TAU*Rm[Math.round(H*v)]),v+(b?p.getZ(i):p.getY(i)-.5)/bW);
   G.applyMatrix4(tf);const m=cm;this.add(G,m,'Button')}
  if(d.top==='Pom-pom'&&this.q===3){
   const G=new THREE.IcosahedronGeometry(3,3),p=G.attributes.position,v=new THREE.Vector3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const a=Math.sin(v.x*37.1+v.y*17.7+v.z*29.3)*43758.5;v.multiplyScalar(.9+.2*(a-Math.floor(a)));p.setXYZ(i,v.x,v.y+2.4,v.z)}const n=G.attributes.normal,u=G.attributes.uv;G.computeVertexNormals();for(let i=0;i<p.count;i++){v.set(p.getX(i),p.getY(i)-2.4,p.getZ(i)).normalize();n.setXYZ(i,v.x*.8+n.getX(i)*.2,v.y*.8+n.getY(i)*.2,v.z*.8+n.getZ(i)*.2);u.setXY(i,.3+(v.x+v.z*.6)*3/(TAU*Rb),.5+v.y*.42)}G.normalizeNormals();
   G.applyMatrix4(tf);this.add(G,bandRT?this.bandMat:null,'Pom-pom')}
  this.extras(S,P,d,{at,g,bm,bW,Rb,C,B,W,H,ctx,metal,bandRT,bh,hc,q,frame,tf});
  return this;
 }
 /* horns, antlers, ears, crests, guards */
 extras(S,P,d,X){
  const{at,g,bm,bW,Rb,C,H,ctx,metal,bandRT,hc,frame,tf}=X,lo=this.q===3,fine=this.q===2,ax=S.ax||AX,sf=S.surf[4],bs=S.surf[3],V=THREE.Vector3,v3=(x,y,z)=>new V(x,y,z);
  const plain=(n,c)=>this.mat(n,null,null,{color:c});
  // root on the crown: f 0 at the band, 1 at the crown's centre
  const root=(t,f,sink=.5)=>{const span=Math.min(bW-bm[0],17),b=bm[0]+(1-Math.min(.98,Math.max(.02,f)))*span,a=at(t,bW-b,-sink);const O=v3(P.F.N(t)[0],0,P.F.N(t)[1]);return{p:v3(...a.p),n:v3(...a.n).normalize(),O}};
  const sweep=(c,rad,o={})=>{ // c: points, rad: radii
   const L=c.length-1,m=o.m||(lo?5:fine?18:12),T_=c.map((p,i)=>c[Math.min(L,i+1)].clone().sub(c[Math.max(0,i-1)]).normalize());let a=v3(0,0,1);if(o.ref)a.copy(o.ref);if(Math.abs(a.dot(T_[0]))>.9)a=v3(1,0,0);
   const fr=T_.map(t=>{const A=(o.ref?o.ref.clone():a.clone());A.addScaledVector(t,-A.dot(t)).normalize();a=A;return[A,new V().crossVectors(t,A)]});
   return grid(m,L,(i,j)=>{const u=(i%m)/m*TAU,r=rad[j],[A,B]=fr[j],f=o.flat||1,p=c[j].clone().addScaledVector(A,Math.cos(u)*r*f).addScaledVector(B,Math.sin(u)*r*(o.wide?o.wide(j/L):1));return[p.x,p.y,p.z]},{wrap:true,flip:true,v:o.v})};
  const path=(p0,L,len,dir,sp)=>{const c=[p0.clone()];let p=p0.clone(),s=0;for(let i=0;i<L;i++)s+=sp?sp((i+.5)/L):1;for(let i=0;i<L;i++){const t=(i+.5)/L;p=p.clone().addScaledVector(dir(t).normalize(),len/s*(sp?sp(t):1));c.push(p)}return c};
  const Uv=v3(0,1,0),F=v3(0,0,1),mix3=(o,...a)=>{const r=v3(0,0,0);for(let i=0;i<a.length;i+=2)r.addScaledVector(a[i],a[i+1]);return r};
  let parts=[],hornLen=12,hornR=1.6,ridge=[0,0,0],hm=null,extra=[];
  const horn=(p0,L,len,r0,dir,o={})=>{L=lo?Math.max(3,Math.round(L*(o.lk||.38))):fine?L:Math.round(L*.6);const c=path(p0,L,len*ax.len,dir,o.sp),e=o.e||.8,R0=r0*ax.thick*(o.nk?1:Math.sqrt(ax.len)),rad=c.map((_,i)=>{const t=i/L;return Math.max(o.tip||.05,R0*(o.rf?o.rf(t):Math.pow(1-t,e)))});if(o.off)c.forEach((p,i)=>p.add(o.off(i/L)));const s=sweep(c,rad,o);meta(s.G,{key:o.sub&&!o.wide?'t':undefined,rows:o.sub&&!o.wide?3:undefined,sides:o.wide?4:o.flat<.5?4:undefined,wt:o.sub&&!o.wide?.8:1});parts.push(s.G);if(!o.sub&&!hm){hm=s;hornLen=len*ax.len;hornR=R0}return c};
  const type=d.horns,mk=()=>{parts=[];hm=null;extra=[];
   for(const s of[1,-1]){
    if(type==='Viking'||type==='Bull'){const bl=type==='Bull',r=root(s*1.5,.42+ax.pos,1);horn(r.p,30,bl?17:13,bl?2.1:2,t=>{const a=(bl?-.02:.05)-ax.spread+(bl?1.9:1.6)*ax.curl*Math.pow(t,bl?.9:1.15);return mix3(0,r.O,Math.cos(a),Uv,Math.sin(a),F,.12+(bl?.45:.28)*t)},{e:.72});ridge=[.05,bl?7:5,0]}
    if(type==='Ram'){const r=root(s*1.25,.60+ax.pos,1.1);horn(r.p,56,33,2.3,t=>{const a=.35+TAU*1.38*ax.curl*Math.pow(t,1.06);return mix3(0,Uv,Math.cos(a),F,-Math.sin(a),r.O,.27+ax.spread*.6+.1*t)},{e:.62,sp:t=>1-.62*t,lk:.3});ridge=[.17,26,0]}
    if(type==='Devil'){const r=root(s*.78,.72+ax.pos,.7);horn(r.p,22,7.2,1.35,t=>{const a=.75-ax.spread+1.25*ax.curl*t;return mix3(0,r.O,Math.cos(a),Uv,Math.sin(a),F,-.25*t)},{e:.8});ridge=[.05,8,0]}
    if(type==='Kudu'){const r=root(s*1.15,.72+ax.pos,.9),A=mix3(0,Uv,.95,r.O,.32+ax.spread,F,-.28).normalize(),a1=new V().crossVectors(A,F).normalize(),b1=new V().crossVectors(A,a1);horn(r.p,56,18,1.5,()=>A.clone(),{e:.75,lk:.25,off:t=>{const w=TAU*1.9*t*s,k=1.7*ax.curl*Math.min(1,t*4)*(1-.45*t);return mix3(0,a1,Math.sin(w)*k,b1,(1-Math.cos(w))*k*.8)}});ridge=[.08,16,2]}
    if(type==='Antelope'){const r=root(s*.95,.76+ax.pos,.7);horn(r.p,30,17,1.05,t=>mix3(0,Uv,1,r.O,.22+ax.spread,F,-.15-.75*ax.curl*t),{e:.6});ridge=[.16,30,0]}
    if(type==='Antlers'||type==='Jackalope'){const k=type==='Antlers'?1:.52,r=root(s*1.25,.64+ax.pos,.9);const bm_=horn(r.p,30,19*k,1.0*(k<1?.72:1),t=>{const a=1.0-ax.spread-.65*Math.sin(PI*Math.min(1,t*1.25))+.75*ax.curl*t*t;return mix3(0,r.O,Math.cos(a),Uv,Math.sin(a),F,-.55+1.25*t)},{e:.55,rf:t=>.95*Math.pow(1-t,.5)*.8+.2*(1-t)+.35*Math.exp(-t*30)});
     const L=bm_.length-1,tn=k<1?[[.3,4.2,.7],[.62,3.4,.35]]:[[.10,5.4,1.1],[.36,6.6,.75],[.56,6.2,.35],[.75,4.6,.05]];for(const[t,l,f]of tn){const p=bm_[Math.round(t*L)].clone();horn(p,12,l*k*1.05,.62*(k<1?.8:1)*(1-.35*t),q=>mix3(0,Uv,.75+.7*q,F,f*(1-.5*q)+.1,r.O,.28-.3*q),{e:.62,sub:1,lk:.34})}ridge=[0,0,0]}
    if(type==='Moose'){const r=root(s*1.3,.66+ax.pos,.9);const b=horn(r.p,16,5.5,1.05,t=>{const a=.35-ax.spread+.25*t;return mix3(0,r.O,Math.cos(a),Uv,Math.sin(a),F,-.1)},{rf:t=>1-.1*t,nk:1});const p=b[b.length-1],n0=mix3(0,F,.86,r.O,-.18*1,Uv,.42).normalize();
     const pc=horn(p.clone().addScaledVector(r.O,-.6),22,12.5,1,t=>{const a=.55-ax.spread+.7*ax.curl*t;return mix3(0,r.O,Math.cos(a),Uv,Math.sin(a),F,-.12)},{sub:1,ref:n0,flat:.45,wide:t=>.9+3.1*Math.pow(Math.sin(PI*Math.min(1,t*.86+.05)),.8),rf:t=>Math.min(1,Math.pow(1-t,.4)*1.15),nk:1,lk:.32});const L=pc.length-1;
     for(let i=0;i<6;i++){const t=.18+i*.155,c=pc[Math.round(t*L)],a=.55+.7*t,up=mix3(0,r.O,-Math.sin(a),Uv,Math.cos(a)),w=(.9+3.1*Math.pow(Math.sin(PI*Math.min(1,t*.86+.05)),.8))*.72*(i>4?.4:1);horn(c.clone().addScaledVector(up,w),9,3.8-.25*Math.abs(i-2),.62,q=>mix3(0,up,1,r.O,-.25+.24*i,F,.35*q),{sub:1,e:.6,lk:.34,nk:1})}
     horn(pc[Math.round(.12*L)],9,4.4,.6,q=>mix3(0,F,1,Uv,.1+.8*q,r.O,.2),{sub:1,e:.6,lk:.34,nk:1});ridge=[0,0,0]}
    if(type==='Kuwagata'){const r=root(s*.16,.36+ax.pos,-.25);horn(r.p,30,18,1,t=>{const a=.62-ax.spread*.6+1.05*ax.curl*Math.pow(t,1.2);return mix3(0,v3(s,0,0),Math.cos(a),Uv,Math.sin(a),F,.35-.45*t)},{ref:F,flat:.22,rf:t=>.75+.55*Math.sin(PI*Math.pow(t,1.6))-(t>.86?(t-.86)*8.6:0),nk:1,lk:.4,tip:.06});ridge=[0,0,0]}
    if(type==='Antennae'){const r=root(s*.7,.80+ax.pos,.3);const c=horn(r.p,24,13,.34,t=>{const a=1.25-ax.spread-.9*ax.curl*t*t;return mix3(0,r.O,Math.cos(a),Uv,Math.sin(a),F,.3*t)},{rf:()=>1,nk:1,lk:.4});const e=c[c.length-1];extra.push([new THREE.IcosahedronGeometry(1.25*ax.thick,lo?1:3).translate(e.x,e.y,e.z),'ball'])}
    if(type==='Jester'){const r=root(s*1.45,.70+ax.pos,2.6);const c=horn(r.p,30,18,4.9,t=>{const a=.75-ax.spread-2.0*ax.curl*Math.pow(t,1.15);return mix3(0,r.O,Math.cos(a)+.15,Uv,Math.sin(a),F,.1)},{e:.78,nk:1,tip:.35,lk:.4,ref:F,flat:.8});const e=c[c.length-1];extra.push([new THREE.IcosahedronGeometry(1.15,lo?1:3).translate(e.x,e.y-.6,e.z),'bell'])}
   }
   if(type==='Jester'){const r=root(PI,.8+ax.pos,2.6);const c=horn(r.p,30,17,4.6,t=>{const a=1.15-2.3*ax.curl*Math.pow(t,1.1);return mix3(0,r.O,Math.cos(a)+.12,Uv,Math.sin(a))},{e:.78,nk:1,tip:.35,lk:.4,sub:1});const e=c[c.length-1];extra.push([new THREE.IcosahedronGeometry(1.15,lo?1:3).translate(e.x,e.y-.6,e.z),'bell'])}
   if(type==='Unicorn'){const r=root(0,.62+ax.pos,.8);horn(r.p,34,13,1.35,t=>mix3(0,r.O,.62+ax.spread,Uv,.8,Uv,.4*(ax.curl-1)*t),{e:.95,lk:.3});ridge=[.13,7,2]}
   let m=0;for(const G of[...parts,...extra.map(x=>x[0])]){const p=G.attributes.position;for(let i=0;i<p.count;i++)m=Math.max(m,Math.abs(p.getX(i)),Math.abs(p.getZ(i)),(p.getY(i)-P.sit)/29.4*HD.lim)}return m};
  if(type!=='None'){
   const keep=ax.len;let m=mk();if(P.rb)for(let k=0;k<14&&m>HD.lim+.1;k++){[...parts,...extra.map(x=>x[0])].forEach(G=>G.dispose());ax.len*=.92;m=mk()}ax.len=keep;
   
   
   const G=mg(parts);parts.forEach(x=>x.dispose());this.add(G,null,'Horns');
   if(extra.length){const EX=extra.map(x=>{x[0].computeBoundingSphere();return x[0].boundingSphere.clone()}),n1=extra[0][0].attributes.position.count,G=mg(extra.map(x=>x[0]));extra.forEach(x=>x[0].dispose());meta(G,{parts:0,first:n1,size:[5,2.5],low:()=>{const l=EX.map(b=>new THREE.IcosahedronGeometry(b.radius,0).translate(b.center.x,b.center.y,b.center.z)),r=mergeGeometries(l);l.forEach(x=>x.dispose());return r}});this.add(G,extra[0][1]==='bell'?metal():plain('Balls',sf.c2,.35),'Tips')}
  }
  // flat stock for guards, hair and ears: planar texture 20 x 10 units
  if(d.ears!=='None'){
   const E={Cat:[2.9,5.6,v=>Math.pow(1-v,.82),.9,.95,.70],Fox:[3.0,7.4,v=>Math.pow(1-v,.7)*(1+.25*Math.sin(PI*v)),1.1,.95,.70],Bear:[2.7,4.0,v=>Math.sqrt(Math.max(0,1-Math.pow(v,2.6))),.9,1.15,.62],Bunny:[1.75,15,v=>Math.pow(Math.sin(PI*Math.min(1,.16+.84*v)),.62)*1.1,.8,.62,.80],Mouse:[4.6,8.2,v=>v<.5?Math.sqrt(Math.max(.10,1-(1-2*v)**2)):Math.sqrt(Math.max(0,1-(2*v-1)**2)),.5,1.2,.66],Elf:[1.7,8,v=>Math.pow(1-v,.75)*(1+.5*Math.sin(PI*v)),.8,1.5,.1]}[d.ears],[w0,h0,of,cup,t0,f0]=E,k=ax.ear,gs=[];
   for(const s of[1,-1]){const r=root(s*t0,f0+ax.pos*.5,.6),up=mix3(0,Uv,1,r.O,d.ears==='Elf'?1.5:.42,F,d.ears==='Elf'?-.5:0).normalize(),fw=mix3(0,F,1,r.O,d.ears==='Elf'?.9:.16).normalize();fw.addScaledVector(up,-fw.dot(up)).normalize();const sd=new V().crossVectors(up,fw),m=lo?4:14,n=lo?5:20;
    const pt=(u,v,z)=>{const hw=w0*k*Math.max(.05,of(v)),y=v*h0*k,cu=cup*k*(1-u*u)*(1-.5*v)*Math.min(1,of(v)*1.5),bd=d.ears==='Bunny'?-.9*k*v*v*2:-.3*v*v;return r.p.clone().addScaledVector(sd,u*hw).addScaledVector(up,y).addScaledVector(fw,-cu+bd+z*Math.sqrt(Math.max(0,1-u*u))*Math.min(1,.12+(1-v)*5))};
    const mkE=(z,fl,u0)=>grid(m,n,(i,j)=>{const q=pt(i/m*2-1,1-j/n,z);return[q.x,q.y,q.z]},{flip:fl,u:i=>u0+.01+i/m*.48,v:(i,j)=>.02+.96*(1-j/n)}).G;
    gs.push(meta(mkE(.32,false,.5),{key:'f',mc:5,mr:5}),meta(mkE(-.32,true,0),{key:'b',mc:3,mr:5,wt:.6}))}
   this.add(mg(gs),null,'Ears');gs.forEach(x=>x.dispose())}
  if(d.crest==='Plume'||d.crest==='Brush'||d.crest==='Mohawk'){
   const side=d.crest==='Brush',k=ax.crest,sp=Math.min(bW-bm[0],16),q0=side?sp*.62:sp*.60,q1=side?-sp*.62:-sp*(d.crest==='Mohawk'?.72:.98),n=lo?14:60,m=lo?4:10,tk=d.crest==='Mohawk'?.75:1.25,hh=(d.crest==='Mohawk'?6.2:5.2)*k,cr=side?F:v3(1,0,0),off=side?PI/2:0;
   const mm=grid(n,m,(i,j)=>{const t=i/n,q=mixn(q0,q1,t),a=at((q>=0?0:PI)+off,bW-Math.max(bm[0],Math.abs(q)+bm[0]),-.35);let N_=v3(...a.n);N_.addScaledVector(cr,-N_.dot(cr)).normalize();const u=j/m*2-1,e=Math.pow(Math.max(0,Math.sin(PI*(.04+.92*t))),side?.42:.38),rn=lo?0:.07*Math.sin(i*12.9)*Math.cos(i*4.1),yy=(1-Math.pow(Math.abs(u),3.2))*hh*e*(1+rn),w=tk*k*Math.sign(u)*Math.pow(Math.abs(u),.7)*(1+.35*yy/hh*(1-Math.abs(u)))*(.35+.65*e);
     const p=v3(...a.p).addScaledVector(N_,yy).addScaledVector(cr,-w);return[p.x,p.y,p.z]},{flip:side,u:(i)=>.02+.96*i/n,v:(i,j)=>{const u=Math.abs(j/m*2-1);return .04+.5*u*(j>m/2?1:.98)}});
   meta(mm.G,{mc:9,mr:6});this.add(mm.G,null,'Crest')}
  if(d.crest==='Spikes'){const gs=[],ls=[],n=7,sp=Math.min(bW-bm[0],15);for(let i=0;i<n;i++){const q=mixn(sp*.42,-sp*.75,i/(n-1)),a=at(q>=0?0:PI,bW-bm[0]-Math.abs(q),-.2),hgt=(3+1.8*Math.sin(PI*i/(n-1)))*ax.crest;const cone=k=>new THREE.ConeGeometry(.95*Math.sqrt(ax.crest),hgt,k,1).translate(0,hgt/2,0).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(Uv,v3(...a.n).normalize())).translate(...a.p);gs.push(cone(lo?6:20));ls.push(cone)}const SG=meta(mg(gs),{parts:0,first:gs[0].index.count,size:[5,4],low:()=>{const l=ls.map(f=>f(4)),r=mergeGeometries(l);l.forEach(x=>x.dispose());return r}});this.add(SG,plain('Spikes',bs.c1,.28,1),'Spikes');gs.forEach(x=>x.dispose())}
  if(d.crest==='Wings'){
   const gs=[],fw=y=>Math.max(.05,Math.pow(Math.sin(PI*Math.pow(y,.72)),.55)*(.86-.25*y)-.05||.05),fa=lo?1:6,fb=lo?5:18;
   for(const s of[1,-1]){const r=root(s*1.5,.42+ax.pos,-.35);for(let L=0;L<2;L++){const n=L?5:7;for(let i=0;i<n;i++){const t=i/(n-1),a=mixn(.12,1.42,t),len=(L?6.4:mixn(8,12.5,Math.pow(t,.8)))*ax.crest,wd=(L?1.15:1.35)*ax.crest,dir=mix3(0,F,-Math.cos(a),Uv,Math.sin(a),r.O,.24+ax.spread*.6).normalize(),nn=r.O.clone().addScaledVector(dir,-r.O.dot(dir)).normalize(),xx=new V().crossVectors(dir,nn),p0=r.p.clone().addScaledVector(r.O,.15+L*.45+i*.05).addScaledVector(F,1.6-1.4*t).addScaledVector(Uv,-1.2+1.6*t);
      const fg=grid(fa,fb,(ii,j)=>{const y=j/fb,x=(ii/fa*2-1)*(lo?fw(y):1);const p=p0.clone().addScaledVector(xx,x*wd).addScaledVector(dir,y*len).addScaledVector(nn,.9*Math.sin(PI*y*.8)-.12*Math.abs(x)).addScaledVector(xx,-s*.9*y*y);return[p.x,p.y,p.z]},{flip:true,u:lo?(ii,j)=>.5+(ii/fa-.5)*fw(j/fb):undefined});meta(fg.G,{key:'f'+L,mc:2,mr:3});gs.push(fg.G);if(lo){const b=fg.G.clone(),q=b.index.array;for(let e=0;e<q.length;e+=3){const z=q[e];q[e]=q[e+1];q[e+1]=z}for(let e=0,N_=b.attributes.normal.array;e<N_.length;e++)N_[e]*=-1;gs.push(b)}}}}
   this.add(mg(gs),null,'Wings');gs.forEach(x=>x.dispose())}
  const tp=v3(g.P[0],g.P[1],g.P[2]);
  if(d.crest==='Halo'){const G=new THREE.TorusGeometry(6.4*ax.crest,.52,lo?6:18,lo?24:72).rotateX(PI/2).rotateX(-.12).translate(0,Math.max(tp.y,P.sit)+4.5,0);meta(G,{size:[20,3],low:()=>new THREE.TorusGeometry(6.4*ax.crest,.6,3,12).rotateX(PI/2).rotateX(-.12).translate(0,Math.max(tp.y,P.sit)+4.5,0)});this.add(G,plain('Halo','#ffe08a',.25,.2,{emissive:'#ffc94a',emissiveIntensity:.8}),'Halo')}
  if(d.crest==='Propeller'){const k=ax.crest,M=tf,st=new THREE.CylinderGeometry(.22,.3,2.6,lo?6:16).translate(0,1.3,0),hb=new THREE.SphereGeometry(.55,lo?8:20,lo?5:12).translate(0,2.7,0),bl=(s,a=lo?8:24,b=lo?4:12)=>new THREE.SphereGeometry(1,a,b).scale(3.1*k,.13,1.0*k).rotateX(s*.42).translate(s*3*k,2.6,0).rotateY(.5);const a=mg([st,hb]);a.applyMatrix4(M);meta(a,{parts:0,first:st.index.count,size:[3,3],low:()=>new THREE.CylinderGeometry(.5,.26,3,4).translate(0,1.5,0).applyMatrix4(M)});this.add(a,metal(),'Hub');this.add(meta(bl(1).applyMatrix4(M),{size:[7,3],low:()=>bl(1,6,2).applyMatrix4(M)}),plain('BladeA',sf.c1,.35),'BladeA');this.add(meta(bl(-1).applyMatrix4(M),{size:[7,3],low:()=>bl(-1,6,2).applyMatrix4(M)}),plain('BladeB',sf.c2,.35),'BladeB')}
  if(d.side==='Gems'){
   const n=P.open?8:10,A=[],B=[],LA=[],LB=[],gem=lo?0:1;for(let i=0;i<n;i++){const G=(i%2?new THREE.OctahedronGeometry(.78,0):new THREE.CylinderGeometry(.55,.82,.5,8).rotateX(PI/2).toNonIndexed()).scale(1,1.15,.7).applyMatrix4(frame((i+(P.pts?0:.5))/n*TAU,hc,bandRT?.42:.15));G.computeVertexNormals();(i%2?A:B).push(G);{const L=new THREE.ConeGeometry(i%2?.95:1.0,.62,4,1,true).rotateY(i%2?0:PI/4).rotateX(PI/2).translate(0,0,.32).applyMatrix4(frame((i+(P.pts?0:.5))/n*TAU,hc,bandRT?.36:.12));(i%2?LA:LB).push(L)}}
   const gm=c=>plain('Gem'+c,c,.06,0,{clearcoat:1,clearcoatRoughness:.03});const gl=(X,L)=>meta(mg(X),{parts:0,first:X[0].attributes.position.count,size:[4,1.6],low:()=>mergeGeometries(L)});this.add(gl(A,LA),gm(bs.c2),'GemsA');this.add(gl(B,LB),gm(bs.c3),'GemsB')}
  if(P.open&&P.pts>1.5){const gs=[];for(let i=0;i<8;i++){const c=Math.round(i/8*g.w)*3;gs.push(new THREE.SphereGeometry(.62,lo?6:18,lo?4:12).translate(g.P[c]*1.01,g.P[c+1]+.35,g.P[c+2]*1.01))}const PQ=gs.map((_,i)=>{const c=Math.round(i/8*g.w)*3;return[g.P[c]*1.03,g.P[c+1]+.25,g.P[c+2]*1.03]});const PG=meta(mg(gs),{parts:0,first:gs[0].index.count,size:[3,1.5],low:()=>{const l=PQ.map(p=>new THREE.OctahedronGeometry(.8,0).translate(...p)),r=mergeGeometries(l);l.forEach(x=>x.dispose());return r}});this.add(PG,plain('Pearls','#f2ead8',.22,0,{clearcoat:.6}),'Pearls')}
 }
}
/* ---------- what hats.js calls ---------- */
const hat=new Hat();
export { T as TYPES, HeadShape, SEAT, SHAPE as SLIDERS, BRIMK, blank, cl, mixn, ss };
export const typeIndex=n=>T.findIndex(t=>t.name.toLowerCase()===String(n).toLowerCase());
// S: weights of the types, slider offsets and trims (blank()); head: a HeadShape. → parts, the crown's rows, the seat
export function makeShape(S,head){HEAD=head;hat.build(S);const{P,d,K,parts}=hat;return{P,d,K,B:hat.B,parts,F:P.F}}
