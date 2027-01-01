// A split pet as data: see ANIMATION-FORMAT.md. plain leaves out what only newer players read: each limb's hair and hook.
const ABC='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_',r=v=>Math.round(v*100)/100,fine=v=>Math.round(v*1e3)/1e3;
export function movingPet(L,plain){ const lid=L.bones.findIndex(b=>b.name==='lids'),ix=new Map(L.bones.map((b,i)=>[b.name,i+1])); const lids=L.boxes.filter(b=>b[7]===lid).map(b=>b.slice(0,7).map(r));
  const solid=L.boxes.filter(b=>b[7]!==lid),big=solid.some(b=>b.some(n=>n>63)); // one letter a number, or plain numbers where a pet is too fine for that
  return{size:L.size,colors:L.colors,boxes:big?solid.flat():solid.map(b=>b.map(n=>ABC[n]).join('')).join(''),...(lids.length?{lids}:{}),bones:L.bones.map(b=>[b.name,ix.get(b.parent)||0,...b.at.map(r),...(plain||!b.hair&&!b.hook?[]:[...(b.hair||[0,0,0]),...(b.hook||[])].map(fine))]),kind:L.kind,unit:L.unit,leg:L.leg,nod:L.nod}; }
