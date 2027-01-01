// A pet from its options, and options from a seed.
import {Build,rng,stitch,boxes,tight,MAIN,LIGHT,DARK,ACCENT,GLOW,BLACK,SHINE,WHITE,ITEM,ITEM2,METAL,LID,IRIS,FOOT,EYE,MOUTH} from './core.js';
import {EARS,NOSES,EYES,TAILS,WINGS,HORNS,HATS,BACKS,NECKS,drawEyes} from './parts.js';
import {PLANS,MARKS} from './plans.js';
import {SPECIES} from './species.js';
import {PALS,ITEMS,IRISES} from './colors.js';
export {SPECIES,PALS,ITEMS,EYES,TAILS,WINGS,HORNS,HATS,BACKS,NECKS,EARS,MARKS,PLANS};

// Builds change the measures, so the same animal comes chubby, long, tall or small.
export const BUILDS={ classic:{}, chubby:{cw:1.2,ch:1.08,cd:1}, long:{cw:.96,ch:.94,cd:1.32}, tall:{cw:.94,ch:1.28,cd:.94}, baby:{head:1.14,cw:.84,ch:.82,cd:.8,leg:.72}, tough:{cw:1.32,ch:1.16,cd:1.06,head:.9,leg:1.1} };
export const KEYS=['animal','build','pal','mark','eyes','iris','ears','tail','horns','hat','wings','back','neck','item'];

// Where two pieces would share a spot, one gives way.
export function tidySpec(s){ const A=SPECIES[s.animal],o={...s}; let ears=!o.ears||o.ears==='own'?A.ears:o.ears,horns=!o.horns||o.horns==='own'?A.horns||'none':o.horns,hat=!o.hat||o.hat==='own'?A.hat||'none':o.hat;
  const wide=WIDE.has(hat)&&!['blooms','flower','miner'].includes(hat),clash=TALL.has(horns)&&(wide||['unicorn','crystal'].includes(horns)); // the piece that was picked stays, the one the animal came with goes
  if(hat!=='none'&&clash){ if(!o.horns||o.horns==='own')horns='none'; else if(!o.hat||o.hat==='own')hat='none'; else hat='none'; }
  if(WIDE.has(hat)&&ears==='bunny')ears='lop';
  return{...A,animal:s.animal,build:o.build||'classic',pal:o.pal,mark:o.mark||'plain',eyes:o.eyes==='own'||!o.eyes?A.eyes:o.eyes,iris:o.iris,ears,tail:o.tail==='own'||!o.tail?A.tail:o.tail,horns:horns,hat,wings:o.wings==='own'||!o.wings?A.wings||'none':o.wings,back:o.back==='own'||!o.back?A.back||'none':o.back,neck:o.neck==='own'||!o.neck?A.neck||'none':o.neck,item:o.item,seed:s.seed}; }
const TOP=new Set(['cat','point','fennec','round','mouse','bunny','long','tuft','feeler','moth','roundark','leaf']);
const WIDE=new Set(['wizard','top','cowboy','miner','beanie','bobble','viking','pharaoh','pirate','propeller','mushroom','chef','headphones','icecrown','blooms','halo']);
const TALL=new Set(['unicorn','crystal','antlers','moose','goat','devil','ice','coral','cow','bull','branches','nubs']);

export function build(spec,R=11,opt={}){ const s=tidySpec(spec),A=SPECIES[spec.animal],r=rng((spec.spot??0)+'shape'); const b=new Build(R); const B=BUILDS[s.build]||{},p={...A.p}; for(const k of ['cw','ch','cd'])if(B[k])p[k]=B[k];
  if(B.leg&&p.leg)p.leg*=B.leg; const hs=B.head||1;
  const plan=PLANS[A.plan]; const DEF={quad:{w:.94,h:.72,d:.66},biped:{w:1,h:.74,d:.74},tall:{w:.66,h:.52,d:.56},bug:{w:.78,h:.6,d:.5},shell:{w:.66,h:.58,d:.5},crawl:{w:.86,h:.74,d:.62}}[A.plan]; if(hs!==1&&DEF)for(const k of ['w','h','d'])p[k]=(p[k]??DEF[k])*hs;
  const a=plan(b,p); a.plan=A.plan; a.swap=s.hat!=='none'; if(A.eyeY)a.eyeY=A.eyeY; else a.eyeY=a.h.h<.62?.64:.56; if(A.nose==='none'&&!A.eyeY)a.eyeY=.5; const hat=s.hat!=='none'&&WIDE.has(s.hat);
  // more heads
  if(A.heads){ const h=a.h,make=(x,dy,dz)=>{ b.g='neck2'; if(A.heads===1)b.path(MAIN,[[.24,a.body.y1-.12,-.2],[x,a.body.y1+.1,-.12],[x,h.y0+dy+.08,-.0]],.11,.11,{mirror:1}); b.g='head2'; const w=h.w*.9; b.M(MAIN,x-w/2,x+w/2,h.y0+dy,h.y1+dy,h.z0+dz,h.z1+dz,'soft'); const ew=Math.max(1,Math.round(.13*R))/R,y=h.y0+dy+h.h*.52; for(const q of [-.15,.15])b.M(A.heads===2||s.eyes==='glow'?GLOW:BLACK,x+q-ew/2,x+q+ew/2,y-.07,y+.09,h.z1+dz-.06,h.z1+dz+.001,'box'); b.M(MAIN,x-.13,x+.13,h.y0+dy+.02,h.y0+dy+.18,h.z1+dz-.03,h.z1+dz+.13,'box'); if(A.heads===2)b.M(BLACK,x-.06,x+.07,h.y0+dy+.12,h.y0+dy+.2,h.z1+dz+.08,h.z1+dz+.16,'box'); if(A.heads===2)for(const q of [-.17,.17])b.M(MAIN,x+q-.07,x+q+.07,h.y1+dy-.02,h.y1+dy+.14,h.z0+dz+.16,h.z0+dz+.28,'box'); else b.M(ACCENT,x-.05,x+.06,h.y1+dy-.02,h.y1+dy+.14,h.z0+dz+.1,h.z0+dz+.24,'box'); };
    if(A.heads===1){ b.g='neck2'; b.C(MAIN,.26,a.body.y0+.2,h.y0+.05,-.24,.14,'box'); make(.62,-.36,-.04); } else make(.64,-.07,-.14); }
  const put=(g,set,k)=>{ b.g=g; if(set[k])set[k](b,a,r); };
  if(A.face!==undefined){ b.g='head'; const h=a.h; b.add({k:'b',x0:(R-b.odd(h.w))/2,x1:(R+b.odd(h.w))/2,y0:b.s(h.y0),y1:b.s(h.y1),z0:b.s(h.z0),z1:b.s(h.z1),shape:SOFT,mat:A.face}); }
  if(A.headmat!==undefined){ b.paint(A.headmat,{g:['head','neck']},q=>q.C(0,4,-1,9,-4,4)); }
  put('neck',NECKS,s.neck); put('tail',TAILS,s.tail); put('wing',WINGS,s.wings);
  if(hat&&TOP.has(s.ears)){ const h=a.h; a.h={...h,y1:h.y1-.0}; }
  b.g='ear'; if(EARS[s.ears]&&!(hat&&TOP.has(s.ears)&&s.ears!=='bunny'&&COVER.has(s.hat)))EARS[s.ears](b,a); else if(EARS[s.ears]&&['cat','point','round','roundark','long','tuft','fennec','mouse'].includes(s.ears))EARS[({roundark:'roundark2'})[s.ears]||'low'](b,a);
  put('snout',NOSES,A.nose); if(A.draw)A.draw(b,a);
  put('back',BACKS,s.back); put('horn',HORNS,s.horns); put('hat',HATS,s.hat);
  (MARKS[s.mark]||MARKS.plain)(b,a,r);
  const colors=paletteOf(s),dark=t=>lum(colors[t])<74; const G=b.raster(); drawEyes(b,G,a,{eyes:s.eyes,dark}); stitch(G); const T=tight(G);
  return{grid:T,size:T.size,colors,spec:s,R,a,from:G.lo.map((v,i)=>v+T.cut[i]),eyes:(b.eyes||[]).map(([x,y,z,w,h])=>[x-T.cut[0],y-T.cut[1],z-T.cut[2],w,h])}; }
const SOFT=(p,q,r)=>Math.abs(p)**9+Math.abs(q)**9+Math.abs(r)**9<=1;
const COVER=new Set(['wizard','cowboy','miner','beanie','bobble','viking','pharaoh','pirate','mushroom','top']);
EARS.low=(b,{h})=>{ b.M(MAIN,.48*h.w,.68*h.w,h.y1-.3,h.y1-.1,h.zc-.06,h.zc+.08,'box'); b.M(ACCENT,.52*h.w,.62*h.w,h.y1-.26,h.y1-.14,h.zc+.05,h.zc+.11,'box'); };
EARS.roundark2=(b,{h})=>b.M(DARK,.48*h.w,.68*h.w,h.y1-.3,h.y1-.1,h.zc-.06,h.zc+.08,'box');

const lum=h=>{const n=parseInt(h,16);return .3*(n>>16)+.59*((n>>8)&255)+.11*(n&255);};
const hex=n=>n.toString(16).padStart(6,'0'),mix=(a,b,t)=>{const A=parseInt(a,16),B=parseInt(b,16);let o=0;for(const s of [16,8,0])o|=Math.round(((A>>s)&255)*(1-t)+((B>>s)&255)*t)<<s;return hex(o);};
export function paletteOf(s){ const P=PALS[s.pal]||PALS.cocoa; let it=s.item; if(!it||!ITEMS[it]){ it=(SPECIES[s.animal].items||['barnred'])[0]; } const I=it==='self'?[P.c[1],P.c[2]]:ITEMS[it].c; const C=[]; C[MAIN]=P.c[0];C[LIGHT]=P.c[1];C[DARK]=P.c[2];C[ACCENT]=P.c[3];C[GLOW]=P.c[4]||'ffd84a';C[BLACK]='1d1a1c';C[SHINE]='f4f1ea';C[WHITE]='f7f3e9';C[ITEM]=I[0];C[ITEM2]=I[1];C[METAL]=P.metal||'f2b632';C[LID]=mix(P.c[0],'1d1a1c',.3);C[IRIS]=IRISES[s.iris]||IRISES.sky;C[FOOT]=P.foot||'f29a2e'; C[EYE]=lum(C[GLOW])>150?C[GLOW]:'f4f1ea'; C[MOUTH]=lum(C[SPECIES[s.animal].face??MAIN])<74?C[EYE]:C[BLACK]; if(SPECIES[s.animal].face!==undefined)C[LID]=mix(P.c[2],'f7f3e9',.25); return C; }

// Boxes ready to write: [x,y,z,w,h,d,colorIndex], x y z from 0.
export function toBoxes(m,fast){ const list=boxes(m.grid,fast),used=new Map(),colors=[]; const out=list.map(([x,y,z,w,h,d,c])=>{const k=m.colors[c]; if(!used.has(k)){used.set(k,colors.length);colors.push(k);} return[x-1,y-1,z-1,w,h,d,used.get(k)];}); return{size:m.size,colors,boxes:out}; }

// ---- options from a seed ----
export const RARITY=['common','uncommon','rare','epic','legendary'];
const SMALL={hat:['flower','party','beanie','propeller','bobble','top'],neck:['scarf','collar','bow','lei'],back:['pack','saddle']};
const RARE={hat:['wizard','cowboy','miner','viking','pirate','chef','headphones','mushroom','blooms'],horns:['goat','bull','ram','antlers','unicorn','ice','devil'],back:['spikes','plates','sail','crystals','garden','chest','jet','shell','cape'],tail:['flame','crystal','fox','plume','squirrel','spiked','club','leaf'],wings:['small','bug','leaf']};
const EPIC={wings:['feather','bat','butterfly','crystal','leaf','dragon'],horns:['devil','unicorn','ice','crystal','goat','ram','bull'],back:['crystals','sail','spikes','flames'],tail:['flame','crystal','plume','twin','arrow']};
const LEGEND={wings:['angel','dragon','crystal','flame'],hat:['kingcrown','icecrown','halo','fireball'],tail:['nine','plume','flame','crystal']};
export const FANCY=Object.keys(PALS).filter(k=>PALS[k].fancy);
export function roll(seed,lock={}){ const r=rng(seed),pickS=()=>r.pick(Object.keys(SPECIES)); const s={seed:String(seed)}; const u=r(); s.rarity=lock.rarity||(u<.34?'common':u<.6?'uncommon':u<.8?'rare':u<.94?'epic':'legendary'); const lv=RARITY.indexOf(s.rarity);
  let list=Object.keys(SPECIES).filter(k=>lv===4||!SPECIES[k].top); if(lv===4&&r.chance(.5))list=list.filter(k=>SPECIES[k].top); s.animal=lock.animal||r.pick(list); const A=SPECIES[s.animal];
  s.build=r.pick(['classic','classic','chubby','long','tall','baby','tough']); s.pal=lv<1||r.chance(lv<3?.55:.3)?r.pick(A.pals):r.pick(FANCY); s.mark=r.pick(A.marks); if(r.chance(.16+.06*lv))s.mark=r.pick(['spots','stripes','two','half','stars','cracks','fade','checks']);
  s.eyes=r.chance(.5)?'own':r.pick(['round','tall','big','happy','sleepy','wink','angry','gem','side']); if(lv>=3&&r.chance(.4))s.eyes=r.pick(['glow','gem','three','cyclops']); s.iris=r.pick(Object.keys(IRISES)); s.item=r.pick([...(A.items||[]),...Object.keys(ITEMS)].filter(k=>k!=='self')); if(A.items&&r.chance(.6))s.item=A.items[0];
  for(const k of ['ears','tail','horns','hat','wings','back','neck'])s[k]='own';
  const wear=(T,k)=>{s[k]=r.pick(T[k]);}; if(lv===1)wear(SMALL,r.pick(['hat','hat','neck','back'])); if(lv===2){wear(RARE,r.pick(Object.keys(RARE)));if(r.chance(.3))wear(SMALL,'neck');} if(lv===3){wear(EPIC,'wings');wear(EPIC,r.pick(['horns','back','tail']));if(r.chance(.35))s.hat=r.pick(['crown','wizard','viking']);} if(lv===4){wear(LEGEND,'wings');wear(LEGEND,r.pick(['hat','tail']));if(r.chance(.5))s.neck='gem';}
  s.spot=Math.floor(r()*36); for(const k in lock)if(lock[k]!==undefined)s[k]=lock[k]; return s; }

// ---- codes: a seed rolls a pet; anything changed by hand gets a code that holds every choice ----
// The lists may grow at the end, never in the middle, or old codes would change.
export const CHOICES={rarity:RARITY,animal:Object.keys(SPECIES),build:Object.keys(BUILDS),pal:Object.keys(PALS),mark:Object.keys(MARKS),eyes:['own',...Object.keys(EYES)],iris:Object.keys(IRISES),ears:['own',...Object.keys(EARS).filter(k=>!['low','roundark2'].includes(k))],tail:['own',...Object.keys(TAILS)],horns:['own',...Object.keys(HORNS)],hat:['own',...Object.keys(HATS)],wings:['own',...Object.keys(WINGS)],back:['own',...Object.keys(BACKS)],neck:['own',...Object.keys(NECKS)],item:Object.keys(ITEMS),spot:Array.from({length:36},(_,i)=>i)};
export function encode(s){ let n=1n; for(const k in CHOICES){ const i=Math.max(0,CHOICES[k].indexOf(s[k]??'own')); n=n*64n*4n+BigInt(i); } let t=''; const A='0123456789abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ'; while(n){t=A[Number(n%59n)]+t;n/=59n;} return '~'+t; }
export function decode(code){ const A='0123456789abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ'; let n=0n; for(const c of code.slice(1)){const i=A.indexOf(c);if(i<0)return null;n=n*59n+BigInt(i);} const s={},keys=Object.keys(CHOICES).reverse(); for(const k of keys){const i=Number(n%256n);n/=256n;if(i>=CHOICES[k].length)return null;s[k]=CHOICES[k][i];} if(n!==1n)return null; s.seed=code; return s; }
export const fromCode=c=>{c=c.trim();return c[0]==='~'?decode(c):c?roll(c):null;};
