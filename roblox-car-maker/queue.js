import {keyOf,readRecipe} from './recipe.js';
// One worker, explicit jobs first. In-flight jobs and revisits share the exact
// same geometry. Paint, lights and driving parameters never queue a new bake.
export function workshop(max=16) {
  const ready=new Map(), jobs=new Map(), waiting=[];
  let worker,doing,seq=0,closed=false,inline=false;
  const stats={builds:0,hits:0,lastMs:0};
  function stop(){
    if(closed)return;
    closed=true; worker?.terminate();ready.clear();
    for(const j of jobs.values())j.reject(Error('Page closed.'));
    jobs.clear();waiting.length=0;doing=null;
  }
  function accept({id,model,ms,error}) {
    if(closed||!doing||id!==doing.id)return;
    const j=doing; doing=null; jobs.delete(j.key);
    if(error||model?.key!==j.key)j.reject(Error(error||'The design changed. Try again.'));
    else{
      stats.lastMs=ms;
      ready.set(j.key,model);
      while(ready.size>max)ready.delete(ready.keys().next().value);
      j.resolve(model);
    }
    queueMicrotask(run);
  }
  async function run() {
    if(closed||doing||!waiting.length)return;
    doing=waiting.shift();const {id,design}=doing;
    stats.builds++;
    if(!inline) {
      try{
        if(!worker) {
          worker=new Worker(new URL('./worker.js',import.meta.url),{type:'module'});
          worker.onmessage=e=>accept(e.data);
          worker.onerror=e=>{
            e.preventDefault();worker.terminate();worker=null;inline=true;
            if(doing){waiting.unshift(doing);doing=null;stats.builds--;run()}
          };
        }
        worker.postMessage({id,design});return;
      }catch{inline=true}
    }
    try{
      await new Promise(r=>setTimeout(r,0));
      const {generate}=await import('./generator.js'),t=performance.now();
      const model=generate(design);accept({id,model,ms:performance.now()-t});
    }catch(e){accept({id,error:e.message})}
  }
  function build(input,priority=true) {
    if(closed)return Promise.reject(Error('Page closed.'));
    const key=keyOf(input),v=ready.get(key);
    if(v){
      stats.hits++;ready.delete(key);ready.set(key,v);
      return Promise.resolve(v);
    }
    if(jobs.has(key)){
      const j=jobs.get(key),i=waiting.indexOf(j);
      if(priority&&i>0)waiting.unshift(...waiting.splice(i,1));
      stats.hits++;
      return j.promise;
    }
    const j={id:++seq,key,design:readRecipe(input)};
    j.promise=new Promise((resolve,reject)=>Object.assign(j,{resolve,reject}));
    jobs.set(key,j);priority?waiting.unshift(j):waiting.push(j);run();
    return j.promise;
  }
  return {build,stop,stats};
}
