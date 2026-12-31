// One skeleton for the detailed and the PS1 cat, and the poses. Every bone rests unturned in the standing cat, so its axes are x across, y up, z forward.
import{add,sub,mul,norm,cross,dot,len,mix,qmul,qrot,qinv,qeul,qaxis,qfrom,qslerp,clamp,lerp,sst}from'./vec.js';
export const SKEL=S=>{const J=S.J,q=(c,s)=>[c[0]*s,c[1],c[2]],L=[['hips',null,J.hips],['spine1','hips',J.spine1],['spine2','spine1',J.spine2],['chest','spine2',J.chest],['neck','chest',J.neck],['head','neck',J.head]];
 for(const s of[1,-1]){const n=s>0?'L':'R';L.push(['ear'+n,'head',S.h(s*2.3,2.6,-.1)],['arm'+n,'chest',q(J.shoulder,s)],['fore'+n,'arm'+n,q(J.elbow,s)],['hand'+n,'fore'+n,q(J.wrist,s)],['thigh'+n,'hips',q(J.hip,s)],['shin'+n,'thigh'+n,q(J.knee,s)],['foot'+n,'shin'+n,q(J.hock,s)],['htoe'+n,'foot'+n,q(J.hball,s)])}
 /* two switches for the eyes: grown to 1 they show the half open and the closed picture on the face, shrunk they hide inside the head */L.push(['eyesHalf','head',S.h(0,-.1,-.6)],['eyesShut','head',S.h(0,-.1,-.6)]);for(let i=0;i<6;i++)L.push(['tail'+(i+1),i?'tail'+i:'hips',J.tail[i]]);return L};
const mq=(X,Y,Z)=>{const m00=X[0],m10=X[1],m20=X[2],m01=Y[0],m11=Y[1],m21=Y[2],m02=Z[0],m12=Z[1],m22=Z[2],t=m00+m11+m22;let q;if(t>0){const s=Math.sqrt(t+1)*2;q=[(m21-m12)/s,(m02-m20)/s,(m10-m01)/s,s/4]}else if(m00>m11&&m00>m22){const s=Math.sqrt(1+m00-m11-m22)*2;q=[s/4,(m01+m10)/s,(m02+m20)/s,(m21-m12)/s]}else if(m11>m22){const s=Math.sqrt(1+m11-m00-m22)*2;q=[(m01+m10)/s,s/4,(m12+m21)/s,(m02-m20)/s]}else{const s=Math.sqrt(1+m22-m00-m11)*2;q=[(m02+m20)/s,(m12+m21)/s,s/4,(m10-m01)/s]}return q};
const frame=(d,x)=>{d=norm(d);const y=norm(cross(d,x));return[norm(cross(y,d)),y,d]};
// the turn that takes direction a (side x) to direction b (side y)
const aim=(a,x,b,y)=>qmul(mq(...frame(b,y)),qinv(mq(...frame(a,x))));
/* p: {hips:{at,rot}, spine1..head:{rot}|headWorld, tail:[[pitch,yaw]..], aL.. {ball,dir,toe,pole}, hL..} -> turn and shift per bone */
export function solve(S,p){const D=SKEL(S),home={},par={};for(const[k,a,at]of D){home[k]=at;par[k]=a}const Q={},P={},out={};
 const put=(k,q,world,t)=>{const a=par[k],pq=a?Q[a]:[0,0,0,1],base=a?add(P[a],qrot(pq,sub(home[k],home[a]))):home[k];P[k]=t?add(base,a?qrot(pq,t):t):base;Q[k]=world?q:qmul(pq,q);out[k]={q:world?qmul(qinv(pq),q):q};if(t)out[k].t=t};
 const I=[0,0,0,1],e=r=>r?qeul(...r):I;const h=p.hips||{};put('hips',e(h.rot),false,h.at?sub(h.at,home.hips):null);const turn=k=>p.curl?qmul(qeul(0,p.curl*(p.curlBy?.[k]??1),0),qmul(Q[par[k]],e(p[k]))):null;for(const k of['spine1','spine2','chest','neck'])p.curl?put(k,turn(k),true,p.shift?.[k]):put(k,e(p[k]),false,p.shift?.[k]);
 /* eyes */const eyes=()=>{put('eyesHalf',I);put('eyesShut',I)};put('head',p.headWorld?e(p.headWorld):p.curl?turn('head'):e(p.head),!!(p.headWorld||p.curl),p.shift?.head);
 eyes();for(const s of[1,-1]){const n=s>0?'L':'R';put('ear'+n,e(p['ear'+n]||(p.ear?[p.ear[0],p.ear[1]*s,p.ear[2]*s]:null)));
  // front leg
  {const g=p['a'+n]||{};const J=S.J.ball;leg('arm'+n,'fore'+n,'hand'+n,null,g,s,[s*.12,.1,-1],[J[0]*s,J[1],J[2]])}
  {const g=p['h'+n]||{};leg('thigh'+n,'shin'+n,'foot'+n,'htoe'+n,g,s,[s*.25,.1,1],home['htoe'+n])}}
 function leg(a,b,c,t,g,s,pole,ballHome){if(g.fk){[a,b,c,t].forEach((k,i)=>{if(!k)return;const r=g.fk[i]||[0,0,0];put(k,qeul(r[0],r[1]*s,r[2]*s),false,i===0&&g.lift?[g.lift[0]*s,g.lift[1],g.lift[2]]:null)});return}if(g.abs)s=1;pole=g.pole?[g.pole[0]*s,g.pole[1],g.pole[2]]:pole;const lift=g.lift?[(g.lift[0]||0)*s,g.lift[1]||0,g.lift[2]||0]:null;const ball=g.ball?[g.ball[0]*s,g.ball[1],g.ball[2]]:ballHome,bd=sub(ballHome,home[c]),fd=g.dir?norm([g.dir[0]*s,g.dir[1],g.dir[2]]):norm(bd),l3=len(bd);
  const pa=par[a],A=add(P[pa],qrot(Q[pa],add(sub(home[a],home[pa]),lift||[0,0,0])));let T=sub(ball,mul(fd,l3));const v1=sub(home[b],home[a]),v2=sub(home[c],home[b]),l1=len(v1),l2=len(v2);let d=sub(T,A),L=len(d);const mx=(l1+l2)*.995;if(L>mx){out.short=Math.max(out.short||0,L-mx);T=add(A,mul(d,mx/L));d=sub(T,A);L=mx}L=Math.max(L,Math.abs(l1-l2)*1.02+.01);
  const u=norm(d),cs=clamp((l1*l1+L*L-l2*l2)/(2*l1*L),-1,1);let w=norm(sub(pole,mul(u,dot(pole,u))));const K=add(A,add(mul(u,l1*cs),mul(w,l1*Math.sqrt(1-cs*cs))));
  // hinge side: across the bend, turned so it matches the standing leg
  const hn=norm(cross(w,u)),h0=(()=>{const u0=norm(add(v1,v2)),w0=norm(sub(pole0(a),mul(u0,dot(pole0(a),u0))));return norm(cross(w0,u0))})();
  put(a,aim(v1,h0,sub(K,A),hn),true,lift);put(b,aim(v2,h0,sub(T,K),hn),true);
  const side=g.side?norm([g.side[0]*s,g.side[1],g.side[2]]):null;const xb=[1,0,0];put(c,aim(bd,xb,fd,side||cleanX(fd,hn,h0)),true);if(!t)return;const td=g.toe?norm([g.toe[0]*s,g.toe[1],g.toe[2]]):[0,-.12,1];put(t,aim([0,-.12,1],xb,td,side||cleanX(td,hn,h0)),true)}
 function pole0(a){return a[0]==='a'?[0,.1,-1]:[0,.1,1]}
 function cleanX(d,hn,h0){const x=dot(h0,[1,0,0])>0?hn:mul(hn,-1);const m=norm([x[0]*.35+.65,x[1]*.35,x[2]*.35]);return m}
 if(p.tailRound!=null){/* the tail goes on along the ring that the back makes, and lies against the body */const A=P.hips,B=P.spine2,C=P.neck,[ax,az,bx,bz,cx,cz]=[A[0],A[2],B[0],B[2],C[0],C[2]],d=2*(ax*(bz-cz)+bx*(cz-az)+cx*(az-bz)),q=(x,z)=>x*x+z*z;const ox=(q(ax,az)*(bz-cz)+q(bx,bz)*(cz-az)+q(cx,cz)*(az-bz))/d,oz=(q(ax,az)*(cx-bx)+q(bx,bz)*(ax-cx)+q(cx,cz)*(bx-ax))/d,R=Math.hypot(ax-ox,az-oz)+p.tailRound;out.ring=[ox,oz,R];
  const o=add(P.hips,qrot(Q.hips,sub(home.tail1,home.hips)));let x=o[0],z=o[2],last=null;p.tailWay=Array.from({length:6},(_,i)=>{const l=len(sub(S.J.tail[i+1],S.J.tail[i]))*(i?1:.8);let best=null,bd=1e9;for(let t=-180;t<180;t+=3){const r=t*Math.PI/180,X=x+Math.sin(r)*l,Z=z+Math.cos(r)*l;/* round the ring, the way the back runs */const cr=(x-ox)*(Z-oz)-(z-oz)*(X-ox);const dir=(bx-ox)*(az-oz)-(bz-oz)*(ax-ox);if(cr*dir<0)continue;let e=Math.abs(Math.hypot(X-ox,Z-oz)-R);if(last!=null){let w=Math.abs(((t-last)%360+540)%360-180);e+=Math.max(0,w-52)*.4}if(e<bd){bd=e;best=t}}last=best;x+=Math.sin(best*Math.PI/180)*l;z+=Math.cos(best*Math.PI/180)*l;return[best,i?(i>4?4:0):-50]})}
 const fit=A=>A&&Array.from({length:6},(_,i)=>{const x=i*(A.length-1)/5,j=Math.min(A.length-2,Math.floor(x));return A[j].map((v,k)=>v+(A[j+1][k]-v)*(x-j))});const T=fit(p.tail)||[],TW=fit(p.tailWay);if(TW)for(let i=0;i<6;i++){/* the way each piece points: [round the compass, up] and never into the floor */const k='tail'+(i+1),bd=norm(sub(S.J.tail[i+1],S.J.tail[i])),l=len(sub(S.J.tail[i+1],S.J.tail[i])),[a,u]=TW[i].map(x=>x*Math.PI/180),pk=par[k],o=add(P[pk],qrot(Q[pk],sub(home[k],home[pk])));let y=Math.sin(u);const fl=S.tr(i+1)*.98;y=Math.max(y,Math.min(1,(fl-o[1])/l));y=clamp(y,-1,1);const h=Math.sqrt(1-y*y)*(Math.cos(u)<0?-1:1),d=[Math.sin(a)*h,y,Math.cos(a)*h];put(k,aim(bd,[1,0,0],d,[-Math.cos(a),0,Math.sin(a)]),true)}else for(let i=0;i<6;i++){const r=T[i]||[0,0];put('tail'+(i+1),qeul(r[0],r[1],r[2]||0))}
 if(p.shut)out.shut=1;if(p.scale)out.scale=p.scale;out._P=P;out._Q=Q;return out}
const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i));
// +x turn: a leg swings back, the head nods down, the tail lifts. +y turn: towards +x
const both=(k,o)=>({[k+'L']:o,[k+'R']:o});const way=(a,u)=>a.map((x,i)=>[x,u[i]]);
const sitting={hips:{at:[0,7.1,-9.4],rot:[-70,0,0]},spine1:[14,0,0],spine2:[15,0,0],chest:[6,0,0],neck:[-6,0,0],headWorld:[4,0,0],...both('a',{ball:[2.3,1.3,7.4],lift:[0,-1.7,-.4]}),...both('h',{ball:[4.7,1.35,-.8],dir:[.1,-.1,1],toe:[.12,-.1,1],pole:[.3,1,.6]}),tailWay:way([172,150,122,92,64,40,20,2],[-60,-10,0,0,0,0,0,6])};
// ph: where in the breath, 0 to 1. br: chest, sw: tail tip
const wave=(ph,o=0)=>Math.sin((ph+o)*Math.PI*2);
const upOf=S=>(S.B.leg-1)*12;
const sway=(T,ph,k)=>T.map((v,i)=>[v[0]+wave(ph,-i*.09)*k*i/7,v[1]]);
export const POSES={
 bind:()=>({}),
 stand:(S,ph=0)=>({hips:{at:[0,S.J.hips[1]-.12-.12*wave(ph),S.J.hips[2]]},neck:[-3+.5*wave(ph),0,0],head:[5-.5*wave(ph),0,0],tailWay:sway(way([180,180,180,180,180,180,180,180],[-30,-14,6,32,58,74,62,30]),ph,16)}),
 sit:(S,ph=0,lean=0)=>({...sitting,chest:[6+lean+.8*wave(ph),0,0],neck:[-6-lean-.8*wave(ph),0,0],tailWay:sway(sitting.tailWay,ph,9)}),
 loaf:(S,ph=0)=>({shut:1,scale:both('fore',1-.45*clamp(Math.max(0,S.B.leg-1)*7+Math.max(0,1-S.B.bulk)*4,0,1)),hips:{at:[0,7.6,-3.6],rot:[-9,0,0]},spine1:[12,0,0],spine2:[11+.7*wave(ph),0,0],chest:[-1,0,0],neck:[-46-.7*wave(ph),0,0],headWorld:[7,0,0],shift:{spine1:[0,.3,-2.2],spine2:[0,.2,-2.5],chest:[0,0,-2.4],neck:[0,-.6,-2.6],head:[0,-1.2,-.6]},
  ...both('a',{fk:[[44+Math.max(0,S.B.leg-1)*90,0,4],[-128,0,0],[172,0,0]],lift:[-1-Math.max(0,1-S.B.bulk)*3,1.2+Math.max(0,1-S.B.bulk)*3,-.4-Math.max(0,S.B.leg-1)*6-Math.max(0,1-S.B.bulk)*5]}),
  ...both('h',{ball:[2.9,1.35,-1.6],dir:[.06,-.08,1],pole:[.14,.42,1]}),
  tailWay:sway(way([150,112,72,34,10,-6,-14,-20],[-50,-20,0,0,0,0,0,4]),ph,5)}),
 sleep:(S,ph=0)=>({shut:1,hips:{at:[3.9,8.2,-6.6],rot:[-4,-120,30]},spine1:[0,0,.8*wave(ph)],curl:43,curlBy:{neck:.95,head:1.05},chest:[1,0,0],neck:[26,0,0],headWorld:[15+.5*wave(ph),136,10],ear:[-6,0,0],
  aL:{fk:[[48,0,8],[-130,0,0],[168,0,0]],lift:[-1.3,1.8-Math.max(0,S.B.leg-1)*4,0]},aR:{fk:[[48,0,8],[-130,0,0],[168,0,0]],lift:[-1.3,1.9-Math.max(0,S.B.leg-1)*4,0]},
  hL:{fk:[[-20,0,-20],[62,0,0],[-112,0,0],[8,0,0]]},hR:{fk:[[-46,0,-32],[80,0,0],[-108,0,0],[8,0,0]]},
  tailRound:1.2+Math.max(0,S.B.bulk-1)*4,shift:{spine2:[0,-.7,0],chest:[0,-1.1,0]}}),
 stretch:(S,ph=0)=>({hips:{at:[0,21.6+upOf(S),-13],rot:[25+.8*wave(ph)+upOf(S)*2.2,0,0]},spine1:[9,0,0],spine2:[1,0,0],chest:[-9,0,0],neck:[-20,0,0],headWorld:[-6,0,0],ear:[-8,0,0],
  ...both('a',{ball:[3.4,1.3,21.6+upOf(S)*.8],dir:[0,-.6,.8],pole:[.4,-.35,-1],lift:[0,.7,1.2]}),...both('h',{ball:[3.5,1.4,-15.4],dir:[0,-1,.5]}),
  tailWay:sway(way([180,180,180,180,180,180,180,180],[20,44,62,74,84,92,108,130]),ph,14)}),
 groom:(S,ph=0,lean=0)=>({...sitting,shut:1,chest:[6+lean,0,0],neck:[10-lean+3*wave(ph),0,0],headWorld:[38+5*wave(ph),16,-6],paw:[0,-1.9+.9*wave(ph),6.6]}),
 purr:(S,ph=0,lean=0)=>({...sitting,shut:1,chest:[6+lean+.8*wave(ph),0,0],neck:[-10-lean,0,4],headWorld:[-7+1.5*wave(ph),12,15+3*wave(ph,.2)],ear:[-4,0,3],tailWay:sway(sitting.tailWay,ph,12)}),
};
export const NAMES=['stand','walk','sit','loaf','sleep','purr','stretch','groom'];
const loose=/^(foot|htoe|hand|fore|tail|ear|eyes)/;
// where the corners of the PS1 skin end up
export function skinned(K,o){const S=K.S,D=SKEL(S),home=Object.fromEntries(D.map(e=>[e[0],e[2]]));return K.lo.P.map((p,i)=>{let r=[0,0,0];const w=K.lo.W[i];for(const k in w)r=add(r,mul(add(o._P[k],qrot(o._Q[k],sub(p,home[k]))),w[k]));return r})}
// a pose set on the ground for this very cat: legs that reach, a belly that rests on the floor
export function place(K,name,ph=0){const S=K.S;if(name==='walk')return walk(S,ph);if(!POSES[name])return solve(S,{});K.fit??={};
 const make=(ph,f)=>{const p=POSES[name](S,ph,f.lean);p.hips={...p.hips,at:p.hips?.at&&[p.hips.at[0],p.hips.at[1]+f.y,p.hips.at[2]]};if(p.paw){const q=solve(S,{...p,paw:0}),m=add(q._P.head,qrot(q._Q.head,sub(S.h(...p.paw),S.J.head)));p.aL={ball:[m[0],m[1],m[2]],dir:[-.3,.8,.3],pole:[.3,-1,-.45]}}return solve(S,p)};
 let f=K.fit[name];if(!f){f={lean:0,y:0};const low=o=>{const Q=skinned(K,o);let m=1e9;K.lo.W.forEach((w,i)=>{const b=Object.keys(w).reduce((a,k)=>w[k]>(w[a]||0)?k:a);if(name!=='sleep'&&loose.test(b)||/^(tail)/.test(b))return;m=Math.min(m,Q[i][1])});return m};
  if(['sit','groom','purr','loaf','sleep'].includes(name))for(let i=0;i<5;i++){const o=make(0,f);if(/^(sit|groom|purr)$/.test(name)){if((o.short||0)>.05)f.lean+=3+o.short*2}f.y+=(/^(sit|groom|purr)$/.test(name)?.15:.06)-low(o)}/* a lying cat is soft: it settles a little way into the floor instead of touching it at one point */f.y-=({loaf:1.7,sleep:2.1}[name]||0)*S.B.size;K.fit[name]=f}
 return make(ph,f)}
export const pose=(S,n)=>solve(S,(POSES[n]||POSES.bind)(S));
// a four-beat walk; t runs from 0 to 1 and closes on itself. step: how far a paw travels in cm
export const walk=(S,t,step=13)=>{const T=Math.PI*2,w=x=>x-Math.floor(x),duty=.64;const foot=(ph,z0,x,front)=>{const u=w(t+ph);let z,y,a,c;const y0=front?1.3:1.4;
  if(u<duty){const k=u/duty;z=step*(.5-k);y=0;const l=sst(.68,1,k);y=l*1.1;a=front?lerp(-12,26,k):lerp(-6,20,k);a+=l*26;c=l*-34}
  else{const k=(u-duty)/(1-duty),e=k*k*(3-2*k);z=step*(-.5+e);y=Math.sin(Math.PI*Math.min(1,k*1.05))*(front?3.1:2.5)+1.1*(1-k)**3;a=lerp(front?52:46,front?-12:-6,sst(.12,1,k))+Math.sin(Math.PI*k)*(front?42:20);c=lerp(-34,0,k)+Math.sin(Math.PI*k)*30}
  if(front&&a>0)y=Math.max(y,Math.sin(a*Math.PI/180)*2.4);const r=a*Math.PI/180,b=front?[0,-.75,.66]:[0,-.93,.37],rot=(v,r)=>[v[0],v[1]*Math.cos(r)-v[2]*Math.sin(r),v[1]*Math.sin(r)+v[2]*Math.cos(r)];const d=rot(b,r),q=(a+c)*Math.PI/180;return{ball:[x,y0+Math.max(0,y),z0+z],dir:d,toe:rot([0,-.12,1],Math.max(-.3,u<duty&&u<duty*.68?0:q*.7))}};
 const s=Math.sin(T*t),c=Math.cos(T*t),c2=Math.cos(T*2*t);const J=S.J;
 return solve(S,{hips:{at:[.35*s,J.hips[1]-.5+.25*c2,J.hips[2]],rot:[0,2.6*c,1.6*s]},spine1:[0,-1.6*c,-.6*s],spine2:[0,-1.6*c,-.6*s],chest:[0,-1.2*c,-1.2*s],neck:[-2+1.2*c2,.8*c,0],head:[4-1.2*c2,.8*c,0],
  hL:foot(0,-14.2,2.5,0),aL:{...foot(.75,8,2.3,1)},hR:foot(.5,-14.2,2.5,0),aR:{...foot(.25,8,2.3,1)},
  tail:rep(8,i=>[[-12,0,8,14,16,14,4,-8][i],(5+i)*Math.sin(T*t-i*.55)*.55])})};

// halfway between two poses, the way a player blends clips
export const blend=(A,B,t,rise=0)=>{/* rise: how far the paws would dip into the floor halfway, in cm; the body goes up by that much on the way */const o={shut:t>.5?B.shut:A.shut,scale:{}};for(const k of['foreL','foreR'])o.scale[k]=(A.scale?.[k]??1)*(1-t)+(B.scale?.[k]??1)*t;for(const k in A)if(A[k]?.q&&B[k])o[k]={q:qslerp(A[k].q,B[k].q,t),t:[0,1,2].map(i=>(A[k].t?.[i]||0)*(1-t)+(B[k].t?.[i]||0)*t)};if(rise)o.hips.t[1]+=rise*Math.sin(Math.PI*t)**.7;return o};
