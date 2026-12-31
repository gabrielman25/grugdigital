// A finished PS1 cat in plain arrays: one mesh, one picture, one skeleton, its movements. What the page shows and what goes into the file.
import{shapeCat,loParts,photo,dress,eyePicture,bytes,normals}from'./model.js';import{coat}from'./coat.js';import{design}from'./breeds.js';import{SKEL,place,NAMES}from'./rig.js';import{qmul,qrot,qslerp}from'./vec.js';
// what each movement is called in the file, how long one round takes and how many steps it is written in
// [pose, seconds, steps, times it repeats before the file starts over, so that the blinks in it come unevenly]
export const CLIPS={stand:['stand',4,8,3],walk:['walk',.8,16],sit:['sit',4,8,3],loaf:['loaf',5,8],curl:['sleep',5,8],purr:['purr',2.4,8,2],stretch:['stretch',3,6],groom:['groom',1.3,8]};
// The eyes are pictures: 0 open, 1 half open, 2 closed. A list says from which second on which one shows.
export const BLINK=[[0,1],[.07,2],[.15,1],[.23,0]],SLOW=[[0,1],[.17,2],[.52,1],[.74,0]];
const at=(t,L)=>L.map(([a,b])=>[Math.round((t+a)*1e3)/1e3,b]);
export const LOOKS={stand:[[0,0],...at(1.4,BLINK),...at(4.9,BLINK),...at(9.1,SLOW)],walk:[[0,0]],sit:[[0,0],...at(.9,BLINK),...at(4.3,SLOW),...at(8.6,BLINK),...at(8.95,BLINK)],loaf:[[0,2]],curl:[[0,2]],purr:[[0,2],[3.1,1],[3.6,2]],stretch:[[0,0],[.5,1],[.72,2],[2.1,1],[2.35,0]],groom:[[0,1]]};
export const lookAt=(L,t)=>{let k=L[0][1];for(const[a,b]of L)if(a<=t+1e-6)k=b;return k};
// shows one of the three pictures in a moment of a movement
export const eyes=(m,k)=>{m.eyesHalf.s=k?1:OFF;m.eyesShut.s=k>1?1:OFF;m.eyesHalf.k=k;return m};const OFF=.01;
// a living blink for a cat that is played: call it with the seconds gone by, it says which picture shows
export function blinker(rnd=Math.random){let now=0,next=1+2*rnd(),list=null,at=0;return d=>{now+=d;if(!list&&now>=next){list=rnd()<.22?SLOW:BLINK;at=now}if(!list)return 0;const t=now-at,k=lookAt(list,t);if(t>=list[3][0]){list=null;next=now+(rnd()<.18?.12:1.6+4.6*rnd()**1.3)}return k}}
const shapes=new Map();
export function shaped(d){const key=JSON.stringify([d.B,d.collar]);let K=shapes.get(key);if(!K){K=shapeCat(d.B,{levels:2,collar:d.collar});shapes.set(key,K);if(shapes.size>4)shapes.delete(shapes.keys().next().value)}return K}
export function mesh(K,parts=loParts(K)){const D=SKEL(K.S),ix=Object.fromEntries(D.map((e,i)=>[e[0],i])),P=[],N=[],U=[],J=[],W=[],I=[];
 for(const M of parts){const seen=new Map();const at=(v,uv)=>{const k=v+','+uv[0].toFixed(5)+','+uv[1].toFixed(5);let i=seen.get(k);if(i!=null)return i;i=P.length/3;seen.set(k,i);P.push(...M.P[v]);N.push(...(M.N?.[v]||[0,1,0]));U.push(uv[0],uv[1]);const w=Object.entries(M.W[v]).filter(e=>e[1]>.004).sort((a,b)=>b[1]-a[1]).slice(0,4),s=w.reduce((a,e)=>a+e[1],0);for(let q=0;q<4;q++){J.push(w[q]?ix[w[q][0]]:0);W.push(w[q]?w[q][1]/s:0)}return i};
  for(const f of M.F){const v=f.v.map((x,i)=>at(x,f.uv[i]));for(let k=1;k<v.length-1;k++)I.push(v[0],v[k],v[k+1])}}
 return{pos:new Float32Array(P),nor:new Float32Array(N),uv:new Float32Array(U),joints:new Uint8Array(J),weights:new Float32Array(W),index:P.length>196600?new Uint32Array(I):new Uint16Array(I)}}
const r5=x=>Math.round(x*1e5)/1e5;
export function clips(K){const D=SKEL(K.S),home=Object.fromEntries(D.map(e=>[e[0],e[2]])),out={};const moves=new Set(),scales=new Set(['foreL','foreR']);const raw={};
 for(const c in CLIPS){const[name,one,few,times=1]=CLIPS[c],n=few*times,dur=one*times,R=[],F=[];for(let i=0;i<few;i++)R.push(place(K,name,i/few));for(let i=0;i<=n;i++)F.push(R[i%few]);raw[c]=F;for(const f of F)for(const[b]of D)if(f[b]?.t&&Math.hypot(...f[b].t)>1e-4)moves.add(b);out[c]={dur,n,q:{},t:{},s:{},look:LOOKS[c]}}
 for(const c in raw){const F=raw[c],o=out[c];for(const[b,par,at]of D){const base=par?at.map((v,i)=>v-home[par][i]):at;let last=[0,0,0,1];const Q=F.map(f=>{let q=f[b]?.q||[0,0,0,1];if(q[0]*last[0]+q[1]*last[1]+q[2]*last[2]+q[3]*last[3]<0)q=q.map(x=>-x);last=q;return q.map(r5)});const same=L=>L.every(x=>x.every((v,i)=>Math.abs(v-L[0][i])<2e-4));o.q[b]=same(Q)?[Q[0]]:Q;
  if(moves.has(b)){const T=F.map(f=>base.map((v,i)=>r5(v+(f[b]?.t?.[i]||0))));o.t[b]=same(T)?[T[0]]:T}
  if(scales.has(b)){const k=F[0].scale?.[b]??1;o.s[b]=[[k,k,k]]}}}
 return out}
export function bones(K){const D=SKEL(K.S),home=Object.fromEntries(D.map(e=>[e[0],e[2]]));return D.map(([name,parent,at])=>({name,parent,at,local:parent?at.map((v,i)=>v-home[parent][i]):at}))}
export const paint=(spec,o={})=>{const d=design(spec),K=shaped(d);return photo(K,coat(K.S,d.C,d.seed),o)};
export function makePack(spec,px){const d=design(spec),K=shaped(d);const m=mesh(K);return{spec,size:d.B.size,bones:bones(K),mesh:m,tris:m.index.length/3,clips:clips(K),px:px||photo(K,coat(K.S,d.C,d.seed)),stride:13/.64}}

// ---- playing: a moment of a movement, a blend of two moments, and where the skin is then
const pick=(L,x)=>{if(L.length===1)return L[0];const i=Math.min(L.length-2,Math.floor(x));return[L[i],L[i+1],x-i]};
const lin=(p)=>p.length===3&&Array.isArray(p[0])?p[0].map((v,i)=>v+(p[1][i]-v)*p[2]):p;
export function moment(pack,name,t){const c=pack.clips[name],x=((t/c.dur)%1+1)%1*c.n,o={};for(const b of pack.bones){const q=pick(c.q[b.name],x);o[b.name]={q:Array.isArray(q[0])?qslerp(q[0],q[1],q[2]):q,t:c.t[b.name]?lin(pick(c.t[b.name],x)):b.local,s:c.s[b.name]?c.s[b.name][0][0]:1}}return eyes(o,lookAt(c.look,((t%c.dur)+c.dur)%c.dur))}
export function mixed(A,B,k,rise=0){const o={};for(const b in A)o[b]={q:qslerp(A[b].q,B[b].q,k),t:A[b].t.map((v,i)=>v+(B[b].t[i]-v)*k),s:A[b].s+(B[b].s-A[b].s)*k};const a=A.eyesHalf.k??0,b=B.eyesHalf.k??0;/* from open to closed and back it goes through half */eyes(o,Math.abs(a-b)>1&&k>.3&&k<.62?1:k<.45?a:b);if(rise)o.hips.t[1]+=rise*Math.sin(Math.PI*k)**.7;return o}
export function lowest(pack,m){const G={},M=pack.mesh;pack.bones.forEach((b,i)=>{const p=b.parent&&G[b.parent],x=m[b.name];G[b.name]=p?{q:qmul(p.q,x.q),t:qrot(p.q,x.t.map(v=>v*p.s)).map((v,j)=>v+p.t[j]),s:p.s*x.s}:{q:x.q,t:x.t,s:x.s}});const L=pack.bones.map(b=>[G[b.name],b.at]);let y=1e9;for(let i=0;i<M.pos.length/3;i++){let r=0;for(let k=0;k<4;k++){const w=M.weights[i*4+k];if(!w)continue;const[g,h]=L[M.joints[i*4+k]];r+=w*(g.t[1]+qrot(g.q,[(M.pos[i*3]-h[0])*g.s,(M.pos[i*3+1]-h[1])*g.s,(M.pos[i*3+2]-h[2])*g.s])[1])}y=Math.min(y,r)}return y}
// how far the body has to go up on the way from A to B, so that no paw dips into the floor
export function riseOf(pack,A,B){const a=Math.min(0,lowest(pack,A)),b=Math.min(0,lowest(pack,B));let r=0;for(const k of[.2,.35,.5,.65,.8]){const y=lowest(pack,mixed(A,B,k))-(a+(b-a)*k);r=Math.max(r,-y/Math.sin(Math.PI*k)**.7)}return Math.min(r,9)}
// the detailed cat the PS1 one is made from, for looking at
export function makeFine(spec,size=1024,levels=3){const d=design(spec),K=shapeCat(d.B,{levels,collar:d.collar}),x=dress(K,d.C,{size,seed:d.seed}),n=size*size,orm=new Uint8ClampedArray(n*4);for(let i=0;i<n;i++){orm[i*4]=x.D.ao[i]*255;orm[i*4+1]=255*(.82-.42*x.D.bare[i]);orm[i*4+3]=255}
 return{size,map:bytes(x.D),normal:normals(x.D,x.G,1),orm,eyes:[0,1].map(i=>eyePicture(x.K,i,256)),rim:x.K.c.rim,parts:{skin:mesh(K,[K.hi,...K.hiEars,...K.hiLids,...K.hiCol]),...(K.hiFur.length&&{hair:mesh(K,K.hiFur)}),eyeL:mesh(K,[K.eyes[0]]),eyeR:mesh(K,[K.eyes[1]]),rim:mesh(K,K.rims),...(!d.C.bare&&{whisk:mesh(K,[K.wh])})}}}

// the skin at a moment, corner by corner: places and directions, in the cat's own cm
export function posed(pack,m){const G={},M=pack.mesh;pack.bones.forEach(b=>{const p=b.parent&&G[b.parent],x=m[b.name];G[b.name]=p?{q:qmul(p.q,x.q),t:qrot(p.q,x.t.map(v=>v*p.s)).map((v,j)=>v+p.t[j]),s:p.s*x.s}:{q:x.q,t:x.t,s:x.s}});const L=pack.bones.map(b=>[G[b.name],b.at]),n=M.pos.length,pos=new Float32Array(n),nor=new Float32Array(n);for(let i=0;i<n/3;i++){const r=[0,0,0],d=[0,0,0];for(let k=0;k<4;k++){const w=M.weights[i*4+k];if(!w)continue;const[g,h]=L[M.joints[i*4+k]],a=qrot(g.q,[0,1,2].map(j=>(M.pos[i*3+j]-h[j])*g.s)),b=qrot(g.q,[M.nor[i*3],M.nor[i*3+1],M.nor[i*3+2]]);for(let j=0;j<3;j++){r[j]+=w*(a[j]+g.t[j]);d[j]+=w*b[j]}}const l=Math.hypot(...d)||1;for(let j=0;j<3;j++){pos[i*3+j]=r[j];nor[i*3+j]=d[j]/l}}return{pos,nor}}
