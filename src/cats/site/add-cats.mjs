// Puts the Cats category into a copy of the website: node add-cats.mjs <site folder>
// Run it again after any new Studio build: it only adds what is missing, and stops if the Studio changed shape.
import fs from'node:fs';import path from'node:path';import{fileURLToPath}from'node:url';
import*as A from'./adapter.js';
const here=path.dirname(fileURLToPath(import.meta.url)),site=process.argv[2];if(!site)throw Error('Which site folder?');const S=path.join(site,'asset-studio'),at=f=>path.join(S,f),read=f=>JSON.parse(fs.readFileSync(at(f),'utf8')),write=(f,d)=>fs.writeFileSync(at(f),typeof d==='string'?d:JSON.stringify(d));
const copy=(a,b)=>fs.copyFileSync(path.join(here,'files',a),at(b));
copy('cats.js','gens/cats.js');copy('cats.code.json','gens/cats.code.json');copy('cats-code.json','code/cats.json');
const kinds=A.ids.map(A.kind);for(const k of kinds)if(fs.existsSync(path.join(here,'files',k+'.webp'))){copy(k+'.webp','pics/'+k+'.webp');copy('mini-'+k+'.webp','pics/mini/'+k+'.webp')}
// catalog
const C=read('catalog.json');C.kinds=C.kinds.filter(k=>k.pack!=='cats');C.packs.cats={bytes:fs.statSync(at('gens/cats.js')).size};
const extra={house:'moggy tabby',slender:'siamese oriental thin elegant',stocky:'british shorthair chubby round',fluffy:'maine coon norwegian forest big fur',longhair:'ragdoll persian birman angora fur',flat:'persian exotic smushed grumpy',folded:'scottish fold ears',bobtail:'manx bobtail stub',spotted:'bengal ocelot savannah leopard',hairless:'sphynx bald naked wrinkly',kitten:'baby small tiny cute kitty'};
const words='cat cats kitty feline pet animal companion realistic house home cozy bookstore cafe farm street cute real animated rigged walk walking sleep sleeping sleepy sit sitting loaf purr blink';
const alias={orange_tabby:'ginger marmalade tiger stripes striped',brown_tabby:'tiger stripes striped mackerel',gray_tabby:'grey tiger stripes striped',silver_tabby:'grey gray tiger stripes striped',tuxedo:'black and white',black_and_white:'cow patches',calico:'tortoiseshell white orange black patches',tortie:'tortoiseshell',blue_gray:'russian blue grey',seal_point:'siamese',flame_point:'red',spotted:'leopard spots',van:'turkish white',ruddy_ticked:'abyssinian'};
for(const id of A.ids){const c=JSON.stringify(A.controls(id));let i=C.controls.findIndex(x=>JSON.stringify(x)===c);if(i<0)i=C.controls.push(A.controls(id))-1;C.kinds.push({id:A.kind(id),prop:A.prop(id),name:A.CALLED[id],group:A.group,title:'{~name}',alone:true,sub:'{~sub}',words:words+' '+extra[id],themes:'pet_shop:9 farm:5 cozy:8 bookstore:6 cafe:5 street:4 living_room:4',color:['coat','dye'],main:'coat',alias:Object.fromEntries(Object.entries(alias).filter(([k])=>A.coats[k])),moves:Object.keys(A.MOVES),pack:'cats',controls:i,pics:12,ready:true})}
// "cat" used to mean pet food, monsters and the block pets, for want of real cats
const I=C.themes.items;I.pets.also=I.pets.also.split(', ').filter(w=>!['cat','cats','kitten'].includes(w)).join(', ');if(!I.pets.kinds.includes('@Cats'))I.pets.kinds+=' @Cats:10';I.cats={also:'cat, kitten, kittens, kitty, kitties, feline, felines',own:'cat',strict:true,say:'cat',kinds:'@Cats:10',narrow:['black cat','orange tabby cat','kitten']};
I['orange cat']={also:'orange cats, ginger cat, ginger cats',hidden:true,strict:true,say:'cat',kinds:A.ids.map(i=>A.kind(i)+(i==='house'?':10':i==='kitten'?':9':':8')+'[coat=orange_tabby]').join(' ')};
write('catalog.json',C);
// the twelve ready designs of each breed, and how many triangles they have
const K=read('stock.json'),W=read('weights.json'),mine=path.join(here,'files','weights.json');if(fs.existsSync(mine))Object.assign(W,JSON.parse(fs.readFileSync(mine)));for(const id of A.ids){const keys=[...A.controls(id).flatMap(g=>g.items.map(i=>i.id)),'~name','~sub'],rows=[];for(let n=0;n<12;n++){const q={prop:A.prop(id),seed:'r'+n};q.params=A.roll(q);rows.push([q.seed,...keys.map(k=>q.params[k])]);}K.kinds[A.kind(id)]={keys,rows}}write('stock.json',K);write('weights.json',W);
// what the search box offers
const G=read('suggest.json');{const old=new Set(G.kinds.map((k,i)=>kinds.includes(k)?i:-1));G.rows=G.rows.filter(r=>!old.has(r[1]));const idx=k=>{const i=G.kinds.indexOf(k);return i<0?G.kinds.push(k)-1:i};const cap=s=>s[0].toUpperCase()+s.slice(1),many=s=>cap(s)+'s';G.rows.push(['Cats',idx('cathouse'),0,0,3]);for(const id of A.ids)G.rows.push([many(A.CALLED[id]),idx(A.kind(id)),0,0,1]);[['Black cat','house',6],['Orange tabby cat','house',0],['Calico cat','house',2],['Tuxedo cat','house',1],['Siamese cat','slender',0]].forEach(([n,b,r])=>G.rows.push([n,idx(A.kind(b)),r,1,1]))}write('suggest.json',G);
// four small places in the Studio's own script
let T=fs.readFileSync(at('studio.js'),'utf8');const once=(a,b)=>{if(T.includes(b))return;if(T.split(a).length<2)throw Error('The Studio changed, look at this place again: '+a.slice(0,60));T=T.replaceAll(a,b)};
once('"People","Monsters","Roblox Pets"]','"People","Monsters","Cats","Roblox Pets"]');
once('"Vegetable garden","Farm crops"],"Weapons and tools"','"Vegetable garden","Farm crops","Cats"],"Weapons and tools"');
const free=[['house',0],['slender',0],['stocky',0],['fluffy',0],['longhair',1],['flat',1],['folded',0],['spotted',0],['hairless',1],['kitten',2]].map(([b,r])=>`"${A.kind(b)}:r${r}"`).join();
once('groups:{Rooms:["roomlivingroom:r9"',`groups:{Cats:[${free}],Rooms:["roomlivingroom:r9"`);
once('r.pack==="roblox-pets"?"everything&type=roblox-pets":$t(r.name)','r.pack==="roblox-pets"||r.pack==="cats"?"everything&type="+r.pack:$t(r.name)');
fs.writeFileSync(at('studio.js'),T);console.log('Cats are in:',kinds.length,'breeds,',C.kinds.length,'kinds in all, pack',Math.round(C.packs.cats.bytes/1024),'KB');
