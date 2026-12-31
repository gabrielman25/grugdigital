// The low shape: one closed skin of rings, every corner lying on the sculpt. The detailed skin is this one divided four times and laid back on the sculpt,
// so both share the same picture layout, the same skeleton and the same weights.
import{add,sub,mul,dot,cross,len,norm,mix,clamp,lerp,sst,qrot,qaxis,qeul}from'./vec.js';import{cast,settle,grad}from'./shape.js';
// picture layout, in 256ths of the sheet: [x,y,w,h]
export const ISLE={lid1L:[0,0,24,16],lid1R:[104,0,24,16],lid2L:[230,122,24,16],lid2R:[230,142,24,16],head:[0,0,128,128],body:[128,0,128,122],hL:[0,128,92,42],hR:[0,170,92,42],aL:[92,128,82,42],aR:[92,170,82,42],tail:[0,212,150,32],earLo:[174,122,28,30],earLi:[202,122,28,30],earRo:[174,152,28,30],earRi:[202,152,28,30],lidL:[230,122,24,20],lidR:[230,142,24,20],
 frR0:[174,182,82,10],frR1:[174,192,82,10],frR2:[174,202,82,10],frT0:[150,212,106,12],frT1:[150,224,106,12],frHL:[150,236,26,20],frHR:[176,236,26,20],frCL:[202,236,27,20],frCR:[229,236,27,20],frBL:[0,244,75,12],frBR:[75,244,75,12],coB:[230,162,26,10],coX:[230,172,26,10]};
const PAD=1.2;
export function cage(S){
 const{J,B}=S,P=[],W=[],F=[],tag=[];const v=(p,w,t)=>{P.push(p);W.push(w);tag.push(t);return P.length-1};
 const isle=(k,u,w)=>{const r=ISLE[k];return[(r[0]+PAD+u*(r[2]-2*PAD))/256,(r[1]+PAD+w*(r[3]-2*PAD))/256]};
 const N=12,TAU=Math.PI*2,sm=(a,b,x)=>sst(a,b,x);
 // ---- weights along the spine
 const spineW=z=>{const K=[['hips',-15.5],['spine1',-8.2],['spine2',-2],['chest',4.5]];if(z<=K[0][1])return{hips:1};for(let i=0;i<3;i++)if(z<K[i+1][1]){const t=sst(0,1,(z-K[i][1])/(K[i+1][1]-K[i][1]));return{[K[i][0]]:1-t,[K[i+1][0]]:t}}return{chest:1}};
 const blend=(a,b,t)=>{const r={};for(const k in a)r[k]=(r[k]||0)+a[k]*(1-t);for(const k in b)r[k]=(r[k]||0)+b[k]*t;return r};
 // ---- body rings, rump to neck: [centre, axis tilt in degrees (0 looks along +z)]
 const up=(B.leg-1)*12,hs=S.hs,H=J.head;
 const st=[[-16.5,19.2,-34],[-14.3,19.3,-20],[-11.2,19.2,-7],[-7.6,19,0],[-3.8,18.8,0],[0,18.8,0],[3.3,18.9,0],[6.4,19.2,6],[9.3,20,24]].map(a=>[[0,a[1]+up,a[0]],a[2]]);
 const rings=[];
 const ring=(c,tilt,f,n=N)=>{const q=qaxis([1,0,0],-tilt*Math.PI/180),r=[];for(let i=0;i<n;i++){const a=i/n*TAU;r.push(cast(f,c,qrot(q,[Math.sin(a),Math.cos(a),0]),12))}return r};
 st.forEach(([c,t],k)=>{const R=ring(c,t,S.torsoOnly);rings.push(R.map((p,i)=>{let w=spineW(p[2]);const s=p[0]>0?'L':'R',side=Math.abs(p[0]);
   // skin over the shoulder blade and thigh goes along with the leg a little
   const low=clamp((21.5+up-p[1])/7);const sh=sst(0,1,1-Math.abs(p[2]-6)/6)*sst(1,3.6,side)*.45*(1-.3*low);if(sh>0)w=blend(w,{['arm'+s]:1},sh*.55);
   const th=sst(0,1,1-Math.abs(p[2]+12)/7)*sst(1.2,3.8,side)*(.10+.30*low);if(th>0)w=blend(w,{['thigh'+s]:1},th);
   if(p[2]>8.5)w=blend(w,{neck:1},sst(8,13.5,p[2]+(p[1]-20-up)*.35)*.6);
   return v(p,w,'body')}))});
 const nb=rings.length; // neck rings, up to the head
 const nk=[[mix([0,20.6+up,11],H,.28),44,.75],[mix([0,20.6+up,11],H,.86),40,.35]];
 nk.forEach(([c,t,w],k)=>rings.push(ring(c,t,S.headF).map(p=>v(p,k?{neck:.45,head:.55}:{neck:.85,chest:.15},'body'))));
 // ---- head: spokes round an axis from the back of the skull to the nose
 const hc=S.h(0,-.1,-1.2),nose=S.h(0,-1.12,5),ax=norm(sub(nose,hc));
 const mk=(5.36+.52*B.muzzle-1.35)/(5.88-1.35);
 // [how far along, tilt, ring size in the picture out of 64]
 const HT=[[-.8,34,64,64],[1.35,12,51,60],[2.7,-1,39.5,57],[3.85,-6,27.5,53],[4.7,-6,16.5,46],[5.45,-4,9.5,21]].map(r=>[(r[0]>1.4?1.35+(r[0]-1.35)*mk:r[0])*hs,r[1],lerp(r[2],r[3],clamp((1-B.muzzle)/2.7))/128]);const headRings=[];
 const hAt=(t,tl,a,f=1)=>{const c=add(hc,mul(ax,t)),q=qaxis([1,0,0],-tl*Math.PI/180),o=qrot(q,[Math.sin(a),Math.cos(a),0]);return cast(S.headF,c,f<1?add(mul(ax,Math.cos(f*Math.PI/2)),mul(o,Math.sin(f*Math.PI/2))):o,12)};
 HT.forEach(([t,tl])=>headRings.push(Array.from({length:N},(_,i)=>v(hAt(t,tl,i/N*TAU),{head:1},'head'))));
 const tip=v(hAt(HT[5][0],0,0,0),{head:1},'head');
 // where a spot of the head's picture sits on the head; used to lay the detailed skin exactly under the low one
 const headAt=uv=>{const r=ISLE.head,x=(uv[0]*256-r[0]-PAD)/(r[2]-2*PAD)-.5,y=.5-(uv[1]*256-r[1]-PAD)/(r[3]-2*PAD);let a=Math.atan2(x,y);if(a<0)a+=TAU;const w=TAU/N,i=Math.min(N-1,Math.floor(a/w)),m=(i+.5)*w,R=Math.hypot(x,y)*Math.cos(a-m)/Math.cos(w/2);const an=(i+.5+Math.tan(a-m)/(2*Math.tan(w/2)))*w;
  if(R<=HT[5][2])return hAt(HT[5][0],HT[5][1],an,Math.min(1,R/HT[5][2]));let k=5;while(k>0&&R>HT[k-1][2])k--;if(k===0)return hAt(HT[0][0],HT[0][1],an);const f=(R-HT[k][2])/(HT[k-1][2]-HT[k][2]);return hAt(lerp(HT[k][0],HT[k-1][0],f),lerp(HT[k][1],HT[k-1][1],f),an)};
 rings.push(...headRings);
 // which quads are left out for the legs: rows (between ring k and k+1), columns
 const hole={h:[1,2],a:[6,7],c:[3,4]};const isHole=(k,i)=>(hole.h.includes(k)||hole.a.includes(k))&&(hole.c.includes(i)||hole.c.includes(N-1-i));
 // body lengths for even picture density
 const nr=nb+nk.length,top=k=>P[rings[k][0]],side=k=>P[rings[k][3]];const cum=[0];for(let k=1;k<=nr;k++)cum.push(cum[k-1]+(len(sub(top(k),top(k-1)))+len(sub(side(k),side(k-1)))+len(sub(P[rings[k][6]],P[rings[k-1][6]])))/3);
 const bu=k=>.07+.93*cum[k]/cum[nr]; // the first bit is the closing patch round the tail
 for(let k=0;k<nr;k++)for(let i=0;i<N;i++){if(isHole(k,i))continue;const j=(i+1)%N,a=i<6?.5+i/N:i/N-.5;
  // seam along the belly: columns run belly, right side, back, left side, belly
  const U=x=>isle('body',bu(x[0]),x[1]);F.push({v:[rings[k][i],rings[k][j],rings[k+1][j],rings[k+1][i]],uv:[U([k,a]),U([k,a+1/N]),U([k+1,a+1/N]),U([k+1,a])],p:'body'})}
 // head faces: nose in the middle of a disc, neck at its rim
 const D=(k,i)=>{const a=i/N*TAU,r=k?HT[6-k][2]:0;return isle('head',.5+Math.sin(a)*r,.5-Math.cos(a)*r)};const R=headRings.slice().reverse();
 for(let i=0;i<N;i+=1){const j=(i+1)%N;if(i%2===0){}F.push({v:[R[0][i],R[0][j],tip],uv:[D(1,i),D(1,i+1),D(0,0)],p:'head'});for(let k=0;k<R.length-1;k++)F.push({v:[R[k+1][i],R[k+1][j],R[k][j],R[k][i]],uv:[D(k+2,i),D(k+2,i+1),D(k+1,i+1),D(k+1,i)],p:'head'})}
 // ---- tail: grows out of the last body ring
 const T=J.tail,TN=6,tr=[];const tc=[0,.86,1.8,2.85,3.9,4.95,5.81];
 const tp=x=>{const i=Math.min(5,Math.floor(x));return mix(T[i],T[i+1],x-i)};const tw=x=>{if(x<.02)return{hips:.6,tail1:.4};const c=x-.5+1e-6,i=Math.floor(c),t=sst(0,1,c-i);const n=i=>i<0?'hips':'tail'+Math.min(6,i+1);return blend({[n(i)]:1},{[n(i+1)]:1},t)};
 tc.forEach(x=>{const c=tp(x),d=norm(sub(tp(Math.min(6,x+.3)),tp(Math.max(0,x-.3)))),X=[1,0,0],Y=norm(cross(d,X));const f=x<.5?S.core:S.tailF;tr.push(Array.from({length:TN},(_,i)=>{const a=i/TN*TAU,y=mul(Y,Math.cos(a)),o=add(y,mul(X,Math.sin(a)));return v(cast(S.tailF,c,o[1]<-9?o:o,5),tw(x),'tail')}))});
 {const c=tr[0];const up0=P[c[0]][1]>P[c[3]][1];if(!up0)tr.forEach(r=>{const q=r.slice();for(let i=0;i<TN;i++)r[i]=q[(i+3)%TN]});if(P[tr[0][1]][0]<0)tr.forEach(r=>{const q=r.slice();for(let i=0;i<TN;i++)r[i]=q[(TN-i)%TN]})}
 const tt=v(T[6].map((x,i)=>x+norm(sub(T[6],T[5]))[i]*S.tr(6)*.98),tw(6),'tail');
 for(let i=0;i<TN;i++){const r=rings[0],a=2*i,b=2*i+1,c=(2*i+2)%N,j=(i+1)%TN;const col=x=>{x=x/N;return x<=.5?.5+x:x-.5};const V=(x,u)=>{let q=x/N;q=i<TN/2?.5+q:q-.5;return isle('body',u,q)};
  F.push({v:[tr[0][i],tr[0][j],r[c],r[b],r[a]],uv:[V(2*i+.3,0),V(2*i+1.7,0),V(2*i+2,.07),V(2*i+1,.07),V(2*i,.07)],p:'body'})}
 const tl=tc.map(x=>x/6);for(let k=0;k<tc.length-1;k++)for(let i=0;i<TN;i++){const j=(i+1)%TN,q=i<3?.5+i/6:i/6-.5;const U=(k,w)=>isle('tail',tl[k],w);F.push({v:[tr[k+1][i],tr[k+1][j],tr[k][j],tr[k][i]],uv:[U(k+1,q),U(k+1,q+1/6),U(k,q+1/6),U(k,q)],p:'tail'})}
 for(let i=0;i<TN;i++){const j=(i+1)%TN,q=i<3?.5+i/6:i/6-.5,k=tc.length-1;F.push({v:[tt,tr[k][j],tr[k][i]],uv:[isle('tail',1,q+1/12),isle('tail',tl[k],q+1/6),isle('tail',tl[k],q)],p:'tail'})}
 // ---- legs
 const legOf=(kind,s)=>{const L=s>0?'L':'R',f=S.leg(kind+L),q=c=>[c[0]*s,c[1],c[2]],name=kind+L;const k0=hole[kind][0],col=s>0?[3,4,5]:[9,8,7];
  // rim of the hole, going round: front top -> back top -> back bottom -> front bottom
  const g=(k,c)=>rings[k0+k][col[c]];const rim=[g(2,0),g(1,0),g(0,0),g(0,1),g(0,2),g(1,2),g(2,2),g(2,1)];
  let list; // [centre, direction of the leg there, weights, length mark]
  if(kind==='a'){const a=q(J.shoulder),e=q(J.elbow),w=q(J.wrist),b=q(J.ball),t=q(J.toe);
   list=[[add(mix(a,e,.55),[0,0,-.1]),norm(sub(e,a)),{['arm'+L]:.88,chest:.12}],[add(e,[0,.1,.55]),[0,-1,.12],{['arm'+L]:.5,['fore'+L]:.5}],[mix(e,w,.4),norm(sub(w,e)),{['fore'+L]:1}],[mix(e,w,.93),norm(sub(w,e)),{['fore'+L]:.55,['hand'+L]:.45}],[add(b,[0,.05,-.75]),norm([0,-.75,1]),{['hand'+L]:1}],[add(b,[0,-.25,1.15]),norm([0,-.12,1]),{['hand'+L]:1}]]}
  else{const h=q(J.hip),e=q(J.knee),w=q(J.hock),b=q(J.hball),t=q(J.htoe);
   list=[[add(mix(h,e,.72),[s*.05,-.1,-1.5]),norm([0,-1,.15]),{['thigh'+L]:1}],[add(e,[0,-1.1,-1.1]),norm([0,-1,-.45]),{['thigh'+L]:.45,['shin'+L]:.55}],[mix(e,w,.55),norm(sub(w,e)),{['shin'+L]:1}],[add(w,[0,-.05,.05]),norm([0,-1,-.15]),{['shin'+L]:.5,['foot'+L]:.5}],[mix(w,b,.6),norm(sub(b,w)),{['foot'+L]:1}],[add(b,[0,.1,-.55]),norm([0,-.75,1]),{['foot'+L]:.85,['htoe'+L]:.15}],[add(b,[0,-.25,1.35]),norm([0,-.12,1]),{['foot'+L]:.25,['htoe'+L]:.75}]]}
  const M=6,R=list.map(([c,d,w],k)=>{const X=[s,0,0],Z=norm(cross(d,X)),fw=Z[2]>0||Math.abs(Z[2])<.3&&Z[1]>0?Z:mul(Z,-1);/* fw: front of the leg, top of the foot */return Array.from({length:M},(_,i)=>{const a=(i+.5)/M*TAU;const o=add(mul(fw,Math.cos(a)),mul(X,Math.sin(a)));return v(cast(f,c,o,8),w,name)})});
  const end=list[list.length-1],tipc=v(cast(f,add(end[0],[0,-.05,0]),[0,-.05,1],5),{[(kind==='a'?'hand':'htoe')+L]:1},name);
  // length along the leg for the picture
  const mid=r=>mul(r.reduce((a,i)=>add(a,P[i]),[0,0,0]),1/r.length);const cs=[0];let pr=mid(rim);for(const r of R){const m=mid(r);cs.push(cs[cs.length-1]+Math.max(1.5,len(sub(m,pr))));pr=m}const tot=cs[cs.length-1]+1.6;const U=(k,w)=>isle(name,cs[k]/tot,w);
  // around: 0 is the inner back, where nobody looks. i=0 front outside ... angle of corner i is (i+.5)/6 from the front towards outside
  const wa=i=>{let a=(i+.5)/M+.32;return a};// front .32, outside .57, back .82, seam at 1 (inner back)
  const fl=s>0;const push=(vs,uv)=>{F.push({v:fl?vs:vs.slice().reverse(),uv:fl?uv:uv.slice().reverse(),p:name})};
  // corner i of the legs runs front->outside->back->inside. Seam between i=3 (outer/back) .. choose between 3 and 4
  const sm=4;const w01=i=>((i-sm+M)%M)/M; // corners sm..sm+5, closing at 1
  for(let k=0;k<R.length-1;k++)for(let n=0;n<M;n++){const i=(sm+n)%M,j=(i+1)%M;push([R[k][i],R[k+1][i],R[k+1][j],R[k][j]],[U(k+1,n/M),U(k+2,n/M),U(k+2,(n+1)/M),U(k+1,(n+1)/M)])}
  {const r=R[R.length-1],k=R.length;for(let n=0;n<M;n++){const i=(sm+n)%M,j=(i+1)%M;push([r[i],tipc,r[j]],[U(k,n/M),isle(name,1,(n+.5)/M),U(k,(n+1)/M)])}}
  // collar between the hole (8 corners) and the first leg ring (6). Rim order as seen from outside: f-top,mid-top,b-top,b-mid,b-bot,mid-bot,f-bot,f-mid
  // leg corners: 0 front/outside,1 outside,2 back/outside,3 back/inside,4 inside,5 front/inside
  const r0=R[0];const pr6=[[0,0],[1,1],[2,2],[3,2],[4,3],[5,4],[6,5],[7,0]];// rim k -> leg corner
  const um=[0.5,1.5,2.5,3,3.5,4.5,5.5,0].map((x,k)=>x);const wr=(k)=>((um[k]-sm-.0+.5+M)%M)/M;
  const RU=k=>{const x=[0,1,1.8,2.4,3,4,5,5.6][k];return((x-sm+M)%M)/M};
  const quad=(a,b,la,lb)=>{let ua=RU(a),ub=RU(b),wa_=w01(la),wb=w01(lb);const cont=x=>x;/* keep one side of the seam */const m=(ua+wa_)/2;const fix=x=>x-ua>.6?x-1:ua-x>.6?x+1:x;ub=fix(ub);wa_=fix(wa_);wb=fix(wb);const mn=Math.min(ua,ub,wa_,wb),mx=Math.max(ua,ub,wa_,wb);const sh=mn<-.001?1:0;const o=x=>clamp(x+(mn<-.001&&mx<.5?1:0),0,1);
   if(la===lb)push([rim[a],r0[la],rim[b]],[U(0,o(ua)),U(1,o(wa_)),U(0,o(ub))]);else push([rim[a],r0[la],r0[lb],rim[b]],[U(0,o(ua)),U(1,o(wa_)),U(1,o(wb)),U(0,o(ub))])};
  for(let k=0;k<8;k++){const n=(k+1)%8;quad(k,n,pr6[k][1],pr6[n][1])}
  return{R,rim}};
 legOf('a',1);legOf('a',-1);legOf('h',1);legOf('h',-1);
 for(const f of F)if(f.p==='body'||f.p==='head'||f.p==='tail'){f.v.reverse();f.uv.reverse()}
 // everything on the finished surface
 for(let i=0;i<P.length;i++)if(tag[i]!=='tail'||P[i][2]>-19)P[i]=settle(S.all,P[i],8);
 // the weights run into each other where a leg leaves the body, so a fold there stays soft
 {const nb=P.map(()=>new Set());for(const f of F)f.v.forEach((a,k)=>{const b=f.v[(k+1)%f.v.length];nb[a].add(b);nb[b].add(a)});const near=P.map((p,i)=>tag[i]==='body'||/^[ah][LR]$/.test(tag[i])&&p[1]>11.5+up);
  for(let t=0;t<2;t++){const Q=W.map((w,i)=>{if(!near[i]||nb[i].size<3)return w;let a={};for(const j of nb[i])for(const k in W[j])a[k]=(a[k]||0)+W[j][k]/nb[i].size;return blend(w,a,.38)});Q.forEach((w,i)=>W[i]=w)}}
 return{P,W,F,tag,headAt}}
// one step of Catmull-Clark with crisp picture corners
export function divide(M){
 const{P,W,F}=M,nP=P.length,E=new Map(),key=(a,b)=>a<b?a*1e6+b:b*1e6+a,add3=(o,p,s)=>{o[0]+=p[0]*s;o[1]+=p[1]*s;o[2]+=p[2]*s};
 const mixW=L=>{const r={};for(const[w,s]of L)for(const k in w)r[k]=(r[k]||0)+w[k]*s;return r};
 const FP=F.map(f=>{const o=[0,0,0];for(const i of f.v)add3(o,P[i],1/f.v.length);return o}),FW=F.map(f=>mixW(f.v.map(i=>[W[i],1/f.v.length])));
 F.forEach((f,fi)=>f.v.forEach((a,k)=>{const b=f.v[(k+1)%f.v.length],K=key(a,b);let e=E.get(K);if(!e)E.set(K,e={a,b,f:[],id:0});e.f.push(fi)}));
 const nV=[],nW=[];const vf=P.map(()=>[]),ve=P.map(()=>[]);F.forEach((f,fi)=>f.v.forEach(i=>vf[i].push(fi)));for(const e of E.values()){ve[e.a].push(e);ve[e.b].push(e)}
 for(let i=0;i<nP;i++){const n=vf[i].length,bd=ve[i].filter(e=>e.f.length<2);let o=[0,0,0];if(bd.length){add3(o,P[i],.75);for(const e of bd)add3(o,P[e.a===i?e.b:e.a],.125)}else{for(const f of vf[i])add3(o,FP[f],1/(n*n));for(const e of ve[i]){add3(o,P[e.a],1/(n*n));add3(o,P[e.b],1/(n*n))}add3(o,P[i],(n-3)/n)}nV.push(o);
  nW.push(bd.length?W[i]:mixW([[W[i],.5],...ve[i].map(e=>[W[e.a===i?e.b:e.a],.5/ve[i].length])]))}
 F.forEach((f,i)=>{f.c=nV.length;nV.push(FP[i]);nW.push(FW[i])});
 for(const e of E.values()){e.id=nV.length;if(e.f.length<2)nV.push(mix(P[e.a],P[e.b],.5));else{const o=[0,0,0];add3(o,P[e.a],.25);add3(o,P[e.b],.25);add3(o,FP[e.f[0]],.25);add3(o,FP[e.f[1]],.25);nV.push(o)}nW.push(mixW([[W[e.a],.5],[W[e.b],.5]]))}
 const nF=[];for(const f of F){const n=f.v.length,c=[0,0];for(const u of f.uv){c[0]+=u[0]/n;c[1]+=u[1]/n}const mU=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];for(let k=0;k<n;k++){const a=f.v[k],b=f.v[(k+1)%n],z=f.v[(k+n-1)%n];nF.push({v:[a,E.get(key(a,b)).id,f.c,E.get(key(z,a)).id],uv:[f.uv[k],mU(f.uv[k],f.uv[(k+1)%n]),c,mU(f.uv[(k+n-1)%n],f.uv[k])],p:f.p})}}
 return{P:nV,W:nW,F:nF}}
// evens out crowded corners without leaving the surface
export function relax(M,f,times,headAt){const fixed=new Map();if(headAt){for(const q of M.F)if(q.p==='head')q.v.forEach((i,k)=>fixed.set(i,q.uv[k]));for(const[i,u]of fixed)M.P[i]=settle(f,headAt(u),6)}const nb=M.P.map(()=>new Set());for(const q of M.F)q.v.forEach((a,k)=>{const b=q.v[(k+1)%q.v.length];nb[a].add(b);nb[b].add(a)});
 for(let t=0;t<times;t++){const Q=M.P.map((p,i)=>{let o=[0,0,0],n=0;for(const j of nb[i]){o=add(o,M.P[j]);n++}return mix(p,mul(o,1/n),.5)});M.P=Q.map((p,i)=>fixed.has(i)?M.P[i]:settle(f,p,3))}return M}
export function check(M){const E=new Map();let bad=0,open=0;for(const f of M.F)f.v.forEach((a,k)=>{const b=f.v[(k+1)%f.v.length],d=a*1e6+b;if(E.has(d))bad++;E.set(d,1)});for(const k of E.keys()){const a=Math.floor(k/1e6),b=k%1e6;if(!E.has(b*1e6+a))open++}let vol=0;for(const f of M.F)for(let k=1;k<f.v.length-1;k++)vol+=dot(M.P[f.v[0]],cross(M.P[f.v[k]],M.P[f.v[k+1]]))/6;return{corners:M.P.length,faces:M.F.length,tris:M.F.reduce((a,f)=>a+f.v.length-2,0),bad,open,vol}}
