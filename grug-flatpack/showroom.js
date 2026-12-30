(()=>{var lc="GR\xDCG FLATPACK";var xh=[["Oat","#e8d6ac"],["Sage","#779c79"],["Ochre","#efa638"],["Coral","#ca6043"],["Lagoon","#488389"],["Ink","#403c3d"],["Rose","#dd95a2"],["Cloud","#faf2e1"],["Oak","#b88555"],["Fig","#735666"]],Ci=[["Oak","oak","#c38a59"],["Walnut","walnut","#82503a"],["Cream","cream","#e9dab8"],["White","white","#f5eee0"],["Mint","mint","#99c6a7"],["Pine","pine","#e1b06f"],["Blue","blue","#384e97"],["Red","red","#b5462f"],["Teal","teal","#29756e"],["Ink","charcoal","#464447"]];var Zr=["\xC4lv","V\xE5r","N\xF6rr","Myll","Bj\xF6r","\xD6rn","\xD6st","Fj\xE4rr","Tuv","Gr\xE5n","L\xF6v","R\xE4v","H\xE4ll","M\xE5n","Bl\xE5n","Fj\xE4ll","P\xE4r","Ljun","Sk\xE4r","Ull","Sval","Yrv","R\xF6nn","\xD6rv","T\xF6rn","Dagg","Gran","Fr\xF6","Gyll","Knopp","Kvist","Moln","Bris","Vind","Tind","Sol","Tj\xE4rn","Kl\xF6v","Nyck","S\xE4l"],cc=["a","eri","\xF6","i","e","y","\xE5n","an","vi","\xF6ri","si","eli","un","ka","mo","adi","ju","in","ne","ala","\xE5","mi","ula","ri"],bh=["linn","vik","dal","lund","n\xF6","by","ryd","holm","mo","ve","sj\xF6","li","ska","n\xE4s","\xE5s","rum","valla","bo","fors","b\xE4ck","und","tr\xE4","stig","ving","natt","bry","\xF6","n\xE4s","l\xF6v","hag","is","g\xE5rd"],Hf=i=>{let e=2166136261;for(let t of i)e=Math.imul(e^t.charCodeAt(0),16777619);return e^=e>>>13,e=Math.imul(e,2246822507),(e^e>>>16)>>>0},Vf=i=>Zr[i%Zr.length]+cc[Math.floor(i/Zr.length)%cc.length]+bh[Math.floor(i/Zr.length/cc.length)%bh.length];function Za(i,e=0,t=""){let n=Hf([i,t,e].join("|"));return Vf(n)}var Ii=i=>i.charAt(0).toUpperCase()+i.slice(1);function On(i,e){let t=i.label||e.items[i.id].name;return i.pot&&i.pot!=="none"&&!i.label&&(t="potted "+t),t}function Bn(i,e){return Za(i.id,i.variant,i.arrange||i.key)+" \xB7 "+On(i,e)}function ci(i){return JSON.stringify([i.id,i.variant,i.edits,i.size,i.tint,i.finish,i.pot,i.arrange,i.cabinet,i.smallLOD,i.decor])}function aa(i,e){return i.control.map(t=>e.controls[t])}function vh(i,e){let t=e.items[i.id],n=t.rows[i.variant];if(!n)throw Error("Choose an available design.");return{prop:t.prop,seed:n[0],params:{...Object.fromEntries(t.keys.map((a,r)=>[a,n[r+1]])),...t.fix,...i.edits}}}var yh={blockbed:2.47,sworddisplay:1.85,sofa:2.74,armchair:1.12,loveseat:1.96,chair:.94,diningtable:2.24,coffeetable:1.37,stool:.61,barstool:.9,dshelves:1.66,dcupboard:1.34,nightstand:.64,dresser:1.41,ottoman:.87,sidetable:.67,sideboard:1.85,cabinet:1.55,bookshelf:1.95,bench:1.61,ffloorlamp:1.66,fbathtub:1.77,fsink:1.08,ftoilet:.93,fshower:2.13,fstove:1.05,ffridge:1.98,fbin:.62,knitshelf:1.67,knitladder:1.54,knitbasket:.54,knitpouf:.68,knitlamp:1.53,knitchair:1.02,knittable:1.22,knitrug:1.76,plgrass:.43,plmonstera:1.18,plfern:.88,plaloe:.68,plsunflower:1.25,pllavender:.82,plblossom:2.62,plbamboo:2.18,trarch:2.42,trspires:1.96,trboulders:1.29,trslabs:1.55,potteryvase:.57,potterymug:.2,potteryjar:.27,artcanvas:1.06,arteasel:1.78,shouseholdtissues:.28,shouseholdtowels:.31,spharmacycream:.19,spharmacypaste:.2,idol:.54};function Ri(i){return yh[i.id]?yh[i.id]:["Trees","Fruit trees"].includes(i.group)?2.45:i.pack==="plants"?.85:i.pack==="monsters"?.43:i.pack==="terrain"?1.04:i.pack==="shelf"?.28:/rack|shelf|cabinet|floor lamp|table|tall|display|desk|cupboard|easel|ladder|dryer|washing machine|workbench|trolley|kiln|potter.s wheel/.test(i.name)?1.47:i.category==="Furniture"?.95:/chair|stool|bin|box|basket|bucket|globe|towel|lamp|guitar|machine|cart|case|tub/.test(i.name)?.67:.34}function hc(i="friends"){let e={friends:["monsterpenguin","knityarn","monstersheep","potterybowl","monsterhedgehog","potteryvase"],spa:["sewingfolded","shouseholdtowels","potteryjar","spharmacycream","shouseholdtissues","potterybowl"],pantry:["sgroceriescoffee","potteryjar","sgroceriesjam","potterybowl","potterymug","potteryvase"],minerals:["idol","trgemstone","trcrystals","potteryjar","idol","trgemstone"],empty:[]},t={};for(let[n,a]of(e[i]||[]).entries())t[Math.floor(n/2)+"-"+n%2]={id:a,offset:0,variant:null};return{preset:i,rows:3,cols:2,frame:i==="friends"?"pine":i==="spa"?"white":"oak",back:i==="minerals"?"charcoal":i==="spa"?"mint":"cream",cells:t}}function _h(i,e,t){let n=i.items[e.id];if(!n)throw Error("Unknown product "+e.id);let a=e.size??Ri(n);return{schema:1,key:t,id:n.id,variant:e.variant??n.cover,edits:{...e.edits},size:a,price:e.price??Math.max(5,Math.round(a*14)*5),tint:e.tint??null,finish:"original",pot:e.pot??(n.group==="Leafy plants"?"cream":"none"),smallLOD:!1,cabinet:n.id==="dshelves"?hc(e.cabinet||"friends"):null,arrange:e.arrange||"",label:e.label||"",decor:[],x:e.x||0,z:e.z||0,turn:e.turn||0}}function li(i){return typeof i=="number"&&Number.isInteger(i)&&i>=0&&i<=999999}var Ue=(i,e,t,n,a,r=0,s={},o={})=>({id:i,price:e,x:t,z:n,size:a,turn:r,edits:s,...o}),Xt=(i,e,t,n,a="cream",r=null,s=45,o={})=>Ue(i,s,e,t,n,0,o,{pot:a,tint:r}),rt=(i,e,t,n,a=0,r={},s={})=>({id:i,u:e,v:t,size:n,angle:a,edits:r,...s}),Ui={hard:"oak",second:"ash",metal:"brass"},Ka={...Ui,cloth:"linen",accent:"ivory",pattern:"plain",pattern2:"plain"},Kr=(i,e,t,n,a=0)=>Ue("dshelves",195,e,t,n,a,{},{cabinet:i}),Dt=[{id:"bedroom",number:"01",name:"S\xD6MNELI",title:"Bedside retreat",room:"Bedroom",kind:"Rooms",search:"bedroom bed quilt pack shack minecraft clutter nightstand bedroom furniture reading sleeping dresser bedside accessories plants",look:"honey",items:[Ue("nightstand",90,-1.67,-1.13,.78,0,{...Ui,style:"shaker",drawers:!0,round:.15},{label:"lamp nightstand",arrange:"reading",items:[rt("ftablelamp",-.38,-.2,.48,12,{style:"cloth",base:"gourd",shade:"drum",pattern:"plain",main:"mustard",extra:"ivory",light:"off",wear:.05}),rt("potterymug",.52,.4,.145,6,{glaze:"celadon"})]}),Ue("blockbed",260,-.48,-.58,2.47,0,{},{variant:1}),Ue("dresser",170,1.66,-1.66,1.62,0,{...Ui,style:"plain",round:.16,drawers:!0},{label:"bedside dresser",arrange:"dresser",items:[rt("potteryvase",-.57,-.16,.46,0,{glaze:"shino"}),rt("potteryjar",-.08,.23,.24,0,{glaze:"floating blue"}),rt("artsketchbook",.5,.07,.36,-12)]}),Ue("knitpouf",55,1.6,.23,.71,-20,{swatch:"rust orange",style:"knitted"}),Xt("plfern",-2,.57,1.22,"cream","#d3a267",60),Ue("knitbasket",35,.99,1.24,.58,5,{style:"wicker",palette:"hearth"})]},{id:"bathroom",number:"02",name:"V\xC5RSIVA",title:"Morning vanity",room:"Bathroom",kind:"Rooms",search:"bathroom clutter soap vanity bathroom accessories toiletries hand cream storage mirror towels",look:"sea",items:[Ue("dcupboard",145,-.73,-1.65,1.73,0,{style:"drawers",main:"mint",second:"cream",height:.87,length:1.74,depth:.61},{label:"toiletry vanity",arrange:"vanity",items:[rt("spharmacycream",-.74,.16,.235),rt("spharmacypaste",-.49,-.06,.235),rt("potterybowl",.04,.02,.38,0,{glaze:"shino"}),rt("shouseholdtissues",.66,.05,.305,-7)]}),Kr("spa",1.32,-1.68,1.84),Ue("fbathtub",290,-1.45,.35,2.04,90,{style:"clawfoot",extra:"mint",main:"white",wear:.06}),Ue("knitladder",85,2.19,-.47,1.55,-47,{palette:"fjord"}),Xt("plaloe",1.7,.7,.94,"clay","#fff2dd",35),Ue("sewingstool",50,.32,.16,.64,12,{palette:"nordic"},{label:"towel stool",arrange:"folded",items:[rt("sewingfolded",0,0,.43,7)]})]},{id:"kitchen",number:"03",name:"K\xD6RNIVA",title:"Pantry breakfast",room:"Kitchen",kind:"Rooms",search:"kitchen counter top clutter countertop accessories jars kitchenware crockery storage dishes fruit housewares",look:"lemon",items:[Ue("dcupboard",155,-.61,-1.65,2.05,0,{style:"drawers",main:"oak",second:"cream",height:.88,length:2.04,depth:.63},{label:"kitchen counter",arrange:"cook",items:[rt("potteryjar",-.7,-.16,.36,2,{glaze:"white gloss"}),rt("potteryjar",-.43,.16,.27,0,{glaze:"celadon"}),rt("potterybowl",.01,.1,.338,0,{glaze:"sunflower"}),rt("sgroceriescoffee",.47,-.14,.33,8),rt("potterymug",.73,.43,.166,7)]}),Kr("pantry",1.29,-1.73,1.87),Ue("ffridge",205,-2.165,-1.55,1.91,0,{main:"mint",extra:"white",wear:.05}),Ue("diningtable",155,.13,.56,1.69,0,{...Ui,shape:"round",style:"pedestal"},{label:"breakfast table",arrange:"breakfast",items:[rt("potterypitcher",-.38,-.23,.34,0,{glaze:"copper green"}),rt("sproduceapples",.3,.12,.42,10),rt("potteryplate",-.23,.42,.28)]}),Ue("chair",65,1.46,.89,1,-96,{...Ka,color:"mustard"}),Ue("barstool",45,-1.27,.6,.91,79,{...Ka,color:"sage"})]},{id:"plants",number:"04",name:"L\xD6VS\xC4LI",title:"Indoor garden",room:"Indoor plants",kind:"Gardens",search:"plants potted houseplants indoor plant collection foliage monstera fern bamboo aloe flowers plant living room",look:"leaf",items:[Xt("plmonstera",-.86,-.58,1.69,"clay","#c97f5e",85),Xt("plfern",1.34,-.69,1.26,"cream","#f5eace",60),Xt("plaloe",.05,.97,.79,"clay","#71a399",35),Xt("plbamboo",.38,-1.36,2.32,"cream","#e7bc6a",110),Xt("pllavender",1.36,.65,.9,"cream","#ddded3",45),Xt("plrose",-1.39,.84,1.03,"cream","#e7ab80",65,{flowerColor:"coral"})]},{id:"gems",number:"05",name:"GL\xD6MSTEN",title:"Crystal hollow",room:"Gems & idols",kind:"Outdoors",search:"geology gems gemstones rocks crystals quartz amethyst decorative idols garden stone garden jewelry natural history display",look:"dusk",items:[Ue("trgemstone",135,-.88,-.49,2.15,16,{mineral:"amethyst",form:"boulder",style:"slate",rockTone:"grey",rich:1}),Ue("trcrystals",105,1.35,-.55,1.58,-15,{tone:"teal",form:"outcrop",style:"granite",rockTone:"grey"}),Ue("trboulders",35,.16,1.19,1.33,-12,{style:"granite",tone:"grey",moss:.67,count:3,cover:"none",width:3.4,depth:2.3,height:1.56}),Ue("idol",90,-1.51,.91,.91,15,{figure:"owl",stuff:"jade",second:"wood",eyes:!0},{label:"owl carving"}),Ue("idol",75,1.55,.91,.79,-21,{figure:"cat",stuff:"wood",second:"jade",eyes:!0},{label:"cat carving"}),Ue("trgemstone",95,.47,-1.31,1.17,29,{mineral:"topaz",form:"split",style:"slate",rockTone:"grey",rich:1})]},{id:"lounge",number:"06",name:"BJ\xD6RNELV",title:"Sunroom lounge",room:"Living room",kind:"Rooms",search:"living room furniture chair sofa couch coffee table comfortable reading",look:"orange",items:[Ue("sofa",285,-.26,-1.165,2.74,0,{...Ka,style:"track arm",color:"terracotta",accent:"butter",pillows:!0}),Ue("armchair",130,-1.85,.48,1.19,61,{...Ka,style:"mid century",color:"mustard",accent:"ivory",pillows:!0}),Ue("coffeetable",115,.01,.53,1.5,0,{...Ui,shape:"oval",style:"four legs"},{label:"coffee table",arrange:"lounge",items:[rt("potteryvase",-.35,-.1,.29,0,{glaze:"celadon"}),rt("artsketchbook",.33,.04,.33,-11)]}),Ue("ffloorlamp",75,-2.14,-1.1,1.75,0,{style:"tripod",main:"ivory",extra:"mustard",wear:.05}),Ue("bookshelf",185,1.87,-1.43,1.91,0,{...Ui,books:!0,style:"classic"}),Xt("plmonstera",1.8,.435,1.36,"cream","#ecd08f",65)]},{id:"knitting",number:"07",name:"ULLAVIND",title:"Knitting nook",room:"Knitting studio",kind:"Studios",search:"yarn furniture wool crafts knitting crafts room chair baskets balls handmade",look:"rose",items:[Ue("knitshelf",205,-.65,-1.43,1.92,0,{style:"cubes",palette:"candy",full:.91,painted:!1}),Ue("knitchair",155,1.14,-.6,1.41,-27,{style:"wingback",palette:"hearth"}),Ue("knitbasket",48,.23,.47,.68,15,{style:"rope",palette:"orchard"}),Ue("knitpouf",69,1.49,.81,.75,0,{style:"knitted",swatch:"mustard yellow"}),Ue("knitlamp",85,1.91,-1.34,1.8,-5,{style:"classic",palette:"desert"}),Ue("knittable",92,-1.53,.08,1.24,35,{palette:"hearth"},{label:"knitting table",arrange:"work",items:[rt("knityarn",.25,.16,.26,0,{swatch:"poppy red"}),rt("knitbowl",-.34,-.21,.37)]})]},{id:"display",number:"08",name:"FR\xD6MILA",title:"Plush parade",room:"Plush display",kind:"Studios",search:"shelves plush collection creatures monsters stuffed animals cabinets toys figures storage",look:"sky",items:[Kr("friends",-.23,-.93,2.09),Ue("monstersheep",40,-1.36,.31,.81,26,{skin:"mint"}),Ue("monsterpenguin",40,1.17,.12,.92,-12,{skin:"sky"}),Ue("monsterhedgehog",35,.14,.86,.61,21),Xt("plsunflower",1.6,-1.18,1.52,"cream","#ffcf7c",55)]},{id:"grove",number:"09",name:"BLOMV\xC5R",title:"Blossom grove",room:"Trees & rocks",kind:"Outdoors",search:"outdoor spring trees flowers landscaping moss stone rock scenery cherry blossom bamboo garden",look:"spring",items:[Xt("plblossom",-.84,-.6,3.16,"none",null,175,{season:"spring",flowerColor:"pink",leafColor:"spring"}),Xt("plbamboo",1.38,-1.13,2.18,"none",null,90),Ue("trboulders",65,-1.65,.97,1.19,6,{style:"granite",tone:"grey",count:2,moss:.72,cover:"none"}),Xt("plfern",.15,1.22,.88,"none",null,30),Xt("plrose",1.68,.74,1.01,"none",null,55,{flowerColor:"white"}),Ue("bench",105,.67,.16,1.78,-15,{...Ui})]},{id:"ceramics",number:"10",name:"LERSIVA",title:"Pottery studio",room:"Ceramics",kind:"Studios",search:"pottery ceramics handmade sculpt clay vase vase collections wheel craft room",look:"terra",items:[Ue("potteryrack",165,-.37,-1.43,2.05),Ue("potterywheel",115,-1.44,.31,1.06,29),Ue("potterystool",36,-.59,.95,.61,-12),Ue("potterytable",145,1.58,-.34,1.55,-63,{},{label:"glaze table",arrange:"clay",items:[rt("potteryvase",-.47,-.17,.4,1,{glaze:"honey amber"}),rt("potteryjar",.16,-.1,.29,5,{glaze:"copper green"})]}),Ue("potteryvase",78,1.44,1.06,.74,23,{glaze:"floating blue",form:"moon jar"})]},{id:"sew",number:"11",name:"TYGEL\xD6V",title:"Dressmaker\u2019s corner",room:"Sewing room",kind:"Studios",search:"sewing room hobby fabric textiles craft sewing machine bobbins thread",look:"rose",items:[Ue("sewingtable",170,-.7,-1.16,1.82,0,{palette:"nordic"},{arrange:"sew",label:"sewing station",items:[rt("sewingmachine",-.19,-.12,.65,-5,{style:"vintage"}),rt("sewingfolded",.6,.02,.42)]}),Ue("sewingstool",55,-.83,-.05,.72,-6,{palette:"nordic"}),Ue("sewingshelf",155,1.3,-1.4,1.79),Ue("sewingrack",90,-1.86,.46,1.27,60),Ue("sewingbox",35,1.38,.69,.62,-18)]},{id:"laundry",number:"12",name:"VINDALA",title:"Fold & sort",room:"Laundry room",kind:"Rooms",search:"houseware cleaning towel laundry soap bottles household home decoration clutter utility",look:"sea",items:[Ue("wlaundromatwasher",155,-1.44,-1.28,1.33),Ue("wlaundromatdryer",155,-.19,-1.28,1.33),Kr("spa",1.52,-1.48,1.87),Ue("wlaundromatcart",48,-1.55,.83,1.17,28),Ue("dtable",85,.75,.79,1.88,2,{style:"legs",length:1.94,height:.88,depth:.62,main:"cream",second:"pine"},{arrange:"wash",label:"laundry table",items:[rt("shouseholddetergent",-.56,0,.4,5),rt("shouseholdsoftener",-.24,.07,.34,12),rt("sewingfolded",.37,0,.51)]})]},{id:"gallery",number:"13",name:"RUNAVIK",title:"Sword gallery",room:"Display room",kind:"Studios",search:"swords stands racks fantasy blade display case gallery pack shack minecraft collection",look:"sky",items:[Ue("sworddisplay",185,-1.42,-1.64,1.85,0,{frame:"walnut",mount:"panel"},{variant:0}),Ue("sworddisplay",215,-.23,-1.55,1.72,0,{frame:"oak",mount:"open"},{variant:11}),Ue("sworddisplay",195,1.02,-1.61,1.85,0,{frame:"walnut",mount:"panel"},{variant:3}),Ue("bench",95,.33,.5,1.78,0,{...Ka,hard:"walnut",color:"sage"}),Xt("plfern",-1.97,.23,1.23,"clay","#b27c5a",50),Ue("trcrystals",80,1.98,-.32,.81,-26)]}];function ra(i,e,t=1){let n=i.items[e.id];if(!n)throw Error("Unknown accessory "+e.id);return{uid:"p"+t,id:n.id,variant:e.variant??n.cover,edits:e.edits||{},tint:e.tint||null,size:e.size??Math.min(.29,Ri(n)),angle:e.angle||0,u:e.u||0,v:e.v||0,lift:e.lift||0,surface:e.surface||"top",parent:e.parent||"host",pot:e.pot||(n.pack==="plants"?"cream":"none")}}function dc(i,e){let t=e.cabinet;e.decor=[];for(let[n,a]of Object.entries(t.cells)){let[r,s]=n.split("-").map(Number);s>=t.cols||r>=t.rows||e.decor.push(ra(i,{id:a.id,surface:"s"+r,u:(s+.5)*2/t.cols-1,v:.04,size:Math.min(.37,e.size/(t.rows+1)*.9),edits:a.id==="idol"?{figure:"owl"}:{}},e.decor.length+1))}return delete t.cells,e}function sa(i,e,t){let n=_h(i,e,t);return n.cabinet?(e.frame&&(n.cabinet.frame=e.frame),e.back&&(n.cabinet.back=e.back),dc(i,n)):(n.decor=(e.items||[]).map((a,r)=>ra(i,a,r+1)),n)}function $r(i,e){return e.items.map((t,n)=>sa(i,t,e.id+"-"+n))}function uc(i,e){return sa(i,{id:e},"piece-"+e)}var $a=[["Baltic","sky","ocean blue","ash","butter","floating blue","fjord","blue",["#32608d","#f0c64e","#e8d5ae"]],["Orchard","leaf","sage","oak","ivory","celadon","orchard","green",["#81a98a","#d88656","#edd9b3"]],["Ember","terra","terracotta","walnut","sand","shino","hearth","orange",["#bd694c","#814b37","#f4d6a0"]],["Marigold","lemon","mustard","oak","navy","sunflower","desert","yellow",["#dfab39","#23496d","#e2c38f"]],["Dune","honey","oatmeal","teak","rust","speckled oatmeal","pebble","cream",["#dfa76b","#994739","#eee4c6"]],["Lagoon","sea","petrol","ash","mint","weathered teal","fjord","teal",["#207475","#91c0ac","#dfca9d"]],["Bramble","rose","plum","walnut","blush","lilac","heather","pink",["#704863","#e3a7aa","#824938"]],["Saffron","orange","rust","rosewood","ochre","honey amber","hearth","rust",["#a14f33","#efb54e","#e9d5b6"]],["Twilight","dusk","navy","black oak","lilac","cobalt","midnight","charcoal",["#293c68","#b7a3ce","#d8c09e"]],["Birch","leaf","ivory","ash","olive","rutile cream","pebble","white",["#f2e9cd","#7b8d54","#d7bd98"]],["Rosebay","rose","blush","oak","brick red","coral","candy","pink",["#dd9391","#9b4942","#d4aa7b"]],["Estuary","sea","emerald","teak","sky blue","copper green","fjord","mint",["#307863","#80adcf","#cca56f"]]],fc=new WeakMap;function Mh(i){if(fc.has(i))return fc.get(i);let e=[],t=new Set("round thick plush ornate tall fullness growth leafSize droop branching spread mutate rough rich grain plump cheeks a b c skill full width wide height length cushion wear".split(" "));return i.keys.forEach((n,a)=>{if(!t.has(n))return;let r=i.rows.map(c=>c[a+1]);if(!r.every(Number.isFinite)||r.every(Number.isInteger))return;let s=Math.min(...r),o=Math.max(...r);o-s>.008&&e.push([n,s,o])}),fc.set(i,e),e}function gc(i){let e=2166136261;for(let t=0;t<i.length;t++)e=Math.imul(e^i.charCodeAt(t),16777619);return()=>{e=e+1831565813|0;let t=e;return t=Math.imul(t^t>>>15,1|t),t^=t+Math.imul(t^t>>>7,61|t),((t^t>>>14)>>>0)/4294967296}}var Ft=(i,e)=>e[Math.floor(i()*e.length)],Qr=i=>Math.round(i*1e3)/1e3;function bc(i,e){return"#"+[1,3,5].map(t=>Math.min(251,Math.max(10,parseInt(i.slice(t,t+2),16)+Math.round(e()*26)-13)).toString(16).padStart(2,"0")).join("")}var Gf=(i,...e)=>e.find(t=>i.includes(t)),Sh=(i,e=0)=>$a[((i-1)*5+e)%$a.length];function yc(i,e,t,n,a,r){let s=i.items[e],o=s.rows.length,c=(s.cover+(r?1+Math.floor(n()*(o-1)):1+(t-1)%(o-1)))%o,l={id:e,variant:c,edits:{}},h=l.edits,[,d,f,p,g,x,m,u,y]=a,S=Object.fromEntries(aa(s,i).map(([v,,A])=>[v,Array.isArray(A)?A:Object.keys(A)])),b=(v,...A)=>{let P=S[v];if(!P)return;let _=Gf(P,...A);_!==void 0&&(h[v]=_)},T=v=>{let A=S[v];A?.length&&(h[v]=Ft(n,A))};if(!["dshelves","blockbed","sworddisplay"].includes(e))for(let[v,A,P]of Mh(s))v==="wear"&&r||["height","length","width","wide"].includes(v)&&r||(h[v]=Number((A+(.13+n()*.74)*(P-A)).toFixed(5)));if(s.pack==="furniture"?(b("hard",p),b("second",n()<.65?p:"ash"),b("metal",n()<.6?"brass":"black iron"),b("cloth",Ft(n,["linen","boucle","velvet","wool","corduroy"])),b("color",f),b("accent",g),b("pattern",Ft(n,["plain","plain","striped","gingham","pinstripe"])),T("style"),T("shape")):s.pack==="plants"?(r&&b("season","spring","summer"),b("flowerColor",Ft(n,["coral","white","pink","yellow","sky","violet"])),n()>.55&&b("leafColor",Ft(n,["natural","spring","sage","olive","emerald"])),(s.group==="Leafy plants"||s.category==="Flowers")&&(l.pot=n()<.52?"clay":"cream",l.tint=bc(Ft(n,y),n))):s.pack==="terrain"?(T("mineral"),T("form"),T("style"),T("tone"),b("rockTone",Ft(n,["grey","black","cream","charcoal"]))):s.pack==="hobby-pottery"?(b("glaze",x),T("form"),T("deco")):s.pack==="monsters"?(b("skin",Ft(n,["sky","cocoa","mint","snow","coral","sand","teal","pink","lilac"])),T("pattern"),T("look")):s.pack==="treasure"?(T("figure"),T("stuff"),T("second")):e==="sworddisplay"?(b("frame",p,n()<.5?"walnut":"oak"),T("mount")):e==="dshelves"?(l.cabinet=Ft(n,["friends","spa","pantry","minerals"]),l.frame=Ci.some(v=>v[1]===p)?p:Ft(n,["oak","pine","white","walnut"]),l.back=Ci.some(v=>v[1]===u)?u:"cream"):(b("palette",m,Ft(n,["nordic","garden","coast","retro","candy","pastel","meadow"])),b("main",u,p,"cream","ivory"),b("extra",Ft(n,["ivory","mustard","mint","charcoal"])),s.pack==="displays"&&b("second",p,"cream","pine"),T("swatch")),!r){(Math.floor((t-1)/(o-1))||!Mh(s).length&&s.pack!=="packshack"&&s.pack!=="plants"&&e!=="dshelves"&&n()<.4)&&(s.pack==="plants"&&!l.pot&&(l.pot="cream"),l.tint=bc(Ft(n,y),n));let A=Ri(s);l.size=Qr(Math.min(3.45,Math.max(.14,A*(.895+.21*n()))))}return l}function xc(i,e,t){let n="g4-"+e+"-"+t,a=gc(n),r=Sh(t,Math.floor(gc(e)()*$a.length)),s=yc(i,e,t,a,r,!1);return{key:n,def:s,way:r[0],colours:r[8],recipe:sa(i,s,n)}}var de=(i,e,t,n,a=0,r="")=>({pool:i.split(" "),x:e,z:t,size:n,angle:a,top:r?r.split(" "):[]}),Tt=(i,e,t,n,a,r,...s)=>({id:i,frame:e,title:t,room:n,kind:a,search:r,slots:s}),Pi="Rooms",Ni="Studios",pc="Gardens",mc="Outdoors",Qa=[Tt("sleep","bedroom","bedroom","Bedroom",Pi,"bedside sleeping nightstand bedroom bed quilt furniture",de("blockbed",-.28,-.52,2.45),de("nightstand sidetable",-1.65,-1.02,.79),de("dresser cabinet",1.72,-1.52,1.51),de("ottoman footstool",1.29,.92,.72,-14)),Tt("salon","lounge","lounge","Living room",Pi,"living room sofa couch sitting coffee table",de("sofa loveseat",-.24,-1.28,2.5),de("armchair chair",-1.86,.38,1.09,56),de("coffeetable",-.1,.5,1.48),de("bookshelf sideboard",1.82,-1.42,1.56)),Tt("grow","plants","plant room","Indoor plants",pc,"houseplants indoor potted fern flowers garden greenery",de("plmonstera plfern",-1.09,-.95,1.86),de("plbamboo plpalm",1.02,-1.14,2.48),de("plaloe pllavender",.02,.75,.87),de("plsunflower plrose pltulip",1.59,.64,1.21)),Tt("quarry","gems","mineral garden","Stones & gems",mc,"rock stone crystal gemstone boulder mineral geology outdoors landscape",de("trgemstone trcrystals",-.75,-.82,2.15,22),de("trspires trslabs trboulders",1.39,-.72,1.48,-14),de("trcrystals trgemstone",.34,.99,1.14),de("idol",-1.43,.78,.78,21)),Tt("weave","knitting","yarn room","Knitting studio",Ni,"hobby knitting knits craft wool yarn",de("knitshelf",-.75,-1.37,1.87),de("knitchair armchair",1.26,-.59,1.43,-27),de("knitpouf knitbasket",1.06,1.01,.63,17),de("knittable",-1.38,.48,1.21,17,"knityarn knitbowl")),Tt("dine","kitchen","dining nook","Kitchen",Pi,"dining table chairs breakfast furniture kitchen",de("diningtable",.06,.31,1.69),de("chair barstool",1.42,.67,.98,-85),de("chair stool",-1.28,.37,.92,85),de("sideboard cabinet",-.11,-1.66,1.78)),Tt("read","lounge","reading room","Library",Pi,"book reading chair furniture shelf books living room library",de("bookshelf",-.84,-1.53,1.96),de("armchair loveseat",1.12,-.52,1.58,-24),de("sidetable",-.43,.3,.74),de("ottoman footstool",1.14,1.04,.69,8)),Tt("bloom","grove","orchard","Fruit trees",mc,"outdoor garden fruit trees foliage apple tree orchard bench",de("plapple pllemon plcherry plpeach plorange",-1.04,-.67,2.87),de("plbirch plbamboo plolive",1.56,-1.12,2.18),de("bench",.96,.51,1.67,-23),de("pllavender plrose plfern",-.98,1.13,.89)),Tt("craft","sew","sewing room","Sewing studio",Ni,"dressmaking sewing hobby fabric machine craft",de("sewingtable",-.69,-1.28,1.89,0,"sewingmachine"),de("sewingstool",-.8,.11,.8,9),de("sewingshelf sewingrack",1.55,-1.3,1.62),de("sewingbox sewingfolded",1.28,.73,.65,-18)),Tt("bath","bathroom","bathroom","Bathroom",Pi,"bathroom tub vanity storage bath",de("fbathtub",-1.05,.52,1.91,85),de("dcupboard",-.64,-1.6,1.73),de("knitladder",2.07,-.67,1.63,-33),de("plaloe plfern",1.56,.77,1.11)),Tt("clay","ceramics","pottery room","Ceramics studio",Ni,"pottery ceramics vase clay craft wheel",de("potteryrack",-.48,-1.42,1.92),de("potterywheel",-1.42,.4,1.22,25),de("potterystool",-.41,.99,.81),de("potteryvase potteryplanter potteryjar",1.5,-.42,1.16,-26)),Tt("bunch","plants","flower room","Indoor flowers",pc,"houseplants indoor potted flowers foliage blossoms",de("plrose plsunflower",-.98,-1.06,1.92),de("pltulip pllavender",1.15,-.8,1.39),de("plmonstera plaloe",-.17,.93,.94),de("plfern plgrass",1.6,.93,.8)),Tt("steel","gallery","sword hall","Sword display",Ni,"swords sword display fantasy gallery blade racks stand",de("sworddisplay",-1.42,-1.57,1.8),de("sworddisplay",-.23,-1.57,1.85),de("sworddisplay",1.02,-1.57,1.71),de("bench",.05,.64,1.94)),Tt("make","knitting","art studio","Art studio",Ni,"art painter artist easel hobby painting craft supplies",de("artshelf artrack",-.92,-1.39,1.8),de("arteasel artcanvas",1.38,-1.02,1.65,-21),de("artstool",1.21,.58,.8,8),de("arttable",-1.28,.64,1.26,21,"artbrushjar artbox")),Tt("flora","grove","woodland","Shade garden",mc,"outdoors forest trees foliage garden landscape foliage woodland",de("ploak plmaple plwillow plblossom",-.94,-.66,3.14),de("plbamboo plspruce plbirch",1.62,-1.32,2.15),de("trboulders trslabs",1.11,.74,1.18,-5),de("plfern plgrass",-1.04,1.12,.97)),Tt("toys","display","plush corner","Plush display",Ni,"cute toy animals plushies plush figures display",de("monsterpenguin monstersheep monstermoth",-1,-.75,1.16,15),de("monstercroc monsterelephant monsterhippo",1.26,-.79,1.34,-12),de("monsterdog monsterhedgehog monstersnail",.31,.94,.82,12),de("monstertoad monstermouse monsterjelly",-1.52,1.04,.66,16)),Tt("nook","kitchen","breakfast room","Kitchen",Pi,"kitchen breakfast pantry table chair counter kitchenware accessories housewares dishes",de("ffridge",-1.94,-1.34,1.8),de("dcupboard",-.22,-1.61,1.94,0,"potteryjar potteryteapot"),de("diningtable",.05,.63,1.43),de("chair barstool",1.41,.79,.93,-85)),Tt("wash","laundry","utility room","Laundry room",Pi,"laundry cleaning washer dryer housewares",de("wlaundromatwasher",-1.58,-1.47,1.37),de("wlaundromatdryer",-.26,-1.46,1.32),de("cabinet dresser",1.44,-1.45,1.45),de("wlaundromatcart knitbasket",-1.16,.63,.97,21)),Tt("fern","plants","garden bench","Indoor plants",pc,"garden foliage indoor plants bench potted trees",de("plbamboo pllemon plolive",-1.62,-1.11,2.12),de("bench",.02,.14,1.91),de("plfern plmonstera",1.74,-.6,1.58),de("plaloe pllavender",-1.43,1.03,.81)),Tt("mini","knitting","maker room","Model workshop",Ni,"scale model kit hobby workshop craft miniature",de("kitdesk",-.82,-1.37,1.84),de("kitrack kitcabinet",1.57,-1.39,1.57),de("stool chair",-.64,.13,.89,8),de("kitbox kitrover kitplane",1.17,.77,.74,12))],Wf=[[101,100,15,19,21,50],[33,87,38,37,84],[0,4,99,109,95],[36,29,39,73],[7,71,3,5],[18,22,13,55,16],[35,24,59,106,32],[75,78,74,103],[63,62,14,58],[94,49,12,51],[108,31,30,25],[86,72,98,66]],wh={sleep:["knitbasket","plaloe"],salon:["plfern","ffloorlamp"],dine:["knitbasket","plaloe"],quarry:["trgemstone","trcrystals"],weave:["knityarn","knitbasket"],bloom:["plrose","plaloe"],read:["plfern","plaloe"],bunch:["plgrass","plaloe"],toys:["monstercrab","monsterrooster"]},jf={sleep:[-1.82,.99],salon:[-2.25,-1.25],dine:[1.8,-1.23],quarry:[1.92,.81],weave:[-.4,1.17],bloom:[2.05,.95],read:[-1.73,.48],bunch:[-1.64,.94],toys:[1.96,.83]};function vc(i,e,t){let n="r4-"+e.id+"-"+t,a=Qa.indexOf(e),r=gc(n),s=Sh(t,a),o=[],c=new Set,l=[...e.slots];t%3===2&&wh[e.id]&&l.push(de(wh[e.id].join(" "),...jf[e.id],.6,16));for(let d=0;d<l.length;d++){let f=l[d],p=Ft(r,f.pool),g=i.items[p],x=yc(i,p,t,r,s,!0);if(p==="blockbed"){let y=Wf[$a.indexOf(s)];x.variant=y[Math.floor((t-1)/$a.length)%y.length]}for(;c.has(p+":"+x.variant);)x.variant=(x.variant+1)%g.rows.length;c.add(p+":"+x.variant);let m=Qr(f.size*(.93+.078*r())),u=d===0||f.z<-1.2?.03:.104;if(Object.assign(x,{x:Qr(f.x+(r()-.5)*u),z:Qr(f.z+(r()-.5)*u),size:m,turn:f.angle?Math.round(f.angle+(r()-.5)*9):0,price:Math.max(10,5*Math.round(m*(13+r()*6)))}),g.pack==="plants"&&(x.pot=e.kind==="Outdoors"?"none":Ft(r,["cream","clay"]),x.tint=x.pot==="none"?null:bc(s[8][d%3],r)),f.top.length){let y=Ft(r,f.top),S=yc(i,y,t,r,s,!0);x.items=[{...S,u:-.1,v:0,angle:Math.round(16*r()-8),size:y==="sewingmachine"?.59:y==="artbox"?.41:.31}]}o.push(x)}let h=Dt.length+(t-1)*Qa.length+a+1;return{id:n,generated:!0,template:e.frame,number:String(h),room:e.room,kind:e.kind,look:s[1],colours:s[8],name:Za(e.id,t,"room4").toUpperCase(),title:s[0]+" "+e.title,items:o}}var Th="([1-9][0-9]{0,8})",Xf=new RegExp("^r4-([a-z]+)-"+Th+"$"),qf=new RegExp("^g4-([a-z0-9]+)-"+Th+"$");function _c(i,e){let t=Xf.exec(e);if(!t)return;let n=Qa.find(a=>a.id===t[1]);if(n)return vc(i,n,+t[2])}function Eh(i,e){let t=qf.exec(e.key);if(t&&t[1]===e.id)return xc(i,e.id,+t[2]).def;let n=/^(r4-[a-z]+-[0-9]{1,9})-([0-5])$/.exec(e.key);if(!n)return;let a=_c(i,n[1])?.items[+n[2]];if(a&&a.id===e.id)return a}var En=i=>{if(!i)throw Error("This recipe contains an unavailable model, colour or placement.")},zn=(i,e,t,n=!1)=>(En(Number.isFinite(i)&&i>=e&&i<=t&&(!n||Number.isInteger(i))),i),er=(i,e)=>(En(e.includes(i)),i);function Ah(i,e,t,n){let a=i.items[t.id];t.variant=zn(e.variant,0,a.rows.length-1,!0),En(e.tint===null||typeof e.tint=="string"&&/^#[a-fA-F0-9]{6}$/.test(e.tint)),t.tint=e.tint,t.pot=er(e.pot,["cream","clay","none"]);let r=aa(a,i);t.edits={};for(let[s,o]of Object.entries(e.edits)){let c=r.find(h=>h[0]===s)?.[2],l=n?.edits&&Object.hasOwn(n.edits,s)&&n.edits[s]===o;En(l||c&&(Array.isArray(c)?c.includes(o):typeof o=="string"&&Object.hasOwn(c,o))),t.edits[s]=o}}function Ch(i,e){En(e?.schema===1&&typeof e.id=="string"&&Object.hasOwn(i.items,e.id)&&typeof e.key=="string");let t=i.items[e.id],n=e.id==="ottoman"&&e.key==="bedroom-1"?{def:{id:"ottoman",arrange:"bed",label:"decorative daybed",edits:{hard:"oak",second:"ash",metal:"brass",cloth:"linen",accent:"ivory",pattern:"plain",pattern2:"plain",color:"sage",style:"square"}}}:null,a=Eh(i,e),r=n||(a?{def:a}:null)||Dt.flatMap(c=>c.items.map((l,h)=>({def:l,key:c.id+"-"+h}))).find(c=>c.key===e.key&&c.def.id===e.id);En(r||e.key==="piece-"+e.id);let s=sa(i,r?.def||{id:t.id},e.key);if(Ah(i,e,s,r?.def),En(li(e.price)),s.price=e.price,s.size=zn(e.size,.1,4),s.finish=er(e.finish,["original","linen","wool","wood","stone"]),s.smallLOD=!!e.smallLOD,s.cabinet){let c=e.cabinet,l=Ci.map(h=>h[1]);s.cabinet={preset:er(c.preset,["friends","spa","pantry","minerals","empty"]),frame:er(c.frame,l),back:er(c.back,l),cols:zn(c.cols,1,3,!0),rows:zn(c.rows,2,4,!0)}}En(Array.isArray(e.decor)&&e.decor.length<=24);let o=new Set(["host"]);return s.decor=e.decor.map(c=>{En(typeof c.id=="string"&&Object.hasOwn(i.items,c.id)&&typeof c.uid=="string"&&/^p[0-9]{1,6}$/.test(c.uid)&&!o.has(c.uid)&&o.has(c.parent)),En(typeof c.surface=="string"&&/^(top|s[0-9]{1,2})$/.test(c.surface));let l=ra(i,{id:c.id});return Ah(i,c,l,r?.def.items?.find(h=>h.id===c.id)),c.id==="idol"&&c.edits.figure==="owl"&&(l.edits.figure="owl"),o.add(c.uid),Object.assign(l,{uid:c.uid,parent:c.parent,surface:c.surface,angle:zn(c.angle,-180,180),size:zn(c.size,.04,1.2),u:zn(c.u,-1,1),v:zn(c.v,-1,1),lift:zn(c.lift,0,1.2)})}),s}var ae=i=>document.querySelector(i),ts=i=>[...document.querySelectorAll(i)],Ve=i=>String(i??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;"),tr=i=>Number(i).toLocaleString("en-US"),et=i=>globalThis.GRUG.icon(i),ns=i=>"\xA7"+tr(i),es=i=>String(i).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g," ").trim(),nr=(i,e)=>!e||es(e).split(" ").every(t=>es(i).includes(t)),is=i=>i.photo?`<img class="thumb" aria-hidden="true" alt="" src="./media/${i.photo}.webp">`:`<span aria-hidden="true" class="thumb" style="background-image:url(./media/goods-${Math.floor(i.cell/100)}.webp);background-position:${i.cell%10*100/9}% ${Math.floor(i.cell%100/10)*100/9}%"></span>`;function ir(i,e){let t=Za(i.id,i.variant,i.arrange||i.key);return`<span class="label"><b>${Ve(t)}</b><span>${Ve(Ii(On(i,e)))}</span></span>`}var Mc=(i,e,t)=>`<option value="${Ve(i)}"${String(i)===String(t)?" selected":""}>${Ve(e)}</option>`,Hn=(i,e,t)=>`<button type="button" class="icon" aria-label="${Ve(e)}" title="${Ve(e)}" ${t}>${et(i)}</button>`,oa=i=>`<img src="./media/${i.id}.webp?v=valley03" width="768" height="576" alt="${Ve(i.title)} showroom" loading="lazy" decoding="async">`;function Kt(i,e,t,n="plain"){return`<button type="button" class="btn ${n}" ${t}>${e?et(e):""}${Ve(i)}</button>`}function ca(i){i.open||i.showModal(),document.documentElement.classList.toggle("in-fp",!!ae(".fp dialog[open]"))}var ki=i=>globalThis.structuredClone?structuredClone(i):JSON.parse(JSON.stringify(i));var Yf=(function(){var i="b9H79Tebbbe:6eO9Geueu9Geub9Gbb9Gsuuuuuuuuuuuu99uueu9Gvuuuuub9Gruuuuuuub9Gouuuuuue999Gvuuuuueu9Gzuuuuuuuuuuu99uuuub9Gquuuuuuu99uueu9GPuuuuuuuuuuu99uueu9Gquuuuuuuu99ueu9Gruuuuuu99eu9Gwuuuuuu99ueu9Giuuue999Gluuuueu9Gluuuub9GiuuueuiLQdilvorlwDiqkxmPszbHHbelve9Weiiviebeoweuec:G:Pdkr:Bdxo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bbz9TW79O9V9Wt9F79P9T9W29P9M95bw8E9TW79O9V9Wt9F79P9T9W29P9M959x9Pt9OcttV9P9I91tW7bD8A9TW79O9V9Wt9F79P9T9W29P9M959x9Pt9O9v9W9K9HtWbqQ9TW79O9V9Wt9F79P9T9W29P9M959t29V9W9W95bkX9TW79O9V9Wt9F79P9T9W29P9M959qV919UWbxQ9TW79O9V9Wt9F79P9T9W29P9M959q9V9P9Ut7bmX9TW79O9V9Wt9F79P9T9W29P9M959t9J9H2WbPa9TW79O9V9Wt9F9V9Wt9P9T9P96W9wWVtW94SWt9J9O9sW9T9H9Wbs59TW79O9V9Wt9F9NW9UWV9HtW9q9V79Pt9P9V9U9sW9T9H9Wbzl79IV9RbHDwebcekdCXqM;YeQdbk;A1er3ue99euE99Que9:r998Jjjjjbcj;sb9Rgs8Kjjjjbcbhzasc:Cefcbc;Kbz:tjjjb8AdnabaeSmbabaeadcdtzMjjjb8AkdnamcdGTmbalcrfci4cbyd1:jjjbHjjjjbbhHasc:Cefasyd;8egecdtfaHBdbasaecefBd;8ecbhlcbhednadTmbabheadhOinaHaeydbci4fcb86bbaeclfheaOcufgOmbkcbhlabheadhOinaHaeydbgAci4fgCaCRbbgCceaAcrGgAtV86bbaCcu7aA4ceGalfhlaeclfheaOcufgOmbkcualcdtalcFFFFi0Ehekaecbyd1:jjjbHjjjjbbhzasc:Cefasyd;8egecdtfazBdbasaecefBd;8ealcd4alfhOcehHinaHgecethHaeaO6mbkcbhXcuaecdtgOaecFFFFi0Ecbyd1:jjjbHjjjjbbhHasc:Cefasyd;8egAcdtfaHBdbasaAcefBd;8eaHcFeaOz:tjjjbhQdnadTmbaecufhLcbhKindndnaQabaXcdtfgYydbgAc:v;t;h;Ev2aLGgOcdtfgCydbgHcuSmbceheinazaHcdtfydbaASmdaOaefhHaecefheaQaHaLGgOcdtfgCydbgHcu9hmbkkazaKcdtfaABdbaCaKBdbaKhHaKcefhKkaYaHBdbaXcefgXad9hmbkkaQcbyd:m:jjjbH:bjjjbbasasyd;8ecufBd;8ekcbh8AcualcefgecdtaecFFFFi0Ecbyd1:jjjbHjjjjbbhXasc:Cefasyd;8egecdtfaXBdbasaXBdNeasaecefBd;8ecuadcitadcFFFFe0Ecbyd1:jjjbHjjjjbbhEasc:Cefasyd;8egecdtfaEBdbasaEBd:yeasaecefBd;8eascNefabadalcbz:cjjjbcualcdtgealcFFFFi0Eg3cbyd1:jjjbHjjjjbbhAasc:Cefasyd;8egHcdtfaABdbasaHcefBd;8ea3cbyd1:jjjbHjjjjbbhKasc:Cefasyd;8egHcdtfaKBdbasaHcefBd;8eaAaKaialavazasc:Cefz:djjjbalcbyd1:jjjbHjjjjbbh5asc:Cefasyd;8egHcdtfa5BdbasaHcefBd;8ea3cbyd1:jjjbHjjjjbbhHasc:Cefasyd;8egOcdtfaHBdbasaOcefBd;8ea3cbyd1:jjjbHjjjjbbhOasc:Cefasyd;8egCcdtfaOBdbasaCcefBd;8eaHcFeaez:tjjjbh8EaOcFeaez:tjjjbh8FdnalTmbaEcwfhaindnaXa8AgOcefg8AcdtfydbgCaXaOcdtgefydbgHSmbaCaH9RhhaEaHcitfhga8Faefh8Ja8Eaefh8KcbhQindndnagaQcitfydbgLaO9hmba8KaOBdba8JaOBdbxekdnaXaLcdtg8LfgeclfydbgHaeydbgeSmbaEaecitgCfydbaOSmeaHae9Rh8Maecu7aHfhYaaaCfhHcbheinaYaeSmeaecefheaHydbhCaHcwfhHaCaO9hmbkaea8M6meka8Fa8LfgeaOaLaeydbcuSEBdba8KaLaOa8KydbcuSEBdbkaQcefgQah9hmbkka8Aal9hmbkaAhHaKhOa8FhCa8EhQcbheindndnaeaHydbgL9hmbdnaeaOydbgL9hmbaQydbhLdnaCydbgYcu9hmbaLcu9hmba5aefcb86bbxikdnaYcuSmbaLcuSmbaeaYSmbaAaYcdtfydbaAaLcdtfydb9hmba5aefcd86bbxika5aefh8KdnaeaYSmbaeaLSmba8Kce86bbxika8Kcl86bbxdkdnaeaKaLcdtgYfydb9hmbdnaCydbg8KcuSmbaea8KSmbaQydbghcuSmbaeahSmba8FaYfydbggcuSmbagaLSmba8EaYfydbgYcuSmbaYaLSmbdnaAa8KcdtfydbgLaAaYcdtfydb9hmbaLaAahcdtfydbgYSmbaYaAagcdtfydb9hmba5aefcd86bbxlka5aefcl86bbxika5aefcl86bbxdka5aefcl86bbxeka5aefa5aLfRbb86bbkaHclfhHaOclfhOaCclfhCaQclfhQalaecefge9hmbkdnamcaGTmbaEcwfh8Jcbh8Nindndna5a8NfgyRbbg8Pc9:fPibebekdndndnaAa8Ncdtfydbgea8N9hmbdnaqmbcbhgxdkdnazTmbcbhga8NheinagaqazaecdtgefydbfRbbcdGce4VhgaKaefydbgea8N9hmbxikkcbhga8NheinagaqaefRbbcdGce4VhgaKaecdtfydbgea8N9hmbxdkka5aefRbbhexeka8NheindnaXaecdtgafgeclfydbgHaeydbgeSmbaHae9Rh8AaEaecitfh8MaAaafh8Lcbh8Kina8Ma8KcitfydbgYhednindnaXaecdtgLfgeclfydbgHaeydbgeSmbdnaAaEaecitgOfydbcdtfydba8LydbgQ9hmbcehexikaHae9Rhhaecu7aHfhCa8JaOfhHcbheinaCaeSmeaecefheaHydbhOaHcwfhHaAaOcdtfydbaQ9hmbkaeah6hexdkaKaLfydbgeaY9hmbkcbhekagaece7Vhga8Kcefg8Ka8A9hmbkkaKaafydbgea8N9hmbka8PciagceGEhekayae86bbka8Ncefg8Nal9hmbkkdnaqTmbdndnazTmbazheaAhHalhOindnaqaeydbfRbbceGTmba5aHydbfcl86bbkaeclfheaHclfhHaOcufgOmbxdkkaqheaAhHalhOindnaeRbbceGTmba5aHydbfcl86bbkaecefheaHclfhHaOcufgOmbkkaAhealhOa5hHindna5aeydbfRbbcl9hmbaHcl86bbkaeclfheaHcefhHaOcufgOmbkkamceGTmba5healhHindnaeRbbce9hmbaecl86bbkaecefheaHcufgHmbkkcbhIcualcx2alc;v:Q;v:Qe0Ecbyd1:jjjbHjjjjbbhaasc:Cefasyd;8egecdtfaaBdbasaecefBd;8easc:qefcbBdbas9cb83i1eaaaialavazasc1efz:ejjjbh8RdndnaDmbcbhycbhCxekcbhCawhecbhHindnaeIdbJbbbb9ETmbasaCcdtfaHBdbaCcefhCkaeclfheaDaHcefgH9hmbkcuaCal2gecdtaecFFFFi0Ecbyd1:jjjbHjjjjbbhyasc:Cefasyd;8egecdtfayBdbasaecefBd;8ealTmbdnaCmbcbhCxekarcd4h8KdnazTmbaCcdthhcbhXayhYinaoazaXcdtfydba8K2cdtfhLasheaYhHaChOinaHaLaeydbcdtgQfIdbawaQfIdbNUdbaeclfheaHclfhHaOcufgOmbkaYahfhYaXcefgXal9hmbxdkkaCcdthhcbhXayhYinaoaXa8K2cdtfhLasheaYhHaChOinaHaLaeydbcdtgQfIdbawaQfIdbNUdbaeclfheaHclfhHaOcufgOmbkaYahfhYaXcefgXal9hmbkkcualc8S2gHalc;D;O;f8U0EgQcbyd1:jjjbHjjjjbbheasc:Cefasyd;8egOcdtfaeBdbasaOcefBd;8eaecbaHz:tjjjbh8ScbhDcbh8KdnaCTmbcbhIaQcbyd1:jjjbHjjjjbbh8Kasc:Cefasyd;8egecdtfa8KBdbasaecefBd;8ea8KcbaHz:tjjjb8AcuaCal2gecltgHaecFFFFb0Ecbyd1:jjjbHjjjjbbhDasc:Cefasyd;8egecdtfaDBdbasaecefBd;8eaDcbaHz:tjjjb8AamcjjjjdGTmbcualcltgealcFFFFb0Ecbyd1:jjjbHjjjjbbhIasc:Cefasyd;8egHcdtfaIBdbasaHcefBd;8eaIcbaez:tjjjb8AkdnadTmbcbhLabhHinaaaHclfydbgXcx2fgeIdbaaaHydbgYcx2fgOIdbgR:tg8UaaaHcwfydbghcx2fgQIdlaOIdlg8V:tg8WNaQIdbaR:tg8XaeIdla8V:tg8YN:tg8Zh80aeIdwaOIdwg81:tgBa8XNaQIdwa81:tg83a8UN:tgUh8Xa8Ya83Na8WaBN:tg8Yh8Udna8Za8ZNa8Ya8YNaUaUNMM:rgBJbbbb9EgOTmba8ZaB:vh80aUaB:vh8Xa8YaB:vh8Uka8SaAaYcdtfydbgQc8S2fgea8UaB:rg8Wa8UNNg85aeIdbMUdbaea8Xa8Wa8XNg86Ng87aeIdlMUdlaea80a8Wa80Ng83Ng88aeIdwMUdwaea86a8UNg86aeIdxMUdxaea83a8UNg89aeIdzMUdzaea83a8XNg8:aeIdCMUdCaea8Ua8Wa80a81Na8UaRNa8Va8XNMM:mgZNg83Ng8UaeIdKMUdKaea8Xa83Ng8XaeId3MUd3aea80a83Ng80aeIdaMUdaaea83aZNg83aeId8KMUd8Kaea8WaeIdyMUdya8SaAaXcdtfydbgXc8S2fgea85aeIdbMUdbaea87aeIdlMUdlaea88aeIdwMUdwaea86aeIdxMUdxaea89aeIdzMUdzaea8:aeIdCMUdCaea8UaeIdKMUdKaea8XaeId3MUd3aea80aeIdaMUdaaea83aeId8KMUd8Kaea8WaeIdyMUdya8SaAahcdtfydbgYc8S2fgea85aeIdbMUdbaea87aeIdlMUdlaea88aeIdwMUdwaea86aeIdxMUdxaea89aeIdzMUdzaea8:aeIdCMUdCaea8UaeIdKMUdKaea8XaeId3MUd3aea80aeIdaMUdaaea83aeId8KMUd8Kaea8WaeIdyMUdydnaITmbdnaOTmba8ZaB:vh8ZaUaB:vhUa8YaB:vh8YkaIaQcltfgeaBJbbbZNg8UaUNg8WaeIdlMUdlaea8Ua8ZNg8XaeIdwMUdwaea8Ua8YNg80aeIdbMUdbaea8UaR:ma8YNaUa8VN:ta81a8ZN:tNg8UaeIdxMUdxaIaXcltfgea8WaeIdlMUdlaea8XaeIdwMUdwaea80aeIdbMUdbaea8UaeIdxMUdxaIaYcltfgea8WaeIdlMUdlaea8XaeIdwMUdwaea80aeIdbMUdbaea8UaeIdxMUdxkaHcxfhHaLcifgLad6mbkkdnalTmbJ;n;m;m89J:v:;;w8ZamczGEh8YcbhOaAhQaahHa8SheindnaOaQydb9hmbaecxfgLaLIdbJbbbbMUdbaeczfgLaLIdbJbbbbMUdbaecCfgLaLIdbJbbbbMUdbaea8YaecyfgLIdbg8ZNg8UaeIdbMUdbaeclfgXa8UaXIdbMUdbaecwfgXa8UaXIdbMUdbaecKfgXaXIdbaHIdbg8Xa8UN:tUdbaHcwfIdbh8Waec3fgXaXIdba8UaHclfIdbg80N:tUdbaecafgXaXIdba8Ua8WN:tUdbaec8KfgXIdbhUaLa8Za8UMUdbaXaUa8Ua8Wa8WNa8Xa8XNa80a80NMMNMUdbkaQclfhQaHcxfhHaec8SfhealaOcefgO9hmbkkdnadTmbcbhhabhYinabahcdtfhXcbhHina5aXaHc:G1jjbfydbcdtfydbgOfRbbhedndna5aYaHfydbgQfRbbgLc99fcFeGcpe0mbaec99fcFeGc;:e6mekdnaLcufcFeGce0mba8EaQcdtfydbaO9hmekdnaecufcFeGce0mba8FaOcdtfydbaQ9hmekJbbacJbbacJbbbZaecFeGceSEaLcFeGceSEh88aaaOcx2fgeIdwaaaQcx2fgLIdwgB:tg80:mh86aeIdlaLIdlg83:tg8Z:mh89aeIdbaLIdbgR:tgU:mh8:dnaaaXaHc:K1jjbfydbcdtfydbcx2fgeIdwaB:tg8Va80a80NaUaUNa8Za8ZNMMg8YNa8Va80NaeIdbaR:tg81aUNa8ZaeIdla83:tg85NMMg8Wa80N:tg8Xa8XNa81a8YNa8WaUN:tg8Ua8UNa85a8YNa8Wa8ZN:tg8Wa8WNMM:rg87Jbbbb9ETmba8Xa87:vh8Xa8Wa87:vh8Wa8Ua87:vh8Uka88a8Y:rNg8Ya8XaBNa8UaRNa83a8WNMM:mgZNg87aZNhZa8Xa87Nhna8Wa87Nhca8Ua87Nh9ca8Ya8XNg87a8WNhJa87a8UNh9ea8Ya8WNgTa8UNhSa8Xa87Nh87a8WaTNhTa8Ua8Ya8UNNh9hdnaUa85Na81a89NMg8Xa8XNa8Za8VNa85a86NMg8Ua8UNa80a81Na8Va8:NMg8Wa8WNMM:rg80Jbbbb9ETmba8Xa80:vh8Xa8Wa80:vh8Wa8Ua80:vh8Uka8SaAaQcdtfydbc8S2fgeaeIdba9ha8Ua88a80:rNg80a8UNNMgUMUdbaeaTa8Wa80a8WNg8VNMg81aeIdlMUdlaea87a8Xa80a8XNg8ZNMg85aeIdwMUdwaeaSa8Va8UNMg8VaeIdxMUdxaea9ea8Za8UNMg87aeIdzMUdzaeaJa8Za8WNMg8ZaeIdCMUdCaea9ca8Ua80a8XaBNa8UaRNa83a8WNMMgB:mNg80NMg8UaeIdKMUdKaeaca8Wa80NMg8WaeId3MUd3aeana8Xa80NMg8XaeIdaMUdaaeaZaBa80N:tg80aeId8KMUd8Kaea8YJbbbbMg8YaeIdyMUdya8SaAaOcdtfydbc8S2fgeaUaeIdbMUdbaea81aeIdlMUdlaea85aeIdwMUdwaea8VaeIdxMUdxaea87aeIdzMUdzaea8ZaeIdCMUdCaea8UaeIdKMUdKaea8WaeId3MUd3aea8XaeIdaMUdaaea80aeId8KMUd8Kaea8YaeIdyMUdykaHclfgHcx9hmbkaYcxfhYahcifghad6mbkaCTmbcbhYinJbbbbh8YaaabaYcdtfgeclfydbghcx2fgHIdwaaaeydbggcx2fgOIdwg81:tg8Wa8WNaHIdbaOIdbg85:tg8Xa8XNaHIdlaOIdlg87:tg80a80NMMgRaaaecwfydbgEcx2fgeIdwa81:tg8ZNa8Wa8Wa8ZNa8XaeIdba85:tgUNa80aeIdla87:tgBNMMg8UN:tJbbbbJbbjZaRa8Za8ZNaUaUNaBaBNMMg8VNa8Ua8UN:tg83:va83Jbbbb9BEg83Nh89a8Va8WNa8Za8UN:ta83Nh8:aRaBNa80a8UN:ta83NhZa8Va80NaBa8UN:ta83NhnaRaUNa8Xa8UN:ta83Nhca8Va8XNaUa8UN:ta83Nh9ca8XaBNaUa80N:tg8Ua8UNa80a8ZNaBa8WN:tg8Ua8UNa8WaUNa8Za8XN:tg8Ua8UNMM:rJbbbZNh8UayagaC2g8LcdtfhHayaEaC2g8JcdtfhOayahaC2g8AcdtfhQa81:mhJa87:mh9ea85:mhTcbhLaChXJbbbbhBJbbbbh83JbbbbhRJbbbbh8VJbbbbh81Jbbbbh85Jbbbbh87Jbbbbh88Jbbbbh86inascjdfaLfgecwfa8Ua8:aQIdbaHIdbg8Z:tg80Na89aOIdba8Z:tgUNMg8WNUdbaeclfa8Uana80NaZaUNMg8XNUdbaea8Ua9ca80NacaUNMg80NUdbaecxfa8UaJa8WNa9ea8XNa8ZaTa80NMMMg8ZNUdba8Ua8Wa8XNNa8VMh8Va8Ua8Wa80NNa81Mh81a8Ua8Xa80NNa85Mh85a8Ua8Za8ZNNa8YMh8Ya8Ua8Wa8ZNNaBMhBa8Ua8Xa8ZNNa83Mh83a8Ua80a8ZNNaRMhRa8Ua8Wa8WNNa87Mh87a8Ua8Xa8XNNa88Mh88a8Ua80a80NNa86Mh86aHclfhHaQclfhQaOclfhOaLczfhLaXcufgXmbka8Kagc8S2fgea86aeIdbMUdbaea88aeIdlMUdlaea87aeIdwMUdwaea85aeIdxMUdxaea81aeIdzMUdzaea8VaeIdCMUdCaeaRaeIdKMUdKaea83aeId3MUd3aeaBaeIdaMUdaaea8YaeId8KMUd8Kaea8UaeIdyMUdya8Kahc8S2fgea86aeIdbMUdbaea88aeIdlMUdlaea87aeIdwMUdwaea85aeIdxMUdxaea81aeIdzMUdzaea8VaeIdCMUdCaeaRaeIdKMUdKaea83aeId3MUd3aeaBaeIdaMUdaaea8YaeId8KMUd8Kaea8UaeIdyMUdya8KaEc8S2fgea86aeIdbMUdbaea88aeIdlMUdlaea87aeIdwMUdwaea85aeIdxMUdxaea81aeIdzMUdzaea8VaeIdCMUdCaeaRaeIdKMUdKaea83aeId3MUd3aeaBaeIdaMUdaaea8YaeId8KMUd8Kaea8UaeIdyMUdyaDa8LcltfhXcbhHaChQinaXaHfgeascjdfaHfgOIdbaeIdbMUdbaeclfgLaOclfIdbaLIdbMUdbaecwfgLaOcwfIdbaLIdbMUdbaecxfgeaOcxfIdbaeIdbMUdbaHczfhHaQcufgQmbkaDa8AcltfhXcbhHaChQinaXaHfgeascjdfaHfgOIdbaeIdbMUdbaeclfgLaOclfIdbaLIdbMUdbaecwfgLaOcwfIdbaLIdbMUdbaecxfgeaOcxfIdbaeIdbMUdbaHczfhHaQcufgQmbkaDa8JcltfhXcbhHaChQinaXaHfgeascjdfaHfgOIdbaeIdbMUdbaeclfgLaOclfIdbaLIdbMUdbaecwfgLaOcwfIdbaLIdbMUdbaecxfgeaOcxfIdbaeIdbMUdbaHczfhHaQcufgQmbkaYcifgYad6mbkkcbhOdndnamcwGg9imbJbbbbhRcbh6cbh9kcbh0xekcbh6a3cbyd1:jjjbHjjjjbbh0asc:Cefasyd;8egecdtfa0BdbasaecefBd;8ecua0alabadaAz:fjjjbgQcltaQcjjjjiGEcbyd1:jjjbHjjjjbbh9kasc:Cefasyd;8egecdtfa9kBdbasaecefBd;8ea9kaQa0aaalz:gjjjbJFFuuhRaQTmba9kheaQhHinaeIdbg8UaRaRa8U9EEhRaeclfheaHcufgHmbkaQh6kasydNeh9mdnalTmba9mclfhea9mydbhQa5hHalhLcbhOincbaeydbgXaQ9RaHRbbcpeGEaOfhOaHcefhHaeclfheaXhQaLcufgLmbkaOce4hOkcuadaO9Rcifg9ncx2a9nc;v:Q;v:Qe0Ecbyd1:jjjbHjjjjbbh9oasc:Cefasyd;8egecdtfa9oBdbasaecefBd;8ecua9ncdta9ncFFFFi0Ecbyd1:jjjbHjjjjbbh9pasc:Cefasyd;8egecdtfa9pBdbasaecefBd;8ea3cbyd1:jjjbHjjjjbbh8Pasc:Cefasyd;8egecdtfa8PBdbasaecefBd;8ealcbyd1:jjjbHjjjjbbh9qasc:Cefasyd;8egecdtfa9qBdbasaecefBd;8eaxaxNa8RJbbjZamclGEgnanN:vh88Jbbbbh86dnadak9nmbdna9nci6mbasyd:yeh9raCclth9sa9ocwfh9tJbbbbh87Jbbbbh86inascNefabadalaAz:cjjjbabhgcbh8Ncbh3inaba3cdtfh8LcbheindnaAagaefydbgOcdtghfydbgQaAa8Laec:W1jjbfydbcdtfydbgHcdtgEfydbgLSmba5aHfRbbgYcv2a5aOfRbbgXfc;a1jjbfRbbg8AaXcv2aYfg8Jc;a1jjbfRbbg8MVcFeGTmbdnaLaQ9nmba8Jc;G1jjbfRbbcFeGmekdnaXcufcFeGce0mbaYTmba8EahfydbaH9hmekdnaXTmbaYcufcFeGce0mba8FaEfydbaO9hmeka9oa8Ncx2fgQaHaOa8McFeGgLEBdlaQaOaHaLEBdbaQaLa8AGcb9hBdwa8Ncefh8Nkaeclfgecx9hmbkdna3cifg3ad9pmbagcxfhga8Ncifa9n9nmekka8NTmdcbh8Jina8SaAa9oa8Jcx2fghydbgLcdtgQfydbggc8S2fgeIdwaaahydlgXcx2fgHIdwg8XNaeIdzaHIdbg80NaeIdaMg8Ua8UMMa8XNaeIdlaHIdlg8ZNaeIdCa8XNaeId3Mg8Ua8UMMa8ZNaeIdba80NaeIdxa8ZNaeIdKMg8Ua8UMMa80NaeId8KMMM:lh8UJbbbbJbbjZaeIdyg8W:va8WJbbbb9BEh8Wdndnahydwg8LmbJFFuuh83xekJbbbbJbbjZa8SaAaXcdtfydbc8S2fgeIdygU:vaUJbbbb9BEaeIdwaaaLcx2fgHIdwgUNaeIdzaHIdbg8YNaeIdaMgBaBMMaUNaeIdlaHIdlgBNaeIdCaUNaeId3MgUaUMMaBNaeIdba8YNaeIdxaBNaeIdKMgUaUMMa8YNaeId8KMMM:lNh83ka8Wa8UNhBdnaCTmba8KaLc8S2fgOIdwa8XNaOIdza80NaOIdaMg8Ua8UMMa8XNaOIdla8ZNaOIdCa8XNaOId3Mg8Ua8UMMa8ZNaOIdba80NaOIdxa8ZNaOIdKMg8Ua8UMMa80NaOId8KMMMh8UayaXaC2gYcdtfhHaDaLaC2gEcltfheaOIdyhUaChOinaHIdbg8Wa8WaUNaecxfIdba8XaecwfIdbNa80aeIdbNa8ZaeclfIdbNMMMg8Wa8WM:tNa8UMh8UaHclfhHaeczfheaOcufgOmbkdndna8LmbJbbbbh8Wxeka8KaXc8S2fgOIdwaaaLcx2fgeIdwg80NaOIdzaeIdbg8ZNaOIdaMg8Wa8WMMa80NaOIdlaeIdlgUNaOIdCa80NaOId3Mg8Wa8WMMaUNaOIdba8ZNaOIdxaUNaOIdKMg8Wa8WMMa8ZNaOId8KMMMh8WayaEcdtfhHaDaYcltfheaOIdyh8YaChOinaHIdbg8Xa8Xa8YNaecxfIdba80aecwfIdbNa8ZaeIdbNaUaeclfIdbNMMMg8Xa8XM:tNa8WMh8WaHclfhHaeczfheaOcufgOmbka8W:lh8WkaBa8U:lMhBa83a8WMh83dndndna5aLfRbbc9:fPddbekaKaQfydbgQaLSmbaAaXcdtfydbhEindndna8EaQcdtgYfydbgecuSmbaAaecdtfydbaESmekdna8FaYfydbgecuSmbaAaecdtfydbaESmekaXheka8KaQc8S2fgOIdwaaaecx2fgHIdwg8XNaOIdzaHIdbg80NaOIdaMg8Ua8UMMa8XNaOIdlaHIdlg8ZNaOIdCa8XNaOId3Mg8Ua8UMMa8ZNaOIdba80NaOIdxa8ZNaOIdKMg8Ua8UMMa80NaOId8KMMMh8UayaeaC2cdtfhHaDaQaC2cltfheaOIdyhUaChOinaHIdbg8Wa8WaUNaecxfIdba8XaecwfIdbNa80aeIdbNa8ZaeclfIdbNMMMg8Wa8WM:tNa8UMh8UaHclfhHaeczfheaOcufgOmbkaBa8U:lMhBaKaYfydbgQaL9hmbkka5aXfRbbci9hmea8LTmeaKaXcdtfydbgQaXSmeindndna8EaQcdtgYfydbgecuSmbaAaecdtfydbagSmekdna8FaYfydbgecuSmbaAaecdtfydbagSmekaLheka8KaQc8S2fgOIdwaaaecx2fgHIdwg8XNaOIdzaHIdbg80NaOIdaMg8Ua8UMMa8XNaOIdlaHIdlg8ZNaOIdCa8XNaOId3Mg8Ua8UMMa8ZNaOIdba80NaOIdxa8ZNaOIdKMg8Ua8UMMa80NaOId8KMMMh8UayaeaC2cdtfhHaDaQaC2cltfheaOIdyhUaChOinaHIdbg8Wa8WaUNaecxfIdba8XaecwfIdbNa80aeIdbNa8ZaeclfIdbNMMMg8Wa8WM:tNa8UMh8UaHclfhHaeczfheaOcufgOmbka83a8U:lMh83aKaYfydbgQaX9hmbxdkkdna8Fa8Ea8EaQfydbaXSEaKaQfydbgYcdtfydbgQcu9hmbaKaXcdtfydbhQka8KaYc8S2fgOIdwaaaQcx2fgeIdwg8XNaOIdzaeIdbg80NaOIdaMg8Ua8UMMa8XNaOIdlaeIdlg8ZNaOIdCa8XNaOId3Mg8Ua8UMMa8ZNaOIdba80NaOIdxa8ZNaOIdKMg8Ua8UMMa80NaOId8KMMMh8UayaQaC2ggcdtfhHaDaYaC2gEcltfheaOIdyhUaChOinaHIdbg8Wa8WaUNaecxfIdba8XaecwfIdbNa80aeIdbNa8ZaeclfIdbNMMMg8Wa8WM:tNa8UMh8UaHclfhHaeczfheaOcufgOmbkdndna8LmbJbbbbh8Wxeka8KaQc8S2fgOIdwaaaYcx2fgeIdwg80NaOIdzaeIdbg8ZNaOIdaMg8Wa8WMMa80NaOIdlaeIdlgUNaOIdCa80NaOId3Mg8Wa8WMMaUNaOIdba8ZNaOIdxaUNaOIdKMg8Wa8WMMa8ZNaOId8KMMMh8WayaEcdtfhHaDagcltfheaOIdyh8YaChOinaHIdbg8Xa8Xa8YNaecxfIdba80aecwfIdbNa8ZaeIdbNaUaeclfIdbNMMMg8Xa8XM:tNa8WMh8WaHclfhHaeczfheaOcufgOmbka8W:lh8WkaBa8U:lMhBa83a8WMh83kaha83aBa83aB9DgeEUdwahaLaXaea8Lcb9hGgeEBdlahaXaLaeEBdba8Jcefg8Ja8N9hmbkascjdfcbcj;qbz:tjjjb8Aa9thea8NhHinascjdfaeydbcA4cF8FGgOcFAaOcFA6EcdtfgOaOydbcefBdbaecxfheaHcufgHmbkcbhecbhHinascjdfaefgOydbhQaOaHBdbaQaHfhHaeclfgecj;qb9hmbkcbhea9thHinascjdfaHydbcA4cF8FGgOcFAaOcFA6EcdtfgOaOydbgOcefBdba9paOcdtfaeBdbaHcxfhHa8Naecefge9hmbkadak9RgOci9Uh9udnalTmbcbhea8PhHinaHaeBdbaHclfhHalaecefge9hmbkkcbh9va9qcbalz:tjjjbh9waOcO9Uh9xa9uce4h9ycbh3cbh8Adnina9oa9pa8Acdtfydbcx2fg8JIdwg8Ua889Emea3a9u9pmeJFFuuh8Wdna9ya8N9pmba9oa9pa9ycdtfydbcx2fIdwJbb;aZNh8Wkdna8Ua8W9ETmba8Ua869ETmba3a9x0mdkdna9waAa8Jydlg8Mcdtg9zfgEydbgQfg9ARbba9waAa8Jydbggcdtg9Bfydbgefg9CRbbVmba5agfRbbh9Ddna9maecdtfgHclfydbgOaHydbgHSmbaOaH9RhLaaaQcx2fhYaaaecx2fhha9raHcitfhecbhHceh8Ldnindna8PaeydbcdtfydbgOaQSmba8PaeclfydbcdtfydbgXaQSmbaOaXSmbaaaXcx2fgXIdbaaaOcx2fgOIdbg8X:tg8UahIdlaOIdlg80:tg8YNahIdba8X:tgBaXIdla80:tg8WN:tg8Za8UaYIdla80:tg83NaYIdba8X:tg8Va8WN:tg80Na8WahIdwaOIdwgU:tg81Na8YaXIdwaU:tg8XN:tg8Ya8WaYIdwaU:tg85Na83a8XN:tg8WNa8XaBNa81a8UN:tgUa8Xa8VNa85a8UN:tg8UNMMa8Za8ZNa8Ya8YNaUaUNMMa80a80Na8Wa8WNa8Ua8UNMMN:rJbbj8:N9FmdkaecwfheaHcefgHaL6h8LaLaH9hmbkka8LceGTmba9ycefh9yxekdndndndna9Dc9:fPdebdkagheinaEydbhOdndna8EaecdtgHfydbgecuSmbaAaecdtfydbaOSmekdna8FaHfydbgecuSmbaAaecdtfydbaOSmeka8Mheka8PaHfaeBdbaKaHfydbgeag9hmbxikkdna8Fa8Ea8Ea9Bfydba8MSEaKa9Bfydbggcdtfydbgecu9hmbaKa9zfydbheka8Pa9Bfa8MBdbaeh8Mka8Pagcdtfa8MBdbka9Cce86bba9Ace86bba8JIdwg8Ua86a86a8U9DEh86a9vcefh9vcecda9DceSEa3fh3ka8Acefg8Aa8N9hmbkka9vTmddnalTmbcbhXcbhhindna8PahcdtgefydbgOahSmbaAaOcdtfydbhgdnahaAaefydb9hgEmba8Sagc8S2fgea8Sahc8S2fgHIdbaeIdbMUdbaeaHIdlaeIdlMUdlaeaHIdwaeIdwMUdwaeaHIdxaeIdxMUdxaeaHIdzaeIdzMUdzaeaHIdCaeIdCMUdCaeaHIdKaeIdKMUdKaeaHId3aeId3MUd3aeaHIdaaeIdaMUdaaeaHId8KaeId8KMUd8KaeaHIdyaeIdyMUdyaITmbaIagcltfgeaIahcltfgHIdbaeIdbMUdbaeaHIdlaeIdlMUdlaeaHIdwaeIdwMUdwaeaHIdxaeIdxMUdxkaCTmba8KaOc8S2fgea8Kahc8S2g8LfgHIdbaeIdbMUdbaeaHIdlaeIdlMUdlaeaHIdwaeIdwMUdwaeaHIdxaeIdxMUdxaeaHIdzaeIdzMUdzaeaHIdCaeIdCMUdCaeaHIdKaeIdKMUdKaeaHId3aeId3MUd3aeaHIdaaeIdaMUdaaeaHId8KaeId8KMUd8KaeaHIdyaeIdyMUdya9saO2hYaDhHaChQinaHaYfgeaHaXfgOIdbaeIdbMUdbaeclfgLaOclfIdbaLIdbMUdbaecwfgLaOcwfIdbaLIdbMUdbaecxfgeaOcxfIdbaeIdbMUdbaHczfhHaQcufgQmbkaEmbJbbbbJbbjZa8Sa8LfgeIdyg8U:va8UJbbbb9BEaeIdwaaagcx2fgHIdwg8UNaeIdzaHIdbg8WNaeIdaMg8Xa8XMMa8UNaeIdlaHIdlg8XNaeIdCa8UNaeId3Mg8Ua8UMMa8XNaeIdba8WNaeIdxa8XNaeIdKMg8Ua8UMMa8WNaeId8KMMM:lNg8Ua87a87a8U9DEh87kaXa9sfhXahcefghal9hmbkcbhHa8EheindnaeydbgOcuSmbdnaHa8PaOcdtgQfydbgO9hmbcuhOa8EaQfydbgQcuSmba8PaQcdtfydbhOkaeaOBdbkaeclfhealaHcefgH9hmbkcbhHa8FheindnaeydbgOcuSmbdnaHa8PaOcdtgQfydbgO9hmbcuhOa8FaQfydbgQcuSmba8PaQcdtfydbhOkaeaOBdbkaeclfhealaHcefgH9hmbkka87a86aCEh87cbhHabhecbhOindnaAa8PaeydbcdtfydbgXcdtfydbgQaAa8PaeclfydbcdtfydbgYcdtfydbgLSmbaQaAa8PaecwfydbcdtfydbggcdtfydbghSmbaLahSmbabaHcdtfgQaXBdbaQcwfagBdbaQclfaYBdbaHcifhHkaecxfheaOcifgOad6mbkdndna9imbaHhdxekdnaHak0mbaHhdxekdnaRa879FmbaHhdxekJFFuuhRcbhdabhecbhOindna9ka0aeydbgQcdtfydbcdtfIdbg8Ua879ETmbaeclf8Pdbh9EabadcdtfgLaQBdbaLclfa9E83dba8UaRaRa8U9EEhRadcifhdkaecxfheaOcifgOaH6mbkkadak0mbxdkkascNefabadalaAz:cjjjbkdndnadak0mbadhhxekdna9imbadhhxekdnaRa889FmbadhhxekcehLinaRJbb;aZNg8Ua88a8Ua889DEh8XJbbbbh8Udna6Tmba9khea6hHinaeIdbg8Wa8Ua8Wa8X9FEa8Ua8Wa8U9EEh8UaeclfheaHcufgHmbkkJFFuuhRcbhhabhecbhHindna9ka0aeydbgOcdtfydbcdtfIdbg8Wa8X9ETmbaeclf8Pdbh9EabahcdtfgQaOBdbaQclfa9E83dba8WaRaRa8W9EEhRahcifhhkaecxfheaHcifgHad6mbkdnaLahad9hVceGmbadhhxdka8Ua86a86a8U9DEh86ahak9nmecbhLahhdaRa889FmbkkdnamcjjjjdGTmba9qcbalz:tjjjbh8LdnahTmbabheahhHina8LaeydbgOfce86bba8LaAaOcdtfydbfce86bbaeclfheaHcufgHmbkkascNefabahalaAz:cjjjbdndndnalTmbcbhQasyd:yehEindna8LaQfRbbTmbdna5aQfRbbgecl0mbceaetcQGmekdnaAaQcdtgXfydbgeaQSmbaaaQcx2fgHaaaecx2fge8Pdb83dbaHcwfaecwfydbBdbxeka8SaQc8S2fgLIdyg9ca9cJL:3;rUNg8UMh88aLIdwg9ha8UMhRaLIdlgxa8UMh8VaLIdbg9Fa8UMhUaLIdag9Ga8UaaaQcx2fggIdwg89N:th81aLId3g9Ha8UagIdlg8:N:th85aLIdKg9IagIdbgZa8UN:th8YJbbbbhcaLIdCg9JJbbbbMh87aLIdzg9KJbbbbMhBaLIdxgWJbbbbMh83dndnaCTmbaQhOinJbbbba88a8KaOc8S2fgHIdyg8U:va8UJbbbb9BEh8UaDaOaC2cltfheaHIdaa88Na81Mh81aHId3a88Na85Mh85aHIdKa88Na8YMh8YaHIdCa88Na87Mh87aHIdza88NaBMhBaHIdxa88Na83Mh83aHIdwa88NaRMhRaHIdla88Na8VMh8VaHIdba88NaUMhUaChHina81aecxfIdbg8ZaecwfIdbg8WNa8UN:th81a85a8ZaeclfIdbg8XNa8UN:th85a87a8Wa8XNa8UN:th87aUaeIdbg80a80Na8UN:thUa8Ya8Za80Na8UN:th8YaBa8Wa80Na8UN:thBa83a8Xa80Na8UN:th83aRa8Wa8WNa8UN:thRa8Va8Xa8XNa8UN:th8VaeczfheaHcufgHmbkaKaOcdtfydbgOaQ9hmbkaITmbaIaQcltfgeIdxhSaeIdwhJaeIdlh9eaeIdbh8UxekJbbbbhSJbbbbhJJbbbbh9eJbbbbh8UkaBaU:vg8Xa8YNa81:ta87aBa83aU:vg8WN:tg81a8Va83a8WN:tg8Z:vg80a8Wa8YNa85:tg8VN:th85aJa8Ua8XN:ta9ea8Ua8WN:tg83a80N:tg87aRaBa8XN:ta81a80N:tgB:vgR:mh81a83a8Z:vgJ:mh9ednJbbbba8Ua8UaU:vgTN:ta83aJN:ta87aRN:tg83:la88J:983:g81Ng8U9ETmba81a85Na9ea8VNaTa8YNaS:tMMa83:vhckaU:la8U9ETmba8Z:la8U9ETmbaB:la8U9ETmbaT:macNa8X:ma81acNa85aB:vMgBNa8W:ma9eacNa80:maBNa8Va8Z:vMMg87Na8Y:maU:vMMMh88a9maXfgeclfydbgHaeydbge9RhYaEaecitfhXJbbbbh8UdnaHaeSg8JmbJbbbbh8UaXheaYhOinaaaeclfydbcx2fgHIdwa89:tg8Wa8WNaHIdbaZ:tg8Wa8WNaHIdla8::tg8Wa8WNMMg8Waaaeydbcx2fgHIdwa89:tg8Xa8XNaHIdbaZ:tg8Xa8XNaHIdla8::tg8Xa8XNMMg8Xa8Ua8Ua8X9DEg8Ua8Ua8W9DEh8UaecwfheaOcufgOmbkkaBa89:tg8Wa8WNa88aZ:tg8Wa8WNa87a8::tg8Wa8WNMMa8U:rg8Ua8UN9EmbaLId8Khcdna8JmbcbhOcehLdninaaaXclfydbcx2fgeIdbaaaXydbcx2fgHIdbg8X:tg8Ua8:aHIdlg80:tg8YNaZa8X:tg83aeIdla80:tg8WN:tg8Za8Ua87a80:tgRNa88a8X:tg8Va8WN:tg80Na8Wa89aHIdwgU:tg81Na8YaeIdwaU:tg8XN:tg8Ya8WaBaU:tg85NaRa8XN:tg8WNa8Xa83Na81a8UN:tgUa8Xa8VNa85a8UN:tg8UNMMa8Za8ZNa8Ya8YNaUaUNMMa80a80Na8Wa8WNa8Ua8UNMMN:rJbbj8:N9FmeaXcwfhXaOcefgOaY6hLaYaO9hmbkkaLceGmekJbbbbJbbjZa9c:va9cJbbbb9BEg8Ua9haBNa9Ka88Na9GMg8Wa8WMMaBNaxa87Na9JaBNa9HMg8Wa8WMMa87Na9Fa88NaWa87Na9IMg8Wa8WMMa88NacMMM:lNa8Ua9ha89Na9KaZNa9GMg8Wa8WMMa89Naxa8:Na9Ja89Na9HMg8Wa8WMMa8:Na9FaZNaWa8:Na9IMg8Wa8WMMaZNacMMM:lNJbb;aZNJ:983:g81M9EmbagaBUdwaga87Udlaga88UdbkaQcefgQal9hmbkaCTmecbhLindna8LaLfRbbTmbaAaLcdtgefydbaL9hmba5aLfhEaaaLcx2fhOaKaefh8JayaLaC2cdtfh8AcbhgincuhQdnaERbbci9hmbaLhQa8JydbgeaLSmbayagcdtgHfhXa8AaHfIdbh8UaLhQinaQhHcuhQdnaXaeaC2cdtfIdba8U9CmbaHcuSmbaHhQa8Kaec8S2fIdya8KaHc8S2fIdy9ETmbaehQkaKaecdtfydbgeaL9hmbkkayagcdtfhXaDagcltfhYaLheinaXaeaC2cdtfJbbbbJbbjZa8KaeaQaQcuSEgHc8S2fIdyg8U:va8UJbbbb9BEaYaHaC2cltfgHIdwaOIdwNaHIdbaOIdbNaHIdlaOIdlNMMaHIdxMNUdbaKaecdtfydbgeaL9hmbkagcefggaC9hmbkkaLcefgLalSmixbkkaCmekcbhCkaiavaoarawaCalaaayazasa8Rasc1efa5a8Laqz:hjjjbkdnamcjjjjlGTmbazmbahTmbcbhQabheina5aeydbgAfRbbc3thLaecwfgKydbhHdndna8EaAcdtgYfydbaeclfgXydbgOSmbcbhCa8FaOcdtfydbaA9hmekcjjjj94hCkaeaLaCVaAVBdba5aOfRbbc3thLdndna8EaOcdtfydbaHSmbcbhCa8FaHcdtfydbaO9hmekcjjjj94hCkaXaLaCVaOVBdba5aHfRbbc3thCdndna8EaHcdtfydbaASmbcbhOa8FaYfydbaH9hmekcjjjj94hOkaKaCaOVaHVBdbaecxfheaQcifgQah6mbkkdnazTmbahTmbahheinabazabydbcdtfydbBdbabclfhbaecufgembkkdnaPTmbaPana86:rNUdbkasyd;8egecdtasc:Ceffc98fhHdninaeTmeaHydbcbyd:m:jjjbH:bjjjbbaHc98fhHaecufhexbkkascj;sbf8Kjjjjbahk;Yieouabydlhvabydbclfcbaicdtz:tjjjbhoadci9UhrdnadTmbdnalTmbaehwadhDinaoalawydbcdtfydbcdtfgqaqydbcefBdbawclfhwaDcufgDmbxdkkaehwadhDinaoawydbcdtfgqaqydbcefBdbawclfhwaDcufgDmbkkdnaiTmbcbhDaohwinawydbhqawaDBdbawclfhwaqaDfhDaicufgimbkkdnadci6mbinaecwfydbhwaeclfydbhDaeydbhidnalTmbalawcdtfydbhwalaDcdtfydbhDalaicdtfydbhikavaoaicdtfgqydbcitfaDBdbavaqydbcitfawBdlaqaqydbcefBdbavaoaDcdtfgqydbcitfawBdbavaqydbcitfaiBdlaqaqydbcefBdbavaoawcdtfgwydbcitfaiBdbavawydbcitfaDBdlawawydbcefBdbaecxfhearcufgrmbkkabydbcbBdbk:todDue99aicd4aifhrcehwinawgDcethwaDar6mbkcuaDcdtgraDcFFFFi0Ecbyd1:jjjbHjjjjbbhwaoaoyd9GgqcefBd9GaoaqcdtfawBdbawcFearz:tjjjbhkdnaiTmbalcd4hlaDcufhxcbhminamhDdnavTmbavamcdtfydbhDkcbadaDal2cdtfgDydlgwawcjjjj94SEgwcH4aw7c:F:b:DD2cbaDydbgwawcjjjj94SEgwcH4aw7c;D;O:B8J27cbaDydwgDaDcjjjj94SEgDcH4aD7c:3F;N8N27axGhwamcdthPdndndnavTmbakawcdtfgrydbgDcuSmeadavaPfydbal2cdtfgsIdbhzcehqinaqhrdnadavaDcdtfydbal2cdtfgqIdbaz9CmbaqIdlasIdl9CmbaqIdwasIdw9BmlkarcefhqakawarfaxGgwcdtfgrydbgDcu9hmbxdkkakawcdtfgrydbgDcuSmbadamal2cdtfgsIdbhzcehqinaqhrdnadaDal2cdtfgqIdbaz9CmbaqIdlasIdl9CmbaqIdwasIdw9BmikarcefhqakawarfaxGgwcdtfgrydbgDcu9hmbkkaramBdbamhDkabaPfaDBdbamcefgmai9hmbkkakcbyd:m:jjjbH:bjjjbbaoaoyd9GcufBd9GdnaeTmbaiTmbcbhDaehwinawaDBdbawclfhwaiaDcefgD9hmbkcbhDaehwindnaDabydbgrSmbawaearcdtfgrydbBdbaraDBdbkawclfhwabclfhbaiaDcefgD9hmbkkk:hrdvuv998Jjjjjbca9Rgoczfcwfcbyd11jjbBdbaocb8Pdj1jjb83izaocwfcbydN1jjbBdbaocb8Pd:m1jjb83ibdnadTmbaicd4hrdnabmbdnalTmbcbhwinaealawcdtfydbar2cdtfhDcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkawcefgwad9hmbxikkarcdthwcbhDincbhiinaoczfaifgqaeaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkaeawfheaDcefgDad9hmbxdkkdnalTmbcbhwinabawcx2fgiaealawcdtfydbar2cdtfgDIdbUdbaiaDIdlUdlaiaDIdwUdwcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkawcefgwad9hmbxdkkarcdthlcbhwaehDinabawcx2fgiaeawar2cdtfgqIdbUdbaiaqIdlUdlaiaqIdwUdwcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkaDalfhDawcefgwad9hmbkkJbbbbaoIdbaoIdzgx:tgkakJbbbb9DEgkaoIdlaoIdCgm:tgPaPak9DEgkaoIdwaoIdKgP:tgsasak9DEhsdnabTmbadTmbJbbbbJbbjZas:vasJbbbb9BEhkinabakabIdbax:tNUdbabclfgoakaoIdbam:tNUdbabcwfgoakaoIdbaP:tNUdbabcxfhbadcufgdmbkkdnavTmbavaPUdwavamUdlavaxUdbkask:ZlewudnaeTmbcbhvabhoinaoavBdbaoclfhoaeavcefgv9hmbkkdnaiTmbcbhrinadarcdtfhwcbhDinalawaDcdtgvc:G1jjbfydbcdtfydbcdtfydbhodnabalawavfydbcdtfydbgqcdtfgkydbgvaqSmbinakabavgqcdtfgxydbgvBdbaxhkaqav9hmbkkdnabaocdtfgkydbgvaoSmbinakabavgocdtfgxydbgvBdbaxhkaoav9hmbkkdnaqaoSmbabaqaoaqao0Ecdtfaqaoaqao6EBdbkaDcefgDci9hmbkarcifgrai6mbkkdnaembcbskcbhxindnalaxcdtgvfydbax9hmbaxhodnabavfgDydbgvaxSmbaDhqinaqabavgocdtfgkydbgvBdbakhqaoav9hmbkkaDaoBdbkaxcefgxae9hmbkcbhvabhocbhkindndnavalydbgq9hmbdnavaoydbgq9hmbaoakBdbakcefhkxdkaoabaqcdtfydbBdbxekaoabaqcdtfydbBdbkaoclfhoalclfhlaeavcefgv9hmbkakk;Jiilud99duabcbaecltz:tjjjbhvdnalTmbadhoaihralhwinarcwfIdbhDarclfIdbhqavaoydbcltfgkarIdbakIdbMUdbakclfgxaqaxIdbMUdbakcwfgxaDaxIdbMUdbakcxfgkakIdbJbbjZMUdbaoclfhoarcxfhrawcufgwmbkkdnaeTmbavhraehkinarcxfgoIdbhDaocbBdbararIdbJbbbbJbbjZaD:vaDJbbbb9BEgDNUdbarclfgoaDaoIdbNUdbarcwfgoaDaoIdbNUdbarczfhrakcufgkmbkkdnalTmbinavadydbcltfgrcxfgkaicwfIdbarcwfIdb:tgDaDNaiIdbarIdb:tgDaDNaiclfIdbarclfIdb:tgDaDNMMgDakIdbgqaqaD9DEUdbadclfhdaicxfhialcufglmbkkdnaeTmbavcxfhrinabarIdbUdbarczfhrabclfhbaecufgembkkk:moerudnaoTmbaecd4hzdnavTmbaicd4hHavcdthOcbhAindnaPaAfRbbTmbaAhednaDTmbaDaAcdtfydbhekdnasTmbasaefRbbceGmekdnamaAfRbbclSmbabaeaz2cdtfgiaraAcx2fgCIdbakNaxIdbMUdbaiaCIdlakNaxIdlMUdlaiaCIdwakNaxIdwMUdwkadaeaH2cdtfhXaqheawhiavhCinaXaeydbcdtgQfaiIdbalaQfIdb:vUdbaeclfheaiclfhiaCcufgCmbkkawaOfhwaAcefgAao9hmbxdkkdnasmbcbheaDhiindnaPaefRbbTmbaehCdnaDTmbaiydbhCkamaefRbbclSmbabaCaz2cdtfgCarIdbakNaxIdbMUdbaCarclfIdbakNaxIdlMUdlaCarcwfIdbakNaxIdwMUdwkaiclfhiarcxfhraoaecefge9hmbxdkkdnaDTmbindnaPRbbTmbasaDydbgefRbbceGmbamRbbclSmbabaeaz2cdtfgearIdbakNaxIdbMUdbaearclfIdbakNaxIdlMUdlaearcwfIdbakNaxIdwMUdwkaPcefhPaDclfhDamcefhmarcxfhraocufgombxdkkazcdthicbheindnaPaefRbbTmbasaefRbbceGmbamaefRbbclSmbabarIdbakNaxIdbMUdbabclfarclfIdbakNaxIdlMUdbabcwfarcwfIdbakNaxIdwMUdbkarcxfhrabaifhbaoaecefge9hmbkkk8MbabaeadaialavcbcbcbcbcbaoarawaDz:bjjjbk8MbabaeadaialavaoarawaDaqakaxamaPz:bjjjbkRbababaeadaialavaoarawaDaqakaxcjjjjdVamz:bjjjbk:d8Koque99due99duq998Jjjjjbc;Wb9Rgq8Kjjjjbcbhkaqcxfcbc;Kbz:tjjjb8Aaqcualcx2alc;v:Q;v:Qe0Ecbyd1:jjjbHjjjjbbgxBdxaqceBd2axaialavcbcbz:ejjjb8AaqcualcdtalcFFFFi0Egmcbyd1:jjjbHjjjjbbgiBdzaqcdBd2dndnJFF959eJbbjZawJbbjZawJbbjZ9DE:vawJ9VO:d869DEgw:lJbbb9p9DTmbaw:OhPxekcjjjj94hPkadci9Uhsarco9UhzdndnaombaPcd9imekdnalTmbaPcuf:YhwdnaoTmbcbhvaihHaxhOindndnaoavfRbbceGTmbavcjjjjlVhAxekdndnaOclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcqthAdndnaOcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXVhAdndnaOIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXcCtVhAkaHaABdbaHclfhHaOcxfhOalavcefgv9hmbxdkkaxhvaihOalhHindndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcCthAdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqtaAVhAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaOaAaXVBdbavcxfhvaOclfhOaHcufgHmbkkadTmbcbhkaehvcbhOinakaiavclfydbcdtfydbgHaiavcwfydbcdtfydbgA9haiavydbcdtfydbgXaH9haXaA9hGGfhkavcxfhvaOcifgOad6mbkkarci9UhQdndnaz:Z:rJbbbZMgw:lJbbb9p9DTmbaw:Ohvxekcjjjj94hvkaQ:ZhLcbhKc:bwhzdninakaQ9pmeazaP9Rcd9imeavazcufavaz9iEaPcefavaP9kEhYdnalTmbaYcuf:YhwdnaoTmbcbhOaihHaxhvindndnaoaOfRbbceGTmbaOcjjjjlVhAxekdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcqthAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXVhAdndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXcCtVhAkaHaABdbaHclfhHavcxfhvalaOcefgO9hmbxdkkaxhvaihOalhHindndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcCthAdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqtaAVhAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaOaAaXVBdbavcxfhvaOclfhOaHcufgHmbkkcbhOdnadTmbaehvcbhHinaOaiavclfydbcdtfydbgAaiavcwfydbcdtfydbgX9haiavydbcdtfydbgraA9haraX9hGGfhOavcxfhvaHcifgHad6mbkkJbbbbh8Adnas:ZgCaL:taY:Ygwaz:Y:tgENak:Zg3aO:Zg5:tNa3aL:tawaP:Y:tg8ENa5aC:tNMg8FJbbbb9BmbaCa3:ta8EaEa5aL:tNNNa8F:vh8AkdndnaOaQ0mbaOhkaYhPxekaOhsaYhzkdndnaKcl0mbdna8AawMJbbbZMgw:lJbbb9p9DTmbaw:Ohvxdkcjjjj94hvxekaPazfcd9ThvkaKcefgKcs9hmbkkdndndnakmbJbbjZhwcbhicdhvaDmexdkalcd4alfhHcehOinaOgvcethOavaH6mbkcbhOaqcuavcdtgYavcFFFFi0Ecbyd1:jjjbHjjjjbbgKBdCaqciBd2aqamcbyd1:jjjbHjjjjbbgzBdKaqclBd2dndndndnalTmbaPcuf:YhwaoTmecbhOaihAaxhHindndnaoaOfRbbceGTmbaOcjjjjlVhXxekdndnaHclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqthXdndnaHcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkaXarVhXdndnaHIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkaXarcCtVhXkaAaXBdbaAclfhAaHcxfhHalaOcefgO9hmbxikkaKcFeaYz:tjjjb8AcbhPcbhvxdkaxhOaihHalhAindndnaOIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcCthXdndnaOclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkarcqtaXVhXdndnaOcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkaHaXarVBdbaOcxfhOaHclfhHaAcufgAmbkkaKcFeaYz:tjjjbhravcufhocbhPcbhYindndndnaraiaYcdtgKfydbgAcm4aA7c:v;t;h;Ev2gvcs4av7aoGgHcdtfgXydbgOcuSmbcehvinaiaOcdtgOfydbaASmdaHavfhOavcefhvaraOaoGgHcdtfgXydbgOcu9hmbkkaXaYBdbaPhvaPcefhPxekazaOfydbhvkazaKfavBdbaYcefgYal9hmbkcuaPc8S2gOaPc;D;O;f8U0Ehvkcbhraqavcbyd1:jjjbHjjjjbbgvBd3aqcvBd2avcbaOz:tjjjbhOdnadTmbaehiinJbbnnJbbjZazaiydbgAcdtfydbgvazaiclfydbgHcdtfydbgYSavazaicwfydbgXcdtfydbgKSGgoEh8EdnaxaHcx2fgHIdbaxaAcx2fgAIdbg5:tgCaxaXcx2fgXIdlaAIdlg8A:tgwNaXIdba5:tg3aHIdla8A:tg8FN:tgLaLNa8FaXIdwaAIdwgE:tgaNawaHIdwaE:tg8FN:tgwawNa8Fa3NaaaCN:tgCaCNMM:rg3Jbbbb9ETmbaLa3:vhLaCa3:vhCawa3:vhwkaOavc8S2fgvavIdbawa8Ea3:rNg3awNNg8FMUdbavaCa3aCNgaNghavIdlMUdlavaLa3aLNg8ENggavIdwMUdwavaaawNgaavIdxMUdxava8EawNg8JavIdzMUdzava8EaCNg8EavIdCMUdCavawa3aLaENawa5Na8AaCNMM:mg8ANg5NgwavIdKMUdKavaCa5NgCavId3MUd3avaLa5NgLavIdaMUdaava5a8ANg5avId8KMUd8Kava3avIdyMUdydnaombaOaYc8S2fgva8FavIdbMUdbavahavIdlMUdlavagavIdwMUdwavaaavIdxMUdxava8JavIdzMUdzava8EavIdCMUdCavawavIdKMUdKavaCavId3MUd3avaLavIdaMUdaava5avId8KMUd8Kava3avIdyMUdyaOaKc8S2fgva8FavIdbMUdbavahavIdlMUdlavagavIdwMUdwavaaavIdxMUdxava8JavIdzMUdzava8EavIdCMUdCavawavIdKMUdKavaCavId3MUd3avaLavIdaMUdaava5avId8KMUd8Kava3avIdyMUdykaicxfhiarcifgrad6mbkkcbhAaqcuaPcdtgvaPcFFFFi0Egicbyd1:jjjbHjjjjbbgHBdaaqcoBd2aqaicbyd1:jjjbHjjjjbbgiBd8KaqcrBd2aHcFeavz:tjjjbhYdnalTmbazhHinJbbbbJbbjZaOaHydbgXc8S2fgvIdygw:vawJbbbb9BEavIdwaxcwfIdbgwNavIdzaxIdbgCNavIdaMgLaLMMawNavIdlaxclfIdbgLNavIdCawNavId3MgwawMMaLNavIdbaCNavIdxaLNavIdKMgwawMMaCNavId8KMMM:lNhwdndnaYaXcdtgvfgXydbcuSmbaiavfIdbaw9ETmekaXaABdbaiavfawUdbkaHclfhHaxcxfhxalaAcefgA9hmbkkJbbbbhwdnaPTmbinaiIdbgCawawaC9DEhwaiclfhiaPcufgPmbkkakcd4akfhOcehiinaigvcethiavaO6mbkcbhiaqcuavcdtgOavcFFFFi0Ecbyd1:jjjbHjjjjbbgHBdyaHcFeaOz:tjjjbhXdnadTmbavcufhrcbhPcbhxindnazaeaxcdtfgvydbcdtfydbgiazavclfydbcdtfydbgOSmbaiazavcwfydbcdtfydbgvSmbaOavSmbaYavcdtfydbhAdndnaYaOcdtfydbgvaYaicdtfydbgi9pmbavaA9pmbaAhlaihoavhAxekdnaAai9pmbaAav9pmbaihlavhoxekavhlaAhoaihAkabaPcx2fgvaABdbavcwfaoBdbavclfalBdbdnaXaoc:3F;N8N2alc:F:b:DD27aAc;D;O:B8J27arGgOcdtfgvydbgicuSmbcehHinaHhvdnabaicx2fgiydbaA9hmbaiydlal9hmbaiydwaoSmikavcefhHaXaOavfarGgOcdtfgvydbgicu9hmbkkavaPBdbaPcefhPkaxcifgxad6mbkaPci2hikdnaDmbcwhvxdkaw:rhwcwhvkaDawUdbkavcdthvdninavTmeavc98fgvaqcxffydbcbyd:m:jjjbH:bjjjbbxbkkaqc;Wbf8Kjjjjbaik:2ldwue9:8Jjjjjbc;Wb9Rgr8Kjjjjbcbhwarcxfcbc;Kbz:tjjjb8AdnabaeSmbabaeadcdtzMjjjb8AkarcualcdtalcFFFFi0EgDcbyd1:jjjbHjjjjbbgqBdxarceBd2aqcbaialavcbarcxfz:djjjbcualcx2alc;v:Q;v:Qe0Ecbyd1:jjjbHjjjjbbhkarcxfaryd2gxcdtgmfakBdbaraxcefgPBd2akaialavcbcbz:ejjjb8AarcxfaPcdtfaDcbyd1:jjjbHjjjjbbgvBdbaraxcdfgiBd2arcxfaicdtfcuavalaeadaqz:fjjjbgecltaecjjjjiGEcbyd1:jjjbHjjjjbbgiBdbaiaeavakalz:gjjjbdnadTmbaoaoNhocbhwabhlcbhkindnaiavalydbgecdtfydbcdtfIdbao9ETmbalclf8PdbhsabawcdtfgqaeBdbaqclfas83dbawcifhwkalcxfhlakcifgkad6mbkkaxcifhlamarcxffcwfhkdninalTmeakydbcbyd:m:jjjbH:bjjjbbakc98fhkalcufhlxbkkarc;Wbf8Kjjjjbawk:XCoDud99vue99vuo998Jjjjjbc;Wb9Rgw8KjjjjbdndnarmbcbhDxekawcxfcbc;Kbz:tjjjb8Aawcuadcx2adc;v:Q;v:Qe0Ecbyd1:jjjbHjjjjbbgqBdxawceBd2aqaeadaicbcbz:ejjjb8AawcuadcdtadcFFFFi0Egkcbyd1:jjjbHjjjjbbgxBdzawcdBd2adcd4adfhmceheinaegicetheaiam6mbkcbhPawcuaicdtgsaicFFFFi0Ecbyd1:jjjbHjjjjbbgzBdCawciBd2dndnar:ZgH:rJbbbZMgO:lJbbb9p9DTmbaO:Ohexekcjjjj94hekaicufhAc:bwhDcbhCadhXcbhQinaeaDcufaeaD9iEaPcefaeaP9kEhLdndnadTmbaLcuf:YhOaqhiaxheadhmindndnaiIdbaONJbbbZMgK:lJbbb9p9DTmbaK:OhYxekcjjjj94hYkaYcCthYdndnaiclfIdbaONJbbbZMgK:lJbbb9p9DTmbaK:Oh8Axekcjjjj94h8Aka8AcqtaYVhYdndnaicwfIdbaONJbbbZMgK:lJbbb9p9DTmbaK:Oh8Axekcjjjj94h8AkaeaYa8AVBdbaicxfhiaeclfheamcufgmmbkazcFeasz:tjjjbhEcbh3cbh5indnaEaxa5cdtfydbgYcm4aY7c:v;t;h;Ev2gics4ai7aAGgmcdtfg8AydbgecuSmbaeaYSmbcehiinaEamaifaAGgmcdtfg8AydbgecuSmeaicefhiaeaY9hmbkka8AaYBdba3aecuSfh3a5cefg5ad9hmbxdkkazcFeasz:tjjjb8Acbh3kJbbbbh8EdnaX:ZgKaH:taL:YgOaD:Y:tg8FNaC:Zgaa3:Zgh:tNaaaH:taOaP:Y:tggNahaK:tNMg8JJbbbb9BmbaKaa:taga8FahaH:tNNNa8J:vh8EkaPaLa3ar0giEhPaCa3aiEhCdna3arSmbaLaDaiEgDaP9Rcd9imbdndnaQcl0mbdna8EaOMJbbbZMgO:lJbbb9p9DTmbaO:Ohexdkcjjjj94hexekaPaDfcd9Theka3aXaiEhXaQcefgQcs9hmekkdndnaCmbcihicbhDxekcbhiawakcbyd1:jjjbHjjjjbbg5BdKawclBd2aPcuf:YhKdndnadTmbaqhiaxheadhmindndnaiIdbaKNJbbbZMgO:lJbbb9p9DTmbaO:OhYxekcjjjj94hYkaYcCthYdndnaiclfIdbaKNJbbbZMgO:lJbbb9p9DTmbaO:Oh8Axekcjjjj94h8Aka8AcqtaYVhYdndnaicwfIdbaKNJbbbZMgO:lJbbb9p9DTmbaO:Oh8Axekcjjjj94h8AkaeaYa8AVBdbaicxfhiaeclfheamcufgmmbkazcFeasz:tjjjbhEcbhDcbh3indndndnaEaxa3cdtgLfydbgYcm4aY7c:v;t;h;Ev2gics4ai7aAGgmcdtfg8AydbgecuSmbcehiinaxaecdtgefydbaYSmdamaifheaicefhiaEaeaAGgmcdtfg8Aydbgecu9hmbkka8Aa3BdbaDhiaDcefhDxeka5aefydbhika5aLfaiBdba3cefg3ad9hmbkcuaDc32giaDc;j:KM;jb0EhexekazcFeasz:tjjjb8AcbhDcbhekawaecbyd1:jjjbHjjjjbbgeBd3awcvBd2aecbaiz:tjjjbh8Aavcd4hxdnadTmbdnalTmbaxcdthEa5hYaqhealhmadhAina8AaYydbc32fgiaeIdbaiIdbMUdbaiaeclfIdbaiIdlMUdlaiaecwfIdbaiIdwMUdwaiamIdbaiIdxMUdxaiamclfIdbaiIdzMUdzaiamcwfIdbaiIdCMUdCaiaiIdKJbbjZMUdKaYclfhYaecxfheamaEfhmaAcufgAmbxdkka5hmaqheadhYina8Aamydbc32fgiaeIdbaiIdbMUdbaiaeclfIdbaiIdlMUdlaiaecwfIdbaiIdwMUdwaiaiIdxJbbbbMUdxaiaiIdzJbbbbMUdzaiaiIdCJbbbbMUdCaiaiIdKJbbjZMUdKamclfhmaecxfheaYcufgYmbkkdnaDTmba8AhiaDheinaiaiIdbJbbbbJbbjZaicKfIdbgO:vaOJbbbb9BEgONUdbaiclfgmaOamIdbNUdbaicwfgmaOamIdbNUdbaicxfgmaOamIdbNUdbaiczfgmaOamIdbNUdbaicCfgmaOamIdbNUdbaic3fhiaecufgembkkcbhYawcuaDcdtgLaDcFFFFi0Egicbyd1:jjjbHjjjjbbgeBdaawcoBd2awaicbyd1:jjjbHjjjjbbgEBd8KaecFeaLz:tjjjbh3dnadTmbJbbjZJbbjZaK:vaPceSEaoNgOaONhKaxcdthxalheinaKaec;81jjbalEgmIdwa8Aa5ydbgAc32fgiIdC:tgOaONamIdbaiIdx:tgOaONamIdlaiIdz:tgOaONMMNaqcwfIdbaiIdw:tgOaONaqIdbaiIdb:tgOaONaqclfIdbaiIdl:tgOaONMMMhOdndna3aAcdtgifgmydbcuSmbaEaifIdbaO9ETmekamaYBdbaEaifaOUdbka5clfh5aqcxfhqaeaxfheadaYcefgY9hmbkkaba3aLzMjjjb8AcrhikaicdthiinaiTmeaic98fgiawcxffydbcbyd:m:jjjbH:bjjjbbxbkkawc;Wbf8KjjjjbaDk:Ydidui99ducbhi8Jjjjjbca9Rglczfcwfcbyd11jjbBdbalcb8Pdj1jjb83izalcwfcbydN1jjbBdbalcb8Pd:m1jjb83ibdndnaembJbbjFhvJbbjFhoJbbjFhrxekadcd4cdthwincbhdinalczfadfgDabadfIdbgvaDIdbgoaoav9EEUdbaladfgDavaDIdbgoaoav9DEUdbadclfgdcx9hmbkabawfhbaicefgiae9hmbkalIdwalIdK:thralIdlalIdC:thoalIdbalIdz:thvkJbbbbavavJbbbb9DEgvaoaoav9DEgvararav9DEk9DeeuabcFeaicdtz:tjjjbhlcbhbdnadTmbindnalaeydbcdtfgiydbcu9hmbaiabBdbabcefhbkaeclfheadcufgdmbkkabk;7idqui998Jjjjjbc;Wb9Rgl8Kjjjjbalcxfcbc;Kbz:tjjjb8Aadcd4adfhvcehoinaogrcethoarav6mbkalcuarcdtgoarcFFFFi0Ecbyd1:jjjbHjjjjbbgvBdxavcFeaoz:tjjjbhwdnadTmbaicd4hDarcufhqcbhkindndnawcbaeakaD2cdtfgrydlgiaicjjjj94SEgocH4ao7c:F:b:DD2cbarydbgxaxcjjjj94SEgocH4ao7c;D;O:B8J27cbarydwgmamcjjjj94SEgrcH4ar7c:3F;N8N27aqGgvcdtfgrydbgocuSmbam::hPai::hsax::hzcehiinaihrdnaeaoaD2cdtfgiIdbaz9CmbaiIdlas9CmbaiIdwaP9BmikarcefhiawavarfaqGgvcdtfgrydbgocu9hmbkkarakBdbakhokabakcdtfaoBdbakcefgkad9hmbkkcbhrdninarc98Smealcxfarfydbcbyd:m:jjjbH:bjjjbbarc98fhrxbkkalc;Wbf8Kjjjjbk9teiucbcbyd:q:jjjbgeabcifc98GfgbBd:q:jjjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;teeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiaeydlBdlaiaeydwBdwaiaeydxBdxaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk:3eedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdxaialBdwaialBdlaialBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabk9teiucbcbyd:q:jjjbgeabcrfc94GfgbBd:q:jjjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikTeeucbabcbyd:q:jjjbge9Rcifc98GaefgbBd:q:jjjbdnabZbcztge9nmbabae9RcFFifcz4nb8Akkk:Iedbcjwk1eFFuuFFuuFFuuFFuFFFuFFFuFbbbbbbbbebbbdbbbbbbbebbbebbbdbbbbbbbbbbbeeeeebebbebbebebbbeebbbbbbbbbbbbeeeeeebebbeeebeebbbbebebbbbbbbbbbbbbbbbbbc1Dkxebbbdbbb:GNbb",e=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var t,n=WebAssembly.instantiate(a(i),{}).then(function(y){t=y.instance,t.exports.__wasm_call_ctors()});function a(y){for(var S=new Uint8Array(y.length),b=0;b<y.length;++b){var T=y.charCodeAt(b);S[b]=T>96?T-97:T>64?T-39:T+4}for(var v=0,b=0;b<y.length;++b)S[v++]=S[b]<60?e[S[b]]:(S[b]-60)*64+S[++b];return S.buffer.slice(0,v)}function r(y){if(!y)throw new Error("Assertion failed")}function s(y){return new Uint8Array(y.buffer,y.byteOffset,y.byteLength)}function o(y,S,b,T){var v=t.exports.sbrk,A=v(b*4),P=v(b*T*4),_=new Uint8Array(t.exports.memory.buffer);_.set(s(S),P),y(A,P,b,T*4),_=new Uint8Array(t.exports.memory.buffer);var w=new Uint32Array(b);return new Uint8Array(w.buffer).set(_.subarray(A,A+b*4)),v(A-v(0)),w}function c(y,S,b){var T=t.exports.sbrk,v=T(S.length*4),A=T(b*4),P=new Uint8Array(t.exports.memory.buffer),_=s(S);P.set(_,v);var w=y(A,v,S.length,b);P=new Uint8Array(t.exports.memory.buffer);var I=new Uint32Array(b);new Uint8Array(I.buffer).set(P.subarray(A,A+b*4)),_.set(P.subarray(v,v+S.length*4)),T(v-T(0));for(var N=0;N<S.length;++N)S[N]=I[S[N]];return[I,w]}function l(y){for(var S=0,b=0;b<y.length;++b){var T=y[b];S=S<T?T:S}return S}function h(y,S,b,T,v,A,P,_,w){var I=t.exports.sbrk,N=I(4),L=I(b*4),z=I(v*A),O=I(b*4),D=new Uint8Array(t.exports.memory.buffer);D.set(s(T),z),D.set(s(S),O);var $=y(L,O,b,z,v,A,P,_,w,N);D=new Uint8Array(t.exports.memory.buffer);var U=new Uint32Array($);s(U).set(D.subarray(L,L+$*4));var j=new Float32Array(1);return s(j).set(D.subarray(N,N+4)),I(N-I(0)),[U,j[0]]}function d(y,S,b,T,v,A,P,_,w,I,N,L,z){var O=t.exports.sbrk,D=O(4),$=O(b*4),U=O(v*A),j=O(v*_),X=O(w.length*4),te=O(b*4),fe=I?O(v):0,G=new Uint8Array(t.exports.memory.buffer);G.set(s(T),U),G.set(s(P),j),G.set(s(w),X),G.set(s(S),te),I&&G.set(s(I),fe);var ee=y($,te,b,U,v,A,j,_,X,w.length,fe,N,L,z,D);G=new Uint8Array(t.exports.memory.buffer);var ne=new Uint32Array(ee);s(ne).set(G.subarray($,$+ee*4));var H=new Float32Array(1);return s(H).set(G.subarray(D,D+4)),O(D-O(0)),[ne,H[0]]}function f(y,S,b,T,v,A,P,_,w,I,N,L,z){var O=t.exports.sbrk,D=O(4),$=O(v*A),U=O(v*_),j=O(w.length*4),X=O(b*4),te=I?O(v):0,fe=new Uint8Array(t.exports.memory.buffer);fe.set(s(T),$),fe.set(s(P),U),fe.set(s(w),j),fe.set(s(S),X),I&&fe.set(s(I),te);var G=y(X,b,$,v,A,U,_,j,w.length,te,N,L,z,D);fe=new Uint8Array(t.exports.memory.buffer),s(S).set(fe.subarray(X,X+G*4)),s(T).set(fe.subarray($,$+v*A)),s(P).set(fe.subarray(U,U+v*_));var ee=new Float32Array(1);return s(ee).set(fe.subarray(D,D+4)),O(D-O(0)),[G,ee[0]]}function p(y,S,b,T){var v=t.exports.sbrk,A=v(b*T),P=new Uint8Array(t.exports.memory.buffer);P.set(s(S),A);var _=y(A,b,T);return v(A-v(0)),_}function g(y,S,b,T,v,A,P,_){var w=t.exports.sbrk,I=w(_*4),N=w(b*T),L=w(b*A),z=new Uint8Array(t.exports.memory.buffer);z.set(s(S),N),v&&z.set(s(v),L);var O=y(I,N,b,T,L,A,P,_);z=new Uint8Array(t.exports.memory.buffer);var D=new Uint32Array(O);return s(D).set(z.subarray(I,I+O*4)),w(I-w(0)),D}function x(y,S,b,T,v,A,P,_,w){var I=t.exports.sbrk,N=I(4),L=I(b*4),z=I(v*A),O=I(b*4),D=P?I(v):0,$=new Uint8Array(t.exports.memory.buffer);$.set(s(T),z),$.set(s(S),O),P&&$.set(s(P),D);var U=y(L,O,b,z,v,A,D,_,w,N);$=new Uint8Array(t.exports.memory.buffer);var j=new Uint32Array(U);s(j).set($.subarray(L,L+U*4));var X=new Float32Array(1);return s(X).set($.subarray(N,N+4)),I(N-I(0)),[j,X[0]]}function m(y,S,b,T,v,A,P){var _=t.exports.sbrk,w=_(b*4),I=_(v*A),N=_(b*4),L=new Uint8Array(t.exports.memory.buffer);L.set(s(T),I),L.set(s(S),N);var z=y(w,N,b,I,v,A,P);L=new Uint8Array(t.exports.memory.buffer);var O=new Uint32Array(z);return s(O).set(L.subarray(w,w+z*4)),_(w-_(0)),O}var u={LockBorder:1,Sparse:2,ErrorAbsolute:4,Prune:8,Regularize:16,Permissive:32,_InternalDebug:1<<30};return{ready:n,supported:!0,compactMesh:function(y){r(y instanceof Uint32Array||y instanceof Int32Array||y instanceof Uint16Array||y instanceof Int16Array),r(y.length%3==0);var S=y.BYTES_PER_ELEMENT==4?y:new Uint32Array(y);return c(t.exports.meshopt_optimizeVertexFetchRemap,S,l(y)+1)},generatePositionRemap:function(y,S){return r(y instanceof Float32Array),r(y.length%S==0),r(S>=3),o(t.exports.meshopt_generatePositionRemap,y,y.length/S,S)},simplify:function(y,S,b,T,v,A){r(y instanceof Uint32Array||y instanceof Int32Array||y instanceof Uint16Array||y instanceof Int16Array),r(y.length%3==0),r(S instanceof Float32Array),r(S.length%b==0),r(b>=3),r(T>=0&&T<=y.length),r(T%3==0),r(v>=0);for(var P=0,_=0;_<(A?A.length:0);++_)r(A[_]in u),P|=u[A[_]];var w=y.BYTES_PER_ELEMENT==4?y:new Uint32Array(y),I=h(t.exports.meshopt_simplify,w,y.length,S,S.length/b,b*4,T,v,P);return I[0]=y instanceof Uint32Array?I[0]:new y.constructor(I[0]),I},simplifyWithAttributes:function(y,S,b,T,v,A,P,_,w,I){r(y instanceof Uint32Array||y instanceof Int32Array||y instanceof Uint16Array||y instanceof Int16Array),r(y.length%3==0),r(S instanceof Float32Array),r(S.length%b==0),r(b>=3),r(T instanceof Float32Array),r(T.length==v*(S.length/b)),r(v>=0),r(P==null||P instanceof Uint8Array),r(P==null||P.length==S.length/b),r(_>=0&&_<=y.length),r(_%3==0),r(w>=0),r(Array.isArray(A)),r(v>=A.length),r(A.length<=32);for(var N=0;N<A.length;++N)r(A[N]>=0);for(var L=0,N=0;N<(I?I.length:0);++N)r(I[N]in u),L|=u[I[N]];var z=y.BYTES_PER_ELEMENT==4?y:new Uint32Array(y),O=d(t.exports.meshopt_simplifyWithAttributes,z,y.length,S,S.length/b,b*4,T,v*4,new Float32Array(A),P,_,w,L);return O[0]=y instanceof Uint32Array?O[0]:new y.constructor(O[0]),O},simplifyWithUpdate:function(y,S,b,T,v,A,P,_,w,I){r(y instanceof Uint32Array||y instanceof Int32Array||y instanceof Uint16Array||y instanceof Int16Array),r(y.length%3==0),r(S instanceof Float32Array),r(S.length%b==0),r(b>=3),r(T instanceof Float32Array),r(T.length==v*(S.length/b)),r(v>=0),r(P==null||P instanceof Uint8Array),r(P==null||P.length==S.length/b),r(_>=0&&_<=y.length),r(_%3==0),r(w>=0),r(Array.isArray(A)),r(v>=A.length),r(A.length<=32);for(var N=0;N<A.length;++N)r(A[N]>=0);for(var L=0,N=0;N<(I?I.length:0);++N)r(I[N]in u),L|=u[I[N]];var z=y.BYTES_PER_ELEMENT==4?y:new Uint32Array(y),O=f(t.exports.meshopt_simplifyWithUpdate,z,y.length,S,S.length/b,b*4,T,v*4,new Float32Array(A),P,_,w,L);if(y!==z)for(var N=0;N<O[0];++N)y[N]=z[N];return O},getScale:function(y,S){return r(y instanceof Float32Array),r(y.length%S==0),r(S>=3),p(t.exports.meshopt_simplifyScale,y,y.length/S,S*4)},simplifyPoints:function(y,S,b,T,v,A){return r(y instanceof Float32Array),r(y.length%S==0),r(S>=3),r(b>=0&&b<=y.length/S),T?(r(T instanceof Float32Array),r(T.length%v==0),r(v>=3),r(y.length/S==T.length/v),g(t.exports.meshopt_simplifyPoints,y,y.length/S,S*4,T,v*4,A,b)):g(t.exports.meshopt_simplifyPoints,y,y.length/S,S*4,void 0,0,0,b)},simplifySloppy:function(y,S,b,T,v,A){r(y instanceof Uint32Array||y instanceof Int32Array||y instanceof Uint16Array||y instanceof Int16Array),r(y.length%3==0),r(S instanceof Float32Array),r(S.length%b==0),r(b>=3),r(T==null||T instanceof Uint8Array),r(T==null||T.length==S.length/b),r(v>=0&&v<=y.length),r(v%3==0),r(A>=0);var P=y.BYTES_PER_ELEMENT==4?y:new Uint32Array(y),_=x(t.exports.meshopt_simplifySloppy,P,y.length,S,S.length/b,b*4,T,v,A);return _[0]=y instanceof Uint32Array?_[0]:new y.constructor(_[0]),_},simplifyPrune:function(y,S,b,T){r(y instanceof Uint32Array||y instanceof Int32Array||y instanceof Uint16Array||y instanceof Int16Array),r(y.length%3==0),r(S instanceof Float32Array),r(S.length%b==0),r(b>=3),r(T>=0);var v=y.BYTES_PER_ELEMENT==4?y:new Uint32Array(y),A=m(t.exports.meshopt_simplifyPrune,v,y.length,S,S.length/b,b*4,T);return A=y instanceof Uint32Array?A:new y.constructor(A),A}}})();var Ih=new TextEncoder;function wc(i){let e=2166136261;for(let t of Ih.encode(i.toLowerCase()))e=(Math.imul(e,16777619)^t)>>>0;return e}var Ux=1n<<63n;var Dx=wc("transformBone");var Qf=i=>Math.min(1,Math.max(0,i)),Rh=i=>i<=.04045?i/12.92:((i+.055)/1.055)**2.4,Uh=i=>Math.round(255*Qf(i<=.0031308?i*12.92:1.055*i**(1/2.4)-.055));var ep=/table|shelf|shelve|cabinet|sideboard|nightstand|dresser|dcupboard|dplinth|rack|counter|desk|plinth|stand|cupboard|workbench|sorting|bench|bookcase|stool|kiln|kitbox/,Ph=i=>!!i.arrange||!!i.cabinet||ep.test(i.id);var mn=(i,e,t,n)=>`<label class="field">${Ve(i)}<select ${e}>${t.map(a=>Array.isArray(a)?Mc(a[0],a[1],n):Mc(a,Ii(String(a)),n)).join("")}</select></label>`,la=(i,e,t,n,a,r,s="")=>`<label class="range"><span>${Ve(i)} <output data-unit="${Ve(s)}">${Number(r.toFixed(2))}${Ve(s)}</output></span><input aria-label="${Ve(i)}" data-slide="${e}" type="range" min="${t}" max="${n}" step="${a}" value="${r}"></label>`,Nh=(i,e,t=!1)=>`<label class="cost" title="Price in Simoleons"><span>\xA7</span><input aria-label="Price in Simoleons for item ${e+1}" type="number" inputmode="numeric" step="1" min="0" max="999999" required value="${i.price}" ${t?"data-bag-price":"data-price"}="${e}"></label>`,kh=(i,e)=>`<label class="pick"><input type="checkbox" aria-label="Include item ${e+1}" data-choose="${e}" ${i.on?"checked":""}><span>${et("checkmark")}</span></label>`,tp=(i,e)=>i.r.cabinet?'<img src="./media/display-single.webp" class="thumb" alt="">':i.r.arrange==="reading"?'<img src="./media/bedroom-single.webp" class="thumb" alt="">':is(e.items[i.r.id]),Lh=(i,e)=>i.shot?`<img src="${i.shot}" class="thumb" alt="">`:tp(i,e);function Tc(i,e,t,n=!1){let{r:a,on:r}=i;return`<div class="part ${!n&&!r?"off":""}">${n?"":kh(i,e)}
 <button class="open-part" data-${n?"bag-":""}edit="${e}" aria-label="Customise ${Ve(Bn(a,t))}">${Lh(i,t)}${ir(a,t)}</button>
 ${Nh(a,e,n)}${n?Hn("trash_can","Remove "+On(a,t),'data-remove="'+e+'"'):Hn("pencil","Edit "+On(a,t),'data-edit="'+e+'"')}</div>`}function Dh(i,e,t){let n=i.filter(r=>r.on).length,a=Dt.filter(r=>r!==e).sort((r,s)=>+(s.kind===e.kind)-+(r.kind===e.kind)).slice(0,2);return`<div class="heading"><h3>${n} of ${i.length} selected</h3><button class="link" data-all="${n!==i.length}">${n===i.length?"Clear all":"Select all"}</button></div>
 <p class="muted">Choose pieces and set their in-game prices in Simoleons (\xA7).</p>
 <div class="parts">${i.map((r,s)=>Tc(r,s,t)).join("")}</div>
 <p class="note">${et("house")}<span>Room scenery stays here. Each selected piece exports separately, with its surface d\xE9cor attached.</span></p>
 <div class="related"><h4>More sets</h4><div>${a.map(r=>`<button data-related="${r.id}">${oa(r)}${r.title}</button>`).join("")}</div></div>`}function Fh(i,e="Colour"){return`<div class="palette"><div class="heading"><h4>${Ve(e)}</h4><button data-tint="" class="link">Original</button></div>
 <div class="colours">${xh.map(([t,n])=>`<button title="${t}" aria-label="${t}" style="--sw:${n}" data-tint="${n}" aria-pressed="${i.tint===n}">${i.tint===n?et("checkmark"):""}</button>`).join("")}
 <label class="custom" title="Custom colour">${et("pipette")}<input type="color" aria-label="Custom colour" data-colour value="${i.tint||"#ffdb38"}"></label></div></div>`}function Oh(i,e,t){let n=vh(i,t).params;return aa(e,t).filter(([r,s,o])=>o&&!(i.arrange==="bed"&&r==="style")&&!(e.pack==="monsters"&&r==="thing")&&Object.keys(o).length>1).map(([r,s,o])=>{let c=Array.isArray(o)?o:Object.keys(o),l=n[r];return mn(s,'data-param="'+Ve(r)+'"',c,l)}).join("")}function Bh(i,e){return mn("Design",'data-change="variant"',e.rows.map((t,n)=>[n,e.labels?.[n]||(n===e.cover?"Original \xB7 ":"")+(n+1)+" / "+e.rows.length]),i.variant)}function zh(i,e){return e.pack==="plants"?mn("Planter",'data-change="pot"',[["none","No pot"],["cream","Ceramic"],["clay","Clay"]],i.pot):""}var np=[["friends","Plush parade"],["pantry","Pantry"],["spa","Bathroom"],["minerals","Geology"],["empty","Empty"]];function ip(i){let e=i.cabinet,t=(n,a)=>mn(n,'data-frame="'+a+'"',Ci.map(([r,s])=>[s,r]),e[a]);return`<div class="heading"><h4>Cabinet builder</h4>${et("hammer")}</div>
 <div class="mix">${mn("Load layout",'data-frame="preset"',np,e.preset)}${mn("Shelves",'data-frame="rows"',[2,3,4],e.rows)}${mn("Sections",'data-frame="cols"',[1,2,3],e.cols)}${t("Wood & shelves","frame")}${t("Back panel","back")}</div>`}function ap(i,e){return i?`<details class="technical"><summary>Model details</summary>
 <p>${i.dims.map(t=>t.toFixed(2)).join(" \xD7 ")} tiles \xB7 width, height, depth</p>
 <p>Prepared triangles \xB7 ${i.levels.map(tr).join(" / ")}</p>
 ${i.notes.map(t=>"<p>"+Ve(t)+"</p>").join("")}
 <label class="low"><input type="checkbox" data-change="smallLOD" ${e.smallLOD?"checked":""}>Prefer fewer triangles</label></details>`:""}function Hh(i,e,t,n,a){let{r,m:s}=i,o=t.items[r.id],c=s?.surfaces,l=c?.length?`<button class="style-it" data-style><span>${et("move")} Style surface</span><small>${r.decor.length?"Arrange "+r.decor.length+" accessories":"Add clutter"} \xB7 ${c.length} ${c.length===1?"surface":"surfaces"} ${et("arrow_right")}</small></button>`:!s&&Ph(r)&&r.arrange!=="bed"?'<div class="looking">Finding flat surfaces\u2026</div>':"";return`<div class="piece-title">
 ${n?kh(i,e):""}${Lh(i,t)}${ir(r,t)}${Nh(r,e)}</div>
 <p class="muted">\xA7 In-game price \xB7 Free download</p>
 ${l}${r.cabinet?ip(r):`<div class="mix">${Bh(r,o)}${zh(r,o)}${Oh(r,o,t)}</div>`}
 ${r.cabinet?"":Fh(r,o.pack==="plants"&&r.pot!=="none"?"Pot colour":o.pack==="furniture"?"Main colour":"Colour")}
 ${r.tint&&!r.cabinet?mn("Surface finish",'data-change="finish"',[["original","Original texture"],["linen","Linen"],["wool","Wool"],["wood","Wood"],["stone","Stone"]],r.finish):""}
 ${la("Body size","size",.12,3.9,.01,r.size," tiles")}
 <div id="technical">${ap(s,r)}</div>
 ${n?`<div class="piece-actions">${Kt("All pieces","grid_fine",'data-mode="scene"')}${Kt("This piece only","arrow_down_to_bracket","data-alone","plain")}</div>`:""}
 <p class="note">${et("cube")}<span>Only this piece exports. The setting is for preview. No seating, storage or interactions. ${r.decor.length?"Accessories are part of the same object.":""}</span></p>`}var Sc=[["Favourites","potteryvase potterymug potterybowl potteryjar potteryplate artsketchbook ftablelamp knitbasket knityarn sewingfolded plaloe plmonstera monsterpenguin monsterhedgehog monstersheep idol trgemstone trcrystals"],["Produce","sproduceapples sproducebananas sproducegrapes sproducetomatoes mfruit plstrawberry plpumpkin pllettuce"],["Groceries","sgroceriescoffee sgroceriesjam sgroceriesflakes sgroceriesloops sgroceriesbeans sgroceriescorn sgroceriesshells drink dshake dsodabottle mcake mcookies mdonuts mfruit"],["Housewares","potterymug potterybowl potteryplate potteryteapot potterypitcher potteryvase potteryjar potteryplanter ftablelamp shouseholdtissues shouseholdtowels spharmacycream spharmacypaste shouseholddetergent shouseholdsoftener sewingbox sewingfolded sewingmachine sewingcushion knityarn knitbasket knitjar knitbowl artsketchbook artbrushjar artfruit deskglobe"],["Plants","plmonstera plfern plaloe plgrass plrose pltulip plsunflower pllavender plbamboo"],["Gems & idols","idol gem crystal trcrystals trgemstone trboulders trore relic pearl chest coins goblet"],["Plushies",""]];function Ec(i,e){let t=Sc[e]||Sc[0],n=t[1].split(" ").filter(a=>a&&i.items[a]);return t[0]==="Plushies"&&(n=Object.keys(i.items).filter(a=>i.items[a].pack==="monsters")),t[0]==="Groceries"&&(n=[...new Set(n.concat(Object.keys(i.items).filter(a=>/^s(groceries|dairy|bakery)/.test(a))))]),t[0]==="Produce"&&(n=[...new Set(n.concat(Object.keys(i.items).filter(a=>a.startsWith("sproduce"))))]),`<div class="heading"><h4>Add clutter</h4>${mn("",'data-clutter aria-label="Clutter category"',Sc.map(([a],r)=>[r,a]),e)}</div>
 <div class="little-grid">${n.map(a=>`<button data-add="${a}" aria-label="Add ${Ve(i.items[a].name)}">${is(i.items[a])}${Ve(Ii(i.items[a].name))}</button>`).join("")}</div>`}function An(i,e){let{m:t,r:n}=i,a=n.decor.find(h=>h.uid===e.child),r=t.placed.find(h=>h.uid===a?.uid),s=t.surfaces.map(h=>({plane:h,label:h.name,parent:"host"})),o=a?n.decor.indexOf(a):n.decor.length;for(let h of n.decor.slice(0,o)){let d=t.placed.find(f=>f.uid===h.uid)?.top;d&&s.push({plane:d,label:"On "+(n.decor.indexOf(h)+1)+" \xB7 "+h.id,parent:h.uid})}let c=a?a.parent+"."+a.surface:e.spot,l=s.find(h=>h.parent+"."+h.plane.id===c)||s.find(h=>h.plane.id==="top")||s[0];return{c:a,placement:r,plane:l?.plane,slot:l,planes:s}}function Vh(i,e,t){let{c:n,placement:a,plane:r,slot:s,planes:o}=An(i,t),c=n&&e.items[n.id],{r:l,m:h}=i;if(!r)return"<p>Choose another surface.</p>"+Kt("Item details","cube",'data-mode="piece"');let d=o.map(g=>{let x=l.decor.find(m=>m.uid===g.parent);return[g.parent+"."+g.plane.id,x?"On "+(1+l.decor.indexOf(x))+" \xB7 "+e.items[x.id].name:g.plane.name+" \xB7 "+g.plane.y.toFixed(2)]}),f=l.decor.map((g,x)=>[g.uid,x+1+" \xB7 "+Ii(e.items[g.id].name)]),p=a&&a.size<n?.size-.001;return`<div class="heading"><h3>Style surface</h3>${Kt("Done","checkmark",'data-mode="piece"',"primary small")}</div>
 <p class="muted">Choose a shelf or an object top. Tap the highlighted area to place. Everything exports as one piece.</p>
 <div class="choose-spot">
 ${mn("Accessory","data-who",[["","New accessory"],...f],n?.uid||"")}
 ${mn("Place on","data-where",d,s.parent+"."+r.id)}
 </div>
 <div class="map-wrap"><div id="map" title="Position on surface" aria-label="Place on the shelf. Use the position sliders for keyboard control."><canvas width="640" height="168"></canvas></div>
 ${Hn("reticle","Focus on this surface","data-focus")}</div>
 ${n?`<div class="ornament">${is(c)}<strong>${Ve(Ii(c.name))}</strong>${Hn("duplicate","Duplicate","data-copy")}${Hn("trash_can","Remove accessory and anything stacked on it","data-del")}</div>
 <div class="dims">${la("Side to side","u",-1,1,.01,n.u)}${la("Back to front","v",-1,1,.01,n.v)}${la("Rotate","angle",-180,180,1,n.angle,"\xB0")}${la("Size","size",.06,1.2,.01,n.size," tiles")}${la("Height offset","lift",0,Math.max(.01,Math.min(1.2,Math.floor(r.clearance*100)/100)),.01,n.lift," tiles")}</div>
 ${p?'<p class="muted">Fitted to '+a.size.toFixed(2)+" tiles for shelf clearance.</p>":""}
 <details class="paint"><summary>Colour & design</summary>${Fh(n,c.pack==="plants"&&n.pot!=="none"?"Pot colour":"Colour")}<div class="mix">${Bh(n,c)}${zh(n,c)}${Oh(n,c,e)}</div></details>`:'<p class="muted">Choose a small object below.</p>'}
 <div id="clutter">${Ec(e,t.group)}</div>`}function Ac(i,e){let{c:t,plane:n,slot:a}=An(i,e),r=ae("#map canvas");if(!r||!n)return;let s=r.getContext("2d"),o=r.width,c=r.height;s.clearRect(0,0,o,c),s.fillStyle="#ffdb38";for(let h=0;h<n.cells.length;h++)n.cells[h]&&s.fillRect(h%n.cols*o/n.cols,Math.floor(h/n.cols)*c/n.rows,o/n.cols+1,c/n.rows+1);s.lineWidth=1.5,s.strokeStyle="#0b26452b";for(let h=1;h<12;h++)s.beginPath(),s.moveTo(h*o/12,0),s.lineTo(h*o/12,c),s.stroke();for(let h=1;h<4;h++)s.beginPath(),s.moveTo(0,h*c/4),s.lineTo(o,h*c/4),s.stroke();for(let h=1;h<n.divisions&&n.id!=="top";h++)s.fillRect(h*o/n.divisions-3,0,6,c);function l(h,d,f,p){let g=Math.min(o-20,Math.max(20,(h+1)*.5*o)),x=Math.min(c-20,Math.max(20,(d+1)*.5*c));s.fillStyle=p?"#0b2645":"#fff",s.beginPath(),s.arc(g,x,19,0,Math.PI*2),s.fill(),s.fillStyle=p?"#fff":"#0b2645",s.textAlign="center",s.font="bold 23px sans-serif",s.fillText(f,g,x+8)}i.r.decor.forEach((h,d)=>{let f=i.m.placed.find(p=>p.uid===h.uid);h.parent===a.parent&&h.surface===n.id&&l(f?2*(f.position[0]-n.x)/n.width:h.u,f?2*(f.position[2]-n.z)/n.depth:h.v,d+1,h===t)}),t||l(e.u,e.v,"+",!0)}var hd=0,ol=1,dd=2;var cl=1,Xs=2,Un=3,Yn=0,Yt=1,Gt=2,ei=0,zi=1,ll=2,hl=3,dl=4,ud=5,yi=100,fd=101,pd=102,md=103,gd=104,bd=200,yd=201,xd=202,vd=203,ws=204,Ss=205,_d=206,Md=207,wd=208,Sd=209,Td=210,Ed=211,Ad=212,Cd=213,Id=214,qs=0,Ys=1,Js=2,Hi=3,Zs=4,Ks=5,$s=6,Qs=7,ul=0,Rd=1,Ud=2,ti=0,Pd=1,Nd=2,kd=3,Ld=4,Dd=5,Fd=6,Od=7;var fl=300,Wi=301,ji=302,eo=303,to=304,Ar=306,Ts=1e3,bi=1001,Es=1002,Qt=1003,Bd=1004;var Cr=1005;var en=1006,no=1007;var Pn=1008;var Mn=1009,pl=1010,ml=1011,La=1012,io=1013,Si=1014,Nn=1015,Da=1016,ao=1017,ro=1018,Fa=1020,gl=35902,bl=35899,yl=1021,xl=1022,fn=1023,wa=1026,Oa=1027,vl=1028,so=1029,_l=1030,oo=1031;var co=1033,Ir=33776,Rr=33777,Ur=33778,Pr=33779,lo=35840,ho=35841,uo=35842,fo=35843,po=36196,mo=37492,go=37496,bo=37808,yo=37809,xo=37810,vo=37811,_o=37812,Mo=37813,wo=37814,So=37815,To=37816,Eo=37817,Ao=37818,Co=37819,Io=37820,Ro=37821,Uo=36492,Po=36494,No=36495,ko=36283,Lo=36284,Do=36285,Fo=36286;var lr=2300,As=2301,Ms=2302,$c=2400,Qc=2401,el=2402;var zd=3200,Hd=3201;var Ml=0,Vd=1,ni="",At="srgb",Vi="srgb-linear",hr="linear",st="srgb";var Bi=7680;var tl=519,Gd=512,Wd=513,jd=514,wl=515,Xd=516,qd=517,Yd=518,Jd=519,nl=35044;var Sl="300 es",xn=2e3,dr=2001;var Jn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let a=n[e];if(a!==void 0){let r=a.indexOf(t);r!==-1&&a.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let a=n.slice(0);for(let r=0,s=a.length;r<s;r++)a[r].call(this,e);e.target=null}}},Ot=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Cc=Math.PI/180,Cs=180/Math.PI;function Nr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ot[i&255]+Ot[i>>8&255]+Ot[i>>16&255]+Ot[i>>24&255]+"-"+Ot[e&255]+Ot[e>>8&255]+"-"+Ot[e>>16&15|64]+Ot[e>>24&255]+"-"+Ot[t&63|128]+Ot[t>>8&255]+"-"+Ot[t>>16&255]+Ot[t>>24&255]+Ot[n&255]+Ot[n>>8&255]+Ot[n>>16&255]+Ot[n>>24&255]).toLowerCase()}function Ze(i,e,t){return Math.max(e,Math.min(t,i))}function rp(i,e){return(i%e+e)%e}function Ic(i,e,t){return(1-t)*i+t*e}function ar(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function $t(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var qe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6],this.y=a[1]*t+a[4]*n+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),a=Math.sin(t),r=this.x-e.x,s=this.y-e.y;return this.x=r*n-s*a+e.x,this.y=r*a+s*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Zn=class{constructor(e=0,t=0,n=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=a}static slerpFlat(e,t,n,a,r,s,o){let c=n[a+0],l=n[a+1],h=n[a+2],d=n[a+3],f=r[s+0],p=r[s+1],g=r[s+2],x=r[s+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d;return}if(o===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(d!==x||c!==f||l!==p||h!==g){let m=1-o,u=c*f+l*p+h*g+d*x,y=u>=0?1:-1,S=1-u*u;if(S>Number.EPSILON){let T=Math.sqrt(S),v=Math.atan2(T,u*y);m=Math.sin(m*v)/T,o=Math.sin(o*v)/T}let b=o*y;if(c=c*m+f*b,l=l*m+p*b,h=h*m+g*b,d=d*m+x*b,m===1-o){let T=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=T,l*=T,h*=T,d*=T}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,a,r,s){let o=n[a],c=n[a+1],l=n[a+2],h=n[a+3],d=r[s],f=r[s+1],p=r[s+2],g=r[s+3];return e[t]=o*g+h*d+c*p-l*f,e[t+1]=c*g+h*f+l*d-o*p,e[t+2]=l*g+h*p+o*f-c*d,e[t+3]=h*g-o*d-c*f-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,a){return this._x=e,this._y=t,this._z=n,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,a=e._y,r=e._z,s=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(a/2),d=o(r/2),f=c(n/2),p=c(a/2),g=c(r/2);switch(s){case"XYZ":this._x=f*h*d+l*p*g,this._y=l*p*d-f*h*g,this._z=l*h*g+f*p*d,this._w=l*h*d-f*p*g;break;case"YXZ":this._x=f*h*d+l*p*g,this._y=l*p*d-f*h*g,this._z=l*h*g-f*p*d,this._w=l*h*d+f*p*g;break;case"ZXY":this._x=f*h*d-l*p*g,this._y=l*p*d+f*h*g,this._z=l*h*g+f*p*d,this._w=l*h*d-f*p*g;break;case"ZYX":this._x=f*h*d-l*p*g,this._y=l*p*d+f*h*g,this._z=l*h*g-f*p*d,this._w=l*h*d+f*p*g;break;case"YZX":this._x=f*h*d+l*p*g,this._y=l*p*d+f*h*g,this._z=l*h*g-f*p*d,this._w=l*h*d-f*p*g;break;case"XZY":this._x=f*h*d-l*p*g,this._y=l*p*d-f*h*g,this._z=l*h*g+f*p*d,this._w=l*h*d+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,a=Math.sin(n);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],a=t[4],r=t[8],s=t[1],o=t[5],c=t[9],l=t[2],h=t[6],d=t[10],f=n+o+d;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(s-a)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(h-c)/p,this._x=.25*p,this._y=(a+s)/p,this._z=(r+l)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(r-l)/p,this._x=(a+s)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(s-a)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let a=Math.min(1,t/n);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,a=e._y,r=e._z,s=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+s*o+a*l-r*c,this._y=a*h+s*c+r*o-n*l,this._z=r*h+s*l+n*c-a*o,this._w=s*h-n*o-a*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,a=this._y,r=this._z,s=this._w,o=s*e._w+n*e._x+a*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=s,this._x=n,this._y=a,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-t;return this._w=p*s+t*this._w,this._x=p*n+t*this._x,this._y=p*a+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),d=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=s*d+this._w*f,this._x=n*d+this._x*f,this._y=a*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),a=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(a*Math.sin(e),a*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Gh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Gh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,a=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*a,this.y=r[1]*t+r[4]*n+r[7]*a,this.z=r[2]*t+r[5]*n+r[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,a=this.z,r=e.elements,s=1/(r[3]*t+r[7]*n+r[11]*a+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*a+r[12])*s,this.y=(r[1]*t+r[5]*n+r[9]*a+r[13])*s,this.z=(r[2]*t+r[6]*n+r[10]*a+r[14])*s,this}applyQuaternion(e){let t=this.x,n=this.y,a=this.z,r=e.x,s=e.y,o=e.z,c=e.w,l=2*(s*a-o*n),h=2*(o*t-r*a),d=2*(r*n-s*t);return this.x=t+c*l+s*d-o*h,this.y=n+c*h+o*l-r*d,this.z=a+c*d+r*h-s*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,a=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*a,this.y=r[1]*t+r[5]*n+r[9]*a,this.z=r[2]*t+r[6]*n+r[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,a=e.y,r=e.z,s=t.x,o=t.y,c=t.z;return this.x=a*c-r*o,this.y=r*s-n*c,this.z=n*o-a*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Rc.copy(this).projectOnVector(e),this.sub(Rc)}reflect(e){return this.sub(Rc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,a=this.z-e.z;return t*t+n*n+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let a=Math.sin(t)*e;return this.x=a*Math.sin(n),this.y=Math.cos(t)*e,this.z=a*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Rc=new W,Gh=new Zn,Ge=class i{constructor(e,t,n,a,r,s,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,a,r,s,o,c,l)}set(e,t,n,a,r,s,o,c,l){let h=this.elements;return h[0]=e,h[1]=a,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=s,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,a=t.elements,r=this.elements,s=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],f=n[2],p=n[5],g=n[8],x=a[0],m=a[3],u=a[6],y=a[1],S=a[4],b=a[7],T=a[2],v=a[5],A=a[8];return r[0]=s*x+o*y+c*T,r[3]=s*m+o*S+c*v,r[6]=s*u+o*b+c*A,r[1]=l*x+h*y+d*T,r[4]=l*m+h*S+d*v,r[7]=l*u+h*b+d*A,r[2]=f*x+p*y+g*T,r[5]=f*m+p*S+g*v,r[8]=f*u+p*b+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],a=e[2],r=e[3],s=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*s*h-t*o*l-n*r*h+n*o*c+a*r*l-a*s*c}invert(){let e=this.elements,t=e[0],n=e[1],a=e[2],r=e[3],s=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=h*s-o*l,f=o*c-h*r,p=l*r-s*c,g=t*d+n*f+a*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=d*x,e[1]=(a*l-h*n)*x,e[2]=(o*n-a*s)*x,e[3]=f*x,e[4]=(h*t-a*c)*x,e[5]=(a*r-o*t)*x,e[6]=p*x,e[7]=(n*c-l*t)*x,e[8]=(s*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,a,r,s,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*s+l*o)+s+e,-a*l,a*c,-a*(-l*s+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Uc.makeScale(e,t)),this}rotate(e){return this.premultiply(Uc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Uc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let a=0;a<9;a++)if(t[a]!==n[a])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Uc=new Ge;function Tl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ur(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Zd(){let i=ur("canvas");return i.style.display="block",i}var Wh={};function Sa(i){i in Wh||(Wh[i]=!0,console.warn(i))}function Kd(i,e,t){return new Promise(function(n,a){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:a();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var jh=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xh=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sp(){let i={enabled:!0,workingColorSpace:Vi,spaces:{},convert:function(a,r,s){return this.enabled===!1||r===s||!r||!s||(this.spaces[r].transfer===st&&(a.r=qn(a.r),a.g=qn(a.g),a.b=qn(a.b)),this.spaces[r].primaries!==this.spaces[s].primaries&&(a.applyMatrix3(this.spaces[r].toXYZ),a.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===st&&(a.r=Ma(a.r),a.g=Ma(a.g),a.b=Ma(a.b))),a},workingToColorSpace:function(a,r){return this.convert(a,this.workingColorSpace,r)},colorSpaceToWorking:function(a,r){return this.convert(a,r,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===ni?hr:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,r=this.workingColorSpace){return a.fromArray(this.spaces[r].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,r,s){return a.copy(this.spaces[r].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(a,r){return Sa("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(a,r)},toWorkingColorSpace:function(a,r){return Sa("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(a,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Vi]:{primaries:e,whitePoint:n,transfer:hr,toXYZ:jh,fromXYZ:Xh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:At},outputColorSpaceConfig:{drawingBufferColorSpace:At}},[At]:{primaries:e,whitePoint:n,transfer:st,toXYZ:jh,fromXYZ:Xh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:At}}}),i}var $e=sp();function qn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ma(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ha,Is=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ha===void 0&&(ha=ur("canvas")),ha.width=e.width,ha.height=e.height;let a=ha.getContext("2d");e instanceof ImageData?a.putImageData(e,0,0):a.drawImage(e,0,0,e.width,e.height),n=ha}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ur("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let a=n.getImageData(0,0,e.width,e.height),r=a.data;for(let s=0;s<r.length;s++)r[s]=qn(r[s]/255)*255;return n.putImageData(a,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(qn(t[n]/255)*255):t[n]=qn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},op=0,Ta=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=Nr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},a=this.data;if(a!==null){let r;if(Array.isArray(a)){r=[];for(let s=0,o=a.length;s<o;s++)a[s].isDataTexture?r.push(Pc(a[s].image)):r.push(Pc(a[s]))}else r=Pc(a);n.url=r}return t||(e.images[this.uuid]=n),n}};function Pc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Is.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var cp=0,Nc=new W,qt=class i extends Jn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=bi,a=bi,r=en,s=Pn,o=fn,c=Mn,l=i.DEFAULT_ANISOTROPY,h=ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=Nr(),this.name="",this.source=new Ta(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=a,this.magFilter=r,this.minFilter=s,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new qe(0,0),this.repeat=new qe(1,1),this.center=new qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Nc).x}get height(){return this.source.getSize(Nc).y}get depth(){return this.source.getSize(Nc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let a=this[t];if(a===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}a&&n&&a.isVector2&&n.isVector2||a&&n&&a.isVector3&&n.isVector3||a&&n&&a.isMatrix3&&n.isMatrix3?a.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==fl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ts:e.x=e.x-Math.floor(e.x);break;case bi:e.x=e.x<0?0:1;break;case Es:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ts:e.y=e.y-Math.floor(e.y);break;case bi:e.y=e.y<0?0:1;break;case Es:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};qt.DEFAULT_IMAGE=null;qt.DEFAULT_MAPPING=fl;qt.DEFAULT_ANISOTROPY=1;var _t=class i{constructor(e=0,t=0,n=0,a=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,a){return this.x=e,this.y=t,this.z=n,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,a=this.z,r=this.w,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*a+s[12]*r,this.y=s[1]*t+s[5]*n+s[9]*a+s[13]*r,this.z=s[2]*t+s[6]*n+s[10]*a+s[14]*r,this.w=s[3]*t+s[7]*n+s[11]*a+s[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,a,r,c=e.elements,l=c[0],h=c[4],d=c[8],f=c[1],p=c[5],g=c[9],x=c[2],m=c[6],u=c[10];if(Math.abs(h-f)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,b=(p+1)/2,T=(u+1)/2,v=(h+f)/4,A=(d+x)/4,P=(g+m)/4;return S>b&&S>T?S<.01?(n=0,a=.707106781,r=.707106781):(n=Math.sqrt(S),a=v/n,r=A/n):b>T?b<.01?(n=.707106781,a=0,r=.707106781):(a=Math.sqrt(b),n=v/a,r=P/a):T<.01?(n=.707106781,a=.707106781,r=0):(r=Math.sqrt(T),n=A/r,a=P/r),this.set(n,a,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(d-x)/y,this.z=(f-h)/y,this.w=Math.acos((l+p+u-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Rs=class extends Jn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t);let a={width:e,height:t,depth:n.depth},r=new qt(a);this.textures=[];let s=n.count;for(let o=0;o<s;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:en,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let a=0,r=this.textures.length;a<r;a++)this.textures[a].image.width=e,this.textures[a].image.height=t,this.textures[a].image.depth=n,this.textures[a].isArrayTexture=this.textures[a].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let a=Object.assign({},e.textures[t].image);this.textures[t].source=new Ta(a)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},In=class extends Rs{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},fr=class extends qt{constructor(e=null,t=1,n=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:a},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Us=class extends qt{constructor(e=null,t=1,n=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:a},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xi=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(gn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(gn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=gn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=r.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,gn):gn.fromBufferAttribute(r,s),gn.applyMatrix4(e.matrixWorld),this.expandByPoint(gn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),as.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),as.copy(n.boundingBox)),as.applyMatrix4(e.matrixWorld),this.union(as)}let a=e.children;for(let r=0,s=a.length;r<s;r++)this.expandByObject(a[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,gn),gn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(rr),rs.subVectors(this.max,rr),da.subVectors(e.a,rr),ua.subVectors(e.b,rr),fa.subVectors(e.c,rr),hi.subVectors(ua,da),di.subVectors(fa,ua),Li.subVectors(da,fa);let t=[0,-hi.z,hi.y,0,-di.z,di.y,0,-Li.z,Li.y,hi.z,0,-hi.x,di.z,0,-di.x,Li.z,0,-Li.x,-hi.y,hi.x,0,-di.y,di.x,0,-Li.y,Li.x,0];return!kc(t,da,ua,fa,rs)||(t=[1,0,0,0,1,0,0,0,1],!kc(t,da,ua,fa,rs))?!1:(ss.crossVectors(hi,di),t=[ss.x,ss.y,ss.z],kc(t,da,ua,fa,rs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Vn=[new W,new W,new W,new W,new W,new W,new W,new W],gn=new W,as=new xi,da=new W,ua=new W,fa=new W,hi=new W,di=new W,Li=new W,rr=new W,rs=new W,ss=new W,Di=new W;function kc(i,e,t,n,a){for(let r=0,s=i.length-3;r<=s;r+=3){Di.fromArray(i,r);let o=a.x*Math.abs(Di.x)+a.y*Math.abs(Di.y)+a.z*Math.abs(Di.z),c=e.dot(Di),l=t.dot(Di),h=n.dot(Di);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var lp=new xi,sr=new W,Lc=new W,Ea=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):lp.setFromPoints(e).getCenter(n);let a=0;for(let r=0,s=e.length;r<s;r++)a=Math.max(a,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;sr.subVectors(e,this.center);let t=sr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),a=(n-this.radius)*.5;this.center.addScaledVector(sr,a/n),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Lc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(sr.copy(e.center).add(Lc)),this.expandByPoint(sr.copy(e.center).sub(Lc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Gn=new W,Dc=new W,os=new W,ui=new W,Fc=new W,cs=new W,Oc=new W,pr=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Gn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Gn.copy(this.origin).addScaledVector(this.direction,t),Gn.distanceToSquared(e))}distanceSqToSegment(e,t,n,a){Dc.copy(e).add(t).multiplyScalar(.5),os.copy(t).sub(e).normalize(),ui.copy(this.origin).sub(Dc);let r=e.distanceTo(t)*.5,s=-this.direction.dot(os),o=ui.dot(this.direction),c=-ui.dot(os),l=ui.lengthSq(),h=Math.abs(1-s*s),d,f,p,g;if(h>0)if(d=s*c-o,f=s*o-c,g=r*h,d>=0)if(f>=-g)if(f<=g){let x=1/h;d*=x,f*=x,p=d*(d+s*f+2*o)+f*(s*d+f+2*c)+l}else f=r,d=Math.max(0,-(s*f+o)),p=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(s*f+o)),p=-d*d+f*(f+2*c)+l;else f<=-g?(d=Math.max(0,-(-s*r+o)),f=d>0?-r:Math.min(Math.max(-r,-c),r),p=-d*d+f*(f+2*c)+l):f<=g?(d=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(d=Math.max(0,-(s*r+o)),f=d>0?r:Math.min(Math.max(-r,-c),r),p=-d*d+f*(f+2*c)+l);else f=s>0?-r:r,d=Math.max(0,-(s*f+o)),p=-d*d+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),a&&a.copy(Dc).addScaledVector(os,f),p}intersectSphere(e,t){Gn.subVectors(e.center,this.origin);let n=Gn.dot(this.direction),a=Gn.dot(Gn)-n*n,r=e.radius*e.radius;if(a>r)return null;let s=Math.sqrt(r-a),o=n-s,c=n+s;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,a,r,s,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,a=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,a=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,s=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,s=(e.min.y-f.y)*h),n>s||r>a||((r>n||isNaN(n))&&(n=r),(s<a||isNaN(a))&&(a=s),d>=0?(o=(e.min.z-f.z)*d,c=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,c=(e.min.z-f.z)*d),n>c||o>a)||((o>n||n!==n)&&(n=o),(c<a||a!==a)&&(a=c),a<0)?null:this.at(n>=0?n:a,t)}intersectsBox(e){return this.intersectBox(e,Gn)!==null}intersectTriangle(e,t,n,a,r){Fc.subVectors(t,e),cs.subVectors(n,e),Oc.crossVectors(Fc,cs);let s=this.direction.dot(Oc),o;if(s>0){if(a)return null;o=1}else if(s<0)o=-1,s=-s;else return null;ui.subVectors(this.origin,e);let c=o*this.direction.dot(cs.crossVectors(ui,cs));if(c<0)return null;let l=o*this.direction.dot(Fc.cross(ui));if(l<0||c+l>s)return null;let h=-o*ui.dot(Oc);return h<0?null:this.at(h/s,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ot=class i{constructor(e,t,n,a,r,s,o,c,l,h,d,f,p,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,a,r,s,o,c,l,h,d,f,p,g,x,m)}set(e,t,n,a,r,s,o,c,l,h,d,f,p,g,x,m){let u=this.elements;return u[0]=e,u[4]=t,u[8]=n,u[12]=a,u[1]=r,u[5]=s,u[9]=o,u[13]=c,u[2]=l,u[6]=h,u[10]=d,u[14]=f,u[3]=p,u[7]=g,u[11]=x,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,a=1/pa.setFromMatrixColumn(e,0).length(),r=1/pa.setFromMatrixColumn(e,1).length(),s=1/pa.setFromMatrixColumn(e,2).length();return t[0]=n[0]*a,t[1]=n[1]*a,t[2]=n[2]*a,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*s,t[9]=n[9]*s,t[10]=n[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,a=e.y,r=e.z,s=Math.cos(n),o=Math.sin(n),c=Math.cos(a),l=Math.sin(a),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let f=s*h,p=s*d,g=o*h,x=o*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=p+g*l,t[5]=f-x*l,t[9]=-o*c,t[2]=x-f*l,t[6]=g+p*l,t[10]=s*c}else if(e.order==="YXZ"){let f=c*h,p=c*d,g=l*h,x=l*d;t[0]=f+x*o,t[4]=g*o-p,t[8]=s*l,t[1]=s*d,t[5]=s*h,t[9]=-o,t[2]=p*o-g,t[6]=x+f*o,t[10]=s*c}else if(e.order==="ZXY"){let f=c*h,p=c*d,g=l*h,x=l*d;t[0]=f-x*o,t[4]=-s*d,t[8]=g+p*o,t[1]=p+g*o,t[5]=s*h,t[9]=x-f*o,t[2]=-s*l,t[6]=o,t[10]=s*c}else if(e.order==="ZYX"){let f=s*h,p=s*d,g=o*h,x=o*d;t[0]=c*h,t[4]=g*l-p,t[8]=f*l+x,t[1]=c*d,t[5]=x*l+f,t[9]=p*l-g,t[2]=-l,t[6]=o*c,t[10]=s*c}else if(e.order==="YZX"){let f=s*c,p=s*l,g=o*c,x=o*l;t[0]=c*h,t[4]=x-f*d,t[8]=g*d+p,t[1]=d,t[5]=s*h,t[9]=-o*h,t[2]=-l*h,t[6]=p*d+g,t[10]=f-x*d}else if(e.order==="XZY"){let f=s*c,p=s*l,g=o*c,x=o*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=f*d+x,t[5]=s*h,t[9]=p*d-g,t[2]=g*d-p,t[6]=o*h,t[10]=x*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hp,e,dp)}lookAt(e,t,n){let a=this.elements;return rn.subVectors(e,t),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),fi.crossVectors(n,rn),fi.lengthSq()===0&&(Math.abs(n.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),fi.crossVectors(n,rn)),fi.normalize(),ls.crossVectors(rn,fi),a[0]=fi.x,a[4]=ls.x,a[8]=rn.x,a[1]=fi.y,a[5]=ls.y,a[9]=rn.y,a[2]=fi.z,a[6]=ls.z,a[10]=rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,a=t.elements,r=this.elements,s=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],f=n[9],p=n[13],g=n[2],x=n[6],m=n[10],u=n[14],y=n[3],S=n[7],b=n[11],T=n[15],v=a[0],A=a[4],P=a[8],_=a[12],w=a[1],I=a[5],N=a[9],L=a[13],z=a[2],O=a[6],D=a[10],$=a[14],U=a[3],j=a[7],X=a[11],te=a[15];return r[0]=s*v+o*w+c*z+l*U,r[4]=s*A+o*I+c*O+l*j,r[8]=s*P+o*N+c*D+l*X,r[12]=s*_+o*L+c*$+l*te,r[1]=h*v+d*w+f*z+p*U,r[5]=h*A+d*I+f*O+p*j,r[9]=h*P+d*N+f*D+p*X,r[13]=h*_+d*L+f*$+p*te,r[2]=g*v+x*w+m*z+u*U,r[6]=g*A+x*I+m*O+u*j,r[10]=g*P+x*N+m*D+u*X,r[14]=g*_+x*L+m*$+u*te,r[3]=y*v+S*w+b*z+T*U,r[7]=y*A+S*I+b*O+T*j,r[11]=y*P+S*N+b*D+T*X,r[15]=y*_+S*L+b*$+T*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],a=e[8],r=e[12],s=e[1],o=e[5],c=e[9],l=e[13],h=e[2],d=e[6],f=e[10],p=e[14],g=e[3],x=e[7],m=e[11],u=e[15];return g*(+r*c*d-a*l*d-r*o*f+n*l*f+a*o*p-n*c*p)+x*(+t*c*p-t*l*f+r*s*f-a*s*p+a*l*h-r*c*h)+m*(+t*l*d-t*o*p-r*s*d+n*s*p+r*o*h-n*l*h)+u*(-a*o*h-t*c*d+t*o*f+a*s*d-n*s*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],a=e[2],r=e[3],s=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=e[9],f=e[10],p=e[11],g=e[12],x=e[13],m=e[14],u=e[15],y=d*m*l-x*f*l+x*c*p-o*m*p-d*c*u+o*f*u,S=g*f*l-h*m*l-g*c*p+s*m*p+h*c*u-s*f*u,b=h*x*l-g*d*l+g*o*p-s*x*p-h*o*u+s*d*u,T=g*d*c-h*x*c-g*o*f+s*x*f+h*o*m-s*d*m,v=t*y+n*S+a*b+r*T;if(v===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/v;return e[0]=y*A,e[1]=(x*f*r-d*m*r-x*a*p+n*m*p+d*a*u-n*f*u)*A,e[2]=(o*m*r-x*c*r+x*a*l-n*m*l-o*a*u+n*c*u)*A,e[3]=(d*c*r-o*f*r-d*a*l+n*f*l+o*a*p-n*c*p)*A,e[4]=S*A,e[5]=(h*m*r-g*f*r+g*a*p-t*m*p-h*a*u+t*f*u)*A,e[6]=(g*c*r-s*m*r-g*a*l+t*m*l+s*a*u-t*c*u)*A,e[7]=(s*f*r-h*c*r+h*a*l-t*f*l-s*a*p+t*c*p)*A,e[8]=b*A,e[9]=(g*d*r-h*x*r-g*n*p+t*x*p+h*n*u-t*d*u)*A,e[10]=(s*x*r-g*o*r+g*n*l-t*x*l-s*n*u+t*o*u)*A,e[11]=(h*o*r-s*d*r-h*n*l+t*d*l+s*n*p-t*o*p)*A,e[12]=T*A,e[13]=(h*x*a-g*d*a+g*n*f-t*x*f-h*n*m+t*d*m)*A,e[14]=(g*o*a-s*x*a-g*n*c+t*x*c+s*n*m-t*o*m)*A,e[15]=(s*d*a-h*o*a+h*n*c-t*d*c-s*n*f+t*o*f)*A,this}scale(e){let t=this.elements,n=e.x,a=e.y,r=e.z;return t[0]*=n,t[4]*=a,t[8]*=r,t[1]*=n,t[5]*=a,t[9]*=r,t[2]*=n,t[6]*=a,t[10]*=r,t[3]*=n,t[7]*=a,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,a))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),a=Math.sin(t),r=1-n,s=e.x,o=e.y,c=e.z,l=r*s,h=r*o;return this.set(l*s+n,l*o-a*c,l*c+a*o,0,l*o+a*c,h*o+n,h*c-a*s,0,l*c-a*o,h*c+a*s,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,a,r,s){return this.set(1,n,r,0,e,1,s,0,t,a,1,0,0,0,0,1),this}compose(e,t,n){let a=this.elements,r=t._x,s=t._y,o=t._z,c=t._w,l=r+r,h=s+s,d=o+o,f=r*l,p=r*h,g=r*d,x=s*h,m=s*d,u=o*d,y=c*l,S=c*h,b=c*d,T=n.x,v=n.y,A=n.z;return a[0]=(1-(x+u))*T,a[1]=(p+b)*T,a[2]=(g-S)*T,a[3]=0,a[4]=(p-b)*v,a[5]=(1-(f+u))*v,a[6]=(m+y)*v,a[7]=0,a[8]=(g+S)*A,a[9]=(m-y)*A,a[10]=(1-(f+x))*A,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,n){let a=this.elements,r=pa.set(a[0],a[1],a[2]).length(),s=pa.set(a[4],a[5],a[6]).length(),o=pa.set(a[8],a[9],a[10]).length();this.determinant()<0&&(r=-r),e.x=a[12],e.y=a[13],e.z=a[14],bn.copy(this);let l=1/r,h=1/s,d=1/o;return bn.elements[0]*=l,bn.elements[1]*=l,bn.elements[2]*=l,bn.elements[4]*=h,bn.elements[5]*=h,bn.elements[6]*=h,bn.elements[8]*=d,bn.elements[9]*=d,bn.elements[10]*=d,t.setFromRotationMatrix(bn),n.x=r,n.y=s,n.z=o,this}makePerspective(e,t,n,a,r,s,o=xn,c=!1){let l=this.elements,h=2*r/(t-e),d=2*r/(n-a),f=(t+e)/(t-e),p=(n+a)/(n-a),g,x;if(c)g=r/(s-r),x=s*r/(s-r);else if(o===xn)g=-(s+r)/(s-r),x=-2*s*r/(s-r);else if(o===dr)g=-s/(s-r),x=-s*r/(s-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=d,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,a,r,s,o=xn,c=!1){let l=this.elements,h=2/(t-e),d=2/(n-a),f=-(t+e)/(t-e),p=-(n+a)/(n-a),g,x;if(c)g=1/(s-r),x=s/(s-r);else if(o===xn)g=-2/(s-r),x=-(s+r)/(s-r);else if(o===dr)g=-1/(s-r),x=-r/(s-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=d,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let a=0;a<16;a++)if(t[a]!==n[a])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},pa=new W,bn=new ot,hp=new W(0,0,0),dp=new W(1,1,1),fi=new W,ls=new W,rn=new W,qh=new ot,Yh=new Zn,vn=class i{constructor(e=0,t=0,n=0,a=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,a=this._order){return this._x=e,this._y=t,this._z=n,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let a=e.elements,r=a[0],s=a[4],o=a[8],c=a[1],l=a[5],h=a[9],d=a[2],f=a[6],p=a[10];switch(t){case"XYZ":this._y=Math.asin(Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-s,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ze(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin(Ze(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ze(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return qh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(qh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Yh.setFromEuler(this),this.setFromQuaternion(Yh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vn.DEFAULT_ORDER="XYZ";var Aa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},up=0,Jh=new W,ma=new Zn,Wn=new ot,hs=new W,or=new W,fp=new W,pp=new Zn,Zh=new W(1,0,0),Kh=new W(0,1,0),$h=new W(0,0,1),Qh={type:"added"},mp={type:"removed"},ga={type:"childadded",child:null},Bc={type:"childremoved",child:null},Ht=class i extends Jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=Nr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new W,t=new vn,n=new Zn,a=new W(1,1,1);function r(){n.setFromEuler(t,!1)}function s(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new ot},normalMatrix:{value:new Ge}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Aa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ma.setFromAxisAngle(e,t),this.quaternion.multiply(ma),this}rotateOnWorldAxis(e,t){return ma.setFromAxisAngle(e,t),this.quaternion.premultiply(ma),this}rotateX(e){return this.rotateOnAxis(Zh,e)}rotateY(e){return this.rotateOnAxis(Kh,e)}rotateZ(e){return this.rotateOnAxis($h,e)}translateOnAxis(e,t){return Jh.copy(e).applyQuaternion(this.quaternion),this.position.add(Jh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zh,e)}translateY(e){return this.translateOnAxis(Kh,e)}translateZ(e){return this.translateOnAxis($h,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?hs.copy(e):hs.set(e,t,n);let a=this.parent;this.updateWorldMatrix(!0,!1),or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wn.lookAt(or,hs,this.up):Wn.lookAt(hs,or,this.up),this.quaternion.setFromRotationMatrix(Wn),a&&(Wn.extractRotation(a.matrixWorld),ma.setFromRotationMatrix(Wn),this.quaternion.premultiply(ma.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Qh),ga.child=e,this.dispatchEvent(ga),ga.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(mp),Bc.child=e,this.dispatchEvent(Bc),Bc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Qh),ga.child=e,this.dispatchEvent(ga),ga.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,a=this.children.length;n<a;n++){let s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let a=this.children;for(let r=0,s=a.length;r<s;r++)a[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,e,fp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,pp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,a=t.length;n<a;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,a=t.length;n<a;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,a=t.length;n<a;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let a=this.children;for(let r=0,s=a.length;r<s;r++)a[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(e),a.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));a.material=o}else a.material=r(e.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];a.animations.push(r(e.animations,c))}}if(t){let o=s(e.geometries),c=s(e.materials),l=s(e.textures),h=s(e.images),d=s(e.shapes),f=s(e.skeletons),p=s(e.animations),g=s(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=a,n;function s(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let a=e.children[n];this.add(a.clone())}return this}};Ht.DEFAULT_UP=new W(0,1,0);Ht.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var yn=new W,jn=new W,zc=new W,Xn=new W,ba=new W,ya=new W,ed=new W,Hc=new W,Vc=new W,Gc=new W,Wc=new _t,jc=new _t,Xc=new _t,gi=class i{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,a){a.subVectors(n,t),yn.subVectors(e,t),a.cross(yn);let r=a.lengthSq();return r>0?a.multiplyScalar(1/Math.sqrt(r)):a.set(0,0,0)}static getBarycoord(e,t,n,a,r){yn.subVectors(a,t),jn.subVectors(n,t),zc.subVectors(e,t);let s=yn.dot(yn),o=yn.dot(jn),c=yn.dot(zc),l=jn.dot(jn),h=jn.dot(zc),d=s*l-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,p=(l*c-o*h)*f,g=(s*h-o*c)*f;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,a){return this.getBarycoord(e,t,n,a,Xn)===null?!1:Xn.x>=0&&Xn.y>=0&&Xn.x+Xn.y<=1}static getInterpolation(e,t,n,a,r,s,o,c){return this.getBarycoord(e,t,n,a,Xn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Xn.x),c.addScaledVector(s,Xn.y),c.addScaledVector(o,Xn.z),c)}static getInterpolatedAttribute(e,t,n,a,r,s){return Wc.setScalar(0),jc.setScalar(0),Xc.setScalar(0),Wc.fromBufferAttribute(e,t),jc.fromBufferAttribute(e,n),Xc.fromBufferAttribute(e,a),s.setScalar(0),s.addScaledVector(Wc,r.x),s.addScaledVector(jc,r.y),s.addScaledVector(Xc,r.z),s}static isFrontFacing(e,t,n,a){return yn.subVectors(n,t),jn.subVectors(e,t),yn.cross(jn).dot(a)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,a){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,n,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yn.subVectors(this.c,this.b),jn.subVectors(this.a,this.b),yn.cross(jn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,a,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,a,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,a=this.b,r=this.c,s,o;ba.subVectors(a,n),ya.subVectors(r,n),Hc.subVectors(e,n);let c=ba.dot(Hc),l=ya.dot(Hc);if(c<=0&&l<=0)return t.copy(n);Vc.subVectors(e,a);let h=ba.dot(Vc),d=ya.dot(Vc);if(h>=0&&d<=h)return t.copy(a);let f=c*d-h*l;if(f<=0&&c>=0&&h<=0)return s=c/(c-h),t.copy(n).addScaledVector(ba,s);Gc.subVectors(e,r);let p=ba.dot(Gc),g=ya.dot(Gc);if(g>=0&&p<=g)return t.copy(r);let x=p*l-c*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(ya,o);let m=h*g-p*d;if(m<=0&&d-h>=0&&p-g>=0)return ed.subVectors(r,a),o=(d-h)/(d-h+(p-g)),t.copy(a).addScaledVector(ed,o);let u=1/(m+x+f);return s=x*u,o=f*u,t.copy(n).addScaledVector(ba,s).addScaledVector(ya,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},$d={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pi={h:0,s:0,l:0},ds={h:0,s:0,l:0};function qc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Xe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=At){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,$e.colorSpaceToWorking(this,t),this}setRGB(e,t,n,a=$e.workingColorSpace){return this.r=e,this.g=t,this.b=n,$e.colorSpaceToWorking(this,a),this}setHSL(e,t,n,a=$e.workingColorSpace){if(e=rp(e,1),t=Ze(t,0,1),n=Ze(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,s=2*n-r;this.r=qc(s,r,e+1/3),this.g=qc(s,r,e),this.b=qc(s,r,e-1/3)}return $e.colorSpaceToWorking(this,a),this}setStyle(e,t=At){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,s=a[1],o=a[2];switch(s){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=a[1],s=r.length;if(s===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=At){let n=$d[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qn(e.r),this.g=qn(e.g),this.b=qn(e.b),this}copyLinearToSRGB(e){return this.r=Ma(e.r),this.g=Ma(e.g),this.b=Ma(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=At){return $e.workingToColorSpace(Bt.copy(this),e),Math.round(Ze(Bt.r*255,0,255))*65536+Math.round(Ze(Bt.g*255,0,255))*256+Math.round(Ze(Bt.b*255,0,255))}getHexString(e=At){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=$e.workingColorSpace){$e.workingToColorSpace(Bt.copy(this),t);let n=Bt.r,a=Bt.g,r=Bt.b,s=Math.max(n,a,r),o=Math.min(n,a,r),c,l,h=(o+s)/2;if(o===s)c=0,l=0;else{let d=s-o;switch(l=h<=.5?d/(s+o):d/(2-s-o),s){case n:c=(a-r)/d+(a<r?6:0);break;case a:c=(r-n)/d+2;break;case r:c=(n-a)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=$e.workingColorSpace){return $e.workingToColorSpace(Bt.copy(this),t),e.r=Bt.r,e.g=Bt.g,e.b=Bt.b,e}getStyle(e=At){$e.workingToColorSpace(Bt.copy(this),e);let t=Bt.r,n=Bt.g,a=Bt.b;return e!==At?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(a*255)})`}offsetHSL(e,t,n){return this.getHSL(pi),this.setHSL(pi.h+e,pi.s+t,pi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(pi),e.getHSL(ds);let n=Ic(pi.h,ds.h,t),a=Ic(pi.s,ds.s,t),r=Ic(pi.l,ds.l,t);return this.setHSL(n,a,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,a=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*a,this.g=r[1]*t+r[4]*n+r[7]*a,this.b=r[2]*t+r[5]*n+r[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bt=new Xe;Xe.NAMES=$d;var gp=0,vi=class extends Jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=Nr(),this.name="",this.type="Material",this.blending=zi,this.side=Yn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ws,this.blendDst=Ss,this.blendEquation=yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=Hi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bi,this.stencilZFail=Bi,this.stencilZPass=Bi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let a=this[t];if(a===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(n):a&&a.isVector3&&n&&n.isVector3?a.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==zi&&(n.blending=this.blending),this.side!==Yn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ws&&(n.blendSrc=this.blendSrc),this.blendDst!==Ss&&(n.blendDst=this.blendDst),this.blendEquation!==yi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Hi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==tl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Bi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Bi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Bi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function a(r){let s=[];for(let o in r){let c=r[o];delete c.metadata,s.push(c)}return s}if(t){let r=a(e.textures),s=a(e.images);r.length>0&&(n.textures=r),s.length>0&&(n.images=s)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let a=t.length;n=new Array(a);for(let r=0;r!==a;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Kn=class extends vi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=ul,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Et=new W,us=new qe,bp=0,Ct=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=nl,this.updateRanges=[],this.gpuType=Nn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let a=0,r=this.itemSize;a<r;a++)this.array[e+a]=t.array[n+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)us.fromBufferAttribute(this,t),us.applyMatrix3(e),this.setXY(t,us.x,us.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix3(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix4(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyNormalMatrix(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.transformDirection(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ar(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=$t(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ar(t,this.array)),t}setX(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ar(t,this.array)),t}setY(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ar(t,this.array)),t}setZ(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ar(t,this.array)),t}setW(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),n=$t(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,a){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),n=$t(n,this.array),a=$t(a,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=a,this}setXYZW(e,t,n,a,r){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),n=$t(n,this.array),a=$t(a,this.array),r=$t(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=a,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==nl&&(e.usage=this.usage),e}};var mr=class extends Ct{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var gr=class extends Ct{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var wt=class extends Ct{constructor(e,t,n){super(new Float32Array(e),t,n)}},yp=0,un=new ot,Yc=new Ht,xa=new W,sn=new xi,cr=new xi,Pt=new W,Vt=class i extends Jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=Nr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Tl(e)?gr:mr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ge().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return un.makeRotationFromQuaternion(e),this.applyMatrix4(un),this}rotateX(e){return un.makeRotationX(e),this.applyMatrix4(un),this}rotateY(e){return un.makeRotationY(e),this.applyMatrix4(un),this}rotateZ(e){return un.makeRotationZ(e),this.applyMatrix4(un),this}translate(e,t,n){return un.makeTranslation(e,t,n),this.applyMatrix4(un),this}scale(e,t,n){return un.makeScale(e,t,n),this.applyMatrix4(un),this}lookAt(e){return Yc.lookAt(e),Yc.updateMatrix(),this.applyMatrix4(Yc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xa).negate(),this.translate(xa.x,xa.y,xa.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let a=0,r=e.length;a<r;a++){let s=e[a];n.push(s.x,s.y,s.z||0)}this.setAttribute("position",new wt(n,3))}else{let n=Math.min(e.length,t.count);for(let a=0;a<n;a++){let r=e[a];t.setXYZ(a,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,a=t.length;n<a;n++){let r=t[n];sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Pt.addVectors(this.boundingBox.min,sn.min),this.boundingBox.expandByPoint(Pt),Pt.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(Pt)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ea);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){let n=this.boundingSphere.center;if(sn.setFromBufferAttribute(e),t)for(let r=0,s=t.length;r<s;r++){let o=t[r];cr.setFromBufferAttribute(o),this.morphTargetsRelative?(Pt.addVectors(sn.min,cr.min),sn.expandByPoint(Pt),Pt.addVectors(sn.max,cr.max),sn.expandByPoint(Pt)):(sn.expandByPoint(cr.min),sn.expandByPoint(cr.max))}sn.getCenter(n);let a=0;for(let r=0,s=e.count;r<s;r++)Pt.fromBufferAttribute(e,r),a=Math.max(a,n.distanceToSquared(Pt));if(t)for(let r=0,s=t.length;r<s;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Pt.fromBufferAttribute(o,l),c&&(xa.fromBufferAttribute(e,l),Pt.add(xa)),a=Math.max(a,n.distanceToSquared(Pt))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,a=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ct(new Float32Array(4*n.count),4));let s=this.getAttribute("tangent"),o=[],c=[];for(let P=0;P<n.count;P++)o[P]=new W,c[P]=new W;let l=new W,h=new W,d=new W,f=new qe,p=new qe,g=new qe,x=new W,m=new W;function u(P,_,w){l.fromBufferAttribute(n,P),h.fromBufferAttribute(n,_),d.fromBufferAttribute(n,w),f.fromBufferAttribute(r,P),p.fromBufferAttribute(r,_),g.fromBufferAttribute(r,w),h.sub(l),d.sub(l),p.sub(f),g.sub(f);let I=1/(p.x*g.y-g.x*p.y);isFinite(I)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(I),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(I),o[P].add(x),o[_].add(x),o[w].add(x),c[P].add(m),c[_].add(m),c[w].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let P=0,_=y.length;P<_;++P){let w=y[P],I=w.start,N=w.count;for(let L=I,z=I+N;L<z;L+=3)u(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let S=new W,b=new W,T=new W,v=new W;function A(P){T.fromBufferAttribute(a,P),v.copy(T);let _=o[P];S.copy(_),S.sub(T.multiplyScalar(T.dot(_))).normalize(),b.crossVectors(v,_);let I=b.dot(c[P])<0?-1:1;s.setXYZW(P,S.x,S.y,S.z,I)}for(let P=0,_=y.length;P<_;++P){let w=y[P],I=w.start,N=w.count;for(let L=I,z=I+N;L<z;L+=3)A(e.getX(L+0)),A(e.getX(L+1)),A(e.getX(L+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ct(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let a=new W,r=new W,s=new W,o=new W,c=new W,l=new W,h=new W,d=new W;if(e)for(let f=0,p=e.count;f<p;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);a.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),s.fromBufferAttribute(t,m),h.subVectors(s,r),d.subVectors(a,r),h.cross(d),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=t.count;f<p;f+=3)a.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),s.fromBufferAttribute(t,f+2),h.subVectors(s,r),d.subVectors(a,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Pt.fromBufferAttribute(e,t),Pt.normalize(),e.setXYZ(t,Pt.x,Pt.y,Pt.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,d=o.normalized,f=new l.constructor(c.length*h),p=0,g=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?p=c[x]*o.data.stride+o.offset:p=c[x]*h;for(let u=0;u<h;u++)f[g++]=l[p++]}return new Ct(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,a=this.attributes;for(let o in a){let c=a[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){let f=l[h],p=e(f,n);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,c=s.length;o<c;o++){let l=s[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let a={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,f=l.length;d<f;d++){let p=l[d];h.push(p.toJSON(e.data))}h.length>0&&(a[c]=h,r=!0)}r&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let a=e.attributes;for(let l in a){let h=a[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],d=r[l];for(let f=0,p=d.length;f<p;f++)h.push(d[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let l=0,h=s.length;l<h;l++){let d=s[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},td=new ot,Fi=new pr,fs=new Ea,nd=new W,ps=new W,ms=new W,gs=new W,Jc=new W,bs=new W,id=new W,ys=new W,It=class extends Ht{constructor(e=new Vt,t=new Kn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let a=t[n[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=a.length;r<s;r++){let o=a[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,a=n.attributes.position,r=n.morphAttributes.position,s=n.morphTargetsRelative;t.fromBufferAttribute(a,e);let o=this.morphTargetInfluences;if(r&&o){bs.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],d=r[c];h!==0&&(Jc.fromBufferAttribute(d,e),s?bs.addScaledVector(Jc,h):bs.addScaledVector(Jc.sub(t),h))}t.add(bs)}return t}raycast(e,t){let n=this.geometry,a=this.material,r=this.matrixWorld;a!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fs.copy(n.boundingSphere),fs.applyMatrix4(r),Fi.copy(e.ray).recast(e.near),!(fs.containsPoint(Fi.origin)===!1&&(Fi.intersectSphere(fs,nd)===null||Fi.origin.distanceToSquared(nd)>(e.far-e.near)**2))&&(td.copy(r).invert(),Fi.copy(e.ray).applyMatrix4(td),!(n.boundingBox!==null&&Fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Fi)))}_computeIntersections(e,t,n){let a,r=this.geometry,s=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(s))for(let g=0,x=f.length;g<x;g++){let m=f[g],u=s[m.materialIndex],y=Math.max(m.start,p.start),S=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let b=y,T=S;b<T;b+=3){let v=o.getX(b),A=o.getX(b+1),P=o.getX(b+2);a=xs(this,u,e,n,l,h,d,v,A,P),a&&(a.faceIndex=Math.floor(b/3),a.face.materialIndex=m.materialIndex,t.push(a))}}else{let g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=g,u=x;m<u;m+=3){let y=o.getX(m),S=o.getX(m+1),b=o.getX(m+2);a=xs(this,s,e,n,l,h,d,y,S,b),a&&(a.faceIndex=Math.floor(m/3),t.push(a))}}else if(c!==void 0)if(Array.isArray(s))for(let g=0,x=f.length;g<x;g++){let m=f[g],u=s[m.materialIndex],y=Math.max(m.start,p.start),S=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let b=y,T=S;b<T;b+=3){let v=b,A=b+1,P=b+2;a=xs(this,u,e,n,l,h,d,v,A,P),a&&(a.faceIndex=Math.floor(b/3),a.face.materialIndex=m.materialIndex,t.push(a))}}else{let g=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let m=g,u=x;m<u;m+=3){let y=m,S=m+1,b=m+2;a=xs(this,s,e,n,l,h,d,y,S,b),a&&(a.faceIndex=Math.floor(m/3),t.push(a))}}}};function xp(i,e,t,n,a,r,s,o){let c;if(e.side===Yt?c=n.intersectTriangle(s,r,a,!0,o):c=n.intersectTriangle(a,r,s,e.side===Yn,o),c===null)return null;ys.copy(o),ys.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(ys);return l<t.near||l>t.far?null:{distance:l,point:ys.clone(),object:i}}function xs(i,e,t,n,a,r,s,o,c,l){i.getVertexPosition(o,ps),i.getVertexPosition(c,ms),i.getVertexPosition(l,gs);let h=xp(i,e,t,n,ps,ms,gs,id);if(h){let d=new W;gi.getBarycoord(id,ps,ms,gs,d),a&&(h.uv=gi.getInterpolatedAttribute(a,o,c,l,d,new qe)),r&&(h.uv1=gi.getInterpolatedAttribute(r,o,c,l,d,new qe)),s&&(h.normal=gi.getInterpolatedAttribute(s,o,c,l,d,new W),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new W,materialIndex:0};gi.getNormal(ps,ms,gs,f.normal),h.face=f,h.barycoord=d}return h}var Rn=class i extends Vt{constructor(e=1,t=1,n=1,a=1,r=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:a,heightSegments:r,depthSegments:s};let o=this;a=Math.floor(a),r=Math.floor(r),s=Math.floor(s);let c=[],l=[],h=[],d=[],f=0,p=0;g("z","y","x",-1,-1,n,t,e,s,r,0),g("z","y","x",1,-1,n,t,-e,s,r,1),g("x","z","y",1,1,e,n,t,a,s,2),g("x","z","y",1,-1,e,n,-t,a,s,3),g("x","y","z",1,-1,e,t,n,a,r,4),g("x","y","z",-1,-1,e,t,-n,a,r,5),this.setIndex(c),this.setAttribute("position",new wt(l,3)),this.setAttribute("normal",new wt(h,3)),this.setAttribute("uv",new wt(d,2));function g(x,m,u,y,S,b,T,v,A,P,_){let w=b/A,I=T/P,N=b/2,L=T/2,z=v/2,O=A+1,D=P+1,$=0,U=0,j=new W;for(let X=0;X<D;X++){let te=X*I-L;for(let fe=0;fe<O;fe++){let G=fe*w-N;j[x]=G*y,j[m]=te*S,j[u]=z,l.push(j.x,j.y,j.z),j[x]=0,j[m]=0,j[u]=v>0?1:-1,h.push(j.x,j.y,j.z),d.push(fe/A),d.push(1-X/P),$+=1}}for(let X=0;X<P;X++)for(let te=0;te<A;te++){let fe=f+te+O*X,G=f+te+O*(X+1),ee=f+(te+1)+O*(X+1),ne=f+(te+1)+O*X;c.push(fe,G,ne),c.push(G,ee,ne),U+=6}o.addGroup(p,U,_),p+=U,f+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Xi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let a=i[t][n];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=a.clone():Array.isArray(a)?e[t][n]=a.slice():e[t][n]=a}}return e}function Wt(i){let e={};for(let t=0;t<i.length;t++){let n=Xi(i[t]);for(let a in n)e[a]=n[a]}return e}function vp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function El(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:$e.workingColorSpace}var Qd={clone:Xi,merge:Wt},_p=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_n=class extends vi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_p,this.fragmentShader=Mp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Xi(e.uniforms),this.uniformsGroups=vp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let a in this.uniforms){let s=this.uniforms[a].value;s&&s.isTexture?t.uniforms[a]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[a]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[a]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[a]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[a]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[a]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[a]={type:"m4",value:s.toArray()}:t.uniforms[a]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let a in this.extensions)this.extensions[a]===!0&&(n[a]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},br=class extends Ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},mi=new W,ad=new qe,rd=new qe,zt=class extends br{constructor(e=50,t=1,n=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Cs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Cc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Cs*2*Math.atan(Math.tan(Cc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(mi.x,mi.y).multiplyScalar(-e/mi.z),mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(mi.x,mi.y).multiplyScalar(-e/mi.z)}getViewSize(e,t){return this.getViewBounds(e,ad,rd),t.subVectors(rd,ad)}setViewOffset(e,t,n,a,r,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=a,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Cc*.5*this.fov)/this.zoom,n=2*t,a=this.aspect*n,r=-.5*a,s=this.view;if(this.view!==null&&this.view.enabled){let c=s.fullWidth,l=s.fullHeight;r+=s.offsetX*a/c,t-=s.offsetY*n/l,a*=s.width/c,n*=s.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+a,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},va=-90,_a=1,Ps=class extends Ht{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let a=new zt(va,_a,e,t);a.layers=this.layers,this.add(a);let r=new zt(va,_a,e,t);r.layers=this.layers,this.add(r);let s=new zt(va,_a,e,t);s.layers=this.layers,this.add(s);let o=new zt(va,_a,e,t);o.layers=this.layers,this.add(o);let c=new zt(va,_a,e,t);c.layers=this.layers,this.add(c);let l=new zt(va,_a,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,a,r,s,o,c]=t;for(let l of t)this.remove(l);if(e===xn)n.up.set(0,1,0),n.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===dr)n.up.set(0,-1,0),n.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,s,o,c,l,h]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,a),e.render(t,r),e.setRenderTarget(n,1,a),e.render(t,s),e.setRenderTarget(n,2,a),e.render(t,o),e.setRenderTarget(n,3,a),e.render(t,c),e.setRenderTarget(n,4,a),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,a),e.render(t,h),e.setRenderTarget(d,f,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},yr=class extends qt{constructor(e=[],t=Wi,n,a,r,s,o,c,l,h){super(e,t,n,a,r,s,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ns=class extends In{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},a=[n,n,n,n,n,n];this.texture=new yr(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new Rn(5,5,5),r=new _n({name:"CubemapFromEquirect",uniforms:Xi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Yt,blending:ei});r.uniforms.tEquirect.value=t;let s=new It(a,r),o=t.minFilter;return t.minFilter===Pn&&(t.minFilter=en),new Ps(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,n=!0,a=!0){let r=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,n,a);e.setRenderTarget(r)}},kt=class extends Ht{constructor(){super(),this.isGroup=!0,this.type="Group"}},wp={type:"move"},Ca=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let a=null,r=null,s=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){s=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),u=this._getHandJoint(l,x);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=h.position.distanceTo(d.position),p=.02,g=.005;l.inputState.pinching&&f>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(a=t.getPose(e.targetRaySpace,n),a===null&&r!==null&&(a=r),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(wp)))}return o!==null&&(o.visible=a!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new kt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var xr=class extends Ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Ia=class extends qt{constructor(e=null,t=1,n=1,a,r,s,o,c,l=Qt,h=Qt,d,f){super(null,s,o,c,l,h,a,r,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zc=new W,Sp=new W,Tp=new Ge,Cn=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,a){return this.normal.set(e,t,n),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let a=Zc.subVectors(n,t).cross(Sp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Zc),a=this.normal.dot(n);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/a;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Tp.getNormalMatrix(e),a=this.coplanarPoint(Zc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-a.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Oi=new Ea,Ep=new qe(.5,.5),vs=new W,Ra=class{constructor(e=new Cn,t=new Cn,n=new Cn,a=new Cn,r=new Cn,s=new Cn){this.planes=[e,t,n,a,r,s]}set(e,t,n,a,r,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(a),o[4].copy(r),o[5].copy(s),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=xn,n=!1){let a=this.planes,r=e.elements,s=r[0],o=r[1],c=r[2],l=r[3],h=r[4],d=r[5],f=r[6],p=r[7],g=r[8],x=r[9],m=r[10],u=r[11],y=r[12],S=r[13],b=r[14],T=r[15];if(a[0].setComponents(l-s,p-h,u-g,T-y).normalize(),a[1].setComponents(l+s,p+h,u+g,T+y).normalize(),a[2].setComponents(l+o,p+d,u+x,T+S).normalize(),a[3].setComponents(l-o,p-d,u-x,T-S).normalize(),n)a[4].setComponents(c,f,m,b).normalize(),a[5].setComponents(l-c,p-f,u-m,T-b).normalize();else if(a[4].setComponents(l-c,p-f,u-m,T-b).normalize(),t===xn)a[5].setComponents(l+c,p+f,u+m,T+b).normalize();else if(t===dr)a[5].setComponents(c,f,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Oi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Oi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Oi)}intersectsSprite(e){Oi.center.set(0,0,0);let t=Ep.distanceTo(e.center);return Oi.radius=.7071067811865476+t,Oi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Oi)}intersectsSphere(e){let t=this.planes,n=e.center,a=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<a)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let a=t[n];if(vs.x=a.normal.x>0?e.max.x:e.min.x,vs.y=a.normal.y>0?e.max.y:e.min.y,vs.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(vs)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ua=class extends qt{constructor(e,t,n,a,r,s,o,c,l){super(e,t,n,a,r,s,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},vr=class extends qt{constructor(e,t,n=Si,a,r,s,o=Qt,c=Qt,l,h=wa,d=1){if(h!==wa&&h!==Oa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:d};super(f,a,r,s,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ta(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},_r=class extends qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Pa=class i extends Vt{constructor(e=1,t=32,n=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:a},t=Math.max(3,t);let r=[],s=[],o=[],c=[],l=new W,h=new qe;s.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){let p=n+d/t*a;l.x=e*Math.cos(p),l.y=e*Math.sin(p),s.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(s[f]/e+1)/2,h.y=(s[f+1]/e+1)/2,c.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new wt(s,3)),this.setAttribute("normal",new wt(o,3)),this.setAttribute("uv",new wt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Na=class i extends Vt{constructor(e=1,t=1,n=1,a=32,r=1,s=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:a,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:c};let l=this;a=Math.floor(a),r=Math.floor(r);let h=[],d=[],f=[],p=[],g=0,x=[],m=n/2,u=0;y(),s===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new wt(d,3)),this.setAttribute("normal",new wt(f,3)),this.setAttribute("uv",new wt(p,2));function y(){let b=new W,T=new W,v=0,A=(t-e)/n;for(let P=0;P<=r;P++){let _=[],w=P/r,I=w*(t-e)+e;for(let N=0;N<=a;N++){let L=N/a,z=L*c+o,O=Math.sin(z),D=Math.cos(z);T.x=I*O,T.y=-w*n+m,T.z=I*D,d.push(T.x,T.y,T.z),b.set(O,A,D).normalize(),f.push(b.x,b.y,b.z),p.push(L,1-w),_.push(g++)}x.push(_)}for(let P=0;P<a;P++)for(let _=0;_<r;_++){let w=x[_][P],I=x[_+1][P],N=x[_+1][P+1],L=x[_][P+1];(e>0||_!==0)&&(h.push(w,I,L),v+=3),(t>0||_!==r-1)&&(h.push(I,N,L),v+=3)}l.addGroup(u,v,0),u+=v}function S(b){let T=g,v=new qe,A=new W,P=0,_=b===!0?e:t,w=b===!0?1:-1;for(let N=1;N<=a;N++)d.push(0,m*w,0),f.push(0,w,0),p.push(.5,.5),g++;let I=g;for(let N=0;N<=a;N++){let z=N/a*c+o,O=Math.cos(z),D=Math.sin(z);A.x=_*D,A.y=m*w,A.z=_*O,d.push(A.x,A.y,A.z),f.push(0,w,0),v.x=O*.5+.5,v.y=D*.5*w+.5,p.push(v.x,v.y),g++}for(let N=0;N<a;N++){let L=T+N,z=I+N;b===!0?h.push(z,z+1,L):h.push(z+1,z,L),P+=3}l.addGroup(u,P,b===!0?1:2),u+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var $n=class i extends Vt{constructor(e=1,t=1,n=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:a};let r=e/2,s=t/2,o=Math.floor(n),c=Math.floor(a),l=o+1,h=c+1,d=e/o,f=t/c,p=[],g=[],x=[],m=[];for(let u=0;u<h;u++){let y=u*f-s;for(let S=0;S<l;S++){let b=S*d-r;g.push(b,-y,0),x.push(0,0,1),m.push(S/o),m.push(1-u/c)}}for(let u=0;u<c;u++)for(let y=0;y<o;y++){let S=y+l*u,b=y+l*(u+1),T=y+1+l*(u+1),v=y+1+l*u;p.push(S,b,v),p.push(b,T,v)}this.setIndex(p),this.setAttribute("position",new wt(g,3)),this.setAttribute("normal",new wt(x,3)),this.setAttribute("uv",new wt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Mr=class i extends Vt{constructor(e=.5,t=1,n=32,a=1,r=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:a,thetaStart:r,thetaLength:s},n=Math.max(3,n),a=Math.max(1,a);let o=[],c=[],l=[],h=[],d=e,f=(t-e)/a,p=new W,g=new qe;for(let x=0;x<=a;x++){for(let m=0;m<=n;m++){let u=r+m/n*s;p.x=d*Math.cos(u),p.y=d*Math.sin(u),c.push(p.x,p.y,p.z),l.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,h.push(g.x,g.y)}d+=f}for(let x=0;x<a;x++){let m=x*(n+1);for(let u=0;u<n;u++){let y=u+m,S=y,b=y+n+1,T=y+n+2,v=y+1;o.push(S,b,v),o.push(b,T,v)}}this.setIndex(o),this.setAttribute("position",new wt(c,3)),this.setAttribute("normal",new wt(l,3)),this.setAttribute("uv",new wt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Qn=class extends vi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ml,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ks=class extends vi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ls=class extends vi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function _s(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ap(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Gi=class{constructor(e,t,n,a){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=a!==void 0?a:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,a=t[n],r=t[n-1];n:{e:{let s;t:{i:if(!(e<a)){for(let o=n+2;;){if(a===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=a,a=t[++n],e<a)break e}s=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(a=r,r=t[--n-1],e>=r)break e}s=n,n=0;break t}break n}for(;n<s;){let o=n+s>>>1;e<t[o]?s=o:n=o+1}if(a=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,a)}return this.interpolate_(n,r,e,a)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,a=this.valueSize,r=e*a;for(let s=0;s!==a;++s)t[s]=n[r+s];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ds=class extends Gi{constructor(e,t,n,a){super(e,t,n,a),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$c,endingEnd:$c}}intervalChanged_(e,t,n){let a=this.parameterPositions,r=e-2,s=e+1,o=a[r],c=a[s];if(o===void 0)switch(this.getSettings_().endingStart){case Qc:r=e,o=2*t-n;break;case el:r=a.length-2,o=t+a[r]-a[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Qc:s=e,c=2*n-t;break;case el:s=1,c=n+a[1]-a[0];break;default:s=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=s*h}interpolate_(e,t,n,a){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-t)/(a-t),x=g*g,m=x*g,u=-f*m+2*f*x-f*g,y=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,S=(-1-p)*m+(1.5+p)*x+.5*g,b=p*m-p*x;for(let T=0;T!==o;++T)r[T]=u*s[h+T]+y*s[l+T]+S*s[c+T]+b*s[d+T];return r}},Fs=class extends Gi{constructor(e,t,n,a){super(e,t,n,a)}interpolate_(e,t,n,a){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(a-t),d=1-h;for(let f=0;f!==o;++f)r[f]=s[l+f]*d+s[c+f]*h;return r}},Os=class extends Gi{constructor(e,t,n,a){super(e,t,n,a)}interpolate_(e){return this.copySampleValue_(e-1)}},on=class{constructor(e,t,n,a){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=_s(t,this.TimeBufferType),this.values=_s(n,this.ValueBufferType),this.setInterpolation(a||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:_s(e.times,Array),values:_s(e.values,Array)};let a=e.getInterpolation();a!==e.DefaultInterpolation&&(n.interpolation=a)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Os(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Fs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ds(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case lr:t=this.InterpolantFactoryMethodDiscrete;break;case As:t=this.InterpolantFactoryMethodLinear;break;case Ms:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lr;case this.InterpolantFactoryMethodLinear:return As;case this.InterpolantFactoryMethodSmooth:return Ms}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,a=t.length;n!==a;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,a=t.length;n!==a;++n)t[n]*=e}return this}trim(e,t){let n=this.times,a=n.length,r=0,s=a-1;for(;r!==a&&n[r]<e;)++r;for(;s!==-1&&n[s]>t;)--s;if(++s,r!==0||s!==a){r>=s&&(s=Math.max(s,1),r=s-1);let o=this.getValueSize();this.times=n.slice(r,s),this.values=this.values.slice(r*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,a=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(s!==null&&s>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,s),e=!1;break}s=c}if(a!==void 0&&Ap(a))for(let o=0,c=a.length;o!==c;++o){let l=a[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),a=this.getInterpolation()===Ms,r=e.length-1,s=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(a)c=!0;else{let d=o*n,f=d-n,p=d+n;for(let g=0;g!==n;++g){let x=t[d+g];if(x!==t[f+g]||x!==t[p+g]){c=!0;break}}}if(c){if(o!==s){e[s]=e[o];let d=o*n,f=s*n;for(let p=0;p!==n;++p)t[f+p]=t[d+p]}++s}}if(r>0){e[s]=e[r];for(let o=r*n,c=s*n,l=0;l!==n;++l)t[c+l]=t[o+l];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,a=new n(this.name,e,t);return a.createInterpolant=this.createInterpolant,a}};on.prototype.ValueTypeName="";on.prototype.TimeBufferType=Float32Array;on.prototype.ValueBufferType=Float32Array;on.prototype.DefaultInterpolation=As;var _i=class extends on{constructor(e,t,n){super(e,t,n)}};_i.prototype.ValueTypeName="bool";_i.prototype.ValueBufferType=Array;_i.prototype.DefaultInterpolation=lr;_i.prototype.InterpolantFactoryMethodLinear=void 0;_i.prototype.InterpolantFactoryMethodSmooth=void 0;var Bs=class extends on{constructor(e,t,n,a){super(e,t,n,a)}};Bs.prototype.ValueTypeName="color";var zs=class extends on{constructor(e,t,n,a){super(e,t,n,a)}};zs.prototype.ValueTypeName="number";var Hs=class extends Gi{constructor(e,t,n,a){super(e,t,n,a)}interpolate_(e,t,n,a){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=(n-t)/(a-t),l=e*o;for(let h=l+o;l!==h;l+=4)Zn.slerpFlat(r,0,s,l-o,s,l,c);return r}},wr=class extends on{constructor(e,t,n,a){super(e,t,n,a)}InterpolantFactoryMethodLinear(e){return new Hs(this.times,this.values,this.getValueSize(),e)}};wr.prototype.ValueTypeName="quaternion";wr.prototype.InterpolantFactoryMethodSmooth=void 0;var Mi=class extends on{constructor(e,t,n){super(e,t,n)}};Mi.prototype.ValueTypeName="string";Mi.prototype.ValueBufferType=Array;Mi.prototype.DefaultInterpolation=lr;Mi.prototype.InterpolantFactoryMethodLinear=void 0;Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var Vs=class extends on{constructor(e,t,n,a){super(e,t,n,a)}};Vs.prototype.ValueTypeName="vector";var Gs=class{constructor(e,t,n){let a=this,r=!1,s=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&a.onStart!==void 0&&a.onStart(h,s,o),r=!0},this.itemEnd=function(h){s++,a.onProgress!==void 0&&a.onProgress(h,s,o),s===o&&(r=!1,a.onLoad!==void 0&&a.onLoad())},this.itemError=function(h){a.onError!==void 0&&a.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=l.length;d<f;d+=2){let p=l[d],g=l[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},eu=new Gs,Ws=class{constructor(e){this.manager=e!==void 0?e:eu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(a,r){n.load(e,a,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ws.DEFAULT_MATERIAL_NAME="__DEFAULT";var Sr=class extends Ht{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Tr=class extends Sr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Kc=new ot,sd=new W,od=new W,il=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qe(512,512),this.mapType=Mn,this.map=null,this.mapPass=null,this.matrix=new ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ra,this._frameExtents=new qe(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;sd.setFromMatrixPosition(e.matrixWorld),t.position.copy(sd),od.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(od),t.updateMatrixWorld(),Kc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Kc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var wi=class extends br{constructor(e=-1,t=1,n=1,a=-1,r=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=a,this.near=r,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,a,r,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=a,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,a=(this.top+this.bottom)/2,r=n-e,s=n+e,o=a+t,c=a-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,s=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,s,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},al=class extends il{constructor(){super(new wi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ka=class extends Sr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.shadow=new al}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var js=class extends zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Al="\\[\\]\\.:\\/",Cp=new RegExp("["+Al+"]","g"),Cl="[^"+Al+"]",Ip="[^"+Al.replace("\\.","")+"]",Rp=/((?:WC+[\/:])*)/.source.replace("WC",Cl),Up=/(WCOD+)?/.source.replace("WCOD",Ip),Pp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Cl),Np=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Cl),kp=new RegExp("^"+Rp+Up+Pp+Np+"$"),Lp=["material","materials","bones","map"],rl=class{constructor(e,t,n){let a=n||bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,a)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,a=this._bindings[n];a!==void 0&&a.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let a=this._targetGroup.nCachedObjects_,r=n.length;a!==r;++a)n[a].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},bt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Cp,"")}static parseTrackName(e){let t=kp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},a=n.nodeName&&n.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let r=n.nodeName.substring(a+1);Lp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,a),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let s=0;s<r.length;s++){let o=r[s];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},a=n(e.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let a=0,r=n.length;a!==r;++a)e[t++]=n[a]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let a=0,r=n.length;a!==r;++a)n[a]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let a=0,r=n.length;a!==r;++a)n[a]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let a=0,r=n.length;a!==r;++a)n[a]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,a=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let s=e[a];if(s===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+a+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(a==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=r}else s.fromArray!==void 0&&s.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(c=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=a;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bt.Composite=rl;bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bt.prototype.GetterByBindingType=[bt.prototype._getValue_direct,bt.prototype._getValue_array,bt.prototype._getValue_arrayElement,bt.prototype._getValue_toArray];bt.prototype.SetterByBindingTypeAndVersioning=[[bt.prototype._setValue_direct,bt.prototype._setValue_direct_setNeedsUpdate,bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_array,bt.prototype._setValue_array_setNeedsUpdate,bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_arrayElement,bt.prototype._setValue_arrayElement_setNeedsUpdate,bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_fromArray,bt.prototype._setValue_fromArray_setNeedsUpdate,bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var pv=new Float32Array(1);var cd=new ot,Er=class{constructor(e,t,n=0,a=1/0){this.ray=new pr(e,t),this.near=n,this.far=a,this.camera=null,this.layers=new Aa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return cd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(cd),this}intersectObject(e,t=!0,n=[]){return sl(e,this,n,t),n.sort(ld),n}intersectObjects(e,t=!0,n=[]){for(let a=0,r=e.length;a<r;a++)sl(e[a],this,n,t);return n.sort(ld),n}};function ld(i,e){return i.distance-e.distance}function sl(i,e,t,n){let a=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(a=!1),a===!0&&n===!0){let r=i.children;for(let s=0,o=r.length;s<o;s++)sl(r[s],e,t,!0)}}function Il(i,e,t,n){let a=Dp(n);switch(t){case yl:return i*e;case vl:return i*e/a.components*a.byteLength;case so:return i*e/a.components*a.byteLength;case _l:return i*e*2/a.components*a.byteLength;case oo:return i*e*2/a.components*a.byteLength;case xl:return i*e*3/a.components*a.byteLength;case fn:return i*e*4/a.components*a.byteLength;case co:return i*e*4/a.components*a.byteLength;case Ir:case Rr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ur:case Pr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ho:case fo:return Math.max(i,16)*Math.max(e,8)/4;case lo:case uo:return Math.max(i,8)*Math.max(e,8)/2;case po:case mo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case go:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case bo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case yo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case xo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case vo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case _o:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Mo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case wo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case So:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case To:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Eo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ao:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Co:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Io:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ro:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Uo:case Po:case No:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ko:case Lo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Do:case Fo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Dp(i){switch(i){case Mn:case pl:return{byteLength:1,components:1};case La:case ml:case Da:return{byteLength:2,components:1};case ao:case ro:return{byteLength:2,components:4};case Si:case io:case Nn:return{byteLength:4,components:1};case gl:case bl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Su(){let i=null,e=!1,t=null,n=null;function a(r,s){t(r,s),n=i.requestAnimationFrame(a)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(a),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Op(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,d=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){let h=c.array,d=c.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,h);else{d.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<d.length;p++){let g=d[f],x=d[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,d[f]=x)}d.length=f+1;for(let p=0,g=d.length;p<g;p++){let x=d[p];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function s(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:a,remove:r,update:s}}var Bp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zp=`#ifdef USE_ALPHAHASH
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
#endif`,Hp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jp=`#ifdef USE_AOMAP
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
#endif`,Xp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qp=`#ifdef USE_BATCHING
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
#endif`,Yp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$p=`#ifdef USE_IRIDESCENCE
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
#endif`,Qp=`#ifdef USE_BUMPMAP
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
#endif`,em=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,tm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,nm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,im=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,am=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,rm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,sm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,om=`#if defined( USE_COLOR_ALPHA )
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
#endif`,cm=`#define PI 3.141592653589793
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
} // validated`,lm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,hm=`vec3 transformedNormal = objectNormal;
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
#endif`,dm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,um=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mm="gl_FragColor = linearToOutputTexel( gl_FragColor );",gm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bm=`#ifdef USE_ENVMAP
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
#endif`,ym=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,xm=`#ifdef USE_ENVMAP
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
#endif`,vm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_m=`#ifdef USE_ENVMAP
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
#endif`,Mm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Em=`#ifdef USE_GRADIENTMAP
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
}`,Am=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rm=`uniform bool receiveShadow;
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
#endif`,Um=`#ifdef USE_ENVMAP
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
#endif`,Pm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Nm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,km=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dm=`PhysicalMaterial material;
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
#endif`,Fm=`struct PhysicalMaterial {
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
}`,Om=`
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
#endif`,Bm=`#if defined( RE_IndirectDiffuse )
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
#endif`,zm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ym=`#if defined( USE_POINTS_UV )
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
#endif`,Jm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Km=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$m=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,eg=`#ifdef USE_MORPHTARGETS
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
#endif`,tg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ng=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ig=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,og=`#ifdef USE_NORMALMAP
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
#endif`,cg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ug=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,pg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_g=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wg=`float getShadowMask() {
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
}`,Sg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Tg=`#ifdef USE_SKINNING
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
#endif`,Eg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ag=`#ifdef USE_SKINNING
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
#endif`,Cg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ig=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ug=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pg=`#ifdef USE_TRANSMISSION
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
#endif`,Ng=`#ifdef USE_TRANSMISSION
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
#endif`,kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Og=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bg=`uniform sampler2D t2D;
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
}`,zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wg=`#include <common>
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
}`,jg=`#if DEPTH_PACKING == 3200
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
}`,Xg=`#define DISTANCE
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
}`,qg=`#define DISTANCE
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
}`,Yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zg=`uniform float scale;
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
}`,Kg=`uniform vec3 diffuse;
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
}`,$g=`#include <common>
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
}`,Qg=`uniform vec3 diffuse;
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
}`,eb=`#define LAMBERT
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
}`,tb=`#define LAMBERT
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
}`,nb=`#define MATCAP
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
}`,ib=`#define MATCAP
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
}`,ab=`#define NORMAL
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
}`,rb=`#define NORMAL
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
}`,sb=`#define PHONG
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
}`,ob=`#define PHONG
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
}`,cb=`#define STANDARD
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
}`,lb=`#define STANDARD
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
}`,hb=`#define TOON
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
}`,db=`#define TOON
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
}`,ub=`uniform float size;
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
}`,fb=`uniform vec3 diffuse;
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
}`,pb=`#include <common>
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
}`,mb=`uniform vec3 color;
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
}`,gb=`uniform float rotation;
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
}`,bb=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:Bp,alphahash_pars_fragment:zp,alphamap_fragment:Hp,alphamap_pars_fragment:Vp,alphatest_fragment:Gp,alphatest_pars_fragment:Wp,aomap_fragment:jp,aomap_pars_fragment:Xp,batching_pars_vertex:qp,batching_vertex:Yp,begin_vertex:Jp,beginnormal_vertex:Zp,bsdfs:Kp,iridescence_fragment:$p,bumpmap_pars_fragment:Qp,clipping_planes_fragment:em,clipping_planes_pars_fragment:tm,clipping_planes_pars_vertex:nm,clipping_planes_vertex:im,color_fragment:am,color_pars_fragment:rm,color_pars_vertex:sm,color_vertex:om,common:cm,cube_uv_reflection_fragment:lm,defaultnormal_vertex:hm,displacementmap_pars_vertex:dm,displacementmap_vertex:um,emissivemap_fragment:fm,emissivemap_pars_fragment:pm,colorspace_fragment:mm,colorspace_pars_fragment:gm,envmap_fragment:bm,envmap_common_pars_fragment:ym,envmap_pars_fragment:xm,envmap_pars_vertex:vm,envmap_physical_pars_fragment:Um,envmap_vertex:_m,fog_vertex:Mm,fog_pars_vertex:wm,fog_fragment:Sm,fog_pars_fragment:Tm,gradientmap_pars_fragment:Em,lightmap_pars_fragment:Am,lights_lambert_fragment:Cm,lights_lambert_pars_fragment:Im,lights_pars_begin:Rm,lights_toon_fragment:Pm,lights_toon_pars_fragment:Nm,lights_phong_fragment:km,lights_phong_pars_fragment:Lm,lights_physical_fragment:Dm,lights_physical_pars_fragment:Fm,lights_fragment_begin:Om,lights_fragment_maps:Bm,lights_fragment_end:zm,logdepthbuf_fragment:Hm,logdepthbuf_pars_fragment:Vm,logdepthbuf_pars_vertex:Gm,logdepthbuf_vertex:Wm,map_fragment:jm,map_pars_fragment:Xm,map_particle_fragment:qm,map_particle_pars_fragment:Ym,metalnessmap_fragment:Jm,metalnessmap_pars_fragment:Zm,morphinstance_vertex:Km,morphcolor_vertex:$m,morphnormal_vertex:Qm,morphtarget_pars_vertex:eg,morphtarget_vertex:tg,normal_fragment_begin:ng,normal_fragment_maps:ig,normal_pars_fragment:ag,normal_pars_vertex:rg,normal_vertex:sg,normalmap_pars_fragment:og,clearcoat_normal_fragment_begin:cg,clearcoat_normal_fragment_maps:lg,clearcoat_pars_fragment:hg,iridescence_pars_fragment:dg,opaque_fragment:ug,packing:fg,premultiplied_alpha_fragment:pg,project_vertex:mg,dithering_fragment:gg,dithering_pars_fragment:bg,roughnessmap_fragment:yg,roughnessmap_pars_fragment:xg,shadowmap_pars_fragment:vg,shadowmap_pars_vertex:_g,shadowmap_vertex:Mg,shadowmask_pars_fragment:wg,skinbase_vertex:Sg,skinning_pars_vertex:Tg,skinning_vertex:Eg,skinnormal_vertex:Ag,specularmap_fragment:Cg,specularmap_pars_fragment:Ig,tonemapping_fragment:Rg,tonemapping_pars_fragment:Ug,transmission_fragment:Pg,transmission_pars_fragment:Ng,uv_pars_fragment:kg,uv_pars_vertex:Lg,uv_vertex:Dg,worldpos_vertex:Fg,background_vert:Og,background_frag:Bg,backgroundCube_vert:zg,backgroundCube_frag:Hg,cube_vert:Vg,cube_frag:Gg,depth_vert:Wg,depth_frag:jg,distanceRGBA_vert:Xg,distanceRGBA_frag:qg,equirect_vert:Yg,equirect_frag:Jg,linedashed_vert:Zg,linedashed_frag:Kg,meshbasic_vert:$g,meshbasic_frag:Qg,meshlambert_vert:eb,meshlambert_frag:tb,meshmatcap_vert:nb,meshmatcap_frag:ib,meshnormal_vert:ab,meshnormal_frag:rb,meshphong_vert:sb,meshphong_frag:ob,meshphysical_vert:cb,meshphysical_frag:lb,meshtoon_vert:hb,meshtoon_frag:db,points_vert:ub,points_frag:fb,shadow_vert:pb,shadow_frag:mb,sprite_vert:gb,sprite_frag:bb},me={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},kn={basic:{uniforms:Wt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:Wt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Xe(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:Wt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:Wt([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:Wt([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new Xe(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:Wt([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:Wt([me.points,me.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:Wt([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:Wt([me.common,me.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:Wt([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:Wt([me.sprite,me.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:Wt([me.common,me.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:Wt([me.lights,me.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};kn.physical={uniforms:Wt([kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var Oo={r:0,b:0,g:0},qi=new vn,yb=new ot;function xb(i,e,t,n,a,r,s){let o=new Xe(0),c=r===!0?0:1,l,h,d=null,f=0,p=null;function g(S){let b=S.isScene===!0?S.background:null;return b&&b.isTexture&&(b=(S.backgroundBlurriness>0?t:e).get(b)),b}function x(S){let b=!1,T=g(S);T===null?u(o,c):T&&T.isColor&&(u(T,1),b=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?n.buffers.color.setClear(0,0,0,1,s):v==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(S,b){let T=g(b);T&&(T.isCubeTexture||T.mapping===Ar)?(h===void 0&&(h=new It(new Rn(1,1,1),new _n({name:"BackgroundCubeMaterial",uniforms:Xi(kn.backgroundCube.uniforms),vertexShader:kn.backgroundCube.vertexShader,fragmentShader:kn.backgroundCube.fragmentShader,side:Yt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(v,A,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(h)),qi.copy(b.backgroundRotation),qi.x*=-1,qi.y*=-1,qi.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(qi.y*=-1,qi.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(yb.makeRotationFromEuler(qi)),h.material.toneMapped=$e.getTransfer(T.colorSpace)!==st,(d!==T||f!==T.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,d=T,f=T.version,p=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new It(new $n(2,2),new _n({name:"BackgroundMaterial",uniforms:Xi(kn.background.uniforms),vertexShader:kn.background.vertexShader,fragmentShader:kn.background.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=$e.getTransfer(T.colorSpace)!==st,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(d!==T||f!==T.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,d=T,f=T.version,p=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function u(S,b){S.getRGB(Oo,El(i)),n.buffers.color.setClear(Oo.r,Oo.g,Oo.b,b,s)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,b=1){o.set(S),c=b,u(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,u(o,c)},render:x,addToRenderList:m,dispose:y}}function vb(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},a=f(null),r=a,s=!1;function o(w,I,N,L,z){let O=!1,D=d(L,N,I);r!==D&&(r=D,l(r.object)),O=p(w,L,N,z),O&&g(w,L,N,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(O||s)&&(s=!1,b(w,I,N,L),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function c(){return i.createVertexArray()}function l(w){return i.bindVertexArray(w)}function h(w){return i.deleteVertexArray(w)}function d(w,I,N){let L=N.wireframe===!0,z=n[w.id];z===void 0&&(z={},n[w.id]=z);let O=z[I.id];O===void 0&&(O={},z[I.id]=O);let D=O[L];return D===void 0&&(D=f(c()),O[L]=D),D}function f(w){let I=[],N=[],L=[];for(let z=0;z<t;z++)I[z]=0,N[z]=0,L[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:N,attributeDivisors:L,object:w,attributes:{},index:null}}function p(w,I,N,L){let z=r.attributes,O=I.attributes,D=0,$=N.getAttributes();for(let U in $)if($[U].location>=0){let X=z[U],te=O[U];if(te===void 0&&(U==="instanceMatrix"&&w.instanceMatrix&&(te=w.instanceMatrix),U==="instanceColor"&&w.instanceColor&&(te=w.instanceColor)),X===void 0||X.attribute!==te||te&&X.data!==te.data)return!0;D++}return r.attributesNum!==D||r.index!==L}function g(w,I,N,L){let z={},O=I.attributes,D=0,$=N.getAttributes();for(let U in $)if($[U].location>=0){let X=O[U];X===void 0&&(U==="instanceMatrix"&&w.instanceMatrix&&(X=w.instanceMatrix),U==="instanceColor"&&w.instanceColor&&(X=w.instanceColor));let te={};te.attribute=X,X&&X.data&&(te.data=X.data),z[U]=te,D++}r.attributes=z,r.attributesNum=D,r.index=L}function x(){let w=r.newAttributes;for(let I=0,N=w.length;I<N;I++)w[I]=0}function m(w){u(w,0)}function u(w,I){let N=r.newAttributes,L=r.enabledAttributes,z=r.attributeDivisors;N[w]=1,L[w]===0&&(i.enableVertexAttribArray(w),L[w]=1),z[w]!==I&&(i.vertexAttribDivisor(w,I),z[w]=I)}function y(){let w=r.newAttributes,I=r.enabledAttributes;for(let N=0,L=I.length;N<L;N++)I[N]!==w[N]&&(i.disableVertexAttribArray(N),I[N]=0)}function S(w,I,N,L,z,O,D){D===!0?i.vertexAttribIPointer(w,I,N,z,O):i.vertexAttribPointer(w,I,N,L,z,O)}function b(w,I,N,L){x();let z=L.attributes,O=N.getAttributes(),D=I.defaultAttributeValues;for(let $ in O){let U=O[$];if(U.location>=0){let j=z[$];if(j===void 0&&($==="instanceMatrix"&&w.instanceMatrix&&(j=w.instanceMatrix),$==="instanceColor"&&w.instanceColor&&(j=w.instanceColor)),j!==void 0){let X=j.normalized,te=j.itemSize,fe=e.get(j);if(fe===void 0)continue;let G=fe.buffer,ee=fe.type,ne=fe.bytesPerElement,H=ee===i.INT||ee===i.UNSIGNED_INT||j.gpuType===io;if(j.isInterleavedBufferAttribute){let Y=j.data,le=Y.stride,xe=j.offset;if(Y.isInstancedInterleavedBuffer){for(let pe=0;pe<U.locationSize;pe++)u(U.location+pe,Y.meshPerAttribute);w.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let pe=0;pe<U.locationSize;pe++)m(U.location+pe);i.bindBuffer(i.ARRAY_BUFFER,G);for(let pe=0;pe<U.locationSize;pe++)S(U.location+pe,te/U.locationSize,ee,X,le*ne,(xe+te/U.locationSize*pe)*ne,H)}else{if(j.isInstancedBufferAttribute){for(let Y=0;Y<U.locationSize;Y++)u(U.location+Y,j.meshPerAttribute);w.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Y=0;Y<U.locationSize;Y++)m(U.location+Y);i.bindBuffer(i.ARRAY_BUFFER,G);for(let Y=0;Y<U.locationSize;Y++)S(U.location+Y,te/U.locationSize,ee,X,te*ne,te/U.locationSize*Y*ne,H)}}else if(D!==void 0){let X=D[$];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(U.location,X);break;case 3:i.vertexAttrib3fv(U.location,X);break;case 4:i.vertexAttrib4fv(U.location,X);break;default:i.vertexAttrib1fv(U.location,X)}}}}y()}function T(){P();for(let w in n){let I=n[w];for(let N in I){let L=I[N];for(let z in L)h(L[z].object),delete L[z];delete I[N]}delete n[w]}}function v(w){if(n[w.id]===void 0)return;let I=n[w.id];for(let N in I){let L=I[N];for(let z in L)h(L[z].object),delete L[z];delete I[N]}delete n[w.id]}function A(w){for(let I in n){let N=n[I];if(N[w.id]===void 0)continue;let L=N[w.id];for(let z in L)h(L[z].object),delete L[z];delete N[w.id]}}function P(){_(),s=!0,r!==a&&(r=a,l(r.object))}function _(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:P,resetDefaultState:_,dispose:T,releaseStatesOfGeometry:v,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function _b(i,e,t){let n;function a(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function s(l,h,d){d!==0&&(i.drawArraysInstanced(n,l,h,d),t.update(h,n,d))}function o(l,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let p=0;for(let g=0;g<d;g++)p+=h[g];t.update(p,n,1)}function c(l,h,d,f){if(d===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)s(l[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,d);let g=0;for(let x=0;x<d;x++)g+=h[x]*f[x];t.update(g,n,1)}}this.setMode=a,this.render=r,this.renderInstances=s,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Mb(i,e,t,n){let a;function r(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");a=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(A){return!(A!==fn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let P=A===Da&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Mn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Nn&&!P)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,v=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:s,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:b,vertexTextures:T,maxSamples:v}}function wb(i){let e=this,t=null,n=0,a=!1,r=!1,s=new Cn,o=new Ge,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let p=d.length!==0||f||n!==0||a;return a=f,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=h(d,f,0)},this.setState=function(d,f,p){let g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,u=i.get(d);if(!a||g===null||g.length===0||r&&!m)r?h(null):l();else{let y=r?0:n,S=y*4,b=u.clippingState||null;c.value=b,b=h(g,f,S,p);for(let T=0;T!==S;++T)b[T]=t[T];u.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,f,p,g){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let u=p+x*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<u)&&(m=new Float32Array(u));for(let S=0,b=p;S!==x;++S,b+=4)s.copy(d[S]).applyMatrix4(y,o),s.normal.toArray(m,b),m[b+3]=s.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function Sb(i){let e=new WeakMap;function t(s,o){return o===eo?s.mapping=Wi:o===to&&(s.mapping=ji),s}function n(s){if(s&&s.isTexture){let o=s.mapping;if(o===eo||o===to)if(e.has(s)){let c=e.get(s).texture;return t(c,s.mapping)}else{let c=s.image;if(c&&c.height>0){let l=new Ns(c.height);return l.fromEquirectangularTexture(i,s),e.set(s,l),s.addEventListener("dispose",a),t(l.texture,s.mapping)}else return null}}return s}function a(s){let o=s.target;o.removeEventListener("dispose",a);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var za=4,tu=[.125,.215,.35,.446,.526,.582],Zi=20,Rl=new wi,nu=new Xe,Ul=null,Pl=0,Nl=0,kl=!1,Ji=(1+Math.sqrt(5))/2,Ba=1/Ji,iu=[new W(-Ji,Ba,0),new W(Ji,Ba,0),new W(-Ba,0,Ji),new W(Ba,0,Ji),new W(0,Ji,-Ba),new W(0,Ji,Ba),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)],Tb=new W,Ho=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,a=100,r={}){let{size:s=256,position:o=Tb}=r;Ul=this._renderer.getRenderTarget(),Pl=this._renderer.getActiveCubeFace(),Nl=this._renderer.getActiveMipmapLevel(),kl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,a,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=su(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ru(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ul,Pl,Nl),this._renderer.xr.enabled=kl,e.scissorTest=!1,Bo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Wi||e.mapping===ji?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ul=this._renderer.getRenderTarget(),Pl=this._renderer.getActiveCubeFace(),Nl=this._renderer.getActiveMipmapLevel(),kl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:en,minFilter:en,generateMipmaps:!1,type:Da,format:fn,colorSpace:Vi,depthBuffer:!1},a=au(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=au(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Eb(r)),this._blurMaterial=Ab(r,e,t)}return a}_compileMaterial(e){let t=new It(this._lodPlanes[0],e);this._renderer.compile(t,Rl)}_sceneToCubeUV(e,t,n,a,r){let c=new zt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,p=d.toneMapping;d.getClearColor(nu),d.toneMapping=ti,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(a),d.clearDepth(),d.setRenderTarget(null));let x=new Kn({name:"PMREM.Background",side:Yt,depthWrite:!1,depthTest:!1}),m=new It(new Rn,x),u=!1,y=e.background;y?y.isColor&&(x.color.copy(y),e.background=null,u=!0):(x.color.copy(nu),u=!0);for(let S=0;S<6;S++){let b=S%3;b===0?(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[S],r.y,r.z)):b===1?(c.up.set(0,0,l[S]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[S],r.z)):(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[S]));let T=this._cubeSize;Bo(a,b*T,S>2?T:0,T,T),d.setRenderTarget(a),u&&d.render(m,c),d.render(e,c)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=p,d.autoClear=f,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,a=e.mapping===Wi||e.mapping===ji;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=su()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ru());let r=a?this._cubemapMaterial:this._equirectMaterial,s=new It(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;Bo(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(s,Rl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let a=this._lodPlanes.length;for(let r=1;r<a;r++){let s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=iu[(a-r-1)%iu.length];this._blur(e,r-1,r,s,o)}t.autoClear=n}_blur(e,t,n,a,r){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,n,a,"latitudinal",r),this._halfBlur(s,e,n,n,a,"longitudinal",r)}_halfBlur(e,t,n,a,r,s,o){let c=this._renderer,l=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new It(this._lodPlanes[a],l),f=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Zi-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Zi;m>Zi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Zi}`);let u=[],y=0;for(let A=0;A<Zi;++A){let P=A/x,_=Math.exp(-P*P/2);u.push(_),A===0?y+=_:A<m&&(y+=2*_)}for(let A=0;A<u.length;A++)u[A]=u[A]/y;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=u,f.latitudinal.value=s==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:S}=this;f.dTheta.value=g,f.mipInt.value=S-n;let b=this._sizeLods[a],T=3*b*(a>S-za?a-S+za:0),v=4*(this._cubeSize-b);Bo(t,T,v,3*b,2*b),c.setRenderTarget(t),c.render(d,Rl)}};function Eb(i){let e=[],t=[],n=[],a=i,r=i-za+1+tu.length;for(let s=0;s<r;s++){let o=Math.pow(2,a);t.push(o);let c=1/o;s>i-za?c=tu[s-i+za-1]:s===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,d=1+l,f=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,g=6,x=3,m=2,u=1,y=new Float32Array(x*g*p),S=new Float32Array(m*g*p),b=new Float32Array(u*g*p);for(let v=0;v<p;v++){let A=v%3*2/3-1,P=v>2?0:-1,_=[A,P,0,A+2/3,P,0,A+2/3,P+1,0,A,P,0,A+2/3,P+1,0,A,P+1,0];y.set(_,x*g*v),S.set(f,m*g*v);let w=[v,v,v,v,v,v];b.set(w,u*g*v)}let T=new Vt;T.setAttribute("position",new Ct(y,x)),T.setAttribute("uv",new Ct(S,m)),T.setAttribute("faceIndex",new Ct(b,u)),e.push(T),a>za&&a--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function au(i,e,t){let n=new In(i,e,t);return n.texture.mapping=Ar,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Bo(i,e,t,n,a){i.viewport.set(e,t,n,a),i.scissor.set(e,t,n,a)}function Ab(i,e,t){let n=new Float32Array(Zi),a=new W(0,1,0);return new _n({name:"SphericalGaussianBlur",defines:{n:Zi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:Wl(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function ru(){return new _n({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wl(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function su(){return new _n({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Wl(){return`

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
	`}function Cb(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===eo||c===to,h=c===Wi||c===ji;if(l||h){let d=e.get(o),f=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Ho(i)),d=l?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{let p=o.image;return l&&p&&p.height>0||h&&p&&a(p)?(t===null&&(t=new Ho(i)),d=l?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function a(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function s(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:s}}function Ib(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let a;switch(n){case"WEBGL_depth_texture":a=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=i.getExtension(n)}return e[n]=a,a}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let a=t(n);return a===null&&Sa("THREE.WebGLRenderer: "+n+" extension not supported."),a}}}function Rb(i,e,t,n){let a={},r=new WeakMap;function s(d){let f=d.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",s),delete a[f.id];let p=r.get(f);p&&(e.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(d,f){return a[f.id]===!0||(f.addEventListener("dispose",s),a[f.id]=!0,t.memory.geometries++),f}function c(d){let f=d.attributes;for(let p in f)e.update(f[p],i.ARRAY_BUFFER)}function l(d){let f=[],p=d.index,g=d.attributes.position,x=0;if(p!==null){let y=p.array;x=p.version;for(let S=0,b=y.length;S<b;S+=3){let T=y[S+0],v=y[S+1],A=y[S+2];f.push(T,v,v,A,A,T)}}else if(g!==void 0){let y=g.array;x=g.version;for(let S=0,b=y.length/3-1;S<b;S+=3){let T=S+0,v=S+1,A=S+2;f.push(T,v,v,A,A,T)}}else return;let m=new(Tl(f)?gr:mr)(f,1);m.version=x;let u=r.get(d);u&&e.remove(u),r.set(d,m)}function h(d){let f=r.get(d);if(f){let p=d.index;p!==null&&f.version<p.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:h}}function Ub(i,e,t){let n;function a(f){n=f}let r,s;function o(f){r=f.type,s=f.bytesPerElement}function c(f,p){i.drawElements(n,p,r,f*s),t.update(p,n,1)}function l(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,f*s,g),t.update(p,n,g))}function h(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,g);let m=0;for(let u=0;u<g;u++)m+=p[u];t.update(m,n,1)}function d(f,p,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<f.length;u++)l(f[u]/s,p[u],x[u]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,x,0,g);let u=0;for(let y=0;y<g;y++)u+=p[y]*x[y];t.update(u,n,1)}}this.setMode=a,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Pb(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,s,o){switch(t.calls++,s){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:n}}function Nb(i,e,t){let n=new WeakMap,a=new _t;function r(s,o,c){let l=s.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==d){let _=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",_)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],S=0;p===!0&&(S=1),g===!0&&(S=2),x===!0&&(S=3);let b=o.attributes.position.count*S,T=1;b>e.maxTextureSize&&(T=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let v=new Float32Array(b*T*4*d),A=new fr(v,b,T,d);A.type=Nn,A.needsUpdate=!0;let P=S*4;for(let w=0;w<d;w++){let I=m[w],N=u[w],L=y[w],z=b*T*4*w;for(let O=0;O<I.count;O++){let D=O*P;p===!0&&(a.fromBufferAttribute(I,O),v[z+D+0]=a.x,v[z+D+1]=a.y,v[z+D+2]=a.z,v[z+D+3]=0),g===!0&&(a.fromBufferAttribute(N,O),v[z+D+4]=a.x,v[z+D+5]=a.y,v[z+D+6]=a.z,v[z+D+7]=0),x===!0&&(a.fromBufferAttribute(L,O),v[z+D+8]=a.x,v[z+D+9]=a.y,v[z+D+10]=a.z,v[z+D+11]=L.itemSize===4?a.w:1)}}f={count:d,texture:A,size:new qe(b,T)},n.set(o,f),o.addEventListener("dispose",_)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",s.morphTexture,t);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];let g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function kb(i,e,t,n){let a=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,d=e.get(c,h);if(a.get(d)!==l&&(e.update(d),a.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),a.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),a.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;a.get(f)!==l&&(f.update(),a.set(f,l))}return d}function s(){a=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:s}}var Tu=new qt,ou=new vr(1,1),Eu=new fr,Au=new Us,Cu=new yr,cu=[],lu=[],hu=new Float32Array(16),du=new Float32Array(9),uu=new Float32Array(4);function Va(i,e,t){let n=i[0];if(n<=0||n>0)return i;let a=e*t,r=cu[a];if(r===void 0&&(r=new Float32Array(a),cu[a]=r),e!==0){n.toArray(r,0);for(let s=1,o=0;s!==e;++s)o+=t,i[s].toArray(r,o)}return r}function Rt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ut(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Go(i,e){let t=lu[e];t===void 0&&(t=new Int32Array(e),lu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Lb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Db(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2fv(this.addr,e),Ut(t,e)}}function Fb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Rt(t,e))return;i.uniform3fv(this.addr,e),Ut(t,e)}}function Ob(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4fv(this.addr,e),Ut(t,e)}}function Bb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ut(t,e)}else{if(Rt(t,n))return;uu.set(n),i.uniformMatrix2fv(this.addr,!1,uu),Ut(t,n)}}function zb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ut(t,e)}else{if(Rt(t,n))return;du.set(n),i.uniformMatrix3fv(this.addr,!1,du),Ut(t,n)}}function Hb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ut(t,e)}else{if(Rt(t,n))return;hu.set(n),i.uniformMatrix4fv(this.addr,!1,hu),Ut(t,n)}}function Vb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Gb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2iv(this.addr,e),Ut(t,e)}}function Wb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;i.uniform3iv(this.addr,e),Ut(t,e)}}function jb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4iv(this.addr,e),Ut(t,e)}}function Xb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function qb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2uiv(this.addr,e),Ut(t,e)}}function Yb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;i.uniform3uiv(this.addr,e),Ut(t,e)}}function Jb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4uiv(this.addr,e),Ut(t,e)}}function Zb(i,e,t){let n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a);let r;this.type===i.SAMPLER_2D_SHADOW?(ou.compareFunction=wl,r=ou):r=Tu,t.setTexture2D(e||r,a)}function Kb(i,e,t){let n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),t.setTexture3D(e||Au,a)}function $b(i,e,t){let n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),t.setTextureCube(e||Cu,a)}function Qb(i,e,t){let n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),t.setTexture2DArray(e||Eu,a)}function e0(i){switch(i){case 5126:return Lb;case 35664:return Db;case 35665:return Fb;case 35666:return Ob;case 35674:return Bb;case 35675:return zb;case 35676:return Hb;case 5124:case 35670:return Vb;case 35667:case 35671:return Gb;case 35668:case 35672:return Wb;case 35669:case 35673:return jb;case 5125:return Xb;case 36294:return qb;case 36295:return Yb;case 36296:return Jb;case 35678:case 36198:case 36298:case 36306:case 35682:return Zb;case 35679:case 36299:case 36307:return Kb;case 35680:case 36300:case 36308:case 36293:return $b;case 36289:case 36303:case 36311:case 36292:return Qb}}function t0(i,e){i.uniform1fv(this.addr,e)}function n0(i,e){let t=Va(e,this.size,2);i.uniform2fv(this.addr,t)}function i0(i,e){let t=Va(e,this.size,3);i.uniform3fv(this.addr,t)}function a0(i,e){let t=Va(e,this.size,4);i.uniform4fv(this.addr,t)}function r0(i,e){let t=Va(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function s0(i,e){let t=Va(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function o0(i,e){let t=Va(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function c0(i,e){i.uniform1iv(this.addr,e)}function l0(i,e){i.uniform2iv(this.addr,e)}function h0(i,e){i.uniform3iv(this.addr,e)}function d0(i,e){i.uniform4iv(this.addr,e)}function u0(i,e){i.uniform1uiv(this.addr,e)}function f0(i,e){i.uniform2uiv(this.addr,e)}function p0(i,e){i.uniform3uiv(this.addr,e)}function m0(i,e){i.uniform4uiv(this.addr,e)}function g0(i,e,t){let n=this.cache,a=e.length,r=Go(t,a);Rt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));for(let s=0;s!==a;++s)t.setTexture2D(e[s]||Tu,r[s])}function b0(i,e,t){let n=this.cache,a=e.length,r=Go(t,a);Rt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));for(let s=0;s!==a;++s)t.setTexture3D(e[s]||Au,r[s])}function y0(i,e,t){let n=this.cache,a=e.length,r=Go(t,a);Rt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));for(let s=0;s!==a;++s)t.setTextureCube(e[s]||Cu,r[s])}function x0(i,e,t){let n=this.cache,a=e.length,r=Go(t,a);Rt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));for(let s=0;s!==a;++s)t.setTexture2DArray(e[s]||Eu,r[s])}function v0(i){switch(i){case 5126:return t0;case 35664:return n0;case 35665:return i0;case 35666:return a0;case 35674:return r0;case 35675:return s0;case 35676:return o0;case 5124:case 35670:return c0;case 35667:case 35671:return l0;case 35668:case 35672:return h0;case 35669:case 35673:return d0;case 5125:return u0;case 36294:return f0;case 36295:return p0;case 36296:return m0;case 35678:case 36198:case 36298:case 36306:case 35682:return g0;case 35679:case 36299:case 36307:return b0;case 35680:case 36300:case 36308:case 36293:return y0;case 36289:case 36303:case 36311:case 36292:return x0}}var Dl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=e0(t.type)}},Fl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=v0(t.type)}},Ol=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let a=this.seq;for(let r=0,s=a.length;r!==s;++r){let o=a[r];o.setValue(e,t[o.id],n)}}},Ll=/(\w+)(\])?(\[|\.)?/g;function fu(i,e){i.seq.push(e),i.map[e.id]=e}function _0(i,e,t){let n=i.name,a=n.length;for(Ll.lastIndex=0;;){let r=Ll.exec(n),s=Ll.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&s+2===a){fu(t,l===void 0?new Dl(o,i,e):new Fl(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new Ol(o),fu(t,d)),t=d}}}var Ha=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let r=e.getActiveUniform(t,a),s=e.getUniformLocation(t,r.name);_0(r,s,this)}}setValue(e,t,n,a){let r=this.map[t];r!==void 0&&r.setValue(e,n,a)}setOptional(e,t,n){let a=t[n];a!==void 0&&this.setValue(e,n,a)}static upload(e,t,n,a){for(let r=0,s=t.length;r!==s;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,a)}}static seqWithValue(e,t){let n=[];for(let a=0,r=e.length;a!==r;++a){let s=e[a];s.id in t&&n.push(s)}return n}};function pu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var M0=37297,w0=0;function S0(i,e){let t=i.split(`
`),n=[],a=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let s=a;s<r;s++){let o=s+1;n.push(`${o===e?">":" "} ${o}: ${t[s]}`)}return n.join(`
`)}var mu=new Ge;function T0(i){$e._getMatrix(mu,$e.workingColorSpace,i);let e=`mat3( ${mu.elements.map(t=>t.toFixed(4))} )`;switch($e.getTransfer(i)){case hr:return[e,"LinearTransferOETF"];case st:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function gu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+S0(i.getShaderSource(e),o)}else return r}function E0(i,e){let t=T0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function A0(i,e){let t;switch(e){case Pd:t="Linear";break;case Nd:t="Reinhard";break;case kd:t="Cineon";break;case Ld:t="ACESFilmic";break;case Fd:t="AgX";break;case Od:t="Neutral";break;case Dd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var zo=new W;function C0(){$e.getLuminanceCoefficients(zo);let i=zo.x.toFixed(4),e=zo.y.toFixed(4),t=zo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function I0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(kr).join(`
`)}function R0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function U0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let a=0;a<n;a++){let r=i.getActiveAttrib(e,a),s=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[s]={type:r.type,location:i.getAttribLocation(e,s),locationSize:o}}return t}function kr(i){return i!==""}function bu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function yu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var P0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bl(i){return i.replace(P0,k0)}var N0=new Map;function k0(i,e){let t=je[e];if(t===void 0){let n=N0.get(e);if(n!==void 0)t=je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Bl(t)}var L0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xu(i){return i.replace(L0,D0)}function D0(i,e,t,n){let a="";for(let r=parseInt(e);r<parseInt(t);r++)a+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return a}function vu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function F0(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===cl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Xs?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Un&&(e="SHADOWMAP_TYPE_VSM"),e}function O0(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Wi:case ji:e="ENVMAP_TYPE_CUBE";break;case Ar:e="ENVMAP_TYPE_CUBE_UV";break}return e}function B0(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ji&&(e="ENVMAP_MODE_REFRACTION"),e}function z0(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ul:e="ENVMAP_BLENDING_MULTIPLY";break;case Rd:e="ENVMAP_BLENDING_MIX";break;case Ud:e="ENVMAP_BLENDING_ADD";break}return e}function H0(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function V0(i,e,t,n){let a=i.getContext(),r=t.defines,s=t.vertexShader,o=t.fragmentShader,c=F0(t),l=O0(t),h=B0(t),d=z0(t),f=H0(t),p=I0(t),g=R0(r),x=a.createProgram(),m,u,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(kr).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(kr).join(`
`),u.length>0&&(u+=`
`)):(m=[vu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(kr).join(`
`),u=[vu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ti?"#define TONE_MAPPING":"",t.toneMapping!==ti?je.tonemapping_pars_fragment:"",t.toneMapping!==ti?A0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,E0("linearToOutputTexel",t.outputColorSpace),C0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(kr).join(`
`)),s=Bl(s),s=bu(s,t),s=yu(s,t),o=Bl(o),o=bu(o,t),o=yu(o,t),s=xu(s),o=xu(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",t.glslVersion===Sl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Sl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let S=y+m+s,b=y+u+o,T=pu(a,a.VERTEX_SHADER,S),v=pu(a,a.FRAGMENT_SHADER,b);a.attachShader(x,T),a.attachShader(x,v),t.index0AttributeName!==void 0?a.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&a.bindAttribLocation(x,0,"position"),a.linkProgram(x);function A(I){if(i.debug.checkShaderErrors){let N=a.getProgramInfoLog(x)||"",L=a.getShaderInfoLog(T)||"",z=a.getShaderInfoLog(v)||"",O=N.trim(),D=L.trim(),$=z.trim(),U=!0,j=!0;if(a.getProgramParameter(x,a.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(a,x,T,v);else{let X=gu(a,T,"vertex"),te=gu(a,v,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(x,a.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+O+`
`+X+`
`+te)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(D===""||$==="")&&(j=!1);j&&(I.diagnostics={runnable:U,programLog:O,vertexShader:{log:D,prefix:m},fragmentShader:{log:$,prefix:u}})}a.deleteShader(T),a.deleteShader(v),P=new Ha(a,x),_=U0(a,x)}let P;this.getUniforms=function(){return P===void 0&&A(this),P};let _;this.getAttributes=function(){return _===void 0&&A(this),_};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=a.getProgramParameter(x,M0)),w},this.destroy=function(){n.releaseStatesOfProgram(this),a.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=w0++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=v,this}var G0=0,zl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,a=this._getShaderStage(t),r=this._getShaderStage(n),s=this._getShaderCacheForMaterial(e);return s.has(a)===!1&&(s.add(a),a.usedTimes++),s.has(r)===!1&&(s.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Hl(e),t.set(e,n)),n}},Hl=class{constructor(e){this.id=G0++,this.code=e,this.usedTimes=0}};function W0(i,e,t,n,a,r,s){let o=new Aa,c=new zl,l=new Set,h=[],d=a.logarithmicDepthBuffer,f=a.vertexTextures,p=a.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,w,I,N,L){let z=N.fog,O=L.geometry,D=_.isMeshStandardMaterial?N.environment:null,$=(_.isMeshStandardMaterial?t:e).get(_.envMap||D),U=$&&$.mapping===Ar?$.image.height:null,j=g[_.type];_.precision!==null&&(p=a.getMaxPrecision(_.precision),p!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",p,"instead."));let X=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,te=X!==void 0?X.length:0,fe=0;O.morphAttributes.position!==void 0&&(fe=1),O.morphAttributes.normal!==void 0&&(fe=2),O.morphAttributes.color!==void 0&&(fe=3);let G,ee,ne,H;if(j){let it=kn[j];G=it.vertexShader,ee=it.fragmentShader}else G=_.vertexShader,ee=_.fragmentShader,c.update(_),ne=c.getVertexShaderID(_),H=c.getFragmentShaderID(_);let Y=i.getRenderTarget(),le=i.state.buffers.depth.getReversed(),xe=L.isInstancedMesh===!0,pe=L.isBatchedMesh===!0,Oe=!!_.map,Ie=!!_.matcap,R=!!$,Ye=!!_.aoMap,Le=!!_.lightMap,Ne=!!_.bumpMap,Me=!!_.normalMap,lt=!!_.displacementMap,Se=!!_.emissiveMap,De=!!_.metalnessMap,ht=!!_.roughnessMap,at=_.anisotropy>0,C=_.clearcoat>0,M=_.dispersion>0,V=_.iridescence>0,K=_.sheen>0,ie=_.transmission>0,Z=at&&!!_.anisotropyMap,ve=C&&!!_.clearcoatMap,re=C&&!!_.clearcoatNormalMap,Te=C&&!!_.clearcoatRoughnessMap,Ce=V&&!!_.iridescenceMap,oe=V&&!!_.iridescenceThicknessMap,ye=K&&!!_.sheenColorMap,Be=K&&!!_.sheenRoughnessMap,Re=!!_.specularMap,ge=!!_.specularColorMap,We=!!_.specularIntensityMap,k=ie&&!!_.transmissionMap,he=ie&&!!_.thicknessMap,ue=!!_.gradientMap,we=!!_.alphaMap,se=_.alphaTest>0,Q=!!_.alphaHash,Ae=!!_.extensions,He=ti;_.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(He=i.toneMapping);let mt={shaderID:j,shaderType:_.type,shaderName:_.name,vertexShader:G,fragmentShader:ee,defines:_.defines,customVertexShaderID:ne,customFragmentShaderID:H,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:p,batching:pe,batchingColor:pe&&L._colorsTexture!==null,instancing:xe,instancingColor:xe&&L.instanceColor!==null,instancingMorph:xe&&L.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Y===null?i.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Vi,alphaToCoverage:!!_.alphaToCoverage,map:Oe,matcap:Ie,envMap:R,envMapMode:R&&$.mapping,envMapCubeUVHeight:U,aoMap:Ye,lightMap:Le,bumpMap:Ne,normalMap:Me,displacementMap:f&&lt,emissiveMap:Se,normalMapObjectSpace:Me&&_.normalMapType===Vd,normalMapTangentSpace:Me&&_.normalMapType===Ml,metalnessMap:De,roughnessMap:ht,anisotropy:at,anisotropyMap:Z,clearcoat:C,clearcoatMap:ve,clearcoatNormalMap:re,clearcoatRoughnessMap:Te,dispersion:M,iridescence:V,iridescenceMap:Ce,iridescenceThicknessMap:oe,sheen:K,sheenColorMap:ye,sheenRoughnessMap:Be,specularMap:Re,specularColorMap:ge,specularIntensityMap:We,transmission:ie,transmissionMap:k,thicknessMap:he,gradientMap:ue,opaque:_.transparent===!1&&_.blending===zi&&_.alphaToCoverage===!1,alphaMap:we,alphaTest:se,alphaHash:Q,combine:_.combine,mapUv:Oe&&x(_.map.channel),aoMapUv:Ye&&x(_.aoMap.channel),lightMapUv:Le&&x(_.lightMap.channel),bumpMapUv:Ne&&x(_.bumpMap.channel),normalMapUv:Me&&x(_.normalMap.channel),displacementMapUv:lt&&x(_.displacementMap.channel),emissiveMapUv:Se&&x(_.emissiveMap.channel),metalnessMapUv:De&&x(_.metalnessMap.channel),roughnessMapUv:ht&&x(_.roughnessMap.channel),anisotropyMapUv:Z&&x(_.anisotropyMap.channel),clearcoatMapUv:ve&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:re&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Ce&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:Be&&x(_.sheenRoughnessMap.channel),specularMapUv:Re&&x(_.specularMap.channel),specularColorMapUv:ge&&x(_.specularColorMap.channel),specularIntensityMapUv:We&&x(_.specularIntensityMap.channel),transmissionMapUv:k&&x(_.transmissionMap.channel),thicknessMapUv:he&&x(_.thicknessMap.channel),alphaMapUv:we&&x(_.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Me||at),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!O.attributes.uv&&(Oe||we),fog:!!z,useFog:_.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:le,skinning:L.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:fe,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:He,decodeVideoTexture:Oe&&_.map.isVideoTexture===!0&&$e.getTransfer(_.map.colorSpace)===st,decodeVideoTextureEmissive:Se&&_.emissiveMap.isVideoTexture===!0&&$e.getTransfer(_.emissiveMap.colorSpace)===st,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Gt,flipSided:_.side===Yt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ae&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ae&&_.extensions.multiDraw===!0||pe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return mt.vertexUv1s=l.has(1),mt.vertexUv2s=l.has(2),mt.vertexUv3s=l.has(3),l.clear(),mt}function u(_){let w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(let I in _.defines)w.push(I),w.push(_.defines[I]);return _.isRawShaderMaterial===!1&&(y(w,_),S(w,_),w.push(i.outputColorSpace)),w.push(_.customProgramCacheKey),w.join()}function y(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapCubeUVHeight),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.morphAttributeCount),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbes),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function S(_,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),w.gradientMap&&o.enable(22),_.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),_.push(o.mask)}function b(_){let w=g[_.type],I;if(w){let N=kn[w];I=Qd.clone(N.uniforms)}else I=_.uniforms;return I}function T(_,w){let I;for(let N=0,L=h.length;N<L;N++){let z=h[N];if(z.cacheKey===w){I=z,++I.usedTimes;break}}return I===void 0&&(I=new V0(i,w,_,r),h.push(I)),I}function v(_){if(--_.usedTimes===0){let w=h.indexOf(_);h[w]=h[h.length-1],h.pop(),_.destroy()}}function A(_){c.remove(_)}function P(){c.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:b,acquireProgram:T,releaseProgram:v,releaseShaderCache:A,programs:h,dispose:P}}function j0(){let i=new WeakMap;function e(s){return i.has(s)}function t(s){let o=i.get(s);return o===void 0&&(o={},i.set(s,o)),o}function n(s){i.delete(s)}function a(s,o,c){i.get(s)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:a,dispose:r}}function X0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function _u(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Mu(){let i=[],e=0,t=[],n=[],a=[];function r(){e=0,t.length=0,n.length=0,a.length=0}function s(d,f,p,g,x,m){let u=i[e];return u===void 0?(u={id:d.id,object:d,geometry:f,material:p,groupOrder:g,renderOrder:d.renderOrder,z:x,group:m},i[e]=u):(u.id=d.id,u.object=d,u.geometry=f,u.material=p,u.groupOrder=g,u.renderOrder=d.renderOrder,u.z=x,u.group=m),e++,u}function o(d,f,p,g,x,m){let u=s(d,f,p,g,x,m);p.transmission>0?n.push(u):p.transparent===!0?a.push(u):t.push(u)}function c(d,f,p,g,x,m){let u=s(d,f,p,g,x,m);p.transmission>0?n.unshift(u):p.transparent===!0?a.unshift(u):t.unshift(u)}function l(d,f){t.length>1&&t.sort(d||X0),n.length>1&&n.sort(f||_u),a.length>1&&a.sort(f||_u)}function h(){for(let d=e,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:a,init:r,push:o,unshift:c,finish:h,sort:l}}function q0(){let i=new WeakMap;function e(n,a){let r=i.get(n),s;return r===void 0?(s=new Mu,i.set(n,[s])):a>=r.length?(s=new Mu,r.push(s)):s=r[a],s}function t(){i=new WeakMap}return{get:e,dispose:t}}function Y0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new W,color:new Xe};break;case"SpotLight":t={position:new W,direction:new W,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new W,halfWidth:new W,halfHeight:new W};break}return i[e.id]=t,t}}}function J0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Z0=0;function K0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function $0(i){let e=new Y0,t=J0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new W);let a=new W,r=new ot,s=new ot;function o(l){let h=0,d=0,f=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let p=0,g=0,x=0,m=0,u=0,y=0,S=0,b=0,T=0,v=0,A=0;l.sort(K0);for(let _=0,w=l.length;_<w;_++){let I=l[_],N=I.color,L=I.intensity,z=I.distance,O=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=N.r*L,d+=N.g*L,f+=N.b*L;else if(I.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(I.sh.coefficients[D],L);A++}else if(I.isDirectionalLight){let D=e.get(I);if(D.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let $=I.shadow,U=t.get(I);U.shadowIntensity=$.intensity,U.shadowBias=$.bias,U.shadowNormalBias=$.normalBias,U.shadowRadius=$.radius,U.shadowMapSize=$.mapSize,n.directionalShadow[p]=U,n.directionalShadowMap[p]=O,n.directionalShadowMatrix[p]=I.shadow.matrix,y++}n.directional[p]=D,p++}else if(I.isSpotLight){let D=e.get(I);D.position.setFromMatrixPosition(I.matrixWorld),D.color.copy(N).multiplyScalar(L),D.distance=z,D.coneCos=Math.cos(I.angle),D.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),D.decay=I.decay,n.spot[x]=D;let $=I.shadow;if(I.map&&(n.spotLightMap[T]=I.map,T++,$.updateMatrices(I),I.castShadow&&v++),n.spotLightMatrix[x]=$.matrix,I.castShadow){let U=t.get(I);U.shadowIntensity=$.intensity,U.shadowBias=$.bias,U.shadowNormalBias=$.normalBias,U.shadowRadius=$.radius,U.shadowMapSize=$.mapSize,n.spotShadow[x]=U,n.spotShadowMap[x]=O,b++}x++}else if(I.isRectAreaLight){let D=e.get(I);D.color.copy(N).multiplyScalar(L),D.halfWidth.set(I.width*.5,0,0),D.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=D,m++}else if(I.isPointLight){let D=e.get(I);if(D.color.copy(I.color).multiplyScalar(I.intensity),D.distance=I.distance,D.decay=I.decay,I.castShadow){let $=I.shadow,U=t.get(I);U.shadowIntensity=$.intensity,U.shadowBias=$.bias,U.shadowNormalBias=$.normalBias,U.shadowRadius=$.radius,U.shadowMapSize=$.mapSize,U.shadowCameraNear=$.camera.near,U.shadowCameraFar=$.camera.far,n.pointShadow[g]=U,n.pointShadowMap[g]=O,n.pointShadowMatrix[g]=I.shadow.matrix,S++}n.point[g]=D,g++}else if(I.isHemisphereLight){let D=e.get(I);D.skyColor.copy(I.color).multiplyScalar(L),D.groundColor.copy(I.groundColor).multiplyScalar(L),n.hemi[u]=D,u++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=me.LTC_FLOAT_1,n.rectAreaLTC2=me.LTC_FLOAT_2):(n.rectAreaLTC1=me.LTC_HALF_1,n.rectAreaLTC2=me.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let P=n.hash;(P.directionalLength!==p||P.pointLength!==g||P.spotLength!==x||P.rectAreaLength!==m||P.hemiLength!==u||P.numDirectionalShadows!==y||P.numPointShadows!==S||P.numSpotShadows!==b||P.numSpotMaps!==T||P.numLightProbes!==A)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=u,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=b+T-v,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=v,n.numLightProbes=A,P.directionalLength=p,P.pointLength=g,P.spotLength=x,P.rectAreaLength=m,P.hemiLength=u,P.numDirectionalShadows=y,P.numPointShadows=S,P.numSpotShadows=b,P.numSpotMaps=T,P.numLightProbes=A,n.version=Z0++)}function c(l,h){let d=0,f=0,p=0,g=0,x=0,m=h.matrixWorldInverse;for(let u=0,y=l.length;u<y;u++){let S=l[u];if(S.isDirectionalLight){let b=n.directional[d];b.direction.setFromMatrixPosition(S.matrixWorld),a.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(a),b.direction.transformDirection(m),d++}else if(S.isSpotLight){let b=n.spot[p];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(S.matrixWorld),a.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(a),b.direction.transformDirection(m),p++}else if(S.isRectAreaLight){let b=n.rectArea[g];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(m),s.identity(),r.copy(S.matrixWorld),r.premultiply(m),s.extractRotation(r),b.halfWidth.set(S.width*.5,0,0),b.halfHeight.set(0,S.height*.5,0),b.halfWidth.applyMatrix4(s),b.halfHeight.applyMatrix4(s),g++}else if(S.isPointLight){let b=n.point[f];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){let b=n.hemi[x];b.direction.setFromMatrixPosition(S.matrixWorld),b.direction.transformDirection(m),x++}}}return{setup:o,setupView:c,state:n}}function wu(i){let e=new $0(i),t=[],n=[];function a(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function s(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:a,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:s}}function Q0(i){let e=new WeakMap;function t(a,r=0){let s=e.get(a),o;return s===void 0?(o=new wu(i),e.set(a,[o])):r>=s.length?(o=new wu(i),s.push(o)):o=s[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var ey=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ty=`uniform sampler2D shadow_pass;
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
}`;function ny(i,e,t){let n=new Ra,a=new qe,r=new qe,s=new _t,o=new ks({depthPacking:Hd}),c=new Ls,l={},h=t.maxTextureSize,d={[Yn]:Yt,[Yt]:Yn,[Gt]:Gt},f=new _n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qe},radius:{value:4}},vertexShader:ey,fragmentShader:ty}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new Vt;g.setAttribute("position",new Ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new It(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cl;let u=this.type;this.render=function(v,A,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||v.length===0)return;let _=i.getRenderTarget(),w=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),N=i.state;N.setBlending(ei),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let L=u!==Un&&this.type===Un,z=u===Un&&this.type!==Un;for(let O=0,D=v.length;O<D;O++){let $=v[O],U=$.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;a.copy(U.mapSize);let j=U.getFrameExtents();if(a.multiply(j),r.copy(U.mapSize),(a.x>h||a.y>h)&&(a.x>h&&(r.x=Math.floor(h/j.x),a.x=r.x*j.x,U.mapSize.x=r.x),a.y>h&&(r.y=Math.floor(h/j.y),a.y=r.y*j.y,U.mapSize.y=r.y)),U.map===null||L===!0||z===!0){let te=this.type!==Un?{minFilter:Qt,magFilter:Qt}:{};U.map!==null&&U.map.dispose(),U.map=new In(a.x,a.y,te),U.map.texture.name=$.name+".shadowMap",U.camera.updateProjectionMatrix()}i.setRenderTarget(U.map),i.clear();let X=U.getViewportCount();for(let te=0;te<X;te++){let fe=U.getViewport(te);s.set(r.x*fe.x,r.y*fe.y,r.x*fe.z,r.y*fe.w),N.viewport(s),U.updateMatrices($,te),n=U.getFrustum(),b(A,P,U.camera,$,this.type)}U.isPointLightShadow!==!0&&this.type===Un&&y(U,P),U.needsUpdate=!1}u=this.type,m.needsUpdate=!1,i.setRenderTarget(_,w,I)};function y(v,A){let P=e.update(x);f.defines.VSM_SAMPLES!==v.blurSamples&&(f.defines.VSM_SAMPLES=v.blurSamples,p.defines.VSM_SAMPLES=v.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),v.mapPass===null&&(v.mapPass=new In(a.x,a.y)),f.uniforms.shadow_pass.value=v.map.texture,f.uniforms.resolution.value=v.mapSize,f.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(A,null,P,f,x,null),p.uniforms.shadow_pass.value=v.mapPass.texture,p.uniforms.resolution.value=v.mapSize,p.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(A,null,P,p,x,null)}function S(v,A,P,_){let w=null,I=P.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(I!==void 0)w=I;else if(w=P.isPointLight===!0?c:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let N=w.uuid,L=A.uuid,z=l[N];z===void 0&&(z={},l[N]=z);let O=z[L];O===void 0&&(O=w.clone(),z[L]=O,A.addEventListener("dispose",T)),w=O}if(w.visible=A.visible,w.wireframe=A.wireframe,_===Un?w.side=A.shadowSide!==null?A.shadowSide:A.side:w.side=A.shadowSide!==null?A.shadowSide:d[A.side],w.alphaMap=A.alphaMap,w.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,w.map=A.map,w.clipShadows=A.clipShadows,w.clippingPlanes=A.clippingPlanes,w.clipIntersection=A.clipIntersection,w.displacementMap=A.displacementMap,w.displacementScale=A.displacementScale,w.displacementBias=A.displacementBias,w.wireframeLinewidth=A.wireframeLinewidth,w.linewidth=A.linewidth,P.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let N=i.properties.get(w);N.light=P}return w}function b(v,A,P,_,w){if(v.visible===!1)return;if(v.layers.test(A.layers)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&w===Un)&&(!v.frustumCulled||n.intersectsObject(v))){v.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,v.matrixWorld);let L=e.update(v),z=v.material;if(Array.isArray(z)){let O=L.groups;for(let D=0,$=O.length;D<$;D++){let U=O[D],j=z[U.materialIndex];if(j&&j.visible){let X=S(v,j,_,w);v.onBeforeShadow(i,v,A,P,L,X,U),i.renderBufferDirect(P,null,L,X,v,U),v.onAfterShadow(i,v,A,P,L,X,U)}}}else if(z.visible){let O=S(v,z,_,w);v.onBeforeShadow(i,v,A,P,L,O,null),i.renderBufferDirect(P,null,L,O,v,null),v.onAfterShadow(i,v,A,P,L,O,null)}}let N=v.children;for(let L=0,z=N.length;L<z;L++)b(N[L],A,P,_,w)}function T(v){v.target.removeEventListener("dispose",T);for(let P in l){let _=l[P],w=v.target.uuid;w in _&&(_[w].dispose(),delete _[w])}}}var iy={[qs]:Ys,[Js]:$s,[Zs]:Qs,[Hi]:Ks,[Ys]:qs,[$s]:Js,[Qs]:Zs,[Ks]:Hi};function ay(i,e){function t(){let k=!1,he=new _t,ue=null,we=new _t(0,0,0,0);return{setMask:function(se){ue!==se&&!k&&(i.colorMask(se,se,se,se),ue=se)},setLocked:function(se){k=se},setClear:function(se,Q,Ae,He,mt){mt===!0&&(se*=He,Q*=He,Ae*=He),he.set(se,Q,Ae,He),we.equals(he)===!1&&(i.clearColor(se,Q,Ae,He),we.copy(he))},reset:function(){k=!1,ue=null,we.set(-1,0,0,0)}}}function n(){let k=!1,he=!1,ue=null,we=null,se=null;return{setReversed:function(Q){if(he!==Q){let Ae=e.get("EXT_clip_control");Q?Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.ZERO_TO_ONE_EXT):Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.NEGATIVE_ONE_TO_ONE_EXT),he=Q;let He=se;se=null,this.setClear(He)}},getReversed:function(){return he},setTest:function(Q){Q?Y(i.DEPTH_TEST):le(i.DEPTH_TEST)},setMask:function(Q){ue!==Q&&!k&&(i.depthMask(Q),ue=Q)},setFunc:function(Q){if(he&&(Q=iy[Q]),we!==Q){switch(Q){case qs:i.depthFunc(i.NEVER);break;case Ys:i.depthFunc(i.ALWAYS);break;case Js:i.depthFunc(i.LESS);break;case Hi:i.depthFunc(i.LEQUAL);break;case Zs:i.depthFunc(i.EQUAL);break;case Ks:i.depthFunc(i.GEQUAL);break;case $s:i.depthFunc(i.GREATER);break;case Qs:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}we=Q}},setLocked:function(Q){k=Q},setClear:function(Q){se!==Q&&(he&&(Q=1-Q),i.clearDepth(Q),se=Q)},reset:function(){k=!1,ue=null,we=null,se=null,he=!1}}}function a(){let k=!1,he=null,ue=null,we=null,se=null,Q=null,Ae=null,He=null,mt=null;return{setTest:function(it){k||(it?Y(i.STENCIL_TEST):le(i.STENCIL_TEST))},setMask:function(it){he!==it&&!k&&(i.stencilMask(it),he=it)},setFunc:function(it,Fn,Tn){(ue!==it||we!==Fn||se!==Tn)&&(i.stencilFunc(it,Fn,Tn),ue=it,we=Fn,se=Tn)},setOp:function(it,Fn,Tn){(Q!==it||Ae!==Fn||He!==Tn)&&(i.stencilOp(it,Fn,Tn),Q=it,Ae=Fn,He=Tn)},setLocked:function(it){k=it},setClear:function(it){mt!==it&&(i.clearStencil(it),mt=it)},reset:function(){k=!1,he=null,ue=null,we=null,se=null,Q=null,Ae=null,He=null,mt=null}}}let r=new t,s=new n,o=new a,c=new WeakMap,l=new WeakMap,h={},d={},f=new WeakMap,p=[],g=null,x=!1,m=null,u=null,y=null,S=null,b=null,T=null,v=null,A=new Xe(0,0,0),P=0,_=!1,w=null,I=null,N=null,L=null,z=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,$=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(U)[1]),D=$>=1):U.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),D=$>=2);let j=null,X={},te=i.getParameter(i.SCISSOR_BOX),fe=i.getParameter(i.VIEWPORT),G=new _t().fromArray(te),ee=new _t().fromArray(fe);function ne(k,he,ue,we){let se=new Uint8Array(4),Q=i.createTexture();i.bindTexture(k,Q),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ae=0;Ae<ue;Ae++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(he,0,i.RGBA,1,1,we,0,i.RGBA,i.UNSIGNED_BYTE,se):i.texImage2D(he+Ae,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,se);return Q}let H={};H[i.TEXTURE_2D]=ne(i.TEXTURE_2D,i.TEXTURE_2D,1),H[i.TEXTURE_CUBE_MAP]=ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),H[i.TEXTURE_2D_ARRAY]=ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),H[i.TEXTURE_3D]=ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),o.setClear(0),Y(i.DEPTH_TEST),s.setFunc(Hi),Ne(!1),Me(ol),Y(i.CULL_FACE),Ye(ei);function Y(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function le(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function xe(k,he){return d[k]!==he?(i.bindFramebuffer(k,he),d[k]=he,k===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=he),k===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=he),!0):!1}function pe(k,he){let ue=p,we=!1;if(k){ue=f.get(he),ue===void 0&&(ue=[],f.set(he,ue));let se=k.textures;if(ue.length!==se.length||ue[0]!==i.COLOR_ATTACHMENT0){for(let Q=0,Ae=se.length;Q<Ae;Q++)ue[Q]=i.COLOR_ATTACHMENT0+Q;ue.length=se.length,we=!0}}else ue[0]!==i.BACK&&(ue[0]=i.BACK,we=!0);we&&i.drawBuffers(ue)}function Oe(k){return g!==k?(i.useProgram(k),g=k,!0):!1}let Ie={[yi]:i.FUNC_ADD,[fd]:i.FUNC_SUBTRACT,[pd]:i.FUNC_REVERSE_SUBTRACT};Ie[md]=i.MIN,Ie[gd]=i.MAX;let R={[bd]:i.ZERO,[yd]:i.ONE,[xd]:i.SRC_COLOR,[ws]:i.SRC_ALPHA,[Td]:i.SRC_ALPHA_SATURATE,[wd]:i.DST_COLOR,[_d]:i.DST_ALPHA,[vd]:i.ONE_MINUS_SRC_COLOR,[Ss]:i.ONE_MINUS_SRC_ALPHA,[Sd]:i.ONE_MINUS_DST_COLOR,[Md]:i.ONE_MINUS_DST_ALPHA,[Ed]:i.CONSTANT_COLOR,[Ad]:i.ONE_MINUS_CONSTANT_COLOR,[Cd]:i.CONSTANT_ALPHA,[Id]:i.ONE_MINUS_CONSTANT_ALPHA};function Ye(k,he,ue,we,se,Q,Ae,He,mt,it){if(k===ei){x===!0&&(le(i.BLEND),x=!1);return}if(x===!1&&(Y(i.BLEND),x=!0),k!==ud){if(k!==m||it!==_){if((u!==yi||b!==yi)&&(i.blendEquation(i.FUNC_ADD),u=yi,b=yi),it)switch(k){case zi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ll:i.blendFunc(i.ONE,i.ONE);break;case hl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case dl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case zi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ll:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case hl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}y=null,S=null,T=null,v=null,A.set(0,0,0),P=0,m=k,_=it}return}se=se||he,Q=Q||ue,Ae=Ae||we,(he!==u||se!==b)&&(i.blendEquationSeparate(Ie[he],Ie[se]),u=he,b=se),(ue!==y||we!==S||Q!==T||Ae!==v)&&(i.blendFuncSeparate(R[ue],R[we],R[Q],R[Ae]),y=ue,S=we,T=Q,v=Ae),(He.equals(A)===!1||mt!==P)&&(i.blendColor(He.r,He.g,He.b,mt),A.copy(He),P=mt),m=k,_=!1}function Le(k,he){k.side===Gt?le(i.CULL_FACE):Y(i.CULL_FACE);let ue=k.side===Yt;he&&(ue=!ue),Ne(ue),k.blending===zi&&k.transparent===!1?Ye(ei):Ye(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),s.setFunc(k.depthFunc),s.setTest(k.depthTest),s.setMask(k.depthWrite),r.setMask(k.colorWrite);let we=k.stencilWrite;o.setTest(we),we&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Se(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?Y(i.SAMPLE_ALPHA_TO_COVERAGE):le(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ne(k){w!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),w=k)}function Me(k){k!==hd?(Y(i.CULL_FACE),k!==I&&(k===ol?i.cullFace(i.BACK):k===dd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):le(i.CULL_FACE),I=k}function lt(k){k!==N&&(D&&i.lineWidth(k),N=k)}function Se(k,he,ue){k?(Y(i.POLYGON_OFFSET_FILL),(L!==he||z!==ue)&&(i.polygonOffset(he,ue),L=he,z=ue)):le(i.POLYGON_OFFSET_FILL)}function De(k){k?Y(i.SCISSOR_TEST):le(i.SCISSOR_TEST)}function ht(k){k===void 0&&(k=i.TEXTURE0+O-1),j!==k&&(i.activeTexture(k),j=k)}function at(k,he,ue){ue===void 0&&(j===null?ue=i.TEXTURE0+O-1:ue=j);let we=X[ue];we===void 0&&(we={type:void 0,texture:void 0},X[ue]=we),(we.type!==k||we.texture!==he)&&(j!==ue&&(i.activeTexture(ue),j=ue),i.bindTexture(k,he||H[k]),we.type=k,we.texture=he)}function C(){let k=X[j];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function M(){try{i.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function V(){try{i.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function K(){try{i.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ie(){try{i.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Z(){try{i.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ve(){try{i.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function re(){try{i.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Te(){try{i.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ce(){try{i.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function oe(){try{i.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ye(k){G.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),G.copy(k))}function Be(k){ee.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),ee.copy(k))}function Re(k,he){let ue=l.get(he);ue===void 0&&(ue=new WeakMap,l.set(he,ue));let we=ue.get(k);we===void 0&&(we=i.getUniformBlockIndex(he,k.name),ue.set(k,we))}function ge(k,he){let we=l.get(he).get(k);c.get(he)!==we&&(i.uniformBlockBinding(he,we,k.__bindingPointIndex),c.set(he,we))}function We(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),s.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},j=null,X={},d={},f=new WeakMap,p=[],g=null,x=!1,m=null,u=null,y=null,S=null,b=null,T=null,v=null,A=new Xe(0,0,0),P=0,_=!1,w=null,I=null,N=null,L=null,z=null,G.set(0,0,i.canvas.width,i.canvas.height),ee.set(0,0,i.canvas.width,i.canvas.height),r.reset(),s.reset(),o.reset()}return{buffers:{color:r,depth:s,stencil:o},enable:Y,disable:le,bindFramebuffer:xe,drawBuffers:pe,useProgram:Oe,setBlending:Ye,setMaterial:Le,setFlipSided:Ne,setCullFace:Me,setLineWidth:lt,setPolygonOffset:Se,setScissorTest:De,activeTexture:ht,bindTexture:at,unbindTexture:C,compressedTexImage2D:M,compressedTexImage3D:V,texImage2D:Ce,texImage3D:oe,updateUBOMapping:Re,uniformBlockBinding:ge,texStorage2D:re,texStorage3D:Te,texSubImage2D:K,texSubImage3D:ie,compressedTexSubImage2D:Z,compressedTexSubImage3D:ve,scissor:ye,viewport:Be,reset:We}}function ry(i,e,t,n,a,r,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new qe,h=new WeakMap,d,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,M){return p?new OffscreenCanvas(C,M):ur("canvas")}function x(C,M,V){let K=1,ie=at(C);if((ie.width>V||ie.height>V)&&(K=V/Math.max(ie.width,ie.height)),K<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Z=Math.floor(K*ie.width),ve=Math.floor(K*ie.height);d===void 0&&(d=g(Z,ve));let re=M?g(Z,ve):d;return re.width=Z,re.height=ve,re.getContext("2d").drawImage(C,0,0,Z,ve),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+Z+"x"+ve+")."),re}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),C;return C}function m(C){return C.generateMipmaps}function u(C){i.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(C,M,V,K,ie=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Z=M;if(M===i.RED&&(V===i.FLOAT&&(Z=i.R32F),V===i.HALF_FLOAT&&(Z=i.R16F),V===i.UNSIGNED_BYTE&&(Z=i.R8)),M===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.R8UI),V===i.UNSIGNED_SHORT&&(Z=i.R16UI),V===i.UNSIGNED_INT&&(Z=i.R32UI),V===i.BYTE&&(Z=i.R8I),V===i.SHORT&&(Z=i.R16I),V===i.INT&&(Z=i.R32I)),M===i.RG&&(V===i.FLOAT&&(Z=i.RG32F),V===i.HALF_FLOAT&&(Z=i.RG16F),V===i.UNSIGNED_BYTE&&(Z=i.RG8)),M===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RG8UI),V===i.UNSIGNED_SHORT&&(Z=i.RG16UI),V===i.UNSIGNED_INT&&(Z=i.RG32UI),V===i.BYTE&&(Z=i.RG8I),V===i.SHORT&&(Z=i.RG16I),V===i.INT&&(Z=i.RG32I)),M===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),V===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),V===i.UNSIGNED_INT&&(Z=i.RGB32UI),V===i.BYTE&&(Z=i.RGB8I),V===i.SHORT&&(Z=i.RGB16I),V===i.INT&&(Z=i.RGB32I)),M===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),V===i.UNSIGNED_INT&&(Z=i.RGBA32UI),V===i.BYTE&&(Z=i.RGBA8I),V===i.SHORT&&(Z=i.RGBA16I),V===i.INT&&(Z=i.RGBA32I)),M===i.RGB&&(V===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),M===i.RGBA){let ve=ie?hr:$e.getTransfer(K);V===i.FLOAT&&(Z=i.RGBA32F),V===i.HALF_FLOAT&&(Z=i.RGBA16F),V===i.UNSIGNED_BYTE&&(Z=ve===st?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function b(C,M){let V;return C?M===null||M===Si||M===Fa?V=i.DEPTH24_STENCIL8:M===Nn?V=i.DEPTH32F_STENCIL8:M===La&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Si||M===Fa?V=i.DEPTH_COMPONENT24:M===Nn?V=i.DEPTH_COMPONENT32F:M===La&&(V=i.DEPTH_COMPONENT16),V}function T(C,M){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==Qt&&C.minFilter!==en?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function v(C){let M=C.target;M.removeEventListener("dispose",v),P(M),M.isVideoTexture&&h.delete(M)}function A(C){let M=C.target;M.removeEventListener("dispose",A),w(M)}function P(C){let M=n.get(C);if(M.__webglInit===void 0)return;let V=C.source,K=f.get(V);if(K){let ie=K[M.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&_(C),Object.keys(K).length===0&&f.delete(V)}n.remove(C)}function _(C){let M=n.get(C);i.deleteTexture(M.__webglTexture);let V=C.source,K=f.get(V);delete K[M.__cacheKey],s.memory.textures--}function w(C){let M=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(M.__webglFramebuffer[K]))for(let ie=0;ie<M.__webglFramebuffer[K].length;ie++)i.deleteFramebuffer(M.__webglFramebuffer[K][ie]);else i.deleteFramebuffer(M.__webglFramebuffer[K]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[K])}else{if(Array.isArray(M.__webglFramebuffer))for(let K=0;K<M.__webglFramebuffer.length;K++)i.deleteFramebuffer(M.__webglFramebuffer[K]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let K=0;K<M.__webglColorRenderbuffer.length;K++)M.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[K]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let V=C.textures;for(let K=0,ie=V.length;K<ie;K++){let Z=n.get(V[K]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),s.memory.textures--),n.remove(V[K])}n.remove(C)}let I=0;function N(){I=0}function L(){let C=I;return C>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+a.maxTextures),I+=1,C}function z(C){let M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function O(C,M){let V=n.get(C);if(C.isVideoTexture&&De(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&V.__version!==C.version){let K=C.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{H(V,C,M);return}}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+M)}function D(C,M){let V=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){H(V,C,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+M)}function $(C,M){let V=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){H(V,C,M);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+M)}function U(C,M){let V=n.get(C);if(C.version>0&&V.__version!==C.version){Y(V,C,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+M)}let j={[Ts]:i.REPEAT,[bi]:i.CLAMP_TO_EDGE,[Es]:i.MIRRORED_REPEAT},X={[Qt]:i.NEAREST,[Bd]:i.NEAREST_MIPMAP_NEAREST,[Cr]:i.NEAREST_MIPMAP_LINEAR,[en]:i.LINEAR,[no]:i.LINEAR_MIPMAP_NEAREST,[Pn]:i.LINEAR_MIPMAP_LINEAR},te={[Gd]:i.NEVER,[Jd]:i.ALWAYS,[Wd]:i.LESS,[wl]:i.LEQUAL,[jd]:i.EQUAL,[Yd]:i.GEQUAL,[Xd]:i.GREATER,[qd]:i.NOTEQUAL};function fe(C,M){if(M.type===Nn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===en||M.magFilter===no||M.magFilter===Cr||M.magFilter===Pn||M.minFilter===en||M.minFilter===no||M.minFilter===Cr||M.minFilter===Pn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,j[M.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,j[M.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,j[M.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,X[M.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,X[M.minFilter]),M.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,te[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Qt||M.minFilter!==Cr&&M.minFilter!==Pn||M.type===Nn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,a.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function G(C,M){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",v));let K=M.source,ie=f.get(K);ie===void 0&&(ie={},f.set(K,ie));let Z=z(M);if(Z!==C.__cacheKey){ie[Z]===void 0&&(ie[Z]={texture:i.createTexture(),usedTimes:0},s.memory.textures++,V=!0),ie[Z].usedTimes++;let ve=ie[C.__cacheKey];ve!==void 0&&(ie[C.__cacheKey].usedTimes--,ve.usedTimes===0&&_(M)),C.__cacheKey=Z,C.__webglTexture=ie[Z].texture}return V}function ee(C,M,V){return Math.floor(Math.floor(C/V)/M)}function ne(C,M,V,K){let Z=C.updateRanges;if(Z.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,V,K,M.data);else{Z.sort((oe,ye)=>oe.start-ye.start);let ve=0;for(let oe=1;oe<Z.length;oe++){let ye=Z[ve],Be=Z[oe],Re=ye.start+ye.count,ge=ee(Be.start,M.width,4),We=ee(ye.start,M.width,4);Be.start<=Re+1&&ge===We&&ee(Be.start+Be.count-1,M.width,4)===ge?ye.count=Math.max(ye.count,Be.start+Be.count-ye.start):(++ve,Z[ve]=Be)}Z.length=ve+1;let re=i.getParameter(i.UNPACK_ROW_LENGTH),Te=i.getParameter(i.UNPACK_SKIP_PIXELS),Ce=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let oe=0,ye=Z.length;oe<ye;oe++){let Be=Z[oe],Re=Math.floor(Be.start/4),ge=Math.ceil(Be.count/4),We=Re%M.width,k=Math.floor(Re/M.width),he=ge,ue=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,We),i.pixelStorei(i.UNPACK_SKIP_ROWS,k),t.texSubImage2D(i.TEXTURE_2D,0,We,k,he,ue,V,K,M.data)}C.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,re),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Te),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ce)}}function H(C,M,V){let K=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(K=i.TEXTURE_3D);let ie=G(C,M),Z=M.source;t.bindTexture(K,C.__webglTexture,i.TEXTURE0+V);let ve=n.get(Z);if(Z.version!==ve.__version||ie===!0){t.activeTexture(i.TEXTURE0+V);let re=$e.getPrimaries($e.workingColorSpace),Te=M.colorSpace===ni?null:$e.getPrimaries(M.colorSpace),Ce=M.colorSpace===ni||re===Te?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let oe=x(M.image,!1,a.maxTextureSize);oe=ht(M,oe);let ye=r.convert(M.format,M.colorSpace),Be=r.convert(M.type),Re=S(M.internalFormat,ye,Be,M.colorSpace,M.isVideoTexture);fe(K,M);let ge,We=M.mipmaps,k=M.isVideoTexture!==!0,he=ve.__version===void 0||ie===!0,ue=Z.dataReady,we=T(M,oe);if(M.isDepthTexture)Re=b(M.format===Oa,M.type),he&&(k?t.texStorage2D(i.TEXTURE_2D,1,Re,oe.width,oe.height):t.texImage2D(i.TEXTURE_2D,0,Re,oe.width,oe.height,0,ye,Be,null));else if(M.isDataTexture)if(We.length>0){k&&he&&t.texStorage2D(i.TEXTURE_2D,we,Re,We[0].width,We[0].height);for(let se=0,Q=We.length;se<Q;se++)ge=We[se],k?ue&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,ge.width,ge.height,ye,Be,ge.data):t.texImage2D(i.TEXTURE_2D,se,Re,ge.width,ge.height,0,ye,Be,ge.data);M.generateMipmaps=!1}else k?(he&&t.texStorage2D(i.TEXTURE_2D,we,Re,oe.width,oe.height),ue&&ne(M,oe,ye,Be)):t.texImage2D(i.TEXTURE_2D,0,Re,oe.width,oe.height,0,ye,Be,oe.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){k&&he&&t.texStorage3D(i.TEXTURE_2D_ARRAY,we,Re,We[0].width,We[0].height,oe.depth);for(let se=0,Q=We.length;se<Q;se++)if(ge=We[se],M.format!==fn)if(ye!==null)if(k){if(ue)if(M.layerUpdates.size>0){let Ae=Il(ge.width,ge.height,M.format,M.type);for(let He of M.layerUpdates){let mt=ge.data.subarray(He*Ae/ge.data.BYTES_PER_ELEMENT,(He+1)*Ae/ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,He,ge.width,ge.height,1,ye,mt)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,ge.width,ge.height,oe.depth,ye,ge.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,se,Re,ge.width,ge.height,oe.depth,0,ge.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?ue&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,ge.width,ge.height,oe.depth,ye,Be,ge.data):t.texImage3D(i.TEXTURE_2D_ARRAY,se,Re,ge.width,ge.height,oe.depth,0,ye,Be,ge.data)}else{k&&he&&t.texStorage2D(i.TEXTURE_2D,we,Re,We[0].width,We[0].height);for(let se=0,Q=We.length;se<Q;se++)ge=We[se],M.format!==fn?ye!==null?k?ue&&t.compressedTexSubImage2D(i.TEXTURE_2D,se,0,0,ge.width,ge.height,ye,ge.data):t.compressedTexImage2D(i.TEXTURE_2D,se,Re,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?ue&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,ge.width,ge.height,ye,Be,ge.data):t.texImage2D(i.TEXTURE_2D,se,Re,ge.width,ge.height,0,ye,Be,ge.data)}else if(M.isDataArrayTexture)if(k){if(he&&t.texStorage3D(i.TEXTURE_2D_ARRAY,we,Re,oe.width,oe.height,oe.depth),ue)if(M.layerUpdates.size>0){let se=Il(oe.width,oe.height,M.format,M.type);for(let Q of M.layerUpdates){let Ae=oe.data.subarray(Q*se/oe.data.BYTES_PER_ELEMENT,(Q+1)*se/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,oe.width,oe.height,1,ye,Be,Ae)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,ye,Be,oe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Re,oe.width,oe.height,oe.depth,0,ye,Be,oe.data);else if(M.isData3DTexture)k?(he&&t.texStorage3D(i.TEXTURE_3D,we,Re,oe.width,oe.height,oe.depth),ue&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,ye,Be,oe.data)):t.texImage3D(i.TEXTURE_3D,0,Re,oe.width,oe.height,oe.depth,0,ye,Be,oe.data);else if(M.isFramebufferTexture){if(he)if(k)t.texStorage2D(i.TEXTURE_2D,we,Re,oe.width,oe.height);else{let se=oe.width,Q=oe.height;for(let Ae=0;Ae<we;Ae++)t.texImage2D(i.TEXTURE_2D,Ae,Re,se,Q,0,ye,Be,null),se>>=1,Q>>=1}}else if(We.length>0){if(k&&he){let se=at(We[0]);t.texStorage2D(i.TEXTURE_2D,we,Re,se.width,se.height)}for(let se=0,Q=We.length;se<Q;se++)ge=We[se],k?ue&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,ye,Be,ge):t.texImage2D(i.TEXTURE_2D,se,Re,ye,Be,ge);M.generateMipmaps=!1}else if(k){if(he){let se=at(oe);t.texStorage2D(i.TEXTURE_2D,we,Re,se.width,se.height)}ue&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye,Be,oe)}else t.texImage2D(i.TEXTURE_2D,0,Re,ye,Be,oe);m(M)&&u(K),ve.__version=Z.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function Y(C,M,V){if(M.image.length!==6)return;let K=G(C,M),ie=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+V);let Z=n.get(ie);if(ie.version!==Z.__version||K===!0){t.activeTexture(i.TEXTURE0+V);let ve=$e.getPrimaries($e.workingColorSpace),re=M.colorSpace===ni?null:$e.getPrimaries(M.colorSpace),Te=M.colorSpace===ni||ve===re?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let Ce=M.isCompressedTexture||M.image[0].isCompressedTexture,oe=M.image[0]&&M.image[0].isDataTexture,ye=[];for(let Q=0;Q<6;Q++)!Ce&&!oe?ye[Q]=x(M.image[Q],!0,a.maxCubemapSize):ye[Q]=oe?M.image[Q].image:M.image[Q],ye[Q]=ht(M,ye[Q]);let Be=ye[0],Re=r.convert(M.format,M.colorSpace),ge=r.convert(M.type),We=S(M.internalFormat,Re,ge,M.colorSpace),k=M.isVideoTexture!==!0,he=Z.__version===void 0||K===!0,ue=ie.dataReady,we=T(M,Be);fe(i.TEXTURE_CUBE_MAP,M);let se;if(Ce){k&&he&&t.texStorage2D(i.TEXTURE_CUBE_MAP,we,We,Be.width,Be.height);for(let Q=0;Q<6;Q++){se=ye[Q].mipmaps;for(let Ae=0;Ae<se.length;Ae++){let He=se[Ae];M.format!==fn?Re!==null?k?ue&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ae,0,0,He.width,He.height,Re,He.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ae,We,He.width,He.height,0,He.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ae,0,0,He.width,He.height,Re,ge,He.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ae,We,He.width,He.height,0,Re,ge,He.data)}}}else{if(se=M.mipmaps,k&&he){se.length>0&&we++;let Q=at(ye[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,we,We,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(oe){k?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,ye[Q].width,ye[Q].height,Re,ge,ye[Q].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,We,ye[Q].width,ye[Q].height,0,Re,ge,ye[Q].data);for(let Ae=0;Ae<se.length;Ae++){let mt=se[Ae].image[Q].image;k?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ae+1,0,0,mt.width,mt.height,Re,ge,mt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ae+1,We,mt.width,mt.height,0,Re,ge,mt.data)}}else{k?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Re,ge,ye[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,We,Re,ge,ye[Q]);for(let Ae=0;Ae<se.length;Ae++){let He=se[Ae];k?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ae+1,0,0,Re,ge,He.image[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ae+1,We,Re,ge,He.image[Q])}}}m(M)&&u(i.TEXTURE_CUBE_MAP),Z.__version=ie.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function le(C,M,V,K,ie,Z){let ve=r.convert(V.format,V.colorSpace),re=r.convert(V.type),Te=S(V.internalFormat,ve,re,V.colorSpace),Ce=n.get(M),oe=n.get(V);if(oe.__renderTarget=M,!Ce.__hasExternalTextures){let ye=Math.max(1,M.width>>Z),Be=Math.max(1,M.height>>Z);ie===i.TEXTURE_3D||ie===i.TEXTURE_2D_ARRAY?t.texImage3D(ie,Z,Te,ye,Be,M.depth,0,ve,re,null):t.texImage2D(ie,Z,Te,ye,Be,0,ve,re,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),Se(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,ie,oe.__webglTexture,0,lt(M)):(ie===i.TEXTURE_2D||ie>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,ie,oe.__webglTexture,Z),t.bindFramebuffer(i.FRAMEBUFFER,null)}function xe(C,M,V){if(i.bindRenderbuffer(i.RENDERBUFFER,C),M.depthBuffer){let K=M.depthTexture,ie=K&&K.isDepthTexture?K.type:null,Z=b(M.stencilBuffer,ie),ve=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=lt(M);Se(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re,Z,M.width,M.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,re,Z,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Z,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,C)}else{let K=M.textures;for(let ie=0;ie<K.length;ie++){let Z=K[ie],ve=r.convert(Z.format,Z.colorSpace),re=r.convert(Z.type),Te=S(Z.internalFormat,ve,re,Z.colorSpace),Ce=lt(M);V&&Se(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce,Te,M.width,M.height):Se(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ce,Te,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Te,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function pe(C,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=n.get(M.depthTexture);K.__renderTarget=M,(!K.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),O(M.depthTexture,0);let ie=K.__webglTexture,Z=lt(M);if(M.depthTexture.format===wa)Se(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ie,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ie,0);else if(M.depthTexture.format===Oa)Se(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ie,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function Oe(C){let M=n.get(C),V=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){let K=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),K){let ie=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,K.removeEventListener("dispose",ie)};K.addEventListener("dispose",ie),M.__depthDisposeCallback=ie}M.__boundDepthTexture=K}if(C.depthTexture&&!M.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let K=C.texture.mipmaps;K&&K.length>0?pe(M.__webglFramebuffer[0],C):pe(M.__webglFramebuffer,C)}else if(V){M.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[K]),M.__webglDepthbuffer[K]===void 0)M.__webglDepthbuffer[K]=i.createRenderbuffer(),xe(M.__webglDepthbuffer[K],C,!1);else{let ie=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=M.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,Z)}}else{let K=C.texture.mipmaps;if(K&&K.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),xe(M.__webglDepthbuffer,C,!1);else{let ie=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,Z)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ie(C,M,V){let K=n.get(C);M!==void 0&&le(K.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Oe(C)}function R(C){let M=C.texture,V=n.get(C),K=n.get(M);C.addEventListener("dispose",A);let ie=C.textures,Z=C.isWebGLCubeRenderTarget===!0,ve=ie.length>1;if(ve||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=M.version,s.memory.textures++),Z){V.__webglFramebuffer=[];for(let re=0;re<6;re++)if(M.mipmaps&&M.mipmaps.length>0){V.__webglFramebuffer[re]=[];for(let Te=0;Te<M.mipmaps.length;Te++)V.__webglFramebuffer[re][Te]=i.createFramebuffer()}else V.__webglFramebuffer[re]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){V.__webglFramebuffer=[];for(let re=0;re<M.mipmaps.length;re++)V.__webglFramebuffer[re]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(ve)for(let re=0,Te=ie.length;re<Te;re++){let Ce=n.get(ie[re]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=i.createTexture(),s.memory.textures++)}if(C.samples>0&&Se(C)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let re=0;re<ie.length;re++){let Te=ie[re];V.__webglColorRenderbuffer[re]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[re]);let Ce=r.convert(Te.format,Te.colorSpace),oe=r.convert(Te.type),ye=S(Te.internalFormat,Ce,oe,Te.colorSpace,C.isXRRenderTarget===!0),Be=lt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Be,ye,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,V.__webglColorRenderbuffer[re])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),xe(V.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),fe(i.TEXTURE_CUBE_MAP,M);for(let re=0;re<6;re++)if(M.mipmaps&&M.mipmaps.length>0)for(let Te=0;Te<M.mipmaps.length;Te++)le(V.__webglFramebuffer[re][Te],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Te);else le(V.__webglFramebuffer[re],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);m(M)&&u(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ve){for(let re=0,Te=ie.length;re<Te;re++){let Ce=ie[re],oe=n.get(Ce),ye=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ye=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ye,oe.__webglTexture),fe(ye,Ce),le(V.__webglFramebuffer,C,Ce,i.COLOR_ATTACHMENT0+re,ye,0),m(Ce)&&u(ye)}t.unbindTexture()}else{let re=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(re=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,K.__webglTexture),fe(re,M),M.mipmaps&&M.mipmaps.length>0)for(let Te=0;Te<M.mipmaps.length;Te++)le(V.__webglFramebuffer[Te],C,M,i.COLOR_ATTACHMENT0,re,Te);else le(V.__webglFramebuffer,C,M,i.COLOR_ATTACHMENT0,re,0);m(M)&&u(re),t.unbindTexture()}C.depthBuffer&&Oe(C)}function Ye(C){let M=C.textures;for(let V=0,K=M.length;V<K;V++){let ie=M[V];if(m(ie)){let Z=y(C),ve=n.get(ie).__webglTexture;t.bindTexture(Z,ve),u(Z),t.unbindTexture()}}}let Le=[],Ne=[];function Me(C){if(C.samples>0){if(Se(C)===!1){let M=C.textures,V=C.width,K=C.height,ie=i.COLOR_BUFFER_BIT,Z=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=n.get(C),re=M.length>1;if(re)for(let Ce=0;Ce<M.length;Ce++)t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer);let Te=C.texture.mipmaps;Te&&Te.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let Ce=0;Ce<M.length;Ce++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ie|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ie|=i.STENCIL_BUFFER_BIT)),re){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ve.__webglColorRenderbuffer[Ce]);let oe=n.get(M[Ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,oe,0)}i.blitFramebuffer(0,0,V,K,0,0,V,K,ie,i.NEAREST),c===!0&&(Le.length=0,Ne.length=0,Le.push(i.COLOR_ATTACHMENT0+Ce),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Le.push(Z),Ne.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ne)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Le))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),re)for(let Ce=0;Ce<M.length;Ce++){t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,ve.__webglColorRenderbuffer[Ce]);let oe=n.get(M[Ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,oe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){let M=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function lt(C){return Math.min(a.maxSamples,C.samples)}function Se(C){let M=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function De(C){let M=s.render.frame;h.get(C)!==M&&(h.set(C,M),C.update())}function ht(C,M){let V=C.colorSpace,K=C.format,ie=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==Vi&&V!==ni&&($e.getTransfer(V)===st?(K!==fn||ie!==Mn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),M}function at(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=N,this.setTexture2D=O,this.setTexture2DArray=D,this.setTexture3D=$,this.setTextureCube=U,this.rebindTextures=Ie,this.setupRenderTarget=R,this.updateRenderTargetMipmap=Ye,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=Oe,this.setupFrameBufferTexture=le,this.useMultisampledRTT=Se}function sy(i,e){function t(n,a=ni){let r,s=$e.getTransfer(a);if(n===Mn)return i.UNSIGNED_BYTE;if(n===ao)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ro)return i.UNSIGNED_SHORT_5_5_5_1;if(n===gl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===bl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===pl)return i.BYTE;if(n===ml)return i.SHORT;if(n===La)return i.UNSIGNED_SHORT;if(n===io)return i.INT;if(n===Si)return i.UNSIGNED_INT;if(n===Nn)return i.FLOAT;if(n===Da)return i.HALF_FLOAT;if(n===yl)return i.ALPHA;if(n===xl)return i.RGB;if(n===fn)return i.RGBA;if(n===wa)return i.DEPTH_COMPONENT;if(n===Oa)return i.DEPTH_STENCIL;if(n===vl)return i.RED;if(n===so)return i.RED_INTEGER;if(n===_l)return i.RG;if(n===oo)return i.RG_INTEGER;if(n===co)return i.RGBA_INTEGER;if(n===Ir||n===Rr||n===Ur||n===Pr)if(s===st)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ir)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ir)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Rr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ur)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Pr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===lo||n===ho||n===uo||n===fo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===lo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ho)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===uo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===po||n===mo||n===go)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===po||n===mo)return s===st?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===go)return s===st?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===bo||n===yo||n===xo||n===vo||n===_o||n===Mo||n===wo||n===So||n===To||n===Eo||n===Ao||n===Co||n===Io||n===Ro)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===bo)return s===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===yo)return s===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xo)return s===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vo)return s===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_o)return s===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Mo)return s===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wo)return s===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===So)return s===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===To)return s===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Eo)return s===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ao)return s===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Co)return s===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Io)return s===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ro)return s===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Uo||n===Po||n===No)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Uo)return s===st?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Po)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===No)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ko||n===Lo||n===Do||n===Fo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ko)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Lo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Do)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fa?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var oy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cy=`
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

}`,Vl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new _r(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new _n({vertexShader:oy,fragmentShader:cy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new It(new $n(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gl=class extends Jn{constructor(e,t){super();let n=this,a=null,r=1,s=null,o="local-floor",c=1,l=null,h=null,d=null,f=null,p=null,g=null,x=typeof XRWebGLBinding<"u",m=new Vl,u={},y=t.getContextAttributes(),S=null,b=null,T=[],v=[],A=new qe,P=null,_=new zt;_.viewport=new _t;let w=new zt;w.viewport=new _t;let I=[_,w],N=new js,L=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let Y=T[H];return Y===void 0&&(Y=new Ca,T[H]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(H){let Y=T[H];return Y===void 0&&(Y=new Ca,T[H]=Y),Y.getGripSpace()},this.getHand=function(H){let Y=T[H];return Y===void 0&&(Y=new Ca,T[H]=Y),Y.getHandSpace()};function O(H){let Y=v.indexOf(H.inputSource);if(Y===-1)return;let le=T[Y];le!==void 0&&(le.update(H.inputSource,H.frame,l||s),le.dispatchEvent({type:H.type,data:H.inputSource}))}function D(){a.removeEventListener("select",O),a.removeEventListener("selectstart",O),a.removeEventListener("selectend",O),a.removeEventListener("squeeze",O),a.removeEventListener("squeezestart",O),a.removeEventListener("squeezeend",O),a.removeEventListener("end",D),a.removeEventListener("inputsourceschange",$);for(let H=0;H<T.length;H++){let Y=v[H];Y!==null&&(v[H]=null,T[H].disconnect(Y))}L=null,z=null,m.reset();for(let H in u)delete u[H];e.setRenderTarget(S),p=null,f=null,d=null,a=null,b=null,ne.stop(),n.isPresenting=!1,e.setPixelRatio(P),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){o=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function(H){l=H},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(a,t)),d},this.getFrame=function(){return g},this.getSession=function(){return a},this.setSession=async function(H){if(a=H,a!==null){if(S=e.getRenderTarget(),a.addEventListener("select",O),a.addEventListener("selectstart",O),a.addEventListener("selectend",O),a.addEventListener("squeeze",O),a.addEventListener("squeezestart",O),a.addEventListener("squeezeend",O),a.addEventListener("end",D),a.addEventListener("inputsourceschange",$),y.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,xe=null,pe=null;y.depth&&(pe=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=y.stencil?Oa:wa,xe=y.stencil?Fa:Si);let Oe={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(Oe),a.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),b=new In(f.textureWidth,f.textureHeight,{format:fn,type:Mn,depthTexture:new vr(f.textureWidth,f.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let le={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(a,t,le),a.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new In(p.framebufferWidth,p.framebufferHeight,{format:fn,type:Mn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,s=await a.requestReferenceSpace(o),ne.setContext(a),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function $(H){for(let Y=0;Y<H.removed.length;Y++){let le=H.removed[Y],xe=v.indexOf(le);xe>=0&&(v[xe]=null,T[xe].disconnect(le))}for(let Y=0;Y<H.added.length;Y++){let le=H.added[Y],xe=v.indexOf(le);if(xe===-1){for(let Oe=0;Oe<T.length;Oe++)if(Oe>=v.length){v.push(le),xe=Oe;break}else if(v[Oe]===null){v[Oe]=le,xe=Oe;break}if(xe===-1)break}let pe=T[xe];pe&&pe.connect(le)}}let U=new W,j=new W;function X(H,Y,le){U.setFromMatrixPosition(Y.matrixWorld),j.setFromMatrixPosition(le.matrixWorld);let xe=U.distanceTo(j),pe=Y.projectionMatrix.elements,Oe=le.projectionMatrix.elements,Ie=pe[14]/(pe[10]-1),R=pe[14]/(pe[10]+1),Ye=(pe[9]+1)/pe[5],Le=(pe[9]-1)/pe[5],Ne=(pe[8]-1)/pe[0],Me=(Oe[8]+1)/Oe[0],lt=Ie*Ne,Se=Ie*Me,De=xe/(-Ne+Me),ht=De*-Ne;if(Y.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(ht),H.translateZ(De),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),pe[10]===-1)H.projectionMatrix.copy(Y.projectionMatrix),H.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{let at=Ie+De,C=R+De,M=lt-ht,V=Se+(xe-ht),K=Ye*R/C*at,ie=Le*R/C*at;H.projectionMatrix.makePerspective(M,V,K,ie,at,C),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function te(H,Y){Y===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(Y.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(a===null)return;let Y=H.near,le=H.far;m.texture!==null&&(m.depthNear>0&&(Y=m.depthNear),m.depthFar>0&&(le=m.depthFar)),N.near=w.near=_.near=Y,N.far=w.far=_.far=le,(L!==N.near||z!==N.far)&&(a.updateRenderState({depthNear:N.near,depthFar:N.far}),L=N.near,z=N.far),N.layers.mask=H.layers.mask|6,_.layers.mask=N.layers.mask&3,w.layers.mask=N.layers.mask&5;let xe=H.parent,pe=N.cameras;te(N,xe);for(let Oe=0;Oe<pe.length;Oe++)te(pe[Oe],xe);pe.length===2?X(N,_,w):N.projectionMatrix.copy(_.projectionMatrix),fe(H,N,xe)};function fe(H,Y,le){le===null?H.matrix.copy(Y.matrixWorld):(H.matrix.copy(le.matrixWorld),H.matrix.invert(),H.matrix.multiply(Y.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(Y.projectionMatrix),H.projectionMatrixInverse.copy(Y.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Cs*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(H){c=H,f!==null&&(f.fixedFoveation=H),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=H)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(H){return u[H]};let G=null;function ee(H,Y){if(h=Y.getViewerPose(l||s),g=Y,h!==null){let le=h.views;p!==null&&(e.setRenderTargetFramebuffer(b,p.framebuffer),e.setRenderTarget(b));let xe=!1;le.length!==N.cameras.length&&(N.cameras.length=0,xe=!0);for(let R=0;R<le.length;R++){let Ye=le[R],Le=null;if(p!==null)Le=p.getViewport(Ye);else{let Me=d.getViewSubImage(f,Ye);Le=Me.viewport,R===0&&(e.setRenderTargetTextures(b,Me.colorTexture,Me.depthStencilTexture),e.setRenderTarget(b))}let Ne=I[R];Ne===void 0&&(Ne=new zt,Ne.layers.enable(R),Ne.viewport=new _t,I[R]=Ne),Ne.matrix.fromArray(Ye.transform.matrix),Ne.matrix.decompose(Ne.position,Ne.quaternion,Ne.scale),Ne.projectionMatrix.fromArray(Ye.projectionMatrix),Ne.projectionMatrixInverse.copy(Ne.projectionMatrix).invert(),Ne.viewport.set(Le.x,Le.y,Le.width,Le.height),R===0&&(N.matrix.copy(Ne.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),xe===!0&&N.cameras.push(Ne)}let pe=a.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let R=d.getDepthInformation(le[0]);R&&R.isValid&&R.texture&&m.init(R,a.renderState)}if(pe&&pe.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let R=0;R<le.length;R++){let Ye=le[R].camera;if(Ye){let Le=u[Ye];Le||(Le=new _r,u[Ye]=Le);let Ne=d.getCameraImage(Ye);Le.sourceTexture=Ne}}}}for(let le=0;le<T.length;le++){let xe=v[le],pe=T[le];xe!==null&&pe!==void 0&&pe.update(xe,Y,l||s)}G&&G(H,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),g=null}let ne=new Su;ne.setAnimationLoop(ee),this.setAnimationLoop=function(H){G=H},this.dispose=function(){}}},Yi=new vn,ly=new ot;function hy(i,e){function t(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function n(m,u){u.color.getRGB(m.fogColor.value,El(i)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function a(m,u,y,S,b){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(m,u):u.isMeshToonMaterial?(r(m,u),d(m,u)):u.isMeshPhongMaterial?(r(m,u),h(m,u)):u.isMeshStandardMaterial?(r(m,u),f(m,u),u.isMeshPhysicalMaterial&&p(m,u,b)):u.isMeshMatcapMaterial?(r(m,u),g(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),x(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(s(m,u),u.isLineDashedMaterial&&o(m,u)):u.isPointsMaterial?c(m,u,y,S):u.isSpriteMaterial?l(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,t(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===Yt&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,t(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===Yt&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,t(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,t(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);let y=e.get(u),S=y.envMap,b=y.envMapRotation;S&&(m.envMap.value=S,Yi.copy(b),Yi.x*=-1,Yi.y*=-1,Yi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Yi.y*=-1,Yi.z*=-1),m.envMapRotation.value.setFromMatrix4(ly.makeRotationFromEuler(Yi)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,m.aoMapTransform))}function s(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform))}function o(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function c(m,u,y,S){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*y,m.scale.value=S*.5,u.map&&(m.map.value=u.map,t(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function l(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function d(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function f(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function p(m,u,y){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Yt&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,u){u.matcap&&(m.matcap.value=u.matcap)}function x(m,u){let y=e.get(u).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:a}}function dy(i,e,t,n){let a={},r={},s=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,S){let b=S.program;n.uniformBlockBinding(y,b)}function l(y,S){let b=a[y.id];b===void 0&&(g(y),b=h(y),a[y.id]=b,y.addEventListener("dispose",m));let T=S.program;n.updateUBOMapping(y,T);let v=e.render.frame;r[y.id]!==v&&(f(y),r[y.id]=v)}function h(y){let S=d();y.__bindingPointIndex=S;let b=i.createBuffer(),T=y.__size,v=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,T,v),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,b),b}function d(){for(let y=0;y<o;y++)if(s.indexOf(y)===-1)return s.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let S=a[y.id],b=y.uniforms,T=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let v=0,A=b.length;v<A;v++){let P=Array.isArray(b[v])?b[v]:[b[v]];for(let _=0,w=P.length;_<w;_++){let I=P[_];if(p(I,v,_,T)===!0){let N=I.__offset,L=Array.isArray(I.value)?I.value:[I.value],z=0;for(let O=0;O<L.length;O++){let D=L[O],$=x(D);typeof D=="number"||typeof D=="boolean"?(I.__data[0]=D,i.bufferSubData(i.UNIFORM_BUFFER,N+z,I.__data)):D.isMatrix3?(I.__data[0]=D.elements[0],I.__data[1]=D.elements[1],I.__data[2]=D.elements[2],I.__data[3]=0,I.__data[4]=D.elements[3],I.__data[5]=D.elements[4],I.__data[6]=D.elements[5],I.__data[7]=0,I.__data[8]=D.elements[6],I.__data[9]=D.elements[7],I.__data[10]=D.elements[8],I.__data[11]=0):(D.toArray(I.__data,z),z+=$.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(y,S,b,T){let v=y.value,A=S+"_"+b;if(T[A]===void 0)return typeof v=="number"||typeof v=="boolean"?T[A]=v:T[A]=v.clone(),!0;{let P=T[A];if(typeof v=="number"||typeof v=="boolean"){if(P!==v)return T[A]=v,!0}else if(P.equals(v)===!1)return P.copy(v),!0}return!1}function g(y){let S=y.uniforms,b=0,T=16;for(let A=0,P=S.length;A<P;A++){let _=Array.isArray(S[A])?S[A]:[S[A]];for(let w=0,I=_.length;w<I;w++){let N=_[w],L=Array.isArray(N.value)?N.value:[N.value];for(let z=0,O=L.length;z<O;z++){let D=L[z],$=x(D),U=b%T,j=U%$.boundary,X=U+j;b+=j,X!==0&&T-X<$.storage&&(b+=T-X),N.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=b,b+=$.storage}}}let v=b%T;return v>0&&(b+=T-v),y.__size=b,y.__cache={},this}function x(y){let S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=48,S.storage=48):y.isMatrix4?(S.boundary=64,S.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),S}function m(y){let S=y.target;S.removeEventListener("dispose",m);let b=s.indexOf(S.__bindingPointIndex);s.splice(b,1),i.deleteBuffer(a[S.id]),delete a[S.id],delete r[S.id]}function u(){for(let y in a)i.deleteBuffer(a[y]);s=[],a={},r={}}return{bind:c,update:l,dispose:u}}var Vo=class{constructor(e={}){let{canvas:t=Zd(),context:n=null,depth:a=!0,stencil:r=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=s;let g=new Uint32Array(4),x=new Int32Array(4),m=null,u=null,y=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,T=!1;this._outputColorSpace=At;let v=0,A=0,P=null,_=-1,w=null,I=new _t,N=new _t,L=null,z=new Xe(0),O=0,D=t.width,$=t.height,U=1,j=null,X=null,te=new _t(0,0,D,$),fe=new _t(0,0,D,$),G=!1,ee=new Ra,ne=!1,H=!1,Y=new ot,le=new W,xe=new _t,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Oe=!1;function Ie(){return P===null?U:1}let R=n;function Ye(E,F){return t.getContext(E,F)}try{let E={alpha:!0,depth:a,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ue,!1),t.addEventListener("webglcontextrestored",we,!1),t.addEventListener("webglcontextcreationerror",se,!1),R===null){let F="webgl2";if(R=Ye(F,E),R===null)throw Ye(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Le,Ne,Me,lt,Se,De,ht,at,C,M,V,K,ie,Z,ve,re,Te,Ce,oe,ye,Be,Re,ge,We;function k(){Le=new Ib(R),Le.init(),Re=new sy(R,Le),Ne=new Mb(R,Le,e,Re),Me=new ay(R,Le),Ne.reversedDepthBuffer&&f&&Me.buffers.depth.setReversed(!0),lt=new Pb(R),Se=new j0,De=new ry(R,Le,Me,Se,Ne,Re,lt),ht=new Sb(b),at=new Cb(b),C=new Op(R),ge=new vb(R,C),M=new Rb(R,C,lt,ge),V=new kb(R,M,C,lt),oe=new Nb(R,Ne,De),re=new wb(Se),K=new W0(b,ht,at,Le,Ne,ge,re),ie=new hy(b,Se),Z=new q0,ve=new Q0(Le),Ce=new xb(b,ht,at,Me,V,p,c),Te=new ny(b,V,Ne),We=new dy(R,lt,Ne,Me),ye=new _b(R,Le,lt),Be=new Ub(R,Le,lt),lt.programs=K.programs,b.capabilities=Ne,b.extensions=Le,b.properties=Se,b.renderLists=Z,b.shadowMap=Te,b.state=Me,b.info=lt}k();let he=new Gl(b,R);this.xr=he,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let E=Le.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Le.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(E){E!==void 0&&(U=E,this.setSize(D,$,!1))},this.getSize=function(E){return E.set(D,$)},this.setSize=function(E,F,q=!0){if(he.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=E,$=F,t.width=Math.floor(E*U),t.height=Math.floor(F*U),q===!0&&(t.style.width=E+"px",t.style.height=F+"px"),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(D*U,$*U).floor()},this.setDrawingBufferSize=function(E,F,q){D=E,$=F,U=q,t.width=Math.floor(E*q),t.height=Math.floor(F*q),this.setViewport(0,0,E,F)},this.getCurrentViewport=function(E){return E.copy(I)},this.getViewport=function(E){return E.copy(te)},this.setViewport=function(E,F,q,J){E.isVector4?te.set(E.x,E.y,E.z,E.w):te.set(E,F,q,J),Me.viewport(I.copy(te).multiplyScalar(U).round())},this.getScissor=function(E){return E.copy(fe)},this.setScissor=function(E,F,q,J){E.isVector4?fe.set(E.x,E.y,E.z,E.w):fe.set(E,F,q,J),Me.scissor(N.copy(fe).multiplyScalar(U).round())},this.getScissorTest=function(){return G},this.setScissorTest=function(E){Me.setScissorTest(G=E)},this.setOpaqueSort=function(E){j=E},this.setTransparentSort=function(E){X=E},this.getClearColor=function(E){return E.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor(...arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha(...arguments)},this.clear=function(E=!0,F=!0,q=!0){let J=0;if(E){let B=!1;if(P!==null){let ce=P.texture.format;B=ce===co||ce===oo||ce===so}if(B){let ce=P.texture.type,be=ce===Mn||ce===Si||ce===La||ce===Fa||ce===ao||ce===ro,Ee=Ce.getClearColor(),_e=Ce.getClearAlpha(),Fe=Ee.r,ze=Ee.g,Pe=Ee.b;be?(g[0]=Fe,g[1]=ze,g[2]=Pe,g[3]=_e,R.clearBufferuiv(R.COLOR,0,g)):(x[0]=Fe,x[1]=ze,x[2]=Pe,x[3]=_e,R.clearBufferiv(R.COLOR,0,x))}else J|=R.COLOR_BUFFER_BIT}F&&(J|=R.DEPTH_BUFFER_BIT),q&&(J|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",se,!1),Ce.dispose(),Z.dispose(),ve.dispose(),Se.dispose(),ht.dispose(),at.dispose(),V.dispose(),ge.dispose(),We.dispose(),K.dispose(),he.dispose(),he.removeEventListener("sessionstart",Tn),he.removeEventListener("sessionend",dh),Ei.stop()};function ue(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function we(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let E=lt.autoReset,F=Te.enabled,q=Te.autoUpdate,J=Te.needsUpdate,B=Te.type;k(),lt.autoReset=E,Te.enabled=F,Te.autoUpdate=q,Te.needsUpdate=J,Te.type=B}function se(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Q(E){let F=E.target;F.removeEventListener("dispose",Q),Ae(F)}function Ae(E){He(E),Se.remove(E)}function He(E){let F=Se.get(E).programs;F!==void 0&&(F.forEach(function(q){K.releaseProgram(q)}),E.isShaderMaterial&&K.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,q,J,B,ce){F===null&&(F=pe);let be=B.isMesh&&B.matrixWorld.determinant()<0,Ee=Lf(E,F,q,J,B);Me.setMaterial(J,be);let _e=q.index,Fe=1;if(J.wireframe===!0){if(_e=M.getWireframeAttribute(q),_e===void 0)return;Fe=2}let ze=q.drawRange,Pe=q.attributes.position,Je=ze.start*Fe,ct=(ze.start+ze.count)*Fe;ce!==null&&(Je=Math.max(Je,ce.start*Fe),ct=Math.min(ct,(ce.start+ce.count)*Fe)),_e!==null?(Je=Math.max(Je,0),ct=Math.min(ct,_e.count)):Pe!=null&&(Je=Math.max(Je,0),ct=Math.min(ct,Pe.count));let Mt=ct-Je;if(Mt<0||Mt===1/0)return;ge.setup(B,J,Ee,q,_e);let gt,dt=ye;if(_e!==null&&(gt=C.get(_e),dt=Be,dt.setIndex(gt)),B.isMesh)J.wireframe===!0?(Me.setLineWidth(J.wireframeLinewidth*Ie()),dt.setMode(R.LINES)):dt.setMode(R.TRIANGLES);else if(B.isLine){let ke=J.linewidth;ke===void 0&&(ke=1),Me.setLineWidth(ke*Ie()),B.isLineSegments?dt.setMode(R.LINES):B.isLineLoop?dt.setMode(R.LINE_LOOP):dt.setMode(R.LINE_STRIP)}else B.isPoints?dt.setMode(R.POINTS):B.isSprite&&dt.setMode(R.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Sa("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),dt.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Le.get("WEBGL_multi_draw"))dt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let ke=B._multiDrawStarts,xt=B._multiDrawCounts,Qe=B._multiDrawCount,nn=_e?C.get(_e).bytesPerElement:1,ia=Se.get(J).currentProgram.getUniforms();for(let an=0;an<Qe;an++)ia.setValue(R,"_gl_DrawID",an),dt.render(ke[an]/nn,xt[an])}else if(B.isInstancedMesh)dt.renderInstances(Je,Mt,B.count);else if(q.isInstancedBufferGeometry){let ke=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,xt=Math.min(q.instanceCount,ke);dt.renderInstances(Je,Mt,xt)}else dt.render(Je,Mt)};function mt(E,F,q){E.transparent===!0&&E.side===Gt&&E.forceSinglePass===!1?(E.side=Yt,E.needsUpdate=!0,Jr(E,F,q),E.side=Yn,E.needsUpdate=!0,Jr(E,F,q),E.side=Gt):Jr(E,F,q)}this.compile=function(E,F,q=null){q===null&&(q=E),u=ve.get(q),u.init(F),S.push(u),q.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(u.pushLight(B),B.castShadow&&u.pushShadow(B))}),E!==q&&E.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(u.pushLight(B),B.castShadow&&u.pushShadow(B))}),u.setupLights();let J=new Set;return E.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let ce=B.material;if(ce)if(Array.isArray(ce))for(let be=0;be<ce.length;be++){let Ee=ce[be];mt(Ee,q,B),J.add(Ee)}else mt(ce,q,B),J.add(ce)}),u=S.pop(),J},this.compileAsync=function(E,F,q=null){let J=this.compile(E,F,q);return new Promise(B=>{function ce(){if(J.forEach(function(be){Se.get(be).currentProgram.isReady()&&J.delete(be)}),J.size===0){B(E);return}setTimeout(ce,10)}Le.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let it=null;function Fn(E){it&&it(E)}function Tn(){Ei.stop()}function dh(){Ei.start()}let Ei=new Su;Ei.setAnimationLoop(Fn),typeof self<"u"&&Ei.setContext(self),this.setAnimationLoop=function(E){it=E,he.setAnimationLoop(E),E===null?Ei.stop():Ei.start()},he.addEventListener("sessionstart",Tn),he.addEventListener("sessionend",dh),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(he.cameraAutoUpdate===!0&&he.updateCamera(F),F=he.getCamera()),E.isScene===!0&&E.onBeforeRender(b,E,F,P),u=ve.get(E,S.length),u.init(F),S.push(u),Y.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),ee.setFromProjectionMatrix(Y,xn,F.reversedDepth),H=this.localClippingEnabled,ne=re.init(this.clippingPlanes,H),m=Z.get(E,y.length),m.init(),y.push(m),he.enabled===!0&&he.isPresenting===!0){let ce=b.xr.getDepthSensingMesh();ce!==null&&sc(ce,F,-1/0,b.sortObjects)}sc(E,F,0,b.sortObjects),m.finish(),b.sortObjects===!0&&m.sort(j,X),Oe=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,Oe&&Ce.addToRenderList(m,E),this.info.render.frame++,ne===!0&&re.beginShadows();let q=u.state.shadowsArray;Te.render(q,E,F),ne===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=m.opaque,B=m.transmissive;if(u.setupLights(),F.isArrayCamera){let ce=F.cameras;if(B.length>0)for(let be=0,Ee=ce.length;be<Ee;be++){let _e=ce[be];fh(J,B,E,_e)}Oe&&Ce.render(E);for(let be=0,Ee=ce.length;be<Ee;be++){let _e=ce[be];uh(m,E,_e,_e.viewport)}}else B.length>0&&fh(J,B,E,F),Oe&&Ce.render(E),uh(m,E,F);P!==null&&A===0&&(De.updateMultisampleRenderTarget(P),De.updateRenderTargetMipmap(P)),E.isScene===!0&&E.onAfterRender(b,E,F),ge.resetDefaultState(),_=-1,w=null,S.pop(),S.length>0?(u=S[S.length-1],ne===!0&&re.setGlobalState(b.clippingPlanes,u.state.camera)):u=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function sc(E,F,q,J){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)u.pushLight(E),E.castShadow&&u.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||ee.intersectsSprite(E)){J&&xe.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Y);let be=V.update(E),Ee=E.material;Ee.visible&&m.push(E,be,Ee,q,xe.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||ee.intersectsObject(E))){let be=V.update(E),Ee=E.material;if(J&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),xe.copy(E.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),xe.copy(be.boundingSphere.center)),xe.applyMatrix4(E.matrixWorld).applyMatrix4(Y)),Array.isArray(Ee)){let _e=be.groups;for(let Fe=0,ze=_e.length;Fe<ze;Fe++){let Pe=_e[Fe],Je=Ee[Pe.materialIndex];Je&&Je.visible&&m.push(E,be,Je,q,xe.z,Pe)}}else Ee.visible&&m.push(E,be,Ee,q,xe.z,null)}}let ce=E.children;for(let be=0,Ee=ce.length;be<Ee;be++)sc(ce[be],F,q,J)}function uh(E,F,q,J){let B=E.opaque,ce=E.transmissive,be=E.transparent;u.setupLightsView(q),ne===!0&&re.setGlobalState(b.clippingPlanes,q),J&&Me.viewport(I.copy(J)),B.length>0&&Yr(B,F,q),ce.length>0&&Yr(ce,F,q),be.length>0&&Yr(be,F,q),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function fh(E,F,q,J){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[J.id]===void 0&&(u.state.transmissionRenderTarget[J.id]=new In(1,1,{generateMipmaps:!0,type:Le.has("EXT_color_buffer_half_float")||Le.has("EXT_color_buffer_float")?Da:Mn,minFilter:Pn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$e.workingColorSpace}));let ce=u.state.transmissionRenderTarget[J.id],be=J.viewport||I;ce.setSize(be.z*b.transmissionResolutionScale,be.w*b.transmissionResolutionScale);let Ee=b.getRenderTarget(),_e=b.getActiveCubeFace(),Fe=b.getActiveMipmapLevel();b.setRenderTarget(ce),b.getClearColor(z),O=b.getClearAlpha(),O<1&&b.setClearColor(16777215,.5),b.clear(),Oe&&Ce.render(q);let ze=b.toneMapping;b.toneMapping=ti;let Pe=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),u.setupLightsView(J),ne===!0&&re.setGlobalState(b.clippingPlanes,J),Yr(E,q,J),De.updateMultisampleRenderTarget(ce),De.updateRenderTargetMipmap(ce),Le.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let ct=0,Mt=F.length;ct<Mt;ct++){let gt=F[ct],dt=gt.object,ke=gt.geometry,xt=gt.material,Qe=gt.group;if(xt.side===Gt&&dt.layers.test(J.layers)){let nn=xt.side;xt.side=Yt,xt.needsUpdate=!0,ph(dt,q,J,ke,xt,Qe),xt.side=nn,xt.needsUpdate=!0,Je=!0}}Je===!0&&(De.updateMultisampleRenderTarget(ce),De.updateRenderTargetMipmap(ce))}b.setRenderTarget(Ee,_e,Fe),b.setClearColor(z,O),Pe!==void 0&&(J.viewport=Pe),b.toneMapping=ze}function Yr(E,F,q){let J=F.isScene===!0?F.overrideMaterial:null;for(let B=0,ce=E.length;B<ce;B++){let be=E[B],Ee=be.object,_e=be.geometry,Fe=be.group,ze=be.material;ze.allowOverride===!0&&J!==null&&(ze=J),Ee.layers.test(q.layers)&&ph(Ee,F,q,_e,ze,Fe)}}function ph(E,F,q,J,B,ce){E.onBeforeRender(b,F,q,J,B,ce),E.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),B.onBeforeRender(b,F,q,J,E,ce),B.transparent===!0&&B.side===Gt&&B.forceSinglePass===!1?(B.side=Yt,B.needsUpdate=!0,b.renderBufferDirect(q,F,J,B,E,ce),B.side=Yn,B.needsUpdate=!0,b.renderBufferDirect(q,F,J,B,E,ce),B.side=Gt):b.renderBufferDirect(q,F,J,B,E,ce),E.onAfterRender(b,F,q,J,B,ce)}function Jr(E,F,q){F.isScene!==!0&&(F=pe);let J=Se.get(E),B=u.state.lights,ce=u.state.shadowsArray,be=B.state.version,Ee=K.getParameters(E,B.state,ce,F,q),_e=K.getProgramCacheKey(Ee),Fe=J.programs;J.environment=E.isMeshStandardMaterial?F.environment:null,J.fog=F.fog,J.envMap=(E.isMeshStandardMaterial?at:ht).get(E.envMap||J.environment),J.envMapRotation=J.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,Fe===void 0&&(E.addEventListener("dispose",Q),Fe=new Map,J.programs=Fe);let ze=Fe.get(_e);if(ze!==void 0){if(J.currentProgram===ze&&J.lightsStateVersion===be)return gh(E,Ee),ze}else Ee.uniforms=K.getUniforms(E),E.onBeforeCompile(Ee,b),ze=K.acquireProgram(Ee,_e),Fe.set(_e,ze),J.uniforms=Ee.uniforms;let Pe=J.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Pe.clippingPlanes=re.uniform),gh(E,Ee),J.needsLights=Ff(E),J.lightsStateVersion=be,J.needsLights&&(Pe.ambientLightColor.value=B.state.ambient,Pe.lightProbe.value=B.state.probe,Pe.directionalLights.value=B.state.directional,Pe.directionalLightShadows.value=B.state.directionalShadow,Pe.spotLights.value=B.state.spot,Pe.spotLightShadows.value=B.state.spotShadow,Pe.rectAreaLights.value=B.state.rectArea,Pe.ltc_1.value=B.state.rectAreaLTC1,Pe.ltc_2.value=B.state.rectAreaLTC2,Pe.pointLights.value=B.state.point,Pe.pointLightShadows.value=B.state.pointShadow,Pe.hemisphereLights.value=B.state.hemi,Pe.directionalShadowMap.value=B.state.directionalShadowMap,Pe.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Pe.spotShadowMap.value=B.state.spotShadowMap,Pe.spotLightMatrix.value=B.state.spotLightMatrix,Pe.spotLightMap.value=B.state.spotLightMap,Pe.pointShadowMap.value=B.state.pointShadowMap,Pe.pointShadowMatrix.value=B.state.pointShadowMatrix),J.currentProgram=ze,J.uniformsList=null,ze}function mh(E){if(E.uniformsList===null){let F=E.currentProgram.getUniforms();E.uniformsList=Ha.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function gh(E,F){let q=Se.get(E);q.outputColorSpace=F.outputColorSpace,q.batching=F.batching,q.batchingColor=F.batchingColor,q.instancing=F.instancing,q.instancingColor=F.instancingColor,q.instancingMorph=F.instancingMorph,q.skinning=F.skinning,q.morphTargets=F.morphTargets,q.morphNormals=F.morphNormals,q.morphColors=F.morphColors,q.morphTargetsCount=F.morphTargetsCount,q.numClippingPlanes=F.numClippingPlanes,q.numIntersection=F.numClipIntersection,q.vertexAlphas=F.vertexAlphas,q.vertexTangents=F.vertexTangents,q.toneMapping=F.toneMapping}function Lf(E,F,q,J,B){F.isScene!==!0&&(F=pe),De.resetTextureUnits();let ce=F.fog,be=J.isMeshStandardMaterial?F.environment:null,Ee=P===null?b.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Vi,_e=(J.isMeshStandardMaterial?at:ht).get(J.envMap||be),Fe=J.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,ze=!!q.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Pe=!!q.morphAttributes.position,Je=!!q.morphAttributes.normal,ct=!!q.morphAttributes.color,Mt=ti;J.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Mt=b.toneMapping);let gt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,dt=gt!==void 0?gt.length:0,ke=Se.get(J),xt=u.state.lights;if(ne===!0&&(H===!0||E!==w)){let jt=E===w&&J.id===_;re.setState(J,E,jt)}let Qe=!1;J.version===ke.__version?(ke.needsLights&&ke.lightsStateVersion!==xt.state.version||ke.outputColorSpace!==Ee||B.isBatchedMesh&&ke.batching===!1||!B.isBatchedMesh&&ke.batching===!0||B.isBatchedMesh&&ke.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&ke.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&ke.instancing===!1||!B.isInstancedMesh&&ke.instancing===!0||B.isSkinnedMesh&&ke.skinning===!1||!B.isSkinnedMesh&&ke.skinning===!0||B.isInstancedMesh&&ke.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&ke.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&ke.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&ke.instancingMorph===!1&&B.morphTexture!==null||ke.envMap!==_e||J.fog===!0&&ke.fog!==ce||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==re.numPlanes||ke.numIntersection!==re.numIntersection)||ke.vertexAlphas!==Fe||ke.vertexTangents!==ze||ke.morphTargets!==Pe||ke.morphNormals!==Je||ke.morphColors!==ct||ke.toneMapping!==Mt||ke.morphTargetsCount!==dt)&&(Qe=!0):(Qe=!0,ke.__version=J.version);let nn=ke.currentProgram;Qe===!0&&(nn=Jr(J,F,B));let ia=!1,an=!1,Ja=!1,vt=nn.getUniforms(),hn=ke.uniforms;if(Me.useProgram(nn.program)&&(ia=!0,an=!0,Ja=!0),J.id!==_&&(_=J.id,an=!0),ia||w!==E){Me.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),vt.setValue(R,"projectionMatrix",E.projectionMatrix),vt.setValue(R,"viewMatrix",E.matrixWorldInverse);let Zt=vt.map.cameraPosition;Zt!==void 0&&Zt.setValue(R,le.setFromMatrixPosition(E.matrixWorld)),Ne.logarithmicDepthBuffer&&vt.setValue(R,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&vt.setValue(R,"isOrthographic",E.isOrthographicCamera===!0),w!==E&&(w=E,an=!0,Ja=!0)}if(B.isSkinnedMesh){vt.setOptional(R,B,"bindMatrix"),vt.setOptional(R,B,"bindMatrixInverse");let jt=B.skeleton;jt&&(jt.boneTexture===null&&jt.computeBoneTexture(),vt.setValue(R,"boneTexture",jt.boneTexture,De))}B.isBatchedMesh&&(vt.setOptional(R,B,"batchingTexture"),vt.setValue(R,"batchingTexture",B._matricesTexture,De),vt.setOptional(R,B,"batchingIdTexture"),vt.setValue(R,"batchingIdTexture",B._indirectTexture,De),vt.setOptional(R,B,"batchingColorTexture"),B._colorsTexture!==null&&vt.setValue(R,"batchingColorTexture",B._colorsTexture,De));let dn=q.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&oe.update(B,q,nn),(an||ke.receiveShadow!==B.receiveShadow)&&(ke.receiveShadow=B.receiveShadow,vt.setValue(R,"receiveShadow",B.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(hn.envMap.value=_e,hn.flipEnvMap.value=_e.isCubeTexture&&_e.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&F.environment!==null&&(hn.envMapIntensity.value=F.environmentIntensity),an&&(vt.setValue(R,"toneMappingExposure",b.toneMappingExposure),ke.needsLights&&Df(hn,Ja),ce&&J.fog===!0&&ie.refreshFogUniforms(hn,ce),ie.refreshMaterialUniforms(hn,J,U,$,u.state.transmissionRenderTarget[E.id]),Ha.upload(R,mh(ke),hn,De)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Ha.upload(R,mh(ke),hn,De),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&vt.setValue(R,"center",B.center),vt.setValue(R,"modelViewMatrix",B.modelViewMatrix),vt.setValue(R,"normalMatrix",B.normalMatrix),vt.setValue(R,"modelMatrix",B.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let jt=J.uniformsGroups;for(let Zt=0,oc=jt.length;Zt<oc;Zt++){let Ai=jt[Zt];We.update(Ai,nn),We.bind(Ai,nn)}}return nn}function Df(E,F){E.ambientLightColor.needsUpdate=F,E.lightProbe.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function Ff(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return v},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(E,F,q){let J=Se.get(E);J.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Se.get(E.texture).__webglTexture=F,Se.get(E.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:q,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,F){let q=Se.get(E);q.__webglFramebuffer=F,q.__useDefaultFramebuffer=F===void 0};let Of=R.createFramebuffer();this.setRenderTarget=function(E,F=0,q=0){P=E,v=F,A=q;let J=!0,B=null,ce=!1,be=!1;if(E){let _e=Se.get(E);if(_e.__useDefaultFramebuffer!==void 0)Me.bindFramebuffer(R.FRAMEBUFFER,null),J=!1;else if(_e.__webglFramebuffer===void 0)De.setupRenderTarget(E);else if(_e.__hasExternalTextures)De.rebindTextures(E,Se.get(E.texture).__webglTexture,Se.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Pe=E.depthTexture;if(_e.__boundDepthTexture!==Pe){if(Pe!==null&&Se.has(Pe)&&(E.width!==Pe.image.width||E.height!==Pe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");De.setupDepthRenderbuffer(E)}}let Fe=E.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(be=!0);let ze=Se.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(ze[F])?B=ze[F][q]:B=ze[F],ce=!0):E.samples>0&&De.useMultisampledRTT(E)===!1?B=Se.get(E).__webglMultisampledFramebuffer:Array.isArray(ze)?B=ze[q]:B=ze,I.copy(E.viewport),N.copy(E.scissor),L=E.scissorTest}else I.copy(te).multiplyScalar(U).floor(),N.copy(fe).multiplyScalar(U).floor(),L=G;if(q!==0&&(B=Of),Me.bindFramebuffer(R.FRAMEBUFFER,B)&&J&&Me.drawBuffers(E,B),Me.viewport(I),Me.scissor(N),Me.setScissorTest(L),ce){let _e=Se.get(E.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+F,_e.__webglTexture,q)}else if(be){let _e=F;for(let Fe=0;Fe<E.textures.length;Fe++){let ze=Se.get(E.textures[Fe]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+Fe,ze.__webglTexture,q,_e)}}else if(E!==null&&q!==0){let _e=Se.get(E.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,_e.__webglTexture,q)}_=-1},this.readRenderTargetPixels=function(E,F,q,J,B,ce,be,Ee=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=Se.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&be!==void 0&&(_e=_e[be]),_e){Me.bindFramebuffer(R.FRAMEBUFFER,_e);try{let Fe=E.textures[Ee],ze=Fe.format,Pe=Fe.type;if(!Ne.textureFormatReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ne.textureTypeReadable(Pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-J&&q>=0&&q<=E.height-B&&(E.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Ee),R.readPixels(F,q,J,B,Re.convert(ze),Re.convert(Pe),ce))}finally{let Fe=P!==null?Se.get(P).__webglFramebuffer:null;Me.bindFramebuffer(R.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(E,F,q,J,B,ce,be,Ee=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=Se.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&be!==void 0&&(_e=_e[be]),_e)if(F>=0&&F<=E.width-J&&q>=0&&q<=E.height-B){Me.bindFramebuffer(R.FRAMEBUFFER,_e);let Fe=E.textures[Ee],ze=Fe.format,Pe=Fe.type;if(!Ne.textureFormatReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ne.textureTypeReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Je=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Je),R.bufferData(R.PIXEL_PACK_BUFFER,ce.byteLength,R.STREAM_READ),E.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Ee),R.readPixels(F,q,J,B,Re.convert(ze),Re.convert(Pe),0);let ct=P!==null?Se.get(P).__webglFramebuffer:null;Me.bindFramebuffer(R.FRAMEBUFFER,ct);let Mt=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Kd(R,Mt,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Je),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,ce),R.deleteBuffer(Je),R.deleteSync(Mt),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,F=null,q=0){let J=Math.pow(2,-q),B=Math.floor(E.image.width*J),ce=Math.floor(E.image.height*J),be=F!==null?F.x:0,Ee=F!==null?F.y:0;De.setTexture2D(E,0),R.copyTexSubImage2D(R.TEXTURE_2D,q,0,0,be,Ee,B,ce),Me.unbindTexture()};let Bf=R.createFramebuffer(),zf=R.createFramebuffer();this.copyTextureToTexture=function(E,F,q=null,J=null,B=0,ce=null){ce===null&&(B!==0?(Sa("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ce=B,B=0):ce=0);let be,Ee,_e,Fe,ze,Pe,Je,ct,Mt,gt=E.isCompressedTexture?E.mipmaps[ce]:E.image;if(q!==null)be=q.max.x-q.min.x,Ee=q.max.y-q.min.y,_e=q.isBox3?q.max.z-q.min.z:1,Fe=q.min.x,ze=q.min.y,Pe=q.isBox3?q.min.z:0;else{let dn=Math.pow(2,-B);be=Math.floor(gt.width*dn),Ee=Math.floor(gt.height*dn),E.isDataArrayTexture?_e=gt.depth:E.isData3DTexture?_e=Math.floor(gt.depth*dn):_e=1,Fe=0,ze=0,Pe=0}J!==null?(Je=J.x,ct=J.y,Mt=J.z):(Je=0,ct=0,Mt=0);let dt=Re.convert(F.format),ke=Re.convert(F.type),xt;F.isData3DTexture?(De.setTexture3D(F,0),xt=R.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(De.setTexture2DArray(F,0),xt=R.TEXTURE_2D_ARRAY):(De.setTexture2D(F,0),xt=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,F.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,F.unpackAlignment);let Qe=R.getParameter(R.UNPACK_ROW_LENGTH),nn=R.getParameter(R.UNPACK_IMAGE_HEIGHT),ia=R.getParameter(R.UNPACK_SKIP_PIXELS),an=R.getParameter(R.UNPACK_SKIP_ROWS),Ja=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,gt.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,gt.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Fe),R.pixelStorei(R.UNPACK_SKIP_ROWS,ze),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Pe);let vt=E.isDataArrayTexture||E.isData3DTexture,hn=F.isDataArrayTexture||F.isData3DTexture;if(E.isDepthTexture){let dn=Se.get(E),jt=Se.get(F),Zt=Se.get(dn.__renderTarget),oc=Se.get(jt.__renderTarget);Me.bindFramebuffer(R.READ_FRAMEBUFFER,Zt.__webglFramebuffer),Me.bindFramebuffer(R.DRAW_FRAMEBUFFER,oc.__webglFramebuffer);for(let Ai=0;Ai<_e;Ai++)vt&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Se.get(E).__webglTexture,B,Pe+Ai),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Se.get(F).__webglTexture,ce,Mt+Ai)),R.blitFramebuffer(Fe,ze,be,Ee,Je,ct,be,Ee,R.DEPTH_BUFFER_BIT,R.NEAREST);Me.bindFramebuffer(R.READ_FRAMEBUFFER,null),Me.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(B!==0||E.isRenderTargetTexture||Se.has(E)){let dn=Se.get(E),jt=Se.get(F);Me.bindFramebuffer(R.READ_FRAMEBUFFER,Bf),Me.bindFramebuffer(R.DRAW_FRAMEBUFFER,zf);for(let Zt=0;Zt<_e;Zt++)vt?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,dn.__webglTexture,B,Pe+Zt):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,dn.__webglTexture,B),hn?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,jt.__webglTexture,ce,Mt+Zt):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,jt.__webglTexture,ce),B!==0?R.blitFramebuffer(Fe,ze,be,Ee,Je,ct,be,Ee,R.COLOR_BUFFER_BIT,R.NEAREST):hn?R.copyTexSubImage3D(xt,ce,Je,ct,Mt+Zt,Fe,ze,be,Ee):R.copyTexSubImage2D(xt,ce,Je,ct,Fe,ze,be,Ee);Me.bindFramebuffer(R.READ_FRAMEBUFFER,null),Me.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else hn?E.isDataTexture||E.isData3DTexture?R.texSubImage3D(xt,ce,Je,ct,Mt,be,Ee,_e,dt,ke,gt.data):F.isCompressedArrayTexture?R.compressedTexSubImage3D(xt,ce,Je,ct,Mt,be,Ee,_e,dt,gt.data):R.texSubImage3D(xt,ce,Je,ct,Mt,be,Ee,_e,dt,ke,gt):E.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,ce,Je,ct,be,Ee,dt,ke,gt.data):E.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,ce,Je,ct,gt.width,gt.height,dt,gt.data):R.texSubImage2D(R.TEXTURE_2D,ce,Je,ct,be,Ee,dt,ke,gt);R.pixelStorei(R.UNPACK_ROW_LENGTH,Qe),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,nn),R.pixelStorei(R.UNPACK_SKIP_PIXELS,ia),R.pixelStorei(R.UNPACK_SKIP_ROWS,an),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Ja),ce===0&&F.generateMipmaps&&R.generateMipmap(xt),Me.unbindTexture()},this.initRenderTarget=function(E){Se.get(E).__webglFramebuffer===void 0&&De.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?De.setTextureCube(E,0):E.isData3DTexture?De.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?De.setTexture2DArray(E,0):De.setTexture2D(E,0),Me.unbindTexture()},this.resetState=function(){v=0,A=0,P=null,Me.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=$e._getDrawingBufferColorSpace(e),t.unpackColorSpace=$e._getUnpackColorSpace()}};var Ru=["honey","sky","leaf","rose","lemon","terra","orange","sea"],uy=i=>{let e=31;for(let t of i)e=Math.imul(e,31)+t.charCodeAt(0)>>>0;return e};function fy(i,e){return e.pot==="none"&&i.pack==="plants"?"grove":i.pack==="terrain"?"gems":["fgardentap","fmailbox","fdrinkingfountain","bench","artdropcloth"].includes(i.id)?"grove":i.pack==="plants"?"plants":["blockbed","nightstand","dresser","sewingquilt","sewingcushion","knitblanket"].includes(i.id)?"bedroom":["ffridge","fstove","diningtable"].includes(i.id)||i.category==="Pantry"?"kitchen":i.category==="Kitchen & bath"||i.id.startsWith("spharmacy")?"bathroom":i.category==="Housewares"?"laundry":i.id==="sworddisplay"||i.pack==="treasure"?"gallery":i.pack==="monsters"||i.category==="Toys"||i.id==="dshelves"?"display":i.category==="Ceramics"?"ceramics":i.category==="Knitting & sewing"?i.id.startsWith("sewing")?"sew":"knitting":["Art studio","Study","Model workshop"].includes(i.category)?"knitting":"lounge"}function ii(i,e){let t=i.items[e.id],n=fy(t,e),a=n==="grove"||n==="gems",r=!a&&Ri(t)<.61&&t.pack!=="plants"&&t.id!=="knitblanket",s=uy(e.key),o=a?"spring":Ru[s%Ru.length],c=r?.64:0;return{id:"view-"+n+"-"+o+"-"+(r?"desk":"room")+"-"+s%3,template:n,look:o,kind:a?"Outdoors":"Rooms",spot:!0,level:c,aspect:s%3,label:a?"Garden":r?"Display":"Room"}}var Uu=[["bedroom","honey"],["lounge","leaf"],["plants","terra"],["gems","spring"],["knitting","rose"],["kitchen","lemon"],["bathroom","sea"],["grove","spring"],["display","sky"],["laundry","sea"],["ceramics","terra"],["sew","rose"],["bedroom","sky",1],["lounge","leaf",1],["plants","honey",1],["gems","spring",1],["knitting","rose",1],["kitchen","lemon",1],["bathroom","sea",1],["grove","spring",1],["display","sky",1],["laundry","sea",1],["ceramics","terra",1],["gallery","sky",1],["kitchen","lemon",2],["display","leaf",2],["ceramics","terra",2],["knitting","rose",2],["gallery","sky"],["sew","rose",1]];function Pu(i){let[e,t,n]=Uu[i];return{id:"guide-"+i,template:e,look:t,kind:["grove","gems"].includes(e)?"Outdoors":"Rooms",spot:!!n,level:n===2?.64:0,aspect:1}}function Nu(i){let e=i.template||i.id;return i.level?e==="kitchen"?24:["ceramics","bathroom","laundry"].includes(e)?26:e==="display"||e==="gallery"?25:27:Math.max(0,Uu.findIndex(([t,,n])=>t===e&&!!i.spot==!!n))}function Ga(i,e=4/3,t=0){let n=i.template||i.id,a=i.kind==="Outdoors";if(i.spot){let r=i.level>0,s=r?1.33:a?1.07:1.16,o=(a?.22:n==="gallery"?.27:.39)+((i.aspect??1)-1)*.077,c=r?.265:a?.135:.198,l=r?4.37:a?5.32:5.7,h=r?3.27:a?4.14:4.05;return{yaw:o,pitch:c,x:0,y:s,span:Math.max(h,l/e,h+t*2),radius:r?6.8:7.6}}return{yaw:a?.25:n==="gallery"?.29:n==="bathroom"?.32:.39,pitch:n==="gems"?.208:a?.16:.167,x:a?0:-.15,y:n==="grove"?1.26:a?.93:1.44,radius:a?8.84:10.4,span:a?Math.max(n==="grove"?5.16:4.65,6.76/e,4.7+t*2.3):Math.max(5.86,8.57/e,5.59+t*3.65)}}function ku(i,e){let[t,n,a]=e.dims,r=Math.max(t,n,a,.001),s=i.level>0,o=t>n*1.5,c=n<.4*r,l=i.kind==="Outdoors",h=s?o?2.37:1.79:l?o?3.16:2.66:o?3.18:2.36,d=s?1.78:l?2.83:2.44;return{scale:Math.min(h/r,d/Math.max(n,.001)),z:c?.42:o?.3:.15,level:i.level+(l?0:.018)}}var ql={u:.9165,v:.2215},py={day:{sun:[3,2.78,2.42],up:[.6,.74,1.02],down:[.4,.4,.34],fog:[90,1100],most:.93,gain:1},sunset:{sun:[3.15,2.12,1.42],up:[.92,.7,.68],down:[.5,.36,.32],fog:[70,900],most:.95,gain:1},night:{sun:[.86,1.02,1.62],up:[.24,.31,.6],down:[.13,.15,.27],fog:[55,700],most:.94,gain:1}},my=i=>{let e=(ql.u-.5)*2*Math.PI+i,t=(.5-ql.v)*Math.PI*.74;return[Math.sin(e)*Math.cos(t),Math.sin(t),-Math.cos(e)*Math.cos(t)]},Lu=-Math.PI*.75-(ql.u-.5)*2*Math.PI,gy=`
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
`,by="vec4 hard(sampler2D m, vec2 t) { vec2 S = vec2(textureSize(m, 0)), p = t * S, a = dFdx(p), b = dFdy(p), w = max(abs(a) + abs(b), vec2(1e-5)), s = floor(p + .5); vec2 q = max(w.x, w.y) < 1. ? s + clamp((p - s) / w, -.5, .5) : p; return textureGrad(m, q / S, a / S, b / S); }",VM=Math.PI/180,Du=`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
`,yy=`out vec4 gl;
`,Qu=`float h2(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h2(i), h2(i + vec2(1., 0.)), f.x), mix(h2(i + vec2(0., 1.)), h2(i + 1.), f.x), f.y); }
`,Ki="out vec2 t; void main() { t = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2.; gl_Position = vec4(t * 2. - 1., .99999, 1.); }",Fu="in vec2 t; uniform mat4 inv; void main() { vec4 p = inv * vec4(t * 2. - 1., 1., 1.); vec3 q = normalize(p.xyz / p.w - eye); gl = vec4(srgb(mix(haze(q), skyAt(q), smoothstep(.0, .05, q.y))), 0.); }",Ou="layout(location=0) in vec3 pos; layout(location=1) in vec3 nor; layout(location=2) in vec4 cov; uniform mat4 cam; out vec3 w, n; out vec4 c; void main() { w = pos; n = nor; c = cov; gl_Position = cam * vec4(pos, 1.); }",Bu=`in vec3 w, n; in vec4 c; uniform sampler2D base, path, second, rock; uniform vec3 tint, snowCol, strataA, strataB; uniform float strata; ${Qu}
void main() {
  const float K = 10.24; float far = length(w - eye); vec2 px = floor(w.xz * 25.) / 25.; vec3 N = normalize(n);
  float e = (vn(px * 1.7) * .5 + vn(px * 5.3) * .3 + vn(px * 14.) * .2 - .5) * mix(1.1, .5, smoothstep(20., 120., far)), soft = .02 + far * .0016;
  vec2 t = w.xz / K, t2 = mat2(.8, .6, -.6, .8) * w.xz / (K * 5.3);
  #define SOIL(m) lin(hard(m, t).rgb) * mix(vec3(1.), lin(texture(m, t2).rgb) / max(lin(textureLod(m, t2, 9.).rgb), .004), smoothstep(8., 60., far) * .8)
  vec3 a = SOIL(base); if (c.y > .01) a = mix(a, SOIL(second), smoothstep(.5 - soft, .5 + soft, c.y + e)); if (c.x > .01) a = mix(a, SOIL(path), smoothstep(.5 - soft, .5 + soft, c.x + e));
  if (c.z > .01) { vec3 b = abs(N); vec2 q = b.x > b.z ? w.zy : w.xy; vec3 k = lin(texture(rock, q / vec2(K * 3.1, K * 2.1)).rgb) * .6 + lin(texture(rock, q / vec2(K * 14., K * 9.)).rgb) * .4; k *= .72 + .5 * vn(q * vec2(.11, .5)); if (strata > .5) { float y = w.y + vn(w.xz * .03) * 5., v = vn(vec2(y * .55, 3.)) * .6 + vn(vec2(y * 1.7, 9.)) * .4; k *= mix(strataA, strataB, smoothstep(.3, .7, v)); } a = mix(a, k, smoothstep(.5 - soft * 2., .5 + soft * 2., c.z + e * .7)); }
  if (c.w > .01) a = mix(a, snowCol, smoothstep(.5 - soft * 2., .5 + soft * 2., c.w + e * .8));
  a *= tint * (.86 + .28 * vn(w.xz * .045)); vec3 S = sunCol * max(0., dot(N, sunDir)) * shadow(w, N), L = around(N) + S; gl = vec4(film(air(a * L * .62, w)), share(L, S, w));
}`,zu="layout(location=0) in vec3 pos; uniform mat4 cam; out vec3 w; void main() { w = pos; gl_Position = cam * vec4(pos, 1.); }",Hu=`in vec3 w; uniform float time, lava; uniform vec3 deep; ${Qu}
void main() { vec3 v = normalize(w - eye); float d = length(w - eye); if (lava > .5) { vec2 p = floor(w.xz * 6.) / 6. * .55 + vec2(time * .02, 0.); p += vn(p * .7) * 1.3; vec2 i = floor(p), f = fract(p); float a = 9., b = 9.; for (int y = -1; y < 2; y++) for (int x = -1; x < 2; x++) { vec2 o = vec2(x, y), q = o + vec2(h2(i + o), h2(i + o + 57.)) - f; float r = dot(q, q); if (r < a) { b = a; a = r; } else if (r < b) b = r; } float k = sqrt(b) - sqrt(a), far = smoothstep(30., 130., d); vec3 hot = mix(vec3(2.6, 1.05, .16), vec3(1.7, .30, .03), smoothstep(.0, .3, k)), c = mix(hot, vec3(.10, .035, .025), smoothstep(.12, .5, k) * mix(1., .55, far)); gl = vec4(film(mix(c, haze(v), clamp(d / fogB * .7, 0., .8))), 0.); return; }
  float s = min(1., 26. / d); vec2 p = w.xz * .35 + time * vec2(.05, .03); vec3 n = normalize(vec3((vn(p * 2.) + vn(p * 5.1 + 7.) * .5 - .75) * .16 * s, 1., (vn(p * 2. + 31.) + vn(p * 5.1 + 13.) * .5 - .75) * .16 * s)); vec3 r = reflect(v, n); r.y = abs(r.y) + .015; r = normalize(r); float fr = .04 + .96 * pow(1. - max(0., dot(-v, n)), 5.); vec3 k = lin(textureLod(sky, skyUv(r), 2.).rgb); vec3 c = mix(deep * (upCol + sunCol * .3), k * .86, clamp(fr * .72 + .1, 0., 1.) * (.86 + .28 * vn(p * vec2(.35, 1.6)))); vec3 hv = normalize(sunDir - v); c += sunCol * pow(max(0., dot(n, hv)), 420.) * .5; gl = vec4(film(air(c, w)), 0.); }`,Lr=`layout(location=0) in vec3 pos; layout(location=1) in vec3 nor; layout(location=2) in vec2 uv; layout(location=3) in vec4 at; layout(location=4) in vec3 turnTone; uniform mat4 cam; out vec3 w, n; out vec2 t; out float k;
vec3 spin(vec3 v) { float c = turnTone.x, s = turnTone.y; return vec3(c * v.x + s * v.z, v.y, c * v.z - s * v.x); }
void main() { w = spin(pos) * at.w + at.xyz; n = spin(nor); t = uv; k = turnTone.z; gl_Position = cam * vec4(w, 1.); }`,jl=i=>`in vec3 w, n; in vec2 t; in float k; uniform sampler2D map; uniform float glow, soft; uniform vec2 leaf; void main() { vec4 c = soft > .5 ? texture(map, t) : hard(map, t); float far = length(w - eye); if (far < .45) discard; ${i?"if (c.a < mix(.5, .28, smoothstep(12., 60., far))) discard;":""} vec3 N = normalize(n);
  ${i?"float l = dot(N, sunDir); l = l < 0. ? -l * .28 : l; l = mix(l, .55, .35);":"if (!gl_FrontFacing) N = -N; float l = max(0., dot(N, sunDir));"} vec3 a = lin(c.rgb) * k${i?" * leaf.x":""}; vec3 S = sunCol * l * ${i?"mix(shadow(w, N), 1., leaf.y)":"shadow(w, N)"}, L = around(N) + S; float heat = a.r - a.b, hot = glow > 10. ? smoothstep(.62, .84, heat) : smoothstep(.34, .62, heat); if (glow > 5.) a = mix(mix(a, vec3(.030, .024, .022) + a * .16, smoothstep(.03, .16, heat)), a, hot); gl = vec4(film(air(a * L * .62 + a * (glow > 5. ? hot * 3.2 : 0.) + (glow < 5. ? a * a * glow : vec3(0.)), w)), share(L, S, w)); }`,Vu="in vec3 w, n; in vec2 t; in float k; uniform sampler2D map; out vec4 gl; void main() { if (texture(map, t).a < .5) discard; gl = vec4(1.); }",Gu="layout(location=0) in vec3 pos; layout(location=1) in vec3 nor; layout(location=2) in vec2 uv; uniform vec2 size; out vec2 t; out vec3 n; void main() { t = uv; n = nor; gl_Position = vec4(pos.x / size.x * 2., pos.y / size.y * 2. - 1., -pos.z / 50., 1.); }",Wu="in vec2 t; in vec3 n; uniform sampler2D map; out vec4 gl; void main() { vec4 c = texture(map, t); if (c.a < .4) discard; gl = vec4(c.rgb * (.82 + .25 * normalize(n).y), 1.); }",ju="layout(location=0) in vec2 pos; layout(location=3) in vec4 at; layout(location=4) in vec3 size; uniform mat4 cam; uniform float many; uniform vec3 eye; out vec2 t; out vec3 w; out float k, y; void main() { vec2 v = normalize(eye.xz - at.xz); vec3 side = vec3(v.y, 0., -v.x); w = at.xyz + side * pos.x * size.x + vec3(0., pos.y * size.y, 0.); t = vec2((at.w + clamp(pos.x + .5, .004, .996)) / many, pos.y); y = pos.y; k = size.z; gl_Position = cam * vec4(w, 1.); }",Xu="in vec2 t; in vec3 w; in float k, y; uniform sampler2D map; uniform vec2 leaf; void main() { vec4 c = texture(map, t); if (c.a < .35) discard; vec3 a = lin(c.rgb / max(c.a, .01)) * k * leaf.x; vec3 v = normalize(eye - w); float l = .28 + .5 * max(0., dot(normalize(v + vec3(0., .5, 0.)), sunDir)); vec3 L = around(vec3(0., .3, 0.)) * mix(.55, 1.05, y) + sunCol * l * mix(.5, 1., y); gl = vec4(film(air(a * L * .62, w)), 0.); }",qu="layout(location=0) in vec3 pos; layout(location=1) in vec2 uv; layout(location=3) in vec4 at; layout(location=4) in vec4 size; layout(location=5) in vec3 up; uniform mat4 cam; out vec3 w, n; out vec2 t; out float k, y; void main() { float c = cos(at.w), s = sin(at.w); vec3 p = vec3((pos.x * c + pos.z * s) * size.x, pos.y * size.y, (pos.z * c - pos.x * s) * size.x); w = at.xyz + p; n = up; t = vec2((size.z + clamp(uv.x, .01, .99)) / 8., uv.y); k = size.w; y = pos.y; gl_Position = cam * vec4(w, 1.); }",Yu="in vec3 w, n; in vec2 t; in float k, y; uniform sampler2D map; void main() { vec4 c = hard(map, t); if (c.a < .4 || length(w - eye) < .45) discard; vec3 a = lin(c.rgb) * k; vec3 S = sunCol * max(.25, dot(n, sunDir)) * shadow(w, vec3(0., 1., 0.)) * mix(.6, 1.05, y), L = around(vec3(0., .8, 0.)) * mix(.7, 1., y) + S; gl = vec4(film(air(a * L * .62, w)), share(L, S, w)); }",Ju=`layout(location=0) in vec3 pos; layout(location=2) in vec2 uv; layout(location=3) in uvec4 jo; layout(location=4) in vec4 we; uniform sampler2D bones; uniform mat4 cam; out vec2 t;
mat4 bone(uint i) { int y = int(i); return transpose(mat4(texelFetch(bones, ivec2(0, y), 0), texelFetch(bones, ivec2(1, y), 0), texelFetch(bones, ivec2(2, y), 0), vec4(0., 0., 0., 1.))); }
void main() { mat4 m = bone(jo.x) * we.x + bone(jo.y) * we.y + bone(jo.z) * we.z + bone(jo.w) * we.w; t = uv; gl_Position = cam * (m * vec4(pos, 1.)); }`,Zu="in vec2 t; uniform sampler2D map; uniform float cut; out vec4 gl; void main() { if (cut > 0. && texture(map, t).a < cut) discard; gl = vec4(1.); }",Ku=`in vec2 t; uniform sampler2D pic, deep, nearMap; uniform mat4 inv, nearM; uniform vec3 feet[5], look; uniform float amount, big, sunK, blur; out vec4 gl;
vec3 lin(vec3 c) { return c * (c * (c * .305306011 + .682171111) + .012522878); } vec3 srgb(vec3 c) { return mix(12.92 * c, 1.055 * pow(max(c, 0.), vec3(1. / 2.4)) - .055, step(.0031308, c)); }
void main() { vec4 c = texture(pic, t); float d = texture(deep, t).r; gl_FragDepth = d; if (d < 1.) { vec4 q = inv * vec4(vec3(t, d) * 2. - 1., 1.); vec3 w = q.xyz / q.w; if (dot(w.xz - look.xy, w.xz - look.xy) < 40.) {
  vec4 a = nearM * vec4(w, 1.); vec3 p = a.xyz / a.w * .5 + .5; float s = 0.; if (max(abs(p.x - .5), abs(p.y - .5)) < .495 && p.z < 1.) { vec2 r = blur / vec2(textureSize(nearMap, 0)); float z = fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(.06711056, .00583715)))) * 6.2831853; mat2 R = mat2(cos(z), sin(z), -sin(z), cos(z)); for (int i = 0; i < 16; i++) { vec2 o = R * vec2(cos(float(i) * 2.39996), sin(float(i) * 2.39996)) * sqrt((float(i) + .5) / 16.); s += step(texture(nearMap, p.xy + o * r).r, p.z - .0012); } s /= 16.; }
  float o = 0., r = length(w.xz); for (int i = 0; i < 5; i++) { float h = max(feet[i].y, 0.), R = (i == 2 ? .34 : i == 3 ? .27 : .13) * big + (i == 2 ? 0. : h * .25), e = length(w.xz - feet[i].xz) / R; o = max(o, exp(-e * e) * (i == 2 ? .26 + .2 * exp(-h * 5.) : i > 2 ? .46 * exp(-h * 5.) : .62 * exp(-h * 9.))); }
  c.rgb = srgb(lin(c.rgb) * (1. - s * c.a * sunK) * (1. - o * smoothstep(.45, .0, w.y))); } } gl = vec4(c.rgb, amount); }`,Xl="in vec2 t; uniform sampler2D pic; uniform float amount; out vec4 gl; void main() { gl = vec4(texture(pic, t).rgb, amount); }",xy=(i,e)=>{let t=new Float32Array(16);for(let n=0;n<4;n++)for(let a=0;a<4;a++)t[n*4+a]=i[a]*e[n*4]+i[a+4]*e[n*4+1]+i[a+8]*e[n*4+2]+i[a+12]*e[n*4+3];return t};function $u(i){let e=new Float64Array(16),[t,n,a,r,s,o,c,l,h,d,f,p,g,x,m,u]=i,y=t*o-n*s,S=t*c-a*s,b=t*l-r*s,T=n*c-a*o,v=n*l-r*o,A=a*l-r*c,P=h*x-d*g,_=h*m-f*g,w=h*u-p*g,I=d*m-f*x,N=d*u-p*x,L=f*u-p*m,z=1/(y*L-S*N+b*I+T*w-v*_+A*P);return e.set([o*L-c*N+l*I,a*N-n*L-r*I,x*A-m*v+u*T,f*v-d*A-p*T,c*w-s*L-l*_,t*L-a*w+r*_,m*b-g*A-u*S,h*A-f*b+p*S,s*N-o*w+l*P,n*w-t*N-r*P,g*v-x*b+u*y,d*b-h*v-p*y,o*_-s*I-c*P,t*I-n*_+a*P,x*S-g*T-m*y,h*T-d*S+f*y].map(O=>O*z)),e}var Wo=(i,e,t,n,a)=>{let r=d=>{let f=Math.hypot(...d);return d.map(p=>p/f)},s=e,o=r([e[2],0,-e[0]]),c=[s[1]*o[2]-s[2]*o[1],s[2]*o[0]-s[0]*o[2],s[0]*o[1]-s[1]*o[0]],l=i.map((d,f)=>d+e[f]*t),h=d=>-(d[0]*l[0]+d[1]*l[1]+d[2]*l[2]);return xy([1/n,0,0,0,0,1/n,0,0,0,0,-2/a,0,0,0,-1,1],[o[0],c[0],s[0],0,o[1],c[1],s[1],0,o[2],c[2],s[2],0,h(o),h(c),h(s),1])},ef=class{constructor(i,{small:e=!1}={}){this.V=i,this.small=e,this.skies={},this.k=0,this.land=null,this.init()}init(){let i=this.g=this.V.g;this.P={};let e=t=>{let n=i.createTexture(),a=i.createFramebuffer();return this.tex(n,()=>i.texImage2D(i.TEXTURE_2D,0,i.DEPTH_COMPONENT24,t,t,0,i.DEPTH_COMPONENT,i.UNSIGNED_INT,null),{near:1,plain:1}),i.bindFramebuffer(i.FRAMEBUFFER,a),i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,n,0),i.drawBuffers([i.NONE]),i.readBuffer(i.NONE),{t:n,f:a,n:t}};this.nearT=e(this.small?768:1280),this.wideT=e(this.small?2048:4096),this.none=i.createVertexArray(),this.pics=null,i.bindFramebuffer(i.FRAMEBUFFER,null),this.back()}prog(i,e,t,n){let a=this.g;return this.P[i]||=(()=>{let r=a.createProgram();for(let[s,o]of[[a.VERTEX_SHADER,Du+e],[a.FRAGMENT_SHADER,Du+(n?"":yy+gy+by)+t]]){let c=a.createShader(s);a.shaderSource(c,o),a.compileShader(c),a.attachShader(r,c),a.deleteShader(c)}return a.linkProgram(r),{p:r,u:null}})()}use(i){let e=this.g;if(!i.u){if(!e.getProgramParameter(i.p,e.LINK_STATUS)&&!e.isContextLost())throw new Error(e.getAttachedShaders(i.p).map(t=>e.getShaderInfoLog(t)).join(`
`)+e.getProgramInfoLog(i.p));i.u={};for(let t=0,n=e.getProgramParameter(i.p,e.ACTIVE_UNIFORMS);t<n;t++){let a=e.getActiveUniform(i.p,t).name;i.u[a.replace("[0]","")]=e.getUniformLocation(i.p,a)}}return e.useProgram(i.p),i.u}tex(i,e,t={}){let n=this.g;n.activeTexture(n.TEXTURE15),n.bindTexture(n.TEXTURE_2D,i),e();let a=t.repeat?n.REPEAT:n.CLAMP_TO_EDGE;return n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,t.wide?n.REPEAT:a),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,a),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,t.near?n.NEAREST:n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,t.plain?t.near?n.NEAREST:n.LINEAR:n.LINEAR_MIPMAP_LINEAR),t.plain||(n.generateMipmap(n.TEXTURE_2D),this.V.fine&&n.texParameteri(n.TEXTURE_2D,this.V.fine.TEXTURE_MAX_ANISOTROPY_EXT,this.small?4:8)),i}img(i,e){let t=this.g;return this.tex(t.createTexture(),()=>t.texImage2D(t.TEXTURE_2D,0,t.RGBA8,t.RGBA,t.UNSIGNED_BYTE,i),e)}mesh(i,e){let t=this.g,n=t.createVertexArray(),a=[],r=(s,o)=>{let c=t.createBuffer();a.push(c),t.bindBuffer(o,c),t.bufferData(o,s,t.STATIC_DRAW)};t.bindVertexArray(n);for(let[s,o,c,l]of i){if(s==="copies"){r(o,t.ARRAY_BUFFER),t.enableVertexAttribArray(3),t.vertexAttribPointer(3,4,t.FLOAT,!1,28,0),t.vertexAttribDivisor(3,1),t.enableVertexAttribArray(4),t.vertexAttribPointer(4,3,t.FLOAT,!1,28,16),t.vertexAttribDivisor(4,1);continue}r(o,t.ARRAY_BUFFER),t.enableVertexAttribArray(s),t.vertexAttribPointer(s,c,t.FLOAT,!1,0,0),l&&t.vertexAttribDivisor(s,1)}return r(e,t.ELEMENT_ARRAY_BUFFER),t.bindVertexArray(null),{v:n,bufs:a,n:e.length,type:e instanceof Uint32Array?t.UNSIGNED_INT:t.UNSIGNED_SHORT}}back(){let i=this.g;i.activeTexture(i.TEXTURE3),i.bindTexture(i.TEXTURE_2D,this.V.bones),i.activeTexture(i.TEXTURE0),i.bindVertexArray(null),i.disable(i.CULL_FACE),i.disable(i.BLEND),i.enable(i.DEPTH_TEST),i.depthFunc(i.LESS),i.depthMask(!0)}sky(i,e){this.skies[i]||=this.img(e,{wide:1})}load(i,e,t){let n=this.g,a={W:e,sky:t,top:i.top,tex:[],meshes:[],models:[],id:i.world+i.seed},r=c=>(a.tex.push(c),c),s=c=>(a.meshes.push(c),c);if(a.ground=s(this.mesh([[0,i.ground.pos,3],[1,i.ground.nrm,3],[2,i.ground.cov,4]],i.ground.idx)),a.tiles=Object.fromEntries(Object.entries(i.tiles).map(([c,l])=>[c,r(this.img(l,{repeat:1}))])),i.water){let{y:c,R:l}=i.water;a.water={...i.water,m:s(this.mesh([[0,new Float32Array([-l,c,l,l,c,l,l,c,-l,-l,c,-l]),3]],new Uint16Array([0,1,2,0,2,3])))}}let o={};for(let c of i.models)if(o[c.key]=r(this.img(c.img)),c.n)for(let l of c.prims)a.models.push({cut:l.cut,map:o[c.key],n:c.n,soft:c.big?1:0,glow:/^gems/.test(c.key)?1.5:e.ember&&c.rock?/rocks|crag|cliff/.test(c.key)?12:9:0,m:s(this.mesh([[0,l.pos,3],[1,l.nrm,3],[2,l.uv,2],["copies",c.at]],l.idx))});if(i.far&&this.woods(a,i,o,r,s),i.tufts){let c=i.tufts;a.grass={n:c.n,map:r(this.tex(n.createTexture(),()=>n.texImage2D(n.TEXTURE_2D,0,n.RGBA8,c.sheet.w,c.sheet.h,0,n.RGBA,n.UNSIGNED_BYTE,c.sheet.px))),m:s(this.mesh([[0,new Float32Array([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0,0,0,-.5,0,0,.5,0,1,.5,0,1,-.5]),3],[1,new Float32Array([0,1,1,1,1,0,0,0,0,1,1,1,1,0,0,0]),2],[3,c.at,4,1],[4,c.size,4,1],[5,c.up,3,1]],new Uint16Array([0,1,2,0,2,3,4,5,6,4,6,7])))}}return a.sun=my(Lu),a.wide=Wo([0,0,-10],a.sun,200,78,420),this.shade(a),this.back(),n.bindFramebuffer(n.FRAMEBUFFER,null),a}free(i){let e=this.g;i.tex.forEach(t=>e.deleteTexture(t));for(let t of i.meshes)t.bufs.forEach(n=>e.deleteBuffer(n)),e.deleteVertexArray(t.v)}woods(i,e,t,n,a){let r=this.g,{keys:s,n:o,at:c,size:l}=e.far,h=256,d=h*s.length,f=n(r.createTexture()),p=r.createFramebuffer(),g=r.createRenderbuffer();r.activeTexture(r.TEXTURE15),r.bindTexture(r.TEXTURE_2D,f),r.texImage2D(r.TEXTURE_2D,0,r.RGBA8,d,h,0,r.RGBA,r.UNSIGNED_BYTE,null),r.bindRenderbuffer(r.RENDERBUFFER,g),r.renderbufferStorage(r.RENDERBUFFER,r.DEPTH_COMPONENT24,d,h),r.bindFramebuffer(r.FRAMEBUFFER,p),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,f,0),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.RENDERBUFFER,g),r.clearColor(0,0,0,0),r.viewport(0,0,d,h),r.disable(r.BLEND),r.disable(r.CULL_FACE),r.enable(r.DEPTH_TEST),r.depthMask(!0),r.clear(r.COLOR_BUFFER_BIT|r.DEPTH_BUFFER_BIT);let x=this.use(this.prog("snap",Gu,Wu,1));r.uniform1i(x.map,14),s.forEach((m,u)=>{let y=e.models.find(b=>b.key===m),S=y.high;r.viewport(u*h,0,h,h),r.uniform2f(x.size,Math.max(y.r*2,S*.3),S),r.activeTexture(r.TEXTURE14),r.bindTexture(r.TEXTURE_2D,t[m]);for(let b of y.prims){let T=this.mesh([[0,b.pos,3],[1,b.nrm,3],[2,b.uv,2]],b.idx);r.bindVertexArray(T.v),r.drawElements(r.TRIANGLES,T.n,T.type,0),T.bufs.forEach(v=>r.deleteBuffer(v)),r.deleteVertexArray(T.v)}}),this.tex(f,()=>{}),r.deleteFramebuffer(p),r.deleteRenderbuffer(g),i.far={n:o,map:f,many:s.length,m:a(this.mesh([[0,new Float32Array([-.5,0,.5,0,.5,1,-.5,1]),2],[3,c,4,1],[4,l,3,1]],new Uint16Array([0,1,2,0,2,3])))}}copies(i,e){let t=this.g;t.bindVertexArray(i.v),t.drawElementsInstanced(t.TRIANGLES,i.n,i.type,0,e)}shade(i){let e=this.g,t=this.wideT;e.bindFramebuffer(e.FRAMEBUFFER,t.f),e.viewport(0,0,t.n,t.n),e.enable(e.DEPTH_TEST),e.depthFunc(e.LESS),e.depthMask(!0),e.disable(e.CULL_FACE),e.disable(e.BLEND),e.clear(e.DEPTH_BUFFER_BIT);let n=this.use(this.prog("shade",Lr,Vu,1));e.uniformMatrix4fv(n.cam,!1,i.wide),e.uniform1i(n.map,14),e.activeTexture(e.TEXTURE14);for(let a of i.models)e.bindTexture(e.TEXTURE_2D,a.map),this.copies(a.m,a.n);this.shaded=i}light(i,e,t,n){let a=this.g,r=py[e.sky],s=e.W;a.uniformMatrix4fv(i.cam,!1,t),a.uniform3fv(i.eye,n),a.uniform3fv(i.sunDir,e.sun),a.uniform3fv(i.sunCol,r.sun);let o=s.soft||1;a.uniform3fv(i.upCol,r.up.map(l=>l*o)),a.uniform3fv(i.downCol,r.down.map(l=>l*o)),a.uniform1f(i.turn,Lu);let c=s.fog||r.fog;a.uniform1f(i.fogA,c[0]),a.uniform1f(i.fogB,c[1]),a.uniform1f(i.fogMost,c[2]??r.most),a.uniform1f(i.gain,s.gain??r.gain),a.uniform4fv(i.airCol,s.air||[0,0,0,0]),a.uniform3fv(i.ember,s.ember?[.95,.3,.08]:s.glow?[.16,.1,.34]:[0,0,0]),a.uniformMatrix4fv(i.wideM,!1,e.wide),a.uniform4f(i.shadeK,3.2,2.2*this.wideT.n/4096,.0012,8e-4*4096/this.wideT.n),a.uniform1i(i.sky,13),a.uniform1i(i.wideMap,12),a.uniform1i(i.map,14)}paint(i,e,t,n,a){let r=this.g,s=this.V.samples>1?Math.min(4,r.getParameter(r.MAX_SAMPLES)):0,o=this.pics;if(!o||o.w!==e||o.h!==t){o&&([o.c,o.d,o.o].forEach(p=>r.deleteTexture(p)),[o.f,o.fo,o.m].forEach(p=>p&&r.deleteFramebuffer(p)),[o.mc,o.md].forEach(p=>p&&r.deleteRenderbuffer(p)),this.old=null),o=this.pics={w:e,h:t,c:r.createTexture(),d:r.createTexture(),o:r.createTexture(),f:r.createFramebuffer(),fo:r.createFramebuffer()};for(let p of[o.c,o.o])this.tex(p,()=>r.texImage2D(r.TEXTURE_2D,0,r.RGBA8,e,t,0,r.RGBA,r.UNSIGNED_BYTE,null),{plain:1});this.tex(o.d,()=>r.texImage2D(r.TEXTURE_2D,0,r.DEPTH_COMPONENT24,e,t,0,r.DEPTH_COMPONENT,r.UNSIGNED_INT,null),{plain:1,near:1});for(let[p,g]of[[o.f,o.c],[o.fo,o.o]])r.bindFramebuffer(r.FRAMEBUFFER,p),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,g,0),p===o.f&&r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,o.d,0);if(s){o.m=r.createFramebuffer(),o.mc=r.createRenderbuffer(),o.md=r.createRenderbuffer(),r.bindFramebuffer(r.FRAMEBUFFER,o.m);for(let[p,g,x]of[[o.mc,r.RGBA8,r.COLOR_ATTACHMENT0],[o.md,r.DEPTH_COMPONENT24,r.DEPTH_ATTACHMENT]])r.bindRenderbuffer(r.RENDERBUFFER,p),r.renderbufferStorageMultisample(r.RENDERBUFFER,s,g,e,t),r.framebufferRenderbuffer(r.FRAMEBUFFER,x,r.RENDERBUFFER,p)}}this.shaded!==i&&this.shade(i),r.bindFramebuffer(r.FRAMEBUFFER,o.m||o.f),r.viewport(0,0,e,t),r.enable(r.DEPTH_TEST),r.depthFunc(r.LESS),r.depthMask(!0),r.disable(r.BLEND),r.disable(r.CULL_FACE),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT|r.DEPTH_BUFFER_BIT);let c=(p,g)=>{r.activeTexture(r.TEXTURE0+p),r.bindTexture(r.TEXTURE_2D,g)},l=(...p)=>{let g=this.use(this.prog(...p));return this.light(g,i,n,a),g},h=i.W;c(13,this.skies[i.sky]),c(12,this.wideT.t);let d;d=l("land",Ou,Bu);let f=i.tiles;[["base",f.base],["path",f.path],["second",f.second||f.base],["rock",f.rock]].forEach(([p,g],x)=>{c(8+x,g),r.uniform1i(d[p],8+x)}),r.uniform3fv(d.tint,h.tint||[1,1,1]),r.uniform3f(d.snowCol,.62,.67,.76),r.uniform1f(d.strata,h.strata?1:0),r.uniform3f(d.strataA,.62,.55,.52),r.uniform3f(d.strataB,1.35,1.2,1.05),r.bindVertexArray(i.ground.v),r.drawElements(r.TRIANGLES,i.ground.n,i.ground.type,0),i.water&&(d=l("water",zu,Hu),r.uniform1f(d.time,7),r.uniform1f(d.lava,i.water.lava?1:0),r.uniform3fv(d.deep,i.water.sea?[.035,.16,.2]:[.04,.11,.12]),r.bindVertexArray(i.water.m.v),r.drawElements(r.TRIANGLES,6,i.water.m.type,0));for(let p of[!1,!0]){let g=i.models.filter(x=>x.cut===p);if(g.length){d=l("model"+p,Lr,jl(p));for(let x of g)c(14,x.map),r.uniform1f(d.glow,x.glow),r.uniform1f(d.soft,x.soft),r.uniform2f(d.leaf,...h.leaf||[1,0]),this.copies(x.m,x.n)}}i.grass&&(l("grass",qu,Yu),c(14,i.grass.map),this.copies(i.grass.m,i.grass.n)),i.far&&(d=l("woods",ju,Xu),r.uniform1f(d.many,i.far.many),r.uniform2f(d.leaf,...h.leaf||[1,0]),c(14,i.far.map),this.copies(i.far.m,i.far.n)),d=l("sky",Ki,Fu),r.uniformMatrix4fv(d.inv,!1,Float32Array.from($u(n))),r.depthFunc(r.LEQUAL),r.depthMask(!1),r.bindVertexArray(this.none),r.drawArrays(r.TRIANGLES,0,3),r.depthMask(!0),r.depthFunc(r.LESS),o.m&&(r.bindFramebuffer(r.READ_FRAMEBUFFER,o.m),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,o.f),r.blitFramebuffer(0,0,e,t,0,0,e,t,r.COLOR_BUFFER_BIT|r.DEPTH_BUFFER_BIT,r.NEAREST))}dark(i,e,t){let n=this.g,a=this.V,r=this.nearT,s=Wo([e[0],t*.86,e[1]],i.sun,12,t,24);n.bindFramebuffer(n.FRAMEBUFFER,r.f),n.viewport(0,0,r.n,r.n),n.enable(n.DEPTH_TEST),n.depthMask(!0),n.depthFunc(n.LESS),n.clear(n.DEPTH_BUFFER_BIT);let o=this.use(this.prog("dark",Ju,Zu,1));n.uniformMatrix4fv(o.cam,!1,s),n.uniform1i(o.bones,3),n.uniform1i(o.map,14),n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_2D,a.bones),n.activeTexture(n.TEXTURE14),n.bindTexture(n.TEXTURE_2D,null),n.uniform1f(o.cut,0);for(let c of a.meshes)c.off||c.on!=null||a.only&&!c.shoe||c.head&&a.hatless||(n.bindVertexArray(c.v),n.drawElements(n.TRIANGLES,c.n,n.UNSIGNED_INT,0));if(a.face&&!a.only)for(let c of a.face){let l=a.tex[c.pic+":color"];!l||c.see&&c.kind!==4||c.kind===3||(n.uniform1f(o.cut,c.kind===4?.45:c.cut||0),n.bindTexture(n.TEXTURE_2D,l),n.bindVertexArray(c.v),n.drawElements(n.TRIANGLES,c.n,n.UNSIGNED_INT,0))}return s}lay(i,e,t,n,a,r,s,{feet:o,big:c,mid:l,scale:h=1}){let d=this.g,f=Math.max(2,Math.round(t*h)),p=Math.max(2,Math.round(n*h)),g=[i.id,i.sky,f,p,...a].join();(this.key!==g||!this.pics)&&(this.paint(i,f,p,a,r),this.key=g,this.painted=(this.painted||0)+1);let x=Math.max(1.3*c,Math.min(2.4,1.3*c+l[2]*.4)),m=this.dark(i,l,x);d.bindFramebuffer(d.FRAMEBUFFER,e),d.viewport(0,0,t,n);let u=this.pics;this.old&&s<1&&this.ghost(e,t,n,1);let y=this.use(this.prog("lay",Ki,Ku,1));[["pic",u.c],["deep",u.d],["nearMap",this.nearT.t]].forEach(([S,b],T)=>{d.activeTexture(d.TEXTURE12+T),d.bindTexture(d.TEXTURE_2D,b),d.uniform1i(y[S],12+T)}),d.uniformMatrix4fv(y.inv,!1,Float32Array.from($u(a))),d.uniformMatrix4fv(y.nearM,!1,m),d.uniform3fv(y.feet,o),d.uniform3f(y.look,l[0],l[1],0),d.uniform1f(y.amount,s),d.uniform1f(y.big,c),d.uniform1f(y.sunK,.92),d.uniform1f(y.blur,5*this.nearT.n/1280),s<1?(d.enable(d.BLEND),d.blendFuncSeparate(d.SRC_ALPHA,d.ONE_MINUS_SRC_ALPHA,d.ZERO,d.ONE)):d.disable(d.BLEND),d.depthFunc(d.ALWAYS),d.bindVertexArray(this.none),d.drawArrays(d.TRIANGLES,0,3),this.back()}ghost(i,e,t,n){let a=this.g;a.bindFramebuffer(a.FRAMEBUFFER,i),a.viewport(0,0,e,t);let r=this.use(this.prog("flat",Ki,Xl,1));a.uniform1i(r.pic,14),a.uniform1f(r.amount,n),a.activeTexture(a.TEXTURE14),a.bindTexture(a.TEXTURE_2D,this.pics.o),a.depthMask(!1),a.disable(a.DEPTH_TEST),a.enable(a.BLEND),a.blendFuncSeparate(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA,a.ZERO,a.ONE),a.bindVertexArray(this.none),a.drawArrays(a.TRIANGLES,0,3),this.back()}warm(){this.prog("land",Ou,Bu),this.prog("water",zu,Hu),this.prog("modelfalse",Lr,jl(!1)),this.prog("modeltrue",Lr,jl(!0)),this.prog("grass",qu,Yu),this.prog("woods",ju,Xu),this.prog("sky",Ki,Fu),this.prog("snap",Gu,Wu,1),this.prog("shade",Lr,Vu,1),this.prog("dark",Ju,Zu,1),this.prog("lay",Ki,Ku,1),this.prog("flat",Ki,Xl,1)}async ready(){let i=this.g.getExtension("KHR_parallel_shader_compile");if(i)for(let e=0;e<200&&!Object.values(this.P).every(t=>this.g.getProgramParameter(t.p,i.COMPLETION_STATUS_KHR));e++)await new Promise(t=>setTimeout(t,40))}freeze(i,e,t){let n=this.g,a=this.pics;if(!a){this.old=!1;return}let r=(s,o)=>{let c=this.use(this.prog("flat",Ki,Xl,1));n.uniform1i(c.pic,14),n.uniform1f(c.amount,o),n.activeTexture(n.TEXTURE14),n.bindTexture(n.TEXTURE_2D,s),n.bindVertexArray(this.none),n.drawArrays(n.TRIANGLES,0,3)};n.bindFramebuffer(n.FRAMEBUFFER,a.fo),n.viewport(0,0,a.w,a.h),this.old||(n.clearColor(...t,1),n.clear(n.COLOR_BUFFER_BIT)),n.depthMask(!1),n.disable(n.DEPTH_TEST),n.enable(n.BLEND),n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE),e>0&&e<1&&(this.one||=n.createTexture(),this.tex(this.one,()=>n.texImage2D(n.TEXTURE_2D,0,n.RGBA8,1,1,0,n.RGBA,n.UNSIGNED_BYTE,new Uint8Array([...t.map(s=>Math.round(s*255)),255])),{plain:1}),r(this.one,1-e)),i>0&&r(a.c,i),n.bindFramebuffer(n.FRAMEBUFFER,null),this.back(),this.old=!0}},Lt=(i,e={})=>({k:"pl"+i,tree:1,p:e}),ai=(i,e={})=>({k:"pl"+i,p:e}),ut=(i,e={})=>({k:"tr"+i,p:e}),vy=[{id:"forest",name:"Forest",suits:"humans",sky:"day",sun:52,look:"mossy",tint:[1.04,1.06,.86],fog:[34,105,.95],air:[.6,.72,.5,.88],soft:1.2,leaf:[2.5,.3],fall:{deep:7,from:6,to:90},hills:[{amp:9,size:46,from:22,to:90,lift:.25},{amp:40,size:170,from:90,to:300,lift:.4,sides:.6}],mounts:[{amp:110,size:320,from:240,to:600,sharp:1.2,gap:.7,wide:[.05,.4]}],path:{wide:1.25,pts:[[182,60],[188,20],[160,7],[80,4.4],[32,9],[8,24],[350,50],[3,95]]},cover:{rock:[.62,1]},rockTone:"#5f7868",models:{oak:1,birch:1,pine:1,spruce:1,fern:1,rocks:1,crag:1},near:{trees:[["oak",-30,13,9],["birch",-17,21,9],["pine",29,14,12],["oak",17,25,11],["spruce",42,12,10],["birch",62,13,9],["pine",-52,13,12],["oak",84,14,10],["spruce",-76,12,11],["oak",-100,14,10],["birch",106,13,9],["pine",128,14,12],["oak",-108,19,10],["birch",-166,15,9],["oak",150,15,11],["pine",172,17,12]],rocks:[["rocks",-34,7,.7],["crag",52,9,.9],["crag",-100,10.5,1],["rocks",135,8,.8]],herbs:["fern"],low:64},woods:{keys:["oak","birch","pine","oak","spruce"],n:5200,size:60,lift:.3,tall:[9,16],top:130,from:19,open:9,sunny:70},tufts:{n:9500,flowers:["#f2ead8","#e8d35a","#c8a0dc"],share:.09}},{id:"valley",name:"Mountain valley",suits:"humans",sky:"day",sun:52,look:"meadow",tint:[1,1,.96],fall:{deep:15,from:5,to:150},hills:[{amp:9,size:70,from:40,to:170,lift:.1},{amp:34,size:190,from:150,to:420,lift:.25,sides:.4}],mounts:[{amp:138,size:330,from:240,to:620,sharp:1.15,gap:.55,turn:-8,wide:[.05,.5]}],path:{wide:1.15,pts:[[172,60],[168,18],[200,7],[270,4.2],[325,7.5],[342,18],[5,42],[350,78],[8,130],[1,200]]},stream:{wide:7,level:-19.5,deep:2.2,pts:[[-88,330],[-52,170],[-14,118],[22,150],[30,260],[14,420]]},cover:{second:{size:26,lift:-.12},rock:[.62,1.05],high:[52,88],snow:[78,112]},second:["grass","dry"],rockTone:"#8a8d8f",models:{oak:Lt("oak",{season:"summer"}),birch:Lt("birch",{season:"summer"}),pine:Lt("pine"),fern:ai("fern"),lavender:ai("lavender"),rocks:ut("boulders"),stone:ut("boulders",{count:1,width:2,depth:2,height:1.2}),crag:ut("outcrop",{width:4.2,height:2.6})},near:{trees:[["birch",-28,13,7.5],["oak",33,17,9],["birch",24,27,7],["oak",-52,20,9.5],["birch",118,15,8],["oak",-130,17,9]],rocks:[["rocks",-34,6.4,.62],["stone",29,7.4,.6],["crag",58,14,1],["crag",-100,15,1.1]],herbs:["lavender","fern"],low:30},woods:{keys:["oak","pine","birch"],n:2600,size:75,lift:-.02,tall:[8,14],top:105},tufts:{n:9e3,flowers:["#f2ead8","#e8d35a","#c78ad0"],share:.13}},{id:"cliffs",name:"Coast at sunset",suits:"humans",sky:"sunset",sun:38,look:"chalk",tint:[.98,.98,.95],fall:{deep:5,from:8,to:60},hills:[{amp:26,size:90,from:30,to:150,lift:.3,only:"up",sides:.1}],mounts:[{amp:55,size:260,from:220,to:560,sharp:1.2,gap:0,wide:[1.2,1.9]}],sea:{away:30,bay:16,level:-7.5,turn:-14,islands:[{at:[-24,330],r:74,h:74},{at:[11,520],r:120,h:96},{at:[30,240],r:26,h:34}]},path:{wide:1.1,pts:[[160,50],[150,16],[115,6.5],[60,5.5],[32,13],[40,24],[18,33]]},cover:{rock:[.5,.85]},rockTone:"#8c7f70",models:{palm:Lt("palm"),olive:Lt("olive",{season:"summer"}),lavender:ai("lavender"),rose:ai("rose"),arch:ut("arch",{width:7.5,height:5.4,depth:2}),rocks:ut("boulders"),crag:ut("outcrop",{width:4.2,height:2.4})},near:{trees:[["olive",34,14,5.6],["olive",-46,13,5],["palm",-30,25,8],["palm",-36,29,9.5],["olive",130,15,6],["palm",-120,18,9]],rocks:[["rocks",-33,7.5,.7],["crag",48,11,.9],["crag",-75,15,1.1],["arch",22,52,3.1],["crag",-9,43,2.2]],herbs:["lavender","rose"],low:26},woods:{keys:["olive","palm"],n:900,size:55,lift:-.06,tall:[5,9],top:90},tufts:{n:8e3,flowers:["#f7efe2","#e8909a"],share:.1}},{id:"peaks",name:"Snowy peaks",suits:"humans",sky:"day",sun:60,look:"snow",tint:[.8,.82,.86],fall:{deep:20,from:5.5,to:190},hills:[{amp:16,size:90,from:50,to:200,lift:.1}],mounts:[{amp:193,size:300,from:190,to:560,sharp:1.1,gap:.6,turn:10,wide:[.06,.5]}],bare:{size:7,lift:-.52},cover:{rock:[.55,.9]},rockTone:"#6f7683",path:{wide:.9,pts:[[180,40],[170,12],[215,5],[290,4.4],[336,10],[350,26],[4,60],[352,110]]},models:{spruce:Lt("spruce"),pine:Lt("pine"),rocks:ut("boulders"),crag:ut("outcrop",{width:4.4,height:2.8}),cliff:ut("cliff",{width:6,height:4.6,depth:2.4})},near:{trees:[["spruce",-31,15,9],["spruce",-38,19,11],["pine",32,19,10],["spruce",41,14,8],["spruce",60,17,10],["pine",-115,16,10],["spruce",125,17,9]],rocks:[["rocks",30,7.4,.7],["crag",-52,10,.9],["crag",74,14,1.3],["crag",-86,14,1.2]],herbs:[],low:0},woods:{keys:["spruce","pine"],n:3400,size:80,lift:.04,tall:[8,15],top:90},tufts:{n:420,flowers:[],share:0}},{id:"autumn",name:"Autumn woods",suits:"humans",sky:"sunset",sun:48,look:"autumn",tint:[.74,.9,1.1],fall:{deep:10,from:5.5,to:110},hills:[{amp:13,size:60,from:30,to:130,lift:.2},{amp:50,size:200,from:140,to:420,lift:.35,sides:.5}],mounts:[{amp:78,size:330,from:300,to:640,sharp:1.2}],path:{wide:1.3,pts:[[176,60],[170,20],[205,7],[285,4],[330,9],[352,24],[8,48],[355,90],[6,150]]},stream:{wide:6,level:-10.6,deep:2,pts:[[-85,200],[-40,96],[-8,78],[28,92],[50,190]]},cover:{second:{size:16,lift:.02},rock:[.6,1]},second:["dirt","earth"],rockTone:"#6d6a66",models:{maple:Lt("maple",{season:"autumn"}),oak:Lt("oak",{season:"autumn"}),birch:Lt("birch",{season:"autumn"}),fern:ai("fern"),blueberry:ai("blueberry"),rocks:ut("boulders",{moss:.5}),crag:ut("outcrop",{width:4,height:2.4,moss:.5})},near:{trees:[["maple",-27,12.5,8],["birch",-40,11,8.5],["maple",28,15,9],["oak",44,12,8.5],["birch",19,24,8],["maple",-17,30,9],["oak",70,13,9],["maple",-80,13,9],["birch",110,12,9],["oak",-125,13,9],["maple",160,15,9]],rocks:[["rocks",31,6.8,.62],["crag",-36,8.2,.8],["crag",90,11,1]],herbs:["fern","blueberry"],low:40},woods:{keys:["maple","oak","birch"],n:5200,size:60,lift:.16,tall:[8,14],top:130,from:26},tufts:{n:6e3,flowers:["#d98b3a","#c2552e"],share:.3}},{id:"mesas",name:"Red mesas",suits:"both",sky:"sunset",sun:44,look:"redrock",fall:{deep:12,from:5.5,to:130},hills:[{amp:7,size:60,from:30,to:140,lift:.1}],mounts:[{amp:87,size:420,from:330,to:660,sharp:.9,steps:4}],mesas:[{at:[-19,235],r:48,h:49},{at:[23,310],r:40,h:63},{at:[35,180],r:20,h:30},{at:[-48,190],r:34,h:38},{at:[100,210],r:55,h:46},{at:[175,240],r:60,h:53},{at:[-120,220],r:45,h:42}],path:{wide:1.3,pts:[[178,60],[175,20],[215,7],[280,4.6],[325,9],[350,24],[6,55],[352,110],[3,190]]},cover:{second:{size:20,lift:-.1},rock:[.55,.9]},second:["dirt","clay"],rockTone:"#b2532f",strata:1,models:{aloe:ai("aloe"),dead:Lt("olive",{season:"winter",weathered:.8}),arch:ut("arch",{width:8,height:5.6,depth:2.1}),spires:ut("spires",{width:4.4,height:5.6,count:3,depth:1.8}),rocks:ut("boulders"),crag:ut("ledges",{width:5,height:2.4,depth:3.4})},near:{trees:[["dead",31,13,4.6],["dead",-110,14,5]],rocks:[["rocks",-32,7,.7],["crag",40,11,.9],["spires",-30,34,2],["arch",17,70,3.8],["spires",95,26,1.6],["crag",-85,13,1],["spires",-150,30,1.8]],herbs:["aloe"],low:26},tufts:{n:1500,flowers:[],share:0}},{id:"lava",name:"Lava fields",suits:"fantasy",sky:"night",sun:40,look:"lava",ember:1,fall:{deep:10,from:5.5,to:100},hills:[{amp:8,size:45,from:24,to:110,lift:.1}],mounts:[{amp:120,size:300,from:170,to:520,sharp:1.3,gap:.5,turn:14,wide:[.04,.4]}],stream:{lava:1,wide:5.5,bank:2.6,level:-9.4,deep:1.6,pts:[[-78,160],[-36,66],[-9,52],[14,64],[27,110],[12,170],[15,320]]},bare:{size:9,lift:-.05},cover:{rock:[.5,.85]},rockTone:"#3a3432",models:{dead:Lt("oak",{season:"winter",weathered:.8}),arch:ut("arch",{width:7.5,height:5.4,depth:2,glow:.58}),spires:ut("spires",{width:4.6,height:6,count:4,depth:1.8,glow:.68}),rocks:ut("boulders",{glow:.55}),crag:ut("outcrop",{width:4.2,height:2.6,glow:.58}),cliff:ut("cliff",{width:6,height:5,depth:2.4,glow:.6})},near:{trees:[["dead",-29,13,6],["dead",47,12,5.4],["dead",105,14,6],["dead",-120,15,6]],rocks:[["rocks",30,6.8,.7],["crag",-45,8.5,.9],["spires",26,24,1.5],["arch",-19,44,2.8],["cliff",66,18,1.3],["spires",-70,20,1.4],["crag",150,13,1.2],["spires",33,60,3]],herbs:[],low:0},tufts:{n:260,flowers:[],share:0}},{id:"moonwood",name:"Moonlit woods",suits:"fantasy",sky:"night",sun:46,look:"mossy",fall:{deep:11,from:5.5,to:110},hills:[{amp:14,size:60,from:30,to:140,lift:.15}],mounts:[{amp:120,size:320,from:230,to:600,sharp:1.25,gap:.6,wide:[.05,.4]}],path:{wide:1.2,pts:[[182,60],[188,20],[160,7],[80,4.4],[32,9],[8,24],[350,50],[3,95]]},stream:{wide:10,level:-12.2,deep:2,pts:[[-88,230],[-44,104],[-6,90],[34,108],[66,230]]},cover:{rock:[.6,1]},rockTone:"#5f7868",models:{pine:Lt("pine"),spruce:Lt("spruce"),willow:Lt("willow",{season:"summer"}),fern:ai("fern"),stones:ut("spires",{width:5.4,height:3.2,count:5,depth:1.1}),rocks:ut("boulders"),crag:ut("outcrop",{width:4,height:2.4})},near:{trees:[["willow",-31,16,8],["pine",29,14,10],["spruce",40,12,9],["pine",21,28,11],["spruce",-20,34,11],["pine",-75,13,10],["spruce",82,13,10],["pine",135,14,10],["spruce",-130,14,10]],rocks:[["rocks",-33,6.8,.65],["stones",15,20,1],["crag",55,9.5,.9],["crag",-100,11,1]],herbs:["fern"],low:40},woods:{keys:["pine","spruce"],n:5200,size:60,lift:.14,tall:[9,16],top:120,from:26},tufts:{n:7500,flowers:["#9fd8ff"],share:.06}},{id:"crystals",name:"Crystal hollow",suits:"fantasy",sky:"night",sun:50,look:"violet",tint:[.8,.86,.95],glow:1,fall:{deep:11,from:5.5,to:110},hills:[{amp:10,size:50,from:26,to:120,lift:.15}],mounts:[{amp:129,size:260,from:190,to:540,sharp:1.4,gap:.5,turn:-10,wide:[.04,.4]}],path:{wide:1.2,pts:[[182,60],[188,20],[160,7],[80,4.4],[30,9],[6,24],[350,50],[3,95]]},stream:{wide:9,level:-12.6,deep:2,pts:[[-88,230],[-44,104],[-6,84],[34,100],[66,230]]},cover:{rock:[.55,.95]},rockTone:"#5a4a80",models:{willow:Lt("willow",{season:"summer",leafColor:"violet"}),blossom:Lt("blossom",{season:"spring"}),lavender:ai("lavender"),gems:ut("crystals",{tone:"teal",width:3,height:3.2,depth:2.6}),gems2:ut("crystals",{tone:"candy",width:2.6,height:2.2,depth:2.4}),rocks:ut("boulders"),arch:ut("arch",{width:7.5,height:5.4,depth:2})},near:{trees:[["blossom",-30,15,7],["willow",33,17,8],["blossom",24,30,8],["willow",-60,15,8],["blossom",100,14,7],["willow",-125,15,8]],rocks:[["gems",27,9.5,1],["gems2",-32,7.2,.7],["gems",-17,32,2.2],["arch",13,48,2.8],["gems2",62,10,1],["rocks",-80,9,.8],["gems",150,13,1.2]],herbs:["lavender"],low:34},woods:{keys:["willow","blossom"],n:1600,size:55,lift:-.04,tall:[7,12],top:100},tufts:{n:7500,flowers:["#8fe0d8","#f0a8d8"],share:.16}}],tf=Object.fromEntries(vy.map(i=>[i.id,i]));var Yl="/asset-studio/characters/",af=12,_y=new Float32Array(15).fill(32),My=new ot().makeTranslation(0,-.001,0),wy=new ot().makeTranslation(0,-.043,0),Sy=new ot;async function rf(i,e){let t=e.worker=new Worker(Yl+"land-make.js",{name:"Grug mountain valley"});try{let n=await new Promise((r,s)=>{let o=(l,h)=>{clearTimeout(c),l(h)},c=setTimeout(()=>o(s,Error("The valley took too long to generate.")),45e3);t.onerror=l=>o(s,Error(l.message||"The terrain worker could not start.")),t.onmessage=({data:l})=>l.error?o(s,Error(l.error)):o(r,l),e.cancel=()=>o(s,Error("Terrain cancelled")),t.postMessage({id:1,world:"valley",seed:af,kit:new URL(Yl+"land/valley.kit",location.origin).href,reach:i?46:75,grass:i?.6:1})}),a=n.tufts;if(a){let r=0;for(let s=0;s<a.n;s++){let o=s*4;if(!(Math.abs(a.at[o])<3.02&&Math.abs(a.at[o+2])<2.34)){for(let[c,l]of[[a.at,4],[a.size,4],[a.up,3]])c.copyWithin(r*l,s*l,s*l+l);r++}}a.n=r}return n}finally{t.terminate(),e.worker=e.cancel=null}}async function Ty(i,e){let t=await fetch(Yl+"land/day.webp",{signal:e});if(!t.ok)throw Error("Missing native daylight panorama");let n=i?{resizeWidth:2048,resizeHeight:1024,resizeQuality:"high"}:{};return createImageBitmap(await t.blob(),{colorSpaceConversion:"none",...n})}function sf(i,e=512){let t=document.createElement("canvas");return t.width=Math.min(e,i.width),t.height=Math.min(e,i.height),t.getContext("2d").drawImage(i,0,0,t.width,t.height),t}function of(i){let e={};for(let t of i.models)["fern","lavender","rocks","stone"].includes(t.key)&&(e[t.key]={prims:t.prims,sheet:sf(t.img)});return e}function cf(i){for(let e of Object.values(i?.tiles||{}))e.close();for(let e of i?.models||[])e.img.close()}var Jl=class extends ef{silhouette(e,t){let n=this.g,a=[],r=[],s=o=>{let c=o.geometry,l=c.attributes.position;if(!l||o.material?.transparent||o.userData.botanical)return;o.updateWorldMatrix(!0,!1);let h=l.clone().applyMatrix4(o.matrixWorld),d=a.length/3;for(let f of h.array)a.push(f);if(c.index)for(let f of c.index.array)r.push(d+f);else for(let f=0;f<l.count;f++)r.push(d+f)};e.traverseVisible(o=>{o.isMesh&&s(o)});for(let o of t.values())s(o.children[0]);this.local&&this.dropLocal(),r.length&&(this.local=this.mesh([[0,new Float32Array(a),3]],new Uint32Array(r))),this.mapDirty=!0}dropLocal(){let e=this.g;this.local.bufs.forEach(t=>e.deleteBuffer(t)),e.deleteVertexArray(this.local.v),this.local=null}dark(e){let t=this.g,n=this.nearT;if(t.enable(t.DEPTH_TEST),t.depthMask(!0),t.depthFunc(t.LESS),this.mapDirty||!this.nearMatrix){this.mapDirty=!1;let a=this.nearMatrix=Wo([0,1.2,0],e.sun,12,5.4,24);if(t.bindFramebuffer(t.FRAMEBUFFER,n.f),t.viewport(0,0,n.n,n.n),t.disable(t.CULL_FACE),t.disable(t.BLEND),t.clear(t.DEPTH_BUFFER_BIT),this.local){let r=this.use(this.prog("groundContact","layout(location=0) in vec3 p; uniform mat4 cam; void main(){gl_Position=cam*vec4(p,1.);}","void main(){}",!0));t.uniformMatrix4fv(r.cam,!1,a),t.bindVertexArray(this.local.v),t.drawElements(t.TRIANGLES,this.local.n,this.local.type,0)}}return this.nearMatrix}dispose(){let e=this.g;this.local&&this.dropLocal(),this.field&&this.free(this.field);for(let n of Object.values(this.P))e.deleteProgram(n.p);for(let n of Object.values(this.skies))e.deleteTexture(n);e.deleteVertexArray(this.none);for(let n of[this.nearT,this.wideT])e.deleteTexture(n.t),e.deleteFramebuffer(n.f);let t=this.pics;if(t){for(let n of[t.f,t.m,t.fo])n&&e.deleteFramebuffer(n);for(let n of[t.c,t.d,t.o])e.deleteTexture(n);for(let n of[t.mc,t.md])n&&e.deleteRenderbuffer(n)}}};function jo(i){i.resetState();let e=i.getContext();e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.disable(e.SCISSOR_TEST)}var Xo=class{constructor(e,{shot:t=!1,small:n=!1}={}){this.renderer=e,this.small=n,this.shot=t,this.controller=new AbortController,this.loading=this.init()}async init(){let e=this.renderer,t=e.getContext(),n=this.small,a=await Promise.allSettled([rf(n,this),Ty(n,this.controller.signal)]),r=a[0].value,s=a[1].value;try{if(this.closed)return;for(let c of a)if(c.status==="rejected")throw c.reason;if(t.isContextLost())return;jo(e);let o=this.gl=new Jl({g:t,bones:null,samples:this.shot?4:1,fine:t.getExtension("EXT_texture_filter_anisotropic")},{small:n||!this.shot});o.sky("day",s),o.field=o.load(r,tf.valley,"day"),this.flora=of(r),this.stats={source:"Grug valley",seed:af,ground:r.ground.idx.length/3,models:Object.fromEntries(r.models.map(c=>[c.key,c.n])),far:r.far?.n,grass:r.tufts?.n,tiles:Object.keys(r.tiles),shadow:o.wideT.n},this.loaded=!0}finally{s?.close(),cf(r),this.closed||jo(e)}}draw(e,t,n,a,r,s=!1){if(!this.loaded||this.closed)return!1;let o=this.renderer,c=o.getContext(),l=this.gl,h=c.drawingBufferWidth,d=c.drawingBufferHeight,f=Sy.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).multiply(r?My:wy),p=e.position.toArray();p[1]+=r?.001:.043;let g=this.shot?1:Math.min(1,(this.small?875:1450)/Math.max(h,d))*(s?this.small?.7:.85:1);try{jo(o),(a||!l.nearMatrix)&&l.silhouette(t,n),l.lay(l.field,null,h,d,f.elements,p,1,{feet:_y,big:2,mid:[0,0,0],scale:g})}finally{jo(o)}return!0}dispose(){this.closed=!0,this.cancel?.(),this.controller.abort(),this.gl&&(this.gl.dispose(),this.gl=null),this.flora=null,this.loaded=!1}};function nf(i){let e=sf(i,256);return e.getContext("2d").getImageData(0,0,e.width,e.height)}var qo=class{constructor(){this.loading=this.init()}async init(){let e=await rf(!0,this);try{if(this.closed)return;this.flora=of(e);let{pos:t,nrm:n,idx:a}=e.ground,r=t.slice(),s=new Float32Array(t.length/3*2);for(let o=0,c=0;o<r.length;o+=3)r[o+1]-=.024,s[c++]=r[o]/3.65,s[c++]=r[o+2]/3.65;this.parts=[{positions:r,normals:n,uvs:s,indices:a,material:{base:[.87,1,.78],image:nf(e.tiles.base),wrapS:10497,wrapT:10497,double:!0}}];for(let o of e.models){let c=nf(o.img);for(let l=0;l<o.n;l++){let[h,d,f,p,g,x,m]=o.at.subarray(l*7,(l+1)*7),u=Math.hypot(h,f);if(!(u>23||u<3.2))for(let y of o.prims){let S=y.pos.slice(),b=y.nrm.slice();for(let T=0;T<S.length;T+=3){let v=S[T],A=S[T+2],P=b[T],_=b[T+2];S[T]=h+p*(v*g+A*x),S[T+1]=d+p*S[T+1]-.024,S[T+2]=f+p*(A*g-v*x),b[T]=P*g+_*x,b[T+2]=_*g-P*x}this.parts.push({positions:S,normals:b,uvs:y.uv,indices:y.idx,material:{base:[m,m,m],image:c,wrapS:33071,wrapT:33071,double:!0,mode:y.cut?"MASK":"OPAQUE",cutoff:.4,opacity:1}})}}}this.loaded=!0}finally{cf(e)}}dispose(){this.cancel?.(),this.flora=null,this.parts=[],this.loaded=!1,this.closed=!0}};var Dr=new W;function pn(i,e,t,n,a,r){let s=2*Math.PI*a/4,o=Math.max(r-2*a,0),c=Math.PI/4;Dr.copy(e),Dr[n]=0,Dr.normalize();let l=.5*s/(s+o),h=1-Dr.angleTo(i)/c;return Math.sign(Dr[t])===1?h*l:o/(s+o)+l+l*(1-h)}var Yo=class i extends Rn{constructor(e=1,t=1,n=1,a=2,r=.1){let s=a*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,s,s,s),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:a,radius:r},s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new W,l=new W,h=new W(e,t,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,g=d.length/6,x=new W,m=.5/s;for(let u=0,y=0;u<d.length;u+=3,y+=2)switch(c.fromArray(d,u),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),d[u+0]=h.x*Math.sign(c.x)+l.x*r,d[u+1]=h.y*Math.sign(c.y)+l.y*r,d[u+2]=h.z*Math.sign(c.z)+l.z*r,f[u+0]=l.x,f[u+1]=l.y,f[u+2]=l.z,Math.floor(u/g)){case 0:x.set(1,0,0),p[y+0]=pn(x,l,"z","y",r,n),p[y+1]=1-pn(x,l,"y","z",r,t);break;case 1:x.set(-1,0,0),p[y+0]=1-pn(x,l,"z","y",r,n),p[y+1]=1-pn(x,l,"y","z",r,t);break;case 2:x.set(0,1,0),p[y+0]=1-pn(x,l,"x","z",r,e),p[y+1]=pn(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),p[y+0]=1-pn(x,l,"x","z",r,e),p[y+1]=1-pn(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),p[y+0]=1-pn(x,l,"x","y",r,e),p[y+1]=1-pn(x,l,"y","x",r,t);break;case 5:x.set(0,0,-1),p[y+0]=pn(x,l,"x","y",r,e),p[y+1]=1-pn(x,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var $l={honey:["#f4d9ac","#f6eee3","#b5c8ab","#e8b475","#df815c","#ecd6b7"],sea:["#b5ded8","#d4e8e2","#9fcdc8","#dceae6","#387f82","#f2cd87"],lemon:["#f8e1ae","#f3db9f","#fbedd4","#e5b577","#798b58","#ffe1ac"],leaf:["#d7e8cc","#faf3dd","#a4c3ab","#dfb779","#eab05b","#d4d0ac"],dusk:["#d4ccdf","#dabac3","#caa199","#738051","#b18ecb","#6e9267"],orange:["#fed0a8","#df9369","#fae4b8","#e6b874","#3c766d","#e7b45d"],rose:["#f5d7cd","#eebdab","#fff0d7","#e3a577","#a74355","#e3b391"],sky:["#c5e1eb","#f8e5b5","#92bbce","#e3b978","#e58664","#f2d49b"],spring:["#d4e6ca","#dbd7b5","#c8c5a6","#92ae54","#f1ba92","#9aaa59"],terra:["#f7dabd","#d8845f","#ebbe96","#dc9d6b","#995433","#be714b"]},wn=i=>$l[i?.look]?.[0]||"#efefef",Zl=Math.PI;function Ey(i){return new Qn({color:i,roughness:.93,metalness:0})}function $i(i,e,t,n,a,r){let s=new It(e,typeof t=="object"?t:Ey(t));return s.position.set(n,a,r),s.receiveShadow=!0,i.add(s),s}function tt(i,e,t,n,a,r,s,o,c=0){return $i(i,c?new Yo(e,t,n,2,c):new Rn(e,t,n),o,a,r,s)}function Ay(i,e,t,n,a,r,s){let o=$i(i,new Na(e/2,e/2,.009,72),s,n,a,r);return o.scale.z=t/e,o}function Cy(i,e,t,n){let r=document.createElement("canvas");r.width=r.height=512;let s=r.getContext("2d"),o=i,c=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296;if(s.fillStyle=e?"#f0f0e5":"#a46c49",s.fillRect(0,0,512,512),e)for(let h=0;h<10;h++)for(let d=0;d<8;d++)s.fillStyle=(h+d)%2?"#ebeee3":"#c2d8ce",s.fillRect(h*51.2+.7,d*64+.7,50,62.6);else for(let h=0;h<18;h++){let d=h*512/18;for(let f=-c()*150;f<512;){let p=110+c()*100;s.fillStyle=t,s.fillRect(f+.5,d+.4,p-.7,512/18-.55),s.fillStyle=c()<.5?"#fff2cf":"#9a694d",s.globalAlpha=c()*.17,s.fillRect(f+.5,d+.4,p-.7,512/18-.55),s.globalAlpha=1;for(let g=0;g<17;g++)s.fillStyle=c()<.5?"#9965421f":"#fffce735",s.fillRect(f+c()*p,d+c()*28,c()*54,c()*.85);f+=p}}let l=new Ua(r);return l.colorSpace=At,l.anisotropy=4,new Qn({map:l,roughness:1})}function Iy(i,e,t,n){let[a,r,s,o,c,l]=e,h=2.68,d=-t/2,f=-n/2,p=new kt,g=new kt;p.name="rear",g.name="west",i.add(p,g),tt(p,t+.12,h,.12,0,h/2,f-.06,s),tt(p,t+.12,.1,.15,0,h+.018,f-.06,"#faf0dc"),tt(p,t,.15,.065,0,.08,f+.023,"#f4e8d4"),tt(p,t,.035,.067,0,.86,f+.025,"#fef5df");for(let x=d+.1;x<t/2;x+=.245)tt(p,.012,.7,.026,x,.49,f+.012,"#fff2d8");tt(g,.12,h,n,d-.06,h/2,0,r),tt(g,.15,.1,n,d-.06,h+.018,0,"#faf0dc"),tt(g,.06,.15,n,d+.025,.08,0,"#fff0de"),tt(g,.16,h+.06,.065,d-.055,h/2,n/2,"#f4e8d4"),tt(p,.09,h+.06,.16,t/2,h/2,f-.065,"#f4e8d4"),tt(g,.063,.035,n,d+.024,.86,0,"#fff9e9");for(let x=f+.16;x<n/2;x+=.245)tt(g,.028,.7,.012,d+.011,.49,x,"#fff3df");return p}function Kl(i,e,t,n,a,r,s){let o=new kt;o.position.set(e,t,n),o.scale.setScalar(a),i.add(o),tt(o,.88,1.07,.062,0,0,0,"#986442"),tt(o,.81,1,.028,0,0,.036,"#fffae8");let c=(l,h,d,f,p,g=0,x=.059)=>{let m=$i(o,new Pa(1,32),p,l,h,x);m.scale.set(d,f,1),m.rotation.z=g};if(s===1)c(-.15,.18,.151,.151,r[4]),tt(o,.607,.057,.016,0,-.268,.053,r[3]),c(.071,-.051,.224,.165,"#698854",0,.066),c(-.126,-.116,.17,.1,"#94ae6a",0,.07);else{tt(o,.022,.596,.01,0,-.021,.059,"#487453");for(let l=0;l<3;l++)c(.105,.229-l*.181,.137,.057,l===0?r[4]:"#487648",.52,.073+l*.006),c(-.107,.184-l*.184,.13,.065,"#739966",-.49,.073+l*.006);c(0,.331,.055,.092,"#ebb963")}}function Ry(i,e,t){let n=(a,r,s)=>$i(i,new Pa(a,64),r,e,1.73,t+s);n(.67,"#ab7a4a",.05),n(.624,"#c3dcdd",.065);for(let a of[0,.13]){let r=tt(i,.042,.69,.02,e-.19+a,1.79,t+.08,"#f3f4ec");r.rotation.z=-.64}}function Jo(i,e,t,n,a,r,s,o){if(o)for(let[c,l]of[1,.94,.89,.82,.78,.69,.66].entries())Ay(i,e*l,t*l,n,.006+c*.0014,a,c%2?s:r);else{tt(i,e,.008,t,n,.004,a,r);for(let c of[-1,1]){for(let l of[.08,.14,.184])tt(i,.018,.011,t-.06,n+c*(e/2-l),.007,a,s);for(let l=0;l<26;l++)tt(i,.081,.008,.023,n+c*(e/2+.035),.007,a+(l-12.5)*t/26,s)}}}function hf(i,e=!1,t=null){let n=new kt;if(n.name="Context only",!i)return n;let a=i.template||i.id,r=$l[i.look]||$l.honey,s=i.kind==="Outdoors",o=5.6,c=4.28,[l,h,d,f,p,g]=r;if(!s){tt(n,o+.12,.163,c+.12,0,-.088,0,"#b48258",.027);let x=$i(n,new $n(o+.02,c+.02),Cy(1227,a==="bathroom"||a==="laundry",f,g),0,-5e-5,0);x.rotation.x=-Zl/2;let m=Iy(n,r,o,c);if(a==="bathroom")Ry(m,i.spot?.13:-.76,-c/2);else if(a==="gallery")for(let u of[-1.42,-.23,1.02]){let y=tt(m,.205,.205,.032,u,2.31,-2.11,"#f6e8c9");y.rotation.z=Zl/4;let S=tt(m,.119,.119,.04,u,2.31,-2.1,"#ab793a");S.rotation.z=Zl/4}else if(a==="kitchen")for(let u=0;u<3;u++){let y=-1.29+u*.664;tt(m,.638,.73,.26,y,2.031,-1.995,"#f5f1d8",.022),tt(m,.12,.026,.042,y,1.78,-1.85,"#b18a58")}else{let u=i.spot?i.aspect===2?-.18:.36:a==="knitting"||a==="display"||a==="ceramics"?1.59:-.35;a==="display"&&!i.spot&&Kl(m,-1.62,1.81,-2.1,.78,r,1),Kl(m,u-.535,1.865,-2.1,.905,r,1),a!=="knitting"&&Kl(m,u+.457,1.84,-2.1,.86,r,2)}a==="lounge"?Jo(n,3.16,1.88,.02,.61,"#f6deb7","#b67854",!1):a==="bedroom"?Jo(n,3.25,1.85,-.24,.7,"#f9eada","#ad684d",!1):a==="bathroom"||a==="laundry"?Jo(n,1.42,1.02,.65,.985,"#ffd57d","#f6f1df",!1):Jo(n,2.59,2.41,0,.435,a==="display"?"#ec9b63":"#f1d6af","#fff0da",!0)}return i.spot&&Uy(n,i,r,t),n}function Ql(i,e,t,n,a,r,s=0){if(!e)return;let o=new kt;o.position.set(t,n,a),o.scale.setScalar(r),o.rotation.y=s,i.add(o);let c=new Ua(e.sheet);c.colorSpace=At,c.flipY=!1,c.anisotropy=2;for(let l of e.prims){let h=new Vt;for(let[p,g,x]of[["position",l.pos,3],["normal",l.nrm,3],["uv",l.uv,2]])h.setAttribute(p,new Ct(g,x));h.setIndex(new Ct(l.idx,1));let d=new Qn({map:c,roughness:1,side:Gt,alphaTest:l.cut?.48:0}),f=$i(o,h,d,0,0,0);f.castShadow=!0,f.userData.botanical=!!l.cut}return o}function lf(i,e,t,n,a,r,s){let o=new kt;o.position.set(e,.015,t),i.add(o);let c=s?.67:.46,l=s?.382:.267,h=r?"#d3855c":"#f4e2c6",d=(f,p,g,x,m)=>{let u=$i(o,new Na(f,p,g,32),m,0,x,0);u.castShadow=!0};d(l,l*.78,c,c/2,h),d(l*1.06,l*1.06,c*.14,c*.93,h),d(l*.94,l*.94,.014,c,"#69513e"),d(l*.876,l*.88,.032,c*.4,n[4]),Ql(o,a?.fern,0,c-.06,0,s?1.24:.9,.8),(r||s)&&Ql(o,a?.lavender,0,c-.04,0,s?1.29:1.04,.2)}function Uy(i,e,t,n){let[a,r,s,o,c,l]=t,h=e.template,d=e.aspect||0;if(e.kind==="Outdoors"){let m=d===0?-1:1;for(let[u,y,S,b,T]of[["rocks",-2.08,-1.31,.47,.72],["fern",-2.14,-.55,.98,1.45],["lavender",-2,-.96,1.52,1.86],["fern",2.21,-.19,.88,1.61],["lavender",2.04,-.73,1.42,.46],["lavender",2.39,-.58,.92,1.08],[h==="gems"?"stone":"fern",2.1,1.34,.56,.71],["lavender",-2.31,.97,.92,2.32]])Ql(i,n?.[u],y*m,-.01,S,b,T);return}let p=e.aspect===2?-2.18:2.15,g=i.children.find(m=>m.name==="rear"),x=e.level>0;if(x){let m=e.level+.018,u=(y,S,b,T,v)=>{let A=tt(i,y,b,S,0,T,.15,v,.035);A.castShadow=!0};u(3.14,2.27,m-.145,(m-.145)/2,"#d6a970"),u(3.37,2.38,.144,m-.073,"#f0cd9a");for(let y=-1;y<=1;y++)tt(i,.976,.386,.026,y*1.01,.3,1.3,"#bd8f5c",.008),tt(i,.2,.038,.066,y*1.01,.403,1.352,"#ffe0aa",.009)}if(h!=="gallery"&&g){let m=p<0?1.43:-1.84,u=d===1?1.51:1.37,y=h==="bathroom"||h==="laundry",S=tt(g,1.16,.062,.29,m,u,-1.966,"#9b704c",.012);S.castShadow=!0;for(let b=0;b<3;b++)tt(g,.47-b*.037,.076,.196,m-.225,u+.07+b*.076,-1.96,[c,"#f7ebe0",y?"#b2cec5":o][b],.018);for(let b=0;b<3;b++){let T=[.308,.387,.29][b];tt(g,.095,T,.17,m+.121+b*.113,u+.031+T/2,-1.97,["#fdf2d5",c,"#658e83"][b],.009)}}n?.fern&&(lf(i,p,-.73,t,n,d===1,!x),(h==="plants"||h==="display"||x)&&lf(i,-p,-1.09,t,n,d!==1,!1))}var Py=Float32Array.from({length:256},(i,e)=>Rh(e/255)),Ny=Uint8Array.from({length:4097},(i,e)=>Uh(e/4096)),ky=i=>Ny[Math.max(0,Math.min(4096,Math.round(i*4096)))];function df(i,e){return e===33071?Math.max(0,Math.min(.99999999,i)):e===33648?Math.min(.99999999,1-Math.abs((i%2+2)%2-1)):i-Math.floor(i)}var Fr=class{constructor(e){this.canvas=e,this.ctx=e.getContext("2d")}set(e){this.parts=e}draw(e,t,n,a,r,s,o,c=null){let l=Math.round(n*r),h=Math.round(a*r);if(!l||!h)return;let d=this.ctx;(!this.img||this.canvas.width!==l||this.canvas.height!==h)&&(this.canvas.width=l,this.canvas.height=h,this.img=d.createImageData(l,h),this.depth=new Float32Array(l*h));let f=this.img.data,p=this.depth;f.fill(0),p.fill(1/0);let g=c?c.hide?[c.part]:[...this.parts,c.part]:this.parts;for(let x of g){let m=c?.part===x,u=(m?c.proj:e).elements,y=(m?c.view:t).elements,S=(!m&&o?-1:1)/Math.hypot(y[0],y[1],y[2]),{positions:b,normals:T,indices:v,colors:A,alpha:P,uvs:_,material:w}=x,I=w.image,N=w.preview&&!w.preview.unlit&&!w.preview.maps.emissive?w.preview.emissive.map(D=>D*w.preview.intensity):null,L=new Float32Array(b.length),z=new Float32Array(b.length),O=u[11]||u[7]||u[3]?new Float32Array(b.length/3):null;for(let D=0;D<b.length;D+=3){let $=b[D],U=b[D+1],j=b[D+2],X=T[D],te=T[D+1],fe=T[D+2],G=O?1/(u[3]*$+u[7]*U+u[11]*j+u[15]):1;O&&(O[D/3]=G),L[D]=((u[0]*$+u[4]*U+u[8]*j+u[12])*G+1)*l*.5,L[D+1]=(1-(u[1]*$+u[5]*U+u[9]*j+u[13])*G)*h*.5,L[D+2]=(u[2]*$+u[6]*U+u[10]*j+u[14])*G;let ee=S*(y[0]*X+y[4]*te+y[8]*fe),ne=S*(y[1]*X+y[5]*te+y[9]*fe),H=S*(y[2]*X+y[6]*te+y[10]*fe),Y=w.preview?.unlit?1:.5+.14*ne+.64*Math.max(0,-.49*ee+.7*ne+.52*H)+.19*Math.max(0,.8*ee+.45*ne-.42*H);for(let le=0;le<3;le++)z[D+le]=(A?A[D+le]:1)*w.base[le]*Y}for(let D=0;D<v.length;D+=3){let $=v[D]*3,U=v[D+1]*3,j=v[D+2]*3;if(O&&(O[$/3]<=0||O[U/3]<=0||O[j/3]<=0))continue;let X=L[$],te=L[$+1],fe=L[U],G=L[U+1],ee=L[j],ne=L[j+1],H=fe-X,Y=G-te,le=ee-X,xe=ne-te,pe=H*xe-Y*le;if(Math.abs(pe)<1e-7||!w.double&&(o?pe<0:pe>0))continue;let Oe=Math.max(0,Math.floor(Math.min(X,fe,ee))),Ie=Math.max(0,Math.floor(Math.min(te,G,ne))),R=Math.min(l-1,Math.floor(Math.max(X,fe,ee))),Ye=Math.min(h-1,Math.floor(Math.max(te,G,ne))),Le=s&&!m?.9*r/Math.sqrt(Math.abs(pe)):0;for(let Ne=Ie;Ne<=Ye;Ne++)for(let Me=Oe;Me<=R;Me++){let lt=Me+.5-X,Se=Ne+.5-te,De=(lt*xe-Se*le)/pe,ht=(Se*H-lt*Y)/pe,at=1-De-ht;if(De<0||ht<0||at<0)continue;let C=Ne*l+Me,M=at*L[$+2]+De*L[U+2]+ht*L[j+2];if(M>=p[C]||O&&(M<-1||M>1))continue;let V=C*4,K=0;if(I){let ve=v[D]*2,re=v[D+1]*2,Te=v[D+2]*2,Ce=df(at*_[ve]+De*_[re]+ht*_[Te],w.wrapS),oe=df(at*_[ve+1]+De*_[re+1]+ht*_[Te+1],w.wrapT);K=4*(Math.floor(Ce*I.width)+Math.floor(oe*I.height)*I.width)}let ie=1;if(w.mode==="MASK"||w.mode==="BLEND"){let re=(P?at*P[v[D]]+De*P[v[D+1]]+ht*P[v[D+2]]:1)*w.opacity*(I?I.data[K+3]/255:1);if(w.mode==="MASK"?re<w.cutoff:re<.003)continue;w.mode==="BLEND"&&(ie=re)}p[C]=M;let Z=s&&!m&&Math.min(at,De,ht)<Le;for(let ve=0;ve<3;ve++){let re=at*z[$+ve]+De*z[U+ve]+ht*z[j+ve];f[V+ve]=Z?37:ky(re*(I?Py[I.data[K+ve]]:1)+(N?.[ve]??0))}f[V+3]=Math.round(ie*255)}}}d.putImageData(this.img,0,0)}dispose(){this.parts=[],this.img=null,this.depth=null}};var uf=Math.PI/180,Zo=(i,e,t)=>Math.max(e,Math.min(t,i));function Wa(i){let e=new Set;i.traverse(t=>{t.geometry?.dispose(),t.material&&e.add(t.material)});for(let t of e)t.map?.dispose(),t.dispose();i.removeFromParent()}function Ly(i){let e=new Vt;for(let[r,s,o]of[["position",i.positions,3],["normal",i.normals,3],["uv",i.uvs,2]])e.setAttribute(r,new Ct(s,o));e.setIndex(new Ct(i.indices,1));let t=new Ia(i.bitmap.data,i.bitmap.width,i.bitmap.height);t.colorSpace=At,t.magFilter=en,t.minFilter=Pn,t.anisotropy=4,t.generateMipmaps=!0,t.needsUpdate=!0;let n=new Qn({map:t,roughness:.91,metalness:0}),a=new It(e,n);return a.castShadow=a.receiveShadow=!0,a.userData.item=i,a}var eh;function Dy(i,e){if(!eh){let r=new Uint8Array(36864);for(let s=0;s<96;s++)for(let o=0;o<96;o++){let c=4*(o+s*96);r[c]=56,r[c+1]=36,r[c+2]=24,r[c+3]=Math.round(81*Math.max(0,1-((o-96*.5)**2+(s-96*.5)**2)/(9216*.25))**2)}eh=r}let t=new Ia(eh,96,96);t.magFilter=t.minFilter=en,t.colorSpace=At,t.needsUpdate=!0;let n=new It(new $n(Math.max(.18,i*1.55),Math.max(.18,e*1.52)),new Kn({transparent:!0,depthWrite:!1,map:t}));return n.rotation.x=-Math.PI/2,n.position.y=.021,n.renderOrder=1,n}function Fy(i){let e=[],t=new Map;return i.updateMatrixWorld(!0),i.traverseVisible(n=>{if(!n.isMesh||n.material?.transparent)return;let a=n.geometry.clone().applyMatrix4(n.matrixWorld),r=a.attributes,s=n.material.map?.image,{r:o,g:c,b:l}=n.material.color,h=s?.data?s:null;if(!h&&s?.getContext&&(h=t.get(s),!h)){let d=s.getContext("2d").getImageData(0,0,s.width,s.height);h={width:s.width,height:s.height,data:d.data},t.set(s,h)}e.push({positions:r.position.array,normals:r.normal.array,uvs:r.uv?.array,indices:a.index?.array||Uint32Array.from({length:r.position.count},(d,f)=>f),material:{base:[o,c,l],image:h,wrapS:33071,wrapT:33071,double:n.material.side===Gt,mode:n.material.alphaTest?"MASK":"OPAQUE",opacity:1,cutoff:n.material.alphaTest}}),a.dispose()}),e}var Ko=class{constructor(e,t={}){this.canvas=e,this.options=t,this.shot=t.shot,this.scene=new xr,this.ortho=this.camera=new wi(-1,1,1,-1,.025,90),this.wide=new zt(36,1,2.1,1400),this.small=!this.shot&&(matchMedia("(pointer:coarse)").matches||navigator.deviceMemory<4||navigator.hardwareConcurrency<4),this.objects=new Map,this.target=new W(0,.99,0),this.size=1,this.zoom=1,this.yaw=.59,this.pitch=.47,this.dirty=!0;let n;try{n=e.getContext("webgl2",{alpha:!0,antialias:!0,preserveDrawingBuffer:!!this.shot,powerPreference:"low-power"})}catch{}if(n){let a=this.render=new Vo({canvas:e,context:n,antialias:!0,alpha:!0,preserveDrawingBuffer:!!this.shot});a.shadowMap.enabled=!0,a.shadowMap.type=Xs,a.shadowMap.autoUpdate=!1;let r=this.sun=new ka(16774364,1.92);r.position.set(3.25,7,4.7),r.castShadow=!0;let s=this.shot?2048:matchMedia("(pointer:coarse)").matches?768:1280;r.shadow.mapSize.set(s,s),Object.assign(r.shadow.camera,{left:-4.4,right:4.4,bottom:-4.4,top:4.4,near:.1,far:20}),r.shadow.bias=-28e-5,r.shadow.normalBias=.007;let o=this.bounce=new ka(16774639,.79);o.position.set(-3.7,3,2);let c=this.sky=new Tr(16775921,16770261,1.68);this.scene.add(r,c,o),this.restore=()=>{this.land?.dispose(),this.land=null,this.dirty=!0,this.setDef&&this.prepareWorld(),this.draw()},e.addEventListener("webglcontextrestored",this.restore)}else this.cpu=new Fr(e);this.shot||(this.resize=new ResizeObserver(()=>this.draw()),this.resize.observe(e),this.bind())}prepareWorld(){if(this.options.transparent)return;if(clearTimeout(this.release),this.land)return this.land.loading;this.canvas.dataset.valley="loading";let e=this.land=this.render?new Xo(this.render,{shot:this.shot,small:this.small}):new qo;return e.loading.then(()=>{this.land!==e||!e.loaded||(this.dirty=!0,this.canvas.dataset.valley="ready",this.setDef?.spot&&this.background&&this.makeRoom(this.setDef),this.shot||this.draw())}).catch(t=>this.fallback(e,t)),e.loading}fallback(e,t){this.land===e&&(console.warn("Grug valley unavailable",t),e.dispose(),this.land=null,this.canvas.dataset.valley="unavailable",this.dirty=!0,this.shot||this.draw())}clear(){clearTimeout(this.release),this.land&&!this.shot&&(this.release=setTimeout(()=>{this.background||(this.land?.dispose(),this.land=null)},45e3)),this.background&&Wa(this.background),this.background=null,this.clearGuide();for(let e of this.objects.values())Wa(e);this.objects.clear(),this.dirty=!0}makeRoom(e){this.background&&Wa(this.background),this.background=hf(e,this.small,this.land?.flora),this.scene.add(this.background)}set(e,t,n=!0,a="scene"){let r=e?.id!==this.setDef?.id||a!==this.mode;this.setDef=e,this.mode=a,e&&this.prepareWorld(),this.camera=e?this.wide:this.ortho,this.render&&(this.sky.intensity=e?.kind==="Outdoors"?1.91:1.68,e?(this.sun.position.set(-5.42,5.78,5.42),this.bounce.position.set(4,3,3)):(this.sun.position.set(3.25,7,4.7),this.bounce.position.set(-3.7,3,2))),(r||!this.background)&&(this.makeRoom(e),this.scene.background=this.options.transparent?null:new Xe(wn(e)));let s=new Set;this.photos=t;for(let{r:o,m:c}of t){if(!c)continue;s.add(o.key);let l=this.objects.get(o.key);if(!l||l.userData.m!==c){l&&Wa(l),l=new kt,l.userData={m:c,key:o.key};let h=Ly(c);h.userData.key=o.key,l.add(h,Dy(c.dims[0],c.dims[2])),this.objects.set(o.key,l),this.scene.add(l)}if(e?.spot){let h=ku(e,c);l.position.set(0,h.level,h.z),l.scale.setScalar(h.scale),l.rotation.y=0}else l.position.set(e?o.x:0,0,e?o.z:0),l.rotation.y=e?o.turn*uf:0,l.scale.setScalar(1)}for(let[o,c]of this.objects)s.has(o)||(Wa(c),this.objects.delete(o));this.canvas.dataset.setting=e?.spot?e.kind==="Outdoors"?"garden":e.level?"display":"room":e?"collection":a,this.dirty=!0,this.clearGuide(),this.extent=t[0]?.m?.dims||[1,1,1],n||r?this.reset():this.draw()}reset(){let e=this.setDef;this.zoom=1;let t=e&&Ga(e);this.yaw=e?t.yaw:this.mode==="surface"?.19:.56,this.pitch=e?t.pitch:this.mode==="surface"?.37:.28,this.aim(),this.draw()}aim(){let e=this.setDef,[t,n,a]=this.extent||[1,1,1],r=e&&Ga(e);this.target.set(e?r.x:0,e?r.y:n*.48,0),this.size=e?r.span:Math.max(t,n,a,.09)}changeZoom(e){this.zoom=Zo(this.zoom*e,.59,3.6),this.draw()}focus(e){e&&(this.pitch=.56,this.yaw=.23,this.target.set(e.x,e.y+.08,e.z),this.zoom=Math.min(3,Math.max(1.15,this.size/(e.width*1.1))),this.draw())}clearGuide(){this.guide&&(Wa(this.guide),this.guide=null,this.dirty=!0)}showPlane(e,t){if(this.clearGuide(),!e){this.draw();return}let n=this.guide=new kt;this.scene.add(n);let a=[],r=e.width/e.cols,s=e.depth/e.rows;for(let l=0;l<e.cells.length;l++)if(e.cells[l]){let h=e.x-e.width/2+l%e.cols*r,d=e.z-e.depth/2+Math.floor(l/e.cols)*s;a.push(h,0,d,h,0,d+s,h+r,0,d,h+r,0,d,h,0,d+s,h+r,0,d+s)}let o=new Vt;o.setAttribute("position",new wt(a,3));let c=new It(o,new Kn({color:16767800,transparent:!0,opacity:.25,depthWrite:!1,side:Gt}));if(c.position.y=e.y+.006,n.add(c),t){let l=new It(new Mr(.048,.067,36),new Kn({color:412313,side:Gt,depthTest:!1,transparent:!0,depthWrite:!1}));l.rotation.x=-Math.PI/2,l.position.set(t[0],t[1]+.012,t[2]),l.renderOrder=10,n.add(l)}this.draw()}atPoint(e){let t=this.canvas.getBoundingClientRect(),n=new qe((e.clientX-t.x)/t.width*2-1,1-(e.clientY-t.y)/t.height*2),a=new Er;if(a.setFromCamera(n,this.camera),this.guide){let s=a.intersectObject(this.guide.children[0],!1)[0];if(s){this.options.onPlace?.(s.point);return}}let r=a.intersectObjects([...this.objects.values()].map(s=>s.children[0]),!1)[0];r&&this.options.onPick?.(r.object.userData.key)}bind(){let e=this.canvas,t=null,n=null,a=new Map;e.onpointerdown=r=>{if(!(r.button>0)){if(e.setPointerCapture(r.pointerId),a.set(r.pointerId,[r.clientX,r.clientY]),a.size>1){t=null,n=null;return}t={x:r.clientX,y:r.clientY,t:this.yaw,p:this.pitch,d:0}}},e.onpointermove=r=>{if(!a.has(r.pointerId))return;if(a.set(r.pointerId,[r.clientX,r.clientY]),this.moving=!0,a.size===2){let[c,l]=[...a.values()],h=Math.hypot(c[0]-l[0],c[1]-l[1]);n&&h>1&&this.changeZoom(h/n),n=h;return}if(!t)return;let s=r.clientX-t.x,o=r.clientY-t.y;t.d=Math.max(t.d,Math.hypot(s,o)),t.d>4&&(this.yaw=t.t-s*.009,this.pitch=Zo(t.p+o*.007,.06,1.42),this.draw())},e.onpointerup=r=>{t&&t.d<5&&this.atPoint(r),t=null,a.delete(r.pointerId),n=null,this.rest()},e.onpointercancel=r=>{t=null,a.delete(r.pointerId),n=null,this.rest()},e.onwheel=r=>{!r.ctrlKey&&!e.matches(":focus")||(r.preventDefault(),this.changeZoom(Math.exp(-r.deltaY*.0015)))},e.onkeydown=r=>{switch(r.key){case"ArrowLeft":this.yaw-=.16;break;case"ArrowRight":this.yaw+=.16;break;case"ArrowUp":this.pitch=Zo(this.pitch+.12,.08,1.38);break;case"ArrowDown":this.pitch=Zo(this.pitch-.12,.08,1.38);break;case"+":case"=":this.changeZoom(1.16);break;case"-":this.changeZoom(.86);break;default:return}r.preventDefault(),this.draw()}}rest(){this.moving&&(this.moving=!1,this.draw())}draw(){if(this.shot||this.sheet){this.paint();return}this.raf||document.hidden||(this.raf=requestAnimationFrame(()=>{this.raf=0,this.paint()}))}paint(){let e=this.sheet?.width||(this.shot?this.canvas.width:this.canvas.clientWidth),t=this.sheet?.height||(this.shot?this.canvas.height:this.canvas.clientHeight);if(!e||!t||!this.background)return;let n=this.camera,a=e/t,r=this.shot||this.sheet?1:Math.min(this.cpu?1:1.7,devicePixelRatio||1,1550/Math.max(e,t)),s=this.setDef?.kind==="Outdoors",o=this.setDef&&Ga(this.setDef,a,Math.max(0,Math.sin(this.pitch)-.18)),c=o?o.radius:14,l=Math.cos(this.pitch);n.position.set(c*l*Math.sin(this.yaw),c*Math.sin(this.pitch),c*l*Math.cos(this.yaw)).add(this.target),n.lookAt(this.target);let h;if(o)h=o.span;else{let[f,p,g]=this.extent||[1,1,1],x=f*Math.abs(Math.cos(this.yaw))+g*Math.abs(Math.sin(this.yaw)),m=l*p+(g*Math.abs(Math.cos(this.yaw))+f*Math.abs(Math.sin(this.yaw)))*Math.sin(this.pitch);h=1.19*Math.max(this.size*.9,m,x/a)}h/=this.zoom,n===this.wide?(n.fov=2*Math.atan(h/(2*c))/uf,n.aspect=a):(n.left=-h*a/2,n.right=h*a/2,n.top=h/2,n.bottom=-h/2),n.updateProjectionMatrix(),n.updateMatrixWorld(!0);let d=String(Math.cos(this.yaw)>.03)+String(Math.sin(this.yaw)>.03);d!==this.lastSide&&(this.dirty=!0,this.lastSide=d);for(let f of this.background?.children||[])f.name==="rear"&&(f.visible=Math.cos(this.yaw)>.03),f.name==="west"&&(f.visible=Math.sin(this.yaw)>.03);if(this.render){this.dirty&&(this.render.shadowMap.needsUpdate=!0),!this.shot&&(this.render.getPixelRatio()!==r||this.canvas.width!==Math.floor(e*r)||this.canvas.height!==Math.floor(t*r))?(this.render.setPixelRatio(r),this.render.setSize(e,t,!1)):this.shot&&this.render.setSize(e,t,!1);let f=!1;if(this.setDef&&this.land?.loaded)try{f=this.land.draw(n,this.background,this.objects,this.dirty,s,this.moving)}catch(p){this.fallback(this.land,p)}this.scene.background=this.options.transparent||f?null:new Xe(wn(this.setDef)),this.render.autoClear=!f,this.render.render(this.scene,n)}else{let f=this.background.children.filter(p=>p.visible&&p.name).map(p=>p.name).join("|");if(this.dirty||this.face!==f){let p=this.setDef&&this.land?.loaded?this.land.parts:[];this.cpu.set([...p,...Fy(this.scene)]),this.face=f}this.canvas.style.background=this.setDef?"#c2dcf3":wn(this.setDef),this.cpu.draw(new ot().multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),n.matrixWorldInverse,e,t,r,!1,!1)}this.dirty=!1}photograph(e,t,n){if(this.canvas.closest("dialog")?.open)return!1;this.raf&&cancelAnimationFrame(this.raf),this.raf=0,this.sheet=n;try{if(this.set(e,t,!0,"scene"),e&&!this.land?.loaded)throw Error("The landscape is unavailable.");if(this.render?.getContext().isContextLost())throw Error("3D preview interrupted.");let a=n.getContext("2d");return this.cpu&&e&&(a.fillStyle="#c2dcf3",a.fillRect(0,0,n.width,n.height)),a.drawImage(this.canvas,0,0,n.width,n.height),!0}finally{this.sheet=null,this.clear(),this.setDef=null,this.photos=[]}}destroy(){this.raf&&cancelAnimationFrame(this.raf),this.resize?.disconnect(),this.clear(),clearTimeout(this.release),this.restore&&this.canvas.removeEventListener("webglcontextrestored",this.restore),this.land?.dispose(),this.land=null,this.render?.dispose(),this.cpu?.dispose()}};function ff(i){let e=document.createElement("canvas"),t=200,n=160,a=t/n,[r,s,o]=i.dims,c=1.15*Math.max((.9*r+.42*o)/a,.956*s+.275*(.92*o+.42*r)),l=new wi(-c*a*.5,c*a*.5,c*.5,-c*.5,.01,75);l.position.set(3.8,s*.5+2.7,8.15),l.lookAt(0,s*.5,0),l.updateMatrixWorld(!0);let h=new Fr(e);h.set([{...i,material:{base:[1.1,1.07,1.04],image:i.bitmap,wrapS:33071,wrapT:33071}}]),h.draw(new ot().multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse),l.matrixWorldInverse,t,n,1,!1,!1),h.dispose();let d=e.getContext("2d");return d.globalCompositeOperation="destination-over",d.fillStyle="#efefef",d.fillRect(0,0,t,n),e.toDataURL("image/webp",.86)}var pf=[37,27,37,37,17,17,37,37,17,37,37,37,19,37,17,33,37,26,20,37,30,17,30,24,37,21,37,17,23,37,33,17,27,17,37,17,32,37,37,37,37,37,36,25,17,17,37,17,37,37,19,36,17,17,37,29,37,37,30,37,17,37,37,29,32,19,17,26,37,37,37,37,37,37,37,37,26,37,31,37,26,28,27,37,36,36,30,25,36,37,34,30,36,17,36,32,37,33,23,33,27,21,37,37,36,36,36,36,31,36,30,20,36,35,32,17,36,23,31,36,36,36,35,36,36,36,35,31,36,22,31,36,27,36,30,37,30,36,17,33,36,19,31,36,36,33,25,32,30,36,30,23,33,25,37,37,37,17,34,37,36,37,37,36,35,38,37,37,21,17,30,26,37,25,37,33,33,30,37,20,20,24,37,36,37,37,37,19,37,37,37,37,37,37,37,18,37,37,37,37,37,37,37,37,37,37,37,37,37,37,36,37,33,37,36,37,37,37,37,37,37,29,37,37,37,37,37,37,38,37,17,17,37,17,17,17,28,37,17,35,36,17,29,32,17,17,36,25,17,37,17,37,17,17,17,27,37,19,18,37,36,17,17,17,17,37,17,24,37,30,17,37,17,17,37,37,37,37,37,37,37,37,29,37,22,17,36,29,37,27,17,36,17,32,17,17,37,17,27,26,37,17,17,31,37,34,33,37,17,17,35,22,37,37,37,29,32,30,29,32,29,33,23,30,24,37,27,27,21,26,28,22,26,26,37,27,29,30,37,37,37,25,36,37,37,37,37,37,37,37,37,37,36,37,36,37,29,24,30,25,27,27,25,37,28,30,36,37,35,38,38,37,36,37,37,37,37,37,37,36,37,23,37,37,37,34,37,37,37,26,30,36,20,17,37,37,37,26,17,17,18,37,37,33,37,37,33,36,37,37,37,37,34,37,35,37,37,37,37,37,31,30];var gf=i=>"background-position:"+i%8*100/7+"% "+(i>>3)*100/3+"%";function By(i){if(i.photo)return'<i class="paper-art" style="'+gf(i.id==="blockbed"?30:31)+'"></i>';let e=i.cell;return'<i class="family-art" style="background-image:url(./media/goods-'+Math.floor(e/100)+".webp);background-position:"+e%10*100/9+"% "+Math.floor(e%100/10)*100/9+'%"></i>'}var th=i=>(100*i).toFixed(2)+"%";function mf(i,e,t,n){return'<span class="guide-item" style="left:'+th(e)+";top:"+th(t)+";width:"+th(n)+'">'+By(i)+"</span>"}function zy(i,e,t){let{x:n,y:a,radius:r,span:s,yaw:o,pitch:c}=t,l=Math.cos(o),h=Math.sin(o),d=Math.cos(c),f=Math.sin(c),p=e.x-n,g=l*p-h*e.z,x=h*p+l*e.z,m=r-d*x+f*a,u=r/(m*s),y=e.size,S=Math.max(.093,Math.min(.455,y*u*.96)),b=.5+(d*a+f*x)*u,T=i.items[e.id],v=T.photo?.41:pf[T.cell]*.01,A=b-S*(v*1.067-.058);return{id:e.id,x:.5+g*u*.75,y:A,width:S,near:m}}function Or(i,e){let{set:t,recipe:n}=e,a=t||ii(i,n),r=Nu(a),s=Ga(Pu(r)),o=t?t.items.map(c=>zy(i,c,s)).sort((c,l)=>l.near-c.near).map(c=>mf(i.items[c.id],c.x,c.y,c.width)).join(""):mf(i.items[n.id],.5,a.level?.519:.53,a.level?.645:.756);return'<span class="room-guide" data-context="'+a.template+'" aria-hidden="true" style="'+gf(r)+'">'+o+"</span>"}var ja=matchMedia("(pointer:coarse)").matches,bf=i=>'<span class="samples" aria-hidden="true">'+i.map(e=>'<i style="background:'+e+'"></i>').join("")+"</span>";function yf(i,e,t){let n=new WeakMap,a=new Set,r=new Map,s=new Map,o=(ja?5:11)*1024*1024,c=(ja?5:12)*1024*1024,l=0,h=0,d=!1,f,p=!1,g=null,x=!1,m=document.createElement("canvas"),u=()=>x||document.hidden||p||!!document.querySelector("dialog[open]");function y(U,j){let X=U.get(j);return X&&(U.delete(j),U.set(j,X)),X}function S(U,j,X,te){for(;U.size&&X()>j;){let fe=U.keys().next().value,G=U.get(fe);U.delete(fe),te(G)}}function b(U,j){if(s.has(U))return;let X=j.bitmap.data.byteLength+j.positions.byteLength+j.normals.byteLength+j.indices.byteLength+j.uvs.byteLength;X>c||(s.set(U,{m:j,bytes:X}),h+=X,S(s,c,()=>h,te=>{h-=te.bytes}))}function T(U,j){let X=r.get(U);X&&(l-=X.bytes,r.delete(U),URL.revokeObjectURL(X.url));let te=URL.createObjectURL(j);return r.set(U,{url:te,bytes:j.size}),l+=j.size,S(r,o,()=>l,fe=>{l-=fe.bytes,URL.revokeObjectURL(fe.url)}),te}let v=U=>a.has(U)&&U.isConnected&&!u();function A(){if(g&&v(g)){let X=g.getBoundingClientRect();if(X.bottom>0&&X.top<innerHeight)return g}let U=null,j=1/0;for(let X of a){if(!X.isConnected){a.delete(X);continue}let te=X.getBoundingClientRect();if(!te.width||!te.height||te.top>innerHeight+650||te.bottom<-345)continue;let fe=Math.max(0,Math.min(innerHeight,te.bottom)-Math.max(0,te.top)),G=(fe?Math.max(0,1-fe/te.height)*500+Math.abs(te.top-innerHeight*.25)*.1:1600+(te.bottom<0?-te.bottom:te.top-innerHeight))+(X.hasAttribute("data-family")?280:0);G<j&&(U=X,j=G)}return U}function P(U=70){d||f||u()||!a.size||(f=setTimeout(()=>{f=null,L()},U))}function _(U){z?.unobserve(U),a.delete(U),g===U&&(g=null)}async function w(U,j){let X=new Image;if(X.alt="",X.className="snapshot",X.decoding="async",X.src=j,await X.decode(),!U.isConnected)return;U.querySelector(".proof").replaceChildren(X),U.dataset.state="ready",U.dataset.render="scene",_(U)}function I(U,j){U.isConnected&&(_(U),U.dataset.state="failed",U.querySelector("[data-retry]").hidden=!1,U.querySelector(".progress-label").textContent="Preview unavailable",U.querySelector("[data-retry]").title=String(j?.message||"Try again"))}function N(U,j){n.set(U,j);let X=y(r,j.key);if(X){w(U,X.url).catch(te=>I(U,te));return}z?z.observe(U):(a.add(U),P())}async function L(){if(d||u())return;let U=A();if(!U)return;let j=n.get(U);d=!0;try{let X=j.set||null,te=X?$r(i,X):[j.recipe],fe=[],G=X||ii(i,j.recipe),ee=t();ee.prepareWorld()?.catch(()=>{});for(let H=0;H<te.length;H++){if(!v(U)||A()!==U)return;let Y=te[H],le=ci(Y),xe=y(s,le)?.m;xe||(U.dataset.state="working",U.querySelector(".progress-label").textContent=X?"Rendering "+(H+1)+" / "+te.length:"Rendering\u2026",xe=await e.preview(Y,void 0,te.slice(H+1,H+(ja?2:3))),b(le,xe)),fe.push({r:Y,m:xe})}if(!v(U)||(await ee.prepareWorld(),!v(U)))return;if(!ee.land?.loaded)throw Error("Landscape unavailable");if(await new Promise(H=>requestAnimationFrame(H)),!v(U)||A()!==U||(m.width=X?ja?360:480:ja?300:360,m.height=m.width*(X?.75:.8),!ee.photograph(G,fe,m)))return;let ne=await new Promise(H=>m.toBlob(H,"image/webp",.89));if(!ne?.size)throw Error("Could not draw a thumbnail");!x&&U.isConnected&&await w(U,T(j.key,ne))}catch(X){!x&&U.isConnected&&I(U,X)}finally{d=!1,U.dataset.state==="working"&&(U.dataset.state="queued",U.querySelector(".progress-label").textContent="Style preview"),P(32)}}let z=typeof IntersectionObserver=="function"?new IntersectionObserver(U=>{for(let{target:j,isIntersecting:X}of U)X&&j.isConnected&&j.dataset.state!=="ready"?a.add(j):a.delete(j);P()},{rootMargin:ja?"260px 0px 420px":"330px 0px 630px"}):null;z||addEventListener("scroll",()=>P(100),{passive:!0});let O=document.querySelector("#list");function D(U){let j=U.target.closest(".edition");!j||!a.has(j)||(g=j,P(0))}O.addEventListener("pointerover",U=>{U.pointerType==="mouse"&&D(U)}),O.addEventListener("focusin",D);let $=U=>{g&&!g.contains(U.relatedTarget)&&(g=null)};O.addEventListener("pointerout",$),O.addEventListener("focusout",$),O.addEventListener("click",U=>{let j=U.target.closest("[data-retry]");if(!j)return;let X=j.closest(".edition");X.dataset.state="queued",j.hidden=!0,X.querySelector(".progress-label").textContent="Style preview";let te=r.get(n.get(X).key);te&&(URL.revokeObjectURL(te.url),l-=te.bytes,r.delete(n.get(X).key)),N(X,n.get(X)),X.querySelector(".tile").focus({preventScroll:!0})});for(let U of document.querySelectorAll("dialog"))U.addEventListener("close",()=>P(200));return document.addEventListener("visibilitychange",()=>P(120)),addEventListener("pagehide",U=>{if(p=!0,!U.persisted){x=!0,z?.disconnect(),clearTimeout(f);for(let j of r.values())URL.revokeObjectURL(j.url);r.clear(),s.clear(),a.clear()}}),addEventListener("pageshow",()=>{p=!1,P()}),{register:N,reset(){g=null,z?.disconnect(),a.clear()},cached:U=>y(s,ci(U))?.m,still:U=>{let j=y(r,U);return j?'<img alt="" class="screen-shot" src="'+Ve(j.url)+'">':""}}}var Hy=[["Rooms","house"],["Studios","scissors"],["Gardens","sprout"],["Outdoors","tree"]],Vy=[["Furniture","house"],["Housewares","box"],["Kitchen & bath","bucket_fill"],["Pantry","shopping_bag"],["Lamps","light"],["Ceramics","beaker"],["Plush figures","paw_print"],["Toys","cat"],["Knitting & sewing","scissors"],["Art studio","palette"],["Model workshop","hammer"],["Study","desktop"],["Houseplants","sprout"],["Flowers","stars"],["Trees","tree"],["Garden","sprout"],["Stone & minerals","pickaxe"],["Gems & idols","gem"]],Gy={bedroom:"A patchwork bed, a bedside lamp and a late-night mug.",gallery:"Three decorative swords on wooden stands, with a bench and a cluster of crystals.",bathroom:"A tidy vanity, soft towels and an almost spotless clawfoot tub.",kitchen:"Breakfast for two, with a few jars to spare.",plants:"Six potted plants for the sunniest spot in the house.",gems:"A pocket-sized quarry of crystals, stones and carved idols.",lounge:"A spot in the sun for a sofa and a very good book.",knitting:"Colourful yarn, a favourite chair and a project on the go.",display:"A shelf of soft friends. Assemble it your way.",grove:"Blossoms, bamboo and a bench beneath the branches.",ceramics:"A potter\u2019s workspace, from wheel to glazed vase.",sew:"A corner for fabric, thread and small repairs.",laundry:"A place to fold, sort and put everything away."},xf={Rooms:"At home",Studios:"Hobbies & craft",Gardens:"Plant rooms",Outdoors:"Outside"};function vf(i,e,t){let n=Object.values(i.items),a=[0,12,2,7,3,4,6,5,1],r="sets",s="",o="",c="featured",l=0,h=!1,d=n.map(G=>{let ee=uc(i,G.id),ne=Bn(ee,i);return{k:G,r:ee,title:ne,words:[ne,G.name,G.category,G.group,G.words,G.id].join(" ")}});for(let G of Dt)G.keywords=[G.name,G.title,G.room,G.search,...G.items.flatMap(ee=>[i.items[ee.id].name,ee.label,...(ee.items||[]).map(ne=>i.items[ne.id].name)])].join(" ");function f(){let G=(ne,H,Y,le,xe=0,pe="")=>`<button data-section="${H}" data-value="${Ve(ne)}" class="aisle ${pe}" aria-pressed="${!o&&s===ne&&r===H}">${et(le==="light"?"stars":le)}<span>${Ve(Y)}</span>${xe?" <small>"+xe+"+</small>":""}</button>`,ee=`<h3>Collections</h3>${G("","sets","All room sets","grid_fine",Dt.length,"parent")}${Hy.map(([ne,H])=>G(ne,"sets",xf[ne],H,Dt.filter(Y=>Y.kind===ne).length)).join("")}
  <button class="design-card" data-piece="dshelves"><img width="768" height="576" alt="" src="./media/display.webp?v=valley03"><span>Build a cabinet ${et("arrow_right")}</span></button>
  <h3>Individual pieces</h3>${G("","pieces","All pieces","cube",n.length,"parent")}${Vy.map(([ne,H])=>G(ne,"pieces",ne,H,n.filter(Y=>Y.category===ne).length)).join("")}`;ae("#aisles").innerHTML=ee,ae("#filter-groups").innerHTML=ee}function p(){let G=Dt[a[l]];if(s||o||r!=="sets"){ae("#feature").innerHTML="";return}ae("#feature").innerHTML=`<article class="hero" style="--pic:${wn(G)}">
   <div class="info"><span class="eyebrow">Featured room &nbsp;/&nbsp; Set ${G.number}</span>
   <h2>${Ve(G.title)}</h2><p>${Ve(Gy[G.id])}</p>
   <button class="btn black" data-set="${G.id}">Explore ${G.items.length} pieces ${et("arrow_right")}</button>
   <div class="pager">${Hn("arrow_left","Previous room",'data-step="-1"')}<span>${G.name}</span>${Hn("arrow_right","Next room",'data-step="1"')}</div></div>
   <button class="feature-art" data-set="${G.id}" aria-label="Explore ${Ve(G.name)}"><img src="./media/${G.id}.webp?v=valley03" width="768" height="576" fetchpriority="high" alt="${Ve(G.title)}"></button>
  </article>
  <div class="strap"><span>${et("gift")}Free experimental studio</span><span>${et("box")}Static floor d\xE9cor</span><span>${et("beaker")}In-game placement unverified</span></div>`}function g(G){return`<button class="tile set" data-set="${G.id}"><span class="tile-art" style="background-color:${wn(G)}">${oa(G)}</span>
  <span class="tile-copy"><span class="eyebrow">${G.name} \xB7 ${G.number}</span><b>${Ve(G.title)}</b><span>${G.room} \xB7 ${G.items.length} pieces</span>${et("arrow_up_right")}</span></button>`}let x=ae("#list"),m=ae("#more"),u=new Map,y=new Map,S=(G,ee)=>G.localeCompare(ee,"en",{sensitivity:"base"}),b=(G,ee)=>c==="title"?S(G.title,ee.title):c==="many"?ee.items.length-G.items.length:0,T=(G,ee)=>c==="title"?S(G.k.name,ee.k.name):c==="many"?ee.k.rows.length-G.k.rows.length:0,v,A,P=G=>{let ee=G.key;u.set(ee,G),y.has(ee)||(y.size>=1800&&y.delete(y.keys().next().value),y.set(ee,G))};function _(G){let{set:ee,recipe:ne,key:H,way:Y,colours:le,base:xe}=G,pe=ee?'<span class="eyebrow">'+Ve(ee.name)+"</span><b>"+Ve(ee.title)+"</b><span>"+Ve(ee.room)+" \xB7 "+ee.items.length+" pieces</span>":ir(ne,i)+"<span>"+(xe?i.items[ne.id].rows.length+" designs":Ve(i.items[ne.id].labels?.[ne.variant]||Y)+" \xB7 "+ns(ne.price))+"</span>",Oe=ee?ee.title:Bn(ne,i),Ie=ee?'data-set="'+H+'"':'data-piece="'+(xe?ne.id:H)+'" data-product="'+ne.id+'"',R=xe?"data-family":"data-generated",Ye=ee||ii(i,ne);return'<article class="edition" '+R+'="'+H+'" data-context="'+Ye.template+'" data-state="queued"><button class="tile '+(ee?"set":"unit")+'" '+Ie+'><span class="proof" style="--paper:'+(ee?wn(ee):"#e8f0fc")+'">'+Or(i,G)+'<span class="progress-label" aria-hidden="true">Style preview</span></span><span class="tile-copy">'+pe+(ee?bf(le):et("arrow_up_right"))+'</span></button><button class="retry" hidden data-retry aria-label="Retry preview of '+Ve(Oe)+'">'+et("arrows_clockwise")+"Retry</button></article>"}let w=G=>({set:G,key:G.id,colours:G.colours,words:[G.id,G.name,G.title,G.room].join(" ")});function I(){let G=v.rooms;for(;G.length;){let ee=v.roomAt++,ne=G[ee%G.length],H=1+Math.floor(ee/G.length),Y=vc(i,ne,H);if(!u.has(Y.id))return w(Y)}}function N(){let G=v.makers;for(;G.length;){let ee=v.itemAt++,ne=G[ee%G.length].k,H=1+Math.floor(ee/G.length),Y=xc(i,ne.id,H);if(!u.has(Y.key))return{...Y,k:ne,words:[Y.key,Bn(Y.recipe,i),Y.way,ne.labels?.[Y.recipe.variant]].join(" ")}}}function L(G,ee,ne=!1){let H="",Y=[],le=new Map,xe=R=>(P(R),Y.push(R),_(R));for(let R of G)H+=R.set?xe(R):g(R);if(G.length&&ee.length&&ne&&(H+='<h3 class="subhead">Individual pieces</h3>'),ee.length){let R=ee.map(Ye=>{if(Ye.recipe)return xe(Ye);let Le={k:Ye.k,key:Ye.r.key,recipe:Ye.r,base:!0};return Y.push(Le),le.set(Le.key,Le),_(Le)}).join("");v.solo&&!ne?x.querySelector(".products").insertAdjacentHTML("beforeend",R):H+='<div class="products">'+R+"</div>"}H&&x.insertAdjacentHTML("beforeend",H);let pe=v.solo?x.querySelector(".products"):x;if(Y.length)for(let R of pe.querySelectorAll(".edition:not([data-mounted])"))R.dataset.mounted="",t.register(R,R.dataset.generated?u.get(R.dataset.generated):le.get(R.dataset.family));v.total+=G.length+ee.length,x.dataset.batch=String(v.batch),v.total||(x.innerHTML='<div class="nothing">'+et("magnifying_glass")+"<h3>No match in this showroom</h3>"+Kt("Browse all sets","grid_fine",'data-section="sets" data-value=""')+"</div>");let Oe=o?"Results":xf[s]||s||(r==="sets"?"All room sets":"All pieces"),Ie=Math.max(v.base,v.total);ae("#heading").innerHTML=Ve(Oe)+' <span aria-label="'+Ie+(v.canGrow?" or more":"")+'">'+tr(Ie)+(v.canGrow?"+":"")+"</span>",ne||(ae("#arrived").textContent=ee.length+G.length+" more designs added. "+v.total+" shown.")}function z(G=!1){if(!v?.canGrow||v.appending||!G&&(document.hidden||document.querySelector("dialog[open]")||h))return;v.appending=!0;let ee=v.total,ne=v;try{let H=v.rooms.length&&v.makers.length,Y=[],le=[],xe=v.rooms.length?H?3:6:0,pe=v.makers.length?H?8:12:0;for(let Ie=0;Ie<xe;Ie++)Y.push(I());let Oe=v.goods.slice(v.start,v.start+Math.floor(pe*2/3));v.start+=Oe.length;for(let Ie=0;Ie<pe-Oe.length;Ie++)le.push(N());le.push(...Oe),c!=="featured"&&(Y.sort((Ie,R)=>b(Ie.set,R.set)),le.sort(T)),v.batch++,L(Y,le),G&&x.querySelectorAll(".tile")[ee]?.focus({preventScroll:!1})}catch(H){console.warn("Showroom pagination",H),ae("#arrived").textContent="More designs could not load. Select Show more to retry.",h=!0,ae("#auto").textContent="Resume automatic loading"}finally{requestAnimationFrame(()=>{ne.appending=!1})}}function O(){A?.disconnect(),A=null,t.reset(),u.clear(),x.replaceChildren(),m.replaceChildren(),f(),p();let G=Dt.filter(Ie=>o?nr(Ie.keywords,o):r==="sets"&&(!s||Ie.kind===s)),ee=d.filter(Ie=>o?nr(Ie.words,o):r==="pieces"&&(!s||s===Ie.k.category));c==="featured"&&G.length>2&&G[G.length-1]?.id==="gallery"&&G.splice(1,0,G.pop()),G.sort(b),ee.sort(T);let ne=Qa.filter(Ie=>o?nr([Ie.title,Ie.room,Ie.search,Ie.kind].join(" "),o):r==="sets"&&(!s||s===Ie.kind)),H=["blockbed","armchair","sofa","bench","plmonstera","potteryvase","plrose","knitbasket","sworddisplay","coffeetable","trgemstone","monsterpenguin","dresser","knitpouf","knitchair","plblossom"],Y=[...ee],le=Ie=>{let R=H.indexOf(Ie.id);return R<0?100:R};c==="featured"&&Y.sort((Ie,R)=>le(Ie.k)-le(R.k));let xe=o?[...y.values()].filter(Ie=>nr(Ie.words,o)).slice(-12):[],pe=[...G,...xe.filter(Ie=>Ie.set)],Oe=[...xe.filter(Ie=>Ie.recipe),...ee.slice(0,24)];if(c!=="featured"&&(pe.sort((Ie,R)=>b(Ie.set||Ie,R.set||R)),Oe.sort(T)),v={rooms:ne,goods:ee,makers:Y,roomAt:0,itemAt:0,start:Math.min(24,ee.length),total:0,batch:0,base:G.length+ee.length+xe.length,appending:!1,solo:!ne.length&&!pe.length&&!!Oe.length,canGrow:!!(ne.length||Y.length)},ae("#order").lastElementChild.textContent=r==="pieces"&&!o?"Most designs":"Most pieces",ae("#order").title="Sort the collection and each new group of designs",v.canGrow)if(m.innerHTML='<div class="loader">'+Kt("Show more","plus","data-more","primary")+'<button class="page-mode" id="auto">'+(h?"Resume automatic loading":"Pause automatic loading")+'</button><button class="page-mode" data-top>Back to top</button></div><span role="status" class="visually" id="arrived"></span>',ae("#auto").onclick=()=>{h=!h,ae("#auto").textContent=h?"Resume automatic loading":"Pause automatic loading",h||z(!0)},typeof IntersectionObserver=="function"){let Ie=v;A=new IntersectionObserver(R=>{v===Ie&&R.some(Ye=>Ye.isIntersecting)&&z()},{rootMargin:"0px 0px "+(matchMedia("(pointer:coarse)").matches?540:820)+"px"}),A.observe(m)}else ae("#auto").hidden=!0;L(pe,Oe,!0),!v.total&&v.canGrow&&z(!0)}document.addEventListener("click",G=>{let ee=G.target.closest("button");if(!ee||ee.closest("#studio,#cart,#receipt"))return;let ne=ee.dataset;if("step"in ne){l=(l+Number(ne.step)+a.length)%a.length,p(),ae('#feature [data-step="'+ne.step+'"]').focus({preventScroll:!0});return}if("section"in ne){r=ne.section,s=ne.value,o="",ae("#find").value="",ae("#filter-panel").close(),O(),window.scrollTo(0,0);return}if("set"in ne||"piece"in ne){ae("#filter-panel").close();let H=u.get(ne.set||ne.piece);H?e(H.set||null,H.recipe||null):e(ne.set?Dt.find(Y=>Y.id===ne.set):null,ne.piece?uc(i,ne.piece):null);return}"more"in ne&&z(!0),"top"in ne&&(window.scrollTo(0,0),ae(".sign").focus({preventScroll:!0}))});let D=ae(".g-nav"),$=()=>ae("#ready").style.setProperty("--bar-height",D.getBoundingClientRect().height+"px");$(),typeof ResizeObserver=="function"&&new ResizeObserver($).observe(D);let U=ae("#jump"),j=0,X=()=>{j=0,A&&v?.canGrow&&!h&&m.getBoundingClientRect().top<=innerHeight+100&&z()},te=()=>{let G=scrollY>innerHeight*.92;U.hidden===G&&(U.hidden=!G),!j&&A&&!h&&(j=requestAnimationFrame(X))};addEventListener("scroll",te,{passive:!0}),te(),ae("#filter").onclick=()=>ca(ae("#filter-panel")),ae("#find").oninput=G=>{o=es(G.target.value),O(),window.scrollTo(0,0)},ae("#order").onchange=G=>{c=G.target.value,O()},ae("#ready").hidden=!1,ae("#loading").hidden=!0,O();let fe=new URLSearchParams(location.search).get("set");if(fe){let G=Dt.find(ee=>ee.id===fe)||_c(i,fe);G&&e(G,null)}}var $o="/grug-flatpack/";var Wy=new Set(["plants","hobby-pottery","hobby-sewing","hobby-knitting","hobby-painting","hobby-model-kits","hobby-aquariums","hobby-stained-glass","shelf","displays","monsters","fixtures","terrain","treasure","globes","kitchen","computers","workplaces"]),jy=new Set(["computers","displays","fixtures","hobby-aquariums","hobby-knitting","hobby-model-kits","hobby-painting","hobby-pottery","hobby-sewing","hobby-stained-glass","shelf","treasure","workplaces"]);function Xy(i,e,{node:t,pos:n,nrm:a,uv:r,idx:s,set:o}){if(jy.has(i)&&t!=null){let c=e?.[t]?.pivot;if(!c||c.length!==3||!Array.from(c).every(Number.isFinite))throw Error("Invalid part pivot.");if(c[0]||c[1]||c[2]){let l=n.slice();for(let h=0;h<l.length;h+=3)l[h]+=c[0],l[h+1]+=c[1],l[h+2]+=c[2];n=l}}return{pos:n,nrm:a,uv:r,idx:s,set:o}}var Ln=[],Xa=[],qy=0,Yy=matchMedia("(pointer:coarse)").matches,Jy=navigator.hardwareConcurrency<=2||navigator.deviceMemory<=2,ih=Jy?1:Yy?2:Math.min(3,Math.max(1,(navigator.hardwareConcurrency||4)-1));function ah(i){let e=Ln.indexOf(i);e>=0&&Ln.splice(e,1),clearTimeout(i.timer),i.w.terminate()}function _f(){for(let i of Xa.splice(0))i.fail(new DOMException("Cancelled","AbortError"));for(let i of[...Ln])i.job?.fail(new DOMException("Cancelled","AbortError")),ah(i)}function Zy(i){let e=Ln.find(r=>!r.job&&r.pack===i);if(e)return e;if(Ln.length>=ih){let r=Ln.find(s=>!s.job);if(!r)return null;ah(r)}let t=i==="plants"?$o+"greenhouse.js":"/asset-studio/gens/"+i+".js",n=new Worker(t,{name:"Grug "+i}),a={pack:i,w:n,job:null};return Ln.push(a),a}function nh(){for(;Xa.length;){let i=Xa[0],e;try{e=Zy(i.pack)}catch(r){Xa.shift(),i.fail(r);continue}if(!e)break;Xa.shift(),e.job=i;let t=e.w,n=r=>{e.job===i&&(e.job=null,ah(e),i.fail(Error(r)),nh())};e.timer=setTimeout(()=>n("This design took too long. Try a different variation."),65e3),t.onerror=r=>{r.preventDefault(),n(r.message||"The generator could not open. Check your connection.")},t.onmessage=({data:r})=>{if(!(r.id!==i.id||e.job!==i)){if(r.err){n(r.err.split(`
`)[0]);return}if(r.ask){n("A dependent model is unavailable in this edition.");return}if(r.r)try{let{prims:s,S:o,px:c}=r.r,l={prims:s.map(h=>Xy(i.pack,r.r.nodes,h)),S:o,px:c};clearTimeout(e.timer),e.job=null,Ln.splice(Ln.indexOf(e),1),Ln.push(e),i.ok(l),nh()}catch{n("This preset has no complete painted model. Try another design.")}}};let a=i.pack==="plants";t.postMessage({id:i.id,op:"make",q:{...i.q,quick:!a,software:a,whole:!1,file:!1},wide:!1,size:1})}}async function Mf(i,e){if(!Wy.has(i))throw Error("Unknown generator.");return new Promise((t,n)=>{Xa.push({id:++qy,pack:i,q:e,ok:t,fail:n}),nh()})}function rh(i,e=new Set){if(i&&typeof i=="object")if(i instanceof ArrayBuffer)e.add(i);else if(ArrayBuffer.isView(i))e.add(i.buffer);else for(let t of Object.values(i))rh(t,e);return[...e]}var Qo=class{constructor(e){this.lib=e,this.id=0,this.pending=new Map}start(){let e=this.w=new Worker($o+"assembly.js?v=1f2a7847dc",{name:"Grug assembly"});e.onmessage=async({data:t})=>{if(t.kind==="source"){try{let a=await Mf(t.pack,t.q);e.postMessage({kind:"source",id:t.id,raw:a},rh(a))}catch(a){e.postMessage({kind:"source",id:t.id,error:a.message})}return}let n=this.pending.get(t.id);if(n){if(t.kind==="progress"){n.progress?.(t.message);return}this.pending.delete(t.id),t.kind==="fail"?(console.warn("Flatpack:",t.error,t.where),n.fail(Error(t.error))):n.ok(t.data)}},e.onerror=t=>{t.preventDefault(),this.dispose(t.message||"The local workshop needs to restart. Try again.",!0)},this.w.postMessage({kind:"init",lib:this.lib,lanes:ih,small:matchMedia("(pointer:coarse)").matches})}send(e,t,n){if(!this.w)try{this.start()}catch(s){return Promise.reject(s)}let a=++this.id,r=new Promise((s,o)=>{this.pending.set(a,{ok:s,fail:o,progress:n,kind:e}),this.w.postMessage({kind:e,id:a,...t})});return r.cancel=()=>this.cancel(a),r}preview(e,t,n=[]){return this.send("preview",{recipe:e,next:n},t)}pack(e,t){return this.send("package",{items:e},t)}cancel(e){let t=this.pending.get(e);t&&(this.pending.delete(e),t.fail(new DOMException("Cancelled","AbortError")),this.w?.postMessage({kind:"cancel",id:e}))}dispose(e="Cancelled",t=!1){for(let n of this.pending.values())n.fail(t?new Error(e):new DOMException(e,"AbortError"));this.pending.clear(),this.w?.terminate(),this.w=null,_f()}};var Sn=ae("#studio"),oh=ae("#cart"),tn=ae("#controls"),ta=ae("#items"),nc=!1,yt,Wr,cn,ft=null,Nt=[],Ke="scene",jr=0,ri=-1,nt={},Jt=[],qa=null,St=null,Br=0,Ef=0,Xr,qr=null,Af="",ec=!1,Cf=new Map,pt=()=>Nt[jr],If=()=>cn??=new Ko(ae("#room"),{onPick:$y,onPlace:ex}),Rf=()=>JSON.stringify(Nt.map(({r:i,on:e})=>({r:i,on:e})));function Uf(){if(!qr||!Nt.length||ri>=0)return;let i=Rf();i!==Af&&Cf.set(qr,i)}function Pf(i,e,t){if(i&&!i.generated&&!ec)return oa(i);let n=!ec&&t<0&&(i||!e?.key.startsWith("r4-"))?Xr.still(i?.id||e?.key):"",a=i&&ec?{...i,items:oi().map(r=>r.r)}:i;return n||'<div class="model-progress">'+Or(yt,{set:a,recipe:e})+"<span>Preparing the 3D preview</span></div>"}var oi=()=>Nt.filter(i=>i.on),sh=(i,e,t)=>Math.min(t,Math.max(e,i)),wf=(i,e="")=>({r:ki(i),m:null,key:null,on:!0,shot:e,error:"",before:null}),ln=(i="")=>{let e=ae("#problem");e.hidden=!i,e.textContent=i};function Sf(i,e){i.dataset.default===void 0&&(i.dataset.default=i.innerHTML),i.innerHTML=e||i.dataset.default}function Hr(i,e=!1){ae("#status").textContent=i,ae("#status").classList.toggle("working",e)}function Ky(){ts(".amount").forEach(i=>i.textContent=Jt.length)}function ch(i,e=null,t=-1){if(St)return;Uf(),ac(),nc=!1,ft=i,ri=t,jr=0,qr=t<0?ft?.id||e.key:null;let n=Cf.get(qr);ec=!!n,Nt=n?JSON.parse(n).map(({r:a,on:r})=>({...wf(a),on:r})):(ft?$r(yt,ft):[e]).map(a=>wf(a)),Af=Rf(),nc=!!(ft?.generated&&!Xr.still(ft.id)),ft||(e=Nt[0].r),nt={group:0,u:0,v:0,child:null,spot:"host.top"},Ke=ft?"scene":"piece",ae("#project").textContent=ft?ft.title:Bn(e,yt),ae("#project-type").textContent=ft?ft.name+" \xB7 "+ft.room:yt.items[e.id].category,ae("#ref").textContent=ft?ft.number:"01",ae("#ref").classList.toggle("long",!!ft&&ft.number.length>2),ae("#studio [data-bag]").hidden=ri>=0,ae("#still").innerHTML=Pf(ft,e,t),ae("#still").hidden=!1,ae("#scene").style.background=wn(ft||ii(yt,e)),ln(),ca(Sn),If(),cn.clear(),cn.prepareWorld()?.catch(()=>{}),ft&&!oi().length&&na(!0),si(!0),Ti()}function $y(i){if(Ke!=="scene"||St)return;let e=Nt.findIndex(t=>t.r.key===i);e>=0&&Vr("piece",e)}function Vr(i,e=jr){!Nt[e]||St||i==="surface"&&!Nt[e].m?.surfaces?.length||(jr=e,Ke=i,i==="surface"&&(nt={child:pt().r.decor[0]?.uid,spot:"host.top",u:0,v:0,group:0}),ln(),si(!0),na(!0),Ti())}function Ya(){let i=Ke==="scene"?oi():[pt()],e=!!St||!i.length||i.some(n=>!n.m||n.key!==ci(n.r)||n.error)||i.some(n=>!li(n.r.price)),t=i.length;ae("#put").disabled=e,ae("#take").disabled=e,ae("#put").innerHTML=et("shopping_bag")+(ri>=0?"Save to cart":"Add "+(t||"")+" to cart"),ae("#take").innerHTML=et("arrow_down_to_bracket")+(St?"Preparing\u2026":"Download .package"),ae("#take").title="Export "+t+" selected "+(t===1?"object":"objects")+" as one .package",ae("#disclaimer").textContent="Experimental \xB7 Static floor d\xE9cor \xB7 In-game placement unverified",ae("#units").textContent=Ke==="scene"?oi().length+" of "+Nt.length:pt().m?pt().m.dims.map(n=>n.toFixed(2)).join(" \xD7 ")+" tiles":""}function si(i=!1){let e=i?0:tn.scrollTop,t=[...tn.querySelectorAll("details[open]")].map(r=>r.className),n=pt();if(!n)return;if(tn.innerHTML=Ke==="scene"?Dh(Nt,ft,yt):Ke==="surface"?Vh(n,yt,nt):Hh(n,jr,yt,ft,ri),!i)for(let r of tn.querySelectorAll("details"))t.includes(r.className)&&(r.open=!0);let a=(r,s,o)=>`<button data-mode="${r}" aria-pressed="${Ke===r}">${et(o)}${Ve(s)}</button>`;ae("#modes").innerHTML=(ft?a("scene","Room","house"):"")+(ft||Ke==="surface"?a("piece","Piece","cube"):'<span class="eyebrow">1 piece \xB7 scenery excluded</span>')+(Ke!=="scene"&&n.m?.surfaces?.length?a("surface","Style surface","move"):""),ft||(ae("#project").textContent=Bn(n.r,yt)),tn.scrollTop=e,Ya(),Ke==="surface"&&Ac(n,nt)}function ic(){if(Ke!=="surface")return;let{plane:i,placement:e}=An(pt(),nt);cn.showPlane(i,e?.position||[i.x+i.width*.5*nt.u,i.y,i.z+i.depth*.5*nt.v])}function na(i=!1){let e=Ke==="scene"?oi():[pt()],t=e.filter(a=>a.m),n=Ke==="scene"?ft:Ke==="piece"?ii(yt,pt().r):null;ae("#scene").style.background=wn(n),ae("#still").hidden=!!(t.length||!e.length),!t.length&&e.length&&(ae("#still").innerHTML=Pf(Ke==="scene"?n:null,pt().r,ri)),cn.set(n,t,i,Ke),ic()}function ac(){clearTimeout(Ef),Br++,qa?.cancel?.(),qa=null}var zr=i=>i.m&&i.key===ci(i.r)&&!i.error;function Qy(){!Sn.open||Ke!=="scene"||ae("#still").hidden||(nc=!0,oi().some(zr)&&na(!1))}for(let i of["pointerdown","wheel","keydown"])ae("#room").addEventListener(i,Qy,{capture:!0});function Ti(){if(!Sn.open||St||qa)return;let i=Ke==="scene"?oi():[pt()],e=i.filter(l=>!zr(l)&&!l.error),t=e.find(l=>!l.r.decor.length&&l.r.arrange!=="bed"&&["furniture","packshack"].includes(yt.items[l.r.id].pack))||e[0];if(!t){Ya();let l=i.find(d=>d.error);if(l){ln(l.error),ae("#problem").insertAdjacentHTML("beforeend",' <button type="button" class="link" data-rebuild>Retry</button>'),Hr("Retry or choose a different design");return}let h=Ke==="surface"?"Tap a surface to place":Ke==="scene"?"Drag to orbit \xB7 Select a piece":"Drag to orbit \xB7 Pinch to zoom";Hr(i.length?cn.cpu?"Software preview \xB7 "+h:h:"Select a piece to add it to the room");return}let n=++Br,a=ci(t.r),r=i.filter(zr).length,s=l=>{n===Br&&Sn.open&&Hr((i.length>1?r+1+"/"+i.length+" \xB7 ":"")+l,!0)};s("Generating "+On(t.r,yt));let o=Xr.cached(t.r),c=qa=o?Promise.resolve(o):Wr.preview(t.r,s,i.filter(l=>l!==t&&!zr(l)&&!l.error).slice(0,3).map(l=>l.r));c.then(l=>{if(!(n!==Br||!Sn.open||a!==ci(t.r))){t.m=l,t.key=a,t.before=ki(t.r),t.error="";try{t.shot=ff(l);let h=tn.querySelector('.open-part[data-edit="'+Nt.indexOf(t)+'"] .thumb');if(h){let d=new Image;d.src=t.shot,d.className="thumb",d.alt="",h.replaceWith(d)}}catch{}Ke==="surface"&&!l.surfaces.length&&(Ke="piece"),Ke!=="scene"&&pt()===t&&si(),(Ke!=="scene"||nc||i.every(zr)||ae("#still").hidden)&&na(!1)}}).catch(l=>{if(l.name==="AbortError"||n!==Br)return;let h=On(t.r,yt)+" \xB7 "+l.message;if(t.before){let d=t.r.price;t.r=ki(t.before),t.r.price=d,Ke==="surface"&&!t.r.decor.some(f=>f.uid===nt.child)&&(nt.child=null),ln(h+" Restored the previous design.")}else t.error=h,ln(h);si(),na()}).finally(()=>{qa===c&&(qa=null,Ti())}),Ya()}function Dn(i,e=!1){if(St)return;let t=pt();ac(),ln(),i(t.r),t.error="",t.shot="",si(e),Hr("Updating preview",!0),Ef=setTimeout(Ti,65)}function Nf(i,e){if(Ke!=="surface"||St)return;let{c:t}=An(pt(),nt),n={u:Math.round(sh(i,-1,1)*100)/100,v:Math.round(sh(e,-1,1)*100)/100};if(!t){Object.assign(nt,n),Ac(pt(),nt),ic();return}Dn(()=>Object.assign(t,n))}function ex(i){if(Ke!=="surface")return;let{plane:e}=An(pt(),nt);Nf(2*(i.x-e.x)/e.width,2*(i.z-e.z)/e.depth)}function Qi(){return Ke==="surface"?An(pt(),nt).c:pt().r}function Tf(i,e=!1){if(pt().r.decor.length>=24){ln("Up to 24 accessories fit in one display.");return}let{c:t,plane:n,slot:a}=An(pt(),nt),r=pt().r,s=r.decor.reduce((h,d)=>Math.max(h,parseInt(d.uid.slice(1),10)),0)+1,o=t?t.u:nt.u,c=t?t.v:nt.v;t&&(o+=.48,o>.92&&(o=-.72));let l=e?ki(t):ra(yt,{id:i,size:Math.min(.32,Math.max(.11,n.depth*.65))},s);Object.assign(l,{uid:"p"+s,u:o,v:c,parent:a.parent,surface:n.id}),nt.child=l.uid,Dn(()=>r.decor.push(l),!0)}function tx(){let i=pt().r,e=new Set([nt.child]);for(let n of i.decor)e.has(n.parent)&&e.add(n.uid);let{c:t}=An(pt(),nt);nt.spot=t.parent+"."+t.surface,nt.u=t.u,nt.v=t.v,nt.child=null,Dn(()=>{i.decor=i.decor.filter(n=>!e.has(n.uid))},!0)}function nx(i,e){Dn(t=>{if(i==="preset"){t.cabinet=hc(e),dc(yt,t);return}if((i==="rows"||i==="cols")&&(e=Number(e)),t.cabinet[i]=e,i==="rows")for(let n of t.decor)n.parent==="host"&&n.surface!=="top"&&Number(n.surface.slice(1))>=e&&(n.surface="top");if(i==="cols")for(let n of t.decor)n.parent==="host"&&n.surface!=="top"&&(n.u=sh(n.u,-.94,.94))})}function ix(i){i==="reset"?cn.reset():cn.changeZoom(i==="in"?1.16:1/1.16)}Sn.addEventListener("click",i=>{let e=i.target.closest("button");if(!e||St)return;let t=e.dataset;if("rebuild"in t){for(let n of Nt)n.error="";ln(),Ti();return}if("edit"in t&&Vr("piece",Number(t.edit)),"style"in t&&Vr("surface"),"mode"in t&&t.mode!==Ke&&Vr(t.mode),"all"in t){for(let n of Nt)n.on=t.all==="true";si(),na(!1),Ti()}"related"in t&&ch(Dt.find(n=>n.id===t.related)),"view"in t&&ix(t.view),"focus"in t&&cn.focus(An(pt(),nt).plane),"tint"in t&&Dn(()=>{let n=Qi();n.tint=t.tint||null,!t.tint&&n.finish&&(n.finish="original")}),"add"in t&&Tf(t.add),"del"in t&&tx(),"copy"in t&&Tf(Qi().id,!0),"alone"in t&&hh([pt()],"item")});tn.addEventListener("input",i=>{let e=i.target,t=e.dataset;if("slide"in t){let n=e.closest("label").querySelector("output");n.textContent=e.value+n.dataset.unit}"price"in t&&(Nt[+t.price].r.price=e.valueAsNumber,Ya())});tn.addEventListener("change",i=>{if(St)return;let e=i.target,t=e.dataset,n=e.value;if("choose"in t){let a=Nt[+t.choose];if(a.on=e.checked,!a.on&&Ke!=="scene"){Vr("scene");return}a.on&&(a.error=""),ln(),si(),na(!1),Ti()}else if("price"in t)li(e.valueAsNumber)||(e.value="0",Nt[+t.price].r.price=0,ln("Use a whole Simoleon amount from 0 to 999,999. Reset to \xA70.")),Ya();else if("frame"in t)nx(t.frame,n);else if("slide"in t)Dn(()=>{Qi()[t.slide]=Number(n)});else if("change"in t)Dn(()=>{let a=Qi();t.change==="variant"?(a.variant=Number(n),a.edits={}):a[t.change]=e.type==="checkbox"?e.checked:n});else if("param"in t)Dn(()=>{Qi().edits[t.param]=n});else if("colour"in t)Dn(()=>{Qi().tint=n});else if("who"in t)nt.child=n||null,si(),ic();else if("where"in t){nt.spot=n,nt.u=nt.v=0;let a=Qi();if(a){let[r,s]=n.split(".");Dn(()=>Object.assign(a,{parent:r,surface:s,lift:0,u:0,v:0}))}else si(),ic()}else"clutter"in t&&(nt.group=Number(n),ae("#clutter").innerHTML=Ec(yt,nt.group))});var Gr;tn.addEventListener("pointerdown",i=>{let e=i.target.closest("#map canvas");!e||St||(e.setPointerCapture(i.pointerId),Gr=e)});tn.addEventListener("pointerup",i=>{if(!Gr)return;let e=Gr.getBoundingClientRect();Gr=null,Nf(2*(i.clientX-e.left)/e.width-1,2*(i.clientY-e.top)/e.height-1)});tn.addEventListener("pointercancel",()=>{Gr=null});function rc(){if(St)return;let i=Jt.length;ae("#bag-title").textContent="Your cart \xB7 "+i,ta.innerHTML=i?`<p class="muted">${i} ${i===1?"entry":"separate entries"} in one .package. The \xA7 amounts are Simoleons.</p>
  <div class="parts">${Jt.map((e,t)=>Tc(e,t,yt,!0)).join("")}</div>
  <div class="bag-tools">${Kt("Keep browsing","plus","data-dismiss")}${Kt("Save recipe","floppy_disk","data-recipe")}</div>
  <p class="muted">This cart only lasts for this visit. Save the recipe to reopen it here.</p>`:`<div class="nothing">${et("shopping_bag")}<h3>Your cart is empty</h3><p>Add a room set or choose individual pieces.</p>${Kt("Browse","grid_fine","data-dismiss")}</div>`,ta.insertAdjacentHTML("beforeend",'<label class="load-json">'+et("folder_open")+' Open recipe<input id="read-file" type="file" accept=".json,application/json"></label>'),ae("#bag-status").textContent="",ae("#download").disabled=!i,ca(oh),Ky()}function ax(){if(St)return;let i=Ke==="scene"?oi():[pt()];if(ri<0&&i.length+Jt.length>32){ln("One package fits up to "+32+" pieces. Download your cart or choose fewer items.");return}let e=i.map(t=>({r:ki(t.r),shot:t.shot||""}));ri>=0?Jt[ri]=e[0]:Jt.push(...e),Sn.close(),rc()}ta.addEventListener("input",i=>{let e=i.target;"bagPrice"in e.dataset&&(Jt[+e.dataset.bagPrice].r.price=e.valueAsNumber,ae("#download").disabled=Jt.some(t=>!li(t.r.price)))});ta.addEventListener("change",i=>{let e=i.target;"bagPrice"in e.dataset&&!li(e.valueAsNumber)&&(e.value="0",Jt[+e.dataset.bagPrice].r.price=0,ae("#bag-status").textContent="Use a whole Simoleon price from 0 to 999,999. Reset to \xA70.",ae("#download").disabled=!1),e.id==="read-file"&&e.files?.length&&rx(e.files[0])});ta.addEventListener("click",i=>{let e=i.target.closest("button");if(!e||St)return;let t=e.dataset;"bagEdit"in t&&(Sn.open&&oh.close(),ch(null,Jt[+t.bagEdit].r,+t.bagEdit)),"remove"in t&&(Jt.splice(+t.remove,1),rc()),"recipe"in t&&kf(Jt,"GRUG-Cart")});function lh(i,e,t){let n=new Blob([e],{type:t}),a=document.createElement("a");a.download=i,a.href=URL.createObjectURL(n),document.body.append(a),a.click(),a.remove(),setTimeout(()=>URL.revokeObjectURL(a.href),18e4)}function kf(i,e){let t={format:lc,version:1,generators:yt.rev,items:i.map(n=>n.r)};lh(e+".json",JSON.stringify(t,null,2),"application/json")}async function rx(i){try{if(i.size>15e5)throw Error("This recipe is too large.");let e=JSON.parse(await i.text());if(e?.version!==1||e.format!==lc||e.generators!==yt.rev||!Array.isArray(e.items)||!e.items.length)throw Error("Choose a GR\xDCG FLATPACK recipe made with this catalogue.");if(e.items.length+Jt.length>32)throw Error("Free up space in the cart first. One package holds "+32+" items.");let t=e.items.map(n=>({r:Ch(yt,n)}));Jt.push(...t),rc(),ae("#bag-status").textContent="Added "+t.length+" saved pieces."}catch(e){ae("#bag-status").textContent=e instanceof SyntaxError?"Choose a valid recipe file.":e.message}}function sx(i){return i==="cart"?"GRUG-FLATPACK-Cart":Ke==="scene"&&i!=="item"?"GRUG-FLATPACK-"+ft.id:"GRUG-FLATPACK-"+pt().r.id}var ea=null;async function hh(i,e){if(St||!i.length)return;let t=e==="cart",n=sx(e),a=n+".package",r=l=>{t?ae("#bag-status").textContent=l:Hr(l,!0)},s=i.map(l=>({r:ki(l.r)}));if(s.some(l=>!li(l.r.price)))return;ac(),ln();let o=t?oh:Sn,c=t?ae("#download"):ae("#take");o.querySelector(".pay").setAttribute("aria-busy","true"),(t?ta:tn).inert=!0,t||(ae("#put").disabled=!0),c.disabled=!0,Sf(c,et("hourglass")+"Packing\u2026"),r("Preparing your package");try{let h=await(St=Wr.pack(s.map(g=>g.r),r)),{bytes:d,count:f,items:p}=h;ea={base:n,picks:s,bytes:d},lh(a,d,"application/octet-stream"),ae("#done-title").textContent="Package prepared",ae("#details").innerHTML=`<div class="delivery">${et("delivery_box")}<div><b>${Ve(a)}</b><p>${(d.length/1048576).toFixed(2)} MB \xB7 ${f} resources</p></div></div>
   <p>${p.length} decorative ${p.length===1?"object":"objects"} \xB7 Floor placement only</p>
   <ol class="readout">${p.map(g=>`<li><span>${Ve(g.title)}</span><b>${ns(g.price)}</b></li>`).join("")}</ol>
   <p class="note">${et("beaker")}<span>The package passed local file checks. In-game appearance and placement are still unverified.</span></p>
   <div class="instructions"><h3>Try it in a test save</h3><p>Move the .package into <b>Documents / Electronic Arts / The Sims 4 / Mods</b>. Enable <b>Custom Content and Mods</b> in Game Options \u2192 Other and restart the game. Script mods aren\u2019t needed.</p>
   <p>Search Build/Buy for <b>${Ve(p[0].title.split(" \xB7 ")[0])}</b>. Remove older copies before retesting a fresh export.</p></div>
   <div class="bag-tools">${Kt("Download again","arrow_down_to_bracket","data-repeat","primary")}${Kt("Save recipe","floppy_disk","data-remember")}</div>`,ca(ae("#receipt")),ae("#details").scrollTop=0,t&&(ae("#bag-status").textContent="Your .package is ready.")}catch(l){l.name!=="AbortError"&&(t?ae("#bag-status").textContent=l.message:ln(l.message))}finally{St=null,c.disabled=!1,Sf(c),o.querySelector(".pay").removeAttribute("aria-busy"),(t?ta:tn).inert=!1,Sn.open&&(Ya(),Ti())}}ae("#details").addEventListener("click",i=>{ea&&(i.target.closest("[data-repeat]")&&lh(ea.base+".package",ea.bytes,"application/octet-stream"),i.target.closest("[data-remember]")&&kf(ea.picks,ea.base))});ae("#put").onclick=ax;ae("#take").onclick=()=>hh(Ke==="scene"?oi():[pt()],"selected");ae("#download").onclick=()=>hh(Jt,"cart");for(let i of ts("[data-bag]"))i.onclick=()=>{St||rc()};for(let i of ts("dialog")){let e=()=>{if(St){St.cancel?.();return}i.close()};i.addEventListener("click",t=>{t.target.closest("[data-dismiss]")&&e()}),i.addEventListener("cancel",t=>{St&&(t.preventDefault(),e())}),i.addEventListener("close",()=>{i.open||(i===Sn&&(Uf(),qr=null,ac(),cn?.clear(),Nt=[],tn.innerHTML="",cn&&(cn.photos=[])),i.id==="receipt"&&(ea=null),document.documentElement.classList.toggle("in-fp",!!ae(".fp dialog[open]")))})}async function ox(){try{let i=await fetch("./shelf.json");if(!i.ok)throw Error("Could not load the showroom catalogue.");yt=await i.json(),Wr=new Qo(yt),Xr=yf(yt,Wr,If),vf(yt,ch,Xr)}catch(i){ae("#loading").hidden=!1,ae("#loading").textContent="The showroom could not open. Reload this page to try again.",console.error(i)}}window.addEventListener("pagehide",i=>{i.persisted||(Wr?.dispose(),cn?.destroy())});ox();})();
