// The batch path builds the same two halves and the same joining pass as Save PNG.
  // Serialize jobs because the author's WebGL painter holds the two current textures.
  let queue = Promise.resolve(), painted = 0;
  function release() {
    Object.values(x4).forEach(worker=>worker.terminate());
    x4={};n1={t:null,b:null};painted=0;
    if(!w1.g.isContextLost())w1.g.getExtension('WEBGL_lose_context')?.loseContext();
  }
  function restart(){
    release();G=document.createElement('canvas');w1=new r3(G);
  }
  function verify(slot) {
    const item=U1(slot);
    if(!item)return new Uint8Array(585*559*4);
    const bytes=item.px;
    if(bytes?.length===585*559*4){
      for(let i=3;i<bytes.length;i+=4)if(bytes[i])return bytes.slice();
    }
    throw Error('The Classic painter returned a blank texture.');
  }
  const make = async design => {
    const { line, seed, topSeed=seed, bottomSeed=seed, p } = design;
    u.line = line; u.mode = "ps1"; u.seed = seed; u.ts = topSeed; u.bs = bottomSeed;
    u.p = { ...q3, ...p };
    if(painted>=16||w1.g.isContextLost())restart();
    await S7(u.p, topSeed, bottomSeed);
    w7();
    if(w1.g.isContextLost())throw Error('The Classic painter lost its rendering context.');
    const shirt = verify("t"), pants = verify("b");
    painted++;
    return { shirt, pants, png: () => [X6(shirt,585,559,4,9),X6(pants,585,559,4,9)] };
  };
  return {
    collections: k3,
    lines: y2.map(({id,name})=>({id,name})),
    roll: (line,seed,hold={}) => ({ line,seed,p:H1(line).roll(seed,hold) }),
    sew(design) {
      const job = queue.then(async()=>{
        try{return await make(design)}
        catch(e){
          console.warn('Restarting the Classic painter',e.message);
          restart();return make(design);
        }
      });
      queue = job.catch(() => {});
      return job;
    },
    dispose: release
  };
