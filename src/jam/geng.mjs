// node gen.mjs kind:row[,row] ...
import fs from 'fs'; import vm from 'vm';
const R='/home/user/grugdigital/asset-studio/';
const cat=Object.fromEntries(JSON.parse(fs.readFileSync(R+'catalog.json')).kinds.map(k=>[k.id,k])), st=JSON.parse(fs.readFileSync(R+'stock.json')).kinds;
fs.mkdirSync('glb',{recursive:true});
const W={};
function worker(pack){ if(W[pack])return W[pack]; const pend=new Map; let n=0;
  const self={postMessage:async m=>{ if(m.ask){ // sub job
        const s=m.op?await call(m.op,m.q).then(r=>({r}),e=>({err:String(e)})):await (async()=>{try{return{r:fs.readFileSync(R+'gens/'+m.want)}}catch(e){console.log('want',m.want);return{err:'no'}}})(); self.onmessage({data:{sub:m.ask,...s}}); return}
      if(m.p!=null||m.s)return; const p=pend.get(m.id); if(!p)return; pend.delete(m.id); m.err?p[1](new Error(m.err)):p[0](m.r)}};
  const call=(op,q)=>new Promise((a,b)=>{const id=++n;pend.set(id,[a,b]);self.onmessage({data:{id,op,q,size:1,wide:false}})});
  const ctx=vm.createContext({self,console,TextEncoder,TextDecoder,URL,Blob,performance,setTimeout,queueMicrotask,atob,btoa,structuredClone,WebAssembly,CompressionStream,DecompressionStream,Response,crypto,ImageData:class{constructor(d,w,h){this.data=d;this.width=w;this.height=h}}});
  ctx.globalThis=ctx; ctx.fetch=fetch;
  // typed arrays made in the context are fine
  vm.runInContext(fs.readFileSync(R+'gens/'+pack+'.js','utf8'),ctx); return W[pack]=call}
for(const a of process.argv.slice(2)){ const [k,rows]=a.split(':'), K=cat[k], S=st[k];
  for(const i of rows.split(',')){ const r=S.rows[+i], p={...K.fix}; S.keys.forEach((x,j)=>{if(x[0]!=='~')p[x]=r[j+1]});Object.assign(p,{metal:'gold',metal2:'gold'});
    try{ const t=Date.now(), d=await worker(K.pack)('make',{prop:K.prop,seed:r[0],params:p,file:true,quick:false});
      const f=`glb/gold-${k}-${i}.glb`; if(d.glb?.file) fs.writeFileSync(f,Buffer.from(d.glb.file)); console.log(k,i,Object.keys(d).join(','),d.tris,d.S,Date.now()-t+'ms',d.glb?.name)
    }catch(e){console.log(k,i,'ERR',String(e.stack).slice(0,400))} } }
process.exit(0)
