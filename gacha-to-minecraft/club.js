// Zero-based Club export positions. See NOTICE.txt for evidence and limitations.
// Project only supported appearance fields. Never use the profile as a seed.
export function read(text){
 if(!text.trim())throw Error('Paste a Gacha Club offline code first.')
 if(text.length>16000)throw Error('This code is too long. Copy one character at a time.')
 const a=text.trim().split('|').map(v=>v.trim())
 if(a.length!==445)throw Error('Use one complete 445-field Gacha Club export. Online IDs and Life 2 codes won’t work.')
 if(!a.slice(10,279).every(x=>/^-?\d{1,6}$/.test(x))||
    !a.slice(279).every(x=>/^[0-9a-f]{6}$/i.test(x))||
    !a.slice(22,69).every(x=>Number(x)>=0&&Number(x)<=999))
   throw Error('Some clothing settings or colors are invalid. Copy the full export again.')
 const c=i=>'#'+a[i].toLowerCase(),n=i=>Number(a[i])
 const layer=(i,j)=>({id:n(i),base:c(j),line:c(j+1),trim:c(j+2)})
 return {
  skin:c(279),eye:c(298),eye2:c(301),
  hair:[layer(22,284),layer(23,281),layer(24,287),layer(25,290)],
  hat:layer(38,331),frames:layer(34,312),
  shirt:layer(43,346),jacket:layer(44,349),
  scarf:n(60)?layer(60,397):layer(61,400),
  waist:n(53)?layer(53,370):layer(54,373),
  sides:[0,1].map(i=>({arm:layer(45+i,358+i*3),leg:layer(47+i,364+i*3),
   sock:layer(49+i,388+i*3),shoe:layer(51+i,382+i*3),glove:layer(55+i,376+i*3)}))
 }
}
// Original local test palette. Structural example only, never offered as an import.
export function demo(){
 const a=Array(445).fill('0')
 a.fill('',0,10);a.fill('252031',279)
 const set=(i,id,j,base,line,trim)=>{a[i]=id;a[j]=base;a[j+1]=line;a[j+2]=trim}
 set(22,38,284,'392A51','201F35','704AAC')
 set(23,55,281,'392A51','201F35','704AAC')
 set(24,32,287,'392A51','201F35','704AAC')
 set(38,82,331,'EC5055','712B53','FFD392')
 set(43,7,346,'FFFBEB','563D63','FEC550')
 set(44,46,349,'E04750','682854','F7C85D')
 for(let i=0;i<2;i++){
  set(45+i,86,358+i*3,'FFF3D5','5F3554','E04750')
  set(47+i,40,364+i*3,'384376','191E42','86DAE9')
  set(51+i,27,382+i*3,'DC4356','622746','FFF3D5')
  a[298+3*i]='299D99'
 }
 a[279]='D89266'
 return a.join('|')
}
export function palette(d){
 const top=d.jacket.id?d.jacket:d.shirt
 const hair=d.hair.find(x=>x.id)
 return {shirt:top.base,pants:d.sides[0].leg.base,skin:d.skin,hair:hair?.base||d.skin,eyes:d.eye,
   inner:d.shirt.base,trim:top.trim,scarf:d.scarf.id?d.scarf.base:null,waist:d.waist.id?d.waist.base:null}
}
// Shape matches are Grug design choices, not a catalog of Lunime art.
export function design(d,i){
 const colors=palette(d),j=d.jacket.id,seed=j||d.shirt.id
 const pick=(list,start=0)=>list[start%list.length]
 const [front,rear,back,pony]=d.hair
 const hair=pony.id?pick(['bun','braids','waves']):back.id?pick(['violet04','long','violet01','waves'],back.id%4):
  front.id||rear.id?pick(['short','curls','crop','fade','spikes'],front.id+rear.id):'bald'
 const hat=d.hat.id?({36:'beret',82:'beret',126:'cap',98:'beanie'}[d.hat.id]||pick(['cap','beanie','beret'],d.hat.id)):'none'
 const head={skin:d.skin,hair,hairC:colors.hair,hair2:rear.base,iris:d.eye,iris2:d.eye2,eyes:pick(['tall','classic','round','big','almond']),hseed:front.id+rear.id+1,
   hat,hatC:d.hat.base,hatC2:d.hat.trim,hatC3:d.hat.line,glasses:d.frames.id?pick(['round','square','thin']):'none',frameC:d.frames.base}
 const neck=d.scarf.id?{neck:pick(['scarf','bowtie','ribbon'],d.scarf.id),clothC:d.scarf.base,clothC2:d.scarf.trim,neckC:d.scarf.base}:{}
 // Choose only from the shared Studio wardrobe. Both platforms use
 // exactly these IDs. No procedural clothing pattern, cut or trim settings.
 const short=d.sides.some(({arm})=>!arm.id||[21,26,58,62,95].includes(arm.id))
 const shorts=d.sides.some(({leg})=>[22,25].includes(leg.id))
 const jackets=['velvet-blazer','business','linen-suit','techwear','hiker','tuxedo','aerobics']
 const tees=['football','tie-dye','builder']
 const shirts=['breton-stripe','festive','camo-hoodie','mechanic','hiker']
 const trousers=['mechanic','business','breton-stripe','techwear','linen-suit','hiker','tuxedo','camo-hoodie']
 const garment=(list,n)=>list[(n+i)%list.length]
 const top=j?garment(jackets,({46:0,24:1,43:3,59:4}[j]??j)):garment(short?tees:shirts,seed)
 const bottom=shorts?'tie-dye':garment(trousers,d.sides[0].leg.id)
 return {colors,top,bottom,head,neck,d}
}
