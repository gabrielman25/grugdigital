// the pack's worker: answers the Studio's messages {id, op, q, wide} with {id, r}
import*as A from'./adapter.js';
const own=o=>{const s=new Set(),f=x=>{if(!x||typeof x!=='object')return;if(x.buffer instanceof ArrayBuffer)return void s.add(x.buffer);Array.isArray(x)?typeof x[0]!=='number'&&x.forEach(f):Object.values(x).forEach(f)};f(o);return[...s]};
self.onmessage=async e=>{const{id,op,q,wide,sub}=e.data;if(sub)return;try{const ctx={wide,progress:p=>self.postMessage({id,p}),step:op==='make'?s=>self.postMessage({id,s}):()=>{}};const r=op==='raw'?A.raw(q.op,q.q):await A[op](q,ctx);self.postMessage({id,r},own(r))}catch(x){self.postMessage({id,err:String(x?.stack||x)})}};
