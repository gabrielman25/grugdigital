// The six people who try the clothes on: static/wear/bodies/<name>-<shirt|pants>.glb. They come out of the Avatar Maker's own studio (its heads, hair and faces),
// bare where the 3D garment goes, with three of its moves. Run it only when the people change:
//   cd src/roblox/wear-maker && node bodies.mjs ../../../static/wear/bodies Cleo Ben        (one or two names at a time; no name: all)
// Needs playwright-core and @sparticuz/chromium, see bake.mjs.
import fs from 'fs'; import { open } from './browser.mjs';
const { HOME: H, b } = await open(), c = await b.newContext({viewport:{width:900,height:700},userAgent:'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36'}),g=await c.newPage();
g.on('pageerror',e=>console.log('ERR',e.message));
await g.addInitScript(()=>{sessionStorage.setItem('pwa-demo','1');Object.defineProperty(navigator,'userAgentData',{get:()=>undefined})});
await g.goto(H+'/avatar-maker/app.html?pwa-demo=1',{waitUntil:'domcontentloaded'});
await g.waitForFunction(()=>window.__creator&&window.GrugStudio&&window.AvatarSource&&window.buildCharacterGLB,null,{timeout:60000});
console.log('ready',g.url());

await g.evaluate(async()=>{const S=await import('/avatar-maker/creator/studio.mjs');await S.loaded;window.S=S;const {Model}=await import('/avatar-maker/creator/binary.mjs');window.Model=Model});
const people=[['Cleo','#a05f35',0,8,'#2b1b17'],['Ben','#eab892',0,6,'#6b4226'],['Yara','#cc8e69',1,15,'#1d1a1c'],['Zed','#ffcc99',0,9,'#d9a441'],['Tess','#694028',1,18,'#17120f'],['Kit','#ffcc99',0,10,'#b5442b']];
const OUT=process.argv[2];fs.mkdirSync(OUT,{recursive:true});
const only=process.argv.slice(3);
for(const [name,skin,head,hair,color] of people)for(const kind of ['shirt','pants']){
 if(only.length&&!only.includes(name))continue;
 const r=await g.evaluate(async([name,skin,head,hair,color,kind])=>{
  const K=S.Kit3D.DEF,design=p=>({line:'street',seed:'body-1',p:{...K,top:'tee',t1:'white',t2:'white',t3:'white',t4:'white',pat:'plain',wear:0,wash:.35,decals:0,pics:[],sleeve:.26,bottom:'jeans',b1:'charcoal',b2:'ink',bpat:'plain',rips:0,turnup:false,shoes:'sneakers',s1:'white',s2:'stone',s3:'white',socks:'white',hem:.3,...p}});
  const top=kind==='shirt';
  const look={rig:'R6',name:'body',skin,head,headSize:1.08,face:{illustrated:name},width:192,legacyHair:S.makeHair(hair,color),
   shirt:top?{empty:'shirt'}:design({}),pants:design({}),regions:Object.fromEntries(['head','torso','rightArm','leftArm','rightLeg','leftLeg'].map(k=>[k,skin]))};
  // the painted sleeves come off under a 3D top, the painted legs under 3D shorts: the same rule the Avatar Maker uses
  look.bottom=top?null:{name:'Shorts',p:S.Kit3D.garment('Shorts').base,i:0};
  look.top=null;
  const pre=await S.prepareLook(look,{size:256,resolution:2});
  const m=new Model(pre.raw),j=m.j;
  j.animations=(j.animations||[]).filter(a=>['Idle_Loop','Walk_Loop','Dance_Loop'].includes(a.name));
  for(const im of j.images){const raw=m.parts[im.bufferView],bmp=await createImageBitmap(new Blob([raw],{type:im.mimeType}));const c=S.canvas(bmp.width,bmp.height);c.getContext('2d').drawImage(bmp,0,0);
   // no faces on these pages (the owner's call, December 31, 2026): the skin and the hair's color square stay, the drawing goes
   if(/Face/.test(im.name)){const x=c.getContext('2d'),at=(u,v)=>`rgb(${[...x.getImageData(u,v,1,1).data].slice(0,3)})`,w=c.width,h=c.height,skin=at(w>>1,h*3>>2),hair=at(4,h-5);x.fillStyle=skin;x.fillRect(0,0,w,h);x.fillStyle=hair;x.fillRect(0,h-64,64,64);im.name='Blank'}
   const b=new Uint8Array(await(await new Promise(ok=>c.toBlob(ok,'image/webp',.92))).arrayBuffer());m.parts[im.bufferView]=b;im.mimeType='image/webp';im.name=(im.name||'')+' '+bmp.width+'x'+bmp.height}
  const u=m.finish();let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode(...u.subarray(i,i+8192));
  return {b:btoa(s),im:j.images.map(i=>i.name),n:j.nodes.map(n=>n.name),clips:j.animations.map(a=>a.name)}},[name,skin,head,hair,color,kind]);
 fs.writeFileSync(OUT+'/'+name+'-'+kind+'.glb',Buffer.from(r.b,'base64'));console.log(name,kind,r.b.length*3/4|0,JSON.stringify(r.im),JSON.stringify(r.n),r.clips.length);
}
process.exit()
