// The cat as a sculpted distance field, in centimetres. +z is forward, +y up. Standing, square on its feet: the pose the skin is bound in.
import {add,sub,mul,dot,len,norm,clamp,qrot,qinv,qeul,qfrom,mix} from './vec.js';
const ell=(c,r,k,o={})=>{const q=o.rot?qinv(qeul(...o.rot)):null;return{t:0,c,r,k,q,b:Math.max(...r),mid:c}};
const cone=(a,b,r1,r2,k,o={})=>({t:1,a,r1,r2,k,b:len(sub(a,b))/2+Math.max(r1,r2),mid:mix(a,b,.5),ba:sub(b,a),l2:dot(sub(b,a),sub(b,a)),fl:o.flat});
function dist(p,x,y,z){
 if(p.t===0){let a=x-p.c[0],b=y-p.c[1],c=z-p.c[2];if(p.q){[a,b,c]=qrot(p.q,[a,b,c])}const r=p.r,u=a/r[0],v=b/r[1],w=c/r[2],k0=Math.sqrt(u*u+v*v+w*w);const u1=u/r[0],v1=v/r[1],w1=w/r[2],k1=Math.sqrt(u1*u1+v1*v1+w1*w1);return k1<1e-9?-Math.min(...r):k0*(k0-1)/k1}
 const pa=x-p.a[0],pb=y-p.a[1],pc=z-p.a[2],B=p.ba,rr=p.r1-p.r2,a2=p.l2-rr*rr,il=1/p.l2,Y=pa*B[0]+pb*B[1]+pc*B[2],Z=Y-p.l2;const e0=pa*p.l2-B[0]*Y,e1=pb*p.l2-B[1]*Y,e2=pc*p.l2-B[2]*Y,X2=e0*e0+e1*e1+e2*e2,Y2=Y*Y*p.l2,Z2=Z*Z*p.l2,k=Math.sign(rr)*rr*rr*X2;
 if(Math.sign(Z)*a2*Z2>k)return Math.sqrt(X2+Z2)*il-p.r2;if(Math.sign(Y)*a2*Y2<k)return Math.sqrt(X2+Y2)*il-p.r1;return(Math.sqrt(X2*a2*il)+Y*rr)*il-p.r1}
const smin=(a,b,k)=>{const h=k-Math.abs(a-b);return h>0?Math.min(a,b)-h*h/(4*k):Math.min(a,b)};
const smax=(a,b,k)=>-smin(-a,-b,k);
const chain=(L,x,y,z)=>{let d=1e3;for(const p of L){const m=p.mid,q=Math.abs(p.k);const far=Math.sqrt((x-m[0])**2+(y-m[1])**2+(z-m[2])**2)-p.b;if(far>d+q&&p.k>0)continue;if(p.k<0){if(far<q)d=smax(d,-dist(p,x,y,z),q)}else d=smin(d,dist(p,x,y,z),p.k)}return d};
export const BASE={size:1,leg:1,bulk:1,head:1,muzzle:1,ear:1,tail:1,tailFat:1,face:1,eye:1,slant:.24,fluff:0,fold:0,dome:0,kink:0};
// joints on the +x side; mirrored for the other
export function joints(B=BASE){const L=B.leg;const Y=y=>y*L; // lower legs scale, body rides up
 const up=(L-1)*12;const b=(x,y,z)=>[x,y+up,z];
 const J={
  hips:b(0,20.9,-13),spine1:b(0,22,-7.5),spine2:b(0,21.8,-1.5),chest:b(0,21.4,4.5),neck:b(0,22.2,9.9),head:b(0,24.9,12.9),headEnd:b(0,28,20.5),
  scap:b(2.6,22.6,6.2),shoulder:b(3.5,16.6,9.6),elbow:b(3.5,12.6,4.9),wrist:[3.2,Y(3.6),6.3],ball:[3.2,1.3,8.3],toe:[3.2,1,10],
  hip:b(3,20.2,-13),knee:b(4,13.2,-8.2),hock:[3.4,Y(6.7),-16.2],hball:[3.4,1.4,-14],htoe:[3.4,1,-11.9]};
 const T=[];let p=b(0,21.1,-17.3);const n=6,l=27*B.tail/n;for(let i=0;i<=n;i++){T.push(p);const a=(B.tail<.4?.5:-.5)+.075*i;p=add(p,[0,Math.sin(a)*l,-Math.cos(a)*l])}J.tail=T;return J}
export function sculpt(B=BASE,fine=true){
 const fl=B.fluff;const J=joints(B),up=(B.leg-1)*12,g=B.bulk,Y=y=>y+up,m=c=>[-c[0],c[1],c[2]],M=(f)=>[f(1),f(-1)];
 const H=J.head,hs=B.head*1.25,h=(x,y,z)=>[x*hs,H[1]+2.05*hs+y*hs,H[2]+3.6*hs+z*hs]; // head space: origin mid skull
 const torso=[
  ell([0,Y(18.9),5.8],[4.35*g,5.7,6.6],2,{rot:[8,0,0]}), // ribs
  ell([0,Y(18.8),-1.5],[4.3*g,4.9*g,7.6],3),
  ell([0,Y(18.7),-6.5],[4.05*g,4.7*g,6],3),
  ell([0,Y(18.7),-12.6],[4.1*g,4.6,5.5],3,{rot:[-24,0,0]}), // rump
  cone([0,Y(19.8),-15],[0,Y(21.75),-9],2.1,2.4,2.5),cone([0,Y(21.75),-9],[0,Y(20.95),-.5],2.4,2.3,2.5),cone([0,Y(20.95),-.5],[0,Y(21.4),7],2.3,2.2,2.5), // back line
  ell([0,Y(16.6),10.4],[3.1*g,3.6,3.2],2.6), // breast
  ...M(s=>ell([s*2.55*g,Y(19.6),6.8],[1.75,5.2,3],2.2,{rot:[-24,0,s*7]})), // shoulder blade
  ...fl>.3?[ell([0,Y(18.4),9.6],[4.5*g+.9*fl,4.8+1.5*fl,3.7+.9*fl],2.6,{rot:[-20,0,0]}),ell([0,Y(17.6),-3],[4.2*g+1*fl,4.7+1.3*fl,9],3),...M(s=>ell([s*2.9*g,Y(15.6),-14.2],[2.3+.7*fl,4.9,3.2+1.1*fl],2)),...M(s=>ell([s*3.1,Y(13),6.4],[2.1+.35*fl,4.6,2.4+.4*fl],1.6))]:[],
  ...M(s=>ell([s*2.75*g,Y(17.4),-11.6],[2.1,4.9,4.5],2.2,{rot:[-26,0,s*4]})), // thigh mass
 ];
 const neck=[...fl>.3?[cone([0,Y(19.6),8.6],[0,H[1]-.3,H[2]+.2],4.6*g+.5*fl,3.7+.55*fl,2.6)]:[],cone([0,Y(19.9),7],[0,H[1]+.8,H[2]+.8],4.5*g,3.35,2.6),cone([0,Y(17.8),9.8],[0,H[1]-.6,H[2]+1.6],3.2*g,2.75,2.4)];
 const f=B.face,mz=B.muzzle;
 const head=[
  ell(h(0,.35,-.35),[3.75*hs,3.35*hs,3.9*hs],2), // skull
  ell(h(0,1.5,-.35),[3.05*hs,2.72*hs,3.2*hs],1.6), // dome
  ...B.dome?[ell(h(0,1.3,1.5),[2.7*hs,2.1*hs,2.1*hs+.5*hs*B.dome],1.4)]:[],
  ell(h(0,1.35,1.4),[2.7*hs,1.95*hs,2.4*hs],1.6), // forehead
  ...M(s=>ell(h(s*2.35*f,-1.05,.9),[1.85*hs,1.95*hs,2.3*hs],1.5)), // cheeks
  ell(h(0,-.75,2.5),[2.35*hs,1.9*hs,2.3*hs],1.6),
  cone(h(0,.92,2.95),h(0,-.55,4.5+.55*mz),1.05*hs,.68*hs,1), // bridge
  ...M(s=>ell(h(s*.72,-1.5,3.95+.6*mz),[1.08*hs,.93*hs,1.15*hs],.5)), // whisker pads
  ell(h(0,-2.45,3.45+.45*mz),[1.0*hs,.74*hs,1.1*hs],.55), // chin
  ell(h(0,-1.95,1.2),[2.2*hs,1.25*hs,2.6*hs],1.4), // jaw
  ...M(s=>ell(h(s*1.72,.32,2.62),[(1.46*B.eye+.04)*hs,(1.46*B.eye+.01)*hs,(1.46*B.eye+.03)*hs],.7)), // lids round the eyes
  ...M(s=>cone(h(s*1.0,1.55,3.0),h(s*2.6,1.5,2.05),.5*hs,.45*hs,1)), // brows
  ...M(s=>ell(h(s*2.3,2.3,-.45),[1.2*hs,1.15*hs,1.05*hs],1.7,{rot:[0,0,-s*35]})), // ear roots
  cone(h(-.24,-.62,5.02+.58*mz),h(.24,-.62,5.02+.58*mz),.36*hs,.36*hs,.35), // nose
 ];
 const T=J.tail,tf=B.tailFat,tail=[];const tr=i=>[1.9,1.42,1.32,1.28,1.23,1.08,.72][i]*tf*(1+.55*fl*[.1,.8,1.15,1.25,1.15,.8,.3][i]);for(let i=0;i<6;i++)tail.push(cone(T[i],T[i+1],tr(i),tr(i+1),.12));
 tail.unshift(cone([0,Y(19.9),-13.6],T[0],2.5,1.95*Math.max(1,tf*.9),.6));
 const arm=s=>{const q=c=>[c[0]*s,c[1],c[2]],e=q(J.elbow),w=q(J.wrist),b=q(J.ball),t=q(J.toe);
  return[cone(q(J.shoulder),e,2.3*g,1.85*g,2),ell(add(e,[0,1.2,-.3]),[1.65,2.5,2],1.2),cone(e,add(w,[0,.6,0]),1.75*g,1.16,1.2),cone(add(w,[0,.8,0]),w,1.16,1.18,.6),cone(w,b,1.18,1.2,.7),
   ell([b[0],1.15,b[2]+.1],[1.6,1.15,1.85],.6),
   ...!fine?[ell([t[0],.98,t[2]-.35],[1.72,.98,1.5],.5)]:[-1.02,-.36,.36,1.02].map((x,i)=>ell([t[0]+x*1.12,.95,t[2]-(i%3?0:.55)+.1],[.58,.9,1.12],.22)),
   ell([w[0],w[1]-.7,w[2]-.95],[.55,.5,.45],.4)]};
 const leg=s=>{const q=c=>[c[0]*s,c[1],c[2]],hp=q(J.hip),k=q(J.knee),hk=q(J.hock),b=q(J.hball),t=q(J.htoe);
  return[ell(add(mix(hp,k,.45),[s*.1,.2,-.6]),[2.25*g,5.1,3.9],1.5,{rot:[-32,0,0]}),cone(mix(hp,k,.4),add(k,[0,0,-.4]),3*g,2,2.4),cone(add(k,[0,-.2,-.3]),mix(k,hk,.55),1.95*g,1.5,1.4),cone(mix(k,hk,.5),hk,1.55,1.08,1),
   cone(add(hk,[0,.2,-.25]),add(hk,[0,-.5,-.1]),1.1,1.08,.6),cone(hk,b,1.08,1.14,.8),ell([b[0],1.1,b[2]+.3],[1.5,1.1,1.95],.6),
   ...!fine?[ell([t[0],.96,t[2]-.35],[1.66,.96,1.5],.5)]:[-1,-.35,.35,1].map((x,i)=>ell([t[0]+x*1.1,.93,t[2]-(i%3?0:.5)+.1],[.55,.88,1.1],.22))]};
 const parts={torso,neck,head,tail,aL:arm(1),aR:arm(-1),hL:leg(1),hR:leg(-1)};
 const eyes=M(s=>{const f=norm([s*.40,.06,.92]),r=norm([f[2],0,-f[0]]),u=[f[1]*r[2]-f[2]*r[1],f[2]*r[0]-f[0]*r[2],f[0]*r[1]-f[1]*r[0]],a=s*B.slant,c=Math.cos(a),n=Math.sin(a);
  return{s,c:h(s*1.72,.32,2.62),r:1.46*hs*B.eye,a:B.slant,f,x:add(mul(r,c),mul(u,n)),y:sub(mul(u,c),mul(r,n)),w:1.16*hs*B.eye,up:.86*hs*B.eye,dn:.72*hs*B.eye}});
 // (a,b) on the eye, measured along the ball, and the way out of it
 const eyeAt=(E,x,y,z)=>{const d=[x-E.c[0],y-E.c[1],z-E.c[2]],l=len(d)||1e-6,a=dot(d,E.x)/l,b=dot(d,E.y)/l,f=dot(d,E.f)/l,q=Math.hypot(a,b)||1e-9,t=Math.atan2(q,f)*E.r/q;return[a*t,b*t,f,l]};
 const almond=(E,a,b)=>{const q=a/E.w,t=b>0?E.up:E.dn;return(Math.pow(Math.pow(Math.abs(q),2.1)+Math.pow(Math.abs(b/t),1.75),.5)-1)*.8*E.dn};
 const body=[...torso,...neck],hd=[...neck,...head];
 const fHead=(x,y,z)=>{let d=chain(head,x,y,z);if(fine&&d<1&&z>H[2]+4)for(const E of eyes)if(x*E.s>0){const q=eyeAt(E,x,y,z);if(q[2]>.2)d=smax(d,-Math.max(almond(E,q[0],q[1]),E.r-.07-q[3]),.16)}return d};
 const core=(x,y,z)=>{let d=chain(body,x,y,z);if(z>H[2]-9)d=smin(d,fHead(x,y,z),1.6);if(z<-9)d=smin(d,chain(tail,x,y,z),1.2);return d};
 const legs=(x,y,z)=>{let d=1e3;if(z>-1.5){d=chain(x>0?parts.aL:parts.aR,x,y,z);if(Math.abs(x)<2)d=Math.min(d,chain(x>0?parts.aR:parts.aL,x,y,z))}if(z<4){d=Math.min(d,chain(x>0?parts.hL:parts.hR,x,y,z));if(Math.abs(x)<2)d=Math.min(d,chain(x>0?parts.hR:parts.hL,x,y,z))}return d};
 const all=(x,y,z)=>{const a=core(x,y,z);if(y>Y(27)||z<-20.5)return a;return smin(a,legs(x,y,z),1.7)};
 return{J,B,parts,eyes,eyeAt,almond,h,hs,core,legs,all,torsoOnly:(x,y,z)=>chain(body,x,y,z),leg:k=>(x,y,z)=>chain(parts[k],x,y,z),headF:(x,y,z)=>chain(hd,x,y,z),tailF:(x,y,z)=>chain(tail,x,y,z),tr}}
export const grad=(f,p,e=.02)=>norm([f(p[0]+e,p[1],p[2])-f(p[0]-e,p[1],p[2]),f(p[0],p[1]+e,p[2])-f(p[0],p[1]-e,p[2]),f(p[0],p[1],p[2]+e)-f(p[0],p[1],p[2]-e)]);
export const settle=(f,p,n=6,step=.9)=>{for(let i=0;i<n;i++){const d=f(...p);if(Math.abs(d)<.002)break;p=sub(p,mul(grad(f,p),d*step))}return p};
// from inside outwards to the skin
export const cast=(f,o,dir,max=14)=>{let t=0,p=o;dir=norm(dir);let last=0;for(let i=0;i<200&&t<max;i++){p=add(o,mul(dir,t));const d=f(...p);if(d>0){let a=last,b=t;for(let j=0;j<18;j++){const c=(a+b)/2;f(...add(o,mul(dir,c)))>0?b=c:a=c}return add(o,mul(dir,b))}last=t;t+=Math.max(.06,-d*.7)}return p};
