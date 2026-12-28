var Ct=()=>({enabled:!1,mode:"loop",speed:6,points:[{x:-6,y:0,z:-3,dwell:1},{x:6,y:0,z:-3,dwell:1},{x:6,y:0,z:6,dwell:2},{x:-6,y:0,z:6,dwell:1}]}),pt={x:[-200,200,.5],y:[-64,64,.5],z:[-200,200,.5],dwell:[0,60,.1]},Wn=(e,n,t,o=1)=>Number.isFinite(e)&&e>=n&&e<=t&&Math.abs(Math.round(e/o)*o-e)<1e-8;function Hn(e,n){return e&&typeof e=="object"&&Object.getPrototypeOf(e)===Object.prototype&&Object.keys(e).length===n.length&&n.every(t=>Object.hasOwn(e,t))}function Bn(e){return!!(Hn(e,["enabled","mode","speed","points"])&&typeof e.enabled=="boolean"&&["loop","pingpong","once"].includes(e.mode)&&Wn(e.speed,2,14)&&Array.isArray(e.points)&&e.points.length>=2&&e.points.length<=16&&e.points.every(n=>Hn(n,Object.keys(pt))&&Object.entries(pt).every(([t,o])=>Wn(n[t],...o))))}function dn(){return{index:0,dir:1,waiting:!1,left:0,finished:!1}}var un=(e,n)=>Math.hypot(e.x-n.x,(e.y||0)-(n.y||0),e.z-n.z);function Gn(e,n,t){let o=e.route||(e.route=dn());e.walk=!1,e.speed=n.speed;let a=n.points[o.index],i=un(a,e);if(i>1e-5){let r=Math.min(i,n.speed*t),s=r/i,u=a.x-e.x,c=a.z-e.z;e.x+=u*s,e.z+=c*s,e.y=(e.y||0)+(a.y-(e.y||0))*s,Math.abs(u)+Math.abs(c)>1e-4&&(e.heading=Math.atan2(u,c)),e.status="Patrol · "+(o.index+1)+" of "+n.points.length,e.walk=!0;return}if(o.finished){e.status="Route complete";return}if(o.waiting||(o.left=a.dwell,o.waiting=!0),o.left>1e-5){o.left=Math.max(0,o.left-t),e.status="Wait "+(o.index+1)+" · "+Math.ceil(o.left)+"s";return}if(o.waiting=!1,n.mode==="once"&&o.index===n.points.length-1){o.finished=!0,e.status="Route complete";return}n.mode==="pingpong"&&(o.index===n.points.length-1&&o.dir===1||o.index===0&&o.dir===-1)&&(o.dir=-o.dir),o.index=(o.index+o.dir+n.points.length)%n.points.length,e.status="Patrol · "+(o.index+1)+" of "+n.points.length}function pn(e,n,t,o){if(!e)return;let a=e.getBoundingClientRect(),i=Math.round(a.width),r=Math.round(a.height);if(i<2||r<2)return;let s=Math.min(2,window.devicePixelRatio||1),u=JSON.stringify([i,r,o,t,n.mode,n.points]);if(e.dataset.drawn===u)return;e.dataset.drawn=u,e.width=Math.round(i*s),e.height=Math.round(r*s);let c=e.getContext("2d");c.setTransform(s,0,0,s,0,0);let k=x=>i*(.5+.38*x.x/t),m=x=>r*(.5+.38*x.z/t),y=t*1.3,h=t<=10?2:t<=25?5:t<=45?10:t<=90?20:50;c.lineWidth=1;for(let x=0;x<=y;x+=h)for(let v of[-1,1]){c.strokeStyle=x?"#e0dfdc":"#b6b3ae";let p={x:x*v,z:x*v};c.beginPath(),c.moveTo(k(p),0),c.lineTo(k(p),r),c.moveTo(0,m(p)),c.lineTo(i,m(p)),c.stroke()}c.fillStyle="#5f5b55",c.textAlign="center",c.font="600 11px sans-serif",c.fillText("X+",i-13,r/2-6),c.fillText("Z+",i/2+13,r-6),c.fillText("Start",i/2,r/2-8),c.lineWidth=2,c.setLineDash([4,4]),c.strokeStyle="#5f5b55",c.beginPath(),c.moveTo(i/2,r/2),c.lineTo(k(n.points[0]),m(n.points[0])),c.stroke(),c.beginPath(),c.setLineDash([]),c.strokeStyle="#38701c",c.lineWidth=2.4;for(let[x,v]of n.points.entries())x?c.lineTo(k(v),m(v)):c.moveTo(k(v),m(v));n.mode==="loop"&&c.closePath(),c.stroke()}function Un(e,n,t,o){if(!t)return;let{x:a,y:i,s:r,sz:s,sy:u}=n,c=m=>a+m.x*r,k=m=>i+m.z*s-m.y*u;e.save(),e.beginPath(),e.lineWidth=2,e.strokeStyle="#4b731f",e.setLineDash([7,6]);for(let m of t.points)e.lineTo(c(m),k(m));t.mode==="loop"&&e.closePath(),e.stroke(),e.setLineDash([]),e.font="700 12px sans-serif",e.textAlign="center",e.textBaseline="middle",t.points.forEach((m,y)=>{let h=c(m),x=k(m);m.y&&(e.beginPath(),e.moveTo(h,x),e.lineTo(h,x+m.y*u),e.strokeStyle="#88847e",e.stroke()),e.beginPath(),e.arc(h,x,11,0,Math.PI*2),e.fillStyle=y===o?"#9be338":"white",e.fill(),e.strokeStyle="#46621f",e.lineWidth=1.4,e.stroke(),e.fillStyle="#1f1a17",e.fillText(y+1,h,x+.5)}),e.restore()}var ie=e=>document.getElementById(e),Ut=(e,n,t)=>Math.min(t,Math.max(n,e)),Pt=(e,n)=>(50+38*e/n).toFixed(4)+"%",ht=(e,n)=>{let[t,o,a]=pt[e];return+Ut(Math.round(n/a)*a,t,o).toFixed(1)},fn=e=>Math.max(8,...e.points.flatMap(n=>[Math.abs(n.x),Math.abs(n.z)])),mn=(e,n)=>"Point "+(n+1)+" · "+e.x+", "+e.y+", "+e.z+" · "+e.dwell+" s",Xn=(e,n)=>"Waypoint "+(n+1)+" of "+e.points.length;function qn(e,n){let t=e.d.patrol,o=t.points,a=e.pointIndex=Ut(e.pointIndex||0,0,o.length-1),i='<label class="toggle split"><span><b>Waypoint patrol</b><small>Walk an ordered route and pause to talk.</small></span><input type="checkbox" id="patrolOn" class="g-switch"'+(t.enabled?" checked":"")+"></label>";if(!t.enabled)return i;let r=fn(t),s=o[a],u=[["loop","Loop"],["pingpong","Ping-pong"],["once","Once"]].map(([x,v])=>'<option value="'+x+'"'+(x===t.mode?" selected":"")+">"+v+"</option>").join(""),c=(x,v,p=!1)=>'<button id="'+x+'" type="button" class="g-btn g-btn--sm"'+(p?" disabled":"")+">"+v+"</button>",k=o.map((x,v)=>'<option value="'+v+'"'+(v===a?" selected":"")+">"+mn(x,v)+"</option>").join(""),m=o.map((x,v)=>'<button class="route-dot" data-point="'+v+'" aria-label="Select waypoint '+(v+1)+'" title="'+mn(x,v)+'" aria-pressed="'+(v===a)+'" style="left:'+Pt(x.x,r)+";top:"+Pt(x.z,r)+'">'+(v+1)+"</button>").join(""),y=Object.keys(pt).map(x=>{let v=x==="dwell"?"Wait (s)":x.toUpperCase(),p=pt[x];return'<label class="field"><span>'+v+'</span><input type="number" class="g-input" id="point-'+x+'" aria-label="Point '+(a+1)+" "+v+'" value="'+s[x]+'" step="'+p[2]+'" min="'+p[0]+'" max="'+p[1]+'"></label>'}).join(""),h={once:"Stops at the final point.",loop:"Returns from the final point to the first.",pingpong:"Reverses at each end without repeating the wait."}[t.mode];return i+'<section class="route-editor" id="routeEditor" aria-label="Patrol route"><div class="pair"><label class="field"><span>Route</span><select class="g-input" id="patrolMode">'+u+'</select></label><label class="range"><span class="split"><b>Speed</b><output id="patrolRate" for="patrolSpeed">'+t.speed+' studs/s</output></span><input class="g-range" id="patrolSpeed" aria-label="Patrol speed" type="range" min="2" max="14" step="1" value="'+t.speed+'"></label></div><p class="small">'+h+" "+(e.d.follow?"A nearby player interrupts the route. The NPC returns to the same point when the player leaves.":"Turn on Follow a player to let a nearby player interrupt the route.")+'</p><div class="split"><b>Route map</b><button class="textLink" id="testRoute" type="button">'+(n.playing?"Restart test":"Test route")+'</button></div><div id="routeChart"><canvas id="routeLines" aria-hidden="true"></canvas>'+m+'<span id="routeWalker" hidden aria-hidden="true">NPC</span></div><div class="route-status" id="routeState">Drag a point or enter its position below.</div><label class="field"><span id="pointNumber">'+Xn(t,a)+'</span><select id="routePoint" class="g-input">'+k+'</select></label><div class="route-values">'+y+'</div><div class="row route-actions">'+c("pointUp","Earlier",a===0)+c("pointDown","Later",a===o.length-1)+c("pointAdd","Add point",o.length>=16)+c("pointRemove","Remove",o.length<=2)+'</div><p class="small">Offsets from the starting HumanoidRootPart in world studs. X runs right, Z runs down the map and Y sets height. Set Y to 0 for level ground. Wait is in seconds.</p><details class="route-help"><summary>How to use this in Studio</summary><p>Set 2 to 16 points on reachable ground. Use the number fields for precise positions or overlapping points. X and Z range from −200 to 200, Y from −64 to 64. Use half-stud steps. The wait can be 0 to 60 seconds in tenths.</p><p>The preview connects points directly. Roblox finds a walkable path around obstacles and retries blocked routes. It needs real floors, ramps or stairs for changes in height.</p><p>Import the model into Workspace. With Play stopped, edit the Point values in GrugDialogue / PatrolRoute. Expand a point to edit WaitSeconds. Test in Play and read RigStatus if it stops.</p><button id="resetRoute" class="textLink" type="button">Use starter points</button></details></section>'}var hn;function Kn(e,n,t,o,a){if(hn?.disconnect(),hn=null,!ie("patrolOn"))return;let i=e.d.patrol,r=i.points,s=()=>{n.playing&&n.resetWalk(),n.refresh(!1)},u=(b,A=!0)=>{A&&s(),a(b)};if(ie("patrolOn").onchange=()=>{t(),i.enabled=ie("patrolOn").checked,e.pointIndex=0,e.frozen=!1,u("patrolOn")},!i.enabled)return;let c=e.pointIndex,k=ie("routeChart"),m=ie("routeLines"),y=ie("routePoint"),h=fn(i);k.dataset.extent=h;let x=()=>pn(m,i,h,c);x();let v=new ResizeObserver(()=>{if(!k.isConnected){v.disconnect();return}x()});hn=v,v.observe(k);let p=(b,A=!0)=>{let w=r[b],F=k.querySelector('[data-point="'+b+'"]');F.style.left=Pt(w.x,h),F.style.top=Pt(w.z,h),F.title=y.options[b].textContent=mn(w,b),A&&pn(m,i,h,b)};function g(b,A){!Number.isInteger(b)||b<0||b>=r.length||(e.pointIndex=b,u(A,!1))}ie("patrolMode").onchange=b=>{t(),i.mode=b.target.value,u("patrolMode")},ie("patrolSpeed").oninput=b=>{t("patrolSpeed"),i.speed=+b.target.value,ie("patrolRate").textContent=i.speed+" studs/s"},ie("patrolSpeed").onchange=o,ie("testRoute").onclick=()=>{n.mode(!0),a()},y.onchange=()=>g(+y.value,"routePoint");for(let b of Object.keys(pt)){let A=ie("point-"+b),w=()=>{let F=A.valueAsNumber;if(!Number.isFinite(F)){A.value=r[c][b];return}let T=ht(b,F);if(A.value=T,r[c][b]===T)return;t(),r[c][b]=T;let R=fn(i);R!==h&&(h=R,k.dataset.extent=h,r.forEach((O,H)=>p(H,!1))),p(c),s()};A.onchange=w,A.onkeydown=F=>{F.key==="Enter"&&(F.preventDefault(),A.blur())}}function P(b){c+b<0||c+b>=r.length||(t(),r.splice(c+b,0,r.splice(c,1)[0]),e.pointIndex=c+b,u("routePoint"))}ie("pointUp").onclick=()=>P(-1),ie("pointDown").onclick=()=>P(1),ie("pointAdd").onclick=()=>{if(r.length>=16)return;t();let b=r[c],A=r[c+1]||r[0],w={x:ht("x",(b.x+A.x)/2),y:ht("y",(b.y+A.y)/2),z:ht("z",(b.z+A.z)/2),dwell:1};r.some(F=>F.x===w.x&&F.z===w.z)&&(w.x=ht("x",b.x+(b.x>190?-4:4)),w.z=ht("z",b.z+(b.z>190?-3:3))),r.splice(c+1,0,w),e.pointIndex=c+1,u("routePoint")},ie("pointRemove").onclick=()=>{r.length>2&&(t(),r.splice(c,1),e.pointIndex=Math.min(c,r.length-1),u("routePoint"))},ie("resetRoute").onclick=()=>{t(),i.points=Ct().points,e.pointIndex=0,u("routePoint")};for(let b of k.querySelectorAll("[data-point]")){let A=+b.dataset.point,w;b.onclick=()=>g(A),b.onpointerdown=T=>{if(w||!T.isPrimary||T.button!==0)return;let R=k.getBoundingClientRect();w={x:T.clientX,y:T.clientY,id:T.pointerId,box:R,started:!1,at:{...r[A]}},b.setPointerCapture(T.pointerId)},b.onpointermove=T=>{if(!w||w.id!==T.pointerId)return;let R=T.clientX-w.x,O=T.clientY-w.y;if(!w.started){if(Math.hypot(R,O)<3)return;t(),w.started=!0;for(let H of k.querySelectorAll("[data-point]"))H.setAttribute("aria-pressed",String(H===b))}r[A].x=ht("x",Ut(w.at.x+R*h/(.38*w.box.width),-h,h)),r[A].z=ht("z",Ut(w.at.z+O*h/(.38*w.box.height),-h,h)),y.value=A,ie("pointNumber").textContent=Xn(i,A);for(let H of Object.keys(pt))ie("point-"+H).value=r[A][H];p(A)};let F=T=>{if(!w||w.id!==T.pointerId)return;let R=w.started;w=null,R&&(e.pointIndex=A,u())};b.onpointerup=b.onpointercancel=b.onlostpointercapture=F}}function Zn(e,n,t){let o=ie("routeChart");if(!o)return;let a=ie("routeState"),i=ie("routeWalker"),r=+o.dataset.extent;i.hidden=!n||!e.capable||Math.max(Math.abs(e.x),Math.abs(e.z))>r*1.18,i.hidden||(i.style.left=Pt(e.x,r),i.style.top=Pt(e.z,r));let s=n?(t?"Talking · paused":e.status||"Starting")+" · X "+e.x.toFixed(1)+"  Y "+(e.y||0).toFixed(1)+"  Z "+e.z.toFixed(1):"Drag a point or enter its position below.";a.textContent!==s&&(a.textContent=s)}var Yt={orbit:[-180,180],pitch:[-30,55],distance:[3,38],altitude:[-25,35],panX:[-50,50],fov:[24,84],cutTime:[0,1800,50],xPct:[0,100],yPct:[0,100],wide:[30,100],tall:[20,85],linger:[700,5e3,100]},Zo={shot:["face","two","player","shoulder","custom"],side:["left","right"],anchor:["npc","both","player"],ease:["soft","out","linear"],echo:["off","overhead","panel","top"]},Jo=["film","reverse"],St=()=>({film:!1,shot:"face",side:"right",anchor:"npc",orbit:22,pitch:5,distance:7,altitude:0,panX:0,fov:43,cutTime:550,ease:"soft",xPct:50,yPct:94,wide:84,tall:40,echo:"off",linger:2200,reverse:!1});function Jn(e){if(!e||typeof e!="object"||Array.isArray(e)||Object.getPrototypeOf(e)!==Object.prototype)return!1;let n=Object.keys(St());return Object.keys(e).length===n.length&&n.every(t=>Object.hasOwn(e,t))&&Jo.every(t=>typeof e[t]=="boolean")&&Object.entries(Zo).every(([t,o])=>o.includes(e[t]))&&Object.entries(Yt).every(([t,[o,a,i=1]])=>Number.isInteger(e[t])&&e[t]>=o&&e[t]<=a&&(e[t]-o)%i===0)}function $n(e){return e?.version===1&&!Object.hasOwn(e,"scene")&&["panel","overhead"].includes(e.layout)&&(e={...e,version:2,scene:St()}),e?.version===2&&!Object.hasOwn(e,"patrol")?{...e,version:3,patrol:Ct()}:e}function Xt(e,n,t){return e==="altitude"||e==="panX"?(n/10).toFixed(1)+" studs":e==="linger"||e==="cutTime"?n===0?"Instant":Number((n/1e3).toFixed(2))+" s":e==="rate"&&t===" words/s"?n/5+t:n+t}function Qn(e,n){let t=Math.max(0,Math.min(n,1));return e==="linear"?t:e==="out"?1-(1-t)**3:t*t*(3-2*t)}var gn=(e,n,t)=>Math.max(n,Math.min(t,e));function qt(e,n,t){let o=Math.max(7,Math.min(14,Math.round(Math.min(e,n)*.035))),a=e-o*2,i=n-o*2,r=Math.min(a,Math.max(232,Math.round(a*t.wide/100))),s=Math.min(i,Math.max(126,Math.round(i*t.tall/100))),u=Math.max(0,a-r),c=Math.max(0,i-s);return{w:r,h:s,x:o+u*t.xPct/100,y:o+c*t.yPct/100,margin:o,spanX:u,spanY:c}}function Kt(e,n,t,o,a){let i=.5,r=.5,s=1,u=1;if(t==="custom"){let c=qt(e,n,a),k=c.x/e,m=1-(c.x+c.w)/e,y=c.y/n,h=1-(c.y+c.h)/n;Math.max(k,m)>.38&&Math.max(k,m)>Math.max(y,h)?(u=Math.max(k,m),i=k>m?u*.5:1-u*.5):(s=Math.max(y,h),r=y>h?s*.5:1-s*.5)}else s=1-gn((o+20)/n,.1,.68),r=t==="panel"?s*.5:1-s*.5;return{x:gn(i,.18,.82),y:gn(r,.16,.84),freeH:Math.max(.32,s),freeW:Math.max(.32,u)}}var Zt=[{id:"apollo",name:"Apollo",author:"AdamCYounis",url:"https://lospec.com/palette-list/apollo",colors:["#172038","#253A5E","#3C5E8B","#4F8FBA","#73BED3","#A4DDDB","#19332D","#25562E","#468232","#75A743","#A8CA58","#D0DA91","#4D2B32","#7A4841","#AD7757","#C09473","#D7B594","#E7D5B3","#341C27","#602C2C","#884B2B","#BE772B","#DE9E41","#E8C170","#241527","#411D31","#752438","#A53030","#CF573C","#DA863E","#1E1D39","#402751","#7A367B","#A23E8C","#C65197","#DF84A5","#090A14","#10141F","#151D28","#202E37","#394A50","#577277","#819796","#A8B5B2","#C7CFCC","#EBEDE9"]},{id:"sweetie-16",name:"Sweetie 16",author:"GrafxKid",url:"https://lospec.com/palette-list/sweetie-16",colors:["#1A1C2C","#5D275D","#B13E53","#EF7D57","#FFCD75","#A7F070","#38B764","#257179","#29366F","#3B5DC9","#41A6F6","#73EFF7","#F4F4F4","#94B0C2","#566C86","#333C57"]},{id:"slso8",name:"SLSO8",author:"Luis Miguel Maldonado",url:"https://lospec.com/palette-list/slso8",colors:["#0D2B45","#203C56","#544E68","#8D697A","#D08159","#FFAA5E","#FFD4A3","#FFECD6"]},{id:"na16",name:"NA16",author:"Nauris",url:"https://lospec.com/palette-list/na16",colors:["#8C8FAE","#584563","#3E2137","#9A6348","#D79B7D","#F5EDBA","#C0C741","#647D34","#E4943A","#9D303B","#D26471","#70377F","#7EC4C1","#34859D","#17434B","#1F0E1C"]},{id:"endesga-32",name:"ENDESGA 32",author:"ENDESGA",url:"https://lospec.com/palette-list/endesga-32",colors:["#BE4A2F","#D77643","#EAD4AA","#E4A672","#B86F50","#733E39","#3E2731","#A22633","#E43B44","#F77622","#FEAE34","#FEE761","#63C74D","#3E8948","#265C42","#193C3E","#124E89","#0099DB","#2CE8F5","#FFFFFF","#C0CBDC","#8B9BB4","#5A6988","#3A4466","#262B44","#181425","#FF0044","#68386C","#B55088","#F6757A","#E8B796","#C28569"]}];var Ee=[{id:"03-mira",name:"Mira",role:"Café owner",color:"teal",triangles:9850,clips:["Idle_Loop","Idle_Talking_Loop","Walk_Loop"]},{id:"01-ben",name:"Ben",role:"Arcade host",color:"yellow",triangles:10656,clips:["Idle_Loop","Idle_Talking_Loop","Walk_Loop"]},{id:"02-cleo",name:"Cleo",role:"Skate shop owner",color:"pink",triangles:10738,clips:["Idle_Loop","Idle_Talking_Loop","Walk_Loop"]}];var ge=(e=0,n=0,t=0,o=0,a=0,i=0,r=850)=>({turn:e,nod:n,lean:t,right:o,left:a,lift:i,ms:r}),ft={breathe:[ge(-2,-2,-1,-2,1,0,1450),ge(2,2,1,2,-1,6,1450)],sway:[ge(8,1,-5,10,-12,2,1120),ge(-8,-2,5,-12,10,2,1120)],nod:[ge(0,4,0,0,0,0,430),ge(0,-15,0,4,2,1,510),ge(0,4,0,0,0,2,410),ge(0,-10,0,3,2,1,510),ge(0,4,0,0,0,0,1620)],wave:[ge(0,0,0,0,0,0,600),ge(-9,4,3,132,-5,3,380),ge(4,1,-2,99,1,5,350),ge(-8,4,2,136,-2,3,380),ge(2,2,0,94,0,2,420),ge(0,0,0,0,0,0,1700)],off:[ge(),ge()]},mt={turn:[-45,45],nod:[-35,35],lean:[-12,12],right:[-55,155],left:[-55,155],lift:[-6,12],ms:[200,4e3,10]},_o=()=>ge(0,0,0,0,0,0,850);function _n(e,n){let t=n%e.reduce((o,a)=>o+a.ms,0);for(let o=0;o<e.length;o++){let a=e[o],i=e[(o+1)%e.length];if(t<a.ms){let r=t/a.ms,s=r*r*(3-2*r),u=_o();for(let c of Object.keys(u))u[c]=a[c]+(i[c]-a[c])*s;return{p:u,index:o}}t-=a.ms}return{p:e[0],index:0}}function eo(e,n){let t=Math.PI/180;return!e.track||!n||n.len>e.lookRadius||Math.abs(n.yaw)>t*125?[0,0]:[Math.max(-e.pan*t,Math.min(e.pan*t,n.yaw)),Math.max(-e.tilt*t,Math.min(e.tilt*t,n.pitch))]}var vn={"Builder Sans":{BuilderSans:["Builder Sans","",400],BuilderSansMedium:["Builder Sans Medium","",500],BuilderSansBold:["Builder Sans Bold","",700],BuilderSansExtraBold:["Builder Sans Extra Bold","",800]},"Sans serif":{Arimo:["Arimo","arimo"],ArimoBold:["Arimo Bold","arimo",700],Highway:["Highway","oswald"],JosefinSans:["Josefin Sans","josefin-sans"],Jura:["Jura","jura"],Nunito:["Nunito","nunito"],Oswald:["Oswald","oswald"],Roboto:["Roboto","roboto"],RobotoCondensed:["Roboto Condensed","roboto-condensed"],SourceSans:["Source Sans","source-sans-pro"],SourceSansLight:["Source Sans Light","source-sans-pro",300],SourceSansItalic:["Source Sans Italic","source-sans-pro",400,"italic"],SourceSansSemibold:["Source Sans Semibold","source-sans-pro",600],SourceSansBold:["Source Sans Bold","source-sans-pro",700],TitilliumWeb:["Titillium Web","titillium-web"],Ubuntu:["Ubuntu","ubuntu"]},Serif:{Antique:["Antique","cinzel"],Bodoni:["Bodoni","bodoni-moda"],Fantasy:["Fantasy","balthazar"],Fondamento:["Fondamento","fondamento"],Garamond:["Garamond","eb-garamond"],GrenzeGotisch:["Grenze Gotisch","grenze-gotisch"],Merriweather:["Merriweather","merriweather"]},"Display & handwriting":{AmaticSC:["Amatic SC","amatic-sc"],Bangers:["Bangers","bangers"],Cartoon:["Cartoon","comic-neue"],Creepster:["Creepster","creepster"],DenkOne:["Denk One","denk-one"],FredokaOne:["Fredoka One","fredoka-one"],IndieFlower:["Indie Flower","indie-flower"],Kalam:["Kalam","kalam"],LuckiestGuy:["Luckiest Guy","luckiest-guy"],PatrickHand:["Patrick Hand","patrick-hand"],PermanentMarker:["Permanent Marker","permanent-marker"],SpecialElite:["Special Elite","special-elite"]},"Pixel, tech & mono":{Arcade:["Arcade","press-start-2p"],Code:["Code","inconsolata"],Michroma:["Michroma","michroma"],RobotoMono:["Roboto Mono","roboto-mono"],Sarpanch:["Sarpanch","sarpanch"],SciFi:["Sci Fi","orbitron"]}},yn=new Map(Object.values(vn).flatMap(e=>Object.entries(e)));function Jt(e,n){let[,t,o=400,a="normal"]=yn.get(n);e.style.fontFamily=t?'"Preview-'+t+'", var(--g-font)':"var(--g-font)",e.style.fontWeight=o,e.style.fontStyle=a}var Ze=e=>JSON.parse(JSON.stringify(e)),Lt=["panel","ink","accent","accentInk","choice","choiceInk","outline"],Tt=[["Night","sweetie-16","1A1C2C F4F4F4 FFCD75 1A1C2C 333C57 F4F4F4 566C86"],["Peach","slso8","0D2B45 FFECD6 FFAA5E 0D2B45 203C56 FFECD6 8D697A"],["Frost","apollo","EBEDE9 172038 253A5E EBEDE9 A4DDDB 10141F 394A50"],["Orchid","na16","1F0E1C F5EDBA 7EC4C1 1F0E1C 3E2137 F5EDBA 8C8FAE"],["Moss","endesga-32","FFFFFF 193C3E 265C42 FFFFFF 193C3E FFFFFF 3E8948"]].map(([e,n,t])=>{let o=Zt.find(i=>i.id===n),a=Object.fromEntries(t.split(" ").map((i,r)=>[Lt[r],"#"+i]));if(!Object.values(a).every(i=>o.colors.includes(i)))throw Error("Unknown palette color");return{name:e,palette:o,colors:a}}),bn={radius:[5,32],cool:[.5,12,.5],detect:[8,60],gap:[3,16],speed:[2,14],size:[14,26],corner:[0,26],rate:[8,80],duration:[60,600,10],amount:[1,8],lookRadius:[5,60],pan:[10,80],tilt:[0,35],response:[2,14],power:[10,150,5],tempo:[25,200,5]},ea={idle:[...Object.keys(ft),"custom"],mode:["prompt","manual","auto"],key:["E","F","Q","R"],layout:["panel","top","overhead","custom"],reveal:["type","word","instant"],transition:["slide","pop","fade","none"],font:[...yn.keys()]},ta=["plain","accent","float","shake","pulse"],lt=40,jt=4,Te=(e,n="",t=[],o="plain",a=0)=>({id:e,text:n,replies:t,fx:o,next:a}),ne=(e="",n=0,t=0)=>({text:e,to:n,when:t}),wn=[[Te(1,"Welcome to the Moon Café! Hungry?",[ne("What’s on the menu?",2),ne("I saw a shooting star.",3)]),Te(2,"We’ve got cloud cakes and a midnight cocoa. The secret ingredient? A pinch of stardust.",[ne("One cocoa, please!",4),ne("I’ll look around.",1)]),Te(3,"It landed on our roof! See that ladder by the window?",[ne("Can I climb up?",5),ne("Tell me about the café.",2)],"float"),Te(4,"Here you go. Make a wish before the last spark melts!",[ne("Is that star from the roof?",5,3),ne("Thank you!",0)],"pulse"),Te(5,"Of course. The best view in town is up there. Save me a seat!",[ne("See you upstairs!",0)],"accent")],[Te(1,"The arcade lights are on again! Want to try a game?",[ne("What’s popular?",2),ne("Why were they off?",3)]),Te(2,"Comet Run. My best score is 812. Think you can beat it?",[ne("Watch me!",4),ne("Another time.",0)],"accent"),Te(3,"Someone plugged the dance machine into the popcorn maker. Long story.",[ne("Show me a game.",2),ne("I’ll be back.",0)],"shake"),Te(4,"Third cabinet on the left. Good luck!")],[Te(1,"First day at the skatepark? I can show you around.",[ne("Where do I start?",2),ne("Show me a trick.",3)]),Te(2,"Try the flat path behind the shop. Helmet first!",[],"plain",4),Te(3,"Bend your knees, pop the tail, then level out. That’s an ollie!",[ne("Where can I practice?",2),ne("Got it!",0)],"float"),Te(4,"See you at the ramps!",[ne("One more tip?",3,-3),ne("Thanks, Cleo!",0)],"accent")]];function Qt(e=0){return{version:3,patrol:Ct(),scene:St(),actor:e,speaker:Ee[e].name,start:1,lines:Ze(wn[e]),layout:"panel",font:"BuilderSansMedium",size:19,corner:18,colors:Ze(Tt[0].colors),reveal:"type",rate:32,transition:"slide",duration:210,amount:3,reduced:!1,mode:"prompt",key:"E",action:"Talk",radius:10,cool:1.5,follow:!1,detect:21,gap:6,speed:7,track:!1,lookRadius:18,pan:56,tilt:22,response:7,idle:"breathe",power:100,tempo:100,poses:Ze(ft.breathe)}}var xn=e=>String(e).replace(/[\u0000-\u0008\u000B-\u001F\u007F\uFFFE\uFFFF\uD800-\uDFFF]/gu,"�"),$t=(e,n,t=!0)=>typeof e=="string"&&xn(e)===e&&e.length<=n&&(!t||e.trim()!==""),na=e=>e&&Object.getPrototypeOf(e)===Object.prototype,Nt=(e,n)=>na(e)&&Object.keys(e).length===n.length&&n.every(t=>Object.hasOwn(e,t)),oa=Object.keys(Qt());function gt(e,n=!1){if(!Nt(e,oa)||e.version!==3||!Number.isInteger(e.actor)||!Ee[e.actor])return"Open a dialogue exported by this maker.";if(!Bn(e.patrol))return"Check the route, waypoint positions, speed and waits in the NPC tab.";if(!Jn(e.scene))return"Check your cutscene and dialogue placement settings.";if(!$t(e.speaker,30,!n))return"Give your NPC a name.";if(!$t(e.action,18,!n))return"Give the talk button a label.";if(!["follow","reduced","track"].every(o=>typeof e[o]=="boolean")||!Object.entries(ea).every(([o,a])=>a.includes(e[o])))return"Check the dialogue settings.";if(!Object.entries(bn).every(([o,[a,i,r=1]])=>Number.isFinite(e[o])&&e[o]>=a&&e[o]<=i&&Number.isInteger((e[o]-a)/r))||e.detect<e.gap+2)return"Check the movement and animation ranges.";if(!Array.isArray(e.poses)||e.poses.length<2||e.poses.length>8||!e.poses.every(o=>Nt(o,Object.keys(mt))&&Object.entries(mt).every(([a,[i,r,s=1]])=>Number.isInteger(o[a])&&o[a]>=i&&o[a]<=r&&(o[a]-i)%s===0)))return"Check your idle poses.";if(!Nt(e.colors,Lt)||!Object.values(e.colors).every(o=>typeof o=="string"&&/^#[0-9A-F]{6}$/.test(o)))return"Check the hex colors.";if(!Array.isArray(e.lines)||!e.lines.length||e.lines.length>lt||!e.lines.every(o=>Nt(o,["id","text","replies","fx","next"])&&Number.isInteger(o.id)&&o.id>0&&o.id<=9999))return"Check your dialogue lines.";let t=new Set(e.lines.map(o=>o.id));if(t.size!==e.lines.length||!t.has(e.start))return"Choose a valid opening line.";for(let o of e.lines){if(!$t(o.text,240,!n))return"Write what the NPC says on line "+o.id+".";if(!ta.includes(o.fx)||!Array.isArray(o.replies)||o.replies.length>jt||!(o.next===0||t.has(o.next)))return"Check the links on line "+o.id+".";for(let a of o.replies){if(!Nt(a,["text","to","when"])||!$t(a.text,55,!n)||a.text.includes(`
`))return"Fill in the player replies on line "+o.id+".";if(!(a.to===0||t.has(a.to))||!Number.isInteger(a.when)||Math.abs(a.when)===o.id||a.when!==0&&!t.has(Math.abs(a.when)))return"Check the reply links on line "+o.id+"."}}return""}function kn(e){let n=new Set,t=[e.start];for(;t.length;){let o=t.pop(),a=e.lines.find(i=>i.id===o);!a||n.has(o)||(n.add(o),a.replies.every(i=>i.when!==0)&&t.push(a.next),t.push(...a.replies.map(i=>i.to)))}return e.lines.filter(o=>!n.has(o.id)).map(o=>o.id)}function to(e,n){if(!(e.lines.length<2)){e.lines=e.lines.filter(t=>t.id!==n),n===e.start&&(e.start=e.lines[0].id);for(let t of e.lines){t.next===n&&(t.next=0);for(let o of t.replies)o.to===n&&(o.to=0),Math.abs(o.when)===n&&(o.when=0)}}}function no(e,n){let t=e.replies.filter(o=>!o.when||(o.when>0?n.has(o.when):!n.has(-o.when)));return t.length?t:[ne(e.next?"Continue":"Goodbye",e.next)]}var oo=e=>Math.max(...e.lines.map(n=>n.id))<9999?Math.max(...e.lines.map(n=>n.id))+1:Array.from({length:lt},(n,t)=>t+1).find(n=>!e.lines.some(t=>t.id===n));function aa(e,n){let t=o=>o.slice(1).match(/../g).reduce((a,i,r)=>{let s=parseInt(i,16)/255;return a+[.2126,.7152,.0722][r]*(s<=.04045?s/12.92:((s+.055)/1.055)**2.4)},.05);return Math.max(t(e)/t(n),t(n)/t(e))}function _t(e){return[["ink","panel"],["accent","panel"],["accentInk","accent"],["choiceInk","choice"]].filter(([n,t])=>aa(e[n],e[t])<4.5)}var Ae=(e,n,t)=>Math.min(t,Math.max(n,e));function ao(e){return typeof Intl.Segmenter=="function"?[...new Intl.Segmenter(void 0,{granularity:"grapheme"}).segment(e)].map(n=>n.segment):Array.from(e)}var Je=un;function ra(e,n,t){let o=null,a=1/0;for(let i of n){let r=Je(i,e);i.alive!==!1&&r<=t&&(r<a||r===a&&i.id<o.id)&&(o=i,a=r)}return o}function ro(e,n,t,o,a=!1){if(a){e.walk=!1,e.status="Talking";return}let i=t.follow&&e.capable?ra(e,n,t.detect):null,r=i?Je(e,i):1/0;if(e.target!==i?.id&&(e.target=i?.id,e.hold=!1),e.walk=!1,!i&&t.patrol?.enabled&&e.capable){Gn(e,t.patrol,o);return}if(!i){e.status=t.follow?e.capable?"Waiting":"No rig":"Stationary";return}if(e.speed=t.speed,r<=t.gap+1e-4||e.hold&&r<=t.gap+1){e.hold=!0,e.status="Holding";return}let s=Math.min(r-t.gap,o*t.speed);e.y=(e.y||0)+s*((i.y||0)-(e.y||0))/r,e.x+=s*(i.x-e.x)/r,e.z+=s*(i.z-e.z)/r,e.hold=r-s<=t.gap+1e-4,e.walk=!e.hold,e.status=e.hold?"Holding":"Following"}function Cn(e){let n=Math.max(e.radius+3,e.follow?e.detect+3:14)+(e.patrol?.enabled?Math.min(60,Math.max(0,...e.patrol.points.map(a=>a.z))):0),t=Math.min(4.8,e.radius*.65),o=Math.sqrt(n*n-t*t);return{npc:{x:0,y:0,z:0,id:0,capable:!0,route:dn()},player:{x:t,z:o,id:1},facing:Math.atan2(t,o),inside:!1,autoArmed:!0,readyAt:0}}var et=e=>String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;"),ia=new Map([["","None"],["⭐","Star"],["❤️","Heart"],["💎","Gem"],["🔥","Fire"],["✨","Sparkles"],["💥","Impact"],["⚡","Bolt"],["🛡️","Shield"],["🗡️","Sword"],["🎒","Bag"],["🎁","Gift"],["🪙","Coin"],["🔑","Key"],["💬","Speech"],["👋","Wave"],["😊","Smile"],["👍","Thumbs up"],["🌿","Leaf"],["🎯","Target"],["🚀","Rocket"],["⚠️","Warning"],["✅","Check"],["❌","Cross"]]),en=(e,n)=>e.map(([t,o])=>'<option value="'+et(t)+'"'+(t===n?" selected":"")+">"+et(o)+"</option>").join(""),ee=(e,n,t="quiet",o="")=>'<button class="'+t+'" data-go="'+e+'" '+o+">"+n+"</button>",At=(e,n,t,o=!1)=>ee(e,t,"iBtn",'aria-label="'+n+'" title="'+n+'"'+(o?" disabled":"")),we=e=>'<p class="small">'+e+"</p>",Ie=(e,n,t="")=>'<label class="field '+t+'"><span>'+e+"</span>"+n+"</label>",Sn=(e,n,t="")=>'<input class="g-input" data-set="'+e+'" id="v-'+e+'" value="'+et(n)+'" '+t+">",We=(e,n,t,o="")=>'<select class="g-input" data-set="'+e+'" id="v-'+e+'" '+o+">"+en(n,t)+"</select>",Mt=(e,n,t,o="")=>'<label class="toggle split"><span><b>'+e+"</b>"+(o?"<small>"+o+"</small>":"")+'</span><input type="checkbox" id="v-'+n+'" data-set="'+n+'" class="g-switch"'+(t?" checked":"")+"></label>",He=(e,n)=>'<div class="pair">'+e+n+"</div>",io=(e,n=32)=>e.id+" · "+(e.text.trim().replace(/\s+/g," ").slice(0,n)||"New line")+(e.text.trim().length>n?"…":""),vt=(e,n="",t="")=>'<div class="block"><div class="split"><h3 class="g-h4">'+e+"</h3>"+t+"</div>"+n+"</div>",pe=(e,n,t,o="",a=bn)=>{let[i,r,s=1]=a[e],u=t[e],c=Xt(e,u,o);return'<label class="range"><span class="split"><b>'+n+'</b><output id="out-'+e+'" for="v-'+e+'">'+c+'</output></span><input class="g-range" type="range" id="v-'+e+'" data-set="'+e+'" min="'+i+'" max="'+r+'" step="'+s+'" value="'+u+'" data-unit="'+o+'" aria-valuetext="'+c+'" aria-label="'+n+'"></label>'};function so(e,n,t,o){return'<div class="g-seg toggles" role="group" aria-label="'+e+'">'+o.map(([a,i])=>'<button data-go="set:'+n+":"+a+'" aria-pressed="'+(a===t)+'">'+i+"</button>").join("")+"</div>"}function sa(e){let{d:n,id:t}=e,o=n.lines.find(g=>g.id===t),a=n.lines.map(g=>[g.id,io(g)]),i=[[0,"End conversation"],...a,...a.length<lt?[[-1,"+ Write a new line"]]:[]],r=n.lines.filter(g=>g.id!==t),s=[[0,"Always show"],...r.map(g=>[g.id,"After line "+g.id]),...r.map(g=>[-g.id,"Until line "+g.id])],u=o.replies.some(g=>g.when),c=n.start===t,k=kn(n),m='<div class="lineTop split"><label for="v-selectLine" class="fieldTitle">Line '+t+(c?" <small>Opener</small>":"")+"</label>"+ee("map","Story map","textLink")+'</div><div class="row lineChoose">'+We("selectLine",a,t,'aria-label="Choose line"')+ee("newLine","New line","g-btn g-btn--sm",a.length>=lt?"disabled":"")+"</div>",y='<details class="emojiTools"><summary>Add emoji</summary><div class="pair">'+Ie("Insert in",'<select id="emojiTarget" class="g-input">'+en([["speech","NPC says"],...o.replies.map((g,P)=>["r"+P,"Reply "+(P+1)]),["speaker","NPC name"]],"speech")+"</select>")+Ie("Emoji",'<select id="addEmoji" class="g-input">'+en(Array.from(ia,([g,P])=>[g,g?g+" "+P:P]),"")+"</select>")+'</div><p class="small" id="emojiNote" role="status">Adds text at the caret. Delete it like any other text. Appearance varies by device.</p></details>',h='<div class="split sayHeader"><label class="fieldTitle" for="v-speech">NPC says</label><div class="row tight"><span id="counter" class="counter">'+o.text.length+"/240</span>"+At("testLine","Play this line","Play")+'</div></div><textarea id="v-speech" class="g-input" maxlength="240" data-set="speech" rows="3" dir="auto" placeholder="Write what the NPC says…">'+et(o.text)+'</textarea><div class="split belowSpeech"><label class="fx"><span>Text effect</span>'+We("fx",[["plain","None"],["accent","Highlight"],["float","Float"],["shake","Shake"],["pulse","Pulse"]],o.fx)+'</label><div class="row tight">'+At("duplicate","Duplicate line","Copy",n.lines.length>=lt)+At("removeLine","Delete line","Delete",n.lines.length===1)+"</div></div>",x=o.replies.map((g,P)=>{let b="Reply "+(P+1),A=g.when!==0||e.condition===P;return'<div class="replyField"><div class="row response"><b>'+(P+1)+"</b>"+Sn("r"+P,g.text,'aria-label="'+b+'" dir="auto" placeholder="Player reply" maxlength="55"')+At("delete:"+P,"Delete reply "+(P+1),"Remove")+'</div><div class="route"><label for="v-to'+P+'"><span>Go to</span></label>'+We("to"+P,i,g.to,'aria-label="'+b+' destination"')+ee("condition:"+P,"If…","condition"+(A?" enabled":""),'aria-label="Condition for reply '+(P+1)+'" aria-expanded="'+A+'"')+"</div>"+(A?'<div class="row when"><label for="v-when'+P+'">Show</label>'+We("when"+P,s,g.when,'aria-label="Show reply '+(P+1)+'"')+"</div>":"")+"</div>"}).join(""),v='<div class="next">'+Ie(o.replies.length?"If no replies are visible":"After this line",We("next",i,o.next))+"</div>",p=ee("reply","Add reply","textLink",o.replies.length>=jt?"disabled":"");return"<section>"+Ie("NPC name",Sn("speaker",n.speaker,'dir="auto" maxlength="30" placeholder="Enter a name"'))+m+h+y+"</section>"+vt("Player replies",x+(o.replies.length?o.replies.every(g=>g.when!==0)?v:"":v+we("Pick another line for a Continue button, or add a reply to create a choice."))+(u?we("Conditions use lines visited in this conversation. Start from the opener with Replay to test them."):"")+(k.length?'<p class="small attention">Unlinked '+(k.length>1?"lines ":"line ")+k.join(", ")+". "+ee("map","Review links","textLink")+"<br>Choose this line in another reply’s Go to menu to connect it.</p>":""),p)}function la({d:e,id:n}){let t=kn(e);return'<div class="split"><h2 class="g-h4">Story map</h2>'+ee("back","Edit line","textLink")+"</div>"+we("Open a line to edit it. Use the star to choose where the conversation starts.")+'<div class="mapList">'+e.lines.map(o=>{let a=io(o,84),i=t.includes(o.id),r=o.replies.map(s=>[s.text,s.to,s.when]);return(!r.length||o.replies.every(s=>s.when!==0))&&r.push([o.next?"Continue":"Goodbye",o.next,0]),'<article class="mapLine'+(o.id===n?" selected":"")+'"><div class="split">'+ee("edit:"+o.id,et(a),"editLine")+'<button class="iBtn" data-go="star:'+o.id+'" title="Start here" aria-label="Start on line '+o.id+'" aria-pressed="'+(o.id===e.start)+'">Start</button></div>'+(i?"<small>Unlinked</small>":"")+r.map(([s,u,c])=>'<div class="mapPath"><span>'+et(s||"Untitled")+(c?" <small>"+(c>0?"after ":"until ")+Math.abs(c)+"</small>":"")+"</span><small>to</small>"+(u?ee("edit:"+u,"Line "+u,"textLink"):"<b>End</b>")+"</div>").join("")+"</article>"}).join("")+"</div>"+ee("newLine","New line","g-btn",e.lines.length>=lt?"disabled":"")}var Pn={panel:"Panel",ink:"Text",accent:"Name & first reply",accentInk:"First reply text",choice:"Other replies",choiceInk:"Reply text",outline:"Outline"};function ca({d:e}){let n=Tt.find(i=>Lt.every(r=>i.colors[r]===e.colors[r])),t=Tt.map(i=>'<button class="theme" data-go="palette:'+i.name+'" aria-pressed="'+(n===i)+'" title="'+i.palette.name+" by "+i.palette.author+'"><span style="background:'+i.colors.panel+";border-color:"+i.colors.outline+'"><i style="background:'+i.colors.accent+'"></i><i style="background:'+i.colors.ink+'"></i><i style="background:'+i.colors.choice+'"></i></span>'+i.name+"</button>").join(""),o=Lt.map(i=>'<div class="shade"><label for="hex-'+i+'">'+Pn[i]+'</label><div class="hex row"><input type="color" data-set="c-'+i+'" aria-label="'+Pn[i]+' color" value="'+e.colors[i]+'"><input id="hex-'+i+'" data-set="hex-'+i+'" aria-label="'+Pn[i]+' hex" maxlength="7" spellcheck="false" value="'+e.colors[i]+'"></div></div>').join(""),a='<select class="g-input" id="v-font" data-set="font">'+Object.entries(vn).map(([i,r])=>'<optgroup label="'+i+'">'+en(Object.entries(r).map(([s,[u]])=>[s,u]),e.font)+"</optgroup>").join("")+"</select>";return'<div class="split"><h2 class="g-h4">Dialogue box</h2>'+ee("testLine","Try effect","textLink")+"</div>"+lo(e)+'<div class="paletteTitle split"><b>Lospec palettes</b>'+ee("credits","Credits","textLink")+'</div><div class="paletteList">'+t+'</div><p class="small" id="paletteSource">'+(n?'<a href="'+n.palette.url+'" target="_blank" rel="noopener noreferrer">'+n.palette.name+"</a> by "+n.palette.author:"Custom colors")+'</p><details id="colorDetails"><summary>Edit colors</summary><div class="shadeGrid">'+o+'</div></details><p id="contrast" role="status" class="small attention"'+(_t(e.colors).length?"":" hidden")+">Some text may be hard to read. Adjust the colors or choose a preset.</p>"+vt("Text",Ie("Roblox font",a)+He(pe("size","Size",e," px"),pe("corner","Corners",e," px"))+Ie("Reveal",We("reveal",[["type","Typewriter"],["word","Word by word"],["instant","Instant"]],e.reveal))+(e.reveal!=="instant"?pe("rate","Reading speed",e,e.reveal==="word"?" words/s":" letters/s"):"")+pe("amount","Text motion",e," px")+we("Choose a text effect on each dialogue line. The preview uses local font matches."))+vt("Panel animation",Ie("Transition",We("transition",[["slide","Slide up"],["fade","Fade"],["pop","Pop"],["none","None"]],e.transition))+(e.transition!=="none"?pe("duration","Duration",e," ms"):"")+Tn(e))}var Tn=e=>Mt("Reduce motion","reduced",e.reduced,"Instant text. No cutscene camera, text motion, idle poses or head tracking. Movement still works.")+(matchMedia("(prefers-reduced-motion: reduce)").matches?we("Your device has reduced motion turned on. The preview follows this preference."):"");function da({d:e}){let n=[["prompt","Native prompt","Press a key, use gamepad X or tap the prompt."],["manual","Talk button","Tap or click a button on the screen when nearby."],["auto","Automatic","Start on entry. Step away to start again."]],t=e.mode==="prompt"?"Prompt action":"Button label";return'<h2 class="g-h4">How does talking start?</h2><div class="triggerList">'+n.map(([o,a,i])=>'<button class="row" data-go="set:mode:'+o+'" aria-pressed="'+(e.mode===o)+'"><span><b>'+a+"</b><small>"+i+"</small></span><i></i></button>").join("")+"</div>"+(e.mode!=="auto"?'<div class="row actionRow">'+Ie(t,Sn("action",e.action,'maxlength="18" placeholder="Talk"'))+(e.mode==="prompt"?Ie("Key",We("key",["E","F","Q","R"].map(o=>[o,o]),e.key)):"")+"</div>":"")+vt("Conversation range",pe("radius","Talk distance",e," studs")+pe("cool","Cooldown",e," s")+we("The panel closes one stud beyond the talk distance. Each player has their own conversation.")+ee("playTest","Try this start","g-btn g-btn--ink testStart"))}function An(e=!0,n=!1,t=!1){let o=(a,i,r,s=!1)=>'<div class="treeRow'+(s?" chosen":"")+'" style="--depth:'+r+'"><b>'+a+"</b>"+(i?"<small>"+i+"</small>":"")+"</div>";return'<div class="tree" role="img" aria-label="Explorer. GrugDialogue goes directly in the NPC model, beside Humanoid and HumanoidRootPart.">'+(n?"":'<div class="treeHeader">Explorer</div>'+o("Workspace","",0))+o(t?"DialogueNPC":"YourNPC","Model",n?0:1)+o("Humanoid","",n?1:2)+o("HumanoidRootPart",e?"Unanchored":t?"Anchored":"Can stay anchored",n?1:2)+(n?"":o("Head, body &amp; joints","",2))+o("GrugDialogue",t?"Invisible Part":"Drop here",n?1:2,!0)+(n?"":o("Settings","Your dialogue",3)+o("Setup","Instructions",3))+"</div>"}function ua(e){let n=e.d,t=n.poses[e.frame],o=n.poses.length,a=(i,r,s="°")=>pe(i,r,t,s,mt);return'<div class="poseBox"><div class="split"><b>Pose '+(e.frame+1)+" of "+o+"</b>"+ee("poseRun",e.frozen?"Play loop":"Edit a pose","textLink")+'</div><div class="frames row">'+n.poses.map((i,r)=>ee("pose:"+r,""+(r+1),"frame",'aria-label="Edit pose '+(r+1)+'" aria-pressed="'+(r===e.frame&&e.frozen)+'"')).join("")+At("poseAdd","Copy pose after this one","Copy",o>=8)+At("poseDelete","Delete pose","Delete",o<=2)+"</div>"+He(a("turn","Head turn"),a("nod","Nod"))+He(a("right","Right arm"),a("left","Left arm"))+He(a("lean","Lean"),a("lift","Lift"," / 100 stud"))+a("ms","Time to next pose"," ms")+we("Adjusting a slider pauses on that pose. Use Play loop to see all poses with tracking.")+"</div>"}function pa(e,n){let{d:t}=e,o=t.patrol.enabled||t.follow||t.track||t.idle!=="off",a=t.idle==="custom"||t.idle==="off"&&!Object.values(ft).some(s=>JSON.stringify(s)===JSON.stringify(t.poses)),i=[["off","Off"],["breathe","Breathe"],["sway","Sway"],["nod","Nod"],["wave","Wave"],...a?[["custom","My poses"]]:[]],r=o?'<details class="rigGuide" '+(e.showTree?"open":"")+"><summary>Put this inside a rig</summary>"+An(t.follow||t.patrol.enabled,!0)+we("Drag GrugDialogue onto the NPC model. It links itself above the head on Play. Only a moving rig needs its body unanchored.")+ee("guideRig","Full setup","textLink")+"</details>":"";return'<div class="split"><h2 class="g-h4">NPC behavior</h2>'+ee("playTest","Walk around","textLink")+"</div>"+qn(e,n)+Mt("Follow a player","follow",t.follow,t.patrol.enabled?"Pause the patrol for the nearest living player in range.":"Walk toward the nearest living player.")+(t.follow?pe("detect","Detection radius",t," studs")+He(pe("gap","Stop distance",t," studs"),pe("speed","Walk speed",t," studs/s"))+we("Wait inside the stop distance. Follow again one stud beyond it. "+(t.patrol.enabled?"Return to the route when players leave.":"With nobody nearby, wait in place."))+'<p id="limitNote" class="small attention"'+(t.gap>=t.radius?"":" hidden")+">The NPC may stop outside talk range. Walk closer or increase the talk distance.</p>":"")+Mt("Head follows player","track",t.track,"Turn toward a nearby player, then ease back.")+(t.track?pe("lookRadius","Tracking distance",t," studs")+He(pe("pan","Side to side",t,"°"),pe("tilt","Up and down",t,"°"))+pe("response","Turn speed",t)+we("Move your pointer across Preview or walk past the NPC in Play."):"")+r+vt("Idle animation",Ie("Loop",We("idle",i,t.idle))+(t.idle!=="off"?He(pe("tempo","Speed",t,"%"),pe("power","Strength",t,"%"))+ee("poseTools",e.poseTools?"Hide poses":"Edit poses","textLink")+(e.poseTools?ua(e):""):"")+we("Procedural poses run on rig joints. No animation ID is needed. The idle loop fades out while walking."))+'<div class="block">'+Tn(t)+"</div>"+(n.playing?'<div class="block">'+Mt("Simulate missing rig","noRig",!n.rig,"Play test only. The marker stays in place and dialogue works.")+"</div>":"")}function lo(e){let n=so("NPC dialogue placement","layout",e.layout,[["panel","Bottom"],["top","Top"],["overhead","Over NPC"],["custom","Custom"]]),t=(o,a)=>pe(o,a,e.scene,"%",Yt);return'<div class="placement">'+n+(e.layout==="custom"?'<div class="framing">'+He(t("xPct","Left to right"),t("yPct","Top to bottom"))+He(t("wide","Width"),t("tall","Height"))+we("Drag the name bar in Preview or use the sliders. The panel stays inside the screen. Long text scrolls.")+ee("centerPanel","Reset panel","textLink")+"</div>":e.layout==="overhead"?we("Above the NPC, with a screen panel when the bubble won’t fit the camera view."):"")+"</div>"}function ha({d:e},n){let t=e.scene,o=(u,c,k="")=>pe(u,c,t,k,Yt),i='<div class="shotList">'+[["face","NPC close-up"],["two","Two-shot"],["player","Player face"],["shoulder","Over shoulder"]].map(([u,c])=>ee("shot:"+u,c,"shot",'aria-pressed="'+(t.shot===u)+'"')).join("")+ee("shot:custom","Custom angle","shot wideShot",'aria-pressed="'+(t.shot==="custom")+'"')+"</div>",r=t.shot==="custom"?'<div class="framing">'+Ie("Focus on",We("anchor",[["npc","NPC"],["both","Both characters"],["player","Player"]],t.anchor))+He(o("orbit","Orbit","°"),o("pitch","Tilt","°"))+He(o("distance","Distance"," studs"),o("fov","Field of view","°"))+He(o("altitude","Aim height"),o("panX","Side offset"))+we("Drag the scene to orbit. Height and offset are measured from the focus point. Check both phone and desktop shapes.")+ee("resetShot","Reset angle","textLink")+"</div>":'<div class="sidePicker split"><b>Camera side</b>'+so("Camera side","side",t.side,[["left","Left"],["right","Right"]])+"</div>",s=t.echo==="off"?we("Only NPC lines appear. Choose a position to show the player’s selected reply, too."):o("linger","Time on screen")+(t.film?Mt("Cut to the player","reverse",t.reverse,"Switch to the player’s face for their line."):"")+we("Shows only written replies. Next skips the pause. A bubble becomes a screen panel if the player is out of view.");return'<div class="split"><h2 class="g-h4">Cutscene maker</h2>'+ee("testLine","Try scene","textLink")+"</div>"+Mt("Use cutscene camera","film",t.film,"Starts when a player talks. Only that player’s view changes.")+(t.film&&n.reduced?'<p class="note">'+(e.reduced?"Reduce motion is on. Turn it off below to preview camera moves.":"Your device requests less motion. The preview keeps the regular camera.")+"</p>":"")+(t.film?i+r+'<div class="pair transitionPair">'+o("cutTime","Camera move")+Ie("Easing",We("ease",[["soft","Smooth"],["out","Ease out"],["linear","Linear"]],t.ease))+"</div>"+we("Exit shot returns to gameplay while the dialogue continues."):"")+vt("NPC dialogue",lo(e))+vt("Player replies",Ie("Show the chosen reply",We("echo",[["off","Off"],["overhead","Over the player’s head"],["panel","Bottom of screen"],["top","Top of screen"]],t.echo))+s)+'<div class="block">'+Tn(e)+ee("playTest","Walk up and test","g-btn g-btn--ink testStart")+'</div><p class="small">'+ee("shotGuide","Camera and layout tips","textLink")+"</p>"}function co(e,n){switch(e.tab){case"lines":return e.map?la(e):sa(e);case"style":return ca(e);case"start":return da(e);case"motion":return pa(e,n);case"scene":return ha(e,n)}}import*as q from"three";import{GLTFLoader as Da}from"three/examples/jsm/loaders/GLTFLoader.js";var Be=Uint8Array,Ft=Uint16Array,fa=Int32Array,uo=new Be([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),po=new Be([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),ma=new Be([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),ho=function(e,n){for(var t=new Ft(31),o=0;o<31;++o)t[o]=n+=1<<e[o-1];for(var a=new fa(t[30]),o=1;o<30;++o)for(var i=t[o];i<t[o+1];++i)a[i]=i-t[o]<<5|o;return{b:t,r:a}},fo=ho(uo,2),mo=fo.b,ga=fo.r;mo[28]=258,ga[258]=28;var go=ho(po,0),va=go.b,Pr=go.r,Dn=new Ft(32768);for(X=0;X<32768;++X)ct=(X&43690)>>1|(X&21845)<<1,ct=(ct&52428)>>2|(ct&13107)<<2,ct=(ct&61680)>>4|(ct&3855)<<4,Dn[X]=((ct&65280)>>8|(ct&255)<<8)>>1;var ct,X,Vt=(function(e,n,t){for(var o=e.length,a=0,i=new Ft(n);a<o;++a)e[a]&&++i[e[a]-1];var r=new Ft(n);for(a=1;a<n;++a)r[a]=r[a-1]+i[a-1]<<1;var s;if(t){s=new Ft(1<<n);var u=15-n;for(a=0;a<o;++a)if(e[a])for(var c=a<<4|e[a],k=n-e[a],m=r[e[a]-1]++<<k,y=m|(1<<k)-1;m<=y;++m)s[Dn[m]>>u]=c}else for(s=new Ft(o),a=0;a<o;++a)e[a]&&(s[a]=Dn[r[e[a]-1]++]>>15-e[a]);return s}),Wt=new Be(288);for(X=0;X<144;++X)Wt[X]=8;var X;for(X=144;X<256;++X)Wt[X]=9;var X;for(X=256;X<280;++X)Wt[X]=7;var X;for(X=280;X<288;++X)Wt[X]=8;var X,vo=new Be(32);for(X=0;X<32;++X)vo[X]=5;var X;var ya=Vt(Wt,9,1);var ba=Vt(vo,5,1),Mn=function(e){for(var n=e[0],t=1;t<e.length;++t)e[t]>n&&(n=e[t]);return n},$e=function(e,n,t){var o=n/8|0;return(e[o]|e[o+1]<<8)>>(n&7)&t},Fn=function(e,n){var t=n/8|0;return(e[t]|e[t+1]<<8|e[t+2]<<16)>>(n&7)},wa=function(e){return(e+7)/8|0},xa=function(e,n,t){return(n==null||n<0)&&(n=0),(t==null||t>e.length)&&(t=e.length),new Be(e.subarray(n,t))};var ka=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],dt=function(e,n,t){var o=new Error(n||ka[e]);if(o.code=e,Error.captureStackTrace&&Error.captureStackTrace(o,dt),!t)throw o;return o},Ca=function(e,n,t,o){var a=e.length,i=o?o.length:0;if(!a||n.f&&!n.l)return t||new Be(0);var r=!t,s=r||n.i!=2,u=n.i;r&&(t=new Be(a*3));var c=function(B){var fe=t.length;if(B>fe){var Fe=new Be(Math.max(fe*2,B));Fe.set(t),t=Fe}},k=n.f||0,m=n.p||0,y=n.b||0,h=n.l,x=n.d,v=n.m,p=n.n,g=a*8;do{if(!h){k=$e(e,m,1);var P=$e(e,m+1,3);if(m+=3,P)if(P==1)h=ya,x=ba,v=9,p=5;else if(P==2){var F=$e(e,m,31)+257,T=$e(e,m+10,15)+4,R=F+$e(e,m+5,31)+1;m+=14;for(var O=new Be(R),H=new Be(19),L=0;L<T;++L)H[ma[L]]=$e(e,m+L*3,7);m+=T*3;for(var Y=Mn(H),W=(1<<Y)-1,E=Vt(H,Y,1),L=0;L<R;){var z=E[$e(e,m,W)];m+=z&15;var b=z>>4;if(b<16)O[L++]=b;else{var N=0,te=0;for(b==16?(te=3+$e(e,m,3),m+=2,N=O[L-1]):b==17?(te=3+$e(e,m,7),m+=3):b==18&&(te=11+$e(e,m,127),m+=7);te--;)O[L++]=N}}var ae=O.subarray(0,F),oe=O.subarray(F);v=Mn(ae),p=Mn(oe),h=Vt(ae,v,1),x=Vt(oe,p,1)}else dt(1);else{var b=wa(m)+4,A=e[b-4]|e[b-3]<<8,w=b+A;if(w>a){u&&dt(0);break}s&&c(y+A),t.set(e.subarray(b,w),y),n.b=y+=A,n.p=m=w*8,n.f=k;continue}if(m>g){u&&dt(0);break}}s&&c(y+131072);for(var re=(1<<v)-1,he=(1<<p)-1,ke=m;;ke=m){var N=h[Fn(e,m)&re],$=N>>4;if(m+=N&15,m>g){u&&dt(0);break}if(N||dt(2),$<256)t[y++]=$;else if($==256){ke=m,h=null;break}else{var Ye=$-254;if($>264){var L=$-257,Ce=uo[L];Ye=$e(e,m,(1<<Ce)-1)+mo[L],m+=Ce}var ze=x[Fn(e,m)&he],de=ze>>4;ze||dt(3),m+=ze&15;var oe=va[de];if(de>3){var Ce=po[de];oe+=Fn(e,m)&(1<<Ce)-1,m+=Ce}if(m>g){u&&dt(0);break}s&&c(y+131072);var ve=y+Ye;if(y<oe){var ye=i-oe,U=Math.min(oe,ve);for(ye+y<0&&dt(3);y<U;++y)t[y]=o[ye+y]}for(;y<ve;++y)t[y]=t[y-oe]}}n.l=h,n.p=ke,n.b=y,n.f=k,h&&(k=1,n.m=v,n.d=x,n.n=p)}while(!k);return y!=t.length&&r?xa(t,0,y):t.subarray(0,y)};var Pa=new Be(0);function yo(e,n){return Ca(e,{i:2},n&&n.out,n&&n.dictionary)}var Sa=typeof TextDecoder<"u"&&new TextDecoder,Ta=0;try{Sa.decode(Pa,{stream:!0}),Ta=1}catch{}var tt={setup:"01971ff92adfdce07721351d8a9740c5d6645b170e9c54bfdf83fe15adee24f7",parts:{HumanoidRootPart:{size:[2,2,1],pos:[0,0,0]},Torso:{size:[2,2,1],pos:[0,0,0]},Head:{size:[2,1,1],pos:[0,1.5,0]},"Right Arm":{size:[1,2,1],pos:[1.5,0,0]},"Left Arm":{size:[1,2,1],pos:[-1.5,0,0]},"Right Leg":{size:[1,2,1],pos:[.5,-2,0]},"Left Leg":{size:[1,2,1],pos:[-.5,-2,0]}},joints:[{name:"RootJoint",p0:"HumanoidRootPart",p1:"Torso",frame:[0,0,0,-1,0,0,0,0,1,0,1,0]},{name:"Neck",p0:"Torso",p1:"Head",frame:[0,1,0,-1,0,0,0,0,1,0,1,0]},{name:"Right Shoulder",p0:"Torso",p1:"Right Arm",frame:[1,.5,0,0,0,1,0,1,0,-1,0,0]},{name:"Left Shoulder",p0:"Torso",p1:"Left Arm",frame:[-1,.5,0,0,0,-1,0,1,0,1,0,0]},{name:"Right Hip",p0:"Torso",p1:"Right Leg",frame:[1,-1,0,0,0,1,0,1,0,-1,0,0]},{name:"Left Hip",p0:"Torso",p1:"Left Leg",frame:[-1,-1,0,0,0,-1,0,1,0,1,0,0]}]};import*as Oe from"three";function bo(e){let n=e.getContext("2d",{alpha:!0}),t=new WeakMap,o=new WeakMap,a,i,r,s;function u(P,b,A){a=e.width=Math.round(A*P),i=e.height=Math.round(A*b),r=n.createImageData(a,i),s=new Float32Array(a*i)}function c(P){if(!P)return null;if(o.has(P))return o.get(P);let b=P.image,A=document.createElement("canvas");A.width=b.width,A.height=b.height;let w=A.getContext("2d");w.drawImage(b,0,0);let F=w.getImageData(0,0,b.width,b.height);return o.set(P,F),F}let k=new Oe.Matrix4,m=new Oe.Matrix4,y=new Oe.Matrix3,h=new Oe.Vector3,x=new Oe.Vector3,v=[new Oe.Vector3(-4,10,7).normalize(),new Oe.Vector3(9,3,6).normalize(),new Oe.Vector3(1,5,-7).normalize()];function p(P){if(!P.isMesh||!P.material.visible||P.material.opacity===0)return;let b=P.geometry,A=b.attributes.position,w=b.attributes.uv,F=b.attributes.normal,T=t.get(b);T||(T=new Float32Array(A.count*7),t.set(b,T));let R=c(P.material.map),O=r.data;m.multiplyMatrices(k,P.matrixWorld),y.getNormalMatrix(P.matrixWorld);for(let W=0,E=0;W<A.count;W++,E+=7){h.fromBufferAttribute(A,W);let z=m.elements,N=h.x*z[3]+h.y*z[7]+h.z*z[11]+z[15];T[E+6]=N>=.12?1/N:0,h.applyMatrix4(m),x.fromBufferAttribute(F,W).applyMatrix3(y).normalize(),T[E]=(h.x*.5+.5)*a,T[E+1]=(.5-.5*h.y)*i,T[E+2]=h.z,T[E+3]=w.getX(W),T[E+4]=w.getY(W),T[E+5]=Math.sqrt(.53+.035*x.y+.56*Math.max(0,v[0].dot(x))+.25*Math.max(0,v[1].dot(x))+.34*Math.max(0,v[2].dot(x)))}let H=b.index?.array,L=T,Y=H?H.length:A.count;for(let W=0;W<Y;W+=3){let E=H?H[W]*7:W*7,z=H?H[W+1]*7:E+7,N=H?H[W+2]*7:E+14,te=L[E+6],ae=L[z+6],oe=L[N+6];if(!te||!ae||!oe)continue;let re=L[E],he=L[E+1],ke=L[z],$=L[z+1],Ye=L[N],Ce=L[N+1],ze=ke-re,de=$-he,ve=Ye-re,ye=Ce-he,U=ze*ye-de*ve;if(U>-1e-5)continue;let B=Math.max(0,Math.floor(Math.min(re,ke,Ye))),fe=Math.max(0,Math.floor(Math.min(he,$,Ce))),Fe=Math.min(a-1,Math.ceil(Math.max(re,ke,Ye))),K=Math.min(i-1,Math.ceil(Math.max(he,$,Ce)));if(!(B>Fe||fe>K))for(let Z=fe;Z<=K;Z++){let Pe=((B+.5-re)*ye-(Z+.5-he)*ve)/U,ue=(ze*(Z+.5-he)-de*(B+.5-re))/U;for(let Xe=B;Xe<=Fe;Xe++,Pe+=ye/U,ue-=de/U){let ot=1-Pe-ue;if(ot<-1e-6||Pe<-1e-6||ue<-1e-6)continue;let Qe=ot*L[E+2]+Pe*L[z+2]+ue*L[N+2],De=Z*a+Xe;if(Qe<-1||Qe>1||Qe>=s[De])continue;let at=ot*L[E+5]+Pe*L[z+5]+ue*L[N+5],Ve=173,rt=173,ut=173;if(R){let _e=ot*te,_=Pe*ae,Se=ue*oe,qe=1/(_e+_+Se),it=(_e*L[E+3]+_*L[z+3]+Se*L[N+3])*qe,l=(_e*L[E+4]+_*L[z+4]+Se*L[N+4])*qe;P.material.map.wrapS===Oe.RepeatWrapping&&(it-=Math.floor(it));let f=Math.min(R.width-1,Math.max(0,Math.floor(it*R.width))),S=(Math.min(R.height-1,Math.max(0,Math.floor(l*R.height)))*R.width+f)*4;Ve=R.data[S],rt=R.data[S+1],ut=R.data[S+2]}let Re=De*4;s[De]=Qe,O[Re]=Ve*at,O[Re+1]=rt*at,O[Re+2]=ut*at,O[Re+3]=255}}}}function g(P,b){k.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse),s.fill(1/0),r.data.fill(0),P.traverseVisible(p),n.putImageData(r,0,0)}return{size:u,render:g}}import*as Ne from"three";var Ue=(e=0,n=0,t=0)=>new Ne.Vector3(e,n,t),yt=Ue(0,1,0),Ge=Math.PI/180,wo=(e,n,t)=>Math.min(t,Math.max(n,e)),Dt=(e,n)=>e.clone().applyAxisAngle(yt,n*Ge),xo=e=>Ue(Math.sin(e),0,Math.cos(e)),ko=(e,n)=>{let t=n.clone().sub(e);return t.y=0,t.lengthSq()<1e-4?Ue(0,0,1):t.normalize()},Rn=(e,n,t,o)=>({point:e,rotation:n,distance:t,fov:o}),Ma=e=>e.point.clone().add(Ue(0,0,e.distance).applyQuaternion(e.rotation));function Fa(e,n,t,o,a,i,r,s){let u=e,c=u.side==="left"?-1:1,k=t.clone().lerp(o,.5),m=ko(t,o),y=t.distanceTo(o),h=t.clone(),x=7,v=42,p=a.clone(),g=4,P;if(n==="face"||n==="player"){h=(n==="face"?t:o).clone().addScaledVector(yt,.12);let T=n==="face"?a:i,R=(n==="face"?o:t).clone().sub(h),O=Math.tan(v*Ge*.5);x=Math.max(5.5,1.92/(O*r.freeH),1.7/(s*O*r.freeW));let H=-1;for(let L of[24,18,30,12,36,6,42,0,-12,-24,-36,-42]){let Y=Dt(T,L*c),W=R.dot(Y),E=Math.min(2.65,1.7+Math.max(0,x-W)*O*Math.min(s,.85)*.5),z=W<=0||W>x+1.5?1:Math.min(1,Math.abs(R.dot(Dt(Y,90)))/E);if(z>H+.001&&(H=z,p=Y),z>=1)break}}else if(n==="two"){h=k.addScaledVector(yt,r.y>.5?-1.41:-1.13),p=Dt(m,c*90),g=6,v=44;let T=Math.tan(v*Ge*.5);x=Math.max(7,3.77/(T*r.freeH),(y*.5+2.4)/(.9*s*T*r.freeW))}else if(n==="shoulder"){v=49,h.addScaledVector(yt,-.24);let T=Dt(m,90),R=Math.max(2.95,2.14/(Math.tan(v*Ge*.5)*r.freeH)-y),O=c*(1.24+Math.min(1.9,R*(.16+.135*s))+Math.max(0,6.2-y)*.17);P=o.clone().addScaledVector(m,R).addScaledVector(T,O).addScaledVector(yt,1.09);let H=P.clone().sub(h);x=H.length(),p=ko(h,P),g=Math.asin(wo(H.y/x,-1,1))/Ge}else h=(u.anchor==="player"?o:u.anchor==="both"?k:t).clone().addScaledVector(yt,u.altitude*.1),p=Dt(u.anchor==="player"?i:u.anchor==="both"?m:a,u.orbit),h.addScaledVector(Dt(p,90),u.panX*.1),g=u.pitch,v=u.fov,x=u.distance;P||(P=h.clone().addScaledVector(p,x*Math.cos(g*Ge)).addScaledVector(yt,x*Math.sin(g*Ge))),P.y<.35&&(P.y=.35,x=h.distanceTo(P),g=Math.asin(wo((P.y-h.y)/x,-1,1))/Ge);let b=Math.tan(v*Ge*.5),A=Math.atan((1-2*r.y)*b),w=Math.atan((2*r.x-1)*b*s),F=new Ne.Quaternion().setFromEuler(new Ne.Euler(-g*Ge,Math.atan2(p.x,p.z),0,"YXZ"));return F.multiply(new Ne.Quaternion().setFromEuler(new Ne.Euler(-A,w,0,"XYZ"))),Rn(P.add(Ue(0,0,-x).applyQuaternion(F)),F,x,v)}function Co(e,n,t){return Rn(e.point.clone().lerp(n.point,t),e.rotation.clone().slerp(n.rotation,t),e.distance+(n.distance-e.distance)*t,e.fov+(n.fov-e.fov)*t)}function Po(){let e=new Ne.PerspectiveCamera(44,1,.12,680),n,t,o="",a=0,i=!1;return{lens:e,stop(){t=n=null,o="",a=0,i=!1},aim(r,s,u,c,k,m,y,h){let{d:x,layout:v,echo:p,cardH:g,dt:P}=r,b=x.scene,A=p&&b.reverse?"player":b.shot,w=Kt(s,u,v,g,b),F=Fa(b,A,Ue(c.x,4.5+(c.y||0),c.z),Ue(k.x,4.5+(k.y||0),k.z),xo(m-Math.PI),xo(y-Math.PI),w,s/u),T=[A,b.side,b.anchor,r.take,p,v].join("|");if(T!==o){let H=new Ne.Quaternion().setFromEuler(new Ne.Euler(-h.angle,0,0)),L=Ue(h.centerX,h.centerY,h.centerZ).add(Ue(0,(h.yTop-u/2)/h.scale,0).applyQuaternion(H));n=t||Rn(L,H,u/(2*h.scale*Math.tan(24*Ge)),48),a=0,o=T,i=!1}a+=P*1e3;let R=p?Math.min(b.cutTime,400):b.cutTime,O=R>0?Qn(b.ease,a/R):1;return t=O<1?Co(n,F,O):i&&R>0?Co(t,F,1-Math.exp(-P*18)):F,i=O>=1,e.position.copy(Ma(t)),e.quaternion.copy(t.rotation),e.fov=t.fov,e.aspect=s/u,e.updateProjectionMatrix(),e.updateMatrixWorld(!0),{lens:e,shot:A,progress:O}}}}function En(e,n,t,o,a,i=0){let r=Ue(o,i,a).project(e);return[(r.x+1)*n/2,(1-r.y)*t/2,r.z>=-1&&r.z<=1]}function So(e,n,t,o,a){let i=Ue(2*o/n-1,1-2*a/t,.5).unproject(e).sub(e.position);if(i.y>-.001)return{x:NaN,z:NaN};let r=e.position.clone().addScaledVector(i,-e.position.y/i.y);return r.distanceTo(e.position)<66?{x:r.x,z:r.z}:{x:NaN,z:NaN}}function To(e,n,t,o,a,i){let r=e;r.setTransform(i,0,0,i,0,0);let s=r.createLinearGradient(0,0,0,o);s.addColorStop(0,"#e7ebeb"),s.addColorStop(.62,"#eff0f0"),s.addColorStop(1,"#e7e7e6"),r.fillStyle=s,r.fillRect(0,0,t,o);let u=Ue(1,0,0).applyQuaternion(n.quaternion),c=o/(2*Math.tan(n.fov*Ge*.5)),k=new Ne.Vector3,m=n.matrixWorldInverse.elements,[y,h]=a[0];for(let x=Math.round(y)-21;x<=Math.round(y)+21;x++)for(let v=Math.round(h)-21;v<=Math.round(h)+21;v++){let p=-(m[2]*x+m[10]*v+m[14]);if(p<.8||p>70||(k.set(x,0,v).project(n),Math.abs(k.x)>1.1||Math.abs(k.y)>1.12))continue;let g=(k.x+1)*t/2,P=(1-k.y)*o/2,b=c/p,A=Math.min(1,Math.max(0,1-Math.hypot(x-y,v-h)/21)),w=b*.27*Math.min(1,n.position.y/p);if(!(!A||w<.44)){r.globalAlpha=A*.48;for(let[F,T]of[[b*.038,"#c7c7c7"],[-b*.032,"#fff"],[0,"#ebebeb"]])r.fillStyle=T,r.beginPath(),r.ellipse(g,P+F,b*.27,w,0,0,Math.PI*2),r.fill()}}r.globalAlpha=1;for(let[x,v]of a){let[p,g,P]=En(n,t,o,x,v);if(!P)continue;let b=-(m[2]*x+m[10]*v+m[14]),A=c/b;r.save(),r.translate(p,g),r.scale(A,Math.max(.2,A*Math.min(1,n.position.y/b)));let w=r.createRadialGradient(0,0,.22,0,0,2.45);w.addColorStop(0,"rgba(27,25,22,.22)"),w.addColorStop(1,"rgba(27,25,22,0)"),r.fillStyle=w,r.fillRect(-3,-3,6,6),r.restore()}}var Ra=Math.PI,zn=Ra*2,Ea=JSON.parse(document.querySelector("#actors").textContent),Ao=e=>Ea[e].tile,za=[()=>import("./preview-0.js"),()=>import("./preview-1.js"),()=>import("./preview-2.js")],Ia=async e=>(await za[e]()).default(ja,yo);function Oa(e){let n=tt.parts[e],t=tt.joints.find(a=>a.p1===e).frame.slice(0,3),o;if(e==="Head"){let a=[[0,-.52],[.5,-.52],[.585,-.485],[.62,-.405],[.625,-.34],[.625,.34],[.62,.405],[.585,.485],[.5,.52],[0,.52]];o=new q.LatheGeometry(a.map(([i,r])=>new q.Vector2(i,r)),36)}else o=new q.BoxGeometry(...n.size);return o.translate(...n.pos.map((a,i)=>a-t[i])),o}var Na=Object.fromEntries(Object.keys(tt.parts).slice(1).map(e=>[e,Oa(e)])),La=new q.MeshStandardMaterial({color:11382189,metalness:0,roughness:1}),ja=new Da,In=class{constructor(n){this.group=new q.Group,this.group.add(n.scene),this.meshes=[],this.parts={},this.was=[],this.pan=0,this.tilt=0,this.idle=0,this.time=0,this.mixer=new q.AnimationMixer(n.scene),this.clips=n.animations;for(let[t,o]of Object.keys(tt.parts).entries()){let a=n.scene.getObjectByName(o.replaceAll(" ","_"))||n.scene.getObjectByName(o);if(!a)throw Error("Missing Grug joint "+o);if(t===0){a.isMesh&&(a.material.visible=!1);continue}this.parts[o]=a;let i=a.isMesh?[a]:a.children.filter(s=>s.isMesh);if(!i.length)throw Error("Missing Grug geometry "+o);for(let s of i)s.frustumCulled=!1,s.material.map&&(s.material.map.anisotropy=4);let r=new q.Mesh(Na[o],La);r.visible=!1,a.add(r),this.meshes.push({node:a,grey:r,original:i})}this.setGray(!1),this.animate("Idle_Loop",0,!1)}setGray(n){if(n!==this.gray){this.gray=n;for(let{grey:t,original:o,node:a}of this.meshes){for(let i of o)i.material.visible=!n;t.visible=n}}}pose(n){let{d:t,dt:o,playing:a,world:i,calm:r,editPose:s,trackPoint:u}=n;if(r){this.idle=this.pan=this.tilt=0;return}let c=i.npc,k=i.player,m=!(a&&c.walk)&&t.idle!=="off"&&(!a||c.capable);this.idle=Ae(this.idle+(m?1:-1)*o*6,0,1),s||(this.time+=o*10*t.tempo);let y=s||_n(t.poses,this.time).p,h=Math.PI/180,x=(s?1:this.idle)*t.power*.01,v=u;if(a){let R=Math.atan2(k.x-c.x,k.z-c.z)-(this.group.rotation.y-Math.PI);v={len:Je(c,k),yaw:Math.atan2(Math.sin(R),Math.cos(R)),pitch:Math.atan2((k.y||0)-(c.y||0),Math.max(.01,Math.hypot(k.x-c.x,k.z-c.z)))}}let[p,g]=s||a&&!c.capable?[0,0]:eo(t,v),P=1-Math.exp(-o*t.response);this.pan+=(p-this.pan)*P,this.tilt+=(g-this.tilt)*P;let b=this.pan+y.turn*x*h,A=this.tilt+y.nod*x*h;t.track&&!s&&(b=Ae(b,-t.pan*h,t.pan*h),A=Ae(A,-t.tilt*h,t.tilt*h));function w(R,O,H,L,Y=0){let W=this.parts[R];this.was.push([W,W.position.clone(),W.quaternion.clone()]),W.position.y+=Y,W.quaternion.premultiply(new q.Quaternion().setFromEuler(new q.Euler(O,H,L,"YXZ")))}w.call(this,"Torso",0,0,x*h*y.lean,y.lift*x*.01),w.call(this,"Head",A,b,0);let F=y.right*x*h,T=y.left*x*h;w.call(this,"Right Arm",F,0,Math.abs(F)*.25),w.call(this,"Left Arm",T,0,-Math.abs(T)*.25)}animate(n,t,o,a=1){for(let[r,s,u]of this.was)r.position.copy(s),r.quaternion.copy(u);if(this.was.length=0,!n||o){this.active&&(this.mixer.stopAllAction(),this.active=null),this.name="",this.calm=o;return}let i=o?"Idle_Loop":n;if(this.name!==i||this.calm!==o){let r=this.active;this.active=this.mixer.clipAction(this.clips.find(s=>s.name===i)),(o||this.calm)&&this.mixer.stopAllAction(),r&&!o&&r!==this.active&&r.fadeOut(.14),this.active.reset().setEffectiveTimeScale(1).setEffectiveWeight(1),!o&&r&&this.calm===!1&&this.active.fadeIn(.14),this.active.play(),this.name=i,this.calm=o,this.mixer.update(0)}o||this.mixer.update(t*a)}locate(n,t,o,a){this.group.position.set(n.x,3+(n.y||0),n.z);let i=t-this.group.rotation.y;this.group.rotation.y+=Math.atan2(Math.sin(i),Math.cos(i))*(a?1:1-Math.exp(-o*14))}};function Va(){let e=document.createElement("canvas");e.width=e.height=96;let n=e.getContext("2d");n.fillStyle="#ededed",n.fillRect(0,0,96,96);for(let[t,o,a,i]of[[49,51,27,"#d9d9d9"],[47,45,27,"#fafafa"],[48,48,26,"#ebebeb"]])n.fillStyle=i,n.beginPath(),n.arc(t,o,a,0,zn),n.fill();return e}function Wa(e){let n=e.getContext("2d",{alpha:!1}),t=n.createPattern(Va(),"repeat"),o="";return function(i,r,s,u,c,k){let{w:m,h:y,x:h,y:x,s:v,sz:p}=i,g=[m,y,h,x,v,p,u,JSON.stringify(r),JSON.stringify(s),JSON.stringify(c),k,i.film?.matrixWorld.elements.join("/"),i.film?.fov].join(",");if(g===o)return;if(o=g,(e.width!==Math.round(m*u)||e.height!==Math.round(y*u))&&(e.width=Math.round(m*u),e.height=Math.round(y*u)),i.film)return To(n,i.film,m,y,r,u);n.setTransform(u,0,0,u,0,0),n.fillStyle="#ededed",n.fillRect(0,0,m,y),n.save(),n.translate(h,x),n.scale(v/96,p/96),n.fillStyle=t,n.fillRect(-h*96/v,-x*96/v,m*96/v,y*96/v),n.restore();let P=n.createLinearGradient(0,y*.01,0,y*.79);P.addColorStop(0,"rgba(237,237,237,.99)"),P.addColorStop(.48,"rgba(237,237,237,.52)"),P.addColorStop(1,"rgba(237,237,237,.10)"),n.fillStyle=P,n.fillRect(0,0,m,y);for(let[b,A,w]of s)n.beginPath(),n.ellipse(h+r[0][0]*v,x+r[0][1]*p,v*b,p*b,0,0,zn),n.strokeStyle=A,n.lineWidth=1.8,n.setLineDash(w),n.stroke(),n.setLineDash([]),n.globalAlpha=.05,n.fillStyle=A,n.fill(),n.globalAlpha=1;Un(n,i,c,k);for(let[b,A,w]of r){n.save(),n.translate(h+b*v,x+A*p),n.scale(v,p);let F=n.createRadialGradient(0,0,.28,0,0,2.65);F.addColorStop(0,"rgba(42,33,23,.22)"),F.addColorStop(.5,"rgba(42,33,23,.095)"),F.addColorStop(1,"rgba(42,33,23,0)"),n.fillStyle=F,n.fillRect(-3,-3,6,6),w&&(n.lineWidth=2/v,n.strokeStyle="#4d7820",n.beginPath(),n.arc(0,0,1.76,0,zn),n.stroke()),n.restore()}}}function Mo(e,n,t,o){let a=new q.Scene,i=new q.OrthographicCamera(-8,8,8,-8,.1,400),r=Wa(t),s=Po(),u,c,k=!0,m=1.75,y;function h(){if(!c){if(u){let E=n.cloneNode(!1);n.replaceWith(E),n=E,u.dispose(),u=null}c=bo(n),m=1.28,k=!0,e.dataset.renderer="canvas3d"}}try{let E=n.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!0});E?(u=new q.WebGLRenderer({canvas:n,context:E,alpha:!0,antialias:!0,preserveDrawingBuffer:!0}),u.setClearColor(0,0),u.outputColorSpace=q.SRGBColorSpace,e.dataset.renderer="webgl2",n.addEventListener("webglcontextlost",z=>{z.preventDefault(),h()},{once:!0})):h()}catch{h()}a.add(new q.HemisphereLight(16776439,15197414,1.83));for(let[E,z,N,te,ae]of[[-4,10,7,16776440,2.06],[9,3,6,15988479,.88],[1,5,-7,16775404,1.32]]){let oe=new q.DirectionalLight(te,ae);oe.position.set(E,z,N),a.add(oe)}let x=new Map;function v(E){return x.has(E)||x.set(E,Ia(E).then(z=>new In(z)).catch(z=>{throw x.delete(E),z})),x.get(E)}let p,g,P=0,b=!1,A=-1;async function w(E,z){if(E===A&&(!z||b))return;A=E,b=z;let N=++P;e.dataset.ready="loading";try{let[te,ae]=await Promise.all([v(E),z?v((E+1)%Ee.length):null]);if(N!==P)return;p&&a.remove(p.group),g&&a.remove(g.group),p=te,g=ae,a.add(p.group),ae&&a.add(ae.group),e.dataset.actor=Ee[E].name,e.dataset.ready="yes",y=null,o("")}catch(te){if(N!==P)return;A=-1,e.dataset.ready="no",o("The 3D preview could not load. Check your connection and reload the page."),console.error(te)}}let F=0,T=0,R={},O="";new ResizeObserver(()=>{k=!0}).observe(e);function L(E){let{playing:z,d:N,world:te,dt:ae,yaw:oe,gray:re,ranges:he,calm:ke,dialog:$,talking:Ye,cardH:Ce}=E,ze=Math.min(window.devicePixelRatio||1,m);if(k||!F||e.clientWidth!==F||e.clientHeight!==T){if(F=e.clientWidth,T=e.clientHeight,!F||!T)return;u&&(u.setPixelRatio(ze),u.setSize(F,T,!1)),c&&c.size(F,T,ze),k=!1,y=null}let{film:de,layout:ve,echo:ye}=E;if(!p||(z||de||ye)&&!g)return;let U=z?te.npc:{x:0,z:0},B=z?te.player:{x:0,z:de?6.4:0},fe=0,Fe=0,K,Z,Pe,ue,Xe,ot=[],Qe=(z?"play":"portrait")+ve+(de?"film":"")+(ye?"reply":""),De=$?Kt(F,T,ve,Ce,N.scene):null;p.group.visible=z||!ye||de;let at=y===null||O!==Qe;if(O=Qe,z){Z=.53;let _=B.x-U.x,Se=B.z-U.z,qe=$&&ve==="overhead"&&T>=Ce+150,it=$&&(ve==="top"||ve==="custom"&&De.y>.5),l=Math.min(Ce+(F<415?20:30),T*.7),f=qe?l+48:it?l:!$&&N.mode==="prompt"?107:$?41:68,D=$?qe||it?9:l:N.mode==="manual"?78:49,S=Math.max(T-f-D,Math.min(90,T*.32)),M=Math.max(15,Math.min(qe?44:29,Math.abs(_)*(qe?2:1)+6.8)),j=Math.max(9.7,Math.min(24,Math.abs(Se)*Math.sin(Z)+Math.abs(U.y||0)*Math.cos(Z)+8.4));K=Math.min(F/M,S/j);let I=Math.max(0,F/K/2-3.5),V=Math.max(0,(S/K-8)/Math.sin(Z)/2);fe=B.x-Ae(_*(qe?ye?0:1:.5),-I,I),Fe=B.z-Ae(Se*.5,-V,V),ue=f+S*.5,Xe=[[U.x,U.z,!1,U.y||0],[B.x,B.z,!0,0]],he&&(ot=[...N.track?[[N.lookRadius,"#357495",[2,5]]]:[],...N.follow?[[N.detect,"#6a58ae",[7,6]],[N.gap,"#b05826",[]]]:[],[N.radius,"#3b751e",[6,3]]]),Pe=2.55+(U.y||0)*.5,U.walk&&U.target!=null&&(U.heading=Math.atan2(_,Se));let J=U.heading||0;p.locate(U,Math.PI+J,ae,ke||at),g.locate(B,te.facing??0,ae,ke||at),g.setGray(!1),g.animate(B.walk?"Walk_Loop":"Idle_Loop",ae,ke,B.walk?1.55:1),g.group.visible=!0}else{Z=.125;let _=$?Math.min(T*.71,Ce+(F>416?18:11)):36,Se=T-_;K=Math.max(1,Math.min(F/6.9,(Se-8)/6.8,T/6.9)),ue=(["top","overhead"].includes(ve)&&$?_:0)+Se*.495+($?0:12),Pe=2.96,g&&(g.group.visible=de||ye,g.group.visible&&(g.locate(B,de?0:Math.PI+oe,ae,!0),g.setGray(!1),g.animate(ye?"Idle_Talking_Loop":"Idle_Loop",ae,ke,1))),Xe=de?[[0,0,!1],[B.x,B.z,!0]]:[[0,0,!1]],p.locate(U,Math.PI+(de?0:oe),ae,!0)}$&&ve==="custom"&&(z?(K=Math.max(1,Math.min(F*De.freeW/(Math.abs(B.x-U.x)+8),T*De.freeH/(Math.abs(B.z-U.z)*Math.sin(Z)+8.4))),fe=(B.x+U.x)*.5,Fe=(B.z+U.z)*.5):K=Math.max(1,Math.min((F*De.freeW-10)/6.9,(T*De.freeH-10)/6.8)),fe-=(De.x-.5)*F/K,ue=De.y*T),p.setGray(re);let Ve=z&&U.walk;if(p.animate(Ve?"Walk_Loop":Ye&&!E.editPose?"Idle_Talking_Loop":null,ae,ke,Ve?(U.speed||N.speed)/5:1),p.pose(E),de){let _=s.aim(E,F,T,U,B,p.group.rotation.y,g.group.rotation.y,{centerX:fe,centerY:Pe,centerZ:Fe,angle:Z,scale:K,yTop:ue});R={w:F,h:T,film:_.lens,bubble:!0},e.dataset.shot!==_.shot&&(e.dataset.shot=_.shot);let Se=_.progress<1?"blending":"framed";return e.dataset.phase!==Se&&(e.dataset.phase=Se),r(R,Xe,[],ze),u?u.render(a,_.lens):(a.updateMatrixWorld(!0),c.render(a,_.lens)),y="shot",R}s.stop(),e.dataset.shot&&(delete e.dataset.shot,delete e.dataset.phase);let rt=F/2-fe*K,ut=ue+Pe*K*Math.cos(Z)-Fe*K*Math.sin(Z),Re=K*Math.sin(Z);R={w:F,h:T,x:rt,y:ut,s:K,sz:Re,sy:K*Math.cos(Z),bubble:z&&$&&ve==="overhead"&&T>=Ce+150},r(R,Xe,ot,ze,z&&he&&!$&&N.patrol.enabled?N.patrol:null,U.route?.index);let _e=ke?[F,T,re,z,ye,rt,ut,K,p.group.rotation.y,g?.group.rotation.y,...Xe.flat()].join("|"):null;return(_e===null||_e!==y)&&(i.left=-F/K/2,i.right=F/K/2,i.top=ue/K,i.bottom=(ue-T)/K,i.position.set(fe,Pe+100*Math.sin(Z),Fe+100*Math.cos(Z)),i.lookAt(fe,Pe,Fe),i.updateProjectionMatrix(),u?u.render(a,i):(a.updateMatrixWorld(!0),i.updateMatrixWorld(!0),c.render(a,i))),y=_e,R}function Y(E,z,N=0){return R.film?En(R.film,F,T,E,z,N):[R.x+E*R.s,R.y+z*R.sz-N*R.sy]}function W(E,z){return R.film?So(R.film,F,T,E,z):{x:(E-R.x)/R.s,z:(z-R.y)/R.sz}}return{choose:w,render:L,point:Y,unproject:W,restartShot(){s.stop(),e.dataset.phase&&(e.dataset.phase="blending")},get software(){return!!c}}}var d=e=>document.getElementById(e);function Fo(e,n,t){let o=d("scene"),a=d("dialogue"),i=d("panel"),r=d("words"),s=d("buttons"),u=d("start"),c=matchMedia("(prefers-reduced-motion: reduce)"),k=()=>e().d.reduced||c.matches,m=Mo(o,d("world"),d("floor"),l=>{d("stageError").textContent=l,d("stageError").hidden=!l}),y=Cn(e().d),h=!1,x=!1,v=!0,p=!1,g=null,P=null,b=.3,A=null,w=null,F=new Set,T=0,R=!0,O=null,H=!1,L=0,Y=null,W=-1,E=new Set,z=new Set,N=new Set,te=()=>!!w&&e().d.scene.film&&!k()&&!H;function ae(){H=!1,L++}function oe(){te()&&(H=!0,d("viewBack").hidden=!0,d("filmStatus").textContent="Gameplay camera restored. Conversation continues.",document.activeElement===d("viewBack")&&o.focus({preventScroll:!0}))}let re=()=>performance.now()/1e3,he=(l,f)=>l.setAttribute("aria-pressed",String(f)),ke=()=>k()||e().d.transition==="none",$=l=>{d("spoken").textContent=l},Ye=l=>({auto:"Walk into range to start. Leave to reset.",manual:"Walk into range and tap the talk button.",prompt:"Get close, then press "+l.key+" or tap the prompt."})[l.mode];new IntersectionObserver(l=>{R=l.at(-1).isIntersecting,R||Ve()}).observe(o);function ze(){h?d("hint").textContent="Move with WASD, arrows or the pad.":e().d.scene.film&&k()?d("hint").textContent="Reduce motion keeps the normal view.":e().d.scene.film&&!k()?d("hint").textContent=e().d.scene.shot==="custom"?"Drag to orbit. Pick a reply to continue.":"Pick a reply or use Exit shot to return.":e().d.track?d("hint").textContent="Point to aim the head. Drag to turn.":d("hint").textContent="Drag to turn. Pick a reply to continue."}function de(){d("roster").replaceChildren(...Ee.map((l,f)=>{let D=document.createElement("button");return D.className="actor",D.dataset.actor=f,D.innerHTML='<img src="'+Ao(f)+'" alt=""><span><b>'+l.name+"</b><small>"+l.role+"</small></span>",D.addEventListener("click",()=>{n(f),D.focus({preventScroll:!0})}),D}))}de();function ve(){let{d:l}=e();for(let f of d("roster").children)he(f,+f.dataset.actor===l.actor);m.choose(l.actor,h||l.scene.film||l.scene.echo!=="off"),d("npcTag").textContent=l.speaker||"NPC",d("exportNote").textContent=x?"This is the gray Studio rig.":"Studio gets a gray rig with your dialogue.",d("appearance").querySelector("span").textContent=x?"Show cast":"Gray NPC",he(d("appearance"),x)}function ye(){let{d:l}=e();Jt(a,l.font);for(let[f,D]of Object.entries(l.colors))o.style.setProperty("--"+f,D);o.style.setProperty("--size",l.size+"px"),o.style.setProperty("--corner",l.corner+"px"),o.style.setProperty("--replyRadius",Math.floor(l.corner*.66)+"px"),d("name").textContent=w?.reply?"You":l.speaker||"NPC",o.dataset.layout=w?.reply?l.scene.echo:l.layout,o.dataset.trigger=l.mode,d("legend").innerHTML="<span>Talk "+l.radius+"</span>"+(l.follow?'<span class="stopRing">Stop '+l.gap+'</span><span class="followRing">Follow '+l.detect+"</span>":"")+(l.track?'<span class="trackRing">Look '+l.lookRadius+"</span>":"")+"<small>1 stud per dot</small>",d("legend").hidden=!h||!v,d("walkHelp").textContent=Ye(l),ze()}function U(l=!1){if(O&&O.cancel(),O=null,ke())return null;let f=e().d,D={opacity:0,transform:{pop:"scale(.84)",slide:"translateY(22px)",fade:"none"}[f.transition]},S={opacity:1,transform:"none"};return O=i.animate(l?[S,D]:[D,S],{duration:f.duration,easing:l?"cubic-bezier(.333,0,.666,.333)":"cubic-bezier(.333,1,.666,1)",fill:"both"}),O}function B(l=!1){if(!w&&!l)return;h&&w&&(y.readyAt=re()+e().d.cool),w=null,W=-1,d("viewBack").hidden=!0,d("filmStatus").textContent="",d("spoken").textContent="";let f=l?null:U(!0);f?f.onfinish=()=>{!w&&f===O&&(a.hidden=!0,O.cancel(),O=null)}:(O&&O.cancel(),O=null,a.hidden=!0),a.contains(document.activeElement)&&o.focus({preventScroll:!0})}function fe(l=!1){let f=w;if(!f?.reply||re()<f.next)return;let D=f.reply.to;D?Z(D,!0):B(),l&&w&&w!==f&&(d("skip").hidden?s.firstElementChild:d("skip"))?.focus({preventScroll:!0})}function Fe(l,f){let D=e().d.scene;w={id:l.id,n:l.n,reply:f,done:!0,start:re(),next:re()+.14,until:re()+D.linger/1e3},d("name").textContent="You",d("skip").hidden=!1,d("skip").textContent="Next",r.textContent=f.text||"Write a reply",r.style.transform="none",r.style.color=e().d.colors.ink,d("speech").scrollTop=0,s.replaceChildren(),s.hidden=!0,W=-1,$("You. "+r.textContent),U()}function K(l){let f=w;!f||f.done||(f.done=!0,f.next=re()+(l?.instant?0:.14),r.textContent=f.text,d("skip").hidden=!0,s.hidden=!1,s.style.visibility="",s.inert=!1,s.replaceChildren(...f.options.map((D,S)=>{let M=document.createElement("button");return M.className="reply",M.dir="auto",M.textContent=D.text||"Write a reply",M.dataset.to=String(D.to),M.onclick=()=>{if(w!==f||re()<f.next)return;if(h&&Je(y.npc,y.player)>e().d.radius+1){B(!0);return}let j=document.activeElement===M&&M.matches(":focus-visible");e().d.scene.echo!=="off"&&f.n.replies.includes(D)?Fe(f,D):D.to?Z(D.to,!0):B(),j&&w&&(d("skip").hidden?s.firstElementChild:d("skip"))?.focus({preventScroll:!0})},M})),l?.type==="click"&&document.activeElement===d("skip")&&s.firstElementChild?.focus({preventScroll:!0}),$((e().d.speaker||"NPC")+". "+f.text))}function Z(l,f=!0,D=!1){let{d:S}=e(),M=S.lines.find(J=>J.id===l);if(!M)return B(!0);D&&(F.clear(),ae()),W=-1,d("skip").textContent="Skip",F.add(l);let j=M.text||"Write a line for your NPC.",I=ao(j),V=[];I.forEach((J,Q)=>{(S.reveal==="type"||/\s/u.test(J))&&V.push(Q+1)}),V.at(-1)!==I.length&&V.push(I.length),w={id:l,text:j,start:re(),n:M,options:no(M,F),done:!1,pieces:I,step:V,shown:-1},a.hidden=!1,u.hidden=!0,a.dataset.line=l,s.hidden=!1,s.style.visibility="hidden",s.inert=!0,s.replaceChildren(...w.options.map(J=>{let Q=document.createElement("span");return Q.className="reply",Q.dir="auto",Q.textContent=J.text||"Write a reply",Q})),d("skip").hidden=!1,d("speech").scrollTop=0,r.textContent="",r.style.transform="none",r.style.color=M.fx==="accent"?S.colors.accent:S.colors.ink,d("name").textContent=S.speaker||"NPC",f?U():O&&(O.cancel(),O=null),!f||k()||S.reveal==="instant"?K({instant:!f}):Pe(re())}function Pe(l){let f=w;if(!f)return;let{d:D}=e();if(f.reply){l>=f.until&&fe(document.activeElement===d("skip"));return}let S=l-f.start;if(!f.done){let I=Math.floor(S*D.rate/(D.reveal==="word"?5:1));if(I>=f.step.length||k())K();else if(f.shown!==I){let V=I>0?f.step[I-1]:0,J=document.createElement("span");J.style.visibility="hidden",J.setAttribute("aria-hidden","true"),J.textContent=f.pieces.slice(V).join(""),r.replaceChildren(f.pieces.slice(0,V).join(""),J),f.shown=I}}let M=D.amount,j=k()?"plain":f.n.fx;r.style.transform=j==="float"?"translateY("+Math.sin(S*5)*M+"px)":j==="shake"?"translate("+Math.sin(S*30)*M*.6+"px,"+Math.cos(S*23)*M*.35+"px)":"none",r.style.color=j==="pulse"?"color-mix(in srgb, "+D.colors.accent+" "+(1-Math.cos(S*4))*50+"%, "+D.colors.ink+")":f.n.fx==="accent"?D.colors.accent:D.colors.ink}function ue(){let{d:l}=e();h&&(w||re()<y.readyAt||Je(y.npc,y.player)>l.radius)||(y.autoArmed=!1,Z(l.start,!0,!0))}function Xe(l,f,D){let{d:S}=e(),M=y.player,j=y.npc,I=be=>Number(N.has(be)||E.has(be)),V=I("right")-I("left"),J=I("down")-I("up");if(V||J){g=null;for(let be of _.values())be.used=!0}if(g?.approach&&S.patrol.enabled){let be=Math.max(2.5,Math.min(6,S.radius-1.2));if(Je(j,M)<=be+.2)g=null;else{let kt=M.x-j.x,It=M.z-j.z,Ot=Math.max(.01,Math.hypot(kt,It));g.x=j.x+be*kt/Ot,g.z=j.z+be*It/Ot}}g?.approach&&S.follow&&Je(j,M)<=Math.min(S.radius-.5,Math.max(4,S.gap+.14))&&(g=null),g?.leaving&&Je(j,M)>Math.max(S.follow?S.detect:0,S.radius)+2&&(g=null),g&&(V=g.x-M.x,J=g.z-M.z);let Q=Math.hypot(V,J);if(M.walk=Q>.001,M.walk){let be=g?Math.min(l*16,Q):l*16;M.x+=V/Q*be,M.z+=J/Q*be,y.facing=Math.atan2(-V,-J),g&&be===Q&&(g=null)}ro(j,[M],S,l,!!w);let se=Je(j,M);y.inside=se<=S.radius,se>S.radius+1&&(w&&B(!0),y.autoArmed=!0);let me=f>=y.readyAt;if(S.mode==="auto"&&y.inside&&y.autoArmed&&me&&!w&&ue(),!D)return;let Ke=se.toFixed(1)+" studs";d("dist").textContent!==Ke&&(d("dist").textContent=Ke);let st=w?Ke+" · "+(w.reply?"Next skips the pause.":te()?"Exit shot keeps dialogue open.":"Walk away to end."):Ye(S);d("walkHelp").textContent!==st&&(d("walkHelp").textContent=st);let Gt=w?"Talking":me?S.follow||S.patrol.enabled?j.status:y.inside&&S.mode!=="auto"?"In range":j.status:"Waiting";d("activity").textContent!==Gt&&(d("activity").textContent=Gt);let wt=y.inside&&!w&&me&&S.mode!=="auto"&&a.hidden;if(wt){let be=S.mode==="prompt"?S.key:"";if(u.dataset.key!==be||u.dataset.action!==S.action||u.dataset.name!==S.speaker){if(u.replaceChildren(),be){let Ot=document.createElement("kbd");Ot.textContent=be,u.append(Ot)}let kt=document.createElement("span");kt.textContent=S.action||"Talk";let It=document.createElement("small");It.textContent=S.speaker||"NPC",kt.append(It),u.append(kt),u.dataset.key=be,u.dataset.action=S.action,u.dataset.name=S.speaker}}u.hidden=!wt,d("playerTag").hidden=!!w,d("npcTag").hidden=!!w||wt;let xt=d("controlHint"),cn=w?"":me?y.inside?S.mode==="auto"&&!y.autoArmed?"Walk away to talk again":"":"Move "+Math.ceil(se-S.radius)+" studs closer":"Ready in "+Math.ceil(y.readyAt-f)+"s";xt.textContent!==cn&&(xt.textContent=cn),xt.hidden=!cn}function ot(l){let f=h?y.npc:{x:0,z:0},D=h?y.player:{x:0,z:6.4},[S,M]=m.point(f.x,f.z,6.5+(f.y||0)),[j,I]=m.point(D.x,D.z,6.45),V=(Q,se,me)=>{Q.style.left=se+"px",Q.style.top=me+"px"};if(V(d("npcTag"),S,M),V(d("playerTag"),j,I),(S<0||S>l.w||M<0||M>l.h)&&!w?(d("npcTag").hidden=!1,d("npcTag").textContent=(S<12?"Left · ":S>l.w-12?"Right · ":M<12?"Ahead · ":"Back · ")+(e().d.speaker||"NPC"),V(d("npcTag"),Ae(S,76,l.w-76),Ae(M,80,l.h-8))):d("npcTag").textContent!==(e().d.speaker||"NPC")&&(d("npcTag").textContent=e().d.speaker||"NPC"),!u.hidden&&e().d.mode==="prompt"){let Q=u.offsetWidth/2;V(u,Ae(S,Q+4,l.w-Q-4),Ae(M-6,104,l.h-60))}else u.style.left&&(u.style.left="",u.style.top="");if(!a.hidden&&o.dataset.layout==="overhead"){let Q=a.offsetWidth/2,se=a.offsetHeight,me=w?.reply?D:f,[Ke,st,Gt=!0]=m.point(me.x,me.z,l.film?5.87:6.5),wt=l.bubble&&Gt&&st>=se+(l.film?12:55)&&st<l.h&&Ke>8&&Ke<l.w-8;if(a.classList.toggle("fallback",!wt),wt){let xt=Ae(Ke,Q+6,l.w-Q-6);a.style.setProperty("--tail",Ae(Ke-xt+Q,22,Q*2-22)+"px"),a.style.left="clamp(min(50%, 11.875rem), "+xt+"px, max(50%, 100% - 11.875rem))",a.style.top="clamp(4px, "+(st-se-3)+"px, 100% - "+(se+9)+"px)"}else a.style.left="",a.style.top=""}else a.style.left="",a.style.top="",a.classList.remove("fallback")}function Qe(){o.dataset.layout==="overhead"&&(a.style.left=a.style.top="",a.style.removeProperty("--tail")),!u.hidden&&e().d.mode==="prompt"&&(u.style.left="50%",u.style.top="50%")}window.addEventListener("resize",Qe),new ResizeObserver(Qe).observe(o);function De(l){if(requestAnimationFrame(De),document.hidden||!R||document.querySelector("dialog[open]")){T=0;return}if(T&&l-T<(m.software?39:1e3/55))return;let f=T?Math.min((l-T)/1e3,.25):.016;T=l;let D=l/1e3;if(h&&Se(),h){let se=f;for(;se>1e-5;){let me=Math.min(.016666666666666666,se);se-=me,Xe(me,D,se<=1e-5)}}Pe(D),h&&w&&k()&&(H=!0);let{d:S,editPose:M}=e(),j=!!w?.reply,I=te(),V=j?S.scene.echo:S.layout;for(let[se,me]of Object.entries({layout:V,role:j?"player":"npc",film:I,plan:w?V:"",userAngle:I&&S.scene.shot==="custom"&&!h}))o.dataset[se]!==String(me)&&(o.dataset[se]=me);if(d("viewBack").hidden===I&&(d("viewBack").hidden=!I),V==="custom"){let se=qt(o.clientWidth,o.clientHeight,S.scene);for(let me of["x","y","w","h"]){let Ke="--custom"+me.toUpperCase(),st=se[me]+"px";a.style.getPropertyValue(Ke)!==st&&a.style.setProperty(Ke,st)}}!h&&!I&&(a.style.left||a.classList.contains("fallback"))&&(a.style.left=a.style.top="",a.style.removeProperty("--tail"),a.classList.remove("fallback"));let J=a.hidden?0:a.offsetHeight,Q=m.render({playing:h,d:S,world:y,dt:f,yaw:b,gray:x,ranges:v,calm:k(),dialog:!a.hidden,talking:w&&!w.done,cardH:J,editPose:h?null:M,trackPoint:P,layout:V,film:I,echo:j,take:L});Q&&(h||I)&&ot(Q),S.patrol.enabled&&Zn(y.npc,h,w)}function at(l=!0){let{d:f,id:D}=e();ve(),ye(),!h&&l&&Z(D,!1,!0),h&&l&&w&&Z(f.lines.some(S=>S.id===w.id)?w.id:f.start,!1,!1)}function Ve(){E.clear(),z.clear(),Y&&t(null),Y=null,N.clear(),_.clear(),g=null,A=null;for(let l of document.querySelectorAll("[data-dir]"))l.classList.remove("pressed")}function rt(){B(!0),Ve(),y=Cn(e().d),d("noRig").hidden=!0}function ut(){o.focus({preventScroll:!0});let l=d("live").getBoundingClientRect();(l.top<0||l.bottom>innerHeight)&&d("live").scrollIntoView({block:"start",behavior:k()?"instant":"smooth"})}function Re(l,f=!0){B(!0),Ve(),h=l,o.dataset.play=String(l),d("live").dataset.play=String(l),he(d("closeUp"),!l),he(d("play"),l),d("hud").hidden=d("walkTools").hidden=!l,u.hidden=d("playerTag").hidden=d("npcTag").hidden=d("controlHint").hidden=!0,d("replay").querySelector("span").textContent=l?"Restart":"Replay",d("replay").title=l?"Reset both characters":"Replay the opening line",d("replay").setAttribute("aria-label",l?"Restart play test":"Replay dialogue"),o.setAttribute("aria-label",l?"3D play test. Walk with WASD or arrow keys.":"3D character preview. Turn with left and right arrows."),a.classList.remove("fallback"),a.style.removeProperty("--tail"),a.style.left=a.style.top="",rt(),at(),f&&ut()}let _e={w:"up",s:"down",a:"left",d:"right",arrowleft:"left",arrowright:"right",arrowup:"up",arrowdown:"down"},_=new Map;function Se(){E.clear();let l;try{l=Array.from(navigator.getGamepads?.()||[]).find(I=>I&&I.mapping==="standard"&&I.connected)}catch{return}if(!l||document.activeElement?.closest("input,select,textarea,dialog")||!document.hasFocus()){z.clear();return}let[f,D]=l.axes;Math.abs(f)>.35&&E.add(f>0?"right":"left"),Math.abs(D)>.35&&E.add(D>0?"down":"up");let S=I=>!!l.buttons[I]?.pressed,M=I=>S(I)&&!z.has(I),j=[...s.querySelectorAll("button.reply")];if(w){if(M(1))B();else if(M(3))oe();else if(M(0))w.reply?fe():w.done?j[Math.max(0,W)]?.click():K();else if(j.length&&(M(12)||M(13)||M(14)||M(15))){let I=M(12)||M(14)?-1:1;W=W<0?I===1?0:j.length-1:(W+I+j.length)%j.length,j[W].focus({preventScroll:!0});let V=j[W].getBoundingClientRect(),J=d("speech").getBoundingClientRect();V.bottom>J.bottom?d("speech").scrollTop+=V.bottom-J.bottom+4:V.top<J.top&&(d("speech").scrollTop-=J.top-V.top+4)}}else M(2)&&!u.hidden&&ue(),["up","down","left","right"].forEach((I,V)=>{S(V+12)&&E.add(I)});j.forEach((I,V)=>I.classList.toggle("padFocus",V===W)),z.clear(),l.buttons.forEach((I,V)=>{I.pressed&&z.add(V)})}for(let l of document.querySelectorAll("[data-dir]")){let f=l.dataset.dir,D=()=>{let M=y.player;g={x:M.x+(f==="right"?1:f==="left"?-1:0),z:M.z+(f==="down"?1:f==="up"?-1:0)}};l.addEventListener("pointerdown",M=>{M.button||!h||(M.preventDefault(),l.setPointerCapture(M.pointerId),_.set(M.pointerId,{dir:f,used:!1}),l.classList.add("pressed"),N.add(f),g=null)});let S=M=>{let j=_.get(M.pointerId);N.delete(f),l.classList.remove("pressed"),_.delete(M.pointerId),h&&j&&!j.used&&["mouseup","pointerup"].includes(M.type)&&D()};for(let M of["pointerup","pointercancel","lostpointercapture"])l.addEventListener(M,S);l.addEventListener("mousedown",M=>{M.button||_.size||N.has(f)||!h||(_.set(void 0,{dir:f,used:!1}),N.add(f),l.classList.add("pressed"),g=null,window.addEventListener("mouseup",S,{once:!0}))}),l.onclick=M=>{!M.detail&&h&&D()}}window.addEventListener("keydown",l=>{if(l.ctrlKey||l.metaKey||l.altKey||l.target.closest("input,textarea,select,dialog,[contenteditable]")||d("modal").open)return;let f=l.key.toLowerCase(),D=_e[f];if(R){if(f==="escape"&&p){te()&&oe(),it(!1);return}if(!h&&l.target===o&&(f==="arrowleft"||f==="arrowright")){te()?e().d.scene.shot==="custom"&&(t("orbit",{orbit:Ae(e().d.scene.orbit+(f==="arrowleft"?-5:5),-180,180)}),t(null)):b+=f==="arrowleft"?-.18:.18,l.preventDefault();return}if(h&&D){l.preventDefault(),N.add(D),g=null;return}if(!l.repeat){if(h&&!u.hidden&&e().d.mode==="prompt"&&f===e().d.key.toLowerCase()){l.preventDefault(),ue();return}(h||o.contains(l.target))&&(w&&(f==="escape"||f==="backspace")?(l.preventDefault(),B()):w&&f==="v"?(l.preventDefault(),oe()):w?.reply&&(f===" "||f==="enter")&&l.target.tagName!=="BUTTON"?(l.preventDefault(),fe(!0)):w&&!w.done&&(f===" "||f==="enter")&&l.target.tagName!=="BUTTON"?(l.preventDefault(),K()):w?.done&&/^[1-4]$/.test(f)&&s.children[Number(f)-1]?.click())}}}),window.addEventListener("keyup",l=>N.delete(_e[l.key.toLowerCase()]));let qe=()=>{Ve(),h&&w&&oe()};window.addEventListener("blur",qe),document.addEventListener("visibilitychange",()=>{document.hidden&&qe()}),document.addEventListener("focusin",l=>{l.target.closest("input,select,textarea,dialog")&&Ve()}),o.addEventListener("pointerdown",l=>{if(l.button!==0||l.target.closest("button")||Y||!l.isPrimary)return;let f=e().d.scene;if(!h&&o.dataset.layout==="custom"&&l.target.closest("#panelHandle")){l.preventDefault(),Y={type:"panel",id:l.pointerId,x:l.clientX,y:l.clientY,r:qt(o.clientWidth,o.clientHeight,f),xPct:f.xPct,yPct:f.yPct},o.setPointerCapture(l.pointerId);return}if(!l.target.closest("#dialogue")){if(!h&&te()){f.shot==="custom"&&(Y={type:"orbit",id:l.pointerId,x:l.clientX,y:l.clientY,orbit:f.orbit,pitch:f.pitch},o.setPointerCapture(l.pointerId));return}if(h){let D=o.getBoundingClientRect(),S=m.unproject(l.clientX-D.left,l.clientY-D.top);Number.isFinite(S.x)&&Number.isFinite(S.z)&&(g=S)}else A={x:l.clientX,yaw:b},o.setPointerCapture(l.pointerId)}}),o.addEventListener("pointermove",l=>{if(h)return;if(Y&&Y.id===l.pointerId){let D=l.clientX-Y.x,S=l.clientY-Y.y,M=(j,I,V,J)=>Ae(Math.round(j+I),V,J);if(Y.type==="panel"){let{spanX:j,spanY:I}=Y.r;t("panel",{xPct:j?M(Y.xPct,D*100/j,0,100):Y.xPct,yPct:I?M(Y.yPct,S*100/I,0,100):Y.yPct})}else t("orbit",{orbit:M(Y.orbit,-D*.52,-180,180),pitch:M(Y.pitch,S*.24,-30,55)});return}if(A){b=A.yaw+(l.clientX-A.x)*.014;return}let f=o.getBoundingClientRect();P={yaw:((l.clientX-f.left)/f.width-.5)*2.5,pitch:(.32-(l.clientY-f.top)/f.height)*1.5,len:5}});for(let l of["pointerup","pointercancel","lostpointercapture"])o.addEventListener(l,f=>{A=null,Y?.id===f.pointerId&&(t(null),Y=null)});o.addEventListener("pointerleave",()=>{P=null});function it(l){p=l;let f=d("expand");he(f,l),f.title=l?"Exit expanded view":"Expand preview",f.setAttribute("aria-label",f.title),f.textContent=l?"Exit":"Expand";for(let D of document.querySelectorAll(".top,.heading,#editor,.fileBar"))D.inert=l;document.body.classList.toggle("expanded",l),l?o.focus():f.focus({preventScroll:!0})}return d("expand").onclick=()=>it(!p),d("play").onclick=()=>Re(!0),d("closeUp").onclick=()=>Re(!1),d("see").onclick=()=>Re(!1),d("test").onclick=()=>Re(!0),d("skip").onclick=l=>w?.reply?fe(!0):K(l),d("viewBack").onclick=oe,d("end").onclick=()=>B(),d("start").onclick=ue,d("replay").onclick=()=>{h?rt():(b=.3,m.restartShot(),Z(e().d.start,!0,!0))},d("appearance").onclick=()=>{x=!x,ve()},d("rings").onclick=()=>{v=!v,he(d("rings"),v),ye()},d("approach").onclick=()=>{let l=y,f=e().d,D=Math.max(3,Math.min(8,f.radius-2)),S=D*.64;g={x:l.npc.x+S,z:l.npc.z+Math.sqrt(D*D-S*S),approach:!0}},d("retreat").onclick=()=>{let l=y,f=e().d;g={leaving:!0,x:l.player.x,z:Math.max(l.npc.z,l.player.z)+(f.follow?Math.max(f.detect,f.radius)*16/(16-f.speed):f.radius)+4}},Re(!1,!1),requestAnimationFrame(De),{refresh:at,allowShot:ae,stopWalking:Ve,mode:Re,show:Z,close:B,get playing(){return h},focusScene:ut,resetWalk:rt,replayLine(){h&&Re(!1,!1),m.restartShot(),Z(e().id,!0,!0)},get reduced(){return k()},setRig(l){y.npc.capable=l,d("noRig").hidden=l},get rig(){return y.npc.capable}}}function Do(e){return'<section id="practice" class="tree" aria-label="Practice moving a part in Explorer"><div class="treeHeader split"><span>Explorer practice</span><button id="tryAgain" class="textLink" hidden>Reset</button></div><div class="treeRow" style="--depth:0"><b>Workspace</b></div><div class="treeRow" style="--depth:1"><b>DialogueNPC</b><small>Gray demo</small></div><div id="practiceFrom"><button id="movePart" class="treeRow chosen" style="--depth:2" aria-pressed="false" title="Pick up the invisible dialogue part"><b>GrugDialogue</b><small>Invisible Part</small></button></div><div id="practiceTo"><button class="treeRow" id="dropModel" style="--depth:1" aria-label="Move only the dialogue part into YourNPC"><b>YourNPC</b><small>Drop on this model</small></button><div class="treeRow" style="--depth:2"><b>Humanoid</b></div><div class="treeRow" style="--depth:2"><b>HumanoidRootPart</b><small>'+(e?"Unanchored":"Body can stay anchored")+'</small></div><div class="treeRow" style="--depth:2"><b>Head, body &amp; joints</b></div></div><p id="practiceHint" role="status">Try it here. Drag the green part onto YourNPC, or tap each one in order.</p></section>'}function Ro(){let e=p=>document.getElementById(p),n=e("practice");if(!n)return;let t=e("movePart"),o=e("dropModel"),a=e("practiceFrom"),i=e("practiceTo"),r=e("practiceHint"),s=e("tryAgain"),u=r.textContent,c=null,k=!1,m=!1;function y(p){m=p,t.setAttribute("aria-pressed",String(p)),n.classList.toggle("selected",p),r.textContent=p?"Now choose YourNPC. The part carries your scripts and settings.":u}function h(p){k!==p&&(k=p,y(!1),(p?i:a).append(t),t.disabled=o.disabled=p,t.querySelector("small").textContent=p?"Under YourNPC":"Invisible Part",o.querySelector("small").textContent=p?"Model":"Drop on this model",s.hidden=!p,n.classList.toggle("complete",p),r.textContent=p?"Right spot! In Studio, repeat this move with Play stopped. Then press Play to link the part.":u,(p?s:t).focus({preventScroll:!0}))}t.addEventListener("click",()=>{k||y(!m)}),o.onclick=()=>{m?h(!0):(y(!0),t.focus({preventScroll:!0}))},s.onclick=()=>h(!1);function x(p){let g=o.getBoundingClientRect();return p.clientX>=g.left-4&&p.clientX<=g.right+4&&p.clientY>=g.top-5&&p.clientY<=g.bottom+5}t.onpointerdown=p=>{p.button||c||k||(c={x:p.clientX,y:p.clientY,id:p.pointerId},t.setPointerCapture(p.pointerId))},t.onpointermove=p=>{if(!c||p.pointerId!==c.id)return;let g=p.clientX-c.x,P=p.clientY-c.y;!c.started&&Math.hypot(g,P)<4||(c.started=!0,m||y(!0),t.classList.add("lifted"),t.style.transform="translate("+g+"px,"+(P-16)+"px) rotate(-2deg)",o.classList.toggle("over",x(p)))};function v(p){if(!c||c.id!==p.pointerId)return;let g=c.started;c=null,t.classList.remove("lifted"),t.style.transform="",o.classList.remove("over"),g&&((p.type==="pointerup"||p.type==="mouseup")&&x(p)?h(!0):y(!1))}for(let p of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(p,v);t.onmousedown=p=>{c||k||p.button||(c={x:p.clientX,y:p.clientY,id:void 0})},n.addEventListener("mousemove",p=>{c&&c.id===void 0&&t.onpointermove(p)}),n.addEventListener("mouseup",v),n.addEventListener("mouseleave",p=>{c&&c.id===void 0&&v(p)})}function Eo(e,n,t,o){let a=d("modal"),i=d("modalBody"),r,s=(v,p,g="g-btn")=>'<button class="'+g+'" data-guide="'+v+'">'+p+"</button>";function u(){a.close(),r?.focus?.({preventScroll:!0})}function c(v,p){n.stopWalking(),d("modalTitle").textContent=v,i.innerHTML=p,a.open||(r=document.activeElement,a.showModal()),a.scrollTop=0,i.scrollTop=0}d("dismiss").onclick=u,a.addEventListener("click",v=>{if(v.target!==a)return;let p=a.getBoundingClientRect();(v.clientX<p.left||v.clientX>p.right||v.clientY<p.top||v.clientY>p.bottom)&&u()});function k(v,p,g,P){c(v,"<p>"+et(p)+'</p><div class="modalActions row">'+s("close","Cancel","g-btn g-btn--ghost")+s("yes",et(g),"g-btn g-btn--ink")+"</div>"),i.querySelector("[data-guide=yes]").onclick=()=>{u(),P()}}function m(v="demo",p=""){let g=e().d,P=g.follow||g.patrol.enabled,b=g.patrol.enabled?"<h4>Set the patrol route</h4><p>With Play stopped, expand <b>GrugDialogue</b>, then <b>PatrolRoute</b>. Select <b>Point01</b> and edit <b>Value</b> in Properties. For level ground 12 studs along X, use <b>12, 0, 0</b>. Expand the point and set <b>WaitSeconds</b> to 2 for a two-second pause.</p><p>Your "+g.patrol.points.length+" numbered points use world-axis offsets from the root at the start of Play. Y is height. Move the rig to move the whole route. Keep the names in order and give the NPC walkable ground.</p><p>Talking pauses the NPC. "+(g.follow?"A nearby player takes priority until they leave detection range. The NPC returns to its interrupted point. ":"")+"The browser connects points directly. Roblox plans around obstacles. In Play, check <b>RigStatus</b> if a point stays blocked.</p>":"",A={prompt:"Press "+g.key+", use gamepad X or tap the prompt.",manual:"Click or tap the talk button.",auto:"Walk into range. Step outside before starting again."}[g.mode],w=p?'<div class="notice row"><span><b>'+p+"</b> · Check your downloads.</span></div>":"",F='<div class="g-seg guideNav" role="group" aria-label="Setup choices">'+[["demo","Gray NPC"],["rig","My NPC"],["help","Troubleshoot"]].map(([R,O])=>'<button data-guide="'+R+'" aria-pressed="'+(v===R)+'">'+O+"</button>").join("")+"</div>",T="";v==="demo"?T='<h3>Use the gray NPC</h3><ol class="steps"><li><b>Import the file.</b> In Roblox Studio, stop Play and open Explorer. Right-click <b>Workspace</b> and choose <b>Insert → Import Roblox Model</b>. Some versions call it <b>Insert from File</b>. Pick <b>DialogueNPC.rbxmx</b>.</li><li><b>Place the whole model.</b> Move <b>DialogueNPC</b> onto a flat baseplate near your spawn. The three outfits are browser examples. The Studio rig is gray.</li><li><b>Press Play.</b> Walk within <b>'+g.radius+" studs</b>. "+A+' Use Skip for the full line. Move away or tap End to close.</li></ol><p class="note">'+(P?"Movement is on. The demo root comes unanchored and the server controls movement.":"This demo stays put. Only its root is anchored.")+" Keep all scripts inside the invisible part. No extra installer or script placement is needed.</p>"+b+(g.scene.film?'<p class="small">This conversation uses the cutscene camera. Use <b>Exit shot</b> or V to restore your view. '+s("shotHelp","Camera tips","textLink")+"</p>":"")+'<details class="rigGuide"><summary>See the Explorer layout</summary>'+An(P,!1,!0)+'</details><div class="modalActions row">'+s("rig","Use my own NPC","g-btn g-btn--ghost")+s(p?"close":"full",p?"Got it":"Export NPC","g-btn g-btn--brand")+"</div>":v==="rig"?T="<h3>Move one part into your NPC</h3><p>Stop Play. In Explorer, expand <b>DialogueNPC</b>. Drag just <b>GrugDialogue</b> onto your NPC’s <b>Model</b> name. Keep its children inside.</p>"+Do(P)+'<p class="small">Have the part-only file? Right-click your NPC model. Choose <b>Insert → Import Roblox Model</b> and open <b>GrugDialogue.rbxmx</b>. Use one part per NPC.</p><h4>Let the script attach it</h4><p>Leave the part anchored while editing. On Play, it unanchors itself, moves above the head and welds to the root. No manual weld is needed. It never anchors your rig.</p><h4>For a moving NPC</h4><p>Use a complete, living rig with a <b>Humanoid</b>, an unanchored <b>HumanoidRootPart</b>, working joints and a walkable floor. Enable Waypoint patrol or Follow before export. Remove competing movement scripts from a test copy.</p>'+b+'<h4>Head tracking and idle poses</h4><p>In the NPC tab, turn on <b>Head follows player</b>, then set the distance and turn limits. Choose an idle loop and use <b>Edit poses</b> for a custom sequence. These are local joint offsets. They leave your Animator’s tracks playing and need no AnimationId. Reduce motion turns these effects off.</p><p>Use standard R6 or R15 <b>Motor6D</b> joints, or compatible kinematic <b>AnimationConstraint</b> joints. For tracking, Neck links Torso or UpperTorso to Head. R15 setups vary. Check your own rig in Play.</p><h4>For a stationary prop</h4><p>Turn off Waypoint patrol, Follow, head tracking and idle poses. In Workspace, select GrugDialogue and use Move to put it one stud above the prop. Its talk point is three studs below the part.</p><div class="modalActions row">'+s("help","Check my rig","g-btn g-btn--ghost")+s(p?"close":"part",p?"Got it":"Export part only","g-btn g-btn--brand")+"</div>":T="<h3>Check your setup</h3><p>In Play, open <b>GrugDialogue → RigStatus → Value</b> in Properties. Studio also shows a nearby setup hint for incompatible rigs.</p><h4>No talk button</h4><p>Use <b>Play</b> with a test player. Check the distance and selected trigger. For a prompt, face the NPC with a clear view above its head. A wall or another prompt using the same key can hide it. For Automatic, leave the range and walk back in. Keep the scripts inside GrugDialogue.</p><h4>Camera stays put</h4><p>Turn on Use cutscene camera before exporting. Leave CutsceneCamera disabled in the part. A temporary copy runs in your PlayerScripts during dialogue. Reduced motion, VR and an existing Scriptable camera keep the normal view.</p><h4>Dialogue works but the NPC stays put</h4><p>Move the part beside Humanoid and HumanoidRootPart. Missing either leaves it stationary. Check for anchored body parts, a weld to the ground or a blocked path. For a new rig, use Studio’s Rig Builder.</p>"+b+'<h4>Head tracking or idle doesn’t move</h4><p>Check for a Neck joint from Torso or UpperTorso to Head. Use Motor6D or a compatible kinematic AnimationConstraint with both attachments. Missing or unsupported joints skip that motion. Idle fades while walking. Reduced motion disables the effects. These are procedural poses without an animation ID.</p><h4>Make changes</h4><p>Open the original .rbxmx in this maker. Export again and replace just the old part while stopped. If switching the gray demo to movement, replace the whole demo so its root can move.</p><p class="small">These are prewritten conversations. They do not grant rewards, send chat or save player progress. Review your text and test in a private place before release.</p>',c("Studio setup",w+F+T),v==="rig"&&Ro()}function y(){c("Camera and layout tips",'<h3>Frame the conversation</h3><ol class="steps"><li>In <b>Scene</b>, turn on <b>Use cutscene camera</b>. Choose NPC close-up, Two-shot, Player face or Over shoulder. Use <b>Custom angle</b> to orbit and adjust height, distance, field of view or side offset.</li><li>Choose where the NPC talks. For <b>Custom</b>, drag the name bar in Preview or adjust the position and size sliders. The view keeps text on screen. Scroll inside the panel for long lines.</li><li>Under <b>Player replies</b>, show the chosen words above the player or on screen. Turn on <b>Cut to the player</b> for a reverse shot. Continue and Goodbye shortcuts have no player line.</li><li>Use <b>Try scene</b> for a staged conversation. In <b>Play</b>, walk up and start talking to test your trigger. In Studio, the camera changes only for the player in that conversation.</li></ol><h4>Return to gameplay</h4><p><b>Exit shot</b>, V or gamepad Y restores the view while keeping dialogue open. Skip reveals text. Next advances a player reply. Space or Enter works for both. Choose a reply with 1–4 or use the D-pad and A. Close with End, Backspace or gamepad B. Walking out of range also ends the conversation.</p><h4>When the view stays put</h4><p>Reduced motion, VR and an existing Scriptable camera keep the normal view. Overhead text moves to a screen panel when it would be hard to see. The camera can pass through walls or large accessories. Check each approach in Studio. Hiding the native prompt during a camera move leaves the conversation open.</p><p class="small">The optional camera helper travels with GrugDialogue. Leave it there. An active copy starts for the participant in PlayerScripts and removes itself when finished.</p>')}function h(){let v=JSON.parse(d("notices").textContent);c("Credits & licenses",'<p><b>Dialogue Maker by Grug Digital.</b> Mira, Ben and Cleo use Grug’s General 1 Classic R6 models. Character artwork and textures stay in this app. The gray rig uses native parts and Grug’s original R6 joint frames.</p><h3>Colors from Lospec</h3><ul class="creditList">'+Zt.map(p=>'<li><a href="'+p.url+'" target="_blank" rel="noopener noreferrer">'+p.name+"</a> by "+p.author+"</li>").join("")+"</ul><h3>Animation and fonts</h3><p>Original poses use joint offsets. Browser movement and the gray rig’s walk use Grug’s R6 adaptation of Quaternius Universal Animation Library clips, CC0. Browser fonts are local previews. The export uses Roblox’s built-in fonts and may wrap text differently.</p><p>Grug Digital v3, Three.js and fflate are bundled. No requests are made to external services. Credit links open only if selected.</p><details><summary>Software, character and font notices</summary><pre>"+et(Object.entries(v).map(([p,g])=>p+`
`+g).join(`

`))+"</pre></details>")}function x(){c("Starter stories",'<p>Choose a conversation to replace the current lines and speaker. Your style and behavior settings stay the same. You can undo this change.</p><div class="storyChoices">'+Ee.map((v,p)=>'<button data-guide="story'+p+'" class="row"><img alt="" src="'+d("roster").children[p].querySelector("img").src+'"><span><b>'+["Moon Café","Comet Run","First ollie"][p]+"</b><small>"+v.name+" · "+v.role+"</small></span></button>").join("")+"</div>")}return i.addEventListener("click",v=>{let p=v.target.closest("[data-guide]")?.dataset.guide;if(p){if(p==="close")return u();if(p==="shotHelp")return y();if(p==="full"||p==="part"){u(),t(p==="part");return}if(p.startsWith("story")){u(),o(+p[5]);return}["demo","rig","help"].includes(p)&&m(p)}}),{studio:m,credits:h,stories:x,confirm:k,cutscene:y}}var zo={times:[0,.06665,.1333,.19995,.2666,.33325,.3999,.46655,.5332,.59985,.6665,.73315,.7998,.86645,.9331,.99975,1.0664,1.13305,1.1997,1.26635,1.333],joints:[["RootJoint",[[.01504,-.11076,-.15301,-.0725,.025,.0112,.997],[-.00893,-.12363,-.15946,-.0753,.0266,.012,.9967],[-.02985,-.11311,-.16828,-.0802,.0245,.011,.9964],[-.04628,-.08659,-.17502,-.085,.0197,.0085,.9962],[-.06035,-.05329,-.17678,-.0873,.0137,.005,.9961],[-.06943,-.02476,-.17215,-.0859,.0072,.0011,.9963],[-.07427,-.01146,-.16344,-.082,3e-4,-.0029,.9966],[-.07204,-.021,-.15485,-.0772,-.0065,-.0065,.997],[-.06217,-.04884,-.14835,-.073,-.0129,-.0095,.9972],[-.04663,-.08237,-.14816,-.071,-.0186,-.0119,.9972],[-.02656,-.11082,-.15254,-.0723,-.023,-.0136,.997],[-.00459,-.12396,-.16076,-.076,-.0257,-.0143,.9967],[.01767,-.11344,-.16929,-.0808,-.0258,-.0138,.9963],[.03655,-.08673,-.1748,-.085,-.0226,-.0119,.9961],[.05251,-.05329,-.176,-.087,-.0171,-.0088,.996],[.06168,-.02481,-.17205,-.0859,-.01,-.005,.9962],[.06512,-.01158,-.16424,-.0824,-.002,-9e-4,.9966],[.06205,-.02122,-.15668,-.0781,.0062,.003,.9969],[.05117,-.04912,-.15199,-.0743,.0139,.0064,.9971],[.0347,-.08265,-.151,-.0724,.0204,.0092,.9971],[.01504,-.11076,-.15301,-.0725,.025,.0112,.997]]],["Neck",[[-0,0,-0,-.0442,-.0067,-.0091,.999],[-0,0,-0,-.0453,-.009,-.0097,.9989],[-0,0,-0,-.0484,-.0091,-.0086,.9987],[-0,0,-0,-.0503,-.0077,-.0058,.9987],[-0,0,-0,-.049,-.0061,-.0019,.9988],[-0,0,-0,-.0488,-.0046,.0025,.9988],[-0,0,-0,-.0499,-.0029,.0069,.9987],[-0,0,-0,-.0513,-.001,.0107,.9986],[-0,0,-0,-.0518,.001,.0135,.9986],[-0,0,-0,-.0503,.0031,.0153,.9986],[-0,0,-0,-.0461,.005,.0163,.9988],[-0,0,-0,-.0408,.0064,.0164,.999],[-0,0,-0,-.0376,.0068,.0152,.9992],[-0,0,-0,-.0442,.0063,.0131,.9989],[-0,0,-0,-.0552,.0055,.0102,.9984],[-0,0,-0,-.0627,.0044,.0072,.998],[-0,0,-0,-.0629,.0033,.0024,.998],[-0,0,-0,-.0593,.0018,-.0024,.9982],[-0,0,-0,-.0537,-6e-4,-.0054,.9985],[-0,0,-0,-.0476,-.0034,-.0079,.9988],[-0,0,-0,-.0442,-.0067,-.0091,.999]]],["Right Shoulder",[[.07659,-.0354,-.22754,.3352,-.0358,.1184,.934],[.07442,-.02556,-.23547,.35,-.0376,.1147,.9289],[.07308,-.03318,-.22372,.3306,-.0358,.1133,.9363],[.07032,-.05146,-.19234,.2806,-.0307,.1108,.9529],[.0667,-.06833,-.15303,.2218,-.0238,.1073,.9689],[.06291,-.07831,-.11689,.1719,-.0161,.1033,.9796],[.05915,-.08266,-.08655,.1334,-.0081,.0989,.9861],[.05565,-.08347,-.06208,.105,-2e-4,.0944,.99],[.05271,-.08256,-.04287,.0844,.007,.0903,.9923],[.05065,-.08136,-.02797,.0692,.0131,.0872,.9937],[.04976,-.0809,-.01698,.0577,.0175,.0857,.9945],[.0504,-.08204,-.01047,.0502,.0198,.0865,.9948],[.0534,-.08602,-.01187,.051,.0191,.091,.9944],[.05876,-.09238,-.02418,.0642,.0149,.0991,.9929],[.06526,-.09844,-.04572,.0886,.0083,.1086,.9901],[.07175,-.10148,-.07457,.1228,4e-4,.1176,.9854],[.07678,-.09886,-.10807,.1641,-.0081,.124,.9786],[.0797,-.08967,-.14307,.2093,-.0166,.127,.9694],[.08018,-.07424,-.17641,.2553,-.0244,.1263,.9583],[.07875,-.05486,-.20521,.2984,-.031,.1228,.946],[.07659,-.0354,-.22754,.3352,-.0358,.1184,.934]]],["Left Shoulder",[[-.0481,-.07852,-.01894,.0648,-.0196,-.0833,.9942],[-.04893,-.07993,-.01364,.0575,-.0208,-.0844,.9946],[-.05221,-.08415,-.01802,.0597,-.0179,-.0894,.994],[-.05798,-.0905,-.03429,.0766,-.0119,-.0981,.9922],[-.06467,-.09566,-.05924,.1057,-.0047,-.1078,.9885],[-.0711,-.097,-.09019,.1441,.0028,-.1166,.9827],[-.07628,-.09287,-.1241,.1879,.0103,-.1232,.9744],[-.07955,-.08284,-.15793,.2334,.0176,-.1268,.9639],[-.08084,-.06816,-.18864,.2768,.0243,-.1274,.9522],[-.08036,-.05139,-.21346,.3138,.0302,-.1254,.9407],[-.07904,-.03679,-.23033,.3398,.035,-.1222,.9319],[-.07718,-.02868,-.23677,.3494,.0381,-.1185,.9287],[-.07438,-.0328,-.22664,.3318,.0381,-.1144,.9356],[-.06917,-.04658,-.1973,.2853,.0342,-.1081,.9517],[-.06359,-.06106,-.15901,.2284,.0275,-.1019,.9678],[-.05896,-.07079,-.1228,.1791,.0191,-.097,.9789],[-.0552,-.07595,-.09167,.1408,.0098,-.0929,.9856],[-.05227,-.07813,-.06606,.1121,6e-4,-.0894,.9897],[-.04996,-.07847,-.04552,.0912,-.008,-.0863,.9921],[-.04851,-.07828,-.02979,.0757,-.0149,-.0841,.9935],[-.0481,-.07852,-.01894,.0648,-.0196,-.0833,.9942]]],["Right Hip",[[.00108,-.03265,.01227,-.10933,-.02217,-.02083,.99353],[27e-5,-.02995,.01394,-.11229,-.02384,-.01736,.99322],[-28e-5,-.02358,.00655,-.12272,-.0221,-.01173,.99211],[-.00115,-.01236,-.00555,-.13086,-.01826,-.00267,.99131],[-.00313,.00554,-.00832,-.08691,-.01419,.01053,.99608],[-.0056,.02352,24e-5,.00461,-.00929,.02392,.99971],[-.00708,.03379,.01264,.11152,-.00267,.0328,.99318],[-.00674,.03527,.01913,.19654,.00498,.03478,.97986],[-.00537,.03349,.01679,.246,.01252,.03223,.96868],[-.00389,.03177,.00892,.26828,.01916,.028,.9627],[-.00265,.03014,13e-5,.27696,.02422,.02351,.96023],[-.0019,.03055,-.01371,.24477,.02704,.01919,.96908],[-91e-5,.02702,-.02311,.21119,.02714,.01338,.97696],[26e-5,.01973,-.02616,.17591,.02387,.00659,.98416],[.00139,.0098,-.02435,.13872,.01828,-67e-5,.99014],[.0023,-.00141,-.01879,.0994,.01117,-.00789,.99489],[.00278,-.01219,-.01077,.05822,.00322,-.0141,.99821],[.00282,-.02128,-.00201,.01553,-.00479,-.01883,.99966],[.00244,-.02764,.00577,-.02791,-.01215,-.02145,.99933],[.00182,-.03151,.01094,-.07012,-.01814,-.02218,.99715],[.00108,-.03265,.01227,-.10933,-.02217,-.02083,.99353]]],["Left Hip",[[.00141,.02108,-.0059,.27727,-.02604,-.01586,.96037],[66e-5,.02129,-.01766,.24346,-.02793,-.0116,.96942],[-39e-5,.01629,-.02303,.20811,-.0259,-.00545,.9777],[-.00153,.00756,-.02323,.17128,-.0211,.00182,.98508],[-.00256,-.00351,-.02069,.13253,-.01515,.00978,.99109],[-.0033,-.01519,-.0161,.09302,-.0088,.01748,.99549],[-.00368,-.02628,-.00958,.05384,-.00214,.02422,.99825],[-.00361,-.03477,-.00252,.01456,.00439,.02873,.99951],[-.00314,-.03982,.00386,-.02503,.01046,.03046,.99919],[-.00244,-.04203,.00833,-.06439,.0157,.02996,.99735],[-.00168,-.04199,.00949,-.10224,.01953,.02777,.9942],[-.00108,-.04039,.01262,-.10842,.02212,.02546,.99354],[-65e-5,-.03607,.00789,-.12773,.02218,.02125,.99132],[25e-5,-.02524,-48e-5,-.13288,.01986,.01213,.99086],[.00193,-.00822,-.00232,-.08775,.01638,-61e-5,.996],[.00404,.00938,.00457,.00441,.01125,-.01383,.9998],[.0053,.01981,.01449,.11318,.00398,-.02278,.99327],[.00499,.02243,.0179,.19887,-.00471,-.02535,.97966],[.00383,.0225,.01241,.24594,-.01332,-.02364,.96886],[.00255,.02217,.0029,.26761,-.02072,-.02006,.96306],[.00141,.02108,-.0059,.27727,-.02604,-.01586,.96037]]]]};var Io=`-- Grug Digital | Authored NPC dialogue, local to each player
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
	assert(d.version == 3 and type(d.patrol)=="table" and type(d.patrol.enabled)=="boolean" and type(d.lines)=="table" and #d.lines>=1 and #d.lines<=40)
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
-- Only a boolean is sent. The server checks the player, range and rig and expires stale pauses.
local notified,keepAt=false,0
local function tellServer(open)
	if not settings.follow and not settings.patrol.enabled then return end
	if not open and not notified then return end
	local event=marker:FindFirstChild("Conversation")
	if not event or not event:IsA("RemoteEvent") then return end
	notified=open
	keepAt=os.clock()+2
	pcall(function() event:FireServer(open) end)
end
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
	tellServer(false)
	endShot(v)
	if v.bill then v.bill:Destroy() end
	if v.layer then v.layer:Destroy() end
	if v.oldSelection and v.oldSelection:IsDescendantOf(gui) then Gui.SelectedObject=v.oldSelection end
end
local function close(force)
	if not current then return end
	if not current.closed then
		endShot(current)
		tellServer(false)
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
	tellServer(true)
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
	local x=label(frame,"Close","End",true)
	x.TextXAlignment=Enum.TextXAlignment.Center
	x.Size=UDim2.fromOffset(44,44)
	x.Position=UDim2.new(1,-48,0,2)
	x.TextSize=14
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
	if current and not current.closed and now>=keepAt then tellServer(true) end
	if current then protect(render,current,now) end
	elapsed+=dt
	if elapsed<.08 then return end
	elapsed=0
	local d=distance()
	if not allowed.Value or d>settings.radius+1 then
		armed=true
		if current then close(true) end
	end
	if settings.track or settings.follow or settings.patrol.enabled or settings.idle~="off" then bindPose(linked.Value,d) end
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

`;var Oo=`-- Procedural pose layer. We change only Transform, never joint anchors, Animator tracks or C0/C1.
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
	if (settings.follow or settings.patrol.enabled) and clip and clip:IsA("StringValue") and not walkData then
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
if settings.track or settings.follow or settings.patrol.enabled or settings.idle~="off" then
	connect(Run.PreAnimation,undoLayer)
	connect(Run.PreSimulation,stepPose)
end
`;var No=`-- Grug Digital | Dialogue Maker
-- The server alone chooses every destination. Nearby participants can only pause movement while talking.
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

-- The editor stores defaults in Settings. The native folder is authoritative at startup.
local function readRoute(patrol)
	if type(patrol)~="table" or type(patrol.enabled)~="boolean" then return nil end
	if not patrol.enabled then return false end
	if patrol.mode~="loop" and patrol.mode~="pingpong" and patrol.mode~="once" then return nil end
	if type(patrol.speed)~="number" or patrol.speed%1~=0 or patrol.speed<2 or patrol.speed>14 then return nil end
	local folder=marker:FindFirstChild("PatrolRoute")
	if not folder or not folder:IsA("Folder") then return nil end
	local count=#folder:GetChildren()
	if count<2 or count>16 then return nil end
	local points={}
	for i=1,count do
		local obj=folder:FindFirstChild(string.format("Point%02d",i))
		if not obj or not obj:IsA("Vector3Value") then return nil end
		local waitTime=obj:FindFirstChild("WaitSeconds")
		if not waitTime or not waitTime:IsA("NumberValue") then return nil end
		local q,t=obj.Value,waitTime.Value
		if not (math.abs(q.X)<=200 and math.abs(q.Y)<=64 and math.abs(q.Z)<=200 and t>=0 and t<=60) then return nil end
		points[i]={offset=q,waitTime=t}
	end
	return {points=points,mode=patrol.mode,speed=patrol.speed}
end
local routeOrigin,routeIndex,routeStep,routeWait,routeDone,previousBeat,previousMode
local drivenSpeed,issuedAt
local talkSignal=marker:FindFirstChild("Conversation")
local speakers={}
local limiter=setmetatable({},{__mode="k"})
local talkConnection
local function beginRoute(at)
	routeOrigin,routeIndex,routeStep,routeWait,routeDone=at,1,1,nil,false
	previousMode,previousBeat,issuedAt=nil,os.clock(),0
	table.clear(speakers)
	table.clear(limiter)
end


local opts = nil
local function settings()
	local ok, v = pcall(function() return Http:JSONDecode(config.Value) end)
	if not ok or type(v) ~= "table" or v.version ~= 3 or type(v.follow) ~= "boolean" then return nil end
	for k,b in pairs({gap={3,16},speed={2,14},detect={8,60}}) do
		local n = v[k]
		if type(n) ~= "number" or n ~= n or n%1 ~= 0 or n < b[1] or n > b[2] then return nil end
	end
	if v.detect < v.gap+2 or type(v.lookRadius)~="number" or not (v.lookRadius>=5 and v.lookRadius<=60) then return nil end
	if type(v.radius)~="number" or not (v.radius>=5 and v.radius<=32) then return nil end
	local route=readRoute(v.patrol)
	return {radius=v.radius,route=route,routeIssue=route==nil,motion=v.track==true or v.idle~="off",track=v.track==true and not v.reduced, look=v.lookRadius,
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
	inFlight = false
end
local function release()
	cancel()
	shield(nil,{})
	if humanoid and humanoid.Parent and savedSpeed and humanoid.WalkSpeed==drivenSpeed then humanoid.WalkSpeed = savedSpeed end
	savedSpeed,drivenSpeed = nil,nil
	table.clear(speakers)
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
	beginRoute(nil)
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
	beginRoute(r.Position)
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
		drivenSpeed = if opts.route then opts.route.speed else opts.speed
		humanoid.WalkSpeed = drivenSpeed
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

local function recompute(to,now,pointTarget)
	if inFlight or now < nextPlan then return end
	nextPlan = now+.75
	local serial,from = revision,root.Position
	inFlight = serial
	local flat = Vector3.new(to.X-from.X,0,to.Z-from.Z)
	local goal = if pointTarget or flat.Magnitude<.001 then to else to-flat.Unit*opts.gap
	task.spawn(function()
		local path
		local ok,points = pcall(function()
			path = Pathfinder:CreatePath({AgentRadius=2,AgentHeight=5,AgentCanJump=true,WaypointSpacing=4})
			path:ComputeAsync(from,goal)
			if path.Status == Enum.PathStatus.Success then return path:GetWaypoints() end
			return nil
		end)
		if inFlight==serial then inFlight=false end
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
					nextPlan=math.max(nextPlan,os.clock()+.32)
					stop()
					discard()
				end
			end)
		else
			if path then path:Destroy() end
			stop()
			nextPlan = os.clock()+1.5
			say(if pointTarget then "Waiting for a clear path to point "..routeIndex else "Waiting for a clear path")
		end
	end)
end

-- No client provides coordinates, speed, a rig, or a path. Only a nearby living
-- participant may hold this NPC while viewing its local conversation.
local function inReach(player,range)
	if not root or not root.Parent or not allowed.Value or not opts or not humanoid or humanoid.Health<=0 then return false end
	local rig=player.Character
	if not rig or rig==model or not rig:IsDescendantOf(workspace) then return false end
	local part,h=rig:FindFirstChild("HumanoidRootPart"),rig:FindFirstChildOfClass("Humanoid")
	return part and part:IsA("BasePart") and h and h.Health>0 and (part.Position-root.Position).Magnitude<=range
end
local function conversation(player,open,...)
	if type(open)~="boolean" or select("#",...)~=0 then return end
	if not open then speakers[player]=nil return end
	local now=os.clock()
	if not opts or not (opts.follow or opts.route) or now<(limiter[player] or 0) then return end
	limiter[player]=now+.24
	local wasOpen=speakers[player]~=nil
	if not inReach(player,opts.radius+(if wasOpen then 1 else .25)) then return end
	if not table.find(Players:GetPlayers(),player) then return end
	speakers[player]={rig=player.Character,untilTime=now+6}
	if not wasOpen then cancel() end
end
if talkSignal and talkSignal:IsA("RemoteEvent") then
	talkConnection=talkSignal.OnServerEvent:Connect(conversation)
end
local function talking(now)
	if not next(speakers) then return false end
	local users=Players:GetPlayers()
	for player,entry in pairs(speakers) do
		if now>=entry.untilTime or not table.find(users,player) or player.Character~=entry.rig or not inReach(player,opts.radius+1) then
			speakers[player]=nil
		end
	end
	return next(speakers)~=nil
end

local function setSpeed(speed)
	if drivenSpeed~=speed then
		humanoid.WalkSpeed=speed
		drivenSpeed=speed
	end
end

local function retryPatrol(now)
	revision+=1
	stop()
	discard()
	nextPlan=now+1.1
	say("Waiting for a clear path to point "..routeIndex)
end

local function walkRoute(now,dt)
	local route=opts.route
	local current=route.points[routeIndex]
	local goal=routeOrigin+current.offset
	local delta=goal-root.Position
	local horizontal=Vector3.new(delta.X,0,delta.Z).Magnitude
	-- Never finish an upstairs waypoint just because the NPC is under it.
	if horizontal<=1.25 and math.abs(delta.Y)<=1.5 then
		if moving or waypoints or inFlight==revision then
			revision+=1
			stop()
			discard()
		end
		if routeDone then say("Patrol complete") return end
		if routeWait==nil then
			routeWait=current.waitTime
		elseif routeWait>0 then
			routeWait=math.max(0,routeWait-dt)
		end
		if routeWait>0 then
			say("Waiting at point "..routeIndex)
			return
		end
		routeWait=nil
		local count=#route.points
		if route.mode=="once" and routeIndex==count then
			routeDone=true
			say("Patrol complete")
			return
		end
		if route.mode=="pingpong" then
			if routeIndex==count then routeStep=-1 elseif routeIndex==1 then routeStep=1 end
		end
		routeIndex=(routeIndex-1+routeStep)%count+1
		say("Patrol to point "..routeIndex)
		return
	end
	if destination and (goal-destination).Magnitude>.01 then
		revision+=1
		stop()
		discard()
	end
	if not waypoints then
		recompute(goal,now,true)
		if inFlight then say("Finding a path to point "..routeIndex) end
		return
	end
	local point=waypoints[cursor]
	local function remaining()
		local d=point.Position-root.Position
		return Vector3.new(d.X,0,d.Z).Magnitude,math.abs(d.Y)
	end
	local left,height=remaining()
	while cursor<#waypoints and left<=1.4 and height<5 do
		if point.Action==Enum.PathWaypointAction.Jump then humanoid.Jump=true end
		cursor+=1
		point=waypoints[cursor]
		left,height=remaining()
	end
	local distance=left+math.max(0,height-3)
	if previousWaypoint~=point or distance<lastDistance-.10 then
		lastProgress,lastDistance=now,distance
	elseif now-lastProgress>2.25 then
		retryPatrol(now)
		return
	end
	if previousWaypoint~=point or now-issuedAt>5 then
		if point.Action==Enum.PathWaypointAction.Jump then humanoid.Jump=true end
		humanoid:MoveTo(point.Position)
		issuedAt,previousWaypoint=now,point
	end
	moving=true
	say("Patrolling to point "..routeIndex.." of "..#route.points)
end


local nextShield = 0
local function chase(now)
	local other,r,d,nearby = nearest()
	if now>=nextShield then
		shield(model,nearby)
		nextShield = now+.32
	end
	local nextMode=if talking(now) then "talk" elseif opts.follow and r then "follow" elseif opts.route then "patrol" else "wait"
	local dt=math.clamp(now-previousBeat,0,.3)
	previousBeat=now
	if previousMode~=nextMode then
		cancel()
		dt=0
		previousMode=nextMode
		if nextMode=="follow" or nextMode=="patrol" then nextPlan=math.min(nextPlan,now+.15) end
	end
	if nextMode=="talk" then
		say("Paused for dialogue")
		return
	elseif nextMode=="patrol" then
		setSpeed(opts.route.speed)
		walkRoute(now,dt)
		return
	elseif nextMode=="wait" then
		say("Waiting for a player")
		return
	end
	setSpeed(opts.speed)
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
		say(if not allowed.Value or opts.follow or opts.route or opts.motion then "Check rig • "..issue.." Dialogue stays here." else "Stationary")
		return
	end
	if opts.routeIssue then
		if owner then release() end
		if opts.track then nearest() end
		say("Check route • Number Point01, Point02 and later Vector3Values in PatrolRoute. Keep a WaitSeconds number in every point.")
		return
	end
	if not opts.follow and not opts.route then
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
	if talkConnection then talkConnection:Disconnect() end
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
	if lastCheck >= (if opts and (opts.follow or opts.route) then .07 elseif opts and opts.track then .12 else .45) then
		lastCheck = 0
		update()
	end
end)
update()
`;var Lo=`-- Grug Digital | One local camera session. Detached from the NPC for reliable cleanup.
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
`;var jo=`ROBLOX STUDIO DIALOGUE MAKER V3   /   GRUG DIGITAL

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
   the marker. Keep Follow and Waypoint patrol off. An anchored marker never travels with a prop.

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
   with 1–4, a tap or D-pad and A. Close with End, Backspace, gamepad B or by
   walking more than one stud past talk range. Movement stays available.
4. Test both camera sides near walls. The camera can pass through scenery.
   A prompt needs a clear view above the head. Another prompt with the same
   key or an obstruction can hide it. This will not close an active dialogue.
   Reduce motion, VR and an existing Scriptable camera skip the camera move.

The two main scripts run in Workspace using Server and Client run contexts.
An optional disabled CutsceneCamera template stays inside the part. Only the
participating client starts a temporary copy in its own PlayerScripts. That
copy restores the view and removes itself. No extra placement step is needed.

WAYPOINT PATROL
1. Open NPC and turn on Waypoint patrol. Drag numbered points on the map or
   select one from the list. Adjust X, Y, Z and the wait in seconds. Choose
   Earlier or Later to change the order. Add point inserts after the selection.
2. Choose Loop to return from the last point to the first, Ping-pong to turn
   back, or Once to stop at the last point. Set patrol speed in studs per second.
   Test route runs a walk-through. The browser connects positions directly.
   Roblox uses the actual level to calculate walkable paths and jumps.
3. Export the complete demo to Workspace or move just GrugDialogue into a
   living R6 or R15 Model. Include Humanoid, HumanoidRootPart and connected
   body parts. Leave the body and root unanchored. Keep GrugDialogue and all
   its contents together. Let its script handle the attachment.
4. With Play stopped, expand YourNPC > GrugDialogue > PatrolRoute. Select
   Point01, Point02 and so on. The Vector3Value named Value in Properties
   gives the offset in studs from the root's position when Play begins.
   Use world X, Y, Z axes. Moving the entire NPC moves the route with it.
   Rotating it does not rotate the route. To walk 12 studs in positive X on
   flat ground, set the first Value to 12, 0, 0. Y is the change in height.
   Expand a point and edit WaitSeconds > Value for a pause. Keep 2 to 16
   consecutive points, half-stud positions and waits in tenths of a second.
5. Use Play. Choose accessible ground with clearance for a normal avatar.
   Place a wall with a way around it to test rerouting. For height changes,
   use supported floors, ramps or stairs. A blocked route stops and retries.
   If a point stays unreachable, check RigStatus and fix the point or terrain.
6. Talking pauses movement for every viewer. Close the dialogue or leave
   range to resume. With Follow enabled, a nearby player temporarily takes
   priority. Leaving detection range returns the NPC to the interrupted
   waypoint and any remaining wait. Once ends at the final point.
   Conversation carries only an open or closed flag. The server checks
   distance, health and presence. It chooses every destination and speed.
   If a viewer disconnects or stops sending updates, the pause expires.

FOLLOW A PLAYER
Enable Follow in the maker before exporting. Use a complete, living NPC rig.
Your own NPC must have an unanchored body and HumanoidRootPart, working joints
and a walkable floor. A fresh R6 or R15 Studio rig works as a starting point.
Remove conflicting movement controllers from a test copy first. Leave the
marker alone. The included moving demo is already set up. Use Play, walk inside
detection range and move away. The nearest living player is followed. The NPC
waits at the stop distance, resumes one stud beyond it and returns to patrol when
nobody is near. Without a patrol it waits in place. The transfer keeps your NPC's own walk animation controller.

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

You can add emoji to text fields. Appearance varies by device and font.
`;var qa=Io.replace("-- @POSE_LAYER",()=>Oo);var Ka=e=>String(e).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&apos;"),Wo=e=>"RBX"+e.toString(16).padStart(32,"0"),Me=(e,n,t)=>"<"+e+' name="'+n+'">'+t+"</"+e+`>
`,nn=(e,n)=>Me("string",e,Ka(n)),Le=(e,n)=>Me("bool",e,!!n),je=(e,n)=>Me("token",e,n),Ho=([e,n,t])=>"<X>"+e+"</X><Y>"+n+"</Y><Z>"+t+"</Z>",Nn=(e,n)=>Me("Vector3",e,Ho(n)),On=(e,n)=>Me("Ref",e,Wo(n));function Ht(e,n,t=[1,0,0,0,1,0,0,0,1]){return Me("CoordinateFrame",e,Ho(n)+t.map((o,a)=>{let i="R"+Math.floor(a/3)+a%3;return"<"+i+">"+o+"</"+i+">"}).join(""))}var le=(e,n,t,o="",a="")=>'<Item class="'+n+'" referent="'+Wo(t)+`">
<Properties>
`+nn("Name",e)+o+`</Properties>
`+a+`</Item>
`,Vo=(e,n,t,o)=>le(e,"Script",n,je("RunContext",o)+Le("Disabled",!1)+Me("ProtectedString","Source","<![CDATA["+t.replaceAll("]]>","]]]]><![CDATA[>")+"]]>")),tn=(e,n,t)=>le(e,"StringValue",n,nn("Value",t)),Bo=(e,n,t,o,a,i)=>Le("Anchored",e)+Le("CanCollide",t)+Le("CanTouch",t)+Le("CanQuery",!n)+Le("CastShadow",!n)+Me("float","Transparency",n?1:0)+je("Material",272)+je("shape",1)+je("TopSurface",0)+je("BottomSurface",0)+Me("Color3uint8","Color3uint8",11382189)+Nn("size",o)+Ht("CFrame",a,i);function Za(e){let n=e.follow||e.patrol.enabled?le("Conversation","RemoteEvent",15):"";if(!e.patrol.enabled)return n;let t=e.patrol.points.map((o,a)=>{let i=le("WaitSeconds","NumberValue",101+a*2,Me("double","Value",o.dwell));return le("Point"+String(a+1).padStart(2,"0"),"Vector3Value",100+a*2,Nn("Value",[o.x,o.y,o.z]),i)});return n+le("PatrolRoute","Folder",16,"",t.join(""))}function Ja(e){let n=(r,s)=>Array.from(r.children).filter(u=>u.tagName==="Item"&&u.querySelector(':scope > Properties > string[name="Name"]')?.textContent===s),t=(r,s,u)=>{let c=n(r,u);if(c.length!==1||c[0].getAttribute("class")!==s)throw Error("Check the numbered PatrolRoute points and WaitSeconds in this model.");return c[0]},o=t(e,"Folder","PatrolRoute"),a=Array.from(o.children).filter(r=>r.tagName==="Item").length;if(a<2||a>16)throw Error("The patrol needs 2 to 16 ordered points.");let i=r=>r?.textContent?.trim()?Number(r.textContent):NaN;return Array.from({length:a},(r,s)=>{let u=t(o,"Vector3Value","Point"+String(s+1).padStart(2,"0")),c=u.querySelector(':scope > Properties > Vector3[name="Value"]'),k=t(u,"NumberValue","WaitSeconds");return{x:i(c?.querySelector("X")),y:i(c?.querySelector("Y")),z:i(c?.querySelector("Z")),dwell:i(k.querySelector(':scope > Properties > double[name="Value"]'))}})}function $a(e){let n=le("Talk","ProximityPrompt",8,Le("Enabled",!1)+Le("ClickablePrompt",!0)+Le("RequiresLineOfSight",!0)+je("Exclusivity",0)+Me("float","MaxActivationDistance",e.radius)+Me("float","HoldDuration",0)+je("KeyboardKeyCode",e.key.charCodeAt(0)+32)+je("GamepadKeyCode",1e3)+je("Style",0)+nn("ObjectText",e.speaker)+nn("ActionText",e.action)),t=le("TalkOrigin","Attachment",7,Ht("CFrame",[0,-3,0]))+le("PromptPoint","Attachment",14,Ht("CFrame",[0,.25,0]),n),o=e.scene.film?le("CutsceneCamera","LocalScript",13,Le("Disabled",!0)+Me("ProtectedString","Source","<![CDATA["+Lo.replaceAll("]]>","]]]]><![CDATA[>")+"]]>")):"";return le("GrugDialogue","Part",2,Bo(!0,!0,!1,[1,.5,1],[0,6,-7])+Le("Massless",!0),tn("Settings",3,JSON.stringify(e))+tn("Setup",4,jo)+tn("RigStatus",5,"Ready to test")+le("RigRoot","ObjectValue",6)+le("LookAtRoot","ObjectValue",12)+le("CanTalk","BoolValue",11,Le("Value",!1))+t+Za(e)+o+Vo("DialogueUI",9,qa,2)+Vo("NPCBehavior",10,No,1))}function Go(e,n=!1){let t=gt(e);if(t)throw Error(t);let o=$a(e);if(!n){let a=Object.keys(tt.parts),i=r=>20+a.indexOf(r);for(let[r,s]of Object.entries(tt.parts)){let u=r==="HumanoidRootPart",[c,k,m]=s.pos,y=Bo(u&&!e.follow&&!e.patrol.enabled,u,r==="Torso"||r==="Head",s.size,[-c,3+k,-7-m],[-1,0,0,0,1,0,0,0,-1]),h=r==="Head"?le("Mesh","SpecialMesh",32,je("MeshType",0)+Nn("Scale",[1.25,1.25,1.25])):"";for(let[x,v]of tt.joints.entries()){if(v.p0!==r)continue;let p=v.frame.slice(0,3),g=v.frame.slice(3),P=b=>p.map((A,w)=>A-tt.parts[b].pos[w]);h+=le(v.name,"Motor6D",40+x,On("Part0",i(v.p0))+On("Part1",i(v.p1))+Ht("C0",P(v.p0),g)+Ht("C1",P(v.p1),g))}o+=le(r,"Part",i(r),y,h)}o+=le("Humanoid","Humanoid",30,je("RigType",0)+je("DisplayDistanceType",2)+Me("float","HipHeight",0)+Me("float","WalkSpeed",e.patrol.enabled?e.patrol.speed:e.speed)+Le("AutoRotate",!0),le("Animator","Animator",31)),(e.follow||e.patrol.enabled)&&(o+=tn("GrugDemoWalk",33,JSON.stringify(zo))),o=le("DialogueNPC","Model",1,On("PrimaryPart",i("HumanoidRootPart"))+je("ModelStreamingMode",1),o)}return`<roblox xmlns:xmime="http://www.w3.org/2005/05/xmlmime" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" version="4">
<External>null</External><External>nil</External>
`+o+`</roblox>
`}async function Uo(e){if(!e||e.size>4e5||!e.name.match(/\.(?:rbxmx|json)$/i))throw Error("Choose a .rbxmx or project JSON from this maker, up to 400 KB.");let n=await e.text(),t=null;if(/\.rbxmx$/i.test(e.name)){if(/<!DOCTYPE|<!ENTITY/i.test(n))throw Error("This file contains an unsupported XML declaration.");let i=new DOMParser().parseFromString(n,"application/xml");if(i.querySelector("parsererror")||i.documentElement.nodeName!=="roblox")throw Error("The model file looks incomplete.");let r=Array.from(i.querySelectorAll('Item[class="StringValue"]')).filter(u=>u.querySelector('Properties > string[name="Name"]')?.textContent==="Settings"),s=r[0]?.parentElement;if(t=s,r.length!==1||s?.getAttribute("class")!=="Part"||s.querySelector('Properties > string[name="Name"]')?.textContent!=="GrugDialogue")throw Error("Open the original .rbxmx from this dialogue maker.");n=r[0].querySelector('Properties > string[name="Value"]')?.textContent}let o;try{o=$n(JSON.parse(n))}catch{throw Error("This project has incomplete settings.")}t&&o?.version===3&&o.patrol?.enabled===!0&&(o.patrol.points=Ja(t));let a=gt(o,/\.json$/i.test(e.name));if(a)throw Error(a);return o}var C={d:Qt(),tab:"lines",id:1,map:!1,showTree:!1,condition:-1,frame:0,poseTools:!1,frozen:!1,get editPose(){return this.tab==="motion"&&this.poseTools&&this.frozen?this.d.poses[this.frame]:null}},Rt=[],rn=[],Ln="",jn=0,G=Fo(()=>C,Qa,tr),nt=Eo(()=>C,G,ln,_a),sn=()=>C.d.lines.find(e=>e.id===C.id),Yo=()=>({d:Ze(C.d),id:C.id}),Bt=(e,n)=>{d(e).hidden=!n,d(e).textContent=n};function bt(){Ln="",jn=0}function ce(e=""){let n=performance.now();(!e||e!==Ln||n-jn>1200)&&(Rt.push(Yo()),Rt.length>100&&Rt.shift()),Ln=e,jn=n,rn.length=0,d("undo").disabled=!1,d("redo").disabled=!0,d("fileError").hidden||Bt("fileError",""),d("issue").hidden||Bt("issue","")}function Xo(e,n){e&&((n?Rt:rn).push(Yo()),G.playing&&(JSON.stringify(C.d.patrol)!==JSON.stringify(e.d.patrol)||C.d.follow!==e.d.follow)&&(C.d=e.d,G.resetWalk()),C.d=e.d,C.id=e.id,C.condition=-1,C.frame=0,C.frozen=!1,bt(),xe(),G.refresh())}function Et(e){bt(),C.tab=e,C.map=!1,C.condition=-1,C.frozen=!1,xe()}function xe(e){for(let t of document.querySelectorAll("[data-tab]"))t.setAttribute("aria-pressed",String(C.tab===t.dataset.tab));d("undo").disabled=!Rt.length,d("redo").disabled=!rn.length,sn()||(C.id=C.d.start),d("fields").innerHTML=co(C,G),Kn(C,G,ce,bt,xe),C.tab==="style"&&Jt(d("v-font"),C.d.font),e&&d(e)?.focus({preventScroll:!0});let n=d("v-noRig");n&&(n.checked=!G.rig)}function Vn(){let e=d("editor").getBoundingClientRect();(e.top<0||e.top>innerHeight*.6)&&d("editor").scrollIntoView({block:"start"})}d("jumpEdit").onclick=()=>{document.querySelector("[data-tab][aria-pressed=true]").focus({preventScroll:!0}),d("editor").scrollIntoView({block:"start"})};function zt(e,n){C.id=e,C.map=!1,C.tab="lines",C.condition=-1,G.playing&&G.mode(!1,!1),xe(n),G.refresh()}function Qa(e){C.d.actor!==e&&(ce(),C.d.speaker===Ee[C.d.actor].name&&(C.d.speaker=Ee[e].name),C.d.actor=e,xe(),G.refresh())}function _a(e){ce(),Object.assign(C.d,{actor:e,speaker:Ee[e].name,start:1,lines:Ze(wn[e])}),zt(1)}function an(e=null,n=!1){if(C.d.lines.length>=lt)return;ce();let t=oo(C.d),o=sn(),a=n?{...Ze(o),id:t}:Te(t,"");e==="next"?o.next=t:typeof e=="number"?o.replies[e].to=t:!n&&o.replies.length===0&&!o.next&&(o.next=t),C.d.lines.push(a),zt(t,"v-speech"),Vn()}function er(e,n){let[t,o,a]=e.split(":"),i=sn(),r=C.d,s=Number(o);switch(t){case"newLine":return an();case"duplicate":return an(null,!0);case"testLine":G.replayLine(),G.focusScene(),xe();return;case"playTest":G.mode(!0),xe();return;case"credits":return nt.credits();case"guideRig":return nt.studio("rig");case"shotGuide":return nt.cutscene();case"shot":ce(),r.scene.shot=o,G.allowShot();break;case"centerPanel":case"resetShot":{ce();let u=t==="centerPanel"?["xPct","yPct","wide","tall"]:["anchor","orbit","pitch","distance","altitude","panX","fov"];for(let c of u)r.scene[c]=St()[c];G.allowShot();break}case"map":C.map=!0,xe(),Vn();return;case"back":C.map=!1,xe();return;case"edit":zt(s),Vn();return;case"star":ce(),r.start=s,xe();return;case"removeLine":r.lines.length>1&&nt.confirm("Delete line "+i.id+"?","Replies leading here will end the conversation. Conditions using this line will be removed. You can undo this.","Delete line",()=>{ce(),to(r,C.id),zt(r.start)});return;case"reply":if(i.replies.length>=jt)return;ce(),C.condition=-1,i.replies.push(ne()),xe("v-r"+(i.replies.length-1)),G.refresh(),document.activeElement.scrollIntoView({block:"nearest"});return;case"delete":ce(),i.replies.splice(s,1),C.condition=-1;break;case"condition":i.replies[s].when&&C.condition!==s?C.condition=s:C.condition=C.condition===s?-1:s,xe("v-when"+s);return;case"palette":ce(),r.colors=Ze(Tt.find(u=>u.name===o).colors);break;case"set":ce(),o==="side"?(r.scene.side=a,G.allowShot()):r[o]=a,o==="mode"&&G.resetWalk();break;case"poseTools":C.poseTools=!C.poseTools,C.frozen=C.poseTools,C.poseTools&&G.playing&&G.mode(!1,!1);break;case"poseRun":C.frozen=!C.frozen;break;case"pose":C.frame=s,C.frozen=!0,G.playing&&G.mode(!1,!1);break;case"poseAdd":if(r.poses.length>=8)return;ce(),r.idle="custom",r.poses.splice(C.frame+1,0,Ze(r.poses[C.frame])),C.frame++,C.frozen=!0;break;case"poseDelete":if(r.poses.length<=2)return;ce(),r.idle="custom",r.poses.splice(C.frame,1),C.frame=Math.min(C.frame,r.poses.length-1),C.frozen=!0;break;default:return}xe(),G.refresh()}function tr(e,n){if(!e){bt();return}ce("drag-"+e);for(let[t,o]of Object.entries(n))C.d.scene[t]=o,on(t,o)}function on(e,n){let t=d("v-"+e),o=d("out-"+e);t&&(t.value=n),o&&(o.textContent=Xt(e,n,t.dataset.unit),t.setAttribute("aria-valuetext",o.textContent))}function qo(e,n){let t=e.dataset.set;if(!t)return;let o=C.d,a=sn(),i=e.type,r=["checkbox","select-one"].includes(i);if(r&&!n)return;if(!r&&n&&!t.startsWith("hex-")){bt();return}let s=i==="checkbox"?e.checked:i==="range"?Number(e.value):xn(e.value);if(t==="selectLine"){zt(Number(s));return}if(t==="noRig"){G.setRig(!s);return}if(t==="next"&&s==="-1"){an("next");return}if(/^to\d$/.test(t)&&s==="-1"){an(+t.at(-1));return}if(t.startsWith("c-")||t.startsWith("hex-")){let c=t.split("-")[1],k="#"+s.trim().toUpperCase().replace(/^#/,"");/^#[\dA-F]{6}$/.test(k)?(o.colors[c]!==k&&(ce(t),o.colors[c]=k),d("hex-"+c).value=k,document.querySelector('[data-set="c-'+c+'"]').value=k,d("contrast").hidden=!_t(o.colors).length,document.querySelectorAll(".theme").forEach(m=>m.setAttribute("aria-pressed","false")),d("paletteSource").textContent="Custom colors",G.refresh()):n&&(e.value=o.colors[c]),n&&bt();return}if(t==="idle"&&s!=="off"&&s!=="custom"&&d("v-idle").querySelector("[value=custom]")){e.value=o.idle,nt.confirm("Replace these poses?","The selected loop will replace your custom frames. Undo can restore them.","Use loop",()=>{ce(),o.idle=s,o.poses=Ze(ft[s]),C.frame=0,C.frozen=!1,C.showTree=!0,xe(),G.refresh()});return}if(ce(r?"":t),t==="speech"){a.text=s,d("counter").textContent=s.length+"/240";let c=d("v-selectLine").selectedOptions[0];c.textContent=a.id+" · "+(s.trim().slice(0,32)||"New line")}else if(/^r\d$/.test(t))a.replies[+t[1]].text=s;else if(/^to\d$/.test(t))a.replies[+t[2]].to=+s;else if(/^when\d$/.test(t))a.replies[+t[4]].when=+s,C.condition=-1;else if(t==="next")a.next=+s;else if(t==="fx")a.fx=s;else if(Object.hasOwn(mt,t)){o.poses[C.frame][t]=s,o.idle="custom",C.frozen=!0,G.playing&&G.mode(!1,!1);let c=d("v-idle");Array.from(c.options).some(m=>m.value==="custom")||c.add(new Option("My poses","custom")),c.value="custom",document.querySelectorAll(".frame").forEach((m,y)=>m.setAttribute("aria-pressed",String(y===C.frame)));let k=document.querySelector("[data-go=poseRun]");k.textContent="Play loop"}else t==="idle"?(o.idle=s,s!=="custom"&&s!=="off"&&(o.poses=Ze(ft[s])),C.frame=0,C.frozen=!1,C.showTree=o.idle!=="off"):Object.hasOwn(o.scene,t)?(o.scene[t]=s,(t==="film"||t==="anchor")&&G.allowShot()):Object.hasOwn(o,t)&&(o[t]=s,(t==="track"||t==="follow")&&(C.showTree=s,C.frozen=!1),t==="follow"&&G.playing&&G.resetWalk());i==="range"&&(t==="detect"&&o.gap+2>o.detect&&(o.gap=o.detect-2,on("gap",o.gap)),t==="gap"&&o.gap+2>o.detect&&(o.detect=o.gap+2,on("detect",o.detect)),d("limitNote")&&(d("limitNote").hidden=o.gap<o.radius),on(t,s)),r&&xe("v-"+t);let u=i!=="range"&&!["follow","track","idle","mode","anchor","ease","reverse"].includes(t);G.refresh(u),t==="fx"&&!G.playing&&G.replayLine()}function ln(e){let n=C.d,t=gt(n);if(t){let a=t.match(/line (\d+)/);if(t.includes("waypoint"))Et("motion");else if(a)zt(+a[1]);else if(t.includes("name"))Et("lines");else if(t.includes("label")&&(Et("start"),n.mode==="auto"))return n.action="Talk",ln(e);Bt("issue",t),d("issue").scrollIntoView({block:"nearest"});return}let o=e?"GrugDialogue.rbxmx":"DialogueNPC.rbxmx";GRUG.download(o,Go(n,e),"application/octet-stream"),nt.studio(e?"rig":"demo",o)}d("fields").addEventListener("click",e=>{let n=e.target.closest("[data-go]");n&&!n.disabled&&(bt(),er(n.dataset.go,n))});d("fields").addEventListener("input",e=>qo(e.target,!1));d("fields").addEventListener("focusin",e=>{let n=e.target.dataset.set,t=d("emojiTarget");t&&n&&/^(speech|speaker|r[0-3])$/.test(n)&&(t.value=n,e.target.dataset.hadFocus="yes")});d("fields").addEventListener("change",e=>{if(e.target.id!=="addEmoji")return qo(e.target,!0);let n=e.target.value,t=d("v-"+d("emojiTarget").value);if(e.target.value="",!n||!t)return;let o=t.value.length,a=[0];if(typeof Intl.Segmenter=="function")for(let{index:u,segment:c}of new Intl.Segmenter(void 0,{granularity:"grapheme"}).segment(t.value))a.push(u+c.length);else for(let u of t.value)a.push(a.at(-1)+u.length);let i=u=>a.find(c=>c>=u)??o,r=t.dataset.hadFocus?i(t.selectionStart):o,s=t.dataset.hadFocus?i(t.selectionEnd):o;if(o-(s-r)+n.length>t.maxLength){d("emojiNote").textContent="Shorten this field first to leave room for the emoji.";return}t.setRangeText(n,r,s,"end"),t.dispatchEvent(new Event("input",{bubbles:!0})),t.focus({preventScroll:!0}),d("emojiNote").textContent="Inserted. Edit or remove it in the text field."});d("fields").addEventListener("toggle",e=>{e.target.classList.contains("rigGuide")&&e.target.isConnected&&(C.showTree=e.target.open)},!0);document.querySelectorAll("[data-tab]").forEach(e=>e.onclick=()=>Et(e.dataset.tab));d("undo").onclick=()=>Xo(Rt.pop(),!1);d("redo").onclick=()=>Xo(rn.pop(),!0);d("reset").onclick=()=>nt.confirm("Reset this project?","Start again with the Moon Café story, default appearance and NPC settings. You can undo this.","Reset",()=>{ce(),C.d=Qt(),C.id=1,C.frame=0,C.showTree=!1,C.poseTools=!1,Et("lines"),G.mode(!1,!1)});d("setup").onclick=()=>nt.studio();d("credits").onclick=nt.credits;d("story").onclick=nt.stories;d("part").onclick=()=>ln(!0);d("export").onclick=()=>ln(!1);d("save").onclick=()=>{let e=gt(C.d,!0);if(e){Bt("issue",e),d("issue").scrollIntoView({block:"nearest"});return}GRUG.download("GrugDialogue.json",JSON.stringify(C.d,null,2),"application/json"),Ko(gt(C.d)?"Draft saved":"Saved",{at:d("save")})};d("open").onclick=()=>d("file").click();d("file").onchange=async e=>{let n=e.target.files[0];if(e.target.value="",!!n)try{let t=await Uo(n);ce(),C.d=t,C.pointIndex=0,C.id=t.start,C.frame=0,C.showTree=!1,C.poseTools=!1,Et("lines"),G.mode(!1,!1),Ko("Opened",{at:d("open")})}catch(t){Bt("fileError",t.message||"Could not read this project."),d("fileError").scrollIntoView({block:"nearest"})}};for(let e of["closeUp","play","see","test","replay"])d(e).addEventListener("click",()=>{C.tab==="motion"&&xe()});document.addEventListener("keydown",e=>{if(d("modal").open||!(e.ctrlKey||e.metaKey)||e.altKey||e.target.closest("input,textarea,select"))return;let n=e.key.toLowerCase();(n==="z"||n==="y")&&(e.preventDefault(),n==="y"||e.shiftKey?d("redo").click():d("undo").click())});xe();GRUG.hydrate();function Ko(e,{at:n,bad:t=!1,hush:o=!1}={}){let a=n?.closest("dialog[open]")||document.body,i=a.querySelector(".maker-feedback");i||(i=document.createElement("span"),i.className="maker-feedback",i.setAttribute("role","status"),a.append(i)),i.textContent=e;let r=n?.closest("button");if(!(!r||o)){if(!t&&e.length<=12&&r.clientWidth>=e.length*6+6)r.setAttribute("data-confirm",e),clearTimeout(r._feedback),r._feedback=setTimeout(()=>r.removeAttribute("data-confirm"),1150);else if(t){let s=document.createElement("span");s.className="maker-error",s.textContent=e,n.insertAdjacentElement("afterend",s),setTimeout(()=>s.remove(),4200)}}}
