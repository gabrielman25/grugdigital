// Coats: which colour the hair is at a point of the standing cat, and which way it lies.
import{clamp,lerp,sst,noise,fbm,hash,norm,sub,dot,cross,add,mul,len}from'./vec.js';
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(c=>c<=.04045?c/12.92:((c+.055)/1.055)**2.4);
const G={skin:'#d98f82',nose:'#d0776a',pad:'#cf988c',rim:'#5b3423'},D={skin:'#a97a72',nose:'#3a2826',pad:'#3b2c2b',rim:'#120d0c'},P={skin:'#e0a097',nose:'#d98a80',pad:'#dba095',rim:'#6d4a42'},T={skin:'#c98f80',nose:'#a85f50',pad:'#4a3833',rim:'#1d1512'};
const W='#f4ede2';
// white: 0 none, 1 toes, 2 bib and socks, 3 half the cat, 4 nearly all
export const COATS={
 orange:{name:'Orange tabby',base:'#d48a45',dark:'#a4511b',light:'#efc48c',...G,pattern:'mackerel',ink:.92,white:2,eyes:'green'},
 tuxedo:{name:'Tuxedo',base:'#2b2729',dark:'#1a1719',light:'#3d383a',...D,nose:'#4a3634',pattern:'none',white:2,eyes:'yellow'},
 calico:{name:'Calico',base:'#d5833c',dark:'#a9551f',light:'#eab37a',second:['#2c2628','#191517','#443b3b'],...P,pattern:'mackerel',ink:.5,patch:'big',white:3,eyes:'green'},
 gray:{name:'Gray tabby',base:'#8d8d8f',dark:'#3b3b40',light:'#c4c3c0',...T,nose:'#9c6a63',pattern:'mackerel',ink:1,white:0,eyes:'yellow'},
 siamese:{name:'Seal point',base:'#e9dcc6',dark:'#cdb999',light:'#f5ecdc',point:'#3d2a22',...D,skin:'#8b625a',pattern:'none',white:0,eyes:'blue'},
 tortie:{name:'Tortie',base:'#c4702f',dark:'#8d481b',light:'#dc9a58',second:['#2a2224','#171214','#40343a'],...D,pattern:'mackerel',ink:.45,patch:'fine',white:0,eyes:'copper'},
 brown:{name:'Brown tabby',base:'#94774f',dark:'#2c211a',light:'#c9ae86',...T,pattern:'classic',ink:1,white:0,eyes:'green'},
 silver:{name:'Silver tabby',base:'#c3c4c6',dark:'#2f3036',light:'#ecebe8',...T,nose:'#b06c60',pattern:'classic',ink:1,white:0,eyes:'green'},
 bengal:{name:'Spotted',base:'#c68d4c',dark:'#3a2114',light:'#ecd0a0',...T,pattern:'spots',ink:1,white:0,eyes:'green'},
 ticked:{name:'Ruddy ticked',base:'#a9693a',dark:'#4a2a19',light:'#d79a63',...T,pattern:'ticked',ink:.9,white:0,eyes:'yellow'},
 black:{name:'Black',base:'#262326',dark:'#171518',light:'#3b3639',...D,pattern:'none',white:0,eyes:'yellow'},
 white:{name:'White',base:'#efe9df',dark:'#dcd3c6',light:'#fbf7f0',...P,rim:'#8a6058',pattern:'none',white:0,eyes:'odd'},
 blue:{name:'Blue gray',base:'#747c88',dark:'#58606c',light:'#98a0aa',...D,skin:'#8d7b80',nose:'#4c5058',pad:'#6c6a74',rim:'#2b2e35',pattern:'none',white:0,eyes:'green'},
 cream:{name:'Cream',base:'#e6c495',dark:'#cc9c66',light:'#f6e4c6',...P,pattern:'mackerel',ink:.6,white:0,eyes:'copper'},
 smoke:{name:'Black smoke',base:'#35313a',dark:'#1c1a20',light:'#d9d5d3',...D,pattern:'none',smoke:1,white:0,eyes:'copper'},
 lilacpoint:{name:'Lilac point',base:'#f0e8de',dark:'#dccfc4',light:'#faf5ee',point:'#a28d8c',...P,pattern:'none',white:0,eyes:'blue'},
 flame:{name:'Flame point',base:'#f3e6d2',dark:'#e0c9a8',light:'#fbf4e8',point:'#d07f3e',...G,pattern:'none',white:1,eyes:'blue'},
 chocolate:{name:'Chocolate',base:'#5a3a29',dark:'#3d261b',light:'#7b5540',...D,nose:'#50332a',pad:'#6b4a40',pattern:'none',white:0,eyes:'green'},
 cow:{name:'Black and white',base:'#2a2628',dark:'#1a1719',light:'#3d383a',...P,pattern:'none',white:3,eyes:'yellow'},
 van:{name:'Van',base:'#cf7f3d',dark:'#a0531f',light:'#e6ad74',...P,pattern:'mackerel',ink:.7,white:4,eyes:'odd'},
};
export const PLAY={
 bubblegum:{name:'Bubblegum',base:'#ee86b4',dark:'#c9457f',light:'#fbc6db',...P,nose:'#b03a6c',pattern:'mackerel',ink:.9,white:2,eyes:'blue'},
 mint:{name:'Mint',base:'#7fd3b0',dark:'#2f8f74',light:'#c8f2df',...P,nose:'#3f8a76',rim:'#1f4a3f',pattern:'spots',ink:.9,white:0,eyes:'copper'},
 lavender:{name:'Lavender',base:'#a78fdc',dark:'#6a4fb0',light:'#d9cdf5',...P,nose:'#6d4fa0',rim:'#33245c',pattern:'classic',ink:.9,white:0,eyes:'yellow'},
 sky:{name:'Sky',base:'#6fb4e8',dark:'#2c6fb5',light:'#c3e2f8',...P,nose:'#3a6fa5',rim:'#1c3b5e',pattern:'mackerel',ink:.9,white:2,eyes:'yellow'},
 sunset:{name:'Sunset',base:'#f58a54',dark:'#d2356a',light:'#ffd27a',...P,nose:'#a92f58',rim:'#5c1c3a',pattern:'mackerel',ink:1,white:0,eyes:'pink'},
 midnight:{name:'Midnight',base:'#27315f',dark:'#f2df9a',light:'#3f4d8a',...D,nose:'#141a38',rim:'#0b0f24',pattern:'stars',ink:1,white:0,eyes:'yellow'},
 sorbet:{name:'Sorbet',base:'#f59ac0',dark:'#d96a9b',light:'#fcd0e0',second:['#79c7ea','#4e9fca','#b9e4f6'],...P,pattern:'none',patch:'big',white:3,eyes:'blue'},
 lime:{name:'Lime',base:'#b4d84a',dark:'#5e9a24',light:'#e4f3a2',...D,nose:'#4a6a1c',rim:'#26380c',pattern:'mackerel',ink:.9,white:0,eyes:'pink'},
 grape:{name:'Grape point',base:'#efe3fa',dark:'#d8c5ee',light:'#faf5ff',point:'#7a3fa0',...P,nose:'#4d2668',pattern:'none',white:0,eyes:'pink'},
 lava:{name:'Lava',base:'#2a2026',dark:'#ff7a2a',light:'#4a333a',...D,pattern:'mackerel',ink:1,white:0,eyes:'copper'},
};
export const EYES={green:['#c9b03a','#7fa03c'],yellow:['#e8c23e','#c08a24'],copper:['#e08a34','#a34a18'],blue:['#8fcdf0','#3d7fc4'],teal:['#7fe0c8','#2f9a92'],hazel:['#b98a3c','#7a8a3c'],pink:['#ffa6cf','#d2468c'],violet:['#c3a4f4','#7a4fc8']};
export const eyesOf=k=>k==='odd'?['blue','yellow']:Array.isArray(k)?k:[k,k];
export function coat(S,C,seed=1){const c={white:0,ink:1};for(const k in C)c[k]=k==='white'?C[k]:typeof C[k]==='string'&&C[k][0]==='#'?hex(C[k]):k==='second'?C[k].map(hex):C[k];c.whiteC=hex(W);{const e=eyesOf(C.eyes||'green');c.irisOf=e.map(k=>EYES[k].map(hex));c.iris=c.irisOf[0]}c.collarC=C.collarColor?hex(C.collarColor):hex('#c23b3b');c.charm=C.charm?hex(C.charm):hex('#e2b13c');
 const mzs=.58*(1-S.B.muzzle),wl=c.white,tz=S.J.tail[6][2],tz0=S.J.tail[0][2];const J=S.J,hs=S.hs,o0=S.h(0,0,0),up=(S.B.leg-1)*12,sd=seed*17.3;
 const mixc=(a,b,t)=>{t=clamp(t);return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t]};
 const N=(x,y,z,f,s=0)=>noise(x*f+sd+s,y*f+s*1.7,z*f-s)*2-1;
 const band=(v,w,e)=>{v=v-Math.floor(v);const d=Math.abs(v-.5)*2;return sst(1-w-e,1-w+e,d)}; // 1 on a stripe, w its share
 // hair direction in the standing pose
 const flow=(x,y,z,part)=>{const yy=y-up;const p=[(x-o0[0])/hs,(y-o0[1])/hs,(z-o0[2])/hs];const s=x>0?1:-1;
  if(part[0]==='e')return[s*.35,1,-.1];
  if(part==='tail')return[0,-.25,-1];
  let d=[0,-.22*clamp(Math.abs(x)/3),-1];
  const chest=sst(8,11.5,z)*sst(24,18,yy);d=add(mul(d,1-chest),mul([s*.12,-1,-.35],chest));
  const leg=part[1]==='L'||part[1]==='R'?sst(17,12,yy):0;if(leg>0){const paw=sst(3,1.6,y);const l=part[0]==='h'?(yy>7?[0,-1,-.7]:[0,-1,.12]):[0,-1,.1];d=add(mul(d,1-leg),mul(norm(add(mul(l,1-paw),mul([0,-.45,1],paw))),leg))}
  const hd=sst(-3.5,-1.2,p[2]);if(hd>0){const q=norm([p[0]*1.15,(p[1]+.7)*(p[1]>-.7?1.1:.9),p[2]-6]);d=add(mul(d,1-hd),mul(q,hd))}
  return d};
 const col=(x,y,z,part,rnd)=>{const yy=y-up,ax=Math.abs(x),s=x>0?1:-1,p=[(x-o0[0])/hs,(y-o0[1])/hs,(z-o0[2])/hs],a=Math.abs(p[0]);
  const isHead=sst(-3.6,-2.2,p[2])*(part==='head'||part==='body'||part[0]==='l'&&part[1]==='i'||part[0]==='e'?1:0);const w1=N(x,y,z,.16,3),w2=N(x,y,z,.5,9),w3=N(x,y,z,1.4,5);
  let t=0,light=0;const leg=(part==='aL'||part==='aR'||part==='hL'||part==='hR');
  // body
  const zz=z+w1*1.5+w2*.45;let body=0;
  {const h=clamp((yy-13)/9);const broken=sst(-.62,-.2,N(x*1.2,y*.9,z*.6,.42,21)+h*.25);const fade=sst(12.2,15.5,yy+w2),pt=c.pattern;
   if(pt==='mackerel')body=band((zz+.18*(yy-18)+ (24-yy)*(24-yy)*.012)/3.05,.40+.1*w2,.17)*broken*fade;
   else if(pt==='classic'){const q=Math.hypot((z+2.4+w1*1.6)*.62,(yy-17.6+w2*.7)*1.05);body=q<5.6?band(q/2.75+.18,.46,.13):band((zz+.2*(yy-18))/3.6,.5,.15);body*=fade}
   else if(pt==='spots'||pt==='stars'){const k=pt==='stars'?3.1:2.35,X=(x>0?1:-1)*(ax+(24-yy)*.55)/k,Zz=zz/k,ix=Math.floor(X),iz=Math.floor(Zz);let m=9,rr=0;for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const h1=hash(ix+a,iz+b,7+seed),h2=hash(ix+a,iz+b,19+seed),d=Math.hypot(X-ix-a-.2-.6*h1,(Zz-iz-b-.2-.6*h2)*.8);if(d<m){m=d;rr=h1}}body=pt==='stars'?sst(.2+.1*rr,.14+.1*rr,m)*(rr>.3?1:0):sst(.42,.28,m)*(rr>.45?1-.6*sst(.17,.05,m):1)*sst(11,13,yy)}
   else if(pt==='ticked')body=.32*sst(.05,.5,rnd)*sst(12.5,17,yy)+.25*sst(19,22.5,yy);
   const spine=sst(1.15,.45,ax+w3*.25)*sst(19,20.5,yy);if(pt==='mackerel'||pt==='classic')body=Math.max(body,spine*.95);else if(pt==='spots')body=Math.max(body,spine*band(zz/2.6,.6,.12)*.9)}
  t=body;light=sst(17.2,13.3,yy+w1*.8)*.75*(z<-3?lerp(1,sst(3.1,1.9,ax),sst(-3,-6,z)):1);
  if(leg){const k=sst(15.5,12.5,yy);const front=part[0]==='a';const lb=band((y*1+ (front?0:.55)*z+w1*1.1+w2*.3)/(2.55),.36,.17)*sst(2.4,3.6,y)*(.55+.45*sst(-.5,.5,(front?z-J.wrist[2]:z+15)+1.5*(ax-3)));t=lerp(t,c.pattern==='none'||c.pattern==='stars'?0:c.pattern==='ticked'?lb*.4:lb,k);light=lerp(light,sst(3.4,2.2,ax+w2*.2)*.6+sst(3.6,1.5,y)*.4,k)}
  if(part==='tail'){t=c.pattern==='none'?0:c.pattern==='stars'?sst(tz+5,tz+1,z):c.pattern==='ticked'?.3*rnd:band((z+w1*.4)/3.3+.1,.46,.16);if(c.pattern!=='none')t=Math.max(t,sst(tz+4.2,tz+2.2,z));light=0}
  // head: M on the brow, lines from the eyes, bright round eyes and muzzle
  if(isHead>0){let m=0;const br=sst(1.15,1.7,p[1])*sst(4.2,3.4,p[2]);
   const cx=a/(1+.12*(p[1]-1.5));const lines=Math.max(sst(.27,.1,Math.abs(cx-.42+w3*.06)),sst(.27,.1,Math.abs(cx-1.18-.1*(p[1]-2)+w3*.06)),sst(.25,.1,Math.abs(cx-2-.2*(p[1]-2)))*.8);m=br*lines*sst(-3.4,-1.6,p[2]+2.2);
   m=Math.max(m,sst(.24,.08,Math.abs(cx-.55-.28*(p[1]-1.2)))*sst(1,1.5,p[1])*sst(2.4,1.7,p[1])*.85);
   const ck=sst(1.1,.3,p[2]-0)*0+sst(3.0,2.2,p[2])*sst(2.2,2.8,a);const ln=(y0,sl)=>sst(.26,.1,Math.abs(p[1]-y0-(p[2]-2)*sl+w3*.08));m=Math.max(m,ck*Math.max(ln(.15,-.12),ln(-1.05,.02)*sst(2.4,1.2,p[2]),ln(-2.15,.2)*sst(1.6,.6,p[2])*.8));
   const back=sst(-.9,-2.1,p[2])*sst(.2,1,p[1]);m=lerp(m,Math.max(sst(.4,.18,Math.abs(cx-.42)),sst(.4,.18,Math.abs(cx-1.6)))*.9,back);
   let l=0;for(const E of S.eyes)if(E.s===s){const q=S.eyeAt(E,x,y,z);if(q[2]>0){const d=S.almond(E,q[0],q[1])/hs;l=sst(.6,.1,d)*.7*sst(1.75,1.2,p[1])*(.3+.7*sst(-.45,.05,d))}}
   l=Math.max(l,sst(-.6,-1.3,p[1])*sst(1.6,3,p[2])*.95,sst(-1.9,-2.8,p[1]));if(c.pattern==='none'||c.pattern==='stars')m=0;else if(c.pattern==='ticked')m=m*.7+.2*rnd;t=lerp(t,m,isHead);light=lerp(light,l,isHead)}
  t=clamp(t*c.ink);let bs=c.base,dk=c.dark,lt=c.light;const plain=c.pattern==='none'?.35:1;
  if(c.patch){const big=c.patch==='big',q=big?N(x,y*.8,z,.17,31)+.4*w2*.6+.12*w3:N(x,y,z,.36,31)*.75+.5*w3+.25*w2;const k=isHead>.5&&big?sst(-.05,.05,(s>0?1:-1)*(p[0]*s*.6+.3)+w1*.7):sst(-.06,.06,q);bs=mixc(bs,c.second[0],k);dk=mixc(dk,c.second[1],k);lt=mixc(lt,c.second[2],k)}
  let r=mixc(bs,lt,light*plain);r=mixc(r,dk,t*(1-light*.55));
  if(c.point){let k=0;if(part==='tail')k=sst(tz0+3,tz0-5,z);else if(leg)k=Math.max(k,sst(11.5,4.5,y+w2));else if(part[0]==='e')k=1;if(isHead>0){const m=Math.hypot(p[0]*.82,(p[1]+.5)*.9,(p[2]+mzs-4.6)*.72);k=Math.max(k,isHead*sst(3.5,1.7,m+w3*.25),isHead*sst(1.7,.6,Math.hypot(a-2.4,(p[1]-2.9)))*.3)}k=Math.max(k,.10*sst(17,23,yy));r=mixc(r,c.point,clamp(k)*.97)}

  // white
  if(wl){let w=0;const e=w1*.7+w2*.5+w3*.22;
   if(wl>=2){const up3=wl>=4?14:wl>=3?3.1+w1*4.2:0,wide=wl>=3;w=Math.max(w,sst(.35,-.35,(yy-17.2-up3-(z>9?(z-9)*.9:0))+e*1.4+(wide?0:Math.max(0,3-Math.abs(z-9.5))*-1+(z<7?Math.min(2.6,(7-z)*.6):0)))*(leg&&!wide?sst(12.6,15,yy):1)*(part==='tail'?0:1)*(wide?1:(z<-3?sst(3.1,2,ax+w2*.3):Math.max(sst(3.7,2.7,ax+w2*.35),sst(10.2,11.6,z+w2*.4),sst(22.5,25,yy)))*sst(-14.5,-11,z)))}
   if(leg){const lim=(part[0]==='a'?5.2:4.1)+(wl>=3?9:wl<2?-2.2:0);w=Math.max(w,sst(.4,-.4,y-lim+e*1.1));if(part[0]==='a'&&wl>=2)w=Math.max(w,sst(.3,-.3,ax-2.2+e*.4)*sst(9,11,yy))}
   if(wl>=3&&part==='tail')w=wl>=4?0:sst(tz+5,tz+2.5,z+w2);
   if(isHead>0){const f=wl<2?-1.1:wl>=4?.35:wl>=3?.3:0,blaze=.16+f+.95*sst(1.2,-1.2,p[1])+.8*sst(-.9,-1.9,p[1]);let wh=Math.max(sst(.16,-.16,a-blaze+w3*.12+Math.max(0,p[1]-1.4)*(wl>=4?.1:.5)+(2.6-p[2])*sst(2.6,1.6,p[2])*.3),sst(.2,-.25,p[1]+(wl<2?2.3:wl>=3?1.2:1.75)+w3*.15+(p[2]<1.5?(1.5-p[2])*.12:0)));if(wl>=4)wh=Math.max(wh,sst(.3,-.3,p[1]-.9+w2*.2),sst(-1.6,-2.6,p[2]));w=lerp(w,part[0]==='e'?0:wh,isHead)}
   r=mixc(r,c.whiteC,w)}
  return r};
 // bare skin: nose, lids, pads. returns [colour, how bare]
 const skin=(x,y,z,part,W=1)=>{const p=[(x-o0[0])/hs,(y-o0[1])/hs,(z-o0[2])/hs+mzs*sst(1.5,3.5,(z-o0[2])/hs)],a=Math.abs(p[0]);let b=0,cc=c.nose,line=0;
  if(part==='head'&&p[2]>4){const top=-.36,bot=-1.02,k=clamp((p[1]-bot)/(top-bot));const w=.13+.5*Math.pow(k,.8);b=sst(.05,-.03,Math.max(a-w,p[1]-top-.05*Math.cos(a*5),bot-p[1]))*sst(4.75,4.95,p[2]+.0);
   const hole=sst(.115,.05,Math.hypot((a-.3)*(.8),(p[1]+.69+(a-.3)*.5)*1.5));cc=mixc(c.nose,[.05,.02,.02],hole*b)}
  if(part==='head'&&p[2]>2){const ph=sst(.045*W,.015*W,a)*sst(-1.5,-1.42,p[1])*sst(-.92,-1.0,p[1])*sst(4.4,4.7,p[2]);const my=-1.5-.62*Math.pow(clamp(a/1.3),.75)+.34*Math.pow(clamp(a/1.3),3);const mo=sst(.075*W,.02*W,Math.abs(p[1]-my))*sst(1.5,1.2,a)*sst(2.4,2.8,p[2]);line=Math.max(ph,mo)}
  if(part!=='head'&&part!=='body'&&part!=='tail'&&part[0]!=='e'&&part[0]!=='l'&&y<.62){const f=part[0]==='a'?J.toe:J.htoe;const px=ax_(x)-f[0],pz=z-f[2];const bean=Math.min(Math.hypot(px*.8,(pz+2)*1)-.82,...[-1.05,-.36,.36,1.05].map((q,i)=>Math.hypot((px-q)*1.5,pz+.05-(i%3?.12:-.4))-.44));b=sst(.05,-.08,bean)*sst(.6,.42,y);cc=c.pad}
  return[cc,b,line]};const ax_=Math.abs;
 return{c,flow,col,skin,mixc}}
