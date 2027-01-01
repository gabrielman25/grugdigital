// Voxel Pet Maker: the block engine. No libraries, runs in a page, a worker or Node.
// Shapes are written in units (1 = the width of a pet's head) and snapped to whole cells at any density,
// so an eye, an ear or a horn is always clean: nothing is sampled from a mesh and nothing falls apart.
export const MAIN=1,LIGHT=2,DARK=3,ACCENT=4,GLOW=5,BLACK=6,SHINE=7,WHITE=8,ITEM=9,ITEM2=10,METAL=11,LID=12,IRIS=13,FOOT=14,EYE=15,MOUTH=16;

export function rng(seed){ let h=2166136261; for(const c of String(seed))h=Math.imul(h^c.codePointAt(0),16777619); h>>>=0;
  const f=()=>{h=(h+0x6D2B79F5)|0;let t=Math.imul(h^(h>>>15),1|h);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296;}; for(let i=0;i<4;i++)f();
  f.pick=a=>a[Math.floor(f()*a.length)]; f.range=(a,b)=>a+(b-a)*f(); f.chance=p=>f()<p; return f; }

const P=(v,e)=>Math.abs(v)**e;
// Each shape says whether a cell belongs, from its center in the shape's own box (-1 to 1 on each axis).
export const SHAPES={
  box:()=>true,
  soft:(p,q,r)=>P(p,9)+P(q,9)+P(r,9)<=1,
  round:(p,q,r)=>P(p,4.5)+P(q,4.5)+P(r,4.5)<=1,
  ball:(p,q,r)=>P(p,2.6)+P(q,2.6)+P(r,2.6)<=1,
  egg:(p,q,r)=>{const s=1-.18*(q+1);return P(p/s,2.8)+P(q,3.4)+P(r/s,2.8)<=1;},
  dome:(p,q,r)=>P(p,4)+P((q+1)/2,3)+P(r,4)<=1,
  bowl:(p,q,r)=>P(p,3)+P((1-q)/2,3)+P(r,3)<=1,
  tube:(p,q,r)=>P(p,2.8)+P(r,2.8)<=1,
  log:(p,q,r)=>P(p,3)+P(q,3)<=1,
  wheel:(p,q,r)=>P(q,2.4)+P(r,2.4)<=1,
  disc:(p,q,r)=>P(p,2.4)+P(q,2.4)<=1,
  cone:(p,q,r)=>Math.max(Math.abs(p),Math.abs(r))<=1.02-(q+1)*.48,
  steep:(p,q,r)=>Math.max(Math.abs(p),Math.abs(r))<=1.05-((q+1)/2)**1.6*.85,
  drop:(p,q,r)=>Math.max(Math.abs(p),Math.abs(r))<=1.02-(1-q)*.48,
  tri:(p,q)=>Math.abs(p)<=1.02-(q+1)*.48,
  triD:(p,q)=>Math.abs(p)<=1.02-(1-q)*.48,
  nose:(p,q,r)=>Math.max(Math.abs(p),Math.abs(q))<=1.05-(r+1)*.36,
  fin:(p,q,r)=>(r+1)/2<=1.05-(q+1)/2*.85,           // leans back
  sail:(p,q,r)=>P(r,2)+P((q+1)/2,2)<=1.05,
  ring:(p,q,r)=>{const a=Math.hypot(p,r);return a<=1.08&&a>=.55;},
  hoop:(p,q,r)=>{const a=Math.hypot(p,q);return a<=1.08&&a>=.5;},
  teeth:(p,q,r)=>q<0||Math.max(Math.abs(p),Math.abs(r))>.5,
};
const clampN=(n)=>Math.max(1,n);

export class Build{
  constructor(R){ this.R=R; this.ops=[]; this.paints=[]; this.g='body'; }
  sx(x){ return Math.round(x*this.R+this.R/2); }            // x is centered on the pet
  s(v){ return Math.round(v*this.R+1e-6); }
  odd(w){ let n=Math.round(w*this.R); if((n-this.R)%2){ n=w*this.R>n?n+1:n-1; } return Math.max(this.R%2?1:2,n); } // centered pieces keep the pet symmetrical
  add(o){ o.g=o.g||this.g; (o.paint?this.paints:this.ops).push(o); return o; }
  cells(x0,x1,y0,y1,z0,z1,shape,mat,o={}){ return this.add({k:'b',x0,x1:Math.max(x0+1,x1),y0,y1:Math.max(y0+1,y1),z0,z1:Math.max(z0+1,z1),shape:typeof shape==='function'?shape:SHAPES[shape||'box'],mat,...o}); }
  // C: a piece in the middle. M: a pair, left and right. S: one piece off the middle.
  C(mat,w,y0,y1,z0,z1,shape,o){ const n=this.odd(w),a=(this.R-n)/2; return this.cells(a,a+n,this.s(y0),this.s(y1),this.s(z0),this.s(z1),shape,mat,o); }
  M(mat,x0,x1,y0,y1,z0,z1,shape,o){ let a=this.sx(x0),b=this.sx(x1); if(b<=a)b=a+1; const Y=[this.s(y0),this.s(y1)],Z=[this.s(z0),this.s(z1)];
    this.cells(a,b,...Y,...Z,shape,mat,o); const f=typeof shape==='function'?shape:SHAPES[shape||'box']; this.cells(this.R-b,this.R-a,...Y,...Z,(p,q,r)=>f(-p,q,r),mat,o); }
  S(mat,x0,x1,y0,y1,z0,z1,shape,o){ return this.cells(this.sx(x0),this.sx(x1),this.s(y0),this.s(y1),this.s(z0),this.s(z1),shape,mat,o); }
  // A rope through points, with a thickness at each end. mat may be a function of how far along it is.
  path(mat,pts,r0,r1=r0,o={}){ this.add({k:'p',mat,pts,r0,r1,...o}); if(o.mirror)this.add({k:'p',mat,pts,r0,r1,...o,flip:true}); }
  paint(mat,only,f){ f(this.painter(mat,only)); }
  painter(mat,only){ const self=this,wrap=m=>(...a)=>{const keep=self.ops;self.ops=[];self[m](...a);const made=self.ops;self.ops=keep;for(const x of made){x.only=only;x.paint=1;x.mat=mat;self.paints.push(x);}}; return{C:wrap('C'),M:wrap('M'),S:wrap('S')}; }

  raster(){ const R=this.R,list=[...this.ops]; let lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9]; const ropes=new Map();
    for(const o of list){ if(o.k==='b'){ [o.x0,o.y0,o.z0].forEach((v,i)=>lo[i]=Math.min(lo[i],v)); [o.x1,o.y1,o.z1].forEach((v,i)=>hi[i]=Math.max(hi[i],v)); }
      else { const c=this.rope(o); ropes.set(o,c); for(const [x,y,z,n] of c){ lo[0]=Math.min(lo[0],x);lo[1]=Math.min(lo[1],y);lo[2]=Math.min(lo[2],z);hi[0]=Math.max(hi[0],x+n);hi[1]=Math.max(hi[1],y+n);hi[2]=Math.max(hi[2],z+n); } } }
    lo[1]=Math.max(0,lo[1]); const pad=1; lo=lo.map(v=>v-pad); hi=hi.map(v=>v+pad); const [w,h,d]=hi.map((v,i)=>v-lo[i]);
    const G=this.grid={w,h,d,lo,mat:new Uint8Array(w*h*d),grp:new Uint8Array(w*h*d),names:['']}; const gid=n=>{let i=G.names.indexOf(n);if(i<0)i=G.names.push(n)-1;return i;};
    const at=(x,y,z)=>x-lo[0]+(y-lo[1])*w+(z-lo[2])*w*h; this.at=at;
    const each=(o,f)=>{ const nx=o.x1-o.x0,ny=o.y1-o.y0,nz=o.z1-o.z0; for(let z=Math.max(o.z0,lo[2]);z<Math.min(o.z1,hi[2]);z++)for(let y=Math.max(o.y0,lo[1]);y<Math.min(o.y1,hi[1]);y++)for(let x=Math.max(o.x0,lo[0]);x<Math.min(o.x1,hi[0]);x++){ const p=((x-o.x0+.5)/nx)*2-1,q=((y-o.y0+.5)/ny)*2-1,r=((z-o.z0+.5)/nz)*2-1; if(o.shape(p,q,r))f(at(x,y,z),p,q,r); } };
    for(const o of list){ const g=gid(o.g); const put=(i,m)=>{ if(o.under&&G.mat[i])return; G.mat[i]=m; G.grp[i]=g; };
      if(o.k==='b')each(o,(i,p,q,r)=>{const m=typeof o.mat==='function'?o.mat(p,q,r):o.mat; if(m)put(i,m);});
      else for(const [x,y,z,n,t] of ropes.get(o)){ const m=typeof o.mat==='function'?o.mat(t):o.mat; for(let c=0;c<n;c++)for(let b=0;b<n;b++)for(let a=0;a<n;a++)if(y+b>=0)put(at(x+a,y+b,z+c),m); } }
    for(const o of this.paints){ const ids=o.only.g?o.only.g.map(gid):null,m0=o.only.m||[MAIN]; each(o,i=>{ if(m0.includes(G.mat[i])&&(!ids||ids.includes(G.grp[i])))G.mat[i]=o.mat; }); }
    return G; }
  rope(o){ const R=this.R,out=[]; let prev=null; const pts=o.pts; const L=[0]; for(let i=1;i<pts.length;i++)L.push(L[i-1]+Math.hypot(...pts[i].map((v,a)=>v-pts[i-1][a]))); const all=L[L.length-1]||1;
    for(let i=1;i<pts.length;i++){ const n=Math.max(1,Math.ceil((L[i]-L[i-1])*R*4)); for(let j=0;j<=n;j++){ const f=j/n,t=(L[i-1]+(L[i]-L[i-1])*f)/all,rad=o.r0+(o.r1-o.r0)*t; let s=clampN(Math.round(rad*2*R)); const c=pts[i].map((v,a)=>pts[i-1][a]+(v-pts[i-1][a])*f); const mid=pts.every(p=>Math.abs(p[0])<1e-6); if(mid&&(s-R)%2)s=rad*2*R>s||s===1?s+1:s-1;
        const q=[Math.round(c[0]*R+R/2-s/2),Math.round(c[1]*R-s/2),Math.round(c[2]*R-s/2)]; if(prev&&prev.slice(0,3).every((v,a)=>v===q[a])&&prev[3]===s)continue; if(prev){ const w=prev.slice(0,3); for(const a of [1,2,0])while(Math.abs(w[a]-q[a])>0){ w[a]+=Math.sign(q[a]-w[a]); if(w.some((v,b)=>v!==q[b]))out.push([...w,Math.min(s,prev[3]),t]); } }
        out.push([...q,s,t]); prev=[...q,s]; } }
    return o.flip?out.map(([x,y,z,n,t])=>[R-x-n,y,z,n,t]):out; }
}

// Every piece must hang together: a bit that touches nothing is joined with a short bridge, or dropped when it's a crumb.
export function stitch(G){ const {w,h,d,mat,grp}=G,N=mat.length; for(let round=0;round<40;round++){ const id=new Int32Array(N),sets=[null]; for(let i=0;i<N;i++){ if(!mat[i]||id[i])continue; const k=sets.length,st=[i],c=[]; id[i]=k; while(st.length){ const j=st.pop(); c.push(j); const x=j%w,y=Math.floor(j/w)%h,z=Math.floor(j/(w*h)); if(x>0)v(j-1);if(x<w-1)v(j+1);if(y>0)v(j-w);if(y<h-1)v(j+w);if(z>0)v(j-w*h);if(z<d-1)v(j+w*h); function v(n){if(mat[n]&&!id[n]){id[n]=k;st.push(n);}} } sets.push(c); }
    if(sets.length<=2)return round; const order=sets.slice(1).sort((a,b)=>b.length-a.length),big=order[0]; const P=i=>[i%w,Math.floor(i/w)%h,Math.floor(i/(w*h))];
    const bg=new Set(big),loose=order[1]; let best=null; const shell=big.filter(i=>!(bg.has(i-1)&&bg.has(i+1)&&bg.has(i-w)&&bg.has(i+w)&&bg.has(i-w*h)&&bg.has(i+w*h))).map(P); for(const i of loose){ const a=P(i); for(const b of shell){ const q=Math.abs(a[0]-b[0])+Math.abs(a[1]-b[1])+Math.abs(a[2]-b[2]); if(!best||q<best.q)best={q,a,b,i}; } }
    const {a,b,i}=best,p=[...a]; for(const k of [1,2,0])while(p[k]!==b[k]){ p[k]+=Math.sign(b[k]-p[k]); const j=p[0]+p[1]*w+p[2]*w*h; if(!mat[j]){mat[j]=mat[i];grp[j]=grp[i];} } }
  return 99; }

// Cells become as few boxes as possible. What can't be seen from outside may take any color, which saves many boxes.
export function boxes(G,fast){ const {w,h,d,mat}=G,N=mat.length,S=[1,w,w*h],D=[w,h,d]; const open=new Uint8Array(N); const surf=[];
  for(let i=0;i<N;i++){ if(!mat[i])continue; if(!(mat[i-1]&&mat[i+1]&&mat[i-S[1]]&&mat[i+S[1]]&&mat[i-S[2]]&&mat[i+S[2]])){open[i]=1;surf.push(i);}else open[i]=2; } // 1 = seen, 2 = inside
  const perms=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
  const grow=(i,o)=>{ const m=mat[i],b=[i%w,Math.floor(i/w)%h,Math.floor(i/S[2])],e=[...b]; const ok=(lo,hi)=>{for(let z=lo[2];z<=hi[2];z++)for(let y=lo[1];y<=hi[1];y++){let j=lo[0]+y*w+z*S[2];for(let x=lo[0];x<=hi[0];x++,j++){const s=open[j];if(!s||(s===1&&mat[j]!==m))return false;}}return true;};
    for(const a of o){ for(;;){ let did=false; if(e[a]+1<D[a]){const l=[...b],u=[...e];l[a]=u[a]=e[a]+1;if(ok(l,u)){e[a]++;did=true;}} if(b[a]>0){const l=[...b],u=[...e];l[a]=u[a]=b[a]-1;if(ok(l,u)){b[a]--;did=true;}} if(!did)break; } }
    // give back outer layers that hold nothing seen
    for(let a=0;a<3;a++)for(const side of [0,1])while(e[a]>b[a]){const l=[...b],u=[...e];if(side)l[a]=e[a];else u[a]=b[a];let n=0;scan:for(let z=l[2];z<=u[2];z++)for(let y=l[1];y<=u[1];y++)for(let x=l[0];x<=u[0];x++)if(open[x+y*w+z*S[2]]===1){n=1;break scan;}if(n)break;if(side)e[a]--;else b[a]++;}
    let n=0; for(let z=b[2];z<=e[2];z++)for(let y=b[1];y<=e[1];y++)for(let x=b[0];x<=e[0];x++)if(open[x+y*w+z*S[2]]===1)n++; return{i,o,b,e,n}; };
  const out=[],take=c=>{ for(let z=c.b[2];z<=c.e[2];z++)for(let y=c.b[1];y<=c.e[1];y++)for(let x=c.b[0];x<=c.e[0];x++)open[x+y*w+z*S[2]]=0; out.push([c.b[0],c.b[1],c.b[2],c.e[0]-c.b[0]+1,c.e[1]-c.b[1]+1,c.e[2]-c.b[2]+1,mat[c.i]]); };
  const top=i=>{let t=null;for(const o of perms){const c=grow(i,o);if(!t||c.n>t.n)t=c;}return t;};
  if(!fast){ // best first: an old score is never too low, so only the leader is measured again
    const B=[]; const push=c=>{(B[c.n]??=[]).push(c);}; const seen=new Set(); for(const i of surf){const c=top(i),k=c.b.join()+'/'+c.e.join()+mat[i]; if(seen.has(k))continue; seen.add(k); push(c);}
    let n=B.length-1; while(n>0){ const c=B[n]?.pop(); if(!c){n--;continue;} if(open[c.i]!==1)continue; const t=top(c.i); if(t.n>=n)take(t);else push(t); }
    for(const i of surf)if(open[i]===1)take(top(i)); }
  else { const order=surf; for(const i of order)if(open[i]===1)take(top(i)); }
  // Boxes must touch face to face. Where only corners met, fill in from inside.
  const link=()=>{ const own=new Int32Array(N).fill(-1); out.forEach((b,k)=>{for(let z=b[2];z<b[2]+b[5];z++)for(let y=b[1];y<b[1]+b[4];y++)for(let x=b[0];x<b[0]+b[3];x++)own[x+y*w+z*S[2]]=k;}); const p=out.map((_,i)=>i),f=i=>{while(p[i]!==i)i=p[i]=p[p[i]];return i;}; for(let i=0;i<N;i++)if(own[i]>=0)for(const s of S)if(own[i+s]>=0&&own[i+s]!==own[i])p[f(own[i])]=f(own[i+s]); return{own,f,n:new Set(out.map((_,i)=>f(i))).size}; };
  let L=link(); while(L.n>1){ let best=null; for(let i=0;i<N;i++)if(open[i]===2){ const near=new Set(); for(const s of S)for(const j of [i+s,i-s])if(L.own[j]>=0)near.add(L.f(L.own[j])); if(near.size>(best?.s||0))best={i,s:near.size}; }
    if(!best)break; const i=best.i,c={i,b:[i%w,Math.floor(i/w)%h,Math.floor(i/S[2])]}; c.e=[...c.b]; // a plain inside block, as large as fits
    for(const a of [0,1,2])for(const dir of [1,-1])for(;;){const l=[...c.b],u=[...c.e]; if(dir>0)l[a]=u[a]=c.e[a]+1;else l[a]=u[a]=c.b[a]-1; let fine=l[a]>=0&&l[a]<D[a]; for(let z=l[2];fine&&z<=u[2];z++)for(let y=l[1];fine&&y<=u[1];y++)for(let x=l[0];x<=u[0];x++)if(open[x+y*w+z*S[2]]!==2){fine=false;break;} if(!fine)break; if(dir>0)c.e[a]++;else c.b[a]--;} take(c); L=link(); }
  out.sort((a,b)=>b[3]*b[4]*b[5]-a[3]*a[4]*a[5]||a[0]-b[0]||a[1]-b[1]||a[2]-b[2]); return out; }

// Cut the empty margin off a finished grid.
export function tight(G){ const {w,h,d,mat,grp}=G; let a=[w,h,d],b=[0,0,0]; for(let i=0;i<mat.length;i++)if(mat[i]){const p=[i%w,Math.floor(i/w)%h,Math.floor(i/(w*h))];p.forEach((v,k)=>{a[k]=Math.min(a[k],v);b[k]=Math.max(b[k],v+1);});}
  const W=b[0]-a[0]+2,H=b[1]-a[1]+2,Z=b[2]-a[2]+2,m=new Uint8Array(W*H*Z),g=new Uint8Array(W*H*Z); for(let z=a[2];z<b[2];z++)for(let y=a[1];y<b[1];y++)for(let x=a[0];x<b[0];x++){const i=x+y*w+z*w*h,j=x-a[0]+1+(y-a[1]+1)*W+(z-a[2]+1)*W*H;m[j]=mat[i];g[j]=grp[i];} return{w:W,h:H,d:Z,mat:m,grp:g,names:G.names,size:[W-2,H-2,Z-2],cut:a}; } // one empty cell all around
