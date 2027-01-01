/* Canonical Pack Shack commercial code verifier and shared monthly activation.
   These two catalogs require the commercial license for every download. They
   never start or honor a PWA trial; the existing Avatar Maker is unchanged. */
import {$,text} from './generated-catalog.mjs';
const KEY='grug.packshack.license.v1',HOUR=3600000;
const read=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}};
const started=Date.now(),tick=performance.now(),now=()=>Math.max(Date.now(),started+performance.now()-tick);
let verifierPromise;
function script(src){return new Promise((resolve,reject)=>{const t=document.createElement('script');t.src='/static/pack-shack/'+src;t.onload=resolve;t.onerror=()=>reject(Error('License check unavailable'));document.head.append(t)})}
async function verifier(){return verifierPromise??=(async()=>{if(typeof PackCodes==='undefined')await script('codes.js');if(typeof LICENSE==='undefined')await script('license-table.js');if(!PackCodes.jam)await script('jam-codes.js').catch(()=>{});return {codes:PackCodes,table:atob(LICENSE.table),first:LICENSE.first}})().catch(e=>{verifierPromise=null;throw e})}
export async function access(){
 const saved=read(KEY),time=now();
 if(saved?.code&&typeof saved.code==='string'&&Number.isInteger(saved.hour)){
  try{const v=await verifier(),age=Math.floor(time/HOUR)-saved.hour;if(age>=-1&&(age<720||v.codes.jam?.is(saved.code))&&v.codes.match(saved.code,v.table,v.first,saved.hour))return 'licensed'}catch{}
 }
 return null;
}
export async function unlock(code){
 const v=await verifier(),hour=v.codes.find(code,v.table,v.first,Date.now());if(!hour)return false;
 try{localStorage.setItem(KEY,JSON.stringify({code:v.codes.clean(code),hour}))}catch{return false}
 return (await access())==='licensed'
}

/* a jam kit code has its own license (src/jam-kit): what goes in a zip with its downloads, { name: bytes }, or null for a paid license */
export async function jamFiles(){if(!String(read(KEY)?.code).startsWith('JAM'))return null;await verifier();const jam=PackCodes.jam;return {'LICENSE.md':new TextEncoder().encode(await jam.readme('')),[jam.image]:await jam.credit()}}

let lockDialog=null;
export async function refreshLicense(){const v=await access(),b=$('#gcLicense');if(b)text(b,v==='licensed'?'Licensed':'License');return v}
// Reuse the already-painted catalog preview. Never generate or upload a new asset
// to show the invitation, and never include a license code in the checkout URL.
const purchase='https://polysw.itch.io/pack-shack-license/purchase';
let styling;
function invitationStyle(){
 if(styling)return styling;
 styling=new Promise(resolve=>{
  const link=document.createElement('link');
  link.rel='stylesheet';link.href=new URL('./catalog-license.css',import.meta.url).href;
  link.onload=resolve;
  link.onerror=()=>{link.remove();styling=null;resolve()};
  document.head.append(link);
 });
 return styling;
}
function invitationArt(group,card){
 const roblox='/roblox-classic-clothing/pics/kind-',skins='/minecraft-skins/pics/';
 const minecraft=document.body.dataset.catalog==='skins';
 const tiles=minecraft?
  [roblox+'back',skins+'style-medieval',skins+'mode-singles',skins+'style-street',roblox+'eyewear']:
  [skins+'style-street',roblox+'shirt',roblox+'back',roblox+'eyewear',skins+'style-medieval'];
 const source=card?.querySelector('.gc-tile canvas')||document.querySelector('#gcDeck:not([hidden]) .gc-deck-media canvas');
 tiles.forEach((name,index)=>{
  let node;
  if(index===2&&source?.width>4&&source.clientWidth){
   node=document.createElement('canvas');node.width=node.height=208;
   const f=Math.min(node.width/source.width,node.height/source.height);
   const w=f*source.width,h=f*source.height;
   node.getContext('2d').drawImage(source,(208-w)/2,(208-h)/2,w,h);
  }else{
   node=new Image(96,96);node.alt='';node.src=name+'.webp';
  }
  group.append(node);
 });
}
export async function licenseDialog(){
 if(lockDialog?.open)return;
 const origin=document.activeElement;
 const card=origin?.closest('.gc-card')||document.querySelector('.gc-card:has(.gc-download:disabled)');
 const back=origin&&origin!==document.body?origin:card?.querySelector('.gc-download');
 const [state]=await Promise.all([access(),invitationStyle()]);
 if(lockDialog?.open)return;
 const d=document.createElement('dialog');lockDialog=d;
 d.className='gc-dialog gc-invite';
 d.setAttribute('aria-labelledby','gcInviteTitle');
 d.setAttribute('aria-describedby','gcInviteIntro');
 d.innerHTML=`
  <div class="gci-art" aria-hidden="true"></div>
  <div class="gci-main">
   <h2 id="gcInviteTitle">Unlock the Grug library</h2>
   <p id="gcInviteIntro">Pay once for unlimited catalog downloads. Use them in games and videos, free or paid. You can’t resell or share the files.</p>
   <form novalidate>
    <label for="gcInviteCode">Already have a commercial license?</label>
    <div class="gci-field">
     <input id="gcInviteCode" type="text" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="Paste your code" aria-describedby="gcInviteStatus gcInviteHelp" required>
     <button type="submit">Unlock</button>
    </div>
   </form>
   <p id="gcInviteStatus" role="status" aria-live="polite"></p>
   <div class="gci-actions">
    <a href="${purchase}" target="_blank" rel="noopener noreferrer" aria-description="Commercial license in USD. Opens itch.io in a new tab.">Get license · $40<svg width="17" height="17" viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 15 15 5M5 5h10v10"/></svg></a>
    <button type="button" data-browse>Continue browsing</button>
   </div>
   <p id="gcInviteHelp">After purchase, open <b>Pack-Shack-License-Key.html</b> and paste its current code here. Refresh access free every 30 days with the same file.</p>
  </div>`;
 invitationArt($('.gci-art',d),card);
 const form=$('form',d),input=$('input',d),submit=$('[type=submit]',d),status=$('#gcInviteStatus',d),browse=$('[data-browse]',d);
 function active(){
  d.dataset.active='true';
  form.hidden=true;$('a',d).hidden=true;
  text($('h2',d),'Your library is unlocked');
  const jam=String(read(KEY)?.code).startsWith('JAM');
  text($('#gcInviteIntro',d),jam?'Your jam kit is active on this browser. '+(globalThis.PackCodes?.jam?.terms||''):'Your commercial license is active on this browser. Use the files in games and videos, free or paid. You can’t resell or share them.');
  text(status,'');text($('#gcInviteHelp',d),jam?'Your jam game can keep what you download. Anything else you make needs the $40 license.':'When access expires, use a fresh code from your key file. There’s no extra charge.');
  if(d.open)browse.focus({preventScroll:true});
 }
 function issue(message){
  input.setAttribute('aria-invalid','true');text(status,message);input.focus();
 }
 if(state==='licensed')active();
 input.oninput=()=>{input.removeAttribute('aria-invalid');text(status,'')};
 form.onsubmit=async event=>{
  event.preventDefault();
  if(submit.disabled)return;
  if(!input.value.trim())return issue('Paste the current code from your license key file.');
  submit.disabled=true;input.readOnly=true;
  try{
   if(await unlock(input.value.trim())){
    input.value='';refreshLicense();
    if(d.open)active();
   }else if(d.open)issue(PackCodes.why?.(input.value)||'That code didn’t work. Open your key file and copy the latest code.');
  }catch{
   if(d.open)text(status,'Couldn’t check the license. Reconnect and try again.');
  }finally{submit.disabled=false;input.readOnly=false}
 };
 browse.onclick=()=>d.close();
 d.addEventListener('close',()=>{
  if(lockDialog===d)lockDialog=null;
  d.remove();
  if(back?.isConnected&&!back.disabled)back.focus({preventScroll:true});
  document.dispatchEvent(new Event('catalog-dialog-close'));
 },{once:true});
 // Let mobile visitors choose the field before showing the on-screen keyboard.
 (state==='licensed'||matchMedia('(pointer:coarse)').matches?browse:input).autofocus=true;
 document.body.append(d);d.showModal();
}
export async function requireCatalogLicense(){if(await access()==='licensed')return true;await refreshLicense();await licenseDialog();return false}
export function installCatalogLicense(){const b=$('#gcLicense');if(b)b.onclick=licenseDialog;refreshLicense();addEventListener('storage',e=>{if(e.key===KEY||e.key===null)refreshLicense()});addEventListener('focus',refreshLicense);document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshLicense()});const timer=setInterval(()=>{if(!document.hidden)refreshLicense()},60000);addEventListener('pagehide',()=>clearInterval(timer),{once:true})}
