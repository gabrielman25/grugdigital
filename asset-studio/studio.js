var GrugStudio=(()=>{var io=Object.defineProperty;var yu=Object.getOwnPropertyDescriptor;var bu=Object.getOwnPropertyNames;var Mu=Object.prototype.hasOwnProperty;var Su=(s,e)=>{for(var t in e)io(s,t,{get:e[t],enumerable:!0})},wu=(s,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of bu(e))!Mu.call(s,i)&&i!==t&&io(s,i,{get:()=>e[i],enumerable:!(n=yu(e,i))||n.enumerable});return s};var Tu=s=>wu(io({},"__esModule",{value:!0}),s);var K0={};Su(K0,{HERO:()=>fu,TRY:()=>pu,mount:()=>j0});var Gt={magnifying_glass:'<path fill="currentColor" d="M6.5 1a5.5 5.5 0 0 1 4.437 8.749l3.556 2.846a1.351 1.351 0 1 1-1.898 1.898l-2.846-3.556A5.5 5.5 0 1 1 6.5 1m0 2a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7"></path>',cross:'<path fill="currentColor" d="M12.293 2.293a1 1 0 0 1 1.414 1.414L9.414 8l4.293 4.293a1 1 0 1 1-1.414 1.414L8 9.414l-4.293 4.293a1 1 0 1 1-1.414-1.414L6.586 8 2.293 3.707a1 1 0 1 1 1.414-1.414L8 6.586z"></path>',checkmark:'<path fill="currentColor" d="M13.293 3.293a1 1 0 1 1 1.414 1.414l-8 8a1 1 0 0 1-1.414 0l-4-4a1 1 0 1 1 1.414-1.414L6 10.586z"></path>',plus:'<path fill="currentColor" d="M8 1a1 1 0 0 1 1 1v5h5a1 1 0 1 1 0 2H9v5a1 1 0 1 1-2 0V9H2a1 1 0 0 1 0-2h5V2a1 1 0 0 1 1-1"></path>',arrow_left:'<path fill="currentColor" d="M7.293 1.293a1 1 0 1 1 1.414 1.414L4.414 7H14a1 1 0 0 1 0 2H4.414l4.293 4.293a1 1 0 0 1-1.414 1.414l-6-6a1 1 0 0 1 0-1.414z"></path>',arrow_right:'<path fill="currentColor" d="M7.293 1.293a1 1 0 0 1 1.414 0l6 6a1 1 0 0 1 0 1.414l-6 6a1 1 0 0 1-1.414-1.414L11.586 9H2a1 1 0 0 1 0-2h9.586L7.293 2.707a1 1 0 0 1 0-1.414"></path>',dice:'<path fill="currentColor" d="M13.5 5A1.5 1.5 0 0 1 15 6.5v7a1.5 1.5 0 0 1-1.5 1.5h-7A1.5 1.5 0 0 1 5 13.5V12h4.5A2.5 2.5 0 0 0 12 9.5V5z"></path> <path fill="currentColor" d="M9.5 1A1.5 1.5 0 0 1 11 2.5v7A1.5 1.5 0 0 1 9.5 11h-7A1.5 1.5 0 0 1 1 9.5v-7A1.5 1.5 0 0 1 2.5 1zM3 8a1 1 0 1 0 0 2 1 1 0 0 0 0-2m3-3a1 1 0 1 0 0 2 1 1 0 0 0 0-2m3-3a1 1 0 1 0 0 2 1 1 0 0 0 0-2"></path>',arrow_counterclockwise:'<path fill="currentColor" d="M8.458 1.014A7.001 7.001 0 1 1 1.938 11.5a1 1 0 0 1 1.732-1A5 5 0 1 0 3.419 6H5a1 1 0 0 1 0 2H1a1 1 0 0 1-1-1V3a1 1 0 0 1 2 0v1.397a7 7 0 0 1 6.458-3.383"></path>',shopping_bag:'<path fill="currentColor" d="M13.883 6a1 1 0 0 1 .994 1.11l-.778 7a1 1 0 0 1-.994.89H2.895a1 1 0 0 1-.993-.89l-.778-7A1 1 0 0 1 2.118 6zM5 7a1 1 0 1 0 0 2 1 1 0 0 0 0-2m6 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2M8 1a4 4 0 0 1 4 4h-2a2 2 0 0 0-4 0H4a4 4 0 0 1 4-4"></path>',arrow_up:'<path fill="currentColor" d="M8 1a1 1 0 0 1 .707.293l6 6a1 1 0 1 1-1.414 1.414L9 4.414V14a1 1 0 0 1-2 0V4.414L2.707 8.707a1 1 0 1 1-1.414-1.414l6-6 .073-.066A1 1 0 0 1 8 1"></path>',folder_zip:'<path fill="currentColor" d="M13 16h-2v-3h2z"></path> <path fill="currentColor" d="M12 8h1V7h2v5c0 .74-.403 1.383-1 1.73V13a1 1 0 0 0-1-1v-1h-1v1h-1a1 1 0 0 0-1 1v1H3a2 2 0 0 1-2-2V7h11zm-1 3h1v-1h-1zm1-1h1V9h-1zm-1-1h1V8h-1zM5.586 2a1 1 0 0 1 .707.293L8 4h5a2 2 0 0 1 2 2H1V4a2 2 0 0 1 2-2z"></path>',arrow_up_right:'<path fill="currentColor" d="M13 2a1 1 0 0 1 1 1v10a1 1 0 1 1-2 0V5.414l-8.293 8.293a1 1 0 1 1-1.414-1.414L10.586 4H3a1 1 0 0 1 0-2z"></path>'};var Ot=Uint8Array,jl=Uint16Array,Eu=Int32Array,Cu=new Ot([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Ru=new Ot([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),tx=new Ot([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Kl=function(s,e){for(var t=new jl(31),n=0;n<31;++n)t[n]=e+=1<<s[n-1];for(var i=new Eu(t[30]),n=1;n<30;++n)for(var r=t[n];r<t[n+1];++r)i[r]=r-t[n]<<5|n;return{b:t,r:i}},Ql=Kl(Cu,2),Iu=Ql.b,Pu=Ql.r;Iu[28]=258,Pu[258]=28;var ec=Kl(Ru,0),nx=ec.b,ix=ec.r,Lu=new jl(32768);for(Ze=0;Ze<32768;++Ze)kn=(Ze&43690)>>1|(Ze&21845)<<1,kn=(kn&52428)>>2|(kn&13107)<<2,kn=(kn&61680)>>4|(kn&3855)<<4,Lu[Ze]=((kn&65280)>>8|(kn&255)<<8)>>1;var kn,Ze;var Xs=new Ot(288);for(Ze=0;Ze<144;++Ze)Xs[Ze]=8;var Ze;for(Ze=144;Ze<256;++Ze)Xs[Ze]=9;var Ze;for(Ze=256;Ze<280;++Ze)Xs[Ze]=7;var Ze;for(Ze=280;Ze<288;++Ze)Xs[Ze]=8;var Ze,Du=new Ot(32);for(Ze=0;Ze<32;++Ze)Du[Ze]=5;var Ze;var Nu=function(s,e,t){return(e==null||e<0)&&(e=0),(t==null||t>s.length)&&(t=s.length),new Ot(s.subarray(e,t))};var Uu=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Mn=function(s,e,t){var n=new Error(e||Uu[s]);if(n.code=s,Error.captureStackTrace&&Error.captureStackTrace(n,Mn),!t)throw n;return n};var Fu=new Ot(0);var Ou=(function(){for(var s=new Int32Array(256),e=0;e<256;++e){for(var t=e,n=9;--n;)t=(t&1&&-306674912)^t>>>1;s[e]=t}return s})(),ku=function(){var s=-1;return{p:function(e){for(var t=s,n=0;n<e.length;++n)t=Ou[t&255^e[n]]^t>>>8;s=t},d:function(){return~s}}};var tc=function(s,e){var t={};for(var n in s)t[n]=s[n];for(var n in e)t[n]=e[n];return t};var ft=function(s,e,t){for(;t;++e)s[e]=t,t>>>=8},Sn=function(s,e,t){for(;t;++e)t-=s[e]=t%256,t/=256};var Yl=typeof TextEncoder<"u"&&new TextEncoder,Bu=typeof TextDecoder<"u"&&new TextDecoder,zu=0;try{Bu.decode(Fu,{stream:!0}),zu=1}catch{}function Zl(s,e){if(e){for(var t=new Ot(s.length),n=0;n<s.length;++n)t[n]=s.charCodeAt(n);return t}if(Yl)return Yl.encode(s);for(var i=s.length,r=new Ot(s.length+(s.length>>1)),a=0,o=function(h){r[a++]=h},n=0;n<i;++n){if(a+5>r.length){var l=new Ot(a+8+(i-n<<1));l.set(r),r=l}var c=s.charCodeAt(n);c<128||e?o(c):c<2048?(o(192|c>>6),o(128|c&63)):c>55295&&c<57344?(c=65536+((c&1023)<<10)|s.charCodeAt(++n)&1023,o(240|c>>18),o(128|c>>12&63),o(128|c>>6&63),o(128|c&63)):(o(224|c>>12),o(128|c>>6&63),o(128|c&63))}return Nu(r,0,a)}var so=function(s){var e=0;if(s)for(var t in s){var n=s[t].length;e+=n+4}return e>65535&&Mn(9),e},nc=function(s,e,t){return Math.max(s,e,t)>4294967295?t<0?20:28:0},Jl=function(s,e,t,n,i,r,a,o){var l=n.length,c=o&&o.length,h=t.extra,d=t.size;h&&h[1]&&Mn(9),ft(s,e,a>=0?33639248:67324752),e+=4,a>=0&&(s[e++]=20,s[e++]=t.os),s[e]=20,e+=2,s[e++]=t.flag<<1|(r<0&&8),s[e++]=i&&8,s[e++]=t.compression,s[e++]=t.compression>>8;var u=new Date(t.mtime==null?Date.now():t.mtime),p=u.getFullYear()-1980;if((p<0||p>119)&&Mn(10),ft(s,e,p<<25|u.getMonth()+1<<21|u.getDate()<<16|u.getHours()<<11|u.getMinutes()<<5|u.getSeconds()>>1),e+=4,r>=0){var g=nc(d,r,a);if(g){var _=new Ot(g-4);h=tc(h||{},{1:_}),Sn(_,0,d),Sn(_,8,r),a>=0&&(Sn(_,16,a),a=4294967295),d=r=4294967295}ft(s,e,t.crc),ft(s,e+4,r),ft(s,e+8,d)}ft(s,e+12,l),ft(s,e+14,so(h)),e+=16,a>=0&&(ft(s,e,c),ft(s,e+6,t.attrs),ft(s,e+10,a),e+=14),s.set(n,e),e+=l;for(var f in h){var m=h[f],y=m.length;ft(s,e,+f),ft(s,e+2,y),s.set(m,e+4),e+=4+y}return c&&(s.set(o,e),e+=c),e},Gu=function(s,e){return s>65535||e>4294967295?98:22},Vu=function(s,e,t,n,i,r){(n>65535||r>4294967295)&&(ft(s,e,101075792),s[e+4]=44,s[e+12]=s[e+14]=45,Sn(s,e+24,n),Sn(s,e+32,n),Sn(s,e+40,i),Sn(s,e+48,r),ft(s,e+56,117853008),Sn(s,e+64,e+t),s[e+72]=1,n=65535,i=r=4294967295,e+=76),ft(s,e,101010256),ft(s,e+8,n),ft(s,e+10,n),ft(s,e+12,i),ft(s,e+16,r)},ic=(function(){function s(e){this.filename=e,this.c=ku(),this.size=0,this.compression=0}return s.prototype.process=function(e,t){this.ondata(null,e,t)},s.prototype.push=function(e,t){this.ondata||Mn(5),this.c.p(e),this.size+=e.length,t&&(this.crc=this.c.d()),this.process(e,t||!1)},s})();var sc=(function(){function s(e){this.ondata=e,this.u=[],this.d=1}return s.prototype.add=function(e){var t=this;this.ondata||Mn(5);try{this.d&2&&Mn(4+(this.d&1)*8);var n=Zl(e.filename),i=n.length,r=e.comment,a=r&&Zl(r),o=a?a.length:0,l=i!=e.filename.length||a&&r.length!=o,c=i+so(e.extra)+30;i>65535&&Mn(11),o>65535&&Mn(15);var h=new Ot(c);Jl(h,0,e,n,l,-1,-1);var d=[h],u=function(){for(var m=0,y=d;m<y.length;m++){var E=y[m];t.ondata(null,E,!1)}d=[]},p=this.d;this.d=0;var g=this.u.length,_=tc(e,{f:n,u:l,o:a,t:function(){e.terminate&&e.terminate()},r:function(){if(u(),p){var m=t.u[g+1];m?Hu(m.r):t.d=1}p=1}}),f=0;e.ondata=function(m,y,E){if(m)t.ondata(m,y,E),t.terminate();else if(f+=y.length,d.push(y),E){var v=Math.max(f,e.size)>4294967295,b=new Ot(v?24:16);ft(b,0,134695760),ft(b,4,e.crc),Sn(b,8,f),Sn(b,v?16:12,e.size),d.push(b),_.c=f,_.b=c+f+b.length,_.crc=e.crc,_.size=e.size,p&&_.r(),p=1}else p&&u()},this.u.push(_)}catch(m){this.ondata(m,null,null)}},s.prototype.end=function(){var e=this;if(this.d&2){this.ondata(Mn(4+(this.d&1)*8,0,1),null,null);return}this.d?this.e():this.u.push({r:function(){e.d&1&&(e.u.splice(-1,1),e.e())},t:function(){}}),this.d=3},s.prototype.e=function(){for(var e=0,t=0,n=0,i=0,r=0,a=this.u;r<a.length;r++){var o=a[r];n+=46+o.f.length+so(o.extra)+nc(o.size,o.c,i)+(o.o?o.o.length:0),i+=o.b}for(var l=new Ot(n+Gu(this.u.length,i)),c=0,h=this.u;c<h.length;c++){var o=h[c];e=Jl(l,e,o,o.f,o.u,o.c,t,o.o),t+=o.b}Vu(l,e,i,this.u.length,n,t),this.ondata(null,l,!0),this.d=2},s.prototype.terminate=function(){for(var e=0,t=this.u;e<t.length;e++){var n=t[e];n.t()}this.d=2},s})();var Hu=typeof queueMicrotask=="function"?queueMicrotask:typeof setTimeout=="function"?setTimeout:function(s){s()};var rc=`
.gs{--lime:#9BE338;--ink:#1F1A17;--bg:#EFEFEF;--card:#fff;--soft:#E3E3DF;--text:#1F1A17;--mut:#5F5B55;--line:rgba(31,26,23,.24);--word:#1A2410;--deep:#466E07;--bad:#B3261E;color-scheme:light}
@media (prefers-color-scheme:dark){.gs:not([data-theme=light]){--bg:#17171A;--card:#26262B;--soft:#303036;--text:#ECECEF;--mut:#A9A9B2;--line:rgba(255,255,255,.24);--word:#F0F0F3;--deep:#9BE338;--bad:#FF9A8F;color-scheme:dark}}
.gs[data-theme=dark]{--bg:#17171A;--card:#26262B;--soft:#303036;--text:#ECECEF;--mut:#A9A9B2;--line:rgba(255,255,255,.24);--word:#F0F0F3;--deep:#9BE338;--bad:#FF9A8F;color-scheme:dark}
*{box-sizing:border-box;min-width:0}
.gs{background:var(--bg);color:var(--text);font:400 16px/1.45 'Grug Studio Sans','Helvetica Neue',Arial,sans-serif;-webkit-font-smoothing:antialiased}
button,input{font:inherit;color:inherit}
button{border:0;background:none;padding:0;cursor:pointer}
a{color:inherit;text-decoration:none}
h1,h2,p{margin:0}
h1{font-weight:900;font-size:clamp(32px,5cqi,52px);line-height:1.02;letter-spacing:-.025em}
h2{font-weight:800;font-size:clamp(22px,2.6cqi,28px);line-height:1.1;letter-spacing:-.02em}
:focus-visible{outline:3px solid var(--deep);outline-offset:2px;border-radius:8px}
.ic{width:1.15em;height:1.15em;fill:currentColor;flex:none;display:block}
[hidden]{display:none!important}
.wrap{max-width:1320px;margin-inline:auto;padding-inline:clamp(16px,3cqi,36px)}
canvas{position:absolute;inset:0;display:block;width:100%;height:100%}

.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:44px;padding:8px 20px;border-radius:99px;font-weight:700;background:var(--card);box-shadow:inset 0 0 0 2px var(--line);white-space:nowrap;transition:transform .15s}
.btn:active{transform:scale(.96)}
.btn.go{background:var(--lime);color:#1F1A17;box-shadow:none}
.btn.on{background:var(--text);color:var(--bg);box-shadow:none}
.btn.sq{padding:0;width:44px}

/* store */
.bar{position:sticky;top:0;z-index:20;background:var(--bg)}
.bar .wrap{display:flex;align-items:center;gap:16px;padding-block:14px}
.logo{height:30px;flex:none}.logo svg{height:100%;width:auto;display:block}
.find{position:relative;flex:1;max-width:760px;margin-inline:auto}
.find form{display:flex;align-items:center;gap:10px;height:52px;padding:0 6px 0 18px;border-radius:99px;background:var(--card);box-shadow:inset 0 0 0 2px var(--line)}
.find form:focus-within{box-shadow:inset 0 0 0 3px var(--text)}
.find input{flex:1;height:100%;border:0;background:none;outline:0;font-size:18px;font-weight:500}
.find input::placeholder{color:var(--mut);opacity:1}
.find input::-webkit-search-cancel-button{display:none}
.find form .btn{min-height:40px}
.sug{position:absolute;left:0;right:0;top:58px;margin:0;padding:8px;list-style:none;background:var(--card);border-radius:20px;box-shadow:0 14px 40px rgba(0,0,0,.24)}
.sug li{display:flex;align-items:center;gap:12px;min-height:44px;padding:0 14px;border-radius:12px;cursor:pointer;font-weight:500}
.sug li .ic{color:var(--mut)}
.sug li[aria-selected=true],.sug li:hover{background:var(--soft)}
.nav{display:flex;gap:8px;flex:none}
.nav b{font-variant-numeric:tabular-nums}

.pills{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;padding:4px 0}
.pills::-webkit-scrollbar{display:none}
.pill{flex:none;display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 16px;border-radius:99px;background:var(--card);font-weight:500}
.pill.on{background:var(--text);color:var(--bg)}
.pill:hover{filter:brightness(.95)}

.hero{display:grid;grid-template-columns:2fr 1fr 1fr;gap:20px;margin-top:14px}
.hero .card:first-child{grid-row:span 2}
.hero .card:first-child .pic{aspect-ratio:auto;flex:1}
.hero .card:first-child .t{font-size:22px}
section{margin-top:clamp(36px,5cqi,60px)}
.head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:16px}
.arr{display:flex;gap:8px}
.row{display:grid;grid-auto-flow:column;grid-auto-columns:clamp(190px,22cqi,262px);gap:18px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;padding-bottom:4px}
.row::-webkit-scrollbar{display:none}.row>*{scroll-snap-align:start}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(230px,44cqi),1fr));gap:26px 18px}

.card{position:relative;display:flex;flex-direction:column}
.pic{position:relative;display:block;width:100%;aspect-ratio:5/4;border-radius:14px;overflow:hidden;background:var(--c)}
.card .t{display:block;margin-top:10px;font-weight:700;line-height:1.2;letter-spacing:-.01em;padding-right:44px}
.card .d{display:block;margin-top:2px;color:var(--mut);font-size:14px;padding-right:44px}
.card>a{display:flex;flex-direction:column;flex:1}
.sv{position:absolute;right:-6px;bottom:0;width:44px;height:44px;display:grid;place-items:center;border-radius:50%;color:var(--mut);font-size:19px}
.sv:hover{background:var(--soft);color:var(--text)}
.sv[aria-pressed=true]{color:var(--deep)}
.tile{display:block;border-radius:14px;overflow:hidden;background:var(--c);color:var(--o)}
.tile .pic{border-radius:0;background:none}
.tile b{display:block;padding:0 14px 14px;font-weight:800;letter-spacing:-.01em;line-height:1.15}

.say{display:flex;align-items:center;gap:10px;margin:4px 0 14px;font-weight:700;font-size:18px}.say .ic{color:var(--deep)}.say.bad{color:var(--bad)}

/* results */
.res{display:grid;grid-template-columns:220px minmax(0,1fr);gap:36px;margin-top:20px}
.side{margin-left:-12px;position:sticky;top:92px;align-self:start;max-height:calc(100cqb - 110px);overflow:auto;scrollbar-width:none;padding-bottom:20px}
.side .here{font-weight:800;color:var(--text)}.side .here.on{color:var(--bg)}.side div button{padding-left:26px;font-size:15px}
.side p{font-weight:800;margin:18px 0 4px}.side p:first-child{margin-top:0}
.side button{display:block;width:100%;text-align:left;min-height:34px;padding:0 12px;border-radius:10px;color:var(--mut);font-weight:500}
.side button:hover{background:var(--soft);color:var(--text)}.side button.on{background:var(--text);color:var(--bg)}
.top{display:flex;align-items:flex-end;justify-content:space-between;gap:14px;flex-wrap:wrap;margin-bottom:14px}
.top h1::first-letter{text-transform:uppercase}
.sw{display:flex;gap:4px;overflow-x:auto;scrollbar-width:none;margin:0 -7px 18px;padding:2px}
.sw::-webkit-scrollbar{display:none}
.sw button{flex:none;width:44px;height:44px;display:grid;place-items:center}
.sw i{width:30px;height:30px;border-radius:50%;background:var(--c);box-shadow:inset 0 0 0 2px var(--line)}
.sw .on i{box-shadow:0 0 0 3px var(--bg),0 0 0 6px var(--text)}
.note{color:var(--mut);font-weight:500;margin:-4px 0 16px}
.end{height:200px}

/* cart */
.buy{display:grid;grid-template-columns:minmax(0,1fr) minmax(300px,380px);gap:clamp(24px,4cqi,56px);align-items:start}
.lic{position:sticky;top:92px;display:flex;flex-direction:column;gap:14px;padding:24px;border-radius:20px;background:var(--card)}
.price{display:flex;align-items:baseline;justify-content:space-between;gap:14px}.price h2{font-size:22px}.price b{font-weight:900;font-size:34px;letter-spacing:-.03em;line-height:1}.lic .d{color:var(--mut);font-size:14px}.lic p{font-weight:500}.lic .btn{min-height:54px;font-size:18px;width:100%}.lic .btn:disabled{opacity:.55;cursor:default}
.lic form{display:grid;gap:8px;margin-top:6px}.lic label{font-weight:700}.lic form div{display:flex;gap:8px}.lic form .btn{width:auto;font-size:16px;min-height:50px}
.lic input{flex:1;height:50px;padding:0 16px;border:0;border-radius:14px;background:var(--soft);font-size:16px}
.lic .bad{color:var(--bad)}.lic progress{width:100%;height:10px;accent-color:#9BE338}
.toast button{margin-left:16px;min-height:32px;font-weight:800;text-decoration:underline;text-underline-offset:3px}

/* item */
.item{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(320px,1fr);gap:clamp(20px,3cqi,44px);margin-top:14px;align-items:start}
.view{position:sticky;top:88px;height:min(68cqb,640px);border-radius:20px;overflow:hidden;background:var(--c);touch-action:pan-y;cursor:grab}
.view:active{cursor:grabbing}
.pan h1{font-size:clamp(30px,3.6cqi,44px);margin:2px 0 16px}
.crumb{display:inline-flex;align-items:center;gap:6px;min-height:36px;color:var(--mut);font-weight:500}.crumb:hover{color:var(--text)}
.wrapp{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:18px}
.sl{display:grid;grid-template-columns:104px minmax(0,1fr);align-items:center;gap:12px;min-height:44px;font-weight:500}
input[type=range]{-webkit-appearance:none;appearance:none;width:100%;height:44px;background:none;margin:0;cursor:pointer}
input[type=range]::-webkit-slider-runnable-track{height:8px;border-radius:9px;background:var(--tr,var(--soft))}
input[type=range]::-moz-range-track{height:8px;border-radius:9px;background:var(--tr,var(--soft))}
input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:26px;height:26px;margin-top:-9px;border-radius:50%;background:var(--text);border:4px solid var(--bg)}
input[type=range]::-moz-range-thumb{width:20px;height:20px;border-radius:50%;background:var(--text);border:4px solid var(--bg)}
.acts{display:flex;flex-wrap:wrap;gap:10px;margin-top:20px}
.acts .go{flex:1 1 180px;min-height:54px;font-size:18px}.acts .btn{min-height:54px}.acts .sq{width:54px}
.slot{aspect-ratio:5/4;border-radius:14px;background:var(--soft)}
footer{margin-top:70px;padding-block:28px 40px;color:var(--mut);font-size:15px}
footer .wrap{display:flex;gap:18px;align-items:center;justify-content:space-between;flex-wrap:wrap}


.gs{container-type:size;height:100%;overflow:hidden auto;position:relative;scroll-padding-top:84px;scrollbar-gutter:stable}
.hero .card:first-child .pic{min-height:300px}
.pic canvas,.view canvas{transition:opacity .25s}
.wait canvas{opacity:0}
.pic::after{content:"";position:absolute;inset:0;background:rgba(255,255,255,.28);opacity:0;pointer-events:none}
.wait .pic::after{animation:breathe 1.6s ease-in-out infinite}
@keyframes breathe{50%{opacity:1}}
.wait .t,.wait .d{background:var(--soft);border-radius:6px;min-height:1.1em;width:70%;padding:0}.wait .d{width:40%}
.wait .sv{visibility:hidden}
.failed .pic{opacity:.5}
.ring{position:absolute;right:18px;top:18px;width:34px;height:34px;transform:rotate(-90deg);opacity:0;transition:opacity .2s}.ring.on{opacity:1}
.ring circle{fill:none;stroke-width:5;stroke:rgba(31,26,23,.2)}.ring circle+circle{stroke:#1F1A17;stroke-dasharray:88;transition:stroke-dashoffset .2s}
.tabs{margin:0 0 10px}
.set{display:grid;grid-template-columns:104px minmax(0,1fr);gap:12px;align-items:start;padding:5px 0}
.set>span{min-height:36px;display:flex;align-items:center;font-weight:500;line-height:1.15}
.opts{display:flex;flex-wrap:wrap;gap:6px}
.opts .pill{min-height:36px;padding:0 13px}
.cols{display:flex;flex-wrap:wrap;gap:0;margin:-2px 0 0 -7px}
.cols button{width:44px;height:40px;display:grid;place-items:center}
.cols i{width:28px;height:28px;border-radius:50%;background:var(--c);box-shadow:inset 0 0 0 2px var(--line);display:grid;place-items:center;font-size:12px}
.cols .on i{box-shadow:0 0 0 3px var(--bg),0 0 0 6px var(--text)}
.cols .none i{background:var(--card);color:var(--mut)}
.panel{min-height:250px}
.toast{font:700 16px/1.45 'Grug Studio Sans','Helvetica Neue',Arial,sans-serif;position:absolute;left:50%;bottom:26px;translate:-50% 0;z-index:40;padding:13px 22px;border-radius:99px;background:#1F1A17;color:#fff;font-weight:700;box-shadow:0 10px 30px rgba(0,0,0,.3)}
@container (max-width:1020px){.res{display:block}.side{display:none}}
@container (min-width:1021px){.res .cats{display:none}}
@container (max-width:760px){
.bar .wrap{flex-wrap:wrap;gap:10px 12px;padding-block:10px}.logo{height:26px;margin-right:auto}.find{order:3;flex-basis:100%;max-width:none}.nav .btn{padding:0 14px}
.hero{grid-template-columns:1fr 1fr;gap:16px}.hero .card:first-child{grid-column:1/-1;grid-row:auto}.hero .card:first-child .pic{aspect-ratio:4/3;flex:none;min-height:0}
.grid{gap:20px 14px}.row{grid-auto-columns:44cqi;gap:14px;margin-inline:-16px;padding-inline:16px;scroll-padding-inline:16px}
.head .arr{display:none}
.item{display:block;margin-top:0}.view{top:126px;height:36cqb;margin-inline:-4px;z-index:5;margin-bottom:12px}
.buy{display:block}.lic{position:static;margin-top:28px;padding:20px}
.acts{flex-wrap:nowrap;gap:8px;position:sticky;bottom:0;padding:10px 0;background:var(--bg);z-index:6}.panel{min-height:0}.acts .go{flex:1 1 0;padding-inline:12px}.acts .sq{flex:none;width:50px}
.set,.sl{grid-template-columns:88px minmax(0,1fr)}
}
@media(prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}

.card .d:empty::before{content:"\\00a0"}.sv{bottom:auto;right:-8px;top:calc(100% - 50px)}
/* models that move */
.alive canvas{height:calc(100% - 60px);-webkit-mask-image:linear-gradient(#000 90%,transparent);mask-image:linear-gradient(#000 90%,transparent)}
.moves{position:absolute;inset:auto 0 0;display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;padding:4px 14px 14px;cursor:default;touch-action:pan-x}
.moves::-webkit-scrollbar{display:none}
.moves .pill{min-height:40px;padding:0 14px}.moves .pill:first-child{margin-left:auto}.moves .pill:last-child{margin-right:auto}
`;var ac=`
/* chat */
.asking .find{display:none}.asking .nav{margin-left:auto}
.chat{display:flex;flex-direction:column;max-width:980px;margin-inline:auto;min-height:calc(100cqb - 140px)}
.chat h1{text-align:center;margin:auto 0 24px;padding-top:24px}
.chat form{display:flex;align-items:center;gap:6px;height:64px;padding:0 8px;border-radius:99px;background:var(--card);box-shadow:inset 0 0 0 2px var(--line);width:100%;max-width:760px;margin-inline:auto}
.chat form:focus-within{box-shadow:inset 0 0 0 3px var(--text)}
.chat input{flex:1;height:100%;border:0;background:none;outline:0;font-size:19px;font-weight:500;padding:0 8px 0 18px}
.chat input::placeholder{color:var(--mut);opacity:1}
.chat form button{flex:none;width:48px;height:48px;border-radius:50%;display:grid;place-items:center;font-size:20px;color:var(--mut)}
.chat form .send{background:var(--lime);color:#1F1A17}
.chat form .again{display:none}
.chat .start{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;width:100%;max-width:760px;margin:24px auto auto;padding-bottom:24px}
.chat .start b{text-align:left;font-size:17px;padding:0 16px 16px}
.chat .log{display:none}
.chat.on h1,.chat.on .start{display:none}
.chat.on .again{display:grid}.chat.on input{padding-left:4px}
.chat.on .log{display:flex;flex-direction:column;gap:18px;flex:1;padding:18px 0 28px}
.chat.on form{position:sticky;bottom:18px;z-index:8;box-shadow:inset 0 0 0 2px var(--line),0 10px 30px rgba(0,0,0,.16)}
.chat.on form:focus-within{box-shadow:inset 0 0 0 3px var(--text),0 10px 30px rgba(0,0,0,.16)}
.chat .me{align-self:flex-end;max-width:80%;padding:12px 20px;border-radius:24px 24px 6px 24px;background:var(--text);color:var(--bg);font-weight:500;font-size:17px;overflow-wrap:anywhere;scroll-margin-top:12px}
.chat .it>p{font-weight:700;font-size:20px;line-height:1.3;letter-spacing:-.01em;margin-bottom:16px;max-width:680px}
.chat .grid{grid-template-columns:repeat(4,minmax(0,1fr));gap:20px 16px}
.chat .it .pills{margin-top:18px;flex-wrap:wrap}
@container (max-width:760px){
.chat{min-height:calc(100cqb - 130px)}.chat h1{margin-top:20px}
.chat .grid{grid-template-columns:1fr 1fr}.chat .it>p{font-size:18px}.chat .me{font-size:16px}
.chat .start{gap:10px}.chat .start b{font-size:14px;padding:0 10px 12px}.chat.on form{bottom:10px}.chat form{height:58px}.chat form button{width:44px;height:44px}
}
`;var oc={sgroceriesloops:{r0:"orange pink",r1:"blue",r2:"cream",r3:"green",r4:"",r5:"purple",r6:"yellow",r7:"pink",r8:"teal",r9:"",ra:"yellow",rb:"red",rc:"red",rd:"blue",re:"white",rf:"",rg:"",rh:"purple",ri:"cream",rj:"",rk:"teal",rl:"",rm:"brown",rn:"red"},sgroceriestomatoes:{r0:"brown red",r1:"",r2:"cream",r3:"green",r4:"",r5:"purple",r6:"orange",r7:"orange pink red",r8:"teal",r9:"green",ra:"",rb:"",rc:"red",rd:"",re:"white",rf:"",rg:"cream",rh:"purple",ri:"cream",rj:"red",rk:"teal",rl:"black",rm:"red",rn:"red"},sgrocerieschips:{r0:"brown red",r1:"white",r2:"",r3:"green",r4:"",r5:"purple",r6:"",r7:"pink",r8:"teal",r9:"",ra:"yellow",rb:"red",rc:"red",rd:"blue",re:"white",rf:"green",rg:"",rh:"purple",ri:"cream",rj:"",rk:"teal",rl:"",rm:"brown",rn:"red"},sdrinkssoda:{r0:"red pink",r1:"blue",r2:"green",r3:"orange",r4:"yellow",r5:"",r6:"orange",r7:"orange pink",r8:"blue",r9:"",ra:"orange",rb:"red",rc:"black",rd:"blue",re:"pink",rf:"green",rg:"",rh:"purple",ri:"orange",rj:"orange pink",rk:"teal",rl:"black",rm:"orange yellow",rn:"red"},scleaninglaundry:{r0:"red",r1:"purple",r2:"blue",r3:"green",r4:"purple",r5:"purple",r6:"orange",r7:"orange pink",r8:"green teal",r9:"white",ra:"brown green",rb:"red",rc:"red",rd:"blue green",re:"white",rf:"green",rg:"",rh:"purple",ri:"green",rj:"blue",rk:"teal",rl:"teal blue",rm:"brown purple",rn:"brown"},spharmacypaste:{r0:"pink red",r1:"blue",r2:"blue",r3:"green teal",r4:"yellow",r5:"purple",r6:"yellow",r7:"pink",r8:"teal green",r9:"black",ra:"brown",rb:"red pink",rc:"orange",rd:"blue",re:"white",rf:"green",rg:"",rh:"purple",ri:"orange",rj:"pink",rk:"teal",rl:"black",rm:"purple",rn:"pink red"},shardwareglue:{r0:"red pink",r1:"green",r2:"white purple",r3:"green",r4:"",r5:"purple",r6:"",r7:"orange",r8:"",r9:"green",ra:"yellow",rb:"white",rc:"red",rd:"blue",re:"white blue",rf:"",rg:"",rh:"purple",ri:"yellow",rj:"pink orange",rk:"blue",rl:"",rm:"",rn:"red pink"},spetcaredogfood:{r0:"red",r1:"blue",r2:"",r3:"green",r4:"yellow green",r5:"purple",r6:"",r7:"orange",r8:"blue",r9:"black",ra:"brown orange",rb:"red",rc:"red",rd:"blue",re:"",rf:"green",rg:"yellow",rh:"purple",ri:"yellow",rj:"orange",rk:"blue",rl:"black",rm:"yellow",rn:""},stoyscar:{r0:"red orange",r1:"blue",r2:"red blue",r3:"green orange",r4:"yellow",r5:"purple",r6:"red orange",r7:"red teal",r8:"blue pink",r9:"teal",ra:"green",rb:"green",rc:"red",rd:"blue",re:"green yellow",rf:"blue green",rg:"red yellow",rh:"purple",ri:"red",rj:"pink orange",rk:"blue",rl:"yellow",rm:"brown",rn:"red"},selectronicsbattery:{r0:"blue",r1:"blue",r2:"orange",r3:"",r4:"green yellow",r5:"blue",r6:"orange yellow",r7:"orange",r8:"teal green",r9:"",ra:"blue",rb:"red",rc:"blue",rd:"blue",re:"white",rf:"green red",rg:"green yellow",rh:"",ri:"orange",rj:"pink",rk:"teal",rl:"orange",rm:"orange",rn:"red"},sdairyeggseggs:{r0:"green",r1:"yellow",r2:"",r3:"yellow",r4:"",r5:"green",r6:"brown",r7:"pink",r8:"green",r9:"blue",ra:"brown",rb:"",rc:"orange",rd:"purple",re:"",rf:"green",rg:"",rh:"purple",ri:"",rj:"purple",rk:"",rl:"yellow",rm:"yellow",rn:""},smeatdelisausages:{r0:"",r1:"brown",r2:"pink",r3:"",r4:"brown",r5:"",r6:"",r7:"",r8:"red",r9:"",ra:"",rb:"green",rc:"brown orange",rd:"green",re:"green",rf:"blue",rg:"brown",rh:"blue",ri:"orange",rj:"brown",rk:"teal",rl:"blue",rm:"",rn:"pink"},sbakerydonuts:{r0:"pink",r1:"",r2:"",r3:"",r4:"brown",r5:"purple",r6:"",r7:"pink",r8:"teal",r9:"black",ra:"brown",rb:"",rc:"",rd:"blue",re:"",rf:"green",rg:"",rh:"",ri:"",rj:"pink",rk:"teal",rl:"",rm:"",rn:"brown"},sproduceapples:{r0:"brown red",r1:"red green",r2:"green",r3:"red",r4:"yellow orange",r5:"red",r6:"green",r7:"pink red",r8:"red",r9:"orange",ra:"red",rb:"brown red",rc:"red",rd:"blue",re:"",rf:"green",rg:"brown red",rh:"blue green",ri:"orange red pink",rj:"red pink",rk:"",rl:"green",rm:"green",rn:"green"},sfrozenpizza:{r0:"red",r1:"blue",r2:"",r3:"green",r4:"brown",r5:"purple",r6:"orange",r7:"pink green orange",r8:"yellow",r9:"brown",ra:"green",rb:"brown red",rc:"",rd:"blue",re:"cream white",rf:"green",rg:"yellow",rh:"purple",ri:"yellow orange",rj:"orange",rk:"teal",rl:"",rm:"",rn:"red"},sfrozenicecream:{r0:"",r1:"blue teal",r2:"",r3:"green",r4:"",r5:"purple",r6:"",r7:"",r8:"green teal",r9:"green",ra:"brown green",rb:"red",rc:"",rd:"blue",re:"",rf:"green teal",rg:"orange",rh:"pink purple",ri:"brown orange",rj:"brown orange",rk:"teal",rl:"",rm:"",rn:"red"}};var $s={style:{fdesklamp:{banker:"{extra}",mushroom:"{extra}"},flever:{floor:"{extra}"},fvalvewheel:{tap:"Brass",wall:"{wheel}"},fpushbutton:{"big dome":"{button}","e-stop":"{button}",arcade:"{button}"},fextinguisher:{bottle:"{tank}",co2:"{tank}",small:"{tank}",antique:"Brass"},ftoilet:{steel:""},fmailbox:{"wall slot":""},fclock:{cuckoo:"Wooden"}},seen:{console:{"cream|orange|woodgrain":"Orange","white|purple|pebble":"Purple","white|lime|tower":"Green","charcoal|yellow|woodgrain":"Yellow","brown|teal|pebble":"Teal"},consoleset:{"white|purple|pebble":"Purple","white|lime|tower":"Green"},handheld:{"bone|yellow|brick":"Gray","white|blue|micro":"Blue","black|blue|fold":"Blue","orange|lime|LCD game":"Green","teal|purple|flip pad":"Purple"},fextinguisher:{"white|brown|ivory|antique":"White","blue|mint|green|antique":"Copper","chrome|brown|ivory|antique":"Copper"},ftoilet:{"putty|black|hung":"Black","charcoal|white|pod":"White","brown|red|pod":"Red"},fmailbox:{"ivory|red|wall slot":"Gray","mustard|grey|wall slot":"Brass","sky|teal|wall slot":"Brass","putty|blue|slim":"Brown"},register:{"white|teal|touch":"Teal"},gem:{"citrine|teal|star":"Emerald","onyx|garnet|hexagon":"Garnet","violet|none|bar":"Blue"},crystal:{"tangerine|none|point":"Red","smoke|sapphire|spray":"Blue","violet|none|shard":"Blue","emerald|ruby|point":"Brown"},relic:{"smoke|teal|heartstone":"Teal","violet|none|throne":"Blue","aqua|rose|geodeheart":"Brown"},orb:{"onyx|citrine|ember":"Yellow","smoke|violet|ribbon":"Purple","aqua|magenta|smoke":"Pink"},pickup:{"cherry|orange|star":"Orange","blue|pink|capsule":"Pink","white|cherry|star":"Gold","night|blue|heart":"Blue","violet|cherry|core":"Yellow","white|night|cell":"Blue","orange|pink|capsule":"Pink"}}};var Yu=s=>s<=.04045?s/12.92:((s+.055)/1.055)**2.4,Zu=s=>{let e=parseInt(s.slice(1),16),[t,n,i]=[e>>16,e>>8&255,e&255].map(d=>Yu(d/255)),r=Math.cbrt(.4122214708*t+.5363325363*n+.0514459119*i),a=Math.cbrt(.2119034982*t+.6806995451*n+.1073969566*i),o=Math.cbrt(.0883024619*t+.2817188376*n+.6299787005*i),l=.2104542553*r+.793617785*a-.0040720468*o,c=1.9779984951*r-2.428592205*a+.4505937099*o,h=.0259040371*r+.7827717662*a-.808675766*o;return[l,Math.hypot(c,h),(Math.atan2(h,c)*180/Math.PI+360)%360]};function wn(s){let[e,t,n]=Zu(s),i=n<100||n>345;if(e<.27||e<.34&&t<(i?.022:.045))return["black"];if(t<.022||t<.035&&!(i&&n>40&&n<100)&&e<.9)return e>.85?["white"]:e<.4?["black","gray"]:["gray"];if(e>.92&&t<.04)return n>45&&n<115?["white","cream"]:["white"];let r=[],a=(o,l)=>{l&&r.push(o)};return a("cream",e>.74&&t<.085&&n>60&&n<110&&!(e<.8&&t>.06&&n>80)),a("red",(n<34.5||n>352)&&e<(t>.2?n<31.5?.675:.65:.63)&&t>(e<.45?n>27?.1:.07:.115)&&!(n>352&&e>.55)),a("pink",(n>335||n<26)&&e>.62&&t>.035&&!r.includes("red")||n>320&&n<=352&&e>.5&&t>.09||n>=26&&n<46&&e>.78&&t<.11||(n>340||n<18)&&e>.5&&e<.63&&t>.14),a("orange",n>=34.5&&n<78.5&&e>(n<50?.555:.58)&&t>(e>.8?.075:.102)),a("brown",n>20&&n<100&&e<.62&&t<.135&&(e<.45&&n>27||!r.includes("red"))||n>=50&&n<90&&e<.75&&t<.115&&t>.045||n>34&&n<80&&e<.56),a("yellow",n>=74&&n<114&&e>.68&&t>.085),a("green",n>=112&&n<172||n>=100&&n<112&&(e<.72||t<.1&&e<.8)),a("teal",n>=166&&n<218),a("blue",n>=212&&n<283.5),a("purple",n>=284&&n<342&&!(n>335&&e>.62)||n>=342&&t<.1&&e<.5&&t>.035),r.length?[...new Set(r)]:[...e>.8?["cream"]:e>.6&&t>.1&&i?["pink","orange"]:i?["brown"]:["gray"]]}var lc=s=>{let e=0,t={},n=o=>"#"+[1,3,5].map(l=>Math.min(255,Math.round(parseInt(o.slice(l,l+2),16)*1.22)).toString(16).padStart(2,"0")).join("");for(let[o,l]of s){e+=l;for(let c of wn(n(o)))t[c]=(t[c]||0)+l}for(let o in t)t[o]/=e;let i=["white","gray","black","cream","brown"],r=Object.entries(t).filter(o=>!i.includes(o[0])).sort((o,l)=>l[1]-o[1]),a=Object.entries(t).sort((o,l)=>l[1]-o[1]).filter(([o,l])=>l>=(o==="gray"?.6:i.includes(o)?.45:.3)).map(o=>o[0]);return!a.some(o=>!i.includes(o))&&r[0]?.[1]>.2&&r[0][1]>1.4*(r[1]?.[1]||0)&&a.push(r[0][0]),a};var Ju={"":["gray"],Gold:["yellow"],Brass:["yellow","brown"],Copper:["orange","brown"],Emerald:["green"],Garnet:["red"],Wooden:["brown"]};var Xe=s=>String(s).toLowerCase().normalize("NFD").replace(/[^a-z0-9]+/g," ").trim().split(" ").filter(Boolean),ls=s=>ju(s).toLowerCase().replace(/\b(purple|violet|blue|green|red|white) (fire|flames?)\b(?! (extinguisher|alarm|hydrant|pull|truck|place))/g,(e,t,n)=>({violet:"purple"}[t]||t)+"flame"),ju=s=>String(s).replace(/(\w)['’]s\b/g,"$1s"),wt=s=>Xe(ls(String(s))).join("-"),Ii=s=>s.length>3&&/(ches|shes|xes|sses)$/.test(s)?s.slice(0,-2):s.length>3&&/[^s]s$/.test(s)?s.slice(0,-1):s,pt=(s,e)=>s===e||Ii(s)===Ii(e),hn=s=>{let e=2166136261;for(let t=0;t<s.length;t++)e^=s.charCodeAt(t),e=Math.imul(e,16777619);return e^=e>>>16,e=Math.imul(e,2246822507),e^=e>>>13,e=Math.imul(e,3266489909),(e^e>>>16)>>>0},cs=s=>()=>{s=s+1831565813|0;let e=Math.imul(s^s>>>15,1|s);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},qs=(s,e)=>{s=s.slice();for(let t=s.length-1;t>0;t--){let n=Math.floor(e()*(t+1));[s[t],s[n]]=[s[n],s[t]]}return s},Zs=s=>{let e=parseInt(s.slice(1),16),t=(e>>16)/255,n=(e>>8&255)/255,i=(e&255)/255,r=Math.max(t,n,i),a=Math.min(t,n,i),o=(r+a)/2,l=r-a,c=0;return l&&(c=r===t?((n-i)/l+6)%6:r===n?(i-t)/l+2:(t-n)/l+4),[c*60,l?l/(1-Math.abs(2*o-1))*100:0,o*100]},Qe={red:"red",scarlet:"red",crimson:"red",maroon:"red",burgundy:"red",orange:"orange",peach:"orange",brown:"brown",tan:"brown",beige:"cream",cream:"cream",yellow:"yellow",mustard:"yellow",green:"green",lime:"green",olive:"green",mint:"green",teal:"teal",turquoise:"teal",cyan:"teal",aqua:"teal",blue:"blue",navy:"blue",azure:"blue",purple:"purple",violet:"purple",lavender:"purple",lilac:"purple",magenta:"pink",pink:"pink",black:"black",white:"white",gray:"gray",grey:"gray"},lo={red:"#d3202c",orange:"#f07a1c",yellow:"#f8cf30",green:"#3fa34a",teal:"#25b3a6",blue:"#2f62e0",purple:"#7a35d8",pink:"#ff7fbd",brown:"#83502b",white:"#f8f8f6",gray:"#8c8f94",black:"#232124"},ro={golden:["gold"],silvery:["silver"],wooden:["oak","walnut","cherry","ash","ebony","wood","pine","teak","mahogany","birch","maple"],wood:["wood","oak","walnut","cherry","ash","ebony"],stone:["stone","marble","slate","sandstone"],ancient:["verdigris","clipped"],round:["round"],rosegold:["rosegold"],antique:["retro","classic"],vintage:["retro","classic"],modern:["modern","touch","tablet"]},oo=new Set(["gold","golden","silver","silvery","bronze","copper","iron","platinum","wooden","wood"]),hi=/^(wear|worn|tarnish|age|dirt|rust|scratches|grime|dust|prints|stains)$/,Zn={rusty:["rust",.6,1],rusted:["rust",.6,1],worn:[hi,.65,1],old:[hi,.6,1],used:[hi,.5,.8],battered:[hi,.75,1],dirty:[/^(dirt|grime|dust|stains)$/,.7,1],dusty:["dust",.8,1],new:[hi,0,.08],clean:[hi,0,.1],shiny:[hi,0,.08],glowing:["glow",.6,1],bright:["glow",.6,1],mossy:["moss",.5,1],open:["open",.75,1],closed:["open",0,0],shut:["open",0,0],big:["size",.7,1],large:["size",.7,1],huge:["size",.9,1],small:["size",0,.1],tiny:["size",0,.04],tall:["tall",.8,1],short:["tall",0,.2],thick:["thick",.75,1],thin:["thick",0,.2]},Yn=new Set("a an the with and or of in on at for to from by some any my your me i im we you it is are this that want need show find get give make create generate provide looking search really very please type kind stuff thing things something asset assets prop props model models object objects 3d ps1 psx ps2 ps playstation 1 poly polygon lowpoly lowres unity unreal ue ue4 ue5 godot roblox blender gamemaker rpgmaker threejs maya fbx glb gltf obj png pbr engine gameready stylized stylised realistic pixelated style styles styled themed theme inspired vibe vibes vibey aesthetic like look looking free cheap best good cool nice awesome new2 pack packs bundle kit collection2 texture textures textured mesh meshes render file files download indie dev gamedev level scene environment environments use used2 ready".split(" ")),Ci=new Set("game games video set sets group various different small2 items item object low high full complete".split(" ")),cc=new Set("no not without non except minus avoid".split(" ")),Ku=new Set("cool nice game full high low small look one bundle".split(" ")),Qu=/^(inch|kg|g|ml|l|mm|mg|v|bit|pack)$/,ed=new Set("wall floor hand door window table desk head body face bed roof bench car cup pot".split(" ")),hc={one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,twelve:12,dozen:12,couple:2,few:3},td={rosegold:"rose gold",LCD:"LCD"},dc=s=>s.replace(/olour/g,"olor").replace(/\bgrey/gi,e=>e[0]+"ray"),hs=dc,kt=s=>td[s]||dc(String(s)).replace(/([a-z])([A-Z])/g,"$1 $2").replace(/[-_]/g," ").toLowerCase(),fc=s=>!!Qe[s],Pi=s=>!!Zn[s],co=s=>oo.has(s),uc=s=>"aeiou".includes(s);function nd(s,e){if(Math.abs(s.length-e.length)>2)return 9;let t=(r,a)=>r[a]===r[a-1]||r[a]===r[a+1]?.5:1,n=[0],i=n;for(let r=1;r<=e.length;r++)n[r]=n[r-1]+t(e,r-1);for(let r=1;r<=s.length;r++){let a=[n[0]+t(s,r-1)];for(let o=1;o<=e.length;o++){let l=s[r-1],c=e[o-1];a[o]=Math.min(n[o]+t(s,r-1),a[o-1]+t(e,o-1),n[o-1]+(l===c?0:uc(l)&&uc(c)?.8:1)),r>1&&o>1&&l===e[o-2]&&s[r-2]===c&&(a[o]=Math.min(a[o],i[o-2]+.7))}i=n,n=a}return n[e.length]+(s[0]===e[0]?0:.6)}var pc=s=>(s||"").split(";").filter(Boolean).map(e=>{let[t,n]=e.split("="),i=/^([\d.]+)-([\d.]+)$/.exec(n);return{id:t,not:n[0]==="!",any:n.replace(/^!/,"").split("|").map(r=>r.replace(/_/g," ").toLowerCase()),lo:i&&+i[1],hi:i&&+i[2]}}),os=s=>String(s||"").split(/\s+/).filter(Boolean).map(e=>{let t=/^([^:[]+)(?::([\d.]+))?(?:\[(.*)\])?$/.exec(e);return t&&{key:t[1].replace(/_/g," "),s:t[2]==null?8:+t[2],lim:pc(t[3])}}).filter(Boolean),Ri=s=>String(s||"").split(",").map(e=>e.trim()).filter(Boolean),ao=s=>s.map(Ii).join(" "),Ys=class{constructor(e){this.kinds=e.kinds.map(i=>({...i,controls:e.controls[i.controls]})).map(i=>({...i,ctl:Object.fromEntries(i.controls.flatMap(r=>r.items).map(r=>[r.id,r])),n:Xe(i.name),w:Xe((i.words||"")+" "+(e.themes?.words?.[i.id]||""))})),this.by=Object.fromEntries(this.kinds.map(i=>[i.id,i])),this.groups=[...new Set(this.kinds.map(i=>i.group))],this.cache=new Map;for(let i of this.kinds){i.opts={};for(let r of Object.values(i.ctl))r.options&&!(r.id in(i.fix||{}))&&(i.opts[r.id]=this.names(r).filter(a=>a!=="none").map(a=>[a,Xe(kt(a)).concat(Xe(a)),Xe((i.alias||{})[a]||"")]))}this.read(e.themes||{});let t=this.vocab=new Map,n=(i,r)=>{for(let a of i)a.length>3&&!t.has(a)&&t.set(a,r)};n(this.kinds.flatMap(i=>i.n),0),n([...this.phrases.keys()].filter(i=>!i.includes(" ")),0),n([...Object.keys(Qe),...Object.keys(Zn)],.1),n(this.kinds.flatMap(i=>i.w),.15),n(this.kinds.flatMap(i=>Object.values(i.opts).flatMap(r=>r.flatMap(a=>a[1]))),.3),this.glued=new Map(this.kinds.filter(i=>i.n.length>1).map(i=>[i.n.join(""),i.n]))}read(e){this.T={},this.phrases=new Map,this.gone=new Map,this.pics=e.pics||{},this.holds=Object.entries(e.holds||{}).map(([i,r])=>({id:i,words:Ri(r.words),list:os(r.kinds)})),this.means=new Map(Object.entries(e.means||{}).flatMap(([i,r])=>Ri(r).map(a=>[a,i.split(" ")])));let t=(i,r)=>{let a=Xe(ls(i)).join(" ");a&&!this.phrases.has(a)&&this.phrases.set(a,r)};e.genres||(e={rows:[],items:Object.fromEntries(Object.entries(e).filter(i=>Array.isArray(i[1])).map(([i,r])=>[i.toLowerCase(),{kinds:r.map(a=>a+":9").join(" ")}]))});let n=["genres","places","items"].flatMap(i=>Object.entries(e[i]||{}).map(([r,a])=>[r,i,a]));for(let[i,r,a]of n){let o={},l=[],c={},h=pc(a.any),d=Ri(a.also),u=Xe([i,...d].join(" ")).filter(g=>g.length>3&&!Yn.has(g)),p=this.T[i]={id:i,type:r,as:a.as||(r==="places"?`a ${i}`.replace(/^a (?=[aeiou])/,"an "):`a ${i} game`.replace(/^a (?=[aeiou])/,"an ")),look:a.look??i,say:a.say?a.say.split("|"):null,own:Ri(a.own),title:e.titles?.[i]||i[0].toUpperCase()+i.slice(1),strict:!!a.strict||r==="items"&&!!a.strict,hidden:!!a.hidden,alone:!!a.alone,narrow:a.narrow||[],fit:new Map};for(let g of os(a.kinds))g.key[0]==="~"?l.push({...g,key:g.key.slice(1)}):g.key[0]==="@"?c[g.key.slice(1)]=g:o[g.key.replace(/ /g,"")]=g;for(let g of this.kinds){let _=os(g.themes).find(y=>y.key===i),f=o[g.id]||l.filter(y=>pt(g.n.at(-1),y.key)||!this.told(n,g)&&[...g.n,...g.w].some(E=>pt(E,y.key))).sort((y,E)=>E.s-y.s)[0]||c[g.group],m=_||f||(!this.told(n,g)&&u.some(y=>[...g.n,...g.w].some(E=>pt(E,y)))?{s:5,lim:[]}:null);if(m&&m.s>0)p.fit.set(g.id,{s:m.s,rules:this.hold(g,[...m.lim,...h.filter(y=>!m.lim.some(E=>E.id===y.id))])});else if(h.length){let y=this.hold(g,h);y.length&&p.fit.set(g.id,{s:0,rules:y})}}if(![...p.fit.values()].some(g=>g.s)){delete this.T[i];continue}t(i,{theme:i}),d.forEach(g=>t(g,{theme:i,soft:!0}))}for(let i of e.absent||[]){let r=this.T[i.until],a=r&&this.kinds.filter(o=>r.fit.get(o.id)?.s);r&&(i={...i,near:i.until});for(let o of Ri(i.words)){let l=Xe(o),c=l.join(" ");r&&(this.phrases.get(c)?.theme===i.until||a.some(h=>l.every(d=>h.n.some(u=>pt(d,u))||(h.opts[h.main]||[]).some(u=>u[1].some(p=>pt(d,p))))))||this.kinds.some(h=>l.length===1?pt(h.n.at(-1),l[0])||!i.force&&(h.alone&&h.w.some(d=>pt(d,l[0]))||(h.opts[h.main]||[]).some(d=>d[1].some(u=>pt(u,l[0])))):h.name.includes(c))||this.gone.set(c,i)}}this.themes=Object.fromEntries((e.rows||[]).filter(i=>this.T[i]).map(i=>[this.T[i].title,[...this.T[i].fit].filter(r=>r[1].s>=5).sort((r,a)=>a[1].s-r[1].s).map(r=>r[0])]))}without(e){let t=this.holds.find(n=>n.words.some(i=>pt(i,e)));return t?t.by||=new Map(this.kinds.flatMap(n=>{let i=os(n.holds).find(o=>o.key===t.id),r=i||t.list.find(o=>o.key===n.id)||t.list.find(o=>o.key[0]==="~"?pt(n.n.at(-1),o.key.slice(1)):o.key==="@"+n.group);if(!r)return[];let a=this.hold(n,r.lim).map(({soft:o,...l})=>l);return[[n.id,r.lim.length?a:null]]})):new Map}told(e,t){return this.known_?.has(t.id)||(this.known_||=new Set(e.flatMap(([,,n])=>os(n.kinds).map(i=>i.key[0]==="@"?this.kinds.filter(r=>r.group===i.key.slice(1)).map(r=>r.id):i.key.replace(/ /g,"")).flat()))).has(t.id)}hold(e,t){let n=[];for(let i of t){if(i.id==="pics"){let c=this.pics[i.any[0]]?.[e.id];c?.length&&n.push({id:"~pics",seeds:new Set(c),soft:!0});continue}let r=e.ctl[i.id];if(!r||i.id in(e.fix||{}))continue;if(r.type==="range"){i.lo!=null&&n.push({id:i.id,lo:r.min+(r.max-r.min)*i.lo,hi:r.min+(r.max-r.min)*i.hi,soft:!0});continue}let a=r.type==="toggle"?[!0,!1]:this.names(r),o=i.any.map(c=>a.find(h=>String(h).toLowerCase()===c)).filter(c=>c!==void 0),l=i.not?a.filter(c=>!o.includes(c)):o;l.length&&l.length<a.length&&n.push({id:i.id,any:l,soft:!0})}return n}fit(e,t,n){let i=1,r=0;for(let a of t){let o=a.fit.get(e.id)?.s||0;if(o)r++;else if(a.type==="items"||a.strict&&!n)return 0;i*=(o||(n?1:2.2))/10}return r?i*10:0}names(e){return e?Array.isArray(e.options)?e.options:Object.keys(e.options||{}):[]}hits(e,t,n){let i=ro[n]||[n],r=(e.opts[t]||[]).filter(a=>i.includes(a[0]));return r.length?r.map(a=>a[0]):(e.opts[t]||[]).filter(a=>i.some(o=>a[1].some(l=>pt(o,l))||a[2].some(l=>pt(o,l)))).map(a=>a[0])}order(e){return[...new Set([e.main,...e.color,...Object.keys(e.opts)])].filter(t=>e.opts[t])}meant(e){return this.means?.get(e)||this.means?.get(Ii(e))}rule(e,t,n){let i=this.raw(e,t,n),r=i?.[0],a=$s.style[e.id];if(!Qe[t]||!r||r.id[0]==="~"||!e.color.includes(r.id))return i;let o=[{...r,tone:Qe[t]},...i.slice(1)];if(!a||n.has(e.main))return o;let l=/\{\w+\}/.exec(e.title)?.[0],c=this.names(e.ctl[e.main]),h=c.filter(d=>(a[d]??l)===`{${r.id}}`);return h.length&&h.length<c.length?[...o,{id:e.main,soft:!0,any:h}]:o}raw(e,t,n){let i=Zn[t];if(i){let c=Object.values(e.ctl).filter(h=>h.type==="range"&&(i[0]instanceof RegExp?i[0].test(h.id):h.id===i[0])&&!n.has(h.id));if(c.length)return c.map(h=>({id:h.id,lo:h.min+(h.max-h.min)*i[1],hi:h.min+(h.max-h.min)*i[2]}))}let r=["gold","silver","bronze","copper","iron","platinum"].includes((ro[t]||[t])[0])||this.meant(t),a=r?[...new Set([...e.color,...this.order(e)])]:this.order(e);for(let c of a){if(n.has(c)||Qe[t]&&e.ctl[c].type==="color"&&!e.color.includes(c))continue;let h=this.hits(e,c,t);if(h.length)return[{id:c,any:h}]}if(Qe[t]&&e.probe&&!n.has("~color"))return[{id:"~color",color:Qe[t]}];let o=c=>Object.entries(e.ctl[c].options).filter(([h,d])=>h!=="none"&&wn(d).includes(Qe[t])).map(h=>h[0]);if(Qe[t])for(let c of e.probe?[]:e.color){if(n.has(c))continue;let h=o(c);if(h.length)return[{id:c,any:h},...(e.pure||[]).filter(d=>d!==c&&!n.has(d)).map(d=>({id:d,soft:!0,any:["none",...o(d)]})),...Object.entries(e.plain||{}).filter(([d])=>!n.has(d)).map(([d,u])=>({id:d,soft:!0,any:u}))]}let l=Object.values(e.ctl).find(c=>c.type==="toggle"&&!n.has(c.id)&&[...Xe(c.id),...Xe(c.label)].some(h=>pt(h,t)));return l?[{id:l.id,any:[!0]}]:null}bar(e,t){let n=Zn[t];if(n)return Object.values(e.ctl).filter(o=>o.type==="range"&&(n[0]instanceof RegExp?n[0].test(o.id):o.id===n[0])).map(o=>n[1]>=.5?{id:o.id,lo:o.min,hi:o.min+(o.max-o.min)*.12}:{id:o.id,lo:o.min+(o.max-o.min)*.5,hi:o.max});if(Qe[t]&&e.probe)return[{id:"~color",others:Object.keys(lo).filter(a=>a!==Qe[t]),no:Qe[t]}];let i=[];for(let a of Qe[t]?e.color:this.order(e)){let o=e.ctl[a],l=this.names(o).filter(h=>h!=="none"),c=new Set(Qe[t]&&o.type==="color"?l.filter(h=>wn(o.options[h]).includes(Qe[t])):this.hits(e,a,t));c.size&&c.size<l.length&&i.push({id:a,any:l.filter(h=>!c.has(h))})}let r=Object.values(e.ctl).find(a=>a.type==="toggle"&&[...Xe(a.id),...Xe(a.label)].some(o=>pt(o,t)));return r&&i.push({id:r.id,any:[!1]}),i}phrase(e,t,n){if(!n&&(Yn.has(e[t])||Ci.has(e[t]))&&!this.kinds.some(i=>i.n[0]===e[t]&&i.n[1]===e[t+1])&&(!e[t+1]||!this.phrases.get(e[t]+" "+e[t+1])))return null;for(let i=Math.min(5,e.length-t);i;i--){let r=e.slice(t,t+i),a=r.join(" "),o=ao(r),l=(this.byName||=new Set(this.kinds.map(p=>p.n.join(" ")))).has(a),c=(this.byGroup||=new Map(this.groups.map(p=>[Xe(p).join(" "),p]))).get(a),h=p=>p&&(!this.T[p.theme].alone||i===e.filter(g=>!Yn.has(g)&&!Ci.has(g)).length)?p:null,d=h(this.phrases.get(a));if(c){let p=d&&this.T[d.theme];return{n:i,group:c,theme:p&&this.kinds.filter(g=>g.group===c).every(g=>(p.fit.get(g.id)?.s||0)>=3)?d.theme:null}}if(l)return{n:i,name:!0};if(d)return{n:i,theme:d.theme,gone:this.gone.has(a)?a:null};if(this.gone.has(a))return{n:i,gone:a};if((this.byStem||=new Set(this.kinds.map(p=>ao(p.n)))).has(o))return{n:i,name:!0};let u=h(this.phrases.get(o)||(this.stemmed||=new Map([...this.phrases].map(([p,g])=>[ao(p.split(" ")),g]))).get(o));if(u)return{n:i,theme:u.theme}}return null}parse(e,t={}){let n=e+(t.easy?"~":"");if(this.cache.has(n))return{...this.cache.get(n),kinds:[...this.cache.get(n).kinds]};let i=this.ask(e,t);return this.cache.size>300&&this.cache.clear(),this.cache.set(n,i),{...i,kinds:[...i.kinds]}}ask(e,t){let n={text:e.trim(),slug:wt(e),miss:[],fixed:null,group:null,themes:[],colors:[],off:[],not:[],count:0,gone:null},i=Xe(ls(e)),r=[],a=this.known||=(()=>{let v=new Set([...this.phrases.keys()].flatMap(b=>b.split(" ")).concat([...this.gone.keys()].flatMap(b=>b.split(" ")),this.groups.flatMap(Xe),Object.keys(Qe),Object.keys(Zn),Object.keys(ro),Object.keys(hc),[...Yn,...Ci,...cc],this.kinds.flatMap(b=>[...b.n,...b.w,...Object.values(b.ctl).filter(M=>M.type==="toggle").flatMap(M=>Xe(M.label)),...Object.values(b.opts).flatMap(M=>M.flatMap(x=>[...x[1],...x[2]]))])));return new Set([...v,...[...v].map(Ii)])})();i=i.flatMap(v=>{if(a.has(v)||a.has(Ii(v))||/^\d+$/.test(v))return[v];if(this.glued.has(v))return this.glued.get(v);let b=null,M=9;if(v.length>3)for(let[x,T]of this.vocab){let N=nd(v,x)+T;N<M&&(M=N,b=x)}return b&&M<=(v.length>6?2:v.length>5?1.5:1.15)?((n.fixed||={})[v]=b,[b]):(n.miss.push(v),[])});for(let v=0;v<i.length;v++)if(cc.has(i[v])&&i[v+1]){let b=1;for(;Yn.has(i[v+b])&&i[v+b+1];)b++;n.not.push(i[v+b]),["or","nor"].includes(i[v+b+1])&&i[v+b+2]&&(n.not.push(i[v+b+2]),b+=2),i.splice(v,b+1),v--}i.length>1&&i.includes("low")&&i.includes("poly")&&(i=i.filter(v=>v!=="low"));let o=i.filter(v=>!Yn.has(v)&&!Ci.has(v)),l=[];for(let v=0;v<i.length;){let b=this.phrase(i,v,!o.length);if(!b){l.push(i[v++]);continue}let M=i.slice(v,v+b.n);v+=b.n,b.name?l.push(...M):b.gone&&!b.theme?(M.length===1&&ed.has(M[0])?(r.push([M[0]]),(n.loose||=[]).push(M[0])):n.miss.push(b.gone),n.gone||=this.gone.get(b.gone),n.lack=(n.lack||[]).concat(b.gone)):(b.gone&&(n.miss.push(b.gone),n.lack=(n.lack||[]).concat(b.gone)),b.group&&!n.group&&(n.group=b.group),b.theme&&(n.themes.some(x=>x.id===b.theme)||n.themes.push(this.T[b.theme]),r.push(Object.assign(M,{theme:b.theme}))))}let c=l.filter(v=>Ku.has(v));i=l.filter(v=>!Yn.has(v)),i=i.filter(v=>{let b=hc[v]||/^\d{1,2}$/.test(v)&&!Qu.test(l[l.indexOf(v)+1]||"")&&+v;return b?(n.count||=b,!1):!0}),(i.some(v=>!Ci.has(v))||n.themes.length||n.group)&&(i=i.filter(v=>!Ci.has(v)||this.kinds.some(b=>b.n.includes(v)&&b.n.every(M=>l.some(x=>pt(M,x))))));let h=i.find(v=>this.meant(v));if(h&&!n.group&&!i.some(v=>this.kinds.some(b=>b.n.some(M=>pt(M,v))))&&i.push(...this.meant(h).filter(v=>this.kinds.some(b=>b.n.includes(v)))),n.words=i,n.colors=i.filter(v=>Qe[v]),n.gone&&!i.some(v=>!Qe[v]&&!Zn[v])&&!n.themes.length&&!n.group){let v=Ri(n.gone.near),b=v.map(x=>this.ask([...i,x].join(" "),t)),M=new Set;return n.kinds=b.flatMap(x=>x.kinds).filter(x=>!M.has(x.k.id)&&M.add(x.k.id)),n.themes=b[0].themes,n.named=b[0].named,n.group=b[0].group,n.nearest=v[0],n.head=n.themes[0]?.title||v[0][0].toUpperCase()+v[0].slice(1),n.note=`No ${n.lack.join(" or ")} yet`,n.none=n.all=!1,n.deck=n.kinds.length>1,n}let d=n.group&&!n.themes.length?this.kinds.filter(v=>v.group===n.group):this.kinds,u=0,p=d.map(v=>{let b=0,M=0,x=[];for(let T of i)v.n.some(N=>pt(N,T))?(b+=6,M++,x.push(T)):!Zn[T]&&!Qe[T]&&!oo.has(T)&&v.w.some(N=>pt(N,T))?(b+=4.4,this.order(v).some(N=>this.hits(v,N,T).length)||x.push(T)):!Qe[T]&&!Zn[T]&&!oo.has(T)&&this.hits(v,v.main,T).length&&(b+=4);return v.n.every(T=>i.some(N=>pt(T,N)))&&(b+=4),b&&n.themes.length&&!M&&!this.fit(v,n.themes)&&(b=0),u=Math.max(u,b),{k:v,s:b,said:x}});n.named=u>0,!u&&n.loose&&n.miss.push(...n.loose);let g=n.themes,_;if(u){if(_=p.filter(v=>v.s>=u*.7),g.length){let v=g.find(b=>b.strict);if(v){let b=_.filter(M=>this.fit(M.k,g)>0);b.length?_=b:_.forEach(M=>{M.lost=r.find(x=>x.theme===v.id)?.join(" ")||v.id})}_.forEach(b=>{b.s+=this.fit(b.k,g)*.4})}}else if(g.length){let v=b=>d.map(M=>({k:M,s:this.fit(M,g,b),said:[]})).filter(M=>M.s>0);_=v(!1),_.length<4&&g.length>1&&(_=v(!0)),_.length||(_=d.filter(b=>g.some(M=>M.fit.get(b.id)?.s)).map(b=>({k:b,s:Math.max(...g.map(M=>M.fit.get(b.id)?.s||0)),said:[]})))}else _=p.map(v=>({...v,said:[]}));if(_=_.map(v=>{let b=new Set,M=[],x=v.lost?[v.lost]:[],T=I=>M.some(P=>!P.soft&&P.any?.every(A=>Xe(kt(A)).some(R=>pt(R,I)))),N=I=>I.forEach(P=>{if(!P.soft)b.add(P.id);else if(M.some(R=>R.id===P.id))return;let A=M.findIndex(R=>R.soft&&R.id===P.id);A>=0&&M.splice(A,1),M.push(P)});for(let I of i){if(v.said.includes(I))continue;let P=this.rule(v.k,I,b);if(!P){T(I)||x.push(I);continue}N(P)}if(u){for(let I of[...r,...(n.lack||[]).map(P=>P.split(" "))])if(I.length===1&&!v.k.n.includes(I[0])){let P=this.rule(v.k,I[0],b);P&&!P[0].color?(N(P),n.miss.includes(I[0])&&(v.found||=[]).push(I[0]),v.lost===I.join(" ")&&x.shift()):T(I[0])&&v.lost===I.join(" ")&&x.shift()}}if(u){for(let I of c)if(!v.k.n.includes(I)){let P=this.rule(v.k,I,b);P&&N(P)}}for(let[I,P]of g.flatMap(A=>(A.fit.get(v.k.id)?.rules||[]).map(R=>[A,R])))if(!b.has(P.id)){let A=M.find(R=>R.soft&&R.id===P.id);if(!A)M.push({...P,theme:!0});else if(A.any&&P.any){let R=A.any.filter(L=>P.any.includes(L));R.length&&(A.any=R)}else A.lo!=null&&P.lo!=null&&Math.max(A.lo,P.lo)<Math.min(A.hi,P.hi)&&(A.lo=Math.max(A.lo,P.lo),A.hi=Math.min(A.hi,P.hi))}for(let I of n.not)for(let P of[...this.bar(v.k,I),...this.without(I).get(v.k.id)||[]]){let A=M.findIndex(R=>R.id===P.id);if(A>=0&&M[A].any&&P.any){let R=M[A].any.filter(L=>P.any.includes(L));R.length?M[A]={...M[A],any:R}:M[A].theme&&(M[A]=P)}else A>=0&&M.splice(A,1),M.push(P)}for(let I of[...M])for(let[P,A]of Object.entries(v.k.show?.[I.id]||{}))if(!b.has(P)&&!I.soft){b.add(P);let R=M.findIndex(L=>L.id===P);R>=0&&M.splice(R,1),M.push({id:P,any:A})}return{k:v.k,rules:M,off:x,s:v.s,found:v.found}}),n.not.length){let v=_.filter(b=>!n.not.some(M=>b.k.n.some(x=>pt(x,M))||this.T[this.phrases.get(M)?.theme]?.fit.get(b.k.id)?.s>=6||this.without(M).get(b.k.id)===null));v.length?_=v:n.held=n.not.find(b=>_.every(M=>this.without(b).get(M.k.id)===null))}if(!u&&n.colors.length){let v=_.filter(b=>!b.rules.some(M=>!M.soft&&!M.theme&&M.id!=="~color"&&M.id!==b.k.color[0]&&M.any&&b.k.color.includes(M.id)&&i.some(x=>Qe[x]&&M.any.every(T=>wn(b.k.ctl[M.id].options[T]).includes(Qe[x])||Xe(kt(T)).includes(x)))));v.length>3&&(_=v)}let f=_.flatMap(v=>v.found||[]);f.length&&(n.miss=n.miss.filter(v=>!f.includes(v)));let m=Math.min(..._.map(v=>v.off.length));_=_.filter(v=>v.off.length===m),n.off=m&&_.length?_[0].off:[],n.all=!n.named&&!n.group&&!g.length&&(!i.length||m===i.length),n.kinds=_.length?_:d.map(v=>({k:v,rules:[],off:[],s:0})),n.none=n.miss.length>0&&!n.named&&!i.length&&!g.length&&!n.group,(n.none||n.all)&&n.kinds.forEach(v=>{v.s=0}),n.kinds.sort((v,b)=>b.s-v.s);let y=n.kinds.length===1&&n.named?n.kinds[0]:null,E=[...n.miss,...n.off];return n.head=n.none?"Everything":Xe(ls(e)).map(v=>n.fixed?.[v]||v).filter(v=>!n.miss.some(b=>b.split(" ").includes(v))).join(" ")||g[0]?.title||"Everything",n.note=n.none||!n.off.length&&E.length?`No ${n.miss.join(" ")} yet`:E.length?`No ${E.join(" ")} ${y?y.k.name:"items"} yet`:n.held?`No ${y?y.k.name:"items"} without ${n.held} yet`:"",n.deck=n.kinds.length>1,n}fits(e,t,n){let i=n&&e.rules.some(r=>r.tone)?this.tone(e.k,t):null;return e.rules.every(r=>{if(i&&r.tone)return i.includes(r.tone);if(i&&r.soft&&!r.theme&&(r.id===e.k.main||e.k.color.includes(r.id)))return!0;if(r.seeds)return!n||r.seeds.has(n.seed);let a=n&&oc[e.k.id]?.[n.seed];if(r.color)return a!=null?a.split(" ").includes(r.color):wn(t[r.id]).includes(r.color);if(r.no)return!(a!=null?a.split(" "):wn(t[r.id])).includes(r.no);if(r.any)return r.any.includes(t[r.id]);let o=r.theme&&n?(r.hi-r.lo)*.6:1e-6;return t[r.id]>=r.lo-o&&t[r.id]<=r.hi+o})&&Object.entries(e.k.fix||{}).every(([r,a])=>t[r]===a)}locks(e,t){let n=cs(hn(e.k.id+t)),i={...e.k.fix||{}};for(let o of e.rules){if(o.seeds)continue;let l=e.k.ctl[o.id];if(o.color)i[o.id]=o.color;else if(o.others)i[o.id]=o.others[Math.floor(n()*o.others.length)];else if(o.any)i[o.id]=o.any[Math.floor((o.theme?n()**1.4:n())*o.any.length)];else{let c=o.lo+(o.hi-o.lo)*n();i[o.id]=l.step?Math.round(c/l.step)*l.step:c}}let r=e.k.ctl[e.k.main],a=n();if(r&&!(r.id in i)&&!i["~color"]){let o=this.names(r).filter(l=>!/^(none|auto|by era|nothing)$/.test(l));i[r.id]=o[Math.floor(a*o.length)]}return i}sees(e,t){return id(e).includes(Qe[t]||t)}async*stream(e,t,n=new Set,i=async()=>[]){let r=cs(hn(e.slug+"/"+t)),a=!e.words.length&&!e.themes.length,o=0,l=qs(e.kinds,r).map(_=>({e:_,items:null,n:0,left:0,r:.92+r()*.16})),c=Math.max(...l.map(_=>_.e.s),.001),h=async _=>{_.items||(_.items=qs((await i(_.e.k.id)).filter(f=>this.fits(_.e,f.p,f)&&!n.has(f.k+f.seed)),cs(hn(_.e.k.id+e.slug+t))),l.length>8&&!e.words.length&&!e.themes.length&&_.items.sort((f,m)=>!!m.cover-!!f.cover),_.left=_.items.length)},d=_=>{let f=(hn(e.slug+"/"+t+"/"+o++)%60466176).toString(36).padStart(5,"0");return{k:_.k.id,seed:f,q:e.slug,locks:this.locks(_,f),live:!0}};if(await Promise.all(l.filter(_=>_.e.k.ready).map(h)),!l.length)return;if(l.length===1){await h(l[0]);for(let _ of l[0].items)yield{..._};for(;;)yield d(l[0].e)}let u=[],p=Math.min(5,l.length-1),g=l.some(_=>_.left);for(let _=0;;_++){let f=u.slice(-p),m=u.slice(-2).map(b=>this.by[b].group),y=null,E=-1;for(let b of l){if(f.includes(b.e.k.id))continue;let M=c>.001?Math.max(.12,b.e.s/c):1,x=M**1.3*.6**b.n*b.r*(b.left?1:a&&g?.02:g?.52:1)*(m.includes(b.e.k.group)&&e.themes.length?.8:1);x>E&&(E=x,y=b)}y.n++,u.push(y.e.k.id),await h(y);let v=y.items[y.items.length-y.left];v?(y.left--,yield{...v}):yield d(y.e),_%40===39&&l.forEach(b=>{b.n=Math.max(0,b.n-2)})}}async row(e,t,n=14){let i=[],r=this.parse(e.toLowerCase()),a=new Set;for(let o of r.kinds){if(i.length>=n)break;if(!o.k.ready||o.s<4||a.has(o.k.id))continue;let l=(await t(o.k.id)).filter(h=>this.fits(o,h.p,h)),c=l.find(h=>h.cover)||l[0];c&&(a.add(o.k.id),i.push(c))}return i}seen(e,t){return $s.seen[e.id]?.[[...new Set([...e.color,e.main])].map(n=>t[n]).join("|")]}look(e,t){return this.seen(e,t)??$s.style[e.id]?.[t[e.main]]}tone(e,t){let n=this.look(e,t);if(n==null)return null;let i=/^\{(\w+)\}$/.exec(n)?.[1];return i?wn(e.ctl[i].options[t[i]]):Ju[n]||(Qe[n.toLowerCase()]?[Qe[n.toLowerCase()]]:[])}title(e,t,n=e.title){let i=n===e.title,r=i?this.look(e,t):null;r!=null&&(n=n.replace(/\{\w+\}/,r));let a=(l,c=0)=>l.replace(/\{(~?\w+)\}/g,(h,d)=>{let u=t[d],p=e.alias?.[u];return d[0]==="~"?u||"":u==null||u==="none"||u==="auto"||u==="by era"||u==="plain"&&d!=="pattern"?"":p&&c<2?a(p,c+1):kt(u)}),o=(i&&!e.alone?a(n)+" "+e.name:a(n)).replace(/\s+/g," ").trim().split(" ").filter((l,c,h)=>l!==h[c-1]&&!(c<h.length-1&&l===h.at(-1)&&i)).join(" ");return o?o[0].toUpperCase()+o.slice(1):""}sub(e,t){let n=e.sub?this.title(e,t,e.sub):"",i=Object.values(e.ctl).find(o=>o.type==="range"&&/^(wear|worn)$/.test(o.id)),r=i&&t[i.id],a=r==null?"":r>.72?"battered":r>.45?"worn":r<.1?"new":"";return[/^(With|Lid|Plain)$/.test(n)?"":n,a].filter(Boolean).join(", ").replace(/^./,o=>o.toUpperCase())}main(e,t){if(e.probe)return t["~color"];if(!e.color.length)return e.tint;let n=e.ctl[e.color[0]],i=e.color[0];return e.show?.[i]&&Object.entries(e.show[i]).some(([r,a])=>!a.includes(t[r]))&&(i=e.color[1]||i),e.ctl[i].options[t[i]]||n.options[t[n.id]]||"#8c8f94"}suggest(e){let t=Xe(ls(e));if(!t.length)return[];let n=t.at(-1),i=t.slice(0,-1),r=[],a=6,o=(f,m=a)=>{let y=[...i,f].join(" ");r.length<m&&y!==t.join(" ")&&!r.includes(y)&&r.push(y)},l=i.some(f=>Qe[f]),c=Object.values(this.T).filter(f=>!f.hidden&&!f.alone),h=i.length?this.parse(i.join(" ")):null,d=h?.themes.length?h.themes:null,u=this.parse(e);if(u.themes.length&&this.phrases.has(t.join(" ")))for(let f of u.themes[0].narrow)r.includes(f)||r.push(f);let p=this.kinds.filter(f=>f.n.some(m=>m.startsWith(n))||f.name.toLowerCase().startsWith(n)).filter(f=>!d||this.fit(f,d)>0||!d.some(m=>m.strict)).sort((f,m)=>m.n[0].startsWith(n)-f.n[0].startsWith(n)),g=i.length&&!d&&!l&&!i.some(f=>Yn.has(f))?[]:c.filter(f=>f.id.startsWith(n)||f.id.split(" ").some(m=>m.startsWith(n))||[...this.phrases].some(([m,y])=>y.theme===f.id&&n.length>2&&m.startsWith(n))).filter(f=>!d?.includes(f)).sort((f,m)=>m.id.startsWith(n)-f.id.startsWith(n)),_=f=>f.id.startsWith(n)||f.id.split(" ").some(m=>m.startsWith(n))?f.id:[...this.phrases].find(([m,y])=>y.theme===f.id&&m.startsWith(n))?.[0]||f.id;if(p.slice(0,g.length?3:4).forEach(f=>o(f.name)),g.slice(0,3).forEach(f=>o(_(f))),p.forEach(f=>o(f.name,5)),!l)for(let f in Qe)f.startsWith(n)&&o(f);for(let f of this.groups)f.toLowerCase().startsWith(n)&&o(f.toLowerCase());if(n.length>2&&!d){for(let f of this.kinds)for(let m of f.opts[f.main]||[])m[1][0]?.startsWith(n)&&o(kt(m[0])+" "+f.name);for(let f of this.kinds)f.w.some(m=>m.startsWith(n))&&o(f.name)}if(!l&&u.named&&u.kinds.length<3&&!u.miss.length){for(let f of["red","blue","golden","green","purple"])if(r.length<a&&!t.includes(f)){let m=f+" "+t.join(" ");!this.parse(m).off.length&&!r.includes(m)&&r.push(m)}}return r.slice(0,a)}},id=s=>{let e=new Map;for(let t=0;t<s.length;t+=4)if(s[t+3]>200){let n="#"+[0,1,2].map(i=>(s[t+i]&248).toString(16).padStart(2,"0")).join("");e.set(n,(e.get(n)||0)+1)}return lc([...e])};var Js=["no","one","two","three","four","five","six","seven","eight"],sd={first:0,"1st":0,second:1,"2nd":1,third:2,"3rd":2,fourth:3,"4th":3,fifth:4,"5th":4,sixth:5,"6th":5,seventh:6,eighth:7,ninth:8,tenth:9},rd=[[/\b(older|more worn|more old|aged|cheap(er)?( |-)look(ing)?|cheaper|scruffier|rougher|grittier|shabbier|more beat ?up|more used|more battered|more damaged)\b/g,"worn"],[/\b(rustier|more rust(y)?)\b/g,"rusty"],[/\b(dirtier|filthier|more dirty|grimier)\b/g,"dirty"],[/\b(newer|cleaner|fresher|less worn|less old|less dirty|less rusty|less battered|brand new)\b/g,"clean"],[/\b(fancier|fancy|posher|more expensive( |-)?(looking)?|expensive( |-)looking|richer|more luxurious|luxurious)\b/g,"golden"],[/\b(bigger|larger|huger)\b/g,"big"],[/\b(smaller|tinier)\b/g,"small"],[/\b(darker)\b/g,"black"],[/\b(lighter|paler)\b/g,"white"],[/\btoo (new|clean|shiny)\b/g,"worn"],[/\btoo (old|dirty|worn|rusty|battered|used)\b/g,"clean"],[/\btoo (dark)\b/g,"white"],[/\btoo (light|bright|pale)\b/g,"black"],[/\btoo (big|large)\b/g,"small"],[/\btoo small\b/g,"big"],[/\btoo (?=(red|orange|yellow|green|teal|blue|purple|pink|brown|white|gray|grey|black)\b)/g,"not "],[/\b(redder)\b/g,"red"],[/\b(bluer)\b/g,"blue"],[/\b(greener)\b/g,"green"],[/\b(scarier|creepier|spookier|more scary|more creepy|more spooky|more horror)\b/g,"horror"],[/\b(cuter|cozier|cosier|more cute|more cozy)\b/g,"cozy"],[/\b(more magical|more fantasy)\b/g,"fantasy"],[/\b(more futuristic|more sci ?-?fi|more high tech)\b/g,"sci fi"],[/\b(more medieval)\b/g,"medieval"],[/\b(more retro|more vintage)\b/g,"retro"]],ad=/^(hi|hey|hello|yo|ok|okay|so|well|um|please|pls|can you|could you|would you|will you|can i (get|have|see)|could i (get|have|see)|may i have|i am (looking for|after|making|building|working on)|i('| a)?m (looking for|after|making|building|working on)|i need|i want|i would (like|love)|i'?d (like|love)|i wanna|we need|we want|(it|them|that|those|these|they|this) (should |could |must |has to |have to )?(be|have)|(make|turn|paint|color) (it|them|that|those|these|this)|only|just|actually|maybe|perhaps|instead|what (do|have) you (have|got)( for)?|give me|get me|find me|find|show me|show|make me|make|generate|create|build|design|provide( me with)?|provide|do you (have|sell)|have you got|got|is there|are there|any chance of|what about|how about|let me (see|have)|let's see|looking for|need|want|to|add|a few|a couple of|a bunch of|lots of|a set of|some|any|me|us|please|see|have|get)\b[ ,]*/,od=/[ ,.?!]*\b(what (do|have) you (have|got|suggest|recommend)|what('s| is) (good|there|available)|what would (you suggest|fit|work|look good)|what should i (use|get|add)|any (ideas|suggestions|recommendations)|got anything|can you help( me)?|help me( out)?|please|pls|thanks|thank you|if you (can|have (it|one|any))|if possible)[ ?!.]*$/,ld=/\b(?:but |and |with |just )*(?:no|not|without|never|except(?: for)?|avoid|minus|don't want|do not want|dont want|isn't|aren't|nothing|anything but)(?: too| any| a| an| the| so| very| much| that is| that's)* ([a-z0-9]+)(?:(?:,? (?:or|nor|and no|and not|no)) ([a-z0-9]+))?(?: (?:inside|in it|on it|on them|in them))?/g,cd=/\b(shiny|nice|cool|good|beautiful|pretty|awesome|really|very|super|a (little )?bit|kind of|sort of|some kind of|a type of|looking|looks?( like)?|(that|which) (is|are|has|have|looks?)|high quality|detailed|3d|models?|assets?)\b/g,js={weapons:"weapons",people:"people",clothes:"clothes",vehicles:"vehicles",buildings:"buildings"};var ho=/(pipes|bars|batteries|toothpaste|cheese|milk|butter|bread|granola|honey|coffee|rice|water|juice|tea|soda|powder|cleaner|liquid|relief|syrup|cream|glue|filler|food|flakes|mix|dip|charcoal|foil|litter|bleach|softener|detergent|vitamin c|salmon|penne|beef|steak|spray|tissue|towel|yogurt|ice|preserve|spread|citrus|fruit|electronics|goods|parts|gear|disks|loops|biscuits|tomatoes|beans|peas|sweetcorn|crisps|tablets|screws|plugs|nuts|treats|marbles|blocks|rings|eggs|sausages|baguettes|doughnuts|cupcakes|croissants|cookies|apples|potatoes|onions|bananas|carrots|berries|vegetables|fries|nuggets|tissues|wipes|pods|supper)$/,ui=s=>ho.test(s)?/s$/.test(s)?s:s+" picks":/(s|x|ch|sh)$/.test(s)?s+"es":/[^aeiou]y$/.test(s)?s.slice(0,-1)+"ies":/shelf$/.test(s)?s.slice(0,-1)+"ves":s+"s",gc=s=>String(s).toLowerCase().replace(/[“”"]/g,"").replace(/’/g,"'").replace(/\bsci-?fi\b/g,"sci fi").replace(/\s+/g," ").trim(),Ks=s=>s&&s[0].toUpperCase()+s.slice(1),hd=s=>s.length<2?s.join(""):s.slice(0,-1).join(", ")+" and "+s.at(-1),mc=s=>/[^s]s$/.test(s[0])?`There are no ${s.join(" or ")} yet.`:`There's no ${s.join(" or ")} yet.`,di=s=>fc(s)||co(s),Qs=class{constructor(e,t,n){this.S=e,this.library=t,this.s={n:0,last:null,picks:[],seen:[],...n||{}}}reset(){this.s={n:0,last:null,picks:[],seen:[]}}vary(e){return e[this.s.n%e.length]}async reply(e){this.s.n++;let t=gc(e),n=this.S,i=this.s,r=Xe(t).join(" ");if(!r)return{say:"",picks:[],chips:[]};if(/^(hi|hey|hello|yo|hiya|good (morning|afternoon|evening))( there)?$/.test(r))return{say:this.vary(["Hi. What are you making?","Hello. What do you need?"]),picks:[],chips:this.starters()};if(/^(thanks|thank you|thx|ty|cheers|perfect|great|nice|cool|awesome|love it|amazing|ok|okay|good)( (thanks|thank you|so much|very much|a lot|one|job))*$/.test(r))return{say:this.vary(["Glad it helps.","Any time.","Good to hear."]),picks:[],chips:[]};if(/\b(are you|is this|r u|am i talking to)\b.*\b(ai|bot|robot|human|person|real|claude|chatgpt|gpt|machine)\b|^who are you|^what are you/.test(r))return{say:"This is a finder for the studio. It matches your words to the models, with no AI and nobody typing.",picks:[],chips:this.starters()};if(/^who (made|built|created|makes|owns|runs) (you|this|it)\b/.test(r))return{say:"Grug Digital makes the studio and everything in it.",picks:[],chips:this.starters()};if(/^(help|what can you do|what (do|have) you (have|got)( here)?|what is there|what can i (get|ask|make)( here)?|what can you make|how does this work|what is this)$/.test(r))return{say:"Props, furnishings, food, loot and more, all in PS1 style. Name a thing, a place or a kind of game.",picks:[],chips:this.starters()};if(/\b(price|cost|how much|license|licence|commercial|download|pay|buy|free|commercially)\b/.test(r)&&!this.names(r))return{say:"The license and the download are both in the cart.",picks:[],chips:[]};if(/^(surprise me|(show me |give me |i want |get me )?(anything|whatever|random|everything|stuff|things|something( (random|cool|nice|fun|good|awesome|interesting))?))( (please|cool|good|nice))*$/.test(r))return this.answer({parts:[{base:"",count:0}],color:null,cond:null,not:[],themes:[],mix:!0},{more:!!i.last?.mix});if(/^(yes|yeah|yep|sure|no|nope|add|maybe)( please)?$/.test(r)&&!(i.last&&/^nope?$/.test(r)))return{say:i.picks.length?"Which one?":"What do you need?",picks:[],chips:i.picks.length?["Add all","Show me others"]:this.starters()};if(/^(start over|reset|clear|new chat|start again|forget (it|that|everything))( (chat|this|everything|please))?$/.test(r))return this.reset(),{say:"Starting fresh. What do you need?",picks:[],chips:this.starters(),reset:!0};if(/\b(kill myself|killing myself|want to die|suicide|suicidal|end my life|hurt myself|self harm)\b/.test(r))return{say:"This only finds props, but you matter more than that. If you might hurt yourself, please call your local emergency number or talk to someone you trust right now.",picks:[],chips:[]};if(/^(that s |thats |this is |these are |they are |it s )?(wrong|not right|not what i (meant|want|wanted|asked for)|bad|no good|terrible|ugly)$/.test(r)&&i.last)return{say:this.vary(["What should it be instead?","What would fit better?"]),picks:[],chips:["Show me others"]};let a=this.which(r),o=i.picks.length,l=`There ${o===1?"is only one":`are only ${Js[o]||o}`} to pick from.`,c="(all|them|these|those|everything|both|it|that|this|(that|this) one|the lot)",h="( (in|to|into|from) (my |the )?(cart|basket|bag))",d=new RegExp(`^(please |ok |okay |yes |great |can you |could you |i want to )*(add|put|throw|toss|save|take|keep|grab|get|i ll take|i want|i ll have)( me)? ${c}( all| both| four| three| two| of (them|these|those))*${h}?( please)?$`),u=new RegExp(`^(please |can you |ok )*(remove|take out|drop|delete|undo)( ${c})?( all| of (them|these|those)| one)*${h}?( please)?$`),p=/^(please |ok |okay |yes |can you |just )*(i ll take|i ll have|add|take|keep|grab|put|remove|drop|delete|take out)\b/;if(d.test(r)||u.test(r)||a.length&&p.test(r)){let b=/\b(remove|take out|drop|delete|undo)\b/.test(r);if(!o)return{say:b?"Nothing to take out yet.":"Nothing to add yet. What do you need?",picks:[],chips:this.starters()};let M=a.length?a:i.picks.map((N,I)=>I);if(M.some(N=>N>=o))return{say:l,picks:[],chips:[]};let x=M.length===o&&o>1,T=Js[M.length]||M.length;return b?{say:x?`Took all ${T} out.`:M.length===1?"Took it out.":`Took ${T} out.`,picks:[],chips:[],remove:M}:{say:x?this.vary([`Added all ${T}.`,`All ${T} are in your cart.`]):M.length===1?this.vary(["Added.","It's in your cart."]):`Added ${T}.`,picks:[],chips:[],add:M}}if(t=this.tidy(t).replace(/\b(no|not|without|avoid|except) (any |a |the )?([a-z]+) ([a-z]+)\b/g,(b,M,x,T,N)=>n.kinds.some(I=>I.n.length===2&&I.n[0]===T&&(I.n[1]===N||ui(I.n[1])===N))?`${M} ${N}`:b),!t)return{say:"What do you need?",picks:[],chips:this.starters()};for(let[b,M]of rd)t=t.replace(b,M);if(a.length&&!o)return{say:"Nothing to pick from yet. What do you need?",picks:[],chips:this.starters()};if(a.length&&o){let b=a[0],M=i.picks[b];return M?this.like(M,t.replace(/\b(more|another|others?|something|similar|same|like|as|to|the|one|ones|but|in|with|make|it|number|#?\d|first|second|third|fourth|fifth|sixth|last|1st|2nd|3rd|4th|please|show|me|give|of|and|just|a|an)\b/g," ")):{say:l,picks:[],chips:[]}}if(i.last&&/^(show me |give me |any |got |do you have |find |some |can i see |i want |let me see )*(some )?(others?|more|something else|(some )?different( ones)?|other ones|more options|new ones|again|shuffle|try again|next|another( one| set)?|none of (these|those|them)|not (these|those|that)|no|nope|don t like (these|those|them)|i don t like (these|those|them))( please| ones| options| like (this|that|these|those))?$/.test(r))return this.answer(i.last,{more:!0});let g=this.strip(t),_=n.parse(g),f=/^(also|plus|and|as well|add|what about|how about)\b/.test(r),m=/^(but|in|for|make (it|them|that|those)|more|now|same|a bit|slightly|can (it|they) be|with|without|no|not|less|only|just|it s for|they should|it should|should be|even)\b/.test(t.replace(/^(ok|okay|and|yes|yeah|hmm|actually|please|can you|could you)\b[ ,]*/g,"").replace(/^(ok|okay|and|yes|yeah|hmm|actually|please|can you|could you)\b[ ,]*/g,"")),y=_.named&&!this.onlyLook(_),E=!y&&!_.gone&&!_.miss.length;if(i.last&&E&&!_.group&&!_.themes.length&&(_.colors.length||_.words.length||_.not.length))return this.answer(this.change(i.last,_),{changed:!0});if(i.last&&E&&_.count&&!_.themes.length&&!_.group&&i.last.parts.length===1)return this.answer({...i.last,parts:[{...i.last.parts[0],count:_.count}]},{});if(i.last&&E&&m&&_.themes.length)return this.answer(this.change(i.last,_),{changed:!0});let v=this.read(t,f&&i.last?i.last:null);if(i.last&&i.chips?.some(b=>Xe(b).join(" ")===r))for(let b of i.last.not)v.not.includes(b)||v.not.push(b);return this.answer(v,{})}tidy(e){let t;do t=e,e=e.replace(od,"").trim();while(t!==e);return e}bare(e,t){if(!t.miss.length||!t.lack?.some(i=>t.miss.includes(i)))return!1;let n=this.S.parse(t.lack.reduce((i,r)=>i.replace(r," "),Xe(e).join(" ")));return!n.named&&!n.themes.length&&!n.group&&!n.miss.length}names(e){let t=this.S.parse(e);return t.named||t.themes.length}onlyLook(e){return!e.words.some(t=>this.S.kinds.some(n=>[...n.n,...n.w].some(i=>i===t||i===t.replace(/s$/,"")||i+"es"===t||i===t+"s")))}which(e){let t=[];for(let n of e.matchAll(/\b(first|1st|second|2nd|third|3rd|fourth|4th|fifth|5th|sixth|6th|seventh|eighth|ninth|tenth)\b(?! (aid|place|person|floor|class))/g))t.push(sd[n[1]]);for(let n of e.matchAll(/\b(?:number|no|option|pick) (\d)\b/g))t.push(n[1]-1);return/\b(the )?last one\b/.test(e)&&this.s.picks.length&&t.push(this.s.picks.length-1),/^(more )?(like )?(this|that) one\b|\bmore like (this|that|it)$/.test(e)&&this.s.picks.length===1&&t.push(0),[...new Set(t)]}strip(e){let t;e=e.replace(/[?!.]+/g," ").trim();do t=e,e=e.replace(ad,"").trim();while(t!==e);return e}read(e,t){let n=this.S,i=[],r=e.match(/^(?:i'?m|i am|we'?re|we are) (?:making|building|working on|creating|developing|doing) (?:a |an |the |my |our |some )?([^,.;]+?)(?:[,.;]| and (?=i |we |need|want)| so )\s*(.+)$/);r&&this.strip(r[2])&&(e=r[2].replace(/[.!?]+$/,"")+" for a "+r[1]),e=e.replace(cd," ").replace(ld,(p,g,_)=>(i.push(...[g,_].filter(Boolean))," ")).replace(/\s+/g," ").trim(),e=this.strip(e).replace(/[ ,]+$/,"");let a="";e=e.replace(/\b(for|to put in|to go in|to use in|that fits?( in)?|that goes in|set in|inside|in) (?:(my|a|an|the|our|this|some)\s+)?([a-z0-9' -]+?)$/,(p,g,_,f,m)=>{let y=n.parse(m);return y.themes.length&&(!y.named||n.phrases.get(Xe(m).join(" "))?.theme)&&!y.miss.length||/\b(game|level|scene|room|project|map|mod)$/.test(m)?(a=m,""):p}).trim();let o=[],l=this.cut(e),c=[],h="";for(let p of l){let g=n.parse(p),_=!g.named&&!g.themes.length&&!g.group&&!g.gone&&!g.miss.length;if(_&&g.words.length){h+=" "+p;continue}_&&!g.words.length||(c.push({text:(h+" "+p).trim(),count:g.count,Q:g}),h="")}let d=Xe(h).filter(p=>!di(p)&&!Pi(p));h&&c.length&&d.length?c.push({text:h.trim(),count:0,Q:n.parse(h),lost:d.join(" ")}):h&&c.length?c.at(-1).text+=" "+h:h&&c.push({text:h.trim(),count:0,Q:n.parse(h)}),c.length||(c.push({text:a||e,count:n.parse(e).count,Q:n.parse(a||e)}),a=c[0].text===a?"":a);let u=a?n.parse(a):null;for(let p of u?.themes||[])o.push(p.id);if(t&&o.push(...t.themes.filter(p=>!o.includes(p))),c.length>1){for(let p of c)if(p.Q.named)for(let g of p.Q.themes)g.type==="genres"&&!o.includes(g.id)&&o.push(g.id)}if(c.length===1){let p=c[0],g=n.parse(p.text),_=g.themes.filter(f=>f.type!=="items");!g.miss.length&&!g.named&&(o.push(..._.map(f=>f.id).filter(f=>!o.includes(f))),_.length&&_.length===g.themes.length&&!g.words.length&&!g.group&&(p.text=""))}return{parts:c.map(p=>({base:p.text,count:p.count,lost:p.lost})),color:null,cond:null,not:i,themes:o}}cut(e){let t=this.S,n=e.split(/\s*(?:,|;|\+|&|\band also\b|\bas well as\b|\bplus\b|\band\b|\bwith\b|\bthen\b)\s*/).filter(Boolean);if(n.length<2)return[e];let i=a=>{let o=t.parse(a);return o.gone||o.themes.length||o.group||o.named&&!this.onlyLook(o)||o.miss.length},r=t.parse(e);return r.named&&r.kinds.length===1&&!r.off.length&&!r.miss.length?[e]:/\bwith\b/.test(e)&&r.named&&r.kinds.length<3&&!r.off.length&&!r.miss.length?[e]:n}change(e,t){let n={...e,not:[...e.not],themes:[...e.themes]},i=t.words.filter(di);i.length&&(n.color=i[0]);let r=t.words.filter(a=>!di(a));r.length&&(n.cond=r.join(" "));for(let a of t.not)n.not.includes(a)||n.not.push(a),n.color===a&&(n.color=null);for(let a of t.themes)n.themes=n.themes.filter(o=>this.S.T[o].type!==a.type),n.themes.push(a.id);return n}query(e,t){let n=t.base.split(" "),i=this.S,r=c=>{let h=n.filter(c);h.length&&(n=h)};e.color&&r(c=>!di(c)),e.cond&&r(c=>!Pi(c));for(let c of e.not)r(h=>h!==c);let a=n.join(" "),o=i.parse(a).themes.map(c=>c.id),l=e.themes.filter(c=>!o.includes(c)&&!(t.base&&i.T[c].type==="genres"&&o.some(h=>i.T[h].type==="genres")));return[...e.not.map(c=>"no "+c),e.cond||"",e.color||"",...l,a].filter(Boolean).join(" ")}async pick(e,t,n,i){let r=this.S;if(e.named&&e.words.length){let y=e.kinds.filter(E=>e.words.some(v=>v===E.k.n.at(-1)||v===ui(E.k.n.at(-1))||ui(v)===E.k.n.at(-1)));y.length&&(e={...e,kinds:y})}let a=!e.named&&e.themes.flatMap(y=>y.own).filter(y=>Xe(e.text).some(E=>E===y||E===ui(y))),o=a?.length?e.kinds.filter(y=>y.k.n.some(E=>a.includes(E))):[];o.length&&(e={...e,kinds:o});let l=[],c=new Set(i),h=e.kinds.length>1,d=[],u=new Set;for await(let y of r.stream(e,n,c,this.library)){if(y.live&&d.length>=16&&!h)break;if(h&&u.size<e.kinds.length&&u.has(y.k)){if(d.length>60)break;if(u.size<t*2){d.push({...y,again:!0});continue}}if(u.add(y.k),d.push(y),(h?u.size>=Math.min(t*2,e.kinds.length)&&d.length>=t*2:d.length>=24)||d.length>80)break}let p=y=>{let E=r.by[y.k],v=y.p||y.locks||{};return{k:y.k,main:String(v[E.main]??y.seed),col:y.p?wn(r.main(E,y.p))[0]:y.seed,g:E.group,rest:r.order(E).slice(0,6).map(b=>String(v[b.id]))}},g=new Map(d.map(y=>[y,p(y)])),_=(y,E)=>(y.k!==E.k?3:0)+(y.g!==E.g?1:0)+y.rest.filter((v,b)=>v!==E.rest[b]).length*.15+(y.main!==E.main?1.4:0)+(y.col!==E.col?1:0),f=new Map(d.map((y,E)=>[y,E])),m=y=>(e.kinds.find(E=>E.k.id===y)?.s||0)/Math.max(...e.kinds.map(E=>E.s),.001);for(;l.length<t&&d.length;){let y=null,E=-9;for(let v of d){let b=l.length?Math.min(...l.map(x=>_(g.get(x),g.get(v)))):0,M=b-f.get(v)*.06+m(v.k)*2.4-(v.live?.5:0);M>E&&(E=M,y=v)}l.push(y),d.splice(d.indexOf(y),1)}return l}async like(e,t){let n=this.S,i=n.by[e.k],r=e.p||e.locks||{},a=n.parse(this.strip(t)),o=this.s.last||{not:[]},l=a.words.filter(di)[0]||o.color,c=a.words.filter(v=>!di(v)&&Pi(v)).join(" ")||o.cond,h=r[i.main],d=[...a.not,...o.not].filter(v=>v!==l),u=v=>[...d.map(b=>"no "+b),c,l,v,i.name].filter(Boolean).join(" "),p=v=>{let b=n.parse(v);return b.kinds.length===1&&b.kinds[0].k===i&&!b.off.length&&!b.miss.length&&b},g=h!=null&&n.names(i.ctl[i.main]).includes(h)&&!(l&&i.color.includes(i.main))?kt(h):"",_=i.name.includes(g)?"":g,f=u(_),m=p(f);m||(_="",f=u(""),m=p(f)||{...n.parse(f),kinds:[{k:i,rules:[],off:[],s:1}]});let y=await this.pick(m,4,"like"+this.s.n,this.s.seen.concat(e.k+e.seed)),E=[c,l,_,ui(i.name)].filter(Boolean).join(" ");return this.s.last={parts:[{base:[_,i.name].filter(Boolean).join(" "),count:0}],color:l||null,cond:c||null,not:d,themes:[]},this.done(this.vary([`More ${E}.`,`Here are more ${E}.`]),y,["Show me others","Older"])}async answer(e,t){let n=this.S,i=this.s,r=e.parts.map(y=>{let E=this.query(e,y),v=n.parse(E),b=n.parse(y.base);return{p:y,q:E,Q:v,B:b,no:b.gone&&b.nearest||this.bare(y.base,b)?"gone":v.none||y.lost||b.miss.length&&!b.lack&&!b.named&&!b.themes.length&&!b.group?"unknown":null}}),a=r.filter(y=>!y.no),o=a.length?a:r.slice(0,1),l=r.filter(y=>y.no),c=t.more||t.changed?i.seen:[];(t.more||t.changed)&&(e.round=(e.round||0)+1);let h=8,d=o.reduce((y,E)=>y+(E.p.count||0),0),u=o.length===1?4:o.length===2&&!d?2:1,p=[],g=!1,_=[];for(let y of o){let E=y.p.count||u;if(o.length>1&&E>4&&(E=4),E>h&&(E=h,g=!0),p.length+E>h&&(E=Math.max(1,h-p.length)),p.length>=h)break;let v=await this.pick(y.Q,E,"chat"+(e.round||0)+(t.more?"m":""),c.concat(p.map(b=>b.k+b.seed)));_.push({x:y,n:v.length,L:v}),p=p.concat(v)}i.last=e;let f=this.lack(l,o,a.length),m=this.words(e,_,t,g);return this.done([f,m].filter(Boolean).join(" "),p,this.chips(e,o,p))}lack(e,t,n){let i=[],r=[],a=new Set;for(let o of e){if(o.no==="unknown"){i.push(`Nothing here matches \u201C${o.p.lost||o.B.miss.join(" ")}\u201D.`);continue}let l=this.S.gone.get(o.B.lack[0])?.is;js[l]?(a.has(l)||i.push(`The studio has no ${js[l]}.`),a.add(l)):(r.length||i.push(r),r.push(...o.B.lack))}for(let o of t)if(!o.no&&o.Q.lack?.some(l=>o.Q.miss.includes(l))){let l=o.Q.lack.filter(d=>o.Q.miss.includes(d)),c=this.S.gone.get(l[0]),h=js[c?.is]?`The studio has no ${js[c.is]}.`:mc(l);i.includes(h)||i.push(h)}for(let o of t)o.Q.held&&i.push(`There's no ${o.Q.kinds[0].k.name} without ${o.Q.held} yet.`);return i.map(o=>Array.isArray(o)?mc(o):o).slice(0,2).join(" ").replace(/\btvs?\b/g,o=>"TV"+o.slice(2))}what(e,t){return this.said(e,t).replace(/\b(\w+) \1\b/g,"$1")}said(e,t){let n=t.x.p,i=this.S,r=t.n===1,a=t.x.Q;if(a.named&&t.L.length){let p=a.kinds.filter(g=>t.L.some(_=>_.k===g.k.id));p.length&&(a={...a,kinds:p})}let o=a.named&&a.kinds.every(p=>p.k===a.kinds[0].k)?[...a.off,...a.kinds[0].k.n]:a.off,l=a.words.filter(p=>Pi(p)&&!o.includes(p)&&!(p==="open"&&!1)),c=a.colors.filter(p=>!o.includes(p)).flatMap((p,g)=>g?["and",p]:[p]),h=[...new Set(a.kinds.map(p=>p.k.name))];if(a.named){let p=a.kinds[0].k,g=h.length===1,_=a.words.filter(y=>!di(y)&&!Pi(y)).at(-1),f=g?p.name:this.shared(a)||(t.x.no||!_?"pick":_.replace(/(ch|sh|x)es$/,"$1").replace(/([^s])s$/,"$1")),m=a.words.filter(y=>!l.includes(y)&&!c.includes(y)&&!o.includes(y)&&!f.split(" ").some(E=>E===y||E+"s"===y||y+"s"===E)&&!p.n.includes(y.replace(/s$/,""))&&a.kinds[0].rules.some(E=>E.any?.some?.(v=>Xe(kt(v)).includes(y))));return[...l,...c,...m,r?f:ui(f)].join(" ")}let d=a.themes.find(p=>p.type==="items"),u=[...l,...c,...a.words.filter(p=>co(p)&&!o.includes(p))];if(d){let p=m=>t.L.filter(y=>Xe(i.title(i.by[y.k],y.p||y.locks||{})).includes(m)).length*2>=t.n,g=Xe(n.base).map(m=>m.replace(/(ch|sh|x)es$/,"$1").replace(/([^s])s$/,"$1")).find(m=>d.own.includes(m)&&p(m)),[_,f]=g?[g]:d.say||[d.id];return[...u,r?_:f||ui(_)].join(" ")}return a.group?[...u,a.group.toLowerCase()].join(" "):[...u,u.length||!a.themes.length?r?"thing":"things":r?"pick":"picks"].join(" ")}shared(e){let t=e.words.find(n=>e.kinds.every(i=>i.k.n.some(r=>r===n||r+"s"===n||r===n+"s"||n.replace(/s$/,"")===r)));return t?t.replace(/(ch|sh|x)es$/,"$1").replace(/([^s])s$/,"$1"):null}place(e,t){let n=[...new Set([...e.themes.map(o=>o.id),...t.themes])].map(o=>this.S.T[o]).filter(o=>o&&o.type!=="items"),i=n.find(o=>o.type==="genres"),r=n.find(o=>o.type==="places");if(i&&!i.look&&r)return r.as;if(i&&r)return`a ${i.look||i.id} ${r.id}`.replace(/^a (?=[aeiou])/,"an ");let a=i||r;return a?a.as:""}words(e,t,n,i){let r=t.reduce((_,f)=>_+f.n,0),a=t[0].x.Q;if(!r)return"Nothing left to show for that.";if(e.mix)return this.vary(["Here are four from all over the studio.","A bit of everything."]);if(t[0].x.no==="unknown"&&a.none)return"Here is a mix of everything.";let o=a.off.filter(_=>!a.miss.includes(_));if(t.length>1){let _=t.map(m=>{let y=this.what(e,m);return m.n===1?(/^(a|e|i|o|u)/.test(y)?"an ":"a ")+y:`${Js[m.n]} ${y}`}).map(m=>m.replace(/^an? (.*)$/,(y,E)=>ho.test(E)||E.endsWith("s")?"some "+E:y)),f=this.place(a,e);return`Here ${t[0].n>1?"are":"is"} ${hd(_)}${f?" for "+f:""}.`}let l=t[0],c=Js[r]||r,h=this.what(e,l),d=this.place(a,e);if(l.x.no)return`Here ${r===1?"is one "+h:`are ${c} ${h}`}${d?" for "+d:""} instead.`;if(o.length)return`No ${o.join(" ")} ones, but here ${r===1?"is":"are"} ${r===1?"one":c} ${h}.`;let u=d?" for "+d:"",p=i?" That's the most at once.":"";return a.lack?.length&&a.miss.length?r===1?`This fits${u}.`:`These fit${u||""}.`:n.more?this.vary([`${Ks(c)} other${r===1?"":"s"}${u}.`,r===1?"Here is another.":`Here are ${c} different ones.`]):r===1?`Here is a ${h}${u}.`.replace(/ a (?=[aeiou])/," an ").replace(/ an? /,_=>ho.test(h)||h.endsWith("s")?" some ":_):(a.named||a.themes.some(_=>_.type==="items")||/things$/.test(h)?this.vary([`Here are ${c} ${h}${u}.`,`${Ks(c)} ${h}${u}.`,`These ${c} ${h} fit best${u}.`]):this.vary([`Here are ${c} picks${u}.`,`Start with these ${c}${u}.`,`These ${c} would suit ${d||"that"}.`]))+p}chips(e,t,n){let i=this.S,r=t[0],a=r.Q;if(r.no==="unknown")return this.starters();if(t.length>1)return["Show me others","Older","Add all"].slice(0,3);let o=i.parse(r.q).themes.map(l=>l.id);if(!a.named&&a.themes.length){let l=a.themes.flatMap(c=>c.narrow).filter(c=>{let h=i.parse(c);return!h.miss.length&&!h.gone&&h.kinds.length&&!(e.not.length&&h.kinds.every(d=>e.not.some(u=>i.T[i.phrases.get(u)?.theme]?.fit.get(d.k.id)?.s>=6||i.without(u).get(d.k.id)===null)))&&!(h.themes.length===o.length&&h.themes.every(d=>o.includes(d.id))&&!h.named)});return[...new Set(l)].slice(0,3).map(Ks)}if(a.named){let l=a.kinds[0].k,c=new Set(n.map(u=>String((u.p||u.locks||{})[l.main]))),h=a.kinds.length===1?i.names(l.ctl[l.main]).filter(u=>!/^(none|auto|by era|nothing|any)$/i.test(u)&&a.kinds[0].rules.every(p=>p.id!==l.main||!p.any||p.any.includes(u)||!e.not.length)&&!c.has(u)).map(kt).filter(u=>{let p=i.parse(u+" "+l.name);return p.kinds.length===1&&p.kinds[0].k===l&&!p.off.length&&!p.miss.length}):[],d=cs(hn(r.q));return[...qs(h,d).slice(0,2).map(u=>Ks(u)+" "+l.name),"Show me others"]}return["Show me others"]}starters(){return["Loot for a pirate game","An old computer for an office","Snacks for a gas station"]}done(e,t,n){let i=this.s;return i.chips=n,t.length&&(i.picks=t,i.seen=[...i.seen,...t.map(r=>r.k+r.seed)].slice(-400)),{say:e,picks:t,chips:n}}},uo=s=>/^(please|pls|hi|hey|hello|can you|could you|would you|will you|can i|could i|i need|i want|i would|i'?d|i'?m|i am|we need|we want|we'?re|make me|make a|give me|get me|find me|show me|generate|create|build me|provide|do you|have you|is there|are there|what do you|what should)\b/i.test(gc(s))&&Xe(s).length>2;var xc="grug-studio-chat",ud=24,dd=[["Loot for a pirate game","chest","#6C00FF","#fff"],["An old computer for an office","computer","#4FD8C4","#1F1A17"],["Snacks for a gas station","sgrocerieschips","#FFC833","#1F1A17"]];function vc(s,e,t){let n=(A,R,L)=>{let F=document.createElement(A);return R&&(F.className=R),L!=null&&(F.textContent=L),F},i=matchMedia("(prefers-reduced-motion:reduce)").matches,r=matchMedia("(pointer:coarse)").matches,a=null;try{a=JSON.parse(localStorage.getItem(xc))}catch{}let o=a?.log||[],l=new Set,c=!1,h=Promise.resolve(),d=new Qs(e.S,A=>e.library(A),a?.talk),u=A=>(A||[]).filter(R=>e.S.by[R.k]);d.s.picks=u(d.s.picks),d.s.last=d.s.last&&d.s.last.themes.every(A=>e.S.T[A])?d.s.last:null,s.innerHTML='<div class="chat"><h1>What do you need?</h1><div class="log" role="log" aria-live="polite"></div><form><button type="button" class="again" aria-label="Start over" title="Start over"></button><input type="text" autocomplete="off" enterkeyhint="send" maxlength="300" aria-label="What do you need?" placeholder="I need\u2026"><button class="send" aria-label="Send"></button></form><div class="start"></div></div>';let p=s.firstChild,g=A=>p.querySelector(A),_=g(".log"),f=g("form"),m=g("input"),y=g(".start");g(".again").innerHTML=t.again,g(".send").innerHTML=t.send;let E=A=>({k:A.k,seed:A.seed,q:A.q,p:A.p,locks:A.p?void 0:A.locks,ready:A.ready,live:A.live}),v=()=>{o=o.slice(-ud);try{localStorage.setItem(xc,JSON.stringify({log:o.map(A=>A.picks?{...A,picks:A.picks.map(E)}:A),talk:{...d.s,picks:d.s.picks.map(E)}}))}catch{}},b=()=>{p.classList.toggle("on",!!o.length)};for(let[A,R,L,F]of dd){if(!e.S.by[R])continue;let V=n("button","tile");V.type="button",V.style.cssText=`--c:${L};--o:${F}`,V.innerHTML='<span class="pic"><canvas width="1" height="1" aria-hidden="true"></canvas></span>',V.append(n("b","",A)),V.onclick=()=>P(A),y.append(V),e.cover(R).then(G=>G&&e.paint(V.querySelector("canvas"),G))}let M=A=>{let R=n("div","pills");for(let L of A){let F=n("button","pill",L);F.type="button",F.onclick=()=>P(L),R.append(F)}return R},x=A=>{let R=V=>e.bold(V),L=e.card(A,R);if(A.p&&A.ready!=null)return L;let F=e.small(A,{prio:8,job:V=>{L.job=V,l.add(V)}});return A.wait=F,F.then(()=>{e.fill(L,R),v()}).catch(V=>{V.message!=="stopped"&&(console.error(V),L.remove())}),L},T=(A,R)=>{if(A.me){_.append(n("p","me",A.me));return}let L=n("div","it");if(A.say&&L.append(n("p","",A.say)),A.picks?.length){let F=n("div","grid n"+Math.min(A.picks.length,4));A.picks.forEach(V=>F.append(x(V))),L.append(F)}return _.append(L),_.querySelectorAll(".it>.pills").forEach(F=>F.remove()),R&&A.chips?.length&&L.append(M(A.chips)),L},N=A=>A?.previousElementSibling?.scrollIntoView({block:"start",behavior:i?"auto":"smooth"}),I=async A=>(A.wait?await A.wait:(!A.p||A.ready==null&&!A.pic)&&await e.small(A,{}),A);function P(A){if(A=A.trim(),!!A)return h=h.then(async()=>{if(c)return;let R=d.s.picks,L=await d.reply(A);if(c)return;if(L.reset){o=[],_.innerHTML="",b(),v();return}e.o?.onPick&&((L.add||L.remove)&&(L.say="Open the one you like to add it.",L.add=L.remove=null),L.chips=L.chips.filter(X=>X!=="Add all"));let F=!e.o?.onPick&&/^add all$/i.test(A)?R.map((X,j)=>j):null,V=L.add||F,G={say:L.say,picks:L.picks,chips:L.chips};o.push({me:A},G),T({me:A}),b();let K=T(G,!0);N(K),v();try{for(let X of V||[]){let j=await I(R[X]);e.inCart(j)||e.toggle(j)}for(let X of L.remove||[]){let j=await I(R[X]);e.inCart(j)&&e.toggle(j)}}catch(X){X.message!=="stopped"&&console.error(X)}(V||L.remove)&&e.marks()}).catch(R=>{console.error(R)}),h}f.onsubmit=A=>{A.preventDefault();let R=m.value;m.value="",P(R),r&&m.blur()},g(".again").onclick=()=>{for(let A of l)A.stop?.();l.clear(),d.reset(),o=[],_.innerHTML="",b(),v(),m.focus()},o.forEach((A,R)=>{A.picks&&(A.picks=u(A.picks)),T(A,R===o.length-1)});{let A=[...o].reverse().find(R=>R.picks?.length);A&&d.s.picks.length===A.picks.length&&(d.s.picks=A.picks)}return b(),o.length&&requestAnimationFrame(()=>_.lastElementChild?.previousElementSibling?.scrollIntoView({block:"start"})),r||m.focus({preventScroll:!0}),{ask:P,stop(){c=!0;for(let A of l)A.stop?.()}}}var er=class{constructor(e,t){this.code=e,this.n=t,this.T=[],this.jobs=[],this.subs=[],this.open=new Map,this.id=0}job(e){let t={prio:0,...e,id:++this.id},n=new Promise((i,r)=>{t.ok=i,t.no=r});return n.catch(()=>{}),this.open.set(t.id,t),this.jobs.push(t),this.pump(),{done:n,stop:()=>this.stop(t)}}stop(e){if(!this.open.delete(e.id))return;e.dead=!0,this.jobs=this.jobs.filter(n=>n!==e);let t=this.subs.filter(n=>n.host===e);this.subs=this.subs.filter(n=>n.host!==e);for(let n of t)e.on?.w.postMessage({sub:n.ask,err:"stopped"});e.no(new Error("stopped")),this.pump()}close(){this.T.forEach(e=>e.w.terminate()),this.T=[]}async start(e){let t={pack:e,busy:null,hosts:new Set,w:null};this.T.push(t);try{t.w=new Worker(await this.code(e))}catch(n){this.T=this.T.filter(i=>i!==t),this.fail(e,n);return}t.w.onmessage=n=>this.heard(t,n.data),t.w.onerror=n=>{n.preventDefault?.(),this.T=this.T.filter(i=>i!==t),t.w.terminate();for(let i of[t.busy,...t.hosts])i&&this.end(i,new Error(n.message||"thread stopped"));this.pump()},this.pump()}fail(e,t){for(let n of[...this.jobs])n.pack===e&&(this.jobs=this.jobs.filter(i=>i!==n),this.end(n,t))}end(e,t,n){if(e.host){e.host.dead||e.host.on.w.postMessage(t?{sub:e.ask,err:t.message}:{sub:e.ask,r:n});return}this.open.delete(e.id),e.on?.hosts.delete(e),t?e.no(t):e.ok(n)}heard(e,t){let n=this.open.get(t.id)||(e.busy?.id===t.id?e.busy:[...e.hosts].find(i=>i.id===t.id));if(t.p!=null)return void(n&&!n.dead&&n.progress?.(t.p));if(t.ask)return!n||n.dead?e.w.postMessage({sub:t.ask,err:"stopped"}):(this.subs.push({id:++this.id,pack:e.pack,op:"raw",q:{op:t.op,q:t.q},ask:t.ask,host:n}),this.pump());e.busy?.id===t.id&&(e.busy=null),e.hosts.forEach(i=>i.id===t.id&&e.hosts.delete(i)),n&&!n.dead&&this.end(n,t.err&&new Error(t.err),t.r),this.pump()}free(e,t){let n=this.T.filter(a=>a.w&&a.pack===e),i=n.find(a=>!a.busy)||t&&n[0];if(i)return i;if(this.T.some(a=>!a.w&&a.pack===e))return null;if(this.T.length<this.n)return this.start(e),null;let r=this.T.find(a=>a.w&&!a.busy&&!a.hosts.size&&a.pack!==e);return r&&(r.w.terminate(),this.T=this.T.filter(a=>a!==r),this.start(e)),null}send(e,t){t.on=e,t.wide?e.hosts.add(t):e.busy=t,e.w.postMessage({id:t.id,op:t.op,q:t.q,wide:t.wide,size:this.n})}pump(){for(let t=0;t<this.subs.length;){let n=this.free(this.subs[t].pack);if(!n){t++;continue}this.send(n,this.subs.splice(t,1)[0])}if(this.subs.length)for(let t of new Set(this.subs.map(n=>n.pack)))for(;this.T.length<this.n&&this.T.filter(n=>n.pack===t).length<this.n;)this.start(t);this.jobs.sort((t,n)=>n.prio-t.prio||t.id-n.id);for(let t=0;t<this.jobs.length;){let n=this.jobs[t],i=this.free(n.pack,n.wide);if(!i){t++;continue}this.jobs.splice(t,1),this.send(i,n)}if(this.jobs.filter(t=>!t.wide).length&&this.T.every(t=>t.w))for(let t of this.jobs)this.T.length<this.n&&this.start(t.pack)}};var Hc=0,Vo=1,Wc=2;var Is=1,Xc=2,es=3,si=0,Ft=1,Yt=2,Si=0,ts=1,Ho=2,Wo=3,Xo=4,$c=5;var wi=100,qc=101,Yc=102,Zc=103,Jc=104,jc=200,Kc=201,Qc=202,eh=203,$o=204,qo=205,th=206,nh=207,ih=208,sh=209,rh=210,ah=211,oh=212,lh=213,ch=214,Cr=0,Rr=1,Ir=2,$i=3,Pr=4,Lr=5,Dr=6,Nr=7,Yo=0,hh=1,uh=2,rn=0,Zo=1,Jo=2,jo=3,Ko=4,Qo=5,el=6,tl=7;var nl=300,$n=301,ri=302,Ps=303,Ls=304,Ur=1e3,En=1001,Fr=1002,lt=1003,ra=1004;var il=1005;var Tt=1006,dh=1007;var Ti=1008;var Zt=1009,sl=1010,rl=1011,ns=1012,aa=1013,xn=1014,an=1015,vn=1016,oa=1017,la=1018,Ai=1020,al=35902,ol=35899,ll=1021,cl=1022,_n=1023,Rn=1026,Un=1027,hl=1028,ca=1029,ai=1030,ha=1031;var ua=1033,Ds=33776,Ns=33777,Us=33778,Fs=33779,da=35840,fa=35841,pa=35842,ma=35843,ga=36196,xa=37492,va=37496,_a=37488,ya=37489,Os=37490,ba=37491,Ma=37808,Sa=37809,wa=37810,Ta=37811,Aa=37812,Ea=37813,Ca=37814,Ra=37815,Ia=37816,Pa=37817,La=37818,Da=37819,Na=37820,Ua=37821,Fa=36492,Oa=36494,ka=36495,Ba=36283,za=36284,ks=36285,Ga=36286;var ms=2300,Or=2301,Ar=2302,Fo=2303,Oo=2400,ko=2401,Bo=2402;var fh=3200;var ul=0,ph=1,yn="",Wt="srgb",vi="srgb-linear",gs="linear",Je="srgb";var Er=7680;var mh=519,gh=512,xh=513,vh=514,dl=515,_h=516,yh=517,fl=518,pl=519,bh=35044;var ml="300 es",tn=2e3,xs=2001;function fd(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}var pd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(pd.Float16Array=Float16Array);function md(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function vs(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Mh(){let s=vs("canvas");return s.style.display="block",s}var _c={},qi=null;function gl(...s){let e="THREE."+s.shift();qi?qi("log",e,...s):console.log(e,...s)}function Sh(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Pe(...s){s=Sh(s);let e="THREE."+s.shift();if(qi)qi("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Re(...s){s=Sh(s);let e="THREE."+s.shift();if(qi)qi("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Cn(...s){let e=s.join(" ");e in _c||(_c[e]=!0,Pe(...s))}function wh(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Th={[Cr]:Cr,[Ir]:Dr,[Pr]:Pr,[$i]:Lr,[Rr]:Rr,[Dr]:Ir,[Nr]:Nr,[Lr]:$i},In=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},It=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var fo=Math.PI/180,kr=180/Math.PI;function Bs(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(It[s&255]+It[s>>8&255]+It[s>>16&255]+It[s>>24&255]+"-"+It[e&255]+It[e>>8&255]+"-"+It[e>>16&15|64]+It[e>>24&255]+"-"+It[t&63|128]+It[t>>8&255]+"-"+It[t>>16&255]+It[t>>24&255]+It[n&255]+It[n>>8&255]+It[n>>16&255]+It[n>>24&255]).toLowerCase()}function We(s,e,t){return Math.max(e,Math.min(t,s))}function gd(s,e){return(s%e+e)%e}function po(s,e,t){return(1-t)*s+t*e}function Va(s){return Math.pow(2,Math.floor(Math.log2(s)))}function xl(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function xd(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=xl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function vd(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=xl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var ze=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(We(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Pn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],u=r[a+0],p=r[a+1],g=r[a+2],_=r[a+3];if(d!==_||l!==u||c!==p||h!==g){let f=l*u+c*p+h*g+d*_;f<0&&(u=-u,p=-p,g=-g,_=-_,f=-f);let m=1-o;if(f<.9995){let y=Math.acos(f),E=Math.sin(y);m=Math.sin(m*y)/E,o=Math.sin(o*y)/E,l=l*m+u*o,c=c*m+p*o,h=h*m+g*o,d=d*m+_*o}else{l=l*m+u*o,c=c*m+p*o,h=h*m+g*o,d=d*m+_*o;let y=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=y,c*=y,h*=y,d*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=r[a],u=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+h*d+l*p-c*u,e[t+1]=l*g+h*u+c*d-o*p,e[t+2]=c*g+h*p+o*u-l*d,e[t+3]=h*g-o*d-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),d=o(r/2),u=l(n/2),p=l(i/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"YXZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"ZXY":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"ZYX":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"YZX":this._x=u*h*d+c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d-u*p*g;break;case"XZY":this._x=u*h*d-c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d+u*p*g;break;default:Pe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-i)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(r+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(r-c)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(a-i)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(We(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-r*i),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=i+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return mo.copy(this).projectOnVector(e),this.sub(mo)}reflect(e){return this.sub(mo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(We(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mo=new H,yc=new Pn,Le=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],p=n[5],g=n[8],_=i[0],f=i[3],m=i[6],y=i[1],E=i[4],v=i[7],b=i[2],M=i[5],x=i[8];return r[0]=a*_+o*y+l*b,r[3]=a*f+o*E+l*M,r[6]=a*m+o*v+l*x,r[1]=c*_+h*y+d*b,r[4]=c*f+h*E+d*M,r[7]=c*m+h*v+d*x,r[2]=u*_+p*y+g*b,r[5]=u*f+p*E+g*M,r[8]=u*m+p*v+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,p=c*r-a*l,g=t*d+n*u+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=d*_,e[1]=(i*c-h*n)*_,e[2]=(o*n-i*a)*_,e[3]=u*_,e[4]=(h*t-i*l)*_,e[5]=(i*r-o*t)*_,e[6]=p*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Cn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(go.makeScale(e,t)),this}rotate(e){return Cn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(go.makeRotation(-e)),this}translate(e,t){return Cn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(go.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},go=new Le,bc=new Le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mc=new Le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _d(){let s={enabled:!0,workingColorSpace:vi,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Je&&(i.r=Wn(i.r),i.g=Wn(i.g),i.b=Wn(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Je&&(i.r=Xi(i.r),i.g=Xi(i.g),i.b=Xi(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===yn?gs:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[vi]:{primaries:e,whitePoint:n,transfer:gs,toXYZ:bc,fromXYZ:Mc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Wt},outputColorSpaceConfig:{drawingBufferColorSpace:Wt}},[Wt]:{primaries:e,whitePoint:n,transfer:Je,toXYZ:bc,fromXYZ:Mc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Wt}}}),s}var He=_d();function Wn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Xi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Li,Br=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Li===void 0&&(Li=vs("canvas")),Li.width=e.width,Li.height=e.height;let i=Li.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Li}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=vs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Wn(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Wn(t[n]/255)*255):t[n]=Wn(t[n]);return{data:t,width:e.width,height:e.height}}else return Pe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},yd=0,Yi=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=Bs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(xo(i[a].image)):r.push(xo(i[a]))}else r=xo(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function xo(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Br.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Pe("Texture: Unable to serialize Texture."),{})}var bd=0,vo=new H,Bt=class s extends In{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=En,i=En,r=Tt,a=Ti,o=_n,l=Zt,c=s.DEFAULT_ANISOTROPY,h=yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=Bs(),this.name="",this.source=new Yi(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ze(0,0),this.repeat=new ze(1,1),this.center=new ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Le,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vo).x}get height(){return this.source.getSize(vo).y}get depth(){return this.source.getSize(vo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Pe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Pe(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==nl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ur:e.x=e.x-Math.floor(e.x);break;case En:e.x=e.x<0?0:1;break;case Fr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ur:e.y=e.y-Math.floor(e.y);break;case En:e.y=e.y<0?0:1;break;case Fr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Bt.DEFAULT_IMAGE=null;Bt.DEFAULT_MAPPING=nl;Bt.DEFAULT_ANISOTROPY=1;var it=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=We(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],g=l[9],_=l[2],f=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(g-f)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(g+f)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,v=(p+1)/2,b=(m+1)/2,M=(h+u)/4,x=(d+_)/4,T=(g+f)/4;return E>v&&E>b?E<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(E),i=M/n,r=x/n):v>b?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=M/i,r=T/i):b<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(b),n=x/r,i=T/r),this.set(n,i,r,t),this}let y=Math.sqrt((f-g)*(f-g)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(f-g)/y,this.y=(d-_)/y,this.z=(u-h)/y,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this.w=We(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this.w=We(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},zr=class extends In{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new it(0,0,e,t),this.scissorTest=!1,this.viewport=new it(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Bt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Tt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Yi(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xt=class extends zr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},_s=class extends Bt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=lt,this.minFilter=lt,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Gr=class extends Bt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=lt,this.minFilter=lt,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ut=class s{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,r,a,o,l,c,h,d,u,p,g,_,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,h,d,u,p,g,_,f)}set(e,t,n,i,r,a,o,l,c,h,d,u,p,g,_,f){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=p,m[7]=g,m[11]=_,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Di.setFromMatrixColumn(e,0).length(),r=1/Di.setFromMatrixColumn(e,1).length(),a=1/Di.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,p=a*d,g=o*h,_=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=p+g*c,t[5]=u-_*c,t[9]=-o*l,t[2]=_-u*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,p=l*d,g=c*h,_=c*d;t[0]=u+_*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=_+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,p=l*d,g=c*h,_=c*d;t[0]=u-_*o,t[4]=-a*d,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=_-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,p=a*d,g=o*h,_=o*d;t[0]=l*h,t[4]=g*c-p,t[8]=u*c+_,t[1]=l*d,t[5]=_*c+u,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,p=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=_-u*d,t[8]=g*d+p,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*d+g,t[10]=u-_*d}else if(e.order==="XZY"){let u=a*l,p=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+_,t[5]=a*h,t[9]=p*d-g,t[2]=g*d-p,t[6]=o*h,t[10]=_*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Md,e,Sd)}lookAt(e,t,n){let i=this.elements;return Vt.subVectors(e,t),Vt.lengthSq()===0&&(Vt.z=1),Vt.normalize(),Jn.crossVectors(n,Vt),Jn.lengthSq()===0&&(Math.abs(n.z)===1?Vt.x+=1e-4:Vt.z+=1e-4,Vt.normalize(),Jn.crossVectors(n,Vt)),Jn.normalize(),tr.crossVectors(Vt,Jn),i[0]=Jn.x,i[4]=tr.x,i[8]=Vt.x,i[1]=Jn.y,i[5]=tr.y,i[9]=Vt.y,i[2]=Jn.z,i[6]=tr.z,i[10]=Vt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],p=n[13],g=n[2],_=n[6],f=n[10],m=n[14],y=n[3],E=n[7],v=n[11],b=n[15],M=i[0],x=i[4],T=i[8],N=i[12],I=i[1],P=i[5],A=i[9],R=i[13],L=i[2],F=i[6],V=i[10],G=i[14],K=i[3],X=i[7],j=i[11],ge=i[15];return r[0]=a*M+o*I+l*L+c*K,r[4]=a*x+o*P+l*F+c*X,r[8]=a*T+o*A+l*V+c*j,r[12]=a*N+o*R+l*G+c*ge,r[1]=h*M+d*I+u*L+p*K,r[5]=h*x+d*P+u*F+p*X,r[9]=h*T+d*A+u*V+p*j,r[13]=h*N+d*R+u*G+p*ge,r[2]=g*M+_*I+f*L+m*K,r[6]=g*x+_*P+f*F+m*X,r[10]=g*T+_*A+f*V+m*j,r[14]=g*N+_*R+f*G+m*ge,r[3]=y*M+E*I+v*L+b*K,r[7]=y*x+E*P+v*F+b*X,r[11]=y*T+E*A+v*V+b*j,r[15]=y*N+E*R+v*G+b*ge,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],p=e[14],g=e[3],_=e[7],f=e[11],m=e[15],y=l*p-c*u,E=o*p-c*d,v=o*u-l*d,b=a*p-c*h,M=a*u-l*h,x=a*d-o*h;return t*(_*y-f*E+m*v)-n*(g*y-f*b+m*M)+i*(g*E-_*b+m*x)-r*(g*v-_*M+f*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],p=e[11],g=e[12],_=e[13],f=e[14],m=e[15],y=t*o-n*a,E=t*l-i*a,v=t*c-r*a,b=n*l-i*o,M=n*c-r*o,x=i*c-r*l,T=h*_-d*g,N=h*f-u*g,I=h*m-p*g,P=d*f-u*_,A=d*m-p*_,R=u*m-p*f,L=y*R-E*A+v*P+b*I-M*N+x*T;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/L;return e[0]=(o*R-l*A+c*P)*F,e[1]=(i*A-n*R-r*P)*F,e[2]=(_*x-f*M+m*b)*F,e[3]=(u*M-d*x-p*b)*F,e[4]=(l*I-a*R-c*N)*F,e[5]=(t*R-i*I+r*N)*F,e[6]=(f*v-g*x-m*E)*F,e[7]=(h*x-u*v+p*E)*F,e[8]=(a*A-o*I+c*T)*F,e[9]=(n*I-t*A-r*T)*F,e[10]=(g*M-_*v+m*y)*F,e[11]=(d*v-h*M-p*y)*F,e[12]=(o*N-a*P-l*T)*F,e[13]=(t*P-n*N+i*T)*F,e[14]=(_*E-g*b-f*y)*F,e[15]=(h*b-d*E+u*y)*F,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,u=r*c,p=r*h,g=r*d,_=a*h,f=a*d,m=o*d,y=l*c,E=l*h,v=l*d,b=n.x,M=n.y,x=n.z;return i[0]=(1-(_+m))*b,i[1]=(p+v)*b,i[2]=(g-E)*b,i[3]=0,i[4]=(p-v)*M,i[5]=(1-(u+m))*M,i[6]=(f+y)*M,i[7]=0,i[8]=(g+E)*x,i[9]=(f-y)*x,i[10]=(1-(u+_))*x,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Di.set(i[0],i[1],i[2]).length(),o=Di.set(i[4],i[5],i[6]).length(),l=Di.set(i[8],i[9],i[10]).length();r<0&&(a=-a),un.copy(this);let c=1/a,h=1/o,d=1/l;return un.elements[0]*=c,un.elements[1]*=c,un.elements[2]*=c,un.elements[4]*=h,un.elements[5]*=h,un.elements[6]*=h,un.elements[8]*=d,un.elements[9]*=d,un.elements[10]*=d,t.setFromRotationMatrix(un),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,i,r,a,o=tn,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-i),u=(t+e)/(t-e),p=(n+i)/(n-i),g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===tn)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===xs)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=tn,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-i),u=-(t+e)/(t-e),p=-(n+i)/(n-i),g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===tn)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===xs)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Di=new H,un=new ut,Md=new H(0,0,0),Sd=new H(1,1,1),Jn=new H,tr=new H,Vt=new H,Sc=new ut,wc=new Pn,ei=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(We(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-We(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(We(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-We(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(We(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-We(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Pe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Sc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wc.setFromEuler(this),this.setFromQuaternion(wc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ei.DEFAULT_ORDER="XYZ";var ys=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},wd=0,Tc=new H,Ni=new Pn,Bn=new ut,nr=new H,us=new H,Td=new H,Ad=new Pn,Ac=new H(1,0,0),Ec=new H(0,1,0),Cc=new H(0,0,1),Rc={type:"added"},Ed={type:"removed"},Ui={type:"childadded",child:null},_o={type:"childremoved",child:null},yo=!0,bo=!0,Ln=class s extends In{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=Bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new H,t=new ei,n=new Pn,i=new H(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ut},normalMatrix:{value:new Le}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=yo,this.matrixWorldAutoUpdate=bo,this.matrixWorldNeedsUpdate=!1,this.layers=new ys,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ni.setFromAxisAngle(e,t),this.quaternion.multiply(Ni),this}rotateOnWorldAxis(e,t){return Ni.setFromAxisAngle(e,t),this.quaternion.premultiply(Ni),this}rotateX(e){return this.rotateOnAxis(Ac,e)}rotateY(e){return this.rotateOnAxis(Ec,e)}rotateZ(e){return this.rotateOnAxis(Cc,e)}translateOnAxis(e,t){return Tc.copy(e).applyQuaternion(this.quaternion),this.position.add(Tc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ac,e)}translateY(e){return this.translateOnAxis(Ec,e)}translateZ(e){return this.translateOnAxis(Cc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Bn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?nr.copy(e):nr.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bn.lookAt(us,nr,this.up):Bn.lookAt(nr,us,this.up),this.quaternion.setFromRotationMatrix(Bn),i&&(Bn.extractRotation(i.matrixWorld),Ni.setFromRotationMatrix(Bn),this.quaternion.premultiply(Ni.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Re("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Rc),Ui.child=e,this.dispatchEvent(Ui),Ui.child=null):Re("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ed),_o.child=e,this.dispatchEvent(_o),_o.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Bn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Bn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Bn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Rc),Ui.child=e,this.dispatchEvent(Ui),Ui.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,e,Td),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,Ad,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Cn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yo}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Cn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yo=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Cn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Cn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bo=e}};Ln.DEFAULT_UP=new H(0,1,0);var gn=class extends Ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},Cd={type:"move"},Zi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let f=t.getJointPose(_,n),m=this._getHandJoint(c,_);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Cd)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new gn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ah={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},dn={h:0,s:0,l:0},fi={h:0,s:0,l:0};function Mo(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,He.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=He.workingColorSpace){return this.r=e,this.g=t,this.b=n,He.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=He.workingColorSpace){if(e=gd(e,1),t=We(t,0,1),n=We(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Mo(a,r,e+1/3),this.g=Mo(a,r,e),this.b=Mo(a,r,e-1/3)}return He.colorSpaceToWorking(this,i),this}setStyle(e,t=Wt){function n(r){r!==void 0&&parseFloat(r)<1&&Pe("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Pe("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Pe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Wt){let n=Ah[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Pe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Wn(e.r),this.g=Wn(e.g),this.b=Wn(e.b),this}copyLinearToSRGB(e){return this.r=Xi(e.r),this.g=Xi(e.g),this.b=Xi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Wt){return He.workingToColorSpace(Pt.copy(this),e),Math.round(We(Pt.r*255,0,255))*65536+Math.round(We(Pt.g*255,0,255))*256+Math.round(We(Pt.b*255,0,255))}getHexString(e=Wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=He.workingColorSpace){He.workingToColorSpace(Pt.copy(this),t);let n=Pt.r,i=Pt.g,r=Pt.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=He.workingColorSpace){return He.workingToColorSpace(Pt.copy(this),t),e.r=Pt.r,e.g=Pt.g,e.b=Pt.b,e}getStyle(e=Wt){He.workingToColorSpace(Pt.copy(this),e);let t=Pt.r,n=Pt.g,i=Pt.b;return e!==Wt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(dn),this.setHSL(dn.h+e,dn.s+t,dn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(dn),e.getHSL(fi),dn.s===0&&(dn.h=fi.h),fi.s===0&&(fi.h=dn.h);let n=po(dn.h,fi.h,t),i=po(dn.s,fi.s,t),r=po(dn.l,fi.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pt=new qe;qe.NAMES=Ah;var bs=class extends Ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ei,this.environmentIntensity=1,this.environmentRotation=new ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},fn=new H,zn=new H,So=new H,Gn=new H,Fi=new H,Oi=new H,Ic=new H,wo=new H,To=new H,Ao=new H,Eo=new it,Co=new it,Ro=new it,Ms=class s{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),fn.subVectors(e,t),i.cross(fn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){fn.subVectors(i,t),zn.subVectors(n,t),So.subVectors(e,t);let a=fn.dot(fn),o=fn.dot(zn),l=fn.dot(So),c=zn.dot(zn),h=zn.dot(So),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Gn)===null?!1:Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,Gn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Gn.x),l.addScaledVector(a,Gn.y),l.addScaledVector(o,Gn.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return Eo.setScalar(0),Co.setScalar(0),Ro.setScalar(0),Eo.fromBufferAttribute(e,t),Co.fromBufferAttribute(e,n),Ro.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Eo,r.x),a.addScaledVector(Co,r.y),a.addScaledVector(Ro,r.z),a}static isFrontFacing(e,t,n,i){return fn.subVectors(n,t),zn.subVectors(e,t),fn.cross(zn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fn.subVectors(this.c,this.b),zn.subVectors(this.a,this.b),fn.cross(zn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;Fi.subVectors(i,n),Oi.subVectors(r,n),wo.subVectors(e,n);let l=Fi.dot(wo),c=Oi.dot(wo);if(l<=0&&c<=0)return t.copy(n);To.subVectors(e,i);let h=Fi.dot(To),d=Oi.dot(To);if(h>=0&&d<=h)return t.copy(i);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Fi,a);Ao.subVectors(e,r);let p=Fi.dot(Ao),g=Oi.dot(Ao);if(g>=0&&p<=g)return t.copy(r);let _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Oi,o);let f=h*g-p*d;if(f<=0&&d-h>=0&&p-g>=0)return Ic.subVectors(r,i),o=(d-h)/(d-h+(p-g)),t.copy(i).addScaledVector(Ic,o);let m=1/(f+_+u);return a=_*m,o=u*m,t.copy(n).addScaledVector(Fi,a).addScaledVector(Oi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Dn=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(pn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(pn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=pn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,pn):pn.fromBufferAttribute(r,a),pn.applyMatrix4(e.matrixWorld),this.expandByPoint(pn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ir.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ir.copy(n.boundingBox)),ir.applyMatrix4(e.matrixWorld),this.union(ir)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,pn),pn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ds),sr.subVectors(this.max,ds),ki.subVectors(e.a,ds),Bi.subVectors(e.b,ds),zi.subVectors(e.c,ds),!Io(Rd,ki,Bi,zi,sr)))return!1;jn.subVectors(Bi,ki),Kn.subVectors(zi,Bi),pi.subVectors(ki,zi);let t=[0,-jn.z,jn.y,0,-Kn.z,Kn.y,0,-pi.z,pi.y,jn.z,0,-jn.x,Kn.z,0,-Kn.x,pi.z,0,-pi.x,-jn.y,jn.x,0,-Kn.y,Kn.x,0,-pi.y,pi.x,0];return Io(t,ki,Bi,zi,sr)?(rr.crossVectors(jn,Kn),t=[rr.x,rr.y,rr.z],Io(t,ki,Bi,zi,sr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Vn=[new H,new H,new H,new H,new H,new H,new H,new H],pn=new H,ir=new Dn,ki=new H,Bi=new H,zi=new H,jn=new H,Kn=new H,pi=new H,ds=new H,sr=new H,rr=new H,mi=new H,Rd=[1,0,0,0,1,0,0,0,1];function Io(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){mi.fromArray(s,r);let o=i.x*Math.abs(mi.x)+i.y*Math.abs(mi.y)+i.z*Math.abs(mi.z),l=e.dot(mi),c=t.dot(mi),h=n.dot(mi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var xt=new H,ar=new ze,Id=0,Ut=class extends In{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Id++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=bh,this.updateRanges=[],this.gpuType=an,this.version=0,this._normalizationScale=e!==void 0?xl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ar.fromBufferAttribute(this,t),ar.applyMatrix3(e),this.setXY(t,ar.x,ar.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix3(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix4(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyNormalMatrix(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.transformDirection(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):xd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):vd(e,this.array)}};var Ss=class extends Ut{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ws=class extends Ut{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var nn=class extends Ut{constructor(e,t,n){super(new Float32Array(e),t,n)}},Pd=new Dn,fs=new H,Po=new H,Ji=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Pd.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fs.subVectors(e,this.center);let t=fs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(fs,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Po.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fs.copy(e.center).add(Po)),this.expandByPoint(fs.copy(e.center).sub(Po))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ld=0,en=new ut,Lo=new Ln,Gi=new H,Ht=new Dn,ps=new Dn,Tn=new H,or=new H,lr=new H,Nn=class s extends In{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=Bs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(fd(e)?ws:Ss)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Le().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return en.makeRotationFromQuaternion(e),this.applyMatrix4(en),this}rotateX(e){return en.makeRotationX(e),this.applyMatrix4(en),this}rotateY(e){return en.makeRotationY(e),this.applyMatrix4(en),this}rotateZ(e){return en.makeRotationZ(e),this.applyMatrix4(en),this}translate(e,t,n){return en.makeTranslation(e,t,n),this.applyMatrix4(en),this}scale(e,t,n){return en.makeScale(e,t,n),this.applyMatrix4(en),this}lookAt(e){return Lo.lookAt(e),Lo.updateMatrix(),this.applyMatrix4(Lo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gi).negate(),this.translate(Gi.x,Gi.y,Gi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new nn(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&Pe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Re("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Ht.setFromBufferAttribute(r),this.morphTargetsRelative?(or.addVectors(this.boundingBox.min,Ht.min),lr.addVectors(this.boundingBox.max,Ht.max),this.boundingBox.expandByPoint(or),this.boundingBox.expandByPoint(lr)):(this.boundingBox.expandByPoint(Ht.min),this.boundingBox.expandByPoint(Ht.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Re('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ji);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Re("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let n=this.boundingSphere.center;if(Ht.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ps.setFromBufferAttribute(o),this.morphTargetsRelative?(or.addVectors(Ht.min,ps.min),lr.addVectors(Ht.max,ps.max),Ht.expandByPoint(or),Ht.expandByPoint(lr)):(Ht.expandByPoint(ps.min),Ht.expandByPoint(ps.max))}Ht.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)Tn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Tn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Tn.fromBufferAttribute(o,c),l&&(Gi.fromBufferAttribute(e,c),Tn.add(Gi)),i=Math.max(i,n.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Re('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Re("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ut(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let N=0;N<n.count;N++)o[N]=new H,l[N]=new H;let h=new H,d=new H,u=new H,p=new ze,g=new ze,_=new ze,f=new H,m=new H;function y(N,I,P){c[N]=c[I]=c[P]=1,h.fromBufferAttribute(n,N),d.fromBufferAttribute(n,I),u.fromBufferAttribute(n,P),p.fromBufferAttribute(r,N),g.fromBufferAttribute(r,I),_.fromBufferAttribute(r,P),d.sub(h),u.sub(h),g.sub(p),_.sub(p);let A=1/(g.x*_.y-_.x*g.y);isFinite(A)&&(f.copy(d).multiplyScalar(_.y).addScaledVector(u,-g.y).multiplyScalar(A),m.copy(u).multiplyScalar(g.x).addScaledVector(d,-_.x).multiplyScalar(A),o[N].add(f),o[I].add(f),o[P].add(f),l[N].add(m),l[I].add(m),l[P].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let N=0,I=E.length;N<I;++N){let P=E[N],A=P.start,R=P.count;for(let L=A,F=Math.min(e.count,A+R);L<F;L+=3)y(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let v=new H,b=new H,M=new H,x=new H;function T(N){M.fromBufferAttribute(i,N),x.copy(M);let I=o[N];v.copy(I),v.sub(M.multiplyScalar(M.dot(I))).normalize(),v.lengthSq()===0&&(Math.abs(x.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(x,v).normalize()),b.crossVectors(x,I);let A=b.dot(l[N])<0?-1:1;a.setXYZW(N,v.x,v.y,v.z,A)}for(let N=0,I=n.count;N<I;++N)c[N]&&T(N);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ut(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let i=new H,r=new H,a=new H,o=new H,l=new H,c=new H,h=new H,d=new H;if(e)for(let u=0,p=e.count;u<p;u+=3){let g=e.getX(u+0),_=e.getX(u+1),f=e.getX(u+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,f),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,f),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)i.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Tn.fromBufferAttribute(e,t),Tn.normalize(),e.setXYZ(t,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),p=0,g=0;for(let _=0,f=l.length;_<f;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*h;for(let m=0;m<h;m++)u[g++]=c[p++]}return new Ut(u,h,d)}if(this.index===null)return Pe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],p=e(u,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Do=new H,Dd=new H,Nd=new Le,mn=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Do.subVectors(n,t).cross(Dd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Do),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Nd.getNormalMatrix(e),i=this.coplanarPoint(Do).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ud=0,_i=class extends In{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=Bs(),this.name="",this.type="Material",this.blending=ts,this.side=si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$o,this.blendDst=qo,this.blendEquation=wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=$i,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Er,this.stencilZFail=Er,this.stencilZPass=Er,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Pe(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Pe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new mn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ze().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ze().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Hn=new H,No=new H,cr=new H,hr=new H,Vr=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Hn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hn.copy(this.origin).addScaledVector(this.direction,t),Hn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){No.copy(e).add(t).multiplyScalar(.5),cr.copy(t).sub(e).normalize(),hr.copy(this.origin).sub(No);let r=e.distanceTo(t)*.5,a=-this.direction.dot(cr),o=hr.dot(this.direction),l=-hr.dot(cr),c=hr.lengthSq(),h=Math.abs(1-a*a),d,u,p,g;if(h>0)if(d=a*l-o,u=a*o-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let _=1/h;d*=_,u*=_,p=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(No).addScaledVector(cr,u),p}intersectSphere(e,t){if(e.radius<0)return null;Hn.subVectors(e.center,this.origin);let n=Hn.dot(this.direction),i=Hn.dot(Hn)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,i=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,i=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Hn)!==null}intersectTriangle(e,t,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,p=e.z-a.z,g=t.x-a.x,_=t.y-a.y,f=t.z-a.z,m=n.x-a.x,y=n.y-a.y,E=n.z-a.z,v=Math.abs(l),b=Math.abs(c),M=Math.abs(h),x,T,N,I,P,A,R,L,F,V,G,K;if(v>=b&&v>=M?(N=l,A=d,F=g,K=m,l>=0?(x=c,T=h,I=u,P=p,R=_,L=f,V=y,G=E):(x=h,T=c,I=p,P=u,R=f,L=_,V=E,G=y)):b>=M?(N=c,A=u,F=_,K=y,c>=0?(x=h,T=l,I=p,P=d,R=f,L=g,V=E,G=m):(x=l,T=h,I=d,P=p,R=g,L=f,V=m,G=E)):(N=h,A=p,F=f,K=E,h>=0?(x=l,T=c,I=d,P=u,R=g,L=_,V=m,G=y):(x=c,T=l,I=u,P=d,R=_,L=g,V=y,G=m)),N===0)return null;let X=x/N,j=T/N,ge=1/N,xe=I-X*A,Be=P-j*A,Z=R-X*F,fe=L-j*F,_e=V-X*K,Te=G-j*K,pe=_e*fe-Te*Z,Ne=xe*Te-Be*_e,mt=Z*Be-fe*xe;if(i){if(pe<0||Ne<0||mt<0)return null}else if((pe<0||Ne<0||mt<0)&&(pe>0||Ne>0||mt>0))return null;let Ae=pe+Ne+mt;if(Ae===0)return null;let je=ge*(pe*A+Ne*F+mt*K);return(Ae>0?je<0:je>0)?null:this.at(je/Ae,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ji=class extends _i{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=Yo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Pc=new ut,gi=new Vr,ur=new Ji,Lc=new H,dr=new H,fr=new H,pr=new H,Dc=new H,Nc=new H,Uc=new H,mr=new ze,gr=new ze,xr=new ze,Uo=new it,vr=new it,Fc=new H,_r=new H,$t=class extends Ln{constructor(e=new Nn,t=new ji){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,r=i.attributes[e],a=i.morphAttributes[e],o=i.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){vr.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(Uo.fromBufferAttribute(a[c],t),o?vr.addScaledVector(Uo,d):vr.addScaledVector(Uo.sub(n),d))}n.add(vr)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ur.copy(n.boundingSphere),ur.applyMatrix4(r),gi.copy(e.ray).recast(e.near),!(ur.containsPoint(gi.origin)===!1&&(gi.intersectSphere(ur,Lc)===null||gi.origin.distanceToSquared(Lc)>(e.far-e.near)**2))&&(Pc.copy(r).invert(),gi.copy(e.ray).applyMatrix4(Pc),!(n.boundingBox!==null&&gi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,gi)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){let f=u[g],m=a[f.materialIndex],y=Math.max(f.start,p.start),E=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));for(let v=y,b=E;v<b;v+=3){let M=o.getX(v),x=o.getX(v+1),T=o.getX(v+2);i=yr(this,m,e,n,c,h,d,M,x,T),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=f.materialIndex,t.push(i))}}else{let g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let f=g,m=_;f<m;f+=3){let y=o.getX(f),E=o.getX(f+1),v=o.getX(f+2);i=yr(this,a,e,n,c,h,d,y,E,v),i&&(i.faceIndex=Math.floor(f/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){let f=u[g],m=a[f.materialIndex],y=Math.max(f.start,p.start),E=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));for(let v=y,b=E;v<b;v+=3){let M=v,x=v+1,T=v+2;i=yr(this,m,e,n,c,h,d,M,x,T),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=f.materialIndex,t.push(i))}}else{let g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let f=g,m=_;f<m;f+=3){let y=f,E=f+1,v=f+2;i=yr(this,a,e,n,c,h,d,y,E,v),i&&(i.faceIndex=Math.floor(f/3),t.push(i))}}}};function Fd(s,e,t,n,i,r,a,o){let l;if(e.side===Ft?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===si,o),l===null)return null;_r.copy(o),_r.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(_r);return c<t.near||c>t.far?null:{distance:c,point:_r.clone(),object:s}}function yr(s,e,t,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,dr),s.getVertexAttribute("position",l,fr),s.getVertexAttribute("position",c,pr);let h=Fd(s,e,t,n,dr,fr,pr,Fc);if(h){let d=new H;Ms.getBarycoord(Fc,dr,fr,pr,d),i&&(s.getVertexAttribute("uv",o,mr),s.getVertexAttribute("uv",l,gr),s.getVertexAttribute("uv",c,xr),h.uv=new ze().addScaledVector(mr,d.x).addScaledVector(gr,d.y).addScaledVector(xr,d.z)),r&&(s.getVertexAttribute("uv1",o,mr),s.getVertexAttribute("uv1",l,gr),s.getVertexAttribute("uv1",c,xr),h.uv1=new ze().addScaledVector(mr,d.x).addScaledVector(gr,d.y).addScaledVector(xr,d.z)),a&&(s.getVertexAttribute("normal",o,Dc),s.getVertexAttribute("normal",l,Nc),s.getVertexAttribute("normal",c,Uc),h.normal=new H().addScaledVector(Dc,d.x).addScaledVector(Nc,d.y).addScaledVector(Uc,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new H,materialIndex:0};Ms.getNormal(dr,fr,pr,u.normal),h.face=u,h.barycoord=d}return h}var yi=class extends Bt{constructor(e=null,t=1,n=1,i,r,a,o,l,c=lt,h=lt,d,u){super(null,a,o,l,c,h,i,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xi=new Ji,Od=new ze(.5,.5),br=new H,bi=class{constructor(e=new mn,t=new mn,n=new mn,i=new mn,r=new mn,a=new mn){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=tn,n=!1){let i=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],p=r[7],g=r[8],_=r[9],f=r[10],m=r[11],y=r[12],E=r[13],v=r[14],b=r[15];if(i[0].setComponents(c-a,p-h,m-g,b-y).normalize(),i[1].setComponents(c+a,p+h,m+g,b+y).normalize(),i[2].setComponents(c+o,p+d,m+_,b+E).normalize(),i[3].setComponents(c-o,p-d,m-_,b-E).normalize(),n)i[4].setComponents(l,u,f,v).normalize(),i[5].setComponents(c-l,p-u,m-f,b-v).normalize();else if(i[4].setComponents(c-l,p-u,m-f,b-v).normalize(),t===tn)i[5].setComponents(c+l,p+u,m+f,b+v).normalize();else if(t===xs)i[5].setComponents(l,u,f,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xi)}intersectsSprite(e){xi.center.set(0,0,0);let t=Od.distanceTo(e.center);return xi.radius=.7071067811865476+t,xi.applyMatrix4(e.matrixWorld),this.intersectsSphere(xi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(br.x=i.normal.x>0?e.max.x:e.min.x,br.y=i.normal.y>0?e.max.y:e.min.y,br.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(br)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Oc=new ut,Hr=class s{constructor(){this.coordinateSystem=tn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];Oc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new bi),n[i].setFromProjectionMatrix(Oc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new bi),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var Ts=class extends Bt{constructor(e=[],t=$n,n,i,r,a,o,l,c,h){super(e,t,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Xn=class extends Bt{constructor(e,t,n=xn,i,r,a,o=lt,l=lt,c,h=Rn,d=1){if(h!==Rn&&h!==Un)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Yi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},As=class extends Xn{constructor(e,t=xn,n=$n,i,r,a=lt,o=lt,l,c=Rn){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,i,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Es=class extends Bt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ki=class s extends Nn{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new nn(c,3)),this.setAttribute("normal",new nn(h,3)),this.setAttribute("uv",new nn(d,2));function g(_,f,m,y,E,v,b,M,x,T,N){let I=v/x,P=b/T,A=v/2,R=b/2,L=M/2,F=x+1,V=T+1,G=0,K=0,X=new H;for(let j=0;j<V;j++){let ge=j*P-R;for(let xe=0;xe<F;xe++){let Be=xe*I-A;X[_]=Be*y,X[f]=ge*E,X[m]=L,c.push(X.x,X.y,X.z),X[_]=0,X[f]=0,X[m]=M>0?1:-1,h.push(X.x,X.y,X.z),d.push(xe/x),d.push(1-j/T),G+=1}}for(let j=0;j<T;j++)for(let ge=0;ge<x;ge++){let xe=u+ge+F*j,Be=u+ge+F*(j+1),Z=u+(ge+1)+F*(j+1),fe=u+(ge+1)+F*j;l.push(xe,Be,fe),l.push(Be,Z,fe),K+=6}o.addGroup(p,K,N),p+=K,u+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Mi=class s extends Nn{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,d=e/o,u=t/l,p=[],g=[],_=[],f=[];for(let m=0;m<h;m++){let y=m*u-a;for(let E=0;E<c;E++){let v=E*d-r;g.push(v,-y,0),_.push(0,0,1),f.push(E/o),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){let E=y+c*m,v=y+c*(m+1),b=y+1+c*(m+1),M=y+1+c*m;p.push(E,v,M),p.push(v,b,M)}this.setIndex(p),this.setAttribute("position",new nn(g,3)),this.setAttribute("normal",new nn(_,3)),this.setAttribute("uv",new nn(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};function Ei(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(kc(i))i.isRenderTargetTexture?(Pe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(kc(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Lt(s){let e={};for(let t=0;t<s.length;t++){let n=Ei(s[t]);for(let i in n)e[i]=n[i]}return e}function kc(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function kd(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function vl(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:He.workingColorSpace}var Eh={clone:Ei,merge:Lt},Bd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,sn=class extends _i{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bd,this.fragmentShader=zd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ei(e.uniforms),this.uniformsGroups=kd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new qe().setHex(i.value);break;case"v2":this.uniforms[n].value=new ze().fromArray(i.value);break;case"v3":this.uniforms[n].value=new H().fromArray(i.value);break;case"v4":this.uniforms[n].value=new it().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Le().fromArray(i.value);break;case"m4":this.uniforms[n].value=new ut().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Wr=class extends sn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Xr=class extends _i{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},$r=class extends _i{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Vi(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Mr(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var ti=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},qr=class extends ti{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Oo,endingEnd:Oo}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case ko:r=e,o=2*t-n;break;case Bo:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ko:a=e,l=2*n-t;break;case Bo:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(n-t)/(i-t),_=g*g,f=_*g,m=-u*f+2*u*_-u*g,y=(1+u)*f+(-1.5-2*u)*_+(-.5+u)*g+1,E=(-1-p)*f+(1.5+p)*_+.5*g,v=p*f-p*_;for(let b=0;b!==o;++b)r[b]=m*a[h+b]+y*a[c+b]+E*a[l+b]+v*a[d+b];return r}},Yr=class extends ti{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},Zr=class extends ti{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Jr=class extends ti{interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(n-t)/(i-t),_=1-g;for(let f=0;f!==o;++f)r[f]=a[c+f]*_+a[l+f]*g;return r}let u=o*2,p=e-1;for(let g=0;g!==o;++g){let _=a[c+g],f=a[l+g],m=p*u+g*2,y=d[m],E=d[m+1],v=e*u+g*2,b=h[v],M=h[v+1],x=Vd(n,t,y,b,i);r[g]=Ch(x,_,E,M,f)}return r}};function Ch(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function Gd(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function Vd(s,e,t,n,i){let r=(s-e)/(i-e);for(let a=0;a<8;a++){let o=Ch(r,e,t,n,i)-s;if(Math.abs(o)<1e-10)break;let l=Gd(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var qt=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Vi(t,this.TimeBufferType),this.values=Vi(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Vi(e.times,Array),values:Vi(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Mr(e.settings)&&(n.settings={inTangents:Vi(e.settings.inTangents,Array),outTangents:Vi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Zr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Yr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new qr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Jr(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ms:t=this.InterpolantFactoryMethodDiscrete;break;case Or:t=this.InterpolantFactoryMethodLinear;break;case Ar:t=this.InterpolantFactoryMethodSmooth;break;case Fo:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Pe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ms;case this.InterpolantFactoryMethodLinear:return Or;case this.InterpolantFactoryMethodSmooth:return Ar;case this.InterpolantFactoryMethodBezier:return Fo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Mr(this.settings)&&(Bc(this.settings.inTangents,e),Bc(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Mr(this.settings)&&(zc(this.settings.inTangents,e),zc(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Re("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Re("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Re("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Re("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&md(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){Re("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ar,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(i)l=!0;else{let d=o*n,u=d-n,p=d+n;for(let g=0;g!==n;++g){let _=t[d+g];if(_!==t[u+g]||_!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,u=a*n;for(let p=0;p!==n;++p)t[u+p]=t[d+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Mr(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Bc(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function zc(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}qt.prototype.ValueTypeName="";qt.prototype.TimeBufferType=Float32Array;qt.prototype.ValueBufferType=Float32Array;qt.prototype.DefaultInterpolation=Or;var ni=class extends qt{constructor(e,t,n){super(e,t,n)}};ni.prototype.ValueTypeName="bool";ni.prototype.ValueBufferType=Array;ni.prototype.DefaultInterpolation=ms;ni.prototype.InterpolantFactoryMethodLinear=void 0;ni.prototype.InterpolantFactoryMethodSmooth=void 0;var jr=class extends qt{constructor(e,t,n,i){super(e,t,n,i)}};jr.prototype.ValueTypeName="color";var Kr=class extends qt{constructor(e,t,n,i){super(e,t,n,i)}};Kr.prototype.ValueTypeName="number";var Qr=class extends ti{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)Pn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Cs=class extends qt{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Qr(this.times,this.values,this.getValueSize(),e)}};Cs.prototype.ValueTypeName="quaternion";Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var ii=class extends qt{constructor(e,t,n){super(e,t,n)}};ii.prototype.ValueTypeName="string";ii.prototype.ValueBufferType=Array;ii.prototype.DefaultInterpolation=ms;ii.prototype.InterpolantFactoryMethodLinear=void 0;ii.prototype.InterpolantFactoryMethodSmooth=void 0;var ea=class extends qt{constructor(e,t,n,i){super(e,t,n,i)}};ea.prototype.ValueTypeName="vector";var ta=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],g=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Rh=new ta,na=class{constructor(e){this.manager=e!==void 0?e:Rh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};na.DEFAULT_MATERIAL_NAME="__DEFAULT";var Sr=new H,wr=new Pn,An=new H,Rs=class extends Ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Sr,wr,An),An.x===1&&An.y===1&&An.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sr,wr,An.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Sr,wr,An),An.x===1&&An.y===1&&An.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sr,wr,An.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},Qn=new H,Gc=new ze,Vc=new ze,Nt=class extends Rs{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=kr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(fo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return kr*2*Math.atan(Math.tan(fo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Qn.x,Qn.y).multiplyScalar(-e/Qn.z),Qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qn.x,Qn.y).multiplyScalar(-e/Qn.z)}getViewSize(e,t){return this.getViewBounds(e,Gc,Vc),t.subVectors(Vc,Gc)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(fo*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ia=class extends Rs{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Hi=-90,Wi=1,Qi=class extends Ln{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Nt(Hi,Wi,e,t);i.layers=this.layers,this.add(i);let r=new Nt(Hi,Wi,e,t);r.layers=this.layers,this.add(r);let a=new Nt(Hi,Wi,e,t);a.layers=this.layers,this.add(a);let o=new Nt(Hi,Wi,e,t);o.layers=this.layers,this.add(o);let l=new Nt(Hi,Wi,e,t);l.layers=this.layers,this.add(l);let c=new Nt(Hi,Wi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===tn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===xs)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,i),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},sa=class extends Nt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var _l="\\[\\]\\.:\\/",Hd=new RegExp("["+_l+"]","g"),yl="[^"+_l+"]",Wd="[^"+_l.replace("\\.","")+"]",Xd=/((?:WC+[\/:])*)/.source.replace("WC",yl),$d=/(WCOD+)?/.source.replace("WCOD",Wd),qd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yl),Yd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yl),Zd=new RegExp("^"+Xd+$d+qd+Yd+"$"),Jd=["material","materials","bones","map"],Tr=["__proto__","constructor","prototype"],zo=class{constructor(e,t,n){let i=n||nt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},nt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Hd,"")}static parseTrackName(e){let t=Zd.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Jd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Pe("PropertyBinding: No target node found for track: "+this.path+".");return}if(Tr.includes(n)||Tr.includes(t.objectIndex)||Tr.includes(i)||Tr.includes(r)){Re("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Re("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Re("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Re("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Re("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Re("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;Re("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Re("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};nt.Composite=zo;nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};nt.prototype.GetterByBindingType=[nt.prototype._getValue_direct,nt.prototype._getValue_array,nt.prototype._getValue_arrayElement,nt.prototype._getValue_toArray];nt.prototype.SetterByBindingTypeAndVersioning=[[nt.prototype._setValue_direct,nt.prototype._setValue_direct_setNeedsUpdate,nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[nt.prototype._setValue_array,nt.prototype._setValue_array_setNeedsUpdate,nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[nt.prototype._setValue_arrayElement,nt.prototype._setValue_arrayElement_setNeedsUpdate,nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[nt.prototype._setValue_fromArray,nt.prototype._setValue_fromArray_setNeedsUpdate,nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Tx=new Float32Array(1);var Go=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};function bl(s,e,t,n){let i=jd(n);switch(t){case ll:return s*e;case hl:return s*e/i.components*i.byteLength;case ca:return s*e/i.components*i.byteLength;case ai:return s*e*2/i.components*i.byteLength;case ha:return s*e*2/i.components*i.byteLength;case cl:return s*e*3/i.components*i.byteLength;case _n:return s*e*4/i.components*i.byteLength;case ua:return s*e*4/i.components*i.byteLength;case Ds:case Ns:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Us:case Fs:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case fa:case ma:return Math.max(s,16)*Math.max(e,8)/4;case da:case pa:return Math.max(s,8)*Math.max(e,8)/2;case ga:case xa:case _a:case ya:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case va:case Os:case ba:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ma:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Sa:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case wa:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Ta:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Aa:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Ea:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Ca:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Ra:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Ia:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Pa:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case La:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Da:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Na:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Ua:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Fa:case Oa:case ka:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Ba:case za:return Math.ceil(s/4)*Math.ceil(e/4)*8;case ks:case Ga:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function jd(s){switch(s){case Zt:case sl:return{byteLength:1,components:1};case ns:case rl:case vn:return{byteLength:2,components:1};case oa:case la:return{byteLength:2,components:4};case xn:case aa:case an:return{byteLength:4,components:1};case al:case ol:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Pe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function jh(){let s=null,e=!1,t=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Qd(s){let e=new WeakMap;function t(l,c){let h=l.array,d=l.usage,u=h.byteLength,p=s.createBuffer();s.bindBuffer(c,p),s.bufferData(c,h,d),l.onUploadCallback();let g;if(h instanceof Float32Array)g=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=s.HALF_FLOAT;else if(h instanceof Uint16Array)g=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=s.SHORT;else if(h instanceof Uint32Array)g=s.UNSIGNED_INT;else if(h instanceof Int32Array)g=s.INT;else if(h instanceof Int8Array)g=s.BYTE;else if(h instanceof Uint8Array)g=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(s.bindBuffer(h,l),u.length===0)s.bufferSubData(h,0,d);else{u.sort(i);let p=0;for(let g=1;g<u.length;g++){let _=u[p],f=u[g];f.start<=_.start+_.count+1?_.count=Math.max(_.count,f.start+f.count-_.start):(++p,u[p]=f)}u.length=p+1;for(let g=0,_=u.length;g<_;g++){let f=u[g];s.bufferSubData(h,f.start*d.BYTES_PER_ELEMENT,d,f.start,f.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(s.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var ef=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tf=`#ifdef USE_ALPHAHASH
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
#endif`,nf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,af=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,of=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,lf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cf=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,hf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,uf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,df=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ff=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,pf=`#ifdef USE_IRIDESCENCE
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
#endif`,mf=`#ifdef USE_BUMPMAP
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
#endif`,gf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_f=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,bf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Mf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Sf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,wf=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,Tf=`vec3 transformedNormal = objectNormal;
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
#endif`,Af=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ef=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,If="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Df=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Nf=`#ifdef USE_ENVMAP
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
#endif`,Uf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ff=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Of=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gf=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Vf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,$f=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,qf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,Kf=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Qf=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ep=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,tp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,np=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,ip=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ap=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,op=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hp=`#if defined( USE_POINTS_UV )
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
#endif`,up=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pp=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,mp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gp=`#ifdef USE_MORPHTARGETS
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
#endif`,xp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,_p=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,yp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Sp=`#ifdef USE_NORMALMAP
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
#endif`,wp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ap=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ep=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Ip=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Np=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Up=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Op=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,kp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,Bp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,zp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gp=`#ifdef USE_SKINNING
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
#endif`,Vp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hp=`#ifdef USE_SKINNING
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
#endif`,Wp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$p=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yp=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Zp=`#ifdef USE_TRANSMISSION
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
#endif`,Jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,Qp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,em=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tm=`uniform sampler2D t2D;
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
}`,nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,im=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,am=`#include <common>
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
}`,om=`#if DEPTH_PACKING == 3200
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
}`,lm=`#define DISTANCE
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
}`,cm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,um=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dm=`uniform float scale;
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
}`,fm=`uniform vec3 diffuse;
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
}`,pm=`#include <common>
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
}`,mm=`uniform vec3 diffuse;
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
}`,gm=`#define LAMBERT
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
}`,xm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,vm=`#define MATCAP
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
}`,_m=`#define MATCAP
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
}`,ym=`#define NORMAL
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
}`,bm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Mm=`#define PHONG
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
}`,Sm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,wm=`#define STANDARD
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
}`,Tm=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,Am=`#define TOON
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
}`,Em=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,Cm=`uniform float size;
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
}`,Rm=`uniform vec3 diffuse;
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
}`,Im=`#include <common>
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
}`,Pm=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,Lm=`uniform float rotation;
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
}`,Dm=`uniform vec3 diffuse;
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
}`,Oe={alphahash_fragment:ef,alphahash_pars_fragment:tf,alphamap_fragment:nf,alphamap_pars_fragment:sf,alphatest_fragment:rf,alphatest_pars_fragment:af,aomap_fragment:of,aomap_pars_fragment:lf,batching_pars_vertex:cf,batching_vertex:hf,begin_vertex:uf,beginnormal_vertex:df,bsdfs:ff,iridescence_fragment:pf,bumpmap_pars_fragment:mf,clipping_planes_fragment:gf,clipping_planes_pars_fragment:xf,clipping_planes_pars_vertex:vf,clipping_planes_vertex:_f,color_fragment:yf,color_pars_fragment:bf,color_pars_vertex:Mf,color_vertex:Sf,common:wf,defaultnormal_vertex:Tf,displacementmap_pars_vertex:Af,displacementmap_vertex:Ef,emissivemap_fragment:Cf,emissivemap_pars_fragment:Rf,colorspace_fragment:If,colorspace_pars_fragment:Pf,envmap_fragment:Lf,envmap_common_pars_fragment:Df,envmap_pars_fragment:Nf,envmap_pars_vertex:Uf,envmap_physical_pars_fragment:$f,envmap_vertex:Ff,fog_vertex:Of,fog_pars_vertex:kf,fog_fragment:Bf,fog_pars_fragment:zf,gradientmap_pars_fragment:Gf,lightmap_pars_fragment:Vf,lights_lambert_fragment:Hf,lights_lambert_pars_fragment:Wf,lights_pars_begin:Xf,lights_toon_fragment:qf,lights_toon_pars_fragment:Yf,lights_phong_fragment:Zf,lights_phong_pars_fragment:Jf,lights_physical_fragment:jf,lights_physical_pars_fragment:Kf,lights_fragment_begin:Qf,lights_fragment_maps:ep,lights_fragment_end:tp,lightprobes_pars_fragment:np,logdepthbuf_fragment:ip,logdepthbuf_pars_fragment:sp,logdepthbuf_pars_vertex:rp,logdepthbuf_vertex:ap,map_fragment:op,map_pars_fragment:lp,map_particle_fragment:cp,map_particle_pars_fragment:hp,metalnessmap_fragment:up,metalnessmap_pars_fragment:dp,morphinstance_vertex:fp,morphcolor_vertex:pp,morphnormal_vertex:mp,morphtarget_pars_vertex:gp,morphtarget_vertex:xp,normal_fragment_begin:vp,normal_fragment_maps:_p,normal_pars_fragment:yp,normal_pars_vertex:bp,normal_vertex:Mp,normalmap_pars_fragment:Sp,clearcoat_normal_fragment_begin:wp,clearcoat_normal_fragment_maps:Tp,clearcoat_pars_fragment:Ap,iridescence_pars_fragment:Ep,opaque_fragment:Cp,packing:Rp,premultiplied_alpha_fragment:Ip,project_vertex:Pp,dithering_fragment:Lp,dithering_pars_fragment:Dp,roughnessmap_fragment:Np,roughnessmap_pars_fragment:Up,shadowmap_pars_fragment:Fp,shadowmap_pars_vertex:Op,shadowmap_vertex:kp,shadowmask_pars_fragment:Bp,skinbase_vertex:zp,skinning_pars_vertex:Gp,skinning_vertex:Vp,skinnormal_vertex:Hp,specularmap_fragment:Wp,specularmap_pars_fragment:Xp,tonemapping_fragment:$p,tonemapping_pars_fragment:qp,transmission_fragment:Yp,transmission_pars_fragment:Zp,uv_pars_fragment:Jp,uv_pars_vertex:jp,uv_vertex:Kp,worldpos_vertex:Qp,background_vert:em,background_frag:tm,backgroundCube_vert:nm,backgroundCube_frag:im,cube_vert:sm,cube_frag:rm,depth_vert:am,depth_frag:om,distance_vert:lm,distance_frag:cm,equirect_vert:hm,equirect_frag:um,linedashed_vert:dm,linedashed_frag:fm,meshbasic_vert:pm,meshbasic_frag:mm,meshlambert_vert:gm,meshlambert_frag:xm,meshmatcap_vert:vm,meshmatcap_frag:_m,meshnormal_vert:ym,meshnormal_frag:bm,meshphong_vert:Mm,meshphong_frag:Sm,meshphysical_vert:wm,meshphysical_frag:Tm,meshtoon_vert:Am,meshtoon_frag:Em,points_vert:Cm,points_frag:Rm,shadow_vert:Im,shadow_frag:Pm,sprite_vert:Lm,sprite_frag:Dm},Vs=class extends Xt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ts(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ki(5,5,5),r=new sn({name:"CubemapFromEquirect",uniforms:Ei(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ft,blending:Si});r.uniforms.tEquirect.value=t;let a=new $t(i,r),o=t.minFilter;return t.minFilter===Ti&&(t.minFilter=Tt),new Qi(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},Xa=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Qi(1,10,null),this._boxMesh=new $t(new Ki(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===$n||e.mapping===ri?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ph(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ih(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ph(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ih(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function $a(s,e,t){return new Vs(s,{minFilter:Ti,generateMipmaps:e,type:vn,colorSpace:vi,depthBuffer:t})}function ss(s,e,t){return new sn({name:s,uniforms:e,vertexShader:Oe.cube_vert,fragmentShader:t,side:Ft,blending:Si,depthTest:!1,depthWrite:!1})}function Ih(s){return ss(s+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Ph(s){return ss(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Nm=256,Lh=256,Um=512,wl=class{constructor(e){this._cubeMapGenerator=new Xa(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(Va(6/r),16),Nm),o=Math.min(2*a,Lh),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=$a(a,!1,!1),n.texture.minFilter=Tt);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Fm());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===$n||e.mapping===ri?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Va(i),Lh),Um);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=$a(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Fm(){return ss("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var de={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Le},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Le}},envmap:{envMap:{value:null},envMapRotation:{value:new Le},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Le},normalScale:{value:new ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0},uvTransform:{value:new Le}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Le},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0}}},On={basic:{uniforms:Lt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:Oe.meshbasic_vert,fragmentShader:Oe.meshbasic_frag},lambert:{uniforms:Lt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new qe(0)},envMapIntensity:{value:1}}]),vertexShader:Oe.meshlambert_vert,fragmentShader:Oe.meshlambert_frag},phong:{uniforms:Lt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphong_vert,fragmentShader:Oe.meshphong_frag},standard:{uniforms:Lt([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag},toon:{uniforms:Lt([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new qe(0)}}]),vertexShader:Oe.meshtoon_vert,fragmentShader:Oe.meshtoon_frag},matcap:{uniforms:Lt([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:Oe.meshmatcap_vert,fragmentShader:Oe.meshmatcap_frag},points:{uniforms:Lt([de.points,de.fog]),vertexShader:Oe.points_vert,fragmentShader:Oe.points_frag},dashed:{uniforms:Lt([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Oe.linedashed_vert,fragmentShader:Oe.linedashed_frag},depth:{uniforms:Lt([de.common,de.displacementmap]),vertexShader:Oe.depth_vert,fragmentShader:Oe.depth_frag},normal:{uniforms:Lt([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:Oe.meshnormal_vert,fragmentShader:Oe.meshnormal_frag},sprite:{uniforms:Lt([de.sprite,de.fog]),vertexShader:Oe.sprite_vert,fragmentShader:Oe.sprite_frag},background:{uniforms:{uvTransform:{value:new Le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Oe.background_vert,fragmentShader:Oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Le}},vertexShader:Oe.backgroundCube_vert,fragmentShader:Oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Oe.cube_vert,fragmentShader:Oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Oe.equirect_vert,fragmentShader:Oe.equirect_frag},distance:{uniforms:Lt([de.common,de.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Oe.distance_vert,fragmentShader:Oe.distance_frag},shadow:{uniforms:Lt([de.lights,de.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:Oe.shadow_vert,fragmentShader:Oe.shadow_frag}};On.physical={uniforms:Lt([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Le},clearcoatNormalScale:{value:new ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Le},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Le},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Le},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Le},transmissionSamplerSize:{value:new ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Le},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Le},anisotropyVector:{value:new ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Le}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag};var Ha={r:0,b:0,g:0},Om=new ut,Kh=new Le;Kh.set(-1,0,0,0,1,0,0,0,1);function km(s,e,t,n,i,r){let a=new qe(0),o=i===!0?0:1,l,c,h=null,d=0,u=null,p=new WeakMap,g=null;function _(b){let M=b.isScene===!0?b.background:null;if(M&&M.isTexture){let x=M.mapping;(x===$n||x===ri||x===Ps||x===Ls)&&b.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=f(b):M=e.get(M)}return M}function f(b){let M=b.background,x=p.get(b);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},p.set(b,x));let T=b.backgroundBlurriness;if(x.texture!==M||x.version!==M.pmremVersion||x.blurriness!==T){let N=M.image;if(!(N&&(M.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;g===null&&(g=new wl(s)),x.renderTarget=g.fromTexture(M,T,x.renderTarget),x.texture!==M&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),M.addEventListener("dispose",x.onTextureDispose),x.texture=M),x.version=M.pmremVersion,x.blurriness=T}return x.renderTarget.texture}function m(b){let M=!1,x=_(b);x===null?E(a,o):x&&x.isColor&&(E(x,1),M=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function y(b,M){let x=_(M);x&&x.isCubeTexture?(c===void 0&&(c=new $t(new Ki(1,1,1),new sn({name:"BackgroundCubeMaterial",uniforms:Ei(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:Ft,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,N,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Om.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Kh),c.material.toneMapped=He.getTransfer(x.colorSpace)!==Je,(h!==x||d!==x.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=x,d=x.version,u=s.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new $t(new Mi(2,2),new sn({name:"BackgroundMaterial",uniforms:Ei(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=He.getTransfer(x.colorSpace)!==Je,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=x,d=x.version,u=s.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function E(b,M){b.getRGB(Ha,vl(s)),t.buffers.color.setClear(Ha.r,Ha.g,Ha.b,M,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(b,M=1){a.set(b),o=M,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,E(a,o)},render:m,addToRenderList:y,dispose:v}}function Bm(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null),r=i,a=!1;function o(P,A,R,L,F){let V=!1,G=d(P,L,R,A);r!==G&&(r=G,c(r.object)),V=p(P,L,R,F),V&&g(P,L,R,F),F!==null&&e.update(F,s.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,v(P,A,R,L),F!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return s.createVertexArray()}function c(P){return s.bindVertexArray(P)}function h(P){return s.deleteVertexArray(P)}function d(P,A,R,L){let F=L.wireframe===!0,V=n[A.id];V===void 0&&(V={},n[A.id]=V);let G=P.isInstancedMesh===!0?P.id:0,K=V[G];K===void 0&&(K={},V[G]=K);let X=K[R.id];X===void 0&&(X={},K[R.id]=X);let j=X[F];return j===void 0&&(j=u(l()),X[F]=j),j}function u(P){let A=[],R=[],L=[];for(let F=0;F<t;F++)A[F]=0,R[F]=0,L[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:R,attributeDivisors:L,object:P,attributes:{},index:null}}function p(P,A,R,L){let F=r.attributes,V=A.attributes,G=0,K=R.getAttributes();for(let X in K)if(K[X].location>=0){let ge=F[X],xe=V[X];if(xe===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(xe=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(xe=P.instanceColor)),ge===void 0||ge.attribute!==xe||xe&&ge.data!==xe.data)return!0;G++}return r.attributesNum!==G||r.index!==L}function g(P,A,R,L){let F={},V=A.attributes,G=0,K=R.getAttributes();for(let X in K)if(K[X].location>=0){let ge=V[X];ge===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(ge=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(ge=P.instanceColor));let xe={};xe.attribute=ge,ge&&ge.data&&(xe.data=ge.data),F[X]=xe,G++}r.attributes=F,r.attributesNum=G,r.index=L}function _(){let P=r.newAttributes;for(let A=0,R=P.length;A<R;A++)P[A]=0}function f(P){m(P,0)}function m(P,A){let R=r.newAttributes,L=r.enabledAttributes,F=r.attributeDivisors;R[P]=1,L[P]===0&&(s.enableVertexAttribArray(P),L[P]=1),F[P]!==A&&(s.vertexAttribDivisor(P,A),F[P]=A)}function y(){let P=r.newAttributes,A=r.enabledAttributes;for(let R=0,L=A.length;R<L;R++)A[R]!==P[R]&&(s.disableVertexAttribArray(R),A[R]=0)}function E(P,A,R,L,F,V,G){G===!0?s.vertexAttribIPointer(P,A,R,F,V):s.vertexAttribPointer(P,A,R,L,F,V)}function v(P,A,R,L){_();let F=L.attributes,V=R.getAttributes(),G=A.defaultAttributeValues;for(let K in V){let X=V[K];if(X.location>=0){let j=F[K];if(j===void 0&&(K==="instanceMatrix"&&P.instanceMatrix&&(j=P.instanceMatrix),K==="instanceColor"&&P.instanceColor&&(j=P.instanceColor)),j!==void 0){let ge=j.normalized,xe=j.itemSize,Be=e.get(j);if(Be===void 0)continue;let Z=Be.buffer,fe=Be.type,_e=Be.bytesPerElement,Te=fe===s.INT||fe===s.UNSIGNED_INT||j.gpuType===aa;if(j.isInterleavedBufferAttribute){let pe=j.data,Ne=pe.isInterleavedBuffer===!0?pe.stride:pe.itemSize,mt=j.offset;if(pe.isInstancedInterleavedBuffer||pe.isInstancedBufferAttribute){for(let Ae=0;Ae<X.locationSize;Ae++)m(X.location+Ae,pe.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let Ae=0;Ae<X.locationSize;Ae++)f(X.location+Ae);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let Ae=0;Ae<X.locationSize;Ae++)E(X.location+Ae,xe/X.locationSize,fe,ge,Ne*_e,(mt+xe/X.locationSize*Ae)*_e,Te)}else{if(j.isInstancedBufferAttribute){for(let pe=0;pe<X.locationSize;pe++)m(X.location+pe,j.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let pe=0;pe<X.locationSize;pe++)f(X.location+pe);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let pe=0;pe<X.locationSize;pe++)E(X.location+pe,xe/X.locationSize,fe,ge,xe*_e,xe/X.locationSize*pe*_e,Te)}}else if(G!==void 0){let ge=G[K];if(ge!==void 0)switch(ge.length){case 2:s.vertexAttrib2fv(X.location,ge);break;case 3:s.vertexAttrib3fv(X.location,ge);break;case 4:s.vertexAttrib4fv(X.location,ge);break;default:s.vertexAttrib1fv(X.location,ge)}}}}y()}function b(){N();for(let P in n){let A=n[P];for(let R in A){let L=A[R];for(let F in L){let V=L[F];for(let G in V)h(V[G].object),delete V[G];delete L[F]}}delete n[P]}}function M(P){if(n[P.id]===void 0)return;let A=n[P.id];for(let R in A){let L=A[R];for(let F in L){let V=L[F];for(let G in V)h(V[G].object),delete V[G];delete L[F]}}delete n[P.id]}function x(P){for(let A in n){let R=n[A];for(let L in R){let F=R[L];if(F[P.id]===void 0)continue;let V=F[P.id];for(let G in V)h(V[G].object),delete V[G];delete F[P.id]}}}function T(P){for(let A in n){let R=n[A],L=P.isInstancedMesh===!0?P.id:0,F=R[L];if(F!==void 0){for(let V in F){let G=F[V];for(let K in G)h(G[K].object),delete G[K];delete F[V]}delete R[L],Object.keys(R).length===0&&delete n[A]}}}function N(){I(),a=!0,r!==i&&(r=i,c(r.object))}function I(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:N,resetDefaultState:I,dispose:b,releaseStatesOfGeometry:M,releaseStatesOfObject:T,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:f,disableUnusedAttributes:y}}function zm(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];t.update(u,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Gm(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(x){return!(x!==_n&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let T=x===vn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Zt&&x!==an&&!T&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Pe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Pe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Pe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),f=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),E=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),b=s.getParameter(s.MAX_SAMPLES),M=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:y,maxVaryings:E,maxFragmentUniforms:v,maxSamples:b,samples:M}}function Vm(s){let e=this,t=null,n=0,i=!1,r=!1,a=new mn,o=new Le,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||n!==0||i;return i=u,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,p){let g=d.clippingPlanes,_=d.clipIntersection,f=d.clipShadows,m=s.get(d);if(!i||g===null||g.length===0||r&&!f)r?h(null):c();else{let y=r?0:n,E=y*4,v=m.clippingState||null;l.value=v,v=h(g,u,E,p);for(let b=0;b!==E;++b)v[b]=t[b];m.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,p,g){let _=d!==null?d.length:0,f=null;if(_!==0){if(f=l.value,g!==!0||f===null){let m=p+_*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(f===null||f.length<m)&&(f=new Float32Array(m));for(let E=0,v=p;E!==_;++E,v+=4)a.copy(d[E]).applyMatrix4(y,o),a.normal.toArray(f,v),f[v+3]=a.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,f}}var Dh=256,Hm=3,Wm=20,Qh=256,eu=16,Xm=3,$m=new H,qm=new qe,qa=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Xa(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:o=$m}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(qm));let f=new Qi(n,i,h);return f.position.copy(o),f.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=g,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Dh,Va(e))}_fromTexture(e,t){e.mapping===$n||e.mapping===ri?this._setSize(e.image.length===0?Dh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=$a(e,!1,!1),n=Math.log2(e)-Hm;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=$a(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Ym(),this._integrationMaterial=Zm());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/eu);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-Xm)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Qh*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Jm());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Ym(){return ss("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Qh}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Zm(){return ss("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:eu}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Jm(){return ss("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Wm}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function jm(s){let e=new WeakMap,t=new WeakMap,n=null;function i(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===Ps||p===Ls)if(e.has(u)){let g=e.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let _=new Vs(g.height);return _.fromEquirectangularTexture(s,u),e.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,g=p===Ps||p===Ls,_=p===$n||p===ri;if(g||_){let f=t.get(u),m=f!==void 0?f.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new qa(s)),f=g?n.fromEquirectangular(u,f):n.fromCubemap(u,f),f.texture.pmremVersion=u.pmremVersion,t.set(u,f),f.texture;if(f!==void 0)return f.texture;{let y=u.image;return g&&y&&y.height>0||_&&y&&l(y)?(n===null&&(n=new qa(s)),f=g?n.fromEquirectangular(u):n.fromCubemap(u),f.texture.pmremVersion=u.pmremVersion,t.set(u,f),u.addEventListener("dispose",h),f.texture):null}}}return u}function o(u,p){return p===Ps?u.mapping=$n:p===Ls&&(u.mapping=ri),u}function l(u){let p=0,g=6;for(let _=0;_<g;_++)u[_]!==void 0&&p++;return p===g}function c(u){let p=u.target;p.removeEventListener("dispose",c);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function Km(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Cn("WebGLRenderer: "+n+" extension not supported."),i}}}function Qm(s,e,t,n){let i={},r=new WeakMap,a=new FinalizationRegistry(g=>delete i[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let f in g.attributes)e.remove(g.attributes[f]);g.removeEventListener("dispose",o),delete i[g.id],a.unregister(g);let _=r.get(g);_&&(e.remove(_),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,_){return i[_.id]!==void 0||(_.addEventListener("dispose",o),i[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function h(g){let _=g.attributes;for(let f in _)e.update(_[f],s.ARRAY_BUFFER)}function d(g){let _=g.index,f=g.attributes.position,m=0;if(f===void 0)return;let y=_!==null?_.count:f.count-1,E=f.count>=65535?ws:Ss,v=new E(Math.ceil(y/3)*6,1),b=v.array;if(_!==null){let x=_.array;m=_.version;for(let T=0,N=0;T<y;T+=3){let I=x[T+0],P=x[T+1],A=x[T+2];b[N++]=I,b[N++]=P,b[N++]=P,b[N++]=A,b[N++]=A,b[N++]=I}}else{m=f.version;for(let x=0,T=0;x<y;x+=3){let N=x+0,I=x+1,P=x+2;b[T++]=N,b[T++]=I,b[T++]=I,b[T++]=P,b[T++]=P,b[T++]=N}}v.version=m;let M=r.get(g);M&&e.remove(M),r.set(g,v)}function u(g){let _=r.get(g);if(_){let f=g.index;f!==null&&_.version<f.version&&d(g)}else d(g);return r.get(g)}function p(){for(let g in i){let _=i[g].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function eg(s,e,t){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){s.drawElements(n,u,r,d*a),t.update(u,n,1)}function c(d,u,p){p!==0&&(s.drawElementsInstanced(n,u,r,d*a,p),t.update(u,n,p))}function h(d,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,p);let _=0;for(let f=0;f<p;f++)_+=u[f];t.update(_,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function tg(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:Re("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function ng(s,e,t){let n=new WeakMap,i=new it;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let N=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",N)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],E=0;p===!0&&(E=1),g===!0&&(E=2),_===!0&&(E=3);let v=o.attributes.position.count*E,b=1;v>e.maxTextureSize&&(b=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let M=new Float32Array(v*b*4*d),x=new _s(M,v,b,d);x.type=an,x.needsUpdate=!0;let T=E*4;for(let I=0;I<d;I++){let P=f[I],A=m[I],R=y[I],L=v*b*4*I;for(let F=0;F<P.count;F++){let V=F*T;p===!0&&(i.fromBufferAttribute(P,F),M[L+V+0]=i.x,M[L+V+1]=i.y,M[L+V+2]=i.z,M[L+V+3]=0),g===!0&&(i.fromBufferAttribute(A,F),M[L+V+4]=i.x,M[L+V+5]=i.y,M[L+V+6]=i.z,M[L+V+7]=0),_===!0&&(i.fromBufferAttribute(R,F),M[L+V+8]=i.x,M[L+V+9]=i.y,M[L+V+10]=i.z,M[L+V+11]=R.itemSize===4?i.w:1)}}u={count:d,texture:x,size:new ze(v,b)},n.set(o,u),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function ig(s,e,t,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var sg={[Zo]:"LINEAR_TONE_MAPPING",[Jo]:"REINHARD_TONE_MAPPING",[jo]:"CINEON_TONE_MAPPING",[Ko]:"ACES_FILMIC_TONE_MAPPING",[el]:"AGX_TONE_MAPPING",[tl]:"NEUTRAL_TONE_MAPPING",[Qo]:"CUSTOM_TONE_MAPPING"};function rg(s,e,t,n,i,r){let a=new Xt(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Nn;h.setAttribute("position",new nn([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new nn([0,2,0,0,2,0],2));let d=new Wr({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new $t(h,d),p=new ia(-1,1,1,-1,0,1),g=null,_=null,f=!1,m,y=null,E=[],v=!1,b=performance.now();this.setSize=function(M,x){a.setSize(M,x),o!==null&&o.setSize(M,x),l!==null&&l.setSize(M,x);for(let T=0;T<E.length;T++){let N=E[T];N.setSize&&N.setSize(M,x)}},this.setEffects=function(M){E=M,v=E.length>0&&E[0].isRenderPass===!0;let x=a.width,T=a.height;E.length>0&&o===null&&(o=new Xt(x,T,{type:vn,depthBuffer:!1,stencilBuffer:!1}),l=new Xt(x,T,{type:vn,depthBuffer:!1,stencilBuffer:!1}));let N=i===!0&&E.some(I=>I.needsDepthTexture===!0);N!==(a.depthTexture!==null)&&(N===!0&&c===null&&(c=new Xn(x,T),r===!0&&(c.format=Un,c.type=Ai)),a.dispose(),a.depthTexture=N?c:null,a.resolveDepthBuffer=N,a.storeMultisampledDepthBuffer=N);for(let I=0;I<E.length;I++){let P=E[I];P.setSize&&P.setSize(x,T),N&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(M,x){if(f||M.toneMapping===rn&&E.length===0)return!1;if(y=x,x!==null){let T=x.width,N=x.height;(a.width!==T||a.height!==N)&&this.setSize(T,N)}return v===!1&&M.setRenderTarget(a),m=M.toneMapping,M.toneMapping=rn,!0},this.hasRenderPass=function(){return v},this.end=function(M){M.toneMapping=m,f=!0;let x=performance.now(),T=(x-b)/1e3;b=x;let N=a,I=o;for(let P=0;P<E.length;P++){let A=E[P];A.enabled!==!1&&(A.render(M,I,N,T),A.needsSwap!==!1&&(N=I,I=I===o?l:o))}if(g!==M.outputColorSpace||_!==M.toneMapping){g=M.outputColorSpace,_=M.toneMapping,d.defines={},He.getTransfer(g)===Je&&(d.defines.SRGB_TRANSFER="");let P=sg[_];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=N.texture,M.setRenderTarget(y),M.render(u,p),y=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var tu=new Bt,nu=new Xn(1,1),iu=new As(1),su=new _s,ru=new Gr,au=new Ts,Nh=[],Uh=[],Fh=new Float32Array(16),Oh=new Float32Array(9),kh=new Float32Array(4);function rs(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Nh[i];if(r===void 0&&(r=new Float32Array(i),Nh[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function yt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function bt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Za(s,e){let t=Uh[e];t===void 0&&(t=new Int32Array(e),Uh[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function ag(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function og(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;s.uniform2fv(this.addr,e),bt(t,e)}}function lg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(yt(t,e))return;s.uniform3fv(this.addr,e),bt(t,e)}}function cg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;s.uniform4fv(this.addr,e),bt(t,e)}}function hg(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(yt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),bt(t,e)}else{if(yt(t,n))return;kh.set(n),s.uniformMatrix2fv(this.addr,!1,kh),bt(t,n)}}function ug(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(yt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),bt(t,e)}else{if(yt(t,n))return;Oh.set(n),s.uniformMatrix3fv(this.addr,!1,Oh),bt(t,n)}}function dg(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(yt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),bt(t,e)}else{if(yt(t,n))return;Fh.set(n),s.uniformMatrix4fv(this.addr,!1,Fh),bt(t,n)}}function fg(s,e){let t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function pg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;s.uniform2iv(this.addr,e),bt(t,e)}}function mg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yt(t,e))return;s.uniform3iv(this.addr,e),bt(t,e)}}function gg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;s.uniform4iv(this.addr,e),bt(t,e)}}function xg(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function vg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;s.uniform2uiv(this.addr,e),bt(t,e)}}function _g(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yt(t,e))return;s.uniform3uiv(this.addr,e),bt(t,e)}}function yg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;s.uniform4uiv(this.addr,e),bt(t,e)}}function Ja(s){return s.version===0&&(s.compareFunction=pl,s.needsUpdate=!0),s}function bg(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Ja(nu):r=tu,t.setTexture2D(e||r,i)}function Mg(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||ru,i)}function Sg(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Ja(iu):r=au,t.setTextureCube(e||r,i)}function wg(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||su,i)}function Tg(s){switch(s){case 5126:return ag;case 35664:return og;case 35665:return lg;case 35666:return cg;case 35674:return hg;case 35675:return ug;case 35676:return dg;case 5124:case 35670:return fg;case 35667:case 35671:return pg;case 35668:case 35672:return mg;case 35669:case 35673:return gg;case 5125:return xg;case 36294:return vg;case 36295:return _g;case 36296:return yg;case 35678:case 36198:case 36298:case 36306:case 35682:return bg;case 35679:case 36299:case 36307:return Mg;case 35680:case 36300:case 36308:case 36293:return Sg;case 36289:case 36303:case 36311:case 36292:return wg}}function Ag(s,e){s.uniform1fv(this.addr,e)}function Eg(s,e){let t=rs(e,this.size,2);s.uniform2fv(this.addr,t)}function Cg(s,e){let t=rs(e,this.size,3);s.uniform3fv(this.addr,t)}function Rg(s,e){let t=rs(e,this.size,4);s.uniform4fv(this.addr,t)}function Ig(s,e){let t=rs(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Pg(s,e){let t=rs(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Lg(s,e){let t=rs(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Dg(s,e){s.uniform1iv(this.addr,e)}function Ng(s,e){s.uniform2iv(this.addr,e)}function Ug(s,e){s.uniform3iv(this.addr,e)}function Fg(s,e){s.uniform4iv(this.addr,e)}function Og(s,e){s.uniform1uiv(this.addr,e)}function kg(s,e){s.uniform2uiv(this.addr,e)}function Bg(s,e){s.uniform3uiv(this.addr,e)}function zg(s,e){s.uniform4uiv(this.addr,e)}function Gg(s,e,t){let n=this.cache,i=e.length,r=Za(t,i);yt(n,r)||(s.uniform1iv(this.addr,r),bt(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Ja(nu):a=tu;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,r[o])}function Vg(s,e,t){let n=this.cache,i=e.length,r=Za(t,i);yt(n,r)||(s.uniform1iv(this.addr,r),bt(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||ru,r[a])}function Hg(s,e,t){let n=this.cache,i=e.length,r=Za(t,i);yt(n,r)||(s.uniform1iv(this.addr,r),bt(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Ja(iu):a=au;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,r[o])}function Wg(s,e,t){let n=this.cache,i=e.length,r=Za(t,i);yt(n,r)||(s.uniform1iv(this.addr,r),bt(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||su,r[a])}function Xg(s){switch(s){case 5126:return Ag;case 35664:return Eg;case 35665:return Cg;case 35666:return Rg;case 35674:return Ig;case 35675:return Pg;case 35676:return Lg;case 5124:case 35670:return Dg;case 35667:case 35671:return Ng;case 35668:case 35672:return Ug;case 35669:case 35673:return Fg;case 5125:return Og;case 36294:return kg;case 36295:return Bg;case 36296:return zg;case 35678:case 36198:case 36298:case 36306:case 35682:return Gg;case 35679:case 36299:case 36307:return Vg;case 35680:case 36300:case 36308:case 36293:return Hg;case 36289:case 36303:case 36311:case 36292:return Wg}}var Tl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Tg(t.type)}},Al=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Xg(t.type)}},El=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},Ml=/(\w+)(\])?(\[|\.)?/g;function Bh(s,e){s.seq.push(e),s.map[e.id]=e}function $g(s,e,t){let n=s.name,i=n.length;for(Ml.lastIndex=0;;){let r=Ml.exec(n),a=Ml.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Bh(t,c===void 0?new Tl(o,s,e):new Al(o,s,e));break}else{let d=t.map[o];d===void 0&&(d=new El(o),Bh(t,d)),t=d}}}var is=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);$g(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function zh(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var qg=37297,Yg=0;function Zg(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Gh=new Le;function Jg(s){He._getMatrix(Gh,He.workingColorSpace,s);let e=`mat3( ${Gh.elements.map(t=>t.toFixed(4))} )`;switch(He.getTransfer(s)){case gs:return[e,"LinearTransferOETF"];case Je:return[e,"sRGBTransferOETF"];default:return Pe("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Vh(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Zg(s.getShaderSource(e),o)}else return r}function jg(s,e){let t=Jg(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Kg={[Zo]:"Linear",[Jo]:"Reinhard",[jo]:"Cineon",[Ko]:"ACESFilmic",[el]:"AgX",[tl]:"Neutral",[Qo]:"Custom"};function Qg(s,e){let t=Kg[e];return t===void 0?(Pe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Wa=new H;function e0(){He.getLuminanceCoefficients(Wa);let s=Wa.x.toFixed(4),e=Wa.y.toFixed(4),t=Wa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function t0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gs).join(`
`)}function n0(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function i0(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Gs(s){return s!==""}function Hh(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Wh(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var s0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cl(s){return s.replace(s0,r0)}function r0(s,e){let t=Oe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Cl(t)}var a0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xh(s){return s.replace(a0,o0)}function o0(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function $h(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var l0={[Is]:"SHADOWMAP_TYPE_PCF",[es]:"SHADOWMAP_TYPE_VSM"};function c0(s){return l0[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var h0={[ri]:"ENVMAP_MODE_REFRACTION"};function u0(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":h0[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var d0={[Yo]:"ENVMAP_BLENDING_MULTIPLY",[hh]:"ENVMAP_BLENDING_MIX",[uh]:"ENVMAP_BLENDING_ADD"};function f0(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":d0[s.combine]||"ENVMAP_BLENDING_NONE"}function p0(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=c0(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=u0(t),d=f0(t),u=t0(t),p=n0(r),g=i.createProgram(),_,f,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Gs).join(`
`),_.length>0&&(_+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Gs).join(`
`),f.length>0&&(f+=`
`)):(_=[$h(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gs).join(`
`),f=[$h(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==rn?"#define TONE_MAPPING":"",t.toneMapping!==rn?Oe.tonemapping_pars_fragment:"",t.toneMapping!==rn?Qg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Oe.colorspace_pars_fragment,jg("linearToOutputTexel",t.outputColorSpace),e0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Gs).join(`
`)),a=Cl(a),a=Hh(a,t),a=Wh(a,t),o=Cl(o),o=Hh(o,t),o=Wh(o,t),a=Xh(a),o=Xh(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,f=["#define varying in",t.glslVersion===ml?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ml?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let y=m+_+a,E=m+f+o,v=zh(i,i.VERTEX_SHADER,y),b=zh(i,i.FRAGMENT_SHADER,E);i.attachShader(g,v),i.attachShader(g,b),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function M(I){if(s.debug.checkShaderErrors){let P=i.getProgramInfoLog(g)||"",A=i.getShaderInfoLog(v)||"",R=i.getShaderInfoLog(b)||"",L=P.trim(),F=A.trim(),V=R.trim(),G=!0,K=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,v,b);else{let X=Vh(i,v,"vertex"),j=Vh(i,b,"fragment");Re("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+L+`
`+X+`
`+j)}else L!==""?Pe("WebGLProgram: Program Info Log:",L):(F===""||V==="")&&(K=!1);K&&(I.diagnostics={runnable:G,programLog:L,vertexShader:{log:F,prefix:_},fragmentShader:{log:V,prefix:f}})}i.deleteShader(v),i.deleteShader(b),x=new is(i,g),T=i0(i,g)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let T;this.getAttributes=function(){return T===void 0&&M(this),T};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=i.getProgramParameter(g,qg)),N},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Yg++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=b,this}var m0=0,Rl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Il(e),t.set(e,n)),n}},Il=class{constructor(e){this.id=m0++,this.code=e,this.usedTimes=0}};function g0(s){return s===ai||s===Os||s===ks}function x0(s,e,t,n,i,r){let a=new ys,o=new Rl,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,T,N,I,P,A){let R=I.fog,L=P.geometry,F=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?I.environment:null,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,G=e.get(x.envMap||F,V),K=u[x.type],X=n.precision;x.precision!==null&&(X=n.getMaxPrecision(x.precision),X!==x.precision&&Pe("WebGLProgram.getParameters:",x.precision,"not supported, using",X,"instead."));let j=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,ge=j!==void 0?j.length:0,xe=0;L.morphAttributes.position!==void 0&&(xe=1),L.morphAttributes.normal!==void 0&&(xe=2),L.morphAttributes.color!==void 0&&(xe=3);let Be,Z,fe,_e;if(K){let ue=On[K];Be=ue.vertexShader,Z=ue.fragmentShader}else{Be=x.vertexShader,Z=x.fragmentShader;let ue=o.getVertexShaderStage(x),Fe=o.getFragmentShaderStage(x);o.update(x,ue,Fe),fe=ue.id,_e=Fe.id}let Te=s.getRenderTarget(),pe=s.state.buffers.depth.getReversed(),Ne=P.isInstancedMesh===!0,mt=P.isBatchedMesh===!0,Ae=!!x.map,je=!!x.matcap,st=!!G,Ge=st&&G.isPMREMTexture===!0,At=!!x.aoMap,ct=!!x.lightMap,Jt=!!x.bumpMap&&x.wireframe===!1,rt=!!x.normalMap,on=!!x.displacementMap,Et=!!x.emissiveMap,zt=!!x.metalnessMap,jt=!!x.roughnessMap,Kt=x.anisotropy>0,O=x.clearcoat>0,Qt=x.diffuseRoughness>0,at=x.dispersion>0,ot=x.retroreflectivity>0,re=x.iridescence>0,vt=x.sheen>0,Ee=x.transmission>0,De=Kt&&!!x.anisotropyMap,C=O&&!!x.clearcoatMap,S=O&&!!x.clearcoatNormalMap,k=O&&!!x.clearcoatRoughnessMap,Q=Qt&&!!x.diffuseRoughnessMap,J=re&&!!x.iridescenceMap,ie=re&&!!x.iridescenceThicknessMap,ae=vt&&!!x.sheenColorMap,q=vt&&!!x.sheenRoughnessMap,Y=!!x.specularMap,se=!!x.specularColorMap,ve=!!x.specularIntensityMap,D=Ee&&!!x.transmissionMap,$=Ee&&!!x.thicknessMap,ee=!!x.gradientMap,ne=!!x.alphaMap,ce=x.alphaTest>0,he=!!x.alphaHash,Ce=!!x.extensions,te=rn;x.toneMapped&&(Te===null||Te.isXRRenderTarget===!0)&&(te=s.toneMapping);let Ue=Ge?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Se={shaderID:K,shaderType:x.type,shaderName:x.name,vertexShader:Be,fragmentShader:Z,defines:x.defines,customVertexShaderID:fe,customFragmentShaderID:_e,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:X,batching:mt,batchingColor:mt&&P._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&P.instanceColor!==null,instancingMorph:Ne&&P.morphTexture!==null,outputColorSpace:Te===null?s.outputColorSpace:Te.isXRRenderTarget===!0?Te.texture.colorSpace:He.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ae,matcap:je,envMap:st,envMapMode:st&&G.mapping,envMapPMREM:Ge,envMapMaxLod:Ge?Ue.length-1:null,envMapSize:Ge?Ue[0].width:null,aoMap:At,lightMap:ct,bumpMap:Jt,normalMap:rt,displacementMap:on,emissiveMap:Et,normalMapObjectSpace:rt&&x.normalMapType===ph,normalMapTangentSpace:rt&&x.normalMapType===ul,packedNormalMap:rt&&x.normalMapType===ul&&g0(x.normalMap.format),metalnessMap:zt,roughnessMap:jt,anisotropy:Kt,anisotropyMap:De,clearcoat:O,clearcoatMap:C,clearcoatNormalMap:S,clearcoatRoughnessMap:k,diffuseRoughness:Qt,diffuseRoughnessMap:Q,dispersion:at,retroreflection:ot,iridescence:re,iridescenceMap:J,iridescenceThicknessMap:ie,sheen:vt,sheenColorMap:ae,sheenRoughnessMap:q,specularMap:Y,specularColorMap:se,specularIntensityMap:ve,transmission:Ee,transmissionMap:D,thicknessMap:$,gradientMap:ee,opaque:x.transparent===!1&&x.blending===ts&&x.alphaToCoverage===!1,alphaMap:ne,alphaTest:ce,alphaHash:he,combine:x.combine,mapUv:Ae&&p(x.map.channel),aoMapUv:At&&p(x.aoMap.channel),lightMapUv:ct&&p(x.lightMap.channel),bumpMapUv:Jt&&p(x.bumpMap.channel),normalMapUv:rt&&p(x.normalMap.channel),displacementMapUv:on&&p(x.displacementMap.channel),emissiveMapUv:Et&&p(x.emissiveMap.channel),metalnessMapUv:zt&&p(x.metalnessMap.channel),roughnessMapUv:jt&&p(x.roughnessMap.channel),anisotropyMapUv:De&&p(x.anisotropyMap.channel),clearcoatMapUv:C&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:S&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Q&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:J&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:ae&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:q&&p(x.sheenRoughnessMap.channel),specularMapUv:Y&&p(x.specularMap.channel),specularColorMapUv:se&&p(x.specularColorMap.channel),specularIntensityMapUv:ve&&p(x.specularIntensityMap.channel),transmissionMapUv:D&&p(x.transmissionMap.channel),thicknessMapUv:$&&p(x.thicknessMap.channel),alphaMapUv:ne&&p(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(rt||Kt),vertexNormals:!!L.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!L.attributes.uv&&(Ae||ne),fog:!!R,useFog:x.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||L.attributes.normal===void 0&&rt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:pe,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:ge,morphTextureStride:xe,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:A.filter(ue=>ue.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&N.length>0,shadowMapType:s.shadowMap.type,toneMapping:te,decodeVideoTexture:Ae&&x.map.isVideoTexture===!0&&He.getTransfer(x.map.colorSpace)===Je,decodeVideoTextureEmissive:Et&&x.emissiveMap.isVideoTexture===!0&&He.getTransfer(x.emissiveMap.colorSpace)===Je,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Yt,flipSided:x.side===Ft,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ce&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ce&&x.extensions.multiDraw===!0||mt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Se.vertexUv1s=l.has(1),Se.vertexUv2s=l.has(2),Se.vertexUv3s=l.has(3),l.clear(),Se}function _(x){let T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(let N in x.defines)T.push(N),T.push(x.defines[N]);return x.isRawShaderMaterial===!1&&(f(T,x),m(T,x)),T.push(x.customProgramCacheKey),T.join()}function f(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapPMREM),x.push(T.envMapMaxLod),x.push(T.envMapSize),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.diffuseRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.numSunLights),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numSunLightShadows),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbeGrids),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function m(x,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let T=u[x.type],N;if(T){let I=On[T];N=Eh.clone(I.uniforms)}else N=x.uniforms;return N}function E(x,T){let N=h.get(T);return N!==void 0?++N.usedTimes:(N=new p0(s,T,x,i),c.push(N),h.set(T,N)),N}function v(x){if(--x.usedTimes===0){let T=c.indexOf(x);c[T]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function b(x){o.remove(x)}function M(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:y,acquireProgram:E,releaseProgram:v,releaseShaderCache:b,programs:c,dispose:M}}function v0(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function _0(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function qh(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Yh(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,g,_,f,m){let y=s[e];return y===void 0?(y={id:u.id,object:u,geometry:p,material:g,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:f,group:m},s[e]=y):(y.id=u.id,y.object=u,y.geometry=p,y.material=g,y.materialVariant=a(u),y.groupOrder=_,y.renderOrder=u.renderOrder,y.z=f,y.group=m),e++,y}function l(u,p,g,_,f,m,y){y.reversedDepth===!0&&(f=-f);let E=o(u,p,g,_,f,m);g.transmission>0?n.push(E):g.transparent===!0?i.push(E):t.push(E)}function c(u,p,g,_,f,m){let y=o(u,p,g,_,f,m);g.transmission>0?n.unshift(y):g.transparent===!0?i.unshift(y):t.unshift(y)}function h(u,p){t.length>1&&t.sort(u||_0),n.length>1&&n.sort(p||qh),i.length>1&&i.sort(p||qh)}function d(){for(let u=e,p=s.length;u<p;u++){let g=s[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:d,sort:h}}function y0(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new Yh,s.set(n,[a])):i>=r.length?(a=new Yh,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function b0(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new H,color:new qe};break;case"SpotLight":t={position:new H,direction:new H,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new H,halfWidth:new H,halfHeight:new H};break}return s[e.id]=t,t}}}function M0(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var S0=0;function w0(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function T0(s){let e=new b0,t=M0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new H,r=new ut,a=new ut;function o(c){let h=0,d=0,u=0,p=0,g=0,_=0,f=0,m=0,y=0,E=0,v=0,b=0,M=0,x=0,T=0,N=0;c.sort(w0);for(let P=0,A=c.length;P<A;P++){let R=c[P],L=R.color,F=R.intensity,V=R.distance,G=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===ai?G=R.shadow.map.texture:G=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=L.r*F,d+=L.g*F,u+=L.b*F;else if(R.isSunLight){let K=e.get(R);if(K.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let X=R.shadow,j=t.get(R);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[g]=j,n.sunShadowMap[g]=G;let ge=X.getViewportCount();for(let xe=0;xe<ge;xe++)n.sunShadowMatrix[_+xe]=X.getMatrix(xe),n.sunShadowCascade[_+xe]=X._cascadeData[xe];_+=ge,g++}n.sun[p]=K,p++}else if(R.isDirectionalLight){let K=e.get(R);if(K.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let X=R.shadow,j=t.get(R);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,n.directionalShadow[f]=j,n.directionalShadowMap[f]=G,n.directionalShadowMatrix[f]=R.shadow.matrix,b++}n.directional[f]=K,f++}else if(R.isSpotLight){let K=e.get(R);K.position.setFromMatrixPosition(R.matrixWorld),K.color.copy(L).multiplyScalar(F),K.distance=V,K.coneCos=Math.cos(R.angle),K.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),K.decay=R.decay,n.spot[y]=K;let X=R.shadow;if(R.map&&(n.spotLightMap[T]=R.map,T++,X.updateMatrices(R),R.castShadow&&N++),n.spotLightMatrix[y]=X.matrix,R.castShadow){let j=t.get(R);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,n.spotShadow[y]=j,n.spotShadowMap[y]=G,x++}y++}else if(R.isRectAreaLight){let K=e.get(R);K.color.copy(L).multiplyScalar(F),K.halfWidth.set(R.width*.5,0,0),K.halfHeight.set(0,R.height*.5,0),n.rectArea[E]=K,E++}else if(R.isPointLight){let K=e.get(R);if(K.color.copy(R.color).multiplyScalar(R.intensity),K.distance=R.distance,K.decay=R.decay,R.castShadow){let X=R.shadow,j=t.get(R);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,j.shadowCameraNear=X.camera.near,j.shadowCameraFar=X.camera.far,n.pointShadow[m]=j,n.pointShadowMap[m]=G,n.pointShadowMatrix[m]=R.shadow.matrix,M++}n.point[m]=K,m++}else if(R.isHemisphereLight){let K=e.get(R);K.skyColor.copy(R.color).multiplyScalar(F),K.groundColor.copy(R.groundColor).multiplyScalar(F),n.hemi[v]=K,v++}}E>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=de.LTC_FLOAT_1,n.rectAreaLTC2=de.LTC_FLOAT_2):(n.rectAreaLTC1=de.LTC_HALF_1,n.rectAreaLTC2=de.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let I=n.hash;(I.sunLength!==p||I.directionalLength!==f||I.pointLength!==m||I.spotLength!==y||I.rectAreaLength!==E||I.hemiLength!==v||I.numSunShadows!==g||I.numDirectionalShadows!==b||I.numPointShadows!==M||I.numSpotShadows!==x||I.numSpotMaps!==T)&&(n.sun.length=p,n.directional.length=f,n.spot.length=y,n.rectArea.length=E,n.point.length=m,n.hemi.length=v,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+T-N,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=N,I.sunLength=p,I.directionalLength=f,I.pointLength=m,I.spotLength=y,I.rectAreaLength=E,I.hemiLength=v,I.numSunShadows=g,I.numDirectionalShadows=b,I.numPointShadows=M,I.numSpotShadows=x,I.numSpotMaps=T,n.version=S0++)}function l(c,h){let d=0,u=0,p=0,g=0,_=0,f=0,m=h.matrixWorldInverse;for(let y=0,E=c.length;y<E;y++){let v=c[y];if(v.isSunLight){let b=n.sun[d];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(m),d++}else if(v.isDirectionalLight){let b=n.directional[u];b.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(m),u++}else if(v.isSpotLight){let b=n.spot[g];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(m),g++}else if(v.isRectAreaLight){let b=n.rectArea[_];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),_++}else if(v.isPointLight){let b=n.point[p];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(m),p++}else if(v.isHemisphereLight){let b=n.hemi[f];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(m),f++}}}return{setup:o,setupView:l,state:n}}function Zh(s){let e=new T0(s),t=[],n=[],i=[];function r(d){h.camera=d,t.length=0,n.length=0,i.length=0}function a(d){d.isLightProbeGrid?i.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),i.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function A0(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new Zh(s),e.set(i,[o])):r>=a.length?(o=new Zh(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var E0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,C0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,R0=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],I0=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Jh=new ut,zs=new H,Sl=new H;function P0(s,e,t){let n=new bi,i=new ze,r=new ze,a=new it,o=new Xr,l=new $r,c={},h=t.maxTextureSize,d={[si]:Ft,[Ft]:si,[Yt]:Yt},u=new sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ze},radius:{value:4}},vertexShader:E0,fragmentShader:C0}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new Nn;g.setAttribute("position",new Ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new $t(g,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Is;let m=this.type;this.render=function(M,x,T){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||M.length===0)return;this.type===Xc&&(Pe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Is);let N=s.getRenderTarget(),I=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),A=s.state;A.setBlending(Si),A.buffers.depth.getReversed()===!0?A.buffers.color.setClear(0,0,0,0):A.buffers.color.setClear(1,1,1,1),A.buffers.depth.setTest(!0),A.setScissorTest(!1);let R=m!==this.type;R&&x.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(F=>F.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,F=M.length;L<F;L++){let V=M[L],G=V.shadow;if(G===void 0){Pe("WebGLShadowMap:",V,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);let K=G.getFrameExtents();i.multiply(K),r.copy(G.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/K.x),i.x=r.x*K.x,G.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/K.y),i.y=r.y*K.y,G.mapSize.y=r.y));let X=s.state.buffers.depth.getReversed();if(G.camera._reversedDepth=X,G.map===null||R===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===es){if(V.isPointLight){Pe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Xt(i.x,i.y,{format:ai,type:vn,minFilter:Tt,magFilter:Tt,generateMipmaps:!1}),G.map.texture.name=V.name+".shadowMap",G.map.depthTexture=new Xn(i.x,i.y,an),G.map.depthTexture.name=V.name+".shadowMapDepth",G.map.depthTexture.format=Rn,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=lt,G.map.depthTexture.magFilter=lt}else V.isPointLight?(G.map=new Vs(i.x),G.map.depthTexture=new As(i.x,xn)):(G.map=new Xt(i.x,i.y),G.map.depthTexture=new Xn(i.x,i.y,xn)),G.map.depthTexture.name=V.name+".shadowMap",G.map.depthTexture.format=Rn,this.type===Is?(G.map.depthTexture.compareFunction=X?fl:dl,G.map.depthTexture.minFilter=Tt,G.map.depthTexture.magFilter=Tt):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=lt,G.map.depthTexture.magFilter=lt);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==i.x||G.map.height!==i.y)&&G.map.setSize(i.x,i.y);let j=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();V.isPointLight!==!0&&G.updateMatrices(V,T);let ge=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:T.layers;for(let xe=0;xe<j;xe++){let Be=G.getCamera(xe);if(V.isPointLight){let Z=G.camera,fe=G.matrix,_e=V.distance||Z.far;_e!==Z.far&&(Z.far=_e,Z.updateProjectionMatrix()),zs.setFromMatrixPosition(V.matrixWorld),Z.position.copy(zs),Sl.copy(Z.position),Sl.add(R0[xe]),Z.up.copy(I0[xe]),Z.lookAt(Sl),Z.updateMatrixWorld(),fe.makeTranslation(-zs.x,-zs.y,-zs.z),Jh.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Jh,Z.coordinateSystem,Z.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)s.setRenderTarget(G.map,xe),s.clear();else{xe===0&&(s.setRenderTarget(G.map),s.clear());let Z=G.getViewport(xe);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),A.viewport(a)}n=G.getFrustum(xe),v(x,T,Be,V,ge,this.type)}G.isPointLightShadow!==!0&&this.type===es&&y(G,T),G.needsUpdate=!1}m=this.type,f.needsUpdate=!1,s.setRenderTarget(N,I,P)};function y(M,x){let T=e.update(_);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null?M.mapPass=new Xt(i.x,i.y,{format:ai,type:vn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(x,null,T,u,_,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(x,null,T,p,_,null)}function E(M,x,T,N){let I=null,P=T.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(P!==void 0)I=P;else if(I=T.isPointLight===!0?l:o,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let A=I.uuid,R=x.uuid,L=c[A];L===void 0&&(L={},c[A]=L);let F=L[R];F===void 0&&(F=I.clone(),L[R]=F,x.addEventListener("dispose",b)),I=F}if(I.visible=x.visible,I.wireframe=x.wireframe,N===es?I.side=x.shadowSide!==null?x.shadowSide:x.side:I.side=x.shadowSide!==null?x.shadowSide:d[x.side],I.alphaMap=x.alphaMap,I.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,I.map=x.map,I.clipShadows=x.clipShadows,I.clippingPlanes=x.clippingPlanes,I.clipIntersection=x.clipIntersection,I.displacementMap=x.displacementMap,I.displacementScale=x.displacementScale,I.displacementBias=x.displacementBias,I.wireframeLinewidth=x.wireframeLinewidth,I.linewidth=x.linewidth,T.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let A=s.properties.get(I);A.light=T}return I}function v(M,x,T,N,I,P){if(M.visible===!1)return;if(M.layers.test(I)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&P===es)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,M.matrixWorld);let L=e.update(M),F=M.material;if(Array.isArray(F)){let V=L.groups;for(let G=0,K=V.length;G<K;G++){let X=V[G],j=F[X.materialIndex];if(j&&j.visible){let ge=E(M,j,N,P);M.onBeforeShadow(s,M,x,T,L,ge,X),s.renderBufferDirect(T,null,L,ge,M,X),M.onAfterShadow(s,M,x,T,L,ge,X)}}}else if(F.visible){let V=E(M,F,N,P);M.onBeforeShadow(s,M,x,T,L,V,null),s.renderBufferDirect(T,null,L,V,M,null),M.onAfterShadow(s,M,x,T,L,V,null)}}let R=M.children;for(let L=0,F=R.length;L<F;L++)v(R[L],x,T,N,I,P)}function b(M){M.target.removeEventListener("dispose",b);for(let T in c){let N=c[T],I=M.target.uuid;I in N&&(N[I].dispose(),delete N[I])}}}function L0(s,e){function t(){let D=!1,$=new it,ee=null,ne=new it(0,0,0,0);return{setMask:function(ce){ee!==ce&&!D&&(s.colorMask(ce,ce,ce,ce),ee=ce)},setLocked:function(ce){D=ce},setClear:function(ce,he,Ce,te,Ue){Ue===!0&&(ce*=te,he*=te,Ce*=te),$.set(ce,he,Ce,te),ne.equals($)===!1&&(s.clearColor(ce,he,Ce,te),ne.copy($))},reset:function(){D=!1,ee=null,ne.set(-1,0,0,0)}}}function n(){let D=!1,$=!1,ee=null,ne=null,ce=null;return{setReversed:function(he){if($!==he){let Ce=e.get("EXT_clip_control");he?Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT):Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT),$=he;let te=ce;ce=null,this.setClear(te)}},getReversed:function(){return $},setTest:function(he){he?pe(s.DEPTH_TEST):Ne(s.DEPTH_TEST)},setMask:function(he){ee!==he&&!D&&(s.depthMask(he),ee=he)},setFunc:function(he){if($&&(he=Th[he]),ne!==he){switch(he){case Cr:s.depthFunc(s.NEVER);break;case Rr:s.depthFunc(s.ALWAYS);break;case Ir:s.depthFunc(s.LESS);break;case $i:s.depthFunc(s.LEQUAL);break;case Pr:s.depthFunc(s.EQUAL);break;case Lr:s.depthFunc(s.GEQUAL);break;case Dr:s.depthFunc(s.GREATER);break;case Nr:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ne=he}},setLocked:function(he){D=he},setClear:function(he){ce!==he&&(ce=he,$&&(he=1-he),s.clearDepth(he))},reset:function(){D=!1,ee=null,ne=null,ce=null,$=!1}}}function i(){let D=!1,$=null,ee=null,ne=null,ce=null,he=null,Ce=null,te=null,Ue=null;return{setTest:function(Se){D||(Se?pe(s.STENCIL_TEST):Ne(s.STENCIL_TEST))},setMask:function(Se){$!==Se&&!D&&(s.stencilMask(Se),$=Se)},setFunc:function(Se,ue,Fe){(ee!==Se||ne!==ue||ce!==Fe)&&(s.stencilFunc(Se,ue,Fe),ee=Se,ne=ue,ce=Fe)},setOp:function(Se,ue,Fe){(he!==Se||Ce!==ue||te!==Fe)&&(s.stencilOp(Se,ue,Fe),he=Se,Ce=ue,te=Fe)},setLocked:function(Se){D=Se},setClear:function(Se){Ue!==Se&&(s.clearStencil(Se),Ue=Se)},reset:function(){D=!1,$=null,ee=null,ne=null,ce=null,he=null,Ce=null,te=null,Ue=null}}}let r=new t,a=new n,o=new i,l={},c=new WeakMap,h={},d={},u={},p=new WeakMap,g=[],_=null,f=!1,m=null,y=null,E=null,v=null,b=null,M=null,x=null,T=new qe(0,0,0),N=0,I=!1,P=null,A=null,R=null,L=null,F=null,V=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,K=0,X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(X)[1]),G=K>=1):X.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),G=K>=2);let j=null,ge={},xe=s.getParameter(s.SCISSOR_BOX),Be=s.getParameter(s.VIEWPORT),Z=new it().fromArray(xe),fe=new it().fromArray(Be);function _e(D,$,ee,ne){let ce=new Uint8Array(4),he=s.createTexture();s.bindTexture(D,he),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ce=0;Ce<ee;Ce++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D($,0,s.RGBA,1,1,ne,0,s.RGBA,s.UNSIGNED_BYTE,ce):s.texImage2D($+Ce,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ce);return he}let Te={};Te[s.TEXTURE_2D]=_e(s.TEXTURE_2D,s.TEXTURE_2D,1),Te[s.TEXTURE_CUBE_MAP]=_e(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Te[s.TEXTURE_2D_ARRAY]=_e(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Te[s.TEXTURE_3D]=_e(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pe(s.DEPTH_TEST),a.setFunc($i),rt(!1),on(Vo),pe(s.CULL_FACE),ct(Si);function pe(D){h[D]!==!0&&(s.enable(D),h[D]=!0)}function Ne(D){h[D]!==!1&&(s.disable(D),h[D]=!1)}function mt(D,$){return D===s.FRAMEBUFFER?u[s.DRAW_FRAMEBUFFER]===$&&u[s.READ_FRAMEBUFFER]===$?!1:(s.bindFramebuffer(s.FRAMEBUFFER,$),u[s.DRAW_FRAMEBUFFER]=$,u[s.READ_FRAMEBUFFER]=$,!0):u[D]===$?!1:(s.bindFramebuffer(D,$),u[D]=$,!0)}function Ae(D){return D===s.FRAMEBUFFER&&(D=s.DRAW_FRAMEBUFFER),u[D]||null}function je(D,$){let ee=g,ne=!1;if(D){ee=p.get($),ee===void 0&&(ee=[],p.set($,ee));let ce=D.textures;if(ee.length!==ce.length||ee[0]!==s.COLOR_ATTACHMENT0){for(let he=0,Ce=ce.length;he<Ce;he++)ee[he]=s.COLOR_ATTACHMENT0+he;ee.length=ce.length,ne=!0}}else ee[0]!==s.BACK&&(ee[0]=s.BACK,ne=!0);ne&&s.drawBuffers(ee)}function st(D){return _!==D?(s.useProgram(D),_=D,!0):!1}let Ge={[wi]:s.FUNC_ADD,[qc]:s.FUNC_SUBTRACT,[Yc]:s.FUNC_REVERSE_SUBTRACT};Ge[Zc]=s.MIN,Ge[Jc]=s.MAX;let At={[jc]:s.ZERO,[Kc]:s.ONE,[Qc]:s.SRC_COLOR,[$o]:s.SRC_ALPHA,[rh]:s.SRC_ALPHA_SATURATE,[ih]:s.DST_COLOR,[th]:s.DST_ALPHA,[eh]:s.ONE_MINUS_SRC_COLOR,[qo]:s.ONE_MINUS_SRC_ALPHA,[sh]:s.ONE_MINUS_DST_COLOR,[nh]:s.ONE_MINUS_DST_ALPHA,[ah]:s.CONSTANT_COLOR,[oh]:s.ONE_MINUS_CONSTANT_COLOR,[lh]:s.CONSTANT_ALPHA,[ch]:s.ONE_MINUS_CONSTANT_ALPHA};function ct(D,$,ee,ne,ce,he,Ce,te,Ue,Se){if(D===Si){f===!0&&(Ne(s.BLEND),f=!1);return}if(f===!1&&(pe(s.BLEND),f=!0),D!==$c){if(D!==m||Se!==I){if((y!==wi||b!==wi)&&(s.blendEquation(s.FUNC_ADD),y=wi,b=wi),Se)switch(D){case ts:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ho:s.blendFunc(s.ONE,s.ONE);break;case Wo:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Xo:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Re("WebGLState: Invalid blending: ",D);break}else switch(D){case ts:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ho:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Wo:Re("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xo:Re("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Re("WebGLState: Invalid blending: ",D);break}E=null,v=null,M=null,x=null,T.set(0,0,0),N=0,m=D,I=Se}return}ce=ce||$,he=he||ee,Ce=Ce||ne,($!==y||ce!==b)&&(s.blendEquationSeparate(Ge[$],Ge[ce]),y=$,b=ce),(ee!==E||ne!==v||he!==M||Ce!==x)&&(s.blendFuncSeparate(At[ee],At[ne],At[he],At[Ce]),E=ee,v=ne,M=he,x=Ce),(te.equals(T)===!1||Ue!==N)&&(s.blendColor(te.r,te.g,te.b,Ue),T.copy(te),N=Ue),m=D,I=!1}function Jt(D,$){D.side===Yt?Ne(s.CULL_FACE):pe(s.CULL_FACE);let ee=D.side===Ft;$&&(ee=!ee),rt(ee),D.blending===ts&&D.transparent===!1?ct(Si):ct(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let ne=D.stencilWrite;o.setTest(ne),ne&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),zt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?pe(s.SAMPLE_ALPHA_TO_COVERAGE):Ne(s.SAMPLE_ALPHA_TO_COVERAGE)}function rt(D){P!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),P=D)}function on(D){D!==Hc?(pe(s.CULL_FACE),D!==A&&(D===Vo?s.cullFace(s.BACK):D===Wc?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ne(s.CULL_FACE),A=D}function Et(D){D!==R&&(G&&s.lineWidth(D),R=D)}function zt(D,$,ee){D?(pe(s.POLYGON_OFFSET_FILL),(L!==$||F!==ee)&&(L=$,F=ee,a.getReversed()&&($=-$,ee=-ee),s.polygonOffset($,ee))):Ne(s.POLYGON_OFFSET_FILL)}function jt(D){D?pe(s.SCISSOR_TEST):Ne(s.SCISSOR_TEST)}function Kt(D){D===void 0&&(D=s.TEXTURE0+V-1),j!==D&&(s.activeTexture(D),j=D)}function O(D,$,ee){ee===void 0&&(j===null?ee=s.TEXTURE0+V-1:ee=j);let ne=ge[ee];ne===void 0&&(ne={type:void 0,texture:void 0},ge[ee]=ne),(ne.type!==D||ne.texture!==$)&&(j!==ee&&(s.activeTexture(ee),j=ee),s.bindTexture(D,$||Te[D]),ne.type=D,ne.texture=$)}function Qt(){let D=ge[j];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function at(){try{s.compressedTexImage2D(...arguments)}catch(D){Re("WebGLState:",D)}}function ot(){try{s.compressedTexImage3D(...arguments)}catch(D){Re("WebGLState:",D)}}function re(){try{s.texSubImage2D(...arguments)}catch(D){Re("WebGLState:",D)}}function vt(){try{s.texSubImage3D(...arguments)}catch(D){Re("WebGLState:",D)}}function Ee(){try{s.compressedTexSubImage2D(...arguments)}catch(D){Re("WebGLState:",D)}}function De(){try{s.compressedTexSubImage3D(...arguments)}catch(D){Re("WebGLState:",D)}}function C(){try{s.texStorage2D(...arguments)}catch(D){Re("WebGLState:",D)}}function S(){try{s.texStorage3D(...arguments)}catch(D){Re("WebGLState:",D)}}function k(){try{s.texImage2D(...arguments)}catch(D){Re("WebGLState:",D)}}function Q(){try{s.texImage3D(...arguments)}catch(D){Re("WebGLState:",D)}}function J(D){return d[D]!==void 0?d[D]:s.getParameter(D)}function ie(D,$){d[D]!==$&&(s.pixelStorei(D,$),d[D]=$)}function ae(D){Z.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),Z.copy(D))}function q(D){fe.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),fe.copy(D))}function Y(D,$){let ee=c.get($);ee===void 0&&(ee=new WeakMap,c.set($,ee));let ne=ee.get(D);ne===void 0&&(ne=s.getUniformBlockIndex($,D.name),s.uniformBlockBinding($,ne,ne),ee.set(D,ne))}function se(D,$,ee){let ce=c.get($).get(D);l[ce]!==ee&&(s.bindBufferBase(s.UNIFORM_BUFFER,ce,ee),l[ce]=ee)}function ve(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},j=null,ge={},u={},l={},p=new WeakMap,g=[],_=null,f=!1,m=null,y=null,E=null,v=null,b=null,M=null,x=null,T=new qe(0,0,0),N=0,I=!1,P=null,A=null,R=null,L=null,F=null,Z.set(0,0,s.canvas.width,s.canvas.height),fe.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:pe,disable:Ne,bindFramebuffer:mt,getBoundFramebuffer:Ae,drawBuffers:je,useProgram:st,setBlending:ct,setMaterial:Jt,setFlipSided:rt,setCullFace:on,setLineWidth:Et,setPolygonOffset:zt,setScissorTest:jt,activeTexture:Kt,bindTexture:O,unbindTexture:Qt,compressedTexImage2D:at,compressedTexImage3D:ot,texImage2D:k,texImage3D:Q,pixelStorei:ie,getParameter:J,updateUBOMapping:Y,uniformBlockBinding:se,texStorage2D:C,texStorage3D:S,texSubImage2D:re,texSubImage3D:vt,compressedTexSubImage2D:Ee,compressedTexSubImage3D:De,scissor:ae,viewport:q,reset:ve}}function D0(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ze,h=new WeakMap,d=new Set,u,p=new WeakMap,g=new Set,_=new FinalizationRegistry(C=>g.delete(C)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,S){return f?new OffscreenCanvas(C,S):vs("canvas")}function y(C,S,k){let Q=1,J=De(C);if((J.width>k||J.height>k)&&(Q=k/Math.max(J.width,J.height)),Q<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ie=Math.floor(Q*J.width),ae=Math.floor(Q*J.height);u===void 0&&(u=m(ie,ae));let q=S?m(ie,ae):u;return q.width=ie,q.height=ae,q.getContext("2d").drawImage(C,0,0,ie,ae),Pe("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+ie+"x"+ae+")."),q}else return"data"in C&&Pe("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),C;return C}function E(C){return C.type===an&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function v(C){s.generateMipmap(C)}function b(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(C,S,k,Q,J,ie=!1){if(C!==null){if(s[C]!==void 0)return s[C];Pe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ae;Q&&(ae=e.get("EXT_texture_norm16"),ae||Pe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=S;if(S===s.RED&&(k===s.FLOAT&&(q=s.R32F),k===s.HALF_FLOAT&&(q=s.R16F),k===s.UNSIGNED_BYTE&&(q=s.R8),k===s.UNSIGNED_SHORT&&ae&&(q=ae.R16_EXT),k===s.SHORT&&ae&&(q=ae.R16_SNORM_EXT)),S===s.RED_INTEGER&&(k===s.UNSIGNED_BYTE&&(q=s.R8UI),k===s.UNSIGNED_SHORT&&(q=s.R16UI),k===s.UNSIGNED_INT&&(q=s.R32UI),k===s.BYTE&&(q=s.R8I),k===s.SHORT&&(q=s.R16I),k===s.INT&&(q=s.R32I)),S===s.RG&&(k===s.FLOAT&&(q=s.RG32F),k===s.HALF_FLOAT&&(q=s.RG16F),k===s.UNSIGNED_BYTE&&(q=s.RG8),k===s.UNSIGNED_SHORT&&ae&&(q=ae.RG16_EXT),k===s.SHORT&&ae&&(q=ae.RG16_SNORM_EXT)),S===s.RG_INTEGER&&(k===s.UNSIGNED_BYTE&&(q=s.RG8UI),k===s.UNSIGNED_SHORT&&(q=s.RG16UI),k===s.UNSIGNED_INT&&(q=s.RG32UI),k===s.BYTE&&(q=s.RG8I),k===s.SHORT&&(q=s.RG16I),k===s.INT&&(q=s.RG32I)),S===s.RGB_INTEGER&&(k===s.UNSIGNED_BYTE&&(q=s.RGB8UI),k===s.UNSIGNED_SHORT&&(q=s.RGB16UI),k===s.UNSIGNED_INT&&(q=s.RGB32UI),k===s.BYTE&&(q=s.RGB8I),k===s.SHORT&&(q=s.RGB16I),k===s.INT&&(q=s.RGB32I)),S===s.RGBA_INTEGER&&(k===s.UNSIGNED_BYTE&&(q=s.RGBA8UI),k===s.UNSIGNED_SHORT&&(q=s.RGBA16UI),k===s.UNSIGNED_INT&&(q=s.RGBA32UI),k===s.BYTE&&(q=s.RGBA8I),k===s.SHORT&&(q=s.RGBA16I),k===s.INT&&(q=s.RGBA32I)),S===s.RGB&&(k===s.UNSIGNED_SHORT&&ae&&(q=ae.RGB16_EXT),k===s.SHORT&&ae&&(q=ae.RGB16_SNORM_EXT),k===s.UNSIGNED_INT_5_9_9_9_REV&&(q=s.RGB9_E5),k===s.UNSIGNED_INT_10F_11F_11F_REV&&(q=s.R11F_G11F_B10F)),S===s.RGBA){let Y=ie?gs:He.getTransfer(J);k===s.FLOAT&&(q=s.RGBA32F),k===s.HALF_FLOAT&&(q=s.RGBA16F),k===s.UNSIGNED_BYTE&&(q=Y===Je?s.SRGB8_ALPHA8:s.RGBA8),k===s.UNSIGNED_SHORT&&ae&&(q=ae.RGBA16_EXT),k===s.SHORT&&ae&&(q=ae.RGBA16_SNORM_EXT),k===s.UNSIGNED_SHORT_4_4_4_4&&(q=s.RGBA4),k===s.UNSIGNED_SHORT_5_5_5_1&&(q=s.RGB5_A1)}return(q===s.R16F||q===s.R32F||q===s.RG16F||q===s.RG32F||q===s.RGBA16F||q===s.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function x(C,S){let k;return C?S===null||S===xn||S===Ai?k=s.DEPTH24_STENCIL8:S===an?k=s.DEPTH32F_STENCIL8:S===ns&&(k=s.DEPTH24_STENCIL8,Pe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===xn||S===Ai?k=s.DEPTH_COMPONENT24:S===an?k=s.DEPTH_COMPONENT32F:S===ns&&(k=s.DEPTH_COMPONENT16),k}function T(C,S){return E(C)===!0||C.isFramebufferTexture&&C.minFilter!==lt&&C.minFilter!==Tt?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function N(C){let S=new WeakRef(C);n.get(C).__ref=S,g.add(S),_.register(C,S,S)}function I(C){let S=n.get(C).__ref;S!==void 0&&(g.delete(S),_.unregister(S))}function P(C){R(C.target)}function A(C){L(C.target)}function R(C){C.removeEventListener("dispose",P),I(C),V(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&d.delete(C)}function L(C){C.removeEventListener("dispose",A),I(C),K(C)}function F(){for(let C of g){let S=C.deref();S!==void 0&&(S.isRenderTarget===!0?L(S):R(S))}g.clear(),d.clear()}function V(C){let S=n.get(C);if(S.__webglInit===void 0)return;let k=C.source,Q=p.get(k);if(Q){let J=Q[S.__cacheKey];J.usedTimes--,J.usedTimes===0&&G(C),Object.keys(Q).length===0&&p.delete(k)}n.remove(C)}function G(C){let S=n.get(C);s.deleteTexture(S.__webglTexture);let k=C.source,Q=p.get(k);delete Q[S.__cacheKey],a.memory.textures--}function K(C){let S=n.get(C);S.__depthDisposeCallback&&S.__depthDisposeCallback();let k=C.depthTexture;if(k&&k.renderTarget===C&&R(k),C.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(S.__webglFramebuffer[J]))for(let ie=0;ie<S.__webglFramebuffer[J].length;ie++)s.deleteFramebuffer(S.__webglFramebuffer[J][ie]);else s.deleteFramebuffer(S.__webglFramebuffer[J]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[J])}else{if(Array.isArray(S.__webglFramebuffer))for(let J=0;J<S.__webglFramebuffer.length;J++)s.deleteFramebuffer(S.__webglFramebuffer[J]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let J=0;J<S.__webglColorRenderbuffer.length;J++)S.__webglColorRenderbuffer[J]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[J]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let Q=C.textures;for(let J=0,ie=Q.length;J<ie;J++){let ae=n.get(Q[J]);ae.__webglTexture&&(s.deleteTexture(ae.__webglTexture),a.memory.textures--),n.remove(Q[J])}n.remove(C)}let X=0;function j(){X=0}function ge(){return X}function xe(C){X=C}function Be(){let C=X;return C>=i.maxTextures&&Pe("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+i.maxTextures),X+=1,C}function Z(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.mipmapsAutoUpdate),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function fe(C,S){let k=n.get(C);if(C.isVideoTexture&&vt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&k.__version!==C.version){let Q=C.image;if(Q===null)Pe("WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)Pe("WebGLRenderer: Texture marked for update but image is incomplete");else{ct(k,C,S);return}}else C.isExternalTexture&&(k.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,k.__webglTexture,s.TEXTURE0+S)}function _e(C,S){let k=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){ct(k,C,S);return}else C.isExternalTexture&&(k.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,k.__webglTexture,s.TEXTURE0+S)}function Te(C,S){let k=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){ct(k,C,S);return}t.bindTexture(s.TEXTURE_3D,k.__webglTexture,s.TEXTURE0+S)}function pe(C,S){let k=n.get(C);if(C.version>0&&k.__version!==C.version){Jt(k,C,S);return}t.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture,s.TEXTURE0+S)}let Ne={[Ur]:s.REPEAT,[En]:s.CLAMP_TO_EDGE,[Fr]:s.MIRRORED_REPEAT},mt={[lt]:s.NEAREST,[ra]:s.NEAREST_MIPMAP_NEAREST,[il]:s.NEAREST_MIPMAP_LINEAR,[Tt]:s.LINEAR,[dh]:s.LINEAR_MIPMAP_NEAREST,[Ti]:s.LINEAR_MIPMAP_LINEAR},Ae={[gh]:s.NEVER,[pl]:s.ALWAYS,[xh]:s.LESS,[dl]:s.LEQUAL,[vh]:s.EQUAL,[fl]:s.GEQUAL,[_h]:s.GREATER,[yh]:s.NOTEQUAL};function je(C,S){let k=S.magFilter,Q=S.minFilter;if(S.type===an&&S.format!==Rn&&S.format!==Un&&e.has("OES_texture_float_linear")===!1&&((k!==lt||Q!==lt&&Q!==ra)&&Cn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=lt,Q=Q!==lt&&Q!==Tt&&S.mipmaps.length>0?ra:lt),s.texParameteri(C,s.TEXTURE_WRAP_S,Ne[S.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,Ne[S.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,Ne[S.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,mt[k]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,mt[Q]),S.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,Ae[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===lt||S.minFilter!==il&&S.minFilter!==Ti||S.type===an&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");s.texParameterf(C,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function st(C,S){let k=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",P),N(S));let Q=S.source,J=p.get(Q);J===void 0&&(J={},p.set(Q,J));let ie=Z(S);if(ie!==C.__cacheKey){J[ie]===void 0&&(J[ie]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,k=!0),J[ie].usedTimes++;let ae=J[C.__cacheKey];ae!==void 0&&(J[C.__cacheKey].usedTimes--,ae.usedTimes===0&&G(S)),C.__cacheKey=ie,C.__webglTexture=J[ie].texture}return k}function Ge(C,S,k){return Math.floor(Math.floor(C/k)/S)}function At(C,S,k,Q){let ie=C.updateRanges;if(ie.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,S.width,S.height,k,Q,S.data);else{ie.sort((ve,D)=>ve.start-D.start);let ae=0;for(let ve=1;ve<ie.length;ve++){let D=ie[ae],$=ie[ve],ee=D.start+D.count,ne=Ge($.start,S.width,4),ce=Ge(D.start,S.width,4);$.start<=ee+1&&ne===ce&&Ge($.start+$.count-1,S.width,4)===ne?D.count=Math.max(D.count,$.start+$.count-D.start):(++ae,ie[ae]=$)}ie.length=ae+1;let q=t.getParameter(s.UNPACK_ROW_LENGTH),Y=t.getParameter(s.UNPACK_SKIP_PIXELS),se=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,S.width);for(let ve=0,D=ie.length;ve<D;ve++){let $=ie[ve],ee=Math.floor($.start/4),ne=Math.ceil($.count/4),ce=ee%S.width,he=Math.floor(ee/S.width),Ce=ne,te=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(s.UNPACK_SKIP_ROWS,he),t.texSubImage2D(s.TEXTURE_2D,0,ce,he,Ce,te,k,Q,S.data)}C.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,q),t.pixelStorei(s.UNPACK_SKIP_PIXELS,Y),t.pixelStorei(s.UNPACK_SKIP_ROWS,se)}}function ct(C,S,k){let Q=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Q=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Q=s.TEXTURE_3D);let J=st(C,S),ie=S.source;t.bindTexture(Q,C.__webglTexture,s.TEXTURE0+k);let ae=n.get(ie);if(ie.version!==ae.__version||J===!0){if(t.activeTexture(s.TEXTURE0+k),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let te=He.getPrimaries(He.workingColorSpace),Ue=S.colorSpace===yn?null:He.getPrimaries(S.colorSpace),Se=S.colorSpace===yn||te===Ue?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se)}t.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment);let Y=y(S.image,!1,i.maxTextureSize);Y=Ee(S,Y);let se=r.convert(S.format,S.colorSpace),ve=r.convert(S.type),D=M(S.internalFormat,se,ve,S.normalized,S.colorSpace,S.isVideoTexture);je(Q,S);let $,ee=S.mipmaps,ne=S.isVideoTexture!==!0,ce=ae.__version===void 0||J===!0,he=ie.dataReady,Ce=T(S,Y);if(S.isDepthTexture)D=x(S.format===Un,S.type),ce&&(ne?t.texStorage2D(s.TEXTURE_2D,1,D,Y.width,Y.height):t.texImage2D(s.TEXTURE_2D,0,D,Y.width,Y.height,0,se,ve,null));else if(S.isDataTexture)if(ee.length>0){ne&&ce&&t.texStorage2D(s.TEXTURE_2D,Ce,D,ee[0].width,ee[0].height);for(let te=0,Ue=ee.length;te<Ue;te++)$=ee[te],ne?he&&t.texSubImage2D(s.TEXTURE_2D,te,0,0,$.width,$.height,se,ve,$.data):t.texImage2D(s.TEXTURE_2D,te,D,$.width,$.height,0,se,ve,$.data);S.generateMipmaps=!1}else ne?(ce&&t.texStorage2D(s.TEXTURE_2D,Ce,D,Y.width,Y.height),he&&At(S,Y,se,ve)):t.texImage2D(s.TEXTURE_2D,0,D,Y.width,Y.height,0,se,ve,Y.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ne&&ce&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ce,D,ee[0].width,ee[0].height,Y.depth);for(let te=0,Ue=ee.length;te<Ue;te++)if($=ee[te],S.format!==_n)if(se!==null)if(ne){if(he)if(S.layerUpdates.size>0){let Se=bl($.width,$.height,S.format,S.type);for(let ue of S.layerUpdates){let Fe=$.data.subarray(ue*Se/$.data.BYTES_PER_ELEMENT,(ue+1)*Se/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,te,0,0,ue,$.width,$.height,1,se,Fe)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,te,0,0,0,$.width,$.height,Y.depth,se,$.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,te,D,$.width,$.height,Y.depth,0,$.data,0,0);else Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ne?he&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,te,0,0,0,$.width,$.height,Y.depth,se,ve,$.data):t.texImage3D(s.TEXTURE_2D_ARRAY,te,D,$.width,$.height,Y.depth,0,se,ve,$.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{ne&&ce&&t.texStorage2D(s.TEXTURE_2D,Ce,D,ee[0].width,ee[0].height);for(let te=0,Ue=ee.length;te<Ue;te++)$=ee[te],S.format!==_n?se!==null?ne?he&&t.compressedTexSubImage2D(s.TEXTURE_2D,te,0,0,$.width,$.height,se,$.data):t.compressedTexImage2D(s.TEXTURE_2D,te,D,$.width,$.height,0,$.data):Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?he&&t.texSubImage2D(s.TEXTURE_2D,te,0,0,$.width,$.height,se,ve,$.data):t.texImage2D(s.TEXTURE_2D,te,D,$.width,$.height,0,se,ve,$.data)}else if(S.isDataArrayTexture)if(ne){if(ce&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ce,D,Y.width,Y.height,Y.depth),he)if(S.layerUpdates.size>0){let te=bl(Y.width,Y.height,S.format,S.type);for(let Ue of S.layerUpdates){let Se=Y.data.subarray(Ue*te/Y.data.BYTES_PER_ELEMENT,(Ue+1)*te/Y.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Ue,Y.width,Y.height,1,se,ve,Se)}S.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,se,ve,Y.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,D,Y.width,Y.height,Y.depth,0,se,ve,Y.data);else if(S.isData3DTexture)ne?(ce&&t.texStorage3D(s.TEXTURE_3D,Ce,D,Y.width,Y.height,Y.depth),he&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,se,ve,Y.data)):t.texImage3D(s.TEXTURE_3D,0,D,Y.width,Y.height,Y.depth,0,se,ve,Y.data);else if(S.isFramebufferTexture){if(ce)if(ne)t.texStorage2D(s.TEXTURE_2D,Ce,D,Y.width,Y.height);else{let te=Y.width,Ue=Y.height;for(let Se=0;Se<Ce;Se++)t.texImage2D(s.TEXTURE_2D,Se,D,te,Ue,0,se,ve,null),te>>=1,Ue>>=1}}else if(S.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let te=s.canvas;if(te.getAttribute("content")!=="drawable"&&te.setAttribute("content","drawable"),Y.hasAttribute("drawable")||Y.setAttribute("drawable",""),Y.parentNode!==te){te.appendChild(Y),d.add(S),te.onpaint=Fe=>{let gt=Fe.changedElements;for(let ln of d)gt.includes(ln.image)&&(ln.needsUpdate=!0)},te.requestPaint();return}let Ue;try{Ue=te.getElementImageDefaultSize(Y)}catch(Fe){if(Fe.name!=="InvalidStateError")throw Fe;te.requestPaint();return}let Se=Math.ceil(Ue.width),ue=Math.ceil(Ue.height);if(Se===0||ue===0)return;(ce||C.__width!==Se||C.__height!==ue)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Se,ue,0,s.RGBA,s.UNSIGNED_BYTE,null),C.__width=Se,C.__height=ue),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,Y,{width:Se,height:ue}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ee.length>0){if(ne&&ce){let te=De(ee[0]);t.texStorage2D(s.TEXTURE_2D,Ce,D,te.width,te.height)}for(let te=0,Ue=ee.length;te<Ue;te++)$=ee[te],ne?he&&t.texSubImage2D(s.TEXTURE_2D,te,0,0,se,ve,$):t.texImage2D(s.TEXTURE_2D,te,D,se,ve,$);S.generateMipmaps=!1}else if(ne){if(ce){let te=De(Y);t.texStorage2D(s.TEXTURE_2D,Ce,D,te.width,te.height)}he&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,se,ve,Y)}else t.texImage2D(s.TEXTURE_2D,0,D,se,ve,Y);E(S)&&S.mipmapsAutoUpdate===!0&&v(Q),ae.__version=ie.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function Jt(C,S,k){if(S.image.length!==6)return;let Q=st(C,S),J=S.source;t.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+k);let ie=n.get(J);if(J.version!==ie.__version||Q===!0){t.activeTexture(s.TEXTURE0+k);let ae=He.getPrimaries(He.workingColorSpace),q=S.colorSpace===yn?null:He.getPrimaries(S.colorSpace),Y=S.colorSpace===yn||ae===q?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let se=S.isCompressedTexture||S.image[0].isCompressedTexture,ve=S.image[0]&&S.image[0].isDataTexture,D=[];for(let ue=0;ue<6;ue++)!se&&!ve?D[ue]=y(S.image[ue],!0,i.maxCubemapSize):D[ue]=ve?S.image[ue].image:S.image[ue],D[ue]=Ee(S,D[ue]);let $=D[0],ee=r.convert(S.format,S.colorSpace),ne=r.convert(S.type),ce=M(S.internalFormat,ee,ne,S.normalized,S.colorSpace),he=S.isVideoTexture!==!0,Ce=ie.__version===void 0||Q===!0,te=J.dataReady,Ue=T(S,$);je(s.TEXTURE_CUBE_MAP,S);let Se;if(S.isDepthTexture){if(ce=x(S.format===Un,S.type),Ce)if(he)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,ce,$.width,$.height);else for(let ue=0;ue<6;ue++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,ce,$.width,$.height,0,ee,ne,null)}else if(se){he&&Ce&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ue,ce,$.width,$.height);for(let ue=0;ue<6;ue++){Se=D[ue].mipmaps;for(let Fe=0;Fe<Se.length;Fe++){let gt=Se[Fe];S.format!==_n?ee!==null?he?te&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Fe,0,0,gt.width,gt.height,ee,gt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Fe,ce,gt.width,gt.height,0,gt.data):Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):he?te&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Fe,0,0,gt.width,gt.height,ee,ne,gt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Fe,ce,gt.width,gt.height,0,ee,ne,gt.data)}}}else{if(Se=S.mipmaps,he&&Ce){Se.length>0&&Ue++;let ue=De(D[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ue,ce,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(ve){he?te&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,D[ue].width,D[ue].height,ee,ne,D[ue].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,ce,D[ue].width,D[ue].height,0,ee,ne,D[ue].data);for(let Fe=0;Fe<Se.length;Fe++){let ln=Se[Fe].image[ue].image;he?te&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Fe+1,0,0,ln.width,ln.height,ee,ne,ln.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Fe+1,ce,ln.width,ln.height,0,ee,ne,ln.data)}}else{he?te&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,ee,ne,D[ue]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,ce,ee,ne,D[ue]);for(let Fe=0;Fe<Se.length;Fe++){let gt=Se[Fe];he?te&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Fe+1,0,0,ee,ne,gt.image[ue]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Fe+1,ce,ee,ne,gt.image[ue])}}}E(S)&&S.mipmapsAutoUpdate===!0&&v(s.TEXTURE_CUBE_MAP),ie.__version=J.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function rt(C,S,k,Q,J,ie){let ae=r.convert(k.format,k.colorSpace),q=r.convert(k.type),Y=M(k.internalFormat,ae,q,k.normalized,k.colorSpace),se=n.get(S),ve=n.get(k);if(ve.__renderTarget=S,!se.__hasExternalTextures){let D=Math.max(1,S.width>>ie),$=Math.max(1,S.height>>ie);J===s.TEXTURE_3D||J===s.TEXTURE_2D_ARRAY?t.texImage3D(J,ie,Y,D,$,S.depth,0,ae,q,null):t.texImage2D(J,ie,Y,D,$,0,ae,q,null)}t.bindFramebuffer(s.FRAMEBUFFER,C),re(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Q,J,ve.__webglTexture,0,ot(S)):(J===s.TEXTURE_2D||J>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Q,J,ve.__webglTexture,ie),t.bindFramebuffer(s.FRAMEBUFFER,null)}function on(C,S,k){if(s.bindRenderbuffer(s.RENDERBUFFER,C),S.depthBuffer){let Q=S.depthTexture,J=Q&&Q.isDepthTexture?Q.type:null,ie=x(S.stencilBuffer,J),ae=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;re(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ot(S),ie,S.width,S.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,ot(S),ie,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,ie,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ae,s.RENDERBUFFER,C)}else{let Q=S.textures;for(let J=0;J<Q.length;J++){let ie=Q[J],ae=r.convert(ie.format,ie.colorSpace),q=r.convert(ie.type),Y=M(ie.internalFormat,ae,q,ie.normalized,ie.colorSpace);re(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ot(S),Y,S.width,S.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,ot(S),Y,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,Y,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Et(C,S,k){let Q=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=n.get(S.depthTexture);J.__renderTarget=S;let ie=Q?S.depthTexture.image[0]:S.depthTexture.image;(!J.__webglTexture||ie.width!==S.width||ie.height!==S.height)&&(ie.width=S.width,ie.height=S.height,S.depthTexture.needsUpdate=!0),Q?pe(S.depthTexture,0):fe(S.depthTexture,0);let ae=J.__webglTexture,q=ot(S),Y=Q?s.TEXTURE_CUBE_MAP_POSITIVE_X+k:s.TEXTURE_2D,se=S.depthTexture.format===Un?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(S.depthTexture.format===Rn)re(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,se,Y,ae,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,se,Y,ae,0);else if(S.depthTexture.format===Un)re(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,se,Y,ae,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,se,Y,ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function zt(C){let S=n.get(C),k=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let Q=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Q){let J=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Q.removeEventListener("dispose",J)};Q.addEventListener("dispose",J),S.__depthDisposeCallback=J}S.__boundDepthTexture=Q}if(C.depthTexture&&!S.__autoAllocateDepthBuffer)if(k)for(let Q=0;Q<6;Q++)Et(S.__webglFramebuffer[Q],C,Q);else C.texture.mipmaps.length>0?Et(S.__webglFramebuffer[0],C,0):Et(S.__webglFramebuffer,C,0);else if(k){S.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[Q]),S.__webglDepthbuffer[Q]===void 0)S.__webglDepthbuffer[Q]=s.createRenderbuffer(),on(S.__webglDepthbuffer[Q],C,!1);else{let J=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ie=S.__webglDepthbuffer[Q];s.bindRenderbuffer(s.RENDERBUFFER,ie),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,ie)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),on(S.__webglDepthbuffer,C,!1);else{let J=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ie=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ie),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,ie)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function jt(C,S,k){let Q=n.get(C);S!==void 0&&rt(Q.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),k!==void 0&&zt(C)}function Kt(C){let S=C.texture,k=n.get(C),Q=n.get(S);C.addEventListener("dispose",A),N(C);let J=C.textures,ie=C.isWebGLCubeRenderTarget===!0,ae=J.length>1;if(ae||(Q.__webglTexture===void 0&&(Q.__webglTexture=s.createTexture()),Q.__version=S.version,a.memory.textures++),ie){k.__webglFramebuffer=[];for(let q=0;q<6;q++)if(S.mipmaps.length>0){k.__webglFramebuffer[q]=[];for(let Y=0;Y<S.mipmaps.length;Y++)k.__webglFramebuffer[q][Y]=s.createFramebuffer()}else k.__webglFramebuffer[q]=s.createFramebuffer()}else{if(S.mipmaps.length>0){k.__webglFramebuffer=[];for(let q=0;q<S.mipmaps.length;q++)k.__webglFramebuffer[q]=s.createFramebuffer()}else k.__webglFramebuffer=s.createFramebuffer();if(ae)for(let q=0,Y=J.length;q<Y;q++){let se=n.get(J[q]);se.__webglTexture===void 0&&(se.__webglTexture=s.createTexture(),a.memory.textures++)}if(C.samples>0&&re(C)===!1){k.__webglMultisampledFramebuffer=s.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let q=0;q<J.length;q++){let Y=J[q];k.__webglColorRenderbuffer[q]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,k.__webglColorRenderbuffer[q]);let se=r.convert(Y.format,Y.colorSpace),ve=r.convert(Y.type),D=M(Y.internalFormat,se,ve,Y.normalized,Y.colorSpace,C.isXRRenderTarget===!0),$=ot(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,$,D,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+q,s.RENDERBUFFER,k.__webglColorRenderbuffer[q])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(k.__webglDepthRenderbuffer=s.createRenderbuffer(),on(k.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ie){t.bindTexture(s.TEXTURE_CUBE_MAP,Q.__webglTexture),je(s.TEXTURE_CUBE_MAP,S);for(let q=0;q<6;q++)if(S.mipmaps.length>0)for(let Y=0;Y<S.mipmaps.length;Y++)rt(k.__webglFramebuffer[q][Y],C,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+q,Y);else rt(k.__webglFramebuffer[q],C,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);E(S)?v(s.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(ae){for(let q=0,Y=J.length;q<Y;q++){let se=J[q],ve=n.get(se),D=s.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(D=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(D,ve.__webglTexture),je(D,se),rt(k.__webglFramebuffer,C,se,s.COLOR_ATTACHMENT0+q,D,0),E(se)&&v(D)}t.unbindTexture()}else{let q=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(q=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(q,Q.__webglTexture),je(q,S),S.mipmaps.length>0)for(let Y=0;Y<S.mipmaps.length;Y++)rt(k.__webglFramebuffer[Y],C,S,s.COLOR_ATTACHMENT0,q,Y);else rt(k.__webglFramebuffer,C,S,s.COLOR_ATTACHMENT0,q,0);E(S)?v(q):S.mipmaps.length>0&&s.texParameteri(q,s.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&zt(C)}function O(C){let S=C.textures;for(let k=0,Q=S.length;k<Q;k++){let J=S[k];if(E(J)&&J.mipmapsAutoUpdate===!0){let ie=b(C),ae=n.get(J).__webglTexture;t.bindTexture(ie,ae),v(ie),t.unbindTexture()}}}let Qt=[];function at(C){if(C.samples>0){if(re(C)===!1){let S=C.textures,k=C.width,Q=C.height,J=s.COLOR_BUFFER_BIT,ie=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ae=n.get(C),q=S.length>1;if(q)for(let se=0;se<S.length;se++)t.bindFramebuffer(s.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+se,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ae.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+se,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ae.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ae.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ae.__webglFramebuffer);for(let se=0;se<S.length;se++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(J|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(J|=s.STENCIL_BUFFER_BIT)),q){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ae.__webglColorRenderbuffer[se]);let ve=n.get(S[se]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ve,0)}s.blitFramebuffer(0,0,k,Q,0,0,k,Q,J,s.NEAREST),l===!0&&(Qt.length=0,Qt.push(s.COLOR_ATTACHMENT0+se),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Qt.push(ie),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Qt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),q)for(let se=0;se<S.length;se++){t.bindFramebuffer(s.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+se,s.RENDERBUFFER,ae.__webglColorRenderbuffer[se]);let ve=n.get(S[se]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ae.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+se,s.TEXTURE_2D,ve,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ae.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let S=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function ot(C){return Math.min(i.maxSamples,C.samples)}function re(C){let S=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function vt(C){let S=a.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function Ee(C,S){let k=C.colorSpace,Q=C.format,J=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||k!==vi&&k!==yn&&(He.getTransfer(k)===Je?(Q!==_n||J!==Zt)&&Pe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Re("WebGLTextures: Unsupported texture color space:",k)),S}function De(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Be,this.resetTextureUnits=j,this.getTextureUnits=ge,this.setTextureUnits=xe,this.setTexture2D=fe,this.setTexture2DArray=_e,this.setTexture3D=Te,this.setTextureCube=pe,this.rebindTextures=jt,this.setupRenderTarget=Kt,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=zt,this.setupFrameBufferTexture=rt,this.useMultisampledRTT=re,this.dispose=F}function N0(s,e){function t(n,i=yn){let r,a=He.getTransfer(i);if(n===Zt)return s.UNSIGNED_BYTE;if(n===oa)return s.UNSIGNED_SHORT_4_4_4_4;if(n===la)return s.UNSIGNED_SHORT_5_5_5_1;if(n===al)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===ol)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===sl)return s.BYTE;if(n===rl)return s.SHORT;if(n===ns)return s.UNSIGNED_SHORT;if(n===aa)return s.INT;if(n===xn)return s.UNSIGNED_INT;if(n===an)return s.FLOAT;if(n===vn)return s.HALF_FLOAT;if(n===ll)return s.ALPHA;if(n===cl)return s.RGB;if(n===_n)return s.RGBA;if(n===Rn)return s.DEPTH_COMPONENT;if(n===Un)return s.DEPTH_STENCIL;if(n===hl)return s.RED;if(n===ca)return s.RED_INTEGER;if(n===ai)return s.RG;if(n===ha)return s.RG_INTEGER;if(n===ua)return s.RGBA_INTEGER;if(n===Ds||n===Ns||n===Us||n===Fs)if(a===Je)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ds)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ns)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Us)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ds)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ns)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Us)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===da||n===fa||n===pa||n===ma)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===da)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===pa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ma)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ga||n===xa||n===va||n===_a||n===ya||n===Os||n===ba)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ga||n===xa)return a===Je?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===va)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===_a)return r.COMPRESSED_R11_EAC;if(n===ya)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Os)return r.COMPRESSED_RG11_EAC;if(n===ba)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ma||n===Sa||n===wa||n===Ta||n===Aa||n===Ea||n===Ca||n===Ra||n===Ia||n===Pa||n===La||n===Da||n===Na||n===Ua)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ma)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Sa)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===wa)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ta)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Aa)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ea)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ca)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ra)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ia)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Pa)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===La)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Da)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Na)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ua)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Fa||n===Oa||n===ka)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Fa)return a===Je?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Oa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ka)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ba||n===za||n===ks||n===Ga)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ba)return r.COMPRESSED_RED_RGTC1_EXT;if(n===za)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ks)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ga)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ai?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var U0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,F0=`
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

}`,Pl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Es(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new sn({vertexShader:U0,fragmentShader:F0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $t(new Mi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ll=class extends In{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,g=null,_=typeof XRWebGLBinding<"u",f=new Pl,m={},y=t.getContextAttributes(),E=null,v=null,b=[],M=[],x=new ze,T=null,N=null,I=new Nt;I.viewport=new it;let P=new Nt;P.viewport=new it;let A=[I,P],R=new sa,L=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let fe=b[Z];return fe===void 0&&(fe=new Zi,b[Z]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(Z){let fe=b[Z];return fe===void 0&&(fe=new Zi,b[Z]=fe),fe.getGripSpace()},this.getHand=function(Z){let fe=b[Z];return fe===void 0&&(fe=new Zi,b[Z]=fe),fe.getHandSpace()};function V(Z){let fe=M.indexOf(Z.inputSource);if(fe===-1)return;let _e=b[fe];_e!==void 0&&(_e.update(Z.inputSource,Z.frame,c||a),_e.dispatchEvent({type:Z.type,data:Z.inputSource}))}function G(){i.removeEventListener("select",V),i.removeEventListener("selectstart",V),i.removeEventListener("selectend",V),i.removeEventListener("squeeze",V),i.removeEventListener("squeezestart",V),i.removeEventListener("squeezeend",V),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",K);for(let Z=0;Z<b.length;Z++){let fe=M[Z];fe!==null&&(M[Z]=null,b[Z].disconnect(fe))}L=null,F=null,f.reset();for(let Z in m)delete m[Z];if(e.setRenderTarget(E),p=null,u=null,d=null,i=null,v=null,Be.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(x.width,x.height,!1),N!==null){let Z=N.camera;Z.fov=N.fov,Z.zoom=N.zoom,Z.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Pe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&Pe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(E=e.getRenderTarget(),i.addEventListener("select",V),i.addEventListener("selectstart",V),i.addEventListener("selectend",V),i.addEventListener("squeeze",V),i.addEventListener("squeezestart",V),i.addEventListener("squeezeend",V),i.addEventListener("end",G),i.addEventListener("inputsourceschange",K),y.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let _e=null,Te=null,pe=null;y.depth&&(pe=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,_e=y.stencil?Un:Rn,Te=y.stencil?Ai:xn);let Ne={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Ne),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),v=new Xt(u.textureWidth,u.textureHeight,{format:_n,type:Zt,depthTexture:new Xn(u.textureWidth,u.textureHeight,Te,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let _e={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,t,_e),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new Xt(p.framebufferWidth,p.framebufferHeight,{format:_n,type:Zt,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Be.setContext(i),Be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function K(Z){for(let fe=0;fe<Z.removed.length;fe++){let _e=Z.removed[fe],Te=M.indexOf(_e);Te>=0&&(M[Te]=null,b[Te].disconnect(_e))}for(let fe=0;fe<Z.added.length;fe++){let _e=Z.added[fe],Te=M.indexOf(_e);if(Te===-1){for(let Ne=0;Ne<b.length;Ne++)if(Ne>=M.length){M.push(_e),Te=Ne;break}else if(M[Ne]===null){M[Ne]=_e,Te=Ne;break}if(Te===-1)break}let pe=b[Te];pe&&pe.connect(_e)}}function X(Z,fe){fe===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(fe.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let fe=Z.near,_e=Z.far;f.texture!==null&&(f.depthNear>0&&(fe=f.depthNear),f.depthFar>0&&(_e=f.depthFar)),R.near=P.near=I.near=fe,R.far=P.far=I.far=_e,(L!==R.near||F!==R.far)&&(i.updateRenderState({depthNear:R.near,depthFar:R.far}),L=R.near,F=R.far),R.layers.mask=Z.layers.mask|6,I.layers.mask=R.layers.mask&-5,P.layers.mask=R.layers.mask&-3;let Te=Z.parent,pe=R.cameras;X(R,Te);for(let Ne=0;Ne<pe.length;Ne++)X(pe[Ne],Te);R.projectionMatrix.copy(I.projectionMatrix),R.projectionMatrixInverse.copy(I.projectionMatrixInverse),N===null&&Z.isPerspectiveCamera&&(N={camera:Z,fov:Z.fov,zoom:Z.zoom}),j(Z,R,Te)};function j(Z,fe,_e){_e===null?Z.matrix.copy(fe.matrixWorld):(Z.matrix.copy(_e.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(fe.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(fe.projectionMatrix),Z.projectionMatrixInverse.copy(fe.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=kr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(R)},this.getCameraTexture=function(Z){return m[Z]};let ge=null;function xe(Z,fe){if(h=fe.getViewerPose(c||a),g=fe,h!==null){let _e=h.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let Te=!1;_e.length!==R.cameras.length&&(R.cameras.length=0,Te=!0);for(let Ae=0;Ae<_e.length;Ae++){let je=_e[Ae],st=null;if(p!==null)st=p.getViewport(je);else{let At=d.getViewSubImage(u,je);st=At.viewport,Ae===0&&(e.setRenderTargetTextures(v,At.colorTexture,At.depthStencilTexture),e.setRenderTarget(v))}let Ge=A[Ae];Ge===void 0&&(Ge=new Nt,Ge.layers.enable(Ae),Ge.viewport=new it,A[Ae]=Ge),Ge.matrix.fromArray(je.transform.matrix),Ge.matrix.decompose(Ge.position,Ge.quaternion,Ge.scale),Ge.projectionMatrix.fromArray(je.projectionMatrix),Ge.projectionMatrixInverse.copy(Ge.projectionMatrix).invert(),Ge.viewport.set(st.x,st.y,st.width,st.height),Ae===0&&(R.matrix.copy(Ge.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),Te===!0&&R.cameras.push(Ge)}let pe=i.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){d=n.getBinding();let Ae=d.getDepthInformation(_e[0]);Ae&&Ae.isValid&&Ae.texture&&f.init(Ae,i.renderState)}if(pe&&pe.includes("camera-access")&&_){e.state.unbindTexture(),d=n.getBinding();for(let Ae=0;Ae<_e.length;Ae++){let je=_e[Ae].camera;if(je){let st=m[je];st||(st=new Es,m[je]=st);let Ge=d.getCameraImage(je);st.sourceTexture=Ge}}}}for(let _e=0;_e<b.length;_e++){let Te=M[_e],pe=b[_e];Te!==null&&pe!==void 0&&pe.update(Te,fe,c||a)}ge&&ge(Z,fe),fe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:fe}),g=null}let Be=new jh;Be.setAnimationLoop(xe),this.setAnimationLoop=function(Z){ge=Z},this.dispose=function(){}}},O0=new ut,ou=new Le;ou.set(-1,0,0,0,1,0,0,0,1);function k0(s,e){function t(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function n(f,m){m.color.getRGB(f.fogColor.value,vl(s)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function i(f,m,y,E,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(f,m):m.isMeshLambertMaterial?(r(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(f,m),d(f,m)):m.isMeshPhongMaterial?(r(f,m),h(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(f,m),u(f,m),m.isMeshPhysicalMaterial&&p(f,m,v)):m.isMeshMatcapMaterial?(r(f,m),g(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),_(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(a(f,m),m.isLineDashedMaterial&&o(f,m)):m.isPointsMaterial?l(f,m,y,E):m.isSpriteMaterial?c(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,t(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===Ft&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,t(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===Ft&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,t(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,t(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);let y=e.get(m),E=y.envMap,v=y.envMapRotation;E&&(f.envMap.value=E,f.envMapRotation.value.setFromMatrix4(O0.makeRotationFromEuler(v)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(ou),f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,f.aoMapTransform))}function a(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform))}function o(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,y,E){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*y,f.scale.value=E*.5,m.map&&(f.map.value=m.map,t(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function c(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function h(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function d(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function u(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function p(f,m,y){f.ior.value=m.ior,m.diffuseRoughness>0&&(f.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ft&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.retroreflectivity>0&&(f.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=y.texture,f.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,m){m.matcap&&(f.matcap.value=m.matcap)}function _(f,m){let y=e.get(m).light;f.referencePosition.value.setFromMatrixPosition(y.matrixWorld),f.nearDistance.value=y.shadow.camera.near,f.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function B0(s,e,t,n){let i={},r={};function a(y,E){let v=E.program;n.uniformBlockBinding(y,v,i[y.id])}function o(y,E){let v=i[y.id];v===void 0&&(g(y),v=l(y),i[y.id]=v,y.addEventListener("dispose",f));let b=E.program;n.updateUBOMapping(y,b);let M=e.render.frame;r[y.id]!==M&&(c(y),r[y.id]=M)}function l(y){let E=s.createBuffer(),v=y.__size,b=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,E),s.bufferData(s.UNIFORM_BUFFER,v,b),s.bindBuffer(s.UNIFORM_BUFFER,null),E}function c(y){let E=i[y.id],v=y.uniforms,b=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,E);for(let M=0,x=v.length;M<x;M++){let T=v[M];if(Array.isArray(T))for(let N=0,I=T.length;N<I;N++)h(T[N],M,N,b);else h(T,M,0,b)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(y,E,v,b){if(u(y,E,v,b)===!0){let M=y.__offset,x=y.value;if(Array.isArray(x)){let T=0;for(let N=0;N<x.length;N++){let I=x[N],P=_(I,!0);d(I,y.__data,T),T+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,M,y.__data)}}function d(y,E,v){typeof y=="number"||typeof y=="boolean"?E[v]=y:y.isMatrix3?(E[v]=y.elements[0],E[v+1]=y.elements[1],E[v+2]=y.elements[2],E[v+3]=0,E[v+4]=y.elements[3],E[v+5]=y.elements[4],E[v+6]=y.elements[5],E[v+7]=0,E[v+8]=y.elements[6],E[v+9]=y.elements[7],E[v+10]=y.elements[8],E[v+11]=0):ArrayBuffer.isView(y)?E.set(y.subarray(0,E.length-v),v):y.toArray(E,v)}function u(y,E,v,b){let M=y.value,x=E+"_"+v;if(Array.isArray(M)){b[x]===void 0&&(b[x]=[]);let T=b[x],N=!1;for(let I=0;I<M.length;I++)p(M[I],T,I)===!0&&(N=!0);return N}return p(M,b,x)}function p(y,E,v){if(E[v]===void 0)return typeof y=="number"||typeof y=="boolean"?E[v]=y:ArrayBuffer.isView(y)?E[v]=y.slice():E[v]=y.clone(),!0;{let b=E[v];if(typeof y=="number"||typeof y=="boolean"){if(b!==y)return E[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(b.equals(y)===!1)return b.copy(y),!0}}return!1}function g(y){let E=y.uniforms,v=0,b=16;for(let x=0,T=E.length;x<T;x++){let N=Array.isArray(E[x])?E[x]:[E[x]];for(let I=0,P=N.length;I<P;I++){let A=N[I],R=Array.isArray(A.value)?A.value:[A.value],L=Array.isArray(E[x])||Array.isArray(A.value),F=v;for(let G=0,K=R.length;G<K;G++){let X=R[G],j=_(X,L),ge=v%b,xe=ge%j.boundary,Be=ge+xe;v+=xe,Be!==0&&b-Be<j.storage&&(v+=b-Be),G===0&&(F=v),v+=j.storage}let V=A.type==="int"?Int32Array:A.type==="uint"?Uint32Array:Float32Array;A.__data=new V((v-F)/Float32Array.BYTES_PER_ELEMENT),A.__offset=F}}let M=v%b;return M>0&&(v+=b-M),y.__size=v,y.__cache={},this}function _(y,E){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?Pe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):Pe("WebGLRenderer: Unsupported uniform value type.",y),E===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function f(y){let E=y.target;E.removeEventListener("dispose",f),s.deleteBuffer(i[E.id]),delete i[E.id],delete r[E.id]}function m(){for(let y in i)s.deleteBuffer(i[y]);i={},r={}}return{bind:a,update:o,dispose:m}}var z0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Fn=null;function G0(){return Fn===null&&(Fn=new yi(z0,16,16,ai,vn),Fn.name="DFG_LUT",Fn.minFilter=Tt,Fn.magFilter=Tt,Fn.wrapS=En,Fn.wrapT=En,Fn.generateMipmaps=!1,Fn.needsUpdate=!0),Fn}var Ya=class{constructor(e={}){let{canvas:t=Mh(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=Zt}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let _=p,f=new Set([ua,ha,ca]),m=new Set([Zt,xn,ns,Ai,oa,la]),y=new Uint32Array(4),E=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,M=null,x=[],T=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=rn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,P=!1,A=null,R=null,L=null,F=null;this._outputColorSpace=Wt;let V=0,G=0,K=null,X=-1,j=null,ge=new it,xe=new it,Be=null,Z=new qe(0),fe=0,_e=t.width,Te=t.height,pe=1,Ne=null,mt=null,Ae=new it(0,0,_e,Te),je=new it(0,0,_e,Te),st=!1,Ge=new bi,At=new Hr,ct=!1,Jt=!1,rt=new ut,on=new H,Et=new it,zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},jt=!1;function Kt(){return K===null?pe:1}let O=n;function Qt(w,U){return t.getContext(w,U)}let at,ot,re,vt,Ee,De,C,S,k,Q,J,ie,ae,q,Y,se,ve,D,$,ee,ne,ce,he;try{let w={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ue,!1),t.addEventListener("webglcontextrestored",Se,!1),t.addEventListener("webglcontextcreationerror",ue,!1),O===null){let U="webgl2";if(O=Qt(U,w),O===null)throw Qt(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ce()}catch(w){throw t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",Se,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),Re("WebGLRenderer: "+w.message),w}function Ce(){at=new Km(O),at.init(),ne=new N0(O,at),ot=new Gm(O,at,e,ne),re=new L0(O,at),ot.reversedDepthBuffer&&u&&re.buffers.depth.setReversed(!0),R=O.createFramebuffer(),L=O.createFramebuffer(),F=O.createFramebuffer(),vt=new tg(O),Ee=new v0,De=new D0(O,at,re,Ee,ot,ne,vt),C=new jm(I),S=new Qd(O),ce=new Bm(O,S),k=new Qm(O,S,vt,ce),Q=new ig(O,k,S,ce,vt),D=new ng(O,ot,De),Y=new Vm(Ee),J=new x0(I,C,at,ot,ce,Y),ie=new k0(I,Ee),ae=new y0,q=new A0(at),ve=new km(I,C,re,Q,g,l),se=new P0(I,Q,ot),he=new B0(O,vt,ot,re),$=new zm(O,at,vt),ee=new eg(O,at,vt),vt.programs=J.programs,I.capabilities=ot,I.extensions=at,I.properties=Ee,I.renderLists=ae,I.shadowMap=se,I.state=re,I.info=vt}_!==Zt&&(N=new rg(_,t.width,t.height,o,i,r));let te=new Ll(I,O);this.xr=te,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let w=at.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=at.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(w){w===void 0||w===pe||(pe=w,this.setSize(_e,Te,!1))},this.getSize=function(w){return w.set(_e,Te)},this.setSize=function(w,U,W=!0){if(te.isPresenting){Pe("WebGLRenderer: Can't change size while VR device is presenting.");return}_e=w,Te=U,t.width=Math.floor(w*pe),t.height=Math.floor(U*pe),W===!0&&(t.style.width=w+"px",t.style.height=U+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,w,U)},this.getDrawingBufferSize=function(w){return w.set(_e*pe,Te*pe).floor()},this.setDrawingBufferSize=function(w,U,W){_e=w,Te=U,pe=W,t.width=Math.floor(w*W),t.height=Math.floor(U*W),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,w,U)},this.setEffects=function(w){if(_===Zt){Re("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let U=0;U<w.length;U++)if(w[U].isOutputPass===!0){Pe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(ge)},this.getViewport=function(w){return w.copy(Ae)},this.setViewport=function(w,U,W,B){w.isVector4?Ae.set(w.x,w.y,w.z,w.w):Ae.set(w,U,W,B),re.viewport(ge.copy(Ae).multiplyScalar(Kt()).round())},this.getScissor=function(w){return w.copy(je)},this.setScissor=function(w,U,W,B){w.isVector4?je.set(w.x,w.y,w.z,w.w):je.set(w,U,W,B),re.scissor(xe.copy(je).multiplyScalar(Kt()).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(w){re.setScissorTest(st=w)},this.setOpaqueSort=function(w){Ne=w},this.setTransparentSort=function(w){mt=w},this.getClearColor=function(w){return w.copy(ve.getClearColor())},this.setClearColor=function(){ve.setClearColor(...arguments)},this.getClearAlpha=function(){return ve.getClearAlpha()},this.setClearAlpha=function(){ve.setClearAlpha(...arguments)},this.clear=function(w=!0,U=!0,W=!0){let B=0;if(w){let z=!1;if(K!==null){let oe=K.texture.format;z=f.has(oe)}if(z){let oe=K.texture.type,ye=m.has(oe),le=ve.getClearColor(),me=ve.getClearAlpha(),we=le.r,Ie=le.g,Ve=le.b;ye?(y[0]=we,y[1]=Ie,y[2]=Ve,y[3]=me,O.clearBufferuiv(O.COLOR,0,y)):(E[0]=we,E[1]=Ie,E[2]=Ve,E[3]=me,O.clearBufferiv(O.COLOR,0,E))}else B|=O.COLOR_BUFFER_BIT}U&&(B|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(B|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&O.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),A=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",Se,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),N!==null&&N.dispose(),ve.dispose(),ae.dispose(),q.dispose(),De.dispose(),Ee.dispose(),C.dispose(),Q.dispose(),k.dispose(),ce.dispose(),he.dispose(),J.dispose(),te.dispose(),te.removeEventListener("sessionstart",kl),te.removeEventListener("sessionend",Bl),oi.stop()};function Ue(w){w.preventDefault(),gl("WebGLRenderer: Context Lost."),P=!0}function Se(){gl("WebGLRenderer: Context Restored."),P=!1;let w=vt.autoReset,U=se.enabled,W=se.autoUpdate,B=se.needsUpdate,z=se.type;Ce(),vt.autoReset=w,se.enabled=U,se.autoUpdate=W,se.needsUpdate=B,se.type=z}function ue(w){Re("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Fe(w){let U=w.target;U.removeEventListener("dispose",Fe),gt(U)}function gt(w){ln(w),Ee.remove(w)}function ln(w){let U=Ee.get(w).programs;U!==void 0&&(U.forEach(function(W){J.releaseProgram(W)}),(w.isShaderMaterial||w.isNodeMaterial)&&J.releaseShaderCache(w))}this.renderBufferDirect=function(w,U,W,B,z,oe){U===null&&(U=zt);let ye=z.isMesh&&z.matrixWorld.determinantAffine()<0,le=xu(w,U,W,B,z);re.setMaterial(B,ye);let me=W.index,we=1;if(B.wireframe===!0){if(me=k.getWireframeAttribute(W),me===void 0)return;we=2}let Ie=W.drawRange,Ve=W.attributes.position,Me=Ie.start*we,ke=(Ie.start+Ie.count)*we;oe!==null&&(Me=Math.max(Me,oe.start*we),ke=Math.min(ke,(oe.start+oe.count)*we)),me!==null?(Me=Math.max(Me,0),ke=Math.min(ke,me.count)):Ve!=null&&(Me=Math.max(Me,0),ke=Math.min(ke,Ve.count));let ht=ke-Me;if(ht<0||ht===1/0)return;ce.setup(z,B,le,W,me);let et,Ke=$;if(me!==null&&(et=S.get(me),Ke=ee,Ke.setIndex(et)),z.isMesh)B.wireframe===!0?(re.setLineWidth(B.wireframeLinewidth*Kt()),Ke.setMode(O.LINES)):Ke.setMode(O.TRIANGLES);else if(z.isLine){let Ct=B.linewidth;Ct===void 0&&(Ct=1),re.setLineWidth(Ct*Kt()),z.isLineSegments?Ke.setMode(O.LINES):z.isLineLoop?Ke.setMode(O.LINE_LOOP):Ke.setMode(O.LINE_STRIP)}else z.isPoints?Ke.setMode(O.POINTS):z.isSprite&&Ke.setMode(O.TRIANGLES);if(z.isBatchedMesh)if(at.get("WEBGL_multi_draw"))Ke.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Ct=z._multiDrawStarts,be=z._multiDrawCounts,Dt=z._multiDrawCount,Ye=me?S.get(me).bytesPerElement:1,li=Ee.get(B).currentProgram.getUniforms();for(let Rt=0;Rt<Dt;Rt++)li.setValue(O,"_gl_DrawID",Rt),Ke.render(Ct[Rt]/Ye,be[Rt])}else if(z.isInstancedMesh)Ke.renderInstances(Me,ht,z.count);else if(W.isInstancedBufferGeometry){let Ct=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,be=Math.min(W.instanceCount,Ct);Ke.renderInstances(Me,ht,be)}else Ke.render(Me,ht)};function Ol(w,U,W,B){A!==null&&w.isNodeMaterial&&A.setObject(B,w),ct===!0&&Y.setState(w,W,!1),w.transparent===!0&&w.side===Yt&&w.forceSinglePass===!1?(w.side=Ft,w.needsUpdate=!0,as(w,U,B),w.side=si,w.needsUpdate=!0,as(w,U,B),w.side=Yt):as(w,U,B)}this.compile=function(w,U,W=null){W===null&&(W=w),A!==null&&A.renderStart(w,U,W),M=q.get(W),M.init(U),T.push(M),W.traverseVisible(function(z){z.isLight&&z.layers.test(U.layers)&&(M.pushLight(z),z.castShadow&&M.pushShadow(z))}),w!==W&&w.traverseVisible(function(z){z.isLight&&z.layers.test(U.layers)&&(M.pushLight(z),z.castShadow&&M.pushShadow(z))}),M.setupLights(),A!==null&&A.updateLights(M.state.lightsArray),Jt=this.localClippingEnabled,ct=Y.init(this.clippingPlanes,Jt),ct===!0&&Y.setGlobalState(this.clippingPlanes,U),A!==null&&se.render(M.state.shadowsArray,W,U);let B=new Set;return w.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let oe=z.material;if(oe)if(Array.isArray(oe))for(let ye=0;ye<oe.length;ye++){let le=oe[ye];Ol(le,W,U,z),B.add(le)}else Ol(oe,W,U,z),B.add(oe)}),M=T.pop(),A!==null&&A.renderEnd(),B},this.compileAsync=function(w,U,W=null){let B=this.compile(w,U,W);return new Promise(z=>{function oe(){if(B.forEach(function(ye){let me=Ee.get(ye).currentProgram;(me===void 0||me.isReady())&&B.delete(ye)}),B.size===0){z(w);return}setTimeout(oe,10)}at.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let to=null;function mu(w){to&&to(w)}function kl(){oi.stop()}function Bl(){oi.start()}let oi=new jh;oi.setAnimationLoop(mu),typeof self<"u"&&oi.setContext(self),this.setAnimationLoop=function(w){to=w,te.setAnimationLoop(w),w===null?oi.stop():oi.start()},te.addEventListener("sessionstart",kl),te.addEventListener("sessionend",Bl),this.render=function(w,U){if(U!==void 0&&U.isCamera!==!0){Re("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;A!==null&&A.renderStart(w,U);let W=te.enabled===!0&&te.isPresenting===!0,B=N!==null&&(K===null||W)&&N.begin(I,K);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(te.cameraAutoUpdate===!0&&te.updateCamera(U),U=te.getCamera()),w.isScene===!0&&w.onBeforeRender(I,w,U,K),M=q.get(w,T.length),M.init(U),M.state.textureUnits=De.getTextureUnits(),T.push(M),rt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?At.setFromArrayCamera(U):Ge.setFromProjectionMatrix(rt,tn,U.reversedDepth),Jt=this.localClippingEnabled,ct=Y.init(this.clippingPlanes,Jt),b=ae.get(w,x.length),b.init(),x.push(b),this.info.render.frame++,te.enabled===!0&&te.isPresenting===!0){let ye=I.xr.getDepthSensingMesh();ye!==null&&no(ye,U,-1/0,I.sortObjects)}no(w,U,0,I.sortObjects),b.finish(),A!==null&&A.updateLights(M.state.lightsArray),I.sortObjects===!0&&b.sort(Ne,mt),jt=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,jt&&ve.addToRenderList(b,w),this.info.autoReset===!0&&this.info.reset(),ct===!0&&Y.beginShadows();let z=M.state.shadowsArray;if(se.render(z,w,U),ct===!0&&Y.endShadows(),(B&&N.hasRenderPass())===!1){let ye=b.opaque,le=b.transmissive;if(M.setupLights(),U.isArrayCamera){let me=U.cameras;if(le.length>0)for(let we=0,Ie=me.length;we<Ie;we++){let Ve=me[we];Gl(ye,le,w,Ve)}jt&&ve.render(w);for(let we=0,Ie=me.length;we<Ie;we++){let Ve=me[we];zl(b,w,Ve,Ve.viewport)}}else le.length>0&&Gl(ye,le,w,U),jt&&ve.render(w),zl(b,w,U)}K!==null&&G===0&&(De.updateMultisampleRenderTarget(K),De.updateRenderTargetMipmap(K)),B&&N.end(I),w.isScene===!0&&w.onAfterRender(I,w,U),ce.resetDefaultState(),X=-1,j=null,T.pop(),T.length>0?(M=T[T.length-1],De.setTextureUnits(M.state.textureUnits),ct===!0&&Y.setGlobalState(I.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?b=x[x.length-1]:b=null,A!==null&&A.renderEnd()};function no(w,U,W,B){if(w.visible===!1)return;if(w.layers.test(U.layers)){if(w.isGroup)W=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(U);else if(w.isLight)M.pushLight(w),w.castShadow&&M.pushShadow(w);else if(w.isSprite){let ye=U.isArrayCamera?At:Ge;if(!w.frustumCulled||w.intersectsFrustum(ye)){B&&Et.setFromMatrixPosition(w.matrixWorld).applyMatrix4(rt);let le=Q.update(w),me=w.material;me.visible&&b.push(w,le,me,W,Et.z,null,U)}}else if(w.isMesh||w.isLine||w.isPoints){let ye=U.isArrayCamera?At:Ge;if(!w.frustumCulled||w.intersectsFrustum(ye)){let le=Q.update(w),me=w.material;if(B&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Et.copy(w.boundingSphere.center)):(le.boundingSphere===null&&le.computeBoundingSphere(),Et.copy(le.boundingSphere.center)),Et.applyMatrix4(w.matrixWorld).applyMatrix4(rt)),Array.isArray(me)){let we=le.groups;for(let Ie=0,Ve=we.length;Ie<Ve;Ie++){let Me=we[Ie],ke=me[Me.materialIndex];ke&&ke.visible&&b.push(w,le,ke,W,Et.z,Me,U)}}else me.visible&&b.push(w,le,me,W,Et.z,null,U)}}}let oe=w.children;for(let ye=0,le=oe.length;ye<le;ye++)no(oe[ye],U,W,B)}function zl(w,U,W,B){let{opaque:z,transmissive:oe,transparent:ye}=w;M.setupLightsView(W),ct===!0&&Y.setGlobalState(I.clippingPlanes,W),B&&re.viewport(ge.copy(B)),z.length>0&&Hs(z,U,W),oe.length>0&&Hs(oe,U,W),ye.length>0&&Hs(ye,U,W),re.buffers.depth.setTest(!0),re.buffers.depth.setMask(!0),re.buffers.color.setMask(!0),re.setPolygonOffset(!1)}function Gl(w,U,W,B){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[B.id]===void 0){let Me=at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[B.id]=new Xt(1,1,{generateMipmaps:!0,type:Me?vn:Zt,minFilter:Ti,samples:Math.max(4,ot.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:He.workingColorSpace})}let oe=M.state.transmissionRenderTarget[B.id],ye=B.viewport||ge;oe.setSize(ye.z*I.transmissionResolutionScale,ye.w*I.transmissionResolutionScale);let le=I.getRenderTarget(),me=I.getActiveCubeFace(),we=I.getActiveMipmapLevel();I.setRenderTarget(oe),I.getClearColor(Z),fe=I.getClearAlpha(),fe<1&&I.setClearColor(16777215,.5),I.clear(),jt&&ve.render(W);let Ie=I.toneMapping;I.toneMapping=rn;let Ve=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),M.setupLightsView(B),ct===!0&&Y.setGlobalState(I.clippingPlanes,B),Hs(w,W,B),De.updateMultisampleRenderTarget(oe),De.updateRenderTargetMipmap(oe),at.has("WEBGL_multisampled_render_to_texture")===!1){let Me=!1;for(let ke=0,ht=U.length;ke<ht;ke++){let et=U[ke],{object:Ke,geometry:Ct,material:be,group:Dt}=et;if(be.side===Yt&&Ke.layers.test(B.layers)){let Ye=be.side;be.side=Ft,be.needsUpdate=!0,Vl(Ke,W,B,Ct,be,Dt),be.side=Ye,be.needsUpdate=!0,Me=!0}}Me===!0&&(De.updateMultisampleRenderTarget(oe),De.updateRenderTargetMipmap(oe))}I.setRenderTarget(le,me,we),I.setClearColor(Z,fe),Ve!==void 0&&(B.viewport=Ve),I.toneMapping=Ie}function Hs(w,U,W){let B=U.isScene===!0?U.overrideMaterial:null;for(let z=0,oe=w.length;z<oe;z++){let ye=w[z],{object:le,geometry:me,group:we}=ye,Ie=ye.material;Ie.allowOverride===!0&&B!==null&&(Ie=B),le.layers.test(W.layers)&&Vl(le,U,W,me,Ie,we)}}function Vl(w,U,W,B,z,oe){A!==null&&z.isNodeMaterial&&A.setObject(w,z),w.onBeforeRender(I,U,W,B,z,oe),w.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),z.onBeforeRender(I,U,W,B,w,oe),z.transparent===!0&&z.side===Yt&&z.forceSinglePass===!1?(z.side=Ft,z.needsUpdate=!0,I.renderBufferDirect(W,U,B,z,w,oe),z.side=si,z.needsUpdate=!0,I.renderBufferDirect(W,U,B,z,w,oe),z.side=Yt):I.renderBufferDirect(W,U,B,z,w,oe),w.onAfterRender(I,U,W,B,z,oe)}function Hl(w){let U=0;for(let W of w)W.texture!==null&&U++;return U}function as(w,U,W){U.isScene!==!0&&(U=zt);let B=Ee.get(w),z=M.state.lights,oe=M.state.shadowsArray,ye=z.state.version,le=J.getParameters(w,z.state,oe,U,W,M.state.lightProbeGridArray),me=J.getProgramCacheKey(le),we=B.programs;B.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?U.environment:null,B.fog=U.fog;let Ie=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;B.envMap=C.get(w.envMap||B.environment,Ie),B.envMapRotation=B.environment!==null&&w.envMap===null?U.environmentRotation:w.envMapRotation,we===void 0&&(w.addEventListener("dispose",Fe),we=new Map,B.programs=we,B.programVariants=new Map);let Ve=we.get(me);if(Ve!==void 0){if(B.currentProgram===Ve&&B.lightsStateVersion===ye)return Xl(w,le),Ve}else le.uniforms=J.getUniforms(w),A!==null&&w.isNodeMaterial&&A.build(w,W,le),w.onBeforeCompile(le,I),Ve=J.acquireProgram(le,me),we.set(me,Ve),B.uniforms=le.uniforms;let Me=B.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Me.clippingPlanes=Y.uniform),Xl(w,le),B.needsLights=_u(w),B.lightsStateVersion=ye,B.needsLights&&(Me.ambientLightColor.value=z.state.ambient,Me.sunLights.value=z.state.sun,Me.sunLightShadows.value=z.state.sunShadow,Me.directionalLights.value=z.state.directional,Me.directionalLightShadows.value=z.state.directionalShadow,Me.spotLights.value=z.state.spot,Me.spotLightShadows.value=z.state.spotShadow,Me.rectAreaLights.value=z.state.rectArea,Me.ltc_1.value=z.state.rectAreaLTC1,Me.ltc_2.value=z.state.rectAreaLTC2,Me.pointLights.value=z.state.point,Me.pointLightShadows.value=z.state.pointShadow,Me.hemisphereLights.value=z.state.hemi,Me.sunShadowMatrix.value=z.state.sunShadowMatrix,Me.sunShadowCascade.value=z.state.sunShadowCascade,Me.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Me.spotLightMatrix.value=z.state.spotLightMatrix,Me.spotLightMap.value=z.state.spotLightMap,Me.pointShadowMatrix.value=z.state.pointShadowMatrix),B.numLightProbeGrids=Hl(M.state.lightProbeGridArray),B.currentProgram=Ve,B.uniformsList=null,Ve}function gu(w,U,W,B,z){let oe=Ee.get(w),ye=oe.currentProgram.id+","+B+","+z,le=oe.programVariants.get(ye);return le===void 0?(le=as(w,U,W),oe.programVariants.set(ye,le)):(oe.currentProgram=le,oe.uniformsList=null,oe.outputColorSpace=B,oe.toneMapping=z),le}function Wl(w){if(w.uniformsList===null){let U=w.currentProgram.getUniforms();w.uniformsList=is.seqWithValue(U.seq,w.uniforms)}return w.uniformsList}function Xl(w,U){let W=Ee.get(w);W.outputColorSpace=U.outputColorSpace,W.batching=U.batching,W.batchingColor=U.batchingColor,W.instancing=U.instancing,W.instancingColor=U.instancingColor,W.instancingMorph=U.instancingMorph,W.skinning=U.skinning,W.morphTargets=U.morphTargets,W.morphNormals=U.morphNormals,W.morphColors=U.morphColors,W.morphTargetsCount=U.morphTargetsCount,W.numClippingPlanes=U.numClippingPlanes,W.numIntersection=U.numClipIntersection,W.vertexAlphas=U.vertexAlphas,W.vertexTangents=U.vertexTangents,W.toneMapping=U.toneMapping}function xu(w,U,W,B,z){U.isScene!==!0&&(U=zt),De.resetTextureUnits();let oe=U.fog,ye=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?U.environment:null,le=K===null?I.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:He.workingColorSpace,me=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,we=C.get(B.envMap||ye,me),Ie=B.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Ve=!!W.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Me=!!W.morphAttributes.position,ke=!!W.morphAttributes.normal,ht=!!W.morphAttributes.color,et=rn;B.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(et=I.toneMapping);let Ke=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Ct=Ke!==void 0?Ke.length:0,be=Ee.get(B),Dt=M.state.lights;if(ct===!0&&(Jt===!0||w!==j)){let tt=w===j&&B.id===X;Y.setState(B,w,tt)}let Ye=!1,li=!1;B.version===be.__version?be.needsLights&&be.lightsStateVersion!==Dt.state.version||z.isBatchedMesh&&be.batching===!1||!z.isBatchedMesh&&be.batching===!0||z.isBatchedMesh&&be.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&be.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&be.instancing===!1||!z.isInstancedMesh&&be.instancing===!0||z.isSkinnedMesh&&be.skinning===!1||!z.isSkinnedMesh&&be.skinning===!0||z.isInstancedMesh&&be.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&be.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&be.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&be.instancingMorph===!1&&z.morphTexture!==null||be.envMap!==we||B.fog===!0&&be.fog!==oe||be.numClippingPlanes!==void 0&&(be.numClippingPlanes!==Y.numPlanes||be.numIntersection!==Y.numIntersection)||be.vertexAlphas!==Ie||be.vertexTangents!==Ve||be.morphTargets!==Me||be.morphNormals!==ke||be.morphColors!==ht||be.morphTargetsCount!==Ct||be.numLightProbeGrids!==Hl(M.state.lightProbeGridArray)?Ye=!0:(be.outputColorSpace!==le||be.toneMapping!==et)&&(li=!0):(Ye=!0,be.__version=B.version);let Rt=be.currentProgram;(Ye===!0||li===!0)&&(Rt=li===!0?gu(B,U,z,le,et):as(B,U,z),A&&B.isNodeMaterial&&A.onUpdateProgram(B,Rt,be));let Ws=!1,qn=!1,ci=!1,$e=Rt.getUniforms(),St=be.uniforms;if(re.useProgram(Rt.program)&&(Ws=!0,qn=!0,ci=!0),B.id!==X&&(X=B.id,qn=!0),Ws||j!==w){re.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),$e.setValue(O,"projectionMatrix",w.projectionMatrix),$e.setValue(O,"viewMatrix",w.matrixWorldInverse);let _t=$e.map.cameraPosition;_t!==void 0&&_t.setValue(O,on.setFromMatrixPosition(w.matrixWorld)),ot.logarithmicDepthBuffer&&$e.setValue(O,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&$e.setValue(O,"isOrthographic",w.isOrthographicCamera===!0),j!==w&&(j=w,qn=!0,ci=!0)}if(be.needsLights&&(Dt.state.sunShadowMap.length>0&&$e.setValue(O,"sunShadowMap",Dt.state.sunShadowMap,De),Dt.state.directionalShadowMap.length>0&&$e.setValue(O,"directionalShadowMap",Dt.state.directionalShadowMap,De),Dt.state.spotShadowMap.length>0&&$e.setValue(O,"spotShadowMap",Dt.state.spotShadowMap,De),Dt.state.pointShadowMap.length>0&&$e.setValue(O,"pointShadowMap",Dt.state.pointShadowMap,De)),z.isSkinnedMesh){$e.setOptional(O,z,"bindMatrix"),$e.setOptional(O,z,"bindMatrixInverse");let tt=z.skeleton;tt&&(tt.boneTexture===null&&tt.computeBoneTexture(),$e.setValue(O,"boneTexture",tt.boneTexture,De))}z.isBatchedMesh&&($e.setOptional(O,z,"batchingTexture"),$e.setValue(O,"batchingTexture",z._matricesTexture,De),$e.setOptional(O,z,"batchingIdTexture"),$e.setValue(O,"batchingIdTexture",z._indirectTexture,De),$e.setOptional(O,z,"batchingColorTexture"),z._colorsTexture!==null&&$e.setValue(O,"batchingColorTexture",z._colorsTexture,De));let cn=W.morphAttributes;if((cn.position!==void 0||cn.normal!==void 0||cn.color!==void 0)&&D.update(z,W,Rt),(qn||be.receiveShadow!==z.receiveShadow)&&(be.receiveShadow=z.receiveShadow,$e.setValue(O,"receiveShadow",z.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&U.environment!==null&&(St.envMapIntensity.value=U.environmentIntensity),St.dfgLUT!==void 0&&(St.dfgLUT.value=G0()),qn){if($e.setValue(O,"toneMappingExposure",I.toneMappingExposure),be.needsLights&&vu(St,ci),oe&&B.fog===!0&&ie.refreshFogUniforms(St,oe),ie.refreshMaterialUniforms(St,B,pe,Te,M.state.transmissionRenderTarget[w.id]),be.needsLights&&be.numLightProbeGrids>0){let tt=v,_t=0;for(let bn of M.state.lightProbeGridArray)bn.texture!==null&&(tt.textures[_t]=bn.texture,tt.min[_t]=bn.boundingBox.min,tt.max[_t]=bn.boundingBox.max,tt.resolution[_t]=bn.resolution,tt.intensity[_t]=bn.intensity,_t++);for(let bn in tt)tt[bn].length=_t;St.probesSH.value=tt.textures,St.probesMin.value=tt.min,St.probesMax.value=tt.max,St.probesResolution.value=tt.resolution,St.probesIntensity.value=tt.intensity}is.upload(O,Wl(be),St,De)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(is.upload(O,Wl(be),St,De),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&$e.setValue(O,"center",z.center),$e.setValue(O,"modelViewMatrix",z.modelViewMatrix),$e.setValue(O,"normalMatrix",z.normalMatrix),$e.setValue(O,"modelMatrix",z.matrixWorld),B.uniformsGroups!==void 0){let tt=B.uniformsGroups;for(let _t=0,bn=tt.length;_t<bn;_t++){let ql=tt[_t];he.update(ql,Rt),he.bind(ql,Rt)}}return Rt}function vu(w,U){w.ambientLightColor.needsUpdate=U,w.sunLights.needsUpdate=U,w.sunLightShadows.needsUpdate=U,w.directionalLights.needsUpdate=U,w.directionalLightShadows.needsUpdate=U,w.pointLights.needsUpdate=U,w.pointLightShadows.needsUpdate=U,w.spotLights.needsUpdate=U,w.spotLightShadows.needsUpdate=U,w.rectAreaLights.needsUpdate=U,w.hemisphereLights.needsUpdate=U}function _u(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(w,U,W){let B=Ee.get(w);B.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Ee.get(w.texture).__webglTexture=U,Ee.get(w.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:W,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,U){let W=Ee.get(w);W.__webglFramebuffer=U,W.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(w,U=0,W=0){K=w,V=U,G=W;let B=null,z=!1,oe=!1;if(w){let le=Ee.get(w);if(le.__useDefaultFramebuffer!==void 0){re.bindFramebuffer(O.FRAMEBUFFER,le.__webglFramebuffer),ge.copy(w.viewport),xe.copy(w.scissor),Be=w.scissorTest,re.viewport(ge),re.scissor(xe),re.setScissorTest(Be),X=-1;return}else if(le.__webglFramebuffer===void 0)De.setupRenderTarget(w);else if(le.__hasExternalTextures)De.rebindTextures(w,Ee.get(w.texture).__webglTexture,Ee.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ie=w.depthTexture;if(le.__boundDepthTexture!==Ie){if(Ie!==null&&Ee.has(Ie)&&(w.width!==Ie.image.width||w.height!==Ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");De.setupDepthRenderbuffer(w)}}let me=w.texture;(me.isData3DTexture||me.isDataArrayTexture||me.isCompressedArrayTexture)&&(oe=!0);let we=Ee.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(we[U])?B=we[U][W]:B=we[U],z=!0):w.samples>0&&De.useMultisampledRTT(w)===!1?B=Ee.get(w).__webglMultisampledFramebuffer:Array.isArray(we)?B=we[W]:B=we,ge.copy(w.viewport),xe.copy(w.scissor),Be=w.scissorTest}else ge.copy(Ae).multiplyScalar(pe).round(),xe.copy(je).multiplyScalar(pe).round(),Be=st;if(W!==0&&(B=R),re.bindFramebuffer(O.FRAMEBUFFER,B)&&re.drawBuffers(w,B),re.viewport(ge),re.scissor(xe),re.setScissorTest(Be),z){let le=Ee.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+U,le.__webglTexture,W)}else if(oe){let le=U;for(let me=0;me<w.textures.length;me++){let we=Ee.get(w.textures[me]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+me,we.__webglTexture,W,le)}}else if(w!==null&&W!==0){let le=Ee.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,le.__webglTexture,W)}X=-1};function $l(w){let U=Ee.get(w);return(U.__readFormat!==w.format||U.__readType!==w.type)&&(U.__readFormat=w.format,U.__readType=w.type,U.__formatReadable=ot.textureFormatReadable(w.format),U.__typeReadable=ot.textureTypeReadable(w.type)),U}this.readRenderTargetPixels=function(w,U,W,B,z,oe,ye,le=0){if(!(w&&w.isWebGLRenderTarget)){Re("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let me=Ee.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ye!==void 0&&(me=me[ye]),Array.isArray(me)&&(me=me[0]),me){let we=re.getBoundFramebuffer(O.READ_FRAMEBUFFER);re.bindFramebuffer(O.READ_FRAMEBUFFER,me);try{let Ie=w.textures[le],Ve=Ie.format,Me=Ie.type;w.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+le);let ke=$l(Ie);if(ke.__formatReadable===!1){Re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ke.__typeReadable===!1){Re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=w.width-B&&W>=0&&W<=w.height-z&&O.readPixels(U,W,B,z,ne.convert(Ve),ne.convert(Me),oe)}finally{re.bindFramebuffer(O.READ_FRAMEBUFFER,we)}}},this.readRenderTargetPixelsAsync=async function(w,U,W,B,z,oe,ye,le=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let me=Ee.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ye!==void 0&&(me=me[ye]),Array.isArray(me)&&(me=me[0]),me)if(U>=0&&U<=w.width-B&&W>=0&&W<=w.height-z){let we=re.getBoundFramebuffer(O.READ_FRAMEBUFFER);re.bindFramebuffer(O.READ_FRAMEBUFFER,me);let Ie=w.textures[le],Ve=Ie.format,Me=Ie.type;w.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+le);let ke=$l(Ie);if(ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ht=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,ht),O.bufferData(O.PIXEL_PACK_BUFFER,oe.byteLength,O.STREAM_READ),O.readPixels(U,W,B,z,ne.convert(Ve),ne.convert(Me),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),re.bindFramebuffer(O.READ_FRAMEBUFFER,we);let et=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await wh(O,et,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,ht),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,oe),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(ht),O.deleteSync(et),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,U=null,W=0){let B=Math.pow(2,-W),z=Math.floor(w.image.width*B),oe=Math.floor(w.image.height*B),ye=U!==null?U.x:0,le=U!==null?U.y:0;De.setTexture2D(w,0),re.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,W,0,0,ye,le,z,oe),re.unbindTexture()},this.copyTextureToTexture=function(w,U,W=null,B=null,z=0,oe=0){let ye,le,me,we,Ie,Ve,Me,ke,ht,et=w.isCompressedTexture?w.mipmaps[oe]:w.image;if(W!==null)ye=W.max.x-W.min.x,le=W.max.y-W.min.y,me=W.isBox3?W.max.z-W.min.z:1,we=W.min.x,Ie=W.min.y,Ve=W.isBox3?W.min.z:0;else{let $e=Math.pow(2,-z);ye=Math.floor(w.width*$e),le=Math.floor(w.height*$e),w.isDataArrayTexture?me=et.depth:w.isData3DTexture?me=Math.floor(et.depth*$e):me=1,we=0,Ie=0,Ve=0}B!==null?(Me=B.x,ke=B.y,ht=B.z):(Me=0,ke=0,ht=0);let Ke=ne.convert(U.format),Ct=ne.convert(U.type),be;U.isData3DTexture?(De.setTexture3D(U,0),be=O.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(De.setTexture2DArray(U,0),be=O.TEXTURE_2D_ARRAY):(De.setTexture2D(U,0),be=O.TEXTURE_2D),re.activeTexture(O.TEXTURE0),re.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,U.flipY),re.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),re.pixelStorei(O.UNPACK_ALIGNMENT,U.unpackAlignment);let Dt=re.getParameter(O.UNPACK_ROW_LENGTH),Ye=re.getParameter(O.UNPACK_IMAGE_HEIGHT),li=re.getParameter(O.UNPACK_SKIP_PIXELS),Rt=re.getParameter(O.UNPACK_SKIP_ROWS),Ws=re.getParameter(O.UNPACK_SKIP_IMAGES);re.pixelStorei(O.UNPACK_ROW_LENGTH,et.width),re.pixelStorei(O.UNPACK_IMAGE_HEIGHT,et.height),re.pixelStorei(O.UNPACK_SKIP_PIXELS,we),re.pixelStorei(O.UNPACK_SKIP_ROWS,Ie),re.pixelStorei(O.UNPACK_SKIP_IMAGES,Ve);let qn=w.isDataArrayTexture||w.isData3DTexture,ci=U.isDataArrayTexture||U.isData3DTexture;if(w.isDepthTexture){let $e=Ee.get(w),St=Ee.get(U),cn=Ee.get($e.__renderTarget),tt=Ee.get(St.__renderTarget);re.bindFramebuffer(O.READ_FRAMEBUFFER,cn.__webglFramebuffer),re.bindFramebuffer(O.DRAW_FRAMEBUFFER,tt.__webglFramebuffer);for(let _t=0;_t<me;_t++)qn&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ee.get(w).__webglTexture,z,Ve+_t),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ee.get(U).__webglTexture,oe,ht+_t)),O.blitFramebuffer(we,Ie,we+ye,Ie+le,Me,ke,Me+ye,ke+le,O.DEPTH_BUFFER_BIT,O.NEAREST);re.bindFramebuffer(O.READ_FRAMEBUFFER,null),re.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(z!==0||w.isRenderTargetTexture||Ee.has(w)){let $e=Ee.get(w),St=Ee.get(U);re.bindFramebuffer(O.READ_FRAMEBUFFER,L),re.bindFramebuffer(O.DRAW_FRAMEBUFFER,F);for(let cn=0;cn<me;cn++)qn?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,$e.__webglTexture,z,Ve+cn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,$e.__webglTexture,z),ci?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,St.__webglTexture,oe,ht+cn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,St.__webglTexture,oe),z!==0?O.blitFramebuffer(we,Ie,we+ye,Ie+le,Me,ke,Me+ye,ke+le,O.COLOR_BUFFER_BIT,O.NEAREST):ci?O.copyTexSubImage3D(be,oe,Me,ke,ht+cn,we,Ie,ye,le):O.copyTexSubImage2D(be,oe,Me,ke,we,Ie,ye,le);re.bindFramebuffer(O.READ_FRAMEBUFFER,null),re.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else ci?w.isDataTexture||w.isData3DTexture?O.texSubImage3D(be,oe,Me,ke,ht,ye,le,me,Ke,Ct,et.data):U.isCompressedArrayTexture?O.compressedTexSubImage3D(be,oe,Me,ke,ht,et.width,et.height,me,Ke,et.data):O.texSubImage3D(be,oe,Me,ke,ht,ye,le,me,Ke,Ct,et):w.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,oe,Me,ke,ye,le,Ke,Ct,et.data):w.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,oe,Me,ke,et.width,et.height,Ke,et.data):O.texSubImage2D(O.TEXTURE_2D,oe,Me,ke,ye,le,Ke,Ct,et);re.pixelStorei(O.UNPACK_ROW_LENGTH,Dt),re.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ye),re.pixelStorei(O.UNPACK_SKIP_PIXELS,li),re.pixelStorei(O.UNPACK_SKIP_ROWS,Rt),re.pixelStorei(O.UNPACK_SKIP_IMAGES,Ws),oe===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&O.generateMipmap(be),re.unbindTexture()},this.initRenderTarget=function(w){Ee.get(w).__webglFramebuffer===void 0&&De.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?De.setTextureCube(w,0):w.isData3DTexture?De.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?De.setTexture2DArray(w,0):De.setTexture2D(w,0),re.unbindTexture()},this.resetState=function(){V=0,G=0,K=null,re.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=He._getDrawingBufferColorSpace(e),t.unpackColorSpace=He._getUnpackColorSpace()}};var H0=new H(-.412,.788,.457),W0="uniform vec3 sun; uniform vec2 lit; varying vec2 t; varying float shade; void main() { t = uv; vec3 n = normalize(mat3(modelMatrix) * normal); shade = lit.x + lit.y * max(0., dot(n, sun)); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",X0="uniform sampler2D map; uniform float cut, size, solid; varying vec2 t; varying float shade; void main() { vec2 p = t * size, s = floor(p + .5), w = max(fwidth(p), 1e-5); p = s + clamp((p - s) / w, -.5, .5); vec4 c = texture2D(map, p / size); if (c.a < cut) discard; gl_FragColor = vec4(c.rgb * shade, max(c.a, solid)); }";function $0(s,e,t,n,i){let r=new yi(s,e,e);r.magFilter=r.minFilter=Tt,r.colorSpace=yn,r.needsUpdate=!0;let a=(o,l,c)=>new sn({uniforms:{map:{value:r},cut:{value:o},size:{value:e},solid:{value:l},sun:t,lit:i},vertexShader:W0,fragmentShader:X0,toneMapped:!1,...c});return{map:r,low:a(.02,1),low_cut:a(.5,1,{side:Yt}),low_glass:a(.004,0,{transparent:!0,depthWrite:!1,...n?{side:Yt}:{}})}}var ja=class{constructor(e=document.createElement("canvas")){this.canvas=e;let t=this.r=new Ya({canvas:e,antialias:!0,alpha:!0,preserveDrawingBuffer:!0});t.setPixelRatio(1),t.setClearColor(0,0),t.toneMapping=rn,t.outputColorSpace=vi,this.w=this.h=0,this.max=Math.min(4096,t.capabilities.maxTextureSize),this.cam=new Nt(28,1.25,.01,30),this.scene=new bs}load(e){let t={tris:e.tris,sun:{value:e.view?.sun?new H(...e.view.sun).normalize():H0.clone()}},n=$0(e.px,e.S,t.sun,e.both,{value:new ze(e.view?.base??.78,e.view?.light??.32)}),i={},r=t.root=i.root=new gn;r.position.set(...e.nodes.root?.pivot||[0,0,0]);let a=h=>{if(i[h])return i[h];let d=e.nodes[h],u=a(d.parent),p=e.nodes[d.parent].pivot,g=i[h]=new gn;return g.position.set(...d.pivot.map((_,f)=>_-p[f])),u.add(g),g};for(let h of e.prims){let d=new Nn;d.setAttribute("position",new Ut(h.pos,3)),d.setAttribute("normal",new Ut(h.nrm,3)),d.setAttribute("uv",new Ut(h.uv,2)),d.setIndex(new Ut(h.idx,1));let u=new $t(d,n[h.set]);u.renderOrder=h.set==="low_glass"?3:2,u.frustumCulled=!1,a(h.node).add(u)}r.updateMatrixWorld(!0);let o=new Dn().setFromObject(r);t.centre=o.getCenter(new H),t.size=o.getSize(new H).length()||.1;let l=o.min.y<-.01;if(t.el=l&&o.max.y<.012&&o.min.z<-.012?-24:e.view?.el??20,t.el<0&&(t.sun.value.y*=-1),t.mats=n,t.group=new gn,t.group.add(r),e.ground&&!l){let{px:h,n:d,w:u,d:p}=e.ground,g=new Uint8Array(d*d*4);for(let m=0;m<d*d;m++)g[m*4+3]=h[m]*.8;let _=t.floor=new yi(g,d,d);_.magFilter=_.minFilter=Tt,_.needsUpdate=!0;let f=t.shadow=new $t(new Mi(1,1).rotateX(-Math.PI/2),new ji({map:_,color:0,transparent:!0,depthWrite:!1,toneMapped:!1}));f.scale.set(u,1,p),f.position.y=-t.size*.002,f.renderOrder=-2,t.group.add(f)}let c=t.points=[];return r.traverse(h=>{if(!h.isMesh)return;let d=h.geometry.attributes.position,u=Math.max(1,d.count/900|0);for(let p=0;p<d.count;p+=u)c.push(new H().fromBufferAttribute(d,p).applyMatrix4(h.matrixWorld))}),t}drop(e){e&&(e.group.removeFromParent(),e.group.traverse(t=>{t.geometry?.dispose(),t.material?.dispose()}),e.mats.map.dispose(),e.floor?.dispose())}aim(e,t,{yaw:n=0,pitch:i=0,fill:r=.74,zoom:a=1}){let o=this.cam,l=Math.tan(o.fov*Math.PI/360),c=new H,h=(p,g,_,f)=>{let m=p*Math.PI/180,y=g*Math.PI/180;o.position.set(_.x+Math.sin(m)*Math.cos(y)*f,_.y+Math.sin(y)*f,_.z+Math.cos(m)*Math.cos(y)*f),o.near=f*.03,o.far=f*6,o.aspect=t,o.updateProjectionMatrix(),o.lookAt(_),o.updateMatrixWorld()},d=t.toFixed(3)+r;if(e.fitted?.key!==d){let p=e.centre.clone(),g=e.size*2;for(let _=0;_<7;_++){h(-32,e.el,p,g);let f=9,m=-9,y=9,E=-9;for(let b of e.points)c.copy(b).project(o),f=Math.min(f,c.x),m=Math.max(m,c.x),y=Math.min(y,c.y),E=Math.max(E,c.y);let v=o.matrixWorld.elements;p.addScaledVector(c.set(v[0],v[1],v[2]),(f+m)/2*l*t*g).addScaledVector(c.set(v[4],v[5],v[6]),(y+E)/2*l*g),g*=Math.max((m-f)/2,(E-y)/2)/r}e.fitted={key:d,to:p,d:g}}let u=e.fitted;h(-32+n,Math.max(e.el<0?-80:-20,Math.min(e.el<0?20:85,e.el+i)),n||i?u.to.clone().lerp(e.centre,Math.min(1,(Math.abs(n)+Math.abs(i))/60)):u.to,u.d*a)}shot(e,t,n,i,r={}){let a=this.r,o=r.light?1:Math.max(1,Math.min(2,this.max/Math.max(n,i),Math.sqrt(9e6/(n*i)))),l=Math.round(n*o),c=Math.round(i*o);(this.w<l||this.h<c)&&(this.w=Math.max(l,this.w),this.h=Math.max(c,this.h),a.setSize(this.w,this.h,!1)),a.setViewport(0,0,l,c),this.aim(e,n/i,r),this.scene.add(e.group),e.shadow&&(e.shadow.visible=e.el+(r.pitch||0)>1),a.clear(),a.render(this.scene,this.cam),this.scene.remove(e.group),(t.width!==n||t.height!==i)&&(t.width=n,t.height=i);let h=t.getContext("2d");h.clearRect(0,0,n,i),h.imageSmoothingEnabled=!0,h.imageSmoothingQuality="high",h.drawImage(this.canvas,0,this.h-c,l,c,0,0,n,i)}};var q0=(s,e,t)=>s+(e-s)*t,Y0=(s,e,t,n,i,r,a)=>{let o=s[e]*t[n]+s[e+1]*t[n+1]+s[e+2]*t[n+2]+s[e+3]*t[n+3],l=1-i,c=i,h=o<0?-1:1;if(o*=h,o<.9995){let u=Math.acos(o),p=Math.sin(u);l=Math.sin(l*u)/p,c=Math.sin(c*u)/p}let d=0;for(let u=0;u<4;u++){let p=s[e+u]*l+t[n+u]*c*h;r[a+u]=p,d+=p*p}d=Math.sqrt(d)||1;for(let u=0;u<4;u++)r[a+u]/=d},lu=(s,e,t,n,i,r)=>{for(let a=0;a<r.length;a+=10){for(let o of[0,1,2,7,8,9])r[a+o]=q0(s[e+a+o],t[n+a+o],i);Y0(s,e+a+3,t,n+a+3,i,r,a+3)}return r};function Z0(s,e,t,n=new Uint8Array(t*t)){let i=new Float32Array(t*t).fill(9),r=t/e,a=t/2;for(let c=0;c<s.length;c+=9){let h=s[c]*r+a,d=s[c+3]*r+a,u=s[c+6]*r+a,p=a-s[c+2]*r,g=a-s[c+5]*r,_=a-s[c+8]*r,f=Math.min(s[c+1],s[c+4],s[c+7]),m=(d-h)*(_-p)-(u-h)*(g-p);if(Math.abs(m)<1e-9)continue;let y=Math.max(0,Math.floor(Math.min(h,d,u))),E=Math.min(t-1,Math.floor(Math.max(h,d,u))),v=Math.min(t-1,Math.floor(Math.max(p,g,_)));for(let b=Math.max(0,Math.floor(Math.min(p,g,_)));b<=v;b++)for(let M=y;M<=E;M++){let x=b*t+M;if(i[x]<=f)continue;let T=((M+.5-h)*(_-p)-(u-h)*(b+.5-p))/m,N=((d-h)*(b+.5-p)-(M+.5-h)*(g-p))/m;T>=-.1&&N>=-.1&&T+N<=1.1&&(i[x]=f)}}let o=new Float32Array(t*t),l=new Float32Array(t*t);for(let c=0;c<t*t;c++){let h=Math.max(0,1-Math.max(0,i[c])/.3);o[c]=h*h*.92}for(let c of[1,t,1,t]){for(let h=0;h<t*t;h++)l[h]=((o[h-2*c]||0)+2*(o[h-c]||0)+3*o[h]+2*(o[h+c]||0)+(o[h+2*c]||0))/9;[o,l]=[l,o]}for(let c=0;c<t*t;c++)n[c]=o[c]*255;return n}var Ka=class{constructor(e,t,n){this.o=e,this.m=t.moves;let i=this.g=e.root.children.find(h=>h.isMesh).geometry;this.stood=[i.attributes.position.array.slice(),i.attributes.normal.array.slice()],this.P=this.m.pos,this.N=this.m.nrm,this.F=new Float32Array(this.m.bones.length*10),this.from=null,this.clip=null,this.t=0,this.K=this.m.bones.map(()=>new Float64Array(12)),this.floor=new Uint8Array(this.m.n**2);let r=e.centre.constructor,a=this.m.reach,o=[];for(let h=0;h<a.length;h+=3)o.push(new r(a[h],a[h+1],a[h+2]));let l=o.reduce((h,d)=>h.min(d),o[0].clone()),c=o.reduce((h,d)=>h.max(d),o[0].clone());this.wide={points:[...e.points,...o],centre:l.add(c).multiplyScalar(.5)},this.near={points:e.points,centre:e.centre},this.frame(!0),n?.clip&&(this.clip=this.m.clips.find(h=>h.name===n.clip.name),this.t=n.t,this.step(0))}frame(e){Object.assign(this.o,e?this.wide:this.near,{fitted:null})}play(e){let t=this.m.clips.find(n=>n.name===e)||null;this.from=this.clip&&t?this.F.slice():null,this.fade=0,this.clip=t,this.t=0,t?this.step(0):this.stand()}stand(){let e=this.g.attributes;e.position.array.set(this.stood[0]),e.normal.array.set(this.stood[1]),this.sent()}step(e){let t=this.clip;if(!t)return;let n=this.F.length,i=t.keys.length/n-1;this.t+=e,!t.loop&&this.t>t.time+t.hold&&(this.from=this.F.slice(),this.fade=0,this.t=0);let r=(t.loop?this.t/t.time%1:Math.min(1,this.t/t.time))*i,a=Math.min(i-1,Math.floor(r));if(lu(t.keys,a*n,t.keys,(a+1)*n,r-a,this.F),this.m.bones.forEach((o,l)=>{if(o.snap)for(let c of[7,8,9])this.F[l*10+c]=t.keys[(r>=i?i:a)*n+l*10+c]}),this.from){this.fade+=e/.16;let o=Math.min(1,this.fade);o<1?lu(this.from,0,this.F,0,o*o*(3-2*o),this.F):this.from=null}this.bend(),this.sent()}bend(){let{bones:e,J:t,W:n}=this.m,i=this.F,r=this.K;e.forEach((h,d)=>{let u=d*10,p=i[u+3],g=i[u+4],_=i[u+5],f=i[u+6],m=i[u+7],y=i[u+8],E=i[u+9],v=h.up<0?null:r[h.up].at,b=v?e[h.up].at:[0,0,0],M=[(1-2*(g*g+_*_))*m,2*(p*g+_*f)*m,2*(p*_-g*f)*m,2*(p*g-_*f)*y,(1-2*(p*p+_*_))*y,2*(g*_+p*f)*y,2*(p*_+g*f)*E,2*(g*_-p*f)*E,(1-2*(p*p+g*g))*E,h.at[0]-b[0]+i[u],h.at[1]-b[1]+i[u+1],h.at[2]-b[2]+i[u+2]],x=r[d].at=v?M.map((T,N)=>{let I=N-N%3,P=N%3;return v[P]*M[I]+v[3+P]*M[I+1]+v[6+P]*M[I+2]+(I===9?v[9+P]:0)}):M;for(let T=0;T<9;T++)r[d][T]=x[T];for(let T=0;T<3;T++)r[d][9+T]=x[9+T]-x[T]*h.at[0]-x[3+T]*h.at[1]-x[6+T]*h.at[2]});let a=this.P,o=this.N,l=this.g.attributes.position.array,c=this.g.attributes.normal.array;for(let h=0,d=0;h<a.length;h+=3,d+=4){let u=a[h],p=a[h+1],g=a[h+2],_=o[h],f=o[h+1],m=o[h+2],y=0,E=0,v=0,b=0,M=0,x=0;for(let N=0;N<4;N++){let I=n[d+N];if(!I)break;let P=r[t[d+N]];y+=I*(P[0]*u+P[3]*p+P[6]*g+P[9]),E+=I*(P[1]*u+P[4]*p+P[7]*g+P[10]),v+=I*(P[2]*u+P[5]*p+P[8]*g+P[11]),b+=I*(P[0]*_+P[3]*f+P[6]*m),M+=I*(P[1]*_+P[4]*f+P[7]*m),x+=I*(P[2]*_+P[5]*f+P[8]*m)}l[h]=y,l[h+1]=E,l[h+2]=v;let T=Math.hypot(b,M,x)||1;c[h]=b/T,c[h+1]=M/T,c[h+2]=x/T}}sent(){let e=this.g.attributes,t=this.o.floor;if(e.position.needsUpdate=e.normal.needsUpdate=!0,!t)return;Z0(e.position.array,this.m.width,this.m.n,this.floor);let n=t.image.data;for(let i=0;i<this.floor.length;i++)n[i*4+3]=this.floor[i]*.8;t.needsUpdate=!0}};var Qa="grug.packshack.license.v1",cu="https://polysw.itch.io/pack-shack-license";var J0=()=>Math.floor(Date.now()/36e5),eo=class{constructor(e){this.base=e}load(){return this.ready||=["codes.js","license-table.js"].reduce((e,t)=>e.then(()=>new Promise((n,i)=>{let r=document.createElement("script");r.src=new URL(t,this.base).href,r.onload=n,r.onerror=()=>i(new Error("No "+t)),document.head.append(r)})),Promise.resolve()).then(()=>{this.table=atob(LICENSE.table)}).catch(e=>{throw this.ready=null,e})}async open(){let e;try{e=JSON.parse(localStorage.getItem(Qa)||"null")}catch{}if(e||=this.last,!e?.code||!Number.isInteger(e.hour))return null;await this.load();let t=J0()-e.hour;return t>=-1&&t<720&&PackCodes.match(e.code,this.table,LICENSE.first,e.hour)?e:null}async paste(e){await this.load();let t=PackCodes.find(e,this.table,LICENSE.first,Date.now());if(!t)return null;let n=this.last={code:PackCodes.clean(e),hour:t};try{localStorage.setItem(Qa,JSON.stringify(n))}catch{}return n}until(e){return new Date((e.hour+720)*36e5).toLocaleDateString("en-US",{month:"long",day:"numeric",year:"numeric"})}};var Mt=s=>String(s).replace(/[&<>"']/g,e=>"&#"+e.charCodeAt(0)+";"),dt=s=>`<svg class="ic" viewBox="0 0 16 16" aria-hidden="true">${Gt[s]}</svg>`,hu=s=>Mt(s[0].toUpperCase()+s.slice(1)),Dl=[400,320],uu=6,Nl="grug-studio-2",du=matchMedia("(prefers-reduced-motion:reduce)").matches,Ul=[["#9BE338","#1F1A17"],["#FFC833","#1F1A17"],["#4FD8C4","#1F1A17"],["#FF8FC2","#1F1A17"],["#2F4BE0","#fff"],["#6C00FF","#fff"],["#EF5023","#1F1A17"],["#2C7D46","#fff"],["#F4E6C8","#1F1A17"],["#BFD9F2","#1F1A17"]],fu=[["golden crown","#6C00FF"],["autumn maple tree","#BFD9F2"],["red toothpaste","#4FD8C4"],["popcorn sheep","#FF8FC2"],["open chest","#9BE338"]],pu=["red toothpaste","golden crown","red gem","strawberry ice cream","open chest","blue handheld console","rusty mailbox","retro cash register","skull coin","purple crystal","red padlock","jade frog idol","heart pickup","autumn maple tree","gold ore","lava cliff","movie poster","pumpkin plant"];function j0(s,e={}){let t=new Fl(s,e);return t.start(),t}var Fl=class{constructor(e,t){this.o=t,this.box=e,this.base=t.base||document.baseURI,this.host=e.shadowRoot||e.attachShadow({mode:"open"}),this.host.innerHTML=`<style>:host{display:block;height:100%;position:relative}${rc}${ac}</style><div class="gs"><div class="bar"><div class="wrap"><a class="logo" href="#store" data-go="store" aria-label="Grug Digital marketplace"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 995 175" role="img" aria-label="Grug Digital"><path fill="#9BE338" d="M49.87499999999999 0H125.125A49.87499999999999 49.87499999999999 0 0 1 175 49.87499999999999V125.125A49.87499999999999 49.87499999999999 0 0 1 125.125 175H49.87499999999999A49.87499999999999 49.87499999999999 0 0 1 0 125.125V49.87499999999999A49.87499999999999 49.87499999999999 0 0 1 49.87499999999999 0Z"/><path fill="#1F1A17" d="M49 146.4C48.8 146.4 47.4 146.2 46 146.2L43.2 146.1L42.8 145.9C42.3 145.5 41.8 145.1 41.8 144.8C41.8 144.8 41.6 144.6 41.5 144.4C41.5 144.1 41.4 143.9 41.4 143.8C41.4 143.5 41.3 143.1 41.3 142.6C41.2 142.1 41.1 140.8 40.9 139.8C40.9 138.6 40.8 137 40.8 136.2C40.7 135 40.7 134.6 40.8 133C40.9 132.1 41.1 131 41.2 130.8C41.3 130.4 41.4 130.1 41.4 129.8C41.5 129.4 41.8 128.7 41.9 128.2C42 128.1 42.1 127.7 42.2 127.5C42.5 126.7 42.6 126.4 42.8 126.2C42.8 126.1 42.9 125.8 42.9 125.8C42.9 125.7 43.1 125.5 43.2 125.2C43.4 124.9 43.5 124.7 43.6 124.4C43.6 124.3 43.8 124.1 43.9 123.8C44 123.6 44.1 123.4 44.1 123.2C44.1 123.1 44.2 122.9 44.2 122.8C44.6 122.1 44.8 121.7 45.1 120.9C45.2 120.4 45.4 119.8 45.4 119.6C45.5 119.3 45.8 119 45.9 118.8C46 118.5 46.1 118.2 46.1 118.2C46.2 118 46.5 117.5 46.8 116.9C47.2 116.2 47.5 115.5 47.7 115.3C47.8 115.1 48 114.6 48.1 114.3C48.4 114 48.6 113.6 48.7 113.3C49.2 112.5 49.5 111.8 49.5 111.6C49.5 111.4 49.4 111.2 49.3 111C49.2 110.9 49.2 110.6 49.2 110.5C49.2 110.4 49.1 110.1 49 109.9C48.8 109.7 48.7 109.2 48.6 109C48.5 108.7 48.4 108.5 48.4 108.4C48.4 108.4 48.2 108.1 48.1 108C48 107.9 48 107.8 48 107.7C48 107.7 47.9 107.6 47.9 107.4C47.8 107.4 47.7 107.2 47.5 107.1C47.3 106.6 46.7 105.8 46.6 105.5C46.5 105.4 46.4 105.4 46.4 105.3C46.4 105.2 46.4 105.1 46.2 105.1C46.2 105 46 104.8 46 104.6C45.9 104.5 45.7 104 45.4 103.7C45.3 103.3 45.1 102.8 44.9 102.7C44.9 102.6 44.7 102.2 44.6 101.9C44.1 101.1 43.8 100 43.6 99.5C43.6 99.2 43.5 98.9 43.5 98.8C43.4 98.6 43.1 96.3 43.1 95.3C43.1 94 43.3 91.4 43.5 90.8C43.6 90.4 43.6 90.1 43.6 90C43.6 89.7 44.4 88.2 44.8 87.6C44.9 87.4 45.2 87.1 45.2 87C45.8 86.2 49.2 83.3 49.5 83.3C49.7 83.3 49.8 83.1 49.9 83C49.9 82.9 50.1 82.8 50.1 82.8C50.1 82.8 50.6 82.5 51.1 82.2C51.5 81.7 52.1 81.4 52.5 81.2C54 80.5 54.1 80.4 55.8 80.3C57.1 80.2 57.4 80.2 57.9 79.8C58.5 79.5 58.9 79 58.9 77.9C59 77.1 59.2 76.3 59.3 76.2C59.5 76.2 59.6 76.2 59.8 76.2C60.3 76.2 61 77 61.2 78.1C61.3 78.3 61.5 78.7 61.5 78.9C61.7 79.7 61.1 81.1 60.4 81.7C59.8 82.2 59.5 82.5 59.1 82.7C58.9 82.8 58.5 82.9 58.3 83C58.2 83.1 57.9 83.3 57.8 83.3C57.7 83.3 57.4 83.3 57.2 83.4C57 83.5 56.5 83.6 56.3 83.7C55.6 83.8 54.9 84.1 54.6 84.2C54.6 84.3 54.5 84.4 54.4 84.4C54.3 84.4 53.6 85.3 53.2 85.8C53.1 86.1 52.8 86.4 52.8 86.4C52.7 86.6 52.7 86.8 52.6 87C52.6 87.3 52.5 87.6 52.4 87.9C52.1 88.4 52.3 90.8 52.4 91.3C52.5 91.5 52.6 91.9 52.6 92.1C52.7 92.2 52.7 92.5 52.8 92.6C53 92.7 53 92.7 53 92.8C53 92.8 53.4 93.4 53.7 93.6C54 94 54.6 94.5 55 94.6C55.2 94.6 55.6 94.7 55.8 94.8C56.4 95 56.5 95.2 58 95.4C59.1 95.6 60.6 95.6 61.9 95.4C62.4 95.3 63 95.3 63.2 95.3C63.5 95.3 63.9 95.2 64.4 95C64.8 94.9 65.2 94.8 65.3 94.8C65.8 94.8 67.4 94.3 68.5 93.8C69.2 93.4 69.7 93.2 70.3 92.6C70.8 92.1 71.2 91.7 71.4 91.7C71.5 91.7 71.6 91.7 71.7 91.6C71.8 91.5 72.2 91.4 72.4 91.3C73 91.2 73.5 91 74 90.8C75.1 90.2 76.2 89.9 76.4 89.9C76.6 89.9 76.8 89.7 77 89.6C78 89.3 78.8 89 79.4 89C79.7 88.9 80.2 88.9 80.4 88.8C80.7 88.7 80.9 88.7 81.2 88.7C81.4 88.7 81.6 88.6 81.7 88.6C82.1 88.3 83.4 87.9 84.1 87.9C84.6 87.7 85.2 87.7 85.5 87.6C85.8 87.5 86.5 87.5 86.9 87.5C87.5 87.5 88.3 87.4 88.9 87.4C89.5 87.3 90.7 87.1 91.5 87.1C92.4 87 93.4 86.9 93.9 86.9C94.4 86.9 95.4 86.8 96.3 86.8C97.2 86.7 97.8 86.6 98 86.4C98.3 86.4 98.6 86.3 98.7 86.3C99 86.3 99.2 86.2 99.4 86.2C99.6 86.1 100.1 85.8 100.7 85.7C101.3 85.6 101.9 85.4 102 85.3C102.3 85.3 102.4 85.1 102.5 85.1C102.6 85.1 102.9 85.1 103.1 85C103.3 84.9 103.6 84.8 103.7 84.8C103.7 84.8 103.9 84.7 104 84.6C104.2 84.6 104.5 84.3 104.9 84.2C105.9 83.6 107.2 82.2 108.6 79.8C109 79.4 109.6 78.2 109.7 77.8C109.7 77.7 109.8 77.4 109.9 77.1C110.5 75.4 110.8 72.5 110.5 69.8C110.5 68.7 110.4 67.7 110.3 67.4C110.3 67.2 110.2 66.9 110.1 66.5C109.9 65.7 109.6 65 109.1 64.4C108.9 64.1 108.4 63.4 108.2 62.8C107.8 62.3 107.5 61.7 107.3 61.3C107.2 61.1 107 60.7 106.9 60.6C106.7 60.3 106.6 60.1 106.2 59.5C105.9 59.1 105.3 58.5 105 58.4C104.5 58 104.4 58 104.2 57.8C104 57.7 103.8 57.5 103.1 57.2C103 57.1 102.7 57 102.5 56.8C102.4 56.7 102.1 56.6 102 56.6C101.9 56.5 101.7 56.4 101.6 56.2C101.4 56.1 100.4 55.7 99.9 55.3C99.7 55.3 99.4 55.2 99.4 55.1C99.3 54.9 99.2 54.9 99.1 54.9C99 54.9 98.7 54.8 98.5 54.7C98.3 54.6 97.9 54.5 97.8 54.4C97.5 54.2 97.3 54.1 97.2 54.1C97.1 54.1 96.6 54 96.4 54C95.8 53.8 94.5 53.5 92.6 53.3C92.2 53.2 90.9 53.1 89.9 53.1C87.9 52.9 87.4 52.9 86.9 52.7C86.8 52.6 86.6 52.6 86.3 52.6C86.1 52.6 85.6 52.5 85.3 52.4C84.8 52.2 84.3 52.2 84.2 52.2C84.1 52.2 83.9 52.1 83.6 52C83.4 51.9 83.2 51.8 83 51.8C82.9 51.8 82.6 51.6 82.3 51.5C82.1 51.4 81.7 51.2 81.6 51.1C81.4 50.9 80.9 50.6 80.3 50.2C79.6 49.6 77.9 47.8 77.4 47.2C77.1 46.9 76.9 46.6 76.8 46.5C76.6 46.1 76 45 76 44.8C76 44.8 75.8 44.6 75.7 44.2C75.5 43.9 75.5 43.6 75.5 41.9C75.5 40.3 75.5 40 75.7 39.3C75.8 38.8 76 38.3 76 38.2C76 38 76 37.7 76.1 37.5C76.2 37.4 76.2 37 76.3 36.9C76.4 36.3 76.8 35.5 76.9 35.4C77 35.2 77 35.1 77 35C77 34.9 77.5 34 77.6 33.8C77.7 33.8 77.7 33.7 77.9 33.6C78 33.2 79 31.9 79.5 31.5C79.9 31.1 80.7 30.4 81.4 29.9C81.5 29.8 81.9 29.7 82.1 29.6C82.2 29.6 82.8 29.5 83.2 29.4C84.2 29 84.5 28.9 85.6 28.8C86.1 28.8 86.9 28.6 87.2 28.6C88 28.4 91.9 28.5 92.9 28.8C93.4 28.9 93.9 28.9 94.1 28.9C94.4 28.9 94.7 29 95.1 29.1C96 29.4 97.1 29.6 97.9 29.7C98.3 29.7 98.7 29.8 98.8 29.9C99 29.9 99.4 30.1 99.8 30.1C100.3 30.2 100.9 30.2 101.1 30.3C101.3 30.4 101.7 30.4 101.8 30.4C102.1 30.4 103.1 30.8 103.8 31C104 31.1 104.3 31.2 104.4 31.2C104.4 31.2 104.6 31.4 104.9 31.5C105.7 31.8 106.2 32.1 106.3 32.1C106.4 32.1 106.6 32.1 106.9 32.2C107.5 32.5 108 32.8 108.2 32.8C108.3 32.8 108.5 32.9 108.6 33C108.9 33.1 109.2 33.2 109.5 33.4C109.7 33.5 109.9 33.6 109.9 33.6C110.1 33.6 110.3 33.7 110.6 34C111.3 34.4 111.7 34.7 111.9 34.8C112.4 35 112.6 35.1 113 35.5C113.2 35.7 113.6 36 113.8 36.1C114.1 36.2 114.4 36.4 114.5 36.7C115.5 37.4 116.5 38.2 116.7 38.2C116.7 38.2 117.4 38.7 117.6 38.9C117.6 38.9 117.8 39 118.1 39.3C118.3 39.4 118.9 39.7 119.3 40.2C119.7 40.6 120.1 40.9 120.2 40.9C120.2 40.9 120.3 41.1 120.4 41.3C120.5 41.5 120.8 41.7 121 42C121.1 42.1 121.5 42.6 121.7 42.8C122 43.2 122.2 43.5 122.3 43.5C122.4 43.7 122.6 44 122.8 44.4C122.9 44.6 123 44.7 123 44.7C123.1 44.7 123.4 45.2 123.6 45.6C123.7 45.6 123.9 46 124 46.1C124.2 46.6 124.7 47.5 124.9 48.1C125.4 49.2 125.6 49.5 126.1 50.2C126.6 50.8 126.7 51.2 126.7 51.2C126.7 51.3 126.8 51.5 126.9 51.6C127 51.8 127.2 52.1 127.2 52.5C127.2 52.7 127.4 53.1 127.5 53.4C128.1 54.5 128 54.2 129 55.8C129.3 56 129.5 56.4 129.5 56.5C129.6 56.6 129.7 57 129.9 57.2C130.1 57.4 130.2 57.8 130.2 58.2C130.3 58.7 130.3 59.2 130.5 59.3C130.6 59.7 130.7 60 130.9 61C130.9 61.2 131 61.6 131.2 61.8C131.3 62 131.3 62.4 131.4 62.6C131.4 62.7 131.5 63 131.6 63.2C132 64 132.1 64.4 132.1 64.6C132.1 64.6 132.2 64.9 132.3 65.1C132.5 65.3 132.6 65.6 132.6 65.7C132.6 65.8 132.6 66 132.7 66.3C132.8 66.6 132.9 67.1 133.1 67.4C133.3 68.6 133.3 69.1 133.5 69.7C133.5 70 133.6 70.8 133.8 71.3C133.9 71.8 134 72.5 134 72.8C134.1 73.5 134.3 77.8 134.2 80.5C134.2 83.5 134.1 88.1 134 88.3C133.9 88.4 133.9 90.3 133.8 93.5C133.8 97.5 133.6 98.6 133.5 99.1C133.5 99.4 133.4 100.1 133.3 100.6C133.2 101.8 132.9 102.5 132.8 103.2C132.7 103.4 132.6 103.9 132.6 104.1C132.5 104.4 132.3 104.8 132.2 105.3C131.9 106 131.4 108.4 131.4 109C131.4 109.1 131.3 109.3 131.3 109.4C131.2 109.6 131 109.8 131 109.9C130.9 110.1 130.8 110.5 130.8 110.7C130.5 111.6 130.2 112.5 130.2 112.6C130.2 112.7 130.1 113.1 130 113.3C130 113.6 129.9 113.8 129.9 113.9C129.9 114 129.7 114.3 129.7 114.4C129.6 114.5 129.5 114.9 129.4 115.1C129.4 115.6 129 116.4 128.8 116.8C128.8 117 128.7 117.2 128.7 117.3C128.7 117.5 128.6 117.7 128.5 117.9C128.3 118.2 128.3 118.4 128.3 118.4C128.3 118.5 128.2 118.8 128.1 119C128 119.2 127.9 119.5 127.9 119.7C127.9 119.8 127.9 120.2 127.7 120.4C127.4 121.2 127.3 121.6 127.2 121.9C127 122.5 126.8 123.4 126.6 123.8C126.4 124.1 126.2 124.4 126.2 124.8C125.9 125.4 125.6 126.1 125.5 126.3C125.4 126.4 125.4 126.5 125.3 126.7C125.3 126.8 125 127.1 125 127.2C124.9 127.5 124.8 127.7 124.8 127.8C124.8 127.8 124.7 128.1 124.6 128.3C124.4 128.4 124.4 128.7 124.4 128.8C124.4 128.9 124.3 129.1 124.2 129.4C124.1 129.6 124.1 129.8 124 130C124 130 124 130.2 123.9 130.4C123.7 130.7 123.6 130.9 123.6 130.9C123.6 131 123.5 131.1 123.5 131.3C123.3 131.4 123.3 131.6 123.3 131.8C123.3 132.1 123.1 132.3 122.9 132.6C122.8 132.8 122.6 133.1 122.6 133.3C122.4 133.4 122.3 133.5 122.2 133.6C122.2 133.7 122.1 134 122.1 134.1C122.1 134.1 122 134.3 121.8 134.4C121.7 134.4 121.7 134.7 121.7 134.7C121.7 135 121 136.4 120.7 136.7C120.5 136.9 119.7 138.2 119.7 138.5C119.7 138.6 119.5 139.2 119 140C118.9 140.1 118.7 140.5 118.5 140.7C118.2 141.5 117.7 142.2 117.5 142.7C117.4 142.9 117.1 143.2 117 143.3C116.9 143.6 115.7 144.7 115.4 144.9C115.2 145.1 115 145.2 114.9 145.2C114.2 145.6 112.4 145.8 107.7 145.8C102.7 145.9 99.3 145.8 98.6 145.5C98.3 145.4 97.9 145.3 97.9 145.3C97.8 145.3 97.5 145.2 97.4 145.1C97.3 145.1 97.2 144.9 97.1 144.9C97.1 144.9 96.8 144.8 96.7 144.6C96.4 144.1 96.1 142.9 96.1 140.9C96.1 139.5 96.1 139.3 95.9 139C95.8 138.9 95.7 138.7 95.7 138.6C95.5 138.3 95.4 138.1 95.3 137.9C95.1 137.6 95 137.4 95 137.3C94.8 137.2 94.7 136.9 94.5 136.7C94.4 136.4 94.1 136.1 94.1 136C94 135.7 93.9 135.5 93.8 135.3C93.5 135 93.4 134.8 93.3 134.6C93.2 134.3 93.1 134.2 92.5 133.3C91.2 131.4 89.8 129.7 89.1 129.4C88.9 129.4 88.6 129.1 88.3 129C88 128.8 87.6 128.7 87.5 128.7C87.3 128.7 87.2 128.5 87.1 128.4C86.8 128.3 85.9 128.1 85.2 128C84.8 127.8 84.2 127.8 83.7 127.7C82.7 127.5 80.8 127.6 79.5 128.1C79.3 128.2 79 128.2 78.8 128.2C78.7 128.2 78.4 128.3 78.3 128.4C78.2 128.4 77.9 128.5 77.6 128.5C77.4 128.7 77 128.8 76.8 128.8C76.6 128.9 76.2 129 76.1 129C76 129 75.8 129.1 75.6 129.3C75.4 129.4 75.1 129.4 75.1 129.4C74.8 129.4 73.4 130.2 72.5 130.8C71.8 131.4 70.4 132.7 69.9 133.3C69.4 134.1 69 134.9 68.9 135.6C68.9 136.1 68.9 136.4 68.8 136.4C68.7 136.6 68.5 136.8 68.5 137.2C68.5 137.4 68.4 137.6 68.3 137.6C68.3 137.7 68.3 138 68.2 138.2C68.2 138.6 67.8 139.2 67.2 140.2C67.1 140.5 67 140.8 67 140.8C67 140.9 66.9 141.2 66.8 141.4C66.6 141.6 66.6 141.9 66.6 142C66.6 142.2 66.2 143.5 65.9 143.9C65.6 144.2 64.9 144.7 64.3 145.1C63.6 145.3 62.9 145.5 61.6 145.8C61.2 145.9 60.9 145.9 60.6 146C60.4 146 59.5 146.1 58.6 146.2C57.7 146.2 56.9 146.4 56.5 146.4C55.9 146.5 49.3 146.5 49 146.4Z"/><path style="fill:var(--word)" d="M502 172.7C500.8 172.6 499.4 172.4 498.8 172.3C498.3 172.1 497 171.9 496 171.8C494.9 171.6 493.5 171.3 492.8 171.1C490.5 170.4 487.8 169.5 486.8 169.1C484.5 168.1 483.1 167.4 483 167.2C482.9 167.2 482.2 166.7 481.4 166.2C480.6 165.8 479.8 165.3 479.6 165.2C479.4 165 478 163.9 476.8 163.1C475.8 162.3 470 156.4 470 156.2C470 155.9 471.7 153.6 472.5 152.7C473.4 151.8 475.6 149.2 477.2 147.2C478.2 146 479.2 144.8 479.4 144.5C480.1 143.8 482.3 141.2 482.7 140.7C482.9 140.4 483.3 139.9 483.7 139.5C484 139.2 484.5 138.6 484.7 138.3C484.9 138 485.2 137.8 485.3 137.8C485.4 137.8 486.4 138.7 487.6 139.9C490.1 142.6 494.1 145.8 495.8 146.5C496.1 146.7 496.8 147 497.3 147.3C497.8 147.5 498.5 147.8 498.9 147.8C499.2 147.8 499.9 147.9 500.4 148.1C501.5 148.6 507.9 149.5 509.9 149.5C510.7 149.5 512.3 149.3 513.6 149.1C518.5 148.3 522.4 145.7 525.1 141.4C525.8 140.3 526.7 138.4 526.7 138.1C526.8 137.9 527 137.3 527.2 136.8C527.8 135.8 527.9 135.1 527.5 134.9C527.4 134.8 526.4 135.4 525.4 136.2C524.4 137 523.1 137.9 522.5 138.2C519.9 139.6 519.5 139.8 519.1 139.8C518.8 139.8 518.3 139.9 517.9 140.2C516.3 141 513.1 141.4 507.8 141.4C502.5 141.4 500.2 141.1 497.4 140.2C496.6 140 495.7 139.8 495.4 139.7C495.1 139.7 494.4 139.5 493.9 139.2C493.3 139 492.7 138.8 492.4 138.8C492.2 138.8 491.7 138.6 491.4 138.3C490.7 137.9 488 136.4 486.9 135.9C486.4 135.7 485.9 135.3 485.8 135.1C485.6 134.9 485.3 134.8 485.1 134.8C485 134.8 484.6 134.5 484.4 134.2C484.1 134 483.8 133.8 483.6 133.8C483.2 133.8 477.2 127.8 476 126.2C474.5 124.4 472.7 121.5 471.7 119.4C471.2 118.3 470.5 117 470.2 116.5C470 115.9 469.8 115.3 469.8 115.1C469.8 114.9 469.6 114.3 469.4 113.9C468.9 112.9 468.3 110.8 468 108.9C467.8 108 467.6 106.4 467.3 105.3C466.9 102.8 466.8 96.7 467.2 94C467.4 93 467.6 91.3 467.8 90.2C467.9 89.2 468.2 87.9 468.3 87.2C468.5 86.6 468.9 85.3 469.2 84.4C469.5 83.4 470 82.2 470.2 81.6C470.5 81.1 471.1 79.9 471.5 79C472.2 77.4 474.6 73.5 475.3 72.8C475.5 72.5 476.2 71.6 476.9 70.8C478.7 68.4 481.6 65.6 483.8 64.2C484.1 64 484.6 63.6 485 63.3C485.4 63 485.8 62.8 485.9 62.8C486.1 62.8 486.4 62.5 486.6 62.2C486.9 62 487.3 61.8 487.5 61.8C487.8 61.8 488 61.6 488.1 61.5C488.2 61.3 489.5 60.7 492.6 59.3C493.2 59 494 58.8 494.2 58.7C494.4 58.7 495.1 58.5 495.6 58.2C496.2 58 496.9 57.8 497.3 57.8C497.6 57.8 498.6 57.5 499.5 57.2C500.9 56.8 501.8 56.7 506.8 56.7C509.8 56.7 512.9 56.8 513.5 57C517 57.7 518.2 58 518.9 58.4C519.3 58.6 519.8 58.8 520.1 58.8C520.5 58.8 524 60.5 525 61.3C525.3 61.5 526.2 62.2 526.9 62.8C527.6 63.3 528.4 63.7 528.5 63.6C528.7 63.5 528.8 62.6 528.7 61.2C528.7 59.5 528.8 58.9 529 58.7C529.2 58.6 534.6 58.5 540.9 58.5C550.4 58.5 552.5 58.6 552.7 58.9C553.1 59.3 553.1 132.8 552.8 137.1C552.6 138.6 552.4 140.5 552.1 141.4C551.9 142.2 551.8 143.1 551.8 143.4C551.8 144.1 550.2 148.7 549.4 150.1C549.3 150.4 549.1 150.8 549 151C547.3 154.7 544 159.2 541 161.9C540.6 162.3 540 162.8 539.8 163C538.7 164 535.3 166.5 534.5 166.8C534 167.1 533.1 167.5 532.5 167.8C530.6 168.8 528.7 169.6 526.8 170.2C525.7 170.6 524.3 171 523.6 171.3C522.9 171.5 522.1 171.8 521.8 171.8C521.5 171.8 520.3 172 519.2 172.2C517.5 172.6 515.9 172.7 510.6 172.8C507.1 172.9 503.2 172.9 502 172.7ZM746 172.7C744.8 172.6 743.4 172.4 742.8 172.3C742.3 172.1 741 171.9 740 171.8C739 171.6 737.5 171.3 736.8 171.1C734.5 170.4 731.8 169.5 730.8 169.1C728.5 168.1 727.1 167.4 727 167.2C726.9 167.2 726.2 166.7 725.4 166.2C724.6 165.8 723.8 165.3 723.6 165.2C723.4 165 722 163.9 720.8 163.1C719.8 162.3 714 156.4 714 156.2C714 155.9 715.7 153.6 716.5 152.7C717.4 151.8 719.6 149.2 721.2 147.2C722.2 146 723.2 144.8 723.4 144.5C724.1 143.8 726.3 141.2 726.7 140.7C726.9 140.4 727.3 139.9 727.7 139.5C728 139.2 728.5 138.6 728.7 138.3C728.9 138 729.2 137.8 729.3 137.8C729.4 137.8 730.4 138.7 731.6 139.9C734.1 142.6 738.1 145.8 739.8 146.5C740.1 146.7 740.8 147 741.3 147.3C741.8 147.5 742.5 147.8 742.9 147.8C743.2 147.8 743.9 147.9 744.5 148.1C745.5 148.6 751.9 149.5 753.9 149.5C754.7 149.5 756.3 149.3 757.6 149.1C762.5 148.3 766.4 145.7 769.1 141.4C769.8 140.3 770.7 138.4 770.7 138.1C770.8 137.9 771 137.3 771.2 136.8C771.8 135.8 771.9 135.1 771.5 134.9C771.4 134.8 770.4 135.4 769.4 136.2C768.4 137 767.1 137.9 766.5 138.2C763.9 139.6 763.5 139.8 763.1 139.8C762.8 139.8 762.3 139.9 761.9 140.2C760.3 141 757.1 141.4 751.8 141.4C746.5 141.4 744.2 141.1 741.4 140.2C740.6 140 739.7 139.8 739.4 139.7C739.1 139.7 738.4 139.5 737.9 139.2C737.3 139 736.7 138.8 736.4 138.8C736.2 138.8 735.7 138.6 735.4 138.3C734.7 137.9 732 136.4 730.9 135.9C730.4 135.7 729.9 135.3 729.8 135.1C729.6 134.9 729.3 134.8 729.1 134.8C729 134.8 728.6 134.5 728.4 134.2C728.1 134 727.8 133.8 727.6 133.8C727.2 133.8 721.2 127.8 720 126.2C718.5 124.4 716.7 121.5 715.7 119.4C715.1 118.3 714.5 117 714.2 116.5C714 115.9 713.8 115.3 713.8 115.1C713.8 114.9 713.6 114.3 713.4 113.9C712.9 112.9 712.3 110.8 712 108.9C711.8 108 711.6 106.4 711.3 105.3C710.9 102.8 710.8 96.7 711.2 94C711.4 93 711.6 91.3 711.8 90.2C711.9 89.2 712.2 87.9 712.4 87.2C712.5 86.6 712.9 85.3 713.2 84.4C713.5 83.4 714 82.2 714.2 81.6C714.5 81.1 715.1 79.9 715.5 79C716.2 77.4 718.6 73.5 719.3 72.8C719.5 72.5 720.2 71.6 720.9 70.8C722.7 68.4 725.6 65.6 727.8 64.2C728.1 64 728.6 63.6 729 63.3C729.4 63 729.8 62.8 729.9 62.8C730.1 62.8 730.4 62.5 730.6 62.2C730.9 62 731.3 61.8 731.5 61.8C731.8 61.8 732 61.6 732.1 61.5C732.2 61.3 733.5 60.7 736.6 59.3C737.2 59 738 58.8 738.2 58.7C738.4 58.7 739.1 58.5 739.6 58.2C740.2 58 740.9 57.8 741.3 57.8C741.6 57.8 742.6 57.5 743.5 57.2C744.9 56.8 745.8 56.7 750.8 56.7C753.8 56.7 756.9 56.8 757.5 57C761 57.7 762.2 58 762.9 58.4C763.3 58.6 763.8 58.8 764 58.8C764.5 58.8 768 60.5 769 61.3C769.3 61.5 770.2 62.2 770.9 62.8C771.6 63.3 772.4 63.7 772.5 63.6C772.7 63.5 772.8 62.6 772.7 61.2C772.7 59.5 772.8 58.9 773 58.7C773.2 58.6 778.6 58.5 784.9 58.5C794.4 58.5 796.5 58.6 796.7 58.9C797.1 59.3 797.1 132.8 796.8 137.1C796.6 138.6 796.4 140.5 796.1 141.4C795.9 142.2 795.8 143.1 795.8 143.4C795.8 144.1 794.2 148.7 793.4 150.1C793.3 150.4 793.1 150.8 793 151C791.3 154.7 788 159.2 785 161.9C784.5 162.3 784 162.8 783.8 163C782.7 164 779.3 166.5 778.5 166.8C778 167.1 777.1 167.5 776.5 167.8C774.6 168.8 772.7 169.6 770.8 170.2C769.7 170.6 768.3 171 767.6 171.3C766.9 171.5 766.1 171.8 765.8 171.8C765.5 171.8 764.3 172 763.2 172.2C761.5 172.6 759.9 172.7 754.6 172.8C751 172.9 747.2 172.9 746 172.7ZM277.4 142.7C275.1 142.7 273.2 142.5 273.1 142.4C272.9 142.3 271.7 142.1 270.3 141.9C269 141.7 267.4 141.3 266.9 141.1C266.3 140.9 265.6 140.8 265.2 140.8C264.9 140.7 264.2 140.5 263.6 140.2C263.1 140 262.5 139.8 262.3 139.8C262.1 139.8 261.5 139.5 260.8 139.2C260.2 138.9 259.2 138.5 258.6 138.2C256.2 137.2 253.4 135.7 252.8 135.2C252.6 135 252.1 134.7 251.8 134.5C250.9 134.1 250.3 133.8 249 132.7C248.4 132.2 247.6 131.7 247.2 131.4C244.5 129.8 238.1 123 235.2 118.9C234.9 118.4 234.5 117.8 234.3 117.6C234.1 117.4 233.9 117 233.8 116.7C233.6 116.4 233.2 115.6 232.8 115C232.3 114.4 231.9 113.7 231.8 113.5C231.8 113.3 231.2 112.1 230.6 110.8C229 107.5 229 107.5 228 104.6C227.6 103.3 226.4 98.6 226 96.6C225.7 95.1 225.2 87.9 225.2 85.7C225.3 82.8 225.9 76.3 226.4 74.6C226.6 73.8 226.8 72.6 227 72C227.4 70.1 228 68.2 228.4 67.3C228.6 66.9 228.8 66.4 228.8 66.2C228.8 65.7 231.7 59.6 232.9 57.6C233.2 57.1 233.6 56.5 233.7 56.2C233.8 56 234.2 55.4 234.6 54.9C234.9 54.3 235.7 53.3 236.2 52.6C236.7 51.8 237.4 50.8 237.8 50.3C239.4 48.5 245.9 42.1 247 41.4C247.6 41 248.6 40.3 249.1 39.8C249.7 39.4 250.5 38.9 250.9 38.7C251.3 38.4 252 38 252.4 37.8C253.3 37.1 254.7 36.4 255.5 36C255.8 35.8 257 35.3 258.1 34.7C259.2 34.2 260.2 33.8 260.3 33.7C260.5 33.7 261.1 33.5 261.6 33.2C262.2 33 262.8 32.8 263 32.8C263.2 32.7 263.8 32.5 264.4 32.2C264.9 32 265.6 31.8 266 31.8C266.3 31.8 266.9 31.6 267.5 31.4C268 31.1 269.3 30.8 270.4 30.6C271.5 30.4 273 30.1 273.9 30C275.8 29.7 289.1 29.6 291.2 30C295 30.5 297.2 31 298.2 31.3C298.8 31.6 299.5 31.8 299.8 31.8C300.1 31.8 300.8 32 301.3 32.2C301.8 32.5 302.4 32.8 302.6 32.8C302.8 32.8 303.5 33 304.2 33.3C305.8 34 308.3 35.2 308.8 35.5C309 35.6 309.3 35.8 309.5 35.9C310.5 36.3 314.2 38.8 315.4 39.8C315.8 40.1 316.8 41 317.6 41.7C319.4 43.3 323.8 48 323.8 48.4C323.8 48.6 323 49.4 322.1 50.2C321.2 51 320.2 51.8 320 52C319.8 52.2 318.6 53.2 317.4 54.2C316.2 55.3 315 56.3 314.7 56.5C314.5 56.7 313.6 57.5 312.8 58.2C311.9 59 311 59.8 310.8 60C310.5 60.2 309.6 61 308.7 61.7C307.8 62.5 306.9 63.3 306.7 63.5C306 64.2 305.3 64.1 304.3 63C303.2 61.9 299.9 59.1 298.9 58.4C296 56.5 293.6 55.5 289.1 54.4C287.1 53.9 279.9 53.6 277.9 54C274 54.7 272.4 55 271.9 55.4C271.6 55.6 271.2 55.8 271 55.8C270.7 55.8 268.8 56.6 268 57C267.8 57.2 267.2 57.4 266.8 57.7C266.3 57.9 265.4 58.4 264.9 58.9C264.3 59.3 263.6 59.8 263.2 60C261.2 61.3 257.3 66.3 255.6 69.6C255 71 254.3 72.4 254.1 72.8C253.9 73.1 253.7 73.8 253.6 74.2C253.5 74.7 253.4 75.2 253.2 75.4C253.1 75.5 252.8 77 252.4 78.8C251.5 82.9 251.5 90 252.2 93.6C252.9 96.3 253.6 99 254.3 100.4C254.9 101.8 256.2 104.5 256.6 105.1C259 109.3 263.5 113.5 267.5 115.5C267.8 115.7 268.4 116.1 268.7 116.3C269 116.5 269.5 116.8 269.7 116.8C269.9 116.8 270.6 117 271.1 117.2C271.7 117.5 272.3 117.7 272.5 117.7C272.8 117.8 273.6 118 274.5 118.2C279 119.7 289.7 119.1 293.9 117.2C294.5 117 295.1 116.8 295.2 116.8C295.4 116.8 295.8 116.6 296.2 116.4C296.6 116.2 297.3 115.8 297.8 115.6C298.6 115.3 299.1 115 300.6 113.9C301.9 113 303.9 110.9 304.8 109.4C305.4 108.5 306 107.6 306.3 107.2C306.5 106.8 306.8 106.4 306.8 106.2C306.8 106 306.9 105.6 307.1 105.3C307.8 104.4 308.8 100.7 308.6 100.3C308.4 100 305.6 100 291.8 99.9C282.7 99.9 275.2 99.8 275.1 99.7C274.9 99.5 274.9 77 275.1 76.8C275.2 76.7 288.4 76.6 304.3 76.6C337.8 76.5 334 76.1 334.5 79.4C334.9 82 334.9 97.7 334.5 99.4C334.4 100.1 334.1 101.3 334 102.1C333.6 104.4 333.3 105.5 332.8 107.4C332.5 108.3 332 109.7 331.9 110.4C331.7 111.1 331.3 112 331.2 112.4C329.9 115.1 328.2 118.5 327.7 119.1C327.5 119.5 327.1 120.2 326.8 120.6C326 122.1 322.7 126.3 321 128C317.3 131.6 316 132.7 311.5 135.5C308.5 137.4 302.8 139.8 299.2 140.8C298.6 140.9 298 141.1 297.7 141.3C297.4 141.5 296.2 141.7 295.1 141.9C294 142.1 292.6 142.3 291.9 142.5C290.2 142.8 282.4 142.9 277.4 142.7ZM415.6 142.7C412.7 142.6 409.1 141.8 408.2 141.2C407.9 140.9 407.4 140.8 407.2 140.8C406.9 140.8 406.3 140.5 405.8 140.3C405.3 140 404.3 139.5 403.5 139.1C402.2 138.5 400.2 137 397.7 134.9C396.8 134.2 392.8 129.5 392.8 129.2C392.8 129 391.7 127.3 391.3 126.8C390.8 126.3 388.8 121.3 388.8 120.8C388.8 120.5 388.5 119.7 388.2 119C388 118.3 387.8 117.4 387.8 116.9C387.7 116.5 387.6 115.5 387.3 114.6C387 113.4 386.9 110.5 386.8 96.8L386.6 80.4L384.5 80.3C381.4 80.2 376.9 80.7 375.6 81.3C375 81.5 374.4 81.8 374.3 81.8C374 81.8 372.1 82.7 371.1 83.4C370 84.2 367.1 87.1 366.7 87.9C366.4 88.3 365.9 89.2 365.5 89.9C365.1 90.6 364.8 91.4 364.8 91.7C364.8 92 364.5 92.8 364.2 93.5C363.8 94.7 363.8 95.4 363.8 117.5C363.8 137.8 363.7 140.3 363.4 140.6C363 141 361.6 141 351.2 141C344.8 141 339.4 140.9 339.2 140.8C338.8 140.7 338.8 136.9 338.8 99.8C338.8 62.6 338.8 58.8 339.2 58.6C339.4 58.6 344.6 58.5 350.9 58.5C361.1 58.5 362.3 58.5 362.6 58.9C363 59.2 363 59.8 363 61.6C362.9 64.4 362.9 64.5 363.2 64.5C363.3 64.5 364.3 63.7 365.4 62.6C366.5 61.6 367.5 60.8 367.6 60.8C367.7 60.8 368.4 60.3 369.2 59.8C370 59.2 370.8 58.8 371 58.8C371.2 58.8 371.6 58.6 371.9 58.4C373.6 57.2 382 56.2 385.5 56.6C386.7 56.8 386.8 56.9 387.2 57.7L387.5 58.5L399.2 58.5C405.7 58.5 411.1 58.6 411.3 58.6C411.7 58.8 411.8 61.1 411.8 82.1C411.8 94.9 411.9 106.1 412 107C412.4 109.8 412.9 112.3 413.3 113.2C413.6 113.6 413.8 114.1 413.8 114.2C413.8 115 417 118.8 417.6 118.8C417.8 118.8 418.2 119 418.5 119.2C419.3 119.8 423 120.5 425.1 120.5C427.8 120.5 431.2 119.3 433.5 117.5C435.4 116.1 437.5 113 437.9 111.2C438 110.8 438.2 109.9 438.4 109.2C438.8 108.2 438.9 105.4 438.9 83.5C439 70 439.1 58.8 439.2 58.8C439.3 58.6 462.5 58.4 463.2 58.6L463.8 58.8L463.8 99.7C463.8 136.9 463.7 140.7 463.3 140.8C462.7 141.1 440.4 141 440 140.8C439.8 140.6 439.7 140 439.7 138.3C439.8 136.9 439.7 136 439.5 135.9C439.3 135.8 438.6 136.2 437.9 136.8C434.4 139.5 433.1 140.3 430.5 141.2C426.2 142.6 421.6 143.1 415.6 142.7ZM913.5 142.7C911.6 142.6 910 142.4 909.4 142.2C908.8 142 908 141.8 907.6 141.8C907.2 141.8 906.4 141.5 905.8 141.2C905.2 141 904.5 140.8 904.3 140.7C904.1 140.7 903.4 140.5 902.9 140.2C902.3 140 901.7 139.8 901.5 139.7C901.3 139.7 900.6 139.4 899.9 139C899.2 138.6 898.2 138.1 897.8 137.9C895.3 136.7 889.2 131.8 887.2 129.2C886.8 128.7 886.1 127.9 885.8 127.5C885.1 126.8 883.8 124.8 883.8 124.6C883.8 124.5 883.6 124.2 883.3 124C882.9 123.4 882.7 123.2 881.6 121C881.1 120.1 880.8 119.3 880.7 119.2C880.7 119 880.5 118.6 880.2 118.2C880 117.9 879.8 117.5 879.8 117.2C879.7 117 879.5 116.4 879.2 115.9C879 115.3 878.8 114.7 878.8 114.5C878.8 114.2 878.5 113.6 878.3 113C878 112.4 877.8 111.6 877.8 111.2C877.8 110.8 877.5 109.6 877.3 108.5C876.4 104.9 876.4 93.8 877.3 90.8C877.5 90.2 877.9 88.8 878.2 87.9C879.3 84.3 880.1 82.1 880.4 81.7C880.6 81.5 880.8 81.1 880.8 80.8L880.8 80.2L872.9 80.2C865.6 80.2 865 80.3 864.7 80.7C864.3 81.1 864.2 82.6 864.2 97.1C864.2 116.1 864.4 117.1 866.2 117.8C866.6 117.9 867.1 118.1 867.3 118.2C867.6 118.4 870 118.5 873 118.5C877.4 118.5 878.3 118.6 878.6 118.9C879 119.2 879 120.6 879 129.8C879 139.3 879 140.2 878.6 140.7C878.2 141 877.4 141.1 868.6 140.9C860 140.8 859 140.7 857.6 140.3C856.8 140 855.9 139.8 855.5 139.8C855.2 139.8 854.5 139.5 853.9 139.3C853.3 139 852.3 138.5 851.5 138.2C849.1 137.2 846.2 134.9 844.4 132.4C843.5 131.2 842.8 130.1 842.7 129.9C842.7 129.8 842.5 129.3 842.2 129C842 128.7 841.8 128.2 841.8 128.1C841.8 127.9 841.5 127.3 841.2 126.8C841 126.3 840.8 125.5 840.8 125.1C840.8 124.7 840.5 123.6 840.2 122.7C839.7 121.2 839.7 120.9 839.6 101.1C839.5 83.4 839.4 81.1 839.1 80.7C838.7 80.3 838.1 80.2 833.9 80.2C829.3 80.2 829 80.2 828.8 79.8C828.6 79.5 828.5 75.7 828.5 69.1C828.5 59.4 828.5 59 829 58.8C829.3 58.6 831.4 58.5 834.2 58.5C838.7 58.5 839 58.5 839.2 58C839.4 57.7 839.5 54.9 839.5 50.4C839.5 45 839.6 43.2 839.8 43.1C840 42.9 841.3 42.8 842.7 42.7C844.1 42.6 845.8 42.4 846.4 42.2C847 42.1 849 41.9 850.9 41.8C852.8 41.6 854.8 41.4 855.4 41.2C856.9 40.9 863.2 40.5 863.8 40.6C864.2 40.8 864.2 41.2 864.2 49.2C864.2 54.4 864.4 57.7 864.5 58C864.8 58.5 865.1 58.5 872.4 58.5C876.5 58.5 880.1 58.6 880.4 58.6C880.7 58.8 880.8 60 880.8 69.4C880.8 77.7 880.8 80 881.1 80C881.2 80 881.7 79.3 882.1 78.4C882.8 77 883.8 75.2 884.4 74.6C884.5 74.5 884.9 74 885.1 73.6C887.3 70.6 892.1 65.6 893.7 64.6C894 64.5 894.6 64.1 895.1 63.8C895.7 63.5 896.6 63 897.1 62.6C897.7 62.3 898.5 61.9 898.9 61.6C899.3 61.4 900.2 60.9 900.9 60.5C901.6 60.1 902.3 59.8 902.5 59.8C902.7 59.8 903.3 59.5 903.8 59.2C904.3 59 905 58.8 905.2 58.8C905.4 58.8 906 58.6 906.4 58.4C908.7 57.1 918 56.4 922.2 57C925.9 57.5 928.1 58 928.6 58.4C928.9 58.6 929.3 58.8 929.6 58.8C929.8 58.8 930.5 59 931 59.2C931.5 59.5 932.2 59.8 932.5 60C933.6 60.5 934.6 61.1 934.9 61.4C935.1 61.5 935.6 61.9 936.1 62.2C936.6 62.6 937.5 63.3 938.1 63.9C938.7 64.5 939.3 64.9 939.5 64.8C939.7 64.7 939.8 63.8 939.8 61.8C939.8 59.3 939.8 58.8 940.1 58.6C940.8 58.4 963.2 58.5 963.9 58.7L964.5 59L964.5 99.8L964.5 140.5L963.9 140.8C963.5 140.9 958.7 141 952.2 141C942.6 141 941 141 940.6 140.6C940 140.2 940 140 940 137.5C940 134.9 940 134.8 939.5 134.8C939.2 134.8 938.9 134.9 938.8 135.1C938.5 135.8 934.3 139 933 139.5C932.7 139.7 932.2 140 931.9 140.2C931.7 140.4 931.1 140.7 930.6 140.8C930 140.9 929.1 141.1 928.5 141.3C924.5 142.7 920.1 143.1 913.5 142.7ZM583.8 140.7C583.6 140.5 583.5 129.2 583.5 86.2C583.5 38.5 583.5 32 583.9 31.8C584.2 31.5 589.2 31.5 607.6 31.6C620.4 31.7 631.5 31.8 632.2 32C633 32.1 634.5 32.3 635.5 32.5C639.5 33.1 640.2 33.2 641.5 33.6C642.3 33.8 643.3 34.1 643.8 34.3C644.3 34.6 645 34.8 645.3 34.8C645.6 34.8 646.3 35 646.9 35.2C647.4 35.5 648.1 35.7 648.4 35.7C648.7 35.8 649 35.9 649.1 36C649.3 36.1 650.6 36.8 652 37.6C654.5 38.8 656.1 39.7 656.6 40.2C656.8 40.3 657.4 40.7 658 41.1C659.3 42 661.3 43.6 662.3 44.5C662.7 44.9 663.6 45.6 664.2 46.1C664.9 46.7 665.7 47.5 666.1 48.1C666.5 48.6 667.1 49.2 667.3 49.4C668.9 51.2 670.6 53.7 671.6 55.6C671.8 56 672.4 57 672.9 57.8C673.4 58.5 673.7 59.3 673.7 59.5C673.8 59.6 674 60.2 674.2 60.7C674.9 62 675.6 63.9 676.2 65.8C676.5 66.6 676.9 68 677.1 68.8C677.4 69.5 677.7 70.9 677.9 71.8C678.1 72.6 678.3 74 678.5 74.8C678.6 75.5 678.9 78.5 679.1 81.3C679.5 86.1 679.5 86.9 679.1 91.5C678.9 94.2 678.6 96.9 678.5 97.6C678.4 98.3 678.1 99.8 677.9 100.8C677.7 101.9 677.4 103 677.3 103.2C677.1 103.5 676.9 104.4 676.7 105.3C676.3 107 675.8 108.5 675.1 110C674.9 110.5 674.5 111.3 674.2 111.9C673.4 113.8 672.4 115.6 671.7 116.8C671.3 117.4 670.9 118.2 670.8 118.5C670.3 119.5 665.1 125.8 663.6 127.2C661.6 128.9 659.6 130.5 658.2 131.4C657.6 131.8 656.7 132.4 656.2 132.8C654.3 134.2 646.7 137.7 645.3 137.8C645.1 137.8 644.4 138 643.9 138.2C643.3 138.5 642.7 138.7 642.4 138.7C642.2 138.8 641.6 138.9 641.1 139.2C640.5 139.4 639.1 139.7 637.9 139.9C636.6 140.1 635.1 140.4 634.4 140.5C633.6 140.7 624.1 140.8 608.6 140.9C588.7 141 584.1 141 583.8 140.7ZM683.6 140.6L683 140.2L683 99.8L683 59.3L683.6 58.9C684 58.6 685.6 58.5 695.8 58.5C704.5 58.5 707.5 58.6 707.7 58.8C708.1 59.2 708.1 140.3 707.7 140.7C707.5 140.9 704.5 141 695.8 141C685.6 141 684 141 683.6 140.6ZM803.1 140.6C802.8 140.2 802.8 136.2 802.8 99.8C802.8 63.3 802.8 59.2 803.1 58.9C803.5 58.6 804.9 58.5 815.3 58.5C822.6 58.5 827.2 58.6 827.5 58.8C828 59 828 60.2 827.8 99.8C827.7 129.2 827.6 140.7 827.4 140.8C827.2 140.9 821.8 141 815.3 141C804.9 141 803.5 141 803.1 140.6ZM970.6 140.6L970 140.2L970 84.3C970 53.5 970.1 28.1 970.2 27.8L970.4 27.1L982.5 27.1C992 27 994.6 27.1 994.8 27.3C994.9 27.5 995 53 995 84C995 127.5 994.9 140.5 994.7 140.7C994.5 140.9 991.5 141 982.8 141C972.6 141 971 141 970.6 140.6ZM926.5 119.2C927.1 118.9 928 118.5 928.5 118.2C929.1 118 929.6 117.8 929.9 117.8C930.2 117.8 933.7 115.2 934.8 114C935.4 113.4 936.1 112.5 936.6 111.5C936.8 111.2 937 110.9 937.2 110.6C937.6 110.2 938.8 107.5 938.8 107.1C938.8 106.9 939 106.3 939.3 105.6C939.8 104.5 939.8 104 939.8 99.9C939.8 95.8 939.8 95.3 939.3 94.2C939 93.5 938.8 92.8 938.8 92.5C938.8 92.3 938.6 91.9 938.4 91.6C938.2 91.3 938 90.9 937.9 90.5C937.8 90.2 937.4 89.5 936.9 88.8C936.5 88.2 936 87.5 935.9 87.2C935.7 87 935.2 86.3 934.7 85.8C931.7 82.7 928.9 81.1 924.4 80.3C921.1 79.6 920.2 79.6 917 80.2C914.5 80.7 913.7 81 911.1 82.3C909.7 83 906.6 85.6 905.9 86.7C904.9 88.2 904.4 88.9 904.1 89.2C903.9 89.4 903.8 89.7 903.8 89.8C903.8 90 903.5 90.5 903.2 91.1C903 91.6 902.8 92.2 902.8 92.4C902.8 92.6 902.5 93.2 902.2 93.8C901.7 94.8 901.7 95.2 901.7 99.6C901.7 104 901.7 104.5 902.2 105.6C902.5 106.3 902.8 107 902.8 107.2C902.8 107.5 902.9 107.9 903.1 108.1C903.3 108.4 903.5 108.9 903.6 109.2C903.8 109.8 904 110.2 906 112.9C906.8 114 910.6 117.4 911.4 117.7C912 117.8 913.9 118.7 914.9 119.2C916.5 120.1 924.6 120.1 926.5 119.2ZM516 117.9C517.6 117.5 518.4 117.2 519.8 116.5C520 116.3 520.4 116.1 520.8 115.9C521.6 115.4 524.7 112.4 525.2 111.6C525.4 111.3 525.8 110.7 526.1 110.2C527.8 107.5 528.7 104.6 528.9 100.9C529.1 97.5 528.7 93.2 528.1 91.9C527.6 90.8 526.3 88 525.8 87.1C524.9 85.5 520.8 81.8 519.9 81.8C519.8 81.8 519.3 81.5 518.9 81.2C518.5 81 517.9 80.8 517.7 80.8C517.4 80.8 516.7 80.5 516.1 80.2C515 79.8 514.4 79.7 510.5 79.7C506.6 79.7 505.8 79.8 504.2 80.2C503.2 80.5 502.2 80.9 502 81C501.8 81.1 501.3 81.4 501 81.5C499.8 82.1 495.8 85.8 495.8 86.3C495.8 86.4 495.6 86.6 495.4 86.8C494.7 87.5 492.8 92 492.4 93.8C491.5 97.7 492 104 493.4 106.7C493.6 107 493.8 107.6 493.8 107.8C493.8 108.8 496.8 112.8 498.5 114.1C499.2 114.7 499.8 115.2 499.8 115.3C499.8 115.5 501.5 116.3 503.6 117.2C504.3 117.5 505.8 117.8 506.9 118C507.9 118.1 508.9 118.3 509 118.4C509.2 118.7 514.1 118.3 516 117.9ZM760 117.9C761.6 117.5 762.4 117.2 763.8 116.5C764 116.3 764.5 116.1 764.8 115.9C765.6 115.4 768.7 112.4 769.2 111.6C769.4 111.3 769.8 110.7 770.1 110.2C771.8 107.5 772.7 104.6 772.9 100.9C773.1 97.5 772.7 93.2 772.1 91.9C771.6 90.8 770.3 88 769.8 87.1C768.9 85.5 764.8 81.8 763.9 81.8C763.8 81.8 763.3 81.5 762.9 81.2C762.5 81 761.9 80.8 761.7 80.8C761.4 80.8 760.7 80.5 760.1 80.2C759 79.8 758.5 79.7 754.5 79.7C750.5 79.7 749.8 79.8 748.2 80.2C747.2 80.5 746.2 80.9 746 81C745.8 81.1 745.3 81.4 745 81.5C743.8 82.1 739.8 85.8 739.8 86.3C739.8 86.4 739.6 86.6 739.4 86.8C738.7 87.5 736.8 92 736.4 93.8C735.5 97.7 736 104 737.4 106.7C737.6 107 737.8 107.6 737.8 107.8C737.8 108.8 740.8 112.8 742.5 114.1C743.2 114.7 743.8 115.2 743.8 115.3C743.8 115.5 745.5 116.3 747.6 117.2C748.3 117.5 749.8 117.8 750.9 118C752 118.1 752.9 118.3 753 118.4C753.2 118.7 758.1 118.3 760 117.9ZM627 117.1C632.3 116.4 635.1 115.7 638.2 114.1C639.8 113.4 642.1 111.9 643.5 110.6C646 108.4 647.9 106 648.9 104C649.1 103.7 649.3 103.2 649.5 103C650.2 101.8 651.4 98.2 652.1 95.1C653.1 91.2 653.1 81.5 652.1 77.6C651 73.2 649.3 68.8 648.1 67.5C647.9 67.3 647.8 67 647.8 66.9C647.8 66.2 643.6 61.9 641.9 60.8C641.4 60.4 640.6 59.9 640.3 59.7C639 58.9 634.6 56.8 634.1 56.8C633.8 56.8 633 56.5 632.2 56.2C631.4 56 630.3 55.8 629.8 55.8C629.3 55.7 627.9 55.6 626.6 55.4C623.7 54.9 609.8 54.8 609.3 55.3C608.9 55.7 608.9 116.8 609.3 117.2C609.8 117.7 623.3 117.6 627 117.1ZM693 56.6C691.4 56.3 689.2 55.4 687.8 54.4C685.9 53.1 685.3 52.6 684.2 51.1C683.8 50.6 683.4 50 683.3 49.9C682.7 49.1 681.7 46.6 681.4 44.7C680.8 41.7 681.1 38.9 682.6 36C683.3 34.5 683.2 34.6 685.8 32C687.4 30.4 688.3 29.7 689.3 29.4C691.4 28.5 693.8 28 695.5 28C697 28 700.2 28.6 701.1 29C703.2 30 705.7 31.9 706.9 33.4C708.1 34.9 708.4 35.6 709.1 37.4C709.7 38.9 709.8 39.5 709.8 42.1C709.8 44.7 709.8 45.4 709.2 46.9C708.9 47.8 708.4 48.9 708.2 49.2C707.9 49.6 707.8 49.9 707.8 50.1C707.7 50.5 705.9 52.5 704.5 53.5C703.3 54.5 701 55.6 700 55.8C699.7 55.9 698.7 56.1 697.9 56.3C696.5 56.7 694.4 56.8 693 56.6ZM812.9 56.6C811.4 56.3 809 55.4 808.7 55.1C808.6 54.9 808.3 54.8 808.2 54.8C807.9 54.8 805.5 53 804.8 52.2C802.6 49.8 801 46.1 800.8 42.8C800.6 39.6 801.8 36.1 804 33.4C805.2 32 807.8 29.8 808.3 29.8C808.4 29.8 808.8 29.6 809 29.4C809.6 28.9 813.5 28 815.3 28C817.9 28 821.6 29.1 823.1 30.3C823.3 30.4 823.9 30.9 824.6 31.5C827.8 33.9 829.8 38 829.7 42C829.7 43.2 829.6 44.5 829.5 45C828.8 47.6 828.5 48.6 828.3 48.7C828.2 48.8 827.9 49.3 827.7 49.8C827 51.4 824.2 53.9 821.8 55.1C819 56.3 815 57 812.9 56.6Z"/></svg></a><div class="find"><form role="search">${dt("magnifying_glass")}<input class="q" type="search" autocomplete="off" spellcheck="false" enterkeyhint="search" aria-label="Search assets" placeholder="red toothpaste" role="combobox" aria-expanded="false" aria-controls="sug" aria-autocomplete="list"><button class="btn go" type="submit">Search</button></form><ul class="sug" id="sug" role="listbox" hidden></ul></div><nav class="nav"><a class="btn ask" href="#ask" data-go="ask">Ask</a><a class="btn cart" href="#cart" data-go="cart" ${t.onPick?"hidden":""}></a></nav></div></div><main class="wrap"></main><div style="height:60px"></div></div><div class="toast" role="status" hidden></div>`,this.root=this.$(".gs"),this.main=this.$("main"),this.q=this.$(".q"),this.lib=new Map,this.sheets=new Map,this.texts=new Map,this.seen=new Map,this.kept={},this.page="",this.salt="",this.jobs=new Set,this.past=[],this.tidy=[],this.store={cart:[]},this.license=new eo(new URL(t.license||"license/",this.base).href);try{this.store={...this.store,...JSON.parse(localStorage.getItem(Nl)||"{}")}}catch{}let n=matchMedia("(pointer:coarse)").matches&&Math.min(screen.width,screen.height)<820;this.threads=new er(r=>this.code(r),t.threads||Math.max(2,Math.min(n?3:8,(navigator.hardwareConcurrency||4)-(n?1:0)))),this.phone=n;let i=()=>{let r=t.theme||document.documentElement.dataset.theme;r?this.root.dataset.theme=r:delete this.root.dataset.theme};i(),new MutationObserver(i).observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme"]})}$(e,t=this.host){return t.querySelector(e)}$$(e,t=this.host){return[...t.querySelectorAll(e)]}url(e){return new URL(e,this.base).href}async file(e,t="json"){if(this.o.files)return this.o.files(e,t);let n=await fetch(this.url(e));if(!n.ok)throw new Error(e+" "+n.status);return n[t]()}code(e){return this.texts.has(e)||this.texts.set(e,this.file(`gens/${e}.js`,"text").then(t=>URL.createObjectURL(new Blob([t],{type:"text/javascript"})))),this.texts.get(e)}async start(){this.file("font.woff2","arrayBuffer").then(t=>new FontFace("Grug Studio Sans",t,{weight:"400 900"}).load()).then(t=>document.fonts.add(t)).catch(()=>{});let e;try{e=await this.file("catalog.json")}catch(t){console.error(t),this.main.innerHTML='<div class="top" style="margin-top:20px"><h1>Could not load</h1></div>';return}this.S=new Ys(e),this.packs=e.packs;try{this.draw=new ja}catch(t){console.error(t)}this.downloads=Promise.resolve(globalThis.claude?.use?.("downloads")).catch(()=>null),this.wire(),this.badge(),this.enter()}library(e){return this.lib.has(e)||this.lib.set(e,this.S.by[e].ready?(this.stock||=this.file("stock.json")).then(t=>{let n=t.kinds[e],i=n.rows.map(([r,...a],o)=>({k:e,seed:r,p:Object.fromEntries(n.keys.map((l,c)=>[l,a[c]])),ready:o}));return n.cover&&(i[n.cover[0]].cover=n.cover.slice(1)),(t.hero||[]).forEach(([r,a],o)=>{r===e&&(i[a].hero=o)}),i}).catch(()=>[]):Promise.resolve([])),this.lib.get(e)}async cover(e){let t=await this.library(e);return t.find(n=>n.cover)||t[0]}sheet(e){return this.sheets.has(e)||this.sheets.set(e,new Promise(async(t,n)=>{let i=new Image;i.onload=()=>t(i),i.onerror=n,i.src=this.o.files?await this.o.files(`pics/${e}.webp`,"url"):this.url(`pics/${e}.webp`)})),this.sheets.get(e)}work(e,t,n={}){let i=this.S.by[e.k],r=this.threads.job({pack:i.pack,op:t,wide:n.wide,prio:n.prio||0,progress:n.progress,q:{prop:i.prop,seed:e.seed,params:e.p,...n.q}});return this.jobs.add(r),r.done.finally(()=>this.jobs.delete(r)).catch(()=>{}),r}remember(e){this.seen.set(this.key(e),e),e.pic||e.ready!=null}key(e){return"item-"+e.k+"-"+e.seed+(e.q?"-"+e.q:"")}async*stream(e,t,n=new Set){yield*this.S.stream(e,t,n,i=>this.library(i))}async small(e,t={}){if(!e.p){let o=this.work(e,"roll",{prio:t.prio||0,q:{locks:e.locks||this.S.locks(this.S.parse((e.q||"").replace(/-/g," ")).kinds.find(l=>l.k.id===e.k)||{k:this.S.by[e.k],rules:[]},e.seed)}});t.job?.(o),e.p=await o.done}if(e.pic||e.ready!=null)return e;let n=this.work(e,"make",{prio:t.prio||0,q:{quick:!0}});t.job?.(n);let i=await n.done;if(!this.draw)return e;let r=this.draw.load(i),a=document.createElement("canvas");return this.draw.shot(r,a,...Dl),this.draw.drop(r),e.pic=a,e}async paint(e,t){let n=t.pic,i=0,r=0;!n&&t.thumb&&(n=new Image,n.src=t.thumb,await n.decode().catch(()=>{}),t.pic=n);let[a,o]=Dl,l=h=>{i=h%uu*a,r=Math.floor(h/uu)*o};if(!n&&t.ready!=null){let h=t.hero!=null?"hero":t.cover?"covers"+t.cover[0]:t.k;n=await this.sheet(h).catch(()=>null),t.hero!=null?(a*=2,o*=2,i=t.hero*a):l(t.cover?t.cover[1]:t.ready)}if(!n)return;e.width=a,e.height=o;let c=n===t.pic;e.getContext("2d").drawImage(n,i,r,c?n.width:a,c?n.height:o,0,0,a,o)}bold(e,t){let n=Zs(this.S.main(this.S.by[e.k],e.p)),i=0,r=-9;return Ul.forEach(([a],o)=>{if(o===this.lastBg)return;let l=Zs(a),c=Math.abs((l[0]-n[0]+540)%360-180),h=Math.min(1,c/90)*Math.min(1,n[1]/40)+Math.abs(l[2]-n[2])/70+hn(e.k+e.seed+o)%100/95;h>r&&(r=h,i=o)}),this.lastBg=i,Ul[i][0]}soft(e,t){let n=Zs(this.S.main(this.S.by[e.k],e.p));return n[1]<14&&n[2]<74?["#dfe6d2","#d5e2f0","#f1e3c4","#ead9ec"][t%4]:n[2]>78?this.bold(e):`hsl(${n[0]+[0,22,-20,8][t%4]} ${[52,60,48,40][t%4]}% ${[89,87,90,84][t%4]}%)`}card(e,t,n){let i=document.createElement("div");return i.className="card"+(e.p?"":" wait"),i.innerHTML=`<a><span class="pic"><canvas width="1" height="1" aria-hidden="true"></canvas></span><span class="t"></span><span class="d"></span></a><button class="sv" ${this.o.onPick?"hidden":""}></button>`,i.item=e,this.fill(i,t,n),i}fill(e,t,n){let i=e.item,r=this.$("a",e);if(!i.p){this.$(".pic",e).style.setProperty("--c","var(--soft)"),r.setAttribute("aria-busy","true");return}let a=this.S.by[i.k],o=this.S.title(a,i.p),l=n||this.key(i);n||this.remember(i),e.classList.remove("wait"),r.removeAttribute("aria-busy"),r.href="#"+l,r.dataset.go=l,this.$(".pic",e).style.setProperty("--c",typeof t=="function"?t(i):t),this.$(".t",e).textContent=o,this.$(".d",e).textContent=this.S.sub(a,i.p),this.mark(this.$(".sv",e),i,o),this.paint(this.$("canvas",e),i)}mark(e,t,n){let i=!!t.uid||!!this.inCart(t);e.innerHTML=t.uid?dt("cross"):dt(i?"checkmark":"plus"),e.setAttribute("aria-label",(i?"Remove ":"Add ")+n),t.uid?e.removeAttribute("aria-pressed"):e.setAttribute("aria-pressed",i)}feed(e,t,n,i=24){let r=this.$(".end",e.parentNode),a=!1,o=!1,l=0,c=0,h=this.page,d=performance.now(),u=new IntersectionObserver(_=>{_.some(f=>f.isIntersecting)&&p()},{root:this.root,rootMargin:"700px"}),p=async()=>{if(a||o)return;a=!0;let _=0,f=(this.$$(".card",e).length,i);for(;_<f&&!o;){let{value:m}=await t.next();if(o)return;if(m.live&&l>=24)break;let y=this.card(m,n);e.append(y),_++,c++,m.live&&(l++,this.small(m,{prio:1-c/1e4,job:E=>{y.job=E}}).then(()=>this.fill(y,n)).catch(E=>{E.message!=="stopped"&&(console.error(E),y.remove())}).finally(()=>{l--,e.dataset.ms=Math.round(performance.now()-d),l<6&&!o&&(u.unobserve(r),u.observe(r))}))}a=!1,e.dataset.shown=c,o||(u.unobserve(r),u.observe(r))};u.observe(r),p();let g=()=>{o=!0,u.disconnect(),this.$$(".card",e).forEach(_=>_.classList.contains("wait")&&_.job?.stop())};return this.tidy.push(g),g}arrows(e){return`<span class="arr"><button class="btn sq" data-roll="-1" data-for="${e}" aria-label="Previous">${dt("arrow_left")}</button><button class="btn sq" data-roll="1" data-for="${e}" aria-label="Next">${dt("arrow_right")}</button></span>`}async first(e,t="front"){let n=this.S.parse(e),i=this.stream(n,t),{value:r}=await i.next();return r.live?null:r}async front(){let e=this.page;this.q.value="";let t=this.S,n=Object.entries(t.themes).map(([a,o])=>[a,o.filter(l=>t.by[l]?.ready)]).filter(a=>a[1].length>2);this.main.innerHTML=`<div class="pills">${pu.filter(a=>!t.parse(a).off.length&&!t.parse(a).miss.length).map(a=>`<a class="pill" href="#search-${wt(a)}" data-go="search-${wt(a)}">${dt("magnifying_glass")}${a}</a>`).join("")}</div><div class="hero"></div>
    <section><div class="head"><h2>Browse</h2>${this.arrows("tiles")}</div><div class="row" data-id="tiles">${t.groups.filter(a=>t.kinds.some(o=>o.group===a&&o.ready)).map((a,o)=>{let l=Ul[[4,6,1,0,3,8,2,7,9,5][o%10]],c=t.kinds.filter(d=>d.group===a&&d.ready),h=c[hn(a)%c.length];return`<a class="tile" href="#search-${wt(a)}" data-go="search-${wt(a)}" data-kind="${h.id}" style="--c:${l[0]};--o:${l[1]}"><span class="pic"><canvas width="1" height="1" aria-hidden="true"></canvas></span><b>${Mt(a)}</b></a>`}).join("")}</div></section>
    ${n.map(([a],o)=>`<section><div class="head"><h2><a href="#search-${wt(a)}" data-go="search-${wt(a)}">${Mt(a)}</a></h2>${this.arrows("th"+o)}</div><div class="row" data-id="th${o}"></div></section>`).join("")}
    <section><div class="head"><h2>Everything</h2></div><div class="grid"></div><div class="end"></div></section>`;let i=this.$(".hero",this.main);for(let[a,o]of fu){let l=await this.first(a);if(this.page!==e)return;l&&i.append(this.card(l,o))}let r=new IntersectionObserver(a=>{for(let o of a){if(!o.isIntersecting)continue;r.unobserve(o.target);let l=o.target;l.dataset.kind?this.cover(l.dataset.kind).then(c=>{c&&this.paint(this.$("canvas",l),c)}):(async()=>{let[c]=n[+l.dataset.id.slice(2)];(await this.S.row(c,d=>this.library(d))).forEach(d=>{d&&l.append(this.card({...d},u=>this.bold(u)))})})()}},{root:this.root,rootMargin:"400px"});this.$$(".tile,.row[data-id^=th]",this.main).forEach(a=>r.observe(a)),this.tidy.push(()=>r.disconnect()),this.feed(this.$(".grid",this.main),this.stream(t.parse(""),"front"),a=>this.bold(a))}results(e){let t=this.S,n=t.parse(e);this.q.value=e;let i=n.kinds.length===1&&n.named?n.kinds[0]:null,r=n.words.filter(v=>n.kinds[0]?.k&&!n.kinds.some(b=>b.k.n.some(M=>M===v||M+"s"===v))),a=r.join(" "),o=(v,b)=>{let M=Xe(e),x=v==="color"?n.colors:i?n.words.filter(N=>t.hits(i.k,i.k.main,N).length&&!i.k.n.includes(N)):[];return[M.includes(b)?"":b,...M.filter(N=>!x.includes(N)&&N!==b)].filter(Boolean).join(" ")},l=Mt(n.note),c=n.head,h=t.groups.map(v=>[v,t.kinds.filter(b=>b.group===v)]),d=v=>i?.k===v,u=i?t.names(i.k.ctl[i.k.main]).filter(v=>v!=="none"):[],p=i&&i.k.ctl[i.k.main].type==="choice";this.main.innerHTML=`<div class="res"><aside class="side">${h.map(([v,b])=>`<button data-go="search-${wt(v)}" class="${v===n.group||v===i?.k.group?"here":""} ${v===n.group?"on":""}">${Mt(v)}</button>${v===n.group||v===i?.k.group?`<div>${b.map(M=>`<button data-go="search-${wt((n.colors[0]?n.colors[0]+" ":"")+M.name)}" class="${d(M)?"on":""}">${hu(M.name)}</button>`).join("")}</div>`:""}`).join("")}</aside><div>
    <div class="top"><h1>${Mt(c)}</h1><button class="btn" data-act="shuffle">${dt("dice")}Shuffle</button></div>${l?`<p class="note">${l}</p>`:""}
    <div class="sw">${Object.entries(lo).map(([v,b])=>{let M=n.colors.some(x=>t.parse(x).colors[0]&&x===v);return`<button data-go="search-${wt(o("color",v))||"everything"}" class="${M?"on":""}" aria-pressed="${M}" aria-label="${v}"><i style="--c:${b}"></i></button>`}).join("")}</div>
    ${p?`<div class="pills" style="margin:-8px 0 18px">${u.map(v=>{let b=kt(v),M=i.rules.some(x=>x.id===i.k.main&&x.any?.length<u.length&&x.any.includes(v));return`<button class="pill ${M?"on":""}" aria-pressed="${M}" data-go="search-${wt(o("main",wt(b).replace(/-/g," ")))}">${Mt(b[0].toUpperCase()+b.slice(1))}</button>`}).join("")}</div>`:""}
    <div class="pills cats" style="margin:-8px 0 18px">${(n.themes.length&&!i?n.kinds.slice(0,14).map(v=>v.k):n.group||i?h.find(v=>v[0]===(n.group||i.k.group))?.[1]||t.kinds.filter(v=>n.kinds.some(b=>b.k===v)):null)?.map(v=>`<button class="pill ${d(v)?"on":""}" data-go="search-${wt((n.colors[0]?n.colors[0]+" ":"")+v.name)}">${hu(v.name)}</button>`).join("")||t.groups.map(v=>`<button class="pill" data-go="search-${wt((n.colors[0]?n.colors[0]+" ":"")+v)}">${Mt(v)}</button>`).join("")}</div>
    <div class="grid"></div><div class="end"></div></div></div>`;let g=this.$(".grid",this.main),_=n.colors.length||i,f=v=>_?this.soft(v,hn(v.seed)%4):this.bold(v),m=new Set,y,E=()=>{y=this.feed(g,this.stream(n,this.salt,m),f)};E(),this.$("[data-act=shuffle]",this.main).onclick=()=>{this.$$(".card",g).forEach(v=>m.add(v.item.k+v.item.seed)),y(),this.salt=Date.now().toString(36),g.innerHTML="",g.dataset.shown=0,E()}}async item(e,t){let n=this.page,i=this.S,r=i.by[e.k];if(this.main.innerHTML='<div class="item"><div class="view" style="--c:var(--soft)"></div></div>',!e.p){try{await this.small(e,{prio:9})}catch(A){if(A.message==="stopped")return}if(this.page!==n||!e.p)return}this.remember(e);let a=this.cur={it:{...e,p:{...e.p}},first:JSON.stringify(e.p),g:null,yaw:0,pitch:0,zoom:1,tab:0,n:0},o=Xe((e.q||"").replace(/-/g," ")).length,l=o?this.soft(e,0):this.bold(e),c=r.controls;o&&(this.q.value=e.q.replace(/-/g," ")),this.main.innerHTML=`<div class="item"><div class="view${r.moves?" alive":""}" style="--c:${l}"><canvas width="1" height="1" role="img"></canvas><svg class="ring" viewBox="0 0 34 34" aria-hidden="true"><circle cx="17" cy="17" r="14"/><circle cx="17" cy="17" r="14" stroke-dashoffset="88"/></svg>${r.moves?`<div class="moves" role="group" aria-label="Animations">${r.moves.map(A=>`<button class="pill" data-move="${A}">${A}</button>`).join("")}</div>`:""}</div>
    <div class="pan"><a class="crumb" href="#search-${wt(r.name)}" data-go="search-${wt(r.name)}">${dt("arrow_left")}${Mt(r.group)}</a><h1></h1><div class="wrapp tabs" role="tablist">${c.map((A,R)=>`<button class="pill" role="tab" data-tab="${R}">${Mt(hs(A.group))}</button>`).join("")}</div><div class="panel"></div>
    <div class="acts"><button class="btn go" data-act="${this.o.onPick?"pick":"add"}">${dt("plus")}<span>${this.o.onPick?"Add to scene":"Add"}</span></button><button class="btn sq" data-act="rand" aria-label="Randomize">${dt("dice")}</button><button class="btn sq" data-act="undo" aria-label="Reset">${dt("arrow_counterclockwise")}</button></div></div></div>
    <section><div class="head"><h2>More like this</h2></div><div class="grid"></div><div class="end"></div></section>`;let h=this.$(".view",this.main),d=this.$("canvas",h),u=()=>{let A=i.title(r,a.it.p);this.$("h1",this.main).textContent=A,d.setAttribute("aria-label",A);let R=this.$("[data-act=add]",this.main);if(!R)return;let L=!!this.inCart(a.it);R.classList.toggle("on",L),R.setAttribute("aria-pressed",L),R.innerHTML=dt(L?"checkmark":"plus")+`<span>${L?"Added":"Add"}</span>`},p=A=>{let R=this.$(".ring",h);R&&(R.classList.toggle("on",A!=null),A!=null&&this.$$("circle",R)[1].setAttribute("stroke-dashoffset",88*(1-A)))};a.name=u;let g=0,_=a.redraw=A=>{if(A)return g&&cancelAnimationFrame(g),f();g||(g=requestAnimationFrame(f))},f=()=>{g=0;let A=a.g,R=d.getBoundingClientRect(),L=Math.min(a.few?1:2,devicePixelRatio||1);A&&this.draw&&R.width&&(d.style.objectFit="",h.dataset.shown||=1,this.draw.shot(A,d,Math.round(R.width*L),Math.round(R.height*L),{yaw:a.yaw,pitch:a.pitch,zoom:a.zoom,fill:r.moves?.9:.7,light:!!a.motion?.clip}))},m=new ResizeObserver(_);m.observe(h),this.tidy.push(()=>{m.disconnect(),a.job?.stop(),a.job2?.stop(),this.draw?.drop(a.g),this.cur=null}),(e.pic||e.ready!=null||e.thumb)&&(this.paint(d,e),d.style.objectFit="contain");let y=async A=>{let R=++a.n;a.job?.stop(),a.m=null,p(.03);try{for(let L of A?[!0,!1]:[!1]){let F=a.job=this.work(a.it,"make",{wide:!0,prio:10,progress:G=>R===a.n&&p(G),q:{quick:L,file:!L&&!!this.o.onPick}}),V=await F.done;if(R!==a.n||this.cur!==a)return;this.draw&&(this.draw.drop(a.g),a.g=this.draw.load(V),V.moves&&this.alive(a,V)),L||(a.m=V,h.dataset.done=1,h.dataset.tris=V.tris),_()}}catch(L){if(L.message==="stopped")return;console.error(L),this.toast("Could not make this one")}R===a.n&&p(null)},E=async(A,R)=>{if(delete h.dataset.done,A)try{let F=await this.work(a.it,"adapt",{prio:11,wide:!0,q:{changed:A}}).done;if(this.cur!==a)return;a.it.p=F}catch{}a.it={k:a.it.k,seed:a.it.seed,p:a.it.p,edited:!0},v(),u(),clearTimeout(a.t),a.t=setTimeout(()=>this.cur===a&&y(!0),R?0:180)},v=()=>{let A=c[a.tab],R=a.it.p,L=this.host.activeElement?.dataset?.set;if(this.$$("[data-tab]",this.main).forEach((F,V)=>{F.classList.toggle("on",V===a.tab),F.setAttribute("aria-selected",V===a.tab)}),L&&this.host.activeElement.type==="range"&&c[a.tab].items.some(F=>F.id===L)){for(let F of A.items)if(F.type!=="range"){let V=this.$(`[data-box="${F.id}"]`,this.main);V&&(V.innerHTML=b(F,R))}return}this.$(".panel",this.main).innerHTML=A.items.filter(F=>!F.when||("is"in F.when?R[F.when.id]===F.when.is:R[F.when.id]!==F.when.not)).map(F=>F.type==="range"?`<label class="sl">${Mt(hs(F.label))}<input type="range" data-set="${F.id}" min="${F.min}" max="${F.max}" step="${F.step||"any"}" value="${R[F.id]}"></label>`:`<div class="set"><span>${Mt(hs(F.label))}</span><div class="${F.type==="color"?"cols":"opts"}" data-box="${F.id}" role="group" aria-label="${Mt(hs(F.label))}">${b(F,R)}</div></div>`).join("")},b=(A,R)=>A.type==="color"?Object.entries(A.options).map(([L,F])=>`<button data-set="${A.id}" data-v="${Mt(L)}" class="${R[A.id]===L?"on":""} ${L==="none"?"none":""}" aria-pressed="${R[A.id]===L}" aria-label="${Mt(kt(L))}" title="${Mt(kt(L))}"><i style="--c:${F}">${L==="none"?dt("cross"):""}</i></button>`).join(""):A.type==="toggle"?["On","Off"].map((L,F)=>`<button class="pill ${!!R[A.id]==!F?"on":""}" aria-pressed="${!!R[A.id]==!F}" data-set="${A.id}" data-v="${F?"":1}" data-t="1">${L}</button>`).join(""):i.names(A).map(L=>`<button class="pill ${R[A.id]===L?"on":""}" aria-pressed="${R[A.id]===L}" data-set="${A.id}" data-v="${Mt(L)}">${Mt(kt(L).replace(/^./,F=>F.toUpperCase()))}</button>`).join(""),M=this.$(".pan",this.main);M.addEventListener("input",A=>{let R=r.ctl[A.target.dataset.set];R?.type==="range"&&(a.it.p={...a.it.p,[R.id]:+A.target.value},E())}),r.renames&&M.addEventListener("change",A=>{r.renames.includes(A.target.dataset.set)&&E(A.target.dataset.set)}),M.addEventListener("click",async A=>{let R=A.target.closest("button");if(!R)return;let L=R.dataset;if(L.tab&&(a.tab=+L.tab,v()),L.set&&r.ctl[L.set].type!=="range"){a.it.p={...a.it.p,[L.set]:L.t?!!L.v:L.v};let F=[L.set,L.v];await E(L.set,!0),this.$$(`[data-set="${F[0]}"]`,M).find(V=>V.dataset.v===F[1])?.focus({preventScroll:!0})}if(L.act==="add"&&(this.toggle(a.it),u()),L.act==="undo"&&(a.it={...e,p:JSON.parse(a.first)},E(null,!0)),L.act==="rand"){let F=Math.floor(Math.random()*60466176).toString(36).padStart(5,"0"),V={k:r.id,seed:F,p:null},G=this.work(V,"roll",{prio:11,wide:!0,q:{locks:{...r.fix||{},...this.S.locks({k:r,rules:[]},F)}}});try{V.p=await G.done}catch{return}if(this.cur!==a)return;a.it=V,E(null,!0)}L.act==="pick"&&this.hand(a,R)}),r.moves&&this.moves(a,h);let x=null,T=new Map,N=0;h.onpointerdown=A=>{T.set(A.pointerId,[A.clientX,A.clientY]),x=[A.clientX,A.clientY,a.yaw,a.pitch],h.setPointerCapture(A.pointerId)},h.onpointermove=A=>{if(T.has(A.pointerId)){if(T.set(A.pointerId,[A.clientX,A.clientY]),T.size>1){let[R,L]=[...T.values()],F=Math.hypot(R[0]-L[0],R[1]-L[1]);N&&(a.zoom=Math.max(.35,Math.min(1.6,a.zoom*N/F))),N=F,_();return}x&&(a.yaw=x[2]-(A.clientX-x[0])*.5,A.pointerType==="mouse"&&(a.pitch=Math.max(-38,Math.min(62,x[3]+(A.clientY-x[1])*.35))),_())}},h.onpointerup=h.onpointercancel=A=>{T.delete(A.pointerId),N=0,x=null},h.addEventListener("wheel",A=>{!A.ctrlKey&&!A.shiftKey||(A.preventDefault(),a.zoom=Math.max(.35,Math.min(1.6,a.zoom*Math.exp((A.deltaY||A.deltaX)*.002))),_())},{passive:!1}),u(),v();let I=y(!0),P=i.parse(r.name+" "+(e.q||"").replace(/-/g," "));P.kinds=P.kinds.filter(A=>A.k===r).length?P.kinds.filter(A=>A.k===r):[{k:r,rules:[],off:[],s:0}],I.then(()=>this.cur===a&&this.feed(this.$(".grid",this.main),this.stream(P,"more"+e.seed,new Set([e.k+e.seed])),A=>o?this.soft(A,hn(A.seed)%4):this.bold(A),12))}moves(e,t){let n=this.$(".moves",t),i=()=>this.$$("button",n).forEach(l=>{let c=l.dataset.move===e.move;l.classList.toggle("on",c),l.setAttribute("aria-pressed",c)});e.move=du?null:"Idle",i(),n.onpointerdown=l=>l.stopPropagation(),n.onclick=l=>{let c=l.target.dataset.move;c&&(e.move=e.move===c?null:c,i(),e.motion?.play(e.move),e.redraw())};let r=0,a=0,o=l=>{if(this.cur!==e)return;requestAnimationFrame(o);let c=Math.min(.1,(l-r)/1e3);r=l,e.motion?.clip&&(a+=((c>.026)-a)*.04,a>.8&&!e.few&&(e.few=!0,a=0),e.motion.step(c),e.redraw(!0))};requestAnimationFrame(l=>{r=l,o(l)})}alive(e,t){let n=e.motion;e.motion=new Ka(e.g,t,n),!n&&e.move&&e.motion.play(e.move)}async hand(e,t){t.disabled=!0;for(let r=0;!e.m&&r<1200;r++)await new Promise(a=>setTimeout(a,100));t.disabled=!1;let n=e.m?.glb,i=this.S.by[e.it.k];if(!n)return this.toast("Could not make the file");await this.o.onPick({id:i.id+"-"+e.it.seed,name:this.S.title(i,e.it.p),kind:i.id,group:i.group,generator:i.pack,prop:i.prop,seed:e.it.seed,settings:{...e.it.p},triangles:n.tris,filename:n.name+".glb",glb:n.file}),this.toast("Added")}same(e){return JSON.stringify([e.k,e.seed,e.p])}inCart(e){let t=this.same(e);return this.store.cart.find(n=>this.same(n)===t)}toggle(e){let t=this.inCart(e);if(t)return this.remove(t);let n=null;if(e.ready==null)try{let i=document.createElement("canvas"),r=this.cur?.it===e&&this.cur.g;if(r){let a=this.cur.motion;a?.stand(),a?.frame(!1),this.draw.shot(r,i,...Dl),a?.frame(!0)}if(r||e.pic){let a=document.createElement("canvas");a.width=280,a.height=224;let o=a.getContext("2d");o.imageSmoothingQuality="high",o.drawImage(r?i:e.pic,0,0,280,224),n=a.toDataURL("image/webp",.8)}}catch{}this.store.cart.unshift({uid:Date.now().toString(36)+Math.floor(Math.random()*1296).toString(36),k:e.k,seed:e.seed,p:e.p,ready:e.ready,thumb:n}),this.save()}remove(e){let t=this.store.cart.indexOf(e);this.store.cart.splice(t,1),this.save(),this.toast("Removed",()=>{this.store.cart.splice(t,0,e),this.save(),this.page==="cart"?this.cart():this.marks()}),this.page==="cart"&&this.cart()}marks(){this.$$(".card",this.main).forEach(e=>e.item?.p&&this.mark(this.$(".sv",e),e.item,this.$(".t",e).textContent)),this.cur?.name?.()}save(){let e=this.store.cart;for(let t=e.length;t>=0;t--)try{localStorage.setItem(Nl,JSON.stringify(this.store));break}catch{t&&(e[t-1].thumb=null)}this.badge()}badge(){let e=this.store.cart.length;this.$(".cart").innerHTML=dt("shopping_bag")+`<b aria-label="${e} in the cart">${e}</b>`}ask(e){if(e&&(this.say=e),this.page!=="ask")return this.go("ask");this.q.value="",this.chat||(this.chat=vc(this.main,this,{send:dt("arrow_up"),again:dt("arrow_counterclockwise")}),this.tidy.push(()=>{this.chat.stop(),this.chat=null})),this.say&&(this.chat.ask(this.say),this.say="")}things(e){return e+(e===1?" item":" items")}cart(){let e=this.page,t=this.store.cart.filter(o=>this.S.by[o.k]),n=this.$(".lic input",this.main)?.value||"";this.q.value="",this.main.innerHTML='<div class="top" style="margin-top:20px"><h1>Cart</h1></div><div class="buy"><div class="grid"></div><div class="lic"></div></div>';let i=this.$(".grid",this.main);t.forEach(o=>{let l=this.card({...o},c=>this.bold(c),"saved-"+o.uid);i.append(l),o.thumb||(async()=>{let c=o.ready!=null&&(await this.library(o.k))[o.ready];c&&this.same(c)===this.same(o)||(l.item.ready=null,await this.small(l.item).catch(()=>{}),l.isConnected&&this.paint(this.$("canvas",l),l.item))})()});for(let o=t.length;o<3;o++)i.insertAdjacentHTML("beforeend",'<div class="slot"></div>');let r=this.$(".lic",this.main),a=o=>{if(this.page!==e||!r.isConnected)return;r.innerHTML=`<div class="price"><h2>Commercial license</h2><b>${o?"Yours":"$15"}</b></div><p>${o?"":"Pay once. "}Every model you get from the Grug asset studio, now and later.</p><p>Use them in your games or sell them, on their own or in packs.</p><p><b>Credit required:</b> name Grug Digital in your game's credits.</p><p class="d">Not included: sharing or selling the key file or its codes, or sole rights to a design.</p>`+(o?`<button class="btn go" data-act="zip" ${t.length?"":"disabled"}>${dt("folder_zip")}<span>Download ${this.things(t.length)}</span></button><progress max="1" value="0" aria-label="Making the zip" hidden></progress><p class="bad" role="status" hidden></p><p class="d">Unlocked here until ${this.license.until(o)}. Your license never runs out. Paste a fresh code after that.</p>`:`<a class="btn go" href="${cu}" target="_blank" rel="noopener">Get it on itch.io${dt("arrow_up_right")}</a><form><label for="code">Have it already? Paste your code</label><div><input id="code" placeholder="GRUG-XXXX-XXXX-XXXX" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-describedby="nope"><button class="btn" type="submit">Unlock</button></div><p class="bad" id="nope" role="alert" hidden></p></form>`);let l=this.$("form",r);if(l){let h=this.$("input",l),d=this.$(".bad",l);h.value=n,h.oninput=()=>{d.hidden=!0},l.onsubmit=async u=>{u.preventDefault();let p=null;try{p=await this.license.paste(h.value)}catch{d.textContent="Could not check the code. Try again.",d.hidden=!1;return}if(p)return a(p);d.textContent="That code doesn't work. Copy a fresh one from your key file.",d.hidden=!1}}let c=this.$("[data-act=zip]",r);c&&(c.onclick=()=>this.zip(t,r,a))};a(null),this.license.open().then(o=>o&&a(o)).catch(()=>{})}async zip(e,t,n){let i=this.$("[data-act=zip]",t),r=this.$("progress",t),a=this.$(".bad",t),o=this.page;if(!await this.license.open().catch(()=>null))return n(null);if(i.zip)return this.give(i.zip);i.disabled=!0,r.hidden=!1,a.hidden=!0;let l=[],c=new Set,h=[],d=_=>{r.value=_/e.length,this.$("span",i).textContent=`${Math.min(e.length,Math.floor(_)+1)} of ${e.length}`};d(0);let u=new sc((_,f)=>{if(_)throw _;l.push(f)}),p=(_,f)=>{let m=new ic(_);u.add(m),m.push(f,!0)};try{p("README.md",new Uint8Array(await this.file("zip-readme.md","arrayBuffer")))}catch{r.hidden=!0,i.disabled=!1,this.$("span",i).textContent="Try again";return}for(let[_,f]of e.entries()){try{let m=await this.work(f,"make",{wide:!0,prio:20,progress:v=>d(_+v*.99),q:{file:!0}}).done,y=m.glb,E=y.name;for(let v=2;c.has(E);v++)E=y.name+"_"+v;c.add(E),p(E+".glb",await this.stamp(y.file))}catch(m){if(m.message==="stopped")return;console.error(m),h.push(this.S.title(this.S.by[f.k],f.p))}if(this.page!==o||!t.isConnected)return;d(_+1)}u.end(),r.hidden=!0,i.disabled=!1;let g=this.$("span",i);if(h.length&&(a.textContent="Could not make "+h.join(", ")+".",a.hidden=!1),!c.size){g.textContent="Try again";return}i.zip=new Blob(l,{type:"application/zip"}),g.textContent="Save again",this.give(i.zip)}async stamp(e){return this.o.mark?(await(await(this.marker||=new Promise((n,i)=>{let r=document.createElement("script");r.src=this.url(this.o.mark),r.onload=()=>n(globalThis.GrugMark),r.onerror=()=>i(new Error("No mark tool")),document.head.append(r)}))).glb(e)).file:e}async give(e){let t="grug-asset-studio.zip",n=await this.downloads;if(n){try{await n.save({filename:t,data:e})}catch{}return}let i=URL.createObjectURL(e),r=document.createElement("a");r.href=i,r.download=t,this.host.append(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(i),6e4)}toast(e,t,n=t?6e3:1600){let i=this.$(".toast");if(i.textContent=e,t){let r=document.createElement("button");r.textContent="Undo",r.onclick=()=>{i.hidden=!0,t()},i.append(r)}i.hidden=!1,clearTimeout(this.tt),this.tt=setTimeout(()=>{i.hidden=!0},n)}go(e){this.fresh=!0,this.o.hash?location.hash==="#"+e?this.route():location.hash=e:(this.past.push(this.at),this.at=e,this.route())}back(){if(this.o.hash)return history.back();this.at=this.past.pop()||"store",this.route()}async enter(){let e=this.o.hash&&!this.o.onPick&&/^#key=(.*)$/is.exec(location.hash);if(!e)return this.route();let t=e[1];try{t=decodeURIComponent(t)}catch{}let n=this.store.cart.some(l=>this.S.by[l.k])?"cart":"store";history.replaceState(null,"",location.href.split("#")[0]+(n==="cart"?"#cart":"")),this.fresh=!0,this.route();let i=this.page,r=null,a="That code is too old. Open your key file again.";try{r=await this.license.paste(t)}catch{a="Could not check the code. Open your key file again."}if(this.page!==i)return r&&this.toast(`Unlocked until ${this.license.until(r)}`,null,6e3);r&&n==="cart"&&this.cart();let o=document.createElement("p");o.className="say"+(r?"":" bad"),o.setAttribute("role",r?"status":"alert"),o.innerHTML=r?dt("checkmark")+`<span>Unlocked until ${this.license.until(r)}</span>`:`<span>${a}</span>`,this.$(".say",this.main)?.remove(),this.main.prepend(o)}async route(){let e=(this.o.hash?location.hash.slice(1):this.at)||"store";this.kept[this.page]=this.root.scrollTop;let t=!this.fresh&&this.kept[e]||0;this.fresh=!1,this.tidy.splice(0).forEach(r=>r()),e!==this.page&&(this.salt=""),this.page=e,this.hush();{let r=this.$(".ask"),a=e==="ask";this.root.classList.toggle("asking",a),r.textContent=a?"Search":"Ask",r.dataset.go=a?"store":"ask",r.href="#"+r.dataset.go}this.lastBg=-1;let n;this.root.scrollTop=0;let i=e.startsWith("item-")&&this.seen.get(e);if(n=/^search-(.+)$/.exec(e))this.results(n[1]==="everything"?"":n[1].replace(/-/g," "));else if(e==="ask")this.ask();else if(e==="cart"&&!this.o.onPick)this.cart();else if((n=/^saved-(\w+)$/.exec(e))&&(n=this.store.cart.find(r=>r.uid===n[1])))this.item({...n,pic:null},n);else if(i)this.item(i);else if((n=/^item-([a-z]+)-([a-z0-9]+)(?:-(.*))?$/.exec(e))&&this.S.by[n[1]]){let r=n[3]?null:(await this.library(n[1])).find(a=>a.seed===n[2]);if(this.page!==e)return;this.item(r?{...r}:{k:n[1],seed:n[2],q:n[3]||""})}else this.page="store",this.front();if(t){let r=performance.now(),a=()=>{this.page!==e&&e!=="store"||(this.root.scrollTop=t,Math.abs(this.root.scrollTop-t)>4&&performance.now()-r<1500&&requestAnimationFrame(a))};a()}}hush(){let e=this.$(".sug");e.hidden=!0,this.at2=-1,this.q.setAttribute("aria-expanded","false"),this.q.removeAttribute("aria-activedescendant")}wire(){let e=this.q,t=this.$(".sug"),n=[];this.at2=-1;let i=a=>{if(uo(a))return this.ask(a);let o=wt(a);this.go(o?"search-"+o:"store")};this.o.hash&&addEventListener("hashchange",()=>this.enter()),addEventListener("storage",a=>{if(a.key===Nl){try{this.store=JSON.parse(a.newValue)||{cart:[]}}catch{return}this.badge(),this.page==="cart"?this.cart():this.marks()}a.key===Qa&&this.page==="cart"&&this.cart()}),this.root.addEventListener("click",a=>{let o=a.target.closest("[data-go]");if(o&&!a.ctrlKey&&!a.metaKey&&!a.shiftKey)return a.preventDefault(),this.go(o.dataset.go);let l=a.target.closest("button");if(l){if(l.dataset.roll){let c=this.$(`[data-id="${l.dataset.for}"]`);c.scrollBy({left:l.dataset.roll*c.clientWidth*.8,behavior:du?"auto":"smooth"})}if(l.classList.contains("sv")){let c=l.closest(".card").item;c.uid?this.remove(this.store.cart.find(h=>h.uid===c.uid)):this.toggle(c),this.marks()}}});let r=()=>{if(n=this.S.suggest(e.value),this.at2=-1,!n.length)return this.hush();t.innerHTML=n.map((a,o)=>`<li role="option" id="so${o}" data-o="${o}">${dt("magnifying_glass")}${Mt(a)}</li>`).join(""),t.hidden=!1,e.setAttribute("aria-expanded","true")};e.addEventListener("input",r),e.addEventListener("focus",()=>e.select()),e.addEventListener("blur",()=>setTimeout(()=>this.hush(),160)),e.addEventListener("keydown",a=>{t.hidden||(a.key==="Escape"&&this.hush(),(a.key==="ArrowDown"||a.key==="ArrowUp")&&(a.preventDefault(),this.at2=a.key==="ArrowDown"?(this.at2+1)%n.length:(this.at2<=0?n.length:this.at2)-1,this.$$("li",t).forEach((o,l)=>o.setAttribute("aria-selected",l===this.at2)),e.setAttribute("aria-activedescendant","so"+this.at2)))}),t.addEventListener("pointerdown",a=>{let o=a.target.closest("li");o&&(a.preventDefault(),e.blur(),i(n[+o.dataset.o]))}),this.$("form").addEventListener("submit",a=>{a.preventDefault();let o=this.at2>=0?n[this.at2]:e.value;e.blur(),i(o)})}};return Tu(K0);})();
