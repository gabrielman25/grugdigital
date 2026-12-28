var ft=[{id:"apollo",name:"Apollo",author:"AdamCYounis",url:"https://lospec.com/palette-list/apollo",colors:["#172038","#253A5E","#3C5E8B","#4F8FBA","#73BED3","#A4DDDB","#19332D","#25562E","#468232","#75A743","#A8CA58","#D0DA91","#4D2B32","#7A4841","#AD7757","#C09473","#D7B594","#E7D5B3","#341C27","#602C2C","#884B2B","#BE772B","#DE9E41","#E8C170","#241527","#411D31","#752438","#A53030","#CF573C","#DA863E","#1E1D39","#402751","#7A367B","#A23E8C","#C65197","#DF84A5","#090A14","#10141F","#151D28","#202E37","#394A50","#577277","#819796","#A8B5B2","#C7CFCC","#EBEDE9"]},{id:"sweetie-16",name:"Sweetie 16",author:"GrafxKid",url:"https://lospec.com/palette-list/sweetie-16",colors:["#1A1C2C","#5D275D","#B13E53","#EF7D57","#FFCD75","#A7F070","#38B764","#257179","#29366F","#3B5DC9","#41A6F6","#73EFF7","#F4F4F4","#94B0C2","#566C86","#333C57"]},{id:"slso8",name:"SLSO8",author:"Luis Miguel Maldonado",url:"https://lospec.com/palette-list/slso8",colors:["#0D2B45","#203C56","#544E68","#8D697A","#D08159","#FFAA5E","#FFD4A3","#FFECD6"]},{id:"na16",name:"NA16",author:"Nauris",url:"https://lospec.com/palette-list/na16",colors:["#8C8FAE","#584563","#3E2137","#9A6348","#D79B7D","#F5EDBA","#C0C741","#647D34","#E4943A","#9D303B","#D26471","#70377F","#7EC4C1","#34859D","#17434B","#1F0E1C"]},{id:"endesga-32",name:"ENDESGA 32",author:"ENDESGA",url:"https://lospec.com/palette-list/endesga-32",colors:["#BE4A2F","#D77643","#EAD4AA","#E4A672","#B86F50","#733E39","#3E2731","#A22633","#E43B44","#F77622","#FEAE34","#FEE761","#63C74D","#3E8948","#265C42","#193C3E","#124E89","#0099DB","#2CE8F5","#FFFFFF","#C0CBDC","#8B9BB4","#5A6988","#3A4466","#262B44","#181425","#FF0044","#68386C","#B55088","#F6757A","#E8B796","#C28569"]}];var we=[{id:"03-mira",name:"Mira",role:"Café owner",color:"teal",triangles:9850,clips:["Idle_Loop","Idle_Talking_Loop","Walk_Loop"]},{id:"01-ben",name:"Ben",role:"Arcade host",color:"yellow",triangles:10656,clips:["Idle_Loop","Idle_Talking_Loop","Walk_Loop"]},{id:"02-cleo",name:"Cleo",role:"Skate shop owner",color:"pink",triangles:10738,clips:["Idle_Loop","Idle_Talking_Loop","Walk_Loop"]}];var ie=(e=0,t=0,n=0,o=0,r=0,a=0,l=850)=>({turn:e,nod:t,lean:n,right:o,left:r,lift:a,ms:l}),Ve={breathe:[ie(-2,-2,-1,-2,1,0,1450),ie(2,2,1,2,-1,6,1450)],sway:[ie(8,1,-5,10,-12,2,1120),ie(-8,-2,5,-12,10,2,1120)],nod:[ie(0,4,0,0,0,0,430),ie(0,-15,0,4,2,1,510),ie(0,4,0,0,0,2,410),ie(0,-10,0,3,2,1,510),ie(0,4,0,0,0,0,1620)],wave:[ie(0,0,0,0,0,0,600),ie(-9,4,3,132,-5,3,380),ie(4,1,-2,99,1,5,350),ie(-8,4,2,136,-2,3,380),ie(2,2,0,94,0,2,420),ie(0,0,0,0,0,0,1700)],off:[ie(),ie()]},qe={turn:[-45,45],nod:[-35,35],lean:[-12,12],right:[-55,155],left:[-55,155],lift:[-6,12],ms:[200,4e3,10]},Bn=()=>ie(0,0,0,0,0,0,850);function Kt(e,t){let n=t%e.reduce((o,r)=>o+r.ms,0);for(let o=0;o<e.length;o++){let r=e[o],a=e[(o+1)%e.length];if(n<r.ms){let l=n/r.ms,s=l*l*(3-2*l),b=Bn();for(let f of Object.keys(b))b[f]=r[f]+(a[f]-r[f])*s;return{p:b,index:o}}n-=r.ms}return{p:e[0],index:0}}function Zt(e,t){let n=Math.PI/180;return!e.track||!t||t.len>e.lookRadius||Math.abs(t.yaw)>n*125?[0,0]:[Math.max(-e.pan*n,Math.min(e.pan*n,t.yaw)),Math.max(-e.tilt*n,Math.min(e.tilt*n,t.pitch))]}var Tt={"Builder Sans":{BuilderSans:["Builder Sans","",400],BuilderSansMedium:["Builder Sans Medium","",500],BuilderSansBold:["Builder Sans Bold","",700],BuilderSansExtraBold:["Builder Sans Extra Bold","",800]},"Sans serif":{Arimo:["Arimo","arimo"],ArimoBold:["Arimo Bold","arimo",700],Highway:["Highway","oswald"],JosefinSans:["Josefin Sans","josefin-sans"],Jura:["Jura","jura"],Nunito:["Nunito","nunito"],Oswald:["Oswald","oswald"],Roboto:["Roboto","roboto"],RobotoCondensed:["Roboto Condensed","roboto-condensed"],SourceSans:["Source Sans","source-sans-pro"],SourceSansLight:["Source Sans Light","source-sans-pro",300],SourceSansItalic:["Source Sans Italic","source-sans-pro",400,"italic"],SourceSansSemibold:["Source Sans Semibold","source-sans-pro",600],SourceSansBold:["Source Sans Bold","source-sans-pro",700],TitilliumWeb:["Titillium Web","titillium-web"],Ubuntu:["Ubuntu","ubuntu"]},Serif:{Antique:["Antique","cinzel"],Bodoni:["Bodoni","bodoni-moda"],Fantasy:["Fantasy","balthazar"],Fondamento:["Fondamento","fondamento"],Garamond:["Garamond","eb-garamond"],GrenzeGotisch:["Grenze Gotisch","grenze-gotisch"],Merriweather:["Merriweather","merriweather"]},"Display & handwriting":{AmaticSC:["Amatic SC","amatic-sc"],Bangers:["Bangers","bangers"],Cartoon:["Cartoon","comic-neue"],Creepster:["Creepster","creepster"],DenkOne:["Denk One","denk-one"],FredokaOne:["Fredoka One","fredoka-one"],IndieFlower:["Indie Flower","indie-flower"],Kalam:["Kalam","kalam"],LuckiestGuy:["Luckiest Guy","luckiest-guy"],PatrickHand:["Patrick Hand","patrick-hand"],PermanentMarker:["Permanent Marker","permanent-marker"],SpecialElite:["Special Elite","special-elite"]},"Pixel, tech & mono":{Arcade:["Arcade","press-start-2p"],Code:["Code","inconsolata"],Michroma:["Michroma","michroma"],RobotoMono:["Roboto Mono","roboto-mono"],Sarpanch:["Sarpanch","sarpanch"],SciFi:["Sci Fi","orbitron"]}},Dt=new Map(Object.values(Tt).flatMap(e=>Object.entries(e)));function mt(e,t){let[,n,o=400,r="normal"]=Dt.get(t);e.style.fontFamily=n?'"Preview-'+n+'", var(--g-font)':"var(--g-font)",e.style.fontWeight=o,e.style.fontStyle=r}var Fe=e=>JSON.parse(JSON.stringify(e)),at=["panel","ink","accent","accentInk","choice","choiceInk","outline"],$e=[["Night","sweetie-16","1A1C2C F4F4F4 FFCD75 1A1C2C 333C57 F4F4F4 566C86"],["Peach","slso8","0D2B45 FFECD6 FFAA5E 0D2B45 203C56 FFECD6 8D697A"],["Frost","apollo","EBEDE9 172038 253A5E EBEDE9 A4DDDB 10141F 394A50"],["Orchid","na16","1F0E1C F5EDBA 7EC4C1 1F0E1C 3E2137 F5EDBA 8C8FAE"],["Moss","endesga-32","FFFFFF 193C3E 265C42 FFFFFF 193C3E FFFFFF 3E8948"]].map(([e,t,n])=>{let o=ft.find(a=>a.id===t),r=Object.fromEntries(n.split(" ").map((a,l)=>[at[l],"#"+a]));if(!Object.values(r).every(a=>o.colors.includes(a)))throw Error("Unknown palette color");return{name:e,palette:o,colors:r}}),Mt={radius:[5,32],cool:[.5,12,.5],detect:[8,60],gap:[3,16],speed:[2,14],size:[14,26],corner:[0,26],rate:[8,80],duration:[60,600,10],amount:[1,8],lookRadius:[5,60],pan:[10,80],tilt:[0,35],response:[2,14],power:[10,150,5],tempo:[25,200,5]},jn={idle:[...Object.keys(Ve),"custom"],mode:["prompt","manual","auto"],key:["E","F","Q","R"],layout:["panel","overhead"],reveal:["type","word","instant"],transition:["slide","pop","fade","none"],font:[...Dt.keys()]},Gn=["plain","accent","float","shake","pulse"],Be=40,it=4,ge=(e,t="",n=[],o="plain",r=0)=>({id:e,text:t,replies:n,fx:o,next:r}),Z=(e="",t=0,n=0)=>({text:e,to:t,when:n}),Ft=[[ge(1,"Welcome to the Moon Café! Hungry?",[Z("What’s on the menu?",2),Z("I saw a shooting star.",3)]),ge(2,"We’ve got cloud cakes and a midnight cocoa. The secret ingredient? A pinch of stardust.",[Z("One cocoa, please!",4),Z("I’ll look around.",1)]),ge(3,"It landed on our roof! See that ladder by the window?",[Z("Can I climb up?",5),Z("Tell me about the café.",2)],"float"),ge(4,"Here you go. Make a wish before the last spark melts!",[Z("Is that star from the roof?",5,3),Z("Thank you!",0)],"pulse"),ge(5,"Of course. The best view in town is up there. Save me a seat!",[Z("See you upstairs!",0)],"accent")],[ge(1,"The arcade lights are on again! Want to try a game?",[Z("What’s popular?",2),Z("Why were they off?",3)]),ge(2,"Comet Run. My best score is 812. Think you can beat it?",[Z("Watch me!",4),Z("Another time.",0)],"accent"),ge(3,"Someone plugged the dance machine into the popcorn maker. Long story.",[Z("Show me a game.",2),Z("I’ll be back.",0)],"shake"),ge(4,"Third cabinet on the left. Good luck!")],[ge(1,"First day at the skatepark? I can show you around.",[Z("Where do I start?",2),Z("Show me a trick.",3)]),ge(2,"Try the flat path behind the shop. Helmet first!",[],"plain",4),ge(3,"Bend your knees, pop the tail, then level out. That’s an ollie!",[Z("Where can I practice?",2),Z("Got it!",0)],"float"),ge(4,"See you at the ramps!",[Z("One more tip?",3,-3),Z("Thanks, Cleo!",0)],"accent")]];function vt(e=0){return{version:1,actor:e,speaker:we[e].name,start:1,lines:Fe(Ft[e]),layout:"panel",font:"BuilderSansMedium",size:19,corner:18,colors:Fe($e[0].colors),reveal:"type",rate:32,transition:"slide",duration:210,amount:3,reduced:!1,mode:"prompt",key:"E",action:"Talk",radius:10,cool:1.5,follow:!1,detect:21,gap:6,speed:7,track:!1,lookRadius:18,pan:56,tilt:22,response:7,idle:"breathe",power:100,tempo:100,poses:Fe(Ve.breathe)}}var Et=e=>String(e).replace(/[\u0000-\u0008\u000B-\u001F\u007F\uFFFE\uFFFF\uD800-\uDFFF]/gu,"�"),gt=(e,t,n=!0)=>typeof e=="string"&&Et(e)===e&&e.length<=t&&(!n||e.trim()!==""),Hn=e=>e&&Object.getPrototypeOf(e)===Object.prototype,rt=(e,t)=>Hn(e)&&Object.keys(e).length===t.length&&t.every(n=>Object.hasOwn(e,n)),Un=Object.keys(vt());function Ke(e,t=!1){if(!rt(e,Un)||e.version!==1||!Number.isInteger(e.actor)||!we[e.actor])return"Open a dialogue exported by this maker.";if(!gt(e.speaker,30,!t))return"Give your NPC a name.";if(!gt(e.action,18,!t))return"Give the talk button a label.";if(!["follow","reduced","track"].every(o=>typeof e[o]=="boolean")||!Object.entries(jn).every(([o,r])=>r.includes(e[o])))return"Check the dialogue settings.";if(!Object.entries(Mt).every(([o,[r,a,l=1]])=>Number.isFinite(e[o])&&e[o]>=r&&e[o]<=a&&Number.isInteger((e[o]-r)/l))||e.detect<e.gap+2)return"Check the movement and animation ranges.";if(!Array.isArray(e.poses)||e.poses.length<2||e.poses.length>8||!e.poses.every(o=>rt(o,Object.keys(qe))&&Object.entries(qe).every(([r,[a,l,s=1]])=>Number.isInteger(o[r])&&o[r]>=a&&o[r]<=l&&(o[r]-a)%s===0)))return"Check your idle poses.";if(!rt(e.colors,at)||!Object.values(e.colors).every(o=>typeof o=="string"&&/^#[0-9A-F]{6}$/.test(o)))return"Check the hex colors.";if(!Array.isArray(e.lines)||!e.lines.length||e.lines.length>Be||!e.lines.every(o=>rt(o,["id","text","replies","fx","next"])&&Number.isInteger(o.id)&&o.id>0&&o.id<=9999))return"Check your dialogue lines.";let n=new Set(e.lines.map(o=>o.id));if(n.size!==e.lines.length||!n.has(e.start))return"Choose a valid opening line.";for(let o of e.lines){if(!gt(o.text,240,!t))return"Write what the NPC says on line "+o.id+".";if(!Gn.includes(o.fx)||!Array.isArray(o.replies)||o.replies.length>it||!(o.next===0||n.has(o.next)))return"Check the links on line "+o.id+".";for(let r of o.replies){if(!rt(r,["text","to","when"])||!gt(r.text,55,!t)||r.text.includes(`
`))return"Fill in the player replies on line "+o.id+".";if(!(r.to===0||n.has(r.to))||!Number.isInteger(r.when)||Math.abs(r.when)===o.id||r.when!==0&&!n.has(Math.abs(r.when)))return"Check the reply links on line "+o.id+"."}}return""}function Rt(e){let t=new Set,n=[e.start];for(;n.length;){let o=n.pop(),r=e.lines.find(a=>a.id===o);!r||t.has(o)||(t.add(o),r.replies.every(a=>a.when!==0)&&n.push(r.next),n.push(...r.replies.map(a=>a.to)))}return e.lines.filter(o=>!t.has(o.id)).map(o=>o.id)}function Jt(e,t){if(!(e.lines.length<2)){e.lines=e.lines.filter(n=>n.id!==t),t===e.start&&(e.start=e.lines[0].id);for(let n of e.lines){n.next===t&&(n.next=0);for(let o of n.replies)o.to===t&&(o.to=0),Math.abs(o.when)===t&&(o.when=0)}}}function $t(e,t){let n=e.replies.filter(o=>!o.when||(o.when>0?t.has(o.when):!t.has(-o.when)));return n.length?n:[Z(e.next?"Continue":"Goodbye",e.next)]}var Qt=e=>Math.max(...e.lines.map(t=>t.id))<9999?Math.max(...e.lines.map(t=>t.id))+1:Array.from({length:Be},(t,n)=>n+1).find(t=>!e.lines.some(n=>n.id===t));function Wn(e,t){let n=o=>o.slice(1).match(/../g).reduce((r,a,l)=>{let s=parseInt(a,16)/255;return r+[.2126,.7152,.0722][l]*(s<=.04045?s/12.92:((s+.055)/1.055)**2.4)},.05);return Math.max(n(e)/n(t),n(t)/n(e))}function yt(e){return[["ink","panel"],["accent","panel"],["accentInk","accent"],["choiceInk","choice"]].filter(([t,n])=>Wn(e[t],e[n])<4.5)}var Ee=(e,t,n)=>Math.min(n,Math.max(t,e));function _t(e){return typeof Intl.Segmenter=="function"?[...new Intl.Segmenter(void 0,{granularity:"grapheme"}).segment(e)].map(t=>t.segment):Array.from(e)}var Ie=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z);function Vn(e,t,n){let o=null,r=1/0;for(let a of t){let l=Ie(a,e);a.alive!==!1&&l<=n&&(l<r||l===r&&a.id<o.id)&&(o=a,r=l)}return o}function en(e,t,n,o){let r=n.follow&&e.capable?Vn(e,t,n.detect):null,a=r?Ie(e,r):1/0;if(e.target!==r?.id&&(e.target=r?.id,e.hold=!1),e.walk=!1,!r){e.status=n.follow?e.capable?"Waiting":"No rig":"Stationary";return}if(a<=n.gap+1e-4||e.hold&&a<=n.gap+1){e.hold=!0,e.status="Holding";return}let l=Math.min(a-n.gap,o*n.speed);e.x+=l*(r.x-e.x)/a,e.z+=l*(r.z-e.z)/a,e.hold=a-l<=n.gap+1e-4,e.walk=!e.hold,e.status=e.hold?"Holding":"Following"}function zt(e){let t=Math.max(e.radius+3,e.follow?e.detect+3:14),n=Math.min(4.8,e.radius*.65),o=Math.sqrt(t*t-n*n);return{npc:{x:0,z:0,id:0,capable:!0},player:{x:n,z:o,id:1},facing:Math.atan2(n,o),inside:!1,autoArmed:!0,readyAt:0}}var Le=e=>String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;"),ee=e=>GRUG.icon(e),tn=(e,t)=>e.map(([n,o])=>'<option value="'+Le(n)+'"'+(n===t?" selected":"")+">"+Le(o)+"</option>").join(""),se=(e,t,n="",o="quiet",r="")=>'<button class="'+o+'" data-go="'+e+'" '+r+">"+(n?ee(n):"")+t+"</button>",Qe=(e,t,n,o="iBtn",r=!1)=>se(e,"",n,o,'aria-label="'+t+'" title="'+t+'"'+(r?" disabled":"")),Pe=e=>'<p class="small">'+e+"</p>",Ye=(e,t,n="")=>'<label class="field '+n+'"><span>'+e+"</span>"+t+"</label>",Lt=(e,t,n="")=>'<input class="g-input" data-set="'+e+'" id="v-'+e+'" value="'+Le(t)+'" '+n+">",je=(e,t,n,o="")=>'<select class="g-input" data-set="'+e+'" id="v-'+e+'" '+o+">"+tn(t,n)+"</select>",bt=(e,t,n,o="")=>'<label class="toggle split"><span><b>'+e+"</b>"+(o?"<small>"+o+"</small>":"")+'</span><input type="checkbox" id="v-'+t+'" data-set="'+t+'" class="g-switch"'+(n?" checked":"")+"></label>",Ze=(e,t)=>'<div class="pair">'+e+t+"</div>",nn=(e,t=32)=>e.id+" · "+(e.text.trim().replace(/\s+/g," ").slice(0,t)||"New line")+(e.text.trim().length>t?"…":""),st=(e,t="",n="")=>'<div class="block"><div class="split"><h3 class="g-h4">'+e+"</h3>"+n+"</div>"+t+"</div>",de=(e,t,n,o="",r=Mt)=>{let[a,l,s=1]=r[e],b=n[e],f=(e==="rate"&&n.reveal==="word"?b/5:b)+o;return'<label class="range"><span class="split"><b>'+t+'</b><output id="out-'+e+'" for="v-'+e+'">'+f+'</output></span><input class="g-range" type="range" id="v-'+e+'" data-set="'+e+'" min="'+a+'" max="'+l+'" step="'+s+'" value="'+b+'" data-unit="'+o+'" aria-valuetext="'+f+'" aria-label="'+t+'"></label>'};function Yn(e,t,n,o){return'<div class="g-seg toggles" role="group" aria-label="'+e+'">'+o.map(([r,a,l])=>'<button data-go="set:'+t+":"+r+'" aria-pressed="'+(r===n)+'">'+(l?ee(l):"")+a+"</button>").join("")+"</div>"}function Xn(e){let{d:t,id:n}=e,o=t.lines.find(d=>d.id===n),r=t.lines.map(d=>[d.id,nn(d)]),a=[[0,"End conversation"],...r,...r.length<Be?[[-1,"+ Write a new line"]]:[]],l=t.lines.filter(d=>d.id!==n),s=[[0,"Always show"],...l.map(d=>[d.id,"After line "+d.id]),...l.map(d=>[-d.id,"Until line "+d.id])],b=o.replies.some(d=>d.when),f=t.start===n,S=Rt(t),p='<div class="lineTop split"><label for="v-selectLine" class="fieldTitle">Line '+n+(f?" <small>Opener</small>":"")+"</label>"+se("map","Story map","grid_fine","textLink")+'</div><div class="row lineChoose">'+je("selectLine",r,n,'aria-label="Choose line"')+se("newLine","New line","plus","g-btn g-btn--sm",r.length>=Be?"disabled":"")+"</div>",m='<div class="split sayHeader"><label class="fieldTitle" for="v-speech">NPC says</label><div class="row tight"><span id="counter" class="counter">'+o.text.length+"/240</span>"+Qe("testLine","Play this line","play")+'</div></div><textarea id="v-speech" class="g-input" maxlength="240" data-set="speech" rows="3" dir="auto" placeholder="Write what the NPC says…">'+Le(o.text)+'</textarea><div class="split belowSpeech"><label class="fx"><span>Text effect</span>'+je("fx",[["plain","None"],["accent","Highlight"],["float","Float"],["shake","Shake"],["pulse","Pulse"]],o.fx)+'</label><div class="row tight">'+Qe("duplicate","Duplicate line","recover","iBtn",t.lines.length>=Be)+Qe("removeLine","Delete line","trash_can","iBtn",t.lines.length===1)+"</div></div>",C=o.replies.map((d,T)=>{let D="Reply "+(T+1),P=d.when!==0||e.condition===T;return'<div class="replyField"><div class="row response"><b>'+(T+1)+"</b>"+Lt("r"+T,d.text,'aria-label="'+D+'" dir="auto" placeholder="Player reply" maxlength="55"')+Qe("delete:"+T,"Delete reply "+(T+1),"cross")+'</div><div class="route"><label for="v-to'+T+'">'+ee("arrow_right")+"<span>Go to</span></label>"+je("to"+T,a,d.to,'aria-label="'+D+' destination"')+se("condition:"+T,"If…","","condition"+(P?" enabled":""),'aria-label="Condition for reply '+(T+1)+'" aria-expanded="'+P+'"')+"</div>"+(P?'<div class="row when"><label for="v-when'+T+'">Show</label>'+je("when"+T,s,d.when,'aria-label="Show reply '+(T+1)+'"')+"</div>":"")+"</div>"}).join(""),y='<div class="next">'+Ye(o.replies.length?"If no replies are visible":"After this line",je("next",a,o.next))+"</div>",g=se("reply","Add reply","plus","textLink",o.replies.length>=it?"disabled":"");return"<section>"+Ye("NPC name",Lt("speaker",t.speaker,'dir="auto" maxlength="30" placeholder="Enter a name"'))+p+m+"</section>"+st("Player replies",C+(o.replies.length?o.replies.every(d=>d.when!==0)?y:"":y+Pe("Pick another line for a Continue button, or add a reply to create a choice."))+(b?Pe("Conditions use lines visited in this conversation. Start from the opener with Replay to test them."):"")+(S.length?'<p class="small attention">Unlinked '+(S.length>1?"lines ":"line ")+S.join(", ")+". "+se("map","Review links","","textLink")+"<br>Choose this line in another reply’s Go to menu to connect it.</p>":""),g)}function qn({d:e,id:t}){let n=Rt(e);return'<div class="split"><h2 class="g-h4">Story map</h2>'+se("back","Edit line","arrow_left","textLink")+"</div>"+Pe("Open a line to edit it. Use the star to choose where the conversation starts.")+'<div class="mapList">'+e.lines.map(o=>{let r=nn(o,84),a=n.includes(o.id),l=o.replies.map(s=>[s.text,s.to,s.when]);return(!l.length||o.replies.every(s=>s.when!==0))&&l.push([o.next?"Continue":"Goodbye",o.next,0]),'<article class="mapLine'+(o.id===t?" selected":"")+'"><div class="split">'+se("edit:"+o.id,Le(r),"","editLine")+'<button class="iBtn" data-go="star:'+o.id+'" title="Start here" aria-label="Start on line '+o.id+'" aria-pressed="'+(o.id===e.start)+'">'+ee("star")+"</button></div>"+(a?"<small>Unlinked</small>":"")+l.map(([s,b,f])=>'<div class="mapPath"><span>'+Le(s||"Untitled")+(f?" <small>"+(f>0?"after ":"until ")+Math.abs(f)+"</small>":"")+"</span>"+ee("arrow_right")+(b?se("edit:"+b,"Line "+b,"","textLink"):"<b>End</b>")+"</div>").join("")+"</article>"}).join("")+"</div>"+se("newLine","New line","plus","g-btn",e.lines.length>=Be?"disabled":"")}var It={panel:"Panel",ink:"Text",accent:"Name & first reply",accentInk:"First reply text",choice:"Other replies",choiceInk:"Reply text",outline:"Outline"};function Kn({d:e}){let t=$e.find(a=>at.every(l=>a.colors[l]===e.colors[l])),n=$e.map(a=>'<button class="theme" data-go="palette:'+a.name+'" aria-pressed="'+(t===a)+'" title="'+a.palette.name+" by "+a.palette.author+'"><span style="background:'+a.colors.panel+";border-color:"+a.colors.outline+'"><i style="background:'+a.colors.accent+'"></i><i style="background:'+a.colors.ink+'"></i><i style="background:'+a.colors.choice+'"></i></span>'+a.name+"</button>").join(""),o=at.map(a=>'<div class="shade"><label for="hex-'+a+'">'+It[a]+'</label><div class="hex row"><input type="color" data-set="c-'+a+'" aria-label="'+It[a]+' color" value="'+e.colors[a]+'"><input id="hex-'+a+'" data-set="hex-'+a+'" aria-label="'+It[a]+' hex" maxlength="7" spellcheck="false" value="'+e.colors[a]+'"></div></div>').join(""),r='<select class="g-input" id="v-font" data-set="font">'+Object.entries(Tt).map(([a,l])=>'<optgroup label="'+a+'">'+tn(Object.entries(l).map(([s,[b]])=>[s,b]),e.font)+"</optgroup>").join("")+"</select>";return'<div class="split"><h2 class="g-h4">Dialogue box</h2>'+se("testLine","Try effect","play","textLink")+"</div>"+Yn("Dialogue layout","layout",e.layout,[["panel","Panel","desktop"],["overhead","Overhead","speech_bubble"]])+(e.layout==="overhead"?Pe("Above the NPC, with a screen panel when the bubble won’t fit the camera view."):"")+'<div class="paletteTitle split"><b>Lospec palettes</b>'+se("credits","Credits","arrow_up_right","textLink")+'</div><div class="paletteList">'+n+'</div><p class="small" id="paletteSource">'+(t?'<a href="'+t.palette.url+'" target="_blank" rel="noopener noreferrer">'+t.palette.name+"</a> by "+t.palette.author:"Custom colors")+'</p><details id="colorDetails"><summary>Edit colors</summary><div class="shadeGrid">'+o+'</div></details><p id="contrast" role="status" class="small attention"'+(yt(e.colors).length?"":" hidden")+">Some text may be hard to read. Adjust the colors or choose a preset.</p>"+st("Text",Ye("Roblox font",r)+Ze(de("size","Size",e," px"),de("corner","Corners",e," px"))+Ye("Reveal",je("reveal",[["type","Typewriter"],["word","Word by word"],["instant","Instant"]],e.reveal))+(e.reveal!=="instant"?de("rate","Reading speed",e,e.reveal==="word"?" words/s":" letters/s"):"")+de("amount","Text motion",e," px")+Pe("Choose a text effect on each dialogue line. The preview uses local font matches."))+st("Panel animation",Ye("Transition",je("transition",[["slide","Slide up"],["fade","Fade"],["pop","Pop"],["none","None"]],e.transition))+(e.transition!=="none"?de("duration","Duration",e," ms"):"")+on(e))}var on=e=>bt("Reduce motion","reduced",e.reduced,"Instant text and no animated effects, idle poses or head tracking. Movement still works.")+(matchMedia("(prefers-reduced-motion: reduce)").matches?Pe("Your device has reduced motion turned on. The preview follows this preference."):"");function Zn({d:e}){let t=[["prompt","Native prompt","Press a key, use gamepad X or tap the prompt.","key"],["manual","Talk button","Tap or click a button on the screen when nearby.","hand"],["auto","Automatic","Start on entry. Step away to start again.","footsteps"]],n=e.mode==="prompt"?"Prompt action":"Button label";return'<h2 class="g-h4">How does talking start?</h2><div class="triggerList">'+t.map(([o,r,a,l])=>'<button class="row" data-go="set:mode:'+o+'" aria-pressed="'+(e.mode===o)+'">'+ee(l)+"<span><b>"+r+"</b><small>"+a+"</small></span><i></i></button>").join("")+"</div>"+(e.mode!=="auto"?'<div class="row actionRow">'+Ye(n,Lt("action",e.action,'maxlength="18" placeholder="Talk"'))+(e.mode==="prompt"?Ye("Key",je("key",["E","F","Q","R"].map(o=>[o,o]),e.key)):"")+"</div>":"")+st("Conversation range",de("radius","Talk distance",e," studs")+de("cool","Cooldown",e," s")+Pe("The panel closes one stud beyond the talk distance. Each player has their own conversation.")+se("playTest","Try this start","play","g-btn g-btn--ink testStart"))}function Nt(e=!0,t=!1,n=!1){let o=(r,a,l,s,b=!1)=>'<div class="treeRow'+(b?" chosen":"")+'" style="--depth:'+s+'">'+ee(r)+"<b>"+a+"</b>"+(l?"<small>"+l+"</small>":"")+"</div>";return'<div class="tree" role="img" aria-label="Explorer. GrugDialogue goes directly in the NPC model, beside Humanoid and HumanoidRootPart.">'+(t?"":'<div class="treeHeader">Explorer</div>'+o("globe","Workspace","",0))+o("box",n?"DialogueNPC":"YourNPC","Model",t?0:1)+o("person","Humanoid","",t?1:2)+o("cube","HumanoidRootPart",e?"Unanchored":n?"Anchored":"Can stay anchored",t?1:2)+(t?"":o("person_body","Head, body &amp; joints","",2))+o("cube","GrugDialogue",n?"Invisible Part":"Drop here",t?1:2,!0)+(t?"":o("wrench","Settings","Your dialogue",3)+o("book","Setup","Instructions",3))+"</div>"}function Jn(e){let t=e.d,n=t.poses[e.frame],o=t.poses.length,r=(a,l,s="°")=>de(a,l,n,s,qe);return'<div class="poseBox"><div class="split"><b>Pose '+(e.frame+1)+" of "+o+"</b>"+se("poseRun",e.frozen?"Play loop":"Edit a pose",e.frozen?"play":"pause","textLink")+'</div><div class="frames row">'+t.poses.map((a,l)=>se("pose:"+l,""+(l+1),"","frame",'aria-label="Edit pose '+(l+1)+'" aria-pressed="'+(l===e.frame&&e.frozen)+'"')).join("")+Qe("poseAdd","Copy pose after this one","plus","iBtn",o>=8)+Qe("poseDelete","Delete pose","trash_can","iBtn",o<=2)+"</div>"+Ze(r("turn","Head turn"),r("nod","Nod"))+Ze(r("right","Right arm"),r("left","Left arm"))+Ze(r("lean","Lean"),r("lift","Lift"," / 100 stud"))+r("ms","Time to next pose"," ms")+Pe("Adjusting a slider pauses on that pose. Use Play loop to see all poses with tracking.")+"</div>"}function $n(e,t){let{d:n}=e,o=n.follow||n.track||n.idle!=="off",r=n.idle==="custom"||n.idle==="off"&&!Object.values(Ve).some(s=>JSON.stringify(s)===JSON.stringify(n.poses)),a=[["off","Off"],["breathe","Breathe"],["sway","Sway"],["nod","Nod"],["wave","Wave"],...r?[["custom","My poses"]]:[]],l=o?'<details class="rigGuide" '+(e.showTree?"open":"")+"><summary>Put this inside a rig</summary>"+Nt(n.follow,!0)+Pe("Drag GrugDialogue onto the NPC model. It links itself above the head on Play. Only a moving rig needs its body unanchored.")+se("guideRig","Full setup","book","textLink")+"</details>":"";return'<div class="split"><h2 class="g-h4">NPC behavior</h2>'+se("playTest","Walk around","play","textLink")+"</div>"+bt("Follow a player","follow",n.follow,"Walk toward the nearest living player.")+(n.follow?de("detect","Detection radius",n," studs")+Ze(de("gap","Stop distance",n," studs"),de("speed","Walk speed",n," studs/s"))+Pe("Wait inside the stop distance. Follow again one stud beyond it. With nobody nearby, wait in place.")+'<p id="limitNote" class="small attention"'+(n.gap>=n.radius?"":" hidden")+">The NPC may stop outside talk range. Walk closer or increase the talk distance.</p>":"")+bt("Head follows player","track",n.track,"Turn toward a nearby player, then ease back.")+(n.track?de("lookRadius","Tracking distance",n," studs")+Ze(de("pan","Side to side",n,"°"),de("tilt","Up and down",n,"°"))+de("response","Turn speed",n)+Pe("Move your pointer across Preview or walk past the NPC in Play."):"")+l+st("Idle animation",Ye("Loop",je("idle",a,n.idle))+(n.idle!=="off"?Ze(de("tempo","Speed",n,"%"),de("power","Strength",n,"%"))+se("poseTools",e.poseTools?"Hide poses":"Edit poses","pencil","textLink")+(e.poseTools?Jn(e):""):"")+Pe("Procedural poses run on rig joints. No animation ID is needed. The idle loop fades out while walking."))+'<div class="block">'+on(n)+"</div>"+(t.playing?'<div class="block">'+bt("Simulate missing rig","noRig",!t.rig,"Play test only. The marker stays in place and dialogue works.")+"</div>":"")}function rn(e,t){switch(e.tab){case"lines":return e.map?qn(e):Xn(e);case"style":return Kn(e);case"start":return Zn(e);case"motion":return $n(e,t)}}import*as j from"three";import{GLTFLoader as ho}from"three/examples/jsm/loaders/GLTFLoader.js";var Ae=Uint8Array,_e=Uint16Array,Qn=Int32Array,an=new Ae([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),sn=new Ae([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),_n=new Ae([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),ln=function(e,t){for(var n=new _e(31),o=0;o<31;++o)n[o]=t+=1<<e[o-1];for(var r=new Qn(n[30]),o=1;o<30;++o)for(var a=n[o];a<n[o+1];++a)r[a]=a-n[o]<<5|o;return{b:n,r}},cn=ln(an,2),dn=cn.b,eo=cn.r;dn[28]=258,eo[258]=28;var un=ln(sn,0),to=un.b,Ko=un.r,jt=new _e(32768);for(B=0;B<32768;++B)Ge=(B&43690)>>1|(B&21845)<<1,Ge=(Ge&52428)>>2|(Ge&13107)<<2,Ge=(Ge&61680)>>4|(Ge&3855)<<4,jt[B]=((Ge&65280)>>8|(Ge&255)<<8)>>1;var Ge,B,lt=(function(e,t,n){for(var o=e.length,r=0,a=new _e(t);r<o;++r)e[r]&&++a[e[r]-1];var l=new _e(t);for(r=1;r<t;++r)l[r]=l[r-1]+a[r-1]<<1;var s;if(n){s=new _e(1<<t);var b=15-t;for(r=0;r<o;++r)if(e[r])for(var f=r<<4|e[r],S=t-e[r],p=l[e[r]-1]++<<S,m=p|(1<<S)-1;p<=m;++p)s[jt[p]>>b]=f}else for(s=new _e(o),r=0;r<o;++r)e[r]&&(s[r]=jt[l[e[r]-1]++]>>15-e[r]);return s}),ct=new Ae(288);for(B=0;B<144;++B)ct[B]=8;var B;for(B=144;B<256;++B)ct[B]=9;var B;for(B=256;B<280;++B)ct[B]=7;var B;for(B=280;B<288;++B)ct[B]=8;var B,pn=new Ae(32);for(B=0;B<32;++B)pn[B]=5;var B;var no=lt(ct,9,1);var oo=lt(pn,5,1),Ot=function(e){for(var t=e[0],n=1;n<e.length;++n)e[n]>t&&(t=e[n]);return t},Re=function(e,t,n){var o=t/8|0;return(e[o]|e[o+1]<<8)>>(t&7)&n},Bt=function(e,t){var n=t/8|0;return(e[n]|e[n+1]<<8|e[n+2]<<16)>>(t&7)},ro=function(e){return(e+7)/8|0},ao=function(e,t,n){return(t==null||t<0)&&(t=0),(n==null||n>e.length)&&(n=e.length),new Ae(e.subarray(t,n))};var io=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],He=function(e,t,n){var o=new Error(t||io[e]);if(o.code=e,Error.captureStackTrace&&Error.captureStackTrace(o,He),!n)throw o;return o},so=function(e,t,n,o){var r=e.length,a=o?o.length:0;if(!r||t.f&&!t.l)return n||new Ae(0);var l=!n,s=l||t.i!=2,b=t.i;l&&(n=new Ae(r*3));var f=function(ne){var Q=n.length;if(ne>Q){var oe=new Ae(Math.max(Q*2,ne));oe.set(n),n=oe}},S=t.f||0,p=t.p||0,m=t.b||0,C=t.l,y=t.d,g=t.m,d=t.n,T=r*8;do{if(!C){S=Re(e,p,1);var D=Re(e,p+1,3);if(p+=3,D)if(D==1)C=no,y=oo,g=9,d=5;else if(D==2){var R=Re(e,p,31)+257,L=Re(e,p+10,15)+4,I=R+Re(e,p+5,31)+1;p+=14;for(var Y=new Ae(I),J=new Ae(19),M=0;M<L;++M)J[_n[M]]=Re(e,p+M*3,7);p+=L*3;for(var ze=Ot(J),A=(1<<ze)-1,F=lt(J,ze,1),M=0;M<I;){var N=F[Re(e,p,A)];p+=N&15;var P=N>>4;if(P<16)Y[M++]=P;else{var X=0,V=0;for(P==16?(V=3+Re(e,p,3),p+=2,X=Y[M-1]):P==17?(V=3+Re(e,p,7),p+=3):P==18&&(V=11+Re(e,p,127),p+=7);V--;)Y[M++]=X}}var le=Y.subarray(0,R),re=Y.subarray(R);g=Ot(le),d=Ot(re),C=lt(le,g,1),y=lt(re,d,1)}else He(1);else{var P=ro(p)+4,k=e[P-4]|e[P-3]<<8,E=P+k;if(E>r){b&&He(0);break}s&&f(m+k),n.set(e.subarray(P,E),m),t.b=m+=k,t.p=p=E*8,t.f=S;continue}if(p>T){b&&He(0);break}}s&&f(m+131072);for(var ce=(1<<g)-1,ue=(1<<d)-1,q=p;;q=p){var X=C[Bt(e,p)&ce],ve=X>>4;if(p+=X&15,p>T){b&&He(0);break}if(X||He(2),ve<256)n[m++]=ve;else if(ve==256){q=p,C=null;break}else{var fe=ve-254;if(ve>264){var M=ve-257,ye=an[M];fe=Re(e,p,(1<<ye)-1)+dn[M],p+=ye}var te=y[Bt(e,p)&ue],$=te>>4;te||He(3),p+=te&15;var re=to[$];if($>3){var ye=sn[$];re+=Bt(e,p)&(1<<ye)-1,p+=ye}if(p>T){b&&He(0);break}s&&f(m+131072);var me=m+fe;if(m<re){var ae=a-re,K=Math.min(re,me);for(ae+m<0&&He(3);m<K;++m)n[m]=o[ae+m]}for(;m<me;++m)n[m]=n[m-re]}}t.l=C,t.p=q,t.b=m,t.f=S,C&&(S=1,t.m=g,t.d=y,t.n=d)}while(!S);return m!=n.length&&l?ao(n,0,m):n.subarray(0,m)};var lo=new Ae(0);function hn(e,t){return so(e,{i:2},t&&t.out,t&&t.dictionary)}var co=typeof TextDecoder<"u"&&new TextDecoder,uo=0;try{co.decode(lo,{stream:!0}),uo=1}catch{}var Ne={setup:"01971ff92adfdce07721351d8a9740c5d6645b170e9c54bfdf83fe15adee24f7",parts:{HumanoidRootPart:{size:[2,2,1],pos:[0,0,0]},Torso:{size:[2,2,1],pos:[0,0,0]},Head:{size:[2,1,1],pos:[0,1.5,0]},"Right Arm":{size:[1,2,1],pos:[1.5,0,0]},"Left Arm":{size:[1,2,1],pos:[-1.5,0,0]},"Right Leg":{size:[1,2,1],pos:[.5,-2,0]},"Left Leg":{size:[1,2,1],pos:[-.5,-2,0]}},joints:[{name:"RootJoint",p0:"HumanoidRootPart",p1:"Torso",frame:[0,0,0,-1,0,0,0,0,1,0,1,0]},{name:"Neck",p0:"Torso",p1:"Head",frame:[0,1,0,-1,0,0,0,0,1,0,1,0]},{name:"Right Shoulder",p0:"Torso",p1:"Right Arm",frame:[1,.5,0,0,0,1,0,1,0,-1,0,0]},{name:"Left Shoulder",p0:"Torso",p1:"Left Arm",frame:[-1,.5,0,0,0,-1,0,1,0,1,0,0]},{name:"Right Hip",p0:"Torso",p1:"Right Leg",frame:[1,-1,0,0,0,1,0,1,0,-1,0,0]},{name:"Left Hip",p0:"Torso",p1:"Left Leg",frame:[-1,-1,0,0,0,-1,0,1,0,1,0,0]}]};import*as Ce from"three";function fn(e){let t=e.getContext("2d",{alpha:!0}),n=new WeakMap,o=new WeakMap,r,a,l,s;function b(D,P,k){r=e.width=Math.round(k*D),a=e.height=Math.round(k*P),l=t.createImageData(r,a),s=new Float32Array(r*a)}function f(D){if(!D)return null;if(o.has(D))return o.get(D);let P=D.image,k=document.createElement("canvas");k.width=P.width,k.height=P.height;let E=k.getContext("2d");E.drawImage(P,0,0);let R=E.getImageData(0,0,P.width,P.height);return o.set(D,R),R}let S=new Ce.Matrix4,p=new Ce.Matrix4,m=new Ce.Matrix3,C=new Ce.Vector3,y=new Ce.Vector3,g=[new Ce.Vector3(-4,10,7).normalize(),new Ce.Vector3(9,3,6).normalize(),new Ce.Vector3(1,5,-7).normalize()];function d(D){if(!D.isMesh||!D.material.visible||D.material.opacity===0)return;let P=D.geometry,k=P.attributes.position,E=P.attributes.uv,R=P.attributes.normal,L=n.get(P);L||(L=new Float32Array(k.count*6),n.set(P,L));let I=f(D.material.map),Y=l.data;p.multiplyMatrices(S,D.matrixWorld),m.getNormalMatrix(D.matrixWorld);for(let A=0,F=0;A<k.count;A++,F+=6)C.fromBufferAttribute(k,A).applyMatrix4(p),y.fromBufferAttribute(R,A).applyMatrix3(m).normalize(),L[F]=(C.x*.5+.5)*r,L[F+1]=(.5-.5*C.y)*a,L[F+2]=C.z,L[F+3]=E.getX(A),L[F+4]=E.getY(A),L[F+5]=Math.sqrt(.53+.035*y.y+.56*Math.max(0,g[0].dot(y))+.25*Math.max(0,g[1].dot(y))+.34*Math.max(0,g[2].dot(y)));let J=P.index?.array,M=L,ze=J?J.length:k.count;for(let A=0;A<ze;A+=3){let F=J?J[A]*6:A*6,N=J?J[A+1]*6:F+6,X=J?J[A+2]*6:F+12,V=M[F],le=M[F+1],re=M[N],ce=M[N+1],ue=M[X],q=M[X+1],ve=re-V,fe=ce-le,ye=ue-V,te=q-le,$=ve*te-fe*ye;if($>-1e-5)continue;let me=Math.max(0,Math.floor(Math.min(V,re,ue))),ae=Math.max(0,Math.floor(Math.min(le,ce,q))),K=Math.min(r-1,Math.ceil(Math.max(V,re,ue))),ne=Math.min(a-1,Math.ceil(Math.max(le,ce,q)));if(!(me>K||ae>ne))for(let Q=ae;Q<=ne;Q++){let oe=((me+.5-V)*te-(Q+.5-le)*ye)/$,_=(ve*(Q+.5-le)-fe*(me+.5-V))/$;for(let Oe=me;Oe<=K;Oe++,oe+=te/$,_-=fe/$){let i=1-oe-_;if(i<-1e-6||oe<-1e-6||_<-1e-6)continue;let u=i*M[F+2]+oe*M[N+2]+_*M[X+2],x=Q*r+Oe;if(u>=s[x])continue;let v=i*M[F+5]+oe*M[N+5]+_*M[X+5],w=173,W=173,H=173;if(I){let O=i*M[F+3]+oe*M[N+3]+_*M[X+3],U=i*M[F+4]+oe*M[N+4]+_*M[X+4];D.material.map.wrapS===Ce.RepeatWrapping&&(O-=Math.floor(O));let be=Math.min(I.width-1,Math.max(0,Math.floor(O*I.width))),We=(Math.min(I.height-1,Math.max(0,Math.floor(U*I.height)))*I.width+be)*4;w=I.data[We],W=I.data[We+1],H=I.data[We+2]}let z=x*4;s[x]=u,Y[z]=w*v,Y[z+1]=W*v,Y[z+2]=H*v,Y[z+3]=255}}}}function T(D,P){S.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),s.fill(1/0),l.data.fill(0),D.traverseVisible(d),t.putImageData(l,0,0)}return{size:b,render:T}}var fo=Math.PI,Gt=fo*2,mo=JSON.parse(document.querySelector("#actors").textContent),mn=e=>mo[e].tile,go=[()=>import("./preview-0.js"),()=>import("./preview-1.js"),()=>import("./preview-2.js")],vo=async e=>(await go[e]()).default(ko,hn);function yo(e){let t=Ne.parts[e],n=Ne.joints.find(r=>r.p1===e).frame.slice(0,3),o;if(e==="Head"){let r=[[0,-.52],[.5,-.52],[.585,-.485],[.62,-.405],[.625,-.34],[.625,.34],[.62,.405],[.585,.485],[.5,.52],[0,.52]];o=new j.LatheGeometry(r.map(([a,l])=>new j.Vector2(a,l)),36)}else o=new j.BoxGeometry(...t.size);return o.translate(...t.pos.map((r,a)=>r-n[a])),o}var bo=Object.fromEntries(Object.keys(Ne.parts).slice(1).map(e=>[e,yo(e)])),wo=new j.MeshStandardMaterial({color:11382189,metalness:0,roughness:1}),ko=new ho,Ht=class{constructor(t){this.group=new j.Group,this.group.add(t.scene),this.meshes=[],this.parts={},this.was=[],this.pan=0,this.tilt=0,this.idle=0,this.time=0,this.mixer=new j.AnimationMixer(t.scene),this.clips=t.animations;for(let[n,o]of Object.keys(Ne.parts).entries()){let r=t.scene.getObjectByName(o.replaceAll(" ","_"))||t.scene.getObjectByName(o);if(!r)throw Error("Missing Grug joint "+o);if(n===0){r.isMesh&&(r.material.visible=!1);continue}this.parts[o]=r;let a=r.isMesh?[r]:r.children.filter(s=>s.isMesh);if(!a.length)throw Error("Missing Grug geometry "+o);for(let s of a)s.frustumCulled=!1,s.material.map&&(s.material.map.anisotropy=4);let l=new j.Mesh(bo[o],wo);l.visible=!1,r.add(l),this.meshes.push({node:r,grey:l,original:a})}this.setGray(!1),this.animate("Idle_Loop",0,!1)}setGray(t){if(t!==this.gray){this.gray=t;for(let{grey:n,original:o,node:r}of this.meshes){for(let a of o)a.material.visible=!t;n.visible=t}}}pose(t){let{d:n,dt:o,playing:r,world:a,calm:l,editPose:s,trackPoint:b}=t;if(l){this.idle=this.pan=this.tilt=0;return}let f=a.npc,S=a.player,p=!(r&&f.walk)&&n.idle!=="off"&&(!r||f.capable);this.idle=Ee(this.idle+(p?1:-1)*o*6,0,1),s||(this.time+=o*10*n.tempo);let m=s||Kt(n.poses,this.time).p,C=Math.PI/180,y=(s?1:this.idle)*n.power*.01,g=b;if(r){let I=Math.atan2(S.x-f.x,S.z-f.z)-(this.group.rotation.y-Math.PI);g={len:Ie(f,S),yaw:Math.atan2(Math.sin(I),Math.cos(I)),pitch:0}}let[d,T]=s||r&&!f.capable?[0,0]:Zt(n,g),D=1-Math.exp(-o*n.response);this.pan+=(d-this.pan)*D,this.tilt+=(T-this.tilt)*D;let P=this.pan+m.turn*y*C,k=this.tilt+m.nod*y*C;n.track&&!s&&(P=Ee(P,-n.pan*C,n.pan*C),k=Ee(k,-n.tilt*C,n.tilt*C));function E(I,Y,J,M,ze=0){let A=this.parts[I];this.was.push([A,A.position.clone(),A.quaternion.clone()]),A.position.y+=ze,A.quaternion.premultiply(new j.Quaternion().setFromEuler(new j.Euler(Y,J,M,"YXZ")))}E.call(this,"Torso",0,0,y*C*m.lean,m.lift*y*.01),E.call(this,"Head",k,P,0);let R=m.right*y*C,L=m.left*y*C;E.call(this,"Right Arm",R,0,Math.abs(R)*.25),E.call(this,"Left Arm",L,0,-Math.abs(L)*.25)}animate(t,n,o,r=1){for(let[l,s,b]of this.was)l.position.copy(s),l.quaternion.copy(b);if(this.was.length=0,!t||o){this.active&&(this.mixer.stopAllAction(),this.active=null),this.name="",this.calm=o;return}let a=o?"Idle_Loop":t;if(this.name!==a||this.calm!==o){let l=this.active;this.active=this.mixer.clipAction(this.clips.find(s=>s.name===a)),(o||this.calm)&&this.mixer.stopAllAction(),l&&!o&&l!==this.active&&l.fadeOut(.14),this.active.reset().setEffectiveTimeScale(1).setEffectiveWeight(1),!o&&l&&this.calm===!1&&this.active.fadeIn(.14),this.active.play(),this.name=a,this.calm=o,this.mixer.update(0)}o||this.mixer.update(n*r)}locate(t,n,o,r){this.group.position.set(t.x,3,t.z);let a=n-this.group.rotation.y;this.group.rotation.y+=Math.atan2(Math.sin(a),Math.cos(a))*(r?1:1-Math.exp(-o*14))}};function xo(){let e=document.createElement("canvas");e.width=e.height=96;let t=e.getContext("2d");t.fillStyle="#ededed",t.fillRect(0,0,96,96);for(let[n,o,r,a]of[[49,51,27,"#d9d9d9"],[47,45,27,"#fafafa"],[48,48,26,"#ebebeb"]])t.fillStyle=a,t.beginPath(),t.arc(n,o,r,0,Gt),t.fill();return e}function Co(e){let t=e.getContext("2d",{alpha:!1}),n=t.createPattern(xo(),"repeat"),o="";return function(a,l,s,b){let{w:f,h:S,x:p,y:m,s:C,sz:y}=a,g=[f,S,p,m,C,y,b,JSON.stringify(l),JSON.stringify(s)].join(",");if(g===o)return;o=g,(e.width!==Math.round(f*b)||e.height!==Math.round(S*b))&&(e.width=Math.round(f*b),e.height=Math.round(S*b)),t.setTransform(b,0,0,b,0,0),t.fillStyle="#ededed",t.fillRect(0,0,f,S),t.save(),t.translate(p,m),t.scale(C/96,y/96),t.fillStyle=n,t.fillRect(-p*96/C,-m*96/C,f*96/C,S*96/C),t.restore();let d=t.createLinearGradient(0,S*.01,0,S*.79);d.addColorStop(0,"rgba(237,237,237,.99)"),d.addColorStop(.48,"rgba(237,237,237,.52)"),d.addColorStop(1,"rgba(237,237,237,.10)"),t.fillStyle=d,t.fillRect(0,0,f,S);for(let[T,D,P]of s)t.beginPath(),t.ellipse(p+l[0][0]*C,m+l[0][1]*y,C*T,y*T,0,0,Gt),t.strokeStyle=D,t.lineWidth=1.8,t.setLineDash(P),t.stroke(),t.setLineDash([]),t.globalAlpha=.05,t.fillStyle=D,t.fill(),t.globalAlpha=1;for(let[T,D,P]of l){t.save(),t.translate(p+T*C,m+D*y),t.scale(C,y);let k=t.createRadialGradient(0,0,.28,0,0,2.65);k.addColorStop(0,"rgba(42,33,23,.22)"),k.addColorStop(.5,"rgba(42,33,23,.095)"),k.addColorStop(1,"rgba(42,33,23,0)"),t.fillStyle=k,t.fillRect(-3,-3,6,6),P&&(t.lineWidth=2/C,t.strokeStyle="#4d7820",t.beginPath(),t.arc(0,0,1.76,0,Gt),t.stroke()),t.restore()}}}function gn(e,t,n,o){let r=new j.Scene,a=new j.OrthographicCamera(-8,8,8,-8,.1,400),l=Co(n),s,b,f=!0,S=1.75,p;function m(){if(!b){if(s){let A=t.cloneNode(!1);t.replaceWith(A),t=A,s.dispose(),s=null}b=fn(t),S=1.28,f=!0,e.dataset.renderer="canvas3d"}}try{let A=t.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!0});A?(s=new j.WebGLRenderer({canvas:t,context:A,alpha:!0,antialias:!0,preserveDrawingBuffer:!0}),s.setClearColor(0,0),s.outputColorSpace=j.SRGBColorSpace,e.dataset.renderer="webgl2",t.addEventListener("webglcontextlost",F=>{F.preventDefault(),m()},{once:!0})):m()}catch{m()}r.add(new j.HemisphereLight(16776439,15197414,1.83));for(let[A,F,N,X,V]of[[-4,10,7,16776440,2.06],[9,3,6,15988479,.88],[1,5,-7,16775404,1.32]]){let le=new j.DirectionalLight(X,V);le.position.set(A,F,N),r.add(le)}let C=new Map;function y(A){return C.has(A)||C.set(A,vo(A).then(F=>new Ht(F)).catch(F=>{throw C.delete(A),F})),C.get(A)}let g,d,T=0,D=!1,P=-1;async function k(A,F){if(A===P&&(!F||D))return;P=A,D=F;let N=++T;e.dataset.ready="loading";try{let[X,V]=await Promise.all([y(A),F?y((A+1)%we.length):null]);if(N!==T)return;g&&r.remove(g.group),d&&r.remove(d.group),g=X,d=V,r.add(g.group),V&&r.add(V.group),e.dataset.actor=we[A].name,e.dataset.ready="yes",p=null,o("")}catch(X){if(N!==T)return;P=-1,e.dataset.ready="no",o("The 3D preview could not load. Check your connection and reload the page."),console.error(X)}}let E=0,R=0,L={},I="";new ResizeObserver(()=>{f=!0}).observe(e);function J(A){let{playing:F,d:N,world:X,dt:V,yaw:le,gray:re,ranges:ce,calm:ue,dialog:q,talking:ve,cardH:fe}=A,ye=Math.min(window.devicePixelRatio||1,S);if(f||!E){if(E=e.clientWidth,R=e.clientHeight,!E||!R)return;s&&(s.setPixelRatio(ye),s.setSize(E,R,!1)),b&&b.size(E,R,ye),f=!1,p=null}if(!g||F&&!d)return;let te=X.npc,$=X.player,me=0,ae=0,K,ne,Q,oe,_,Oe=[],i=F?"play":N.layout,u=p===null||I!==i;if(I=i,F){ne=.53;let z=$.x-te.x,O=$.z-te.z,U=q&&N.layout==="overhead"&&R>=fe+150,be=Math.min(fe+(E<415?20:30),R*.7),Me=U?be+48:!q&&N.mode==="prompt"?107:q?41:68,We=q?U?9:be:N.mode==="manual"?78:49,Xe=Math.max(R-Me-We,Math.min(90,R*.32)),nt=Math.max(15,Math.min(U?44:29,Math.abs(z)*(U?2:1)+6.8)),ot=Math.max(9.7,Math.min(24,Math.abs(O)*Math.sin(ne)+8.4));K=Math.min(E/nt,Xe/ot);let xe=Math.max(0,E/K/2-3.5),Je=Math.max(0,(Xe/K-8)/Math.sin(ne)/2);me=$.x-Ee(z*(U?1:.5),-xe,xe),ae=$.z-Ee(O*.5,-Je,Je),oe=Me+Xe*.5,_=[[te.x,te.z,!1],[$.x,$.z,!0]],ce&&(Oe=[...N.track?[[N.lookRadius,"#357495",[2,5]]]:[],...N.follow?[[N.detect,"#6a58ae",[7,6]],[N.gap,"#b05826",[]]]:[],[N.radius,"#3b751e",[6,3]]]),Q=2.55,te.walk&&(te.heading=Math.atan2(z,O));let ht=te.heading||0;g.locate(te,Math.PI+ht,V,ue||u),d.locate($,X.facing??0,V,ue||u),d.setGray(!1),d.animate($.walk?"Walk_Loop":"Idle_Loop",V,ue,$.walk?1.55:1),d.group.visible=!0}else{ne=.125;let z=q?Math.min(R*.71,fe+(E>416?18:11)):36,O=R-z;K=Math.max(1,Math.min(E/6.9,(O-8)/6.8,R/6.9)),oe=(N.layout==="overhead"&&q?z:0)+O*.495+(q?0:12),Q=2.96,d&&(d.group.visible=!1),_=[[0,0,!1]],g.locate({x:0,z:0},Math.PI+le,V,!0)}g.setGray(re);let x=F&&te.walk;g.animate(x?"Walk_Loop":ve&&!A.editPose?"Idle_Talking_Loop":null,V,ue,x?N.speed/5:1),g.pose(A);let v=E/2-me*K,w=oe+Q*K*Math.cos(ne)-ae*K*Math.sin(ne),W=K*Math.sin(ne);L={w:E,h:R,x:v,y:w,s:K,sz:W,sy:K*Math.cos(ne),bubble:F&&q&&N.layout==="overhead"&&R>=fe+150},l(L,_,Oe,ye);let H=ue?[E,R,re,F,v,w,K,g.group.rotation.y,d?.group.rotation.y,..._.flat()].join("|"):null;return(H===null||H!==p)&&(a.left=-E/K/2,a.right=E/K/2,a.top=oe/K,a.bottom=(oe-R)/K,a.position.set(me,Q+100*Math.sin(ne),ae+100*Math.cos(ne)),a.lookAt(me,Q,ae),a.updateProjectionMatrix(),s?s.render(r,a):(r.updateMatrixWorld(!0),a.updateMatrixWorld(!0),b.render(r,a))),p=H,L}function M(A,F,N=0){return[L.x+A*L.s,L.y+F*L.sz-N*L.sy]}function ze(A,F){return{x:(A-L.x)/L.s,z:(F-L.y)/L.sz}}return{choose:k,render:J,point:M,unproject:ze,get software(){return!!b}}}var c=e=>document.getElementById(e);function vn(e,t){let n=c("scene"),o=c("dialogue"),r=c("panel"),a=c("words"),l=c("buttons"),s=c("start"),b=matchMedia("(prefers-reduced-motion: reduce)"),f=()=>e().d.reduced||b.matches,S=gn(n,c("world"),c("floor"),i=>{c("stageError").textContent=i,c("stageError").hidden=!i}),p=zt(e().d),m=!1,C=!1,y=!0,g=!1,d=null,T=null,D=.3,P=null,k=null,E=new Set,R=0,L=!0,I=null,Y=new Set,J=()=>performance.now()/1e3,M=(i,u)=>i.setAttribute("aria-pressed",String(u)),ze=()=>f()||e().d.transition==="none",A=i=>{c("spoken").textContent=i};new IntersectionObserver(i=>{L=i.at(-1).isIntersecting,L||ae()}).observe(n);function N(){m?c("hint").textContent="Move with WASD, arrows or the pad.":e().d.track?c("hint").textContent="Point to aim the head. Drag to turn.":c("hint").textContent="Drag to turn. Pick a reply to continue."}function X(){c("roster").replaceChildren(...we.map((i,u)=>{let x=document.createElement("button");return x.className="actor",x.dataset.actor=u,x.innerHTML='<img src="'+mn(u)+'" alt=""><span><b>'+i.name+"</b><small>"+i.role+"</small></span>",x.addEventListener("click",()=>{t(u),x.focus({preventScroll:!0})}),x}))}X();function V(){let{d:i}=e();for(let u of c("roster").children)M(u,+u.dataset.actor===i.actor);S.choose(i.actor,m),c("npcTag").textContent=i.speaker||"NPC",c("exportNote").textContent=C?"This is the gray Studio rig.":"Studio gets a gray rig with your dialogue.",c("appearance").querySelector("span").textContent=C?"Show cast":"Gray NPC",M(c("appearance"),C)}function le(){let{d:i}=e();mt(o,i.font);for(let[u,x]of Object.entries(i.colors))n.style.setProperty("--"+u,x);n.style.setProperty("--size",i.size+"px"),n.style.setProperty("--corner",i.corner+"px"),n.style.setProperty("--replyRadius",Math.floor(i.corner*.66)+"px"),c("name").textContent=i.speaker||"NPC",n.dataset.layout=i.layout,n.dataset.trigger=i.mode,c("legend").innerHTML="<span>Talk "+i.radius+"</span>"+(i.follow?'<span class="stopRing">Stop '+i.gap+'</span><span class="followRing">Follow '+i.detect+"</span>":"")+(i.track?'<span class="trackRing">Look '+i.lookRadius+"</span>":"")+"<small>1 stud per dot</small>",c("legend").hidden=!m||!y,c("walkHelp").textContent={auto:"Walk into range to start. Leave to reset.",manual:"Walk into range and tap the talk button.",prompt:"Get close, then press "+i.key+" or tap the prompt."}[i.mode],N()}function re(i=!1){if(I&&I.cancel(),I=null,ze())return null;let u=e().d,x={opacity:0,transform:{pop:"scale(.84)",slide:"translateY(22px)",fade:"none"}[u.transition]},v={opacity:1,transform:"none"};return I=r.animate(i?[v,x]:[x,v],{duration:u.duration,easing:i?"cubic-bezier(.333,0,.666,.333)":"cubic-bezier(.333,1,.666,1)",fill:"both"}),I}function ce(i=!1){if(!k&&!i)return;m&&k&&(p.readyAt=J()+e().d.cool),k=null,c("spoken").textContent="";let u=i?null:re(!0);u?u.onfinish=()=>{!k&&u===I&&(o.hidden=!0,I.cancel(),I=null)}:(I&&I.cancel(),I=null,o.hidden=!0),o.contains(document.activeElement)&&n.focus({preventScroll:!0})}function ue(i){let u=k;!u||u.done||(u.done=!0,u.next=J()+(i?.instant?0:.14),a.textContent=u.text,c("skip").hidden=!0,l.hidden=!1,l.style.visibility="",l.inert=!1,l.replaceChildren(...u.options.map((x,v)=>{let w=document.createElement("button");return w.className="reply",w.dir="auto",w.textContent=x.text||"Write a reply",w.dataset.to=String(x.to),w.onclick=()=>{if(k!==u||J()<u.next)return;if(m&&Ie(p.npc,p.player)>e().d.radius+1){ce(!0);return}let W=document.activeElement===w&&w.matches(":focus-visible");x.to?q(x.to,!0):ce(),W&&k&&(c("skip").hidden?l.firstElementChild:c("skip"))?.focus({preventScroll:!0})},w})),i?.type==="click"&&document.activeElement===c("skip")&&l.firstElementChild?.focus({preventScroll:!0}),A((e().d.speaker||"NPC")+". "+u.text))}function q(i,u=!0,x=!1){let{d:v}=e(),w=v.lines.find(O=>O.id===i);if(!w)return ce(!0);x&&E.clear(),E.add(i);let W=w.text||"Write a line for your NPC.",H=_t(W),z=[];H.forEach((O,U)=>{(v.reveal==="type"||/\s/u.test(O))&&z.push(U+1)}),z.at(-1)!==H.length&&z.push(H.length),k={id:i,text:W,start:J(),n:w,options:$t(w,E),done:!1,pieces:H,step:z,shown:-1},o.hidden=!1,s.hidden=!0,o.dataset.line=i,l.hidden=!1,l.style.visibility="hidden",l.inert=!0,l.replaceChildren(...k.options.map(O=>{let U=document.createElement("span");return U.className="reply",U.dir="auto",U.textContent=O.text||"Write a reply",U})),c("skip").hidden=!1,c("speech").scrollTop=0,a.textContent="",a.style.transform="none",a.style.color=w.fx==="accent"?v.colors.accent:v.colors.ink,c("name").textContent=v.speaker||"NPC",u?re():I&&(I.cancel(),I=null),!u||f()||v.reveal==="instant"?ue({instant:!u}):ve(J())}function ve(i){let u=k;if(!u)return;let{d:x}=e(),v=i-u.start;if(!u.done){let H=Math.floor(v*x.rate/(x.reveal==="word"?5:1));if(H>=u.step.length||f())ue();else if(u.shown!==H){let z=H>0?u.step[H-1]:0,O=document.createElement("span");O.style.visibility="hidden",O.setAttribute("aria-hidden","true"),O.textContent=u.pieces.slice(z).join(""),a.replaceChildren(u.pieces.slice(0,z).join(""),O),u.shown=H}}let w=x.amount,W=f()?"plain":u.n.fx;a.style.transform=W==="float"?"translateY("+Math.sin(v*5)*w+"px)":W==="shake"?"translate("+Math.sin(v*30)*w*.6+"px,"+Math.cos(v*23)*w*.35+"px)":"none",a.style.color=W==="pulse"?"color-mix(in srgb, "+x.colors.accent+" "+(1-Math.cos(v*4))*50+"%, "+x.colors.ink+")":u.n.fx==="accent"?x.colors.accent:x.colors.ink}function fe(){let{d:i}=e();m&&(k||J()<p.readyAt||Ie(p.npc,p.player)>i.radius)||(p.autoArmed=!1,q(i.start,!0,!0))}function ye(i,u,x){let{d:v}=e(),w=p.player,W=p.npc,H=Number(Y.has("right"))-Number(Y.has("left")),z=Number(Y.has("down"))-Number(Y.has("up"));if(H||z){d=null;for(let xe of _.values())xe.used=!0}d?.approach&&v.follow&&Ie(W,w)<=Math.min(v.radius-.5,Math.max(4,v.gap+.14))&&(d=null),d?.leaving&&Ie(W,w)>Math.max(v.follow?v.detect:0,v.radius)+2&&(d=null),d&&(H=d.x-w.x,z=d.z-w.z);let O=Math.hypot(H,z);if(w.walk=O>.001,w.walk){let xe=d?Math.min(i*16,O):i*16;w.x+=H/O*xe,w.z+=z/O*xe,p.facing=Math.atan2(-H,-z),d&&xe===O&&(d=null)}en(W,[w],v,i);let U=Ie(W,w);p.inside=U<=v.radius,U>v.radius+1&&(k&&ce(!0),p.autoArmed=!0);let be=u>=p.readyAt;if(v.mode==="auto"&&p.inside&&p.autoArmed&&be&&!k&&fe(),!x)return;let Me=U.toFixed(1)+" studs";c("dist").textContent!==Me&&(c("dist").textContent=Me);let We=k?"Talking":be?v.follow?W.status:p.inside&&v.mode!=="auto"?"In range":W.status:"Waiting";c("activity").textContent!==We&&(c("activity").textContent=We);let Xe=p.inside&&!k&&be&&v.mode!=="auto"&&o.hidden;if(Xe){let xe=v.mode==="prompt"?v.key:"";if(s.dataset.key!==xe||s.dataset.action!==v.action||s.dataset.name!==v.speaker){if(s.replaceChildren(),xe){let qt=document.createElement("kbd");qt.textContent=xe,s.append(qt)}let Je=document.createElement("span");Je.textContent=v.action||"Talk";let ht=document.createElement("small");ht.textContent=v.speaker||"NPC",Je.append(ht),s.append(Je),s.dataset.key=xe,s.dataset.action=v.action,s.dataset.name=v.speaker}}s.hidden=!Xe,c("playerTag").hidden=!!k,c("npcTag").hidden=!!k||Xe;let nt=c("controlHint"),ot=k?"":be?p.inside?v.mode==="auto"&&!p.autoArmed?"Walk away to talk again":"":"Move "+Math.ceil(U-v.radius)+" studs closer":"Ready in "+Math.ceil(p.readyAt-u)+"s";nt.textContent!==ot&&(nt.textContent=ot),nt.hidden=!ot}function te(i){let u=p.npc,x=p.player,[v,w]=S.point(u.x,u.z,6.5),[W,H]=S.point(x.x,x.z,6.45),z=(U,be,Me)=>{U.style.left=be+"px",U.style.top=Me+"px"};if(z(c("npcTag"),v,w),z(c("playerTag"),W,H),(v<0||v>i.w||w<0||w>i.h)&&!k?(c("npcTag").hidden=!1,c("npcTag").textContent=(v<12?"← ":v>i.w-12?"→ ":w<12?"↑ ":"↓ ")+(e().d.speaker||"NPC"),z(c("npcTag"),Ee(v,76,i.w-76),Ee(w,80,i.h-8))):c("npcTag").textContent!==(e().d.speaker||"NPC")&&(c("npcTag").textContent=e().d.speaker||"NPC"),!s.hidden&&e().d.mode==="prompt"){let U=s.offsetWidth/2;z(s,Ee(v,U+4,i.w-U-4),Ee(w-6,104,i.h-60))}else s.style.left&&(s.style.left="",s.style.top="");if(!o.hidden&&e().d.layout==="overhead"){let U=o.offsetWidth/2,be=o.offsetHeight,Me=i.bubble&&w>=be+55&&v>U+5&&v<i.w-U-5;o.classList.toggle("fallback",!Me),Me?z(o,v,w-be-3):(o.style.left="",o.style.top="")}else o.style.left="",o.style.top="",o.classList.remove("fallback")}function $(i){if(requestAnimationFrame($),document.hidden||!L||document.querySelector("dialog[open]")){R=0;return}if(R&&i-R<(S.software?39:1e3/55))return;let u=R?Math.min((i-R)/1e3,.25):.016;R=i;let x=i/1e3;if(m){let z=u;for(;z>1e-5;){let O=Math.min(.016666666666666666,z);z-=O,ye(O,x,z<=1e-5)}}ve(x);let{d:v,editPose:w}=e(),W=o.hidden?0:o.offsetHeight,H=S.render({playing:m,d:v,world:p,dt:u,yaw:D,gray:C,ranges:y,calm:f(),dialog:!o.hidden,talking:k&&!k.done,cardH:W,editPose:m?null:w,trackPoint:T});H&&m&&te(H)}function me(i=!0){let{d:u,id:x}=e();V(),le(),!m&&i&&q(x,!1,!0),m&&i&&k&&q(u.lines.some(v=>v.id===k.id)?k.id:u.start,!1,!1)}function ae(){Y.clear(),_.clear(),d=null,P=null;for(let i of document.querySelectorAll("[data-dir]"))i.classList.remove("pressed")}function K(){ce(!0),ae(),p=zt(e().d),c("noRig").hidden=!0}function ne(){n.focus({preventScroll:!0});let i=c("live").getBoundingClientRect();(i.top<0||i.bottom>innerHeight)&&c("live").scrollIntoView({block:"start",behavior:f()?"instant":"smooth"})}function Q(i,u=!0){ce(!0),ae(),m=i,n.dataset.play=String(i),c("live").dataset.play=String(i),M(c("closeUp"),!i),M(c("play"),i),c("hud").hidden=c("walkTools").hidden=!i,s.hidden=c("playerTag").hidden=c("npcTag").hidden=c("controlHint").hidden=!0,c("replay").querySelector("span").textContent=i?"Restart":"Replay",c("replay").title=i?"Reset both characters":"Replay the opening line",c("replay").setAttribute("aria-label",i?"Restart play test":"Replay dialogue"),n.setAttribute("aria-label",i?"3D play test. Walk with WASD or arrow keys.":"3D character preview. Turn with left and right arrows."),o.classList.remove("fallback"),o.style.left=o.style.top="",K(),me(),u&&ne()}let oe={w:"up",s:"down",a:"left",d:"right",arrowleft:"left",arrowright:"right",arrowup:"up",arrowdown:"down"},_=new Map;for(let i of document.querySelectorAll("[data-dir]")){let u=i.dataset.dir,x=()=>{let w=p.player;d={x:w.x+(u==="right"?1:u==="left"?-1:0),z:w.z+(u==="down"?1:u==="up"?-1:0)}};i.addEventListener("pointerdown",w=>{w.button||!m||(w.preventDefault(),i.setPointerCapture(w.pointerId),_.set(w.pointerId,{dir:u,used:!1}),i.classList.add("pressed"),Y.add(u),d=null)});let v=w=>{let W=_.get(w.pointerId);Y.delete(u),i.classList.remove("pressed"),_.delete(w.pointerId),m&&W&&!W.used&&["mouseup","pointerup"].includes(w.type)&&x()};for(let w of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(w,v);i.addEventListener("mousedown",w=>{w.button||_.size||Y.has(u)||!m||(_.set(void 0,{dir:u,used:!1}),Y.add(u),i.classList.add("pressed"),d=null,window.addEventListener("mouseup",v,{once:!0}))}),i.onclick=w=>{!w.detail&&m&&x()}}window.addEventListener("keydown",i=>{if(i.ctrlKey||i.metaKey||i.altKey||i.target.closest("input,textarea,select,dialog,[contenteditable]")||c("modal").open)return;let u=i.key.toLowerCase(),x=oe[u];if(L){if(u==="escape"&&g){Oe(!1);return}if(!m&&i.target===n&&(u==="arrowleft"||u==="arrowright")){D+=u==="arrowleft"?-.18:.18,i.preventDefault();return}if(m&&x){i.preventDefault(),Y.add(x),d=null;return}if(!i.repeat){if(m&&!s.hidden&&e().d.mode==="prompt"&&u===e().d.key.toLowerCase()){i.preventDefault(),fe();return}(m||n.contains(i.target))&&(k&&u==="escape"?ce():k&&!k.done&&(u===" "||u==="enter")&&i.target.tagName!=="BUTTON"?(i.preventDefault(),ue()):k?.done&&/^[1-4]$/.test(u)&&l.children[Number(u)-1]?.click())}}}),window.addEventListener("keyup",i=>Y.delete(oe[i.key.toLowerCase()])),window.addEventListener("blur",ae),document.addEventListener("visibilitychange",ae),document.addEventListener("focusin",i=>{i.target.closest("input,select,textarea,dialog")&&ae()}),n.addEventListener("pointerdown",i=>{if(!(i.target.closest("button,#dialogue")||i.button!==0))if(m){let u=n.getBoundingClientRect(),x=S.unproject(i.clientX-u.left,i.clientY-u.top);Number.isFinite(x.x)&&Number.isFinite(x.z)&&(d=x)}else P={x:i.clientX,yaw:D},n.setPointerCapture(i.pointerId)}),n.addEventListener("pointermove",i=>{if(m)return;if(P){D=P.yaw+(i.clientX-P.x)*.014;return}let u=n.getBoundingClientRect();T={yaw:((i.clientX-u.left)/u.width-.5)*2.5,pitch:(.32-(i.clientY-u.top)/u.height)*1.5,len:5}});for(let i of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(i,()=>{P=null});n.addEventListener("pointerleave",()=>{T=null});function Oe(i){g=i;let u=c("expand");M(u,i),u.title=i?"Exit expanded view":"Expand preview",u.setAttribute("aria-label",u.title),u.innerHTML=GRUG.icon(i?"cross":"expand");for(let x of document.querySelectorAll(".top,.heading,#editor,.fileBar"))x.inert=i;document.body.classList.toggle("expanded",i),i?n.focus():u.focus({preventScroll:!0})}return c("expand").onclick=()=>Oe(!g),c("play").onclick=()=>Q(!0),c("closeUp").onclick=()=>Q(!1),c("see").onclick=()=>Q(!1),c("test").onclick=()=>Q(!0),c("skip").onclick=ue,c("end").onclick=()=>ce(),c("start").onclick=fe,c("replay").onclick=()=>{m?K():(D=.3,q(e().d.start,!0,!0))},c("appearance").onclick=()=>{C=!C,V()},c("rings").onclick=()=>{y=!y,M(c("rings"),y),le()},c("approach").onclick=()=>{let i=p,u=e().d,x=Math.max(3,Math.min(8,u.radius-2)),v=x*.64;d={x:i.npc.x+v,z:i.npc.z+Math.sqrt(x*x-v*v),approach:!0}},c("retreat").onclick=()=>{let i=p,u=e().d;d={leaving:!0,x:i.player.x,z:Math.max(i.npc.z,i.player.z)+(u.follow?Math.max(u.detect,u.radius)*16/(16-u.speed):u.radius)+4}},Q(!1,!1),requestAnimationFrame($),{refresh:me,stopWalking:ae,mode:Q,show:q,close:ce,get playing(){return m},focusScene:ne,resetWalk:K,replayLine(){m&&Q(!1,!1),q(e().id,!0,!0)},setRig(i){p.npc.capable=i,c("noRig").hidden=i},get rig(){return p.npc.capable}}}function yn(e){return'<section id="practice" class="tree" aria-label="Practice moving a part in Explorer"><div class="treeHeader split"><span>Explorer practice</span><button id="tryAgain" class="textLink" hidden>'+ee("rotate")+'Reset</button></div><div class="treeRow" style="--depth:0">'+ee("globe")+'<b>Workspace</b></div><div class="treeRow" style="--depth:1">'+ee("box")+'<b>DialogueNPC</b><small>Gray demo</small></div><div id="practiceFrom"><button id="movePart" class="treeRow chosen" style="--depth:2" aria-pressed="false" title="Pick up the invisible dialogue part">'+ee("cube")+"<b>GrugDialogue</b><small>Invisible Part</small>"+ee("hand")+'</button></div><div id="practiceTo"><button class="treeRow" id="dropModel" style="--depth:1" aria-label="Move only the dialogue part into YourNPC">'+ee("box")+'<b>YourNPC</b><small>Drop on this model</small></button><div class="treeRow" style="--depth:2">'+ee("person")+'<b>Humanoid</b></div><div class="treeRow" style="--depth:2">'+ee("cube")+"<b>HumanoidRootPart</b><small>"+(e?"Unanchored":"Body can stay anchored")+'</small></div><div class="treeRow" style="--depth:2">'+ee("person_body")+'<b>Head, body &amp; joints</b></div></div><p id="practiceHint" role="status">Try it here. Drag the green part onto YourNPC, or tap each one in order.</p></section>'}function bn(){let e=d=>document.getElementById(d),t=e("practice");if(!t)return;let n=e("movePart"),o=e("dropModel"),r=e("practiceFrom"),a=e("practiceTo"),l=e("practiceHint"),s=e("tryAgain"),b=l.textContent,f=null,S=!1,p=!1;function m(d){p=d,n.setAttribute("aria-pressed",String(d)),t.classList.toggle("selected",d),l.textContent=d?"Now choose YourNPC. The part carries both scripts and your settings.":b}function C(d){S!==d&&(S=d,m(!1),(d?a:r).append(n),n.disabled=o.disabled=d,n.querySelector("small").textContent=d?"Under YourNPC":"Invisible Part",o.querySelector("small").textContent=d?"Model":"Drop on this model",s.hidden=!d,t.classList.toggle("complete",d),l.textContent=d?"Right spot! In Studio, repeat this move with Play stopped. Then press Play to link the part.":b,(d?s:n).focus({preventScroll:!0}))}n.addEventListener("click",()=>{S||m(!p)}),o.onclick=()=>{p?C(!0):(m(!0),n.focus({preventScroll:!0}))},s.onclick=()=>C(!1);function y(d){let T=o.getBoundingClientRect();return d.clientX>=T.left-4&&d.clientX<=T.right+4&&d.clientY>=T.top-5&&d.clientY<=T.bottom+5}n.onpointerdown=d=>{d.button||f||S||(f={x:d.clientX,y:d.clientY,id:d.pointerId},n.setPointerCapture(d.pointerId))},n.onpointermove=d=>{if(!f||d.pointerId!==f.id)return;let T=d.clientX-f.x,D=d.clientY-f.y;!f.started&&Math.hypot(T,D)<4||(f.started=!0,p||m(!0),n.classList.add("lifted"),n.style.transform="translate("+T+"px,"+(D-16)+"px) rotate(-2deg)",o.classList.toggle("over",y(d)))};function g(d){if(!f||f.id!==d.pointerId)return;let T=f.started;f=null,n.classList.remove("lifted"),n.style.transform="",o.classList.remove("over"),T&&((d.type==="pointerup"||d.type==="mouseup")&&y(d)?C(!0):m(!1))}for(let d of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(d,g);n.onmousedown=d=>{f||S||d.button||(f={x:d.clientX,y:d.clientY,id:void 0})},t.addEventListener("mousemove",d=>{f&&f.id===void 0&&n.onpointermove(d)}),t.addEventListener("mouseup",g),t.addEventListener("mouseleave",d=>{f&&f.id===void 0&&g(d)})}function wn(e,t,n,o){let r=c("modal"),a=c("modalBody"),l,s=(y,g,d="g-btn")=>'<button class="'+d+'" data-guide="'+y+'">'+g+"</button>";function b(){r.close(),l?.focus?.({preventScroll:!0})}function f(y,g){t.stopWalking(),c("modalTitle").textContent=y,a.innerHTML=g,r.open||(l=document.activeElement,r.showModal()),r.scrollTop=0,a.scrollTop=0}c("dismiss").onclick=b,r.addEventListener("click",y=>{if(y.target!==r)return;let g=r.getBoundingClientRect();(y.clientX<g.left||y.clientX>g.right||y.clientY<g.top||y.clientY>g.bottom)&&b()});function S(y,g,d,T){f(y,"<p>"+Le(g)+'</p><div class="modalActions row">'+s("close","Cancel","g-btn g-btn--ghost")+s("yes",Le(d),"g-btn g-btn--ink")+"</div>"),a.querySelector("[data-guide=yes]").onclick=()=>{b(),T()}}function p(y="demo",g=""){let d=e().d,T={prompt:"Press "+d.key+", use gamepad X or tap the prompt.",manual:"Click or tap the talk button.",auto:"Walk into range. Step outside before starting again."}[d.mode],D=g?'<div class="notice row">'+ee("checkmark")+"<span><b>"+g+"</b> · Check your downloads.</span></div>":"",P='<div class="g-seg guideNav" role="group" aria-label="Setup choices">'+[["demo","Gray NPC"],["rig","My NPC"],["help","Troubleshoot"]].map(([E,R])=>'<button data-guide="'+E+'" aria-pressed="'+(y===E)+'">'+R+"</button>").join("")+"</div>",k="";y==="demo"?k='<h3>Use the gray NPC</h3><ol class="steps"><li><b>Import the file.</b> In Roblox Studio, stop Play and open Explorer. Right-click <b>Workspace</b> and choose <b>Insert → Import Roblox Model</b>. Some versions call it <b>Insert from File</b>. Pick <b>DialogueNPC.rbxmx</b>.</li><li><b>Place the whole model.</b> Move <b>DialogueNPC</b> onto a flat baseplate near your spawn. The three outfits are browser examples. The Studio rig is gray.</li><li><b>Press Play.</b> Walk within <b>'+d.radius+" studs</b>. "+T+' Use Skip for the full line. Move away or tap × to close.</li></ol><p class="note">'+(d.follow?"Follow is on. The demo root comes unanchored and the server controls movement.":"This demo stays put. Only its root is anchored.")+' Both scripts stay inside the invisible part. No extra installer or script placement is needed.</p><details class="rigGuide"><summary>See the Explorer layout</summary>'+Nt(d.follow,!1,!0)+'</details><div class="modalActions row">'+s("rig","Use my own NPC","g-btn g-btn--ghost")+s(g?"close":"full",g?"Got it":"Export NPC","g-btn g-btn--brand")+"</div>":y==="rig"?k="<h3>Move one part into your NPC</h3><p>Stop Play. In Explorer, expand <b>DialogueNPC</b>. Drag just <b>GrugDialogue</b> onto your NPC’s <b>Model</b> name. Keep its children inside.</p>"+yn(d.follow)+'<p class="small">Have the part-only file? Right-click your NPC model. Choose <b>Insert → Import Roblox Model</b> and open <b>GrugDialogue.rbxmx</b>. Use one part per NPC.</p><h4>Let the script attach it</h4><p>Leave the part anchored while editing. On Play, it unanchors itself, moves above the head and welds to the root. No manual weld is needed. It never anchors your rig.</p><h4>For a following NPC</h4><p>Use a complete, living rig with a <b>Humanoid</b>, an unanchored <b>HumanoidRootPart</b>, working joints and a walkable floor. Switch on Follow before export. Remove competing movement scripts from a test copy.</p><h4>Head tracking and idle poses</h4><p>In the NPC tab, turn on <b>Head follows player</b>, then set the distance and turn limits. Choose an idle loop and use <b>Edit poses</b> for a custom sequence. These are local joint offsets. They leave your Animator’s tracks playing and need no AnimationId. Reduce motion turns these effects off.</p><p>Use standard R6 or R15 <b>Motor6D</b> joints, or compatible kinematic <b>AnimationConstraint</b> joints. For tracking, Neck links Torso or UpperTorso to Head. R15 setups vary. Check your own rig in Play.</p><h4>For a stationary prop</h4><p>Turn off Follow, head tracking and idle poses. In Workspace, select GrugDialogue and use Move to put it one stud above the prop. Its talk point is three studs below the part.</p><div class="modalActions row">'+s("help","Check my rig","g-btn g-btn--ghost")+s(g?"close":"part",g?"Got it":"Export part only","g-btn g-btn--brand")+"</div>":k='<h3>Check your setup</h3><p>In Play, open <b>GrugDialogue → RigStatus → Value</b> in Properties. Studio also shows a nearby setup hint for incompatible rigs.</p><h4>No talk button</h4><p>Use <b>Play</b> with a test player. Check the distance and selected trigger. Automatic starts on entry. Walk out, then back in. Keep both scripts under GrugDialogue in Workspace.</p><h4>Dialogue works but the NPC stays put</h4><p>Move the part beside Humanoid and HumanoidRootPart. Missing either leaves it stationary. Check for anchored body parts, a weld to the ground or a blocked path. For a new rig, use Studio’s Rig Builder.</p><h4>Head tracking or idle doesn’t move</h4><p>Check for a Neck joint from Torso or UpperTorso to Head. Use Motor6D or a compatible kinematic AnimationConstraint with both attachments. Missing or unsupported joints skip that motion. Idle fades while walking. Reduced motion disables the effects. These are procedural poses without an animation ID.</p><h4>Make changes</h4><p>Open the original .rbxmx in this maker. Export again and replace just the old part while stopped. If switching the gray demo to Follow, replace the whole demo so its root can move.</p><p class="small">These are prewritten conversations. They do not grant rewards, send chat or save player progress. Review your text and test in a private place before release.</p>',f("Studio setup",D+P+k),y==="rig"&&bn()}function m(){let y=JSON.parse(c("notices").textContent);f("Credits & licenses",'<p><b>Dialogue Maker by Grug Digital.</b> Mira, Ben and Cleo use Grug’s General 1 Classic R6 models. Character artwork and textures stay in this app. The gray rig uses native parts and Grug’s original R6 joint frames.</p><h3>Colors from Lospec</h3><ul class="creditList">'+ft.map(g=>'<li><a href="'+g.url+'" target="_blank" rel="noopener noreferrer">'+g.name+"</a> by "+g.author+"</li>").join("")+"</ul><h3>Animation and fonts</h3><p>Original poses use joint offsets. Browser movement and the gray rig’s walk use Grug’s R6 adaptation of Quaternius Universal Animation Library clips, CC0. Browser fonts are local previews. The export uses Roblox’s built-in fonts and may wrap text differently.</p><p>Grug Digital v3, Three.js and fflate are bundled. No requests are made to external services. Credit links open only if selected.</p><details><summary>Software, character and font notices</summary><pre>"+Le(Object.entries(y).map(([g,d])=>g+`
`+d).join(`

`))+"</pre></details>")}function C(){f("Starter stories",'<p>Choose a conversation to replace the current lines and speaker. Your style and behavior settings stay the same. You can undo this change.</p><div class="storyChoices">'+we.map((y,g)=>'<button data-guide="story'+g+'" class="row"><img alt="" src="'+c("roster").children[g].querySelector("img").src+'"><span><b>'+["Moon Café","Comet Run","First ollie"][g]+"</b><small>"+y.name+" · "+y.role+"</small></span>"+ee("arrow_right")+"</button>").join("")+"</div>")}return a.addEventListener("click",y=>{let g=y.target.closest("[data-guide]")?.dataset.guide;if(g){if(g==="close")return b();if(g==="full"||g==="part"){b(),n(g==="part");return}if(g.startsWith("story")){b(),o(+g[5]);return}["demo","rig","help"].includes(g)&&p(g)}}),{studio:p,credits:m,stories:C,confirm:S}}var kn={times:[0,.06665,.1333,.19995,.2666,.33325,.3999,.46655,.5332,.59985,.6665,.73315,.7998,.86645,.9331,.99975,1.0664,1.13305,1.1997,1.26635,1.333],joints:[["RootJoint",[[.01504,-.11076,-.15301,-.0725,.025,.0112,.997],[-.00893,-.12363,-.15946,-.0753,.0266,.012,.9967],[-.02985,-.11311,-.16828,-.0802,.0245,.011,.9964],[-.04628,-.08659,-.17502,-.085,.0197,.0085,.9962],[-.06035,-.05329,-.17678,-.0873,.0137,.005,.9961],[-.06943,-.02476,-.17215,-.0859,.0072,.0011,.9963],[-.07427,-.01146,-.16344,-.082,3e-4,-.0029,.9966],[-.07204,-.021,-.15485,-.0772,-.0065,-.0065,.997],[-.06217,-.04884,-.14835,-.073,-.0129,-.0095,.9972],[-.04663,-.08237,-.14816,-.071,-.0186,-.0119,.9972],[-.02656,-.11082,-.15254,-.0723,-.023,-.0136,.997],[-.00459,-.12396,-.16076,-.076,-.0257,-.0143,.9967],[.01767,-.11344,-.16929,-.0808,-.0258,-.0138,.9963],[.03655,-.08673,-.1748,-.085,-.0226,-.0119,.9961],[.05251,-.05329,-.176,-.087,-.0171,-.0088,.996],[.06168,-.02481,-.17205,-.0859,-.01,-.005,.9962],[.06512,-.01158,-.16424,-.0824,-.002,-9e-4,.9966],[.06205,-.02122,-.15668,-.0781,.0062,.003,.9969],[.05117,-.04912,-.15199,-.0743,.0139,.0064,.9971],[.0347,-.08265,-.151,-.0724,.0204,.0092,.9971],[.01504,-.11076,-.15301,-.0725,.025,.0112,.997]]],["Neck",[[-0,0,-0,-.0442,-.0067,-.0091,.999],[-0,0,-0,-.0453,-.009,-.0097,.9989],[-0,0,-0,-.0484,-.0091,-.0086,.9987],[-0,0,-0,-.0503,-.0077,-.0058,.9987],[-0,0,-0,-.049,-.0061,-.0019,.9988],[-0,0,-0,-.0488,-.0046,.0025,.9988],[-0,0,-0,-.0499,-.0029,.0069,.9987],[-0,0,-0,-.0513,-.001,.0107,.9986],[-0,0,-0,-.0518,.001,.0135,.9986],[-0,0,-0,-.0503,.0031,.0153,.9986],[-0,0,-0,-.0461,.005,.0163,.9988],[-0,0,-0,-.0408,.0064,.0164,.999],[-0,0,-0,-.0376,.0068,.0152,.9992],[-0,0,-0,-.0442,.0063,.0131,.9989],[-0,0,-0,-.0552,.0055,.0102,.9984],[-0,0,-0,-.0627,.0044,.0072,.998],[-0,0,-0,-.0629,.0033,.0024,.998],[-0,0,-0,-.0593,.0018,-.0024,.9982],[-0,0,-0,-.0537,-6e-4,-.0054,.9985],[-0,0,-0,-.0476,-.0034,-.0079,.9988],[-0,0,-0,-.0442,-.0067,-.0091,.999]]],["Right Shoulder",[[.07659,-.0354,-.22754,.3352,-.0358,.1184,.934],[.07442,-.02556,-.23547,.35,-.0376,.1147,.9289],[.07308,-.03318,-.22372,.3306,-.0358,.1133,.9363],[.07032,-.05146,-.19234,.2806,-.0307,.1108,.9529],[.0667,-.06833,-.15303,.2218,-.0238,.1073,.9689],[.06291,-.07831,-.11689,.1719,-.0161,.1033,.9796],[.05915,-.08266,-.08655,.1334,-.0081,.0989,.9861],[.05565,-.08347,-.06208,.105,-2e-4,.0944,.99],[.05271,-.08256,-.04287,.0844,.007,.0903,.9923],[.05065,-.08136,-.02797,.0692,.0131,.0872,.9937],[.04976,-.0809,-.01698,.0577,.0175,.0857,.9945],[.0504,-.08204,-.01047,.0502,.0198,.0865,.9948],[.0534,-.08602,-.01187,.051,.0191,.091,.9944],[.05876,-.09238,-.02418,.0642,.0149,.0991,.9929],[.06526,-.09844,-.04572,.0886,.0083,.1086,.9901],[.07175,-.10148,-.07457,.1228,4e-4,.1176,.9854],[.07678,-.09886,-.10807,.1641,-.0081,.124,.9786],[.0797,-.08967,-.14307,.2093,-.0166,.127,.9694],[.08018,-.07424,-.17641,.2553,-.0244,.1263,.9583],[.07875,-.05486,-.20521,.2984,-.031,.1228,.946],[.07659,-.0354,-.22754,.3352,-.0358,.1184,.934]]],["Left Shoulder",[[-.0481,-.07852,-.01894,.0648,-.0196,-.0833,.9942],[-.04893,-.07993,-.01364,.0575,-.0208,-.0844,.9946],[-.05221,-.08415,-.01802,.0597,-.0179,-.0894,.994],[-.05798,-.0905,-.03429,.0766,-.0119,-.0981,.9922],[-.06467,-.09566,-.05924,.1057,-.0047,-.1078,.9885],[-.0711,-.097,-.09019,.1441,.0028,-.1166,.9827],[-.07628,-.09287,-.1241,.1879,.0103,-.1232,.9744],[-.07955,-.08284,-.15793,.2334,.0176,-.1268,.9639],[-.08084,-.06816,-.18864,.2768,.0243,-.1274,.9522],[-.08036,-.05139,-.21346,.3138,.0302,-.1254,.9407],[-.07904,-.03679,-.23033,.3398,.035,-.1222,.9319],[-.07718,-.02868,-.23677,.3494,.0381,-.1185,.9287],[-.07438,-.0328,-.22664,.3318,.0381,-.1144,.9356],[-.06917,-.04658,-.1973,.2853,.0342,-.1081,.9517],[-.06359,-.06106,-.15901,.2284,.0275,-.1019,.9678],[-.05896,-.07079,-.1228,.1791,.0191,-.097,.9789],[-.0552,-.07595,-.09167,.1408,.0098,-.0929,.9856],[-.05227,-.07813,-.06606,.1121,6e-4,-.0894,.9897],[-.04996,-.07847,-.04552,.0912,-.008,-.0863,.9921],[-.04851,-.07828,-.02979,.0757,-.0149,-.0841,.9935],[-.0481,-.07852,-.01894,.0648,-.0196,-.0833,.9942]]],["Right Hip",[[.00108,-.03265,.01227,-.10933,-.02217,-.02083,.99353],[27e-5,-.02995,.01394,-.11229,-.02384,-.01736,.99322],[-28e-5,-.02358,.00655,-.12272,-.0221,-.01173,.99211],[-.00115,-.01236,-.00555,-.13086,-.01826,-.00267,.99131],[-.00313,.00554,-.00832,-.08691,-.01419,.01053,.99608],[-.0056,.02352,24e-5,.00461,-.00929,.02392,.99971],[-.00708,.03379,.01264,.11152,-.00267,.0328,.99318],[-.00674,.03527,.01913,.19654,.00498,.03478,.97986],[-.00537,.03349,.01679,.246,.01252,.03223,.96868],[-.00389,.03177,.00892,.26828,.01916,.028,.9627],[-.00265,.03014,13e-5,.27696,.02422,.02351,.96023],[-.0019,.03055,-.01371,.24477,.02704,.01919,.96908],[-91e-5,.02702,-.02311,.21119,.02714,.01338,.97696],[26e-5,.01973,-.02616,.17591,.02387,.00659,.98416],[.00139,.0098,-.02435,.13872,.01828,-67e-5,.99014],[.0023,-.00141,-.01879,.0994,.01117,-.00789,.99489],[.00278,-.01219,-.01077,.05822,.00322,-.0141,.99821],[.00282,-.02128,-.00201,.01553,-.00479,-.01883,.99966],[.00244,-.02764,.00577,-.02791,-.01215,-.02145,.99933],[.00182,-.03151,.01094,-.07012,-.01814,-.02218,.99715],[.00108,-.03265,.01227,-.10933,-.02217,-.02083,.99353]]],["Left Hip",[[.00141,.02108,-.0059,.27727,-.02604,-.01586,.96037],[66e-5,.02129,-.01766,.24346,-.02793,-.0116,.96942],[-39e-5,.01629,-.02303,.20811,-.0259,-.00545,.9777],[-.00153,.00756,-.02323,.17128,-.0211,.00182,.98508],[-.00256,-.00351,-.02069,.13253,-.01515,.00978,.99109],[-.0033,-.01519,-.0161,.09302,-.0088,.01748,.99549],[-.00368,-.02628,-.00958,.05384,-.00214,.02422,.99825],[-.00361,-.03477,-.00252,.01456,.00439,.02873,.99951],[-.00314,-.03982,.00386,-.02503,.01046,.03046,.99919],[-.00244,-.04203,.00833,-.06439,.0157,.02996,.99735],[-.00168,-.04199,.00949,-.10224,.01953,.02777,.9942],[-.00108,-.04039,.01262,-.10842,.02212,.02546,.99354],[-65e-5,-.03607,.00789,-.12773,.02218,.02125,.99132],[25e-5,-.02524,-48e-5,-.13288,.01986,.01213,.99086],[.00193,-.00822,-.00232,-.08775,.01638,-61e-5,.996],[.00404,.00938,.00457,.00441,.01125,-.01383,.9998],[.0053,.01981,.01449,.11318,.00398,-.02278,.99327],[.00499,.02243,.0179,.19887,-.00471,-.02535,.97966],[.00383,.0225,.01241,.24594,-.01332,-.02364,.96886],[.00255,.02217,.0029,.26761,-.02072,-.02006,.96306],[.00141,.02108,-.0059,.27727,-.02604,-.01586,.96037]]]]};var xn=`-- Grug Digital | Authored NPC dialogue, local to each player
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
local prompt = origin:WaitForChild("Talk")
local function read()
	local d = Http:JSONDecode(config.Value)
	assert(d.version == 1 and type(d.lines)=="table" and #d.lines>=1 and #d.lines<=40)
	local function valid(v,n) return type(v)=="string" and #v>0 and #v<=n end
	assert(valid(d.speaker,120) and valid(d.action,72) and Enum.Font[d.font]~=nil)
	assert(d.mode=="prompt" or d.mode=="auto" or d.mode=="manual")
	assert(d.layout=="panel" or d.layout=="overhead")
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
	local layer=make("ScreenGui",gui,name,{DisplayOrder=44,ResetOnSpawn=false,ZIndexBehavior=Enum.ZIndexBehavior.Sibling})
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
	return (root.Position-origin.WorldPosition).Magnitude
end

local key = "GrugConversation_v1"
local talkKey = "GrugTalkButton_v1"
local current,manual,warning
local readyAt,armed,alive = 0,true,true
local function removeManual()
	if manual then manual:Destroy() manual=nil end
end
local function finish()
	local v=current
	if not v then return end
	current=nil
	if v.bill then v.bill:Destroy() end
	if v.layer then v.layer:Destroy() end
	if v.oldSelection and v.oldSelection:IsDescendantOf(gui) then Gui.SelectedObject=v.oldSelection end
end
local function close(force)
	if not current then return end
	if not current.closed then
		current.closed=true
		current.closedAt=os.clock()
		readyAt=os.clock()+settings.cool
	end
	if force or reduced() or settings.transition=="none" then finish() end
end
local show
local function choose(v,which)
	if current~=v or not allowed.Value or v.closed or not v.revealed or os.clock()<v.allowAt then return end
	if distance()>settings.radius+1 then close(true) return end
	local option=v.options[which]
	if not option then return end
	if option.to==0 then close(false) else show(v,option.to) end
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
		if v.serial==serial then choose(v,index) end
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
local function start()
	if not alive or not allowed.Value or current or os.clock()<readyAt or existing(key) or distance()>settings.radius then return end
	armed=false
	prompt.Enabled=false
	removeManual()
	local v={layer=screen(key),opened=os.clock(),visited={},buttons={},serial=0,oldSelection=Gui.SelectedObject}
	current=v
	local frame=make("CanvasGroup",v.layer,"Dialogue",{
		BackgroundColor3=c.panel,BorderSizePixel=0,AnchorPoint=Vector2.new(.5,1),Size=UDim2.fromOffset(320,180)
	})
	v.frame=frame
	round(frame,settings.corner)
	make("UIStroke",frame,"Outline",{Color=c.outline,Thickness=2,ApplyStrokeMode=Enum.ApplyStrokeMode.Border})
	v.scale=make("UIScale",frame,"Transition",{Scale=1})
	local speaker=label(frame,"Speaker",settings.speaker,false)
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
	skip.Activated:Connect(function() reveal(v) end)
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
	if settings.layout=="overhead" then
		v.bill=billboard("GrugSpeech_v1")
		v.bill.Enabled=false
	end
	show(v,settings.start)
end

local function render(v,now)
	local calm=reduced()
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
	local color=if v.node.fx=="accent" then c.accent else c.ink
	if not calm then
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
	local w=math.min(if v.bill then 380 else 560,math.max(160,viewport.X-28))
	local h=math.min(math.max(112,v.list.AbsoluteContentSize.Y+62),math.max(110,viewport.Y*.68))
	local above=false
	if v.bill then
		local camera=workspace.CurrentCamera
		if camera then
			local p,inView=camera:WorldToViewportPoint(marker.Position)
			above=inView and p.Y>h+60 and p.X>w/2+12 and p.X<camera.ViewportSize.X-w/2-12
		end
		v.bill.Enabled=above
		v.bill.Size=UDim2.fromOffset(w+16,h+14)
	end
	local parent=if above then v.bill else v.layer
	if v.frame.Parent~=parent then v.frame.Parent=parent end
	v.frame.Size=UDim2.fromOffset(w,h)
	v.frame.Position=UDim2.new(.5,0,1,slide-(if above then 6 else 18))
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
prompt.MaxActivationDistance=settings.radius
prompt.Style=Enum.ProximityPromptStyle.Default
prompt.ObjectText=settings.speaker
prompt.ActionText=settings.action
prompt.UIOffset=Vector2.new(0,-48)
prompt.ClickablePrompt=true
prompt.RequiresLineOfSight=false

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
	elseif not current.revealed and (k==Enum.KeyCode.Space or k==Enum.KeyCode.Return) then reveal(current)
	elseif numbers[k] then choose(current,numbers[k]) end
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
	if current then render(current,now) end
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
	prompt.Enabled=available and settings.mode=="prompt"
	if available and settings.mode=="manual" then offer(d) else removeManual() end
	if available and settings.mode=="auto" and armed then start() end
end)

`;var Cn=`-- Procedural pose layer. We change only Transform, never joint anchors, Animator tracks or C0/C1.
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
`;var Sn=`-- Grug Digital | Dialogue Maker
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
	if not ok or type(v) ~= "table" or v.version ~= 1 or type(v.follow) ~= "boolean" then return nil end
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
`;var Pn=`ROBLOX STUDIO DIALOGUE MAKER   /   GRUG DIGITAL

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
      ├─ TalkOrigin > Talk               ├─ TalkOrigin > Talk
      ├─ DialogueUI                      ├─ DialogueUI
      └─ NPCBehavior                     └─ NPCBehavior

USE YOUR OWN NPC
1. With Play stopped, expand DialogueNPC. Select GrugDialogue in Explorer.
   Drag just that Part onto your NPC's Model name in Explorer, beside Humanoid
   and HumanoidRootPart. All its children travel with it. Delete only the leftover
   gray demo if you no longer need it. You can instead import GrugDialogue.rbxmx
   directly under the NPC model. Do not install both copies.
2. A valid rig gets an automatic link one stud above its head on Play. Leave
   GrugDialogue anchored while editing. The script releases and welds only this
   part at runtime. Do not weld it by hand or move either script.
3. For a stationary prop with no rig, put the Part in Workspace and use Move to
   center it about a stud above the head. The talk origin sits three studs below
   the marker. Keep Follow off. An anchored marker never travels with a prop.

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
Reduce motion disables visual offsets and text effects but keeps Follow working.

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

The UI uses a Script with Client run context and a server movement Script.
No separate StarterGui or StarterPlayerScripts installation, Command Bar
paste, external account, remote code or mesh upload is required by this model.
All replies are prewritten and local. No items, currency or progression are
awarded. Review authored content for your experience and test privately first.
`;var Mo=xn.replace("-- @POSE_LAYER",()=>Cn);var Fo=e=>String(e).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&apos;"),Tn=e=>"RBX"+e.toString(16).padStart(32,"0"),Se=(e,t,n)=>"<"+e+' name="'+t+'">'+n+"</"+e+`>
`,kt=(e,t)=>Se("string",e,Fo(t)),Te=(e,t)=>Se("bool",e,!!t),De=(e,t)=>Se("token",e,t),Dn=([e,t,n])=>"<X>"+e+"</X><Y>"+t+"</Y><Z>"+n+"</Z>",Mn=(e,t)=>Se("Vector3",e,Dn(t)),Ut=(e,t)=>Se("Ref",e,Tn(t));function xt(e,t,n=[1,0,0,0,1,0,0,0,1]){return Se("CoordinateFrame",e,Dn(t)+n.map((o,r)=>{let a="R"+Math.floor(r/3)+r%3;return"<"+a+">"+o+"</"+a+">"}).join(""))}var ke=(e,t,n,o="",r="")=>'<Item class="'+t+'" referent="'+Tn(n)+`">
<Properties>
`+kt("Name",e)+o+`</Properties>
`+r+`</Item>
`,An=(e,t,n,o)=>ke(e,"Script",t,De("RunContext",o)+Te("Disabled",!1)+Se("ProtectedString","Source","<![CDATA["+n.replaceAll("]]>","]]]]><![CDATA[>")+"]]>")),wt=(e,t,n)=>ke(e,"StringValue",t,kt("Value",n)),Fn=(e,t,n,o,r,a)=>Te("Anchored",e)+Te("CanCollide",n)+Te("CanTouch",n)+Te("CanQuery",!t)+Te("CastShadow",!t)+Se("float","Transparency",t?1:0)+De("Material",272)+De("shape",1)+De("TopSurface",0)+De("BottomSurface",0)+Se("Color3uint8","Color3uint8",11382189)+Mn("size",o)+xt("CFrame",r,a);function Eo(e){let t=ke("Talk","ProximityPrompt",8,Te("Enabled",!1)+Te("ClickablePrompt",!0)+Te("RequiresLineOfSight",!1)+Se("float","MaxActivationDistance",e.radius)+Se("float","HoldDuration",0)+De("KeyboardKeyCode",e.key.charCodeAt(0)+32)+De("GamepadKeyCode",1e3)+De("Style",0)+kt("ObjectText",e.speaker)+kt("ActionText",e.action)),n=ke("TalkOrigin","Attachment",7,xt("CFrame",[0,-3,0]),t);return ke("GrugDialogue","Part",2,Fn(!0,!0,!1,[1,.5,1],[0,6,-7])+Te("Massless",!0),wt("Settings",3,JSON.stringify(e))+wt("Setup",4,Pn)+wt("RigStatus",5,"Ready to test")+ke("RigRoot","ObjectValue",6)+ke("LookAtRoot","ObjectValue",12)+ke("CanTalk","BoolValue",11,Te("Value",!1))+n+An("DialogueUI",9,Mo,2)+An("NPCBehavior",10,Sn,1))}function En(e,t=!1){let n=Ke(e);if(n)throw Error(n);let o=Eo(e);if(!t){let r=Object.keys(Ne.parts),a=l=>20+r.indexOf(l);for(let[l,s]of Object.entries(Ne.parts)){let b=l==="HumanoidRootPart",[f,S,p]=s.pos,m=Fn(b&&!e.follow,b,l==="Torso"||l==="Head",s.size,[-f,3+S,-7-p],[-1,0,0,0,1,0,0,0,-1]),C=l==="Head"?ke("Mesh","SpecialMesh",32,De("MeshType",0)+Mn("Scale",[1.25,1.25,1.25])):"";for(let[y,g]of Ne.joints.entries()){if(g.p0!==l)continue;let d=g.frame.slice(0,3),T=g.frame.slice(3),D=P=>d.map((k,E)=>k-Ne.parts[P].pos[E]);C+=ke(g.name,"Motor6D",40+y,Ut("Part0",a(g.p0))+Ut("Part1",a(g.p1))+xt("C0",D(g.p0),T)+xt("C1",D(g.p1),T))}o+=ke(l,"Part",a(l),m,C)}o+=ke("Humanoid","Humanoid",30,De("RigType",0)+De("DisplayDistanceType",2)+Se("float","HipHeight",0)+Se("float","WalkSpeed",e.speed)+Te("AutoRotate",!0),ke("Animator","Animator",31)),e.follow&&(o+=wt("GrugDemoWalk",33,JSON.stringify(kn))),o=ke("DialogueNPC","Model",1,Ut("PrimaryPart",a("HumanoidRootPart"))+De("ModelStreamingMode",1),o)}return`<roblox xmlns:xmime="http://www.w3.org/2005/05/xmlmime" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" version="4">
<External>null</External><External>nil</External>
`+o+`</roblox>
`}async function Rn(e){if(!e||e.size>4e5||!e.name.match(/\.(?:rbxmx|json)$/i))throw Error("Choose a .rbxmx or project JSON from this maker, up to 400 KB.");let t=await e.text();if(/\.rbxmx$/i.test(e.name)){if(/<!DOCTYPE|<!ENTITY/i.test(t))throw Error("This file contains an unsupported XML declaration.");let r=new DOMParser().parseFromString(t,"application/xml");if(r.querySelector("parsererror")||r.documentElement.nodeName!=="roblox")throw Error("The model file looks incomplete.");let a=Array.from(r.querySelectorAll('Item[class="StringValue"]')).filter(s=>s.querySelector('Properties > string[name="Name"]')?.textContent==="Settings"),l=a[0]?.parentElement;if(a.length!==1||l?.getAttribute("class")!=="Part"||l.querySelector('Properties > string[name="Name"]')?.textContent!=="GrugDialogue")throw Error("Open the original .rbxmx from this dialogue maker.");t=a[0].querySelector('Properties > string[name="Value"]')?.textContent}let n;try{n=JSON.parse(t)}catch{throw Error("This project has incomplete settings.")}let o=Ke(n,/\.json$/i.test(e.name));if(o)throw Error(o);return n}var h={d:vt(),tab:"lines",id:1,map:!1,showTree:!1,condition:-1,frame:0,poseTools:!1,frozen:!1,get editPose(){return this.tab==="motion"&&this.poseTools&&this.frozen?this.d.poses[this.frame]:null}},et=[],St=[],Vt="",Yt=0,G=vn(()=>h,Ro),Ue=wn(()=>h,G,At,zo),Pt=()=>h.d.lines.find(e=>e.id===h.id),zn=()=>({d:Fe(h.d),id:h.id}),dt=(e,t)=>{c(e).hidden=!t,c(e).textContent=t};function ut(){Vt="",Yt=0}function pe(e=""){let t=performance.now();(!e||e!==Vt||t-Yt>1200)&&(et.push(zn()),et.length>100&&et.shift()),Vt=e,Yt=t,St.length=0,c("undo").disabled=!1,c("redo").disabled=!0,c("fileError").hidden||dt("fileError",""),c("issue").hidden||dt("issue","")}function In(e,t){e&&((t?et:St).push(zn()),h.d=e.d,h.id=e.id,h.condition=-1,h.frame=0,h.frozen=!1,ut(),he(),G.refresh())}function pt(e){ut(),h.tab=e,h.map=!1,h.condition=-1,h.frozen=!1,he()}function he(e){for(let n of document.querySelectorAll("[data-tab]"))n.setAttribute("aria-pressed",String(h.tab===n.dataset.tab));c("undo").disabled=!et.length,c("redo").disabled=!St.length,Pt()||(h.id=h.d.start),c("fields").innerHTML=rn(h,G),h.tab==="style"&&mt(c("v-font"),h.d.font),e&&c(e)?.focus({preventScroll:!0});let t=c("v-noRig");t&&(t.checked=!G.rig)}function Xt(){let e=c("editor").getBoundingClientRect();(e.top<0||e.top>innerHeight*.6)&&c("editor").scrollIntoView({block:"start"})}c("jumpEdit").onclick=()=>{document.querySelector("[data-tab][aria-pressed=true]").focus({preventScroll:!0}),c("editor").scrollIntoView({block:"start"})};function tt(e,t){h.id=e,h.map=!1,h.tab="lines",h.condition=-1,G.playing&&G.mode(!1,!1),he(t),G.refresh()}function Ro(e){h.d.actor!==e&&(pe(),h.d.speaker===we[h.d.actor].name&&(h.d.speaker=we[e].name),h.d.actor=e,he(),G.refresh())}function zo(e){pe(),Object.assign(h.d,{actor:e,speaker:we[e].name,start:1,lines:Fe(Ft[e])}),tt(1)}function Ct(e=null,t=!1){if(h.d.lines.length>=Be)return;pe();let n=Qt(h.d),o=Pt(),r=t?{...Fe(o),id:n}:ge(n,"");e==="next"?o.next=n:typeof e=="number"?o.replies[e].to=n:!t&&o.replies.length===0&&!o.next&&(o.next=n),h.d.lines.push(r),tt(n,"v-speech"),Xt()}function Io(e,t){let[n,o,r]=e.split(":"),a=Pt(),l=h.d,s=Number(o);switch(n){case"newLine":return Ct();case"duplicate":return Ct(null,!0);case"testLine":G.replayLine(),G.focusScene(),he();return;case"playTest":G.mode(!0),he();return;case"credits":return Ue.credits();case"guideRig":return Ue.studio("rig");case"map":h.map=!0,he(),Xt();return;case"back":h.map=!1,he();return;case"edit":tt(s),Xt();return;case"star":pe(),l.start=s,he();return;case"removeLine":l.lines.length>1&&Ue.confirm("Delete line "+a.id+"?","Replies leading here will end the conversation. Conditions using this line will be removed. You can undo this.","Delete line",()=>{pe(),Jt(l,h.id),tt(l.start)});return;case"reply":if(a.replies.length>=it)return;pe(),h.condition=-1,a.replies.push(Z()),he("v-r"+(a.replies.length-1)),G.refresh(),document.activeElement.scrollIntoView({block:"nearest"});return;case"delete":pe(),a.replies.splice(s,1),h.condition=-1;break;case"condition":a.replies[s].when&&h.condition!==s?h.condition=s:h.condition=h.condition===s?-1:s,he("v-when"+s);return;case"palette":pe(),l.colors=Fe($e.find(b=>b.name===o).colors);break;case"set":pe(),l[o]=r,o==="mode"&&G.resetWalk();break;case"poseTools":h.poseTools=!h.poseTools,h.frozen=h.poseTools,h.poseTools&&G.playing&&G.mode(!1,!1);break;case"poseRun":h.frozen=!h.frozen;break;case"pose":h.frame=s,h.frozen=!0,G.playing&&G.mode(!1,!1);break;case"poseAdd":if(l.poses.length>=8)return;pe(),l.idle="custom",l.poses.splice(h.frame+1,0,Fe(l.poses[h.frame])),h.frame++,h.frozen=!0;break;case"poseDelete":if(l.poses.length<=2)return;pe(),l.idle="custom",l.poses.splice(h.frame,1),h.frame=Math.min(h.frame,l.poses.length-1),h.frozen=!0;break;default:return}he(),G.refresh()}function Wt(e,t){let n=c("v-"+e),o=c("out-"+e);n&&(n.value=t),o&&(o.textContent=(e==="rate"&&h.d.reveal==="word"?t/5:t)+n.dataset.unit,n.setAttribute("aria-valuetext",o.textContent))}function Ln(e,t){let n=e.dataset.set;if(!n)return;let o=h.d,r=Pt(),a=e.type,l=["checkbox","select-one"].includes(a);if(l&&!t)return;if(!l&&t&&!n.startsWith("hex-")){ut();return}let s=a==="checkbox"?e.checked:a==="range"?Number(e.value):Et(e.value);if(n==="selectLine"){tt(Number(s));return}if(n==="noRig"){G.setRig(!s);return}if(n==="next"&&s==="-1"){Ct("next");return}if(/^to\d$/.test(n)&&s==="-1"){Ct(+n.at(-1));return}if(n.startsWith("c-")||n.startsWith("hex-")){let f=n.split("-")[1],S="#"+s.trim().toUpperCase().replace(/^#/,"");/^#[\dA-F]{6}$/.test(S)?(o.colors[f]!==S&&(pe(n),o.colors[f]=S),c("hex-"+f).value=S,document.querySelector('[data-set="c-'+f+'"]').value=S,c("contrast").hidden=!yt(o.colors).length,document.querySelectorAll(".theme").forEach(p=>p.setAttribute("aria-pressed","false")),c("paletteSource").textContent="Custom colors",G.refresh()):t&&(e.value=o.colors[f]),t&&ut();return}if(n==="idle"&&s!=="off"&&s!=="custom"&&c("v-idle").querySelector("[value=custom]")){e.value=o.idle,Ue.confirm("Replace these poses?","The selected loop will replace your custom frames. Undo can restore them.","Use loop",()=>{pe(),o.idle=s,o.poses=Fe(Ve[s]),h.frame=0,h.frozen=!1,h.showTree=!0,he(),G.refresh()});return}if(pe(l?"":n),n==="speech"){r.text=s,c("counter").textContent=s.length+"/240";let f=c("v-selectLine").selectedOptions[0];f.textContent=r.id+" · "+(s.trim().slice(0,32)||"New line")}else if(/^r\d$/.test(n))r.replies[+n[1]].text=s;else if(/^to\d$/.test(n))r.replies[+n[2]].to=+s;else if(/^when\d$/.test(n))r.replies[+n[4]].when=+s,h.condition=-1;else if(n==="next")r.next=+s;else if(n==="fx")r.fx=s;else if(Object.hasOwn(qe,n)){o.poses[h.frame][n]=s,o.idle="custom",h.frozen=!0,G.playing&&G.mode(!1,!1);let f=c("v-idle");Array.from(f.options).some(p=>p.value==="custom")||f.add(new Option("My poses","custom")),f.value="custom",document.querySelectorAll(".frame").forEach((p,m)=>p.setAttribute("aria-pressed",String(m===h.frame)));let S=document.querySelector("[data-go=poseRun]");S.innerHTML=GRUG.icon("play")+"Play loop"}else n==="idle"?(o.idle=s,s!=="custom"&&s!=="off"&&(o.poses=Fe(Ve[s])),h.frame=0,h.frozen=!1,h.showTree=o.idle!=="off"):Object.hasOwn(o,n)&&(o[n]=s,(n==="track"||n==="follow")&&(h.showTree=s,h.frozen=!1),n==="follow"&&G.playing&&G.resetWalk());a==="range"&&(n==="detect"&&o.gap+2>o.detect&&(o.gap=o.detect-2,Wt("gap",o.gap)),n==="gap"&&o.gap+2>o.detect&&(o.detect=o.gap+2,Wt("detect",o.detect)),c("limitNote")&&(c("limitNote").hidden=o.gap<o.radius),Wt(n,s)),l&&he("v-"+n);let b=a!=="range"&&!["follow","track","idle","mode"].includes(n);G.refresh(b),n==="fx"&&!G.playing&&G.replayLine()}function At(e){let t=h.d,n=Ke(t);if(n){let r=n.match(/line (\d+)/);if(r)tt(+r[1]);else if(n.includes("name"))pt("lines");else if(n.includes("label")&&(pt("start"),t.mode==="auto"))return t.action="Talk",At(e);dt("issue",n),c("issue").scrollIntoView({block:"nearest"});return}let o=e?"GrugDialogue.rbxmx":"DialogueNPC.rbxmx";GRUG.download(o,En(t,e),"application/octet-stream"),Ue.studio(e?"rig":"demo",o)}c("fields").addEventListener("click",e=>{let t=e.target.closest("[data-go]");t&&!t.disabled&&(ut(),Io(t.dataset.go,t))});c("fields").addEventListener("input",e=>Ln(e.target,!1));c("fields").addEventListener("change",e=>Ln(e.target,!0));c("fields").addEventListener("toggle",e=>{e.target.classList.contains("rigGuide")&&e.target.isConnected&&(h.showTree=e.target.open)},!0);document.querySelectorAll("[data-tab]").forEach(e=>e.onclick=()=>pt(e.dataset.tab));c("undo").onclick=()=>In(et.pop(),!1);c("redo").onclick=()=>In(St.pop(),!0);c("reset").onclick=()=>Ue.confirm("Reset this project?","Start again with the Moon Café story, default appearance and NPC settings. You can undo this.","Reset",()=>{pe(),h.d=vt(),h.id=1,h.frame=0,h.showTree=!1,h.poseTools=!1,pt("lines"),G.mode(!1,!1)});c("setup").onclick=()=>Ue.studio();c("credits").onclick=Ue.credits;c("story").onclick=Ue.stories;c("part").onclick=()=>At(!0);c("export").onclick=()=>At(!1);c("save").onclick=()=>{let e=Ke(h.d,!0);if(e){dt("issue",e),c("issue").scrollIntoView({block:"nearest"});return}GRUG.download("GrugDialogue.json",JSON.stringify(h.d,null,2),"application/json"),GRUG.said(Ke(h.d)?"Draft saved":"Saved",{at:c("save")})};c("open").onclick=()=>c("file").click();c("file").onchange=async e=>{let t=e.target.files[0];if(e.target.value="",!!t)try{let n=await Rn(t);pe(),h.d=n,h.id=n.start,h.frame=0,h.showTree=!1,h.poseTools=!1,pt("lines"),G.mode(!1,!1),GRUG.said("Opened",{at:c("open")})}catch(n){dt("fileError",n.message||"Could not read this project."),c("fileError").scrollIntoView({block:"nearest"})}};for(let e of["closeUp","play","see","test","replay"])c(e).addEventListener("click",()=>{h.tab==="motion"&&he()});document.addEventListener("keydown",e=>{if(c("modal").open||!(e.ctrlKey||e.metaKey)||e.altKey||e.target.closest("input,textarea,select"))return;let t=e.key.toLowerCase();(t==="z"||t==="y")&&(e.preventDefault(),t==="y"||e.shiftKey?c("redo").click():c("undo").click())});he();GRUG.hydrate();
