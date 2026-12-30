(()=>{var zo="GR\xDCG FLATPACK";var Wl=[["Oat","#e8d6ac"],["Sage","#779c79"],["Ochre","#efa638"],["Coral","#ca6043"],["Lagoon","#488389"],["Ink","#403c3d"],["Rose","#dd95a2"],["Cloud","#faf2e1"],["Oak","#b88555"],["Fig","#735666"]],Pr=[["Oak","oak","#c38a59"],["Walnut","walnut","#82503a"],["Cream","cream","#e9dab8"],["White","white","#f5eee0"],["Mint","mint","#99c6a7"],["Pine","pine","#e1b06f"],["Blue","blue","#384e97"],["Red","red","#b5462f"],["Teal","teal","#29756e"],["Ink","charcoal","#464447"]];var Ur=["\xC4lv","V\xE5r","N\xF6rr","Myll","Bj\xF6r","\xD6rn","\xD6st","Fj\xE4rr","Tuv","Gr\xE5n","L\xF6v","R\xE4v","H\xE4ll","M\xE5n","Bl\xE5n","Fj\xE4ll","P\xE4r","Ljun","Sk\xE4r","Ull","Sval","Yrv","R\xF6nn","\xD6rv","T\xF6rn","Dagg","Gran","Fr\xF6","Gyll","Knopp","Kvist","Moln","Bris","Vind","Tind","Sol","Tj\xE4rn","Kl\xF6v","Nyck","S\xE4l"],Bo=["a","eri","\xF6","i","e","y","\xE5n","an","vi","\xF6ri","si","eli","un","ka","mo","adi","ju","in","ne","ala","\xE5","mi","ula","ri"],Vl=["linn","vik","dal","lund","n\xF6","by","ryd","holm","mo","ve","sj\xF6","li","ska","n\xE4s","\xE5s","rum","valla","bo","fors","b\xE4ck","und","tr\xE4","stig","ving","natt","bry","\xF6","n\xE4s","l\xF6v","hag","is","g\xE5rd"],Bu=i=>{let e=2166136261;for(let t of i)e=Math.imul(e^t.charCodeAt(0),16777619);return e^=e>>>13,e=Math.imul(e,2246822507),(e^e>>>16)>>>0},zu=i=>Ur[i%Ur.length]+Bo[Math.floor(i/Ur.length)%Bo.length]+Vl[Math.floor(i/Ur.length/Bo.length)%Vl.length];function Ho(i,e=0,t=""){let n=Bu([i,t,e].join("|"));return zu(n)}var _i=i=>i.charAt(0).toUpperCase()+i.slice(1);function Ln(i,e){let t=i.label||e.items[i.id].name;return i.pot&&i.pot!=="none"&&!i.label&&(t="potted "+t),t}function Mi(i,e){return Ho(i.id,i.variant,i.arrange||i.key)+" \xB7 "+Ln(i,e)}function ka(i){return JSON.stringify([i.id,i.variant,i.edits,i.size,i.tint,i.finish,i.pot,i.arrange,i.cabinet,i.smallLOD,i.decor])}function Nr(i,e){return i.control.map(t=>e.controls[t])}function jl(i,e){let t=e.items[i.id],n=t.rows[i.variant];if(!n)throw Error("Choose an available design.");return{prop:t.prop,seed:n[0],params:{...Object.fromEntries(t.keys.map((a,r)=>[a,n[r+1]])),...t.fix,...i.edits}}}var Gl={blockbed:2.47,sworddisplay:1.85,sofa:2.74,armchair:1.12,loveseat:1.96,chair:.94,diningtable:2.24,coffeetable:1.37,stool:.61,barstool:.9,dshelves:1.66,dcupboard:1.34,nightstand:.64,dresser:1.41,ottoman:.87,sidetable:.67,sideboard:1.85,cabinet:1.55,bookshelf:1.95,bench:1.61,ffloorlamp:1.66,fbathtub:1.77,fsink:1.08,ftoilet:.93,fshower:2.13,fstove:1.05,ffridge:1.98,fbin:.62,knitshelf:1.67,knitladder:1.54,knitbasket:.54,knitpouf:.68,knitlamp:1.53,knitchair:1.02,knittable:1.22,knitrug:1.76,plgrass:.43,plmonstera:1.18,plfern:.88,plaloe:.68,plsunflower:1.25,pllavender:.82,plblossom:2.62,plbamboo:2.18,trarch:2.42,trspires:1.96,trboulders:1.29,trslabs:1.55,potteryvase:.57,potterymug:.2,potteryjar:.27,artcanvas:1.06,arteasel:1.78,shouseholdtissues:.28,shouseholdtowels:.31,spharmacycream:.19,spharmacypaste:.2,idol:.54};function Vo(i){return Gl[i.id]?Gl[i.id]:["Trees","Fruit trees"].includes(i.group)?2.45:i.pack==="plants"?.85:i.pack==="monsters"?.43:i.pack==="terrain"?1.04:i.pack==="shelf"?.28:/rack|shelf|cabinet|floor lamp|table|tall|display|desk|cupboard|easel|ladder|dryer|washing machine|workbench|trolley|kiln|potter.s wheel/.test(i.name)?1.47:i.category==="Furniture"?.95:/chair|stool|bin|box|basket|bucket|globe|towel|lamp|guitar|machine|cart|case|tub/.test(i.name)?.67:.34}function Go(i="friends"){let e={friends:["monsterpenguin","knityarn","monstersheep","potterybowl","monsterhedgehog","potteryvase"],spa:["sewingfolded","shouseholdtowels","potteryjar","spharmacycream","shouseholdtissues","potterybowl"],pantry:["sgroceriescoffee","potteryjar","sgroceriesjam","potterybowl","potterymug","potteryvase"],minerals:["idol","trgemstone","trcrystals","potteryjar","idol","trgemstone"],empty:[]},t={};for(let[n,a]of(e[i]||[]).entries())t[Math.floor(n/2)+"-"+n%2]={id:a,offset:0,variant:null};return{preset:i,rows:3,cols:2,frame:i==="friends"?"pine":i==="spa"?"white":"oak",back:i==="minerals"?"charcoal":i==="spa"?"mint":"cream",cells:t}}function Xl(i,e,t){let n=i.items[e.id];if(!n)throw Error("Unknown product "+e.id);let a=e.size??Vo(n);return{schema:1,key:t,id:n.id,variant:e.variant??n.cover,edits:{...e.edits},size:a,price:e.price??Math.max(5,Math.round(a*14)*5),tint:e.tint??null,finish:"original",pot:e.pot??(n.group==="Leafy plants"?"cream":"none"),smallLOD:!1,cabinet:n.id==="dshelves"?Go(e.cabinet||"friends"):null,arrange:e.arrange||"",label:e.label||"",decor:[],x:e.x||0,z:e.z||0,turn:e.turn||0}}function ti(i){return typeof i=="number"&&Number.isInteger(i)&&i>=0&&i<=999999}var Ee=(i,e,t,n,a,r=0,s={},o={})=>({id:i,price:e,x:t,z:n,size:a,turn:r,edits:s,...o}),Ot=(i,e,t,n,a="cream",r=null,s=45,o={})=>Ee(i,s,e,t,n,0,o,{pot:a,tint:r}),et=(i,e,t,n,a=0,r={},s={})=>({id:i,u:e,v:t,size:n,angle:a,edits:r,...s}),wi={hard:"oak",second:"ash",metal:"brass"},Fa={...wi,cloth:"linen",accent:"ivory",pattern:"plain",pattern2:"plain"},Dr=(i,e,t,n,a=0)=>Ee("dshelves",195,e,t,n,a,{},{cabinet:i}),Bt=[{id:"bedroom",number:"01",name:"S\xD6MNELI",title:"Bedside retreat",room:"Bedroom",kind:"Rooms",search:"bedroom bed quilt pack shack minecraft clutter nightstand bedroom furniture reading sleeping dresser bedside accessories plants",look:"honey",items:[Ee("nightstand",90,-1.67,-1.13,.78,0,{...wi,style:"shaker",drawers:!0,round:.15},{label:"lamp nightstand",arrange:"reading",items:[et("ftablelamp",-.38,-.2,.48,12,{style:"cloth",base:"gourd",shade:"drum",pattern:"plain",main:"mustard",extra:"ivory",light:"off",wear:.05}),et("potterymug",.52,.4,.145,6,{glaze:"celadon"})]}),Ee("blockbed",260,-.48,-.58,2.47,0,{},{variant:1}),Ee("dresser",170,1.66,-1.66,1.62,0,{...wi,style:"plain",round:.16,drawers:!0},{label:"bedside dresser",arrange:"dresser",items:[et("potteryvase",-.57,-.16,.46,0,{glaze:"shino"}),et("potteryjar",-.08,.23,.24,0,{glaze:"floating blue"}),et("artsketchbook",.5,.07,.36,-12)]}),Ee("knitpouf",55,1.6,.23,.71,-20,{swatch:"rust orange",style:"knitted"}),Ot("plfern",-2,.57,1.22,"cream","#d3a267",60),Ee("knitbasket",35,.99,1.24,.58,5,{style:"wicker",palette:"hearth"})]},{id:"bathroom",number:"02",name:"V\xC5RSIVA",title:"Morning vanity",room:"Bathroom",kind:"Rooms",search:"bathroom clutter soap vanity bathroom accessories toiletries hand cream storage mirror towels",look:"sea",items:[Ee("dcupboard",145,-.73,-1.65,1.73,0,{style:"drawers",main:"mint",second:"cream",height:.87,length:1.74,depth:.61},{label:"toiletry vanity",arrange:"vanity",items:[et("spharmacycream",-.74,.16,.235),et("spharmacypaste",-.49,-.06,.235),et("potterybowl",.04,.02,.38,0,{glaze:"shino"}),et("shouseholdtissues",.66,.05,.305,-7)]}),Dr("spa",1.32,-1.68,1.84),Ee("fbathtub",290,-1.45,.35,2.04,90,{style:"clawfoot",extra:"mint",main:"white",wear:.06}),Ee("knitladder",85,2.19,-.47,1.55,-47,{palette:"fjord"}),Ot("plaloe",1.7,.7,.94,"clay","#fff2dd",35),Ee("sewingstool",50,.32,.16,.64,12,{palette:"nordic"},{label:"towel stool",arrange:"folded",items:[et("sewingfolded",0,0,.43,7)]})]},{id:"kitchen",number:"03",name:"K\xD6RNIVA",title:"Pantry breakfast",room:"Kitchen",kind:"Rooms",search:"kitchen counter top clutter countertop accessories jars kitchenware crockery storage dishes fruit housewares",look:"lemon",items:[Ee("dcupboard",155,-.61,-1.65,2.05,0,{style:"drawers",main:"oak",second:"cream",height:.88,length:2.04,depth:.63},{label:"kitchen counter",arrange:"cook",items:[et("potteryjar",-.7,-.16,.36,2,{glaze:"white gloss"}),et("potteryjar",-.43,.16,.27,0,{glaze:"celadon"}),et("potterybowl",.01,.1,.338,0,{glaze:"sunflower"}),et("sgroceriescoffee",.47,-.14,.33,8),et("potterymug",.73,.43,.166,7)]}),Dr("pantry",1.29,-1.73,1.87),Ee("ffridge",205,-2.165,-1.55,1.91,0,{main:"mint",extra:"white",wear:.05}),Ee("diningtable",155,.13,.56,1.69,0,{...wi,shape:"round",style:"pedestal"},{label:"breakfast table",arrange:"breakfast",items:[et("potterypitcher",-.38,-.23,.34,0,{glaze:"copper green"}),et("sproduceapples",.3,.12,.42,10),et("potteryplate",-.23,.42,.28)]}),Ee("chair",65,1.46,.89,1,-96,{...Fa,color:"mustard"}),Ee("barstool",45,-1.27,.6,.91,79,{...Fa,color:"sage"})]},{id:"plants",number:"04",name:"L\xD6VS\xC4LI",title:"Indoor garden",room:"Indoor plants",kind:"Gardens",search:"plants potted houseplants indoor plant collection foliage monstera fern bamboo aloe flowers plant living room",look:"leaf",items:[Ot("plmonstera",-.86,-.58,1.69,"clay","#c97f5e",85),Ot("plfern",1.34,-.69,1.26,"cream","#f5eace",60),Ot("plaloe",.05,.97,.79,"clay","#71a399",35),Ot("plbamboo",.38,-1.36,2.32,"cream","#e7bc6a",110),Ot("pllavender",1.36,.65,.9,"cream","#ddded3",45),Ot("plrose",-1.39,.84,1.03,"cream","#e7ab80",65,{flowerColor:"coral"})]},{id:"gems",number:"05",name:"GL\xD6MSTEN",title:"Crystal hollow",room:"Gems & idols",kind:"Outdoors",search:"geology gems gemstones rocks crystals quartz amethyst decorative idols garden stone garden jewelry natural history display",look:"dusk",items:[Ee("trgemstone",135,-.88,-.49,2.15,16,{mineral:"amethyst",form:"boulder",style:"slate",rockTone:"grey",rich:1}),Ee("trcrystals",105,1.35,-.55,1.58,-15,{tone:"teal",form:"outcrop",style:"granite",rockTone:"grey"}),Ee("trboulders",35,.16,1.19,1.33,-12,{style:"granite",tone:"grey",moss:.67,count:3,cover:"none",width:3.4,depth:2.3,height:1.56}),Ee("idol",90,-1.51,.91,.91,15,{figure:"owl",stuff:"jade",second:"wood",eyes:!0},{label:"owl carving"}),Ee("idol",75,1.55,.91,.79,-21,{figure:"cat",stuff:"wood",second:"jade",eyes:!0},{label:"cat carving"}),Ee("trgemstone",95,.47,-1.31,1.17,29,{mineral:"topaz",form:"split",style:"slate",rockTone:"grey",rich:1})]},{id:"lounge",number:"06",name:"BJ\xD6RNELV",title:"Sunroom lounge",room:"Living room",kind:"Rooms",search:"living room furniture chair sofa couch coffee table comfortable reading",look:"orange",items:[Ee("sofa",285,-.26,-1.165,2.74,0,{...Fa,style:"track arm",color:"terracotta",accent:"butter",pillows:!0}),Ee("armchair",130,-1.85,.48,1.19,61,{...Fa,style:"mid century",color:"mustard",accent:"ivory",pillows:!0}),Ee("coffeetable",115,.01,.53,1.5,0,{...wi,shape:"oval",style:"four legs"},{label:"coffee table",arrange:"lounge",items:[et("potteryvase",-.35,-.1,.29,0,{glaze:"celadon"}),et("artsketchbook",.33,.04,.33,-11)]}),Ee("ffloorlamp",75,-2.14,-1.1,1.75,0,{style:"tripod",main:"ivory",extra:"mustard",wear:.05}),Ee("bookshelf",185,1.87,-1.43,1.91,0,{...wi,books:!0,style:"classic"}),Ot("plmonstera",1.8,.435,1.36,"cream","#ecd08f",65)]},{id:"knitting",number:"07",name:"ULLAVIND",title:"Knitting nook",room:"Knitting studio",kind:"Studios",search:"yarn furniture wool crafts knitting crafts room chair baskets balls handmade",look:"rose",items:[Ee("knitshelf",205,-.65,-1.43,1.92,0,{style:"cubes",palette:"candy",full:.91,painted:!1}),Ee("knitchair",155,1.14,-.6,1.41,-27,{style:"wingback",palette:"hearth"}),Ee("knitbasket",48,.23,.47,.68,15,{style:"rope",palette:"orchard"}),Ee("knitpouf",69,1.49,.81,.75,0,{style:"knitted",swatch:"mustard yellow"}),Ee("knitlamp",85,1.91,-1.34,1.8,-5,{style:"classic",palette:"desert"}),Ee("knittable",92,-1.53,.08,1.24,35,{palette:"hearth"},{label:"knitting table",arrange:"work",items:[et("knityarn",.25,.16,.26,0,{swatch:"poppy red"}),et("knitbowl",-.34,-.21,.37)]})]},{id:"display",number:"08",name:"FR\xD6MILA",title:"Plush parade",room:"Plush display",kind:"Studios",search:"shelves plush collection creatures monsters stuffed animals cabinets toys figures storage",look:"sky",items:[Dr("friends",-.23,-.93,2.09),Ee("monstersheep",40,-1.36,.31,.81,26,{skin:"mint"}),Ee("monsterpenguin",40,1.17,.12,.92,-12,{skin:"sky"}),Ee("monsterhedgehog",35,.14,.86,.61,21),Ot("plsunflower",1.6,-1.18,1.52,"cream","#ffcf7c",55)]},{id:"grove",number:"09",name:"BLOMV\xC5R",title:"Blossom grove",room:"Trees & rocks",kind:"Outdoors",search:"outdoor spring trees flowers landscaping moss stone rock scenery cherry blossom bamboo garden",look:"spring",items:[Ot("plblossom",-.84,-.6,3.16,"none",null,175,{season:"spring",flowerColor:"pink",leafColor:"spring"}),Ot("plbamboo",1.38,-1.13,2.18,"none",null,90),Ee("trboulders",65,-1.65,.97,1.19,6,{style:"granite",tone:"grey",count:2,moss:.72,cover:"none"}),Ot("plfern",.15,1.22,.88,"none",null,30),Ot("plrose",1.68,.74,1.01,"none",null,55,{flowerColor:"white"}),Ee("bench",105,.67,.16,1.78,-15,{...wi})]},{id:"ceramics",number:"10",name:"LERSIVA",title:"Pottery studio",room:"Ceramics",kind:"Studios",search:"pottery ceramics handmade sculpt clay vase vase collections wheel craft room",look:"terra",items:[Ee("potteryrack",165,-.37,-1.43,2.05),Ee("potterywheel",115,-1.44,.31,1.06,29),Ee("potterystool",36,-.59,.95,.61,-12),Ee("potterytable",145,1.58,-.34,1.55,-63,{},{label:"glaze table",arrange:"clay",items:[et("potteryvase",-.47,-.17,.4,1,{glaze:"honey amber"}),et("potteryjar",.16,-.1,.29,5,{glaze:"copper green"})]}),Ee("potteryvase",78,1.44,1.06,.74,23,{glaze:"floating blue",form:"moon jar"})]},{id:"sew",number:"11",name:"TYGEL\xD6V",title:"Dressmaker\u2019s corner",room:"Sewing room",kind:"Studios",search:"sewing room hobby fabric textiles craft sewing machine bobbins thread",look:"rose",items:[Ee("sewingtable",170,-.7,-1.16,1.82,0,{palette:"nordic"},{arrange:"sew",label:"sewing station",items:[et("sewingmachine",-.19,-.12,.65,-5,{style:"vintage"}),et("sewingfolded",.6,.02,.42)]}),Ee("sewingstool",55,-.83,-.05,.72,-6,{palette:"nordic"}),Ee("sewingshelf",155,1.3,-1.4,1.79),Ee("sewingrack",90,-1.86,.46,1.27,60),Ee("sewingbox",35,1.38,.69,.62,-18)]},{id:"laundry",number:"12",name:"VINDALA",title:"Fold & sort",room:"Laundry room",kind:"Rooms",search:"houseware cleaning towel laundry soap bottles household home decoration clutter utility",look:"sea",items:[Ee("wlaundromatwasher",155,-1.44,-1.28,1.33),Ee("wlaundromatdryer",155,-.19,-1.28,1.33),Dr("spa",1.52,-1.48,1.87),Ee("wlaundromatcart",48,-1.55,.83,1.17,28),Ee("dtable",85,.75,.79,1.88,2,{style:"legs",length:1.94,height:.88,depth:.62,main:"cream",second:"pine"},{arrange:"wash",label:"laundry table",items:[et("shouseholddetergent",-.56,0,.4,5),et("shouseholdsoftener",-.24,.07,.34,12),et("sewingfolded",.37,0,.51)]})]},{id:"gallery",number:"13",name:"RUNAVIK",title:"Sword gallery",room:"Display room",kind:"Studios",search:"swords stands racks fantasy blade display case gallery pack shack minecraft collection",look:"sky",items:[Ee("sworddisplay",185,-1.42,-1.64,1.85,0,{frame:"walnut",mount:"panel"},{variant:0}),Ee("sworddisplay",215,-.23,-1.55,1.72,0,{frame:"oak",mount:"open"},{variant:11}),Ee("sworddisplay",195,1.02,-1.61,1.85,0,{frame:"walnut",mount:"panel"},{variant:3}),Ee("bench",95,.33,.5,1.78,0,{...Fa,hard:"walnut",color:"sage"}),Ot("plfern",-1.97,.23,1.23,"clay","#b27c5a",50),Ee("trcrystals",80,1.98,-.32,.81,-26)]}];function Ji(i,e,t=1){let n=i.items[e.id];if(!n)throw Error("Unknown accessory "+e.id);return{uid:"p"+t,id:n.id,variant:e.variant??n.cover,edits:e.edits||{},tint:e.tint||null,size:e.size??Math.min(.29,Vo(n)),angle:e.angle||0,u:e.u||0,v:e.v||0,lift:e.lift||0,surface:e.surface||"top",parent:e.parent||"host",pot:e.pot||(n.pack==="plants"?"cream":"none")}}function Wo(i,e){let t=e.cabinet;e.decor=[];for(let[n,a]of Object.entries(t.cells)){let[r,s]=n.split("-").map(Number);s>=t.cols||r>=t.rows||e.decor.push(Ji(i,{id:a.id,surface:"s"+r,u:(s+.5)*2/t.cols-1,v:.04,size:Math.min(.37,e.size/(t.rows+1)*.9),edits:a.id==="idol"?{figure:"owl"}:{}},e.decor.length+1))}return delete t.cells,e}function Lr(i,e,t){let n=Xl(i,e,t);return n.cabinet?Wo(i,n):(n.decor=(e.items||[]).map((a,r)=>Ji(i,a,r+1)),n)}function ql(i,e){return e.items.map((t,n)=>Lr(i,t,e.id+"-"+n))}function jo(i,e){return Lr(i,{id:e},"piece-"+e)}var Mn=i=>{if(!i)throw Error("This recipe contains an unavailable model, colour or placement.")},kn=(i,e,t,n=!1)=>(Mn(Number.isFinite(i)&&i>=e&&i<=t&&(!n||Number.isInteger(i))),i),Oa=(i,e)=>(Mn(e.includes(i)),i);function Yl(i,e,t,n){let a=i.items[t.id];t.variant=kn(e.variant,0,a.rows.length-1,!0),Mn(e.tint===null||typeof e.tint=="string"&&/^#[a-fA-F0-9]{6}$/.test(e.tint)),t.tint=e.tint,t.pot=Oa(e.pot,["cream","clay","none"]);let r=Nr(a,i);t.edits={};for(let[s,o]of Object.entries(e.edits)){let c=r.find(h=>h[0]===s)?.[2],l=n?.edits&&Object.hasOwn(n.edits,s)&&n.edits[s]===o;Mn(l||c&&(Array.isArray(c)?c.includes(o):typeof o=="string"&&Object.hasOwn(c,o))),t.edits[s]=o}}function Jl(i,e){Mn(e?.schema===1&&typeof e.id=="string"&&Object.hasOwn(i.items,e.id)&&typeof e.key=="string");let t=i.items[e.id],a=(e.id==="ottoman"&&e.key==="bedroom-1"?{def:{id:"ottoman",arrange:"bed",label:"decorative daybed",edits:{hard:"oak",second:"ash",metal:"brass",cloth:"linen",accent:"ivory",pattern:"plain",pattern2:"plain",color:"sage",style:"square"}}}:null)||Bt.flatMap(o=>o.items.map((c,l)=>({def:c,key:o.id+"-"+l}))).find(o=>o.key===e.key&&o.def.id===e.id);Mn(a||e.key==="piece-"+e.id);let r=Lr(i,a?.def||{id:t.id},e.key);if(Yl(i,e,r,a?.def),Mn(ti(e.price)),r.price=e.price,r.size=kn(e.size,.1,4),r.finish=Oa(e.finish,["original","linen","wool","wood","stone"]),r.smallLOD=!!e.smallLOD,r.cabinet){let o=e.cabinet,c=Pr.map(l=>l[1]);r.cabinet={preset:Oa(o.preset,["friends","spa","pantry","minerals","empty"]),frame:Oa(o.frame,c),back:Oa(o.back,c),cols:kn(o.cols,1,3,!0),rows:kn(o.rows,2,4,!0)}}Mn(Array.isArray(e.decor)&&e.decor.length<=24);let s=new Set(["host"]);return r.decor=e.decor.map(o=>{Mn(typeof o.id=="string"&&Object.hasOwn(i.items,o.id)&&typeof o.uid=="string"&&/^p[0-9]{1,6}$/.test(o.uid)&&!s.has(o.uid)&&s.has(o.parent)),Mn(typeof o.surface=="string"&&/^(top|s[0-9]{1,2})$/.test(o.surface));let c=Ji(i,{id:o.id});return Yl(i,o,c,a?.def.items?.find(l=>l.id===o.id)),o.id==="idol"&&o.edits.figure==="owl"&&(c.edits.figure="owl"),s.add(o.uid),Object.assign(c,{uid:o.uid,parent:o.parent,surface:o.surface,angle:kn(o.angle,-180,180),size:kn(o.size,.04,1.2),u:kn(o.u,-1,1),v:kn(o.v,-1,1),lift:kn(o.lift,0,1.2)})}),r}var se=i=>document.querySelector(i),Zi=i=>[...document.querySelectorAll(i)],Xe=i=>String(i??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;"),Xo=i=>Number(i).toLocaleString("en-US"),Qe=i=>globalThis.GRUG.icon(i),Zl=i=>"\xA7"+Xo(i),kr=i=>String(i).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g," ").trim(),qo=(i,e)=>!e||kr(e).split(" ").every(t=>kr(i).includes(t)),Fn=i=>i.photo?`<img class="thumb" aria-hidden="true" alt="" src="./media/${i.photo}.webp">`:`<span aria-hidden="true" class="thumb" style="background-image:url(./media/goods-${Math.floor(i.cell/100)}.webp);background-position:${i.cell%10*100/9}% ${Math.floor(i.cell%100/10)*100/9}%"></span>`;function Ba(i,e){let t=Ho(i.id,i.variant,i.arrange||i.key);return`<span class="label"><b>${Xe(t)}</b><span>${Xe(_i(Ln(i,e)))}</span></span>`}var Yo=(i,e,t)=>`<option value="${Xe(i)}"${String(i)===String(t)?" selected":""}>${Xe(e)}</option>`,On=(i,e,t)=>`<button type="button" class="icon" aria-label="${Xe(e)}" title="${Xe(e)}" ${t}>${Qe(i)}</button>`,Si=i=>`<img src="./media/${i.id}.webp?v=valley03" width="768" height="576" alt="${Xe(i.title)} showroom" loading="lazy" decoding="async">`;function jt(i,e,t,n="plain"){return`<button type="button" class="btn ${n}" ${t}>${e?Qe(e):""}${Xe(i)}</button>`}function $i(i){i.open||i.showModal(),document.documentElement.classList.toggle("in-fp",!!se(".fp dialog[open]"))}var Ei=i=>globalThis.structuredClone?structuredClone(i):JSON.parse(JSON.stringify(i));var Hu=(function(){var i="b9H79Tebbbe:6eO9Geueu9Geub9Gbb9Gsuuuuuuuuuuuu99uueu9Gvuuuuub9Gruuuuuuub9Gouuuuuue999Gvuuuuueu9Gzuuuuuuuuuuu99uuuub9Gquuuuuuu99uueu9GPuuuuuuuuuuu99uueu9Gquuuuuuuu99ueu9Gruuuuuu99eu9Gwuuuuuu99ueu9Giuuue999Gluuuueu9Gluuuub9GiuuueuiLQdilvorlwDiqkxmPszbHHbelve9Weiiviebeoweuec:G:Pdkr:Bdxo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bbz9TW79O9V9Wt9F79P9T9W29P9M95bw8E9TW79O9V9Wt9F79P9T9W29P9M959x9Pt9OcttV9P9I91tW7bD8A9TW79O9V9Wt9F79P9T9W29P9M959x9Pt9O9v9W9K9HtWbqQ9TW79O9V9Wt9F79P9T9W29P9M959t29V9W9W95bkX9TW79O9V9Wt9F79P9T9W29P9M959qV919UWbxQ9TW79O9V9Wt9F79P9T9W29P9M959q9V9P9Ut7bmX9TW79O9V9Wt9F79P9T9W29P9M959t9J9H2WbPa9TW79O9V9Wt9F9V9Wt9P9T9P96W9wWVtW94SWt9J9O9sW9T9H9Wbs59TW79O9V9Wt9F9NW9UWV9HtW9q9V79Pt9P9V9U9sW9T9H9Wbzl79IV9RbHDwebcekdCXqM;YeQdbk;A1er3ue99euE99Que9:r998Jjjjjbcj;sb9Rgs8Kjjjjbcbhzasc:Cefcbc;Kbz:tjjjb8AdnabaeSmbabaeadcdtzMjjjb8AkdnamcdGTmbalcrfci4cbyd1:jjjbHjjjjbbhHasc:Cefasyd;8egecdtfaHBdbasaecefBd;8ecbhlcbhednadTmbabheadhOinaHaeydbci4fcb86bbaeclfheaOcufgOmbkcbhlabheadhOinaHaeydbgAci4fgCaCRbbgCceaAcrGgAtV86bbaCcu7aA4ceGalfhlaeclfheaOcufgOmbkcualcdtalcFFFFi0Ehekaecbyd1:jjjbHjjjjbbhzasc:Cefasyd;8egecdtfazBdbasaecefBd;8ealcd4alfhOcehHinaHgecethHaeaO6mbkcbhXcuaecdtgOaecFFFFi0Ecbyd1:jjjbHjjjjbbhHasc:Cefasyd;8egAcdtfaHBdbasaAcefBd;8eaHcFeaOz:tjjjbhQdnadTmbaecufhLcbhKindndnaQabaXcdtfgYydbgAc:v;t;h;Ev2aLGgOcdtfgCydbgHcuSmbceheinazaHcdtfydbaASmdaOaefhHaecefheaQaHaLGgOcdtfgCydbgHcu9hmbkkazaKcdtfaABdbaCaKBdbaKhHaKcefhKkaYaHBdbaXcefgXad9hmbkkaQcbyd:m:jjjbH:bjjjbbasasyd;8ecufBd;8ekcbh8AcualcefgecdtaecFFFFi0Ecbyd1:jjjbHjjjjbbhXasc:Cefasyd;8egecdtfaXBdbasaXBdNeasaecefBd;8ecuadcitadcFFFFe0Ecbyd1:jjjbHjjjjbbhEasc:Cefasyd;8egecdtfaEBdbasaEBd:yeasaecefBd;8eascNefabadalcbz:cjjjbcualcdtgealcFFFFi0Eg3cbyd1:jjjbHjjjjbbhAasc:Cefasyd;8egHcdtfaABdbasaHcefBd;8ea3cbyd1:jjjbHjjjjbbhKasc:Cefasyd;8egHcdtfaKBdbasaHcefBd;8eaAaKaialavazasc:Cefz:djjjbalcbyd1:jjjbHjjjjbbh5asc:Cefasyd;8egHcdtfa5BdbasaHcefBd;8ea3cbyd1:jjjbHjjjjbbhHasc:Cefasyd;8egOcdtfaHBdbasaOcefBd;8ea3cbyd1:jjjbHjjjjbbhOasc:Cefasyd;8egCcdtfaOBdbasaCcefBd;8eaHcFeaez:tjjjbh8EaOcFeaez:tjjjbh8FdnalTmbaEcwfhaindnaXa8AgOcefg8AcdtfydbgCaXaOcdtgefydbgHSmbaCaH9RhhaEaHcitfhga8Faefh8Ja8Eaefh8KcbhQindndnagaQcitfydbgLaO9hmba8KaOBdba8JaOBdbxekdnaXaLcdtg8LfgeclfydbgHaeydbgeSmbaEaecitgCfydbaOSmeaHae9Rh8Maecu7aHfhYaaaCfhHcbheinaYaeSmeaecefheaHydbhCaHcwfhHaCaO9hmbkaea8M6meka8Fa8LfgeaOaLaeydbcuSEBdba8KaLaOa8KydbcuSEBdbkaQcefgQah9hmbkka8Aal9hmbkaAhHaKhOa8FhCa8EhQcbheindndnaeaHydbgL9hmbdnaeaOydbgL9hmbaQydbhLdnaCydbgYcu9hmbaLcu9hmba5aefcb86bbxikdnaYcuSmbaLcuSmbaeaYSmbaAaYcdtfydbaAaLcdtfydb9hmba5aefcd86bbxika5aefh8KdnaeaYSmbaeaLSmba8Kce86bbxika8Kcl86bbxdkdnaeaKaLcdtgYfydb9hmbdnaCydbg8KcuSmbaea8KSmbaQydbghcuSmbaeahSmba8FaYfydbggcuSmbagaLSmba8EaYfydbgYcuSmbaYaLSmbdnaAa8KcdtfydbgLaAaYcdtfydb9hmbaLaAahcdtfydbgYSmbaYaAagcdtfydb9hmba5aefcd86bbxlka5aefcl86bbxika5aefcl86bbxdka5aefcl86bbxeka5aefa5aLfRbb86bbkaHclfhHaOclfhOaCclfhCaQclfhQalaecefge9hmbkdnamcaGTmbaEcwfh8Jcbh8Nindndna5a8NfgyRbbg8Pc9:fPibebekdndndnaAa8Ncdtfydbgea8N9hmbdnaqmbcbhgxdkdnazTmbcbhga8NheinagaqazaecdtgefydbfRbbcdGce4VhgaKaefydbgea8N9hmbxikkcbhga8NheinagaqaefRbbcdGce4VhgaKaecdtfydbgea8N9hmbxdkka5aefRbbhexeka8NheindnaXaecdtgafgeclfydbgHaeydbgeSmbaHae9Rh8AaEaecitfh8MaAaafh8Lcbh8Kina8Ma8KcitfydbgYhednindnaXaecdtgLfgeclfydbgHaeydbgeSmbdnaAaEaecitgOfydbcdtfydba8LydbgQ9hmbcehexikaHae9Rhhaecu7aHfhCa8JaOfhHcbheinaCaeSmeaecefheaHydbhOaHcwfhHaAaOcdtfydbaQ9hmbkaeah6hexdkaKaLfydbgeaY9hmbkcbhekagaece7Vhga8Kcefg8Ka8A9hmbkkaKaafydbgea8N9hmbka8PciagceGEhekayae86bbka8Ncefg8Nal9hmbkkdnaqTmbdndnazTmbazheaAhHalhOindnaqaeydbfRbbceGTmba5aHydbfcl86bbkaeclfheaHclfhHaOcufgOmbxdkkaqheaAhHalhOindnaeRbbceGTmba5aHydbfcl86bbkaecefheaHclfhHaOcufgOmbkkaAhealhOa5hHindna5aeydbfRbbcl9hmbaHcl86bbkaeclfheaHcefhHaOcufgOmbkkamceGTmba5healhHindnaeRbbce9hmbaecl86bbkaecefheaHcufgHmbkkcbhIcualcx2alc;v:Q;v:Qe0Ecbyd1:jjjbHjjjjbbhaasc:Cefasyd;8egecdtfaaBdbasaecefBd;8easc:qefcbBdbas9cb83i1eaaaialavazasc1efz:ejjjbh8RdndnaDmbcbhycbhCxekcbhCawhecbhHindnaeIdbJbbbb9ETmbasaCcdtfaHBdbaCcefhCkaeclfheaDaHcefgH9hmbkcuaCal2gecdtaecFFFFi0Ecbyd1:jjjbHjjjjbbhyasc:Cefasyd;8egecdtfayBdbasaecefBd;8ealTmbdnaCmbcbhCxekarcd4h8KdnazTmbaCcdthhcbhXayhYinaoazaXcdtfydba8K2cdtfhLasheaYhHaChOinaHaLaeydbcdtgQfIdbawaQfIdbNUdbaeclfheaHclfhHaOcufgOmbkaYahfhYaXcefgXal9hmbxdkkaCcdthhcbhXayhYinaoaXa8K2cdtfhLasheaYhHaChOinaHaLaeydbcdtgQfIdbawaQfIdbNUdbaeclfheaHclfhHaOcufgOmbkaYahfhYaXcefgXal9hmbkkcualc8S2gHalc;D;O;f8U0EgQcbyd1:jjjbHjjjjbbheasc:Cefasyd;8egOcdtfaeBdbasaOcefBd;8eaecbaHz:tjjjbh8ScbhDcbh8KdnaCTmbcbhIaQcbyd1:jjjbHjjjjbbh8Kasc:Cefasyd;8egecdtfa8KBdbasaecefBd;8ea8KcbaHz:tjjjb8AcuaCal2gecltgHaecFFFFb0Ecbyd1:jjjbHjjjjbbhDasc:Cefasyd;8egecdtfaDBdbasaecefBd;8eaDcbaHz:tjjjb8AamcjjjjdGTmbcualcltgealcFFFFb0Ecbyd1:jjjbHjjjjbbhIasc:Cefasyd;8egHcdtfaIBdbasaHcefBd;8eaIcbaez:tjjjb8AkdnadTmbcbhLabhHinaaaHclfydbgXcx2fgeIdbaaaHydbgYcx2fgOIdbgR:tg8UaaaHcwfydbghcx2fgQIdlaOIdlg8V:tg8WNaQIdbaR:tg8XaeIdla8V:tg8YN:tg8Zh80aeIdwaOIdwg81:tgBa8XNaQIdwa81:tg83a8UN:tgUh8Xa8Ya83Na8WaBN:tg8Yh8Udna8Za8ZNa8Ya8YNaUaUNMM:rgBJbbbb9EgOTmba8ZaB:vh80aUaB:vh8Xa8YaB:vh8Uka8SaAaYcdtfydbgQc8S2fgea8UaB:rg8Wa8UNNg85aeIdbMUdbaea8Xa8Wa8XNg86Ng87aeIdlMUdlaea80a8Wa80Ng83Ng88aeIdwMUdwaea86a8UNg86aeIdxMUdxaea83a8UNg89aeIdzMUdzaea83a8XNg8:aeIdCMUdCaea8Ua8Wa80a81Na8UaRNa8Va8XNMM:mgZNg83Ng8UaeIdKMUdKaea8Xa83Ng8XaeId3MUd3aea80a83Ng80aeIdaMUdaaea83aZNg83aeId8KMUd8Kaea8WaeIdyMUdya8SaAaXcdtfydbgXc8S2fgea85aeIdbMUdbaea87aeIdlMUdlaea88aeIdwMUdwaea86aeIdxMUdxaea89aeIdzMUdzaea8:aeIdCMUdCaea8UaeIdKMUdKaea8XaeId3MUd3aea80aeIdaMUdaaea83aeId8KMUd8Kaea8WaeIdyMUdya8SaAahcdtfydbgYc8S2fgea85aeIdbMUdbaea87aeIdlMUdlaea88aeIdwMUdwaea86aeIdxMUdxaea89aeIdzMUdzaea8:aeIdCMUdCaea8UaeIdKMUdKaea8XaeId3MUd3aea80aeIdaMUdaaea83aeId8KMUd8Kaea8WaeIdyMUdydnaITmbdnaOTmba8ZaB:vh8ZaUaB:vhUa8YaB:vh8YkaIaQcltfgeaBJbbbZNg8UaUNg8WaeIdlMUdlaea8Ua8ZNg8XaeIdwMUdwaea8Ua8YNg80aeIdbMUdbaea8UaR:ma8YNaUa8VN:ta81a8ZN:tNg8UaeIdxMUdxaIaXcltfgea8WaeIdlMUdlaea8XaeIdwMUdwaea80aeIdbMUdbaea8UaeIdxMUdxaIaYcltfgea8WaeIdlMUdlaea8XaeIdwMUdwaea80aeIdbMUdbaea8UaeIdxMUdxkaHcxfhHaLcifgLad6mbkkdnalTmbJ;n;m;m89J:v:;;w8ZamczGEh8YcbhOaAhQaahHa8SheindnaOaQydb9hmbaecxfgLaLIdbJbbbbMUdbaeczfgLaLIdbJbbbbMUdbaecCfgLaLIdbJbbbbMUdbaea8YaecyfgLIdbg8ZNg8UaeIdbMUdbaeclfgXa8UaXIdbMUdbaecwfgXa8UaXIdbMUdbaecKfgXaXIdbaHIdbg8Xa8UN:tUdbaHcwfIdbh8Waec3fgXaXIdba8UaHclfIdbg80N:tUdbaecafgXaXIdba8Ua8WN:tUdbaec8KfgXIdbhUaLa8Za8UMUdbaXaUa8Ua8Wa8WNa8Xa8XNa80a80NMMNMUdbkaQclfhQaHcxfhHaec8SfhealaOcefgO9hmbkkdnadTmbcbhhabhYinabahcdtfhXcbhHina5aXaHc:G1jjbfydbcdtfydbgOfRbbhedndna5aYaHfydbgQfRbbgLc99fcFeGcpe0mbaec99fcFeGc;:e6mekdnaLcufcFeGce0mba8EaQcdtfydbaO9hmekdnaecufcFeGce0mba8FaOcdtfydbaQ9hmekJbbacJbbacJbbbZaecFeGceSEaLcFeGceSEh88aaaOcx2fgeIdwaaaQcx2fgLIdwgB:tg80:mh86aeIdlaLIdlg83:tg8Z:mh89aeIdbaLIdbgR:tgU:mh8:dnaaaXaHc:K1jjbfydbcdtfydbcx2fgeIdwaB:tg8Va80a80NaUaUNa8Za8ZNMMg8YNa8Va80NaeIdbaR:tg81aUNa8ZaeIdla83:tg85NMMg8Wa80N:tg8Xa8XNa81a8YNa8WaUN:tg8Ua8UNa85a8YNa8Wa8ZN:tg8Wa8WNMM:rg87Jbbbb9ETmba8Xa87:vh8Xa8Wa87:vh8Wa8Ua87:vh8Uka88a8Y:rNg8Ya8XaBNa8UaRNa83a8WNMM:mgZNg87aZNhZa8Xa87Nhna8Wa87Nhca8Ua87Nh9ca8Ya8XNg87a8WNhJa87a8UNh9ea8Ya8WNgTa8UNhSa8Xa87Nh87a8WaTNhTa8Ua8Ya8UNNh9hdnaUa85Na81a89NMg8Xa8XNa8Za8VNa85a86NMg8Ua8UNa80a81Na8Va8:NMg8Wa8WNMM:rg80Jbbbb9ETmba8Xa80:vh8Xa8Wa80:vh8Wa8Ua80:vh8Uka8SaAaQcdtfydbc8S2fgeaeIdba9ha8Ua88a80:rNg80a8UNNMgUMUdbaeaTa8Wa80a8WNg8VNMg81aeIdlMUdlaea87a8Xa80a8XNg8ZNMg85aeIdwMUdwaeaSa8Va8UNMg8VaeIdxMUdxaea9ea8Za8UNMg87aeIdzMUdzaeaJa8Za8WNMg8ZaeIdCMUdCaea9ca8Ua80a8XaBNa8UaRNa83a8WNMMgB:mNg80NMg8UaeIdKMUdKaeaca8Wa80NMg8WaeId3MUd3aeana8Xa80NMg8XaeIdaMUdaaeaZaBa80N:tg80aeId8KMUd8Kaea8YJbbbbMg8YaeIdyMUdya8SaAaOcdtfydbc8S2fgeaUaeIdbMUdbaea81aeIdlMUdlaea85aeIdwMUdwaea8VaeIdxMUdxaea87aeIdzMUdzaea8ZaeIdCMUdCaea8UaeIdKMUdKaea8WaeId3MUd3aea8XaeIdaMUdaaea80aeId8KMUd8Kaea8YaeIdyMUdykaHclfgHcx9hmbkaYcxfhYahcifghad6mbkaCTmbcbhYinJbbbbh8YaaabaYcdtfgeclfydbghcx2fgHIdwaaaeydbggcx2fgOIdwg81:tg8Wa8WNaHIdbaOIdbg85:tg8Xa8XNaHIdlaOIdlg87:tg80a80NMMgRaaaecwfydbgEcx2fgeIdwa81:tg8ZNa8Wa8Wa8ZNa8XaeIdba85:tgUNa80aeIdla87:tgBNMMg8UN:tJbbbbJbbjZaRa8Za8ZNaUaUNaBaBNMMg8VNa8Ua8UN:tg83:va83Jbbbb9BEg83Nh89a8Va8WNa8Za8UN:ta83Nh8:aRaBNa80a8UN:ta83NhZa8Va80NaBa8UN:ta83NhnaRaUNa8Xa8UN:ta83Nhca8Va8XNaUa8UN:ta83Nh9ca8XaBNaUa80N:tg8Ua8UNa80a8ZNaBa8WN:tg8Ua8UNa8WaUNa8Za8XN:tg8Ua8UNMM:rJbbbZNh8UayagaC2g8LcdtfhHayaEaC2g8JcdtfhOayahaC2g8AcdtfhQa81:mhJa87:mh9ea85:mhTcbhLaChXJbbbbhBJbbbbh83JbbbbhRJbbbbh8VJbbbbh81Jbbbbh85Jbbbbh87Jbbbbh88Jbbbbh86inascjdfaLfgecwfa8Ua8:aQIdbaHIdbg8Z:tg80Na89aOIdba8Z:tgUNMg8WNUdbaeclfa8Uana80NaZaUNMg8XNUdbaea8Ua9ca80NacaUNMg80NUdbaecxfa8UaJa8WNa9ea8XNa8ZaTa80NMMMg8ZNUdba8Ua8Wa8XNNa8VMh8Va8Ua8Wa80NNa81Mh81a8Ua8Xa80NNa85Mh85a8Ua8Za8ZNNa8YMh8Ya8Ua8Wa8ZNNaBMhBa8Ua8Xa8ZNNa83Mh83a8Ua80a8ZNNaRMhRa8Ua8Wa8WNNa87Mh87a8Ua8Xa8XNNa88Mh88a8Ua80a80NNa86Mh86aHclfhHaQclfhQaOclfhOaLczfhLaXcufgXmbka8Kagc8S2fgea86aeIdbMUdbaea88aeIdlMUdlaea87aeIdwMUdwaea85aeIdxMUdxaea81aeIdzMUdzaea8VaeIdCMUdCaeaRaeIdKMUdKaea83aeId3MUd3aeaBaeIdaMUdaaea8YaeId8KMUd8Kaea8UaeIdyMUdya8Kahc8S2fgea86aeIdbMUdbaea88aeIdlMUdlaea87aeIdwMUdwaea85aeIdxMUdxaea81aeIdzMUdzaea8VaeIdCMUdCaeaRaeIdKMUdKaea83aeId3MUd3aeaBaeIdaMUdaaea8YaeId8KMUd8Kaea8UaeIdyMUdya8KaEc8S2fgea86aeIdbMUdbaea88aeIdlMUdlaea87aeIdwMUdwaea85aeIdxMUdxaea81aeIdzMUdzaea8VaeIdCMUdCaeaRaeIdKMUdKaea83aeId3MUd3aeaBaeIdaMUdaaea8YaeId8KMUd8Kaea8UaeIdyMUdyaDa8LcltfhXcbhHaChQinaXaHfgeascjdfaHfgOIdbaeIdbMUdbaeclfgLaOclfIdbaLIdbMUdbaecwfgLaOcwfIdbaLIdbMUdbaecxfgeaOcxfIdbaeIdbMUdbaHczfhHaQcufgQmbkaDa8AcltfhXcbhHaChQinaXaHfgeascjdfaHfgOIdbaeIdbMUdbaeclfgLaOclfIdbaLIdbMUdbaecwfgLaOcwfIdbaLIdbMUdbaecxfgeaOcxfIdbaeIdbMUdbaHczfhHaQcufgQmbkaDa8JcltfhXcbhHaChQinaXaHfgeascjdfaHfgOIdbaeIdbMUdbaeclfgLaOclfIdbaLIdbMUdbaecwfgLaOcwfIdbaLIdbMUdbaecxfgeaOcxfIdbaeIdbMUdbaHczfhHaQcufgQmbkaYcifgYad6mbkkcbhOdndnamcwGg9imbJbbbbhRcbh6cbh9kcbh0xekcbh6a3cbyd1:jjjbHjjjjbbh0asc:Cefasyd;8egecdtfa0BdbasaecefBd;8ecua0alabadaAz:fjjjbgQcltaQcjjjjiGEcbyd1:jjjbHjjjjbbh9kasc:Cefasyd;8egecdtfa9kBdbasaecefBd;8ea9kaQa0aaalz:gjjjbJFFuuhRaQTmba9kheaQhHinaeIdbg8UaRaRa8U9EEhRaeclfheaHcufgHmbkaQh6kasydNeh9mdnalTmba9mclfhea9mydbhQa5hHalhLcbhOincbaeydbgXaQ9RaHRbbcpeGEaOfhOaHcefhHaeclfheaXhQaLcufgLmbkaOce4hOkcuadaO9Rcifg9ncx2a9nc;v:Q;v:Qe0Ecbyd1:jjjbHjjjjbbh9oasc:Cefasyd;8egecdtfa9oBdbasaecefBd;8ecua9ncdta9ncFFFFi0Ecbyd1:jjjbHjjjjbbh9pasc:Cefasyd;8egecdtfa9pBdbasaecefBd;8ea3cbyd1:jjjbHjjjjbbh8Pasc:Cefasyd;8egecdtfa8PBdbasaecefBd;8ealcbyd1:jjjbHjjjjbbh9qasc:Cefasyd;8egecdtfa9qBdbasaecefBd;8eaxaxNa8RJbbjZamclGEgnanN:vh88Jbbbbh86dnadak9nmbdna9nci6mbasyd:yeh9raCclth9sa9ocwfh9tJbbbbh87Jbbbbh86inascNefabadalaAz:cjjjbabhgcbh8Ncbh3inaba3cdtfh8LcbheindnaAagaefydbgOcdtghfydbgQaAa8Laec:W1jjbfydbcdtfydbgHcdtgEfydbgLSmba5aHfRbbgYcv2a5aOfRbbgXfc;a1jjbfRbbg8AaXcv2aYfg8Jc;a1jjbfRbbg8MVcFeGTmbdnaLaQ9nmba8Jc;G1jjbfRbbcFeGmekdnaXcufcFeGce0mbaYTmba8EahfydbaH9hmekdnaXTmbaYcufcFeGce0mba8FaEfydbaO9hmeka9oa8Ncx2fgQaHaOa8McFeGgLEBdlaQaOaHaLEBdbaQaLa8AGcb9hBdwa8Ncefh8Nkaeclfgecx9hmbkdna3cifg3ad9pmbagcxfhga8Ncifa9n9nmekka8NTmdcbh8Jina8SaAa9oa8Jcx2fghydbgLcdtgQfydbggc8S2fgeIdwaaahydlgXcx2fgHIdwg8XNaeIdzaHIdbg80NaeIdaMg8Ua8UMMa8XNaeIdlaHIdlg8ZNaeIdCa8XNaeId3Mg8Ua8UMMa8ZNaeIdba80NaeIdxa8ZNaeIdKMg8Ua8UMMa80NaeId8KMMM:lh8UJbbbbJbbjZaeIdyg8W:va8WJbbbb9BEh8Wdndnahydwg8LmbJFFuuh83xekJbbbbJbbjZa8SaAaXcdtfydbc8S2fgeIdygU:vaUJbbbb9BEaeIdwaaaLcx2fgHIdwgUNaeIdzaHIdbg8YNaeIdaMgBaBMMaUNaeIdlaHIdlgBNaeIdCaUNaeId3MgUaUMMaBNaeIdba8YNaeIdxaBNaeIdKMgUaUMMa8YNaeId8KMMM:lNh83ka8Wa8UNhBdnaCTmba8KaLc8S2fgOIdwa8XNaOIdza80NaOIdaMg8Ua8UMMa8XNaOIdla8ZNaOIdCa8XNaOId3Mg8Ua8UMMa8ZNaOIdba80NaOIdxa8ZNaOIdKMg8Ua8UMMa80NaOId8KMMMh8UayaXaC2gYcdtfhHaDaLaC2gEcltfheaOIdyhUaChOinaHIdbg8Wa8WaUNaecxfIdba8XaecwfIdbNa80aeIdbNa8ZaeclfIdbNMMMg8Wa8WM:tNa8UMh8UaHclfhHaeczfheaOcufgOmbkdndna8LmbJbbbbh8Wxeka8KaXc8S2fgOIdwaaaLcx2fgeIdwg80NaOIdzaeIdbg8ZNaOIdaMg8Wa8WMMa80NaOIdlaeIdlgUNaOIdCa80NaOId3Mg8Wa8WMMaUNaOIdba8ZNaOIdxaUNaOIdKMg8Wa8WMMa8ZNaOId8KMMMh8WayaEcdtfhHaDaYcltfheaOIdyh8YaChOinaHIdbg8Xa8Xa8YNaecxfIdba80aecwfIdbNa8ZaeIdbNaUaeclfIdbNMMMg8Xa8XM:tNa8WMh8WaHclfhHaeczfheaOcufgOmbka8W:lh8WkaBa8U:lMhBa83a8WMh83dndndna5aLfRbbc9:fPddbekaKaQfydbgQaLSmbaAaXcdtfydbhEindndna8EaQcdtgYfydbgecuSmbaAaecdtfydbaESmekdna8FaYfydbgecuSmbaAaecdtfydbaESmekaXheka8KaQc8S2fgOIdwaaaecx2fgHIdwg8XNaOIdzaHIdbg80NaOIdaMg8Ua8UMMa8XNaOIdlaHIdlg8ZNaOIdCa8XNaOId3Mg8Ua8UMMa8ZNaOIdba80NaOIdxa8ZNaOIdKMg8Ua8UMMa80NaOId8KMMMh8UayaeaC2cdtfhHaDaQaC2cltfheaOIdyhUaChOinaHIdbg8Wa8WaUNaecxfIdba8XaecwfIdbNa80aeIdbNa8ZaeclfIdbNMMMg8Wa8WM:tNa8UMh8UaHclfhHaeczfheaOcufgOmbkaBa8U:lMhBaKaYfydbgQaL9hmbkka5aXfRbbci9hmea8LTmeaKaXcdtfydbgQaXSmeindndna8EaQcdtgYfydbgecuSmbaAaecdtfydbagSmekdna8FaYfydbgecuSmbaAaecdtfydbagSmekaLheka8KaQc8S2fgOIdwaaaecx2fgHIdwg8XNaOIdzaHIdbg80NaOIdaMg8Ua8UMMa8XNaOIdlaHIdlg8ZNaOIdCa8XNaOId3Mg8Ua8UMMa8ZNaOIdba80NaOIdxa8ZNaOIdKMg8Ua8UMMa80NaOId8KMMMh8UayaeaC2cdtfhHaDaQaC2cltfheaOIdyhUaChOinaHIdbg8Wa8WaUNaecxfIdba8XaecwfIdbNa80aeIdbNa8ZaeclfIdbNMMMg8Wa8WM:tNa8UMh8UaHclfhHaeczfheaOcufgOmbka83a8U:lMh83aKaYfydbgQaX9hmbxdkkdna8Fa8Ea8EaQfydbaXSEaKaQfydbgYcdtfydbgQcu9hmbaKaXcdtfydbhQka8KaYc8S2fgOIdwaaaQcx2fgeIdwg8XNaOIdzaeIdbg80NaOIdaMg8Ua8UMMa8XNaOIdlaeIdlg8ZNaOIdCa8XNaOId3Mg8Ua8UMMa8ZNaOIdba80NaOIdxa8ZNaOIdKMg8Ua8UMMa80NaOId8KMMMh8UayaQaC2ggcdtfhHaDaYaC2gEcltfheaOIdyhUaChOinaHIdbg8Wa8WaUNaecxfIdba8XaecwfIdbNa80aeIdbNa8ZaeclfIdbNMMMg8Wa8WM:tNa8UMh8UaHclfhHaeczfheaOcufgOmbkdndna8LmbJbbbbh8Wxeka8KaQc8S2fgOIdwaaaYcx2fgeIdwg80NaOIdzaeIdbg8ZNaOIdaMg8Wa8WMMa80NaOIdlaeIdlgUNaOIdCa80NaOId3Mg8Wa8WMMaUNaOIdba8ZNaOIdxaUNaOIdKMg8Wa8WMMa8ZNaOId8KMMMh8WayaEcdtfhHaDagcltfheaOIdyh8YaChOinaHIdbg8Xa8Xa8YNaecxfIdba80aecwfIdbNa8ZaeIdbNaUaeclfIdbNMMMg8Xa8XM:tNa8WMh8WaHclfhHaeczfheaOcufgOmbka8W:lh8WkaBa8U:lMhBa83a8WMh83kaha83aBa83aB9DgeEUdwahaLaXaea8Lcb9hGgeEBdlahaXaLaeEBdba8Jcefg8Ja8N9hmbkascjdfcbcj;qbz:tjjjb8Aa9thea8NhHinascjdfaeydbcA4cF8FGgOcFAaOcFA6EcdtfgOaOydbcefBdbaecxfheaHcufgHmbkcbhecbhHinascjdfaefgOydbhQaOaHBdbaQaHfhHaeclfgecj;qb9hmbkcbhea9thHinascjdfaHydbcA4cF8FGgOcFAaOcFA6EcdtfgOaOydbgOcefBdba9paOcdtfaeBdbaHcxfhHa8Naecefge9hmbkadak9RgOci9Uh9udnalTmbcbhea8PhHinaHaeBdbaHclfhHalaecefge9hmbkkcbh9va9qcbalz:tjjjbh9waOcO9Uh9xa9uce4h9ycbh3cbh8Adnina9oa9pa8Acdtfydbcx2fg8JIdwg8Ua889Emea3a9u9pmeJFFuuh8Wdna9ya8N9pmba9oa9pa9ycdtfydbcx2fIdwJbb;aZNh8Wkdna8Ua8W9ETmba8Ua869ETmba3a9x0mdkdna9waAa8Jydlg8Mcdtg9zfgEydbgQfg9ARbba9waAa8Jydbggcdtg9Bfydbgefg9CRbbVmba5agfRbbh9Ddna9maecdtfgHclfydbgOaHydbgHSmbaOaH9RhLaaaQcx2fhYaaaecx2fhha9raHcitfhecbhHceh8Ldnindna8PaeydbcdtfydbgOaQSmba8PaeclfydbcdtfydbgXaQSmbaOaXSmbaaaXcx2fgXIdbaaaOcx2fgOIdbg8X:tg8UahIdlaOIdlg80:tg8YNahIdba8X:tgBaXIdla80:tg8WN:tg8Za8UaYIdla80:tg83NaYIdba8X:tg8Va8WN:tg80Na8WahIdwaOIdwgU:tg81Na8YaXIdwaU:tg8XN:tg8Ya8WaYIdwaU:tg85Na83a8XN:tg8WNa8XaBNa81a8UN:tgUa8Xa8VNa85a8UN:tg8UNMMa8Za8ZNa8Ya8YNaUaUNMMa80a80Na8Wa8WNa8Ua8UNMMN:rJbbj8:N9FmdkaecwfheaHcefgHaL6h8LaLaH9hmbkka8LceGTmba9ycefh9yxekdndndndna9Dc9:fPdebdkagheinaEydbhOdndna8EaecdtgHfydbgecuSmbaAaecdtfydbaOSmekdna8FaHfydbgecuSmbaAaecdtfydbaOSmeka8Mheka8PaHfaeBdbaKaHfydbgeag9hmbxikkdna8Fa8Ea8Ea9Bfydba8MSEaKa9Bfydbggcdtfydbgecu9hmbaKa9zfydbheka8Pa9Bfa8MBdbaeh8Mka8Pagcdtfa8MBdbka9Cce86bba9Ace86bba8JIdwg8Ua86a86a8U9DEh86a9vcefh9vcecda9DceSEa3fh3ka8Acefg8Aa8N9hmbkka9vTmddnalTmbcbhXcbhhindna8PahcdtgefydbgOahSmbaAaOcdtfydbhgdnahaAaefydb9hgEmba8Sagc8S2fgea8Sahc8S2fgHIdbaeIdbMUdbaeaHIdlaeIdlMUdlaeaHIdwaeIdwMUdwaeaHIdxaeIdxMUdxaeaHIdzaeIdzMUdzaeaHIdCaeIdCMUdCaeaHIdKaeIdKMUdKaeaHId3aeId3MUd3aeaHIdaaeIdaMUdaaeaHId8KaeId8KMUd8KaeaHIdyaeIdyMUdyaITmbaIagcltfgeaIahcltfgHIdbaeIdbMUdbaeaHIdlaeIdlMUdlaeaHIdwaeIdwMUdwaeaHIdxaeIdxMUdxkaCTmba8KaOc8S2fgea8Kahc8S2g8LfgHIdbaeIdbMUdbaeaHIdlaeIdlMUdlaeaHIdwaeIdwMUdwaeaHIdxaeIdxMUdxaeaHIdzaeIdzMUdzaeaHIdCaeIdCMUdCaeaHIdKaeIdKMUdKaeaHId3aeId3MUd3aeaHIdaaeIdaMUdaaeaHId8KaeId8KMUd8KaeaHIdyaeIdyMUdya9saO2hYaDhHaChQinaHaYfgeaHaXfgOIdbaeIdbMUdbaeclfgLaOclfIdbaLIdbMUdbaecwfgLaOcwfIdbaLIdbMUdbaecxfgeaOcxfIdbaeIdbMUdbaHczfhHaQcufgQmbkaEmbJbbbbJbbjZa8Sa8LfgeIdyg8U:va8UJbbbb9BEaeIdwaaagcx2fgHIdwg8UNaeIdzaHIdbg8WNaeIdaMg8Xa8XMMa8UNaeIdlaHIdlg8XNaeIdCa8UNaeId3Mg8Ua8UMMa8XNaeIdba8WNaeIdxa8XNaeIdKMg8Ua8UMMa8WNaeId8KMMM:lNg8Ua87a87a8U9DEh87kaXa9sfhXahcefghal9hmbkcbhHa8EheindnaeydbgOcuSmbdnaHa8PaOcdtgQfydbgO9hmbcuhOa8EaQfydbgQcuSmba8PaQcdtfydbhOkaeaOBdbkaeclfhealaHcefgH9hmbkcbhHa8FheindnaeydbgOcuSmbdnaHa8PaOcdtgQfydbgO9hmbcuhOa8FaQfydbgQcuSmba8PaQcdtfydbhOkaeaOBdbkaeclfhealaHcefgH9hmbkka87a86aCEh87cbhHabhecbhOindnaAa8PaeydbcdtfydbgXcdtfydbgQaAa8PaeclfydbcdtfydbgYcdtfydbgLSmbaQaAa8PaecwfydbcdtfydbggcdtfydbghSmbaLahSmbabaHcdtfgQaXBdbaQcwfagBdbaQclfaYBdbaHcifhHkaecxfheaOcifgOad6mbkdndna9imbaHhdxekdnaHak0mbaHhdxekdnaRa879FmbaHhdxekJFFuuhRcbhdabhecbhOindna9ka0aeydbgQcdtfydbcdtfIdbg8Ua879ETmbaeclf8Pdbh9EabadcdtfgLaQBdbaLclfa9E83dba8UaRaRa8U9EEhRadcifhdkaecxfheaOcifgOaH6mbkkadak0mbxdkkascNefabadalaAz:cjjjbkdndnadak0mbadhhxekdna9imbadhhxekdnaRa889FmbadhhxekcehLinaRJbb;aZNg8Ua88a8Ua889DEh8XJbbbbh8Udna6Tmba9khea6hHinaeIdbg8Wa8Ua8Wa8X9FEa8Ua8Wa8U9EEh8UaeclfheaHcufgHmbkkJFFuuhRcbhhabhecbhHindna9ka0aeydbgOcdtfydbcdtfIdbg8Wa8X9ETmbaeclf8Pdbh9EabahcdtfgQaOBdbaQclfa9E83dba8WaRaRa8W9EEhRahcifhhkaecxfheaHcifgHad6mbkdnaLahad9hVceGmbadhhxdka8Ua86a86a8U9DEh86ahak9nmecbhLahhdaRa889FmbkkdnamcjjjjdGTmba9qcbalz:tjjjbh8LdnahTmbabheahhHina8LaeydbgOfce86bba8LaAaOcdtfydbfce86bbaeclfheaHcufgHmbkkascNefabahalaAz:cjjjbdndndnalTmbcbhQasyd:yehEindna8LaQfRbbTmbdna5aQfRbbgecl0mbceaetcQGmekdnaAaQcdtgXfydbgeaQSmbaaaQcx2fgHaaaecx2fge8Pdb83dbaHcwfaecwfydbBdbxeka8SaQc8S2fgLIdyg9ca9cJL:3;rUNg8UMh88aLIdwg9ha8UMhRaLIdlgxa8UMh8VaLIdbg9Fa8UMhUaLIdag9Ga8UaaaQcx2fggIdwg89N:th81aLId3g9Ha8UagIdlg8:N:th85aLIdKg9IagIdbgZa8UN:th8YJbbbbhcaLIdCg9JJbbbbMh87aLIdzg9KJbbbbMhBaLIdxgWJbbbbMh83dndnaCTmbaQhOinJbbbba88a8KaOc8S2fgHIdyg8U:va8UJbbbb9BEh8UaDaOaC2cltfheaHIdaa88Na81Mh81aHId3a88Na85Mh85aHIdKa88Na8YMh8YaHIdCa88Na87Mh87aHIdza88NaBMhBaHIdxa88Na83Mh83aHIdwa88NaRMhRaHIdla88Na8VMh8VaHIdba88NaUMhUaChHina81aecxfIdbg8ZaecwfIdbg8WNa8UN:th81a85a8ZaeclfIdbg8XNa8UN:th85a87a8Wa8XNa8UN:th87aUaeIdbg80a80Na8UN:thUa8Ya8Za80Na8UN:th8YaBa8Wa80Na8UN:thBa83a8Xa80Na8UN:th83aRa8Wa8WNa8UN:thRa8Va8Xa8XNa8UN:th8VaeczfheaHcufgHmbkaKaOcdtfydbgOaQ9hmbkaITmbaIaQcltfgeIdxhSaeIdwhJaeIdlh9eaeIdbh8UxekJbbbbhSJbbbbhJJbbbbh9eJbbbbh8UkaBaU:vg8Xa8YNa81:ta87aBa83aU:vg8WN:tg81a8Va83a8WN:tg8Z:vg80a8Wa8YNa85:tg8VN:th85aJa8Ua8XN:ta9ea8Ua8WN:tg83a80N:tg87aRaBa8XN:ta81a80N:tgB:vgR:mh81a83a8Z:vgJ:mh9ednJbbbba8Ua8UaU:vgTN:ta83aJN:ta87aRN:tg83:la88J:983:g81Ng8U9ETmba81a85Na9ea8VNaTa8YNaS:tMMa83:vhckaU:la8U9ETmba8Z:la8U9ETmbaB:la8U9ETmbaT:macNa8X:ma81acNa85aB:vMgBNa8W:ma9eacNa80:maBNa8Va8Z:vMMg87Na8Y:maU:vMMMh88a9maXfgeclfydbgHaeydbge9RhYaEaecitfhXJbbbbh8UdnaHaeSg8JmbJbbbbh8UaXheaYhOinaaaeclfydbcx2fgHIdwa89:tg8Wa8WNaHIdbaZ:tg8Wa8WNaHIdla8::tg8Wa8WNMMg8Waaaeydbcx2fgHIdwa89:tg8Xa8XNaHIdbaZ:tg8Xa8XNaHIdla8::tg8Xa8XNMMg8Xa8Ua8Ua8X9DEg8Ua8Ua8W9DEh8UaecwfheaOcufgOmbkkaBa89:tg8Wa8WNa88aZ:tg8Wa8WNa87a8::tg8Wa8WNMMa8U:rg8Ua8UN9EmbaLId8Khcdna8JmbcbhOcehLdninaaaXclfydbcx2fgeIdbaaaXydbcx2fgHIdbg8X:tg8Ua8:aHIdlg80:tg8YNaZa8X:tg83aeIdla80:tg8WN:tg8Za8Ua87a80:tgRNa88a8X:tg8Va8WN:tg80Na8Wa89aHIdwgU:tg81Na8YaeIdwaU:tg8XN:tg8Ya8WaBaU:tg85NaRa8XN:tg8WNa8Xa83Na81a8UN:tgUa8Xa8VNa85a8UN:tg8UNMMa8Za8ZNa8Ya8YNaUaUNMMa80a80Na8Wa8WNa8Ua8UNMMN:rJbbj8:N9FmeaXcwfhXaOcefgOaY6hLaYaO9hmbkkaLceGmekJbbbbJbbjZa9c:va9cJbbbb9BEg8Ua9haBNa9Ka88Na9GMg8Wa8WMMaBNaxa87Na9JaBNa9HMg8Wa8WMMa87Na9Fa88NaWa87Na9IMg8Wa8WMMa88NacMMM:lNa8Ua9ha89Na9KaZNa9GMg8Wa8WMMa89Naxa8:Na9Ja89Na9HMg8Wa8WMMa8:Na9FaZNaWa8:Na9IMg8Wa8WMMaZNacMMM:lNJbb;aZNJ:983:g81M9EmbagaBUdwaga87Udlaga88UdbkaQcefgQal9hmbkaCTmecbhLindna8LaLfRbbTmbaAaLcdtgefydbaL9hmba5aLfhEaaaLcx2fhOaKaefh8JayaLaC2cdtfh8AcbhgincuhQdnaERbbci9hmbaLhQa8JydbgeaLSmbayagcdtgHfhXa8AaHfIdbh8UaLhQinaQhHcuhQdnaXaeaC2cdtfIdba8U9CmbaHcuSmbaHhQa8Kaec8S2fIdya8KaHc8S2fIdy9ETmbaehQkaKaecdtfydbgeaL9hmbkkayagcdtfhXaDagcltfhYaLheinaXaeaC2cdtfJbbbbJbbjZa8KaeaQaQcuSEgHc8S2fIdyg8U:va8UJbbbb9BEaYaHaC2cltfgHIdwaOIdwNaHIdbaOIdbNaHIdlaOIdlNMMaHIdxMNUdbaKaecdtfydbgeaL9hmbkagcefggaC9hmbkkaLcefgLalSmixbkkaCmekcbhCkaiavaoarawaCalaaayazasa8Rasc1efa5a8Laqz:hjjjbkdnamcjjjjlGTmbazmbahTmbcbhQabheina5aeydbgAfRbbc3thLaecwfgKydbhHdndna8EaAcdtgYfydbaeclfgXydbgOSmbcbhCa8FaOcdtfydbaA9hmekcjjjj94hCkaeaLaCVaAVBdba5aOfRbbc3thLdndna8EaOcdtfydbaHSmbcbhCa8FaHcdtfydbaO9hmekcjjjj94hCkaXaLaCVaOVBdba5aHfRbbc3thCdndna8EaHcdtfydbaASmbcbhOa8FaYfydbaH9hmekcjjjj94hOkaKaCaOVaHVBdbaecxfheaQcifgQah6mbkkdnazTmbahTmbahheinabazabydbcdtfydbBdbabclfhbaecufgembkkdnaPTmbaPana86:rNUdbkasyd;8egecdtasc:Ceffc98fhHdninaeTmeaHydbcbyd:m:jjjbH:bjjjbbaHc98fhHaecufhexbkkascj;sbf8Kjjjjbahk;Yieouabydlhvabydbclfcbaicdtz:tjjjbhoadci9UhrdnadTmbdnalTmbaehwadhDinaoalawydbcdtfydbcdtfgqaqydbcefBdbawclfhwaDcufgDmbxdkkaehwadhDinaoawydbcdtfgqaqydbcefBdbawclfhwaDcufgDmbkkdnaiTmbcbhDaohwinawydbhqawaDBdbawclfhwaqaDfhDaicufgimbkkdnadci6mbinaecwfydbhwaeclfydbhDaeydbhidnalTmbalawcdtfydbhwalaDcdtfydbhDalaicdtfydbhikavaoaicdtfgqydbcitfaDBdbavaqydbcitfawBdlaqaqydbcefBdbavaoaDcdtfgqydbcitfawBdbavaqydbcitfaiBdlaqaqydbcefBdbavaoawcdtfgwydbcitfaiBdbavawydbcitfaDBdlawawydbcefBdbaecxfhearcufgrmbkkabydbcbBdbk:todDue99aicd4aifhrcehwinawgDcethwaDar6mbkcuaDcdtgraDcFFFFi0Ecbyd1:jjjbHjjjjbbhwaoaoyd9GgqcefBd9GaoaqcdtfawBdbawcFearz:tjjjbhkdnaiTmbalcd4hlaDcufhxcbhminamhDdnavTmbavamcdtfydbhDkcbadaDal2cdtfgDydlgwawcjjjj94SEgwcH4aw7c:F:b:DD2cbaDydbgwawcjjjj94SEgwcH4aw7c;D;O:B8J27cbaDydwgDaDcjjjj94SEgDcH4aD7c:3F;N8N27axGhwamcdthPdndndnavTmbakawcdtfgrydbgDcuSmeadavaPfydbal2cdtfgsIdbhzcehqinaqhrdnadavaDcdtfydbal2cdtfgqIdbaz9CmbaqIdlasIdl9CmbaqIdwasIdw9BmlkarcefhqakawarfaxGgwcdtfgrydbgDcu9hmbxdkkakawcdtfgrydbgDcuSmbadamal2cdtfgsIdbhzcehqinaqhrdnadaDal2cdtfgqIdbaz9CmbaqIdlasIdl9CmbaqIdwasIdw9BmikarcefhqakawarfaxGgwcdtfgrydbgDcu9hmbkkaramBdbamhDkabaPfaDBdbamcefgmai9hmbkkakcbyd:m:jjjbH:bjjjbbaoaoyd9GcufBd9GdnaeTmbaiTmbcbhDaehwinawaDBdbawclfhwaiaDcefgD9hmbkcbhDaehwindnaDabydbgrSmbawaearcdtfgrydbBdbaraDBdbkawclfhwabclfhbaiaDcefgD9hmbkkk:hrdvuv998Jjjjjbca9Rgoczfcwfcbyd11jjbBdbaocb8Pdj1jjb83izaocwfcbydN1jjbBdbaocb8Pd:m1jjb83ibdnadTmbaicd4hrdnabmbdnalTmbcbhwinaealawcdtfydbar2cdtfhDcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkawcefgwad9hmbxikkarcdthwcbhDincbhiinaoczfaifgqaeaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkaeawfheaDcefgDad9hmbxdkkdnalTmbcbhwinabawcx2fgiaealawcdtfydbar2cdtfgDIdbUdbaiaDIdlUdlaiaDIdwUdwcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkawcefgwad9hmbxdkkarcdthlcbhwaehDinabawcx2fgiaeawar2cdtfgqIdbUdbaiaqIdlUdlaiaqIdwUdwcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkaDalfhDawcefgwad9hmbkkJbbbbaoIdbaoIdzgx:tgkakJbbbb9DEgkaoIdlaoIdCgm:tgPaPak9DEgkaoIdwaoIdKgP:tgsasak9DEhsdnabTmbadTmbJbbbbJbbjZas:vasJbbbb9BEhkinabakabIdbax:tNUdbabclfgoakaoIdbam:tNUdbabcwfgoakaoIdbaP:tNUdbabcxfhbadcufgdmbkkdnavTmbavaPUdwavamUdlavaxUdbkask:ZlewudnaeTmbcbhvabhoinaoavBdbaoclfhoaeavcefgv9hmbkkdnaiTmbcbhrinadarcdtfhwcbhDinalawaDcdtgvc:G1jjbfydbcdtfydbcdtfydbhodnabalawavfydbcdtfydbgqcdtfgkydbgvaqSmbinakabavgqcdtfgxydbgvBdbaxhkaqav9hmbkkdnabaocdtfgkydbgvaoSmbinakabavgocdtfgxydbgvBdbaxhkaoav9hmbkkdnaqaoSmbabaqaoaqao0Ecdtfaqaoaqao6EBdbkaDcefgDci9hmbkarcifgrai6mbkkdnaembcbskcbhxindnalaxcdtgvfydbax9hmbaxhodnabavfgDydbgvaxSmbaDhqinaqabavgocdtfgkydbgvBdbakhqaoav9hmbkkaDaoBdbkaxcefgxae9hmbkcbhvabhocbhkindndnavalydbgq9hmbdnavaoydbgq9hmbaoakBdbakcefhkxdkaoabaqcdtfydbBdbxekaoabaqcdtfydbBdbkaoclfhoalclfhlaeavcefgv9hmbkakk;Jiilud99duabcbaecltz:tjjjbhvdnalTmbadhoaihralhwinarcwfIdbhDarclfIdbhqavaoydbcltfgkarIdbakIdbMUdbakclfgxaqaxIdbMUdbakcwfgxaDaxIdbMUdbakcxfgkakIdbJbbjZMUdbaoclfhoarcxfhrawcufgwmbkkdnaeTmbavhraehkinarcxfgoIdbhDaocbBdbararIdbJbbbbJbbjZaD:vaDJbbbb9BEgDNUdbarclfgoaDaoIdbNUdbarcwfgoaDaoIdbNUdbarczfhrakcufgkmbkkdnalTmbinavadydbcltfgrcxfgkaicwfIdbarcwfIdb:tgDaDNaiIdbarIdb:tgDaDNaiclfIdbarclfIdb:tgDaDNMMgDakIdbgqaqaD9DEUdbadclfhdaicxfhialcufglmbkkdnaeTmbavcxfhrinabarIdbUdbarczfhrabclfhbaecufgembkkk:moerudnaoTmbaecd4hzdnavTmbaicd4hHavcdthOcbhAindnaPaAfRbbTmbaAhednaDTmbaDaAcdtfydbhekdnasTmbasaefRbbceGmekdnamaAfRbbclSmbabaeaz2cdtfgiaraAcx2fgCIdbakNaxIdbMUdbaiaCIdlakNaxIdlMUdlaiaCIdwakNaxIdwMUdwkadaeaH2cdtfhXaqheawhiavhCinaXaeydbcdtgQfaiIdbalaQfIdb:vUdbaeclfheaiclfhiaCcufgCmbkkawaOfhwaAcefgAao9hmbxdkkdnasmbcbheaDhiindnaPaefRbbTmbaehCdnaDTmbaiydbhCkamaefRbbclSmbabaCaz2cdtfgCarIdbakNaxIdbMUdbaCarclfIdbakNaxIdlMUdlaCarcwfIdbakNaxIdwMUdwkaiclfhiarcxfhraoaecefge9hmbxdkkdnaDTmbindnaPRbbTmbasaDydbgefRbbceGmbamRbbclSmbabaeaz2cdtfgearIdbakNaxIdbMUdbaearclfIdbakNaxIdlMUdlaearcwfIdbakNaxIdwMUdwkaPcefhPaDclfhDamcefhmarcxfhraocufgombxdkkazcdthicbheindnaPaefRbbTmbasaefRbbceGmbamaefRbbclSmbabarIdbakNaxIdbMUdbabclfarclfIdbakNaxIdlMUdbabcwfarcwfIdbakNaxIdwMUdbkarcxfhrabaifhbaoaecefge9hmbkkk8MbabaeadaialavcbcbcbcbcbaoarawaDz:bjjjbk8MbabaeadaialavaoarawaDaqakaxamaPz:bjjjbkRbababaeadaialavaoarawaDaqakaxcjjjjdVamz:bjjjbk:d8Koque99due99duq998Jjjjjbc;Wb9Rgq8Kjjjjbcbhkaqcxfcbc;Kbz:tjjjb8Aaqcualcx2alc;v:Q;v:Qe0Ecbyd1:jjjbHjjjjbbgxBdxaqceBd2axaialavcbcbz:ejjjb8AaqcualcdtalcFFFFi0Egmcbyd1:jjjbHjjjjbbgiBdzaqcdBd2dndnJFF959eJbbjZawJbbjZawJbbjZ9DE:vawJ9VO:d869DEgw:lJbbb9p9DTmbaw:OhPxekcjjjj94hPkadci9Uhsarco9UhzdndnaombaPcd9imekdnalTmbaPcuf:YhwdnaoTmbcbhvaihHaxhOindndnaoavfRbbceGTmbavcjjjjlVhAxekdndnaOclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcqthAdndnaOcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXVhAdndnaOIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXcCtVhAkaHaABdbaHclfhHaOcxfhOalavcefgv9hmbxdkkaxhvaihOalhHindndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcCthAdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqtaAVhAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaOaAaXVBdbavcxfhvaOclfhOaHcufgHmbkkadTmbcbhkaehvcbhOinakaiavclfydbcdtfydbgHaiavcwfydbcdtfydbgA9haiavydbcdtfydbgXaH9haXaA9hGGfhkavcxfhvaOcifgOad6mbkkarci9UhQdndnaz:Z:rJbbbZMgw:lJbbb9p9DTmbaw:Ohvxekcjjjj94hvkaQ:ZhLcbhKc:bwhzdninakaQ9pmeazaP9Rcd9imeavazcufavaz9iEaPcefavaP9kEhYdnalTmbaYcuf:YhwdnaoTmbcbhOaihHaxhvindndnaoaOfRbbceGTmbaOcjjjjlVhAxekdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcqthAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXVhAdndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXcCtVhAkaHaABdbaHclfhHavcxfhvalaOcefgO9hmbxdkkaxhvaihOalhHindndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcCthAdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqtaAVhAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaOaAaXVBdbavcxfhvaOclfhOaHcufgHmbkkcbhOdnadTmbaehvcbhHinaOaiavclfydbcdtfydbgAaiavcwfydbcdtfydbgX9haiavydbcdtfydbgraA9haraX9hGGfhOavcxfhvaHcifgHad6mbkkJbbbbh8Adnas:ZgCaL:taY:Ygwaz:Y:tgENak:Zg3aO:Zg5:tNa3aL:tawaP:Y:tg8ENa5aC:tNMg8FJbbbb9BmbaCa3:ta8EaEa5aL:tNNNa8F:vh8AkdndnaOaQ0mbaOhkaYhPxekaOhsaYhzkdndnaKcl0mbdna8AawMJbbbZMgw:lJbbb9p9DTmbaw:Ohvxdkcjjjj94hvxekaPazfcd9ThvkaKcefgKcs9hmbkkdndndnakmbJbbjZhwcbhicdhvaDmexdkalcd4alfhHcehOinaOgvcethOavaH6mbkcbhOaqcuavcdtgYavcFFFFi0Ecbyd1:jjjbHjjjjbbgKBdCaqciBd2aqamcbyd1:jjjbHjjjjbbgzBdKaqclBd2dndndndnalTmbaPcuf:YhwaoTmecbhOaihAaxhHindndnaoaOfRbbceGTmbaOcjjjjlVhXxekdndnaHclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqthXdndnaHcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkaXarVhXdndnaHIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkaXarcCtVhXkaAaXBdbaAclfhAaHcxfhHalaOcefgO9hmbxikkaKcFeaYz:tjjjb8AcbhPcbhvxdkaxhOaihHalhAindndnaOIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcCthXdndnaOclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkarcqtaXVhXdndnaOcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkaHaXarVBdbaOcxfhOaHclfhHaAcufgAmbkkaKcFeaYz:tjjjbhravcufhocbhPcbhYindndndnaraiaYcdtgKfydbgAcm4aA7c:v;t;h;Ev2gvcs4av7aoGgHcdtfgXydbgOcuSmbcehvinaiaOcdtgOfydbaASmdaHavfhOavcefhvaraOaoGgHcdtfgXydbgOcu9hmbkkaXaYBdbaPhvaPcefhPxekazaOfydbhvkazaKfavBdbaYcefgYal9hmbkcuaPc8S2gOaPc;D;O;f8U0Ehvkcbhraqavcbyd1:jjjbHjjjjbbgvBd3aqcvBd2avcbaOz:tjjjbhOdnadTmbaehiinJbbnnJbbjZazaiydbgAcdtfydbgvazaiclfydbgHcdtfydbgYSavazaicwfydbgXcdtfydbgKSGgoEh8EdnaxaHcx2fgHIdbaxaAcx2fgAIdbg5:tgCaxaXcx2fgXIdlaAIdlg8A:tgwNaXIdba5:tg3aHIdla8A:tg8FN:tgLaLNa8FaXIdwaAIdwgE:tgaNawaHIdwaE:tg8FN:tgwawNa8Fa3NaaaCN:tgCaCNMM:rg3Jbbbb9ETmbaLa3:vhLaCa3:vhCawa3:vhwkaOavc8S2fgvavIdbawa8Ea3:rNg3awNNg8FMUdbavaCa3aCNgaNghavIdlMUdlavaLa3aLNg8ENggavIdwMUdwavaaawNgaavIdxMUdxava8EawNg8JavIdzMUdzava8EaCNg8EavIdCMUdCavawa3aLaENawa5Na8AaCNMM:mg8ANg5NgwavIdKMUdKavaCa5NgCavId3MUd3avaLa5NgLavIdaMUdaava5a8ANg5avId8KMUd8Kava3avIdyMUdydnaombaOaYc8S2fgva8FavIdbMUdbavahavIdlMUdlavagavIdwMUdwavaaavIdxMUdxava8JavIdzMUdzava8EavIdCMUdCavawavIdKMUdKavaCavId3MUd3avaLavIdaMUdaava5avId8KMUd8Kava3avIdyMUdyaOaKc8S2fgva8FavIdbMUdbavahavIdlMUdlavagavIdwMUdwavaaavIdxMUdxava8JavIdzMUdzava8EavIdCMUdCavawavIdKMUdKavaCavId3MUd3avaLavIdaMUdaava5avId8KMUd8Kava3avIdyMUdykaicxfhiarcifgrad6mbkkcbhAaqcuaPcdtgvaPcFFFFi0Egicbyd1:jjjbHjjjjbbgHBdaaqcoBd2aqaicbyd1:jjjbHjjjjbbgiBd8KaqcrBd2aHcFeavz:tjjjbhYdnalTmbazhHinJbbbbJbbjZaOaHydbgXc8S2fgvIdygw:vawJbbbb9BEavIdwaxcwfIdbgwNavIdzaxIdbgCNavIdaMgLaLMMawNavIdlaxclfIdbgLNavIdCawNavId3MgwawMMaLNavIdbaCNavIdxaLNavIdKMgwawMMaCNavId8KMMM:lNhwdndnaYaXcdtgvfgXydbcuSmbaiavfIdbaw9ETmekaXaABdbaiavfawUdbkaHclfhHaxcxfhxalaAcefgA9hmbkkJbbbbhwdnaPTmbinaiIdbgCawawaC9DEhwaiclfhiaPcufgPmbkkakcd4akfhOcehiinaigvcethiavaO6mbkcbhiaqcuavcdtgOavcFFFFi0Ecbyd1:jjjbHjjjjbbgHBdyaHcFeaOz:tjjjbhXdnadTmbavcufhrcbhPcbhxindnazaeaxcdtfgvydbcdtfydbgiazavclfydbcdtfydbgOSmbaiazavcwfydbcdtfydbgvSmbaOavSmbaYavcdtfydbhAdndnaYaOcdtfydbgvaYaicdtfydbgi9pmbavaA9pmbaAhlaihoavhAxekdnaAai9pmbaAav9pmbaihlavhoxekavhlaAhoaihAkabaPcx2fgvaABdbavcwfaoBdbavclfalBdbdnaXaoc:3F;N8N2alc:F:b:DD27aAc;D;O:B8J27arGgOcdtfgvydbgicuSmbcehHinaHhvdnabaicx2fgiydbaA9hmbaiydlal9hmbaiydwaoSmikavcefhHaXaOavfarGgOcdtfgvydbgicu9hmbkkavaPBdbaPcefhPkaxcifgxad6mbkaPci2hikdnaDmbcwhvxdkaw:rhwcwhvkaDawUdbkavcdthvdninavTmeavc98fgvaqcxffydbcbyd:m:jjjbH:bjjjbbxbkkaqc;Wbf8Kjjjjbaik:2ldwue9:8Jjjjjbc;Wb9Rgr8Kjjjjbcbhwarcxfcbc;Kbz:tjjjb8AdnabaeSmbabaeadcdtzMjjjb8AkarcualcdtalcFFFFi0EgDcbyd1:jjjbHjjjjbbgqBdxarceBd2aqcbaialavcbarcxfz:djjjbcualcx2alc;v:Q;v:Qe0Ecbyd1:jjjbHjjjjbbhkarcxfaryd2gxcdtgmfakBdbaraxcefgPBd2akaialavcbcbz:ejjjb8AarcxfaPcdtfaDcbyd1:jjjbHjjjjbbgvBdbaraxcdfgiBd2arcxfaicdtfcuavalaeadaqz:fjjjbgecltaecjjjjiGEcbyd1:jjjbHjjjjbbgiBdbaiaeavakalz:gjjjbdnadTmbaoaoNhocbhwabhlcbhkindnaiavalydbgecdtfydbcdtfIdbao9ETmbalclf8PdbhsabawcdtfgqaeBdbaqclfas83dbawcifhwkalcxfhlakcifgkad6mbkkaxcifhlamarcxffcwfhkdninalTmeakydbcbyd:m:jjjbH:bjjjbbakc98fhkalcufhlxbkkarc;Wbf8Kjjjjbawk:XCoDud99vue99vuo998Jjjjjbc;Wb9Rgw8KjjjjbdndnarmbcbhDxekawcxfcbc;Kbz:tjjjb8Aawcuadcx2adc;v:Q;v:Qe0Ecbyd1:jjjbHjjjjbbgqBdxawceBd2aqaeadaicbcbz:ejjjb8AawcuadcdtadcFFFFi0Egkcbyd1:jjjbHjjjjbbgxBdzawcdBd2adcd4adfhmceheinaegicetheaiam6mbkcbhPawcuaicdtgsaicFFFFi0Ecbyd1:jjjbHjjjjbbgzBdCawciBd2dndnar:ZgH:rJbbbZMgO:lJbbb9p9DTmbaO:Ohexekcjjjj94hekaicufhAc:bwhDcbhCadhXcbhQinaeaDcufaeaD9iEaPcefaeaP9kEhLdndnadTmbaLcuf:YhOaqhiaxheadhmindndnaiIdbaONJbbbZMgK:lJbbb9p9DTmbaK:OhYxekcjjjj94hYkaYcCthYdndnaiclfIdbaONJbbbZMgK:lJbbb9p9DTmbaK:Oh8Axekcjjjj94h8Aka8AcqtaYVhYdndnaicwfIdbaONJbbbZMgK:lJbbb9p9DTmbaK:Oh8Axekcjjjj94h8AkaeaYa8AVBdbaicxfhiaeclfheamcufgmmbkazcFeasz:tjjjbhEcbh3cbh5indnaEaxa5cdtfydbgYcm4aY7c:v;t;h;Ev2gics4ai7aAGgmcdtfg8AydbgecuSmbaeaYSmbcehiinaEamaifaAGgmcdtfg8AydbgecuSmeaicefhiaeaY9hmbkka8AaYBdba3aecuSfh3a5cefg5ad9hmbxdkkazcFeasz:tjjjb8Acbh3kJbbbbh8EdnaX:ZgKaH:taL:YgOaD:Y:tg8FNaC:Zgaa3:Zgh:tNaaaH:taOaP:Y:tggNahaK:tNMg8JJbbbb9BmbaKaa:taga8FahaH:tNNNa8J:vh8EkaPaLa3ar0giEhPaCa3aiEhCdna3arSmbaLaDaiEgDaP9Rcd9imbdndnaQcl0mbdna8EaOMJbbbZMgO:lJbbb9p9DTmbaO:Ohexdkcjjjj94hexekaPaDfcd9Theka3aXaiEhXaQcefgQcs9hmekkdndnaCmbcihicbhDxekcbhiawakcbyd1:jjjbHjjjjbbg5BdKawclBd2aPcuf:YhKdndnadTmbaqhiaxheadhmindndnaiIdbaKNJbbbZMgO:lJbbb9p9DTmbaO:OhYxekcjjjj94hYkaYcCthYdndnaiclfIdbaKNJbbbZMgO:lJbbb9p9DTmbaO:Oh8Axekcjjjj94h8Aka8AcqtaYVhYdndnaicwfIdbaKNJbbbZMgO:lJbbb9p9DTmbaO:Oh8Axekcjjjj94h8AkaeaYa8AVBdbaicxfhiaeclfheamcufgmmbkazcFeasz:tjjjbhEcbhDcbh3indndndnaEaxa3cdtgLfydbgYcm4aY7c:v;t;h;Ev2gics4ai7aAGgmcdtfg8AydbgecuSmbcehiinaxaecdtgefydbaYSmdamaifheaicefhiaEaeaAGgmcdtfg8Aydbgecu9hmbkka8Aa3BdbaDhiaDcefhDxeka5aefydbhika5aLfaiBdba3cefg3ad9hmbkcuaDc32giaDc;j:KM;jb0EhexekazcFeasz:tjjjb8AcbhDcbhekawaecbyd1:jjjbHjjjjbbgeBd3awcvBd2aecbaiz:tjjjbh8Aavcd4hxdnadTmbdnalTmbaxcdthEa5hYaqhealhmadhAina8AaYydbc32fgiaeIdbaiIdbMUdbaiaeclfIdbaiIdlMUdlaiaecwfIdbaiIdwMUdwaiamIdbaiIdxMUdxaiamclfIdbaiIdzMUdzaiamcwfIdbaiIdCMUdCaiaiIdKJbbjZMUdKaYclfhYaecxfheamaEfhmaAcufgAmbxdkka5hmaqheadhYina8Aamydbc32fgiaeIdbaiIdbMUdbaiaeclfIdbaiIdlMUdlaiaecwfIdbaiIdwMUdwaiaiIdxJbbbbMUdxaiaiIdzJbbbbMUdzaiaiIdCJbbbbMUdCaiaiIdKJbbjZMUdKamclfhmaecxfheaYcufgYmbkkdnaDTmba8AhiaDheinaiaiIdbJbbbbJbbjZaicKfIdbgO:vaOJbbbb9BEgONUdbaiclfgmaOamIdbNUdbaicwfgmaOamIdbNUdbaicxfgmaOamIdbNUdbaiczfgmaOamIdbNUdbaicCfgmaOamIdbNUdbaic3fhiaecufgembkkcbhYawcuaDcdtgLaDcFFFFi0Egicbyd1:jjjbHjjjjbbgeBdaawcoBd2awaicbyd1:jjjbHjjjjbbgEBd8KaecFeaLz:tjjjbh3dnadTmbJbbjZJbbjZaK:vaPceSEaoNgOaONhKaxcdthxalheinaKaec;81jjbalEgmIdwa8Aa5ydbgAc32fgiIdC:tgOaONamIdbaiIdx:tgOaONamIdlaiIdz:tgOaONMMNaqcwfIdbaiIdw:tgOaONaqIdbaiIdb:tgOaONaqclfIdbaiIdl:tgOaONMMMhOdndna3aAcdtgifgmydbcuSmbaEaifIdbaO9ETmekamaYBdbaEaifaOUdbka5clfh5aqcxfhqaeaxfheadaYcefgY9hmbkkaba3aLzMjjjb8AcrhikaicdthiinaiTmeaic98fgiawcxffydbcbyd:m:jjjbH:bjjjbbxbkkawc;Wbf8KjjjjbaDk:Ydidui99ducbhi8Jjjjjbca9Rglczfcwfcbyd11jjbBdbalcb8Pdj1jjb83izalcwfcbydN1jjbBdbalcb8Pd:m1jjb83ibdndnaembJbbjFhvJbbjFhoJbbjFhrxekadcd4cdthwincbhdinalczfadfgDabadfIdbgvaDIdbgoaoav9EEUdbaladfgDavaDIdbgoaoav9DEUdbadclfgdcx9hmbkabawfhbaicefgiae9hmbkalIdwalIdK:thralIdlalIdC:thoalIdbalIdz:thvkJbbbbavavJbbbb9DEgvaoaoav9DEgvararav9DEk9DeeuabcFeaicdtz:tjjjbhlcbhbdnadTmbindnalaeydbcdtfgiydbcu9hmbaiabBdbabcefhbkaeclfheadcufgdmbkkabk;7idqui998Jjjjjbc;Wb9Rgl8Kjjjjbalcxfcbc;Kbz:tjjjb8Aadcd4adfhvcehoinaogrcethoarav6mbkalcuarcdtgoarcFFFFi0Ecbyd1:jjjbHjjjjbbgvBdxavcFeaoz:tjjjbhwdnadTmbaicd4hDarcufhqcbhkindndnawcbaeakaD2cdtfgrydlgiaicjjjj94SEgocH4ao7c:F:b:DD2cbarydbgxaxcjjjj94SEgocH4ao7c;D;O:B8J27cbarydwgmamcjjjj94SEgrcH4ar7c:3F;N8N27aqGgvcdtfgrydbgocuSmbam::hPai::hsax::hzcehiinaihrdnaeaoaD2cdtfgiIdbaz9CmbaiIdlas9CmbaiIdwaP9BmikarcefhiawavarfaqGgvcdtfgrydbgocu9hmbkkarakBdbakhokabakcdtfaoBdbakcefgkad9hmbkkcbhrdninarc98Smealcxfarfydbcbyd:m:jjjbH:bjjjbbarc98fhrxbkkalc;Wbf8Kjjjjbk9teiucbcbyd:q:jjjbgeabcifc98GfgbBd:q:jjjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;teeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiaeydlBdlaiaeydwBdwaiaeydxBdxaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk:3eedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdxaialBdwaialBdlaialBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabk9teiucbcbyd:q:jjjbgeabcrfc94GfgbBd:q:jjjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikTeeucbabcbyd:q:jjjbge9Rcifc98GaefgbBd:q:jjjbdnabZbcztge9nmbabae9RcFFifcz4nb8Akkk:Iedbcjwk1eFFuuFFuuFFuuFFuFFFuFFFuFbbbbbbbbebbbdbbbbbbbebbbebbbdbbbbbbbbbbbeeeeebebbebbebebbbeebbbbbbbbbbbbeeeeeebebbeeebeebbbbebebbbbbbbbbbbbbbbbbbc1Dkxebbbdbbb:GNbb",e=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var t,n=WebAssembly.instantiate(a(i),{}).then(function(g){t=g.instance,t.exports.__wasm_call_ctors()});function a(g){for(var v=new Uint8Array(g.length),y=0;y<g.length;++y){var T=g.charCodeAt(y);v[y]=T>96?T-97:T>64?T-39:T+4}for(var E=0,y=0;y<g.length;++y)v[E++]=v[y]<60?e[v[y]]:(v[y]-60)*64+v[++y];return v.buffer.slice(0,E)}function r(g){if(!g)throw new Error("Assertion failed")}function s(g){return new Uint8Array(g.buffer,g.byteOffset,g.byteLength)}function o(g,v,y,T){var E=t.exports.sbrk,A=E(y*4),R=E(y*T*4),w=new Uint8Array(t.exports.memory.buffer);w.set(s(v),R),g(A,R,y,T*4),w=new Uint8Array(t.exports.memory.buffer);var M=new Uint32Array(y);return new Uint8Array(M.buffer).set(w.subarray(A,A+y*4)),E(A-E(0)),M}function c(g,v,y){var T=t.exports.sbrk,E=T(v.length*4),A=T(y*4),R=new Uint8Array(t.exports.memory.buffer),w=s(v);R.set(w,E);var M=g(A,E,v.length,y);R=new Uint8Array(t.exports.memory.buffer);var C=new Uint32Array(y);new Uint8Array(C.buffer).set(R.subarray(A,A+y*4)),w.set(R.subarray(E,E+v.length*4)),T(E-T(0));for(var P=0;P<v.length;++P)v[P]=C[v[P]];return[C,M]}function l(g){for(var v=0,y=0;y<g.length;++y){var T=g[y];v=v<T?T:v}return v}function h(g,v,y,T,E,A,R,w,M){var C=t.exports.sbrk,P=C(4),L=C(y*4),z=C(E*A),D=C(y*4),H=new Uint8Array(t.exports.memory.buffer);H.set(s(T),z),H.set(s(v),D);var Y=g(L,D,y,z,E,A,R,w,M,P);H=new Uint8Array(t.exports.memory.buffer);var V=new Uint32Array(Y);s(V).set(H.subarray(L,L+Y*4));var K=new Float32Array(1);return s(K).set(H.subarray(P,P+4)),C(P-C(0)),[V,K[0]]}function d(g,v,y,T,E,A,R,w,M,C,P,L,z){var D=t.exports.sbrk,H=D(4),Y=D(y*4),V=D(E*A),K=D(E*w),ie=D(M.length*4),de=D(y*4),Me=C?D(E):0,Le=new Uint8Array(t.exports.memory.buffer);Le.set(s(T),V),Le.set(s(R),K),Le.set(s(M),ie),Le.set(s(v),de),C&&Le.set(s(C),Me);var Ve=g(Y,de,y,V,E,A,K,w,ie,M.length,Me,P,L,z,H);Le=new Uint8Array(t.exports.memory.buffer);var ze=new Uint32Array(Ve);s(ze).set(Le.subarray(Y,Y+Ve*4));var X=new Float32Array(1);return s(X).set(Le.subarray(H,H+4)),D(H-D(0)),[ze,X[0]]}function f(g,v,y,T,E,A,R,w,M,C,P,L,z){var D=t.exports.sbrk,H=D(4),Y=D(E*A),V=D(E*w),K=D(M.length*4),ie=D(y*4),de=C?D(E):0,Me=new Uint8Array(t.exports.memory.buffer);Me.set(s(T),Y),Me.set(s(R),V),Me.set(s(M),K),Me.set(s(v),ie),C&&Me.set(s(C),de);var Le=g(ie,y,Y,E,A,V,w,K,M.length,de,P,L,z,H);Me=new Uint8Array(t.exports.memory.buffer),s(v).set(Me.subarray(ie,ie+Le*4)),s(T).set(Me.subarray(Y,Y+E*A)),s(R).set(Me.subarray(V,V+E*w));var Ve=new Float32Array(1);return s(Ve).set(Me.subarray(H,H+4)),D(H-D(0)),[Le,Ve[0]]}function p(g,v,y,T){var E=t.exports.sbrk,A=E(y*T),R=new Uint8Array(t.exports.memory.buffer);R.set(s(v),A);var w=g(A,y,T);return E(A-E(0)),w}function b(g,v,y,T,E,A,R,w){var M=t.exports.sbrk,C=M(w*4),P=M(y*T),L=M(y*A),z=new Uint8Array(t.exports.memory.buffer);z.set(s(v),P),E&&z.set(s(E),L);var D=g(C,P,y,T,L,A,R,w);z=new Uint8Array(t.exports.memory.buffer);var H=new Uint32Array(D);return s(H).set(z.subarray(C,C+D*4)),M(C-M(0)),H}function x(g,v,y,T,E,A,R,w,M){var C=t.exports.sbrk,P=C(4),L=C(y*4),z=C(E*A),D=C(y*4),H=R?C(E):0,Y=new Uint8Array(t.exports.memory.buffer);Y.set(s(T),z),Y.set(s(v),D),R&&Y.set(s(R),H);var V=g(L,D,y,z,E,A,H,w,M,P);Y=new Uint8Array(t.exports.memory.buffer);var K=new Uint32Array(V);s(K).set(Y.subarray(L,L+V*4));var ie=new Float32Array(1);return s(ie).set(Y.subarray(P,P+4)),C(P-C(0)),[K,ie[0]]}function m(g,v,y,T,E,A,R){var w=t.exports.sbrk,M=w(y*4),C=w(E*A),P=w(y*4),L=new Uint8Array(t.exports.memory.buffer);L.set(s(T),C),L.set(s(v),P);var z=g(M,P,y,C,E,A,R);L=new Uint8Array(t.exports.memory.buffer);var D=new Uint32Array(z);return s(D).set(L.subarray(M,M+z*4)),w(M-w(0)),D}var u={LockBorder:1,Sparse:2,ErrorAbsolute:4,Prune:8,Regularize:16,Permissive:32,_InternalDebug:1<<30};return{ready:n,supported:!0,compactMesh:function(g){r(g instanceof Uint32Array||g instanceof Int32Array||g instanceof Uint16Array||g instanceof Int16Array),r(g.length%3==0);var v=g.BYTES_PER_ELEMENT==4?g:new Uint32Array(g);return c(t.exports.meshopt_optimizeVertexFetchRemap,v,l(g)+1)},generatePositionRemap:function(g,v){return r(g instanceof Float32Array),r(g.length%v==0),r(v>=3),o(t.exports.meshopt_generatePositionRemap,g,g.length/v,v)},simplify:function(g,v,y,T,E,A){r(g instanceof Uint32Array||g instanceof Int32Array||g instanceof Uint16Array||g instanceof Int16Array),r(g.length%3==0),r(v instanceof Float32Array),r(v.length%y==0),r(y>=3),r(T>=0&&T<=g.length),r(T%3==0),r(E>=0);for(var R=0,w=0;w<(A?A.length:0);++w)r(A[w]in u),R|=u[A[w]];var M=g.BYTES_PER_ELEMENT==4?g:new Uint32Array(g),C=h(t.exports.meshopt_simplify,M,g.length,v,v.length/y,y*4,T,E,R);return C[0]=g instanceof Uint32Array?C[0]:new g.constructor(C[0]),C},simplifyWithAttributes:function(g,v,y,T,E,A,R,w,M,C){r(g instanceof Uint32Array||g instanceof Int32Array||g instanceof Uint16Array||g instanceof Int16Array),r(g.length%3==0),r(v instanceof Float32Array),r(v.length%y==0),r(y>=3),r(T instanceof Float32Array),r(T.length==E*(v.length/y)),r(E>=0),r(R==null||R instanceof Uint8Array),r(R==null||R.length==v.length/y),r(w>=0&&w<=g.length),r(w%3==0),r(M>=0),r(Array.isArray(A)),r(E>=A.length),r(A.length<=32);for(var P=0;P<A.length;++P)r(A[P]>=0);for(var L=0,P=0;P<(C?C.length:0);++P)r(C[P]in u),L|=u[C[P]];var z=g.BYTES_PER_ELEMENT==4?g:new Uint32Array(g),D=d(t.exports.meshopt_simplifyWithAttributes,z,g.length,v,v.length/y,y*4,T,E*4,new Float32Array(A),R,w,M,L);return D[0]=g instanceof Uint32Array?D[0]:new g.constructor(D[0]),D},simplifyWithUpdate:function(g,v,y,T,E,A,R,w,M,C){r(g instanceof Uint32Array||g instanceof Int32Array||g instanceof Uint16Array||g instanceof Int16Array),r(g.length%3==0),r(v instanceof Float32Array),r(v.length%y==0),r(y>=3),r(T instanceof Float32Array),r(T.length==E*(v.length/y)),r(E>=0),r(R==null||R instanceof Uint8Array),r(R==null||R.length==v.length/y),r(w>=0&&w<=g.length),r(w%3==0),r(M>=0),r(Array.isArray(A)),r(E>=A.length),r(A.length<=32);for(var P=0;P<A.length;++P)r(A[P]>=0);for(var L=0,P=0;P<(C?C.length:0);++P)r(C[P]in u),L|=u[C[P]];var z=g.BYTES_PER_ELEMENT==4?g:new Uint32Array(g),D=f(t.exports.meshopt_simplifyWithUpdate,z,g.length,v,v.length/y,y*4,T,E*4,new Float32Array(A),R,w,M,L);if(g!==z)for(var P=0;P<D[0];++P)g[P]=z[P];return D},getScale:function(g,v){return r(g instanceof Float32Array),r(g.length%v==0),r(v>=3),p(t.exports.meshopt_simplifyScale,g,g.length/v,v*4)},simplifyPoints:function(g,v,y,T,E,A){return r(g instanceof Float32Array),r(g.length%v==0),r(v>=3),r(y>=0&&y<=g.length/v),T?(r(T instanceof Float32Array),r(T.length%E==0),r(E>=3),r(g.length/v==T.length/E),b(t.exports.meshopt_simplifyPoints,g,g.length/v,v*4,T,E*4,A,y)):b(t.exports.meshopt_simplifyPoints,g,g.length/v,v*4,void 0,0,0,y)},simplifySloppy:function(g,v,y,T,E,A){r(g instanceof Uint32Array||g instanceof Int32Array||g instanceof Uint16Array||g instanceof Int16Array),r(g.length%3==0),r(v instanceof Float32Array),r(v.length%y==0),r(y>=3),r(T==null||T instanceof Uint8Array),r(T==null||T.length==v.length/y),r(E>=0&&E<=g.length),r(E%3==0),r(A>=0);var R=g.BYTES_PER_ELEMENT==4?g:new Uint32Array(g),w=x(t.exports.meshopt_simplifySloppy,R,g.length,v,v.length/y,y*4,T,E,A);return w[0]=g instanceof Uint32Array?w[0]:new g.constructor(w[0]),w},simplifyPrune:function(g,v,y,T){r(g instanceof Uint32Array||g instanceof Int32Array||g instanceof Uint16Array||g instanceof Int16Array),r(g.length%3==0),r(v instanceof Float32Array),r(v.length%y==0),r(y>=3),r(T>=0);var E=g.BYTES_PER_ELEMENT==4?g:new Uint32Array(g),A=m(t.exports.meshopt_simplifyPrune,E,g.length,v,v.length/y,y*4,T);return A=g instanceof Uint32Array?A:new g.constructor(A),A}}})();var $l=new TextEncoder;function Jo(i){let e=2166136261;for(let t of $l.encode(i.toLowerCase()))e=(Math.imul(e,16777619)^t)>>>0;return e}var yy=1n<<63n;var wy=Jo("transformBone");var Xu=i=>Math.min(1,Math.max(0,i)),Kl=i=>i<=.04045?i/12.92:((i+.055)/1.055)**2.4,Ql=i=>Math.round(255*Xu(i<=.0031308?i*12.92:1.055*i**(1/2.4)-.055));var qu=/table|shelf|shelve|cabinet|sideboard|nightstand|dresser|dcupboard|dplinth|rack|counter|desk|plinth|stand|cupboard|workbench|sorting|bench|bookcase|stool|kiln|kitbox/,eh=i=>!!i.arrange||!!i.cabinet||qu.test(i.id);var un=(i,e,t,n)=>`<label class="field">${Xe(i)}<select ${e}>${t.map(a=>Array.isArray(a)?Yo(a[0],a[1],n):Yo(a,_i(String(a)),n)).join("")}</select></label>`,Ki=(i,e,t,n,a,r,s="")=>`<label class="range"><span>${Xe(i)} <output data-unit="${Xe(s)}">${Number(r.toFixed(2))}${Xe(s)}</output></span><input aria-label="${Xe(i)}" data-slide="${e}" type="range" min="${t}" max="${n}" step="${a}" value="${r}"></label>`,th=(i,e,t=!1)=>`<label class="cost" title="Price in Simoleons"><span>\xA7</span><input aria-label="Price in Simoleons for item ${e+1}" type="number" inputmode="numeric" step="1" min="0" max="999999" required value="${i.price}" ${t?"data-bag-price":"data-price"}="${e}"></label>`,nh=(i,e)=>`<label class="pick"><input type="checkbox" aria-label="Include item ${e+1}" data-choose="${e}" ${i.on?"checked":""}><span>${Qe("checkmark")}</span></label>`,Yu=(i,e)=>i.r.cabinet?'<img src="./media/display-single.webp" class="thumb" alt="">':i.r.arrange==="reading"?'<img src="./media/bedroom-single.webp" class="thumb" alt="">':Fn(e.items[i.r.id]),ih=(i,e)=>i.shot?`<img src="${i.shot}" class="thumb" alt="">`:Yu(i,e);function $o(i,e,t,n=!1){let{r:a,on:r}=i;return`<div class="part ${!n&&!r?"off":""}">${n?"":nh(i,e)}
 <button class="open-part" data-${n?"bag-":""}edit="${e}" aria-label="Customise ${Xe(Mi(a,t))}">${ih(i,t)}${Ba(a,t)}</button>
 ${th(a,e,n)}${n?On("trash_can","Remove "+Ln(a,t),'data-remove="'+e+'"'):On("pencil","Edit "+Ln(a,t),'data-edit="'+e+'"')}</div>`}function ah(i,e,t){let n=i.filter(r=>r.on).length,a=Bt.filter(r=>r!==e).sort((r,s)=>+(s.kind===e.kind)-+(r.kind===e.kind)).slice(0,2);return`<div class="heading"><h3>${n} of ${i.length} selected</h3><button class="link" data-all="${n!==i.length}">${n===i.length?"Clear all":"Select all"}</button></div>
 <p class="muted">Choose pieces and set their in-game prices in Simoleons (\xA7).</p>
 <div class="parts">${i.map((r,s)=>$o(r,s,t)).join("")}</div>
 <p class="note">${Qe("house")}<span>Room scenery stays here. Each selected piece exports separately, with its surface d\xE9cor attached.</span></p>
 <div class="related"><h4>More sets</h4><div>${a.map(r=>`<button data-related="${r.id}">${Si(r)}${r.title}</button>`).join("")}</div></div>`}function rh(i,e="Colour"){return`<div class="palette"><div class="heading"><h4>${Xe(e)}</h4><button data-tint="" class="link">Original</button></div>
 <div class="colours">${Wl.map(([t,n])=>`<button title="${t}" aria-label="${t}" style="--sw:${n}" data-tint="${n}" aria-pressed="${i.tint===n}">${i.tint===n?Qe("checkmark"):""}</button>`).join("")}
 <label class="custom" title="Custom colour">${Qe("pipette")}<input type="color" aria-label="Custom colour" data-colour value="${i.tint||"#9BE338"}"></label></div></div>`}function sh(i,e,t){let n=jl(i,t).params;return Nr(e,t).filter(([r,s,o])=>o&&!(i.arrange==="bed"&&r==="style")&&!(e.pack==="monsters"&&r==="thing")&&Object.keys(o).length>1).map(([r,s,o])=>{let c=Array.isArray(o)?o:Object.keys(o),l=n[r];return un(s,'data-param="'+Xe(r)+'"',c,l)}).join("")}function oh(i,e){return un("Design",'data-change="variant"',e.rows.map((t,n)=>[n,e.labels?.[n]||(n===e.cover?"Original \xB7 ":"")+(n+1)+" / "+e.rows.length]),i.variant)}function ch(i,e){return e.pack==="plants"?un("Planter",'data-change="pot"',[["none","No pot"],["cream","Ceramic"],["clay","Clay"]],i.pot):""}var Ju=[["friends","Plush parade"],["pantry","Pantry"],["spa","Bathroom"],["minerals","Geology"],["empty","Empty"]];function Zu(i){let e=i.cabinet,t=(n,a)=>un(n,'data-frame="'+a+'"',Pr.map(([r,s])=>[s,r]),e[a]);return`<div class="heading"><h4>Cabinet builder</h4>${Qe("hammer")}</div>
 <div class="mix">${un("Load layout",'data-frame="preset"',Ju,e.preset)}${un("Shelves",'data-frame="rows"',[2,3,4],e.rows)}${un("Sections",'data-frame="cols"',[1,2,3],e.cols)}${t("Wood & shelves","frame")}${t("Back panel","back")}</div>`}function $u(i,e){return i?`<details class="technical"><summary>Model details</summary>
 <p>${i.dims.map(t=>t.toFixed(2)).join(" \xD7 ")} tiles \xB7 width, height, depth</p>
 <p>Prepared triangles \xB7 ${i.levels.map(Xo).join(" / ")}</p>
 ${i.notes.map(t=>"<p>"+Xe(t)+"</p>").join("")}
 <label class="low"><input type="checkbox" data-change="smallLOD" ${e.smallLOD?"checked":""}>Prefer fewer triangles</label></details>`:""}function lh(i,e,t,n,a){let{r,m:s}=i,o=t.items[r.id],c=s?.surfaces,l=c?.length?`<button class="style-it" data-style><span>${Qe("move")} Style surface</span><small>${r.decor.length?"Arrange "+r.decor.length+" accessories":"Add clutter"} \xB7 ${c.length} ${c.length===1?"surface":"surfaces"} ${Qe("arrow_right")}</small></button>`:!s&&eh(r)&&r.arrange!=="bed"?'<div class="looking">Finding flat surfaces\u2026</div>':"";return`<div class="piece-title">
 ${n?nh(i,e):""}${ih(i,t)}${Ba(r,t)}${th(r,e)}</div>
 <p class="muted">\xA7 In-game price \xB7 Free download</p>
 ${l}${r.cabinet?Zu(r):`<div class="mix">${oh(r,o)}${ch(r,o)}${sh(r,o,t)}</div>`}
 ${r.cabinet?"":rh(r,o.pack==="plants"&&r.pot!=="none"?"Pot colour":o.pack==="furniture"?"Main colour":"Colour")}
 ${r.tint&&!r.cabinet?un("Surface finish",'data-change="finish"',[["original","Original texture"],["linen","Linen"],["wool","Wool"],["wood","Wood"],["stone","Stone"]],r.finish):""}
 ${Ki("Body size","size",.12,3.9,.01,r.size," tiles")}
 <div id="technical">${$u(s,r)}</div>
 ${n?`<div class="piece-actions">${jt("All pieces","grid_fine",'data-mode="scene"')}${jt("This piece only","arrow_down_to_bracket","data-alone","plain")}</div>`:""}
 <p class="note">${Qe("cube")}<span>Static decoration. No seating, storage or interactions. ${r.decor.length?"Accessories are part of the same object.":""}</span></p>`}var Zo=[["Favourites","potteryvase potterymug potterybowl potteryjar potteryplate artsketchbook ftablelamp knitbasket knityarn sewingfolded plaloe plmonstera monsterpenguin monsterhedgehog monstersheep idol trgemstone trcrystals"],["Produce","sproduceapples sproducebananas sproducegrapes sproducetomatoes mfruit plstrawberry plpumpkin pllettuce"],["Groceries","sgroceriescoffee sgroceriesjam sgroceriesflakes sgroceriesloops sgroceriesbeans sgroceriescorn sgroceriesshells drink dshake dsodabottle mcake mcookies mdonuts mfruit"],["Housewares","potterymug potterybowl potteryplate potteryteapot potterypitcher potteryvase potteryjar potteryplanter ftablelamp shouseholdtissues shouseholdtowels spharmacycream spharmacypaste shouseholddetergent shouseholdsoftener sewingbox sewingfolded sewingmachine sewingcushion knityarn knitbasket knitjar knitbowl artsketchbook artbrushjar artfruit deskglobe"],["Plants","plmonstera plfern plaloe plgrass plrose pltulip plsunflower pllavender plbamboo"],["Gems & idols","idol gem crystal trcrystals trgemstone trboulders trore relic pearl chest coins goblet"],["Plushies",""]];function Ko(i,e){let t=Zo[e]||Zo[0],n=t[1].split(" ").filter(a=>a&&i.items[a]);return t[0]==="Plushies"&&(n=Object.keys(i.items).filter(a=>i.items[a].pack==="monsters")),t[0]==="Groceries"&&(n=[...new Set(n.concat(Object.keys(i.items).filter(a=>/^s(groceries|dairy|bakery)/.test(a))))]),t[0]==="Produce"&&(n=[...new Set(n.concat(Object.keys(i.items).filter(a=>a.startsWith("sproduce"))))]),`<div class="heading"><h4>Add clutter</h4>${un("",'data-clutter aria-label="Clutter category"',Zo.map(([a],r)=>[r,a]),e)}</div>
 <div class="little-grid">${n.map(a=>`<button data-add="${a}" aria-label="Add ${Xe(i.items[a].name)}">${Fn(i.items[a])}${Xe(_i(i.items[a].name))}</button>`).join("")}</div>`}function wn(i,e){let{m:t,r:n}=i,a=n.decor.find(h=>h.uid===e.child),r=t.placed.find(h=>h.uid===a?.uid),s=t.surfaces.map(h=>({plane:h,label:h.name,parent:"host"})),o=a?n.decor.indexOf(a):n.decor.length;for(let h of n.decor.slice(0,o)){let d=t.placed.find(f=>f.uid===h.uid)?.top;d&&s.push({plane:d,label:"On "+(n.decor.indexOf(h)+1)+" \xB7 "+h.id,parent:h.uid})}let c=a?a.parent+"."+a.surface:e.spot,l=s.find(h=>h.parent+"."+h.plane.id===c)||s.find(h=>h.plane.id==="top")||s[0];return{c:a,placement:r,plane:l?.plane,slot:l,planes:s}}function hh(i,e,t){let{c:n,placement:a,plane:r,slot:s,planes:o}=wn(i,t),c=n&&e.items[n.id],{r:l,m:h}=i;if(!r)return"<p>Choose another surface.</p>"+jt("Item details","cube",'data-mode="piece"');let d=o.map(b=>{let x=l.decor.find(m=>m.uid===b.parent);return[b.parent+"."+b.plane.id,x?"On "+(1+l.decor.indexOf(x))+" \xB7 "+e.items[x.id].name:b.plane.name+" \xB7 "+b.plane.y.toFixed(2)]}),f=l.decor.map((b,x)=>[b.uid,x+1+" \xB7 "+_i(e.items[b.id].name)]),p=a&&a.size<n?.size-.001;return`<div class="heading"><h3>Style surface</h3>${jt("Done","checkmark",'data-mode="piece"',"primary small")}</div>
 <p class="muted">Choose a shelf or an object top. Tap the highlighted area to place. Everything exports as one piece.</p>
 <div class="choose-spot">
 ${un("Accessory","data-who",[["","New accessory"],...f],n?.uid||"")}
 ${un("Place on","data-where",d,s.parent+"."+r.id)}
 </div>
 <div class="map-wrap"><div id="map" title="Position on surface" aria-label="Place on the shelf. Use the position sliders for keyboard control."><canvas width="640" height="168"></canvas></div>
 ${On("reticle","Focus on this surface","data-focus")}</div>
 ${n?`<div class="ornament">${Fn(c)}<strong>${Xe(_i(c.name))}</strong>${On("duplicate","Duplicate","data-copy")}${On("trash_can","Remove accessory and anything stacked on it","data-del")}</div>
 <div class="dims">${Ki("Side to side","u",-1,1,.01,n.u)}${Ki("Back to front","v",-1,1,.01,n.v)}${Ki("Rotate","angle",-180,180,1,n.angle,"\xB0")}${Ki("Size","size",.06,1.2,.01,n.size," tiles")}${Ki("Height offset","lift",0,Math.max(.01,Math.min(1.2,Math.floor(r.clearance*100)/100)),.01,n.lift," tiles")}</div>
 ${p?'<p class="muted">Fitted to '+a.size.toFixed(2)+" tiles for shelf clearance.</p>":""}
 <details class="paint"><summary>Colour & design</summary>${rh(n,c.pack==="plants"&&n.pot!=="none"?"Pot colour":"Colour")}<div class="mix">${oh(n,c)}${ch(n,c)}${sh(n,c,e)}</div></details>`:'<p class="muted">Choose a small object below.</p>'}
 <div id="clutter">${Ko(e,t.group)}</div>`}function Qo(i,e){let{c:t,plane:n,slot:a}=wn(i,e),r=se("#map canvas");if(!r||!n)return;let s=r.getContext("2d"),o=r.width,c=r.height;s.clearRect(0,0,o,c),s.fillStyle="#9BE338";for(let h=0;h<n.cells.length;h++)n.cells[h]&&s.fillRect(h%n.cols*o/n.cols,Math.floor(h/n.cols)*c/n.rows,o/n.cols+1,c/n.rows+1);s.lineWidth=1.5,s.strokeStyle="#1f1a172b";for(let h=1;h<12;h++)s.beginPath(),s.moveTo(h*o/12,0),s.lineTo(h*o/12,c),s.stroke();for(let h=1;h<4;h++)s.beginPath(),s.moveTo(0,h*c/4),s.lineTo(o,h*c/4),s.stroke();for(let h=1;h<n.divisions&&n.id!=="top";h++)s.fillRect(h*o/n.divisions-3,0,6,c);function l(h,d,f,p){let b=Math.min(o-20,Math.max(20,(h+1)*.5*o)),x=Math.min(c-20,Math.max(20,(d+1)*.5*c));s.fillStyle=p?"#1f1a17":"#fff",s.beginPath(),s.arc(b,x,19,0,Math.PI*2),s.fill(),s.fillStyle=p?"#fff":"#1f1a17",s.textAlign="center",s.font="bold 23px sans-serif",s.fillText(f,b,x+8)}i.r.decor.forEach((h,d)=>{let f=i.m.placed.find(p=>p.uid===h.uid);h.parent===a.parent&&h.surface===n.id&&l(f?2*(f.position[0]-n.x)/n.width:h.u,f?2*(f.position[2]-n.z)/n.depth:h.v,d+1,h===t)}),t||l(e.u,e.v,"+",!0)}var Ph=0,Nc=1,Nh=2;var Dc=1,Es=2,An=3,jn=0,Vt=1,an=2,Zn=0,Ui=1,Lc=2,kc=3,Fc=4,Dh=5,hi=100,Lh=101,kh=102,Fh=103,Oh=104,Bh=200,zh=201,Hh=202,Vh=203,ns=204,is=205,Gh=206,Wh=207,jh=208,Xh=209,qh=210,Yh=211,Jh=212,Zh=213,$h=214,Ts=0,As=1,Is=2,Pi=3,Cs=4,Rs=5,Us=6,Ps=7,Oc=0,Kh=1,Qh=2,$n=0,ed=1,td=2,nd=3,id=4,ad=5,rd=6,sd=7;var Bc=300,Li=301,ki=302,Ns=303,Ds=304,dr=306,as=1e3,li=1001,rs=1002,qt=1003,od=1004;var ur=1005;var Yt=1006,Ls=1007;var In=1008;var xn=1009,zc=1010,Hc=1011,Ma=1012,ks=1013,bi=1014,Cn=1015,wa=1016,Fs=1017,Os=1018,Sa=1020,Vc=35902,Gc=35899,Wc=1021,jc=1022,ln=1023,ua=1026,Ea=1027,Xc=1028,Bs=1029,qc=1030,zs=1031;var Hs=1033,fr=33776,pr=33777,mr=33778,gr=33779,Vs=35840,Gs=35841,Ws=35842,js=35843,Xs=36196,qs=37492,Ys=37496,Js=37808,Zs=37809,$s=37810,Ks=37811,Qs=37812,eo=37813,to=37814,no=37815,io=37816,ao=37817,ro=37818,so=37819,oo=37820,co=37821,lo=36492,ho=36494,uo=36495,fo=36283,po=36284,mo=36285,go=36286;var ja=2300,ss=2301,ts=2302,Sc=2400,Ec=2401,Tc=2402;var cd=3200,ld=3201;var Yc=0,hd=1,Kn="",Ct="srgb",Ni="srgb-linear",Xa="linear",tt="srgb";var Ri=7680;var Ac=519,dd=512,ud=513,fd=514,Jc=515,pd=516,md=517,gd=518,bd=519,Ic=35044;var Zc="300 es",gn=2e3,qa=2001;var Xn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let a=n[e];if(a!==void 0){let r=a.indexOf(t);r!==-1&&a.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let a=n.slice(0);for(let r=0,s=a.length;r<s;r++)a[r].call(this,e);e.target=null}}},Ut=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ec=Math.PI/180,os=180/Math.PI;function br(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ut[i&255]+Ut[i>>8&255]+Ut[i>>16&255]+Ut[i>>24&255]+"-"+Ut[e&255]+Ut[e>>8&255]+"-"+Ut[e>>16&15|64]+Ut[e>>24&255]+"-"+Ut[t&63|128]+Ut[t>>8&255]+"-"+Ut[t>>16&255]+Ut[t>>24&255]+Ut[n&255]+Ut[n>>8&255]+Ut[n>>16&255]+Ut[n>>24&255]).toLowerCase()}function qe(i,e,t){return Math.max(e,Math.min(t,i))}function Ku(i,e){return(i%e+e)%e}function tc(i,e,t){return(1-t)*i+t*e}function za(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Xt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ge=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6],this.y=a[1]*t+a[4]*n+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),a=Math.sin(t),r=this.x-e.x,s=this.y-e.y;return this.x=r*n-s*a+e.x,this.y=r*a+s*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qn=class{constructor(e=0,t=0,n=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=a}static slerpFlat(e,t,n,a,r,s,o){let c=n[a+0],l=n[a+1],h=n[a+2],d=n[a+3],f=r[s+0],p=r[s+1],b=r[s+2],x=r[s+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d;return}if(o===1){e[t+0]=f,e[t+1]=p,e[t+2]=b,e[t+3]=x;return}if(d!==x||c!==f||l!==p||h!==b){let m=1-o,u=c*f+l*p+h*b+d*x,g=u>=0?1:-1,v=1-u*u;if(v>Number.EPSILON){let T=Math.sqrt(v),E=Math.atan2(T,u*g);m=Math.sin(m*E)/T,o=Math.sin(o*E)/T}let y=o*g;if(c=c*m+f*y,l=l*m+p*y,h=h*m+b*y,d=d*m+x*y,m===1-o){let T=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=T,l*=T,h*=T,d*=T}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,a,r,s){let o=n[a],c=n[a+1],l=n[a+2],h=n[a+3],d=r[s],f=r[s+1],p=r[s+2],b=r[s+3];return e[t]=o*b+h*d+c*p-l*f,e[t+1]=c*b+h*f+l*d-o*p,e[t+2]=l*b+h*p+o*f-c*d,e[t+3]=h*b-o*d-c*f-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,a){return this._x=e,this._y=t,this._z=n,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,a=e._y,r=e._z,s=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(a/2),d=o(r/2),f=c(n/2),p=c(a/2),b=c(r/2);switch(s){case"XYZ":this._x=f*h*d+l*p*b,this._y=l*p*d-f*h*b,this._z=l*h*b+f*p*d,this._w=l*h*d-f*p*b;break;case"YXZ":this._x=f*h*d+l*p*b,this._y=l*p*d-f*h*b,this._z=l*h*b-f*p*d,this._w=l*h*d+f*p*b;break;case"ZXY":this._x=f*h*d-l*p*b,this._y=l*p*d+f*h*b,this._z=l*h*b+f*p*d,this._w=l*h*d-f*p*b;break;case"ZYX":this._x=f*h*d-l*p*b,this._y=l*p*d+f*h*b,this._z=l*h*b-f*p*d,this._w=l*h*d+f*p*b;break;case"YZX":this._x=f*h*d+l*p*b,this._y=l*p*d+f*h*b,this._z=l*h*b-f*p*d,this._w=l*h*d-f*p*b;break;case"XZY":this._x=f*h*d-l*p*b,this._y=l*p*d-f*h*b,this._z=l*h*b+f*p*d,this._w=l*h*d+f*p*b;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,a=Math.sin(n);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],a=t[4],r=t[8],s=t[1],o=t[5],c=t[9],l=t[2],h=t[6],d=t[10],f=n+o+d;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(s-a)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(h-c)/p,this._x=.25*p,this._y=(a+s)/p,this._z=(r+l)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(r-l)/p,this._x=(a+s)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(s-a)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let a=Math.min(1,t/n);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,a=e._y,r=e._z,s=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+s*o+a*l-r*c,this._y=a*h+s*c+r*o-n*l,this._z=r*h+s*l+n*c-a*o,this._w=s*h-n*o-a*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,a=this._y,r=this._z,s=this._w,o=s*e._w+n*e._x+a*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=s,this._x=n,this._y=a,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-t;return this._w=p*s+t*this._w,this._x=p*n+t*this._x,this._y=p*a+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),d=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=s*d+this._w*f,this._x=n*d+this._x*f,this._y=a*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),a=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(a*Math.sin(e),a*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(dh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(dh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,a=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*a,this.y=r[1]*t+r[4]*n+r[7]*a,this.z=r[2]*t+r[5]*n+r[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,a=this.z,r=e.elements,s=1/(r[3]*t+r[7]*n+r[11]*a+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*a+r[12])*s,this.y=(r[1]*t+r[5]*n+r[9]*a+r[13])*s,this.z=(r[2]*t+r[6]*n+r[10]*a+r[14])*s,this}applyQuaternion(e){let t=this.x,n=this.y,a=this.z,r=e.x,s=e.y,o=e.z,c=e.w,l=2*(s*a-o*n),h=2*(o*t-r*a),d=2*(r*n-s*t);return this.x=t+c*l+s*d-o*h,this.y=n+c*h+o*l-r*d,this.z=a+c*d+r*h-s*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,a=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*a,this.y=r[1]*t+r[5]*n+r[9]*a,this.z=r[2]*t+r[6]*n+r[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,a=e.y,r=e.z,s=t.x,o=t.y,c=t.z;return this.x=a*c-r*o,this.y=r*s-n*c,this.z=n*o-a*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return nc.copy(this).projectOnVector(e),this.sub(nc)}reflect(e){return this.sub(nc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,a=this.z-e.z;return t*t+n*n+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let a=Math.sin(t)*e;return this.x=a*Math.sin(n),this.y=Math.cos(t)*e,this.z=a*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nc=new B,dh=new qn,Fe=class i{constructor(e,t,n,a,r,s,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,a,r,s,o,c,l)}set(e,t,n,a,r,s,o,c,l){let h=this.elements;return h[0]=e,h[1]=a,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=s,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,a=t.elements,r=this.elements,s=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],f=n[2],p=n[5],b=n[8],x=a[0],m=a[3],u=a[6],g=a[1],v=a[4],y=a[7],T=a[2],E=a[5],A=a[8];return r[0]=s*x+o*g+c*T,r[3]=s*m+o*v+c*E,r[6]=s*u+o*y+c*A,r[1]=l*x+h*g+d*T,r[4]=l*m+h*v+d*E,r[7]=l*u+h*y+d*A,r[2]=f*x+p*g+b*T,r[5]=f*m+p*v+b*E,r[8]=f*u+p*y+b*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],a=e[2],r=e[3],s=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*s*h-t*o*l-n*r*h+n*o*c+a*r*l-a*s*c}invert(){let e=this.elements,t=e[0],n=e[1],a=e[2],r=e[3],s=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=h*s-o*l,f=o*c-h*r,p=l*r-s*c,b=t*d+n*f+a*p;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/b;return e[0]=d*x,e[1]=(a*l-h*n)*x,e[2]=(o*n-a*s)*x,e[3]=f*x,e[4]=(h*t-a*c)*x,e[5]=(a*r-o*t)*x,e[6]=p*x,e[7]=(n*c-l*t)*x,e[8]=(s*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,a,r,s,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*s+l*o)+s+e,-a*l,a*c,-a*(-l*s+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ic.makeScale(e,t)),this}rotate(e){return this.premultiply(ic.makeRotation(-e)),this}translate(e,t){return this.premultiply(ic.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let a=0;a<9;a++)if(t[a]!==n[a])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ic=new Fe;function $c(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ya(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function yd(){let i=Ya("canvas");return i.style.display="block",i}var uh={};function fa(i){i in uh||(uh[i]=!0,console.warn(i))}function xd(i,e,t){return new Promise(function(n,a){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:a();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var fh=new Fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ph=new Fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qu(){let i={enabled:!0,workingColorSpace:Ni,spaces:{},convert:function(a,r,s){return this.enabled===!1||r===s||!r||!s||(this.spaces[r].transfer===tt&&(a.r=Wn(a.r),a.g=Wn(a.g),a.b=Wn(a.b)),this.spaces[r].primaries!==this.spaces[s].primaries&&(a.applyMatrix3(this.spaces[r].toXYZ),a.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===tt&&(a.r=da(a.r),a.g=da(a.g),a.b=da(a.b))),a},workingToColorSpace:function(a,r){return this.convert(a,this.workingColorSpace,r)},colorSpaceToWorking:function(a,r){return this.convert(a,r,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===Kn?Xa:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,r=this.workingColorSpace){return a.fromArray(this.spaces[r].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,r,s){return a.copy(this.spaces[r].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(a,r){return fa("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(a,r)},toWorkingColorSpace:function(a,r){return fa("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(a,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ni]:{primaries:e,whitePoint:n,transfer:Xa,toXYZ:fh,fromXYZ:ph,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ct},outputColorSpaceConfig:{drawingBufferColorSpace:Ct}},[Ct]:{primaries:e,whitePoint:n,transfer:tt,toXYZ:fh,fromXYZ:ph,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ct}}}),i}var Ye=Qu();function Wn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function da(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Qi,cs=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Qi===void 0&&(Qi=Ya("canvas")),Qi.width=e.width,Qi.height=e.height;let a=Qi.getContext("2d");e instanceof ImageData?a.putImageData(e,0,0):a.drawImage(e,0,0,e.width,e.height),n=Qi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ya("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let a=n.getImageData(0,0,e.width,e.height),r=a.data;for(let s=0;s<r.length;s++)r[s]=Wn(r[s]/255)*255;return n.putImageData(a,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Wn(t[n]/255)*255):t[n]=Wn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ef=0,pa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ef++}),this.uuid=br(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},a=this.data;if(a!==null){let r;if(Array.isArray(a)){r=[];for(let s=0,o=a.length;s<o;s++)a[s].isDataTexture?r.push(ac(a[s].image)):r.push(ac(a[s]))}else r=ac(a);n.url=r}return t||(e.images[this.uuid]=n),n}};function ac(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?cs.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var tf=0,rc=new B,Ht=class i extends Xn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=li,a=li,r=Yt,s=In,o=ln,c=xn,l=i.DEFAULT_ANISOTROPY,h=Kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=br(),this.name="",this.source=new pa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=a,this.magFilter=r,this.minFilter=s,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ge(0,0),this.repeat=new Ge(1,1),this.center=new Ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(rc).x}get height(){return this.source.getSize(rc).y}get depth(){return this.source.getSize(rc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let a=this[t];if(a===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}a&&n&&a.isVector2&&n.isVector2||a&&n&&a.isVector3&&n.isVector3||a&&n&&a.isMatrix3&&n.isMatrix3?a.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Bc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case as:e.x=e.x-Math.floor(e.x);break;case li:e.x=e.x<0?0:1;break;case rs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case as:e.y=e.y-Math.floor(e.y);break;case li:e.y=e.y<0?0:1;break;case rs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ht.DEFAULT_IMAGE=null;Ht.DEFAULT_MAPPING=Bc;Ht.DEFAULT_ANISOTROPY=1;var bt=class i{constructor(e=0,t=0,n=0,a=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,a){return this.x=e,this.y=t,this.z=n,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,a=this.z,r=this.w,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*a+s[12]*r,this.y=s[1]*t+s[5]*n+s[9]*a+s[13]*r,this.z=s[2]*t+s[6]*n+s[10]*a+s[14]*r,this.w=s[3]*t+s[7]*n+s[11]*a+s[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,a,r,c=e.elements,l=c[0],h=c[4],d=c[8],f=c[1],p=c[5],b=c[9],x=c[2],m=c[6],u=c[10];if(Math.abs(h-f)<.01&&Math.abs(d-x)<.01&&Math.abs(b-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+x)<.1&&Math.abs(b+m)<.1&&Math.abs(l+p+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,y=(p+1)/2,T=(u+1)/2,E=(h+f)/4,A=(d+x)/4,R=(b+m)/4;return v>y&&v>T?v<.01?(n=0,a=.707106781,r=.707106781):(n=Math.sqrt(v),a=E/n,r=A/n):y>T?y<.01?(n=.707106781,a=0,r=.707106781):(a=Math.sqrt(y),n=E/a,r=R/a):T<.01?(n=.707106781,a=.707106781,r=0):(r=Math.sqrt(T),n=A/r,a=R/r),this.set(n,a,r,t),this}let g=Math.sqrt((m-b)*(m-b)+(d-x)*(d-x)+(f-h)*(f-h));return Math.abs(g)<.001&&(g=1),this.x=(m-b)/g,this.y=(d-x)/g,this.z=(f-h)/g,this.w=Math.acos((l+p+u-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this.w=qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this.w=qe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ls=class extends Xn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t);let a={width:e,height:t,depth:n.depth},r=new Ht(a);this.textures=[];let s=n.count;for(let o=0;o<s;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Yt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let a=0,r=this.textures.length;a<r;a++)this.textures[a].image.width=e,this.textures[a].image.height=t,this.textures[a].image.depth=n,this.textures[a].isArrayTexture=this.textures[a].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let a=Object.assign({},e.textures[t].image);this.textures[t].source=new pa(a)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends ls{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ja=class extends Ht{constructor(e=null,t=1,n=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:a},this.magFilter=qt,this.minFilter=qt,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var hs=class extends Ht{constructor(e=null,t=1,n=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:a},this.magFilter=qt,this.minFilter=qt,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var di=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(fn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(fn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=fn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=r.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,fn):fn.fromBufferAttribute(r,s),fn.applyMatrix4(e.matrixWorld),this.expandByPoint(fn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fr.copy(n.boundingBox)),Fr.applyMatrix4(e.matrixWorld),this.union(Fr)}let a=e.children;for(let r=0,s=a.length;r<s;r++)this.expandByObject(a[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,fn),fn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ha),Or.subVectors(this.max,Ha),ea.subVectors(e.a,Ha),ta.subVectors(e.b,Ha),na.subVectors(e.c,Ha),ni.subVectors(ta,ea),ii.subVectors(na,ta),Ti.subVectors(ea,na);let t=[0,-ni.z,ni.y,0,-ii.z,ii.y,0,-Ti.z,Ti.y,ni.z,0,-ni.x,ii.z,0,-ii.x,Ti.z,0,-Ti.x,-ni.y,ni.x,0,-ii.y,ii.x,0,-Ti.y,Ti.x,0];return!sc(t,ea,ta,na,Or)||(t=[1,0,0,0,1,0,0,0,1],!sc(t,ea,ta,na,Or))?!1:(Br.crossVectors(ni,ii),t=[Br.x,Br.y,Br.z],sc(t,ea,ta,na,Or))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Bn=[new B,new B,new B,new B,new B,new B,new B,new B],fn=new B,Fr=new di,ea=new B,ta=new B,na=new B,ni=new B,ii=new B,Ti=new B,Ha=new B,Or=new B,Br=new B,Ai=new B;function sc(i,e,t,n,a){for(let r=0,s=i.length-3;r<=s;r+=3){Ai.fromArray(i,r);let o=a.x*Math.abs(Ai.x)+a.y*Math.abs(Ai.y)+a.z*Math.abs(Ai.z),c=e.dot(Ai),l=t.dot(Ai),h=n.dot(Ai);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var nf=new di,Va=new B,oc=new B,ma=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):nf.setFromPoints(e).getCenter(n);let a=0;for(let r=0,s=e.length;r<s;r++)a=Math.max(a,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Va.subVectors(e,this.center);let t=Va.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),a=(n-this.radius)*.5;this.center.addScaledVector(Va,a/n),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(oc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Va.copy(e.center).add(oc)),this.expandByPoint(Va.copy(e.center).sub(oc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},zn=new B,cc=new B,zr=new B,ai=new B,lc=new B,Hr=new B,hc=new B,Za=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,zn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=zn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(zn.copy(this.origin).addScaledVector(this.direction,t),zn.distanceToSquared(e))}distanceSqToSegment(e,t,n,a){cc.copy(e).add(t).multiplyScalar(.5),zr.copy(t).sub(e).normalize(),ai.copy(this.origin).sub(cc);let r=e.distanceTo(t)*.5,s=-this.direction.dot(zr),o=ai.dot(this.direction),c=-ai.dot(zr),l=ai.lengthSq(),h=Math.abs(1-s*s),d,f,p,b;if(h>0)if(d=s*c-o,f=s*o-c,b=r*h,d>=0)if(f>=-b)if(f<=b){let x=1/h;d*=x,f*=x,p=d*(d+s*f+2*o)+f*(s*d+f+2*c)+l}else f=r,d=Math.max(0,-(s*f+o)),p=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(s*f+o)),p=-d*d+f*(f+2*c)+l;else f<=-b?(d=Math.max(0,-(-s*r+o)),f=d>0?-r:Math.min(Math.max(-r,-c),r),p=-d*d+f*(f+2*c)+l):f<=b?(d=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(d=Math.max(0,-(s*r+o)),f=d>0?r:Math.min(Math.max(-r,-c),r),p=-d*d+f*(f+2*c)+l);else f=s>0?-r:r,d=Math.max(0,-(s*f+o)),p=-d*d+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),a&&a.copy(cc).addScaledVector(zr,f),p}intersectSphere(e,t){zn.subVectors(e.center,this.origin);let n=zn.dot(this.direction),a=zn.dot(zn)-n*n,r=e.radius*e.radius;if(a>r)return null;let s=Math.sqrt(r-a),o=n-s,c=n+s;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,a,r,s,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,a=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,a=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,s=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,s=(e.min.y-f.y)*h),n>s||r>a||((r>n||isNaN(n))&&(n=r),(s<a||isNaN(a))&&(a=s),d>=0?(o=(e.min.z-f.z)*d,c=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,c=(e.min.z-f.z)*d),n>c||o>a)||((o>n||n!==n)&&(n=o),(c<a||a!==a)&&(a=c),a<0)?null:this.at(n>=0?n:a,t)}intersectsBox(e){return this.intersectBox(e,zn)!==null}intersectTriangle(e,t,n,a,r){lc.subVectors(t,e),Hr.subVectors(n,e),hc.crossVectors(lc,Hr);let s=this.direction.dot(hc),o;if(s>0){if(a)return null;o=1}else if(s<0)o=-1,s=-s;else return null;ai.subVectors(this.origin,e);let c=o*this.direction.dot(Hr.crossVectors(ai,Hr));if(c<0)return null;let l=o*this.direction.dot(lc.cross(ai));if(l<0||c+l>s)return null;let h=-o*ai.dot(hc);return h<0?null:this.at(h/s,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},nt=class i{constructor(e,t,n,a,r,s,o,c,l,h,d,f,p,b,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,a,r,s,o,c,l,h,d,f,p,b,x,m)}set(e,t,n,a,r,s,o,c,l,h,d,f,p,b,x,m){let u=this.elements;return u[0]=e,u[4]=t,u[8]=n,u[12]=a,u[1]=r,u[5]=s,u[9]=o,u[13]=c,u[2]=l,u[6]=h,u[10]=d,u[14]=f,u[3]=p,u[7]=b,u[11]=x,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,a=1/ia.setFromMatrixColumn(e,0).length(),r=1/ia.setFromMatrixColumn(e,1).length(),s=1/ia.setFromMatrixColumn(e,2).length();return t[0]=n[0]*a,t[1]=n[1]*a,t[2]=n[2]*a,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*s,t[9]=n[9]*s,t[10]=n[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,a=e.y,r=e.z,s=Math.cos(n),o=Math.sin(n),c=Math.cos(a),l=Math.sin(a),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let f=s*h,p=s*d,b=o*h,x=o*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=p+b*l,t[5]=f-x*l,t[9]=-o*c,t[2]=x-f*l,t[6]=b+p*l,t[10]=s*c}else if(e.order==="YXZ"){let f=c*h,p=c*d,b=l*h,x=l*d;t[0]=f+x*o,t[4]=b*o-p,t[8]=s*l,t[1]=s*d,t[5]=s*h,t[9]=-o,t[2]=p*o-b,t[6]=x+f*o,t[10]=s*c}else if(e.order==="ZXY"){let f=c*h,p=c*d,b=l*h,x=l*d;t[0]=f-x*o,t[4]=-s*d,t[8]=b+p*o,t[1]=p+b*o,t[5]=s*h,t[9]=x-f*o,t[2]=-s*l,t[6]=o,t[10]=s*c}else if(e.order==="ZYX"){let f=s*h,p=s*d,b=o*h,x=o*d;t[0]=c*h,t[4]=b*l-p,t[8]=f*l+x,t[1]=c*d,t[5]=x*l+f,t[9]=p*l-b,t[2]=-l,t[6]=o*c,t[10]=s*c}else if(e.order==="YZX"){let f=s*c,p=s*l,b=o*c,x=o*l;t[0]=c*h,t[4]=x-f*d,t[8]=b*d+p,t[1]=d,t[5]=s*h,t[9]=-o*h,t[2]=-l*h,t[6]=p*d+b,t[10]=f-x*d}else if(e.order==="XZY"){let f=s*c,p=s*l,b=o*c,x=o*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=f*d+x,t[5]=s*h,t[9]=p*d-b,t[2]=b*d-p,t[6]=o*h,t[10]=x*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(af,e,rf)}lookAt(e,t,n){let a=this.elements;return en.subVectors(e,t),en.lengthSq()===0&&(en.z=1),en.normalize(),ri.crossVectors(n,en),ri.lengthSq()===0&&(Math.abs(n.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),ri.crossVectors(n,en)),ri.normalize(),Vr.crossVectors(en,ri),a[0]=ri.x,a[4]=Vr.x,a[8]=en.x,a[1]=ri.y,a[5]=Vr.y,a[9]=en.y,a[2]=ri.z,a[6]=Vr.z,a[10]=en.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,a=t.elements,r=this.elements,s=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],f=n[9],p=n[13],b=n[2],x=n[6],m=n[10],u=n[14],g=n[3],v=n[7],y=n[11],T=n[15],E=a[0],A=a[4],R=a[8],w=a[12],M=a[1],C=a[5],P=a[9],L=a[13],z=a[2],D=a[6],H=a[10],Y=a[14],V=a[3],K=a[7],ie=a[11],de=a[15];return r[0]=s*E+o*M+c*z+l*V,r[4]=s*A+o*C+c*D+l*K,r[8]=s*R+o*P+c*H+l*ie,r[12]=s*w+o*L+c*Y+l*de,r[1]=h*E+d*M+f*z+p*V,r[5]=h*A+d*C+f*D+p*K,r[9]=h*R+d*P+f*H+p*ie,r[13]=h*w+d*L+f*Y+p*de,r[2]=b*E+x*M+m*z+u*V,r[6]=b*A+x*C+m*D+u*K,r[10]=b*R+x*P+m*H+u*ie,r[14]=b*w+x*L+m*Y+u*de,r[3]=g*E+v*M+y*z+T*V,r[7]=g*A+v*C+y*D+T*K,r[11]=g*R+v*P+y*H+T*ie,r[15]=g*w+v*L+y*Y+T*de,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],a=e[8],r=e[12],s=e[1],o=e[5],c=e[9],l=e[13],h=e[2],d=e[6],f=e[10],p=e[14],b=e[3],x=e[7],m=e[11],u=e[15];return b*(+r*c*d-a*l*d-r*o*f+n*l*f+a*o*p-n*c*p)+x*(+t*c*p-t*l*f+r*s*f-a*s*p+a*l*h-r*c*h)+m*(+t*l*d-t*o*p-r*s*d+n*s*p+r*o*h-n*l*h)+u*(-a*o*h-t*c*d+t*o*f+a*s*d-n*s*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],a=e[2],r=e[3],s=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=e[9],f=e[10],p=e[11],b=e[12],x=e[13],m=e[14],u=e[15],g=d*m*l-x*f*l+x*c*p-o*m*p-d*c*u+o*f*u,v=b*f*l-h*m*l-b*c*p+s*m*p+h*c*u-s*f*u,y=h*x*l-b*d*l+b*o*p-s*x*p-h*o*u+s*d*u,T=b*d*c-h*x*c-b*o*f+s*x*f+h*o*m-s*d*m,E=t*g+n*v+a*y+r*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/E;return e[0]=g*A,e[1]=(x*f*r-d*m*r-x*a*p+n*m*p+d*a*u-n*f*u)*A,e[2]=(o*m*r-x*c*r+x*a*l-n*m*l-o*a*u+n*c*u)*A,e[3]=(d*c*r-o*f*r-d*a*l+n*f*l+o*a*p-n*c*p)*A,e[4]=v*A,e[5]=(h*m*r-b*f*r+b*a*p-t*m*p-h*a*u+t*f*u)*A,e[6]=(b*c*r-s*m*r-b*a*l+t*m*l+s*a*u-t*c*u)*A,e[7]=(s*f*r-h*c*r+h*a*l-t*f*l-s*a*p+t*c*p)*A,e[8]=y*A,e[9]=(b*d*r-h*x*r-b*n*p+t*x*p+h*n*u-t*d*u)*A,e[10]=(s*x*r-b*o*r+b*n*l-t*x*l-s*n*u+t*o*u)*A,e[11]=(h*o*r-s*d*r-h*n*l+t*d*l+s*n*p-t*o*p)*A,e[12]=T*A,e[13]=(h*x*a-b*d*a+b*n*f-t*x*f-h*n*m+t*d*m)*A,e[14]=(b*o*a-s*x*a-b*n*c+t*x*c+s*n*m-t*o*m)*A,e[15]=(s*d*a-h*o*a+h*n*c-t*d*c-s*n*f+t*o*f)*A,this}scale(e){let t=this.elements,n=e.x,a=e.y,r=e.z;return t[0]*=n,t[4]*=a,t[8]*=r,t[1]*=n,t[5]*=a,t[9]*=r,t[2]*=n,t[6]*=a,t[10]*=r,t[3]*=n,t[7]*=a,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,a))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),a=Math.sin(t),r=1-n,s=e.x,o=e.y,c=e.z,l=r*s,h=r*o;return this.set(l*s+n,l*o-a*c,l*c+a*o,0,l*o+a*c,h*o+n,h*c-a*s,0,l*c-a*o,h*c+a*s,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,a,r,s){return this.set(1,n,r,0,e,1,s,0,t,a,1,0,0,0,0,1),this}compose(e,t,n){let a=this.elements,r=t._x,s=t._y,o=t._z,c=t._w,l=r+r,h=s+s,d=o+o,f=r*l,p=r*h,b=r*d,x=s*h,m=s*d,u=o*d,g=c*l,v=c*h,y=c*d,T=n.x,E=n.y,A=n.z;return a[0]=(1-(x+u))*T,a[1]=(p+y)*T,a[2]=(b-v)*T,a[3]=0,a[4]=(p-y)*E,a[5]=(1-(f+u))*E,a[6]=(m+g)*E,a[7]=0,a[8]=(b+v)*A,a[9]=(m-g)*A,a[10]=(1-(f+x))*A,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,n){let a=this.elements,r=ia.set(a[0],a[1],a[2]).length(),s=ia.set(a[4],a[5],a[6]).length(),o=ia.set(a[8],a[9],a[10]).length();this.determinant()<0&&(r=-r),e.x=a[12],e.y=a[13],e.z=a[14],pn.copy(this);let l=1/r,h=1/s,d=1/o;return pn.elements[0]*=l,pn.elements[1]*=l,pn.elements[2]*=l,pn.elements[4]*=h,pn.elements[5]*=h,pn.elements[6]*=h,pn.elements[8]*=d,pn.elements[9]*=d,pn.elements[10]*=d,t.setFromRotationMatrix(pn),n.x=r,n.y=s,n.z=o,this}makePerspective(e,t,n,a,r,s,o=gn,c=!1){let l=this.elements,h=2*r/(t-e),d=2*r/(n-a),f=(t+e)/(t-e),p=(n+a)/(n-a),b,x;if(c)b=r/(s-r),x=s*r/(s-r);else if(o===gn)b=-(s+r)/(s-r),x=-2*s*r/(s-r);else if(o===qa)b=-s/(s-r),x=-s*r/(s-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=d,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=b,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,a,r,s,o=gn,c=!1){let l=this.elements,h=2/(t-e),d=2/(n-a),f=-(t+e)/(t-e),p=-(n+a)/(n-a),b,x;if(c)b=1/(s-r),x=s/(s-r);else if(o===gn)b=-2/(s-r),x=-(s+r)/(s-r);else if(o===qa)b=-1/(s-r),x=-r/(s-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=d,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=b,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let a=0;a<16;a++)if(t[a]!==n[a])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ia=new B,pn=new nt,af=new B(0,0,0),rf=new B(1,1,1),ri=new B,Vr=new B,en=new B,mh=new nt,gh=new qn,bn=class i{constructor(e=0,t=0,n=0,a=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,a=this._order){return this._x=e,this._y=t,this._z=n,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let a=e.elements,r=a[0],s=a[4],o=a[8],c=a[1],l=a[5],h=a[9],d=a[2],f=a[6],p=a[10];switch(t){case"XYZ":this._y=Math.asin(qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-s,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(qe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-qe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin(qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-qe(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return mh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(mh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gh.setFromEuler(this),this.setFromQuaternion(gh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bn.DEFAULT_ORDER="XYZ";var ga=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},sf=0,bh=new B,aa=new qn,Hn=new nt,Gr=new B,Ga=new B,of=new B,cf=new qn,yh=new B(1,0,0),xh=new B(0,1,0),vh=new B(0,0,1),_h={type:"added"},lf={type:"removed"},ra={type:"childadded",child:null},dc={type:"childremoved",child:null},Lt=class i extends Xn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sf++}),this.uuid=br(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new B,t=new bn,n=new qn,a=new B(1,1,1);function r(){n.setFromEuler(t,!1)}function s(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new nt},normalMatrix:{value:new Fe}}),this.matrix=new nt,this.matrixWorld=new nt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ga,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return aa.setFromAxisAngle(e,t),this.quaternion.multiply(aa),this}rotateOnWorldAxis(e,t){return aa.setFromAxisAngle(e,t),this.quaternion.premultiply(aa),this}rotateX(e){return this.rotateOnAxis(yh,e)}rotateY(e){return this.rotateOnAxis(xh,e)}rotateZ(e){return this.rotateOnAxis(vh,e)}translateOnAxis(e,t){return bh.copy(e).applyQuaternion(this.quaternion),this.position.add(bh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(yh,e)}translateY(e){return this.translateOnAxis(xh,e)}translateZ(e){return this.translateOnAxis(vh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Gr.copy(e):Gr.set(e,t,n);let a=this.parent;this.updateWorldMatrix(!0,!1),Ga.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hn.lookAt(Ga,Gr,this.up):Hn.lookAt(Gr,Ga,this.up),this.quaternion.setFromRotationMatrix(Hn),a&&(Hn.extractRotation(a.matrixWorld),aa.setFromRotationMatrix(Hn),this.quaternion.premultiply(aa.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_h),ra.child=e,this.dispatchEvent(ra),ra.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(lf),dc.child=e,this.dispatchEvent(dc),dc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_h),ra.child=e,this.dispatchEvent(ra),ra.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,a=this.children.length;n<a;n++){let s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let a=this.children;for(let r=0,s=a.length;r<s;r++)a[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ga,e,of),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ga,cf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,a=t.length;n<a;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,a=t.length;n<a;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,a=t.length;n<a;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let a=this.children;for(let r=0,s=a.length;r<s;r++)a[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(e),a.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));a.material=o}else a.material=r(e.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];a.animations.push(r(e.animations,c))}}if(t){let o=s(e.geometries),c=s(e.materials),l=s(e.textures),h=s(e.images),d=s(e.shapes),f=s(e.skeletons),p=s(e.animations),b=s(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),b.length>0&&(n.nodes=b)}return n.object=a,n;function s(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let a=e.children[n];this.add(a.clone())}return this}};Lt.DEFAULT_UP=new B(0,1,0);Lt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var mn=new B,Vn=new B,uc=new B,Gn=new B,sa=new B,oa=new B,Mh=new B,fc=new B,pc=new B,mc=new B,gc=new bt,bc=new bt,yc=new bt,ci=class i{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,a){a.subVectors(n,t),mn.subVectors(e,t),a.cross(mn);let r=a.lengthSq();return r>0?a.multiplyScalar(1/Math.sqrt(r)):a.set(0,0,0)}static getBarycoord(e,t,n,a,r){mn.subVectors(a,t),Vn.subVectors(n,t),uc.subVectors(e,t);let s=mn.dot(mn),o=mn.dot(Vn),c=mn.dot(uc),l=Vn.dot(Vn),h=Vn.dot(uc),d=s*l-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,p=(l*c-o*h)*f,b=(s*h-o*c)*f;return r.set(1-p-b,b,p)}static containsPoint(e,t,n,a){return this.getBarycoord(e,t,n,a,Gn)===null?!1:Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getInterpolation(e,t,n,a,r,s,o,c){return this.getBarycoord(e,t,n,a,Gn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Gn.x),c.addScaledVector(s,Gn.y),c.addScaledVector(o,Gn.z),c)}static getInterpolatedAttribute(e,t,n,a,r,s){return gc.setScalar(0),bc.setScalar(0),yc.setScalar(0),gc.fromBufferAttribute(e,t),bc.fromBufferAttribute(e,n),yc.fromBufferAttribute(e,a),s.setScalar(0),s.addScaledVector(gc,r.x),s.addScaledVector(bc,r.y),s.addScaledVector(yc,r.z),s}static isFrontFacing(e,t,n,a){return mn.subVectors(n,t),Vn.subVectors(e,t),mn.cross(Vn).dot(a)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,a){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,n,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mn.subVectors(this.c,this.b),Vn.subVectors(this.a,this.b),mn.cross(Vn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,a,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,a,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,a=this.b,r=this.c,s,o;sa.subVectors(a,n),oa.subVectors(r,n),fc.subVectors(e,n);let c=sa.dot(fc),l=oa.dot(fc);if(c<=0&&l<=0)return t.copy(n);pc.subVectors(e,a);let h=sa.dot(pc),d=oa.dot(pc);if(h>=0&&d<=h)return t.copy(a);let f=c*d-h*l;if(f<=0&&c>=0&&h<=0)return s=c/(c-h),t.copy(n).addScaledVector(sa,s);mc.subVectors(e,r);let p=sa.dot(mc),b=oa.dot(mc);if(b>=0&&p<=b)return t.copy(r);let x=p*l-c*b;if(x<=0&&l>=0&&b<=0)return o=l/(l-b),t.copy(n).addScaledVector(oa,o);let m=h*b-p*d;if(m<=0&&d-h>=0&&p-b>=0)return Mh.subVectors(r,a),o=(d-h)/(d-h+(p-b)),t.copy(a).addScaledVector(Mh,o);let u=1/(m+x+f);return s=x*u,o=f*u,t.copy(n).addScaledVector(sa,s).addScaledVector(oa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},vd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},Wr={h:0,s:0,l:0};function xc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var He=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ye.colorSpaceToWorking(this,t),this}setRGB(e,t,n,a=Ye.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ye.colorSpaceToWorking(this,a),this}setHSL(e,t,n,a=Ye.workingColorSpace){if(e=Ku(e,1),t=qe(t,0,1),n=qe(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,s=2*n-r;this.r=xc(s,r,e+1/3),this.g=xc(s,r,e),this.b=xc(s,r,e-1/3)}return Ye.colorSpaceToWorking(this,a),this}setStyle(e,t=Ct){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,s=a[1],o=a[2];switch(s){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=a[1],s=r.length;if(s===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ct){let n=vd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Wn(e.r),this.g=Wn(e.g),this.b=Wn(e.b),this}copyLinearToSRGB(e){return this.r=da(e.r),this.g=da(e.g),this.b=da(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ct){return Ye.workingToColorSpace(Pt.copy(this),e),Math.round(qe(Pt.r*255,0,255))*65536+Math.round(qe(Pt.g*255,0,255))*256+Math.round(qe(Pt.b*255,0,255))}getHexString(e=Ct){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ye.workingColorSpace){Ye.workingToColorSpace(Pt.copy(this),t);let n=Pt.r,a=Pt.g,r=Pt.b,s=Math.max(n,a,r),o=Math.min(n,a,r),c,l,h=(o+s)/2;if(o===s)c=0,l=0;else{let d=s-o;switch(l=h<=.5?d/(s+o):d/(2-s-o),s){case n:c=(a-r)/d+(a<r?6:0);break;case a:c=(r-n)/d+2;break;case r:c=(n-a)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Ye.workingColorSpace){return Ye.workingToColorSpace(Pt.copy(this),t),e.r=Pt.r,e.g=Pt.g,e.b=Pt.b,e}getStyle(e=Ct){Ye.workingToColorSpace(Pt.copy(this),e);let t=Pt.r,n=Pt.g,a=Pt.b;return e!==Ct?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(a*255)})`}offsetHSL(e,t,n){return this.getHSL(si),this.setHSL(si.h+e,si.s+t,si.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(si),e.getHSL(Wr);let n=tc(si.h,Wr.h,t),a=tc(si.s,Wr.s,t),r=tc(si.l,Wr.l,t);return this.setHSL(n,a,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,a=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*a,this.g=r[1]*t+r[4]*n+r[7]*a,this.b=r[2]*t+r[5]*n+r[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pt=new He;He.NAMES=vd;var hf=0,ui=class extends Xn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=br(),this.name="",this.type="Material",this.blending=Ui,this.side=jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ns,this.blendDst=is,this.blendEquation=hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=Pi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ac,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ri,this.stencilZFail=Ri,this.stencilZPass=Ri,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let a=this[t];if(a===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(n):a&&a.isVector3&&n&&n.isVector3?a.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ui&&(n.blending=this.blending),this.side!==jn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ns&&(n.blendSrc=this.blendSrc),this.blendDst!==is&&(n.blendDst=this.blendDst),this.blendEquation!==hi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Pi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ac&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ri&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ri&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ri&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function a(r){let s=[];for(let o in r){let c=r[o];delete c.metadata,s.push(c)}return s}if(t){let r=a(e.textures),s=a(e.images);r.length>0&&(n.textures=r),s.length>0&&(n.images=s)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let a=t.length;n=new Array(a);for(let r=0;r!==a;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Yn=class extends ui{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=Oc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var wt=new B,jr=new Ge,df=0,Dt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:df++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ic,this.updateRanges=[],this.gpuType=Cn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let a=0,r=this.itemSize;a<r;a++)this.array[e+a]=t.array[n+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)jr.fromBufferAttribute(this,t),jr.applyMatrix3(e),this.setXY(t,jr.x,jr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix3(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix4(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyNormalMatrix(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.transformDirection(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=za(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Xt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=za(t,this.array)),t}setX(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=za(t,this.array)),t}setY(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=za(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=za(t,this.array)),t}setW(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Xt(t,this.array),n=Xt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,a){return e*=this.itemSize,this.normalized&&(t=Xt(t,this.array),n=Xt(n,this.array),a=Xt(a,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=a,this}setXYZW(e,t,n,a,r){return e*=this.itemSize,this.normalized&&(t=Xt(t,this.array),n=Xt(n,this.array),a=Xt(a,this.array),r=Xt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=a,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ic&&(e.usage=this.usage),e}};var $a=class extends Dt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ka=class extends Dt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var _t=class extends Dt{constructor(e,t,n){super(new Float32Array(e),t,n)}},uf=0,cn=new nt,vc=new Lt,ca=new B,tn=new di,Wa=new di,It=new B,Jt=class i extends Xn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:uf++}),this.uuid=br(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new($c(e)?Ka:$a)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Fe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return cn.makeRotationFromQuaternion(e),this.applyMatrix4(cn),this}rotateX(e){return cn.makeRotationX(e),this.applyMatrix4(cn),this}rotateY(e){return cn.makeRotationY(e),this.applyMatrix4(cn),this}rotateZ(e){return cn.makeRotationZ(e),this.applyMatrix4(cn),this}translate(e,t,n){return cn.makeTranslation(e,t,n),this.applyMatrix4(cn),this}scale(e,t,n){return cn.makeScale(e,t,n),this.applyMatrix4(cn),this}lookAt(e){return vc.lookAt(e),vc.updateMatrix(),this.applyMatrix4(vc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ca).negate(),this.translate(ca.x,ca.y,ca.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let a=0,r=e.length;a<r;a++){let s=e[a];n.push(s.x,s.y,s.z||0)}this.setAttribute("position",new _t(n,3))}else{let n=Math.min(e.length,t.count);for(let a=0;a<n;a++){let r=e[a];t.setXYZ(a,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,a=t.length;n<a;n++){let r=t[n];tn.setFromBufferAttribute(r),this.morphTargetsRelative?(It.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(It),It.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(It)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ma);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let n=this.boundingSphere.center;if(tn.setFromBufferAttribute(e),t)for(let r=0,s=t.length;r<s;r++){let o=t[r];Wa.setFromBufferAttribute(o),this.morphTargetsRelative?(It.addVectors(tn.min,Wa.min),tn.expandByPoint(It),It.addVectors(tn.max,Wa.max),tn.expandByPoint(It)):(tn.expandByPoint(Wa.min),tn.expandByPoint(Wa.max))}tn.getCenter(n);let a=0;for(let r=0,s=e.count;r<s;r++)It.fromBufferAttribute(e,r),a=Math.max(a,n.distanceToSquared(It));if(t)for(let r=0,s=t.length;r<s;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)It.fromBufferAttribute(o,l),c&&(ca.fromBufferAttribute(e,l),It.add(ca)),a=Math.max(a,n.distanceToSquared(It))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,a=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Dt(new Float32Array(4*n.count),4));let s=this.getAttribute("tangent"),o=[],c=[];for(let R=0;R<n.count;R++)o[R]=new B,c[R]=new B;let l=new B,h=new B,d=new B,f=new Ge,p=new Ge,b=new Ge,x=new B,m=new B;function u(R,w,M){l.fromBufferAttribute(n,R),h.fromBufferAttribute(n,w),d.fromBufferAttribute(n,M),f.fromBufferAttribute(r,R),p.fromBufferAttribute(r,w),b.fromBufferAttribute(r,M),h.sub(l),d.sub(l),p.sub(f),b.sub(f);let C=1/(p.x*b.y-b.x*p.y);isFinite(C)&&(x.copy(h).multiplyScalar(b.y).addScaledVector(d,-p.y).multiplyScalar(C),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-b.x).multiplyScalar(C),o[R].add(x),o[w].add(x),o[M].add(x),c[R].add(m),c[w].add(m),c[M].add(m))}let g=this.groups;g.length===0&&(g=[{start:0,count:e.count}]);for(let R=0,w=g.length;R<w;++R){let M=g[R],C=M.start,P=M.count;for(let L=C,z=C+P;L<z;L+=3)u(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let v=new B,y=new B,T=new B,E=new B;function A(R){T.fromBufferAttribute(a,R),E.copy(T);let w=o[R];v.copy(w),v.sub(T.multiplyScalar(T.dot(w))).normalize(),y.crossVectors(E,w);let C=y.dot(c[R])<0?-1:1;s.setXYZW(R,v.x,v.y,v.z,C)}for(let R=0,w=g.length;R<w;++R){let M=g[R],C=M.start,P=M.count;for(let L=C,z=C+P;L<z;L+=3)A(e.getX(L+0)),A(e.getX(L+1)),A(e.getX(L+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Dt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let a=new B,r=new B,s=new B,o=new B,c=new B,l=new B,h=new B,d=new B;if(e)for(let f=0,p=e.count;f<p;f+=3){let b=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);a.fromBufferAttribute(t,b),r.fromBufferAttribute(t,x),s.fromBufferAttribute(t,m),h.subVectors(s,r),d.subVectors(a,r),h.cross(d),o.fromBufferAttribute(n,b),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(b,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=t.count;f<p;f+=3)a.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),s.fromBufferAttribute(t,f+2),h.subVectors(s,r),d.subVectors(a,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)It.fromBufferAttribute(e,t),It.normalize(),e.setXYZ(t,It.x,It.y,It.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,d=o.normalized,f=new l.constructor(c.length*h),p=0,b=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?p=c[x]*o.data.stride+o.offset:p=c[x]*h;for(let u=0;u<h;u++)f[b++]=l[p++]}return new Dt(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,a=this.attributes;for(let o in a){let c=a[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){let f=l[h],p=e(f,n);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,c=s.length;o<c;o++){let l=s[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let a={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,f=l.length;d<f;d++){let p=l[d];h.push(p.toJSON(e.data))}h.length>0&&(a[c]=h,r=!0)}r&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let a=e.attributes;for(let l in a){let h=a[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],d=r[l];for(let f=0,p=d.length;f<p;f++)h.push(d[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let l=0,h=s.length;l<h;l++){let d=s[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},wh=new nt,Ii=new Za,Xr=new ma,Sh=new B,qr=new B,Yr=new B,Jr=new B,_c=new B,Zr=new B,Eh=new B,$r=new B,St=class extends Lt{constructor(e=new Jt,t=new Yn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let a=t[n[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=a.length;r<s;r++){let o=a[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,a=n.attributes.position,r=n.morphAttributes.position,s=n.morphTargetsRelative;t.fromBufferAttribute(a,e);let o=this.morphTargetInfluences;if(r&&o){Zr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],d=r[c];h!==0&&(_c.fromBufferAttribute(d,e),s?Zr.addScaledVector(_c,h):Zr.addScaledVector(_c.sub(t),h))}t.add(Zr)}return t}raycast(e,t){let n=this.geometry,a=this.material,r=this.matrixWorld;a!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xr.copy(n.boundingSphere),Xr.applyMatrix4(r),Ii.copy(e.ray).recast(e.near),!(Xr.containsPoint(Ii.origin)===!1&&(Ii.intersectSphere(Xr,Sh)===null||Ii.origin.distanceToSquared(Sh)>(e.far-e.near)**2))&&(wh.copy(r).invert(),Ii.copy(e.ray).applyMatrix4(wh),!(n.boundingBox!==null&&Ii.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ii)))}_computeIntersections(e,t,n){let a,r=this.geometry,s=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(s))for(let b=0,x=f.length;b<x;b++){let m=f[b],u=s[m.materialIndex],g=Math.max(m.start,p.start),v=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let y=g,T=v;y<T;y+=3){let E=o.getX(y),A=o.getX(y+1),R=o.getX(y+2);a=Kr(this,u,e,n,l,h,d,E,A,R),a&&(a.faceIndex=Math.floor(y/3),a.face.materialIndex=m.materialIndex,t.push(a))}}else{let b=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=b,u=x;m<u;m+=3){let g=o.getX(m),v=o.getX(m+1),y=o.getX(m+2);a=Kr(this,s,e,n,l,h,d,g,v,y),a&&(a.faceIndex=Math.floor(m/3),t.push(a))}}else if(c!==void 0)if(Array.isArray(s))for(let b=0,x=f.length;b<x;b++){let m=f[b],u=s[m.materialIndex],g=Math.max(m.start,p.start),v=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let y=g,T=v;y<T;y+=3){let E=y,A=y+1,R=y+2;a=Kr(this,u,e,n,l,h,d,E,A,R),a&&(a.faceIndex=Math.floor(y/3),a.face.materialIndex=m.materialIndex,t.push(a))}}else{let b=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let m=b,u=x;m<u;m+=3){let g=m,v=m+1,y=m+2;a=Kr(this,s,e,n,l,h,d,g,v,y),a&&(a.faceIndex=Math.floor(m/3),t.push(a))}}}};function ff(i,e,t,n,a,r,s,o){let c;if(e.side===Vt?c=n.intersectTriangle(s,r,a,!0,o):c=n.intersectTriangle(a,r,s,e.side===jn,o),c===null)return null;$r.copy(o),$r.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo($r);return l<t.near||l>t.far?null:{distance:l,point:$r.clone(),object:i}}function Kr(i,e,t,n,a,r,s,o,c,l){i.getVertexPosition(o,qr),i.getVertexPosition(c,Yr),i.getVertexPosition(l,Jr);let h=ff(i,e,t,n,qr,Yr,Jr,Eh);if(h){let d=new B;ci.getBarycoord(Eh,qr,Yr,Jr,d),a&&(h.uv=ci.getInterpolatedAttribute(a,o,c,l,d,new Ge)),r&&(h.uv1=ci.getInterpolatedAttribute(r,o,c,l,d,new Ge)),s&&(h.normal=ci.getInterpolatedAttribute(s,o,c,l,d,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new B,materialIndex:0};ci.getNormal(qr,Yr,Jr,f.normal),h.face=f,h.barycoord=d}return h}var Tn=class i extends Jt{constructor(e=1,t=1,n=1,a=1,r=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:a,heightSegments:r,depthSegments:s};let o=this;a=Math.floor(a),r=Math.floor(r),s=Math.floor(s);let c=[],l=[],h=[],d=[],f=0,p=0;b("z","y","x",-1,-1,n,t,e,s,r,0),b("z","y","x",1,-1,n,t,-e,s,r,1),b("x","z","y",1,1,e,n,t,a,s,2),b("x","z","y",1,-1,e,n,-t,a,s,3),b("x","y","z",1,-1,e,t,n,a,r,4),b("x","y","z",-1,-1,e,t,-n,a,r,5),this.setIndex(c),this.setAttribute("position",new _t(l,3)),this.setAttribute("normal",new _t(h,3)),this.setAttribute("uv",new _t(d,2));function b(x,m,u,g,v,y,T,E,A,R,w){let M=y/A,C=T/R,P=y/2,L=T/2,z=E/2,D=A+1,H=R+1,Y=0,V=0,K=new B;for(let ie=0;ie<H;ie++){let de=ie*C-L;for(let Me=0;Me<D;Me++){let Le=Me*M-P;K[x]=Le*g,K[m]=de*v,K[u]=z,l.push(K.x,K.y,K.z),K[x]=0,K[m]=0,K[u]=E>0?1:-1,h.push(K.x,K.y,K.z),d.push(Me/A),d.push(1-ie/R),Y+=1}}for(let ie=0;ie<R;ie++)for(let de=0;de<A;de++){let Me=f+de+D*ie,Le=f+de+D*(ie+1),Ve=f+(de+1)+D*(ie+1),ze=f+(de+1)+D*ie;c.push(Me,Le,ze),c.push(Le,Ve,ze),V+=6}o.addGroup(p,V,w),p+=V,f+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Fi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let a=i[t][n];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=a.clone():Array.isArray(a)?e[t][n]=a.slice():e[t][n]=a}}return e}function kt(i){let e={};for(let t=0;t<i.length;t++){let n=Fi(i[t]);for(let a in n)e[a]=n[a]}return e}function pf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Kc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ye.workingColorSpace}var _d={clone:Fi,merge:kt},mf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yn=class extends ui{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mf,this.fragmentShader=gf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fi(e.uniforms),this.uniformsGroups=pf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let a in this.uniforms){let s=this.uniforms[a].value;s&&s.isTexture?t.uniforms[a]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[a]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[a]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[a]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[a]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[a]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[a]={type:"m4",value:s.toArray()}:t.uniforms[a]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let a in this.extensions)this.extensions[a]===!0&&(n[a]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Qa=class extends Lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nt,this.projectionMatrix=new nt,this.projectionMatrixInverse=new nt,this.coordinateSystem=gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},oi=new B,Th=new Ge,Ah=new Ge,Nt=class extends Qa{constructor(e=50,t=1,n=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=os*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ec*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return os*2*Math.atan(Math.tan(ec*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(oi.x,oi.y).multiplyScalar(-e/oi.z),oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(oi.x,oi.y).multiplyScalar(-e/oi.z)}getViewSize(e,t){return this.getViewBounds(e,Th,Ah),t.subVectors(Ah,Th)}setViewOffset(e,t,n,a,r,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=a,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ec*.5*this.fov)/this.zoom,n=2*t,a=this.aspect*n,r=-.5*a,s=this.view;if(this.view!==null&&this.view.enabled){let c=s.fullWidth,l=s.fullHeight;r+=s.offsetX*a/c,t-=s.offsetY*n/l,a*=s.width/c,n*=s.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+a,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},la=-90,ha=1,ds=class extends Lt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let a=new Nt(la,ha,e,t);a.layers=this.layers,this.add(a);let r=new Nt(la,ha,e,t);r.layers=this.layers,this.add(r);let s=new Nt(la,ha,e,t);s.layers=this.layers,this.add(s);let o=new Nt(la,ha,e,t);o.layers=this.layers,this.add(o);let c=new Nt(la,ha,e,t);c.layers=this.layers,this.add(c);let l=new Nt(la,ha,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,a,r,s,o,c]=t;for(let l of t)this.remove(l);if(e===gn)n.up.set(0,1,0),n.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===qa)n.up.set(0,-1,0),n.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,s,o,c,l,h]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),b=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,a),e.render(t,r),e.setRenderTarget(n,1,a),e.render(t,s),e.setRenderTarget(n,2,a),e.render(t,o),e.setRenderTarget(n,3,a),e.render(t,c),e.setRenderTarget(n,4,a),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,a),e.render(t,h),e.setRenderTarget(d,f,p),e.xr.enabled=b,n.texture.needsPMREMUpdate=!0}},er=class extends Ht{constructor(e=[],t=Li,n,a,r,s,o,c,l,h){super(e,t,n,a,r,s,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},us=class extends En{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},a=[n,n,n,n,n,n];this.texture=new er(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new Tn(5,5,5),r=new yn({name:"CubemapFromEquirect",uniforms:Fi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Vt,blending:Zn});r.uniforms.tEquirect.value=t;let s=new St(a,r),o=t.minFilter;return t.minFilter===In&&(t.minFilter=Yt),new ds(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,n=!0,a=!0){let r=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,n,a);e.setRenderTarget(r)}},zt=class extends Lt{constructor(){super(),this.isGroup=!0,this.type="Group"}},bf={type:"move"},ba=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let a=null,r=null,s=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){s=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),u=this._getHandJoint(l,x);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=h.position.distanceTo(d.position),p=.02,b=.005;l.inputState.pinching&&f>p+b?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=p-b&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(a=t.getPose(e.targetRaySpace,n),a===null&&r!==null&&(a=r),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(bf)))}return o!==null&&(o.visible=a!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new zt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var tr=class extends Lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var ya=class extends Ht{constructor(e=null,t=1,n=1,a,r,s,o,c,l=qt,h=qt,d,f){super(null,s,o,c,l,h,a,r,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Mc=new B,yf=new B,xf=new Fe,Sn=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,a){return this.normal.set(e,t,n),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let a=Mc.subVectors(n,t).cross(yf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Mc),a=this.normal.dot(n);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/a;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||xf.getNormalMatrix(e),a=this.coplanarPoint(Mc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-a.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ci=new ma,vf=new Ge(.5,.5),Qr=new B,xa=class{constructor(e=new Sn,t=new Sn,n=new Sn,a=new Sn,r=new Sn,s=new Sn){this.planes=[e,t,n,a,r,s]}set(e,t,n,a,r,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(a),o[4].copy(r),o[5].copy(s),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=gn,n=!1){let a=this.planes,r=e.elements,s=r[0],o=r[1],c=r[2],l=r[3],h=r[4],d=r[5],f=r[6],p=r[7],b=r[8],x=r[9],m=r[10],u=r[11],g=r[12],v=r[13],y=r[14],T=r[15];if(a[0].setComponents(l-s,p-h,u-b,T-g).normalize(),a[1].setComponents(l+s,p+h,u+b,T+g).normalize(),a[2].setComponents(l+o,p+d,u+x,T+v).normalize(),a[3].setComponents(l-o,p-d,u-x,T-v).normalize(),n)a[4].setComponents(c,f,m,y).normalize(),a[5].setComponents(l-c,p-f,u-m,T-y).normalize();else if(a[4].setComponents(l-c,p-f,u-m,T-y).normalize(),t===gn)a[5].setComponents(l+c,p+f,u+m,T+y).normalize();else if(t===qa)a[5].setComponents(c,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ci.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ci.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ci)}intersectsSprite(e){Ci.center.set(0,0,0);let t=vf.distanceTo(e.center);return Ci.radius=.7071067811865476+t,Ci.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ci)}intersectsSphere(e){let t=this.planes,n=e.center,a=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<a)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let a=t[n];if(Qr.x=a.normal.x>0?e.max.x:e.min.x,Qr.y=a.normal.y>0?e.max.y:e.min.y,Qr.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(Qr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var nr=class extends Ht{constructor(e,t,n,a,r,s,o,c,l){super(e,t,n,a,r,s,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ir=class extends Ht{constructor(e,t,n=bi,a,r,s,o=qt,c=qt,l,h=ua,d=1){if(h!==ua&&h!==Ea)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:d};super(f,a,r,s,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new pa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ar=class extends Ht{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var va=class i extends Jt{constructor(e=1,t=32,n=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:a},t=Math.max(3,t);let r=[],s=[],o=[],c=[],l=new B,h=new Ge;s.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){let p=n+d/t*a;l.x=e*Math.cos(p),l.y=e*Math.sin(p),s.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(s[f]/e+1)/2,h.y=(s[f+1]/e+1)/2,c.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new _t(s,3)),this.setAttribute("normal",new _t(o,3)),this.setAttribute("uv",new _t(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},rr=class i extends Jt{constructor(e=1,t=1,n=1,a=32,r=1,s=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:a,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:c};let l=this;a=Math.floor(a),r=Math.floor(r);let h=[],d=[],f=[],p=[],b=0,x=[],m=n/2,u=0;g(),s===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new _t(d,3)),this.setAttribute("normal",new _t(f,3)),this.setAttribute("uv",new _t(p,2));function g(){let y=new B,T=new B,E=0,A=(t-e)/n;for(let R=0;R<=r;R++){let w=[],M=R/r,C=M*(t-e)+e;for(let P=0;P<=a;P++){let L=P/a,z=L*c+o,D=Math.sin(z),H=Math.cos(z);T.x=C*D,T.y=-M*n+m,T.z=C*H,d.push(T.x,T.y,T.z),y.set(D,A,H).normalize(),f.push(y.x,y.y,y.z),p.push(L,1-M),w.push(b++)}x.push(w)}for(let R=0;R<a;R++)for(let w=0;w<r;w++){let M=x[w][R],C=x[w+1][R],P=x[w+1][R+1],L=x[w][R+1];(e>0||w!==0)&&(h.push(M,C,L),E+=3),(t>0||w!==r-1)&&(h.push(C,P,L),E+=3)}l.addGroup(u,E,0),u+=E}function v(y){let T=b,E=new Ge,A=new B,R=0,w=y===!0?e:t,M=y===!0?1:-1;for(let P=1;P<=a;P++)d.push(0,m*M,0),f.push(0,M,0),p.push(.5,.5),b++;let C=b;for(let P=0;P<=a;P++){let z=P/a*c+o,D=Math.cos(z),H=Math.sin(z);A.x=w*H,A.y=m*M,A.z=w*D,d.push(A.x,A.y,A.z),f.push(0,M,0),E.x=D*.5+.5,E.y=H*.5*M+.5,p.push(E.x,E.y),b++}for(let P=0;P<a;P++){let L=T+P,z=C+P;y===!0?h.push(z,z+1,L):h.push(z+1,z,L),R+=3}l.addGroup(u,R,y===!0?1:2),u+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Jn=class i extends Jt{constructor(e=1,t=1,n=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:a};let r=e/2,s=t/2,o=Math.floor(n),c=Math.floor(a),l=o+1,h=c+1,d=e/o,f=t/c,p=[],b=[],x=[],m=[];for(let u=0;u<h;u++){let g=u*f-s;for(let v=0;v<l;v++){let y=v*d-r;b.push(y,-g,0),x.push(0,0,1),m.push(v/o),m.push(1-u/c)}}for(let u=0;u<c;u++)for(let g=0;g<o;g++){let v=g+l*u,y=g+l*(u+1),T=g+1+l*(u+1),E=g+1+l*u;p.push(v,y,E),p.push(y,T,E)}this.setIndex(p),this.setAttribute("position",new _t(b,3)),this.setAttribute("normal",new _t(x,3)),this.setAttribute("uv",new _t(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},sr=class i extends Jt{constructor(e=.5,t=1,n=32,a=1,r=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:a,thetaStart:r,thetaLength:s},n=Math.max(3,n),a=Math.max(1,a);let o=[],c=[],l=[],h=[],d=e,f=(t-e)/a,p=new B,b=new Ge;for(let x=0;x<=a;x++){for(let m=0;m<=n;m++){let u=r+m/n*s;p.x=d*Math.cos(u),p.y=d*Math.sin(u),c.push(p.x,p.y,p.z),l.push(0,0,1),b.x=(p.x/t+1)/2,b.y=(p.y/t+1)/2,h.push(b.x,b.y)}d+=f}for(let x=0;x<a;x++){let m=x*(n+1);for(let u=0;u<n;u++){let g=u+m,v=g,y=g+n+1,T=g+n+2,E=g+1;o.push(v,y,E),o.push(y,T,E)}}this.setIndex(o),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(l,3)),this.setAttribute("uv",new _t(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var fi=class extends ui{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yc,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var fs=class extends ui{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ps=class extends ui{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function es(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function _f(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Di=class{constructor(e,t,n,a){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=a!==void 0?a:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,a=t[n],r=t[n-1];n:{e:{let s;t:{i:if(!(e<a)){for(let o=n+2;;){if(a===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=a,a=t[++n],e<a)break e}s=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(a=r,r=t[--n-1],e>=r)break e}s=n,n=0;break t}break n}for(;n<s;){let o=n+s>>>1;e<t[o]?s=o:n=o+1}if(a=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,a)}return this.interpolate_(n,r,e,a)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,a=this.valueSize,r=e*a;for(let s=0;s!==a;++s)t[s]=n[r+s];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ms=class extends Di{constructor(e,t,n,a){super(e,t,n,a),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sc,endingEnd:Sc}}intervalChanged_(e,t,n){let a=this.parameterPositions,r=e-2,s=e+1,o=a[r],c=a[s];if(o===void 0)switch(this.getSettings_().endingStart){case Ec:r=e,o=2*t-n;break;case Tc:r=a.length-2,o=t+a[r]-a[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ec:s=e,c=2*n-t;break;case Tc:s=1,c=n+a[1]-a[0];break;default:s=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=s*h}interpolate_(e,t,n,a){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,b=(n-t)/(a-t),x=b*b,m=x*b,u=-f*m+2*f*x-f*b,g=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*b+1,v=(-1-p)*m+(1.5+p)*x+.5*b,y=p*m-p*x;for(let T=0;T!==o;++T)r[T]=u*s[h+T]+g*s[l+T]+v*s[c+T]+y*s[d+T];return r}},gs=class extends Di{constructor(e,t,n,a){super(e,t,n,a)}interpolate_(e,t,n,a){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(a-t),d=1-h;for(let f=0;f!==o;++f)r[f]=s[l+f]*d+s[c+f]*h;return r}},bs=class extends Di{constructor(e,t,n,a){super(e,t,n,a)}interpolate_(e){return this.copySampleValue_(e-1)}},nn=class{constructor(e,t,n,a){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=es(t,this.TimeBufferType),this.values=es(n,this.ValueBufferType),this.setInterpolation(a||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:es(e.times,Array),values:es(e.values,Array)};let a=e.getInterpolation();a!==e.DefaultInterpolation&&(n.interpolation=a)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new bs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new gs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ms(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ja:t=this.InterpolantFactoryMethodDiscrete;break;case ss:t=this.InterpolantFactoryMethodLinear;break;case ts:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ja;case this.InterpolantFactoryMethodLinear:return ss;case this.InterpolantFactoryMethodSmooth:return ts}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,a=t.length;n!==a;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,a=t.length;n!==a;++n)t[n]*=e}return this}trim(e,t){let n=this.times,a=n.length,r=0,s=a-1;for(;r!==a&&n[r]<e;)++r;for(;s!==-1&&n[s]>t;)--s;if(++s,r!==0||s!==a){r>=s&&(s=Math.max(s,1),r=s-1);let o=this.getValueSize();this.times=n.slice(r,s),this.values=this.values.slice(r*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,a=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(s!==null&&s>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,s),e=!1;break}s=c}if(a!==void 0&&_f(a))for(let o=0,c=a.length;o!==c;++o){let l=a[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),a=this.getInterpolation()===ts,r=e.length-1,s=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(a)c=!0;else{let d=o*n,f=d-n,p=d+n;for(let b=0;b!==n;++b){let x=t[d+b];if(x!==t[f+b]||x!==t[p+b]){c=!0;break}}}if(c){if(o!==s){e[s]=e[o];let d=o*n,f=s*n;for(let p=0;p!==n;++p)t[f+p]=t[d+p]}++s}}if(r>0){e[s]=e[r];for(let o=r*n,c=s*n,l=0;l!==n;++l)t[c+l]=t[o+l];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,a=new n(this.name,e,t);return a.createInterpolant=this.createInterpolant,a}};nn.prototype.ValueTypeName="";nn.prototype.TimeBufferType=Float32Array;nn.prototype.ValueBufferType=Float32Array;nn.prototype.DefaultInterpolation=ss;var pi=class extends nn{constructor(e,t,n){super(e,t,n)}};pi.prototype.ValueTypeName="bool";pi.prototype.ValueBufferType=Array;pi.prototype.DefaultInterpolation=ja;pi.prototype.InterpolantFactoryMethodLinear=void 0;pi.prototype.InterpolantFactoryMethodSmooth=void 0;var ys=class extends nn{constructor(e,t,n,a){super(e,t,n,a)}};ys.prototype.ValueTypeName="color";var xs=class extends nn{constructor(e,t,n,a){super(e,t,n,a)}};xs.prototype.ValueTypeName="number";var vs=class extends Di{constructor(e,t,n,a){super(e,t,n,a)}interpolate_(e,t,n,a){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=(n-t)/(a-t),l=e*o;for(let h=l+o;l!==h;l+=4)qn.slerpFlat(r,0,s,l-o,s,l,c);return r}},or=class extends nn{constructor(e,t,n,a){super(e,t,n,a)}InterpolantFactoryMethodLinear(e){return new vs(this.times,this.values,this.getValueSize(),e)}};or.prototype.ValueTypeName="quaternion";or.prototype.InterpolantFactoryMethodSmooth=void 0;var mi=class extends nn{constructor(e,t,n){super(e,t,n)}};mi.prototype.ValueTypeName="string";mi.prototype.ValueBufferType=Array;mi.prototype.DefaultInterpolation=ja;mi.prototype.InterpolantFactoryMethodLinear=void 0;mi.prototype.InterpolantFactoryMethodSmooth=void 0;var _s=class extends nn{constructor(e,t,n,a){super(e,t,n,a)}};_s.prototype.ValueTypeName="vector";var Ms=class{constructor(e,t,n){let a=this,r=!1,s=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&a.onStart!==void 0&&a.onStart(h,s,o),r=!0},this.itemEnd=function(h){s++,a.onProgress!==void 0&&a.onProgress(h,s,o),s===o&&(r=!1,a.onLoad!==void 0&&a.onLoad())},this.itemError=function(h){a.onError!==void 0&&a.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=l.length;d<f;d+=2){let p=l[d],b=l[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return b}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Md=new Ms,ws=class{constructor(e){this.manager=e!==void 0?e:Md,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(a,r){n.load(e,a,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ws.DEFAULT_MATERIAL_NAME="__DEFAULT";var cr=class extends Lt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},lr=class extends cr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new He(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},wc=new nt,Ih=new B,Ch=new B,Cc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ge(512,512),this.mapType=xn,this.map=null,this.mapPass=null,this.matrix=new nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xa,this._frameExtents=new Ge(1,1),this._viewportCount=1,this._viewports=[new bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Ih.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ih),Ch.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ch),t.updateMatrixWorld(),wc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(wc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var gi=class extends Qa{constructor(e=-1,t=1,n=1,a=-1,r=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=a,this.near=r,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,a,r,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=a,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,a=(this.top+this.bottom)/2,r=n-e,s=n+e,o=a+t,c=a-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,s=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,s,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Rc=class extends Cc{constructor(){super(new gi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_a=class extends cr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.shadow=new Rc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ss=class extends Nt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Qc="\\[\\]\\.:\\/",Mf=new RegExp("["+Qc+"]","g"),el="[^"+Qc+"]",wf="[^"+Qc.replace("\\.","")+"]",Sf=/((?:WC+[\/:])*)/.source.replace("WC",el),Ef=/(WCOD+)?/.source.replace("WCOD",wf),Tf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",el),Af=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",el),If=new RegExp("^"+Sf+Ef+Tf+Af+"$"),Cf=["material","materials","bones","map"],Uc=class{constructor(e,t,n){let a=n||ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,a)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,a=this._bindings[n];a!==void 0&&a.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let a=this._targetGroup.nCachedObjects_,r=n.length;a!==r;++a)n[a].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ft=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Mf,"")}static parseTrackName(e){let t=If.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},a=n.nodeName&&n.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let r=n.nodeName.substring(a+1);Cf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,a),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let s=0;s<r.length;s++){let o=r[s];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},a=n(e.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let a=0,r=n.length;a!==r;++a)e[t++]=n[a]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let a=0,r=n.length;a!==r;++a)n[a]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let a=0,r=n.length;a!==r;++a)n[a]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let a=0,r=n.length;a!==r;++a)n[a]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,a=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let s=e[a];if(s===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+a+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(a==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=r}else s.fromArray!==void 0&&s.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(c=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=a;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ft.Composite=Uc;ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ft.prototype.GetterByBindingType=[ft.prototype._getValue_direct,ft.prototype._getValue_array,ft.prototype._getValue_arrayElement,ft.prototype._getValue_toArray];ft.prototype.SetterByBindingTypeAndVersioning=[[ft.prototype._setValue_direct,ft.prototype._setValue_direct_setNeedsUpdate,ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_array,ft.prototype._setValue_array_setNeedsUpdate,ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_arrayElement,ft.prototype._setValue_arrayElement_setNeedsUpdate,ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_fromArray,ft.prototype._setValue_fromArray_setNeedsUpdate,ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var tx=new Float32Array(1);var Rh=new nt,hr=class{constructor(e,t,n=0,a=1/0){this.ray=new Za(e,t),this.near=n,this.far=a,this.camera=null,this.layers=new ga,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Rh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Rh),this}intersectObject(e,t=!0,n=[]){return Pc(e,this,n,t),n.sort(Uh),n}intersectObjects(e,t=!0,n=[]){for(let a=0,r=e.length;a<r;a++)Pc(e[a],this,n,t);return n.sort(Uh),n}};function Uh(i,e){return i.distance-e.distance}function Pc(i,e,t,n){let a=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(a=!1),a===!0&&n===!0){let r=i.children;for(let s=0,o=r.length;s<o;s++)Pc(r[s],e,t,!0)}}function tl(i,e,t,n){let a=Rf(n);switch(t){case Wc:return i*e;case Xc:return i*e/a.components*a.byteLength;case Bs:return i*e/a.components*a.byteLength;case qc:return i*e*2/a.components*a.byteLength;case zs:return i*e*2/a.components*a.byteLength;case jc:return i*e*3/a.components*a.byteLength;case ln:return i*e*4/a.components*a.byteLength;case Hs:return i*e*4/a.components*a.byteLength;case fr:case pr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case mr:case gr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Gs:case js:return Math.max(i,16)*Math.max(e,8)/4;case Vs:case Ws:return Math.max(i,8)*Math.max(e,8)/2;case Xs:case qs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ys:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Js:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zs:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case $s:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ks:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Qs:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case eo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case to:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case no:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case io:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ao:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ro:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case so:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case oo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case co:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case lo:case ho:case uo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case fo:case po:return Math.ceil(i/4)*Math.ceil(e/4)*8;case mo:case go:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Rf(i){switch(i){case xn:case zc:return{byteLength:1,components:1};case Ma:case Hc:case wa:return{byteLength:2,components:1};case Fs:case Os:return{byteLength:2,components:4};case bi:case ks:case Cn:return{byteLength:4,components:1};case Vc:case Gc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Xd(){let i=null,e=!1,t=null,n=null;function a(r,s){t(r,s),n=i.requestAnimationFrame(a)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(a),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Pf(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,d=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){let h=c.array,d=c.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,h);else{d.sort((p,b)=>p.start-b.start);let f=0;for(let p=1;p<d.length;p++){let b=d[f],x=d[p];x.start<=b.start+b.count+1?b.count=Math.max(b.count,x.start+x.count-b.start):(++f,d[f]=x)}d.length=f+1;for(let p=0,b=d.length;p<b;p++){let x=d[p];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function s(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:a,remove:r,update:s}}var Nf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Df=`#ifdef USE_ALPHAHASH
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
#endif`,Lf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ff=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Of=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bf=`#ifdef USE_AOMAP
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
#endif`,zf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hf=`#ifdef USE_BATCHING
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
#endif`,Vf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xf=`#ifdef USE_IRIDESCENCE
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
#endif`,qf=`#ifdef USE_BUMPMAP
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
#endif`,Yf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$f=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Qf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ep=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,tp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,np=`#define PI 3.141592653589793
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
} // validated`,ip=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ap=`vec3 transformedNormal = objectNormal;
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
#endif`,rp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,op=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lp="gl_FragColor = linearToOutputTexel( gl_FragColor );",hp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dp=`#ifdef USE_ENVMAP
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
#endif`,up=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,fp=`#ifdef USE_ENVMAP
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
#endif`,pp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mp=`#ifdef USE_ENVMAP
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
#endif`,gp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vp=`#ifdef USE_GRADIENTMAP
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
}`,_p=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sp=`uniform bool receiveShadow;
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
#endif`,Ep=`#ifdef USE_ENVMAP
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
#endif`,Tp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ip=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rp=`PhysicalMaterial material;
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
#endif`,Up=`struct PhysicalMaterial {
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
}`,Pp=`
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
#endif`,Np=`#if defined( RE_IndirectDiffuse )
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
#endif`,Dp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Op=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vp=`#if defined( USE_POINTS_UV )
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
#endif`,Gp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yp=`#ifdef USE_MORPHTARGETS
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
#endif`,Jp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$p=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Kp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,em=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,tm=`#ifdef USE_NORMALMAP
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
#endif`,nm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,im=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,am=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,om=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,um=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bm=`float getShadowMask() {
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
}`,ym=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xm=`#ifdef USE_SKINNING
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
#endif`,vm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_m=`#ifdef USE_SKINNING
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
#endif`,Mm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Em=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tm=`#ifdef USE_TRANSMISSION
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
#endif`,Am=`#ifdef USE_TRANSMISSION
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
#endif`,Im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Um=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Pm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Nm=`uniform sampler2D t2D;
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
}`,Dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Om=`#include <common>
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
}`,Bm=`#if DEPTH_PACKING == 3200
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
}`,zm=`#define DISTANCE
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
}`,Hm=`#define DISTANCE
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
}`,Vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wm=`uniform float scale;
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
}`,jm=`uniform vec3 diffuse;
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
}`,Xm=`#include <common>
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
}`,qm=`uniform vec3 diffuse;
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
}`,Ym=`#define LAMBERT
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
}`,Jm=`#define LAMBERT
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
}`,Zm=`#define MATCAP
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
}`,$m=`#define MATCAP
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
}`,Km=`#define NORMAL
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
}`,Qm=`#define NORMAL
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
}`,eg=`#define PHONG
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
}`,tg=`#define PHONG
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
}`,ng=`#define STANDARD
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
}`,ig=`#define STANDARD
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
}`,ag=`#define TOON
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
}`,rg=`#define TOON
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
}`,sg=`uniform float size;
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
}`,og=`uniform vec3 diffuse;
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
}`,cg=`#include <common>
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
}`,lg=`uniform vec3 color;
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
}`,hg=`uniform float rotation;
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
}`,dg=`uniform vec3 diffuse;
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
}`,Be={alphahash_fragment:Nf,alphahash_pars_fragment:Df,alphamap_fragment:Lf,alphamap_pars_fragment:kf,alphatest_fragment:Ff,alphatest_pars_fragment:Of,aomap_fragment:Bf,aomap_pars_fragment:zf,batching_pars_vertex:Hf,batching_vertex:Vf,begin_vertex:Gf,beginnormal_vertex:Wf,bsdfs:jf,iridescence_fragment:Xf,bumpmap_pars_fragment:qf,clipping_planes_fragment:Yf,clipping_planes_pars_fragment:Jf,clipping_planes_pars_vertex:Zf,clipping_planes_vertex:$f,color_fragment:Kf,color_pars_fragment:Qf,color_pars_vertex:ep,color_vertex:tp,common:np,cube_uv_reflection_fragment:ip,defaultnormal_vertex:ap,displacementmap_pars_vertex:rp,displacementmap_vertex:sp,emissivemap_fragment:op,emissivemap_pars_fragment:cp,colorspace_fragment:lp,colorspace_pars_fragment:hp,envmap_fragment:dp,envmap_common_pars_fragment:up,envmap_pars_fragment:fp,envmap_pars_vertex:pp,envmap_physical_pars_fragment:Ep,envmap_vertex:mp,fog_vertex:gp,fog_pars_vertex:bp,fog_fragment:yp,fog_pars_fragment:xp,gradientmap_pars_fragment:vp,lightmap_pars_fragment:_p,lights_lambert_fragment:Mp,lights_lambert_pars_fragment:wp,lights_pars_begin:Sp,lights_toon_fragment:Tp,lights_toon_pars_fragment:Ap,lights_phong_fragment:Ip,lights_phong_pars_fragment:Cp,lights_physical_fragment:Rp,lights_physical_pars_fragment:Up,lights_fragment_begin:Pp,lights_fragment_maps:Np,lights_fragment_end:Dp,logdepthbuf_fragment:Lp,logdepthbuf_pars_fragment:kp,logdepthbuf_pars_vertex:Fp,logdepthbuf_vertex:Op,map_fragment:Bp,map_pars_fragment:zp,map_particle_fragment:Hp,map_particle_pars_fragment:Vp,metalnessmap_fragment:Gp,metalnessmap_pars_fragment:Wp,morphinstance_vertex:jp,morphcolor_vertex:Xp,morphnormal_vertex:qp,morphtarget_pars_vertex:Yp,morphtarget_vertex:Jp,normal_fragment_begin:Zp,normal_fragment_maps:$p,normal_pars_fragment:Kp,normal_pars_vertex:Qp,normal_vertex:em,normalmap_pars_fragment:tm,clearcoat_normal_fragment_begin:nm,clearcoat_normal_fragment_maps:im,clearcoat_pars_fragment:am,iridescence_pars_fragment:rm,opaque_fragment:sm,packing:om,premultiplied_alpha_fragment:cm,project_vertex:lm,dithering_fragment:hm,dithering_pars_fragment:dm,roughnessmap_fragment:um,roughnessmap_pars_fragment:fm,shadowmap_pars_fragment:pm,shadowmap_pars_vertex:mm,shadowmap_vertex:gm,shadowmask_pars_fragment:bm,skinbase_vertex:ym,skinning_pars_vertex:xm,skinning_vertex:vm,skinnormal_vertex:_m,specularmap_fragment:Mm,specularmap_pars_fragment:wm,tonemapping_fragment:Sm,tonemapping_pars_fragment:Em,transmission_fragment:Tm,transmission_pars_fragment:Am,uv_pars_fragment:Im,uv_pars_vertex:Cm,uv_vertex:Rm,worldpos_vertex:Um,background_vert:Pm,background_frag:Nm,backgroundCube_vert:Dm,backgroundCube_frag:Lm,cube_vert:km,cube_frag:Fm,depth_vert:Om,depth_frag:Bm,distanceRGBA_vert:zm,distanceRGBA_frag:Hm,equirect_vert:Vm,equirect_frag:Gm,linedashed_vert:Wm,linedashed_frag:jm,meshbasic_vert:Xm,meshbasic_frag:qm,meshlambert_vert:Ym,meshlambert_frag:Jm,meshmatcap_vert:Zm,meshmatcap_frag:$m,meshnormal_vert:Km,meshnormal_frag:Qm,meshphong_vert:eg,meshphong_frag:tg,meshphysical_vert:ng,meshphysical_frag:ig,meshtoon_vert:ag,meshtoon_frag:rg,points_vert:sg,points_frag:og,shadow_vert:cg,shadow_frag:lg,sprite_vert:hg,sprite_frag:dg},oe={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Fe}},envmap:{envMap:{value:null},envMapRotation:{value:new Fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Fe},normalScale:{value:new Ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0},uvTransform:{value:new Fe}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new Ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}}},Rn={basic:{uniforms:kt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.fog]),vertexShader:Be.meshbasic_vert,fragmentShader:Be.meshbasic_frag},lambert:{uniforms:kt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new He(0)}}]),vertexShader:Be.meshlambert_vert,fragmentShader:Be.meshlambert_frag},phong:{uniforms:kt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30}}]),vertexShader:Be.meshphong_vert,fragmentShader:Be.meshphong_frag},standard:{uniforms:kt([oe.common,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.roughnessmap,oe.metalnessmap,oe.fog,oe.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag},toon:{uniforms:kt([oe.common,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.gradientmap,oe.fog,oe.lights,{emissive:{value:new He(0)}}]),vertexShader:Be.meshtoon_vert,fragmentShader:Be.meshtoon_frag},matcap:{uniforms:kt([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,{matcap:{value:null}}]),vertexShader:Be.meshmatcap_vert,fragmentShader:Be.meshmatcap_frag},points:{uniforms:kt([oe.points,oe.fog]),vertexShader:Be.points_vert,fragmentShader:Be.points_frag},dashed:{uniforms:kt([oe.common,oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Be.linedashed_vert,fragmentShader:Be.linedashed_frag},depth:{uniforms:kt([oe.common,oe.displacementmap]),vertexShader:Be.depth_vert,fragmentShader:Be.depth_frag},normal:{uniforms:kt([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,{opacity:{value:1}}]),vertexShader:Be.meshnormal_vert,fragmentShader:Be.meshnormal_frag},sprite:{uniforms:kt([oe.sprite,oe.fog]),vertexShader:Be.sprite_vert,fragmentShader:Be.sprite_frag},background:{uniforms:{uvTransform:{value:new Fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Be.background_vert,fragmentShader:Be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Fe}},vertexShader:Be.backgroundCube_vert,fragmentShader:Be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Be.cube_vert,fragmentShader:Be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Be.equirect_vert,fragmentShader:Be.equirect_frag},distanceRGBA:{uniforms:kt([oe.common,oe.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Be.distanceRGBA_vert,fragmentShader:Be.distanceRGBA_frag},shadow:{uniforms:kt([oe.lights,oe.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:Be.shadow_vert,fragmentShader:Be.shadow_frag}};Rn.physical={uniforms:kt([Rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Fe},clearcoatNormalScale:{value:new Ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Fe},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Fe},transmissionSamplerSize:{value:new Ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Fe},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Fe},anisotropyVector:{value:new Ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Fe}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag};var bo={r:0,b:0,g:0},Oi=new bn,ug=new nt;function fg(i,e,t,n,a,r,s){let o=new He(0),c=r===!0?0:1,l,h,d=null,f=0,p=null;function b(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?t:e).get(y)),y}function x(v){let y=!1,T=b(v);T===null?u(o,c):T&&T.isColor&&(u(T,1),y=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,y){let T=b(y);T&&(T.isCubeTexture||T.mapping===dr)?(h===void 0&&(h=new St(new Tn(1,1,1),new yn({name:"BackgroundCubeMaterial",uniforms:Fi(Rn.backgroundCube.uniforms),vertexShader:Rn.backgroundCube.vertexShader,fragmentShader:Rn.backgroundCube.fragmentShader,side:Vt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(h)),Oi.copy(y.backgroundRotation),Oi.x*=-1,Oi.y*=-1,Oi.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Oi.y*=-1,Oi.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ug.makeRotationFromEuler(Oi)),h.material.toneMapped=Ye.getTransfer(T.colorSpace)!==tt,(d!==T||f!==T.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,d=T,f=T.version,p=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new St(new Jn(2,2),new yn({name:"BackgroundMaterial",uniforms:Fi(Rn.background.uniforms),vertexShader:Rn.background.vertexShader,fragmentShader:Rn.background.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Ye.getTransfer(T.colorSpace)!==tt,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(d!==T||f!==T.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,d=T,f=T.version,p=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function u(v,y){v.getRGB(bo,Kc(i)),n.buffers.color.setClear(bo.r,bo.g,bo.b,y,s)}function g(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,y=1){o.set(v),c=y,u(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,u(o,c)},render:x,addToRenderList:m,dispose:g}}function pg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},a=f(null),r=a,s=!1;function o(M,C,P,L,z){let D=!1,H=d(L,P,C);r!==H&&(r=H,l(r.object)),D=p(M,L,P,z),D&&b(M,L,P,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(D||s)&&(s=!1,y(M,C,P,L),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function d(M,C,P){let L=P.wireframe===!0,z=n[M.id];z===void 0&&(z={},n[M.id]=z);let D=z[C.id];D===void 0&&(D={},z[C.id]=D);let H=D[L];return H===void 0&&(H=f(c()),D[L]=H),H}function f(M){let C=[],P=[],L=[];for(let z=0;z<t;z++)C[z]=0,P[z]=0,L[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:P,attributeDivisors:L,object:M,attributes:{},index:null}}function p(M,C,P,L){let z=r.attributes,D=C.attributes,H=0,Y=P.getAttributes();for(let V in Y)if(Y[V].location>=0){let ie=z[V],de=D[V];if(de===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(de=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(de=M.instanceColor)),ie===void 0||ie.attribute!==de||de&&ie.data!==de.data)return!0;H++}return r.attributesNum!==H||r.index!==L}function b(M,C,P,L){let z={},D=C.attributes,H=0,Y=P.getAttributes();for(let V in Y)if(Y[V].location>=0){let ie=D[V];ie===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(ie=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(ie=M.instanceColor));let de={};de.attribute=ie,ie&&ie.data&&(de.data=ie.data),z[V]=de,H++}r.attributes=z,r.attributesNum=H,r.index=L}function x(){let M=r.newAttributes;for(let C=0,P=M.length;C<P;C++)M[C]=0}function m(M){u(M,0)}function u(M,C){let P=r.newAttributes,L=r.enabledAttributes,z=r.attributeDivisors;P[M]=1,L[M]===0&&(i.enableVertexAttribArray(M),L[M]=1),z[M]!==C&&(i.vertexAttribDivisor(M,C),z[M]=C)}function g(){let M=r.newAttributes,C=r.enabledAttributes;for(let P=0,L=C.length;P<L;P++)C[P]!==M[P]&&(i.disableVertexAttribArray(P),C[P]=0)}function v(M,C,P,L,z,D,H){H===!0?i.vertexAttribIPointer(M,C,P,z,D):i.vertexAttribPointer(M,C,P,L,z,D)}function y(M,C,P,L){x();let z=L.attributes,D=P.getAttributes(),H=C.defaultAttributeValues;for(let Y in D){let V=D[Y];if(V.location>=0){let K=z[Y];if(K===void 0&&(Y==="instanceMatrix"&&M.instanceMatrix&&(K=M.instanceMatrix),Y==="instanceColor"&&M.instanceColor&&(K=M.instanceColor)),K!==void 0){let ie=K.normalized,de=K.itemSize,Me=e.get(K);if(Me===void 0)continue;let Le=Me.buffer,Ve=Me.type,ze=Me.bytesPerElement,X=Ve===i.INT||Ve===i.UNSIGNED_INT||K.gpuType===ks;if(K.isInterleavedBufferAttribute){let Z=K.data,me=Z.stride,Ae=K.offset;if(Z.isInstancedInterleavedBuffer){for(let we=0;we<V.locationSize;we++)u(V.location+we,Z.meshPerAttribute);M.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let we=0;we<V.locationSize;we++)m(V.location+we);i.bindBuffer(i.ARRAY_BUFFER,Le);for(let we=0;we<V.locationSize;we++)v(V.location+we,de/V.locationSize,Ve,ie,me*ze,(Ae+de/V.locationSize*we)*ze,X)}else{if(K.isInstancedBufferAttribute){for(let Z=0;Z<V.locationSize;Z++)u(V.location+Z,K.meshPerAttribute);M.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Z=0;Z<V.locationSize;Z++)m(V.location+Z);i.bindBuffer(i.ARRAY_BUFFER,Le);for(let Z=0;Z<V.locationSize;Z++)v(V.location+Z,de/V.locationSize,Ve,ie,de*ze,de/V.locationSize*Z*ze,X)}}else if(H!==void 0){let ie=H[Y];if(ie!==void 0)switch(ie.length){case 2:i.vertexAttrib2fv(V.location,ie);break;case 3:i.vertexAttrib3fv(V.location,ie);break;case 4:i.vertexAttrib4fv(V.location,ie);break;default:i.vertexAttrib1fv(V.location,ie)}}}}g()}function T(){R();for(let M in n){let C=n[M];for(let P in C){let L=C[P];for(let z in L)h(L[z].object),delete L[z];delete C[P]}delete n[M]}}function E(M){if(n[M.id]===void 0)return;let C=n[M.id];for(let P in C){let L=C[P];for(let z in L)h(L[z].object),delete L[z];delete C[P]}delete n[M.id]}function A(M){for(let C in n){let P=n[C];if(P[M.id]===void 0)continue;let L=P[M.id];for(let z in L)h(L[z].object),delete L[z];delete P[M.id]}}function R(){w(),s=!0,r!==a&&(r=a,l(r.object))}function w(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:R,resetDefaultState:w,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:g}}function mg(i,e,t){let n;function a(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function s(l,h,d){d!==0&&(i.drawArraysInstanced(n,l,h,d),t.update(h,n,d))}function o(l,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let p=0;for(let b=0;b<d;b++)p+=h[b];t.update(p,n,1)}function c(l,h,d,f){if(d===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let b=0;b<l.length;b++)s(l[b],h[b],f[b]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,d);let b=0;for(let x=0;x<d;x++)b+=h[x]*f[x];t.update(b,n,1)}}this.setMode=a,this.render=r,this.renderInstances=s,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function gg(i,e,t,n){let a;function r(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");a=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(A){return!(A!==ln&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let R=A===wa&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==xn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Cn&&!R)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),g=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=b>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:s,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:b,maxTextureSize:x,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:g,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:T,maxSamples:E}}function bg(i){let e=this,t=null,n=0,a=!1,r=!1,s=new Sn,o=new Fe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let p=d.length!==0||f||n!==0||a;return a=f,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=h(d,f,0)},this.setState=function(d,f,p){let b=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,u=i.get(d);if(!a||b===null||b.length===0||r&&!m)r?h(null):l();else{let g=r?0:n,v=g*4,y=u.clippingState||null;c.value=y,y=h(b,f,v,p);for(let T=0;T!==v;++T)y[T]=t[T];u.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=g}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,f,p,b){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=c.value,b!==!0||m===null){let u=p+x*4,g=f.matrixWorldInverse;o.getNormalMatrix(g),(m===null||m.length<u)&&(m=new Float32Array(u));for(let v=0,y=p;v!==x;++v,y+=4)s.copy(d[v]).applyMatrix4(g,o),s.normal.toArray(m,y),m[y+3]=s.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function yg(i){let e=new WeakMap;function t(s,o){return o===Ns?s.mapping=Li:o===Ds&&(s.mapping=ki),s}function n(s){if(s&&s.isTexture){let o=s.mapping;if(o===Ns||o===Ds)if(e.has(s)){let c=e.get(s).texture;return t(c,s.mapping)}else{let c=s.image;if(c&&c.height>0){let l=new us(c.height);return l.fromEquirectangularTexture(i,s),e.set(s,l),s.addEventListener("dispose",a),t(l.texture,s.mapping)}else return null}}return s}function a(s){let o=s.target;o.removeEventListener("dispose",a);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Aa=4,wd=[.125,.215,.35,.446,.526,.582],Hi=20,nl=new gi,Sd=new He,il=null,al=0,rl=0,sl=!1,zi=(1+Math.sqrt(5))/2,Ta=1/zi,Ed=[new B(-zi,Ta,0),new B(zi,Ta,0),new B(-Ta,0,zi),new B(Ta,0,zi),new B(0,zi,-Ta),new B(0,zi,Ta),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],xg=new B,vo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,a=100,r={}){let{size:s=256,position:o=xg}=r;il=this._renderer.getRenderTarget(),al=this._renderer.getActiveCubeFace(),rl=this._renderer.getActiveMipmapLevel(),sl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,a,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Id(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ad(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(il,al,rl),this._renderer.xr.enabled=sl,e.scissorTest=!1,yo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Li||e.mapping===ki?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),il=this._renderer.getRenderTarget(),al=this._renderer.getActiveCubeFace(),rl=this._renderer.getActiveMipmapLevel(),sl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Yt,minFilter:Yt,generateMipmaps:!1,type:wa,format:ln,colorSpace:Ni,depthBuffer:!1},a=Td(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Td(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=vg(r)),this._blurMaterial=_g(r,e,t)}return a}_compileMaterial(e){let t=new St(this._lodPlanes[0],e);this._renderer.compile(t,nl)}_sceneToCubeUV(e,t,n,a,r){let c=new Nt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,p=d.toneMapping;d.getClearColor(Sd),d.toneMapping=$n,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(a),d.clearDepth(),d.setRenderTarget(null));let x=new Yn({name:"PMREM.Background",side:Vt,depthWrite:!1,depthTest:!1}),m=new St(new Tn,x),u=!1,g=e.background;g?g.isColor&&(x.color.copy(g),e.background=null,u=!0):(x.color.copy(Sd),u=!0);for(let v=0;v<6;v++){let y=v%3;y===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[v],r.y,r.z)):y===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[v]));let T=this._cubeSize;yo(a,y*T,v>2?T:0,T,T),d.setRenderTarget(a),u&&d.render(m,c),d.render(e,c)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=p,d.autoClear=f,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,a=e.mapping===Li||e.mapping===ki;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=Id()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ad());let r=a?this._cubemapMaterial:this._equirectMaterial,s=new St(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;yo(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(s,nl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let a=this._lodPlanes.length;for(let r=1;r<a;r++){let s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Ed[(a-r-1)%Ed.length];this._blur(e,r-1,r,s,o)}t.autoClear=n}_blur(e,t,n,a,r){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,n,a,"latitudinal",r),this._halfBlur(s,e,n,n,a,"longitudinal",r)}_halfBlur(e,t,n,a,r,s,o){let c=this._renderer,l=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new St(this._lodPlanes[a],l),f=l.uniforms,p=this._sizeLods[n]-1,b=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Hi-1),x=r/b,m=isFinite(r)?1+Math.floor(h*x):Hi;m>Hi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Hi}`);let u=[],g=0;for(let A=0;A<Hi;++A){let R=A/x,w=Math.exp(-R*R/2);u.push(w),A===0?g+=w:A<m&&(g+=2*w)}for(let A=0;A<u.length;A++)u[A]=u[A]/g;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=u,f.latitudinal.value=s==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:v}=this;f.dTheta.value=b,f.mipInt.value=v-n;let y=this._sizeLods[a],T=3*y*(a>v-Aa?a-v+Aa:0),E=4*(this._cubeSize-y);yo(t,T,E,3*y,2*y),c.setRenderTarget(t),c.render(d,nl)}};function vg(i){let e=[],t=[],n=[],a=i,r=i-Aa+1+wd.length;for(let s=0;s<r;s++){let o=Math.pow(2,a);t.push(o);let c=1/o;s>i-Aa?c=wd[s-i+Aa-1]:s===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,d=1+l,f=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,b=6,x=3,m=2,u=1,g=new Float32Array(x*b*p),v=new Float32Array(m*b*p),y=new Float32Array(u*b*p);for(let E=0;E<p;E++){let A=E%3*2/3-1,R=E>2?0:-1,w=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];g.set(w,x*b*E),v.set(f,m*b*E);let M=[E,E,E,E,E,E];y.set(M,u*b*E)}let T=new Jt;T.setAttribute("position",new Dt(g,x)),T.setAttribute("uv",new Dt(v,m)),T.setAttribute("faceIndex",new Dt(y,u)),e.push(T),a>Aa&&a--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Td(i,e,t){let n=new En(i,e,t);return n.texture.mapping=dr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function yo(i,e,t,n,a){i.viewport.set(e,t,n,a),i.scissor.set(e,t,n,a)}function _g(i,e,t){let n=new Float32Array(Hi),a=new B(0,1,0);return new yn({name:"SphericalGaussianBlur",defines:{n:Hi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:gl(),fragmentShader:`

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
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function Ad(){return new yn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:gl(),fragmentShader:`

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
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function Id(){return new yn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:gl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function gl(){return`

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
	`}function Mg(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Ns||c===Ds,h=c===Li||c===ki;if(l||h){let d=e.get(o),f=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new vo(i)),d=l?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{let p=o.image;return l&&p&&p.height>0||h&&p&&a(p)?(t===null&&(t=new vo(i)),d=l?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function a(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function s(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:s}}function wg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let a;switch(n){case"WEBGL_depth_texture":a=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=i.getExtension(n)}return e[n]=a,a}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let a=t(n);return a===null&&fa("THREE.WebGLRenderer: "+n+" extension not supported."),a}}}function Sg(i,e,t,n){let a={},r=new WeakMap;function s(d){let f=d.target;f.index!==null&&e.remove(f.index);for(let b in f.attributes)e.remove(f.attributes[b]);f.removeEventListener("dispose",s),delete a[f.id];let p=r.get(f);p&&(e.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(d,f){return a[f.id]===!0||(f.addEventListener("dispose",s),a[f.id]=!0,t.memory.geometries++),f}function c(d){let f=d.attributes;for(let p in f)e.update(f[p],i.ARRAY_BUFFER)}function l(d){let f=[],p=d.index,b=d.attributes.position,x=0;if(p!==null){let g=p.array;x=p.version;for(let v=0,y=g.length;v<y;v+=3){let T=g[v+0],E=g[v+1],A=g[v+2];f.push(T,E,E,A,A,T)}}else if(b!==void 0){let g=b.array;x=b.version;for(let v=0,y=g.length/3-1;v<y;v+=3){let T=v+0,E=v+1,A=v+2;f.push(T,E,E,A,A,T)}}else return;let m=new($c(f)?Ka:$a)(f,1);m.version=x;let u=r.get(d);u&&e.remove(u),r.set(d,m)}function h(d){let f=r.get(d);if(f){let p=d.index;p!==null&&f.version<p.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:h}}function Eg(i,e,t){let n;function a(f){n=f}let r,s;function o(f){r=f.type,s=f.bytesPerElement}function c(f,p){i.drawElements(n,p,r,f*s),t.update(p,n,1)}function l(f,p,b){b!==0&&(i.drawElementsInstanced(n,p,r,f*s,b),t.update(p,n,b))}function h(f,p,b){if(b===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,b);let m=0;for(let u=0;u<b;u++)m+=p[u];t.update(m,n,1)}function d(f,p,b,x){if(b===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<f.length;u++)l(f[u]/s,p[u],x[u]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,x,0,b);let u=0;for(let g=0;g<b;g++)u+=p[g]*x[g];t.update(u,n,1)}}this.setMode=a,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Tg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,s,o){switch(t.calls++,s){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:n}}function Ag(i,e,t){let n=new WeakMap,a=new bt;function r(s,o,c){let l=s.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==d){let w=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,b=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],g=o.morphAttributes.color||[],v=0;p===!0&&(v=1),b===!0&&(v=2),x===!0&&(v=3);let y=o.attributes.position.count*v,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let E=new Float32Array(y*T*4*d),A=new Ja(E,y,T,d);A.type=Cn,A.needsUpdate=!0;let R=v*4;for(let M=0;M<d;M++){let C=m[M],P=u[M],L=g[M],z=y*T*4*M;for(let D=0;D<C.count;D++){let H=D*R;p===!0&&(a.fromBufferAttribute(C,D),E[z+H+0]=a.x,E[z+H+1]=a.y,E[z+H+2]=a.z,E[z+H+3]=0),b===!0&&(a.fromBufferAttribute(P,D),E[z+H+4]=a.x,E[z+H+5]=a.y,E[z+H+6]=a.z,E[z+H+7]=0),x===!0&&(a.fromBufferAttribute(L,D),E[z+H+8]=a.x,E[z+H+9]=a.y,E[z+H+10]=a.z,E[z+H+11]=L.itemSize===4?a.w:1)}}f={count:d,texture:A,size:new Ge(y,T)},n.set(o,f),o.addEventListener("dispose",w)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",s.morphTexture,t);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];let b=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",b),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Ig(i,e,t,n){let a=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,d=e.get(c,h);if(a.get(d)!==l&&(e.update(d),a.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),a.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),a.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;a.get(f)!==l&&(f.update(),a.set(f,l))}return d}function s(){a=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:s}}var qd=new Ht,Cd=new ir(1,1),Yd=new Ja,Jd=new hs,Zd=new er,Rd=[],Ud=[],Pd=new Float32Array(16),Nd=new Float32Array(9),Dd=new Float32Array(4);function Ca(i,e,t){let n=i[0];if(n<=0||n>0)return i;let a=e*t,r=Rd[a];if(r===void 0&&(r=new Float32Array(a),Rd[a]=r),e!==0){n.toArray(r,0);for(let s=1,o=0;s!==e;++s)o+=t,i[s].toArray(r,o)}return r}function Et(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Tt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Mo(i,e){let t=Ud[e];t===void 0&&(t=new Int32Array(e),Ud[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Cg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Rg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;i.uniform2fv(this.addr,e),Tt(t,e)}}function Ug(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Et(t,e))return;i.uniform3fv(this.addr,e),Tt(t,e)}}function Pg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;i.uniform4fv(this.addr,e),Tt(t,e)}}function Ng(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Tt(t,e)}else{if(Et(t,n))return;Dd.set(n),i.uniformMatrix2fv(this.addr,!1,Dd),Tt(t,n)}}function Dg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Tt(t,e)}else{if(Et(t,n))return;Nd.set(n),i.uniformMatrix3fv(this.addr,!1,Nd),Tt(t,n)}}function Lg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Tt(t,e)}else{if(Et(t,n))return;Pd.set(n),i.uniformMatrix4fv(this.addr,!1,Pd),Tt(t,n)}}function kg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Fg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;i.uniform2iv(this.addr,e),Tt(t,e)}}function Og(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;i.uniform3iv(this.addr,e),Tt(t,e)}}function Bg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;i.uniform4iv(this.addr,e),Tt(t,e)}}function zg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Hg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;i.uniform2uiv(this.addr,e),Tt(t,e)}}function Vg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;i.uniform3uiv(this.addr,e),Tt(t,e)}}function Gg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;i.uniform4uiv(this.addr,e),Tt(t,e)}}function Wg(i,e,t){let n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a);let r;this.type===i.SAMPLER_2D_SHADOW?(Cd.compareFunction=Jc,r=Cd):r=qd,t.setTexture2D(e||r,a)}function jg(i,e,t){let n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),t.setTexture3D(e||Jd,a)}function Xg(i,e,t){let n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),t.setTextureCube(e||Zd,a)}function qg(i,e,t){let n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),t.setTexture2DArray(e||Yd,a)}function Yg(i){switch(i){case 5126:return Cg;case 35664:return Rg;case 35665:return Ug;case 35666:return Pg;case 35674:return Ng;case 35675:return Dg;case 35676:return Lg;case 5124:case 35670:return kg;case 35667:case 35671:return Fg;case 35668:case 35672:return Og;case 35669:case 35673:return Bg;case 5125:return zg;case 36294:return Hg;case 36295:return Vg;case 36296:return Gg;case 35678:case 36198:case 36298:case 36306:case 35682:return Wg;case 35679:case 36299:case 36307:return jg;case 35680:case 36300:case 36308:case 36293:return Xg;case 36289:case 36303:case 36311:case 36292:return qg}}function Jg(i,e){i.uniform1fv(this.addr,e)}function Zg(i,e){let t=Ca(e,this.size,2);i.uniform2fv(this.addr,t)}function $g(i,e){let t=Ca(e,this.size,3);i.uniform3fv(this.addr,t)}function Kg(i,e){let t=Ca(e,this.size,4);i.uniform4fv(this.addr,t)}function Qg(i,e){let t=Ca(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function eb(i,e){let t=Ca(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function tb(i,e){let t=Ca(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function nb(i,e){i.uniform1iv(this.addr,e)}function ib(i,e){i.uniform2iv(this.addr,e)}function ab(i,e){i.uniform3iv(this.addr,e)}function rb(i,e){i.uniform4iv(this.addr,e)}function sb(i,e){i.uniform1uiv(this.addr,e)}function ob(i,e){i.uniform2uiv(this.addr,e)}function cb(i,e){i.uniform3uiv(this.addr,e)}function lb(i,e){i.uniform4uiv(this.addr,e)}function hb(i,e,t){let n=this.cache,a=e.length,r=Mo(t,a);Et(n,r)||(i.uniform1iv(this.addr,r),Tt(n,r));for(let s=0;s!==a;++s)t.setTexture2D(e[s]||qd,r[s])}function db(i,e,t){let n=this.cache,a=e.length,r=Mo(t,a);Et(n,r)||(i.uniform1iv(this.addr,r),Tt(n,r));for(let s=0;s!==a;++s)t.setTexture3D(e[s]||Jd,r[s])}function ub(i,e,t){let n=this.cache,a=e.length,r=Mo(t,a);Et(n,r)||(i.uniform1iv(this.addr,r),Tt(n,r));for(let s=0;s!==a;++s)t.setTextureCube(e[s]||Zd,r[s])}function fb(i,e,t){let n=this.cache,a=e.length,r=Mo(t,a);Et(n,r)||(i.uniform1iv(this.addr,r),Tt(n,r));for(let s=0;s!==a;++s)t.setTexture2DArray(e[s]||Yd,r[s])}function pb(i){switch(i){case 5126:return Jg;case 35664:return Zg;case 35665:return $g;case 35666:return Kg;case 35674:return Qg;case 35675:return eb;case 35676:return tb;case 5124:case 35670:return nb;case 35667:case 35671:return ib;case 35668:case 35672:return ab;case 35669:case 35673:return rb;case 5125:return sb;case 36294:return ob;case 36295:return cb;case 36296:return lb;case 35678:case 36198:case 36298:case 36306:case 35682:return hb;case 35679:case 36299:case 36307:return db;case 35680:case 36300:case 36308:case 36293:return ub;case 36289:case 36303:case 36311:case 36292:return fb}}var cl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Yg(t.type)}},ll=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=pb(t.type)}},hl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let a=this.seq;for(let r=0,s=a.length;r!==s;++r){let o=a[r];o.setValue(e,t[o.id],n)}}},ol=/(\w+)(\])?(\[|\.)?/g;function Ld(i,e){i.seq.push(e),i.map[e.id]=e}function mb(i,e,t){let n=i.name,a=n.length;for(ol.lastIndex=0;;){let r=ol.exec(n),s=ol.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&s+2===a){Ld(t,l===void 0?new cl(o,i,e):new ll(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new hl(o),Ld(t,d)),t=d}}}var Ia=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let r=e.getActiveUniform(t,a),s=e.getUniformLocation(t,r.name);mb(r,s,this)}}setValue(e,t,n,a){let r=this.map[t];r!==void 0&&r.setValue(e,n,a)}setOptional(e,t,n){let a=t[n];a!==void 0&&this.setValue(e,n,a)}static upload(e,t,n,a){for(let r=0,s=t.length;r!==s;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,a)}}static seqWithValue(e,t){let n=[];for(let a=0,r=e.length;a!==r;++a){let s=e[a];s.id in t&&n.push(s)}return n}};function kd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var gb=37297,bb=0;function yb(i,e){let t=i.split(`
`),n=[],a=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let s=a;s<r;s++){let o=s+1;n.push(`${o===e?">":" "} ${o}: ${t[s]}`)}return n.join(`
`)}var Fd=new Fe;function xb(i){Ye._getMatrix(Fd,Ye.workingColorSpace,i);let e=`mat3( ${Fd.elements.map(t=>t.toFixed(4))} )`;switch(Ye.getTransfer(i)){case Xa:return[e,"LinearTransferOETF"];case tt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Od(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+yb(i.getShaderSource(e),o)}else return r}function vb(i,e){let t=xb(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function _b(i,e){let t;switch(e){case ed:t="Linear";break;case td:t="Reinhard";break;case nd:t="Cineon";break;case id:t="ACESFilmic";break;case rd:t="AgX";break;case sd:t="Neutral";break;case ad:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var xo=new B;function Mb(){Ye.getLuminanceCoefficients(xo);let i=xo.x.toFixed(4),e=xo.y.toFixed(4),t=xo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wb(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yr).join(`
`)}function Sb(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Eb(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let a=0;a<n;a++){let r=i.getActiveAttrib(e,a),s=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[s]={type:r.type,location:i.getAttribLocation(e,s),locationSize:o}}return t}function yr(i){return i!==""}function Bd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function zd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Tb=/^[ \t]*#include +<([\w\d./]+)>/gm;function dl(i){return i.replace(Tb,Ib)}var Ab=new Map;function Ib(i,e){let t=Be[e];if(t===void 0){let n=Ab.get(e);if(n!==void 0)t=Be[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return dl(t)}var Cb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hd(i){return i.replace(Cb,Rb)}function Rb(i,e,t,n){let a="";for(let r=parseInt(e);r<parseInt(t);r++)a+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return a}function Vd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Ub(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Dc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Es?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===An&&(e="SHADOWMAP_TYPE_VSM"),e}function Pb(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Li:case ki:e="ENVMAP_TYPE_CUBE";break;case dr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Nb(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ki&&(e="ENVMAP_MODE_REFRACTION"),e}function Db(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Oc:e="ENVMAP_BLENDING_MULTIPLY";break;case Kh:e="ENVMAP_BLENDING_MIX";break;case Qh:e="ENVMAP_BLENDING_ADD";break}return e}function Lb(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function kb(i,e,t,n){let a=i.getContext(),r=t.defines,s=t.vertexShader,o=t.fragmentShader,c=Ub(t),l=Pb(t),h=Nb(t),d=Db(t),f=Lb(t),p=wb(t),b=Sb(r),x=a.createProgram(),m,u,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b].filter(yr).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b].filter(yr).join(`
`),u.length>0&&(u+=`
`)):(m=[Vd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yr).join(`
`),u=[Vd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$n?"#define TONE_MAPPING":"",t.toneMapping!==$n?Be.tonemapping_pars_fragment:"",t.toneMapping!==$n?_b("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Be.colorspace_pars_fragment,vb("linearToOutputTexel",t.outputColorSpace),Mb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(yr).join(`
`)),s=dl(s),s=Bd(s,t),s=zd(s,t),o=dl(o),o=Bd(o,t),o=zd(o,t),s=Hd(s),o=Hd(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",t.glslVersion===Zc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Zc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let v=g+m+s,y=g+u+o,T=kd(a,a.VERTEX_SHADER,v),E=kd(a,a.FRAGMENT_SHADER,y);a.attachShader(x,T),a.attachShader(x,E),t.index0AttributeName!==void 0?a.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&a.bindAttribLocation(x,0,"position"),a.linkProgram(x);function A(C){if(i.debug.checkShaderErrors){let P=a.getProgramInfoLog(x)||"",L=a.getShaderInfoLog(T)||"",z=a.getShaderInfoLog(E)||"",D=P.trim(),H=L.trim(),Y=z.trim(),V=!0,K=!0;if(a.getProgramParameter(x,a.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(a,x,T,E);else{let ie=Od(a,T,"vertex"),de=Od(a,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(x,a.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+ie+`
`+de)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(H===""||Y==="")&&(K=!1);K&&(C.diagnostics={runnable:V,programLog:D,vertexShader:{log:H,prefix:m},fragmentShader:{log:Y,prefix:u}})}a.deleteShader(T),a.deleteShader(E),R=new Ia(a,x),w=Eb(a,x)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=a.getProgramParameter(x,gb)),M},this.destroy=function(){n.releaseStatesOfProgram(this),a.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=bb++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=E,this}var Fb=0,ul=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,a=this._getShaderStage(t),r=this._getShaderStage(n),s=this._getShaderCacheForMaterial(e);return s.has(a)===!1&&(s.add(a),a.usedTimes++),s.has(r)===!1&&(s.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new fl(e),t.set(e,n)),n}},fl=class{constructor(e){this.id=Fb++,this.code=e,this.usedTimes=0}};function Ob(i,e,t,n,a,r,s){let o=new ga,c=new ul,l=new Set,h=[],d=a.logarithmicDepthBuffer,f=a.vertexTextures,p=a.precision,b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,M,C,P,L){let z=P.fog,D=L.geometry,H=w.isMeshStandardMaterial?P.environment:null,Y=(w.isMeshStandardMaterial?t:e).get(w.envMap||H),V=Y&&Y.mapping===dr?Y.image.height:null,K=b[w.type];w.precision!==null&&(p=a.getMaxPrecision(w.precision),p!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));let ie=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,de=ie!==void 0?ie.length:0,Me=0;D.morphAttributes.position!==void 0&&(Me=1),D.morphAttributes.normal!==void 0&&(Me=2),D.morphAttributes.color!==void 0&&(Me=3);let Le,Ve,ze,X;if(K){let Ke=Rn[K];Le=Ke.vertexShader,Ve=Ke.fragmentShader}else Le=w.vertexShader,Ve=w.fragmentShader,c.update(w),ze=c.getVertexShaderID(w),X=c.getFragmentShaderID(w);let Z=i.getRenderTarget(),me=i.state.buffers.depth.getReversed(),Ae=L.isInstancedMesh===!0,we=L.isBatchedMesh===!0,We=!!w.map,At=!!w.matcap,U=!!Y,ct=!!w.aoMap,Ne=!!w.lightMap,Ie=!!w.bumpMap,be=!!w.normalMap,at=!!w.displacementMap,ue=!!w.emissiveMap,Re=!!w.metalnessMap,lt=!!w.roughnessMap,dt=w.anisotropy>0,I=w.clearcoat>0,_=w.dispersion>0,O=w.iridescence>0,q=w.sheen>0,$=w.transmission>0,j=dt&&!!w.anisotropyMap,fe=I&&!!w.clearcoatMap,ae=I&&!!w.clearcoatNormalMap,xe=I&&!!w.clearcoatRoughnessMap,_e=O&&!!w.iridescenceMap,te=O&&!!w.iridescenceThicknessMap,he=q&&!!w.sheenColorMap,Pe=q&&!!w.sheenRoughnessMap,Se=!!w.specularMap,ce=!!w.specularColorMap,Oe=!!w.specularIntensityMap,N=$&&!!w.transmissionMap,ne=$&&!!w.thicknessMap,re=!!w.gradientMap,ge=!!w.alphaMap,Q=w.alphaTest>0,J=!!w.alphaHash,ve=!!w.extensions,ke=$n;w.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(ke=i.toneMapping);let ht={shaderID:K,shaderType:w.type,shaderName:w.name,vertexShader:Le,fragmentShader:Ve,defines:w.defines,customVertexShaderID:ze,customFragmentShaderID:X,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:we,batchingColor:we&&L._colorsTexture!==null,instancing:Ae,instancingColor:Ae&&L.instanceColor!==null,instancingMorph:Ae&&L.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Z===null?i.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Ni,alphaToCoverage:!!w.alphaToCoverage,map:We,matcap:At,envMap:U,envMapMode:U&&Y.mapping,envMapCubeUVHeight:V,aoMap:ct,lightMap:Ne,bumpMap:Ie,normalMap:be,displacementMap:f&&at,emissiveMap:ue,normalMapObjectSpace:be&&w.normalMapType===hd,normalMapTangentSpace:be&&w.normalMapType===Yc,metalnessMap:Re,roughnessMap:lt,anisotropy:dt,anisotropyMap:j,clearcoat:I,clearcoatMap:fe,clearcoatNormalMap:ae,clearcoatRoughnessMap:xe,dispersion:_,iridescence:O,iridescenceMap:_e,iridescenceThicknessMap:te,sheen:q,sheenColorMap:he,sheenRoughnessMap:Pe,specularMap:Se,specularColorMap:ce,specularIntensityMap:Oe,transmission:$,transmissionMap:N,thicknessMap:ne,gradientMap:re,opaque:w.transparent===!1&&w.blending===Ui&&w.alphaToCoverage===!1,alphaMap:ge,alphaTest:Q,alphaHash:J,combine:w.combine,mapUv:We&&x(w.map.channel),aoMapUv:ct&&x(w.aoMap.channel),lightMapUv:Ne&&x(w.lightMap.channel),bumpMapUv:Ie&&x(w.bumpMap.channel),normalMapUv:be&&x(w.normalMap.channel),displacementMapUv:at&&x(w.displacementMap.channel),emissiveMapUv:ue&&x(w.emissiveMap.channel),metalnessMapUv:Re&&x(w.metalnessMap.channel),roughnessMapUv:lt&&x(w.roughnessMap.channel),anisotropyMapUv:j&&x(w.anisotropyMap.channel),clearcoatMapUv:fe&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:ae&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:te&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:he&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:Pe&&x(w.sheenRoughnessMap.channel),specularMapUv:Se&&x(w.specularMap.channel),specularColorMapUv:ce&&x(w.specularColorMap.channel),specularIntensityMapUv:Oe&&x(w.specularIntensityMap.channel),transmissionMapUv:N&&x(w.transmissionMap.channel),thicknessMapUv:ne&&x(w.thicknessMap.channel),alphaMapUv:ge&&x(w.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(be||dt),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!D.attributes.uv&&(We||ge),fog:!!z,useFog:w.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:me,skinning:L.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:Me,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:ke,decodeVideoTexture:We&&w.map.isVideoTexture===!0&&Ye.getTransfer(w.map.colorSpace)===tt,decodeVideoTextureEmissive:ue&&w.emissiveMap.isVideoTexture===!0&&Ye.getTransfer(w.emissiveMap.colorSpace)===tt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===an,flipSided:w.side===Vt,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:ve&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ve&&w.extensions.multiDraw===!0||we)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return ht.vertexUv1s=l.has(1),ht.vertexUv2s=l.has(2),ht.vertexUv3s=l.has(3),l.clear(),ht}function u(w){let M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(let C in w.defines)M.push(C),M.push(w.defines[C]);return w.isRawShaderMaterial===!1&&(g(M,w),v(M,w),M.push(i.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function g(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function v(w,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),w.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),w.push(o.mask)}function y(w){let M=b[w.type],C;if(M){let P=Rn[M];C=_d.clone(P.uniforms)}else C=w.uniforms;return C}function T(w,M){let C;for(let P=0,L=h.length;P<L;P++){let z=h[P];if(z.cacheKey===M){C=z,++C.usedTimes;break}}return C===void 0&&(C=new kb(i,M,w,r),h.push(C)),C}function E(w){if(--w.usedTimes===0){let M=h.indexOf(w);h[M]=h[h.length-1],h.pop(),w.destroy()}}function A(w){c.remove(w)}function R(){c.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:y,acquireProgram:T,releaseProgram:E,releaseShaderCache:A,programs:h,dispose:R}}function Bb(){let i=new WeakMap;function e(s){return i.has(s)}function t(s){let o=i.get(s);return o===void 0&&(o={},i.set(s,o)),o}function n(s){i.delete(s)}function a(s,o,c){i.get(s)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:a,dispose:r}}function zb(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Gd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Wd(){let i=[],e=0,t=[],n=[],a=[];function r(){e=0,t.length=0,n.length=0,a.length=0}function s(d,f,p,b,x,m){let u=i[e];return u===void 0?(u={id:d.id,object:d,geometry:f,material:p,groupOrder:b,renderOrder:d.renderOrder,z:x,group:m},i[e]=u):(u.id=d.id,u.object=d,u.geometry=f,u.material=p,u.groupOrder=b,u.renderOrder=d.renderOrder,u.z=x,u.group=m),e++,u}function o(d,f,p,b,x,m){let u=s(d,f,p,b,x,m);p.transmission>0?n.push(u):p.transparent===!0?a.push(u):t.push(u)}function c(d,f,p,b,x,m){let u=s(d,f,p,b,x,m);p.transmission>0?n.unshift(u):p.transparent===!0?a.unshift(u):t.unshift(u)}function l(d,f){t.length>1&&t.sort(d||zb),n.length>1&&n.sort(f||Gd),a.length>1&&a.sort(f||Gd)}function h(){for(let d=e,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:a,init:r,push:o,unshift:c,finish:h,sort:l}}function Hb(){let i=new WeakMap;function e(n,a){let r=i.get(n),s;return r===void 0?(s=new Wd,i.set(n,[s])):a>=r.length?(s=new Wd,r.push(s)):s=r[a],s}function t(){i=new WeakMap}return{get:e,dispose:t}}function Vb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new B,color:new He};break;case"SpotLight":t={position:new B,direction:new B,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new B,halfWidth:new B,halfHeight:new B};break}return i[e.id]=t,t}}}function Gb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Wb=0;function jb(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Xb(i){let e=new Vb,t=Gb(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new B);let a=new B,r=new nt,s=new nt;function o(l){let h=0,d=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let p=0,b=0,x=0,m=0,u=0,g=0,v=0,y=0,T=0,E=0,A=0;l.sort(jb);for(let w=0,M=l.length;w<M;w++){let C=l[w],P=C.color,L=C.intensity,z=C.distance,D=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=P.r*L,d+=P.g*L,f+=P.b*L;else if(C.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(C.sh.coefficients[H],L);A++}else if(C.isDirectionalLight){let H=e.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Y=C.shadow,V=t.get(C);V.shadowIntensity=Y.intensity,V.shadowBias=Y.bias,V.shadowNormalBias=Y.normalBias,V.shadowRadius=Y.radius,V.shadowMapSize=Y.mapSize,n.directionalShadow[p]=V,n.directionalShadowMap[p]=D,n.directionalShadowMatrix[p]=C.shadow.matrix,g++}n.directional[p]=H,p++}else if(C.isSpotLight){let H=e.get(C);H.position.setFromMatrixPosition(C.matrixWorld),H.color.copy(P).multiplyScalar(L),H.distance=z,H.coneCos=Math.cos(C.angle),H.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),H.decay=C.decay,n.spot[x]=H;let Y=C.shadow;if(C.map&&(n.spotLightMap[T]=C.map,T++,Y.updateMatrices(C),C.castShadow&&E++),n.spotLightMatrix[x]=Y.matrix,C.castShadow){let V=t.get(C);V.shadowIntensity=Y.intensity,V.shadowBias=Y.bias,V.shadowNormalBias=Y.normalBias,V.shadowRadius=Y.radius,V.shadowMapSize=Y.mapSize,n.spotShadow[x]=V,n.spotShadowMap[x]=D,y++}x++}else if(C.isRectAreaLight){let H=e.get(C);H.color.copy(P).multiplyScalar(L),H.halfWidth.set(C.width*.5,0,0),H.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=H,m++}else if(C.isPointLight){let H=e.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),H.distance=C.distance,H.decay=C.decay,C.castShadow){let Y=C.shadow,V=t.get(C);V.shadowIntensity=Y.intensity,V.shadowBias=Y.bias,V.shadowNormalBias=Y.normalBias,V.shadowRadius=Y.radius,V.shadowMapSize=Y.mapSize,V.shadowCameraNear=Y.camera.near,V.shadowCameraFar=Y.camera.far,n.pointShadow[b]=V,n.pointShadowMap[b]=D,n.pointShadowMatrix[b]=C.shadow.matrix,v++}n.point[b]=H,b++}else if(C.isHemisphereLight){let H=e.get(C);H.skyColor.copy(C.color).multiplyScalar(L),H.groundColor.copy(C.groundColor).multiplyScalar(L),n.hemi[u]=H,u++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=oe.LTC_FLOAT_1,n.rectAreaLTC2=oe.LTC_FLOAT_2):(n.rectAreaLTC1=oe.LTC_HALF_1,n.rectAreaLTC2=oe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let R=n.hash;(R.directionalLength!==p||R.pointLength!==b||R.spotLength!==x||R.rectAreaLength!==m||R.hemiLength!==u||R.numDirectionalShadows!==g||R.numPointShadows!==v||R.numSpotShadows!==y||R.numSpotMaps!==T||R.numLightProbes!==A)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=b,n.hemi.length=u,n.directionalShadow.length=g,n.directionalShadowMap.length=g,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=g,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=y+T-E,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=A,R.directionalLength=p,R.pointLength=b,R.spotLength=x,R.rectAreaLength=m,R.hemiLength=u,R.numDirectionalShadows=g,R.numPointShadows=v,R.numSpotShadows=y,R.numSpotMaps=T,R.numLightProbes=A,n.version=Wb++)}function c(l,h){let d=0,f=0,p=0,b=0,x=0,m=h.matrixWorldInverse;for(let u=0,g=l.length;u<g;u++){let v=l[u];if(v.isDirectionalLight){let y=n.directional[d];y.direction.setFromMatrixPosition(v.matrixWorld),a.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(a),y.direction.transformDirection(m),d++}else if(v.isSpotLight){let y=n.spot[p];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(v.matrixWorld),a.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(a),y.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let y=n.rectArea[b];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),s.identity(),r.copy(v.matrixWorld),r.premultiply(m),s.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(s),y.halfHeight.applyMatrix4(s),b++}else if(v.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:o,setupView:c,state:n}}function jd(i){let e=new Xb(i),t=[],n=[];function a(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function s(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:a,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:s}}function qb(i){let e=new WeakMap;function t(a,r=0){let s=e.get(a),o;return s===void 0?(o=new jd(i),e.set(a,[o])):r>=s.length?(o=new jd(i),s.push(o)):o=s[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Yb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jb=`uniform sampler2D shadow_pass;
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
}`;function Zb(i,e,t){let n=new xa,a=new Ge,r=new Ge,s=new bt,o=new fs({depthPacking:ld}),c=new ps,l={},h=t.maxTextureSize,d={[jn]:Vt,[Vt]:jn,[an]:an},f=new yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ge},radius:{value:4}},vertexShader:Yb,fragmentShader:Jb}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let b=new Jt;b.setAttribute("position",new Dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new St(b,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Dc;let u=this.type;this.render=function(E,A,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let w=i.getRenderTarget(),M=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),P=i.state;P.setBlending(Zn),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let L=u!==An&&this.type===An,z=u===An&&this.type!==An;for(let D=0,H=E.length;D<H;D++){let Y=E[D],V=Y.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;a.copy(V.mapSize);let K=V.getFrameExtents();if(a.multiply(K),r.copy(V.mapSize),(a.x>h||a.y>h)&&(a.x>h&&(r.x=Math.floor(h/K.x),a.x=r.x*K.x,V.mapSize.x=r.x),a.y>h&&(r.y=Math.floor(h/K.y),a.y=r.y*K.y,V.mapSize.y=r.y)),V.map===null||L===!0||z===!0){let de=this.type!==An?{minFilter:qt,magFilter:qt}:{};V.map!==null&&V.map.dispose(),V.map=new En(a.x,a.y,de),V.map.texture.name=Y.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let ie=V.getViewportCount();for(let de=0;de<ie;de++){let Me=V.getViewport(de);s.set(r.x*Me.x,r.y*Me.y,r.x*Me.z,r.y*Me.w),P.viewport(s),V.updateMatrices(Y,de),n=V.getFrustum(),y(A,R,V.camera,Y,this.type)}V.isPointLightShadow!==!0&&this.type===An&&g(V,R),V.needsUpdate=!1}u=this.type,m.needsUpdate=!1,i.setRenderTarget(w,M,C)};function g(E,A){let R=e.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new En(a.x,a.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(A,null,R,f,x,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(A,null,R,p,x,null)}function v(E,A,R,w){let M=null,C=R.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)M=C;else if(M=R.isPointLight===!0?c:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let P=M.uuid,L=A.uuid,z=l[P];z===void 0&&(z={},l[P]=z);let D=z[L];D===void 0&&(D=M.clone(),z[L]=D,A.addEventListener("dispose",T)),M=D}if(M.visible=A.visible,M.wireframe=A.wireframe,w===An?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:d[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let P=i.properties.get(M);P.light=R}return M}function y(E,A,R,w,M){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===An)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,E.matrixWorld);let L=e.update(E),z=E.material;if(Array.isArray(z)){let D=L.groups;for(let H=0,Y=D.length;H<Y;H++){let V=D[H],K=z[V.materialIndex];if(K&&K.visible){let ie=v(E,K,w,M);E.onBeforeShadow(i,E,A,R,L,ie,V),i.renderBufferDirect(R,null,L,ie,E,V),E.onAfterShadow(i,E,A,R,L,ie,V)}}}else if(z.visible){let D=v(E,z,w,M);E.onBeforeShadow(i,E,A,R,L,D,null),i.renderBufferDirect(R,null,L,D,E,null),E.onAfterShadow(i,E,A,R,L,D,null)}}let P=E.children;for(let L=0,z=P.length;L<z;L++)y(P[L],A,R,w,M)}function T(E){E.target.removeEventListener("dispose",T);for(let R in l){let w=l[R],M=E.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}var $b={[Ts]:As,[Is]:Us,[Cs]:Ps,[Pi]:Rs,[As]:Ts,[Us]:Is,[Ps]:Cs,[Rs]:Pi};function Kb(i,e){function t(){let N=!1,ne=new bt,re=null,ge=new bt(0,0,0,0);return{setMask:function(Q){re!==Q&&!N&&(i.colorMask(Q,Q,Q,Q),re=Q)},setLocked:function(Q){N=Q},setClear:function(Q,J,ve,ke,ht){ht===!0&&(Q*=ke,J*=ke,ve*=ke),ne.set(Q,J,ve,ke),ge.equals(ne)===!1&&(i.clearColor(Q,J,ve,ke),ge.copy(ne))},reset:function(){N=!1,re=null,ge.set(-1,0,0,0)}}}function n(){let N=!1,ne=!1,re=null,ge=null,Q=null;return{setReversed:function(J){if(ne!==J){let ve=e.get("EXT_clip_control");J?ve.clipControlEXT(ve.LOWER_LEFT_EXT,ve.ZERO_TO_ONE_EXT):ve.clipControlEXT(ve.LOWER_LEFT_EXT,ve.NEGATIVE_ONE_TO_ONE_EXT),ne=J;let ke=Q;Q=null,this.setClear(ke)}},getReversed:function(){return ne},setTest:function(J){J?Z(i.DEPTH_TEST):me(i.DEPTH_TEST)},setMask:function(J){re!==J&&!N&&(i.depthMask(J),re=J)},setFunc:function(J){if(ne&&(J=$b[J]),ge!==J){switch(J){case Ts:i.depthFunc(i.NEVER);break;case As:i.depthFunc(i.ALWAYS);break;case Is:i.depthFunc(i.LESS);break;case Pi:i.depthFunc(i.LEQUAL);break;case Cs:i.depthFunc(i.EQUAL);break;case Rs:i.depthFunc(i.GEQUAL);break;case Us:i.depthFunc(i.GREATER);break;case Ps:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ge=J}},setLocked:function(J){N=J},setClear:function(J){Q!==J&&(ne&&(J=1-J),i.clearDepth(J),Q=J)},reset:function(){N=!1,re=null,ge=null,Q=null,ne=!1}}}function a(){let N=!1,ne=null,re=null,ge=null,Q=null,J=null,ve=null,ke=null,ht=null;return{setTest:function(Ke){N||(Ke?Z(i.STENCIL_TEST):me(i.STENCIL_TEST))},setMask:function(Ke){ne!==Ke&&!N&&(i.stencilMask(Ke),ne=Ke)},setFunc:function(Ke,Dn,_n){(re!==Ke||ge!==Dn||Q!==_n)&&(i.stencilFunc(Ke,Dn,_n),re=Ke,ge=Dn,Q=_n)},setOp:function(Ke,Dn,_n){(J!==Ke||ve!==Dn||ke!==_n)&&(i.stencilOp(Ke,Dn,_n),J=Ke,ve=Dn,ke=_n)},setLocked:function(Ke){N=Ke},setClear:function(Ke){ht!==Ke&&(i.clearStencil(Ke),ht=Ke)},reset:function(){N=!1,ne=null,re=null,ge=null,Q=null,J=null,ve=null,ke=null,ht=null}}}let r=new t,s=new n,o=new a,c=new WeakMap,l=new WeakMap,h={},d={},f=new WeakMap,p=[],b=null,x=!1,m=null,u=null,g=null,v=null,y=null,T=null,E=null,A=new He(0,0,0),R=0,w=!1,M=null,C=null,P=null,L=null,z=null,D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,Y=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(V)[1]),H=Y>=1):V.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),H=Y>=2);let K=null,ie={},de=i.getParameter(i.SCISSOR_BOX),Me=i.getParameter(i.VIEWPORT),Le=new bt().fromArray(de),Ve=new bt().fromArray(Me);function ze(N,ne,re,ge){let Q=new Uint8Array(4),J=i.createTexture();i.bindTexture(N,J),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ve=0;ve<re;ve++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(ne,0,i.RGBA,1,1,ge,0,i.RGBA,i.UNSIGNED_BYTE,Q):i.texImage2D(ne+ve,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Q);return J}let X={};X[i.TEXTURE_2D]=ze(i.TEXTURE_2D,i.TEXTURE_2D,1),X[i.TEXTURE_CUBE_MAP]=ze(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[i.TEXTURE_2D_ARRAY]=ze(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),X[i.TEXTURE_3D]=ze(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),o.setClear(0),Z(i.DEPTH_TEST),s.setFunc(Pi),Ie(!1),be(Nc),Z(i.CULL_FACE),ct(Zn);function Z(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function me(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Ae(N,ne){return d[N]!==ne?(i.bindFramebuffer(N,ne),d[N]=ne,N===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ne),N===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ne),!0):!1}function we(N,ne){let re=p,ge=!1;if(N){re=f.get(ne),re===void 0&&(re=[],f.set(ne,re));let Q=N.textures;if(re.length!==Q.length||re[0]!==i.COLOR_ATTACHMENT0){for(let J=0,ve=Q.length;J<ve;J++)re[J]=i.COLOR_ATTACHMENT0+J;re.length=Q.length,ge=!0}}else re[0]!==i.BACK&&(re[0]=i.BACK,ge=!0);ge&&i.drawBuffers(re)}function We(N){return b!==N?(i.useProgram(N),b=N,!0):!1}let At={[hi]:i.FUNC_ADD,[Lh]:i.FUNC_SUBTRACT,[kh]:i.FUNC_REVERSE_SUBTRACT};At[Fh]=i.MIN,At[Oh]=i.MAX;let U={[Bh]:i.ZERO,[zh]:i.ONE,[Hh]:i.SRC_COLOR,[ns]:i.SRC_ALPHA,[qh]:i.SRC_ALPHA_SATURATE,[jh]:i.DST_COLOR,[Gh]:i.DST_ALPHA,[Vh]:i.ONE_MINUS_SRC_COLOR,[is]:i.ONE_MINUS_SRC_ALPHA,[Xh]:i.ONE_MINUS_DST_COLOR,[Wh]:i.ONE_MINUS_DST_ALPHA,[Yh]:i.CONSTANT_COLOR,[Jh]:i.ONE_MINUS_CONSTANT_COLOR,[Zh]:i.CONSTANT_ALPHA,[$h]:i.ONE_MINUS_CONSTANT_ALPHA};function ct(N,ne,re,ge,Q,J,ve,ke,ht,Ke){if(N===Zn){x===!0&&(me(i.BLEND),x=!1);return}if(x===!1&&(Z(i.BLEND),x=!0),N!==Dh){if(N!==m||Ke!==w){if((u!==hi||y!==hi)&&(i.blendEquation(i.FUNC_ADD),u=hi,y=hi),Ke)switch(N){case Ui:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Lc:i.blendFunc(i.ONE,i.ONE);break;case kc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Fc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Ui:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Lc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case kc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}g=null,v=null,T=null,E=null,A.set(0,0,0),R=0,m=N,w=Ke}return}Q=Q||ne,J=J||re,ve=ve||ge,(ne!==u||Q!==y)&&(i.blendEquationSeparate(At[ne],At[Q]),u=ne,y=Q),(re!==g||ge!==v||J!==T||ve!==E)&&(i.blendFuncSeparate(U[re],U[ge],U[J],U[ve]),g=re,v=ge,T=J,E=ve),(ke.equals(A)===!1||ht!==R)&&(i.blendColor(ke.r,ke.g,ke.b,ht),A.copy(ke),R=ht),m=N,w=!1}function Ne(N,ne){N.side===an?me(i.CULL_FACE):Z(i.CULL_FACE);let re=N.side===Vt;ne&&(re=!re),Ie(re),N.blending===Ui&&N.transparent===!1?ct(Zn):ct(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),s.setFunc(N.depthFunc),s.setTest(N.depthTest),s.setMask(N.depthWrite),r.setMask(N.colorWrite);let ge=N.stencilWrite;o.setTest(ge),ge&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ue(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Z(i.SAMPLE_ALPHA_TO_COVERAGE):me(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ie(N){M!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),M=N)}function be(N){N!==Ph?(Z(i.CULL_FACE),N!==C&&(N===Nc?i.cullFace(i.BACK):N===Nh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):me(i.CULL_FACE),C=N}function at(N){N!==P&&(H&&i.lineWidth(N),P=N)}function ue(N,ne,re){N?(Z(i.POLYGON_OFFSET_FILL),(L!==ne||z!==re)&&(i.polygonOffset(ne,re),L=ne,z=re)):me(i.POLYGON_OFFSET_FILL)}function Re(N){N?Z(i.SCISSOR_TEST):me(i.SCISSOR_TEST)}function lt(N){N===void 0&&(N=i.TEXTURE0+D-1),K!==N&&(i.activeTexture(N),K=N)}function dt(N,ne,re){re===void 0&&(K===null?re=i.TEXTURE0+D-1:re=K);let ge=ie[re];ge===void 0&&(ge={type:void 0,texture:void 0},ie[re]=ge),(ge.type!==N||ge.texture!==ne)&&(K!==re&&(i.activeTexture(re),K=re),i.bindTexture(N,ne||X[N]),ge.type=N,ge.texture=ne)}function I(){let N=ie[K];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function _(){try{i.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function O(){try{i.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function q(){try{i.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function $(){try{i.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function j(){try{i.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function fe(){try{i.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ae(){try{i.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function xe(){try{i.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function _e(){try{i.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function te(){try{i.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function he(N){Le.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Le.copy(N))}function Pe(N){Ve.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),Ve.copy(N))}function Se(N,ne){let re=l.get(ne);re===void 0&&(re=new WeakMap,l.set(ne,re));let ge=re.get(N);ge===void 0&&(ge=i.getUniformBlockIndex(ne,N.name),re.set(N,ge))}function ce(N,ne){let ge=l.get(ne).get(N);c.get(ne)!==ge&&(i.uniformBlockBinding(ne,ge,N.__bindingPointIndex),c.set(ne,ge))}function Oe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),s.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},K=null,ie={},d={},f=new WeakMap,p=[],b=null,x=!1,m=null,u=null,g=null,v=null,y=null,T=null,E=null,A=new He(0,0,0),R=0,w=!1,M=null,C=null,P=null,L=null,z=null,Le.set(0,0,i.canvas.width,i.canvas.height),Ve.set(0,0,i.canvas.width,i.canvas.height),r.reset(),s.reset(),o.reset()}return{buffers:{color:r,depth:s,stencil:o},enable:Z,disable:me,bindFramebuffer:Ae,drawBuffers:we,useProgram:We,setBlending:ct,setMaterial:Ne,setFlipSided:Ie,setCullFace:be,setLineWidth:at,setPolygonOffset:ue,setScissorTest:Re,activeTexture:lt,bindTexture:dt,unbindTexture:I,compressedTexImage2D:_,compressedTexImage3D:O,texImage2D:_e,texImage3D:te,updateUBOMapping:Se,uniformBlockBinding:ce,texStorage2D:ae,texStorage3D:xe,texSubImage2D:q,texSubImage3D:$,compressedTexSubImage2D:j,compressedTexSubImage3D:fe,scissor:he,viewport:Pe,reset:Oe}}function Qb(i,e,t,n,a,r,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ge,h=new WeakMap,d,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(I,_){return p?new OffscreenCanvas(I,_):Ya("canvas")}function x(I,_,O){let q=1,$=dt(I);if(($.width>O||$.height>O)&&(q=O/Math.max($.width,$.height)),q<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let j=Math.floor(q*$.width),fe=Math.floor(q*$.height);d===void 0&&(d=b(j,fe));let ae=_?b(j,fe):d;return ae.width=j,ae.height=fe,ae.getContext("2d").drawImage(I,0,0,j,fe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+j+"x"+fe+")."),ae}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),I;return I}function m(I){return I.generateMipmaps}function u(I){i.generateMipmap(I)}function g(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(I,_,O,q,$=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let j=_;if(_===i.RED&&(O===i.FLOAT&&(j=i.R32F),O===i.HALF_FLOAT&&(j=i.R16F),O===i.UNSIGNED_BYTE&&(j=i.R8)),_===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(j=i.R8UI),O===i.UNSIGNED_SHORT&&(j=i.R16UI),O===i.UNSIGNED_INT&&(j=i.R32UI),O===i.BYTE&&(j=i.R8I),O===i.SHORT&&(j=i.R16I),O===i.INT&&(j=i.R32I)),_===i.RG&&(O===i.FLOAT&&(j=i.RG32F),O===i.HALF_FLOAT&&(j=i.RG16F),O===i.UNSIGNED_BYTE&&(j=i.RG8)),_===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(j=i.RG8UI),O===i.UNSIGNED_SHORT&&(j=i.RG16UI),O===i.UNSIGNED_INT&&(j=i.RG32UI),O===i.BYTE&&(j=i.RG8I),O===i.SHORT&&(j=i.RG16I),O===i.INT&&(j=i.RG32I)),_===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(j=i.RGB8UI),O===i.UNSIGNED_SHORT&&(j=i.RGB16UI),O===i.UNSIGNED_INT&&(j=i.RGB32UI),O===i.BYTE&&(j=i.RGB8I),O===i.SHORT&&(j=i.RGB16I),O===i.INT&&(j=i.RGB32I)),_===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),O===i.UNSIGNED_INT&&(j=i.RGBA32UI),O===i.BYTE&&(j=i.RGBA8I),O===i.SHORT&&(j=i.RGBA16I),O===i.INT&&(j=i.RGBA32I)),_===i.RGB&&(O===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),_===i.RGBA){let fe=$?Xa:Ye.getTransfer(q);O===i.FLOAT&&(j=i.RGBA32F),O===i.HALF_FLOAT&&(j=i.RGBA16F),O===i.UNSIGNED_BYTE&&(j=fe===tt?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function y(I,_){let O;return I?_===null||_===bi||_===Sa?O=i.DEPTH24_STENCIL8:_===Cn?O=i.DEPTH32F_STENCIL8:_===Ma&&(O=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===bi||_===Sa?O=i.DEPTH_COMPONENT24:_===Cn?O=i.DEPTH_COMPONENT32F:_===Ma&&(O=i.DEPTH_COMPONENT16),O}function T(I,_){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==qt&&I.minFilter!==Yt?Math.log2(Math.max(_.width,_.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?_.mipmaps.length:1}function E(I){let _=I.target;_.removeEventListener("dispose",E),R(_),_.isVideoTexture&&h.delete(_)}function A(I){let _=I.target;_.removeEventListener("dispose",A),M(_)}function R(I){let _=n.get(I);if(_.__webglInit===void 0)return;let O=I.source,q=f.get(O);if(q){let $=q[_.__cacheKey];$.usedTimes--,$.usedTimes===0&&w(I),Object.keys(q).length===0&&f.delete(O)}n.remove(I)}function w(I){let _=n.get(I);i.deleteTexture(_.__webglTexture);let O=I.source,q=f.get(O);delete q[_.__cacheKey],s.memory.textures--}function M(I){let _=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(_.__webglFramebuffer[q]))for(let $=0;$<_.__webglFramebuffer[q].length;$++)i.deleteFramebuffer(_.__webglFramebuffer[q][$]);else i.deleteFramebuffer(_.__webglFramebuffer[q]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[q])}else{if(Array.isArray(_.__webglFramebuffer))for(let q=0;q<_.__webglFramebuffer.length;q++)i.deleteFramebuffer(_.__webglFramebuffer[q]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let q=0;q<_.__webglColorRenderbuffer.length;q++)_.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[q]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let O=I.textures;for(let q=0,$=O.length;q<$;q++){let j=n.get(O[q]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),s.memory.textures--),n.remove(O[q])}n.remove(I)}let C=0;function P(){C=0}function L(){let I=C;return I>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+a.maxTextures),C+=1,I}function z(I){let _=[];return _.push(I.wrapS),_.push(I.wrapT),_.push(I.wrapR||0),_.push(I.magFilter),_.push(I.minFilter),_.push(I.anisotropy),_.push(I.internalFormat),_.push(I.format),_.push(I.type),_.push(I.generateMipmaps),_.push(I.premultiplyAlpha),_.push(I.flipY),_.push(I.unpackAlignment),_.push(I.colorSpace),_.join()}function D(I,_){let O=n.get(I);if(I.isVideoTexture&&Re(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&O.__version!==I.version){let q=I.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(O,I,_);return}}else I.isExternalTexture&&(O.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+_)}function H(I,_){let O=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&O.__version!==I.version){X(O,I,_);return}t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+_)}function Y(I,_){let O=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&O.__version!==I.version){X(O,I,_);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+_)}function V(I,_){let O=n.get(I);if(I.version>0&&O.__version!==I.version){Z(O,I,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+_)}let K={[as]:i.REPEAT,[li]:i.CLAMP_TO_EDGE,[rs]:i.MIRRORED_REPEAT},ie={[qt]:i.NEAREST,[od]:i.NEAREST_MIPMAP_NEAREST,[ur]:i.NEAREST_MIPMAP_LINEAR,[Yt]:i.LINEAR,[Ls]:i.LINEAR_MIPMAP_NEAREST,[In]:i.LINEAR_MIPMAP_LINEAR},de={[dd]:i.NEVER,[bd]:i.ALWAYS,[ud]:i.LESS,[Jc]:i.LEQUAL,[fd]:i.EQUAL,[gd]:i.GEQUAL,[pd]:i.GREATER,[md]:i.NOTEQUAL};function Me(I,_){if(_.type===Cn&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===Yt||_.magFilter===Ls||_.magFilter===ur||_.magFilter===In||_.minFilter===Yt||_.minFilter===Ls||_.minFilter===ur||_.minFilter===In)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,K[_.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,K[_.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,K[_.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,ie[_.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,ie[_.minFilter]),_.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,de[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===qt||_.minFilter!==ur&&_.minFilter!==In||_.type===Cn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,a.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function Le(I,_){let O=!1;I.__webglInit===void 0&&(I.__webglInit=!0,_.addEventListener("dispose",E));let q=_.source,$=f.get(q);$===void 0&&($={},f.set(q,$));let j=z(_);if(j!==I.__cacheKey){$[j]===void 0&&($[j]={texture:i.createTexture(),usedTimes:0},s.memory.textures++,O=!0),$[j].usedTimes++;let fe=$[I.__cacheKey];fe!==void 0&&($[I.__cacheKey].usedTimes--,fe.usedTimes===0&&w(_)),I.__cacheKey=j,I.__webglTexture=$[j].texture}return O}function Ve(I,_,O){return Math.floor(Math.floor(I/O)/_)}function ze(I,_,O,q){let j=I.updateRanges;if(j.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,O,q,_.data);else{j.sort((te,he)=>te.start-he.start);let fe=0;for(let te=1;te<j.length;te++){let he=j[fe],Pe=j[te],Se=he.start+he.count,ce=Ve(Pe.start,_.width,4),Oe=Ve(he.start,_.width,4);Pe.start<=Se+1&&ce===Oe&&Ve(Pe.start+Pe.count-1,_.width,4)===ce?he.count=Math.max(he.count,Pe.start+Pe.count-he.start):(++fe,j[fe]=Pe)}j.length=fe+1;let ae=i.getParameter(i.UNPACK_ROW_LENGTH),xe=i.getParameter(i.UNPACK_SKIP_PIXELS),_e=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let te=0,he=j.length;te<he;te++){let Pe=j[te],Se=Math.floor(Pe.start/4),ce=Math.ceil(Pe.count/4),Oe=Se%_.width,N=Math.floor(Se/_.width),ne=ce,re=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Oe),i.pixelStorei(i.UNPACK_SKIP_ROWS,N),t.texSubImage2D(i.TEXTURE_2D,0,Oe,N,ne,re,O,q,_.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ae),i.pixelStorei(i.UNPACK_SKIP_PIXELS,xe),i.pixelStorei(i.UNPACK_SKIP_ROWS,_e)}}function X(I,_,O){let q=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(q=i.TEXTURE_3D);let $=Le(I,_),j=_.source;t.bindTexture(q,I.__webglTexture,i.TEXTURE0+O);let fe=n.get(j);if(j.version!==fe.__version||$===!0){t.activeTexture(i.TEXTURE0+O);let ae=Ye.getPrimaries(Ye.workingColorSpace),xe=_.colorSpace===Kn?null:Ye.getPrimaries(_.colorSpace),_e=_.colorSpace===Kn||ae===xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let te=x(_.image,!1,a.maxTextureSize);te=lt(_,te);let he=r.convert(_.format,_.colorSpace),Pe=r.convert(_.type),Se=v(_.internalFormat,he,Pe,_.colorSpace,_.isVideoTexture);Me(q,_);let ce,Oe=_.mipmaps,N=_.isVideoTexture!==!0,ne=fe.__version===void 0||$===!0,re=j.dataReady,ge=T(_,te);if(_.isDepthTexture)Se=y(_.format===Ea,_.type),ne&&(N?t.texStorage2D(i.TEXTURE_2D,1,Se,te.width,te.height):t.texImage2D(i.TEXTURE_2D,0,Se,te.width,te.height,0,he,Pe,null));else if(_.isDataTexture)if(Oe.length>0){N&&ne&&t.texStorage2D(i.TEXTURE_2D,ge,Se,Oe[0].width,Oe[0].height);for(let Q=0,J=Oe.length;Q<J;Q++)ce=Oe[Q],N?re&&t.texSubImage2D(i.TEXTURE_2D,Q,0,0,ce.width,ce.height,he,Pe,ce.data):t.texImage2D(i.TEXTURE_2D,Q,Se,ce.width,ce.height,0,he,Pe,ce.data);_.generateMipmaps=!1}else N?(ne&&t.texStorage2D(i.TEXTURE_2D,ge,Se,te.width,te.height),re&&ze(_,te,he,Pe)):t.texImage2D(i.TEXTURE_2D,0,Se,te.width,te.height,0,he,Pe,te.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){N&&ne&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ge,Se,Oe[0].width,Oe[0].height,te.depth);for(let Q=0,J=Oe.length;Q<J;Q++)if(ce=Oe[Q],_.format!==ln)if(he!==null)if(N){if(re)if(_.layerUpdates.size>0){let ve=tl(ce.width,ce.height,_.format,_.type);for(let ke of _.layerUpdates){let ht=ce.data.subarray(ke*ve/ce.data.BYTES_PER_ELEMENT,(ke+1)*ve/ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,ke,ce.width,ce.height,1,he,ht)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,ce.width,ce.height,te.depth,he,ce.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Q,Se,ce.width,ce.height,te.depth,0,ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?re&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,ce.width,ce.height,te.depth,he,Pe,ce.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Q,Se,ce.width,ce.height,te.depth,0,he,Pe,ce.data)}else{N&&ne&&t.texStorage2D(i.TEXTURE_2D,ge,Se,Oe[0].width,Oe[0].height);for(let Q=0,J=Oe.length;Q<J;Q++)ce=Oe[Q],_.format!==ln?he!==null?N?re&&t.compressedTexSubImage2D(i.TEXTURE_2D,Q,0,0,ce.width,ce.height,he,ce.data):t.compressedTexImage2D(i.TEXTURE_2D,Q,Se,ce.width,ce.height,0,ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?re&&t.texSubImage2D(i.TEXTURE_2D,Q,0,0,ce.width,ce.height,he,Pe,ce.data):t.texImage2D(i.TEXTURE_2D,Q,Se,ce.width,ce.height,0,he,Pe,ce.data)}else if(_.isDataArrayTexture)if(N){if(ne&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ge,Se,te.width,te.height,te.depth),re)if(_.layerUpdates.size>0){let Q=tl(te.width,te.height,_.format,_.type);for(let J of _.layerUpdates){let ve=te.data.subarray(J*Q/te.data.BYTES_PER_ELEMENT,(J+1)*Q/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,te.width,te.height,1,he,Pe,ve)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,he,Pe,te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Se,te.width,te.height,te.depth,0,he,Pe,te.data);else if(_.isData3DTexture)N?(ne&&t.texStorage3D(i.TEXTURE_3D,ge,Se,te.width,te.height,te.depth),re&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,he,Pe,te.data)):t.texImage3D(i.TEXTURE_3D,0,Se,te.width,te.height,te.depth,0,he,Pe,te.data);else if(_.isFramebufferTexture){if(ne)if(N)t.texStorage2D(i.TEXTURE_2D,ge,Se,te.width,te.height);else{let Q=te.width,J=te.height;for(let ve=0;ve<ge;ve++)t.texImage2D(i.TEXTURE_2D,ve,Se,Q,J,0,he,Pe,null),Q>>=1,J>>=1}}else if(Oe.length>0){if(N&&ne){let Q=dt(Oe[0]);t.texStorage2D(i.TEXTURE_2D,ge,Se,Q.width,Q.height)}for(let Q=0,J=Oe.length;Q<J;Q++)ce=Oe[Q],N?re&&t.texSubImage2D(i.TEXTURE_2D,Q,0,0,he,Pe,ce):t.texImage2D(i.TEXTURE_2D,Q,Se,he,Pe,ce);_.generateMipmaps=!1}else if(N){if(ne){let Q=dt(te);t.texStorage2D(i.TEXTURE_2D,ge,Se,Q.width,Q.height)}re&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,he,Pe,te)}else t.texImage2D(i.TEXTURE_2D,0,Se,he,Pe,te);m(_)&&u(q),fe.__version=j.version,_.onUpdate&&_.onUpdate(_)}I.__version=_.version}function Z(I,_,O){if(_.image.length!==6)return;let q=Le(I,_),$=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+O);let j=n.get($);if($.version!==j.__version||q===!0){t.activeTexture(i.TEXTURE0+O);let fe=Ye.getPrimaries(Ye.workingColorSpace),ae=_.colorSpace===Kn?null:Ye.getPrimaries(_.colorSpace),xe=_.colorSpace===Kn||fe===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let _e=_.isCompressedTexture||_.image[0].isCompressedTexture,te=_.image[0]&&_.image[0].isDataTexture,he=[];for(let J=0;J<6;J++)!_e&&!te?he[J]=x(_.image[J],!0,a.maxCubemapSize):he[J]=te?_.image[J].image:_.image[J],he[J]=lt(_,he[J]);let Pe=he[0],Se=r.convert(_.format,_.colorSpace),ce=r.convert(_.type),Oe=v(_.internalFormat,Se,ce,_.colorSpace),N=_.isVideoTexture!==!0,ne=j.__version===void 0||q===!0,re=$.dataReady,ge=T(_,Pe);Me(i.TEXTURE_CUBE_MAP,_);let Q;if(_e){N&&ne&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ge,Oe,Pe.width,Pe.height);for(let J=0;J<6;J++){Q=he[J].mipmaps;for(let ve=0;ve<Q.length;ve++){let ke=Q[ve];_.format!==ln?Se!==null?N?re&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ve,0,0,ke.width,ke.height,Se,ke.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ve,Oe,ke.width,ke.height,0,ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ve,0,0,ke.width,ke.height,Se,ce,ke.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ve,Oe,ke.width,ke.height,0,Se,ce,ke.data)}}}else{if(Q=_.mipmaps,N&&ne){Q.length>0&&ge++;let J=dt(he[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ge,Oe,J.width,J.height)}for(let J=0;J<6;J++)if(te){N?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,he[J].width,he[J].height,Se,ce,he[J].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Oe,he[J].width,he[J].height,0,Se,ce,he[J].data);for(let ve=0;ve<Q.length;ve++){let ht=Q[ve].image[J].image;N?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ve+1,0,0,ht.width,ht.height,Se,ce,ht.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ve+1,Oe,ht.width,ht.height,0,Se,ce,ht.data)}}else{N?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Se,ce,he[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Oe,Se,ce,he[J]);for(let ve=0;ve<Q.length;ve++){let ke=Q[ve];N?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ve+1,0,0,Se,ce,ke.image[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ve+1,Oe,Se,ce,ke.image[J])}}}m(_)&&u(i.TEXTURE_CUBE_MAP),j.__version=$.version,_.onUpdate&&_.onUpdate(_)}I.__version=_.version}function me(I,_,O,q,$,j){let fe=r.convert(O.format,O.colorSpace),ae=r.convert(O.type),xe=v(O.internalFormat,fe,ae,O.colorSpace),_e=n.get(_),te=n.get(O);if(te.__renderTarget=_,!_e.__hasExternalTextures){let he=Math.max(1,_.width>>j),Pe=Math.max(1,_.height>>j);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?t.texImage3D($,j,xe,he,Pe,_.depth,0,fe,ae,null):t.texImage2D($,j,xe,he,Pe,0,fe,ae,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),ue(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,$,te.__webglTexture,0,at(_)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,$,te.__webglTexture,j),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ae(I,_,O){if(i.bindRenderbuffer(i.RENDERBUFFER,I),_.depthBuffer){let q=_.depthTexture,$=q&&q.isDepthTexture?q.type:null,j=y(_.stencilBuffer,$),fe=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=at(_);ue(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae,j,_.width,_.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,j,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,j,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,I)}else{let q=_.textures;for(let $=0;$<q.length;$++){let j=q[$],fe=r.convert(j.format,j.colorSpace),ae=r.convert(j.type),xe=v(j.internalFormat,fe,ae,j.colorSpace),_e=at(_);O&&ue(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e,xe,_.width,_.height):ue(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e,xe,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,xe,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function we(I,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=n.get(_.depthTexture);q.__renderTarget=_,(!q.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),D(_.depthTexture,0);let $=q.__webglTexture,j=at(_);if(_.depthTexture.format===ua)ue(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,$,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,$,0);else if(_.depthTexture.format===Ea)ue(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,$,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function We(I){let _=n.get(I),O=I.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==I.depthTexture){let q=I.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),q){let $=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,q.removeEventListener("dispose",$)};q.addEventListener("dispose",$),_.__depthDisposeCallback=$}_.__boundDepthTexture=q}if(I.depthTexture&&!_.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");let q=I.texture.mipmaps;q&&q.length>0?we(_.__webglFramebuffer[0],I):we(_.__webglFramebuffer,I)}else if(O){_.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[q]),_.__webglDepthbuffer[q]===void 0)_.__webglDepthbuffer[q]=i.createRenderbuffer(),Ae(_.__webglDepthbuffer[q],I,!1);else{let $=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=_.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,j)}}else{let q=I.texture.mipmaps;if(q&&q.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),Ae(_.__webglDepthbuffer,I,!1);else{let $=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,j)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function At(I,_,O){let q=n.get(I);_!==void 0&&me(q.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&We(I)}function U(I){let _=I.texture,O=n.get(I),q=n.get(_);I.addEventListener("dispose",A);let $=I.textures,j=I.isWebGLCubeRenderTarget===!0,fe=$.length>1;if(fe||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=_.version,s.memory.textures++),j){O.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(_.mipmaps&&_.mipmaps.length>0){O.__webglFramebuffer[ae]=[];for(let xe=0;xe<_.mipmaps.length;xe++)O.__webglFramebuffer[ae][xe]=i.createFramebuffer()}else O.__webglFramebuffer[ae]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){O.__webglFramebuffer=[];for(let ae=0;ae<_.mipmaps.length;ae++)O.__webglFramebuffer[ae]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(fe)for(let ae=0,xe=$.length;ae<xe;ae++){let _e=n.get($[ae]);_e.__webglTexture===void 0&&(_e.__webglTexture=i.createTexture(),s.memory.textures++)}if(I.samples>0&&ue(I)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ae=0;ae<$.length;ae++){let xe=$[ae];O.__webglColorRenderbuffer[ae]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[ae]);let _e=r.convert(xe.format,xe.colorSpace),te=r.convert(xe.type),he=v(xe.internalFormat,_e,te,xe.colorSpace,I.isXRRenderTarget===!0),Pe=at(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe,he,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,O.__webglColorRenderbuffer[ae])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),Ae(O.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),Me(i.TEXTURE_CUBE_MAP,_);for(let ae=0;ae<6;ae++)if(_.mipmaps&&_.mipmaps.length>0)for(let xe=0;xe<_.mipmaps.length;xe++)me(O.__webglFramebuffer[ae][xe],I,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,xe);else me(O.__webglFramebuffer[ae],I,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);m(_)&&u(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(fe){for(let ae=0,xe=$.length;ae<xe;ae++){let _e=$[ae],te=n.get(_e),he=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(he=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,te.__webglTexture),Me(he,_e),me(O.__webglFramebuffer,I,_e,i.COLOR_ATTACHMENT0+ae,he,0),m(_e)&&u(he)}t.unbindTexture()}else{let ae=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ae=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,q.__webglTexture),Me(ae,_),_.mipmaps&&_.mipmaps.length>0)for(let xe=0;xe<_.mipmaps.length;xe++)me(O.__webglFramebuffer[xe],I,_,i.COLOR_ATTACHMENT0,ae,xe);else me(O.__webglFramebuffer,I,_,i.COLOR_ATTACHMENT0,ae,0);m(_)&&u(ae),t.unbindTexture()}I.depthBuffer&&We(I)}function ct(I){let _=I.textures;for(let O=0,q=_.length;O<q;O++){let $=_[O];if(m($)){let j=g(I),fe=n.get($).__webglTexture;t.bindTexture(j,fe),u(j),t.unbindTexture()}}}let Ne=[],Ie=[];function be(I){if(I.samples>0){if(ue(I)===!1){let _=I.textures,O=I.width,q=I.height,$=i.COLOR_BUFFER_BIT,j=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=n.get(I),ae=_.length>1;if(ae)for(let _e=0;_e<_.length;_e++)t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer);let xe=I.texture.mipmaps;xe&&xe.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let _e=0;_e<_.length;_e++){if(I.resolveDepthBuffer&&(I.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),ae){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,fe.__webglColorRenderbuffer[_e]);let te=n.get(_[_e]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,te,0)}i.blitFramebuffer(0,0,O,q,0,0,O,q,$,i.NEAREST),c===!0&&(Ne.length=0,Ie.length=0,Ne.push(i.COLOR_ATTACHMENT0+_e),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Ne.push(j),Ie.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ie)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ne))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ae)for(let _e=0;_e<_.length;_e++){t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,fe.__webglColorRenderbuffer[_e]);let te=n.get(_[_e]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,te,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let _=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function at(I){return Math.min(a.maxSamples,I.samples)}function ue(I){let _=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Re(I){let _=s.render.frame;h.get(I)!==_&&(h.set(I,_),I.update())}function lt(I,_){let O=I.colorSpace,q=I.format,$=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||O!==Ni&&O!==Kn&&(Ye.getTransfer(O)===tt?(q!==ln||$!==xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),_}function dt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=P,this.setTexture2D=D,this.setTexture2DArray=H,this.setTexture3D=Y,this.setTextureCube=V,this.rebindTextures=At,this.setupRenderTarget=U,this.updateRenderTargetMipmap=ct,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=We,this.setupFrameBufferTexture=me,this.useMultisampledRTT=ue}function e0(i,e){function t(n,a=Kn){let r,s=Ye.getTransfer(a);if(n===xn)return i.UNSIGNED_BYTE;if(n===Fs)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Os)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Vc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Gc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===zc)return i.BYTE;if(n===Hc)return i.SHORT;if(n===Ma)return i.UNSIGNED_SHORT;if(n===ks)return i.INT;if(n===bi)return i.UNSIGNED_INT;if(n===Cn)return i.FLOAT;if(n===wa)return i.HALF_FLOAT;if(n===Wc)return i.ALPHA;if(n===jc)return i.RGB;if(n===ln)return i.RGBA;if(n===ua)return i.DEPTH_COMPONENT;if(n===Ea)return i.DEPTH_STENCIL;if(n===Xc)return i.RED;if(n===Bs)return i.RED_INTEGER;if(n===qc)return i.RG;if(n===zs)return i.RG_INTEGER;if(n===Hs)return i.RGBA_INTEGER;if(n===fr||n===pr||n===mr||n===gr)if(s===tt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===fr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===fr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===pr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===mr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===gr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vs||n===Gs||n===Ws||n===js)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Vs)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Gs)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ws)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===js)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xs||n===qs||n===Ys)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Xs||n===qs)return s===tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ys)return s===tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Js||n===Zs||n===$s||n===Ks||n===Qs||n===eo||n===to||n===no||n===io||n===ao||n===ro||n===so||n===oo||n===co)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Js)return s===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Zs)return s===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$s)return s===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ks)return s===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qs)return s===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===eo)return s===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===to)return s===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===no)return s===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===io)return s===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ao)return s===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ro)return s===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===so)return s===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===oo)return s===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===co)return s===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===lo||n===ho||n===uo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===lo)return s===tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ho)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===uo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fo||n===po||n===mo||n===go)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===fo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===po)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===mo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===go)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Sa?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var t0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,n0=`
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

}`,pl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ar(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new yn({vertexShader:t0,fragmentShader:n0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new St(new Jn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ml=class extends Xn{constructor(e,t){super();let n=this,a=null,r=1,s=null,o="local-floor",c=1,l=null,h=null,d=null,f=null,p=null,b=null,x=typeof XRWebGLBinding<"u",m=new pl,u={},g=t.getContextAttributes(),v=null,y=null,T=[],E=[],A=new Ge,R=null,w=new Nt;w.viewport=new bt;let M=new Nt;M.viewport=new bt;let C=[w,M],P=new Ss,L=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let Z=T[X];return Z===void 0&&(Z=new ba,T[X]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(X){let Z=T[X];return Z===void 0&&(Z=new ba,T[X]=Z),Z.getGripSpace()},this.getHand=function(X){let Z=T[X];return Z===void 0&&(Z=new ba,T[X]=Z),Z.getHandSpace()};function D(X){let Z=E.indexOf(X.inputSource);if(Z===-1)return;let me=T[Z];me!==void 0&&(me.update(X.inputSource,X.frame,l||s),me.dispatchEvent({type:X.type,data:X.inputSource}))}function H(){a.removeEventListener("select",D),a.removeEventListener("selectstart",D),a.removeEventListener("selectend",D),a.removeEventListener("squeeze",D),a.removeEventListener("squeezestart",D),a.removeEventListener("squeezeend",D),a.removeEventListener("end",H),a.removeEventListener("inputsourceschange",Y);for(let X=0;X<T.length;X++){let Z=E[X];Z!==null&&(E[X]=null,T[X].disconnect(Z))}L=null,z=null,m.reset();for(let X in u)delete u[X];e.setRenderTarget(v),p=null,f=null,d=null,a=null,y=null,ze.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(a,t)),d},this.getFrame=function(){return b},this.getSession=function(){return a},this.setSession=async function(X){if(a=X,a!==null){if(v=e.getRenderTarget(),a.addEventListener("select",D),a.addEventListener("selectstart",D),a.addEventListener("selectend",D),a.addEventListener("squeeze",D),a.addEventListener("squeezestart",D),a.addEventListener("squeezeend",D),a.addEventListener("end",H),a.addEventListener("inputsourceschange",Y),g.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,Ae=null,we=null;g.depth&&(we=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=g.stencil?Ea:ua,Ae=g.stencil?Sa:bi);let We={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(We),a.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new En(f.textureWidth,f.textureHeight,{format:ln,type:xn,depthTexture:new ir(f.textureWidth,f.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let me={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(a,t,me),a.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new En(p.framebufferWidth,p.framebufferHeight,{format:ln,type:xn,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,s=await a.requestReferenceSpace(o),ze.setContext(a),ze.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Y(X){for(let Z=0;Z<X.removed.length;Z++){let me=X.removed[Z],Ae=E.indexOf(me);Ae>=0&&(E[Ae]=null,T[Ae].disconnect(me))}for(let Z=0;Z<X.added.length;Z++){let me=X.added[Z],Ae=E.indexOf(me);if(Ae===-1){for(let We=0;We<T.length;We++)if(We>=E.length){E.push(me),Ae=We;break}else if(E[We]===null){E[We]=me,Ae=We;break}if(Ae===-1)break}let we=T[Ae];we&&we.connect(me)}}let V=new B,K=new B;function ie(X,Z,me){V.setFromMatrixPosition(Z.matrixWorld),K.setFromMatrixPosition(me.matrixWorld);let Ae=V.distanceTo(K),we=Z.projectionMatrix.elements,We=me.projectionMatrix.elements,At=we[14]/(we[10]-1),U=we[14]/(we[10]+1),ct=(we[9]+1)/we[5],Ne=(we[9]-1)/we[5],Ie=(we[8]-1)/we[0],be=(We[8]+1)/We[0],at=At*Ie,ue=At*be,Re=Ae/(-Ie+be),lt=Re*-Ie;if(Z.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(lt),X.translateZ(Re),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),we[10]===-1)X.projectionMatrix.copy(Z.projectionMatrix),X.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{let dt=At+Re,I=U+Re,_=at-lt,O=ue+(Ae-lt),q=ct*U/I*dt,$=Ne*U/I*dt;X.projectionMatrix.makePerspective(_,O,q,$,dt,I),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function de(X,Z){Z===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(Z.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(a===null)return;let Z=X.near,me=X.far;m.texture!==null&&(m.depthNear>0&&(Z=m.depthNear),m.depthFar>0&&(me=m.depthFar)),P.near=M.near=w.near=Z,P.far=M.far=w.far=me,(L!==P.near||z!==P.far)&&(a.updateRenderState({depthNear:P.near,depthFar:P.far}),L=P.near,z=P.far),P.layers.mask=X.layers.mask|6,w.layers.mask=P.layers.mask&3,M.layers.mask=P.layers.mask&5;let Ae=X.parent,we=P.cameras;de(P,Ae);for(let We=0;We<we.length;We++)de(we[We],Ae);we.length===2?ie(P,w,M):P.projectionMatrix.copy(w.projectionMatrix),Me(X,P,Ae)};function Me(X,Z,me){me===null?X.matrix.copy(Z.matrixWorld):(X.matrix.copy(me.matrixWorld),X.matrix.invert(),X.matrix.multiply(Z.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(Z.projectionMatrix),X.projectionMatrixInverse.copy(Z.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=os*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(X){c=X,f!==null&&(f.fixedFoveation=X),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(X){return u[X]};let Le=null;function Ve(X,Z){if(h=Z.getViewerPose(l||s),b=Z,h!==null){let me=h.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let Ae=!1;me.length!==P.cameras.length&&(P.cameras.length=0,Ae=!0);for(let U=0;U<me.length;U++){let ct=me[U],Ne=null;if(p!==null)Ne=p.getViewport(ct);else{let be=d.getViewSubImage(f,ct);Ne=be.viewport,U===0&&(e.setRenderTargetTextures(y,be.colorTexture,be.depthStencilTexture),e.setRenderTarget(y))}let Ie=C[U];Ie===void 0&&(Ie=new Nt,Ie.layers.enable(U),Ie.viewport=new bt,C[U]=Ie),Ie.matrix.fromArray(ct.transform.matrix),Ie.matrix.decompose(Ie.position,Ie.quaternion,Ie.scale),Ie.projectionMatrix.fromArray(ct.projectionMatrix),Ie.projectionMatrixInverse.copy(Ie.projectionMatrix).invert(),Ie.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),U===0&&(P.matrix.copy(Ie.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Ae===!0&&P.cameras.push(Ie)}let we=a.enabledFeatures;if(we&&we.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let U=d.getDepthInformation(me[0]);U&&U.isValid&&U.texture&&m.init(U,a.renderState)}if(we&&we.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let U=0;U<me.length;U++){let ct=me[U].camera;if(ct){let Ne=u[ct];Ne||(Ne=new ar,u[ct]=Ne);let Ie=d.getCameraImage(ct);Ne.sourceTexture=Ie}}}}for(let me=0;me<T.length;me++){let Ae=E[me],we=T[me];Ae!==null&&we!==void 0&&we.update(Ae,Z,l||s)}Le&&Le(X,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),b=null}let ze=new Xd;ze.setAnimationLoop(Ve),this.setAnimationLoop=function(X){Le=X},this.dispose=function(){}}},Bi=new bn,i0=new nt;function a0(i,e){function t(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function n(m,u){u.color.getRGB(m.fogColor.value,Kc(i)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function a(m,u,g,v,y){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(m,u):u.isMeshToonMaterial?(r(m,u),d(m,u)):u.isMeshPhongMaterial?(r(m,u),h(m,u)):u.isMeshStandardMaterial?(r(m,u),f(m,u),u.isMeshPhysicalMaterial&&p(m,u,y)):u.isMeshMatcapMaterial?(r(m,u),b(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),x(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(s(m,u),u.isLineDashedMaterial&&o(m,u)):u.isPointsMaterial?c(m,u,g,v):u.isSpriteMaterial?l(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,t(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===Vt&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,t(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===Vt&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,t(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,t(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);let g=e.get(u),v=g.envMap,y=g.envMapRotation;v&&(m.envMap.value=v,Bi.copy(y),Bi.x*=-1,Bi.y*=-1,Bi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Bi.y*=-1,Bi.z*=-1),m.envMapRotation.value.setFromMatrix4(i0.makeRotationFromEuler(Bi)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,m.aoMapTransform))}function s(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform))}function o(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function c(m,u,g,v){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*g,m.scale.value=v*.5,u.map&&(m.map.value=u.map,t(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function l(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function d(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function f(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function p(m,u,g){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Vt&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=g.texture,m.transmissionSamplerSize.value.set(g.width,g.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,m.specularIntensityMapTransform))}function b(m,u){u.matcap&&(m.matcap.value=u.matcap)}function x(m,u){let g=e.get(u).light;m.referencePosition.value.setFromMatrixPosition(g.matrixWorld),m.nearDistance.value=g.shadow.camera.near,m.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:a}}function r0(i,e,t,n){let a={},r={},s=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(g,v){let y=v.program;n.uniformBlockBinding(g,y)}function l(g,v){let y=a[g.id];y===void 0&&(b(g),y=h(g),a[g.id]=y,g.addEventListener("dispose",m));let T=v.program;n.updateUBOMapping(g,T);let E=e.render.frame;r[g.id]!==E&&(f(g),r[g.id]=E)}function h(g){let v=d();g.__bindingPointIndex=v;let y=i.createBuffer(),T=g.__size,E=g.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,T,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,y),y}function d(){for(let g=0;g<o;g++)if(s.indexOf(g)===-1)return s.push(g),g;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(g){let v=a[g.id],y=g.uniforms,T=g.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let E=0,A=y.length;E<A;E++){let R=Array.isArray(y[E])?y[E]:[y[E]];for(let w=0,M=R.length;w<M;w++){let C=R[w];if(p(C,E,w,T)===!0){let P=C.__offset,L=Array.isArray(C.value)?C.value:[C.value],z=0;for(let D=0;D<L.length;D++){let H=L[D],Y=x(H);typeof H=="number"||typeof H=="boolean"?(C.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,P+z,C.__data)):H.isMatrix3?(C.__data[0]=H.elements[0],C.__data[1]=H.elements[1],C.__data[2]=H.elements[2],C.__data[3]=0,C.__data[4]=H.elements[3],C.__data[5]=H.elements[4],C.__data[6]=H.elements[5],C.__data[7]=0,C.__data[8]=H.elements[6],C.__data[9]=H.elements[7],C.__data[10]=H.elements[8],C.__data[11]=0):(H.toArray(C.__data,z),z+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(g,v,y,T){let E=g.value,A=v+"_"+y;if(T[A]===void 0)return typeof E=="number"||typeof E=="boolean"?T[A]=E:T[A]=E.clone(),!0;{let R=T[A];if(typeof E=="number"||typeof E=="boolean"){if(R!==E)return T[A]=E,!0}else if(R.equals(E)===!1)return R.copy(E),!0}return!1}function b(g){let v=g.uniforms,y=0,T=16;for(let A=0,R=v.length;A<R;A++){let w=Array.isArray(v[A])?v[A]:[v[A]];for(let M=0,C=w.length;M<C;M++){let P=w[M],L=Array.isArray(P.value)?P.value:[P.value];for(let z=0,D=L.length;z<D;z++){let H=L[z],Y=x(H),V=y%T,K=V%Y.boundary,ie=V+K;y+=K,ie!==0&&T-ie<Y.storage&&(y+=T-ie),P.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=y,y+=Y.storage}}}let E=y%T;return E>0&&(y+=T-E),g.__size=y,g.__cache={},this}function x(g){let v={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(v.boundary=4,v.storage=4):g.isVector2?(v.boundary=8,v.storage=8):g.isVector3||g.isColor?(v.boundary=16,v.storage=12):g.isVector4?(v.boundary=16,v.storage=16):g.isMatrix3?(v.boundary=48,v.storage=48):g.isMatrix4?(v.boundary=64,v.storage=64):g.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",g),v}function m(g){let v=g.target;v.removeEventListener("dispose",m);let y=s.indexOf(v.__bindingPointIndex);s.splice(y,1),i.deleteBuffer(a[v.id]),delete a[v.id],delete r[v.id]}function u(){for(let g in a)i.deleteBuffer(a[g]);s=[],a={},r={}}return{bind:c,update:l,dispose:u}}var _o=class{constructor(e={}){let{canvas:t=yd(),context:n=null,depth:a=!0,stencil:r=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=s;let b=new Uint32Array(4),x=new Int32Array(4),m=null,u=null,g=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,T=!1;this._outputColorSpace=Ct;let E=0,A=0,R=null,w=-1,M=null,C=new bt,P=new bt,L=null,z=new He(0),D=0,H=t.width,Y=t.height,V=1,K=null,ie=null,de=new bt(0,0,H,Y),Me=new bt(0,0,H,Y),Le=!1,Ve=new xa,ze=!1,X=!1,Z=new nt,me=new B,Ae=new bt,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},We=!1;function At(){return R===null?V:1}let U=n;function ct(S,k){return t.getContext(S,k)}try{let S={alpha:!0,depth:a,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",re,!1),t.addEventListener("webglcontextrestored",ge,!1),t.addEventListener("webglcontextcreationerror",Q,!1),U===null){let k="webgl2";if(U=ct(k,S),U===null)throw ct(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Ne,Ie,be,at,ue,Re,lt,dt,I,_,O,q,$,j,fe,ae,xe,_e,te,he,Pe,Se,ce,Oe;function N(){Ne=new wg(U),Ne.init(),Se=new e0(U,Ne),Ie=new gg(U,Ne,e,Se),be=new Kb(U,Ne),Ie.reversedDepthBuffer&&f&&be.buffers.depth.setReversed(!0),at=new Tg(U),ue=new Bb,Re=new Qb(U,Ne,be,ue,Ie,Se,at),lt=new yg(y),dt=new Mg(y),I=new Pf(U),ce=new pg(U,I),_=new Sg(U,I,at,ce),O=new Ig(U,_,I,at),te=new Ag(U,Ie,Re),ae=new bg(ue),q=new Ob(y,lt,dt,Ne,Ie,ce,ae),$=new a0(y,ue),j=new Hb,fe=new qb(Ne),_e=new fg(y,lt,dt,be,O,p,c),xe=new Zb(y,O,Ie),Oe=new r0(U,at,Ie,be),he=new mg(U,Ne,at),Pe=new Eg(U,Ne,at),at.programs=q.programs,y.capabilities=Ie,y.extensions=Ne,y.properties=ue,y.renderLists=j,y.shadowMap=xe,y.state=be,y.info=at}N();let ne=new ml(y,U);this.xr=ne,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let S=Ne.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Ne.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(S){S!==void 0&&(V=S,this.setSize(H,Y,!1))},this.getSize=function(S){return S.set(H,Y)},this.setSize=function(S,k,G=!0){if(ne.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=S,Y=k,t.width=Math.floor(S*V),t.height=Math.floor(k*V),G===!0&&(t.style.width=S+"px",t.style.height=k+"px"),this.setViewport(0,0,S,k)},this.getDrawingBufferSize=function(S){return S.set(H*V,Y*V).floor()},this.setDrawingBufferSize=function(S,k,G){H=S,Y=k,V=G,t.width=Math.floor(S*G),t.height=Math.floor(k*G),this.setViewport(0,0,S,k)},this.getCurrentViewport=function(S){return S.copy(C)},this.getViewport=function(S){return S.copy(de)},this.setViewport=function(S,k,G,W){S.isVector4?de.set(S.x,S.y,S.z,S.w):de.set(S,k,G,W),be.viewport(C.copy(de).multiplyScalar(V).round())},this.getScissor=function(S){return S.copy(Me)},this.setScissor=function(S,k,G,W){S.isVector4?Me.set(S.x,S.y,S.z,S.w):Me.set(S,k,G,W),be.scissor(P.copy(Me).multiplyScalar(V).round())},this.getScissorTest=function(){return Le},this.setScissorTest=function(S){be.setScissorTest(Le=S)},this.setOpaqueSort=function(S){K=S},this.setTransparentSort=function(S){ie=S},this.getClearColor=function(S){return S.copy(_e.getClearColor())},this.setClearColor=function(){_e.setClearColor(...arguments)},this.getClearAlpha=function(){return _e.getClearAlpha()},this.setClearAlpha=function(){_e.setClearAlpha(...arguments)},this.clear=function(S=!0,k=!0,G=!0){let W=0;if(S){let F=!1;if(R!==null){let ee=R.texture.format;F=ee===Hs||ee===zs||ee===Bs}if(F){let ee=R.texture.type,le=ee===xn||ee===bi||ee===Ma||ee===Sa||ee===Fs||ee===Os,ye=_e.getClearColor(),pe=_e.getClearAlpha(),Ue=ye.r,De=ye.g,Te=ye.b;le?(b[0]=Ue,b[1]=De,b[2]=Te,b[3]=pe,U.clearBufferuiv(U.COLOR,0,b)):(x[0]=Ue,x[1]=De,x[2]=Te,x[3]=pe,U.clearBufferiv(U.COLOR,0,x))}else W|=U.COLOR_BUFFER_BIT}k&&(W|=U.DEPTH_BUFFER_BIT),G&&(W|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",re,!1),t.removeEventListener("webglcontextrestored",ge,!1),t.removeEventListener("webglcontextcreationerror",Q,!1),_e.dispose(),j.dispose(),fe.dispose(),ue.dispose(),lt.dispose(),dt.dispose(),O.dispose(),ce.dispose(),Oe.dispose(),q.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",_n),ne.removeEventListener("sessionend",kl),xi.stop()};function re(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function ge(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let S=at.autoReset,k=xe.enabled,G=xe.autoUpdate,W=xe.needsUpdate,F=xe.type;N(),at.autoReset=S,xe.enabled=k,xe.autoUpdate=G,xe.needsUpdate=W,xe.type=F}function Q(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function J(S){let k=S.target;k.removeEventListener("dispose",J),ve(k)}function ve(S){ke(S),ue.remove(S)}function ke(S){let k=ue.get(S).programs;k!==void 0&&(k.forEach(function(G){q.releaseProgram(G)}),S.isShaderMaterial&&q.releaseShaderCache(S))}this.renderBufferDirect=function(S,k,G,W,F,ee){k===null&&(k=we);let le=F.isMesh&&F.matrixWorld.determinant()<0,ye=Nu(S,k,G,W,F);be.setMaterial(W,le);let pe=G.index,Ue=1;if(W.wireframe===!0){if(pe=_.getWireframeAttribute(G),pe===void 0)return;Ue=2}let De=G.drawRange,Te=G.attributes.position,je=De.start*Ue,it=(De.start+De.count)*Ue;ee!==null&&(je=Math.max(je,ee.start*Ue),it=Math.min(it,(ee.start+ee.count)*Ue)),pe!==null?(je=Math.max(je,0),it=Math.min(it,pe.count)):Te!=null&&(je=Math.max(je,0),it=Math.min(it,Te.count));let yt=it-je;if(yt<0||yt===1/0)return;ce.setup(F,W,ye,G,pe);let ut,rt=he;if(pe!==null&&(ut=I.get(pe),rt=Pe,rt.setIndex(ut)),F.isMesh)W.wireframe===!0?(be.setLineWidth(W.wireframeLinewidth*At()),rt.setMode(U.LINES)):rt.setMode(U.TRIANGLES);else if(F.isLine){let Ce=W.linewidth;Ce===void 0&&(Ce=1),be.setLineWidth(Ce*At()),F.isLineSegments?rt.setMode(U.LINES):F.isLineLoop?rt.setMode(U.LINE_LOOP):rt.setMode(U.LINE_STRIP)}else F.isPoints?rt.setMode(U.POINTS):F.isSprite&&rt.setMode(U.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)fa("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),rt.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Ne.get("WEBGL_multi_draw"))rt.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Ce=F._multiDrawStarts,mt=F._multiDrawCounts,Je=F._multiDrawCount,Kt=pe?I.get(pe).bytesPerElement:1,Yi=ue.get(W).currentProgram.getUniforms();for(let Qt=0;Qt<Je;Qt++)Yi.setValue(U,"_gl_DrawID",Qt),rt.render(Ce[Qt]/Kt,mt[Qt])}else if(F.isInstancedMesh)rt.renderInstances(je,yt,F.count);else if(G.isInstancedBufferGeometry){let Ce=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,mt=Math.min(G.instanceCount,Ce);rt.renderInstances(je,yt,mt)}else rt.render(je,yt)};function ht(S,k,G){S.transparent===!0&&S.side===an&&S.forceSinglePass===!1?(S.side=Vt,S.needsUpdate=!0,Rr(S,k,G),S.side=jn,S.needsUpdate=!0,Rr(S,k,G),S.side=an):Rr(S,k,G)}this.compile=function(S,k,G=null){G===null&&(G=S),u=fe.get(G),u.init(k),v.push(u),G.traverseVisible(function(F){F.isLight&&F.layers.test(k.layers)&&(u.pushLight(F),F.castShadow&&u.pushShadow(F))}),S!==G&&S.traverseVisible(function(F){F.isLight&&F.layers.test(k.layers)&&(u.pushLight(F),F.castShadow&&u.pushShadow(F))}),u.setupLights();let W=new Set;return S.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let ee=F.material;if(ee)if(Array.isArray(ee))for(let le=0;le<ee.length;le++){let ye=ee[le];ht(ye,G,F),W.add(ye)}else ht(ee,G,F),W.add(ee)}),u=v.pop(),W},this.compileAsync=function(S,k,G=null){let W=this.compile(S,k,G);return new Promise(F=>{function ee(){if(W.forEach(function(le){ue.get(le).currentProgram.isReady()&&W.delete(le)}),W.size===0){F(S);return}setTimeout(ee,10)}Ne.get("KHR_parallel_shader_compile")!==null?ee():setTimeout(ee,10)})};let Ke=null;function Dn(S){Ke&&Ke(S)}function _n(){xi.stop()}function kl(){xi.start()}let xi=new Xd;xi.setAnimationLoop(Dn),typeof self<"u"&&xi.setContext(self),this.setAnimationLoop=function(S){Ke=S,ne.setAnimationLoop(S),S===null?xi.stop():xi.start()},ne.addEventListener("sessionstart",_n),ne.addEventListener("sessionend",kl),this.render=function(S,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(k),k=ne.getCamera()),S.isScene===!0&&S.onBeforeRender(y,S,k,R),u=fe.get(S,v.length),u.init(k),v.push(u),Z.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),Ve.setFromProjectionMatrix(Z,gn,k.reversedDepth),X=this.localClippingEnabled,ze=ae.init(this.clippingPlanes,X),m=j.get(S,g.length),m.init(),g.push(m),ne.enabled===!0&&ne.isPresenting===!0){let ee=y.xr.getDepthSensingMesh();ee!==null&&Fo(ee,k,-1/0,y.sortObjects)}Fo(S,k,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(K,ie),We=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,We&&_e.addToRenderList(m,S),this.info.render.frame++,ze===!0&&ae.beginShadows();let G=u.state.shadowsArray;xe.render(G,S,k),ze===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=m.opaque,F=m.transmissive;if(u.setupLights(),k.isArrayCamera){let ee=k.cameras;if(F.length>0)for(let le=0,ye=ee.length;le<ye;le++){let pe=ee[le];Ol(W,F,S,pe)}We&&_e.render(S);for(let le=0,ye=ee.length;le<ye;le++){let pe=ee[le];Fl(m,S,pe,pe.viewport)}}else F.length>0&&Ol(W,F,S,k),We&&_e.render(S),Fl(m,S,k);R!==null&&A===0&&(Re.updateMultisampleRenderTarget(R),Re.updateRenderTargetMipmap(R)),S.isScene===!0&&S.onAfterRender(y,S,k),ce.resetDefaultState(),w=-1,M=null,v.pop(),v.length>0?(u=v[v.length-1],ze===!0&&ae.setGlobalState(y.clippingPlanes,u.state.camera)):u=null,g.pop(),g.length>0?m=g[g.length-1]:m=null};function Fo(S,k,G,W){if(S.visible===!1)return;if(S.layers.test(k.layers)){if(S.isGroup)G=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(k);else if(S.isLight)u.pushLight(S),S.castShadow&&u.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||Ve.intersectsSprite(S)){W&&Ae.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Z);let le=O.update(S),ye=S.material;ye.visible&&m.push(S,le,ye,G,Ae.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||Ve.intersectsObject(S))){let le=O.update(S),ye=S.material;if(W&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ae.copy(S.boundingSphere.center)):(le.boundingSphere===null&&le.computeBoundingSphere(),Ae.copy(le.boundingSphere.center)),Ae.applyMatrix4(S.matrixWorld).applyMatrix4(Z)),Array.isArray(ye)){let pe=le.groups;for(let Ue=0,De=pe.length;Ue<De;Ue++){let Te=pe[Ue],je=ye[Te.materialIndex];je&&je.visible&&m.push(S,le,je,G,Ae.z,Te)}}else ye.visible&&m.push(S,le,ye,G,Ae.z,null)}}let ee=S.children;for(let le=0,ye=ee.length;le<ye;le++)Fo(ee[le],k,G,W)}function Fl(S,k,G,W){let F=S.opaque,ee=S.transmissive,le=S.transparent;u.setupLightsView(G),ze===!0&&ae.setGlobalState(y.clippingPlanes,G),W&&be.viewport(C.copy(W)),F.length>0&&Cr(F,k,G),ee.length>0&&Cr(ee,k,G),le.length>0&&Cr(le,k,G),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function Ol(S,k,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[W.id]===void 0&&(u.state.transmissionRenderTarget[W.id]=new En(1,1,{generateMipmaps:!0,type:Ne.has("EXT_color_buffer_half_float")||Ne.has("EXT_color_buffer_float")?wa:xn,minFilter:In,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ye.workingColorSpace}));let ee=u.state.transmissionRenderTarget[W.id],le=W.viewport||C;ee.setSize(le.z*y.transmissionResolutionScale,le.w*y.transmissionResolutionScale);let ye=y.getRenderTarget(),pe=y.getActiveCubeFace(),Ue=y.getActiveMipmapLevel();y.setRenderTarget(ee),y.getClearColor(z),D=y.getClearAlpha(),D<1&&y.setClearColor(16777215,.5),y.clear(),We&&_e.render(G);let De=y.toneMapping;y.toneMapping=$n;let Te=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),u.setupLightsView(W),ze===!0&&ae.setGlobalState(y.clippingPlanes,W),Cr(S,G,W),Re.updateMultisampleRenderTarget(ee),Re.updateRenderTargetMipmap(ee),Ne.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let it=0,yt=k.length;it<yt;it++){let ut=k[it],rt=ut.object,Ce=ut.geometry,mt=ut.material,Je=ut.group;if(mt.side===an&&rt.layers.test(W.layers)){let Kt=mt.side;mt.side=Vt,mt.needsUpdate=!0,Bl(rt,G,W,Ce,mt,Je),mt.side=Kt,mt.needsUpdate=!0,je=!0}}je===!0&&(Re.updateMultisampleRenderTarget(ee),Re.updateRenderTargetMipmap(ee))}y.setRenderTarget(ye,pe,Ue),y.setClearColor(z,D),Te!==void 0&&(W.viewport=Te),y.toneMapping=De}function Cr(S,k,G){let W=k.isScene===!0?k.overrideMaterial:null;for(let F=0,ee=S.length;F<ee;F++){let le=S[F],ye=le.object,pe=le.geometry,Ue=le.group,De=le.material;De.allowOverride===!0&&W!==null&&(De=W),ye.layers.test(G.layers)&&Bl(ye,k,G,pe,De,Ue)}}function Bl(S,k,G,W,F,ee){S.onBeforeRender(y,k,G,W,F,ee),S.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),F.onBeforeRender(y,k,G,W,S,ee),F.transparent===!0&&F.side===an&&F.forceSinglePass===!1?(F.side=Vt,F.needsUpdate=!0,y.renderBufferDirect(G,k,W,F,S,ee),F.side=jn,F.needsUpdate=!0,y.renderBufferDirect(G,k,W,F,S,ee),F.side=an):y.renderBufferDirect(G,k,W,F,S,ee),S.onAfterRender(y,k,G,W,F,ee)}function Rr(S,k,G){k.isScene!==!0&&(k=we);let W=ue.get(S),F=u.state.lights,ee=u.state.shadowsArray,le=F.state.version,ye=q.getParameters(S,F.state,ee,k,G),pe=q.getProgramCacheKey(ye),Ue=W.programs;W.environment=S.isMeshStandardMaterial?k.environment:null,W.fog=k.fog,W.envMap=(S.isMeshStandardMaterial?dt:lt).get(S.envMap||W.environment),W.envMapRotation=W.environment!==null&&S.envMap===null?k.environmentRotation:S.envMapRotation,Ue===void 0&&(S.addEventListener("dispose",J),Ue=new Map,W.programs=Ue);let De=Ue.get(pe);if(De!==void 0){if(W.currentProgram===De&&W.lightsStateVersion===le)return Hl(S,ye),De}else ye.uniforms=q.getUniforms(S),S.onBeforeCompile(ye,y),De=q.acquireProgram(ye,pe),Ue.set(pe,De),W.uniforms=ye.uniforms;let Te=W.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Te.clippingPlanes=ae.uniform),Hl(S,ye),W.needsLights=Lu(S),W.lightsStateVersion=le,W.needsLights&&(Te.ambientLightColor.value=F.state.ambient,Te.lightProbe.value=F.state.probe,Te.directionalLights.value=F.state.directional,Te.directionalLightShadows.value=F.state.directionalShadow,Te.spotLights.value=F.state.spot,Te.spotLightShadows.value=F.state.spotShadow,Te.rectAreaLights.value=F.state.rectArea,Te.ltc_1.value=F.state.rectAreaLTC1,Te.ltc_2.value=F.state.rectAreaLTC2,Te.pointLights.value=F.state.point,Te.pointLightShadows.value=F.state.pointShadow,Te.hemisphereLights.value=F.state.hemi,Te.directionalShadowMap.value=F.state.directionalShadowMap,Te.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Te.spotShadowMap.value=F.state.spotShadowMap,Te.spotLightMatrix.value=F.state.spotLightMatrix,Te.spotLightMap.value=F.state.spotLightMap,Te.pointShadowMap.value=F.state.pointShadowMap,Te.pointShadowMatrix.value=F.state.pointShadowMatrix),W.currentProgram=De,W.uniformsList=null,De}function zl(S){if(S.uniformsList===null){let k=S.currentProgram.getUniforms();S.uniformsList=Ia.seqWithValue(k.seq,S.uniforms)}return S.uniformsList}function Hl(S,k){let G=ue.get(S);G.outputColorSpace=k.outputColorSpace,G.batching=k.batching,G.batchingColor=k.batchingColor,G.instancing=k.instancing,G.instancingColor=k.instancingColor,G.instancingMorph=k.instancingMorph,G.skinning=k.skinning,G.morphTargets=k.morphTargets,G.morphNormals=k.morphNormals,G.morphColors=k.morphColors,G.morphTargetsCount=k.morphTargetsCount,G.numClippingPlanes=k.numClippingPlanes,G.numIntersection=k.numClipIntersection,G.vertexAlphas=k.vertexAlphas,G.vertexTangents=k.vertexTangents,G.toneMapping=k.toneMapping}function Nu(S,k,G,W,F){k.isScene!==!0&&(k=we),Re.resetTextureUnits();let ee=k.fog,le=W.isMeshStandardMaterial?k.environment:null,ye=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Ni,pe=(W.isMeshStandardMaterial?dt:lt).get(W.envMap||le),Ue=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,De=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Te=!!G.morphAttributes.position,je=!!G.morphAttributes.normal,it=!!G.morphAttributes.color,yt=$n;W.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(yt=y.toneMapping);let ut=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,rt=ut!==void 0?ut.length:0,Ce=ue.get(W),mt=u.state.lights;if(ze===!0&&(X===!0||S!==M)){let Ft=S===M&&W.id===w;ae.setState(W,S,Ft)}let Je=!1;W.version===Ce.__version?(Ce.needsLights&&Ce.lightsStateVersion!==mt.state.version||Ce.outputColorSpace!==ye||F.isBatchedMesh&&Ce.batching===!1||!F.isBatchedMesh&&Ce.batching===!0||F.isBatchedMesh&&Ce.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Ce.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Ce.instancing===!1||!F.isInstancedMesh&&Ce.instancing===!0||F.isSkinnedMesh&&Ce.skinning===!1||!F.isSkinnedMesh&&Ce.skinning===!0||F.isInstancedMesh&&Ce.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Ce.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Ce.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Ce.instancingMorph===!1&&F.morphTexture!==null||Ce.envMap!==pe||W.fog===!0&&Ce.fog!==ee||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==ae.numPlanes||Ce.numIntersection!==ae.numIntersection)||Ce.vertexAlphas!==Ue||Ce.vertexTangents!==De||Ce.morphTargets!==Te||Ce.morphNormals!==je||Ce.morphColors!==it||Ce.toneMapping!==yt||Ce.morphTargetsCount!==rt)&&(Je=!0):(Je=!0,Ce.__version=W.version);let Kt=Ce.currentProgram;Je===!0&&(Kt=Rr(W,k,F));let Yi=!1,Qt=!1,La=!1,gt=Kt.getUniforms(),sn=Ce.uniforms;if(be.useProgram(Kt.program)&&(Yi=!0,Qt=!0,La=!0),W.id!==w&&(w=W.id,Qt=!0),Yi||M!==S){be.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),gt.setValue(U,"projectionMatrix",S.projectionMatrix),gt.setValue(U,"viewMatrix",S.matrixWorldInverse);let Wt=gt.map.cameraPosition;Wt!==void 0&&Wt.setValue(U,me.setFromMatrixPosition(S.matrixWorld)),Ie.logarithmicDepthBuffer&&gt.setValue(U,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&gt.setValue(U,"isOrthographic",S.isOrthographicCamera===!0),M!==S&&(M=S,Qt=!0,La=!0)}if(F.isSkinnedMesh){gt.setOptional(U,F,"bindMatrix"),gt.setOptional(U,F,"bindMatrixInverse");let Ft=F.skeleton;Ft&&(Ft.boneTexture===null&&Ft.computeBoneTexture(),gt.setValue(U,"boneTexture",Ft.boneTexture,Re))}F.isBatchedMesh&&(gt.setOptional(U,F,"batchingTexture"),gt.setValue(U,"batchingTexture",F._matricesTexture,Re),gt.setOptional(U,F,"batchingIdTexture"),gt.setValue(U,"batchingIdTexture",F._indirectTexture,Re),gt.setOptional(U,F,"batchingColorTexture"),F._colorsTexture!==null&&gt.setValue(U,"batchingColorTexture",F._colorsTexture,Re));let on=G.morphAttributes;if((on.position!==void 0||on.normal!==void 0||on.color!==void 0)&&te.update(F,G,Kt),(Qt||Ce.receiveShadow!==F.receiveShadow)&&(Ce.receiveShadow=F.receiveShadow,gt.setValue(U,"receiveShadow",F.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(sn.envMap.value=pe,sn.flipEnvMap.value=pe.isCubeTexture&&pe.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&k.environment!==null&&(sn.envMapIntensity.value=k.environmentIntensity),Qt&&(gt.setValue(U,"toneMappingExposure",y.toneMappingExposure),Ce.needsLights&&Du(sn,La),ee&&W.fog===!0&&$.refreshFogUniforms(sn,ee),$.refreshMaterialUniforms(sn,W,V,Y,u.state.transmissionRenderTarget[S.id]),Ia.upload(U,zl(Ce),sn,Re)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Ia.upload(U,zl(Ce),sn,Re),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&gt.setValue(U,"center",F.center),gt.setValue(U,"modelViewMatrix",F.modelViewMatrix),gt.setValue(U,"normalMatrix",F.normalMatrix),gt.setValue(U,"modelMatrix",F.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let Ft=W.uniformsGroups;for(let Wt=0,Oo=Ft.length;Wt<Oo;Wt++){let vi=Ft[Wt];Oe.update(vi,Kt),Oe.bind(vi,Kt)}}return Kt}function Du(S,k){S.ambientLightColor.needsUpdate=k,S.lightProbe.needsUpdate=k,S.directionalLights.needsUpdate=k,S.directionalLightShadows.needsUpdate=k,S.pointLights.needsUpdate=k,S.pointLightShadows.needsUpdate=k,S.spotLights.needsUpdate=k,S.spotLightShadows.needsUpdate=k,S.rectAreaLights.needsUpdate=k,S.hemisphereLights.needsUpdate=k}function Lu(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(S,k,G){let W=ue.get(S);W.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),ue.get(S.texture).__webglTexture=k,ue.get(S.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:G,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,k){let G=ue.get(S);G.__webglFramebuffer=k,G.__useDefaultFramebuffer=k===void 0};let ku=U.createFramebuffer();this.setRenderTarget=function(S,k=0,G=0){R=S,E=k,A=G;let W=!0,F=null,ee=!1,le=!1;if(S){let pe=ue.get(S);if(pe.__useDefaultFramebuffer!==void 0)be.bindFramebuffer(U.FRAMEBUFFER,null),W=!1;else if(pe.__webglFramebuffer===void 0)Re.setupRenderTarget(S);else if(pe.__hasExternalTextures)Re.rebindTextures(S,ue.get(S.texture).__webglTexture,ue.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Te=S.depthTexture;if(pe.__boundDepthTexture!==Te){if(Te!==null&&ue.has(Te)&&(S.width!==Te.image.width||S.height!==Te.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Re.setupDepthRenderbuffer(S)}}let Ue=S.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(le=!0);let De=ue.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(De[k])?F=De[k][G]:F=De[k],ee=!0):S.samples>0&&Re.useMultisampledRTT(S)===!1?F=ue.get(S).__webglMultisampledFramebuffer:Array.isArray(De)?F=De[G]:F=De,C.copy(S.viewport),P.copy(S.scissor),L=S.scissorTest}else C.copy(de).multiplyScalar(V).floor(),P.copy(Me).multiplyScalar(V).floor(),L=Le;if(G!==0&&(F=ku),be.bindFramebuffer(U.FRAMEBUFFER,F)&&W&&be.drawBuffers(S,F),be.viewport(C),be.scissor(P),be.setScissorTest(L),ee){let pe=ue.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+k,pe.__webglTexture,G)}else if(le){let pe=k;for(let Ue=0;Ue<S.textures.length;Ue++){let De=ue.get(S.textures[Ue]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ue,De.__webglTexture,G,pe)}}else if(S!==null&&G!==0){let pe=ue.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,pe.__webglTexture,G)}w=-1},this.readRenderTargetPixels=function(S,k,G,W,F,ee,le,ye=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pe=ue.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&le!==void 0&&(pe=pe[le]),pe){be.bindFramebuffer(U.FRAMEBUFFER,pe);try{let Ue=S.textures[ye],De=Ue.format,Te=Ue.type;if(!Ie.textureFormatReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ie.textureTypeReadable(Te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=S.width-W&&G>=0&&G<=S.height-F&&(S.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ye),U.readPixels(k,G,W,F,Se.convert(De),Se.convert(Te),ee))}finally{let Ue=R!==null?ue.get(R).__webglFramebuffer:null;be.bindFramebuffer(U.FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(S,k,G,W,F,ee,le,ye=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pe=ue.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&le!==void 0&&(pe=pe[le]),pe)if(k>=0&&k<=S.width-W&&G>=0&&G<=S.height-F){be.bindFramebuffer(U.FRAMEBUFFER,pe);let Ue=S.textures[ye],De=Ue.format,Te=Ue.type;if(!Ie.textureFormatReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ie.textureTypeReadable(Te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let je=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,je),U.bufferData(U.PIXEL_PACK_BUFFER,ee.byteLength,U.STREAM_READ),S.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ye),U.readPixels(k,G,W,F,Se.convert(De),Se.convert(Te),0);let it=R!==null?ue.get(R).__webglFramebuffer:null;be.bindFramebuffer(U.FRAMEBUFFER,it);let yt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await xd(U,yt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,je),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ee),U.deleteBuffer(je),U.deleteSync(yt),ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,k=null,G=0){let W=Math.pow(2,-G),F=Math.floor(S.image.width*W),ee=Math.floor(S.image.height*W),le=k!==null?k.x:0,ye=k!==null?k.y:0;Re.setTexture2D(S,0),U.copyTexSubImage2D(U.TEXTURE_2D,G,0,0,le,ye,F,ee),be.unbindTexture()};let Fu=U.createFramebuffer(),Ou=U.createFramebuffer();this.copyTextureToTexture=function(S,k,G=null,W=null,F=0,ee=null){ee===null&&(F!==0?(fa("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ee=F,F=0):ee=0);let le,ye,pe,Ue,De,Te,je,it,yt,ut=S.isCompressedTexture?S.mipmaps[ee]:S.image;if(G!==null)le=G.max.x-G.min.x,ye=G.max.y-G.min.y,pe=G.isBox3?G.max.z-G.min.z:1,Ue=G.min.x,De=G.min.y,Te=G.isBox3?G.min.z:0;else{let on=Math.pow(2,-F);le=Math.floor(ut.width*on),ye=Math.floor(ut.height*on),S.isDataArrayTexture?pe=ut.depth:S.isData3DTexture?pe=Math.floor(ut.depth*on):pe=1,Ue=0,De=0,Te=0}W!==null?(je=W.x,it=W.y,yt=W.z):(je=0,it=0,yt=0);let rt=Se.convert(k.format),Ce=Se.convert(k.type),mt;k.isData3DTexture?(Re.setTexture3D(k,0),mt=U.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Re.setTexture2DArray(k,0),mt=U.TEXTURE_2D_ARRAY):(Re.setTexture2D(k,0),mt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,k.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,k.unpackAlignment);let Je=U.getParameter(U.UNPACK_ROW_LENGTH),Kt=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Yi=U.getParameter(U.UNPACK_SKIP_PIXELS),Qt=U.getParameter(U.UNPACK_SKIP_ROWS),La=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,ut.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ut.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ue),U.pixelStorei(U.UNPACK_SKIP_ROWS,De),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Te);let gt=S.isDataArrayTexture||S.isData3DTexture,sn=k.isDataArrayTexture||k.isData3DTexture;if(S.isDepthTexture){let on=ue.get(S),Ft=ue.get(k),Wt=ue.get(on.__renderTarget),Oo=ue.get(Ft.__renderTarget);be.bindFramebuffer(U.READ_FRAMEBUFFER,Wt.__webglFramebuffer),be.bindFramebuffer(U.DRAW_FRAMEBUFFER,Oo.__webglFramebuffer);for(let vi=0;vi<pe;vi++)gt&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ue.get(S).__webglTexture,F,Te+vi),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ue.get(k).__webglTexture,ee,yt+vi)),U.blitFramebuffer(Ue,De,le,ye,je,it,le,ye,U.DEPTH_BUFFER_BIT,U.NEAREST);be.bindFramebuffer(U.READ_FRAMEBUFFER,null),be.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(F!==0||S.isRenderTargetTexture||ue.has(S)){let on=ue.get(S),Ft=ue.get(k);be.bindFramebuffer(U.READ_FRAMEBUFFER,Fu),be.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ou);for(let Wt=0;Wt<pe;Wt++)gt?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,on.__webglTexture,F,Te+Wt):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,on.__webglTexture,F),sn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ft.__webglTexture,ee,yt+Wt):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ft.__webglTexture,ee),F!==0?U.blitFramebuffer(Ue,De,le,ye,je,it,le,ye,U.COLOR_BUFFER_BIT,U.NEAREST):sn?U.copyTexSubImage3D(mt,ee,je,it,yt+Wt,Ue,De,le,ye):U.copyTexSubImage2D(mt,ee,je,it,Ue,De,le,ye);be.bindFramebuffer(U.READ_FRAMEBUFFER,null),be.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else sn?S.isDataTexture||S.isData3DTexture?U.texSubImage3D(mt,ee,je,it,yt,le,ye,pe,rt,Ce,ut.data):k.isCompressedArrayTexture?U.compressedTexSubImage3D(mt,ee,je,it,yt,le,ye,pe,rt,ut.data):U.texSubImage3D(mt,ee,je,it,yt,le,ye,pe,rt,Ce,ut):S.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ee,je,it,le,ye,rt,Ce,ut.data):S.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ee,je,it,ut.width,ut.height,rt,ut.data):U.texSubImage2D(U.TEXTURE_2D,ee,je,it,le,ye,rt,Ce,ut);U.pixelStorei(U.UNPACK_ROW_LENGTH,Je),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Kt),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Yi),U.pixelStorei(U.UNPACK_SKIP_ROWS,Qt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,La),ee===0&&k.generateMipmaps&&U.generateMipmap(mt),be.unbindTexture()},this.initRenderTarget=function(S){ue.get(S).__webglFramebuffer===void 0&&Re.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Re.setTextureCube(S,0):S.isData3DTexture?Re.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Re.setTexture2DArray(S,0):Re.setTexture2D(S,0),be.unbindTexture()},this.resetState=function(){E=0,A=0,R=null,be.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ye._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ye._getUnpackColorSpace()}};var xl={u:.9165,v:.2215},s0={day:{sun:[3,2.78,2.42],up:[.6,.74,1.02],down:[.4,.4,.34],fog:[90,1100],most:.93,gain:1},sunset:{sun:[3.15,2.12,1.42],up:[.92,.7,.68],down:[.5,.36,.32],fog:[70,900],most:.95,gain:1},night:{sun:[.86,1.02,1.62],up:[.24,.31,.6],down:[.13,.15,.27],fog:[55,700],most:.94,gain:1}},o0=i=>{let e=(xl.u-.5)*2*Math.PI+i,t=(.5-xl.v)*Math.PI*.74;return[Math.sin(e)*Math.cos(t),Math.sin(t),-Math.cos(e)*Math.cos(t)]},Kd=-Math.PI*.75-(xl.u-.5)*2*Math.PI,c0=`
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
`,l0="vec4 hard(sampler2D m, vec2 t) { vec2 S = vec2(textureSize(m, 0)), p = t * S, a = dFdx(p), b = dFdy(p), w = max(abs(a) + abs(b), vec2(1e-5)), s = floor(p + .5); vec2 q = max(w.x, w.y) < 1. ? s + clamp((p - s) / w, -.5, .5) : p; return textureGrad(m, q / S, a / S, b / S); }",AM=Math.PI/180,Qd=`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
`,h0=`out vec4 gl;
`,gu=`float h2(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h2(i), h2(i + vec2(1., 0.)), f.x), mix(h2(i + vec2(0., 1.)), h2(i + 1.), f.x), f.y); }
`,Vi="out vec2 t; void main() { t = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2.; gl_Position = vec4(t * 2. - 1., .99999, 1.); }",eu="in vec2 t; uniform mat4 inv; void main() { vec4 p = inv * vec4(t * 2. - 1., 1., 1.); vec3 q = normalize(p.xyz / p.w - eye); gl = vec4(srgb(mix(haze(q), skyAt(q), smoothstep(.0, .05, q.y))), 0.); }",tu="layout(location=0) in vec3 pos; layout(location=1) in vec3 nor; layout(location=2) in vec4 cov; uniform mat4 cam; out vec3 w, n; out vec4 c; void main() { w = pos; n = nor; c = cov; gl_Position = cam * vec4(pos, 1.); }",nu=`in vec3 w, n; in vec4 c; uniform sampler2D base, path, second, rock; uniform vec3 tint, snowCol, strataA, strataB; uniform float strata; ${gu}
void main() {
  const float K = 10.24; float far = length(w - eye); vec2 px = floor(w.xz * 25.) / 25.; vec3 N = normalize(n);
  float e = (vn(px * 1.7) * .5 + vn(px * 5.3) * .3 + vn(px * 14.) * .2 - .5) * mix(1.1, .5, smoothstep(20., 120., far)), soft = .02 + far * .0016;
  vec2 t = w.xz / K, t2 = mat2(.8, .6, -.6, .8) * w.xz / (K * 5.3);
  #define SOIL(m) lin(hard(m, t).rgb) * mix(vec3(1.), lin(texture(m, t2).rgb) / max(lin(textureLod(m, t2, 9.).rgb), .004), smoothstep(8., 60., far) * .8)
  vec3 a = SOIL(base); if (c.y > .01) a = mix(a, SOIL(second), smoothstep(.5 - soft, .5 + soft, c.y + e)); if (c.x > .01) a = mix(a, SOIL(path), smoothstep(.5 - soft, .5 + soft, c.x + e));
  if (c.z > .01) { vec3 b = abs(N); vec2 q = b.x > b.z ? w.zy : w.xy; vec3 k = lin(texture(rock, q / vec2(K * 3.1, K * 2.1)).rgb) * .6 + lin(texture(rock, q / vec2(K * 14., K * 9.)).rgb) * .4; k *= .72 + .5 * vn(q * vec2(.11, .5)); if (strata > .5) { float y = w.y + vn(w.xz * .03) * 5., v = vn(vec2(y * .55, 3.)) * .6 + vn(vec2(y * 1.7, 9.)) * .4; k *= mix(strataA, strataB, smoothstep(.3, .7, v)); } a = mix(a, k, smoothstep(.5 - soft * 2., .5 + soft * 2., c.z + e * .7)); }
  if (c.w > .01) a = mix(a, snowCol, smoothstep(.5 - soft * 2., .5 + soft * 2., c.w + e * .8));
  a *= tint * (.86 + .28 * vn(w.xz * .045)); vec3 S = sunCol * max(0., dot(N, sunDir)) * shadow(w, N), L = around(N) + S; gl = vec4(film(air(a * L * .62, w)), share(L, S, w));
}`,iu="layout(location=0) in vec3 pos; uniform mat4 cam; out vec3 w; void main() { w = pos; gl_Position = cam * vec4(pos, 1.); }",au=`in vec3 w; uniform float time, lava; uniform vec3 deep; ${gu}
void main() { vec3 v = normalize(w - eye); float d = length(w - eye); if (lava > .5) { vec2 p = floor(w.xz * 6.) / 6. * .55 + vec2(time * .02, 0.); p += vn(p * .7) * 1.3; vec2 i = floor(p), f = fract(p); float a = 9., b = 9.; for (int y = -1; y < 2; y++) for (int x = -1; x < 2; x++) { vec2 o = vec2(x, y), q = o + vec2(h2(i + o), h2(i + o + 57.)) - f; float r = dot(q, q); if (r < a) { b = a; a = r; } else if (r < b) b = r; } float k = sqrt(b) - sqrt(a), far = smoothstep(30., 130., d); vec3 hot = mix(vec3(2.6, 1.05, .16), vec3(1.7, .30, .03), smoothstep(.0, .3, k)), c = mix(hot, vec3(.10, .035, .025), smoothstep(.12, .5, k) * mix(1., .55, far)); gl = vec4(film(mix(c, haze(v), clamp(d / fogB * .7, 0., .8))), 0.); return; }
  float s = min(1., 26. / d); vec2 p = w.xz * .35 + time * vec2(.05, .03); vec3 n = normalize(vec3((vn(p * 2.) + vn(p * 5.1 + 7.) * .5 - .75) * .16 * s, 1., (vn(p * 2. + 31.) + vn(p * 5.1 + 13.) * .5 - .75) * .16 * s)); vec3 r = reflect(v, n); r.y = abs(r.y) + .015; r = normalize(r); float fr = .04 + .96 * pow(1. - max(0., dot(-v, n)), 5.); vec3 k = lin(textureLod(sky, skyUv(r), 2.).rgb); vec3 c = mix(deep * (upCol + sunCol * .3), k * .86, clamp(fr * .72 + .1, 0., 1.) * (.86 + .28 * vn(p * vec2(.35, 1.6)))); vec3 hv = normalize(sunDir - v); c += sunCol * pow(max(0., dot(n, hv)), 420.) * .5; gl = vec4(film(air(c, w)), 0.); }`,xr=`layout(location=0) in vec3 pos; layout(location=1) in vec3 nor; layout(location=2) in vec2 uv; layout(location=3) in vec4 at; layout(location=4) in vec3 turnTone; uniform mat4 cam; out vec3 w, n; out vec2 t; out float k;
vec3 spin(vec3 v) { float c = turnTone.x, s = turnTone.y; return vec3(c * v.x + s * v.z, v.y, c * v.z - s * v.x); }
void main() { w = spin(pos) * at.w + at.xyz; n = spin(nor); t = uv; k = turnTone.z; gl_Position = cam * vec4(w, 1.); }`,bl=i=>`in vec3 w, n; in vec2 t; in float k; uniform sampler2D map; uniform float glow, soft; uniform vec2 leaf; void main() { vec4 c = soft > .5 ? texture(map, t) : hard(map, t); float far = length(w - eye); if (far < .45) discard; ${i?"if (c.a < mix(.5, .28, smoothstep(12., 60., far))) discard;":""} vec3 N = normalize(n);
  ${i?"float l = dot(N, sunDir); l = l < 0. ? -l * .28 : l; l = mix(l, .55, .35);":"if (!gl_FrontFacing) N = -N; float l = max(0., dot(N, sunDir));"} vec3 a = lin(c.rgb) * k${i?" * leaf.x":""}; vec3 S = sunCol * l * ${i?"mix(shadow(w, N), 1., leaf.y)":"shadow(w, N)"}, L = around(N) + S; float heat = a.r - a.b, hot = glow > 10. ? smoothstep(.62, .84, heat) : smoothstep(.34, .62, heat); if (glow > 5.) a = mix(mix(a, vec3(.030, .024, .022) + a * .16, smoothstep(.03, .16, heat)), a, hot); gl = vec4(film(air(a * L * .62 + a * (glow > 5. ? hot * 3.2 : 0.) + (glow < 5. ? a * a * glow : vec3(0.)), w)), share(L, S, w)); }`,ru="in vec3 w, n; in vec2 t; in float k; uniform sampler2D map; out vec4 gl; void main() { if (texture(map, t).a < .5) discard; gl = vec4(1.); }",su="layout(location=0) in vec3 pos; layout(location=1) in vec3 nor; layout(location=2) in vec2 uv; uniform vec2 size; out vec2 t; out vec3 n; void main() { t = uv; n = nor; gl_Position = vec4(pos.x / size.x * 2., pos.y / size.y * 2. - 1., -pos.z / 50., 1.); }",ou="in vec2 t; in vec3 n; uniform sampler2D map; out vec4 gl; void main() { vec4 c = texture(map, t); if (c.a < .4) discard; gl = vec4(c.rgb * (.82 + .25 * normalize(n).y), 1.); }",cu="layout(location=0) in vec2 pos; layout(location=3) in vec4 at; layout(location=4) in vec3 size; uniform mat4 cam; uniform float many; uniform vec3 eye; out vec2 t; out vec3 w; out float k, y; void main() { vec2 v = normalize(eye.xz - at.xz); vec3 side = vec3(v.y, 0., -v.x); w = at.xyz + side * pos.x * size.x + vec3(0., pos.y * size.y, 0.); t = vec2((at.w + clamp(pos.x + .5, .004, .996)) / many, pos.y); y = pos.y; k = size.z; gl_Position = cam * vec4(w, 1.); }",lu="in vec2 t; in vec3 w; in float k, y; uniform sampler2D map; uniform vec2 leaf; void main() { vec4 c = texture(map, t); if (c.a < .35) discard; vec3 a = lin(c.rgb / max(c.a, .01)) * k * leaf.x; vec3 v = normalize(eye - w); float l = .28 + .5 * max(0., dot(normalize(v + vec3(0., .5, 0.)), sunDir)); vec3 L = around(vec3(0., .3, 0.)) * mix(.55, 1.05, y) + sunCol * l * mix(.5, 1., y); gl = vec4(film(air(a * L * .62, w)), 0.); }",hu="layout(location=0) in vec3 pos; layout(location=1) in vec2 uv; layout(location=3) in vec4 at; layout(location=4) in vec4 size; layout(location=5) in vec3 up; uniform mat4 cam; out vec3 w, n; out vec2 t; out float k, y; void main() { float c = cos(at.w), s = sin(at.w); vec3 p = vec3((pos.x * c + pos.z * s) * size.x, pos.y * size.y, (pos.z * c - pos.x * s) * size.x); w = at.xyz + p; n = up; t = vec2((size.z + clamp(uv.x, .01, .99)) / 8., uv.y); k = size.w; y = pos.y; gl_Position = cam * vec4(w, 1.); }",du="in vec3 w, n; in vec2 t; in float k, y; uniform sampler2D map; void main() { vec4 c = hard(map, t); if (c.a < .4 || length(w - eye) < .45) discard; vec3 a = lin(c.rgb) * k; vec3 S = sunCol * max(.25, dot(n, sunDir)) * shadow(w, vec3(0., 1., 0.)) * mix(.6, 1.05, y), L = around(vec3(0., .8, 0.)) * mix(.7, 1., y) + S; gl = vec4(film(air(a * L * .62, w)), share(L, S, w)); }",uu=`layout(location=0) in vec3 pos; layout(location=2) in vec2 uv; layout(location=3) in uvec4 jo; layout(location=4) in vec4 we; uniform sampler2D bones; uniform mat4 cam; out vec2 t;
mat4 bone(uint i) { int y = int(i); return transpose(mat4(texelFetch(bones, ivec2(0, y), 0), texelFetch(bones, ivec2(1, y), 0), texelFetch(bones, ivec2(2, y), 0), vec4(0., 0., 0., 1.))); }
void main() { mat4 m = bone(jo.x) * we.x + bone(jo.y) * we.y + bone(jo.z) * we.z + bone(jo.w) * we.w; t = uv; gl_Position = cam * (m * vec4(pos, 1.)); }`,fu="in vec2 t; uniform sampler2D map; uniform float cut; out vec4 gl; void main() { if (cut > 0. && texture(map, t).a < cut) discard; gl = vec4(1.); }",pu=`in vec2 t; uniform sampler2D pic, deep, nearMap; uniform mat4 inv, nearM; uniform vec3 feet[5], look; uniform float amount, big, sunK, blur; out vec4 gl;
vec3 lin(vec3 c) { return c * (c * (c * .305306011 + .682171111) + .012522878); } vec3 srgb(vec3 c) { return mix(12.92 * c, 1.055 * pow(max(c, 0.), vec3(1. / 2.4)) - .055, step(.0031308, c)); }
void main() { vec4 c = texture(pic, t); float d = texture(deep, t).r; gl_FragDepth = d; if (d < 1.) { vec4 q = inv * vec4(vec3(t, d) * 2. - 1., 1.); vec3 w = q.xyz / q.w; if (dot(w.xz - look.xy, w.xz - look.xy) < 40.) {
  vec4 a = nearM * vec4(w, 1.); vec3 p = a.xyz / a.w * .5 + .5; float s = 0.; if (max(abs(p.x - .5), abs(p.y - .5)) < .495 && p.z < 1.) { vec2 r = blur / vec2(textureSize(nearMap, 0)); float z = fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(.06711056, .00583715)))) * 6.2831853; mat2 R = mat2(cos(z), sin(z), -sin(z), cos(z)); for (int i = 0; i < 16; i++) { vec2 o = R * vec2(cos(float(i) * 2.39996), sin(float(i) * 2.39996)) * sqrt((float(i) + .5) / 16.); s += step(texture(nearMap, p.xy + o * r).r, p.z - .0012); } s /= 16.; }
  float o = 0., r = length(w.xz); for (int i = 0; i < 5; i++) { float h = max(feet[i].y, 0.), R = (i == 2 ? .34 : i == 3 ? .27 : .13) * big + (i == 2 ? 0. : h * .25), e = length(w.xz - feet[i].xz) / R; o = max(o, exp(-e * e) * (i == 2 ? .26 + .2 * exp(-h * 5.) : i > 2 ? .46 * exp(-h * 5.) : .62 * exp(-h * 9.))); }
  c.rgb = srgb(lin(c.rgb) * (1. - s * c.a * sunK) * (1. - o * smoothstep(.45, .0, w.y))); } } gl = vec4(c.rgb, amount); }`,yl="in vec2 t; uniform sampler2D pic; uniform float amount; out vec4 gl; void main() { gl = vec4(texture(pic, t).rgb, amount); }",d0=(i,e)=>{let t=new Float32Array(16);for(let n=0;n<4;n++)for(let a=0;a<4;a++)t[n*4+a]=i[a]*e[n*4]+i[a+4]*e[n*4+1]+i[a+8]*e[n*4+2]+i[a+12]*e[n*4+3];return t};function mu(i){let e=new Float64Array(16),[t,n,a,r,s,o,c,l,h,d,f,p,b,x,m,u]=i,g=t*o-n*s,v=t*c-a*s,y=t*l-r*s,T=n*c-a*o,E=n*l-r*o,A=a*l-r*c,R=h*x-d*b,w=h*m-f*b,M=h*u-p*b,C=d*m-f*x,P=d*u-p*x,L=f*u-p*m,z=1/(g*L-v*P+y*C+T*M-E*w+A*R);return e.set([o*L-c*P+l*C,a*P-n*L-r*C,x*A-m*E+u*T,f*E-d*A-p*T,c*M-s*L-l*w,t*L-a*M+r*w,m*y-b*A-u*v,h*A-f*y+p*v,s*P-o*M+l*R,n*M-t*P-r*R,b*E-x*y+u*g,d*y-h*E-p*g,o*w-s*C-c*R,t*C-n*w+a*R,x*v-b*T-m*g,h*T-d*v+f*g].map(D=>D*z)),e}var wo=(i,e,t,n,a)=>{let r=d=>{let f=Math.hypot(...d);return d.map(p=>p/f)},s=e,o=r([e[2],0,-e[0]]),c=[s[1]*o[2]-s[2]*o[1],s[2]*o[0]-s[0]*o[2],s[0]*o[1]-s[1]*o[0]],l=i.map((d,f)=>d+e[f]*t),h=d=>-(d[0]*l[0]+d[1]*l[1]+d[2]*l[2]);return d0([1/n,0,0,0,0,1/n,0,0,0,0,-2/a,0,0,0,-1,1],[o[0],c[0],s[0],0,o[1],c[1],s[1],0,o[2],c[2],s[2],0,h(o),h(c),h(s),1])},bu=class{constructor(i,{small:e=!1}={}){this.V=i,this.small=e,this.skies={},this.k=0,this.land=null,this.init()}init(){let i=this.g=this.V.g;this.P={};let e=t=>{let n=i.createTexture(),a=i.createFramebuffer();return this.tex(n,()=>i.texImage2D(i.TEXTURE_2D,0,i.DEPTH_COMPONENT24,t,t,0,i.DEPTH_COMPONENT,i.UNSIGNED_INT,null),{near:1,plain:1}),i.bindFramebuffer(i.FRAMEBUFFER,a),i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,n,0),i.drawBuffers([i.NONE]),i.readBuffer(i.NONE),{t:n,f:a,n:t}};this.nearT=e(this.small?768:1280),this.wideT=e(this.small?2048:4096),this.none=i.createVertexArray(),this.pics=null,i.bindFramebuffer(i.FRAMEBUFFER,null),this.back()}prog(i,e,t,n){let a=this.g;return this.P[i]||=(()=>{let r=a.createProgram();for(let[s,o]of[[a.VERTEX_SHADER,Qd+e],[a.FRAGMENT_SHADER,Qd+(n?"":h0+c0+l0)+t]]){let c=a.createShader(s);a.shaderSource(c,o),a.compileShader(c),a.attachShader(r,c),a.deleteShader(c)}return a.linkProgram(r),{p:r,u:null}})()}use(i){let e=this.g;if(!i.u){if(!e.getProgramParameter(i.p,e.LINK_STATUS)&&!e.isContextLost())throw new Error(e.getAttachedShaders(i.p).map(t=>e.getShaderInfoLog(t)).join(`
`)+e.getProgramInfoLog(i.p));i.u={};for(let t=0,n=e.getProgramParameter(i.p,e.ACTIVE_UNIFORMS);t<n;t++){let a=e.getActiveUniform(i.p,t).name;i.u[a.replace("[0]","")]=e.getUniformLocation(i.p,a)}}return e.useProgram(i.p),i.u}tex(i,e,t={}){let n=this.g;n.activeTexture(n.TEXTURE15),n.bindTexture(n.TEXTURE_2D,i),e();let a=t.repeat?n.REPEAT:n.CLAMP_TO_EDGE;return n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,t.wide?n.REPEAT:a),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,a),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,t.near?n.NEAREST:n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,t.plain?t.near?n.NEAREST:n.LINEAR:n.LINEAR_MIPMAP_LINEAR),t.plain||(n.generateMipmap(n.TEXTURE_2D),this.V.fine&&n.texParameteri(n.TEXTURE_2D,this.V.fine.TEXTURE_MAX_ANISOTROPY_EXT,this.small?4:8)),i}img(i,e){let t=this.g;return this.tex(t.createTexture(),()=>t.texImage2D(t.TEXTURE_2D,0,t.RGBA8,t.RGBA,t.UNSIGNED_BYTE,i),e)}mesh(i,e){let t=this.g,n=t.createVertexArray(),a=[],r=(s,o)=>{let c=t.createBuffer();a.push(c),t.bindBuffer(o,c),t.bufferData(o,s,t.STATIC_DRAW)};t.bindVertexArray(n);for(let[s,o,c,l]of i){if(s==="copies"){r(o,t.ARRAY_BUFFER),t.enableVertexAttribArray(3),t.vertexAttribPointer(3,4,t.FLOAT,!1,28,0),t.vertexAttribDivisor(3,1),t.enableVertexAttribArray(4),t.vertexAttribPointer(4,3,t.FLOAT,!1,28,16),t.vertexAttribDivisor(4,1);continue}r(o,t.ARRAY_BUFFER),t.enableVertexAttribArray(s),t.vertexAttribPointer(s,c,t.FLOAT,!1,0,0),l&&t.vertexAttribDivisor(s,1)}return r(e,t.ELEMENT_ARRAY_BUFFER),t.bindVertexArray(null),{v:n,bufs:a,n:e.length,type:e instanceof Uint32Array?t.UNSIGNED_INT:t.UNSIGNED_SHORT}}back(){let i=this.g;i.activeTexture(i.TEXTURE3),i.bindTexture(i.TEXTURE_2D,this.V.bones),i.activeTexture(i.TEXTURE0),i.bindVertexArray(null),i.disable(i.CULL_FACE),i.disable(i.BLEND),i.enable(i.DEPTH_TEST),i.depthFunc(i.LESS),i.depthMask(!0)}sky(i,e){this.skies[i]||=this.img(e,{wide:1})}load(i,e,t){let n=this.g,a={W:e,sky:t,top:i.top,tex:[],meshes:[],models:[],id:i.world+i.seed},r=c=>(a.tex.push(c),c),s=c=>(a.meshes.push(c),c);if(a.ground=s(this.mesh([[0,i.ground.pos,3],[1,i.ground.nrm,3],[2,i.ground.cov,4]],i.ground.idx)),a.tiles=Object.fromEntries(Object.entries(i.tiles).map(([c,l])=>[c,r(this.img(l,{repeat:1}))])),i.water){let{y:c,R:l}=i.water;a.water={...i.water,m:s(this.mesh([[0,new Float32Array([-l,c,l,l,c,l,l,c,-l,-l,c,-l]),3]],new Uint16Array([0,1,2,0,2,3])))}}let o={};for(let c of i.models)if(o[c.key]=r(this.img(c.img)),c.n)for(let l of c.prims)a.models.push({cut:l.cut,map:o[c.key],n:c.n,soft:c.big?1:0,glow:/^gems/.test(c.key)?1.5:e.ember&&c.rock?/rocks|crag|cliff/.test(c.key)?12:9:0,m:s(this.mesh([[0,l.pos,3],[1,l.nrm,3],[2,l.uv,2],["copies",c.at]],l.idx))});if(i.far&&this.woods(a,i,o,r,s),i.tufts){let c=i.tufts;a.grass={n:c.n,map:r(this.tex(n.createTexture(),()=>n.texImage2D(n.TEXTURE_2D,0,n.RGBA8,c.sheet.w,c.sheet.h,0,n.RGBA,n.UNSIGNED_BYTE,c.sheet.px))),m:s(this.mesh([[0,new Float32Array([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0,0,0,-.5,0,0,.5,0,1,.5,0,1,-.5]),3],[1,new Float32Array([0,1,1,1,1,0,0,0,0,1,1,1,1,0,0,0]),2],[3,c.at,4,1],[4,c.size,4,1],[5,c.up,3,1]],new Uint16Array([0,1,2,0,2,3,4,5,6,4,6,7])))}}return a.sun=o0(Kd),a.wide=wo([0,0,-10],a.sun,200,78,420),this.shade(a),this.back(),n.bindFramebuffer(n.FRAMEBUFFER,null),a}free(i){let e=this.g;i.tex.forEach(t=>e.deleteTexture(t));for(let t of i.meshes)t.bufs.forEach(n=>e.deleteBuffer(n)),e.deleteVertexArray(t.v)}woods(i,e,t,n,a){let r=this.g,{keys:s,n:o,at:c,size:l}=e.far,h=256,d=h*s.length,f=n(r.createTexture()),p=r.createFramebuffer(),b=r.createRenderbuffer();r.activeTexture(r.TEXTURE15),r.bindTexture(r.TEXTURE_2D,f),r.texImage2D(r.TEXTURE_2D,0,r.RGBA8,d,h,0,r.RGBA,r.UNSIGNED_BYTE,null),r.bindRenderbuffer(r.RENDERBUFFER,b),r.renderbufferStorage(r.RENDERBUFFER,r.DEPTH_COMPONENT24,d,h),r.bindFramebuffer(r.FRAMEBUFFER,p),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,f,0),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.RENDERBUFFER,b),r.clearColor(0,0,0,0),r.viewport(0,0,d,h),r.disable(r.BLEND),r.disable(r.CULL_FACE),r.enable(r.DEPTH_TEST),r.depthMask(!0),r.clear(r.COLOR_BUFFER_BIT|r.DEPTH_BUFFER_BIT);let x=this.use(this.prog("snap",su,ou,1));r.uniform1i(x.map,14),s.forEach((m,u)=>{let g=e.models.find(y=>y.key===m),v=g.high;r.viewport(u*h,0,h,h),r.uniform2f(x.size,Math.max(g.r*2,v*.3),v),r.activeTexture(r.TEXTURE14),r.bindTexture(r.TEXTURE_2D,t[m]);for(let y of g.prims){let T=this.mesh([[0,y.pos,3],[1,y.nrm,3],[2,y.uv,2]],y.idx);r.bindVertexArray(T.v),r.drawElements(r.TRIANGLES,T.n,T.type,0),T.bufs.forEach(E=>r.deleteBuffer(E)),r.deleteVertexArray(T.v)}}),this.tex(f,()=>{}),r.deleteFramebuffer(p),r.deleteRenderbuffer(b),i.far={n:o,map:f,many:s.length,m:a(this.mesh([[0,new Float32Array([-.5,0,.5,0,.5,1,-.5,1]),2],[3,c,4,1],[4,l,3,1]],new Uint16Array([0,1,2,0,2,3])))}}copies(i,e){let t=this.g;t.bindVertexArray(i.v),t.drawElementsInstanced(t.TRIANGLES,i.n,i.type,0,e)}shade(i){let e=this.g,t=this.wideT;e.bindFramebuffer(e.FRAMEBUFFER,t.f),e.viewport(0,0,t.n,t.n),e.enable(e.DEPTH_TEST),e.depthFunc(e.LESS),e.depthMask(!0),e.disable(e.CULL_FACE),e.disable(e.BLEND),e.clear(e.DEPTH_BUFFER_BIT);let n=this.use(this.prog("shade",xr,ru,1));e.uniformMatrix4fv(n.cam,!1,i.wide),e.uniform1i(n.map,14),e.activeTexture(e.TEXTURE14);for(let a of i.models)e.bindTexture(e.TEXTURE_2D,a.map),this.copies(a.m,a.n);this.shaded=i}light(i,e,t,n){let a=this.g,r=s0[e.sky],s=e.W;a.uniformMatrix4fv(i.cam,!1,t),a.uniform3fv(i.eye,n),a.uniform3fv(i.sunDir,e.sun),a.uniform3fv(i.sunCol,r.sun);let o=s.soft||1;a.uniform3fv(i.upCol,r.up.map(l=>l*o)),a.uniform3fv(i.downCol,r.down.map(l=>l*o)),a.uniform1f(i.turn,Kd);let c=s.fog||r.fog;a.uniform1f(i.fogA,c[0]),a.uniform1f(i.fogB,c[1]),a.uniform1f(i.fogMost,c[2]??r.most),a.uniform1f(i.gain,s.gain??r.gain),a.uniform4fv(i.airCol,s.air||[0,0,0,0]),a.uniform3fv(i.ember,s.ember?[.95,.3,.08]:s.glow?[.16,.1,.34]:[0,0,0]),a.uniformMatrix4fv(i.wideM,!1,e.wide),a.uniform4f(i.shadeK,3.2,2.2*this.wideT.n/4096,.0012,8e-4*4096/this.wideT.n),a.uniform1i(i.sky,13),a.uniform1i(i.wideMap,12),a.uniform1i(i.map,14)}paint(i,e,t,n,a){let r=this.g,s=this.V.samples>1?Math.min(4,r.getParameter(r.MAX_SAMPLES)):0,o=this.pics;if(!o||o.w!==e||o.h!==t){o&&([o.c,o.d,o.o].forEach(p=>r.deleteTexture(p)),[o.f,o.fo,o.m].forEach(p=>p&&r.deleteFramebuffer(p)),[o.mc,o.md].forEach(p=>p&&r.deleteRenderbuffer(p)),this.old=null),o=this.pics={w:e,h:t,c:r.createTexture(),d:r.createTexture(),o:r.createTexture(),f:r.createFramebuffer(),fo:r.createFramebuffer()};for(let p of[o.c,o.o])this.tex(p,()=>r.texImage2D(r.TEXTURE_2D,0,r.RGBA8,e,t,0,r.RGBA,r.UNSIGNED_BYTE,null),{plain:1});this.tex(o.d,()=>r.texImage2D(r.TEXTURE_2D,0,r.DEPTH_COMPONENT24,e,t,0,r.DEPTH_COMPONENT,r.UNSIGNED_INT,null),{plain:1,near:1});for(let[p,b]of[[o.f,o.c],[o.fo,o.o]])r.bindFramebuffer(r.FRAMEBUFFER,p),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,b,0),p===o.f&&r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,o.d,0);if(s){o.m=r.createFramebuffer(),o.mc=r.createRenderbuffer(),o.md=r.createRenderbuffer(),r.bindFramebuffer(r.FRAMEBUFFER,o.m);for(let[p,b,x]of[[o.mc,r.RGBA8,r.COLOR_ATTACHMENT0],[o.md,r.DEPTH_COMPONENT24,r.DEPTH_ATTACHMENT]])r.bindRenderbuffer(r.RENDERBUFFER,p),r.renderbufferStorageMultisample(r.RENDERBUFFER,s,b,e,t),r.framebufferRenderbuffer(r.FRAMEBUFFER,x,r.RENDERBUFFER,p)}}this.shaded!==i&&this.shade(i),r.bindFramebuffer(r.FRAMEBUFFER,o.m||o.f),r.viewport(0,0,e,t),r.enable(r.DEPTH_TEST),r.depthFunc(r.LESS),r.depthMask(!0),r.disable(r.BLEND),r.disable(r.CULL_FACE),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT|r.DEPTH_BUFFER_BIT);let c=(p,b)=>{r.activeTexture(r.TEXTURE0+p),r.bindTexture(r.TEXTURE_2D,b)},l=(...p)=>{let b=this.use(this.prog(...p));return this.light(b,i,n,a),b},h=i.W;c(13,this.skies[i.sky]),c(12,this.wideT.t);let d;d=l("land",tu,nu);let f=i.tiles;[["base",f.base],["path",f.path],["second",f.second||f.base],["rock",f.rock]].forEach(([p,b],x)=>{c(8+x,b),r.uniform1i(d[p],8+x)}),r.uniform3fv(d.tint,h.tint||[1,1,1]),r.uniform3f(d.snowCol,.62,.67,.76),r.uniform1f(d.strata,h.strata?1:0),r.uniform3f(d.strataA,.62,.55,.52),r.uniform3f(d.strataB,1.35,1.2,1.05),r.bindVertexArray(i.ground.v),r.drawElements(r.TRIANGLES,i.ground.n,i.ground.type,0),i.water&&(d=l("water",iu,au),r.uniform1f(d.time,7),r.uniform1f(d.lava,i.water.lava?1:0),r.uniform3fv(d.deep,i.water.sea?[.035,.16,.2]:[.04,.11,.12]),r.bindVertexArray(i.water.m.v),r.drawElements(r.TRIANGLES,6,i.water.m.type,0));for(let p of[!1,!0]){let b=i.models.filter(x=>x.cut===p);if(b.length){d=l("model"+p,xr,bl(p));for(let x of b)c(14,x.map),r.uniform1f(d.glow,x.glow),r.uniform1f(d.soft,x.soft),r.uniform2f(d.leaf,...h.leaf||[1,0]),this.copies(x.m,x.n)}}i.grass&&(l("grass",hu,du),c(14,i.grass.map),this.copies(i.grass.m,i.grass.n)),i.far&&(d=l("woods",cu,lu),r.uniform1f(d.many,i.far.many),r.uniform2f(d.leaf,...h.leaf||[1,0]),c(14,i.far.map),this.copies(i.far.m,i.far.n)),d=l("sky",Vi,eu),r.uniformMatrix4fv(d.inv,!1,Float32Array.from(mu(n))),r.depthFunc(r.LEQUAL),r.depthMask(!1),r.bindVertexArray(this.none),r.drawArrays(r.TRIANGLES,0,3),r.depthMask(!0),r.depthFunc(r.LESS),o.m&&(r.bindFramebuffer(r.READ_FRAMEBUFFER,o.m),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,o.f),r.blitFramebuffer(0,0,e,t,0,0,e,t,r.COLOR_BUFFER_BIT|r.DEPTH_BUFFER_BIT,r.NEAREST))}dark(i,e,t){let n=this.g,a=this.V,r=this.nearT,s=wo([e[0],t*.86,e[1]],i.sun,12,t,24);n.bindFramebuffer(n.FRAMEBUFFER,r.f),n.viewport(0,0,r.n,r.n),n.enable(n.DEPTH_TEST),n.depthMask(!0),n.depthFunc(n.LESS),n.clear(n.DEPTH_BUFFER_BIT);let o=this.use(this.prog("dark",uu,fu,1));n.uniformMatrix4fv(o.cam,!1,s),n.uniform1i(o.bones,3),n.uniform1i(o.map,14),n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_2D,a.bones),n.activeTexture(n.TEXTURE14),n.bindTexture(n.TEXTURE_2D,null),n.uniform1f(o.cut,0);for(let c of a.meshes)c.off||c.on!=null||a.only&&!c.shoe||c.head&&a.hatless||(n.bindVertexArray(c.v),n.drawElements(n.TRIANGLES,c.n,n.UNSIGNED_INT,0));if(a.face&&!a.only)for(let c of a.face){let l=a.tex[c.pic+":color"];!l||c.see&&c.kind!==4||c.kind===3||(n.uniform1f(o.cut,c.kind===4?.45:c.cut||0),n.bindTexture(n.TEXTURE_2D,l),n.bindVertexArray(c.v),n.drawElements(n.TRIANGLES,c.n,n.UNSIGNED_INT,0))}return s}lay(i,e,t,n,a,r,s,{feet:o,big:c,mid:l,scale:h=1}){let d=this.g,f=Math.max(2,Math.round(t*h)),p=Math.max(2,Math.round(n*h)),b=[i.id,i.sky,f,p,...a].join();(this.key!==b||!this.pics)&&(this.paint(i,f,p,a,r),this.key=b,this.painted=(this.painted||0)+1);let x=Math.max(1.3*c,Math.min(2.4,1.3*c+l[2]*.4)),m=this.dark(i,l,x);d.bindFramebuffer(d.FRAMEBUFFER,e),d.viewport(0,0,t,n);let u=this.pics;this.old&&s<1&&this.ghost(e,t,n,1);let g=this.use(this.prog("lay",Vi,pu,1));[["pic",u.c],["deep",u.d],["nearMap",this.nearT.t]].forEach(([v,y],T)=>{d.activeTexture(d.TEXTURE12+T),d.bindTexture(d.TEXTURE_2D,y),d.uniform1i(g[v],12+T)}),d.uniformMatrix4fv(g.inv,!1,Float32Array.from(mu(a))),d.uniformMatrix4fv(g.nearM,!1,m),d.uniform3fv(g.feet,o),d.uniform3f(g.look,l[0],l[1],0),d.uniform1f(g.amount,s),d.uniform1f(g.big,c),d.uniform1f(g.sunK,.92),d.uniform1f(g.blur,5*this.nearT.n/1280),s<1?(d.enable(d.BLEND),d.blendFuncSeparate(d.SRC_ALPHA,d.ONE_MINUS_SRC_ALPHA,d.ZERO,d.ONE)):d.disable(d.BLEND),d.depthFunc(d.ALWAYS),d.bindVertexArray(this.none),d.drawArrays(d.TRIANGLES,0,3),this.back()}ghost(i,e,t,n){let a=this.g;a.bindFramebuffer(a.FRAMEBUFFER,i),a.viewport(0,0,e,t);let r=this.use(this.prog("flat",Vi,yl,1));a.uniform1i(r.pic,14),a.uniform1f(r.amount,n),a.activeTexture(a.TEXTURE14),a.bindTexture(a.TEXTURE_2D,this.pics.o),a.depthMask(!1),a.disable(a.DEPTH_TEST),a.enable(a.BLEND),a.blendFuncSeparate(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA,a.ZERO,a.ONE),a.bindVertexArray(this.none),a.drawArrays(a.TRIANGLES,0,3),this.back()}warm(){this.prog("land",tu,nu),this.prog("water",iu,au),this.prog("modelfalse",xr,bl(!1)),this.prog("modeltrue",xr,bl(!0)),this.prog("grass",hu,du),this.prog("woods",cu,lu),this.prog("sky",Vi,eu),this.prog("snap",su,ou,1),this.prog("shade",xr,ru,1),this.prog("dark",uu,fu,1),this.prog("lay",Vi,pu,1),this.prog("flat",Vi,yl,1)}async ready(){let i=this.g.getExtension("KHR_parallel_shader_compile");if(i)for(let e=0;e<200&&!Object.values(this.P).every(t=>this.g.getProgramParameter(t.p,i.COMPLETION_STATUS_KHR));e++)await new Promise(t=>setTimeout(t,40))}freeze(i,e,t){let n=this.g,a=this.pics;if(!a){this.old=!1;return}let r=(s,o)=>{let c=this.use(this.prog("flat",Vi,yl,1));n.uniform1i(c.pic,14),n.uniform1f(c.amount,o),n.activeTexture(n.TEXTURE14),n.bindTexture(n.TEXTURE_2D,s),n.bindVertexArray(this.none),n.drawArrays(n.TRIANGLES,0,3)};n.bindFramebuffer(n.FRAMEBUFFER,a.fo),n.viewport(0,0,a.w,a.h),this.old||(n.clearColor(...t,1),n.clear(n.COLOR_BUFFER_BIT)),n.depthMask(!1),n.disable(n.DEPTH_TEST),n.enable(n.BLEND),n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE),e>0&&e<1&&(this.one||=n.createTexture(),this.tex(this.one,()=>n.texImage2D(n.TEXTURE_2D,0,n.RGBA8,1,1,0,n.RGBA,n.UNSIGNED_BYTE,new Uint8Array([...t.map(s=>Math.round(s*255)),255])),{plain:1}),r(this.one,1-e)),i>0&&r(a.c,i),n.bindFramebuffer(n.FRAMEBUFFER,null),this.back(),this.old=!0}},Rt=(i,e={})=>({k:"pl"+i,tree:1,p:e}),Qn=(i,e={})=>({k:"pl"+i,p:e}),st=(i,e={})=>({k:"tr"+i,p:e}),u0=[{id:"forest",name:"Forest",suits:"humans",sky:"day",sun:52,look:"mossy",tint:[1.04,1.06,.86],fog:[34,105,.95],air:[.6,.72,.5,.88],soft:1.2,leaf:[2.5,.3],fall:{deep:7,from:6,to:90},hills:[{amp:9,size:46,from:22,to:90,lift:.25},{amp:40,size:170,from:90,to:300,lift:.4,sides:.6}],mounts:[{amp:110,size:320,from:240,to:600,sharp:1.2,gap:.7,wide:[.05,.4]}],path:{wide:1.25,pts:[[182,60],[188,20],[160,7],[80,4.4],[32,9],[8,24],[350,50],[3,95]]},cover:{rock:[.62,1]},rockTone:"#5f7868",models:{oak:1,birch:1,pine:1,spruce:1,fern:1,rocks:1,crag:1},near:{trees:[["oak",-30,13,9],["birch",-17,21,9],["pine",29,14,12],["oak",17,25,11],["spruce",42,12,10],["birch",62,13,9],["pine",-52,13,12],["oak",84,14,10],["spruce",-76,12,11],["oak",-100,14,10],["birch",106,13,9],["pine",128,14,12],["oak",-108,19,10],["birch",-166,15,9],["oak",150,15,11],["pine",172,17,12]],rocks:[["rocks",-34,7,.7],["crag",52,9,.9],["crag",-100,10.5,1],["rocks",135,8,.8]],herbs:["fern"],low:64},woods:{keys:["oak","birch","pine","oak","spruce"],n:5200,size:60,lift:.3,tall:[9,16],top:130,from:19,open:9,sunny:70},tufts:{n:9500,flowers:["#f2ead8","#e8d35a","#c8a0dc"],share:.09}},{id:"valley",name:"Mountain valley",suits:"humans",sky:"day",sun:52,look:"meadow",tint:[1,1,.96],fall:{deep:15,from:5,to:150},hills:[{amp:9,size:70,from:40,to:170,lift:.1},{amp:34,size:190,from:150,to:420,lift:.25,sides:.4}],mounts:[{amp:138,size:330,from:240,to:620,sharp:1.15,gap:.55,turn:-8,wide:[.05,.5]}],path:{wide:1.15,pts:[[172,60],[168,18],[200,7],[270,4.2],[325,7.5],[342,18],[5,42],[350,78],[8,130],[1,200]]},stream:{wide:7,level:-19.5,deep:2.2,pts:[[-88,330],[-52,170],[-14,118],[22,150],[30,260],[14,420]]},cover:{second:{size:26,lift:-.12},rock:[.62,1.05],high:[52,88],snow:[78,112]},second:["grass","dry"],rockTone:"#8a8d8f",models:{oak:Rt("oak",{season:"summer"}),birch:Rt("birch",{season:"summer"}),pine:Rt("pine"),fern:Qn("fern"),lavender:Qn("lavender"),rocks:st("boulders"),stone:st("boulders",{count:1,width:2,depth:2,height:1.2}),crag:st("outcrop",{width:4.2,height:2.6})},near:{trees:[["birch",-28,13,7.5],["oak",33,17,9],["birch",24,27,7],["oak",-52,20,9.5],["birch",118,15,8],["oak",-130,17,9]],rocks:[["rocks",-34,6.4,.62],["stone",29,7.4,.6],["crag",58,14,1],["crag",-100,15,1.1]],herbs:["lavender","fern"],low:30},woods:{keys:["oak","pine","birch"],n:2600,size:75,lift:-.02,tall:[8,14],top:105},tufts:{n:9e3,flowers:["#f2ead8","#e8d35a","#c78ad0"],share:.13}},{id:"cliffs",name:"Coast at sunset",suits:"humans",sky:"sunset",sun:38,look:"chalk",tint:[.98,.98,.95],fall:{deep:5,from:8,to:60},hills:[{amp:26,size:90,from:30,to:150,lift:.3,only:"up",sides:.1}],mounts:[{amp:55,size:260,from:220,to:560,sharp:1.2,gap:0,wide:[1.2,1.9]}],sea:{away:30,bay:16,level:-7.5,turn:-14,islands:[{at:[-24,330],r:74,h:74},{at:[11,520],r:120,h:96},{at:[30,240],r:26,h:34}]},path:{wide:1.1,pts:[[160,50],[150,16],[115,6.5],[60,5.5],[32,13],[40,24],[18,33]]},cover:{rock:[.5,.85]},rockTone:"#8c7f70",models:{palm:Rt("palm"),olive:Rt("olive",{season:"summer"}),lavender:Qn("lavender"),rose:Qn("rose"),arch:st("arch",{width:7.5,height:5.4,depth:2}),rocks:st("boulders"),crag:st("outcrop",{width:4.2,height:2.4})},near:{trees:[["olive",34,14,5.6],["olive",-46,13,5],["palm",-30,25,8],["palm",-36,29,9.5],["olive",130,15,6],["palm",-120,18,9]],rocks:[["rocks",-33,7.5,.7],["crag",48,11,.9],["crag",-75,15,1.1],["arch",22,52,3.1],["crag",-9,43,2.2]],herbs:["lavender","rose"],low:26},woods:{keys:["olive","palm"],n:900,size:55,lift:-.06,tall:[5,9],top:90},tufts:{n:8e3,flowers:["#f7efe2","#e8909a"],share:.1}},{id:"peaks",name:"Snowy peaks",suits:"humans",sky:"day",sun:60,look:"snow",tint:[.8,.82,.86],fall:{deep:20,from:5.5,to:190},hills:[{amp:16,size:90,from:50,to:200,lift:.1}],mounts:[{amp:193,size:300,from:190,to:560,sharp:1.1,gap:.6,turn:10,wide:[.06,.5]}],bare:{size:7,lift:-.52},cover:{rock:[.55,.9]},rockTone:"#6f7683",path:{wide:.9,pts:[[180,40],[170,12],[215,5],[290,4.4],[336,10],[350,26],[4,60],[352,110]]},models:{spruce:Rt("spruce"),pine:Rt("pine"),rocks:st("boulders"),crag:st("outcrop",{width:4.4,height:2.8}),cliff:st("cliff",{width:6,height:4.6,depth:2.4})},near:{trees:[["spruce",-31,15,9],["spruce",-38,19,11],["pine",32,19,10],["spruce",41,14,8],["spruce",60,17,10],["pine",-115,16,10],["spruce",125,17,9]],rocks:[["rocks",30,7.4,.7],["crag",-52,10,.9],["crag",74,14,1.3],["crag",-86,14,1.2]],herbs:[],low:0},woods:{keys:["spruce","pine"],n:3400,size:80,lift:.04,tall:[8,15],top:90},tufts:{n:420,flowers:[],share:0}},{id:"autumn",name:"Autumn woods",suits:"humans",sky:"sunset",sun:48,look:"autumn",tint:[.74,.9,1.1],fall:{deep:10,from:5.5,to:110},hills:[{amp:13,size:60,from:30,to:130,lift:.2},{amp:50,size:200,from:140,to:420,lift:.35,sides:.5}],mounts:[{amp:78,size:330,from:300,to:640,sharp:1.2}],path:{wide:1.3,pts:[[176,60],[170,20],[205,7],[285,4],[330,9],[352,24],[8,48],[355,90],[6,150]]},stream:{wide:6,level:-10.6,deep:2,pts:[[-85,200],[-40,96],[-8,78],[28,92],[50,190]]},cover:{second:{size:16,lift:.02},rock:[.6,1]},second:["dirt","earth"],rockTone:"#6d6a66",models:{maple:Rt("maple",{season:"autumn"}),oak:Rt("oak",{season:"autumn"}),birch:Rt("birch",{season:"autumn"}),fern:Qn("fern"),blueberry:Qn("blueberry"),rocks:st("boulders",{moss:.5}),crag:st("outcrop",{width:4,height:2.4,moss:.5})},near:{trees:[["maple",-27,12.5,8],["birch",-40,11,8.5],["maple",28,15,9],["oak",44,12,8.5],["birch",19,24,8],["maple",-17,30,9],["oak",70,13,9],["maple",-80,13,9],["birch",110,12,9],["oak",-125,13,9],["maple",160,15,9]],rocks:[["rocks",31,6.8,.62],["crag",-36,8.2,.8],["crag",90,11,1]],herbs:["fern","blueberry"],low:40},woods:{keys:["maple","oak","birch"],n:5200,size:60,lift:.16,tall:[8,14],top:130,from:26},tufts:{n:6e3,flowers:["#d98b3a","#c2552e"],share:.3}},{id:"mesas",name:"Red mesas",suits:"both",sky:"sunset",sun:44,look:"redrock",fall:{deep:12,from:5.5,to:130},hills:[{amp:7,size:60,from:30,to:140,lift:.1}],mounts:[{amp:87,size:420,from:330,to:660,sharp:.9,steps:4}],mesas:[{at:[-19,235],r:48,h:49},{at:[23,310],r:40,h:63},{at:[35,180],r:20,h:30},{at:[-48,190],r:34,h:38},{at:[100,210],r:55,h:46},{at:[175,240],r:60,h:53},{at:[-120,220],r:45,h:42}],path:{wide:1.3,pts:[[178,60],[175,20],[215,7],[280,4.6],[325,9],[350,24],[6,55],[352,110],[3,190]]},cover:{second:{size:20,lift:-.1},rock:[.55,.9]},second:["dirt","clay"],rockTone:"#b2532f",strata:1,models:{aloe:Qn("aloe"),dead:Rt("olive",{season:"winter",weathered:.8}),arch:st("arch",{width:8,height:5.6,depth:2.1}),spires:st("spires",{width:4.4,height:5.6,count:3,depth:1.8}),rocks:st("boulders"),crag:st("ledges",{width:5,height:2.4,depth:3.4})},near:{trees:[["dead",31,13,4.6],["dead",-110,14,5]],rocks:[["rocks",-32,7,.7],["crag",40,11,.9],["spires",-30,34,2],["arch",17,70,3.8],["spires",95,26,1.6],["crag",-85,13,1],["spires",-150,30,1.8]],herbs:["aloe"],low:26},tufts:{n:1500,flowers:[],share:0}},{id:"lava",name:"Lava fields",suits:"fantasy",sky:"night",sun:40,look:"lava",ember:1,fall:{deep:10,from:5.5,to:100},hills:[{amp:8,size:45,from:24,to:110,lift:.1}],mounts:[{amp:120,size:300,from:170,to:520,sharp:1.3,gap:.5,turn:14,wide:[.04,.4]}],stream:{lava:1,wide:5.5,bank:2.6,level:-9.4,deep:1.6,pts:[[-78,160],[-36,66],[-9,52],[14,64],[27,110],[12,170],[15,320]]},bare:{size:9,lift:-.05},cover:{rock:[.5,.85]},rockTone:"#3a3432",models:{dead:Rt("oak",{season:"winter",weathered:.8}),arch:st("arch",{width:7.5,height:5.4,depth:2,glow:.58}),spires:st("spires",{width:4.6,height:6,count:4,depth:1.8,glow:.68}),rocks:st("boulders",{glow:.55}),crag:st("outcrop",{width:4.2,height:2.6,glow:.58}),cliff:st("cliff",{width:6,height:5,depth:2.4,glow:.6})},near:{trees:[["dead",-29,13,6],["dead",47,12,5.4],["dead",105,14,6],["dead",-120,15,6]],rocks:[["rocks",30,6.8,.7],["crag",-45,8.5,.9],["spires",26,24,1.5],["arch",-19,44,2.8],["cliff",66,18,1.3],["spires",-70,20,1.4],["crag",150,13,1.2],["spires",33,60,3]],herbs:[],low:0},tufts:{n:260,flowers:[],share:0}},{id:"moonwood",name:"Moonlit woods",suits:"fantasy",sky:"night",sun:46,look:"mossy",fall:{deep:11,from:5.5,to:110},hills:[{amp:14,size:60,from:30,to:140,lift:.15}],mounts:[{amp:120,size:320,from:230,to:600,sharp:1.25,gap:.6,wide:[.05,.4]}],path:{wide:1.2,pts:[[182,60],[188,20],[160,7],[80,4.4],[32,9],[8,24],[350,50],[3,95]]},stream:{wide:10,level:-12.2,deep:2,pts:[[-88,230],[-44,104],[-6,90],[34,108],[66,230]]},cover:{rock:[.6,1]},rockTone:"#5f7868",models:{pine:Rt("pine"),spruce:Rt("spruce"),willow:Rt("willow",{season:"summer"}),fern:Qn("fern"),stones:st("spires",{width:5.4,height:3.2,count:5,depth:1.1}),rocks:st("boulders"),crag:st("outcrop",{width:4,height:2.4})},near:{trees:[["willow",-31,16,8],["pine",29,14,10],["spruce",40,12,9],["pine",21,28,11],["spruce",-20,34,11],["pine",-75,13,10],["spruce",82,13,10],["pine",135,14,10],["spruce",-130,14,10]],rocks:[["rocks",-33,6.8,.65],["stones",15,20,1],["crag",55,9.5,.9],["crag",-100,11,1]],herbs:["fern"],low:40},woods:{keys:["pine","spruce"],n:5200,size:60,lift:.14,tall:[9,16],top:120,from:26},tufts:{n:7500,flowers:["#9fd8ff"],share:.06}},{id:"crystals",name:"Crystal hollow",suits:"fantasy",sky:"night",sun:50,look:"violet",tint:[.8,.86,.95],glow:1,fall:{deep:11,from:5.5,to:110},hills:[{amp:10,size:50,from:26,to:120,lift:.15}],mounts:[{amp:129,size:260,from:190,to:540,sharp:1.4,gap:.5,turn:-10,wide:[.04,.4]}],path:{wide:1.2,pts:[[182,60],[188,20],[160,7],[80,4.4],[30,9],[6,24],[350,50],[3,95]]},stream:{wide:9,level:-12.6,deep:2,pts:[[-88,230],[-44,104],[-6,84],[34,100],[66,230]]},cover:{rock:[.55,.95]},rockTone:"#5a4a80",models:{willow:Rt("willow",{season:"summer",leafColor:"violet"}),blossom:Rt("blossom",{season:"spring"}),lavender:Qn("lavender"),gems:st("crystals",{tone:"teal",width:3,height:3.2,depth:2.6}),gems2:st("crystals",{tone:"candy",width:2.6,height:2.2,depth:2.4}),rocks:st("boulders"),arch:st("arch",{width:7.5,height:5.4,depth:2})},near:{trees:[["blossom",-30,15,7],["willow",33,17,8],["blossom",24,30,8],["willow",-60,15,8],["blossom",100,14,7],["willow",-125,15,8]],rocks:[["gems",27,9.5,1],["gems2",-32,7.2,.7],["gems",-17,32,2.2],["arch",13,48,2.8],["gems2",62,10,1],["rocks",-80,9,.8],["gems",150,13,1.2]],herbs:["lavender"],low:34},woods:{keys:["willow","blossom"],n:1600,size:55,lift:-.04,tall:[7,12],top:100},tufts:{n:7500,flowers:["#8fe0d8","#f0a8d8"],share:.16}}],yu=Object.fromEntries(u0.map(i=>[i.id,i]));var vl="/asset-studio/characters/",xu=12,f0=new Float32Array(15).fill(32),p0=new nt().makeTranslation(0,-.001,0),m0=new nt().makeTranslation(0,-.043,0),g0=new nt;async function b0(i,e){let t=e.worker=new Worker(vl+"land-make.js",{name:"Grug mountain valley"});try{let n=await new Promise((r,s)=>{let o=(l,h)=>{clearTimeout(c),l(h)},c=setTimeout(()=>o(s,Error("The valley took too long to generate.")),45e3);t.onerror=l=>o(s,Error(l.message||"The terrain worker could not start.")),t.onmessage=({data:l})=>l.error?o(s,Error(l.error)):o(r,l),e.cancel=()=>o(s,Error("Terrain cancelled")),t.postMessage({id:1,world:"valley",seed:xu,kit:new URL(vl+"land/valley.kit",location.origin).href,reach:i?46:75,grass:i?.6:1})}),a=n.tufts;if(a){let r=0;for(let s=0;s<a.n;s++){let o=s*4;if(!(Math.abs(a.at[o])<3.02&&Math.abs(a.at[o+2])<2.34)){for(let[c,l]of[[a.at,4],[a.size,4],[a.up,3]])c.copyWithin(r*l,s*l,s*l+l);r++}}a.n=r}return n}finally{t.terminate(),e.worker=e.cancel=null}}async function y0(i,e){let t=await fetch(vl+"land/day.webp",{signal:e});if(!t.ok)throw Error("Missing native daylight panorama");let n=i?{resizeWidth:2048,resizeHeight:1024,resizeQuality:"high"}:{};return createImageBitmap(await t.blob(),{colorSpaceConversion:"none",...n})}function x0(i){for(let e of Object.values(i?.tiles||{}))e.close();for(let e of i?.models||[])e.img.close()}var _l=class extends bu{silhouette(e,t){let n=this.g,a=[],r=[],s=o=>{let c=o.geometry,l=c.attributes.position;if(!l||o.material?.transparent)return;o.updateWorldMatrix(!0,!1);let h=l.clone().applyMatrix4(o.matrixWorld),d=a.length/3;for(let f of h.array)a.push(f);if(c.index)for(let f of c.index.array)r.push(d+f);else for(let f=0;f<l.count;f++)r.push(d+f)};e.traverseVisible(o=>{o.isMesh&&s(o)});for(let o of t.values())s(o.children[0]);this.local&&this.dropLocal(),r.length&&(this.local=this.mesh([[0,new Float32Array(a),3]],new Uint32Array(r))),this.mapDirty=!0}dropLocal(){let e=this.g;this.local.bufs.forEach(t=>e.deleteBuffer(t)),e.deleteVertexArray(this.local.v),this.local=null}dark(e){let t=this.g,n=this.nearT;if(t.enable(t.DEPTH_TEST),t.depthMask(!0),t.depthFunc(t.LESS),this.mapDirty||!this.nearMatrix){this.mapDirty=!1;let a=this.nearMatrix=wo([0,1.2,0],e.sun,12,5.4,24);if(t.bindFramebuffer(t.FRAMEBUFFER,n.f),t.viewport(0,0,n.n,n.n),t.disable(t.CULL_FACE),t.disable(t.BLEND),t.clear(t.DEPTH_BUFFER_BIT),this.local){let r=this.use(this.prog("groundContact","layout(location=0) in vec3 p; uniform mat4 cam; void main(){gl_Position=cam*vec4(p,1.);}","void main(){}",!0));t.uniformMatrix4fv(r.cam,!1,a),t.bindVertexArray(this.local.v),t.drawElements(t.TRIANGLES,this.local.n,this.local.type,0)}}return this.nearMatrix}dispose(){let e=this.g;this.local&&this.dropLocal(),this.field&&this.free(this.field);for(let n of Object.values(this.P))e.deleteProgram(n.p);for(let n of Object.values(this.skies))e.deleteTexture(n);e.deleteVertexArray(this.none);for(let n of[this.nearT,this.wideT])e.deleteTexture(n.t),e.deleteFramebuffer(n.f);let t=this.pics;if(t){for(let n of[t.f,t.m,t.fo])n&&e.deleteFramebuffer(n);for(let n of[t.c,t.d,t.o])e.deleteTexture(n);for(let n of[t.mc,t.md])n&&e.deleteRenderbuffer(n)}}};function So(i){i.resetState();let e=i.getContext();e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.disable(e.SCISSOR_TEST)}var Eo=class{constructor(e,{shot:t=!1,small:n=!1}={}){this.renderer=e,this.small=n,this.shot=t,this.controller=new AbortController,this.loading=this.init()}async init(){let e=this.renderer,t=e.getContext(),n=this.small,a=await Promise.allSettled([b0(n,this),y0(n,this.controller.signal)]),r=a[0].value,s=a[1].value;try{if(this.closed)return;for(let c of a)if(c.status==="rejected")throw c.reason;if(t.isContextLost())return;So(e);let o=this.gl=new _l({g:t,bones:null,samples:this.shot?4:1,fine:t.getExtension("EXT_texture_filter_anisotropic")},{small:n||!this.shot});o.sky("day",s),o.field=o.load(r,yu.valley,"day"),this.stats={source:"Grug valley",seed:xu,ground:r.ground.idx.length/3,models:Object.fromEntries(r.models.map(c=>[c.key,c.n])),far:r.far?.n,grass:r.tufts?.n,tiles:Object.keys(r.tiles),shadow:o.wideT.n},this.loaded=!0}finally{s?.close(),x0(r),this.closed||So(e)}}draw(e,t,n,a,r,s=!1){if(!this.loaded||this.closed)return!1;let o=this.renderer,c=o.getContext(),l=this.gl,h=c.drawingBufferWidth,d=c.drawingBufferHeight,f=g0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).multiply(r?p0:m0),p=e.position.toArray();p[1]+=r?.001:.043;let b=this.shot?1:Math.min(1,(this.small?875:1450)/Math.max(h,d))*(s?this.small?.7:.85:1);try{So(o),(a||!l.nearMatrix)&&l.silhouette(t,n),l.lay(l.field,null,h,d,f.elements,p,1,{feet:f0,big:2,mid:[0,0,0],scale:b})}finally{So(o)}return!0}dispose(){this.closed=!0,this.cancel?.(),this.controller.abort(),this.gl&&(this.gl.dispose(),this.gl=null),this.loaded=!1}};var vr=new B;function hn(i,e,t,n,a,r){let s=2*Math.PI*a/4,o=Math.max(r-2*a,0),c=Math.PI/4;vr.copy(e),vr[n]=0,vr.normalize();let l=.5*s/(s+o),h=1-vr.angleTo(i)/c;return Math.sign(vr[t])===1?h*l:o/(s+o)+l+l*(1-h)}var To=class i extends Tn{constructor(e=1,t=1,n=1,a=2,r=.1){let s=a*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,s,s,s),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:a,radius:r},s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new B,l=new B,h=new B(e,t,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,b=d.length/6,x=new B,m=.5/s;for(let u=0,g=0;u<d.length;u+=3,g+=2)switch(c.fromArray(d,u),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),d[u+0]=h.x*Math.sign(c.x)+l.x*r,d[u+1]=h.y*Math.sign(c.y)+l.y*r,d[u+2]=h.z*Math.sign(c.z)+l.z*r,f[u+0]=l.x,f[u+1]=l.y,f[u+2]=l.z,Math.floor(u/b)){case 0:x.set(1,0,0),p[g+0]=hn(x,l,"z","y",r,n),p[g+1]=1-hn(x,l,"y","z",r,t);break;case 1:x.set(-1,0,0),p[g+0]=1-hn(x,l,"z","y",r,n),p[g+1]=1-hn(x,l,"y","z",r,t);break;case 2:x.set(0,1,0),p[g+0]=1-hn(x,l,"x","z",r,e),p[g+1]=hn(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),p[g+0]=1-hn(x,l,"x","z",r,e),p[g+1]=1-hn(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),p[g+0]=1-hn(x,l,"x","y",r,e),p[g+1]=1-hn(x,l,"y","x",r,t);break;case 5:x.set(0,0,-1),p[g+0]=hn(x,l,"x","y",r,e),p[g+1]=1-hn(x,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Sl={honey:["#f4d9ac","#f6eee3","#b5c8ab","#e8b475","#df815c","#ecd6b7"],sea:["#b5ded8","#d4e8e2","#9fcdc8","#dceae6","#387f82","#f2cd87"],lemon:["#f8e1ae","#f3db9f","#fbedd4","#e5b577","#798b58","#ffe1ac"],leaf:["#d7e8cc","#faf3dd","#a4c3ab","#dfb779","#eab05b","#d4d0ac"],dusk:["#d4ccdf","#dabac3","#caa199","#738051","#b18ecb","#6e9267"],orange:["#fed0a8","#df9369","#fae4b8","#e6b874","#3c766d","#e7b45d"],rose:["#f5d7cd","#eebdab","#fff0d7","#e3a577","#a74355","#e3b391"],sky:["#c5e1eb","#f8e5b5","#92bbce","#e3b978","#e58664","#f2d49b"],spring:["#d4e6ca","#dbd7b5","#c8c5a6","#92ae54","#f1ba92","#9aaa59"],terra:["#f7dabd","#d8845f","#ebbe96","#dc9d6b","#995433","#be714b"]},Un=i=>Sl[i?.look]?.[0]||"#efefef",Ml=Math.PI;function v0(i){return new fi({color:i,roughness:.93,metalness:0})}function _r(i,e,t,n,a,r){let s=new St(e,typeof t=="object"?t:v0(t));return s.position.set(n,a,r),s.receiveShadow=!0,i.add(s),s}function pt(i,e,t,n,a,r,s,o,c=0){return _r(i,c?new To(e,t,n,2,c):new Tn(e,t,n),o,a,r,s)}function _0(i,e,t,n,a,r,s){let o=_r(i,new rr(e/2,e/2,.009,72),s,n,a,r);return o.scale.z=t/e,o}function M0(i,e,t,n){let r=document.createElement("canvas");r.width=r.height=512;let s=r.getContext("2d"),o=i,c=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296;if(s.fillStyle=e?"#f0f0e5":"#a46c49",s.fillRect(0,0,512,512),e)for(let h=0;h<10;h++)for(let d=0;d<8;d++)s.fillStyle=(h+d)%2?"#ebeee3":"#c2d8ce",s.fillRect(h*51.2+.7,d*64+.7,50,62.6);else for(let h=0;h<18;h++){let d=h*512/18;for(let f=-c()*150;f<512;){let p=110+c()*100;s.fillStyle=t,s.fillRect(f+.5,d+.4,p-.7,512/18-.55),s.fillStyle=c()<.5?"#fff2cf":"#9a694d",s.globalAlpha=c()*.17,s.fillRect(f+.5,d+.4,p-.7,512/18-.55),s.globalAlpha=1;for(let b=0;b<17;b++)s.fillStyle=c()<.5?"#9965421f":"#fffce735",s.fillRect(f+c()*p,d+c()*28,c()*54,c()*.85);f+=p}}let l=new nr(r);return l.colorSpace=Ct,l.anisotropy=4,new fi({map:l,roughness:1})}function w0(i,e,t,n){let[a,r,s,o,c,l]=e,h=2.68,d=-t/2,f=-n/2,p=new zt,b=new zt;p.name="rear",b.name="west",i.add(p,b),pt(p,t+.12,h,.12,0,h/2,f-.06,s),pt(p,t+.12,.1,.15,0,h+.018,f-.06,"#faf0dc"),pt(p,t,.15,.065,0,.08,f+.023,"#f4e8d4"),pt(p,t,.035,.067,0,.86,f+.025,"#fef5df");for(let x=d+.1;x<t/2;x+=.245)pt(p,.012,.7,.026,x,.49,f+.012,"#fff2d8");pt(b,.12,h,n,d-.06,h/2,0,r),pt(b,.15,.1,n,d-.06,h+.018,0,"#faf0dc"),pt(b,.06,.15,n,d+.025,.08,0,"#fff0de"),pt(b,.16,h+.06,.065,d-.055,h/2,n/2,"#f4e8d4"),pt(p,.09,h+.06,.16,t/2,h/2,f-.065,"#f4e8d4"),pt(b,.063,.035,n,d+.024,.86,0,"#fff9e9");for(let x=f+.16;x<n/2;x+=.245)pt(b,.028,.7,.012,d+.011,.49,x,"#fff3df");return p}function wl(i,e,t,n,a,r,s){let o=new zt;o.position.set(e,t,n),o.scale.setScalar(a),i.add(o),pt(o,.88,1.07,.062,0,0,0,"#986442"),pt(o,.81,1,.028,0,0,.036,"#fffae8");let c=(l,h,d,f,p,b=0,x=.059)=>{let m=_r(o,new va(1,32),p,l,h,x);m.scale.set(d,f,1),m.rotation.z=b};if(s===1)c(-.15,.18,.151,.151,r[4]),pt(o,.607,.057,.016,0,-.268,.053,r[3]),c(.071,-.051,.224,.165,"#698854",0,.066),c(-.126,-.116,.17,.1,"#94ae6a",0,.07);else{pt(o,.022,.596,.01,0,-.021,.059,"#487453");for(let l=0;l<3;l++)c(.105,.229-l*.181,.137,.057,l===0?r[4]:"#487648",.52,.073+l*.006),c(-.107,.184-l*.184,.13,.065,"#739966",-.49,.073+l*.006);c(0,.331,.055,.092,"#ebb963")}}function S0(i,e,t){let n=(a,r,s)=>_r(i,new va(a,64),r,e,1.73,t+s);n(.67,"#ab7a4a",.05),n(.624,"#c3dcdd",.065);for(let a of[0,.13]){let r=pt(i,.042,.69,.02,e-.19+a,1.79,t+.08,"#f3f4ec");r.rotation.z=-.64}}function Ao(i,e,t,n,a,r,s,o){if(o)for(let[c,l]of[1,.94,.89,.82,.78,.69,.66].entries())_0(i,e*l,t*l,n,.006+c*.0014,a,c%2?s:r);else{pt(i,e,.008,t,n,.004,a,r);for(let c of[-1,1]){for(let l of[.08,.14,.184])pt(i,.018,.011,t-.06,n+c*(e/2-l),.007,a,s);for(let l=0;l<26;l++)pt(i,.081,.008,.023,n+c*(e/2+.035),.007,a+(l-12.5)*t/26,s)}}}function vu(i,e=!1){let t=new zt;if(t.name="Context only",!i)return t;let n=Sl[i.look]||Sl.honey,a=i.kind==="Outdoors",r=5.6,s=4.28,[o,c,l,h,d,f]=n;if(!a){pt(t,r+.12,.163,s+.12,0,-.088,0,"#b48258",.027);let p=_r(t,new Jn(r+.02,s+.02),M0(1227,i.id==="bathroom"||i.id==="laundry",h,f),0,-5e-5,0);p.rotation.x=-Ml/2;let b=w0(t,n,r,s);if(i.id==="bathroom")S0(b,-.76,-s/2);else if(i.id==="gallery")for(let x of[-1.42,-.23,1.02]){let m=pt(b,.205,.205,.032,x,2.31,-2.11,"#f6e8c9");m.rotation.z=Ml/4;let u=pt(b,.119,.119,.04,x,2.31,-2.1,"#ab793a");u.rotation.z=Ml/4}else if(i.id==="kitchen")for(let x=0;x<3;x++){let m=-1.29+x*.664;pt(b,.638,.73,.26,m,2.031,-1.995,"#f5f1d8",.022),pt(b,.12,.026,.042,m,1.78,-1.85,"#b18a58")}else{let x=i.id==="knitting"||i.id==="display"||i.id==="ceramics"?1.59:-.35;i.id==="display"&&wl(b,-1.62,1.81,-2.1,.78,n,1),wl(b,x-.535,1.865,-2.1,.905,n,1),i.id!=="knitting"&&wl(b,x+.457,1.84,-2.1,.86,n,2)}i.id==="lounge"?Ao(t,3.16,1.88,.02,.61,"#f6deb7","#b67854",!1):i.id==="bedroom"?Ao(t,3.25,1.85,-.24,.7,"#f9eada","#ad684d",!1):i.id==="bathroom"||i.id==="laundry"?Ao(t,1.42,1.02,.65,.985,"#ffd57d","#f6f1df",!1):Ao(t,2.59,2.41,0,.435,i.id==="display"?"#ec9b63":"#f1d6af","#fff0da",!0)}return t}var E0=Float32Array.from({length:256},(i,e)=>Kl(e/255)),T0=Uint8Array.from({length:4097},(i,e)=>Ql(e/4096)),A0=i=>T0[Math.max(0,Math.min(4096,Math.round(i*4096)))];function _u(i,e){return e===33071?Math.max(0,Math.min(.99999999,i)):e===33648?Math.min(.99999999,1-Math.abs((i%2+2)%2-1)):i-Math.floor(i)}var Mr=class{constructor(e){this.canvas=e,this.ctx=e.getContext("2d")}set(e){this.parts=e}draw(e,t,n,a,r,s,o,c=null){let l=Math.round(n*r),h=Math.round(a*r);if(!l||!h)return;let d=this.ctx;(!this.img||this.canvas.width!==l||this.canvas.height!==h)&&(this.canvas.width=l,this.canvas.height=h,this.img=d.createImageData(l,h),this.depth=new Float32Array(l*h));let f=this.img.data,p=this.depth;f.fill(0),p.fill(1/0);let b=c?c.hide?[c.part]:[...this.parts,c.part]:this.parts;for(let x of b){let m=c?.part===x,u=(m?c.proj:e).elements,g=(m?c.view:t).elements,v=(!m&&o?-1:1)/Math.hypot(g[0],g[1],g[2]),{positions:y,normals:T,indices:E,colors:A,alpha:R,uvs:w,material:M}=x,C=M.image,P=M.preview&&!M.preview.unlit&&!M.preview.maps.emissive?M.preview.emissive.map(D=>D*M.preview.intensity):null,L=new Float32Array(y.length),z=new Float32Array(y.length);for(let D=0;D<y.length;D+=3){let H=y[D],Y=y[D+1],V=y[D+2],K=T[D],ie=T[D+1],de=T[D+2];L[D]=(u[0]*H+u[4]*Y+u[8]*V+u[12]+1)*l*.5,L[D+1]=(1-u[1]*H-u[5]*Y-u[9]*V-u[13])*h*.5,L[D+2]=u[2]*H+u[6]*Y+u[10]*V+u[14];let Me=v*(g[0]*K+g[4]*ie+g[8]*de),Le=v*(g[1]*K+g[5]*ie+g[9]*de),Ve=v*(g[2]*K+g[6]*ie+g[10]*de),ze=M.preview?.unlit?1:.5+.14*Le+.64*Math.max(0,-.49*Me+.7*Le+.52*Ve)+.19*Math.max(0,.8*Me+.45*Le-.42*Ve);for(let X=0;X<3;X++)z[D+X]=(A?A[D+X]:1)*M.base[X]*ze}for(let D=0;D<E.length;D+=3){let H=E[D]*3,Y=E[D+1]*3,V=E[D+2]*3,K=L[H],ie=L[H+1],de=L[Y],Me=L[Y+1],Le=L[V],Ve=L[V+1],ze=de-K,X=Me-ie,Z=Le-K,me=Ve-ie,Ae=ze*me-X*Z;if(Math.abs(Ae)<1e-7||!M.double&&(o?Ae<0:Ae>0))continue;let we=Math.max(0,Math.floor(Math.min(K,de,Le))),We=Math.max(0,Math.floor(Math.min(ie,Me,Ve))),At=Math.min(l-1,Math.floor(Math.max(K,de,Le))),U=Math.min(h-1,Math.floor(Math.max(ie,Me,Ve))),ct=s&&!m?.9*r/Math.sqrt(Math.abs(Ae)):0;for(let Ne=We;Ne<=U;Ne++)for(let Ie=we;Ie<=At;Ie++){let be=Ie+.5-K,at=Ne+.5-ie,ue=(be*me-at*Z)/Ae,Re=(at*ze-be*X)/Ae,lt=1-ue-Re;if(ue<0||Re<0||lt<0)continue;let dt=Ne*l+Ie,I=lt*L[H+2]+ue*L[Y+2]+Re*L[V+2];if(I>=p[dt])continue;let _=dt*4,O=0;if(C){let j=E[D]*2,fe=E[D+1]*2,ae=E[D+2]*2,xe=_u(lt*w[j]+ue*w[fe]+Re*w[ae],M.wrapS),_e=_u(lt*w[j+1]+ue*w[fe+1]+Re*w[ae+1],M.wrapT);O=4*(Math.floor(xe*C.width)+Math.floor(_e*C.height)*C.width)}let q=1;if(M.mode==="MASK"||M.mode==="BLEND"){let fe=(R?lt*R[E[D]]+ue*R[E[D+1]]+Re*R[E[D+2]]:1)*M.opacity*(C?C.data[O+3]/255:1);if(M.mode==="MASK"?fe<M.cutoff:fe<.003)continue;M.mode==="BLEND"&&(q=fe)}p[dt]=I;let $=s&&!m&&Math.min(lt,ue,Re)<ct;for(let j=0;j<3;j++){let fe=lt*z[H+j]+ue*z[Y+j]+Re*z[V+j];f[_+j]=$?37:A0(fe*(C?E0[C.data[O+j]]:1)+(P?.[j]??0))}f[_+3]=Math.round(q*255)}}}d.putImageData(this.img,0,0)}dispose(){this.parts=[],this.img=null,this.depth=null}};var Mu=Math.PI/180,Io=(i,e,t)=>Math.max(e,Math.min(t,i));function Ra(i){let e=new Set;i.traverse(t=>{t.geometry?.dispose(),t.material&&e.add(t.material)});for(let t of e)t.map?.dispose(),t.dispose();i.removeFromParent()}function I0(i){let e=new Jt;for(let[r,s,o]of[["position",i.positions,3],["normal",i.normals,3],["uv",i.uvs,2]])e.setAttribute(r,new Dt(s,o));e.setIndex(new Dt(i.indices,1));let t=new ya(i.bitmap.data,i.bitmap.width,i.bitmap.height);t.colorSpace=Ct,t.magFilter=Yt,t.minFilter=In,t.anisotropy=4,t.generateMipmaps=!0,t.needsUpdate=!0;let n=new fi({map:t,roughness:.91,metalness:0}),a=new St(e,n);return a.castShadow=a.receiveShadow=!0,a.userData.item=i,a}var El;function C0(i,e){if(!El){let r=new Uint8Array(36864);for(let s=0;s<96;s++)for(let o=0;o<96;o++){let c=4*(o+s*96);r[c]=56,r[c+1]=36,r[c+2]=24,r[c+3]=Math.round(81*Math.max(0,1-((o-96*.5)**2+(s-96*.5)**2)/(9216*.25))**2)}El=r}let t=new ya(El,96,96);t.magFilter=t.minFilter=Yt,t.colorSpace=Ct,t.needsUpdate=!0;let n=new St(new Jn(Math.max(.18,i*1.55),Math.max(.18,e*1.52)),new Yn({transparent:!0,depthWrite:!1,map:t}));return n.rotation.x=-Math.PI/2,n.position.y=.021,n.renderOrder=1,n}function R0(i){let e=[];return i.updateMatrixWorld(!0),i.traverseVisible(t=>{if(!t.isMesh||t.material?.transparent)return;let n=t.geometry.clone().applyMatrix4(t.matrixWorld),a=n.attributes,r=t.material.map?.image,{r:s,g:o,b:c}=t.material.color,l=r?.data?r:null;if(!l&&r?.getContext){let h=r.getContext("2d").getImageData(0,0,r.width,r.height);l={width:r.width,height:r.height,data:h.data}}e.push({positions:a.position.array,normals:a.normal.array,uvs:a.uv?.array,indices:n.index?.array||Uint32Array.from({length:a.position.count},(h,d)=>d),material:{base:[s,o,c],image:l,wrapS:33071,wrapT:33071}}),n.dispose()}),e}var Co=class{constructor(e,t={}){this.canvas=e,this.options=t,this.shot=t.shot,this.scene=new tr,this.ortho=this.camera=new gi(-1,1,1,-1,.025,90),this.wide=new Nt(36,1,2.1,1400),this.small=!this.shot&&(matchMedia("(pointer:coarse)").matches||navigator.deviceMemory<4||navigator.hardwareConcurrency<4),this.objects=new Map,this.target=new B(0,.99,0),this.size=1,this.zoom=1,this.yaw=.59,this.pitch=.47,this.dirty=!0;let n;try{n=e.getContext("webgl2",{alpha:!0,antialias:!0,preserveDrawingBuffer:!!this.shot,powerPreference:"low-power"})}catch{}if(n){let a=this.render=new _o({canvas:e,context:n,antialias:!0,alpha:!0,preserveDrawingBuffer:!!this.shot});a.shadowMap.enabled=!0,a.shadowMap.type=Es,a.shadowMap.autoUpdate=!1;let r=this.sun=new _a(16774364,1.92);r.position.set(3.25,7,4.7),r.castShadow=!0;let s=this.shot?2048:matchMedia("(pointer:coarse)").matches?768:1280;r.shadow.mapSize.set(s,s),Object.assign(r.shadow.camera,{left:-4.4,right:4.4,bottom:-4.4,top:4.4,near:.1,far:20}),r.shadow.bias=-28e-5,r.shadow.normalBias=.007;let o=this.bounce=new _a(16774639,.79);o.position.set(-3.7,3,2);let c=this.sky=new lr(16775921,16770261,1.68);this.scene.add(r,c,o),this.restore=()=>{this.land?.dispose(),this.land=null,this.dirty=!0,this.setDef&&this.prepareWorld(),this.draw()},e.addEventListener("webglcontextrestored",this.restore)}else this.cpu=new Mr(e);this.shot||(this.resize=new ResizeObserver(()=>this.draw()),this.resize.observe(e),this.bind())}prepareWorld(){if(!this.render||this.options.transparent)return;if(clearTimeout(this.release),this.land)return this.land.loading;this.canvas.dataset.valley="loading";let e=this.land=new Eo(this.render,{shot:this.shot,small:this.small});return e.loading.then(()=>{this.land!==e||!e.loaded||(this.dirty=!0,this.canvas.dataset.valley="ready",this.shot||this.draw())}).catch(t=>this.fallback(e,t)),e.loading}fallback(e,t){this.land===e&&(console.warn("Grug valley unavailable",t),e.dispose(),this.land=null,this.canvas.dataset.valley="unavailable",this.dirty=!0,this.shot||this.draw())}clear(){clearTimeout(this.release),this.land&&!this.shot&&(this.release=setTimeout(()=>{this.background||(this.land?.dispose(),this.land=null)},45e3)),this.background&&Ra(this.background),this.background=null,this.clearGuide();for(let e of this.objects.values())Ra(e);this.objects.clear(),this.dirty=!0}set(e,t,n=!0,a="scene"){let r=e!==this.setDef||a!==this.mode;this.setDef=e,this.mode=a,e&&this.prepareWorld(),this.camera=e&&this.render?this.wide:this.ortho,this.render&&(this.sky.intensity=e?.kind==="Outdoors"?1.91:1.68,e?(this.sun.position.set(-5.42,5.78,5.42),this.bounce.position.set(4,3,3)):(this.sun.position.set(3.25,7,4.7),this.bounce.position.set(-3.7,3,2))),(r||!this.background)&&(this.background&&Ra(this.background),this.background=vu(e,!!this.cpu||!this.shot&&(matchMedia("(pointer:coarse)").matches||navigator.deviceMemory<=2)),this.scene.add(this.background),this.scene.background=this.options.transparent?null:new He(Un(e)));let s=new Set;this.photos=t;for(let{r:o,m:c}of t){if(!c)continue;s.add(o.key);let l=this.objects.get(o.key);if(!l||l.userData.m!==c){l&&Ra(l),l=new zt,l.userData={m:c,key:o.key};let h=I0(c);h.userData.key=o.key,l.add(h,C0(c.dims[0],c.dims[2])),this.objects.set(o.key,l),this.scene.add(l)}l.position.set(e?o.x:0,0,e?o.z:0),l.rotation.y=e?o.turn*Mu:0}for(let[o,c]of this.objects)s.has(o)||(Ra(c),this.objects.delete(o));this.dirty=!0,this.clearGuide(),this.extent=t[0]?.m?.dims||[1,1,1],n||r?this.reset():this.draw()}reset(){let e=this.setDef;this.zoom=1,this.yaw=e?e.kind==="Outdoors"?.25:e.id==="gallery"?.29:e.id==="bathroom"?.32:.39:this.mode==="surface"?.19:.56,this.pitch=e?this.render?e.id==="gems"?.208:e.kind==="Outdoors"?.16:.167:.43:this.mode==="surface"?.37:.28,this.aim(),this.draw()}aim(){let e=this.setDef,[t,n,a]=this.extent||[1,1,1];this.target.set(e&&this.render&&e.kind!=="Outdoors"?-.15:0,e?this.render?e.id==="grove"?1.26:e.kind==="Outdoors"?.93:1.44:e.kind==="Outdoors"?.78:.99:n*.48,0),this.size=e?7.08:Math.max(t,n,a,.09)}changeZoom(e){this.zoom=Io(this.zoom*e,.59,3.6),this.draw()}focus(e){e&&(this.pitch=.56,this.yaw=.23,this.target.set(e.x,e.y+.08,e.z),this.zoom=Math.min(3,Math.max(1.15,this.size/(e.width*1.1))),this.draw())}clearGuide(){this.guide&&(Ra(this.guide),this.guide=null,this.dirty=!0)}showPlane(e,t){if(this.clearGuide(),!e){this.draw();return}let n=this.guide=new zt;this.scene.add(n);let a=[],r=e.width/e.cols,s=e.depth/e.rows;for(let l=0;l<e.cells.length;l++)if(e.cells[l]){let h=e.x-e.width/2+l%e.cols*r,d=e.z-e.depth/2+Math.floor(l/e.cols)*s;a.push(h,0,d,h,0,d+s,h+r,0,d,h+r,0,d,h,0,d+s,h+r,0,d+s)}let o=new Jt;o.setAttribute("position",new _t(a,3));let c=new St(o,new Yn({color:10216248,transparent:!0,opacity:.25,depthWrite:!1,side:an}));if(c.position.y=e.y+.006,n.add(c),t){let l=new St(new sr(.048,.067,36),new Yn({color:4615687,side:an,depthTest:!1,transparent:!0,depthWrite:!1}));l.rotation.x=-Math.PI/2,l.position.set(t[0],t[1]+.012,t[2]),l.renderOrder=10,n.add(l)}this.draw()}atPoint(e){let t=this.canvas.getBoundingClientRect(),n=new Ge((e.clientX-t.x)/t.width*2-1,1-(e.clientY-t.y)/t.height*2),a=new hr;if(a.setFromCamera(n,this.camera),this.guide){let s=a.intersectObject(this.guide.children[0],!1)[0];if(s){this.options.onPlace?.(s.point);return}}let r=a.intersectObjects([...this.objects.values()].map(s=>s.children[0]),!1)[0];r&&this.options.onPick?.(r.object.userData.key)}bind(){let e=this.canvas,t=null,n=null,a=new Map;e.onpointerdown=r=>{if(!(r.button>0)){if(e.setPointerCapture(r.pointerId),a.set(r.pointerId,[r.clientX,r.clientY]),a.size>1){t=null,n=null;return}t={x:r.clientX,y:r.clientY,t:this.yaw,p:this.pitch,d:0}}},e.onpointermove=r=>{if(!a.has(r.pointerId))return;if(a.set(r.pointerId,[r.clientX,r.clientY]),this.moving=!0,a.size===2){let[c,l]=[...a.values()],h=Math.hypot(c[0]-l[0],c[1]-l[1]);n&&h>1&&this.changeZoom(h/n),n=h;return}if(!t)return;let s=r.clientX-t.x,o=r.clientY-t.y;t.d=Math.max(t.d,Math.hypot(s,o)),t.d>4&&(this.yaw=t.t-s*.009,this.pitch=Io(t.p+o*.007,.06,1.42),this.draw())},e.onpointerup=r=>{t&&t.d<5&&this.atPoint(r),t=null,a.delete(r.pointerId),n=null,this.rest()},e.onpointercancel=r=>{t=null,a.delete(r.pointerId),n=null,this.rest()},e.onwheel=r=>{!r.ctrlKey&&!e.matches(":focus")||(r.preventDefault(),this.changeZoom(Math.exp(-r.deltaY*.0015)))},e.onkeydown=r=>{switch(r.key){case"ArrowLeft":this.yaw-=.16;break;case"ArrowRight":this.yaw+=.16;break;case"ArrowUp":this.pitch=Io(this.pitch+.12,.08,1.38);break;case"ArrowDown":this.pitch=Io(this.pitch-.12,.08,1.38);break;case"+":case"=":this.changeZoom(1.16);break;case"-":this.changeZoom(.86);break;default:return}r.preventDefault(),this.draw()}}rest(){this.moving&&(this.moving=!1,this.draw())}draw(){if(this.shot){this.paint();return}this.raf||document.hidden||(this.raf=requestAnimationFrame(()=>{this.raf=0,this.paint()}))}paint(){let e=this.shot?this.canvas.width:this.canvas.clientWidth,t=this.shot?this.canvas.height:this.canvas.clientHeight;if(!e||!t||!this.background)return;let n=this.camera,a=e/t,r=this.shot?1:Math.min(this.cpu?1:1.7,devicePixelRatio||1,1550/Math.max(e,t)),s=this.setDef?.kind==="Outdoors",o=n===this.wide?s?8.84:10.4:14,c=Math.cos(this.pitch);n.position.set(o*c*Math.sin(this.yaw),o*Math.sin(this.pitch),o*c*Math.cos(this.yaw)).add(this.target),n.lookAt(this.target);let l;if(n===this.wide){let d=Math.max(0,Math.sin(this.pitch)-.18);l=s?Math.max(this.setDef.id==="grove"?5.16:4.65,6.76/a,4.7+d*2.3):Math.max(5.86,8.57/a,5.59+d*3.65)}else if(this.setDef)l=Math.max(this.setDef.kind==="Outdoors"?5.92:6.61,9.22/a);else{let[d,f,p]=this.extent||[1,1,1],b=d*Math.abs(Math.cos(this.yaw))+p*Math.abs(Math.sin(this.yaw)),x=c*f+(p*Math.abs(Math.cos(this.yaw))+d*Math.abs(Math.sin(this.yaw)))*Math.sin(this.pitch);l=1.19*Math.max(this.size*.9,x,b/a)}l/=this.zoom,n===this.wide?(n.fov=2*Math.atan(l/(2*o))/Mu,n.aspect=a):(n.left=-l*a/2,n.right=l*a/2,n.top=l/2,n.bottom=-l/2),n.updateProjectionMatrix(),n.updateMatrixWorld(!0);let h=String(Math.cos(this.yaw)>.03)+String(Math.sin(this.yaw)>.03);h!==this.lastSide&&(this.dirty=!0,this.lastSide=h);for(let d of this.background?.children||[])d.name==="rear"&&(d.visible=Math.cos(this.yaw)>.03),d.name==="west"&&(d.visible=Math.sin(this.yaw)>.03);if(this.render){this.dirty&&(this.render.shadowMap.needsUpdate=!0),!this.shot&&(this.canvas.width!==Math.floor(e*r)||this.canvas.height!==Math.floor(t*r))?(this.render.setPixelRatio(r),this.render.setSize(e,t,!1)):this.shot&&this.render.setSize(e,t,!1);let d=!1;if(this.setDef&&this.land?.loaded)try{d=this.land.draw(n,this.background,this.objects,this.dirty,s,this.moving)}catch(f){this.fallback(this.land,f)}this.scene.background=this.options.transparent||d?null:new He(Un(this.setDef)),this.render.autoClear=!d,this.render.render(this.scene,n)}else{let d=this.background.children.filter(f=>f.visible&&f.name).map(f=>f.name).join("|");(this.dirty||this.face!==d)&&(this.cpu.set(R0(this.scene)),this.face=d),this.canvas.style.background=Un(this.setDef),this.cpu.draw(new nt().multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),n.matrixWorldInverse,e,t,r,!1,!1)}this.dirty=!1}destroy(){this.raf&&cancelAnimationFrame(this.raf),this.resize?.disconnect(),this.clear(),clearTimeout(this.release),this.restore&&this.canvas.removeEventListener("webglcontextrestored",this.restore),this.land?.dispose(),this.land=null,this.render?.dispose(),this.cpu?.dispose()}};function wu(i){let e=document.createElement("canvas"),t=200,n=160,a=t/n,[r,s,o]=i.dims,c=1.15*Math.max((.9*r+.42*o)/a,.956*s+.275*(.92*o+.42*r)),l=new gi(-c*a*.5,c*a*.5,c*.5,-c*.5,.01,75);l.position.set(3.8,s*.5+2.7,8.15),l.lookAt(0,s*.5,0),l.updateMatrixWorld(!0);let h=new Mr(e);h.set([{...i,material:{base:[1.1,1.07,1.04],image:i.bitmap,wrapS:33071,wrapT:33071}}]),h.draw(new nt().multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse),l.matrixWorldInverse,t,n,1,!1,!1),h.dispose();let d=e.getContext("2d");return d.globalCompositeOperation="destination-over",d.fillStyle="#efefef",d.fillRect(0,0,t,n),e.toDataURL("image/webp",.86)}var U0=[["Rooms","house"],["Studios","scissors"],["Gardens","sprout"],["Outdoors","tree"]],P0=[["Furniture","house"],["Housewares","box"],["Kitchen & bath","bucket_fill"],["Pantry","shopping_bag"],["Lamps","light"],["Ceramics","beaker"],["Plush figures","paw_print"],["Toys","cat"],["Knitting & sewing","scissors"],["Art studio","palette"],["Model workshop","hammer"],["Study","desktop"],["Houseplants","sprout"],["Flowers","stars"],["Trees","tree"],["Garden","sprout"],["Stone & minerals","pickaxe"],["Gems & idols","gem"]],N0={bedroom:"A patchwork bed, a bedside lamp and a late-night mug.",gallery:"Three decorative swords on wooden stands, with a bench and a cluster of crystals.",bathroom:"A tidy vanity, soft towels and an almost spotless clawfoot tub.",kitchen:"Breakfast for two, with a few jars to spare.",plants:"Six potted plants for the sunniest spot in the house.",gems:"A pocket-sized quarry of crystals, stones and carved idols.",lounge:"A spot in the sun for a sofa and a very good book.",knitting:"Colourful yarn, a favourite chair and a project on the go.",display:"A shelf of soft friends. Assemble it your way.",grove:"Blossoms, bamboo and a bench beneath the branches.",ceramics:"A potter\u2019s workspace, from wheel to glazed vase.",sew:"A corner for fabric, thread and small repairs.",laundry:"A place to fold, sort and put everything away."},Su={Rooms:"At home",Studios:"Hobbies & craft",Gardens:"Plant rooms",Outdoors:"Outside"};function Eu(i,e){let t=Object.values(i.items),n=[0,12,2,7,3,4,6,5,1],a="sets",r="",s="",o="featured",c=0,l=24,h=t.map(u=>{let g=jo(i,u.id),v=Mi(g,i);return{k:u,r:g,title:v,words:[v,u.name,u.category,u.group,u.words,u.id].join(" ")}});for(let u of Bt)u.keywords=[u.name,u.title,u.room,u.search,...u.items.flatMap(g=>[i.items[g.id].name,g.label,...(g.items||[]).map(v=>i.items[v.id].name)])].join(" ");function d(){let u=(v,y,T,E,A=0,R="")=>`<button data-section="${y}" data-value="${Xe(v)}" class="aisle ${R}" aria-pressed="${!s&&r===v&&a===y}">${Qe(E==="light"?"stars":E)}<span>${Xe(T)}</span>${A?" <small>"+A+"</small>":""}</button>`,g=`<h3>Collections</h3>${u("","sets","All room sets","grid_fine",Bt.length,"parent")}${U0.map(([v,y])=>u(v,"sets",Su[v],y,Bt.filter(T=>T.kind===v).length)).join("")}
  <button class="design-card" data-piece="dshelves"><img width="768" height="576" alt="" src="./media/display-single.webp"><span>Build a cabinet ${Qe("arrow_right")}</span></button>
  <h3>Individual pieces</h3>${u("","pieces","All pieces","cube",t.length,"parent")}${P0.map(([v,y])=>u(v,"pieces",v,y,t.filter(T=>T.category===v).length)).join("")}`;se("#aisles").innerHTML=g,se("#filter-groups").innerHTML=g}function f(){let u=Bt[n[c]];if(r||s||a!=="sets"){se("#feature").innerHTML="";return}se("#feature").innerHTML=`<article class="hero" style="--pic:${Un(u)}">
   <div class="info"><span class="eyebrow">Sims 4 d\xE9cor &nbsp;/&nbsp; Set ${u.number}</span>
   <h2>${Xe(u.title)}</h2><p>${Xe(N0[u.id])}</p>
   <button class="btn black" data-set="${u.id}">Explore ${u.items.length} pieces ${Qe("arrow_right")}</button>
   <div class="pager">${On("arrow_left","Previous room",'data-step="-1"')}<span>${u.name}</span>${On("arrow_right","Next room",'data-step="1"')}</div></div>
   <button class="feature-art" data-set="${u.id}" aria-label="Explore ${Xe(u.name)}"><img src="./media/${u.id}.webp?v=valley03" width="768" height="576" fetchpriority="high" alt="${Xe(u.title)}"></button>
  </article>
  <div class="strap"><span>${Qe("gift")}Free experimental studio</span><span>${Qe("box")}Static floor d\xE9cor</span><span>${Qe("beaker")}In-game placement unverified</span></div>`}function p(u){return`<button class="tile set" data-set="${u.id}"><span class="tile-art" style="background-color:${Un(u)}">${Si(u)}</span>
  <span class="tile-copy"><span class="eyebrow">${u.name} \xB7 ${u.number}</span><b>${Xe(u.title)}</b><span>${u.room} \xB7 ${u.items.length} pieces</span>${Qe("arrow_up_right")}</span></button>`}function b({k:u,r:g}){return`<button class="tile unit" data-piece="${u.id}">${Fn(u)}<span class="tile-copy">${Ba(g,i)}<span>${u.rows.length} designs</span>${Qe("arrow_up_right")}</span></button>`}function x(u=!0){u&&(l=24,d(),f());let g=Bt.filter(A=>s?qo(A.keywords,s):a==="sets"&&(!r||A.kind===r)),v=h.filter(A=>s?qo(A.words,s):a==="pieces"&&(!r||r===A.k.category));o==="featured"&&g.length>2&&g[g.length-1]?.id==="gallery"&&g.splice(1,0,g.pop()),o==="title"&&(g.sort((A,R)=>A.title.localeCompare(R.title)),v.sort((A,R)=>A.k.name.localeCompare(R.k.name))),o==="many"&&(g.sort((A,R)=>R.items.length-A.items.length),v.sort((A,R)=>R.k.rows.length-A.k.rows.length));let y=g.length+v.length,T=s?"Results":Su[r]||r||(a==="sets"?"All room sets":"All pieces");se("#heading").innerHTML=Xe(T)+" <span>"+y+"</span>",se("#order").lastElementChild.textContent=a==="pieces"?"Most designs":"Most pieces";let E=g.map(p).join("");g.length&&v.length&&(E+='<h3 class="subhead">Individual pieces</h3>'),v.length&&(E+='<div class="products">'+v.slice(0,l).map(b).join("")+"</div>"),E||(E=`<div class="nothing">${Qe("magnifying_glass")}<h3>No match in this showroom</h3>${jt("Browse all sets","grid_fine",'data-section="sets" data-value=""')}</div>`),se("#list").innerHTML=E,se("#more").innerHTML=l<v.length?jt("Show "+Math.min(24,v.length-l)+" more","plus","data-more"):""}document.addEventListener("click",u=>{let g=u.target.closest("button");if(!g||g.closest("#studio,#cart,#receipt"))return;let v=g.dataset;if("step"in v){c=(c+Number(v.step)+n.length)%n.length,f(),se('#feature [data-step="'+v.step+'"]').focus({preventScroll:!0});return}if("section"in v){a=v.section,r=v.value,s="",se("#find").value="",se("#filter-panel").close(),x(),window.scrollTo(0,0);return}if("set"in v||"piece"in v){se("#filter-panel").close(),e(v.set?Bt.find(y=>y.id===v.set):null,v.piece?jo(i,v.piece):null);return}if("more"in v){let y=l;l+=24,x(!1),Zi("#list .unit")[y]?.focus({preventScroll:!0});return}}),se("#filter").onclick=()=>$i(se("#filter-panel")),se("#find").oninput=u=>{s=kr(u.target.value),x(),window.scrollTo(0,0)},se("#order").onchange=u=>{o=u.target.value,x()},se("#ready").hidden=!1,se("#loading").hidden=!0,x();let m=new URLSearchParams(location.search).get("set");m&&Bt.some(u=>u.id===m)&&e(Bt.find(u=>u.id===m),null)}var Ro="/grug-flatpack/";var D0=new Set(["plants","hobby-pottery","hobby-sewing","hobby-knitting","hobby-painting","hobby-model-kits","hobby-aquariums","hobby-stained-glass","shelf","displays","monsters","fixtures","terrain","treasure","globes","kitchen","computers","workplaces"]),L0=new Set(["computers","displays","fixtures","hobby-aquariums","hobby-knitting","hobby-model-kits","hobby-painting","hobby-pottery","hobby-sewing","hobby-stained-glass","shelf","treasure","workplaces"]);function k0(i,e,{node:t,pos:n,nrm:a,uv:r,idx:s,set:o}){if(L0.has(i)&&t!=null){let c=e?.[t]?.pivot;if(!c||c.length!==3||!Array.from(c).every(Number.isFinite))throw Error("Invalid part pivot.");if(c[0]||c[1]||c[2]){let l=n.slice();for(let h=0;h<l.length;h+=3)l[h]+=c[0],l[h+1]+=c[1],l[h+2]+=c[2];n=l}}return{pos:n,nrm:a,uv:r,idx:s,set:o}}var Pn=[],Ua=[],F0=0,O0=matchMedia("(pointer:coarse)").matches,B0=navigator.hardwareConcurrency<=2||navigator.deviceMemory<=2,Al=B0?1:O0?2:Math.min(3,Math.max(1,(navigator.hardwareConcurrency||4)-1));function Il(i){let e=Pn.indexOf(i);e>=0&&Pn.splice(e,1),clearTimeout(i.timer),i.w.terminate()}function Tu(){for(let i of Ua.splice(0))i.fail(new DOMException("Cancelled","AbortError"));for(let i of[...Pn])i.job?.fail(new DOMException("Cancelled","AbortError")),Il(i)}function z0(i){let e=Pn.find(r=>!r.job&&r.pack===i);if(e)return e;if(Pn.length>=Al){let r=Pn.find(s=>!s.job);if(!r)return null;Il(r)}let t=i==="plants"?Ro+"greenhouse.js":"/asset-studio/gens/"+i+".js",n=new Worker(t,{name:"Grug "+i}),a={pack:i,w:n,job:null};return Pn.push(a),a}function Tl(){for(;Ua.length;){let i=Ua[0],e;try{e=z0(i.pack)}catch(r){Ua.shift(),i.fail(r);continue}if(!e)break;Ua.shift(),e.job=i;let t=e.w,n=r=>{e.job===i&&(e.job=null,Il(e),i.fail(Error(r)),Tl())};e.timer=setTimeout(()=>n("This design took too long. Try a different variation."),65e3),t.onerror=r=>{r.preventDefault(),n(r.message||"The generator could not open. Check your connection.")},t.onmessage=({data:r})=>{if(!(r.id!==i.id||e.job!==i)){if(r.err){n(r.err.split(`
`)[0]);return}if(r.ask){n("A dependent model is unavailable in this edition.");return}if(r.r)try{let{prims:s,S:o,px:c}=r.r,l={prims:s.map(h=>k0(i.pack,r.r.nodes,h)),S:o,px:c};clearTimeout(e.timer),e.job=null,Pn.splice(Pn.indexOf(e),1),Pn.push(e),i.ok(l),Tl()}catch{n("This preset has no complete painted model. Try another design.")}}};let a=i.pack==="plants";t.postMessage({id:i.id,op:"make",q:{...i.q,quick:!a,software:a,whole:!1,file:!1},wide:!1,size:1})}}async function Au(i,e){if(!D0.has(i))throw Error("Unknown generator.");return new Promise((t,n)=>{Ua.push({id:++F0,pack:i,q:e,ok:t,fail:n}),Tl()})}function Cl(i,e=new Set){if(i&&typeof i=="object")if(i instanceof ArrayBuffer)e.add(i);else if(ArrayBuffer.isView(i))e.add(i.buffer);else for(let t of Object.values(i))Cl(t,e);return[...e]}var Uo=class{constructor(e){this.lib=e,this.id=0,this.pending=new Map,this.start()}start(){let e=this.w=new Worker(Ro+"assembly.js",{name:"Grug assembly"});e.onmessage=async({data:t})=>{if(t.kind==="source"){try{let a=await Au(t.pack,t.q);e.postMessage({kind:"source",id:t.id,raw:a},Cl(a))}catch(a){e.postMessage({kind:"source",id:t.id,error:a.message})}return}let n=this.pending.get(t.id);if(n){if(t.kind==="progress"){n.progress?.(t.message);return}this.pending.delete(t.id),t.kind==="fail"?(console.warn("Flatpack:",t.error,t.where),n.fail(Error(t.error))):n.ok(t.data)}},e.onerror=t=>{t.preventDefault(),this.dispose(t.message||"The local workshop needs to restart. Try again.")},this.w.postMessage({kind:"init",lib:this.lib,lanes:Al,small:matchMedia("(pointer:coarse)").matches})}send(e,t,n){this.w||this.start();let a=++this.id,r=new Promise((s,o)=>{this.pending.set(a,{ok:s,fail:o,progress:n,kind:e}),this.w.postMessage({kind:e,id:a,...t})});return r.cancel=()=>this.cancel(a),r}preview(e,t,n=[]){return this.send("preview",{recipe:e,next:n},t)}pack(e,t){return this.send("package",{items:e},t)}cancel(e){let t=this.pending.get(e);t&&(this.pending.delete(e),t.fail(new DOMException("Cancelled","AbortError")),this.w?.postMessage({kind:"cancel",id:e}))}dispose(e="Cancelled"){for(let t of this.pending.values())t.fail(new DOMException(e,"AbortError"));this.pending.clear(),this.w?.terminate(),this.w=null,Tu()}};var vn=se("#studio"),Ul=se("#cart"),Zt=se("#controls"),ji=se("#items"),Pl=!1,vt,Do,rn,xt=null,$t=[],Ze="scene",Ir=0,yi=-1,$e={},Gt=[],Pa=null,Mt=null,wr=0,Ru=0,ot=()=>$t[Ir],Xi=()=>$t.filter(i=>i.on),Rl=(i,e,t)=>Math.min(t,Math.max(e,i)),H0=(i,e="")=>({r:Ei(i),m:null,key:null,on:!0,shot:e,error:"",before:null}),dn=(i="")=>{let e=se("#problem");e.hidden=!i,e.textContent=i};function Iu(i,e){i.dataset.default===void 0&&(i.dataset.default=i.innerHTML),i.innerHTML=e||i.dataset.default}function Er(i,e=!1){se("#status").textContent=i,se("#status").classList.toggle("working",e)}function V0(){Zi(".amount").forEach(i=>i.textContent=Gt.length)}function Nl(i,e=null,t=-1){Mt||(Lo(),Pl=!1,xt=i,yi=t,Ir=0,$t=(xt?ql(vt,xt):[e]).map(n=>H0(n)),$e={group:0,u:0,v:0,child:null,spot:"host.top"},Ze=xt?"scene":"piece",se("#project").textContent=xt?xt.title:Mi(e,vt),se("#project-type").textContent=xt?xt.name+" \xB7 "+xt.room:vt.items[e.id].category,se("#ref").textContent=xt?xt.number:"01",se("#studio [data-bag]").hidden=yi>=0,se("#still").innerHTML=xt?Si(xt):e.cabinet&&t<0?'<img src="./media/display-single.webp" width="768" height="576" alt="">':Fn(vt.items[e.id]),se("#still").hidden=!1,se("#scene").style.background=Un(xt),dn(),$i(vn),rn??=new Co(se("#room"),{onPick:G0,onPlace:j0}),rn.clear(),xt&&rn.prepareWorld(),ei(!0),qi())}function G0(i){if(Ze!=="scene"||Mt)return;let e=$t.findIndex(t=>t.r.key===i);e>=0&&Tr("piece",e)}function Tr(i,e=Ir){!$t[e]||Mt||i==="surface"&&!$t[e].m?.surfaces?.length||(Ir=e,Ze=i,i==="surface"&&($e={child:ot().r.decor[0]?.uid,spot:"host.top",u:0,v:0,group:0}),dn(),ei(!0),Da(!0),qi())}function Na(){let i=Ze==="scene"?Xi():[ot()],e=!!Mt||!i.length||i.some(n=>!n.m||n.key!==ka(n.r)||n.error)||i.some(n=>!ti(n.r.price)),t=i.length;se("#put").disabled=e,se("#take").disabled=e,se("#put").innerHTML=Qe("shopping_bag")+(yi>=0?"Save to cart":"Add "+(t||"")+" to cart"),se("#take").innerHTML=Qe("arrow_down_to_bracket")+(Mt?"Preparing\u2026":"Download .package"),se("#take").title="Export "+t+" selected "+(t===1?"object":"objects")+" as one .package",se("#disclaimer").textContent="Experimental \xB7 Static floor d\xE9cor \xB7 In-game placement unverified",se("#units").textContent=Ze==="scene"?Xi().length+" of "+$t.length:ot().m?ot().m.dims.map(n=>n.toFixed(2)).join(" \xD7 ")+" tiles":""}function ei(i=!1){let e=i?0:Zt.scrollTop,t=[...Zt.querySelectorAll("details[open]")].map(r=>r.className),n=ot();if(!n)return;if(Zt.innerHTML=Ze==="scene"?ah($t,xt,vt):Ze==="surface"?hh(n,vt,$e):lh(n,Ir,vt,xt,yi),!i)for(let r of Zt.querySelectorAll("details"))t.includes(r.className)&&(r.open=!0);let a=(r,s,o)=>`<button data-mode="${r}" aria-pressed="${Ze===r}">${Qe(o)}${Xe(s)}</button>`;se("#modes").innerHTML=(xt?a("scene","Room","house"):"")+(xt||Ze==="surface"?a("piece","Piece","cube"):'<span class="eyebrow">3D preview</span>')+(Ze!=="scene"&&n.m?.surfaces?.length?a("surface","Style surface","move"):""),xt||(se("#project").textContent=Mi(n.r,vt)),Zt.scrollTop=e,Na(),Ze==="surface"&&Qo(n,$e)}function No(){if(Ze!=="surface")return;let{plane:i,placement:e}=wn(ot(),$e);rn.showPlane(i,e?.position||[i.x+i.width*.5*$e.u,i.y,i.z+i.depth*.5*$e.v])}function Da(i=!1){let e=Ze==="scene"?Xi():[ot()],t=e.filter(a=>a.m),n=Ze==="scene"?xt:null;se("#scene").style.background=Un(n),se("#still").hidden=!!(t.length||!e.length),!t.length&&e.length&&(se("#still").innerHTML=n?Si(n):ot().r.cabinet&&yi<0?'<img src="./media/display-single.webp" alt="">':Fn(vt.items[ot().r.id])),rn.set(n,t,i,Ze),No()}function Lo(){clearTimeout(Ru),wr++,Pa?.cancel?.(),Pa=null}var Sr=i=>i.m&&i.key===ka(i.r)&&!i.error;function W0(){!vn.open||Ze!=="scene"||se("#still").hidden||(Pl=!0,Xi().some(Sr)&&Da(!1))}for(let i of["pointerdown","wheel","keydown"])se("#room").addEventListener(i,W0,{capture:!0});function qi(){if(!vn.open||Mt||Pa)return;let i=Ze==="scene"?Xi():[ot()],e=i.filter(c=>!Sr(c)&&!c.error),t=e.find(c=>!c.r.decor.length&&c.r.arrange!=="bed"&&["furniture","packshack"].includes(vt.items[c.r.id].pack))||e[0];if(!t){Na();let c=i.find(h=>h.error);if(c){dn(c.error),Er("Choose another variation");return}let l=Ze==="surface"?"Tap a surface to place":Ze==="scene"?"Drag to orbit \xB7 Select a piece":"Drag to orbit \xB7 Pinch to zoom";Er(i.length?rn.cpu?"Software preview \xB7 "+l:l:"Select a piece to add it to the room");return}let n=++wr,a=ka(t.r),r=i.filter(Sr).length,s=c=>{n===wr&&vn.open&&Er((i.length>1?r+1+"/"+i.length+" \xB7 ":"")+c,!0)};s("Generating "+Ln(t.r,vt));let o=Pa=Do.preview(t.r,s,i.filter(c=>c!==t&&!Sr(c)&&!c.error).slice(0,3).map(c=>c.r));o.then(c=>{if(!(n!==wr||!vn.open||a!==ka(t.r))){t.m=c,t.key=a,t.before=Ei(t.r),t.error="";try{t.shot=wu(c);let l=Zt.querySelector('.open-part[data-edit="'+$t.indexOf(t)+'"] .thumb');if(l){let h=new Image;h.src=t.shot,h.className="thumb",h.alt="",l.replaceWith(h)}}catch{}Ze==="surface"&&!c.surfaces.length&&(Ze="piece"),Ze!=="scene"&&ot()===t&&ei(),(Ze!=="scene"||Pl||i.every(Sr)||se("#still").hidden)&&Da(!1)}}).catch(c=>{if(c.name==="AbortError"||n!==wr)return;let l=Ln(t.r,vt)+" \xB7 "+c.message;if(t.before){let h=t.r.price;t.r=Ei(t.before),t.r.price=h,Ze==="surface"&&!t.r.decor.some(d=>d.uid===$e.child)&&($e.child=null),dn(l+" Restored the previous design.")}else t.error=l,dn(l);ei(),Da()}).finally(()=>{Pa===o&&(Pa=null,qi())}),Na()}function Nn(i,e=!1){if(Mt)return;let t=ot();Lo(),dn(),i(t.r),t.error="",t.shot="",ei(e),Er("Updating preview",!0),Ru=setTimeout(qi,65)}function Uu(i,e){if(Ze!=="surface"||Mt)return;let{c:t}=wn(ot(),$e),n={u:Math.round(Rl(i,-1,1)*100)/100,v:Math.round(Rl(e,-1,1)*100)/100};if(!t){Object.assign($e,n),Qo(ot(),$e),No();return}Nn(()=>Object.assign(t,n))}function j0(i){if(Ze!=="surface")return;let{plane:e}=wn(ot(),$e);Uu(2*(i.x-e.x)/e.width,2*(i.z-e.z)/e.depth)}function Gi(){return Ze==="surface"?wn(ot(),$e).c:ot().r}function Cu(i,e=!1){if(ot().r.decor.length>=24){dn("Up to 24 accessories fit in one display.");return}let{c:t,plane:n,slot:a}=wn(ot(),$e),r=ot().r,s=r.decor.reduce((h,d)=>Math.max(h,parseInt(d.uid.slice(1),10)),0)+1,o=t?t.u:$e.u,c=t?t.v:$e.v;t&&(o+=.48,o>.92&&(o=-.72));let l=e?Ei(t):Ji(vt,{id:i,size:Math.min(.32,Math.max(.11,n.depth*.65))},s);Object.assign(l,{uid:"p"+s,u:o,v:c,parent:a.parent,surface:n.id}),$e.child=l.uid,Nn(()=>r.decor.push(l),!0)}function X0(){let i=ot().r,e=new Set([$e.child]);for(let n of i.decor)e.has(n.parent)&&e.add(n.uid);let{c:t}=wn(ot(),$e);$e.spot=t.parent+"."+t.surface,$e.u=t.u,$e.v=t.v,$e.child=null,Nn(()=>{i.decor=i.decor.filter(n=>!e.has(n.uid))},!0)}function q0(i,e){Nn(t=>{if(i==="preset"){t.cabinet=Go(e),Wo(vt,t);return}if((i==="rows"||i==="cols")&&(e=Number(e)),t.cabinet[i]=e,i==="rows")for(let n of t.decor)n.parent==="host"&&n.surface!=="top"&&Number(n.surface.slice(1))>=e&&(n.surface="top");if(i==="cols")for(let n of t.decor)n.parent==="host"&&n.surface!=="top"&&(n.u=Rl(n.u,-.94,.94))})}function Y0(i){i==="reset"?rn.reset():rn.changeZoom(i==="in"?1.16:1/1.16)}vn.addEventListener("click",i=>{let e=i.target.closest("button");if(!e||Mt)return;let t=e.dataset;if("edit"in t&&Tr("piece",Number(t.edit)),"style"in t&&Tr("surface"),"mode"in t&&t.mode!==Ze&&Tr(t.mode),"all"in t){for(let n of $t)n.on=t.all==="true";ei(),Da(!1),qi()}"related"in t&&Nl(Bt.find(n=>n.id===t.related)),"view"in t&&Y0(t.view),"focus"in t&&rn.focus(wn(ot(),$e).plane),"tint"in t&&Nn(()=>{let n=Gi();n.tint=t.tint||null,!t.tint&&n.finish&&(n.finish="original")}),"add"in t&&Cu(t.add),"del"in t&&X0(),"copy"in t&&Cu(Gi().id,!0),"alone"in t&&Ll([ot()],"item")});Zt.addEventListener("input",i=>{let e=i.target,t=e.dataset;if("slide"in t){let n=e.closest("label").querySelector("output");n.textContent=e.value+n.dataset.unit}"price"in t&&($t[+t.price].r.price=e.valueAsNumber,Na())});Zt.addEventListener("change",i=>{if(Mt)return;let e=i.target,t=e.dataset,n=e.value;if("choose"in t){let a=$t[+t.choose];if(a.on=e.checked,!a.on&&Ze!=="scene"){Tr("scene");return}a.on&&(a.error=""),dn(),ei(),Da(!1),qi()}else if("price"in t)ti(e.valueAsNumber)||(e.value="0",$t[+t.price].r.price=0,dn("Use a whole Simoleon amount from 0 to 999,999. Reset to \xA70.")),Na();else if("frame"in t)q0(t.frame,n);else if("slide"in t)Nn(()=>{Gi()[t.slide]=Number(n)});else if("change"in t)Nn(()=>{let a=Gi();t.change==="variant"?(a.variant=Number(n),a.edits={}):a[t.change]=e.type==="checkbox"?e.checked:n});else if("param"in t)Nn(()=>{Gi().edits[t.param]=n});else if("colour"in t)Nn(()=>{Gi().tint=n});else if("who"in t)$e.child=n||null,ei(),No();else if("where"in t){$e.spot=n,$e.u=$e.v=0;let a=Gi();if(a){let[r,s]=n.split(".");Nn(()=>Object.assign(a,{parent:r,surface:s,lift:0,u:0,v:0}))}else ei(),No()}else"clutter"in t&&($e.group=Number(n),se("#clutter").innerHTML=Ko(vt,$e.group))});var Ar;Zt.addEventListener("pointerdown",i=>{let e=i.target.closest("#map canvas");!e||Mt||(e.setPointerCapture(i.pointerId),Ar=e)});Zt.addEventListener("pointerup",i=>{if(!Ar)return;let e=Ar.getBoundingClientRect();Ar=null,Uu(2*(i.clientX-e.left)/e.width-1,2*(i.clientY-e.top)/e.height-1)});Zt.addEventListener("pointercancel",()=>{Ar=null});function ko(){if(Mt)return;let i=Gt.length;se("#bag-title").textContent="Your cart \xB7 "+i,ji.innerHTML=i?`<p class="muted">${i} ${i===1?"entry":"separate entries"} in one .package. The \xA7 amounts are Simoleons.</p>
  <div class="parts">${Gt.map((e,t)=>$o(e,t,vt,!0)).join("")}</div>
  <div class="bag-tools">${jt("Keep browsing","plus","data-dismiss")}${jt("Save recipe","floppy_disk","data-recipe")}</div>
  <p class="muted">This cart only lasts for this visit. Save the recipe to reopen it here.</p>`:`<div class="nothing">${Qe("shopping_bag")}<h3>Your cart is empty</h3><p>Add a room set or choose individual pieces.</p>${jt("Browse","grid_fine","data-dismiss")}</div>`,ji.insertAdjacentHTML("beforeend",'<label class="load-json">'+Qe("folder_open")+' Open recipe<input id="read-file" type="file" accept=".json,application/json"></label>'),se("#bag-status").textContent="",se("#download").disabled=!i,$i(Ul),V0()}function J0(){if(Mt)return;let i=Ze==="scene"?Xi():[ot()];if(yi<0&&i.length+Gt.length>32){dn("One package fits up to "+32+" pieces. Download your cart or choose fewer items.");return}let e=i.map(t=>({r:Ei(t.r),shot:t.shot||""}));yi>=0?Gt[yi]=e[0]:Gt.push(...e),vn.close(),ko()}ji.addEventListener("input",i=>{let e=i.target;"bagPrice"in e.dataset&&(Gt[+e.dataset.bagPrice].r.price=e.valueAsNumber,se("#download").disabled=Gt.some(t=>!ti(t.r.price)))});ji.addEventListener("change",i=>{let e=i.target;"bagPrice"in e.dataset&&!ti(e.valueAsNumber)&&(e.value="0",Gt[+e.dataset.bagPrice].r.price=0,se("#bag-status").textContent="Use a whole Simoleon price from 0 to 999,999. Reset to \xA70.",se("#download").disabled=!1),e.id==="read-file"&&e.files?.length&&Z0(e.files[0])});ji.addEventListener("click",i=>{let e=i.target.closest("button");if(!e||Mt)return;let t=e.dataset;"bagEdit"in t&&(vn.open&&Ul.close(),Nl(null,Gt[+t.bagEdit].r,+t.bagEdit)),"remove"in t&&(Gt.splice(+t.remove,1),ko()),"recipe"in t&&Pu(Gt,"GRUG-Cart")});function Dl(i,e,t){let n=new Blob([e],{type:t}),a=document.createElement("a");a.download=i,a.href=URL.createObjectURL(n),document.body.append(a),a.click(),a.remove(),setTimeout(()=>URL.revokeObjectURL(a.href),18e4)}function Pu(i,e){let t={format:zo,version:1,generators:vt.rev,items:i.map(n=>n.r)};Dl(e+".json",JSON.stringify(t,null,2),"application/json")}async function Z0(i){try{if(i.size>15e5)throw Error("This recipe is too large.");let e=JSON.parse(await i.text());if(e?.version!==1||e.format!==zo||e.generators!==vt.rev||!Array.isArray(e.items)||!e.items.length)throw Error("Choose a GR\xDCG FLATPACK recipe made with this catalogue.");if(e.items.length+Gt.length>32)throw Error("Free up space in the cart first. One package holds "+32+" items.");let t=e.items.map(n=>({r:Jl(vt,n)}));Gt.push(...t),ko(),se("#bag-status").textContent="Added "+t.length+" saved pieces."}catch(e){se("#bag-status").textContent=e instanceof SyntaxError?"Choose a valid recipe file.":e.message}}function $0(i){return i==="cart"?"GRUG-FLATPACK-Cart":Ze==="scene"&&i!=="item"?"GRUG-FLATPACK-"+xt.id:"GRUG-FLATPACK-"+ot().r.id}var Wi=null;async function Ll(i,e){if(Mt||!i.length)return;let t=e==="cart",n=$0(e),a=n+".package",r=l=>{t?se("#bag-status").textContent=l:Er(l,!0)},s=i.map(l=>({r:Ei(l.r)}));if(s.some(l=>!ti(l.r.price)))return;Lo(),dn();let o=t?Ul:vn,c=t?se("#download"):se("#take");o.querySelector(".pay").setAttribute("aria-busy","true"),(t?ji:Zt).inert=!0,t||(se("#put").disabled=!0),c.disabled=!0,Iu(c,Qe("hourglass")+"Packing\u2026"),r("Preparing your package");try{let h=await(Mt=Do.pack(s.map(b=>b.r),r)),{bytes:d,count:f,items:p}=h;Wi={base:n,picks:s,bytes:d},Dl(a,d,"application/octet-stream"),se("#done-title").textContent="Package prepared",se("#details").innerHTML=`<div class="delivery">${Qe("delivery_box")}<div><b>${Xe(a)}</b><p>${(d.length/1048576).toFixed(2)} MB \xB7 ${f} resources</p></div></div>
   <p>${p.length} decorative ${p.length===1?"object":"objects"} \xB7 Floor placement only</p>
   <ol class="readout">${p.map(b=>`<li><span>${Xe(b.title)}</span><b>${Zl(b.price)}</b></li>`).join("")}</ol>
   <p class="note">${Qe("beaker")}<span>The package passed local file checks. In-game appearance and placement are still unverified.</span></p>
   <div class="instructions"><h3>Try it in a test save</h3><p>Move the .package into <b>Documents / Electronic Arts / The Sims 4 / Mods</b>. Enable <b>Custom Content and Mods</b> in Game Options \u2192 Other and restart the game. Script mods aren\u2019t needed.</p>
   <p>Search Build/Buy for <b>${Xe(p[0].title.split(" \xB7 ")[0])}</b>. Remove older copies before retesting a fresh export.</p></div>
   <div class="bag-tools">${jt("Download again","arrow_down_to_bracket","data-repeat","primary")}${jt("Save recipe","floppy_disk","data-remember")}</div>`,$i(se("#receipt")),se("#details").scrollTop=0,t&&(se("#bag-status").textContent="Your .package is ready.")}catch(l){l.name!=="AbortError"&&(t?se("#bag-status").textContent=l.message:dn(l.message))}finally{Mt=null,c.disabled=!1,Iu(c),o.querySelector(".pay").removeAttribute("aria-busy"),(t?ji:Zt).inert=!1,vn.open&&(Na(),qi())}}se("#details").addEventListener("click",i=>{Wi&&(i.target.closest("[data-repeat]")&&Dl(Wi.base+".package",Wi.bytes,"application/octet-stream"),i.target.closest("[data-remember]")&&Pu(Wi.picks,Wi.base))});se("#put").onclick=J0;se("#take").onclick=()=>Ll(Ze==="scene"?Xi():[ot()],"selected");se("#download").onclick=()=>Ll(Gt,"cart");for(let i of Zi("[data-bag]"))i.onclick=()=>{Mt||ko()};for(let i of Zi("dialog")){let e=()=>{if(Mt){Mt.cancel?.();return}i.close()};i.addEventListener("click",t=>{t.target.closest("[data-dismiss]")&&e()}),i.addEventListener("cancel",t=>{Mt&&(t.preventDefault(),e())}),i.addEventListener("close",()=>{i.open||(i===vn&&(Lo(),rn?.clear(),$t=[],Zt.innerHTML="",rn&&(rn.photos=[])),i.id==="receipt"&&(Wi=null),document.documentElement.classList.toggle("in-fp",!!se(".fp dialog[open]")))})}async function K0(){try{let i=await fetch("./shelf.json");if(!i.ok)throw Error("Could not load the showroom catalogue.");vt=await i.json(),Do=new Uo(vt),Eu(vt,Nl)}catch(i){se("#loading").hidden=!1,se("#loading").textContent="The showroom could not open. Reload this page to try again.",console.error(i)}}window.addEventListener("pagehide",i=>{i.persisted||(Do?.dispose(),rn?.destroy())});K0();})();
