import {randomOutfit} from '/skins/feed/clothes.js';
import {makeSkin,TOPS,BOTTOMS} from '/skins/feed/outfit.js';
import {render,body,poseBody} from './posed-render.mjs';
import {HAIR,HATS,SKINS} from '/skins/experimental/heads/head/index.js';
const styleName={street:'Streetwear',medieval:'Fantasy',military:'Military'};
const colors={red:'#c22f35',orange:'#f4622b',yellow:'#f8d12f',lime:'#97e02c',green:'#2fa04c',teal:'#20b2a0',blue:'#2f6fe0',purple:'#5a2be0',pink:'#ee3f86',brown:'#7a4e2e',cream:'#f2f0ea',black:'#26262c'};
const title=(o)=>TOPS[o.top.kind]?.name||o.top.kind;
const settings=(seed,set,from,keep)=>randomOutfit(String(seed),{set,from,keep});
const data=(o,size=64,slim=false)=>makeSkin(o,{size,slim}).rgba();
const picture=(rgba,size,slim,yaw=-.55,px=216,seed='')=>{
 const c=new OffscreenCanvas(px,px);render(c,poseBody(body(rgba,size/64,slim),seed),{yaw,pitch:.14,at:[0,-8,0],zoom:.345,dist:90,size:px});return c
};
const tintName=hex=>{if(!hex)return 'Mixed';const a=hex.match(/[0-9a-f]{2}/gi)?.map(x=>parseInt(x,16))||[0,0,0];return Object.keys(colors).reduce((best,k)=>{const b=colors[k].match(/[0-9a-f]{2}/gi).map(x=>parseInt(x,16));const d=b.reduce((z,v,i)=>z+(v-a[i])**2,0);return d<best[0]?[d,k]:best},[Infinity,'Mixed'])[1]};
const cn=t=>String(t||'').replace(/[-_]/g,' ').replace(/\b\w/g,x=>x.toUpperCase());
function info(o,seed,set){
 const kind=TOPS[o.top.kind]?.set||set||'street',name=title(o),color=tintName(o.top.C.body),hair=HAIR[o.head.hair]?.name||o.head.hair,hat=HATS[o.head.hat]?.name||o.head.hat;
 return {seed:String(seed),set:kind,o,title:cn(color)+' '+name,sub:styleName[kind]||'Skin',tag:'Skin',terms:[name,color,kind,styleName[kind],o.top.kind,BOTTOMS[o.bottom.kind]?.name,o.bottom.kind,hair,hat,o.head.hair,o.head.hat].join(' ').toLowerCase()};
}
const BG={street:['#b2bed2','#dcc3d0','#d9d0a9','#bdc8bc'],medieval:['#596e63','#71605c','#6b5a83','#b89d76'],military:['#6f8071','#777f95','#a59c84','#66717a']};
const COVERS={red:'#b9838a',orange:'#ca9a73',yellow:'#d9c79c',lime:'#a5be86',green:'#819e80',teal:'#89b5b4',blue:'#9caccb',purple:'#afa4cf',pink:'#d7a9c3',brown:'#bba195',cream:'#d6c9b6',black:'#7c8495'};
const COLOR_NAME={red:'Crimson',orange:'Ember',yellow:'Sunbeam',lime:'Lime',green:'Meadow',teal:'Lagoon',blue:'Azure',purple:'Amethyst',pink:'Rosy',brown:'Cocoa',cream:'Ivory',black:'Midnight'};
function pack(seed,set,theme='city'){
 const main=settings(seed+'-core',set),kind=TOPS[main.top.kind]?.set||set||'street',members=[];
 let name,background,themeWords='';
 if(kind==='street'&&theme==='pastel'){
  Object.assign(main.top.C,{body:'#efb8d4',p2:'#9dd7df',p3:'#f8e8b8',sleeve:'#cbbce0',rib:'#f4e2eb',ink:'#665979'});
  Object.assign(main.bottom.C,{pants:'#b4c5df',side:'#f6d9b3',p2:'#bba6d7'});
  name='Pastel Critter Pals';background='#dbc9e7';themeWords='pastel cute animals cat bunny panda fox hats';
 }else if(kind==='street'&&theme==='winter'){
  Object.assign(main.top.C,{body:'#679bbf',p2:'#eaecef',p3:'#ddb98e',sleeve:'#819fbd',rib:'#d9e7ed',ink:'#294968'});
  Object.assign(main.bottom.C,{pants:'#526980',side:'#e4edf5',p2:'#91b1c8'});
  name='Snowday Squad';background='#b8cddd';themeWords='winter snow cozy beanie scarf cold';
 }
 for(let i=0;i<4;i++){
  const o=settings(seed+'-member-'+i,kind,main,['topC','bottomC','shoesC']);
  if(name==='Pastel Critter Pals'){
   o.head.hat=['bunnyhood','kittyhood','panda','foxhood'][i];o.head.hatC=['#edb8d1','#c2c4ed','#f0e9d9','#ecc3a0'][i];o.head.hatC2='#f5e5e7';o.head.hatC3='#9dd7df';
  }else if(name==='Snowday Squad'){
   o.head.hat=['beanie','pompom','chullo','earmuffs'][i];o.head.hatC='#679bbf';o.head.hatC2='#eaecef';o.neck.neck='scarf';o.neck.clothC='#d4e7f1';o.neck.clothC2='#6b9dbd';
  }
  const member=info(o,seed+'-member-'+i,kind);if(name==='Pastel Critter Pals')member.title=['Bunny','Kitty','Panda','Fox'][i]+' '+title(o);if(name==='Snowday Squad')member.title=['Frost','Polar','Snow','Glacier'][i]+' '+title(o);members.push(member);
 }
 const color=tintName(kind==='military'?(main.top.C.camoA||main.top.C.body):main.top.C.body),family={street:'City Crew',medieval:'Adventurers',military:'Field Team'}[kind]||'Friends';
 name ||= (COLOR_NAME[color]||cn(color))+' '+family;background ||= COVERS[color]||'#a1adbd';
 return {seed,set:kind,title:name,sub:'4 matching skins · '+styleName[kind],tag:'Skin Pack',terms:[color,name,themeWords,kind,family,styleName[kind],...members.map(m=>m.terms)].join(' ').toLowerCase(),members,background,pack:true}
}
function thumbnail(row,size=64,slim=false){
 if(!row.pack){const rgba=data(row.o,size,slim),p=picture(rgba,size,slim,-.55,216,row.seed);return p.transferToImageBitmap()}
 const c=new OffscreenCanvas(360,216),g=c.getContext('2d');g.clearRect(0,0,360,216);
 // Each cover features genuine 3D renders of the four actual included skins,
 // not an image-generation service, placeholder, stock asset or fake ratings.
 const loc=[[-17,24,-.55],[63,8,-.55],[137,8,-.55],[211,24,-.55]];
 row.members.forEach((m,i)=>{const [x,y,yaw]=loc[i],p=picture(data(m.o,size,slim),size,slim,yaw,196,m.seed);g.drawImage(p,x,y,169,169)});
 return c.transferToImageBitmap()
}
self.onmessage=async({data:m})=>{
 try{
  if(m.action==='describe'){const seed=String(m.seed),set=m.set==='all'?'street':m.set;const r=m.pack?pack(seed,set,m.theme):info(settings(seed,set),seed,set);if(!r.pack)r.background=BG[r.set][Math.abs(Number(seed.replace(/\D/g,'').slice(-3))||0)%4];postMessage({id:m.id,r});return}
  if(m.action==='preview'){const r=thumbnail(m.row,m.size===128?128:64,!!m.slim);postMessage({id:m.id,r},[r]);return}
  if(m.action==='render'){const rgba=data(m.o,m.size,m.slim),c=picture(rgba,m.size,m.slim,m.yaw,m.px||320,m.seed),r=c.transferToImageBitmap();postMessage({id:m.id,r:{rgba,bitmap:r}},[rgba.buffer,r]);return}
  if(m.action==='png'){const rgba=data(m.o,m.size,m.slim);postMessage({id:m.id,r:rgba},[rgba.buffer]);return}
 }catch(e){postMessage({id:m.id,error:e.message||'Skin generation failed'})}
}
