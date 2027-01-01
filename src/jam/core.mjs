// node gen.mjs kind:row[,row] ...
import fs from 'fs'; import vm from 'vm';
const R='/home/user/grugdigital/asset-studio/';
const cat=Object.fromEntries(JSON.parse(fs.readFileSync(R+'catalog.json')).kinds.map(k=>[k.id,k])), st=JSON.parse(fs.readFileSync(R+'stock.json')).kinds;
fs.mkdirSync('glb',{recursive:true});
const W={};const S_=[],P=[];const desc=(o,d=0)=>o&&typeof o=='object'?(ArrayBuffer.isView(o)||o.byteLength!=null?o.constructor.name+'['+(o.length??o.byteLength)+']':Array.isArray(o)?'['+o.length+': '+o.slice(0,2).map(x=>d<4?desc(x,d+1):'..').join(', ')+']':'{'+Object.entries(o).slice(0,20).map(([k,v])=>k+':'+(d<4?desc(v,d+1):'..')).join(', ')+'}'):String(JSON.stringify(o)).slice(0,90);
function worker(pack){ if(W[pack])return W[pack]; const pend=new Map; let n=0;
  const self={postMessage:async m=>{ if(m.ask){ // sub job
        const s=m.op?await call(m.op,m.q).then(r=>({r}),e=>({err:String(e)})):await (async()=>{try{return{r:fs.readFileSync(R+'gens/'+m.want)}}catch(e){console.log('want',m.want);return{err:'no'}}})(); self.onmessage({data:{sub:m.ask,...s}}); return}
      if(m.p!=null){P.push(m.p);return} if(m.s){S_.push(m.s);return} const p=pend.get(m.id); if(!p)return; pend.delete(m.id); m.err?p[1](new Error(m.err)):p[0](m.r)}};
  const call=(op,q)=>new Promise((a,b)=>{const id=++n;pend.set(id,[a,b]);self.onmessage({data:{id,op,q,size:1,wide:false}})});
  const ctx=vm.createContext({self,console,TextEncoder,TextDecoder,URL,Blob,performance,setTimeout,queueMicrotask,atob,btoa,structuredClone,WebAssembly,CompressionStream,DecompressionStream,Response,crypto,ImageData:class{constructor(d,w,h){this.data=d;this.width=w;this.height=h}}});
  ctx.globalThis=ctx; ctx.fetch=fetch;
  // typed arrays made in the context are fine
  vm.runInContext(fs.readFileSync(R+'gens/'+pack+'.js','utf8'),ctx); return W[pack]=call}
export {worker,cat,st,S_,P,desc};
