(()=>{var rc="GR\xDCG FLATPACK";var fh=[["Oat","#e8d6ac"],["Sage","#779c79"],["Ochre","#efa638"],["Coral","#ca6043"],["Lagoon","#488389"],["Ink","#403c3d"],["Rose","#dd95a2"],["Cloud","#faf2e1"],["Oak","#b88555"],["Fig","#735666"]],Ci=[["Oak","oak","#c38a59"],["Walnut","walnut","#82503a"],["Cream","cream","#e9dab8"],["White","white","#f5eee0"],["Mint","mint","#99c6a7"],["Pine","pine","#e1b06f"],["Blue","blue","#384e97"],["Red","red","#b5462f"],["Teal","teal","#29756e"],["Ink","charcoal","#464447"]];var Yr=["\xC4lv","V\xE5r","N\xF6rr","Myll","Bj\xF6r","\xD6rn","\xD6st","Fj\xE4rr","Tuv","Gr\xE5n","L\xF6v","R\xE4v","H\xE4ll","M\xE5n","Bl\xE5n","Fj\xE4ll","P\xE4r","Ljun","Sk\xE4r","Ull","Sval","Yrv","R\xF6nn","\xD6rv","T\xF6rn","Dagg","Gran","Fr\xF6","Gyll","Knopp","Kvist","Moln","Bris","Vind","Tind","Sol","Tj\xE4rn","Kl\xF6v","Nyck","S\xE4l"],ac=["a","eri","\xF6","i","e","y","\xE5n","an","vi","\xF6ri","si","eli","un","ka","mo","adi","ju","in","ne","ala","\xE5","mi","ula","ri"],dh=["linn","vik","dal","lund","n\xF6","by","ryd","holm","mo","ve","sj\xF6","li","ska","n\xE4s","\xE5s","rum","valla","bo","fors","b\xE4ck","und","tr\xE4","stig","ving","natt","bry","\xF6","n\xE4s","l\xF6v","hag","is","g\xE5rd"],Mf=i=>{let e=2166136261;for(let t of i)e=Math.imul(e^t.charCodeAt(0),16777619);return e^=e>>>13,e=Math.imul(e,2246822507),(e^e>>>16)>>>0},wf=i=>Yr[i%Yr.length]+ac[Math.floor(i/Yr.length)%ac.length]+dh[Math.floor(i/Yr.length/ac.length)%dh.length];function Xa(i,e=0,t=""){let n=Mf([i,t,e].join("|"));return wf(n)}var Ii=i=>i.charAt(0).toUpperCase()+i.slice(1);function Bn(i,e){let t=i.label||e.items[i.id].name;return i.pot&&i.pot!=="none"&&!i.label&&(t="potted "+t),t}function zn(i,e){return Xa(i.id,i.variant,i.arrange||i.key)+" \xB7 "+Bn(i,e)}function si(i){return JSON.stringify([i.id,i.variant,i.edits,i.size,i.tint,i.finish,i.pot,i.arrange,i.cabinet,i.smallLOD,i.decor])}function na(i,e){return i.control.map(t=>e.controls[t])}function ph(i,e){let t=e.items[i.id],n=t.rows[i.variant];if(!n)throw Error("Choose an available design.");return{prop:t.prop,seed:n[0],params:{...Object.fromEntries(t.keys.map((a,r)=>[a,n[r+1]])),...t.fix,...i.edits}}}var uh={blockbed:2.47,sworddisplay:1.85,sofa:2.74,armchair:1.12,loveseat:1.96,chair:.94,diningtable:2.24,coffeetable:1.37,stool:.61,barstool:.9,dshelves:1.66,dcupboard:1.34,nightstand:.64,dresser:1.41,ottoman:.87,sidetable:.67,sideboard:1.85,cabinet:1.55,bookshelf:1.95,bench:1.61,ffloorlamp:1.66,fbathtub:1.77,fsink:1.08,ftoilet:.93,fshower:2.13,fstove:1.05,ffridge:1.98,fbin:.62,knitshelf:1.67,knitladder:1.54,knitbasket:.54,knitpouf:.68,knitlamp:1.53,knitchair:1.02,knittable:1.22,knitrug:1.76,plgrass:.43,plmonstera:1.18,plfern:.88,plaloe:.68,plsunflower:1.25,pllavender:.82,plblossom:2.62,plbamboo:2.18,trarch:2.42,trspires:1.96,trboulders:1.29,trslabs:1.55,potteryvase:.57,potterymug:.2,potteryjar:.27,artcanvas:1.06,arteasel:1.78,shouseholdtissues:.28,shouseholdtowels:.31,spharmacycream:.19,spharmacypaste:.2,idol:.54};function qa(i){return uh[i.id]?uh[i.id]:["Trees","Fruit trees"].includes(i.group)?2.45:i.pack==="plants"?.85:i.pack==="monsters"?.43:i.pack==="terrain"?1.04:i.pack==="shelf"?.28:/rack|shelf|cabinet|floor lamp|table|tall|display|desk|cupboard|easel|ladder|dryer|washing machine|workbench|trolley|kiln|potter.s wheel/.test(i.name)?1.47:i.category==="Furniture"?.95:/chair|stool|bin|box|basket|bucket|globe|towel|lamp|guitar|machine|cart|case|tub/.test(i.name)?.67:.34}function sc(i="friends"){let e={friends:["monsterpenguin","knityarn","monstersheep","potterybowl","monsterhedgehog","potteryvase"],spa:["sewingfolded","shouseholdtowels","potteryjar","spharmacycream","shouseholdtissues","potterybowl"],pantry:["sgroceriescoffee","potteryjar","sgroceriesjam","potterybowl","potterymug","potteryvase"],minerals:["idol","trgemstone","trcrystals","potteryjar","idol","trgemstone"],empty:[]},t={};for(let[n,a]of(e[i]||[]).entries())t[Math.floor(n/2)+"-"+n%2]={id:a,offset:0,variant:null};return{preset:i,rows:3,cols:2,frame:i==="friends"?"pine":i==="spa"?"white":"oak",back:i==="minerals"?"charcoal":i==="spa"?"mint":"cream",cells:t}}function mh(i,e,t){let n=i.items[e.id];if(!n)throw Error("Unknown product "+e.id);let a=e.size??qa(n);return{schema:1,key:t,id:n.id,variant:e.variant??n.cover,edits:{...e.edits},size:a,price:e.price??Math.max(5,Math.round(a*14)*5),tint:e.tint??null,finish:"original",pot:e.pot??(n.group==="Leafy plants"?"cream":"none"),smallLOD:!1,cabinet:n.id==="dshelves"?sc(e.cabinet||"friends"):null,arrange:e.arrange||"",label:e.label||"",decor:[],x:e.x||0,z:e.z||0,turn:e.turn||0}}function oi(i){return typeof i=="number"&&Number.isInteger(i)&&i>=0&&i<=999999}var Ue=(i,e,t,n,a,r=0,s={},o={})=>({id:i,price:e,x:t,z:n,size:a,turn:r,edits:s,...o}),Gt=(i,e,t,n,a="cream",r=null,s=45,o={})=>Ue(i,s,e,t,n,0,o,{pot:a,tint:r}),nt=(i,e,t,n,a=0,r={},s={})=>({id:i,u:e,v:t,size:n,angle:a,edits:r,...s}),Ri={hard:"oak",second:"ash",metal:"brass"},Ya={...Ri,cloth:"linen",accent:"ivory",pattern:"plain",pattern2:"plain"},Jr=(i,e,t,n,a=0)=>Ue("dshelves",195,e,t,n,a,{},{cabinet:i}),kt=[{id:"bedroom",number:"01",name:"S\xD6MNELI",title:"Bedside retreat",room:"Bedroom",kind:"Rooms",search:"bedroom bed quilt pack shack minecraft clutter nightstand bedroom furniture reading sleeping dresser bedside accessories plants",look:"honey",items:[Ue("nightstand",90,-1.67,-1.13,.78,0,{...Ri,style:"shaker",drawers:!0,round:.15},{label:"lamp nightstand",arrange:"reading",items:[nt("ftablelamp",-.38,-.2,.48,12,{style:"cloth",base:"gourd",shade:"drum",pattern:"plain",main:"mustard",extra:"ivory",light:"off",wear:.05}),nt("potterymug",.52,.4,.145,6,{glaze:"celadon"})]}),Ue("blockbed",260,-.48,-.58,2.47,0,{},{variant:1}),Ue("dresser",170,1.66,-1.66,1.62,0,{...Ri,style:"plain",round:.16,drawers:!0},{label:"bedside dresser",arrange:"dresser",items:[nt("potteryvase",-.57,-.16,.46,0,{glaze:"shino"}),nt("potteryjar",-.08,.23,.24,0,{glaze:"floating blue"}),nt("artsketchbook",.5,.07,.36,-12)]}),Ue("knitpouf",55,1.6,.23,.71,-20,{swatch:"rust orange",style:"knitted"}),Gt("plfern",-2,.57,1.22,"cream","#d3a267",60),Ue("knitbasket",35,.99,1.24,.58,5,{style:"wicker",palette:"hearth"})]},{id:"bathroom",number:"02",name:"V\xC5RSIVA",title:"Morning vanity",room:"Bathroom",kind:"Rooms",search:"bathroom clutter soap vanity bathroom accessories toiletries hand cream storage mirror towels",look:"sea",items:[Ue("dcupboard",145,-.73,-1.65,1.73,0,{style:"drawers",main:"mint",second:"cream",height:.87,length:1.74,depth:.61},{label:"toiletry vanity",arrange:"vanity",items:[nt("spharmacycream",-.74,.16,.235),nt("spharmacypaste",-.49,-.06,.235),nt("potterybowl",.04,.02,.38,0,{glaze:"shino"}),nt("shouseholdtissues",.66,.05,.305,-7)]}),Jr("spa",1.32,-1.68,1.84),Ue("fbathtub",290,-1.45,.35,2.04,90,{style:"clawfoot",extra:"mint",main:"white",wear:.06}),Ue("knitladder",85,2.19,-.47,1.55,-47,{palette:"fjord"}),Gt("plaloe",1.7,.7,.94,"clay","#fff2dd",35),Ue("sewingstool",50,.32,.16,.64,12,{palette:"nordic"},{label:"towel stool",arrange:"folded",items:[nt("sewingfolded",0,0,.43,7)]})]},{id:"kitchen",number:"03",name:"K\xD6RNIVA",title:"Pantry breakfast",room:"Kitchen",kind:"Rooms",search:"kitchen counter top clutter countertop accessories jars kitchenware crockery storage dishes fruit housewares",look:"lemon",items:[Ue("dcupboard",155,-.61,-1.65,2.05,0,{style:"drawers",main:"oak",second:"cream",height:.88,length:2.04,depth:.63},{label:"kitchen counter",arrange:"cook",items:[nt("potteryjar",-.7,-.16,.36,2,{glaze:"white gloss"}),nt("potteryjar",-.43,.16,.27,0,{glaze:"celadon"}),nt("potterybowl",.01,.1,.338,0,{glaze:"sunflower"}),nt("sgroceriescoffee",.47,-.14,.33,8),nt("potterymug",.73,.43,.166,7)]}),Jr("pantry",1.29,-1.73,1.87),Ue("ffridge",205,-2.165,-1.55,1.91,0,{main:"mint",extra:"white",wear:.05}),Ue("diningtable",155,.13,.56,1.69,0,{...Ri,shape:"round",style:"pedestal"},{label:"breakfast table",arrange:"breakfast",items:[nt("potterypitcher",-.38,-.23,.34,0,{glaze:"copper green"}),nt("sproduceapples",.3,.12,.42,10),nt("potteryplate",-.23,.42,.28)]}),Ue("chair",65,1.46,.89,1,-96,{...Ya,color:"mustard"}),Ue("barstool",45,-1.27,.6,.91,79,{...Ya,color:"sage"})]},{id:"plants",number:"04",name:"L\xD6VS\xC4LI",title:"Indoor garden",room:"Indoor plants",kind:"Gardens",search:"plants potted houseplants indoor plant collection foliage monstera fern bamboo aloe flowers plant living room",look:"leaf",items:[Gt("plmonstera",-.86,-.58,1.69,"clay","#c97f5e",85),Gt("plfern",1.34,-.69,1.26,"cream","#f5eace",60),Gt("plaloe",.05,.97,.79,"clay","#71a399",35),Gt("plbamboo",.38,-1.36,2.32,"cream","#e7bc6a",110),Gt("pllavender",1.36,.65,.9,"cream","#ddded3",45),Gt("plrose",-1.39,.84,1.03,"cream","#e7ab80",65,{flowerColor:"coral"})]},{id:"gems",number:"05",name:"GL\xD6MSTEN",title:"Crystal hollow",room:"Gems & idols",kind:"Outdoors",search:"geology gems gemstones rocks crystals quartz amethyst decorative idols garden stone garden jewelry natural history display",look:"dusk",items:[Ue("trgemstone",135,-.88,-.49,2.15,16,{mineral:"amethyst",form:"boulder",style:"slate",rockTone:"grey",rich:1}),Ue("trcrystals",105,1.35,-.55,1.58,-15,{tone:"teal",form:"outcrop",style:"granite",rockTone:"grey"}),Ue("trboulders",35,.16,1.19,1.33,-12,{style:"granite",tone:"grey",moss:.67,count:3,cover:"none",width:3.4,depth:2.3,height:1.56}),Ue("idol",90,-1.51,.91,.91,15,{figure:"owl",stuff:"jade",second:"wood",eyes:!0},{label:"owl carving"}),Ue("idol",75,1.55,.91,.79,-21,{figure:"cat",stuff:"wood",second:"jade",eyes:!0},{label:"cat carving"}),Ue("trgemstone",95,.47,-1.31,1.17,29,{mineral:"topaz",form:"split",style:"slate",rockTone:"grey",rich:1})]},{id:"lounge",number:"06",name:"BJ\xD6RNELV",title:"Sunroom lounge",room:"Living room",kind:"Rooms",search:"living room furniture chair sofa couch coffee table comfortable reading",look:"orange",items:[Ue("sofa",285,-.26,-1.165,2.74,0,{...Ya,style:"track arm",color:"terracotta",accent:"butter",pillows:!0}),Ue("armchair",130,-1.85,.48,1.19,61,{...Ya,style:"mid century",color:"mustard",accent:"ivory",pillows:!0}),Ue("coffeetable",115,.01,.53,1.5,0,{...Ri,shape:"oval",style:"four legs"},{label:"coffee table",arrange:"lounge",items:[nt("potteryvase",-.35,-.1,.29,0,{glaze:"celadon"}),nt("artsketchbook",.33,.04,.33,-11)]}),Ue("ffloorlamp",75,-2.14,-1.1,1.75,0,{style:"tripod",main:"ivory",extra:"mustard",wear:.05}),Ue("bookshelf",185,1.87,-1.43,1.91,0,{...Ri,books:!0,style:"classic"}),Gt("plmonstera",1.8,.435,1.36,"cream","#ecd08f",65)]},{id:"knitting",number:"07",name:"ULLAVIND",title:"Knitting nook",room:"Knitting studio",kind:"Studios",search:"yarn furniture wool crafts knitting crafts room chair baskets balls handmade",look:"rose",items:[Ue("knitshelf",205,-.65,-1.43,1.92,0,{style:"cubes",palette:"candy",full:.91,painted:!1}),Ue("knitchair",155,1.14,-.6,1.41,-27,{style:"wingback",palette:"hearth"}),Ue("knitbasket",48,.23,.47,.68,15,{style:"rope",palette:"orchard"}),Ue("knitpouf",69,1.49,.81,.75,0,{style:"knitted",swatch:"mustard yellow"}),Ue("knitlamp",85,1.91,-1.34,1.8,-5,{style:"classic",palette:"desert"}),Ue("knittable",92,-1.53,.08,1.24,35,{palette:"hearth"},{label:"knitting table",arrange:"work",items:[nt("knityarn",.25,.16,.26,0,{swatch:"poppy red"}),nt("knitbowl",-.34,-.21,.37)]})]},{id:"display",number:"08",name:"FR\xD6MILA",title:"Plush parade",room:"Plush display",kind:"Studios",search:"shelves plush collection creatures monsters stuffed animals cabinets toys figures storage",look:"sky",items:[Jr("friends",-.23,-.93,2.09),Ue("monstersheep",40,-1.36,.31,.81,26,{skin:"mint"}),Ue("monsterpenguin",40,1.17,.12,.92,-12,{skin:"sky"}),Ue("monsterhedgehog",35,.14,.86,.61,21),Gt("plsunflower",1.6,-1.18,1.52,"cream","#ffcf7c",55)]},{id:"grove",number:"09",name:"BLOMV\xC5R",title:"Blossom grove",room:"Trees & rocks",kind:"Outdoors",search:"outdoor spring trees flowers landscaping moss stone rock scenery cherry blossom bamboo garden",look:"spring",items:[Gt("plblossom",-.84,-.6,3.16,"none",null,175,{season:"spring",flowerColor:"pink",leafColor:"spring"}),Gt("plbamboo",1.38,-1.13,2.18,"none",null,90),Ue("trboulders",65,-1.65,.97,1.19,6,{style:"granite",tone:"grey",count:2,moss:.72,cover:"none"}),Gt("plfern",.15,1.22,.88,"none",null,30),Gt("plrose",1.68,.74,1.01,"none",null,55,{flowerColor:"white"}),Ue("bench",105,.67,.16,1.78,-15,{...Ri})]},{id:"ceramics",number:"10",name:"LERSIVA",title:"Pottery studio",room:"Ceramics",kind:"Studios",search:"pottery ceramics handmade sculpt clay vase vase collections wheel craft room",look:"terra",items:[Ue("potteryrack",165,-.37,-1.43,2.05),Ue("potterywheel",115,-1.44,.31,1.06,29),Ue("potterystool",36,-.59,.95,.61,-12),Ue("potterytable",145,1.58,-.34,1.55,-63,{},{label:"glaze table",arrange:"clay",items:[nt("potteryvase",-.47,-.17,.4,1,{glaze:"honey amber"}),nt("potteryjar",.16,-.1,.29,5,{glaze:"copper green"})]}),Ue("potteryvase",78,1.44,1.06,.74,23,{glaze:"floating blue",form:"moon jar"})]},{id:"sew",number:"11",name:"TYGEL\xD6V",title:"Dressmaker\u2019s corner",room:"Sewing room",kind:"Studios",search:"sewing room hobby fabric textiles craft sewing machine bobbins thread",look:"rose",items:[Ue("sewingtable",170,-.7,-1.16,1.82,0,{palette:"nordic"},{arrange:"sew",label:"sewing station",items:[nt("sewingmachine",-.19,-.12,.65,-5,{style:"vintage"}),nt("sewingfolded",.6,.02,.42)]}),Ue("sewingstool",55,-.83,-.05,.72,-6,{palette:"nordic"}),Ue("sewingshelf",155,1.3,-1.4,1.79),Ue("sewingrack",90,-1.86,.46,1.27,60),Ue("sewingbox",35,1.38,.69,.62,-18)]},{id:"laundry",number:"12",name:"VINDALA",title:"Fold & sort",room:"Laundry room",kind:"Rooms",search:"houseware cleaning towel laundry soap bottles household home decoration clutter utility",look:"sea",items:[Ue("wlaundromatwasher",155,-1.44,-1.28,1.33),Ue("wlaundromatdryer",155,-.19,-1.28,1.33),Jr("spa",1.52,-1.48,1.87),Ue("wlaundromatcart",48,-1.55,.83,1.17,28),Ue("dtable",85,.75,.79,1.88,2,{style:"legs",length:1.94,height:.88,depth:.62,main:"cream",second:"pine"},{arrange:"wash",label:"laundry table",items:[nt("shouseholddetergent",-.56,0,.4,5),nt("shouseholdsoftener",-.24,.07,.34,12),nt("sewingfolded",.37,0,.51)]})]},{id:"gallery",number:"13",name:"RUNAVIK",title:"Sword gallery",room:"Display room",kind:"Studios",search:"swords stands racks fantasy blade display case gallery pack shack minecraft collection",look:"sky",items:[Ue("sworddisplay",185,-1.42,-1.64,1.85,0,{frame:"walnut",mount:"panel"},{variant:0}),Ue("sworddisplay",215,-.23,-1.55,1.72,0,{frame:"oak",mount:"open"},{variant:11}),Ue("sworddisplay",195,1.02,-1.61,1.85,0,{frame:"walnut",mount:"panel"},{variant:3}),Ue("bench",95,.33,.5,1.78,0,{...Ya,hard:"walnut",color:"sage"}),Gt("plfern",-1.97,.23,1.23,"clay","#b27c5a",50),Ue("trcrystals",80,1.98,-.32,.81,-26)]}];function ia(i,e,t=1){let n=i.items[e.id];if(!n)throw Error("Unknown accessory "+e.id);return{uid:"p"+t,id:n.id,variant:e.variant??n.cover,edits:e.edits||{},tint:e.tint||null,size:e.size??Math.min(.29,qa(n)),angle:e.angle||0,u:e.u||0,v:e.v||0,lift:e.lift||0,surface:e.surface||"top",parent:e.parent||"host",pot:e.pot||(n.pack==="plants"?"cream":"none")}}function oc(i,e){let t=e.cabinet;e.decor=[];for(let[n,a]of Object.entries(t.cells)){let[r,s]=n.split("-").map(Number);s>=t.cols||r>=t.rows||e.decor.push(ia(i,{id:a.id,surface:"s"+r,u:(s+.5)*2/t.cols-1,v:.04,size:Math.min(.37,e.size/(t.rows+1)*.9),edits:a.id==="idol"?{figure:"owl"}:{}},e.decor.length+1))}return delete t.cells,e}function aa(i,e,t){let n=mh(i,e,t);return n.cabinet?(e.frame&&(n.cabinet.frame=e.frame),e.back&&(n.cabinet.back=e.back),oc(i,n)):(n.decor=(e.items||[]).map((a,r)=>ia(i,a,r+1)),n)}function Zr(i,e){return e.items.map((t,n)=>aa(i,t,e.id+"-"+n))}function cc(i,e){return aa(i,{id:e},"piece-"+e)}var Ja=[["Baltic","sky","ocean blue","ash","butter","floating blue","fjord","blue",["#32608d","#f0c64e","#e8d5ae"]],["Orchard","leaf","sage","oak","ivory","celadon","orchard","green",["#81a98a","#d88656","#edd9b3"]],["Ember","terra","terracotta","walnut","sand","shino","hearth","orange",["#bd694c","#814b37","#f4d6a0"]],["Marigold","lemon","mustard","oak","navy","sunflower","desert","yellow",["#dfab39","#23496d","#e2c38f"]],["Dune","honey","oatmeal","teak","rust","speckled oatmeal","pebble","cream",["#dfa76b","#994739","#eee4c6"]],["Lagoon","sea","petrol","ash","mint","weathered teal","fjord","teal",["#207475","#91c0ac","#dfca9d"]],["Bramble","rose","plum","walnut","blush","lilac","heather","pink",["#704863","#e3a7aa","#824938"]],["Saffron","orange","rust","rosewood","ochre","honey amber","hearth","rust",["#a14f33","#efb54e","#e9d5b6"]],["Twilight","dusk","navy","black oak","lilac","cobalt","midnight","charcoal",["#293c68","#b7a3ce","#d8c09e"]],["Birch","leaf","ivory","ash","olive","rutile cream","pebble","white",["#f2e9cd","#7b8d54","#d7bd98"]],["Rosebay","rose","blush","oak","brick red","coral","candy","pink",["#dd9391","#9b4942","#d4aa7b"]],["Estuary","sea","emerald","teak","sky blue","copper green","fjord","mint",["#307863","#80adcf","#cca56f"]]],lc=new WeakMap;function gh(i){if(lc.has(i))return lc.get(i);let e=[],t=new Set("round thick plush ornate tall fullness growth leafSize droop branching spread mutate rough rich grain plump cheeks a b c skill full width wide height length cushion wear".split(" "));return i.keys.forEach((n,a)=>{if(!t.has(n))return;let r=i.rows.map(l=>l[a+1]);if(!r.every(Number.isFinite)||r.every(Number.isInteger))return;let s=Math.min(...r),o=Math.max(...r);o-s>.008&&e.push([n,s,o])}),lc.set(i,e),e}function uc(i){let e=2166136261;for(let t=0;t<i.length;t++)e=Math.imul(e^i.charCodeAt(t),16777619);return()=>{e=e+1831565813|0;let t=e;return t=Math.imul(t^t>>>15,1|t),t^=t+Math.imul(t^t>>>7,61|t),((t^t>>>14)>>>0)/4294967296}}var Lt=(i,e)=>e[Math.floor(i()*e.length)],$r=i=>Math.round(i*1e3)/1e3;function fc(i,e){return"#"+[1,3,5].map(t=>Math.min(251,Math.max(10,parseInt(i.slice(t,t+2),16)+Math.round(e()*26)-13)).toString(16).padStart(2,"0")).join("")}var Sf=(i,...e)=>e.find(t=>i.includes(t)),yh=(i,e=0)=>Ja[((i-1)*5+e)%Ja.length];function pc(i,e,t,n,a,r){let s=i.items[e],o=s.rows.length,l=(s.cover+(r?1+Math.floor(n()*(o-1)):1+(t-1)%(o-1)))%o,c={id:e,variant:l,edits:{}},h=c.edits,[,d,u,p,g,x,m,f,b]=a,w=Object.fromEntries(na(s,i).map(([E,,T])=>[E,Array.isArray(T)?T:Object.keys(T)])),y=(E,...T)=>{let U=w[E];if(!U)return;let M=Sf(U,...T);M!==void 0&&(h[E]=M)},A=E=>{let T=w[E];T?.length&&(h[E]=Lt(n,T))};if(!["dshelves","blockbed","sworddisplay"].includes(e))for(let[E,T,U]of gh(s))E==="wear"&&r||["height","length","width","wide"].includes(E)&&r||(h[E]=Number((T+(.13+n()*.74)*(U-T)).toFixed(5)));if(s.pack==="furniture"?(y("hard",p),y("second",n()<.65?p:"ash"),y("metal",n()<.6?"brass":"black iron"),y("cloth",Lt(n,["linen","boucle","velvet","wool","corduroy"])),y("color",u),y("accent",g),y("pattern",Lt(n,["plain","plain","striped","gingham","pinstripe"])),A("style"),A("shape")):s.pack==="plants"?(r&&y("season","spring","summer"),y("flowerColor",Lt(n,["coral","white","pink","yellow","sky","violet"])),n()>.55&&y("leafColor",Lt(n,["natural","spring","sage","olive","emerald"])),(s.group==="Leafy plants"||s.category==="Flowers")&&(c.pot=n()<.52?"clay":"cream",c.tint=fc(Lt(n,b),n))):s.pack==="terrain"?(A("mineral"),A("form"),A("style"),A("tone"),y("rockTone",Lt(n,["grey","black","cream","charcoal"]))):s.pack==="hobby-pottery"?(y("glaze",x),A("form"),A("deco")):s.pack==="monsters"?(y("skin",Lt(n,["sky","cocoa","mint","snow","coral","sand","teal","pink","lilac"])),A("pattern"),A("look")):s.pack==="treasure"?(A("figure"),A("stuff"),A("second")):e==="sworddisplay"?(y("frame",p,n()<.5?"walnut":"oak"),A("mount")):e==="dshelves"?(c.cabinet=Lt(n,["friends","spa","pantry","minerals"]),c.frame=Ci.some(E=>E[1]===p)?p:Lt(n,["oak","pine","white","walnut"]),c.back=Ci.some(E=>E[1]===f)?f:"cream"):(y("palette",m,Lt(n,["nordic","garden","coast","retro","candy","pastel","meadow"])),y("main",f,p,"cream","ivory"),y("extra",Lt(n,["ivory","mustard","mint","charcoal"])),s.pack==="displays"&&y("second",p,"cream","pine"),A("swatch")),!r){(Math.floor((t-1)/(o-1))||!gh(s).length&&s.pack!=="packshack"&&s.pack!=="plants"&&e!=="dshelves"&&n()<.4)&&(s.pack==="plants"&&!c.pot&&(c.pot="cream"),c.tint=fc(Lt(n,b),n));let T=qa(s);c.size=$r(Math.min(3.45,Math.max(.14,T*(.895+.21*n()))))}return c}function mc(i,e,t){let n="g4-"+e+"-"+t,a=uc(n),r=yh(t,Math.floor(uc(e)()*Ja.length)),s=pc(i,e,t,a,r,!1);return{key:n,def:s,way:r[0],colours:r[8],recipe:aa(i,s,n)}}var de=(i,e,t,n,a=0,r="")=>({pool:i.split(" "),x:e,z:t,size:n,angle:a,top:r?r.split(" "):[]}),Et=(i,e,t,n,a,r,...s)=>({id:i,frame:e,title:t,room:n,kind:a,search:r,slots:s}),Ui="Rooms",Pi="Studios",hc="Gardens",dc="Outdoors",Za=[Et("sleep","bedroom","bedroom","Bedroom",Ui,"bedside sleeping nightstand bedroom bed quilt furniture",de("blockbed",-.28,-.52,2.45),de("nightstand sidetable",-1.65,-1.02,.79),de("dresser cabinet",1.72,-1.52,1.51),de("ottoman footstool",1.29,.92,.72,-14)),Et("salon","lounge","lounge","Living room",Ui,"living room sofa couch sitting coffee table",de("sofa loveseat",-.24,-1.28,2.5),de("armchair chair",-1.86,.38,1.09,56),de("coffeetable",-.1,.5,1.48),de("bookshelf sideboard",1.82,-1.42,1.56)),Et("grow","plants","plant room","Indoor plants",hc,"houseplants indoor potted fern flowers garden greenery",de("plmonstera plfern",-1.09,-.95,1.86),de("plbamboo plpalm",1.02,-1.14,2.48),de("plaloe pllavender",.02,.75,.87),de("plsunflower plrose pltulip",1.59,.64,1.21)),Et("quarry","gems","mineral garden","Stones & gems",dc,"rock stone crystal gemstone boulder mineral geology outdoors landscape",de("trgemstone trcrystals",-.75,-.82,2.15,22),de("trspires trslabs trboulders",1.39,-.72,1.48,-14),de("trcrystals trgemstone",.34,.99,1.14),de("idol",-1.43,.78,.78,21)),Et("weave","knitting","yarn room","Knitting studio",Pi,"hobby knitting knits craft wool yarn",de("knitshelf",-.75,-1.37,1.87),de("knitchair armchair",1.26,-.59,1.43,-27),de("knitpouf knitbasket",1.06,1.01,.63,17),de("knittable",-1.38,.48,1.21,17,"knityarn knitbowl")),Et("dine","kitchen","dining nook","Kitchen",Ui,"dining table chairs breakfast furniture kitchen",de("diningtable",.06,.31,1.69),de("chair barstool",1.42,.67,.98,-85),de("chair stool",-1.28,.37,.92,85),de("sideboard cabinet",-.11,-1.66,1.78)),Et("read","lounge","reading room","Library",Ui,"book reading chair furniture shelf books living room library",de("bookshelf",-.84,-1.53,1.96),de("armchair loveseat",1.12,-.52,1.58,-24),de("sidetable",-.43,.3,.74),de("ottoman footstool",1.14,1.04,.69,8)),Et("bloom","grove","orchard","Fruit trees",dc,"outdoor garden fruit trees foliage apple tree orchard bench",de("plapple pllemon plcherry plpeach plorange",-1.04,-.67,2.87),de("plbirch plbamboo plolive",1.56,-1.12,2.18),de("bench",.96,.51,1.67,-23),de("pllavender plrose plfern",-.98,1.13,.89)),Et("craft","sew","sewing room","Sewing studio",Pi,"dressmaking sewing hobby fabric machine craft",de("sewingtable",-.69,-1.28,1.89,0,"sewingmachine"),de("sewingstool",-.8,.11,.8,9),de("sewingshelf sewingrack",1.55,-1.3,1.62),de("sewingbox sewingfolded",1.28,.73,.65,-18)),Et("bath","bathroom","bathroom","Bathroom",Ui,"bathroom tub vanity storage bath",de("fbathtub",-1.05,.52,1.91,85),de("dcupboard",-.64,-1.6,1.73),de("knitladder",2.07,-.67,1.63,-33),de("plaloe plfern",1.56,.77,1.11)),Et("clay","ceramics","pottery room","Ceramics studio",Pi,"pottery ceramics vase clay craft wheel",de("potteryrack",-.48,-1.42,1.92),de("potterywheel",-1.42,.4,1.22,25),de("potterystool",-.41,.99,.81),de("potteryvase potteryplanter potteryjar",1.5,-.42,1.16,-26)),Et("bunch","plants","flower room","Indoor flowers",hc,"houseplants indoor potted flowers foliage blossoms",de("plrose plsunflower",-.98,-1.06,1.92),de("pltulip pllavender",1.15,-.8,1.39),de("plmonstera plaloe",-.17,.93,.94),de("plfern plgrass",1.6,.93,.8)),Et("steel","gallery","sword hall","Sword display",Pi,"swords sword display fantasy gallery blade racks stand",de("sworddisplay",-1.42,-1.57,1.8),de("sworddisplay",-.23,-1.57,1.85),de("sworddisplay",1.02,-1.57,1.71),de("bench",.05,.64,1.94)),Et("make","knitting","art studio","Art studio",Pi,"art painter artist easel hobby painting craft supplies",de("artshelf artrack",-.92,-1.39,1.8),de("arteasel artcanvas",1.38,-1.02,1.65,-21),de("artstool",1.21,.58,.8,8),de("arttable",-1.28,.64,1.26,21,"artbrushjar artbox")),Et("flora","grove","woodland","Shade garden",dc,"outdoors forest trees foliage garden landscape foliage woodland",de("ploak plmaple plwillow plblossom",-.94,-.66,3.14),de("plbamboo plspruce plbirch",1.62,-1.32,2.15),de("trboulders trslabs",1.11,.74,1.18,-5),de("plfern plgrass",-1.04,1.12,.97)),Et("toys","display","plush corner","Plush display",Pi,"cute toy animals plushies plush figures display",de("monsterpenguin monstersheep monstermoth",-1,-.75,1.16,15),de("monstercroc monsterelephant monsterhippo",1.26,-.79,1.34,-12),de("monsterdog monsterhedgehog monstersnail",.31,.94,.82,12),de("monstertoad monstermouse monsterjelly",-1.52,1.04,.66,16)),Et("nook","kitchen","breakfast room","Kitchen",Ui,"kitchen breakfast pantry table chair counter kitchenware accessories housewares dishes",de("ffridge",-1.94,-1.34,1.8),de("dcupboard",-.22,-1.61,1.94,0,"potteryjar potteryteapot"),de("diningtable",.05,.63,1.43),de("chair barstool",1.41,.79,.93,-85)),Et("wash","laundry","utility room","Laundry room",Ui,"laundry cleaning washer dryer housewares",de("wlaundromatwasher",-1.58,-1.47,1.37),de("wlaundromatdryer",-.26,-1.46,1.32),de("cabinet dresser",1.44,-1.45,1.45),de("wlaundromatcart knitbasket",-1.16,.63,.97,21)),Et("fern","plants","garden bench","Indoor plants",hc,"garden foliage indoor plants bench potted trees",de("plbamboo pllemon plolive",-1.62,-1.11,2.12),de("bench",.02,.14,1.91),de("plfern plmonstera",1.74,-.6,1.58),de("plaloe pllavender",-1.43,1.03,.81)),Et("mini","knitting","maker room","Model workshop",Pi,"scale model kit hobby workshop craft miniature",de("kitdesk",-.82,-1.37,1.84),de("kitrack kitcabinet",1.57,-1.39,1.57),de("stool chair",-.64,.13,.89,8),de("kitbox kitrover kitplane",1.17,.77,.74,12))],Ef=[[101,100,15,19,21,50],[33,87,38,37,84],[0,4,99,109,95],[36,29,39,73],[7,71,3,5],[18,22,13,55,16],[35,24,59,106,32],[75,78,74,103],[63,62,14,58],[94,49,12,51],[108,31,30,25],[86,72,98,66]],bh={sleep:["knitbasket","plaloe"],salon:["plfern","ffloorlamp"],dine:["knitbasket","plaloe"],quarry:["trgemstone","trcrystals"],weave:["knityarn","knitbasket"],bloom:["plrose","plaloe"],read:["plfern","plaloe"],bunch:["plgrass","plaloe"],toys:["monstercrab","monsterrooster"]},Tf={sleep:[-1.82,.99],salon:[-2.25,-1.25],dine:[1.8,-1.23],quarry:[1.92,.81],weave:[-.4,1.17],bloom:[2.05,.95],read:[-1.73,.48],bunch:[-1.64,.94],toys:[1.96,.83]};function gc(i,e,t){let n="r4-"+e.id+"-"+t,a=Za.indexOf(e),r=uc(n),s=yh(t,a),o=[],l=new Set,c=[...e.slots];t%3===2&&bh[e.id]&&c.push(de(bh[e.id].join(" "),...Tf[e.id],.6,16));for(let d=0;d<c.length;d++){let u=c[d],p=Lt(r,u.pool),g=i.items[p],x=pc(i,p,t,r,s,!0);if(p==="blockbed"){let b=Ef[Ja.indexOf(s)];x.variant=b[Math.floor((t-1)/Ja.length)%b.length]}for(;l.has(p+":"+x.variant);)x.variant=(x.variant+1)%g.rows.length;l.add(p+":"+x.variant);let m=$r(u.size*(.93+.078*r())),f=d===0||u.z<-1.2?.03:.104;if(Object.assign(x,{x:$r(u.x+(r()-.5)*f),z:$r(u.z+(r()-.5)*f),size:m,turn:u.angle?Math.round(u.angle+(r()-.5)*9):0,price:Math.max(10,5*Math.round(m*(13+r()*6)))}),g.pack==="plants"&&(x.pot=e.kind==="Outdoors"?"none":Lt(r,["cream","clay"]),x.tint=x.pot==="none"?null:fc(s[8][d%3],r)),u.top.length){let b=Lt(r,u.top),w=pc(i,b,t,r,s,!0);x.items=[{...w,u:-.1,v:0,angle:Math.round(16*r()-8),size:b==="sewingmachine"?.59:b==="artbox"?.41:.31}]}o.push(x)}let h=kt.length+(t-1)*Za.length+a+1;return{id:n,generated:!0,template:e.frame,number:String(h),room:e.room,kind:e.kind,look:s[1],colours:s[8],name:Xa(e.id,t,"room4").toUpperCase(),title:s[0]+" "+e.title,items:o}}var xh="([1-9][0-9]{0,8})",Af=new RegExp("^r4-([a-z]+)-"+xh+"$"),Cf=new RegExp("^g4-([a-z0-9]+)-"+xh+"$");function bc(i,e){let t=Af.exec(e);if(!t)return;let n=Za.find(a=>a.id===t[1]);if(n)return gc(i,n,+t[2])}function vh(i,e){let t=Cf.exec(e.key);if(t&&t[1]===e.id)return mc(i,e.id,+t[2]).def;let n=/^(r4-[a-z]+-[0-9]{1,9})-([0-5])$/.exec(e.key);if(!n)return;let a=bc(i,n[1])?.items[+n[2]];if(a&&a.id===e.id)return a}var Tn=i=>{if(!i)throw Error("This recipe contains an unavailable model, colour or placement.")},Hn=(i,e,t,n=!1)=>(Tn(Number.isFinite(i)&&i>=e&&i<=t&&(!n||Number.isInteger(i))),i),$a=(i,e)=>(Tn(e.includes(i)),i);function _h(i,e,t,n){let a=i.items[t.id];t.variant=Hn(e.variant,0,a.rows.length-1,!0),Tn(e.tint===null||typeof e.tint=="string"&&/^#[a-fA-F0-9]{6}$/.test(e.tint)),t.tint=e.tint,t.pot=$a(e.pot,["cream","clay","none"]);let r=na(a,i);t.edits={};for(let[s,o]of Object.entries(e.edits)){let l=r.find(h=>h[0]===s)?.[2],c=n?.edits&&Object.hasOwn(n.edits,s)&&n.edits[s]===o;Tn(c||l&&(Array.isArray(l)?l.includes(o):typeof o=="string"&&Object.hasOwn(l,o))),t.edits[s]=o}}function Mh(i,e){Tn(e?.schema===1&&typeof e.id=="string"&&Object.hasOwn(i.items,e.id)&&typeof e.key=="string");let t=i.items[e.id],n=e.id==="ottoman"&&e.key==="bedroom-1"?{def:{id:"ottoman",arrange:"bed",label:"decorative daybed",edits:{hard:"oak",second:"ash",metal:"brass",cloth:"linen",accent:"ivory",pattern:"plain",pattern2:"plain",color:"sage",style:"square"}}}:null,a=vh(i,e),r=n||(a?{def:a}:null)||kt.flatMap(l=>l.items.map((c,h)=>({def:c,key:l.id+"-"+h}))).find(l=>l.key===e.key&&l.def.id===e.id);Tn(r||e.key==="piece-"+e.id);let s=aa(i,r?.def||{id:t.id},e.key);if(_h(i,e,s,r?.def),Tn(oi(e.price)),s.price=e.price,s.size=Hn(e.size,.1,4),s.finish=$a(e.finish,["original","linen","wool","wood","stone"]),s.smallLOD=!!e.smallLOD,s.cabinet){let l=e.cabinet,c=Ci.map(h=>h[1]);s.cabinet={preset:$a(l.preset,["friends","spa","pantry","minerals","empty"]),frame:$a(l.frame,c),back:$a(l.back,c),cols:Hn(l.cols,1,3,!0),rows:Hn(l.rows,2,4,!0)}}Tn(Array.isArray(e.decor)&&e.decor.length<=24);let o=new Set(["host"]);return s.decor=e.decor.map(l=>{Tn(typeof l.id=="string"&&Object.hasOwn(i.items,l.id)&&typeof l.uid=="string"&&/^p[0-9]{1,6}$/.test(l.uid)&&!o.has(l.uid)&&o.has(l.parent)),Tn(typeof l.surface=="string"&&/^(top|s[0-9]{1,2})$/.test(l.surface));let c=ia(i,{id:l.id});return _h(i,l,c,r?.def.items?.find(h=>h.id===l.id)),l.id==="idol"&&l.edits.figure==="owl"&&(c.edits.figure="owl"),o.add(l.uid),Object.assign(c,{uid:l.uid,parent:l.parent,surface:l.surface,angle:Hn(l.angle,-180,180),size:Hn(l.size,.04,1.2),u:Hn(l.u,-1,1),v:Hn(l.v,-1,1),lift:Hn(l.lift,0,1.2)})}),s}var ae=i=>document.querySelector(i),Qr=i=>[...document.querySelectorAll(i)],He=i=>String(i??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;"),Ka=i=>Number(i).toLocaleString("en-US"),Ke=i=>globalThis.GRUG.icon(i),es=i=>"\xA7"+Ka(i),Kr=i=>String(i).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g," ").trim(),Qa=(i,e)=>!e||Kr(e).split(" ").every(t=>Kr(i).includes(t)),An=i=>i.photo?`<img class="thumb" aria-hidden="true" alt="" src="./media/${i.photo}.webp">`:`<span aria-hidden="true" class="thumb" style="background-image:url(./media/goods-${Math.floor(i.cell/100)}.webp);background-position:${i.cell%10*100/9}% ${Math.floor(i.cell%100/10)*100/9}%"></span>`;function ra(i,e){let t=Xa(i.id,i.variant,i.arrange||i.key);return`<span class="label"><b>${He(t)}</b><span>${He(Ii(Bn(i,e)))}</span></span>`}var yc=(i,e,t)=>`<option value="${He(i)}"${String(i)===String(t)?" selected":""}>${He(e)}</option>`,Vn=(i,e,t)=>`<button type="button" class="icon" aria-label="${He(e)}" title="${He(e)}" ${t}>${Ke(i)}</button>`,sa=i=>`<img src="./media/${i.id}.webp?v=valley03" width="768" height="576" alt="${He(i.title)} showroom" loading="lazy" decoding="async">`;function Jt(i,e,t,n="plain"){return`<button type="button" class="btn ${n}" ${t}>${e?Ke(e):""}${He(i)}</button>`}function oa(i){i.open||i.showModal(),document.documentElement.classList.toggle("in-fp",!!ae(".fp dialog[open]"))}var Ni=i=>globalThis.structuredClone?structuredClone(i):JSON.parse(JSON.stringify(i));var If=(function(){var i="b9H79Tebbbe:6eO9Geueu9Geub9Gbb9Gsuuuuuuuuuuuu99uueu9Gvuuuuub9Gruuuuuuub9Gouuuuuue999Gvuuuuueu9Gzuuuuuuuuuuu99uuuub9Gquuuuuuu99uueu9GPuuuuuuuuuuu99uueu9Gquuuuuuuu99ueu9Gruuuuuu99eu9Gwuuuuuu99ueu9Giuuue999Gluuuueu9Gluuuub9GiuuueuiLQdilvorlwDiqkxmPszbHHbelve9Weiiviebeoweuec:G:Pdkr:Bdxo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bbz9TW79O9V9Wt9F79P9T9W29P9M95bw8E9TW79O9V9Wt9F79P9T9W29P9M959x9Pt9OcttV9P9I91tW7bD8A9TW79O9V9Wt9F79P9T9W29P9M959x9Pt9O9v9W9K9HtWbqQ9TW79O9V9Wt9F79P9T9W29P9M959t29V9W9W95bkX9TW79O9V9Wt9F79P9T9W29P9M959qV919UWbxQ9TW79O9V9Wt9F79P9T9W29P9M959q9V9P9Ut7bmX9TW79O9V9Wt9F79P9T9W29P9M959t9J9H2WbPa9TW79O9V9Wt9F9V9Wt9P9T9P96W9wWVtW94SWt9J9O9sW9T9H9Wbs59TW79O9V9Wt9F9NW9UWV9HtW9q9V79Pt9P9V9U9sW9T9H9Wbzl79IV9RbHDwebcekdCXqM;YeQdbk;A1er3ue99euE99Que9:r998Jjjjjbcj;sb9Rgs8Kjjjjbcbhzasc:Cefcbc;Kbz:tjjjb8AdnabaeSmbabaeadcdtzMjjjb8AkdnamcdGTmbalcrfci4cbyd1:jjjbHjjjjbbhHasc:Cefasyd;8egecdtfaHBdbasaecefBd;8ecbhlcbhednadTmbabheadhOinaHaeydbci4fcb86bbaeclfheaOcufgOmbkcbhlabheadhOinaHaeydbgAci4fgCaCRbbgCceaAcrGgAtV86bbaCcu7aA4ceGalfhlaeclfheaOcufgOmbkcualcdtalcFFFFi0Ehekaecbyd1:jjjbHjjjjbbhzasc:Cefasyd;8egecdtfazBdbasaecefBd;8ealcd4alfhOcehHinaHgecethHaeaO6mbkcbhXcuaecdtgOaecFFFFi0Ecbyd1:jjjbHjjjjbbhHasc:Cefasyd;8egAcdtfaHBdbasaAcefBd;8eaHcFeaOz:tjjjbhQdnadTmbaecufhLcbhKindndnaQabaXcdtfgYydbgAc:v;t;h;Ev2aLGgOcdtfgCydbgHcuSmbceheinazaHcdtfydbaASmdaOaefhHaecefheaQaHaLGgOcdtfgCydbgHcu9hmbkkazaKcdtfaABdbaCaKBdbaKhHaKcefhKkaYaHBdbaXcefgXad9hmbkkaQcbyd:m:jjjbH:bjjjbbasasyd;8ecufBd;8ekcbh8AcualcefgecdtaecFFFFi0Ecbyd1:jjjbHjjjjbbhXasc:Cefasyd;8egecdtfaXBdbasaXBdNeasaecefBd;8ecuadcitadcFFFFe0Ecbyd1:jjjbHjjjjbbhEasc:Cefasyd;8egecdtfaEBdbasaEBd:yeasaecefBd;8eascNefabadalcbz:cjjjbcualcdtgealcFFFFi0Eg3cbyd1:jjjbHjjjjbbhAasc:Cefasyd;8egHcdtfaABdbasaHcefBd;8ea3cbyd1:jjjbHjjjjbbhKasc:Cefasyd;8egHcdtfaKBdbasaHcefBd;8eaAaKaialavazasc:Cefz:djjjbalcbyd1:jjjbHjjjjbbh5asc:Cefasyd;8egHcdtfa5BdbasaHcefBd;8ea3cbyd1:jjjbHjjjjbbhHasc:Cefasyd;8egOcdtfaHBdbasaOcefBd;8ea3cbyd1:jjjbHjjjjbbhOasc:Cefasyd;8egCcdtfaOBdbasaCcefBd;8eaHcFeaez:tjjjbh8EaOcFeaez:tjjjbh8FdnalTmbaEcwfhaindnaXa8AgOcefg8AcdtfydbgCaXaOcdtgefydbgHSmbaCaH9RhhaEaHcitfhga8Faefh8Ja8Eaefh8KcbhQindndnagaQcitfydbgLaO9hmba8KaOBdba8JaOBdbxekdnaXaLcdtg8LfgeclfydbgHaeydbgeSmbaEaecitgCfydbaOSmeaHae9Rh8Maecu7aHfhYaaaCfhHcbheinaYaeSmeaecefheaHydbhCaHcwfhHaCaO9hmbkaea8M6meka8Fa8LfgeaOaLaeydbcuSEBdba8KaLaOa8KydbcuSEBdbkaQcefgQah9hmbkka8Aal9hmbkaAhHaKhOa8FhCa8EhQcbheindndnaeaHydbgL9hmbdnaeaOydbgL9hmbaQydbhLdnaCydbgYcu9hmbaLcu9hmba5aefcb86bbxikdnaYcuSmbaLcuSmbaeaYSmbaAaYcdtfydbaAaLcdtfydb9hmba5aefcd86bbxika5aefh8KdnaeaYSmbaeaLSmba8Kce86bbxika8Kcl86bbxdkdnaeaKaLcdtgYfydb9hmbdnaCydbg8KcuSmbaea8KSmbaQydbghcuSmbaeahSmba8FaYfydbggcuSmbagaLSmba8EaYfydbgYcuSmbaYaLSmbdnaAa8KcdtfydbgLaAaYcdtfydb9hmbaLaAahcdtfydbgYSmbaYaAagcdtfydb9hmba5aefcd86bbxlka5aefcl86bbxika5aefcl86bbxdka5aefcl86bbxeka5aefa5aLfRbb86bbkaHclfhHaOclfhOaCclfhCaQclfhQalaecefge9hmbkdnamcaGTmbaEcwfh8Jcbh8Nindndna5a8NfgyRbbg8Pc9:fPibebekdndndnaAa8Ncdtfydbgea8N9hmbdnaqmbcbhgxdkdnazTmbcbhga8NheinagaqazaecdtgefydbfRbbcdGce4VhgaKaefydbgea8N9hmbxikkcbhga8NheinagaqaefRbbcdGce4VhgaKaecdtfydbgea8N9hmbxdkka5aefRbbhexeka8NheindnaXaecdtgafgeclfydbgHaeydbgeSmbaHae9Rh8AaEaecitfh8MaAaafh8Lcbh8Kina8Ma8KcitfydbgYhednindnaXaecdtgLfgeclfydbgHaeydbgeSmbdnaAaEaecitgOfydbcdtfydba8LydbgQ9hmbcehexikaHae9Rhhaecu7aHfhCa8JaOfhHcbheinaCaeSmeaecefheaHydbhOaHcwfhHaAaOcdtfydbaQ9hmbkaeah6hexdkaKaLfydbgeaY9hmbkcbhekagaece7Vhga8Kcefg8Ka8A9hmbkkaKaafydbgea8N9hmbka8PciagceGEhekayae86bbka8Ncefg8Nal9hmbkkdnaqTmbdndnazTmbazheaAhHalhOindnaqaeydbfRbbceGTmba5aHydbfcl86bbkaeclfheaHclfhHaOcufgOmbxdkkaqheaAhHalhOindnaeRbbceGTmba5aHydbfcl86bbkaecefheaHclfhHaOcufgOmbkkaAhealhOa5hHindna5aeydbfRbbcl9hmbaHcl86bbkaeclfheaHcefhHaOcufgOmbkkamceGTmba5healhHindnaeRbbce9hmbaecl86bbkaecefheaHcufgHmbkkcbhIcualcx2alc;v:Q;v:Qe0Ecbyd1:jjjbHjjjjbbhaasc:Cefasyd;8egecdtfaaBdbasaecefBd;8easc:qefcbBdbas9cb83i1eaaaialavazasc1efz:ejjjbh8RdndnaDmbcbhycbhCxekcbhCawhecbhHindnaeIdbJbbbb9ETmbasaCcdtfaHBdbaCcefhCkaeclfheaDaHcefgH9hmbkcuaCal2gecdtaecFFFFi0Ecbyd1:jjjbHjjjjbbhyasc:Cefasyd;8egecdtfayBdbasaecefBd;8ealTmbdnaCmbcbhCxekarcd4h8KdnazTmbaCcdthhcbhXayhYinaoazaXcdtfydba8K2cdtfhLasheaYhHaChOinaHaLaeydbcdtgQfIdbawaQfIdbNUdbaeclfheaHclfhHaOcufgOmbkaYahfhYaXcefgXal9hmbxdkkaCcdthhcbhXayhYinaoaXa8K2cdtfhLasheaYhHaChOinaHaLaeydbcdtgQfIdbawaQfIdbNUdbaeclfheaHclfhHaOcufgOmbkaYahfhYaXcefgXal9hmbkkcualc8S2gHalc;D;O;f8U0EgQcbyd1:jjjbHjjjjbbheasc:Cefasyd;8egOcdtfaeBdbasaOcefBd;8eaecbaHz:tjjjbh8ScbhDcbh8KdnaCTmbcbhIaQcbyd1:jjjbHjjjjbbh8Kasc:Cefasyd;8egecdtfa8KBdbasaecefBd;8ea8KcbaHz:tjjjb8AcuaCal2gecltgHaecFFFFb0Ecbyd1:jjjbHjjjjbbhDasc:Cefasyd;8egecdtfaDBdbasaecefBd;8eaDcbaHz:tjjjb8AamcjjjjdGTmbcualcltgealcFFFFb0Ecbyd1:jjjbHjjjjbbhIasc:Cefasyd;8egHcdtfaIBdbasaHcefBd;8eaIcbaez:tjjjb8AkdnadTmbcbhLabhHinaaaHclfydbgXcx2fgeIdbaaaHydbgYcx2fgOIdbgR:tg8UaaaHcwfydbghcx2fgQIdlaOIdlg8V:tg8WNaQIdbaR:tg8XaeIdla8V:tg8YN:tg8Zh80aeIdwaOIdwg81:tgBa8XNaQIdwa81:tg83a8UN:tgUh8Xa8Ya83Na8WaBN:tg8Yh8Udna8Za8ZNa8Ya8YNaUaUNMM:rgBJbbbb9EgOTmba8ZaB:vh80aUaB:vh8Xa8YaB:vh8Uka8SaAaYcdtfydbgQc8S2fgea8UaB:rg8Wa8UNNg85aeIdbMUdbaea8Xa8Wa8XNg86Ng87aeIdlMUdlaea80a8Wa80Ng83Ng88aeIdwMUdwaea86a8UNg86aeIdxMUdxaea83a8UNg89aeIdzMUdzaea83a8XNg8:aeIdCMUdCaea8Ua8Wa80a81Na8UaRNa8Va8XNMM:mgZNg83Ng8UaeIdKMUdKaea8Xa83Ng8XaeId3MUd3aea80a83Ng80aeIdaMUdaaea83aZNg83aeId8KMUd8Kaea8WaeIdyMUdya8SaAaXcdtfydbgXc8S2fgea85aeIdbMUdbaea87aeIdlMUdlaea88aeIdwMUdwaea86aeIdxMUdxaea89aeIdzMUdzaea8:aeIdCMUdCaea8UaeIdKMUdKaea8XaeId3MUd3aea80aeIdaMUdaaea83aeId8KMUd8Kaea8WaeIdyMUdya8SaAahcdtfydbgYc8S2fgea85aeIdbMUdbaea87aeIdlMUdlaea88aeIdwMUdwaea86aeIdxMUdxaea89aeIdzMUdzaea8:aeIdCMUdCaea8UaeIdKMUdKaea8XaeId3MUd3aea80aeIdaMUdaaea83aeId8KMUd8Kaea8WaeIdyMUdydnaITmbdnaOTmba8ZaB:vh8ZaUaB:vhUa8YaB:vh8YkaIaQcltfgeaBJbbbZNg8UaUNg8WaeIdlMUdlaea8Ua8ZNg8XaeIdwMUdwaea8Ua8YNg80aeIdbMUdbaea8UaR:ma8YNaUa8VN:ta81a8ZN:tNg8UaeIdxMUdxaIaXcltfgea8WaeIdlMUdlaea8XaeIdwMUdwaea80aeIdbMUdbaea8UaeIdxMUdxaIaYcltfgea8WaeIdlMUdlaea8XaeIdwMUdwaea80aeIdbMUdbaea8UaeIdxMUdxkaHcxfhHaLcifgLad6mbkkdnalTmbJ;n;m;m89J:v:;;w8ZamczGEh8YcbhOaAhQaahHa8SheindnaOaQydb9hmbaecxfgLaLIdbJbbbbMUdbaeczfgLaLIdbJbbbbMUdbaecCfgLaLIdbJbbbbMUdbaea8YaecyfgLIdbg8ZNg8UaeIdbMUdbaeclfgXa8UaXIdbMUdbaecwfgXa8UaXIdbMUdbaecKfgXaXIdbaHIdbg8Xa8UN:tUdbaHcwfIdbh8Waec3fgXaXIdba8UaHclfIdbg80N:tUdbaecafgXaXIdba8Ua8WN:tUdbaec8KfgXIdbhUaLa8Za8UMUdbaXaUa8Ua8Wa8WNa8Xa8XNa80a80NMMNMUdbkaQclfhQaHcxfhHaec8SfhealaOcefgO9hmbkkdnadTmbcbhhabhYinabahcdtfhXcbhHina5aXaHc:G1jjbfydbcdtfydbgOfRbbhedndna5aYaHfydbgQfRbbgLc99fcFeGcpe0mbaec99fcFeGc;:e6mekdnaLcufcFeGce0mba8EaQcdtfydbaO9hmekdnaecufcFeGce0mba8FaOcdtfydbaQ9hmekJbbacJbbacJbbbZaecFeGceSEaLcFeGceSEh88aaaOcx2fgeIdwaaaQcx2fgLIdwgB:tg80:mh86aeIdlaLIdlg83:tg8Z:mh89aeIdbaLIdbgR:tgU:mh8:dnaaaXaHc:K1jjbfydbcdtfydbcx2fgeIdwaB:tg8Va80a80NaUaUNa8Za8ZNMMg8YNa8Va80NaeIdbaR:tg81aUNa8ZaeIdla83:tg85NMMg8Wa80N:tg8Xa8XNa81a8YNa8WaUN:tg8Ua8UNa85a8YNa8Wa8ZN:tg8Wa8WNMM:rg87Jbbbb9ETmba8Xa87:vh8Xa8Wa87:vh8Wa8Ua87:vh8Uka88a8Y:rNg8Ya8XaBNa8UaRNa83a8WNMM:mgZNg87aZNhZa8Xa87Nhna8Wa87Nhca8Ua87Nh9ca8Ya8XNg87a8WNhJa87a8UNh9ea8Ya8WNgTa8UNhSa8Xa87Nh87a8WaTNhTa8Ua8Ya8UNNh9hdnaUa85Na81a89NMg8Xa8XNa8Za8VNa85a86NMg8Ua8UNa80a81Na8Va8:NMg8Wa8WNMM:rg80Jbbbb9ETmba8Xa80:vh8Xa8Wa80:vh8Wa8Ua80:vh8Uka8SaAaQcdtfydbc8S2fgeaeIdba9ha8Ua88a80:rNg80a8UNNMgUMUdbaeaTa8Wa80a8WNg8VNMg81aeIdlMUdlaea87a8Xa80a8XNg8ZNMg85aeIdwMUdwaeaSa8Va8UNMg8VaeIdxMUdxaea9ea8Za8UNMg87aeIdzMUdzaeaJa8Za8WNMg8ZaeIdCMUdCaea9ca8Ua80a8XaBNa8UaRNa83a8WNMMgB:mNg80NMg8UaeIdKMUdKaeaca8Wa80NMg8WaeId3MUd3aeana8Xa80NMg8XaeIdaMUdaaeaZaBa80N:tg80aeId8KMUd8Kaea8YJbbbbMg8YaeIdyMUdya8SaAaOcdtfydbc8S2fgeaUaeIdbMUdbaea81aeIdlMUdlaea85aeIdwMUdwaea8VaeIdxMUdxaea87aeIdzMUdzaea8ZaeIdCMUdCaea8UaeIdKMUdKaea8WaeId3MUd3aea8XaeIdaMUdaaea80aeId8KMUd8Kaea8YaeIdyMUdykaHclfgHcx9hmbkaYcxfhYahcifghad6mbkaCTmbcbhYinJbbbbh8YaaabaYcdtfgeclfydbghcx2fgHIdwaaaeydbggcx2fgOIdwg81:tg8Wa8WNaHIdbaOIdbg85:tg8Xa8XNaHIdlaOIdlg87:tg80a80NMMgRaaaecwfydbgEcx2fgeIdwa81:tg8ZNa8Wa8Wa8ZNa8XaeIdba85:tgUNa80aeIdla87:tgBNMMg8UN:tJbbbbJbbjZaRa8Za8ZNaUaUNaBaBNMMg8VNa8Ua8UN:tg83:va83Jbbbb9BEg83Nh89a8Va8WNa8Za8UN:ta83Nh8:aRaBNa80a8UN:ta83NhZa8Va80NaBa8UN:ta83NhnaRaUNa8Xa8UN:ta83Nhca8Va8XNaUa8UN:ta83Nh9ca8XaBNaUa80N:tg8Ua8UNa80a8ZNaBa8WN:tg8Ua8UNa8WaUNa8Za8XN:tg8Ua8UNMM:rJbbbZNh8UayagaC2g8LcdtfhHayaEaC2g8JcdtfhOayahaC2g8AcdtfhQa81:mhJa87:mh9ea85:mhTcbhLaChXJbbbbhBJbbbbh83JbbbbhRJbbbbh8VJbbbbh81Jbbbbh85Jbbbbh87Jbbbbh88Jbbbbh86inascjdfaLfgecwfa8Ua8:aQIdbaHIdbg8Z:tg80Na89aOIdba8Z:tgUNMg8WNUdbaeclfa8Uana80NaZaUNMg8XNUdbaea8Ua9ca80NacaUNMg80NUdbaecxfa8UaJa8WNa9ea8XNa8ZaTa80NMMMg8ZNUdba8Ua8Wa8XNNa8VMh8Va8Ua8Wa80NNa81Mh81a8Ua8Xa80NNa85Mh85a8Ua8Za8ZNNa8YMh8Ya8Ua8Wa8ZNNaBMhBa8Ua8Xa8ZNNa83Mh83a8Ua80a8ZNNaRMhRa8Ua8Wa8WNNa87Mh87a8Ua8Xa8XNNa88Mh88a8Ua80a80NNa86Mh86aHclfhHaQclfhQaOclfhOaLczfhLaXcufgXmbka8Kagc8S2fgea86aeIdbMUdbaea88aeIdlMUdlaea87aeIdwMUdwaea85aeIdxMUdxaea81aeIdzMUdzaea8VaeIdCMUdCaeaRaeIdKMUdKaea83aeId3MUd3aeaBaeIdaMUdaaea8YaeId8KMUd8Kaea8UaeIdyMUdya8Kahc8S2fgea86aeIdbMUdbaea88aeIdlMUdlaea87aeIdwMUdwaea85aeIdxMUdxaea81aeIdzMUdzaea8VaeIdCMUdCaeaRaeIdKMUdKaea83aeId3MUd3aeaBaeIdaMUdaaea8YaeId8KMUd8Kaea8UaeIdyMUdya8KaEc8S2fgea86aeIdbMUdbaea88aeIdlMUdlaea87aeIdwMUdwaea85aeIdxMUdxaea81aeIdzMUdzaea8VaeIdCMUdCaeaRaeIdKMUdKaea83aeId3MUd3aeaBaeIdaMUdaaea8YaeId8KMUd8Kaea8UaeIdyMUdyaDa8LcltfhXcbhHaChQinaXaHfgeascjdfaHfgOIdbaeIdbMUdbaeclfgLaOclfIdbaLIdbMUdbaecwfgLaOcwfIdbaLIdbMUdbaecxfgeaOcxfIdbaeIdbMUdbaHczfhHaQcufgQmbkaDa8AcltfhXcbhHaChQinaXaHfgeascjdfaHfgOIdbaeIdbMUdbaeclfgLaOclfIdbaLIdbMUdbaecwfgLaOcwfIdbaLIdbMUdbaecxfgeaOcxfIdbaeIdbMUdbaHczfhHaQcufgQmbkaDa8JcltfhXcbhHaChQinaXaHfgeascjdfaHfgOIdbaeIdbMUdbaeclfgLaOclfIdbaLIdbMUdbaecwfgLaOcwfIdbaLIdbMUdbaecxfgeaOcxfIdbaeIdbMUdbaHczfhHaQcufgQmbkaYcifgYad6mbkkcbhOdndnamcwGg9imbJbbbbhRcbh6cbh9kcbh0xekcbh6a3cbyd1:jjjbHjjjjbbh0asc:Cefasyd;8egecdtfa0BdbasaecefBd;8ecua0alabadaAz:fjjjbgQcltaQcjjjjiGEcbyd1:jjjbHjjjjbbh9kasc:Cefasyd;8egecdtfa9kBdbasaecefBd;8ea9kaQa0aaalz:gjjjbJFFuuhRaQTmba9kheaQhHinaeIdbg8UaRaRa8U9EEhRaeclfheaHcufgHmbkaQh6kasydNeh9mdnalTmba9mclfhea9mydbhQa5hHalhLcbhOincbaeydbgXaQ9RaHRbbcpeGEaOfhOaHcefhHaeclfheaXhQaLcufgLmbkaOce4hOkcuadaO9Rcifg9ncx2a9nc;v:Q;v:Qe0Ecbyd1:jjjbHjjjjbbh9oasc:Cefasyd;8egecdtfa9oBdbasaecefBd;8ecua9ncdta9ncFFFFi0Ecbyd1:jjjbHjjjjbbh9pasc:Cefasyd;8egecdtfa9pBdbasaecefBd;8ea3cbyd1:jjjbHjjjjbbh8Pasc:Cefasyd;8egecdtfa8PBdbasaecefBd;8ealcbyd1:jjjbHjjjjbbh9qasc:Cefasyd;8egecdtfa9qBdbasaecefBd;8eaxaxNa8RJbbjZamclGEgnanN:vh88Jbbbbh86dnadak9nmbdna9nci6mbasyd:yeh9raCclth9sa9ocwfh9tJbbbbh87Jbbbbh86inascNefabadalaAz:cjjjbabhgcbh8Ncbh3inaba3cdtfh8LcbheindnaAagaefydbgOcdtghfydbgQaAa8Laec:W1jjbfydbcdtfydbgHcdtgEfydbgLSmba5aHfRbbgYcv2a5aOfRbbgXfc;a1jjbfRbbg8AaXcv2aYfg8Jc;a1jjbfRbbg8MVcFeGTmbdnaLaQ9nmba8Jc;G1jjbfRbbcFeGmekdnaXcufcFeGce0mbaYTmba8EahfydbaH9hmekdnaXTmbaYcufcFeGce0mba8FaEfydbaO9hmeka9oa8Ncx2fgQaHaOa8McFeGgLEBdlaQaOaHaLEBdbaQaLa8AGcb9hBdwa8Ncefh8Nkaeclfgecx9hmbkdna3cifg3ad9pmbagcxfhga8Ncifa9n9nmekka8NTmdcbh8Jina8SaAa9oa8Jcx2fghydbgLcdtgQfydbggc8S2fgeIdwaaahydlgXcx2fgHIdwg8XNaeIdzaHIdbg80NaeIdaMg8Ua8UMMa8XNaeIdlaHIdlg8ZNaeIdCa8XNaeId3Mg8Ua8UMMa8ZNaeIdba80NaeIdxa8ZNaeIdKMg8Ua8UMMa80NaeId8KMMM:lh8UJbbbbJbbjZaeIdyg8W:va8WJbbbb9BEh8Wdndnahydwg8LmbJFFuuh83xekJbbbbJbbjZa8SaAaXcdtfydbc8S2fgeIdygU:vaUJbbbb9BEaeIdwaaaLcx2fgHIdwgUNaeIdzaHIdbg8YNaeIdaMgBaBMMaUNaeIdlaHIdlgBNaeIdCaUNaeId3MgUaUMMaBNaeIdba8YNaeIdxaBNaeIdKMgUaUMMa8YNaeId8KMMM:lNh83ka8Wa8UNhBdnaCTmba8KaLc8S2fgOIdwa8XNaOIdza80NaOIdaMg8Ua8UMMa8XNaOIdla8ZNaOIdCa8XNaOId3Mg8Ua8UMMa8ZNaOIdba80NaOIdxa8ZNaOIdKMg8Ua8UMMa80NaOId8KMMMh8UayaXaC2gYcdtfhHaDaLaC2gEcltfheaOIdyhUaChOinaHIdbg8Wa8WaUNaecxfIdba8XaecwfIdbNa80aeIdbNa8ZaeclfIdbNMMMg8Wa8WM:tNa8UMh8UaHclfhHaeczfheaOcufgOmbkdndna8LmbJbbbbh8Wxeka8KaXc8S2fgOIdwaaaLcx2fgeIdwg80NaOIdzaeIdbg8ZNaOIdaMg8Wa8WMMa80NaOIdlaeIdlgUNaOIdCa80NaOId3Mg8Wa8WMMaUNaOIdba8ZNaOIdxaUNaOIdKMg8Wa8WMMa8ZNaOId8KMMMh8WayaEcdtfhHaDaYcltfheaOIdyh8YaChOinaHIdbg8Xa8Xa8YNaecxfIdba80aecwfIdbNa8ZaeIdbNaUaeclfIdbNMMMg8Xa8XM:tNa8WMh8WaHclfhHaeczfheaOcufgOmbka8W:lh8WkaBa8U:lMhBa83a8WMh83dndndna5aLfRbbc9:fPddbekaKaQfydbgQaLSmbaAaXcdtfydbhEindndna8EaQcdtgYfydbgecuSmbaAaecdtfydbaESmekdna8FaYfydbgecuSmbaAaecdtfydbaESmekaXheka8KaQc8S2fgOIdwaaaecx2fgHIdwg8XNaOIdzaHIdbg80NaOIdaMg8Ua8UMMa8XNaOIdlaHIdlg8ZNaOIdCa8XNaOId3Mg8Ua8UMMa8ZNaOIdba80NaOIdxa8ZNaOIdKMg8Ua8UMMa80NaOId8KMMMh8UayaeaC2cdtfhHaDaQaC2cltfheaOIdyhUaChOinaHIdbg8Wa8WaUNaecxfIdba8XaecwfIdbNa80aeIdbNa8ZaeclfIdbNMMMg8Wa8WM:tNa8UMh8UaHclfhHaeczfheaOcufgOmbkaBa8U:lMhBaKaYfydbgQaL9hmbkka5aXfRbbci9hmea8LTmeaKaXcdtfydbgQaXSmeindndna8EaQcdtgYfydbgecuSmbaAaecdtfydbagSmekdna8FaYfydbgecuSmbaAaecdtfydbagSmekaLheka8KaQc8S2fgOIdwaaaecx2fgHIdwg8XNaOIdzaHIdbg80NaOIdaMg8Ua8UMMa8XNaOIdlaHIdlg8ZNaOIdCa8XNaOId3Mg8Ua8UMMa8ZNaOIdba80NaOIdxa8ZNaOIdKMg8Ua8UMMa80NaOId8KMMMh8UayaeaC2cdtfhHaDaQaC2cltfheaOIdyhUaChOinaHIdbg8Wa8WaUNaecxfIdba8XaecwfIdbNa80aeIdbNa8ZaeclfIdbNMMMg8Wa8WM:tNa8UMh8UaHclfhHaeczfheaOcufgOmbka83a8U:lMh83aKaYfydbgQaX9hmbxdkkdna8Fa8Ea8EaQfydbaXSEaKaQfydbgYcdtfydbgQcu9hmbaKaXcdtfydbhQka8KaYc8S2fgOIdwaaaQcx2fgeIdwg8XNaOIdzaeIdbg80NaOIdaMg8Ua8UMMa8XNaOIdlaeIdlg8ZNaOIdCa8XNaOId3Mg8Ua8UMMa8ZNaOIdba80NaOIdxa8ZNaOIdKMg8Ua8UMMa80NaOId8KMMMh8UayaQaC2ggcdtfhHaDaYaC2gEcltfheaOIdyhUaChOinaHIdbg8Wa8WaUNaecxfIdba8XaecwfIdbNa80aeIdbNa8ZaeclfIdbNMMMg8Wa8WM:tNa8UMh8UaHclfhHaeczfheaOcufgOmbkdndna8LmbJbbbbh8Wxeka8KaQc8S2fgOIdwaaaYcx2fgeIdwg80NaOIdzaeIdbg8ZNaOIdaMg8Wa8WMMa80NaOIdlaeIdlgUNaOIdCa80NaOId3Mg8Wa8WMMaUNaOIdba8ZNaOIdxaUNaOIdKMg8Wa8WMMa8ZNaOId8KMMMh8WayaEcdtfhHaDagcltfheaOIdyh8YaChOinaHIdbg8Xa8Xa8YNaecxfIdba80aecwfIdbNa8ZaeIdbNaUaeclfIdbNMMMg8Xa8XM:tNa8WMh8WaHclfhHaeczfheaOcufgOmbka8W:lh8WkaBa8U:lMhBa83a8WMh83kaha83aBa83aB9DgeEUdwahaLaXaea8Lcb9hGgeEBdlahaXaLaeEBdba8Jcefg8Ja8N9hmbkascjdfcbcj;qbz:tjjjb8Aa9thea8NhHinascjdfaeydbcA4cF8FGgOcFAaOcFA6EcdtfgOaOydbcefBdbaecxfheaHcufgHmbkcbhecbhHinascjdfaefgOydbhQaOaHBdbaQaHfhHaeclfgecj;qb9hmbkcbhea9thHinascjdfaHydbcA4cF8FGgOcFAaOcFA6EcdtfgOaOydbgOcefBdba9paOcdtfaeBdbaHcxfhHa8Naecefge9hmbkadak9RgOci9Uh9udnalTmbcbhea8PhHinaHaeBdbaHclfhHalaecefge9hmbkkcbh9va9qcbalz:tjjjbh9waOcO9Uh9xa9uce4h9ycbh3cbh8Adnina9oa9pa8Acdtfydbcx2fg8JIdwg8Ua889Emea3a9u9pmeJFFuuh8Wdna9ya8N9pmba9oa9pa9ycdtfydbcx2fIdwJbb;aZNh8Wkdna8Ua8W9ETmba8Ua869ETmba3a9x0mdkdna9waAa8Jydlg8Mcdtg9zfgEydbgQfg9ARbba9waAa8Jydbggcdtg9Bfydbgefg9CRbbVmba5agfRbbh9Ddna9maecdtfgHclfydbgOaHydbgHSmbaOaH9RhLaaaQcx2fhYaaaecx2fhha9raHcitfhecbhHceh8Ldnindna8PaeydbcdtfydbgOaQSmba8PaeclfydbcdtfydbgXaQSmbaOaXSmbaaaXcx2fgXIdbaaaOcx2fgOIdbg8X:tg8UahIdlaOIdlg80:tg8YNahIdba8X:tgBaXIdla80:tg8WN:tg8Za8UaYIdla80:tg83NaYIdba8X:tg8Va8WN:tg80Na8WahIdwaOIdwgU:tg81Na8YaXIdwaU:tg8XN:tg8Ya8WaYIdwaU:tg85Na83a8XN:tg8WNa8XaBNa81a8UN:tgUa8Xa8VNa85a8UN:tg8UNMMa8Za8ZNa8Ya8YNaUaUNMMa80a80Na8Wa8WNa8Ua8UNMMN:rJbbj8:N9FmdkaecwfheaHcefgHaL6h8LaLaH9hmbkka8LceGTmba9ycefh9yxekdndndndna9Dc9:fPdebdkagheinaEydbhOdndna8EaecdtgHfydbgecuSmbaAaecdtfydbaOSmekdna8FaHfydbgecuSmbaAaecdtfydbaOSmeka8Mheka8PaHfaeBdbaKaHfydbgeag9hmbxikkdna8Fa8Ea8Ea9Bfydba8MSEaKa9Bfydbggcdtfydbgecu9hmbaKa9zfydbheka8Pa9Bfa8MBdbaeh8Mka8Pagcdtfa8MBdbka9Cce86bba9Ace86bba8JIdwg8Ua86a86a8U9DEh86a9vcefh9vcecda9DceSEa3fh3ka8Acefg8Aa8N9hmbkka9vTmddnalTmbcbhXcbhhindna8PahcdtgefydbgOahSmbaAaOcdtfydbhgdnahaAaefydb9hgEmba8Sagc8S2fgea8Sahc8S2fgHIdbaeIdbMUdbaeaHIdlaeIdlMUdlaeaHIdwaeIdwMUdwaeaHIdxaeIdxMUdxaeaHIdzaeIdzMUdzaeaHIdCaeIdCMUdCaeaHIdKaeIdKMUdKaeaHId3aeId3MUd3aeaHIdaaeIdaMUdaaeaHId8KaeId8KMUd8KaeaHIdyaeIdyMUdyaITmbaIagcltfgeaIahcltfgHIdbaeIdbMUdbaeaHIdlaeIdlMUdlaeaHIdwaeIdwMUdwaeaHIdxaeIdxMUdxkaCTmba8KaOc8S2fgea8Kahc8S2g8LfgHIdbaeIdbMUdbaeaHIdlaeIdlMUdlaeaHIdwaeIdwMUdwaeaHIdxaeIdxMUdxaeaHIdzaeIdzMUdzaeaHIdCaeIdCMUdCaeaHIdKaeIdKMUdKaeaHId3aeId3MUd3aeaHIdaaeIdaMUdaaeaHId8KaeId8KMUd8KaeaHIdyaeIdyMUdya9saO2hYaDhHaChQinaHaYfgeaHaXfgOIdbaeIdbMUdbaeclfgLaOclfIdbaLIdbMUdbaecwfgLaOcwfIdbaLIdbMUdbaecxfgeaOcxfIdbaeIdbMUdbaHczfhHaQcufgQmbkaEmbJbbbbJbbjZa8Sa8LfgeIdyg8U:va8UJbbbb9BEaeIdwaaagcx2fgHIdwg8UNaeIdzaHIdbg8WNaeIdaMg8Xa8XMMa8UNaeIdlaHIdlg8XNaeIdCa8UNaeId3Mg8Ua8UMMa8XNaeIdba8WNaeIdxa8XNaeIdKMg8Ua8UMMa8WNaeId8KMMM:lNg8Ua87a87a8U9DEh87kaXa9sfhXahcefghal9hmbkcbhHa8EheindnaeydbgOcuSmbdnaHa8PaOcdtgQfydbgO9hmbcuhOa8EaQfydbgQcuSmba8PaQcdtfydbhOkaeaOBdbkaeclfhealaHcefgH9hmbkcbhHa8FheindnaeydbgOcuSmbdnaHa8PaOcdtgQfydbgO9hmbcuhOa8FaQfydbgQcuSmba8PaQcdtfydbhOkaeaOBdbkaeclfhealaHcefgH9hmbkka87a86aCEh87cbhHabhecbhOindnaAa8PaeydbcdtfydbgXcdtfydbgQaAa8PaeclfydbcdtfydbgYcdtfydbgLSmbaQaAa8PaecwfydbcdtfydbggcdtfydbghSmbaLahSmbabaHcdtfgQaXBdbaQcwfagBdbaQclfaYBdbaHcifhHkaecxfheaOcifgOad6mbkdndna9imbaHhdxekdnaHak0mbaHhdxekdnaRa879FmbaHhdxekJFFuuhRcbhdabhecbhOindna9ka0aeydbgQcdtfydbcdtfIdbg8Ua879ETmbaeclf8Pdbh9EabadcdtfgLaQBdbaLclfa9E83dba8UaRaRa8U9EEhRadcifhdkaecxfheaOcifgOaH6mbkkadak0mbxdkkascNefabadalaAz:cjjjbkdndnadak0mbadhhxekdna9imbadhhxekdnaRa889FmbadhhxekcehLinaRJbb;aZNg8Ua88a8Ua889DEh8XJbbbbh8Udna6Tmba9khea6hHinaeIdbg8Wa8Ua8Wa8X9FEa8Ua8Wa8U9EEh8UaeclfheaHcufgHmbkkJFFuuhRcbhhabhecbhHindna9ka0aeydbgOcdtfydbcdtfIdbg8Wa8X9ETmbaeclf8Pdbh9EabahcdtfgQaOBdbaQclfa9E83dba8WaRaRa8W9EEhRahcifhhkaecxfheaHcifgHad6mbkdnaLahad9hVceGmbadhhxdka8Ua86a86a8U9DEh86ahak9nmecbhLahhdaRa889FmbkkdnamcjjjjdGTmba9qcbalz:tjjjbh8LdnahTmbabheahhHina8LaeydbgOfce86bba8LaAaOcdtfydbfce86bbaeclfheaHcufgHmbkkascNefabahalaAz:cjjjbdndndnalTmbcbhQasyd:yehEindna8LaQfRbbTmbdna5aQfRbbgecl0mbceaetcQGmekdnaAaQcdtgXfydbgeaQSmbaaaQcx2fgHaaaecx2fge8Pdb83dbaHcwfaecwfydbBdbxeka8SaQc8S2fgLIdyg9ca9cJL:3;rUNg8UMh88aLIdwg9ha8UMhRaLIdlgxa8UMh8VaLIdbg9Fa8UMhUaLIdag9Ga8UaaaQcx2fggIdwg89N:th81aLId3g9Ha8UagIdlg8:N:th85aLIdKg9IagIdbgZa8UN:th8YJbbbbhcaLIdCg9JJbbbbMh87aLIdzg9KJbbbbMhBaLIdxgWJbbbbMh83dndnaCTmbaQhOinJbbbba88a8KaOc8S2fgHIdyg8U:va8UJbbbb9BEh8UaDaOaC2cltfheaHIdaa88Na81Mh81aHId3a88Na85Mh85aHIdKa88Na8YMh8YaHIdCa88Na87Mh87aHIdza88NaBMhBaHIdxa88Na83Mh83aHIdwa88NaRMhRaHIdla88Na8VMh8VaHIdba88NaUMhUaChHina81aecxfIdbg8ZaecwfIdbg8WNa8UN:th81a85a8ZaeclfIdbg8XNa8UN:th85a87a8Wa8XNa8UN:th87aUaeIdbg80a80Na8UN:thUa8Ya8Za80Na8UN:th8YaBa8Wa80Na8UN:thBa83a8Xa80Na8UN:th83aRa8Wa8WNa8UN:thRa8Va8Xa8XNa8UN:th8VaeczfheaHcufgHmbkaKaOcdtfydbgOaQ9hmbkaITmbaIaQcltfgeIdxhSaeIdwhJaeIdlh9eaeIdbh8UxekJbbbbhSJbbbbhJJbbbbh9eJbbbbh8UkaBaU:vg8Xa8YNa81:ta87aBa83aU:vg8WN:tg81a8Va83a8WN:tg8Z:vg80a8Wa8YNa85:tg8VN:th85aJa8Ua8XN:ta9ea8Ua8WN:tg83a80N:tg87aRaBa8XN:ta81a80N:tgB:vgR:mh81a83a8Z:vgJ:mh9ednJbbbba8Ua8UaU:vgTN:ta83aJN:ta87aRN:tg83:la88J:983:g81Ng8U9ETmba81a85Na9ea8VNaTa8YNaS:tMMa83:vhckaU:la8U9ETmba8Z:la8U9ETmbaB:la8U9ETmbaT:macNa8X:ma81acNa85aB:vMgBNa8W:ma9eacNa80:maBNa8Va8Z:vMMg87Na8Y:maU:vMMMh88a9maXfgeclfydbgHaeydbge9RhYaEaecitfhXJbbbbh8UdnaHaeSg8JmbJbbbbh8UaXheaYhOinaaaeclfydbcx2fgHIdwa89:tg8Wa8WNaHIdbaZ:tg8Wa8WNaHIdla8::tg8Wa8WNMMg8Waaaeydbcx2fgHIdwa89:tg8Xa8XNaHIdbaZ:tg8Xa8XNaHIdla8::tg8Xa8XNMMg8Xa8Ua8Ua8X9DEg8Ua8Ua8W9DEh8UaecwfheaOcufgOmbkkaBa89:tg8Wa8WNa88aZ:tg8Wa8WNa87a8::tg8Wa8WNMMa8U:rg8Ua8UN9EmbaLId8Khcdna8JmbcbhOcehLdninaaaXclfydbcx2fgeIdbaaaXydbcx2fgHIdbg8X:tg8Ua8:aHIdlg80:tg8YNaZa8X:tg83aeIdla80:tg8WN:tg8Za8Ua87a80:tgRNa88a8X:tg8Va8WN:tg80Na8Wa89aHIdwgU:tg81Na8YaeIdwaU:tg8XN:tg8Ya8WaBaU:tg85NaRa8XN:tg8WNa8Xa83Na81a8UN:tgUa8Xa8VNa85a8UN:tg8UNMMa8Za8ZNa8Ya8YNaUaUNMMa80a80Na8Wa8WNa8Ua8UNMMN:rJbbj8:N9FmeaXcwfhXaOcefgOaY6hLaYaO9hmbkkaLceGmekJbbbbJbbjZa9c:va9cJbbbb9BEg8Ua9haBNa9Ka88Na9GMg8Wa8WMMaBNaxa87Na9JaBNa9HMg8Wa8WMMa87Na9Fa88NaWa87Na9IMg8Wa8WMMa88NacMMM:lNa8Ua9ha89Na9KaZNa9GMg8Wa8WMMa89Naxa8:Na9Ja89Na9HMg8Wa8WMMa8:Na9FaZNaWa8:Na9IMg8Wa8WMMaZNacMMM:lNJbb;aZNJ:983:g81M9EmbagaBUdwaga87Udlaga88UdbkaQcefgQal9hmbkaCTmecbhLindna8LaLfRbbTmbaAaLcdtgefydbaL9hmba5aLfhEaaaLcx2fhOaKaefh8JayaLaC2cdtfh8AcbhgincuhQdnaERbbci9hmbaLhQa8JydbgeaLSmbayagcdtgHfhXa8AaHfIdbh8UaLhQinaQhHcuhQdnaXaeaC2cdtfIdba8U9CmbaHcuSmbaHhQa8Kaec8S2fIdya8KaHc8S2fIdy9ETmbaehQkaKaecdtfydbgeaL9hmbkkayagcdtfhXaDagcltfhYaLheinaXaeaC2cdtfJbbbbJbbjZa8KaeaQaQcuSEgHc8S2fIdyg8U:va8UJbbbb9BEaYaHaC2cltfgHIdwaOIdwNaHIdbaOIdbNaHIdlaOIdlNMMaHIdxMNUdbaKaecdtfydbgeaL9hmbkagcefggaC9hmbkkaLcefgLalSmixbkkaCmekcbhCkaiavaoarawaCalaaayazasa8Rasc1efa5a8Laqz:hjjjbkdnamcjjjjlGTmbazmbahTmbcbhQabheina5aeydbgAfRbbc3thLaecwfgKydbhHdndna8EaAcdtgYfydbaeclfgXydbgOSmbcbhCa8FaOcdtfydbaA9hmekcjjjj94hCkaeaLaCVaAVBdba5aOfRbbc3thLdndna8EaOcdtfydbaHSmbcbhCa8FaHcdtfydbaO9hmekcjjjj94hCkaXaLaCVaOVBdba5aHfRbbc3thCdndna8EaHcdtfydbaASmbcbhOa8FaYfydbaH9hmekcjjjj94hOkaKaCaOVaHVBdbaecxfheaQcifgQah6mbkkdnazTmbahTmbahheinabazabydbcdtfydbBdbabclfhbaecufgembkkdnaPTmbaPana86:rNUdbkasyd;8egecdtasc:Ceffc98fhHdninaeTmeaHydbcbyd:m:jjjbH:bjjjbbaHc98fhHaecufhexbkkascj;sbf8Kjjjjbahk;Yieouabydlhvabydbclfcbaicdtz:tjjjbhoadci9UhrdnadTmbdnalTmbaehwadhDinaoalawydbcdtfydbcdtfgqaqydbcefBdbawclfhwaDcufgDmbxdkkaehwadhDinaoawydbcdtfgqaqydbcefBdbawclfhwaDcufgDmbkkdnaiTmbcbhDaohwinawydbhqawaDBdbawclfhwaqaDfhDaicufgimbkkdnadci6mbinaecwfydbhwaeclfydbhDaeydbhidnalTmbalawcdtfydbhwalaDcdtfydbhDalaicdtfydbhikavaoaicdtfgqydbcitfaDBdbavaqydbcitfawBdlaqaqydbcefBdbavaoaDcdtfgqydbcitfawBdbavaqydbcitfaiBdlaqaqydbcefBdbavaoawcdtfgwydbcitfaiBdbavawydbcitfaDBdlawawydbcefBdbaecxfhearcufgrmbkkabydbcbBdbk:todDue99aicd4aifhrcehwinawgDcethwaDar6mbkcuaDcdtgraDcFFFFi0Ecbyd1:jjjbHjjjjbbhwaoaoyd9GgqcefBd9GaoaqcdtfawBdbawcFearz:tjjjbhkdnaiTmbalcd4hlaDcufhxcbhminamhDdnavTmbavamcdtfydbhDkcbadaDal2cdtfgDydlgwawcjjjj94SEgwcH4aw7c:F:b:DD2cbaDydbgwawcjjjj94SEgwcH4aw7c;D;O:B8J27cbaDydwgDaDcjjjj94SEgDcH4aD7c:3F;N8N27axGhwamcdthPdndndnavTmbakawcdtfgrydbgDcuSmeadavaPfydbal2cdtfgsIdbhzcehqinaqhrdnadavaDcdtfydbal2cdtfgqIdbaz9CmbaqIdlasIdl9CmbaqIdwasIdw9BmlkarcefhqakawarfaxGgwcdtfgrydbgDcu9hmbxdkkakawcdtfgrydbgDcuSmbadamal2cdtfgsIdbhzcehqinaqhrdnadaDal2cdtfgqIdbaz9CmbaqIdlasIdl9CmbaqIdwasIdw9BmikarcefhqakawarfaxGgwcdtfgrydbgDcu9hmbkkaramBdbamhDkabaPfaDBdbamcefgmai9hmbkkakcbyd:m:jjjbH:bjjjbbaoaoyd9GcufBd9GdnaeTmbaiTmbcbhDaehwinawaDBdbawclfhwaiaDcefgD9hmbkcbhDaehwindnaDabydbgrSmbawaearcdtfgrydbBdbaraDBdbkawclfhwabclfhbaiaDcefgD9hmbkkk:hrdvuv998Jjjjjbca9Rgoczfcwfcbyd11jjbBdbaocb8Pdj1jjb83izaocwfcbydN1jjbBdbaocb8Pd:m1jjb83ibdnadTmbaicd4hrdnabmbdnalTmbcbhwinaealawcdtfydbar2cdtfhDcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkawcefgwad9hmbxikkarcdthwcbhDincbhiinaoczfaifgqaeaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkaeawfheaDcefgDad9hmbxdkkdnalTmbcbhwinabawcx2fgiaealawcdtfydbar2cdtfgDIdbUdbaiaDIdlUdlaiaDIdwUdwcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkawcefgwad9hmbxdkkarcdthlcbhwaehDinabawcx2fgiaeawar2cdtfgqIdbUdbaiaqIdlUdlaiaqIdwUdwcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkaDalfhDawcefgwad9hmbkkJbbbbaoIdbaoIdzgx:tgkakJbbbb9DEgkaoIdlaoIdCgm:tgPaPak9DEgkaoIdwaoIdKgP:tgsasak9DEhsdnabTmbadTmbJbbbbJbbjZas:vasJbbbb9BEhkinabakabIdbax:tNUdbabclfgoakaoIdbam:tNUdbabcwfgoakaoIdbaP:tNUdbabcxfhbadcufgdmbkkdnavTmbavaPUdwavamUdlavaxUdbkask:ZlewudnaeTmbcbhvabhoinaoavBdbaoclfhoaeavcefgv9hmbkkdnaiTmbcbhrinadarcdtfhwcbhDinalawaDcdtgvc:G1jjbfydbcdtfydbcdtfydbhodnabalawavfydbcdtfydbgqcdtfgkydbgvaqSmbinakabavgqcdtfgxydbgvBdbaxhkaqav9hmbkkdnabaocdtfgkydbgvaoSmbinakabavgocdtfgxydbgvBdbaxhkaoav9hmbkkdnaqaoSmbabaqaoaqao0Ecdtfaqaoaqao6EBdbkaDcefgDci9hmbkarcifgrai6mbkkdnaembcbskcbhxindnalaxcdtgvfydbax9hmbaxhodnabavfgDydbgvaxSmbaDhqinaqabavgocdtfgkydbgvBdbakhqaoav9hmbkkaDaoBdbkaxcefgxae9hmbkcbhvabhocbhkindndnavalydbgq9hmbdnavaoydbgq9hmbaoakBdbakcefhkxdkaoabaqcdtfydbBdbxekaoabaqcdtfydbBdbkaoclfhoalclfhlaeavcefgv9hmbkakk;Jiilud99duabcbaecltz:tjjjbhvdnalTmbadhoaihralhwinarcwfIdbhDarclfIdbhqavaoydbcltfgkarIdbakIdbMUdbakclfgxaqaxIdbMUdbakcwfgxaDaxIdbMUdbakcxfgkakIdbJbbjZMUdbaoclfhoarcxfhrawcufgwmbkkdnaeTmbavhraehkinarcxfgoIdbhDaocbBdbararIdbJbbbbJbbjZaD:vaDJbbbb9BEgDNUdbarclfgoaDaoIdbNUdbarcwfgoaDaoIdbNUdbarczfhrakcufgkmbkkdnalTmbinavadydbcltfgrcxfgkaicwfIdbarcwfIdb:tgDaDNaiIdbarIdb:tgDaDNaiclfIdbarclfIdb:tgDaDNMMgDakIdbgqaqaD9DEUdbadclfhdaicxfhialcufglmbkkdnaeTmbavcxfhrinabarIdbUdbarczfhrabclfhbaecufgembkkk:moerudnaoTmbaecd4hzdnavTmbaicd4hHavcdthOcbhAindnaPaAfRbbTmbaAhednaDTmbaDaAcdtfydbhekdnasTmbasaefRbbceGmekdnamaAfRbbclSmbabaeaz2cdtfgiaraAcx2fgCIdbakNaxIdbMUdbaiaCIdlakNaxIdlMUdlaiaCIdwakNaxIdwMUdwkadaeaH2cdtfhXaqheawhiavhCinaXaeydbcdtgQfaiIdbalaQfIdb:vUdbaeclfheaiclfhiaCcufgCmbkkawaOfhwaAcefgAao9hmbxdkkdnasmbcbheaDhiindnaPaefRbbTmbaehCdnaDTmbaiydbhCkamaefRbbclSmbabaCaz2cdtfgCarIdbakNaxIdbMUdbaCarclfIdbakNaxIdlMUdlaCarcwfIdbakNaxIdwMUdwkaiclfhiarcxfhraoaecefge9hmbxdkkdnaDTmbindnaPRbbTmbasaDydbgefRbbceGmbamRbbclSmbabaeaz2cdtfgearIdbakNaxIdbMUdbaearclfIdbakNaxIdlMUdlaearcwfIdbakNaxIdwMUdwkaPcefhPaDclfhDamcefhmarcxfhraocufgombxdkkazcdthicbheindnaPaefRbbTmbasaefRbbceGmbamaefRbbclSmbabarIdbakNaxIdbMUdbabclfarclfIdbakNaxIdlMUdbabcwfarcwfIdbakNaxIdwMUdbkarcxfhrabaifhbaoaecefge9hmbkkk8MbabaeadaialavcbcbcbcbcbaoarawaDz:bjjjbk8MbabaeadaialavaoarawaDaqakaxamaPz:bjjjbkRbababaeadaialavaoarawaDaqakaxcjjjjdVamz:bjjjbk:d8Koque99due99duq998Jjjjjbc;Wb9Rgq8Kjjjjbcbhkaqcxfcbc;Kbz:tjjjb8Aaqcualcx2alc;v:Q;v:Qe0Ecbyd1:jjjbHjjjjbbgxBdxaqceBd2axaialavcbcbz:ejjjb8AaqcualcdtalcFFFFi0Egmcbyd1:jjjbHjjjjbbgiBdzaqcdBd2dndnJFF959eJbbjZawJbbjZawJbbjZ9DE:vawJ9VO:d869DEgw:lJbbb9p9DTmbaw:OhPxekcjjjj94hPkadci9Uhsarco9UhzdndnaombaPcd9imekdnalTmbaPcuf:YhwdnaoTmbcbhvaihHaxhOindndnaoavfRbbceGTmbavcjjjjlVhAxekdndnaOclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcqthAdndnaOcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXVhAdndnaOIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXcCtVhAkaHaABdbaHclfhHaOcxfhOalavcefgv9hmbxdkkaxhvaihOalhHindndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcCthAdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqtaAVhAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaOaAaXVBdbavcxfhvaOclfhOaHcufgHmbkkadTmbcbhkaehvcbhOinakaiavclfydbcdtfydbgHaiavcwfydbcdtfydbgA9haiavydbcdtfydbgXaH9haXaA9hGGfhkavcxfhvaOcifgOad6mbkkarci9UhQdndnaz:Z:rJbbbZMgw:lJbbb9p9DTmbaw:Ohvxekcjjjj94hvkaQ:ZhLcbhKc:bwhzdninakaQ9pmeazaP9Rcd9imeavazcufavaz9iEaPcefavaP9kEhYdnalTmbaYcuf:YhwdnaoTmbcbhOaihHaxhvindndnaoaOfRbbceGTmbaOcjjjjlVhAxekdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcqthAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXVhAdndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXcCtVhAkaHaABdbaHclfhHavcxfhvalaOcefgO9hmbxdkkaxhvaihOalhHindndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcCthAdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqtaAVhAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaOaAaXVBdbavcxfhvaOclfhOaHcufgHmbkkcbhOdnadTmbaehvcbhHinaOaiavclfydbcdtfydbgAaiavcwfydbcdtfydbgX9haiavydbcdtfydbgraA9haraX9hGGfhOavcxfhvaHcifgHad6mbkkJbbbbh8Adnas:ZgCaL:taY:Ygwaz:Y:tgENak:Zg3aO:Zg5:tNa3aL:tawaP:Y:tg8ENa5aC:tNMg8FJbbbb9BmbaCa3:ta8EaEa5aL:tNNNa8F:vh8AkdndnaOaQ0mbaOhkaYhPxekaOhsaYhzkdndnaKcl0mbdna8AawMJbbbZMgw:lJbbb9p9DTmbaw:Ohvxdkcjjjj94hvxekaPazfcd9ThvkaKcefgKcs9hmbkkdndndnakmbJbbjZhwcbhicdhvaDmexdkalcd4alfhHcehOinaOgvcethOavaH6mbkcbhOaqcuavcdtgYavcFFFFi0Ecbyd1:jjjbHjjjjbbgKBdCaqciBd2aqamcbyd1:jjjbHjjjjbbgzBdKaqclBd2dndndndnalTmbaPcuf:YhwaoTmecbhOaihAaxhHindndnaoaOfRbbceGTmbaOcjjjjlVhXxekdndnaHclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqthXdndnaHcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkaXarVhXdndnaHIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkaXarcCtVhXkaAaXBdbaAclfhAaHcxfhHalaOcefgO9hmbxikkaKcFeaYz:tjjjb8AcbhPcbhvxdkaxhOaihHalhAindndnaOIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcCthXdndnaOclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkarcqtaXVhXdndnaOcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkaHaXarVBdbaOcxfhOaHclfhHaAcufgAmbkkaKcFeaYz:tjjjbhravcufhocbhPcbhYindndndnaraiaYcdtgKfydbgAcm4aA7c:v;t;h;Ev2gvcs4av7aoGgHcdtfgXydbgOcuSmbcehvinaiaOcdtgOfydbaASmdaHavfhOavcefhvaraOaoGgHcdtfgXydbgOcu9hmbkkaXaYBdbaPhvaPcefhPxekazaOfydbhvkazaKfavBdbaYcefgYal9hmbkcuaPc8S2gOaPc;D;O;f8U0Ehvkcbhraqavcbyd1:jjjbHjjjjbbgvBd3aqcvBd2avcbaOz:tjjjbhOdnadTmbaehiinJbbnnJbbjZazaiydbgAcdtfydbgvazaiclfydbgHcdtfydbgYSavazaicwfydbgXcdtfydbgKSGgoEh8EdnaxaHcx2fgHIdbaxaAcx2fgAIdbg5:tgCaxaXcx2fgXIdlaAIdlg8A:tgwNaXIdba5:tg3aHIdla8A:tg8FN:tgLaLNa8FaXIdwaAIdwgE:tgaNawaHIdwaE:tg8FN:tgwawNa8Fa3NaaaCN:tgCaCNMM:rg3Jbbbb9ETmbaLa3:vhLaCa3:vhCawa3:vhwkaOavc8S2fgvavIdbawa8Ea3:rNg3awNNg8FMUdbavaCa3aCNgaNghavIdlMUdlavaLa3aLNg8ENggavIdwMUdwavaaawNgaavIdxMUdxava8EawNg8JavIdzMUdzava8EaCNg8EavIdCMUdCavawa3aLaENawa5Na8AaCNMM:mg8ANg5NgwavIdKMUdKavaCa5NgCavId3MUd3avaLa5NgLavIdaMUdaava5a8ANg5avId8KMUd8Kava3avIdyMUdydnaombaOaYc8S2fgva8FavIdbMUdbavahavIdlMUdlavagavIdwMUdwavaaavIdxMUdxava8JavIdzMUdzava8EavIdCMUdCavawavIdKMUdKavaCavId3MUd3avaLavIdaMUdaava5avId8KMUd8Kava3avIdyMUdyaOaKc8S2fgva8FavIdbMUdbavahavIdlMUdlavagavIdwMUdwavaaavIdxMUdxava8JavIdzMUdzava8EavIdCMUdCavawavIdKMUdKavaCavId3MUd3avaLavIdaMUdaava5avId8KMUd8Kava3avIdyMUdykaicxfhiarcifgrad6mbkkcbhAaqcuaPcdtgvaPcFFFFi0Egicbyd1:jjjbHjjjjbbgHBdaaqcoBd2aqaicbyd1:jjjbHjjjjbbgiBd8KaqcrBd2aHcFeavz:tjjjbhYdnalTmbazhHinJbbbbJbbjZaOaHydbgXc8S2fgvIdygw:vawJbbbb9BEavIdwaxcwfIdbgwNavIdzaxIdbgCNavIdaMgLaLMMawNavIdlaxclfIdbgLNavIdCawNavId3MgwawMMaLNavIdbaCNavIdxaLNavIdKMgwawMMaCNavId8KMMM:lNhwdndnaYaXcdtgvfgXydbcuSmbaiavfIdbaw9ETmekaXaABdbaiavfawUdbkaHclfhHaxcxfhxalaAcefgA9hmbkkJbbbbhwdnaPTmbinaiIdbgCawawaC9DEhwaiclfhiaPcufgPmbkkakcd4akfhOcehiinaigvcethiavaO6mbkcbhiaqcuavcdtgOavcFFFFi0Ecbyd1:jjjbHjjjjbbgHBdyaHcFeaOz:tjjjbhXdnadTmbavcufhrcbhPcbhxindnazaeaxcdtfgvydbcdtfydbgiazavclfydbcdtfydbgOSmbaiazavcwfydbcdtfydbgvSmbaOavSmbaYavcdtfydbhAdndnaYaOcdtfydbgvaYaicdtfydbgi9pmbavaA9pmbaAhlaihoavhAxekdnaAai9pmbaAav9pmbaihlavhoxekavhlaAhoaihAkabaPcx2fgvaABdbavcwfaoBdbavclfalBdbdnaXaoc:3F;N8N2alc:F:b:DD27aAc;D;O:B8J27arGgOcdtfgvydbgicuSmbcehHinaHhvdnabaicx2fgiydbaA9hmbaiydlal9hmbaiydwaoSmikavcefhHaXaOavfarGgOcdtfgvydbgicu9hmbkkavaPBdbaPcefhPkaxcifgxad6mbkaPci2hikdnaDmbcwhvxdkaw:rhwcwhvkaDawUdbkavcdthvdninavTmeavc98fgvaqcxffydbcbyd:m:jjjbH:bjjjbbxbkkaqc;Wbf8Kjjjjbaik:2ldwue9:8Jjjjjbc;Wb9Rgr8Kjjjjbcbhwarcxfcbc;Kbz:tjjjb8AdnabaeSmbabaeadcdtzMjjjb8AkarcualcdtalcFFFFi0EgDcbyd1:jjjbHjjjjbbgqBdxarceBd2aqcbaialavcbarcxfz:djjjbcualcx2alc;v:Q;v:Qe0Ecbyd1:jjjbHjjjjbbhkarcxfaryd2gxcdtgmfakBdbaraxcefgPBd2akaialavcbcbz:ejjjb8AarcxfaPcdtfaDcbyd1:jjjbHjjjjbbgvBdbaraxcdfgiBd2arcxfaicdtfcuavalaeadaqz:fjjjbgecltaecjjjjiGEcbyd1:jjjbHjjjjbbgiBdbaiaeavakalz:gjjjbdnadTmbaoaoNhocbhwabhlcbhkindnaiavalydbgecdtfydbcdtfIdbao9ETmbalclf8PdbhsabawcdtfgqaeBdbaqclfas83dbawcifhwkalcxfhlakcifgkad6mbkkaxcifhlamarcxffcwfhkdninalTmeakydbcbyd:m:jjjbH:bjjjbbakc98fhkalcufhlxbkkarc;Wbf8Kjjjjbawk:XCoDud99vue99vuo998Jjjjjbc;Wb9Rgw8KjjjjbdndnarmbcbhDxekawcxfcbc;Kbz:tjjjb8Aawcuadcx2adc;v:Q;v:Qe0Ecbyd1:jjjbHjjjjbbgqBdxawceBd2aqaeadaicbcbz:ejjjb8AawcuadcdtadcFFFFi0Egkcbyd1:jjjbHjjjjbbgxBdzawcdBd2adcd4adfhmceheinaegicetheaiam6mbkcbhPawcuaicdtgsaicFFFFi0Ecbyd1:jjjbHjjjjbbgzBdCawciBd2dndnar:ZgH:rJbbbZMgO:lJbbb9p9DTmbaO:Ohexekcjjjj94hekaicufhAc:bwhDcbhCadhXcbhQinaeaDcufaeaD9iEaPcefaeaP9kEhLdndnadTmbaLcuf:YhOaqhiaxheadhmindndnaiIdbaONJbbbZMgK:lJbbb9p9DTmbaK:OhYxekcjjjj94hYkaYcCthYdndnaiclfIdbaONJbbbZMgK:lJbbb9p9DTmbaK:Oh8Axekcjjjj94h8Aka8AcqtaYVhYdndnaicwfIdbaONJbbbZMgK:lJbbb9p9DTmbaK:Oh8Axekcjjjj94h8AkaeaYa8AVBdbaicxfhiaeclfheamcufgmmbkazcFeasz:tjjjbhEcbh3cbh5indnaEaxa5cdtfydbgYcm4aY7c:v;t;h;Ev2gics4ai7aAGgmcdtfg8AydbgecuSmbaeaYSmbcehiinaEamaifaAGgmcdtfg8AydbgecuSmeaicefhiaeaY9hmbkka8AaYBdba3aecuSfh3a5cefg5ad9hmbxdkkazcFeasz:tjjjb8Acbh3kJbbbbh8EdnaX:ZgKaH:taL:YgOaD:Y:tg8FNaC:Zgaa3:Zgh:tNaaaH:taOaP:Y:tggNahaK:tNMg8JJbbbb9BmbaKaa:taga8FahaH:tNNNa8J:vh8EkaPaLa3ar0giEhPaCa3aiEhCdna3arSmbaLaDaiEgDaP9Rcd9imbdndnaQcl0mbdna8EaOMJbbbZMgO:lJbbb9p9DTmbaO:Ohexdkcjjjj94hexekaPaDfcd9Theka3aXaiEhXaQcefgQcs9hmekkdndnaCmbcihicbhDxekcbhiawakcbyd1:jjjbHjjjjbbg5BdKawclBd2aPcuf:YhKdndnadTmbaqhiaxheadhmindndnaiIdbaKNJbbbZMgO:lJbbb9p9DTmbaO:OhYxekcjjjj94hYkaYcCthYdndnaiclfIdbaKNJbbbZMgO:lJbbb9p9DTmbaO:Oh8Axekcjjjj94h8Aka8AcqtaYVhYdndnaicwfIdbaKNJbbbZMgO:lJbbb9p9DTmbaO:Oh8Axekcjjjj94h8AkaeaYa8AVBdbaicxfhiaeclfheamcufgmmbkazcFeasz:tjjjbhEcbhDcbh3indndndnaEaxa3cdtgLfydbgYcm4aY7c:v;t;h;Ev2gics4ai7aAGgmcdtfg8AydbgecuSmbcehiinaxaecdtgefydbaYSmdamaifheaicefhiaEaeaAGgmcdtfg8Aydbgecu9hmbkka8Aa3BdbaDhiaDcefhDxeka5aefydbhika5aLfaiBdba3cefg3ad9hmbkcuaDc32giaDc;j:KM;jb0EhexekazcFeasz:tjjjb8AcbhDcbhekawaecbyd1:jjjbHjjjjbbgeBd3awcvBd2aecbaiz:tjjjbh8Aavcd4hxdnadTmbdnalTmbaxcdthEa5hYaqhealhmadhAina8AaYydbc32fgiaeIdbaiIdbMUdbaiaeclfIdbaiIdlMUdlaiaecwfIdbaiIdwMUdwaiamIdbaiIdxMUdxaiamclfIdbaiIdzMUdzaiamcwfIdbaiIdCMUdCaiaiIdKJbbjZMUdKaYclfhYaecxfheamaEfhmaAcufgAmbxdkka5hmaqheadhYina8Aamydbc32fgiaeIdbaiIdbMUdbaiaeclfIdbaiIdlMUdlaiaecwfIdbaiIdwMUdwaiaiIdxJbbbbMUdxaiaiIdzJbbbbMUdzaiaiIdCJbbbbMUdCaiaiIdKJbbjZMUdKamclfhmaecxfheaYcufgYmbkkdnaDTmba8AhiaDheinaiaiIdbJbbbbJbbjZaicKfIdbgO:vaOJbbbb9BEgONUdbaiclfgmaOamIdbNUdbaicwfgmaOamIdbNUdbaicxfgmaOamIdbNUdbaiczfgmaOamIdbNUdbaicCfgmaOamIdbNUdbaic3fhiaecufgembkkcbhYawcuaDcdtgLaDcFFFFi0Egicbyd1:jjjbHjjjjbbgeBdaawcoBd2awaicbyd1:jjjbHjjjjbbgEBd8KaecFeaLz:tjjjbh3dnadTmbJbbjZJbbjZaK:vaPceSEaoNgOaONhKaxcdthxalheinaKaec;81jjbalEgmIdwa8Aa5ydbgAc32fgiIdC:tgOaONamIdbaiIdx:tgOaONamIdlaiIdz:tgOaONMMNaqcwfIdbaiIdw:tgOaONaqIdbaiIdb:tgOaONaqclfIdbaiIdl:tgOaONMMMhOdndna3aAcdtgifgmydbcuSmbaEaifIdbaO9ETmekamaYBdbaEaifaOUdbka5clfh5aqcxfhqaeaxfheadaYcefgY9hmbkkaba3aLzMjjjb8AcrhikaicdthiinaiTmeaic98fgiawcxffydbcbyd:m:jjjbH:bjjjbbxbkkawc;Wbf8KjjjjbaDk:Ydidui99ducbhi8Jjjjjbca9Rglczfcwfcbyd11jjbBdbalcb8Pdj1jjb83izalcwfcbydN1jjbBdbalcb8Pd:m1jjb83ibdndnaembJbbjFhvJbbjFhoJbbjFhrxekadcd4cdthwincbhdinalczfadfgDabadfIdbgvaDIdbgoaoav9EEUdbaladfgDavaDIdbgoaoav9DEUdbadclfgdcx9hmbkabawfhbaicefgiae9hmbkalIdwalIdK:thralIdlalIdC:thoalIdbalIdz:thvkJbbbbavavJbbbb9DEgvaoaoav9DEgvararav9DEk9DeeuabcFeaicdtz:tjjjbhlcbhbdnadTmbindnalaeydbcdtfgiydbcu9hmbaiabBdbabcefhbkaeclfheadcufgdmbkkabk;7idqui998Jjjjjbc;Wb9Rgl8Kjjjjbalcxfcbc;Kbz:tjjjb8Aadcd4adfhvcehoinaogrcethoarav6mbkalcuarcdtgoarcFFFFi0Ecbyd1:jjjbHjjjjbbgvBdxavcFeaoz:tjjjbhwdnadTmbaicd4hDarcufhqcbhkindndnawcbaeakaD2cdtfgrydlgiaicjjjj94SEgocH4ao7c:F:b:DD2cbarydbgxaxcjjjj94SEgocH4ao7c;D;O:B8J27cbarydwgmamcjjjj94SEgrcH4ar7c:3F;N8N27aqGgvcdtfgrydbgocuSmbam::hPai::hsax::hzcehiinaihrdnaeaoaD2cdtfgiIdbaz9CmbaiIdlas9CmbaiIdwaP9BmikarcefhiawavarfaqGgvcdtfgrydbgocu9hmbkkarakBdbakhokabakcdtfaoBdbakcefgkad9hmbkkcbhrdninarc98Smealcxfarfydbcbyd:m:jjjbH:bjjjbbarc98fhrxbkkalc;Wbf8Kjjjjbk9teiucbcbyd:q:jjjbgeabcifc98GfgbBd:q:jjjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;teeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiaeydlBdlaiaeydwBdwaiaeydxBdxaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk:3eedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdxaialBdwaialBdlaialBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabk9teiucbcbyd:q:jjjbgeabcrfc94GfgbBd:q:jjjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikTeeucbabcbyd:q:jjjbge9Rcifc98GaefgbBd:q:jjjbdnabZbcztge9nmbabae9RcFFifcz4nb8Akkk:Iedbcjwk1eFFuuFFuuFFuuFFuFFFuFFFuFbbbbbbbbebbbdbbbbbbbebbbebbbdbbbbbbbbbbbeeeeebebbebbebebbbeebbbbbbbbbbbbeeeeeebebbeeebeebbbbebebbbbbbbbbbbbbbbbbbc1Dkxebbbdbbb:GNbb",e=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var t,n=WebAssembly.instantiate(a(i),{}).then(function(b){t=b.instance,t.exports.__wasm_call_ctors()});function a(b){for(var w=new Uint8Array(b.length),y=0;y<b.length;++y){var A=b.charCodeAt(y);w[y]=A>96?A-97:A>64?A-39:A+4}for(var E=0,y=0;y<b.length;++y)w[E++]=w[y]<60?e[w[y]]:(w[y]-60)*64+w[++y];return w.buffer.slice(0,E)}function r(b){if(!b)throw new Error("Assertion failed")}function s(b){return new Uint8Array(b.buffer,b.byteOffset,b.byteLength)}function o(b,w,y,A){var E=t.exports.sbrk,T=E(y*4),U=E(y*A*4),M=new Uint8Array(t.exports.memory.buffer);M.set(s(w),U),b(T,U,y,A*4),M=new Uint8Array(t.exports.memory.buffer);var v=new Uint32Array(y);return new Uint8Array(v.buffer).set(M.subarray(T,T+y*4)),E(T-E(0)),v}function l(b,w,y){var A=t.exports.sbrk,E=A(w.length*4),T=A(y*4),U=new Uint8Array(t.exports.memory.buffer),M=s(w);U.set(M,E);var v=b(T,E,w.length,y);U=new Uint8Array(t.exports.memory.buffer);var I=new Uint32Array(y);new Uint8Array(I.buffer).set(U.subarray(T,T+y*4)),M.set(U.subarray(E,E+w.length*4)),A(E-A(0));for(var N=0;N<w.length;++N)w[N]=I[w[N]];return[I,v]}function c(b){for(var w=0,y=0;y<b.length;++y){var A=b[y];w=w<A?A:w}return w}function h(b,w,y,A,E,T,U,M,v){var I=t.exports.sbrk,N=I(4),D=I(y*4),z=I(E*T),k=I(y*4),H=new Uint8Array(t.exports.memory.buffer);H.set(s(A),z),H.set(s(w),k);var Q=b(D,k,y,z,E,T,U,M,v,N);H=new Uint8Array(t.exports.memory.buffer);var R=new Uint32Array(Q);s(R).set(H.subarray(D,D+Q*4));var j=new Float32Array(1);return s(j).set(H.subarray(N,N+4)),I(N-I(0)),[R,j[0]]}function d(b,w,y,A,E,T,U,M,v,I,N,D,z){var k=t.exports.sbrk,H=k(4),Q=k(y*4),R=k(E*T),j=k(E*M),q=k(v.length*4),ne=k(y*4),F=I?k(E):0,Z=new Uint8Array(t.exports.memory.buffer);Z.set(s(A),R),Z.set(s(U),j),Z.set(s(v),q),Z.set(s(w),ne),I&&Z.set(s(I),F);var ee=b(Q,ne,y,R,E,T,j,M,q,v.length,F,N,D,z,H);Z=new Uint8Array(t.exports.memory.buffer);var fe=new Uint32Array(ee);s(fe).set(Z.subarray(Q,Q+ee*4));var G=new Float32Array(1);return s(G).set(Z.subarray(H,H+4)),k(H-k(0)),[fe,G[0]]}function u(b,w,y,A,E,T,U,M,v,I,N,D,z){var k=t.exports.sbrk,H=k(4),Q=k(E*T),R=k(E*M),j=k(v.length*4),q=k(y*4),ne=I?k(E):0,F=new Uint8Array(t.exports.memory.buffer);F.set(s(A),Q),F.set(s(U),R),F.set(s(v),j),F.set(s(w),q),I&&F.set(s(I),ne);var Z=b(q,y,Q,E,T,R,M,j,v.length,ne,N,D,z,H);F=new Uint8Array(t.exports.memory.buffer),s(w).set(F.subarray(q,q+Z*4)),s(A).set(F.subarray(Q,Q+E*T)),s(U).set(F.subarray(R,R+E*M));var ee=new Float32Array(1);return s(ee).set(F.subarray(H,H+4)),k(H-k(0)),[Z,ee[0]]}function p(b,w,y,A){var E=t.exports.sbrk,T=E(y*A),U=new Uint8Array(t.exports.memory.buffer);U.set(s(w),T);var M=b(T,y,A);return E(T-E(0)),M}function g(b,w,y,A,E,T,U,M){var v=t.exports.sbrk,I=v(M*4),N=v(y*A),D=v(y*T),z=new Uint8Array(t.exports.memory.buffer);z.set(s(w),N),E&&z.set(s(E),D);var k=b(I,N,y,A,D,T,U,M);z=new Uint8Array(t.exports.memory.buffer);var H=new Uint32Array(k);return s(H).set(z.subarray(I,I+k*4)),v(I-v(0)),H}function x(b,w,y,A,E,T,U,M,v){var I=t.exports.sbrk,N=I(4),D=I(y*4),z=I(E*T),k=I(y*4),H=U?I(E):0,Q=new Uint8Array(t.exports.memory.buffer);Q.set(s(A),z),Q.set(s(w),k),U&&Q.set(s(U),H);var R=b(D,k,y,z,E,T,H,M,v,N);Q=new Uint8Array(t.exports.memory.buffer);var j=new Uint32Array(R);s(j).set(Q.subarray(D,D+R*4));var q=new Float32Array(1);return s(q).set(Q.subarray(N,N+4)),I(N-I(0)),[j,q[0]]}function m(b,w,y,A,E,T,U){var M=t.exports.sbrk,v=M(y*4),I=M(E*T),N=M(y*4),D=new Uint8Array(t.exports.memory.buffer);D.set(s(A),I),D.set(s(w),N);var z=b(v,N,y,I,E,T,U);D=new Uint8Array(t.exports.memory.buffer);var k=new Uint32Array(z);return s(k).set(D.subarray(v,v+z*4)),M(v-M(0)),k}var f={LockBorder:1,Sparse:2,ErrorAbsolute:4,Prune:8,Regularize:16,Permissive:32,_InternalDebug:1<<30};return{ready:n,supported:!0,compactMesh:function(b){r(b instanceof Uint32Array||b instanceof Int32Array||b instanceof Uint16Array||b instanceof Int16Array),r(b.length%3==0);var w=b.BYTES_PER_ELEMENT==4?b:new Uint32Array(b);return l(t.exports.meshopt_optimizeVertexFetchRemap,w,c(b)+1)},generatePositionRemap:function(b,w){return r(b instanceof Float32Array),r(b.length%w==0),r(w>=3),o(t.exports.meshopt_generatePositionRemap,b,b.length/w,w)},simplify:function(b,w,y,A,E,T){r(b instanceof Uint32Array||b instanceof Int32Array||b instanceof Uint16Array||b instanceof Int16Array),r(b.length%3==0),r(w instanceof Float32Array),r(w.length%y==0),r(y>=3),r(A>=0&&A<=b.length),r(A%3==0),r(E>=0);for(var U=0,M=0;M<(T?T.length:0);++M)r(T[M]in f),U|=f[T[M]];var v=b.BYTES_PER_ELEMENT==4?b:new Uint32Array(b),I=h(t.exports.meshopt_simplify,v,b.length,w,w.length/y,y*4,A,E,U);return I[0]=b instanceof Uint32Array?I[0]:new b.constructor(I[0]),I},simplifyWithAttributes:function(b,w,y,A,E,T,U,M,v,I){r(b instanceof Uint32Array||b instanceof Int32Array||b instanceof Uint16Array||b instanceof Int16Array),r(b.length%3==0),r(w instanceof Float32Array),r(w.length%y==0),r(y>=3),r(A instanceof Float32Array),r(A.length==E*(w.length/y)),r(E>=0),r(U==null||U instanceof Uint8Array),r(U==null||U.length==w.length/y),r(M>=0&&M<=b.length),r(M%3==0),r(v>=0),r(Array.isArray(T)),r(E>=T.length),r(T.length<=32);for(var N=0;N<T.length;++N)r(T[N]>=0);for(var D=0,N=0;N<(I?I.length:0);++N)r(I[N]in f),D|=f[I[N]];var z=b.BYTES_PER_ELEMENT==4?b:new Uint32Array(b),k=d(t.exports.meshopt_simplifyWithAttributes,z,b.length,w,w.length/y,y*4,A,E*4,new Float32Array(T),U,M,v,D);return k[0]=b instanceof Uint32Array?k[0]:new b.constructor(k[0]),k},simplifyWithUpdate:function(b,w,y,A,E,T,U,M,v,I){r(b instanceof Uint32Array||b instanceof Int32Array||b instanceof Uint16Array||b instanceof Int16Array),r(b.length%3==0),r(w instanceof Float32Array),r(w.length%y==0),r(y>=3),r(A instanceof Float32Array),r(A.length==E*(w.length/y)),r(E>=0),r(U==null||U instanceof Uint8Array),r(U==null||U.length==w.length/y),r(M>=0&&M<=b.length),r(M%3==0),r(v>=0),r(Array.isArray(T)),r(E>=T.length),r(T.length<=32);for(var N=0;N<T.length;++N)r(T[N]>=0);for(var D=0,N=0;N<(I?I.length:0);++N)r(I[N]in f),D|=f[I[N]];var z=b.BYTES_PER_ELEMENT==4?b:new Uint32Array(b),k=u(t.exports.meshopt_simplifyWithUpdate,z,b.length,w,w.length/y,y*4,A,E*4,new Float32Array(T),U,M,v,D);if(b!==z)for(var N=0;N<k[0];++N)b[N]=z[N];return k},getScale:function(b,w){return r(b instanceof Float32Array),r(b.length%w==0),r(w>=3),p(t.exports.meshopt_simplifyScale,b,b.length/w,w*4)},simplifyPoints:function(b,w,y,A,E,T){return r(b instanceof Float32Array),r(b.length%w==0),r(w>=3),r(y>=0&&y<=b.length/w),A?(r(A instanceof Float32Array),r(A.length%E==0),r(E>=3),r(b.length/w==A.length/E),g(t.exports.meshopt_simplifyPoints,b,b.length/w,w*4,A,E*4,T,y)):g(t.exports.meshopt_simplifyPoints,b,b.length/w,w*4,void 0,0,0,y)},simplifySloppy:function(b,w,y,A,E,T){r(b instanceof Uint32Array||b instanceof Int32Array||b instanceof Uint16Array||b instanceof Int16Array),r(b.length%3==0),r(w instanceof Float32Array),r(w.length%y==0),r(y>=3),r(A==null||A instanceof Uint8Array),r(A==null||A.length==w.length/y),r(E>=0&&E<=b.length),r(E%3==0),r(T>=0);var U=b.BYTES_PER_ELEMENT==4?b:new Uint32Array(b),M=x(t.exports.meshopt_simplifySloppy,U,b.length,w,w.length/y,y*4,A,E,T);return M[0]=b instanceof Uint32Array?M[0]:new b.constructor(M[0]),M},simplifyPrune:function(b,w,y,A){r(b instanceof Uint32Array||b instanceof Int32Array||b instanceof Uint16Array||b instanceof Int16Array),r(b.length%3==0),r(w instanceof Float32Array),r(w.length%y==0),r(y>=3),r(A>=0);var E=b.BYTES_PER_ELEMENT==4?b:new Uint32Array(b),T=m(t.exports.meshopt_simplifyPrune,E,b.length,w,w.length/y,y*4,A);return T=b instanceof Uint32Array?T:new b.constructor(T),T}}})();var wh=new TextEncoder;function xc(i){let e=2166136261;for(let t of wh.encode(i.toLowerCase()))e=(Math.imul(e,16777619)^t)>>>0;return e}var cx=1n<<63n;var fx=xc("transformBone");var kf=i=>Math.min(1,Math.max(0,i)),Sh=i=>i<=.04045?i/12.92:((i+.055)/1.055)**2.4,Eh=i=>Math.round(255*kf(i<=.0031308?i*12.92:1.055*i**(1/2.4)-.055));var Lf=/table|shelf|shelve|cabinet|sideboard|nightstand|dresser|dcupboard|dplinth|rack|counter|desk|plinth|stand|cupboard|workbench|sorting|bench|bookcase|stool|kiln|kitbox/,Th=i=>!!i.arrange||!!i.cabinet||Lf.test(i.id);var mn=(i,e,t,n)=>`<label class="field">${He(i)}<select ${e}>${t.map(a=>Array.isArray(a)?yc(a[0],a[1],n):yc(a,Ii(String(a)),n)).join("")}</select></label>`,ca=(i,e,t,n,a,r,s="")=>`<label class="range"><span>${He(i)} <output data-unit="${He(s)}">${Number(r.toFixed(2))}${He(s)}</output></span><input aria-label="${He(i)}" data-slide="${e}" type="range" min="${t}" max="${n}" step="${a}" value="${r}"></label>`,Ah=(i,e,t=!1)=>`<label class="cost" title="Price in Simoleons"><span>\xA7</span><input aria-label="Price in Simoleons for item ${e+1}" type="number" inputmode="numeric" step="1" min="0" max="999999" required value="${i.price}" ${t?"data-bag-price":"data-price"}="${e}"></label>`,Ch=(i,e)=>`<label class="pick"><input type="checkbox" aria-label="Include item ${e+1}" data-choose="${e}" ${i.on?"checked":""}><span>${Ke("checkmark")}</span></label>`,Df=(i,e)=>i.r.cabinet?'<img src="./media/display-single.webp" class="thumb" alt="">':i.r.arrange==="reading"?'<img src="./media/bedroom-single.webp" class="thumb" alt="">':An(e.items[i.r.id]),Ih=(i,e)=>i.shot?`<img src="${i.shot}" class="thumb" alt="">`:Df(i,e);function _c(i,e,t,n=!1){let{r:a,on:r}=i;return`<div class="part ${!n&&!r?"off":""}">${n?"":Ch(i,e)}
 <button class="open-part" data-${n?"bag-":""}edit="${e}" aria-label="Customise ${He(zn(a,t))}">${Ih(i,t)}${ra(a,t)}</button>
 ${Ah(a,e,n)}${n?Vn("trash_can","Remove "+Bn(a,t),'data-remove="'+e+'"'):Vn("pencil","Edit "+Bn(a,t),'data-edit="'+e+'"')}</div>`}function Rh(i,e,t){let n=i.filter(r=>r.on).length,a=kt.filter(r=>r!==e).sort((r,s)=>+(s.kind===e.kind)-+(r.kind===e.kind)).slice(0,2);return`<div class="heading"><h3>${n} of ${i.length} selected</h3><button class="link" data-all="${n!==i.length}">${n===i.length?"Clear all":"Select all"}</button></div>
 <p class="muted">Choose pieces and set their in-game prices in Simoleons (\xA7).</p>
 <div class="parts">${i.map((r,s)=>_c(r,s,t)).join("")}</div>
 <p class="note">${Ke("house")}<span>Room scenery stays here. Each selected piece exports separately, with its surface d\xE9cor attached.</span></p>
 <div class="related"><h4>More sets</h4><div>${a.map(r=>`<button data-related="${r.id}">${sa(r)}${r.title}</button>`).join("")}</div></div>`}function Uh(i,e="Colour"){return`<div class="palette"><div class="heading"><h4>${He(e)}</h4><button data-tint="" class="link">Original</button></div>
 <div class="colours">${fh.map(([t,n])=>`<button title="${t}" aria-label="${t}" style="--sw:${n}" data-tint="${n}" aria-pressed="${i.tint===n}">${i.tint===n?Ke("checkmark"):""}</button>`).join("")}
 <label class="custom" title="Custom colour">${Ke("pipette")}<input type="color" aria-label="Custom colour" data-colour value="${i.tint||"#ffdb38"}"></label></div></div>`}function Ph(i,e,t){let n=ph(i,t).params;return na(e,t).filter(([r,s,o])=>o&&!(i.arrange==="bed"&&r==="style")&&!(e.pack==="monsters"&&r==="thing")&&Object.keys(o).length>1).map(([r,s,o])=>{let l=Array.isArray(o)?o:Object.keys(o),c=n[r];return mn(s,'data-param="'+He(r)+'"',l,c)}).join("")}function Nh(i,e){return mn("Design",'data-change="variant"',e.rows.map((t,n)=>[n,e.labels?.[n]||(n===e.cover?"Original \xB7 ":"")+(n+1)+" / "+e.rows.length]),i.variant)}function kh(i,e){return e.pack==="plants"?mn("Planter",'data-change="pot"',[["none","No pot"],["cream","Ceramic"],["clay","Clay"]],i.pot):""}var Ff=[["friends","Plush parade"],["pantry","Pantry"],["spa","Bathroom"],["minerals","Geology"],["empty","Empty"]];function Of(i){let e=i.cabinet,t=(n,a)=>mn(n,'data-frame="'+a+'"',Ci.map(([r,s])=>[s,r]),e[a]);return`<div class="heading"><h4>Cabinet builder</h4>${Ke("hammer")}</div>
 <div class="mix">${mn("Load layout",'data-frame="preset"',Ff,e.preset)}${mn("Shelves",'data-frame="rows"',[2,3,4],e.rows)}${mn("Sections",'data-frame="cols"',[1,2,3],e.cols)}${t("Wood & shelves","frame")}${t("Back panel","back")}</div>`}function Bf(i,e){return i?`<details class="technical"><summary>Model details</summary>
 <p>${i.dims.map(t=>t.toFixed(2)).join(" \xD7 ")} tiles \xB7 width, height, depth</p>
 <p>Prepared triangles \xB7 ${i.levels.map(Ka).join(" / ")}</p>
 ${i.notes.map(t=>"<p>"+He(t)+"</p>").join("")}
 <label class="low"><input type="checkbox" data-change="smallLOD" ${e.smallLOD?"checked":""}>Prefer fewer triangles</label></details>`:""}function Lh(i,e,t,n,a){let{r,m:s}=i,o=t.items[r.id],l=s?.surfaces,c=l?.length?`<button class="style-it" data-style><span>${Ke("move")} Style surface</span><small>${r.decor.length?"Arrange "+r.decor.length+" accessories":"Add clutter"} \xB7 ${l.length} ${l.length===1?"surface":"surfaces"} ${Ke("arrow_right")}</small></button>`:!s&&Th(r)&&r.arrange!=="bed"?'<div class="looking">Finding flat surfaces\u2026</div>':"";return`<div class="piece-title">
 ${n?Ch(i,e):""}${Ih(i,t)}${ra(r,t)}${Ah(r,e)}</div>
 <p class="muted">\xA7 In-game price \xB7 Free download</p>
 ${c}${r.cabinet?Of(r):`<div class="mix">${Nh(r,o)}${kh(r,o)}${Ph(r,o,t)}</div>`}
 ${r.cabinet?"":Uh(r,o.pack==="plants"&&r.pot!=="none"?"Pot colour":o.pack==="furniture"?"Main colour":"Colour")}
 ${r.tint&&!r.cabinet?mn("Surface finish",'data-change="finish"',[["original","Original texture"],["linen","Linen"],["wool","Wool"],["wood","Wood"],["stone","Stone"]],r.finish):""}
 ${ca("Body size","size",.12,3.9,.01,r.size," tiles")}
 <div id="technical">${Bf(s,r)}</div>
 ${n?`<div class="piece-actions">${Jt("All pieces","grid_fine",'data-mode="scene"')}${Jt("This piece only","arrow_down_to_bracket","data-alone","plain")}</div>`:""}
 <p class="note">${Ke("cube")}<span>Static decoration. No seating, storage or interactions. ${r.decor.length?"Accessories are part of the same object.":""}</span></p>`}var vc=[["Favourites","potteryvase potterymug potterybowl potteryjar potteryplate artsketchbook ftablelamp knitbasket knityarn sewingfolded plaloe plmonstera monsterpenguin monsterhedgehog monstersheep idol trgemstone trcrystals"],["Produce","sproduceapples sproducebananas sproducegrapes sproducetomatoes mfruit plstrawberry plpumpkin pllettuce"],["Groceries","sgroceriescoffee sgroceriesjam sgroceriesflakes sgroceriesloops sgroceriesbeans sgroceriescorn sgroceriesshells drink dshake dsodabottle mcake mcookies mdonuts mfruit"],["Housewares","potterymug potterybowl potteryplate potteryteapot potterypitcher potteryvase potteryjar potteryplanter ftablelamp shouseholdtissues shouseholdtowels spharmacycream spharmacypaste shouseholddetergent shouseholdsoftener sewingbox sewingfolded sewingmachine sewingcushion knityarn knitbasket knitjar knitbowl artsketchbook artbrushjar artfruit deskglobe"],["Plants","plmonstera plfern plaloe plgrass plrose pltulip plsunflower pllavender plbamboo"],["Gems & idols","idol gem crystal trcrystals trgemstone trboulders trore relic pearl chest coins goblet"],["Plushies",""]];function Mc(i,e){let t=vc[e]||vc[0],n=t[1].split(" ").filter(a=>a&&i.items[a]);return t[0]==="Plushies"&&(n=Object.keys(i.items).filter(a=>i.items[a].pack==="monsters")),t[0]==="Groceries"&&(n=[...new Set(n.concat(Object.keys(i.items).filter(a=>/^s(groceries|dairy|bakery)/.test(a))))]),t[0]==="Produce"&&(n=[...new Set(n.concat(Object.keys(i.items).filter(a=>a.startsWith("sproduce"))))]),`<div class="heading"><h4>Add clutter</h4>${mn("",'data-clutter aria-label="Clutter category"',vc.map(([a],r)=>[r,a]),e)}</div>
 <div class="little-grid">${n.map(a=>`<button data-add="${a}" aria-label="Add ${He(i.items[a].name)}">${An(i.items[a])}${He(Ii(i.items[a].name))}</button>`).join("")}</div>`}function Cn(i,e){let{m:t,r:n}=i,a=n.decor.find(h=>h.uid===e.child),r=t.placed.find(h=>h.uid===a?.uid),s=t.surfaces.map(h=>({plane:h,label:h.name,parent:"host"})),o=a?n.decor.indexOf(a):n.decor.length;for(let h of n.decor.slice(0,o)){let d=t.placed.find(u=>u.uid===h.uid)?.top;d&&s.push({plane:d,label:"On "+(n.decor.indexOf(h)+1)+" \xB7 "+h.id,parent:h.uid})}let l=a?a.parent+"."+a.surface:e.spot,c=s.find(h=>h.parent+"."+h.plane.id===l)||s.find(h=>h.plane.id==="top")||s[0];return{c:a,placement:r,plane:c?.plane,slot:c,planes:s}}function Dh(i,e,t){let{c:n,placement:a,plane:r,slot:s,planes:o}=Cn(i,t),l=n&&e.items[n.id],{r:c,m:h}=i;if(!r)return"<p>Choose another surface.</p>"+Jt("Item details","cube",'data-mode="piece"');let d=o.map(g=>{let x=c.decor.find(m=>m.uid===g.parent);return[g.parent+"."+g.plane.id,x?"On "+(1+c.decor.indexOf(x))+" \xB7 "+e.items[x.id].name:g.plane.name+" \xB7 "+g.plane.y.toFixed(2)]}),u=c.decor.map((g,x)=>[g.uid,x+1+" \xB7 "+Ii(e.items[g.id].name)]),p=a&&a.size<n?.size-.001;return`<div class="heading"><h3>Style surface</h3>${Jt("Done","checkmark",'data-mode="piece"',"primary small")}</div>
 <p class="muted">Choose a shelf or an object top. Tap the highlighted area to place. Everything exports as one piece.</p>
 <div class="choose-spot">
 ${mn("Accessory","data-who",[["","New accessory"],...u],n?.uid||"")}
 ${mn("Place on","data-where",d,s.parent+"."+r.id)}
 </div>
 <div class="map-wrap"><div id="map" title="Position on surface" aria-label="Place on the shelf. Use the position sliders for keyboard control."><canvas width="640" height="168"></canvas></div>
 ${Vn("reticle","Focus on this surface","data-focus")}</div>
 ${n?`<div class="ornament">${An(l)}<strong>${He(Ii(l.name))}</strong>${Vn("duplicate","Duplicate","data-copy")}${Vn("trash_can","Remove accessory and anything stacked on it","data-del")}</div>
 <div class="dims">${ca("Side to side","u",-1,1,.01,n.u)}${ca("Back to front","v",-1,1,.01,n.v)}${ca("Rotate","angle",-180,180,1,n.angle,"\xB0")}${ca("Size","size",.06,1.2,.01,n.size," tiles")}${ca("Height offset","lift",0,Math.max(.01,Math.min(1.2,Math.floor(r.clearance*100)/100)),.01,n.lift," tiles")}</div>
 ${p?'<p class="muted">Fitted to '+a.size.toFixed(2)+" tiles for shelf clearance.</p>":""}
 <details class="paint"><summary>Colour & design</summary>${Uh(n,l.pack==="plants"&&n.pot!=="none"?"Pot colour":"Colour")}<div class="mix">${Nh(n,l)}${kh(n,l)}${Ph(n,l,e)}</div></details>`:'<p class="muted">Choose a small object below.</p>'}
 <div id="clutter">${Mc(e,t.group)}</div>`}function wc(i,e){let{c:t,plane:n,slot:a}=Cn(i,e),r=ae("#map canvas");if(!r||!n)return;let s=r.getContext("2d"),o=r.width,l=r.height;s.clearRect(0,0,o,l),s.fillStyle="#ffdb38";for(let h=0;h<n.cells.length;h++)n.cells[h]&&s.fillRect(h%n.cols*o/n.cols,Math.floor(h/n.cols)*l/n.rows,o/n.cols+1,l/n.rows+1);s.lineWidth=1.5,s.strokeStyle="#0b26452b";for(let h=1;h<12;h++)s.beginPath(),s.moveTo(h*o/12,0),s.lineTo(h*o/12,l),s.stroke();for(let h=1;h<4;h++)s.beginPath(),s.moveTo(0,h*l/4),s.lineTo(o,h*l/4),s.stroke();for(let h=1;h<n.divisions&&n.id!=="top";h++)s.fillRect(h*o/n.divisions-3,0,6,l);function c(h,d,u,p){let g=Math.min(o-20,Math.max(20,(h+1)*.5*o)),x=Math.min(l-20,Math.max(20,(d+1)*.5*l));s.fillStyle=p?"#0b2645":"#fff",s.beginPath(),s.arc(g,x,19,0,Math.PI*2),s.fill(),s.fillStyle=p?"#fff":"#0b2645",s.textAlign="center",s.font="bold 23px sans-serif",s.fillText(u,g,x+8)}i.r.decor.forEach((h,d)=>{let u=i.m.placed.find(p=>p.uid===h.uid);h.parent===a.parent&&h.surface===n.id&&c(u?2*(u.position[0]-n.x)/n.width:h.u,u?2*(u.position[2]-n.z)/n.depth:h.v,d+1,h===t)}),t||c(e.u,e.v,"+",!0)}var ad=0,il=1,rd=2;var al=1,Gs=2,Pn=3,Jn=0,Xt=1,on=2,ei=0,Bi=1,rl=2,sl=3,ol=4,sd=5,gi=100,od=101,cd=102,ld=103,hd=104,dd=200,ud=201,fd=202,pd=203,vs=204,_s=205,md=206,gd=207,bd=208,yd=209,xd=210,vd=211,_d=212,Md=213,wd=214,Ws=0,js=1,Xs=2,zi=3,qs=4,Ys=5,Js=6,Zs=7,cl=0,Sd=1,Ed=2,ti=0,Td=1,Ad=2,Cd=3,Id=4,Rd=5,Ud=6,Pd=7;var ll=300,Gi=301,Wi=302,$s=303,Ks=304,Er=306,Ms=1e3,mi=1001,ws=1002,$t=1003,Nd=1004;var Tr=1005;var Kt=1006,Qs=1007;var Nn=1008;var Mn=1009,hl=1010,dl=1011,Pa=1012,eo=1013,wi=1014,kn=1015,Na=1016,to=1017,no=1018,ka=1020,ul=35902,fl=35899,pl=1021,ml=1022,fn=1023,Ma=1026,La=1027,gl=1028,io=1029,bl=1030,ao=1031;var ro=1033,Ar=33776,Cr=33777,Ir=33778,Rr=33779,so=35840,oo=35841,co=35842,lo=35843,ho=36196,uo=37492,fo=37496,po=37808,mo=37809,go=37810,bo=37811,yo=37812,xo=37813,vo=37814,_o=37815,Mo=37816,wo=37817,So=37818,Eo=37819,To=37820,Ao=37821,Co=36492,Io=36494,Ro=36495,Uo=36283,Po=36284,No=36285,ko=36286;var rr=2300,Ss=2301,xs=2302,Yc=2400,Jc=2401,Zc=2402;var kd=3200,Ld=3201;var yl=0,Dd=1,ni="",Ut="srgb",Hi="srgb-linear",sr="linear",it="srgb";var Oi=7680;var $c=519,Fd=512,Od=513,Bd=514,xl=515,zd=516,Hd=517,Vd=518,Gd=519,Kc=35044;var vl="300 es",xn=2e3,or=2001;var Zn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let a=n[e];if(a!==void 0){let r=a.indexOf(t);r!==-1&&a.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let a=n.slice(0);for(let r=0,s=a.length;r<s;r++)a[r].call(this,e);e.target=null}}},Dt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Sc=Math.PI/180,Es=180/Math.PI;function Ur(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Dt[i&255]+Dt[i>>8&255]+Dt[i>>16&255]+Dt[i>>24&255]+"-"+Dt[e&255]+Dt[e>>8&255]+"-"+Dt[e>>16&15|64]+Dt[e>>24&255]+"-"+Dt[t&63|128]+Dt[t>>8&255]+"-"+Dt[t>>16&255]+Dt[t>>24&255]+Dt[n&255]+Dt[n>>8&255]+Dt[n>>16&255]+Dt[n>>24&255]).toLowerCase()}function Ye(i,e,t){return Math.max(e,Math.min(t,i))}function zf(i,e){return(i%e+e)%e}function Ec(i,e,t){return(1-t)*i+t*e}function er(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Zt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Xe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6],this.y=a[1]*t+a[4]*n+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),a=Math.sin(t),r=this.x-e.x,s=this.y-e.y;return this.x=r*n-s*a+e.x,this.y=r*a+s*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$n=class{constructor(e=0,t=0,n=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=a}static slerpFlat(e,t,n,a,r,s,o){let l=n[a+0],c=n[a+1],h=n[a+2],d=n[a+3],u=r[s+0],p=r[s+1],g=r[s+2],x=r[s+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d;return}if(o===1){e[t+0]=u,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(d!==x||l!==u||c!==p||h!==g){let m=1-o,f=l*u+c*p+h*g+d*x,b=f>=0?1:-1,w=1-f*f;if(w>Number.EPSILON){let A=Math.sqrt(w),E=Math.atan2(A,f*b);m=Math.sin(m*E)/A,o=Math.sin(o*E)/A}let y=o*b;if(l=l*m+u*y,c=c*m+p*y,h=h*m+g*y,d=d*m+x*y,m===1-o){let A=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=A,c*=A,h*=A,d*=A}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,a,r,s){let o=n[a],l=n[a+1],c=n[a+2],h=n[a+3],d=r[s],u=r[s+1],p=r[s+2],g=r[s+3];return e[t]=o*g+h*d+l*p-c*u,e[t+1]=l*g+h*u+c*d-o*p,e[t+2]=c*g+h*p+o*u-l*d,e[t+3]=h*g-o*d-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,a){return this._x=e,this._y=t,this._z=n,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,a=e._y,r=e._z,s=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(a/2),d=o(r/2),u=l(n/2),p=l(a/2),g=l(r/2);switch(s){case"XYZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"YXZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"ZXY":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"ZYX":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"YZX":this._x=u*h*d+c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d-u*p*g;break;case"XZY":this._x=u*h*d-c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,a=Math.sin(n);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],a=t[4],r=t[8],s=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(s-a)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(a+s)/p,this._z=(r+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(r-c)/p,this._x=(a+s)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(s-a)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ye(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let a=Math.min(1,t/n);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,a=e._y,r=e._z,s=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+s*o+a*c-r*l,this._y=a*h+s*l+r*o-n*c,this._z=r*h+s*c+n*l-a*o,this._w=s*h-n*o-a*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,a=this._y,r=this._z,s=this._w,o=s*e._w+n*e._x+a*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=s,this._x=n,this._y=a,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*s+t*this._w,this._x=p*n+t*this._x,this._y=p*a+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=s*d+this._w*u,this._x=n*d+this._x*u,this._y=a*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),a=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(a*Math.sin(e),a*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,a=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*a,this.y=r[1]*t+r[4]*n+r[7]*a,this.z=r[2]*t+r[5]*n+r[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,a=this.z,r=e.elements,s=1/(r[3]*t+r[7]*n+r[11]*a+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*a+r[12])*s,this.y=(r[1]*t+r[5]*n+r[9]*a+r[13])*s,this.z=(r[2]*t+r[6]*n+r[10]*a+r[14])*s,this}applyQuaternion(e){let t=this.x,n=this.y,a=this.z,r=e.x,s=e.y,o=e.z,l=e.w,c=2*(s*a-o*n),h=2*(o*t-r*a),d=2*(r*n-s*t);return this.x=t+l*c+s*d-o*h,this.y=n+l*h+o*c-r*d,this.z=a+l*d+r*h-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,a=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*a,this.y=r[1]*t+r[5]*n+r[9]*a,this.z=r[2]*t+r[6]*n+r[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,a=e.y,r=e.z,s=t.x,o=t.y,l=t.z;return this.x=a*l-r*o,this.y=r*s-n*l,this.z=n*o-a*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Tc.copy(this).projectOnVector(e),this.sub(Tc)}reflect(e){return this.sub(Tc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,a=this.z-e.z;return t*t+n*n+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let a=Math.sin(t)*e;return this.x=a*Math.sin(n),this.y=Math.cos(t)*e,this.z=a*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Tc=new W,Fh=new $n,Ve=class i{constructor(e,t,n,a,r,s,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,a,r,s,o,l,c)}set(e,t,n,a,r,s,o,l,c){let h=this.elements;return h[0]=e,h[1]=a,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=s,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,a=t.elements,r=this.elements,s=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],p=n[5],g=n[8],x=a[0],m=a[3],f=a[6],b=a[1],w=a[4],y=a[7],A=a[2],E=a[5],T=a[8];return r[0]=s*x+o*b+l*A,r[3]=s*m+o*w+l*E,r[6]=s*f+o*y+l*T,r[1]=c*x+h*b+d*A,r[4]=c*m+h*w+d*E,r[7]=c*f+h*y+d*T,r[2]=u*x+p*b+g*A,r[5]=u*m+p*w+g*E,r[8]=u*f+p*y+g*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],a=e[2],r=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*s*h-t*o*c-n*r*h+n*o*l+a*r*c-a*s*l}invert(){let e=this.elements,t=e[0],n=e[1],a=e[2],r=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*s-o*c,u=o*l-h*r,p=c*r-s*l,g=t*d+n*u+a*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=d*x,e[1]=(a*c-h*n)*x,e[2]=(o*n-a*s)*x,e[3]=u*x,e[4]=(h*t-a*l)*x,e[5]=(a*r-o*t)*x,e[6]=p*x,e[7]=(n*l-c*t)*x,e[8]=(s*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,a,r,s,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*s+c*o)+s+e,-a*c,a*l,-a*(-c*s+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ac.makeScale(e,t)),this}rotate(e){return this.premultiply(Ac.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ac.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let a=0;a<9;a++)if(t[a]!==n[a])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ac=new Ve;function _l(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function cr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Wd(){let i=cr("canvas");return i.style.display="block",i}var Oh={};function wa(i){i in Oh||(Oh[i]=!0,console.warn(i))}function jd(i,e,t){return new Promise(function(n,a){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:a();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Bh=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zh=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Hf(){let i={enabled:!0,workingColorSpace:Hi,spaces:{},convert:function(a,r,s){return this.enabled===!1||r===s||!r||!s||(this.spaces[r].transfer===it&&(a.r=Yn(a.r),a.g=Yn(a.g),a.b=Yn(a.b)),this.spaces[r].primaries!==this.spaces[s].primaries&&(a.applyMatrix3(this.spaces[r].toXYZ),a.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===it&&(a.r=_a(a.r),a.g=_a(a.g),a.b=_a(a.b))),a},workingToColorSpace:function(a,r){return this.convert(a,this.workingColorSpace,r)},colorSpaceToWorking:function(a,r){return this.convert(a,r,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===ni?sr:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,r=this.workingColorSpace){return a.fromArray(this.spaces[r].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,r,s){return a.copy(this.spaces[r].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(a,r){return wa("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(a,r)},toWorkingColorSpace:function(a,r){return wa("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(a,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Hi]:{primaries:e,whitePoint:n,transfer:sr,toXYZ:Bh,fromXYZ:zh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ut},outputColorSpaceConfig:{drawingBufferColorSpace:Ut}},[Ut]:{primaries:e,whitePoint:n,transfer:it,toXYZ:Bh,fromXYZ:zh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ut}}}),i}var Ze=Hf();function Yn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function _a(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var la,Ts=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{la===void 0&&(la=cr("canvas")),la.width=e.width,la.height=e.height;let a=la.getContext("2d");e instanceof ImageData?a.putImageData(e,0,0):a.drawImage(e,0,0,e.width,e.height),n=la}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=cr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let a=n.getImageData(0,0,e.width,e.height),r=a.data;for(let s=0;s<r.length;s++)r[s]=Yn(r[s]/255)*255;return n.putImageData(a,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Yn(t[n]/255)*255):t[n]=Yn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Vf=0,Sa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=Ur(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},a=this.data;if(a!==null){let r;if(Array.isArray(a)){r=[];for(let s=0,o=a.length;s<o;s++)a[s].isDataTexture?r.push(Cc(a[s].image)):r.push(Cc(a[s]))}else r=Cc(a);n.url=r}return t||(e.images[this.uuid]=n),n}};function Cc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ts.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Gf=0,Ic=new W,jt=class i extends Zn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=mi,a=mi,r=Kt,s=Nn,o=fn,l=Mn,c=i.DEFAULT_ANISOTROPY,h=ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gf++}),this.uuid=Ur(),this.name="",this.source=new Sa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=a,this.magFilter=r,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Xe(0,0),this.repeat=new Xe(1,1),this.center=new Xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ic).x}get height(){return this.source.getSize(Ic).y}get depth(){return this.source.getSize(Ic).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let a=this[t];if(a===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}a&&n&&a.isVector2&&n.isVector2||a&&n&&a.isVector3&&n.isVector3||a&&n&&a.isMatrix3&&n.isMatrix3?a.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ll)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ms:e.x=e.x-Math.floor(e.x);break;case mi:e.x=e.x<0?0:1;break;case ws:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ms:e.y=e.y-Math.floor(e.y);break;case mi:e.y=e.y<0?0:1;break;case ws:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};jt.DEFAULT_IMAGE=null;jt.DEFAULT_MAPPING=ll;jt.DEFAULT_ANISOTROPY=1;var vt=class i{constructor(e=0,t=0,n=0,a=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,a){return this.x=e,this.y=t,this.z=n,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,a=this.z,r=this.w,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*a+s[12]*r,this.y=s[1]*t+s[5]*n+s[9]*a+s[13]*r,this.z=s[2]*t+s[6]*n+s[10]*a+s[14]*r,this.w=s[3]*t+s[7]*n+s[11]*a+s[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,a,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],g=l[9],x=l[2],m=l[6],f=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,y=(p+1)/2,A=(f+1)/2,E=(h+u)/4,T=(d+x)/4,U=(g+m)/4;return w>y&&w>A?w<.01?(n=0,a=.707106781,r=.707106781):(n=Math.sqrt(w),a=E/n,r=T/n):y>A?y<.01?(n=.707106781,a=0,r=.707106781):(a=Math.sqrt(y),n=E/a,r=U/a):A<.01?(n=.707106781,a=.707106781,r=0):(r=Math.sqrt(A),n=T/r,a=U/r),this.set(n,a,r,t),this}let b=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(d-x)/b,this.z=(u-h)/b,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this.w=Ye(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this.w=Ye(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},As=class extends Zn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t);let a={width:e,height:t,depth:n.depth},r=new jt(a);this.textures=[];let s=n.count;for(let o=0;o<s;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Kt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let a=0,r=this.textures.length;a<r;a++)this.textures[a].image.width=e,this.textures[a].image.height=t,this.textures[a].image.depth=n,this.textures[a].isArrayTexture=this.textures[a].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let a=Object.assign({},e.textures[t].image);this.textures[t].source=new Sa(a)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rn=class extends As{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},lr=class extends jt{constructor(e=null,t=1,n=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:a},this.magFilter=$t,this.minFilter=$t,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Cs=class extends jt{constructor(e=null,t=1,n=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:a},this.magFilter=$t,this.minFilter=$t,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var bi=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(gn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(gn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=gn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=r.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,gn):gn.fromBufferAttribute(r,s),gn.applyMatrix4(e.matrixWorld),this.expandByPoint(gn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ts.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ts.copy(n.boundingBox)),ts.applyMatrix4(e.matrixWorld),this.union(ts)}let a=e.children;for(let r=0,s=a.length;r<s;r++)this.expandByObject(a[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,gn),gn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(tr),ns.subVectors(this.max,tr),ha.subVectors(e.a,tr),da.subVectors(e.b,tr),ua.subVectors(e.c,tr),ci.subVectors(da,ha),li.subVectors(ua,da),ki.subVectors(ha,ua);let t=[0,-ci.z,ci.y,0,-li.z,li.y,0,-ki.z,ki.y,ci.z,0,-ci.x,li.z,0,-li.x,ki.z,0,-ki.x,-ci.y,ci.x,0,-li.y,li.x,0,-ki.y,ki.x,0];return!Rc(t,ha,da,ua,ns)||(t=[1,0,0,0,1,0,0,0,1],!Rc(t,ha,da,ua,ns))?!1:(is.crossVectors(ci,li),t=[is.x,is.y,is.z],Rc(t,ha,da,ua,ns))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Gn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Gn=[new W,new W,new W,new W,new W,new W,new W,new W],gn=new W,ts=new bi,ha=new W,da=new W,ua=new W,ci=new W,li=new W,ki=new W,tr=new W,ns=new W,is=new W,Li=new W;function Rc(i,e,t,n,a){for(let r=0,s=i.length-3;r<=s;r+=3){Li.fromArray(i,r);let o=a.x*Math.abs(Li.x)+a.y*Math.abs(Li.y)+a.z*Math.abs(Li.z),l=e.dot(Li),c=t.dot(Li),h=n.dot(Li);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Wf=new bi,nr=new W,Uc=new W,Ea=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Wf.setFromPoints(e).getCenter(n);let a=0;for(let r=0,s=e.length;r<s;r++)a=Math.max(a,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;nr.subVectors(e,this.center);let t=nr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),a=(n-this.radius)*.5;this.center.addScaledVector(nr,a/n),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Uc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(nr.copy(e.center).add(Uc)),this.expandByPoint(nr.copy(e.center).sub(Uc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Wn=new W,Pc=new W,as=new W,hi=new W,Nc=new W,rs=new W,kc=new W,hr=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Wn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wn.copy(this.origin).addScaledVector(this.direction,t),Wn.distanceToSquared(e))}distanceSqToSegment(e,t,n,a){Pc.copy(e).add(t).multiplyScalar(.5),as.copy(t).sub(e).normalize(),hi.copy(this.origin).sub(Pc);let r=e.distanceTo(t)*.5,s=-this.direction.dot(as),o=hi.dot(this.direction),l=-hi.dot(as),c=hi.lengthSq(),h=Math.abs(1-s*s),d,u,p,g;if(h>0)if(d=s*l-o,u=s*o-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let x=1/h;d*=x,u*=x,p=d*(d+s*u+2*o)+u*(s*d+u+2*l)+c}else u=r,d=Math.max(0,-(s*u+o)),p=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(s*u+o)),p=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-s*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(d=Math.max(0,-(s*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c);else u=s>0?-r:r,d=Math.max(0,-(s*u+o)),p=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),a&&a.copy(Pc).addScaledVector(as,u),p}intersectSphere(e,t){Wn.subVectors(e.center,this.origin);let n=Wn.dot(this.direction),a=Wn.dot(Wn)-n*n,r=e.radius*e.radius;if(a>r)return null;let s=Math.sqrt(r-a),o=n-s,l=n+s;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,a,r,s,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,a=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,a=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,s=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,s=(e.min.y-u.y)*h),n>s||r>a||((r>n||isNaN(n))&&(n=r),(s<a||isNaN(a))&&(a=s),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>a)||((o>n||n!==n)&&(n=o),(l<a||a!==a)&&(a=l),a<0)?null:this.at(n>=0?n:a,t)}intersectsBox(e){return this.intersectBox(e,Wn)!==null}intersectTriangle(e,t,n,a,r){Nc.subVectors(t,e),rs.subVectors(n,e),kc.crossVectors(Nc,rs);let s=this.direction.dot(kc),o;if(s>0){if(a)return null;o=1}else if(s<0)o=-1,s=-s;else return null;hi.subVectors(this.origin,e);let l=o*this.direction.dot(rs.crossVectors(hi,rs));if(l<0)return null;let c=o*this.direction.dot(Nc.cross(hi));if(c<0||l+c>s)return null;let h=-o*hi.dot(kc);return h<0?null:this.at(h/s,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},at=class i{constructor(e,t,n,a,r,s,o,l,c,h,d,u,p,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,a,r,s,o,l,c,h,d,u,p,g,x,m)}set(e,t,n,a,r,s,o,l,c,h,d,u,p,g,x,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=a,f[1]=r,f[5]=s,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=d,f[14]=u,f[3]=p,f[7]=g,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,a=1/fa.setFromMatrixColumn(e,0).length(),r=1/fa.setFromMatrixColumn(e,1).length(),s=1/fa.setFromMatrixColumn(e,2).length();return t[0]=n[0]*a,t[1]=n[1]*a,t[2]=n[2]*a,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*s,t[9]=n[9]*s,t[10]=n[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,a=e.y,r=e.z,s=Math.cos(n),o=Math.sin(n),l=Math.cos(a),c=Math.sin(a),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=s*h,p=s*d,g=o*h,x=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=p+g*c,t[5]=u-x*c,t[9]=-o*l,t[2]=x-u*c,t[6]=g+p*c,t[10]=s*l}else if(e.order==="YXZ"){let u=l*h,p=l*d,g=c*h,x=c*d;t[0]=u+x*o,t[4]=g*o-p,t[8]=s*c,t[1]=s*d,t[5]=s*h,t[9]=-o,t[2]=p*o-g,t[6]=x+u*o,t[10]=s*l}else if(e.order==="ZXY"){let u=l*h,p=l*d,g=c*h,x=c*d;t[0]=u-x*o,t[4]=-s*d,t[8]=g+p*o,t[1]=p+g*o,t[5]=s*h,t[9]=x-u*o,t[2]=-s*c,t[6]=o,t[10]=s*l}else if(e.order==="ZYX"){let u=s*h,p=s*d,g=o*h,x=o*d;t[0]=l*h,t[4]=g*c-p,t[8]=u*c+x,t[1]=l*d,t[5]=x*c+u,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=s*l}else if(e.order==="YZX"){let u=s*l,p=s*c,g=o*l,x=o*c;t[0]=l*h,t[4]=x-u*d,t[8]=g*d+p,t[1]=d,t[5]=s*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*d+g,t[10]=u-x*d}else if(e.order==="XZY"){let u=s*l,p=s*c,g=o*l,x=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+x,t[5]=s*h,t[9]=p*d-g,t[2]=g*d-p,t[6]=o*h,t[10]=x*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(jf,e,Xf)}lookAt(e,t,n){let a=this.elements;return an.subVectors(e,t),an.lengthSq()===0&&(an.z=1),an.normalize(),di.crossVectors(n,an),di.lengthSq()===0&&(Math.abs(n.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),di.crossVectors(n,an)),di.normalize(),ss.crossVectors(an,di),a[0]=di.x,a[4]=ss.x,a[8]=an.x,a[1]=di.y,a[5]=ss.y,a[9]=an.y,a[2]=di.z,a[6]=ss.z,a[10]=an.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,a=t.elements,r=this.elements,s=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],p=n[13],g=n[2],x=n[6],m=n[10],f=n[14],b=n[3],w=n[7],y=n[11],A=n[15],E=a[0],T=a[4],U=a[8],M=a[12],v=a[1],I=a[5],N=a[9],D=a[13],z=a[2],k=a[6],H=a[10],Q=a[14],R=a[3],j=a[7],q=a[11],ne=a[15];return r[0]=s*E+o*v+l*z+c*R,r[4]=s*T+o*I+l*k+c*j,r[8]=s*U+o*N+l*H+c*q,r[12]=s*M+o*D+l*Q+c*ne,r[1]=h*E+d*v+u*z+p*R,r[5]=h*T+d*I+u*k+p*j,r[9]=h*U+d*N+u*H+p*q,r[13]=h*M+d*D+u*Q+p*ne,r[2]=g*E+x*v+m*z+f*R,r[6]=g*T+x*I+m*k+f*j,r[10]=g*U+x*N+m*H+f*q,r[14]=g*M+x*D+m*Q+f*ne,r[3]=b*E+w*v+y*z+A*R,r[7]=b*T+w*I+y*k+A*j,r[11]=b*U+w*N+y*H+A*q,r[15]=b*M+w*D+y*Q+A*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],a=e[8],r=e[12],s=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],p=e[14],g=e[3],x=e[7],m=e[11],f=e[15];return g*(+r*l*d-a*c*d-r*o*u+n*c*u+a*o*p-n*l*p)+x*(+t*l*p-t*c*u+r*s*u-a*s*p+a*c*h-r*l*h)+m*(+t*c*d-t*o*p-r*s*d+n*s*p+r*o*h-n*c*h)+f*(-a*o*h-t*l*d+t*o*u+a*s*d-n*s*u+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],a=e[2],r=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],p=e[11],g=e[12],x=e[13],m=e[14],f=e[15],b=d*m*c-x*u*c+x*l*p-o*m*p-d*l*f+o*u*f,w=g*u*c-h*m*c-g*l*p+s*m*p+h*l*f-s*u*f,y=h*x*c-g*d*c+g*o*p-s*x*p-h*o*f+s*d*f,A=g*d*l-h*x*l-g*o*u+s*x*u+h*o*m-s*d*m,E=t*b+n*w+a*y+r*A;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/E;return e[0]=b*T,e[1]=(x*u*r-d*m*r-x*a*p+n*m*p+d*a*f-n*u*f)*T,e[2]=(o*m*r-x*l*r+x*a*c-n*m*c-o*a*f+n*l*f)*T,e[3]=(d*l*r-o*u*r-d*a*c+n*u*c+o*a*p-n*l*p)*T,e[4]=w*T,e[5]=(h*m*r-g*u*r+g*a*p-t*m*p-h*a*f+t*u*f)*T,e[6]=(g*l*r-s*m*r-g*a*c+t*m*c+s*a*f-t*l*f)*T,e[7]=(s*u*r-h*l*r+h*a*c-t*u*c-s*a*p+t*l*p)*T,e[8]=y*T,e[9]=(g*d*r-h*x*r-g*n*p+t*x*p+h*n*f-t*d*f)*T,e[10]=(s*x*r-g*o*r+g*n*c-t*x*c-s*n*f+t*o*f)*T,e[11]=(h*o*r-s*d*r-h*n*c+t*d*c+s*n*p-t*o*p)*T,e[12]=A*T,e[13]=(h*x*a-g*d*a+g*n*u-t*x*u-h*n*m+t*d*m)*T,e[14]=(g*o*a-s*x*a-g*n*l+t*x*l+s*n*m-t*o*m)*T,e[15]=(s*d*a-h*o*a+h*n*l-t*d*l-s*n*u+t*o*u)*T,this}scale(e){let t=this.elements,n=e.x,a=e.y,r=e.z;return t[0]*=n,t[4]*=a,t[8]*=r,t[1]*=n,t[5]*=a,t[9]*=r,t[2]*=n,t[6]*=a,t[10]*=r,t[3]*=n,t[7]*=a,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,a))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),a=Math.sin(t),r=1-n,s=e.x,o=e.y,l=e.z,c=r*s,h=r*o;return this.set(c*s+n,c*o-a*l,c*l+a*o,0,c*o+a*l,h*o+n,h*l-a*s,0,c*l-a*o,h*l+a*s,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,a,r,s){return this.set(1,n,r,0,e,1,s,0,t,a,1,0,0,0,0,1),this}compose(e,t,n){let a=this.elements,r=t._x,s=t._y,o=t._z,l=t._w,c=r+r,h=s+s,d=o+o,u=r*c,p=r*h,g=r*d,x=s*h,m=s*d,f=o*d,b=l*c,w=l*h,y=l*d,A=n.x,E=n.y,T=n.z;return a[0]=(1-(x+f))*A,a[1]=(p+y)*A,a[2]=(g-w)*A,a[3]=0,a[4]=(p-y)*E,a[5]=(1-(u+f))*E,a[6]=(m+b)*E,a[7]=0,a[8]=(g+w)*T,a[9]=(m-b)*T,a[10]=(1-(u+x))*T,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,n){let a=this.elements,r=fa.set(a[0],a[1],a[2]).length(),s=fa.set(a[4],a[5],a[6]).length(),o=fa.set(a[8],a[9],a[10]).length();this.determinant()<0&&(r=-r),e.x=a[12],e.y=a[13],e.z=a[14],bn.copy(this);let c=1/r,h=1/s,d=1/o;return bn.elements[0]*=c,bn.elements[1]*=c,bn.elements[2]*=c,bn.elements[4]*=h,bn.elements[5]*=h,bn.elements[6]*=h,bn.elements[8]*=d,bn.elements[9]*=d,bn.elements[10]*=d,t.setFromRotationMatrix(bn),n.x=r,n.y=s,n.z=o,this}makePerspective(e,t,n,a,r,s,o=xn,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-a),u=(t+e)/(t-e),p=(n+a)/(n-a),g,x;if(l)g=r/(s-r),x=s*r/(s-r);else if(o===xn)g=-(s+r)/(s-r),x=-2*s*r/(s-r);else if(o===or)g=-s/(s-r),x=-s*r/(s-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,a,r,s,o=xn,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-a),u=-(t+e)/(t-e),p=-(n+a)/(n-a),g,x;if(l)g=1/(s-r),x=s/(s-r);else if(o===xn)g=-2/(s-r),x=-(s+r)/(s-r);else if(o===or)g=-1/(s-r),x=-r/(s-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let a=0;a<16;a++)if(t[a]!==n[a])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},fa=new W,bn=new at,jf=new W(0,0,0),Xf=new W(1,1,1),di=new W,ss=new W,an=new W,Hh=new at,Vh=new $n,vn=class i{constructor(e=0,t=0,n=0,a=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,a=this._order){return this._x=e,this._y=t,this._z=n,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let a=e.elements,r=a[0],s=a[4],o=a[8],l=a[1],c=a[5],h=a[9],d=a[2],u=a[6],p=a[10];switch(t){case"XYZ":this._y=Math.asin(Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-s,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ye(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(Ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ye(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Hh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Vh.setFromEuler(this),this.setFromQuaternion(Vh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vn.DEFAULT_ORDER="XYZ";var Ta=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},qf=0,Gh=new W,pa=new $n,jn=new at,os=new W,ir=new W,Yf=new W,Jf=new $n,Wh=new W(1,0,0),jh=new W(0,1,0),Xh=new W(0,0,1),qh={type:"added"},Zf={type:"removed"},ma={type:"childadded",child:null},Lc={type:"childremoved",child:null},zt=class i extends Zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=Ur(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new W,t=new vn,n=new $n,a=new W(1,1,1);function r(){n.setFromEuler(t,!1)}function s(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new at},normalMatrix:{value:new Ve}}),this.matrix=new at,this.matrixWorld=new at,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ta,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return pa.setFromAxisAngle(e,t),this.quaternion.multiply(pa),this}rotateOnWorldAxis(e,t){return pa.setFromAxisAngle(e,t),this.quaternion.premultiply(pa),this}rotateX(e){return this.rotateOnAxis(Wh,e)}rotateY(e){return this.rotateOnAxis(jh,e)}rotateZ(e){return this.rotateOnAxis(Xh,e)}translateOnAxis(e,t){return Gh.copy(e).applyQuaternion(this.quaternion),this.position.add(Gh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wh,e)}translateY(e){return this.translateOnAxis(jh,e)}translateZ(e){return this.translateOnAxis(Xh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?os.copy(e):os.set(e,t,n);let a=this.parent;this.updateWorldMatrix(!0,!1),ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jn.lookAt(ir,os,this.up):jn.lookAt(os,ir,this.up),this.quaternion.setFromRotationMatrix(jn),a&&(jn.extractRotation(a.matrixWorld),pa.setFromRotationMatrix(jn),this.quaternion.premultiply(pa.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(qh),ma.child=e,this.dispatchEvent(ma),ma.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Zf),Lc.child=e,this.dispatchEvent(Lc),Lc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),jn.multiply(e.parent.matrixWorld)),e.applyMatrix4(jn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(qh),ma.child=e,this.dispatchEvent(ma),ma.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,a=this.children.length;n<a;n++){let s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let a=this.children;for(let r=0,s=a.length;r<s;r++)a[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,e,Yf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,Jf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,a=t.length;n<a;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,a=t.length;n<a;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,a=t.length;n<a;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let a=this.children;for(let r=0,s=a.length;r<s;r++)a[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(e),a.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));a.material=o}else a.material=r(e.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];a.animations.push(r(e.animations,l))}}if(t){let o=s(e.geometries),l=s(e.materials),c=s(e.textures),h=s(e.images),d=s(e.shapes),u=s(e.skeletons),p=s(e.animations),g=s(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=a,n;function s(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let a=e.children[n];this.add(a.clone())}return this}};zt.DEFAULT_UP=new W(0,1,0);zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var yn=new W,Xn=new W,Dc=new W,qn=new W,ga=new W,ba=new W,Yh=new W,Fc=new W,Oc=new W,Bc=new W,zc=new vt,Hc=new vt,Vc=new vt,pi=class i{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,a){a.subVectors(n,t),yn.subVectors(e,t),a.cross(yn);let r=a.lengthSq();return r>0?a.multiplyScalar(1/Math.sqrt(r)):a.set(0,0,0)}static getBarycoord(e,t,n,a,r){yn.subVectors(a,t),Xn.subVectors(n,t),Dc.subVectors(e,t);let s=yn.dot(yn),o=yn.dot(Xn),l=yn.dot(Dc),c=Xn.dot(Xn),h=Xn.dot(Dc),d=s*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(c*l-o*h)*u,g=(s*h-o*l)*u;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,a){return this.getBarycoord(e,t,n,a,qn)===null?!1:qn.x>=0&&qn.y>=0&&qn.x+qn.y<=1}static getInterpolation(e,t,n,a,r,s,o,l){return this.getBarycoord(e,t,n,a,qn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,qn.x),l.addScaledVector(s,qn.y),l.addScaledVector(o,qn.z),l)}static getInterpolatedAttribute(e,t,n,a,r,s){return zc.setScalar(0),Hc.setScalar(0),Vc.setScalar(0),zc.fromBufferAttribute(e,t),Hc.fromBufferAttribute(e,n),Vc.fromBufferAttribute(e,a),s.setScalar(0),s.addScaledVector(zc,r.x),s.addScaledVector(Hc,r.y),s.addScaledVector(Vc,r.z),s}static isFrontFacing(e,t,n,a){return yn.subVectors(n,t),Xn.subVectors(e,t),yn.cross(Xn).dot(a)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,a){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,n,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yn.subVectors(this.c,this.b),Xn.subVectors(this.a,this.b),yn.cross(Xn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,a,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,a,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,a=this.b,r=this.c,s,o;ga.subVectors(a,n),ba.subVectors(r,n),Fc.subVectors(e,n);let l=ga.dot(Fc),c=ba.dot(Fc);if(l<=0&&c<=0)return t.copy(n);Oc.subVectors(e,a);let h=ga.dot(Oc),d=ba.dot(Oc);if(h>=0&&d<=h)return t.copy(a);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return s=l/(l-h),t.copy(n).addScaledVector(ga,s);Bc.subVectors(e,r);let p=ga.dot(Bc),g=ba.dot(Bc);if(g>=0&&p<=g)return t.copy(r);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(ba,o);let m=h*g-p*d;if(m<=0&&d-h>=0&&p-g>=0)return Yh.subVectors(r,a),o=(d-h)/(d-h+(p-g)),t.copy(a).addScaledVector(Yh,o);let f=1/(m+x+u);return s=x*f,o=u*f,t.copy(n).addScaledVector(ga,s).addScaledVector(ba,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Xd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ui={h:0,s:0,l:0},cs={h:0,s:0,l:0};function Gc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ze.colorSpaceToWorking(this,t),this}setRGB(e,t,n,a=Ze.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ze.colorSpaceToWorking(this,a),this}setHSL(e,t,n,a=Ze.workingColorSpace){if(e=zf(e,1),t=Ye(t,0,1),n=Ye(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,s=2*n-r;this.r=Gc(s,r,e+1/3),this.g=Gc(s,r,e),this.b=Gc(s,r,e-1/3)}return Ze.colorSpaceToWorking(this,a),this}setStyle(e,t=Ut){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,s=a[1],o=a[2];switch(s){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=a[1],s=r.length;if(s===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ut){let n=Xd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Yn(e.r),this.g=Yn(e.g),this.b=Yn(e.b),this}copyLinearToSRGB(e){return this.r=_a(e.r),this.g=_a(e.g),this.b=_a(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ut){return Ze.workingToColorSpace(Ft.copy(this),e),Math.round(Ye(Ft.r*255,0,255))*65536+Math.round(Ye(Ft.g*255,0,255))*256+Math.round(Ye(Ft.b*255,0,255))}getHexString(e=Ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ze.workingColorSpace){Ze.workingToColorSpace(Ft.copy(this),t);let n=Ft.r,a=Ft.g,r=Ft.b,s=Math.max(n,a,r),o=Math.min(n,a,r),l,c,h=(o+s)/2;if(o===s)l=0,c=0;else{let d=s-o;switch(c=h<=.5?d/(s+o):d/(2-s-o),s){case n:l=(a-r)/d+(a<r?6:0);break;case a:l=(r-n)/d+2;break;case r:l=(n-a)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ze.workingColorSpace){return Ze.workingToColorSpace(Ft.copy(this),t),e.r=Ft.r,e.g=Ft.g,e.b=Ft.b,e}getStyle(e=Ut){Ze.workingToColorSpace(Ft.copy(this),e);let t=Ft.r,n=Ft.g,a=Ft.b;return e!==Ut?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(a*255)})`}offsetHSL(e,t,n){return this.getHSL(ui),this.setHSL(ui.h+e,ui.s+t,ui.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ui),e.getHSL(cs);let n=Ec(ui.h,cs.h,t),a=Ec(ui.s,cs.s,t),r=Ec(ui.l,cs.l,t);return this.setHSL(n,a,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,a=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*a,this.g=r[1]*t+r[4]*n+r[7]*a,this.b=r[2]*t+r[5]*n+r[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ft=new je;je.NAMES=Xd;var $f=0,yi=class extends Zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=Ur(),this.name="",this.type="Material",this.blending=Bi,this.side=Jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vs,this.blendDst=_s,this.blendEquation=gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=zi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$c,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oi,this.stencilZFail=Oi,this.stencilZPass=Oi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let a=this[t];if(a===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(n):a&&a.isVector3&&n&&n.isVector3?a.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Bi&&(n.blending=this.blending),this.side!==Jn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==vs&&(n.blendSrc=this.blendSrc),this.blendDst!==_s&&(n.blendDst=this.blendDst),this.blendEquation!==gi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==zi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==$c&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Oi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Oi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Oi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function a(r){let s=[];for(let o in r){let l=r[o];delete l.metadata,s.push(l)}return s}if(t){let r=a(e.textures),s=a(e.images);r.length>0&&(n.textures=r),s.length>0&&(n.images=s)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let a=t.length;n=new Array(a);for(let r=0;r!==a;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Kn=class extends yi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=cl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Tt=new W,ls=new Xe,Kf=0,Bt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Kf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Kc,this.updateRanges=[],this.gpuType=kn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let a=0,r=this.itemSize;a<r;a++)this.array[e+a]=t.array[n+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ls.fromBufferAttribute(this,t),ls.applyMatrix3(e),this.setXY(t,ls.x,ls.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix3(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix4(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyNormalMatrix(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.transformDirection(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=er(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Zt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=er(t,this.array)),t}setX(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=er(t,this.array)),t}setY(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=er(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=er(t,this.array)),t}setW(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),n=Zt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,a){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),n=Zt(n,this.array),a=Zt(a,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=a,this}setXYZW(e,t,n,a,r){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),n=Zt(n,this.array),a=Zt(a,this.array),r=Zt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=a,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Kc&&(e.usage=this.usage),e}};var dr=class extends Bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ur=class extends Bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var wt=class extends Bt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Qf=0,un=new at,Wc=new zt,ya=new W,rn=new bi,ar=new bi,Rt=new W,Qt=class i extends Zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qf++}),this.uuid=Ur(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(_l(e)?ur:dr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ve().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return un.makeRotationFromQuaternion(e),this.applyMatrix4(un),this}rotateX(e){return un.makeRotationX(e),this.applyMatrix4(un),this}rotateY(e){return un.makeRotationY(e),this.applyMatrix4(un),this}rotateZ(e){return un.makeRotationZ(e),this.applyMatrix4(un),this}translate(e,t,n){return un.makeTranslation(e,t,n),this.applyMatrix4(un),this}scale(e,t,n){return un.makeScale(e,t,n),this.applyMatrix4(un),this}lookAt(e){return Wc.lookAt(e),Wc.updateMatrix(),this.applyMatrix4(Wc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ya).negate(),this.translate(ya.x,ya.y,ya.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let a=0,r=e.length;a<r;a++){let s=e[a];n.push(s.x,s.y,s.z||0)}this.setAttribute("position",new wt(n,3))}else{let n=Math.min(e.length,t.count);for(let a=0;a<n;a++){let r=e[a];t.setXYZ(a,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,a=t.length;n<a;n++){let r=t[n];rn.setFromBufferAttribute(r),this.morphTargetsRelative?(Rt.addVectors(this.boundingBox.min,rn.min),this.boundingBox.expandByPoint(Rt),Rt.addVectors(this.boundingBox.max,rn.max),this.boundingBox.expandByPoint(Rt)):(this.boundingBox.expandByPoint(rn.min),this.boundingBox.expandByPoint(rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ea);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){let n=this.boundingSphere.center;if(rn.setFromBufferAttribute(e),t)for(let r=0,s=t.length;r<s;r++){let o=t[r];ar.setFromBufferAttribute(o),this.morphTargetsRelative?(Rt.addVectors(rn.min,ar.min),rn.expandByPoint(Rt),Rt.addVectors(rn.max,ar.max),rn.expandByPoint(Rt)):(rn.expandByPoint(ar.min),rn.expandByPoint(ar.max))}rn.getCenter(n);let a=0;for(let r=0,s=e.count;r<s;r++)Rt.fromBufferAttribute(e,r),a=Math.max(a,n.distanceToSquared(Rt));if(t)for(let r=0,s=t.length;r<s;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Rt.fromBufferAttribute(o,c),l&&(ya.fromBufferAttribute(e,c),Rt.add(ya)),a=Math.max(a,n.distanceToSquared(Rt))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,a=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Bt(new Float32Array(4*n.count),4));let s=this.getAttribute("tangent"),o=[],l=[];for(let U=0;U<n.count;U++)o[U]=new W,l[U]=new W;let c=new W,h=new W,d=new W,u=new Xe,p=new Xe,g=new Xe,x=new W,m=new W;function f(U,M,v){c.fromBufferAttribute(n,U),h.fromBufferAttribute(n,M),d.fromBufferAttribute(n,v),u.fromBufferAttribute(r,U),p.fromBufferAttribute(r,M),g.fromBufferAttribute(r,v),h.sub(c),d.sub(c),p.sub(u),g.sub(u);let I=1/(p.x*g.y-g.x*p.y);isFinite(I)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(I),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(I),o[U].add(x),o[M].add(x),o[v].add(x),l[U].add(m),l[M].add(m),l[v].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let U=0,M=b.length;U<M;++U){let v=b[U],I=v.start,N=v.count;for(let D=I,z=I+N;D<z;D+=3)f(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let w=new W,y=new W,A=new W,E=new W;function T(U){A.fromBufferAttribute(a,U),E.copy(A);let M=o[U];w.copy(M),w.sub(A.multiplyScalar(A.dot(M))).normalize(),y.crossVectors(E,M);let I=y.dot(l[U])<0?-1:1;s.setXYZW(U,w.x,w.y,w.z,I)}for(let U=0,M=b.length;U<M;++U){let v=b[U],I=v.start,N=v.count;for(let D=I,z=I+N;D<z;D+=3)T(e.getX(D+0)),T(e.getX(D+1)),T(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let a=new W,r=new W,s=new W,o=new W,l=new W,c=new W,h=new W,d=new W;if(e)for(let u=0,p=e.count;u<p;u+=3){let g=e.getX(u+0),x=e.getX(u+1),m=e.getX(u+2);a.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),s.fromBufferAttribute(t,m),h.subVectors(s,r),d.subVectors(a,r),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)a.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),s.fromBufferAttribute(t,u+2),h.subVectors(s,r),d.subVectors(a,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Rt.fromBufferAttribute(e,t),Rt.normalize(),e.setXYZ(t,Rt.x,Rt.y,Rt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),p=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*h;for(let f=0;f<h;f++)u[g++]=c[p++]}return new Bt(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,a=this.attributes;for(let o in a){let l=a[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],p=e(u,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let a={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(e.data))}h.length>0&&(a[l]=h,r=!0)}r&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let a=e.attributes;for(let c in a){let h=a[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,h=s.length;c<h;c++){let d=s[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jh=new at,Di=new hr,hs=new Ea,Zh=new W,ds=new W,us=new W,fs=new W,jc=new W,ps=new W,$h=new W,ms=new W,At=class extends zt{constructor(e=new Qt,t=new Kn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let a=t[n[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=a.length;r<s;r++){let o=a[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,a=n.attributes.position,r=n.morphAttributes.position,s=n.morphTargetsRelative;t.fromBufferAttribute(a,e);let o=this.morphTargetInfluences;if(r&&o){ps.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(jc.fromBufferAttribute(d,e),s?ps.addScaledVector(jc,h):ps.addScaledVector(jc.sub(t),h))}t.add(ps)}return t}raycast(e,t){let n=this.geometry,a=this.material,r=this.matrixWorld;a!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),hs.copy(n.boundingSphere),hs.applyMatrix4(r),Di.copy(e.ray).recast(e.near),!(hs.containsPoint(Di.origin)===!1&&(Di.intersectSphere(hs,Zh)===null||Di.origin.distanceToSquared(Zh)>(e.far-e.near)**2))&&(Jh.copy(r).invert(),Di.copy(e.ray).applyMatrix4(Jh),!(n.boundingBox!==null&&Di.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Di)))}_computeIntersections(e,t,n){let a,r=this.geometry,s=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(s))for(let g=0,x=u.length;g<x;g++){let m=u[g],f=s[m.materialIndex],b=Math.max(m.start,p.start),w=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let y=b,A=w;y<A;y+=3){let E=o.getX(y),T=o.getX(y+1),U=o.getX(y+2);a=gs(this,f,e,n,c,h,d,E,T,U),a&&(a.faceIndex=Math.floor(y/3),a.face.materialIndex=m.materialIndex,t.push(a))}}else{let g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let b=o.getX(m),w=o.getX(m+1),y=o.getX(m+2);a=gs(this,s,e,n,c,h,d,b,w,y),a&&(a.faceIndex=Math.floor(m/3),t.push(a))}}else if(l!==void 0)if(Array.isArray(s))for(let g=0,x=u.length;g<x;g++){let m=u[g],f=s[m.materialIndex],b=Math.max(m.start,p.start),w=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=b,A=w;y<A;y+=3){let E=y,T=y+1,U=y+2;a=gs(this,f,e,n,c,h,d,E,T,U),a&&(a.faceIndex=Math.floor(y/3),a.face.materialIndex=m.materialIndex,t.push(a))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let b=m,w=m+1,y=m+2;a=gs(this,s,e,n,c,h,d,b,w,y),a&&(a.faceIndex=Math.floor(m/3),t.push(a))}}}};function ep(i,e,t,n,a,r,s,o){let l;if(e.side===Xt?l=n.intersectTriangle(s,r,a,!0,o):l=n.intersectTriangle(a,r,s,e.side===Jn,o),l===null)return null;ms.copy(o),ms.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ms);return c<t.near||c>t.far?null:{distance:c,point:ms.clone(),object:i}}function gs(i,e,t,n,a,r,s,o,l,c){i.getVertexPosition(o,ds),i.getVertexPosition(l,us),i.getVertexPosition(c,fs);let h=ep(i,e,t,n,ds,us,fs,$h);if(h){let d=new W;pi.getBarycoord($h,ds,us,fs,d),a&&(h.uv=pi.getInterpolatedAttribute(a,o,l,c,d,new Xe)),r&&(h.uv1=pi.getInterpolatedAttribute(r,o,l,c,d,new Xe)),s&&(h.normal=pi.getInterpolatedAttribute(s,o,l,c,d,new W),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new W,materialIndex:0};pi.getNormal(ds,us,fs,u.normal),h.face=u,h.barycoord=d}return h}var Un=class i extends Qt{constructor(e=1,t=1,n=1,a=1,r=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:a,heightSegments:r,depthSegments:s};let o=this;a=Math.floor(a),r=Math.floor(r),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=0,p=0;g("z","y","x",-1,-1,n,t,e,s,r,0),g("z","y","x",1,-1,n,t,-e,s,r,1),g("x","z","y",1,1,e,n,t,a,s,2),g("x","z","y",1,-1,e,n,-t,a,s,3),g("x","y","z",1,-1,e,t,n,a,r,4),g("x","y","z",-1,-1,e,t,-n,a,r,5),this.setIndex(l),this.setAttribute("position",new wt(c,3)),this.setAttribute("normal",new wt(h,3)),this.setAttribute("uv",new wt(d,2));function g(x,m,f,b,w,y,A,E,T,U,M){let v=y/T,I=A/U,N=y/2,D=A/2,z=E/2,k=T+1,H=U+1,Q=0,R=0,j=new W;for(let q=0;q<H;q++){let ne=q*I-D;for(let F=0;F<k;F++){let Z=F*v-N;j[x]=Z*b,j[m]=ne*w,j[f]=z,c.push(j.x,j.y,j.z),j[x]=0,j[m]=0,j[f]=E>0?1:-1,h.push(j.x,j.y,j.z),d.push(F/T),d.push(1-q/U),Q+=1}}for(let q=0;q<U;q++)for(let ne=0;ne<T;ne++){let F=u+ne+k*q,Z=u+ne+k*(q+1),ee=u+(ne+1)+k*(q+1),fe=u+(ne+1)+k*q;l.push(F,Z,fe),l.push(Z,ee,fe),R+=6}o.addGroup(p,R,M),p+=R,u+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ji(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let a=i[t][n];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=a.clone():Array.isArray(a)?e[t][n]=a.slice():e[t][n]=a}}return e}function Ht(i){let e={};for(let t=0;t<i.length;t++){let n=ji(i[t]);for(let a in n)e[a]=n[a]}return e}function tp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ml(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ze.workingColorSpace}var qd={clone:ji,merge:Ht},np=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ip=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_n=class extends yi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=np,this.fragmentShader=ip,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ji(e.uniforms),this.uniformsGroups=tp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let a in this.uniforms){let s=this.uniforms[a].value;s&&s.isTexture?t.uniforms[a]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[a]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[a]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[a]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[a]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[a]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[a]={type:"m4",value:s.toArray()}:t.uniforms[a]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let a in this.extensions)this.extensions[a]===!0&&(n[a]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},fr=class extends zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new at,this.projectionMatrix=new at,this.projectionMatrixInverse=new at,this.coordinateSystem=xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},fi=new W,Kh=new Xe,Qh=new Xe,Ot=class extends fr{constructor(e=50,t=1,n=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Es*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Sc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Es*2*Math.atan(Math.tan(Sc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fi.x,fi.y).multiplyScalar(-e/fi.z),fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fi.x,fi.y).multiplyScalar(-e/fi.z)}getViewSize(e,t){return this.getViewBounds(e,Kh,Qh),t.subVectors(Qh,Kh)}setViewOffset(e,t,n,a,r,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=a,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Sc*.5*this.fov)/this.zoom,n=2*t,a=this.aspect*n,r=-.5*a,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,c=s.fullHeight;r+=s.offsetX*a/l,t-=s.offsetY*n/c,a*=s.width/l,n*=s.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+a,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},xa=-90,va=1,Is=class extends zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let a=new Ot(xa,va,e,t);a.layers=this.layers,this.add(a);let r=new Ot(xa,va,e,t);r.layers=this.layers,this.add(r);let s=new Ot(xa,va,e,t);s.layers=this.layers,this.add(s);let o=new Ot(xa,va,e,t);o.layers=this.layers,this.add(o);let l=new Ot(xa,va,e,t);l.layers=this.layers,this.add(l);let c=new Ot(xa,va,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,a,r,s,o,l]=t;for(let c of t)this.remove(c);if(e===xn)n.up.set(0,1,0),n.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===or)n.up.set(0,-1,0),n.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,s,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,a),e.render(t,r),e.setRenderTarget(n,1,a),e.render(t,s),e.setRenderTarget(n,2,a),e.render(t,o),e.setRenderTarget(n,3,a),e.render(t,l),e.setRenderTarget(n,4,a),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,a),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},pr=class extends jt{constructor(e=[],t=Gi,n,a,r,s,o,l,c,h){super(e,t,n,a,r,s,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Rs=class extends Rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},a=[n,n,n,n,n,n];this.texture=new pr(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},a=new Un(5,5,5),r=new _n({name:"CubemapFromEquirect",uniforms:ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xt,blending:ei});r.uniforms.tEquirect.value=t;let s=new At(a,r),o=t.minFilter;return t.minFilter===Nn&&(t.minFilter=Kt),new Is(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,n=!0,a=!0){let r=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,n,a);e.setRenderTarget(r)}},Wt=class extends zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},ap={type:"move"},Aa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let a=null,r=null,s=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),f=this._getHandJoint(c,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(a=t.getPose(e.targetRaySpace,n),a===null&&r!==null&&(a=r),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ap)))}return o!==null&&(o.visible=a!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Wt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var mr=class extends zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Ca=class extends jt{constructor(e=null,t=1,n=1,a,r,s,o,l,c=$t,h=$t,d,u){super(null,s,o,l,c,h,a,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xc=new W,rp=new W,sp=new Ve,In=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,a){return this.normal.set(e,t,n),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let a=Xc.subVectors(n,t).cross(rp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Xc),a=this.normal.dot(n);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/a;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||sp.getNormalMatrix(e),a=this.coplanarPoint(Xc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-a.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Fi=new Ea,op=new Xe(.5,.5),bs=new W,Ia=class{constructor(e=new In,t=new In,n=new In,a=new In,r=new In,s=new In){this.planes=[e,t,n,a,r,s]}set(e,t,n,a,r,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(a),o[4].copy(r),o[5].copy(s),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=xn,n=!1){let a=this.planes,r=e.elements,s=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],p=r[7],g=r[8],x=r[9],m=r[10],f=r[11],b=r[12],w=r[13],y=r[14],A=r[15];if(a[0].setComponents(c-s,p-h,f-g,A-b).normalize(),a[1].setComponents(c+s,p+h,f+g,A+b).normalize(),a[2].setComponents(c+o,p+d,f+x,A+w).normalize(),a[3].setComponents(c-o,p-d,f-x,A-w).normalize(),n)a[4].setComponents(l,u,m,y).normalize(),a[5].setComponents(c-l,p-u,f-m,A-y).normalize();else if(a[4].setComponents(c-l,p-u,f-m,A-y).normalize(),t===xn)a[5].setComponents(c+l,p+u,f+m,A+y).normalize();else if(t===or)a[5].setComponents(l,u,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Fi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Fi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Fi)}intersectsSprite(e){Fi.center.set(0,0,0);let t=op.distanceTo(e.center);return Fi.radius=.7071067811865476+t,Fi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Fi)}intersectsSphere(e){let t=this.planes,n=e.center,a=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<a)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let a=t[n];if(bs.x=a.normal.x>0?e.max.x:e.min.x,bs.y=a.normal.y>0?e.max.y:e.min.y,bs.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(bs)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var gr=class extends jt{constructor(e,t,n,a,r,s,o,l,c){super(e,t,n,a,r,s,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},br=class extends jt{constructor(e,t,n=wi,a,r,s,o=$t,l=$t,c,h=Ma,d=1){if(h!==Ma&&h!==La)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,a,r,s,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Sa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},yr=class extends jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Ra=class i extends Qt{constructor(e=1,t=32,n=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:a},t=Math.max(3,t);let r=[],s=[],o=[],l=[],c=new W,h=new Xe;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let p=n+d/t*a;c.x=e*Math.cos(p),c.y=e*Math.sin(p),s.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(s[u]/e+1)/2,h.y=(s[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new wt(s,3)),this.setAttribute("normal",new wt(o,3)),this.setAttribute("uv",new wt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},xr=class i extends Qt{constructor(e=1,t=1,n=1,a=32,r=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:a,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:l};let c=this;a=Math.floor(a),r=Math.floor(r);let h=[],d=[],u=[],p=[],g=0,x=[],m=n/2,f=0;b(),s===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new wt(d,3)),this.setAttribute("normal",new wt(u,3)),this.setAttribute("uv",new wt(p,2));function b(){let y=new W,A=new W,E=0,T=(t-e)/n;for(let U=0;U<=r;U++){let M=[],v=U/r,I=v*(t-e)+e;for(let N=0;N<=a;N++){let D=N/a,z=D*l+o,k=Math.sin(z),H=Math.cos(z);A.x=I*k,A.y=-v*n+m,A.z=I*H,d.push(A.x,A.y,A.z),y.set(k,T,H).normalize(),u.push(y.x,y.y,y.z),p.push(D,1-v),M.push(g++)}x.push(M)}for(let U=0;U<a;U++)for(let M=0;M<r;M++){let v=x[M][U],I=x[M+1][U],N=x[M+1][U+1],D=x[M][U+1];(e>0||M!==0)&&(h.push(v,I,D),E+=3),(t>0||M!==r-1)&&(h.push(I,N,D),E+=3)}c.addGroup(f,E,0),f+=E}function w(y){let A=g,E=new Xe,T=new W,U=0,M=y===!0?e:t,v=y===!0?1:-1;for(let N=1;N<=a;N++)d.push(0,m*v,0),u.push(0,v,0),p.push(.5,.5),g++;let I=g;for(let N=0;N<=a;N++){let z=N/a*l+o,k=Math.cos(z),H=Math.sin(z);T.x=M*H,T.y=m*v,T.z=M*k,d.push(T.x,T.y,T.z),u.push(0,v,0),E.x=k*.5+.5,E.y=H*.5*v+.5,p.push(E.x,E.y),g++}for(let N=0;N<a;N++){let D=A+N,z=I+N;y===!0?h.push(z,z+1,D):h.push(z+1,z,D),U+=3}c.addGroup(f,U,y===!0?1:2),f+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Qn=class i extends Qt{constructor(e=1,t=1,n=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:a};let r=e/2,s=t/2,o=Math.floor(n),l=Math.floor(a),c=o+1,h=l+1,d=e/o,u=t/l,p=[],g=[],x=[],m=[];for(let f=0;f<h;f++){let b=f*u-s;for(let w=0;w<c;w++){let y=w*d-r;g.push(y,-b,0),x.push(0,0,1),m.push(w/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let b=0;b<o;b++){let w=b+c*f,y=b+c*(f+1),A=b+1+c*(f+1),E=b+1+c*f;p.push(w,y,E),p.push(y,A,E)}this.setIndex(p),this.setAttribute("position",new wt(g,3)),this.setAttribute("normal",new wt(x,3)),this.setAttribute("uv",new wt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},vr=class i extends Qt{constructor(e=.5,t=1,n=32,a=1,r=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:a,thetaStart:r,thetaLength:s},n=Math.max(3,n),a=Math.max(1,a);let o=[],l=[],c=[],h=[],d=e,u=(t-e)/a,p=new W,g=new Xe;for(let x=0;x<=a;x++){for(let m=0;m<=n;m++){let f=r+m/n*s;p.x=d*Math.cos(f),p.y=d*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,h.push(g.x,g.y)}d+=u}for(let x=0;x<a;x++){let m=x*(n+1);for(let f=0;f<n;f++){let b=f+m,w=b,y=b+n+1,A=b+n+2,E=b+1;o.push(w,y,E),o.push(y,A,E)}}this.setIndex(o),this.setAttribute("position",new wt(l,3)),this.setAttribute("normal",new wt(c,3)),this.setAttribute("uv",new wt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var xi=class extends yi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yl,this.normalScale=new Xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Us=class extends yi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ps=class extends yi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ys(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function cp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Vi=class{constructor(e,t,n,a){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=a!==void 0?a:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,a=t[n],r=t[n-1];n:{e:{let s;t:{i:if(!(e<a)){for(let o=n+2;;){if(a===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=a,a=t[++n],e<a)break e}s=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(a=r,r=t[--n-1],e>=r)break e}s=n,n=0;break t}break n}for(;n<s;){let o=n+s>>>1;e<t[o]?s=o:n=o+1}if(a=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,a)}return this.interpolate_(n,r,e,a)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,a=this.valueSize,r=e*a;for(let s=0;s!==a;++s)t[s]=n[r+s];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ns=class extends Vi{constructor(e,t,n,a){super(e,t,n,a),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yc,endingEnd:Yc}}intervalChanged_(e,t,n){let a=this.parameterPositions,r=e-2,s=e+1,o=a[r],l=a[s];if(o===void 0)switch(this.getSettings_().endingStart){case Jc:r=e,o=2*t-n;break;case Zc:r=a.length-2,o=t+a[r]-a[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Jc:s=e,l=2*n-t;break;case Zc:s=1,l=n+a[1]-a[0];break;default:s=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=s*h}interpolate_(e,t,n,a){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(n-t)/(a-t),x=g*g,m=x*g,f=-u*m+2*u*x-u*g,b=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*g+1,w=(-1-p)*m+(1.5+p)*x+.5*g,y=p*m-p*x;for(let A=0;A!==o;++A)r[A]=f*s[h+A]+b*s[c+A]+w*s[l+A]+y*s[d+A];return r}},ks=class extends Vi{constructor(e,t,n,a){super(e,t,n,a)}interpolate_(e,t,n,a){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(a-t),d=1-h;for(let u=0;u!==o;++u)r[u]=s[c+u]*d+s[l+u]*h;return r}},Ls=class extends Vi{constructor(e,t,n,a){super(e,t,n,a)}interpolate_(e){return this.copySampleValue_(e-1)}},sn=class{constructor(e,t,n,a){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ys(t,this.TimeBufferType),this.values=ys(n,this.ValueBufferType),this.setInterpolation(a||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ys(e.times,Array),values:ys(e.values,Array)};let a=e.getInterpolation();a!==e.DefaultInterpolation&&(n.interpolation=a)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ls(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ks(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ns(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case rr:t=this.InterpolantFactoryMethodDiscrete;break;case Ss:t=this.InterpolantFactoryMethodLinear;break;case xs:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return rr;case this.InterpolantFactoryMethodLinear:return Ss;case this.InterpolantFactoryMethodSmooth:return xs}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,a=t.length;n!==a;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,a=t.length;n!==a;++n)t[n]*=e}return this}trim(e,t){let n=this.times,a=n.length,r=0,s=a-1;for(;r!==a&&n[r]<e;)++r;for(;s!==-1&&n[s]>t;)--s;if(++s,r!==0||s!==a){r>=s&&(s=Math.max(s,1),r=s-1);let o=this.getValueSize();this.times=n.slice(r,s),this.values=this.values.slice(r*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,a=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(s!==null&&s>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,s),e=!1;break}s=l}if(a!==void 0&&cp(a))for(let o=0,l=a.length;o!==l;++o){let c=a[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),a=this.getInterpolation()===xs,r=e.length-1,s=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(a)l=!0;else{let d=o*n,u=d-n,p=d+n;for(let g=0;g!==n;++g){let x=t[d+g];if(x!==t[u+g]||x!==t[p+g]){l=!0;break}}}if(l){if(o!==s){e[s]=e[o];let d=o*n,u=s*n;for(let p=0;p!==n;++p)t[u+p]=t[d+p]}++s}}if(r>0){e[s]=e[r];for(let o=r*n,l=s*n,c=0;c!==n;++c)t[l+c]=t[o+c];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,a=new n(this.name,e,t);return a.createInterpolant=this.createInterpolant,a}};sn.prototype.ValueTypeName="";sn.prototype.TimeBufferType=Float32Array;sn.prototype.ValueBufferType=Float32Array;sn.prototype.DefaultInterpolation=Ss;var vi=class extends sn{constructor(e,t,n){super(e,t,n)}};vi.prototype.ValueTypeName="bool";vi.prototype.ValueBufferType=Array;vi.prototype.DefaultInterpolation=rr;vi.prototype.InterpolantFactoryMethodLinear=void 0;vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ds=class extends sn{constructor(e,t,n,a){super(e,t,n,a)}};Ds.prototype.ValueTypeName="color";var Fs=class extends sn{constructor(e,t,n,a){super(e,t,n,a)}};Fs.prototype.ValueTypeName="number";var Os=class extends Vi{constructor(e,t,n,a){super(e,t,n,a)}interpolate_(e,t,n,a){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=(n-t)/(a-t),c=e*o;for(let h=c+o;c!==h;c+=4)$n.slerpFlat(r,0,s,c-o,s,c,l);return r}},_r=class extends sn{constructor(e,t,n,a){super(e,t,n,a)}InterpolantFactoryMethodLinear(e){return new Os(this.times,this.values,this.getValueSize(),e)}};_r.prototype.ValueTypeName="quaternion";_r.prototype.InterpolantFactoryMethodSmooth=void 0;var _i=class extends sn{constructor(e,t,n){super(e,t,n)}};_i.prototype.ValueTypeName="string";_i.prototype.ValueBufferType=Array;_i.prototype.DefaultInterpolation=rr;_i.prototype.InterpolantFactoryMethodLinear=void 0;_i.prototype.InterpolantFactoryMethodSmooth=void 0;var Bs=class extends sn{constructor(e,t,n,a){super(e,t,n,a)}};Bs.prototype.ValueTypeName="vector";var zs=class{constructor(e,t,n){let a=this,r=!1,s=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&a.onStart!==void 0&&a.onStart(h,s,o),r=!0},this.itemEnd=function(h){s++,a.onProgress!==void 0&&a.onProgress(h,s,o),s===o&&(r=!1,a.onLoad!==void 0&&a.onLoad())},this.itemError=function(h){a.onError!==void 0&&a.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],g=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Yd=new zs,Hs=class{constructor(e){this.manager=e!==void 0?e:Yd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(a,r){n.load(e,a,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Hs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Mr=class extends zt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new je(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},wr=class extends Mr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},qc=new at,ed=new W,td=new W,Qc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xe(512,512),this.mapType=Mn,this.map=null,this.mapPass=null,this.matrix=new at,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ia,this._frameExtents=new Xe(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;ed.setFromMatrixPosition(e.matrixWorld),t.position.copy(ed),td.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(td),t.updateMatrixWorld(),qc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(qc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Mi=class extends fr{constructor(e=-1,t=1,n=1,a=-1,r=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=a,this.near=r,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,a,r,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=a,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,a=(this.top+this.bottom)/2,r=n-e,s=n+e,o=a+t,l=a-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,s=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,s,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},el=class extends Qc{constructor(){super(new Mi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ua=class extends Mr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.shadow=new el}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Vs=class extends Ot{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var wl="\\[\\]\\.:\\/",lp=new RegExp("["+wl+"]","g"),Sl="[^"+wl+"]",hp="[^"+wl.replace("\\.","")+"]",dp=/((?:WC+[\/:])*)/.source.replace("WC",Sl),up=/(WCOD+)?/.source.replace("WCOD",hp),fp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sl),pp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sl),mp=new RegExp("^"+dp+up+fp+pp+"$"),gp=["material","materials","bones","map"],tl=class{constructor(e,t,n){let a=n||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,a)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,a=this._bindings[n];a!==void 0&&a.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let a=this._targetGroup.nCachedObjects_,r=n.length;a!==r;++a)n[a].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},gt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(lp,"")}static parseTrackName(e){let t=mp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},a=n.nodeName&&n.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let r=n.nodeName.substring(a+1);gp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,a),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let s=0;s<r.length;s++){let o=r[s];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},a=n(e.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let a=0,r=n.length;a!==r;++a)e[t++]=n[a]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let a=0,r=n.length;a!==r;++a)n[a]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let a=0,r=n.length;a!==r;++a)n[a]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let a=0,r=n.length;a!==r;++a)n[a]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,a=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let s=e[a];if(s===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+a+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(a==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=r}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gt.Composite=tl;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jx=new Float32Array(1);var nd=new at,Sr=class{constructor(e,t,n=0,a=1/0){this.ray=new hr(e,t),this.near=n,this.far=a,this.camera=null,this.layers=new Ta,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return nd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(nd),this}intersectObject(e,t=!0,n=[]){return nl(e,this,n,t),n.sort(id),n}intersectObjects(e,t=!0,n=[]){for(let a=0,r=e.length;a<r;a++)nl(e[a],this,n,t);return n.sort(id),n}};function id(i,e){return i.distance-e.distance}function nl(i,e,t,n){let a=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(a=!1),a===!0&&n===!0){let r=i.children;for(let s=0,o=r.length;s<o;s++)nl(r[s],e,t,!0)}}function El(i,e,t,n){let a=bp(n);switch(t){case pl:return i*e;case gl:return i*e/a.components*a.byteLength;case io:return i*e/a.components*a.byteLength;case bl:return i*e*2/a.components*a.byteLength;case ao:return i*e*2/a.components*a.byteLength;case ml:return i*e*3/a.components*a.byteLength;case fn:return i*e*4/a.components*a.byteLength;case ro:return i*e*4/a.components*a.byteLength;case Ar:case Cr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ir:case Rr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case oo:case lo:return Math.max(i,16)*Math.max(e,8)/4;case so:case co:return Math.max(i,8)*Math.max(e,8)/2;case ho:case uo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case fo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case po:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case mo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case go:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case bo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case yo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case xo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case vo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case _o:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Mo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case wo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case So:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Eo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case To:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ao:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Co:case Io:case Ro:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Uo:case Po:return Math.ceil(i/4)*Math.ceil(e/4)*8;case No:case ko:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function bp(i){switch(i){case Mn:case hl:return{byteLength:1,components:1};case Pa:case dl:case Na:return{byteLength:2,components:1};case to:case no:return{byteLength:2,components:4};case wi:case eo:case kn:return{byteLength:4,components:1};case ul:case fl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function yu(){let i=null,e=!1,t=null,n=null;function a(r,s){t(r,s),n=i.requestAnimationFrame(a)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(a),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function xp(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,h);else{d.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<d.length;p++){let g=d[u],x=d[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,d[u]=x)}d.length=u+1;for(let p=0,g=d.length;p<g;p++){let x=d[p];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:a,remove:r,update:s}}var vp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_p=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Mp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ep=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Ap=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Ip=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Up=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Np=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,kp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Op=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,zp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Hp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Vp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Gp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Wp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,jp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Xp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zp="gl_FragColor = linearToOutputTexel( gl_FragColor );",$p=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Kp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Qp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,em=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,tm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,im=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,am=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,om=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,cm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hm=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,um=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,fm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pm=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gm=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,ym=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,xm=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,vm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,_m=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Em=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Am=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Im=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Um=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Nm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,km=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Dm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Om=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Vm=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Gm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ym=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Jm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$m=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Km=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,eg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,ng=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,ig=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,ag=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,rg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,og=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,lg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ug=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,fg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,pg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,yg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Eg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Tg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Ag=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Cg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ug=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Pg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ng=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,kg=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Lg=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Dg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Fg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Og=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Bg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,zg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Hg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Vg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Wg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Xg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Yg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Jg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Zg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,$g=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Kg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,We={alphahash_fragment:vp,alphahash_pars_fragment:_p,alphamap_fragment:Mp,alphamap_pars_fragment:wp,alphatest_fragment:Sp,alphatest_pars_fragment:Ep,aomap_fragment:Tp,aomap_pars_fragment:Ap,batching_pars_vertex:Cp,batching_vertex:Ip,begin_vertex:Rp,beginnormal_vertex:Up,bsdfs:Pp,iridescence_fragment:Np,bumpmap_pars_fragment:kp,clipping_planes_fragment:Lp,clipping_planes_pars_fragment:Dp,clipping_planes_pars_vertex:Fp,clipping_planes_vertex:Op,color_fragment:Bp,color_pars_fragment:zp,color_pars_vertex:Hp,color_vertex:Vp,common:Gp,cube_uv_reflection_fragment:Wp,defaultnormal_vertex:jp,displacementmap_pars_vertex:Xp,displacementmap_vertex:qp,emissivemap_fragment:Yp,emissivemap_pars_fragment:Jp,colorspace_fragment:Zp,colorspace_pars_fragment:$p,envmap_fragment:Kp,envmap_common_pars_fragment:Qp,envmap_pars_fragment:em,envmap_pars_vertex:tm,envmap_physical_pars_fragment:um,envmap_vertex:nm,fog_vertex:im,fog_pars_vertex:am,fog_fragment:rm,fog_pars_fragment:sm,gradientmap_pars_fragment:om,lightmap_pars_fragment:cm,lights_lambert_fragment:lm,lights_lambert_pars_fragment:hm,lights_pars_begin:dm,lights_toon_fragment:fm,lights_toon_pars_fragment:pm,lights_phong_fragment:mm,lights_phong_pars_fragment:gm,lights_physical_fragment:bm,lights_physical_pars_fragment:ym,lights_fragment_begin:xm,lights_fragment_maps:vm,lights_fragment_end:_m,logdepthbuf_fragment:Mm,logdepthbuf_pars_fragment:wm,logdepthbuf_pars_vertex:Sm,logdepthbuf_vertex:Em,map_fragment:Tm,map_pars_fragment:Am,map_particle_fragment:Cm,map_particle_pars_fragment:Im,metalnessmap_fragment:Rm,metalnessmap_pars_fragment:Um,morphinstance_vertex:Pm,morphcolor_vertex:Nm,morphnormal_vertex:km,morphtarget_pars_vertex:Lm,morphtarget_vertex:Dm,normal_fragment_begin:Fm,normal_fragment_maps:Om,normal_pars_fragment:Bm,normal_pars_vertex:zm,normal_vertex:Hm,normalmap_pars_fragment:Vm,clearcoat_normal_fragment_begin:Gm,clearcoat_normal_fragment_maps:Wm,clearcoat_pars_fragment:jm,iridescence_pars_fragment:Xm,opaque_fragment:qm,packing:Ym,premultiplied_alpha_fragment:Jm,project_vertex:Zm,dithering_fragment:$m,dithering_pars_fragment:Km,roughnessmap_fragment:Qm,roughnessmap_pars_fragment:eg,shadowmap_pars_fragment:tg,shadowmap_pars_vertex:ng,shadowmap_vertex:ig,shadowmask_pars_fragment:ag,skinbase_vertex:rg,skinning_pars_vertex:sg,skinning_vertex:og,skinnormal_vertex:cg,specularmap_fragment:lg,specularmap_pars_fragment:hg,tonemapping_fragment:dg,tonemapping_pars_fragment:ug,transmission_fragment:fg,transmission_pars_fragment:pg,uv_pars_fragment:mg,uv_pars_vertex:gg,uv_vertex:bg,worldpos_vertex:yg,background_vert:xg,background_frag:vg,backgroundCube_vert:_g,backgroundCube_frag:Mg,cube_vert:wg,cube_frag:Sg,depth_vert:Eg,depth_frag:Tg,distanceRGBA_vert:Ag,distanceRGBA_frag:Cg,equirect_vert:Ig,equirect_frag:Rg,linedashed_vert:Ug,linedashed_frag:Pg,meshbasic_vert:Ng,meshbasic_frag:kg,meshlambert_vert:Lg,meshlambert_frag:Dg,meshmatcap_vert:Fg,meshmatcap_frag:Og,meshnormal_vert:Bg,meshnormal_frag:zg,meshphong_vert:Hg,meshphong_frag:Vg,meshphysical_vert:Gg,meshphysical_frag:Wg,meshtoon_vert:jg,meshtoon_frag:Xg,points_vert:qg,points_frag:Yg,shadow_vert:Jg,shadow_frag:Zg,sprite_vert:$g,sprite_frag:Kg},me={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new Xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new Xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},Ln={basic:{uniforms:Ht([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:Ht([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new je(0)}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:Ht([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:Ht([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:Ht([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new je(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:Ht([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:Ht([me.points,me.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:Ht([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:Ht([me.common,me.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:Ht([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:Ht([me.sprite,me.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distanceRGBA:{uniforms:Ht([me.common,me.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distanceRGBA_vert,fragmentShader:We.distanceRGBA_frag},shadow:{uniforms:Ht([me.lights,me.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};Ln.physical={uniforms:Ht([Ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new Xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new Xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new Xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};var Lo={r:0,b:0,g:0},Xi=new vn,Qg=new at;function eb(i,e,t,n,a,r,s){let o=new je(0),l=r===!0?0:1,c,h,d=null,u=0,p=null;function g(w){let y=w.isScene===!0?w.background:null;return y&&y.isTexture&&(y=(w.backgroundBlurriness>0?t:e).get(y)),y}function x(w){let y=!1,A=g(w);A===null?f(o,l):A&&A.isColor&&(f(A,1),y=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(w,y){let A=g(y);A&&(A.isCubeTexture||A.mapping===Er)?(h===void 0&&(h=new At(new Un(1,1,1),new _n({name:"BackgroundCubeMaterial",uniforms:ji(Ln.backgroundCube.uniforms),vertexShader:Ln.backgroundCube.vertexShader,fragmentShader:Ln.backgroundCube.fragmentShader,side:Xt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,T,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(h)),Xi.copy(y.backgroundRotation),Xi.x*=-1,Xi.y*=-1,Xi.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Xi.y*=-1,Xi.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Qg.makeRotationFromEuler(Xi)),h.material.toneMapped=Ze.getTransfer(A.colorSpace)!==it,(d!==A||u!==A.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,d=A,u=A.version,p=i.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new At(new Qn(2,2),new _n({name:"BackgroundMaterial",uniforms:ji(Ln.background.uniforms),vertexShader:Ln.background.vertexShader,fragmentShader:Ln.background.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Ze.getTransfer(A.colorSpace)!==it,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(d!==A||u!==A.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,d=A,u=A.version,p=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function f(w,y){w.getRGB(Lo,Ml(i)),n.buffers.color.setClear(Lo.r,Lo.g,Lo.b,y,s)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(w,y=1){o.set(w),l=y,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,f(o,l)},render:x,addToRenderList:m,dispose:b}}function tb(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},a=u(null),r=a,s=!1;function o(v,I,N,D,z){let k=!1,H=d(D,N,I);r!==H&&(r=H,c(r.object)),k=p(v,D,N,z),k&&g(v,D,N,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(k||s)&&(s=!1,y(v,I,N,D),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function d(v,I,N){let D=N.wireframe===!0,z=n[v.id];z===void 0&&(z={},n[v.id]=z);let k=z[I.id];k===void 0&&(k={},z[I.id]=k);let H=k[D];return H===void 0&&(H=u(l()),k[D]=H),H}function u(v){let I=[],N=[],D=[];for(let z=0;z<t;z++)I[z]=0,N[z]=0,D[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:N,attributeDivisors:D,object:v,attributes:{},index:null}}function p(v,I,N,D){let z=r.attributes,k=I.attributes,H=0,Q=N.getAttributes();for(let R in Q)if(Q[R].location>=0){let q=z[R],ne=k[R];if(ne===void 0&&(R==="instanceMatrix"&&v.instanceMatrix&&(ne=v.instanceMatrix),R==="instanceColor"&&v.instanceColor&&(ne=v.instanceColor)),q===void 0||q.attribute!==ne||ne&&q.data!==ne.data)return!0;H++}return r.attributesNum!==H||r.index!==D}function g(v,I,N,D){let z={},k=I.attributes,H=0,Q=N.getAttributes();for(let R in Q)if(Q[R].location>=0){let q=k[R];q===void 0&&(R==="instanceMatrix"&&v.instanceMatrix&&(q=v.instanceMatrix),R==="instanceColor"&&v.instanceColor&&(q=v.instanceColor));let ne={};ne.attribute=q,q&&q.data&&(ne.data=q.data),z[R]=ne,H++}r.attributes=z,r.attributesNum=H,r.index=D}function x(){let v=r.newAttributes;for(let I=0,N=v.length;I<N;I++)v[I]=0}function m(v){f(v,0)}function f(v,I){let N=r.newAttributes,D=r.enabledAttributes,z=r.attributeDivisors;N[v]=1,D[v]===0&&(i.enableVertexAttribArray(v),D[v]=1),z[v]!==I&&(i.vertexAttribDivisor(v,I),z[v]=I)}function b(){let v=r.newAttributes,I=r.enabledAttributes;for(let N=0,D=I.length;N<D;N++)I[N]!==v[N]&&(i.disableVertexAttribArray(N),I[N]=0)}function w(v,I,N,D,z,k,H){H===!0?i.vertexAttribIPointer(v,I,N,z,k):i.vertexAttribPointer(v,I,N,D,z,k)}function y(v,I,N,D){x();let z=D.attributes,k=N.getAttributes(),H=I.defaultAttributeValues;for(let Q in k){let R=k[Q];if(R.location>=0){let j=z[Q];if(j===void 0&&(Q==="instanceMatrix"&&v.instanceMatrix&&(j=v.instanceMatrix),Q==="instanceColor"&&v.instanceColor&&(j=v.instanceColor)),j!==void 0){let q=j.normalized,ne=j.itemSize,F=e.get(j);if(F===void 0)continue;let Z=F.buffer,ee=F.type,fe=F.bytesPerElement,G=ee===i.INT||ee===i.UNSIGNED_INT||j.gpuType===eo;if(j.isInterleavedBufferAttribute){let $=j.data,pe=$.stride,_e=j.offset;if($.isInstancedInterleavedBuffer){for(let xe=0;xe<R.locationSize;xe++)f(R.location+xe,$.meshPerAttribute);v.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let xe=0;xe<R.locationSize;xe++)m(R.location+xe);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let xe=0;xe<R.locationSize;xe++)w(R.location+xe,ne/R.locationSize,ee,q,pe*fe,(_e+ne/R.locationSize*xe)*fe,G)}else{if(j.isInstancedBufferAttribute){for(let $=0;$<R.locationSize;$++)f(R.location+$,j.meshPerAttribute);v.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let $=0;$<R.locationSize;$++)m(R.location+$);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let $=0;$<R.locationSize;$++)w(R.location+$,ne/R.locationSize,ee,q,ne*fe,ne/R.locationSize*$*fe,G)}}else if(H!==void 0){let q=H[Q];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(R.location,q);break;case 3:i.vertexAttrib3fv(R.location,q);break;case 4:i.vertexAttrib4fv(R.location,q);break;default:i.vertexAttrib1fv(R.location,q)}}}}b()}function A(){U();for(let v in n){let I=n[v];for(let N in I){let D=I[N];for(let z in D)h(D[z].object),delete D[z];delete I[N]}delete n[v]}}function E(v){if(n[v.id]===void 0)return;let I=n[v.id];for(let N in I){let D=I[N];for(let z in D)h(D[z].object),delete D[z];delete I[N]}delete n[v.id]}function T(v){for(let I in n){let N=n[I];if(N[v.id]===void 0)continue;let D=N[v.id];for(let z in D)h(D[z].object),delete D[z];delete N[v.id]}}function U(){M(),s=!0,r!==a&&(r=a,c(r.object))}function M(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:U,resetDefaultState:M,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:m,disableUnusedAttributes:b}}function nb(i,e,t){let n;function a(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function s(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),t.update(h,n,d))}function o(c,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let p=0;for(let g=0;g<d;g++)p+=h[g];t.update(p,n,1)}function l(c,h,d,u){if(d===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)s(c[g],h[g],u[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let g=0;for(let x=0;x<d;x++)g+=h[x]*u[x];t.update(g,n,1)}}this.setMode=a,this.render=r,this.renderInstances=s,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function ib(i,e,t,n){let a;function r(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");a=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(T){return!(T!==fn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){let U=T===Na&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Mn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==kn&&!U)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:b,maxVaryings:w,maxFragmentUniforms:y,vertexTextures:A,maxSamples:E}}function ab(i){let e=this,t=null,n=0,a=!1,r=!1,s=new In,o=new Ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||n!==0||a;return a=u,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,p){let g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,f=i.get(d);if(!a||g===null||g.length===0||r&&!m)r?h(null):c();else{let b=r?0:n,w=b*4,y=f.clippingState||null;l.value=y,y=h(g,u,w,p);for(let A=0;A!==w;++A)y[A]=t[A];f.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,p,g){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let f=p+x*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<f)&&(m=new Float32Array(f));for(let w=0,y=p;w!==x;++w,y+=4)s.copy(d[w]).applyMatrix4(b,o),s.normal.toArray(m,y),m[y+3]=s.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function rb(i){let e=new WeakMap;function t(s,o){return o===$s?s.mapping=Gi:o===Ks&&(s.mapping=Wi),s}function n(s){if(s&&s.isTexture){let o=s.mapping;if(o===$s||o===Ks)if(e.has(s)){let l=e.get(s).texture;return t(l,s.mapping)}else{let l=s.image;if(l&&l.height>0){let c=new Rs(l.height);return c.fromEquirectangularTexture(i,s),e.set(s,c),s.addEventListener("dispose",a),t(c.texture,s.mapping)}else return null}}return s}function a(s){let o=s.target;o.removeEventListener("dispose",a);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Fa=4,Jd=[.125,.215,.35,.446,.526,.582],Ji=20,Tl=new Mi,Zd=new je,Al=null,Cl=0,Il=0,Rl=!1,Yi=(1+Math.sqrt(5))/2,Da=1/Yi,$d=[new W(-Yi,Da,0),new W(Yi,Da,0),new W(-Da,0,Yi),new W(Da,0,Yi),new W(0,Yi,-Da),new W(0,Yi,Da),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)],sb=new W,Oo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,a=100,r={}){let{size:s=256,position:o=sb}=r;Al=this._renderer.getRenderTarget(),Cl=this._renderer.getActiveCubeFace(),Il=this._renderer.getActiveMipmapLevel(),Rl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,a,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=eu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Al,Cl,Il),this._renderer.xr.enabled=Rl,e.scissorTest=!1,Do(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Gi||e.mapping===Wi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Al=this._renderer.getRenderTarget(),Cl=this._renderer.getActiveCubeFace(),Il=this._renderer.getActiveMipmapLevel(),Rl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Kt,minFilter:Kt,generateMipmaps:!1,type:Na,format:fn,colorSpace:Hi,depthBuffer:!1},a=Kd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Kd(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ob(r)),this._blurMaterial=cb(r,e,t)}return a}_compileMaterial(e){let t=new At(this._lodPlanes[0],e);this._renderer.compile(t,Tl)}_sceneToCubeUV(e,t,n,a,r){let l=new Ot(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,p=d.toneMapping;d.getClearColor(Zd),d.toneMapping=ti,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(a),d.clearDepth(),d.setRenderTarget(null));let x=new Kn({name:"PMREM.Background",side:Xt,depthWrite:!1,depthTest:!1}),m=new At(new Un,x),f=!1,b=e.background;b?b.isColor&&(x.color.copy(b),e.background=null,f=!0):(x.color.copy(Zd),f=!0);for(let w=0;w<6;w++){let y=w%3;y===0?(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[w],r.y,r.z)):y===1?(l.up.set(0,0,c[w]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[w],r.z)):(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[w]));let A=this._cubeSize;Do(a,y*A,w>2?A:0,A,A),d.setRenderTarget(a),f&&d.render(m,l),d.render(e,l)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=p,d.autoClear=u,e.background=b}_textureToCubeUV(e,t){let n=this._renderer,a=e.mapping===Gi||e.mapping===Wi;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=eu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qd());let r=a?this._cubemapMaterial:this._equirectMaterial,s=new At(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Do(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(s,Tl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let a=this._lodPlanes.length;for(let r=1;r<a;r++){let s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=$d[(a-r-1)%$d.length];this._blur(e,r-1,r,s,o)}t.autoClear=n}_blur(e,t,n,a,r){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,n,a,"latitudinal",r),this._halfBlur(s,e,n,n,a,"longitudinal",r)}_halfBlur(e,t,n,a,r,s,o){let l=this._renderer,c=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new At(this._lodPlanes[a],c),u=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ji-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Ji;m>Ji&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ji}`);let f=[],b=0;for(let T=0;T<Ji;++T){let U=T/x,M=Math.exp(-U*U/2);f.push(M),T===0?b+=M:T<m&&(b+=2*M)}for(let T=0;T<f.length;T++)f[T]=f[T]/b;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=f,u.latitudinal.value=s==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:w}=this;u.dTheta.value=g,u.mipInt.value=w-n;let y=this._sizeLods[a],A=3*y*(a>w-Fa?a-w+Fa:0),E=4*(this._cubeSize-y);Do(t,A,E,3*y,2*y),l.setRenderTarget(t),l.render(d,Tl)}};function ob(i){let e=[],t=[],n=[],a=i,r=i-Fa+1+Jd.length;for(let s=0;s<r;s++){let o=Math.pow(2,a);t.push(o);let l=1/o;s>i-Fa?l=Jd[s-i+Fa-1]:s===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,g=6,x=3,m=2,f=1,b=new Float32Array(x*g*p),w=new Float32Array(m*g*p),y=new Float32Array(f*g*p);for(let E=0;E<p;E++){let T=E%3*2/3-1,U=E>2?0:-1,M=[T,U,0,T+2/3,U,0,T+2/3,U+1,0,T,U,0,T+2/3,U+1,0,T,U+1,0];b.set(M,x*g*E),w.set(u,m*g*E);let v=[E,E,E,E,E,E];y.set(v,f*g*E)}let A=new Qt;A.setAttribute("position",new Bt(b,x)),A.setAttribute("uv",new Bt(w,m)),A.setAttribute("faceIndex",new Bt(y,f)),e.push(A),a>Fa&&a--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Kd(i,e,t){let n=new Rn(i,e,t);return n.texture.mapping=Er,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Do(i,e,t,n,a){i.viewport.set(e,t,n,a),i.scissor.set(e,t,n,a)}function cb(i,e,t){let n=new Float32Array(Ji),a=new W(0,1,0);return new _n({name:"SphericalGaussianBlur",defines:{n:Ji,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:zl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Qd(){return new _n({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ei,depthTest:!1,depthWrite:!1})}function eu(){return new _n({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ei,depthTest:!1,depthWrite:!1})}function zl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function lb(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===$s||l===Ks,h=l===Gi||l===Wi;if(c||h){let d=e.get(o),u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new Oo(i)),d=c?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{let p=o.image;return c&&p&&p.height>0||h&&p&&a(p)?(t===null&&(t=new Oo(i)),d=c?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function a(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function s(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:s}}function hb(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let a;switch(n){case"WEBGL_depth_texture":a=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=i.getExtension(n)}return e[n]=a,a}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let a=t(n);return a===null&&wa("THREE.WebGLRenderer: "+n+" extension not supported."),a}}}function db(i,e,t,n){let a={},r=new WeakMap;function s(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",s),delete a[u.id];let p=r.get(u);p&&(e.remove(p),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(d,u){return a[u.id]===!0||(u.addEventListener("dispose",s),a[u.id]=!0,t.memory.geometries++),u}function l(d){let u=d.attributes;for(let p in u)e.update(u[p],i.ARRAY_BUFFER)}function c(d){let u=[],p=d.index,g=d.attributes.position,x=0;if(p!==null){let b=p.array;x=p.version;for(let w=0,y=b.length;w<y;w+=3){let A=b[w+0],E=b[w+1],T=b[w+2];u.push(A,E,E,T,T,A)}}else if(g!==void 0){let b=g.array;x=g.version;for(let w=0,y=b.length/3-1;w<y;w+=3){let A=w+0,E=w+1,T=w+2;u.push(A,E,E,T,T,A)}}else return;let m=new(_l(u)?ur:dr)(u,1);m.version=x;let f=r.get(d);f&&e.remove(f),r.set(d,m)}function h(d){let u=r.get(d);if(u){let p=d.index;p!==null&&u.version<p.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function ub(i,e,t){let n;function a(u){n=u}let r,s;function o(u){r=u.type,s=u.bytesPerElement}function l(u,p){i.drawElements(n,p,r,u*s),t.update(p,n,1)}function c(u,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,u*s,g),t.update(p,n,g))}function h(u,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,u,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,n,1)}function d(u,p,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<u.length;f++)c(u[f]/s,p[f],x[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,u,0,x,0,g);let f=0;for(let b=0;b<g;b++)f+=p[b]*x[b];t.update(f,n,1)}}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function fb(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,s,o){switch(t.calls++,s){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:n}}function pb(i,e,t){let n=new WeakMap,a=new vt;function r(s,o,l){let c=s.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let M=function(){T.dispose(),n.delete(o),o.removeEventListener("dispose",M)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],w=0;p===!0&&(w=1),g===!0&&(w=2),x===!0&&(w=3);let y=o.attributes.position.count*w,A=1;y>e.maxTextureSize&&(A=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let E=new Float32Array(y*A*4*d),T=new lr(E,y,A,d);T.type=kn,T.needsUpdate=!0;let U=w*4;for(let v=0;v<d;v++){let I=m[v],N=f[v],D=b[v],z=y*A*4*v;for(let k=0;k<I.count;k++){let H=k*U;p===!0&&(a.fromBufferAttribute(I,k),E[z+H+0]=a.x,E[z+H+1]=a.y,E[z+H+2]=a.z,E[z+H+3]=0),g===!0&&(a.fromBufferAttribute(N,k),E[z+H+4]=a.x,E[z+H+5]=a.y,E[z+H+6]=a.z,E[z+H+7]=0),x===!0&&(a.fromBufferAttribute(D,k),E[z+H+8]=a.x,E[z+H+9]=a.y,E[z+H+10]=a.z,E[z+H+11]=D.itemSize===4?a.w:1)}}u={count:d,texture:T,size:new Xe(y,A)},n.set(o,u),o.addEventListener("dispose",M)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",s.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function mb(i,e,t,n){let a=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,d=e.get(l,h);if(a.get(d)!==c&&(e.update(d),a.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),a.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),a.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;a.get(u)!==c&&(u.update(),a.set(u,c))}return d}function s(){a=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:s}}var xu=new jt,tu=new br(1,1),vu=new lr,_u=new Cs,Mu=new pr,nu=[],iu=[],au=new Float32Array(16),ru=new Float32Array(9),su=new Float32Array(4);function Ba(i,e,t){let n=i[0];if(n<=0||n>0)return i;let a=e*t,r=nu[a];if(r===void 0&&(r=new Float32Array(a),nu[a]=r),e!==0){n.toArray(r,0);for(let s=1,o=0;s!==e;++s)o+=t,i[s].toArray(r,o)}return r}function Ct(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function It(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function zo(i,e){let t=iu[e];t===void 0&&(t=new Int32Array(e),iu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function gb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function bb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;i.uniform2fv(this.addr,e),It(t,e)}}function yb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ct(t,e))return;i.uniform3fv(this.addr,e),It(t,e)}}function xb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;i.uniform4fv(this.addr,e),It(t,e)}}function vb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),It(t,e)}else{if(Ct(t,n))return;su.set(n),i.uniformMatrix2fv(this.addr,!1,su),It(t,n)}}function _b(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),It(t,e)}else{if(Ct(t,n))return;ru.set(n),i.uniformMatrix3fv(this.addr,!1,ru),It(t,n)}}function Mb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),It(t,e)}else{if(Ct(t,n))return;au.set(n),i.uniformMatrix4fv(this.addr,!1,au),It(t,n)}}function wb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Sb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;i.uniform2iv(this.addr,e),It(t,e)}}function Eb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;i.uniform3iv(this.addr,e),It(t,e)}}function Tb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;i.uniform4iv(this.addr,e),It(t,e)}}function Ab(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Cb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;i.uniform2uiv(this.addr,e),It(t,e)}}function Ib(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;i.uniform3uiv(this.addr,e),It(t,e)}}function Rb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;i.uniform4uiv(this.addr,e),It(t,e)}}function Ub(i,e,t){let n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a);let r;this.type===i.SAMPLER_2D_SHADOW?(tu.compareFunction=xl,r=tu):r=xu,t.setTexture2D(e||r,a)}function Pb(i,e,t){let n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),t.setTexture3D(e||_u,a)}function Nb(i,e,t){let n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),t.setTextureCube(e||Mu,a)}function kb(i,e,t){let n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),t.setTexture2DArray(e||vu,a)}function Lb(i){switch(i){case 5126:return gb;case 35664:return bb;case 35665:return yb;case 35666:return xb;case 35674:return vb;case 35675:return _b;case 35676:return Mb;case 5124:case 35670:return wb;case 35667:case 35671:return Sb;case 35668:case 35672:return Eb;case 35669:case 35673:return Tb;case 5125:return Ab;case 36294:return Cb;case 36295:return Ib;case 36296:return Rb;case 35678:case 36198:case 36298:case 36306:case 35682:return Ub;case 35679:case 36299:case 36307:return Pb;case 35680:case 36300:case 36308:case 36293:return Nb;case 36289:case 36303:case 36311:case 36292:return kb}}function Db(i,e){i.uniform1fv(this.addr,e)}function Fb(i,e){let t=Ba(e,this.size,2);i.uniform2fv(this.addr,t)}function Ob(i,e){let t=Ba(e,this.size,3);i.uniform3fv(this.addr,t)}function Bb(i,e){let t=Ba(e,this.size,4);i.uniform4fv(this.addr,t)}function zb(i,e){let t=Ba(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Hb(i,e){let t=Ba(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Vb(i,e){let t=Ba(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Gb(i,e){i.uniform1iv(this.addr,e)}function Wb(i,e){i.uniform2iv(this.addr,e)}function jb(i,e){i.uniform3iv(this.addr,e)}function Xb(i,e){i.uniform4iv(this.addr,e)}function qb(i,e){i.uniform1uiv(this.addr,e)}function Yb(i,e){i.uniform2uiv(this.addr,e)}function Jb(i,e){i.uniform3uiv(this.addr,e)}function Zb(i,e){i.uniform4uiv(this.addr,e)}function $b(i,e,t){let n=this.cache,a=e.length,r=zo(t,a);Ct(n,r)||(i.uniform1iv(this.addr,r),It(n,r));for(let s=0;s!==a;++s)t.setTexture2D(e[s]||xu,r[s])}function Kb(i,e,t){let n=this.cache,a=e.length,r=zo(t,a);Ct(n,r)||(i.uniform1iv(this.addr,r),It(n,r));for(let s=0;s!==a;++s)t.setTexture3D(e[s]||_u,r[s])}function Qb(i,e,t){let n=this.cache,a=e.length,r=zo(t,a);Ct(n,r)||(i.uniform1iv(this.addr,r),It(n,r));for(let s=0;s!==a;++s)t.setTextureCube(e[s]||Mu,r[s])}function e0(i,e,t){let n=this.cache,a=e.length,r=zo(t,a);Ct(n,r)||(i.uniform1iv(this.addr,r),It(n,r));for(let s=0;s!==a;++s)t.setTexture2DArray(e[s]||vu,r[s])}function t0(i){switch(i){case 5126:return Db;case 35664:return Fb;case 35665:return Ob;case 35666:return Bb;case 35674:return zb;case 35675:return Hb;case 35676:return Vb;case 5124:case 35670:return Gb;case 35667:case 35671:return Wb;case 35668:case 35672:return jb;case 35669:case 35673:return Xb;case 5125:return qb;case 36294:return Yb;case 36295:return Jb;case 36296:return Zb;case 35678:case 36198:case 36298:case 36306:case 35682:return $b;case 35679:case 36299:case 36307:return Kb;case 35680:case 36300:case 36308:case 36293:return Qb;case 36289:case 36303:case 36311:case 36292:return e0}}var Pl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Lb(t.type)}},Nl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=t0(t.type)}},kl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let a=this.seq;for(let r=0,s=a.length;r!==s;++r){let o=a[r];o.setValue(e,t[o.id],n)}}},Ul=/(\w+)(\])?(\[|\.)?/g;function ou(i,e){i.seq.push(e),i.map[e.id]=e}function n0(i,e,t){let n=i.name,a=n.length;for(Ul.lastIndex=0;;){let r=Ul.exec(n),s=Ul.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&s+2===a){ou(t,c===void 0?new Pl(o,i,e):new Nl(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new kl(o),ou(t,d)),t=d}}}var Oa=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let r=e.getActiveUniform(t,a),s=e.getUniformLocation(t,r.name);n0(r,s,this)}}setValue(e,t,n,a){let r=this.map[t];r!==void 0&&r.setValue(e,n,a)}setOptional(e,t,n){let a=t[n];a!==void 0&&this.setValue(e,n,a)}static upload(e,t,n,a){for(let r=0,s=t.length;r!==s;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,a)}}static seqWithValue(e,t){let n=[];for(let a=0,r=e.length;a!==r;++a){let s=e[a];s.id in t&&n.push(s)}return n}};function cu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var i0=37297,a0=0;function r0(i,e){let t=i.split(`
`),n=[],a=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let s=a;s<r;s++){let o=s+1;n.push(`${o===e?">":" "} ${o}: ${t[s]}`)}return n.join(`
`)}var lu=new Ve;function s0(i){Ze._getMatrix(lu,Ze.workingColorSpace,i);let e=`mat3( ${lu.elements.map(t=>t.toFixed(4))} )`;switch(Ze.getTransfer(i)){case sr:return[e,"LinearTransferOETF"];case it:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function hu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+r0(i.getShaderSource(e),o)}else return r}function o0(i,e){let t=s0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function c0(i,e){let t;switch(e){case Td:t="Linear";break;case Ad:t="Reinhard";break;case Cd:t="Cineon";break;case Id:t="ACESFilmic";break;case Ud:t="AgX";break;case Pd:t="Neutral";break;case Rd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Fo=new W;function l0(){Ze.getLuminanceCoefficients(Fo);let i=Fo.x.toFixed(4),e=Fo.y.toFixed(4),t=Fo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function h0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pr).join(`
`)}function d0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function u0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let a=0;a<n;a++){let r=i.getActiveAttrib(e,a),s=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[s]={type:r.type,location:i.getAttribLocation(e,s),locationSize:o}}return t}function Pr(i){return i!==""}function du(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function uu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var f0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ll(i){return i.replace(f0,m0)}var p0=new Map;function m0(i,e){let t=We[e];if(t===void 0){let n=p0.get(e);if(n!==void 0)t=We[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ll(t)}var g0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fu(i){return i.replace(g0,b0)}function b0(i,e,t,n){let a="";for(let r=parseInt(e);r<parseInt(t);r++)a+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return a}function pu(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function y0(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===al?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Gs?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Pn&&(e="SHADOWMAP_TYPE_VSM"),e}function x0(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Gi:case Wi:e="ENVMAP_TYPE_CUBE";break;case Er:e="ENVMAP_TYPE_CUBE_UV";break}return e}function v0(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Wi&&(e="ENVMAP_MODE_REFRACTION"),e}function _0(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case cl:e="ENVMAP_BLENDING_MULTIPLY";break;case Sd:e="ENVMAP_BLENDING_MIX";break;case Ed:e="ENVMAP_BLENDING_ADD";break}return e}function M0(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function w0(i,e,t,n){let a=i.getContext(),r=t.defines,s=t.vertexShader,o=t.fragmentShader,l=y0(t),c=x0(t),h=v0(t),d=_0(t),u=M0(t),p=h0(t),g=d0(r),x=a.createProgram(),m,f,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Pr).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Pr).join(`
`),f.length>0&&(f+=`
`)):(m=[pu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pr).join(`
`),f=[pu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ti?"#define TONE_MAPPING":"",t.toneMapping!==ti?We.tonemapping_pars_fragment:"",t.toneMapping!==ti?c0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,o0("linearToOutputTexel",t.outputColorSpace),l0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Pr).join(`
`)),s=Ll(s),s=du(s,t),s=uu(s,t),o=Ll(o),o=du(o,t),o=uu(o,t),s=fu(s),o=fu(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===vl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===vl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let w=b+m+s,y=b+f+o,A=cu(a,a.VERTEX_SHADER,w),E=cu(a,a.FRAGMENT_SHADER,y);a.attachShader(x,A),a.attachShader(x,E),t.index0AttributeName!==void 0?a.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&a.bindAttribLocation(x,0,"position"),a.linkProgram(x);function T(I){if(i.debug.checkShaderErrors){let N=a.getProgramInfoLog(x)||"",D=a.getShaderInfoLog(A)||"",z=a.getShaderInfoLog(E)||"",k=N.trim(),H=D.trim(),Q=z.trim(),R=!0,j=!0;if(a.getProgramParameter(x,a.LINK_STATUS)===!1)if(R=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(a,x,A,E);else{let q=hu(a,A,"vertex"),ne=hu(a,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(x,a.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+k+`
`+q+`
`+ne)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(H===""||Q==="")&&(j=!1);j&&(I.diagnostics={runnable:R,programLog:k,vertexShader:{log:H,prefix:m},fragmentShader:{log:Q,prefix:f}})}a.deleteShader(A),a.deleteShader(E),U=new Oa(a,x),M=u0(a,x)}let U;this.getUniforms=function(){return U===void 0&&T(this),U};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=a.getProgramParameter(x,i0)),v},this.destroy=function(){n.releaseStatesOfProgram(this),a.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=a0++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=E,this}var S0=0,Dl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,a=this._getShaderStage(t),r=this._getShaderStage(n),s=this._getShaderCacheForMaterial(e);return s.has(a)===!1&&(s.add(a),a.usedTimes++),s.has(r)===!1&&(s.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Fl(e),t.set(e,n)),n}},Fl=class{constructor(e){this.id=S0++,this.code=e,this.usedTimes=0}};function E0(i,e,t,n,a,r,s){let o=new Ta,l=new Dl,c=new Set,h=[],d=a.logarithmicDepthBuffer,u=a.vertexTextures,p=a.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,v,I,N,D){let z=N.fog,k=D.geometry,H=M.isMeshStandardMaterial?N.environment:null,Q=(M.isMeshStandardMaterial?t:e).get(M.envMap||H),R=Q&&Q.mapping===Er?Q.image.height:null,j=g[M.type];M.precision!==null&&(p=a.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let q=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ne=q!==void 0?q.length:0,F=0;k.morphAttributes.position!==void 0&&(F=1),k.morphAttributes.normal!==void 0&&(F=2),k.morphAttributes.color!==void 0&&(F=3);let Z,ee,fe,G;if(j){let tt=Ln[j];Z=tt.vertexShader,ee=tt.fragmentShader}else Z=M.vertexShader,ee=M.fragmentShader,l.update(M),fe=l.getVertexShaderID(M),G=l.getFragmentShaderID(M);let $=i.getRenderTarget(),pe=i.state.buffers.depth.getReversed(),_e=D.isInstancedMesh===!0,xe=D.isBatchedMesh===!0,le=!!M.map,Je=!!M.matcap,P=!!Q,ht=!!M.aoMap,Oe=!!M.lightMap,Ne=!!M.bumpMap,Ee=!!M.normalMap,ot=!!M.displacementMap,ve=!!M.emissiveMap,Le=!!M.metalnessMap,dt=!!M.roughnessMap,pt=M.anisotropy>0,C=M.clearcoat>0,_=M.dispersion>0,V=M.iridescence>0,K=M.sheen>0,ie=M.transmission>0,J=pt&&!!M.anisotropyMap,Me=C&&!!M.clearcoatMap,he=C&&!!M.clearcoatNormalMap,Ae=C&&!!M.clearcoatRoughnessMap,Ie=V&&!!M.iridescenceMap,oe=V&&!!M.iridescenceThicknessMap,ye=K&&!!M.sheenColorMap,Fe=K&&!!M.sheenRoughnessMap,Re=!!M.specularMap,ge=!!M.specularColorMap,Ge=!!M.specularIntensityMap,L=ie&&!!M.transmissionMap,ce=ie&&!!M.thicknessMap,ue=!!M.gradientMap,Se=!!M.alphaMap,re=M.alphaTest>0,te=!!M.alphaHash,Ce=!!M.extensions,ze=ti;M.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(ze=i.toneMapping);let ut={shaderID:j,shaderType:M.type,shaderName:M.name,vertexShader:Z,fragmentShader:ee,defines:M.defines,customVertexShaderID:fe,customFragmentShaderID:G,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:xe,batchingColor:xe&&D._colorsTexture!==null,instancing:_e,instancingColor:_e&&D.instanceColor!==null,instancingMorph:_e&&D.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:$===null?i.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Hi,alphaToCoverage:!!M.alphaToCoverage,map:le,matcap:Je,envMap:P,envMapMode:P&&Q.mapping,envMapCubeUVHeight:R,aoMap:ht,lightMap:Oe,bumpMap:Ne,normalMap:Ee,displacementMap:u&&ot,emissiveMap:ve,normalMapObjectSpace:Ee&&M.normalMapType===Dd,normalMapTangentSpace:Ee&&M.normalMapType===yl,metalnessMap:Le,roughnessMap:dt,anisotropy:pt,anisotropyMap:J,clearcoat:C,clearcoatMap:Me,clearcoatNormalMap:he,clearcoatRoughnessMap:Ae,dispersion:_,iridescence:V,iridescenceMap:Ie,iridescenceThicknessMap:oe,sheen:K,sheenColorMap:ye,sheenRoughnessMap:Fe,specularMap:Re,specularColorMap:ge,specularIntensityMap:Ge,transmission:ie,transmissionMap:L,thicknessMap:ce,gradientMap:ue,opaque:M.transparent===!1&&M.blending===Bi&&M.alphaToCoverage===!1,alphaMap:Se,alphaTest:re,alphaHash:te,combine:M.combine,mapUv:le&&x(M.map.channel),aoMapUv:ht&&x(M.aoMap.channel),lightMapUv:Oe&&x(M.lightMap.channel),bumpMapUv:Ne&&x(M.bumpMap.channel),normalMapUv:Ee&&x(M.normalMap.channel),displacementMapUv:ot&&x(M.displacementMap.channel),emissiveMapUv:ve&&x(M.emissiveMap.channel),metalnessMapUv:Le&&x(M.metalnessMap.channel),roughnessMapUv:dt&&x(M.roughnessMap.channel),anisotropyMapUv:J&&x(M.anisotropyMap.channel),clearcoatMapUv:Me&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:he&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ae&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ie&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Fe&&x(M.sheenRoughnessMap.channel),specularMapUv:Re&&x(M.specularMap.channel),specularColorMapUv:ge&&x(M.specularColorMap.channel),specularIntensityMapUv:Ge&&x(M.specularIntensityMap.channel),transmissionMapUv:L&&x(M.transmissionMap.channel),thicknessMapUv:ce&&x(M.thicknessMap.channel),alphaMapUv:Se&&x(M.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Ee||pt),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!k.attributes.uv&&(le||Se),fog:!!z,useFog:M.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:pe,skinning:D.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:F,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:ze,decodeVideoTexture:le&&M.map.isVideoTexture===!0&&Ze.getTransfer(M.map.colorSpace)===it,decodeVideoTextureEmissive:ve&&M.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(M.emissiveMap.colorSpace)===it,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===on,flipSided:M.side===Xt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ce&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ce&&M.extensions.multiDraw===!0||xe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ut.vertexUv1s=c.has(1),ut.vertexUv2s=c.has(2),ut.vertexUv3s=c.has(3),c.clear(),ut}function f(M){let v=[];if(M.shaderID?v.push(M.shaderID):(v.push(M.customVertexShaderID),v.push(M.customFragmentShaderID)),M.defines!==void 0)for(let I in M.defines)v.push(I),v.push(M.defines[I]);return M.isRawShaderMaterial===!1&&(b(v,M),w(v,M),v.push(i.outputColorSpace)),v.push(M.customProgramCacheKey),v.join()}function b(M,v){M.push(v.precision),M.push(v.outputColorSpace),M.push(v.envMapMode),M.push(v.envMapCubeUVHeight),M.push(v.mapUv),M.push(v.alphaMapUv),M.push(v.lightMapUv),M.push(v.aoMapUv),M.push(v.bumpMapUv),M.push(v.normalMapUv),M.push(v.displacementMapUv),M.push(v.emissiveMapUv),M.push(v.metalnessMapUv),M.push(v.roughnessMapUv),M.push(v.anisotropyMapUv),M.push(v.clearcoatMapUv),M.push(v.clearcoatNormalMapUv),M.push(v.clearcoatRoughnessMapUv),M.push(v.iridescenceMapUv),M.push(v.iridescenceThicknessMapUv),M.push(v.sheenColorMapUv),M.push(v.sheenRoughnessMapUv),M.push(v.specularMapUv),M.push(v.specularColorMapUv),M.push(v.specularIntensityMapUv),M.push(v.transmissionMapUv),M.push(v.thicknessMapUv),M.push(v.combine),M.push(v.fogExp2),M.push(v.sizeAttenuation),M.push(v.morphTargetsCount),M.push(v.morphAttributeCount),M.push(v.numDirLights),M.push(v.numPointLights),M.push(v.numSpotLights),M.push(v.numSpotLightMaps),M.push(v.numHemiLights),M.push(v.numRectAreaLights),M.push(v.numDirLightShadows),M.push(v.numPointLightShadows),M.push(v.numSpotLightShadows),M.push(v.numSpotLightShadowsWithMaps),M.push(v.numLightProbes),M.push(v.shadowMapType),M.push(v.toneMapping),M.push(v.numClippingPlanes),M.push(v.numClipIntersection),M.push(v.depthPacking)}function w(M,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),v.gradientMap&&o.enable(22),M.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),M.push(o.mask)}function y(M){let v=g[M.type],I;if(v){let N=Ln[v];I=qd.clone(N.uniforms)}else I=M.uniforms;return I}function A(M,v){let I;for(let N=0,D=h.length;N<D;N++){let z=h[N];if(z.cacheKey===v){I=z,++I.usedTimes;break}}return I===void 0&&(I=new w0(i,v,M,r),h.push(I)),I}function E(M){if(--M.usedTimes===0){let v=h.indexOf(M);h[v]=h[h.length-1],h.pop(),M.destroy()}}function T(M){l.remove(M)}function U(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:y,acquireProgram:A,releaseProgram:E,releaseShaderCache:T,programs:h,dispose:U}}function T0(){let i=new WeakMap;function e(s){return i.has(s)}function t(s){let o=i.get(s);return o===void 0&&(o={},i.set(s,o)),o}function n(s){i.delete(s)}function a(s,o,l){i.get(s)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:a,dispose:r}}function A0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function mu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function gu(){let i=[],e=0,t=[],n=[],a=[];function r(){e=0,t.length=0,n.length=0,a.length=0}function s(d,u,p,g,x,m){let f=i[e];return f===void 0?(f={id:d.id,object:d,geometry:u,material:p,groupOrder:g,renderOrder:d.renderOrder,z:x,group:m},i[e]=f):(f.id=d.id,f.object=d,f.geometry=u,f.material=p,f.groupOrder=g,f.renderOrder=d.renderOrder,f.z=x,f.group=m),e++,f}function o(d,u,p,g,x,m){let f=s(d,u,p,g,x,m);p.transmission>0?n.push(f):p.transparent===!0?a.push(f):t.push(f)}function l(d,u,p,g,x,m){let f=s(d,u,p,g,x,m);p.transmission>0?n.unshift(f):p.transparent===!0?a.unshift(f):t.unshift(f)}function c(d,u){t.length>1&&t.sort(d||A0),n.length>1&&n.sort(u||mu),a.length>1&&a.sort(u||mu)}function h(){for(let d=e,u=i.length;d<u;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:a,init:r,push:o,unshift:l,finish:h,sort:c}}function C0(){let i=new WeakMap;function e(n,a){let r=i.get(n),s;return r===void 0?(s=new gu,i.set(n,[s])):a>=r.length?(s=new gu,r.push(s)):s=r[a],s}function t(){i=new WeakMap}return{get:e,dispose:t}}function I0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new W,color:new je};break;case"SpotLight":t={position:new W,direction:new W,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new je,groundColor:new je};break;case"RectAreaLight":t={color:new je,position:new W,halfWidth:new W,halfHeight:new W};break}return i[e.id]=t,t}}}function R0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var U0=0;function P0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function N0(i){let e=new I0,t=R0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new W);let a=new W,r=new at,s=new at;function o(c){let h=0,d=0,u=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let p=0,g=0,x=0,m=0,f=0,b=0,w=0,y=0,A=0,E=0,T=0;c.sort(P0);for(let M=0,v=c.length;M<v;M++){let I=c[M],N=I.color,D=I.intensity,z=I.distance,k=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=N.r*D,d+=N.g*D,u+=N.b*D;else if(I.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(I.sh.coefficients[H],D);T++}else if(I.isDirectionalLight){let H=e.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Q=I.shadow,R=t.get(I);R.shadowIntensity=Q.intensity,R.shadowBias=Q.bias,R.shadowNormalBias=Q.normalBias,R.shadowRadius=Q.radius,R.shadowMapSize=Q.mapSize,n.directionalShadow[p]=R,n.directionalShadowMap[p]=k,n.directionalShadowMatrix[p]=I.shadow.matrix,b++}n.directional[p]=H,p++}else if(I.isSpotLight){let H=e.get(I);H.position.setFromMatrixPosition(I.matrixWorld),H.color.copy(N).multiplyScalar(D),H.distance=z,H.coneCos=Math.cos(I.angle),H.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),H.decay=I.decay,n.spot[x]=H;let Q=I.shadow;if(I.map&&(n.spotLightMap[A]=I.map,A++,Q.updateMatrices(I),I.castShadow&&E++),n.spotLightMatrix[x]=Q.matrix,I.castShadow){let R=t.get(I);R.shadowIntensity=Q.intensity,R.shadowBias=Q.bias,R.shadowNormalBias=Q.normalBias,R.shadowRadius=Q.radius,R.shadowMapSize=Q.mapSize,n.spotShadow[x]=R,n.spotShadowMap[x]=k,y++}x++}else if(I.isRectAreaLight){let H=e.get(I);H.color.copy(N).multiplyScalar(D),H.halfWidth.set(I.width*.5,0,0),H.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=H,m++}else if(I.isPointLight){let H=e.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),H.distance=I.distance,H.decay=I.decay,I.castShadow){let Q=I.shadow,R=t.get(I);R.shadowIntensity=Q.intensity,R.shadowBias=Q.bias,R.shadowNormalBias=Q.normalBias,R.shadowRadius=Q.radius,R.shadowMapSize=Q.mapSize,R.shadowCameraNear=Q.camera.near,R.shadowCameraFar=Q.camera.far,n.pointShadow[g]=R,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=I.shadow.matrix,w++}n.point[g]=H,g++}else if(I.isHemisphereLight){let H=e.get(I);H.skyColor.copy(I.color).multiplyScalar(D),H.groundColor.copy(I.groundColor).multiplyScalar(D),n.hemi[f]=H,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=me.LTC_FLOAT_1,n.rectAreaLTC2=me.LTC_FLOAT_2):(n.rectAreaLTC1=me.LTC_HALF_1,n.rectAreaLTC2=me.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let U=n.hash;(U.directionalLength!==p||U.pointLength!==g||U.spotLength!==x||U.rectAreaLength!==m||U.hemiLength!==f||U.numDirectionalShadows!==b||U.numPointShadows!==w||U.numSpotShadows!==y||U.numSpotMaps!==A||U.numLightProbes!==T)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=y+A-E,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=T,U.directionalLength=p,U.pointLength=g,U.spotLength=x,U.rectAreaLength=m,U.hemiLength=f,U.numDirectionalShadows=b,U.numPointShadows=w,U.numSpotShadows=y,U.numSpotMaps=A,U.numLightProbes=T,n.version=U0++)}function l(c,h){let d=0,u=0,p=0,g=0,x=0,m=h.matrixWorldInverse;for(let f=0,b=c.length;f<b;f++){let w=c[f];if(w.isDirectionalLight){let y=n.directional[d];y.direction.setFromMatrixPosition(w.matrixWorld),a.setFromMatrixPosition(w.target.matrixWorld),y.direction.sub(a),y.direction.transformDirection(m),d++}else if(w.isSpotLight){let y=n.spot[p];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(w.matrixWorld),a.setFromMatrixPosition(w.target.matrixWorld),y.direction.sub(a),y.direction.transformDirection(m),p++}else if(w.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(m),s.identity(),r.copy(w.matrixWorld),r.premultiply(m),s.extractRotation(r),y.halfWidth.set(w.width*.5,0,0),y.halfHeight.set(0,w.height*.5,0),y.halfWidth.applyMatrix4(s),y.halfHeight.applyMatrix4(s),g++}else if(w.isPointLight){let y=n.point[u];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(m),u++}else if(w.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(w.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:n}}function bu(i){let e=new N0(i),t=[],n=[];function a(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function s(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:a,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:s}}function k0(i){let e=new WeakMap;function t(a,r=0){let s=e.get(a),o;return s===void 0?(o=new bu(i),e.set(a,[o])):r>=s.length?(o=new bu(i),s.push(o)):o=s[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var L0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,D0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function F0(i,e,t){let n=new Ia,a=new Xe,r=new Xe,s=new vt,o=new Us({depthPacking:Ld}),l=new Ps,c={},h=t.maxTextureSize,d={[Jn]:Xt,[Xt]:Jn,[on]:on},u=new _n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xe},radius:{value:4}},vertexShader:L0,fragmentShader:D0}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new Qt;g.setAttribute("position",new Bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new At(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=al;let f=this.type;this.render=function(E,T,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let M=i.getRenderTarget(),v=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),N=i.state;N.setBlending(ei),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let D=f!==Pn&&this.type===Pn,z=f===Pn&&this.type!==Pn;for(let k=0,H=E.length;k<H;k++){let Q=E[k],R=Q.shadow;if(R===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(R.autoUpdate===!1&&R.needsUpdate===!1)continue;a.copy(R.mapSize);let j=R.getFrameExtents();if(a.multiply(j),r.copy(R.mapSize),(a.x>h||a.y>h)&&(a.x>h&&(r.x=Math.floor(h/j.x),a.x=r.x*j.x,R.mapSize.x=r.x),a.y>h&&(r.y=Math.floor(h/j.y),a.y=r.y*j.y,R.mapSize.y=r.y)),R.map===null||D===!0||z===!0){let ne=this.type!==Pn?{minFilter:$t,magFilter:$t}:{};R.map!==null&&R.map.dispose(),R.map=new Rn(a.x,a.y,ne),R.map.texture.name=Q.name+".shadowMap",R.camera.updateProjectionMatrix()}i.setRenderTarget(R.map),i.clear();let q=R.getViewportCount();for(let ne=0;ne<q;ne++){let F=R.getViewport(ne);s.set(r.x*F.x,r.y*F.y,r.x*F.z,r.y*F.w),N.viewport(s),R.updateMatrices(Q,ne),n=R.getFrustum(),y(T,U,R.camera,Q,this.type)}R.isPointLightShadow!==!0&&this.type===Pn&&b(R,U),R.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(M,v,I)};function b(E,T){let U=e.update(x);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Rn(a.x,a.y)),u.uniforms.shadow_pass.value=E.map.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(T,null,U,u,x,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(T,null,U,p,x,null)}function w(E,T,U,M){let v=null,I=U.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)v=I;else if(v=U.isPointLight===!0?l:o,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let N=v.uuid,D=T.uuid,z=c[N];z===void 0&&(z={},c[N]=z);let k=z[D];k===void 0&&(k=v.clone(),z[D]=k,T.addEventListener("dispose",A)),v=k}if(v.visible=T.visible,v.wireframe=T.wireframe,M===Pn?v.side=T.shadowSide!==null?T.shadowSide:T.side:v.side=T.shadowSide!==null?T.shadowSide:d[T.side],v.alphaMap=T.alphaMap,v.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,v.map=T.map,v.clipShadows=T.clipShadows,v.clippingPlanes=T.clippingPlanes,v.clipIntersection=T.clipIntersection,v.displacementMap=T.displacementMap,v.displacementScale=T.displacementScale,v.displacementBias=T.displacementBias,v.wireframeLinewidth=T.wireframeLinewidth,v.linewidth=T.linewidth,U.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let N=i.properties.get(v);N.light=U}return v}function y(E,T,U,M,v){if(E.visible===!1)return;if(E.layers.test(T.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&v===Pn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,E.matrixWorld);let D=e.update(E),z=E.material;if(Array.isArray(z)){let k=D.groups;for(let H=0,Q=k.length;H<Q;H++){let R=k[H],j=z[R.materialIndex];if(j&&j.visible){let q=w(E,j,M,v);E.onBeforeShadow(i,E,T,U,D,q,R),i.renderBufferDirect(U,null,D,q,E,R),E.onAfterShadow(i,E,T,U,D,q,R)}}}else if(z.visible){let k=w(E,z,M,v);E.onBeforeShadow(i,E,T,U,D,k,null),i.renderBufferDirect(U,null,D,k,E,null),E.onAfterShadow(i,E,T,U,D,k,null)}}let N=E.children;for(let D=0,z=N.length;D<z;D++)y(N[D],T,U,M,v)}function A(E){E.target.removeEventListener("dispose",A);for(let U in c){let M=c[U],v=E.target.uuid;v in M&&(M[v].dispose(),delete M[v])}}}var O0={[Ws]:js,[Xs]:Js,[qs]:Zs,[zi]:Ys,[js]:Ws,[Js]:Xs,[Zs]:qs,[Ys]:zi};function B0(i,e){function t(){let L=!1,ce=new vt,ue=null,Se=new vt(0,0,0,0);return{setMask:function(re){ue!==re&&!L&&(i.colorMask(re,re,re,re),ue=re)},setLocked:function(re){L=re},setClear:function(re,te,Ce,ze,ut){ut===!0&&(re*=ze,te*=ze,Ce*=ze),ce.set(re,te,Ce,ze),Se.equals(ce)===!1&&(i.clearColor(re,te,Ce,ze),Se.copy(ce))},reset:function(){L=!1,ue=null,Se.set(-1,0,0,0)}}}function n(){let L=!1,ce=!1,ue=null,Se=null,re=null;return{setReversed:function(te){if(ce!==te){let Ce=e.get("EXT_clip_control");te?Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT):Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT),ce=te;let ze=re;re=null,this.setClear(ze)}},getReversed:function(){return ce},setTest:function(te){te?$(i.DEPTH_TEST):pe(i.DEPTH_TEST)},setMask:function(te){ue!==te&&!L&&(i.depthMask(te),ue=te)},setFunc:function(te){if(ce&&(te=O0[te]),Se!==te){switch(te){case Ws:i.depthFunc(i.NEVER);break;case js:i.depthFunc(i.ALWAYS);break;case Xs:i.depthFunc(i.LESS);break;case zi:i.depthFunc(i.LEQUAL);break;case qs:i.depthFunc(i.EQUAL);break;case Ys:i.depthFunc(i.GEQUAL);break;case Js:i.depthFunc(i.GREATER);break;case Zs:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Se=te}},setLocked:function(te){L=te},setClear:function(te){re!==te&&(ce&&(te=1-te),i.clearDepth(te),re=te)},reset:function(){L=!1,ue=null,Se=null,re=null,ce=!1}}}function a(){let L=!1,ce=null,ue=null,Se=null,re=null,te=null,Ce=null,ze=null,ut=null;return{setTest:function(tt){L||(tt?$(i.STENCIL_TEST):pe(i.STENCIL_TEST))},setMask:function(tt){ce!==tt&&!L&&(i.stencilMask(tt),ce=tt)},setFunc:function(tt,On,En){(ue!==tt||Se!==On||re!==En)&&(i.stencilFunc(tt,On,En),ue=tt,Se=On,re=En)},setOp:function(tt,On,En){(te!==tt||Ce!==On||ze!==En)&&(i.stencilOp(tt,On,En),te=tt,Ce=On,ze=En)},setLocked:function(tt){L=tt},setClear:function(tt){ut!==tt&&(i.clearStencil(tt),ut=tt)},reset:function(){L=!1,ce=null,ue=null,Se=null,re=null,te=null,Ce=null,ze=null,ut=null}}}let r=new t,s=new n,o=new a,l=new WeakMap,c=new WeakMap,h={},d={},u=new WeakMap,p=[],g=null,x=!1,m=null,f=null,b=null,w=null,y=null,A=null,E=null,T=new je(0,0,0),U=0,M=!1,v=null,I=null,N=null,D=null,z=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,Q=0,R=i.getParameter(i.VERSION);R.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(R)[1]),H=Q>=1):R.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(R)[1]),H=Q>=2);let j=null,q={},ne=i.getParameter(i.SCISSOR_BOX),F=i.getParameter(i.VIEWPORT),Z=new vt().fromArray(ne),ee=new vt().fromArray(F);function fe(L,ce,ue,Se){let re=new Uint8Array(4),te=i.createTexture();i.bindTexture(L,te),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ce=0;Ce<ue;Ce++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(ce,0,i.RGBA,1,1,Se,0,i.RGBA,i.UNSIGNED_BYTE,re):i.texImage2D(ce+Ce,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,re);return te}let G={};G[i.TEXTURE_2D]=fe(i.TEXTURE_2D,i.TEXTURE_2D,1),G[i.TEXTURE_CUBE_MAP]=fe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),G[i.TEXTURE_2D_ARRAY]=fe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),G[i.TEXTURE_3D]=fe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),o.setClear(0),$(i.DEPTH_TEST),s.setFunc(zi),Ne(!1),Ee(il),$(i.CULL_FACE),ht(ei);function $(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function pe(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function _e(L,ce){return d[L]!==ce?(i.bindFramebuffer(L,ce),d[L]=ce,L===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ce),L===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ce),!0):!1}function xe(L,ce){let ue=p,Se=!1;if(L){ue=u.get(ce),ue===void 0&&(ue=[],u.set(ce,ue));let re=L.textures;if(ue.length!==re.length||ue[0]!==i.COLOR_ATTACHMENT0){for(let te=0,Ce=re.length;te<Ce;te++)ue[te]=i.COLOR_ATTACHMENT0+te;ue.length=re.length,Se=!0}}else ue[0]!==i.BACK&&(ue[0]=i.BACK,Se=!0);Se&&i.drawBuffers(ue)}function le(L){return g!==L?(i.useProgram(L),g=L,!0):!1}let Je={[gi]:i.FUNC_ADD,[od]:i.FUNC_SUBTRACT,[cd]:i.FUNC_REVERSE_SUBTRACT};Je[ld]=i.MIN,Je[hd]=i.MAX;let P={[dd]:i.ZERO,[ud]:i.ONE,[fd]:i.SRC_COLOR,[vs]:i.SRC_ALPHA,[xd]:i.SRC_ALPHA_SATURATE,[bd]:i.DST_COLOR,[md]:i.DST_ALPHA,[pd]:i.ONE_MINUS_SRC_COLOR,[_s]:i.ONE_MINUS_SRC_ALPHA,[yd]:i.ONE_MINUS_DST_COLOR,[gd]:i.ONE_MINUS_DST_ALPHA,[vd]:i.CONSTANT_COLOR,[_d]:i.ONE_MINUS_CONSTANT_COLOR,[Md]:i.CONSTANT_ALPHA,[wd]:i.ONE_MINUS_CONSTANT_ALPHA};function ht(L,ce,ue,Se,re,te,Ce,ze,ut,tt){if(L===ei){x===!0&&(pe(i.BLEND),x=!1);return}if(x===!1&&($(i.BLEND),x=!0),L!==sd){if(L!==m||tt!==M){if((f!==gi||y!==gi)&&(i.blendEquation(i.FUNC_ADD),f=gi,y=gi),tt)switch(L){case Bi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rl:i.blendFunc(i.ONE,i.ONE);break;case sl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ol:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Bi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case sl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ol:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}b=null,w=null,A=null,E=null,T.set(0,0,0),U=0,m=L,M=tt}return}re=re||ce,te=te||ue,Ce=Ce||Se,(ce!==f||re!==y)&&(i.blendEquationSeparate(Je[ce],Je[re]),f=ce,y=re),(ue!==b||Se!==w||te!==A||Ce!==E)&&(i.blendFuncSeparate(P[ue],P[Se],P[te],P[Ce]),b=ue,w=Se,A=te,E=Ce),(ze.equals(T)===!1||ut!==U)&&(i.blendColor(ze.r,ze.g,ze.b,ut),T.copy(ze),U=ut),m=L,M=!1}function Oe(L,ce){L.side===on?pe(i.CULL_FACE):$(i.CULL_FACE);let ue=L.side===Xt;ce&&(ue=!ue),Ne(ue),L.blending===Bi&&L.transparent===!1?ht(ei):ht(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),s.setFunc(L.depthFunc),s.setTest(L.depthTest),s.setMask(L.depthWrite),r.setMask(L.colorWrite);let Se=L.stencilWrite;o.setTest(Se),Se&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ve(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?$(i.SAMPLE_ALPHA_TO_COVERAGE):pe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ne(L){v!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),v=L)}function Ee(L){L!==ad?($(i.CULL_FACE),L!==I&&(L===il?i.cullFace(i.BACK):L===rd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):pe(i.CULL_FACE),I=L}function ot(L){L!==N&&(H&&i.lineWidth(L),N=L)}function ve(L,ce,ue){L?($(i.POLYGON_OFFSET_FILL),(D!==ce||z!==ue)&&(i.polygonOffset(ce,ue),D=ce,z=ue)):pe(i.POLYGON_OFFSET_FILL)}function Le(L){L?$(i.SCISSOR_TEST):pe(i.SCISSOR_TEST)}function dt(L){L===void 0&&(L=i.TEXTURE0+k-1),j!==L&&(i.activeTexture(L),j=L)}function pt(L,ce,ue){ue===void 0&&(j===null?ue=i.TEXTURE0+k-1:ue=j);let Se=q[ue];Se===void 0&&(Se={type:void 0,texture:void 0},q[ue]=Se),(Se.type!==L||Se.texture!==ce)&&(j!==ue&&(i.activeTexture(ue),j=ue),i.bindTexture(L,ce||G[L]),Se.type=L,Se.texture=ce)}function C(){let L=q[j];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function _(){try{i.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function V(){try{i.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function K(){try{i.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ie(){try{i.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function J(){try{i.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Me(){try{i.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function he(){try{i.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ae(){try{i.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ie(){try{i.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function oe(){try{i.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ye(L){Z.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),Z.copy(L))}function Fe(L){ee.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),ee.copy(L))}function Re(L,ce){let ue=c.get(ce);ue===void 0&&(ue=new WeakMap,c.set(ce,ue));let Se=ue.get(L);Se===void 0&&(Se=i.getUniformBlockIndex(ce,L.name),ue.set(L,Se))}function ge(L,ce){let Se=c.get(ce).get(L);l.get(ce)!==Se&&(i.uniformBlockBinding(ce,Se,L.__bindingPointIndex),l.set(ce,Se))}function Ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),s.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},j=null,q={},d={},u=new WeakMap,p=[],g=null,x=!1,m=null,f=null,b=null,w=null,y=null,A=null,E=null,T=new je(0,0,0),U=0,M=!1,v=null,I=null,N=null,D=null,z=null,Z.set(0,0,i.canvas.width,i.canvas.height),ee.set(0,0,i.canvas.width,i.canvas.height),r.reset(),s.reset(),o.reset()}return{buffers:{color:r,depth:s,stencil:o},enable:$,disable:pe,bindFramebuffer:_e,drawBuffers:xe,useProgram:le,setBlending:ht,setMaterial:Oe,setFlipSided:Ne,setCullFace:Ee,setLineWidth:ot,setPolygonOffset:ve,setScissorTest:Le,activeTexture:dt,bindTexture:pt,unbindTexture:C,compressedTexImage2D:_,compressedTexImage3D:V,texImage2D:Ie,texImage3D:oe,updateUBOMapping:Re,uniformBlockBinding:ge,texStorage2D:he,texStorage3D:Ae,texSubImage2D:K,texSubImage3D:ie,compressedTexSubImage2D:J,compressedTexSubImage3D:Me,scissor:ye,viewport:Fe,reset:Ge}}function z0(i,e,t,n,a,r,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Xe,h=new WeakMap,d,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,_){return p?new OffscreenCanvas(C,_):cr("canvas")}function x(C,_,V){let K=1,ie=pt(C);if((ie.width>V||ie.height>V)&&(K=V/Math.max(ie.width,ie.height)),K<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let J=Math.floor(K*ie.width),Me=Math.floor(K*ie.height);d===void 0&&(d=g(J,Me));let he=_?g(J,Me):d;return he.width=J,he.height=Me,he.getContext("2d").drawImage(C,0,0,J,Me),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+J+"x"+Me+")."),he}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),C;return C}function m(C){return C.generateMipmaps}function f(C){i.generateMipmap(C)}function b(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(C,_,V,K,ie=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let J=_;if(_===i.RED&&(V===i.FLOAT&&(J=i.R32F),V===i.HALF_FLOAT&&(J=i.R16F),V===i.UNSIGNED_BYTE&&(J=i.R8)),_===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.R8UI),V===i.UNSIGNED_SHORT&&(J=i.R16UI),V===i.UNSIGNED_INT&&(J=i.R32UI),V===i.BYTE&&(J=i.R8I),V===i.SHORT&&(J=i.R16I),V===i.INT&&(J=i.R32I)),_===i.RG&&(V===i.FLOAT&&(J=i.RG32F),V===i.HALF_FLOAT&&(J=i.RG16F),V===i.UNSIGNED_BYTE&&(J=i.RG8)),_===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RG8UI),V===i.UNSIGNED_SHORT&&(J=i.RG16UI),V===i.UNSIGNED_INT&&(J=i.RG32UI),V===i.BYTE&&(J=i.RG8I),V===i.SHORT&&(J=i.RG16I),V===i.INT&&(J=i.RG32I)),_===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RGB8UI),V===i.UNSIGNED_SHORT&&(J=i.RGB16UI),V===i.UNSIGNED_INT&&(J=i.RGB32UI),V===i.BYTE&&(J=i.RGB8I),V===i.SHORT&&(J=i.RGB16I),V===i.INT&&(J=i.RGB32I)),_===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),V===i.UNSIGNED_INT&&(J=i.RGBA32UI),V===i.BYTE&&(J=i.RGBA8I),V===i.SHORT&&(J=i.RGBA16I),V===i.INT&&(J=i.RGBA32I)),_===i.RGB&&(V===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),_===i.RGBA){let Me=ie?sr:Ze.getTransfer(K);V===i.FLOAT&&(J=i.RGBA32F),V===i.HALF_FLOAT&&(J=i.RGBA16F),V===i.UNSIGNED_BYTE&&(J=Me===it?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function y(C,_){let V;return C?_===null||_===wi||_===ka?V=i.DEPTH24_STENCIL8:_===kn?V=i.DEPTH32F_STENCIL8:_===Pa&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===wi||_===ka?V=i.DEPTH_COMPONENT24:_===kn?V=i.DEPTH_COMPONENT32F:_===Pa&&(V=i.DEPTH_COMPONENT16),V}function A(C,_){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==$t&&C.minFilter!==Kt?Math.log2(Math.max(_.width,_.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?_.mipmaps.length:1}function E(C){let _=C.target;_.removeEventListener("dispose",E),U(_),_.isVideoTexture&&h.delete(_)}function T(C){let _=C.target;_.removeEventListener("dispose",T),v(_)}function U(C){let _=n.get(C);if(_.__webglInit===void 0)return;let V=C.source,K=u.get(V);if(K){let ie=K[_.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&M(C),Object.keys(K).length===0&&u.delete(V)}n.remove(C)}function M(C){let _=n.get(C);i.deleteTexture(_.__webglTexture);let V=C.source,K=u.get(V);delete K[_.__cacheKey],s.memory.textures--}function v(C){let _=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(_.__webglFramebuffer[K]))for(let ie=0;ie<_.__webglFramebuffer[K].length;ie++)i.deleteFramebuffer(_.__webglFramebuffer[K][ie]);else i.deleteFramebuffer(_.__webglFramebuffer[K]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[K])}else{if(Array.isArray(_.__webglFramebuffer))for(let K=0;K<_.__webglFramebuffer.length;K++)i.deleteFramebuffer(_.__webglFramebuffer[K]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let K=0;K<_.__webglColorRenderbuffer.length;K++)_.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[K]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let V=C.textures;for(let K=0,ie=V.length;K<ie;K++){let J=n.get(V[K]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),s.memory.textures--),n.remove(V[K])}n.remove(C)}let I=0;function N(){I=0}function D(){let C=I;return C>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+a.maxTextures),I+=1,C}function z(C){let _=[];return _.push(C.wrapS),_.push(C.wrapT),_.push(C.wrapR||0),_.push(C.magFilter),_.push(C.minFilter),_.push(C.anisotropy),_.push(C.internalFormat),_.push(C.format),_.push(C.type),_.push(C.generateMipmaps),_.push(C.premultiplyAlpha),_.push(C.flipY),_.push(C.unpackAlignment),_.push(C.colorSpace),_.join()}function k(C,_){let V=n.get(C);if(C.isVideoTexture&&Le(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&V.__version!==C.version){let K=C.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(V,C,_);return}}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+_)}function H(C,_){let V=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){G(V,C,_);return}t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+_)}function Q(C,_){let V=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){G(V,C,_);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+_)}function R(C,_){let V=n.get(C);if(C.version>0&&V.__version!==C.version){$(V,C,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+_)}let j={[Ms]:i.REPEAT,[mi]:i.CLAMP_TO_EDGE,[ws]:i.MIRRORED_REPEAT},q={[$t]:i.NEAREST,[Nd]:i.NEAREST_MIPMAP_NEAREST,[Tr]:i.NEAREST_MIPMAP_LINEAR,[Kt]:i.LINEAR,[Qs]:i.LINEAR_MIPMAP_NEAREST,[Nn]:i.LINEAR_MIPMAP_LINEAR},ne={[Fd]:i.NEVER,[Gd]:i.ALWAYS,[Od]:i.LESS,[xl]:i.LEQUAL,[Bd]:i.EQUAL,[Vd]:i.GEQUAL,[zd]:i.GREATER,[Hd]:i.NOTEQUAL};function F(C,_){if(_.type===kn&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===Kt||_.magFilter===Qs||_.magFilter===Tr||_.magFilter===Nn||_.minFilter===Kt||_.minFilter===Qs||_.minFilter===Tr||_.minFilter===Nn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,j[_.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,j[_.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,j[_.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,q[_.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,q[_.minFilter]),_.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,ne[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===$t||_.minFilter!==Tr&&_.minFilter!==Nn||_.type===kn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,a.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function Z(C,_){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,_.addEventListener("dispose",E));let K=_.source,ie=u.get(K);ie===void 0&&(ie={},u.set(K,ie));let J=z(_);if(J!==C.__cacheKey){ie[J]===void 0&&(ie[J]={texture:i.createTexture(),usedTimes:0},s.memory.textures++,V=!0),ie[J].usedTimes++;let Me=ie[C.__cacheKey];Me!==void 0&&(ie[C.__cacheKey].usedTimes--,Me.usedTimes===0&&M(_)),C.__cacheKey=J,C.__webglTexture=ie[J].texture}return V}function ee(C,_,V){return Math.floor(Math.floor(C/V)/_)}function fe(C,_,V,K){let J=C.updateRanges;if(J.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,V,K,_.data);else{J.sort((oe,ye)=>oe.start-ye.start);let Me=0;for(let oe=1;oe<J.length;oe++){let ye=J[Me],Fe=J[oe],Re=ye.start+ye.count,ge=ee(Fe.start,_.width,4),Ge=ee(ye.start,_.width,4);Fe.start<=Re+1&&ge===Ge&&ee(Fe.start+Fe.count-1,_.width,4)===ge?ye.count=Math.max(ye.count,Fe.start+Fe.count-ye.start):(++Me,J[Me]=Fe)}J.length=Me+1;let he=i.getParameter(i.UNPACK_ROW_LENGTH),Ae=i.getParameter(i.UNPACK_SKIP_PIXELS),Ie=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let oe=0,ye=J.length;oe<ye;oe++){let Fe=J[oe],Re=Math.floor(Fe.start/4),ge=Math.ceil(Fe.count/4),Ge=Re%_.width,L=Math.floor(Re/_.width),ce=ge,ue=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ge),i.pixelStorei(i.UNPACK_SKIP_ROWS,L),t.texSubImage2D(i.TEXTURE_2D,0,Ge,L,ce,ue,V,K,_.data)}C.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,he),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ae),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ie)}}function G(C,_,V){let K=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(K=i.TEXTURE_3D);let ie=Z(C,_),J=_.source;t.bindTexture(K,C.__webglTexture,i.TEXTURE0+V);let Me=n.get(J);if(J.version!==Me.__version||ie===!0){t.activeTexture(i.TEXTURE0+V);let he=Ze.getPrimaries(Ze.workingColorSpace),Ae=_.colorSpace===ni?null:Ze.getPrimaries(_.colorSpace),Ie=_.colorSpace===ni||he===Ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let oe=x(_.image,!1,a.maxTextureSize);oe=dt(_,oe);let ye=r.convert(_.format,_.colorSpace),Fe=r.convert(_.type),Re=w(_.internalFormat,ye,Fe,_.colorSpace,_.isVideoTexture);F(K,_);let ge,Ge=_.mipmaps,L=_.isVideoTexture!==!0,ce=Me.__version===void 0||ie===!0,ue=J.dataReady,Se=A(_,oe);if(_.isDepthTexture)Re=y(_.format===La,_.type),ce&&(L?t.texStorage2D(i.TEXTURE_2D,1,Re,oe.width,oe.height):t.texImage2D(i.TEXTURE_2D,0,Re,oe.width,oe.height,0,ye,Fe,null));else if(_.isDataTexture)if(Ge.length>0){L&&ce&&t.texStorage2D(i.TEXTURE_2D,Se,Re,Ge[0].width,Ge[0].height);for(let re=0,te=Ge.length;re<te;re++)ge=Ge[re],L?ue&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,ge.width,ge.height,ye,Fe,ge.data):t.texImage2D(i.TEXTURE_2D,re,Re,ge.width,ge.height,0,ye,Fe,ge.data);_.generateMipmaps=!1}else L?(ce&&t.texStorage2D(i.TEXTURE_2D,Se,Re,oe.width,oe.height),ue&&fe(_,oe,ye,Fe)):t.texImage2D(i.TEXTURE_2D,0,Re,oe.width,oe.height,0,ye,Fe,oe.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){L&&ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Se,Re,Ge[0].width,Ge[0].height,oe.depth);for(let re=0,te=Ge.length;re<te;re++)if(ge=Ge[re],_.format!==fn)if(ye!==null)if(L){if(ue)if(_.layerUpdates.size>0){let Ce=El(ge.width,ge.height,_.format,_.type);for(let ze of _.layerUpdates){let ut=ge.data.subarray(ze*Ce/ge.data.BYTES_PER_ELEMENT,(ze+1)*Ce/ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,ze,ge.width,ge.height,1,ye,ut)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,ge.width,ge.height,oe.depth,ye,ge.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,re,Re,ge.width,ge.height,oe.depth,0,ge.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?ue&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,ge.width,ge.height,oe.depth,ye,Fe,ge.data):t.texImage3D(i.TEXTURE_2D_ARRAY,re,Re,ge.width,ge.height,oe.depth,0,ye,Fe,ge.data)}else{L&&ce&&t.texStorage2D(i.TEXTURE_2D,Se,Re,Ge[0].width,Ge[0].height);for(let re=0,te=Ge.length;re<te;re++)ge=Ge[re],_.format!==fn?ye!==null?L?ue&&t.compressedTexSubImage2D(i.TEXTURE_2D,re,0,0,ge.width,ge.height,ye,ge.data):t.compressedTexImage2D(i.TEXTURE_2D,re,Re,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?ue&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,ge.width,ge.height,ye,Fe,ge.data):t.texImage2D(i.TEXTURE_2D,re,Re,ge.width,ge.height,0,ye,Fe,ge.data)}else if(_.isDataArrayTexture)if(L){if(ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Se,Re,oe.width,oe.height,oe.depth),ue)if(_.layerUpdates.size>0){let re=El(oe.width,oe.height,_.format,_.type);for(let te of _.layerUpdates){let Ce=oe.data.subarray(te*re/oe.data.BYTES_PER_ELEMENT,(te+1)*re/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,te,oe.width,oe.height,1,ye,Fe,Ce)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,ye,Fe,oe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Re,oe.width,oe.height,oe.depth,0,ye,Fe,oe.data);else if(_.isData3DTexture)L?(ce&&t.texStorage3D(i.TEXTURE_3D,Se,Re,oe.width,oe.height,oe.depth),ue&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,ye,Fe,oe.data)):t.texImage3D(i.TEXTURE_3D,0,Re,oe.width,oe.height,oe.depth,0,ye,Fe,oe.data);else if(_.isFramebufferTexture){if(ce)if(L)t.texStorage2D(i.TEXTURE_2D,Se,Re,oe.width,oe.height);else{let re=oe.width,te=oe.height;for(let Ce=0;Ce<Se;Ce++)t.texImage2D(i.TEXTURE_2D,Ce,Re,re,te,0,ye,Fe,null),re>>=1,te>>=1}}else if(Ge.length>0){if(L&&ce){let re=pt(Ge[0]);t.texStorage2D(i.TEXTURE_2D,Se,Re,re.width,re.height)}for(let re=0,te=Ge.length;re<te;re++)ge=Ge[re],L?ue&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,ye,Fe,ge):t.texImage2D(i.TEXTURE_2D,re,Re,ye,Fe,ge);_.generateMipmaps=!1}else if(L){if(ce){let re=pt(oe);t.texStorage2D(i.TEXTURE_2D,Se,Re,re.width,re.height)}ue&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye,Fe,oe)}else t.texImage2D(i.TEXTURE_2D,0,Re,ye,Fe,oe);m(_)&&f(K),Me.__version=J.version,_.onUpdate&&_.onUpdate(_)}C.__version=_.version}function $(C,_,V){if(_.image.length!==6)return;let K=Z(C,_),ie=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+V);let J=n.get(ie);if(ie.version!==J.__version||K===!0){t.activeTexture(i.TEXTURE0+V);let Me=Ze.getPrimaries(Ze.workingColorSpace),he=_.colorSpace===ni?null:Ze.getPrimaries(_.colorSpace),Ae=_.colorSpace===ni||Me===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let Ie=_.isCompressedTexture||_.image[0].isCompressedTexture,oe=_.image[0]&&_.image[0].isDataTexture,ye=[];for(let te=0;te<6;te++)!Ie&&!oe?ye[te]=x(_.image[te],!0,a.maxCubemapSize):ye[te]=oe?_.image[te].image:_.image[te],ye[te]=dt(_,ye[te]);let Fe=ye[0],Re=r.convert(_.format,_.colorSpace),ge=r.convert(_.type),Ge=w(_.internalFormat,Re,ge,_.colorSpace),L=_.isVideoTexture!==!0,ce=J.__version===void 0||K===!0,ue=ie.dataReady,Se=A(_,Fe);F(i.TEXTURE_CUBE_MAP,_);let re;if(Ie){L&&ce&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Se,Ge,Fe.width,Fe.height);for(let te=0;te<6;te++){re=ye[te].mipmaps;for(let Ce=0;Ce<re.length;Ce++){let ze=re[Ce];_.format!==fn?Re!==null?L?ue&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ce,0,0,ze.width,ze.height,Re,ze.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ce,Ge,ze.width,ze.height,0,ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ce,0,0,ze.width,ze.height,Re,ge,ze.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ce,Ge,ze.width,ze.height,0,Re,ge,ze.data)}}}else{if(re=_.mipmaps,L&&ce){re.length>0&&Se++;let te=pt(ye[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Se,Ge,te.width,te.height)}for(let te=0;te<6;te++)if(oe){L?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,ye[te].width,ye[te].height,Re,ge,ye[te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Ge,ye[te].width,ye[te].height,0,Re,ge,ye[te].data);for(let Ce=0;Ce<re.length;Ce++){let ut=re[Ce].image[te].image;L?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ce+1,0,0,ut.width,ut.height,Re,ge,ut.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ce+1,Ge,ut.width,ut.height,0,Re,ge,ut.data)}}else{L?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Re,ge,ye[te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Ge,Re,ge,ye[te]);for(let Ce=0;Ce<re.length;Ce++){let ze=re[Ce];L?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ce+1,0,0,Re,ge,ze.image[te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ce+1,Ge,Re,ge,ze.image[te])}}}m(_)&&f(i.TEXTURE_CUBE_MAP),J.__version=ie.version,_.onUpdate&&_.onUpdate(_)}C.__version=_.version}function pe(C,_,V,K,ie,J){let Me=r.convert(V.format,V.colorSpace),he=r.convert(V.type),Ae=w(V.internalFormat,Me,he,V.colorSpace),Ie=n.get(_),oe=n.get(V);if(oe.__renderTarget=_,!Ie.__hasExternalTextures){let ye=Math.max(1,_.width>>J),Fe=Math.max(1,_.height>>J);ie===i.TEXTURE_3D||ie===i.TEXTURE_2D_ARRAY?t.texImage3D(ie,J,Ae,ye,Fe,_.depth,0,Me,he,null):t.texImage2D(ie,J,Ae,ye,Fe,0,Me,he,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),ve(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,ie,oe.__webglTexture,0,ot(_)):(ie===i.TEXTURE_2D||ie>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,ie,oe.__webglTexture,J),t.bindFramebuffer(i.FRAMEBUFFER,null)}function _e(C,_,V){if(i.bindRenderbuffer(i.RENDERBUFFER,C),_.depthBuffer){let K=_.depthTexture,ie=K&&K.isDepthTexture?K.type:null,J=y(_.stencilBuffer,ie),Me=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=ot(_);ve(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,he,J,_.width,_.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,he,J,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,J,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,C)}else{let K=_.textures;for(let ie=0;ie<K.length;ie++){let J=K[ie],Me=r.convert(J.format,J.colorSpace),he=r.convert(J.type),Ae=w(J.internalFormat,Me,he,J.colorSpace),Ie=ot(_);V&&ve(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie,Ae,_.width,_.height):ve(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie,Ae,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Ae,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function xe(C,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=n.get(_.depthTexture);K.__renderTarget=_,(!K.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),k(_.depthTexture,0);let ie=K.__webglTexture,J=ot(_);if(_.depthTexture.format===Ma)ve(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ie,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ie,0);else if(_.depthTexture.format===La)ve(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ie,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function le(C){let _=n.get(C),V=C.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==C.depthTexture){let K=C.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),K){let ie=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,K.removeEventListener("dispose",ie)};K.addEventListener("dispose",ie),_.__depthDisposeCallback=ie}_.__boundDepthTexture=K}if(C.depthTexture&&!_.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let K=C.texture.mipmaps;K&&K.length>0?xe(_.__webglFramebuffer[0],C):xe(_.__webglFramebuffer,C)}else if(V){_.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[K]),_.__webglDepthbuffer[K]===void 0)_.__webglDepthbuffer[K]=i.createRenderbuffer(),_e(_.__webglDepthbuffer[K],C,!1);else{let ie=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=_.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,J)}}else{let K=C.texture.mipmaps;if(K&&K.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),_e(_.__webglDepthbuffer,C,!1);else{let ie=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,J)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Je(C,_,V){let K=n.get(C);_!==void 0&&pe(K.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&le(C)}function P(C){let _=C.texture,V=n.get(C),K=n.get(_);C.addEventListener("dispose",T);let ie=C.textures,J=C.isWebGLCubeRenderTarget===!0,Me=ie.length>1;if(Me||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=_.version,s.memory.textures++),J){V.__webglFramebuffer=[];for(let he=0;he<6;he++)if(_.mipmaps&&_.mipmaps.length>0){V.__webglFramebuffer[he]=[];for(let Ae=0;Ae<_.mipmaps.length;Ae++)V.__webglFramebuffer[he][Ae]=i.createFramebuffer()}else V.__webglFramebuffer[he]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){V.__webglFramebuffer=[];for(let he=0;he<_.mipmaps.length;he++)V.__webglFramebuffer[he]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Me)for(let he=0,Ae=ie.length;he<Ae;he++){let Ie=n.get(ie[he]);Ie.__webglTexture===void 0&&(Ie.__webglTexture=i.createTexture(),s.memory.textures++)}if(C.samples>0&&ve(C)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let he=0;he<ie.length;he++){let Ae=ie[he];V.__webglColorRenderbuffer[he]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[he]);let Ie=r.convert(Ae.format,Ae.colorSpace),oe=r.convert(Ae.type),ye=w(Ae.internalFormat,Ie,oe,Ae.colorSpace,C.isXRRenderTarget===!0),Fe=ot(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe,ye,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,V.__webglColorRenderbuffer[he])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),_e(V.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),F(i.TEXTURE_CUBE_MAP,_);for(let he=0;he<6;he++)if(_.mipmaps&&_.mipmaps.length>0)for(let Ae=0;Ae<_.mipmaps.length;Ae++)pe(V.__webglFramebuffer[he][Ae],C,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ae);else pe(V.__webglFramebuffer[he],C,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);m(_)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Me){for(let he=0,Ae=ie.length;he<Ae;he++){let Ie=ie[he],oe=n.get(Ie),ye=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ye=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ye,oe.__webglTexture),F(ye,Ie),pe(V.__webglFramebuffer,C,Ie,i.COLOR_ATTACHMENT0+he,ye,0),m(Ie)&&f(ye)}t.unbindTexture()}else{let he=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(he=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,K.__webglTexture),F(he,_),_.mipmaps&&_.mipmaps.length>0)for(let Ae=0;Ae<_.mipmaps.length;Ae++)pe(V.__webglFramebuffer[Ae],C,_,i.COLOR_ATTACHMENT0,he,Ae);else pe(V.__webglFramebuffer,C,_,i.COLOR_ATTACHMENT0,he,0);m(_)&&f(he),t.unbindTexture()}C.depthBuffer&&le(C)}function ht(C){let _=C.textures;for(let V=0,K=_.length;V<K;V++){let ie=_[V];if(m(ie)){let J=b(C),Me=n.get(ie).__webglTexture;t.bindTexture(J,Me),f(J),t.unbindTexture()}}}let Oe=[],Ne=[];function Ee(C){if(C.samples>0){if(ve(C)===!1){let _=C.textures,V=C.width,K=C.height,ie=i.COLOR_BUFFER_BIT,J=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=n.get(C),he=_.length>1;if(he)for(let Ie=0;Ie<_.length;Ie++)t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer);let Ae=C.texture.mipmaps;Ae&&Ae.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let Ie=0;Ie<_.length;Ie++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ie|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ie|=i.STENCIL_BUFFER_BIT)),he){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Me.__webglColorRenderbuffer[Ie]);let oe=n.get(_[Ie]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,oe,0)}i.blitFramebuffer(0,0,V,K,0,0,V,K,ie,i.NEAREST),l===!0&&(Oe.length=0,Ne.length=0,Oe.push(i.COLOR_ATTACHMENT0+Ie),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Oe.push(J),Ne.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ne)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Oe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),he)for(let Ie=0;Ie<_.length;Ie++){t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.RENDERBUFFER,Me.__webglColorRenderbuffer[Ie]);let oe=n.get(_[Ie]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.TEXTURE_2D,oe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let _=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function ot(C){return Math.min(a.maxSamples,C.samples)}function ve(C){let _=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Le(C){let _=s.render.frame;h.get(C)!==_&&(h.set(C,_),C.update())}function dt(C,_){let V=C.colorSpace,K=C.format,ie=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==Hi&&V!==ni&&(Ze.getTransfer(V)===it?(K!==fn||ie!==Mn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),_}function pt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=N,this.setTexture2D=k,this.setTexture2DArray=H,this.setTexture3D=Q,this.setTextureCube=R,this.rebindTextures=Je,this.setupRenderTarget=P,this.updateRenderTargetMipmap=ht,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=ve}function H0(i,e){function t(n,a=ni){let r,s=Ze.getTransfer(a);if(n===Mn)return i.UNSIGNED_BYTE;if(n===to)return i.UNSIGNED_SHORT_4_4_4_4;if(n===no)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ul)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===fl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===hl)return i.BYTE;if(n===dl)return i.SHORT;if(n===Pa)return i.UNSIGNED_SHORT;if(n===eo)return i.INT;if(n===wi)return i.UNSIGNED_INT;if(n===kn)return i.FLOAT;if(n===Na)return i.HALF_FLOAT;if(n===pl)return i.ALPHA;if(n===ml)return i.RGB;if(n===fn)return i.RGBA;if(n===Ma)return i.DEPTH_COMPONENT;if(n===La)return i.DEPTH_STENCIL;if(n===gl)return i.RED;if(n===io)return i.RED_INTEGER;if(n===bl)return i.RG;if(n===ao)return i.RG_INTEGER;if(n===ro)return i.RGBA_INTEGER;if(n===Ar||n===Cr||n===Ir||n===Rr)if(s===it)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ar)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ar)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ir)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Rr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===so||n===oo||n===co||n===lo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===so)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===oo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===co)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===lo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ho||n===uo||n===fo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ho||n===uo)return s===it?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===fo)return s===it?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===po||n===mo||n===go||n===bo||n===yo||n===xo||n===vo||n===_o||n===Mo||n===wo||n===So||n===Eo||n===To||n===Ao)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===po)return s===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===mo)return s===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===go)return s===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===bo)return s===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yo)return s===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===xo)return s===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vo)return s===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_o)return s===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Mo)return s===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wo)return s===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===So)return s===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Eo)return s===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===To)return s===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ao)return s===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Co||n===Io||n===Ro)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Co)return s===it?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Io)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ro)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Uo||n===Po||n===No||n===ko)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Uo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Po)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===No)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ko)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ka?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var V0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,G0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Ol=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new yr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new _n({vertexShader:V0,fragmentShader:G0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new At(new Qn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bl=class extends Zn{constructor(e,t){super();let n=this,a=null,r=1,s=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,g=null,x=typeof XRWebGLBinding<"u",m=new Ol,f={},b=t.getContextAttributes(),w=null,y=null,A=[],E=[],T=new Xe,U=null,M=new Ot;M.viewport=new vt;let v=new Ot;v.viewport=new vt;let I=[M,v],N=new Vs,D=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let $=A[G];return $===void 0&&($=new Aa,A[G]=$),$.getTargetRaySpace()},this.getControllerGrip=function(G){let $=A[G];return $===void 0&&($=new Aa,A[G]=$),$.getGripSpace()},this.getHand=function(G){let $=A[G];return $===void 0&&($=new Aa,A[G]=$),$.getHandSpace()};function k(G){let $=E.indexOf(G.inputSource);if($===-1)return;let pe=A[$];pe!==void 0&&(pe.update(G.inputSource,G.frame,c||s),pe.dispatchEvent({type:G.type,data:G.inputSource}))}function H(){a.removeEventListener("select",k),a.removeEventListener("selectstart",k),a.removeEventListener("selectend",k),a.removeEventListener("squeeze",k),a.removeEventListener("squeezestart",k),a.removeEventListener("squeezeend",k),a.removeEventListener("end",H),a.removeEventListener("inputsourceschange",Q);for(let G=0;G<A.length;G++){let $=E[G];$!==null&&(E[G]=null,A[G].disconnect($))}D=null,z=null,m.reset();for(let G in f)delete f[G];e.setRenderTarget(w),p=null,u=null,d=null,a=null,y=null,fe.stop(),n.isPresenting=!1,e.setPixelRatio(U),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(a,t)),d},this.getFrame=function(){return g},this.getSession=function(){return a},this.setSession=async function(G){if(a=G,a!==null){if(w=e.getRenderTarget(),a.addEventListener("select",k),a.addEventListener("selectstart",k),a.addEventListener("selectend",k),a.addEventListener("squeeze",k),a.addEventListener("squeezestart",k),a.addEventListener("squeezeend",k),a.addEventListener("end",H),a.addEventListener("inputsourceschange",Q),b.xrCompatible!==!0&&await t.makeXRCompatible(),U=e.getPixelRatio(),e.getSize(T),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,_e=null,xe=null;b.depth&&(xe=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=b.stencil?La:Ma,_e=b.stencil?ka:wi);let le={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(le),a.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new Rn(u.textureWidth,u.textureHeight,{format:fn,type:Mn,depthTexture:new br(u.textureWidth,u.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let pe={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(a,t,pe),a.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Rn(p.framebufferWidth,p.framebufferHeight,{format:fn,type:Mn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await a.requestReferenceSpace(o),fe.setContext(a),fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q(G){for(let $=0;$<G.removed.length;$++){let pe=G.removed[$],_e=E.indexOf(pe);_e>=0&&(E[_e]=null,A[_e].disconnect(pe))}for(let $=0;$<G.added.length;$++){let pe=G.added[$],_e=E.indexOf(pe);if(_e===-1){for(let le=0;le<A.length;le++)if(le>=E.length){E.push(pe),_e=le;break}else if(E[le]===null){E[le]=pe,_e=le;break}if(_e===-1)break}let xe=A[_e];xe&&xe.connect(pe)}}let R=new W,j=new W;function q(G,$,pe){R.setFromMatrixPosition($.matrixWorld),j.setFromMatrixPosition(pe.matrixWorld);let _e=R.distanceTo(j),xe=$.projectionMatrix.elements,le=pe.projectionMatrix.elements,Je=xe[14]/(xe[10]-1),P=xe[14]/(xe[10]+1),ht=(xe[9]+1)/xe[5],Oe=(xe[9]-1)/xe[5],Ne=(xe[8]-1)/xe[0],Ee=(le[8]+1)/le[0],ot=Je*Ne,ve=Je*Ee,Le=_e/(-Ne+Ee),dt=Le*-Ne;if($.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(dt),G.translateZ(Le),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),xe[10]===-1)G.projectionMatrix.copy($.projectionMatrix),G.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let pt=Je+Le,C=P+Le,_=ot-dt,V=ve+(_e-dt),K=ht*P/C*pt,ie=Oe*P/C*pt;G.projectionMatrix.makePerspective(_,V,K,ie,pt,C),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function ne(G,$){$===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices($.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(a===null)return;let $=G.near,pe=G.far;m.texture!==null&&(m.depthNear>0&&($=m.depthNear),m.depthFar>0&&(pe=m.depthFar)),N.near=v.near=M.near=$,N.far=v.far=M.far=pe,(D!==N.near||z!==N.far)&&(a.updateRenderState({depthNear:N.near,depthFar:N.far}),D=N.near,z=N.far),N.layers.mask=G.layers.mask|6,M.layers.mask=N.layers.mask&3,v.layers.mask=N.layers.mask&5;let _e=G.parent,xe=N.cameras;ne(N,_e);for(let le=0;le<xe.length;le++)ne(xe[le],_e);xe.length===2?q(N,M,v):N.projectionMatrix.copy(M.projectionMatrix),F(G,N,_e)};function F(G,$,pe){pe===null?G.matrix.copy($.matrixWorld):(G.matrix.copy(pe.matrixWorld),G.matrix.invert(),G.matrix.multiply($.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy($.projectionMatrix),G.projectionMatrixInverse.copy($.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Es*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(G){l=G,u!==null&&(u.fixedFoveation=G),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=G)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(G){return f[G]};let Z=null;function ee(G,$){if(h=$.getViewerPose(c||s),g=$,h!==null){let pe=h.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let _e=!1;pe.length!==N.cameras.length&&(N.cameras.length=0,_e=!0);for(let P=0;P<pe.length;P++){let ht=pe[P],Oe=null;if(p!==null)Oe=p.getViewport(ht);else{let Ee=d.getViewSubImage(u,ht);Oe=Ee.viewport,P===0&&(e.setRenderTargetTextures(y,Ee.colorTexture,Ee.depthStencilTexture),e.setRenderTarget(y))}let Ne=I[P];Ne===void 0&&(Ne=new Ot,Ne.layers.enable(P),Ne.viewport=new vt,I[P]=Ne),Ne.matrix.fromArray(ht.transform.matrix),Ne.matrix.decompose(Ne.position,Ne.quaternion,Ne.scale),Ne.projectionMatrix.fromArray(ht.projectionMatrix),Ne.projectionMatrixInverse.copy(Ne.projectionMatrix).invert(),Ne.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),P===0&&(N.matrix.copy(Ne.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),_e===!0&&N.cameras.push(Ne)}let xe=a.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let P=d.getDepthInformation(pe[0]);P&&P.isValid&&P.texture&&m.init(P,a.renderState)}if(xe&&xe.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let P=0;P<pe.length;P++){let ht=pe[P].camera;if(ht){let Oe=f[ht];Oe||(Oe=new yr,f[ht]=Oe);let Ne=d.getCameraImage(ht);Oe.sourceTexture=Ne}}}}for(let pe=0;pe<A.length;pe++){let _e=E[pe],xe=A[pe];_e!==null&&xe!==void 0&&xe.update(_e,$,c||s)}Z&&Z(G,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),g=null}let fe=new yu;fe.setAnimationLoop(ee),this.setAnimationLoop=function(G){Z=G},this.dispose=function(){}}},qi=new vn,W0=new at;function j0(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Ml(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function a(m,f,b,w,y){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),d(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),u(m,f),f.isMeshPhysicalMaterial&&p(m,f,y)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),x(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(s(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,b,w):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Xt&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Xt&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let b=e.get(f),w=b.envMap,y=b.envMapRotation;w&&(m.envMap.value=w,qi.copy(y),qi.x*=-1,qi.y*=-1,qi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(qi.y*=-1,qi.z*=-1),m.envMapRotation.value.setFromMatrix4(W0.makeRotationFromEuler(qi)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function s(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,b,w){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*b,m.scale.value=w*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,b){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Xt&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){let b=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:a}}function X0(i,e,t,n){let a={},r={},s=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,w){let y=w.program;n.uniformBlockBinding(b,y)}function c(b,w){let y=a[b.id];y===void 0&&(g(b),y=h(b),a[b.id]=y,b.addEventListener("dispose",m));let A=w.program;n.updateUBOMapping(b,A);let E=e.render.frame;r[b.id]!==E&&(u(b),r[b.id]=E)}function h(b){let w=d();b.__bindingPointIndex=w;let y=i.createBuffer(),A=b.__size,E=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,A,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,y),y}function d(){for(let b=0;b<o;b++)if(s.indexOf(b)===-1)return s.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){let w=a[b.id],y=b.uniforms,A=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let E=0,T=y.length;E<T;E++){let U=Array.isArray(y[E])?y[E]:[y[E]];for(let M=0,v=U.length;M<v;M++){let I=U[M];if(p(I,E,M,A)===!0){let N=I.__offset,D=Array.isArray(I.value)?I.value:[I.value],z=0;for(let k=0;k<D.length;k++){let H=D[k],Q=x(H);typeof H=="number"||typeof H=="boolean"?(I.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,N+z,I.__data)):H.isMatrix3?(I.__data[0]=H.elements[0],I.__data[1]=H.elements[1],I.__data[2]=H.elements[2],I.__data[3]=0,I.__data[4]=H.elements[3],I.__data[5]=H.elements[4],I.__data[6]=H.elements[5],I.__data[7]=0,I.__data[8]=H.elements[6],I.__data[9]=H.elements[7],I.__data[10]=H.elements[8],I.__data[11]=0):(H.toArray(I.__data,z),z+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(b,w,y,A){let E=b.value,T=w+"_"+y;if(A[T]===void 0)return typeof E=="number"||typeof E=="boolean"?A[T]=E:A[T]=E.clone(),!0;{let U=A[T];if(typeof E=="number"||typeof E=="boolean"){if(U!==E)return A[T]=E,!0}else if(U.equals(E)===!1)return U.copy(E),!0}return!1}function g(b){let w=b.uniforms,y=0,A=16;for(let T=0,U=w.length;T<U;T++){let M=Array.isArray(w[T])?w[T]:[w[T]];for(let v=0,I=M.length;v<I;v++){let N=M[v],D=Array.isArray(N.value)?N.value:[N.value];for(let z=0,k=D.length;z<k;z++){let H=D[z],Q=x(H),R=y%A,j=R%Q.boundary,q=R+j;y+=j,q!==0&&A-q<Q.storage&&(y+=A-q),N.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=y,y+=Q.storage}}}let E=y%A;return E>0&&(y+=A-E),b.__size=y,b.__cache={},this}function x(b){let w={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(w.boundary=4,w.storage=4):b.isVector2?(w.boundary=8,w.storage=8):b.isVector3||b.isColor?(w.boundary=16,w.storage=12):b.isVector4?(w.boundary=16,w.storage=16):b.isMatrix3?(w.boundary=48,w.storage=48):b.isMatrix4?(w.boundary=64,w.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),w}function m(b){let w=b.target;w.removeEventListener("dispose",m);let y=s.indexOf(w.__bindingPointIndex);s.splice(y,1),i.deleteBuffer(a[w.id]),delete a[w.id],delete r[w.id]}function f(){for(let b in a)i.deleteBuffer(a[b]);s=[],a={},r={}}return{bind:l,update:c,dispose:f}}var Bo=class{constructor(e={}){let{canvas:t=Wd(),context:n=null,depth:a=!0,stencil:r=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=s;let g=new Uint32Array(4),x=new Int32Array(4),m=null,f=null,b=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,A=!1;this._outputColorSpace=Ut;let E=0,T=0,U=null,M=-1,v=null,I=new vt,N=new vt,D=null,z=new je(0),k=0,H=t.width,Q=t.height,R=1,j=null,q=null,ne=new vt(0,0,H,Q),F=new vt(0,0,H,Q),Z=!1,ee=new Ia,fe=!1,G=!1,$=new at,pe=new W,_e=new vt,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},le=!1;function Je(){return U===null?R:1}let P=n;function ht(S,O){return t.getContext(S,O)}try{let S={alpha:!0,depth:a,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ue,!1),t.addEventListener("webglcontextrestored",Se,!1),t.addEventListener("webglcontextcreationerror",re,!1),P===null){let O="webgl2";if(P=ht(O,S),P===null)throw ht(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Oe,Ne,Ee,ot,ve,Le,dt,pt,C,_,V,K,ie,J,Me,he,Ae,Ie,oe,ye,Fe,Re,ge,Ge;function L(){Oe=new hb(P),Oe.init(),Re=new H0(P,Oe),Ne=new ib(P,Oe,e,Re),Ee=new B0(P,Oe),Ne.reversedDepthBuffer&&u&&Ee.buffers.depth.setReversed(!0),ot=new fb(P),ve=new T0,Le=new z0(P,Oe,Ee,ve,Ne,Re,ot),dt=new rb(y),pt=new lb(y),C=new xp(P),ge=new tb(P,C),_=new db(P,C,ot,ge),V=new mb(P,_,C,ot),oe=new pb(P,Ne,Le),he=new ab(ve),K=new E0(y,dt,pt,Oe,Ne,ge,he),ie=new j0(y,ve),J=new C0,Me=new k0(Oe),Ie=new eb(y,dt,pt,Ee,V,p,l),Ae=new F0(y,V,Ne),Ge=new X0(P,ot,Ne,Ee),ye=new nb(P,Oe,ot),Fe=new ub(P,Oe,ot),ot.programs=K.programs,y.capabilities=Ne,y.extensions=Oe,y.properties=ve,y.renderLists=J,y.shadowMap=Ae,y.state=Ee,y.info=ot}L();let ce=new Bl(y,P);this.xr=ce,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let S=Oe.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Oe.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return R},this.setPixelRatio=function(S){S!==void 0&&(R=S,this.setSize(H,Q,!1))},this.getSize=function(S){return S.set(H,Q)},this.setSize=function(S,O,X=!0){if(ce.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=S,Q=O,t.width=Math.floor(S*R),t.height=Math.floor(O*R),X===!0&&(t.style.width=S+"px",t.style.height=O+"px"),this.setViewport(0,0,S,O)},this.getDrawingBufferSize=function(S){return S.set(H*R,Q*R).floor()},this.setDrawingBufferSize=function(S,O,X){H=S,Q=O,R=X,t.width=Math.floor(S*X),t.height=Math.floor(O*X),this.setViewport(0,0,S,O)},this.getCurrentViewport=function(S){return S.copy(I)},this.getViewport=function(S){return S.copy(ne)},this.setViewport=function(S,O,X,Y){S.isVector4?ne.set(S.x,S.y,S.z,S.w):ne.set(S,O,X,Y),Ee.viewport(I.copy(ne).multiplyScalar(R).round())},this.getScissor=function(S){return S.copy(F)},this.setScissor=function(S,O,X,Y){S.isVector4?F.set(S.x,S.y,S.z,S.w):F.set(S,O,X,Y),Ee.scissor(N.copy(F).multiplyScalar(R).round())},this.getScissorTest=function(){return Z},this.setScissorTest=function(S){Ee.setScissorTest(Z=S)},this.setOpaqueSort=function(S){j=S},this.setTransparentSort=function(S){q=S},this.getClearColor=function(S){return S.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(S=!0,O=!0,X=!0){let Y=0;if(S){let B=!1;if(U!==null){let se=U.texture.format;B=se===ro||se===ao||se===io}if(B){let se=U.texture.type,be=se===Mn||se===wi||se===Pa||se===ka||se===to||se===no,Te=Ie.getClearColor(),we=Ie.getClearAlpha(),De=Te.r,Be=Te.g,Pe=Te.b;be?(g[0]=De,g[1]=Be,g[2]=Pe,g[3]=we,P.clearBufferuiv(P.COLOR,0,g)):(x[0]=De,x[1]=Be,x[2]=Pe,x[3]=we,P.clearBufferiv(P.COLOR,0,x))}else Y|=P.COLOR_BUFFER_BIT}O&&(Y|=P.DEPTH_BUFFER_BIT),X&&(Y|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",Se,!1),t.removeEventListener("webglcontextcreationerror",re,!1),Ie.dispose(),J.dispose(),Me.dispose(),ve.dispose(),dt.dispose(),pt.dispose(),V.dispose(),ge.dispose(),Ge.dispose(),K.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",En),ce.removeEventListener("sessionend",rh),Ti.stop()};function ue(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Se(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let S=ot.autoReset,O=Ae.enabled,X=Ae.autoUpdate,Y=Ae.needsUpdate,B=Ae.type;L(),ot.autoReset=S,Ae.enabled=O,Ae.autoUpdate=X,Ae.needsUpdate=Y,Ae.type=B}function re(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function te(S){let O=S.target;O.removeEventListener("dispose",te),Ce(O)}function Ce(S){ze(S),ve.remove(S)}function ze(S){let O=ve.get(S).programs;O!==void 0&&(O.forEach(function(X){K.releaseProgram(X)}),S.isShaderMaterial&&K.releaseShaderCache(S))}this.renderBufferDirect=function(S,O,X,Y,B,se){O===null&&(O=xe);let be=B.isMesh&&B.matrixWorld.determinant()<0,Te=gf(S,O,X,Y,B);Ee.setMaterial(Y,be);let we=X.index,De=1;if(Y.wireframe===!0){if(we=_.getWireframeAttribute(X),we===void 0)return;De=2}let Be=X.drawRange,Pe=X.attributes.position,qe=Be.start*De,rt=(Be.start+Be.count)*De;se!==null&&(qe=Math.max(qe,se.start*De),rt=Math.min(rt,(se.start+se.count)*De)),we!==null?(qe=Math.max(qe,0),rt=Math.min(rt,we.count)):Pe!=null&&(qe=Math.max(qe,0),rt=Math.min(rt,Pe.count));let Mt=rt-qe;if(Mt<0||Mt===1/0)return;ge.setup(B,Y,Te,X,we);let mt,ct=ye;if(we!==null&&(mt=C.get(we),ct=Fe,ct.setIndex(mt)),B.isMesh)Y.wireframe===!0?(Ee.setLineWidth(Y.wireframeLinewidth*Je()),ct.setMode(P.LINES)):ct.setMode(P.TRIANGLES);else if(B.isLine){let ke=Y.linewidth;ke===void 0&&(ke=1),Ee.setLineWidth(ke*Je()),B.isLineSegments?ct.setMode(P.LINES):B.isLineLoop?ct.setMode(P.LINE_LOOP):ct.setMode(P.LINE_STRIP)}else B.isPoints?ct.setMode(P.POINTS):B.isSprite&&ct.setMode(P.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)wa("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ct.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Oe.get("WEBGL_multi_draw"))ct.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let ke=B._multiDrawStarts,yt=B._multiDrawCounts,$e=B._multiDrawCount,tn=we?C.get(we).bytesPerElement:1,ta=ve.get(Y).currentProgram.getUniforms();for(let nn=0;nn<$e;nn++)ta.setValue(P,"_gl_DrawID",nn),ct.render(ke[nn]/tn,yt[nn])}else if(B.isInstancedMesh)ct.renderInstances(qe,Mt,B.count);else if(X.isInstancedBufferGeometry){let ke=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,yt=Math.min(X.instanceCount,ke);ct.renderInstances(qe,Mt,yt)}else ct.render(qe,Mt)};function ut(S,O,X){S.transparent===!0&&S.side===on&&S.forceSinglePass===!1?(S.side=Xt,S.needsUpdate=!0,qr(S,O,X),S.side=Jn,S.needsUpdate=!0,qr(S,O,X),S.side=on):qr(S,O,X)}this.compile=function(S,O,X=null){X===null&&(X=S),f=Me.get(X),f.init(O),w.push(f),X.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),S!==X&&S.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),f.setupLights();let Y=new Set;return S.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let se=B.material;if(se)if(Array.isArray(se))for(let be=0;be<se.length;be++){let Te=se[be];ut(Te,X,B),Y.add(Te)}else ut(se,X,B),Y.add(se)}),f=w.pop(),Y},this.compileAsync=function(S,O,X=null){let Y=this.compile(S,O,X);return new Promise(B=>{function se(){if(Y.forEach(function(be){ve.get(be).currentProgram.isReady()&&Y.delete(be)}),Y.size===0){B(S);return}setTimeout(se,10)}Oe.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let tt=null;function On(S){tt&&tt(S)}function En(){Ti.stop()}function rh(){Ti.start()}let Ti=new yu;Ti.setAnimationLoop(On),typeof self<"u"&&Ti.setContext(self),this.setAnimationLoop=function(S){tt=S,ce.setAnimationLoop(S),S===null?Ti.stop():Ti.start()},ce.addEventListener("sessionstart",En),ce.addEventListener("sessionend",rh),this.render=function(S,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(O),O=ce.getCamera()),S.isScene===!0&&S.onBeforeRender(y,S,O,U),f=Me.get(S,w.length),f.init(O),w.push(f),$.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),ee.setFromProjectionMatrix($,xn,O.reversedDepth),G=this.localClippingEnabled,fe=he.init(this.clippingPlanes,G),m=J.get(S,b.length),m.init(),b.push(m),ce.enabled===!0&&ce.isPresenting===!0){let se=y.xr.getDepthSensingMesh();se!==null&&nc(se,O,-1/0,y.sortObjects)}nc(S,O,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(j,q),le=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,le&&Ie.addToRenderList(m,S),this.info.render.frame++,fe===!0&&he.beginShadows();let X=f.state.shadowsArray;Ae.render(X,S,O),fe===!0&&he.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=m.opaque,B=m.transmissive;if(f.setupLights(),O.isArrayCamera){let se=O.cameras;if(B.length>0)for(let be=0,Te=se.length;be<Te;be++){let we=se[be];oh(Y,B,S,we)}le&&Ie.render(S);for(let be=0,Te=se.length;be<Te;be++){let we=se[be];sh(m,S,we,we.viewport)}}else B.length>0&&oh(Y,B,S,O),le&&Ie.render(S),sh(m,S,O);U!==null&&T===0&&(Le.updateMultisampleRenderTarget(U),Le.updateRenderTargetMipmap(U)),S.isScene===!0&&S.onAfterRender(y,S,O),ge.resetDefaultState(),M=-1,v=null,w.pop(),w.length>0?(f=w[w.length-1],fe===!0&&he.setGlobalState(y.clippingPlanes,f.state.camera)):f=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function nc(S,O,X,Y){if(S.visible===!1)return;if(S.layers.test(O.layers)){if(S.isGroup)X=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(O);else if(S.isLight)f.pushLight(S),S.castShadow&&f.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||ee.intersectsSprite(S)){Y&&_e.setFromMatrixPosition(S.matrixWorld).applyMatrix4($);let be=V.update(S),Te=S.material;Te.visible&&m.push(S,be,Te,X,_e.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||ee.intersectsObject(S))){let be=V.update(S),Te=S.material;if(Y&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),_e.copy(S.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),_e.copy(be.boundingSphere.center)),_e.applyMatrix4(S.matrixWorld).applyMatrix4($)),Array.isArray(Te)){let we=be.groups;for(let De=0,Be=we.length;De<Be;De++){let Pe=we[De],qe=Te[Pe.materialIndex];qe&&qe.visible&&m.push(S,be,qe,X,_e.z,Pe)}}else Te.visible&&m.push(S,be,Te,X,_e.z,null)}}let se=S.children;for(let be=0,Te=se.length;be<Te;be++)nc(se[be],O,X,Y)}function sh(S,O,X,Y){let B=S.opaque,se=S.transmissive,be=S.transparent;f.setupLightsView(X),fe===!0&&he.setGlobalState(y.clippingPlanes,X),Y&&Ee.viewport(I.copy(Y)),B.length>0&&Xr(B,O,X),se.length>0&&Xr(se,O,X),be.length>0&&Xr(be,O,X),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function oh(S,O,X,Y){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[Y.id]===void 0&&(f.state.transmissionRenderTarget[Y.id]=new Rn(1,1,{generateMipmaps:!0,type:Oe.has("EXT_color_buffer_half_float")||Oe.has("EXT_color_buffer_float")?Na:Mn,minFilter:Nn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ze.workingColorSpace}));let se=f.state.transmissionRenderTarget[Y.id],be=Y.viewport||I;se.setSize(be.z*y.transmissionResolutionScale,be.w*y.transmissionResolutionScale);let Te=y.getRenderTarget(),we=y.getActiveCubeFace(),De=y.getActiveMipmapLevel();y.setRenderTarget(se),y.getClearColor(z),k=y.getClearAlpha(),k<1&&y.setClearColor(16777215,.5),y.clear(),le&&Ie.render(X);let Be=y.toneMapping;y.toneMapping=ti;let Pe=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),f.setupLightsView(Y),fe===!0&&he.setGlobalState(y.clippingPlanes,Y),Xr(S,X,Y),Le.updateMultisampleRenderTarget(se),Le.updateRenderTargetMipmap(se),Oe.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let rt=0,Mt=O.length;rt<Mt;rt++){let mt=O[rt],ct=mt.object,ke=mt.geometry,yt=mt.material,$e=mt.group;if(yt.side===on&&ct.layers.test(Y.layers)){let tn=yt.side;yt.side=Xt,yt.needsUpdate=!0,ch(ct,X,Y,ke,yt,$e),yt.side=tn,yt.needsUpdate=!0,qe=!0}}qe===!0&&(Le.updateMultisampleRenderTarget(se),Le.updateRenderTargetMipmap(se))}y.setRenderTarget(Te,we,De),y.setClearColor(z,k),Pe!==void 0&&(Y.viewport=Pe),y.toneMapping=Be}function Xr(S,O,X){let Y=O.isScene===!0?O.overrideMaterial:null;for(let B=0,se=S.length;B<se;B++){let be=S[B],Te=be.object,we=be.geometry,De=be.group,Be=be.material;Be.allowOverride===!0&&Y!==null&&(Be=Y),Te.layers.test(X.layers)&&ch(Te,O,X,we,Be,De)}}function ch(S,O,X,Y,B,se){S.onBeforeRender(y,O,X,Y,B,se),S.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),B.onBeforeRender(y,O,X,Y,S,se),B.transparent===!0&&B.side===on&&B.forceSinglePass===!1?(B.side=Xt,B.needsUpdate=!0,y.renderBufferDirect(X,O,Y,B,S,se),B.side=Jn,B.needsUpdate=!0,y.renderBufferDirect(X,O,Y,B,S,se),B.side=on):y.renderBufferDirect(X,O,Y,B,S,se),S.onAfterRender(y,O,X,Y,B,se)}function qr(S,O,X){O.isScene!==!0&&(O=xe);let Y=ve.get(S),B=f.state.lights,se=f.state.shadowsArray,be=B.state.version,Te=K.getParameters(S,B.state,se,O,X),we=K.getProgramCacheKey(Te),De=Y.programs;Y.environment=S.isMeshStandardMaterial?O.environment:null,Y.fog=O.fog,Y.envMap=(S.isMeshStandardMaterial?pt:dt).get(S.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&S.envMap===null?O.environmentRotation:S.envMapRotation,De===void 0&&(S.addEventListener("dispose",te),De=new Map,Y.programs=De);let Be=De.get(we);if(Be!==void 0){if(Y.currentProgram===Be&&Y.lightsStateVersion===be)return hh(S,Te),Be}else Te.uniforms=K.getUniforms(S),S.onBeforeCompile(Te,y),Be=K.acquireProgram(Te,we),De.set(we,Be),Y.uniforms=Te.uniforms;let Pe=Y.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Pe.clippingPlanes=he.uniform),hh(S,Te),Y.needsLights=yf(S),Y.lightsStateVersion=be,Y.needsLights&&(Pe.ambientLightColor.value=B.state.ambient,Pe.lightProbe.value=B.state.probe,Pe.directionalLights.value=B.state.directional,Pe.directionalLightShadows.value=B.state.directionalShadow,Pe.spotLights.value=B.state.spot,Pe.spotLightShadows.value=B.state.spotShadow,Pe.rectAreaLights.value=B.state.rectArea,Pe.ltc_1.value=B.state.rectAreaLTC1,Pe.ltc_2.value=B.state.rectAreaLTC2,Pe.pointLights.value=B.state.point,Pe.pointLightShadows.value=B.state.pointShadow,Pe.hemisphereLights.value=B.state.hemi,Pe.directionalShadowMap.value=B.state.directionalShadowMap,Pe.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Pe.spotShadowMap.value=B.state.spotShadowMap,Pe.spotLightMatrix.value=B.state.spotLightMatrix,Pe.spotLightMap.value=B.state.spotLightMap,Pe.pointShadowMap.value=B.state.pointShadowMap,Pe.pointShadowMatrix.value=B.state.pointShadowMatrix),Y.currentProgram=Be,Y.uniformsList=null,Be}function lh(S){if(S.uniformsList===null){let O=S.currentProgram.getUniforms();S.uniformsList=Oa.seqWithValue(O.seq,S.uniforms)}return S.uniformsList}function hh(S,O){let X=ve.get(S);X.outputColorSpace=O.outputColorSpace,X.batching=O.batching,X.batchingColor=O.batchingColor,X.instancing=O.instancing,X.instancingColor=O.instancingColor,X.instancingMorph=O.instancingMorph,X.skinning=O.skinning,X.morphTargets=O.morphTargets,X.morphNormals=O.morphNormals,X.morphColors=O.morphColors,X.morphTargetsCount=O.morphTargetsCount,X.numClippingPlanes=O.numClippingPlanes,X.numIntersection=O.numClipIntersection,X.vertexAlphas=O.vertexAlphas,X.vertexTangents=O.vertexTangents,X.toneMapping=O.toneMapping}function gf(S,O,X,Y,B){O.isScene!==!0&&(O=xe),Le.resetTextureUnits();let se=O.fog,be=Y.isMeshStandardMaterial?O.environment:null,Te=U===null?y.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Hi,we=(Y.isMeshStandardMaterial?pt:dt).get(Y.envMap||be),De=Y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Be=!!X.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Pe=!!X.morphAttributes.position,qe=!!X.morphAttributes.normal,rt=!!X.morphAttributes.color,Mt=ti;Y.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Mt=y.toneMapping);let mt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ct=mt!==void 0?mt.length:0,ke=ve.get(Y),yt=f.state.lights;if(fe===!0&&(G===!0||S!==v)){let Vt=S===v&&Y.id===M;he.setState(Y,S,Vt)}let $e=!1;Y.version===ke.__version?(ke.needsLights&&ke.lightsStateVersion!==yt.state.version||ke.outputColorSpace!==Te||B.isBatchedMesh&&ke.batching===!1||!B.isBatchedMesh&&ke.batching===!0||B.isBatchedMesh&&ke.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&ke.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&ke.instancing===!1||!B.isInstancedMesh&&ke.instancing===!0||B.isSkinnedMesh&&ke.skinning===!1||!B.isSkinnedMesh&&ke.skinning===!0||B.isInstancedMesh&&ke.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&ke.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&ke.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&ke.instancingMorph===!1&&B.morphTexture!==null||ke.envMap!==we||Y.fog===!0&&ke.fog!==se||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==he.numPlanes||ke.numIntersection!==he.numIntersection)||ke.vertexAlphas!==De||ke.vertexTangents!==Be||ke.morphTargets!==Pe||ke.morphNormals!==qe||ke.morphColors!==rt||ke.toneMapping!==Mt||ke.morphTargetsCount!==ct)&&($e=!0):($e=!0,ke.__version=Y.version);let tn=ke.currentProgram;$e===!0&&(tn=qr(Y,O,B));let ta=!1,nn=!1,ja=!1,xt=tn.getUniforms(),hn=ke.uniforms;if(Ee.useProgram(tn.program)&&(ta=!0,nn=!0,ja=!0),Y.id!==M&&(M=Y.id,nn=!0),ta||v!==S){Ee.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),xt.setValue(P,"projectionMatrix",S.projectionMatrix),xt.setValue(P,"viewMatrix",S.matrixWorldInverse);let Yt=xt.map.cameraPosition;Yt!==void 0&&Yt.setValue(P,pe.setFromMatrixPosition(S.matrixWorld)),Ne.logarithmicDepthBuffer&&xt.setValue(P,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&xt.setValue(P,"isOrthographic",S.isOrthographicCamera===!0),v!==S&&(v=S,nn=!0,ja=!0)}if(B.isSkinnedMesh){xt.setOptional(P,B,"bindMatrix"),xt.setOptional(P,B,"bindMatrixInverse");let Vt=B.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),xt.setValue(P,"boneTexture",Vt.boneTexture,Le))}B.isBatchedMesh&&(xt.setOptional(P,B,"batchingTexture"),xt.setValue(P,"batchingTexture",B._matricesTexture,Le),xt.setOptional(P,B,"batchingIdTexture"),xt.setValue(P,"batchingIdTexture",B._indirectTexture,Le),xt.setOptional(P,B,"batchingColorTexture"),B._colorsTexture!==null&&xt.setValue(P,"batchingColorTexture",B._colorsTexture,Le));let dn=X.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&oe.update(B,X,tn),(nn||ke.receiveShadow!==B.receiveShadow)&&(ke.receiveShadow=B.receiveShadow,xt.setValue(P,"receiveShadow",B.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(hn.envMap.value=we,hn.flipEnvMap.value=we.isCubeTexture&&we.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&O.environment!==null&&(hn.envMapIntensity.value=O.environmentIntensity),nn&&(xt.setValue(P,"toneMappingExposure",y.toneMappingExposure),ke.needsLights&&bf(hn,ja),se&&Y.fog===!0&&ie.refreshFogUniforms(hn,se),ie.refreshMaterialUniforms(hn,Y,R,Q,f.state.transmissionRenderTarget[S.id]),Oa.upload(P,lh(ke),hn,Le)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Oa.upload(P,lh(ke),hn,Le),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&xt.setValue(P,"center",B.center),xt.setValue(P,"modelViewMatrix",B.modelViewMatrix),xt.setValue(P,"normalMatrix",B.normalMatrix),xt.setValue(P,"modelMatrix",B.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let Vt=Y.uniformsGroups;for(let Yt=0,ic=Vt.length;Yt<ic;Yt++){let Ai=Vt[Yt];Ge.update(Ai,tn),Ge.bind(Ai,tn)}}return tn}function bf(S,O){S.ambientLightColor.needsUpdate=O,S.lightProbe.needsUpdate=O,S.directionalLights.needsUpdate=O,S.directionalLightShadows.needsUpdate=O,S.pointLights.needsUpdate=O,S.pointLightShadows.needsUpdate=O,S.spotLights.needsUpdate=O,S.spotLightShadows.needsUpdate=O,S.rectAreaLights.needsUpdate=O,S.hemisphereLights.needsUpdate=O}function yf(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(S,O,X){let Y=ve.get(S);Y.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),ve.get(S.texture).__webglTexture=O,ve.get(S.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:X,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,O){let X=ve.get(S);X.__webglFramebuffer=O,X.__useDefaultFramebuffer=O===void 0};let xf=P.createFramebuffer();this.setRenderTarget=function(S,O=0,X=0){U=S,E=O,T=X;let Y=!0,B=null,se=!1,be=!1;if(S){let we=ve.get(S);if(we.__useDefaultFramebuffer!==void 0)Ee.bindFramebuffer(P.FRAMEBUFFER,null),Y=!1;else if(we.__webglFramebuffer===void 0)Le.setupRenderTarget(S);else if(we.__hasExternalTextures)Le.rebindTextures(S,ve.get(S.texture).__webglTexture,ve.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Pe=S.depthTexture;if(we.__boundDepthTexture!==Pe){if(Pe!==null&&ve.has(Pe)&&(S.width!==Pe.image.width||S.height!==Pe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Le.setupDepthRenderbuffer(S)}}let De=S.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(be=!0);let Be=ve.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Be[O])?B=Be[O][X]:B=Be[O],se=!0):S.samples>0&&Le.useMultisampledRTT(S)===!1?B=ve.get(S).__webglMultisampledFramebuffer:Array.isArray(Be)?B=Be[X]:B=Be,I.copy(S.viewport),N.copy(S.scissor),D=S.scissorTest}else I.copy(ne).multiplyScalar(R).floor(),N.copy(F).multiplyScalar(R).floor(),D=Z;if(X!==0&&(B=xf),Ee.bindFramebuffer(P.FRAMEBUFFER,B)&&Y&&Ee.drawBuffers(S,B),Ee.viewport(I),Ee.scissor(N),Ee.setScissorTest(D),se){let we=ve.get(S.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+O,we.__webglTexture,X)}else if(be){let we=O;for(let De=0;De<S.textures.length;De++){let Be=ve.get(S.textures[De]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+De,Be.__webglTexture,X,we)}}else if(S!==null&&X!==0){let we=ve.get(S.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,we.__webglTexture,X)}M=-1},this.readRenderTargetPixels=function(S,O,X,Y,B,se,be,Te=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=ve.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&be!==void 0&&(we=we[be]),we){Ee.bindFramebuffer(P.FRAMEBUFFER,we);try{let De=S.textures[Te],Be=De.format,Pe=De.type;if(!Ne.textureFormatReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ne.textureTypeReadable(Pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=S.width-Y&&X>=0&&X<=S.height-B&&(S.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Te),P.readPixels(O,X,Y,B,Re.convert(Be),Re.convert(Pe),se))}finally{let De=U!==null?ve.get(U).__webglFramebuffer:null;Ee.bindFramebuffer(P.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(S,O,X,Y,B,se,be,Te=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=ve.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&be!==void 0&&(we=we[be]),we)if(O>=0&&O<=S.width-Y&&X>=0&&X<=S.height-B){Ee.bindFramebuffer(P.FRAMEBUFFER,we);let De=S.textures[Te],Be=De.format,Pe=De.type;if(!Ne.textureFormatReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ne.textureTypeReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qe=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,qe),P.bufferData(P.PIXEL_PACK_BUFFER,se.byteLength,P.STREAM_READ),S.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Te),P.readPixels(O,X,Y,B,Re.convert(Be),Re.convert(Pe),0);let rt=U!==null?ve.get(U).__webglFramebuffer:null;Ee.bindFramebuffer(P.FRAMEBUFFER,rt);let Mt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await jd(P,Mt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,qe),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,se),P.deleteBuffer(qe),P.deleteSync(Mt),se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,O=null,X=0){let Y=Math.pow(2,-X),B=Math.floor(S.image.width*Y),se=Math.floor(S.image.height*Y),be=O!==null?O.x:0,Te=O!==null?O.y:0;Le.setTexture2D(S,0),P.copyTexSubImage2D(P.TEXTURE_2D,X,0,0,be,Te,B,se),Ee.unbindTexture()};let vf=P.createFramebuffer(),_f=P.createFramebuffer();this.copyTextureToTexture=function(S,O,X=null,Y=null,B=0,se=null){se===null&&(B!==0?(wa("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),se=B,B=0):se=0);let be,Te,we,De,Be,Pe,qe,rt,Mt,mt=S.isCompressedTexture?S.mipmaps[se]:S.image;if(X!==null)be=X.max.x-X.min.x,Te=X.max.y-X.min.y,we=X.isBox3?X.max.z-X.min.z:1,De=X.min.x,Be=X.min.y,Pe=X.isBox3?X.min.z:0;else{let dn=Math.pow(2,-B);be=Math.floor(mt.width*dn),Te=Math.floor(mt.height*dn),S.isDataArrayTexture?we=mt.depth:S.isData3DTexture?we=Math.floor(mt.depth*dn):we=1,De=0,Be=0,Pe=0}Y!==null?(qe=Y.x,rt=Y.y,Mt=Y.z):(qe=0,rt=0,Mt=0);let ct=Re.convert(O.format),ke=Re.convert(O.type),yt;O.isData3DTexture?(Le.setTexture3D(O,0),yt=P.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Le.setTexture2DArray(O,0),yt=P.TEXTURE_2D_ARRAY):(Le.setTexture2D(O,0),yt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,O.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,O.unpackAlignment);let $e=P.getParameter(P.UNPACK_ROW_LENGTH),tn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),ta=P.getParameter(P.UNPACK_SKIP_PIXELS),nn=P.getParameter(P.UNPACK_SKIP_ROWS),ja=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,mt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,mt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,De),P.pixelStorei(P.UNPACK_SKIP_ROWS,Be),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Pe);let xt=S.isDataArrayTexture||S.isData3DTexture,hn=O.isDataArrayTexture||O.isData3DTexture;if(S.isDepthTexture){let dn=ve.get(S),Vt=ve.get(O),Yt=ve.get(dn.__renderTarget),ic=ve.get(Vt.__renderTarget);Ee.bindFramebuffer(P.READ_FRAMEBUFFER,Yt.__webglFramebuffer),Ee.bindFramebuffer(P.DRAW_FRAMEBUFFER,ic.__webglFramebuffer);for(let Ai=0;Ai<we;Ai++)xt&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ve.get(S).__webglTexture,B,Pe+Ai),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ve.get(O).__webglTexture,se,Mt+Ai)),P.blitFramebuffer(De,Be,be,Te,qe,rt,be,Te,P.DEPTH_BUFFER_BIT,P.NEAREST);Ee.bindFramebuffer(P.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(B!==0||S.isRenderTargetTexture||ve.has(S)){let dn=ve.get(S),Vt=ve.get(O);Ee.bindFramebuffer(P.READ_FRAMEBUFFER,vf),Ee.bindFramebuffer(P.DRAW_FRAMEBUFFER,_f);for(let Yt=0;Yt<we;Yt++)xt?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,dn.__webglTexture,B,Pe+Yt):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,dn.__webglTexture,B),hn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Vt.__webglTexture,se,Mt+Yt):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Vt.__webglTexture,se),B!==0?P.blitFramebuffer(De,Be,be,Te,qe,rt,be,Te,P.COLOR_BUFFER_BIT,P.NEAREST):hn?P.copyTexSubImage3D(yt,se,qe,rt,Mt+Yt,De,Be,be,Te):P.copyTexSubImage2D(yt,se,qe,rt,De,Be,be,Te);Ee.bindFramebuffer(P.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else hn?S.isDataTexture||S.isData3DTexture?P.texSubImage3D(yt,se,qe,rt,Mt,be,Te,we,ct,ke,mt.data):O.isCompressedArrayTexture?P.compressedTexSubImage3D(yt,se,qe,rt,Mt,be,Te,we,ct,mt.data):P.texSubImage3D(yt,se,qe,rt,Mt,be,Te,we,ct,ke,mt):S.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,se,qe,rt,be,Te,ct,ke,mt.data):S.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,se,qe,rt,mt.width,mt.height,ct,mt.data):P.texSubImage2D(P.TEXTURE_2D,se,qe,rt,be,Te,ct,ke,mt);P.pixelStorei(P.UNPACK_ROW_LENGTH,$e),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,tn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,ta),P.pixelStorei(P.UNPACK_SKIP_ROWS,nn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,ja),se===0&&O.generateMipmaps&&P.generateMipmap(yt),Ee.unbindTexture()},this.initRenderTarget=function(S){ve.get(S).__webglFramebuffer===void 0&&Le.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Le.setTextureCube(S,0):S.isData3DTexture?Le.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Le.setTexture2DArray(S,0):Le.setTexture2D(S,0),Ee.unbindTexture()},this.resetState=function(){E=0,T=0,U=null,Ee.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ze._getUnpackColorSpace()}};var Gl={u:.9165,v:.2215},q0={day:{sun:[3,2.78,2.42],up:[.6,.74,1.02],down:[.4,.4,.34],fog:[90,1100],most:.93,gain:1},sunset:{sun:[3.15,2.12,1.42],up:[.92,.7,.68],down:[.5,.36,.32],fog:[70,900],most:.95,gain:1},night:{sun:[.86,1.02,1.62],up:[.24,.31,.6],down:[.13,.15,.27],fog:[55,700],most:.94,gain:1}},Y0=i=>{let e=(Gl.u-.5)*2*Math.PI+i,t=(.5-Gl.v)*Math.PI*.74;return[Math.sin(e)*Math.cos(t),Math.sin(t),-Math.cos(e)*Math.cos(t)]},Su=-Math.PI*.75-(Gl.u-.5)*2*Math.PI,J0=`
uniform vec3 sunDir, sunCol, upCol, downCol, eye, ember; uniform float turn, fogA, fogB, fogMost, gain; uniform sampler2D sky, wideMap; uniform mat4 wideM; uniform vec4 shadeK;
vec2 skyUv(vec3 d) { return vec2(fract((atan(d.x, -d.z) - turn) / 6.2831853 + .5), .5 - asin(clamp(d.y, -1., 1.)) / 3.14159265); }
vec3 lin(vec3 c) { return c * (c * (c * .305306011 + .682171111) + .012522878); }
vec3 srgb(vec3 c) { return mix(12.92 * c, 1.055 * pow(max(c, 0.), vec3(1. / 2.4)) - .055, step(.0031308, c)); }
vec3 skyAt(vec3 d) { return lin(textureLod(sky, skyUv(d), 0.).rgb); }
// the haze takes the color the sky has just above the horizon in that direction, so land and sky meet without a line
uniform vec4 airCol; // a place's own air: color, and how much of it
vec3 haze(vec3 d) { vec3 q = normalize(vec3(d.x, 0., d.z) + 1e-5); q.y = .045; return mix(lin(textureLod(sky, skyUv(normalize(q)), 5.).rgb), airCol.rgb, airCol.a); }
float tap(sampler2D m, vec3 p, float r, float bias) { float s = 0.; vec2 t = r / vec2(textureSize(m, 0)); float a = fract(sin(dot(floor(gl_FragCoord.xy), vec2(12.9898, 78.233))) * 43758.5453) * 6.2831853; mat2 R = mat2(cos(a), sin(a), -sin(a), cos(a)); for (int i = 0; i < 12; i++) { float f = (float(i) + .5) / 12.; vec2 o = R * vec2(cos(float(i) * 2.39996), sin(float(i) * 2.39996)) * sqrt(f) * t; s += step(p.z - bias, texture(m, p.xy + o).r); } return s / 12.; }
float shadow(vec3 w, vec3 n) { vec4 b = wideM * vec4(w + n * .12, 1.); vec3 q = b.xyz / b.w * .5 + .5; float e = max(abs(q.x - .5), abs(q.y - .5)); return e < .5 ? mix(tap(wideMap, q, shadeK.y, shadeK.w), 1., smoothstep(.44, .5, e)) : 1.; }
vec3 around(vec3 n) { return mix(downCol, upCol, n.y * .5 + .5) + ember * max(0., .35 - n.y * .65); }
vec3 air(vec3 c, vec3 w) { vec3 v = w - eye; float d = length(v), f = (1. - exp(-max(0., d - fogA * .25) / fogB * 1.7)) * fogMost; return mix(c, haze(v), f); }
float share(vec3 all, vec3 sun, vec3 w) { float f = (1. - exp(-max(0., length(w - eye) - fogA * .25) / fogB * 1.7)) * fogMost; return clamp(dot(sun, vec3(.33)) / max(dot(all, vec3(.33)), 1e-4), 0., 1.) * (1. - f); }
// bright parts are rolled off gently, the middle stays as it is
vec3 film(vec3 c) { c *= gain; vec3 x = max(c - .62, 0.); return srgb(min(c, .62) + .38 * (1. - exp(-x / .38))); }
`,Z0="vec4 hard(sampler2D m, vec2 t) { vec2 S = vec2(textureSize(m, 0)), p = t * S, a = dFdx(p), b = dFdy(p), w = max(abs(a) + abs(b), vec2(1e-5)), s = floor(p + .5); vec2 q = max(w.x, w.y) < 1. ? s + clamp((p - s) / w, -.5, .5) : p; return textureGrad(m, q / S, a / S, b / S); }",b1=Math.PI/180,Eu=`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
`,$0=`out vec4 gl;
`,Vu=`float h2(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h2(i), h2(i + vec2(1., 0.)), f.x), mix(h2(i + vec2(0., 1.)), h2(i + 1.), f.x), f.y); }
`,Zi="out vec2 t; void main() { t = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2.; gl_Position = vec4(t * 2. - 1., .99999, 1.); }",Tu="in vec2 t; uniform mat4 inv; void main() { vec4 p = inv * vec4(t * 2. - 1., 1., 1.); vec3 q = normalize(p.xyz / p.w - eye); gl = vec4(srgb(mix(haze(q), skyAt(q), smoothstep(.0, .05, q.y))), 0.); }",Au="layout(location=0) in vec3 pos; layout(location=1) in vec3 nor; layout(location=2) in vec4 cov; uniform mat4 cam; out vec3 w, n; out vec4 c; void main() { w = pos; n = nor; c = cov; gl_Position = cam * vec4(pos, 1.); }",Cu=`in vec3 w, n; in vec4 c; uniform sampler2D base, path, second, rock; uniform vec3 tint, snowCol, strataA, strataB; uniform float strata; ${Vu}
void main() {
  const float K = 10.24; float far = length(w - eye); vec2 px = floor(w.xz * 25.) / 25.; vec3 N = normalize(n);
  float e = (vn(px * 1.7) * .5 + vn(px * 5.3) * .3 + vn(px * 14.) * .2 - .5) * mix(1.1, .5, smoothstep(20., 120., far)), soft = .02 + far * .0016;
  vec2 t = w.xz / K, t2 = mat2(.8, .6, -.6, .8) * w.xz / (K * 5.3);
  #define SOIL(m) lin(hard(m, t).rgb) * mix(vec3(1.), lin(texture(m, t2).rgb) / max(lin(textureLod(m, t2, 9.).rgb), .004), smoothstep(8., 60., far) * .8)
  vec3 a = SOIL(base); if (c.y > .01) a = mix(a, SOIL(second), smoothstep(.5 - soft, .5 + soft, c.y + e)); if (c.x > .01) a = mix(a, SOIL(path), smoothstep(.5 - soft, .5 + soft, c.x + e));
  if (c.z > .01) { vec3 b = abs(N); vec2 q = b.x > b.z ? w.zy : w.xy; vec3 k = lin(texture(rock, q / vec2(K * 3.1, K * 2.1)).rgb) * .6 + lin(texture(rock, q / vec2(K * 14., K * 9.)).rgb) * .4; k *= .72 + .5 * vn(q * vec2(.11, .5)); if (strata > .5) { float y = w.y + vn(w.xz * .03) * 5., v = vn(vec2(y * .55, 3.)) * .6 + vn(vec2(y * 1.7, 9.)) * .4; k *= mix(strataA, strataB, smoothstep(.3, .7, v)); } a = mix(a, k, smoothstep(.5 - soft * 2., .5 + soft * 2., c.z + e * .7)); }
  if (c.w > .01) a = mix(a, snowCol, smoothstep(.5 - soft * 2., .5 + soft * 2., c.w + e * .8));
  a *= tint * (.86 + .28 * vn(w.xz * .045)); vec3 S = sunCol * max(0., dot(N, sunDir)) * shadow(w, N), L = around(N) + S; gl = vec4(film(air(a * L * .62, w)), share(L, S, w));
}`,Iu="layout(location=0) in vec3 pos; uniform mat4 cam; out vec3 w; void main() { w = pos; gl_Position = cam * vec4(pos, 1.); }",Ru=`in vec3 w; uniform float time, lava; uniform vec3 deep; ${Vu}
void main() { vec3 v = normalize(w - eye); float d = length(w - eye); if (lava > .5) { vec2 p = floor(w.xz * 6.) / 6. * .55 + vec2(time * .02, 0.); p += vn(p * .7) * 1.3; vec2 i = floor(p), f = fract(p); float a = 9., b = 9.; for (int y = -1; y < 2; y++) for (int x = -1; x < 2; x++) { vec2 o = vec2(x, y), q = o + vec2(h2(i + o), h2(i + o + 57.)) - f; float r = dot(q, q); if (r < a) { b = a; a = r; } else if (r < b) b = r; } float k = sqrt(b) - sqrt(a), far = smoothstep(30., 130., d); vec3 hot = mix(vec3(2.6, 1.05, .16), vec3(1.7, .30, .03), smoothstep(.0, .3, k)), c = mix(hot, vec3(.10, .035, .025), smoothstep(.12, .5, k) * mix(1., .55, far)); gl = vec4(film(mix(c, haze(v), clamp(d / fogB * .7, 0., .8))), 0.); return; }
  float s = min(1., 26. / d); vec2 p = w.xz * .35 + time * vec2(.05, .03); vec3 n = normalize(vec3((vn(p * 2.) + vn(p * 5.1 + 7.) * .5 - .75) * .16 * s, 1., (vn(p * 2. + 31.) + vn(p * 5.1 + 13.) * .5 - .75) * .16 * s)); vec3 r = reflect(v, n); r.y = abs(r.y) + .015; r = normalize(r); float fr = .04 + .96 * pow(1. - max(0., dot(-v, n)), 5.); vec3 k = lin(textureLod(sky, skyUv(r), 2.).rgb); vec3 c = mix(deep * (upCol + sunCol * .3), k * .86, clamp(fr * .72 + .1, 0., 1.) * (.86 + .28 * vn(p * vec2(.35, 1.6)))); vec3 hv = normalize(sunDir - v); c += sunCol * pow(max(0., dot(n, hv)), 420.) * .5; gl = vec4(film(air(c, w)), 0.); }`,Nr=`layout(location=0) in vec3 pos; layout(location=1) in vec3 nor; layout(location=2) in vec2 uv; layout(location=3) in vec4 at; layout(location=4) in vec3 turnTone; uniform mat4 cam; out vec3 w, n; out vec2 t; out float k;
vec3 spin(vec3 v) { float c = turnTone.x, s = turnTone.y; return vec3(c * v.x + s * v.z, v.y, c * v.z - s * v.x); }
void main() { w = spin(pos) * at.w + at.xyz; n = spin(nor); t = uv; k = turnTone.z; gl_Position = cam * vec4(w, 1.); }`,Hl=i=>`in vec3 w, n; in vec2 t; in float k; uniform sampler2D map; uniform float glow, soft; uniform vec2 leaf; void main() { vec4 c = soft > .5 ? texture(map, t) : hard(map, t); float far = length(w - eye); if (far < .45) discard; ${i?"if (c.a < mix(.5, .28, smoothstep(12., 60., far))) discard;":""} vec3 N = normalize(n);
  ${i?"float l = dot(N, sunDir); l = l < 0. ? -l * .28 : l; l = mix(l, .55, .35);":"if (!gl_FrontFacing) N = -N; float l = max(0., dot(N, sunDir));"} vec3 a = lin(c.rgb) * k${i?" * leaf.x":""}; vec3 S = sunCol * l * ${i?"mix(shadow(w, N), 1., leaf.y)":"shadow(w, N)"}, L = around(N) + S; float heat = a.r - a.b, hot = glow > 10. ? smoothstep(.62, .84, heat) : smoothstep(.34, .62, heat); if (glow > 5.) a = mix(mix(a, vec3(.030, .024, .022) + a * .16, smoothstep(.03, .16, heat)), a, hot); gl = vec4(film(air(a * L * .62 + a * (glow > 5. ? hot * 3.2 : 0.) + (glow < 5. ? a * a * glow : vec3(0.)), w)), share(L, S, w)); }`,Uu="in vec3 w, n; in vec2 t; in float k; uniform sampler2D map; out vec4 gl; void main() { if (texture(map, t).a < .5) discard; gl = vec4(1.); }",Pu="layout(location=0) in vec3 pos; layout(location=1) in vec3 nor; layout(location=2) in vec2 uv; uniform vec2 size; out vec2 t; out vec3 n; void main() { t = uv; n = nor; gl_Position = vec4(pos.x / size.x * 2., pos.y / size.y * 2. - 1., -pos.z / 50., 1.); }",Nu="in vec2 t; in vec3 n; uniform sampler2D map; out vec4 gl; void main() { vec4 c = texture(map, t); if (c.a < .4) discard; gl = vec4(c.rgb * (.82 + .25 * normalize(n).y), 1.); }",ku="layout(location=0) in vec2 pos; layout(location=3) in vec4 at; layout(location=4) in vec3 size; uniform mat4 cam; uniform float many; uniform vec3 eye; out vec2 t; out vec3 w; out float k, y; void main() { vec2 v = normalize(eye.xz - at.xz); vec3 side = vec3(v.y, 0., -v.x); w = at.xyz + side * pos.x * size.x + vec3(0., pos.y * size.y, 0.); t = vec2((at.w + clamp(pos.x + .5, .004, .996)) / many, pos.y); y = pos.y; k = size.z; gl_Position = cam * vec4(w, 1.); }",Lu="in vec2 t; in vec3 w; in float k, y; uniform sampler2D map; uniform vec2 leaf; void main() { vec4 c = texture(map, t); if (c.a < .35) discard; vec3 a = lin(c.rgb / max(c.a, .01)) * k * leaf.x; vec3 v = normalize(eye - w); float l = .28 + .5 * max(0., dot(normalize(v + vec3(0., .5, 0.)), sunDir)); vec3 L = around(vec3(0., .3, 0.)) * mix(.55, 1.05, y) + sunCol * l * mix(.5, 1., y); gl = vec4(film(air(a * L * .62, w)), 0.); }",Du="layout(location=0) in vec3 pos; layout(location=1) in vec2 uv; layout(location=3) in vec4 at; layout(location=4) in vec4 size; layout(location=5) in vec3 up; uniform mat4 cam; out vec3 w, n; out vec2 t; out float k, y; void main() { float c = cos(at.w), s = sin(at.w); vec3 p = vec3((pos.x * c + pos.z * s) * size.x, pos.y * size.y, (pos.z * c - pos.x * s) * size.x); w = at.xyz + p; n = up; t = vec2((size.z + clamp(uv.x, .01, .99)) / 8., uv.y); k = size.w; y = pos.y; gl_Position = cam * vec4(w, 1.); }",Fu="in vec3 w, n; in vec2 t; in float k, y; uniform sampler2D map; void main() { vec4 c = hard(map, t); if (c.a < .4 || length(w - eye) < .45) discard; vec3 a = lin(c.rgb) * k; vec3 S = sunCol * max(.25, dot(n, sunDir)) * shadow(w, vec3(0., 1., 0.)) * mix(.6, 1.05, y), L = around(vec3(0., .8, 0.)) * mix(.7, 1., y) + S; gl = vec4(film(air(a * L * .62, w)), share(L, S, w)); }",Ou=`layout(location=0) in vec3 pos; layout(location=2) in vec2 uv; layout(location=3) in uvec4 jo; layout(location=4) in vec4 we; uniform sampler2D bones; uniform mat4 cam; out vec2 t;
mat4 bone(uint i) { int y = int(i); return transpose(mat4(texelFetch(bones, ivec2(0, y), 0), texelFetch(bones, ivec2(1, y), 0), texelFetch(bones, ivec2(2, y), 0), vec4(0., 0., 0., 1.))); }
void main() { mat4 m = bone(jo.x) * we.x + bone(jo.y) * we.y + bone(jo.z) * we.z + bone(jo.w) * we.w; t = uv; gl_Position = cam * (m * vec4(pos, 1.)); }`,Bu="in vec2 t; uniform sampler2D map; uniform float cut; out vec4 gl; void main() { if (cut > 0. && texture(map, t).a < cut) discard; gl = vec4(1.); }",zu=`in vec2 t; uniform sampler2D pic, deep, nearMap; uniform mat4 inv, nearM; uniform vec3 feet[5], look; uniform float amount, big, sunK, blur; out vec4 gl;
vec3 lin(vec3 c) { return c * (c * (c * .305306011 + .682171111) + .012522878); } vec3 srgb(vec3 c) { return mix(12.92 * c, 1.055 * pow(max(c, 0.), vec3(1. / 2.4)) - .055, step(.0031308, c)); }
void main() { vec4 c = texture(pic, t); float d = texture(deep, t).r; gl_FragDepth = d; if (d < 1.) { vec4 q = inv * vec4(vec3(t, d) * 2. - 1., 1.); vec3 w = q.xyz / q.w; if (dot(w.xz - look.xy, w.xz - look.xy) < 40.) {
  vec4 a = nearM * vec4(w, 1.); vec3 p = a.xyz / a.w * .5 + .5; float s = 0.; if (max(abs(p.x - .5), abs(p.y - .5)) < .495 && p.z < 1.) { vec2 r = blur / vec2(textureSize(nearMap, 0)); float z = fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(.06711056, .00583715)))) * 6.2831853; mat2 R = mat2(cos(z), sin(z), -sin(z), cos(z)); for (int i = 0; i < 16; i++) { vec2 o = R * vec2(cos(float(i) * 2.39996), sin(float(i) * 2.39996)) * sqrt((float(i) + .5) / 16.); s += step(texture(nearMap, p.xy + o * r).r, p.z - .0012); } s /= 16.; }
  float o = 0., r = length(w.xz); for (int i = 0; i < 5; i++) { float h = max(feet[i].y, 0.), R = (i == 2 ? .34 : i == 3 ? .27 : .13) * big + (i == 2 ? 0. : h * .25), e = length(w.xz - feet[i].xz) / R; o = max(o, exp(-e * e) * (i == 2 ? .26 + .2 * exp(-h * 5.) : i > 2 ? .46 * exp(-h * 5.) : .62 * exp(-h * 9.))); }
  c.rgb = srgb(lin(c.rgb) * (1. - s * c.a * sunK) * (1. - o * smoothstep(.45, .0, w.y))); } } gl = vec4(c.rgb, amount); }`,Vl="in vec2 t; uniform sampler2D pic; uniform float amount; out vec4 gl; void main() { gl = vec4(texture(pic, t).rgb, amount); }",K0=(i,e)=>{let t=new Float32Array(16);for(let n=0;n<4;n++)for(let a=0;a<4;a++)t[n*4+a]=i[a]*e[n*4]+i[a+4]*e[n*4+1]+i[a+8]*e[n*4+2]+i[a+12]*e[n*4+3];return t};function Hu(i){let e=new Float64Array(16),[t,n,a,r,s,o,l,c,h,d,u,p,g,x,m,f]=i,b=t*o-n*s,w=t*l-a*s,y=t*c-r*s,A=n*l-a*o,E=n*c-r*o,T=a*c-r*l,U=h*x-d*g,M=h*m-u*g,v=h*f-p*g,I=d*m-u*x,N=d*f-p*x,D=u*f-p*m,z=1/(b*D-w*N+y*I+A*v-E*M+T*U);return e.set([o*D-l*N+c*I,a*N-n*D-r*I,x*T-m*E+f*A,u*E-d*T-p*A,l*v-s*D-c*M,t*D-a*v+r*M,m*y-g*T-f*w,h*T-u*y+p*w,s*N-o*v+c*U,n*v-t*N-r*U,g*E-x*y+f*b,d*y-h*E-p*b,o*M-s*I-l*U,t*I-n*M+a*U,x*w-g*A-m*b,h*A-d*w+u*b].map(k=>k*z)),e}var Ho=(i,e,t,n,a)=>{let r=d=>{let u=Math.hypot(...d);return d.map(p=>p/u)},s=e,o=r([e[2],0,-e[0]]),l=[s[1]*o[2]-s[2]*o[1],s[2]*o[0]-s[0]*o[2],s[0]*o[1]-s[1]*o[0]],c=i.map((d,u)=>d+e[u]*t),h=d=>-(d[0]*c[0]+d[1]*c[1]+d[2]*c[2]);return K0([1/n,0,0,0,0,1/n,0,0,0,0,-2/a,0,0,0,-1,1],[o[0],l[0],s[0],0,o[1],l[1],s[1],0,o[2],l[2],s[2],0,h(o),h(l),h(s),1])},Gu=class{constructor(i,{small:e=!1}={}){this.V=i,this.small=e,this.skies={},this.k=0,this.land=null,this.init()}init(){let i=this.g=this.V.g;this.P={};let e=t=>{let n=i.createTexture(),a=i.createFramebuffer();return this.tex(n,()=>i.texImage2D(i.TEXTURE_2D,0,i.DEPTH_COMPONENT24,t,t,0,i.DEPTH_COMPONENT,i.UNSIGNED_INT,null),{near:1,plain:1}),i.bindFramebuffer(i.FRAMEBUFFER,a),i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,n,0),i.drawBuffers([i.NONE]),i.readBuffer(i.NONE),{t:n,f:a,n:t}};this.nearT=e(this.small?768:1280),this.wideT=e(this.small?2048:4096),this.none=i.createVertexArray(),this.pics=null,i.bindFramebuffer(i.FRAMEBUFFER,null),this.back()}prog(i,e,t,n){let a=this.g;return this.P[i]||=(()=>{let r=a.createProgram();for(let[s,o]of[[a.VERTEX_SHADER,Eu+e],[a.FRAGMENT_SHADER,Eu+(n?"":$0+J0+Z0)+t]]){let l=a.createShader(s);a.shaderSource(l,o),a.compileShader(l),a.attachShader(r,l),a.deleteShader(l)}return a.linkProgram(r),{p:r,u:null}})()}use(i){let e=this.g;if(!i.u){if(!e.getProgramParameter(i.p,e.LINK_STATUS)&&!e.isContextLost())throw new Error(e.getAttachedShaders(i.p).map(t=>e.getShaderInfoLog(t)).join(`
`)+e.getProgramInfoLog(i.p));i.u={};for(let t=0,n=e.getProgramParameter(i.p,e.ACTIVE_UNIFORMS);t<n;t++){let a=e.getActiveUniform(i.p,t).name;i.u[a.replace("[0]","")]=e.getUniformLocation(i.p,a)}}return e.useProgram(i.p),i.u}tex(i,e,t={}){let n=this.g;n.activeTexture(n.TEXTURE15),n.bindTexture(n.TEXTURE_2D,i),e();let a=t.repeat?n.REPEAT:n.CLAMP_TO_EDGE;return n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,t.wide?n.REPEAT:a),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,a),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,t.near?n.NEAREST:n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,t.plain?t.near?n.NEAREST:n.LINEAR:n.LINEAR_MIPMAP_LINEAR),t.plain||(n.generateMipmap(n.TEXTURE_2D),this.V.fine&&n.texParameteri(n.TEXTURE_2D,this.V.fine.TEXTURE_MAX_ANISOTROPY_EXT,this.small?4:8)),i}img(i,e){let t=this.g;return this.tex(t.createTexture(),()=>t.texImage2D(t.TEXTURE_2D,0,t.RGBA8,t.RGBA,t.UNSIGNED_BYTE,i),e)}mesh(i,e){let t=this.g,n=t.createVertexArray(),a=[],r=(s,o)=>{let l=t.createBuffer();a.push(l),t.bindBuffer(o,l),t.bufferData(o,s,t.STATIC_DRAW)};t.bindVertexArray(n);for(let[s,o,l,c]of i){if(s==="copies"){r(o,t.ARRAY_BUFFER),t.enableVertexAttribArray(3),t.vertexAttribPointer(3,4,t.FLOAT,!1,28,0),t.vertexAttribDivisor(3,1),t.enableVertexAttribArray(4),t.vertexAttribPointer(4,3,t.FLOAT,!1,28,16),t.vertexAttribDivisor(4,1);continue}r(o,t.ARRAY_BUFFER),t.enableVertexAttribArray(s),t.vertexAttribPointer(s,l,t.FLOAT,!1,0,0),c&&t.vertexAttribDivisor(s,1)}return r(e,t.ELEMENT_ARRAY_BUFFER),t.bindVertexArray(null),{v:n,bufs:a,n:e.length,type:e instanceof Uint32Array?t.UNSIGNED_INT:t.UNSIGNED_SHORT}}back(){let i=this.g;i.activeTexture(i.TEXTURE3),i.bindTexture(i.TEXTURE_2D,this.V.bones),i.activeTexture(i.TEXTURE0),i.bindVertexArray(null),i.disable(i.CULL_FACE),i.disable(i.BLEND),i.enable(i.DEPTH_TEST),i.depthFunc(i.LESS),i.depthMask(!0)}sky(i,e){this.skies[i]||=this.img(e,{wide:1})}load(i,e,t){let n=this.g,a={W:e,sky:t,top:i.top,tex:[],meshes:[],models:[],id:i.world+i.seed},r=l=>(a.tex.push(l),l),s=l=>(a.meshes.push(l),l);if(a.ground=s(this.mesh([[0,i.ground.pos,3],[1,i.ground.nrm,3],[2,i.ground.cov,4]],i.ground.idx)),a.tiles=Object.fromEntries(Object.entries(i.tiles).map(([l,c])=>[l,r(this.img(c,{repeat:1}))])),i.water){let{y:l,R:c}=i.water;a.water={...i.water,m:s(this.mesh([[0,new Float32Array([-c,l,c,c,l,c,c,l,-c,-c,l,-c]),3]],new Uint16Array([0,1,2,0,2,3])))}}let o={};for(let l of i.models)if(o[l.key]=r(this.img(l.img)),l.n)for(let c of l.prims)a.models.push({cut:c.cut,map:o[l.key],n:l.n,soft:l.big?1:0,glow:/^gems/.test(l.key)?1.5:e.ember&&l.rock?/rocks|crag|cliff/.test(l.key)?12:9:0,m:s(this.mesh([[0,c.pos,3],[1,c.nrm,3],[2,c.uv,2],["copies",l.at]],c.idx))});if(i.far&&this.woods(a,i,o,r,s),i.tufts){let l=i.tufts;a.grass={n:l.n,map:r(this.tex(n.createTexture(),()=>n.texImage2D(n.TEXTURE_2D,0,n.RGBA8,l.sheet.w,l.sheet.h,0,n.RGBA,n.UNSIGNED_BYTE,l.sheet.px))),m:s(this.mesh([[0,new Float32Array([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0,0,0,-.5,0,0,.5,0,1,.5,0,1,-.5]),3],[1,new Float32Array([0,1,1,1,1,0,0,0,0,1,1,1,1,0,0,0]),2],[3,l.at,4,1],[4,l.size,4,1],[5,l.up,3,1]],new Uint16Array([0,1,2,0,2,3,4,5,6,4,6,7])))}}return a.sun=Y0(Su),a.wide=Ho([0,0,-10],a.sun,200,78,420),this.shade(a),this.back(),n.bindFramebuffer(n.FRAMEBUFFER,null),a}free(i){let e=this.g;i.tex.forEach(t=>e.deleteTexture(t));for(let t of i.meshes)t.bufs.forEach(n=>e.deleteBuffer(n)),e.deleteVertexArray(t.v)}woods(i,e,t,n,a){let r=this.g,{keys:s,n:o,at:l,size:c}=e.far,h=256,d=h*s.length,u=n(r.createTexture()),p=r.createFramebuffer(),g=r.createRenderbuffer();r.activeTexture(r.TEXTURE15),r.bindTexture(r.TEXTURE_2D,u),r.texImage2D(r.TEXTURE_2D,0,r.RGBA8,d,h,0,r.RGBA,r.UNSIGNED_BYTE,null),r.bindRenderbuffer(r.RENDERBUFFER,g),r.renderbufferStorage(r.RENDERBUFFER,r.DEPTH_COMPONENT24,d,h),r.bindFramebuffer(r.FRAMEBUFFER,p),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,u,0),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.RENDERBUFFER,g),r.clearColor(0,0,0,0),r.viewport(0,0,d,h),r.disable(r.BLEND),r.disable(r.CULL_FACE),r.enable(r.DEPTH_TEST),r.depthMask(!0),r.clear(r.COLOR_BUFFER_BIT|r.DEPTH_BUFFER_BIT);let x=this.use(this.prog("snap",Pu,Nu,1));r.uniform1i(x.map,14),s.forEach((m,f)=>{let b=e.models.find(y=>y.key===m),w=b.high;r.viewport(f*h,0,h,h),r.uniform2f(x.size,Math.max(b.r*2,w*.3),w),r.activeTexture(r.TEXTURE14),r.bindTexture(r.TEXTURE_2D,t[m]);for(let y of b.prims){let A=this.mesh([[0,y.pos,3],[1,y.nrm,3],[2,y.uv,2]],y.idx);r.bindVertexArray(A.v),r.drawElements(r.TRIANGLES,A.n,A.type,0),A.bufs.forEach(E=>r.deleteBuffer(E)),r.deleteVertexArray(A.v)}}),this.tex(u,()=>{}),r.deleteFramebuffer(p),r.deleteRenderbuffer(g),i.far={n:o,map:u,many:s.length,m:a(this.mesh([[0,new Float32Array([-.5,0,.5,0,.5,1,-.5,1]),2],[3,l,4,1],[4,c,3,1]],new Uint16Array([0,1,2,0,2,3])))}}copies(i,e){let t=this.g;t.bindVertexArray(i.v),t.drawElementsInstanced(t.TRIANGLES,i.n,i.type,0,e)}shade(i){let e=this.g,t=this.wideT;e.bindFramebuffer(e.FRAMEBUFFER,t.f),e.viewport(0,0,t.n,t.n),e.enable(e.DEPTH_TEST),e.depthFunc(e.LESS),e.depthMask(!0),e.disable(e.CULL_FACE),e.disable(e.BLEND),e.clear(e.DEPTH_BUFFER_BIT);let n=this.use(this.prog("shade",Nr,Uu,1));e.uniformMatrix4fv(n.cam,!1,i.wide),e.uniform1i(n.map,14),e.activeTexture(e.TEXTURE14);for(let a of i.models)e.bindTexture(e.TEXTURE_2D,a.map),this.copies(a.m,a.n);this.shaded=i}light(i,e,t,n){let a=this.g,r=q0[e.sky],s=e.W;a.uniformMatrix4fv(i.cam,!1,t),a.uniform3fv(i.eye,n),a.uniform3fv(i.sunDir,e.sun),a.uniform3fv(i.sunCol,r.sun);let o=s.soft||1;a.uniform3fv(i.upCol,r.up.map(c=>c*o)),a.uniform3fv(i.downCol,r.down.map(c=>c*o)),a.uniform1f(i.turn,Su);let l=s.fog||r.fog;a.uniform1f(i.fogA,l[0]),a.uniform1f(i.fogB,l[1]),a.uniform1f(i.fogMost,l[2]??r.most),a.uniform1f(i.gain,s.gain??r.gain),a.uniform4fv(i.airCol,s.air||[0,0,0,0]),a.uniform3fv(i.ember,s.ember?[.95,.3,.08]:s.glow?[.16,.1,.34]:[0,0,0]),a.uniformMatrix4fv(i.wideM,!1,e.wide),a.uniform4f(i.shadeK,3.2,2.2*this.wideT.n/4096,.0012,8e-4*4096/this.wideT.n),a.uniform1i(i.sky,13),a.uniform1i(i.wideMap,12),a.uniform1i(i.map,14)}paint(i,e,t,n,a){let r=this.g,s=this.V.samples>1?Math.min(4,r.getParameter(r.MAX_SAMPLES)):0,o=this.pics;if(!o||o.w!==e||o.h!==t){o&&([o.c,o.d,o.o].forEach(p=>r.deleteTexture(p)),[o.f,o.fo,o.m].forEach(p=>p&&r.deleteFramebuffer(p)),[o.mc,o.md].forEach(p=>p&&r.deleteRenderbuffer(p)),this.old=null),o=this.pics={w:e,h:t,c:r.createTexture(),d:r.createTexture(),o:r.createTexture(),f:r.createFramebuffer(),fo:r.createFramebuffer()};for(let p of[o.c,o.o])this.tex(p,()=>r.texImage2D(r.TEXTURE_2D,0,r.RGBA8,e,t,0,r.RGBA,r.UNSIGNED_BYTE,null),{plain:1});this.tex(o.d,()=>r.texImage2D(r.TEXTURE_2D,0,r.DEPTH_COMPONENT24,e,t,0,r.DEPTH_COMPONENT,r.UNSIGNED_INT,null),{plain:1,near:1});for(let[p,g]of[[o.f,o.c],[o.fo,o.o]])r.bindFramebuffer(r.FRAMEBUFFER,p),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,g,0),p===o.f&&r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,o.d,0);if(s){o.m=r.createFramebuffer(),o.mc=r.createRenderbuffer(),o.md=r.createRenderbuffer(),r.bindFramebuffer(r.FRAMEBUFFER,o.m);for(let[p,g,x]of[[o.mc,r.RGBA8,r.COLOR_ATTACHMENT0],[o.md,r.DEPTH_COMPONENT24,r.DEPTH_ATTACHMENT]])r.bindRenderbuffer(r.RENDERBUFFER,p),r.renderbufferStorageMultisample(r.RENDERBUFFER,s,g,e,t),r.framebufferRenderbuffer(r.FRAMEBUFFER,x,r.RENDERBUFFER,p)}}this.shaded!==i&&this.shade(i),r.bindFramebuffer(r.FRAMEBUFFER,o.m||o.f),r.viewport(0,0,e,t),r.enable(r.DEPTH_TEST),r.depthFunc(r.LESS),r.depthMask(!0),r.disable(r.BLEND),r.disable(r.CULL_FACE),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT|r.DEPTH_BUFFER_BIT);let l=(p,g)=>{r.activeTexture(r.TEXTURE0+p),r.bindTexture(r.TEXTURE_2D,g)},c=(...p)=>{let g=this.use(this.prog(...p));return this.light(g,i,n,a),g},h=i.W;l(13,this.skies[i.sky]),l(12,this.wideT.t);let d;d=c("land",Au,Cu);let u=i.tiles;[["base",u.base],["path",u.path],["second",u.second||u.base],["rock",u.rock]].forEach(([p,g],x)=>{l(8+x,g),r.uniform1i(d[p],8+x)}),r.uniform3fv(d.tint,h.tint||[1,1,1]),r.uniform3f(d.snowCol,.62,.67,.76),r.uniform1f(d.strata,h.strata?1:0),r.uniform3f(d.strataA,.62,.55,.52),r.uniform3f(d.strataB,1.35,1.2,1.05),r.bindVertexArray(i.ground.v),r.drawElements(r.TRIANGLES,i.ground.n,i.ground.type,0),i.water&&(d=c("water",Iu,Ru),r.uniform1f(d.time,7),r.uniform1f(d.lava,i.water.lava?1:0),r.uniform3fv(d.deep,i.water.sea?[.035,.16,.2]:[.04,.11,.12]),r.bindVertexArray(i.water.m.v),r.drawElements(r.TRIANGLES,6,i.water.m.type,0));for(let p of[!1,!0]){let g=i.models.filter(x=>x.cut===p);if(g.length){d=c("model"+p,Nr,Hl(p));for(let x of g)l(14,x.map),r.uniform1f(d.glow,x.glow),r.uniform1f(d.soft,x.soft),r.uniform2f(d.leaf,...h.leaf||[1,0]),this.copies(x.m,x.n)}}i.grass&&(c("grass",Du,Fu),l(14,i.grass.map),this.copies(i.grass.m,i.grass.n)),i.far&&(d=c("woods",ku,Lu),r.uniform1f(d.many,i.far.many),r.uniform2f(d.leaf,...h.leaf||[1,0]),l(14,i.far.map),this.copies(i.far.m,i.far.n)),d=c("sky",Zi,Tu),r.uniformMatrix4fv(d.inv,!1,Float32Array.from(Hu(n))),r.depthFunc(r.LEQUAL),r.depthMask(!1),r.bindVertexArray(this.none),r.drawArrays(r.TRIANGLES,0,3),r.depthMask(!0),r.depthFunc(r.LESS),o.m&&(r.bindFramebuffer(r.READ_FRAMEBUFFER,o.m),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,o.f),r.blitFramebuffer(0,0,e,t,0,0,e,t,r.COLOR_BUFFER_BIT|r.DEPTH_BUFFER_BIT,r.NEAREST))}dark(i,e,t){let n=this.g,a=this.V,r=this.nearT,s=Ho([e[0],t*.86,e[1]],i.sun,12,t,24);n.bindFramebuffer(n.FRAMEBUFFER,r.f),n.viewport(0,0,r.n,r.n),n.enable(n.DEPTH_TEST),n.depthMask(!0),n.depthFunc(n.LESS),n.clear(n.DEPTH_BUFFER_BIT);let o=this.use(this.prog("dark",Ou,Bu,1));n.uniformMatrix4fv(o.cam,!1,s),n.uniform1i(o.bones,3),n.uniform1i(o.map,14),n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_2D,a.bones),n.activeTexture(n.TEXTURE14),n.bindTexture(n.TEXTURE_2D,null),n.uniform1f(o.cut,0);for(let l of a.meshes)l.off||l.on!=null||a.only&&!l.shoe||l.head&&a.hatless||(n.bindVertexArray(l.v),n.drawElements(n.TRIANGLES,l.n,n.UNSIGNED_INT,0));if(a.face&&!a.only)for(let l of a.face){let c=a.tex[l.pic+":color"];!c||l.see&&l.kind!==4||l.kind===3||(n.uniform1f(o.cut,l.kind===4?.45:l.cut||0),n.bindTexture(n.TEXTURE_2D,c),n.bindVertexArray(l.v),n.drawElements(n.TRIANGLES,l.n,n.UNSIGNED_INT,0))}return s}lay(i,e,t,n,a,r,s,{feet:o,big:l,mid:c,scale:h=1}){let d=this.g,u=Math.max(2,Math.round(t*h)),p=Math.max(2,Math.round(n*h)),g=[i.id,i.sky,u,p,...a].join();(this.key!==g||!this.pics)&&(this.paint(i,u,p,a,r),this.key=g,this.painted=(this.painted||0)+1);let x=Math.max(1.3*l,Math.min(2.4,1.3*l+c[2]*.4)),m=this.dark(i,c,x);d.bindFramebuffer(d.FRAMEBUFFER,e),d.viewport(0,0,t,n);let f=this.pics;this.old&&s<1&&this.ghost(e,t,n,1);let b=this.use(this.prog("lay",Zi,zu,1));[["pic",f.c],["deep",f.d],["nearMap",this.nearT.t]].forEach(([w,y],A)=>{d.activeTexture(d.TEXTURE12+A),d.bindTexture(d.TEXTURE_2D,y),d.uniform1i(b[w],12+A)}),d.uniformMatrix4fv(b.inv,!1,Float32Array.from(Hu(a))),d.uniformMatrix4fv(b.nearM,!1,m),d.uniform3fv(b.feet,o),d.uniform3f(b.look,c[0],c[1],0),d.uniform1f(b.amount,s),d.uniform1f(b.big,l),d.uniform1f(b.sunK,.92),d.uniform1f(b.blur,5*this.nearT.n/1280),s<1?(d.enable(d.BLEND),d.blendFuncSeparate(d.SRC_ALPHA,d.ONE_MINUS_SRC_ALPHA,d.ZERO,d.ONE)):d.disable(d.BLEND),d.depthFunc(d.ALWAYS),d.bindVertexArray(this.none),d.drawArrays(d.TRIANGLES,0,3),this.back()}ghost(i,e,t,n){let a=this.g;a.bindFramebuffer(a.FRAMEBUFFER,i),a.viewport(0,0,e,t);let r=this.use(this.prog("flat",Zi,Vl,1));a.uniform1i(r.pic,14),a.uniform1f(r.amount,n),a.activeTexture(a.TEXTURE14),a.bindTexture(a.TEXTURE_2D,this.pics.o),a.depthMask(!1),a.disable(a.DEPTH_TEST),a.enable(a.BLEND),a.blendFuncSeparate(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA,a.ZERO,a.ONE),a.bindVertexArray(this.none),a.drawArrays(a.TRIANGLES,0,3),this.back()}warm(){this.prog("land",Au,Cu),this.prog("water",Iu,Ru),this.prog("modelfalse",Nr,Hl(!1)),this.prog("modeltrue",Nr,Hl(!0)),this.prog("grass",Du,Fu),this.prog("woods",ku,Lu),this.prog("sky",Zi,Tu),this.prog("snap",Pu,Nu,1),this.prog("shade",Nr,Uu,1),this.prog("dark",Ou,Bu,1),this.prog("lay",Zi,zu,1),this.prog("flat",Zi,Vl,1)}async ready(){let i=this.g.getExtension("KHR_parallel_shader_compile");if(i)for(let e=0;e<200&&!Object.values(this.P).every(t=>this.g.getProgramParameter(t.p,i.COMPLETION_STATUS_KHR));e++)await new Promise(t=>setTimeout(t,40))}freeze(i,e,t){let n=this.g,a=this.pics;if(!a){this.old=!1;return}let r=(s,o)=>{let l=this.use(this.prog("flat",Zi,Vl,1));n.uniform1i(l.pic,14),n.uniform1f(l.amount,o),n.activeTexture(n.TEXTURE14),n.bindTexture(n.TEXTURE_2D,s),n.bindVertexArray(this.none),n.drawArrays(n.TRIANGLES,0,3)};n.bindFramebuffer(n.FRAMEBUFFER,a.fo),n.viewport(0,0,a.w,a.h),this.old||(n.clearColor(...t,1),n.clear(n.COLOR_BUFFER_BIT)),n.depthMask(!1),n.disable(n.DEPTH_TEST),n.enable(n.BLEND),n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE),e>0&&e<1&&(this.one||=n.createTexture(),this.tex(this.one,()=>n.texImage2D(n.TEXTURE_2D,0,n.RGBA8,1,1,0,n.RGBA,n.UNSIGNED_BYTE,new Uint8Array([...t.map(s=>Math.round(s*255)),255])),{plain:1}),r(this.one,1-e)),i>0&&r(a.c,i),n.bindFramebuffer(n.FRAMEBUFFER,null),this.back(),this.old=!0}},Nt=(i,e={})=>({k:"pl"+i,tree:1,p:e}),ii=(i,e={})=>({k:"pl"+i,p:e}),lt=(i,e={})=>({k:"tr"+i,p:e}),Q0=[{id:"forest",name:"Forest",suits:"humans",sky:"day",sun:52,look:"mossy",tint:[1.04,1.06,.86],fog:[34,105,.95],air:[.6,.72,.5,.88],soft:1.2,leaf:[2.5,.3],fall:{deep:7,from:6,to:90},hills:[{amp:9,size:46,from:22,to:90,lift:.25},{amp:40,size:170,from:90,to:300,lift:.4,sides:.6}],mounts:[{amp:110,size:320,from:240,to:600,sharp:1.2,gap:.7,wide:[.05,.4]}],path:{wide:1.25,pts:[[182,60],[188,20],[160,7],[80,4.4],[32,9],[8,24],[350,50],[3,95]]},cover:{rock:[.62,1]},rockTone:"#5f7868",models:{oak:1,birch:1,pine:1,spruce:1,fern:1,rocks:1,crag:1},near:{trees:[["oak",-30,13,9],["birch",-17,21,9],["pine",29,14,12],["oak",17,25,11],["spruce",42,12,10],["birch",62,13,9],["pine",-52,13,12],["oak",84,14,10],["spruce",-76,12,11],["oak",-100,14,10],["birch",106,13,9],["pine",128,14,12],["oak",-108,19,10],["birch",-166,15,9],["oak",150,15,11],["pine",172,17,12]],rocks:[["rocks",-34,7,.7],["crag",52,9,.9],["crag",-100,10.5,1],["rocks",135,8,.8]],herbs:["fern"],low:64},woods:{keys:["oak","birch","pine","oak","spruce"],n:5200,size:60,lift:.3,tall:[9,16],top:130,from:19,open:9,sunny:70},tufts:{n:9500,flowers:["#f2ead8","#e8d35a","#c8a0dc"],share:.09}},{id:"valley",name:"Mountain valley",suits:"humans",sky:"day",sun:52,look:"meadow",tint:[1,1,.96],fall:{deep:15,from:5,to:150},hills:[{amp:9,size:70,from:40,to:170,lift:.1},{amp:34,size:190,from:150,to:420,lift:.25,sides:.4}],mounts:[{amp:138,size:330,from:240,to:620,sharp:1.15,gap:.55,turn:-8,wide:[.05,.5]}],path:{wide:1.15,pts:[[172,60],[168,18],[200,7],[270,4.2],[325,7.5],[342,18],[5,42],[350,78],[8,130],[1,200]]},stream:{wide:7,level:-19.5,deep:2.2,pts:[[-88,330],[-52,170],[-14,118],[22,150],[30,260],[14,420]]},cover:{second:{size:26,lift:-.12},rock:[.62,1.05],high:[52,88],snow:[78,112]},second:["grass","dry"],rockTone:"#8a8d8f",models:{oak:Nt("oak",{season:"summer"}),birch:Nt("birch",{season:"summer"}),pine:Nt("pine"),fern:ii("fern"),lavender:ii("lavender"),rocks:lt("boulders"),stone:lt("boulders",{count:1,width:2,depth:2,height:1.2}),crag:lt("outcrop",{width:4.2,height:2.6})},near:{trees:[["birch",-28,13,7.5],["oak",33,17,9],["birch",24,27,7],["oak",-52,20,9.5],["birch",118,15,8],["oak",-130,17,9]],rocks:[["rocks",-34,6.4,.62],["stone",29,7.4,.6],["crag",58,14,1],["crag",-100,15,1.1]],herbs:["lavender","fern"],low:30},woods:{keys:["oak","pine","birch"],n:2600,size:75,lift:-.02,tall:[8,14],top:105},tufts:{n:9e3,flowers:["#f2ead8","#e8d35a","#c78ad0"],share:.13}},{id:"cliffs",name:"Coast at sunset",suits:"humans",sky:"sunset",sun:38,look:"chalk",tint:[.98,.98,.95],fall:{deep:5,from:8,to:60},hills:[{amp:26,size:90,from:30,to:150,lift:.3,only:"up",sides:.1}],mounts:[{amp:55,size:260,from:220,to:560,sharp:1.2,gap:0,wide:[1.2,1.9]}],sea:{away:30,bay:16,level:-7.5,turn:-14,islands:[{at:[-24,330],r:74,h:74},{at:[11,520],r:120,h:96},{at:[30,240],r:26,h:34}]},path:{wide:1.1,pts:[[160,50],[150,16],[115,6.5],[60,5.5],[32,13],[40,24],[18,33]]},cover:{rock:[.5,.85]},rockTone:"#8c7f70",models:{palm:Nt("palm"),olive:Nt("olive",{season:"summer"}),lavender:ii("lavender"),rose:ii("rose"),arch:lt("arch",{width:7.5,height:5.4,depth:2}),rocks:lt("boulders"),crag:lt("outcrop",{width:4.2,height:2.4})},near:{trees:[["olive",34,14,5.6],["olive",-46,13,5],["palm",-30,25,8],["palm",-36,29,9.5],["olive",130,15,6],["palm",-120,18,9]],rocks:[["rocks",-33,7.5,.7],["crag",48,11,.9],["crag",-75,15,1.1],["arch",22,52,3.1],["crag",-9,43,2.2]],herbs:["lavender","rose"],low:26},woods:{keys:["olive","palm"],n:900,size:55,lift:-.06,tall:[5,9],top:90},tufts:{n:8e3,flowers:["#f7efe2","#e8909a"],share:.1}},{id:"peaks",name:"Snowy peaks",suits:"humans",sky:"day",sun:60,look:"snow",tint:[.8,.82,.86],fall:{deep:20,from:5.5,to:190},hills:[{amp:16,size:90,from:50,to:200,lift:.1}],mounts:[{amp:193,size:300,from:190,to:560,sharp:1.1,gap:.6,turn:10,wide:[.06,.5]}],bare:{size:7,lift:-.52},cover:{rock:[.55,.9]},rockTone:"#6f7683",path:{wide:.9,pts:[[180,40],[170,12],[215,5],[290,4.4],[336,10],[350,26],[4,60],[352,110]]},models:{spruce:Nt("spruce"),pine:Nt("pine"),rocks:lt("boulders"),crag:lt("outcrop",{width:4.4,height:2.8}),cliff:lt("cliff",{width:6,height:4.6,depth:2.4})},near:{trees:[["spruce",-31,15,9],["spruce",-38,19,11],["pine",32,19,10],["spruce",41,14,8],["spruce",60,17,10],["pine",-115,16,10],["spruce",125,17,9]],rocks:[["rocks",30,7.4,.7],["crag",-52,10,.9],["crag",74,14,1.3],["crag",-86,14,1.2]],herbs:[],low:0},woods:{keys:["spruce","pine"],n:3400,size:80,lift:.04,tall:[8,15],top:90},tufts:{n:420,flowers:[],share:0}},{id:"autumn",name:"Autumn woods",suits:"humans",sky:"sunset",sun:48,look:"autumn",tint:[.74,.9,1.1],fall:{deep:10,from:5.5,to:110},hills:[{amp:13,size:60,from:30,to:130,lift:.2},{amp:50,size:200,from:140,to:420,lift:.35,sides:.5}],mounts:[{amp:78,size:330,from:300,to:640,sharp:1.2}],path:{wide:1.3,pts:[[176,60],[170,20],[205,7],[285,4],[330,9],[352,24],[8,48],[355,90],[6,150]]},stream:{wide:6,level:-10.6,deep:2,pts:[[-85,200],[-40,96],[-8,78],[28,92],[50,190]]},cover:{second:{size:16,lift:.02},rock:[.6,1]},second:["dirt","earth"],rockTone:"#6d6a66",models:{maple:Nt("maple",{season:"autumn"}),oak:Nt("oak",{season:"autumn"}),birch:Nt("birch",{season:"autumn"}),fern:ii("fern"),blueberry:ii("blueberry"),rocks:lt("boulders",{moss:.5}),crag:lt("outcrop",{width:4,height:2.4,moss:.5})},near:{trees:[["maple",-27,12.5,8],["birch",-40,11,8.5],["maple",28,15,9],["oak",44,12,8.5],["birch",19,24,8],["maple",-17,30,9],["oak",70,13,9],["maple",-80,13,9],["birch",110,12,9],["oak",-125,13,9],["maple",160,15,9]],rocks:[["rocks",31,6.8,.62],["crag",-36,8.2,.8],["crag",90,11,1]],herbs:["fern","blueberry"],low:40},woods:{keys:["maple","oak","birch"],n:5200,size:60,lift:.16,tall:[8,14],top:130,from:26},tufts:{n:6e3,flowers:["#d98b3a","#c2552e"],share:.3}},{id:"mesas",name:"Red mesas",suits:"both",sky:"sunset",sun:44,look:"redrock",fall:{deep:12,from:5.5,to:130},hills:[{amp:7,size:60,from:30,to:140,lift:.1}],mounts:[{amp:87,size:420,from:330,to:660,sharp:.9,steps:4}],mesas:[{at:[-19,235],r:48,h:49},{at:[23,310],r:40,h:63},{at:[35,180],r:20,h:30},{at:[-48,190],r:34,h:38},{at:[100,210],r:55,h:46},{at:[175,240],r:60,h:53},{at:[-120,220],r:45,h:42}],path:{wide:1.3,pts:[[178,60],[175,20],[215,7],[280,4.6],[325,9],[350,24],[6,55],[352,110],[3,190]]},cover:{second:{size:20,lift:-.1},rock:[.55,.9]},second:["dirt","clay"],rockTone:"#b2532f",strata:1,models:{aloe:ii("aloe"),dead:Nt("olive",{season:"winter",weathered:.8}),arch:lt("arch",{width:8,height:5.6,depth:2.1}),spires:lt("spires",{width:4.4,height:5.6,count:3,depth:1.8}),rocks:lt("boulders"),crag:lt("ledges",{width:5,height:2.4,depth:3.4})},near:{trees:[["dead",31,13,4.6],["dead",-110,14,5]],rocks:[["rocks",-32,7,.7],["crag",40,11,.9],["spires",-30,34,2],["arch",17,70,3.8],["spires",95,26,1.6],["crag",-85,13,1],["spires",-150,30,1.8]],herbs:["aloe"],low:26},tufts:{n:1500,flowers:[],share:0}},{id:"lava",name:"Lava fields",suits:"fantasy",sky:"night",sun:40,look:"lava",ember:1,fall:{deep:10,from:5.5,to:100},hills:[{amp:8,size:45,from:24,to:110,lift:.1}],mounts:[{amp:120,size:300,from:170,to:520,sharp:1.3,gap:.5,turn:14,wide:[.04,.4]}],stream:{lava:1,wide:5.5,bank:2.6,level:-9.4,deep:1.6,pts:[[-78,160],[-36,66],[-9,52],[14,64],[27,110],[12,170],[15,320]]},bare:{size:9,lift:-.05},cover:{rock:[.5,.85]},rockTone:"#3a3432",models:{dead:Nt("oak",{season:"winter",weathered:.8}),arch:lt("arch",{width:7.5,height:5.4,depth:2,glow:.58}),spires:lt("spires",{width:4.6,height:6,count:4,depth:1.8,glow:.68}),rocks:lt("boulders",{glow:.55}),crag:lt("outcrop",{width:4.2,height:2.6,glow:.58}),cliff:lt("cliff",{width:6,height:5,depth:2.4,glow:.6})},near:{trees:[["dead",-29,13,6],["dead",47,12,5.4],["dead",105,14,6],["dead",-120,15,6]],rocks:[["rocks",30,6.8,.7],["crag",-45,8.5,.9],["spires",26,24,1.5],["arch",-19,44,2.8],["cliff",66,18,1.3],["spires",-70,20,1.4],["crag",150,13,1.2],["spires",33,60,3]],herbs:[],low:0},tufts:{n:260,flowers:[],share:0}},{id:"moonwood",name:"Moonlit woods",suits:"fantasy",sky:"night",sun:46,look:"mossy",fall:{deep:11,from:5.5,to:110},hills:[{amp:14,size:60,from:30,to:140,lift:.15}],mounts:[{amp:120,size:320,from:230,to:600,sharp:1.25,gap:.6,wide:[.05,.4]}],path:{wide:1.2,pts:[[182,60],[188,20],[160,7],[80,4.4],[32,9],[8,24],[350,50],[3,95]]},stream:{wide:10,level:-12.2,deep:2,pts:[[-88,230],[-44,104],[-6,90],[34,108],[66,230]]},cover:{rock:[.6,1]},rockTone:"#5f7868",models:{pine:Nt("pine"),spruce:Nt("spruce"),willow:Nt("willow",{season:"summer"}),fern:ii("fern"),stones:lt("spires",{width:5.4,height:3.2,count:5,depth:1.1}),rocks:lt("boulders"),crag:lt("outcrop",{width:4,height:2.4})},near:{trees:[["willow",-31,16,8],["pine",29,14,10],["spruce",40,12,9],["pine",21,28,11],["spruce",-20,34,11],["pine",-75,13,10],["spruce",82,13,10],["pine",135,14,10],["spruce",-130,14,10]],rocks:[["rocks",-33,6.8,.65],["stones",15,20,1],["crag",55,9.5,.9],["crag",-100,11,1]],herbs:["fern"],low:40},woods:{keys:["pine","spruce"],n:5200,size:60,lift:.14,tall:[9,16],top:120,from:26},tufts:{n:7500,flowers:["#9fd8ff"],share:.06}},{id:"crystals",name:"Crystal hollow",suits:"fantasy",sky:"night",sun:50,look:"violet",tint:[.8,.86,.95],glow:1,fall:{deep:11,from:5.5,to:110},hills:[{amp:10,size:50,from:26,to:120,lift:.15}],mounts:[{amp:129,size:260,from:190,to:540,sharp:1.4,gap:.5,turn:-10,wide:[.04,.4]}],path:{wide:1.2,pts:[[182,60],[188,20],[160,7],[80,4.4],[30,9],[6,24],[350,50],[3,95]]},stream:{wide:9,level:-12.6,deep:2,pts:[[-88,230],[-44,104],[-6,84],[34,100],[66,230]]},cover:{rock:[.55,.95]},rockTone:"#5a4a80",models:{willow:Nt("willow",{season:"summer",leafColor:"violet"}),blossom:Nt("blossom",{season:"spring"}),lavender:ii("lavender"),gems:lt("crystals",{tone:"teal",width:3,height:3.2,depth:2.6}),gems2:lt("crystals",{tone:"candy",width:2.6,height:2.2,depth:2.4}),rocks:lt("boulders"),arch:lt("arch",{width:7.5,height:5.4,depth:2})},near:{trees:[["blossom",-30,15,7],["willow",33,17,8],["blossom",24,30,8],["willow",-60,15,8],["blossom",100,14,7],["willow",-125,15,8]],rocks:[["gems",27,9.5,1],["gems2",-32,7.2,.7],["gems",-17,32,2.2],["arch",13,48,2.8],["gems2",62,10,1],["rocks",-80,9,.8],["gems",150,13,1.2]],herbs:["lavender"],low:34},woods:{keys:["willow","blossom"],n:1600,size:55,lift:-.04,tall:[7,12],top:100},tufts:{n:7500,flowers:["#8fe0d8","#f0a8d8"],share:.16}}],Wu=Object.fromEntries(Q0.map(i=>[i.id,i]));var Wl="/asset-studio/characters/",ju=12,ey=new Float32Array(15).fill(32),ty=new at().makeTranslation(0,-.001,0),ny=new at().makeTranslation(0,-.043,0),iy=new at;async function ay(i,e){let t=e.worker=new Worker(Wl+"land-make.js",{name:"Grug mountain valley"});try{let n=await new Promise((r,s)=>{let o=(c,h)=>{clearTimeout(l),c(h)},l=setTimeout(()=>o(s,Error("The valley took too long to generate.")),45e3);t.onerror=c=>o(s,Error(c.message||"The terrain worker could not start.")),t.onmessage=({data:c})=>c.error?o(s,Error(c.error)):o(r,c),e.cancel=()=>o(s,Error("Terrain cancelled")),t.postMessage({id:1,world:"valley",seed:ju,kit:new URL(Wl+"land/valley.kit",location.origin).href,reach:i?46:75,grass:i?.6:1})}),a=n.tufts;if(a){let r=0;for(let s=0;s<a.n;s++){let o=s*4;if(!(Math.abs(a.at[o])<3.02&&Math.abs(a.at[o+2])<2.34)){for(let[l,c]of[[a.at,4],[a.size,4],[a.up,3]])l.copyWithin(r*c,s*c,s*c+c);r++}}a.n=r}return n}finally{t.terminate(),e.worker=e.cancel=null}}async function ry(i,e){let t=await fetch(Wl+"land/day.webp",{signal:e});if(!t.ok)throw Error("Missing native daylight panorama");let n=i?{resizeWidth:2048,resizeHeight:1024,resizeQuality:"high"}:{};return createImageBitmap(await t.blob(),{colorSpaceConversion:"none",...n})}function sy(i){for(let e of Object.values(i?.tiles||{}))e.close();for(let e of i?.models||[])e.img.close()}var jl=class extends Gu{silhouette(e,t){let n=this.g,a=[],r=[],s=o=>{let l=o.geometry,c=l.attributes.position;if(!c||o.material?.transparent)return;o.updateWorldMatrix(!0,!1);let h=c.clone().applyMatrix4(o.matrixWorld),d=a.length/3;for(let u of h.array)a.push(u);if(l.index)for(let u of l.index.array)r.push(d+u);else for(let u=0;u<c.count;u++)r.push(d+u)};e.traverseVisible(o=>{o.isMesh&&s(o)});for(let o of t.values())s(o.children[0]);this.local&&this.dropLocal(),r.length&&(this.local=this.mesh([[0,new Float32Array(a),3]],new Uint32Array(r))),this.mapDirty=!0}dropLocal(){let e=this.g;this.local.bufs.forEach(t=>e.deleteBuffer(t)),e.deleteVertexArray(this.local.v),this.local=null}dark(e){let t=this.g,n=this.nearT;if(t.enable(t.DEPTH_TEST),t.depthMask(!0),t.depthFunc(t.LESS),this.mapDirty||!this.nearMatrix){this.mapDirty=!1;let a=this.nearMatrix=Ho([0,1.2,0],e.sun,12,5.4,24);if(t.bindFramebuffer(t.FRAMEBUFFER,n.f),t.viewport(0,0,n.n,n.n),t.disable(t.CULL_FACE),t.disable(t.BLEND),t.clear(t.DEPTH_BUFFER_BIT),this.local){let r=this.use(this.prog("groundContact","layout(location=0) in vec3 p; uniform mat4 cam; void main(){gl_Position=cam*vec4(p,1.);}","void main(){}",!0));t.uniformMatrix4fv(r.cam,!1,a),t.bindVertexArray(this.local.v),t.drawElements(t.TRIANGLES,this.local.n,this.local.type,0)}}return this.nearMatrix}dispose(){let e=this.g;this.local&&this.dropLocal(),this.field&&this.free(this.field);for(let n of Object.values(this.P))e.deleteProgram(n.p);for(let n of Object.values(this.skies))e.deleteTexture(n);e.deleteVertexArray(this.none);for(let n of[this.nearT,this.wideT])e.deleteTexture(n.t),e.deleteFramebuffer(n.f);let t=this.pics;if(t){for(let n of[t.f,t.m,t.fo])n&&e.deleteFramebuffer(n);for(let n of[t.c,t.d,t.o])e.deleteTexture(n);for(let n of[t.mc,t.md])n&&e.deleteRenderbuffer(n)}}};function Vo(i){i.resetState();let e=i.getContext();e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.disable(e.SCISSOR_TEST)}var Go=class{constructor(e,{shot:t=!1,small:n=!1}={}){this.renderer=e,this.small=n,this.shot=t,this.controller=new AbortController,this.loading=this.init()}async init(){let e=this.renderer,t=e.getContext(),n=this.small,a=await Promise.allSettled([ay(n,this),ry(n,this.controller.signal)]),r=a[0].value,s=a[1].value;try{if(this.closed)return;for(let l of a)if(l.status==="rejected")throw l.reason;if(t.isContextLost())return;Vo(e);let o=this.gl=new jl({g:t,bones:null,samples:this.shot?4:1,fine:t.getExtension("EXT_texture_filter_anisotropic")},{small:n||!this.shot});o.sky("day",s),o.field=o.load(r,Wu.valley,"day"),this.stats={source:"Grug valley",seed:ju,ground:r.ground.idx.length/3,models:Object.fromEntries(r.models.map(l=>[l.key,l.n])),far:r.far?.n,grass:r.tufts?.n,tiles:Object.keys(r.tiles),shadow:o.wideT.n},this.loaded=!0}finally{s?.close(),sy(r),this.closed||Vo(e)}}draw(e,t,n,a,r,s=!1){if(!this.loaded||this.closed)return!1;let o=this.renderer,l=o.getContext(),c=this.gl,h=l.drawingBufferWidth,d=l.drawingBufferHeight,u=iy.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).multiply(r?ty:ny),p=e.position.toArray();p[1]+=r?.001:.043;let g=this.shot?1:Math.min(1,(this.small?875:1450)/Math.max(h,d))*(s?this.small?.7:.85:1);try{Vo(o),(a||!c.nearMatrix)&&c.silhouette(t,n),c.lay(c.field,null,h,d,u.elements,p,1,{feet:ey,big:2,mid:[0,0,0],scale:g})}finally{Vo(o)}return!0}dispose(){this.closed=!0,this.cancel?.(),this.controller.abort(),this.gl&&(this.gl.dispose(),this.gl=null),this.loaded=!1}};var kr=new W;function pn(i,e,t,n,a,r){let s=2*Math.PI*a/4,o=Math.max(r-2*a,0),l=Math.PI/4;kr.copy(e),kr[n]=0,kr.normalize();let c=.5*s/(s+o),h=1-kr.angleTo(i)/l;return Math.sign(kr[t])===1?h*c:o/(s+o)+c+c*(1-h)}var Wo=class i extends Un{constructor(e=1,t=1,n=1,a=2,r=.1){let s=a*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,s,s,s),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:a,radius:r},s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new W,c=new W,h=new W(e,t,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,p=this.attributes.uv.array,g=d.length/6,x=new W,m=.5/s;for(let f=0,b=0;f<d.length;f+=3,b+=2)switch(l.fromArray(d,f),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[f+0]=h.x*Math.sign(l.x)+c.x*r,d[f+1]=h.y*Math.sign(l.y)+c.y*r,d[f+2]=h.z*Math.sign(l.z)+c.z*r,u[f+0]=c.x,u[f+1]=c.y,u[f+2]=c.z,Math.floor(f/g)){case 0:x.set(1,0,0),p[b+0]=pn(x,c,"z","y",r,n),p[b+1]=1-pn(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),p[b+0]=1-pn(x,c,"z","y",r,n),p[b+1]=1-pn(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),p[b+0]=1-pn(x,c,"x","z",r,e),p[b+1]=pn(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),p[b+0]=1-pn(x,c,"x","z",r,e),p[b+1]=1-pn(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),p[b+0]=1-pn(x,c,"x","y",r,e),p[b+1]=1-pn(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),p[b+0]=pn(x,c,"x","y",r,e),p[b+1]=1-pn(x,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Yl={honey:["#f4d9ac","#f6eee3","#b5c8ab","#e8b475","#df815c","#ecd6b7"],sea:["#b5ded8","#d4e8e2","#9fcdc8","#dceae6","#387f82","#f2cd87"],lemon:["#f8e1ae","#f3db9f","#fbedd4","#e5b577","#798b58","#ffe1ac"],leaf:["#d7e8cc","#faf3dd","#a4c3ab","#dfb779","#eab05b","#d4d0ac"],dusk:["#d4ccdf","#dabac3","#caa199","#738051","#b18ecb","#6e9267"],orange:["#fed0a8","#df9369","#fae4b8","#e6b874","#3c766d","#e7b45d"],rose:["#f5d7cd","#eebdab","#fff0d7","#e3a577","#a74355","#e3b391"],sky:["#c5e1eb","#f8e5b5","#92bbce","#e3b978","#e58664","#f2d49b"],spring:["#d4e6ca","#dbd7b5","#c8c5a6","#92ae54","#f1ba92","#9aaa59"],terra:["#f7dabd","#d8845f","#ebbe96","#dc9d6b","#995433","#be714b"]},wn=i=>Yl[i?.look]?.[0]||"#efefef",Xl=Math.PI;function oy(i){return new xi({color:i,roughness:.93,metalness:0})}function Lr(i,e,t,n,a,r){let s=new At(e,typeof t=="object"?t:oy(t));return s.position.set(n,a,r),s.receiveShadow=!0,i.add(s),s}function bt(i,e,t,n,a,r,s,o,l=0){return Lr(i,l?new Wo(e,t,n,2,l):new Un(e,t,n),o,a,r,s)}function cy(i,e,t,n,a,r,s){let o=Lr(i,new xr(e/2,e/2,.009,72),s,n,a,r);return o.scale.z=t/e,o}function ly(i,e,t,n){let r=document.createElement("canvas");r.width=r.height=512;let s=r.getContext("2d"),o=i,l=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296;if(s.fillStyle=e?"#f0f0e5":"#a46c49",s.fillRect(0,0,512,512),e)for(let h=0;h<10;h++)for(let d=0;d<8;d++)s.fillStyle=(h+d)%2?"#ebeee3":"#c2d8ce",s.fillRect(h*51.2+.7,d*64+.7,50,62.6);else for(let h=0;h<18;h++){let d=h*512/18;for(let u=-l()*150;u<512;){let p=110+l()*100;s.fillStyle=t,s.fillRect(u+.5,d+.4,p-.7,512/18-.55),s.fillStyle=l()<.5?"#fff2cf":"#9a694d",s.globalAlpha=l()*.17,s.fillRect(u+.5,d+.4,p-.7,512/18-.55),s.globalAlpha=1;for(let g=0;g<17;g++)s.fillStyle=l()<.5?"#9965421f":"#fffce735",s.fillRect(u+l()*p,d+l()*28,l()*54,l()*.85);u+=p}}let c=new gr(r);return c.colorSpace=Ut,c.anisotropy=4,new xi({map:c,roughness:1})}function hy(i,e,t,n){let[a,r,s,o,l,c]=e,h=2.68,d=-t/2,u=-n/2,p=new Wt,g=new Wt;p.name="rear",g.name="west",i.add(p,g),bt(p,t+.12,h,.12,0,h/2,u-.06,s),bt(p,t+.12,.1,.15,0,h+.018,u-.06,"#faf0dc"),bt(p,t,.15,.065,0,.08,u+.023,"#f4e8d4"),bt(p,t,.035,.067,0,.86,u+.025,"#fef5df");for(let x=d+.1;x<t/2;x+=.245)bt(p,.012,.7,.026,x,.49,u+.012,"#fff2d8");bt(g,.12,h,n,d-.06,h/2,0,r),bt(g,.15,.1,n,d-.06,h+.018,0,"#faf0dc"),bt(g,.06,.15,n,d+.025,.08,0,"#fff0de"),bt(g,.16,h+.06,.065,d-.055,h/2,n/2,"#f4e8d4"),bt(p,.09,h+.06,.16,t/2,h/2,u-.065,"#f4e8d4"),bt(g,.063,.035,n,d+.024,.86,0,"#fff9e9");for(let x=u+.16;x<n/2;x+=.245)bt(g,.028,.7,.012,d+.011,.49,x,"#fff3df");return p}function ql(i,e,t,n,a,r,s){let o=new Wt;o.position.set(e,t,n),o.scale.setScalar(a),i.add(o),bt(o,.88,1.07,.062,0,0,0,"#986442"),bt(o,.81,1,.028,0,0,.036,"#fffae8");let l=(c,h,d,u,p,g=0,x=.059)=>{let m=Lr(o,new Ra(1,32),p,c,h,x);m.scale.set(d,u,1),m.rotation.z=g};if(s===1)l(-.15,.18,.151,.151,r[4]),bt(o,.607,.057,.016,0,-.268,.053,r[3]),l(.071,-.051,.224,.165,"#698854",0,.066),l(-.126,-.116,.17,.1,"#94ae6a",0,.07);else{bt(o,.022,.596,.01,0,-.021,.059,"#487453");for(let c=0;c<3;c++)l(.105,.229-c*.181,.137,.057,c===0?r[4]:"#487648",.52,.073+c*.006),l(-.107,.184-c*.184,.13,.065,"#739966",-.49,.073+c*.006);l(0,.331,.055,.092,"#ebb963")}}function dy(i,e,t){let n=(a,r,s)=>Lr(i,new Ra(a,64),r,e,1.73,t+s);n(.67,"#ab7a4a",.05),n(.624,"#c3dcdd",.065);for(let a of[0,.13]){let r=bt(i,.042,.69,.02,e-.19+a,1.79,t+.08,"#f3f4ec");r.rotation.z=-.64}}function jo(i,e,t,n,a,r,s,o){if(o)for(let[l,c]of[1,.94,.89,.82,.78,.69,.66].entries())cy(i,e*c,t*c,n,.006+l*.0014,a,l%2?s:r);else{bt(i,e,.008,t,n,.004,a,r);for(let l of[-1,1]){for(let c of[.08,.14,.184])bt(i,.018,.011,t-.06,n+l*(e/2-c),.007,a,s);for(let c=0;c<26;c++)bt(i,.081,.008,.023,n+l*(e/2+.035),.007,a+(c-12.5)*t/26,s)}}}function Xu(i,e=!1){let t=new Wt;if(t.name="Context only",!i)return t;let n=i.template||i.id,a=Yl[i.look]||Yl.honey,r=i.kind==="Outdoors",s=5.6,o=4.28,[l,c,h,d,u,p]=a;if(!r){bt(t,s+.12,.163,o+.12,0,-.088,0,"#b48258",.027);let g=Lr(t,new Qn(s+.02,o+.02),ly(1227,n==="bathroom"||n==="laundry",d,p),0,-5e-5,0);g.rotation.x=-Xl/2;let x=hy(t,a,s,o);if(n==="bathroom")dy(x,-.76,-o/2);else if(n==="gallery")for(let m of[-1.42,-.23,1.02]){let f=bt(x,.205,.205,.032,m,2.31,-2.11,"#f6e8c9");f.rotation.z=Xl/4;let b=bt(x,.119,.119,.04,m,2.31,-2.1,"#ab793a");b.rotation.z=Xl/4}else if(n==="kitchen")for(let m=0;m<3;m++){let f=-1.29+m*.664;bt(x,.638,.73,.26,f,2.031,-1.995,"#f5f1d8",.022),bt(x,.12,.026,.042,f,1.78,-1.85,"#b18a58")}else{let m=n==="knitting"||n==="display"||n==="ceramics"?1.59:-.35;n==="display"&&ql(x,-1.62,1.81,-2.1,.78,a,1),ql(x,m-.535,1.865,-2.1,.905,a,1),n!=="knitting"&&ql(x,m+.457,1.84,-2.1,.86,a,2)}n==="lounge"?jo(t,3.16,1.88,.02,.61,"#f6deb7","#b67854",!1):n==="bedroom"?jo(t,3.25,1.85,-.24,.7,"#f9eada","#ad684d",!1):n==="bathroom"||n==="laundry"?jo(t,1.42,1.02,.65,.985,"#ffd57d","#f6f1df",!1):jo(t,2.59,2.41,0,.435,n==="display"?"#ec9b63":"#f1d6af","#fff0da",!0)}return t}var uy=Float32Array.from({length:256},(i,e)=>Sh(e/255)),fy=Uint8Array.from({length:4097},(i,e)=>Eh(e/4096)),py=i=>fy[Math.max(0,Math.min(4096,Math.round(i*4096)))];function qu(i,e){return e===33071?Math.max(0,Math.min(.99999999,i)):e===33648?Math.min(.99999999,1-Math.abs((i%2+2)%2-1)):i-Math.floor(i)}var Dr=class{constructor(e){this.canvas=e,this.ctx=e.getContext("2d")}set(e){this.parts=e}draw(e,t,n,a,r,s,o,l=null){let c=Math.round(n*r),h=Math.round(a*r);if(!c||!h)return;let d=this.ctx;(!this.img||this.canvas.width!==c||this.canvas.height!==h)&&(this.canvas.width=c,this.canvas.height=h,this.img=d.createImageData(c,h),this.depth=new Float32Array(c*h));let u=this.img.data,p=this.depth;u.fill(0),p.fill(1/0);let g=l?l.hide?[l.part]:[...this.parts,l.part]:this.parts;for(let x of g){let m=l?.part===x,f=(m?l.proj:e).elements,b=(m?l.view:t).elements,w=(!m&&o?-1:1)/Math.hypot(b[0],b[1],b[2]),{positions:y,normals:A,indices:E,colors:T,alpha:U,uvs:M,material:v}=x,I=v.image,N=v.preview&&!v.preview.unlit&&!v.preview.maps.emissive?v.preview.emissive.map(k=>k*v.preview.intensity):null,D=new Float32Array(y.length),z=new Float32Array(y.length);for(let k=0;k<y.length;k+=3){let H=y[k],Q=y[k+1],R=y[k+2],j=A[k],q=A[k+1],ne=A[k+2];D[k]=(f[0]*H+f[4]*Q+f[8]*R+f[12]+1)*c*.5,D[k+1]=(1-f[1]*H-f[5]*Q-f[9]*R-f[13])*h*.5,D[k+2]=f[2]*H+f[6]*Q+f[10]*R+f[14];let F=w*(b[0]*j+b[4]*q+b[8]*ne),Z=w*(b[1]*j+b[5]*q+b[9]*ne),ee=w*(b[2]*j+b[6]*q+b[10]*ne),fe=v.preview?.unlit?1:.5+.14*Z+.64*Math.max(0,-.49*F+.7*Z+.52*ee)+.19*Math.max(0,.8*F+.45*Z-.42*ee);for(let G=0;G<3;G++)z[k+G]=(T?T[k+G]:1)*v.base[G]*fe}for(let k=0;k<E.length;k+=3){let H=E[k]*3,Q=E[k+1]*3,R=E[k+2]*3,j=D[H],q=D[H+1],ne=D[Q],F=D[Q+1],Z=D[R],ee=D[R+1],fe=ne-j,G=F-q,$=Z-j,pe=ee-q,_e=fe*pe-G*$;if(Math.abs(_e)<1e-7||!v.double&&(o?_e<0:_e>0))continue;let xe=Math.max(0,Math.floor(Math.min(j,ne,Z))),le=Math.max(0,Math.floor(Math.min(q,F,ee))),Je=Math.min(c-1,Math.floor(Math.max(j,ne,Z))),P=Math.min(h-1,Math.floor(Math.max(q,F,ee))),ht=s&&!m?.9*r/Math.sqrt(Math.abs(_e)):0;for(let Oe=le;Oe<=P;Oe++)for(let Ne=xe;Ne<=Je;Ne++){let Ee=Ne+.5-j,ot=Oe+.5-q,ve=(Ee*pe-ot*$)/_e,Le=(ot*fe-Ee*G)/_e,dt=1-ve-Le;if(ve<0||Le<0||dt<0)continue;let pt=Oe*c+Ne,C=dt*D[H+2]+ve*D[Q+2]+Le*D[R+2];if(C>=p[pt])continue;let _=pt*4,V=0;if(I){let J=E[k]*2,Me=E[k+1]*2,he=E[k+2]*2,Ae=qu(dt*M[J]+ve*M[Me]+Le*M[he],v.wrapS),Ie=qu(dt*M[J+1]+ve*M[Me+1]+Le*M[he+1],v.wrapT);V=4*(Math.floor(Ae*I.width)+Math.floor(Ie*I.height)*I.width)}let K=1;if(v.mode==="MASK"||v.mode==="BLEND"){let Me=(U?dt*U[E[k]]+ve*U[E[k+1]]+Le*U[E[k+2]]:1)*v.opacity*(I?I.data[V+3]/255:1);if(v.mode==="MASK"?Me<v.cutoff:Me<.003)continue;v.mode==="BLEND"&&(K=Me)}p[pt]=C;let ie=s&&!m&&Math.min(dt,ve,Le)<ht;for(let J=0;J<3;J++){let Me=dt*z[H+J]+ve*z[Q+J]+Le*z[R+J];u[_+J]=ie?37:py(Me*(I?uy[I.data[V+J]]:1)+(N?.[J]??0))}u[_+3]=Math.round(K*255)}}}d.putImageData(this.img,0,0)}dispose(){this.parts=[],this.img=null,this.depth=null}};var Yu=Math.PI/180,Xo=(i,e,t)=>Math.max(e,Math.min(t,i));function za(i){let e=new Set;i.traverse(t=>{t.geometry?.dispose(),t.material&&e.add(t.material)});for(let t of e)t.map?.dispose(),t.dispose();i.removeFromParent()}function my(i){let e=new Qt;for(let[r,s,o]of[["position",i.positions,3],["normal",i.normals,3],["uv",i.uvs,2]])e.setAttribute(r,new Bt(s,o));e.setIndex(new Bt(i.indices,1));let t=new Ca(i.bitmap.data,i.bitmap.width,i.bitmap.height);t.colorSpace=Ut,t.magFilter=Kt,t.minFilter=Nn,t.anisotropy=4,t.generateMipmaps=!0,t.needsUpdate=!0;let n=new xi({map:t,roughness:.91,metalness:0}),a=new At(e,n);return a.castShadow=a.receiveShadow=!0,a.userData.item=i,a}var Jl;function gy(i,e){if(!Jl){let r=new Uint8Array(36864);for(let s=0;s<96;s++)for(let o=0;o<96;o++){let l=4*(o+s*96);r[l]=56,r[l+1]=36,r[l+2]=24,r[l+3]=Math.round(81*Math.max(0,1-((o-96*.5)**2+(s-96*.5)**2)/(9216*.25))**2)}Jl=r}let t=new Ca(Jl,96,96);t.magFilter=t.minFilter=Kt,t.colorSpace=Ut,t.needsUpdate=!0;let n=new At(new Qn(Math.max(.18,i*1.55),Math.max(.18,e*1.52)),new Kn({transparent:!0,depthWrite:!1,map:t}));return n.rotation.x=-Math.PI/2,n.position.y=.021,n.renderOrder=1,n}function by(i){let e=[];return i.updateMatrixWorld(!0),i.traverseVisible(t=>{if(!t.isMesh||t.material?.transparent)return;let n=t.geometry.clone().applyMatrix4(t.matrixWorld),a=n.attributes,r=t.material.map?.image,{r:s,g:o,b:l}=t.material.color,c=r?.data?r:null;if(!c&&r?.getContext){let h=r.getContext("2d").getImageData(0,0,r.width,r.height);c={width:r.width,height:r.height,data:h.data}}e.push({positions:a.position.array,normals:a.normal.array,uvs:a.uv?.array,indices:n.index?.array||Uint32Array.from({length:a.position.count},(h,d)=>d),material:{base:[s,o,l],image:c,wrapS:33071,wrapT:33071}}),n.dispose()}),e}var qo=class{constructor(e,t={}){this.canvas=e,this.options=t,this.shot=t.shot,this.scene=new mr,this.ortho=this.camera=new Mi(-1,1,1,-1,.025,90),this.wide=new Ot(36,1,2.1,1400),this.small=!this.shot&&(matchMedia("(pointer:coarse)").matches||navigator.deviceMemory<4||navigator.hardwareConcurrency<4),this.objects=new Map,this.target=new W(0,.99,0),this.size=1,this.zoom=1,this.yaw=.59,this.pitch=.47,this.dirty=!0;let n;try{n=e.getContext("webgl2",{alpha:!0,antialias:!0,preserveDrawingBuffer:!!this.shot,powerPreference:"low-power"})}catch{}if(n){let a=this.render=new Bo({canvas:e,context:n,antialias:!0,alpha:!0,preserveDrawingBuffer:!!this.shot});a.shadowMap.enabled=!0,a.shadowMap.type=Gs,a.shadowMap.autoUpdate=!1;let r=this.sun=new Ua(16774364,1.92);r.position.set(3.25,7,4.7),r.castShadow=!0;let s=this.shot?2048:matchMedia("(pointer:coarse)").matches?768:1280;r.shadow.mapSize.set(s,s),Object.assign(r.shadow.camera,{left:-4.4,right:4.4,bottom:-4.4,top:4.4,near:.1,far:20}),r.shadow.bias=-28e-5,r.shadow.normalBias=.007;let o=this.bounce=new Ua(16774639,.79);o.position.set(-3.7,3,2);let l=this.sky=new wr(16775921,16770261,1.68);this.scene.add(r,l,o),this.restore=()=>{this.land?.dispose(),this.land=null,this.dirty=!0,this.setDef&&this.prepareWorld(),this.draw()},e.addEventListener("webglcontextrestored",this.restore)}else this.cpu=new Dr(e);this.shot||(this.resize=new ResizeObserver(()=>this.draw()),this.resize.observe(e),this.bind())}prepareWorld(){if(!this.render||this.options.transparent)return;if(clearTimeout(this.release),this.land)return this.land.loading;this.canvas.dataset.valley="loading";let e=this.land=new Go(this.render,{shot:this.shot,small:this.small});return e.loading.then(()=>{this.land!==e||!e.loaded||(this.dirty=!0,this.canvas.dataset.valley="ready",this.shot||this.draw())}).catch(t=>this.fallback(e,t)),e.loading}fallback(e,t){this.land===e&&(console.warn("Grug valley unavailable",t),e.dispose(),this.land=null,this.canvas.dataset.valley="unavailable",this.dirty=!0,this.shot||this.draw())}clear(){clearTimeout(this.release),this.land&&!this.shot&&(this.release=setTimeout(()=>{this.background||(this.land?.dispose(),this.land=null)},45e3)),this.background&&za(this.background),this.background=null,this.clearGuide();for(let e of this.objects.values())za(e);this.objects.clear(),this.dirty=!0}set(e,t,n=!0,a="scene"){let r=e!==this.setDef||a!==this.mode;this.setDef=e,this.mode=a,e&&this.prepareWorld(),this.camera=e&&this.render?this.wide:this.ortho,this.render&&(this.sky.intensity=e?.kind==="Outdoors"?1.91:1.68,e?(this.sun.position.set(-5.42,5.78,5.42),this.bounce.position.set(4,3,3)):(this.sun.position.set(3.25,7,4.7),this.bounce.position.set(-3.7,3,2))),(r||!this.background)&&(this.background&&za(this.background),this.background=Xu(e,!!this.cpu||!this.shot&&(matchMedia("(pointer:coarse)").matches||navigator.deviceMemory<=2)),this.scene.add(this.background),this.scene.background=this.options.transparent?null:new je(wn(e)));let s=new Set;this.photos=t;for(let{r:o,m:l}of t){if(!l)continue;s.add(o.key);let c=this.objects.get(o.key);if(!c||c.userData.m!==l){c&&za(c),c=new Wt,c.userData={m:l,key:o.key};let h=my(l);h.userData.key=o.key,c.add(h,gy(l.dims[0],l.dims[2])),this.objects.set(o.key,c),this.scene.add(c)}c.position.set(e?o.x:0,0,e?o.z:0),c.rotation.y=e?o.turn*Yu:0}for(let[o,l]of this.objects)s.has(o)||(za(l),this.objects.delete(o));this.dirty=!0,this.clearGuide(),this.extent=t[0]?.m?.dims||[1,1,1],n||r?this.reset():this.draw()}reset(){let e=this.setDef;this.zoom=1,this.yaw=e?e.kind==="Outdoors"?.25:(e.template||e.id)==="gallery"?.29:(e.template||e.id)==="bathroom"?.32:.39:this.mode==="surface"?.19:.56,this.pitch=e?this.render?(e.template||e.id)==="gems"?.208:e.kind==="Outdoors"?.16:.167:.43:this.mode==="surface"?.37:.28,this.aim(),this.draw()}aim(){let e=this.setDef,[t,n,a]=this.extent||[1,1,1];this.target.set(e&&this.render&&e.kind!=="Outdoors"?-.15:0,e?this.render?(e.template||e.id)==="grove"?1.26:e.kind==="Outdoors"?.93:1.44:e.kind==="Outdoors"?.78:.99:n*.48,0),this.size=e?7.08:Math.max(t,n,a,.09)}changeZoom(e){this.zoom=Xo(this.zoom*e,.59,3.6),this.draw()}focus(e){e&&(this.pitch=.56,this.yaw=.23,this.target.set(e.x,e.y+.08,e.z),this.zoom=Math.min(3,Math.max(1.15,this.size/(e.width*1.1))),this.draw())}clearGuide(){this.guide&&(za(this.guide),this.guide=null,this.dirty=!0)}showPlane(e,t){if(this.clearGuide(),!e){this.draw();return}let n=this.guide=new Wt;this.scene.add(n);let a=[],r=e.width/e.cols,s=e.depth/e.rows;for(let c=0;c<e.cells.length;c++)if(e.cells[c]){let h=e.x-e.width/2+c%e.cols*r,d=e.z-e.depth/2+Math.floor(c/e.cols)*s;a.push(h,0,d,h,0,d+s,h+r,0,d,h+r,0,d,h,0,d+s,h+r,0,d+s)}let o=new Qt;o.setAttribute("position",new wt(a,3));let l=new At(o,new Kn({color:16767800,transparent:!0,opacity:.25,depthWrite:!1,side:on}));if(l.position.y=e.y+.006,n.add(l),t){let c=new At(new vr(.048,.067,36),new Kn({color:412313,side:on,depthTest:!1,transparent:!0,depthWrite:!1}));c.rotation.x=-Math.PI/2,c.position.set(t[0],t[1]+.012,t[2]),c.renderOrder=10,n.add(c)}this.draw()}atPoint(e){let t=this.canvas.getBoundingClientRect(),n=new Xe((e.clientX-t.x)/t.width*2-1,1-(e.clientY-t.y)/t.height*2),a=new Sr;if(a.setFromCamera(n,this.camera),this.guide){let s=a.intersectObject(this.guide.children[0],!1)[0];if(s){this.options.onPlace?.(s.point);return}}let r=a.intersectObjects([...this.objects.values()].map(s=>s.children[0]),!1)[0];r&&this.options.onPick?.(r.object.userData.key)}bind(){let e=this.canvas,t=null,n=null,a=new Map;e.onpointerdown=r=>{if(!(r.button>0)){if(e.setPointerCapture(r.pointerId),a.set(r.pointerId,[r.clientX,r.clientY]),a.size>1){t=null,n=null;return}t={x:r.clientX,y:r.clientY,t:this.yaw,p:this.pitch,d:0}}},e.onpointermove=r=>{if(!a.has(r.pointerId))return;if(a.set(r.pointerId,[r.clientX,r.clientY]),this.moving=!0,a.size===2){let[l,c]=[...a.values()],h=Math.hypot(l[0]-c[0],l[1]-c[1]);n&&h>1&&this.changeZoom(h/n),n=h;return}if(!t)return;let s=r.clientX-t.x,o=r.clientY-t.y;t.d=Math.max(t.d,Math.hypot(s,o)),t.d>4&&(this.yaw=t.t-s*.009,this.pitch=Xo(t.p+o*.007,.06,1.42),this.draw())},e.onpointerup=r=>{t&&t.d<5&&this.atPoint(r),t=null,a.delete(r.pointerId),n=null,this.rest()},e.onpointercancel=r=>{t=null,a.delete(r.pointerId),n=null,this.rest()},e.onwheel=r=>{!r.ctrlKey&&!e.matches(":focus")||(r.preventDefault(),this.changeZoom(Math.exp(-r.deltaY*.0015)))},e.onkeydown=r=>{switch(r.key){case"ArrowLeft":this.yaw-=.16;break;case"ArrowRight":this.yaw+=.16;break;case"ArrowUp":this.pitch=Xo(this.pitch+.12,.08,1.38);break;case"ArrowDown":this.pitch=Xo(this.pitch-.12,.08,1.38);break;case"+":case"=":this.changeZoom(1.16);break;case"-":this.changeZoom(.86);break;default:return}r.preventDefault(),this.draw()}}rest(){this.moving&&(this.moving=!1,this.draw())}draw(){if(this.shot||this.sheet){this.paint();return}this.raf||document.hidden||(this.raf=requestAnimationFrame(()=>{this.raf=0,this.paint()}))}paint(){let e=this.sheet?.width||(this.shot?this.canvas.width:this.canvas.clientWidth),t=this.sheet?.height||(this.shot?this.canvas.height:this.canvas.clientHeight);if(!e||!t||!this.background)return;let n=this.camera,a=e/t,r=this.shot||this.sheet?1:Math.min(this.cpu?1:1.7,devicePixelRatio||1,1550/Math.max(e,t)),s=this.setDef?.kind==="Outdoors",o=n===this.wide?s?8.84:10.4:14,l=Math.cos(this.pitch);n.position.set(o*l*Math.sin(this.yaw),o*Math.sin(this.pitch),o*l*Math.cos(this.yaw)).add(this.target),n.lookAt(this.target);let c;if(n===this.wide){let d=Math.max(0,Math.sin(this.pitch)-.18);c=s?Math.max((this.setDef.template||this.setDef.id)==="grove"?5.16:4.65,6.76/a,4.7+d*2.3):Math.max(5.86,8.57/a,5.59+d*3.65)}else if(this.setDef)c=Math.max(this.setDef.kind==="Outdoors"?5.92:6.61,9.22/a);else{let[d,u,p]=this.extent||[1,1,1],g=d*Math.abs(Math.cos(this.yaw))+p*Math.abs(Math.sin(this.yaw)),x=l*u+(p*Math.abs(Math.cos(this.yaw))+d*Math.abs(Math.sin(this.yaw)))*Math.sin(this.pitch);c=1.19*Math.max(this.size*.9,x,g/a)}c/=this.zoom,n===this.wide?(n.fov=2*Math.atan(c/(2*o))/Yu,n.aspect=a):(n.left=-c*a/2,n.right=c*a/2,n.top=c/2,n.bottom=-c/2),n.updateProjectionMatrix(),n.updateMatrixWorld(!0);let h=String(Math.cos(this.yaw)>.03)+String(Math.sin(this.yaw)>.03);h!==this.lastSide&&(this.dirty=!0,this.lastSide=h);for(let d of this.background?.children||[])d.name==="rear"&&(d.visible=Math.cos(this.yaw)>.03),d.name==="west"&&(d.visible=Math.sin(this.yaw)>.03);if(this.render){this.dirty&&(this.render.shadowMap.needsUpdate=!0),!this.shot&&(this.render.getPixelRatio()!==r||this.canvas.width!==Math.floor(e*r)||this.canvas.height!==Math.floor(t*r))?(this.render.setPixelRatio(r),this.render.setSize(e,t,!1)):this.shot&&this.render.setSize(e,t,!1);let d=!1;if(this.setDef&&this.land?.loaded)try{d=this.land.draw(n,this.background,this.objects,this.dirty,s,this.moving)}catch(u){this.fallback(this.land,u)}this.scene.background=this.options.transparent||d?null:new je(wn(this.setDef)),this.render.autoClear=!d,this.render.render(this.scene,n)}else{let d=this.background.children.filter(u=>u.visible&&u.name).map(u=>u.name).join("|");(this.dirty||this.face!==d)&&(this.cpu.set(by(this.scene)),this.face=d),this.canvas.style.background=wn(this.setDef),this.cpu.draw(new at().multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),n.matrixWorldInverse,e,t,r,!1,!1)}this.dirty=!1}photograph(e,t,n){if(this.canvas.closest("dialog")?.open)return!1;this.raf&&cancelAnimationFrame(this.raf),this.raf=0,this.sheet=n;try{if(this.set(e,t,!0,"scene"),this.render?.getContext().isContextLost())throw Error("3D preview interrupted.");return n.getContext("2d").drawImage(this.canvas,0,0,n.width,n.height),!0}finally{this.sheet=null,this.clear(),this.setDef=null,this.photos=[]}}destroy(){this.raf&&cancelAnimationFrame(this.raf),this.resize?.disconnect(),this.clear(),clearTimeout(this.release),this.restore&&this.canvas.removeEventListener("webglcontextrestored",this.restore),this.land?.dispose(),this.land=null,this.render?.dispose(),this.cpu?.dispose()}};function Ju(i){let e=document.createElement("canvas"),t=200,n=160,a=t/n,[r,s,o]=i.dims,l=1.15*Math.max((.9*r+.42*o)/a,.956*s+.275*(.92*o+.42*r)),c=new Mi(-l*a*.5,l*a*.5,l*.5,-l*.5,.01,75);c.position.set(3.8,s*.5+2.7,8.15),c.lookAt(0,s*.5,0),c.updateMatrixWorld(!0);let h=new Dr(e);h.set([{...i,material:{base:[1.1,1.07,1.04],image:i.bitmap,wrapS:33071,wrapT:33071}}]),h.draw(new at().multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse),c.matrixWorldInverse,t,n,1,!1,!1),h.dispose();let d=e.getContext("2d");return d.globalCompositeOperation="destination-over",d.fillStyle="#efefef",d.fillRect(0,0,t,n),e.toDataURL("image/webp",.86)}var Ha=matchMedia("(pointer:coarse)").matches,Zu=i=>'<span class="samples" aria-hidden="true">'+i.map(e=>'<i style="background:'+e+'"></i>').join("")+"</span>";function Yo(i,e){let n=(e.set?e.set.items.map(a=>a.id):[e.recipe.id]).slice(0,4).map(a=>An(i.items[a])).join("");return'<span class="stock-view '+(e.set?"rack":"solo")+'" aria-hidden="true">'+n+"</span>"}function $u(i,e,t){let n=new WeakMap,a=new Set,r=new Map,s=new Map,o=(Ha?5:11)*1024*1024,l=(Ha?5:12)*1024*1024,c=0,h=0,d=!1,u,p=!1,g=null,x=!1,m=document.createElement("canvas"),f=()=>x||document.hidden||p||!!document.querySelector("dialog[open]");function b(R,j){let q=R.get(j);return q&&(R.delete(j),R.set(j,q)),q}function w(R,j,q,ne){for(;R.size&&q()>j;){let F=R.keys().next().value,Z=R.get(F);R.delete(F),ne(Z)}}function y(R,j){if(s.has(R))return;let q=j.bitmap.data.byteLength+j.positions.byteLength+j.normals.byteLength+j.indices.byteLength+j.uvs.byteLength;q>l||(s.set(R,{m:j,bytes:q}),h+=q,w(s,l,()=>h,ne=>{h-=ne.bytes}))}function A(R,j){let q=r.get(R);q&&(c-=q.bytes,r.delete(R),URL.revokeObjectURL(q.url));let ne=URL.createObjectURL(j);return r.set(R,{url:ne,bytes:j.size}),c+=j.size,w(r,o,()=>c,F=>{c-=F.bytes,URL.revokeObjectURL(F.url)}),ne}let E=R=>a.has(R)&&R.isConnected&&!f();function T(){if(g&&E(g))return g;let R=null,j=1/0;for(let q of a){if(!q.isConnected){a.delete(q);continue}let ne=q.getBoundingClientRect();if(!ne.width||!ne.height||ne.top>innerHeight+650||ne.bottom<-345)continue;let F=Math.max(0,Math.min(innerHeight,ne.bottom)-Math.max(0,ne.top)),Z=F?Math.max(0,1-F/ne.height)*500+Math.abs(ne.top-innerHeight*.25)*.1:1600+(ne.bottom<0?-ne.bottom:ne.top-innerHeight);Z<j&&(R=q,j=Z)}return R}function U(R=70){d||u||f()||!a.size||(u=setTimeout(()=>{u=null,D()},R))}function M(R){z?.unobserve(R),a.delete(R),g===R&&(g=null)}async function v(R,j){let q=new Image;if(q.alt="",q.className="snapshot",q.decoding="async",q.src=j,await q.decode(),!R.isConnected)return;R.querySelector(".proof").replaceChildren(q),R.dataset.state="ready",M(R)}function I(R,j){R.isConnected&&(M(R),R.dataset.state="failed",R.querySelector("[data-retry]").hidden=!1,R.querySelector(".progress-label").textContent="Preview unavailable",R.querySelector("[data-retry]").title=String(j?.message||"Try again"))}function N(R,j){n.set(R,j);let q=b(r,j.key);if(q){v(R,q.url).catch(ne=>I(R,ne));return}z?z.observe(R):(a.add(R),U())}async function D(){if(d||f())return;let R=T();if(!R)return;let j=n.get(R);d=!0;try{let q=j.set||null,ne=q?Zr(i,q):[j.recipe],F=[];q&&t().prepareWorld()?.catch(()=>{});for(let ee=0;ee<ne.length;ee++){if(!E(R)||T()!==R)return;let fe=ne[ee],G=si(fe),$=b(s,G)?.m;$||(R.dataset.state="working",R.querySelector(".progress-label").textContent=q?"Rendering "+(ee+1)+" / "+ne.length:"Rendering",$=await e.preview(fe,void 0,ne.slice(ee+1,ee+(Ha?2:3))),y(G,$)),F.push({r:fe,m:$})}if(!E(R))return;let Z;if(q){let ee=t();if(ee.render&&await ee.prepareWorld(),!E(R))return;if(ee.render&&!ee.land?.loaded)throw Error("Landscape unavailable");if(await new Promise(fe=>requestAnimationFrame(fe)),!E(R)||T()!==R||(m.width=Ha?360:480,m.height=m.width*.75,!ee.photograph(q,F,m)))return;Z=await new Promise(fe=>m.toBlob(fe,"image/webp",.88))}else{if(await new Promise(ee=>requestAnimationFrame(ee)),!E(R)||(m.width=Ha?300:360,m.height=m.width*.8,!t().photograph(null,F,m)))return;Z=await new Promise(ee=>m.toBlob(ee,"image/webp",.9))}if(!Z?.size)throw Error("Could not draw a thumbnail");!x&&R.isConnected&&await v(R,A(j.key,Z))}catch(q){!x&&R.isConnected&&I(R,q)}finally{d=!1,R.dataset.state==="working"&&(R.dataset.state="queued",R.querySelector(".progress-label").textContent=j.set?"Piece guide":"Model family"),U(32)}}let z=typeof IntersectionObserver=="function"?new IntersectionObserver(R=>{for(let{target:j,isIntersecting:q}of R)q&&j.isConnected&&j.dataset.state!=="ready"?a.add(j):a.delete(j);U()},{rootMargin:Ha?"260px 0px 420px":"330px 0px 630px"}):null;z||addEventListener("scroll",()=>U(100),{passive:!0});let k=document.querySelector("#list");function H(R){let j=R.target.closest("[data-generated]");!j||!a.has(j)||(g=j,U(0))}k.addEventListener("pointerover",R=>{R.pointerType==="mouse"&&H(R)}),k.addEventListener("focusin",H);let Q=R=>{g&&!g.contains(R.relatedTarget)&&(g=null)};k.addEventListener("pointerout",Q),k.addEventListener("focusout",Q),k.addEventListener("click",R=>{let j=R.target.closest("[data-retry]");if(!j)return;let q=j.closest("[data-generated]");q.dataset.state="queued",j.hidden=!0,q.querySelector(".progress-label").textContent=n.get(q).set?"Piece guide":"Model family";let ne=r.get(n.get(q).key);ne&&(URL.revokeObjectURL(ne.url),c-=ne.bytes,r.delete(n.get(q).key)),N(q,n.get(q)),q.querySelector(".tile").focus({preventScroll:!0})});for(let R of document.querySelectorAll("dialog"))R.addEventListener("close",()=>U(200));return document.addEventListener("visibilitychange",()=>U(120)),addEventListener("pagehide",R=>{if(p=!0,!R.persisted){x=!0,z?.disconnect(),clearTimeout(u);for(let j of r.values())URL.revokeObjectURL(j.url);r.clear(),s.clear(),a.clear()}}),addEventListener("pageshow",()=>{p=!1,U()}),{register:N,reset(){g=null,z?.disconnect(),a.clear()},cached:R=>b(s,si(R))?.m,still:R=>{let j=b(r,R);return j?'<img alt="" class="screen-shot" src="'+He(j.url)+'">':""}}}var yy=[["Rooms","house"],["Studios","scissors"],["Gardens","sprout"],["Outdoors","tree"]],xy=[["Furniture","house"],["Housewares","box"],["Kitchen & bath","bucket_fill"],["Pantry","shopping_bag"],["Lamps","light"],["Ceramics","beaker"],["Plush figures","paw_print"],["Toys","cat"],["Knitting & sewing","scissors"],["Art studio","palette"],["Model workshop","hammer"],["Study","desktop"],["Houseplants","sprout"],["Flowers","stars"],["Trees","tree"],["Garden","sprout"],["Stone & minerals","pickaxe"],["Gems & idols","gem"]],vy={bedroom:"A patchwork bed, a bedside lamp and a late-night mug.",gallery:"Three decorative swords on wooden stands, with a bench and a cluster of crystals.",bathroom:"A tidy vanity, soft towels and an almost spotless clawfoot tub.",kitchen:"Breakfast for two, with a few jars to spare.",plants:"Six potted plants for the sunniest spot in the house.",gems:"A pocket-sized quarry of crystals, stones and carved idols.",lounge:"A spot in the sun for a sofa and a very good book.",knitting:"Colourful yarn, a favourite chair and a project on the go.",display:"A shelf of soft friends. Assemble it your way.",grove:"Blossoms, bamboo and a bench beneath the branches.",ceramics:"A potter\u2019s workspace, from wheel to glazed vase.",sew:"A corner for fabric, thread and small repairs.",laundry:"A place to fold, sort and put everything away."},Ku={Rooms:"At home",Studios:"Hobbies & craft",Gardens:"Plant rooms",Outdoors:"Outside"};function Qu(i,e,t){let n=Object.values(i.items),a=[0,12,2,7,3,4,6,5,1],r="sets",s="",o="",l="featured",c=0,h=!1,d=n.map(F=>{let Z=cc(i,F.id),ee=zn(Z,i);return{k:F,r:Z,title:ee,words:[ee,F.name,F.category,F.group,F.words,F.id].join(" ")}});for(let F of kt)F.keywords=[F.name,F.title,F.room,F.search,...F.items.flatMap(Z=>[i.items[Z.id].name,Z.label,...(Z.items||[]).map(ee=>i.items[ee.id].name)])].join(" ");function u(){let F=(ee,fe,G,$,pe=0,_e="")=>`<button data-section="${fe}" data-value="${He(ee)}" class="aisle ${_e}" aria-pressed="${!o&&s===ee&&r===fe}">${Ke($==="light"?"stars":$)}<span>${He(G)}</span>${pe?" <small>"+pe+"+</small>":""}</button>`,Z=`<h3>Collections</h3>${F("","sets","All room sets","grid_fine",kt.length,"parent")}${yy.map(([ee,fe])=>F(ee,"sets",Ku[ee],fe,kt.filter(G=>G.kind===ee).length)).join("")}
  <button class="design-card" data-piece="dshelves"><img width="768" height="576" alt="" src="./media/display-single.webp"><span>Build a cabinet ${Ke("arrow_right")}</span></button>
  <h3>Individual pieces</h3>${F("","pieces","All pieces","cube",n.length,"parent")}${xy.map(([ee,fe])=>F(ee,"pieces",ee,fe,n.filter(G=>G.category===ee).length)).join("")}`;ae("#aisles").innerHTML=Z,ae("#filter-groups").innerHTML=Z}function p(){let F=kt[a[c]];if(s||o||r!=="sets"){ae("#feature").innerHTML="";return}ae("#feature").innerHTML=`<article class="hero" style="--pic:${wn(F)}">
   <div class="info"><span class="eyebrow">Sims 4 d\xE9cor &nbsp;/&nbsp; Set ${F.number}</span>
   <h2>${He(F.title)}</h2><p>${He(vy[F.id])}</p>
   <button class="btn black" data-set="${F.id}">Explore ${F.items.length} pieces ${Ke("arrow_right")}</button>
   <div class="pager">${Vn("arrow_left","Previous room",'data-step="-1"')}<span>${F.name}</span>${Vn("arrow_right","Next room",'data-step="1"')}</div></div>
   <button class="feature-art" data-set="${F.id}" aria-label="Explore ${He(F.name)}"><img src="./media/${F.id}.webp?v=valley03" width="768" height="576" fetchpriority="high" alt="${He(F.title)}"></button>
  </article>
  <div class="strap"><span>${Ke("gift")}Free experimental studio</span><span>${Ke("box")}Static floor d\xE9cor</span><span>${Ke("beaker")}In-game placement unverified</span></div>`}function g(F){return`<button class="tile set" data-set="${F.id}"><span class="tile-art" style="background-color:${wn(F)}">${sa(F)}</span>
  <span class="tile-copy"><span class="eyebrow">${F.name} \xB7 ${F.number}</span><b>${He(F.title)}</b><span>${F.room} \xB7 ${F.items.length} pieces</span>${Ke("arrow_up_right")}</span></button>`}function x({k:F,r:Z}){return`<button class="tile unit" data-piece="${F.id}">${An(F)}<span class="tile-copy">${ra(Z,i)}<span>${F.rows.length} designs</span>${Ke("arrow_up_right")}</span></button>`}let m=ae("#list"),f=ae("#more"),b=new Map,w=new Map,y=(F,Z)=>F.localeCompare(Z,"en",{sensitivity:"base"}),A=(F,Z)=>l==="title"?y(F.title,Z.title):l==="many"?Z.items.length-F.items.length:0,E=(F,Z)=>l==="title"?y(F.k.name,Z.k.name):l==="many"?Z.k.rows.length-F.k.rows.length:0,T,U,M=F=>{let Z=F.key;b.set(Z,F),w.has(Z)||(w.size>=1800&&w.delete(w.keys().next().value),w.set(Z,F))};function v(F){let{set:Z,recipe:ee,key:fe,way:G,colours:$}=F,pe=Z?'<span class="eyebrow">'+He(Z.name)+"</span><b>"+He(Z.title)+"</b><span>"+He(Z.room)+" \xB7 "+Z.items.length+" pieces</span>":ra(ee,i)+"<span>"+He(i.items[ee.id].labels?.[ee.variant]||G)+" \xB7 "+es(ee.price)+"</span>",_e=Z?Z.title:zn(ee,i),xe=Z?'data-set="'+fe+'"':'data-piece="'+fe+'" data-product="'+ee.id+'"';return'<article class="edition" data-generated="'+fe+'" data-state="queued"><button class="tile '+(Z?"set":"unit")+'" '+xe+'><span class="proof" style="--paper:'+(Z?wn(Z):"#e8f0fc")+'">'+Yo(i,F)+'<span class="progress-label" aria-hidden="true">'+(Z?"Piece guide":"Model family")+'</span></span><span class="tile-copy">'+pe+(Z?Zu($):Ke("arrow_up_right"))+'</span></button><button class="retry" hidden data-retry aria-label="Retry preview of '+He(_e)+'">'+Ke("arrows_clockwise")+"Retry</button></article>"}let I=F=>({set:F,key:F.id,colours:F.colours,words:[F.id,F.name,F.title,F.room].join(" ")});function N(){let F=T.rooms;for(;F.length;){let Z=T.roomAt++,ee=F[Z%F.length],fe=1+Math.floor(Z/F.length),G=gc(i,ee,fe);if(!b.has(G.id))return I(G)}}function D(){let F=T.makers;for(;F.length;){let Z=T.itemAt++,ee=F[Z%F.length].k,fe=1+Math.floor(Z/F.length),G=mc(i,ee.id,fe);if(!b.has(G.key))return{...G,k:ee,words:[G.key,zn(G.recipe,i),G.way,ee.labels?.[G.recipe.variant]].join(" ")}}}function z(F,Z,ee=!1){let fe="",G=[],$=le=>(M(le),G.push(le),v(le));for(let le of F)fe+=le.set?$(le):g(le);if(F.length&&Z.length&&ee&&(fe+='<h3 class="subhead">Individual pieces</h3>'),Z.length){let le=Z.map(Je=>Je.recipe?$(Je):x(Je)).join("");T.solo&&!ee?m.querySelector(".products").insertAdjacentHTML("beforeend",le):fe+='<div class="products">'+le+"</div>"}fe&&m.insertAdjacentHTML("beforeend",fe);let pe=T.solo?m.querySelector(".products"):m;if(G.length)for(let le of pe.querySelectorAll(".edition:not([data-mounted])"))le.dataset.mounted="",t.register(le,b.get(le.dataset.generated));T.total+=F.length+Z.length,m.dataset.batch=String(T.batch),T.total||(m.innerHTML='<div class="nothing">'+Ke("magnifying_glass")+"<h3>No match in this showroom</h3>"+Jt("Browse all sets","grid_fine",'data-section="sets" data-value=""')+"</div>");let _e=o?"Results":Ku[s]||s||(r==="sets"?"All room sets":"All pieces"),xe=Math.max(T.base,T.total);ae("#heading").innerHTML=He(_e)+' <span aria-label="'+xe+(T.canGrow?" or more":"")+'">'+Ka(xe)+(T.canGrow?"+":"")+"</span>",ee||(ae("#arrived").textContent=Z.length+F.length+" more designs added. "+T.total+" shown.")}function k(F=!1){if(!T?.canGrow||T.appending||!F&&(document.hidden||document.querySelector("dialog[open]")||h))return;T.appending=!0;let Z=T.total,ee=T;try{let fe=T.rooms.length&&T.makers.length,G=[],$=[],pe=T.rooms.length?fe?3:6:0,_e=T.makers.length?fe?8:12:0;for(let le=0;le<pe;le++)G.push(N());let xe=T.goods.slice(T.start,T.start+Math.floor(_e*2/3));T.start+=xe.length;for(let le=0;le<_e-xe.length;le++)$.push(D());$.push(...xe),l!=="featured"&&(G.sort((le,Je)=>A(le.set,Je.set)),$.sort(E)),T.batch++,z(G,$),F&&m.querySelectorAll(".tile")[Z]?.focus({preventScroll:!1})}catch(fe){console.warn("Showroom pagination",fe),ae("#arrived").textContent="More designs could not load. Select Show more to retry.",h=!0,ae("#auto").textContent="Resume automatic loading"}finally{requestAnimationFrame(()=>{ee.appending=!1})}}function H(){U?.disconnect(),t.reset(),b.clear(),m.replaceChildren(),f.replaceChildren(),u(),p();let F=kt.filter(le=>o?Qa(le.keywords,o):r==="sets"&&(!s||le.kind===s)),Z=d.filter(le=>o?Qa(le.words,o):r==="pieces"&&(!s||s===le.k.category));l==="featured"&&F.length>2&&F[F.length-1]?.id==="gallery"&&F.splice(1,0,F.pop()),F.sort(A),Z.sort(E);let ee=Za.filter(le=>o?Qa([le.title,le.room,le.search,le.kind].join(" "),o):r==="sets"&&(!s||s===le.kind)),fe=["blockbed","armchair","sofa","bench","plmonstera","potteryvase","plrose","knitbasket","sworddisplay","coffeetable","trgemstone","monsterpenguin","dresser","knitpouf","knitchair","plblossom"],G=[...Z],$=le=>{let Je=fe.indexOf(le.id);return Je<0?100:Je};l==="featured"&&G.sort((le,Je)=>$(le.k)-$(Je.k));let pe=o?[...w.values()].filter(le=>Qa(le.words,o)).slice(-12):[],_e=[...F,...pe.filter(le=>le.set)],xe=[...pe.filter(le=>le.recipe),...Z.slice(0,24)];if(l!=="featured"&&(_e.sort((le,Je)=>A(le.set||le,Je.set||Je)),xe.sort(E)),T={rooms:ee,goods:Z,makers:G,roomAt:0,itemAt:0,start:Math.min(24,Z.length),total:0,batch:0,base:F.length+Z.length+pe.length,appending:!1,solo:!ee.length&&!_e.length&&!!xe.length,canGrow:!!(ee.length||G.length)},ae("#order").lastElementChild.textContent=r==="pieces"&&!o?"Most designs":"Most pieces",ae("#order").title="Sort the collection and each new group of designs",T.canGrow)if(f.innerHTML='<div class="loader">'+Jt("Show more","plus","data-more","primary")+'<button class="page-mode" id="auto">'+(h?"Resume automatic loading":"Pause automatic loading")+'</button><button class="page-mode" data-top>Back to top</button></div><span role="status" class="visually" id="arrived"></span>',ae("#auto").onclick=()=>{h=!h,ae("#auto").textContent=h?"Resume automatic loading":"Pause automatic loading",h||k(!0)},typeof IntersectionObserver=="function"){let le=T;U=new IntersectionObserver(Je=>{T===le&&Je.some(P=>P.isIntersecting)&&k()},{rootMargin:"0px 0px "+(matchMedia("(pointer:coarse)").matches?540:820)+"px"}),U.observe(f)}else ae("#auto").hidden=!0;z(_e,xe,!0),!T.total&&T.canGrow&&k(!0)}document.addEventListener("click",F=>{let Z=F.target.closest("button");if(!Z||Z.closest("#studio,#cart,#receipt"))return;let ee=Z.dataset;if("step"in ee){c=(c+Number(ee.step)+a.length)%a.length,p(),ae('#feature [data-step="'+ee.step+'"]').focus({preventScroll:!0});return}if("section"in ee){r=ee.section,s=ee.value,o="",ae("#find").value="",ae("#filter-panel").close(),H(),window.scrollTo(0,0);return}if("set"in ee||"piece"in ee){ae("#filter-panel").close();let fe=b.get(ee.set||ee.piece);fe?e(fe.set||null,fe.recipe||null):e(ee.set?kt.find(G=>G.id===ee.set):null,ee.piece?cc(i,ee.piece):null);return}"more"in ee&&k(!0),"top"in ee&&(window.scrollTo(0,0),ae(".sign").focus({preventScroll:!0}))});let Q=ae(".g-nav"),R=()=>ae("#ready").style.setProperty("--bar-height",Q.getBoundingClientRect().height+"px");R(),typeof ResizeObserver=="function"&&new ResizeObserver(R).observe(Q);let j=ae("#jump"),q=()=>{let F=scrollY>innerHeight*.92;j.hidden===F&&(j.hidden=!F)};addEventListener("scroll",q,{passive:!0}),q(),ae("#filter").onclick=()=>oa(ae("#filter-panel")),ae("#find").oninput=F=>{o=Kr(F.target.value),H(),window.scrollTo(0,0)},ae("#order").onchange=F=>{l=F.target.value,H()},ae("#ready").hidden=!1,ae("#loading").hidden=!0,H();let ne=new URLSearchParams(location.search).get("set");if(ne){let F=kt.find(Z=>Z.id===ne)||bc(i,ne);F&&e(F,null)}}var Jo="/grug-flatpack/";var _y=new Set(["plants","hobby-pottery","hobby-sewing","hobby-knitting","hobby-painting","hobby-model-kits","hobby-aquariums","hobby-stained-glass","shelf","displays","monsters","fixtures","terrain","treasure","globes","kitchen","computers","workplaces"]),My=new Set(["computers","displays","fixtures","hobby-aquariums","hobby-knitting","hobby-model-kits","hobby-painting","hobby-pottery","hobby-sewing","hobby-stained-glass","shelf","treasure","workplaces"]);function wy(i,e,{node:t,pos:n,nrm:a,uv:r,idx:s,set:o}){if(My.has(i)&&t!=null){let l=e?.[t]?.pivot;if(!l||l.length!==3||!Array.from(l).every(Number.isFinite))throw Error("Invalid part pivot.");if(l[0]||l[1]||l[2]){let c=n.slice();for(let h=0;h<c.length;h+=3)c[h]+=l[0],c[h+1]+=l[1],c[h+2]+=l[2];n=c}}return{pos:n,nrm:a,uv:r,idx:s,set:o}}var Dn=[],Va=[],Sy=0,Ey=matchMedia("(pointer:coarse)").matches,Ty=navigator.hardwareConcurrency<=2||navigator.deviceMemory<=2,$l=Ty?1:Ey?2:Math.min(3,Math.max(1,(navigator.hardwareConcurrency||4)-1));function Kl(i){let e=Dn.indexOf(i);e>=0&&Dn.splice(e,1),clearTimeout(i.timer),i.w.terminate()}function ef(){for(let i of Va.splice(0))i.fail(new DOMException("Cancelled","AbortError"));for(let i of[...Dn])i.job?.fail(new DOMException("Cancelled","AbortError")),Kl(i)}function Ay(i){let e=Dn.find(r=>!r.job&&r.pack===i);if(e)return e;if(Dn.length>=$l){let r=Dn.find(s=>!s.job);if(!r)return null;Kl(r)}let t=i==="plants"?Jo+"greenhouse.js":"/asset-studio/gens/"+i+".js",n=new Worker(t,{name:"Grug "+i}),a={pack:i,w:n,job:null};return Dn.push(a),a}function Zl(){for(;Va.length;){let i=Va[0],e;try{e=Ay(i.pack)}catch(r){Va.shift(),i.fail(r);continue}if(!e)break;Va.shift(),e.job=i;let t=e.w,n=r=>{e.job===i&&(e.job=null,Kl(e),i.fail(Error(r)),Zl())};e.timer=setTimeout(()=>n("This design took too long. Try a different variation."),65e3),t.onerror=r=>{r.preventDefault(),n(r.message||"The generator could not open. Check your connection.")},t.onmessage=({data:r})=>{if(!(r.id!==i.id||e.job!==i)){if(r.err){n(r.err.split(`
`)[0]);return}if(r.ask){n("A dependent model is unavailable in this edition.");return}if(r.r)try{let{prims:s,S:o,px:l}=r.r,c={prims:s.map(h=>wy(i.pack,r.r.nodes,h)),S:o,px:l};clearTimeout(e.timer),e.job=null,Dn.splice(Dn.indexOf(e),1),Dn.push(e),i.ok(c),Zl()}catch{n("This preset has no complete painted model. Try another design.")}}};let a=i.pack==="plants";t.postMessage({id:i.id,op:"make",q:{...i.q,quick:!a,software:a,whole:!1,file:!1},wide:!1,size:1})}}async function tf(i,e){if(!_y.has(i))throw Error("Unknown generator.");return new Promise((t,n)=>{Va.push({id:++Sy,pack:i,q:e,ok:t,fail:n}),Zl()})}function Ql(i,e=new Set){if(i&&typeof i=="object")if(i instanceof ArrayBuffer)e.add(i);else if(ArrayBuffer.isView(i))e.add(i.buffer);else for(let t of Object.values(i))Ql(t,e);return[...e]}var Zo=class{constructor(e){this.lib=e,this.id=0,this.pending=new Map}start(){let e=this.w=new Worker(Jo+"assembly.js",{name:"Grug assembly"});e.onmessage=async({data:t})=>{if(t.kind==="source"){try{let a=await tf(t.pack,t.q);e.postMessage({kind:"source",id:t.id,raw:a},Ql(a))}catch(a){e.postMessage({kind:"source",id:t.id,error:a.message})}return}let n=this.pending.get(t.id);if(n){if(t.kind==="progress"){n.progress?.(t.message);return}this.pending.delete(t.id),t.kind==="fail"?(console.warn("Flatpack:",t.error,t.where),n.fail(Error(t.error))):n.ok(t.data)}},e.onerror=t=>{t.preventDefault(),this.dispose(t.message||"The local workshop needs to restart. Try again.",!0)},this.w.postMessage({kind:"init",lib:this.lib,lanes:$l,small:matchMedia("(pointer:coarse)").matches})}send(e,t,n){if(!this.w)try{this.start()}catch(s){return Promise.reject(s)}let a=++this.id,r=new Promise((s,o)=>{this.pending.set(a,{ok:s,fail:o,progress:n,kind:e}),this.w.postMessage({kind:e,id:a,...t})});return r.cancel=()=>this.cancel(a),r}preview(e,t,n=[]){return this.send("preview",{recipe:e,next:n},t)}pack(e,t){return this.send("package",{items:e},t)}cancel(e){let t=this.pending.get(e);t&&(this.pending.delete(e),t.fail(new DOMException("Cancelled","AbortError")),this.w?.postMessage({kind:"cancel",id:e}))}dispose(e="Cancelled",t=!1){for(let n of this.pending.values())n.fail(t?new Error(e):new DOMException(e,"AbortError"));this.pending.clear(),this.w?.terminate(),this.w=null,ef()}};var Sn=ae("#studio"),th=ae("#cart"),en=ae("#controls"),Qi=ae("#items"),Ko=!1,_t,Vr,cn,st=null,Pt=[],Qe="scene",Gr=0,ai=-1,et={},qt=[],Ga=null,St=null,Fr=0,sf=0,Wr,jr=null,of="",cf=!1,lf=new Map,ft=()=>Pt[Gr],hf=()=>cn??=new qo(ae("#room"),{onPick:Iy,onPlace:Uy}),df=()=>JSON.stringify(Pt.map(({r:i,on:e})=>({r:i,on:e})));function uf(){if(!jr||!Pt.length||ai>=0)return;let i=df();i!==of&&lf.set(jr,i)}function ff(i,e,t){return i?.generated||e?.key?.startsWith("g4-")||e?.key?.startsWith("r4-")?(!cf&&t<0&&(i||!e?.key.startsWith("r4-"))?Wr.still(i?.id||e?.key):"")||'<div class="model-progress">'+Yo(_t,{set:i,recipe:e})+"<span>Preparing the 3D preview</span></div>":i?sa(i):e.cabinet&&t<0?'<img src="./media/display-single.webp" width="768" height="576" alt="">':An(_t.items[e.id])}var Si=()=>Pt.filter(i=>i.on),eh=(i,e,t)=>Math.min(t,Math.max(e,i)),nf=(i,e="")=>({r:Ni(i),m:null,key:null,on:!0,shot:e,error:"",before:null}),ln=(i="")=>{let e=ae("#problem");e.hidden=!i,e.textContent=i};function af(i,e){i.dataset.default===void 0&&(i.dataset.default=i.innerHTML),i.innerHTML=e||i.dataset.default}function Br(i,e=!1){ae("#status").textContent=i,ae("#status").classList.toggle("working",e)}function Cy(){Qr(".amount").forEach(i=>i.textContent=qt.length)}function nh(i,e=null,t=-1){if(St)return;uf(),ec(),Ko=!1,st=i,ai=t,Gr=0,jr=t<0?st?.id||e.key:null;let n=lf.get(jr);cf=!!n,Pt=n?JSON.parse(n).map(({r:a,on:r})=>({...nf(a),on:r})):(st?Zr(_t,st):[e]).map(a=>nf(a)),of=df(),Ko=!!(st?.generated&&!Wr.still(st.id)),st||(e=Pt[0].r),et={group:0,u:0,v:0,child:null,spot:"host.top"},Qe=st?"scene":"piece",ae("#project").textContent=st?st.title:zn(e,_t),ae("#project-type").textContent=st?st.name+" \xB7 "+st.room:_t.items[e.id].category,ae("#ref").textContent=st?st.number:"01",ae("#ref").classList.toggle("long",!!st&&st.number.length>2),ae("#studio [data-bag]").hidden=ai>=0,ae("#still").innerHTML=ff(st,e,t),ae("#still").hidden=!1,ae("#scene").style.background=wn(st),ln(),oa(Sn),hf(),cn.clear(),st&&cn.prepareWorld(),st&&!Si().length&&ea(!0),ri(!0),Ei()}function Iy(i){if(Qe!=="scene"||St)return;let e=Pt.findIndex(t=>t.r.key===i);e>=0&&zr("piece",e)}function zr(i,e=Gr){!Pt[e]||St||i==="surface"&&!Pt[e].m?.surfaces?.length||(Gr=e,Qe=i,i==="surface"&&(et={child:ft().r.decor[0]?.uid,spot:"host.top",u:0,v:0,group:0}),ln(),ri(!0),ea(!0),Ei())}function Wa(){let i=Qe==="scene"?Si():[ft()],e=!!St||!i.length||i.some(n=>!n.m||n.key!==si(n.r)||n.error)||i.some(n=>!oi(n.r.price)),t=i.length;ae("#put").disabled=e,ae("#take").disabled=e,ae("#put").innerHTML=Ke("shopping_bag")+(ai>=0?"Save to cart":"Add "+(t||"")+" to cart"),ae("#take").innerHTML=Ke("arrow_down_to_bracket")+(St?"Preparing\u2026":"Download .package"),ae("#take").title="Export "+t+" selected "+(t===1?"object":"objects")+" as one .package",ae("#disclaimer").textContent="Experimental \xB7 Static floor d\xE9cor \xB7 In-game placement unverified",ae("#units").textContent=Qe==="scene"?Si().length+" of "+Pt.length:ft().m?ft().m.dims.map(n=>n.toFixed(2)).join(" \xD7 ")+" tiles":""}function ri(i=!1){let e=i?0:en.scrollTop,t=[...en.querySelectorAll("details[open]")].map(r=>r.className),n=ft();if(!n)return;if(en.innerHTML=Qe==="scene"?Rh(Pt,st,_t):Qe==="surface"?Dh(n,_t,et):Lh(n,Gr,_t,st,ai),!i)for(let r of en.querySelectorAll("details"))t.includes(r.className)&&(r.open=!0);let a=(r,s,o)=>`<button data-mode="${r}" aria-pressed="${Qe===r}">${Ke(o)}${He(s)}</button>`;ae("#modes").innerHTML=(st?a("scene","Room","house"):"")+(st||Qe==="surface"?a("piece","Piece","cube"):'<span class="eyebrow">3D preview</span>')+(Qe!=="scene"&&n.m?.surfaces?.length?a("surface","Style surface","move"):""),st||(ae("#project").textContent=zn(n.r,_t)),en.scrollTop=e,Wa(),Qe==="surface"&&wc(n,et)}function Qo(){if(Qe!=="surface")return;let{plane:i,placement:e}=Cn(ft(),et);cn.showPlane(i,e?.position||[i.x+i.width*.5*et.u,i.y,i.z+i.depth*.5*et.v])}function ea(i=!1){let e=Qe==="scene"?Si():[ft()],t=e.filter(a=>a.m),n=Qe==="scene"?st:null;ae("#scene").style.background=wn(n),ae("#still").hidden=!!(t.length||!e.length),!t.length&&e.length&&(ae("#still").innerHTML=ff(n,ft().r,ai)),cn.set(n,t,i,Qe),Qo()}function ec(){clearTimeout(sf),Fr++,Ga?.cancel?.(),Ga=null}var Or=i=>i.m&&i.key===si(i.r)&&!i.error;function Ry(){!Sn.open||Qe!=="scene"||ae("#still").hidden||(Ko=!0,Si().some(Or)&&ea(!1))}for(let i of["pointerdown","wheel","keydown"])ae("#room").addEventListener(i,Ry,{capture:!0});function Ei(){if(!Sn.open||St||Ga)return;let i=Qe==="scene"?Si():[ft()],e=i.filter(c=>!Or(c)&&!c.error),t=e.find(c=>!c.r.decor.length&&c.r.arrange!=="bed"&&["furniture","packshack"].includes(_t.items[c.r.id].pack))||e[0];if(!t){Wa();let c=i.find(d=>d.error);if(c){ln(c.error),ae("#problem").insertAdjacentHTML("beforeend",' <button type="button" class="link" data-rebuild>Retry</button>'),Br("Retry or choose a different design");return}let h=Qe==="surface"?"Tap a surface to place":Qe==="scene"?"Drag to orbit \xB7 Select a piece":"Drag to orbit \xB7 Pinch to zoom";Br(i.length?cn.cpu?"Software preview \xB7 "+h:h:"Select a piece to add it to the room");return}let n=++Fr,a=si(t.r),r=i.filter(Or).length,s=c=>{n===Fr&&Sn.open&&Br((i.length>1?r+1+"/"+i.length+" \xB7 ":"")+c,!0)};s("Generating "+Bn(t.r,_t));let o=Wr.cached(t.r),l=Ga=o?Promise.resolve(o):Vr.preview(t.r,s,i.filter(c=>c!==t&&!Or(c)&&!c.error).slice(0,3).map(c=>c.r));l.then(c=>{if(!(n!==Fr||!Sn.open||a!==si(t.r))){t.m=c,t.key=a,t.before=Ni(t.r),t.error="";try{t.shot=Ju(c);let h=en.querySelector('.open-part[data-edit="'+Pt.indexOf(t)+'"] .thumb');if(h){let d=new Image;d.src=t.shot,d.className="thumb",d.alt="",h.replaceWith(d)}}catch{}Qe==="surface"&&!c.surfaces.length&&(Qe="piece"),Qe!=="scene"&&ft()===t&&ri(),(Qe!=="scene"||Ko||i.every(Or)||ae("#still").hidden)&&ea(!1)}}).catch(c=>{if(c.name==="AbortError"||n!==Fr)return;let h=Bn(t.r,_t)+" \xB7 "+c.message;if(t.before){let d=t.r.price;t.r=Ni(t.before),t.r.price=d,Qe==="surface"&&!t.r.decor.some(u=>u.uid===et.child)&&(et.child=null),ln(h+" Restored the previous design.")}else t.error=h,ln(h);ri(),ea()}).finally(()=>{Ga===l&&(Ga=null,Ei())}),Wa()}function Fn(i,e=!1){if(St)return;let t=ft();ec(),ln(),i(t.r),t.error="",t.shot="",ri(e),Br("Updating preview",!0),sf=setTimeout(Ei,65)}function pf(i,e){if(Qe!=="surface"||St)return;let{c:t}=Cn(ft(),et),n={u:Math.round(eh(i,-1,1)*100)/100,v:Math.round(eh(e,-1,1)*100)/100};if(!t){Object.assign(et,n),wc(ft(),et),Qo();return}Fn(()=>Object.assign(t,n))}function Uy(i){if(Qe!=="surface")return;let{plane:e}=Cn(ft(),et);pf(2*(i.x-e.x)/e.width,2*(i.z-e.z)/e.depth)}function $i(){return Qe==="surface"?Cn(ft(),et).c:ft().r}function rf(i,e=!1){if(ft().r.decor.length>=24){ln("Up to 24 accessories fit in one display.");return}let{c:t,plane:n,slot:a}=Cn(ft(),et),r=ft().r,s=r.decor.reduce((h,d)=>Math.max(h,parseInt(d.uid.slice(1),10)),0)+1,o=t?t.u:et.u,l=t?t.v:et.v;t&&(o+=.48,o>.92&&(o=-.72));let c=e?Ni(t):ia(_t,{id:i,size:Math.min(.32,Math.max(.11,n.depth*.65))},s);Object.assign(c,{uid:"p"+s,u:o,v:l,parent:a.parent,surface:n.id}),et.child=c.uid,Fn(()=>r.decor.push(c),!0)}function Py(){let i=ft().r,e=new Set([et.child]);for(let n of i.decor)e.has(n.parent)&&e.add(n.uid);let{c:t}=Cn(ft(),et);et.spot=t.parent+"."+t.surface,et.u=t.u,et.v=t.v,et.child=null,Fn(()=>{i.decor=i.decor.filter(n=>!e.has(n.uid))},!0)}function Ny(i,e){Fn(t=>{if(i==="preset"){t.cabinet=sc(e),oc(_t,t);return}if((i==="rows"||i==="cols")&&(e=Number(e)),t.cabinet[i]=e,i==="rows")for(let n of t.decor)n.parent==="host"&&n.surface!=="top"&&Number(n.surface.slice(1))>=e&&(n.surface="top");if(i==="cols")for(let n of t.decor)n.parent==="host"&&n.surface!=="top"&&(n.u=eh(n.u,-.94,.94))})}function ky(i){i==="reset"?cn.reset():cn.changeZoom(i==="in"?1.16:1/1.16)}Sn.addEventListener("click",i=>{let e=i.target.closest("button");if(!e||St)return;let t=e.dataset;if("rebuild"in t){for(let n of Pt)n.error="";ln(),Ei();return}if("edit"in t&&zr("piece",Number(t.edit)),"style"in t&&zr("surface"),"mode"in t&&t.mode!==Qe&&zr(t.mode),"all"in t){for(let n of Pt)n.on=t.all==="true";ri(),ea(!1),Ei()}"related"in t&&nh(kt.find(n=>n.id===t.related)),"view"in t&&ky(t.view),"focus"in t&&cn.focus(Cn(ft(),et).plane),"tint"in t&&Fn(()=>{let n=$i();n.tint=t.tint||null,!t.tint&&n.finish&&(n.finish="original")}),"add"in t&&rf(t.add),"del"in t&&Py(),"copy"in t&&rf($i().id,!0),"alone"in t&&ah([ft()],"item")});en.addEventListener("input",i=>{let e=i.target,t=e.dataset;if("slide"in t){let n=e.closest("label").querySelector("output");n.textContent=e.value+n.dataset.unit}"price"in t&&(Pt[+t.price].r.price=e.valueAsNumber,Wa())});en.addEventListener("change",i=>{if(St)return;let e=i.target,t=e.dataset,n=e.value;if("choose"in t){let a=Pt[+t.choose];if(a.on=e.checked,!a.on&&Qe!=="scene"){zr("scene");return}a.on&&(a.error=""),ln(),ri(),ea(!1),Ei()}else if("price"in t)oi(e.valueAsNumber)||(e.value="0",Pt[+t.price].r.price=0,ln("Use a whole Simoleon amount from 0 to 999,999. Reset to \xA70.")),Wa();else if("frame"in t)Ny(t.frame,n);else if("slide"in t)Fn(()=>{$i()[t.slide]=Number(n)});else if("change"in t)Fn(()=>{let a=$i();t.change==="variant"?(a.variant=Number(n),a.edits={}):a[t.change]=e.type==="checkbox"?e.checked:n});else if("param"in t)Fn(()=>{$i().edits[t.param]=n});else if("colour"in t)Fn(()=>{$i().tint=n});else if("who"in t)et.child=n||null,ri(),Qo();else if("where"in t){et.spot=n,et.u=et.v=0;let a=$i();if(a){let[r,s]=n.split(".");Fn(()=>Object.assign(a,{parent:r,surface:s,lift:0,u:0,v:0}))}else ri(),Qo()}else"clutter"in t&&(et.group=Number(n),ae("#clutter").innerHTML=Mc(_t,et.group))});var Hr;en.addEventListener("pointerdown",i=>{let e=i.target.closest("#map canvas");!e||St||(e.setPointerCapture(i.pointerId),Hr=e)});en.addEventListener("pointerup",i=>{if(!Hr)return;let e=Hr.getBoundingClientRect();Hr=null,pf(2*(i.clientX-e.left)/e.width-1,2*(i.clientY-e.top)/e.height-1)});en.addEventListener("pointercancel",()=>{Hr=null});function tc(){if(St)return;let i=qt.length;ae("#bag-title").textContent="Your cart \xB7 "+i,Qi.innerHTML=i?`<p class="muted">${i} ${i===1?"entry":"separate entries"} in one .package. The \xA7 amounts are Simoleons.</p>
  <div class="parts">${qt.map((e,t)=>_c(e,t,_t,!0)).join("")}</div>
  <div class="bag-tools">${Jt("Keep browsing","plus","data-dismiss")}${Jt("Save recipe","floppy_disk","data-recipe")}</div>
  <p class="muted">This cart only lasts for this visit. Save the recipe to reopen it here.</p>`:`<div class="nothing">${Ke("shopping_bag")}<h3>Your cart is empty</h3><p>Add a room set or choose individual pieces.</p>${Jt("Browse","grid_fine","data-dismiss")}</div>`,Qi.insertAdjacentHTML("beforeend",'<label class="load-json">'+Ke("folder_open")+' Open recipe<input id="read-file" type="file" accept=".json,application/json"></label>'),ae("#bag-status").textContent="",ae("#download").disabled=!i,oa(th),Cy()}function Ly(){if(St)return;let i=Qe==="scene"?Si():[ft()];if(ai<0&&i.length+qt.length>32){ln("One package fits up to "+32+" pieces. Download your cart or choose fewer items.");return}let e=i.map(t=>({r:Ni(t.r),shot:t.shot||""}));ai>=0?qt[ai]=e[0]:qt.push(...e),Sn.close(),tc()}Qi.addEventListener("input",i=>{let e=i.target;"bagPrice"in e.dataset&&(qt[+e.dataset.bagPrice].r.price=e.valueAsNumber,ae("#download").disabled=qt.some(t=>!oi(t.r.price)))});Qi.addEventListener("change",i=>{let e=i.target;"bagPrice"in e.dataset&&!oi(e.valueAsNumber)&&(e.value="0",qt[+e.dataset.bagPrice].r.price=0,ae("#bag-status").textContent="Use a whole Simoleon price from 0 to 999,999. Reset to \xA70.",ae("#download").disabled=!1),e.id==="read-file"&&e.files?.length&&Dy(e.files[0])});Qi.addEventListener("click",i=>{let e=i.target.closest("button");if(!e||St)return;let t=e.dataset;"bagEdit"in t&&(Sn.open&&th.close(),nh(null,qt[+t.bagEdit].r,+t.bagEdit)),"remove"in t&&(qt.splice(+t.remove,1),tc()),"recipe"in t&&mf(qt,"GRUG-Cart")});function ih(i,e,t){let n=new Blob([e],{type:t}),a=document.createElement("a");a.download=i,a.href=URL.createObjectURL(n),document.body.append(a),a.click(),a.remove(),setTimeout(()=>URL.revokeObjectURL(a.href),18e4)}function mf(i,e){let t={format:rc,version:1,generators:_t.rev,items:i.map(n=>n.r)};ih(e+".json",JSON.stringify(t,null,2),"application/json")}async function Dy(i){try{if(i.size>15e5)throw Error("This recipe is too large.");let e=JSON.parse(await i.text());if(e?.version!==1||e.format!==rc||e.generators!==_t.rev||!Array.isArray(e.items)||!e.items.length)throw Error("Choose a GR\xDCG FLATPACK recipe made with this catalogue.");if(e.items.length+qt.length>32)throw Error("Free up space in the cart first. One package holds "+32+" items.");let t=e.items.map(n=>({r:Mh(_t,n)}));qt.push(...t),tc(),ae("#bag-status").textContent="Added "+t.length+" saved pieces."}catch(e){ae("#bag-status").textContent=e instanceof SyntaxError?"Choose a valid recipe file.":e.message}}function Fy(i){return i==="cart"?"GRUG-FLATPACK-Cart":Qe==="scene"&&i!=="item"?"GRUG-FLATPACK-"+st.id:"GRUG-FLATPACK-"+ft().r.id}var Ki=null;async function ah(i,e){if(St||!i.length)return;let t=e==="cart",n=Fy(e),a=n+".package",r=c=>{t?ae("#bag-status").textContent=c:Br(c,!0)},s=i.map(c=>({r:Ni(c.r)}));if(s.some(c=>!oi(c.r.price)))return;ec(),ln();let o=t?th:Sn,l=t?ae("#download"):ae("#take");o.querySelector(".pay").setAttribute("aria-busy","true"),(t?Qi:en).inert=!0,t||(ae("#put").disabled=!0),l.disabled=!0,af(l,Ke("hourglass")+"Packing\u2026"),r("Preparing your package");try{let h=await(St=Vr.pack(s.map(g=>g.r),r)),{bytes:d,count:u,items:p}=h;Ki={base:n,picks:s,bytes:d},ih(a,d,"application/octet-stream"),ae("#done-title").textContent="Package prepared",ae("#details").innerHTML=`<div class="delivery">${Ke("delivery_box")}<div><b>${He(a)}</b><p>${(d.length/1048576).toFixed(2)} MB \xB7 ${u} resources</p></div></div>
   <p>${p.length} decorative ${p.length===1?"object":"objects"} \xB7 Floor placement only</p>
   <ol class="readout">${p.map(g=>`<li><span>${He(g.title)}</span><b>${es(g.price)}</b></li>`).join("")}</ol>
   <p class="note">${Ke("beaker")}<span>The package passed local file checks. In-game appearance and placement are still unverified.</span></p>
   <div class="instructions"><h3>Try it in a test save</h3><p>Move the .package into <b>Documents / Electronic Arts / The Sims 4 / Mods</b>. Enable <b>Custom Content and Mods</b> in Game Options \u2192 Other and restart the game. Script mods aren\u2019t needed.</p>
   <p>Search Build/Buy for <b>${He(p[0].title.split(" \xB7 ")[0])}</b>. Remove older copies before retesting a fresh export.</p></div>
   <div class="bag-tools">${Jt("Download again","arrow_down_to_bracket","data-repeat","primary")}${Jt("Save recipe","floppy_disk","data-remember")}</div>`,oa(ae("#receipt")),ae("#details").scrollTop=0,t&&(ae("#bag-status").textContent="Your .package is ready.")}catch(c){c.name!=="AbortError"&&(t?ae("#bag-status").textContent=c.message:ln(c.message))}finally{St=null,l.disabled=!1,af(l),o.querySelector(".pay").removeAttribute("aria-busy"),(t?Qi:en).inert=!1,Sn.open&&(Wa(),Ei())}}ae("#details").addEventListener("click",i=>{Ki&&(i.target.closest("[data-repeat]")&&ih(Ki.base+".package",Ki.bytes,"application/octet-stream"),i.target.closest("[data-remember]")&&mf(Ki.picks,Ki.base))});ae("#put").onclick=Ly;ae("#take").onclick=()=>ah(Qe==="scene"?Si():[ft()],"selected");ae("#download").onclick=()=>ah(qt,"cart");for(let i of Qr("[data-bag]"))i.onclick=()=>{St||tc()};for(let i of Qr("dialog")){let e=()=>{if(St){St.cancel?.();return}i.close()};i.addEventListener("click",t=>{t.target.closest("[data-dismiss]")&&e()}),i.addEventListener("cancel",t=>{St&&(t.preventDefault(),e())}),i.addEventListener("close",()=>{i.open||(i===Sn&&(uf(),jr=null,ec(),cn?.clear(),Pt=[],en.innerHTML="",cn&&(cn.photos=[])),i.id==="receipt"&&(Ki=null),document.documentElement.classList.toggle("in-fp",!!ae(".fp dialog[open]")))})}async function Oy(){try{let i=await fetch("./shelf.json");if(!i.ok)throw Error("Could not load the showroom catalogue.");_t=await i.json(),Vr=new Zo(_t),Wr=$u(_t,Vr,hf),Qu(_t,nh,Wr)}catch(i){ae("#loading").hidden=!1,ae("#loading").textContent="The showroom could not open. Reload this page to try again.",console.error(i)}}window.addEventListener("pagehide",i=>{i.persisted||(Vr?.dispose(),cn?.destroy())});Oy();})();
