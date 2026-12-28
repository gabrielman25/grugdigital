// Read only the visible fabric from a public catalog render. Camera measured
// by Grug for /roblox-to-minecraft/convert/studio.js (RBX), in studs, +Z front.
// No Minecraft skin, flat asset template or private asset request is involved.
// We sample the original 420px bitmap onto the Avatar Maker's Classic UVs at
// twice template density so even the near sleeve keeps its captured detail.
const W=585,H=559,N=420;
const torso={F:[231,74,128,128],B:[427,74,128,128],R:[165,74,64,128],L:[361,74,64,128],U:[231,8,128,64],D:[231,204,128,64]};
const right={F:[217,355,64,128],B:[85,355,64,128],R:[151,355,64,128],L:[19,355,64,128],U:[217,289,64,64],D:[217,485,64,64]};
const left={F:[308,355,64,128],B:[440,355,64,128],R:[506,355,64,128],L:[374,355,64,128],U:[308,289,64,64],D:[308,485,64,64]};
export const regions={head:'Head',torso:'Torso',rightArm:'Right arm',leftArm:'Left arm',rightLeg:'Right leg',leftLeg:'Left leg'};
export const tones=(skin,values)=>Object.fromEntries(Object.keys(regions).map(k=>[k,valid(values?.[k])?values[k].toLowerCase():skin]));
function valid(s){ return typeof s==='string' && /^#[0-9a-f]{6}$/i.test(s) }
function canvas(w=W,h=H) {const c=document.createElement('canvas');c.width=w;c.height=h;return c}
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
function project(x,y,z) {
  x-=2.749458;y-=3.272753;z-=5.708434;
  const k=-362.783/(.39062*x+.435716*y+.810905*z);
  return [212.811+k*(.900906*x+.000075*y-.434014*z),223.954-k*(-.189168*x+.900084*y-.39251*z)];
}
let neutral;
async function picture(url,signal) {
  const r=await fetch(url,{credentials:'omit',referrerPolicy:'no-referrer',redirect:'error',cache:'no-store',signal});
  if (!r.ok || Number(r.headers.get('content-length'))>2e6) throw Error('No picture');
  const blob=await r.blob();
  if (!blob.size||blob.size>2e6) throw Error('Invalid picture');
  const b=await createImageBitmap(blob);
  try {
    if (b.width!==N || b.height!==N) throw Error('Unexpected crop');
    const x=canvas(N,N).getContext('2d',{willReadFrequently:true});x.drawImage(b,0,0);
    return x.getImageData(0,0,N,N).data;
  } finally { b.close() }
}
// Estimate bare pixels against the same bare reference used by the converter.
// Reject blank, shifted or moderated thumbnails before replacing a garment.
function cloth(d,ref,shirt) {
  let overlap=0,total=0;
  const delta=new Uint8Array(N*N),mask=new Uint8Array(N*N);
  for (let i=0;i<delta.length;i++) {
    const j=i*4, a=d[j+3]>128,b=ref[j+3]>128;
    if (a||b)total++;
    if (!a||!b) continue;
    overlap++;
    delta[i]=Math.max(Math.abs(d[j]-ref[j]),Math.abs(d[j+1]-ref[j+1]),Math.abs(d[j+2]-ref[j+2]));
  }
  if (overlap<total*.94||overlap<30000) throw Error('Unexpected catalog view');
  const noise=[];
  const [x0,x1,y0,y1]=shirt?[168,193,267,302]:[112,138,150,213];
  for(let y=y0;y<y1;y+=2)for(let x=x0;x<x1;x+=2)noise.push(delta[y*N+x]);
  const limit=clamp(noise.sort((a,b)=>a-b)[Math.floor(.75*noise.length)]*2+4,4,20);
  for(let y=2;y<N-2;y++)for(let x=2;x<N-2;x++){
    const i=y*N+x;
    if (d[i*4+3]<160 || ref[i*4+3]<160)continue;
    if (delta[i]>limit*1.5) {mask[i]=1;continue}
    let sum=0;
    for(let j=-2;j<=2;j++)for(let k=-2;k<=2;k++)sum+=delta[i+N*j+k];
    if(sum>limit*25 && delta[i]>2)mask[i]=1;
  }
  return mask;
}
export function recover(d,ref,slot) {
  const shirt=slot==='shirt',mask=cloth(d,ref,shirt);
  const pic=canvas(W*2,H*2),ctx=pic.getContext('2d');
  let count=0;
  function panel(rect,face,at) {
    const [x,y,w,h]=rect[face].map(v=>v*2),image=ctx.createImageData(w,h),out=image.data;
    for (let row=0;row<h;row++) for(let col=0;col<w;col++) {
      // Use a small edge gutter. Beyond the rounded bevels the camera can
      // see another part of the mannequin. Never sample that neighbour.
      const [X,Y]=at((col+.5)/w,(row+.5)/h);
      const sx=X-.5,sy=Y-.5,ix=Math.floor(sx),iy=Math.floor(sy),dx=sx-ix,dy=sy-iy;
      const b=iy*N+ix,k=(row*w+col)*4;
      let red=0,green=0,blue=0,alpha=0;
      for(let a=0;a<4;a++){
        const i=b+(a&1)+(a>1?N:0);
        if (!mask[i]) continue;
        const f=(a&1?dx:1-dx)*(a>1?dy:1-dy);
        red+=d[i*4]*f;green+=d[i*4+1]*f;blue+=d[i*4+2]*f;alpha+=f;
      }
      if(alpha>.01){
        out[k]=red/alpha;out[k+1]=green/alpha;out[k+2]=blue/alpha;out[k+3]=alpha*255;
        if (face==='F')count++;
      }
    }
    ctx.putImageData(image,x,y);
    return image;
  }
  function part(r,x,y,w,outer=false) {
    const edge=(q,len,cut=.069)=>clamp(q*len,cut,len-cut);
    const f=panel(r,'F',(u,v)=>project(x+edge(u,w),y+2-edge(v,2),.5));
    const fx=r.F[0]*2,fy=r.F[1]*2,fw=f.width,fh=f.height;
    function fill(face,ox,oy,sw,sh) {
      ctx.drawImage(pic,fx+ox,fy+oy,sw,sh,...r[face].map(i=>i*2));
    }
    // The exposed outer arm and leg have an actual side strip. The upper
    // arm faces are visible as well. The inside faces and backs are hidden.
    if (outer) panel(r,'L',(u,v)=>project(x+w,y+2-edge(v,2,.1),.5-edge(u,1,.16)));
    else fill('L',fw-9,0,4,fh);
    fill('R',5,0,4,fh);
    if(shirt&&r!==torso)panel(r,'U',(u,v)=>project(x+edge(u,1,.12),2,-.5+edge(v,1,.18)));
    else fill('U',0,5,fw,3);
    fill('D',0,fh-8,fw,3);
    // Carry the nearest seam colours round the back. Do not duplicate front
    // graphics or lettering onto a side that we have no evidence for.
    const back=ctx.createImageData(fw,fh),D=back.data;
    for(let j=0;j<fh;j++){
      for (let i=0;i<fw;i++){
        const t=i/(fw-1);
        for(let c=0;c<4;c++) D[(j*fw+i)*4+c]=f.data[(j*fw+fw-8)*4+c]*(1-t)+f.data[(j*fw+7)*4+c]*t;
      }
    }
    ctx.putImageData(back,r.B[0]*2,r.B[1]*2);
  }
  part(torso,-1,0,2);
  part(right,shirt?-2:-1,shirt?0:-2,1);
  part(left,shirt?1:0,shirt?0:-2,1,true);
  if (count<112) throw Error('No visible garment');
  return pic;
}
export async function lookup(name,signal) {
  const res=await fetch('/api/avatar-clothes',{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',
    cache:'no-store',redirect:'error',signal,headers:{'content-type':'application/json','x-grug-avatar':'1'},body:JSON.stringify(name)});
  if(!res.ok) throw Error('Lookup unavailable');
  const data=await res.json();
  if(data.error==='notfound')return {notfound:true};
  const out={parts:{},colors:{},missing:!!data.missing};
  for(const k of Object.keys(regions))if(valid(data.body?.[k]))out.colors[k]=data.body[k].toLowerCase();
  await Promise.all(['shirt','pants'].map(async slot=>{
    const item=Array.isArray(data.items)&&data.items.find(q=>q?.type=== (slot==='shirt'?'Shirt':'Pants'));
    if(!item)return;
    try {
      if(typeof item.thumb!=='string'||item.thumb.length>1024||!/^https:\/\/tr\.rbxcdn\.com\/[A-Za-z0-9_.\/-]+$/.test(item.thumb))throw Error('Bad source');
      const [image,ref]=await Promise.all([picture(item.thumb,signal),
        neutral??=(picture('/agents/minecraft/roblox-mannequin.png',signal).catch(e=>{neutral=null;throw e}))]);
      const c=recover(image,ref,slot);
      out.parts[slot]={name:'Roblox '+slot,imported:slot,atlas:c.toDataURL()};
    } catch {out.missing=true}
  }));
  return out;
}
// Projects contain only the extracted transparent garment panels. Keep the
// standard 585×559 raw PNGs for older apps and the double-density map for this one.
export function readLayer(o,slot) {
  if (o?.empty===slot) return {name:'No '+slot,empty:slot};
  if(o?.imported!==slot || typeof o.atlas!=='string'||o.atlas.length>4e6||
      !o.atlas.startsWith('data:image/png;base64,'))return;
  try{
    const head=atob(o.atlas.slice(22,54)),n=i=>head.charCodeAt(i)*256+head.charCodeAt(i+1);
    if(head.slice(1,4)==='PNG' && !n(16)&&!n(20)&&n(18)===2*W&&n(22)===2*H)
      return {name:'Roblox '+slot,imported:slot,atlas:o.atlas};
  }catch{}
}
export async function layer(d) {
  const out={shirt:canvas(),pants:canvas()};
  if(!d.imported)return out;
  const raw=Uint8Array.from(atob(d.atlas.slice(22)),s=>s.charCodeAt(0));
  const img=await createImageBitmap(new Blob([raw],{type:'image/png'}));
  try{
    const large=canvas(W*2,H*2),c=out[d.imported],x=c.getContext('2d');
    large.getContext('2d').drawImage(img,0,0);c.grugDetail=large;
    x.drawImage(large,0,0,W,H);
  }finally{img.close()}
  return out;
}
// Composite non-destructively, using the original Creator's garment occlusion
// rules and UV padding. Raw, editable clothing files never include skin colour.
export function tailored(suit,r,top,bottom){
  if(!r.regions&&!suit.shirt.grugDetail&&!suit.pants.grugDetail)return;
  const colors=tones(r.skin,r.regions),scale=(suit.shirt.grugDetail||suit.pants.grugDetail)?2:1;
  const upper=canvas(W*scale,H*scale),legs=canvas(W*scale,H*scale);
  function region(dst,rect,key,draw,trim=false){
    const g=dst.getContext('2d');g.fillStyle=colors[key];
    for(const [face,uv] of Object.entries(rect)){
      const [x,y,w,h]=uv.map(v=>v*scale);
      g.fillRect(x,y,w,h);
      for(const layer of draw){
        const src=layer.grugDetail||layer;
        const k=src.width/W;
        g.drawImage(src,...uv.map(u=>u*k),x,y,w,h);
      }
      if(trim&&face!=='D')g.fillRect(x,y,w,h-(face==='U'?0:24*scale));
      g.drawImage(dst,x,y,1,h,x-scale,y,scale,h);
      g.drawImage(dst,x+w-1,y,1,h,x+w,y,scale,h);
      g.drawImage(dst,x-scale,y,w+scale*2,1,x-scale,y-scale,w+scale*2,scale);
      g.drawImage(dst,x-scale,y+h-1,w+scale*2,1,x-scale,y+h,w+scale*2,scale);
    }
  }
  region(upper,torso,'torso',[suit.pants,suit.shirt]);
  for(const [side,rect] of [['right',right],['left',left]]){
    region(upper,rect,side+'Arm',top?[]:[suit.shirt]);
    region(legs,rect,side+'Leg',[suit.pants],['Shorts','SportShorts','Skirt'].includes(bottom?.name));
  }
  return {upper,legs};
}
// No form field has a name: submitting without JavaScript cannot place an
// account in a query string. Clear the text at both success and file changes.
export function mountLookup({read,edit,apply,revision}) {
  const form=document.getElementById('mkLookup'), input=document.getElementById('mkUsername'),
    send=document.getElementById('mkImport'), note=document.getElementById('mkImportNote');
  const say=message=>{note.textContent=message;note.hidden=!message};
  let inflight;
  function stop(){
    inflight?.abort();inflight=null;
    send.textContent='Import';form.removeAttribute('aria-busy');
  }
  function reset(){stop();input.value='';say('')}
  form.onsubmit=async e=>{
    e.preventDefault();
    if(inflight){stop();say('Import canceled.');return}
    if(!edit())return;
    const name=input.value.trim();
    if(!/^[a-z0-9_]{3,20}$/i.test(name)){
      input.focus();say('Use a Roblox username, with 3–20 letters, numbers or underscores.');return;
    }
    if(!navigator.onLine){say('Connect to import. You can still edit your avatar offline.');return}
    const avatar=read(),rev=revision(),controller=inflight=new AbortController();
    const timer=setTimeout(()=>controller.abort(),26000);
    send.textContent='Cancel';form.setAttribute('aria-busy','true');say('Checking public clothes and body colors…');
    try{
      const r=await lookup(name,controller.signal);
      if(inflight!==controller)return;
      if(controller.signal.aborted)throw Error('Timeout');
      if(r.notfound){say('Username not found. Check the spelling.');return}
      if(read()!==avatar||revision()!==rev||input.value.trim()!==name||!edit()){
        say('Your look changed. Import again to apply the outfit.');return;
      }
      const applied=Object.keys(r.parts).sort().reverse(),n=Object.keys(r.colors).length;
      if (n) applied.push(n===6?'body colors':n+' body color'+(n===1?'':'s'));
      if (!applied.length){say(r.missing?'The public clothing pictures are unavailable.':'No classic clothes or colors found.');return}
      apply(r);
      input.value='';
      if(document.activeElement===input)send.focus({preventScroll:true});
      const message='Imported '+applied.join(', ')+'.';
      const wear=read().top||read().bottom;
      say(message+(r.missing?' Some pictures were unavailable.':!Object.keys(r.parts).length?' No classic clothing found.':'')+
        (wear?' 3D wear is still on.':'')+(Object.keys(r.parts).length?' Hidden fabric is estimated.':''));
    }catch{
      if(inflight===controller)say('Couldn’t load that outfit. Check your connection and try again.');
    }finally{
      clearTimeout(timer);if(inflight===controller)stop();
    }
  };
  input.oninput=()=>{if(inflight)stop();say('')};
  addEventListener('pagehide',reset);
  addEventListener('am-access',e=>{if(!e.detail.allowed)reset()});
  return {reset,clear:()=>{if(!inflight)say('')}};
}
