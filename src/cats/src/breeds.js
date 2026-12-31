// Which cats there are: the build of each breed, and how a random one is put together.
import{COATS,PLAY,EYES}from'./coat.js';
const NAT=Object.keys(COATS);
export const BREEDS={
 house:{name:'House',B:{}},
 slender:{name:'Slender',B:{bulk:.8,leg:1.16,head:.9,face:.8,muzzle:1.3,ear:1.36,tail:1.18,tailFat:.78,slant:.42,eye:.95},coats:['siamese','siamese','lilacpoint','chocolate','ticked','black','blue','flame']},
 stocky:{name:'Stocky',B:{bulk:1.28,leg:.8,head:1.18,face:1.2,muzzle:.7,ear:.8,tail:.86,tailFat:1.3,slant:.12,eye:.98},coats:['blue','blue','gray','silver','cream','black','tuxedo','orange']},
 fluffy:{name:'Fluffy',B:{size:1.24,bulk:1.12,leg:1.04,head:1.0,face:1.04,muzzle:1.25,ear:1.18,tail:1.12,tailFat:1.3,fluff:1},coats:['brown','brown','silver','orange','smoke','calico','gray','tortie']},
 longhair:{name:'Long hair',B:{bulk:1.02,leg:.96,face:1.02,muzzle:.95,ear:.95,tailFat:1.15,fluff:.72,eye:1.04},coats:['lilacpoint','siamese','flame','cream','white','cow','smoke','tortie']},
 flat:{name:'Flat face',B:{bulk:1.18,leg:.76,head:1.16,face:1.18,muzzle:-1.7,ear:.64,tail:.72,tailFat:1.35,fluff:.88,dome:.8,eye:1.14,slant:.06},coats:['white','cream','smoke','blue','orange','calico','lilacpoint']},
 folded:{name:'Folded',B:{bulk:1.1,leg:.88,head:1.1,face:1.14,muzzle:.62,ear:.82,fold:1,tail:.92,tailFat:1.15,eye:1.14,slant:.08},coats:['gray','silver','blue','cream','calico','tuxedo','orange']},
 bobtail:{name:'Short tail',B:{bulk:1.04,leg:1.04,head:1.03,face:1.06,tail:.2,tailFat:1.5,ear:1},coats:['calico','calico','van','cow','brown','orange','tortie']},
 spotted:{name:'Spotted',B:{size:1.08,bulk:.98,leg:1.1,head:.92,face:.94,muzzle:1.2,ear:.92,tail:1.02,tailFat:1.22},coats:['bengal','bengal','bengal','ticked','silver']},
 hairless:{name:'Hairless',B:{bulk:.84,leg:1.06,head:.92,face:.9,muzzle:1.08,ear:1.5,tail:1.05,tailFat:.62,slant:.36,eye:1.1},bare:1,coats:['white','cream','cow','blue','black','siamese','calico','tuxedo']},
 kitten:{name:'Kitten',B:{size:.55,bulk:.92,leg:.76,head:1.4,face:1.0,muzzle:.5,ear:1.0,tail:.62,tailFat:.95,eye:1.2,slant:.14},coats:NAT},
};
export const COLLARS={none:'None',band:'Band',bell:'Bell',tag:'Tag',bow:'Bow',bandana:'Bandana'};
export const COLLAR_COLORS=['#c23b3b','#2f6fb8','#2f8f5b','#e2b13c','#7a4fb0','#e87fae','#26282d','#f1ede4'];
export const CHARMS={bell:'#e2b13c',tag:'#e2b13c'};
/* spec: {breed, coat, eyes, white, collar, collarColor, seed, size, mix:{bulk,leg,head,ear,tail,fluff}} -> everything the maker needs */
export function design(s){const b=BREEDS[s.breed]||BREEDS.house,c0=COATS[s.coat]||PLAY[s.coat]||COATS[b.coats?.[0]]||COATS.orange;const B={size:1,...b.B},m=s.mix||{};for(const k of['bulk','leg','head','ear','tail','size','eye'])if(m[k])B[k]=(B[k]??1)*m[k];if(m.fluff!=null)B.fluff=m.fluff;
 const C={...c0};if(s.eyes)C.eyes=s.eyes;if(s.white!=null)C.white=s.white;if(b.bare){C.bare=1;if(C.pattern==='ticked')C.pattern='none';C.skinTint=.38}C.collarColor=s.collarColor||COLLAR_COLORS[0];C.charm=CHARMS[s.collar]||C.collarColor;return{B,C,collar:s.collar||'none',seed:s.seed??1}}
export const rng=s=>{let a=(s*2654435761)>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
export function randomCat(seed,play=false,lock={}){const r=rng(seed+11),pick=a=>a[Math.floor(r()*a.length)],near=(k)=>1+(r()+r()-1)*k;const breed=lock.breed||pick(Object.keys(BREEDS)),b=BREEDS[breed];const own=r()<.6&&b.coats;let coat=play?pick(Object.keys(PLAY)):own?pick(b.coats):pick(NAT);const r1=r(),r2=r(),r3=r(),r4=r(),r5=r(),r6=r(),ec=Object.keys(EYES);
 const c=COATS[coat]||PLAY[coat],pointed=!!c.point;let eyes=null;if(r1<.45)eyes=play?ec[Math.floor(r2*ec.length)]:pointed?'blue':['green','yellow','copper','hazel','teal','blue'][Math.floor(r2*(c.white>=3||coat==='white'?6:4))];if(!pointed&&r3<(c.white>=3||coat==='white'?.3:.03))eyes='odd';
 let white=null;if(!pointed&&c.white<3&&r4<.4)white=Math.floor(r5*4);const collar=r6<.5?pick(['band','bell','tag','bow','bandana','bell']):'none';
 return{breed,coat,eyes,white,collar,collarColor:pick(COLLAR_COLORS),seed:1+Math.floor(r()*9999),mix:{bulk:near(.1),leg:near(.07),head:near(.06),ear:near(.14),tail:near(.16),size:near(.08)},...lock}}
