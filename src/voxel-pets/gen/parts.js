// The pieces a pet can wear: ears, noses, eyes, tails, wings, horns, hats, backs and necks.
// b is the block builder, a holds where the head, body and back are (in head widths), o the chosen options.
import {MAIN,LIGHT,DARK,ACCENT,GLOW,BLACK,SHINE,WHITE,ITEM,ITEM2,METAL,LID,IRIS,FOOT,EYE,MOUTH} from './core.js';

export const EARS={
  none(){},
  roundark(b,{h}){ b.M(DARK,.28*h.w,.54*h.w,h.y1-.08,h.y1+.18,h.zc-.05,h.zc+.1,'box'); },
  sidemouse(b,{h}){ b.M(MAIN,.47*h.w,.72*h.w,h.y0+.26*h.h,h.y0+.72*h.h,h.zc-.08,h.zc+.04,'soft'); b.M(LIGHT,.52*h.w,.66*h.w,h.y0+.36*h.h,h.y0+.62*h.h,h.zc+.02,h.zc+.07,'box'); },
  sidemini(b,{h}){ b.M(DARK,.47*h.w,.6*h.w,h.y0+.34*h.h,h.y0+.62*h.h,h.zc-.08,h.zc+.06,'box'); },
  sidepoint(b,{h}){ b.M(MAIN,.47*h.w,.64*h.w,h.y0+.36*h.h,h.y0+.66*h.h,h.zc-.08,h.zc+.04,'box'); b.M(MAIN,.6*h.w,.8*h.w,h.y0+.5*h.h,h.y0+.76*h.h,h.zc-.08,h.zc+.04,'box'); },
  cat(b,{h}){ b.M(MAIN,.2*h.w,.48*h.w,h.y1-.02,h.y1+.2,h.zc-.02,h.zc+.14,'tri'); b.M(ACCENT,.28*h.w,.41*h.w,h.y1,h.y1+.1,h.zc+.1,h.zc+.17,'box'); },
  point(b,{h}){ b.M(MAIN,.18*h.w,.48*h.w,h.y1-.02,h.y1+.3,h.zc-.03,h.zc+.12,'tri'); b.M(DARK,.28*h.w,.39*h.w,h.y1+.2,h.y1+.32,h.zc-.03,h.zc+.12,'box'); },
  fennec(b,{h}){ b.M(MAIN,.2*h.w,.62*h.w,h.y1-.05,h.y1+.44,h.zc-.03,h.zc+.1,'tri'); b.M(ACCENT,.3*h.w,.5*h.w,h.y1,h.y1+.26,h.zc+.06,h.zc+.15,'tri'); },
  round(b,{h}){ b.M(MAIN,.26*h.w,.54*h.w,h.y1-.1,h.y1+.16,h.zc-.05,h.zc+.1,'box'); b.M(ACCENT,.33*h.w,.47*h.w,h.y1-.02,h.y1+.09,h.zc+.06,h.zc+.13,'box'); },
  mouse(b,{h}){ b.M(MAIN,.24*h.w,.66*h.w,h.y1-.12,h.y1+.3,h.zc-.04,h.zc+.08,'disc'); b.M(ACCENT,.34*h.w,.56*h.w,h.y1-.02,h.y1+.2,h.zc+.06,h.zc+.12,'box'); },
  bunny(b,{h}){ b.M(MAIN,.12*h.w,.34*h.w,h.y1-.04,h.y1+.56,h.zc-.05,h.zc+.1,'soft'); b.M(ACCENT,.18*h.w,.28*h.w,h.y1+.05,h.y1+.44,h.zc+.06,h.zc+.13,'box'); },
  lop(b,{h}){ b.M(MAIN,.48*h.w,.64*h.w,h.y0+.16,h.y1+.02,h.zc-.12,h.zc+.14,'soft'); },
  flop(b,{h}){ b.M(DARK,.47*h.w,.6*h.w,h.y1-.42,h.y1-.02,h.zc-.1,h.zc+.16,'soft'); },
  side(b,{h}){ b.M(MAIN,.47*h.w,.72*h.w,h.y1-.26,h.y1-.08,h.zc-.05,h.zc+.1,'box'); b.M(ACCENT,.52*h.w,.66*h.w,h.y1-.22,h.y1-.14,h.zc+.06,h.zc+.13,'box'); },
  long(b,{h}){ b.M(MAIN,.24*h.w,.42*h.w,h.y1-.03,h.y1+.34,h.zc-.04,h.zc+.1,'soft'); b.M(ACCENT,.29*h.w,.38*h.w,h.y1+.04,h.y1+.26,h.zc+.06,h.zc+.13,'box'); },
  elephant(b,{h}){ b.M(MAIN,.46*h.w,.86*h.w,h.y0+.16,h.y1-.02,h.zc-.1,h.zc+.02,'soft'); b.M(ACCENT,.54*h.w,.78*h.w,h.y0+.26,h.y1-.14,h.zc-.03,h.zc+.05,'box'); },
  tuft(b,{h}){ b.M(DARK,.28*h.w,.48*h.w,h.y1-.04,h.y1+.18,h.zc-.02,h.zc+.16,'tri'); },
  frill(b,{h}){ b.M(ACCENT,.48*h.w,.78*h.w,h.y0+.2,h.y1-.02,h.zc-.08,h.zc+.02,(p,q)=>Math.abs(((q+1)*1.5)%1-.5)<.34||p<-.2); },
  leaf(b,{h}){ b.M(ITEM,.1*h.w,.42*h.w,h.y1-.02,h.y1+.2,h.zc-.06,h.zc+.1,'disc'); },
  feeler(b,{h}){ b.path(DARK,[[.2*h.w,h.y1-.03,h.zc+.1],[.28*h.w,h.y1+.22,h.zc+.16]],.045,.045,{mirror:1}); b.M(ACCENT,.2*h.w,.36*h.w,h.y1+.2,h.y1+.36,h.zc+.08,h.zc+.24,'box'); },
  moth(b,{h}){ b.M(ACCENT,.16*h.w,.52*h.w,h.y1-.02,h.y1+.34,h.zc+.04,h.zc+.12,(p,q)=>Math.abs(p-q*.8)<.42); },
};

// Noses leave the eyes free: nothing here is wider than the gap between them.
export const NOSES={
  none(){},
  koala(b,{h}){ b.C(BLACK,.24*h.w,h.y0+.18*h.h,h.y0+.52*h.h,h.z1-.03,h.z1+.12,'box'); },
  tongue(b,{h}){ b.C(MAIN,.5*h.w,h.y0+.04*h.h,h.y0+.34*h.h,h.z1-.03,h.z1+.12,'box'); b.C(ACCENT,.12*h.w,h.y0+.1*h.h,h.y0+.2*h.h,h.z1+.08,h.z1+.3,'box'); },
  hippo(b,{h}){ b.C(MAIN,1.0*h.w,h.y0-.02,h.y0+.42*h.h,h.z1-.03,h.z1+.26,'soft'); b.M(DARK,.14*h.w,.25*h.w,h.y0+.4*h.h,h.y0+.52*h.h,h.z1+.12,h.z1+.22,'box'); b.M(WHITE,.2*h.w,.32*h.w,h.y0-.02,h.y0+.1*h.h,h.z1+.2,h.z1+.3,'box'); },
  rednose(b,{h}){ b.C(LIGHT,.44*h.w,h.y0+.0,h.y0+.36*h.h,h.z1-.03,h.z1+.14,'box'); b.C(ACCENT,.24*h.w,h.y0+.24*h.h,h.y0+.48*h.h,h.z1+.08,h.z1+.24,'box'); },
  carrot(b,{h}){ b.C(FOOT,.15,h.y0+.3*h.h,h.y0+.48*h.h,h.z1-.06,h.z1+.28,'box'); },
  mole(b,{h}){ b.C(MAIN,.42*h.w,h.y0+.14*h.h,h.y0+.44*h.h,h.z1-.03,h.z1+.16,'box'); b.C(ACCENT,.26*h.w,h.y0+.2*h.h,h.y0+.4*h.h,h.z1+.13,h.z1+.26,'box'); },
  ooh(b,{h}){ b.C(MOUTH,.18*h.w,h.y0+.12*h.h,h.y0+.3*h.h,h.z1-.1,h.z1+.001,'box'); },
  angler(b,{h}){ b.C((p,q)=>Math.abs(q)>.45&&Math.floor((p+1)*3.5)%2===0?WHITE:BLACK,.8*h.w,h.y0+.08*h.h,h.y0+.36*h.h,h.z1-.1,h.z1+.06,'box'); },
  drake(b,{h}){ b.C(MAIN,.54*h.w,h.y0+.04*h.h,h.y0+.38*h.h,h.z1-.03,h.z1+.2,'box'); b.M(DARK,.1*h.w,.2*h.w,h.y0+.28*h.h,h.y0+.381*h.h,h.z1+.08,h.z1+.201,'box'); },
  drake2(b,{h}){ b.C(MAIN,.6*h.w,h.y0+.04*h.h,h.y0+.4*h.h,h.z1-.03,h.z1+.18,'box'); b.M(WHITE,.16*h.w,.3*h.w,h.y0-.06,h.y0+.08,h.z1+.06,h.z1+.17,'box'); },
  longbeak(b,{h}){ b.C(FOOT,.3*h.w,h.y0+.14*h.h,h.y0+.42*h.h,h.z1-.03,h.z1+.24,'box'); b.C(FOOT,.16*h.w,h.y0+.18*h.h,h.y0+.34*h.h,h.z1+.2,h.z1+.5,'box'); },
  maw(b,{h}){ b.C((p,q)=>{const e=Math.max(Math.abs(p),Math.abs(q));return e>.66&&(Math.floor((p+1)*2.5)+Math.floor((q+1)*2.5))%2===0?WHITE:BLACK;},.7*h.w,h.y0+.08*h.h,h.y0+.68*h.h,h.z1-.1,h.z1+.05,'box'); },
  dot(b,{h}){ b.C(ACCENT,.12,h.y0+.3*h.h,h.y0+.42*h.h,h.z1-.02,h.z1+.05,'box'); },
  cat(b,{h}){ b.C(LIGHT,.42*h.w,h.y0+.08*h.h,h.y0+.34*h.h,h.z1-.05,h.z1+.09,'box'); b.C(ACCENT,.14*h.w,h.y0+.26*h.h,h.y0+.4*h.h,h.z1,h.z1+.1,'box'); },
  dog(b,{h}){ b.C(LIGHT,.44*h.w,h.y0+.08*h.h,h.y0+.38*h.h,h.z1-.05,h.z1+.2,'box'); b.C(BLACK,.22*h.w,h.y0+.27*h.h,h.y0+.4*h.h,h.z1+.1,h.z1+.24,'box'); },
  bear(b,{h}){ b.C(LIGHT,.5*h.w,h.y0+.06*h.h,h.y0+.38*h.h,h.z1-.05,h.z1+.12,'soft'); b.C(BLACK,.2*h.w,h.y0+.26*h.h,h.y0+.4*h.h,h.z1+.05,h.z1+.16,'box'); },
  fox(b,{h}){ b.C(LIGHT,.36*h.w,h.y0+.08*h.h,h.y0+.32*h.h,h.z1-.05,h.z1+.24,'box'); b.C(BLACK,.14*h.w,h.y0+.24*h.h,h.y0+.36*h.h,h.z1+.15,h.z1+.28,'box'); },
  pig(b,{h}){ b.C(ACCENT,.42*h.w,h.y0+.12*h.h,h.y0+.42*h.h,h.z1-.03,h.z1+.13,'box'); b.M(DARK,.06*h.w,.16*h.w,h.y0+.2*h.h,h.y0+.34*h.h,h.z1+.03,h.z1+.131,'box'); },
  cow(b,{h}){ b.C(ACCENT,.62*h.w,h.y0+.02*h.h,h.y0+.34*h.h,h.z1-.03,h.z1+.13,'box'); b.M(DARK,.12*h.w,.22*h.w,h.y0+.16*h.h,h.y0+.26*h.h,h.z1+.03,h.z1+.131,'box'); },
  horse(b,{h}){ b.C(LIGHT,.5*h.w,h.y0-.04*h.h,h.y0+.4*h.h,h.z1-.03,h.z1+.2,'box'); b.M(DARK,.08*h.w,.18*h.w,h.y0+.18*h.h,h.y0+.28*h.h,h.z1+.1,h.z1+.201,'box'); },
  buck(b,{h}){ b.C(LIGHT,.44*h.w,h.y0+.16*h.h,h.y0+.38*h.h,h.z1-.03,h.z1+.1,'box'); b.C(BLACK,.18*h.w,h.y0+.28*h.h,h.y0+.42*h.h,h.z1,h.z1+.12,'box'); b.C(WHITE,.2*h.w,h.y0+.01*h.h,h.y0+.18*h.h,h.z1-.03,h.z1+.07,'box'); },
  beak(b,{h}){ b.C(FOOT,.26*h.w,h.y0+.2*h.h,h.y0+.42*h.h,h.z1-.03,h.z1+.17,'box'); },
  duck(b,{h}){ b.C(FOOT,.46*h.w,h.y0+.16*h.h,h.y0+.34*h.h,h.z1-.03,h.z1+.26,'box'); },
  hook(b,{h}){ b.C(FOOT,.24*h.w,h.y0+.24*h.h,h.y0+.46*h.h,h.z1-.03,h.z1+.2,'box'); b.C(FOOT,.14*h.w,h.y0+.1*h.h,h.y0+.28*h.h,h.z1+.1,h.z1+.2,'box'); },
  toucan(b,{h}){ b.C(FOOT,.3*h.w,h.y0+.16*h.h,h.y0+.46*h.h,h.z1-.03,h.z1+.42,'box'); b.C(ACCENT,.3*h.w,h.y0+.16*h.h,h.y0+.46*h.h,h.z1+.3,h.z1+.42,'box'); },
  croc(b,{h}){ b.C(MAIN,.56*h.w,h.y0+.04*h.h,h.y0+.34*h.h,h.z1-.03,h.z1+.42,'box'); b.M(BLACK,.08*h.w,.18*h.w,h.y0+.3*h.h,h.y0+.42*h.h,h.z1+.28,h.z1+.38,'box'); b.M(WHITE,.16*h.w,.26*h.w,h.y0+.0*h.h,h.y0+.1*h.h,h.z1+.24,h.z1+.36,'box'); },
  rex(b,{h}){ b.C(MAIN,.6*h.w,h.y0+.06*h.h,h.y0+.36*h.h,h.z1-.03,h.z1+.22,'box'); b.M(BLACK,.08*h.w,.18*h.w,h.y0+.28*h.h,h.y0+.38*h.h,h.z1+.1,h.z1+.221,'box'); b.M(WHITE,.16*h.w,.27*h.w,h.y0-.02,h.y0+.1*h.h,h.z1+.08,h.z1+.2,'box'); },
  trunk(b,{h}){ b.path(MAIN,[[0,h.y0+.36*h.h,h.z1],[0,h.y0+.3*h.h,h.z1+.2],[0,h.y0-.1*h.h,h.z1+.27],[0,Math.max(.07,h.y0-.2*h.h),h.z1+.36]],.12,.09); },
  tusk(b,{h}){ b.C(LIGHT,.5*h.w,h.y0+.14*h.h,h.y0+.42*h.h,h.z1-.03,h.z1+.13,'box'); b.C(BLACK,.2*h.w,h.y0+.32*h.h,h.y0+.45*h.h,h.z1+.03,h.z1+.16,'box'); b.M(WHITE,.1*h.w,.21*h.w,h.y0-.16*h.h,h.y0+.16*h.h,h.z1+.02,h.z1+.12,'box'); },
  boar(b,{h}){ b.C(ACCENT,.4*h.w,h.y0+.08*h.h,h.y0+.38*h.h,h.z1-.03,h.z1+.2,'box'); b.M(DARK,.06*h.w,.15*h.w,h.y0+.18*h.h,h.y0+.3*h.h,h.z1+.1,h.z1+.201,'box'); b.M(WHITE,.2*h.w,.31*h.w,h.y0+.08*h.h,h.y0+.36*h.h,h.z1,h.z1+.12,'box'); },
  smile(b,{h}){ b.C(MOUTH,.26*h.w,h.y0+.2*h.h,h.y0+.29*h.h,h.z1-.08,h.z1+.001,'box'); },
  fangs(b,{h}){ b.C(MOUTH,.38*h.w,h.y0+.2*h.h,h.y0+.3*h.h,h.z1-.08,h.z1+.001,'box'); b.M(WHITE,.1*h.w,.2*h.w,h.y0+.1*h.h,h.y0+.24*h.h,h.z1-.08,h.z1+.05,'box'); },
  roar(b,{h}){ b.C(GLOW,.5*h.w,h.y0+.1*h.h,h.y0+.28*h.h,h.z1-.08,h.z1+.001,(p,q)=>Math.floor((p+1)*2.49)%2===0||q<0); },
  lips(b,{h}){ b.C(ACCENT,.34*h.w,h.y0+.14*h.h,h.y0+.34*h.h,h.z1-.04,h.z1+.1,'box'); },
};

// Eyes are set cell by cell, so they're whole at every density. Rule of the house: the shine is at the top right on both eyes.
export const EYES={
  round:{w:.2,h:.24}, tall:{w:.18,h:.34}, big:{w:.27,h:.34}, tiny:{w:.11,h:.13}, happy:{w:.27,h:.2}, sleepy:{w:.24,h:.24}, wink:{w:.22,h:.24},
  angry:{w:.24,h:.26}, gem:{w:.22,h:.3}, side:{w:.27,h:.26}, glow:{w:.22,h:.22}, cross:{w:.27,h:.27}, cyclops:{w:.42,h:.4}, three:{w:.19,h:.22}, visor:{w:.84,h:.24},
};
export function drawEyes(b,G,a,o){ if(o.eyes==='none')return; const h=a.h,R=b.R,kind=EYES[o.eyes]?o.eyes:'round',E=EYES[kind],{w,d,mat,lo}=G,H=G.h; const y=a.eyeY??.56;
  let ew=Math.max(1,Math.round(E.w*h.w*R+.12)),eh=Math.max(1,Math.round(E.h*Math.min(h.h,.95)*R+.1)); const headG=['head','snout','body'].map(n=>G.names.indexOf(n)).filter(i=>i>0);
  if(kind==='happy'){ ew=Math.max(h.w*R>=8.6?3:2,ew);eh=Math.max(2,eh); } if(kind==='cross'){ew=eh=Math.max(3,ew|1);} if((kind==='side'||kind==='sleepy')&&ew<2&&R>5)ew=2; if(kind!=='tiny'){ const hc=Math.round(h.w*R); if(hc>=7)ew=Math.max(2,ew); if(ew>1&&h.h*R>4.2)eh=Math.max(2,eh); } else ew=eh=Math.max(1,ew); if(kind==='angry'||kind==='sleepy')eh=Math.max(2,eh); if(kind==='gem')eh=Math.max(h.h*R>=5?3:2,eh);
  const hw=b.odd(h.w),L=(R-hw)/2; const cy=b.s(h.y0+y*h.h),y0=cy-Math.floor(eh/2);
  const spots=[]; if(kind==='cyclops'||kind==='visor'){ const n=b.odd(E.w*h.w); spots.push([(R-n)/2,n,0]); } else { const mid=R/2; let x=Math.floor(mid+((a.eyeX??.3)-E.w/2)*h.w*R+.4); const edge=L+hw-(hw>=8?1:0); if(x+ew>edge)x=edge-ew; if(x<=mid)x=Math.ceil(mid+.5); ew=Math.min(ew,L+hw-x); spots.push([x,ew,1],[R-x-ew,ew,-1]); }
  const col=(x,y)=>{for(let z=d-1;z>=0;z--){const i=x-lo[0]+(y-lo[1])*w+z*w*H;if(mat[i]&&headG.includes(G.grp[i]))return z;}return -1;};
  let ink=BLACK; const put=(x,y,m,z)=>{ if(m===BLACK)m=ink; const i=x-lo[0]+(y-lo[1])*w+z*w*H; if(!mat[i])G.grp[i]=headG[0]; mat[i]=m; for(let k=z+1;k<d;k++)mat[x-lo[0]+(y-lo[1])*w+k*w*H]=0; for(let k=z-1,n=0;k>=0&&n<2;k--,n++){const j=x-lo[0]+(y-lo[1])*w+k*w*H;if(!mat[j]){mat[j]=MAIN;G.grp[j]=headG[0];}} };
  let plane=null; for(const [X,n,side] of spots){ const zs=[]; for(let j=0;j<eh;j++)for(let i=0;i<n;i++){const z=col(X+i,y0+j);if(z>=0)zs.push(z);} zs.sort((p,q)=>p-q); const z=zs.length?zs[Math.floor(zs.length*.6)]:null; if(z===null)continue; plane??=z; if(kind!=='visor')(b.eyes??=[]).push([X-lo[0],y0-lo[1],z,n,eh]); if(o.dark){ const q=[];for(const [i,j] of [[-1,0],[n,0],[0,-1],[0,eh]]){const t=mat[X+i-lo[0]+(y0+j-lo[1])*w+z*w*H];if(t)q.push(o.dark(t));} ink=q.filter(Boolean).length*2>q.length?EYE:BLACK; }
    const shine=Math.max(1,Math.round(n*.34)); for(let j=0;j<eh;j++)for(let i=0;i<n;i++){ const out=side>=0?i:n-1-i, up=eh-1-j; /* out: cells from the nose, up: cells from the top */ const p=(i+.5)/n*2-1,q=(j+.5)/eh*2-1; let m=BLACK; const oval=n<4||Math.abs(p)**3+Math.abs(q)**3<=1.12;
      const hi=n>1&&eh>1&&i>=n-shine-(n>5?1:0)&&i<n-(n>5?1:0)&&up<shine+(n>5?1:0)&&up>=(n>5?1:0);
      if(kind==='happy'){ const t=Math.max(1,Math.round(eh*.42)),arch=Math.round((1-(p*p))*(eh-t)); m=j>=arch&&j<arch+t?BLACK:0; }
      else if(kind==='sleepy'){ m=up<Math.ceil(eh/2)?LID:BLACK; if(m===BLACK&&eh>3&&hi)m=SHINE; }
      else if(kind==='wink'&&side<0){ m=j===Math.floor(eh/2-.5)||(eh>4&&j===Math.floor(eh/2))?BLACK:0; }
      else if(kind==='angry'){ m=up<Math.round((1-(out+.5)/n)*eh*.6)?LID:hi&&eh>2?SHINE:n>3&&j>0&&j<Math.ceil(eh*.4)&&Math.abs(p)<.68?IRIS:BLACK; }
      else if(kind==='gem'){ m=hi?SHINE:n<4?((i===0||n===3&&i===1)&&j===(eh>2?1:0)?IRIS:BLACK):j>0&&j<Math.ceil(eh*.55)&&Math.abs(p)<.72?IRIS:BLACK; }
      else if(kind==='side'){ m=out<Math.ceil(n*.5)?BLACK:WHITE; if(n>3&&m===BLACK&&up===0)m=WHITE; }
      else if(kind==='glow')m=GLOW;
      else if(kind==='cross'){ const t=Math.max(1,n*.18); m=Math.abs(i-j)<t||Math.abs(n-1-i-j)<t?BLACK:0; }
      else if(kind==='cyclops'){ const r=Math.max(Math.abs(p),Math.abs(q)); m=n<4?BLACK:r<.5?BLACK:r<.72&&n>6?IRIS:WHITE; const c=Math.floor(n/2); if(n>=3&&i===c+(n>5?1:0)&&j===Math.floor(eh/2)+(eh>5?1:0))m=SHINE; }
      else if(kind==='visor'){ m=BLACK; const lit=Math.max(1,Math.round(n*.14)),c=Math.abs(i+.5-n/2); if(eh>1?(j>=Math.floor(eh/3)&&j<Math.max(Math.floor(eh/3)+1,Math.ceil(eh*.7))):true)if(c>=n*.2&&c<n*.2+lit+.5)m=GLOW; }
      else if(hi)m=SHINE;
      if(m===BLACK&&kind==='round'&&n>=5&&eh>=6&&i===1&&j===1)m=SHINE;
      if(!oval&&kind!=='happy'&&kind!=='cross'&&kind!=='visor')m=0; if(m)put(X+i,y0+j,m,z); } }
  if(kind==='three'&&plane!==null){ const n=b.odd(.14*h.w),X=(R-n)/2,Y=y0+eh+Math.max(1,Math.round(.06*R)); for(let j=0;j<Math.max(1,Math.round(.12*R));j++)for(let i=0;i<n;i++){const z=col(X+i,Y+j);if(z>=0)put(X+i,Y+j,GLOW,z);} }
}

export const TAILS={
  none(){},
  foxup(b,{t}){ b.C(MAIN,.3,t.y-.06,t.y+.18,t.z-.24,t.z+.03,'box'); b.C(MAIN,.3,t.y+.02,t.y+.5,t.z-.36,t.z-.1,'soft'); b.C(LIGHT,.24,t.y+.42,t.y+.58,t.z-.24,t.z+.04,'box'); },
  spiral(b,{t}){ b.path(MAIN,[[0,t.y-.04,t.z+.03],[0,t.y-.02,t.z-.3],[0,t.y+.18,t.z-.46],[0,t.y+.4,t.z-.34],[0,t.y+.36,t.z-.14],[0,t.y+.2,t.z-.2]],.07,.06); },
  plumeself(b,{t}){ b.C(LIGHT,.5,t.y-.06,t.y+.24,t.z-.24,t.z+.05,'round'); },
  nub(b,{t}){ b.C(MAIN,.24,t.y-.04,t.y+.18,t.z-.14,t.z+.03,'box'); },
  puff(b,{t}){ b.C(LIGHT,.32,t.y-.08,t.y+.22,t.z-.26,t.z+.03,'round'); },
  curl(b,{t}){ b.path(MAIN,[[0,t.y,t.z+.02],[0,t.y+.02,t.z-.16],[0,t.y+.26,t.z-.18],[0,t.y+.3,t.z-.04]],.07,.07); },
  cat(b,{t}){ b.path(f=>f>.78?DARK:MAIN,[[0,t.y-.04,t.z+.03],[0,t.y-.04,t.z-.2],[0,t.y+.14,t.z-.32],[0,t.y+.52,t.z-.34]],.07,.07); },
  ring(b,{t}){ b.path(f=>Math.floor(f*6)%2?DARK:MAIN,[[0,t.y-.02,t.z+.03],[0,t.y,t.z-.22],[0,t.y+.2,t.z-.36],[0,t.y+.5,t.z-.36]],.12,.12); },
  fox(b,{t}){ b.C(MAIN,.34,t.y-.1,t.y+.24,t.z-.42,t.z+.03,'soft'); b.C(LIGHT,.26,t.y-.04,t.y+.18,t.z-.58,t.z-.4,'box'); },
  squirrel(b,{t}){ b.C(MAIN,.34,t.y-.1,t.y+.12,t.z-.26,t.z+.03,'box'); b.C(MAIN,.42,t.y,t.y+.68,t.z-.44,t.z-.16,'soft'); b.C(LIGHT,.3,t.y+.58,t.y+.78,t.z-.36,t.z-.08,'box'); },
  paddle(b,{t}){ b.C(DARK,.46,Math.max(0,t.y-.18),t.y-.04,t.z-.46,t.z+.03,'box'); },
  horse(b,{t}){ b.C(DARK,.22,t.y+.0,t.y+.18,t.z-.18,t.z+.03,'box'); b.C(DARK,.22,Math.max(.06,t.y-.38),t.y+.1,t.z-.28,t.z-.12,'box'); },
  lion(b,{t}){ b.path(MAIN,[[0,t.y,t.z+.03],[0,t.y-.04,t.z-.22],[0,t.y+.22,t.z-.34]],.05,.05); b.C(DARK,.22,t.y+.18,t.y+.42,t.z-.44,t.z-.24,'box'); },
  cow(b,{t}){ b.path(MAIN,[[0,t.y+.1,t.z+.03],[0,t.y+.08,t.z-.1],[0,t.y-.16,t.z-.14]],.045,.045); b.C(DARK,.16,t.y-.34,t.y-.14,t.z-.22,t.z-.06,'box'); },
  thick(b,{t}){ b.C(MAIN,.5,Math.max(0,t.y-.18),t.y+.16,t.z-.22,t.z+.05,'box'); b.C(MAIN,.34,Math.max(0,t.y-.18),t.y+.02,t.z-.44,t.z-.2,'box'); b.C(MAIN,.18,Math.max(0,t.y-.18),t.y-.08,t.z-.62,t.z-.42,'box'); },
  spiked(b,{t}){ TAILS.thick(b,{t}); b.C(ACCENT,.14,t.y+.14,t.y+.28,t.z-.16,t.z-.02,'box'); b.C(ACCENT,.14,t.y,t.y+.14,t.z-.38,t.z-.26,'box'); },
  club(b,{t}){ b.C(MAIN,.24,Math.max(.04,t.y-.1),t.y+.08,t.z-.36,t.z+.05,'box'); b.C(ACCENT,.5,Math.max(0,t.y-.2),t.y+.2,t.z-.64,t.z-.34,'box'); },
  arrow(b,{t}){ b.path(MAIN,[[0,t.y-.06,t.z+.03],[0,t.y-.06,t.z-.22],[0,t.y+.2,t.z-.36],[0,t.y+.4,t.z-.36]],.055,.055); b.C(ACCENT,.34,t.y+.38,t.y+.64,t.z-.42,t.z-.3,'tri'); },
  flame(b,{t}){ b.path(MAIN,[[0,t.y-.04,t.z+.03],[0,t.y-.04,t.z-.2],[0,t.y+.1,t.z-.28]],.1,.1); b.C(ACCENT,.36,t.y+.06,t.y+.46,t.z-.46,t.z-.14,'steep'); b.C(GLOW,.2,t.y+.06,t.y+.3,t.z-.38,t.z-.1,'steep'); b.C(ACCENT,.12,t.y+.44,t.y+.6,t.z-.36,t.z-.24,'box'); },
  fan(b,{t}){ b.C((p,q)=>Math.hypot(p,q*1.0+.15)>.78?GLOW:Math.abs((Math.atan2(q+1,p)*5/Math.PI)%1-.5)<.25?ACCENT:MAIN,1.3,t.y-.1,t.y+.86,t.z-.12,t.z+.01,(p,q)=>p*p+((q+1)/2)**2*1<=1.05); },
  feather(b,{t}){ b.C(DARK,.42,t.y-.02,t.y+.12,t.z-.3,t.z+.05,'box'); },
  plume(b,{t}){ b.path(f=>f>.7?GLOW:ACCENT,[[0,t.y,t.z+.03],[0,t.y+.1,t.z-.2],[0,t.y+.44,t.z-.34],[0,t.y+.66,t.z-.5]],.08,.1); b.path(f=>f>.7?GLOW:ACCENT,[[.14,t.y,t.z+.03],[.22,t.y+.06,t.z-.24],[.34,t.y+.3,t.z-.42]],.07,.08,{mirror:1}); },
  fish(b,{t}){ b.C(MAIN,.16,t.y-.06,t.y+.16,t.z-.16,t.z+.06,'box'); b.C(ACCENT,.14,t.y-.3,t.y+.42,t.z-.44,t.z-.14,(p,q,r)=>Math.abs(q)<=1.05&&Math.abs(q)>=(r+.2)*.0&&(Math.abs(q)>.25||r>-.3)&&Math.abs(q)<=1.1-(r+1)*.36); },
  fluke(b,{t}){ b.C(MAIN,.3,t.y-.1,t.y+.14,t.z-.3,t.z+.06,'box'); b.M(MAIN,0,.42,t.y-.02,t.y+.1,t.z-.52,t.z-.26,(p,q,r)=>r>-.9+Math.max(0,-p)*.9); b.C(MAIN,.3,t.y-.02,t.y+.1,t.z-.44,t.z-.2,'box'); },
  sting(b,{t}){ b.path(MAIN,[[0,t.y,t.z+.05],[0,t.y+.16,t.z-.26],[0,t.y+.56,t.z-.3],[0,t.y+.8,t.z-.06]],.1,.09); b.C(ACCENT,.2,t.y+.72,t.y+.96,t.z-.02,t.z+.18,'box'); b.C(GLOW,.1,t.y+.62,t.y+.74,t.z+.08,t.z+.18,'box'); },
  crystal(b,{t}){ b.path(MAIN,[[0,t.y-.04,t.z+.03],[0,t.y-.02,t.z-.24]],.09,.08); b.C(GLOW,.3,t.y-.1,t.y+.36,t.z-.5,t.z-.22,'steep'); },
  leaf(b,{t}){ b.path(DARK,[[0,t.y-.02,t.z+.03],[0,t.y+.1,t.z-.2]],.05,.05); b.C(ITEM,.34,t.y+.06,t.y+.44,t.z-.3,t.z-.18,'disc'); },
  twin(b,{t}){ for(const s of [1])b.path(f=>f>.72?LIGHT:MAIN,[[.08,t.y-.02,t.z+.03],[.24,t.y,t.z-.26],[.36,t.y+.34,t.z-.38]],.1,.11,{mirror:1}); },
  nine(b,{t}){ for(const [x,u] of [[.5,.2],[.3,.52],[0,.66]])b.path(f=>f>.72?GLOW:MAIN,[[x*.2,t.y,t.z+.03],[x*.7,t.y+u*.35,t.z-.26],[x*1.1,t.y+u,t.z-.36]],.07,.09,x?{mirror:1}:{}); },
};

// Wings stand out to both sides behind the body. w holds where they join.
const wing=(b,w,mat,len,y0,y1,f,o={})=>b.M(mat,w.x-.06,w.x+len,w.y+y0,w.y+y1,w.z-.06,w.z+.05,f,o);
export const WINGS={
  none(){},
  small(b,{w}){ wing(b,w,ITEM,.26,-.02,.3,(p,q)=>q>p*.9-.5&&q<1-(p+1)*.1); },
  feather(b,{w}){ wing(b,w,(p,q)=>q<-.15-.2*p?ITEM2:ITEM,.46,-.16,.5,(p,q)=>q<=.25+p*.8&&q>=-1+(p+1)*.55+((Math.floor((p+1)*2.5)%2)?.12:0)||p<-.5&&q<.6&&q>-.9); },
  angel(b,{w}){ wing(b,w,(p,q)=>q<-.05+.3*p?ITEM2:ITEM,.56,-.22,.74,(p,q)=>q<=.45+p*.6&&q>=-1+(p+1)*.62||p<-.55&&q<.4&&q>-.8); },
  bat(b,{w}){ wing(b,w,(p,q)=>q>.28+(.5-Math.abs(p))*.6||p<-.72?ITEM:ITEM2,.52,-.18,.5,(p,q)=>{const top=.95-Math.abs(p-.1)*.6,low=-.95+Math.abs(((p+1)*1.5)%1-.5)*1.1+(p+1)*.25;return q<=top&&q>=low;}); },
  dragon(b,{w}){ wing(b,w,(p,q)=>q>.42-Math.abs(p-.3)*.5||p<-.75?ITEM:ITEM2,.62,-.16,.8,(p,q)=>{const top=.6+p*.45,low=-.9+Math.abs(((p+1)*1.5)%1-.5)*1.1+(p+1)*.34;return q<=top&&q>=low;}); },
  bug(b,{w}){ b.M(ITEM,.06,.44,w.y+.2,w.y+.62,w.z-.02,w.z+.08,'disc'); b.M(ITEM2,.16,.5,w.y+.04,w.y+.3,w.z-.1,w.z-.01,'disc'); },
  butterfly(b,{w}){ wing(b,w,(p,q)=>Math.hypot(p-.1,q-.1)<.5?ITEM2:ITEM,.5,.12,.74,(p,q)=>Math.abs(p)**3+Math.abs(q)**3<=1||p<-.2&&q<0); wing(b,w,(p,q)=>Math.hypot(p,q)<.45?ACCENT:ITEM,.36,-.22,.14,'disc'); },
  crystal(b,{w}){ for(const [dx,dy,l] of [[.5,.52,.1],[.56,.18,.1],[.4,-.12,.08]])b.path(f=>f>.5?GLOW:ITEM,[[w.x-.04,w.y+.1,w.z],[w.x+dx,w.y+.1+dy,w.z]],l,.05,{mirror:1}); },
  flame(b,{w}){ wing(b,w,(p,q)=>q<.1-p*.6?GLOW:ACCENT,.56,-.16,.74,(p,q)=>q<=.55+p*.5-((Math.floor((p+1)*2.5)%2)?.35:0)&&q>=-1+(p+1)*.6); },
  leaf(b,{w}){ wing(b,w,(p,q)=>Math.abs(q-p*.3)<.16?ITEM2:ITEM,.48,-.04,.44,(p,q)=>Math.abs(q-p*.3)<=1-Math.abs(p)**2*.7); },
  fin(b,{w}){ wing(b,w,ACCENT,.3,-.18,.14,(p,q)=>q<=.9-(p+1)*.2&&q>=-.9+(p+1)*.5); },
};

export const HORNS={
  none(){},
  branches(b,{h}){ b.path(MAIN,[[.36*h.w,h.y1-.03,h.zc],[.46*h.w,h.y1+.22,h.zc],[.66*h.w,h.y1+.3,h.zc]],.055,.055,{mirror:1}); b.M(ITEM,.56*h.w,.8*h.w,h.y1+.24,h.y1+.42,h.zc-.08,h.zc+.1,'box'); },
  nubs(b,{h}){ b.M(ACCENT,.14*h.w,.28*h.w,h.y1-.03,h.y1+.16,h.zf-.2,h.zf-.06,'box'); },
  bull(b,{h}){ b.M(f=>f>.35?METAL:WHITE,.36*h.w,.74*h.w,h.y1-.06,h.y1+.08,h.zc-.04,h.zc+.1,'box'); b.M(METAL,.6*h.w,.74*h.w,h.y1+.04,h.y1+.24,h.zc-.04,h.zc+.1,'box'); },
  cow(b,{h}){ b.M(WHITE,.26*h.w,.42*h.w,h.y1-.03,h.y1+.2,h.zc-.02,h.zc+.12,'box'); },
  goat(b,{h}){ b.path(DARK,[[.2*h.w,h.y1-.03,h.zc+.06],[.24*h.w,h.y1+.24,h.zc],[.28*h.w,h.y1+.32,h.zc-.2]],.07,.05,{mirror:1}); },
  ram(b,{h}){ b.M(METAL,.46*h.w,.66*h.w,h.y1-.44,h.y1+.04,h.zc-.22,h.zc+.22,(p,q,r)=>{const a=Math.hypot(q,r);return a<1.08&&(a>.45||q*r<0);}); },
  devil(b,{h}){ b.M(ACCENT,.2*h.w,.36*h.w,h.y1-.03,h.y1+.14,h.zf-.24,h.zf-.1,'box'); b.M(ACCENT,.3*h.w,.42*h.w,h.y1+.1,h.y1+.3,h.zf-.24,h.zf-.1,'box'); },
  antlers(b,{h}){ b.path(LIGHT,[[.16*h.w,h.y1-.03,h.zc],[.24*h.w,h.y1+.2,h.zc],[.44*h.w,h.y1+.3,h.zc],[.46*h.w,h.y1+.56,h.zc]],.05,.05,{mirror:1}); b.path(LIGHT,[[.24*h.w,h.y1+.2,h.zc],[.2*h.w,h.y1+.48,h.zc]],.05,.05,{mirror:1}); },
  moose(b,{h}){ b.M(LIGHT,.2*h.w,.4*h.w,h.y1-.02,h.y1+.12,h.zc-.04,h.zc+.08,'box'); b.M(LIGHT,.26,.74,h.y1+.08,h.y1+.46,h.zc-.04,h.zc+.08,(p,q)=>q<-.1||Math.floor((p+1)*2.5)%2===0); },
  unicorn(b,{h}){ b.C(METAL,.2,h.y1-.03,h.y1+.16,h.zf-.28,h.zf-.08,'box'); b.C(METAL,.1,h.y1+.14,h.y1+.44,h.zf-.22,h.zf-.12,'box'); },
  nose(b,{h}){ b.C(LIGHT,.22*h.w,h.y0+.3*h.h,h.y0+.5*h.h,h.z1+.0,h.z1+.22,'box'); b.C(LIGHT,.12*h.w,h.y0+.46*h.h,h.y0+.86*h.h,h.z1+.12,h.z1+.22,'box'); },
  trike(b,{h}){ HORNS.nose(b,{h}); b.M(WHITE,.24*h.w,.36*h.w,h.y1-.06,h.y1+.06,h.zf-.14,h.zf+.22,'box'); b.M(WHITE,.24*h.w,.36*h.w,h.y1+.0,h.y1+.24,h.zf+.14,h.zf+.24,'box'); },
  ice(b,{h}){ b.M(GLOW,.12*h.w,.28*h.w,h.y1-.03,h.y1+.36,h.zc-.05,h.zc+.1,'steep'); b.M(GLOW,.32*h.w,.44*h.w,h.y1-.03,h.y1+.2,h.zc-.05,h.zc+.08,'box'); },
  crystal(b,{h}){ b.C(GLOW,.2,h.y1-.03,h.y1+.42,h.zc-.08,h.zc+.12,'steep'); b.M(GLOW,.18*h.w,.34*h.w,h.y1-.03,h.y1+.24,h.zc-.06,h.zc+.1,'box'); },
  tusks(b,{h}){ b.path(WHITE,[[.26*h.w,h.y0+.1*h.h,h.z1-.03],[.3*h.w,h.y0+.02*h.h,h.z1+.2],[.3*h.w,h.y0+.3*h.h,h.z1+.36]],.055,.045,{mirror:1}); },
  spear(b,{h}){ b.C(METAL,.13,h.y1-.12,h.y1+.0,h.zf-.1,h.zf+.56,'box'); },
  coral(b,{h}){ b.path(ACCENT,[[.2*h.w,h.y1-.03,h.zc],[.26*h.w,h.y1+.34,h.zc]],.055,.055,{mirror:1}); b.path(ACCENT,[[.23*h.w,h.y1+.16,h.zc],[.42*h.w,h.y1+.24,h.zc]],.05,.05,{mirror:1}); },
};

export const HATS={
  none(){},
  crown(b,{h}){ b.C(METAL,.52*h.w,h.y1-.01,h.y1+.12,h.zc-.26*h.w,h.zc+.26*h.w,'box'); b.C(METAL,.52*h.w,h.y1+.1,h.y1+.24,h.zc-.26*h.w,h.zc+.26*h.w,(p,q,r)=>{const e=Math.max(Math.abs(p),Math.abs(r));return e>.7&&(Math.abs(p)>.7&&Math.abs(r)>.7||Math.min(Math.abs(p),Math.abs(r))<.22);}); b.C(ACCENT,.12,h.y1+.02,h.y1+.12,h.zc+.2*h.w,h.zc+.3*h.w,'box'); },
  kingcrown(b,{h}){ HATS.crown(b,{h}); b.C(GLOW,.2,h.y1+.1,h.y1+.34,h.zc-.1,h.zc+.1,'box'); },
  party(b,{h}){ b.C((p,q)=>Math.floor((q+1)*2.4)%2?ITEM2:ITEM,.36*h.w,h.y1-.01,h.y1+.42,h.zc-.18,h.zc+.18,'cone'); b.C(WHITE,.16,h.y1+.38,h.y1+.52,h.zc-.08,h.zc+.08,'box'); },
  wizard(b,{h}){ b.C(ITEM,.86*h.w,h.y1-.01,h.y1+.08,h.zc-.4*h.w,h.zc+.4*h.w,'soft'); b.C(ITEM,.5*h.w,h.y1+.06,h.y1+.56,h.zc-.25*h.w,h.zc+.25*h.w,'cone'); b.C(METAL,.5*h.w,h.y1+.06,h.y1+.16,h.zc-.25*h.w,h.zc+.25*h.w,'box'); },
  top(b,{h}){ b.C(ITEM,.72*h.w,h.y1-.01,h.y1+.07,h.zc-.34*h.w,h.zc+.34*h.w,'box'); b.C(ITEM,.46*h.w,h.y1+.05,h.y1+.44,h.zc-.22*h.w,h.zc+.22*h.w,'box'); b.C(ITEM2,.46*h.w,h.y1+.06,h.y1+.17,h.zc-.22*h.w,h.zc+.22*h.w,'box'); },
  cowboy(b,{h}){ b.C(ITEM,1.1*h.w,h.y1-.01,h.y1+.08,h.zc-.34*h.w,h.zc+.34*h.w,'box'); b.M(ITEM,.44*h.w,.56*h.w,h.y1+.05,h.y1+.17,h.zc-.26*h.w,h.zc+.26*h.w,'box'); b.C(ITEM,.5*h.w,h.y1+.06,h.y1+.32,h.zc-.22*h.w,h.zc+.22*h.w,'box'); b.C(ITEM2,.5*h.w,h.y1+.06,h.y1+.15,h.zc-.22*h.w,h.zc+.22*h.w,'box'); },
  miner(b,{h}){ b.C(ITEM,.84*h.w,h.y1-.01,h.y1+.07,h.zc-.36*h.w,h.zc+.42*h.w,'box'); b.C(ITEM,.64*h.w,h.y1+.05,h.y1+.26,h.zc-.3*h.w,h.zc+.3*h.w,'soft'); b.C(WHITE,.24,h.y1+.08,h.y1+.26,h.zc+.26*h.w,h.zc+.42*h.w,'box'); },
  beanie(b,{h}){ b.C(ITEM2,.84*h.w,h.y1-.06,h.y1+.08,h.zc-.4*h.w,h.zc+.4*h.w,'box'); b.C(ITEM,.72*h.w,h.y1+.05,h.y1+.24,h.zc-.34*h.w,h.zc+.34*h.w,'soft'); b.C(ITEM2,.22,h.y1+.22,h.y1+.4,h.zc-.1,h.zc+.1,'box'); },
  bobble(b,{h}){ b.C(WHITE,.8*h.w,h.y1-.06,h.y1+.08,h.zc-.38*h.w,h.zc+.38*h.w,'box'); b.C(ITEM,.56*h.w,h.y1+.06,h.y1+.28,h.zc-.26*h.w,h.zc+.26*h.w,'box'); b.S(ITEM,.02,.4*h.w,h.y1+.26,h.y1+.4,h.zc-.14,h.zc+.14,'box'); b.S(WHITE,.32*h.w,.54*h.w,h.y1+.2,h.y1+.4,h.zc-.11,h.zc+.11,'box'); },
  flower(b,{h}){ b.S(ITEM,.1*h.w,.44*h.w,h.y1-.01,h.y1+.08,h.zc-.02,h.zc+.3,(p,q,r)=>Math.abs(p)<.4||Math.abs(r)<.4); b.S(METAL,.2*h.w,.34*h.w,h.y1+.04,h.y1+.15,h.zc+.08,h.zc+.2,'box'); },
  blooms(b,{h}){ b.C((p,q,r)=>Math.floor((p+r+4)*2.2)%2?ITEM:ITEM2,.8*h.w,h.y1-.02,h.y1+.11,h.zc-.36*h.w,h.zc+.36*h.w,(p,q,r)=>Math.max(Math.abs(p),Math.abs(r))>.55); },
  sprout(b,{h}){ b.C(ITEM2,.1,h.y1-.03,h.y1+.18,h.zc-.05,h.zc+.05,'box'); b.M(ITEM,.0,.3*h.w,h.y1+.14,h.y1+.24,h.zc-.1,h.zc+.1,(p,q,r)=>Math.abs(r)<1.05-Math.max(0,p)*.5); b.M(ITEM,.2*h.w,.34*h.w,h.y1+.2,h.y1+.32,h.zc-.06,h.zc+.06,'box'); },
  halo(b,{h}){ b.C(METAL,.66*h.w,h.y1+.24,h.y1+.33,h.zc-.34*h.w,h.zc+.3*h.w,(p,q,r)=>Math.max(Math.abs(p),Math.abs(r))>.62&&Math.min(Math.abs(p),Math.abs(r))<.86); b.C(METAL,.09,h.y1-.03,h.y1+.3,h.zc-.34*h.w,h.zc-.34*h.w+.1,'box'); },
  viking(b,{h}){ b.C(METAL,.78*h.w,h.y1-.06,h.y1+.18,h.zc-.36*h.w,h.zc+.36*h.w,'soft'); b.C(ITEM,.82*h.w,h.y1-.06,h.y1+.03,h.zc-.38*h.w,h.zc+.38*h.w,'box'); b.M(WHITE,.36*h.w,.62*h.w,h.y1+.02,h.y1+.14,h.zc-.07,h.zc+.07,'box'); b.M(WHITE,.5*h.w,.62*h.w,h.y1+.1,h.y1+.34,h.zc-.07,h.zc+.07,'box'); },
  pharaoh(b,{h}){ const s=(p,q)=>Math.floor((q+1)*3.01)%2?ITEM2:METAL; b.C(s,1.1*h.w,h.y1-.1,h.y1+.1,h.z0+.1,h.zf+.02,'box'); b.M(s,.47*h.w,.64*h.w,h.y0+.04,h.y1-.06,h.z0+.14,h.zf-.06,'box'); b.C(GLOW,.12,h.y1+.06,h.y1+.24,h.zf-.08,h.zf+.06,'box'); },
  pirate(b,{h}){ b.C(ITEM,1.0*h.w,h.y1-.01,h.y1+.08,h.zc-.22,h.zc+.26,'box'); b.C(ITEM,.9*h.w,h.y1+.05,h.y1+.34,h.zc+.06,h.zc+.18,(p,q)=>q<1.1-Math.abs(p)*1.3); b.C(WHITE,.2,h.y1+.1,h.y1+.24,h.zc+.15,h.zc+.23,'box'); },
  propeller(b,{h}){ b.C((p)=>p>0?ITEM:ITEM2,.66*h.w,h.y1-.01,h.y1+.16,h.zc-.32*h.w,h.zc+.32*h.w,'soft'); b.C(BLACK,.1,h.y1+.14,h.y1+.28,h.zc-.05,h.zc+.05,'box'); b.C(METAL,.62*h.w,h.y1+.24,h.y1+.32,h.zc-.07,h.zc+.07,'box'); },
  mushroom(b,{h}){ b.C((p,q,r)=>{const d=(x,z,s)=>Math.abs(p-x)<s&&Math.abs(r-z)<s;return q>.2&&(d(-.38,.3,.26)||d(.42,-.34,.2))||q<.55&&(d(.5,1,.2)||d(-1,-.4,.24)||d(1,.35,.22)||d(-.2,-1,.24)||d(-.62,1,.14))?WHITE:ITEM;},1.0*h.w,h.y1-.03,h.y1+.34,h.zc-.5*h.w,h.zc+.5*h.w,'dome'); },
  chef(b,{h}){ b.C(WHITE,.5*h.w,h.y1-.01,h.y1+.2,h.zc-.25*h.w,h.zc+.25*h.w,'box'); b.C(WHITE,.7*h.w,h.y1+.18,h.y1+.42,h.zc-.35*h.w,h.zc+.35*h.w,'soft'); },
  cactusflower(b,{h}){ b.C(ACCENT,.38,h.y1-.01,h.y1+.1,h.zc-.19,h.zc+.19,(p,q,r)=>Math.abs(p)<.4||Math.abs(r)<.4); b.C(METAL,.14,h.y1+.06,h.y1+.18,h.zc-.07,h.zc+.07,'box'); },
  headphones(b,{h}){ b.C(ITEM,1.06*h.w,h.y1-.02,h.y1+.08,h.zc-.07,h.zc+.07,'box'); b.M(ITEM,.49*h.w,.57*h.w,h.y0+.5*h.h,h.y1+.02,h.zc-.07,h.zc+.07,'box'); b.M(ITEM2,.49*h.w,.64*h.w,h.y0+.28*h.h,h.y0+.68*h.h,h.zc-.15,h.zc+.15,'box'); },
  fireball(b,{h}){ b.C(ACCENT,.5*h.w,h.y1-.03,h.y1+.5,h.zc-.25*h.w,h.zc+.25*h.w,'steep'); b.C(GLOW,.3*h.w,h.y1-.03,h.y1+.24,h.zc-.05,h.zc+.28*h.w,'steep'); },
  icecrown(b,{h}){ b.C((p,q)=>q<-.3?WHITE:GLOW,.66*h.w,h.y1-.02,h.y1+.36,h.zc-.33*h.w,h.zc+.33*h.w,(p,q,r)=>{const e=Math.max(Math.abs(p),Math.abs(r)),n=Math.min(Math.abs(p),Math.abs(r));return e>.66&&(q<-.3||n<.24||n>.72&&q<.35);}); },
};

export const BACKS={
  none(){},
  spikes(b,{k}){ for(const f of [.16,.5,.84]){const z=k.z0+(k.z1-k.z0)*f;b.C(ACCENT,.16,k.y-.03,k.y+.2,z-.09,z+.09,'box');b.C(ACCENT,.1,k.y+.14,k.y+.3,z-.05,z+.05,'box');} },
  plates(b,{k}){ for(const [f,s] of [[.14,.8],[.5,1.1],[.86,.8]]){const z=k.z0+(k.z1-k.z0)*f;b.C(ACCENT,.12,k.y-.03,k.y+.34*s,z-.16*s,z+.16*s,(p,q,r)=>Math.abs(r)<=1.05-Math.max(0,q+.1)*.75);} },
  sail(b,{k}){ b.C((p,q,r)=>Math.floor((r+1)*2.5)%2?ACCENT:GLOW,.1,k.y-.03,k.y+.46,k.z0,k.z1,(p,q,r)=>r*r+((q+1)/2)**2<=1.05); },
  quills(b,{k}){ for(const x of [0,.26])for(const f of [.1,.45,.8]){const z=k.z0+(k.z1-k.z0)*f; if(x)b.M(DARK,x-.06,x+.07,k.y-.05,k.y+.17,z-.06,z+.07,'box');else b.C(DARK,.12,k.y-.03,k.y+.22,z-.06,z+.07,'box');} },
  shell(b,{k}){ b.C((p,q,r)=>(Math.floor((p+1)*1.5)+Math.floor((r+1)*1.5))%2?ITEM2:ITEM,k.w*1.12,k.y-.3,k.y+.2,k.z0-.04,k.z1+.02,'dome'); },
  crystals(b,{k}){ const z=(k.z0+k.z1)/2; b.C(GLOW,.22,k.y-.03,k.y+.46,z-.1,z+.12,'steep'); b.M(GLOW,.14,.3,k.y-.03,k.y+.26,z-.02,z+.14,'box'); b.C(GLOW,.16,k.y-.03,k.y+.24,z-.3,z-.14,'box'); },
  saddle(b,{k}){ const z=(k.z0+k.z1)/2; b.C(ITEM2,k.w+.1,k.y-.34,k.y+.05,z-.2,z+.2,'box'); b.C(ITEM,.44,k.y+.03,k.y+.12,z-.17,z+.17,'box'); b.C(METAL,.16,k.y+.1,k.y+.22,z+.08,z+.18,'box'); },
  pack(b,{k}){ b.C(ITEM,.56,k.y-.02,k.y+.3,k.z0+.0,k.z0+.38,'box'); b.C(ITEM2,.66,k.y+.28,k.y+.42,k.z0+.04,k.z0+.26,'box'); b.C(METAL,.12,k.y+.08,k.y+.2,k.z0-.05,k.z0+.05,'box'); },
  chest(b,{k}){ b.C(ITEM,.56,k.y-.02,k.y+.24,k.z0+.02,k.z0+.42,'box'); b.C(ITEM2,.6,k.y+.22,k.y+.38,k.z0+.0,k.z0+.44,'box'); b.C(METAL,.16,k.y+.14,k.y+.28,k.z0+.38,k.z0+.48,'box'); },
  garden(b,{k}){ b.C(ITEM,k.w*.9,k.y-.03,k.y+.08,k.z0+.05,k.z1-.05,'soft'); b.C(ACCENT,.2,k.y+.06,k.y+.2,k.z0+.14,k.z0+.32,'box'); b.M(WHITE,.2,.34,k.y+.06,k.y+.18,k.z0+.4,k.z0+.52,'box'); },
  flames(b,{k}){ b.C((p,q,r)=>q<-.2?GLOW:ACCENT,.24,k.y-.03,k.y+.42,k.z0,k.z1,(p,q,r)=>q<1-Math.abs((((r+1)*1.5)%1)*2-1)*1.6); },
  snow(b,{k}){ b.C(WHITE,k.w*1.02,k.y-.06,k.y+.1,k.z0-.02,k.z1+.02,'soft'); b.C(WHITE,k.w*.5,k.y+.08,k.y+.18,k.z0+.1,k.z1-.15,'soft'); },
  hump(b,{k}){ b.C(MAIN,.5,k.y-.03,k.y+.3,k.z0+.1,k.z1-.12,'soft'); },
  cape(b,{k,body}){ b.C(ITEM,body.w*1.04,Math.max(.05,body.y0-.02),body.y1+.02,body.z0-.1,body.z0+.02,'box'); b.C(ITEM2,body.w*1.08,body.y1-.1,body.y1+.04,body.z0-.1,body.z0+.12,'box'); },
  jet(b,{k,body}){ const y=(body.y0+body.y1)/2; b.M(METAL,.06,.32,y-.2,y+.26,body.z0-.26,body.z0+.02,'box'); b.M(ITEM,.06,.32,y+.24,y+.36,body.z0-.26,body.z0+.0,'box'); b.M(GLOW,.1,.28,y-.34,y-.18,body.z0-.22,body.z0-.04,'box'); },
};

export const NECKS={
  none(){},
  scarf(b,{n,swap}){ const A=swap?ITEM2:ITEM,B=swap?ITEM:ITEM2; b.C(A,n.w+.1,n.y-.07,n.y+.08,n.z0-.05,n.z1+.05,'box'); b.S(B,n.w*.14,n.w*.14+.2,n.y-.28,n.y+.0,n.z1+.01,n.z1+.1,'box'); },
  collar(b,{n}){ b.C(ITEM,n.w+.08,n.y-.04,n.y+.06,n.z0-.04,n.z1+.04,'box'); b.C(METAL,.16,n.y-.16,n.y+.0,n.z1+.01,n.z1+.13,'box'); },
  bow(b,{n}){ b.M(ITEM,.04,.26,n.y-.1,n.y+.1,n.z1-.02,n.z1+.09,(p,q)=>Math.abs(q)<=.55+(p+1)*.25); b.C(ITEM2,.12,n.y-.07,n.y+.07,n.z1-.02,n.z1+.13,'box'); },
  gem(b,{n}){ b.C(METAL,n.w+.07,n.y-.03,n.y+.05,n.z0-.04,n.z1+.04,'box'); b.C(GLOW,.18,n.y-.18,n.y+.02,n.z1+.01,n.z1+.12,'box'); },
  mane(b,{h}){ b.C(DARK,1.3*h.w,h.y0-.04,h.y1+.16,h.zf-.34,h.zf-.14,'soft'); },
  ruff(b,{h}){ b.C(LIGHT,1.16*h.w,h.y0-.02,h.y0+.44*h.h,h.zf-.34,h.zf-.08,'soft'); },
  lei(b,{n}){ b.C((p,q,r)=>Math.floor((p+1)*2.6+(r+1)*2)%2?ITEM:ITEM2,n.w+.14,n.y-.07,n.y+.07,n.z0-.07,n.z1+.07,'box'); },
};

// What goes over the eyes is set after them, so it never cuts one in half.
export const FACES={
  none(){},
  glasses:1,goggles:1,patch:1,gem:1,blush:1,paint:1,
};
