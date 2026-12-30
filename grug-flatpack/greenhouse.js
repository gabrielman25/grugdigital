(()=>{var xu=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};function Od(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Bd(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ss(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ah(){let n=ss("canvas");return n.style.display="block",n}function dc(...n){let e="THREE."+n.shift();Sr?Sr("log",e,...n):console.log(e,...n)}function Th(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function rt(...n){n=Th(n);let e="THREE."+n.shift();if(Sr)Sr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function nt(...n){n=Th(n);let e="THREE."+n.shift();if(Sr)Sr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function An(...n){let e=n.join(" ");e in _u||(_u[e]=!0,rt(...n))}function Eh(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function Ss(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]+"-"+sn[e&255]+sn[e>>8&255]+"-"+sn[e>>16&15|64]+sn[e>>24&255]+"-"+sn[t&63|128]+sn[t>>8&255]+"-"+sn[t>>16&255]+sn[t>>24&255]+sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]).toLowerCase()}function pt(n,e,t){return Math.max(e,Math.min(t,n))}function zd(n,e){return(n%e+e)%e}function dl(n,e,t){return(1-t)*n+t*e}function Ca(n){return Math.pow(2,Math.floor(Math.log2(n)))}function pc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Vd(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=pc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Hd(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=pc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}function Gd(){let n={enabled:!0,workingColorSpace:ns,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===wt&&(r.r=li(r.r),r.g=li(r.g),r.b=li(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===wt&&(r.r=Mr(r.r),r.g=Mr(r.g),r.b=Mr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Bn?is:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ns]:{primaries:e,whitePoint:i,transfer:is,toXYZ:Mu,fromXYZ:wu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ot},outputColorSpaceConfig:{drawingBufferColorSpace:Ot}},[Ot]:{primaries:e,whitePoint:i,transfer:wt,toXYZ:Mu,fromXYZ:wu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ot}}}),n}function li(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Mr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function gl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?To.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(rt("Texture: Unable to serialize Texture."),{})}function bl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function Cl(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Vi.fromArray(n,s);let a=r.x*Math.abs(Vi.x)+r.y*Math.abs(Vi.y)+r.z*Math.abs(Vi.z),l=e.dot(Vi),c=t.dot(Vi),u=i.dot(Vi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}function op(n,e,t,i,r,s,o,a){let l;if(e.side===dn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===ui,a),l===null)return null;so.copy(a),so.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(so);return c<t.near||c>t.far?null:{distance:c,point:so.clone(),object:n}}function oo(n,e,t,i,r,s,o,a,l,c){n.getVertexAttribute("position",a,js),n.getVertexAttribute("position",l,Qs),n.getVertexAttribute("position",c,eo);let u=op(n,e,t,i,js,Qs,eo,Ou);if(u){let h=new he;ls.getBarycoord(Ou,js,Qs,eo,h),r&&(n.getVertexAttribute("uv",a,to),n.getVertexAttribute("uv",l,no),n.getVertexAttribute("uv",c,io),u.uv=new ut().addScaledVector(to,h.x).addScaledVector(no,h.y).addScaledVector(io,h.z)),s&&(n.getVertexAttribute("uv1",a,to),n.getVertexAttribute("uv1",l,no),n.getVertexAttribute("uv1",c,io),u.uv1=new ut().addScaledVector(to,h.x).addScaledVector(no,h.y).addScaledVector(io,h.z)),o&&(n.getVertexAttribute("normal",a,Nu),n.getVertexAttribute("normal",l,Fu),n.getVertexAttribute("normal",c,Uu),u.normal=new he().addScaledVector(Nu,h.x).addScaledVector(Fu,h.y).addScaledVector(Uu,h.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new he,materialIndex:0};ls.getNormal(js,Qs,eo,f.normal),u.face=f,u.barycoord=h}return u}function Ki(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(Vu(r))r.isRenderTargetTexture?(rt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(Vu(r[0])){let s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function cn(n){let e={};for(let t=0;t<n.length;t++){let i=Ki(n[t]);for(let r in i)e[r]=i[r]}return e}function Vu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function cp(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function mc(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xt.workingColorSpace}function yr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function co(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function Lh(n,e,t,i,r){let s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*r}function fp(n,e,t,i,r){let s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(r-i)}function dp(n,e,t,i,r){let s=(n-e)/(r-e);for(let o=0;o<8;o++){let a=Lh(s,e,t,i,r)-n;if(Math.abs(a)<1e-10)break;let l=fp(s,e,t,i,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}function Hu(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Gu(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}function xc(n,e,t,i){let r=Mp(i);switch(t){case ac:return n*e;case Zo:return n*e/r.components*r.byteLength;case Jo:return n*e/r.components*r.byteLength;case Ii:return n*e*2/r.components*r.byteLength;case $o:return n*e*2/r.components*r.byteLength;case lc:return n*e*3/r.components*r.byteLength;case kn:return n*e*4/r.components*r.byteLength;case Ko:return n*e*4/r.components*r.byteLength;case xs:case ys:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case _s:case bs:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Qo:case ta:return Math.max(n,16)*Math.max(e,8)/4;case jo:case ea:return Math.max(n,8)*Math.max(e,8)/2;case na:case ia:case sa:case oa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ra:case Ms:case aa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case la:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ca:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ua:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ha:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case fa:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case da:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case pa:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ma:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ga:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case va:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case xa:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ya:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case _a:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ba:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ma:case wa:case Sa:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Aa:case Ta:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ws:case Ea:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Mp(n){switch(n){case _n:case ic:return{byteLength:1,components:1};case kr:case rc:case bn:return{byteLength:2,components:1};case Xo:case Yo:return{byteLength:2,components:4};case On:case qo:case pn:return{byteLength:4,components:1};case sc:case oc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}var Xu,Vl,Yu,ms,Zu,Ur,ui,dn,Qt,Yi,Or,Hl,Gl,Wl,Ju,Zi,$u,Ku,ju,Qu,eh,th,nh,ih,ql,Xl,rh,sh,oh,ah,lh,ch,uh,hh,fh,go,vo,xo,wr,yo,_o,bo,Mo,Yl,dh,ph,En,Zl,Jl,$l,Kl,jl,Ql,ec,tc,hi,Ci,gs,vs,Mi,Xn,wo,Pt,Wo,nc,Wt,mh,jn,_n,ic,rc,kr,qo,On,pn,bn,Xo,Yo,Ji,sc,oc,ac,lc,kn,Yn,Qn,Zo,Jo,Ii,$o,Ko,xs,ys,_s,bs,jo,Qo,ea,ta,na,ia,ra,sa,oa,Ms,aa,la,ca,ua,ha,fa,da,pa,ma,ga,va,xa,ya,_a,ba,Ma,wa,Sa,Aa,Ta,ws,Ea,ts,So,po,Fl,Ul,Ol,kl,gh,cc,Ra,vh,Bn,Ot,ns,is,wt,mo,xh,yh,_h,bh,uc,Mh,wh,hc,fc,Sh,$i,Sn,rs,kd,_u,Sr,Rh,Zn,sn,fl,Ao,ut,ln,he,pl,bu,st,ml,Mu,wu,xt,lr,To,Wd,Ar,qd,vl,fn,St,Eo,$t,os,Ro,yt,cr,In,Xd,Yd,xi,Vs,gn,Su,Au,Fn,as,Zd,Tu,ur,ii,Hs,Jr,Jd,$d,Eu,Ru,Cu,Iu,Kd,hr,xl,yl,_l,Jn,Tn,jd,Tr,Ch,Ln,Bi,Qe,on,wi,Pn,ri,Ml,si,fr,dr,Lu,wl,Sl,Al,Tl,El,Rl,ls,$n,oi,Dn,Gs,pr,mr,gr,yi,_i,zi,$r,Ws,qs,Vi,Qd,zt,Xs,ep,an,Er,Rr,Rt,tp,Kr,Il,Si,np,wn,Ll,vr,vn,jr,Wn,Ys,Zs,jt,Pl,ip,rp,Nn,sp,Ai,ai,Dl,Js,$s,Co,Io,Pu,Hi,Ks,Du,js,Qs,eo,Nu,Fu,Uu,to,no,io,Nl,ro,Ou,so,Vt,cs,Kn,xr,ku,ao,Bu,ap,Qr,es,Wi,Gi,lp,lo,qi,zu,Lo,us,Cr,ci,hs,fs,Ir,Un,Ih,up,hp,mn,Lr,ds,Pr,Dr,Po,Ti,Do,No,Fo,Uo,yn,Ei,Oo,ko,Bo,ps,Ri,zo,Vo,Ph,Ho,uo,ho,qn,Xi,bi,Wu,qu,xn,Nr,_r,br,Fr,Go,gc,pp,vc,mp,gp,vp,xp,yp,_p,bp,fo,Bl,Nt,Ux,zl,yc=xu(()=>{Xu=0,Vl=1,Yu=2,ms=1,Zu=2,Ur=3,ui=0,dn=1,Qt=2,Yi=0,Or=1,Hl=2,Gl=3,Wl=4,Ju=5,Zi=100,$u=101,Ku=102,ju=103,Qu=104,eh=200,th=201,nh=202,ih=203,ql=204,Xl=205,rh=206,sh=207,oh=208,ah=209,lh=210,ch=211,uh=212,hh=213,fh=214,go=0,vo=1,xo=2,wr=3,yo=4,_o=5,bo=6,Mo=7,Yl=0,dh=1,ph=2,En=0,Zl=1,Jl=2,$l=3,Kl=4,jl=5,Ql=6,ec=7,tc=300,hi=301,Ci=302,gs=303,vs=304,Mi=1e3,Xn=1001,wo=1002,Pt=1003,Wo=1004,nc=1005,Wt=1006,mh=1007,jn=1008,_n=1009,ic=1010,rc=1011,kr=1012,qo=1013,On=1014,pn=1015,bn=1016,Xo=1017,Yo=1018,Ji=1020,sc=35902,oc=35899,ac=1021,lc=1022,kn=1023,Yn=1026,Qn=1027,Zo=1028,Jo=1029,Ii=1030,$o=1031,Ko=1033,xs=33776,ys=33777,_s=33778,bs=33779,jo=35840,Qo=35841,ea=35842,ta=35843,na=36196,ia=37492,ra=37496,sa=37488,oa=37489,Ms=37490,aa=37491,la=37808,ca=37809,ua=37810,ha=37811,fa=37812,da=37813,pa=37814,ma=37815,ga=37816,va=37817,xa=37818,ya=37819,_a=37820,ba=37821,Ma=36492,wa=36494,Sa=36495,Aa=36283,Ta=36284,ws=36285,Ea=36286,ts=2300,So=2301,po=2302,Fl=2303,Ul=2400,Ol=2401,kl=2402,gh=3200,cc=3201,Ra=0,vh=1,Bn="",Ot="srgb",ns="srgb-linear",is="linear",wt="srgb",mo=7680,xh=519,yh=512,_h=513,bh=514,uc=515,Mh=516,wh=517,hc=518,fc=519,Sh=35044,$i="300 es",Sn=2e3,rs=2001;kd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(kd.Float16Array=Float16Array);_u={},Sr=null;Rh={[go]:go,[xo]:bo,[yo]:yo,[wr]:_o,[vo]:vo,[bo]:xo,[Mo]:Mo,[_o]:wr},Zn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fl=Math.PI/180,Ao=180/Math.PI;ut=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ln=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],h=i[r+3],f=s[o+0],g=s[o+1],m=s[o+2],x=s[o+3];if(h!==x||l!==f||c!==g||u!==m){let d=l*f+c*g+u*m+h*x;d<0&&(f=-f,g=-g,m=-m,x=-x,d=-d);let p=1-a;if(d<.9995){let y=Math.acos(d),S=Math.sin(y);p=Math.sin(p*y)/S,a=Math.sin(a*y)/S,l=l*p+f*a,c=c*p+g*a,u=u*p+m*a,h=h*p+x*a}else{l=l*p+f*a,c=c*p+g*a,u=u*p+m*a,h=h*p+x*a;let y=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=y,c*=y,u*=y,h*=y}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],h=s[o],f=s[o+1],g=s[o+2],m=s[o+3];return e[t]=a*m+u*h+l*g-c*f,e[t+1]=l*m+u*f+c*h-a*g,e[t+2]=c*m+u*g+a*f-l*h,e[t+3]=u*m-a*h-l*f-c*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),h=a(s/2),f=l(i/2),g=l(r/2),m=l(s/2);switch(o){case"XYZ":this._x=f*u*h+c*g*m,this._y=c*g*h-f*u*m,this._z=c*u*m+f*g*h,this._w=c*u*h-f*g*m;break;case"YXZ":this._x=f*u*h+c*g*m,this._y=c*g*h-f*u*m,this._z=c*u*m-f*g*h,this._w=c*u*h+f*g*m;break;case"ZXY":this._x=f*u*h-c*g*m,this._y=c*g*h+f*u*m,this._z=c*u*m+f*g*h,this._w=c*u*h-f*g*m;break;case"ZYX":this._x=f*u*h-c*g*m,this._y=c*g*h+f*u*m,this._z=c*u*m-f*g*h,this._w=c*u*h+f*g*m;break;case"YZX":this._x=f*u*h+c*g*m,this._y=c*g*h+f*u*m,this._z=c*u*m-f*g*h,this._w=c*u*h-f*g*m;break;case"XZY":this._x=f*u*h-c*g*m,this._y=c*g*h-f*u*m,this._z=c*u*m+f*g*h,this._w=c*u*h+f*g*m;break;default:rt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=i+a+h;if(f>0){let g=.5/Math.sqrt(f+1);this._w=.25/g,this._x=(u-l)*g,this._y=(s-c)*g,this._z=(o-r)*g}else if(i>a&&i>h){let g=2*Math.sqrt(1+i-a-h);this._w=(u-l)/g,this._x=.25*g,this._y=(r+o)/g,this._z=(s+c)/g}else if(a>h){let g=2*Math.sqrt(1+a-i-h);this._w=(s-c)/g,this._x=(r+o)/g,this._y=.25*g,this._z=(l+u)/g}else{let g=2*Math.sqrt(1+h-i-a);this._w=(o-r)/g,this._x=(s+c)/g,this._y=(l+u)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},he=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*t-s*r),h=2*(s*i-o*t);return this.x=t+l*c+o*h-a*u,this.y=i+l*u+a*c-s*h,this.z=r+l*h+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return pl.copy(this).projectOnVector(e),this.sub(pl)}reflect(e){return this.sub(pl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pl=new he,bu=new ln,st=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],g=i[5],m=i[8],x=r[0],d=r[3],p=r[6],y=r[1],S=r[4],b=r[7],_=r[2],M=r[5],v=r[8];return s[0]=o*x+a*y+l*_,s[3]=o*d+a*S+l*M,s[6]=o*p+a*b+l*v,s[1]=c*x+u*y+h*_,s[4]=c*d+u*S+h*M,s[7]=c*p+u*b+h*v,s[2]=f*x+g*y+m*_,s[5]=f*d+g*S+m*M,s[8]=f*p+g*b+m*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*s,g=c*s-o*l,m=t*h+i*f+r*g;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=h*x,e[1]=(r*c-u*i)*x,e[2]=(a*i-r*o)*x,e[3]=f*x,e[4]=(u*t-r*l)*x,e[5]=(r*s-a*t)*x,e[6]=g*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return An("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ml.makeScale(e,t)),this}rotate(e){return An("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ml.makeRotation(-e)),this}translate(e,t){return An("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ml.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ml=new st,Mu=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wu=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);xt=Gd();To=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{lr===void 0&&(lr=ss("canvas")),lr.width=e.width,lr.height=e.height;let r=lr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=lr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ss("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=li(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(li(t[i]/255)*255):t[i]=li(t[i]);return{data:t,width:e.width,height:e.height}}else return rt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Wd=0,Ar=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=Ss(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(gl(r[o].image)):s.push(gl(r[o]))}else s=gl(r);i.url=s}return t||(e.images[this.uuid]=i),i}};qd=0,vl=new he,fn=class n extends Zn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Xn,r=Xn,s=Wt,o=jn,a=kn,l=_n,c=n.DEFAULT_ANISOTROPY,u=Bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=Ss(),this.name="",this.source=new Ar(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vl).x}get height(){return this.source.getSize(vl).y}get depth(){return this.source.getSize(vl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){rt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){rt(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==tc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Mi:e.x=e.x-Math.floor(e.x);break;case Xn:e.x=e.x<0?0:1;break;case wo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Mi:e.y=e.y-Math.floor(e.y);break;case Xn:e.y=e.y<0?0:1;break;case wo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=tc;fn.DEFAULT_ANISOTROPY=1;St=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=pt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],g=l[5],m=l[9],x=l[2],d=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(m-d)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(m+d)<.1&&Math.abs(c+g+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,b=(g+1)/2,_=(p+1)/2,M=(u+f)/4,v=(h+x)/4,w=(m+d)/4;return S>b&&S>_?S<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(S),r=M/i,s=v/i):b>_?b<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(b),i=M/r,s=w/r):_<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(_),i=v/s,r=w/s),this.set(i,r,s,t),this}let y=Math.sqrt((d-m)*(d-m)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(d-m)/y,this.y=(h-x)/y,this.z=(f-u)/y,this.w=Math.acos((c+g+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Eo=class extends Zn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new fn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Wt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++){let a=this.textures[s],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Ar(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},$t=class extends Eo{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},os=class extends fn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Ro=class extends fn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},yt=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,r,s,o,a,l,c,u,h,f,g,m,x,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,u,h,f,g,m,x,d)}set(e,t,i,r,s,o,a,l,c,u,h,f,g,m,x,d){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=f,p[3]=g,p[7]=m,p[11]=x,p[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/cr.setFromMatrixColumn(e,0).length(),s=1/cr.setFromMatrixColumn(e,1).length(),o=1/cr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let f=o*u,g=o*h,m=a*u,x=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=g+m*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=m+g*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,g=l*h,m=c*u,x=c*h;t[0]=f+x*a,t[4]=m*a-g,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=g*a-m,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,g=l*h,m=c*u,x=c*h;t[0]=f-x*a,t[4]=-o*h,t[8]=m+g*a,t[1]=g+m*a,t[5]=o*u,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,g=o*h,m=a*u,x=a*h;t[0]=l*u,t[4]=m*c-g,t[8]=f*c+x,t[1]=l*h,t[5]=x*c+f,t[9]=g*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,g=o*c,m=a*l,x=a*c;t[0]=l*u,t[4]=x-f*h,t[8]=m*h+g,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=g*h+m,t[10]=f-x*h}else if(e.order==="XZY"){let f=o*l,g=o*c,m=a*l,x=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+x,t[5]=o*u,t[9]=g*h-m,t[2]=m*h-g,t[6]=a*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Xd,e,Yd)}lookAt(e,t,i){let r=this.elements;return gn.subVectors(e,t),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),xi.crossVectors(i,gn),xi.lengthSq()===0&&(Math.abs(i.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),xi.crossVectors(i,gn)),xi.normalize(),Vs.crossVectors(gn,xi),r[0]=xi.x,r[4]=Vs.x,r[8]=gn.x,r[1]=xi.y,r[5]=Vs.y,r[9]=gn.y,r[2]=xi.z,r[6]=Vs.z,r[10]=gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],g=i[13],m=i[2],x=i[6],d=i[10],p=i[14],y=i[3],S=i[7],b=i[11],_=i[15],M=r[0],v=r[4],w=r[8],D=r[12],T=r[1],C=r[5],z=r[9],k=r[13],B=r[2],X=r[6],j=r[10],Y=r[14],ee=r[3],Q=r[7],R=r[11],P=r[15];return s[0]=o*M+a*T+l*B+c*ee,s[4]=o*v+a*C+l*X+c*Q,s[8]=o*w+a*z+l*j+c*R,s[12]=o*D+a*k+l*Y+c*P,s[1]=u*M+h*T+f*B+g*ee,s[5]=u*v+h*C+f*X+g*Q,s[9]=u*w+h*z+f*j+g*R,s[13]=u*D+h*k+f*Y+g*P,s[2]=m*M+x*T+d*B+p*ee,s[6]=m*v+x*C+d*X+p*Q,s[10]=m*w+x*z+d*j+p*R,s[14]=m*D+x*k+d*Y+p*P,s[3]=y*M+S*T+b*B+_*ee,s[7]=y*v+S*C+b*X+_*Q,s[11]=y*w+S*z+b*j+_*R,s[15]=y*D+S*k+b*Y+_*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],g=e[14],m=e[3],x=e[7],d=e[11],p=e[15],y=l*g-c*f,S=a*g-c*h,b=a*f-l*h,_=o*g-c*u,M=o*f-l*u,v=o*h-a*u;return t*(x*y-d*S+p*b)-i*(m*y-d*_+p*M)+r*(m*S-x*_+p*v)-s*(m*b-x*M+d*v)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-i*(s*u-a*l)+r*(s*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],g=e[11],m=e[12],x=e[13],d=e[14],p=e[15],y=t*a-i*o,S=t*l-r*o,b=t*c-s*o,_=i*l-r*a,M=i*c-s*a,v=r*c-s*l,w=u*x-h*m,D=u*d-f*m,T=u*p-g*m,C=h*d-f*x,z=h*p-g*x,k=f*p-g*d,B=y*k-S*z+b*C+_*T-M*D+v*w;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/B;return e[0]=(a*k-l*z+c*C)*X,e[1]=(r*z-i*k-s*C)*X,e[2]=(x*v-d*M+p*_)*X,e[3]=(f*M-h*v-g*_)*X,e[4]=(l*T-o*k-c*D)*X,e[5]=(t*k-r*T+s*D)*X,e[6]=(d*b-m*v-p*S)*X,e[7]=(u*v-f*b+g*S)*X,e[8]=(o*z-a*T+c*w)*X,e[9]=(i*T-t*z-s*w)*X,e[10]=(m*M-x*b+p*y)*X,e[11]=(h*b-u*M-g*y)*X,e[12]=(a*D-o*C-l*w)*X,e[13]=(t*C-i*D+r*w)*X,e[14]=(x*S-m*_-d*y)*X,e[15]=(u*_-h*S+f*y)*X,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,h=a+a,f=s*c,g=s*u,m=s*h,x=o*u,d=o*h,p=a*h,y=l*c,S=l*u,b=l*h,_=i.x,M=i.y,v=i.z;return r[0]=(1-(x+p))*_,r[1]=(g+b)*_,r[2]=(m-S)*_,r[3]=0,r[4]=(g-b)*M,r[5]=(1-(f+p))*M,r[6]=(d+y)*M,r[7]=0,r[8]=(m+S)*v,r[9]=(d-y)*v,r[10]=(1-(f+x))*v,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=cr.set(r[0],r[1],r[2]).length(),a=cr.set(r[4],r[5],r[6]).length(),l=cr.set(r[8],r[9],r[10]).length();s<0&&(o=-o),In.copy(this);let c=1/o,u=1/a,h=1/l;return In.elements[0]*=c,In.elements[1]*=c,In.elements[2]*=c,In.elements[4]*=u,In.elements[5]*=u,In.elements[6]*=u,In.elements[8]*=h,In.elements[9]*=h,In.elements[10]*=h,t.setFromRotationMatrix(In),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=Sn,l=!1){let c=this.elements,u=2*s/(t-e),h=2*s/(i-r),f=(t+e)/(t-e),g=(i+r)/(i-r),m,x;if(l)m=s/(o-s),x=o*s/(o-s);else if(a===Sn)m=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===rs)m=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Sn,l=!1){let c=this.elements,u=2/(t-e),h=2/(i-r),f=-(t+e)/(t-e),g=-(i+r)/(i-r),m,x;if(l)m=1/(o-s),x=o/(o-s);else if(a===Sn)m=-2/(o-s),x=-(o+s)/(o-s);else if(a===rs)m=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},cr=new he,In=new yt,Xd=new he(0,0,0),Yd=new he(1,1,1),xi=new he,Vs=new he,gn=new he,Su=new yt,Au=new ln,Fn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],h=r[2],f=r[6],g=r[10];switch(t){case"XYZ":this._y=Math.asin(pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,g),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(pt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,g),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-pt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,g),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,g),this._y=0);break;default:rt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Su.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Su,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Au.setFromEuler(this),this.setFromQuaternion(Au,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fn.DEFAULT_ORDER="XYZ";as=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Zd=0,Tu=new he,ur=new ln,ii=new yt,Hs=new he,Jr=new he,Jd=new he,$d=new ln,Eu=new he(1,0,0),Ru=new he(0,1,0),Cu=new he(0,0,1),Iu={type:"added"},Kd={type:"removed"},hr={type:"childadded",child:null},xl={type:"childremoved",child:null},yl=!0,_l=!0,Jn=class n extends Zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=Ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new he,t=new Fn,i=new ln,r=new he(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new yt},normalMatrix:{value:new st}}),this.matrix=new yt,this.matrixWorld=new yt,this.matrixAutoUpdate=yl,this.matrixWorldAutoUpdate=_l,this.matrixWorldNeedsUpdate=!1,this.layers=new as,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ur.setFromAxisAngle(e,t),this.quaternion.multiply(ur),this}rotateOnWorldAxis(e,t){return ur.setFromAxisAngle(e,t),this.quaternion.premultiply(ur),this}rotateX(e){return this.rotateOnAxis(Eu,e)}rotateY(e){return this.rotateOnAxis(Ru,e)}rotateZ(e){return this.rotateOnAxis(Cu,e)}translateOnAxis(e,t){return Tu.copy(e).applyQuaternion(this.quaternion),this.position.add(Tu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Eu,e)}translateY(e){return this.translateOnAxis(Ru,e)}translateZ(e){return this.translateOnAxis(Cu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ii.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Hs.copy(e):Hs.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ii.lookAt(Jr,Hs,this.up):ii.lookAt(Hs,Jr,this.up),this.quaternion.setFromRotationMatrix(ii),r&&(ii.extractRotation(r.matrixWorld),ur.setFromRotationMatrix(ii),this.quaternion.premultiply(ur.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(nt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Iu),hr.child=e,this.dispatchEvent(hr),hr.child=null):nt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Kd),xl.child=e,this.dispatchEvent(xl),xl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(ii),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Iu),hr.child=e,this.dispatchEvent(hr),hr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,e,Jd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,$d,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),g=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),g.length>0&&(i.animations=g),m.length>0&&(i.nodes=m)}return i.object=r,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return An('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){An('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return An('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),_l}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){An('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),_l=e}};Jn.DEFAULT_UP=new he(0,1,0);Tn=class extends Jn{constructor(){super(),this.isGroup=!0,this.type="Group"}},jd={type:"move"},Tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new he,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new he),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new he,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new he,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let d=t.getJointPose(x,i),p=this._getHandJoint(c,x);d!==null&&(p.matrix.fromArray(d.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=d.radius),p.visible=d!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),g=.02,m=.005;c.inputState.pinching&&f>g+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=g-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(jd)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Tn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Ch={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ln={h:0,s:0,l:0},Bi={h:0,s:0,l:0};Qe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ot){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=xt.workingColorSpace){return this.r=e,this.g=t,this.b=i,xt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=xt.workingColorSpace){if(e=zd(e,1),t=pt(t,0,1),i=pt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=bl(o,s,e+1/3),this.g=bl(o,s,e),this.b=bl(o,s,e-1/3)}return xt.colorSpaceToWorking(this,r),this}setStyle(e,t=Ot){function i(s){s!==void 0&&parseFloat(s)<1&&rt("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:rt("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);rt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ot){let i=Ch[e.toLowerCase()];return i!==void 0?this.setHex(i,t):rt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=li(e.r),this.g=li(e.g),this.b=li(e.b),this}copyLinearToSRGB(e){return this.r=Mr(e.r),this.g=Mr(e.g),this.b=Mr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ot){return xt.workingToColorSpace(on.copy(this),e),Math.round(pt(on.r*255,0,255))*65536+Math.round(pt(on.g*255,0,255))*256+Math.round(pt(on.b*255,0,255))}getHexString(e=Ot){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.workingToColorSpace(on.copy(this),t);let i=on.r,r=on.g,s=on.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=xt.workingColorSpace){return xt.workingToColorSpace(on.copy(this),t),e.r=on.r,e.g=on.g,e.b=on.b,e}getStyle(e=Ot){xt.workingToColorSpace(on.copy(this),e);let t=on.r,i=on.g,r=on.b;return e!==Ot?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Ln),this.setHSL(Ln.h+e,Ln.s+t,Ln.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ln),e.getHSL(Bi),Ln.s===0&&(Ln.h=Bi.h),Bi.s===0&&(Bi.h=Ln.h);let i=dl(Ln.h,Bi.h,t),r=dl(Ln.s,Bi.s,t),s=dl(Ln.l,Bi.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new Qe;Qe.NAMES=Ch;wi=class extends Jn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Pn=new he,ri=new he,Ml=new he,si=new he,fr=new he,dr=new he,Lu=new he,wl=new he,Sl=new he,Al=new he,Tl=new St,El=new St,Rl=new St,ls=class n{constructor(e=new he,t=new he,i=new he){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Pn.subVectors(e,t),r.cross(Pn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Pn.subVectors(r,t),ri.subVectors(i,t),Ml.subVectors(e,t);let o=Pn.dot(Pn),a=Pn.dot(ri),l=Pn.dot(Ml),c=ri.dot(ri),u=ri.dot(Ml),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;let f=1/h,g=(c*l-a*u)*f,m=(o*u-a*l)*f;return s.set(1-g-m,m,g)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,si)===null?!1:si.x>=0&&si.y>=0&&si.x+si.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,si)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,si.x),l.addScaledVector(o,si.y),l.addScaledVector(a,si.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return Tl.setScalar(0),El.setScalar(0),Rl.setScalar(0),Tl.fromBufferAttribute(e,t),El.fromBufferAttribute(e,i),Rl.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Tl,s.x),o.addScaledVector(El,s.y),o.addScaledVector(Rl,s.z),o}static isFrontFacing(e,t,i,r){return Pn.subVectors(i,t),ri.subVectors(e,t),Pn.cross(ri).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pn.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),Pn.cross(ri).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;fr.subVectors(r,i),dr.subVectors(s,i),wl.subVectors(e,i);let l=fr.dot(wl),c=dr.dot(wl);if(l<=0&&c<=0)return t.copy(i);Sl.subVectors(e,r);let u=fr.dot(Sl),h=dr.dot(Sl);if(u>=0&&h<=u)return t.copy(r);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(i).addScaledVector(fr,o);Al.subVectors(e,s);let g=fr.dot(Al),m=dr.dot(Al);if(m>=0&&g<=m)return t.copy(s);let x=g*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(i).addScaledVector(dr,a);let d=u*m-g*h;if(d<=0&&h-u>=0&&g-m>=0)return Lu.subVectors(s,r),a=(h-u)/(h-u+(g-m)),t.copy(r).addScaledVector(Lu,a);let p=1/(d+x+f);return o=x*p,a=f*p,t.copy(i).addScaledVector(fr,o).addScaledVector(dr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},$n=class{constructor(e=new he(1/0,1/0,1/0),t=new he(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Dn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Dn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Dn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Dn):Dn.fromBufferAttribute(s,o),Dn.applyMatrix4(e.matrixWorld),this.expandByPoint(Dn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Gs.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Gs.copy(i.boundingBox)),Gs.applyMatrix4(e.matrixWorld),this.union(Gs)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Dn),Dn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter($r),Ws.subVectors(this.max,$r),pr.subVectors(e.a,$r),mr.subVectors(e.b,$r),gr.subVectors(e.c,$r),!Cl(Qd,pr,mr,gr,Ws)))return!1;yi.subVectors(mr,pr),_i.subVectors(gr,mr),zi.subVectors(pr,gr);let t=[0,-yi.z,yi.y,0,-_i.z,_i.y,0,-zi.z,zi.y,yi.z,0,-yi.x,_i.z,0,-_i.x,zi.z,0,-zi.x,-yi.y,yi.x,0,-_i.y,_i.x,0,-zi.y,zi.x,0];return Cl(t,pr,mr,gr,Ws)?(qs.crossVectors(yi,_i),t=[qs.x,qs.y,qs.z],Cl(t,pr,mr,gr,Ws)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Dn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Dn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},oi=[new he,new he,new he,new he,new he,new he,new he,new he],Dn=new he,Gs=new $n,pr=new he,mr=new he,gr=new he,yi=new he,_i=new he,zi=new he,$r=new he,Ws=new he,qs=new he,Vi=new he,Qd=[1,0,0,0,1,0,0,0,1];zt=new he,Xs=new ut,ep=0,an=class extends Zn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ep++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Sh,this.updateRanges=[],this.gpuType=pn,this.version=0,this._normalizationScale=e!==void 0?pc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Xs.fromBufferAttribute(this,t),Xs.applyMatrix3(e),this.setXY(t,Xs.x,Xs.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Vd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Hd(e,this.array)}},Er=class extends an{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Rr=class extends an{constructor(e,t,i){super(new Uint32Array(e),t,i)}},Rt=class extends an{constructor(e,t,i){super(new Float32Array(e),t,i)}},tp=new $n,Kr=new he,Il=new he,Si=class{constructor(e=new he,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):tp.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Kr.subVectors(e,this.center);let t=Kr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Kr,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Il.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Kr.copy(e.center).add(Il)),this.expandByPoint(Kr.copy(e.center).sub(Il))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},np=0,wn=new yt,Ll=new Jn,vr=new he,vn=new $n,jr=new $n,Wn=new he,Ys=new he,Zs=new he,jt=class n extends Zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=Ss(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Od(e)?Rr:Er)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new st().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return wn.makeRotationFromQuaternion(e),this.applyMatrix4(wn),this}rotateX(e){return wn.makeRotationX(e),this.applyMatrix4(wn),this}rotateY(e){return wn.makeRotationY(e),this.applyMatrix4(wn),this}rotateZ(e){return wn.makeRotationZ(e),this.applyMatrix4(wn),this}translate(e,t,i){return wn.makeTranslation(e,t,i),this.applyMatrix4(wn),this}scale(e,t,i){return wn.makeScale(e,t,i),this.applyMatrix4(wn),this}lookAt(e){return Ll.lookAt(e),Ll.updateMatrix(),this.applyMatrix4(Ll.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vr).negate(),this.translate(vr.x,vr.y,vr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Rt(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&rt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new he(-1/0,-1/0,-1/0),new he(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];vn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ys.addVectors(this.boundingBox.min,vn.min),Zs.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(Ys),this.boundingBox.expandByPoint(Zs)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new he,1/0);return}if(e){let i=this.boundingSphere.center;if(vn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];jr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ys.addVectors(vn.min,jr.min),Zs.addVectors(vn.max,jr.max),vn.expandByPoint(Ys),vn.expandByPoint(Zs)):(vn.expandByPoint(jr.min),vn.expandByPoint(jr.max))}vn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Wn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Wn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Wn.fromBufferAttribute(a,c),l&&(vr.fromBufferAttribute(e,c),Wn.add(vr)),r=Math.max(r,i.distanceToSquared(Wn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new an(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let D=0;D<i.count;D++)a[D]=new he,l[D]=new he;let u=new he,h=new he,f=new he,g=new ut,m=new ut,x=new ut,d=new he,p=new he;function y(D,T,C){c[D]=c[T]=c[C]=1,u.fromBufferAttribute(i,D),h.fromBufferAttribute(i,T),f.fromBufferAttribute(i,C),g.fromBufferAttribute(s,D),m.fromBufferAttribute(s,T),x.fromBufferAttribute(s,C),h.sub(u),f.sub(u),m.sub(g),x.sub(g);let z=1/(m.x*x.y-x.x*m.y);isFinite(z)&&(d.copy(h).multiplyScalar(x.y).addScaledVector(f,-m.y).multiplyScalar(z),p.copy(f).multiplyScalar(m.x).addScaledVector(h,-x.x).multiplyScalar(z),a[D].add(d),a[T].add(d),a[C].add(d),l[D].add(p),l[T].add(p),l[C].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let D=0,T=S.length;D<T;++D){let C=S[D],z=C.start,k=C.count;for(let B=z,X=Math.min(e.count,z+k);B<X;B+=3)y(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let b=new he,_=new he,M=new he,v=new he;function w(D){M.fromBufferAttribute(r,D),v.copy(M);let T=a[D];b.copy(T),b.sub(M.multiplyScalar(M.dot(T))).normalize(),b.lengthSq()===0&&(Math.abs(v.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(v,b).normalize()),_.crossVectors(v,T);let z=_.dot(l[D])<0?-1:1;o.setXYZW(D,b.x,b.y,b.z,z)}for(let D=0,T=i.count;D<T;++D)c[D]&&w(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new an(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,g=i.count;f<g;f++)i.setXYZ(f,0,0,0);let r=new he,s=new he,o=new he,a=new he,l=new he,c=new he,u=new he,h=new he;if(e)for(let f=0,g=e.count;f<g;f+=3){let m=e.getX(f+0),x=e.getX(f+1),d=e.getX(f+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,d),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,d),a.add(u),l.add(u),c.add(u),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(d,c.x,c.y,c.z)}else for(let f=0,g=t.count;f<g;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Wn.fromBufferAttribute(e,t),Wn.normalize(),e.setXYZ(t,Wn.x,Wn.y,Wn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),g=0,m=0;for(let x=0,d=l.length;x<d;x++){a.isInterleavedBufferAttribute?g=l[x]*a.data.stride+a.offset:g=l[x]*u;for(let p=0;p<u;p++)f[m++]=c[g++]}return new an(f,u,h)}if(this.index===null)return rt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,i);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],g=e(f,i);l.push(g)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let g=c[h];u.push(g.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],h=s[c];for(let f=0,g=h.length;f<g;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pl=new he,ip=new he,rp=new st,Nn=class{constructor(e=new he(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Pl.subVectors(i,t).cross(ip.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(Pl),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||rp.getNormalMatrix(e),r=this.coplanarPoint(Pl).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},sp=0,Ai=class extends Zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=Ss(),this.name="",this.type="Material",this.blending=Or,this.side=ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ql,this.blendDst=Xl,this.blendEquation=Zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=wr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mo,this.stencilZFail=mo,this.stencilZPass=mo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){rt(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){rt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Nn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ut().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ut().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ai=new he,Dl=new he,Js=new he,$s=new he,Co=class{constructor(e=new he,t=new he(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ai.copy(this.origin).addScaledVector(this.direction,t),ai.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Dl.copy(e).add(t).multiplyScalar(.5),Js.copy(t).sub(e).normalize(),$s.copy(this.origin).sub(Dl);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Js),a=$s.dot(this.direction),l=-$s.dot(Js),c=$s.lengthSq(),u=Math.abs(1-o*o),h,f,g,m;if(u>0)if(h=o*l-a,f=o*a-l,m=s*u,h>=0)if(f>=-m)if(f<=m){let x=1/u;h*=x,f*=x,g=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=s,h=Math.max(0,-(o*f+a)),g=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(o*f+a)),g=-h*h+f*(f+2*l)+c;else f<=-m?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-l),s),g=-h*h+f*(f+2*l)+c):f<=m?(h=0,f=Math.min(Math.max(-s,-l),s),g=f*(f+2*l)+c):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-l),s),g=-h*h+f*(f+2*l)+c);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),g=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Dl).addScaledVector(Js,f),g}intersectSphere(e,t){if(e.radius<0)return null;ai.subVectors(e.center,this.origin);let i=ai.dot(this.direction),r=ai.dot(ai)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,ai)!==null}intersectTriangle(e,t,i,r,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=e.x-o.x,f=e.y-o.y,g=e.z-o.z,m=t.x-o.x,x=t.y-o.y,d=t.z-o.z,p=i.x-o.x,y=i.y-o.y,S=i.z-o.z,b=Math.abs(l),_=Math.abs(c),M=Math.abs(u),v,w,D,T,C,z,k,B,X,j,Y,ee;if(b>=_&&b>=M?(D=l,z=h,X=m,ee=p,l>=0?(v=c,w=u,T=f,C=g,k=x,B=d,j=y,Y=S):(v=u,w=c,T=g,C=f,k=d,B=x,j=S,Y=y)):_>=M?(D=c,z=f,X=x,ee=y,c>=0?(v=u,w=l,T=g,C=h,k=d,B=m,j=S,Y=p):(v=l,w=u,T=h,C=g,k=m,B=d,j=p,Y=S)):(D=u,z=g,X=d,ee=S,u>=0?(v=l,w=c,T=h,C=f,k=m,B=x,j=p,Y=y):(v=c,w=l,T=f,C=h,k=x,B=m,j=y,Y=p)),D===0)return null;let Q=v/D,R=w/D,P=1/D,I=T-Q*z,Z=C-R*z,L=k-Q*X,O=B-R*X,W=j-Q*ee,ie=Y-R*ee,te=W*O-ie*L,ue=I*ie-Z*W,Pe=L*Z-O*I;if(r){if(te<0||ue<0||Pe<0)return null}else if((te<0||ue<0||Pe<0)&&(te>0||ue>0||Pe>0))return null;let xe=te+ue+Pe;if(xe===0)return null;let $=P*(te*z+ue*X+Pe*ee);return(xe>0?$<0:$>0)?null:this.at($/xe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Io=class extends Ai{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=Yl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Pu=new yt,Hi=new Co,Ks=new Si,Du=new he,js=new he,Qs=new he,eo=new he,Nu=new he,Fu=new he,Uu=new he,to=new ut,no=new ut,io=new ut,Nl=new St,ro=new St,Ou=new he,so=new he,Vt=class extends Jn{constructor(e=new jt,t=new Io){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let r=this.geometry,s=r.attributes[e],o=r.morphAttributes[e],a=r.morphTargetsRelative;i.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(o&&l){ro.setScalar(0);for(let c=0,u=o.length;c<u;c++){let h=l[c];h!==0&&(Nl.fromBufferAttribute(o[c],t),a?ro.addScaledVector(Nl,h):ro.addScaledVector(Nl.sub(i),h))}i.add(ro)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ks.copy(i.boundingSphere),Ks.applyMatrix4(s),Hi.copy(e.ray).recast(e.near),!(Ks.containsPoint(Hi.origin)===!1&&(Hi.intersectSphere(Ks,Du)===null||Hi.origin.distanceToSquared(Du)>(e.far-e.near)**2))&&(Pu.copy(s).invert(),Hi.copy(e.ray).applyMatrix4(Pu),!(i.boundingBox!==null&&Hi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Hi)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,g=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let d=f[m],p=o[d.materialIndex],y=Math.max(d.start,g.start),S=Math.min(a.count,Math.min(d.start+d.count,g.start+g.count));for(let b=y,_=S;b<_;b+=3){let M=a.getX(b),v=a.getX(b+1),w=a.getX(b+2);r=oo(this,p,e,i,c,u,h,M,v,w),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=d.materialIndex,t.push(r))}}else{let m=Math.max(0,g.start),x=Math.min(a.count,g.start+g.count);for(let d=m,p=x;d<p;d+=3){let y=a.getX(d),S=a.getX(d+1),b=a.getX(d+2);r=oo(this,o,e,i,c,u,h,y,S,b),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let d=f[m],p=o[d.materialIndex],y=Math.max(d.start,g.start),S=Math.min(l.count,Math.min(d.start+d.count,g.start+g.count));for(let b=y,_=S;b<_;b+=3){let M=b,v=b+1,w=b+2;r=oo(this,p,e,i,c,u,h,M,v,w),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=d.materialIndex,t.push(r))}}else{let m=Math.max(0,g.start),x=Math.min(l.count,g.start+g.count);for(let d=m,p=x;d<p;d+=3){let y=d,S=d+1,b=d+2;r=oo(this,o,e,i,c,u,h,y,S,b),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}};cs=class extends fn{constructor(e=null,t=1,i=1,r,s,o,a,l,c=Pt,u=Pt,h,f){super(null,o,a,l,c,u,r,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Kn=class extends an{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},xr=new yt,ku=new yt,ao=[],Bu=new $n,ap=new yt,Qr=new Vt,es=new Si,Wi=class extends Vt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Kn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,ap)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new $n),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,xr),Bu.copy(e.boundingBox).applyMatrix4(xr),this.boundingBox.union(Bu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Si),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,xr),es.copy(e.boundingSphere).applyMatrix4(xr),this.boundingSphere.union(es)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Qr.geometry=this.geometry,Qr.material=this.material,Qr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),es.copy(this.boundingSphere),es.applyMatrix4(i),e.ray.intersectsSphere(es)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,xr),ku.multiplyMatrices(i,xr),Qr.matrixWorld=ku,Qr.raycast(e,ao);for(let o=0,a=ao.length;o<a;o++){let l=ao[o];l.instanceId=s,l.object=this,t.push(l)}ao.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Kn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new cs(new Float32Array(r*this.count),r,this.count,Zo,pn));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Gi=new Si,lp=new ut(.5,.5),lo=new he,qi=class{constructor(e=new Nn,t=new Nn,i=new Nn,r=new Nn,s=new Nn,o=new Nn){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Sn,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],h=s[5],f=s[6],g=s[7],m=s[8],x=s[9],d=s[10],p=s[11],y=s[12],S=s[13],b=s[14],_=s[15];if(r[0].setComponents(c-o,g-u,p-m,_-y).normalize(),r[1].setComponents(c+o,g+u,p+m,_+y).normalize(),r[2].setComponents(c+a,g+h,p+x,_+S).normalize(),r[3].setComponents(c-a,g-h,p-x,_-S).normalize(),i)r[4].setComponents(l,f,d,b).normalize(),r[5].setComponents(c-l,g-f,p-d,_-b).normalize();else if(r[4].setComponents(c-l,g-f,p-d,_-b).normalize(),t===Sn)r[5].setComponents(c+l,g+f,p+d,_+b).normalize();else if(t===rs)r[5].setComponents(l,f,d,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(e){Gi.center.set(0,0,0);let t=lp.distanceTo(e.center);return Gi.radius=.7071067811865476+t,Gi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(lo.x=r.normal.x>0?e.max.x:e.min.x,lo.y=r.normal.y>0?e.max.y:e.min.y,lo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(lo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},zu=new yt,Lo=class n{constructor(){this.coordinateSystem=Sn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];zu.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new qi),i[r].setFromProjectionMatrix(zu,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new qi),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}},us=class extends fn{constructor(e=[],t=hi,i,r,s,o,a,l,c,u){super(e,t,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Cr=class extends fn{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ci=class extends fn{constructor(e,t,i=On,r,s,o,a=Pt,l=Pt,c,u=Yn,h=1){if(u!==Yn&&u!==Qn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ar(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},hs=class extends ci{constructor(e,t=On,i=hi,r,s,o=Pt,a=Pt,l,c=Yn){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,r,s,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},fs=class extends fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ir=class n extends jt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,g=0;m("z","y","x",-1,-1,i,t,e,o,s,0),m("z","y","x",1,-1,i,t,-e,o,s,1),m("x","z","y",1,1,e,i,t,r,o,2),m("x","z","y",1,-1,e,i,-t,r,o,3),m("x","y","z",1,-1,e,t,i,r,s,4),m("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Rt(c,3)),this.setAttribute("normal",new Rt(u,3)),this.setAttribute("uv",new Rt(h,2));function m(x,d,p,y,S,b,_,M,v,w,D){let T=b/v,C=_/w,z=b/2,k=_/2,B=M/2,X=v+1,j=w+1,Y=0,ee=0,Q=new he;for(let R=0;R<j;R++){let P=R*C-k;for(let I=0;I<X;I++){let Z=I*T-z;Q[x]=Z*y,Q[d]=P*S,Q[p]=B,c.push(Q.x,Q.y,Q.z),Q[x]=0,Q[d]=0,Q[p]=M>0?1:-1,u.push(Q.x,Q.y,Q.z),h.push(I/v),h.push(1-R/w),Y+=1}}for(let R=0;R<w;R++)for(let P=0;P<v;P++){let I=f+P+X*R,Z=f+P+X*(R+1),L=f+(P+1)+X*(R+1),O=f+(P+1)+X*R;l.push(I,Z,O),l.push(Z,L,O),ee+=6}a.addGroup(g,ee,D),g+=ee,f+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Un=class n extends jt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,h=e/a,f=t/l,g=[],m=[],x=[],d=[];for(let p=0;p<u;p++){let y=p*f-o;for(let S=0;S<c;S++){let b=S*h-s;m.push(b,-y,0),x.push(0,0,1),d.push(S/a),d.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let S=y+c*p,b=y+c*(p+1),_=y+1+c*(p+1),M=y+1+c*p;g.push(S,b,M),g.push(b,_,M)}this.setIndex(g),this.setAttribute("position",new Rt(m,3)),this.setAttribute("normal",new Rt(x,3)),this.setAttribute("uv",new Rt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};Ih={clone:Ki,merge:cn},up=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mn=class extends Ai{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=up,this.fragmentShader=hp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ki(e.uniforms),this.uniformsGroups=cp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Qe().setHex(r.value);break;case"v2":this.uniforms[i].value=new ut().fromArray(r.value);break;case"v3":this.uniforms[i].value=new he().fromArray(r.value);break;case"v4":this.uniforms[i].value=new St().fromArray(r.value);break;case"m3":this.uniforms[i].value=new st().fromArray(r.value);break;case"m4":this.uniforms[i].value=new yt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Lr=class extends mn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ds=class extends Ai{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ra,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Pr=class extends ds{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ut(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Qe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Qe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Qe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return pt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return An('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){An('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Dr=class extends Ai{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Po=class extends Ai{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};Ti=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Do=class extends Ti{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ul,endingEnd:Ul}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ol:s=e,a=2*t-i;break;case kl:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ol:o=e,l=2*i-t;break;case kl:o=1,l=i+r[1]-r[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,g=this._weightNext,m=(i-t)/(r-t),x=m*m,d=x*m,p=-f*d+2*f*x-f*m,y=(1+f)*d+(-1.5-2*f)*x+(-.5+f)*m+1,S=(-1-g)*d+(1.5+g)*x+.5*m,b=g*d-g*x;for(let _=0;_!==a;++_)s[_]=p*o[u+_]+y*o[c+_]+S*o[l+_]+b*o[h+_];return s}},No=class extends Ti{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(r-t),h=1-u;for(let f=0;f!==a;++f)s[f]=o[c+f]*h+o[l+f]*u;return s}},Fo=class extends Ti{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Uo=class extends Ti{interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let m=(i-t)/(r-t),x=1-m;for(let d=0;d!==a;++d)s[d]=o[c+d]*x+o[l+d]*m;return s}let f=a*2,g=e-1;for(let m=0;m!==a;++m){let x=o[c+m],d=o[l+m],p=g*f+m*2,y=h[p],S=h[p+1],b=e*f+m*2,_=u[b],M=u[b+1],v=dp(i,t,y,_,r);s[m]=Lh(v,x,S,M,d)}return s}};yn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=yr(t,this.TimeBufferType),this.values=yr(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:yr(e.times,Array),values:yr(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),co(e.settings)&&(i.settings={inTangents:yr(e.settings.inTangents,Array),outTangents:yr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Fo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new No(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Do(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Uo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ts:t=this.InterpolantFactoryMethodDiscrete;break;case So:t=this.InterpolantFactoryMethodLinear;break;case po:t=this.InterpolantFactoryMethodSmooth;break;case Fl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return rt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ts;case this.InterpolantFactoryMethodLinear:return So;case this.InterpolantFactoryMethodSmooth:return po;case this.InterpolantFactoryMethodBezier:return Fl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;co(this.settings)&&(Hu(this.settings.inTangents,e),Hu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;co(this.settings)&&(Gu(this.settings.inTangents,e),Gu(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(nt("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(nt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){nt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){nt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&Bd(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){nt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===po,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let h=a*i,f=h-i,g=h+i;for(let m=0;m!==i;++m){let x=t[h+m];if(x!==t[f+m]||x!==t[g+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*i,f=o*i;for(let g=0;g!==i;++g)t[f+g]=t[h+g]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,co(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};yn.prototype.ValueTypeName="";yn.prototype.TimeBufferType=Float32Array;yn.prototype.ValueBufferType=Float32Array;yn.prototype.DefaultInterpolation=So;Ei=class extends yn{constructor(e,t,i){super(e,t,i)}};Ei.prototype.ValueTypeName="bool";Ei.prototype.ValueBufferType=Array;Ei.prototype.DefaultInterpolation=ts;Ei.prototype.InterpolantFactoryMethodLinear=void 0;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;Oo=class extends yn{constructor(e,t,i,r){super(e,t,i,r)}};Oo.prototype.ValueTypeName="color";ko=class extends yn{constructor(e,t,i,r){super(e,t,i,r)}};ko.prototype.ValueTypeName="number";Bo=class extends Ti{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)ln.slerpFlat(s,0,o,c-a,o,c,l);return s}},ps=class extends yn{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Bo(this.times,this.values,this.getValueSize(),e)}};ps.prototype.ValueTypeName="quaternion";ps.prototype.InterpolantFactoryMethodSmooth=void 0;Ri=class extends yn{constructor(e,t,i){super(e,t,i)}};Ri.prototype.ValueTypeName="string";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=ts;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;zo=class extends yn{constructor(e,t,i,r){super(e,t,i,r)}};zo.prototype.ValueTypeName="vector";Vo=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let g=c[h],m=c[h+1];if(g.global&&(g.lastIndex=0),g.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ph=new Vo,Ho=class{constructor(e){this.manager=e!==void 0?e:Ph,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ho.DEFAULT_MATERIAL_NAME="__DEFAULT";uo=new he,ho=new ln,qn=new he,Xi=class extends Jn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yt,this.projectionMatrix=new yt,this.projectionMatrixInverse=new yt,this.coordinateSystem=Sn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(uo,ho,qn),qn.x===1&&qn.y===1&&qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uo,ho,qn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let r=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(uo,ho,qn),qn.x===1&&qn.y===1&&qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uo,ho,qn.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},bi=new he,Wu=new ut,qu=new ut,xn=class extends Xi{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ao*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(fl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ao*2*Math.atan(Math.tan(fl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bi.x,bi.y).multiplyScalar(-e/bi.z),bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(bi.x,bi.y).multiplyScalar(-e/bi.z)}getViewSize(e,t){return this.getViewBounds(e,Wu,qu),t.subVectors(qu,Wu)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(fl*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Nr=class extends Xi{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},_r=-90,br=1,Fr=class extends Jn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new xn(_r,br,e,t);r.layers=this.layers,this.add(r);let s=new xn(_r,br,e,t);s.layers=this.layers,this.add(s);let o=new xn(_r,br,e,t);o.layers=this.layers,this.add(o);let a=new xn(_r,br,e,t);a.layers=this.layers,this.add(a);let l=new xn(_r,br,e,t);l.layers=this.layers,this.add(l);let c=new xn(_r,br,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===Sn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===rs)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let d=!1;e.isWebGLRenderer===!0?d=e.state.buffers.depth.getReversed():d=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,r),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,g),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Go=class extends xn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},gc="\\[\\]\\.:\\/",pp=new RegExp("["+gc+"]","g"),vc="[^"+gc+"]",mp="[^"+gc.replace("\\.","")+"]",gp=/((?:WC+[\/:])*)/.source.replace("WC",vc),vp=/(WCOD+)?/.source.replace("WCOD",mp),xp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vc),yp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vc),_p=new RegExp("^"+gp+vp+xp+yp+"$"),bp=["material","materials","bones","map"],fo=["__proto__","constructor","prototype"],Bl=class{constructor(e,t,i){let r=i||Nt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Nt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(pp,"")}static parseTrackName(e){let t=_p.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);bp.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){rt("PropertyBinding: No target node found for track: "+this.path+".");return}if(fo.includes(i)||fo.includes(t.objectIndex)||fo.includes(r)||fo.includes(s)){nt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){nt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){nt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){nt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){nt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){nt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;nt("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(o[s]===void 0){nt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Nt.Composite=Bl;Nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Nt.prototype.GetterByBindingType=[Nt.prototype._getValue_direct,Nt.prototype._getValue_array,Nt.prototype._getValue_arrayElement,Nt.prototype._getValue_toArray];Nt.prototype.SetterByBindingTypeAndVersioning=[[Nt.prototype._setValue_direct,Nt.prototype._setValue_direct_setNeedsUpdate,Nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_array,Nt.prototype._setValue_array_setNeedsUpdate,Nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_arrayElement,Nt.prototype._setValue_arrayElement_setNeedsUpdate,Nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_fromArray,Nt.prototype._setValue_fromArray_setNeedsUpdate,Nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Ux=new Float32Array(1),zl=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?rt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function ef(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Ip(n){let e=new WeakMap;function t(l,c){let u=l.array,h=l.usage,f=u.byteLength,g=n.createBuffer();n.bindBuffer(c,g),n.bufferData(c,u,h),l.onUploadCallback();let m;if(u instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=n.HALF_FLOAT;else if(u instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=n.SHORT;else if(u instanceof Uint32Array)m=n.UNSIGNED_INT;else if(u instanceof Int32Array)m=n.INT;else if(u instanceof Int8Array)m=n.BYTE;else if(u instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,u){let h=c.array,f=c.updateRanges;if(n.bindBuffer(u,l),f.length===0)n.bufferSubData(u,0,h);else{f.sort(r);let g=0;for(let m=1;m<f.length;m++){let x=f[g],d=f[m];d.start<=x.start+x.count+1?x.count=Math.max(x.count,d.start+d.count-x.start):(++g,f[g]=d)}f.length=g+1;for(let m=0,x=f.length;m<x;m++){let d=f[m];n.bufferSubData(u,d.start*h.BYTES_PER_ELEMENT,h,d.start,d.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:s,remove:o,update:a}}function Da(n,e,t){return new Es(n,{minFilter:jn,generateMipmaps:e,type:bn,colorSpace:ns,depthBuffer:t})}function zr(n,e,t){return new mn({name:n,uniforms:e,vertexShader:lt.cube_vert,fragmentShader:t,side:dn,blending:Yi,depthTest:!1,depthWrite:!1})}function Dh(n){return zr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Nh(n){return zr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function fg(){return zr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function pg(n,e,t,i,r,s){let o=new Qe(0),a=r===!0?0:1,l,c,u=null,h=0,f=null,g=new WeakMap,m=null;function x(_){let M=_.isScene===!0?_.background:null;if(M&&M.isTexture){let v=M.mapping;(v===hi||v===Ci||v===gs||v===vs)&&_.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=d(_):M=e.get(M)}return M}function d(_){let M=_.background,v=g.get(_);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},g.set(_,v));let w=_.backgroundBlurriness;if(v.texture!==M||v.version!==M.pmremVersion||v.blurriness!==w){let D=M.image;if(!(D&&(M.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;m===null&&(m=new Mc(n)),v.renderTarget=m.fromTexture(M,w,v.renderTarget),v.texture!==M&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),M.addEventListener("dispose",v.onTextureDispose),v.texture=M),v.version=M.pmremVersion,v.blurriness=w}return v.renderTarget.texture}function p(_){let M=!1,v=x(_);v===null?S(o,a):v&&v.isColor&&(S(v,1),M=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(_,M){let v=x(M);v&&v.isCubeTexture?(c===void 0&&(c=new Vt(new Ir(1,1,1),new mn({name:"BackgroundCubeMaterial",uniforms:Ki(ti.backgroundCube.uniforms),vertexShader:ti.backgroundCube.vertexShader,fragmentShader:ti.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,D,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(dg.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(tf),c.material.toneMapped=xt.getTransfer(v.colorSpace)!==wt,(u!==v||h!==v.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=v,h=v.version,f=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Vt(new Un(2,2),new mn({name:"BackgroundMaterial",uniforms:Ki(ti.background.uniforms),vertexShader:ti.background.vertexShader,fragmentShader:ti.background.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=xt.getTransfer(v.colorSpace)!==wt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||h!==v.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=v,h=v.version,f=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function S(_,M){_.getRGB(Ia,mc(n)),t.buffers.color.setClear(Ia.r,Ia.g,Ia.b,M,s)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),g=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(_,M=1){o.set(_),a=M,S(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,S(o,a)},render:p,addToRenderList:y,dispose:b}}function mg(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null),s=r,o=!1;function a(C,z,k,B,X){let j=!1,Y=h(C,B,k,z);s!==Y&&(s=Y,c(s.object)),j=g(C,B,k,X),j&&m(C,B,k,X),X!==null&&e.update(X,n.ELEMENT_ARRAY_BUFFER),(j||o)&&(o=!1,b(C,z,k,B),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return n.createVertexArray()}function c(C){return n.bindVertexArray(C)}function u(C){return n.deleteVertexArray(C)}function h(C,z,k,B){let X=B.wireframe===!0,j=i[z.id];j===void 0&&(j={},i[z.id]=j);let Y=C.isInstancedMesh===!0?C.id:0,ee=j[Y];ee===void 0&&(ee={},j[Y]=ee);let Q=ee[k.id];Q===void 0&&(Q={},ee[k.id]=Q);let R=Q[X];return R===void 0&&(R=f(l()),Q[X]=R),R}function f(C){let z=[],k=[],B=[];for(let X=0;X<t;X++)z[X]=0,k[X]=0,B[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:k,attributeDivisors:B,object:C,attributes:{},index:null}}function g(C,z,k,B){let X=s.attributes,j=z.attributes,Y=0,ee=k.getAttributes();for(let Q in ee)if(ee[Q].location>=0){let P=X[Q],I=j[Q];if(I===void 0&&(Q==="instanceMatrix"&&C.instanceMatrix&&(I=C.instanceMatrix),Q==="instanceColor"&&C.instanceColor&&(I=C.instanceColor)),P===void 0||P.attribute!==I||I&&P.data!==I.data)return!0;Y++}return s.attributesNum!==Y||s.index!==B}function m(C,z,k,B){let X={},j=z.attributes,Y=0,ee=k.getAttributes();for(let Q in ee)if(ee[Q].location>=0){let P=j[Q];P===void 0&&(Q==="instanceMatrix"&&C.instanceMatrix&&(P=C.instanceMatrix),Q==="instanceColor"&&C.instanceColor&&(P=C.instanceColor));let I={};I.attribute=P,P&&P.data&&(I.data=P.data),X[Q]=I,Y++}s.attributes=X,s.attributesNum=Y,s.index=B}function x(){let C=s.newAttributes;for(let z=0,k=C.length;z<k;z++)C[z]=0}function d(C){p(C,0)}function p(C,z){let k=s.newAttributes,B=s.enabledAttributes,X=s.attributeDivisors;k[C]=1,B[C]===0&&(n.enableVertexAttribArray(C),B[C]=1),X[C]!==z&&(n.vertexAttribDivisor(C,z),X[C]=z)}function y(){let C=s.newAttributes,z=s.enabledAttributes;for(let k=0,B=z.length;k<B;k++)z[k]!==C[k]&&(n.disableVertexAttribArray(k),z[k]=0)}function S(C,z,k,B,X,j,Y){Y===!0?n.vertexAttribIPointer(C,z,k,X,j):n.vertexAttribPointer(C,z,k,B,X,j)}function b(C,z,k,B){x();let X=B.attributes,j=k.getAttributes(),Y=z.defaultAttributeValues;for(let ee in j){let Q=j[ee];if(Q.location>=0){let R=X[ee];if(R===void 0&&(ee==="instanceMatrix"&&C.instanceMatrix&&(R=C.instanceMatrix),ee==="instanceColor"&&C.instanceColor&&(R=C.instanceColor)),R!==void 0){let P=R.normalized,I=R.itemSize,Z=e.get(R);if(Z===void 0)continue;let L=Z.buffer,O=Z.type,W=Z.bytesPerElement,ie=O===n.INT||O===n.UNSIGNED_INT||R.gpuType===qo;if(R.isInterleavedBufferAttribute){let te=R.data,ue=te.isInterleavedBuffer===!0?te.stride:te.itemSize,Pe=R.offset;if(te.isInstancedInterleavedBuffer||te.isInstancedBufferAttribute){for(let xe=0;xe<Q.locationSize;xe++)p(Q.location+xe,te.meshPerAttribute);C.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let xe=0;xe<Q.locationSize;xe++)d(Q.location+xe);n.bindBuffer(n.ARRAY_BUFFER,L);for(let xe=0;xe<Q.locationSize;xe++)S(Q.location+xe,I/Q.locationSize,O,P,ue*W,(Pe+I/Q.locationSize*xe)*W,ie)}else{if(R.isInstancedBufferAttribute){for(let te=0;te<Q.locationSize;te++)p(Q.location+te,R.meshPerAttribute);C.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=R.meshPerAttribute*R.count)}else for(let te=0;te<Q.locationSize;te++)d(Q.location+te);n.bindBuffer(n.ARRAY_BUFFER,L);for(let te=0;te<Q.locationSize;te++)S(Q.location+te,I/Q.locationSize,O,P,I*W,I/Q.locationSize*te*W,ie)}}else if(Y!==void 0){let P=Y[ee];if(P!==void 0)switch(P.length){case 2:n.vertexAttrib2fv(Q.location,P);break;case 3:n.vertexAttrib3fv(Q.location,P);break;case 4:n.vertexAttrib4fv(Q.location,P);break;default:n.vertexAttrib1fv(Q.location,P)}}}}y()}function _(){D();for(let C in i){let z=i[C];for(let k in z){let B=z[k];for(let X in B){let j=B[X];for(let Y in j)u(j[Y].object),delete j[Y];delete B[X]}}delete i[C]}}function M(C){if(i[C.id]===void 0)return;let z=i[C.id];for(let k in z){let B=z[k];for(let X in B){let j=B[X];for(let Y in j)u(j[Y].object),delete j[Y];delete B[X]}}delete i[C.id]}function v(C){for(let z in i){let k=i[z];for(let B in k){let X=k[B];if(X[C.id]===void 0)continue;let j=X[C.id];for(let Y in j)u(j[Y].object),delete j[Y];delete X[C.id]}}}function w(C){for(let z in i){let k=i[z],B=C.isInstancedMesh===!0?C.id:0,X=k[B];if(X!==void 0){for(let j in X){let Y=X[j];for(let ee in Y)u(Y[ee].object),delete Y[ee];delete X[j]}delete k[B],Object.keys(k).length===0&&delete i[z]}}}function D(){T(),o=!0,s!==r&&(s=r,c(s.object))}function T(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:D,resetDefaultState:T,dispose:_,releaseStatesOfGeometry:M,releaseStatesOfObject:w,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:d,disableUnusedAttributes:y}}function gg(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let f=0;for(let g=0;g<u;g++)f+=c[g];t.update(f,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function vg(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(v){return!(v!==kn&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let w=v===bn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==_n&&v!==pn&&!w&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(rt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&rt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&rt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),d=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),_=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:g,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:d,maxAttributes:p,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:b,maxSamples:_,samples:M}}function xg(n){let e=this,t=null,i=0,r=!1,s=!1,o=new Nn,a=new st,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let g=h.length!==0||f||i!==0||r;return r=f,i=h.length,g},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,g){let m=h.clippingPlanes,x=h.clipIntersection,d=h.clipShadows,p=n.get(h);if(!r||m===null||m.length===0||s&&!d)s?u(null):c();else{let y=s?0:i,S=y*4,b=p.clippingState||null;l.value=b,b=u(m,f,S,g);for(let _=0;_!==S;++_)b[_]=t[_];p.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,g,m){let x=h!==null?h.length:0,d=null;if(x!==0){if(d=l.value,m!==!0||d===null){let p=g+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(d===null||d.length<p)&&(d=new Float32Array(p));for(let S=0,b=g;S!==x;++S,b+=4)o.copy(h[S]).applyMatrix4(y,a),o.normal.toArray(d,b),d[b+3]=o.constant}l.value=d,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,d}}function Sg(){return zr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${nf}u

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
	`)}function Ag(){return zr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:rf}},`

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
	`)}function Tg(){return zr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${_g}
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
	`)}function Eg(n){let e=new WeakMap,t=new WeakMap,i=null;function r(f,g=!1){return f==null?null:g?o(f):s(f)}function s(f){if(f&&f.isTexture){let g=f.mapping;if(g===gs||g===vs)if(e.has(f)){let m=e.get(f).texture;return a(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let x=new Es(m.height);return x.fromEquirectangularTexture(n,f),e.set(f,x),f.addEventListener("dispose",c),a(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let g=f.mapping,m=g===gs||g===vs,x=g===hi||g===Ci;if(m||x){let d=t.get(f),p=d!==void 0?d.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return i===null&&(i=new Na(n)),d=m?i.fromEquirectangular(f,d):i.fromCubemap(f,d),d.texture.pmremVersion=f.pmremVersion,t.set(f,d),d.texture;if(d!==void 0)return d.texture;{let y=f.image;return m&&y&&y.height>0||x&&y&&l(y)?(i===null&&(i=new Na(n)),d=m?i.fromEquirectangular(f):i.fromCubemap(f),d.texture.pmremVersion=f.pmremVersion,t.set(f,d),f.addEventListener("dispose",u),d.texture):null}}}return f}function a(f,g){return g===gs?f.mapping=hi:g===vs&&(f.mapping=Ci),f}function l(f){let g=0,m=6;for(let x=0;x<m;x++)f[x]!==void 0&&g++;return g===m}function c(f){let g=f.target;g.removeEventListener("dispose",c);let m=e.get(g);m!==void 0&&(e.delete(g),m.dispose())}function u(f){let g=f.target;g.removeEventListener("dispose",u);let m=t.get(g);m!==void 0&&(t.delete(g),m.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function Rg(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&An("WebGLRenderer: "+i+" extension not supported."),r}}}function Cg(n,e,t,i){let r={},s=new WeakMap,o=new FinalizationRegistry(m=>delete r[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let d in m.attributes)e.remove(m.attributes[d]);m.removeEventListener("dispose",a),delete r[m.id],o.unregister(m);let x=s.get(m);x&&(e.remove(x),s.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,x){return r[x.id]!==void 0||(x.addEventListener("dispose",a),r[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function u(m){let x=m.attributes;for(let d in x)e.update(x[d],n.ARRAY_BUFFER)}function h(m){let x=m.index,d=m.attributes.position,p=0;if(d===void 0)return;let y=x!==null?x.count:d.count-1,S=d.count>=65535?Rr:Er,b=new S(Math.ceil(y/3)*6,1),_=b.array;if(x!==null){let v=x.array;p=x.version;for(let w=0,D=0;w<y;w+=3){let T=v[w+0],C=v[w+1],z=v[w+2];_[D++]=T,_[D++]=C,_[D++]=C,_[D++]=z,_[D++]=z,_[D++]=T}}else{p=d.version;for(let v=0,w=0;v<y;v+=3){let D=v+0,T=v+1,C=v+2;_[w++]=D,_[w++]=T,_[w++]=T,_[w++]=C,_[w++]=C,_[w++]=D}}b.version=p;let M=s.get(m);M&&e.remove(M),s.set(m,b)}function f(m){let x=s.get(m);if(x){let d=m.index;d!==null&&x.version<d.version&&h(m)}else h(m);return s.get(m)}function g(){for(let m in r){let x=r[m].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:f,dispose:g}}function Ig(n,e,t){let i;function r(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,f){n.drawElements(i,f,s,h*o),t.update(f,i,1)}function c(h,f,g){g!==0&&(n.drawElementsInstanced(i,f,s,h*o,g),t.update(f,i,g))}function u(h,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,h,0,g);let x=0;for(let d=0;d<g;d++)x+=f[d];t.update(x,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Lg(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:nt("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Pg(n,e,t){let i=new WeakMap,r=new St;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(a);if(f===void 0||f.count!==h){let D=function(){v.dispose(),i.delete(a),a.removeEventListener("dispose",D)};f!==void 0&&f.texture.dispose();let g=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],S=0;g===!0&&(S=1),m===!0&&(S=2),x===!0&&(S=3);let b=a.attributes.position.count*S,_=1;b>e.maxTextureSize&&(_=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let M=new Float32Array(b*_*4*h),v=new os(M,b,_,h);v.type=pn,v.needsUpdate=!0;let w=S*4;for(let T=0;T<h;T++){let C=d[T],z=p[T],k=y[T],B=b*_*4*T;for(let X=0;X<C.count;X++){let j=X*w;g===!0&&(r.fromBufferAttribute(C,X),M[B+j+0]=r.x,M[B+j+1]=r.y,M[B+j+2]=r.z,M[B+j+3]=0),m===!0&&(r.fromBufferAttribute(z,X),M[B+j+4]=r.x,M[B+j+5]=r.y,M[B+j+6]=r.z,M[B+j+7]=0),x===!0&&(r.fromBufferAttribute(k,X),M[B+j+8]=r.x,M[B+j+9]=r.y,M[B+j+10]=r.z,M[B+j+11]=k.itemSize===4?r.w:1)}}f={count:h,texture:v,size:new ut(b,_)},i.set(a,f),a.addEventListener("dispose",D)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let g=0;for(let x=0;x<c.length;x++)g+=c[x];let m=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function Dg(n,e,t,i,r){let s=new WeakMap;function o(c){let u=r.render.frame,h=c.geometry,f=e.get(c,h);if(s.get(f)!==u&&(e.update(f),s.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let g=c.skeleton;s.get(g)!==u&&(g.update(),s.set(g,u))}return f}function a(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}function Fg(n,e,t,i,r,s){let o=new $t(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new jt;u.setAttribute("position",new Rt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Rt([0,2,0,0,2,0],2));let h=new Lr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Vt(u,h),g=new Nr(-1,1,1,-1,0,1),m=null,x=null,d=!1,p,y=null,S=[],b=!1,_=performance.now();this.setSize=function(M,v){o.setSize(M,v),a!==null&&a.setSize(M,v),l!==null&&l.setSize(M,v);for(let w=0;w<S.length;w++){let D=S[w];D.setSize&&D.setSize(M,v)}},this.setEffects=function(M){S=M,b=S.length>0&&S[0].isRenderPass===!0;let v=o.width,w=o.height;S.length>0&&a===null&&(a=new $t(v,w,{type:bn,depthBuffer:!1,stencilBuffer:!1}),l=new $t(v,w,{type:bn,depthBuffer:!1,stencilBuffer:!1}));let D=r===!0&&S.some(T=>T.needsDepthTexture===!0);D!==(o.depthTexture!==null)&&(D===!0&&c===null&&(c=new ci(v,w),s===!0&&(c.format=Qn,c.type=Ji)),o.dispose(),o.depthTexture=D?c:null,o.resolveDepthBuffer=D,o.storeMultisampledDepthBuffer=D);for(let T=0;T<S.length;T++){let C=S[T];C.setSize&&C.setSize(v,w),D&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(M,v){if(d||M.toneMapping===En&&S.length===0)return!1;if(y=v,v!==null){let w=v.width,D=v.height;(o.width!==w||o.height!==D)&&this.setSize(w,D)}return b===!1&&M.setRenderTarget(o),p=M.toneMapping,M.toneMapping=En,!0},this.hasRenderPass=function(){return b},this.end=function(M){M.toneMapping=p,d=!0;let v=performance.now(),w=(v-_)/1e3;_=v;let D=o,T=a;for(let C=0;C<S.length;C++){let z=S[C];z.enabled!==!1&&(z.render(M,T,D,w),z.needsSwap!==!1&&(D=T,T=T===a?l:a))}if(m!==M.outputColorSpace||x!==M.toneMapping){m=M.outputColorSpace,x=M.toneMapping,h.defines={},xt.getTransfer(m)===wt&&(h.defines.SRGB_TRANSFER="");let C=Ng[x];C&&(h.defines[C]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=D.texture,M.setRenderTarget(y),M.render(f,g),y=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}function Vr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=Oh[r];if(s===void 0&&(s=new Float32Array(r),Oh[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function qt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Xt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ua(n,e){let t=kh[e];t===void 0&&(t=new Int32Array(e),kh[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Ug(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Og(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2fv(this.addr,e),Xt(t,e)}}function kg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(qt(t,e))return;n.uniform3fv(this.addr,e),Xt(t,e)}}function Bg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4fv(this.addr,e),Xt(t,e)}}function zg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Xt(t,e)}else{if(qt(t,i))return;Vh.set(i),n.uniformMatrix2fv(this.addr,!1,Vh),Xt(t,i)}}function Vg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Xt(t,e)}else{if(qt(t,i))return;zh.set(i),n.uniformMatrix3fv(this.addr,!1,zh),Xt(t,i)}}function Hg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Xt(t,e)}else{if(qt(t,i))return;Bh.set(i),n.uniformMatrix4fv(this.addr,!1,Bh),Xt(t,i)}}function Gg(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Wg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2iv(this.addr,e),Xt(t,e)}}function qg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;n.uniform3iv(this.addr,e),Xt(t,e)}}function Xg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4iv(this.addr,e),Xt(t,e)}}function Yg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Zg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2uiv(this.addr,e),Xt(t,e)}}function Jg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;n.uniform3uiv(this.addr,e),Xt(t,e)}}function $g(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4uiv(this.addr,e),Xt(t,e)}}function Oa(n){return n.version===0&&(n.compareFunction=fc,n.needsUpdate=!0),n}function Kg(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=Oa(of):s=sf,t.setTexture2D(e||s,r)}function jg(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||cf,r)}function Qg(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Oa(af):s=uf,t.setTextureCube(e||s,r)}function e1(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||lf,r)}function t1(n){switch(n){case 5126:return Ug;case 35664:return Og;case 35665:return kg;case 35666:return Bg;case 35674:return zg;case 35675:return Vg;case 35676:return Hg;case 5124:case 35670:return Gg;case 35667:case 35671:return Wg;case 35668:case 35672:return qg;case 35669:case 35673:return Xg;case 5125:return Yg;case 36294:return Zg;case 36295:return Jg;case 36296:return $g;case 35678:case 36198:case 36298:case 36306:case 35682:return Kg;case 35679:case 36299:case 36307:return jg;case 35680:case 36300:case 36308:case 36293:return Qg;case 36289:case 36303:case 36311:case 36292:return e1}}function n1(n,e){n.uniform1fv(this.addr,e)}function i1(n,e){let t=Vr(e,this.size,2);n.uniform2fv(this.addr,t)}function r1(n,e){let t=Vr(e,this.size,3);n.uniform3fv(this.addr,t)}function s1(n,e){let t=Vr(e,this.size,4);n.uniform4fv(this.addr,t)}function o1(n,e){let t=Vr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function a1(n,e){let t=Vr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function l1(n,e){let t=Vr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function c1(n,e){n.uniform1iv(this.addr,e)}function u1(n,e){n.uniform2iv(this.addr,e)}function h1(n,e){n.uniform3iv(this.addr,e)}function f1(n,e){n.uniform4iv(this.addr,e)}function d1(n,e){n.uniform1uiv(this.addr,e)}function p1(n,e){n.uniform2uiv(this.addr,e)}function m1(n,e){n.uniform3uiv(this.addr,e)}function g1(n,e){n.uniform4uiv(this.addr,e)}function v1(n,e,t){let i=this.cache,r=e.length,s=Ua(t,r);qt(i,s)||(n.uniform1iv(this.addr,s),Xt(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=Oa(of):o=sf;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function x1(n,e,t){let i=this.cache,r=e.length,s=Ua(t,r);qt(i,s)||(n.uniform1iv(this.addr,s),Xt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||cf,s[o])}function y1(n,e,t){let i=this.cache,r=e.length,s=Ua(t,r);qt(i,s)||(n.uniform1iv(this.addr,s),Xt(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Oa(af):o=uf;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function _1(n,e,t){let i=this.cache,r=e.length,s=Ua(t,r);qt(i,s)||(n.uniform1iv(this.addr,s),Xt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||lf,s[o])}function b1(n){switch(n){case 5126:return n1;case 35664:return i1;case 35665:return r1;case 35666:return s1;case 35674:return o1;case 35675:return a1;case 35676:return l1;case 5124:case 35670:return c1;case 35667:case 35671:return u1;case 35668:case 35672:return h1;case 35669:case 35673:return f1;case 5125:return d1;case 36294:return p1;case 36295:return m1;case 36296:return g1;case 35678:case 36198:case 36298:case 36306:case 35682:return v1;case 35679:case 36299:case 36307:return x1;case 35680:case 36300:case 36308:case 36293:return y1;case 36289:case 36303:case 36311:case 36292:return _1}}function Hh(n,e){n.seq.push(e),n.map[e.id]=e}function M1(n,e,t){let i=n.name,r=i.length;for(_c.lastIndex=0;;){let s=_c.exec(i),o=_c.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Hh(t,c===void 0?new wc(a,n,e):new Sc(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new Ac(a),Hh(t,h)),t=h}}}function Gh(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function A1(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function T1(n){xt._getMatrix(Wh,xt.workingColorSpace,n);let e=`mat3( ${Wh.elements.map(t=>t.toFixed(4))} )`;switch(xt.getTransfer(n)){case is:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return rt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function qh(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+A1(n.getShaderSource(e),a)}else return s}function E1(n,e){let t=T1(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function C1(n,e){let t=R1[e];return t===void 0?(rt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function I1(){xt.getLuminanceCoefficients(La);let n=La.x.toFixed(4),e=La.y.toFixed(4),t=La.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function L1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ts).join(`
`)}function P1(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function D1(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Ts(n){return n!==""}function Xh(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Yh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Tc(n){return n.replace(N1,F1)}function F1(n,e){let t=lt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Tc(t)}function Zh(n){return n.replace(U1,O1)}function O1(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Jh(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function B1(n){return k1[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function V1(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":z1[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}function G1(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":H1[n.combine]||"ENVMAP_BLENDING_NONE"}function W1(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=B1(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=V1(t),h=G1(t),f=L1(t),g=P1(s),m=r.createProgram(),x,d,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ts).join(`
`),x.length>0&&(x+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ts).join(`
`),d.length>0&&(d+=`
`)):(x=[Jh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ts).join(`
`),d=[Jh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==En?"#define TONE_MAPPING":"",t.toneMapping!==En?lt.tonemapping_pars_fragment:"",t.toneMapping!==En?C1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,E1("linearToOutputTexel",t.outputColorSpace),I1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ts).join(`
`)),o=Tc(o),o=Xh(o,t),o=Yh(o,t),a=Tc(a),a=Xh(a,t),a=Yh(a,t),o=Zh(o),a=Zh(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,d=["#define varying in",t.glslVersion===$i?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===$i?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let y=p+x+o,S=p+d+a,b=Gh(r,r.VERTEX_SHADER,y),_=Gh(r,r.FRAGMENT_SHADER,S);r.attachShader(m,b),r.attachShader(m,_),t.index0AttributeName!==void 0?r.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function M(T){if(n.debug.checkShaderErrors){let C=r.getProgramInfoLog(m)||"",z=r.getShaderInfoLog(b)||"",k=r.getShaderInfoLog(_)||"",B=C.trim(),X=z.trim(),j=k.trim(),Y=!0,ee=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(Y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,m,b,_);else{let Q=qh(r,b,"vertex"),R=qh(r,_,"fragment");nt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+B+`
`+Q+`
`+R)}else B!==""?rt("WebGLProgram: Program Info Log:",B):(X===""||j==="")&&(ee=!1);ee&&(T.diagnostics={runnable:Y,programLog:B,vertexShader:{log:X,prefix:x},fragmentShader:{log:j,prefix:d}})}r.deleteShader(b),r.deleteShader(_),v=new Br(r,m),w=D1(r,m)}let v;this.getUniforms=function(){return v===void 0&&M(this),v};let w;this.getAttributes=function(){return w===void 0&&M(this),w};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=r.getProgramParameter(m,w1)),D},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=S1++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=_,this}function X1(n){return n===Ii||n===Ms||n===ws}function Y1(n,e,t,i,r,s){let o=new as,a=new Ec,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,w,D,T,C,z){let k=T.fog,B=C.geometry,X=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?T.environment:null,j=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,Y=e.get(v.envMap||X,j),ee=f[v.type],Q=i.precision;v.precision!==null&&(Q=i.getMaxPrecision(v.precision),Q!==v.precision&&rt("WebGLProgram.getParameters:",v.precision,"not supported, using",Q,"instead."));let R=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,P=R!==void 0?R.length:0,I=0;B.morphAttributes.position!==void 0&&(I=1),B.morphAttributes.normal!==void 0&&(I=2),B.morphAttributes.color!==void 0&&(I=3);let Z,L,O,W;if(ee){let He=ti[ee];Z=He.vertexShader,L=He.fragmentShader}else{Z=v.vertexShader,L=v.fragmentShader;let He=a.getVertexShaderStage(v),ht=a.getFragmentShaderStage(v);a.update(v,He,ht),O=He.id,W=ht.id}let ie=n.getRenderTarget(),te=n.state.buffers.depth.getReversed(),ue=C.isInstancedMesh===!0,Pe=C.isBatchedMesh===!0,xe=!!v.map,$=!!v.matcap,H=!!Y,ce=H&&Y.isPMREMTexture===!0,pe=!!v.aoMap,be=!!v.lightMap,Me=!!v.bumpMap&&v.wireframe===!1,U=!!v.normalMap,K=!!v.displacementMap,se=!!v.emissiveMap,ye=!!v.metalnessMap,ge=!!v.roughnessMap,we=v.anisotropy>0,F=v.clearcoat>0,Te=v.diffuseRoughness>0,Ee=v.dispersion>0,Ie=v.retroreflectivity>0,fe=v.iridescence>0,Ye=v.sheen>0,Se=v.transmission>0,Fe=we&&!!v.anisotropyMap,N=F&&!!v.clearcoatMap,A=F&&!!v.clearcoatNormalMap,ne=F&&!!v.clearcoatRoughnessMap,Ae=Te&&!!v.diffuseRoughnessMap,ve=fe&&!!v.iridescenceMap,De=fe&&!!v.iridescenceThicknessMap,Ue=Ye&&!!v.sheenColorMap,re=Ye&&!!v.sheenRoughnessMap,le=!!v.specularMap,_e=!!v.specularColorMap,ke=!!v.specularIntensityMap,V=Se&&!!v.transmissionMap,me=Se&&!!v.thicknessMap,Ce=!!v.gradientMap,Ne=!!v.alphaMap,Oe=v.alphaTest>0,Be=!!v.alphaHash,tt=!!v.extensions,Le=En;v.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(Le=n.toneMapping);let ct=ce?Y.isCompressedCubeTexture?Y.image[0].mipmaps:Y.mipmaps:null,je={shaderID:ee,shaderType:v.type,shaderName:v.name,vertexShader:Z,fragmentShader:L,defines:v.defines,customVertexShaderID:O,customFragmentShaderID:W,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:Q,batching:Pe,batchingColor:Pe&&C._colorsTexture!==null,instancing:ue,instancingColor:ue&&C.instanceColor!==null,instancingMorph:ue&&C.morphTexture!==null,outputColorSpace:ie===null?n.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:xt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:xe,matcap:$,envMap:H,envMapMode:H&&Y.mapping,envMapPMREM:ce,envMapMaxLod:ce?ct.length-1:null,envMapSize:ce?ct[0].width:null,aoMap:pe,lightMap:be,bumpMap:Me,normalMap:U,displacementMap:K,emissiveMap:se,normalMapObjectSpace:U&&v.normalMapType===vh,normalMapTangentSpace:U&&v.normalMapType===Ra,packedNormalMap:U&&v.normalMapType===Ra&&X1(v.normalMap.format),metalnessMap:ye,roughnessMap:ge,anisotropy:we,anisotropyMap:Fe,clearcoat:F,clearcoatMap:N,clearcoatNormalMap:A,clearcoatRoughnessMap:ne,diffuseRoughness:Te,diffuseRoughnessMap:Ae,dispersion:Ee,retroreflection:Ie,iridescence:fe,iridescenceMap:ve,iridescenceThicknessMap:De,sheen:Ye,sheenColorMap:Ue,sheenRoughnessMap:re,specularMap:le,specularColorMap:_e,specularIntensityMap:ke,transmission:Se,transmissionMap:V,thicknessMap:me,gradientMap:Ce,opaque:v.transparent===!1&&v.blending===Or&&v.alphaToCoverage===!1,alphaMap:Ne,alphaTest:Oe,alphaHash:Be,combine:v.combine,mapUv:xe&&g(v.map.channel),aoMapUv:pe&&g(v.aoMap.channel),lightMapUv:be&&g(v.lightMap.channel),bumpMapUv:Me&&g(v.bumpMap.channel),normalMapUv:U&&g(v.normalMap.channel),displacementMapUv:K&&g(v.displacementMap.channel),emissiveMapUv:se&&g(v.emissiveMap.channel),metalnessMapUv:ye&&g(v.metalnessMap.channel),roughnessMapUv:ge&&g(v.roughnessMap.channel),anisotropyMapUv:Fe&&g(v.anisotropyMap.channel),clearcoatMapUv:N&&g(v.clearcoatMap.channel),clearcoatNormalMapUv:A&&g(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&g(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ae&&g(v.diffuseRoughnessMap.channel),iridescenceMapUv:ve&&g(v.iridescenceMap.channel),iridescenceThicknessMapUv:De&&g(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&g(v.sheenColorMap.channel),sheenRoughnessMapUv:re&&g(v.sheenRoughnessMap.channel),specularMapUv:le&&g(v.specularMap.channel),specularColorMapUv:_e&&g(v.specularColorMap.channel),specularIntensityMapUv:ke&&g(v.specularIntensityMap.channel),transmissionMapUv:V&&g(v.transmissionMap.channel),thicknessMapUv:me&&g(v.thicknessMap.channel),alphaMapUv:Ne&&g(v.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(U||we),vertexNormals:!!B.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!B.attributes.uv&&(xe||Ne),fog:!!k,useFog:v.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||B.attributes.normal===void 0&&U===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:te,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:P,morphTextureStride:I,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(He=>He.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:Le,decodeVideoTexture:xe&&v.map.isVideoTexture===!0&&xt.getTransfer(v.map.colorSpace)===wt,decodeVideoTextureEmissive:se&&v.emissiveMap.isVideoTexture===!0&&xt.getTransfer(v.emissiveMap.colorSpace)===wt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Qt,flipSided:v.side===dn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:tt&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(tt&&v.extensions.multiDraw===!0||Pe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return je.vertexUv1s=l.has(1),je.vertexUv2s=l.has(2),je.vertexUv3s=l.has(3),l.clear(),je}function x(v){let w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(let D in v.defines)w.push(D),w.push(v.defines[D]);return v.isRawShaderMaterial===!1&&(d(w,v),p(w,v)),w.push(v.customProgramCacheKey),w.join()}function d(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapPMREM),v.push(w.envMapMaxLod),v.push(w.envMapSize),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.diffuseRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.numSunLights),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numSunLightShadows),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbeGrids),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function p(v,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function y(v){let w=f[v.type],D;if(w){let T=ti[w];D=Ih.clone(T.uniforms)}else D=v.uniforms;return D}function S(v,w){let D=u.get(w);return D!==void 0?++D.usedTimes:(D=new W1(n,w,v,r),c.push(D),u.set(w,D)),D}function b(v){if(--v.usedTimes===0){let w=c.indexOf(v);c[w]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function _(v){a.remove(v)}function M(){a.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:y,acquireProgram:S,releaseProgram:b,releaseShaderCache:_,programs:c,dispose:M}}function Z1(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function J1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function $h(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Kh(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f){let g=0;return f.isInstancedMesh&&(g+=2),f.isSkinnedMesh&&(g+=1),g}function a(f,g,m,x,d,p){let y=n[e];return y===void 0?(y={id:f.id,object:f,geometry:g,material:m,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:d,group:p},n[e]=y):(y.id=f.id,y.object=f,y.geometry=g,y.material=m,y.materialVariant=o(f),y.groupOrder=x,y.renderOrder=f.renderOrder,y.z=d,y.group=p),e++,y}function l(f,g,m,x,d,p,y){y.reversedDepth===!0&&(d=-d);let S=a(f,g,m,x,d,p);m.transmission>0?i.push(S):m.transparent===!0?r.push(S):t.push(S)}function c(f,g,m,x,d,p){let y=a(f,g,m,x,d,p);m.transmission>0?i.unshift(y):m.transparent===!0?r.unshift(y):t.unshift(y)}function u(f,g){t.length>1&&t.sort(f||J1),i.length>1&&i.sort(g||$h),r.length>1&&r.sort(g||$h)}function h(){for(let f=e,g=n.length;f<g;f++){let m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:h,sort:u}}function $1(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new Kh,n.set(i,[o])):r>=s.length?(o=new Kh,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function K1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new he,color:new Qe};break;case"SpotLight":t={position:new he,direction:new he,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new he,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new he,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new he,halfWidth:new he,halfHeight:new he};break}return n[e.id]=t,t}}}function j1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}function ev(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function tv(n){let e=new K1,t=j1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new he,s=new yt,o=new yt;function a(c){let u=0,h=0,f=0,g=0,m=0,x=0,d=0,p=0,y=0,S=0,b=0,_=0,M=0,v=0,w=0,D=0;c.sort(ev);for(let C=0,z=c.length;C<z;C++){let k=c[C],B=k.color,X=k.intensity,j=k.distance,Y=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===Ii?Y=k.shadow.map.texture:Y=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)u+=B.r*X,h+=B.g*X,f+=B.b*X;else if(k.isSunLight){let ee=e.get(k);if(ee.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let Q=k.shadow,R=t.get(k);R.shadowIntensity=Q.intensity,R.shadowBias=Q.bias,R.shadowNormalBias=Q.normalBias,R.shadowRadius=Q.radius,R.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),i.sunShadow[m]=R,i.sunShadowMap[m]=Y;let P=Q.getViewportCount();for(let I=0;I<P;I++)i.sunShadowMatrix[x+I]=Q.getMatrix(I),i.sunShadowCascade[x+I]=Q._cascadeData[I];x+=P,m++}i.sun[g]=ee,g++}else if(k.isDirectionalLight){let ee=e.get(k);if(ee.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let Q=k.shadow,R=t.get(k);R.shadowIntensity=Q.intensity,R.shadowBias=Q.bias,R.shadowNormalBias=Q.normalBias,R.shadowRadius=Q.radius,R.shadowMapSize=Q.mapSize,i.directionalShadow[d]=R,i.directionalShadowMap[d]=Y,i.directionalShadowMatrix[d]=k.shadow.matrix,_++}i.directional[d]=ee,d++}else if(k.isSpotLight){let ee=e.get(k);ee.position.setFromMatrixPosition(k.matrixWorld),ee.color.copy(B).multiplyScalar(X),ee.distance=j,ee.coneCos=Math.cos(k.angle),ee.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),ee.decay=k.decay,i.spot[y]=ee;let Q=k.shadow;if(k.map&&(i.spotLightMap[w]=k.map,w++,Q.updateMatrices(k),k.castShadow&&D++),i.spotLightMatrix[y]=Q.matrix,k.castShadow){let R=t.get(k);R.shadowIntensity=Q.intensity,R.shadowBias=Q.bias,R.shadowNormalBias=Q.normalBias,R.shadowRadius=Q.radius,R.shadowMapSize=Q.mapSize,i.spotShadow[y]=R,i.spotShadowMap[y]=Y,v++}y++}else if(k.isRectAreaLight){let ee=e.get(k);ee.color.copy(B).multiplyScalar(X),ee.halfWidth.set(k.width*.5,0,0),ee.halfHeight.set(0,k.height*.5,0),i.rectArea[S]=ee,S++}else if(k.isPointLight){let ee=e.get(k);if(ee.color.copy(k.color).multiplyScalar(k.intensity),ee.distance=k.distance,ee.decay=k.decay,k.castShadow){let Q=k.shadow,R=t.get(k);R.shadowIntensity=Q.intensity,R.shadowBias=Q.bias,R.shadowNormalBias=Q.normalBias,R.shadowRadius=Q.radius,R.shadowMapSize=Q.mapSize,R.shadowCameraNear=Q.camera.near,R.shadowCameraFar=Q.camera.far,i.pointShadow[p]=R,i.pointShadowMap[p]=Y,i.pointShadowMatrix[p]=k.shadow.matrix,M++}i.point[p]=ee,p++}else if(k.isHemisphereLight){let ee=e.get(k);ee.skyColor.copy(k.color).multiplyScalar(X),ee.groundColor.copy(k.groundColor).multiplyScalar(X),i.hemi[b]=ee,b++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ge.LTC_FLOAT_1,i.rectAreaLTC2=Ge.LTC_FLOAT_2):(i.rectAreaLTC1=Ge.LTC_HALF_1,i.rectAreaLTC2=Ge.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let T=i.hash;(T.sunLength!==g||T.directionalLength!==d||T.pointLength!==p||T.spotLength!==y||T.rectAreaLength!==S||T.hemiLength!==b||T.numSunShadows!==m||T.numDirectionalShadows!==_||T.numPointShadows!==M||T.numSpotShadows!==v||T.numSpotMaps!==w)&&(i.sun.length=g,i.directional.length=d,i.spot.length=y,i.rectArea.length=S,i.point.length=p,i.hemi.length=b,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.directionalShadowMatrix.length=_,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+w-D,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=D,T.sunLength=g,T.directionalLength=d,T.pointLength=p,T.spotLength=y,T.rectAreaLength=S,T.hemiLength=b,T.numSunShadows=m,T.numDirectionalShadows=_,T.numPointShadows=M,T.numSpotShadows=v,T.numSpotMaps=w,i.version=Q1++)}function l(c,u){let h=0,f=0,g=0,m=0,x=0,d=0,p=u.matrixWorldInverse;for(let y=0,S=c.length;y<S;y++){let b=c[y];if(b.isSunLight){let _=i.sun[h];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(p),h++}else if(b.isDirectionalLight){let _=i.directional[f];_.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(p),f++}else if(b.isSpotLight){let _=i.spot[m];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(p),m++}else if(b.isRectAreaLight){let _=i.rectArea[x];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(p),o.identity(),s.copy(b.matrixWorld),s.premultiply(p),o.extractRotation(s),_.halfWidth.set(b.width*.5,0,0),_.halfHeight.set(0,b.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),x++}else if(b.isPointLight){let _=i.point[g];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(p),g++}else if(b.isHemisphereLight){let _=i.hemi[d];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(p),d++}}}return{setup:a,setupView:l,state:i}}function jh(n){let e=new tv(n),t=[],i=[],r=[];function s(h){u.camera=h,t.length=0,i.length=0,r.length=0}function o(h){h.isLightProbeGrid?r.push(h):t.push(h)}function a(h){i.push(h)}function l(){e.setup(t),r.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function nv(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new jh(n),e.set(r,[a])):s>=o.length?(a=new jh(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}function av(n,e,t){let i=new qi,r=new ut,s=new ut,o=new St,a=new Dr,l=new Po,c={},u=t.maxTextureSize,h={[ui]:dn,[dn]:ui,[Qt]:Qt},f=new mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:iv,fragmentShader:rv}),g=f.clone();g.defines.HORIZONTAL_PASS=1;let m=new jt;m.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Vt(m,f),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ms;let p=this.type;this.render=function(M,v,w){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||M.length===0)return;this.type===Zu&&(rt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ms);let D=n.getRenderTarget(),T=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),z=n.state;z.setBlending(Yi),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let k=p!==this.type;k&&v.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(X=>X.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,X=M.length;B<X;B++){let j=M[B],Y=j.shadow;if(Y===void 0){rt("WebGLShadowMap:",j,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;r.copy(Y.mapSize);let ee=Y.getFrameExtents();r.multiply(ee),s.copy(Y.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ee.x),r.x=s.x*ee.x,Y.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ee.y),r.y=s.y*ee.y,Y.mapSize.y=s.y));let Q=n.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=Q,Y.map===null||k===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===Ur){if(j.isPointLight){rt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new $t(r.x,r.y,{format:Ii,type:bn,minFilter:Wt,magFilter:Wt,generateMipmaps:!1}),Y.map.texture.name=j.name+".shadowMap",Y.map.depthTexture=new ci(r.x,r.y,pn),Y.map.depthTexture.name=j.name+".shadowMapDepth",Y.map.depthTexture.format=Yn,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Pt,Y.map.depthTexture.magFilter=Pt}else j.isPointLight?(Y.map=new Es(r.x),Y.map.depthTexture=new hs(r.x,On)):(Y.map=new $t(r.x,r.y),Y.map.depthTexture=new ci(r.x,r.y,On)),Y.map.depthTexture.name=j.name+".shadowMap",Y.map.depthTexture.format=Yn,this.type===ms?(Y.map.depthTexture.compareFunction=Q?hc:uc,Y.map.depthTexture.minFilter=Wt,Y.map.depthTexture.magFilter=Wt):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Pt,Y.map.depthTexture.magFilter=Pt);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==r.x||Y.map.height!==r.y)&&Y.map.setSize(r.x,r.y);let R=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();j.isPointLight!==!0&&Y.updateMatrices(j,w);let P=(Y.camera.layers.mask&4294967294)!==0?Y.camera.layers:w.layers;for(let I=0;I<R;I++){let Z=Y.getCamera(I);if(j.isPointLight){let L=Y.camera,O=Y.matrix,W=j.distance||L.far;W!==L.far&&(L.far=W,L.updateProjectionMatrix()),As.setFromMatrixPosition(j.matrixWorld),L.position.copy(As),bc.copy(L.position),bc.add(sv[I]),L.up.copy(ov[I]),L.lookAt(bc),L.updateMatrixWorld(),O.makeTranslation(-As.x,-As.y,-As.z),Qh.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(Qh,L.coordinateSystem,L.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)n.setRenderTarget(Y.map,I),n.clear();else{I===0&&(n.setRenderTarget(Y.map),n.clear());let L=Y.getViewport(I);o.set(s.x*L.x,s.y*L.y,s.x*L.z,s.y*L.w),z.viewport(o)}i=Y.getFrustum(I),b(v,w,Z,j,P,this.type)}Y.isPointLightShadow!==!0&&this.type===Ur&&y(Y,w),Y.needsUpdate=!1}p=this.type,d.needsUpdate=!1,n.setRenderTarget(D,T,C)};function y(M,v){let w=e.update(x);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,g.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,g.needsUpdate=!0),M.mapPass===null?M.mapPass=new $t(r.x,r.y,{format:Ii,type:bn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(v,null,w,f,x,null),g.uniforms.shadow_pass.value=M.mapPass.texture,g.uniforms.resolution.value.set(M.map.width,M.map.height),g.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(v,null,w,g,x,null)}function S(M,v,w,D){let T=null,C=w.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(C!==void 0)T=C;else if(T=w.isPointLight===!0?l:a,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let z=T.uuid,k=v.uuid,B=c[z];B===void 0&&(B={},c[z]=B);let X=B[k];X===void 0&&(X=T.clone(),B[k]=X,v.addEventListener("dispose",_)),T=X}if(T.visible=v.visible,T.wireframe=v.wireframe,D===Ur?T.side=v.shadowSide!==null?v.shadowSide:v.side:T.side=v.shadowSide!==null?v.shadowSide:h[v.side],T.alphaMap=v.alphaMap,T.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,T.map=v.map,T.clipShadows=v.clipShadows,T.clippingPlanes=v.clippingPlanes,T.clipIntersection=v.clipIntersection,T.displacementMap=v.displacementMap,T.displacementScale=v.displacementScale,T.displacementBias=v.displacementBias,T.wireframeLinewidth=v.wireframeLinewidth,T.linewidth=v.linewidth,w.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let z=n.properties.get(T);z.light=w}return T}function b(M,v,w,D,T,C){if(M.visible===!1)return;if(M.layers.test(T)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&C===Ur)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,M.matrixWorld);let B=e.update(M),X=M.material;if(Array.isArray(X)){let j=B.groups;for(let Y=0,ee=j.length;Y<ee;Y++){let Q=j[Y],R=X[Q.materialIndex];if(R&&R.visible){let P=S(M,R,D,C);M.onBeforeShadow(n,M,v,w,B,P,Q),n.renderBufferDirect(w,null,B,P,M,Q),M.onAfterShadow(n,M,v,w,B,P,Q)}}}else if(X.visible){let j=S(M,X,D,C);M.onBeforeShadow(n,M,v,w,B,j,null),n.renderBufferDirect(w,null,B,j,M,null),M.onAfterShadow(n,M,v,w,B,j,null)}}let k=M.children;for(let B=0,X=k.length;B<X;B++)b(k[B],v,w,D,T,C)}function _(M){M.target.removeEventListener("dispose",_);for(let w in c){let D=c[w],T=M.target.uuid;T in D&&(D[T].dispose(),delete D[T])}}}function lv(n,e){function t(){let V=!1,me=new St,Ce=null,Ne=new St(0,0,0,0);return{setMask:function(Oe){Ce!==Oe&&!V&&(n.colorMask(Oe,Oe,Oe,Oe),Ce=Oe)},setLocked:function(Oe){V=Oe},setClear:function(Oe,Be,tt,Le,ct){ct===!0&&(Oe*=Le,Be*=Le,tt*=Le),me.set(Oe,Be,tt,Le),Ne.equals(me)===!1&&(n.clearColor(Oe,Be,tt,Le),Ne.copy(me))},reset:function(){V=!1,Ce=null,Ne.set(-1,0,0,0)}}}function i(){let V=!1,me=!1,Ce=null,Ne=null,Oe=null;return{setReversed:function(Be){if(me!==Be){let tt=e.get("EXT_clip_control");Be?tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.ZERO_TO_ONE_EXT):tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.NEGATIVE_ONE_TO_ONE_EXT),me=Be;let Le=Oe;Oe=null,this.setClear(Le)}},getReversed:function(){return me},setTest:function(Be){Be?te(n.DEPTH_TEST):ue(n.DEPTH_TEST)},setMask:function(Be){Ce!==Be&&!V&&(n.depthMask(Be),Ce=Be)},setFunc:function(Be){if(me&&(Be=Rh[Be]),Ne!==Be){switch(Be){case go:n.depthFunc(n.NEVER);break;case vo:n.depthFunc(n.ALWAYS);break;case xo:n.depthFunc(n.LESS);break;case wr:n.depthFunc(n.LEQUAL);break;case yo:n.depthFunc(n.EQUAL);break;case _o:n.depthFunc(n.GEQUAL);break;case bo:n.depthFunc(n.GREATER);break;case Mo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ne=Be}},setLocked:function(Be){V=Be},setClear:function(Be){Oe!==Be&&(Oe=Be,me&&(Be=1-Be),n.clearDepth(Be))},reset:function(){V=!1,Ce=null,Ne=null,Oe=null,me=!1}}}function r(){let V=!1,me=null,Ce=null,Ne=null,Oe=null,Be=null,tt=null,Le=null,ct=null;return{setTest:function(je){V||(je?te(n.STENCIL_TEST):ue(n.STENCIL_TEST))},setMask:function(je){me!==je&&!V&&(n.stencilMask(je),me=je)},setFunc:function(je,He,ht){(Ce!==je||Ne!==He||Oe!==ht)&&(n.stencilFunc(je,He,ht),Ce=je,Ne=He,Oe=ht)},setOp:function(je,He,ht){(Be!==je||tt!==He||Le!==ht)&&(n.stencilOp(je,He,ht),Be=je,tt=He,Le=ht)},setLocked:function(je){V=je},setClear:function(je){ct!==je&&(n.clearStencil(je),ct=je)},reset:function(){V=!1,me=null,Ce=null,Ne=null,Oe=null,Be=null,tt=null,Le=null,ct=null}}}let s=new t,o=new i,a=new r,l={},c=new WeakMap,u={},h={},f={},g=new WeakMap,m=[],x=null,d=!1,p=null,y=null,S=null,b=null,_=null,M=null,v=null,w=new Qe(0,0,0),D=0,T=!1,C=null,z=null,k=null,B=null,X=null,j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,ee=0,Q=n.getParameter(n.VERSION);Q.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(Q)[1]),Y=ee>=1):Q.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),Y=ee>=2);let R=null,P={},I=n.getParameter(n.SCISSOR_BOX),Z=n.getParameter(n.VIEWPORT),L=new St().fromArray(I),O=new St().fromArray(Z);function W(V,me,Ce,Ne){let Oe=new Uint8Array(4),Be=n.createTexture();n.bindTexture(V,Be),n.texParameteri(V,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(V,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let tt=0;tt<Ce;tt++)V===n.TEXTURE_3D||V===n.TEXTURE_2D_ARRAY?n.texImage3D(me,0,n.RGBA,1,1,Ne,0,n.RGBA,n.UNSIGNED_BYTE,Oe):n.texImage2D(me+tt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Oe);return Be}let ie={};ie[n.TEXTURE_2D]=W(n.TEXTURE_2D,n.TEXTURE_2D,1),ie[n.TEXTURE_CUBE_MAP]=W(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[n.TEXTURE_2D_ARRAY]=W(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ie[n.TEXTURE_3D]=W(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),te(n.DEPTH_TEST),o.setFunc(wr),U(!1),K(Vl),te(n.CULL_FACE),be(Yi);function te(V){u[V]!==!0&&(n.enable(V),u[V]=!0)}function ue(V){u[V]!==!1&&(n.disable(V),u[V]=!1)}function Pe(V,me){return V===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===me&&f[n.READ_FRAMEBUFFER]===me?!1:(n.bindFramebuffer(n.FRAMEBUFFER,me),f[n.DRAW_FRAMEBUFFER]=me,f[n.READ_FRAMEBUFFER]=me,!0):f[V]===me?!1:(n.bindFramebuffer(V,me),f[V]=me,!0)}function xe(V){return V===n.FRAMEBUFFER&&(V=n.DRAW_FRAMEBUFFER),f[V]||null}function $(V,me){let Ce=m,Ne=!1;if(V){Ce=g.get(me),Ce===void 0&&(Ce=[],g.set(me,Ce));let Oe=V.textures;if(Ce.length!==Oe.length||Ce[0]!==n.COLOR_ATTACHMENT0){for(let Be=0,tt=Oe.length;Be<tt;Be++)Ce[Be]=n.COLOR_ATTACHMENT0+Be;Ce.length=Oe.length,Ne=!0}}else Ce[0]!==n.BACK&&(Ce[0]=n.BACK,Ne=!0);Ne&&n.drawBuffers(Ce)}function H(V){return x!==V?(n.useProgram(V),x=V,!0):!1}let ce={[Zi]:n.FUNC_ADD,[$u]:n.FUNC_SUBTRACT,[Ku]:n.FUNC_REVERSE_SUBTRACT};ce[ju]=n.MIN,ce[Qu]=n.MAX;let pe={[eh]:n.ZERO,[th]:n.ONE,[nh]:n.SRC_COLOR,[ql]:n.SRC_ALPHA,[lh]:n.SRC_ALPHA_SATURATE,[oh]:n.DST_COLOR,[rh]:n.DST_ALPHA,[ih]:n.ONE_MINUS_SRC_COLOR,[Xl]:n.ONE_MINUS_SRC_ALPHA,[ah]:n.ONE_MINUS_DST_COLOR,[sh]:n.ONE_MINUS_DST_ALPHA,[ch]:n.CONSTANT_COLOR,[uh]:n.ONE_MINUS_CONSTANT_COLOR,[hh]:n.CONSTANT_ALPHA,[fh]:n.ONE_MINUS_CONSTANT_ALPHA};function be(V,me,Ce,Ne,Oe,Be,tt,Le,ct,je){if(V===Yi){d===!0&&(ue(n.BLEND),d=!1);return}if(d===!1&&(te(n.BLEND),d=!0),V!==Ju){if(V!==p||je!==T){if((y!==Zi||_!==Zi)&&(n.blendEquation(n.FUNC_ADD),y=Zi,_=Zi),je)switch(V){case Or:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Hl:n.blendFunc(n.ONE,n.ONE);break;case Gl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Wl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:nt("WebGLState: Invalid blending: ",V);break}else switch(V){case Or:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Hl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Gl:nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wl:nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:nt("WebGLState: Invalid blending: ",V);break}S=null,b=null,M=null,v=null,w.set(0,0,0),D=0,p=V,T=je}return}Oe=Oe||me,Be=Be||Ce,tt=tt||Ne,(me!==y||Oe!==_)&&(n.blendEquationSeparate(ce[me],ce[Oe]),y=me,_=Oe),(Ce!==S||Ne!==b||Be!==M||tt!==v)&&(n.blendFuncSeparate(pe[Ce],pe[Ne],pe[Be],pe[tt]),S=Ce,b=Ne,M=Be,v=tt),(Le.equals(w)===!1||ct!==D)&&(n.blendColor(Le.r,Le.g,Le.b,ct),w.copy(Le),D=ct),p=V,T=!1}function Me(V,me){V.side===Qt?ue(n.CULL_FACE):te(n.CULL_FACE);let Ce=V.side===dn;me&&(Ce=!Ce),U(Ce),V.blending===Or&&V.transparent===!1?be(Yi):be(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),s.setMask(V.colorWrite);let Ne=V.stencilWrite;a.setTest(Ne),Ne&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),ye(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?te(n.SAMPLE_ALPHA_TO_COVERAGE):ue(n.SAMPLE_ALPHA_TO_COVERAGE)}function U(V){C!==V&&(V?n.frontFace(n.CW):n.frontFace(n.CCW),C=V)}function K(V){V!==Xu?(te(n.CULL_FACE),V!==z&&(V===Vl?n.cullFace(n.BACK):V===Yu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ue(n.CULL_FACE),z=V}function se(V){V!==k&&(Y&&n.lineWidth(V),k=V)}function ye(V,me,Ce){V?(te(n.POLYGON_OFFSET_FILL),(B!==me||X!==Ce)&&(B=me,X=Ce,o.getReversed()&&(me=-me,Ce=-Ce),n.polygonOffset(me,Ce))):ue(n.POLYGON_OFFSET_FILL)}function ge(V){V?te(n.SCISSOR_TEST):ue(n.SCISSOR_TEST)}function we(V){V===void 0&&(V=n.TEXTURE0+j-1),R!==V&&(n.activeTexture(V),R=V)}function F(V,me,Ce){Ce===void 0&&(R===null?Ce=n.TEXTURE0+j-1:Ce=R);let Ne=P[Ce];Ne===void 0&&(Ne={type:void 0,texture:void 0},P[Ce]=Ne),(Ne.type!==V||Ne.texture!==me)&&(R!==Ce&&(n.activeTexture(Ce),R=Ce),n.bindTexture(V,me||ie[V]),Ne.type=V,Ne.texture=me)}function Te(){let V=P[R];V!==void 0&&V.type!==void 0&&(n.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function Ee(){try{n.compressedTexImage2D(...arguments)}catch(V){nt("WebGLState:",V)}}function Ie(){try{n.compressedTexImage3D(...arguments)}catch(V){nt("WebGLState:",V)}}function fe(){try{n.texSubImage2D(...arguments)}catch(V){nt("WebGLState:",V)}}function Ye(){try{n.texSubImage3D(...arguments)}catch(V){nt("WebGLState:",V)}}function Se(){try{n.compressedTexSubImage2D(...arguments)}catch(V){nt("WebGLState:",V)}}function Fe(){try{n.compressedTexSubImage3D(...arguments)}catch(V){nt("WebGLState:",V)}}function N(){try{n.texStorage2D(...arguments)}catch(V){nt("WebGLState:",V)}}function A(){try{n.texStorage3D(...arguments)}catch(V){nt("WebGLState:",V)}}function ne(){try{n.texImage2D(...arguments)}catch(V){nt("WebGLState:",V)}}function Ae(){try{n.texImage3D(...arguments)}catch(V){nt("WebGLState:",V)}}function ve(V){return h[V]!==void 0?h[V]:n.getParameter(V)}function De(V,me){h[V]!==me&&(n.pixelStorei(V,me),h[V]=me)}function Ue(V){L.equals(V)===!1&&(n.scissor(V.x,V.y,V.z,V.w),L.copy(V))}function re(V){O.equals(V)===!1&&(n.viewport(V.x,V.y,V.z,V.w),O.copy(V))}function le(V,me){let Ce=c.get(me);Ce===void 0&&(Ce=new WeakMap,c.set(me,Ce));let Ne=Ce.get(V);Ne===void 0&&(Ne=n.getUniformBlockIndex(me,V.name),n.uniformBlockBinding(me,Ne,Ne),Ce.set(V,Ne))}function _e(V,me,Ce){let Oe=c.get(me).get(V);l[Oe]!==Ce&&(n.bindBufferBase(n.UNIFORM_BUFFER,Oe,Ce),l[Oe]=Ce)}function ke(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},R=null,P={},f={},l={},g=new WeakMap,m=[],x=null,d=!1,p=null,y=null,S=null,b=null,_=null,M=null,v=null,w=new Qe(0,0,0),D=0,T=!1,C=null,z=null,k=null,B=null,X=null,L.set(0,0,n.canvas.width,n.canvas.height),O.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:te,disable:ue,bindFramebuffer:Pe,getBoundFramebuffer:xe,drawBuffers:$,useProgram:H,setBlending:be,setMaterial:Me,setFlipSided:U,setCullFace:K,setLineWidth:se,setPolygonOffset:ye,setScissorTest:ge,activeTexture:we,bindTexture:F,unbindTexture:Te,compressedTexImage2D:Ee,compressedTexImage3D:Ie,texImage2D:ne,texImage3D:Ae,pixelStorei:De,getParameter:ve,updateUBOMapping:le,uniformBlockBinding:_e,texStorage2D:N,texStorage3D:A,texSubImage2D:fe,texSubImage3D:Ye,compressedTexSubImage2D:Se,compressedTexSubImage3D:Fe,scissor:Ue,viewport:re,reset:ke}}function cv(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ut,u=new WeakMap,h=new Set,f,g=new WeakMap,m=new Set,x=new FinalizationRegistry(N=>m.delete(N)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(N,A){return d?new OffscreenCanvas(N,A):ss("canvas")}function y(N,A,ne){let Ae=1,ve=Fe(N);if((ve.width>ne||ve.height>ne)&&(Ae=ne/Math.max(ve.width,ve.height)),Ae<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let De=Math.floor(Ae*ve.width),Ue=Math.floor(Ae*ve.height);f===void 0&&(f=p(De,Ue));let re=A?p(De,Ue):f;return re.width=De,re.height=Ue,re.getContext("2d").drawImage(N,0,0,De,Ue),rt("WebGLRenderer: Texture has been resized from ("+ve.width+"x"+ve.height+") to ("+De+"x"+Ue+")."),re}else return"data"in N&&rt("WebGLRenderer: Image in DataTexture is too big ("+ve.width+"x"+ve.height+")."),N;return N}function S(N){return N.type===pn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function b(N){n.generateMipmap(N)}function _(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(N,A,ne,Ae,ve,De=!1){if(N!==null){if(n[N]!==void 0)return n[N];rt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Ue;Ae&&(Ue=e.get("EXT_texture_norm16"),Ue||rt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let re=A;if(A===n.RED&&(ne===n.FLOAT&&(re=n.R32F),ne===n.HALF_FLOAT&&(re=n.R16F),ne===n.UNSIGNED_BYTE&&(re=n.R8),ne===n.UNSIGNED_SHORT&&Ue&&(re=Ue.R16_EXT),ne===n.SHORT&&Ue&&(re=Ue.R16_SNORM_EXT)),A===n.RED_INTEGER&&(ne===n.UNSIGNED_BYTE&&(re=n.R8UI),ne===n.UNSIGNED_SHORT&&(re=n.R16UI),ne===n.UNSIGNED_INT&&(re=n.R32UI),ne===n.BYTE&&(re=n.R8I),ne===n.SHORT&&(re=n.R16I),ne===n.INT&&(re=n.R32I)),A===n.RG&&(ne===n.FLOAT&&(re=n.RG32F),ne===n.HALF_FLOAT&&(re=n.RG16F),ne===n.UNSIGNED_BYTE&&(re=n.RG8),ne===n.UNSIGNED_SHORT&&Ue&&(re=Ue.RG16_EXT),ne===n.SHORT&&Ue&&(re=Ue.RG16_SNORM_EXT)),A===n.RG_INTEGER&&(ne===n.UNSIGNED_BYTE&&(re=n.RG8UI),ne===n.UNSIGNED_SHORT&&(re=n.RG16UI),ne===n.UNSIGNED_INT&&(re=n.RG32UI),ne===n.BYTE&&(re=n.RG8I),ne===n.SHORT&&(re=n.RG16I),ne===n.INT&&(re=n.RG32I)),A===n.RGB_INTEGER&&(ne===n.UNSIGNED_BYTE&&(re=n.RGB8UI),ne===n.UNSIGNED_SHORT&&(re=n.RGB16UI),ne===n.UNSIGNED_INT&&(re=n.RGB32UI),ne===n.BYTE&&(re=n.RGB8I),ne===n.SHORT&&(re=n.RGB16I),ne===n.INT&&(re=n.RGB32I)),A===n.RGBA_INTEGER&&(ne===n.UNSIGNED_BYTE&&(re=n.RGBA8UI),ne===n.UNSIGNED_SHORT&&(re=n.RGBA16UI),ne===n.UNSIGNED_INT&&(re=n.RGBA32UI),ne===n.BYTE&&(re=n.RGBA8I),ne===n.SHORT&&(re=n.RGBA16I),ne===n.INT&&(re=n.RGBA32I)),A===n.RGB&&(ne===n.UNSIGNED_SHORT&&Ue&&(re=Ue.RGB16_EXT),ne===n.SHORT&&Ue&&(re=Ue.RGB16_SNORM_EXT),ne===n.UNSIGNED_INT_5_9_9_9_REV&&(re=n.RGB9_E5),ne===n.UNSIGNED_INT_10F_11F_11F_REV&&(re=n.R11F_G11F_B10F)),A===n.RGBA){let le=De?is:xt.getTransfer(ve);ne===n.FLOAT&&(re=n.RGBA32F),ne===n.HALF_FLOAT&&(re=n.RGBA16F),ne===n.UNSIGNED_BYTE&&(re=le===wt?n.SRGB8_ALPHA8:n.RGBA8),ne===n.UNSIGNED_SHORT&&Ue&&(re=Ue.RGBA16_EXT),ne===n.SHORT&&Ue&&(re=Ue.RGBA16_SNORM_EXT),ne===n.UNSIGNED_SHORT_4_4_4_4&&(re=n.RGBA4),ne===n.UNSIGNED_SHORT_5_5_5_1&&(re=n.RGB5_A1)}return(re===n.R16F||re===n.R32F||re===n.RG16F||re===n.RG32F||re===n.RGBA16F||re===n.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function v(N,A){let ne;return N?A===null||A===On||A===Ji?ne=n.DEPTH24_STENCIL8:A===pn?ne=n.DEPTH32F_STENCIL8:A===kr&&(ne=n.DEPTH24_STENCIL8,rt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===On||A===Ji?ne=n.DEPTH_COMPONENT24:A===pn?ne=n.DEPTH_COMPONENT32F:A===kr&&(ne=n.DEPTH_COMPONENT16),ne}function w(N,A){return S(N)===!0||N.isFramebufferTexture&&N.minFilter!==Pt&&N.minFilter!==Wt?Math.log2(Math.max(A.width,A.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?A.mipmaps.length:1}function D(N){let A=new WeakRef(N);i.get(N).__ref=A,m.add(A),x.register(N,A,A)}function T(N){let A=i.get(N).__ref;A!==void 0&&(m.delete(A),x.unregister(A))}function C(N){k(N.target)}function z(N){B(N.target)}function k(N){N.removeEventListener("dispose",C),T(N),j(N),N.isVideoTexture&&u.delete(N),N.isHTMLTexture&&h.delete(N)}function B(N){N.removeEventListener("dispose",z),T(N),ee(N)}function X(){for(let N of m){let A=N.deref();A!==void 0&&(A.isRenderTarget===!0?B(A):k(A))}m.clear(),h.clear()}function j(N){let A=i.get(N);if(A.__webglInit===void 0)return;let ne=N.source,Ae=g.get(ne);if(Ae){let ve=Ae[A.__cacheKey];ve.usedTimes--,ve.usedTimes===0&&Y(N),Object.keys(Ae).length===0&&g.delete(ne)}i.remove(N)}function Y(N){let A=i.get(N);n.deleteTexture(A.__webglTexture);let ne=N.source,Ae=g.get(ne);delete Ae[A.__cacheKey],o.memory.textures--}function ee(N){let A=i.get(N);A.__depthDisposeCallback&&A.__depthDisposeCallback();let ne=N.depthTexture;if(ne&&ne.renderTarget===N&&k(ne),N.isWebGLCubeRenderTarget)for(let ve=0;ve<6;ve++){if(Array.isArray(A.__webglFramebuffer[ve]))for(let De=0;De<A.__webglFramebuffer[ve].length;De++)n.deleteFramebuffer(A.__webglFramebuffer[ve][De]);else n.deleteFramebuffer(A.__webglFramebuffer[ve]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[ve])}else{if(Array.isArray(A.__webglFramebuffer))for(let ve=0;ve<A.__webglFramebuffer.length;ve++)n.deleteFramebuffer(A.__webglFramebuffer[ve]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ve=0;ve<A.__webglColorRenderbuffer.length;ve++)A.__webglColorRenderbuffer[ve]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[ve]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let Ae=N.textures;for(let ve=0,De=Ae.length;ve<De;ve++){let Ue=i.get(Ae[ve]);Ue.__webglTexture&&(n.deleteTexture(Ue.__webglTexture),o.memory.textures--),i.remove(Ae[ve])}i.remove(N)}let Q=0;function R(){Q=0}function P(){return Q}function I(N){Q=N}function Z(){let N=Q;return N>=r.maxTextures&&rt("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+r.maxTextures),Q+=1,N}function L(N){let A=[];return A.push(N.wrapS),A.push(N.wrapT),A.push(N.wrapR||0),A.push(N.magFilter),A.push(N.minFilter),A.push(N.anisotropy),A.push(N.internalFormat),A.push(N.format),A.push(N.type),A.push(N.generateMipmaps),A.push(N.mipmapsAutoUpdate),A.push(N.premultiplyAlpha),A.push(N.flipY),A.push(N.unpackAlignment),A.push(N.colorSpace),A.join()}function O(N,A){let ne=i.get(N);if(N.isVideoTexture&&Ye(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&ne.__version!==N.version){let Ae=N.image;if(Ae===null)rt("WebGLRenderer: Texture marked for update but no image data found.");else if(Ae.complete===!1)rt("WebGLRenderer: Texture marked for update but image is incomplete");else{be(ne,N,A);return}}else N.isExternalTexture&&(ne.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,ne.__webglTexture,n.TEXTURE0+A)}function W(N,A){let ne=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&ne.__version!==N.version){be(ne,N,A);return}else N.isExternalTexture&&(ne.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,ne.__webglTexture,n.TEXTURE0+A)}function ie(N,A){let ne=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&ne.__version!==N.version){be(ne,N,A);return}t.bindTexture(n.TEXTURE_3D,ne.__webglTexture,n.TEXTURE0+A)}function te(N,A){let ne=i.get(N);if(N.version>0&&ne.__version!==N.version){Me(ne,N,A);return}t.bindTexture(n.TEXTURE_CUBE_MAP,ne.__webglTexture,n.TEXTURE0+A)}let ue={[Mi]:n.REPEAT,[Xn]:n.CLAMP_TO_EDGE,[wo]:n.MIRRORED_REPEAT},Pe={[Pt]:n.NEAREST,[Wo]:n.NEAREST_MIPMAP_NEAREST,[nc]:n.NEAREST_MIPMAP_LINEAR,[Wt]:n.LINEAR,[mh]:n.LINEAR_MIPMAP_NEAREST,[jn]:n.LINEAR_MIPMAP_LINEAR},xe={[yh]:n.NEVER,[fc]:n.ALWAYS,[_h]:n.LESS,[uc]:n.LEQUAL,[bh]:n.EQUAL,[hc]:n.GEQUAL,[Mh]:n.GREATER,[wh]:n.NOTEQUAL};function $(N,A){let ne=A.magFilter,Ae=A.minFilter;if(A.type===pn&&A.format!==Yn&&A.format!==Qn&&e.has("OES_texture_float_linear")===!1&&((ne!==Pt||Ae!==Pt&&Ae!==Wo)&&An("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ne=Pt,Ae=Ae!==Pt&&Ae!==Wt&&A.mipmaps.length>0?Wo:Pt),n.texParameteri(N,n.TEXTURE_WRAP_S,ue[A.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,ue[A.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,ue[A.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,Pe[ne]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,Pe[Ae]),A.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,xe[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Pt||A.minFilter!==nc&&A.minFilter!==jn||A.type===pn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let ve=e.get("EXT_texture_filter_anisotropic");n.texParameterf(N,ve.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function H(N,A){let ne=!1;N.__webglInit===void 0&&(N.__webglInit=!0,A.addEventListener("dispose",C),D(A));let Ae=A.source,ve=g.get(Ae);ve===void 0&&(ve={},g.set(Ae,ve));let De=L(A);if(De!==N.__cacheKey){ve[De]===void 0&&(ve[De]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,ne=!0),ve[De].usedTimes++;let Ue=ve[N.__cacheKey];Ue!==void 0&&(ve[N.__cacheKey].usedTimes--,Ue.usedTimes===0&&Y(A)),N.__cacheKey=De,N.__webglTexture=ve[De].texture}return ne}function ce(N,A,ne){return Math.floor(Math.floor(N/ne)/A)}function pe(N,A,ne,Ae){let De=N.updateRanges;if(De.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,ne,Ae,A.data);else{De.sort((ke,V)=>ke.start-V.start);let Ue=0;for(let ke=1;ke<De.length;ke++){let V=De[Ue],me=De[ke],Ce=V.start+V.count,Ne=ce(me.start,A.width,4),Oe=ce(V.start,A.width,4);me.start<=Ce+1&&Ne===Oe&&ce(me.start+me.count-1,A.width,4)===Ne?V.count=Math.max(V.count,me.start+me.count-V.start):(++Ue,De[Ue]=me)}De.length=Ue+1;let re=t.getParameter(n.UNPACK_ROW_LENGTH),le=t.getParameter(n.UNPACK_SKIP_PIXELS),_e=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let ke=0,V=De.length;ke<V;ke++){let me=De[ke],Ce=Math.floor(me.start/4),Ne=Math.ceil(me.count/4),Oe=Ce%A.width,Be=Math.floor(Ce/A.width),tt=Ne,Le=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Oe),t.pixelStorei(n.UNPACK_SKIP_ROWS,Be),t.texSubImage2D(n.TEXTURE_2D,0,Oe,Be,tt,Le,ne,Ae,A.data)}N.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,re),t.pixelStorei(n.UNPACK_SKIP_PIXELS,le),t.pixelStorei(n.UNPACK_SKIP_ROWS,_e)}}function be(N,A,ne){let Ae=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Ae=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Ae=n.TEXTURE_3D);let ve=H(N,A),De=A.source;t.bindTexture(Ae,N.__webglTexture,n.TEXTURE0+ne);let Ue=i.get(De);if(De.version!==Ue.__version||ve===!0){if(t.activeTexture(n.TEXTURE0+ne),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let Le=xt.getPrimaries(xt.workingColorSpace),ct=A.colorSpace===Bn?null:xt.getPrimaries(A.colorSpace),je=A.colorSpace===Bn||Le===ct?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,je)}t.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment);let le=y(A.image,!1,r.maxTextureSize);le=Se(A,le);let _e=s.convert(A.format,A.colorSpace),ke=s.convert(A.type),V=M(A.internalFormat,_e,ke,A.normalized,A.colorSpace,A.isVideoTexture);$(Ae,A);let me,Ce=A.mipmaps,Ne=A.isVideoTexture!==!0,Oe=Ue.__version===void 0||ve===!0,Be=De.dataReady,tt=w(A,le);if(A.isDepthTexture)V=v(A.format===Qn,A.type),Oe&&(Ne?t.texStorage2D(n.TEXTURE_2D,1,V,le.width,le.height):t.texImage2D(n.TEXTURE_2D,0,V,le.width,le.height,0,_e,ke,null));else if(A.isDataTexture)if(Ce.length>0){Ne&&Oe&&t.texStorage2D(n.TEXTURE_2D,tt,V,Ce[0].width,Ce[0].height);for(let Le=0,ct=Ce.length;Le<ct;Le++)me=Ce[Le],Ne?Be&&t.texSubImage2D(n.TEXTURE_2D,Le,0,0,me.width,me.height,_e,ke,me.data):t.texImage2D(n.TEXTURE_2D,Le,V,me.width,me.height,0,_e,ke,me.data);A.generateMipmaps=!1}else Ne?(Oe&&t.texStorage2D(n.TEXTURE_2D,tt,V,le.width,le.height),Be&&pe(A,le,_e,ke)):t.texImage2D(n.TEXTURE_2D,0,V,le.width,le.height,0,_e,ke,le.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Ne&&Oe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,tt,V,Ce[0].width,Ce[0].height,le.depth);for(let Le=0,ct=Ce.length;Le<ct;Le++)if(me=Ce[Le],A.format!==kn)if(_e!==null)if(Ne){if(Be)if(A.layerUpdates.size>0){let je=xc(me.width,me.height,A.format,A.type);for(let He of A.layerUpdates){let ht=me.data.subarray(He*je/me.data.BYTES_PER_ELEMENT,(He+1)*je/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Le,0,0,He,me.width,me.height,1,_e,ht)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Le,0,0,0,me.width,me.height,le.depth,_e,me.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Le,V,me.width,me.height,le.depth,0,me.data,0,0);else rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ne?Be&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Le,0,0,0,me.width,me.height,le.depth,_e,ke,me.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Le,V,me.width,me.height,le.depth,0,_e,ke,me.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{Ne&&Oe&&t.texStorage2D(n.TEXTURE_2D,tt,V,Ce[0].width,Ce[0].height);for(let Le=0,ct=Ce.length;Le<ct;Le++)me=Ce[Le],A.format!==kn?_e!==null?Ne?Be&&t.compressedTexSubImage2D(n.TEXTURE_2D,Le,0,0,me.width,me.height,_e,me.data):t.compressedTexImage2D(n.TEXTURE_2D,Le,V,me.width,me.height,0,me.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ne?Be&&t.texSubImage2D(n.TEXTURE_2D,Le,0,0,me.width,me.height,_e,ke,me.data):t.texImage2D(n.TEXTURE_2D,Le,V,me.width,me.height,0,_e,ke,me.data)}else if(A.isDataArrayTexture)if(Ne){if(Oe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,tt,V,le.width,le.height,le.depth),Be)if(A.layerUpdates.size>0){let Le=xc(le.width,le.height,A.format,A.type);for(let ct of A.layerUpdates){let je=le.data.subarray(ct*Le/le.data.BYTES_PER_ELEMENT,(ct+1)*Le/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ct,le.width,le.height,1,_e,ke,je)}A.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,_e,ke,le.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,V,le.width,le.height,le.depth,0,_e,ke,le.data);else if(A.isData3DTexture)Ne?(Oe&&t.texStorage3D(n.TEXTURE_3D,tt,V,le.width,le.height,le.depth),Be&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,_e,ke,le.data)):t.texImage3D(n.TEXTURE_3D,0,V,le.width,le.height,le.depth,0,_e,ke,le.data);else if(A.isFramebufferTexture){if(Oe)if(Ne)t.texStorage2D(n.TEXTURE_2D,tt,V,le.width,le.height);else{let Le=le.width,ct=le.height;for(let je=0;je<tt;je++)t.texImage2D(n.TEXTURE_2D,je,V,Le,ct,0,_e,ke,null),Le>>=1,ct>>=1}}else if(A.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let Le=n.canvas;if(Le.getAttribute("content")!=="drawable"&&Le.setAttribute("content","drawable"),le.hasAttribute("drawable")||le.setAttribute("drawable",""),le.parentNode!==Le){Le.appendChild(le),h.add(A),Le.onpaint=ht=>{let Bt=ht.changedElements;for(let Rn of h)Bt.includes(Rn.image)&&(Rn.needsUpdate=!0)},Le.requestPaint();return}let ct;try{ct=Le.getElementImageDefaultSize(le)}catch(ht){if(ht.name!=="InvalidStateError")throw ht;Le.requestPaint();return}let je=Math.ceil(ct.width),He=Math.ceil(ct.height);if(je===0||He===0)return;(Oe||N.__width!==je||N.__height!==He)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,je,He,0,n.RGBA,n.UNSIGNED_BYTE,null),N.__width=je,N.__height=He),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,le,{width:je,height:He}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ce.length>0){if(Ne&&Oe){let Le=Fe(Ce[0]);t.texStorage2D(n.TEXTURE_2D,tt,V,Le.width,Le.height)}for(let Le=0,ct=Ce.length;Le<ct;Le++)me=Ce[Le],Ne?Be&&t.texSubImage2D(n.TEXTURE_2D,Le,0,0,_e,ke,me):t.texImage2D(n.TEXTURE_2D,Le,V,_e,ke,me);A.generateMipmaps=!1}else if(Ne){if(Oe){let Le=Fe(le);t.texStorage2D(n.TEXTURE_2D,tt,V,Le.width,Le.height)}Be&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,_e,ke,le)}else t.texImage2D(n.TEXTURE_2D,0,V,_e,ke,le);S(A)&&A.mipmapsAutoUpdate===!0&&b(Ae),Ue.__version=De.version,A.onUpdate&&A.onUpdate(A)}N.__version=A.version}function Me(N,A,ne){if(A.image.length!==6)return;let Ae=H(N,A),ve=A.source;t.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+ne);let De=i.get(ve);if(ve.version!==De.__version||Ae===!0){t.activeTexture(n.TEXTURE0+ne);let Ue=xt.getPrimaries(xt.workingColorSpace),re=A.colorSpace===Bn?null:xt.getPrimaries(A.colorSpace),le=A.colorSpace===Bn||Ue===re?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let _e=A.isCompressedTexture||A.image[0].isCompressedTexture,ke=A.image[0]&&A.image[0].isDataTexture,V=[];for(let He=0;He<6;He++)!_e&&!ke?V[He]=y(A.image[He],!0,r.maxCubemapSize):V[He]=ke?A.image[He].image:A.image[He],V[He]=Se(A,V[He]);let me=V[0],Ce=s.convert(A.format,A.colorSpace),Ne=s.convert(A.type),Oe=M(A.internalFormat,Ce,Ne,A.normalized,A.colorSpace),Be=A.isVideoTexture!==!0,tt=De.__version===void 0||Ae===!0,Le=ve.dataReady,ct=w(A,me);$(n.TEXTURE_CUBE_MAP,A);let je;if(A.isDepthTexture){if(Oe=v(A.format===Qn,A.type),tt)if(Be)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Oe,me.width,me.height);else for(let He=0;He<6;He++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,Oe,me.width,me.height,0,Ce,Ne,null)}else if(_e){Be&&tt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ct,Oe,me.width,me.height);for(let He=0;He<6;He++){je=V[He].mipmaps;for(let ht=0;ht<je.length;ht++){let Bt=je[ht];A.format!==kn?Ce!==null?Be?Le&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+He,ht,0,0,Bt.width,Bt.height,Ce,Bt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+He,ht,Oe,Bt.width,Bt.height,0,Bt.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?Le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+He,ht,0,0,Bt.width,Bt.height,Ce,Ne,Bt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+He,ht,Oe,Bt.width,Bt.height,0,Ce,Ne,Bt.data)}}}else{if(je=A.mipmaps,Be&&tt){je.length>0&&ct++;let He=Fe(V[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ct,Oe,He.width,He.height)}for(let He=0;He<6;He++)if(ke){Be?Le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,0,0,V[He].width,V[He].height,Ce,Ne,V[He].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,Oe,V[He].width,V[He].height,0,Ce,Ne,V[He].data);for(let ht=0;ht<je.length;ht++){let Rn=je[ht].image[He].image;Be?Le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+He,ht+1,0,0,Rn.width,Rn.height,Ce,Ne,Rn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+He,ht+1,Oe,Rn.width,Rn.height,0,Ce,Ne,Rn.data)}}else{Be?Le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,0,0,Ce,Ne,V[He]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,Oe,Ce,Ne,V[He]);for(let ht=0;ht<je.length;ht++){let Bt=je[ht];Be?Le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+He,ht+1,0,0,Ce,Ne,Bt.image[He]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+He,ht+1,Oe,Ce,Ne,Bt.image[He])}}}S(A)&&A.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),De.__version=ve.version,A.onUpdate&&A.onUpdate(A)}N.__version=A.version}function U(N,A,ne,Ae,ve,De){let Ue=s.convert(ne.format,ne.colorSpace),re=s.convert(ne.type),le=M(ne.internalFormat,Ue,re,ne.normalized,ne.colorSpace),_e=i.get(A),ke=i.get(ne);if(ke.__renderTarget=A,!_e.__hasExternalTextures){let V=Math.max(1,A.width>>De),me=Math.max(1,A.height>>De);ve===n.TEXTURE_3D||ve===n.TEXTURE_2D_ARRAY?t.texImage3D(ve,De,le,V,me,A.depth,0,Ue,re,null):t.texImage2D(ve,De,le,V,me,0,Ue,re,null)}t.bindFramebuffer(n.FRAMEBUFFER,N),fe(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ae,ve,ke.__webglTexture,0,Ie(A)):(ve===n.TEXTURE_2D||ve>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ve<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Ae,ve,ke.__webglTexture,De),t.bindFramebuffer(n.FRAMEBUFFER,null)}function K(N,A,ne){if(n.bindRenderbuffer(n.RENDERBUFFER,N),A.depthBuffer){let Ae=A.depthTexture,ve=Ae&&Ae.isDepthTexture?Ae.type:null,De=v(A.stencilBuffer,ve),Ue=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;fe(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ie(A),De,A.width,A.height):ne?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ie(A),De,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,De,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ue,n.RENDERBUFFER,N)}else{let Ae=A.textures;for(let ve=0;ve<Ae.length;ve++){let De=Ae[ve],Ue=s.convert(De.format,De.colorSpace),re=s.convert(De.type),le=M(De.internalFormat,Ue,re,De.normalized,De.colorSpace);fe(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ie(A),le,A.width,A.height):ne?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ie(A),le,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,le,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function se(N,A,ne){let Ae=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,N),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ve=i.get(A.depthTexture);ve.__renderTarget=A;let De=Ae?A.depthTexture.image[0]:A.depthTexture.image;(!ve.__webglTexture||De.width!==A.width||De.height!==A.height)&&(De.width=A.width,De.height=A.height,A.depthTexture.needsUpdate=!0),Ae?te(A.depthTexture,0):O(A.depthTexture,0);let Ue=ve.__webglTexture,re=Ie(A),le=Ae?n.TEXTURE_CUBE_MAP_POSITIVE_X+ne:n.TEXTURE_2D,_e=A.depthTexture.format===Qn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===Yn)fe(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_e,le,Ue,0,re):n.framebufferTexture2D(n.FRAMEBUFFER,_e,le,Ue,0);else if(A.depthTexture.format===Qn)fe(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_e,le,Ue,0,re):n.framebufferTexture2D(n.FRAMEBUFFER,_e,le,Ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ye(N){let A=i.get(N),ne=N.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==N.depthTexture){let Ae=N.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),Ae){let ve=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,Ae.removeEventListener("dispose",ve)};Ae.addEventListener("dispose",ve),A.__depthDisposeCallback=ve}A.__boundDepthTexture=Ae}if(N.depthTexture&&!A.__autoAllocateDepthBuffer)if(ne)for(let Ae=0;Ae<6;Ae++)se(A.__webglFramebuffer[Ae],N,Ae);else N.texture.mipmaps.length>0?se(A.__webglFramebuffer[0],N,0):se(A.__webglFramebuffer,N,0);else if(ne){A.__webglDepthbuffer=[];for(let Ae=0;Ae<6;Ae++)if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[Ae]),A.__webglDepthbuffer[Ae]===void 0)A.__webglDepthbuffer[Ae]=n.createRenderbuffer(),K(A.__webglDepthbuffer[Ae],N,!1);else{let ve=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,De=A.__webglDepthbuffer[Ae];n.bindRenderbuffer(n.RENDERBUFFER,De),n.framebufferRenderbuffer(n.FRAMEBUFFER,ve,n.RENDERBUFFER,De)}}else if(N.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),K(A.__webglDepthbuffer,N,!1);else{let ve=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,De=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,De),n.framebufferRenderbuffer(n.FRAMEBUFFER,ve,n.RENDERBUFFER,De)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ge(N,A,ne){let Ae=i.get(N);A!==void 0&&U(Ae.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),ne!==void 0&&ye(N)}function we(N){let A=N.texture,ne=i.get(N),Ae=i.get(A);N.addEventListener("dispose",z),D(N);let ve=N.textures,De=N.isWebGLCubeRenderTarget===!0,Ue=ve.length>1;if(Ue||(Ae.__webglTexture===void 0&&(Ae.__webglTexture=n.createTexture()),Ae.__version=A.version,o.memory.textures++),De){ne.__webglFramebuffer=[];for(let re=0;re<6;re++)if(A.mipmaps.length>0){ne.__webglFramebuffer[re]=[];for(let le=0;le<A.mipmaps.length;le++)ne.__webglFramebuffer[re][le]=n.createFramebuffer()}else ne.__webglFramebuffer[re]=n.createFramebuffer()}else{if(A.mipmaps.length>0){ne.__webglFramebuffer=[];for(let re=0;re<A.mipmaps.length;re++)ne.__webglFramebuffer[re]=n.createFramebuffer()}else ne.__webglFramebuffer=n.createFramebuffer();if(Ue)for(let re=0,le=ve.length;re<le;re++){let _e=i.get(ve[re]);_e.__webglTexture===void 0&&(_e.__webglTexture=n.createTexture(),o.memory.textures++)}if(N.samples>0&&fe(N)===!1){ne.__webglMultisampledFramebuffer=n.createFramebuffer(),ne.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,ne.__webglMultisampledFramebuffer);for(let re=0;re<ve.length;re++){let le=ve[re];ne.__webglColorRenderbuffer[re]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,ne.__webglColorRenderbuffer[re]);let _e=s.convert(le.format,le.colorSpace),ke=s.convert(le.type),V=M(le.internalFormat,_e,ke,le.normalized,le.colorSpace,N.isXRRenderTarget===!0),me=Ie(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,me,V,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.RENDERBUFFER,ne.__webglColorRenderbuffer[re])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(ne.__webglDepthRenderbuffer=n.createRenderbuffer(),K(ne.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(De){t.bindTexture(n.TEXTURE_CUBE_MAP,Ae.__webglTexture),$(n.TEXTURE_CUBE_MAP,A);for(let re=0;re<6;re++)if(A.mipmaps.length>0)for(let le=0;le<A.mipmaps.length;le++)U(ne.__webglFramebuffer[re][le],N,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+re,le);else U(ne.__webglFramebuffer[re],N,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);S(A)?b(n.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(Ue){for(let re=0,le=ve.length;re<le;re++){let _e=ve[re],ke=i.get(_e),V=n.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(V=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(V,ke.__webglTexture),$(V,_e),U(ne.__webglFramebuffer,N,_e,n.COLOR_ATTACHMENT0+re,V,0),S(_e)&&b(V)}t.unbindTexture()}else{let re=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(re=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(re,Ae.__webglTexture),$(re,A),A.mipmaps.length>0)for(let le=0;le<A.mipmaps.length;le++)U(ne.__webglFramebuffer[le],N,A,n.COLOR_ATTACHMENT0,re,le);else U(ne.__webglFramebuffer,N,A,n.COLOR_ATTACHMENT0,re,0);S(A)?b(re):A.mipmaps.length>0&&n.texParameteri(re,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}N.depthBuffer&&ye(N)}function F(N){let A=N.textures;for(let ne=0,Ae=A.length;ne<Ae;ne++){let ve=A[ne];if(S(ve)&&ve.mipmapsAutoUpdate===!0){let De=_(N),Ue=i.get(ve).__webglTexture;t.bindTexture(De,Ue),b(De),t.unbindTexture()}}}let Te=[];function Ee(N){if(N.samples>0){if(fe(N)===!1){let A=N.textures,ne=N.width,Ae=N.height,ve=n.COLOR_BUFFER_BIT,De=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ue=i.get(N),re=A.length>1;if(re)for(let _e=0;_e<A.length;_e++)t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let _e=0;_e<A.length;_e++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ve|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ve|=n.STENCIL_BUFFER_BIT)),re){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ue.__webglColorRenderbuffer[_e]);let ke=i.get(A[_e]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ke,0)}n.blitFramebuffer(0,0,ne,Ae,0,0,ne,Ae,ve,n.NEAREST),l===!0&&(Te.length=0,Te.push(n.COLOR_ATTACHMENT0+_e),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&Te.push(De),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Te))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),re)for(let _e=0;_e<A.length;_e++){t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,Ue.__webglColorRenderbuffer[_e]);let ke=i.get(A[_e]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,ke,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let A=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function Ie(N){return Math.min(r.maxSamples,N.samples)}function fe(N){let A=i.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ye(N){let A=o.render.frame;u.get(N)!==A&&(u.set(N,A),N.update())}function Se(N,A){let ne=N.colorSpace,Ae=N.format,ve=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||ne!==ns&&ne!==Bn&&(xt.getTransfer(ne)===wt?(Ae!==kn||ve!==_n)&&rt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):nt("WebGLTextures: Unsupported texture color space:",ne)),A}function Fe(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=Z,this.resetTextureUnits=R,this.getTextureUnits=P,this.setTextureUnits=I,this.setTexture2D=O,this.setTexture2DArray=W,this.setTexture3D=ie,this.setTextureCube=te,this.rebindTextures=ge,this.setupRenderTarget=we,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=U,this.useMultisampledRTT=fe,this.dispose=X}function uv(n,e){function t(i,r=Bn){let s,o=xt.getTransfer(r);if(i===_n)return n.UNSIGNED_BYTE;if(i===Xo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Yo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===sc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===oc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ic)return n.BYTE;if(i===rc)return n.SHORT;if(i===kr)return n.UNSIGNED_SHORT;if(i===qo)return n.INT;if(i===On)return n.UNSIGNED_INT;if(i===pn)return n.FLOAT;if(i===bn)return n.HALF_FLOAT;if(i===ac)return n.ALPHA;if(i===lc)return n.RGB;if(i===kn)return n.RGBA;if(i===Yn)return n.DEPTH_COMPONENT;if(i===Qn)return n.DEPTH_STENCIL;if(i===Zo)return n.RED;if(i===Jo)return n.RED_INTEGER;if(i===Ii)return n.RG;if(i===$o)return n.RG_INTEGER;if(i===Ko)return n.RGBA_INTEGER;if(i===xs||i===ys||i===_s||i===bs)if(o===wt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===xs)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ys)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===_s)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===bs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===xs)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ys)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===_s)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===bs)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===jo||i===Qo||i===ea||i===ta)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===jo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Qo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ea)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ta)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===na||i===ia||i===ra||i===sa||i===oa||i===Ms||i===aa)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===na||i===ia)return o===wt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===ra)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===sa)return s.COMPRESSED_R11_EAC;if(i===oa)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Ms)return s.COMPRESSED_RG11_EAC;if(i===aa)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===la||i===ca||i===ua||i===ha||i===fa||i===da||i===pa||i===ma||i===ga||i===va||i===xa||i===ya||i===_a||i===ba)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===la)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ca)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ua)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ha)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===fa)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===da)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===pa)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ma)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ga)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===va)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===xa)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ya)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===_a)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ba)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ma||i===wa||i===Sa)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Ma)return o===wt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===wa)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Sa)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Aa||i===Ta||i===ws||i===Ea)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Aa)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Ta)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ws)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ea)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ji?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}function pv(n,e){function t(d,p){d.matrixAutoUpdate===!0&&d.updateMatrix(),p.value.copy(d.matrix)}function i(d,p){p.color.getRGB(d.fogColor.value,mc(n)),p.isFog?(d.fogNear.value=p.near,d.fogFar.value=p.far):p.isFogExp2&&(d.fogDensity.value=p.density)}function r(d,p,y,S,b){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?s(d,p):p.isMeshLambertMaterial?(s(d,p),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(s(d,p),h(d,p)):p.isMeshPhongMaterial?(s(d,p),u(d,p),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(s(d,p),f(d,p),p.isMeshPhysicalMaterial&&g(d,p,b)):p.isMeshMatcapMaterial?(s(d,p),m(d,p)):p.isMeshDepthMaterial?s(d,p):p.isMeshDistanceMaterial?(s(d,p),x(d,p)):p.isMeshNormalMaterial?s(d,p):p.isLineBasicMaterial?(o(d,p),p.isLineDashedMaterial&&a(d,p)):p.isPointsMaterial?l(d,p,y,S):p.isSpriteMaterial?c(d,p):p.isShadowMaterial?(d.color.value.copy(p.color),d.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(d,p){d.opacity.value=p.opacity,p.color&&d.diffuse.value.copy(p.color),p.emissive&&d.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(d.map.value=p.map,t(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,t(p.alphaMap,d.alphaMapTransform)),p.bumpMap&&(d.bumpMap.value=p.bumpMap,t(p.bumpMap,d.bumpMapTransform),d.bumpScale.value=p.bumpScale,p.side===dn&&(d.bumpScale.value*=-1)),p.normalMap&&(d.normalMap.value=p.normalMap,t(p.normalMap,d.normalMapTransform),d.normalScale.value.copy(p.normalScale),p.side===dn&&d.normalScale.value.negate()),p.displacementMap&&(d.displacementMap.value=p.displacementMap,t(p.displacementMap,d.displacementMapTransform),d.displacementScale.value=p.displacementScale,d.displacementBias.value=p.displacementBias),p.emissiveMap&&(d.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,d.emissiveMapTransform)),p.specularMap&&(d.specularMap.value=p.specularMap,t(p.specularMap,d.specularMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest);let y=e.get(p),S=y.envMap,b=y.envMapRotation;S&&(d.envMap.value=S,d.envMapRotation.value.setFromMatrix4(dv.makeRotationFromEuler(b)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(hf),d.reflectivity.value=p.reflectivity,d.ior.value=p.ior,d.refractionRatio.value=p.refractionRatio),p.lightMap&&(d.lightMap.value=p.lightMap,d.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,d.lightMapTransform)),p.aoMap&&(d.aoMap.value=p.aoMap,d.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,d.aoMapTransform))}function o(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,p.map&&(d.map.value=p.map,t(p.map,d.mapTransform))}function a(d,p){d.dashSize.value=p.dashSize,d.totalSize.value=p.dashSize+p.gapSize,d.scale.value=p.scale}function l(d,p,y,S){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.size.value=p.size*y,d.scale.value=S*.5,p.map&&(d.map.value=p.map,t(p.map,d.uvTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,t(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function c(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.rotation.value=p.rotation,p.map&&(d.map.value=p.map,t(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,t(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function u(d,p){d.specular.value.copy(p.specular),d.shininess.value=Math.max(p.shininess,1e-4)}function h(d,p){p.gradientMap&&(d.gradientMap.value=p.gradientMap)}function f(d,p){d.metalness.value=p.metalness,p.metalnessMap&&(d.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,d.metalnessMapTransform)),d.roughness.value=p.roughness,p.roughnessMap&&(d.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,d.roughnessMapTransform)),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)}function g(d,p,y){d.ior.value=p.ior,p.diffuseRoughness>0&&(d.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),p.sheen>0&&(d.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),d.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(d.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,d.sheenColorMapTransform)),p.sheenRoughnessMap&&(d.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,d.sheenRoughnessMapTransform))),p.clearcoat>0&&(d.clearcoat.value=p.clearcoat,d.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(d.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,d.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(d.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===dn&&d.clearcoatNormalScale.value.negate())),p.dispersion>0&&(d.dispersion.value=p.dispersion),p.retroreflectivity>0&&(d.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(d.iridescence.value=p.iridescence,d.iridescenceIOR.value=p.iridescenceIOR,d.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(d.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,d.iridescenceMapTransform)),p.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),p.transmission>0&&(d.transmission.value=p.transmission,d.transmissionSamplerMap.value=y.texture,d.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(d.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,d.transmissionMapTransform)),d.thickness.value=p.thickness,p.thicknessMap&&(d.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=p.attenuationDistance,d.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(d.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(d.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=p.specularIntensity,d.specularColor.value.copy(p.specularColor),p.specularColorMap&&(d.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,d.specularColorMapTransform)),p.specularIntensityMap&&(d.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,d.specularIntensityMapTransform))}function m(d,p){p.matcap&&(d.matcap.value=p.matcap)}function x(d,p){let y=e.get(p).light;d.referencePosition.value.setFromMatrixPosition(y.matrixWorld),d.nearDistance.value=y.shadow.camera.near,d.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function mv(n,e,t,i){let r={},s={};function o(y,S){let b=S.program;i.uniformBlockBinding(y,b,r[y.id])}function a(y,S){let b=r[y.id];b===void 0&&(m(y),b=l(y),r[y.id]=b,y.addEventListener("dispose",d));let _=S.program;i.updateUBOMapping(y,_);let M=e.render.frame;s[y.id]!==M&&(c(y),s[y.id]=M)}function l(y){let S=n.createBuffer(),b=y.__size,_=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,b,_),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function c(y){let S=r[y.id],b=y.uniforms,_=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let M=0,v=b.length;M<v;M++){let w=b[M];if(Array.isArray(w))for(let D=0,T=w.length;D<T;D++)u(w[D],M,D,_);else u(w,M,0,_)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(y,S,b,_){if(f(y,S,b,_)===!0){let M=y.__offset,v=y.value;if(Array.isArray(v)){let w=0;for(let D=0;D<v.length;D++){let T=v[D],C=x(T,!0);h(T,y.__data,w),w+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else h(v,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,y.__data)}}function h(y,S,b){typeof y=="number"||typeof y=="boolean"?S[b]=y:y.isMatrix3?(S[b]=y.elements[0],S[b+1]=y.elements[1],S[b+2]=y.elements[2],S[b+3]=0,S[b+4]=y.elements[3],S[b+5]=y.elements[4],S[b+6]=y.elements[5],S[b+7]=0,S[b+8]=y.elements[6],S[b+9]=y.elements[7],S[b+10]=y.elements[8],S[b+11]=0):ArrayBuffer.isView(y)?S.set(y.subarray(0,S.length-b),b):y.toArray(S,b)}function f(y,S,b,_){let M=y.value,v=S+"_"+b;if(Array.isArray(M)){_[v]===void 0&&(_[v]=[]);let w=_[v],D=!1;for(let T=0;T<M.length;T++)g(M[T],w,T)===!0&&(D=!0);return D}return g(M,_,v)}function g(y,S,b){if(S[b]===void 0)return typeof y=="number"||typeof y=="boolean"?S[b]=y:ArrayBuffer.isView(y)?S[b]=y.slice():S[b]=y.clone(),!0;{let _=S[b];if(typeof y=="number"||typeof y=="boolean"){if(_!==y)return S[b]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(_.equals(y)===!1)return _.copy(y),!0}}return!1}function m(y){let S=y.uniforms,b=0,_=16;for(let v=0,w=S.length;v<w;v++){let D=Array.isArray(S[v])?S[v]:[S[v]];for(let T=0,C=D.length;T<C;T++){let z=D[T],k=Array.isArray(z.value)?z.value:[z.value],B=Array.isArray(S[v])||Array.isArray(z.value),X=b;for(let Y=0,ee=k.length;Y<ee;Y++){let Q=k[Y],R=x(Q,B),P=b%_,I=P%R.boundary,Z=P+I;b+=I,Z!==0&&_-Z<R.storage&&(b+=_-Z),Y===0&&(X=b),b+=R.storage}let j=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new j((b-X)/Float32Array.BYTES_PER_ELEMENT),z.__offset=X}}let M=b%_;return M>0&&(b+=_-M),y.__size=b,y.__cache={},this}function x(y,S){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=16,b.storage=48):y.isMatrix4?(b.boundary=16,b.storage=64):y.isTexture?rt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):rt("WebGLRenderer: Unsupported uniform value type.",y),S===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function d(y){let S=y.target;S.removeEventListener("dispose",d),n.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function p(){for(let y in r)n.deleteBuffer(r[y]);r={},s={}}return{bind:o,update:a,dispose:p}}function vv(){return ei===null&&(ei=new cs(gv,16,16,Ii,bn),ei.name="DFG_LUT",ei.minFilter=Wt,ei.magFilter=Wt,ei.wrapS=Xn,ei.wrapT=Xn,ei.generateMipmaps=!1,ei.needsUpdate=!0),ei}var Lp,Pp,Dp,Np,Fp,Up,Op,kp,Bp,zp,Vp,Hp,Gp,Wp,qp,Xp,Yp,Zp,Jp,$p,Kp,jp,Qp,em,tm,nm,im,rm,sm,om,am,lm,cm,um,hm,fm,dm,pm,mm,gm,vm,xm,ym,_m,bm,Mm,wm,Sm,Am,Tm,Em,Rm,Cm,Im,Lm,Pm,Dm,Nm,Fm,Um,Om,km,Bm,zm,Vm,Hm,Gm,Wm,qm,Xm,Ym,Zm,Jm,$m,Km,jm,Qm,e0,t0,n0,i0,r0,s0,o0,a0,l0,c0,u0,h0,f0,d0,p0,m0,g0,v0,x0,y0,_0,b0,M0,w0,S0,A0,T0,E0,R0,C0,I0,L0,P0,D0,N0,F0,U0,O0,k0,B0,z0,V0,H0,G0,W0,q0,X0,Y0,Z0,J0,$0,K0,j0,Q0,eg,tg,ng,ig,rg,sg,og,ag,lg,cg,lt,Es,Pa,ug,Fh,hg,Mc,Ge,ti,Ia,dg,tf,Uh,yg,_g,nf,rf,bg,Mg,wg,Na,Ng,sf,of,af,lf,cf,uf,Oh,kh,Bh,zh,Vh,wc,Sc,Ac,_c,Br,w1,S1,Wh,R1,La,N1,U1,k1,z1,H1,q1,Ec,Rc,Q1,iv,rv,sv,ov,Qh,As,bc,hv,fv,Cc,Ic,dv,hf,gv,ei,Fa,ni=xu(()=>{yc();yc();Lp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pp=`#ifdef USE_ALPHAHASH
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
#endif`,Dp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Np=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Up=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Op=`#ifdef USE_AOMAP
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
#endif`,kp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bp=`#ifdef USE_BATCHING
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
#endif`,zp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wp=`#ifdef USE_IRIDESCENCE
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
#endif`,qp=`#ifdef USE_BUMPMAP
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
#endif`,Xp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Yp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$p=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Kp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,jp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Qp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,em=`#define PI 3.141592653589793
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
} // validated`,tm=`vec3 transformedNormal = objectNormal;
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
#endif`,nm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,im=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,om="gl_FragColor = linearToOutputTexel( gl_FragColor );",am=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lm=`#ifdef USE_ENVMAP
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
#endif`,cm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,um=`#ifdef USE_ENVMAP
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
#endif`,hm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fm=`#ifdef USE_ENVMAP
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
#endif`,dm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vm=`#ifdef USE_GRADIENTMAP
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
}`,xm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ym=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Mm=`#ifdef USE_ANISOTROPY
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
#endif`,wm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Am=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Em=`PhysicalMaterial material;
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
#endif`,Rm=`uniform sampler2D dfgLUT;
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
}`,Cm=`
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
#endif`,Im=`#if defined( RE_IndirectDiffuse )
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
#endif`,Lm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Pm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Dm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Nm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Um=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Om=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,km=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zm=`#if defined( USE_POINTS_UV )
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
#endif`,Vm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wm=`#if defined( USE_MORPHCOLORS )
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
#endif`,qm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xm=`#ifdef USE_MORPHTARGETS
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
#endif`,Ym=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$m=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Km=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Qm=`#ifdef USE_NORMALMAP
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
#endif`,e0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,t0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,n0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,i0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,r0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,s0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,o0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,a0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,l0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,c0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,u0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,h0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,f0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,d0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,p0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,m0=`float getShadowMask() {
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
}`,g0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,v0=`#ifdef USE_SKINNING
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
#endif`,x0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,y0=`#ifdef USE_SKINNING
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
#endif`,_0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,b0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,M0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,w0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,S0=`#ifdef USE_TRANSMISSION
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
#endif`,A0=`#ifdef USE_TRANSMISSION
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
#endif`,T0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,I0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,L0=`uniform sampler2D t2D;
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
}`,P0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D0=`uniform float backgroundBlurriness;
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
}`,N0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U0=`#include <common>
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
}`,O0=`#if DEPTH_PACKING == 3200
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
}`,k0=`#define DISTANCE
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
}`,B0=`#define DISTANCE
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
}`,z0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,V0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H0=`uniform float scale;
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
}`,G0=`uniform vec3 diffuse;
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
}`,W0=`#include <common>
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
}`,q0=`uniform vec3 diffuse;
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
}`,X0=`#define LAMBERT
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
}`,Y0=`#define LAMBERT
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
}`,Z0=`#define MATCAP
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
}`,J0=`#define MATCAP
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
}`,$0=`#define NORMAL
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
}`,K0=`#define NORMAL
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
}`,j0=`#define PHONG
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
}`,Q0=`#define PHONG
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
}`,eg=`#define STANDARD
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
}`,tg=`#define STANDARD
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
}`,ng=`#define TOON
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
}`,ig=`#define TOON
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
}`,rg=`uniform float size;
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
}`,sg=`uniform vec3 diffuse;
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
}`,og=`#include <common>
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
}`,ag=`uniform vec3 color;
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
}`,lg=`uniform float rotation;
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
}`,cg=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:Lp,alphahash_pars_fragment:Pp,alphamap_fragment:Dp,alphamap_pars_fragment:Np,alphatest_fragment:Fp,alphatest_pars_fragment:Up,aomap_fragment:Op,aomap_pars_fragment:kp,batching_pars_vertex:Bp,batching_vertex:zp,begin_vertex:Vp,beginnormal_vertex:Hp,bsdfs:Gp,iridescence_fragment:Wp,bumpmap_pars_fragment:qp,clipping_planes_fragment:Xp,clipping_planes_pars_fragment:Yp,clipping_planes_pars_vertex:Zp,clipping_planes_vertex:Jp,color_fragment:$p,color_pars_fragment:Kp,color_pars_vertex:jp,color_vertex:Qp,common:em,defaultnormal_vertex:tm,displacementmap_pars_vertex:nm,displacementmap_vertex:im,emissivemap_fragment:rm,emissivemap_pars_fragment:sm,colorspace_fragment:om,colorspace_pars_fragment:am,envmap_fragment:lm,envmap_common_pars_fragment:cm,envmap_pars_fragment:um,envmap_pars_vertex:hm,envmap_physical_pars_fragment:Mm,envmap_vertex:fm,fog_vertex:dm,fog_pars_vertex:pm,fog_fragment:mm,fog_pars_fragment:gm,gradientmap_pars_fragment:vm,lightmap_pars_fragment:xm,lights_lambert_fragment:ym,lights_lambert_pars_fragment:_m,lights_pars_begin:bm,lights_toon_fragment:wm,lights_toon_pars_fragment:Sm,lights_phong_fragment:Am,lights_phong_pars_fragment:Tm,lights_physical_fragment:Em,lights_physical_pars_fragment:Rm,lights_fragment_begin:Cm,lights_fragment_maps:Im,lights_fragment_end:Lm,lightprobes_pars_fragment:Pm,logdepthbuf_fragment:Dm,logdepthbuf_pars_fragment:Nm,logdepthbuf_pars_vertex:Fm,logdepthbuf_vertex:Um,map_fragment:Om,map_pars_fragment:km,map_particle_fragment:Bm,map_particle_pars_fragment:zm,metalnessmap_fragment:Vm,metalnessmap_pars_fragment:Hm,morphinstance_vertex:Gm,morphcolor_vertex:Wm,morphnormal_vertex:qm,morphtarget_pars_vertex:Xm,morphtarget_vertex:Ym,normal_fragment_begin:Zm,normal_fragment_maps:Jm,normal_pars_fragment:$m,normal_pars_vertex:Km,normal_vertex:jm,normalmap_pars_fragment:Qm,clearcoat_normal_fragment_begin:e0,clearcoat_normal_fragment_maps:t0,clearcoat_pars_fragment:n0,iridescence_pars_fragment:i0,opaque_fragment:r0,packing:s0,premultiplied_alpha_fragment:o0,project_vertex:a0,dithering_fragment:l0,dithering_pars_fragment:c0,roughnessmap_fragment:u0,roughnessmap_pars_fragment:h0,shadowmap_pars_fragment:f0,shadowmap_pars_vertex:d0,shadowmap_vertex:p0,shadowmask_pars_fragment:m0,skinbase_vertex:g0,skinning_pars_vertex:v0,skinning_vertex:x0,skinnormal_vertex:y0,specularmap_fragment:_0,specularmap_pars_fragment:b0,tonemapping_fragment:M0,tonemapping_pars_fragment:w0,transmission_fragment:S0,transmission_pars_fragment:A0,uv_pars_fragment:T0,uv_pars_vertex:E0,uv_vertex:R0,worldpos_vertex:C0,background_vert:I0,background_frag:L0,backgroundCube_vert:P0,backgroundCube_frag:D0,cube_vert:N0,cube_frag:F0,depth_vert:U0,depth_frag:O0,distance_vert:k0,distance_frag:B0,equirect_vert:z0,equirect_frag:V0,linedashed_vert:H0,linedashed_frag:G0,meshbasic_vert:W0,meshbasic_frag:q0,meshlambert_vert:X0,meshlambert_frag:Y0,meshmatcap_vert:Z0,meshmatcap_frag:J0,meshnormal_vert:$0,meshnormal_frag:K0,meshphong_vert:j0,meshphong_frag:Q0,meshphysical_vert:eg,meshphysical_frag:tg,meshtoon_vert:ng,meshtoon_frag:ig,points_vert:rg,points_frag:sg,shadow_vert:og,shadow_frag:ag,sprite_vert:lg,sprite_frag:cg},Es=class extends $t{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new us(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ir(5,5,5),s=new mn({name:"CubemapFromEquirect",uniforms:Ki(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:dn,blending:Yi});s.uniforms.tEquirect.value=t;let o=new Vt(r,s),a=t.minFilter;return t.minFilter===jn&&(t.minFilter=Wt),new Fr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},Pa=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Fr(1,10,null),this._boxMesh=new Vt(new Ir(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===hi||e.mapping===Ci?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nh(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Dh(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};ug=256,Fh=256,hg=512,Mc=class{constructor(e){this._cubeMapGenerator=new Pa(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,o=Math.min(Math.max(Ca(6/s),16),ug),a=Math.min(2*o,Fh),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Da(o,!1,!1),i.texture.minFilter=Wt);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=fg());let f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(h.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===hi||e.mapping===Ci?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Ca(r),Fh),hg);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Da(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};Ge={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},ti={basic:{uniforms:cn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:cn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new Qe(0)},envMapIntensity:{value:1}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:cn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:cn([Ge.common,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.roughnessmap,Ge.metalnessmap,Ge.fog,Ge.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:cn([Ge.common,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.gradientmap,Ge.fog,Ge.lights,{emissive:{value:new Qe(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:cn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:cn([Ge.points,Ge.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:cn([Ge.common,Ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:cn([Ge.common,Ge.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:cn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:cn([Ge.sprite,Ge.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distance:{uniforms:cn([Ge.common,Ge.displacementmap,{referencePosition:{value:new he},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distance_vert,fragmentShader:lt.distance_frag},shadow:{uniforms:cn([Ge.lights,Ge.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};ti.physical={uniforms:cn([ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new st},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};Ia={r:0,b:0,g:0},dg=new yt,tf=new st;tf.set(-1,0,0,0,1,0,0,0,1);Uh=256,yg=3,_g=20,nf=256,rf=16,bg=3,Mg=new he,wg=new Qe,Na=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Pa(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=Mg}=s,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,g=l.autoClearDepth,m=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(wg));let d=new Fr(i,r,u);return d.position.copy(a),d.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=g,l.autoClearStencil=m,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Uh,Ca(e))}_fromTexture(e,t){e.mapping===hi||e.mapping===Ci?this._setSize(e.image.length===0?Uh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Da(e,!1,!1),i=Math.log2(e)-yg;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Da(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Sg(),this._integrationMaterial=Ag());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/rf);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-bg)s.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(nf*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Tg());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,i),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,i)}};Ng={[Zl]:"LINEAR_TONE_MAPPING",[Jl]:"REINHARD_TONE_MAPPING",[$l]:"CINEON_TONE_MAPPING",[Kl]:"ACES_FILMIC_TONE_MAPPING",[Ql]:"AGX_TONE_MAPPING",[ec]:"NEUTRAL_TONE_MAPPING",[jl]:"CUSTOM_TONE_MAPPING"};sf=new fn,of=new ci(1,1),af=new hs(1),lf=new os,cf=new Ro,uf=new us,Oh=[],kh=[],Bh=new Float32Array(16),zh=new Float32Array(9),Vh=new Float32Array(4);wc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=t1(t.type)}},Sc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=b1(t.type)}},Ac=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},_c=/(\w+)(\])?(\[|\.)?/g;Br=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);M1(a,l,this)}let r=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};w1=37297,S1=0;Wh=new st;R1={[Zl]:"Linear",[Jl]:"Reinhard",[$l]:"Cineon",[Kl]:"ACESFilmic",[Ql]:"AgX",[ec]:"Neutral",[jl]:"Custom"};La=new he;N1=/^[ \t]*#include +<([\w\d./]+)>/gm;U1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;k1={[ms]:"SHADOWMAP_TYPE_PCF",[Ur]:"SHADOWMAP_TYPE_VSM"};z1={[Ci]:"ENVMAP_MODE_REFRACTION"};H1={[Yl]:"ENVMAP_BLENDING_MULTIPLY",[dh]:"ENVMAP_BLENDING_MIX",[ph]:"ENVMAP_BLENDING_ADD"};q1=0,Ec=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Rc(e),t.set(e,i)),i}},Rc=class{constructor(e){this.id=q1++,this.code=e,this.usedTimes=0}};Q1=0;iv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rv=`uniform sampler2D shadow_pass;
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
}`,sv=[new he(1,0,0),new he(-1,0,0),new he(0,1,0),new he(0,-1,0),new he(0,0,1),new he(0,0,-1)],ov=[new he(0,-1,0),new he(0,-1,0),new he(0,0,1),new he(0,0,-1),new he(0,-1,0),new he(0,-1,0)],Qh=new yt,As=new he,bc=new he;hv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fv=`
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

}`,Cc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new fs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new mn({vertexShader:hv,fragmentShader:fv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Vt(new Un(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ic=class extends Zn{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,g=null,m=null,x=typeof XRWebGLBinding<"u",d=new Cc,p={},y=t.getContextAttributes(),S=null,b=null,_=[],M=[],v=new ut,w=null,D=null,T=new xn;T.viewport=new St;let C=new xn;C.viewport=new St;let z=[T,C],k=new Go,B=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(L){let O=_[L];return O===void 0&&(O=new Tr,_[L]=O),O.getTargetRaySpace()},this.getControllerGrip=function(L){let O=_[L];return O===void 0&&(O=new Tr,_[L]=O),O.getGripSpace()},this.getHand=function(L){let O=_[L];return O===void 0&&(O=new Tr,_[L]=O),O.getHandSpace()};function j(L){let O=M.indexOf(L.inputSource);if(O===-1)return;let W=_[O];W!==void 0&&(W.update(L.inputSource,L.frame,c||o),W.dispatchEvent({type:L.type,data:L.inputSource}))}function Y(){r.removeEventListener("select",j),r.removeEventListener("selectstart",j),r.removeEventListener("selectend",j),r.removeEventListener("squeeze",j),r.removeEventListener("squeezestart",j),r.removeEventListener("squeezeend",j),r.removeEventListener("end",Y),r.removeEventListener("inputsourceschange",ee);for(let L=0;L<_.length;L++){let O=M[L];O!==null&&(M[L]=null,_[L].disconnect(O))}B=null,X=null,d.reset();for(let L in p)delete p[L];if(e.setRenderTarget(S),g=null,f=null,h=null,r=null,b=null,Z.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(v.width,v.height,!1),D!==null){let L=D.camera;L.fov=D.fov,L.zoom=D.zoom,L.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(L){s=L,i.isPresenting===!0&&rt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(L){a=L,i.isPresenting===!0&&rt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(L){c=L},this.getBaseLayer=function(){return f!==null?f:g},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(L){if(r=L,r!==null){if(S=e.getRenderTarget(),r.addEventListener("select",j),r.addEventListener("selectstart",j),r.addEventListener("selectend",j),r.addEventListener("squeeze",j),r.addEventListener("squeezestart",j),r.addEventListener("squeezeend",j),r.addEventListener("end",Y),r.addEventListener("inputsourceschange",ee),y.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let W=null,ie=null,te=null;y.depth&&(te=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,W=y.stencil?Qn:Yn,ie=y.stencil?Ji:On);let ue={colorFormat:t.RGBA8,depthFormat:te,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(ue),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),b=new $t(f.textureWidth,f.textureHeight,{format:kn,type:_n,depthTexture:new ci(f.textureWidth,f.textureHeight,ie,void 0,void 0,void 0,void 0,void 0,void 0,W),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let W={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};g=new XRWebGLLayer(r,t,W),r.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),b=new $t(g.framebufferWidth,g.framebufferHeight,{format:kn,type:_n,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Z.setContext(r),Z.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function ee(L){for(let O=0;O<L.removed.length;O++){let W=L.removed[O],ie=M.indexOf(W);ie>=0&&(M[ie]=null,_[ie].disconnect(W))}for(let O=0;O<L.added.length;O++){let W=L.added[O],ie=M.indexOf(W);if(ie===-1){for(let ue=0;ue<_.length;ue++)if(ue>=M.length){M.push(W),ie=ue;break}else if(M[ue]===null){M[ue]=W,ie=ue;break}if(ie===-1)break}let te=_[ie];te&&te.connect(W)}}function Q(L,O){O===null?L.matrixWorld.copy(L.matrix):L.matrixWorld.multiplyMatrices(O.matrixWorld,L.matrix),L.matrixWorldInverse.copy(L.matrixWorld).invert()}this.updateCamera=function(L){if(r===null)return;let O=L.near,W=L.far;d.texture!==null&&(d.depthNear>0&&(O=d.depthNear),d.depthFar>0&&(W=d.depthFar)),k.near=C.near=T.near=O,k.far=C.far=T.far=W,(B!==k.near||X!==k.far)&&(r.updateRenderState({depthNear:k.near,depthFar:k.far}),B=k.near,X=k.far),k.layers.mask=L.layers.mask|6,T.layers.mask=k.layers.mask&-5,C.layers.mask=k.layers.mask&-3;let ie=L.parent,te=k.cameras;Q(k,ie);for(let ue=0;ue<te.length;ue++)Q(te[ue],ie);k.projectionMatrix.copy(T.projectionMatrix),k.projectionMatrixInverse.copy(T.projectionMatrixInverse),D===null&&L.isPerspectiveCamera&&(D={camera:L,fov:L.fov,zoom:L.zoom}),R(L,k,ie)};function R(L,O,W){W===null?L.matrix.copy(O.matrixWorld):(L.matrix.copy(W.matrixWorld),L.matrix.invert(),L.matrix.multiply(O.matrixWorld)),L.matrix.decompose(L.position,L.quaternion,L.scale),L.updateMatrixWorld(!0),L.projectionMatrix.copy(O.projectionMatrix),L.projectionMatrixInverse.copy(O.projectionMatrixInverse),L.isPerspectiveCamera&&(L.fov=Ao*2*Math.atan(1/L.projectionMatrix.elements[5]),L.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(f===null&&g===null))return l},this.setFoveation=function(L){l=L,f!==null&&(f.fixedFoveation=L),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=L)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(k)},this.getCameraTexture=function(L){return p[L]};let P=null;function I(L,O){if(u=O.getViewerPose(c||o),m=O,u!==null){let W=u.views;g!==null&&(e.setRenderTargetFramebuffer(b,g.framebuffer),e.setRenderTarget(b));let ie=!1;W.length!==k.cameras.length&&(k.cameras.length=0,ie=!0);for(let xe=0;xe<W.length;xe++){let $=W[xe],H=null;if(g!==null)H=g.getViewport($);else{let pe=h.getViewSubImage(f,$);H=pe.viewport,xe===0&&(e.setRenderTargetTextures(b,pe.colorTexture,pe.depthStencilTexture),e.setRenderTarget(b))}let ce=z[xe];ce===void 0&&(ce=new xn,ce.layers.enable(xe),ce.viewport=new St,z[xe]=ce),ce.matrix.fromArray($.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray($.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(H.x,H.y,H.width,H.height),xe===0&&(k.matrix.copy(ce.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),ie===!0&&k.cameras.push(ce)}let te=r.enabledFeatures;if(te&&te.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){h=i.getBinding();let xe=h.getDepthInformation(W[0]);xe&&xe.isValid&&xe.texture&&d.init(xe,r.renderState)}if(te&&te.includes("camera-access")&&x){e.state.unbindTexture(),h=i.getBinding();for(let xe=0;xe<W.length;xe++){let $=W[xe].camera;if($){let H=p[$];H||(H=new fs,p[$]=H);let ce=h.getCameraImage($);H.sourceTexture=ce}}}}for(let W=0;W<_.length;W++){let ie=M[W],te=_[W];ie!==null&&te!==void 0&&te.update(ie,O,c||o)}P&&P(L,O),O.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:O}),m=null}let Z=new ef;Z.setAnimationLoop(I),this.setAnimationLoop=function(L){P=L},this.dispose=function(){}}},dv=new yt,hf=new st;hf.set(-1,0,0,0,1,0,0,0,1);gv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ei=null;Fa=class{constructor(e={}){let{canvas:t=Ah(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:g=_n}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let x=g,d=new Set([Ko,$o,Jo]),p=new Set([_n,On,kr,Ji,Xo,Yo]),y=new Uint32Array(4),S=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},_=null,M=null,v=[],w=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=En,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,C=!1,z=null,k=null,B=null,X=null;this._outputColorSpace=Ot;let j=0,Y=0,ee=null,Q=-1,R=null,P=new St,I=new St,Z=null,L=new Qe(0),O=0,W=t.width,ie=t.height,te=1,ue=null,Pe=null,xe=new St(0,0,W,ie),$=new St(0,0,W,ie),H=!1,ce=new qi,pe=new Lo,be=!1,Me=!1,U=new yt,K=new he,se=new St,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ge=!1;function we(){return ee===null?te:1}let F=i;function Te(E,J){return t.getContext(E,J)}let Ee,Ie,fe,Ye,Se,Fe,N,A,ne,Ae,ve,De,Ue,re,le,_e,ke,V,me,Ce,Ne,Oe,Be;try{let E={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ct,!1),t.addEventListener("webglcontextrestored",je,!1),t.addEventListener("webglcontextcreationerror",He,!1),F===null){let J="webgl2";if(F=Te(J,E),F===null)throw Te(J)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}tt()}catch(E){throw t.removeEventListener("webglcontextlost",ct,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",He,!1),nt("WebGLRenderer: "+E.message),E}function tt(){Ee=new Rg(F),Ee.init(),Ne=new uv(F,Ee),Ie=new vg(F,Ee,e,Ne),fe=new lv(F,Ee),Ie.reversedDepthBuffer&&f&&fe.buffers.depth.setReversed(!0),k=F.createFramebuffer(),B=F.createFramebuffer(),X=F.createFramebuffer(),Ye=new Lg(F),Se=new Z1,Fe=new cv(F,Ee,fe,Se,Ie,Ne,Ye),N=new Eg(T),A=new Ip(F),Oe=new mg(F,A),ne=new Cg(F,A,Ye,Oe),Ae=new Dg(F,ne,A,Oe,Ye),V=new Pg(F,Ie,Fe),le=new xg(Se),ve=new Y1(T,N,Ee,Ie,Oe,le),De=new pv(T,Se),Ue=new $1,re=new nv(Ee),ke=new pg(T,N,fe,Ae,m,l),_e=new av(T,Ae,Ie),Be=new mv(F,Ye,Ie,fe),me=new gg(F,Ee,Ye),Ce=new Ig(F,Ee,Ye),Ye.programs=ve.programs,T.capabilities=Ie,T.extensions=Ee,T.properties=Se,T.renderLists=Ue,T.shadowMap=_e,T.state=fe,T.info=Ye}x!==_n&&(D=new Fg(x,t.width,t.height,a,r,s));let Le=new Ic(T,F);this.xr=Le,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let E=Ee.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Ee.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(E){E===void 0||E===te||(te=E,this.setSize(W,ie,!1))},this.getSize=function(E){return E.set(W,ie)},this.setSize=function(E,J,de=!0){if(Le.isPresenting){rt("WebGLRenderer: Can't change size while VR device is presenting.");return}W=E,ie=J,t.width=Math.floor(E*te),t.height=Math.floor(J*te),de===!0&&(t.style.width=E+"px",t.style.height=J+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,E,J)},this.getDrawingBufferSize=function(E){return E.set(W*te,ie*te).floor()},this.setDrawingBufferSize=function(E,J,de){W=E,ie=J,te=de,t.width=Math.floor(E*de),t.height=Math.floor(J*de),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,E,J)},this.setEffects=function(E){if(x===_n){nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let J=0;J<E.length;J++)if(E[J].isOutputPass===!0){rt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(xe)},this.setViewport=function(E,J,de,oe){E.isVector4?xe.set(E.x,E.y,E.z,E.w):xe.set(E,J,de,oe),fe.viewport(P.copy(xe).multiplyScalar(we()).round())},this.getScissor=function(E){return E.copy($)},this.setScissor=function(E,J,de,oe){E.isVector4?$.set(E.x,E.y,E.z,E.w):$.set(E,J,de,oe),fe.scissor(I.copy($).multiplyScalar(we()).round())},this.getScissorTest=function(){return H},this.setScissorTest=function(E){fe.setScissorTest(H=E)},this.setOpaqueSort=function(E){ue=E},this.setTransparentSort=function(E){Pe=E},this.getClearColor=function(E){return E.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor(...arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha(...arguments)},this.clear=function(E=!0,J=!0,de=!0){let oe=0;if(E){let ae=!1;if(ee!==null){let ze=ee.texture.format;ae=d.has(ze)}if(ae){let ze=ee.texture.type,Ze=p.has(ze),Ve=ke.getClearColor(),We=ke.getClearAlpha(),et=Ve.r,it=Ve.g,vt=Ve.b;Ze?(y[0]=et,y[1]=it,y[2]=vt,y[3]=We,F.clearBufferuiv(F.COLOR,0,y)):(S[0]=et,S[1]=it,S[2]=vt,S[3]=We,F.clearBufferiv(F.COLOR,0,S))}else oe|=F.COLOR_BUFFER_BIT}J&&(oe|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),de&&(oe|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),oe!==0&&F.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),z=E},this.dispose=function(){t.removeEventListener("webglcontextlost",ct,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",He,!1),D!==null&&D.dispose(),ke.dispose(),Ue.dispose(),re.dispose(),Fe.dispose(),Se.dispose(),N.dispose(),Ae.dispose(),ne.dispose(),Oe.dispose(),Be.dispose(),ve.dispose(),Le.dispose(),Le.removeEventListener("sessionstart",lu),Le.removeEventListener("sessionend",cu),Ui.stop()};function ct(E){E.preventDefault(),dc("WebGLRenderer: Context Lost."),C=!0}function je(){dc("WebGLRenderer: Context Restored."),C=!1;let E=Ye.autoReset,J=_e.enabled,de=_e.autoUpdate,oe=_e.needsUpdate,ae=_e.type;tt(),Ye.autoReset=E,_e.enabled=J,_e.autoUpdate=de,_e.needsUpdate=oe,_e.type=ae}function He(E){nt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ht(E){let J=E.target;J.removeEventListener("dispose",ht),Bt(J)}function Bt(E){Rn(E),Se.remove(E)}function Rn(E){let J=Se.get(E).programs;J!==void 0&&(J.forEach(function(de){ve.releaseProgram(de)}),(E.isShaderMaterial||E.isNodeMaterial)&&ve.releaseShaderCache(E))}this.renderBufferDirect=function(E,J,de,oe,ae,ze){J===null&&(J=ye);let Ze=ae.isMesh&&ae.matrixWorld.determinantAffine()<0,Ve=Nd(E,J,de,oe,ae);fe.setMaterial(oe,Ze);let We=de.index,et=1;if(oe.wireframe===!0){if(We=ne.getWireframeAttribute(de),We===void 0)return;et=2}let it=de.drawRange,vt=de.attributes.position,Ke=it.start*et,dt=(it.start+it.count)*et;ze!==null&&(Ke=Math.max(Ke,ze.start*et),dt=Math.min(dt,(ze.start+ze.count)*et)),We!==null?(Ke=Math.max(Ke,0),dt=Math.min(dt,We.count)):vt!=null&&(Ke=Math.max(Ke,0),dt=Math.min(dt,vt.count));let Ut=dt-Ke;if(Ut<0||Ut===1/0)return;Oe.setup(ae,oe,Ve,de,We);let Lt,Ct=me;if(We!==null&&(Lt=A.get(We),Ct=Ce,Ct.setIndex(Lt)),ae.isMesh)oe.wireframe===!0?(fe.setLineWidth(oe.wireframeLinewidth*we()),Ct.setMode(F.LINES)):Ct.setMode(F.TRIANGLES);else if(ae.isLine){let nn=oe.linewidth;nn===void 0&&(nn=1),fe.setLineWidth(nn*we()),ae.isLineSegments?Ct.setMode(F.LINES):ae.isLineLoop?Ct.setMode(F.LINE_LOOP):Ct.setMode(F.LINE_STRIP)}else ae.isPoints?Ct.setMode(F.POINTS):ae.isSprite&&Ct.setMode(F.TRIANGLES);if(ae.isBatchedMesh)if(Ee.get("WEBGL_multi_draw"))Ct.renderMultiDraw(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount);else{let nn=ae._multiDrawStarts,Je=ae._multiDrawCounts,hn=ae._multiDrawCount,bt=We?A.get(We).bytesPerElement:1,Oi=Se.get(oe).currentProgram.getUniforms();for(let rn=0;rn<hn;rn++)Oi.setValue(F,"_gl_DrawID",rn),Ct.render(nn[rn]/bt,Je[rn])}else if(ae.isInstancedMesh)Ct.renderInstances(Ke,Ut,ae.count);else if(de.isInstancedBufferGeometry){let nn=de._maxInstanceCount!==void 0?de._maxInstanceCount:1/0,Je=Math.min(de.instanceCount,nn);Ct.renderInstances(Ke,Ut,Je)}else Ct.render(Ke,Ut)};function au(E,J,de,oe){z!==null&&E.isNodeMaterial&&z.setObject(oe,E),be===!0&&le.setState(E,de,!1),E.transparent===!0&&E.side===Qt&&E.forceSinglePass===!1?(E.side=dn,E.needsUpdate=!0,Zr(E,J,oe),E.side=ui,E.needsUpdate=!0,Zr(E,J,oe),E.side=Qt):Zr(E,J,oe)}this.compile=function(E,J,de=null){de===null&&(de=E),z!==null&&z.renderStart(E,J,de),M=re.get(de),M.init(J),w.push(M),de.traverseVisible(function(ae){ae.isLight&&ae.layers.test(J.layers)&&(M.pushLight(ae),ae.castShadow&&M.pushShadow(ae))}),E!==de&&E.traverseVisible(function(ae){ae.isLight&&ae.layers.test(J.layers)&&(M.pushLight(ae),ae.castShadow&&M.pushShadow(ae))}),M.setupLights(),z!==null&&z.updateLights(M.state.lightsArray),Me=this.localClippingEnabled,be=le.init(this.clippingPlanes,Me),be===!0&&le.setGlobalState(this.clippingPlanes,J),z!==null&&_e.render(M.state.shadowsArray,de,J);let oe=new Set;return E.traverse(function(ae){if(!(ae.isMesh||ae.isPoints||ae.isLine||ae.isSprite))return;let ze=ae.material;if(ze)if(Array.isArray(ze))for(let Ze=0;Ze<ze.length;Ze++){let Ve=ze[Ze];au(Ve,de,J,ae),oe.add(Ve)}else au(ze,de,J,ae),oe.add(ze)}),M=w.pop(),z!==null&&z.renderEnd(),oe},this.compileAsync=function(E,J,de=null){let oe=this.compile(E,J,de);return new Promise(ae=>{function ze(){if(oe.forEach(function(Ze){let We=Se.get(Ze).currentProgram;(We===void 0||We.isReady())&&oe.delete(Ze)}),oe.size===0){ae(E);return}setTimeout(ze,10)}Ee.get("KHR_parallel_shader_compile")!==null?ze():setTimeout(ze,10)})};let ul=null;function Pd(E){ul&&ul(E)}function lu(){Ui.stop()}function cu(){Ui.start()}let Ui=new ef;Ui.setAnimationLoop(Pd),typeof self<"u"&&Ui.setContext(self),this.setAnimationLoop=function(E){ul=E,Le.setAnimationLoop(E),E===null?Ui.stop():Ui.start()},Le.addEventListener("sessionstart",lu),Le.addEventListener("sessionend",cu),this.render=function(E,J){if(J!==void 0&&J.isCamera!==!0){nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;z!==null&&z.renderStart(E,J);let de=Le.enabled===!0&&Le.isPresenting===!0,oe=D!==null&&(ee===null||de)&&D.begin(T,ee);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),Le.enabled===!0&&Le.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(Le.cameraAutoUpdate===!0&&Le.updateCamera(J),J=Le.getCamera()),E.isScene===!0&&E.onBeforeRender(T,E,J,ee),M=re.get(E,w.length),M.init(J),M.state.textureUnits=Fe.getTextureUnits(),w.push(M),U.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),J.isArrayCamera?pe.setFromArrayCamera(J):ce.setFromProjectionMatrix(U,Sn,J.reversedDepth),Me=this.localClippingEnabled,be=le.init(this.clippingPlanes,Me),_=Ue.get(E,v.length),_.init(),v.push(_),this.info.render.frame++,Le.enabled===!0&&Le.isPresenting===!0){let Ze=T.xr.getDepthSensingMesh();Ze!==null&&hl(Ze,J,-1/0,T.sortObjects)}hl(E,J,0,T.sortObjects),_.finish(),z!==null&&z.updateLights(M.state.lightsArray),T.sortObjects===!0&&_.sort(ue,Pe),ge=Le.enabled===!1||Le.isPresenting===!1||Le.hasDepthSensing()===!1,ge&&ke.addToRenderList(_,E),this.info.autoReset===!0&&this.info.reset(),be===!0&&le.beginShadows();let ae=M.state.shadowsArray;if(_e.render(ae,E,J),be===!0&&le.endShadows(),(oe&&D.hasRenderPass())===!1){let Ze=_.opaque,Ve=_.transmissive;if(M.setupLights(),J.isArrayCamera){let We=J.cameras;if(Ve.length>0)for(let et=0,it=We.length;et<it;et++){let vt=We[et];hu(Ze,Ve,E,vt)}ge&&ke.render(E);for(let et=0,it=We.length;et<it;et++){let vt=We[et];uu(_,E,vt,vt.viewport)}}else Ve.length>0&&hu(Ze,Ve,E,J),ge&&ke.render(E),uu(_,E,J)}ee!==null&&Y===0&&(Fe.updateMultisampleRenderTarget(ee),Fe.updateRenderTargetMipmap(ee)),oe&&D.end(T),E.isScene===!0&&E.onAfterRender(T,E,J),Oe.resetDefaultState(),Q=-1,R=null,w.pop(),w.length>0?(M=w[w.length-1],Fe.setTextureUnits(M.state.textureUnits),be===!0&&le.setGlobalState(T.clippingPlanes,M.state.camera)):M=null,v.pop(),v.length>0?_=v[v.length-1]:_=null,z!==null&&z.renderEnd()};function hl(E,J,de,oe){if(E.visible===!1)return;if(E.layers.test(J.layers)){if(E.isGroup)de=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(J);else if(E.isLight)M.pushLight(E),E.castShadow&&M.pushShadow(E);else if(E.isSprite){let Ze=J.isArrayCamera?pe:ce;if(!E.frustumCulled||E.intersectsFrustum(Ze)){oe&&se.setFromMatrixPosition(E.matrixWorld).applyMatrix4(U);let Ve=Ae.update(E),We=E.material;We.visible&&_.push(E,Ve,We,de,se.z,null,J)}}else if(E.isMesh||E.isLine||E.isPoints){let Ze=J.isArrayCamera?pe:ce;if(!E.frustumCulled||E.intersectsFrustum(Ze)){let Ve=Ae.update(E),We=E.material;if(oe&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),se.copy(E.boundingSphere.center)):(Ve.boundingSphere===null&&Ve.computeBoundingSphere(),se.copy(Ve.boundingSphere.center)),se.applyMatrix4(E.matrixWorld).applyMatrix4(U)),Array.isArray(We)){let et=Ve.groups;for(let it=0,vt=et.length;it<vt;it++){let Ke=et[it],dt=We[Ke.materialIndex];dt&&dt.visible&&_.push(E,Ve,dt,de,se.z,Ke,J)}}else We.visible&&_.push(E,Ve,We,de,se.z,null,J)}}}let ze=E.children;for(let Ze=0,Ve=ze.length;Ze<Ve;Ze++)hl(ze[Ze],J,de,oe)}function uu(E,J,de,oe){let{opaque:ae,transmissive:ze,transparent:Ze}=E;M.setupLightsView(de),be===!0&&le.setGlobalState(T.clippingPlanes,de),oe&&fe.viewport(P.copy(oe)),ae.length>0&&Bs(ae,J,de),ze.length>0&&Bs(ze,J,de),Ze.length>0&&Bs(Ze,J,de),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function hu(E,J,de,oe){if((de.isScene===!0?de.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[oe.id]===void 0){let Ke=Ee.has("EXT_color_buffer_half_float")||Ee.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[oe.id]=new $t(1,1,{generateMipmaps:!0,type:Ke?bn:_n,minFilter:jn,samples:Math.max(4,Ie.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xt.workingColorSpace})}let ze=M.state.transmissionRenderTarget[oe.id],Ze=oe.viewport||P;ze.setSize(Ze.z*T.transmissionResolutionScale,Ze.w*T.transmissionResolutionScale);let Ve=T.getRenderTarget(),We=T.getActiveCubeFace(),et=T.getActiveMipmapLevel();T.setRenderTarget(ze),T.getClearColor(L),O=T.getClearAlpha(),O<1&&T.setClearColor(16777215,.5),T.clear(),ge&&ke.render(de);let it=T.toneMapping;T.toneMapping=En;let vt=oe.viewport;if(oe.viewport!==void 0&&(oe.viewport=void 0),M.setupLightsView(oe),be===!0&&le.setGlobalState(T.clippingPlanes,oe),Bs(E,de,oe),Fe.updateMultisampleRenderTarget(ze),Fe.updateRenderTargetMipmap(ze),Ee.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let dt=0,Ut=J.length;dt<Ut;dt++){let Lt=J[dt],{object:Ct,geometry:nn,material:Je,group:hn}=Lt;if(Je.side===Qt&&Ct.layers.test(oe.layers)){let bt=Je.side;Je.side=dn,Je.needsUpdate=!0,fu(Ct,de,oe,nn,Je,hn),Je.side=bt,Je.needsUpdate=!0,Ke=!0}}Ke===!0&&(Fe.updateMultisampleRenderTarget(ze),Fe.updateRenderTargetMipmap(ze))}T.setRenderTarget(Ve,We,et),T.setClearColor(L,O),vt!==void 0&&(oe.viewport=vt),T.toneMapping=it}function Bs(E,J,de){let oe=J.isScene===!0?J.overrideMaterial:null;for(let ae=0,ze=E.length;ae<ze;ae++){let Ze=E[ae],{object:Ve,geometry:We,group:et}=Ze,it=Ze.material;it.allowOverride===!0&&oe!==null&&(it=oe),Ve.layers.test(de.layers)&&fu(Ve,J,de,We,it,et)}}function fu(E,J,de,oe,ae,ze){z!==null&&ae.isNodeMaterial&&z.setObject(E,ae),E.onBeforeRender(T,J,de,oe,ae,ze),E.modelViewMatrix.multiplyMatrices(de.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),ae.onBeforeRender(T,J,de,oe,E,ze),ae.transparent===!0&&ae.side===Qt&&ae.forceSinglePass===!1?(ae.side=dn,ae.needsUpdate=!0,T.renderBufferDirect(de,J,oe,ae,E,ze),ae.side=ui,ae.needsUpdate=!0,T.renderBufferDirect(de,J,oe,ae,E,ze),ae.side=Qt):T.renderBufferDirect(de,J,oe,ae,E,ze),E.onAfterRender(T,J,de,oe,ae,ze)}function du(E){let J=0;for(let de of E)de.texture!==null&&J++;return J}function Zr(E,J,de){J.isScene!==!0&&(J=ye);let oe=Se.get(E),ae=M.state.lights,ze=M.state.shadowsArray,Ze=ae.state.version,Ve=ve.getParameters(E,ae.state,ze,J,de,M.state.lightProbeGridArray),We=ve.getProgramCacheKey(Ve),et=oe.programs;oe.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?J.environment:null,oe.fog=J.fog;let it=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;oe.envMap=N.get(E.envMap||oe.environment,it),oe.envMapRotation=oe.environment!==null&&E.envMap===null?J.environmentRotation:E.envMapRotation,et===void 0&&(E.addEventListener("dispose",ht),et=new Map,oe.programs=et,oe.programVariants=new Map);let vt=et.get(We);if(vt!==void 0){if(oe.currentProgram===vt&&oe.lightsStateVersion===Ze)return mu(E,Ve),vt}else Ve.uniforms=ve.getUniforms(E),z!==null&&E.isNodeMaterial&&z.build(E,de,Ve),E.onBeforeCompile(Ve,T),vt=ve.acquireProgram(Ve,We),et.set(We,vt),oe.uniforms=Ve.uniforms;let Ke=oe.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ke.clippingPlanes=le.uniform),mu(E,Ve),oe.needsLights=Ud(E),oe.lightsStateVersion=Ze,oe.needsLights&&(Ke.ambientLightColor.value=ae.state.ambient,Ke.sunLights.value=ae.state.sun,Ke.sunLightShadows.value=ae.state.sunShadow,Ke.directionalLights.value=ae.state.directional,Ke.directionalLightShadows.value=ae.state.directionalShadow,Ke.spotLights.value=ae.state.spot,Ke.spotLightShadows.value=ae.state.spotShadow,Ke.rectAreaLights.value=ae.state.rectArea,Ke.ltc_1.value=ae.state.rectAreaLTC1,Ke.ltc_2.value=ae.state.rectAreaLTC2,Ke.pointLights.value=ae.state.point,Ke.pointLightShadows.value=ae.state.pointShadow,Ke.hemisphereLights.value=ae.state.hemi,Ke.sunShadowMatrix.value=ae.state.sunShadowMatrix,Ke.sunShadowCascade.value=ae.state.sunShadowCascade,Ke.directionalShadowMatrix.value=ae.state.directionalShadowMatrix,Ke.spotLightMatrix.value=ae.state.spotLightMatrix,Ke.spotLightMap.value=ae.state.spotLightMap,Ke.pointShadowMatrix.value=ae.state.pointShadowMatrix),oe.numLightProbeGrids=du(M.state.lightProbeGridArray),oe.currentProgram=vt,oe.uniformsList=null,vt}function Dd(E,J,de,oe,ae){let ze=Se.get(E),Ze=ze.currentProgram.id+","+oe+","+ae,Ve=ze.programVariants.get(Ze);return Ve===void 0?(Ve=Zr(E,J,de),ze.programVariants.set(Ze,Ve)):(ze.currentProgram=Ve,ze.uniformsList=null,ze.outputColorSpace=oe,ze.toneMapping=ae),Ve}function pu(E){if(E.uniformsList===null){let J=E.currentProgram.getUniforms();E.uniformsList=Br.seqWithValue(J.seq,E.uniforms)}return E.uniformsList}function mu(E,J){let de=Se.get(E);de.outputColorSpace=J.outputColorSpace,de.batching=J.batching,de.batchingColor=J.batchingColor,de.instancing=J.instancing,de.instancingColor=J.instancingColor,de.instancingMorph=J.instancingMorph,de.skinning=J.skinning,de.morphTargets=J.morphTargets,de.morphNormals=J.morphNormals,de.morphColors=J.morphColors,de.morphTargetsCount=J.morphTargetsCount,de.numClippingPlanes=J.numClippingPlanes,de.numIntersection=J.numClipIntersection,de.vertexAlphas=J.vertexAlphas,de.vertexTangents=J.vertexTangents,de.toneMapping=J.toneMapping}function Nd(E,J,de,oe,ae){J.isScene!==!0&&(J=ye),Fe.resetTextureUnits();let ze=J.fog,Ze=oe.isMeshStandardMaterial||oe.isMeshLambertMaterial||oe.isMeshPhongMaterial?J.environment:null,Ve=ee===null?T.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:xt.workingColorSpace,We=oe.isMeshStandardMaterial||oe.isMeshLambertMaterial&&!oe.envMap||oe.isMeshPhongMaterial&&!oe.envMap,et=N.get(oe.envMap||Ze,We),it=oe.vertexColors===!0&&!!de.attributes.color&&de.attributes.color.itemSize===4,vt=!!de.attributes.tangent&&(!!oe.normalMap||oe.anisotropy>0),Ke=!!de.morphAttributes.position,dt=!!de.morphAttributes.normal,Ut=!!de.morphAttributes.color,Lt=En;oe.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Lt=T.toneMapping);let Ct=de.morphAttributes.position||de.morphAttributes.normal||de.morphAttributes.color,nn=Ct!==void 0?Ct.length:0,Je=Se.get(oe),hn=M.state.lights;if(be===!0&&(Me===!0||E!==R)){let Dt=E===R&&oe.id===Q;le.setState(oe,E,Dt)}let bt=!1,Oi=!1;oe.version===Je.__version?Je.needsLights&&Je.lightsStateVersion!==hn.state.version||ae.isBatchedMesh&&Je.batching===!1||!ae.isBatchedMesh&&Je.batching===!0||ae.isBatchedMesh&&Je.batchingColor===!0&&ae._colorsTexture===null||ae.isBatchedMesh&&Je.batchingColor===!1&&ae._colorsTexture!==null||ae.isInstancedMesh&&Je.instancing===!1||!ae.isInstancedMesh&&Je.instancing===!0||ae.isSkinnedMesh&&Je.skinning===!1||!ae.isSkinnedMesh&&Je.skinning===!0||ae.isInstancedMesh&&Je.instancingColor===!0&&ae.instanceColor===null||ae.isInstancedMesh&&Je.instancingColor===!1&&ae.instanceColor!==null||ae.isInstancedMesh&&Je.instancingMorph===!0&&ae.morphTexture===null||ae.isInstancedMesh&&Je.instancingMorph===!1&&ae.morphTexture!==null||Je.envMap!==et||oe.fog===!0&&Je.fog!==ze||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==le.numPlanes||Je.numIntersection!==le.numIntersection)||Je.vertexAlphas!==it||Je.vertexTangents!==vt||Je.morphTargets!==Ke||Je.morphNormals!==dt||Je.morphColors!==Ut||Je.morphTargetsCount!==nn||Je.numLightProbeGrids!==du(M.state.lightProbeGridArray)?bt=!0:(Je.outputColorSpace!==Ve||Je.toneMapping!==Lt)&&(Oi=!0):(bt=!0,Je.__version=oe.version);let rn=Je.currentProgram;(bt===!0||Oi===!0)&&(rn=Oi===!0?Dd(oe,J,ae,Ve,Lt):Zr(oe,J,ae),z&&oe.isNodeMaterial&&z.onUpdateProgram(oe,rn,Je));let zs=!1,vi=!1,ki=!1,_t=rn.getUniforms(),Jt=Je.uniforms;if(fe.useProgram(rn.program)&&(zs=!0,vi=!0,ki=!0),oe.id!==Q&&(Q=oe.id,vi=!0),zs||R!==E){fe.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),_t.setValue(F,"projectionMatrix",E.projectionMatrix),_t.setValue(F,"viewMatrix",E.matrixWorldInverse);let Gt=_t.map.cameraPosition;Gt!==void 0&&Gt.setValue(F,K.setFromMatrixPosition(E.matrixWorld)),Ie.logarithmicDepthBuffer&&_t.setValue(F,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(oe.isMeshPhongMaterial||oe.isMeshToonMaterial||oe.isMeshLambertMaterial||oe.isMeshBasicMaterial||oe.isMeshStandardMaterial||oe.isShaderMaterial)&&_t.setValue(F,"isOrthographic",E.isOrthographicCamera===!0),R!==E&&(R=E,vi=!0,ki=!0)}if(Je.needsLights&&(hn.state.sunShadowMap.length>0&&_t.setValue(F,"sunShadowMap",hn.state.sunShadowMap,Fe),hn.state.directionalShadowMap.length>0&&_t.setValue(F,"directionalShadowMap",hn.state.directionalShadowMap,Fe),hn.state.spotShadowMap.length>0&&_t.setValue(F,"spotShadowMap",hn.state.spotShadowMap,Fe),hn.state.pointShadowMap.length>0&&_t.setValue(F,"pointShadowMap",hn.state.pointShadowMap,Fe)),ae.isSkinnedMesh){_t.setOptional(F,ae,"bindMatrix"),_t.setOptional(F,ae,"bindMatrixInverse");let Dt=ae.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),_t.setValue(F,"boneTexture",Dt.boneTexture,Fe))}ae.isBatchedMesh&&(_t.setOptional(F,ae,"batchingTexture"),_t.setValue(F,"batchingTexture",ae._matricesTexture,Fe),_t.setOptional(F,ae,"batchingIdTexture"),_t.setValue(F,"batchingIdTexture",ae._indirectTexture,Fe),_t.setOptional(F,ae,"batchingColorTexture"),ae._colorsTexture!==null&&_t.setValue(F,"batchingColorTexture",ae._colorsTexture,Fe));let Cn=de.morphAttributes;if((Cn.position!==void 0||Cn.normal!==void 0||Cn.color!==void 0)&&V.update(ae,de,rn),(vi||Je.receiveShadow!==ae.receiveShadow)&&(Je.receiveShadow=ae.receiveShadow,_t.setValue(F,"receiveShadow",ae.receiveShadow)),(oe.isMeshStandardMaterial||oe.isMeshLambertMaterial||oe.isMeshPhongMaterial)&&oe.envMap===null&&J.environment!==null&&(Jt.envMapIntensity.value=J.environmentIntensity),Jt.dfgLUT!==void 0&&(Jt.dfgLUT.value=vv()),vi){if(_t.setValue(F,"toneMappingExposure",T.toneMappingExposure),Je.needsLights&&Fd(Jt,ki),ze&&oe.fog===!0&&De.refreshFogUniforms(Jt,ze),De.refreshMaterialUniforms(Jt,oe,te,ie,M.state.transmissionRenderTarget[E.id]),Je.needsLights&&Je.numLightProbeGrids>0){let Dt=b,Gt=0;for(let Gn of M.state.lightProbeGridArray)Gn.texture!==null&&(Dt.textures[Gt]=Gn.texture,Dt.min[Gt]=Gn.boundingBox.min,Dt.max[Gt]=Gn.boundingBox.max,Dt.resolution[Gt]=Gn.resolution,Dt.intensity[Gt]=Gn.intensity,Gt++);for(let Gn in Dt)Dt[Gn].length=Gt;Jt.probesSH.value=Dt.textures,Jt.probesMin.value=Dt.min,Jt.probesMax.value=Dt.max,Jt.probesResolution.value=Dt.resolution,Jt.probesIntensity.value=Dt.intensity}Br.upload(F,pu(Je),Jt,Fe)}if(oe.isShaderMaterial&&oe.uniformsNeedUpdate===!0&&(Br.upload(F,pu(Je),Jt,Fe),oe.uniformsNeedUpdate=!1),oe.isSpriteMaterial&&_t.setValue(F,"center",ae.center),_t.setValue(F,"modelViewMatrix",ae.modelViewMatrix),_t.setValue(F,"normalMatrix",ae.normalMatrix),_t.setValue(F,"modelMatrix",ae.matrixWorld),oe.uniformsGroups!==void 0){let Dt=oe.uniformsGroups;for(let Gt=0,Gn=Dt.length;Gt<Gn;Gt++){let vu=Dt[Gt];Be.update(vu,rn),Be.bind(vu,rn)}}return rn}function Fd(E,J){E.ambientLightColor.needsUpdate=J,E.sunLights.needsUpdate=J,E.sunLightShadows.needsUpdate=J,E.directionalLights.needsUpdate=J,E.directionalLightShadows.needsUpdate=J,E.pointLights.needsUpdate=J,E.pointLightShadows.needsUpdate=J,E.spotLights.needsUpdate=J,E.spotLightShadows.needsUpdate=J,E.rectAreaLights.needsUpdate=J,E.hemisphereLights.needsUpdate=J}function Ud(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(E,J,de){let oe=Se.get(E);oe.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,oe.__autoAllocateDepthBuffer===!1&&(oe.__useRenderToTexture=!1),Se.get(E.texture).__webglTexture=J,Se.get(E.depthTexture).__webglTexture=oe.__autoAllocateDepthBuffer?void 0:de,oe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,J){let de=Se.get(E);de.__webglFramebuffer=J,de.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(E,J=0,de=0){ee=E,j=J,Y=de;let oe=null,ae=!1,ze=!1;if(E){let Ve=Se.get(E);if(Ve.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(F.FRAMEBUFFER,Ve.__webglFramebuffer),P.copy(E.viewport),I.copy(E.scissor),Z=E.scissorTest,fe.viewport(P),fe.scissor(I),fe.setScissorTest(Z),Q=-1;return}else if(Ve.__webglFramebuffer===void 0)Fe.setupRenderTarget(E);else if(Ve.__hasExternalTextures)Fe.rebindTextures(E,Se.get(E.texture).__webglTexture,Se.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let it=E.depthTexture;if(Ve.__boundDepthTexture!==it){if(it!==null&&Se.has(it)&&(E.width!==it.image.width||E.height!==it.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Fe.setupDepthRenderbuffer(E)}}let We=E.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(ze=!0);let et=Se.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(et[J])?oe=et[J][de]:oe=et[J],ae=!0):E.samples>0&&Fe.useMultisampledRTT(E)===!1?oe=Se.get(E).__webglMultisampledFramebuffer:Array.isArray(et)?oe=et[de]:oe=et,P.copy(E.viewport),I.copy(E.scissor),Z=E.scissorTest}else P.copy(xe).multiplyScalar(te).round(),I.copy($).multiplyScalar(te).round(),Z=H;if(de!==0&&(oe=k),fe.bindFramebuffer(F.FRAMEBUFFER,oe)&&fe.drawBuffers(E,oe),fe.viewport(P),fe.scissor(I),fe.setScissorTest(Z),ae){let Ve=Se.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ve.__webglTexture,de)}else if(ze){let Ve=J;for(let We=0;We<E.textures.length;We++){let et=Se.get(E.textures[We]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+We,et.__webglTexture,de,Ve)}}else if(E!==null&&de!==0){let Ve=Se.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ve.__webglTexture,de)}Q=-1};function gu(E){let J=Se.get(E);return(J.__readFormat!==E.format||J.__readType!==E.type)&&(J.__readFormat=E.format,J.__readType=E.type,J.__formatReadable=Ie.textureFormatReadable(E.format),J.__typeReadable=Ie.textureTypeReadable(E.type)),J}this.readRenderTargetPixels=function(E,J,de,oe,ae,ze,Ze,Ve=0){if(!(E&&E.isWebGLRenderTarget)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=Se.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ze!==void 0&&(We=We[Ze]),Array.isArray(We)&&(We=We[0]),We){let et=fe.getBoundFramebuffer(F.READ_FRAMEBUFFER);fe.bindFramebuffer(F.READ_FRAMEBUFFER,We);try{let it=E.textures[Ve],vt=it.format,Ke=it.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ve);let dt=gu(it);if(dt.__formatReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(dt.__typeReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=E.width-oe&&de>=0&&de<=E.height-ae&&F.readPixels(J,de,oe,ae,Ne.convert(vt),Ne.convert(Ke),ze)}finally{fe.bindFramebuffer(F.READ_FRAMEBUFFER,et)}}},this.readRenderTargetPixelsAsync=async function(E,J,de,oe,ae,ze,Ze,Ve=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let We=Se.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ze!==void 0&&(We=We[Ze]),Array.isArray(We)&&(We=We[0]),We)if(J>=0&&J<=E.width-oe&&de>=0&&de<=E.height-ae){let et=fe.getBoundFramebuffer(F.READ_FRAMEBUFFER);fe.bindFramebuffer(F.READ_FRAMEBUFFER,We);let it=E.textures[Ve],vt=it.format,Ke=it.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ve);let dt=gu(it);if(dt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(dt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ut=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Ut),F.bufferData(F.PIXEL_PACK_BUFFER,ze.byteLength,F.STREAM_READ),F.readPixels(J,de,oe,ae,Ne.convert(vt),Ne.convert(Ke),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),fe.bindFramebuffer(F.READ_FRAMEBUFFER,et);let Lt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Eh(F,Lt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Ut),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ze),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Ut),F.deleteSync(Lt),ze}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,J=null,de=0){let oe=Math.pow(2,-de),ae=Math.floor(E.image.width*oe),ze=Math.floor(E.image.height*oe),Ze=J!==null?J.x:0,Ve=J!==null?J.y:0;Fe.setTexture2D(E,0),fe.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,de,0,0,Ze,Ve,ae,ze),fe.unbindTexture()},this.copyTextureToTexture=function(E,J,de=null,oe=null,ae=0,ze=0){let Ze,Ve,We,et,it,vt,Ke,dt,Ut,Lt=E.isCompressedTexture?E.mipmaps[ze]:E.image;if(de!==null)Ze=de.max.x-de.min.x,Ve=de.max.y-de.min.y,We=de.isBox3?de.max.z-de.min.z:1,et=de.min.x,it=de.min.y,vt=de.isBox3?de.min.z:0;else{let _t=Math.pow(2,-ae);Ze=Math.floor(E.width*_t),Ve=Math.floor(E.height*_t),E.isDataArrayTexture?We=Lt.depth:E.isData3DTexture?We=Math.floor(Lt.depth*_t):We=1,et=0,it=0,vt=0}oe!==null?(Ke=oe.x,dt=oe.y,Ut=oe.z):(Ke=0,dt=0,Ut=0);let Ct=Ne.convert(J.format),nn=Ne.convert(J.type),Je;J.isData3DTexture?(Fe.setTexture3D(J,0),Je=F.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(Fe.setTexture2DArray(J,0),Je=F.TEXTURE_2D_ARRAY):(Fe.setTexture2D(J,0),Je=F.TEXTURE_2D),fe.activeTexture(F.TEXTURE0),fe.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,J.flipY),fe.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),fe.pixelStorei(F.UNPACK_ALIGNMENT,J.unpackAlignment);let hn=fe.getParameter(F.UNPACK_ROW_LENGTH),bt=fe.getParameter(F.UNPACK_IMAGE_HEIGHT),Oi=fe.getParameter(F.UNPACK_SKIP_PIXELS),rn=fe.getParameter(F.UNPACK_SKIP_ROWS),zs=fe.getParameter(F.UNPACK_SKIP_IMAGES);fe.pixelStorei(F.UNPACK_ROW_LENGTH,Lt.width),fe.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Lt.height),fe.pixelStorei(F.UNPACK_SKIP_PIXELS,et),fe.pixelStorei(F.UNPACK_SKIP_ROWS,it),fe.pixelStorei(F.UNPACK_SKIP_IMAGES,vt);let vi=E.isDataArrayTexture||E.isData3DTexture,ki=J.isDataArrayTexture||J.isData3DTexture;if(E.isDepthTexture){let _t=Se.get(E),Jt=Se.get(J),Cn=Se.get(_t.__renderTarget),Dt=Se.get(Jt.__renderTarget);fe.bindFramebuffer(F.READ_FRAMEBUFFER,Cn.__webglFramebuffer),fe.bindFramebuffer(F.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Gt=0;Gt<We;Gt++)vi&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Se.get(E).__webglTexture,ae,vt+Gt),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Se.get(J).__webglTexture,ze,Ut+Gt)),F.blitFramebuffer(et,it,et+Ze,it+Ve,Ke,dt,Ke+Ze,dt+Ve,F.DEPTH_BUFFER_BIT,F.NEAREST);fe.bindFramebuffer(F.READ_FRAMEBUFFER,null),fe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(ae!==0||E.isRenderTargetTexture||Se.has(E)){let _t=Se.get(E),Jt=Se.get(J);fe.bindFramebuffer(F.READ_FRAMEBUFFER,B),fe.bindFramebuffer(F.DRAW_FRAMEBUFFER,X);for(let Cn=0;Cn<We;Cn++)vi?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,_t.__webglTexture,ae,vt+Cn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,_t.__webglTexture,ae),ki?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Jt.__webglTexture,ze,Ut+Cn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Jt.__webglTexture,ze),ae!==0?F.blitFramebuffer(et,it,et+Ze,it+Ve,Ke,dt,Ke+Ze,dt+Ve,F.COLOR_BUFFER_BIT,F.NEAREST):ki?F.copyTexSubImage3D(Je,ze,Ke,dt,Ut+Cn,et,it,Ze,Ve):F.copyTexSubImage2D(Je,ze,Ke,dt,et,it,Ze,Ve);fe.bindFramebuffer(F.READ_FRAMEBUFFER,null),fe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ki?E.isDataTexture||E.isData3DTexture?F.texSubImage3D(Je,ze,Ke,dt,Ut,Ze,Ve,We,Ct,nn,Lt.data):J.isCompressedArrayTexture?F.compressedTexSubImage3D(Je,ze,Ke,dt,Ut,Lt.width,Lt.height,We,Ct,Lt.data):F.texSubImage3D(Je,ze,Ke,dt,Ut,Ze,Ve,We,Ct,nn,Lt):E.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ze,Ke,dt,Ze,Ve,Ct,nn,Lt.data):E.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ze,Ke,dt,Lt.width,Lt.height,Ct,Lt.data):F.texSubImage2D(F.TEXTURE_2D,ze,Ke,dt,Ze,Ve,Ct,nn,Lt);fe.pixelStorei(F.UNPACK_ROW_LENGTH,hn),fe.pixelStorei(F.UNPACK_IMAGE_HEIGHT,bt),fe.pixelStorei(F.UNPACK_SKIP_PIXELS,Oi),fe.pixelStorei(F.UNPACK_SKIP_ROWS,rn),fe.pixelStorei(F.UNPACK_SKIP_IMAGES,zs),ze===0&&J.generateMipmaps===!0&&J.mipmapsAutoUpdate===!0&&F.generateMipmap(Je),fe.unbindTexture()},this.initRenderTarget=function(E){Se.get(E).__webglFramebuffer===void 0&&Fe.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Fe.setTextureCube(E,0):E.isData3DTexture?Fe.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Fe.setTexture2DArray(E,0):Fe.setTexture2D(E,0),fe.unbindTexture()},this.resetState=function(){j=0,Y=0,ee=null,fe.reset(),Oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Sn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}}});function yu(n){let e=0,t=new Map,i=r=>{let s=new Set,o=a=>{if(!(!a||typeof a!="object")){if(a.buffer instanceof ArrayBuffer)return void s.add(a.buffer);Array.isArray(a)?typeof a[0]!="number"&&a.forEach(o):Object.values(a).forEach(o)}};return o(r),[...s]};self.onmessage=async r=>{let{id:s,op:o,q:a,wide:l,size:c,sub:u,r:h,err:f}=r.data;if(u){let g=t.get(u);return t.delete(u),f?g.no(new Error(f)):g.ok(h)}try{let g={wide:l,file:x=>new Promise((d,p)=>{t.set(++e,{ok:d,no:p}),self.postMessage({id:s,ask:e,want:x})}),pool:{size:c,run:(x,d)=>new Promise((p,y)=>{t.set(++e,{ok:p,no:y}),self.postMessage({id:s,ask:e,op:x,q:d})})},progress:x=>self.postMessage({id:s,p:x}),step:o==="make"?x=>self.postMessage({id:s,s:x}):()=>{}},m=o==="raw"?await n.raw(a.op,a.q):await n[o](a,g);self.postMessage({id:s,r:m},o==="raw"&&a.op==="plan"?[]:i(m))}catch(g){self.postMessage({id:s,err:String(g?.stack||g)})}}}if(typeof document>"u"&&typeof OffscreenCanvas<"u"){let n=()=>{let e=new OffscreenCanvas(300,150),t=e.getContext.bind(e);return e.getContext=(i,r)=>t(i,i==="2d"?{willReadFrequently:!0,...r}:r),e};globalThis.document={createElement:n,createElementNS:n},globalThis.window??=globalThis}ni();ni();var q=(n=0,e=0,t=0)=>new he(n,e,t),$e=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),G=(n,e,t)=>n+(e-n)*t,Kt=(n,e,t)=>(t=$e((t-n)/(e-n)),t*t*(3-2*t)),Re=q(0,1,0),en=class{constructor(e){this.s=typeof e=="string"?fi(e):e>>>0;for(let t=0;t<3;t++)this.r()}r(){let e=this.s=this.s+1831565813>>>0;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}f(e,t){return e+(t-e)*this.r()}i(e,t){return Math.floor(this.f(e,t+1))}n(){return(this.r()+this.r()+this.r()+this.r()-2)*1}sign(){return this.r()<.5?-1:1}dir(){let e=this.f(-1,1),t=this.f(0,6.2832),i=Math.sqrt(1-e*e);return q(i*Math.cos(t),e,i*Math.sin(t))}round(e){let t=Math.floor(e);return t+(this.r()<e-t?1:0)}};function fi(n){let e=2166136261;for(let t=0;t<n.length;t++)e=Math.imul(e^n.charCodeAt(t),16777619);return e>>>0}function di(n){let e=n.f(0,1e3),t=i=>{let r=Math.sin(i*127.1+e)*43758.5453;return(r-Math.floor(r))*2-1};return i=>{let r=Math.floor(i),s=i-r,o=s*s*(3-2*s);return t(r)*(1-o)+t(r+1)*o}}var xv=new Set(["cols","rows","nx","ny","u","v","sides","seg","kind","n1","keep","aspect","w","a","b","pet","top","bottom","px"]);function ji(n,e,t,i=""){if(Array.isArray(n))return n.map(r=>ji(r,e,t,i));if(n&&typeof n=="object"){let r={};for(let s in n)r[s]=ji(n[s],e,t,s);return r}if(typeof n=="number")return xv.has(i)?n*(1+e.n()*(.02+t*.12))||0:n*(1+e.n()*(.07+t*.42));if(typeof n=="string"&&n[0]==="#"){let r=new Qe(n),s={};return r.getHSL(s,Ot),r.setHSL((s.h+e.n()*(.007+t*t*.22)+1)%1,$e(s.s*(1+e.n()*(.08+t*.3))),$e(s.l*(1+e.n()*(.06+t*.2)),0,.97),Ot),"#"+r.getHexString()}return n}var Rs=n=>{for(let e of["cols","rows","nx","ny","sides","seg","px","u","v"])n[e]&&(n[e]=Math.round(n[e]));return n.unit&&Rs(n.unit),n.low&&Rs(n.low),n};ni();ni();function Lc(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new jt;l.morphTargetsRelative=a;let c=0;for(let u=0;u<n.length;++u){let h=n[u],f=0,g=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in h.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;s[m]===void 0&&(s[m]=[]),s[m].push(h.attributes[m]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in h.morphAttributes){if(!r.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(h.morphAttributes[m]),g++}if(g!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=h.index.count;else if(h.attributes.position!==void 0)m=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,u),c+=m}}if(t){let u=0,h=[];for(let f=0;f<n.length;++f){let g=n[f].index;for(let m=0;m<g.count;++m)h.push(g.getX(m)+u);u+=n[f].attributes.position.count}l.setIndex(h)}for(let u in s){let h=ff(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){let g=[];for(let x=0;x<o[u].length;++x)g.push(o[u][x][f]);let m=ff(g);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(m)}}}return l}function ff(n){let e,t,i,r=-1,s=0;for(let c=0;c<n.length;++c){let u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let h=u.isInterleavedBufferAttribute?pn:u.gpuType;if(r===-1&&(r=h),r!==h)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),a=new an(o,t,i),l=0;for(let c=0;c<n.length;++c){let u=n[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let f=0,g=u.count;f<g;f++)for(let m=0;m<t;m++){let x=u.getComponent(f,m);a.setComponent(f+h,m,x)}}else o.set(u.array,l);l+=u.count*t}return r!==void 0&&(a.gpuType=r),a}var yv=new Float64Array(1),gb=new Int32Array(yv.buffer);ni();function ka(n,e,t,i){let r=n.nx??2,s=n.ny??5,o=n.aspect??.8,a=new Un(1,1,r,s),l=a.attributes.position,c=a.attributes.uv,u=n.cols??2,h=n.rows??2,f=e%u,g=h-1-Math.floor(e/u),m=C=>(t[C]??0)*(1+i.n()*.35),x=m("droop"),d=m("fold"),p=m("cup"),y=m("wave"),S=(t.twist??.15)*i.n(),b=(t.side??.06)*i.n(),_=(t.waveN??3)*i.f(.8,1.2),M=[i.f(0,6.3),i.f(0,6.3)],v=di(i),w=[[0,0,0]],D=-(t.lift??0),T=208;for(let C=0;C<T;C++)D+=x/T*(.4+1.2*C/T),w.push([w[C][0]+Math.cos(D)/T,w[C][1]-Math.sin(D)/T,D]);for(let C=0;C<l.count;C++){let z=c.getX(C),k=c.getY(C),B=(z-.5)*o,X=Math.abs(B)/(o/2),j=Math.min(T,Math.round(k*T)),[Y,ee,Q]=w[j],R=Math.sin(Math.PI*$e(k*.92+.06)),P=d*Math.abs(B)+p*X*X*o*.5*R+y*Math.pow(X,1.4)*R*(Math.sin(k*_*6.283+M[B>0?1:0])+.4*v(k*9+(B>0?50:0)))+.02*v(k*3+B*4+90)+(t.crest??0)*Math.pow(k,5)*(Math.sin(B*26+M[0])+.5*Math.sin(B*61+M[1]));if(t.ball){let W=.22+k*2.62,ie=.43*(1+.1*Math.pow(X,3)*R+.07*k*k*k+.012*Math.sin(k*14+B*9+M[0])),te=B/.43*1.35;l.setXYZ(C,ie*Math.sin(W)*Math.sin(te),.43-ie*Math.cos(W),-ie*Math.sin(W)*Math.cos(te)),c.setXY(C,(f+.004+z*.992)/u,(g+k*.994)/h);continue}let I=B*(1-.25*Math.min(1,Math.abs(p))*X)+b*k*k,Z=S*k,L=Math.cos(Z),O=Math.sin(Z);[I,P]=[I*L-P*O,I*O+P*L],l.setXYZ(C,I,Y+P*Math.sin(Q),ee+P*Math.cos(Q)),c.setXY(C,(f+.004+z*.992)/u,(g+k*.994)/h)}return a.computeVertexNormals(),a}var df=(n,e,t)=>new yt().compose(n,e,q(t,t,t));function Ba(n,e){let t=n.clone().normalize(),i=e.clone().addScaledVector(t,-e.dot(t));return i.lengthSq()<1e-6&&i.set(.3,.1,1).addScaledVector(t,-t.dot(q(.3,.1,1))),i.normalize(),new ln().setFromRotationMatrix(new yt().makeBasis(t.clone().cross(i),t,i))}function pf(n,e){let t=[],i=(n.cols??2)*(n.rows??2);return n.rings.forEach((s,o)=>{let a=Math.round(s.n);for(let l=0;l<a;l++){let c=(l+o%2*.5+e.n()*.07*(s.jit??1))/a*6.283+o*.3,u=(s.open??.8)+e.n()*.06,h=u*Math.PI/2,f=q(Math.cos(c),0,Math.sin(c)),g=f.clone().multiplyScalar(Math.sin(h)).add(q(0,Math.cos(h),0)),m=q(0,Math.sin(h),0).addScaledVector(f,-Math.cos(h)),x=ka(n,e.i(0,i-1),{...n.bend,...s},e);x.applyMatrix4(df(f.clone().multiplyScalar(s.r??.02).add(q(0,s.y??0,0)),Ba(g,m),(s.len??1)*(1+e.n()*.06))),t.push(x)}}),Lc(t)}function za(n,e,t=28,i=20){let r=[],s=[],o=[],a=(n.rad??.5)*(1+e.n()*.04),l=Math.round(n.lobes??0),c=e.f(0,6.3),u=e.n()*.04,h=(n.lean??.04)*e.n(),f=e.dir().multiplyScalar(50),g=p=>{let y=p.clone().multiplyScalar(1.7).add(f);return Math.sin(y.x*1.3+Math.sin(y.y*1.7))*Math.cos(y.z*1.1+y.y)};for(let p=0;p<=i;p++)for(let y=0;y<=t;y++){let S=p/i,b=S*Math.PI,_=y/t*6.28318,M=Math.cos(b),v=Math.sin(b),w=Math.pow(v,n.pow??1),D=.5-.5*Math.sign(M)*Math.pow(Math.abs(M),n.flat??1),T=n.pear??0;w*=1-T*Math.pow(1-D,1.6)*(1-.1*T),w*=1-(n.taper??0)*Math.pow(D,n.taperP??1.2),n.nip&&(D+=n.nip*Math.exp(-Math.pow(v/.3,2))*(S>.5?1:-.45));let C=(n.dimple??0)*Math.exp(-Math.pow(v/.42,2)),z=(n.dimple2??0)*Math.exp(-Math.pow(v/.4,2));if(D+=S<.5?C:-z,l){let j=.5+.5*Math.cos(_*l+c+.5*Math.sin(_+c));w*=1-(n.lobe??.08)*Math.pow(1-j,n.lobeP??2)*(n.lobeEnd?Math.pow(D,.7):1),n.lobeB&&(D+=S>.5?n.lobeB*j*Math.exp(-Math.pow(v/.6-.7,2)*3):0)}n.waist&&(w*=1-n.waist*Math.exp(-Math.pow((D-.5)/.17,2))),n.suture&&(w*=1-n.suture*Math.exp(-Math.pow(Math.sin(_/2)/.13,2)));let k=q(Math.cos(_)*v,M,Math.sin(_)*v);w*=1+(n.lump??.025)*g(k);let B=Math.cos(_)*w*a*(1+u),X=Math.sin(_)*w*a*(1-u);if(B+=h*D,n.squash&&(B*=n.squash),n.bend){let j=n.bend*(D-.15),Y=1/n.bend,ee=Y-B;B=Y-ee*Math.cos(j),D=ee*Math.sin(j)+.15}r.push(B,D,X),s.push(y/t,S)}for(let p=0;p<i;p++)for(let y=0;y<t;y++){let S=p*(t+1)+y,b=S+1,_=S+t+1,M=_+1;p&&o.push(S,_,b),p<i-1&&o.push(b,_,M)}let m=new jt;m.setAttribute("position",new Rt(r,3)),m.setAttribute("uv",new Rt(s,2)),m.setIndex(o),m.computeVertexNormals();let x=m.attributes.normal,d=q();for(let p=0;p<=i;p++){let y=p*(t+1),S=y+t;d.set(x.getX(y)+x.getX(S),x.getY(y)+x.getY(S),x.getZ(y)+x.getZ(S)).normalize(),x.setXYZ(y,d.x,d.y,d.z),x.setXYZ(S,d.x,d.y,d.z)}for(let p of[0,i]){d.set(0,0,0);for(let y=0;y<=t;y++)d.add(q(x.getX(p*(t+1)+y),x.getY(p*(t+1)+y),x.getZ(p*(t+1)+y)));d.normalize();for(let y=0;y<=t;y++)x.setXYZ(p*(t+1)+y,d.x,d.y,d.z)}return m}function mf(n,e){let t=[],i=Math.round(n.n*e.f(.85,1.15)),r=[0,1,2].map(()=>za(n.unit,e,n.unit.u??12,n.unit.v??8)),s=(o,a,l,c=q(.2,.1,1))=>t.push(r[e.i(0,2)].clone().applyMatrix4(df(o,Ba(a,c),l)));if(n.form==="bunch"){let o=[];for(let a=0;a<i*14&&o.length<i;a++){let l=Math.pow(e.r(),.8),c=(n.r??.24)*Math.sin(Math.PI*Math.pow($e(l*.9+.08),.55))*(1-l*.35),u=e.f(0,6.283),h=q(Math.cos(u)*c,l,Math.sin(u)*c);o.every(f=>f.distanceTo(h)>n.size*.74)&&(o.push(h),s(h.clone().add(q(0,-n.size/2,0)),e.dir().multiplyScalar(.5).add(q(h.x*3,.8,h.z*3)),n.size*e.f(.88,1.1)))}}else if(n.form==="ear"){let o=n.curve??.3,a=c=>q(o*c*c*.5,c*(1-o*o*.12*c),0),l=Math.round(n.ranks??4);for(let c=0;c<i;c++){let u=c/i,h=c%l/l*6.283+(n.spin??0)*c,f=a(u),g=a(u+.02).sub(f).normalize(),m=q(Math.cos(h),0,Math.sin(h)),x=g.clone().addScaledVector(m,n.splay??.45),d=n.size*(.65+.5*Math.sin(Math.PI*$e(u*.85+.12)))*e.f(.92,1.08);if(f.addScaledVector(m,n.size*.22+(n.r??0)*Math.sin(Math.PI*$e(u*.8+.1))),s(f,x,d,m),n.awn){let p=x.clone().normalize().multiplyScalar(n.awn*e.f(.7,1.1)).addScaledVector(g,n.awn*.5),y=f.clone().addScaledVector(x.normalize(),d*.85),S=q().crossVectors(p,m).normalize().multiplyScalar(.006),b=y.clone().add(p),_=new jt().setAttribute("position",new Rt([...y.clone().add(S).toArray(),...y.clone().sub(S).toArray(),...b.toArray(),...y.clone().add(S).toArray(),...b.toArray(),...y.clone().sub(S).toArray()],3));_.setAttribute("uv",new Rt([.5,.4,.52,.4,.51,.9,.5,.4,.51,.9,.52,.4],2)),_.setIndex([0,1,2,3,4,5]),_.computeVertexNormals(),t.push(_)}}}else if(n.form==="panicle"){let o=n.curve??.8;for(let a=0;a<(n.branches??10);a++){let l=a/(n.branches??10)*.7,c=a*2.4,u=(1-l)*e.f(.5,.75),h=q(Math.cos(c),0,Math.sin(c)),f=q(o*l*l*.5,l,0),g=q(h.x*.35+o*l,1,h.z*.35).normalize(),m=Math.round(i/(n.branches??10));for(let x=0;x<m;x++){g.y-=o*2.1/m,g.x+=o*.35/m,g.normalize(),f=f.clone().addScaledVector(g,u/m);let d=e.dir().multiplyScalar(.35).add(g);s(f.clone(),d,n.size*e.f(.85,1.1))}}}else for(let o=0;o<i;o++){let a=1-(o+.5)/i*2,l=Math.sqrt(1-a*a),c=o*2.39996,u=q(Math.cos(c)*l,-a,Math.sin(c)*l),h=n.taper?1-n.taper*(u.y*.5+.5):1;s(q(u.x*(n.r??.3)*h,.5+u.y*.42,u.z*(n.r??.3)*h),u,n.size*e.f(.88,1.1))}return Lc(t)}var ot=2.39996,At=(n,e)=>{let t=Math.abs(n.y)>.95?q(1,0,0):q(0,1,0),i=q().crossVectors(n,t).normalize(),r=q().crossVectors(n,i);return i.multiplyScalar(Math.cos(e)).addScaledVector(r,Math.sin(e))},Xe=(n,e,t)=>n.clone().multiplyScalar(Math.cos(t)).addScaledVector(e,Math.sin(t)).normalize();function qe(n,e,t,i,r={}){let s=r.seg??8,o=[e.clone()],a=[],l=t.clone().normalize(),c=di(n),u=di(n),h=(r.wander??.2)/Math.sqrt(s)*.8,f=r.freq??.7,g=e.clone();for(let m=0;m<s;m++){let x=(m+1)/s,d=At(l,0),p=q().crossVectors(l,d);l.addScaledVector(d,c(m*f)*h).addScaledVector(p,u(m*f)*h),l.y+=((r.up??0)-(r.droop??0)*x*2)/s,r.pull&&l.addScaledVector(r.pull,1/s),l.normalize(),g=g.clone().addScaledVector(l,i/s),r.floor!==void 0&&g.y<r.floor&&(g.y=r.floor,l.y=Math.max(l.y,0),l.normalize()),a.push(l.clone()),o.push(g)}return a.unshift(t.clone().normalize()),{pts:o,dirs:a,len:i,at(m){let x=$e(m)*s,d=Math.min(s-1,Math.floor(x)),p=x-d;return{p:o[d].clone().lerp(o[d+1],p),d:a[d].clone().lerp(a[d+1],p).normalize()}}}}var Va=class{constructor(e){this.rng=e,this.tubes={},this.organs={},this.origin=q(),this.yaw=0,this.sites=[],this.parts=[],this.cur=0,this.grp=null,this.rests=[],this.foot=0,this.patch=0,this.rise=0,this.feet=[]}rest(e,t){this.rests.push({p:this.place(e),R:t,pl:this.cur})}tube(e,t,i,r={}){let s=t.pts,o=s.length,a=Math.max(3,Math.round(r.sides??6)),l=this.tubes[e]??={pos:[],nor:[],uv:[],col:[],idx:[]},c=l.pos.length/3,u=[0];for(let C=1;C<o;C++)u.push(u[C-1]+s[C].distanceTo(s[C-1]));let h=u[o-1]||1,f=Math.max(1e-4,i(.12)),g=Math.max(1,Math.round(r.reps??1)),m=g/(6.283*f)/(r.vstretch??1),x=this.rng.f(0,6.3),d=this.rng.i(4,7),p=this.rng.i(0,7)/8,y=this.rng.r(),S=r.bump?di(this.rng):null,b=At(t.dirs[0],0),_=t.dirs[0],M=[],v=r.color??[1,1,1];for(let C=0;C<o;C++){let z=C?C<o-1?t.dirs[C].clone().add(t.dirs[C+1]).normalize():t.dirs[C]:t.dirs[0];b.addScaledVector(z,-b.dot(z)).normalize();let k=q().crossVectors(z,b),B=u[C]/h,X=i(B),j=[];for(let Y=0;Y<=a;Y++){let ee=Y/a*6.28318,Q=X;if(r.flare){let R=s[C].y-(r.ground??s[0].y),P=Math.exp(-Math.max(0,R)/(f*2.2));Q*=1+r.flare*P*(.45+.75*Math.pow(.5+.5*Math.cos(ee*d+x+Math.sin(ee+x)),2))}S&&(Q*=1+r.bump*(S(Math.cos(ee)*1.3+u[C]/f*.35)+.6*S(Math.sin(ee)*2+30+u[C]/f*.7))),r.ring&&(Q*=1+r.ring(B,u[C])),j.push(s[C].clone().addScaledVector(b,Math.cos(ee)*Q).addScaledVector(k,Math.sin(ee)*Q))}M.push(j)}let w=q(),D=q();for(let C=0;C<o;C++)for(let z=0;z<=a;z++){let k=z%a;w.copy(M[C][(k+1)%a]).sub(M[C][(k+a-1)%a]),D.copy(M[Math.min(o-1,C+1)][k]).sub(M[Math.max(0,C-1)][k]);let B=w.cross(D).normalize();B.lengthSq()<.5&&B.copy(M[C][k]).sub(s[C]).normalize(),B.dot(M[C][k].clone().sub(s[C]))<0&&B.negate();let X=this.place(M[C][z]),j=B.applyAxisAngle(Re,this.yaw),Y=u[C]/h,ee=r.shade?r.shade(Y):1;l.pos.push(X.x,X.y,X.z),l.nor.push(j.x,j.y,j.z),l.uv.push(p+z/a*g,y+u[C]*m),l.col.push(v[0]*ee,v[1]*ee,v[2]*ee)}for(let C=0;C<o-1;C++)for(let z=0;z<a;z++){let k=c+C*(a+1)+z,B=k+1,X=k+a+1;l.idx.push(k,B,X,B,X+1,X)}let T=null;if(this.thick=Math.max(this.thick??0,f),this.sink&&s[0].y<1e-6&&f>this.thick*.35){let C=0;for(let k of M[0])C=Math.max(C,Math.hypot(k.x-s[0].x,k.z-s[0].z));T={depth:this.sink(Math.hypot(s[0].x,s[0].z)+C),r:C}}if(this.parts.push({sink:T,mat:e,ax:t,radius:i,flare:r.flare??0,ground:r.ground,color:v,origin:this.origin,yaw:this.yaw,pl:this.cur,grp:this.grp,len:h,r0:i(.08),v0:c,v1:l.pos.length/3,i1:l.idx.length,i0:l.idx.length-(o-1)*a*6}),T){let C=l.pos.length/3;T.v0=C,T.i0=l.idx.length;for(let z=0;z<2;z++)for(let k=0;k<=a;k++){let B=c+k,X=this.place(s[0]),j=z?1.1:1;l.pos.push(X.x+(l.pos[B*3]-X.x)*j,l.pos[B*3+1]-z*T.depth,X.z+(l.pos[B*3+2]-X.z)*j),l.nor.push(l.nor[B*3],l.nor[B*3+1],l.nor[B*3+2]),l.uv.push(l.uv[B*2],l.uv[B*2+1]-z*T.depth*m),l.col.push(l.col[B*3],l.col[B*3+1],l.col[B*3+2])}for(let z=0;z<a;z++){let k=C+z,B=C+a+1+z;l.idx.push(B,B+1,k,B+1,k+1,k)}T.i1=l.idx.length}}place(e){return e.clone().applyAxisAngle(Re,this.yaw).add(this.origin)}put(e,t,i,r,s,o){if(!(s>0))return;(this.organs[e]??=[]).push({p:this.place(t),q:new ln().setFromAxisAngle(Re,this.yaw).multiply(Ba(i,r)),s,tint:o,r:this.rng.r(),pl:this.cur,grp:this.grp})}leaf(e,t,i,r,s=.7,o){let a=q(this.rng.n()*.35,s+.15,this.rng.n()*.35).addScaledVector(i,-.2).add(this.rng.dir().multiplyScalar(.35*(1.2-s)));this.put(e,t,i,a,r,o)}};function*gf(n,e){let t=[];for(let y in n)if(e[y])for(let S of n[y])t.push(S);if(t.length<40)return;let i=q(1e9,1e9,1e9),r=q(-1e9,-1e9,-1e9),s=t.map(y=>{let S=q(0,.5*y.s,0).applyQuaternion(y.q).add(y.p);return i.min(S),r.max(S),S}),o=r.clone().sub(i),a=Math.max(o.x,o.y,o.z)/26+1e-5,l=Math.ceil(o.x/a)+1,c=Math.ceil(o.y/a)+1,u=Math.ceil(o.z/a)+1,h=new Float32Array(l*c*u),f=y=>{let S=Math.floor((y.x-i.x)/a),b=Math.floor((y.y-i.y)/a),_=Math.floor((y.z-i.z)/a);return S<0||b<0||_<0||S>=l||b>=c||_>=u?-1:S+l*(b+c*_)};for(let y in n)if(e[y])for(let S of n[y]){let b=f(q(0,.5*S.s,0).applyQuaternion(S.q).add(S.p));b>=0&&(h[b]+=S.s*S.s*e[y]/(a*a))}let g=[[0,1,0],[.8,.6,0],[-.8,.6,0],[0,.6,.8],[0,.6,-.8],[.7,-.1,.7],[-.7,-.1,.7],[.7,-.1,-.7],[-.7,-.1,-.7]].map(y=>q(...y).normalize()),m=[1.4,1.1,1.1,1.1,1.1,.6,.6,.6,.6],x=new Map,d=y=>{let S=f(y);if(S>=0&&x.has(S))return x.get(S);let b=0,_=0;g.forEach((v,w)=>{let D=0;for(let T=1;T<14;T++){let C=f(y.clone().addScaledVector(v,a*T));if(C<0){if(T>6)break;continue}D+=h[C]}b+=m[w]*Math.exp(-D*.27),_+=m[w]});let M=$e(b/_);return S>=0&&x.set(S,M),M},p=0;for(let y in n)for(let S of n[y])++p%1500===0&&(yield),S.ao=$e(.24+.9*d(q(0,.5*S.s,0).applyQuaternion(S.q).add(S.p)));return d}var _v={round:n=>Math.sqrt(Math.max(0,1-Math.pow((n-.38)/.66,2))),cone:n=>Math.pow(1-n,.85)*.95+.05,column:n=>.5*Math.pow(Math.sin(Math.PI*$e(n*.86+.1)),.5),vase:n=>.55+.55*n-.35*n*n*n,umbrella:n=>.35+.75*Math.pow(n,.8),oval:n=>Math.pow(Math.sin(Math.PI*$e(n*.82+.14)),.7)};function*Qi(n,e,t,i=q()){let{rng:r}=n,s=t.growth,o=e.H*G(.22,1,Math.pow(s,.85))*t.size,a=Math.max(1,r.round((e.stems??1)*(s<.4?.7:1))),l=_v[e.env??"round"],c=t.detail,u=(e.spread??.4)*t.spread,h=.55+.45*s,f=t.droop,g=e.leaves*t.fullness*c*h,m=e.barkMat??"bark",x=e.twigMat??m,d=[];for(let b=0;b<a;b++){let _=b*ot+r.f(0,1),M=q(Math.cos(_),0,Math.sin(_)),v=o*(a>1?r.f(.75,1.05):1),w=Xe(Re,M,a>1?(e.stemLean??.45)*r.f(.5,1.2):(e.lean??.06)*r.n()),T=i.clone().addScaledVector(M,a>1?o*(e.stemGap??.02):0).clone();T.y-=o*.012;let C=qe(r,T,w,v*(e.trunkL??.92),{seg:e.seg??16,wander:e.wander??.2,up:e.up??.3,freq:.5}),z=o*(e.thick??.02)/Math.pow(a,.4)*G(.6,1,s),k=(e.clear??.25)*G(.5,1,s)*(a>1?.8:1),B=e.taper??.9,X=I=>z*Math.max(.05,Math.pow(1-I*(1-(e.tipR??.06)),B));n.tube(m,C,X,{sides:e.sides??22,flare:e.flare??.7,bump:e.bump??.06,reps:e.reps??2,ground:0});let j=Math.max(2,r.round((e.limbs??20)*G(.45,1,s)*(a>1?.5:1)*$e(.7+.3*t.branching,.4,1.6))),Y=r.f(0,6.3),ee=Math.round(e.whorl??0),Q=(e.branches??10)*t.branching*G(.7,1,s),R=(e.twigs??9)*G(.75,1,s),P=[];for(let I=0;I<j;I++){yield;let Z=ee?(Math.floor(I/ee)+r.n()*.08)/Math.max(1,Math.ceil(j/ee)-1):(I+r.f(.1,.9))/j;Z=$e(Z,0,.985);let L=G(k,.99,Z),O=Y+(ee?I%ee/ee*6.283+Math.floor(I/ee)*.6+r.n()*.15:I*ot+r.n()*.35),{p:W,d:ie}=C.at(L),te=At(ie,O),ue=Math.max(.02,o*u*l(Z)*(1+r.n()*(e.irreg??.16))),Pe=G(e.ang0??1.25,e.ang1??.6,Z)+r.n()*.1,xe=Math.min(X(L)*.72,ue*(e.slender??.022)+z*.02),$=qe(r,W,Xe(ie,te,Pe),ue,{seg:9,wander:e.wander1??.4,up:e.up1??.35,droop:(e.droop1??.15)*f}),H=pe=>xe*Math.max(.12,Math.pow(1-pe*.9,.85))*(1+.35*Math.exp(-pe*26));if(n.tube(m,$,H,{sides:Math.min(10,(e.sides??22)*.45),reps:1}),e.twigs===0){P.push([$,H,ue,Z]);continue}let ce=Math.max(2,r.round(Q*(.45+.55*l(Z))*$e(ue/(o*u),.35,1.2)));for(let pe=0;pe<ce;pe++){let be=G(e.bare1??.22,1,(pe+r.f(0,.8))/ce),Me=$.at(be),U=e.planar??.35,K=pe%2?1:-1,se=q().crossVectors(Me.d,Re).normalize().multiplyScalar(K),ye=At(Me.d,pe*ot+O).lerp(se,U).normalize(),ge=ue*(e.r2??.42)*(1-be*.45)*(1+r.n()*.2),we=qe(r,Me.p,Xe(Me.d,ye,be>.97?.1:(e.ang2??.85)+r.n()*.15),ge,{seg:6,wander:e.wander2??.5,up:e.up2??.2,droop:(e.droop2??.2)*f}),F=Math.min(H(be)*.75,ge*.02+z*.006),Te=Ie=>F*Math.max(.15,1-Ie*.85);n.tube(m,we,Te,{sides:5});let Ee=Math.max(2,r.round(R*(.6+.4*r.r()*2)));for(let Ie=0;Ie<Ee;Ie++){let fe=G(.18,1,(Ie+r.f(0,.9))/Ee),Ye=we.at(fe),Se=q().crossVectors(Ye.d,Re).normalize().multiplyScalar(Ie%2?1:-1),Fe=At(Ye.d,Ie*ot+pe).lerp(Se,U).normalize(),N=(e.twigL??.055)*o*r.f(.65,1.25)*(e.hang?1:$e(1.15-fe*.35)),A=qe(r,Ye.p,Xe(Ye.d,Fe,fe>.95?.15:(e.ang3??.8)+r.n()*.2),N,{seg:e.hang?7:3,wander:e.wander3??.4,up:e.up3??.15,droop:(e.droop3??.15)*f}),ne=Math.min(Te(fe)*.8,N*(e.twigR??.012)+o*2e-4);n.tube(x,A,Ae=>ne*(1-Ae*.6),{sides:3}),P.push([A,null,N,Z])}}}if(e.env==="cone"){let I=new en(Math.round(o*1e4)+b),Z=C.at(1),L=qe(I,Z.p,Z.d.clone().lerp(Re,.7).normalize(),o*.055,{seg:4,wander:.05});n.tube(x,L,O=>o*.0014*(1-O*.7),{sides:4}),n.tips=(n.tips||[]).concat({T:L,L:o*.055});for(let O=0;O<9;O++){let W=L.at(.1+.07*O),ie=qe(I,W.p,Xe(W.d,At(W.d,O*ot),.75),o*.022*(1.1-O*.09),{seg:3,wander:.1});n.tube(x,ie,te=>o*6e-4,{sides:3}),P.push([ie,null,o*.02,1])}}d.push(...P)}let p=g/Math.max(1,d.length),y=o*(e.leafS??.02)*t.leafSize*G(1.5,1,s)*Math.pow(1/c,.45),S=0;if(!n.bare)for(let[b,,_]of d){++S%60===0&&(yield);let M=r.round(p*r.f(.7,1.3)),v=r.n()*.06,w=r.f(0,6.3);if(e.leafMode==="tuft"){let D=b.at(1);for(let T=0;T<M;T++){let C=b.at(G(.55,1,T/M)),z=At(C.d,T*ot+w);n.leaf("leaf",C.p,Xe(C.d,z,G(1.1,.25,T/M)+r.n()*.15),y*r.f(.8,1.15),.2,1+v+r.n()*.07)}continue}for(let D=0;D<M;D++){if(r.r()<t.drop)continue;let T=G(e.leaf0??.1,1,(D+r.r()*.7)/M),C=b.at(T),z=D%2?1:-1,k=q().crossVectors(C.d,Re);k.lengthSq()<.01&&k.set(1,0,0);let B=At(C.d,(e.phyl??ot)*D+w).lerp(k.normalize().multiplyScalar(z),e.flat??.45).normalize(),X=Xe(C.d,B,(e.leafAng??.95)*(1-T*.35)+r.n()*.2);X.y-=(e.leafDroop??.35)*f*r.f(.4,1.3),X.normalize(),n.leaf("leaf",C.p,X,y*r.f(.68,1.18)*(1-.25*Math.max(0,T-.7)),e.face??.7,1+v+r.n()*.08)}}if(!n.bare)for(let{T:b,L:_}of n.tips||[]){let M=new en(Math.round(_*1e5));for(let v=0;v<16;v++){let w=v/15,D=b.at(w);n.leaf("leaf",D.p,Xe(D.d,At(D.d,v*ot),G(.75,.12,w)),Math.min(y,_*.5)*G(.95,.8,w),.3,1)}}if(n.tips=null,e.flowers&&t.bloom>0){let b=Math.round(e.flowers*t.bloom*h*c);for(let _=0;_<b;_++){let[M]=d[r.i(0,d.length-1)],v=M.at(r.f(.1,1)),w=At(v.d,r.f(0,6.3)).add(q(0,.45,0)).add(v.d.clone().multiplyScalar(.4)).normalize(),D=v.p.clone().addScaledVector(w,o*(e.flowerS??.01)*.3);for(let T of e.flowerParts??["flower"])n.put(T,D,w,r.dir(),o*(e.flowerS??.01)*r.f(.8,1.12),1+r.n()*.05)}}if(e.fruits&&t.fruit>0){let b=Math.round(e.fruits*t.fruit*h*(.7+.3*c)),_=o*(e.fruitS??.02)*t.fruitSize;bv(n,d.map(M=>M[0]),b,_,e,t)}return{H:o,tips:d}}function bv(n,e,t,i,r,s){let{rng:o}=n,a=[],l=0;for(;a.length<t&&l++<t*12&&e.length;){let c=e[o.i(0,e.length-1)].at(o.f(.25,1)),u=o.i(1,Math.max(1,Math.round(r.perSpur??1)));for(let h=0;h<u&&a.length<t;h++){let f=o.dir().setY(0).multiplyScalar(r.stalkSpread??.25),g=q(f.x,r.upright?.9:-.5,f.z).normalize(),m=i*(r.stalkL??.4)*o.f(.7,1.25),x=qe(o,c.p,g,m,{seg:4,wander:.12,droop:r.upright?0:.8}),d=x.at(1),p=r.upright?d.d.lerp(Re,.3):d.d.lerp(q(0,-1,0),.6).normalize(),y=i*o.f(.78,1.12),S=d.p.clone().addScaledVector(p,y*.5),b=y*(r.fruitR??.5);if(S.y-b<.02*i||a.some(M=>M.c.distanceTo(S)<(M.r+b)*.93))continue;a.push({c:S,r:b});let _=o.dir();n.tube(r.stalkMat??r.twigMat??"bark",x,()=>i*(r.stalkR??.022),{sides:5}),n.put("fruit",d.p.clone().addScaledVector(p,-y*(r.sink??0)),p,_,y,1+o.n()*.05),r.calyx&&n.put("calyx",d.p,p,_,y,1)}}}var mt=n=>q(Math.cos(n),0,Math.sin(n));function vf(n,e,t,i){e.frame&&e.frame(n,e.g,t,i);let{rng:r}=n,s=e.sprout==="blade",o=t.size,a=e.g.tillers?7:e.sprouts??1,l=(e.sproutH??(s?.11:.08))*o,c=0;for(let u=0;u<a;u++){let h=mt(u*ot),f=a>1?i.clone().addScaledVector(h,Math.sqrt(u/a)*(e.g.clump??.05)*o*1.1):i.clone(),g=r.f(.8,1.15),m=r.f(0,6.3);if(s){let p=a>1?2:3;for(let y=0;y<p;y++){let S=mt(m+y*Math.PI+r.n()*.3);n.put("leaf",f.clone().add(q(0,-.004*o,0)),Xe(Re,S,.12+.3*y/p+r.f(0,.12)),q(0,.5,0).addScaledVector(S,-1),l*1.5*g*(1-.15*y),1.1)}c=Math.max(c,l*1.5*g);continue}let x=qe(r,f,Xe(Re,h,.06),l*.62*g,{seg:6,wander:.15}),d=x.at(1);n.tube("stem",x,p=>l*.045*(1-p*.3),{sides:7});for(let p=0;p<2;p++){let y=mt(m+p*Math.PI);n.put("cotyledon",x.at(.86).p,Xe(Re,y,1.15),q(0,1,0).addScaledVector(y,-.3),l*.62*g,1.08)}for(let p=0;p<2;p++){let y=mt(m+Math.PI/2+p*Math.PI);n.put("leaf",d.p,Xe(Re,y,.55),q(0,.6,0).addScaledVector(y,-1),l*.72*g*(1-.2*p),1.12)}c=Math.max(c,l*1.2*g)}return{H:c,W:l}}var Mv={kind:"leaf",aspect:.62,w:.52,a:.5,b:.42,veins:3,pet:.1,petW:.05,rise:.3,nx:3,ny:4,px:256,c1:"#86b04a",c2:"#6a9638",vein:"#a9c878",bulge:.3,rough:.45,veinAmt:.3,evergreen:1,wear:0,bend:{droop:.35,fold:.12,cup:.12,wave:0}};function Pc({S:n,add:e,tree:t,LEAF:i,petal:r,STEM:s,herb:o,POST:a,stake:l,sepals:c,vine:u,rosette:h,blades:f,cereal:g,straw:m,whiteFlower:x}){let d=(R,P,I,Z,L)=>e(P,I,Z,{ground:"soil",size:1,farm:R,...L}),p=r({w:.5,a:.7,b:.7,aspect:.62,c1:"#f4b818",c2:"#ea9a0c",vein:"#c98a10",base:"#d9c83a",baseAmt:.35,veinAmt:.35,rings:[{n:5,len:.55,open:.62,cup:.5,droop:.8,r:.03}]});n.pumpkin.organs.flower=p,n.watermelon.organs.flower={...p,c1:"#f0d23a",c2:"#e2b520"};let y=(R,P,I,Z,L,O={})=>{let W=new en(R.seedOf??1),ie=I.size,te=[];for(let ue=0;ue<L*30&&te.length<L;ue++){let Pe=P.fruitS*ie*I.fruitSize*W.f(.72,1.18),xe=Pe*P.fruitR,$=W.f(0,6.3),H=G(O.near??.5,1,Math.sqrt(W.r()))*P.at*ie*I.spread+xe,ce=Z.clone().addScaledVector(mt($),H);if(te.some(Me=>Me.p.distanceTo(ce)<(Me.r+xe)*1.05))continue;te.push({p:ce,r:xe});let pe=Xe(mt(W.f(0,6.3)),Re,W.f(-.2,O.tip??.3)),be=ce.clone().addScaledVector(pe,-Pe*.5);be.y+=xe*G(.2,.75,W.r()*(O.up??1))+(O.hill??.018)*ie,R.put("fruit",be,pe,Re,Pe,1+W.n()*.05),R.rest(ce,xe*1.1)}},S=R=>r({w:.8,a:.7,b:.3,aspect:.95,nx:2,ny:2,c1:"#f4f0fa",c2:"#d9cdea",vein:"#c3b2de",base:"#e6c83a",baseAmt:.4,rings:[{n:5,len:.5,open:.8,cup:.2}],...R}),b=q(0,-1,0),_=q(1,0,0);d("Roots","potato","Potato","Vegetables",{mound:1.6,cover:.4,bodies:14,grow:function*(R,P,I,Z){let L=I.stage<4?0:Math.round((I.stage===4?3:7)*I.fruit);return L&&y(R,P,I,Z,L),yield*Qi(R,{...P,fruits:0},I,Z)},g:{...o,H:.52,stems:4,stemLean:.5,stemGap:.05,thick:.022,clear:.1,limbs:11,branches:3,twigs:2,spread:.4,env:"round",leaves:150,leafS:.25,leaf0:.2,fruitS:.15,fruitR:.36,at:.13,flowers:34,flowerS:.07},bark:{...s,c1:"#6f8f42",c2:"#54752f",c3:"#7a5a5a"},organs:{leaf:i({type:"pinnate",aspect:.9,pairs:3,leaflet:.4,tip:.44,pf:.4,lo:.4,ang:1.15,w:.68,a:.5,b:.5,veins:6,rise:.24,pet:.1,nx:4,ny:6,c1:"#56803a",c2:"#3b6227",vein:"#8fae62",y:"#cbb040",r:"#94733a",bulge:1,rough:.62,depth:.016},{droop:1,wave:.06,fold:.2}),flower:S({}),fruit:{kind:"fruit",skin:"tuber",c1:"#c79a5c",c2:"#a87c42",c3:"#6b4a26",rough:.85,rad:.37,pow:.8,lump:.11,squash:.85,ripeFix:1,low:{u:7,v:5},u:28,v:20,depth:.03}}}),d("Roots","sweetpotato","Sweet potato","Vegetables",{ps:"strip",cover:.5,leaves:60,bodies:12,grow:(R,P,I,Z)=>{let L=I.stage<4?0:Math.round((I.stage===4?2:5)*I.fruit);return L&&y(R,{...P,fruitS:.27,fruitR:.27},I,Z,L,{near:.8,tip:.15}),u(R,{...P,fruits:0},I,Z)},g:{runners:7,reach:.62,leaves:120,leafH:.13,leafS:.14,r:.006,fruits:0,at:.3,flowers:9,flowerS:.075},stem:{...s,c1:"#8a5a62",c2:"#6f7a3c",c3:"#7a3f52"},organs:{leaf:i({aspect:.98,w:.9,a:.3,b:.72,veins:5,v0:0,rise:.34,pet:.1,petW:.03,nx:4,ny:5,c1:"#4c8038",c2:"#336024",vein:"#9a6a7a",veinAmt:.5,bulge:.6,rough:.45,y:"#cdb03c",r:"#7d3a3a"},{cup:.15,droop:.6,fold:.15}),flower:S({w:.95,c1:"#f0e2f4",c2:"#d6b4e2",vein:"#b88acb",base:"#7a2f7e",baseAmt:.6,rings:[{n:5,len:.5,open:.5,cup:.5,droop:.6}]}),fruit:{kind:"fruit",skin:"root",ribs:95,c1:"#a8604c",c2:"#8a4a3c",c3:"#8a5a3a",rough:.8,rad:.27,pow:.85,taper:.25,taperP:2,nip:.1,lump:.1,bend:.5,ripeFix:1,low:{u:6,v:6},u:28,v:24}}}),d("Roots","radish","Radish","Vegetables",{ps:"strip",cover:.25,grow:h,g:{leaves:10,leafS:.17,petiole:.055,petR:.0034,in:.08,outA:.72,crown:.012,lift:.001,root:.125,rootUp:.5,late:1,rise:.93,foot:.4},stem:{...s,c1:"#b8506a",c2:"#8fae52",c3:"#d06a80",rough:.4},organs:{leaf:i({aspect:.56,w:.46,a:1.15,b:.42,lobe:.42,lobes:3.4,wob:.07,veins:7,rise:.2,pet:.06,petW:.03,ribW:2.4,nx:4,ny:8,c1:"#6d9a3c",c2:"#4e7a2a",vein:"#b4cc84",bulge:1,rough:.62,depth:.016,wear:1.2},{wave:.07,droop:.7}),fruit:{kind:"fruit",skin:"root",ribs:60,c1:"#cc1f3c",c2:"#f3e9e2",c3:"#d8405a",rough:.3,coat:.4,rad:.4,pow:.9,taper:.55,taperP:2.4,nip:.16,ripeFix:1,low:{u:8,v:6}}}}),d("Roots","turnip","Turnip","Vegetables",{ps:"strip",cover:.3,grow:h,g:{leaves:11,leafS:.27,petiole:.08,petR:.0052,in:.06,outA:.55,crown:.018,lift:.001,root:.15,rootUp:.58,late:1,rise:.95,foot:.5},stem:{...s,c1:"#a9c068",c2:"#86a54a",c3:"#a9739a",rough:.45},organs:{leaf:i({aspect:.56,w:.47,a:.95,b:.5,lobe:.38,lobes:4.4,teeth:14,serr:.02,wob:.08,veins:8,rise:.2,pet:.05,petW:.034,ribW:2.8,veinW:.013,nx:5,ny:9,c1:"#5f9040",c2:"#44702c",vein:"#c0d498",veinAmt:.7,bulge:1,rough:.6,depth:.016},{wave:.08,droop:.85}),fruit:{kind:"fruit",skin:"root",ribs:40,c1:"#8f3a80",c2:"#efe7d6",c3:"#a8a05a",rough:.4,coat:.2,rad:.53,pow:.8,flat:.9,taper:.3,taperP:3,dimple:.05,nip:.1,ripeFix:1,low:{u:9,v:6}}}}),d("Roots","parsnip","Parsnip","Vegetables",{ps:"strip",cover:.25,grow:h,g:{leaves:11,leafS:.27,petiole:.2,petR:.0052,in:.05,outA:.5,crown:.02,lift:.001,root:.32,rootUp:.27,late:1,rise:.86,foot:.17},stem:{...s,c1:"#a4ba5c",c2:"#7f9c40"},organs:{leaf:i({type:"pinnate",aspect:.85,pairs:3,leaflet:.4,tip:.42,pf:.45,lo:.55,ang:1,alt:.02,w:.62,a:.6,b:.5,teeth:9,serr:.05,veins:6,pet:.04,petW:.02,nx:4,ny:7,c1:"#6a9440",c2:"#4b7529",vein:"#b2c67e",rough:.5,bulge:.7},{droop:1,fold:.2}),fruit:{kind:"fruit",skin:"root",ribs:95,c1:"#eadab0",c2:"#d9c493",c3:"#b9a468",rough:.7,rad:.175,pow:.42,taper:.94,taperP:.95,dimple:.06,lump:.03,ripeFix:1,low:{u:8,v:6},u:24,v:26}}}),d("Roots","kohlrabi","Kohlrabi","Vegetables",{ps:"strip",solids:14,cover:.3,grow:(R,P,I,Z)=>{let{rng:L}=R,O=I.growth,W=I.size,ie=P.root*W*G(.2,1,O)*I.fruitSize,te=ie*.62,ue=Math.round(P.leaves*I.fullness*G(.5,1,O));R.foot||=ie*.3,R.put("fruit",Z.clone().add(q(0,te+ie*.48,0)),b,_,ie,1),R.tube("stem",qe(L,Z.clone().add(q(0,-.02*W,0)),Re,te*.5+.02*W,{seg:3,wander:0}),()=>ie*.16,{sides:9});for(let Pe=0;Pe<ue;Pe++){let xe=Pe/ue,$=mt(Pe*ot),H=G(-.1,1.15,xe),ce=Z.clone().add(q(0,te+Math.sin(H)*ie*.4,0)).addScaledVector($,Math.cos(H)*ie*.44),pe=Xe(Re,$,G(.95,.15,xe)*G(1,I.spread,.5)),be=qe(L,ce,pe,P.petiole*W*G(.45,1,O)*G(1.1,.8,xe),{seg:7,wander:.1,up:.4}),Me=be.at(1);R.tube("stem",be,U=>.0052*W*(1-U*.4),{sides:6}),R.put("leaf",Me.p,Me.d.clone().lerp($,.3).normalize(),Re.clone().addScaledVector($,-.3),P.leafS*W*I.leafSize*G(.5,1,O)*G(1.05,.7,xe),1+L.n()*.06)}return{H:ie+P.petiole+P.leafS}},g:{leaves:13,leafS:.19,petiole:.17,root:.19},stem:{...s,c1:"#a9c987",c2:"#8db06a",c3:"#a9c987",rough:.45},organs:{leaf:i({aspect:.72,w:.62,a:.55,b:.5,teeth:9,serr:.035,wob:.05,veins:6,rise:.24,pet:.06,petW:.03,ribW:3,nx:5,ny:7,c1:"#5f8f63",c2:"#467048",vein:"#c3d8b4",veinAmt:.7,bloom:.25,bulge:.7,rough:.5},{droop:.8,cup:.2,wave:.05}),fruit:{kind:"fruit",skin:"skin",c1:"#a8cf80",c2:"#c2dda0",c3:"#a8cf80",rough:.4,coat:.1,bloom:.2,rad:.52,pow:.88,flat:.95,ripeFix:1,low:{u:9,v:6}}}});let M=(R,P)=>i({aspect:.13,cols:4,rows:1,w:.1,a:.12,b:.55,parallel:9,pet:0,ribW:2.2,veinW:.005,nx:2,ny:14,c1:"#6f9a72",c2:"#517a56",vein:"#a9c4a2",y:"#cdb45a",r:"#b0925a",bloom:.3,rough:.5,ret:8,trans:.7,...R},{droop:1.5,wave:.01,fold:.7,twist:.3,...P});d("Roots","onion","Onion","Vegetables",{sproutH:.075,cover:.1,ps:"strip",solids:11,paint:{stem:"leafHex"},grow:(R,P,I,Z)=>{let{rng:L}=R,O=I.growth,W=I.size,ie=P.root*W*G(.22,1,O*O)*I.fruitSize,te=Math.round(P.leaves*$e(I.fullness,.4,1.5)*G(.4,1,O)),ue=ie*[0,.2,.3,.5,.66][I.stage-1];R.foot||=ie*.38,R.rise||=ue*.8,R.put("fruit",Z.clone().add(q(0,ue,0)),b,_,ie,1);let Pe=0;for(let xe=0;xe<te;xe++){let $=(xe+.5)/te,H=mt(xe*2.75+L.n()*.3),ce=P.leafL*W*I.leafSize*G(.4,1,O)*L.f(.75,1.1),pe=P.tube*W*G(.5,1,O)*L.f(.85,1.1),be=L.r()<.3&&I.stage>3,Me=qe(L,Z.clone().add(q(0,ue-ie*.06,0)).addScaledVector(H,ie*.05),Xe(Re,H,G(.03,.42,$)*I.spread),ce,{seg:14,wander:.12,droop:be?1.7*I.droop:.3*I.droop});R.tube("stem",Me,U=>pe*(.62+.55*Math.sin(Math.PI*Math.min(1,U*1.15+.08)))*(1-.93*Math.pow(U,5)),{sides:9,vstretch:4,color:[1,1,1]}),Pe=Math.max(Pe,ce)}return{H:Pe+ue,W:.1}},g:{leaves:9,leafL:.4,tube:.0085,root:.19},stem:{...s,c1:"#7faa62",c2:"#5f8c4a",c3:"#a9c07a",depth:.006,rough:.45},organs:{leaf:M({c1:"#7faa62",c2:"#5f8c4a",bloom:.1},{droop:.5}),fruit:{kind:"fruit",skin:"bulb",ribs:15,c1:"#b9803f",c2:"#7d4a20",c3:"#d8c48c",rough:.4,coat:.1,rad:.4,pow:.95,pear:.5,nip:.3,ripeFix:1,low:{u:9,v:8},u:32,v:24}}});let v=(R,P,I,Z,L)=>{let{rng:O}=R,W=I.growth,ie=I.size,te=Math.round(P.leaves*$e(I.fullness,.5,1.6)*G(.45,1,W)),ue=O.f(-.5,.5)+.3,Pe=0;for(let xe=0;xe<te;xe++){let $=(xe+.5)/te,H=mt(ue+xe*Math.PI+O.n()*(P.twist??.14)),ce=Z.clone().add(q(0,L*G(P.low??.8,1,$),0)).addScaledVector(H,(P.r??.01)*ie*(1-$)),pe=G(P.outA,P.in??.08,$)*G(1,I.spread,.7),be=P.leafS*ie*I.leafSize*G(.4,1,W)*G(.82,1.05,Math.sin(Math.PI*$))*O.f(.92,1.08);R.put("leaf",ce,Xe(Re,H,pe),q(0,.4,0).addScaledVector(H,-1),be,1+O.n()*.05),Pe=Math.max(Pe,L+be)}return{H:Pe,W:P.leafS*.4*ie}};d("Roots","garlic","Garlic","Vegetables",{cover:.1,ps:"strip",grow:(R,P,I,Z)=>{let L=I.size,O=I.growth,W=P.root*L*G(.25,1,O*O)*I.fruitSize,ie=W*[0,.2,.3,.48,.62][I.stage-1];R.foot||=W*.45,R.rise||=ie*.8,R.put("fruit",Z.clone().add(q(0,ie,0)),b,_,W,1);let te=qe(R.rng,Z.clone().add(q(0,ie-W*.12,0)),Re,P.neck*L*G(.4,1,O),{seg:5,wander:.05});return R.tube("stem",te,ue=>W*.15*(1-ue*.35),{sides:8,vstretch:3}),v(R,P,I,Z,ie+P.neck*L*G(.4,1,O))},g:{leaves:8,leafS:.36,outA:.72,in:.06,low:.55,r:.006,root:.15,neck:.1},stem:{...s,c1:"#d6dcae",c2:"#a9bf7a",c3:"#c9a9b4",depth:.008},organs:{leaf:M({c1:"#7fa35e",c2:"#5f8444",bloom:.15},{droop:1.2}),fruit:{kind:"fruit",skin:"bulb",ribs:13,c1:"#f1ece2",c2:"#dcc6d2",c3:"#e2ddc4",rough:.55,rad:.52,pow:.9,lobes:8,lobe:.12,lobeP:1.4,nip:.3,taper:.1,ripeFix:1,low:{u:10,v:6},u:40,v:22}}}),d("Roots","leek","Leek","Vegetables",{cover:.15,ps:"strip",grow:(R,P,I,Z)=>{let L=I.size,O=I.growth,W=P.root*L*G(.3,1,O),ie=I.fruitSize*G(.45,1,O),te=W*.78;R.foot||=W*.1*ie;let ue=qe(R.rng,Z.clone().add(q(0,-W*.15,0)),Re,W*.95,{seg:8,wander:.03});return R.tube("stem",ue,Pe=>P.shaft*L*ie*(1+.25*Math.exp(-Pe*9)+.22*Kt(.6,1,Pe)),{sides:14,vstretch:6}),v(R,{...P,r:P.shaft*.7},I,Z,te)},g:{leaves:11,leafS:.5,outA:.8,in:.05,low:.72,root:.36,shaft:.026,twist:.1},stem:{...s,c1:"#f0f0dc",c2:"#d8e2b8",c3:"#f4f2e6",depth:.006,scale:9,rough:.35},organs:{leaf:M({aspect:.15,w:.125,c1:"#5f8f78",c2:"#43705a",vein:"#a9c9b4",bloom:.45,base:"#cfe0b0",baseAmt:.55},{droop:1.25,fold:.9})}}),d("Roots","peanut","Peanut","Crops",{mound:1.2,cover:.4,spacing:.4,bodies:14,grow:function*(R,P,I,Z){let L=I.stage<4?0:Math.round((I.stage===4?4:11)*I.fruit);return L&&y(R,P,I,Z,L,{near:.45,up:.9,tip:.5,hill:.044}),yield*Qi(R,{...P,fruits:0},I,Z)},g:{...o,H:.34,stems:5,stemLean:.75,stemGap:.05,thick:.024,clear:.12,limbs:9,branches:3,twigs:2,spread:.5,env:"round",leaves:170,leafS:.28,fruitS:.095,fruitR:.23,at:.25,flowers:40,flowerS:.075},bark:{...s,c1:"#8a9a4a",c2:"#6c7d36",c3:"#8a5a45"},organs:{leaf:i({type:"pinnate",aspect:.95,pairs:2,leaflet:.46,noTip:1,pf:.1,lo:.5,ang:1,close:.5,alt:0,w:.62,a:.6,b:.4,veins:6,pet:.22,nx:3,ny:5,c1:"#6d9a3e",c2:"#4e7a2a",vein:"#a9c474",rough:.45},{fold:.25}),flower:S({w:.9,c1:"#f6b81c",c2:"#ee960e",vein:"#c96a10",base:"#d9701a",rings:[{n:3,len:.5,open:.6,cup:.6}]}),fruit:{kind:"fruit",skin:"net",ribs:9,c1:"#d9b578",c2:"#b8905a",c3:"#a87f4a",rough:.9,rad:.235,pow:.55,waist:.24,lump:.05,bend:.3,ripeFix:1,low:{u:6,v:7},u:24,v:26,depth:.05}}});let w=R=>{let P=R.length-1,I=R.map((L,O)=>R[Math.min(P,O+1)].clone().sub(R[Math.max(0,O-1)]).normalize()),Z=0;for(let L=1;L<=P;L++)Z+=R[L].distanceTo(R[L-1]);return{pts:R,dirs:I,len:Z,at(L){let O=$e(L)*P,W=Math.min(P-1,Math.floor(O)),ie=O-W;return{p:R[W].clone().lerp(R[W+1],ie),d:I[W].clone().lerp(I[W+1],ie).normalize()}}}},D=(R,P,I,Z,L)=>R.tube("post",qe(R.rng,P,I.clone().sub(P),P.distanceTo(I),{seg:5,wander:.015}),()=>Z,{sides:8,bump:.05,...L}),T=(R,P,I,Z)=>{if(Z.length>3){for(let H of Z)R.feet.push(R.place(H[0].clone().setY(0)));R.foot||=.014*I.size}let{rng:L}=R,O=I.growth,W=I.size,ie=$e(G(-.05,1,O),.12,1),te=[],ue=P.turns??0;for(let[H,ce]of Z){let pe=[],Me=H.distanceTo(ce),U=L.f(0,6.3),K=ce.clone().sub(H).normalize(),se=At(K,0),ye=q().crossVectors(K,se),ge=(P.off??.012)*W;for(let F=0;F<=22;F++){let Te=F/22*ie,Ee=H.clone().lerp(ce,Te),Ie=U+Te*ue*6.283+L.n()*.15;Ee.addScaledVector(se,Math.cos(Ie)*ge*Math.min(1,F/2)).addScaledVector(ye,Math.sin(Ie)*ge*Math.min(1,F/2)),pe.push(Ee)}let we=w(pe);if(R.tube("stem",we,F=>P.r*W*(1-.55*F)*G(.6,1,O),{sides:6}),te.push(we),P.side)for(let F=0;F<P.side*I.branching;F++){let Te=we.at(L.f(.2,.95)),Ee=mt(L.f(0,6.3));Ee.z*=P.flat??1;let Ie=qe(L,Te.p,q(Ee.x,.35,Ee.z),P.sideL*W*L.f(.6,1.1)*G(.5,1,O),{seg:7,wander:.4,droop:.7*I.droop});R.tube("stem",Ie,fe=>P.r*.6*W*(1-fe*.6),{sides:4}),te.push(Ie)}}let Pe=Math.round(P.leaves*I.fullness*G(.12,1,O));for(let H=0;H<Pe;H++){if(L.r()<I.drop)continue;let ce=te[H%te.length],pe=ce.at(G(.03,1,L.r())),be=mt(L.f(0,6.3));be.z=be.z*(P.flat??1)+L.sign()*(1-(P.flat??1))*.8;let Me=qe(L,pe.p,q(be.x,.35,be.z),P.stalk*W*L.f(.6,1.2),{seg:3,wander:.1}),U=Me.at(1);R.tube("stem",Me,()=>P.r*.4*W,{sides:3}),R.put("leaf",U.p,q(be.x,-.45*I.droop,be.z),q(be.x*.7,.75,be.z*.7),P.leafS*W*I.leafSize*L.f(.6,1.12)*G(.7,1,O),1+L.n()*.08)}if(I.bloom>0&&P.flowers)for(let H=0,ce=Math.round(P.flowers*I.bloom);H<ce;H++){let pe=te[H%te.length].at(L.f(.2,1)),be=mt(L.f(0,6.3)),Me=qe(L,pe.p,q(be.x,.7,be.z),P.stalk*W*1.4,{seg:3,wander:.1}),U=Me.at(1);R.tube("stem",Me,()=>P.r*.35*W,{sides:3});for(let K=0;K<(P.perStalk??1);K++)R.put("flower",Me.at(1-K*.22).p,be.clone().add(q(0,.4,0)),Re,P.flowerS*W*L.f(.8,1.1),1)}let xe=Math.round(P.fruits*I.fruit*(I.stage<5?.7:1)),$=[];for(let H=0;H<xe*12&&$.length<xe;H++){let ce=te[H%te.length].at(L.f(P.f0??.3,.95)),pe=mt(L.f(0,6.3));pe.z=pe.z*(P.flat??1)+L.sign()*(1-(P.flat??1));let be=P.fruitS*W*I.fruitSize*L.f(.75,1.12),Me=ce.p.clone().addScaledVector(pe,(P.outF??.05)*W+be*P.fruitR).add(q(0,-.01*W,0));Me.y-be<.02*W||$.some(U=>Math.hypot(U.x-Me.x,U.z-Me.z)<be*P.fruitR*2&&Math.abs(U.y-Me.y)<be)||($.push(Me),R.tube("stem",qe(L,ce.p,Me.clone().sub(ce.p),Me.distanceTo(ce.p),{seg:3,wander:.1}),()=>P.r*.55*W,{sides:4}),R.put("fruit",Me,q(pe.x*.12,-1,pe.z*.12),pe,be,1+L.n()*.05))}return te},C=R=>({kind:"fruit",skin:"skin",c1:"#7fae42",c2:"#639433",c3:"#7fae42",rough:.4,rad:.1,pow:.5,squash:.5,lump:.05,bend:.25,nip:.03,ripeFix:1,low:{u:4,v:4},u:14,v:18,...R}),z=(R,P,I,Z,L,O,W=0)=>{for(let ie=1;ie<=O;ie++){let te=I*ie/O*.97;R.tube("post",qe(R.rng,q(-P,te,-W*te/I).multiplyScalar(Z),q(1,0,0),2*P*Z,{seg:2,wander:0}),()=>.0036*Z,{sides:3,color:[.95,.95,.9]})}for(let ie=0;ie<=L;ie++){let te=G(-P,P,ie/L);R.tube("post",qe(R.rng,q(te,0,0).multiplyScalar(Z),q(0,I,-W),Math.hypot(I,W)*Z,{seg:2,wander:0}),()=>.0034*Z,{sides:3,color:[.95,.95,.9]})}},k=(R,P,I)=>{let Z=I.size;for(let L of[-1,1])D(R,q(L*.5,-.08,0).multiplyScalar(Z),q(L*.5,P.H*1.04,0).multiplyScalar(Z),.02*Z);z(R,.5,P.H,Z,4,4)};d("Vegetables","pea","Pea","Vegetables",{cover:.3,post:a,solids:18,clumps:16,bodies:26,frame:k,grow:(R,P,I)=>{let Z=I.size;k(R,P,I);let L=[];for(let O=0;O<7;O++){let W=G(-.43,.43,(O+R.rng.f(.2,.8))/7);L.push([q(W,0,R.rng.n()*.02).multiplyScalar(Z),q(W+R.rng.n()*.06,P.H*R.rng.f(.86,1.05),0).multiplyScalar(Z)])}return T(R,P,I,L),{H:P.H*Z,W:.5*Z}},g:{H:1.15,r:.0042,leaves:270,leafS:.13,stalk:.03,side:3,sideL:.15,flat:.55,flowers:34,flowerS:.055,fruits:24,fruitS:.135,fruitR:.13,outF:.085,f0:.15},stem:{...s,c1:"#8fb35c",c2:"#6f9a48"},organs:{leaf:i({type:"pinnate",aspect:.85,pairs:2,leaflet:.46,tip:.3,pf:.2,lo:.5,ang:1,alt:0,w:.7,a:.55,b:.5,veins:5,pet:.06,nx:3,ny:4,c1:"#7aa65c",c2:"#5b8a45",vein:"#b2cf96",bloom:.22,rough:.5},{fold:.2}),flower:r({w:.95,a:.5,b:.25,aspect:1,nx:2,ny:2,c1:"#fbf8f4",c2:"#ecdff0",vein:"#d8c4e0",base:"#d9e0b0",baseAmt:.3,rings:[{n:2,len:.6,open:.75,cup:.3},{n:3,len:.45,open:.25,cup:.6}]}),fruit:C({rad:.13,c1:"#9fce54",c2:"#83b63e",c3:"#9fce54"})}});let B=(R,P,I)=>{let Z=I.size,L=[];for(let O=0;O<4;O++){let W=O*1.571+.5,ie=mt(W).multiplyScalar(.34*Z),te=q(0,P.H*.92*Z,0).addScaledVector(mt(W),-.02*Z),ue=ie.clone().lerp(te,1.1);D(R,ie.clone().setY(-.08*Z),ue,.013*Z),L.push([ie,te])}return L};d("Vegetables","bean","Runner bean","Vegetables",{cover:.35,post:{...a,c1:"#b5995f",c2:"#8a6f3f"},solids:8,clumps:18,bodies:22,frame:B,grow:(R,P,I)=>{let Z=B(R,P,I);return T(R,P,I,Z),{H:P.H*I.size,W:.4*I.size}},g:{H:1.95,r:.0055,off:.022,turns:4,leaves:300,leafS:.19,stalk:.07,side:2,sideL:.2,flowers:40,flowerS:.055,perStalk:3,fruits:22,fruitS:.32,fruitR:.055,outF:.13,f0:.2},stem:{...s,c1:"#7f9f4c",c2:"#5f8238"},organs:{leaf:i({type:"pinnate",aspect:1.25,pairs:1,tip:.62,leaflet:.6,petW:.02,pf:.01,ang:1.25,close:0,lo:.5,alt:0,sp:.8,w:.74,a:.42,b:.7,veins:5,rise:.28,pet:.12,nx:4,ny:5,c1:"#5a8c3a",c2:"#3f6d28",vein:"#9dbb6c",bulge:.7,rough:.55,y:"#d2b43c"},{droop:.9,fold:.15}),flower:r({w:.95,a:.5,b:.25,aspect:1,nx:2,ny:2,c1:"#e8342a",c2:"#c81f1c",vein:"#a01414",base:"#f0a080",baseAmt:.2,rings:[{n:2,len:.6,open:.75,cup:.3},{n:3,len:.45,open:.25,cup:.6}]}),fruit:C({rad:.06,squash:.6,bend:.4,c1:"#93c24a",c2:"#76a636",c3:"#93c24a",low:{u:4,v:5}})}});let X=(R,P,I)=>{let Z=I.size,L=.42;for(let O of[-1,1])D(R,q(O*.46,-.08,.02).multiplyScalar(Z),q(O*.46,P.H,-L).multiplyScalar(Z),.019*Z),D(R,q(O*.46,-.08,-L-.3).multiplyScalar(Z),q(O*.46,P.H*1.01,-L).multiplyScalar(Z),.016*Z);return D(R,q(-.5,P.H,-L).multiplyScalar(Z),q(.5,P.H,-L).multiplyScalar(Z),.016*Z),z(R,.46,P.H,Z,4,4,L),L};d("Vegetables","cucumber","Cucumber","Vegetables",{cover:.35,post:a,frame:X,solids:20,clumps:14,grow:(R,P,I)=>{let Z=I.size,L=X(R,P,I),O=[];for(let W=0;W<4;W++){let ie=G(-.38,.38,(W+R.rng.f(.3,.7))/4);O.push([q(ie,0,.02).multiplyScalar(Z),q(ie+R.rng.n()*.08,P.H,-L+.02).multiplyScalar(Z)])}return T(R,P,I,O),{H:P.H*Z,W:.55*Z}},g:{H:1.2,r:.0062,leaves:96,leafS:.21,stalk:.06,side:2,sideL:.2,flat:.6,flowers:18,flowerS:.08,fruits:9,fruitS:.29,fruitR:.13,outF:.1,f0:.3},stem:{...s,c1:"#8aa850",c2:"#6b8d3c"},organs:{leaf:i({type:"palmate",aspect:1.15,n:5,fan:1.9,fall:.3,web:.84,w:.66,a:.7,b:.6,teeth:9,serr:.03,veins:6,rise:.22,pet:.06,nx:4,ny:5,c1:"#5f8f3a",c2:"#437028",vein:"#a5c078",bulge:.9,rough:.72,y:"#d0b442",depth:.014},{cup:.2,wave:.06,droop:.6}),flower:{...p,c1:"#f5cc2a",c2:"#e8ad12",rings:[{n:5,len:.52,open:.78,cup:.3,r:.02}]},fruit:{kind:"fruit",skin:"net",ribs:7,c1:"#4a8034",c2:"#2f6626",c3:"#6f9f4a",rough:.4,coat:.2,rad:.13,pow:.42,bend:.22,lobes:7,lobe:.05,lump:.05,nip:.02,ripeFix:1,low:{u:6,v:5},u:20,v:24}}});let j=R=>i({aspect:.72,w:.6,a:.75,b:.42,wob:.07,veins:7,rise:.24,pet:.1,petW:.045,ribW:3.4,veinW:.013,nx:5,ny:8,c1:"#5f8d72",c2:"#456f56",vein:"#c5d9bf",veinAmt:.7,bloom:.35,bulge:.7,rough:.5,depth:.016,wear:1.2,...R},{cup:.3,droop:.9,wave:.07});d("Vegetables","zucchini","Zucchini","Vegetables",{ps:"strip",cover:.4,grow:(R,P,I,Z)=>{let{rng:L}=R,O=I.size,W=I.growth,ie=h(R,P,I,Z),te=Math.round(P.fruits*I.fruit);R.foot||=.05*O*G(.4,1,W);for(let Pe=0;Pe<te;Pe++){let xe=Pe*2.2+.6+L.n()*.2,$=mt(xe),H=P.fruitS*O*I.fruitSize*L.f(.8,1.12),ce=Z.clone().addScaledVector($,.05*O).setY(H*.16),pe=$.clone().add(q(0,-.04,0)).normalize();R.put("fruit",ce,pe,Re,H,1),R.rest(ce.clone().addScaledVector(pe,H*.55).setY(0),H*.16),(I.stage===4||Pe%2)&&R.put("flower",ce.clone().addScaledVector(pe,H*.97),pe.clone().add(q(0,.3,0)),Re,.11*O,1)}let ue=Math.round(7*I.bloom);for(let Pe=0;Pe<ue;Pe++){let xe=mt(Pe*ot+1),$=qe(L,Z.clone().addScaledVector(xe,.04*O),Xe(Re,xe,.5),.2*O,{seg:5,wander:.1}),H=$.at(1);R.tube("stem",$,()=>.005*O,{sides:5}),R.put("flower",H.p,H.d,xe,.14*O,1)}return ie},g:{leaves:13,leafS:.36,petiole:.34,petR:.011,in:.15,outA:1,crown:.05,inS:.5,fruits:5,fruitS:.32},stem:{...s,c1:"#8fb05c",c2:"#6c9042",c3:"#b9cc88",depth:.05},organs:{leaf:i({type:"palmate",aspect:1.2,n:5,fan:1.95,fall:.22,web:.62,w:.56,a:.75,b:.55,teeth:11,serr:.035,veins:6,rise:.24,pet:.05,nx:6,ny:7,c1:"#5a8a44",c2:"#3e6b30",vein:"#c0d0a8",veinAmt:.6,bulge:.9,rough:.7,mottle:1,y:"#cdb040"},{cup:.3,wave:.06,droop:.6}),flower:p,fruit:{kind:"fruit",skin:"net",ribs:6,c1:"#3f7030",c2:"#2c5a24",c3:"#6f9a4a",rough:.35,coat:.3,rad:.115,pow:.42,pear:.22,lobes:6,lobe:.05,lump:.02,ripeFix:1,low:{u:6,v:5},u:24,v:22}}});let Y=(R,P,I,Z,L,O,W,ie={})=>{let{rng:te}=R;for(let ue=0;ue<O;ue++){let Pe=ue/Math.max(1,O-1),xe=ue?G(.62,ie.wide??1.25,ue>(O-1)*.4?1:0)+te.n()*.06:0,$=ue*ot,H=Xe(Re,mt($),xe),ce=q(0,Z,0).addScaledVector(H,L*(ie.push??.62)),pe=W*(ue?te.f(.8,1.02):1.12);R.put("fruit",ce.clone().addScaledVector(H,pe*.5),H.clone().negate(),At(H,1),pe,1+te.n()*.06),ie.stems&&R.tube("stem",qe(te,q(0,Z-L*.55,0),ce.clone().sub(q(0,Z-L*.55,0)),ce.distanceTo(q(0,Z-L*.55,0)),{seg:3,wander:.05}),()=>pe*.2,{sides:6,color:[1.1,1.15,1]})}};d("Vegetables","broccoli","Broccoli","Vegetables",{ps:"strip",bodies:20,solids:10,cover:.35,grow:(R,P,I,Z)=>{let L=I.size,O=I.growth,W=P.stalkH*L*G(.25,1,O),ie=qe(R.rng,Z.clone().add(q(0,-.02*L,0)),Re,W,{seg:5,wander:.04});R.tube("stem",ie,ue=>.021*L*G(.4,1,O)*(1+.2*ue),{sides:10});let te=h(R,P,I,Z.clone().add(q(0,W*.55,0)));if(I.fruit>.02){let ue=P.head*L*I.fruitSize*$e(I.fruit,.6,1.25);Y(R,P,I,W+ue*.72,ue,10,ue*.98,{stems:1})}return{H:Math.max(te.H,W+P.head*L*2),W:te.W}},g:{leaves:13,leafS:.36,in:.5,outA:1.12,inS:.6,crown:.035,openP:.7,stalkH:.2,head:.115},stem:{...s,c1:"#a4c078",c2:"#86a65c",c3:"#b9cf94",rough:.5},organs:{leaf:j({}),fruit:{kind:"fruit",skin:"curd",ribs:13,c1:"#4f8f3a",c2:"#234f24",c3:"#4f8f3a",rough:.8,rad:.55,pow:.8,flat:.85,lump:.1,ripeFix:1,low:{u:6,v:4},u:26,v:18,depth:.09}}}),d("Vegetables","cauliflower","Cauliflower","Vegetables",{ps:"strip",bodies:20,cover:.3,grow:(R,P,I,Z)=>{let L=I.size,O=I.growth,W=h(R,P,I,Z);if(R.foot||=.05*L*G(.4,1,O),I.fruit>.02){let ie=P.head*L*I.fruitSize*$e(I.fruit,.6,1.25);Y(R,P,I,ie*.95,ie,12,ie*1,{wide:1.2})}return W},g:{leaves:16,leafS:.36,in:.5,outA:.86,inS:.72,crown:.1,openP:.9,head:.135},organs:{leaf:j({w:.56,c1:"#7ba862",c2:"#5a8a48",vein:"#dfe8c8",bloom:.2,base:"#dbe6b8",baseAmt:.4}),fruit:{kind:"fruit",skin:"curd",bloom:.03,ribs:9,c1:"#fffdf2",c2:"#f6ecca",c3:"#f6f0da",rough:.75,rad:.56,pow:.85,flat:.9,lump:.1,ripeFix:1,low:{u:6,v:4},u:26,v:18,depth:.07}}}),d("Vegetables","sprouts","Brussels sprouts","Vegetables",{ps:"strip",bodies:44,cover:.3,grow:(R,P,I,Z)=>{let{rng:L}=R,O=I.size,W=I.growth,ie=P.H*O*G(.15,1,W),te=qe(L,Z.clone().add(q(0,-.02*O,0)),Re,ie,{seg:10,wander:.05}),ue=H=>.024*O*G(.4,1,W)*(1-.3*H);R.tube("stem",te,ue,{sides:10});let Pe=I.fruit>.02?Math.round(P.fruits*$e(I.fruit,.3,1.15)):0;for(let H=0;H<Pe;H++){let ce=G(.1,.8,H/Pe),pe=te.at(ce),be=mt(H*ot),Me=P.fruitS*O*I.fruitSize*G(1.1,.62,ce)*L.f(.9,1.1),U=be.clone().add(q(0,.5,0)).normalize();R.put("fruit",pe.p.clone().addScaledVector(be,ue(ce)*.7).addScaledVector(U,Me),U.clone().negate(),Re,Me,1+L.n()*.05)}let xe=Math.round(P.low*I.fullness*G(.6,1,W));for(let H=0;H<xe;H++){let ce=te.at(G(.25,.9,H/xe)),pe=mt(H*ot+1.2),be=qe(L,ce.p,Xe(Re,pe,1.2),.15*O*G(.4,1,W),{seg:5,wander:.1}),Me=be.at(1);R.tube("stem",be,()=>.0055*O,{sides:5}),R.put("leaf",Me.p,Me.d.clone().lerp(pe,.3),Re,P.leafS*.72*O*I.leafSize*G(.4,1,W),1+L.n()*.06)}let $=h(R,{...P,leaves:P.top},I,te.at(.97).p);return{H:ie+P.leafS*O*.7,W:.3*O}},g:{H:.72,fruits:40,fruitS:.062,low:7,top:13,leafS:.27,in:.1,outA:1.15,inS:.55,crown:.02,petiole:.06,petR:.005},stem:{...s,c1:"#b4c88a",c2:"#8fae62",c3:"#c9d6a6"},organs:{leaf:j({aspect:.85,w:.76,a:.5,c1:"#6a9a6a",c2:"#4d7a50"}),fruit:{kind:"fruit",skin:"scales",ribs:4,c1:"#7fae4c",c2:"#b9d486",c3:"#7fae4c",rough:.45,rad:.47,pow:.9,ripeFix:0,low:{u:5,v:3},u:14,v:10}}}),d("Vegetables","kale","Kale","Vegetables",{ps:"strip",cover:.35,crop:[],grow:(R,P,I,Z)=>{let L=I.size,O=.12*L*G(.2,1,I.growth),W=qe(R.rng,Z.clone().add(q(0,-.02*L,0)),Re,O,{seg:4,wander:.04});R.tube("stem",W,()=>.017*L*G(.4,1,I.growth),{sides:9});let ie=h(R,P,I,Z.clone().add(q(0,O*.8,0)));return{H:ie.H+O,W:ie.W}},g:{leaves:19,leafS:.3,in:.05,outA:.85,inS:.55,crown:.02,petiole:.15,petR:.0065,openP:.75},stem:{...s,c1:"#b5cc8a",c2:"#8fae66"},organs:{leaf:i({aspect:.62,w:.5,a:.75,b:.4,wob:.16,frill:.9,teeth:15,serr:.05,veins:8,rise:.22,pet:.08,petW:.035,ribW:3.4,veinW:.013,nx:10,ny:14,c1:"#3f7a4e",c2:"#285a38",vein:"#b9d6a4",veinAmt:.75,bloom:.15,bulge:1,rough:.6,depth:.024,edge:"#7fb86a",edgeAmt:.75,lobe:.3,lobes:6,low:{nx:4,ny:5}},{wave:.2,waveN:6,cup:.3,droop:1,crest:.04})}}),d("Vegetables","chard","Rainbow chard","Vegetables",{ps:"strip",cover:.35,crop:[],veins:1,paint:{stem:"fruitHex"},grow:h,g:{leaves:13,leafS:.32,petiole:.2,petR:.0105,in:.06,outA:.72,crown:.03,inS:.6},stem:{...s,c1:"#f2b01c",c2:"#e2930c",c3:"#f6c94a",rough:.3,depth:.03},organs:{leaf:i({aspect:.72,w:.6,a:.65,b:.42,wob:.1,veins:8,rise:.22,pet:.04,petW:.05,ribW:4.4,veinW:.016,nx:7,ny:10,c1:"#4f9a3c",c2:"#33752a",vein:"#f0b428",veinAmt:.7,bulge:1,rough:.36,depth:.022},{wave:.12,waveN:4,droop:.9,cup:.15})}}),d("Vegetables","celery","Celery","Vegetables",{ps:"strip",cover:.25,crop:[],solids:14,paint:{stem:"leafHex"},grow:(R,P,I,Z)=>{let{rng:L}=R,O=I.size,W=I.growth,ie=Math.round(P.stalks*$e(I.fullness,.5,1.5)*G(.5,1,W)),te=P.L*O*G(.3,1,W);R.foot||=.05*O*G(.4,1,W);for(let ue=0;ue<ie;ue++){let Pe=(ue+.5)/ie,xe=mt(ue*ot),$=Z.clone().addScaledVector(xe,.042*O*Math.sqrt(Pe)*G(.4,1,W)).add(q(0,-.012*O,0)),H=qe(L,$,Xe(Re,xe,.03+.19*Pe*I.spread),te*L.f(.85,1.1),{seg:7,wander:.06}),ce=H.at(1);R.tube("stem",H,pe=>P.w*O*G(.5,1,W)*G(1.15,.45,pe),{sides:8,vstretch:3});for(let[pe,be,Me]of[[1,1,0],[.8,.62,1],[.8,.62,-1]]){let U=H.at(pe),K=At(U.d,Me*1.5+1.57);R.put("leaf",U.p,Me?Xe(U.d,K,.8):U.d.clone().lerp(xe,.15),Re.clone().addScaledVector(xe,-.4),P.leafS*O*I.leafSize*G(.55,1,W)*be*L.f(.85,1.1),1+L.n()*.06)}}return{H:te+P.leafS*O,W:.15*O}},g:{stalks:15,L:.34,w:.0145,leafS:.17},stem:{...s,c1:"#c3dc8c",c2:"#a0c468",c3:"#d6e6ae",depth:.05,scale:9,rough:.35},organs:{leaf:i({type:"pinnate",aspect:.95,pairs:2,leaflet:.46,tip:.5,pf:.3,lo:.6,ang:.95,alt:0,w:.7,a:.75,b:.45,lobe:.3,lobes:2.4,teeth:6,serr:.08,veins:5,pet:.06,petW:.03,nx:4,ny:5,c1:"#79ac44",c2:"#568a2e",vein:"#c4da94",rough:.4},{droop:.7,fold:.2})}}),d("Vegetables","asparagus","Asparagus","Vegetables",{ps:"strip",strips:["scale"],bodies:18,solids:16,cover:.1,crop:[],paint:{stem:"leafHex"},grow:(R,P,I,Z)=>{let{rng:L}=R,O=I.size,W=I.growth,ie=Math.round(P.spears*$e(I.fullness,.4,1.6)*G(.45,1,W)),te=0;R.patch=.11*O*I.spread;for(let ue=0;ue<ie;ue++){let Pe=mt(ue*ot+.5),xe=Z.clone().addScaledVector(Pe,Math.sqrt(ue/ie)*.13*O*I.spread),$=P.H*O*G(.18,1,W)*[1,.55,.85,.3,.72,.95,.42][ue%7]*L.f(.9,1.08),H=P.r*O*I.fruitSize**.5*G(.75,1,W)*L.f(.85,1.1),ce=qe(L,xe.clone().add(q(0,-.015*O,0)),Xe(Re,Pe,.06),$,{seg:6,wander:.06}),pe=ce.at(1);R.tube("stem",ce,Me=>H*G(1.1,.95,Me),{sides:9,vstretch:2});let be=H*7.5;R.put("fruit",pe.p.clone().addScaledVector(pe.d,be*.8),pe.d.clone().negate(),_,be,1);for(let Me=0;Me<4;Me++){let U=ce.at(G(.25,.85,Me/4)),K=mt(Me*2.4+ue);R.put("scale",U.p.clone().addScaledVector(K,H*.96),U.d.clone().addScaledVector(K,.1),K,H*2.6,1)}xe.length()>.04*O?R.rest(xe.clone().setY(0),H*1.6):R.foot||=H*1.6,te=Math.max(te,$+be*.8)}return{H:te,W:.16*O}},g:{spears:11,H:.3,r:.0125},stem:{...s,c1:"#8fbb4e",c2:"#6f9f3a",c3:"#c0a9b0",rough:.4},organs:{leaf:i({aspect:.5,c1:"#7fae48",c2:"#5f8f34"}),scale:i({aspect:.8,w:.7,a:.4,b:.8,veins:3,pet:0,nx:2,ny:2,px:256,c1:"#9a7f9a",c2:"#7f6488",vein:"#b9a0b4",rough:.5,wear:0},{droop:0,cup:-.5,fold:0,wave:0}),fruit:{kind:"fruit",skin:"scales",ribs:4,bloom:.02,c1:"#7fa84a",c2:"#8a5f8f",c3:"#7fa84a",rough:.45,rad:.15,pow:.7,pear:.78,ripeFix:0,low:{u:5,v:5},u:14,v:16}}}),d("Vegetables","artichoke","Artichoke","Vegetables",{ps:"strip",cover:.3,grow:(R,P,I,Z)=>{let{rng:L}=R,O=I.size,W=I.growth,ie=h(R,P,I,Z),te=ie.H;if(R.foot||=.05*O*G(.4,1,W),I.fruit>.02){let ue=Math.max(1,Math.round(P.heads*I.fruit));for(let Pe=0;Pe<ue;Pe++){let xe=mt(Pe*2.3+.4),$=P.stemH*O*(Pe?L.f(.6,.8):1)*G(.5,1,W),H=qe(L,Z.clone().add(q(0,.02*O,0)),Xe(Re,xe,Pe?.5:.05),$,{seg:8,wander:.1,up:Pe?.6:0}),ce=H.at(1),pe=P.headS*O*I.fruitSize*(Pe?.72:1);R.tube("stem",H,()=>.0125*O,{sides:9}),R.put("fruit",ce.p.clone().addScaledVector(ce.d,pe*.94),ce.d.clone().negate(),_,pe,1),te=Math.max(te,ce.p.y+pe)}}return{H:te,W:ie.W}},g:{leaves:17,leafS:.6,in:.12,outA:1,inS:.5,crown:.04,heads:4,stemH:.7,headS:.22},stem:{...s,c1:"#a9ba94",c2:"#879c72",c3:"#b9c4a4",depth:.05},organs:{leaf:i({type:"pinnate",aspect:.55,pairs:7,leaflet:.3,tip:.26,pf:.5,lo:.35,ang:.95,close:.3,alt:.1,w:.36,a:.7,b:.75,teeth:4,serr:.14,veins:5,pet:.03,petW:.055,nx:4,ny:9,c1:"#8fa88a",c2:"#6d8a6c",vein:"#d3dcc6",bloom:.4,bulge:.8,rough:.7,under:"#c3cbb8",y:"#c4b060"},{droop:1.3,fold:.25}),fruit:{kind:"fruit",skin:"scales",ribs:5,bloom:.055,c1:"#9ab872",c2:"#b06a9c",c3:"#9ab872",rough:.55,rad:.5,pow:.8,pear:.3,taper:.12,lump:.06,ripeFix:0,low:{u:8,v:5},u:28,v:22,depth:.06}}}),d("Vegetables","rhubarb","Rhubarb","Vegetables",{ps:"strip",cover:.45,crop:[],paint:{stem:"fruitHex"},grow:h,g:{leaves:11,leafS:.42,petiole:.36,petR:.0165,in:.12,outA:1,crown:.05,inS:.5},stem:{...s,c1:"#c42a3c",c2:"#a31c30",c3:"#9aae58",rough:.32,depth:.03},organs:{leaf:i({type:"palmate",aspect:1.05,n:3,fan:1.5,fall:.3,web:.95,w:.86,a:.5,b:.5,wob:.08,veins:7,rise:.26,pet:.02,petW:.05,veinW:.014,nx:7,ny:9,c1:"#5c9240",c2:"#3f722c",vein:"#d08a7a",veinAmt:.6,bulge:1,rough:.5,depth:.024},{wave:.13,waveN:4,droop:.9,cup:.2})}}),d("Fields","oats","Oats","Crops",{solidStems:5,cover:.12,sprout:"blade",ps:"star",grow:g,spacing:.15,g:{H:.84,tillers:14,clump:.064,r:.0044,leaves:3,leafL:.32,bow:.3,headL:.27},stem:{...s,c1:"#dcc684",c2:"#c0a566",c3:"#a9ac68",rough:.5},organs:{leaf:{...m,w:.08,aspect:.115,c1:"#c2b56c",c2:"#96a052",vein:"#dfd49c",y:"#d6c07c",bend:{droop:2,fold:.5,twist:1}},fruit:{kind:"cluster",form:"panicle",skin:"husk",n:60,size:.1,branches:12,curve:.5,c1:"#efdca2",c2:"#d2b26c",c3:"#b9c07a",rough:.6,unit:{rad:.17,taper:.4,u:6,v:5}}}}),d("Fields","sorghum","Sorghum","Crops",{cover:.15,sprout:"blade",sproutH:.13,ps:"strip",leaves:40,solids:6,spacing:.4,grow:(R,P,I,Z)=>{let L=Math.max(1,Math.round(3*I.branching)),O=0;for(let W=0;W<L;W++){let ie=f(R,P,I,Z.clone().addScaledVector(mt(W*2.1+.4),L>1?.1*I.size*I.spread:0)),te=ie.t.at(1),ue=P.headL*I.size*I.fruitSize;O=Math.max(O,ie.H),I.fruit>.02&&(R.put("fruit",te.p.clone().addScaledVector(te.d,ue*.96),te.d.clone().negate(),_,ue,1),O=Math.max(O,ie.H+ue))}return{H:O}},g:{H:1.12,r:.0125,leaves:8,leafL:.5,open:.55,nodes:1,l0:.1,l1:.85,headL:.34,tip:.55},stem:{...s,c1:"#9fb45a",c2:"#7f9844",c3:"#a5705a"},organs:{leaf:i({aspect:.15,cols:4,rows:1,w:.125,a:.22,b:.7,parallel:11,pet:0,ribW:3,veinW:.005,nx:4,ny:20,c1:"#6d9a42",c2:"#4f7d30",vein:"#d0dcae",y:"#cdb45a",r:"#a8603c",br:"#8f5a40",rough:.5,ret:8,trans:.8},{droop:2.1,wave:.018,waveN:5,fold:.5,twist:.4}),fruit:{kind:"fruit",skin:"curd",ribs:18,c1:"#e07c46",c2:"#a8462a",c3:"#e07c46",rough:.7,rad:.23,pow:.8,pear:.45,taper:.2,lump:.2,ripeFix:1,low:{u:6,v:5},u:26,v:26,depth:.06}}}),d("Fields","sugarcane","Sugar cane","Crops",{cover:.2,sprout:"blade",sprouts:4,sproutH:.17,ps:"strip",leaves:64,solids:14,spacing:.8,paint:{stem:"fruitHex"},crop:[],grow:(R,P,I,Z)=>{let{rng:L}=R,O=I.size,W=I.growth,ie=Math.max(3,Math.round(P.canes*G(.5,1,W)*I.branching)),te=0;for(let ue=0;ue<ie;ue++){let Pe=mt(ue*ot),xe=P.H*O*G(.12,1,W)*L.f(.78,1.05),$=Z.clone().addScaledVector(Pe,Math.sqrt((ue+.2)/ie)*.17*O),H=qe(L,$.add(q(0,-.02,0)),Xe(Re,Pe,.05+.08*L.r()*I.spread),xe,{seg:24,wander:.08,droop:.12*I.droop}),ce=15,pe=L.f(.85,1.1);R.tube("stem",H,Me=>P.r*O*G(.6,1,W)*(1-.35*Me),{sides:10,vstretch:2,color:[pe,pe,pe],ring:Me=>{let U=Me*ce%1;return .16*Math.exp(-Math.pow((U<.5?U:U-1)/.07,2))}}),te=Math.max(te,xe);let be=Math.round(P.leaves*$e(I.fullness,.4,1.6));for(let Me=0;Me<be;Me++){let U=G(.62,1,Me/(be-1||1)),K=H.at(U),se=mt(ue+Me*Math.PI+L.n()*.5);R.put("leaf",K.p,Xe(K.d,se,G(.75,.12,Me/be)),q(0,.5,0).addScaledVector(se,-1),P.leafL*O*G(.45,1,W)*I.leafSize*L.f(.8,1.1),1+L.n()*.06)}}return{H:te+P.leafL*.5*O,W:.5*O}},g:{H:1.75,r:.042,canes:7,leaves:8,leafL:1.15},stem:{...s,c1:"#b5a24a",c2:"#98704a",c3:"#8a4a62",rough:.35,depth:.012},organs:{leaf:i({aspect:.12,cols:4,rows:1,w:.1,a:.2,b:.8,parallel:9,pet:0,ribW:3,veinW:.004,nx:4,ny:22,c1:"#7faa4c",c2:"#5e8c36",vein:"#d8e2b0",y:"#cdb45a",r:"#b0925a",rough:.5,ret:8,trans:.8},{droop:2.3,wave:.01,fold:.7,twist:.4})}}),d("Fields","soybean","Soybean","Crops",{cover:.35,spacing:.35,bodies:44,grow:(R,P,I,Z)=>Qi(R,P,I,Z),g:{...o,H:.72,thick:.014,stems:2,stemGap:.03,stemLean:.18,clear:.12,limbs:13,branches:3,twigs:2,spread:.3,env:"oval",leaves:74,leafS:.19,fruits:34,fruitS:.17,fruitR:.17,perSpur:3,stalkL:.2,stalkR:.03,stalkSpread:.8,flowers:70,flowerS:.03},bark:{...s,c1:"#a5a05a",c2:"#86844a",c3:"#8a6a45"},organs:{leaf:i({type:"pinnate",aspect:1.2,pairs:1,tip:.62,leaflet:.6,petW:.02,pf:.01,ang:1.2,close:0,lo:.5,alt:0,sp:.8,w:.7,a:.5,b:.6,veins:6,rise:.26,pet:.16,nx:4,ny:5,c1:"#7a9c3a",c2:"#5c8230",vein:"#b9cc80",rough:.6,y:"#dcb83c",r:"#b98a3a"},{droop:1,fold:.2}),flower:S({w:.95,c1:"#d9b8ea",c2:"#b98ad6",vein:"#9a66c0"}),fruit:C({skin:"skin",c1:"#d8b878",c2:"#b08a52",c3:"#8fb04a",rad:.15,ripeFix:void 0,waist:0,lump:.14,bend:.35,low:{u:4,v:4}})}}),d("Fields","canola","Canola","Crops",{cover:.3,spacing:.3,show:1,crop:[],grow:(R,P,I,Z)=>{let{rng:L}=R,O=I.size,W=I.growth,ie=P.H*O*G(.14,1,W),te=Math.round(P.shoots*I.branching*G(.6,1,W)),ue=qe(L,Z.clone(),Re,ie*.8,{seg:10,wander:.08});R.tube("stem",ue,$=>.009*O*G(.5,1,W)*(1-$*.5),{sides:8});let Pe=[];for(let $=0;$<te;$++){let H=G(.22,.98,$/te),ce=ue.at(H),pe=mt($*ot),be=qe(L,ce.p,Xe(ce.d,pe,.6*I.spread),ie*G(.72,.3,H),{seg:8,wander:.15,up:.5});R.tube("stem",be,Me=>.0045*O*(1-Me*.5),{sides:5}),Pe.push(be)}Pe.push(ue);for(let $ of Pe){let H=Math.round(P.flowers*I.bloom*L.f(.75,1.2));for(let ce=0;ce<H;ce++){let pe=G(.62,1,Math.sqrt(ce/H)),be=$.at(pe),Me=mt(ce*ot),U=G(.05,.018,(pe-.62)/.38)*O;R.put("flower",be.p.clone().addScaledVector(Me,U).add(q(0,U*.4,0)),Me.clone().add(q(0,.9,0)),Re,P.flowerS*O*L.f(.8,1.15),1)}}let xe=Math.round(P.leaves*I.fullness);for(let $=0;$<xe;$++){let H=ue.at(G(.03,.6,$/xe)),ce=mt($*ot+2);R.put("leaf",H.p,Xe(Re,ce,1.05),Re,P.leafS*O*I.leafSize*G(.6,1,W)*G(1.1,.5,$/xe),1+L.n()*.06)}return{H:ie}},g:{H:1.12,shoots:13,flowers:34,flowerS:.05,leaves:18,leafS:.28},stem:{...s,c1:"#a5c074",c2:"#84a656"},organs:{leaf:j({aspect:.5,w:.4,lobe:.3,lobes:3.2,nx:3,ny:6,c1:"#6f9c70",c2:"#527f56"}),flower:r({w:.86,a:.6,b:.28,aspect:.95,nx:2,ny:2,c1:"#fbdc1e",c2:"#f2c60a",vein:"#d9a80a",base:"#d9d23a",baseAmt:.3,rings:[{n:4,len:.52,open:.85,cup:-.2}]})}}),d("Fields","flax","Flax","Crops",{cover:.1,spacing:.2,show:1,ps:"star",crop:[],sprouts:5,grow:(R,P,I,Z)=>{let{rng:L}=R,O=I.size,W=I.growth,ie=Math.round(P.stems*I.branching*G(.5,1,W)),te=0;for(let ue=0;ue<ie;ue++){let Pe=mt(ue*ot),xe=Math.sqrt((ue+.5)/ie),$=P.H*O*G(.2,1,W)*L.f(.75,1.06),H=qe(L,Z.clone().addScaledVector(Pe,xe*.075*O*I.spread),Xe(Re,Pe,xe*.2*I.spread),$,{seg:9,wander:.1,droop:.15*I.droop});R.tube("stem",H,pe=>.0026*O*(1-pe*.3),{sides:5}),te=Math.max(te,$);let ce=Math.round(9*I.fullness);for(let pe=0;pe<ce;pe++){let be=H.at(G(.05,.85,pe/ce)),Me=mt(pe*ot+ue);R.put("leaf",be.p,Xe(be.d,Me,.6),q(0,.5,0).addScaledVector(Me,-1),.055*O*I.leafSize*L.f(.8,1.2),1+L.n()*.08)}if(L.r()<I.bloom)for(let pe=0;pe<2;pe++){let be=H.at(1-pe*.1),Me=mt(ue*1.7+pe*3),U=qe(L,be.p,Xe(be.d,Me,.5),.05*O,{seg:3,wander:.1}),K=U.at(1);R.tube("stem",U,()=>.0015*O,{sides:3}),R.put("flower",K.p,K.d.clone().add(q(L.n()*.4,.2,L.n()*.4)),Me,P.flowerS*O*L.f(.85,1.1),1)}}return{H:te*1.05,W:.15*O}},g:{H:.62,stems:24,flowerS:.062},stem:{...s,c1:"#8fae5c",c2:"#6f9246"},organs:{leaf:i({aspect:.22,cols:4,rows:1,w:.18,a:.5,b:.7,veins:5,pet:0,nx:2,ny:3,px:1024,c1:"#83a862",c2:"#64904a",vein:"#a9c48a",bloom:.15},{fold:.4}),flower:r({w:.95,a:.8,b:.22,aspect:1,nx:2,ny:2,c1:"#6d8ff0",c2:"#4a68d8",vein:"#3048b0",base:"#f0f0ff",baseAmt:.3,rings:[{n:5,len:.55,open:.72,cup:.1}]})}});let ee=(R,P,I)=>{let Z=I.size;D(R,q(0,-.1,0).multiplyScalar(Z),q(0,P.H,0).multiplyScalar(Z),.032*Z,{sides:10})};d("Fields","hops","Hops","Crops",{cover:.35,spacing:1.2,clumps:20,bodies:60,post:{...a,c1:"#a08a68",c2:"#6f5c42"},solids:5,frame:ee,grow:(R,P,I)=>{let Z=I.size;return ee(R,P,I),T(R,P,I,[0,1,2].map(L=>[mt(L*2.1).multiplyScalar(.07*Z),q(0,P.H*.99,0).multiplyScalar(Z).addScaledVector(mt(L*2.1),.02*Z)])),{H:P.H*Z,W:.4*Z}},g:{H:3.1,r:.008,off:.05,turns:3,leaves:230,leafS:.22,stalk:.09,side:10,sideL:.42,fruits:56,fruitS:.15,fruitR:.3,outF:.12,f0:.3},stem:{...s,c1:"#8f9a50",c2:"#6f7f3c",c3:"#8a5a48"},organs:{leaf:i({type:"palmate",aspect:1.1,n:3,fan:1.05,fall:.2,web:.6,w:.54,a:.6,b:.7,teeth:10,serr:.05,veins:6,pet:.16,nx:3,ny:4,c1:"#5c8f3a",c2:"#417028",vein:"#a5c078",rough:.6},{droop:.8,fold:.15}),fruit:{kind:"fruit",skin:"scales",ribs:5,c1:"#a9cf62",c2:"#d9ea9a",c3:"#a9cf62",rough:.6,rad:.34,pow:.75,taper:.45,ripeFix:1,low:{u:5,v:4},u:12,v:10}}}),d("Fruit","pineapple","Pineapple","Vegetables",{ps:"strip",strips:["crown"],leaves:44,cover:.15,grow:(R,P,I,Z)=>{let{rng:L}=R,O=I.size,W=I.growth,ie=h(R,P,I,Z),te=ie.H*.8;if(R.foot||=.05*O*G(.4,1,W),I.fruit>.02){let ue=.14*O,Pe=P.headS*O*I.fruitSize,xe=qe(L,Z.clone(),Re,ue,{seg:4,wander:.04}),$=xe.at(1);R.tube("stem",xe,()=>.018*O,{sides:9}),R.put("fruit",$.p.clone().addScaledVector($.d,Pe*.97),$.d.clone().negate(),_,Pe,1);let H=$.p.clone().addScaledVector($.d,Pe*.93);for(let ce=0;ce<16;ce++){let pe=ce/16,be=mt(ce*ot),Me=G(.95,.08,pe);R.put("crown",H.clone().add(q(0,.012*O*pe,0)),Xe(Re,be,Me),q(0,.5,0).addScaledVector(be,-1),.145*O*G(.75,1.1,pe)*(I.fruitSize+.3)/1.3,1)}te=H.y+.15*O}return{H:te,W:ie.W}},g:{leaves:30,leafS:.58,in:.12,outA:1.22,inS:.55,crown:.035,headS:.33,openP:.8},stem:{...s,c1:"#8f9a58",c2:"#71803f"},organs:{leaf:i({aspect:.12,cols:4,rows:1,w:.095,a:.1,b:.75,parallel:7,teeth:30,serr:.006,pet:0,nx:2,ny:10,c1:"#6d9470",c2:"#4f7854",vein:"#a9c4a0",bloom:.3,y:"#cdb45a",r:"#b0744a",edge:"#a5704a",edgeAmt:.35,rough:.45,ret:8},{droop:1,cup:.5,fold:.5,wave:0,twist:.1}),crown:i({aspect:.2,cols:4,rows:1,w:.16,a:.15,b:.75,parallel:6,teeth:16,serr:.012,pet:0,nx:2,ny:6,px:1024,c1:"#6f9f5c",c2:"#4f8044",vein:"#a9c890",bloom:.2,rough:.45},{droop:1.1,cup:.4,fold:.4}),fruit:{kind:"fruit",skin:"pine",ribs:9,c1:"#e8a02a",c2:"#a8601e",c3:"#8f8a34",rough:.5,rad:.34,pow:.55,taper:.08,lump:.02,low:{u:8,v:5},u:40,v:30,depth:.07}}}),d("Fruit","cantaloupe","Cantaloupe","Vegetables",{ps:"strip",cover:.45,leaves:60,grow:u,g:{runners:6,reach:.95,leaves:100,leafH:.13,leafS:.2,r:.006,fruits:4,fruitS:.27,fruitR:.5,sit:.93,stalkIn:0,stalkL:.18,stalkR:.05,f0:.35,f1:.7,flowers:10,flowerS:.065},stem:{...s,c1:"#8fa85c",c2:"#6f8d44"},stalk:{...s,c1:"#9aa860",c2:"#7a8a48"},organs:{leaf:i({type:"palmate",aspect:1.15,n:5,fan:2,fall:.2,web:.98,w:.78,a:.6,b:.45,teeth:7,serr:.015,veins:6,rise:.22,pet:.04,nx:5,ny:5,c1:"#6c9a48",c2:"#4e7c34",vein:"#b4c98c",bulge:.8,rough:.68,y:"#cfb042"},{cup:.25,wave:.06,droop:.4}),flower:{...p,c1:"#f5cc2a",c2:"#e8ad12"},fruit:{kind:"fruit",skin:"net",ribs:10,c1:"#e2d2a4",c2:"#c0a060",c3:"#7f9a52",rough:.75,rad:.5,lobes:10,lobe:.05,lobeP:1.4,dimple:.03,lump:.02,ripeFix:1,low:{u:9,v:6},u:40,v:26,depth:.04}}}),d("Fruit","raspberry","Raspberry","Fruit",{cover:.4,bark:{...s,c1:"#a5825a",c2:"#7f5f42",c3:"#8a9a55"},grow:(R,P,I,Z)=>{let{rng:L}=R,O=I.size,W=I.growth,ie=Math.max(3,Math.round(P.canes*G(.5,1,W)*I.branching)),te=[],ue=0;for(let H=0;H<ie;H++){let ce=mt(H*ot),pe=qe(L,Z.clone().addScaledVector(ce,.11*O*Math.sqrt(H/ie)),Xe(Re,ce,.12+.14*I.spread),P.H*O*1.15*G(.2,1,W)*L.f(.8,1.08),{seg:16,wander:.15,droop:.85*I.droop*W});R.tube("bark",pe,Me=>.0085*O*G(.6,1,W)*(1-Me*.7),{sides:7});for(let Me of pe.pts)ue=Math.max(ue,Me.y);let be=Math.round(9*G(.6,1,W));for(let Me=0;Me<be;Me++){let U=pe.at(G(.2,.99,Me/be)),K=qe(L,U.p,Xe(U.d,At(U.d,Me*ot),.9),.2*O*G(.5,1,W)*L.f(.7,1.1),{seg:5,wander:.3,droop:.5});R.tube("bark",K,se=>.0035*O*(1-se*.5),{sides:4}),te.push(K)}}let Pe=Math.round(P.leaves*I.fullness*G(.4,1,W));for(let H=0;H<Pe;H++){if(L.r()<I.drop)continue;let ce=te[H%te.length].at(L.f(.15,1)),pe=Xe(ce.d,At(ce.d,H*ot),.8);pe.y-=.3*I.droop,R.leaf("leaf",ce.p,pe.normalize(),P.leafS*O*I.leafSize*L.f(.7,1.12),.75,1+L.n()*.08)}let xe=Math.round(60*I.bloom);for(let H=0;H<xe;H++){let ce=te[H%te.length].at(L.f(.5,1));R.put("flower",ce.p,L.dir().add(q(0,1,0)),Re,.035*O,1)}let $=Math.round(P.fruits*I.fruit);for(let H=0;H<$;H++){let ce=te[H*5%te.length].at(L.f(.5,1)),pe=L.dir().setY(0).normalize(),be=ce.p.clone().addScaledVector(pe,.035*O).add(q(0,-.03*O,0));R.tube("bark",qe(L,ce.p,be.clone().sub(ce.p),be.distanceTo(ce.p),{seg:2,wander:0}),()=>.0015*O,{sides:3}),R.put("fruit",be,q(pe.x*.15,-1,pe.z*.15),L.dir(),P.fruitS*O*I.fruitSize*L.f(.8,1.15),1+L.n()*.06)}return{H:ue,W:.45*O}},g:{H:1.35,canes:8,leaves:300,leafS:.165,fruits:84,fruitS:.05},organs:{leaf:i({type:"pinnate",aspect:1.05,pairs:2,leaflet:.46,tip:.5,pf:.2,lo:.5,ang:1.05,alt:0,w:.66,a:.6,b:.6,teeth:12,serr:.04,veins:8,pet:.12,nx:4,ny:5,c1:"#5f8f3e",c2:"#43702c",vein:"#a5c078",under:"#c3cdb0",bulge:.9,rough:.6,y:"#d6b03a",r:"#a33a2a"},{fold:.2,droop:.7}),flower:x,fruit:{kind:"cluster",form:"ball",skin:"skin",n:34,size:.3,r:.31,taper:.35,c1:"#cc1f3a",c2:"#e23a52",c3:"#d6c98a",rough:.35,coat:.3,unit:{rad:.5,u:7,v:5}}}});let Q={Roots:["carrot","beet"],Vegetables:["tomato","pepper","chili","aubergine","pumpkin","lettuce","cabbage"],Fields:["wheat","barley","rice","corn","sunflower","cotton"],Fruit:["strawberry","watermelon","grape"]};for(let R in Q)for(let P of Q[R])n[P].farm=R;for(let R in n){let P=n[R];P.farm&&(["wheat","barley","rice","corn","onion","garlic","leek","pineapple"].includes(R)&&(P.sprout="blade"),P.sprout!=="blade"&&(P.organs.cotyledon=Mv),!P.stem&&!P.bark&&(P.stem={...s}))}Object.assign(n.corn,{sproutH:.11}),Object.assign(n.sunflower,{sproutH:.1}),Object.assign(n.pumpkin,{sproutH:.12}),Object.assign(n.watermelon,{sproutH:.08}),Object.assign(n.grape,{sproutH:.1,frame:(R,P,I,Z)=>{let L=I.size,O=P.H*L,W=1.15*L*I.spread;for(let ie of[-1,1])R.tube("post",qe(R.rng,Z.clone().add(q(ie*W*1.02,-.1,0)),Re,O*1.08+.1,{seg:6,wander:.02}),()=>.035*L,{sides:9,bump:.05});for(let ie of[O*.52,O*.75,O])R.tube("post",qe(R.rng,Z.clone().add(q(-W*1.02,ie,0)),q(1,0,0),W*2.04,{seg:8,wander:0}),()=>.0016*L,{sides:4,color:[.5,.5,.55]})}}),Object.assign(n.cotton,{sproutH:.08}),n.tomato.frame=(R,P,I,Z)=>R.tube("post",qe(R.rng,Z.clone().add(q(.06*I.size,-.05,.03)),Re,P.H*1.12*I.size,{seg:5,wander:.01}),()=>.011*I.size,{sides:8})}var Vn={},Et=Vn,at=(n,e,t,i)=>Vn[n]={id:n,name:e,cat:t,ground:"grass",...i},ft=(n={},e={})=>({kind:"leaf",aspect:.7,w:.5,nx:2,ny:4,...n,bend:{droop:.5,fold:.25,cup:.1,wave:.03,...e}}),zn=n=>({kind:"flower",a:.7,b:.35,w:.7,aspect:.8,nx:3,ny:4,px:1024,veins:7,rise:.5,veinAmt:.18,ret:20,pet:0,bulge:.25,trans:.8,rough:.62,wear:.25,evergreen:1,mottle:0,spec:.4,...n}),Ht=n=>({grow:(e,t,i,r)=>Qi(e,t,i,r),...n}),Tt={type:"stem",c1:"#6f8b3d",c2:"#4f6e2a",c3:"#7a5a3a",rough:.6,depth:.02,scale:6},gt=n=>q(Math.cos(n),0,Math.sin(n));at("oak","Oak","Trees",Ht({size:1,cover:.5,g:{H:13,thick:.036,clear:.17,limbs:26,branches:13,twigs:9,spread:.6,env:"round",ang0:1.35,ang1:.5,wander:.5,wander1:.75,wander2:.8,up1:.5,leaves:4e4,leafS:.019,flare:1.1,taper:.8,r2:.46,slender:.03,irreg:.3,bump:.1},bark:{type:"fissure",c1:"#8a7c69",c2:"#372d24",scale:9,stretch:.32,crack:.34,depth:.085,lichen:.35},organs:{leaf:ft({aspect:.72,w:.58,a:1.05,b:.5,lobe:.5,lobes:4.6,veins:6,rise:.15,pet:.07,c1:"#56712c",c2:"#3b571d",vein:"#93a860",y:"#c79a2b",r:"#9c5a22",br:"#6b4425",rough:.46},{wave:.05})}}));at("maple","Maple","Trees",Ht({size:1,cover:.5,season:.74,g:{H:12,thick:.024,clear:.2,limbs:28,branches:12,twigs:9,spread:.42,env:"oval",ang0:1.05,ang1:.4,up1:.6,wander:.25,leaves:34e3,leafS:.0185,flare:.8,leafDroop:.6,phyl:3.14},bark:{type:"fissure",c1:"#8d857a",c2:"#453c33",scale:10,stretch:.22,crack:.22,depth:.05,lichen:.2},organs:{leaf:ft({type:"palmate",aspect:1.15,n:5,fan:1.75,fall:.38,web:.44,w:.4,a:.8,b:1,teeth:3.6,serr:.15,veins:5,rise:.26,pet:.26,c1:"#53752f",c2:"#3a5b20",y:"#dda32a",r:"#b8321a",br:"#6d2c18",rough:.5},{fold:.15,droop:.7})}}));at("birch","Silver birch","Trees",Ht({size:1,cover:.45,g:{H:14,thick:.013,clear:.22,limbs:30,branches:9,twigs:8,spread:.25,env:"oval",ang0:1.1,ang1:.4,up1:.3,droop1:.25,droop2:.7,droop3:1.5,hang:1,twigL:.055,wander:.22,leaves:32e3,leafS:.013,flare:.5,leafDroop:1,taper:.85,twigR:.006},bark:{type:"birch",c1:"#e3dfd6",c2:"#bdb6aa",c3:"#c9a183",rough:.72,depth:.025},twigBark:{type:"smooth",c1:"#5d4334",c2:"#3a2a21",c3:"#7d6552",depth:.02},organs:{leaf:ft({aspect:.82,w:.72,a:.5,b:.95,teeth:17,serr:.035,veins:7,rise:.22,pet:.2,c1:"#64852f",c2:"#476a22",y:"#dcb12f",r:"#c98f26",br:"#7c5527",rough:.45})}}));Vn.birch.g.twigMat="twigBark";at("willow","Weeping willow","Trees",Ht({size:1,cover:.3,g:{H:11,thick:.034,clear:.24,limbs:26,branches:11,twigs:8,spread:.46,env:"umbrella",ang0:1,ang1:.35,up1:.7,droop1:.6,droop2:1.4,droop3:3.2,hang:1,twigL:.3,wander:.45,leaves:44e3,leafS:.024,leafDroop:1.3,leafAng:.6,flare:1,floor:.1,twigR:.0022},bark:{type:"fissure",c1:"#8b7d63",c2:"#3a3023",scale:7,stretch:.25,crack:.4,depth:.09,lichen:.2},twigBark:{type:"smooth",c1:"#9a9142",c2:"#76702f",c3:"#a89c5a",depth:.01},organs:{leaf:ft({aspect:.22,cols:4,rows:1,w:.15,a:.55,b:.9,teeth:30,serr:.006,veins:15,rise:.1,pet:.05,c1:"#718f3c",c2:"#56762c",y:"#d3b83c",r:"#c7a233",rough:.48,under:"#a5b39a"})}}));Vn.willow.g.twigMat="twigBark";at("blossom","Cherry blossom","Trees",Ht({size:1,cover:.35,season:.08,g:{H:6.5,thick:.034,clear:.24,limbs:18,branches:10,twigs:8,spread:.56,env:"vase",ang0:1.15,ang1:.6,up1:.35,wander:.4,wander1:.55,leaves:7e3,leafS:.014,flowers:24e3,flowerS:.0145,flare:.7,irreg:.25},bark:{type:"smooth",c1:"#6d4f47",c2:"#3b2a28",c3:"#a58671",rough:.62,depth:.045,lichen:.25},organs:{leaf:ft({aspect:.55,w:.44,teeth:26,serr:.02,veins:9,pet:.12,c1:"#6d8535",c2:"#5a6b2b",y:"#dd9a2c",r:"#c2411f",edge:"#8a4a30",edgeAmt:.5}),flower:zn({a:.75,b:.28,w:.82,aspect:.95,nx:2,ny:2,c1:"#fbe3ea",c2:"#f3bccd",vein:"#ec9db7",base:"#e06a94",baseAmt:.55,rings:[{n:5,len:.52,open:.82,cup:-.35}]})}}));at("pine","Scots pine","Trees",Ht({size:1,cover:.5,evergreen:1,g:{H:15,thick:.024,clear:.36,limbs:30,branches:10,twigs:6,spread:.3,env:"umbrella",ang0:1.5,ang1:.7,up1:.45,up2:.6,up3:.7,wander:.3,wander1:.8,leaves:22e3,leafS:.024,leafMode:"tuft",leafDroop:0,flare:.6,irreg:.35},bark:{type:"plate",c1:"#a8693f",c2:"#3f2618",scale:6,stretch:.6,crack:.2,depth:.08,lichen:.1},twigBark:{type:"smooth",c1:"#8a5c39",c2:"#5c3a24",c3:"#a77b52",depth:.02},organs:{leaf:ft({type:"needles",tuft:1,aspect:1.1,count:80,len:.68,nw:.011,c1:"#54713f",c2:"#35522d",vein:"#8fa582",rough:.45,trans:.35,wear:.2,ret:5,nx:2,ny:2,under:"#5f7a55"},{fold:.5,droop:.3,cup:.3})}}));at("spruce","Spruce","Trees",Ht({size:1,cover:.55,evergreen:1,g:{H:14,thick:.018,trunkL:1,clear:.035,limbs:150,whorl:6,branches:9,twigs:4,spread:.245,env:"cone",ang0:1.75,ang1:.95,up1:.55,droop1:.1,planar:1,wander:.04,wander1:.15,wander2:.2,wander3:.2,up:.1,bare1:.1,r2:.36,ang2:.95,leaves:3e4,leafS:.021,twigL:.03,leafDroop:.15,leafAng:.7,flat:1,face:1,flare:.5,tipR:.02,taper:1,irreg:.12,slender:.014},bark:{type:"plate",c1:"#836a58",c2:"#3b2c24",scale:11,stretch:.8,crack:.16,depth:.04,lichen:.3},organs:{leaf:ft({type:"needles",aspect:.5,count:170,len:.19,nw:.013,ang:1,c1:"#5d7d42",c2:"#3a5a30",vein:"#87a37e",rough:.42,trans:.3,wear:.2,ret:5,ny:3,under:"#56735a"},{fold:-.25,droop:.4})}}));at("palm","Coconut palm","Trees",{ground:"sand",size:1,cover:.12,evergreen:1,g:{H:9,r:.15,fronds:23,frondL:3.3,bow:.5,pairs:74,fruits:14},bark:{type:"palm",c1:"#a2937f",c2:"#5a4c3e",depth:.1,stretch:1.3,scale:6,rough:.92},stem:{...Tt,c1:"#8e9a45",c2:"#6d7e33",c3:"#a18345"},organs:{leaf:ft({aspect:.16,cols:4,rows:1,w:.085,a:.3,b:.5,parallel:6,pet:0,nx:2,ny:5,c1:"#5e8230",c2:"#446a24",y:"#c9ab45",r:"#a8873f",rough:.38,veinAmt:.3,ret:6},{droop:1,fold:.9}),fruit:{kind:"fruit",skin:"husk",c1:"#8a9a3c",c2:"#74642e",c3:"#6d8a34",rough:.5,rad:.42,lobes:3,lobe:.1,taper:.1}},grow(n,e,t,i){let{rng:r}=n,s=t.growth,o=e.H*G(.12,1,s)*t.size,a=e.r*G(.6,1,s)*t.size,l=r.f(0,6.3),c=qe(r,i.clone(),Xe(Re,gt(l),.3*e.bow*r.f(.3,1.4)),o,{seg:40,wander:.12,up:.32});n.tube("bark",c,m=>a*G(1.05,.72,m),{sides:20,flare:1.1,bump:.04,reps:1,ring:(m,x)=>.05*Math.pow(1-x/(a*.9)%1,3)});let u=c.at(1).p,h=Math.round(e.fronds*G(.5,1,s)*$e(t.fullness,.4,1.6)),f=e.frondL*G(.55,1,s)*t.size*(.6+.4*t.spread);for(let m=0;m<h;m++){n.grp=m;let x=m/h,d=m*ot+r.n()*.15,p=Xe(Re,gt(d),G(.12,1.9,Math.pow(x,.85))+r.n()*.1),y=f*r.f(.88,1.08),S=qe(r,u.clone().addScaledVector(gt(d),a*.5),p,y,{seg:14,wander:.1,droop:G(.6,1.15,x)*t.droop}),b=M=>a*.24*Math.pow(1-M,.75)+.004*t.size;n.tube("stem",S,b,{sides:5});let _=Math.round(e.pairs*t.detail**.5*G(.7,1,s));for(let M=0;M<_;M++)for(let v of[-1,1]){let w=G(.16,.995,(M+r.f(0,.4))/_),D=S.at(w),T=q().crossVectors(D.d,Re).normalize().multiplyScalar(v),C=q().crossVectors(T,D.d).multiplyScalar(v).normalize();C.y<0&&x<.9&&C.negate();let z=Xe(D.d,T,G(1.25,.35,w*w));z.addScaledVector(C,.22-.3*x+r.n()*.1),z.y-=.28*t.droop,n.put("leaf",D.p,z,C.clone().addScaledVector(T,-.35),y*.27*t.leafSize*Math.pow(Math.sin(Math.PI*$e(w*.86+.12)),.6)*r.f(.88,1.08),1+(x>.85?.15:0)+r.n()*.05)}}n.grp=null;let g=Math.round(e.fruits*t.fruit*Kt(.35,.7,s));for(let m=0;m<g;m++){let x=m*ot,d=.27*t.fruitSize*t.size,p=u.clone().addScaledVector(gt(x),a+d*.55).add(q(0,-.1-.28*(m%3)*d*2.6,0));n.put("fruit",p,q(0,-1,0).add(gt(x).multiplyScalar(.25)),r.dir(),d,1)}return{H:o+f*.4}}});at("bamboo","Bamboo","Trees",{size:1,cover:.4,evergreen:1,g:{H:7,culms:13,r:.034,nodes:21,leaves:9e3,spread:.55},bark:{type:"stem",c1:"#8a9f45",c2:"#6c8a34",c3:"#b3a557",rough:.38,depth:.006,scale:2},organs:{leaf:ft({aspect:.22,cols:4,rows:1,w:.14,a:.4,b:.95,parallel:7,pet:.03,c1:"#6d8f35",c2:"#4f7527",y:"#cdb24a",r:"#b0934a",rough:.45,veinAmt:.3,ret:8},{droop:.9})},grow(n,e,t,i){let{rng:r}=n,s=t.growth,o=e.H*G(.2,1,s)*t.size,a=Math.max(2,Math.round(e.culms*G(.4,1,s)*t.branching)),l=[];for(let u=0;u<a;u++){let h=gt(u*ot),f=Math.sqrt(u/a)*e.spread*t.spread*t.size,g=o*r.f(.6,1.08),m=e.r*t.size*r.f(.7,1.15)*G(.6,1,s),x=qe(r,i.clone().addScaledVector(h,f),Xe(Re,h,.05+.1*r.r()),g,{seg:60,wander:.05,droop:.35*r.f(.4,1.6)*t.droop}),d=e.nodes,p=r.f(.75,1.2);n.tube("bark",x,y=>m*Math.pow(1-y,.6)+.002,{sides:10,vstretch:3,color:[p,p*r.f(.93,1.02),p*.9],ring:y=>{let S=y*d%1;return .16*Math.exp(-Math.pow((S<.5?S:S-1)/.07,2))}});for(let y=4;y<d;y++)for(let S=0;S<3;S++){let b=x.at((y+.02)/d),_=Xe(b.d,gt(y*2.6+S*.8+u),.75),M=g*.13*r.f(.5,1.2)*Math.sin(Math.PI*$e(y/d*.85+.1)),v=qe(r,b.p,_,M,{seg:5,wander:.3,droop:1*t.droop});n.tube("bark",v,w=>m*.12*(1-w*.7),{sides:3}),l.push(v)}}let c=Math.round(e.leaves*t.fullness*t.detail);for(let u=0;u<c;u++){if(r.r()<t.drop)continue;let h=l[u%l.length].at(G(.25,1,Math.pow(r.r(),.7))),f=Xe(h.d,At(h.d,r.f(0,6.3)),.7);f.y-=.55*t.droop,n.leaf("leaf",h.p,f.normalize(),o*.023*t.leafSize*r.f(.7,1.25),.8,1+r.n()*.1)}return{H:o}}});var Hr={H:4.4,thick:.03,clear:.2,limbs:17,branches:10,twigs:8,spread:.52,env:"round",ang0:1.2,ang1:.55,up1:.45,wander:.5,wander1:.6,leaves:17e3,leafS:.0235,flowers:5200,flowerS:.0145,flare:.6,irreg:.25,bump:.08},xf={type:"smooth",c1:"#7d6d5d",c2:"#463a31",c3:"#a08e78",depth:.05,lichen:.55,rough:.88},er=zn({a:.7,b:.3,w:.8,aspect:.95,c1:"#fdf6f3",c2:"#f7dfe2",vein:"#efcdd4",base:"#e7dfae",baseAmt:.3,rings:[{n:5,len:.5,open:.85,cup:-.35}]});at("apple","Apple","Fruit",Ht({size:1,cover:.5,g:{...Hr,fruits:90,fruitS:.021,fruitR:.55,perSpur:2,sink:.06,stalkL:.35},bark:xf,organs:{leaf:ft({aspect:.72,w:.58,a:.6,b:.75,teeth:24,serr:.018,veins:7,pet:.14,c1:"#5a7a33",c2:"#416024",vein:"#a5b878",under:"#9aa98a",y:"#cfae3a",r:"#a8742c"},{wave:.06,fold:.35}),flower:er,fruit:{kind:"fruit",skin:"apple",c1:"#a81a1c",c2:"#d9b04a",c3:"#93a83c",rough:.3,coat:.35,rad:.56,dimple:.17,dimple2:.09,taper:.16,taperP:2.2,lobes:5,lobe:.05,lobeEnd:1,lobeB:.03,depth:.015}}}));var yf=n=>ft({aspect:.6,w:.46,a:.6,b:.72,teeth:12,serr:.006,veins:9,rise:.14,pet:.09,c1:"#3f6426",c2:"#284a18",vein:"#87a04e",rough:.3,trans:.45,veinAmt:.38,evergreen:1,y:"#c9b03a",...n},{fold:.4}),_f={type:"smooth",c1:"#77705c",c2:"#4c4638",c3:"#8f886f",depth:.035,lichen:.3};at("orange","Orange","Fruit",Ht({size:1,cover:.55,evergreen:1,g:{...Hr,H:4,leaves:13e3,spread:.46,env:"round",leafS:.025,fruits:95,fruitS:.024,fruitR:.5,stalkL:.25,flowers:1100},bark:_f,twigBark:{...Tt,c1:"#6a7d3a",c2:"#4d602a"},organs:{leaf:yf(),flower:{...er,w:.42,aspect:.6,rings:[{n:5,len:.6,open:.8,cup:.2,droop:.6}]},fruit:{kind:"fruit",skin:"citrus",c1:"#e8790e",c2:"#f29a1f",c3:"#7d9430",rough:.36,coat:.15,rad:.5,dimple:.02,dimple2:.02,depth:.03}}}));at("lemon","Lemon","Fruit",Ht({size:1,cover:.5,evergreen:1,g:{...Hr,H:3.4,leaves:9500,spread:.46,leafS:.03,fruits:75,fruitS:.034,fruitR:.36,stalkL:.22,flowers:900},bark:_f,twigBark:{...Tt,c1:"#6a7d3a",c2:"#4d602a"},organs:{leaf:yf({c1:"#54772c",c2:"#3a5c1e",w:.5}),flower:{...er,w:.42,aspect:.6,base:"#b87fb0",rings:[{n:5,len:.6,open:.8,cup:.2,droop:.6}]},fruit:{kind:"fruit",skin:"citrus",c1:"#f0c81e",c2:"#f5d94a",c3:"#8fa337",rough:.38,coat:.12,rad:.37,pow:1.1,nip:.07,depth:.034,lump:.035}}}));for(let n of["orange","lemon"])Vn[n].g.twigMat="twigBark";at("cherry","Cherry","Fruit",Ht({size:1,cover:.45,g:{...Hr,H:5,env:"vase",spread:.46,leaves:9500,leafS:.026,fruits:420,fruitS:.0095,fruitR:.52,perSpur:4,stalkL:2,stalkR:.05,stalkSpread:.8},bark:Vn.blossom.bark,stalk:{...Tt,c1:"#8a9a3a",c2:"#7a7a30"},organs:{leaf:ft({aspect:.55,w:.44,a:.62,b:.8,teeth:30,serr:.017,veins:9,pet:.13,c1:"#4f7430",c2:"#385b20",y:"#dba22d",r:"#c4502a",rough:.42},{fold:.4,droop:.8}),flower:er,fruit:{kind:"fruit",skin:"skin",c1:"#8c0d18",c2:"#b51f22",c3:"#d8b04c",rough:.14,coat:.7,rad:.52,dimple:.1,suture:.04,u:16,v:12}}}));Vn.cherry.g.stalkMat="stalk";at("peach","Peach","Fruit",Ht({size:1,cover:.4,g:{...Hr,H:3.8,env:"vase",spread:.5,leaves:8500,leafS:.035,fruits:75,fruitS:.025,fruitR:.5,stalkL:.12,sink:.08},bark:{...xf,c1:"#76604f",c2:"#42322a"},organs:{leaf:ft({aspect:.3,cols:4,rows:1,w:.22,a:.6,b:.85,teeth:34,serr:.007,veins:13,pet:.06,c1:"#5b7f33",c2:"#426425",y:"#d8b13b",r:"#c06a2c"},{fold:.5,droop:1,wave:.05}),flower:{...er,c1:"#f6bfd0",c2:"#ea92b0",vein:"#d9698f"},fruit:{kind:"fruit",skin:"peach",c1:"#b8352a",c2:"#f0a848",c3:"#a9b354",rough:.85,fuzz:.55,rad:.5,dimple:.12,suture:.05,nip:.02}}}));at("olive","Olive","Fruit",Ht({size:1,cover:.4,evergreen:1,ground:"soil",g:{...Hr,H:4.6,thick:.055,clear:.17,limbs:15,leaves:15e3,leafS:.0165,wander:1.1,wander1:.8,bump:.2,flare:1.4,spread:.48,fruits:420,fruitS:.0075,fruitR:.36,stalkL:.7,stalkR:.05,perSpur:2,leafDroop:0,face:.4,tipR:.05,taper:1.2},bark:{type:"fissure",c1:"#978d7b",c2:"#4b4338",scale:7,stretch:.3,crack:.35,depth:.09,lichen:.3},organs:{leaf:ft({aspect:.25,cols:4,rows:1,w:.19,a:.55,b:.65,veins:9,pet:.04,c1:"#6b7a4f",c2:"#4e5f3a",vein:"#a9b28e",under:"#b9c2ae",bloom:.18,rough:.5,trans:.3,veinAmt:.3},{fold:.5,droop:.2}),fruit:{kind:"fruit",skin:"skin",c1:"#33202e",c2:"#4d2f3d",c3:"#7d8a35",rough:.3,coat:.2,bloom:.35,rad:.36,u:12,v:10}}}));at("banana","Banana","Fruit",{ground:"soil",size:1,cover:.3,evergreen:1,g:{H:2.6,r:.13,leaves:11,leafL:2.1,hands:8,fingers:14},bark:{type:"stem",c1:"#8f9a4b",c2:"#6d6a35",c3:"#5b3a22",rough:.5,depth:.05,scale:5},stem:{...Tt,c1:"#93a64c",c2:"#7b9340",c3:"#8a9a45"},organs:{leaf:ft({aspect:.36,cols:4,rows:1,w:.28,a:.28,b:.3,veins:46,rise:.05,pet:0,veinW:.006,ribW:5,ret:10,nx:8,ny:26,c1:"#6f9434",c2:"#517a26",vein:"#a9bd62",y:"#c9a93c",r:"#8c6a30",rough:.4,trans:.95,veinAmt:.4,wear:.8},{droop:1.5,fold:.5,cup:-.12,wave:.02,waveN:6}),fruit:{kind:"fruit",skin:"banana",c1:"#e6b822",c2:"#e6b822",c3:"#7f9c36",rough:.5,rad:.115,pow:.5,bend:1,lobes:5,lobe:.1,lobeP:1,taper:.1,lump:.01,nip:.03},bud:{kind:"fruit",skin:"husk",c1:"#6b1f33",c2:"#4b1529",c3:"#6b1f33",rough:.5,rad:.3,taper:.75,taperP:1.4,bloom:.3}},grow(n,e,t,i){let{rng:r}=n,s=t.growth,o=e.H*G(.25,1,s)*t.size,a=e.r*G(.5,1,s)*t.size,l=qe(r,i.clone(),Xe(Re,gt(r.f(0,6.3)),.06),o,{seg:12,wander:.06});n.tube("bark",l,h=>a*G(1,.52,h),{sides:18,flare:.25,bump:.06,reps:1,vstretch:2});let c=Math.round(e.leaves*$e(t.fullness,.4,1.8)*G(.6,1,s)),u=e.leafL*G(.5,1,s)*t.size*t.leafSize;for(let h=0;h<c;h++){let f=h/c,g=h*2.5+r.n()*.2,m=l.at(1).p,x=Xe(Re,gt(g),G(.1,1,f)),d=qe(r,m,x,u*.22,{seg:5,wander:.05,droop:.5*t.droop});n.tube("stem",d,S=>a*.28*(1-S*.45),{sides:7});let p=d.at(1),y=q(0,1,0).addScaledVector(gt(g),-.5);n.put("leaf",p.p,p.d,y,u*r.f(.85,1.1),1+(f>.85?.08:0))}if(t.fruit>.02&&s>.45){let h=r.f(0,6.3),f=qe(r,l.at(1).p,Xe(Re,gt(h),.75),o*.55*t.fruitSize**.5,{seg:16,wander:.03,droop:1.9});n.tube("stem",f,x=>a*.26*(1-x*.5),{sides:9});let g=Math.round(e.hands*Math.min(1.5,t.fruit)),m=.2*t.size*t.fruitSize;for(let x=0;x<g;x++){let d=f.at(G(.42,.84,x/g)),p=Math.round(e.fingers*G(1,.65,x/g));for(let y=0;y<p;y++){let S=At(d.d,y/p*6.283+x),b=Xe(S,Re,.15+.2*(y%2));n.put("fruit",d.p.clone().addScaledVector(S,a*.18),b,At(b,0).cross(b).dot(Re)>0?q().crossVectors(Re,b).normalize():q().crossVectors(Re,b).normalize(),m*r.f(.88,1.08)*G(1,.75,x/g),1+r.n()*.04)}}n.put("bud",f.at(1).p,f.at(1).d,Re,.24*t.size,1)}return{H:o+u*.7}}});at("grape","Grape vine","Fruit",{ground:"soil",size:1,cover:.35,g:{H:1.7,leaves:420,fruits:13},bark:{type:"fissure",c1:"#7a6450",c2:"#33261d",scale:8,stretch:.14,crack:.45,depth:.1,rough:.95},stem:{...Tt,c1:"#93803f",c2:"#6f7a35",c3:"#8a5a35"},post:{type:"fissure",c1:"#8f8370",c2:"#544a3d",scale:14,stretch:.08,crack:.2,depth:.03},organs:{leaf:ft({type:"palmate",aspect:1.15,n:5,fan:1.85,fall:.32,web:.72,w:.56,a:.7,b:.6,teeth:8,serr:.045,veins:6,rise:.22,pet:.24,nx:4,ny:6,c1:"#688636",c2:"#4a6b27",y:"#d6b03a",r:"#a5342a",br:"#6b3a22",bulge:.7,rough:.5,under:"#a2ae8a"},{wave:.07,droop:.6}),fruit:{kind:"cluster",form:"bunch",skin:"skin",n:64,size:.16,r:.25,c1:"#2e1838",c2:"#49203f",c3:"#8ea044",rough:.3,bloom:.75,coat:0,trans:.2,unit:{rad:.47,u:12,v:9}}},grow(n,e,t,i){let{rng:r}=n,s=t.growth,o=t.size,a=e.H*o,l=a*.52,c=1.15*o*t.spread;for(let x of[-1,1])n.tube("post",qe(r,i.clone().add(q(x*c*1.02,-.1,0)),Re,a*1.08+.1,{seg:6,wander:.02}),()=>.035*o,{sides:9,bump:.05});for(let x of[l,a*.75,a])n.tube("post",qe(r,i.clone().add(q(-c*1.02,x,0)),q(1,0,0),c*2.04,{seg:8,wander:0}),()=>.0016*o,{sides:4,color:[.5,.5,.55]});let u=qe(r,i.clone(),Re,l,{seg:14,wander:.5,freq:.9});n.tube("bark",u,x=>.036*o*G(1,.7,x)*G(.4,1,s),{sides:14,flare:.5,bump:.22,reps:1});let h=u.at(1).p,f=[];for(let x of[-1,1]){let d=qe(r,h,q(x,.15,0),c*.95*G(.4,1,s),{seg:12,wander:.18});n.tube("bark",d,y=>.02*o*(1-.5*y),{sides:9,bump:.2});let p=Math.round(8*t.branching);for(let y=0;y<p;y++){let S=d.at((y+.6)/p),b=qe(r,S.p,q(r.n()*.2,1,r.n()*.3),(a-l)*r.f(.9,1.35)*G(.4,1,s),{seg:12,wander:.35,droop:.4*t.droop,up:.3});n.tube("stem",b,_=>.0055*o*(1-_*.6),{sides:5}),f.push(b)}}let g=Math.round(e.leaves*t.fullness*G(.4,1,s));for(let x=0;x<g;x++){if(r.r()<t.drop)continue;let d=f[x%f.length],p=d.at(r.r()),y=q(r.n()*.4,.1,r.sign()).normalize(),S=y.clone().add(q(0,-.6*t.droop,0)).normalize();n.put("leaf",p.p,S,y.clone().multiplyScalar(.6).add(q(r.n()*.3,.8,0)),.155*o*t.leafSize*r.f(.6,1.15),1+r.n()*.08)}let m=Math.round(e.fruits*t.fruit*Kt(.4,.8,s));for(let x=0;x<m;x++){let d=f[x%f.length],p=d.at(r.f(.04,.14)),y=.19*o*t.fruitSize*r.f(.8,1.15),S=(x%2?1:-1)*r.f(.05,.1)*o,b=p.p.clone().add(q(r.n()*.03*o,-.03*o,S));n.tube("stem",qe(r,p.p,b.clone().sub(p.p),b.distanceTo(p.p),{seg:3,wander:.1}),()=>.0025*o,{sides:4}),n.put("fruit",b,q(0,-1,0),r.dir(),y,1)}return{H:a}}});at("blueberry","Blueberry","Fruit",Ht({size:1,cover:.45,g:{H:1.2,stems:7,stemLean:.5,thick:.017,clear:.22,limbs:11,branches:5,twigs:5,spread:.3,env:"oval",leaves:3600,leafS:.042,fruits:260,fruitS:.017,fruitR:.52,perSpur:6,stalkL:.8,stalkR:.07,stalkSpread:1.2,sides:9,reps:1,flare:.2,wander:.4},bark:{type:"smooth",c1:"#7b5a44",c2:"#4c372b",c3:"#96785f",depth:.02},twigBark:{...Tt,c1:"#8a8a48",c2:"#7a5038",c3:"#8c4a38"},organs:{leaf:ft({aspect:.56,w:.44,a:.65,b:.65,veins:7,pet:.05,c1:"#587a3a",c2:"#3f5f2a",bloom:.1,y:"#d39a2f",r:"#a82d20",edge:"#8a4438",edgeAmt:.25},{fold:.4}),fruit:{kind:"fruit",skin:"berry",c1:"#2f3e78",c2:"#1d2450",c3:"#9aa95c",bloom:.85,rough:.5,rad:.53,dimple2:.16,u:14,v:12,trans:0}}}));Vn.blueberry.g.twigMat="twigBark";at("strawberry","Strawberry","Fruit",{ground:"soil",size:1,cover:.5,g:{leaves:26,H:.2,fruits:11},stem:{...Tt,c1:"#93a24a",c2:"#738a38",c3:"#a5574a"},organs:{leaf:ft({type:"pinnate",aspect:1.5,pairs:1,tip:.82,leaflet:.74,petW:.03,pf:.01,ang:1.15,close:0,lo:.5,alt:0,sp:.001,w:.74,a:.62,b:.32,teeth:11,serr:.06,veins:8,rise:.26,pet:.04,nx:6,ny:6,c1:"#5b8232",c2:"#3f6723",vein:"#9db56c",y:"#d2a93a",r:"#a63a28",bulge:.9,rough:.52,depth:.016},{fold:.3,wave:.05}),flower:{...er,w:.92,aspect:1.05,rings:[{n:5,len:.5,open:.9,cup:.2}]},disc:{kind:"fruit",skin:"husk",c1:"#d8b02a",c2:"#b88a1e",rad:.9,rough:.9,u:12,v:8},fruit:{kind:"fruit",skin:"strawberry",c1:"#c0141c",c2:"#d9332a",c3:"#e8d9a8",rough:.24,coat:.5,rad:.44,pow:.85,taper:.55,taperP:1.7,dimple:.06,lump:.06,depth:.035},calyx:{...zn({w:.36,a:.7,b:.9,aspect:.5,c1:"#6d9438",c2:"#527a28",vein:"#9ab564",veinAmt:.4}),rings:[{n:9,len:.42,open:1.12,droop:-.5,r:.04,jit:2}]}},grow(n,e,t,i){let{rng:r}=n,s=t.growth,o=t.size,a=Math.round(e.leaves*t.fullness*G(.3,1,s));for(let h=0;h<a;h++){let f=(h+.5)/a,g=Xe(Re,gt(h*ot),G(.1,1.15,Math.sqrt(f))*t.spread),m=qe(r,i.clone().addScaledVector(gt(h*ot),.012*o),g,e.H*o*r.f(.75,1.15)*G(.4,1,s),{seg:7,wander:.12,droop:.5*f*t.droop}),x=m.at(1);n.tube("stem",m,()=>.0024*o,{sides:5});let d=q(x.d.x,.15,x.d.z).normalize();n.put("leaf",x.p,d.add(q(0,-.15*t.droop,0)),q(r.n()*.2,1,r.n()*.2),.095*o*t.leafSize*r.f(.7,1.12)*G(.6,1,s),1+r.n()*.08)}let l=Math.round(e.fruits*t.fruit*G(.3,1,s)),c=[];for(let h=0;h<l*6&&c.length<l;h++){let f=r.f(0,6.3),g=r.f(.2,.3)*o,m=.042*o*t.fruitSize*r.f(.65,1.15),x=i.clone().addScaledVector(gt(f),g).add(q(0,m*.75,0));if(c.some(b=>b.distanceTo(x)<m*1.2))continue;c.push(x);let d=qe(r,i.clone().add(q(0,.01,0)),Xe(Re,gt(f),.5),g*1.35,{seg:10,wander:.1,droop:1.3}),p=x.clone().sub(d.pts[10]);d.pts.forEach((b,_)=>b.addScaledVector(p,(_/10)**2)),n.tube("stem",d,()=>.0017*o,{sides:5});let y=gt(f).add(q(0,-.55,0)).normalize(),S=r.dir();n.put("fruit",x,y,S,m,1),n.put("calyx",x.clone().addScaledVector(y,m*.04),y.clone(),S,m*1.15,1)}let u=Math.round(9*t.bloom);for(let h=0;h<u;h++){let f=h*ot,g=qe(r,i,Xe(Re,gt(f),.5),.2*o,{seg:6,wander:.2}),m=g.at(1);n.tube("stem",g,()=>.0015*o,{sides:4}),n.put("flower",m.p,m.d.lerp(Re,.5),gt(f),.034*o,1),n.put("disc",m.p.clone().add(q(0,-.002*o,0)),Re,gt(f),.008*o,1)}return{H:e.H*o}}});var tr={stems:1,clear:.12,limbs:11,branches:5,twigs:3,spread:.42,env:"oval",thick:.013,sides:10,reps:1,flare:.15,bump:.03,wander:.35,bark:1,slender:.02,taper:.7,tipR:.25,twigR:.02,leafAng:1.1,leafDroop:.9},bf=(n,e,t,i)=>(e.stake&&n.tube("post",qe(n.rng,i.clone().add(q(.06*t.size,-.05,.03)),Re,e.H*1.12*t.size,{seg:5,wander:.01}),()=>.011*t.size,{sides:8}),Qi(n,e,t,i)),Mf={type:"fissure",c1:"#b39a6d",c2:"#8a7146",scale:12,stretch:.06,crack:.15,depth:.02},nr=n=>({...zn({w:.3,a:.6,b:.9,aspect:.45,c1:"#5f8a34",c2:"#477024",vein:"#8aa858",veinAmt:.4,rings:[{n:5,len:.5,open:1,droop:-.6,r:.02,jit:2}]}),...n});at("tomato","Tomato","Vegetables",{ground:"soil",size:1,cover:.3,grow:bf,g:{...tr,H:1.5,stake:1,thick:.009,branches:2.5,twigs:2,limbs:17,spread:.2,env:"column",leaves:105,leafS:.15,leaf0:.25,fruits:34,fruitS:.052,fruitR:.5,perSpur:4,stalkL:.45,stalkR:.035,stalkSpread:.8,calyx:1,sink:-0,flowers:24,flowerS:.016},bark:{...Tt,c1:"#7d9a45",c2:"#5e7f33"},post:Mf,organs:{leaf:ft({type:"pinnate",aspect:.95,pairs:3,leaflet:.4,tip:.4,pf:.4,lo:.35,ang:1.05,w:.5,a:.6,b:.75,teeth:5,serr:.13,wob:.08,veins:6,rise:.22,pet:.14,nx:5,ny:7,c1:"#5f8436",c2:"#416525",vein:"#96ad62",y:"#cdb03d",r:"#a37a35",bulge:.8,rough:.62,depth:.014},{droop:1.1,wave:.06}),flower:zn({w:.3,a:.5,b:.9,aspect:.45,c1:"#efc929",c2:"#dfae1c",vein:"#c99a18",rings:[{n:5,len:.5,open:1.1,droop:-.5}]}),calyx:nr(),fruit:{kind:"fruit",skin:"skin",c1:"#c4201a",c2:"#d63b20",c3:"#8fa548",rough:.13,coat:.75,rad:.55,dimple:.1,dimple2:.04,lobes:6,lobe:.05,flat:.92,u:28}}});at("pepper","Bell pepper","Vegetables",Ht({ground:"soil",size:1,cover:.4,g:{...tr,H:.75,thick:.018,stems:1,clear:.3,limbs:9,branches:5,twigs:3,spread:.42,env:"vase",leaves:260,leafS:.15,fruits:8,fruitS:.135,fruitR:.42,stalkL:.22,stalkR:.05,sink:.07,calyx:1,calyxS:.5},bark:{...Tt,c1:"#74963f",c2:"#557a2c"},organs:{leaf:ft({aspect:.62,w:.5,a:.68,b:.95,veins:7,rise:.2,pet:.14,nx:4,ny:6,c1:"#4e7b2c",c2:"#35601c",vein:"#8fac55",rough:.36,bulge:.75,y:"#cbb03e",r:"#a07a34"},{droop:1,fold:.3,wave:.05}),calyx:nr({w:.5,rings:[{n:6,len:.2,open:1,r:0,droop:.5}]}),fruit:{kind:"fruit",skin:"skin",c1:"#c01a14",c2:"#cc2a16",c3:"#3f7a26",rough:.13,coat:.8,rad:.43,pow:.55,flat:.8,dimple:.13,dimple2:.1,lobes:4,lobe:.16,lobeP:1.6,lobeB:.05,taper:.2,lump:.04,u:36,v:24}}}));at("chili","Chili","Vegetables",Ht({ground:"soil",size:1,cover:.4,g:{...tr,H:.65,thick:.017,clear:.25,limbs:11,branches:6,twigs:4,spread:.48,env:"vase",leaves:480,leafS:.1,fruits:46,fruitS:.12,fruitR:.1,stalkL:.3,stalkR:.022,calyx:1},bark:{...Tt,c1:"#74963f",c2:"#557a2c"},organs:{leaf:ft({aspect:.5,w:.38,a:.65,b:.95,veins:7,pet:.14,nx:4,ny:5,c1:"#528030",c2:"#386320",vein:"#8fac55",rough:.4},{droop:1,fold:.3}),calyx:nr({w:.6,rings:[{n:5,len:.11,open:.75,r:0,droop:.5}]}),fruit:{kind:"fruit",skin:"skin",c1:"#c21712",c2:"#d6301a",c3:"#4b8428",rough:.12,coat:.8,rad:.1,pow:.55,taper:.88,taperP:1.5,bend:.7,lump:.05,u:14,v:20}}}));at("aubergine","Eggplant","Vegetables",Ht({ground:"soil",size:1,cover:.4,g:{...tr,H:.85,thick:.02,clear:.2,limbs:9,branches:4,twigs:3,spread:.45,leaves:130,leafS:.23,fruits:7,fruitS:.22,fruitR:.27,stalkL:.22,stalkR:.035,calyx:1,flowers:7,flowerS:.05},bark:{...Tt,c1:"#6a5a6a",c2:"#5d7a3a",c3:"#4a3550"},organs:{leaf:ft({aspect:.8,w:.62,a:.62,b:.72,lobe:.16,lobes:3.2,veins:7,rise:.2,pet:.16,nx:5,ny:7,c1:"#6d8a4a",c2:"#4f6e35",vein:"#8a7a92",veinAmt:.55,rough:.72,bulge:.9,y:"#cbb04a"},{droop:1,wave:.07}),flower:zn({w:.6,a:.7,b:.6,aspect:.7,c1:"#a77cc4",c2:"#8658a8",vein:"#6b4090",rings:[{n:5,len:.5,open:.9}]}),calyx:nr({w:.55,aspect:.6,c1:"#5a7a3a",c2:"#58406a",rings:[{n:5,len:.3,open:.62,r:.05,droop:.5,cup:-.4}]}),fruit:{kind:"fruit",skin:"skin",c1:"#1e0d28",c2:"#2e1338",c3:"#7a5a86",rough:.12,coat:.85,rad:.28,pear:.42,pow:.75,bend:.25,ripeFix:1}}}));var Dc=(n,e,t,i)=>{let{rng:r}=n,s=t.growth,o=t.size,a=Math.max(2,Math.round(e.runners*t.branching)),l=[];for(let m=0;m<a;m++){let x=qe(r,i.clone().add(q(0,.03*o,0)),Xe(Re,gt(m/a*6.283+r.n()*.2),1.35),e.reach*o*t.spread*G(.25,1,s)*r.f(.75,1.15),{seg:26,wander:e.wander??1.1,freq:.35,droop:3,floor:.018*o});n.tube("stem",x,d=>(e.r??.008)*o*(1-.5*d),{sides:7}),l.push(x)}n.foot||=.035*o*G(.5,1,s);let c=Math.round(e.fruits*t.fruit*Kt(.25,.8,s)),u=[],h=e.fruitS*o*t.fruitSize*G(.35,1,Kt(.2,1,s));for(let m=0;m<c*24&&u.length<c;m++){let x=l[(u.length+(m>>3))%a].at(r.f(e.f0??.3,e.f1??.75)),d=h*(u.length?r.f(.62,1):r.f(1,1.12)),p=d*e.fruitR,y=At(Re,r.f(0,6.3)),S=x.p.clone().addScaledVector(y,p*1.05);if(S.y=0,!(u.some(b=>b.p.distanceTo(S)<(b.R+p)*1.12)||S.distanceTo(i)<p*1.1))if(u.push({p:S,R:p}),n.rest(S,p*(e.lay?.82:.8)),e.lay){let b=At(Re,r.f(0,6.3)),_=S.clone().addScaledVector(b,-d*.5);_.y=p*.86,n.put("fruit",_,b,Re,d,1)}else{let b=S.clone();b.y=d*(e.sit??.9);let _=q(r.n()*.1,-1,r.n()*.1).normalize();n.put("fruit",b,_,r.dir(),d,1);let M=qe(r,b.clone().addScaledVector(_,d*(e.stalkIn??.1)),q(r.n()*.5,1,r.n()*.5),d*(e.stalkL??.32),{seg:6,wander:.5,pull:At(Re,1).multiplyScalar(.8)});n.tube("stalk",M,v=>d*(e.stalkR??.055)*(1+.9*Math.exp(-v*7)),{sides:8,bump:.15})}}let f=Math.round(e.leaves*t.fullness*G(.3,1,s)),g=e.leafS*o*t.leafSize*G(.6,1,s);for(let m=0;m<f;m++){let x=l[m%a].at(.03+.97*r.r()),d=e.leafH*o*r.f(.45,1.15)*G(.5,1,s),p=Xe(Re,At(Re,r.f(0,6.3)),.35),y=qe(r,x.p,p,d,{seg:6,wander:.15}),S=y.at(1),b=At(Re,r.f(0,6.3)),_=g*r.f(.55,1.12),M=q(),v=()=>(M.copy(S.p).addScaledVector(b,_*.5),u.some(w=>Math.hypot(w.p.x-M.x,w.p.z-M.z)<w.R+_*.3||Math.hypot(w.p.x-S.p.x,w.p.z-S.p.z)<w.R*.9));if(v()){let w=u.reduce((T,C)=>C.p.distanceTo(S.p)<T.p.distanceTo(S.p)?C:T),D=S.p.clone().sub(w.p).setY(0);if(D.lengthSq()>1e-6&&(b=D.normalize()),v())continue}n.tube("stem",y,()=>.0042*o,{sides:5}),n.put("leaf",S.p,b.add(q(0,-.12,0)),q(r.n()*.28,1,r.n()*.28),_,1+r.n()*.08)}if(e.flowers&&t.bloom>0)for(let m=0,x=Math.round(e.flowers*t.bloom);m<x;m++){let d=l[m%a].at(r.f(.1,.85)),p=qe(r,d.p,Xe(Re,At(Re,r.f(0,6.3)),.3),e.leafH*o*r.f(.9,1.3)*G(.5,1,s),{seg:4,wander:.15}),y=p.at(1);n.tube("stem",p,()=>.003*o,{sides:4}),n.put("flower",y.p,y.d.lerp(Re,.4).normalize(),gt(m),e.flowerS*o,1)}return{H:e.leafH*1.5*o,W:e.reach*o*t.spread*G(.25,1,s)}};at("pumpkin","Pumpkin","Vegetables",{ground:"soil",size:1,cover:.5,grow:Dc,leaves:60,g:{runners:5,reach:1.15,leaves:104,leafH:.24,leafS:.33,fruits:3,fruitS:.42,fruitR:.62,f0:.32,f1:.6,flowers:9,flowerS:.17},stem:{...Tt,c1:"#86a04a",c2:"#688637"},stalk:{...Tt,c1:"#7d8a4a",c2:"#5d6a35",depth:.08},organs:{leaf:ft({type:"palmate",aspect:1.2,n:5,fan:2.1,fall:.25,web:.82,w:.68,a:.7,b:.45,teeth:9,serr:.025,veins:6,rise:.22,pet:.04,nx:8,ny:8,c1:"#5e8536",c2:"#426825",vein:"#a9bb78",bulge:.9,rough:.7,y:"#cfb042",r:"#93733a",depth:.014,mottle:.9},{cup:.25,wave:.06,fold:.1,droop:.35}),fruit:{kind:"fruit",skin:"pumpkin",ribs:11,c1:"#d9660f",c2:"#e88a24",c3:"#6b8232",rough:.34,coat:.15,rad:.66,dimple:.14,dimple2:.08,lobes:11,lobe:.13,lobeP:1.4,flat:.9,lump:.06,u:88,v:30,depth:.03}}});at("watermelon","Watermelon","Fruit",{ground:"soil",size:1,cover:.4,grow:Dc,leaves:64,g:{runners:6,reach:1.15,leaves:150,leafH:.12,leafS:.23,fruits:3,fruitS:.46,fruitR:.42,lay:1,f0:.35,f1:.65,flowers:10,flowerS:.07},stem:{...Tt,c1:"#8aa352",c2:"#6c8a3c"},organs:{leaf:ft({type:"pinnate",aspect:1,pairs:2,leaflet:.48,tip:.5,pf:.3,lo:.4,ang:1,w:.52,a:.8,b:.45,lobe:.5,lobes:2.7,veins:5,pet:.06,nx:6,ny:6,c1:"#6d8d4c",c2:"#4f7136",vein:"#aabd86",rough:.66,bulge:.7,bloom:.1},{wave:.07}),fruit:{kind:"fruit",skin:"melon",ribs:11,c1:"#9fb866",c2:"#234a1c",c3:"#8fae58",rough:.28,coat:.3,rad:.4,dimple:.03,u:40,v:28,depth:.012,ripeFix:1}}});var ir=(n,e,t,i)=>{let{rng:r}=n,s=t.growth,o=t.size,a=Math.round(e.leaves*t.fullness*G(.4,1,s)),l=e.leafS*o*t.leafSize*G(.4,1,s),c=e.late?[0,0,.1,.72,1][(t.stage??5)-1]:1,u=(e.root??0)*o*G(.3,1,s)*t.fruitSize;e.rise&&(i=i.clone().setY(u*(e.rootUp??.3)*e.rise*c));for(let h=0;h<a;h++){let f=(h+.5)/a,g=h*ot+r.n()*.12,m=gt(g),x=G(e.in??.1,e.outA??1.35,Math.pow(f,e.openP??.8))*G(1,t.spread,.6)+r.n()*.05,d=Xe(Re,m,x),p=q(0,Math.sin(x),0).addScaledVector(m,-Math.cos(x)),y=l*G(e.inS??.5,1,Math.pow(f,.6))*r.f(.9,1.1),S=i.clone().addScaledVector(m,(e.crown??.02)*o*Math.sqrt(f)).add(q(0,(e.lift??.02)*o*(1-f)+.004*o,0));if(e.petiole){let b=qe(r,S,Xe(Re,m,x*.7),e.petiole*o*G(.4,1,s)*r.f(.7,1.15),{seg:8,wander:.1,droop:.35*f*t.droop}),_=b.at(1);n.tube("stem",b,v=>(e.petR??.003)*o*(1-v*.45),{sides:7});let M=_.d.clone().lerp(m,.35).normalize();n.put("leaf",_.p,M,Re.clone().addScaledVector(m,-.3).add(r.dir().multiplyScalar(.15)),y,1+r.n()*.06)}else n.put(e.inner&&f<e.inner?"heart":"leaf",S,d,p,y,1+(1-f)*(e.pale??.15)+r.n()*.04)}if(e.root){let h=e.root*o*G(.3,1,s)*t.fruitSize;e.foot&&(n.foot||=h*e.foot,n.rise||=h*(e.rootUp??.3)*c),n.put("fruit",i.clone().setY(h*(e.rootUp??.3)*c),q(0,-1,0),q(1,0,0),h,1)}if(e.heads&&t.bloom>0)for(let h=0;h<e.heads*t.bloom;h++);return{H:l*1.1+(e.petiole??0)*o,W:l*.8}};at("lettuce","Lettuce","Vegetables",{ground:"soil",size:1,cover:.35,grow:ir,g:{leaves:34,leafS:.17,in:.04,outA:1.12,inS:.72,crown:.012,openP:.85},organs:{leaf:ft({aspect:.95,w:.85,a:.55,b:.28,wob:.13,frill:.28,veins:7,rise:.26,pet:0,nx:24,ny:36,c1:"#7a9c38",c2:"#588228",vein:"#cfdba0",base:"#dbe3b0",baseAmt:.75,edge:"#6a3a2c",edgeAmt:.28,ribW:4,bulge:1,depth:.02,trans:.95,rough:.42,ret:26,wear:.7,veinAmt:.45},{wave:.15,waveN:6,crest:.032,cup:.25,droop:.6,fold:.05})}});at("cabbage","Cabbage","Vegetables",{ground:"soil",size:1,cover:.3,grow:(n,e,t,i)=>{let r=ir(n,e,t,i),s=t.size*G(.35,1,t.growth),o=.1*s*t.fruitSize,a=9;for(let l=0;l<a;l++){let c=gt(l*ot),u=l/a;n.put("heart",i.clone().add(q(0,.03*s,0)),Xe(Re,c,.1*(u-.5)),c.clone().negate(),o*2.2*G(.93,1.05,u),1.05)}return n.put("fruit",i.clone().add(q(0,.045*s,0)),Re,q(1,0,0),o*1.72,1),r},g:{leaves:15,leafS:.3,in:.75,outA:1.35,inS:.7,crown:.05,pale:.1,openP:1},organs:{leaf:ft({aspect:1,w:.9,a:.5,b:.3,wob:.06,veins:7,rise:.26,pet:0,nx:10,ny:12,c1:"#6f9060",c2:"#557a4c",vein:"#cbd8b8",base:"#c5d3b0",baseAmt:.5,ribW:4.5,veinW:.015,bulge:.9,bloom:.42,depth:.02,rough:.5,ret:30,veinAmt:.7,wear:1.3},{cup:.55,wave:.06,waveN:3,droop:.7}),heart:ft({aspect:1,w:.94,a:.45,b:.25,wob:.03,veins:7,rise:.26,pet:0,nx:9,ny:12,c1:"#a5bd7c",c2:"#88a866",vein:"#dfe6c6",base:"#d5dfb8",baseAmt:.5,ribW:4,veinW:.013,bulge:.8,bloom:.25,depth:.018,rough:.46,ret:26,veinAmt:.7,wear:.3},{ball:1}),fruit:{kind:"fruit",skin:"skin",c1:"#a9bf80",c2:"#9ab56f",c3:"#a9bf80",rough:.5,rad:.5}}});at("carrot","Carrot","Vegetables",{ground:"soil",size:1,cover:.2,grow:ir,g:{leaves:15,leafS:.24,petiole:.15,petR:.0034,in:.06,outA:.5,lift:.001,crown:.02,root:.27,rootUp:.25,late:1,rise:.86,foot:.15},stem:{...Tt,c1:"#7fa040",c2:"#628633"},organs:{leaf:ft({type:"pinnate",aspect:.85,pairs:6,leaflet:.42,tip:.2,pf:.55,lo:.3,ang:.9,close:.3,pet:.02,petW:.009,w:.3,a:.6,b:.8,sub:{type:"pinnate",pairs:4,leaflet:.27,tip:.26,pf:.5,ang:.8,w:.36,a:.5,b:.9,petW:.03,sub:{pairs:2,leaflet:.5,tip:.46,ang:.75,w:.3,petW:.06,a:.5,b:.9}},nx:5,ny:8,c1:"#5c8a34",c2:"#447024",rough:.55,wear:.5},{droop:1.1,fold:.2}),fruit:{kind:"fruit",skin:"banana",c1:"#e0700f",c2:"#e88a2c",c3:"#e0700f",rough:.5,rad:.15,pow:.42,taper:.93,taperP:1.2,dimple:.02,lump:.03,ripeFix:1,ribs:60,u:24,v:26,low:{u:8,v:6}}}});Object.assign(Vn.carrot.organs.fruit,{skin:"root",c1:"#e8720e",c2:"#e8720e",c3:"#7d8a2c"});at("beet","Beetroot","Vegetables",{ground:"soil",size:1,cover:.3,grow:ir,g:{leaves:14,leafS:.21,petiole:.12,petR:.0052,in:.1,outA:.82,crown:.016,root:.115,rootUp:.64,late:1,rise:.9,foot:.42},stem:{...Tt,c1:"#a3244a",c2:"#7d1838",c3:"#b8456a",rough:.4},organs:{leaf:ft({aspect:.66,w:.52,a:.62,b:.55,wob:.09,veins:8,rise:.2,pet:.05,petW:.035,ribW:3.4,veinW:.013,nx:7,ny:10,c1:"#4e7a30",c2:"#35591f",vein:"#a82a50",veinAmt:.95,bulge:1,rough:.34,depth:.018,edge:"#6a2436",edgeAmt:.3},{wave:.11,waveN:3,droop:.8}),fruit:{kind:"fruit",skin:"husk",c1:"#6d1f38",c2:"#4b1a28",c3:"#6d1f38",rough:.75,rad:.48,taper:.5,taperP:3,nip:.12,ripeFix:1}}});var wf=(n,e,t,i,r={})=>{let{rng:s}=n,o=t.growth,a=e.H*G(.18,1,o)*t.size*s.f(.9,1.08),l=qe(s,i.clone(),Xe(Re,gt(s.f(0,6.3)),.05*s.f(.3,1.6)),a,{seg:e.seg??20,wander:e.wander??.05,droop:(e.bow??.06)*t.droop}),c=f=>e.r*t.size*G(.55,1,o)*G(1,e.tip??.4,f),u=Math.round(e.leaves*$e(t.fullness,.4,1.7)*G(.5,1,o)),h=2.6+s.n()*.35;n.tube("stem",l,c,{sides:e.sides??12,reps:1,vstretch:3,ring:e.nodes?f=>{let g=f*u%1;return .13*Math.exp(-Math.pow((g<.5?g:g-1)/.06,2))}:null});for(let f=0;f<u;f++){let g=G(e.l0??.08,e.l1??.86,f/u),m=l.at(g),x=gt(h+f*Math.PI+s.n()*(e.az??.35)),d=Math.sin(Math.PI*$e(G(.28,.88,f/u))),p=Xe(m.d,x,(e.open??.5)+s.n()*.1);n.put("leaf",m.p.clone().addScaledVector(x,c(g)*.55),p,q(0,.5,0).addScaledVector(x,-1),a*e.leafL*d*t.leafSize*s.f(.88,1.1),(f<2&&t.wear>.1?1.15:1)+s.n()*.06)}return{t:l,H:a,R:c,az:h,n:u}};at("corn","Corn","Crops",{ground:"soil",size:1,cover:.15,spacing:.42,strips:["husk"],g:{H:2.2,r:.018,leaves:14,leafL:.5,open:.6,ears:2.5,nodes:1,l0:.05,l1:.84},stem:{...Tt,c1:"#8ba447",c2:"#6c8a36",c3:"#8a4a50"},silk:{...Tt,c1:"#b8863c",c2:"#7a4a24",c3:"#c9a45a"},organs:{leaf:ft({aspect:.21,cols:4,rows:1,w:.18,a:.22,b:.7,parallel:13,pet:0,ribW:2.6,veinW:.005,nx:6,ny:32,c1:"#5f8a34",c2:"#457126",vein:"#b4c684",y:"#cdb45a",r:"#b0925a",br:"#8f7850",rough:.5,ret:8,trans:.8,wear:.7},{droop:2.5,wave:.018,waveN:5,fold:.5,twist:.5}),husk:ft({aspect:.42,w:.36,a:.32,b:.5,parallel:14,pet:0,nx:6,ny:10,c1:"#93aa58",c2:"#7a9645",vein:"#bccb8a",y:"#d1bd7c",r:"#c4ab72",rough:.6,ret:6,veinAmt:.5},{cup:-.95,droop:.12,wave:.01,twist:.05}),fruit:{kind:"fruit",skin:"corn",ribs:16,c1:"#f4c526",c2:"#f9dc62",c3:"#f3e3a0",rough:.24,coat:.3,rad:.2,pow:.42,taper:.45,taperP:2.6,low:{u:8,v:6},lump:.01,u:48,v:34,depth:.05,ripeFix:1},tassel:{kind:"cluster",form:"ear",skin:"husk",n:60,size:.055,ranks:2,r:0,splay:.3,curve:.5,c1:"#c9a95c",c2:"#a8804a",c3:"#a9a94c",rough:.8,unit:{rad:.2,u:5,v:4}}},grow(n,e,t,i){let{rng:r}=n,s=wf(n,e,t,i),o=t.growth,a=t.size,l=s.t.at(1);if(o>.5)for(let h=0;h<9;h++){let f=s.t.at(.93+.07*(h/9));n.put("tassel",f.p,Xe(f.d,gt(h*ot),h===8?0:.42+r.n()*.1),gt(h),.24*a*r.f(.75,1.1)*(h===8?1.3:1),1)}let c=o>.55?Math.max(t.fruit>.2?1:0,Math.round(Math.max(2,e.ears+r.n()*.2)*Math.min(2,t.fruit))):0,u=t.stage==null||t.stage>4;for(let h=0;h<c;h++){let f=s.t.at(.56-h*(c>3?.09:.12)),g=gt(s.az+h*2.3+.3),m=Xe(Re,g,.5),x=.33*a*t.fruitSize*Kt(.4,.9,o),d=f.p.clone().addScaledVector(g,.03*a),p=t.peel??(u?r.f(.75,1):0);n.put("fruit",d.clone().addScaledVector(m,x*.06),m,r.dir(),u?x:x*.7,1);let y=8;for(let S=0;S<y;S++){let b=At(m,S*6.2832/y+S%2*.2),_=p*(S%2?1.05:.72);n.put("husk",d.clone().addScaledVector(b,.02*a),Xe(m,b,.06+_*.95),b.clone().multiplyScalar(-1).addScaledVector(m,_),x*(u?S%2?.78:.66:1.25)*r.f(.93,1.05),1)}for(let S=0;S<26;S++)n.tube("silk",qe(r,d.clone().addScaledVector(m,x*1.03),Xe(m,At(m,S*ot),.25),x*.42,{seg:6,wander:.7,droop:1.6}),()=>7e-4*a,{sides:3})}return{H:s.H*1.1}}});var Cs=(n,e,t,i)=>{let{rng:r}=n,s=t.growth,o=t.size,a=Math.max(3,Math.round(e.tillers*t.branching*G(.4,1,s))),l=0;for(let c=0;c<a;c++){let u=gt(c*ot),h=Math.sqrt((c+.5)/a),f=e.H*o*G(.25,1,s)*r.f(.82,1.08)*(e.uneven?1.18-e.uneven*(c*.618%1):1),g=qe(r,i.clone().addScaledVector(u,h*e.clump*o*t.spread),Xe(Re,u,h*.16*t.spread+.02),f,{seg:10,wander:.07,droop:e.bow*t.droop});n.tube("stem",g,x=>e.r*o*G(1,.6,x),{sides:6,vstretch:5}),l=Math.max(l,f);let m=Math.round(e.leaves*$e(t.fullness,.4,2));for(let x=0;x<m;x++){let d=G(.04,.66,(x+r.r()*.6)/m),p=g.at(d),y=gt(c+x*Math.PI+r.n()*.4);n.put("leaf",p.p,Xe(p.d,y,.4+r.n()*.12),q(0,.5,0).addScaledVector(y,-1),e.leafL*o*t.leafSize*r.f(.7,1.15)*G(.6,1,s),1+r.n()*.08-(x===0?.1:0))}if(s>.45&&t.fruit>.02&&r.r()<t.fruit*1.2){let x=g.at(1);n.put("fruit",x.p,x.d,q().crossVectors(x.d,q(-x.d.z,0,x.d.x).lengthSq()>.001?q(-x.d.z,0,x.d.x):q(1,0,0)),e.headL*o*t.fruitSize*r.f(.85,1.12)*Kt(.4,.85,s),1+r.n()*.06)}}return{H:l*1.12}},Is={kind:"leaf",aspect:.09,cols:8,rows:1,w:.05,a:.2,b:.8,parallel:5,pet:0,veinW:.003,nx:2,ny:14,rough:.6,ret:6,trans:.8,wear:.4,ripens:1};at("wheat","Wheat","Crops",{solidStems:5,ground:"soil",size:1,cover:.12,grow:Cs,spacing:.15,g:{H:.8,tillers:16,clump:.066,r:.0046,leaves:3,leafL:.29,bow:.26,headL:.15},stem:{...Tt,c1:"#d3b25e",c2:"#b8924a",c3:"#a9a14c",rough:.5},organs:{leaf:{...Is,w:.08,aspect:.115,c1:"#cdaa52",c2:"#b0924a",vein:"#e2cb8a",y:"#cfae62",bend:{droop:2,fold:.5,twist:1}},fruit:{kind:"cluster",form:"ear",skin:"husk",n:34,size:.16,ranks:4,spin:.02,splay:.34,awn:.42,curve:.34,c1:"#dfb765",c2:"#b98a43",c3:"#a6ab55",rough:.62,unit:{rad:.24,pow:1.1,taper:.3,u:7,v:6}}}});at("barley","Barley","Crops",{ground:"soil",size:1,cover:.12,grow:Cs,spacing:.15,g:{H:.75,tillers:26,clump:.055,r:.0018,leaves:3,leafL:.25,bow:.38,headL:.09},stem:{...Tt,c1:"#d9c184",c2:"#bfa266",c3:"#a9a86a",rough:.5},organs:{leaf:{...Is,c1:"#b8ab6a",c2:"#8f9350",vein:"#ddd09c",y:"#d2bb78",bend:{droop:2,fold:.5,twist:1}},fruit:{kind:"cluster",form:"ear",skin:"husk",n:30,size:.14,ranks:2,splay:.22,awn:1.15,curve:1,c1:"#e3cc8c",c2:"#c2a25c",c3:"#b4b870",rough:.6,unit:{rad:.2,u:6,v:6}}}});at("rice","Rice","Crops",{ground:"soil",size:1,cover:.15,grow:Cs,spacing:.2,g:{H:.78,tillers:24,clump:.05,r:.0019,leaves:4,leafL:.42,bow:.5,headL:.24},stem:{...Tt,c1:"#93a84a",c2:"#75903a",c3:"#b9a85a",rough:.5},organs:{leaf:{...Is,c1:"#7c9c3a",c2:"#5e832b",vein:"#aebf70",y:"#ccb450",bend:{droop:1.4,fold:.6,twist:.7}},fruit:{kind:"cluster",form:"panicle",skin:"husk",n:130,size:.036,branches:11,curve:.95,c1:"#dcb555",c2:"#b98d3c",c3:"#9fae4e",rough:.65,unit:{rad:.2,u:6,v:5}}}});at("sunflower","Sunflower","Crops",{ground:"soil",size:1,cover:.3,spacing:.45,g:{H:1.9,r:.016,leaves:17,leafS:.55,head:.34},stem:{...Tt,c1:"#84a046",c2:"#648236",depth:.05},organs:{leaf:ft({aspect:.82,w:.68,a:.5,b:.85,teeth:13,serr:.03,veins:7,v0:0,rise:.3,pet:.2,petW:.02,nx:7,ny:9,c1:"#5e8636",c2:"#446a25",vein:"#a3b86c",bulge:.85,rough:.7,y:"#cbb045",r:"#8d7038"},{droop:1.3,fold:.25,wave:.05}),flower:zn({w:.3,a:.6,b:.6,aspect:.42,cols:4,rows:1,parallel:7,nx:3,ny:7,c1:"#f2b30c",c2:"#e39505",vein:"#c97a04",veinAmt:.4,base:"#c4710a",baseAmt:.45,rough:.6,rings:[{n:24,len:.36,open:.98,r:.27,droop:.5,twist:.4,jit:2},{n:22,len:.33,open:.85,r:.27,y:.012,droop:.5,twist:.4,jit:2}]}),bract:zn({w:.5,a:.5,b:.8,aspect:.6,c1:"#6d913c",c2:"#50772a",vein:"#97b05c",veinAmt:.4,rings:[{n:17,len:.22,open:1,r:.22,y:-.03,droop:-.6},{n:15,len:.2,open:1.15,r:.17,y:-.05,droop:-.6}]}),disc:{kind:"fruit",skin:"disc",c1:"#c98a1c",c2:"#5b3414",c3:"#77803a",rough:.9,rad:1.55,depth:.035,u:48,v:20}},grow(n,e,t,i){let{rng:r}=n,s=t.growth,o=e.H*G(.2,1,s)*t.size,a=qe(r,i.clone(),Re,o,{seg:26,wander:.06}),l=r.n()*.5+1.1,c=gt(l),u=26;for(let g=u-4;g<=u;g++){let m=(g-u+5)/5;a.dirs[g]=Re.clone().lerp(c,m*m*.85).normalize(),a.pts[g]=a.pts[g-1].clone().addScaledVector(a.dirs[g],o/u)}let h=e.r*t.size*G(.5,1,s);n.tube("stem",a,g=>h*G(1,.55,g),{sides:12,reps:1,flare:.3});let f=Math.round(e.leaves*t.fullness*G(.5,1,s));for(let g=0;g<f;g++){let m=G(.12,.87,g/f),x=a.at(m),d=gt(g*ot+r.n()*.2);n.put("leaf",x.p,Xe(Re,d,1.05+.25*(1-m)),q(0,1,0).addScaledVector(d,-.25),e.leafS*t.size*t.leafSize*G(.5,1,s)*G(1.1,.55,m)*r.f(.88,1.1),1+r.n()*.06)}if(t.fruit>.02){let g=a.at(1),m=e.head*t.size*t.fruitSize*G(.3,1,s),x=c.clone().add(q(0,.12,0)).normalize(),d=g.p.clone().addScaledVector(x,m*.05);n.put("flower",d,x,Re,m,1),n.put("bract",d,x,Re,m,1),n.put("disc",d.clone().addScaledVector(x,-m*.035),x,Re,m*.19,1)}return{H:o*1.1}}});at("cotton","Cotton","Crops",Ht({ground:"soil",size:1,cover:.35,season:.7,g:{...tr,H:1.1,thick:.013,clear:.12,limbs:15,branches:4,twigs:2,spread:.3,env:"cone",leaves:150,leafS:.11,fruits:34,fruitS:.058,fruitR:.5,stalkL:.5,upright:1,calyx:1},bark:{...Tt,c1:"#7d5a42",c2:"#5d3f30",c3:"#8a6a4a"},organs:{leaf:ft({type:"palmate",aspect:1.15,n:3,fan:1.05,fall:.25,web:.6,w:.5,a:.7,b:.8,veins:5,pet:.26,nx:4,ny:5,c1:"#668a3c",c2:"#4a6d28",y:"#c9a23a",r:"#a34a2a",br:"#6d4526"},{wave:.06}),calyx:nr({w:.55,aspect:.6,c1:"#8a6a45",c2:"#6b4c30",vein:"#a58a60",rings:[{n:5,len:.62,open:.82,droop:-.3,cup:.4}]}),fruit:{kind:"cluster",form:"ball",skin:"peach",n:30,size:.4,r:.3,c1:"#fbf9f4",c2:"#fffdf8",c3:"#f4f0e6",rough:1,fuzz:.8,ripeFix:1,unit:{rad:.5,lump:.2,u:14,v:10}}}}));Pc({S:Vn,add:at,tree:Ht,LEAF:ft,petal:zn,STEM:Tt,out:gt,herb:tr,POST:Mf,stake:bf,sepals:nr,vine:Dc,rosette:ir,blades:wf,cereal:Cs,straw:Is,whiteFlower:er});at("fern","Fern","Plants",{size:1,cover:.2,grow:ir,g:{leaves:24,leafS:.75,in:.12,outA:1.05,inS:.55,crown:.04,openP:.75,pale:.1},organs:{leaf:ft({type:"pinnate",aspect:.5,pairs:21,leaflet:.25,tip:.08,pf:.75,lo:.17,ang:1.35,close:.55,alt:.15,sp:.95,pet:.1,petW:.008,w:.2,a:.5,b:.9,sub:{pairs:13,leaflet:.088,tip:.1,pf:.5,lo:.5,ang:1.2,w:.74,a:.3,b:.55,petW:.025},nx:6,ny:18,c1:"#557b35",c2:"#3c6227",y:"#cda63c",r:"#a8682c",rough:.55,trans:.6,wear:.6,ret:60},{droop:1.7,fold:-.15,wave:.02})}});at("monstera","Monstera","Plants",{size:1,cover:.35,evergreen:1,ground:"soil",grow:ir,g:{leaves:13,leafS:.5,petiole:.6,petR:.009,in:.15,outA:1.2,crown:.04,inS:.6},stem:{...Tt,c1:"#5f8a34",c2:"#477227",rough:.4},organs:{leaf:ft({aspect:1,w:.86,a:.42,b:.62,wob:.015,veins:8,rise:.2,pet:0,cuts:1,ribW:2.6,nx:10,ny:12,c1:"#3b6a26",c2:"#275018",vein:"#8caf5c",veinAmt:.5,rough:.24,trans:.5,bulge:.6,ret:34,y:"#cdb63c"},{droop:.9,fold:.12,cup:-.15,wave:.03})}});at("aloe","Aloe","Plants",{ground:"sand",size:1,evergreen:1,g:{leaves:26,leafS:.42},organs:{fruit:{kind:"fruit",skin:"skin",c1:"#6f8f62",c2:"#86a276",c3:"#7f9a6a",bloom:.45,rough:.5,rad:.1,pow:.42,taper:.96,taperP:1.25,bend:-.75,lump:.01,u:14,v:26,ripeFix:1,squash:.5}},grow(n,e,t,i){let{rng:r}=n,s=t.growth,o=Math.round(e.leaves*t.fullness*G(.4,1,s)),a=e.leafS*t.size*t.leafSize*G(.35,1,s);for(let l=0;l<o;l++){let c=(l+.5)/o,u=gt(l*ot),h=G(.06,1.12,Math.pow(c,.8))*G(1,t.spread,.5),f=Xe(Re,u,h);n.put("fruit",i.clone().addScaledVector(u,a*.1*c).add(q(0,a*.06*(1-c),0)),f,q().crossVectors(u,Re).negate(),a*G(.6,1,c**.5)*r.f(.9,1.1),1+r.n()*.05)}return{H:a*1.1,W:a*.8}}});at("rose","Rose","Plants",Ht({ground:"soil",size:1,cover:.4,season:.1,g:{...tr,H:1.2,stems:6,stemLean:.4,stemGap:.035,thick:.016,clear:.2,limbs:11,branches:4,twigs:3,spread:.26,leaves:950,leafS:.078,flowers:34,flowerS:.072,flowerParts:["flower","sepal"]},bark:{...Tt,c1:"#6f7f42",c2:"#5a4a34",c3:"#7a4238"},organs:{leaf:ft({type:"pinnate",aspect:.85,pairs:2,leaflet:.42,tip:.42,pf:.25,lo:.4,ang:1.05,alt:0,w:.62,a:.6,b:.6,teeth:15,serr:.035,veins:7,pet:.12,nx:4,ny:5,c1:"#4e7331",c2:"#355520",rough:.38,edge:"#7a3330",edgeAmt:.3,y:"#d1a834",r:"#a5502a"},{fold:.25}),sepal:nr({rings:[{n:5,len:.42,open:1.15,droop:-.4,r:0}]}),flower:zn({w:.88,a:.5,b:.2,aspect:1,nx:5,ny:6,c1:"#c2182f",c2:"#8f0d20",vein:"#7a0a1a",base:"#d9a05a",baseAmt:.3,trans:.5,rough:.72,rings:[{n:3,len:.4,open:.04,cup:1.3,r:.02,y:.06},{n:4,len:.42,open:.14,cup:1.2,r:.05,y:.05,droop:.2},{n:5,len:.45,open:.28,cup:1,r:.07,y:.03,droop:.5},{n:5,len:.48,open:.45,cup:.8,r:.07,y:.015,droop:.9},{n:6,len:.5,open:.68,cup:.5,r:.06,droop:.9,wave:.05}]})}}));at("tulip","Tulip","Plants",{ground:"soil",size:1,cover:.2,spacing:.12,season:.1,g:{H:.42,n1:1,leafS:.3,head:.085},stem:{...Tt,c1:"#8fae62",c2:"#769a4c"},organs:{leaf:ft({aspect:.34,cols:4,rows:1,w:.25,a:.42,b:.7,parallel:12,pet:0,nx:6,ny:14,c1:"#6e9058",c2:"#547a42",vein:"#94ad7a",bloom:.35,rough:.5,veinAmt:.35,ret:8},{cup:.75,droop:.9,wave:.03}),flower:zn({w:.66,a:.6,b:.42,aspect:.78,parallel:12,nx:6,ny:9,c1:"#d8303a",c2:"#b51a2c",vein:"#f07a3a",veinAmt:.3,base:"#efc040",baseAmt:.55,rough:.42,trans:.9,rings:[{n:3,len:1,open:.2,cup:1,r:.07,droop:-.75},{n:3,len:1.02,open:.24,cup:.9,r:.08,droop:-.75}]})},grow(n,e,t,i){let{rng:r}=n,s=t.growth,o=t.size,a=e.H*o*G(.3,1,s)*r.f(.9,1.1),l=qe(r,i.clone(),Re,a,{seg:12,wander:.16});n.tube("stem",l,h=>.0038*o*G(1.15,.9,h),{sides:9});let c=Math.max(2,r.round(3.4*t.fullness));for(let h=0;h<c;h++){let f=gt(h*2.5+r.f(0,1));n.put("leaf",i.clone().add(q(0,.012*o*h,0)),Xe(Re,f,.22+r.f(0,.22)*t.spread),f.clone().multiplyScalar(-1).add(q(0,.2,0)),e.leafS*o*t.leafSize*G(.4,1,s)*r.f(.8,1.1),1)}let u=l.at(1);return s>.35&&n.put("flower",u.p,u.d,q(1,0,0),e.head*o*t.fruitSize*G(.6,1,s),1),{H:a*1.2}}});at("lavender","Lavender","Plants",{ground:"soil",size:1,cover:.1,spacing:.35,evergreen:1,g:{H:.5,spikes:95,leaves:900,R:.13},stem:{...Tt,c1:"#8c9f78",c2:"#738a62"},organs:{leaf:ft({aspect:.12,cols:8,rows:1,w:.085,a:.4,b:.5,veins:3,pet:0,nx:2,ny:5,c1:"#8a9d78",c2:"#6d8460",bloom:.3,rough:.75},{fold:.6,droop:.5}),fruit:{kind:"cluster",form:"ear",skin:"skin",n:44,size:.13,ranks:6,spin:.5,splay:1,r:.02,curve:.1,c1:"#6b53a8",c2:"#8a72c4",c3:"#8d8bb0",bloom:.2,rough:.8,ripeFix:.9,unit:{rad:.3,u:6,v:5}}},grow(n,e,t,i){let{rng:r}=n,s=t.growth,o=t.size*G(.4,1,s),a=Math.round(e.leaves*t.fullness);for(let c=0;c<a;c++){let u=gt(r.f(0,6.3)),h=Math.sqrt(r.r()),f=r.f(0,.16)*(1.1-h*.4),g=Xe(Re,u,h*.9+r.n()*.2);n.leaf("leaf",i.clone().addScaledVector(u,h*e.R*o*t.spread).add(q(0,f*o,0)),g,.05*o*t.leafSize*r.f(.7,1.2),.2,1+r.n()*.08)}let l=Math.round(e.spikes*G(.3,1,s)*t.branching);for(let c=0;c<l;c++){let u=Math.sqrt((c+.5)/l),h=gt(c*ot),f=qe(r,i.clone().addScaledVector(h,u*e.R*.7*o).add(q(0,.06*o,0)),Xe(Re,h,u*.62*t.spread),e.H*o*r.f(.72,1.05),{seg:9,wander:.14,up:.25});n.tube("stem",f,g=>.0011*o*(1.2-.4*g),{sides:4}),r.r()<t.fruit*1.4&&n.put("fruit",f.at(.99).p,f.at(1).d,h,.062*o*t.fruitSize*r.f(.7,1.2),1+r.n()*.08)}return{H:e.H*o*1.15}}});at("grass","Meadow grass","Plants",{size:1,cover:.15,grow:Cs,g:{H:.5,tillers:46,clump:.12,uneven:.62,r:9e-4,leaves:5,leafL:.34,bow:.6,headL:.1},stem:{...Tt,c1:"#8fa04a",c2:"#73883a",c3:"#b9a45a"},organs:{leaf:{...Is,w:.035,aspect:.07,c1:"#6d8f36",c2:"#4e7527",vein:"#9db262",y:"#c9b25a",ripens:0,bend:{droop:2,fold:.5,twist:1}},fruit:{kind:"cluster",form:"panicle",skin:"husk",n:70,size:.05,branches:10,curve:.5,c1:"#b59a62",c2:"#8d7446",c3:"#8c9a4c",rough:.8,unit:{rad:.18,u:5,v:4}}}});for(let n of Object.values(Vn))n.tree=n.cat==="Trees"||["apple","orange","lemon","cherry","peach","olive","banana"].includes(n.id);ni();var Sf=`
precision highp float; precision highp int;
uvec3 pcg(uvec3 v){ v=v*1664525u+1013904223u; v.x+=v.y*v.z; v.y+=v.z*v.x; v.z+=v.x*v.y; v^=v>>16u; v.x+=v.y*v.z; v.y+=v.z*v.x; v.z+=v.x*v.y; return v; }
uniform float uSeed;
vec3 h3(vec3 p){ return vec3(pcg(uvec3(ivec3(p)+ivec3(5000)+ivec3(int(uSeed)))))*(1./4294967295.); }
vec2 wrap(vec2 i, vec2 per){ return mod(i,per); }
float vn(vec2 p, vec2 per){ vec2 i=floor(p), f=p-i; f=f*f*f*(f*(f*6.-15.)+10.);
  float a=h3(vec3(wrap(i,per),7.)).x,b=h3(vec3(wrap(i+vec2(1,0),per),7.)).x,c=h3(vec3(wrap(i+vec2(0,1),per),7.)).x,d=h3(vec3(wrap(i+vec2(1),per),7.)).x;
  return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }
float fbm(vec2 p, vec2 per, int o){ float s=0.,a=.5,n=0.; for(int i=0;i<o;i++){ s+=a*vn(p+float(i)*17.,per); n+=a; a*=.5; p*=2.; per*=2.; } return s/n; }
float vn3(vec3 p){ vec3 i=floor(p), f=p-i; f=f*f*(3.-2.*f); float r=0.;
  for(int k=0;k<8;k++){ vec3 o=vec3(k&1,(k>>1)&1,(k>>2)&1); vec3 w=mix(1.-f,f,o); r+=w.x*w.y*w.z*h3(i+o).x; } return r; }
float fbm3(vec3 p, int o){ float s=0.,a=.5,n=0.; for(int i=0;i<o;i++){ s+=a*vn3(p); n+=a; a*=.5; p=p*2.03+11.; } return s/n; }
// x = distance to nearest, y = distance to cell border (approx), zw = cell id
vec4 voro(vec2 p, vec2 per, float jit){ vec2 i=floor(p), f=p-i; float a=9.,b=9.; vec2 id=vec2(0);
  for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec2 g=vec2(x,y); vec3 h=h3(vec3(wrap(i+g,per),3.)); vec2 d=g+.5+(h.xy-.5)*jit-f; float q=dot(d,d); if(q<a){b=a;a=q;id=wrap(i+g,per);} else if(q<b) b=q; }
  a=sqrt(a); b=sqrt(b); return vec4(a,b-a,id); }
vec4 voro3(vec3 p, float jit){ vec3 i=floor(p), f=p-i; float a=9.,b=9.; vec3 id=vec3(0);
  for(int z=-1;z<=1;z++)for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec3 g=vec3(x,y,z); vec3 d=g+.5+(h3(i+g)-.5)*jit-f; float q=dot(d,d); if(q<a){b=a;a=q;id=i+g;} else if(q<b) b=q; }
  a=sqrt(a); b=sqrt(b); return vec4(a,b-a,h3(id+31.).xy); }
struct S { vec3 col; float h; float rough; float trans; float a; };
float sat(float x){ return clamp(x,0.,1.); }
`,wv=`
uniform sampler2D uSrc; uniform vec2 uGrid; uniform float uAspect,uRet,uBulge,uVeinAmt,uRough,uTrans,uDamage,uBloom,uBaseAmt,uMottle,uVar; uniform vec3 uC1,uC2,uVein,uY,uR,uB,uBase,uEdge; uniform float uEdgeAmt; uniform vec4 uAge;
vec2 srcAt(vec2 uv,float l){ vec2 e=exp2(l)/vec2(textureSize(uSrc,0))*.5; return (textureLod(uSrc,uv+e,l).rg+textureLod(uSrc,uv-e,l).rg+textureLod(uSrc,uv+vec2(e.x,-e.y),l).rg+textureLod(uSrc,uv+vec2(-e.x,e.y),l).rg)*.25; }
void surf(vec2 uv, out S s){
  vec2 g=uv*uGrid, tile=floor(g), q=fract(g); float id=tile.x+tile.y*uGrid.x, age=uAge[int(id)&3];
  vec2 P=vec2(1e4); vec2 p=vec2((q.x-.5)*uAspect,q.y)+tile*vec2(3.,5.)+20.;
  vec3 t=texture(uSrc,uv).rgb; float cov=t.r, vein=t.g/max(cov,.2), tone=t.b/max(cov,.2);
  float R=float(textureSize(uSrc,0).y)/2048.; float L=log2(max(R,.25));
  vec2 b1=srcAt(uv,2.5+L), b2=srcAt(uv,4.+L), b3=srcAt(uv,5.3+L);
  float edge=1.-smoothstep(.55,1.,b2.r); vein=min(1.,vein); float vb=sat(b2.g*2.2/max(b2.r,.3)), vs=sat(b1.g*1.6/max(b1.r,.3));
  vec2 wp=p+.02*vec2(vn(p*18.,P),vn(p*18.+9.,P));
  vec4 c1=voro(wp*uRet,P,.95), c2=voro(wp*uRet*2.7+4.,P,.95);
  float ret=(1.-smoothstep(.0,.16,c1.y)), ret2=(1.-smoothstep(.0,.2,c2.y));
  float lo=fbm(p*3.5,P,4), mid=fbm(p*14.+3.,P,4), fine=fbm(p*170.,P,2);
  // relief: veins sit in grooves on the upper face with quilted tissue between them
  s.h=.5-uBulge*(vb*.55+vs*.35)-.2*vein-.05*ret-.018*ret2+.035*(fine-.5)+.1*(mid-.5)+.12*(tone-.5);
  vec3 col=mix(uC1,uC2,smoothstep(.25,.75,lo+uVar*(tone-.5)));
  col*=.86+.28*mid; col*=.78+.44*tone;
  col=mix(col,col*vec3(1.18,1.12,.8),smoothstep(.55,.8,fbm(p*7.+31.,P,3))*uMottle);
  col*=1.-.10*(1.-vb)*uBulge; col=mix(col,col*1.22,(1.-c1.x)*.18);
  col=mix(col,uVein,sat(vein*1.1)*uVeinAmt+ret*.13*uVeinAmt+ret2*.05*uVeinAmt);
  col=mix(col,uBase,uBaseAmt*(1.-smoothstep(.15,.75,q.y+.25*(lo-.5)-.2*vb)));
  col=mix(col,uEdge,uEdgeAmt*smoothstep(.0,.9,edge+.5*(mid-.5)));
  // senescence runs from the margin inward and the veins stay green longest
  float sn=age*1.55+(lo-.5)*.55+(mid-.5)*.3+edge*.3*sat(age*3.)-vb*.42*sat(1.4-age);
  float lum=dot(col,vec3(.25,.65,.1))/max(.02,dot(mix(uC1,uC2,.5),vec3(.25,.65,.1)));
  float det=mix(1.,clamp(lum,.45,1.7),.75);
  float act=smoothstep(.02,.12,age);
  col=mix(col,uY*det,act*smoothstep(.18,.62,sn)); col=mix(col,uR*det,act*smoothstep(.6,1.05,sn)); col=mix(col,uB*det,act*smoothstep(1.12,1.5,sn));
  // wear: lesions with a yellow halo, scorched margins, insect holes
  vec4 sp=voro(p*11.+vec2(fbm(p*30.,P,2)*.5),P,1.); float sr=h3(vec3(sp.zw,91.)).x, sz=h3(vec3(sp.zw,92.)).y;
  float on=step(1.-uDamage*.55,sr), rad=mix(.08,.34,sz*sz);
  col=mix(col,uY*.9,on*.6*(1.-smoothstep(rad,rad+.2,sp.x))); col=mix(col,uB*(.6+.6*mid),on*(1.-smoothstep(rad*.75,rad,sp.x)));
  float burn=smoothstep(.5,.95,edge+(mid-.5)*1.2+(lo-.5))*smoothstep(.15,.9,uDamage+age*.3*sat(uDamage*6.)); col=mix(col,uB*(.7+.5*mid),burn*.85);
  vec4 ho=voro(p*6.5+fbm(p*22.,P,3)*.6+50.,P,1.); float hr=h3(vec3(ho.zw,55.)).x, hz=.1+.22*h3(vec3(ho.zw,56.)).x;
  float hon=step(1.-uDamage*.32,hr)*(1.-step(.75,vein)); float hole=hon*(1.-smoothstep(hz-.012,hz+.012,ho.x)); col=mix(col,uB*.8,hon*(1.-smoothstep(hz,hz+.07,ho.x)));
  col=mix(col,vec3(.52,.6,.6),uBloom*(.45+.55*fbm(p*9.+70.,P,4))*(1.-.4*vein));
  s.col=max(col,vec3(.003)); s.a=cov*(1.-hole);
  s.h-=.12*on*(1.-smoothstep(rad*.6,rad,sp.x));
  s.rough=clamp(uRough+.16*(mid-.5)+.1*vein+.12*burn+.18*uBloom-.05*(1.-c1.x)+.25*act*smoothstep(.7,1.4,sn),.16,1.);
  s.trans=uTrans*(1.-.62*vein)*(1.-.25*ret)*(.8+.4*mid)*(1.-.7*burn);
}`,Sv=`
uniform vec3 uC1,uC2,uC3; uniform float uRough,uScale,uStretch,uCrack,uLichen; uniform int uType;
void surf(vec2 uv, out S s){
  float a=1.; vec2 P=vec2(8.); vec2 w=vec2(fbm(uv*4.,vec2(4.),4),fbm(uv*4.+13.,vec2(4.),4))-.5; float n=fbm(uv*8.,P,6), f=fbm(uv*vec2(64.,32.),vec2(64.,32.),4); vec3 col; float h, r=uRough;
  float N=max(2.,floor(uScale+.5)), M=max(1.,floor(N*uStretch+.5)); vec2 per=vec2(N,M);
  if(uType==0||uType==1){ // furrowed or plated
    vec2 p=uv*per+w*vec2(1.3,.9)+.35*(vec2(fbm(uv*16.,vec2(16.),3),fbm(uv*16.+5.,vec2(16.),3))-.5)*2.;
    vec4 v=voro(p,per,.95); vec4 v2=voro(p*vec2(2.,3.)+3.,per*vec2(2.,3.),.95);
    float gap=smoothstep(.0,uCrack,v.y), gap2=smoothstep(0.,.22,v2.y); float idr=h3(vec3(v.zw,12.)).x;
    float strand=fbm(vec2(uv.x*N*6.+w.x*5.,uv.y*M*2.5),vec2(N*6.,floor(M*2.5+.5)),4);
    if(uType==0){ h=gap*(.55+.2*idr)+.16*gap2*gap+.22*(strand-.5)+.12*(f-.5); }
    else { float lay=floor((idr+n*.8)*4.)/4.; float fl=voro(p*3.+w*2.,per*3.,.9).y; h=gap*(.45+.3*lay)+.12*smoothstep(0.,.12,fl)+.1*(f-.5)+.08*(strand-.5); }
    float d=sat(h); col=mix(uC2,uC1,smoothstep(.12,.72,d+.25*(n-.5))); col=mix(col,uC1*mix(.78,1.28,idr),.5*gap); col*=.72+.56*f; col*=.8+.4*strand;
  } else if(uType==2||uType==3){ // smooth with lenticels; 3 = papery birch
    float ln=0.,rim=0.; for(int k=0;k<2;k++){ vec2 pr=k==0?vec2(5.,26.):vec2(9.,44.); vec2 p=uv*pr+vec2(w.x*.7,w.y*1.4); vec2 i=floor(p); vec3 r3=h3(vec3(wrap(i,pr),float(20+k))); vec2 q=fract(p)-.5-(r3.xy-.5)*.4; float len=.1+.36*r3.z; float on=step(.62,h3(vec3(wrap(i,pr),30.)).y);
      float m=on*(1.-smoothstep(.6,1.,length(q/vec2(len,.16+.12*r3.x)))); ln=max(ln,m); }
    float band=fbm(vec2(uv.x*3.+w.x,uv.y*36.+w.y*3.),vec2(3.,36.),4);
    h=.5+.16*(band-.5)+.09*(n-.5)+.05*(f-.5); col=mix(uC2,uC1,smoothstep(.25,.7,n*.5+band*.5)); col*=.86+.28*f;
    if(uType==2){ h+=.13*ln; col=mix(col,uC3,ln*.75); r-=.08*(1.-ln); }
    else { h-=.12*ln; col=mix(col,vec3(.018,.015,.013),ln*.92); vec2 bp=vec2(3.,5.); vec4 sc=voro(uv*bp+w*1.1,bp,.9); float so=step(.6,h3(vec3(sc.zw,8.)).x); float k=so*(1.-smoothstep(.12,.42,sc.x+.6*(n-.5)+.2*(f-.5))); h=mix(h,.25+.7*f,k); col=mix(col,vec3(.03,.025,.022)*(.5+1.4*f),k*.95);
      float peel=smoothstep(.62,.7,fbm(vec2(uv.x*4.,uv.y*20.)+w*2.,vec2(4.,20.),4)); col=mix(col,uC3,peel*.45); h+=.12*peel; }
  } else if(uType==4){ // palm: leaf scars and fibre
    float y=uv.y*M+.35*w.y+.12*sin(uv.x*6.2832); float k=fract(y), rr=h3(vec3(mod(floor(y),M),0.,4.)).x; float scar=smoothstep(.0,.06,k)*(1.-smoothstep(.5,1.,k)*.55); float fib=fbm(vec2(uv.x*48.+w.x*6.,uv.y*10.),vec2(48.,10.),4);
    float cr=fbm(vec2(uv.x*22.+w.x*4.,uv.y*5.),vec2(22.,5.),3); h=.4*scar+.3*(fib-.5)-.35*smoothstep(.62,.72,cr)+.1*f; col=mix(uC2,uC1,sat(h*1.4+.1))*(.72+.5*fib)*(.85+.3*rr); col=mix(col,uC2*.45,1.-smoothstep(0.,.07,k)); col=mix(col,uC2*.5,smoothstep(.62,.74,cr)*.7);
  } else { // 5 = herbaceous stem
    float rib=.5+.5*cos(uv.x*6.2832*N+w.x*2.); float str=fbm(vec2(uv.x*40.,uv.y*3.),vec2(40.,3.),4); float sp=voro(uv*vec2(26.,52.),vec2(26.,52.),1.).x; h=.35*rib+.18*(str-.5)+.05*(f-.5)+.05*(1.-smoothstep(.05,.2,sp)); col=mix(uC2,uC1,sat(.25+.5*rib+.6*(str-.5)))*(.84+.32*n); col=mix(col,uC3,.6*smoothstep(.5,.78,fbm(uv*vec2(4.,3.)+7.,vec2(4.,3.),4))); r+=.1*(str-.5);
  }
  if(uType<5){ float li=smoothstep(.62-.25*uLichen,.72-.2*uLichen,fbm(uv*5.+2.,vec2(5.),6)+.25*(f-.5))*step(.01,uLichen); vec3 lc=mix(vec3(.27,.31,.2),vec3(.13,.17,.05),fbm(uv*3.,vec2(3.),2)); col=mix(col,lc*(.6+.8*f),li*sat(uLichen*1.6)*.8); h+=li*.07*f; r=mix(r,.95,li); }
  s.col=max(col,vec3(.004)); s.h=h; s.rough=clamp(r+.14*(f-.5),.2,1.); s.trans=0.; s.a=a; }`,Av=`
uniform vec3 uC1,uC2,uC3; uniform float uRough,uRipe,uRibs,uBloom,uWear,uTrans; uniform int uType;
void surf(vec2 uv, out S s){
  float th=uv.x*6.28318, ph=uv.y*3.14159; vec3 d=vec3(cos(th)*sin(ph),cos(ph),sin(th)*sin(ph)); float y=uv.y;
  float n=fbm3(d*2.2,4), m=fbm3(d*9.+4.,4), f=fbm3(d*46.,2); vec3 col; float h=.5,r=uRough,tr=uTrans;
  float ripe=smoothstep(0.,1.,uRipe*1.5-.25+(n-.5)*.8+(d.x*.18)-(1.-y)*.12);
  col=mix(uC3,uC1,ripe);
  if(uType==0){ // plain glossy skin: tomato, cherry, pepper, aubergine, grape
    col=mix(col,uC2,.55*smoothstep(.45,.75,n)*ripe); col*=.92+.16*m; float shoulder=1.-smoothstep(.0,.16,y+.05*(n-.5)); col=mix(col,uC3,.45*shoulder*(1.-.5*uRipe)); h+=.05*(n-.5)+.012*(f-.5);
    vec4 v=voro3(d*26.,1.); col=mix(col,col*1.25+.01,.35*(1.-smoothstep(.02,.1,v.x))); }
  else if(uType==1){ // apple and pear: blush, fine streaks, lenticels
    float st=fbm3(vec3(cos(th)*9.,y*1.1,sin(th)*9.),4), st2=fbm3(vec3(cos(th)*28.,y*2.,sin(th)*28.),3); float bl=sat((n-.5)*1.6+d.x*.35+.25+uRipe*.75); vec3 bg=mix(uC3,uC2,sat(uRipe*.9)); float k=sat(bl*smoothstep(.28,.62,st*.6+st2*.4+bl*.35-.08));
    col=mix(bg,uC1,k); col*=.88+.24*st2; col=mix(col,uC2*.9,.35*smoothstep(.55,.75,st2)*k); vec4 v=voro3(d*13.,1.); col=mix(col,vec3(.55,.42,.2),.75*(1.-smoothstep(.03,.075,v.x))*step(.35,v.z)); float cav=1.-smoothstep(.03,.13,y+.05*(st-.5)); col=mix(col,vec3(.2,.13,.05),cav*.65); r+=cav*.3; h+=.02*(f-.5)-.02*(1.-smoothstep(.03,.07,v.x)); }
  else if(uType==2){ // citrus: oil glands
    vec4 v=voro3(d*17.,.9), w=voro3(d*33.+7.,.9); float pit=(1.-smoothstep(.06,.38,v.x)); h=.62-.32*pit-.1*(1.-smoothstep(.05,.35,w.x))+.12*(n-.5)+.06*(m-.5); col=mix(col,uC2,.45*smoothstep(.4,.7,n)); col*=.9+.2*m; col*=1.-.16*pit; col=mix(col,vec3(.28,.2,.07),.6*(1.-smoothstep(.012,.04,y))); col=mix(col,vec3(.4,.27,.12)*.8,uWear*smoothstep(.66,.72,m)); r+=.12*(1.-pit)*.5; }
  else if(uType==3){ // peach: blush with velvet
    float bl=smoothstep(.3,.75,n+.35*d.x+uRipe*.35-.12+.25*(m-.5)); col=mix(mix(uC3,uC2,uRipe),uC1,bl); vec4 v=voro3(d*20.,1.); col=mix(col,uC2*1.1,.3*(1.-smoothstep(.05,.2,v.x))*bl); col*=.88+.24*f; h=.5+.1*(f-.5)+.05*(m-.5)-.35*(1.-smoothstep(0.,.10,abs(sin(th*.5))))*.4; r=.85+.1*f; }
  else if(uType==4){ // watermelon: jagged dark stripes
    float a=uv.x*uRibs+(fbm3(vec3(cos(th)*3.,y*9.,sin(th)*3.),4)-.5)*1.1; float k=abs(fract(a)-.5)*2.; float j=fbm3(vec3(cos(th)*12.,y*26.,sin(th)*12.),4); float st=smoothstep(.35,.62,k+.75*(j-.5)); float net=voro3(d*16.+m*2.,1.).y; col=mix(uC1,uC2,st); col=mix(col,uC2*1.1,(1.-st)*.35*(1.-smoothstep(.0,.12,net))); col*=.85+.3*m; vec3 yc=vec3(.62,.5,.16); col=mix(col,yc,smoothstep(.86,.95,-d.x+.12*(n-.5))); h=.5+.05*(m-.5)+.02*(f-.5); }
  else if(uType==5){ // pumpkin and squash: ribs, warts, pale flecking
    float k=abs(fract(uv.x*uRibs)-.5)*2.; float gr=smoothstep(.72,1.,k); col=mix(col,uC2,.5*smoothstep(.45,.75,n)); col*=1.-.38*gr; float fl=smoothstep(.58,.72,fbm3(vec3(cos(th)*24.,y*14.,sin(th)*24.),4)); col=mix(col,col*1.35+vec3(.04,.03,.01),fl*.55); col=mix(col,uC3,.6*(1.-smoothstep(.02,.12,y))*(1.-.4*uRipe)); h=.5+.14*(m-.5)+.05*fl+.04*(f-.5)-.1*gr; }
  else if(uType==6){ // strawberry: achenes seated in dimples
    float rows=13.; float v=uv.y*rows; float row=floor(v); float cnt=max(5.,floor(17.*sin(3.14159*(row+.5)/rows)*(1.15-.55*(row/rows))+.5)); vec2 q=vec2(fract(uv.x*cnt+mod(row,2.)*.5),fract(v))-.5; vec3 jr=h3(vec3(floor(uv.x*cnt+mod(row,2.)*.5),row,3.)); q+=(jr.xy-.5)*.16; float e=length(q*vec2(1.25,.95)*2.); float dim=smoothstep(.95,.35,e), seed=1.-smoothstep(.19,.27,length(q*vec2(2.,1.25)));
    h=.72-.55*dim+.42*seed+.03*(m-.5); col=mix(uC1,uC2,.4*smoothstep(.4,.7,m)); col=mix(col,uC3,smoothstep(.2,.02,y+.06*(m-.5))*.8+(1.-uRipe)*.85*smoothstep(1.,.2,y+uRipe*.6)); col*=1.-.42*dim*(1.-seed); col=mix(col,mix(vec3(.62,.42,.1),vec3(.42,.2,.05),jr.z),seed); r+=seed*.3; }
  else if(uType==7){ // maize kernels
    float R=max(8.,floor(uRibs+.5)), K=34.; vec2 q=vec2(uv.x*R,uv.y*K); q.y+=.25*sin(floor(q.x)*2.4); q.x+=.12*(vn3(vec3(uv.y*14.,floor(q.x),1.))-.5); vec2 i=floor(q); vec2 e=fract(q)-.5; vec3 jr=h3(vec3(mod(i.x,R),i.y,6.)); float dd=pow(pow(abs(e.x*2.),3.2)+pow(abs(e.y*2.),3.2),1./3.2); h=1.-pow(sat(dd),3.4)-.18*(1.-smoothstep(.0,.35,length(e*vec2(1.,1.3)))); col=mix(uC1,uC2,jr.x*.8); col=mix(col,uC3,step(.985,jr.y)*.6); col*=.8+.4*jr.z; col*=.35+.65*smoothstep(1.02,.7,dd); tr=.35*(1.-sat(dd)); }
  else if(uType==8){ // banana and plantain: angular, freckled, dark ends
    col=mix(uC3,uC1,smoothstep(.1,.7,uRipe+.25*(n-.5)-.25*(1.-smoothstep(0.,.16,min(y,1.-y))))); float fr=smoothstep(.66,.74,m+.16*uWear+.05*(f-.5)); col=mix(col,vec3(.12,.055,.02),fr*uRipe*.8); col=mix(col,vec3(.05,.03,.02),smoothstep(.95,.985,y)); col*=.9+.2*fbm3(vec3(cos(th)*20.,y*3.,sin(th)*20.),3); h=.5+.05*(m-.5); }
  else if(uType==9){ // fibrous husk: coconut, dry capsule, seed head
    float fb=fbm3(vec3(cos(th)*22.,y*3.,sin(th)*22.),5); col=mix(col,uC2,smoothstep(.3,.75,fb)); col*=.7+.6*fb; h=.4+.5*fb; r+=.1*fb; }
  else if(uType==10){ // sunflower disc: florets on a golden-angle spiral (planar, y = radius)
    float rr=1.-abs(uv.y*2.-1.); vec2 p=vec2(cos(th),sin(th))*rr; float best=9.,bi=0.; float c=1./sqrt(620.); float i0=(rr*rr)/(c*c); for(int k=-60;k<=60;k++){ float i=floor(i0)+float(k); if(i<0.) continue; float a=i*2.39996; vec2 q=c*sqrt(i)*vec2(cos(a),sin(a)); float dq=length(p-q); if(dq<best){best=dq;bi=i;} } float e=best/c; float jr=h3(vec3(bi,1.,1.)).x; h=1.-pow(sat(e*1.05),2.); vec3 inner=mix(uC3,uC2,smoothstep(.12,.5,rr)), outer=mix(inner,uC1,smoothstep(.45,.85,rr+.1*(jr-.5))); col=outer*(.35+.8*h)*(.7+.6*jr); r=.85; }
  else if(uType==11){ // berries with a waxy bloom and a crown at the far end
    col=mix(col,uC2,.4*n); float cr=smoothstep(.86,.9,y+.03*sin(th*5.)); float ring=smoothstep(.03,.0,abs(y+.03*sin(th*5.)-.88)); col=mix(col,uC2*.35,cr*.8); h=.5-.4*cr+.35*ring+.03*(m-.5); }
  else if(uType==12){ // roots: a coloured shoulder, another colour below, fine rings, a little earth. uRibs: where the colours meet, in percent
    float sp=uRibs*.01, k=smoothstep(sp-.09,sp+.09,y+.16*(n-.5)+.05*(m-.5)); float rg=fbm3(vec3(cos(th)*2.5,y*34.,sin(th)*2.5),3), st=fbm3(vec3(cos(th)*18.,y*3.,sin(th)*18.),3); col=mix(uC1,uC2,k); col*=.88+.2*st; col=mix(col,uC3,.85*(1.-smoothstep(.03,.11,y+.05*(n-.5)))); float cr=smoothstep(.6,.72,rg); col*=1.-.22*cr; vec3 er=vec3(.13,.075,.035); col=mix(col,er,.55*smoothstep(.56,.74,m+.12*(y-.3))*smoothstep(.1,.35,y)); h=.5-.12*cr+.06*(m-.5)+.03*(f-.5); r+=.12*cr; }
  else if(uType==13){ // bulbs: papery skin with lines from neck to root
    float a=th*uRibs*.5, wv=(fbm3(vec3(cos(th)*3.,y*2.,sin(th)*3.),3)-.5); float ln=pow(1.-abs(sin(a+wv*2.5)),7.); float st=fbm3(vec3(cos(th)*13.,y*1.3,sin(th)*13.),4); float pl=smoothstep(.52,.6,fbm3(d*3.1+20.,4)); col=mix(uC1,uC2,smoothstep(.3,.72,st)); col=mix(col,col*1.22+.02,pl*.6); col*=1.-.42*ln; col=mix(col,uC3,1.-smoothstep(.05,.24,y+.08*(st-.5))); h=.5-.16*ln+.12*pl+.06*(st-.5); r+=.12*pl; }
  else if(uType==14){ // curds and florets: buds packed on bigger knobs. uRibs: how many
    float k=uRibs*.42; vec4 v=voro3(d*k,.9), w=voro3(d*k*3.1+5.,.95); float b=1.-smoothstep(.1,.85,v.x), q=1.-smoothstep(.05,.75,w.x); h=.62*b+.3*q; float gap=smoothstep(.0,.3,v.y); col=mix(uC2,uC1,sat(b*.75+q*.45)); col*=uBloom>.01?.84+.16*gap:.45+.55*gap; col*=uBloom>.01?.88+.16*q:.7+.42*q; col*=.92+.2*v.z; r=.85; }
  else if(uType==15){ // tubers: shallow eyes, scurf, dusty earth
    vec4 v=voro3(d*2.7+3.,.9); float eye=step(.3,v.z)*(1.-smoothstep(.06,.17,length(vec2(v.x,.0)))); float sc=smoothstep(.56,.72,fbm3(d*15.,4)); col=mix(uC1,uC2,smoothstep(.3,.7,n*.6+m*.4)); col*=.84+.3*f; col=mix(col,uC2*.7,sc*.5); col=mix(col,uC3*.6,eye*.8); col=mix(col,vec3(.13,.075,.035),.5*smoothstep(.5,.72,m)*smoothstep(.35,.7,n+.15)); h=.55-.28*eye+.06*sc+.08*(m-.5)+.04*(f-.5); r=.86; }
  else if(uType==16){ // corky net over a rind: cantaloupe, peanut. uRibs: grooves from end to end
    vec4 v=voro3(d*vec3(15.,11.,15.)+(m-.5)*1.4,.95); float nt=1.-smoothstep(.03,.2,v.y); float k=abs(fract(uv.x*uRibs)-.5)*2., gr=smoothstep(.8,1.,k); col=mix(uC2,uC1,nt); col*=.85+.3*m; col=mix(col,uC3*(.8+.3*m),gr*.75); h=.4+.3*nt*(1.-gr)-.2*gr+.06*(m-.5); r=mix(.6,.9,nt); }
  else if(uType==17){ // pineapple: eyes in slanting rows, each with a dry point
    float R=max(6.,floor(uRibs+.5)), K=9.; vec2 q=vec2(uv.x*R,uv.y*K); float row=floor(q.y); q.x+=mod(row,2.)*.5; vec2 e=fract(q)-.5; float jr=h3(vec3(mod(floor(q.x),R),row,8.)).x; float dd=abs(e.x)+abs(e.y)*.8+.12*(m-.5); float b=1.-smoothstep(.2,.56,dd), tip=1.-smoothstep(.05,.16,length(e-vec2(0.,-.06))); col=mix(uC2,uC1,b); col=mix(col,uC3,.55*smoothstep(.45,.8,jr+.4*(uv.y-.5))*b); col*=.55+.6*b; col=mix(vec3(.1,.16,.05)*(.5+.9*b),col,smoothstep(0.,.55,uRipe)); col=mix(col,vec3(.2,.11,.04),tip*.75); h=.25+.6*b+.2*tip; r+=.2*(1.-b); }
  else if(uType==18){ // overlapping scales: artichoke, hop cone, asparagus tip. uRibs: scales in one ring. c2 is the edge
    float R=max(3.,floor(uRibs+.5)), K=uBloom>.01?floor(uBloom*100.+.5):8.; float best=0.; vec3 cc=uC1*.4; float hh=0.; float yv=uRipe<.01?1.-uv.y:uv.y; for(int j=2;j>=-1;j--){ float row=floor(yv*K)-float(j); float x=uv.x*R+mod(row,2.)*.5; float cx=fract(x)-.5; float yy=(yv*K-row); float jr=h3(vec3(mod(floor(x),R),row,9.)).x; float top=1.7*(1.-pow(abs(cx)*2.,2.2)*.75)+.15*(jr-.5); float in1=step(yy,top)*step(-.1,yy); if(in1>.5){ float ed=smoothstep(.5,.02,top-yy); vec3 c0=mix(uC1,uC2,ed*.85+.15*(n-.5)); c0*=(.55+.5*sat(yy*.7+.1))*(.86+.28*jr); c0*=1.-.12*(1.-smoothstep(.0,.05,abs(cx))); cc=c0; hh=.25+.35*sat(yy*.6)+.12*(1.-abs(cx)*2.); } } col=cc; h=hh; }
  col=mix(col,vec3(.5,.56,.64),(uType==18?0.:uBloom)*smoothstep(.2,.7,n*.6+m*.4)*.7); r=mix(r,.8,uBloom*.7);
  vec4 bw=voro3(d*3.+m*.5,1.); float bz=step(1.-uWear*.7,bw.z); col=mix(col,vec3(.16,.09,.035),bz*.7*(1.-smoothstep(.08,.24,bw.x)));
  s.col=max(col,vec3(.004)); s.h=h; s.rough=clamp(r+.08*(m-.5),.12,1.); s.trans=tr; s.a=1.; }`,Tv=`
uniform int uType; uniform vec3 uC1,uC2;
void surf(vec2 uv, out S s){
  float n=fbm(uv*4.,vec2(4.),6), f=fbm(uv*96.,vec2(96.),3), h=0.; vec3 col; float r=.95;
  if(uType==2){ float rp=fbm(vec2(uv.x*6.,uv.y*26.)+vec2(0.,n*3.),vec2(6.,26.),3); h=.35*n+.2*rp+.2*f; col=mix(uC2,uC1,sat(n*.7+rp*.4))*(.8+.4*f); }
  else {
    float acc=0.,tone=.5; for(int k=0;k<4;k++){ float sc=6.*exp2(float(k)); vec2 p=uv*sc+(vec2(vn(uv*sc*2.,vec2(sc*2.)),vn(uv*sc*2.+9.,vec2(sc*2.)))-.5)*.5; vec4 v=voro(p,vec2(sc),1.); float hr=h3(vec3(v.zw,40.+float(k))).x; float rad=.18+.36*hr; float b=sqrt(max(0.,1.-(v.x*v.x)/(rad*rad)))*step(.35,hr)*(.55/sc*6.); if(b>acc){acc=b; tone=h3(vec3(v.zw,60.)).y;} }
    h=.5*n+acc*.8+.12*f; col=mix(uC2,uC1,sat(h*.95-.05))*(.62+.76*tone*step(.01,acc)+.3*step(acc,.01))*(.75+.5*f);
    vec2 ps=vec2(14.); vec4 st=voro(uv*ps+40.,ps,.9); vec3 sr=h3(vec3(st.zw,77.)); float rad=.1+.14*sr.y; float b=step(uType==0?.86:.95,sr.x)*(1.-smoothstep(rad*.8,rad,st.x+.05*(f-.5))); col=mix(col,mix(vec3(.23,.2,.16),vec3(.32,.31,.29),sr.z)*(.7+.6*f),b); h=mix(h,.75+.25*(1.-st.x/rad),b); r=mix(r,.7,b);
    float straw=0.; for(int k=0;k<(uType==1?4:2);k++){ float a=float(k)*.9+.4; float sc=22.; vec2 p=uv*sc+float(k)*3.7; vec2 i=floor(p); vec3 jr=h3(vec3(wrap(i,vec2(sc)),50.+float(k))); a+=jr.x*6.; vec2 q=fract(p)-.5; q=mat2(cos(a),-sin(a),sin(a),cos(a))*q; straw=max(straw,step(uType==1?.3:.8,jr.y)*(1.-smoothstep(.02,.05,abs(q.y+.3*q.x*q.x)))*(1.-smoothstep(.28,.36,abs(q.x)))); }
    vec3 sc2=uType==1?mix(vec3(.26,.24,.1),vec3(.12,.16,.05),vn(uv*30.,vec2(30.))):vec3(.34,.26,.13); col=mix(col,sc2,straw*.8); h+=straw*.18; }
  s.col=col; s.h=h; s.rough=r; s.trans=0.; s.a=1.; }`,Nc={leaf:wv,bark:Sv,fruit:Av,ground:Tv};var Af=Math.PI*2,Ls=(n,e,t)=>`rgb(${n*255|0},${e*255|0},${t*255|0})`;function Ha(n,e){e=$e(e,0,1);let t=n.a??.6,i=n.b??1,r=t/(t+i),s=Math.pow(e,t)*Math.pow(1-e,i)/(Math.pow(r,t)*Math.pow(1-r,i));return n.lobe&&(s*=1-n.lobe*Math.pow(.5+.5*Math.cos(Af*Math.pow(e,.85)*Math.round(n.lobes)),1.4)*Math.min(1,e*6)),s*(n.w??.3)*.5}function Gr(n,e,t,i,r){n.globalCompositeOperation="lighter",n.lineCap="round";for(let[s,o]of[[3.2,.16],[1.8,.28],[.8,.56]]){n.strokeStyle=Ls(0,r*o,0);let a=e.length-1,l=a>6?2:1;for(let c=0;c<a;c+=l){n.lineWidth=Math.max(9e-4,G(t,i,c/a)*s),n.beginPath(),n.moveTo(...e[c]);for(let u=1;u<=l&&c+u<=a;u++)n.lineTo(...e[c+u]);n.stroke()}}n.globalCompositeOperation="source-over"}function Ga(n,e,t,i,r=.5){n.lineCap="round";let s=e.length-1;for(let[o,a]of[[1,.55],[.6,.8],[.25,1]])for(let l=0;l<s;l++)n.strokeStyle=Ls(1,a,r),n.lineWidth=G(t,i,l/s)*o,n.beginPath(),n.moveTo(...e[l]),n.lineTo(...e[l+1]),n.stroke()}function Wa(n,e,t,i,r,s,o,a,l=2){n.save(),n.translate(i,r),n.rotate(s),n.scale(o,o);let c=l>1?220:l?60:22,u=di(t),h=di(t),f=(e.arc??.04)*t.n(),g=e.wob??.03,m=b=>f*Math.sin(Math.PI*b),x={},d=Math.round(e.teeth||0);for(let b of[-1,1]){let _=1+t.n()*.05,M=[];for(let v=0;v<=c;v++){let w=v/c,D=Ha(e,w)*_,T=w;if(D*=1+g*(u(w*5+b*40)+.6*h(w*17+b*90)+(e.frill||0)*u(w*60+b*70)),d){let C=w*d,z=C-Math.floor(C),k=(e.serr||.02)*Math.sin(Math.PI*Math.min(1,w*1.05))*(1+.4*u(Math.floor(C)*3.7+b));D+=k*(z<.82?z/.82:(1-z)/.18)-k*.3,T+=z*k*.7}M.push([m(w)+b*Math.max(0,D),Math.min(T,1)])}x[b]=M}let p=()=>{n.beginPath(),x[-1].forEach((b,_)=>_?n.lineTo(...b):n.moveTo(...b));for(let b=c;b>=0;b--)n.lineTo(...x[1][b]);n.closePath()};p(),n.fillStyle=Ls(1,0,a),n.fill(),n.save(),p(),n.clip();let y=e.veinW??.012,S=(b,_)=>Array.from({length:_+1},(M,v)=>b(v/_));if(e.parallel){let b=Math.round(e.parallel);for(let _=-b;_<=b;_++)if(_){let M=_/(b+.5)+t.n()*.01;Gr(n,S(v=>[m(v)+M*Ha(e,v),v],24),y*(_%4?.16:.3),y*.1,_%4?.3:.55)}}else if(l){let b=Math.round(e.veins??9),_=e.rise??.2,M={"-1":[],1:[]};for(let v of[-1,1])for(let w=0;w<b;w++){let D=(e.v0??.03)+.9*Math.pow((w+(v>0?.4:0)+t.n()*.12)/b,e.vp??1.05);if(D<0)continue;let T=Math.min(.995,D+_*(1-D*.45)*(1+t.n()*.1)),C=Ha(e,T)+.01,z=t.n()*.012,k=S(B=>{let X=Math.pow(B,1.25);return[m(D)+v*C*B,D+(T-D)*G(B,X,.8)+z*Math.sin(B*7)]},12);M[v].push(k),Gr(n,k,y*.55,y*.14,.78)}if(l>1)for(let v of[-1,1])for(let w=0;w<M[v].length;w++){let D=M[v][w],T=M[v][w+1],C=9+t.i(0,5);for(let z=1;z<C;z++){let k=(z+t.n()*.3)/C*11.9,B=$e(Math.floor(k),0,11),X=k-B,j=[G(D[B][0],D[B+1][0],X),G(D[B][1],D[B+1][1],X)],Y=T?T[$e(B+t.i(-1,1),0,12)]:[j[0]*.9,j[1]+.08],ee=()=>t.n()*.008,Q=G(j[0],Y[0],.5)+ee(),R=G(j[1],Y[1],.5)+ee();Gr(n,[j,[G(j[0],Q,.5)+ee(),G(j[1],R,.5)],[Q,R],Y],y*.16,y*.12,.42),t.r()<.7&&Gr(n,[[Q,R],[Q+v*t.f(.01,.03),R+ee()],[Q+v*t.f(.02,.05),R+ee()*2]],y*.12,y*.07,.3)}}}if(Gr(n,S(b=>[m(b),b*.985],l>1?30:6),y*(e.ribW??1.5),y*.2,1),n.restore(),e.cuts){let b=Math.round(e.veins??9);n.fillStyle="#000";for(let _ of[-1,1])for(let M=0;M<b-1;M++){let v=.1+.82*(M+.75)/b,w=Math.min(1,v+.13),D=Ha(e,w);if(t.r()<.12)continue;let T=t.f(.3,.5),C=t.f(.02,.032);n.beginPath();let z=Y=>[_*D*Y*1.35,G(v,w,Y*1.35)],k=z(T),B=z(1),X=-.3*_,j=1;if(n.moveTo(...k),n.quadraticCurveTo(k[0]+_*.02,k[1]+C*1.6,B[0],B[1]+C*1.7),n.lineTo(B[0]+_*.1,B[1]),n.lineTo(B[0],B[1]-C*.8),n.quadraticCurveTo(k[0]+_*.02,k[1]-C*1.2,...k),n.fill(),t.r()<.65){let Y=z(t.f(.2,.28));n.beginPath(),n.ellipse(Y[0],Y[1],t.f(.018,.034),t.f(.007,.013),_*.55,0,Af),n.fill()}}}n.restore()}var qa={simple(n,e,t){let i=e.pet??.1;i>.005&&Ga(n,[[0,0],[t.n()*.01,i*.5],[0,i+.03]],e.petW??.016,(e.petW??.016)*.8),Wa(n,e,t,0,i,0,.985-i,t.f(.35,.65),2)},palmate(n,e,t){let i=e.pet??.2,r=Math.round(e.n??5)|1,s=.97-i,o=[],a=t.f(.4,.6);for(let h=0;h<r;h++){let f=(h-(r-1)/2)/((r-1)/2||1);o.push({a:f*(e.fan??1.9)+t.n()*.04,l:s*(1-(e.fall??.4)*Math.pow(Math.abs(f),1.2))*(1+t.n()*.03)})}let l=(h,f)=>[-Math.sin(h.a)*h.l*f,i+Math.cos(h.a)*h.l*f],c=e.web??.5;n.fillStyle=Ls(1,0,a),n.beginPath(),n.moveTo(0,i+.01),o.forEach((h,f)=>{let g=l(h,c*1.18);if(!f)n.lineTo(...g);else{let m={a:(h.a+o[f-1].a)/2,l:(h.l+o[f-1].l)/2};n.quadraticCurveTo(...l(m,c*.97),...g)}}),n.closePath(),n.fill();let u=o.map((h,f)=>[Math.abs(h.a),h]).sort((h,f)=>f[0]-h[0]);for(let[,h]of u)Wa(n,{...e,pet:0},t,0,i,h.a,h.l,a,2);for(let[,h]of u)Gr(n,Array.from({length:13},(f,g)=>l(h,g/12*.96)),(e.veinW??.012)*1.3,.002,1);Ga(n,[[0,0],[t.n()*.012,i*.5],[0,i]],e.petW??.016,e.petW??.016)},pinnate(n,e,t,i=0){let r=e.pet??.12,s=Math.round(e.pairs??5),o=.96-r,a=t.n()*.03,l=u=>a*Math.sin(Math.PI*u),c=e.noTip?1:1-(e.tip??.28);for(let u=0;u<s;u++)for(let h of t.r()<.5?[-1,1]:[1,-1]){let f=(u+.3+h*(e.alt??.1)+t.n()*.08)/s,g=r+o*c*Math.pow($e(f),e.sp??.95),m=Math.pow(Math.sin(Math.PI*$e(G(e.lo??.3,1,f)*.97)),e.pf??.7),x=(e.leaflet??.3)*m*(1+t.n()*.08),d=-h*((e.ang??1.05)-f*(e.close??.35)+t.n()*.07);x<.008||(e.sub?(n.save(),n.translate(l(f),g),n.rotate(d),n.scale(x,x),qa.pinnate(n,{...e.sub,pet:.02},t,i+1),n.restore()):Wa(n,e,t,l(f),g,d,x,t.f(.25,.75),i?0:e.lod??2))}if(!e.noTip){let u=r+o*c;e.sub?(n.save(),n.translate(l(c),u),n.scale(e.tip??.28,e.tip??.28),qa.pinnate(n,{...e.sub,pet:.02},t,i+1),n.restore()):Wa(n,e,t,0,u,t.n()*.08,o*(e.tip??.28)+.02,t.f(.35,.65),i?0:e.lod??2)}Ga(n,Array.from({length:9},(u,h)=>[l(h/8),h/8*(r+o*c)]),e.petW??.014,.004)},needles(n,e,t){let i=Math.round(e.count??160),r=e.tuft?.2:.8;Ga(n,[[0,0],[0,r*.5],[0,r]],.022,.012,.1);for(let s=0;s<i;s++){let o=t.sign(),a=e.tuft?t.f(.02,1):s/i,l=a*r,c=-o*(e.tuft?t.f(0,1.15)*(1.1-a*.5):G(e.ang??.95,.25,a*a)*t.f(.55,1.1)),u=(e.len??.2)*t.f(.75,1.1)*(e.tuft?1:1-a*a*.35),h=t.n()*.12,f=-Math.sin(c)*u,g=Math.cos(c)*u,m=[f*.5-g*h*.5,l+g*.5+f*h*.5],x=e.nw??.01,d=t.r();for(let[p,y]of[[1,0],[.35,.5]])n.strokeStyle=Ls(1,y,d),n.lineCap="round",n.lineWidth=x*p,n.beginPath(),n.moveTo(0,l),n.quadraticCurveTo(...m,f,l+g),n.stroke()}}};function*Tf(n,e){let t=n.cols,i=n.rows,r=n.px,s=n.px,o=document.createElement("canvas");o.width=r,o.height=s;let a=o.getContext("2d");a.fillStyle="#000",a.fillRect(0,0,r,s);let l=r/t,c=s/i;for(let u=0;u<t*i;u++){let h=(u%t+.5)*l,f=(Math.floor(u/t)+1)*c;a.save(),a.beginPath(),a.rect(h-l/2,f-c,l,c),a.clip(),a.translate(h,f),a.scale(l/n.aspect,-c),a.translate(0,.006),a.lineJoin="round",(qa[n.type]||qa.simple)(a,n,new en(e+u*977)),a.restore(),yield}return o}var Ev="in vec3 position; out vec2 vUv; void main(){ vUv=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",Rv=Sf+`in vec2 vUv; out vec4 o; uniform int uOut; uniform sampler2D uData; uniform vec2 uTexel,uSlope; uniform float uAO; uniform bool uSphere,uWrap;
`,Cv=`
void main(){
  if(uOut==0||uOut==1){ S s; surf(vUv,s); o=uOut==0?vec4(s.h,s.rough,s.trans,s.a):vec4(s.col,s.a); return; }
  float h=texture(uData,vUv).r;
  if(uOut==2){ vec2 e=uTexel; float l=texture(uData,vUv-vec2(e.x,0)).r,r=texture(uData,vUv+vec2(e.x,0)).r,d=texture(uData,vUv-vec2(0,e.y)).r,u=texture(uData,vUv+vec2(0,e.y)).r; vec2 k=uSlope; if(uSphere) k.x/=max(.2,sin(vUv.y*3.14159)); o=vec4(normalize(vec3(-(r-l)*.5*k.x,-(u-d)*.5*k.y,1.))*.5+.5,1.); return; }
  float occ=0.; for(int i=0;i<20;i++){ float a=float(i)*2.4, q=(1.+float(i))*1.1; float s=texture(uData,vUv+vec2(cos(a),sin(a))*q*uTexel).r; occ+=max(0.,s-h); }
  vec4 dt=texture(uData,vUv); o=vec4(clamp(1.-occ/20.*uAO,0.,1.),dt.g,dt.b,1.);
}`,Xa=class{constructor(e){this.r=e,this.cam=new Xi,this.scene=new wi,this.quad=new Vt(new Un(2,2)),this.quad.frustumCulled=!1,this.scene.add(this.quad),this.mats={},this.cache=new Map,this.tick=0,this.maxAniso=Math.min(8,e.capabilities.getMaxAnisotropy())}mat(e){return this.mats[e]??=new Lr({glslVersion:$i,vertexShader:Ev,fragmentShader:Rv+Nc[e]+Cv,uniforms:{},depthTest:!1,depthWrite:!1})}async prime(){let e=new wi,t=this.target(4,4,{}),i=this.r.getRenderTarget();for(let s in Nc){let o=new Vt(this.quad.geometry,this.mat(s));e.add(o)}this.r.setRenderTarget(t);let r=this.r.compileAsync(e,this.cam);this.r.setRenderTarget(i),await r,t.dispose()}target(e,t,i){return new $t(e,t,{depthBuffer:!1,wrapS:Mi,wrapT:Mi,...i})}run(e,t,i,r,{slope:s,ao:o=3,sphere:a=!1}){this.scale&&(t=Math.max(128,Math.round(t*this.scale)),i=Math.max(128,Math.round(i*this.scale)));let l=this.mat(e),c=this.r,u=c.getRenderTarget(),h={generateMipmaps:!0,minFilter:jn,magFilter:Wt,anisotropy:this.maxAniso},f={uSeed:{value:1},uOut:{value:0},uData:{value:null},uTexel:{value:new ut(1/t,1/i)},uSlope:{value:new ut(s[0]*t,s[1]*i)},uAO:{value:o},uSphere:{value:a}};for(let p in r)f[p]={value:typeof r[p]=="string"?new Qe(r[p]):r[p]};for(let p in f)(l.uniforms[p]??={}).value=f[p].value;l.uniformsNeedUpdate=!0,this.quad.material=l;let g=this.target(t,i,{type:bn,minFilter:Wt,magFilter:Wt}),m=this.target(t,i,{...h,colorSpace:Ot}),x=this.target(t,i,h),d=this.target(t,i,h);return[g,m,x,d].forEach((p,y)=>{l.uniformsNeedUpdate=!0,l.uniforms.uOut.value=y,l.uniforms.uData.value=y>1?g.texture:null,c.setRenderTarget(p),c.render(this.scene,this.cam)}),c.setRenderTarget(u),g.dispose(),{map:m.texture,normal:x.texture,orm:d.texture,targets:{map:m,normal:x,orm:d},w:t,h:i,dispose(){m.dispose(),x.dispose(),d.dispose()}}}cached(e,t){e=(this.scale||1)+e;let i=this.cache.get(e);return i||(i={v:t()},this.cache.set(e,i)),i.t=++this.tick,i.v}sweep(e){for(let[t,i]of this.cache)i.t<e&&!/^[\d.]+(G|L77\[)/.test(t)&&(i.v.dispose(),this.cache.delete(t))}leaf(...e){let t=this.leafSteps(...e),i;for(;!(i=t.next()).done;);return i.value}*leafSteps(e,t,i,r){e={cols:2,rows:2,aspect:.8,px:2048,...e};let s=[0,.33,.66,1].map((l,c)=>i<=0?0:$e(i+(l-.5)*.55*Math.min(1,i*2.5))),o="L"+t+JSON.stringify([e,s,r]),a=this.cache.has((this.scale||1)+o)?null:yield*Tf(this.scale?{...e,px:Math.round(e.px*this.scale)}:e,t);return this.cached(o,()=>{let l=new Cr(a);l.minFilter=jn,l.colorSpace=Bn;let c=e.depth??.012,u=this.run("leaf",e.px,e.px,{uSeed:t%9999,uSrc:l,uGrid:new ut(e.cols,e.rows),uAspect:e.aspect,uRet:e.ret??46,uBulge:e.bulge??.5,uVeinAmt:e.veinAmt??.5,uRough:e.rough??.5,uTrans:e.trans??.7,uDamage:r*(e.wear??1),uBloom:e.bloom??0,uBaseAmt:e.baseAmt??0,uMottle:e.mottle??.5,uVar:e.var??.3,uC1:e.c1??"#4a6b2a",uC2:e.c2??"#38571f",uVein:e.vein??"#8fa65a",uY:e.y??"#c9a227",uR:e.r??"#b5651d",uB:e.br??"#5e3d20",uBase:e.base??"#cfd8a0",uEdge:e.edge??"#7a3b35",uEdgeAmt:e.edgeAmt??0,uAge:new St(...s)},{slope:[c/e.aspect/e.cols,c/e.rows],ao:2.2});return l.dispose(),u})}bark(e,t){let i={fissure:0,plate:1,smooth:2,birch:3,palm:4,stem:5}[e.type??"fissure"],r=i===5?512:1024;return this.cached("B"+t+JSON.stringify(e),()=>this.run("bark",r,r,{uSeed:t%9999,uType:i,uC1:e.c1,uC2:e.c2,uC3:e.c3??e.c1,uRough:e.rough??.9,uScale:e.scale??7,uStretch:e.stretch??.4,uCrack:e.crack??.3,uLichen:e.lichen??0},{slope:[e.depth??.05,e.depth??.05],ao:5}))}fruit(e,t,i,r){let s={skin:0,apple:1,citrus:2,peach:3,melon:4,pumpkin:5,strawberry:6,corn:7,banana:8,husk:9,disc:10,berry:11,root:12,bulb:13,curd:14,tuber:15,net:16,pine:17,scales:18}[e.skin??"skin"];return this.cached("F"+t+JSON.stringify([e,i,r]),()=>this.run("fruit",1024,512,{uSeed:t%9999,uType:s,uC1:e.c1,uC2:e.c2??e.c1,uC3:e.c3??"#6f8f35",uRough:e.rough??.3,uRipe:e.ripeFix??i,uRibs:Math.round(e.ribs??10),uBloom:e.bloom??0,uWear:r,uTrans:e.trans??0},{slope:[(e.depth??.02)/6.283,(e.depth??.02)/3.1416],ao:1.6,sphere:!0}))}ground(e,t){return this.cached("G"+t+JSON.stringify(e),()=>this.run("ground",1024,1024,{uSeed:t%9999,uType:{soil:0,grass:1,sand:2}[e.type],uC1:e.c1,uC2:e.c2},{slope:[.03,.03],ao:3}))}preview(e,t,i=256){this.blit??=new mn({uniforms:{t:{value:null},m:{value:0}},vertexShader:"varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:"uniform sampler2D t; uniform int m; varying vec2 u; void main(){ vec4 c=texture2D(t,u); if(m==0){ c.rgb=pow(c.rgb,vec3(1./2.2)); } if(m==2) c.rgb=vec3(c.g); if(m==3) c.rgb=vec3(c.r); if(m==4) c.rgb=vec3(c.b); if(m>0) c.a=1.; gl_FragColor=c; }",depthTest:!1});let r={map:0,normal:1,rough:2,ao:3,trans:4}[t],s=i,o=Math.round(i*e.h/e.w),a=new $t(s,o,{depthBuffer:!1}),l=this.r.getRenderTarget();this.blit.uniforms.t.value=r===0?e.map:r===1?e.normal:e.orm,this.blit.uniforms.m.value=r,this.quad.material=this.blit,this.r.setRenderTarget(a),this.r.render(this.scene,this.cam);let c=this.canvas({w:s,h:o,targets:{x:a}},"x",r===0);return this.r.setRenderTarget(l),a.dispose(),c}canvas(e,t,i=!1){let{w:r,h:s}=e,o=new Uint8Array(r*s*4);this.r.readRenderTargetPixels(e.targets[t],0,0,r,s,o);let a=document.createElement("canvas");a.width=r,a.height=s;let l=a.getContext("2d"),c=l.createImageData(r,s);for(let u=0;u<s;u++)c.data.set(o.subarray((s-1-u)*r*4,(s-u)*r*4),u*r*4);if(!i)for(let u=3;u<c.data.length;u+=4)c.data[u]=255;if(t==="orm")for(let u=2;u<c.data.length;u+=4)c.data[u]=0;return l.putImageData(c,0,0),a}};ni();ni();var Ya={uTime:{value:0},uWind:{value:.35},uTall:{value:5},uView:{value:0}},Ef=`
uniform float uTime,uWind,uTall; 
vec3 sway(vec3 p){ float k=pow(clamp(p.y/uTall,0.,1.2),1.6)*uTall*uWind, s=1./(uTall*.3+.2); float t=uTime;
  vec3 a=vec3(1.,0.,.45)*(.018+.014*sin(t*.9+p.x*s*.6)+.007*sin(t*2.1+p.z*s*1.7));
  a+=.006*vec3(sin(t*2.6+p.y*s*4.+p.z*s*3.),.6*sin(t*3.1+p.x*s*4.),cos(t*2.3+p.x*s*3.)); return a*k; }
`,Rf=`
vec4 mvPosition=vec4(transformed,1.);
#ifdef USE_INSTANCING
  #ifdef LEAF
    mvPosition.xz+=uWind*position.y*position.y*vec2(.05*sin(uTime*5.3+aInfo.y*40.),.13*sin(uTime*4.1+aInfo.y*61.));
  #endif
  mvPosition=instanceMatrix*mvPosition;
#endif
mvPosition.xyz+=sway(mvPosition.xyz); vec3 gW=mvPosition.xyz; mvPosition=modelViewMatrix*mvPosition; gl_Position=projectionMatrix*mvPosition;`,Iv=lt.lights_physical_pars_fragment.replace("reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );",`reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
  #ifdef LEAF
    float back=saturate(dot(-geometryNormal,directLight.direction)), fwd=pow(saturate(dot(-geometryViewDir,directLight.direction)),6.);
    reflectedLight.directDiffuse += gTrans*directLight.color*RECIPROCAL_PI*(back*(1.+1.4*fwd)+.12);
  #endif`),Lv=`
if(uView>0.){ vec3 dv=diffuseColor.rgb; if(uView>1.5) dv=pow(normal*.5+.5,vec3(2.2)); if(uView>2.5) dv=pow(vec3(roughnessFactor),vec3(2.2)); if(uView>3.5) dv=vec3(gAO*gAO);
#ifdef LEAF
 if(uView>4.5) dv=gTrans*2.;
#else
 if(uView>4.5) dv=vec3(0.);
#endif
 gl_FragColor=linearToOutputTexel(vec4(dv,gl_FragColor.a)); }
#include <dithering_fragment>`;function Cf(n,e,t,i){let r=e?`#define LEAF
`:"";return n.customProgramCacheKey=()=>"fol"+(e?1:0)+(i?"t":"")+n.type,n.onBeforeCompile=s=>{Object.assign(s.uniforms,Ya,{uUnder:{value:new Qe(t??"#7d9166")}}),n.userData.shader=s,s.vertexShader=r+s.vertexShader.replace("#include <common>",`#include <common>
${Ef}
#ifdef USE_INSTANCING
attribute vec4 aInfo;
#endif
varying vec2 vInfo;`).replace("#include <project_vertex>",Rf+`
#ifdef USE_INSTANCING
vInfo=aInfo.xy;
#else
vInfo=vec2(1.);
#endif`).replace("#include <worldpos_vertex>",`#if defined(USE_ENVMAP)||defined(DISTANCE)||defined(USE_SHADOWMAP)||defined(USE_TRANSMISSION)||NUM_SPOT_LIGHT_COORDS>0
vec4 worldPosition=modelMatrix*vec4(gW,1.);
#endif`),s.fragmentShader=r+s.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vInfo; uniform float uView; uniform vec3 uUnder; vec3 gTrans=vec3(0.); float gAO=1.;`).replace("#include <lights_physical_pars_fragment>",Iv).replace("#include <map_fragment>",`#include <map_fragment>
        #ifdef LEAF
          { vec2 tx=vMapUv*vec2(textureSize(map,0)); vec2 a=dFdx(tx),b=dFdy(tx); float lod=max(0.,.5*log2(max(dot(a,a),dot(b,b)))); diffuseColor.a*=1.+lod*${i?".07":".2"}; }
          vec3 topCol=diffuseColor.rgb; if(!gl_FrontFacing) diffuseColor.rgb=mix(diffuseColor.rgb,uUnder*(.35+.65*dot(topCol,vec3(.3,.6,.1))/.12),.42);
        #endif`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        #ifdef LEAF
          if(!gl_FrontFacing) roughnessFactor=min(1.,roughnessFactor+.22);
          gTrans=pow(max(topCol,vec3(0.)),vec3(.82))*vec3(1.05,1.12,.42)*texelRoughness.b*1.15;
        #endif`).replace("#include <aomap_fragment>",`#include <aomap_fragment>
        gAO=vInfo.x;
        #ifdef USE_AOMAP
          gAO*=ambientOcclusion;
        #endif
        reflectedLight.indirectDiffuse*=vInfo.x; reflectedLight.indirectSpecular*=vInfo.x*vInfo.x; reflectedLight.directSpecular*=mix(.35,1.,vInfo.x);
        #ifdef LEAF
          reflectedLight.indirectDiffuse+=gTrans*.16*vInfo.x*ambientLightColor;
        #endif`).replace("#include <dithering_fragment>",Lv)},n}function If(n,e){let t=new Dr({depthPacking:cc,map:e?n:null,alphaTest:e?.45:0,side:Qt});return t.customProgramCacheKey=()=>"dep"+e,t.onBeforeCompile=i=>{Object.assign(i.uniforms,Ya),i.vertexShader=(e?`#define LEAF
`:"")+i.vertexShader.replace("#include <common>",`#include <common>
${Ef}
#ifdef USE_INSTANCING
attribute vec4 aInfo;
#endif`).replace("#include <project_vertex>",Rf)},t}function Fc(n,e={}){let t=new Pr({map:n.map,normalMap:n.normal,roughnessMap:n.orm,aoMap:n.orm,roughness:1,metalness:0,side:Qt,alphaTest:.45,alphaToCoverage:!0,specularIntensity:e.spec??.75});return t.normalScale.setScalar(e.normalScale??1),e.sheen&&(t.sheen=e.sheen,t.sheenRoughness=.6,t.sheenColor=new Qe("#dfe6d0")),t.userData.depth=If(n.map,!0),Cf(t,!0,e.under,e.thin)}function Uc(n,e={}){let t=new Pr({map:n.map,normalMap:n.normal,roughnessMap:n.orm,aoMap:n.orm,roughness:1,metalness:0,vertexColors:!!e.vertexColors,clearcoat:e.coat??0,clearcoatRoughness:.24});return t.normalScale.setScalar(e.normalScale??1),e.double&&(t.side=Qt),e.fuzz&&(t.sheen=e.fuzz,t.sheenRoughness=.5,t.sheenColor=new Qe("#ffd9b8")),t.userData.depth=If(n.map,!1),Cf(t,!1)}var Pv=n=>n*1.5+.15,Lf={litter:0,growth:1,fullness:1,branching:1,spread:1,leafSize:1,droop:1,season:.4,fruit:1,fruitSize:1,ripe:.85,wear:.1,mutate:0,count:1,stage:5},rr=[{name:"Sprout",growth:.1,green:1,fruit:0,size:.3,ripe:0,bloom:0},{name:"Seedling",growth:.24,leaf:.8,green:1,fruit:0,size:.35,ripe:0,bloom:0},{name:"Growing",growth:.54,green:.95,fruit:0,size:.6,ripe:0,bloom:1},{name:"Unripe",growth:.8,green:.6,fruit:1,size:.7,ripe:.04,bloom:.25},{name:"Ripe",growth:1,green:0,fruit:1,size:1,ripe:null,bloom:null}],Za=n=>JSON.parse(JSON.stringify(n));function*Pf(n,e,t,i,r=1){let s=Et[e],o=s.farm?{...rr[$e(Math.round(i.stage??5),1,5)-1],n:$e(Math.round(i.stage??5),1,5)}:null;o&&o.n<5&&(i={...i,season:Math.min(i.season,.4),ripe:i.ripe*o.ripe});let a=fi(e+":"+t),l=new en(a),c=i.mutate,u=n.tick+1,h=($,H,ce)=>{for(let pe in H)$[pe]&&($[pe]="#"+new Qe($[pe]).lerp(new Qe(H[pe]),ce).getHexString())},f=ji(Za(s.g),new en(a+1),c),g={},m={};for(let $ in s.organs)g[$]=Rs(ji(Za(s.organs[$]),new en(a+fi($)),c));let x=($,H,ce,pe)=>{let be=new Qe(ce),Me={},U={},K=new Qe;be.getHSL(Me,Ot);for(let se of H)if($[se]){K.set($[se]).getHSL(U,Ot);let ye=K.clone().setHSL(Me.h,$e(G(U.s,Me.s,.8)),$e(G(U.l,Me.l,.45)),Ot);$[se]="#"+K.set($[se]).lerp(ye,pe).getHexString()}};for(let $ in g){let H=g[$];(H.kind==="leaf"||e==="aloe")&&i.leafHex&&(x(H,["c1","c2",e==="aloe"?"c3":"vein","under","base","edge"],i.leafHex,1),x(H,["y","r"],i.leafHex,.45)),i.fruitHex&&(s.crop??["fruit"]).includes($)&&H.kind!=="leaf"&&x(H,["c1","c2",...s.crop3?["c3"]:[]],i.fruitHex,1),i.fruitHex&&s.veins&&$==="leaf"&&x(H,["vein"],i.fruitHex,1),i.flowerHex&&($==="flower"||H.form==="ear"&&e==="lavender")&&x(H,["c1","c2","vein","base"],i.flowerHex,1)}if(o&&o.n<5)for(let $ in g)["root","bulb"].includes(g[$].skin)&&h(g[$],{c1:"#dfe3b0",c2:"#e6e6c0"},.42);if(o?.green)for(let $ in g){let H=g[$];H.ripens&&h(H,{c1:"#6f9a3a",c2:"#4d782a",vein:"#a9c46c"},o.green),H.kind==="cluster"&&s.cat==="Crops"&&h(H,{c1:"#9fb456",c2:"#7c973f"},o.green)}let d=s.evergreen?Math.min(i.season,.5):i.season,p=s.evergreen?0:Kt(.5,.95,d)*1.05,y=s.evergreen?0:Kt(.86,1,d),S=o&&o.n<5,b=s.show?[0,0,0,.3,1][o.n-1]:S?o.bloom:(1-Kt(.12,.3,i.season))*(s.farm?.4:1),_=S?o.fruit:s.farm?1:s.organs.flower&&s.organs.fruit&&e!=="sunflower"?1-b:1,M={stage:o?o.n:5,size:1,growth:i.growth*(o?.growth??1),fullness:i.fullness*(s.g.flowers&&s.cat==="Fruit"&&!s.evergreen?G(.45,1,Kt(.06,.26,i.season)):1),branching:i.branching,spread:i.spread,droop:i.droop,leafSize:i.leafSize*(o?.leaf??1)*G(.7,1,Kt(0,.25,i.season)),fruit:i.fruit*_,fruitSize:i.fruitSize*(o?.size??1),bloom:b,drop:y,wear:i.wear},v=Math.round(i.count),w=new Va(l);w.seedOf=a+3,s.tree&&(w.sink=Pv);let D=0,T=0,C=[];for(let $=0;$<v;$++){let H=w.rng=new en(a+31*$+7),ce=$?ji(Za(f),H,c*.3):f;if(w.yaw=$?H.f(0,6.283):0,w.origin=q(),w.cur=$,$){let Me=s.spacing??T*1.55*1,U=$*2.39996+l.n()*.2,K=Me*Math.sqrt($)*1.02;if(w.origin=s.cat==="Crops"?q((Math.round(Math.cos(U)*K/Me/1.3)*1.3+H.n()*.06)*Me,0,Math.round(Math.sin(U)*K/Me)*Me+H.n()*.1*Me):q(Math.cos(U)*K,0,Math.sin(U)*K),C.some(se=>se.distanceTo(w.origin)<Me*.5)){let se=H.f(0,6.3);w.origin.add(q(Math.cos(se),0,Math.sin(se)).multiplyScalar(Me*.55))}}C.push(w.origin.clone());let pe={...M,size:$?H.f(.78,1.1):1,growth:$e(M.growth*($?H.f(.82,1.08):1),.05,1),detail:r/Math.pow(v,.62)},be=pe.stage===1?vf(w,s,pe,q()):s.grow(w,ce,pe,q());if(be.next){let Me=be,U;for(;!(U=Me.next()).done;)yield .4*$/v+.05;be=U.value}if(yield .4*($+1)/v,D=Math.max(D,be.H),!$){for(let Me in w.organs)for(let U of w.organs[Me])T=Math.max(T,Math.hypot(U.p.x,U.p.z));T=Math.max(T,.02,be.W??0)}}let z={};for(let $ in g)z[$]=g[$].kind==="leaf"?(s.cover??.4)*(g[$].aspect??.7)*(g[$].w??.5)*1.3:0;g.flower&&s.g.flowers>5e3&&(z.flower=.22);let k=gf(w.organs,z),B;for(let $;;){if($=k.next(),$.done){B=$.value;break}yield .45}let X=0;for(let $ of C)X=Math.max(X,Math.hypot($.x,$.z));if(X+=T,p>.35&&w.organs.leaf&&s.cat!=="Crops"&&(i.litter||!s.tree)){let $=Math.min(2600,Math.round(w.organs.leaf.length*.07*p+1400*y*p)),H=w.organs.leaf[0].s;for(let ce=0;ce<$;ce++){let pe=l.f(0,6.3),be=Math.pow(l.r(),.6)*X*1.25;w.organs.leaf.push({p:q(Math.cos(pe)*be,H*.05+l.r()*H*.08,Math.sin(pe)*be),q:new ln().setFromEuler(new Fn(-Math.PI/2+l.n()*.25,l.n()*.25,l.f(0,6.3),"YXZ")),s:H*l.f(.7,1.1),r:l.r(),tint:.85,ao:.85})}}let j=q(1e9,0,1e9),Y=q(-1e9,0,-1e9),ee=$=>{j.min($),Y.max($)};for(let $ in w.tubes)for(let H=w.tubes[$].pos,ce=0;ce<H.length;ce+=9)ee(q(H[ce],H[ce+1],H[ce+2]));let Q=q();for(let $ in w.organs)for(let H of w.organs[$])H.tint!==.85&&(s.farm&&ee(H.p),ee(Q.set(0,H.s*.9,0).applyQuaternion(H.q).add(H.p)),g[$]?.kind==="flower"&&(ee(Q.copy(H.p).addScalar(H.s*.5)),ee(Q.copy(H.p).addScalar(-H.s*.5))));let R=T;D=Y.y;let P=q((j.x+Y.x)/2,0,(j.z+Y.z)/2);T=Math.max(Y.x-j.x,Y.z-j.z)/2;let I=new Tn,Z={},L={n:0},O=($,H)=>($.castShadow=$.receiveShadow=!0,$.customDepthMaterial=H.userData.depth,$.frustumCulled=!1,I.add($),$);for(let $ in w.tubes){let H=w.tubes[$],ce=Rs(ji(Za($==="stem"?s.stem??s.bark:$==="twigBark"?s.twigBark:$==="stalk"?s.stalk:$==="post"?s.post:$==="silk"?s.silk:s.bark),new en(a+fi($)),c)),pe=o?.green&&$==="stem"&&s.organs.leaf?.ripens&&h(ce,{c1:"#83a848",c2:"#5f8634",c3:"#83a848"},o.green),be=s.paint?.[$]&&i[s.paint[$]];be&&x(ce,["c1","c2","c3"],be,1);let Me=n.bark(ce,a+fi($)%97);if(Z[$]=Me,B)for(let ye=0;ye<H.pos.length;ye+=3){ye%9e3===0&&(yield .55);let ge=.35+.65*B(q(H.pos[ye],H.pos[ye+1],H.pos[ye+2]));H.col[ye]*=ge,H.col[ye+1]*=ge,H.col[ye+2]*=ge}let U=new jt;U.setAttribute("position",new Rt(H.pos,3)),U.setAttribute("normal",new Rt(H.nor,3)),U.setAttribute("uv",new Rt(H.uv,2)),U.setAttribute("color",new Rt(H.col,3)),U.setIndex(H.idx);let K=Uc(Me,{vertexColors:!0,double:!0}),se=O(new Vt(U,K),K);se.name=$,L.n+=H.idx.length/3}yield .6;let W=0,ie=Object.keys(w.organs).length,te=new yt,ue=new Qe,Pe=q(),xe={organs:{},parts:w.parts,tubes:w.tubes,spots:C,rests:w.rests,foot:w.foot,patch:w.patch,rise:w.rise,feet:w.feet.length?w.feet:C};for(let $ in w.organs){yield .6+.38*W++/ie;let H=g[$],ce=w.organs[$];if(!H||!ce.length)continue;let pe=new en(a+fi($)+5),be=[],Me=[],U=a+fi($)%991;if(H.kind==="leaf"){let se=yield*n.leafSteps(H,U,H.evergreen||s.cat==="Crops"&&!H.ripens&&p===0?0:$==="leaf"||$==="husk"?p:0,i.wear),ye=Fc(se,{under:H.under,spec:H.spec,thin:H.type==="needles"||!!H.sub});Z[$]=se;let ge=(H.cols??2)*(H.rows??2);for(let we=0;we<ge;we++)be.push(ka(H,we,{...H.bend,droop:(H.bend.droop??0)*(H.bend.droop<0?1:i.droop)},pe)),Me.push(ye)}else if(H.kind==="flower"){let se=yield*n.leafSteps(H,U,0,i.wear*.5),ye=Fc(se,{under:H.c1,spec:H.spec});Z[$]=se;for(let ge=0;ge<3;ge++)be.push(pf(H,pe)),Me.push(ye)}else for(let se=0;se<3;se++){let ye=n.fruit(H,U+se*53,$e(i.ripe+[0,-.22,.12][se]*Math.min(1,4*(1-i.ripe)+.5)*(i.ripe>.98?0:1)),i.wear*.5);yield,se||(Z[$]=ye),be.push(H.kind==="cluster"?mf(H,pe):za(H,pe,H.u,H.v)),Me.push(Uc(ye,{coat:H.coat,fuzz:H.fuzz}))}let K=be.map(()=>[]);for(let se of ce)se.b=Math.floor(se.r*be.length*.9999),K[se.b].push(se);xe.organs[$]={o:H,list:ce,geos:be,materials:Me,low:se=>{let ye=new en(a+fi($)+5);return be.map((ge,we)=>H.kind==="leaf"?ka({...H,nx:se.nx,ny:se.ny},we,{...H.bend,droop:(H.bend.droop??0)*(H.bend.droop<0?1:i.droop)},ye):za(H,ye,se.u,se.v))}},yield;for(let se=0;se<K.length;se++){let ye=K[se];if(!ye.length)continue;yield;let ge=be[se],we=new Float32Array(ye.length*4),F=O(new Wi(ge,Me[se],ye.length),Me[se]);ye.forEach((Te,Ee)=>{F.setMatrixAt(Ee,te.compose(Te.p,Te.q,Pe.setScalar(Te.s)));let Ie=Math.sin(Te.r*9173.1)*.045,fe=Te.tint??1;F.setColorAt(Ee,ue.setRGB(fe*(1+Ie),fe,fe*(1-Ie*1.5))),we.set([Te.ao??1,Te.r,0,0],Ee*4)}),ge.setAttribute("aInfo",new Kn(we,4)),F.name=$,L.n+=ge.index.count/3*ye.length}}return Ya.uTall.value=Math.max(D,.05),n.hold||n.sweep(u),{stage:o?o.n:5,mark:u,group:I,sets:Z,raw:xe,id:e,H:D,R:T,one:R,seed:a,mid:P,tris:Math.round(L.n),leaves:w.organs.leaf?.length??0,ground:s.ground,def:s,dispose(){I.traverse($=>{$.isMesh&&($.geometry.dispose(),$.customDepthMaterial.dispose(),$.material.dispose(),$.dispose?.())})}}}ni();var $a={add:(n,e)=>[n[0]+e[0],n[1]+e[1],n[2]+e[2]],sub:(n,e)=>[n[0]-e[0],n[1]-e[1],n[2]-e[2]],mul:(n,e)=>[n[0]*e,n[1]*e,n[2]*e],mad:(n,e,t)=>[n[0]+e[0]*t,n[1]+e[1]*t,n[2]+e[2]*t],dot:(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2],cross:(n,e)=>[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]],len:n=>Math.hypot(n[0],n[1],n[2]),dist:(n,e)=>Math.hypot(n[0]-e[0],n[1]-e[1],n[2]-e[2]),norm:n=>{let e=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/e,n[1]/e,n[2]/e]},lerp:(n,e,t)=>[n[0]+(e[0]-n[0])*t,n[1]+(e[1]-n[1])*t,n[2]+(e[2]-n[2])*t]};var Ja=n=>n<=.04045?n/12.92:Math.pow((n+.055)/1.055,2.4),Df=n=>{let e=typeof n=="string"?n.replace("#",""):0,t=e?parseInt(e.length===3?[...e].map(i=>i+i).join(""):e,16):n;return[Ja((t>>16&255)/255),Ja((t>>8&255)/255),Ja((t&255)/255)]},Wr=Ja,sr=n=>n<=0?0:n>=1?1:n<=.0031308?n*12.92:1.055*Math.pow(n,1/2.4)-.055;var Nf={grey:["#8f8b84","#5b5955","#bdb8ad","#8a6a4c"],pink:["#b08c7c","#6e5750","#d6bcac","#5f6066"],gold:["#c59a62","#8d6138","#e3c795","#a9552e"],rust:["#b2532f","#772f1d","#dc9763","#f0cda0"],blue:["#5c6771","#363e47","#8b98a3","#77604a"],cream:["#d8d3c5","#aba38f","#f0ede4","#a08a62"],charcoal:["#4b4a4b","#2b2b2e","#74716d","#70523a"],black:["#38322f","#1c1919","#625550","#7e3420"],green:["#5f7868","#32473c","#98ad99","#a8925e"],violet:["#7a62a6","#3f2f68","#b8a2dd","#dd8fc2"],teal:["#3f8c92","#1e525d","#8bd0c9","#e4bf72"],candy:["#d98ba5","#9d4d6c","#f5c8d2","#f6e0a6"],ice:["#8db7d4","#4a789f","#d8edf7","#74d2e2"],lime:["#8f9f45","#4d5c25","#c9d27c","#6b4f8f"]};Nf.soil=["#7a5c40","#4c3727","#a5835c","#8a4f33"];var Ps={meadow:"#6b7f3a",lawn:"#4f7a35",dry:"#a3935a",earth:"#7d5f43",clay:"#9a5a3c",sand:"#cbb083",snow:"#e6ebf0",ash:"#55524f",teal:"#3f8275",violet:"#75609a",candy:"#cf8fa6",autumn:"#a8662f"},Ka=n=>Df(n);var qr=Math.imul,Xr=Math.floor;function Yt(n,e,t,i){let r=qr(n,374761393)^qr(e,668265263)^qr(t,1440662683)^qr(i,1274126177);return r=qr(r^r>>>15,2246822519),r=qr(r^r>>>13,3266489917),(r^r>>>16)>>>0}function Di(n,e,t,i){let r=Xr(n),s=Xr(e),o=Xr(t);n-=r,e-=s,t-=o;let a=n*n*(3-2*n),l=e*e*(3-2*e),c=t*t*(3-2*t),u=Yt(r,s,o,i),h=Yt(r+1,s,o,i),f=Yt(r,s+1,o,i),g=Yt(r+1,s+1,o,i),m=Yt(r,s,o+1,i),x=Yt(r+1,s,o+1,i),d=Yt(r,s+1,o+1,i),p=Yt(r+1,s+1,o+1,i),y=u+(h-u)*a,S=f+(g-f)*a,b=m+(x-m)*a,_=d+(p-d)*a,M=y+(S-y)*l,v=b+(_-b)*l;return(M+(v-M)*c)/4294967296}function Pi(n,e,t,i){n&=15;let r=n<8?e:t,s=n<4?t:n===12||n===14?e:i;return(n&1?-r:r)+(n&2?-s:s)}function ja(n,e,t,i){let r=Xr(n),s=Xr(e),o=Xr(t);n-=r,e-=s,t-=o;let a=n*n*n*(n*(n*6-15)+10),l=e*e*e*(e*(e*6-15)+10),c=t*t*t*(t*(t*6-15)+10),u=Pi(Yt(r,s,o,i),n,e,t),h=Pi(Yt(r+1,s,o,i),n-1,e,t),f=Pi(Yt(r,s+1,o,i),n,e-1,t),g=Pi(Yt(r+1,s+1,o,i),n-1,e-1,t),m=Pi(Yt(r,s,o+1,i),n,e,t-1),x=Pi(Yt(r+1,s,o+1,i),n-1,e,t-1),d=Pi(Yt(r,s+1,o+1,i),n,e-1,t-1),p=Pi(Yt(r+1,s+1,o+1,i),n-1,e-1,t-1),y=u+(h-u)*a,S=f+(g-f)*a,b=m+(x-m)*a,_=d+(p-d)*a,M=y+(S-y)*l,v=b+(_-b)*l;return M+(v-M)*c}function Ds(n,e,t,i,r,s){let o=1,a=0,l=0;n*=i,e*=i,t*=i;for(let c=0;c<r;c++)a+=o*ja(n,e,t,s+c*131),l+=o,o*=.5,n=n*2.03+11.3,e=e*2.03+5.7,t=t*2.03+3.1;return a/l*1.55}var Zt=(n,e=0,t=1)=>n<e?e:n>t?t:n;function tn(n,e,t){let i=(t-n)/(e-n);return i=i<0?0:i>1?1:i,i*i*(3-2*i)}var Qa=Math.floor,kt=(n,e,t)=>n+(e-n)*t;var Ff=(n,e)=>e?(n%e+e)%e:n,Ni=(n,e,t,i)=>Yt(Ff(n,t),Ff(e,t),7,i);function Oc(n,e,t,i){let r=Qa(n),s=Qa(e);n-=r,e-=s;let o=n*n*(3-2*n),a=e*e*(3-2*e),l=Ni(r,s,t,i),c=Ni(r+1,s,t,i),u=Ni(r,s+1,t,i),h=Ni(r+1,s+1,t,i),f=l+(c-l)*o;return(f+(u+(h-u)*o-f)*a)/4294967296}function Fi(n,e,t,i,r,s){let o=1,a=0,l=0;for(let c=0;c<i;c++)a+=o*Oc(n*t,e*t,r?Math.round(t*r):0,s+c*57),l+=o,o*=.5,t*=2;return a/l}var iM=new Float64Array(12);var Ns={id:0,d:0};function Of(n,e,t,i,r,s){let o=r?Math.round(t*r):0;n*=t,e*=t;let a=Qa(n),l=Qa(e),c=0;Ns.id=0;for(let u=-1;u<2;u++)for(let h=-1;h<2;h++){let f=Ni(a+h,l+u,o,s);if((f&255)/255>i)continue;let g=.22+.26*(f>>>8&255)/255,m=(f>>>16&255)/255*3.1416,x=n-(a+h+.5+((f>>>20&63)/63-.5)*.5),d=e-(l+u+.5+((f>>>26&63)/63-.5)*.5),p=Math.cos(m),y=Math.sin(m),S=(x*p+d*y)/g,b=(d*p-x*y)/(g*.72),_=Math.pow(Math.abs(S),2.4)+Math.pow(Math.abs(b),2.4);if(_<1){let M=Math.sqrt(1-_)*g*2;M>c&&(c=M,Ns.id=f)}}return c}function kc(n){let e=2166136261;n=String(n);for(let t=0;t<n.length;t++)e^=n.charCodeAt(t),e=Math.imul(e,16777619);return e^=e>>>16,e=Math.imul(e,2246822507),e^=e>>>13,e=Math.imul(e,3266489909),e^=e>>>16,e>>>0}var Fs=class n{constructor(e){let t=typeof e=="number"?e>>>0:kc(e);this.seed=t;let i=()=>{t=t+2654435769|0;let r=t^t>>>16;return r=Math.imul(r,569420461),r^=r>>>15,r=Math.imul(r,1935289751),(r^r>>>15)>>>0};this.a=i(),this.b=i(),this.c=i(),this.d=i();for(let r=0;r<8;r++)this.u32()}u32(){this.a|=0,this.b|=0,this.c|=0,this.d|=0;let e=(this.a+this.b|0)+this.d|0;return this.d=this.d+1|0,this.a=this.b^this.b>>>9,this.b=this.c+(this.c<<3)|0,this.c=this.c<<21|this.c>>>11,this.c=this.c+e|0,e>>>0}f(){return this.u32()/4294967296}range(e,t){return e+(t-e)*this.f()}int(e,t){return e+Math.floor(this.f()*(t-e+1))}chance(e){return this.f()<e}sign(){return this.f()<.5?-1:1}pick(e){return e[Math.floor(this.f()*e.length)]}weighted(e){let t=0;for(let r of e)t+=r[1];let i=this.f()*t;for(let r of e)if((i-=r[1])<0)return r[0];return e[0][0]}gauss(){return Math.sqrt(-2*Math.log(1-this.f()))*Math.cos(6.283185307179586*this.f())}shuffle(e){for(let t=e.length-1;t>0;t--){let i=Math.floor(this.f()*(t+1));[e[t],e[i]]=[e[i],e[t]]}return e}fork(e){return new n(kc(this.seed+":"+e))}};var{abs:gM,min:kf,max:el,sqrt:Bf,hypot:vM,ceil:xM,floor:yM,round:Bc,cos:kv,sin:Bv,PI:zv}=Math,_M=zv*2,bM=$a.sub,MM=$a.dot,wM=$a.cross;var SM=Array.from({length:40},(n,e)=>{let t=Bf((e+.5)/40),i=e*2.39996;return[t*kv(i),t*Bv(i),Bf(1-(e+.5)/40)]});function zc(n,e={}){let{S:t,col:i,lit:r,emi:s,cut:o}=n,a=t*t,l=new Uint8Array(a*4),c=e.ao??.75,u=e.light??.25,h=e.bits??5,f=(1<<h)-1,g=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],m=!1;for(let x=0;x<a;x++){let d=i[x*4+3];if(!d)continue;let p=1-c+c*el(.27,r[x*3]/255)**.9,y=el(.3,1+u*3*(r[x*3+1]/127.5-1.28)),S=r[x*3+2]/255,b=((g[(x/t&3)*4+(x%t&3)]+.5)/16-.5)*(e.dither??.7),_=1-.85*el(s[x*3],s[x*3+1],s[x*3+2])/255;for(let M=0;M<3;M++){let v=sr(kf(1,Wr(i[x*4+M]/255)*p*y*.9*_+S+Wr(s[x*3+M]/255)));l[x*4+M]=Bc(el(0,kf(f,Bc(v*f+b)))/f*255)}o?.[x]?l[x*4+3]=d>128?255:0:(l[x*4+3]=d>236?255:d,d<=236&&(m=!0))}return{px:l,clear:m}}function zf(n){let{S:e,col:t,lit:i,emi:r,cut:s}=n;for(let o=0;o<6;o++){let a=[];for(let l=0;l<e;l++)for(let c=0;c<e;c++){let u=l*e+c;if(t[u*4+3])continue;let h=0,f=new Array(10).fill(0);for(let[g,m]of[[1,0],[-1,0],[0,1],[0,-1]]){let x=c+g,d=l+m;if(x<0||d<0||x>=e||d>=e)continue;let p=d*e+x;if(t[p*4+3]){h++;for(let y=0;y<4;y++)f[y]+=t[p*4+y];for(let y=0;y<3;y++)f[4+y]+=i[p*3+y],f[7+y]+=r[p*3+y]}}h&&a.push(u,f.map(g=>Bc(g/h)))}if(!a.length)break;for(let l=0;l<a.length;l+=2){let c=a[l],u=a[l+1];for(let h=0;h<4;h++)t[c*4+h]=u[h];s?.[c]&&(t[c*4+3]=1);for(let h=0;h<3;h++)i[c*3+h]=u[4+h],r[c*3+h]=u[7+h]}}}var il=.28,tl=(n,e)=>Zt(1.6-n*e*3.2),Vf=(n,e,t)=>{n.r+=(e[0]-n.r)*t,n.g+=(e[1]-n.g)*t,n.b+=(e[2]-n.b)*t},nl=(n,e)=>{n.r*=e,n.g*=e,n.b*=e};function Vc({kind:n,color:e,seed:t=1,per:i=0}){let r=Ka(e),s=t,o=g=>i?Math.round(g*i):0,a=Ka("#66502f").map((g,m)=>g*.7+r[m]*.35),l=Ka("#8d867b"),c=.2126*r[0]+.7152*r[1]+.0722*r[2],u=n==="grass"?[r[0]*1.55+.03,r[1]*1.22+.02,r[2]*.85+.005]:null,h=[r[0]*.4,r[1]*.47,r[2]*.5];return(g,m,x,d,p=0,y=1)=>{let S=Fi(g,m,.5,3,i,s+1),b=Fi(g,m,4,3,i,s+2),_=Oc(g*60,m*60,o(60),s+3),M=0;d.metal=0,d.a=1,d.r=r[0],d.g=r[1],d.b=r[2];let v=(S-.5)*y;if(n==="grass"){let D=o(34),T=Math.floor(g*34),C=Math.floor(m*34),z=0,k=0,B=0;for(let ee=-2;ee<3;ee++)for(let Q=-2;Q<3;Q++)for(let R=0;R<2;R++){let P=Ni(T+Q,C+ee,D,s+11+R*5),I=T+Q+(P&255)/255-g*34,Z=C+ee+(P>>>8&255)/255-m*34,L=(P>>>16&255)/40.7+(b-.5)*3,O=.9+(P>>>24)/255*1.2,W=Math.cos(L),ie=Math.sin(L),te=Zt(-(I*W+Z*ie)/O),ue=I+W*te*O,Pe=Z+ie*te*O,xe=Math.hypot(ue,Pe),$=.2*(1-te*.8),H=te*(.55+.45*((P>>>3&255)/255));xe<$&&H+.12>z&&(z=H+.12,k=P,B=te)}let X=tl(x,26),j=z?.5+z*.72:.36,Y=(k>>>4&255)/255;if(Vf(d,h,Zt(.62-z*.75)*kt(.6,1,X)),Vf(d,u,(z?tn(.62,1,Y)*.55:0)*X+tn(.55,.8,b)*.16+v*.35),nl(d,kt(.92,.62+j*.62,X)*(1+(b-.5)*.3)*(1-v*.25)),M=z*.022*X+b*.02,d.rough=.88,p=Zt(p*1.6+(b-.5)*p*3.2+(_-.5)*.25*p),p>.02){let ee=tn(.3,.8,p),Q={};f(g,m,x,Q,a,S,b,_,.16,.6),d.r=kt(d.r,Q.r,ee),d.g=kt(d.g,Q.g,ee),d.b=kt(d.b,Q.b,ee),M=kt(M,Q.h-.01,ee),d.rough=kt(d.rough,Q.rough,ee)}}else if(n==="sand"){let w=m*1+(Fi(g,m,1,3,i,s+5)-.5)*.7,D=i?Math.round(9*i)/i:9,T=Math.sin(w*D*6.2832)*.5+.5,C=tn(.35,.65,Fi(g,m,.5,2,i,s+6));M=Math.pow(T,1.4)*.012*(.3+C*.7)+b*.008+_*.001,nl(d,.93+.1*T*C+(b-.5)*.1+(_-.5)*.14*tl(x,60)+v*.1),d.rough=.93}else if(n==="snow"){M=Fi(g,m,1,5,i,s+7)*.05+_*8e-4;let w=Fi(g,m,1,5,i,s+7);nl(d,.93+(w-.5)*.16),d.b*=1.01;let D=Ni(Math.floor(g*160),Math.floor(m*160),o(160),s+8)&255;d.rough=D>250?.25:.7}else f(g,m,x,d,r,S,b,_,n==="gravel"?.95:.36),M=d.h,nl(d,1+v*.2);d.h=M};function f(g,m,x,d,p,y,S,b,_=.36,M=0){let v=Fi(g,m,13,3,i,s+9);d.metal=0,d.a=1;let w=.74+S*.34+(v-.5)*.42+(b-.5)*.25*tl(x,60);d.r=p[0]*w,d.g=p[1]*w*(1-(S-.5)*.06),d.b=p[2]*w*(1-(S-.5)*.14);let D=S*.03+v*.016+b*.0015;d.rough=.95;let T=p[0]*.2126+p[1]*.7152+p[2]*.0722;for(let[C,z]of[[9,.22],[21,.5],[46,.6]]){let k=Of(g,m,C,_*z,i,s+C);if(k>0){let B=(Ns.id>>>12&255)/255,X=kt(T,.27,.5)*(.65+B*.7),j=tl(x,C)*tn(0,.12,k),Y=.85+.3*((Ns.id>>>5&63)/63);d.r=kt(d.r,kt(X*Y*1.05,p[0]*1.35,M),j),d.g=kt(d.g,kt(X,p[1]*1.35,M),j),d.b=kt(d.b,kt(X/Y*.93,p[2]*1.35,M),j),D=Math.max(D,D*.6+k/C*.62),d.rough=kt(d.rough,.8,j)}}d.h=D}}var Gf=["grass","dirt","sand","snow","gravel"],Vv={ground:"grass",groundColor:"lawn",bed:.5,splash:.5},Wf=n=>Ps[n.groundColor]||(/^#[0-9a-f]{6}$/i.test(n.groundColor)?n.groundColor:Ps.lawn),qf=n=>Zt(.0098*Math.pow(Math.max(n,.05),.5),.0032,.044),Hf=new Set(["Trees","Fruit"]),Xf=(n,e)=>{let t=Yv(n,e);return t&&Hv(t)};function Hv(n){if(n.mound)return Wv(n);let{R:e,h:t,low:i,core:r,seed:s}=n,o=l=>1+.13*Math.sin(l*2+s%7)+.09*Math.sin(l*3+s%11)+.06*Math.sin(l*5+s%5);return{...n,wob:o,y:(l,c)=>{let u=Zt((l-r)/(e*o(c)-r));return(t+i)*(1-tn(0,1,u))*(1+.22*(Di(Math.cos(c)*l*5/e+9,0,Math.sin(c)*l*5/e,s)-.5))-i}}}var Gv=[.3,.5,.72,.9,1];function Wv(n){let{R:e,h:t,low:i,core:r,seed:s}=n,o=l=>1+.11*Math.sin(l*2+s%7)+.08*Math.sin(l*3+s%11)+.05*Math.sin(l*5+s%5);return{...n,wob:o,y:(l,c)=>{let u=Zt((l-r)/(e*o(c)-r)),h=Math.pow(1-tn(0,1,Math.pow(u,1.15)),.85);return(t+i)*h*(1+.5*tn(0,.3,u)*(Di(Math.cos(c)*l*4.4/e+9,0,Math.sin(c)*l*4.4/e,s)-.5))-i}}}var qv=(n,e)=>n.mound?kt(.54,1,tn(.36,.94,e)):1;function Xv(n,e){let t=e.bed??.5;if(t<=.01)return null;let i=n.raw,r=Gv[(n.stage??5)-1]*(n.def.mound??Zt(.7+.42*(n.def.g.H??0),1,1.9)),s=i.parts,o=i.patch||i.foot||0,a=i.patch?.003:o*.5;if(!o){let h=.004,f=0;for(let g of s){let m=g.ax.pts[0],x=Math.hypot(m.x,m.z);if(m.y>.08*n.H+.02||g.mat==="post"||x>.18)continue;let d=g.r0*(1+g.flare*.8);h=Math.max(h,d),f=Math.max(f,x+d)}o=Math.max(h,Math.min(f,.16)),a=f>h*1.5?.003:o*.5}let l=.5+t,c=(o*1.45+.115*r)*l,u=Math.min((.02+.042*r+o*.2)*(.25+1.5*t),(n.stage??5)>3&&i.rise?i.rise*(.3+.4*t):1,n.H*((n.stage??5)<2?.2:.28),.11);return{mound:1,base:!0,R:c,h:u,foot:i.patch?.008:o,core:a,low:.012+u*.12,crop:!0,big:!1,bare:1,seed:n.seed??1}}function Yv(n,e){if(n.def.farm)return Xv(n,e);let t=!!n.def.tree,i=t?0:e.bed??.5;if(i<=.01&&!t)return null;let r=n.raw,s=0,o=0;for(let g of r.parts){let m=g.ax.pts[0];if(m.y>.08*n.H+.02||g.mat==="post")continue;let x=g.r0*(1+g.flare*.8),d=Math.hypot(m.x,m.z);s=Math.max(s,x),(Hf.has(n.def.cat)||d<.12)&&(o=Math.max(o,d+x))}r.foot&&(s=r.foot,o=r.foot),s||(s=.004);let a=n.ground==="soil"&&!Hf.has(n.def.cat),l=s>.05&&!r.foot,c=Math.max(s,Math.min(o,.5)),u=n.one??n.R,h=r.foot?c*(1.9+.9*i)+.015:l?c*(1.75+1.1*i)+.12:Math.max(c*1.5+.03,(a?.42:.3)*Math.min(u,.55))*(.75+.6*i),f=l?Zt(s*.34*(.4+i),.02,.22):Zt(h*(a?.2:.13)*(.3+i*1.2),.004,.06);return t?{base:!1,R:c*1.5,h:0,foot:c,core:c*.55,low:0,crop:a,big:!0,bare:.9,seed:n.seed??1}:{base:!0,R:h,h:f,foot:c,core:c*.55,low:Math.min(.05,f*.8+.012),crop:a,big:l,bare:a?1:l?.45:.3,seed:n.seed??1}}var Yf=(n,e,t,i)=>{let r=n.wob(i+e.p.x*7),s=kt(e.R*.55,e.R*(1.55+.35*r),t),o=kt(n.foot*.8,n.R*n.wob(i)*.98,t),a=Zt(e.R*.2,.004,.035),l=.012,c=f=>(a+l)*(1-tn(.25,1,f))-l,u=(c(Math.min(1,t+.05))-c(Math.max(0,t-.05)))/(.1*e.R*1.3),h=Math.hypot(u,1);return{x:e.p.x+Math.cos(i)*s,y:c(t),z:e.p.z+Math.sin(i)*s,u:Math.cos(i)*o,v:Math.sin(i)*o,nx:-Math.cos(i)*u/h,ny:1/h,nz:-Math.sin(i)*u/h}};function Zf(n,e,t,i){let r=2*i/t,s=Vc({kind:e.ground,color:Wf(e),seed:5}),o=new Uint8Array(t*t*4),a=new Uint8Array(t*t*3),l={},c=4;for(let u=0;u<t;u++)for(let h=0;h<t;h++){let f=0,g=0,m=0,x=0,d=0;for(let b=0;b<c;b++)for(let _=0;_<c;_++){let M=((h+(_+.5)/c)/t*2-1)*i,v=((u+(b+.5)/c)/t*2-1)*i,w=Math.hypot(M,v),D=Math.atan2(v,M),T=Zt((w-n.core)/(n.R*n.wob(D)-n.core));s(M+40,v+40,r/c,l,n.bare*tn(.95,.25,T+(Di(M*7/n.R+20,3,v*7/n.R,n.seed)-.5)*.5),.6),f+=l.r,g+=l.g,m+=l.b,x+=1-.5*tn(n.foot*1.9,n.foot*.7,w);let C=.02*n.R,z=(n.y(w+C,D)-n.y(w-C,D))/(2*C);d+=il+.62*(1/Math.hypot(1,z)-1)}let p=c*c,y=u*t+h,S=b=>Math.round(Zt(sr(b/p))*255);o[y*4]=S(f),o[y*4+1]=S(g),o[y*4+2]=S(m);{let b=((h+.5)/t*2-1)*i,_=((u+.5)/t*2-1)*i,M=Math.hypot(b,_)/(n.R*n.wob(Math.atan2(_,b)));o[y*4+3]=M+(Di(h*.9,u*.9,5,n.seed)-.5)*.5>.84?1:255}if(n.mound){let b=((h+.5)/t*2-1)*i,_=((u+.5)/t*2-1)*i,M=Math.hypot(b,_),v=Math.sqrt(qv(n,Zt((M-n.core)/(n.R*n.wob(Math.atan2(_,b))-n.core))+(Di(b*30,_*30,2,n.seed)-.5)*.22));for(let w=0;w<3;w++)o[y*4+w]*=v}a[y*3]=x/p*255,a[y*3+1]=(d/p*.5+.5)*255}return{col:o,lit:a}}var Zv=(n,e)=>n?.base===!1&&e.ground==="grass"?{...e,ground:"dirt",groundColor:"earth"}:e;function Jf(n,e,t){let i=e?e.h+Zt(e.big?e.foot*.95:e.foot*2.5+.02,.015,.75)*(.25+1.3*(n.splash??.5)):.1,r=Zv(e,n),s=Vc({kind:r.ground,color:Wf(r),seed:5}),o={},a=(n.splash??.5)>.01;return{top:i,at(l,c,u,h,f){if(!a||l>i*1.7)return 0;let g=Math.cos(c)*u,m=Math.sin(c)*u,x=3.2/i,d=Ds(g*x+3,l*x*.6,m*x,1,3,t+5),p=tn(1.05,.2,l/i+d*1.1)*(e?.base===!1?.74:.96);if(p<.02)return 0;s(c*u+40,l+40,h,o,e?.base===!1?.9:.25,.5);let y=e?.mound?.55:1;return f[0]=o.r*y,f[1]=o.g*y,f[2]=o.b*y,p}}}var $f=n=>({...Vv,...{sand:{ground:"sand",groundColor:"sand"},soil:{ground:"dirt",groundColor:"earth"}}[n]||{}});function Hc(n,e,{best:t=1e9,pad:i=1,lo:r=3}={}){let s=n.map((u,h)=>h).sort((u,h)=>n[h].h-n[u].h),o=u=>{let h=0,f=0,g=0,m=[];for(let x of s){let d=n[x].k??1,p=Math.max(r,Math.min(e-i*2,Math.round(n[x].w*u*d)))+i*2,y=Math.max(r,Math.min(e-i*2,Math.round(n[x].h*u*d)))+i*2;if(h+p>e&&(h=0,f+=g,g=0),f+y>e)return null;m[x]={x:h+i,y:f+i,w:p-i*2,h:y-i*2},h+=p,g=Math.max(g,y)}return m},a=0,l=t,c=o(t);if(c)return{k:t,at:c};for(let u=0;u<22;u++){let h=u?(a+l)/2:Math.min(t,4*e),f=o(h);f?(a=h,c=f):l=h}return c?{k:a,at:c}:null}var Jv=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];function Kf(n,e,t,i,r){let s=e*t,o=[];for(let x=0;x<s;x++)n[x*4+3]&&o.push([n[x*4],n[x*4+1],n[x*4+2]]);let a=new Uint8ClampedArray(s*4);if(!o.length)return{out:a,pal:[]};let l=Math.max(1,Math.floor(o.length/9e3)),c=o.filter((x,d)=>d%l===0),u=[c],h=x=>{let d=[0,0];for(let p=0;p<3;p++){let y=255,S=0;for(let _ of x)_[p]<y&&(y=_[p]),_[p]>S&&(S=_[p]);let b=(S-y)*[.9,1.2,.7][p];b>d[0]&&(d=[b,p])}return d};for(;u.length<i;){let x=-1,d=0,p=0;if(u.forEach((b,_)=>{if(b.length<2)return;b.sp??=h(b);let M=b.sp[0]*Math.pow(b.length,.35);M>d&&(d=M,x=_,p=b.sp[1])}),x<0)break;let y=u[x].slice().sort((b,_)=>b[p]-_[p]),S=y.length>>1;u.splice(x,1,y.slice(0,S),y.slice(S))}let f=u.map(x=>[0,1,2].map(d=>x.reduce((p,y)=>p+y[d],0)/x.length)),g=(x,d,p)=>{let y=0,S=1e9;for(let b=0;b<f.length;b++){let _=f[b],M=(_[0]-x)*.9,v=(_[1]-d)*1.2,w=(_[2]-p)*.7,D=M*M+v*v+w*w;D<S&&(S=D,y=b)}return y};for(let x=0;x<4;x++){let d=f.map(()=>[0,0,0,0]);for(let p of c){let y=d[g(...p)];y[0]+=p[0],y[1]+=p[1],y[2]+=p[2],y[3]++}f=f.map((p,y)=>d[y][3]?d[y].slice(0,3).map(S=>S/d[y][3]):p)}f=f.map(x=>x.map(d=>Math.round(d/255*31)/31*255));let m=r*150/Math.cbrt(i*2.5);for(let x=0;x<t;x++)for(let d=0;d<e;d++){let p=(x*e+d)*4;if(!n[p+3])continue;let y=(Jv[(x&3)*4+(d&3)]/15-.5)*m,S=f[g(n[p]+y,n[p+1]+y,n[p+2]+y)];a[p]=S[0],a[p+1]=S[1],a[p+2]=S[2],a[p+3]=255}return{out:a,pal:f}}var $v={polys:1,sheet:0,cut:"auto",colours:0},jf={palm:"group",spruce:"star",wheat:"star",barley:"star",rice:"star",grass:"star",lavender:"star",corn:"strip",banana:"strip",fern:"strip",monstera:"strip",sunflower:"strip",tulip:"strip",beet:"strip",lettuce:"strip",cabbage:"strip",carrot:"strip",strawberry:"strip",pumpkin:"strip",watermelon:"strip",aloe:"strip"},Qf=n=>(n.ao??1)+n.r*7.13%1*.8,ed=Symbol("stop"),Gc={sunflower:1},Yr=4,Kv=`in vec4 aInfo; in vec3 color; out vec2 u; out vec3 n, p, tint; out float ao;
void main() { vec4 q = vec4(position, 1.); vec3 m = normal; tint = vec3(1.); ao = 1.;
#ifdef USE_INSTANCING
  q = instanceMatrix * q; m = mat3(instanceMatrix) * m; ao = aInfo.x;
  #ifdef USE_INSTANCING_COLOR
    tint = instanceColor;
  #endif
#else
  tint = color;
#endif
  u = uv; n = m; p = q.xyz; gl_Position = projectionMatrix * modelViewMatrix * q; }`,jv=`layout(location = 0) out vec4 o0; layout(location = 1) out vec4 o1; uniform sampler2D map, orm; uniform vec3 uUnder; uniform float uThin, uCoat, uSoft, uLift; uniform vec4 uCrown; uniform int uFlat; in vec2 u; in vec3 n, p, tint; in float ao;
vec3 enc(vec3 c) { return mix(c * 12.92, 1.055 * pow(max(c, vec3(1e-6)), vec3(1. / 2.4)) - .055, step(.0031308, c)); }
void main() { vec4 c = texture(map, u);
#ifdef LEAF
  { vec2 t = u * vec2(textureSize(map, 0)), a = dFdx(t), b = dFdy(t); c.a *= 1. + max(0., .5 * log2(max(dot(a, a), dot(b, b)))) * uThin; } if (c.a < .45) discard;
#endif
  vec3 N = normalize(n); if (!gl_FrontFacing) N = -N; vec3 k = c.rgb;
#ifdef LEAF
  if (!gl_FrontFacing) k = mix(k, uUnder * (.35 + .65 * dot(k, vec3(.3, .6, .1)) / .12), .42);
#endif
  float h = clamp((p.y - uCrown.y) / uCrown.w, -1., 1.), A = ao * mix(1., texture(orm, u).r, .8), L;
#ifdef LEAF
  L = .02 + .26 * N.y + .20 * h + (gl_FrontFacing ? 0. : .05);
#else
  L = -.02 + .38 * N.y + .12 * h;
#endif
#ifdef LEAF
  { float t = texture(orm, u).b; k += pow(max(k, vec3(0.)), vec3(.82)) * vec3(.34, .5, .2) * t * .16; k = max(vec3(0.), mix(vec3(dot(k, vec3(.25, .65, .1))), k, 1.16)) * vec3(.80, .86, .84) * uLift; } // light through the leaf
#endif
  if (uFlat == 0) A *= mix(1., .42, smoothstep(.15, .9, gl_FragCoord.z)) * mix(.5, 1., smoothstep(-1., .4, h)); // what lies deeper in the bough is darker
  float g = 0.; if (uFlat == 1) { L = uSoft; } if (uFlat == 2) { L = mix(.32, -.3, u.y); g = uCoat * .22 * exp(-(pow((fract(u.x * 2.) - .5) * 7., 2.) + pow((u.y - .28) * 9., 2.))); }
  o0 = vec4(enc(clamp(k * tint, 0., 1.)), 1.); o1 = vec4(A, L * .5 + .5, g, 1.); }`,Wc=class{constructor(){this.p=[],this.n=[],this.u=[],this.i=[],this.cut=[]}v(e,t,i,r){return this.p.push(e.x,e.y,e.z),this.n.push(t.x,t.y,t.z),this.u.push(i,r),this.p.length/3-1}tri(e,t,i){this.i.push(e,t,i)}},td=n=>`${n.x.toFixed(4)},${n.y.toFixed(4)},${n.z.toFixed(4)}`,rl=class{constructor(e){this.r=e,this.eye=new Nr(-1,1,1,-1,.001,10),this.room=new wi}mat(e,{leaf:t,under:i,thin:r,lift:s=1,coat:o=0,flat:a=0,soft:l=0}={}){return new mn({glslVersion:$i,vertexShader:Kv,fragmentShader:jv,defines:t?{LEAF:1}:{},side:Qt,uniforms:{map:{value:e.map},orm:{value:e.orm??e.aoMap},uUnder:{value:new Qe(i??"#7d9166")},uThin:{value:r?.07:.2},uLift:{value:s},uCoat:{value:o},uSoft:{value:l},uFlat:{value:a},uCrown:this.crown}})}async read(e,t,i,r){let s=new Uint8Array(t*i*4);return this.sync?this.r.readRenderTargetPixels(e,0,0,t,i,s,void 0,r):await this.r.readRenderTargetPixelsAsync(e,0,0,t,i,s,void 0,r),s}async snap(e,t,i,r,{cover:s=6,sparse:o,crisp:a=0}={}){let l=i*Yr,c=r*Yr,u=this.r,h=u.getRenderTarget(),f=new $t(l,c,{count:2,minFilter:Pt,magFilter:Pt}),g=new Qe,m=u.getClearAlpha(),x=u.toneMapping,d=u.shadowMap.enabled;u.getClearColor(g),u.shadowMap.enabled=!1,u.toneMapping=En,u.setClearColor(0,0),u.setRenderTarget(f),u.clear(),this.room.add(e),u.render(this.room,t),this.room.remove(e),u.setRenderTarget(h),u.setClearColor(g,m),u.toneMapping=x,u.shadowMap.enabled=d;let[p,y]=await Promise.all([this.read(f,l,c,0),this.read(f,l,c,1)]);f.dispose();let S=new Uint8Array(i*r*4),b=new Uint8Array(i*r*3);for(let _=0;_<r;_++)for(let M=0;M<i;M++){let v=0,w=[0,0,0,0,0,0],D=-1;for(let C=0;C<Yr;C++)for(let z=0;z<Yr;z++){let k=(((r-1-_)*Yr+C)*l+M*Yr+z)*4;if(p[k+3]){v++,(D<0||(z+C*3+M+_*3)%5===0)&&(D=k);for(let B=0;B<3;B++)w[B]+=p[k+B]*p[k+B],w[3+B]+=y[k+B]}}if(v<(o?2+(M*7+_*13+M*_*5)%11:s))continue;let T=_*i+M;for(let C=0;C<3;C++)S[T*4+C]=G(Math.sqrt(w[C]/v),p[D+C],a),b[T*3+C]=G(w[3+C]/v,y[D+C],a);S[T*4+3]=255}return{col:S,lit:b}}paste(e,t,i){for(let r=0;r<i.h;r++)for(let s=0;s<i.w;s++){let o=r*i.w+s,a=(i.y+r)*e.S+i.x+s;for(let l=0;l<4;l++)e.col[a*4+l]=t.col[o*4+l];for(let l=0;l<3;l++)e.lit[a*3+l]=t.lit[o*3+l]}}pose(e,t,i){let r=new Tn,s=new yt,o=q(),a=new Map;for(let[h,f]of t){let g=h+f.b;a.has(g)||a.set(g,{k:h,b:f.b,l:[]}),a.get(g).l.push(f)}for(let{k:h,b:f,l:g}of a.values()){let m=e.organs[h],x=m.geos[f].clone(),d=new Wi(x,this.organ(m,h,f),g.length),p=new Float32Array(g.length*4),y=new Qe;g.forEach((S,b)=>{d.setMatrixAt(b,s.compose(S.p,S.q,o.setScalar(S.s)));let _=S.tint??1,M=Math.sin(S.r*9173.1)*.045;d.setColorAt(b,y.setRGB(_*(1+M),_,_*(1-M*1.5))),p.set([G(.12,1,S.ao??1),S.r,0,0],b*4)}),x.setAttribute("aInfo",new Kn(p,4)),d.frustumCulled=!1,r.add(d)}let l={};for(let h of i)(l[h.mat]??=[]).push(h),h.sink&&l[h.mat].push({v0:h.sink.v0,v1:h.sink.v0+(h.sink.i1-h.sink.i0)/3+2,i0:h.sink.i0,i1:h.sink.i1});for(let h in l){let f=e.tubes[h],g=[],m=[],x=[],d=[],p=[];for(let b of l[h]){let _=g.length/3-b.v0;for(let M=b.v0*3;M<b.v1*3;M++)g.push(f.pos[M]),m.push(f.nor[M]),d.push(f.col[M]);for(let M=b.v0*2;M<b.v1*2;M++)x.push(f.uv[M]);for(let M=b.i0;M<b.i1;M++)p.push(f.idx[M]+_)}let y=new jt;y.setAttribute("position",new Rt(g,3)),y.setAttribute("normal",new Rt(m,3)),y.setAttribute("uv",new Rt(x,2)),y.setAttribute("color",new Rt(d,3)),y.setIndex(p);let S=new Vt(y,this.tube(h));S.frustumCulled=!1,r.add(S)}let c=[],u=q();for(let[h,f]of t){let g=e.organs[h].geos[f.b];g.boundingBox||g.computeBoundingBox();let{min:m,max:x}=g.boundingBox,d=(m.y+x.y)/2;for(let p of[[0,m.y,0],[0,x.y,0],[m.x,d,0],[x.x,d,0],[0,d,m.z],[0,d,x.z]])c.push(u.set(...p).multiplyScalar(f.s).applyQuaternion(f.q).add(f.p).clone())}for(let h of i){for(let f of this.line(h))c.push(f);h.sink&&c.push(this.line(h)[0].clone().setY(-h.sink.depth))}return{g:r,pts:c}}organ(e,t,i){return this.mats[t+i]??=this.mat(e.materials[i],{leaf:e.o.kind==="leaf"||e.o.kind==="flower",under:e.o.kind==="flower"?e.o.c1:e.o.under,thin:e.o.type==="needles"||!!e.o.sub,lift:e.o.type==="needles"?1.3:1,coat:e.o.coat})}tube(e){return this.mats["t"+e]??=this.mat(this.sets[e])}line(e){return e.world??=e.ax.pts.map(t=>t.clone().applyAxisAngle(Re,e.yaw).add(e.origin))}async convert(e,t,i={},{progress:r=()=>{},stop:s=()=>!1}={}){this.mats={},this.posed=[];let o=performance.now(),a=async l=>{if(l!==void 0&&r(l),performance.now()-o>9&&(await new Promise(c=>setTimeout(c)),o=performance.now()),s())throw ed};try{return await this.make(e,t,{...$v,...i},a)}catch(l){if(l!==ed)throw l;return null}finally{for(let l of this.posed)l.traverse(c=>{c.geometry?.dispose(),c.dispose?.()});for(let l in this.mats)this.mats[l].dispose()}}async make(e,t,i,r){let s=e.raw,o=e.def,a=i.cut==="auto"?e.stage<3&&jf[e.id]!=="star"&&o.ps!=="star"||e.stage===1?"strip":jf[e.id]??o.ps??"clump":i.cut,l=i.polys,c=s.spots.length,u=e.H,h=new Wc,f=[];this.sets=e.sets,this.crown={value:new St(0,u*.5,0,u*.5)};let g=qf(u),m=Xf(e,t),x=Jf(t,m,e.seed),d=U=>(f.push(U),U),p={},y={},S=[],b=new Set;for(let U in s.organs){let K=s.organs[U],se=K.list.filter(ye=>ye.pl!==void 0);if(a==="strip"&&K.o.kind==="leaf"&&(U==="leaf"||U==="cotyledon"||o.strips?.includes(U)))p[U]=se;else{if(a==="strip"&&U==="heart")continue;if(K.o.kind==="fruit"&&a!=="star"&&!Gc[e.id]&&(se.length<=(o.bodies??16)*Math.max(.6,l)*(c>1?2:1)||e.id==="aloe"))y[U]=se;else for(let ye of se)S.push([U,ye])}}let _=s.organs.leaf?.list.filter(U=>U.pl===void 0)??[],M=s.parts,v=Math.max(...M.map(U=>U.r0),1e-6),w=o.cat==="Trees"||o.cat==="Fruit",D=a==="star"&&!w?[]:M.filter(U=>U.r0>v*(a==="star"?.5:.13)&&U.grp==null&&U.mat!=="silk").sort((U,K)=>K.r0*K.len-U.r0*U.len).slice(0,Math.max(c,Math.round((o.solids??(a==="star"?1:e.id==="bamboo"?13:w&&u>2?14:9))*Math.sqrt(l))*c/Math.sqrt(c)));for(let U of D)b.add(U);if(Object.keys(p).length){let U=new Map;for(let K of M)if(K.mat==="stem"&&!b.has(K)){let se=this.line(K);U.set(td(se[se.length-1]),K)}for(let K in p){let se=p[K],ye=Math.round((o.leaves??46)*l*Math.sqrt(c)),ge=se.length;if(ge>ye){let we=se.filter((F,Te)=>Math.floor(Te*ye/ge)!==Math.floor((Te-1)*ye/ge));p[K]=we.map(F=>({...F,s:F.s*Math.min(1.7,Math.pow(ge/ye,.42))}))}for(let we of p[K]){let F=U.get(td(we.p));F&&!b.has(F)&&(b.add(F),F.sliver=!0,D.push(F))}}}let T=a==="clump"&&c<7?v*.15:1e9,C=M.filter(U=>!b.has(U)&&!(U.r0>T&&U.grp==null)&&(a!=="strip"||U.mat==="silk"||U.mat==="stalk")),z=[];for(let U=0;U<c;U++){let K=S.filter(Se=>Se[1].pl===U),se=C.filter(Se=>Se.pl===U);if(!K.length&&!se.length)continue;let ye=[...new Set([...K.map(Se=>Se[1].grp),...se.map(Se=>Se.grp)])].filter(Se=>Se!=null);for(let Se of ye)z.push({pl:U,grp:!0,it:K.filter(Fe=>Fe[1].grp===Se),pr:se.filter(Fe=>Fe.grp===Se)});let ge=K.filter(Se=>Se[1].grp==null),we=se.filter(Se=>Se.grp==null);if(!ge.length){!ye.length&&we.length&&z.push({pl:U,it:[],pr:we});continue}if(a==="star"||c>6&&a==="clump"){z.push({pl:U,star:!0,it:ge,pr:we});continue}let F=Math.min(ge.length,Math.max(1,Math.round((a==="strip"||a==="group"?Gc[e.id]?1:3:o.clumps??(o.cat==="Trees"?15:10))*l/Math.pow(c,.7)))),Te=ge.map(Se=>q(0,Se[1].s*.5,0).applyQuaternion(Se[1].q).add(Se[1].p)),Ee=[Te[0].clone()],Ie=Math.max(1,Math.floor(Te.length/3e3));for(;Ee.length<F;){let Se=-1,Fe=0;for(let N=0;N<Te.length;N+=Ie){let A=1e9;for(let ne of Ee)A=Math.min(A,ne.distanceToSquared(Te[N]));A>Se&&(Se=A,Fe=N)}Ee.push(Te[Fe].clone())}let fe=Se=>{let Fe=0,N=1e9;return Ee.forEach((A,ne)=>{let Ae=A.distanceToSquared(Se);Ae<N&&(N=Ae,Fe=ne)}),Fe};for(let Se=0;Se<9;Se++){let Fe=Ee.map(()=>[q(),0]);for(let N=0;N<Te.length;N+=Ie){let A=Fe[fe(Te[N])];A[0].add(Te[N]),A[1]++}Fe.forEach((N,A)=>{N[1]&&(Ee[A]=N[0].multiplyScalar(1/N[1]))}),await r(.05)}let Ye=Ee.map(()=>({pl:U,it:[],pr:[]}));Te.forEach((Se,Fe)=>Ye[fe(Se)].it.push(ge[Fe]));for(let Se of we){let Fe=this.line(Se);Ye[fe(Fe[Fe.length>>1])].pr.push(Se)}z.push(...Ye.filter(Se=>Se.it.length))}let k=[],B=s.spots.map(U=>({s:U,lo:1e9,hi:0}));for(let[U,K]of z.entries()){await r(.1+.15*U/z.length);let se=this.pose(s,K.it,K.pr);this.posed.push(se.g),K.g=se.g,K.pts=se.pts;for(let ye of se.pts)B[K.pl].lo=Math.min(B[K.pl].lo,Math.max(0,ye.y)),B[K.pl].hi=Math.max(B[K.pl].hi,ye.y)}if(a!=="strip"&&B[0].hi){let U=Math.min(...B.map(se=>se.lo)),K=Math.max(...B.map(se=>se.hi));this.crown.value.set(0,G(U,K,.45),0,Math.max(.01,(K-U)*.55))}if(z.forEach((U,K)=>{let se=U.pts.reduce((ge,we)=>ge.add(we),q()).multiplyScalar(1/U.pts.length);U.star&&se.set(s.spots[U.pl].x,se.y,s.spots[U.pl].z);let ye=[];if(U.grp&&U.pr.length){let ge=U.pr.reduce((Ee,Ie)=>Ie.len>Ee.len?Ie:Ee),we=this.line(ge),F=we[we.length-1].clone().sub(we[0]).normalize(),Te=q(0,1,0).addScaledVector(F,-F.y);Te.lengthSq()<.05&&Te.set(F.z+.3,0,-F.x),Te.normalize(),ye.push({n:Te,up:F,bend:we,segs:3})}else if(Gc[e.id]){let ge=U.it.find(F=>F[0]==="flower")??U.it[0],we=q(0,1,0).applyQuaternion(ge[1].q);ye.push({n:we,up:Re.clone().addScaledVector(we,-we.y).normalize(),lift:1})}else{let ge=U.star&&c<5?3:2,we=U.star?.65:K*ot;for(let F=0;F<ge;F++){let Te=we+F*(U.star&&ge===3?2:1)*Math.PI/ge;ye.push({n:q(Math.cos(Te),0,Math.sin(Te)),up:Re.clone(),segs:U.star?3:1})}}if(U.star){let ge=D.filter(we=>we.pl===U.pl&&we.ax.pts[0].y<.1*u).sort((we,F)=>F.len-we.len)[0];if(ge&&ge.len>u*.5)for(let we of ye)we.bend=this.line(ge),we.segs=5}for(let ge of ye){let we=q().crossVectors(ge.up,ge.n),F=[1e9,-1e9,1e9,-1e9,1e9,-1e9];for(let Ee of U.pts){let Ie=Ee.clone().sub(se),fe=Ie.dot(we),Ye=Ie.dot(ge.up),Se=Ie.dot(ge.n);F[0]=Math.min(F[0],fe),F[1]=Math.max(F[1],fe),F[2]=Math.min(F[2],Ye),F[3]=Math.max(F[3],Ye),F[4]=Math.min(F[4],Se),F[5]=Math.max(F[5],Se)}!U.pr.some(Ee=>Ee.sink)&&(o.tree||!U.star)&&!U.grp&&se.y+F[2]<0&&(F[2]=-se.y);let Te={...ge,c:U,m:se,rt:we,b:F,push:U.star&&!ge.bend?(F[1]-F[0])*.06:0};k.push(Te),Te.job=d({w:F[1]-F[0],h:F[3]-F[2],shot:Te,cover:U.grp?7:U.star&&!w?o.solidStems??7:4,crisp:U.star&&!w?.75:.5})}}),_.length){let U=this.pose(s,_.map(ye=>["leaf",ye]),[]);this.posed.push(U.g);let K=Math.max(..._.map(ye=>Math.max(Math.abs(ye.p.x),Math.abs(ye.p.z)))),se={c:{g:U.g,pl:0},m:q(0,0,0),n:Re.clone(),up:q(0,0,-1),rt:q(1,0,0),b:[-K,K,-K,K,-1,1],floor:!0};k.push(se),se.job=d({w:2*K,h:2*K,k:.6,shot:se,sparse:!0})}let X=(U,K,se,ye,ge=1,we)=>{let F=new Un(se,ye,1,ge),Te=F.attributes.uv;for(let Ye=0;Ye<Te.count;Ye++)Te.setXY(Ye,G(K[0],K[1],Te.getX(Ye)),G(K[2],K[3],Te.getY(Ye)));let Ee=Te.count,Ie=new Float32Array(Ee*3).fill(1);if(we)for(let Ye=0;Ye<Ee;Ye++){let Se=we(F.attributes.position.getY(Ye)/ye+.5);Ie.set(typeof Se=="number"?[Se,Se,Se]:Se,Ye*3)}F.setAttribute("color",new an(Ie,3));let fe=new Tn;return fe.add(new Vt(F,U)),this.posed.push(fe),fe},j=[];for(let U in p){let K=p[U];if(!K.length)continue;let se=s.organs[U],ye=se.o.cols??2,ge=se.o.rows??2,we=e.sets[U],F=se.o.aspect??.8,Te=K.reduce((Fe,N)=>Fe+N.s,0)/K.length,Ee=Math.min(ye*ge,K.length>24?2:3),Ie=se.low(se.o.low??(K.length>40?{nx:1,ny:2}:{nx:2,ny:F<.3?4:3})),fe=K.map(Qf).sort((Fe,N)=>Fe-N),Ye=[fe[Math.floor(K.length/3)],fe[Math.floor(K.length*.67)]],Se=[];for(let Fe=0;Fe<3;Fe++){let N=Fe===0?.54:Fe===1?.78:1;for(let A=0;A<Ee;A++){let ne=A%ye,Ae=ge-1-Math.floor(A/ye),ve=this.mats[`s${U}${Fe}${A}`]=this.mat(we,{leaf:1,thin:se.o.type==="needles"||!!se.o.sub,flat:1,soft:[-.11,-.01,.12][Fe]});Se.push(d({w:Te*F,h:Te,flat:X(ve,[(ne+.004)/ye,(ne+.996)/ye,Ae/ge,(Ae+.994)/ge],Te*F,Te,4,De=>G(.45,1,Kt(0,.5,De))*G(.8,1,N)),dim:N,cover:7}))}}j.push({k:U,l:K,low:Ie,tiles:Ee,cuts:Ye,sh:Se,cols:ye,rows:ge})}let Y=[];for(let U in y){let K=y[U];if(!K.length)continue;let se=s.organs[U],ye=K.length<6&&K[0].s>.12*Math.max(u,e.R),ge=s.organs.heart&&e.sets.heart,we=se.low(se.o.low??{u:ye?8:e.id==="aloe"?3:6,v:ye?5:4}),F=K.reduce((Ie,fe)=>Ie+fe.s,0)/K.length,Te=se.o.rad??.5,Ee=se.materials.map((Ie,fe)=>{let Ye=this.mats["f"+U+fe]=this.mat(ge||Ie,{flat:2,coat:ge?0:se.o.coat??0});return d({w:F*Te*5.2,h:F*1.1,k:ye?1:1.2,flat:X(Ye,ge?[.14,.36,.64,.84]:[0,1,0,1],1,1),fruit:1,unit:1})});Y.push({l:ge?K.map(Ie=>({...Ie,s:Ie.s*1.14})):K,low:we,sh:Ee})}let ee={},Q=U=>{let K=s.tubes[U.mat],se=(U.i1-U.i0)/6,ye=U.ax.pts.length,ge=se/(ye-1),we=K.uv[U.v0*2],F=K.uv[(U.v0+ge)*2],Te=K.uv[U.v0*2+1],Ee=K.uv[(U.v1-1)*2+1],Ie=fe=>{let Ye=(U.v0+fe*(ge+1)+(ge>>1))*3;return[K.col[Ye],K.col[Ye+1],K.col[Ye+2]]};return{u0:we,u1:F,v0:Te,v1:Ee,tone:fe=>{let Ye=$e(fe)*(ye-1),Se=Math.min(ye-2,Math.floor(Ye)),Fe=Ie(Se),N=Ie(Se+1);return Fe.map((A,ne)=>G(A,N[ne],Ye-Se))}}},R=[],P=(U,K,se,ye=1)=>{let ge=Q(U),we=U.radius(Math.max(.05,(K+se)/2)),F=6.283*we,Te=U.len*(se-K);return{w:F,h:Te,k:ye,flat:X(this.tubeFlat(U.mat),[ge.u0,ge.u1,G(ge.v0,ge.v1,K),G(ge.v0,ge.v1,se)],F,Te,8,Ee=>ge.tone(G(K,se,Ee)))}};for(let U of D){let K=U.ax.pts[0];if(U.foot=null,U.sliver||U.mat==="post"||K.y>.05*u||U.r0<v*.35)continue;let se=R.filter(we=>we.p.mat===U.mat);if(se.length>=2){U.foot=se[U.pl%2];continue}let ye=$e(Math.max(6.283*U.r0*2.2,x.top*2.2,u*.06)/U.len,.08,1),ge=U.sink?U.sink.depth/U.len:0;R.push(U.foot={p:U,end:ye,dip:ge,job:d({...P(U,-ge,ye),foot:1})})}for(let U of D)if(!ee[U.mat]&&!(U.sliver&&D.some(K=>K.mat===U.mat&&!K.sliver))){let K=D.filter(ge=>ge.mat===U.mat).sort((ge,we)=>ge.r0-we.r0),se=K[K.length>>1],ye=6.283*se.r0;ee[U.mat]={job:d(P(se,.1,$e(.1+ye*2.4/se.len,.3,1),1.15)),w:ye}}let I=null;m?.base&&(I=d({w:2*m.R*1.27,h:2*m.R*1.27,k:Math.max(.35,g/Math.max(g,.031)),soil:1,size:m.R*1.27}));let Z=1/g,L=i.sheet?[i.sheet]:[128,256,512],O,W,ie=()=>{for(O of L)if(W=Hc(f,O,{best:Z*1.25}),W&&W.k>=Z*.88)return};if(ie(),!W||W.k<Z*.8){let U=new Map;for(let K of[...f]){let se=K.shot;!se||se.c.grp||se.floor||se.lift||(U.has(se.c)?se.c.star||(se.from=U.get(se.c),f.splice(f.indexOf(K),1)):U.set(se.c,K))}ie()}if(!W&&(O=512,W=Hc(f,O,{best:Z}),!W))throw new Error("too many pictures");let te={S:O,col:new Uint8Array(O*O*4),lit:new Uint8Array(O*O*3),emi:new Uint8Array(O*O*3),cut:new Uint8Array(O*O).fill(1)},ue=this.eye;f.forEach((U,K)=>{U.at=W.at[K]});for(let[U,K]of f.entries()){await r(.3+.6*U/f.length);let{w:se,h:ye}=K.at,ge;if(K.soil)ge=Zf(m,t,se,K.size);else if(K.shot){let we=K.shot,F=we.b,Te=Math.max(F[5]-F[4],.001)+(we.floor?2:0);Object.assign(ue,{left:F[0],right:F[1],bottom:F[2],top:F[3],near:0,far:Te*1.2+.02}),ue.position.copy(we.m).addScaledVector(we.n,F[5]+Te*.05+.005),ue.quaternion.setFromRotationMatrix(new yt().makeBasis(we.rt,we.up,we.n)),ue.updateProjectionMatrix(),ge=await this.snap(we.c.g,ue,se,ye,K)}else{let we=K.unit?.5:K.w/2,F=K.unit?.5:K.h/2;if(Object.assign(ue,{left:-we,right:we,bottom:-F,top:F,near:0,far:2}),ue.position.set(0,0,1),ue.quaternion.identity(),ue.updateProjectionMatrix(),ge=await this.snap(K.flat,ue,se,ye,{cover:K.cover??1}),K.dim)for(let Te=0;Te<se*ye;Te++)ge.lit[Te*3]*=K.dim;K.foot&&this.muddy(ge,se,ye,K,R.find(Te=>Te.job===K),x)}this.paste(te,ge,K.at)}let Pe=(U,K)=>U.at.x+K*U.at.w,xe=(U,K)=>U.at.y+(1-K)*U.at.h;for(let U of k){let K=U.from??U.job,se=U.segs??1,ye=B[U.c.pl]??B[0],ge=q(ye.s.x,G(ye.lo,ye.hi,.42),ye.s.z),we=null,F=()=>0;if(U.bend){let Ee=U.bend.map(Ie=>{let fe=Ie.clone().sub(U.m);return[fe.dot(U.up),fe.dot(U.n)]});F=Ie=>{let fe=0;for(;fe<Ee.length-2&&Ee[fe+1][0]<Ie;)fe++;let Ye=$e((Ie-Ee[fe][0])/(Ee[fe+1][0]-Ee[fe][0]||1));return G(Ee[fe][1],Ee[fe+1][1],Ye)}}let Te=U.floor?.012+u*6e-4:0;for(let Ee=0;Ee<=se;Ee++){let Ie=Ee/se,fe=G(U.b[2],U.b[3],Ie),Ye=[0,1].map(Se=>{let Fe=U.m.clone().addScaledVector(U.rt,U.b[Se]).addScaledVector(U.up,fe).addScaledVector(U.n,F(fe)+Te+(U.push||0)),N=U.floor?Re:U.lift?U.n:Fe.clone().sub(ge).multiplyScalar(1/(ye.hi-ye.lo+.001)).add(q(0,.28,0)).normalize();return h.v(Fe,N,Pe(K,Se),xe(K,Ie))});we&&(h.tri(we[0],we[1],Ye[0]),h.tri(we[1],Ye[1],Ye[0])),we=Ye}}let $=new yt,H=q(),ce=q(),pe=(U,K,se,ye)=>{for(let ge of K){let we=U[ge.b],F=we.attributes,Te=h.p.length/3;$.compose(ge.p,ge.q,q(ge.s,ge.s,ge.s));for(let Ee=0;Ee<F.position.count;Ee++){H.fromBufferAttribute(F.position,Ee).applyMatrix4($),ce.fromBufferAttribute(F.normal,Ee).transformDirection($),ye(ce);let[Ie,fe]=se(ge,F.uv.getX(Ee),F.uv.getY(Ee));h.v(H,ce,Ie,fe)}for(let Ee=0;Ee<we.index.count;Ee++)h.i.push(we.index.getX(Ee)+Te)}};for(let U of j)pe(U.low,U.l,(K,se,ye)=>{let ge=Qf(K),we=ge<U.cuts[0]?0:ge<U.cuts[1]?1:2,F=U.sh[(U.l.length>3?we:2)*U.tiles+K.b%U.tiles],Te=se*U.cols,Ee=ye*U.rows,Ie=$e((Te-Math.min(U.cols-1,Math.floor(Te-1e-6))-.004)/.992),fe=$e((Ee-Math.min(U.rows-1,Math.floor(Ee-1e-6)))/.994);return[Pe(F,Ie),xe(F,fe)]},K=>{K.y<0&&K.negate(),K.lerp(Re,.3).normalize()}),U.low.forEach(K=>K.dispose());for(let U of Y)pe(U.low,U.l,(K,se,ye)=>{let ge=U.sh[K.b];return[Pe(ge,se),xe(ge,$e(ye,.02,.98))]},()=>{}),U.low.forEach(K=>K.dispose());let be={};for(let U of D){let K=this.line(U),se=U.r0>v*.6,ye=U.sliver?3:se?l>1.4?8:w&&u>2?6:5:U.r0>v*.3?4:3,ge=U.sliver?U.len>u*.3?2:1:se?Math.max(3,Math.round((w&&u>2?6:4)*Math.sqrt(l))):2,we=ee[U.mat]??Object.values(ee)[0],F=U.foot,Te=Array.from({length:ge+1},(re,le)=>le/ge);a==="clump"&&w&&!se&&!U.sliver&&!U.sink&&(Te=Te.map(re=>re*.84)),U.flare>.2&&Te.splice(1,0,.07),F&&F.end<.98&&(Te=Te.filter(re=>Math.abs(re-F.end)>.05||!re||re===1),Te.push(F.end),Te.sort((re,le)=>re-le));let Ee=re=>{let le=re*(K.length-1),_e=Math.min(K.length-2,Math.floor(le));return K[_e].clone().lerp(K[_e+1],le-_e)},Ie=K[0].y>.04*u?this.joint(be[U.pl],K[0]):null,fe=re=>re<0?Ee(0).add(q(0,re*U.len,0)):re<1e-6&&Ie?Ie.clone():Ee(re),Ye=we.w*2.4,Se=$e(Math.round(U.len*(1-(F?.end??0))/Ye),1,se&&w&&c<3&&D.length<20&&U.r0>.02*u**.5?6:2),Fe=null,N=null;if(Se>1&&!U.sliver){let re=F?.end??0;for(let le=1;le<Se;le++){let _e=re+(1-re)*le/Se,ke=Te.findIndex(V=>Math.abs(V-_e)<.5/ge&&V>re+1e-6&&V<1&&!Te["m"+V]);ke>0?(Te[ke]=_e,Te["m"+_e]=1):(Te.push(_e),Te["m"+_e]=1)}Te.sort((le,_e)=>le-_e)}(be[U.pl]??=[]).push(Te.map(re=>fe(re)));let A=re=>{let le=F?.end??0,_e=(re-le)/(1-le||1)*Se,ke=Math.max(0,Math.floor(_e+1e-6)),V=_e-ke;return Math.min(1,Math.max(0,ke%2?1-V:V))},ne=(re,le,_e)=>{let ke=fe(re),V=fe(Math.min(1,re+.04)).sub(fe(Math.max(0,re-.04))).normalize(),me=Math.max(U.radius(Math.max(.03,re))*(ye<5?1.15:1.06),u*(U.sliver?.0022:.0034))*(U.flare&&re<.001?1+U.flare*.75:1)*(re<0?1.08:1)*(!se&&re>Math.max(...Te)-.01?.3:1),Ce=Fe?Fe.clone().addScaledVector(V,-Fe.dot(V)).normalize():At(V,.4);Fe=Ce,re<.001&&!U.sink&&ke.y<.1*u&&(ke.y=Math.min(ke.y,-.03-(m?0:.01)));let Ne=q().crossVectors(V,Ce),Oe=[];for(let Be=0;Be<=ye;Be++){let tt=Be/ye*6.2832,Le=Ce.clone().multiplyScalar(Math.cos(tt)).addScaledVector(Ne,Math.sin(tt));Oe.push(h.v(ke.clone().addScaledVector(Le,me),Le,Pe(_e,Be/ye),xe(_e,le)))}return Oe},Ae=(re,le)=>{for(let _e=0;_e<ye;_e++)h.tri(re[_e],re[_e+1],le[_e]),h.tri(re[_e+1],le[_e+1],le[_e])},ve=F?.end??0,De=U.sink?U.sink.depth/U.len:0,Ue=F?F.dip:0;if(F){let re=(De?[-De]:[]).concat([...Te].filter(_e=>_e<ve-1e-6)).concat(Math.min(1,ve)),le=null;for(let _e of re){let ke=ne(_e,$e((_e+Ue)/(ve+Ue)),F.job);le&&Ae(le,ke),le=ke}}if(ve<.98){let re=[...!F&&De?[-De]:[],ve,...[...Te].filter(_e=>_e>ve+1e-6)],le=null;for(let _e=0;_e<re.length;_e++){let ke=ne(re[_e],A(re[_e]),we.job);le&&Ae(le,ke),le=ke}}}if(I){let U=s.feet.length>2,K=m.big?12:m.mound&&!U?10:8,se=m.mound?U?[0,.5,1]:[0,.3,.66,1]:m.big?[0,.34,.68,1]:[0,.5,1],ye=(ge,we)=>[I.at.x+(ge/I.size*.5+.5)*I.at.w,I.at.y+(we/I.size*.5+.5)*I.at.h];for(let ge of s.feet){let we=null;for(let[F,Te]of se.entries()){let Ee=[];for(let Ie=0;Ie<=K;Ie++){let fe=Ie/K*6.2832,Ye=m.R*m.wob(Ie===K?0:fe),Se=G(m.core,Ye,Te),Fe=Math.cos(fe)*Se,N=Math.sin(fe)*Se,A=m.y(Se,Ie===K?0:fe),ne=Ye*.04,Ae=(m.y(Se+ne,fe)-m.y(Math.max(.001,Se-ne),fe))/(2*ne),ve=q(-Math.cos(fe)*Ae,1,-Math.sin(fe)*Ae).normalize();Ee.push(h.v(q(ge.x+Fe,A,ge.z+N),Te===1?Re:ve,...ye(Fe,N)))}if(we)for(let Ie=0;Ie<K;Ie++)h.tri(we[Ie],we[Ie+1],Ee[Ie]),h.tri(we[Ie+1],Ee[Ie+1],Ee[Ie]);we=Ee}}for(let ge of s.rests??[]){let we=null;for(let F of[0,.55,1]){let Te=[];for(let Ee=0;Ee<=6;Ee++){let Ie=Yf(m,ge,F,Ee===6?0:Ee/6*6.2832);Te.push(h.v(q(Ie.x,Ie.y,Ie.z),F===1?Re:q(Ie.nx,Ie.ny,Ie.nz),...ye(Ie.u,Ie.v)))}if(we)for(let Ee=0;Ee<6;Ee++)h.tri(we[Ee],we[Ee+1],Te[Ee]),h.tri(we[Ee+1],Te[Ee+1],Te[Ee]);we=Te}}}zf(te),Qv(te),await r(.97);let Me=f.reduce((U,K)=>U+K.at.w*K.at.h,0)/O/O;return{mesh:{p:Float32Array.from(h.p),n:Float32Array.from(h.n),u:Float32Array.from(h.u),i:Uint32Array.from(h.i)},ph:te,S:O,tris:h.i.length/3,texel:1/W.k,fill:Me,jobs:f.length,heap:m}}joint(e,t){let i=1e9,r=null,s=q(),o=q();for(let a of e??[])for(let l=0;l<a.length-1;l++){o.copy(a[l+1]).sub(a[l]);let c=$e(s.copy(t).sub(a[l]).dot(o)/(o.lengthSq()||1));s.copy(a[l]).addScaledVector(o,c);let u=s.distanceTo(t);u<i&&(i=u,r=s.clone())}return r}tubeFlat(e){return this.mats["b"+e]??=this.mat(this.sets[e],{flat:1,soft:.06})}muddy(e,t,i,r,s,o){let{p:a,end:l}=s,c=[0,0,0],u=a.ax.pts[0].y;for(let h=0;h<i;h++){let f=G(-s.dip,l,1-(h+.5)/i),g=Math.max(0,f)*(a.ax.pts.length-1),m=Math.min(a.ax.pts.length-2,Math.floor(g)),x=G(a.ax.pts[m].y,a.ax.pts[m+1].y,g-m)+Math.min(0,f)*a.len,d=a.radius(Math.max(.04,f))*(1+a.flare*.6*Math.exp(-Math.max(0,x)/(a.r0*2.2)));for(let p=0;p<t;p++){let y=h*t+p,S=o.at(x,(p+.5)/t*6.2832,d,r.h/i,c);if(e.lit[y*3]*=G(.72,1,Kt(0,o.top*1.5,x)),!!S){for(let b=0;b<3;b++)e.col[y*4+b]=sr(G(Wr(e.col[y*4+b]/255),c[b],S))*255;e.lit[y*3+1]=G(e.lit[y*3+1],(il*.5+.5)*255,S*.7),e.lit[y*3]=G(e.lit[y*3],215,S*.5)}}}}};function Qv({S:n,col:e,lit:t,cut:i}){let r=new Float64Array(6),s=0;for(let o=0;o<n*n;o++)if(e[o*4+3]===255){s++;for(let a=0;a<3;a++)r[a]+=e[o*4+a],r[3+a]+=t[o*3+a]}for(let o=0;o<n*n;o++)if(!e[o*4+3]){for(let a=0;a<3;a++)e[o*4+a]=r[a]/s,t[o*3+a]=a===2?0:r[3+a]/s;e[o*4+3]=1}}function nd(n,e,t=0,i=.55){let{px:r}=zc(n.ph,e);if(!t||t>256)return r;let{out:s}=Kf(r,n.S,n.S,t,i);for(let o=0;o<n.S*n.S;o++)if(s[o*4+3])for(let a=0;a<3;a++)r[o*4+a]=s[o*4+a];return r}var ex=n=>Et[n].farm?"Farm: "+Et[n].farm.toLowerCase():Et[n].cat,tx=[...new Set(Object.keys(Et).map(ex))],QM=["Farm: roots","Farm: vegetables","Farm: fields","Farm: fruit",...tx.filter(n=>!n.startsWith("Farm"))];var ew=rr.length,Zc={natural:"",spring:"#86b53a",olive:"#7a8234",emerald:"#2f8a4c",sage:"#8fa27a",steel:"#5f8f92",gold:"#dca62a",orange:"#d9702a",crimson:"#b02a2c",plum:"#6a2f58",pink:"#e58fb4",lilac:"#a07ad0",cobalt:"#3f63c0",turquoise:"#34b3a4",ice:"#a9d6e8",bone:"#e2dcc8"},Jc={natural:"",white:"#f0ead8",cream:"#e6d29a",yellow:"#f0c020",orange:"#ee7e1c",red:"#c8202c",pink:"#e8789c",magenta:"#b8286e",purple:"#6c3a8c",black:"#33262e",brown:"#8a5a30",green:"#7aa83a",blue:"#4a62b0",turquoise:"#3fae9e"},$c={natural:"",white:"#f4f1ea",butter:"#f3e2a0",yellow:"#f0c02a",orange:"#ee7e28",coral:"#f0705a",red:"#c8202c",pink:"#ec7fa8",magenta:"#c8328a",violet:"#7c46b8",blue:"#3f5fd0",sky:"#8cc4ee",plum:"#4a1f3c"},un=(n,e,t,i,r)=>({id:n,label:e,type:"range",min:t,max:i,...r}),Yc=(n,...e)=>{let t=Et[n].organs;return e.some(i=>t[i])},qc=n=>Yc(n,"flower")||n==="lavender",Kc=n=>n!=="aloe"&&(Et[n].crop?Et[n].crop.length||Et[n].veins||Object.values(Et[n].paint||{}).includes("fruitHex"):!!Et[n].organs.fruit),nx={aloe:["branching","droop","fruit","fruitSize"],artichoke:["branching"],asparagus:["branching","droop","leafSize","fruit","season"],bamboo:["fruit","fruitSize","ripe"],banana:["branching","spread"],bean:["spread"],beet:["branching","fruit"],birch:["fruit","fruitSize","ripe"],blossom:["fruit","fruitSize","ripe"],broccoli:["branching"],cabbage:["branching","fruit"],canola:["fruit","fruitSize","ripe"],carrot:["branching","fruit"],cauliflower:["branching"],celery:["branching","fruit","fruitSize","ripe"],chard:["branching","fruit","fruitSize","ripe"],corn:["branching","spread"],cucumber:["spread"],fern:["branching","fruit","fruitSize","ripe"],flax:["fruit","fruitSize","ripe"],garlic:["branching","fruit"],hops:["spread"],kale:["branching","fruit","fruitSize","ripe"],kohlrabi:["branching","fruit"],leek:["branching","fruit","ripe"],lettuce:["branching","fruit","fruitSize","ripe"],maple:["fruit","fruitSize","ripe"],monstera:["branching","fruit","fruitSize","ripe"],oak:["fruit","fruitSize","ripe"],onion:["branching","fruit"],palm:["branching"],parsnip:["branching","fruit"],pea:["spread"],pine:["fruit","fruitSize","ripe"],pineapple:["branching","fruit"],radish:["branching","fruit"],rhubarb:["branching","fruit","fruitSize","ripe"],rose:["fruit","fruitSize","ripe"],sorghum:["fruit"],sprouts:["branching"],spruce:["fruit","fruitSize","ripe"],strawberry:["branching"],sugarcane:["fruit","fruitSize","ripe"],sunflower:["branching","spread","fruit"],tulip:["branching","fruit","ripe"],turnip:["branching","fruit"],willow:["fruit","fruitSize","ripe"],zucchini:["branching"]};function id(n){let e=Et[n],t=new Set(nx[n]||[]),i=[{group:"Growth",items:[e.farm?un("stage","Growth stage",1,rr.length,{step:1,names:rr.map(r=>r.name)}):un("growth","Age",.1,1),un("season","Season",0,1),un("wear","Wear",0,1),un("ripe","Ripeness",0,1)]},{group:"Form",items:[un("fullness","Foliage",0,2),un("branching","Branching",.4,1.7),un("spread","Spread",.5,1.6),un("droop","Droop",0,2),un("leafSize","Leaf size",.5,1.8),un("fruit",qc(n)&&!Yc(n,"fruit")?"Flowers":"Fruit",0,2.5),un("fruitSize",qc(n)&&!Yc(n,"fruit")?"Flower size":"Fruit size",.5,1.8),un("mutate","Mutation",0,1),un("count","Plants",1,16,{step:1})]},{group:"Tint",items:[{id:"leafColor",label:"Leaves",type:"color",options:Zc,free:!0},...qc(n)?[{id:"flowerColor",label:"Flowers",type:"color",options:$c,free:!0}]:[],...Kc(n)?[{id:"fruitColor",label:e.crop?"Stalks":n==="wheat"||e.cat==="Crops"&&!e.crop?"Grain and fruit":"Fruit and roots",type:"color",options:Jc,free:!0}]:[]]},{group:"Ground",items:[{id:"ground",label:"Ground",type:"choice",options:Gf},{id:"groundColor",label:"Floor color",type:"color",options:Ps,free:!0},...e.tree?[]:[un("bed",e.farm?"Dirt mound":"Soil at the foot",0,1)],un("splash",e.tree?"Dirt on the trunk":"Dirt on the stem",0,1),...e.tree&&!e.evergreen?[{id:"litter",label:"Fallen leaves",type:"choice",options:["off","on"]}]:[]]}];for(let r of i)r.items=r.items.filter(s=>!t.has(s.id));return i}var sl=n=>{let{litter:e,stage:t,...i}=Lf;return{...i,...Et[n].farm?{stage:t}:{},fruitColor:"natural",season:Et[n].season??.4,leafColor:"natural",flowerColor:"natural",...$f(Et[n].ground),litter:"off"}},Xc=(n,e)=>n==="natural"?void 0:e[n]||(/^#[0-9a-f]{6}$/i.test(n)?n:void 0),rd=n=>({...n,count:Math.round(n.count),litter:n.litter==="on"?1:0,leafHex:Xc(n.leafColor,Zc),flowerHex:Xc(n.flowerColor,$c),fruitHex:Xc(n.fruitColor??"natural",Jc)}),sd=n=>({ground:n.ground,groundColor:n.groundColor,bed:n.bed,splash:n.splash});function od(n,e,t={},i={}){let r=sl(n),s={...r,growth:e.range(.62,1),fullness:e.range(.65,1.4),branching:e.range(.75,1.4),spread:e.range(.72,1.35),droop:e.range(.4,1.7),leafSize:e.range(.8,1.35),fruit:e.range(.5,1.8),fruitSize:e.range(.8,1.35),ripe:e.range(.3,1),wear:e.range(0,.5),season:e.chance(.4)?r.season:e.range(.02,.86),mutate:e.chance(.6)?e.range(.1,.45):e.range(.45,1),count:1,bed:e.range(.3,.8),splash:e.range(.3,.9)},o=a=>e.pick(Object.keys(a).slice(1));e.chance(.3)&&(s.leafColor=o(Zc)),e.chance(.6)&&(s.flowerColor=o($c)),Et[n].farm&&(s.growth=.86+.14*(s.growth-.62)/.38,Kc(n)&&e.chance(.35)&&(s.fruitColor=o(Jc)));for(let a of["ground","groundColor","litter","count",...Et[n].farm?["stage"]:[]])a in i&&(s[a]=i[a]);return{...s,...t}}var ix=n=>Et[n].name.replace(/[^A-Za-z]+(.)?/g,(e,t)=>(t||"").toUpperCase()).replace(/^./,e=>e.toUpperCase()),rx=n=>String(n).replace(/[^A-Za-z0-9]+/g,"").slice(0,12)||"A",ad=(n,e,t={},i)=>`SM_Foliage_${ix(n)}_${rx(e)}`+(Et[n].farm&&(i||(t.stage??5)<5)?`_Stage${Math.round(t.stage??5)}`:"");var ld=n=>(4-n%4)%4;function cd(n,e,t,i){let r={asset:{version:"2.0",generator:"terrain-foliage"},scene:0,scenes:[{nodes:[0],name:n}],nodes:[{name:n,mesh:0,...i?{extras:i}:{}}],meshes:[{name:n,primitives:[]}],accessors:[],bufferViews:[],buffers:[{byteLength:0}]},s=[],o=new Map,a={},l=0,c=(b,_)=>{let M=b instanceof Uint8Array?b:new Uint8Array(b.buffer,b.byteOffset,b.byteLength);r.bufferViews.push({buffer:0,byteOffset:l,byteLength:M.length,..._?{target:_}:{}}),s.push(M),l+=M.length;let v=ld(l);return v&&(s.push(new Uint8Array(v)),l+=v),r.bufferViews.length-1},u=(b,_,M,v,w,D)=>{let T={SCALAR:1,VEC2:2,VEC3:3,VEC4:4}[_],C=D?{normalized:D}:{};if(w){let z=Array(T).fill(1/0),k=Array(T).fill(-1/0);for(let B=0;B<b.length;B++){let X=B%T;b[B]<z[X]&&(z[X]=b[B]),b[B]>k[X]&&(k[X]=b[B])}C={...C,min:z,max:k}}return r.accessors.push({bufferView:c(b,v),componentType:M,count:b.length/T,type:_,...C}),r.accessors.length-1},h=b=>{r.samplers||=[];let _=b.nearest||b.clamp?33071:10497,M={...b.nearest?{magFilter:9728,minFilter:9984}:{magFilter:9729,minFilter:9987},wrapS:_,wrapT:_},v=r.samplers.findIndex(w=>JSON.stringify(w)===JSON.stringify(M));return v>=0?v:r.samplers.push(M)-1},f=(b,_,M)=>{r.images||=[],r.textures||=[];let v=b.name+M;return o.has(v)||(r.images.push({bufferView:c(b[_]),mimeType:"image/png",name:b.name.replace(/^M_/,"T_")+M}),r.textures.push({source:r.images.length-1,sampler:h(b)}),o.set(v,r.textures.length-1)),{index:o.get(v)}},g=b=>{if(a[b]!==void 0)return a[b];r.materials||=[];let _=t[b],M={name:_.name,pbrMetallicRoughness:{metallicFactor:0,roughnessFactor:1}};return _.map&&(M.pbrMetallicRoughness.baseColorTexture=f(_,"map","_BaseColor")),_.orm&&(M.pbrMetallicRoughness.metallicRoughnessTexture=f(_,"orm","_ORM"),M.occlusionTexture=f(_,"orm","_ORM")),_.normal&&(M.normalTexture=f(_,"normal","_Normal")),_.alpha&&(M.alphaMode=_.alpha,_.alpha==="MASK"&&(M.alphaCutoff=_.cut??.5)),_.double&&(M.doubleSided=!0),a[b]=r.materials.push(M)-1};for(let b of e){let _=b.pos.length/3,M={POSITION:u(b.pos,"VEC3",5126,34962,!0),NORMAL:u(b.nrm,"VEC3",5126,34962)};b.uv&&(M.TEXCOORD_0=u(b.uv,"VEC2",5126,34962)),b.col&&(M.COLOR_0=u(b.col,"VEC4",5121,34962,!1,!0)),r.meshes[0].primitives.push({attributes:M,indices:u(_<65535?Uint16Array.from(b.idx):Uint32Array.from(b.idx),"SCALAR",_<65535?5123:5125,34963),...b.slot?{material:g(b.slot)}:{}})}r.buffers[0].byteLength=l;let m=new TextEncoder().encode(JSON.stringify(r)),x=ld(m.length),d=28+m.length+x+l,p=new Uint8Array(d),y=new DataView(p.buffer);y.setUint32(0,1179937895,!0),y.setUint32(4,2,!0),y.setUint32(8,d,!0),y.setUint32(12,m.length+x,!0),y.setUint32(16,1313821514,!0),p.set(m,20),p.fill(32,20+m.length,20+m.length+x);let S=20+m.length+x;y.setUint32(S,l,!0),y.setUint32(S+4,5130562,!0),S+=8;for(let b of s)p.set(b,S),S+=b.length;return p}var Hn=Uint8Array,Mn=Uint16Array,nu=Int32Array,iu=new Hn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),ru=new Hn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),ud=new Hn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),pd=function(n,e){for(var t=new Mn(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var r=new nu(t[30]),i=1;i<30;++i)for(var s=t[i];s<t[i+1];++s)r[s]=s-t[i]<<5|i;return{b:t,r}},md=pd(iu,2),sx=md.b,Qc=md.r;sx[28]=258,Qc[258]=28;var gd=pd(ru,0),iw=gd.b,hd=gd.r,eu=new Mn(32768);for(Mt=0;Mt<32768;++Mt)pi=(Mt&43690)>>1|(Mt&21845)<<1,pi=(pi&52428)>>2|(pi&13107)<<2,pi=(pi&61680)>>4|(pi&3855)<<4,eu[Mt]=((pi&65280)>>8|(pi&255)<<8)>>1;var pi,Mt,ks=(function(n,e,t){for(var i=n.length,r=0,s=new Mn(e);r<i;++r)n[r]&&++s[n[r]-1];var o=new Mn(e);for(r=1;r<e;++r)o[r]=o[r-1]+s[r-1]<<1;var a;if(t){a=new Mn(1<<e);var l=15-e;for(r=0;r<i;++r)if(n[r])for(var c=r<<4|n[r],u=e-n[r],h=o[n[r]-1]++<<u,f=h|(1<<u)-1;h<=f;++h)a[eu[h]>>l]=c}else for(a=new Mn(i),r=0;r<i;++r)n[r]&&(a[r]=eu[o[n[r]-1]++]>>15-n[r]);return a}),or=new Hn(288);for(Mt=0;Mt<144;++Mt)or[Mt]=8;var Mt;for(Mt=144;Mt<256;++Mt)or[Mt]=9;var Mt;for(Mt=256;Mt<280;++Mt)or[Mt]=7;var Mt;for(Mt=280;Mt<288;++Mt)or[Mt]=8;var Mt,ol=new Hn(32);for(Mt=0;Mt<32;++Mt)ol[Mt]=5;var Mt,ox=ks(or,9,0);var ax=ks(ol,5,0);var vd=function(n){return(n+7)/8|0},lx=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new Hn(n.subarray(e,t))};var mi=function(n,e,t){t<<=e&7;var i=e/8|0;n[i]|=t,n[i+1]|=t>>8},Us=function(n,e,t){t<<=e&7;var i=e/8|0;n[i]|=t,n[i+1]|=t>>8,n[i+2]|=t>>16},jc=function(n,e){for(var t=[],i=0;i<n.length;++i)n[i]&&t.push({s:i,f:n[i]});var r=t.length,s=t.slice();if(r<=1){var o=r&&t[0].s,a=new Hn(o+1);return a[o]=1,{t:a,l:1}}t.sort(function(M,v){return M.f-v.f}),t.push({s:-1,f:25001});var l=t[0],c=t[1],u=0,h=1,f=2;for(t[0]={s:-1,f:l.f+c.f,l,r:c};h!=r-1;)l=t[t[u].f<t[f].f?u++:f++],c=t[u!=h&&t[u].f<t[f].f?u++:f++],t[h++]={s:-1,f:l.f+c.f,l,r:c};for(var g=s[0].s,i=1;i<r;++i)s[i].s>g&&(g=s[i].s);var m=new Mn(g+1),x=tu(t[h-1],m,0);if(x>e){var i=0,d=0,p=x-e,y=1<<p;for(s.sort(function(v,w){return m[w.s]-m[v.s]||v.f-w.f});i<r;++i){var S=s[i].s;if(m[S]>e)d+=y-(1<<x-m[S]),m[S]=e;else break}for(d>>=p;d>0;){var b=s[i].s;m[b]<e?d-=1<<e-m[b]++-1:++i}for(;i>=0&&d;--i){var _=s[i].s;m[_]==e&&(--m[_],++d)}x=e}return{t:new Hn(m),l:x}},tu=function(n,e,t){return n.s==-1?Math.max(tu(n.l,e,t+1),tu(n.r,e,t+1)):e[n.s]=t},fd=function(n){for(var e=n.length;e&&!n[--e];);for(var t=new Mn(++e),i=0,r=n[0],s=1,o=function(l){t[i++]=l},a=1;a<=e;++a)if(n[a]==r&&a!=e)++s;else{if(!r&&s>2){for(;s>138;s-=138)o(32754);s>2&&(o(s>10?s-11<<5|28690:s-3<<5|12305),s=0)}else if(s>3){for(o(r),--s;s>6;s-=6)o(8304);s>2&&(o(s-3<<5|8208),s=0)}for(;s--;)o(r);s=1,r=n[a]}return{c:t.subarray(0,i),n:e}},Os=function(n,e){for(var t=0,i=0;i<e.length;++i)t+=n[i]*e[i];return t},xd=function(n,e,t){var i=t.length,r=vd(e+2);n[r]=i,n[r+1]=i>>8,n[r+2]=n[r]^255,n[r+3]=n[r+1]^255;for(var s=0;s<i;++s)n[r+s+4]=t[s];return(r+4+i)*8},dd=function(n,e,t,i,r,s,o,a,l,c,u){mi(e,u++,t),++r[256];for(var h=jc(r,15),f=h.t,g=h.l,m=jc(s,15),x=m.t,d=m.l,p=fd(f),y=p.c,S=p.n,b=fd(x),_=b.c,M=b.n,v=new Mn(19),w=0;w<y.length;++w)++v[y[w]&31];for(var w=0;w<_.length;++w)++v[_[w]&31];for(var D=jc(v,7),T=D.t,C=D.l,z=19;z>4&&!T[ud[z-1]];--z);var k=c+5<<3,B=Os(r,or)+Os(s,ol)+o,X=Os(r,f)+Os(s,x)+o+14+3*z+Os(v,T)+2*v[16]+3*v[17]+7*v[18];if(l>=0&&k<=B&&k<=X)return xd(e,u,n.subarray(l,l+c));var j,Y,ee,Q;if(mi(e,u,1+(X<B)),u+=2,X<B){j=ks(f,g,0),Y=f,ee=ks(x,d,0),Q=x;var R=ks(T,C,0);mi(e,u,S-257),mi(e,u+5,M-1),mi(e,u+10,z-4),u+=14;for(var w=0;w<z;++w)mi(e,u+3*w,T[ud[w]]);u+=3*z;for(var P=[y,_],I=0;I<2;++I)for(var Z=P[I],w=0;w<Z.length;++w){var L=Z[w]&31;mi(e,u,R[L]),u+=T[L],L>15&&(mi(e,u,Z[w]>>5&127),u+=Z[w]>>12)}}else j=ox,Y=or,ee=ax,Q=ol;for(var w=0;w<a;++w){var O=i[w];if(O>255){var L=O>>18&31;Us(e,u,j[L+257]),u+=Y[L+257],L>7&&(mi(e,u,O>>23&31),u+=iu[L]);var W=O&31;Us(e,u,ee[W]),u+=Q[W],W>3&&(Us(e,u,O>>5&8191),u+=ru[W])}else Us(e,u,j[O]),u+=Y[O]}return Us(e,u,j[256]),u+Y[256]},cx=new nu([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),ux=new Hn(0),hx=function(n,e,t,i,r,s){var o=s.z==null?n.length:s.z,a=new Hn(i+o+5*(1+Math.ceil(o/7e3))+r),l=a.subarray(i,a.length-r),c=s.l,u=(s.r||0)&7,h=s.w||0;if(e){u&&(l[0]=s.r>>3);for(var f=cx[e-1],g=f>>13,m=f&8191,x=(1<<t)-1,d=s.p||new Mn(32768),p=s.h||new Mn(x+1),y=Math.ceil(t/3),S=2*y,b=function(pe){return(n[pe]^n[pe+1]<<y^n[pe+2]<<S)&x},_=new nu(25e3),M=new Mn(288),v=new Mn(32),w=0,D=0,T=s.i||0,C=0,z=h;T+2<o;++T){var k=b(T),B=T&32767,X=p[k];if(d[B]=X,p[k]=B,h<=T){var j=o-T;if((w>7e3||C>24576)&&(j>423||!c)){u=dd(n,l,0,_,M,v,D,C,z,T-z,u),C=w=D=0,z=T;for(var Y=0;Y<286;++Y)M[Y]=0;for(var Y=0;Y<30;++Y)v[Y]=0}var ee=2,Q=0,R=m,P=B-X&32767;if(j>2&&k==b(T-P))for(var I=Math.min(g,j)-1,Z=Math.min(32767,T),L=Math.min(258,j);P<=Z&&--R&&B!=X;){if(n[T+ee]==n[T+ee-P]){for(var O=0;O<L&&n[T+O]==n[T+O-P];++O);if(O>ee){if(ee=O,Q=P,O>I)break;for(var W=Math.min(P,O-2),ie=0,Y=0;Y<W;++Y){var te=T-P+Y&32767,ue=d[te],Pe=te-ue&32767;Pe>ie&&(ie=Pe,X=te)}}}B=X,X=d[B],P+=B-X&32767}if(Q){_[C++]=268435456|Qc[ee]<<18|hd[Q];var xe=Qc[ee]&31,$=hd[Q]&31;D+=iu[xe]+ru[$],++M[257+xe],++v[$],h=T+ee,++w}else _[C++]=n[T],++M[n[T]]}}for(T=Math.max(T,h);T<o;++T)_[C++]=n[T],++M[n[T]];u=dd(n,l,c,_,M,v,D,C,z,T-z,u),c||(s.r=u&7|l[u/8|0]<<3,u-=7,s.h=p,s.p=d,s.i=T)}else{for(var H=Math.max(o,h+c),T=h;T<H;T+=65535){var ce=T+65535;ce>=o&&(l[u/8|0]=c,ce=o),u=xd(l,u+1,n.subarray(T,ce))}s.i=o}return lx(a,0,i+vd(u)+r)};var yd=function(){var n=1,e=0;return{p:function(t){for(var i=n,r=e,s=t.length|0,o=0;o!=s;){for(var a=Math.min(o+2655,s);o<a;++o)r+=i+=t[o];i=(i&65535)+15*(i>>16),r=(r&65535)+15*(r>>16)}n=i,e=r},d:function(){return n%=65521,e%=65521,(n&255)<<24|(n&65280)<<8|(e&255)<<8|e>>8}}},fx=function(n,e,t,i,r){if(!r&&(r={l:1},e.dictionary)){var s=e.dictionary.subarray(-32768),o=new Hn(s.length+n.length);o.set(s),o.set(n,s.length),n=o,r.w=s.length}return hx(n,e.level==null?6:e.level,e.mem==null?r.l?Math.ceil(Math.max(8,Math.min(13,Math.log(n.length)))*1.5):20:12+e.mem,t,i,r)};var _d=function(n,e,t){for(;t;++e)n[e]=t,t>>>=8};var dx=function(n,e){var t=e.level,i=t==0?0:t<6?1:t==9?3:2;if(n[0]=120,n[1]=i<<6|(e.dictionary&&32),n[1]|=31-(n[0]<<8|n[1])%31,e.dictionary){var r=yd();r.p(e.dictionary),_d(n,2,r.d())}};function bd(n,e){e||(e={});var t=yd();t.p(n);var i=fx(n,e,e.dictionary?6:2,4);return dx(i,e),_d(i,i.length-4,t.d()),i}var px=typeof TextDecoder<"u"&&new TextDecoder,mx=0;try{px.decode(ux,{stream:!0}),mx=1}catch{}var gx=new Uint32Array(256).map((n,e)=>{for(let t=0;t<8;t++)e=e&1?3988292384^e>>>1:e>>>1;return e>>>0}),vx=(n,e,t)=>{let i=-1;for(let r=e;r<t;r++)i=gx[(i^n[r])&255]^i>>>8;return(i^-1)>>>0};function Md(n,e,t,i,r=6){let s=e*i,o=new Uint8Array((s+1)*t),a=[new Uint8Array(s),new Uint8Array(s),new Uint8Array(s)],l=[1,2,4];for(let d=0;d<t;d++){let p=d*s,y=[0,0,0];for(let b=0;b<s;b++){let _=n[p+b],M=b>=i?n[p+b-i]:0,v=d?n[p+b-s]:0,w=b>=i&&d?n[p+b-s-i]:0,D=M+v-w,T=Math.abs(D-M),C=Math.abs(D-v),z=Math.abs(D-w),k=T<=C&&T<=z?M:C<=z?v:w,B=_-M&255,X=_-v&255,j=_-k&255;a[0][b]=B,a[1][b]=X,a[2][b]=j,y[0]+=B<128?B:256-B,y[1]+=X<128?X:256-X,y[2]+=j<128?j:256-j}let S=y[0]<=y[1]&&y[0]<=y[2]?0:y[2]<=y[1]?2:1;o[d*(s+1)]=l[S],o.set(a[S],d*(s+1)+1)}let c=bd(o,{level:r}),u=new Uint8Array(57+c.length),h=new DataView(u.buffer);u.set([137,80,78,71,13,10,26,10]);let f=8,g=(d,p)=>{h.setUint32(f,p.length);for(let y=0;y<4;y++)u[f+4+y]=d.charCodeAt(y);u.set(p,f+8),h.setUint32(f+8+p.length,vx(u,f+4,f+8+p.length)),f+=12+p.length},m=new Uint8Array(13),x=new DataView(m.buffer);return x.setUint32(0,e),x.setUint32(4,t),m[8]=8,m[9]=i===1?0:i===3?2:6,g("IHDR",m),g("IDAT",c),g("IEND",new Uint8Array(0)),u}function wd(n,e,{n:t=48,dark:i=.5,blur:r=0}={}){let s=1e9,o=-1e9,a=1e9,l=-1e9,c=0;for(let _=0;_<n.length;_+=3)s=Math.min(s,n[_]),o=Math.max(o,n[_]),a=Math.min(a,n[_+2]),l=Math.max(l,n[_+2]),c=Math.max(c,n[_+1]);let u=Math.max(Math.abs(s),Math.abs(o),Math.abs(a),Math.abs(l)),h=Math.max(u*.14,Math.min(u*.45,c*.5)),f=r||(h<u*.28?1:2),g=u+h,m=new Float32Array(t*t),x=_=>(_/g*.5+.5)*t-.5,d=2*g/t;for(let _=0;_<e.length;_+=3){let[M,v,w]=[e[_]*3,e[_+1]*3,e[_+2]*3],D=n[v]-n[M],T=n[v+1]-n[M+1],C=n[v+2]-n[M+2],z=n[w]-n[M],k=n[w+1]-n[M+1],B=n[w+2]-n[M+2],X=Math.hypot(T*B-C*k,C*z-D*B,D*k-T*z)/2,j=Math.max(1,Math.min(40,Math.ceil(X/d/d*2)));for(let Y=0;Y<j;Y++){let ee=(Y*.7549+.13)%1,Q=(Y*.5698+.41)%1;ee+Q>1&&(ee=1-ee,Q=1-Q);let R=n[M+1]+T*ee+k*Q,P=Math.round(x(n[M]+D*ee+z*Q)),I=Math.round(x(n[M+2]+C*ee+B*Q));P>=0&&I>=0&&P<t&&I<t&&(m[I*t+P]+=X/j*(.12+Math.exp(-3*Math.max(0,R)/(c||1))))}}let p=m,y=new Float32Array(t*t);for(let _=0;_<3;_++)for(let M of[1,t]){let v=f;for(let w=0;w<t;w++)for(let D=0;D<t;D++){let T=0,C=M===1?D:w;for(let z=-v;z<=v;z++)C+z>=0&&C+z<t&&(T+=p[w*t+D+z*M]);y[w*t+D]=T/(2*v+1)}[p,y]=[y,p]}let S=0;for(let _ of p)S=Math.max(S,_);let b=new Uint8Array(t*t);for(let _=0;_<t;_++)for(let M=0;M<t;M++){let v=Math.min(M,_,t-1-M,t-1-_)/4;b[(t-1-_)*t+M]=255*i*Math.min(1,v)*(1-Math.exp(-3.2*p[_*t+M]/(S||1)))}return{px:b,n:t,w:2*g,d:2*g}}function Sd(n,e,t,i,r=7){let s=new Int32Array(e*e).fill(-1),o=Int32Array.from({length:t.length/2},(_,M)=>M),a=_=>{for(;o[_]!==_;)_=o[_]=o[o[_]];return _},l=new Map;for(let _=0;_<t.length/2;_++){let M=t[_*2].toFixed(5)+","+t[_*2+1].toFixed(5);l.has(M)?o[a(_)]=a(l.get(M)):l.set(M,_)}for(let _=0;_<i.length;_+=3)o[a(i[_])]=a(i[_+1]),o[a(i[_+1])]=a(i[_+2]);for(let _=0;_<i.length;_+=3){let M=[0,1,2].map(j=>[t[i[_+j]*2]*e-.5,t[i[_+j]*2+1]*e-.5]),[v,w,D]=M,T=(w[0]-v[0])*(D[1]-v[1])-(D[0]-v[0])*(w[1]-v[1]);if(Math.abs(T)<1e-9)continue;let C=a(i[_]),z=Math.max(0,Math.floor(Math.min(v[0],w[0],D[0]))),k=Math.min(e-1,Math.ceil(Math.max(v[0],w[0],D[0]))),B=Math.max(0,Math.floor(Math.min(v[1],w[1],D[1]))),X=Math.min(e-1,Math.ceil(Math.max(v[1],w[1],D[1])));for(let j=B;j<=X;j++)for(let Y=z;Y<=k;Y++){let ee=((Y-v[0])*(D[1]-v[1])-(D[0]-v[0])*(j-v[1]))/T,Q=((w[0]-v[0])*(j-v[1])-(Y-v[0])*(w[1]-v[1]))/T;ee>-.02&&Q>-.02&&ee+Q<1.02&&(s[j*e+Y]=C)}}let c=_=>n[_*4+3]>127,u=new Int32Array(e*e).fill(-1),h=[],f=_=>{let M=_%e,v=_/e|0,w=[];for(let D=-1;D<2;D++)for(let T=-1;T<2;T++)(T||D)&&M+T>=0&&M+T<e&&v+D>=0&&v+D<e&&s[_+D*e+T]===s[_]&&w.push(_+D*e+T);return w};for(let _=0;_<e*e;_++){if(s[_]<0||u[_]>=0||!c(_))continue;let M=[_];u[_]=h.length;for(let v=0;v<M.length;v++)for(let w of f(M[v]))u[w]<0&&c(w)&&(u[w]=h.length,M.push(w));h.push(M)}let g=new Map;for(let _ of h)g.set(s[_[0]],Math.max(g.get(s[_[0]])||0,_.length));let m=h.map(_=>_.length>=Math.max(12,g.get(s[_[0]])*.2)),x=new Uint8Array(e*e).fill(99),d=new Int32Array(e*e).fill(-1),p=Array.from({length:r+1},()=>[]),y=(_,M,v)=>{M<x[_]&&(x[_]=M,d[_]=v,p[M].push(_))};h.forEach((_,M)=>m[M]&&_.forEach(v=>y(v,0,-1)));let S=0;for(;;){let _=p.findIndex(w=>w.length);if(_<0)break;let M=p[_].pop();if(x[M]!==_)continue;let v=u[M];if(_&&v>=0&&!m[v]){m[v]=!0,S++;let w=M,D=[],T=d[M];for(;T>=0&&x[T]>0;)D.push(T),T=d[T];if(T>=0)for(let C of D){for(let z=0;z<3;z++)n[C*4+z]=n[T*4+z]*.75+n[w*4+z]*.25;n[C*4+3]=255,x[C]=99,y(C,0,-1)}for(let C of h[v])x[C]=99,y(C,0,-1);continue}if(_<r)for(let w of f(M))y(w,_+1,M)}let b=0;return h.forEach((_,M)=>{if(!m[M]&&_.length<12){b++;for(let v of _)n[v*4+3]=0}}),{joined:S,gone:b}}var Ad={spring:.1,summer:.4,autumn:.74,winter:.985},ou=rr.map(n=>n.name.toLowerCase()),xx={ao:.75,light:.25,bits:5},yx=n=>/^#[0-9a-f]{6}$/i.test(n)?n:null,Td={leafColor:n=>n.organs.leaf?.c1,flowerColor:n=>(n.organs.flower||n.organs.ear||n.organs.fruit)?.c1,fruitColor:n=>{let e=n.organs;return((n.crop?.length?e[n.crop[0]]:n.stalk||e.fruit)||n.stem||e.leaf)?.c1}},_x={pumpkin:"#e07a1c",watermelon:"#4a8034",cherry:"#c01a2c",cantaloupe:"#d8b070",olive:"#4c4a26",aubergine:"#4a2360"},bx={blossom:"#f4a6c4"},Mx=(n,e)=>n==="fruitColor"&&_x[e]||n==="flowerColor"&&bx[e]||yx(Td[n](Et[e]))||"#6d8f35",Ed=n=>n.farm?["spring","summer","autumn"]:n.evergreen?n.organs.flower?["spring","summer"]:null:Object.keys(Ad),wx=n=>id(n).map(e=>({...e,items:e.items.flatMap(t=>{let i=Et[n];if(t.id==="season"){let o=Ed(i);return o?[{id:"season",label:"Season",type:"choice",options:o,def:"summer"}]:[]}if(t.id==="stage")return[{id:"stage",label:"Growth",type:"choice",options:ou,def:"ripe"}];if(t.id==="wear")return[{...t,id:"weathered",label:"Weathered",def:.1}];if(t.id==="count")return[{...t,max:9,def:1}];if(Td[t.id])return[{id:t.id,label:t.label,type:"color",options:{...t.options,natural:Mx(t.id,n)},def:"natural"}];let{free:r,...s}=t;return[{...s,def:sl(n)[t.id]}]})})).filter(e=>e.items.length),Rd=Object.fromEntries(Object.keys(Et).map(n=>[n,{meta:{controls:wx(n)}}])),Sx=(n,e)=>Rd[n].meta.controls.some(t=>t.items.some(i=>i.id===e)),Ax=(n,e)=>{let{season:t,stage:i,weathered:r,...s}=e,o=sl(n),a={...o,...Object.fromEntries(Object.entries(s).filter(([l])=>l[0]!=="~")),season:t?Ad[t]:o.season,wear:r??o.wear};return Et[n].farm&&(a.stage=ou.indexOf(i||"ripe")+1),t==="winter"&&Et[n].tree&&(a.fruit=0),a};function Tx(n,e,t){let i=Et[n],r=Px(n,i,e),s=["flowerColor","fruitColor","leafColor"].filter(u=>r[u]).map(u=>e[u]).find(u=>u&&u!=="natural"),o={spring:"light green",ice:"pale blue",bone:"bone white",butter:"light yellow",steel:"gray blue"}[s]||s,a=i.farm&&e.stage!=="ripe"?e.stage:"",l=i.tree&&e.season!=="summer"?e.season:"",c=/^(sprout|seedling)$/.test(a)?t.replace(/ (plant|bush|vine)$/,"")+" "+a:[a,t].filter(Boolean).join(" ");return[l,o,c].filter(Boolean).join(" ").replace(/^./,u=>u.toUpperCase())}var Ex=n=>[n.growth<.76?"young":"",n.spread>1.16?"broad":n.spread<.84?"slender":"",n.fullness>1.2?"leafy":n.fullness<.8?"sparse":""].filter(Boolean).slice(0,2).join(", "),su=null,Rx=()=>{if(su)return su;let n=new Fa({canvas:new OffscreenCanvas(64,64),antialias:!1}),e=new rl(n);return e.sync=!0,su={r:n,baker:Object.assign(new Xa(n),{hold:!0}),studio:e}};function Cx(n,e,t){if(n!=="sunflower")return;let i=e.raw.organs.flower?.list[0];if(!i)return;let r=new he(0,1,0).applyQuaternion(i.q),s=-Math.atan2(r.x,r.z),o=Math.cos(s),a=Math.sin(s);for(let l of[t.p,t.n])for(let c=0;c<l.length;c+=3){let u=l[c],h=l[c+2];l[c]=o*u+a*h,l[c+2]=o*h-a*u}}const createGardenSoftware=function(qt,zt,_,Ut,Vt){const f=s=>Math.max(0,Math.min(s,1)),y=(s,i,p)=>s+(i-s)*p,v=s=>{const i=new Vt(s||"#668343");return[i.r,i.g,i.b]},Et=Float64Array.from({length:4097},(s,i)=>Math.round(255*(i<13?12.92*i/4096:1.055*(i/4096)**.4166666666666667-.055))),rt=new qt({capabilities:{getMaxAnisotropy:()=>1}});rt.hold=!0,rt.run=(s,i,p,n)=>{const R=new Ut(null),S=n.uSrc?.image,J=S?S.getContext("2d",{willReadFrequently:!0}).getImageData(0,0,S.width,S.height):null,pt=v(n.uC1),b=v(n.uC2||n.uC1),U=v(n.uC3||n.uC1),K=v(n.uVein),V=n.uAge?.toArray(),A=v(n.uY),O=v(n.uR),q=v(n.uB),it=v(n.uBase),Q=v(n.uEdge);return R.userData.paint={shape:J,col:pt,alt:b,extra:U,vein:K,age:V,gold:A,red:O,brown:q,basis:it,rim:Q,kind:s,p:n},{map:R,normal:null,orm:null,w:i,h:p,dispose(){R.userData.paint=null,R.dispose()}}};const wt=new zt(null),st=s=>s-Math.floor(s),vt=s=>Math.round(255*f(s));return wt.snap=async function(s,i,p,n,{cover:R=6,sparse:S=!1,crisp:J=0}={}){const b=3*p,U=3*n,K=b*U,V=new Float32Array(K).fill(1/0),A=new Uint8Array(K*6),O=new _,q=new _,it=new _,Q=new _;s.updateMatrixWorld(!0),i.updateMatrixWorld(!0),O.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),s.traverse(a=>{if(!a.isMesh)return;const{position:h,normal:I,uv:u,color:F,aInfo:l}=a.geometry.attributes,d=a.geometry.index?.array,C=h.count,o=new Float32Array(C*3),X=new Float32Array(C),$=new Float32Array(C),E=a.material.uniforms,Zt=E.map.value.userData.paint,{shape:Y,col:Ht,alt:Lt,extra:Nt,vein:Pt,age:_t,gold:Jt,red:Ct,brown:Kt,basis:Ot,rim:Qt,kind:Tt,p:M}=Zt,ut=E.uFlat.value,It=E.uCrown.value,ct=!!Y,$t=a.isInstancedMesh?a.count:1;for(let Z=0;Z<$t;Z++){a.isInstancedMesh?(a.getMatrixAt(Z,Q),q.multiplyMatrices(a.matrixWorld,Q)):q.copy(a.matrixWorld);const c=it.multiplyMatrices(O,q).elements,m=q.elements,jt=1/(Math.hypot(m[1],m[5],m[9])||1),te=l?.getX(Z)??1,Ft=a.instanceColor?.array;for(let e=0;e<C;e++){const g=h.getX(e),x=h.getY(e),w=h.getZ(e),k=e*3;o[k]=(1+c[0]*g+c[4]*x+c[8]*w+c[12])*b*.5,o[k+1]=(1-c[1]*g-c[5]*x-c[9]*w-c[13])*U*.5,o[k+2]=c[2]*g+c[6]*x+c[10]*w+c[14],X[e]=I?(I.getX(e)*m[1]+I.getY(e)*m[5]+I.getZ(e)*m[9])*jt:0,$[e]=(g*m[1]+x*m[5]+w*m[9]+m[13]-It.y)/(It.w||1)}for(let e=0;e<(d?.length??C);e+=3){const g=d?d[e]:e,x=d?d[e+1]:e+1,w=d?d[e+2]:e+2,k=g*3,j=x*3,tt=w*3,H=o[k],L=o[k+1],ft=o[j],ht=o[j+1],dt=o[tt],yt=o[tt+1],Xt=ft-H,Yt=ht-L,kt=dt-H,Wt=yt-L,et=Xt*Wt-Yt*kt;if(Math.abs(et)<1e-8)continue;const ee=Math.max(0,Math.ceil(Math.min(H,ft,dt)-.5)),ne=Math.min(b-1,Math.floor(Math.max(H,ft,dt)-.5)),ae=Math.max(0,Math.ceil(Math.min(L,ht,yt)-.5)),oe=Math.min(U-1,Math.floor(Math.max(L,ht,yt)-.5));for(let nt=ae;nt<=oe;nt++)for(let at=ee;at<=ne;at++){const Mt=nt*b+at,Bt=at+.5-H,Gt=nt+.5-L,W=(Bt*Wt-Gt*kt)/et,B=(Gt*Xt-Bt*Yt)/et,D=1-W-B;if(D<-1e-5||W<-1e-5||B<-1e-5)continue;const N=D*o[k+2]+W*o[j+2]+B*o[tt+2];if(N>1||N<-1||N>=V[Mt])continue;const P=st(u.getX(g)*D+u.getX(x)*W+u.getX(w)*B),G=st(u.getY(g)*D+u.getY(x)*W+u.getY(w)*B);let mt=.5,bt=0,z=0,gt=G;if(ct){const t=4*((Y.height-1-Math.floor(G*Y.height))*Y.width+Math.floor(P*Y.width)),r=Y.data[t];if(r<104)continue;mt=f(Y.data[t+2]/r),bt=f(Y.data[t+1]/r),z=_t[Math.floor(G*M.uGrid.y)*M.uGrid.x+Math.floor(P*M.uGrid.x)&3],gt=st(G*M.uGrid.y)}V[Mt]=N;const xt=f(.5+.5*($[g]*D+$[x]*W+$[w]*B))*2-1,Dt=(X[g]*D+X[x]*W+X[w]*B)*(et<0?1:-1),re=ut===1?E.uSoft.value:ut===2?.32-.62*G:ct?.02+.26*Dt+.2*xt:-.02+.38*Dt+.12*xt,se=ut?1:(.84+.16*xt)*(.88-.12*N),Rt=Math.sin(17*P+3*Math.sin(21*G)+M.uSeed)*.14+Math.sin(P*51+G*22)*.08,St=Math.cos(2*Math.PI*(M.uRibs||8)*P+Math.sin(8*G)*.35),ie=f(.44+Rt+.25*mt),ot=6*Mt;for(let t=0;t<3;t++){let r=y(Ht[t],Lt[t],ie);ct?(r*=.79+.4*mt,r=y(r,Pt[t],bt*M.uVeinAmt*.85),r=y(r,Ot[t],f(1-3*gt)*M.uBaseAmt),r=y(r,Qt[t],f(4*gt-3)*M.uEdgeAmt),z>0&&(r=y(r,z<.7?y(Jt[t],Ct[t],f((z-.35)*2)):y(Ct[t],Kt[t],f((z-.7)*3)),z)),r*=E.uLift.value):Tt==="fruit"?r=y(Nt[t],r,f(M.uRipe))*(1+.09*St):r*=.95+.09*St+Rt*.4;const le=Ft?Ft[3*Z+t]:F?D*F.array[k+t]+W*F.array[j+t]+B*F.array[tt+t]:1;A[ot+t]=Et[Math.round(4096*f(r*le))]}A[ot+3]=vt(te*se),A[ot+4]=vt(.5+.5*re),A[ot+5]=0}}}});const lt=new Uint8Array(p*n*4),At=new Uint8Array(p*n*3),T=new Float64Array(6);for(let a=0;a<n;a++)for(let h=0;h<p;h++){const I=a*p+h;T.fill(0);let u=0,F=0;for(let l=0;l<3;l++)for(let d=0;d<3;d++){const C=(a*3+l)*b+h*3+d;if(V[C]!==1/0){u||(F=6*C),u++;for(let o=0;o<6;o++){const X=A[C*6+o];T[o]+=o<3?X*X:X}}}if(!(!u||u<Math.max(1,Math.round((S?2+(h*7+a*13+h*a*5)%11:R)*3*3/16)))){for(let l=0;l<3;l++)lt[4*I+l]=y(Math.sqrt(T[l]/u),A[F+l],J),At[3*I+l]=y(T[3+l]/u,A[F+l+3],J);lt[4*I+3]=255}}return{col:lt,lit:At}},{baker:rt,studio:wt}};
var al=n=>{let e=al.last.then(n,n);return al.last=e.catch(()=>{}),e};al.last=Promise.resolve();var Ix=new Set("grass rice oats sorghum barley wheat lavender flax canola".split(" ")),Lx={apple:"red yellow green",cherry:"red yellow",grape:"green purple red",tomato:"red yellow orange",pepper:"red yellow orange green",chili:"red yellow orange green",aubergine:"purple white",pumpkin:"orange white green",raspberry:"red yellow black",corn:"yellow white",beet:"red",radish:"red pink white",onion:"red white brown",carrot:"orange purple yellow",olive:"green black",watermelon:"green",cantaloupe:"orange",sweetpotato:"orange purple",cabbage:"green purple",cauliflower:"white purple yellow",potato:"brown red"},Px=(n,e,t)=>({flowerColor:/^(rose|tulip|sunflower|lavender)$/.test(n)||e.tree&&t.season==="spring",fruitColor:!e.tree&&/^(ripe|unripe)$/.test(t.stage||"ripe"),leafColor:t.season!=="winter"||!!e.evergreen}),Cd=n=>({PROPS:Rd,raw:()=>{throw new Error("This generator works in one piece")},roll(e){let t=e.prop,i=Et[t],r=new Fs(t+"|"+e.seed),s=od(t,r),o={...s,weathered:s.wear,count:1},a=r.f(),l=r.f();delete o.wear,o.season=i.season<=.1?a<.86?"spring":"summer":i.season>.7?a<.7?"autumn":"summer":i.tree?i.cat==="Fruit"?a<.62?"summer":a<.82?"spring":a<.94?"autumn":"winter":["summer","summer","autumn","autumn","spring","winter"][Math.floor(a*6)]:a<.75?"summer":a<.88?"autumn":"spring";let c=Ed(i);if(c&&!c.includes(o.season)&&(o.season="summer"),i.farm&&(o.stage=l<.68?"ripe":ou[Math.floor((l-.68)/.32*4)]),o.ripe=.72+.28*o.ripe,t==="spruce"&&(o.mutate*=.3,o.spread=Math.max(.9,o.spread)),o.leafColor!=="natural"&&(o.season==="winter"||o.season==="autumn"||r.f()<(i.farm?.85:.6))&&(o.leafColor="natural"),o.fruitColor&&o.fruitColor!=="natural"){let u=(Lx[t]||"").split(" "),h=r.f();o.fruitColor=u[0]&&h<.7?u[Math.floor(h/.7*u.length)]:"natural"}o.flowerColor&&!/^(rose|tulip|sunflower|lavender|blossom)$/.test(t)&&(o.flowerColor="natural"),t==="lavender"&&!/violet|pink|white|blue|natural|plum/.test(o.flowerColor)&&(o.flowerColor="natural"),o.flowerColor&&t==="sunflower"&&!/yellow|orange|red|natural/.test(o.flowerColor)&&(o.flowerColor="natural"),t==="blossom"&&!/pink|white|natural|magenta/.test(o.flowerColor)&&(o.flowerColor=r.pick(["natural","pink","white"])),i.farm&&(o.leafColor="natural");for(let u in o)Sx(t,u)||delete o[u];return this.adapt({...e,params:Object.assign(o,e.locks)})},adapt:e=>({...e.params,"~name":Tx(e.prop,e.params,n[e.prop]||Et[e.prop].name.toLowerCase()),"~sub":Ex(e.params)}),async shape(e){let t=e.params||{...this.roll({prop:e.prop,seed:e.seed,locks:e.locks}),...e.locks};return{...await this.make({...e,params:t,quick:!0,whole:!0},{}),params:t}},make:(e,t)=>al(async()=>{let i=e.prop,{baker:r,studio:s}=e.software?createGardenSoftware(Xa,rl,yt,Cr,Qe):Rx(),o=Ax(i,e.params),a=t.progress||(()=>{});r.scale=e.sharp||(e.quick?.25:.5),t.step?.("shape");let l=Pf(r,i,e.seed,rd(o),1),c,u=performance.now();for(;!(c=l.next()).done;)performance.now()-u>60&&(a(c.value*.5||.1),await new Promise(f=>setTimeout(f)),u=performance.now());let h=c.value;try{t.step?.("paint");let f=await s.convert(h,sd(o),{},{progress:_=>a(.5+_*.45)}),g=(Cx(i,h,f.mesh),Uint8Array.from(nd(f,xx))),m=f.S,x=Float32Array.from(f.mesh.n),d=Float32Array.from(f.mesh.u,_=>_/m),p=Uint32Array.from(f.mesh.i);for(let _=0;_<x.length;_+=3){let M=Math.hypot(x[_],x[_+1],x[_+2]);if(M>1e-9)for(let v=0;v<3;v++)x[_+v]/=M;else x[_+1]=1}Ix.has(i)&&Sd(g,m,d,p);let y=Float32Array.from(f.mesh.p);if(!e.whole)for(let _=1;_<y.length;_+=3)y[_]<0&&(y[_]=0);let S=[{node:"root",set:"low_cut",pos:y,nrm:x,uv:d,idx:p}],b=null;if(e.file){let _=ad(i,e.seed,o)+"_PS1",M=Md(g.slice(),m,m,4,6);b={name:_,tris:p.length/3,file:cd(_,[{slot:"main",pos:Float32Array.from(f.mesh.p),nrm:x,uv:d,idx:f.mesh.i}],{main:{name:"M_"+_.slice(3),map:M,nearest:!0,alpha:"MASK",double:!0}},{seed:e.seed,type:i,settings:o})}}return{nodes:{root:{pivot:[0,0,0]}},prims:S,px:g,S:m,tris:p.length/3,ground:(t.step?.("shadow"),wd(y,p,{blur:3})),glb:b}}finally{h.dispose(),r.sweep(r.tick-40)}})});var gi="Trees",ar="Fruit trees",ll="Flowers",cl="Leafy plants",It="Vegetable garden",Ft="Farm crops",Dx={oak:[gi,"oak tree","forest woods park broadleaf deciduous"],maple:[gi,"maple tree","forest woods park broadleaf canada"],birch:[gi,"birch tree","forest woods silver white bark"],willow:[gi,"willow tree","weeping pond river swamp"],blossom:[gi,"cherry blossom tree","sakura japanese spring garden"],pine:[gi,"pine tree","forest woods conifer evergreen scots mountain"],spruce:[gi,"spruce tree","forest woods conifer evergreen christmas fir mountain taiga"],palm:[gi,"palm tree","coconut beach tropical island desert oasis"],bamboo:[gi,"bamboo","jungle asian tropical japanese panda grove"],apple:[ar,"apple tree","orchard"],orange:[ar,"orange tree","orchard citrus"],lemon:[ar,"lemon tree","orchard citrus"],cherry:[ar,"cherry tree","orchard cherries"],peach:[ar,"peach tree","orchard"],olive:[ar,"olive tree","mediterranean desert grove"],banana:[ar,"banana plant","tropical jungle tree island bananas"],rose:[ll,"rose bush","garden roses thorn"],tulip:[ll,"tulip","garden bulb"],sunflower:[ll,"sunflower","garden farm field"],lavender:[ll,"lavender","garden herb"],grass:[cl,"grass","meadow field tuft lawn weeds"],fern:[cl,"fern","forest jungle undergrowth"],monstera:[cl,"monstera","jungle tropical houseplant swiss cheese plant"],aloe:[cl,"aloe vera","desert succulent houseplant cactus"],strawberry:[It,"strawberry plant","berry strawberries"],blueberry:[It,"blueberry bush","berry blueberries shrub"],raspberry:[It,"raspberry bush","berry raspberries shrub"],grape:[It,"grapevine","grape grapes vineyard"],tomato:[It,"tomato plant","tomatoes"],pepper:[It,"bell pepper plant","peppers capsicum"],chili:[It,"chili plant","chilli pepper hot"],aubergine:[It,"eggplant","aubergine"],pumpkin:[It,"pumpkin plant","pumpkins halloween autumn patch vine"],watermelon:[It,"watermelon plant","melon vine watermelons"],cantaloupe:[It,"cantaloupe plant","melon vine"],pineapple:[It,"pineapple plant","tropical"],lettuce:[It,"lettuce","salad"],cabbage:[It,"cabbage","cabbages"],kale:[It,"kale","cabbage"],chard:[It,"rainbow chard","swiss"],celery:[It,"celery",""],asparagus:[It,"asparagus",""],artichoke:[It,"artichoke",""],rhubarb:[It,"rhubarb",""],broccoli:[It,"broccoli",""],cauliflower:[It,"cauliflower",""],sprouts:[It,"brussels sprouts",""],pea:[It,"pea plant","peas"],bean:[It,"bean plant","beans runner beanstalk"],cucumber:[It,"cucumber plant","cucumbers"],zucchini:[It,"zucchini plant","courgette squash"],corn:[Ft,"corn","maize cornfield stalk"],wheat:[Ft,"wheat","grain field"],barley:[Ft,"barley","grain field"],oats:[Ft,"oats","grain field"],rice:[Ft,"rice","grain paddy field"],sorghum:[Ft,"sorghum","grain field"],sugarcane:[Ft,"sugar cane","tropical field"],cotton:[Ft,"cotton plant","field"],soybean:[Ft,"soybean plant","soy beans field"],canola:[Ft,"canola","rapeseed field"],flax:[Ft,"flax","linen field"],hops:[Ft,"hops","hop vine beer"],peanut:[Ft,"peanut plant","peanuts groundnut"],carrot:[Ft,"carrot plant","carrots root"],potato:[Ft,"potato plant","potatoes root"],sweetpotato:[Ft,"sweet potato plant","yam root"],beet:[Ft,"beetroot plant","beet root"],radish:[Ft,"radish plant","radishes root"],turnip:[Ft,"turnip plant","turnips root"],parsnip:[Ft,"parsnip plant","root"],kohlrabi:[Ft,"kohlrabi","root"],onion:[Ft,"onion plant","onions bulb"],garlic:[Ft,"garlic plant","bulb"],leek:[Ft,"leek","leeks"]},Id=Object.fromEntries(Object.entries(Dx).map(([n,e])=>[n,e[1]]));var Ld=Cd(Id);yu(Ld);})();
