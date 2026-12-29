import {generate} from './generator.js';
self.onmessage=({data})=>{
  const t=performance.now();
  try{
    const model=generate(data.design);
    self.postMessage({id:data.id,model,ms:performance.now()-t});
  }catch(e){self.postMessage({id:data.id,error:e.message||'Unable to build the car.'})}
};
