// Body plans. Each draws a body in head widths and returns where things join:
// h head, k back (top), t tail, w wings, n neck, body. zf is the front half's middle, zc the line ears and hats stand on.
import {MAIN,LIGHT,DARK,ACCENT,GLOW,BLACK,WHITE,ITEM,ITEM2,METAL,FOOT} from './core.js';
const head=(w,y0,y1,z0,z1,zc)=>({w,y0,y1,h:y1-y0,z0,z1,zf:z1,zc:zc??(z0+z1)/2});
const four=(b,x0,x1,top,z0,z1,d,foot,hoof)=>{ b.g='leg'; for(const [a,c] of [[z0,z0+d],[z1-d,z1]]){ b.M(foot??MAIN,x0,x1,0,top+.03,a,c,'box'); if(hoof)b.M(hoof,x0,x1,0,Math.min(.08,top*.5),a,c,'box'); } };
const anchors=(h,bd,extra={})=>({h,body:bd,k:{y:bd.y1,w:bd.w,z0:bd.z0+.06,z1:bd.z1-.06},t:{y:bd.y0+(bd.y1-bd.y0)*.42,z:bd.z0},w:{x:bd.w/2,y:bd.y0+(bd.y1-bd.y0)*.5,z:(bd.z0+bd.z1)/2},n:{y:h.y0,w:Math.min(h.w,bd.w),z0:bd.z0,z1:bd.z1},...extra});
const H=p=>({cw:1,ch:1,cd:1,...p});

export const PLANS={
  // One cube with a face: the style of the first two pets.
  cube(b,p){ p={w:1,h:.82,d:.95,leg:.14,shape:'soft',feet:true,...H(p)}; const w=p.w*p.cw,h=p.h*p.ch,d=p.d*p.cd,y=p.leg; b.g='head'; b.C(MAIN,w,y,y+h,-d/2,d/2,p.shape);
    if(p.feet)four(b,.1*w,.42*w,y,-d/2+.06,d/2-.04,.3*d,p.foot,p.hoof); const hd=head(w,y,y+h,-d/2,d/2,d*.12),bd={w,y0:y,y1:y+h,z0:-d/2,z1:d/2}; return anchors(hd,bd,{k:{y:y+h,w,z0:-d/2+.02,z1:d*.02},t:{y:y+h*.32,z:-d/2},w:{x:w/2,y:y+h*.52,z:-d*.18},n:{y:y+.1,w,z0:-d/2,z1:d/2}}); },
  // A big head in front of a smaller body on four legs.
  quad(b,p){ p={w:.94,h:.72,d:.66,bw:.66,bh:.46,bd:.8,leg:.24,lift:.1,shape:'soft',...H(p)}; const w=p.w,bw=p.bw*p.cw,bh=p.bh*p.ch,bd=p.bd*p.cd,y=p.leg; b.g='body'; b.C(MAIN,bw,y,y+bh,-bd,0.06,p.bshape||'soft'); four(b,.06*bw+.02,.5*bw,y,-bd+.04,-.03,p.ld||.22,p.foot,p.hoof);
    const hy=y+p.lift; b.g='head'; b.C(MAIN,w,hy,hy+p.h,0,p.d,p.shape); const hd=head(w,hy,hy+p.h,0,p.d),B={w:bw,y0:y,y1:y+bh,z0:-bd,z1:0}; return anchors(hd,B,{t:{y:y+bh*.66,z:-bd},w:{x:bw/2,y:y+bh*.8,z:-bd*.42},n:{y:hy+.03,w,z0:-.1,z1:p.d}}); },
  // Small head on a neck.
  tall(b,p){ p={w:.66,h:.52,d:.56,bw:.66,bh:.48,bd:.82,leg:.36,neck:.55,nw:.3,shape:'soft',...H(p)}; const bw=p.bw*p.cw,bh=p.bh,bd=p.bd*p.cd,y=p.leg,nk=p.neck*p.ch; b.g='body'; b.C(MAIN,bw,y,y+bh,-bd,0,p.bshape||'soft'); if(p.two){ b.g='leg'; b.M(FOOT,.1,.24,0,y+.03,-bd*.62,-bd*.38,'box'); b.M(FOOT,.06,.28,0,.08,-bd*.62,-bd*.18,'box'); } else four(b,.06*bw+.02,.5*bw,y,-bd+.04,-.04,.2,p.foot,p.hoof);
    b.g='neck'; b.C(MAIN,p.nw,y+bh*.4,y+bh+nk+.05,-.26,.06,'box'); const hy=y+bh+nk; b.g='head'; b.C(MAIN,p.w,hy,hy+p.h,-.22,p.d-.22,p.shape); const hd=head(p.w,hy,hy+p.h,-.22,p.d-.22),B={w:bw,y0:y,y1:y+bh,z0:-bd,z1:-.26}; return anchors(hd,B,{t:{y:y+bh*.7,z:-bd},w:{x:bw/2,y:y+bh*.72,z:-bd*.5},n:{y:y+bh+nk*.3,w:p.nw,z0:-.26,z1:.06}}); },
  // Standing on two feet.
  biped(b,p){ p={w:1,h:.74,d:.74,bw:.68,bh:.42,bd:.5,leg:.13,arm:.17,shape:'soft',...H(p)}; const bw=p.bw*p.cw,bh=p.bh*p.ch,bd=p.bd*p.cd,y=p.leg; b.g='leg'; b.M(p.foot??MAIN,.07*bw+.02,.48*bw,0,y+.03,-bd/2+.03,bd/2+(p.toe??.1),'box'); if(p.claw)b.M(p.claw,.07*bw+.02,.48*bw,0,.08,bd/2,bd/2+.14,'box');
    b.g='body'; b.C(MAIN,bw,y,y+bh+.04,-bd/2,bd/2,p.bshape||'soft'); if(p.arm){ b.g='arm'; b.M(p.hand?((a,q)=>q<-.3?p.hand:MAIN):MAIN,bw/2-.01,bw/2+p.arm,y+bh*.12,y+bh*.94,-.09,.13,'box'); }
    const hy=y+bh; b.g='head'; b.C(MAIN,p.w,hy,hy+p.h,-p.d/2,p.d/2,p.shape); const hd=head(p.w,hy,hy+p.h,-p.d/2,p.d/2),B={w:bw,y0:y,y1:y+bh,z0:-bd/2,z1:bd/2}; return anchors(hd,B,{k:{y:hy+p.h,w:p.w,z0:-p.d/2+.03,z1:0},t:{y:y+bh*.3,z:-bd/2},w:{x:bw/2-.04,y:hy+.06,z:-bd/2-.02},n:{y:hy-.02,w:Math.min(p.w*.94,bw+(p.arm?.2:0)),z0:-bd/2,z1:bd/2}}); },
  // A round bird with its wings at its sides.
  bird(b,p){ p={w:.92,h:.86,d:.84,leg:.14,shape:'soft',flap:true,...H(p)}; const w=p.w*p.cw,h=p.h*p.ch,d=p.d*p.cd,y=p.leg; b.g='leg'; b.M(FOOT,.1*w,.4*w,0,.08,-.1,.36*d,'box'); b.M(FOOT,.18*w,.32*w,0,y+.03,-.08,.08,'box'); b.g='head'; b.C(MAIN,w,y,y+h,-d/2,d/2,p.shape); if(p.flap){b.g='arm'; b.M(p.flapmat??DARK,w/2-.01,w/2+.1,y+h*.16,y+h*.62,-d*.3,d*.24,(q,r,s)=>r>-.5||s<.2);}
    const hd=head(w,y,y+h,-d/2,d/2),B={w,y0:y,y1:y+h,z0:-d/2,z1:d/2}; return anchors(hd,B,{k:{y:y+h,w,z0:-d/2+.02,z1:0},t:{y:y+h*.24,z:-d/2},w:{x:w/2,y:y+h*.5,z:-d*.2},n:{y:y+.12,w,z0:-d/2,z1:d/2}}); },
  // Swimmers sit on their fins.
  fish(b,p){ p={w:.8,h:.78,d:1.05,leg:.1,shape:'round',fins:true,...H(p)}; const w=p.w*p.cw,h=p.h*p.ch,d=p.d*p.cd,y=p.leg; b.g='head'; b.C(MAIN,w,y,y+h,-d/2,d/2,p.shape); if(p.fins){ b.g='fin'; b.M(p.finmat??ACCENT,w/2-.05,w/2+.24,y+h*.14,y+h*.3,-.18,.16,(q,r,s)=>s<1.05-Math.max(0,q)*.9); b.M(p.finmat??ACCENT,.08,.24,0,y+.06,-.12,.14,'box'); } if(p.dorsal){ b.g='fin'; b.C(p.dorsal===true?ACCENT:p.dorsal,.13,y+h-.05,y+h+.26,-.26,.14,'fin'); }
    const hd=head(w,y,y+h,-d/2,d/2,.1),B={w,y0:y,y1:y+h,z0:-d/2,z1:d/2}; return anchors(hd,B,{k:{y:y+h,w,z0:-d/2+.14,z1:.04},t:{y:y+h*.42,z:-d/2},w:{x:w/2,y:y+h*.52,z:-.1},n:{y:y+.18,w,z0:-d/2+.1,z1:d/2-.02}}); },
  // A row of balls, with the face on the first.
  crawl(b,p){ p={w:.86,h:.74,d:.62,seg:3,sw:.66,sh:.5,sd:.36,feet:true,shape:'soft',...H(p)}; let z=.02; const cuts=[]; for(let i=0;i<p.seg;i++){ cuts.push(z); const s=1-i*.07; b.g='body'; b.C(i%2?(p.alt??LIGHT):MAIN,p.sw*s*p.cw,.1,.1+p.sh*s*p.ch,z-p.sd*p.cd-.02,z,'soft'); if(p.feet){b.g='leg';b.M(p.foot??DARK,.1,.28,0,.13,z-p.sd*.75,z-p.sd*.25,'box');} z-=p.sd*p.cd-.02; }
    b.g='head'; const y=.1; b.C(MAIN,p.w,y,y+p.h,0,p.d,p.shape); const hd=head(p.w,y,y+p.h,0,p.d),B={w:p.sw*p.cw,y0:.1,y1:.1+p.sh*p.ch,z0:z,z1:0}; return anchors(hd,B,{cuts,k:{y:.1+p.sh*p.ch*.94,w:p.sw*p.cw,z0:z+.05,z1:-.05},t:{y:.2,z},w:{x:p.sw/2,y:.1+p.sh*.7,z:-.25},n:{y:y+.05,w:p.w,z0:-.08,z1:p.d}}); },
  // A coil with its head up.
  coil(b,p){ p={w:.74,h:.56,d:.68,shape:'soft',hood:false,...H(p)}; b.g='body'; const W=1.06*p.cw; b.C(MAIN,W,0,.22,-W/2,W/2,'tube'); b.C((q,r,s)=>MAIN,W*.74,.2,.4,-W*.37,W*.37,'tube'); b.g='neck'; b.C(MAIN,.36,.36,.62*p.ch+.06,-.2,.14,'box'); const y=.62*p.ch; if(p.hood){b.g='neck';b.C(ACCENT,1.1,y-.1,y+p.h*.86,-.24,-.1,(q,r)=>Math.abs(q)**3+Math.abs(r)**3<=1.02);} b.g='head'; b.C(MAIN,p.w,y,y+p.h,-.2,p.d-.2,p.shape); b.g='tail'; b.path(MAIN,[[.3,.12,-W*.42],[.62,.1,-W*.5],[.74,.2,-W*.36]],.09,.06);
    const hd=head(p.w,y,y+p.h,-.2,p.d-.2),B={w:W*.74,y0:0,y1:.4,z0:-W/2,z1:W/2}; return anchors(hd,B,{t:{y:.2,z:-W/2},k:{y:y+p.h,w:p.w,z0:-.18,z1:.12},w:{x:.16,y:y-.02,z:-.16},n:{y:y-.08,w:.36,z0:-.2,z1:.14}}); },
  // A dome or a drop: jellies, ghosts, spirits.
  blob(b,p){ p={w:1,h:.84,d:.94,shape:'dome',base:true,...H(p)}; const w=p.w*p.cw,h=p.h*p.ch,d=p.d*p.cd,y=p.legs||p.drip?.16:0; b.g='head'; b.C(MAIN,w,y,y+h,-d/2,d/2,p.shape); if(p.base)b.C(MAIN,w*1.12,y,y+.12,-d*.56,d*.56,'soft'); if(p.drip){b.g='leg';for(const [x,z] of [[.3,.26],[.3,-.3]])b.M(p.dripmat??MAIN,x*w-.1,x*w+.1,0,y+.03,z*d-.1,z*d+.1,'box');b.C(p.dripmat??MAIN,.2,.04,y+.03,-.1,.1,'box');} if(p.legs){b.g='leg';for(const [x,z,l] of [[.14,.34,.0],[.34,.12,.1],[.34,-.2,.0],[.13,-.36,.1]]){b.M(p.dripmat??MAIN,x*w-.08,x*w+.09,0,y+.03,z*d-.08,z*d+.09,'box');b.M(p.dripmat??MAIN,x*w-.02+l,x*w+.15+l,0,.1,z*d-.08,z*d+.09,'box');}}
    const top=p.shape==='dome'?.02:0,hd=head(w,y,y+h-top,-d/2,d/2-(p.shape==='dome'?.06:0),0),B={w,y0:y,y1:y+h,z0:-d/2,z1:d/2}; return anchors({...hd,w:w*(p.shape==='dome'?.9:1)},B,{legz:p.legs?[.34*d,.12*d,-.2*d,-.36*d]:p.drip?[.26*d,-.3*d]:null,k:{y:y+h*.93,w:w*.6,z0:-d*.38,z1:0},t:{y:y+h*.2,z:-d/2},w:{x:w/2-.05,y:y+h*.45,z:-d*.16},n:{y:y+h*.14,w:w*1.0,z0:-d/2,z1:d/2}}); },
  // Six or eight legs and a low round body.
  bug(b,p){ p={w:.78,h:.6,d:.5,bw:.94,bh:.62,bd:.86,legs:3,leg:.16,bshape:'round',bmat:MAIN,shape:'soft',...H(p)}; const bw=p.bw*p.cw,bh=p.bh*p.ch,bd=p.bd*p.cd,y=p.leg; b.g='leg'; for(let i=0;i<p.legs;i++){const z=-bd+.14+(bd-.28)*(p.legs>1?i/(p.legs-1):.5);b.M(p.foot??DARK,bw*.3,bw/2+.16,y+.02,y+.14,z-.06,z+.06,'box');b.M(p.foot??DARK,bw/2+.05,bw/2+.17,0,y+.12,z-.06,z+.06,'box');} b.g='body'; b.C(p.bmat,bw,y,y+bh,-bd,.04,p.bshape); b.g='head'; b.C(p.hmat??MAIN,p.w,y-.02,y+p.h,-.02,p.d,p.shape);
    const hd=head(p.w,y-.02,y+p.h,0,p.d),B={w:bw,y0:y,y1:y+bh,z0:-bd,z1:0}; return anchors(hd,B,{legz:Array.from({length:p.legs},(_,i)=>-bd+.14+(bd-.28)*(p.legs>1?i/(p.legs-1):.5)),k:{y:y+bh-.03,w:bw*.8,z0:-bd+.12,z1:-.1},t:{y:y+bh*.3,z:-bd+.03},w:{x:bw*.36,y:y+bh*.72,z:-bd*.4},n:{y:y+.05,w:p.w,z0:-.06,z1:p.d}}); },
  // Carries its house.
  shell(b,p){ p={w:.66,h:.58,d:.5,bw:1.1,bh:.52,bd:1.0,leg:.14,sm:ITEM,rim:ITEM2,shape:'soft',lift:.06,...H(p)}; const bw=p.bw*p.cw,bh=p.bh*p.ch,bd=p.bd*p.cd,y=p.leg; four(b,.2*bw,.48*bw,y,-bd+.04,-.06,.24,p.foot); b.g='body'; b.C(MAIN,bw*.9,y,y+.14,-bd+.03,-.02,'box'); b.g='shell'; b.C(p.rim,bw*1.06,y+.1,y+.22,-bd-.02,.03,'soft'); b.C(p.sm,bw,y+.2,y+.2+bh,-bd,0,'dome'); const hy=y+p.lift; b.g='head'; b.C(MAIN,p.w,hy,hy+p.h,-.02,p.d,p.shape);
    const hd=head(p.w,hy,hy+p.h,0,p.d),B={w:bw,y0:y,y1:y+.2+bh,z0:-bd,z1:0}; return anchors(hd,B,{k:{y:y+.2+bh-.04,w:bw*.6,z0:-bd*.78,z1:-bd*.2},t:{y:y+.1,z:-bd},w:{x:bw/2-.1,y:y+.3+bh*.4,z:-bd*.5},n:{y:hy+.04,w:p.w,z0:-.06,z1:p.d}}); },
};

// Coat patterns paint the main color only, in a few big shapes, so they cost few blocks.
const coat=['head','body','leg','arm','neck','tail','ear','snout'];
const on=(g)=>({g:g||coat});
export const MARKS={
  plain(){},
  belly(b,a){ const {body:B,h}=a; b.paint(LIGHT,on(['body','head']),q=>{ if(B.z1-.02<h.z0||a.plan==='quad'||a.plan==='tall')q.C(0,B.w*.7,B.y0-.1,B.y0+.16,B.z0+.08,B.z1); else q.C(0,B.w*.62,B.y0-.05,B.y0+(B.y1-B.y0)*(h.w===B.w?.26:.85),B.z1-.12,B.z1+.1); }); },
  two(b,a){ const {body:B}=a; b.paint(LIGHT,on(),q=>{q.C(0,4,-1,a.h.y0+a.h.h*.3,-4,4);}); },
  cap(b,a){ b.paint(DARK,on(['head','ear']),q=>q.C(0,4,a.h.y1-.17,4,-4,4)); },
  back(b,a){ const {k}=a; b.paint(DARK,on(['body','head','neck']),q=>{q.C(0,.3,k.y-.12,4,-4,a.h.z1-.1);q.C(0,.3,0.2,4,-4,a.body.z0+.1);}); },
  stripes(b,a){ const {body:B,h}=a; const z0=Math.min(B.z0,h.z0),z1=h.z1; b.paint(DARK,on(['body','head']),q=>{ const n=Math.max(2,Math.round((z1-z0-.3)/.34)); for(let i=0;i<n;i++){const z=z0+.14+i*(z1-z0-.3)/n;q.C(0,4,B.y0+(B.y1-B.y0)*.42,4,z,z+.13);} q.C(0,.12,h.y1-.24,4,h.z1-.1,4); }); },
  bands(b,a){ const {body:B,h}=a; b.paint(DARK,on(['body']),q=>{const n=3;for(let i=0;i<n;i+=1){const z=B.z0+(B.z1-B.z0)*(i+.25)/n;q.C(0,4,-1,4,z,z+(B.z1-B.z0)/n*.5);}}); },
  spots(b,a,r){ const {body:B,h}=a,same=h.w===B.w; b.paint(DARK,on(['body','head']),q=>{ for(let i=0;i<4;i++){const z=B.z0+(B.z1-B.z0)*(.1+.24*i),y=B.y0+(B.y1-B.y0)*(.35+.4*((i*.618+r())%1)),s=.09+.05*r();q.M(0,B.w/2-.1,B.w/2+.1,y-s,y+s,z-s,z+s);} q.S(0,-B.w*.32,-B.w*.08,B.y1-.08,B.y1+.1,B.z0+.2,B.z0+.42); q.S(0,B.w*.06,B.w*.3,B.y1-.08,B.y1+.1,B.z0+.5*(B.z1-B.z0),B.z0+.5*(B.z1-B.z0)+.22); if(!same)q.S(0,h.w*.1,h.w*.36,h.y1-.08,h.y1+.1,h.z0+.15,h.z0+.4); }); },
  patches(b,a,r){ const {body:B,h}=a,s=r()<.5?-1:1,X=(u,v)=>s>0?[u,v]:[-v,-u]; b.paint(DARK,on(['body','head','leg','ear']),q=>{ q.S(0,...X(h.w*.08,h.w*.6),h.y0+h.h*.42,h.y1+.5,h.zc-.14,h.z1+.1); q.S(0,...X(-B.w*.6,B.w*.1),B.y0+(B.y1-B.y0)*.4,B.y1+.1,B.z0-.1,B.z0+(B.z1-B.z0)*.45); q.S(0,...X(B.w*.2,B.w*.6),B.y0-.2,B.y0+(B.y1-B.y0)*.55,B.z0+(B.z1-B.z0)*.35,B.z0+(B.z1-B.z0)*.75); }); },
  mask(b,a){ const {h}=a,y=h.y0+h.h*(a.eyeY??.56); b.paint(DARK,on(['head']),q=>{q.C(0,h.w*1.2,y-.19*h.h-.02,y+.19*h.h+.02,h.z1-.24,h.z1+.1);}); },
  face(b,a){ const {h}=a; b.paint(LIGHT,on(['head']),q=>{q.C(0,h.w*.8,h.y0-.02,h.y0+h.h*.8,h.z1-.1,h.z1+.1);}); },
  blaze(b,a){ const {h}=a; b.paint(LIGHT,on(['head']),q=>{q.C(0,h.w*.18,h.y0,h.y1+.1,h.z1-.12,h.z1+.1);q.C(0,h.w*.18,h.y1-.08,h.y1+.1,h.zc,h.z1+.1);}); },
  eyering(b,a){ const {h}=a,y=h.y0+h.h*(a.eyeY??.56); b.paint(DARK,on(['head']),q=>{q.M(0,h.w*.1,h.w*.48,y-.2*h.h-.04,y+.2*h.h+.04,h.z1-.1,h.z1+.1);}); },
  eyepatch(b,a,r){ const {h}=a,y=h.y0+h.h*(a.eyeY??.56),s=r()<.5; b.paint(DARK,on(['head','ear']),q=>{q.S(0,...(s?[h.w*.08,h.w*.6]:[-h.w*.6,-h.w*.08]),y-.24*h.h,h.y1+.6,h.zc-.1,h.z1+.1);}); },
  socks(b,a){ b.paint(DARK,on(['leg','arm']),q=>q.C(0,4,-1,.5*(a.body.y0+.04)+.05,-4,4)); b.paint(DARK,on(['ear']),q=>q.C(0,4,a.h.y1+.12,4,-4,4)); },
  half(b,a){ b.paint(DARK,on(),q=>q.S(0,0,4,-1,4,-4,4)); },
  saddle(b,a){ const {body:B}=a; b.paint(LIGHT,on(['body','head']),q=>{const c=(B.z0+B.z1)/2-.1;q.C(0,4,B.y0+(B.y1-B.y0)*.34,4,c-.18,c+.18);}); },
  snowcap(b,a){ b.paint(WHITE,on(['head','body']),q=>{q.C(0,4,a.h.y1-.13,4,-4,4);q.M(0,a.h.w*.3,a.h.w*.6,a.h.y1-.24,4,-4,4);}); },
  stars(b,a,r){ const {body:B,h}=a; b.paint(GLOW,on(['body','head']),q=>{for(let i=0;i<4;i++){const z=B.z0+(B.z1-B.z0)*(.08+.25*i),y=B.y0+(B.y1-B.y0)*(.2+.65*((i*.618+r())%1)),s=.05;q.M(0,B.w/2-.1,B.w/2+.1,y-s,y+s,z-s,z+s);} q.M(0,h.w*.1,h.w*.2,h.y1-.06,h.y1+.1,h.zc-.3,h.zc-.2);q.C(0,.1,h.y1-.18,h.y1-.08,h.z1-.08,h.z1+.1);}); },
  cracks(b,a){ const {body:B,h}=a; b.paint(GLOW,on(['body','head']),q=>{ const x=B.w/2,H=B.y1-B.y0,D=B.z1-B.z0; q.M(0,x-.12,x+.1,B.y0+H*.0,B.y0+H*.5,B.z0+D*.3,B.z0+D*.3+.09); q.M(0,x-.12,x+.1,B.y0+H*.42,B.y0+H*.42+.09,B.z0+D*.3,B.z0+D*.6); q.M(0,x-.12,x+.1,B.y0+H*.42,B.y1,B.z0+D*.56,B.z0+D*.56+.09); q.S(0,-B.w*.3,-B.w*.3+.09,B.y1-.09,B.y1+.1,B.z0+D*.1,B.z0+D*.5); q.S(0,-B.w*.3,B.w*.14,B.y1-.09,B.y1+.1,B.z0+D*.46,B.z0+D*.46+.09); }); },
  fade(b,a){ b.paint(DARK,on(),q=>q.C(0,4,-1,a.body.y0+(a.body.y1-a.body.y0)*.3,-4,4)); b.paint(LIGHT,on(),q=>q.C(0,4,a.h.y1-.2,5,-4,4)); },
  checks(b,a){ const {body:B}=a; b.paint(LIGHT,on(['body','head']),q=>{const n=3;for(let i=0;i<n;i++)for(let j=0;j<2;j++)if((i+j)%2){const z=B.z0+(B.z1-B.z0)*i/n,y=B.y0+(B.y1-B.y0)*j/2;q.M(0,B.w/2-.1,B.w/2+.1,y,y+(B.y1-B.y0)/2,z,z+(B.z1-B.z0)/n);}}); },
  tips(b,a){ b.paint(DARK,on(['ear']),q=>q.C(0,4,a.h.y1+.14,5,-4,4)); b.paint(DARK,on(['leg']),q=>q.C(0,4,-1,.1,-4,4)); b.paint(DARK,on(['tail']),q=>q.C(0,4,a.t.y+.3,5,-4,4)); },
  spotsback(b,a){ const {body:B}=a; b.paint(LIGHT,on(['body']),q=>{for(const [x,z] of [[.3,.15],[.1,.4],[.34,.62]])q.M(0,B.w*x-.05,B.w*x+.06,B.y1-.1,B.y1+.1,B.z0+(B.z1-B.z0)*z,B.z0+(B.z1-B.z0)*z+.1);q.M(0,B.w/2-.1,B.w/2+.1,B.y1-.24,B.y1-.14,B.z0+.16,B.z0+.26);}); MARKS.belly(b,a); },
  bandsback(b,a){ const {body:B}=a; MARKS.eyering(b,a); b.paint(DARK,on(['body']),q=>{for(const f of [.15,.45,.75])q.C(0,4,B.y0+(B.y1-B.y0)*f,B.y0+(B.y1-B.y0)*f+.1,-4,B.z0+.14);}); },
  ribs(b,a){ const {body:B}=a; b.paint(LIGHT,on(['body','head','arm']),q=>{for(const x of [.2,.66])q.M(0,B.w/2*x,B.w/2*x+.09,0,9,-4,B.z0+.14);for(const z of [-.2,.1])q.M(0,B.w/2-.1,B.w/2+.1,.3,9,z,z+.09);}); },
  wraps(b,a){ const {body:B,h}=a; b.paint(DARK,on(['body','head','arm','leg']),q=>{for(const y of [.1,.34,h.y0+.12,h.y1-.16])q.C(0,4,y,y+.07,-4,4);}); MARKS.mask(b,{...a,h:{...h,h:h.h*.86}}); },
  face2(b,a){ const {h}=a; b.paint(LIGHT,on(['head']),q=>{q.C(0,h.w*.72,h.y0-.02,h.y0+h.h*.46,h.z1-.1,h.z1+.1);q.M(0,h.w*.08,h.w*.44,h.y0+h.h*.3,h.y0+h.h*.78,h.z1-.1,h.z1+.1);}); },
  two2(b,a){ const {body:B,h}=a; b.paint(LIGHT,on(['head']),q=>{q.C(0,4,-1,h.y0+h.h*.3,-4,4);q.M(0,h.w*.3,h.w*.6,h.y0+h.h*.62,h.y0+h.h*.86,h.z1-.5,h.z1-.1);}); },
  two3(b,a){ b.paint(LIGHT,on(['head','ear','snout']),q=>q.C(0,4,-1,9,-4,4)); b.paint(LIGHT,on(['body','leg']),q=>q.C(0,4,-1,9,a.body.z1-.3,4)); },
  glint(b,a){ const {h,body:B}=a; b.paint(WHITE,on(['head']),q=>{q.S(0,h.w*.16,h.w*.4,h.y1-.1,h.y1+.1,h.zc-.1,h.zc+.1);q.S(0,h.w*.5-.1,h.w*.5+.1,h.y0+h.h*.56,h.y0+h.h*.8,-.1,.16);q.S(0,-h.w*.5-.1,-h.w*.5+.1,h.y0+h.h*.3,h.y0+h.h*.44,-.3,-.1);}); },
  fade2(b,a){ b.paint(LIGHT,on(['head']),q=>q.C(0,a.h.w*.8,a.h.y0-.1,a.h.y0+a.h.h*.66,a.h.z1-.22,4)); },
};
