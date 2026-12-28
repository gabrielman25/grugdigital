var Lt={orbit:[-180,180],pitch:[-30,55],distance:[3,38],altitude:[-25,35],panX:[-50,50],fov:[24,84],cutTime:[0,1800,50],xPct:[0,100],yPct:[0,100],wide:[30,100],tall:[20,85],linger:[700,5e3,100]},Ao={shot:["face","two","player","shoulder","custom"],side:["left","right"],anchor:["npc","both","player"],ease:["soft","out","linear"],echo:["off","overhead","panel","top"]},Mo=["film","reverse"],bt=()=>({film:!1,shot:"face",side:"right",anchor:"npc",orbit:22,pitch:5,distance:7,altitude:0,panX:0,fov:43,cutTime:550,ease:"soft",xPct:50,yPct:94,wide:84,tall:40,echo:"off",linger:2200,reverse:!1});function An(e){if(!e||typeof e!="object"||Array.isArray(e)||Object.getPrototypeOf(e)!==Object.prototype)return!1;let n=Object.keys(bt());return Object.keys(e).length===n.length&&n.every(t=>Object.hasOwn(e,t))&&Mo.every(t=>typeof e[t]=="boolean")&&Object.entries(Ao).every(([t,o])=>o.includes(e[t]))&&Object.entries(Lt).every(([t,[o,a,r=1]])=>Number.isInteger(e[t])&&e[t]>=o&&e[t]<=a&&(e[t]-o)%r===0)}function Mn(e){return e?.version!==1||Object.hasOwn(e,"scene")||!["panel","overhead"].includes(e.layout)?e:{...e,version:2,scene:bt()}}function jt(e,n,t){return e==="altitude"||e==="panX"?(n/10).toFixed(1)+" studs":e==="linger"||e==="cutTime"?n===0?"Instant":Number((n/1e3).toFixed(2))+" s":e==="rate"&&t===" words/s"?n/5+t:n+t}function Fn(e,n){let t=Math.max(0,Math.min(n,1));return e==="linear"?t:e==="out"?1-(1-t)**3:t*t*(3-2*t)}var tn=(e,n,t)=>Math.max(n,Math.min(t,e));function Ht(e,n,t){let o=Math.max(7,Math.min(14,Math.round(Math.min(e,n)*.035))),a=e-o*2,r=n-o*2,s=Math.min(a,Math.max(232,Math.round(a*t.wide/100))),l=Math.min(r,Math.max(126,Math.round(r*t.tall/100))),p=Math.max(0,a-s),f=Math.max(0,r-l);return{w:s,h:l,x:o+p*t.xPct/100,y:o+f*t.yPct/100,margin:o,spanX:p,spanY:f}}function Bt(e,n,t,o,a){let r=.5,s=.5,l=1,p=1;if(t==="custom"){let f=Ht(e,n,a),b=f.x/e,v=1-(f.x+f.w)/e,m=f.y/n,h=1-(f.y+f.h)/n;Math.max(b,v)>.38&&Math.max(b,v)>Math.max(m,h)?(p=Math.max(b,v),r=b>v?p*.5:1-p*.5):(l=Math.max(m,h),s=m>h?l*.5:1-l*.5)}else l=1-tn((o+20)/n,.1,.68),s=t==="panel"?l*.5:1-l*.5;return{x:tn(r,.18,.82),y:tn(s,.16,.84),freeH:Math.max(.32,l),freeW:Math.max(.32,p)}}var Vt=[{id:"apollo",name:"Apollo",author:"AdamCYounis",url:"https://lospec.com/palette-list/apollo",colors:["#172038","#253A5E","#3C5E8B","#4F8FBA","#73BED3","#A4DDDB","#19332D","#25562E","#468232","#75A743","#A8CA58","#D0DA91","#4D2B32","#7A4841","#AD7757","#C09473","#D7B594","#E7D5B3","#341C27","#602C2C","#884B2B","#BE772B","#DE9E41","#E8C170","#241527","#411D31","#752438","#A53030","#CF573C","#DA863E","#1E1D39","#402751","#7A367B","#A23E8C","#C65197","#DF84A5","#090A14","#10141F","#151D28","#202E37","#394A50","#577277","#819796","#A8B5B2","#C7CFCC","#EBEDE9"]},{id:"sweetie-16",name:"Sweetie 16",author:"GrafxKid",url:"https://lospec.com/palette-list/sweetie-16",colors:["#1A1C2C","#5D275D","#B13E53","#EF7D57","#FFCD75","#A7F070","#38B764","#257179","#29366F","#3B5DC9","#41A6F6","#73EFF7","#F4F4F4","#94B0C2","#566C86","#333C57"]},{id:"slso8",name:"SLSO8",author:"Luis Miguel Maldonado",url:"https://lospec.com/palette-list/slso8",colors:["#0D2B45","#203C56","#544E68","#8D697A","#D08159","#FFAA5E","#FFD4A3","#FFECD6"]},{id:"na16",name:"NA16",author:"Nauris",url:"https://lospec.com/palette-list/na16",colors:["#8C8FAE","#584563","#3E2137","#9A6348","#D79B7D","#F5EDBA","#C0C741","#647D34","#E4943A","#9D303B","#D26471","#70377F","#7EC4C1","#34859D","#17434B","#1F0E1C"]},{id:"endesga-32",name:"ENDESGA 32",author:"ENDESGA",url:"https://lospec.com/palette-list/endesga-32",colors:["#BE4A2F","#D77643","#EAD4AA","#E4A672","#B86F50","#733E39","#3E2731","#A22633","#E43B44","#F77622","#FEAE34","#FEE761","#63C74D","#3E8948","#265C42","#193C3E","#124E89","#0099DB","#2CE8F5","#FFFFFF","#C0CBDC","#8B9BB4","#5A6988","#3A4466","#262B44","#181425","#FF0044","#68386C","#B55088","#F6757A","#E8B796","#C28569"]}];var De=[{id:"03-mira",name:"Mira",role:"Café owner",color:"teal",triangles:9850,clips:["Idle_Loop","Idle_Talking_Loop","Walk_Loop"]},{id:"01-ben",name:"Ben",role:"Arcade host",color:"yellow",triangles:10656,clips:["Idle_Loop","Idle_Talking_Loop","Walk_Loop"]},{id:"02-cleo",name:"Cleo",role:"Skate shop owner",color:"pink",triangles:10738,clips:["Idle_Loop","Idle_Talking_Loop","Walk_Loop"]}];var fe=(e=0,n=0,t=0,o=0,a=0,r=0,s=850)=>({turn:e,nod:n,lean:t,right:o,left:a,lift:r,ms:s}),pt={breathe:[fe(-2,-2,-1,-2,1,0,1450),fe(2,2,1,2,-1,6,1450)],sway:[fe(8,1,-5,10,-12,2,1120),fe(-8,-2,5,-12,10,2,1120)],nod:[fe(0,4,0,0,0,0,430),fe(0,-15,0,4,2,1,510),fe(0,4,0,0,0,2,410),fe(0,-10,0,3,2,1,510),fe(0,4,0,0,0,0,1620)],wave:[fe(0,0,0,0,0,0,600),fe(-9,4,3,132,-5,3,380),fe(4,1,-2,99,1,5,350),fe(-8,4,2,136,-2,3,380),fe(2,2,0,94,0,2,420),fe(0,0,0,0,0,0,1700)],off:[fe(),fe()]},ht={turn:[-45,45],nod:[-35,35],lean:[-12,12],right:[-55,155],left:[-55,155],lift:[-6,12],ms:[200,4e3,10]},Eo=()=>fe(0,0,0,0,0,0,850);function Dn(e,n){let t=n%e.reduce((o,a)=>o+a.ms,0);for(let o=0;o<e.length;o++){let a=e[o],r=e[(o+1)%e.length];if(t<a.ms){let s=t/a.ms,l=s*s*(3-2*s),p=Eo();for(let f of Object.keys(p))p[f]=a[f]+(r[f]-a[f])*l;return{p,index:o}}t-=a.ms}return{p:e[0],index:0}}function En(e,n){let t=Math.PI/180;return!e.track||!n||n.len>e.lookRadius||Math.abs(n.yaw)>t*125?[0,0]:[Math.max(-e.pan*t,Math.min(e.pan*t,n.yaw)),Math.max(-e.tilt*t,Math.min(e.tilt*t,n.pitch))]}var nn={"Builder Sans":{BuilderSans:["Builder Sans","",400],BuilderSansMedium:["Builder Sans Medium","",500],BuilderSansBold:["Builder Sans Bold","",700],BuilderSansExtraBold:["Builder Sans Extra Bold","",800]},"Sans serif":{Arimo:["Arimo","arimo"],ArimoBold:["Arimo Bold","arimo",700],Highway:["Highway","oswald"],JosefinSans:["Josefin Sans","josefin-sans"],Jura:["Jura","jura"],Nunito:["Nunito","nunito"],Oswald:["Oswald","oswald"],Roboto:["Roboto","roboto"],RobotoCondensed:["Roboto Condensed","roboto-condensed"],SourceSans:["Source Sans","source-sans-pro"],SourceSansLight:["Source Sans Light","source-sans-pro",300],SourceSansItalic:["Source Sans Italic","source-sans-pro",400,"italic"],SourceSansSemibold:["Source Sans Semibold","source-sans-pro",600],SourceSansBold:["Source Sans Bold","source-sans-pro",700],TitilliumWeb:["Titillium Web","titillium-web"],Ubuntu:["Ubuntu","ubuntu"]},Serif:{Antique:["Antique","cinzel"],Bodoni:["Bodoni","bodoni-moda"],Fantasy:["Fantasy","balthazar"],Fondamento:["Fondamento","fondamento"],Garamond:["Garamond","eb-garamond"],GrenzeGotisch:["Grenze Gotisch","grenze-gotisch"],Merriweather:["Merriweather","merriweather"]},"Display & handwriting":{AmaticSC:["Amatic SC","amatic-sc"],Bangers:["Bangers","bangers"],Cartoon:["Cartoon","comic-neue"],Creepster:["Creepster","creepster"],DenkOne:["Denk One","denk-one"],FredokaOne:["Fredoka One","fredoka-one"],IndieFlower:["Indie Flower","indie-flower"],Kalam:["Kalam","kalam"],LuckiestGuy:["Luckiest Guy","luckiest-guy"],PatrickHand:["Patrick Hand","patrick-hand"],PermanentMarker:["Permanent Marker","permanent-marker"],SpecialElite:["Special Elite","special-elite"]},"Pixel, tech & mono":{Arcade:["Arcade","press-start-2p"],Code:["Code","inconsolata"],Michroma:["Michroma","michroma"],RobotoMono:["Roboto Mono","roboto-mono"],Sarpanch:["Sarpanch","sarpanch"],SciFi:["Sci Fi","orbitron"]}},on=new Map(Object.values(nn).flatMap(e=>Object.entries(e)));function Gt(e,n){let[,t,o=400,a="normal"]=on.get(n);e.style.fontFamily=t?'"Preview-'+t+'", var(--g-font)':"var(--g-font)",e.style.fontWeight=o,e.style.fontStyle=a}var Ke=e=>JSON.parse(JSON.stringify(e)),Ft=["panel","ink","accent","accentInk","choice","choiceInk","outline"],wt=[["Night","sweetie-16","1A1C2C F4F4F4 FFCD75 1A1C2C 333C57 F4F4F4 566C86"],["Peach","slso8","0D2B45 FFECD6 FFAA5E 0D2B45 203C56 FFECD6 8D697A"],["Frost","apollo","EBEDE9 172038 253A5E EBEDE9 A4DDDB 10141F 394A50"],["Orchid","na16","1F0E1C F5EDBA 7EC4C1 1F0E1C 3E2137 F5EDBA 8C8FAE"],["Moss","endesga-32","FFFFFF 193C3E 265C42 FFFFFF 193C3E FFFFFF 3E8948"]].map(([e,n,t])=>{let o=Vt.find(r=>r.id===n),a=Object.fromEntries(t.split(" ").map((r,s)=>[Ft[s],"#"+r]));if(!Object.values(a).every(r=>o.colors.includes(r)))throw Error("Unknown palette color");return{name:e,palette:o,colors:a}}),an={radius:[5,32],cool:[.5,12,.5],detect:[8,60],gap:[3,16],speed:[2,14],size:[14,26],corner:[0,26],rate:[8,80],duration:[60,600,10],amount:[1,8],lookRadius:[5,60],pan:[10,80],tilt:[0,35],response:[2,14],power:[10,150,5],tempo:[25,200,5]},Ro={idle:[...Object.keys(pt),"custom"],mode:["prompt","manual","auto"],key:["E","F","Q","R"],layout:["panel","top","overhead","custom"],reveal:["type","word","instant"],transition:["slide","pop","fade","none"],font:[...on.keys()]},zo=["plain","accent","float","shake","pulse"],lt=40,Dt=4,Pe=(e,n="",t=[],o="plain",a=0)=>({id:e,text:n,replies:t,fx:o,next:a}),ne=(e="",n=0,t=0)=>({text:e,to:n,when:t}),rn=[[Pe(1,"Welcome to the Moon Café! Hungry?",[ne("What’s on the menu?",2),ne("I saw a shooting star.",3)]),Pe(2,"We’ve got cloud cakes and a midnight cocoa. The secret ingredient? A pinch of stardust.",[ne("One cocoa, please!",4),ne("I’ll look around.",1)]),Pe(3,"It landed on our roof! See that ladder by the window?",[ne("Can I climb up?",5),ne("Tell me about the café.",2)],"float"),Pe(4,"Here you go. Make a wish before the last spark melts!",[ne("Is that star from the roof?",5,3),ne("Thank you!",0)],"pulse"),Pe(5,"Of course. The best view in town is up there. Save me a seat!",[ne("See you upstairs!",0)],"accent")],[Pe(1,"The arcade lights are on again! Want to try a game?",[ne("What’s popular?",2),ne("Why were they off?",3)]),Pe(2,"Comet Run. My best score is 812. Think you can beat it?",[ne("Watch me!",4),ne("Another time.",0)],"accent"),Pe(3,"Someone plugged the dance machine into the popcorn maker. Long story.",[ne("Show me a game.",2),ne("I’ll be back.",0)],"shake"),Pe(4,"Third cabinet on the left. Good luck!")],[Pe(1,"First day at the skatepark? I can show you around.",[ne("Where do I start?",2),ne("Show me a trick.",3)]),Pe(2,"Try the flat path behind the shop. Helmet first!",[],"plain",4),Pe(3,"Bend your knees, pop the tail, then level out. That’s an ollie!",[ne("Where can I practice?",2),ne("Got it!",0)],"float"),Pe(4,"See you at the ramps!",[ne("One more tip?",3,-3),ne("Thanks, Cleo!",0)],"accent")]];function Ut(e=0){return{version:2,scene:bt(),actor:e,speaker:De[e].name,start:1,lines:Ke(rn[e]),layout:"panel",font:"BuilderSansMedium",size:19,corner:18,colors:Ke(wt[0].colors),reveal:"type",rate:32,transition:"slide",duration:210,amount:3,reduced:!1,mode:"prompt",key:"E",action:"Talk",radius:10,cool:1.5,follow:!1,detect:21,gap:6,speed:7,track:!1,lookRadius:18,pan:56,tilt:22,response:7,idle:"breathe",power:100,tempo:100,poses:Ke(pt.breathe)}}var sn=e=>String(e).replace(/[\u0000-\u0008\u000B-\u001F\u007F\uFFFE\uFFFF\uD800-\uDFFF]/gu,"�"),Wt=(e,n,t=!0)=>typeof e=="string"&&sn(e)===e&&e.length<=n&&(!t||e.trim()!==""),Io=e=>e&&Object.getPrototypeOf(e)===Object.prototype,Mt=(e,n)=>Io(e)&&Object.keys(e).length===n.length&&n.every(t=>Object.hasOwn(e,t)),Oo=Object.keys(Ut());function ft(e,n=!1){if(!Mt(e,Oo)||e.version!==2||!Number.isInteger(e.actor)||!De[e.actor])return"Open a dialogue exported by this maker.";if(!An(e.scene))return"Check your cutscene and dialogue placement settings.";if(!Wt(e.speaker,30,!n))return"Give your NPC a name.";if(!Wt(e.action,18,!n))return"Give the talk button a label.";if(!["follow","reduced","track"].every(o=>typeof e[o]=="boolean")||!Object.entries(Ro).every(([o,a])=>a.includes(e[o])))return"Check the dialogue settings.";if(!Object.entries(an).every(([o,[a,r,s=1]])=>Number.isFinite(e[o])&&e[o]>=a&&e[o]<=r&&Number.isInteger((e[o]-a)/s))||e.detect<e.gap+2)return"Check the movement and animation ranges.";if(!Array.isArray(e.poses)||e.poses.length<2||e.poses.length>8||!e.poses.every(o=>Mt(o,Object.keys(ht))&&Object.entries(ht).every(([a,[r,s,l=1]])=>Number.isInteger(o[a])&&o[a]>=r&&o[a]<=s&&(o[a]-r)%l===0)))return"Check your idle poses.";if(!Mt(e.colors,Ft)||!Object.values(e.colors).every(o=>typeof o=="string"&&/^#[0-9A-F]{6}$/.test(o)))return"Check the hex colors.";if(!Array.isArray(e.lines)||!e.lines.length||e.lines.length>lt||!e.lines.every(o=>Mt(o,["id","text","replies","fx","next"])&&Number.isInteger(o.id)&&o.id>0&&o.id<=9999))return"Check your dialogue lines.";let t=new Set(e.lines.map(o=>o.id));if(t.size!==e.lines.length||!t.has(e.start))return"Choose a valid opening line.";for(let o of e.lines){if(!Wt(o.text,240,!n))return"Write what the NPC says on line "+o.id+".";if(!zo.includes(o.fx)||!Array.isArray(o.replies)||o.replies.length>Dt||!(o.next===0||t.has(o.next)))return"Check the links on line "+o.id+".";for(let a of o.replies){if(!Mt(a,["text","to","when"])||!Wt(a.text,55,!n)||a.text.includes(`
`))return"Fill in the player replies on line "+o.id+".";if(!(a.to===0||t.has(a.to))||!Number.isInteger(a.when)||Math.abs(a.when)===o.id||a.when!==0&&!t.has(Math.abs(a.when)))return"Check the reply links on line "+o.id+"."}}return""}function ln(e){let n=new Set,t=[e.start];for(;t.length;){let o=t.pop(),a=e.lines.find(r=>r.id===o);!a||n.has(o)||(n.add(o),a.replies.every(r=>r.when!==0)&&t.push(a.next),t.push(...a.replies.map(r=>r.to)))}return e.lines.filter(o=>!n.has(o.id)).map(o=>o.id)}function Rn(e,n){if(!(e.lines.length<2)){e.lines=e.lines.filter(t=>t.id!==n),n===e.start&&(e.start=e.lines[0].id);for(let t of e.lines){t.next===n&&(t.next=0);for(let o of t.replies)o.to===n&&(o.to=0),Math.abs(o.when)===n&&(o.when=0)}}}function zn(e,n){let t=e.replies.filter(o=>!o.when||(o.when>0?n.has(o.when):!n.has(-o.when)));return t.length?t:[ne(e.next?"Continue":"Goodbye",e.next)]}var In=e=>Math.max(...e.lines.map(n=>n.id))<9999?Math.max(...e.lines.map(n=>n.id))+1:Array.from({length:lt},(n,t)=>t+1).find(n=>!e.lines.some(t=>t.id===n));function No(e,n){let t=o=>o.slice(1).match(/../g).reduce((a,r,s)=>{let l=parseInt(r,16)/255;return a+[.2126,.7152,.0722][s]*(l<=.04045?l/12.92:((l+.055)/1.055)**2.4)},.05);return Math.max(t(e)/t(n),t(n)/t(e))}function Yt(e){return[["ink","panel"],["accent","panel"],["accentInk","accent"],["choiceInk","choice"]].filter(([n,t])=>No(e[n],e[t])<4.5)}var Te=(e,n,t)=>Math.min(t,Math.max(n,e));function On(e){return typeof Intl.Segmenter=="function"?[...new Intl.Segmenter(void 0,{granularity:"grapheme"}).segment(e)].map(n=>n.segment):Array.from(e)}var _e=(e,n)=>Math.hypot(e.x-n.x,e.z-n.z);function Lo(e,n,t){let o=null,a=1/0;for(let r of n){let s=_e(r,e);r.alive!==!1&&s<=t&&(s<a||s===a&&r.id<o.id)&&(o=r,a=s)}return o}function Nn(e,n,t,o){let a=t.follow&&e.capable?Lo(e,n,t.detect):null,r=a?_e(e,a):1/0;if(e.target!==a?.id&&(e.target=a?.id,e.hold=!1),e.walk=!1,!a){e.status=t.follow?e.capable?"Waiting":"No rig":"Stationary";return}if(r<=t.gap+1e-4||e.hold&&r<=t.gap+1){e.hold=!0,e.status="Holding";return}let s=Math.min(r-t.gap,o*t.speed);e.x+=s*(a.x-e.x)/r,e.z+=s*(a.z-e.z)/r,e.hold=r-s<=t.gap+1e-4,e.walk=!e.hold,e.status=e.hold?"Holding":"Following"}function cn(e){let n=Math.max(e.radius+3,e.follow?e.detect+3:14),t=Math.min(4.8,e.radius*.65),o=Math.sqrt(n*n-t*t);return{npc:{x:0,z:0,id:0,capable:!0},player:{x:t,z:o,id:1},facing:Math.atan2(t,o),inside:!1,autoArmed:!0,readyAt:0}}var et=e=>String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;"),se=e=>GRUG.icon(e),Ln=(e,n)=>e.map(([t,o])=>'<option value="'+et(t)+'"'+(t===n?" selected":"")+">"+et(o)+"</option>").join(""),ee=(e,n,t="",o="quiet",a="")=>'<button class="'+o+'" data-go="'+e+'" '+a+">"+(t?se(t):"")+n+"</button>",xt=(e,n,t,o="iBtn",a=!1)=>ee(e,"",t,o,'aria-label="'+n+'" title="'+n+'"'+(a?" disabled":"")),ye=e=>'<p class="small">'+e+"</p>",Ze=(e,n,t="")=>'<label class="field '+t+'"><span>'+e+"</span>"+n+"</label>",un=(e,n,t="")=>'<input class="g-input" data-set="'+e+'" id="v-'+e+'" value="'+et(n)+'" '+t+">",He=(e,n,t,o="")=>'<select class="g-input" data-set="'+e+'" id="v-'+e+'" '+o+">"+Ln(n,t)+"</select>",kt=(e,n,t,o="")=>'<label class="toggle split"><span><b>'+e+"</b>"+(o?"<small>"+o+"</small>":"")+'</span><input type="checkbox" id="v-'+n+'" data-set="'+n+'" class="g-switch"'+(t?" checked":"")+"></label>",Be=(e,n)=>'<div class="pair">'+e+n+"</div>",jn=(e,n=32)=>e.id+" · "+(e.text.trim().replace(/\s+/g," ").slice(0,n)||"New line")+(e.text.trim().length>n?"…":""),mt=(e,n="",t="")=>'<div class="block"><div class="split"><h3 class="g-h4">'+e+"</h3>"+t+"</div>"+n+"</div>",de=(e,n,t,o="",a=an)=>{let[r,s,l=1]=a[e],p=t[e],f=jt(e,p,o);return'<label class="range"><span class="split"><b>'+n+'</b><output id="out-'+e+'" for="v-'+e+'">'+f+'</output></span><input class="g-range" type="range" id="v-'+e+'" data-set="'+e+'" min="'+r+'" max="'+s+'" step="'+l+'" value="'+p+'" data-unit="'+o+'" aria-valuetext="'+f+'" aria-label="'+n+'"></label>'};function Hn(e,n,t,o){return'<div class="g-seg toggles" role="group" aria-label="'+e+'">'+o.map(([a,r,s])=>'<button data-go="set:'+n+":"+a+'" aria-pressed="'+(a===t)+'">'+(s?se(s):"")+r+"</button>").join("")+"</div>"}function jo(e){let{d:n,id:t}=e,o=n.lines.find(c=>c.id===t),a=n.lines.map(c=>[c.id,jn(c)]),r=[[0,"End conversation"],...a,...a.length<lt?[[-1,"+ Write a new line"]]:[]],s=n.lines.filter(c=>c.id!==t),l=[[0,"Always show"],...s.map(c=>[c.id,"After line "+c.id]),...s.map(c=>[-c.id,"Until line "+c.id])],p=o.replies.some(c=>c.when),f=n.start===t,b=ln(n),v='<div class="lineTop split"><label for="v-selectLine" class="fieldTitle">Line '+t+(f?" <small>Opener</small>":"")+"</label>"+ee("map","Story map","grid_fine","textLink")+'</div><div class="row lineChoose">'+He("selectLine",a,t,'aria-label="Choose line"')+ee("newLine","New line","plus","g-btn g-btn--sm",a.length>=lt?"disabled":"")+"</div>",m='<div class="split sayHeader"><label class="fieldTitle" for="v-speech">NPC says</label><div class="row tight"><span id="counter" class="counter">'+o.text.length+"/240</span>"+xt("testLine","Play this line","play")+'</div></div><textarea id="v-speech" class="g-input" maxlength="240" data-set="speech" rows="3" dir="auto" placeholder="Write what the NPC says…">'+et(o.text)+'</textarea><div class="split belowSpeech"><label class="fx"><span>Text effect</span>'+He("fx",[["plain","None"],["accent","Highlight"],["float","Float"],["shake","Shake"],["pulse","Pulse"]],o.fx)+'</label><div class="row tight">'+xt("duplicate","Duplicate line","recover","iBtn",n.lines.length>=lt)+xt("removeLine","Delete line","trash_can","iBtn",n.lines.length===1)+"</div></div>",h=o.replies.map((c,g)=>{let T="Reply "+(g+1),C=c.when!==0||e.condition===g;return'<div class="replyField"><div class="row response"><b>'+(g+1)+"</b>"+un("r"+g,c.text,'aria-label="'+T+'" dir="auto" placeholder="Player reply" maxlength="55"')+xt("delete:"+g,"Delete reply "+(g+1),"cross")+'</div><div class="route"><label for="v-to'+g+'">'+se("arrow_right")+"<span>Go to</span></label>"+He("to"+g,r,c.to,'aria-label="'+T+' destination"')+ee("condition:"+g,"If…","","condition"+(C?" enabled":""),'aria-label="Condition for reply '+(g+1)+'" aria-expanded="'+C+'"')+"</div>"+(C?'<div class="row when"><label for="v-when'+g+'">Show</label>'+He("when"+g,l,c.when,'aria-label="Show reply '+(g+1)+'"')+"</div>":"")+"</div>"}).join(""),P='<div class="next">'+Ze(o.replies.length?"If no replies are visible":"After this line",He("next",r,o.next))+"</div>",w=ee("reply","Add reply","plus","textLink",o.replies.length>=Dt?"disabled":"");return"<section>"+Ze("NPC name",un("speaker",n.speaker,'dir="auto" maxlength="30" placeholder="Enter a name"'))+v+m+"</section>"+mt("Player replies",h+(o.replies.length?o.replies.every(c=>c.when!==0)?P:"":P+ye("Pick another line for a Continue button, or add a reply to create a choice."))+(p?ye("Conditions use lines visited in this conversation. Start from the opener with Replay to test them."):"")+(b.length?'<p class="small attention">Unlinked '+(b.length>1?"lines ":"line ")+b.join(", ")+". "+ee("map","Review links","","textLink")+"<br>Choose this line in another reply’s Go to menu to connect it.</p>":""),w)}function Ho({d:e,id:n}){let t=ln(e);return'<div class="split"><h2 class="g-h4">Story map</h2>'+ee("back","Edit line","arrow_left","textLink")+"</div>"+ye("Open a line to edit it. Use the star to choose where the conversation starts.")+'<div class="mapList">'+e.lines.map(o=>{let a=jn(o,84),r=t.includes(o.id),s=o.replies.map(l=>[l.text,l.to,l.when]);return(!s.length||o.replies.every(l=>l.when!==0))&&s.push([o.next?"Continue":"Goodbye",o.next,0]),'<article class="mapLine'+(o.id===n?" selected":"")+'"><div class="split">'+ee("edit:"+o.id,et(a),"","editLine")+'<button class="iBtn" data-go="star:'+o.id+'" title="Start here" aria-label="Start on line '+o.id+'" aria-pressed="'+(o.id===e.start)+'">'+se("star")+"</button></div>"+(r?"<small>Unlinked</small>":"")+s.map(([l,p,f])=>'<div class="mapPath"><span>'+et(l||"Untitled")+(f?" <small>"+(f>0?"after ":"until ")+Math.abs(f)+"</small>":"")+"</span>"+se("arrow_right")+(p?ee("edit:"+p,"Line "+p,"","textLink"):"<b>End</b>")+"</div>").join("")+"</article>"}).join("")+"</div>"+ee("newLine","New line","plus","g-btn",e.lines.length>=lt?"disabled":"")}var dn={panel:"Panel",ink:"Text",accent:"Name & first reply",accentInk:"First reply text",choice:"Other replies",choiceInk:"Reply text",outline:"Outline"};function Bo({d:e}){let n=wt.find(r=>Ft.every(s=>r.colors[s]===e.colors[s])),t=wt.map(r=>'<button class="theme" data-go="palette:'+r.name+'" aria-pressed="'+(n===r)+'" title="'+r.palette.name+" by "+r.palette.author+'"><span style="background:'+r.colors.panel+";border-color:"+r.colors.outline+'"><i style="background:'+r.colors.accent+'"></i><i style="background:'+r.colors.ink+'"></i><i style="background:'+r.colors.choice+'"></i></span>'+r.name+"</button>").join(""),o=Ft.map(r=>'<div class="shade"><label for="hex-'+r+'">'+dn[r]+'</label><div class="hex row"><input type="color" data-set="c-'+r+'" aria-label="'+dn[r]+' color" value="'+e.colors[r]+'"><input id="hex-'+r+'" data-set="hex-'+r+'" aria-label="'+dn[r]+' hex" maxlength="7" spellcheck="false" value="'+e.colors[r]+'"></div></div>').join(""),a='<select class="g-input" id="v-font" data-set="font">'+Object.entries(nn).map(([r,s])=>'<optgroup label="'+r+'">'+Ln(Object.entries(s).map(([l,[p]])=>[l,p]),e.font)+"</optgroup>").join("")+"</select>";return'<div class="split"><h2 class="g-h4">Dialogue box</h2>'+ee("testLine","Try effect","play","textLink")+"</div>"+Bn(e)+'<div class="paletteTitle split"><b>Lospec palettes</b>'+ee("credits","Credits","arrow_up_right","textLink")+'</div><div class="paletteList">'+t+'</div><p class="small" id="paletteSource">'+(n?'<a href="'+n.palette.url+'" target="_blank" rel="noopener noreferrer">'+n.palette.name+"</a> by "+n.palette.author:"Custom colors")+'</p><details id="colorDetails"><summary>Edit colors</summary><div class="shadeGrid">'+o+'</div></details><p id="contrast" role="status" class="small attention"'+(Yt(e.colors).length?"":" hidden")+">Some text may be hard to read. Adjust the colors or choose a preset.</p>"+mt("Text",Ze("Roblox font",a)+Be(de("size","Size",e," px"),de("corner","Corners",e," px"))+Ze("Reveal",He("reveal",[["type","Typewriter"],["word","Word by word"],["instant","Instant"]],e.reveal))+(e.reveal!=="instant"?de("rate","Reading speed",e,e.reveal==="word"?" words/s":" letters/s"):"")+de("amount","Text motion",e," px")+ye("Choose a text effect on each dialogue line. The preview uses local font matches."))+mt("Panel animation",Ze("Transition",He("transition",[["slide","Slide up"],["fade","Fade"],["pop","Pop"],["none","None"]],e.transition))+(e.transition!=="none"?de("duration","Duration",e," ms"):"")+pn(e))}var pn=e=>kt("Reduce motion","reduced",e.reduced,"Instant text. No cutscene camera, text motion, idle poses or head tracking. Movement still works.")+(matchMedia("(prefers-reduced-motion: reduce)").matches?ye("Your device has reduced motion turned on. The preview follows this preference."):"");function Vo({d:e}){let n=[["prompt","Native prompt","Press a key, use gamepad X or tap the prompt.","key"],["manual","Talk button","Tap or click a button on the screen when nearby.","hand"],["auto","Automatic","Start on entry. Step away to start again.","footsteps"]],t=e.mode==="prompt"?"Prompt action":"Button label";return'<h2 class="g-h4">How does talking start?</h2><div class="triggerList">'+n.map(([o,a,r,s])=>'<button class="row" data-go="set:mode:'+o+'" aria-pressed="'+(e.mode===o)+'">'+se(s)+"<span><b>"+a+"</b><small>"+r+"</small></span><i></i></button>").join("")+"</div>"+(e.mode!=="auto"?'<div class="row actionRow">'+Ze(t,un("action",e.action,'maxlength="18" placeholder="Talk"'))+(e.mode==="prompt"?Ze("Key",He("key",["E","F","Q","R"].map(o=>[o,o]),e.key)):"")+"</div>":"")+mt("Conversation range",de("radius","Talk distance",e," studs")+de("cool","Cooldown",e," s")+ye("The panel closes one stud beyond the talk distance. Each player has their own conversation.")+ee("playTest","Try this start","play","g-btn g-btn--ink testStart"))}function hn(e=!0,n=!1,t=!1){let o=(a,r,s,l,p=!1)=>'<div class="treeRow'+(p?" chosen":"")+'" style="--depth:'+l+'">'+se(a)+"<b>"+r+"</b>"+(s?"<small>"+s+"</small>":"")+"</div>";return'<div class="tree" role="img" aria-label="Explorer. GrugDialogue goes directly in the NPC model, beside Humanoid and HumanoidRootPart.">'+(n?"":'<div class="treeHeader">Explorer</div>'+o("globe","Workspace","",0))+o("box",t?"DialogueNPC":"YourNPC","Model",n?0:1)+o("person","Humanoid","",n?1:2)+o("cube","HumanoidRootPart",e?"Unanchored":t?"Anchored":"Can stay anchored",n?1:2)+(n?"":o("person_body","Head, body &amp; joints","",2))+o("cube","GrugDialogue",t?"Invisible Part":"Drop here",n?1:2,!0)+(n?"":o("wrench","Settings","Your dialogue",3)+o("book","Setup","Instructions",3))+"</div>"}function Go(e){let n=e.d,t=n.poses[e.frame],o=n.poses.length,a=(r,s,l="°")=>de(r,s,t,l,ht);return'<div class="poseBox"><div class="split"><b>Pose '+(e.frame+1)+" of "+o+"</b>"+ee("poseRun",e.frozen?"Play loop":"Edit a pose",e.frozen?"play":"pause","textLink")+'</div><div class="frames row">'+n.poses.map((r,s)=>ee("pose:"+s,""+(s+1),"","frame",'aria-label="Edit pose '+(s+1)+'" aria-pressed="'+(s===e.frame&&e.frozen)+'"')).join("")+xt("poseAdd","Copy pose after this one","plus","iBtn",o>=8)+xt("poseDelete","Delete pose","trash_can","iBtn",o<=2)+"</div>"+Be(a("turn","Head turn"),a("nod","Nod"))+Be(a("right","Right arm"),a("left","Left arm"))+Be(a("lean","Lean"),a("lift","Lift"," / 100 stud"))+a("ms","Time to next pose"," ms")+ye("Adjusting a slider pauses on that pose. Use Play loop to see all poses with tracking.")+"</div>"}function Wo(e,n){let{d:t}=e,o=t.follow||t.track||t.idle!=="off",a=t.idle==="custom"||t.idle==="off"&&!Object.values(pt).some(l=>JSON.stringify(l)===JSON.stringify(t.poses)),r=[["off","Off"],["breathe","Breathe"],["sway","Sway"],["nod","Nod"],["wave","Wave"],...a?[["custom","My poses"]]:[]],s=o?'<details class="rigGuide" '+(e.showTree?"open":"")+"><summary>Put this inside a rig</summary>"+hn(t.follow,!0)+ye("Drag GrugDialogue onto the NPC model. It links itself above the head on Play. Only a moving rig needs its body unanchored.")+ee("guideRig","Full setup","book","textLink")+"</details>":"";return'<div class="split"><h2 class="g-h4">NPC behavior</h2>'+ee("playTest","Walk around","play","textLink")+"</div>"+kt("Follow a player","follow",t.follow,"Walk toward the nearest living player.")+(t.follow?de("detect","Detection radius",t," studs")+Be(de("gap","Stop distance",t," studs"),de("speed","Walk speed",t," studs/s"))+ye("Wait inside the stop distance. Follow again one stud beyond it. With nobody nearby, wait in place.")+'<p id="limitNote" class="small attention"'+(t.gap>=t.radius?"":" hidden")+">The NPC may stop outside talk range. Walk closer or increase the talk distance.</p>":"")+kt("Head follows player","track",t.track,"Turn toward a nearby player, then ease back.")+(t.track?de("lookRadius","Tracking distance",t," studs")+Be(de("pan","Side to side",t,"°"),de("tilt","Up and down",t,"°"))+de("response","Turn speed",t)+ye("Move your pointer across Preview or walk past the NPC in Play."):"")+s+mt("Idle animation",Ze("Loop",He("idle",r,t.idle))+(t.idle!=="off"?Be(de("tempo","Speed",t,"%"),de("power","Strength",t,"%"))+ee("poseTools",e.poseTools?"Hide poses":"Edit poses","pencil","textLink")+(e.poseTools?Go(e):""):"")+ye("Procedural poses run on rig joints. No animation ID is needed. The idle loop fades out while walking."))+'<div class="block">'+pn(t)+"</div>"+(n.playing?'<div class="block">'+kt("Simulate missing rig","noRig",!n.rig,"Play test only. The marker stays in place and dialogue works.")+"</div>":"")}function Bn(e){let n=Hn("NPC dialogue placement","layout",e.layout,[["panel","Bottom"],["top","Top"],["overhead","Over NPC"],["custom","Custom"]]),t=(o,a)=>de(o,a,e.scene,"%",Lt);return'<div class="placement">'+n+(e.layout==="custom"?'<div class="framing">'+Be(t("xPct","Left to right"),t("yPct","Top to bottom"))+Be(t("wide","Width"),t("tall","Height"))+ye("Drag the name bar in Preview or use the sliders. The panel stays inside the screen. Long text scrolls.")+ee("centerPanel","Reset panel","rotate","textLink")+"</div>":e.layout==="overhead"?ye("Above the NPC, with a screen panel when the bubble won’t fit the camera view."):"")+"</div>"}function Uo({d:e},n){let t=e.scene,o=(p,f,b="")=>de(p,f,t,b,Lt),r='<div class="shotList">'+[["face","face","NPC close-up"],["two","people","Two-shot"],["player","person","Player face"],["shoulder","person_body","Over shoulder"]].map(([p,f,b])=>ee("shot:"+p,b,f,"shot",'aria-pressed="'+(t.shot===p)+'"')).join("")+ee("shot:custom","Custom angle","rotate","shot wideShot",'aria-pressed="'+(t.shot==="custom")+'"')+"</div>",s=t.shot==="custom"?'<div class="framing">'+Ze("Focus on",He("anchor",[["npc","NPC"],["both","Both characters"],["player","Player"]],t.anchor))+Be(o("orbit","Orbit","°"),o("pitch","Tilt","°"))+Be(o("distance","Distance"," studs"),o("fov","Field of view","°"))+Be(o("altitude","Aim height"),o("panX","Side offset"))+ye("Drag the scene to orbit. Height and offset are measured from the focus point. Check both phone and desktop shapes.")+ee("resetShot","Reset angle","rotate","textLink")+"</div>":'<div class="sidePicker split"><b>Camera side</b>'+Hn("Camera side","side",t.side,[["left","Left"],["right","Right"]])+"</div>",l=t.echo==="off"?ye("Only NPC lines appear. Choose a position to show the player’s selected reply, too."):o("linger","Time on screen")+(t.film?kt("Cut to the player","reverse",t.reverse,"Switch to the player’s face for their line."):"")+ye("Shows only written replies. Next skips the pause. A bubble becomes a screen panel if the player is out of view.");return'<div class="split"><h2 class="g-h4">Cutscene maker</h2>'+ee("testLine","Try scene","play","textLink")+"</div>"+kt("Use cutscene camera","film",t.film,"Starts when a player talks. Only that player’s view changes.")+(t.film&&n.reduced?'<p class="note">'+(e.reduced?"Reduce motion is on. Turn it off below to preview camera moves.":"Your device requests less motion. The preview keeps the regular camera.")+"</p>":"")+(t.film?r+s+'<div class="pair transitionPair">'+o("cutTime","Camera move")+Ze("Easing",He("ease",[["soft","Smooth"],["out","Ease out"],["linear","Linear"]],t.ease))+"</div>"+ye("Exit shot returns to gameplay while the dialogue continues."):"")+mt("NPC dialogue",Bn(e))+mt("Player replies",Ze("Show the chosen reply",He("echo",[["off","Off"],["overhead","Over the player’s head"],["panel","Bottom of screen"],["top","Top of screen"]],t.echo))+l)+'<div class="block">'+pn(e)+ee("playTest","Walk up and test","play","g-btn g-btn--ink testStart")+'</div><p class="small">'+ee("shotGuide","Camera and layout tips","book","textLink")+"</p>"}function Vn(e,n){switch(e.tab){case"lines":return e.map?Ho(e):jo(e);case"style":return Bo(e);case"start":return Vo(e);case"motion":return Wo(e,n);case"scene":return Uo(e,n)}}import*as Y from"three";import{GLTFLoader as sa}from"three/examples/jsm/loaders/GLTFLoader.js";var Ve=Uint8Array,Ct=Uint16Array,Yo=Int32Array,Gn=new Ve([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Wn=new Ve([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Xo=new Ve([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Un=function(e,n){for(var t=new Ct(31),o=0;o<31;++o)t[o]=n+=1<<e[o-1];for(var a=new Yo(t[30]),o=1;o<30;++o)for(var r=t[o];r<t[o+1];++r)a[r]=r-t[o]<<5|o;return{b:t,r:a}},Yn=Un(Gn,2),Xn=Yn.b,qo=Yn.r;Xn[28]=258,qo[258]=28;var qn=Un(Wn,0),Ko=qn.b,qa=qn.r,gn=new Ct(32768);for(U=0;U<32768;++U)ct=(U&43690)>>1|(U&21845)<<1,ct=(ct&52428)>>2|(ct&13107)<<2,ct=(ct&61680)>>4|(ct&3855)<<4,gn[U]=((ct&65280)>>8|(ct&255)<<8)>>1;var ct,U,Et=(function(e,n,t){for(var o=e.length,a=0,r=new Ct(n);a<o;++a)e[a]&&++r[e[a]-1];var s=new Ct(n);for(a=1;a<n;++a)s[a]=s[a-1]+r[a-1]<<1;var l;if(t){l=new Ct(1<<n);var p=15-n;for(a=0;a<o;++a)if(e[a])for(var f=a<<4|e[a],b=n-e[a],v=s[e[a]-1]++<<b,m=v|(1<<b)-1;v<=m;++v)l[gn[v]>>p]=f}else for(l=new Ct(o),a=0;a<o;++a)e[a]&&(l[a]=gn[s[e[a]-1]++]>>15-e[a]);return l}),Rt=new Ve(288);for(U=0;U<144;++U)Rt[U]=8;var U;for(U=144;U<256;++U)Rt[U]=9;var U;for(U=256;U<280;++U)Rt[U]=7;var U;for(U=280;U<288;++U)Rt[U]=8;var U,Kn=new Ve(32);for(U=0;U<32;++U)Kn[U]=5;var U;var Zo=Et(Rt,9,1);var Jo=Et(Kn,5,1),fn=function(e){for(var n=e[0],t=1;t<e.length;++t)e[t]>n&&(n=e[t]);return n},Je=function(e,n,t){var o=n/8|0;return(e[o]|e[o+1]<<8)>>(n&7)&t},mn=function(e,n){var t=n/8|0;return(e[t]|e[t+1]<<8|e[t+2]<<16)>>(n&7)},$o=function(e){return(e+7)/8|0},Qo=function(e,n,t){return(n==null||n<0)&&(n=0),(t==null||t>e.length)&&(t=e.length),new Ve(e.subarray(n,t))};var _o=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],dt=function(e,n,t){var o=new Error(n||_o[e]);if(o.code=e,Error.captureStackTrace&&Error.captureStackTrace(o,dt),!t)throw o;return o},ea=function(e,n,t,o){var a=e.length,r=o?o.length:0;if(!a||n.f&&!n.l)return t||new Ve(0);var s=!t,l=s||n.i!=2,p=n.i;s&&(t=new Ve(a*3));var f=function(V){var pe=t.length;if(V>pe){var Ae=new Ve(Math.max(pe*2,V));Ae.set(t),t=Ae}},b=n.f||0,v=n.p||0,m=n.b||0,h=n.l,P=n.d,w=n.m,c=n.n,g=a*8;do{if(!h){b=Je(e,v,1);var T=Je(e,v+1,3);if(v+=3,T)if(T==1)h=Zo,P=Jo,w=9,c=5;else if(T==2){var E=Je(e,v,31)+257,M=Je(e,v+10,15)+4,R=E+Je(e,v+5,31)+1;v+=14;for(var L=new Ve(R),X=new Ve(19),O=0;O<M;++O)X[Xo[O]]=Je(e,v+O*3,7);v+=M*3;for(var W=fn(X),B=(1<<W)-1,F=Et(X,W,1),O=0;O<R;){var D=F[Je(e,v,B)];v+=D&15;var C=D>>4;if(C<16)L[O++]=C;else{var N=0,te=0;for(C==16?(te=3+Je(e,v,3),v+=2,N=L[O-1]):C==17?(te=3+Je(e,v,7),v+=3):C==18&&(te=11+Je(e,v,127),v+=7);te--;)L[O++]=N}}var ae=L.subarray(0,E),oe=L.subarray(E);w=fn(ae),c=fn(oe),h=Et(ae,w,1),P=Et(oe,c,1)}else dt(1);else{var C=$o(v)+4,z=e[C-4]|e[C-3]<<8,x=C+z;if(x>a){p&&dt(0);break}l&&f(m+z),t.set(e.subarray(C,x),m),n.b=m+=z,n.p=v=x*8,n.f=b;continue}if(v>g){p&&dt(0);break}}l&&f(m+131072);for(var re=(1<<w)-1,me=(1<<c)-1,be=v;;be=v){var N=h[mn(e,v)&re],Q=N>>4;if(v+=N&15,v>g){p&&dt(0);break}if(N||dt(2),Q<256)t[m++]=Q;else if(Q==256){be=v,h=null;break}else{var Ue=Q-254;if(Q>264){var O=Q-257,we=Gn[O];Ue=Je(e,v,(1<<we)-1)+Xn[O],v+=we}var Re=P[mn(e,v)&me],le=Re>>4;Re||dt(3),v+=Re&15;var oe=Ko[le];if(le>3){var we=Wn[le];oe+=mn(e,v)&(1<<we)-1,v+=we}if(v>g){p&&dt(0);break}l&&f(m+131072);var ge=m+Ue;if(m<oe){var ve=r-oe,Z=Math.min(oe,ge);for(ve+m<0&&dt(3);m<Z;++m)t[m]=o[ve+m]}for(;m<ge;++m)t[m]=t[m-oe]}}n.l=h,n.p=be,n.b=m,n.f=b,h&&(b=1,n.m=w,n.d=P,n.n=c)}while(!b);return m!=t.length&&s?Qo(t,0,m):t.subarray(0,m)};var ta=new Ve(0);function Zn(e,n){return ea(e,{i:2},n&&n.out,n&&n.dictionary)}var na=typeof TextDecoder<"u"&&new TextDecoder,oa=0;try{na.decode(ta,{stream:!0}),oa=1}catch{}var tt={setup:"01971ff92adfdce07721351d8a9740c5d6645b170e9c54bfdf83fe15adee24f7",parts:{HumanoidRootPart:{size:[2,2,1],pos:[0,0,0]},Torso:{size:[2,2,1],pos:[0,0,0]},Head:{size:[2,1,1],pos:[0,1.5,0]},"Right Arm":{size:[1,2,1],pos:[1.5,0,0]},"Left Arm":{size:[1,2,1],pos:[-1.5,0,0]},"Right Leg":{size:[1,2,1],pos:[.5,-2,0]},"Left Leg":{size:[1,2,1],pos:[-.5,-2,0]}},joints:[{name:"RootJoint",p0:"HumanoidRootPart",p1:"Torso",frame:[0,0,0,-1,0,0,0,0,1,0,1,0]},{name:"Neck",p0:"Torso",p1:"Head",frame:[0,1,0,-1,0,0,0,0,1,0,1,0]},{name:"Right Shoulder",p0:"Torso",p1:"Right Arm",frame:[1,.5,0,0,0,1,0,1,0,-1,0,0]},{name:"Left Shoulder",p0:"Torso",p1:"Left Arm",frame:[-1,.5,0,0,0,-1,0,1,0,1,0,0]},{name:"Right Hip",p0:"Torso",p1:"Right Leg",frame:[1,-1,0,0,0,1,0,1,0,-1,0,0]},{name:"Left Hip",p0:"Torso",p1:"Left Leg",frame:[-1,-1,0,0,0,-1,0,1,0,1,0,0]}]};import*as Ie from"three";function Jn(e){let n=e.getContext("2d",{alpha:!0}),t=new WeakMap,o=new WeakMap,a,r,s,l;function p(T,C,z){a=e.width=Math.round(z*T),r=e.height=Math.round(z*C),s=n.createImageData(a,r),l=new Float32Array(a*r)}function f(T){if(!T)return null;if(o.has(T))return o.get(T);let C=T.image,z=document.createElement("canvas");z.width=C.width,z.height=C.height;let x=z.getContext("2d");x.drawImage(C,0,0);let E=x.getImageData(0,0,C.width,C.height);return o.set(T,E),E}let b=new Ie.Matrix4,v=new Ie.Matrix4,m=new Ie.Matrix3,h=new Ie.Vector3,P=new Ie.Vector3,w=[new Ie.Vector3(-4,10,7).normalize(),new Ie.Vector3(9,3,6).normalize(),new Ie.Vector3(1,5,-7).normalize()];function c(T){if(!T.isMesh||!T.material.visible||T.material.opacity===0)return;let C=T.geometry,z=C.attributes.position,x=C.attributes.uv,E=C.attributes.normal,M=t.get(C);M||(M=new Float32Array(z.count*7),t.set(C,M));let R=f(T.material.map),L=s.data;v.multiplyMatrices(b,T.matrixWorld),m.getNormalMatrix(T.matrixWorld);for(let B=0,F=0;B<z.count;B++,F+=7){h.fromBufferAttribute(z,B);let D=v.elements,N=h.x*D[3]+h.y*D[7]+h.z*D[11]+D[15];M[F+6]=N>=.12?1/N:0,h.applyMatrix4(v),P.fromBufferAttribute(E,B).applyMatrix3(m).normalize(),M[F]=(h.x*.5+.5)*a,M[F+1]=(.5-.5*h.y)*r,M[F+2]=h.z,M[F+3]=x.getX(B),M[F+4]=x.getY(B),M[F+5]=Math.sqrt(.53+.035*P.y+.56*Math.max(0,w[0].dot(P))+.25*Math.max(0,w[1].dot(P))+.34*Math.max(0,w[2].dot(P)))}let X=C.index?.array,O=M,W=X?X.length:z.count;for(let B=0;B<W;B+=3){let F=X?X[B]*7:B*7,D=X?X[B+1]*7:F+7,N=X?X[B+2]*7:F+14,te=O[F+6],ae=O[D+6],oe=O[N+6];if(!te||!ae||!oe)continue;let re=O[F],me=O[F+1],be=O[D],Q=O[D+1],Ue=O[N],we=O[N+1],Re=be-re,le=Q-me,ge=Ue-re,ve=we-me,Z=Re*ve-le*ge;if(Z>-1e-5)continue;let V=Math.max(0,Math.floor(Math.min(re,be,Ue))),pe=Math.max(0,Math.floor(Math.min(me,Q,we))),Ae=Math.min(a-1,Math.ceil(Math.max(re,be,Ue))),q=Math.min(r-1,Math.ceil(Math.max(me,Q,we)));if(!(V>Ae||pe>q))for(let J=pe;J<=q;J++){let xe=((V+.5-re)*ve-(J+.5-me)*ge)/Z,ce=(Re*(J+.5-me)-le*(V+.5-re))/Z;for(let Ye=V;Ye<=Ae;Ye++,xe+=ve/Z,ce-=le/Z){let ot=1-xe-ce;if(ot<-1e-6||xe<-1e-6||ce<-1e-6)continue;let $e=ot*O[F+2]+xe*O[D+2]+ce*O[N+2],Me=J*a+Ye;if($e<-1||$e>1||$e>=l[Me])continue;let at=ot*O[F+5]+xe*O[D+5]+ce*O[N+5],je=173,rt=173,ut=173;if(R){let Qe=ot*te,_=xe*ae,Se=ce*oe,Xe=1/(Qe+_+Se),it=(Qe*O[F+3]+_*O[D+3]+Se*O[N+3])*Xe,i=(Qe*O[F+4]+_*O[D+4]+Se*O[N+4])*Xe;T.material.map.wrapS===Ie.RepeatWrapping&&(it-=Math.floor(it));let u=Math.min(R.width-1,Math.max(0,Math.floor(it*R.width))),k=(Math.min(R.height-1,Math.max(0,Math.floor(i*R.height)))*R.width+u)*4;je=R.data[k],rt=R.data[k+1],ut=R.data[k+2]}let Fe=Me*4;l[Me]=$e,L[Fe]=je*at,L[Fe+1]=rt*at,L[Fe+2]=ut*at,L[Fe+3]=255}}}}function g(T,C){b.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),l.fill(1/0),s.data.fill(0),T.traverseVisible(c),n.putImageData(s,0,0)}return{size:p,render:g}}import*as Oe from"three";var We=(e=0,n=0,t=0)=>new Oe.Vector3(e,n,t),gt=We(0,1,0),Ge=Math.PI/180,$n=(e,n,t)=>Math.min(t,Math.max(n,e)),St=(e,n)=>e.clone().applyAxisAngle(gt,n*Ge),Qn=e=>We(Math.sin(e),0,Math.cos(e)),_n=(e,n)=>{let t=n.clone().sub(e);return t.y=0,t.lengthSq()<1e-4?We(0,0,1):t.normalize()},vn=(e,n,t,o)=>({point:e,rotation:n,distance:t,fov:o}),ra=e=>e.point.clone().add(We(0,0,e.distance).applyQuaternion(e.rotation));function ia(e,n,t,o,a,r,s,l){let p=e,f=p.side==="left"?-1:1,b=t.clone().lerp(o,.5),v=_n(t,o),m=t.distanceTo(o),h=t.clone(),P=7,w=42,c=a.clone(),g=4,T;if(n==="face"||n==="player"){h=(n==="face"?t:o).clone().addScaledVector(gt,.12);let M=n==="face"?a:r,R=(n==="face"?o:t).clone().sub(h),L=Math.tan(w*Ge*.5);P=Math.max(5.5,1.92/(L*s.freeH),1.7/(l*L*s.freeW));let X=-1;for(let O of[24,18,30,12,36,6,42,0,-12,-24,-36,-42]){let W=St(M,O*f),B=R.dot(W),F=Math.min(2.65,1.7+Math.max(0,P-B)*L*Math.min(l,.85)*.5),D=B<=0||B>P+1.5?1:Math.min(1,Math.abs(R.dot(St(W,90)))/F);if(D>X+.001&&(X=D,c=W),D>=1)break}}else if(n==="two"){h=b.addScaledVector(gt,s.y>.5?-1.41:-1.13),c=St(v,f*90),g=6,w=44;let M=Math.tan(w*Ge*.5);P=Math.max(7,3.77/(M*s.freeH),(m*.5+2.4)/(.9*l*M*s.freeW))}else if(n==="shoulder"){w=49,h.addScaledVector(gt,-.24);let M=St(v,90),R=Math.max(2.95,2.14/(Math.tan(w*Ge*.5)*s.freeH)-m),L=f*(1.24+Math.min(1.9,R*(.16+.135*l))+Math.max(0,6.2-m)*.17);T=o.clone().addScaledVector(v,R).addScaledVector(M,L).addScaledVector(gt,1.09);let X=T.clone().sub(h);P=X.length(),c=_n(h,T),g=Math.asin($n(X.y/P,-1,1))/Ge}else h=(p.anchor==="player"?o:p.anchor==="both"?b:t).clone().addScaledVector(gt,p.altitude*.1),c=St(p.anchor==="player"?r:p.anchor==="both"?v:a,p.orbit),h.addScaledVector(St(c,90),p.panX*.1),g=p.pitch,w=p.fov,P=p.distance;T||(T=h.clone().addScaledVector(c,P*Math.cos(g*Ge)).addScaledVector(gt,P*Math.sin(g*Ge))),T.y<.35&&(T.y=.35,P=h.distanceTo(T),g=Math.asin($n((T.y-h.y)/P,-1,1))/Ge);let C=Math.tan(w*Ge*.5),z=Math.atan((1-2*s.y)*C),x=Math.atan((2*s.x-1)*C*l),E=new Oe.Quaternion().setFromEuler(new Oe.Euler(-g*Ge,Math.atan2(c.x,c.z),0,"YXZ"));return E.multiply(new Oe.Quaternion().setFromEuler(new Oe.Euler(-z,x,0,"XYZ"))),vn(T.add(We(0,0,-P).applyQuaternion(E)),E,P,w)}function eo(e,n,t){return vn(e.point.clone().lerp(n.point,t),e.rotation.clone().slerp(n.rotation,t),e.distance+(n.distance-e.distance)*t,e.fov+(n.fov-e.fov)*t)}function to(){let e=new Oe.PerspectiveCamera(44,1,.12,680),n,t,o="",a=0,r=!1;return{lens:e,stop(){t=n=null,o="",a=0,r=!1},aim(s,l,p,f,b,v,m,h){let{d:P,layout:w,echo:c,cardH:g,dt:T}=s,C=P.scene,z=c&&C.reverse?"player":C.shot,x=Bt(l,p,w,g,C),E=ia(C,z,We(f.x,4.5,f.z),We(b.x,4.5,b.z),Qn(v-Math.PI),Qn(m-Math.PI),x,l/p),M=[z,C.side,C.anchor,s.take,c,w].join("|");if(M!==o){let X=new Oe.Quaternion().setFromEuler(new Oe.Euler(-h.angle,0,0)),O=We(h.centerX,h.centerY,h.centerZ).add(We(0,(h.yTop-p/2)/h.scale,0).applyQuaternion(X));n=t||vn(O,X,p/(2*h.scale*Math.tan(24*Ge)),48),a=0,o=M,r=!1}a+=T*1e3;let R=c?Math.min(C.cutTime,400):C.cutTime,L=R>0?Fn(C.ease,a/R):1;return t=L<1?eo(n,E,L):r&&R>0?eo(t,E,1-Math.exp(-T*18)):E,r=L>=1,e.position.copy(ra(t)),e.quaternion.copy(t.rotation),e.fov=t.fov,e.aspect=l/p,e.updateProjectionMatrix(),e.updateMatrixWorld(!0),{lens:e,shot:z,progress:L}}}}function yn(e,n,t,o,a,r=0){let s=We(o,r,a).project(e);return[(s.x+1)*n/2,(1-s.y)*t/2,s.z>=-1&&s.z<=1]}function no(e,n,t,o,a){let r=We(2*o/n-1,1-2*a/t,.5).unproject(e).sub(e.position);if(r.y>-.001)return{x:NaN,z:NaN};let s=e.position.clone().addScaledVector(r,-e.position.y/r.y);return s.distanceTo(e.position)<66?{x:s.x,z:s.z}:{x:NaN,z:NaN}}function oo(e,n,t,o,a,r){let s=e;s.setTransform(r,0,0,r,0,0);let l=s.createLinearGradient(0,0,0,o);l.addColorStop(0,"#e7ebeb"),l.addColorStop(.62,"#eff0f0"),l.addColorStop(1,"#e7e7e6"),s.fillStyle=l,s.fillRect(0,0,t,o);let p=We(1,0,0).applyQuaternion(n.quaternion),f=o/(2*Math.tan(n.fov*Ge*.5)),b=new Oe.Vector3,v=n.matrixWorldInverse.elements,[m,h]=a[0];for(let P=Math.round(m)-21;P<=Math.round(m)+21;P++)for(let w=Math.round(h)-21;w<=Math.round(h)+21;w++){let c=-(v[2]*P+v[10]*w+v[14]);if(c<.8||c>70||(b.set(P,0,w).project(n),Math.abs(b.x)>1.1||Math.abs(b.y)>1.12))continue;let g=(b.x+1)*t/2,T=(1-b.y)*o/2,C=f/c,z=Math.min(1,Math.max(0,1-Math.hypot(P-m,w-h)/21)),x=C*.27*Math.min(1,n.position.y/c);if(!(!z||x<.44)){s.globalAlpha=z*.48;for(let[E,M]of[[C*.038,"#c7c7c7"],[-C*.032,"#fff"],[0,"#ebebeb"]])s.fillStyle=M,s.beginPath(),s.ellipse(g,T+E,C*.27,x,0,0,Math.PI*2),s.fill()}}s.globalAlpha=1;for(let[P,w]of a){let[c,g,T]=yn(n,t,o,P,w);if(!T)continue;let C=-(v[2]*P+v[10]*w+v[14]),z=f/C;s.save(),s.translate(c,g),s.scale(z,Math.max(.2,z*Math.min(1,n.position.y/C)));let x=s.createRadialGradient(0,0,.22,0,0,2.45);x.addColorStop(0,"rgba(27,25,22,.22)"),x.addColorStop(1,"rgba(27,25,22,0)"),s.fillStyle=x,s.fillRect(-3,-3,6,6),s.restore()}}var la=Math.PI,bn=la*2,ca=JSON.parse(document.querySelector("#actors").textContent),ao=e=>ca[e].tile,da=[()=>import("./preview-0.js"),()=>import("./preview-1.js"),()=>import("./preview-2.js")],ua=async e=>(await da[e]()).default(ma,Zn);function pa(e){let n=tt.parts[e],t=tt.joints.find(a=>a.p1===e).frame.slice(0,3),o;if(e==="Head"){let a=[[0,-.52],[.5,-.52],[.585,-.485],[.62,-.405],[.625,-.34],[.625,.34],[.62,.405],[.585,.485],[.5,.52],[0,.52]];o=new Y.LatheGeometry(a.map(([r,s])=>new Y.Vector2(r,s)),36)}else o=new Y.BoxGeometry(...n.size);return o.translate(...n.pos.map((a,r)=>a-t[r])),o}var ha=Object.fromEntries(Object.keys(tt.parts).slice(1).map(e=>[e,pa(e)])),fa=new Y.MeshStandardMaterial({color:11382189,metalness:0,roughness:1}),ma=new sa,wn=class{constructor(n){this.group=new Y.Group,this.group.add(n.scene),this.meshes=[],this.parts={},this.was=[],this.pan=0,this.tilt=0,this.idle=0,this.time=0,this.mixer=new Y.AnimationMixer(n.scene),this.clips=n.animations;for(let[t,o]of Object.keys(tt.parts).entries()){let a=n.scene.getObjectByName(o.replaceAll(" ","_"))||n.scene.getObjectByName(o);if(!a)throw Error("Missing Grug joint "+o);if(t===0){a.isMesh&&(a.material.visible=!1);continue}this.parts[o]=a;let r=a.isMesh?[a]:a.children.filter(l=>l.isMesh);if(!r.length)throw Error("Missing Grug geometry "+o);for(let l of r)l.frustumCulled=!1,l.material.map&&(l.material.map.anisotropy=4);let s=new Y.Mesh(ha[o],fa);s.visible=!1,a.add(s),this.meshes.push({node:a,grey:s,original:r})}this.setGray(!1),this.animate("Idle_Loop",0,!1)}setGray(n){if(n!==this.gray){this.gray=n;for(let{grey:t,original:o,node:a}of this.meshes){for(let r of o)r.material.visible=!n;t.visible=n}}}pose(n){let{d:t,dt:o,playing:a,world:r,calm:s,editPose:l,trackPoint:p}=n;if(s){this.idle=this.pan=this.tilt=0;return}let f=r.npc,b=r.player,v=!(a&&f.walk)&&t.idle!=="off"&&(!a||f.capable);this.idle=Te(this.idle+(v?1:-1)*o*6,0,1),l||(this.time+=o*10*t.tempo);let m=l||Dn(t.poses,this.time).p,h=Math.PI/180,P=(l?1:this.idle)*t.power*.01,w=p;if(a){let R=Math.atan2(b.x-f.x,b.z-f.z)-(this.group.rotation.y-Math.PI);w={len:_e(f,b),yaw:Math.atan2(Math.sin(R),Math.cos(R)),pitch:0}}let[c,g]=l||a&&!f.capable?[0,0]:En(t,w),T=1-Math.exp(-o*t.response);this.pan+=(c-this.pan)*T,this.tilt+=(g-this.tilt)*T;let C=this.pan+m.turn*P*h,z=this.tilt+m.nod*P*h;t.track&&!l&&(C=Te(C,-t.pan*h,t.pan*h),z=Te(z,-t.tilt*h,t.tilt*h));function x(R,L,X,O,W=0){let B=this.parts[R];this.was.push([B,B.position.clone(),B.quaternion.clone()]),B.position.y+=W,B.quaternion.premultiply(new Y.Quaternion().setFromEuler(new Y.Euler(L,X,O,"YXZ")))}x.call(this,"Torso",0,0,P*h*m.lean,m.lift*P*.01),x.call(this,"Head",z,C,0);let E=m.right*P*h,M=m.left*P*h;x.call(this,"Right Arm",E,0,Math.abs(E)*.25),x.call(this,"Left Arm",M,0,-Math.abs(M)*.25)}animate(n,t,o,a=1){for(let[s,l,p]of this.was)s.position.copy(l),s.quaternion.copy(p);if(this.was.length=0,!n||o){this.active&&(this.mixer.stopAllAction(),this.active=null),this.name="",this.calm=o;return}let r=o?"Idle_Loop":n;if(this.name!==r||this.calm!==o){let s=this.active;this.active=this.mixer.clipAction(this.clips.find(l=>l.name===r)),(o||this.calm)&&this.mixer.stopAllAction(),s&&!o&&s!==this.active&&s.fadeOut(.14),this.active.reset().setEffectiveTimeScale(1).setEffectiveWeight(1),!o&&s&&this.calm===!1&&this.active.fadeIn(.14),this.active.play(),this.name=r,this.calm=o,this.mixer.update(0)}o||this.mixer.update(t*a)}locate(n,t,o,a){this.group.position.set(n.x,3,n.z);let r=t-this.group.rotation.y;this.group.rotation.y+=Math.atan2(Math.sin(r),Math.cos(r))*(a?1:1-Math.exp(-o*14))}};function ga(){let e=document.createElement("canvas");e.width=e.height=96;let n=e.getContext("2d");n.fillStyle="#ededed",n.fillRect(0,0,96,96);for(let[t,o,a,r]of[[49,51,27,"#d9d9d9"],[47,45,27,"#fafafa"],[48,48,26,"#ebebeb"]])n.fillStyle=r,n.beginPath(),n.arc(t,o,a,0,bn),n.fill();return e}function va(e){let n=e.getContext("2d",{alpha:!1}),t=n.createPattern(ga(),"repeat"),o="";return function(r,s,l,p){let{w:f,h:b,x:v,y:m,s:h,sz:P}=r,w=[f,b,v,m,h,P,p,JSON.stringify(s),JSON.stringify(l),r.film?.matrixWorld.elements.join("/"),r.film?.fov].join(",");if(w===o)return;if(o=w,(e.width!==Math.round(f*p)||e.height!==Math.round(b*p))&&(e.width=Math.round(f*p),e.height=Math.round(b*p)),r.film)return oo(n,r.film,f,b,s,p);n.setTransform(p,0,0,p,0,0),n.fillStyle="#ededed",n.fillRect(0,0,f,b),n.save(),n.translate(v,m),n.scale(h/96,P/96),n.fillStyle=t,n.fillRect(-v*96/h,-m*96/h,f*96/h,b*96/h),n.restore();let c=n.createLinearGradient(0,b*.01,0,b*.79);c.addColorStop(0,"rgba(237,237,237,.99)"),c.addColorStop(.48,"rgba(237,237,237,.52)"),c.addColorStop(1,"rgba(237,237,237,.10)"),n.fillStyle=c,n.fillRect(0,0,f,b);for(let[g,T,C]of l)n.beginPath(),n.ellipse(v+s[0][0]*h,m+s[0][1]*P,h*g,P*g,0,0,bn),n.strokeStyle=T,n.lineWidth=1.8,n.setLineDash(C),n.stroke(),n.setLineDash([]),n.globalAlpha=.05,n.fillStyle=T,n.fill(),n.globalAlpha=1;for(let[g,T,C]of s){n.save(),n.translate(v+g*h,m+T*P),n.scale(h,P);let z=n.createRadialGradient(0,0,.28,0,0,2.65);z.addColorStop(0,"rgba(42,33,23,.22)"),z.addColorStop(.5,"rgba(42,33,23,.095)"),z.addColorStop(1,"rgba(42,33,23,0)"),n.fillStyle=z,n.fillRect(-3,-3,6,6),C&&(n.lineWidth=2/h,n.strokeStyle="#4d7820",n.beginPath(),n.arc(0,0,1.76,0,bn),n.stroke()),n.restore()}}}function ro(e,n,t,o){let a=new Y.Scene,r=new Y.OrthographicCamera(-8,8,8,-8,.1,400),s=va(t),l=to(),p,f,b=!0,v=1.75,m;function h(){if(!f){if(p){let F=n.cloneNode(!1);n.replaceWith(F),n=F,p.dispose(),p=null}f=Jn(n),v=1.28,b=!0,e.dataset.renderer="canvas3d"}}try{let F=n.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!0});F?(p=new Y.WebGLRenderer({canvas:n,context:F,alpha:!0,antialias:!0,preserveDrawingBuffer:!0}),p.setClearColor(0,0),p.outputColorSpace=Y.SRGBColorSpace,e.dataset.renderer="webgl2",n.addEventListener("webglcontextlost",D=>{D.preventDefault(),h()},{once:!0})):h()}catch{h()}a.add(new Y.HemisphereLight(16776439,15197414,1.83));for(let[F,D,N,te,ae]of[[-4,10,7,16776440,2.06],[9,3,6,15988479,.88],[1,5,-7,16775404,1.32]]){let oe=new Y.DirectionalLight(te,ae);oe.position.set(F,D,N),a.add(oe)}let P=new Map;function w(F){return P.has(F)||P.set(F,ua(F).then(D=>new wn(D)).catch(D=>{throw P.delete(F),D})),P.get(F)}let c,g,T=0,C=!1,z=-1;async function x(F,D){if(F===z&&(!D||C))return;z=F,C=D;let N=++T;e.dataset.ready="loading";try{let[te,ae]=await Promise.all([w(F),D?w((F+1)%De.length):null]);if(N!==T)return;c&&a.remove(c.group),g&&a.remove(g.group),c=te,g=ae,a.add(c.group),ae&&a.add(ae.group),e.dataset.actor=De[F].name,e.dataset.ready="yes",m=null,o("")}catch(te){if(N!==T)return;z=-1,e.dataset.ready="no",o("The 3D preview could not load. Check your connection and reload the page."),console.error(te)}}let E=0,M=0,R={},L="";new ResizeObserver(()=>{b=!0}).observe(e);function O(F){let{playing:D,d:N,world:te,dt:ae,yaw:oe,gray:re,ranges:me,calm:be,dialog:Q,talking:Ue,cardH:we}=F,Re=Math.min(window.devicePixelRatio||1,v);if(b||!E||e.clientWidth!==E||e.clientHeight!==M){if(E=e.clientWidth,M=e.clientHeight,!E||!M)return;p&&(p.setPixelRatio(Re),p.setSize(E,M,!1)),f&&f.size(E,M,Re),b=!1,m=null}let{film:le,layout:ge,echo:ve}=F;if(!c||(D||le||ve)&&!g)return;let Z=D?te.npc:{x:0,z:0},V=D?te.player:{x:0,z:le?6.4:0},pe=0,Ae=0,q,J,xe,ce,Ye,ot=[],$e=(D?"play":"portrait")+ge+(le?"film":"")+(ve?"reply":""),Me=Q?Bt(E,M,ge,we,N.scene):null;c.group.visible=D||!ve||le;let at=m===null||L!==$e;if(L=$e,D){J=.53;let _=V.x-Z.x,Se=V.z-Z.z,Xe=Q&&ge==="overhead"&&M>=we+150,it=Q&&(ge==="top"||ge==="custom"&&Me.y>.5),i=Math.min(we+(E<415?20:30),M*.7),u=Xe?i+48:it?i:!Q&&N.mode==="prompt"?107:Q?41:68,A=Q?Xe||it?9:i:N.mode==="manual"?78:49,k=Math.max(M-u-A,Math.min(90,M*.32)),S=Math.max(15,Math.min(Xe?44:29,Math.abs(_)*(Xe?2:1)+6.8)),j=Math.max(9.7,Math.min(24,Math.abs(Se)*Math.sin(J)+8.4));q=Math.min(E/S,k/j);let I=Math.max(0,E/q/2-3.5),H=Math.max(0,(k/q-8)/Math.sin(J)/2);pe=V.x-Te(_*(Xe?ve?0:1:.5),-I,I),Ae=V.z-Te(Se*.5,-H,H),ce=u+k*.5,Ye=[[Z.x,Z.z,!1],[V.x,V.z,!0]],me&&(ot=[...N.track?[[N.lookRadius,"#357495",[2,5]]]:[],...N.follow?[[N.detect,"#6a58ae",[7,6]],[N.gap,"#b05826",[]]]:[],[N.radius,"#3b751e",[6,3]]]),xe=2.55,Z.walk&&(Z.heading=Math.atan2(_,Se));let K=Z.heading||0;c.locate(Z,Math.PI+K,ae,be||at),g.locate(V,te.facing??0,ae,be||at),g.setGray(!1),g.animate(V.walk?"Walk_Loop":"Idle_Loop",ae,be,V.walk?1.55:1),g.group.visible=!0}else{J=.125;let _=Q?Math.min(M*.71,we+(E>416?18:11)):36,Se=M-_;q=Math.max(1,Math.min(E/6.9,(Se-8)/6.8,M/6.9)),ce=(["top","overhead"].includes(ge)&&Q?_:0)+Se*.495+(Q?0:12),xe=2.96,g&&(g.group.visible=le||ve,g.group.visible&&(g.locate(V,le?0:Math.PI+oe,ae,!0),g.setGray(!1),g.animate(ve?"Idle_Talking_Loop":"Idle_Loop",ae,be,1))),Ye=le?[[0,0,!1],[V.x,V.z,!0]]:[[0,0,!1]],c.locate(Z,Math.PI+(le?0:oe),ae,!0)}Q&&ge==="custom"&&(D?(q=Math.max(1,Math.min(E*Me.freeW/(Math.abs(V.x-Z.x)+8),M*Me.freeH/(Math.abs(V.z-Z.z)*Math.sin(J)+8.4))),pe=(V.x+Z.x)*.5,Ae=(V.z+Z.z)*.5):q=Math.max(1,Math.min((E*Me.freeW-10)/6.9,(M*Me.freeH-10)/6.8)),pe-=(Me.x-.5)*E/q,ce=Me.y*M),c.setGray(re);let je=D&&Z.walk;if(c.animate(je?"Walk_Loop":Ue&&!F.editPose?"Idle_Talking_Loop":null,ae,be,je?N.speed/5:1),c.pose(F),le){let _=l.aim(F,E,M,Z,V,c.group.rotation.y,g.group.rotation.y,{centerX:pe,centerY:xe,centerZ:Ae,angle:J,scale:q,yTop:ce});R={w:E,h:M,film:_.lens,bubble:!0},e.dataset.shot!==_.shot&&(e.dataset.shot=_.shot);let Se=_.progress<1?"blending":"framed";return e.dataset.phase!==Se&&(e.dataset.phase=Se),s(R,Ye,[],Re),p?p.render(a,_.lens):(a.updateMatrixWorld(!0),f.render(a,_.lens)),m="shot",R}l.stop(),e.dataset.shot&&(delete e.dataset.shot,delete e.dataset.phase);let rt=E/2-pe*q,ut=ce+xe*q*Math.cos(J)-Ae*q*Math.sin(J),Fe=q*Math.sin(J);R={w:E,h:M,x:rt,y:ut,s:q,sz:Fe,sy:q*Math.cos(J),bubble:D&&Q&&ge==="overhead"&&M>=we+150},s(R,Ye,ot,Re);let Qe=be?[E,M,re,D,ve,rt,ut,q,c.group.rotation.y,g?.group.rotation.y,...Ye.flat()].join("|"):null;return(Qe===null||Qe!==m)&&(r.left=-E/q/2,r.right=E/q/2,r.top=ce/q,r.bottom=(ce-M)/q,r.position.set(pe,xe+100*Math.sin(J),Ae+100*Math.cos(J)),r.lookAt(pe,xe,Ae),r.updateProjectionMatrix(),p?p.render(a,r):(a.updateMatrixWorld(!0),r.updateMatrixWorld(!0),f.render(a,r))),m=Qe,R}function W(F,D,N=0){return R.film?yn(R.film,E,M,F,D,N):[R.x+F*R.s,R.y+D*R.sz-N*R.sy]}function B(F,D){return R.film?no(R.film,E,M,F,D):{x:(F-R.x)/R.s,z:(D-R.y)/R.sz}}return{choose:x,render:O,point:W,unproject:B,restartShot(){l.stop(),e.dataset.phase&&(e.dataset.phase="blending")},get software(){return!!f}}}var d=e=>document.getElementById(e);function io(e,n,t){let o=d("scene"),a=d("dialogue"),r=d("panel"),s=d("words"),l=d("buttons"),p=d("start"),f=matchMedia("(prefers-reduced-motion: reduce)"),b=()=>e().d.reduced||f.matches,v=ro(o,d("world"),d("floor"),i=>{d("stageError").textContent=i,d("stageError").hidden=!i}),m=cn(e().d),h=!1,P=!1,w=!0,c=!1,g=null,T=null,C=.3,z=null,x=null,E=new Set,M=0,R=!0,L=null,X=!1,O=0,W=null,B=-1,F=new Set,D=new Set,N=new Set,te=()=>!!x&&e().d.scene.film&&!b()&&!X;function ae(){X=!1,O++}function oe(){te()&&(X=!0,d("viewBack").hidden=!0,d("filmStatus").textContent="Gameplay camera restored. Conversation continues.",document.activeElement===d("viewBack")&&o.focus({preventScroll:!0}))}let re=()=>performance.now()/1e3,me=(i,u)=>i.setAttribute("aria-pressed",String(u)),be=()=>b()||e().d.transition==="none",Q=i=>{d("spoken").textContent=i},Ue=i=>({auto:"Walk into range to start. Leave to reset.",manual:"Walk into range and tap the talk button.",prompt:"Get close, then press "+i.key+" or tap the prompt."})[i.mode];new IntersectionObserver(i=>{R=i.at(-1).isIntersecting,R||je()}).observe(o);function Re(){h?d("hint").textContent="Move with WASD, arrows or the pad.":e().d.scene.film&&b()?d("hint").textContent="Reduce motion keeps the normal view.":e().d.scene.film&&!b()?d("hint").textContent=e().d.scene.shot==="custom"?"Drag to orbit. Pick a reply to continue.":"Pick a reply or use Exit shot to return.":e().d.track?d("hint").textContent="Point to aim the head. Drag to turn.":d("hint").textContent="Drag to turn. Pick a reply to continue."}function le(){d("roster").replaceChildren(...De.map((i,u)=>{let A=document.createElement("button");return A.className="actor",A.dataset.actor=u,A.innerHTML='<img src="'+ao(u)+'" alt=""><span><b>'+i.name+"</b><small>"+i.role+"</small></span>",A.addEventListener("click",()=>{n(u),A.focus({preventScroll:!0})}),A}))}le();function ge(){let{d:i}=e();for(let u of d("roster").children)me(u,+u.dataset.actor===i.actor);v.choose(i.actor,h||i.scene.film||i.scene.echo!=="off"),d("npcTag").textContent=i.speaker||"NPC",d("exportNote").textContent=P?"This is the gray Studio rig.":"Studio gets a gray rig with your dialogue.",d("appearance").querySelector("span").textContent=P?"Show cast":"Gray NPC",me(d("appearance"),P)}function ve(){let{d:i}=e();Gt(a,i.font);for(let[u,A]of Object.entries(i.colors))o.style.setProperty("--"+u,A);o.style.setProperty("--size",i.size+"px"),o.style.setProperty("--corner",i.corner+"px"),o.style.setProperty("--replyRadius",Math.floor(i.corner*.66)+"px"),d("name").textContent=x?.reply?"You":i.speaker||"NPC",o.dataset.layout=x?.reply?i.scene.echo:i.layout,o.dataset.trigger=i.mode,d("legend").innerHTML="<span>Talk "+i.radius+"</span>"+(i.follow?'<span class="stopRing">Stop '+i.gap+'</span><span class="followRing">Follow '+i.detect+"</span>":"")+(i.track?'<span class="trackRing">Look '+i.lookRadius+"</span>":"")+"<small>1 stud per dot</small>",d("legend").hidden=!h||!w,d("walkHelp").textContent=Ue(i),Re()}function Z(i=!1){if(L&&L.cancel(),L=null,be())return null;let u=e().d,A={opacity:0,transform:{pop:"scale(.84)",slide:"translateY(22px)",fade:"none"}[u.transition]},k={opacity:1,transform:"none"};return L=r.animate(i?[k,A]:[A,k],{duration:u.duration,easing:i?"cubic-bezier(.333,0,.666,.333)":"cubic-bezier(.333,1,.666,1)",fill:"both"}),L}function V(i=!1){if(!x&&!i)return;h&&x&&(m.readyAt=re()+e().d.cool),x=null,B=-1,d("viewBack").hidden=!0,d("filmStatus").textContent="",d("spoken").textContent="";let u=i?null:Z(!0);u?u.onfinish=()=>{!x&&u===L&&(a.hidden=!0,L.cancel(),L=null)}:(L&&L.cancel(),L=null,a.hidden=!0),a.contains(document.activeElement)&&o.focus({preventScroll:!0})}function pe(i=!1){let u=x;if(!u?.reply||re()<u.next)return;let A=u.reply.to;A?J(A,!0):V(),i&&x&&x!==u&&(d("skip").hidden?l.firstElementChild:d("skip"))?.focus({preventScroll:!0})}function Ae(i,u){let A=e().d.scene;x={id:i.id,n:i.n,reply:u,done:!0,start:re(),next:re()+.14,until:re()+A.linger/1e3},d("name").textContent="You",d("skip").hidden=!1,d("skip").textContent="Next",s.textContent=u.text||"Write a reply",s.style.transform="none",s.style.color=e().d.colors.ink,d("speech").scrollTop=0,l.replaceChildren(),l.hidden=!0,B=-1,Q("You. "+s.textContent),Z()}function q(i){let u=x;!u||u.done||(u.done=!0,u.next=re()+(i?.instant?0:.14),s.textContent=u.text,d("skip").hidden=!0,l.hidden=!1,l.style.visibility="",l.inert=!1,l.replaceChildren(...u.options.map((A,k)=>{let S=document.createElement("button");return S.className="reply",S.dir="auto",S.textContent=A.text||"Write a reply",S.dataset.to=String(A.to),S.onclick=()=>{if(x!==u||re()<u.next)return;if(h&&_e(m.npc,m.player)>e().d.radius+1){V(!0);return}let j=document.activeElement===S&&S.matches(":focus-visible");e().d.scene.echo!=="off"&&u.n.replies.includes(A)?Ae(u,A):A.to?J(A.to,!0):V(),j&&x&&(d("skip").hidden?l.firstElementChild:d("skip"))?.focus({preventScroll:!0})},S})),i?.type==="click"&&document.activeElement===d("skip")&&l.firstElementChild?.focus({preventScroll:!0}),Q((e().d.speaker||"NPC")+". "+u.text))}function J(i,u=!0,A=!1){let{d:k}=e(),S=k.lines.find(K=>K.id===i);if(!S)return V(!0);A&&(E.clear(),ae()),B=-1,d("skip").textContent="Skip",E.add(i);let j=S.text||"Write a line for your NPC.",I=On(j),H=[];I.forEach((K,$)=>{(k.reveal==="type"||/\s/u.test(K))&&H.push($+1)}),H.at(-1)!==I.length&&H.push(I.length),x={id:i,text:j,start:re(),n:S,options:zn(S,E),done:!1,pieces:I,step:H,shown:-1},a.hidden=!1,p.hidden=!0,a.dataset.line=i,l.hidden=!1,l.style.visibility="hidden",l.inert=!0,l.replaceChildren(...x.options.map(K=>{let $=document.createElement("span");return $.className="reply",$.dir="auto",$.textContent=K.text||"Write a reply",$})),d("skip").hidden=!1,d("speech").scrollTop=0,s.textContent="",s.style.transform="none",s.style.color=S.fx==="accent"?k.colors.accent:k.colors.ink,d("name").textContent=k.speaker||"NPC",u?Z():L&&(L.cancel(),L=null),!u||b()||k.reveal==="instant"?q({instant:!u}):xe(re())}function xe(i){let u=x;if(!u)return;let{d:A}=e();if(u.reply){i>=u.until&&pe(document.activeElement===d("skip"));return}let k=i-u.start;if(!u.done){let I=Math.floor(k*A.rate/(A.reveal==="word"?5:1));if(I>=u.step.length||b())q();else if(u.shown!==I){let H=I>0?u.step[I-1]:0,K=document.createElement("span");K.style.visibility="hidden",K.setAttribute("aria-hidden","true"),K.textContent=u.pieces.slice(H).join(""),s.replaceChildren(u.pieces.slice(0,H).join(""),K),u.shown=I}}let S=A.amount,j=b()?"plain":u.n.fx;s.style.transform=j==="float"?"translateY("+Math.sin(k*5)*S+"px)":j==="shake"?"translate("+Math.sin(k*30)*S*.6+"px,"+Math.cos(k*23)*S*.35+"px)":"none",s.style.color=j==="pulse"?"color-mix(in srgb, "+A.colors.accent+" "+(1-Math.cos(k*4))*50+"%, "+A.colors.ink+")":u.n.fx==="accent"?A.colors.accent:A.colors.ink}function ce(){let{d:i}=e();h&&(x||re()<m.readyAt||_e(m.npc,m.player)>i.radius)||(m.autoArmed=!1,J(i.start,!0,!0))}function Ye(i,u,A){let{d:k}=e(),S=m.player,j=m.npc,I=ze=>Number(N.has(ze)||F.has(ze)),H=I("right")-I("left"),K=I("down")-I("up");if(H||K){g=null;for(let ze of _.values())ze.used=!0}g?.approach&&k.follow&&_e(j,S)<=Math.min(k.radius-.5,Math.max(4,k.gap+.14))&&(g=null),g?.leaving&&_e(j,S)>Math.max(k.follow?k.detect:0,k.radius)+2&&(g=null),g&&(H=g.x-S.x,K=g.z-S.z);let $=Math.hypot(H,K);if(S.walk=$>.001,S.walk){let ze=g?Math.min(i*16,$):i*16;S.x+=H/$*ze,S.z+=K/$*ze,m.facing=Math.atan2(-H,-K),g&&ze===$&&(g=null)}Nn(j,[S],k,i);let ie=_e(j,S);m.inside=ie<=k.radius,ie>k.radius+1&&(x&&V(!0),m.autoArmed=!0);let he=u>=m.readyAt;if(k.mode==="auto"&&m.inside&&m.autoArmed&&he&&!x&&ce(),!A)return;let qe=ie.toFixed(1)+" studs";d("dist").textContent!==qe&&(d("dist").textContent=qe);let st=x?qe+" · "+(x.reply?"Next skips the pause.":te()?"Exit shot keeps dialogue open.":"Walk away to end."):Ue(k);d("walkHelp").textContent!==st&&(d("walkHelp").textContent=st);let Nt=x?"Talking":he?k.follow?j.status:m.inside&&k.mode!=="auto"?"In range":j.status:"Waiting";d("activity").textContent!==Nt&&(d("activity").textContent=Nt);let vt=m.inside&&!x&&he&&k.mode!=="auto"&&a.hidden;if(vt){let ze=k.mode==="prompt"?k.key:"";if(p.dataset.key!==ze||p.dataset.action!==k.action||p.dataset.name!==k.speaker){if(p.replaceChildren(),ze){let Tn=document.createElement("kbd");Tn.textContent=ze,p.append(Tn)}let en=document.createElement("span");en.textContent=k.action||"Talk";let Pn=document.createElement("small");Pn.textContent=k.speaker||"NPC",en.append(Pn),p.append(en),p.dataset.key=ze,p.dataset.action=k.action,p.dataset.name=k.speaker}}p.hidden=!vt,d("playerTag").hidden=!!x,d("npcTag").hidden=!!x||vt;let yt=d("controlHint"),_t=x?"":he?m.inside?k.mode==="auto"&&!m.autoArmed?"Walk away to talk again":"":"Move "+Math.ceil(ie-k.radius)+" studs closer":"Ready in "+Math.ceil(m.readyAt-u)+"s";yt.textContent!==_t&&(yt.textContent=_t),yt.hidden=!_t}function ot(i){let u=h?m.npc:{x:0,z:0},A=h?m.player:{x:0,z:6.4},[k,S]=v.point(u.x,u.z,6.5),[j,I]=v.point(A.x,A.z,6.45),H=($,ie,he)=>{$.style.left=ie+"px",$.style.top=he+"px"};if(H(d("npcTag"),k,S),H(d("playerTag"),j,I),(k<0||k>i.w||S<0||S>i.h)&&!x?(d("npcTag").hidden=!1,d("npcTag").textContent=(k<12?"← ":k>i.w-12?"→ ":S<12?"↑ ":"↓ ")+(e().d.speaker||"NPC"),H(d("npcTag"),Te(k,76,i.w-76),Te(S,80,i.h-8))):d("npcTag").textContent!==(e().d.speaker||"NPC")&&(d("npcTag").textContent=e().d.speaker||"NPC"),!p.hidden&&e().d.mode==="prompt"){let $=p.offsetWidth/2;H(p,Te(k,$+4,i.w-$-4),Te(S-6,104,i.h-60))}else p.style.left&&(p.style.left="",p.style.top="");if(!a.hidden&&o.dataset.layout==="overhead"){let $=a.offsetWidth/2,ie=a.offsetHeight,he=x?.reply?A:u,[qe,st,Nt=!0]=v.point(he.x,he.z,i.film?5.87:6.5),vt=i.bubble&&Nt&&st>=ie+(i.film?12:55)&&st<i.h&&qe>8&&qe<i.w-8;if(a.classList.toggle("fallback",!vt),vt){let yt=Te(qe,$+6,i.w-$-6);a.style.setProperty("--tail",Te(qe-yt+$,22,$*2-22)+"px"),a.style.left="clamp(min(50%, 11.875rem), "+yt+"px, max(50%, 100% - 11.875rem))",a.style.top="clamp(4px, "+(st-ie-3)+"px, 100% - "+(ie+9)+"px)"}else a.style.left="",a.style.top=""}else a.style.left="",a.style.top="",a.classList.remove("fallback")}function $e(){o.dataset.layout==="overhead"&&(a.style.left=a.style.top="",a.style.removeProperty("--tail")),!p.hidden&&e().d.mode==="prompt"&&(p.style.left="50%",p.style.top="50%")}window.addEventListener("resize",$e),new ResizeObserver($e).observe(o);function Me(i){if(requestAnimationFrame(Me),document.hidden||!R||document.querySelector("dialog[open]")){M=0;return}if(M&&i-M<(v.software?39:1e3/55))return;let u=M?Math.min((i-M)/1e3,.25):.016;M=i;let A=i/1e3;if(h&&Se(),h){let ie=u;for(;ie>1e-5;){let he=Math.min(.016666666666666666,ie);ie-=he,Ye(he,A,ie<=1e-5)}}xe(A),h&&x&&b()&&(X=!0);let{d:k,editPose:S}=e(),j=!!x?.reply,I=te(),H=j?k.scene.echo:k.layout;for(let[ie,he]of Object.entries({layout:H,role:j?"player":"npc",film:I,plan:x?H:"",userAngle:I&&k.scene.shot==="custom"&&!h}))o.dataset[ie]!==String(he)&&(o.dataset[ie]=he);if(d("viewBack").hidden===I&&(d("viewBack").hidden=!I),H==="custom"){let ie=Ht(o.clientWidth,o.clientHeight,k.scene);for(let he of["x","y","w","h"]){let qe="--custom"+he.toUpperCase(),st=ie[he]+"px";a.style.getPropertyValue(qe)!==st&&a.style.setProperty(qe,st)}}!h&&!I&&(a.style.left||a.classList.contains("fallback"))&&(a.style.left=a.style.top="",a.style.removeProperty("--tail"),a.classList.remove("fallback"));let K=a.hidden?0:a.offsetHeight,$=v.render({playing:h,d:k,world:m,dt:u,yaw:C,gray:P,ranges:w,calm:b(),dialog:!a.hidden,talking:x&&!x.done,cardH:K,editPose:h?null:S,trackPoint:T,layout:H,film:I,echo:j,take:O});$&&(h||I)&&ot($)}function at(i=!0){let{d:u,id:A}=e();ge(),ve(),!h&&i&&J(A,!1,!0),h&&i&&x&&J(u.lines.some(k=>k.id===x.id)?x.id:u.start,!1,!1)}function je(){F.clear(),D.clear(),W&&t(null),W=null,N.clear(),_.clear(),g=null,z=null;for(let i of document.querySelectorAll("[data-dir]"))i.classList.remove("pressed")}function rt(){V(!0),je(),m=cn(e().d),d("noRig").hidden=!0}function ut(){o.focus({preventScroll:!0});let i=d("live").getBoundingClientRect();(i.top<0||i.bottom>innerHeight)&&d("live").scrollIntoView({block:"start",behavior:b()?"instant":"smooth"})}function Fe(i,u=!0){V(!0),je(),h=i,o.dataset.play=String(i),d("live").dataset.play=String(i),me(d("closeUp"),!i),me(d("play"),i),d("hud").hidden=d("walkTools").hidden=!i,p.hidden=d("playerTag").hidden=d("npcTag").hidden=d("controlHint").hidden=!0,d("replay").querySelector("span").textContent=i?"Restart":"Replay",d("replay").title=i?"Reset both characters":"Replay the opening line",d("replay").setAttribute("aria-label",i?"Restart play test":"Replay dialogue"),o.setAttribute("aria-label",i?"3D play test. Walk with WASD or arrow keys.":"3D character preview. Turn with left and right arrows."),a.classList.remove("fallback"),a.style.removeProperty("--tail"),a.style.left=a.style.top="",rt(),at(),u&&ut()}let Qe={w:"up",s:"down",a:"left",d:"right",arrowleft:"left",arrowright:"right",arrowup:"up",arrowdown:"down"},_=new Map;function Se(){F.clear();let i;try{i=Array.from(navigator.getGamepads?.()||[]).find(I=>I&&I.mapping==="standard"&&I.connected)}catch{return}if(!i||document.activeElement?.closest("input,select,textarea,dialog")||!document.hasFocus()){D.clear();return}let[u,A]=i.axes;Math.abs(u)>.35&&F.add(u>0?"right":"left"),Math.abs(A)>.35&&F.add(A>0?"down":"up");let k=I=>!!i.buttons[I]?.pressed,S=I=>k(I)&&!D.has(I),j=[...l.querySelectorAll("button.reply")];if(x){if(S(1))V();else if(S(3))oe();else if(S(0))x.reply?pe():x.done?j[Math.max(0,B)]?.click():q();else if(j.length&&(S(12)||S(13)||S(14)||S(15))){let I=S(12)||S(14)?-1:1;B=B<0?I===1?0:j.length-1:(B+I+j.length)%j.length,j[B].focus({preventScroll:!0});let H=j[B].getBoundingClientRect(),K=d("speech").getBoundingClientRect();H.bottom>K.bottom?d("speech").scrollTop+=H.bottom-K.bottom+4:H.top<K.top&&(d("speech").scrollTop-=K.top-H.top+4)}}else S(2)&&!p.hidden&&ce(),["up","down","left","right"].forEach((I,H)=>{k(H+12)&&F.add(I)});j.forEach((I,H)=>I.classList.toggle("padFocus",H===B)),D.clear(),i.buttons.forEach((I,H)=>{I.pressed&&D.add(H)})}for(let i of document.querySelectorAll("[data-dir]")){let u=i.dataset.dir,A=()=>{let S=m.player;g={x:S.x+(u==="right"?1:u==="left"?-1:0),z:S.z+(u==="down"?1:u==="up"?-1:0)}};i.addEventListener("pointerdown",S=>{S.button||!h||(S.preventDefault(),i.setPointerCapture(S.pointerId),_.set(S.pointerId,{dir:u,used:!1}),i.classList.add("pressed"),N.add(u),g=null)});let k=S=>{let j=_.get(S.pointerId);N.delete(u),i.classList.remove("pressed"),_.delete(S.pointerId),h&&j&&!j.used&&["mouseup","pointerup"].includes(S.type)&&A()};for(let S of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(S,k);i.addEventListener("mousedown",S=>{S.button||_.size||N.has(u)||!h||(_.set(void 0,{dir:u,used:!1}),N.add(u),i.classList.add("pressed"),g=null,window.addEventListener("mouseup",k,{once:!0}))}),i.onclick=S=>{!S.detail&&h&&A()}}window.addEventListener("keydown",i=>{if(i.ctrlKey||i.metaKey||i.altKey||i.target.closest("input,textarea,select,dialog,[contenteditable]")||d("modal").open)return;let u=i.key.toLowerCase(),A=Qe[u];if(R){if(u==="escape"&&c){te()&&oe(),it(!1);return}if(!h&&i.target===o&&(u==="arrowleft"||u==="arrowright")){te()?e().d.scene.shot==="custom"&&(t("orbit",{orbit:Te(e().d.scene.orbit+(u==="arrowleft"?-5:5),-180,180)}),t(null)):C+=u==="arrowleft"?-.18:.18,i.preventDefault();return}if(h&&A){i.preventDefault(),N.add(A),g=null;return}if(!i.repeat){if(h&&!p.hidden&&e().d.mode==="prompt"&&u===e().d.key.toLowerCase()){i.preventDefault(),ce();return}(h||o.contains(i.target))&&(x&&(u==="escape"||u==="backspace")?(i.preventDefault(),V()):x&&u==="v"?(i.preventDefault(),oe()):x?.reply&&(u===" "||u==="enter")&&i.target.tagName!=="BUTTON"?(i.preventDefault(),pe(!0)):x&&!x.done&&(u===" "||u==="enter")&&i.target.tagName!=="BUTTON"?(i.preventDefault(),q()):x?.done&&/^[1-4]$/.test(u)&&l.children[Number(u)-1]?.click())}}}),window.addEventListener("keyup",i=>N.delete(Qe[i.key.toLowerCase()]));let Xe=()=>{je(),h&&x&&oe()};window.addEventListener("blur",Xe),document.addEventListener("visibilitychange",()=>{document.hidden&&Xe()}),document.addEventListener("focusin",i=>{i.target.closest("input,select,textarea,dialog")&&je()}),o.addEventListener("pointerdown",i=>{if(i.button!==0||i.target.closest("button")||W||!i.isPrimary)return;let u=e().d.scene;if(!h&&o.dataset.layout==="custom"&&i.target.closest("#panelHandle")){i.preventDefault(),W={type:"panel",id:i.pointerId,x:i.clientX,y:i.clientY,r:Ht(o.clientWidth,o.clientHeight,u),xPct:u.xPct,yPct:u.yPct},o.setPointerCapture(i.pointerId);return}if(!i.target.closest("#dialogue")){if(!h&&te()){u.shot==="custom"&&(W={type:"orbit",id:i.pointerId,x:i.clientX,y:i.clientY,orbit:u.orbit,pitch:u.pitch},o.setPointerCapture(i.pointerId));return}if(h){let A=o.getBoundingClientRect(),k=v.unproject(i.clientX-A.left,i.clientY-A.top);Number.isFinite(k.x)&&Number.isFinite(k.z)&&(g=k)}else z={x:i.clientX,yaw:C},o.setPointerCapture(i.pointerId)}}),o.addEventListener("pointermove",i=>{if(h)return;if(W&&W.id===i.pointerId){let A=i.clientX-W.x,k=i.clientY-W.y,S=(j,I,H,K)=>Te(Math.round(j+I),H,K);if(W.type==="panel"){let{spanX:j,spanY:I}=W.r;t("panel",{xPct:j?S(W.xPct,A*100/j,0,100):W.xPct,yPct:I?S(W.yPct,k*100/I,0,100):W.yPct})}else t("orbit",{orbit:S(W.orbit,-A*.52,-180,180),pitch:S(W.pitch,k*.24,-30,55)});return}if(z){C=z.yaw+(i.clientX-z.x)*.014;return}let u=o.getBoundingClientRect();T={yaw:((i.clientX-u.left)/u.width-.5)*2.5,pitch:(.32-(i.clientY-u.top)/u.height)*1.5,len:5}});for(let i of["pointerup","pointercancel","lostpointercapture"])o.addEventListener(i,u=>{z=null,W?.id===u.pointerId&&(t(null),W=null)});o.addEventListener("pointerleave",()=>{T=null});function it(i){c=i;let u=d("expand");me(u,i),u.title=i?"Exit expanded view":"Expand preview",u.setAttribute("aria-label",u.title),u.innerHTML=GRUG.icon(i?"cross":"expand");for(let A of document.querySelectorAll(".top,.heading,#editor,.fileBar"))A.inert=i;document.body.classList.toggle("expanded",i),i?o.focus():u.focus({preventScroll:!0})}return d("expand").onclick=()=>it(!c),d("play").onclick=()=>Fe(!0),d("closeUp").onclick=()=>Fe(!1),d("see").onclick=()=>Fe(!1),d("test").onclick=()=>Fe(!0),d("skip").onclick=i=>x?.reply?pe(!0):q(i),d("viewBack").onclick=oe,d("end").onclick=()=>V(),d("start").onclick=ce,d("replay").onclick=()=>{h?rt():(C=.3,v.restartShot(),J(e().d.start,!0,!0))},d("appearance").onclick=()=>{P=!P,ge()},d("rings").onclick=()=>{w=!w,me(d("rings"),w),ve()},d("approach").onclick=()=>{let i=m,u=e().d,A=Math.max(3,Math.min(8,u.radius-2)),k=A*.64;g={x:i.npc.x+k,z:i.npc.z+Math.sqrt(A*A-k*k),approach:!0}},d("retreat").onclick=()=>{let i=m,u=e().d;g={leaving:!0,x:i.player.x,z:Math.max(i.npc.z,i.player.z)+(u.follow?Math.max(u.detect,u.radius)*16/(16-u.speed):u.radius)+4}},Fe(!1,!1),requestAnimationFrame(Me),{refresh:at,allowShot:ae,stopWalking:je,mode:Fe,show:J,close:V,get playing(){return h},focusScene:ut,resetWalk:rt,replayLine(){h&&Fe(!1,!1),v.restartShot(),J(e().id,!0,!0)},get reduced(){return b()},setRig(i){m.npc.capable=i,d("noRig").hidden=i},get rig(){return m.npc.capable}}}function so(e){return'<section id="practice" class="tree" aria-label="Practice moving a part in Explorer"><div class="treeHeader split"><span>Explorer practice</span><button id="tryAgain" class="textLink" hidden>'+se("rotate")+'Reset</button></div><div class="treeRow" style="--depth:0">'+se("globe")+'<b>Workspace</b></div><div class="treeRow" style="--depth:1">'+se("box")+'<b>DialogueNPC</b><small>Gray demo</small></div><div id="practiceFrom"><button id="movePart" class="treeRow chosen" style="--depth:2" aria-pressed="false" title="Pick up the invisible dialogue part">'+se("cube")+"<b>GrugDialogue</b><small>Invisible Part</small>"+se("hand")+'</button></div><div id="practiceTo"><button class="treeRow" id="dropModel" style="--depth:1" aria-label="Move only the dialogue part into YourNPC">'+se("box")+'<b>YourNPC</b><small>Drop on this model</small></button><div class="treeRow" style="--depth:2">'+se("person")+'<b>Humanoid</b></div><div class="treeRow" style="--depth:2">'+se("cube")+"<b>HumanoidRootPart</b><small>"+(e?"Unanchored":"Body can stay anchored")+'</small></div><div class="treeRow" style="--depth:2">'+se("person_body")+'<b>Head, body &amp; joints</b></div></div><p id="practiceHint" role="status">Try it here. Drag the green part onto YourNPC, or tap each one in order.</p></section>'}function lo(){let e=c=>document.getElementById(c),n=e("practice");if(!n)return;let t=e("movePart"),o=e("dropModel"),a=e("practiceFrom"),r=e("practiceTo"),s=e("practiceHint"),l=e("tryAgain"),p=s.textContent,f=null,b=!1,v=!1;function m(c){v=c,t.setAttribute("aria-pressed",String(c)),n.classList.toggle("selected",c),s.textContent=c?"Now choose YourNPC. The part carries your scripts and settings.":p}function h(c){b!==c&&(b=c,m(!1),(c?r:a).append(t),t.disabled=o.disabled=c,t.querySelector("small").textContent=c?"Under YourNPC":"Invisible Part",o.querySelector("small").textContent=c?"Model":"Drop on this model",l.hidden=!c,n.classList.toggle("complete",c),s.textContent=c?"Right spot! In Studio, repeat this move with Play stopped. Then press Play to link the part.":p,(c?l:t).focus({preventScroll:!0}))}t.addEventListener("click",()=>{b||m(!v)}),o.onclick=()=>{v?h(!0):(m(!0),t.focus({preventScroll:!0}))},l.onclick=()=>h(!1);function P(c){let g=o.getBoundingClientRect();return c.clientX>=g.left-4&&c.clientX<=g.right+4&&c.clientY>=g.top-5&&c.clientY<=g.bottom+5}t.onpointerdown=c=>{c.button||f||b||(f={x:c.clientX,y:c.clientY,id:c.pointerId},t.setPointerCapture(c.pointerId))},t.onpointermove=c=>{if(!f||c.pointerId!==f.id)return;let g=c.clientX-f.x,T=c.clientY-f.y;!f.started&&Math.hypot(g,T)<4||(f.started=!0,v||m(!0),t.classList.add("lifted"),t.style.transform="translate("+g+"px,"+(T-16)+"px) rotate(-2deg)",o.classList.toggle("over",P(c)))};function w(c){if(!f||f.id!==c.pointerId)return;let g=f.started;f=null,t.classList.remove("lifted"),t.style.transform="",o.classList.remove("over"),g&&((c.type==="pointerup"||c.type==="mouseup")&&P(c)?h(!0):m(!1))}for(let c of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(c,w);t.onmousedown=c=>{f||b||c.button||(f={x:c.clientX,y:c.clientY,id:void 0})},n.addEventListener("mousemove",c=>{f&&f.id===void 0&&t.onpointermove(c)}),n.addEventListener("mouseup",w),n.addEventListener("mouseleave",c=>{f&&f.id===void 0&&w(c)})}function co(e,n,t,o){let a=d("modal"),r=d("modalBody"),s,l=(w,c,g="g-btn")=>'<button class="'+g+'" data-guide="'+w+'">'+c+"</button>";function p(){a.close(),s?.focus?.({preventScroll:!0})}function f(w,c){n.stopWalking(),d("modalTitle").textContent=w,r.innerHTML=c,a.open||(s=document.activeElement,a.showModal()),a.scrollTop=0,r.scrollTop=0}d("dismiss").onclick=p,a.addEventListener("click",w=>{if(w.target!==a)return;let c=a.getBoundingClientRect();(w.clientX<c.left||w.clientX>c.right||w.clientY<c.top||w.clientY>c.bottom)&&p()});function b(w,c,g,T){f(w,"<p>"+et(c)+'</p><div class="modalActions row">'+l("close","Cancel","g-btn g-btn--ghost")+l("yes",et(g),"g-btn g-btn--ink")+"</div>"),r.querySelector("[data-guide=yes]").onclick=()=>{p(),T()}}function v(w="demo",c=""){let g=e().d,T={prompt:"Press "+g.key+", use gamepad X or tap the prompt.",manual:"Click or tap the talk button.",auto:"Walk into range. Step outside before starting again."}[g.mode],C=c?'<div class="notice row">'+se("checkmark")+"<span><b>"+c+"</b> · Check your downloads.</span></div>":"",z='<div class="g-seg guideNav" role="group" aria-label="Setup choices">'+[["demo","Gray NPC"],["rig","My NPC"],["help","Troubleshoot"]].map(([E,M])=>'<button data-guide="'+E+'" aria-pressed="'+(w===E)+'">'+M+"</button>").join("")+"</div>",x="";w==="demo"?x='<h3>Use the gray NPC</h3><ol class="steps"><li><b>Import the file.</b> In Roblox Studio, stop Play and open Explorer. Right-click <b>Workspace</b> and choose <b>Insert → Import Roblox Model</b>. Some versions call it <b>Insert from File</b>. Pick <b>DialogueNPC.rbxmx</b>.</li><li><b>Place the whole model.</b> Move <b>DialogueNPC</b> onto a flat baseplate near your spawn. The three outfits are browser examples. The Studio rig is gray.</li><li><b>Press Play.</b> Walk within <b>'+g.radius+" studs</b>. "+T+' Use Skip for the full line. Move away or tap × to close.</li></ol><p class="note">'+(g.follow?"Follow is on. The demo root comes unanchored and the server controls movement.":"This demo stays put. Only its root is anchored.")+" Keep all scripts inside the invisible part. No extra installer or script placement is needed.</p>"+(g.scene.film?'<p class="small">This conversation uses the cutscene camera. Use <b>Exit shot</b> or V to restore your view. '+l("shotHelp","Camera tips","textLink")+"</p>":"")+'<details class="rigGuide"><summary>See the Explorer layout</summary>'+hn(g.follow,!1,!0)+'</details><div class="modalActions row">'+l("rig","Use my own NPC","g-btn g-btn--ghost")+l(c?"close":"full",c?"Got it":"Export NPC","g-btn g-btn--brand")+"</div>":w==="rig"?x="<h3>Move one part into your NPC</h3><p>Stop Play. In Explorer, expand <b>DialogueNPC</b>. Drag just <b>GrugDialogue</b> onto your NPC’s <b>Model</b> name. Keep its children inside.</p>"+so(g.follow)+'<p class="small">Have the part-only file? Right-click your NPC model. Choose <b>Insert → Import Roblox Model</b> and open <b>GrugDialogue.rbxmx</b>. Use one part per NPC.</p><h4>Let the script attach it</h4><p>Leave the part anchored while editing. On Play, it unanchors itself, moves above the head and welds to the root. No manual weld is needed. It never anchors your rig.</p><h4>For a following NPC</h4><p>Use a complete, living rig with a <b>Humanoid</b>, an unanchored <b>HumanoidRootPart</b>, working joints and a walkable floor. Switch on Follow before export. Remove competing movement scripts from a test copy.</p><h4>Head tracking and idle poses</h4><p>In the NPC tab, turn on <b>Head follows player</b>, then set the distance and turn limits. Choose an idle loop and use <b>Edit poses</b> for a custom sequence. These are local joint offsets. They leave your Animator’s tracks playing and need no AnimationId. Reduce motion turns these effects off.</p><p>Use standard R6 or R15 <b>Motor6D</b> joints, or compatible kinematic <b>AnimationConstraint</b> joints. For tracking, Neck links Torso or UpperTorso to Head. R15 setups vary. Check your own rig in Play.</p><h4>For a stationary prop</h4><p>Turn off Follow, head tracking and idle poses. In Workspace, select GrugDialogue and use Move to put it one stud above the prop. Its talk point is three studs below the part.</p><div class="modalActions row">'+l("help","Check my rig","g-btn g-btn--ghost")+l(c?"close":"part",c?"Got it":"Export part only","g-btn g-btn--brand")+"</div>":x='<h3>Check your setup</h3><p>In Play, open <b>GrugDialogue → RigStatus → Value</b> in Properties. Studio also shows a nearby setup hint for incompatible rigs.</p><h4>No talk button</h4><p>Use <b>Play</b> with a test player. Check the distance and selected trigger. For a prompt, face the NPC with a clear view above its head. A wall or another prompt using the same key can hide it. For Automatic, leave the range and walk back in. Keep the scripts inside GrugDialogue.</p><h4>Camera stays put</h4><p>Turn on Use cutscene camera before exporting. Leave CutsceneCamera disabled in the part. A temporary copy runs in your PlayerScripts during dialogue. Reduced motion, VR and an existing Scriptable camera keep the normal view.</p><h4>Dialogue works but the NPC stays put</h4><p>Move the part beside Humanoid and HumanoidRootPart. Missing either leaves it stationary. Check for anchored body parts, a weld to the ground or a blocked path. For a new rig, use Studio’s Rig Builder.</p><h4>Head tracking or idle doesn’t move</h4><p>Check for a Neck joint from Torso or UpperTorso to Head. Use Motor6D or a compatible kinematic AnimationConstraint with both attachments. Missing or unsupported joints skip that motion. Idle fades while walking. Reduced motion disables the effects. These are procedural poses without an animation ID.</p><h4>Make changes</h4><p>Open the original .rbxmx in this maker. Export again and replace just the old part while stopped. If switching the gray demo to Follow, replace the whole demo so its root can move.</p><p class="small">These are prewritten conversations. They do not grant rewards, send chat or save player progress. Review your text and test in a private place before release.</p>',f("Studio setup",C+z+x),w==="rig"&&lo()}function m(){f("Camera and layout tips",'<h3>Frame the conversation</h3><ol class="steps"><li>In <b>Scene</b>, turn on <b>Use cutscene camera</b>. Choose NPC close-up, Two-shot, Player face or Over shoulder. Use <b>Custom angle</b> to orbit and adjust height, distance, field of view or side offset.</li><li>Choose where the NPC talks. For <b>Custom</b>, drag the name bar in Preview or adjust the position and size sliders. The view keeps text on screen. Scroll inside the panel for long lines.</li><li>Under <b>Player replies</b>, show the chosen words above the player or on screen. Turn on <b>Cut to the player</b> for a reverse shot. Continue and Goodbye shortcuts have no player line.</li><li>Use <b>Try scene</b> for a staged conversation. In <b>Play</b>, walk up and start talking to test your trigger. In Studio, the camera changes only for the player in that conversation.</li></ol><h4>Return to gameplay</h4><p><b>Exit shot</b>, V or gamepad Y restores the view while keeping dialogue open. Skip reveals text. Next advances a player reply. Space or Enter works for both. Choose a reply with 1–4 or use the D-pad and A. Close with ×, Backspace or gamepad B. Walking out of range also ends the conversation.</p><h4>When the view stays put</h4><p>Reduced motion, VR and an existing Scriptable camera keep the normal view. Overhead text moves to a screen panel when it would be hard to see. The camera can pass through walls or large accessories. Check each approach in Studio. Hiding the native prompt during a camera move leaves the conversation open.</p><p class="small">The optional camera helper travels with GrugDialogue. Leave it there. An active copy starts for the participant in PlayerScripts and removes itself when finished.</p>')}function h(){let w=JSON.parse(d("notices").textContent);f("Credits & licenses",'<p><b>Dialogue Maker by Grug Digital.</b> Mira, Ben and Cleo use Grug’s General 1 Classic R6 models. Character artwork and textures stay in this app. The gray rig uses native parts and Grug’s original R6 joint frames.</p><h3>Colors from Lospec</h3><ul class="creditList">'+Vt.map(c=>'<li><a href="'+c.url+'" target="_blank" rel="noopener noreferrer">'+c.name+"</a> by "+c.author+"</li>").join("")+"</ul><h3>Animation and fonts</h3><p>Original poses use joint offsets. Browser movement and the gray rig’s walk use Grug’s R6 adaptation of Quaternius Universal Animation Library clips, CC0. Browser fonts are local previews. The export uses Roblox’s built-in fonts and may wrap text differently.</p><p>Grug Digital v3, Three.js and fflate are bundled. No requests are made to external services. Credit links open only if selected.</p><details><summary>Software, character and font notices</summary><pre>"+et(Object.entries(w).map(([c,g])=>c+`
`+g).join(`

`))+"</pre></details>")}function P(){f("Starter stories",'<p>Choose a conversation to replace the current lines and speaker. Your style and behavior settings stay the same. You can undo this change.</p><div class="storyChoices">'+De.map((w,c)=>'<button data-guide="story'+c+'" class="row"><img alt="" src="'+d("roster").children[c].querySelector("img").src+'"><span><b>'+["Moon Café","Comet Run","First ollie"][c]+"</b><small>"+w.name+" · "+w.role+"</small></span>"+se("arrow_right")+"</button>").join("")+"</div>")}return r.addEventListener("click",w=>{let c=w.target.closest("[data-guide]")?.dataset.guide;if(c){if(c==="close")return p();if(c==="shotHelp")return m();if(c==="full"||c==="part"){p(),t(c==="part");return}if(c.startsWith("story")){p(),o(+c[5]);return}["demo","rig","help"].includes(c)&&v(c)}}),{studio:v,credits:h,stories:P,confirm:b,cutscene:m}}var uo={times:[0,.06665,.1333,.19995,.2666,.33325,.3999,.46655,.5332,.59985,.6665,.73315,.7998,.86645,.9331,.99975,1.0664,1.13305,1.1997,1.26635,1.333],joints:[["RootJoint",[[.01504,-.11076,-.15301,-.0725,.025,.0112,.997],[-.00893,-.12363,-.15946,-.0753,.0266,.012,.9967],[-.02985,-.11311,-.16828,-.0802,.0245,.011,.9964],[-.04628,-.08659,-.17502,-.085,.0197,.0085,.9962],[-.06035,-.05329,-.17678,-.0873,.0137,.005,.9961],[-.06943,-.02476,-.17215,-.0859,.0072,.0011,.9963],[-.07427,-.01146,-.16344,-.082,3e-4,-.0029,.9966],[-.07204,-.021,-.15485,-.0772,-.0065,-.0065,.997],[-.06217,-.04884,-.14835,-.073,-.0129,-.0095,.9972],[-.04663,-.08237,-.14816,-.071,-.0186,-.0119,.9972],[-.02656,-.11082,-.15254,-.0723,-.023,-.0136,.997],[-.00459,-.12396,-.16076,-.076,-.0257,-.0143,.9967],[.01767,-.11344,-.16929,-.0808,-.0258,-.0138,.9963],[.03655,-.08673,-.1748,-.085,-.0226,-.0119,.9961],[.05251,-.05329,-.176,-.087,-.0171,-.0088,.996],[.06168,-.02481,-.17205,-.0859,-.01,-.005,.9962],[.06512,-.01158,-.16424,-.0824,-.002,-9e-4,.9966],[.06205,-.02122,-.15668,-.0781,.0062,.003,.9969],[.05117,-.04912,-.15199,-.0743,.0139,.0064,.9971],[.0347,-.08265,-.151,-.0724,.0204,.0092,.9971],[.01504,-.11076,-.15301,-.0725,.025,.0112,.997]]],["Neck",[[-0,0,-0,-.0442,-.0067,-.0091,.999],[-0,0,-0,-.0453,-.009,-.0097,.9989],[-0,0,-0,-.0484,-.0091,-.0086,.9987],[-0,0,-0,-.0503,-.0077,-.0058,.9987],[-0,0,-0,-.049,-.0061,-.0019,.9988],[-0,0,-0,-.0488,-.0046,.0025,.9988],[-0,0,-0,-.0499,-.0029,.0069,.9987],[-0,0,-0,-.0513,-.001,.0107,.9986],[-0,0,-0,-.0518,.001,.0135,.9986],[-0,0,-0,-.0503,.0031,.0153,.9986],[-0,0,-0,-.0461,.005,.0163,.9988],[-0,0,-0,-.0408,.0064,.0164,.999],[-0,0,-0,-.0376,.0068,.0152,.9992],[-0,0,-0,-.0442,.0063,.0131,.9989],[-0,0,-0,-.0552,.0055,.0102,.9984],[-0,0,-0,-.0627,.0044,.0072,.998],[-0,0,-0,-.0629,.0033,.0024,.998],[-0,0,-0,-.0593,.0018,-.0024,.9982],[-0,0,-0,-.0537,-6e-4,-.0054,.9985],[-0,0,-0,-.0476,-.0034,-.0079,.9988],[-0,0,-0,-.0442,-.0067,-.0091,.999]]],["Right Shoulder",[[.07659,-.0354,-.22754,.3352,-.0358,.1184,.934],[.07442,-.02556,-.23547,.35,-.0376,.1147,.9289],[.07308,-.03318,-.22372,.3306,-.0358,.1133,.9363],[.07032,-.05146,-.19234,.2806,-.0307,.1108,.9529],[.0667,-.06833,-.15303,.2218,-.0238,.1073,.9689],[.06291,-.07831,-.11689,.1719,-.0161,.1033,.9796],[.05915,-.08266,-.08655,.1334,-.0081,.0989,.9861],[.05565,-.08347,-.06208,.105,-2e-4,.0944,.99],[.05271,-.08256,-.04287,.0844,.007,.0903,.9923],[.05065,-.08136,-.02797,.0692,.0131,.0872,.9937],[.04976,-.0809,-.01698,.0577,.0175,.0857,.9945],[.0504,-.08204,-.01047,.0502,.0198,.0865,.9948],[.0534,-.08602,-.01187,.051,.0191,.091,.9944],[.05876,-.09238,-.02418,.0642,.0149,.0991,.9929],[.06526,-.09844,-.04572,.0886,.0083,.1086,.9901],[.07175,-.10148,-.07457,.1228,4e-4,.1176,.9854],[.07678,-.09886,-.10807,.1641,-.0081,.124,.9786],[.0797,-.08967,-.14307,.2093,-.0166,.127,.9694],[.08018,-.07424,-.17641,.2553,-.0244,.1263,.9583],[.07875,-.05486,-.20521,.2984,-.031,.1228,.946],[.07659,-.0354,-.22754,.3352,-.0358,.1184,.934]]],["Left Shoulder",[[-.0481,-.07852,-.01894,.0648,-.0196,-.0833,.9942],[-.04893,-.07993,-.01364,.0575,-.0208,-.0844,.9946],[-.05221,-.08415,-.01802,.0597,-.0179,-.0894,.994],[-.05798,-.0905,-.03429,.0766,-.0119,-.0981,.9922],[-.06467,-.09566,-.05924,.1057,-.0047,-.1078,.9885],[-.0711,-.097,-.09019,.1441,.0028,-.1166,.9827],[-.07628,-.09287,-.1241,.1879,.0103,-.1232,.9744],[-.07955,-.08284,-.15793,.2334,.0176,-.1268,.9639],[-.08084,-.06816,-.18864,.2768,.0243,-.1274,.9522],[-.08036,-.05139,-.21346,.3138,.0302,-.1254,.9407],[-.07904,-.03679,-.23033,.3398,.035,-.1222,.9319],[-.07718,-.02868,-.23677,.3494,.0381,-.1185,.9287],[-.07438,-.0328,-.22664,.3318,.0381,-.1144,.9356],[-.06917,-.04658,-.1973,.2853,.0342,-.1081,.9517],[-.06359,-.06106,-.15901,.2284,.0275,-.1019,.9678],[-.05896,-.07079,-.1228,.1791,.0191,-.097,.9789],[-.0552,-.07595,-.09167,.1408,.0098,-.0929,.9856],[-.05227,-.07813,-.06606,.1121,6e-4,-.0894,.9897],[-.04996,-.07847,-.04552,.0912,-.008,-.0863,.9921],[-.04851,-.07828,-.02979,.0757,-.0149,-.0841,.9935],[-.0481,-.07852,-.01894,.0648,-.0196,-.0833,.9942]]],["Right Hip",[[.00108,-.03265,.01227,-.10933,-.02217,-.02083,.99353],[27e-5,-.02995,.01394,-.11229,-.02384,-.01736,.99322],[-28e-5,-.02358,.00655,-.12272,-.0221,-.01173,.99211],[-.00115,-.01236,-.00555,-.13086,-.01826,-.00267,.99131],[-.00313,.00554,-.00832,-.08691,-.01419,.01053,.99608],[-.0056,.02352,24e-5,.00461,-.00929,.02392,.99971],[-.00708,.03379,.01264,.11152,-.00267,.0328,.99318],[-.00674,.03527,.01913,.19654,.00498,.03478,.97986],[-.00537,.03349,.01679,.246,.01252,.03223,.96868],[-.00389,.03177,.00892,.26828,.01916,.028,.9627],[-.00265,.03014,13e-5,.27696,.02422,.02351,.96023],[-.0019,.03055,-.01371,.24477,.02704,.01919,.96908],[-91e-5,.02702,-.02311,.21119,.02714,.01338,.97696],[26e-5,.01973,-.02616,.17591,.02387,.00659,.98416],[.00139,.0098,-.02435,.13872,.01828,-67e-5,.99014],[.0023,-.00141,-.01879,.0994,.01117,-.00789,.99489],[.00278,-.01219,-.01077,.05822,.00322,-.0141,.99821],[.00282,-.02128,-.00201,.01553,-.00479,-.01883,.99966],[.00244,-.02764,.00577,-.02791,-.01215,-.02145,.99933],[.00182,-.03151,.01094,-.07012,-.01814,-.02218,.99715],[.00108,-.03265,.01227,-.10933,-.02217,-.02083,.99353]]],["Left Hip",[[.00141,.02108,-.0059,.27727,-.02604,-.01586,.96037],[66e-5,.02129,-.01766,.24346,-.02793,-.0116,.96942],[-39e-5,.01629,-.02303,.20811,-.0259,-.00545,.9777],[-.00153,.00756,-.02323,.17128,-.0211,.00182,.98508],[-.00256,-.00351,-.02069,.13253,-.01515,.00978,.99109],[-.0033,-.01519,-.0161,.09302,-.0088,.01748,.99549],[-.00368,-.02628,-.00958,.05384,-.00214,.02422,.99825],[-.00361,-.03477,-.00252,.01456,.00439,.02873,.99951],[-.00314,-.03982,.00386,-.02503,.01046,.03046,.99919],[-.00244,-.04203,.00833,-.06439,.0157,.02996,.99735],[-.00168,-.04199,.00949,-.10224,.01953,.02777,.9942],[-.00108,-.04039,.01262,-.10842,.02212,.02546,.99354],[-65e-5,-.03607,.00789,-.12773,.02218,.02125,.99132],[25e-5,-.02524,-48e-5,-.13288,.01986,.01213,.99086],[.00193,-.00822,-.00232,-.08775,.01638,-61e-5,.996],[.00404,.00938,.00457,.00441,.01125,-.01383,.9998],[.0053,.01981,.01449,.11318,.00398,-.02278,.99327],[.00499,.02243,.0179,.19887,-.00471,-.02535,.97966],[.00383,.0225,.01241,.24594,-.01332,-.02364,.96886],[.00255,.02217,.0029,.26761,-.02072,-.02006,.96306],[.00141,.02108,-.0059,.27727,-.02604,-.01586,.96037]]]]};var po=`-- Grug Digital | Authored NPC dialogue, local to each player
-- This is a Script with RunContext.Client. Keep it inside GrugDialogue in Workspace.
-- Only prewritten choices are used. Nothing typed by a player is collected or transmitted.
local Players = game:GetService("Players")
local Run = game:GetService("RunService")
local Input = game:GetService("UserInputService")
local Gui = game:GetService("GuiService")
local Http = game:GetService("HttpService")
local player = Players.LocalPlayer
local gui = player:WaitForChild("PlayerGui")
local marker = script.Parent
local config = marker:WaitForChild("Settings")
local status = marker:WaitForChild("RigStatus")
local linked = marker:WaitForChild("RigRoot")
local allowed = marker:WaitForChild("CanTalk")
local origin = marker:WaitForChild("TalkOrigin")
local promptPoint = marker:WaitForChild("PromptPoint")
local prompt = promptPoint:WaitForChild("Talk")
local function read()
	local d = Http:JSONDecode(config.Value)
	assert(d.version == 2 and type(d.lines)=="table" and #d.lines>=1 and #d.lines<=40)
	local function valid(v,n) return type(v)=="string" and #v>0 and #v<=n end
	assert(valid(d.speaker,120) and valid(d.action,72) and Enum.Font[d.font]~=nil)
	assert(d.mode=="prompt" or d.mode=="auto" or d.mode=="manual")
	assert(d.layout=="panel" or d.layout=="top" or d.layout=="overhead" or d.layout=="custom")
	local s=d.scene
	assert(type(s)=="table" and type(s.film)=="boolean" and type(s.reverse)=="boolean" and type(d.reduced)=="boolean")
	for name,values in pairs({shot={"face","player","two","shoulder","custom"},side={"left","right"},anchor={"npc","both","player"},
		ease={"soft","linear","out"},echo={"overhead","panel","top","off"}}) do
		assert(table.find(values,s[name]))
	end
	for name,b in pairs({orbit={-180,180},pitch={-30,55},distance={3,38},altitude={-25,35},panX={-50,50},fov={24,84},
		cutTime={0,1800,50},xPct={0,100},yPct={0,100},wide={30,100},tall={20,85},linger={700,5000,100}}) do
		assert(type(s[name])=="number" and s[name]>=b[1] and s[name]<=b[2] and (s[name]-b[1])%(b[3] or 1)==0)
	end
	assert(d.key=="E" or d.key=="Q" or d.key=="F" or d.key=="R")
	for k,bounds in pairs({size={14,26},radius={5,32},cool={.5,12},corner={0,26},rate={8,80},duration={60,600},amount={1,8}}) do
		assert(type(d[k])=="number" and d[k]>=bounds[1] and d[k]<=bounds[2])
	end
	assert(type(d.track)=="boolean" and type(d.poses)=="table" and #d.poses>=2 and #d.poses<=8)
	for k,minmax in pairs({tempo={25,200},power={10,150},response={2,14},pan={10,80},tilt={0,35},lookRadius={5,60}}) do
		assert(type(d[k])=="number" and d[k]>=minmax[1] and d[k]<=minmax[2])
	end
	for _,pose in ipairs(d.poses) do
		for k,minmax in pairs({turn={-45,45},nod={-35,35},lean={-12,12},right={-55,155},left={-55,155},lift={-6,12},ms={200,4000}}) do
			assert(type(pose[k])=="number" and pose[k]>=minmax[1] and pose[k]<=minmax[2])
		end
	end
	local lines = {}
	for _,n in ipairs(d.lines) do
		assert(type(n.id)=="number" and n.id>0 and not lines[n.id] and valid(n.text,960))
		assert(type(n.replies)=="table" and #n.replies<=4)
		lines[n.id]=n
	end
	assert(lines[d.start])
	for _,n in pairs(lines) do
		assert(n.next==0 or lines[n.next])
		for _,r in ipairs(n.replies) do
			assert(valid(r.text,220) and (r.to==0 or lines[r.to]) and (r.when==0 or lines[math.abs(r.when)]))
		end
	end
	local c = {}
	for _,k in ipairs({"panel","ink","accent","accentInk","choice","choiceInk","outline"}) do
		local v = d.colors[k]
		assert(type(v)=="string" and string.match(v,"^#%x%x%x%x%x%x$"))
		c[k]=Color3.fromHex(v)
	end
	return {data=d,lines=lines,color=c,font=Font.fromEnum(Enum.Font[d.font])}
end
local ok,params = pcall(read)
if not ok then
	warn("[Grug Dialogue] Invalid Settings. Reopen your original dialogue in the maker and export again.")
	return
end
local settings,lines,c,font = params.data,params.lines,params.color,params.font
local scene=settings.scene
local canReadPreference = pcall(function() return Gui.ReducedMotionEnabled end)
local function reduced() return settings.reduced or (canReadPreference and Gui.ReducedMotionEnabled) end
local function make(class,parent,name,props)
	local obj=Instance.new(class)
	obj.Name=name
	for k,v in pairs(props or {}) do obj[k]=v end
	obj.Parent=parent
	return obj
end
local function round(obj,n)
	return make("UICorner",obj,"Corner",{CornerRadius=UDim.new(0,n)})
end
local function label(parent,name,text,button)
	local obj=make(if button then "TextButton" else "TextLabel",parent,name,{
		RichText=false,AutoLocalize=false,BackgroundTransparency=1,BorderSizePixel=0,
		FontFace=font,Text=text,TextColor3=c.ink,TextSize=settings.size,
		TextWrapped=true,TextXAlignment=Enum.TextXAlignment.Left
	})
	if button then obj.Active=true obj.Selectable=true end
	return obj
end
local function screen(name)
	local layer=make("ScreenGui",gui,name,{DisplayOrder=44,ResetOnSpawn=false,ZIndexBehavior=Enum.ZIndexBehavior.Sibling,ScreenInsets=Enum.ScreenInsets.CoreUISafeInsets,ClipToDeviceSafeArea=true,SafeAreaCompatibility=Enum.SafeAreaCompatibility.None})
	make("ObjectValue",layer,"DialogueOwner",{Value=marker})
	return layer
end
local function existing(name)
	local layer=gui:FindFirstChild(name)
	if layer then
		local o=layer:FindFirstChild("DialogueOwner")
		if o and (not o.Value or not o.Value:IsDescendantOf(workspace)) then
			layer:Destroy()
			return nil
		end
	end
	return layer
end
local function billboard(name)
	local layer=make("BillboardGui",gui,name,{
		Adornee=marker,AlwaysOnTop=true,Active=true,ResetOnSpawn=false,LightInfluence=0,
		SizeOffset=Vector2.new(0,.5),ZIndexBehavior=Enum.ZIndexBehavior.Sibling
	})
	make("ObjectValue",layer,"DialogueOwner",{Value=marker})
	return layer
end
local function livingRoot()
	local character=player.Character
	if not character or not character:IsDescendantOf(workspace) then return nil end
	local h=character:FindFirstChildOfClass("Humanoid")
	local r=character:FindFirstChild("HumanoidRootPart")
	if not h or h.Health<=0 or not r or not r:IsA("BasePart") then return nil end
	return r
end
local function distance()
	if not marker:IsDescendantOf(workspace) or not origin.Parent then return math.huge end
	local root=livingRoot()
	if not root then return math.huge end
	local rig=linked.Value
	if rig then
		local body=rig.Parent
		local h=body and body:FindFirstChildOfClass("Humanoid")
		if not rig:IsDescendantOf(workspace) or h and h.Health<=0 then return math.huge end
	end
	return (root.Position-origin.WorldPosition).Magnitude
end

local key = "GrugConversation_v1"
local talkKey = "GrugTalkButton_v1"
local current,manual,warning
local readyAt,armed,alive = 0,true,true
local function removeManual()
	if manual then manual:Destroy() manual=nil end
end
-- Camera code is an inert LocalScript template carried by this Part. A single short-lived
-- local clone owns the shot so streaming or deleting the NPC cannot strand the camera.
local function endShot(v)
	if v and v.phase and v.phase.Parent then v.phase.Value="off" end
	if v and v.exit and v.exit.Parent then v.exit.Visible=false end
end
local function beginShot(v)
	local template=marker:FindFirstChild("CutsceneCamera")
	local scripts=player:FindFirstChildOfClass("PlayerScripts")
	if not scene.film or reduced() or Input.VREnabled or not template or not scripts then return end
	local camera=workspace.CurrentCamera
	if not camera or camera.CameraType==Enum.CameraType.Scriptable or camera.ViewportSize.X<48 or camera.ViewportSize.Y<48 then return end
	v.phase=make("StringValue",v.layer,"Shot",{Value="npc"})
	v.pulse=make("NumberValue",v.layer,"LastRender",{Value=os.clock()})
	v.card=make("NumberValue",v.layer,"CardHeight",{Value=172})
	local helper=template:Clone()
	make("ObjectValue",helper,"Marker",{Value=marker})
	make("ObjectValue",helper,"Session",{Value=v.layer})
	make("ObjectValue",helper,"OwnerScript",{Value=script})
	make("ObjectValue",helper,"Bubble",{Value=v.bill})
	helper.Disabled=false
	helper.Parent=scripts
	v.exit.Visible=true
end
local function finish()
	local v=current
	if not v then return end
	current=nil
	endShot(v)
	if v.bill then v.bill:Destroy() end
	if v.layer then v.layer:Destroy() end
	if v.oldSelection and v.oldSelection:IsDescendantOf(gui) then Gui.SelectedObject=v.oldSelection end
end
local function close(force)
	if not current then return end
	if not current.closed then
		endShot(current)
		current.closed=true
		current.closedAt=os.clock()
		readyAt=os.clock()+settings.cool
	end
	if force or reduced() or settings.transition=="none" then finish() end
end
local function protect(fn,...)
	local success,reason=pcall(fn,...)
	if not success then
		if Run:IsStudio() then warn("[Grug Dialogue] "..tostring(reason)) end
		warn("[Grug Dialogue] The dialogue was interrupted. Returning to the regular view.")
		close(true)
	end
end
local show,echoReply
local function followOption(v,option)
	if option.to==0 then close(false) else show(v,option.to) end
end
local function nextReply(v)
	if current~=v or v.closed or not v.reply or os.clock()<v.allowAt then return end
	if not allowed.Value or distance()>settings.radius+1 then close(true) return end
	followOption(v,v.reply)
end
local function choose(v,which)
	if current~=v or not allowed.Value or v.closed or v.reply or not v.revealed or os.clock()<v.allowAt then return end
	if distance()>settings.radius+1 then close(true) return end
	local option=v.options[which]
	if not option then return end
	if scene.echo~="off" and table.find(v.node.replies,option) then
		echoReply(v,option)
	else
		followOption(v,option)
	end
end
local function focus(button)
	if Input:GetLastInputType()==Enum.UserInputType.Gamepad1 and button and button.Parent then
		Gui.SelectedObject=button
	end
end
local function reveal(v)
	if current~=v or v.closed or v.revealed then return end
	v.revealed=true
	v.words.MaxVisibleGraphemes=-1
	v.skip.Visible=false
	for _,button in ipairs(v.buttons) do button.Visible=true end
	v.allowAt=os.clock()+.14
	focus(v.buttons[1])
end
local function padding(item,x,y)
	make("UIPadding",item,"Padding",{PaddingLeft=UDim.new(0,x),PaddingRight=UDim.new(0,x),PaddingTop=UDim.new(0,y),PaddingBottom=UDim.new(0,y)})
end
local function makeChoice(v,text,index)
	local b=label(v.scroll,"Reply"..index,text,true)
	b.Size=UDim2.new(1,-8,0,42)
	b.AutomaticSize=Enum.AutomaticSize.Y
	b.LayoutOrder=index+1
	b.TextXAlignment=Enum.TextXAlignment.Center
	b.BackgroundTransparency=0
	b.TextSize=math.max(15,settings.size-2)
	b.BackgroundColor3=if index==1 then c.accent else c.choice
	b.TextColor3=if index==1 then c.accentInk else c.choiceInk
	b.Visible=false
	padding(b,10,9)
	round(b,math.floor(settings.corner*.66))
	local serial=v.serial
	b.Activated:Connect(function()
		if v.serial==serial then protect(choose,v,index) end
	end)
	table.insert(v.buttons,b)
end
local function splitWords(text)
	local result,count={},0
	-- MaxVisibleGraphemes preserves wrapping and avoids slicing emoji or accented letters.
	for first,last in utf8.graphemes(text) do
		count+=1
		local ch=string.sub(text,first,last)
		if settings.reveal=="type" or ch:match("%s") then table.insert(result,count) end
	end
	if result[#result]~=count then table.insert(result,count) end
	return result,count
end
echoReply=function(v,option)
	v.serial+=1
	for _,b in ipairs(v.buttons) do b:Destroy() end
	v.options,v.buttons={},{}
	v.reply=option
	v.time=os.clock()
	v.allowAt=v.time+.14
	v.advanceAt=v.time+scene.linger/1000
	v.speaker.Text="You"
	v.words.Text=option.text
	v.words.TextColor3=c.ink
	v.words.MaxVisibleGraphemes=-1
	v.words.Position=UDim2.fromOffset(8,8)
	v.scroll.CanvasPosition=Vector2.zero
	v.skip.Text="Next"
	v.skip.Visible=true
	if v.phase and v.phase.Value~="off" then v.phase.Value="reply" end
	focus(v.skip)
end
show=function(v,id)
	local node=lines[id]
	if not node then close(true) return end
	v.serial+=1
	for _,b in ipairs(v.buttons) do b:Destroy() end
	v.options,v.buttons={},{}
	v.visited[id]=true
	for _,r in ipairs(node.replies) do
		if r.when==0 or r.when>0 and v.visited[r.when] or r.when<0 and not v.visited[-r.when] then
			table.insert(v.options,r)
		end
	end
	if #v.options==0 then
		table.insert(v.options,{text=if node.next==0 then "Goodbye" else "Continue",to=node.next})
	end
	for i,option in ipairs(v.options) do makeChoice(v,option.text,i) end
	v.node=node
	v.reply=nil
	v.speaker.Text=settings.speaker
	v.skip.Text="Skip"
	if v.phase and v.phase.Value~="off" then v.phase.Value="npc" end
	v.revealed=false
	v.scroll.CanvasPosition=Vector2.zero
	v.words.Text=node.text
	v.words.TextColor3=if node.fx=="accent" then c.accent else c.ink
	v.steps,v.count=splitWords(node.text)
	v.time=os.clock()
	v.step=0
	v.words.MaxVisibleGraphemes=0
	v.skip.Visible=true
	if reduced() or settings.reveal=="instant" then reveal(v) else focus(v.skip) end
end
local function open()
	if not alive or not allowed.Value or current or os.clock()<readyAt or existing(key) or distance()>settings.radius then return end
	armed=false
	prompt.Enabled=false
	removeManual()
	local v={layer=screen(key),character=player.Character,rig=linked.Value,opened=os.clock(),visited={},buttons={},serial=0,oldSelection=Gui.SelectedObject}
	current=v
	local frame=make("CanvasGroup",v.layer,"Dialogue",{
		BackgroundColor3=c.panel,BorderSizePixel=0,AnchorPoint=Vector2.new(.5,1),Size=UDim2.fromOffset(320,180)
	})
	v.frame=frame
	round(frame,settings.corner)
	make("UIStroke",frame,"Outline",{Color=c.outline,Thickness=2,ApplyStrokeMode=Enum.ApplyStrokeMode.Border})
	v.scale=make("UIScale",frame,"Transition",{Scale=1})
	local speaker=label(frame,"Speaker",settings.speaker,false)
	v.speaker=speaker
	speaker.FontFace=Font.fromEnum(Enum.Font.BuilderSansBold)
	speaker.TextColor3=c.accent
	speaker.TextSize=18
	speaker.TextWrapped=false
	speaker.TextTruncate=Enum.TextTruncate.AtEnd
	speaker.Size=UDim2.new(1,-134,0,40)
	speaker.Position=UDim2.fromOffset(16,4)
	local x=label(frame,"Close","×",true)
	x.TextXAlignment=Enum.TextXAlignment.Center
	x.Size=UDim2.fromOffset(44,44)
	x.Position=UDim2.new(1,-48,0,2)
	x.TextSize=27
	x.FontFace=Font.fromEnum(Enum.Font.BuilderSansBold)
	x.Activated:Connect(function() if current==v then close(false) end end)
	local skip=label(frame,"Skip","Skip",true)
	skip.FontFace=Font.fromEnum(Enum.Font.BuilderSansMedium)
	skip.Size=UDim2.fromOffset(62,42)
	skip.TextSize=15
	skip.TextXAlignment=Enum.TextXAlignment.Center
	skip.Position=UDim2.new(1,-107,0,3)
	skip.Activated:Connect(function() if v.reply then protect(nextReply,v) else protect(reveal,v) end end)
	v.exit=label(frame,"ExitShot","Exit shot",true)
	v.exit.TextSize=14
	v.exit.TextXAlignment=Enum.TextXAlignment.Center
	v.exit.FontFace=Font.fromEnum(Enum.Font.BuilderSansMedium)
	v.exit.Size=UDim2.fromOffset(72,42)
	v.exit.Position=UDim2.new(1,-179,0,3)
	v.exit.Visible=false
	v.exit.Activated:Connect(function()
		if current==v then
			endShot(v)
			focus(if v.skip.Visible then v.skip else v.buttons[1])
		end
	end)
	v.skip=skip
	v.scroll=make("ScrollingFrame",frame,"Lines",{
		Size=UDim2.new(1,-24,1,-58),Position=UDim2.fromOffset(14,44),
		BackgroundTransparency=1,BorderSizePixel=0,Active=true,ScrollBarThickness=4,
		ScrollBarImageColor3=c.accent,ScrollingDirection=Enum.ScrollingDirection.Y,
		CanvasSize=UDim2.fromOffset(0,0),AutomaticCanvasSize=Enum.AutomaticSize.Y
	})
	v.list=make("UIListLayout",v.scroll,"Flow",{SortOrder=Enum.SortOrder.LayoutOrder,Padding=UDim.new(0,7)})
	v.body=make("Frame",v.scroll,"Speech",{BackgroundTransparency=1,Size=UDim2.new(1,-8,0,56),LayoutOrder=1})
	v.words=label(v.body,"Line","",false)
	v.words.TextYAlignment=Enum.TextYAlignment.Top
	v.words.Size=UDim2.new(1,-16,0,0)
	v.words.AutomaticSize=Enum.AutomaticSize.Y
	if settings.layout=="overhead" or scene.echo=="overhead" then
		v.bill=billboard("GrugSpeech_v1")
		v.bill.Enabled=false
	end
	show(v,settings.start)
	if not pcall(beginShot,v) then
		endShot(v)
		warn("[Grug Dialogue] Camera unavailable. Continuing with the regular view.")
	end
end
local function start() protect(open) end

local function render(v,now)
	local calm=reduced()
	if not v.layer.Parent or player.Character~=v.character or v.rig and (v.rig~=linked.Value or not v.rig:IsDescendantOf(workspace)) then close(true) return end
	if v.phase then
		v.pulse.Value=now
		if calm then endShot(v) end
		v.exit.Visible=v.phase.Value~="off"
	end
	if v.reply and not v.closed and now>=v.advanceAt then
		nextReply(v)
		if current~=v then return end
	end
	local age=now-v.time
	if not v.revealed then
		local interval=(if settings.reveal=="word" then 5 else 1)/settings.rate
		local step=math.floor(age/interval)
		if calm or step>=#v.steps then reveal(v)
		elseif step~=v.step then
			v.step=step
			v.words.MaxVisibleGraphemes=v.steps[step] or 0
		end
	end
	local dx,dy = 0,0
	local color=if not v.reply and v.node.fx=="accent" then c.accent else c.ink
	if not calm and not v.reply then
		if v.node.fx=="float" then dy=math.sin(age*5)*settings.amount
		elseif v.node.fx=="shake" then
			dx=math.sin(age*30)*settings.amount*.6
			dy=math.cos(age*23)*settings.amount*.35
		elseif v.node.fx=="pulse" then
			color=c.ink:Lerp(c.accent,(1-math.cos(age*4))*.5)
		end
	end
	v.words.TextColor3=color
	v.words.Position=UDim2.fromOffset(8+dx,8+dy)
	v.body.Size=UDim2.new(1,-8,0,math.max(settings.size+16,v.words.AbsoluteSize.Y+16))
	local phase=if v.closed then now-v.closedAt else now-v.opened
	local a=if calm or settings.transition=="none" then 1 else math.clamp(phase*1000/settings.duration,0,1)
	if v.closed and a>=1 then finish() return end
	local progress=if v.closed then (1-a)^3 else 1-(1-a)^3
	local slide=if settings.transition=="slide" then (1-progress)*22 else 0
	v.frame.GroupTransparency=1-progress
	v.scale.Scale=if settings.transition=="pop" then .84+.16*progress else 1
	local viewport=v.layer.AbsoluteSize
	if viewport.X<48 or viewport.Y<48 then return end
	local layout=if v.reply then scene.echo else settings.layout
	local high=layout=="overhead"
	local margin=math.clamp(math.round(math.min(viewport.X,viewport.Y)*.035),7,14)
	local W,H=viewport.X-2*margin,viewport.Y-2*margin
	local w=math.min(if v.reply then 352 elseif high then 380 else 560,W)
	local minH=if v.reply then 106 else 112
	-- Reserve the reply rows while the line types. No camera jump when buttons become selectable.
	local len=v.list.AbsoluteContentSize.Y+62
	if not v.revealed then len+=#v.buttons*51 end
	local h=math.min(H,math.max(minH,len),math.max(minH,viewport.Y*.68))
	local x,y=(viewport.X-w)/2,viewport.Y-h-margin
	if layout=="custom" then
		w=math.min(W,math.max(232,math.round(W*scene.wide/100)))
		h=math.min(H,math.max(126,math.round(H*scene.tall/100)))
		x=margin+(W-w)*scene.xPct/100
		y=margin+(H-h)*scene.yPct/100
	elseif layout=="top" or high and v.exit.Visible then y=margin end
	if v.card then v.card.Value=h end
	-- Leave the speaker a readable, truncating slot even in compact 232 px panels.
	local compact=w<315
	local sw=if compact then 45 else 58
	local ew=if compact then 57 else 75
	local used=47+(if v.skip.Visible then sw else 0)
	v.skip.Size=UDim2.fromOffset(sw,42)
	v.skip.Position=UDim2.new(1,-used,0,3)
	v.skip.TextSize=if compact then 14 else 15
	v.exit.Size=UDim2.fromOffset(ew,42)
	v.exit.Position=UDim2.new(1,-used-ew,0,3)
	v.exit.TextSize=if compact then 13 else 14
	v.speaker.TextSize=if compact then 16 else 18
	v.speaker.Size=UDim2.new(1,-used-(if v.exit.Visible then ew else 0)-19,0,40)
	local above=false
	if v.bill then
		local camera=workspace.CurrentCamera
		local anchor=if v.reply then v.character:FindFirstChild("Head") else marker
		if high and camera and anchor and anchor:IsA("BasePart") then
			local offset=if v.reply then Vector3.new(0,math.max(1,anchor.Size.Y/2+.55),0) else Vector3.zero
			v.bill.Adornee=anchor
			v.bill.StudsOffsetWorldSpace=offset
			local p,inView=camera:WorldToScreenPoint(anchor.Position+offset)
			above=inView and p.Z>0 and p.Y>h+18 and p.Y<viewport.Y-4 and p.X>w/2+8 and p.X<viewport.X-w/2-8
		end
		v.bill.Enabled=above
		v.bill.Size=UDim2.fromOffset(w+16,h+14)
	end
	local parent=if above then v.bill else v.layer
	if v.frame.Parent~=parent then v.frame.Parent=parent end
	v.frame.Size=UDim2.fromOffset(w,h)
	v.frame.Position=if above then UDim2.new(.5,0,1,math.min(slide,5)-6)
		else UDim2.fromOffset(x+w/2,math.min(viewport.Y-3,y+h+slide))
end
local function offer(distanceNow)
	-- One tap target, even if several NPCs are close together.
	local old=existing(talkKey)
	if old and old~=manual then
		local o=old:FindFirstChild("DialogueOwner")
		local a=o and o.Value and o.Value:FindFirstChild("TalkOrigin")
		local rr=livingRoot()
		if not a or not rr or (rr.Position-a.WorldPosition).Magnitude <= distanceNow+.05 then return end
		old:Destroy()
	end
	if manual and manual.Parent then return end
	manual=screen(talkKey)
	local btn=label(manual,"Talk",settings.action.."  ·  "..settings.speaker,true)
	btn.TextXAlignment=Enum.TextXAlignment.Center
	btn.FontFace=Font.fromEnum(Enum.Font.BuilderSansBold)
	btn.TextSize=17
	btn.TextWrapped=false
	btn.TextTruncate=Enum.TextTruncate.AtEnd
	btn.BackgroundTransparency=0
	btn.BackgroundColor3=c.accent
	btn.TextColor3=c.accentInk
	btn.Size=UDim2.new(.66,0,0,48)
	make("UISizeConstraint",btn,"Width",{MaxSize=Vector2.new(300,48)})
	btn.AnchorPoint=Vector2.new(.5,1)
	btn.Position=UDim2.new(.5,0,1,-24)
	padding(btn,12,0)
	round(btn,20)
	btn.Activated:Connect(start)
	focus(btn)
end
local connections={}
local function connect(signal,fn) table.insert(connections,signal:Connect(fn)) end
-- @POSE_LAYER
local function hint(d)
	-- A local installation hint for Studio only. Players in a live experience never see diagnostics.
	if not Run:IsStudio() or d>settings.radius+4 or (not motionHint and string.sub(status.Value,1,5)~="Check") then
		if warning then warning:Destroy() warning=nil end
		return
	end
	if not warning then
		warning=screen("DialogueRigHelp")
		local note=label(warning,"Help","",false)
		note.BackgroundColor3=Color3.fromRGB(31,26,23)
		note.BackgroundTransparency=.05
		note.TextColor3=Color3.fromRGB(255,236,214)
		note.FontFace=Font.fromEnum(Enum.Font.BuilderSansMedium)
		note.TextSize=15
		note.Size=UDim2.new(.92,0,0,42)
		note.AutomaticSize=Enum.AutomaticSize.Y
		note.AnchorPoint=Vector2.new(.5,0)
		note.Position=UDim2.new(.5,0,0,8)
		padding(note,10,8)
		round(note,12)
	end
	warning.Help.Text=motionHint or status.Value
end
prompt.Enabled=false
prompt.KeyboardKeyCode=Enum.KeyCode[settings.key]
prompt.GamepadKeyCode=Enum.KeyCode.ButtonX
prompt.HoldDuration=0
prompt.MaxActivationDistance=settings.radius+3.25
prompt.Style=Enum.ProximityPromptStyle.Default
prompt.ObjectText=settings.speaker
prompt.ActionText=settings.action
prompt.UIOffset=Vector2.zero
prompt.ClickablePrompt=true
prompt.RequiresLineOfSight=true
prompt.Exclusivity=Enum.ProximityPromptExclusivity.OnePerButton

-- Prompt visibility is camera-dependent. Only a validated Triggered enters this NPC.
-- PromptHidden, camera rotation and same-key exclusivity do not own the conversation.

connect(prompt.Triggered,function(who)
	if settings.mode=="prompt" and who==player and prompt.Enabled then start() end
end)
connect(player.CharacterRemoving,function()
	armed=true
	close(true)
	removeManual()
	prompt.Enabled=false
end)
local numbers={[Enum.KeyCode.One]=1,[Enum.KeyCode.Two]=2,[Enum.KeyCode.Three]=3,[Enum.KeyCode.Four]=4}
connect(Input.InputBegan,function(input,processed)
	if processed or Input:GetFocusedTextBox() then return end
	local k=input.KeyCode
	if not current then
		if k==Enum.KeyCode.ButtonX and manual and manual.Parent then start() end
		return
	end
	if k==Enum.KeyCode.ButtonB or k==Enum.KeyCode.Backspace then close(false)
	elseif k==Enum.KeyCode.ButtonY or k==Enum.KeyCode.V then endShot(current)
	elseif k==Enum.KeyCode.Space or k==Enum.KeyCode.Return then
		if current.reply then protect(nextReply,current) elseif not current.revealed then protect(reveal,current) end
	elseif numbers[k] then protect(choose,current,numbers[k]) end
end)

local function destroy()
	if not alive then return end
	alive=false
	for _,connection in ipairs(connections) do connection:Disconnect() end
	if prompt.Parent then prompt.Enabled=false end
	close(true)
	removeManual()
	resetPose()
	if warning then warning:Destroy() end
end
connect(script.Destroying,destroy)
connect(marker.Destroying,destroy)
local elapsed=1
connect(Run.Heartbeat,function(dt)
	if not alive then return end
	if not marker:IsDescendantOf(workspace) or script.Parent~=marker then destroy() return end
	local now=os.clock()
	if current then protect(render,current,now) end
	elapsed+=dt
	if elapsed<.08 then return end
	elapsed=0
	local d=distance()
	if not allowed.Value or d>settings.radius+1 then
		armed=true
		if current then close(true) end
	end
	if settings.track or settings.follow or settings.idle~="off" then bindPose(linked.Value,d) end
	hint(d)
	local available=allowed.Value and d<=settings.radius and now>=readyAt and not current and not existing(key)
	if available and settings.mode=="prompt" then
		-- Roblox measures from the elevated attachment. Our exact root-to-root radius still gates every start.
		local reach=settings.radius+(promptPoint.WorldPosition-origin.WorldPosition).Magnitude
		if math.abs(prompt.MaxActivationDistance-reach)>.02 then prompt.MaxActivationDistance=reach end
	end
	prompt.Enabled=available and settings.mode=="prompt"
	if available and settings.mode=="manual" then offer(d) else removeManual() end
	if available and settings.mode=="auto" and armed then start() end
end)

`;var ho=`-- Procedural pose layer. We change only Transform, never joint anchors, Animator tracks or C0/C1.
-- The native R6 demo also carries a sampled CC0 Grug walk. A user's rig keeps its normal walk.
local gazeTarget = marker:WaitForChild("LookAtRoot")
local activeRig,driver,walkData,lookTarget,motionHint,rigHumanoid,animator
local motors,baseline,applied = {},{},{}
local clock,walkTime,stepAlpha,idleAlpha,pan,tilt,scanAt,aimAt = 0,0,0,0,0,0,0,0
local function undoLayer()
	for joint,pose in pairs(applied) do
		-- If another animator has changed this joint, its newer pose wins.
		if joint.Parent and joint.Transform:FuzzyEq(pose,.00001) then joint.Transform=baseline[joint] end
	end
	table.clear(baseline)
	table.clear(applied)
end
local function resetPose()
	undoLayer()
	activeRig,driver,walkData,lookTarget,motionHint,rigHumanoid,animator=nil,nil,nil,nil,nil,nil,nil
	motors={}
	clock,walkTime,stepAlpha,idleAlpha,pan,tilt,scanAt,aimAt=0,0,0,0,0,0,0,0
end
local function jointInfo(joint)
	local a,b,rotation
	if joint:IsA("Motor6D") then
		a,b,rotation=joint.Part0,joint.Part1,joint.C0.Rotation
	elseif joint.ClassName=="AnimationConstraint" and joint.IsKinematic then
		local a0,b1=joint.Attachment0,joint.Attachment1
		if a0 and b1 then a,b,rotation=a0.Parent,b1.Parent,a0.CFrame.Rotation end
	end
	if a and b and a:IsA("BasePart") and b:IsA("BasePart") and a:IsDescendantOf(activeRig) and b:IsDescendantOf(activeRig) then
		return {motor=joint,p0=a,p1=b,basis=rotation}
	end
	return nil
end
local function scanRig()
	rigHumanoid=activeRig:FindFirstChildOfClass("Humanoid")
	animator=rigHumanoid and rigHumanoid:FindFirstChildOfClass("Animator")
	local byName={}
	motors={}
	for _,j in ipairs(activeRig:GetDescendants()) do
		local b=jointInfo(j)
		if b then
			byName[j.Name]=b
			local name=string.lower((j.Name:gsub("[%s_]","")))
			local child=b.p1.Name
			-- Different creators put the neck under Head, Torso or UpperTorso.
			if child=="Head" and (name=="neck" or b.p0.Name=="Torso" or b.p0.Name=="UpperTorso") then motors.neck=b
			elseif name=="rightshoulder" and (child=="Right Arm" or child=="RightUpperArm") then motors.right=b
			elseif name=="leftshoulder" and (child=="Left Arm" or child=="LeftUpperArm") then motors.left=b
			elseif name=="waist" and child=="UpperTorso" then motors.body=b
			elseif (name=="rootjoint" or name=="root") and (child=="Torso" or child=="LowerTorso") then motors.body=motors.body or b end
		end
	end
	motionHint=nil
	if settings.track and not motors.neck then
		motionHint="Check rig • A Neck joint must connect the torso to Head. Tracking is off. Dialogue still works."
	elseif settings.idle~="off" and not (motors.body or motors.neck or motors.left or motors.right) then
		motionHint="Check rig • Idle needs standard R6 or R15 joints. Dialogue still works."
	end
	local clip=activeRig:FindFirstChild("GrugDemoWalk")
	if settings.follow and clip and clip:IsA("StringValue") and not walkData then
		local success,data=pcall(function() return Http:JSONDecode(clip.Value) end)
		if success and type(data)=="table" and data.joints and data.times then
			local tracks={}
			for _,track in ipairs(data.joints) do
				local binding=byName[track[1]]
				if not binding then return end
				local samples={}
				for _,q in ipairs(track[2]) do table.insert(samples,CFrame.new(table.unpack(q))) end
				table.insert(tracks,{info=binding,samples=samples})
			end
			walkData={tracks=tracks,times=data.times}
		end
	end
end
local function bindPose(r,d)
	local rig=r and r.Parent
	if activeRig~=rig or driver~=r or d>110 then
		resetPose()
		if not rig or d>110 or not rig:IsA("Model") or Players:GetPlayerFromCharacter(rig) then return end
		activeRig,driver=rig,r
	end
	if activeRig and os.clock()>=scanAt then
		scanAt=os.clock()+2
		scanRig()
	end
end
local function closestHead()
	local root=gazeTarget.Value
	if not root or not root:IsA("BasePart") or not root:IsDescendantOf(workspace) then return nil end
	local character=root.Parent
	local h=character:FindFirstChildOfClass("Humanoid")
	if not h or h.Health<=0 then return nil end
	local part=character:FindFirstChild("Head")
	return if part and part:IsA("BasePart") then part else root
end
local function gaze(dt)
	local yaw,pitch=0,0
	if settings.track and motors.neck then
		if os.clock()>=aimAt then
			lookTarget=closestHead()
			aimAt=os.clock()+.12
		end
		local neck=motors.neck
		if lookTarget and lookTarget.Parent and neck.p1.Parent and neck.p0.Parent then
			local dir=neck.p0.CFrame:VectorToObjectSpace(lookTarget.Position-neck.p1.Position)
			local xz=math.sqrt(dir.X*dir.X+dir.Z*dir.Z)
			local turn=math.atan2(-dir.X,-dir.Z)
			if xz>.05 and math.abs(turn)<=math.rad(125) then
				yaw=math.clamp(turn,-math.rad(settings.pan),math.rad(settings.pan))
				pitch=math.clamp(math.atan2(dir.Y,xz),-math.rad(settings.tilt),math.rad(settings.tilt))
			end
		end
	end
	local ease=1-math.exp(-settings.response*dt)
	pan+=(yaw-pan)*ease
	tilt+=(pitch-tilt)*ease
	if math.abs(pan)<.0001 and yaw==0 then pan=0 end
	if math.abs(tilt)<.0001 and pitch==0 then tilt=0 end
end
local function idlePose(t)
	local frames,total=settings.poses,0
	for _,p in ipairs(frames) do total+=p.ms end
	local phase=t%total
	for i,a in ipairs(frames) do
		if phase<a.ms then
			local b=frames[i%#frames+1]
			local u=phase/a.ms
			local alpha=u*u*(3-2*u)
			local result={}
			for _,k in ipairs({"turn","nod","lean","right","left","lift"}) do result[k]=(a[k]+(b[k]-a[k])*alpha)*idleAlpha*settings.power*.01 end
			return result
		end
		phase-=a.ms
	end
	return nil
end
local function blendPose(binding,relative)
	if not binding then return end
	local j=binding.motor
	if not j.Parent or not j:IsDescendantOf(activeRig) or not binding.p0.Parent or not binding.p1.Parent then return end
	if not baseline[j] then baseline[j]=j.Transform end
	-- Express offsets in the parent body part's axes for both R6 and R15 joint conventions.
	local b=binding.basis
	j.Transform=b:Inverse()*relative*b*j.Transform
	applied[j]=j.Transform
end
local function stepPose(dt)
	-- Allow both a normal Animator and rigs with no Animator, including skipped animation frames.
	if next(applied) then undoLayer() end
	if reduced() or not driver or linked.Value~=driver or driver.Parent~=activeRig then
		pan,tilt,idleAlpha,stepAlpha=0,0,0,0
		return
	end
	if not rigHumanoid or not rigHumanoid.Parent or rigHumanoid.Health<=0 then return end
	if animator and animator.Parent and animator.EvaluationThrottled then return end
	local v=driver.AssemblyLinearVelocity
	local speed=Vector3.new(v.X,0,v.Z).Magnitude
	local moving=speed>.48 or math.abs(v.Y)>2
	clock+=dt*10*settings.tempo
	idleAlpha=math.clamp(idleAlpha+(if settings.idle~="off" and not moving then 1 else -1)*dt*6,0,1)
	stepAlpha=math.clamp(stepAlpha+(if speed>.48 then 1 else -1)*dt*8,0,1)
	if stepAlpha>0 and walkData then
		local count=#walkData.times
		local length=walkData.times[count]
		walkTime=(walkTime+dt*math.clamp(speed/5,.5,2.2))%length
		local frame=(count-1)*walkTime/length
		local i=math.min(count-1,1+math.floor(frame))
		for _,joint in ipairs(walkData.tracks) do
			local pose=joint.samples[i]:Lerp(joint.samples[i+1],frame%1)
			blendPose(joint.info,CFrame.identity:Lerp(pose,stepAlpha))
		end
	end
	gaze(dt)
	local y,p=pan,tilt
	if idleAlpha>0 then
		local pose=idlePose(clock)
		if pose then
			local r,l=math.rad(pose.right),math.rad(pose.left)
			blendPose(motors.body,CFrame.new(0,pose.lift*.01,0)*CFrame.Angles(0,0,math.rad(pose.lean)))
			blendPose(motors.right,CFrame.Angles(r,0,math.abs(r)*.25))
			blendPose(motors.left,CFrame.Angles(l,0,-math.abs(l)*.25))
			y+=math.rad(pose.turn)
			p+=math.rad(pose.nod)
		end
	end
	if settings.track then
		y=math.clamp(y,-math.rad(settings.pan),math.rad(settings.pan))
		p=math.clamp(p,-math.rad(settings.tilt),math.rad(settings.tilt))
	end
	if p~=0 or y~=0 then blendPose(motors.neck,CFrame.Angles(0,y,0)*CFrame.Angles(p,0,0)) end
end
if settings.track or settings.follow or settings.idle~="off" then
	connect(Run.PreAnimation,undoLayer)
	connect(Run.PreSimulation,stepPose)
end
`;var fo=`-- Grug Digital | Dialogue Maker
-- Optional movement is server-owned. No client messages, gameplay rewards, external modules or uploads.
local Players = game:GetService("Players")
local Pathfinder = game:GetService("PathfindingService")
local Http = game:GetService("HttpService")
local Run = game:GetService("RunService")
local marker = script.Parent
local config = marker:WaitForChild("Settings")
local origin = marker:WaitForChild("TalkOrigin")
local status = marker:WaitForChild("RigStatus")
local linked = marker:WaitForChild("RigRoot")
local gazeTarget = marker:WaitForChild("LookAtRoot")
local allowed = marker:WaitForChild("CanTalk")
allowed.Value = false
local function say(message)
	if status.Value == message then return end
	status.Value = message
	if string.sub(message,1,5) == "Check" then warn("[Grug Dialogue] " .. marker:GetFullName() .. " • " .. message) end
end

local opts = nil
local function settings()
	local ok, v = pcall(function() return Http:JSONDecode(config.Value) end)
	if not ok or type(v) ~= "table" or v.version ~= 2 or type(v.follow) ~= "boolean" then return nil end
	for k,b in pairs({gap={3,16},speed={2,14},detect={8,60}}) do
		local n = v[k]
		if type(n) ~= "number" or n ~= n or n%1 ~= 0 or n < b[1] or n > b[2] then return nil end
	end
	if v.detect < v.gap+2 or type(v.lookRadius)~="number" or not (v.lookRadius>=5 and v.lookRadius<=60) then return nil end
	return {motion=v.track==true or v.idle~="off",track=v.track==true and not v.reduced, look=v.lookRadius,
		follow=v.follow, gap=v.gap, speed=v.speed, detect=v.detect}
end

local function getRig()
	-- Scan up through any folder the builder used. A player's own avatar is never a follower.
	local node = marker.Parent
	local model,humanoid,root
	while node and node ~= workspace do
		if node:IsA("Model") then
			if Players:GetPlayerFromCharacter(node) then return nil,nil,nil,"Never use a player character as the NPC." end
			local h = node:FindFirstChildOfClass("Humanoid")
			if h and not humanoid then
				model,humanoid = node,h
				local part = node:FindFirstChild("HumanoidRootPart")
				if part and part:IsA("BasePart") and part ~= marker then root = part end
			end
		end
		node = node.Parent
	end
	if not humanoid then return nil,nil,nil,"Put GrugDialogue in a Model with a Humanoid." end
	if not root then return nil,nil,nil,"Add HumanoidRootPart beside Humanoid in the NPC." end
	return model,humanoid,root,nil
end

local zone = {} -- nearby player characters, each with only our pairwise constraints
local function bodyParts(model)
	local parts = {}
	for _,p in ipairs(model:GetDescendants()) do
		if p:IsA("BasePart") and p ~= marker and (p.CanCollide or p.Name=="Head" or p.Name=="Torso"
			or p.Name=="LowerTorso" or p.Name=="UpperTorso" or p.Name=="HumanoidRootPart") then
			table.insert(parts,p)
		end
	end
	return parts
end
local function shield(model,nearby)
	-- No global collision-group edits. Feet and world geometry retain their normal collision behavior.
	for other,group in pairs(zone) do
		if not nearby[other] then
			group.folder:Destroy()
			zone[other] = nil
		end
	end
	local own
	for other in pairs(nearby) do
		own = own or bodyParts(model)
		local group = zone[other]
		if not group then
			local folder = Instance.new("Folder")
			folder.Name = "PersonalSpace"
			folder.Parent = marker
			group = {folder=folder,links={}}
			zone[other] = group
		end
		local theirs = bodyParts(other)
		local keep = {}
		for _,a in ipairs(own) do
			local links = group.links[a] or {}
			group.links[a] = links
			for _,b in ipairs(theirs) do
				local joint = links[b]
				if not joint or not joint.Parent then
					joint = Instance.new("NoCollisionConstraint")
					joint.Part0,joint.Part1 = a,b
					joint.Parent = group.folder
					links[b] = joint
				end
				keep[joint] = true
			end
		end
		for a,links in pairs(group.links) do
			for b,c in pairs(links) do
				if not keep[c] then c:Destroy() links[b] = nil end
			end
			if not next(links) then group.links[a] = nil end
		end
	end
end

local model, humanoid, root, weld, savedSpeed, owner, claim
local moving, holding, target, waypoints, cursor, destination, previousWaypoint
local revision, inFlight, nextPlan, lastProgress, lastDistance = 0,false,0,0,math.huge
local activePath,blocked
local function discard()
	if blocked then blocked:Disconnect() blocked = nil end
	if activePath then activePath:Destroy() activePath = nil end
	waypoints,previousWaypoint,destination = nil,nil,nil
end
local function stop()
	if moving and humanoid and humanoid.Parent then humanoid:Move(Vector3.zero,false) end
	moving = false
end
local function cancel()
	revision += 1 -- Computations that return late cannot resume an abandoned chase.
	stop()
	discard()
	target,holding = nil,false
end
local function release()
	cancel()
	shield(nil,{})
	if humanoid and humanoid.Parent and savedSpeed and humanoid.WalkSpeed==opts.speed then humanoid.WalkSpeed = savedSpeed end
	savedSpeed = nil
	if owner and root and root.Parent then
		pcall(function()
			if owner.auto then root:SetNetworkOwnershipAuto() else root:SetNetworkOwner(owner.player) end
		end)
	end
	owner = nil
end
local function detach()
	allowed.Value = false
	release()
	if claim and claim.Parent and claim.Value==marker then claim:Destroy() end
	claim = nil
	if weld then weld:Destroy() weld = nil end
	linked.Value = nil
	gazeTarget.Value = nil
	model,humanoid,root = nil,nil,nil
	-- Remove only our own weld before anchoring the loose marker.
	if marker.Parent and not next(marker:GetConnectedParts(true)) then marker.Anchored = true end
	origin.Position = Vector3.new(0,-3,0)
end
local function attach(npc,h,r)
	-- Never anchor any part of a builder's existing character.
	if next(marker:GetConnectedParts(true)) then
		say("Check rig • Remove the manual weld from GrugDialogue and play again.")
		return false
	end
	-- One controller per rig. A duplicate part cannot move or animate the same joints twice.
	local existing = npc:FindFirstChild("GrugDialogueOwner_v1")
	if existing then
		if not existing:IsA("ObjectValue") then
			say("Check rig • Rename the other GrugDialogueOwner_v1 object and play again.")
			return false
		end
		local first = existing.Value
		if first and first~=marker and first:IsDescendantOf(npc) then
			say("Check rig • Keep just one GrugDialogue part inside this NPC.")
			return false
		end
		claim = existing
	else
		claim = Instance.new("ObjectValue")
		claim.Name = "GrugDialogueOwner_v1"
	end
	claim.Value = marker
	claim.Parent = npc
	model,humanoid,root = npc,h,r
	local head = model:FindFirstChild("Head")
	local height = 3
	if head and head:IsA("BasePart") then
		height = math.clamp((head.Position.Y-root.Position.Y)+head.Size.Y*.5+1,2,12)
	end
	marker.CanCollide,marker.CanQuery,marker.CanTouch,marker.Massless = false,false,false,true
	marker.Anchored = false
	marker.CFrame = root.CFrame*CFrame.new(0,height,0)
	origin.Position = Vector3.new(0,-height,0)
	weld = Instance.new("WeldConstraint")
	weld.Name = "DialogueLink"
	weld.Part0,weld.Part1 = root,marker
	weld.Parent = marker
	linked.Value = root
	allowed.Value = true
	return true
end

local function takeControl()
	if humanoid.Health <= 0 or humanoid.Sit or humanoid.PlatformStand then
		return "Check rig • Use a living, standing NPC."
	end
	local assembly = root.AssemblyRootPart
	if root.Anchored or (assembly and assembly.Anchored) then
		return "Check rig • Unanchor the NPC body and root while stopped. Leave GrugDialogue alone."
	end
	if not owner then
		local canSet = root:CanSetNetworkOwnership()
		if not canSet then return "Check rig • Check for anchored body parts or a weld to the ground." end
		local old = {auto=root:GetNetworkOwnershipAuto(),player=root:GetNetworkOwner()}
		local ok = pcall(function() root:SetNetworkOwner(nil) end)
		if not ok then return "Check rig • The server could not control this root. Check the rig joints." end
		owner = old
		savedSpeed = humanoid.WalkSpeed
		humanoid.WalkSpeed = opts.speed
	end
	return nil
end

local function nearest()
	local best,bestRoot,id
	local nearestDistance = math.huge
	local nearby = {}
	for _,p in ipairs(Players:GetPlayers()) do
		local rig = p.Character
		local r = rig and rig:FindFirstChild("HumanoidRootPart")
		local h = rig and rig:FindFirstChildOfClass("Humanoid")
		if rig and rig ~= model and rig:IsDescendantOf(workspace) and r and r:IsA("BasePart") and h and h.Health>0 then
			local d = (r.Position-root.Position).Magnitude
			if d <= 18 then nearby[rig] = true end
			if d <= math.max(opts.detect,opts.look) and (d < nearestDistance or d == nearestDistance and (not id or p.UserId < id)) then
				best,bestRoot,nearestDistance,id = rig,r,d,p.UserId
			end
		end
	end
	-- All spectators receive one server-selected target. No pose data needs a remote.
	local gaze = if opts.track and humanoid.Health>0 and nearestDistance<=opts.look then bestRoot else nil
	if gazeTarget.Value~=gaze then gazeTarget.Value=gaze end
	if nearestDistance>opts.detect then return nil,nil,math.huge,nearby end
	return best,bestRoot,nearestDistance,nearby
end

local function recompute(to,now)
	if inFlight or now < nextPlan then return end
	nextPlan = now+.75
	inFlight = true
	local serial,from = revision,root.Position
	local flat = Vector3.new(to.X-from.X,0,to.Z-from.Z)
	local goal = to-flat.Unit*opts.gap
	task.spawn(function()
		local path
		local ok,points = pcall(function()
			path = Pathfinder:CreatePath({AgentRadius=2,AgentHeight=5,AgentCanJump=true,WaypointSpacing=4})
			path:ComputeAsync(from,goal)
			if path.Status == Enum.PathStatus.Success then return path:GetWaypoints() end
			return nil
		end)
		inFlight = false
		if revision ~= serial or not root or not root.Parent then
			if path then path:Destroy() end
			return
		end
		discard()
		if ok and points and #points>0 then
			activePath,waypoints,cursor,destination = path,points,math.min(2,#points),to
			lastDistance,lastProgress = math.huge,os.clock()
			blocked = path.Blocked:Connect(function(index)
				if activePath==path and index>=cursor then
					stop()
					discard()
				end
			end)
		else
			if path then path:Destroy() end
			stop()
			nextPlan = os.clock()+1.5
			say("Waiting for a clear path")
		end
	end)
end

local nextShield = 0
local function chase(now)
	local other,r,d,nearby = nearest()
	if now>=nextShield then
		shield(model,nearby)
		nextShield = now+.32
	end
	if target ~= other then
		cancel()
		target = other
		if other then shield(model,nearby) end
	end
	if not r then say("Waiting for a player") return end
	-- Range uses root-to-root distance. Horizontal clearance also covers jumping above the NPC.
	local delta = r.Position-root.Position
	local planar = Vector3.new(delta.X,0,delta.Z)
	local gap = planar.Magnitude
	if gap<=opts.gap+.05 or (holding and gap<=opts.gap+1) then
		if not holding then
			revision += 1
			stop()
			discard()
			holding = true
		end
		say("Holding distance")
		return
	end
	holding = false
	if destination and (r.Position-destination).Magnitude > 6 then
		revision += 1
		stop()
		discard()
	end
	if not destination or (r.Position-destination).Magnitude>=2 then recompute(r.Position,now) end
	if not waypoints then return end
	local waypoint = waypoints[cursor]
	local function distance()
		local v = waypoint.Position-root.Position
		return Vector3.new(v.X,0,v.Z).Magnitude
	end
	while cursor<#waypoints and distance()<=1.65 do
		cursor += 1
		waypoint = waypoints[cursor]
	end
	local remaining = distance()
	if previousWaypoint~=waypoint or remaining < lastDistance-.18 then
		lastDistance,lastProgress = remaining,now
	elseif now-lastProgress>1.65 then
		stop()
		discard()
		return
	end
	if cursor==#waypoints and remaining<=1.7 and gap>opts.gap+2 then
		stop()
		discard()
		return
	end
	-- A short final approach avoids repeatedly issuing a MoveTo within its arrival tolerance.
	if cursor==#waypoints and gap <= opts.gap+2 then
		humanoid:Move(planar.Unit*math.clamp((gap-opts.gap)/(opts.speed*.18),.08,1),false)
		previousWaypoint = nil
	elseif previousWaypoint ~= waypoint then
		if waypoint.Action==Enum.PathWaypointAction.Jump then humanoid.Jump = true end
		humanoid:MoveTo(waypoint.Position)
		previousWaypoint = waypoint
	end
	moving = true
	say("Following")
end

local previous,lastCheck,alive = nil,0,true
local function update()
	if not marker:IsDescendantOf(workspace) then
		if root then detach() end
		return
	end
	if previous~=config.Value then
		detach()
		previous = config.Value
		opts = settings()
	end
	if not opts then say("Check settings • Export this dialogue again.") return end
	local npc,h,r,issue = getRig()
	if r~=root or h~=humanoid or npc~=model or weld and weld.Parent~=marker or claim and (claim.Parent~=model or claim.Value~=marker) then
		detach()
		if r and not attach(npc,h,r) then return end
	end
	if not root then
		allowed.Value = issue~="Never use a player character as the NPC."
		say(if not allowed.Value or opts.follow or opts.motion then "Check rig • "..issue.." Dialogue stays here." else "Stationary")
		return
	end
	if not opts.follow then
		if opts.track then nearest() end
		say("Linked to NPC")
		return
	end
	local errorText = takeControl()
	if errorText then
		if owner then release() end
		if opts.track then nearest() end
		say(errorText)
		return
	end
	chase(os.clock())
end
local heartbeat
local function shutdown()
	if not alive then return end
	alive = false
	if heartbeat then heartbeat:Disconnect() end
	detach()
end
script.Destroying:Connect(shutdown)
marker.Destroying:Connect(shutdown)
marker.AncestryChanged:Connect(function()
	if not marker:IsDescendantOf(workspace) and root then detach() end
end)
heartbeat = Run.Heartbeat:Connect(function(dt)
	if not alive then return end
	if script.Parent~=marker or not marker.Parent then shutdown() return end
	lastCheck += dt
	if lastCheck >= (if opts and opts.follow then .07 elseif opts and opts.track then .12 else .45) then
		lastCheck = 0
		update()
	end
end)
update()
`;var mo=`-- Grug Digital | One local camera session. Detached from the NPC for reliable cleanup.
-- This disabled template only runs as an enabled clone in the participant's PlayerScripts.
-- No other player, character controller, network endpoint or server camera is involved.
local Players=game:GetService("Players")
local Run=game:GetService("RunService")
local Input=game:GetService("UserInputService")
local Gui=game:GetService("GuiService")
local Http=game:GetService("HttpService")
local player=Players.LocalPlayer
local marker,controller,layer,bill,phase,camera,save,character
local stopped=false
local connections={}
local function connect(signal,fn) table.insert(connections,signal:Connect(fn)) end
local function set(obj,name,value)
	if obj and value~=nil then pcall(function() obj[name]=value end) end
end
local function stop(orphan)
	if stopped then return end
	stopped=true
	for _,c in ipairs(connections) do c:Disconnect() end
	if camera and save then
		-- Restore the original camera object only. Never overwrite a replacement CurrentCamera.
		local subject=save.subject
		if not subject or not subject:IsDescendantOf(workspace) then
			local live=player.Character
			subject=live and live:FindFirstChildOfClass("Humanoid")
		end
		set(camera,"CameraSubject",subject)
		set(camera,"FieldOfViewMode",save.mode)
		set(camera,"FieldOfView",save.fov)
		set(camera,"CFrame",save.frame)
		set(camera,"Focus",save.focus)
		set(camera,"CameraType",save.kind)
	end
	set(phase,"Value","off")
	if orphan then
		if bill and bill.Parent then bill:Destroy() end
		if layer and layer.Parent then layer:Destroy() end
	end
	script:Destroy()
end
local function fail(reason)
	if Run:IsStudio() then warn("[Grug Dialogue] "..tostring(reason)) end
	warn("[Grug Dialogue] Camera session interrupted. Returning to the regular view.")
	stop(false)
end
local function flat(v)
	local x=Vector3.new(v.X,0,v.Z)
	return if x.Magnitude<.01 then Vector3.new(0,0,1) else x.Unit
end
local function spin(dir,angle)
	return CFrame.Angles(0,math.rad(angle),0):VectorToWorldSpace(dir)
end
local up=Vector3.yAxis
local function opening(w,h,layout,cardH,s)
	local x,y,fh,fw=.5,.5,1,1
	if layout=="custom" then
		local margin=math.clamp(math.round(math.min(w,h)*.035),7,14)
		local W,H=w-2*margin,h-2*margin
		local rw=math.min(W,math.max(232,math.round(W*s.wide/100)))
		local rh=math.min(H,math.max(126,math.round(H*s.tall/100)))
		local l,t=margin+(W-rw)*s.xPct/100,margin+(H-rh)*s.yPct/100
		local left,right,top,bottom=l/w,1-(l+rw)/w,t/h,1-(t+rh)/h
		if math.max(left,right)>.38 and math.max(left,right)>math.max(top,bottom) then
			fw=math.max(left,right)
			x=if left>right then fw*.5 else 1-fw*.5
		else
			fh=math.max(top,bottom)
			y=if top>bottom then fh*.5 else 1-fh*.5
		end
	else
		fh=1-math.clamp((cardH+20)/h,.1,.68)
		y=if layout=="panel" then fh*.5 else 1-fh*.5
	end
	return math.clamp(x,.18,.82),math.clamp(y,.16,.84),math.max(.32,fh),math.max(.32,fw)
end
local function plan(s,shot,n,p,nFront,pFront,x,y,fh,fw,aspect,floor)
	local sign=if s.side=="left" then -1 else 1
	local pair,toward,apart=n:Lerp(p,.5),flat(p-n),(n-p).Magnitude
	local aim,dist,fov,dir,tilt,pos=n,7,42,nFront,4,nil
	if shot=="face" or shot=="player" then
		aim=(if shot=="face" then n else p)+up*.12
		local base=if shot=="face" then nFront else pFront
		local across=(if shot=="face" then p else n)-aim
		local tan=math.tan(math.rad(fov*.5))
		dist=math.max(5.5,1.92/(tan*fh),1.7/(aspect*tan*fw))
		-- Stay in front of the speaker, even when the other avatar approaches from the side.
		local best=-1
		for _,angle in ipairs({24,18,30,12,36,6,42,0,-12,-24,-36,-42}) do
			local candidate=spin(base,angle*sign)
			local depth=across:Dot(candidate)
			local width=math.min(2.65,1.7+math.max(0,dist-depth)*tan*math.min(aspect,.85)*.5)
			local score=if depth<=0 or depth>dist+1.5 then 1 else math.min(1,math.abs(across:Dot(spin(candidate,90)))/width)
			if score>best+.001 then best=score dir=candidate end
			if score>=1 then break end
		end
	elseif shot=="two" then
		aim=pair+up*(if y>.5 then -1.41 else -1.13)
		dir,tilt,fov=spin(toward,sign*90),6,44
		local tan=math.tan(math.rad(fov*.5))
		dist=math.max(7,3.77/(tan*fh),(apart*.5+2.4)/(.9*aspect*tan*fw))
	elseif shot=="shoulder" then
		fov=49
		aim-=up*.24
		local back=math.max(2.95,2.14/(math.tan(math.rad(fov*.5))*fh)-apart)
		local side=sign*(1.24+math.min(1.9,back*(.16+.135*aspect))+math.max(0,6.2-apart)*.17)
		pos=p+toward*back+spin(toward,90)*side+up*1.09
	else
		aim=(if s.anchor=="player" then p elseif s.anchor=="both" then pair else n)+up*(s.altitude*.1)
		dir=spin(if s.anchor=="player" then pFront elseif s.anchor=="both" then toward else nFront,s.orbit)
		aim+=spin(dir,90)*(s.panX*.1)
		tilt,fov,dist=s.pitch,s.fov,s.distance
	end
	if not pos then
		pos=aim+dir*(dist*math.cos(math.rad(tilt)))+up*(dist*math.sin(math.rad(tilt)))
	end
	if pos.Y<floor+.35 then pos=Vector3.new(pos.X,floor+.35,pos.Z) end
	dist=(pos-aim).Magnitude
	local tan=math.tan(math.rad(fov*.5))
	local ax,ay=math.atan((1-2*y)*tan),math.atan((2*x-1)*tan*aspect)
	local frame=CFrame.lookAt(pos,aim)*CFrame.Angles(-ax,ay,0)
	return {rotation=frame.Rotation,point=pos+frame.LookVector*dist,distance=dist,fov=fov}
end
local function interpolate(a,b,t)
	return {
		rotation=a.rotation:Lerp(b.rotation,t),point=a.point:Lerp(b.point,t),
		distance=a.distance+(b.distance-a.distance)*t,fov=a.fov+(b.fov-a.fov)*t
	}
end
local function launch()
	layer=script.Session.Value
	marker=script.Marker.Value
	controller=script.OwnerScript.Value
	if not layer or not layer.Parent or not marker or not controller then stop(true) return end
	bill=script.Bubble.Value
	phase=layer:FindFirstChild("Shot")
	local pulse=layer:FindFirstChild("LastRender")
	local card=layer:FindFirstChild("CardHeight")
	if not phase or phase.Value=="off" or not card or not pulse then stop(false) return end
	local d=Http:JSONDecode(marker.Settings.Value)
	local s=d.scene
	camera=workspace.CurrentCamera
	character=player.Character
	local humans=character and character:FindFirstChildOfClass("Humanoid")
	local pr=character and character:FindFirstChild("HumanoidRootPart")
	local checkMotion=pcall(function() return Gui.ReducedMotionEnabled end)
	local function reduced() return d.reduced or (checkMotion and Gui.ReducedMotionEnabled) end
	if not s.film or reduced() or Input.VREnabled or not camera or camera.CameraType==Enum.CameraType.Scriptable
		or not humans or not pr or not pr:IsA("BasePart") then stop(false) return end
	local origin=marker.TalkOrigin
	local canTalk=marker.CanTalk
	local link=marker.RigRoot
	local oldRoot=link.Value
	local function valid()
		if not controller or controller.Parent~=marker or controller.Disabled or not marker:IsDescendantOf(workspace)
			or not layer.Parent or not phase.Parent or not origin.Parent or not link.Parent or not canTalk.Parent
			or not pulse.Parent or not card.Parent or os.clock()-pulse.Value>1.5 then return false,true end
		if phase.Value=="off" or camera~=workspace.CurrentCamera or Input.VREnabled or reduced()
			or not canTalk.Value or character~=player.Character or not character:IsDescendantOf(workspace)
			or pr.Parent~=character or humans.Parent~=character or humans.Health<=0
			or (pr.Position-origin.WorldPosition).Magnitude>d.radius+1 then return false,false end
		if oldRoot and (link.Value~=oldRoot or not oldRoot:IsDescendantOf(workspace)) then return false,false end
		return true,false
	end
	local ok,orphan=valid()
	if not ok then stop(orphan) return end
	save={kind=camera.CameraType,subject=camera.CameraSubject,mode=camera.FieldOfViewMode,
		frame=camera.CFrame,focus=camera.Focus,fov=camera.FieldOfView}
	-- Preserve the pre-existing optical axis at t=0, including first-person views.
	local startDist=math.clamp((save.focus.Position-save.frame.Position).Magnitude,.5,120)
	local last={point=save.frame.Position+save.frame.LookVector*startDist,rotation=save.frame.Rotation,
		distance=startDist,fov=save.fov}
	local key,from,elapsed,settled="",last,0,false
	local function step(dt)
		local live,lost=valid()
		if not live then stop(lost) return end
		if camera.CameraType~=Enum.CameraType.Scriptable or camera.CameraSubject~=save.subject then stop(false) return end
		local r=link.Value
		local body=r and r.Parent
		local h=body and body:FindFirstChildOfClass("Humanoid")
		if h and h.Health<=0 then stop(false) return end
		local nHead=body and body:FindFirstChild("Head")
		local pHead=character:FindFirstChild("Head")
		local n=if nHead and nHead:IsA("BasePart") then nHead.Position else origin.WorldPosition+up*1.5
		local p=if pHead and pHead:IsA("BasePart") then pHead.Position else pr.Position+up*1.5
		local nFront=if r then flat(r.CFrame.LookVector) else flat(p-n)
		local pFront=flat(pr.CFrame.LookVector)
		local reply=phase.Value=="reply"
		local layout=if reply then s.echo else d.layout
		local shot=if reply and s.reverse then "player" else s.shot
		local size=layer.AbsoluteSize
		local screen=camera.ViewportSize
		if size.X<48 or size.Y<48 or screen.X<48 or screen.Y<48 then return end
		local x,y,fh,fw=opening(size.X,size.Y,layout,card.Value,s)
		-- Account for the top bar and device cutouts when aligning the lens with the safe caption area.
		local border=Gui:GetGuiInset()
		x=math.clamp((border.X+x*size.X)/screen.X,.1,.9)
		y=math.clamp((border.Y+y*size.Y)/screen.Y,.1,.9)
		local goal=plan(s,shot,n,p,nFront,pFront,x,y,fh*size.Y/screen.Y,fw*size.X/screen.X,
			screen.X/screen.Y,math.min(origin.WorldPosition.Y,pr.Position.Y)-3)
		if key~=phase.Value then from=last elapsed=0 key=phase.Value settled=false end
		elapsed+=math.max(dt,0)*1000
		local duration=if reply then math.min(400,s.cutTime) else s.cutTime
		local t=if duration==0 then 1 else math.clamp(elapsed/duration,0,1)
		if s.ease=="soft" then t=t*t*(3-2*t) elseif s.ease=="out" then t=1-(1-t)^3 end
		last=if t<1 then interpolate(from,goal,t) elseif settled and duration>0 then interpolate(last,goal,1-math.exp(-dt*18)) else goal
		settled=t>=1
		local frame=CFrame.new(last.point)*last.rotation*CFrame.new(0,0,last.distance)
		camera.CFrame=frame
		camera.Focus=CFrame.new(last.point)
		camera.FieldOfView=math.clamp(last.fov,1,120)
	end
	local function cancel() stop(false) end
	connect(player.CharacterRemoving,cancel)
	connect(humans.Died,cancel)
	connect(Input.WindowFocusReleased,cancel)
	connect(Gui.MenuOpened,cancel)
	connect(phase.Changed,function(value) if value=="off" then cancel() end end)
	connect(layer.Destroying,cancel)
	connect(marker.Destroying,function() stop(true) end)
	connect(controller.Destroying,function() stop(true) end)
	connect(Run.PreRender,function(dt)
		if stopped then return end
		local success,reason=pcall(step,dt)
		if not success then fail(reason) end
	end)
	camera.FieldOfViewMode=Enum.FieldOfViewMode.Vertical
	camera.CameraType=Enum.CameraType.Scriptable
	step(0)
end
local success,reason=pcall(launch)
if not success then fail(reason) end
`;var go=`ROBLOX STUDIO DIALOGUE MAKER V2   /   GRUG DIGITAL

Choose ONE file per NPC. Work with Play stopped. Open Explorer in Studio.

USE THE GRAY NPC
1. Right-click Workspace in Explorer. Choose Insert > Import Roblox Model
   (called Insert from File in some versions). Choose DialogueNPC.rbxmx.
2. Use Move to put the whole DialogueNPC on a flat baseplate near SpawnLocation.
   The demo is gray by design. The colorful preview clothes stay in the browser.
3. Press Play and walk near it. Use the talk prompt or button, or walk into range
   for automatic dialogue. Run alone does not create a test player.

Stationary demo                   Your own moving NPC
Workspace                         Workspace
└─ DialogueNPC                     └─ YourNPC  (Model)
   ├─ Humanoid                        ├─ Humanoid
   ├─ HumanoidRootPart (anchored)      ├─ HumanoidRootPart (unanchored)
   ├─ Head, Torso, limbs              ├─ Head, body and joints
   └─ GrugDialogue (invisible Part)    └─ GrugDialogue  ← drop it here
      ├─ Settings                        ├─ Settings
      ├─ TalkOrigin                      ├─ TalkOrigin
      ├─ PromptPoint > Talk              ├─ PromptPoint > Talk
      ├─ CutsceneCamera*                 ├─ CutsceneCamera*
      ├─ DialogueUI                      ├─ DialogueUI
      └─ NPCBehavior                     └─ NPCBehavior

* Only when you choose the cutscene camera. Keep this template disabled.

USE YOUR OWN NPC
1. With Play stopped, expand DialogueNPC. Select GrugDialogue in Explorer.
   Drag just that Part onto your NPC's Model name in Explorer, beside Humanoid
   and HumanoidRootPart. All its children travel with it. Delete only the leftover
   gray demo if you no longer need it. You can instead import GrugDialogue.rbxmx
   directly under the NPC model. Do not install both copies.
2. A valid rig gets an automatic link one stud above its head on Play. Leave
   GrugDialogue anchored while editing. The script releases and welds only this
   part at runtime. Do not weld it by hand or move any scripts.
3. For a stationary prop with no rig, put the Part in Workspace and use Move to
   center it about a stud above the head. The talk origin sits three studs below
   the marker. Keep Follow off. An anchored marker never travels with a prop.

FRAME THE CONVERSATION
1. In the browser open Scene. Use cutscene camera is optional. Choose the
   NPC face, Two-shot, Player face, Over shoulder or Custom angle. For a
   custom view, drag to orbit. Use the sliders for tilt, height, distance,
   side offset and field of view. Try scene replays the move.
2. Set NPC dialogue to Bottom, Top, Over NPC or Custom. In Custom, drag the
   name bar in Preview and set width and height. Long replies scroll. The
   player can show their chosen prewritten reply over their own head, at
   the top or bottom, or leave it off. Cut to the player changes the camera
   for their line. A bubble uses a screen panel if there is too little room.
3. Save and export again. In Play, only the participant sees the cutscene.
   Exit shot, V or gamepad Y restores their view without ending dialogue.
   Use Skip for text and Next for a player reply, or Space or Enter. Choose
   with 1–4, a tap or D-pad and A. Close with ×, Backspace, gamepad B or by
   walking more than one stud past talk range. Movement stays available.
4. Test both camera sides near walls. The camera can pass through scenery.
   A prompt needs a clear view above the head. Another prompt with the same
   key or an obstruction can hide it. This will not close an active dialogue.
   Reduce motion, VR and an existing Scriptable camera skip the camera move.

The two main scripts run in Workspace using Server and Client run contexts.
An optional disabled CutsceneCamera template stays inside the part. Only the
participating client starts a temporary copy in its own PlayerScripts. That
copy restores the view and removes itself. No extra placement step is needed.

FOLLOW A PLAYER
Enable Follow in the maker before exporting. Use a complete, living NPC rig.
Your own NPC must have an unanchored body and HumanoidRootPart, working joints
and a walkable floor. A fresh R6 or R15 Studio rig works as a starting point.
Remove conflicting movement controllers from a test copy first. Leave the
marker alone. The included moving demo is already set up. Use Play, walk inside
detection range and move away. The nearest living player is followed. The NPC
waits at the stop distance, resumes one stud beyond it and waits in place when
nobody is near. The transfer keeps your NPC's own walk animation controller.

HEAD TRACKING AND IDLE ANIMATION
In the maker, open NPC and turn on Head follows player. Set the look distance,
left/right angle, up/down angle and turn speed. The nearest living player in
range is the target. The head eases back when the player leaves or goes behind.
Choose Breathe, Sway, Nod or Wave under Idle animation. Edit poses lets you
change 2 to 8 frames, arm and head angles, body lean, lift and timing. Select
Play loop before export. Speed and Strength adjust the full sequence.
Reduce motion disables visual offsets, text effects and the cutscene camera.
Follow still works.

Supported joints are standard R6 or R15 Motor6D and compatible kinematic
AnimationConstraint joints with both attachments. Neck must link Torso or
UpperTorso to Head. For gestures, use the shoulder joints. R15 rigs vary.
Missing or unsupported joints skip the affected pose. The remaining dialogue
still works. Use a fresh test rig if an existing controller fights these poses.
Each viewer draws procedural offsets over the current Animator pose. These
are not published AnimationId clips. Keep your own walk controller. To add
separate published NPC animation tracks for everyone, use a server-created
Animator and load and start those tracks on the server.

IF IT STAYS STILL
Check the Play hint, Output and GrugDialogue > RigStatus > Value while testing.
If the Humanoid or HumanoidRootPart is missing, stop and reparent the Part to a
complete rig. A missing rig leaves the conversation in place. Check for anchored
limbs or a weld to the ground, a blocked path or a competing NPC controller.
Do not unanchor a stationary prop. If you need a new rig, use Studio's Rig Builder.
To edit, reopen your original .rbxmx in Dialogue Maker. Replace the old Part
while stopped, keeping just one per NPC. If changing the demo from stationary
to moving, replace the whole demo. The old demo's root is anchored.

No separate StarterGui or StarterPlayerScripts installation, Command Bar
paste, external account, remote code or mesh upload is required by this model.
All replies are prewritten and local. No items, currency or progression are
awarded. Review authored content for your experience and test privately first.
`;var Sa=po.replace("-- @POSE_LAYER",()=>ho);var Pa=e=>String(e).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&apos;"),yo=e=>"RBX"+e.toString(16).padStart(32,"0"),Ee=(e,n,t)=>"<"+e+' name="'+n+'">'+t+"</"+e+`>
`,qt=(e,n)=>Ee("string",e,Pa(n)),Ne=(e,n)=>Ee("bool",e,!!n),Le=(e,n)=>Ee("token",e,n),bo=([e,n,t])=>"<X>"+e+"</X><Y>"+n+"</Y><Z>"+t+"</Z>",wo=(e,n)=>Ee("Vector3",e,bo(n)),xn=(e,n)=>Ee("Ref",e,yo(n));function zt(e,n,t=[1,0,0,0,1,0,0,0,1]){return Ee("CoordinateFrame",e,bo(n)+t.map((o,a)=>{let r="R"+Math.floor(a/3)+a%3;return"<"+r+">"+o+"</"+r+">"}).join(""))}var ke=(e,n,t,o="",a="")=>'<Item class="'+n+'" referent="'+yo(t)+`">
<Properties>
`+qt("Name",e)+o+`</Properties>
`+a+`</Item>
`,vo=(e,n,t,o)=>ke(e,"Script",n,Le("RunContext",o)+Ne("Disabled",!1)+Ee("ProtectedString","Source","<![CDATA["+t.replaceAll("]]>","]]]]><![CDATA[>")+"]]>")),Xt=(e,n,t)=>ke(e,"StringValue",n,qt("Value",t)),xo=(e,n,t,o,a,r)=>Ne("Anchored",e)+Ne("CanCollide",t)+Ne("CanTouch",t)+Ne("CanQuery",!n)+Ne("CastShadow",!n)+Ee("float","Transparency",n?1:0)+Le("Material",272)+Le("shape",1)+Le("TopSurface",0)+Le("BottomSurface",0)+Ee("Color3uint8","Color3uint8",11382189)+wo("size",o)+zt("CFrame",a,r);function Ta(e){let n=ke("Talk","ProximityPrompt",8,Ne("Enabled",!1)+Ne("ClickablePrompt",!0)+Ne("RequiresLineOfSight",!0)+Le("Exclusivity",0)+Ee("float","MaxActivationDistance",e.radius)+Ee("float","HoldDuration",0)+Le("KeyboardKeyCode",e.key.charCodeAt(0)+32)+Le("GamepadKeyCode",1e3)+Le("Style",0)+qt("ObjectText",e.speaker)+qt("ActionText",e.action)),t=ke("TalkOrigin","Attachment",7,zt("CFrame",[0,-3,0]))+ke("PromptPoint","Attachment",14,zt("CFrame",[0,.25,0]),n),o=e.scene.film?ke("CutsceneCamera","LocalScript",13,Ne("Disabled",!0)+Ee("ProtectedString","Source","<![CDATA["+mo.replaceAll("]]>","]]]]><![CDATA[>")+"]]>")):"";return ke("GrugDialogue","Part",2,xo(!0,!0,!1,[1,.5,1],[0,6,-7])+Ne("Massless",!0),Xt("Settings",3,JSON.stringify(e))+Xt("Setup",4,go)+Xt("RigStatus",5,"Ready to test")+ke("RigRoot","ObjectValue",6)+ke("LookAtRoot","ObjectValue",12)+ke("CanTalk","BoolValue",11,Ne("Value",!1))+t+o+vo("DialogueUI",9,Sa,2)+vo("NPCBehavior",10,fo,1))}function ko(e,n=!1){let t=ft(e);if(t)throw Error(t);let o=Ta(e);if(!n){let a=Object.keys(tt.parts),r=s=>20+a.indexOf(s);for(let[s,l]of Object.entries(tt.parts)){let p=s==="HumanoidRootPart",[f,b,v]=l.pos,m=xo(p&&!e.follow,p,s==="Torso"||s==="Head",l.size,[-f,3+b,-7-v],[-1,0,0,0,1,0,0,0,-1]),h=s==="Head"?ke("Mesh","SpecialMesh",32,Le("MeshType",0)+wo("Scale",[1.25,1.25,1.25])):"";for(let[P,w]of tt.joints.entries()){if(w.p0!==s)continue;let c=w.frame.slice(0,3),g=w.frame.slice(3),T=C=>c.map((z,x)=>z-tt.parts[C].pos[x]);h+=ke(w.name,"Motor6D",40+P,xn("Part0",r(w.p0))+xn("Part1",r(w.p1))+zt("C0",T(w.p0),g)+zt("C1",T(w.p1),g))}o+=ke(s,"Part",r(s),m,h)}o+=ke("Humanoid","Humanoid",30,Le("RigType",0)+Le("DisplayDistanceType",2)+Ee("float","HipHeight",0)+Ee("float","WalkSpeed",e.speed)+Ne("AutoRotate",!0),ke("Animator","Animator",31)),e.follow&&(o+=Xt("GrugDemoWalk",33,JSON.stringify(uo))),o=ke("DialogueNPC","Model",1,xn("PrimaryPart",r("HumanoidRootPart"))+Le("ModelStreamingMode",1),o)}return`<roblox xmlns:xmime="http://www.w3.org/2005/05/xmlmime" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" version="4">
<External>null</External><External>nil</External>
`+o+`</roblox>
`}async function Co(e){if(!e||e.size>4e5||!e.name.match(/\.(?:rbxmx|json)$/i))throw Error("Choose a .rbxmx or project JSON from this maker, up to 400 KB.");let n=await e.text();if(/\.rbxmx$/i.test(e.name)){if(/<!DOCTYPE|<!ENTITY/i.test(n))throw Error("This file contains an unsupported XML declaration.");let a=new DOMParser().parseFromString(n,"application/xml");if(a.querySelector("parsererror")||a.documentElement.nodeName!=="roblox")throw Error("The model file looks incomplete.");let r=Array.from(a.querySelectorAll('Item[class="StringValue"]')).filter(l=>l.querySelector('Properties > string[name="Name"]')?.textContent==="Settings"),s=r[0]?.parentElement;if(r.length!==1||s?.getAttribute("class")!=="Part"||s.querySelector('Properties > string[name="Name"]')?.textContent!=="GrugDialogue")throw Error("Open the original .rbxmx from this dialogue maker.");n=r[0].querySelector('Properties > string[name="Value"]')?.textContent}let t;try{t=Mn(JSON.parse(n))}catch{throw Error("This project has incomplete settings.")}let o=ft(t,/\.json$/i.test(e.name));if(o)throw Error(o);return t}var y={d:Ut(),tab:"lines",id:1,map:!1,showTree:!1,condition:-1,frame:0,poseTools:!1,frozen:!1,get editPose(){return this.tab==="motion"&&this.poseTools&&this.frozen?this.d.poses[this.frame]:null}},Pt=[],Jt=[],kn="",Cn=0,G=io(()=>y,Aa,Da),nt=co(()=>y,G,Qt,Ma),$t=()=>y.d.lines.find(e=>e.id===y.id),So=()=>({d:Ke(y.d),id:y.id}),It=(e,n)=>{d(e).hidden=!n,d(e).textContent=n};function Tt(){kn="",Cn=0}function ue(e=""){let n=performance.now();(!e||e!==kn||n-Cn>1200)&&(Pt.push(So()),Pt.length>100&&Pt.shift()),kn=e,Cn=n,Jt.length=0,d("undo").disabled=!1,d("redo").disabled=!0,d("fileError").hidden||It("fileError",""),d("issue").hidden||It("issue","")}function Po(e,n){e&&((n?Pt:Jt).push(So()),y.d=e.d,y.id=e.id,y.condition=-1,y.frame=0,y.frozen=!1,Tt(),Ce(),G.refresh())}function Ot(e){Tt(),y.tab=e,y.map=!1,y.condition=-1,y.frozen=!1,Ce()}function Ce(e){for(let t of document.querySelectorAll("[data-tab]"))t.setAttribute("aria-pressed",String(y.tab===t.dataset.tab));d("undo").disabled=!Pt.length,d("redo").disabled=!Jt.length,$t()||(y.id=y.d.start),d("fields").innerHTML=Vn(y,G),y.tab==="style"&&Gt(d("v-font"),y.d.font),e&&d(e)?.focus({preventScroll:!0});let n=d("v-noRig");n&&(n.checked=!G.rig)}function Sn(){let e=d("editor").getBoundingClientRect();(e.top<0||e.top>innerHeight*.6)&&d("editor").scrollIntoView({block:"start"})}d("jumpEdit").onclick=()=>{document.querySelector("[data-tab][aria-pressed=true]").focus({preventScroll:!0}),d("editor").scrollIntoView({block:"start"})};function At(e,n){y.id=e,y.map=!1,y.tab="lines",y.condition=-1,G.playing&&G.mode(!1,!1),Ce(n),G.refresh()}function Aa(e){y.d.actor!==e&&(ue(),y.d.speaker===De[y.d.actor].name&&(y.d.speaker=De[e].name),y.d.actor=e,Ce(),G.refresh())}function Ma(e){ue(),Object.assign(y.d,{actor:e,speaker:De[e].name,start:1,lines:Ke(rn[e])}),At(1)}function Zt(e=null,n=!1){if(y.d.lines.length>=lt)return;ue();let t=In(y.d),o=$t(),a=n?{...Ke(o),id:t}:Pe(t,"");e==="next"?o.next=t:typeof e=="number"?o.replies[e].to=t:!n&&o.replies.length===0&&!o.next&&(o.next=t),y.d.lines.push(a),At(t,"v-speech"),Sn()}function Fa(e,n){let[t,o,a]=e.split(":"),r=$t(),s=y.d,l=Number(o);switch(t){case"newLine":return Zt();case"duplicate":return Zt(null,!0);case"testLine":G.replayLine(),G.focusScene(),Ce();return;case"playTest":G.mode(!0),Ce();return;case"credits":return nt.credits();case"guideRig":return nt.studio("rig");case"shotGuide":return nt.cutscene();case"shot":ue(),s.scene.shot=o,G.allowShot();break;case"centerPanel":case"resetShot":{ue();let p=t==="centerPanel"?["xPct","yPct","wide","tall"]:["anchor","orbit","pitch","distance","altitude","panX","fov"];for(let f of p)s.scene[f]=bt()[f];G.allowShot();break}case"map":y.map=!0,Ce(),Sn();return;case"back":y.map=!1,Ce();return;case"edit":At(l),Sn();return;case"star":ue(),s.start=l,Ce();return;case"removeLine":s.lines.length>1&&nt.confirm("Delete line "+r.id+"?","Replies leading here will end the conversation. Conditions using this line will be removed. You can undo this.","Delete line",()=>{ue(),Rn(s,y.id),At(s.start)});return;case"reply":if(r.replies.length>=Dt)return;ue(),y.condition=-1,r.replies.push(ne()),Ce("v-r"+(r.replies.length-1)),G.refresh(),document.activeElement.scrollIntoView({block:"nearest"});return;case"delete":ue(),r.replies.splice(l,1),y.condition=-1;break;case"condition":r.replies[l].when&&y.condition!==l?y.condition=l:y.condition=y.condition===l?-1:l,Ce("v-when"+l);return;case"palette":ue(),s.colors=Ke(wt.find(p=>p.name===o).colors);break;case"set":ue(),o==="side"?(s.scene.side=a,G.allowShot()):s[o]=a,o==="mode"&&G.resetWalk();break;case"poseTools":y.poseTools=!y.poseTools,y.frozen=y.poseTools,y.poseTools&&G.playing&&G.mode(!1,!1);break;case"poseRun":y.frozen=!y.frozen;break;case"pose":y.frame=l,y.frozen=!0,G.playing&&G.mode(!1,!1);break;case"poseAdd":if(s.poses.length>=8)return;ue(),s.idle="custom",s.poses.splice(y.frame+1,0,Ke(s.poses[y.frame])),y.frame++,y.frozen=!0;break;case"poseDelete":if(s.poses.length<=2)return;ue(),s.idle="custom",s.poses.splice(y.frame,1),y.frame=Math.min(y.frame,s.poses.length-1),y.frozen=!0;break;default:return}Ce(),G.refresh()}function Da(e,n){if(!e){Tt();return}ue("drag-"+e);for(let[t,o]of Object.entries(n))y.d.scene[t]=o,Kt(t,o)}function Kt(e,n){let t=d("v-"+e),o=d("out-"+e);t&&(t.value=n),o&&(o.textContent=jt(e,n,t.dataset.unit),t.setAttribute("aria-valuetext",o.textContent))}function To(e,n){let t=e.dataset.set;if(!t)return;let o=y.d,a=$t(),r=e.type,s=["checkbox","select-one"].includes(r);if(s&&!n)return;if(!s&&n&&!t.startsWith("hex-")){Tt();return}let l=r==="checkbox"?e.checked:r==="range"?Number(e.value):sn(e.value);if(t==="selectLine"){At(Number(l));return}if(t==="noRig"){G.setRig(!l);return}if(t==="next"&&l==="-1"){Zt("next");return}if(/^to\d$/.test(t)&&l==="-1"){Zt(+t.at(-1));return}if(t.startsWith("c-")||t.startsWith("hex-")){let f=t.split("-")[1],b="#"+l.trim().toUpperCase().replace(/^#/,"");/^#[\dA-F]{6}$/.test(b)?(o.colors[f]!==b&&(ue(t),o.colors[f]=b),d("hex-"+f).value=b,document.querySelector('[data-set="c-'+f+'"]').value=b,d("contrast").hidden=!Yt(o.colors).length,document.querySelectorAll(".theme").forEach(v=>v.setAttribute("aria-pressed","false")),d("paletteSource").textContent="Custom colors",G.refresh()):n&&(e.value=o.colors[f]),n&&Tt();return}if(t==="idle"&&l!=="off"&&l!=="custom"&&d("v-idle").querySelector("[value=custom]")){e.value=o.idle,nt.confirm("Replace these poses?","The selected loop will replace your custom frames. Undo can restore them.","Use loop",()=>{ue(),o.idle=l,o.poses=Ke(pt[l]),y.frame=0,y.frozen=!1,y.showTree=!0,Ce(),G.refresh()});return}if(ue(s?"":t),t==="speech"){a.text=l,d("counter").textContent=l.length+"/240";let f=d("v-selectLine").selectedOptions[0];f.textContent=a.id+" · "+(l.trim().slice(0,32)||"New line")}else if(/^r\d$/.test(t))a.replies[+t[1]].text=l;else if(/^to\d$/.test(t))a.replies[+t[2]].to=+l;else if(/^when\d$/.test(t))a.replies[+t[4]].when=+l,y.condition=-1;else if(t==="next")a.next=+l;else if(t==="fx")a.fx=l;else if(Object.hasOwn(ht,t)){o.poses[y.frame][t]=l,o.idle="custom",y.frozen=!0,G.playing&&G.mode(!1,!1);let f=d("v-idle");Array.from(f.options).some(v=>v.value==="custom")||f.add(new Option("My poses","custom")),f.value="custom",document.querySelectorAll(".frame").forEach((v,m)=>v.setAttribute("aria-pressed",String(m===y.frame)));let b=document.querySelector("[data-go=poseRun]");b.innerHTML=GRUG.icon("play")+"Play loop"}else t==="idle"?(o.idle=l,l!=="custom"&&l!=="off"&&(o.poses=Ke(pt[l])),y.frame=0,y.frozen=!1,y.showTree=o.idle!=="off"):Object.hasOwn(o.scene,t)?(o.scene[t]=l,(t==="film"||t==="anchor")&&G.allowShot()):Object.hasOwn(o,t)&&(o[t]=l,(t==="track"||t==="follow")&&(y.showTree=l,y.frozen=!1),t==="follow"&&G.playing&&G.resetWalk());r==="range"&&(t==="detect"&&o.gap+2>o.detect&&(o.gap=o.detect-2,Kt("gap",o.gap)),t==="gap"&&o.gap+2>o.detect&&(o.detect=o.gap+2,Kt("detect",o.detect)),d("limitNote")&&(d("limitNote").hidden=o.gap<o.radius),Kt(t,l)),s&&Ce("v-"+t);let p=r!=="range"&&!["follow","track","idle","mode","anchor","ease","reverse"].includes(t);G.refresh(p),t==="fx"&&!G.playing&&G.replayLine()}function Qt(e){let n=y.d,t=ft(n);if(t){let a=t.match(/line (\d+)/);if(a)At(+a[1]);else if(t.includes("name"))Ot("lines");else if(t.includes("label")&&(Ot("start"),n.mode==="auto"))return n.action="Talk",Qt(e);It("issue",t),d("issue").scrollIntoView({block:"nearest"});return}let o=e?"GrugDialogue.rbxmx":"DialogueNPC.rbxmx";GRUG.download(o,ko(n,e),"application/octet-stream"),nt.studio(e?"rig":"demo",o)}d("fields").addEventListener("click",e=>{let n=e.target.closest("[data-go]");n&&!n.disabled&&(Tt(),Fa(n.dataset.go,n))});d("fields").addEventListener("input",e=>To(e.target,!1));d("fields").addEventListener("change",e=>To(e.target,!0));d("fields").addEventListener("toggle",e=>{e.target.classList.contains("rigGuide")&&e.target.isConnected&&(y.showTree=e.target.open)},!0);document.querySelectorAll("[data-tab]").forEach(e=>e.onclick=()=>Ot(e.dataset.tab));d("undo").onclick=()=>Po(Pt.pop(),!1);d("redo").onclick=()=>Po(Jt.pop(),!0);d("reset").onclick=()=>nt.confirm("Reset this project?","Start again with the Moon Café story, default appearance and NPC settings. You can undo this.","Reset",()=>{ue(),y.d=Ut(),y.id=1,y.frame=0,y.showTree=!1,y.poseTools=!1,Ot("lines"),G.mode(!1,!1)});d("setup").onclick=()=>nt.studio();d("credits").onclick=nt.credits;d("story").onclick=nt.stories;d("part").onclick=()=>Qt(!0);d("export").onclick=()=>Qt(!1);d("save").onclick=()=>{let e=ft(y.d,!0);if(e){It("issue",e),d("issue").scrollIntoView({block:"nearest"});return}GRUG.download("GrugDialogue.json",JSON.stringify(y.d,null,2),"application/json"),GRUG.said(ft(y.d)?"Draft saved":"Saved",{at:d("save")})};d("open").onclick=()=>d("file").click();d("file").onchange=async e=>{let n=e.target.files[0];if(e.target.value="",!!n)try{let t=await Co(n);ue(),y.d=t,y.id=t.start,y.frame=0,y.showTree=!1,y.poseTools=!1,Ot("lines"),G.mode(!1,!1),GRUG.said("Opened",{at:d("open")})}catch(t){It("fileError",t.message||"Could not read this project."),d("fileError").scrollIntoView({block:"nearest"})}};for(let e of["closeUp","play","see","test","replay"])d(e).addEventListener("click",()=>{y.tab==="motion"&&Ce()});document.addEventListener("keydown",e=>{if(d("modal").open||!(e.ctrlKey||e.metaKey)||e.altKey||e.target.closest("input,textarea,select"))return;let n=e.key.toLowerCase();(n==="z"||n==="y")&&(e.preventDefault(),n==="y"||e.shiftKey?d("redo").click():d("undo").click())});Ce();GRUG.hydrate();
