/* Canonical Pack Shack commercial code verifier and shared monthly activation.
   These two catalogs require the commercial license for every download. They
   never start or honor a PWA trial; the existing Avatar Maker is unchanged. */
import {$,text,dialog} from './generated-catalog.mjs';
const KEY='grug.packshack.license.v1',HOUR=3600000;
const read=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}};
const started=Date.now(),tick=performance.now(),now=()=>Math.max(Date.now(),started+performance.now()-tick);
let verifierPromise;
function script(src){return new Promise((resolve,reject)=>{const t=document.createElement('script');t.src='/static/pack-shack/'+src;t.onload=resolve;t.onerror=()=>reject(Error('License check unavailable'));document.head.append(t)})}
async function verifier(){return verifierPromise??=(async()=>{if(typeof PackCodes==='undefined')await script('codes.js');if(typeof LICENSE==='undefined')await script('license-table.js');return {codes:PackCodes,table:atob(LICENSE.table),first:LICENSE.first}})().catch(e=>{verifierPromise=null;throw e})}
export async function access(){
 const saved=read(KEY),time=now();
 if(saved?.code&&typeof saved.code==='string'&&Number.isInteger(saved.hour)){
  try{const v=await verifier(),age=Math.floor(time/HOUR)-saved.hour;if(age>=-1&&age<720&&v.codes.match(saved.code,v.table,v.first,saved.hour))return 'licensed'}catch{}
 }
 return null;
}
export async function unlock(code){
 const v=await verifier(),hour=v.codes.find(code,v.table,v.first,Date.now());if(!hour)return false;
 try{localStorage.setItem(KEY,JSON.stringify({code:v.codes.clean(code),hour}))}catch{return false}
 return (await access())==='licensed'
}

let lockDialog=null;
export async function refreshLicense(){const v=await access(),b=$('#gcLicense');if(b)text(b,v==='licensed'?'Licensed':'License');return v}
export async function licenseDialog(){
 if(lockDialog?.open)return;
 const {d,body}=dialog('Commercial license required','gc-license');lockDialog=d;
 body.innerHTML='<p>Browse freely. PNG and ZIP downloads require an active Grug Digital commercial license. A code activated elsewhere on Grug Digital works here too.</p><form><input autocomplete="off" spellcheck="false" placeholder="GRUG-XXXX-XXXX-XXXX" aria-label="Commercial license code" required><button class="g-btn g-btn--primary" type="submit">Unlock</button></form><p class="gc-feedback" role="status"></p><p><a href="https://polysw.itch.io/pack-shack-license" target="_blank" rel="noopener">Get the Grug commercial license</a> · <a href="/pack-shack/finish/">Existing license checkout</a></p>';
 const form=$('form',body),field=$('input',body),status=$('.gc-feedback',body),state=await access();if(!d.open)return;
 if(state==='licensed'){text(status,'Commercial license active. Your code works across Grug Digital for 30 days.');form.hidden=true}
 form.onsubmit=async e=>{e.preventDefault();const b=$('button[type=submit]',body);b.disabled=true;try{if(await unlock(field.value.trim())){field.value='';text(status,'License active. You can download now.');form.hidden=true;refreshLicense()}else text(status,'Invalid or expired code. Open your Grug key file and paste its current code.')}catch{ text(status,'License check unavailable. Reconnect and try again.')}finally{b.disabled=false}};
}
export async function requireCatalogLicense(){if(await access()==='licensed')return true;await refreshLicense();await licenseDialog();return false}
export function installCatalogLicense(){const b=$('#gcLicense');if(b)b.onclick=licenseDialog;refreshLicense();addEventListener('storage',e=>{if(e.key===KEY||e.key===null)refreshLicense()});addEventListener('focus',refreshLicense);document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshLicense()});const timer=setInterval(()=>{if(!document.hidden)refreshLicense()},60000);addEventListener('pagehide',()=>clearInterval(timer),{once:true})}
