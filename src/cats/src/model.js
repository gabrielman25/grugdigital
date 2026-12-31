// Puts a cat together: detailed and PS1, one skeleton, one picture layout.
import{sculpt,grad,cast,BASE}from'./shape.js';import{cage,divide,relax,check}from'./cage.js';import{ear,eyeball,lidEdge,lid,cutEyes,eyePatch,whiskers}from'./face.js';import{coat,COATS}from'./coat.js';import{raster,big,small,closing,same,bytes,normals,paintEye,finish,shade}from'./bake.js';import{longHair,collar}from'./fur.js';import{norm,cross,sub,add,mul,dot,clamp,len}from'./vec.js';
export const smooth=M=>{const N=M.P.map(()=>[0,0,0]);for(const f of M.F){for(let k=1;k<f.v.length-1;k++){const n=cross(sub(M.P[f.v[k]],M.P[f.v[0]]),sub(M.P[f.v[k+1]],M.P[f.v[0]]));for(const i of[f.v[0],f.v[k],f.v[k+1]])for(let q=0;q<3;q++)N[i][q]+=n[q]}}M.N=N.map(norm);return M};
const facing=M=>{let s=0;const c=[0,0,0];M.P.forEach(p=>p.forEach((v,k)=>c[k]+=v/M.P.length));return M};
const turnTo=(M,o)=>{/* faces look away from o */for(const f of M.F){const n=cross(sub(M.P[f.v[1]],M.P[f.v[0]]),sub(M.P[f.v[2]],M.P[f.v[0]]));if(dot(n,sub(M.P[f.v[0]],o))<0){f.v.reverse();f.uv.reverse()}}return M};
const hit=(M,o,d)=>{let best=1e9;for(const f of M.F){if(f.p!=='head')continue;for(let k=1;k<f.v.length-1;k++){const a=M.P[f.v[0]],b=sub(M.P[f.v[k]],a),c=sub(M.P[f.v[k+1]],a),p=cross(d,c),t=dot(b,p);if(Math.abs(t)<1e-9)continue;const s=sub(o,a),u=dot(s,p)/t;if(u<-1e-4||u>1.0001)continue;const q=cross(s,b),v=dot(d,q)/t;if(v<-1e-4||u+v>1.0001)continue;const r=dot(c,q)/t;if(r>.01)best=Math.min(best,r)}}return best<1e9?best:null};
export function shapeCat(B={},o={}){const b={...BASE,...B},S=sculpt(b),Sl=sculpt(b,false),lo=cage(Sl);
 let hi=cage(S);const headAt=hi.headAt;const lv=o.levels??4;for(let i=0;i<lv;i++){hi=relax(divide(hi),S.all,i<2?2:1,headAt)}{const hd=new Set();for(const f of hi.F)if(f.p==='head')f.v.forEach(i=>hd.add(i));hi.N=hi.P.map(p=>grad(S.all,p,.03));
 // the skin dips behind the eye wherever the lids are open
 for(const i of hd){const p=hi.P[i];for(const E of S.eyes)if(p[0]*E.s>0){const e=S.eyeAt(E,...p);if(e[2]>.2){const al=S.almond(E,e[0],e[1])/S.hs,d=norm(sub(p,E.c));if(al<.02)hi.P[i]=add(E.c,mul(d,E.r-.12));else if(al<.6&&e[3]>E.r+.03){const k=Math.max(Math.min(1,(al-.02)/.45),clamp(((e[3]-E.r)/S.hs-.18)/.4));hi.P[i]=add(E.c,mul(d,E.r+.03+(e[3]-E.r-.03)*k*k*(3-2*k)))}}}}}
 const unused=o.none&&hi.P.map(p=>grad(S.all,p,.03));
 let rs=7;const rnd=()=>(rs=rs*16807%2147483647)/2147483647;
 const hiEars=[1,-1].map(s=>smooth(ear(S,s,16,14,false))),loEars=[1,-1].map(s=>smooth(ear(Sl,s,2,2,true)));
 const eyes=S.eyes.map(E=>smooth(turnTo(eyeball(E),E.c))),rims=S.eyes.map(E=>smooth(turnTo(lidEdge(E),E.c)));rims.forEach((m,i)=>{/* tube: turn by its own ring */smooth(fixTube(m,8))});
 const hiLids=S.eyes.map(E=>smooth(turnTo(lid(E,40,10),E.c)));
 const loFur=longHair(Sl,lo,false,o.collar),hiFur=longHair(S,lo,true,o.collar),loCol=collar(Sl,lo,o.collar,false),hiCol=collar(S,lo,o.collar,true);[hi,...hiEars].forEach(m=>shade(S.all,m));
 const wh=smooth(fixTube(whiskers(S,rnd,S.all),4));
 smooth(lo);const cutLo=cutEyes(Sl,lo),loLids=[1,2].flatMap(k=>cutLo.spots.map(s=>eyePatch(cutLo.mesh,s,k)));return{S,Sl,lo:cutLo.mesh,hi,hiEars,loEars,eyes,rims,hiLids,loLids,loFur,hiFur,loCol,hiCol,wh,check:check(cutLo.mesh),checkHi:check(hi),B:b}}
function fixTube(M,m){/* faces of a tube point away from its core */for(const f of M.F){const r0=Math.floor(f.v[0]/m),c=[0,0,0];for(let j=0;j<m;j++)for(let q=0;q<3;q++)c[q]+=M.P[r0*m+j][q]/m;const n=cross(sub(M.P[f.v[1]],M.P[f.v[0]]),sub(M.P[f.v[2]],M.P[f.v[0]]));if(dot(n,sub(M.P[f.v[0]],c))<0){f.v.reverse();f.uv.reverse()}}return M}
export const skins=K0=>[K0.hi,...K0.hiEars,...K0.hiLids,...K0.hiFur,...K0.hiCol];
export function dress(K0,C,o={}){const K=coat(K0.S,C,o.seed??1),Z=o.size??2048;const G=raster(skins(K0),Z),D=big(K0.S,K,G,{eyes:false,width:o.width??(Z>=4096?.05:Z<2000?.1:.075),rows:o.rows});
 return{K,G,D}}
export const PHOTO={eyes:true,width:.12,length:1.3,steps:7};
export function photo(K0,K,o={}){/* the PS1 picture: same coat, eyes painted in */const G=raster([K0.hi,...K0.hiEars,...K0.loLids.map(m=>({...m,P:m.flat})),...K0.hiFur,...K0.hiCol],o.from??512),D=big(K0.S,{...K,wide:1.9},G,{...PHOTO,rows:o.rows,flat:raster([{...K0.lo,F:K0.lo.F.filter(f=>f.p==='head')}],o.from??512)});if(o.rows)return D;const on=closing(K0,K,D,G),px=small(D,G,o.sheet??256,o);if(!o.sheet)same(K0,on,px,G.S);return px}
export function eyePicture(K,side=0,S=512){const o=new Uint8ClampedArray(S*S*4);for(let y=0;y<S;y++)for(let x=0;x<S;x++){const c=paintEye({iris:K.c.irisOf[side]},(x/S-.5)*2,(.5-y/S)*2);for(let k=0;k<3;k++)o[(y*S+x)*4+k]=255*Math.pow(clamp(c[k]),1/2.2);o[(y*S+x)*4+3]=255}return o}
export const loParts=K=>[K.lo,...K.loEars,...K.loLids,...K.loFur,...K.loCol];
export{bytes,normals};
