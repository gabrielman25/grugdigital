import {worker,st} from './core.mjs'; import fs from 'fs';
const c=worker('treasure'); const r=st.chest.rows[5],p={}; st.chest.keys.forEach((x,j)=>p[x]=r[j+1]); console.log(JSON.stringify(p));
const [a,b]=process.argv.slice(2).map(Number);
for(let i=a;i<=b;i++){ const open=[0,.06,.14,.24,.36,.49,.62,.74,.84,.91,.96,1][i]*Math.max(p.open,.95); const d=await c('make',{prop:'chest',seed:r[0],params:{...p,open},file:true,quick:false}); fs.writeFileSync(`../glb/lid-${i}.glb`,Buffer.from(d.glb.file)); console.log(i,d.tris)}
process.exit()
