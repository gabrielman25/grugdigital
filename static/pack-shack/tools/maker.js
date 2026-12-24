/* Written by src/minecraft/tool-maker/build.mjs: do not edit by hand. Holds three.js (MIT, threejs.org). */
(()=>{var Kd=0,Ah=1,jd=2;var ba=1,Qd=2,Ts=3,Ei=0,un=1,xn=2,Br=0,As=1,Rh=2,Ch=3,Ph=4,ef=5;var zr=100,tf=101,nf=102,rf=103,sf=104,af=200,of=201,lf=202,cf=203,Ih=204,Lh=205,hf=206,uf=207,df=208,ff=209,pf=210,mf=211,gf=212,xf=213,bf=214,ko=0,No=1,Uo=2,xs=3,Oo=4,Fo=5,Bo=6,zo=7,Dh=0,_f=1,vf=2,Fn=0,kh=1,Nh=2,Uh=3,Oh=4,Fh=5,Bh=6,zh=7;var Gh=300,Hi=301,cr=302,_a=303,va=304,Go=1e3,xi=1001,Vo=1002,_t=1003,dl=1004;var Vh=1005;var hn=1006,Mf=1007;var Gr=1008;var dn=1009,Hh=1010,Wh=1011,Rs=1012,fl=1013,ei=1014,Bn=1015,ti=1016,pl=1017,ml=1018,Vr=1020,Xh=35902,qh=35899,Yh=1021,$h=1022,En=1023,vi=1026,Ti=1027,Zh=1028,gl=1029,hr=1030,xl=1031;var bl=1033,Ma=33776,Sa=33777,wa=33778,ya=33779,_l=35840,vl=35841,Ml=35842,Sl=35843,wl=36196,yl=37492,El=37496,Tl=37488,Al=37489,Ea=37490,Rl=37491,Cl=37808,Pl=37809,Il=37810,Ll=37811,Dl=37812,kl=37813,Nl=37814,Ul=37815,Ol=37816,Fl=37817,Bl=37818,zl=37819,Gl=37820,Vl=37821,Hl=36492,Wl=36494,Xl=36495,ql=36283,Yl=36284,Ta=36285,$l=36286;var ra=2300,Ho=2301,Lo=2302,Mh=2303,Sh=2400,wh=2401,yh=2402;var Sf=3200;var Jh=0,wf=1,Wi="",Sn="srgb",Ur="srgb-linear",sa="linear",ht="srgb";var Do=7680;var yf=519,Ef=512,Tf=513,Af=514,Kh=515,Rf=516,Cf=517,jh=518,Qh=519,Pf=35044;var Hr="300 es",Un=2e3,aa=2001;function v0(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var M0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(M0.Float16Array=Float16Array);function S0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function oa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function If(){let n=oa("canvas");return n.style.display="block",n}var Ad={},bs=null;function eu(...n){let e="THREE."+n.shift();bs?bs("log",e,...n):console.log(e,...n)}function Lf(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Be(...n){n=Lf(n);let e="THREE."+n.shift();if(bs)bs("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Oe(...n){n=Lf(n);let e="THREE."+n.shift();if(bs)bs("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function bi(...n){let e=n.join(" ");e in Ad||(Ad[e]=!0,Be(...n))}function Df(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var kf={[ko]:ko,[Uo]:Bo,[Oo]:Oo,[xs]:Fo,[No]:No,[Bo]:Uo,[zo]:zo,[Fo]:xs},Mi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var jc=Math.PI/180,Wo=180/Math.PI;function Aa(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]+"-"+en[e&255]+en[e>>8&255]+"-"+en[e>>16&15|64]+en[e>>24&255]+"-"+en[t&63|128]+en[t>>8&255]+"-"+en[t>>16&255]+en[t>>24&255]+en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]).toLowerCase()}function tt(n,e,t){return Math.max(e,Math.min(t,n))}function w0(n,e){return(n%e+e)%e}function Qc(n,e,t){return(1-t)*n+t*e}function Zl(n){return Math.pow(2,Math.floor(Math.log2(n)))}function tu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function y0(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=tu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function E0(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=tu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Ke=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Si=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],h=i[r+2],u=i[r+3],d=s[a+0],f=s[a+1],p=s[a+2],x=s[a+3];if(u!==x||l!==d||c!==f||h!==p){let m=l*d+c*f+h*p+u*x;m<0&&(d=-d,f=-f,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let _=Math.acos(m),v=Math.sin(_);g=Math.sin(g*_)/v,o=Math.sin(o*_)/v,l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+x*o}else{l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+x*o;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,s,a){let o=i[r],l=i[r+1],c=i[r+2],h=i[r+3],u=s[a],d=s[a+1],f=s[a+2],p=s[a+3];return e[t]=o*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-o*f,e[t+2]=c*p+h*f+o*d-l*u,e[t+3]=h*p-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(r/2),u=o(s/2),d=l(i/2),f=l(r/2),p=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:Be("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(a-r)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(s-c)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-r)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-r*o,this._w=a*h-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Rd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Rd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),h=2*(o*t-s*r),u=2*(s*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-s*u,this.z=r+l*u+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return eh.copy(this).projectOnVector(e),this.sub(eh)}reflect(e){return this.sub(eh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},eh=new V,Rd=new Si,Ge=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],x=r[0],m=r[3],g=r[6],_=r[1],v=r[4],M=r[7],w=r[2],S=r[5],b=r[8];return s[0]=a*x+o*_+l*w,s[3]=a*m+o*v+l*S,s[6]=a*g+o*M+l*b,s[1]=c*x+h*_+u*w,s[4]=c*m+h*v+u*S,s[7]=c*g+h*M+u*b,s[2]=d*x+f*_+p*w,s[5]=d*m+f*v+p*S,s[8]=d*g+f*M+p*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*s*h+i*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*s,f=c*s-a*l,p=t*u+i*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=u*x,e[1]=(r*c-h*i)*x,e[2]=(o*i-r*a)*x,e[3]=d*x,e[4]=(h*t-r*l)*x,e[5]=(r*s-o*t)*x,e[6]=f*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return bi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(th.makeScale(e,t)),this}rotate(e){return bi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(th.makeRotation(-e)),this}translate(e,t){return bi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(th.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},th=new Ge,Cd=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pd=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function T0(){let n={enabled:!0,workingColorSpace:Ur,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ht&&(r.r=Gi(r.r),r.g=Gi(r.g),r.b=Gi(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ht&&(r.r=gs(r.r),r.g=gs(r.g),r.b=gs(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Wi?sa:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ur]:{primaries:e,whitePoint:i,transfer:sa,toXYZ:Cd,fromXYZ:Pd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Sn},outputColorSpaceConfig:{drawingBufferColorSpace:Sn}},[Sn]:{primaries:e,whitePoint:i,transfer:ht,toXYZ:Cd,fromXYZ:Pd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Sn}}}),n}var Ze=T0();function Gi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function gs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var is,Xo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{is===void 0&&(is=oa("canvas")),is.width=e.width,is.height=e.height;let r=is.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=is}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=oa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Gi(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Gi(t[i]/255)*255):t[i]=Gi(t[i]);return{data:t,width:e.width,height:e.height}}else return Be("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},A0=0,_s=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:A0++}),this.uuid=Aa(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(nh(r[a].image)):s.push(nh(r[a]))}else s=nh(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function nh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Xo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Be("Texture: Unable to serialize Texture."),{})}var R0=0,ih=new V,mn=class n extends Mi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=xi,r=xi,s=hn,a=Gr,o=En,l=dn,c=n.DEFAULT_ANISOTROPY,h=Wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=Aa(),this.name="",this.source=new _s(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ke(0,0),this.repeat=new Ke(1,1),this.center=new Ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ih).x}get height(){return this.source.getSize(ih).y}get depth(){return this.source.getSize(ih).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Be(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Be(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Go:e.x=e.x-Math.floor(e.x);break;case xi:e.x=e.x<0?0:1;break;case Vo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Go:e.y=e.y-Math.floor(e.y);break;case xi:e.y=e.y<0?0:1;break;case Vo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=Gh;mn.DEFAULT_ANISOTROPY=1;var pt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=tt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,M=(f+1)/2,w=(g+1)/2,S=(h+d)/4,b=(u+x)/4,y=(p+m)/4;return v>M&&v>w?v<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(v),r=S/i,s=b/i):M>w?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=S/r,s=y/r):w<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),i=b/s,r=y/s),this.set(i,r,s,t),this}let _=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(u-x)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qo=class extends Mi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new mn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:hn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++){let o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new _s(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},wn=class extends qo{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},rr=class extends mn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=_t,this.minFilter=_t,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Yo=class extends mn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=_t,this.minFilter=_t,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var gt=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,r,s,a,o,l,c,h,u,d,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,h,u,d,f,p,x,m)}set(e,t,i,r,s,a,o,l,c,h,u,d,f,p,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=r,g[1]=s,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/rs.setFromMatrixColumn(e,0).length(),s=1/rs.setFromMatrixColumn(e,1).length(),a=1/rs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*h,f=a*u,p=o*h,x=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,x=c*u;t[0]=d+x*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,x=c*u;t[0]=d-x*o,t[4]=-a*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,p=o*h,x=o*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=x-d*u,t[8]=p*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-x*u}else if(e.order==="XZY"){let d=a*l,f=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=a*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(C0,e,P0)}lookAt(e,t,i){let r=this.elements;return vn.subVectors(e,t),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),er.crossVectors(i,vn),er.lengthSq()===0&&(Math.abs(i.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),er.crossVectors(i,vn)),er.normalize(),ao.crossVectors(vn,er),r[0]=er.x,r[4]=ao.x,r[8]=vn.x,r[1]=er.y,r[5]=ao.y,r[9]=vn.y,r[2]=er.z,r[6]=ao.z,r[10]=vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],x=i[6],m=i[10],g=i[14],_=i[3],v=i[7],M=i[11],w=i[15],S=r[0],b=r[4],y=r[8],R=r[12],A=r[1],P=r[5],D=r[9],L=r[13],F=r[2],q=r[6],$=r[10],B=r[14],Z=r[3],X=r[7],te=r[11],le=r[15];return s[0]=a*S+o*A+l*F+c*Z,s[4]=a*b+o*P+l*q+c*X,s[8]=a*y+o*D+l*$+c*te,s[12]=a*R+o*L+l*B+c*le,s[1]=h*S+u*A+d*F+f*Z,s[5]=h*b+u*P+d*q+f*X,s[9]=h*y+u*D+d*$+f*te,s[13]=h*R+u*L+d*B+f*le,s[2]=p*S+x*A+m*F+g*Z,s[6]=p*b+x*P+m*q+g*X,s[10]=p*y+x*D+m*$+g*te,s[14]=p*R+x*L+m*B+g*le,s[3]=_*S+v*A+M*F+w*Z,s[7]=_*b+v*P+M*q+w*X,s[11]=_*y+v*D+M*$+w*te,s[15]=_*R+v*L+M*B+w*le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],x=e[7],m=e[11],g=e[15],_=l*f-c*d,v=o*f-c*u,M=o*d-l*u,w=a*f-c*h,S=a*d-l*h,b=a*u-o*h;return t*(x*_-m*v+g*M)-i*(p*_-m*w+g*S)+r*(p*v-x*w+g*b)-s*(p*M-x*S+m*b)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(s*h-o*l)+r*(s*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],x=e[13],m=e[14],g=e[15],_=t*o-i*a,v=t*l-r*a,M=t*c-s*a,w=i*l-r*o,S=i*c-s*o,b=r*c-s*l,y=h*x-u*p,R=h*m-d*p,A=h*g-f*p,P=u*m-d*x,D=u*g-f*x,L=d*g-f*m,F=_*L-v*D+M*P+w*A-S*R+b*y;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/F;return e[0]=(o*L-l*D+c*P)*q,e[1]=(r*D-i*L-s*P)*q,e[2]=(x*b-m*S+g*w)*q,e[3]=(d*S-u*b-f*w)*q,e[4]=(l*A-a*L-c*R)*q,e[5]=(t*L-r*A+s*R)*q,e[6]=(m*M-p*b-g*v)*q,e[7]=(h*b-d*M+f*v)*q,e[8]=(a*D-o*A+c*y)*q,e[9]=(i*A-t*D-s*y)*q,e[10]=(p*S-x*M+g*_)*q,e[11]=(u*M-h*S-f*_)*q,e[12]=(o*R-a*P-l*y)*q,e[13]=(t*P-i*R+r*y)*q,e[14]=(x*v-p*w-m*_)*q,e[15]=(h*w-u*v+d*_)*q,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+i,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,u=o+o,d=s*c,f=s*h,p=s*u,x=a*h,m=a*u,g=o*u,_=l*c,v=l*h,M=l*u,w=i.x,S=i.y,b=i.z;return r[0]=(1-(x+g))*w,r[1]=(f+M)*w,r[2]=(p-v)*w,r[3]=0,r[4]=(f-M)*S,r[5]=(1-(d+g))*S,r[6]=(m+_)*S,r[7]=0,r[8]=(p+v)*b,r[9]=(m-_)*b,r[10]=(1-(d+x))*b,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let a=rs.set(r[0],r[1],r[2]).length(),o=rs.set(r[4],r[5],r[6]).length(),l=rs.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Zn.copy(this);let c=1/a,h=1/o,u=1/l;return Zn.elements[0]*=c,Zn.elements[1]*=c,Zn.elements[2]*=c,Zn.elements[4]*=h,Zn.elements[5]*=h,Zn.elements[6]*=h,Zn.elements[8]*=u,Zn.elements[9]*=u,Zn.elements[10]*=u,t.setFromRotationMatrix(Zn),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,r,s,a,o=Un,l=!1){let c=this.elements,h=2*s/(t-e),u=2*s/(i-r),d=(t+e)/(t-e),f=(i+r)/(i-r),p,x;if(l)p=s/(a-s),x=a*s/(a-s);else if(o===Un)p=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===aa)p=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=Un,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-r),d=-(t+e)/(t-e),f=-(i+r)/(i-r),p,x;if(l)p=1/(a-s),x=a/(a-s);else if(o===Un)p=-2/(a-s),x=-(a+s)/(a-s);else if(o===aa)p=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},rs=new V,Zn=new gt,C0=new V(0,0,0),P0=new V(1,1,1),er=new V,ao=new V,vn=new V,Id=new gt,Ld=new Si,sr=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],u=r[2],d=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(tt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-tt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Be("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Id.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Id,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ld.setFromEuler(this),this.setFromQuaternion(Ld,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};sr.DEFAULT_ORDER="XYZ";var la=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},I0=0,Dd=new V,ss=new Si,Ui=new gt,oo=new V,ea=new V,L0=new V,D0=new Si,kd=new V(1,0,0),Nd=new V(0,1,0),Ud=new V(0,0,1),Od={type:"added"},k0={type:"removed"},as={type:"childadded",child:null},rh={type:"childremoved",child:null},sh=!0,ah=!0,wi=class n extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=Aa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new V,t=new sr,i=new Si,r=new V(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new gt},normalMatrix:{value:new Ge}}),this.matrix=new gt,this.matrixWorld=new gt,this.matrixAutoUpdate=sh,this.matrixWorldAutoUpdate=ah,this.matrixWorldNeedsUpdate=!1,this.layers=new la,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ss.setFromAxisAngle(e,t),this.quaternion.multiply(ss),this}rotateOnWorldAxis(e,t){return ss.setFromAxisAngle(e,t),this.quaternion.premultiply(ss),this}rotateX(e){return this.rotateOnAxis(kd,e)}rotateY(e){return this.rotateOnAxis(Nd,e)}rotateZ(e){return this.rotateOnAxis(Ud,e)}translateOnAxis(e,t){return Dd.copy(e).applyQuaternion(this.quaternion),this.position.add(Dd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(kd,e)}translateY(e){return this.translateOnAxis(Nd,e)}translateZ(e){return this.translateOnAxis(Ud,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ui.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?oo.copy(e):oo.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),ea.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ui.lookAt(ea,oo,this.up):Ui.lookAt(oo,ea,this.up),this.quaternion.setFromRotationMatrix(Ui),r&&(Ui.extractRotation(r.matrixWorld),ss.setFromRotationMatrix(Ui),this.quaternion.premultiply(ss.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Oe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Od),as.child=e,this.dispatchEvent(as),as.child=null):Oe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(k0),rh.child=e,this.dispatchEvent(rh),rh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ui.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ui.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Od),as.child=e,this.dispatchEvent(as),as.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ea,e,L0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ea,D0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=r,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return bi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),sh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){bi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),sh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return bi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ah}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){bi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ah=e}};wi.DEFAULT_UP=new V(0,1,0);var cn=class extends wi{constructor(){super(),this.isGroup=!0,this.type="Group"}},N0={type:"move"},vs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(N0)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new cn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Nf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Jn={h:0,s:0,l:0},Ir={h:0,s:0,l:0};function oh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var st=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Sn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ze.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Ze.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ze.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Ze.workingColorSpace){if(e=w0(e,1),t=tt(t,0,1),i=tt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=oh(a,s,e+1/3),this.g=oh(a,s,e),this.b=oh(a,s,e-1/3)}return Ze.colorSpaceToWorking(this,r),this}setStyle(e,t=Sn){function i(s){s!==void 0&&parseFloat(s)<1&&Be("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Be("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Be("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Sn){let i=Nf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Be("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gi(e.r),this.g=Gi(e.g),this.b=Gi(e.b),this}copyLinearToSRGB(e){return this.r=gs(e.r),this.g=gs(e.g),this.b=gs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Sn){return Ze.workingToColorSpace(tn.copy(this),e),Math.round(tt(tn.r*255,0,255))*65536+Math.round(tt(tn.g*255,0,255))*256+Math.round(tt(tn.b*255,0,255))}getHexString(e=Sn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ze.workingColorSpace){Ze.workingToColorSpace(tn.copy(this),t);let i=tn.r,r=tn.g,s=tn.b,a=Math.max(i,r,s),o=Math.min(i,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-i)/u+2;break;case s:l=(i-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ze.workingColorSpace){return Ze.workingToColorSpace(tn.copy(this),t),e.r=tn.r,e.g=tn.g,e.b=tn.b,e}getStyle(e=Sn){Ze.workingToColorSpace(tn.copy(this),e);let t=tn.r,i=tn.g,r=tn.b;return e!==Sn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Jn),this.setHSL(Jn.h+e,Jn.s+t,Jn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Jn),e.getHSL(Ir),Jn.s===0&&(Jn.h=Ir.h),Ir.s===0&&(Ir.h=Jn.h);let i=Qc(Jn.h,Ir.h,t),r=Qc(Jn.s,Ir.s,t),s=Qc(Jn.l,Ir.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new st;st.NAMES=Nf;var Ms=class extends wi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new sr,this.environmentIntensity=1,this.environmentRotation=new sr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Kn=new V,Oi=new V,lh=new V,Fi=new V,os=new V,ls=new V,Fd=new V,ch=new V,hh=new V,uh=new V,dh=new pt,fh=new pt,ph=new pt,ca=class n{constructor(e=new V,t=new V,i=new V){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Kn.subVectors(e,t),r.cross(Kn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Kn.subVectors(r,t),Oi.subVectors(i,t),lh.subVectors(e,t);let a=Kn.dot(Kn),o=Kn.dot(Oi),l=Kn.dot(lh),c=Oi.dot(Oi),h=Oi.dot(lh),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return s.set(1-f-p,p,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Fi)===null?!1:Fi.x>=0&&Fi.y>=0&&Fi.x+Fi.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,Fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Fi.x),l.addScaledVector(a,Fi.y),l.addScaledVector(o,Fi.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return dh.setScalar(0),fh.setScalar(0),ph.setScalar(0),dh.fromBufferAttribute(e,t),fh.fromBufferAttribute(e,i),ph.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(dh,s.x),a.addScaledVector(fh,s.y),a.addScaledVector(ph,s.z),a}static isFrontFacing(e,t,i,r){return Kn.subVectors(i,t),Oi.subVectors(e,t),Kn.cross(Oi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Kn.subVectors(this.c,this.b),Oi.subVectors(this.a,this.b),Kn.cross(Oi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,a,o;os.subVectors(r,i),ls.subVectors(s,i),ch.subVectors(e,i);let l=os.dot(ch),c=ls.dot(ch);if(l<=0&&c<=0)return t.copy(i);hh.subVectors(e,r);let h=os.dot(hh),u=ls.dot(hh);if(h>=0&&u<=h)return t.copy(r);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(os,a);uh.subVectors(e,s);let f=os.dot(uh),p=ls.dot(uh);if(p>=0&&f<=p)return t.copy(s);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(i).addScaledVector(ls,o);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return Fd.subVectors(s,r),o=(u-h)/(u-h+(f-p)),t.copy(r).addScaledVector(Fd,o);let g=1/(m+x+d);return a=x*g,o=d*g,t.copy(i).addScaledVector(os,a).addScaledVector(ls,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},yi=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,jn):jn.fromBufferAttribute(s,a),jn.applyMatrix4(e.matrixWorld),this.expandByPoint(jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),lo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),lo.copy(i.boundingBox)),lo.applyMatrix4(e.matrixWorld),this.union(lo)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,jn),jn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ta),co.subVectors(this.max,ta),cs.subVectors(e.a,ta),hs.subVectors(e.b,ta),us.subVectors(e.c,ta),!mh(U0,cs,hs,us,co)))return!1;tr.subVectors(hs,cs),nr.subVectors(us,hs),Lr.subVectors(cs,us);let t=[0,-tr.z,tr.y,0,-nr.z,nr.y,0,-Lr.z,Lr.y,tr.z,0,-tr.x,nr.z,0,-nr.x,Lr.z,0,-Lr.x,-tr.y,tr.x,0,-nr.y,nr.x,0,-Lr.y,Lr.x,0];return mh(t,cs,hs,us,co)?(ho.crossVectors(tr,nr),t=[ho.x,ho.y,ho.z],mh(t,cs,hs,us,co)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Bi=[new V,new V,new V,new V,new V,new V,new V,new V],jn=new V,lo=new yi,cs=new V,hs=new V,us=new V,tr=new V,nr=new V,Lr=new V,ta=new V,co=new V,ho=new V,Dr=new V,U0=[1,0,0,0,1,0,0,0,1];function mh(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Dr.fromArray(n,s);let o=r.x*Math.abs(Dr.x)+r.y*Math.abs(Dr.y)+r.z*Math.abs(Dr.z),l=e.dot(Dr),c=t.dot(Dr),h=i.dot(Dr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Lt=new V,uo=new Ke,O0=0,_i=class extends Mi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:O0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Pf,this.updateRanges=[],this.gpuType=Bn,this.version=0,this._normalizationScale=e!==void 0?tu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)uo.fromBufferAttribute(this,t),uo.applyMatrix3(e),this.setXY(t,uo.x,uo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix3(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):y0(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):E0(e,this.array)}};var ha=class extends _i{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ua=class extends _i{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Vt=class extends _i{constructor(e,t,i){super(new Float32Array(e),t,i)}},F0=new yi,na=new V,gh=new V,Ss=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):F0.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;na.subVectors(e,this.center);let t=na.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(na,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(gh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(na.copy(e.center).add(gh)),this.expandByPoint(na.copy(e.center).sub(gh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},B0=0,Nn=new gt,xh=new wi,ds=new V,Mn=new yi,ia=new yi,mi=new V,fo=new V,po=new V,On=class n extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:B0++}),this.uuid=Aa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(v0(e)?ua:ha)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Ge().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Nn.makeRotationFromQuaternion(e),this.applyMatrix4(Nn),this}rotateX(e){return Nn.makeRotationX(e),this.applyMatrix4(Nn),this}rotateY(e){return Nn.makeRotationY(e),this.applyMatrix4(Nn),this}rotateZ(e){return Nn.makeRotationZ(e),this.applyMatrix4(Nn),this}translate(e,t,i){return Nn.makeTranslation(e,t,i),this.applyMatrix4(Nn),this}scale(e,t,i){return Nn.makeScale(e,t,i),this.applyMatrix4(Nn),this}lookAt(e){return xh.lookAt(e),xh.updateMatrix(),this.applyMatrix4(xh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ds).negate(),this.translate(ds.x,ds.y,ds.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Vt(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Be("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];Mn.setFromBufferAttribute(s),this.morphTargetsRelative?(fo.addVectors(this.boundingBox.min,Mn.min),po.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(fo),this.boundingBox.expandByPoint(po)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ss);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let i=this.boundingSphere.center;if(Mn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];ia.setFromBufferAttribute(o),this.morphTargetsRelative?(fo.addVectors(Mn.min,ia.min),po.addVectors(Mn.max,ia.max),Mn.expandByPoint(fo),Mn.expandByPoint(po)):(Mn.expandByPoint(ia.min),Mn.expandByPoint(ia.max))}Mn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)mi.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(mi));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)mi.fromBufferAttribute(o,c),l&&(ds.fromBufferAttribute(e,c),mi.add(ds)),r=Math.max(r,i.distanceToSquared(mi))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new _i(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let R=0;R<i.count;R++)o[R]=new V,l[R]=new V;let h=new V,u=new V,d=new V,f=new Ke,p=new Ke,x=new Ke,m=new V,g=new V;function _(R,A,P){c[R]=c[A]=c[P]=1,h.fromBufferAttribute(i,R),u.fromBufferAttribute(i,A),d.fromBufferAttribute(i,P),f.fromBufferAttribute(s,R),p.fromBufferAttribute(s,A),x.fromBufferAttribute(s,P),u.sub(h),d.sub(h),p.sub(f),x.sub(f);let D=1/(p.x*x.y-x.x*p.y);isFinite(D)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(D),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(D),o[R].add(m),o[A].add(m),o[P].add(m),l[R].add(g),l[A].add(g),l[P].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let R=0,A=v.length;R<A;++R){let P=v[R],D=P.start,L=P.count;for(let F=D,q=Math.min(e.count,D+L);F<q;F+=3)_(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let M=new V,w=new V,S=new V,b=new V;function y(R){S.fromBufferAttribute(r,R),b.copy(S);let A=o[R];M.copy(A),M.sub(S.multiplyScalar(S.dot(A))).normalize(),M.lengthSq()===0&&(Math.abs(b.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(b,M).normalize()),w.crossVectors(b,A);let D=w.dot(l[R])<0?-1:1;a.setXYZW(R,M.x,M.y,M.z,D)}for(let R=0,A=i.count;R<A;++R)c[R]&&y(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new _i(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let r=new V,s=new V,a=new V,o=new V,l=new V,c=new V,h=new V,u=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,p),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)mi.fromBufferAttribute(e,t),mi.normalize(),e.setXYZ(t,mi.x,mi.y,mi.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new _i(d,h,u)}if(this.index===null)return Be("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,i);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var bh=new V,z0=new V,G0=new Ge,Qn=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=bh.subVectors(i,t).cross(z0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(bh),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||G0.getNormalMatrix(e),r=this.coplanarPoint(bh).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},V0=0,Or=class extends Mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=Aa(),this.name="",this.type="Material",this.blending=As,this.side=Ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ih,this.blendDst=Lh,this.blendEquation=zr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new st(0,0,0),this.blendAlpha=0,this.depthFunc=xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Do,this.stencilZFail=Do,this.stencilZPass=Do,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Be(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Be(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new st().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Qn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ke().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ke().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var zi=new V,_h=new V,mo=new V,go=new V,$o=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(zi.copy(this.origin).addScaledVector(this.direction,t),zi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){_h.copy(e).add(t).multiplyScalar(.5),mo.copy(t).sub(e).normalize(),go.copy(this.origin).sub(_h);let s=e.distanceTo(t)*.5,a=-this.direction.dot(mo),o=go.dot(this.direction),l=-go.dot(mo),c=go.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=s*h,u>=0)if(d>=-p)if(d<=p){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(_h).addScaledVector(mo,d),f}intersectSphere(e,t){if(e.radius<0)return null;zi.subVectors(e.center,this.origin);let i=zi.dot(this.direction),r=zi.dot(zi)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,zi)!==null}intersectTriangle(e,t,i,r,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,x=t.y-a.y,m=t.z-a.z,g=i.x-a.x,_=i.y-a.y,v=i.z-a.z,M=Math.abs(l),w=Math.abs(c),S=Math.abs(h),b,y,R,A,P,D,L,F,q,$,B,Z;if(M>=w&&M>=S?(R=l,D=u,q=p,Z=g,l>=0?(b=c,y=h,A=d,P=f,L=x,F=m,$=_,B=v):(b=h,y=c,A=f,P=d,L=m,F=x,$=v,B=_)):w>=S?(R=c,D=d,q=x,Z=_,c>=0?(b=h,y=l,A=f,P=u,L=m,F=p,$=v,B=g):(b=l,y=h,A=u,P=f,L=p,F=m,$=g,B=v)):(R=h,D=f,q=m,Z=v,h>=0?(b=l,y=c,A=u,P=d,L=p,F=x,$=g,B=_):(b=c,y=l,A=d,P=u,L=x,F=p,$=_,B=g)),R===0)return null;let X=b/R,te=y/R,le=1/R,ge=A-X*D,Le=P-te*D,K=L-X*q,pe=F-te*q,ye=$-X*Z,Pe=B-te*Z,xe=ye*pe-Pe*K,ze=ge*Pe-Le*ye,At=K*Le-pe*ge;if(r){if(xe<0||ze<0||At<0)return null}else if((xe<0||ze<0||At<0)&&(xe>0||ze>0||At>0))return null;let De=xe+ze+At;if(De===0)return null;let at=le*(xe*D+ze*q+At*Z);return(De>0?at<0:at>0)?null:this.at(at/De,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Zo=class extends Or{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sr,this.combine=Dh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Bd=new gt,kr=new $o,xo=new Ss,zd=new V,bo=new V,_o=new V,vo=new V,Gd=new V,Vd=new V,Hd=new V,Mo=new Ke,So=new Ke,wo=new Ke,vh=new pt,yo=new pt,Wd=new V,Eo=new V,Dt=class extends wi{constructor(e=new On,t=new Zo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let r=this.geometry,s=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;i.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(a&&l){yo.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(vh.fromBufferAttribute(a[c],t),o?yo.addScaledVector(vh,u):yo.addScaledVector(vh.sub(i),u))}i.add(yo)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),xo.copy(i.boundingSphere),xo.applyMatrix4(s),kr.copy(e.ray).recast(e.near),!(xo.containsPoint(kr.origin)===!1&&(kr.intersectSphere(xo,zd)===null||kr.origin.distanceToSquared(zd)>(e.far-e.near)**2))&&(Bd.copy(s).invert(),kr.copy(e.ray).applyMatrix4(Bd),!(i.boundingBox!==null&&kr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,kr)))}_computeIntersections(e,t,i){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=a[m.materialIndex],_=Math.max(m.start,f.start),v=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let M=_,w=v;M<w;M+=3){let S=o.getX(M),b=o.getX(M+1),y=o.getX(M+2);r=To(this,g,e,i,c,h,u,S,b,y),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let _=o.getX(m),v=o.getX(m+1),M=o.getX(m+2);r=To(this,a,e,i,c,h,u,_,v,M),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=a[m.materialIndex],_=Math.max(m.start,f.start),v=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=_,w=v;M<w;M+=3){let S=M,b=M+1,y=M+2;r=To(this,g,e,i,c,h,u,S,b,y),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let _=m,v=m+1,M=m+2;r=To(this,a,e,i,c,h,u,_,v,M),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function H0(n,e,t,i,r,s,a,o){let l;if(e.side===un?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===Ei,o),l===null)return null;Eo.copy(o),Eo.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Eo);return c<t.near||c>t.far?null:{distance:c,point:Eo.clone(),object:n}}function To(n,e,t,i,r,s,a,o,l,c){n.getVertexAttribute("position",o,bo),n.getVertexAttribute("position",l,_o),n.getVertexAttribute("position",c,vo);let h=H0(n,e,t,i,bo,_o,vo,Wd);if(h){let u=new V;ca.getBarycoord(Wd,bo,_o,vo,u),r&&(n.getVertexAttribute("uv",o,Mo),n.getVertexAttribute("uv",l,So),n.getVertexAttribute("uv",c,wo),h.uv=new Ke().addScaledVector(Mo,u.x).addScaledVector(So,u.y).addScaledVector(wo,u.z)),s&&(n.getVertexAttribute("uv1",o,Mo),n.getVertexAttribute("uv1",l,So),n.getVertexAttribute("uv1",c,wo),h.uv1=new Ke().addScaledVector(Mo,u.x).addScaledVector(So,u.y).addScaledVector(wo,u.z)),a&&(n.getVertexAttribute("normal",o,Gd),n.getVertexAttribute("normal",l,Vd),n.getVertexAttribute("normal",c,Hd),h.normal=new V().addScaledVector(Gd,u.x).addScaledVector(Vd,u.y).addScaledVector(Hd,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new V,materialIndex:0};ca.getNormal(bo,_o,vo,d.normal),h.face=d,h.barycoord=u}return h}var Jo=class extends mn{constructor(e=null,t=1,i=1,r,s,a,o,l,c=_t,h=_t,u,d){super(null,a,o,l,c,h,r,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Nr=new Ss,W0=new Ke(.5,.5),Ao=new V,Fr=class{constructor(e=new Qn,t=new Qn,i=new Qn,r=new Qn,s=new Qn,a=new Qn){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Un,i=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],u=s[5],d=s[6],f=s[7],p=s[8],x=s[9],m=s[10],g=s[11],_=s[12],v=s[13],M=s[14],w=s[15];if(r[0].setComponents(c-a,f-h,g-p,w-_).normalize(),r[1].setComponents(c+a,f+h,g+p,w+_).normalize(),r[2].setComponents(c+o,f+u,g+x,w+v).normalize(),r[3].setComponents(c-o,f-u,g-x,w-v).normalize(),i)r[4].setComponents(l,d,m,M).normalize(),r[5].setComponents(c-l,f-d,g-m,w-M).normalize();else if(r[4].setComponents(c-l,f-d,g-m,w-M).normalize(),t===Un)r[5].setComponents(c+l,f+d,g+m,w+M).normalize();else if(t===aa)r[5].setComponents(l,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Nr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Nr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Nr)}intersectsSprite(e){Nr.center.set(0,0,0);let t=W0.distanceTo(e.center);return Nr.radius=.7071067811865476+t,Nr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Nr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Ao.x=r.normal.x>0?e.max.x:e.min.x,Ao.y=r.normal.y>0?e.max.y:e.min.y,Ao.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ao)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Xd=new gt,Ko=class n{constructor(){this.coordinateSystem=Un,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];Xd.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Fr),i[r].setFromProjectionMatrix(Xd,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Fr),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}};var da=class extends mn{constructor(e=[],t=Hi,i,r,s,a,o,l,c,h){super(e,t,i,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Vi=class extends mn{constructor(e,t,i=ei,r,s,a,o=_t,l=_t,c,h=vi,u=1){if(h!==vi&&h!==Ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,r,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _s(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},fa=class extends Vi{constructor(e,t=ei,i=Hi,r,s,a=_t,o=_t,l,c=vi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,r,s,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},pa=class extends mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ws=class n extends On{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,i,t,e,a,s,0),p("z","y","x",1,-1,i,t,-e,a,s,1),p("x","z","y",1,1,e,i,t,r,a,2),p("x","z","y",1,-1,e,i,-t,r,a,3),p("x","y","z",1,-1,e,t,i,r,s,4),p("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Vt(c,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(u,2));function p(x,m,g,_,v,M,w,S,b,y,R){let A=M/b,P=w/y,D=M/2,L=w/2,F=S/2,q=b+1,$=y+1,B=0,Z=0,X=new V;for(let te=0;te<$;te++){let le=te*P-L;for(let ge=0;ge<q;ge++){let Le=ge*A-D;X[x]=Le*_,X[m]=le*v,X[g]=F,c.push(X.x,X.y,X.z),X[x]=0,X[m]=0,X[g]=S>0?1:-1,h.push(X.x,X.y,X.z),u.push(ge/b),u.push(1-te/y),B+=1}}for(let te=0;te<y;te++)for(let le=0;le<b;le++){let ge=d+le+q*te,Le=d+le+q*(te+1),K=d+(le+1)+q*(te+1),pe=d+(le+1)+q*te;l.push(ge,Le,pe),l.push(Le,K,pe),Z+=6}o.addGroup(f,Z,R),f+=Z,d+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ma=class n extends On{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,h=l+1,u=e/o,d=t/l,f=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let _=g*d-a;for(let v=0;v<c;v++){let M=v*u-s;p.push(M,-_,0),x.push(0,0,1),m.push(v/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let v=_+c*g,M=_+c*(g+1),w=_+1+c*(g+1),S=_+1+c*g;f.push(v,M,S),f.push(M,w,S)}this.setIndex(f),this.setAttribute("position",new Vt(p,3)),this.setAttribute("normal",new Vt(x,3)),this.setAttribute("uv",new Vt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};function Wr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(qd(r))r.isRenderTargetTexture?(Be("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(qd(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function nn(n){let e={};for(let t=0;t<n.length;t++){let i=Wr(n[t]);for(let r in i)e[r]=i[r]}return e}function qd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function X0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function nu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ze.workingColorSpace}var Uf={clone:Wr,merge:nn},q0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Y0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gn=class extends Or{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=q0,this.fragmentShader=Y0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Wr(e.uniforms),this.uniformsGroups=X0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new st().setHex(r.value);break;case"v2":this.uniforms[i].value=new Ke().fromArray(r.value);break;case"v3":this.uniforms[i].value=new V().fromArray(r.value);break;case"v4":this.uniforms[i].value=new pt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Ge().fromArray(r.value);break;case"m4":this.uniforms[i].value=new gt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},jo=class extends gn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Qo=class extends Or{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},el=class extends Or{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function fs(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Ro(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ar=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=t[++i],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},tl=class extends ar{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sh,endingEnd:Sh}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case wh:s=e,o=2*t-i;break;case yh:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case wh:a=e,l=2*i-t;break;case yh:a=1,l=i+r[1]-r[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-t)/(r-t),x=p*p,m=x*p,g=-d*m+2*d*x-d*p,_=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*p+1,v=(-1-f)*m+(1.5+f)*x+.5*p,M=f*m-f*x;for(let w=0;w!==o;++w)s[w]=g*a[h+w]+_*a[c+w]+v*a[l+w]+M*a[u+w];return s}},nl=class extends ar{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(r-t),u=1-h;for(let d=0;d!==o;++d)s[d]=a[c+d]*u+a[l+d]*h;return s}},il=class extends ar{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},rl=class extends ar{interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-t)/(r-t),x=1-p;for(let m=0;m!==o;++m)s[m]=a[c+m]*x+a[l+m]*p;return s}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let x=a[c+p],m=a[l+p],g=f*d+p*2,_=u[g],v=u[g+1],M=e*d+p*2,w=h[M],S=h[M+1],b=Z0(i,t,_,w,r);s[p]=Of(b,x,v,S,m)}return s}};function Of(n,e,t,i,r){let s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*r}function $0(n,e,t,i,r){let s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(r-i)}function Z0(n,e,t,i,r){let s=(n-e)/(r-e);for(let a=0;a<8;a++){let o=Of(s,e,t,i,r)-n;if(Math.abs(o)<1e-10)break;let l=$0(s,e,t,i,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var yn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=fs(t,this.TimeBufferType),this.values=fs(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:fs(e.times,Array),values:fs(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),Ro(e.settings)&&(i.settings={inTangents:fs(e.settings.inTangents,Array),outTangents:fs(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new il(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new nl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new tl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new rl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ra:t=this.InterpolantFactoryMethodDiscrete;break;case Ho:t=this.InterpolantFactoryMethodLinear;break;case Lo:t=this.InterpolantFactoryMethodSmooth;break;case Mh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Be("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ra;case this.InterpolantFactoryMethodLinear:return Ho;case this.InterpolantFactoryMethodSmooth:return Lo;case this.InterpolantFactoryMethodBezier:return Mh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;Ro(this.settings)&&(Yd(this.settings.inTangents,e),Yd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;Ro(this.settings)&&($d(this.settings.inTangents,e),$d(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Oe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(Oe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Oe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Oe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&S0(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){Oe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Lo,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(r)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let x=t[u+p];if(x!==t[d+p]||x!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,Ro(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Yd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function $d(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}yn.prototype.ValueTypeName="";yn.prototype.TimeBufferType=Float32Array;yn.prototype.ValueBufferType=Float32Array;yn.prototype.DefaultInterpolation=Ho;var or=class extends yn{constructor(e,t,i){super(e,t,i)}};or.prototype.ValueTypeName="bool";or.prototype.ValueBufferType=Array;or.prototype.DefaultInterpolation=ra;or.prototype.InterpolantFactoryMethodLinear=void 0;or.prototype.InterpolantFactoryMethodSmooth=void 0;var sl=class extends yn{constructor(e,t,i,r){super(e,t,i,r)}};sl.prototype.ValueTypeName="color";var al=class extends yn{constructor(e,t,i,r){super(e,t,i,r)}};al.prototype.ValueTypeName="number";var ol=class extends ar{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t),c=e*o;for(let h=c+o;c!==h;c+=4)Si.slerpFlat(s,0,a,c-o,a,c,l);return s}},ga=class extends yn{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new ol(this.times,this.values,this.getValueSize(),e)}};ga.prototype.ValueTypeName="quaternion";ga.prototype.InterpolantFactoryMethodSmooth=void 0;var lr=class extends yn{constructor(e,t,i){super(e,t,i)}};lr.prototype.ValueTypeName="string";lr.prototype.ValueBufferType=Array;lr.prototype.DefaultInterpolation=ra;lr.prototype.InterpolantFactoryMethodLinear=void 0;lr.prototype.InterpolantFactoryMethodSmooth=void 0;var ll=class extends yn{constructor(e,t,i,r){super(e,t,i,r)}};ll.prototype.ValueTypeName="vector";var cl=class{constructor(e,t,i){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ff=new cl,hl=class{constructor(e){this.manager=e!==void 0?e:Ff,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};hl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Co=new V,Po=new Si,gi=new V,xa=class extends wi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gt,this.projectionMatrix=new gt,this.projectionMatrixInverse=new gt,this.coordinateSystem=Un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Co,Po,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Co,Po,gi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let r=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Co,Po,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Co,Po,gi.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},ir=new V,Zd=new Ke,Jd=new Ke,ln=class extends xa{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Wo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(jc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Wo*2*Math.atan(Math.tan(jc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ir.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ir.x,ir.y).multiplyScalar(-e/ir.z),ir.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ir.x,ir.y).multiplyScalar(-e/ir.z)}getViewSize(e,t){return this.getViewBounds(e,Zd,Jd),t.subVectors(Jd,Zd)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(jc*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ys=class extends xa{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var ps=-90,ms=1,Es=class extends wi{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ln(ps,ms,e,t);r.layers=this.layers,this.add(r);let s=new ln(ps,ms,e,t);s.layers=this.layers,this.add(s);let a=new ln(ps,ms,e,t);a.layers=this.layers,this.add(a);let o=new ln(ps,ms,e,t);o.layers=this.layers,this.add(o);let l=new ln(ps,ms,e,t);l.layers=this.layers,this.add(l);let c=new ln(ps,ms,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===Un)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===aa)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},ul=class extends ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var iu="\\[\\]\\.:\\/",J0=new RegExp("["+iu+"]","g"),ru="[^"+iu+"]",K0="[^"+iu.replace("\\.","")+"]",j0=/((?:WC+[\/:])*)/.source.replace("WC",ru),Q0=/(WCOD+)?/.source.replace("WCOD",K0),eg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ru),tg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ru),ng=new RegExp("^"+j0+Q0+eg+tg+"$"),ig=["material","materials","bones","map"],Io=["__proto__","constructor","prototype"],Eh=class{constructor(e,t,i){let r=i||bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},bt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(J0,"")}static parseTrackName(e){let t=ng.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);ig.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Be("PropertyBinding: No target node found for track: "+this.path+".");return}if(Io.includes(i)||Io.includes(t.objectIndex)||Io.includes(r)||Io.includes(s)){Oe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Oe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Oe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Oe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Oe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Oe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;Oe("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(a[s]===void 0){Oe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bt.Composite=Eh;bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bt.prototype.GetterByBindingType=[bt.prototype._getValue_direct,bt.prototype._getValue_array,bt.prototype._getValue_arrayElement,bt.prototype._getValue_toArray];bt.prototype.SetterByBindingTypeAndVersioning=[[bt.prototype._setValue_direct,bt.prototype._setValue_direct_setNeedsUpdate,bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_array,bt.prototype._setValue_array_setNeedsUpdate,bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_arrayElement,bt.prototype._setValue_arrayElement_setNeedsUpdate,bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_fromArray,bt.prototype._setValue_fromArray_setNeedsUpdate,bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var FM=new Float32Array(1);var Th=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}};function su(n,e,t,i){let r=rg(i);switch(t){case Yh:return n*e;case Zh:return n*e/r.components*r.byteLength;case gl:return n*e/r.components*r.byteLength;case hr:return n*e*2/r.components*r.byteLength;case xl:return n*e*2/r.components*r.byteLength;case $h:return n*e*3/r.components*r.byteLength;case En:return n*e*4/r.components*r.byteLength;case bl:return n*e*4/r.components*r.byteLength;case Ma:case Sa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case wa:case ya:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case vl:case Sl:return Math.max(n,16)*Math.max(e,8)/4;case _l:case Ml:return Math.max(n,8)*Math.max(e,8)/2;case wl:case yl:case Tl:case Al:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case El:case Ea:case Rl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Cl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Pl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Il:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ll:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Dl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case kl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Nl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ul:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ol:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Fl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Bl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case zl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Gl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Vl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Hl:case Wl:case Xl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case ql:case Yl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ta:case $l:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function rg(n){switch(n){case dn:case Hh:return{byteLength:1,components:1};case Rs:case Wh:case ti:return{byteLength:2,components:1};case pl:case ml:return{byteLength:2,components:4};case ei:case fl:case Bn:return{byteLength:4,components:1};case Xh:case qh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Be("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ap(){let n=null,e=!1,t=null,i=null;function r(s,a){i=n.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function ag(n){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=n.HALF_FLOAT;else if(h instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=n.SHORT;else if(h instanceof Uint32Array)p=n.UNSIGNED_INT;else if(h instanceof Int32Array)p=n.INT;else if(h instanceof Int8Array)p=n.BYTE;else if(h instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let u=c.array,d=c.updateRanges;if(n.bindBuffer(h,l),d.length===0)n.bufferSubData(h,0,u);else{d.sort(r);let f=0;for(let p=1;p<d.length;p++){let x=d[f],m=d[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++f,d[f]=m)}d.length=f+1;for(let p=0,x=d.length;p<x;p++){let m=d[p];n.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:s,remove:a,update:o}}var og=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lg=`#ifdef USE_ALPHAHASH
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
#endif`,cg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ug=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fg=`#ifdef USE_AOMAP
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
#endif`,pg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mg=`#ifdef USE_BATCHING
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
#endif`,gg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_g=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vg=`#ifdef USE_IRIDESCENCE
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
#endif`,Mg=`#ifdef USE_BUMPMAP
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
#endif`,Sg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Eg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Cg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Pg=`#define PI 3.141592653589793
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
} // validated`,Ig=`vec3 transformedNormal = objectNormal;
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
#endif`,Lg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ng=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ug="gl_FragColor = linearToOutputTexel( gl_FragColor );",Og=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fg=`#ifdef USE_ENVMAP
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
#endif`,Bg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,zg=`#ifdef USE_ENVMAP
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
#endif`,Gg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vg=`#ifdef USE_ENVMAP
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
#endif`,Hg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yg=`#ifdef USE_GRADIENTMAP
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
}`,$g=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,jg=`#ifdef USE_ANISOTROPY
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
#endif`,Qg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,e1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,t1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,n1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,i1=`PhysicalMaterial material;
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
#endif`,r1=`uniform sampler2D dfgLUT;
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
}`,s1=`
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
#endif`,a1=`#if defined( RE_IndirectDiffuse )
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
#endif`,o1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,l1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,c1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,h1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,u1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,f1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,p1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,m1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,g1=`#if defined( USE_POINTS_UV )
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
#endif`,x1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,b1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,v1=`#if defined( USE_MORPHCOLORS )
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
#endif`,M1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S1=`#ifdef USE_MORPHTARGETS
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
#endif`,w1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,E1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,T1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,A1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,C1=`#ifdef USE_NORMALMAP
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
#endif`,P1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,I1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,L1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,D1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,k1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,N1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,U1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,O1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,F1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,B1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,z1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,G1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,V1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,H1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,W1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,X1=`float getShadowMask() {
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
}`,q1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Y1=`#ifdef USE_SKINNING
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
#endif`,$1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Z1=`#ifdef USE_SKINNING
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
#endif`,J1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,K1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,j1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Q1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ex=`#ifdef USE_TRANSMISSION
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
#endif`,tx=`#ifdef USE_TRANSMISSION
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
#endif`,nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ax=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ox=`uniform sampler2D t2D;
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
}`,lx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cx=`uniform float backgroundBlurriness;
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
}`,hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ux=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dx=`#include <common>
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
}`,fx=`#if DEPTH_PACKING == 3200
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
}`,px=`#define DISTANCE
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
}`,mx=`#define DISTANCE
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
}`,gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bx=`uniform float scale;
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
}`,_x=`uniform vec3 diffuse;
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
}`,vx=`#include <common>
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
}`,Mx=`uniform vec3 diffuse;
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
}`,Sx=`#define LAMBERT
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
}`,wx=`#define LAMBERT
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
}`,yx=`#define MATCAP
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
}`,Ex=`#define MATCAP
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
}`,Tx=`#define NORMAL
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
}`,Ax=`#define NORMAL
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
}`,Rx=`#define PHONG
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
}`,Cx=`#define PHONG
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
}`,Px=`#define STANDARD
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
}`,Ix=`#define STANDARD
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
}`,Lx=`#define TOON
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
}`,Dx=`#define TOON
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
}`,kx=`uniform float size;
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
}`,Nx=`uniform vec3 diffuse;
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
}`,Ux=`#include <common>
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
}`,Ox=`uniform vec3 color;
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
}`,Fx=`uniform float rotation;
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
}`,Bx=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:og,alphahash_pars_fragment:lg,alphamap_fragment:cg,alphamap_pars_fragment:hg,alphatest_fragment:ug,alphatest_pars_fragment:dg,aomap_fragment:fg,aomap_pars_fragment:pg,batching_pars_vertex:mg,batching_vertex:gg,begin_vertex:xg,beginnormal_vertex:bg,bsdfs:_g,iridescence_fragment:vg,bumpmap_pars_fragment:Mg,clipping_planes_fragment:Sg,clipping_planes_pars_fragment:wg,clipping_planes_pars_vertex:yg,clipping_planes_vertex:Eg,color_fragment:Tg,color_pars_fragment:Ag,color_pars_vertex:Rg,color_vertex:Cg,common:Pg,defaultnormal_vertex:Ig,displacementmap_pars_vertex:Lg,displacementmap_vertex:Dg,emissivemap_fragment:kg,emissivemap_pars_fragment:Ng,colorspace_fragment:Ug,colorspace_pars_fragment:Og,envmap_fragment:Fg,envmap_common_pars_fragment:Bg,envmap_pars_fragment:zg,envmap_pars_vertex:Gg,envmap_physical_pars_fragment:jg,envmap_vertex:Vg,fog_vertex:Hg,fog_pars_vertex:Wg,fog_fragment:Xg,fog_pars_fragment:qg,gradientmap_pars_fragment:Yg,lightmap_pars_fragment:$g,lights_lambert_fragment:Zg,lights_lambert_pars_fragment:Jg,lights_pars_begin:Kg,lights_toon_fragment:Qg,lights_toon_pars_fragment:e1,lights_phong_fragment:t1,lights_phong_pars_fragment:n1,lights_physical_fragment:i1,lights_physical_pars_fragment:r1,lights_fragment_begin:s1,lights_fragment_maps:a1,lights_fragment_end:o1,lightprobes_pars_fragment:l1,logdepthbuf_fragment:c1,logdepthbuf_pars_fragment:h1,logdepthbuf_pars_vertex:u1,logdepthbuf_vertex:d1,map_fragment:f1,map_pars_fragment:p1,map_particle_fragment:m1,map_particle_pars_fragment:g1,metalnessmap_fragment:x1,metalnessmap_pars_fragment:b1,morphinstance_vertex:_1,morphcolor_vertex:v1,morphnormal_vertex:M1,morphtarget_pars_vertex:S1,morphtarget_vertex:w1,normal_fragment_begin:y1,normal_fragment_maps:E1,normal_pars_fragment:T1,normal_pars_vertex:A1,normal_vertex:R1,normalmap_pars_fragment:C1,clearcoat_normal_fragment_begin:P1,clearcoat_normal_fragment_maps:I1,clearcoat_pars_fragment:L1,iridescence_pars_fragment:D1,opaque_fragment:k1,packing:N1,premultiplied_alpha_fragment:U1,project_vertex:O1,dithering_fragment:F1,dithering_pars_fragment:B1,roughnessmap_fragment:z1,roughnessmap_pars_fragment:G1,shadowmap_pars_fragment:V1,shadowmap_pars_vertex:H1,shadowmap_vertex:W1,shadowmask_pars_fragment:X1,skinbase_vertex:q1,skinning_pars_vertex:Y1,skinning_vertex:$1,skinnormal_vertex:Z1,specularmap_fragment:J1,specularmap_pars_fragment:K1,tonemapping_fragment:j1,tonemapping_pars_fragment:Q1,transmission_fragment:ex,transmission_pars_fragment:tx,uv_pars_fragment:nx,uv_pars_vertex:ix,uv_vertex:rx,worldpos_vertex:sx,background_vert:ax,background_frag:ox,backgroundCube_vert:lx,backgroundCube_frag:cx,cube_vert:hx,cube_frag:ux,depth_vert:dx,depth_frag:fx,distance_vert:px,distance_frag:mx,equirect_vert:gx,equirect_frag:xx,linedashed_vert:bx,linedashed_frag:_x,meshbasic_vert:vx,meshbasic_frag:Mx,meshlambert_vert:Sx,meshlambert_frag:wx,meshmatcap_vert:yx,meshmatcap_frag:Ex,meshnormal_vert:Tx,meshnormal_frag:Ax,meshphong_vert:Rx,meshphong_frag:Cx,meshphysical_vert:Px,meshphysical_frag:Ix,meshtoon_vert:Lx,meshtoon_frag:Dx,points_vert:kx,points_frag:Nx,shadow_vert:Ux,shadow_frag:Ox,sprite_vert:Fx,sprite_frag:Bx},Pa=class extends wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new da(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ws(5,5,5),s=new gn({name:"CubemapFromEquirect",uniforms:Wr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:un,blending:Br});s.uniforms.tEquirect.value=t;let a=new Dt(r,s),o=t.minFilter;return t.minFilter===Gr&&(t.minFilter=hn),new Es(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}},jl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Es(1,10,null),this._boxMesh=new Dt(new ws(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Hi||e.mapping===cr?(this._cubemapMaterial===null&&(this._cubemapMaterial=zf(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Bf(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ql(n,e,t){return new Pa(n,{minFilter:Gr,generateMipmaps:e,type:ti,colorSpace:Ur,depthBuffer:t})}function Ps(n,e,t){return new gn({name:n,uniforms:e,vertexShader:Ye.cube_vert,fragmentShader:t,side:un,blending:Br,depthTest:!1,depthWrite:!1})}function Bf(n){return Ps(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function zf(n){return Ps(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var zx=256,Gf=256,Gx=512,lu=class{constructor(e){this._cubeMapGenerator=new jl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,a=Math.min(Math.max(Zl(6/s),16),zx),o=Math.min(2*a,Gf),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Ql(a,!1,!1),i.texture.minFilter=hn);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Vx());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===Hi||e.mapping===cr?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Zl(r),Gf),Gx);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ql(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Vx(){return Ps("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ve={common:{diffuse:{value:new st(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new Ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new st(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new st(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new st(16777215)},opacity:{value:1},center:{value:new Ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},Ri={basic:{uniforms:nn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:nn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new st(0)},envMapIntensity:{value:1}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:nn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new st(0)},specular:{value:new st(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:nn([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new st(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:nn([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new st(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:nn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:nn([ve.points,ve.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:nn([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:nn([ve.common,ve.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:nn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:nn([ve.sprite,ve.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distance:{uniforms:nn([ve.common,ve.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distance_vert,fragmentShader:Ye.distance_frag},shadow:{uniforms:nn([ve.lights,ve.fog,{color:{value:new st(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};Ri.physical={uniforms:nn([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new Ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ge},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new st(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new Ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new st(0)},specularColor:{value:new st(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new Ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};var Jl={r:0,b:0,g:0},Hx=new gt,op=new Ge;op.set(-1,0,0,0,1,0,0,0,1);function Wx(n,e,t,i,r,s){let a=new st(0),o=r===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,p=null;function x(w){let S=w.isScene===!0?w.background:null;if(S&&S.isTexture){let b=S.mapping;(b===Hi||b===cr||b===_a||b===va)&&w.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(w):S=e.get(S)}return S}function m(w){let S=w.background,b=f.get(w);b===void 0&&(b={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){b.texture.removeEventListener("dispose",b.onTextureDispose),b.texture=null,b.renderTarget.dispose(),b.renderTarget=null}},f.set(w,b));let y=w.backgroundBlurriness;if(b.texture!==S||b.version!==S.pmremVersion||b.blurriness!==y){let R=S.image;if(!(R&&(S.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;p===null&&(p=new lu(n)),b.renderTarget=p.fromTexture(S,y,b.renderTarget),b.texture!==S&&(b.texture!==null&&b.texture.removeEventListener("dispose",b.onTextureDispose),S.addEventListener("dispose",b.onTextureDispose),b.texture=S),b.version=S.pmremVersion,b.blurriness=y}return b.renderTarget.texture}function g(w){let S=!1,b=x(w);b===null?v(a,o):b&&b.isColor&&(v(b,1),S=!0);let y=n.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,s):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(w,S){let b=x(S);b&&b.isCubeTexture?(c===void 0&&(c=new Dt(new ws(1,1,1),new gn({name:"BackgroundCubeMaterial",uniforms:Wr(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Hx.makeRotationFromEuler(S.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(op),c.material.toneMapped=Ze.getTransfer(b.colorSpace)!==ht,(h!==b||u!==b.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=b,u=b.version,d=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Dt(new ma(2,2),new gn({name:"BackgroundMaterial",uniforms:Wr(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Ze.getTransfer(b.colorSpace)!==ht,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||u!==b.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=b,u=b.version,d=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function v(w,S){w.getRGB(Jl,nu(n)),t.buffers.color.setClear(Jl.r,Jl.g,Jl.b,S,s)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(w,S=1){a.set(w),o=S,v(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,v(a,o)},render:g,addToRenderList:_,dispose:M}}function Xx(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,a=!1;function o(P,D,L,F,q){let $=!1,B=u(P,F,L,D);s!==B&&(s=B,c(s.object)),$=f(P,F,L,q),$&&p(P,F,L,q),q!==null&&e.update(q,n.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,M(P,D,L,F),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function l(){return n.createVertexArray()}function c(P){return n.bindVertexArray(P)}function h(P){return n.deleteVertexArray(P)}function u(P,D,L,F){let q=F.wireframe===!0,$=i[D.id];$===void 0&&($={},i[D.id]=$);let B=P.isInstancedMesh===!0?P.id:0,Z=$[B];Z===void 0&&(Z={},$[B]=Z);let X=Z[L.id];X===void 0&&(X={},Z[L.id]=X);let te=X[q];return te===void 0&&(te=d(l()),X[q]=te),te}function d(P){let D=[],L=[],F=[];for(let q=0;q<t;q++)D[q]=0,L[q]=0,F[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:L,attributeDivisors:F,object:P,attributes:{},index:null}}function f(P,D,L,F){let q=s.attributes,$=D.attributes,B=0,Z=L.getAttributes();for(let X in Z)if(Z[X].location>=0){let le=q[X],ge=$[X];if(ge===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(ge=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(ge=P.instanceColor)),le===void 0||le.attribute!==ge||ge&&le.data!==ge.data)return!0;B++}return s.attributesNum!==B||s.index!==F}function p(P,D,L,F){let q={},$=D.attributes,B=0,Z=L.getAttributes();for(let X in Z)if(Z[X].location>=0){let le=$[X];le===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(le=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(le=P.instanceColor));let ge={};ge.attribute=le,le&&le.data&&(ge.data=le.data),q[X]=ge,B++}s.attributes=q,s.attributesNum=B,s.index=F}function x(){let P=s.newAttributes;for(let D=0,L=P.length;D<L;D++)P[D]=0}function m(P){g(P,0)}function g(P,D){let L=s.newAttributes,F=s.enabledAttributes,q=s.attributeDivisors;L[P]=1,F[P]===0&&(n.enableVertexAttribArray(P),F[P]=1),q[P]!==D&&(n.vertexAttribDivisor(P,D),q[P]=D)}function _(){let P=s.newAttributes,D=s.enabledAttributes;for(let L=0,F=D.length;L<F;L++)D[L]!==P[L]&&(n.disableVertexAttribArray(L),D[L]=0)}function v(P,D,L,F,q,$,B){B===!0?n.vertexAttribIPointer(P,D,L,q,$):n.vertexAttribPointer(P,D,L,F,q,$)}function M(P,D,L,F){x();let q=F.attributes,$=L.getAttributes(),B=D.defaultAttributeValues;for(let Z in $){let X=$[Z];if(X.location>=0){let te=q[Z];if(te===void 0&&(Z==="instanceMatrix"&&P.instanceMatrix&&(te=P.instanceMatrix),Z==="instanceColor"&&P.instanceColor&&(te=P.instanceColor)),te!==void 0){let le=te.normalized,ge=te.itemSize,Le=e.get(te);if(Le===void 0)continue;let K=Le.buffer,pe=Le.type,ye=Le.bytesPerElement,Pe=pe===n.INT||pe===n.UNSIGNED_INT||te.gpuType===fl;if(te.isInterleavedBufferAttribute){let xe=te.data,ze=xe.isInterleavedBuffer===!0?xe.stride:xe.itemSize,At=te.offset;if(xe.isInstancedInterleavedBuffer||xe.isInstancedBufferAttribute){for(let De=0;De<X.locationSize;De++)g(X.location+De,xe.meshPerAttribute);P.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let De=0;De<X.locationSize;De++)m(X.location+De);n.bindBuffer(n.ARRAY_BUFFER,K);for(let De=0;De<X.locationSize;De++)v(X.location+De,ge/X.locationSize,pe,le,ze*ye,(At+ge/X.locationSize*De)*ye,Pe)}else{if(te.isInstancedBufferAttribute){for(let xe=0;xe<X.locationSize;xe++)g(X.location+xe,te.meshPerAttribute);P.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let xe=0;xe<X.locationSize;xe++)m(X.location+xe);n.bindBuffer(n.ARRAY_BUFFER,K);for(let xe=0;xe<X.locationSize;xe++)v(X.location+xe,ge/X.locationSize,pe,le,ge*ye,ge/X.locationSize*xe*ye,Pe)}}else if(B!==void 0){let le=B[Z];if(le!==void 0)switch(le.length){case 2:n.vertexAttrib2fv(X.location,le);break;case 3:n.vertexAttrib3fv(X.location,le);break;case 4:n.vertexAttrib4fv(X.location,le);break;default:n.vertexAttrib1fv(X.location,le)}}}}_()}function w(){R();for(let P in i){let D=i[P];for(let L in D){let F=D[L];for(let q in F){let $=F[q];for(let B in $)h($[B].object),delete $[B];delete F[q]}}delete i[P]}}function S(P){if(i[P.id]===void 0)return;let D=i[P.id];for(let L in D){let F=D[L];for(let q in F){let $=F[q];for(let B in $)h($[B].object),delete $[B];delete F[q]}}delete i[P.id]}function b(P){for(let D in i){let L=i[D];for(let F in L){let q=L[F];if(q[P.id]===void 0)continue;let $=q[P.id];for(let B in $)h($[B].object),delete $[B];delete q[P.id]}}}function y(P){for(let D in i){let L=i[D],F=P.isInstancedMesh===!0?P.id:0,q=L[F];if(q!==void 0){for(let $ in q){let B=q[$];for(let Z in B)h(B[Z].object),delete B[Z];delete q[$]}delete L[F],Object.keys(L).length===0&&delete i[D]}}}function R(){A(),a=!0,s!==r&&(s=r,c(s.object))}function A(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:R,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:y,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function qx(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function Yx(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(b){return!(b!==En&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let y=b===ti&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==dn&&b!==Bn&&!y&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(b){if(b==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Be("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Be("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Be("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:M,maxSamples:w,samples:S}}function $x(n){let e=this,t=null,i=0,r=!1,s=!1,a=new Qn,o=new Ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||r;return r=d,i=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=n.get(u);if(!r||p===null||p.length===0||s&&!m)s?h(null):c();else{let _=s?0:i,v=_*4,M=g.clippingState||null;l.value=M,M=h(p,d,v,f);for(let w=0;w!==v;++w)M[w]=t[w];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=f+x*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let v=0,M=f;v!==x;++v,M+=4)a.copy(u[v]).applyMatrix4(_,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var Vf=256,Zx=3,Jx=20,lp=256,cp=16,Kx=3,jx=new V,Qx=new st,ec=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new jl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){let{size:a=256,position:o=jx}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(Qx));let m=new Es(i,r,h);return m.position.copy(o),m.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Vf,Zl(e))}_fromTexture(e,t){e.mapping===Hi||e.mapping===cr?this._setSize(e.image.length===0?Vf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Ql(e,!1,!1),i=Math.log2(e)-Zx;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ql(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=eb(),this._integrationMaterial=tb());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/cp);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Kx)s.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(lp*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=nb());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,i),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,i)}};function eb(){return Ps("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${lp}u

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
	`)}function tb(){return Ps("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cp}},`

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
	`)}function nb(){return Ps("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Jx}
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
	`)}function ib(n){let e=new WeakMap,t=new WeakMap,i=null;function r(d,f=!1){return d==null?null:f?a(d):s(d)}function s(d){if(d&&d.isTexture){let f=d.mapping;if(f===_a||f===va)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new Pa(p.height);return x.fromEquirectangularTexture(n,d),e.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===_a||f===va,x=f===Hi||f===cr;if(p||x){let m=t.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new ec(n)),m=p?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let _=d.image;return p&&_&&_.height>0||x&&_&&l(_)?(i===null&&(i=new ec(n)),m=p?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===_a?d.mapping=Hi:f===va&&(d.mapping=cr),d}function l(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:u}}function rb(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&bi("WebGLRenderer: "+i+" extension not supported."),r}}}function sb(n,e,t,i){let r={},s=new WeakMap,a=new FinalizationRegistry(p=>delete r[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete r[p.id],a.unregister(p);let x=s.get(p);x&&(e.remove(x),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return r[x.id]!==void 0||(x.addEventListener("dispose",o),r[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)e.update(x[m],n.ARRAY_BUFFER)}function u(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let _=x!==null?x.count:m.count-1,v=m.count>=65535?ua:ha,M=new v(Math.ceil(_/3)*6,1),w=M.array;if(x!==null){let b=x.array;g=x.version;for(let y=0,R=0;y<_;y+=3){let A=b[y+0],P=b[y+1],D=b[y+2];w[R++]=A,w[R++]=P,w[R++]=P,w[R++]=D,w[R++]=D,w[R++]=A}}else{g=m.version;for(let b=0,y=0;b<_;b+=3){let R=b+0,A=b+1,P=b+2;w[y++]=R,w[y++]=A,w[y++]=A,w[y++]=P,w[y++]=P,w[y++]=R}}M.version=g;let S=s.get(p);S&&e.remove(S),s.set(p,M)}function d(p){let x=s.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return s.get(p)}function f(){for(let p in r){let x=r[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function ab(n,e,t){let i;function r(u){i=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function l(u,d){n.drawElements(i,d,s,u*a),t.update(d,i,1)}function c(u,d,f){f!==0&&(n.drawElementsInstanced(i,d,s,u*a,f),t.update(d,i,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,u,0,f);let x=0;for(let m=0;m<f;m++)x+=d[m];t.update(x,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function ob(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:Oe("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function lb(n,e,t){let i=new WeakMap,r=new pt;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let R=function(){b.dispose(),i.delete(o),o.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],v=0;f===!0&&(v=1),p===!0&&(v=2),x===!0&&(v=3);let M=o.attributes.position.count*v,w=1;M>e.maxTextureSize&&(w=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let S=new Float32Array(M*w*4*u),b=new rr(S,M,w,u);b.type=Bn,b.needsUpdate=!0;let y=v*4;for(let A=0;A<u;A++){let P=m[A],D=g[A],L=_[A],F=M*w*4*A;for(let q=0;q<P.count;q++){let $=q*y;f===!0&&(r.fromBufferAttribute(P,q),S[F+$+0]=r.x,S[F+$+1]=r.y,S[F+$+2]=r.z,S[F+$+3]=0),p===!0&&(r.fromBufferAttribute(D,q),S[F+$+4]=r.x,S[F+$+5]=r.y,S[F+$+6]=r.z,S[F+$+7]=0),x===!0&&(r.fromBufferAttribute(L,q),S[F+$+8]=r.x,S[F+$+9]=r.y,S[F+$+10]=r.z,S[F+$+11]=L.itemSize===4?r.w:1)}}d={count:u,texture:b,size:new Ke(M,w)},i.set(o,d),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function cb(n,e,t,i,r){let s=new WeakMap;function a(c){let h=r.render.frame,u=c.geometry,d=e.get(c,u);if(s.get(d)!==h&&(e.update(d),s.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return d}function o(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var hb={[kh]:"LINEAR_TONE_MAPPING",[Nh]:"REINHARD_TONE_MAPPING",[Uh]:"CINEON_TONE_MAPPING",[Oh]:"ACES_FILMIC_TONE_MAPPING",[Bh]:"AGX_TONE_MAPPING",[zh]:"NEUTRAL_TONE_MAPPING",[Fh]:"CUSTOM_TONE_MAPPING"};function ub(n,e,t,i,r,s){let a=new wn(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new On;h.setAttribute("position",new Vt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Vt([0,2,0,0,2,0],2));let u=new jo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Dt(h,u),f=new ys(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,_=null,v=[],M=!1,w=performance.now();this.setSize=function(S,b){a.setSize(S,b),o!==null&&o.setSize(S,b),l!==null&&l.setSize(S,b);for(let y=0;y<v.length;y++){let R=v[y];R.setSize&&R.setSize(S,b)}},this.setEffects=function(S){v=S,M=v.length>0&&v[0].isRenderPass===!0;let b=a.width,y=a.height;v.length>0&&o===null&&(o=new wn(b,y,{type:ti,depthBuffer:!1,stencilBuffer:!1}),l=new wn(b,y,{type:ti,depthBuffer:!1,stencilBuffer:!1}));let R=r===!0&&v.some(A=>A.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new Vi(b,y),s===!0&&(c.format=Ti,c.type=Vr)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let A=0;A<v.length;A++){let P=v[A];P.setSize&&P.setSize(b,y),R&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(S,b){if(m||S.toneMapping===Fn&&v.length===0)return!1;if(_=b,b!==null){let y=b.width,R=b.height;(a.width!==y||a.height!==R)&&this.setSize(y,R)}return M===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=Fn,!0},this.hasRenderPass=function(){return M},this.end=function(S){S.toneMapping=g,m=!0;let b=performance.now(),y=(b-w)/1e3;w=b;let R=a,A=o;for(let P=0;P<v.length;P++){let D=v[P];D.enabled!==!1&&(D.render(S,A,R,y),D.needsSwap!==!1&&(R=A,A=A===o?l:o))}if(p!==S.outputColorSpace||x!==S.toneMapping){p=S.outputColorSpace,x=S.toneMapping,u.defines={},Ze.getTransfer(p)===ht&&(u.defines.SRGB_TRANSFER="");let P=hb[x];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=R.texture,S.setRenderTarget(_),S.render(d,f),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var hp=new mn,up=new Vi(1,1),dp=new fa(1),fp=new rr,pp=new Yo,mp=new da,Hf=[],Wf=[],Xf=new Float32Array(16),qf=new Float32Array(9),Yf=new Float32Array(4);function Is(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=Hf[r];if(s===void 0&&(s=new Float32Array(r),Hf[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function Ft(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Bt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function nc(n,e){let t=Wf[e];t===void 0&&(t=new Int32Array(e),Wf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function db(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function fb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;n.uniform2fv(this.addr,e),Bt(t,e)}}function pb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ft(t,e))return;n.uniform3fv(this.addr,e),Bt(t,e)}}function mb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;n.uniform4fv(this.addr,e),Bt(t,e)}}function gb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ft(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Bt(t,e)}else{if(Ft(t,i))return;Yf.set(i),n.uniformMatrix2fv(this.addr,!1,Yf),Bt(t,i)}}function xb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ft(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Bt(t,e)}else{if(Ft(t,i))return;qf.set(i),n.uniformMatrix3fv(this.addr,!1,qf),Bt(t,i)}}function bb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ft(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Bt(t,e)}else{if(Ft(t,i))return;Xf.set(i),n.uniformMatrix4fv(this.addr,!1,Xf),Bt(t,i)}}function _b(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function vb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;n.uniform2iv(this.addr,e),Bt(t,e)}}function Mb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;n.uniform3iv(this.addr,e),Bt(t,e)}}function Sb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;n.uniform4iv(this.addr,e),Bt(t,e)}}function wb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function yb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;n.uniform2uiv(this.addr,e),Bt(t,e)}}function Eb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;n.uniform3uiv(this.addr,e),Bt(t,e)}}function Tb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;n.uniform4uiv(this.addr,e),Bt(t,e)}}function ic(n){return n.version===0&&(n.compareFunction=Qh,n.needsUpdate=!0),n}function Ab(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=ic(up):s=hp,t.setTexture2D(e||s,r)}function Rb(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||pp,r)}function Cb(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=ic(dp):s=mp,t.setTextureCube(e||s,r)}function Pb(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||fp,r)}function Ib(n){switch(n){case 5126:return db;case 35664:return fb;case 35665:return pb;case 35666:return mb;case 35674:return gb;case 35675:return xb;case 35676:return bb;case 5124:case 35670:return _b;case 35667:case 35671:return vb;case 35668:case 35672:return Mb;case 35669:case 35673:return Sb;case 5125:return wb;case 36294:return yb;case 36295:return Eb;case 36296:return Tb;case 35678:case 36198:case 36298:case 36306:case 35682:return Ab;case 35679:case 36299:case 36307:return Rb;case 35680:case 36300:case 36308:case 36293:return Cb;case 36289:case 36303:case 36311:case 36292:return Pb}}function Lb(n,e){n.uniform1fv(this.addr,e)}function Db(n,e){let t=Is(e,this.size,2);n.uniform2fv(this.addr,t)}function kb(n,e){let t=Is(e,this.size,3);n.uniform3fv(this.addr,t)}function Nb(n,e){let t=Is(e,this.size,4);n.uniform4fv(this.addr,t)}function Ub(n,e){let t=Is(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Ob(n,e){let t=Is(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Fb(n,e){let t=Is(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Bb(n,e){n.uniform1iv(this.addr,e)}function zb(n,e){n.uniform2iv(this.addr,e)}function Gb(n,e){n.uniform3iv(this.addr,e)}function Vb(n,e){n.uniform4iv(this.addr,e)}function Hb(n,e){n.uniform1uiv(this.addr,e)}function Wb(n,e){n.uniform2uiv(this.addr,e)}function Xb(n,e){n.uniform3uiv(this.addr,e)}function qb(n,e){n.uniform4uiv(this.addr,e)}function Yb(n,e,t){let i=this.cache,r=e.length,s=nc(t,r);Ft(i,s)||(n.uniform1iv(this.addr,s),Bt(i,s));let a;this.type===n.SAMPLER_2D_SHADOW?a=ic(up):a=hp;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function $b(n,e,t){let i=this.cache,r=e.length,s=nc(t,r);Ft(i,s)||(n.uniform1iv(this.addr,s),Bt(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||pp,s[a])}function Zb(n,e,t){let i=this.cache,r=e.length,s=nc(t,r);Ft(i,s)||(n.uniform1iv(this.addr,s),Bt(i,s));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=ic(dp):a=mp;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function Jb(n,e,t){let i=this.cache,r=e.length,s=nc(t,r);Ft(i,s)||(n.uniform1iv(this.addr,s),Bt(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||fp,s[a])}function Kb(n){switch(n){case 5126:return Lb;case 35664:return Db;case 35665:return kb;case 35666:return Nb;case 35674:return Ub;case 35675:return Ob;case 35676:return Fb;case 5124:case 35670:return Bb;case 35667:case 35671:return zb;case 35668:case 35672:return Gb;case 35669:case 35673:return Vb;case 5125:return Hb;case 36294:return Wb;case 36295:return Xb;case 36296:return qb;case 35678:case 36198:case 36298:case 36306:case 35682:return Yb;case 35679:case 36299:case 36307:return $b;case 35680:case 36300:case 36308:case 36293:return Zb;case 36289:case 36303:case 36311:case 36292:return Jb}}var cu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Ib(t.type)}},hu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Kb(t.type)}},uu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],i)}}},au=/(\w+)(\])?(\[|\.)?/g;function $f(n,e){n.seq.push(e),n.map[e.id]=e}function jb(n,e,t){let i=n.name,r=i.length;for(au.lastIndex=0;;){let s=au.exec(i),a=au.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){$f(t,c===void 0?new cu(o,n,e):new hu(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new uu(o),$f(t,u)),t=u}}}var Cs=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);jb(o,l,this)}let r=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&i.push(a)}return i}};function Zf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Qb=37297,e_=0;function t_(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Jf=new Ge;function n_(n){Ze._getMatrix(Jf,Ze.workingColorSpace,n);let e=`mat3( ${Jf.elements.map(t=>t.toFixed(4))} )`;switch(Ze.getTransfer(n)){case sa:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return Be("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Kf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+t_(n.getShaderSource(e),o)}else return s}function i_(n,e){let t=n_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var r_={[kh]:"Linear",[Nh]:"Reinhard",[Uh]:"Cineon",[Oh]:"ACESFilmic",[Bh]:"AgX",[zh]:"Neutral",[Fh]:"Custom"};function s_(n,e){let t=r_[e];return t===void 0?(Be("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Kl=new V;function a_(){Ze.getLuminanceCoefficients(Kl);let n=Kl.x.toFixed(4),e=Kl.y.toFixed(4),t=Kl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function o_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ca).join(`
`)}function l_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function c_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),a=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Ca(n){return n!==""}function jf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Qf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var h_=/^[ \t]*#include +<([\w\d./]+)>/gm;function du(n){return n.replace(h_,u_)}function u_(n,e){let t=Ye[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return du(t)}var d_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ep(n){return n.replace(d_,f_)}function f_(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function tp(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var p_={[ba]:"SHADOWMAP_TYPE_PCF",[Ts]:"SHADOWMAP_TYPE_VSM"};function m_(n){return p_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var g_={[cr]:"ENVMAP_MODE_REFRACTION"};function x_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":g_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var b_={[Dh]:"ENVMAP_BLENDING_MULTIPLY",[_f]:"ENVMAP_BLENDING_MIX",[vf]:"ENVMAP_BLENDING_ADD"};function __(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":b_[n.combine]||"ENVMAP_BLENDING_NONE"}function v_(n,e,t,i){let r=n.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=m_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=x_(t),u=__(t),d=o_(t),f=l_(s),p=r.createProgram(),x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ca).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ca).join(`
`),m.length>0&&(m+=`
`)):(x=[tp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ca).join(`
`),m=[tp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fn?"#define TONE_MAPPING":"",t.toneMapping!==Fn?Ye.tonemapping_pars_fragment:"",t.toneMapping!==Fn?s_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,i_("linearToOutputTexel",t.outputColorSpace),a_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ca).join(`
`)),a=du(a),a=jf(a,t),a=Qf(a,t),o=du(o),o=jf(o,t),o=Qf(o,t),a=ep(a),o=ep(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===Hr?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Hr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+x+a,v=g+m+o,M=Zf(r,r.VERTEX_SHADER,_),w=Zf(r,r.FRAGMENT_SHADER,v);r.attachShader(p,M),r.attachShader(p,w),t.index0AttributeName!==void 0?r.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function S(A){if(n.debug.checkShaderErrors){let P=r.getProgramInfoLog(p)||"",D=r.getShaderInfoLog(M)||"",L=r.getShaderInfoLog(w)||"",F=P.trim(),q=D.trim(),$=L.trim(),B=!0,Z=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,p,M,w);else{let X=Kf(r,M,"vertex"),te=Kf(r,w,"fragment");Oe("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+F+`
`+X+`
`+te)}else F!==""?Be("WebGLProgram: Program Info Log:",F):(q===""||$==="")&&(Z=!1);Z&&(A.diagnostics={runnable:B,programLog:F,vertexShader:{log:q,prefix:x},fragmentShader:{log:$,prefix:m}})}r.deleteShader(M),r.deleteShader(w),b=new Cs(r,p),y=c_(r,p)}let b;this.getUniforms=function(){return b===void 0&&S(this),b};let y;this.getAttributes=function(){return y===void 0&&S(this),y};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=r.getProgramParameter(p,Qb)),R},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=e_++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=w,this}var M_=0,fu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new pu(e),t.set(e,i)),i}},pu=class{constructor(e){this.id=M_++,this.code=e,this.usedTimes=0}};function S_(n){return n===hr||n===Ea||n===Ta}function w_(n,e,t,i,r,s){let a=new la,o=new fu,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(b){return l.add(b),b===0?"uv":`uv${b}`}function p(b,y,R,A,P,D){let L=A.fog,F=P.geometry,q=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?A.environment:null,$=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,B=e.get(b.envMap||q,$),Z=d[b.type],X=i.precision;b.precision!==null&&(X=i.getMaxPrecision(b.precision),X!==b.precision&&Be("WebGLProgram.getParameters:",b.precision,"not supported, using",X,"instead."));let te=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,le=te!==void 0?te.length:0,ge=0;F.morphAttributes.position!==void 0&&(ge=1),F.morphAttributes.normal!==void 0&&(ge=2),F.morphAttributes.color!==void 0&&(ge=3);let Le,K,pe,ye;if(Z){let _e=Ri[Z];Le=_e.vertexShader,K=_e.fragmentShader}else{Le=b.vertexShader,K=b.fragmentShader;let _e=o.getVertexShaderStage(b),qe=o.getFragmentShaderStage(b);o.update(b,_e,qe),pe=_e.id,ye=qe.id}let Pe=n.getRenderTarget(),xe=n.state.buffers.depth.getReversed(),ze=P.isInstancedMesh===!0,At=P.isBatchedMesh===!0,De=!!b.map,at=!!b.matcap,dt=!!B,Qe=dt&&B.isPMREMTexture===!0,qt=!!b.aoMap,Rt=!!b.lightMap,In=!!b.bumpMap&&b.wireframe===!1,St=!!b.normalMap,qn=!!b.displacementMap,Yt=!!b.emissiveMap,_n=!!b.metalnessMap,Ln=!!b.roughnessMap,Dn=b.anisotropy>0,N=b.clearcoat>0,kn=b.diffuseRoughness>0,wt=b.dispersion>0,yt=b.retroreflectivity>0,he=b.iridescence>0,Ut=b.sheen>0,Ne=b.transmission>0,Ve=Dn&&!!b.anisotropyMap,C=N&&!!b.clearcoatMap,E=N&&!!b.clearcoatNormalMap,z=N&&!!b.clearcoatRoughnessMap,ne=kn&&!!b.diffuseRoughnessMap,ee=he&&!!b.iridescenceMap,oe=he&&!!b.iridescenceThicknessMap,ue=Ut&&!!b.sheenColorMap,j=Ut&&!!b.sheenRoughnessMap,Q=!!b.specularMap,ce=!!b.specularColorMap,Ee=!!b.specularIntensityMap,I=Ne&&!!b.transmissionMap,J=Ne&&!!b.thicknessMap,ie=!!b.gradientMap,ae=!!b.alphaMap,me=b.alphaTest>0,be=!!b.alphaHash,Ue=!!b.extensions,re=Fn;b.toneMapped&&(Pe===null||Pe.isXRRenderTarget===!0)&&(re=n.toneMapping);let Xe=Qe?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Ce={shaderID:Z,shaderType:b.type,shaderName:b.name,vertexShader:Le,fragmentShader:K,defines:b.defines,customVertexShaderID:pe,customFragmentShaderID:ye,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:X,batching:At,batchingColor:At&&P._colorsTexture!==null,instancing:ze,instancingColor:ze&&P.instanceColor!==null,instancingMorph:ze&&P.morphTexture!==null,outputColorSpace:Pe===null?n.outputColorSpace:Pe.isXRRenderTarget===!0?Pe.texture.colorSpace:Ze.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:De,matcap:at,envMap:dt,envMapMode:dt&&B.mapping,envMapPMREM:Qe,envMapMaxLod:Qe?Xe.length-1:null,envMapSize:Qe?Xe[0].width:null,aoMap:qt,lightMap:Rt,bumpMap:In,normalMap:St,displacementMap:qn,emissiveMap:Yt,normalMapObjectSpace:St&&b.normalMapType===wf,normalMapTangentSpace:St&&b.normalMapType===Jh,packedNormalMap:St&&b.normalMapType===Jh&&S_(b.normalMap.format),metalnessMap:_n,roughnessMap:Ln,anisotropy:Dn,anisotropyMap:Ve,clearcoat:N,clearcoatMap:C,clearcoatNormalMap:E,clearcoatRoughnessMap:z,diffuseRoughness:kn,diffuseRoughnessMap:ne,dispersion:wt,retroreflection:yt,iridescence:he,iridescenceMap:ee,iridescenceThicknessMap:oe,sheen:Ut,sheenColorMap:ue,sheenRoughnessMap:j,specularMap:Q,specularColorMap:ce,specularIntensityMap:Ee,transmission:Ne,transmissionMap:I,thicknessMap:J,gradientMap:ie,opaque:b.transparent===!1&&b.blending===As&&b.alphaToCoverage===!1,alphaMap:ae,alphaTest:me,alphaHash:be,combine:b.combine,mapUv:De&&f(b.map.channel),aoMapUv:qt&&f(b.aoMap.channel),lightMapUv:Rt&&f(b.lightMap.channel),bumpMapUv:In&&f(b.bumpMap.channel),normalMapUv:St&&f(b.normalMap.channel),displacementMapUv:qn&&f(b.displacementMap.channel),emissiveMapUv:Yt&&f(b.emissiveMap.channel),metalnessMapUv:_n&&f(b.metalnessMap.channel),roughnessMapUv:Ln&&f(b.roughnessMap.channel),anisotropyMapUv:Ve&&f(b.anisotropyMap.channel),clearcoatMapUv:C&&f(b.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&f(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&f(b.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&f(b.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&f(b.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&f(b.sheenColorMap.channel),sheenRoughnessMapUv:j&&f(b.sheenRoughnessMap.channel),specularMapUv:Q&&f(b.specularMap.channel),specularColorMapUv:ce&&f(b.specularColorMap.channel),specularIntensityMapUv:Ee&&f(b.specularIntensityMap.channel),transmissionMapUv:I&&f(b.transmissionMap.channel),thicknessMapUv:J&&f(b.thicknessMap.channel),alphaMapUv:ae&&f(b.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(St||Dn),vertexNormals:!!F.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!F.attributes.uv&&(De||ae),fog:!!L,useFog:b.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||F.attributes.normal===void 0&&St===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:xe,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:ge,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(_e=>_e.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:re,decodeVideoTexture:De&&b.map.isVideoTexture===!0&&Ze.getTransfer(b.map.colorSpace)===ht,decodeVideoTextureEmissive:Yt&&b.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(b.emissiveMap.colorSpace)===ht,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===xn,flipSided:b.side===un,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ue&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ue&&b.extensions.multiDraw===!0||At)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ce.vertexUv1s=l.has(1),Ce.vertexUv2s=l.has(2),Ce.vertexUv3s=l.has(3),l.clear(),Ce}function x(b){let y=[];if(b.shaderID?y.push(b.shaderID):(y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID)),b.defines!==void 0)for(let R in b.defines)y.push(R),y.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(m(y,b),g(y,b)),y.push(b.customProgramCacheKey),y.join()}function m(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapPMREM),b.push(y.envMapMaxLod),b.push(y.envMapSize),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.diffuseRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.numSunLights),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numSunLightShadows),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbeGrids),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function g(b,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function _(b){let y=d[b.type],R;if(y){let A=Ri[y];R=Uf.clone(A.uniforms)}else R=b.uniforms;return R}function v(b,y){let R=h.get(y);return R!==void 0?++R.usedTimes:(R=new v_(n,y,b,r),c.push(R),h.set(y,R)),R}function M(b){if(--b.usedTimes===0){let y=c.indexOf(b);c[y]=c[c.length-1],c.pop(),h.delete(b.cacheKey),b.destroy()}}function w(b){o.remove(b)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:_,acquireProgram:v,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:S}}function y_(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function E_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function np(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ip(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,x,m,g){let _=n[e];return _===void 0?(_={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},n[e]=_):(_.id=d.id,_.object=d,_.geometry=f,_.material=p,_.materialVariant=a(d),_.groupOrder=x,_.renderOrder=d.renderOrder,_.z=m,_.group=g),e++,_}function l(d,f,p,x,m,g,_){_.reversedDepth===!0&&(m=-m);let v=o(d,f,p,x,m,g);p.transmission>0?i.push(v):p.transparent===!0?r.push(v):t.push(v)}function c(d,f,p,x,m,g){let _=o(d,f,p,x,m,g);p.transmission>0?i.unshift(_):p.transparent===!0?r.unshift(_):t.unshift(_)}function h(d,f){t.length>1&&t.sort(d||E_),i.length>1&&i.sort(f||np),r.length>1&&r.sort(f||np)}function u(){for(let d=e,f=n.length;d<f;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:u,sort:h}}function T_(){let n=new WeakMap;function e(i,r){let s=n.get(i),a;return s===void 0?(a=new ip,n.set(i,[a])):r>=s.length?(a=new ip,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function A_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new st};break;case"SpotLight":t={position:new V,direction:new V,color:new st,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new st,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new st,groundColor:new st};break;case"RectAreaLight":t={color:new st,position:new V,halfWidth:new V,halfHeight:new V};break}return n[e.id]=t,t}}}function R_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var C_=0;function P_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function I_(n){let e=new A_,t=R_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new V,s=new gt,a=new gt;function o(c){let h=0,u=0,d=0,f=0,p=0,x=0,m=0,g=0,_=0,v=0,M=0,w=0,S=0,b=0,y=0,R=0;c.sort(P_);for(let P=0,D=c.length;P<D;P++){let L=c[P],F=L.color,q=L.intensity,$=L.distance,B=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===hr?B=L.shadow.map.texture:B=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=F.r*q,u+=F.g*q,d+=F.b*q;else if(L.isSunLight){let Z=e.get(L);if(Z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let X=L.shadow,te=t.get(L);te.shadowIntensity=X.intensity,te.shadowBias=X.bias,te.shadowNormalBias=X.normalBias,te.shadowRadius=X.radius,te.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[p]=te,i.sunShadowMap[p]=B;let le=X.getViewportCount();for(let ge=0;ge<le;ge++)i.sunShadowMatrix[x+ge]=X.getMatrix(ge),i.sunShadowCascade[x+ge]=X._cascadeData[ge];x+=le,p++}i.sun[f]=Z,f++}else if(L.isDirectionalLight){let Z=e.get(L);if(Z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let X=L.shadow,te=t.get(L);te.shadowIntensity=X.intensity,te.shadowBias=X.bias,te.shadowNormalBias=X.normalBias,te.shadowRadius=X.radius,te.shadowMapSize=X.mapSize,i.directionalShadow[m]=te,i.directionalShadowMap[m]=B,i.directionalShadowMatrix[m]=L.shadow.matrix,w++}i.directional[m]=Z,m++}else if(L.isSpotLight){let Z=e.get(L);Z.position.setFromMatrixPosition(L.matrixWorld),Z.color.copy(F).multiplyScalar(q),Z.distance=$,Z.coneCos=Math.cos(L.angle),Z.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Z.decay=L.decay,i.spot[_]=Z;let X=L.shadow;if(L.map&&(i.spotLightMap[y]=L.map,y++,X.updateMatrices(L),L.castShadow&&R++),i.spotLightMatrix[_]=X.matrix,L.castShadow){let te=t.get(L);te.shadowIntensity=X.intensity,te.shadowBias=X.bias,te.shadowNormalBias=X.normalBias,te.shadowRadius=X.radius,te.shadowMapSize=X.mapSize,i.spotShadow[_]=te,i.spotShadowMap[_]=B,b++}_++}else if(L.isRectAreaLight){let Z=e.get(L);Z.color.copy(F).multiplyScalar(q),Z.halfWidth.set(L.width*.5,0,0),Z.halfHeight.set(0,L.height*.5,0),i.rectArea[v]=Z,v++}else if(L.isPointLight){let Z=e.get(L);if(Z.color.copy(L.color).multiplyScalar(L.intensity),Z.distance=L.distance,Z.decay=L.decay,L.castShadow){let X=L.shadow,te=t.get(L);te.shadowIntensity=X.intensity,te.shadowBias=X.bias,te.shadowNormalBias=X.normalBias,te.shadowRadius=X.radius,te.shadowMapSize=X.mapSize,te.shadowCameraNear=X.camera.near,te.shadowCameraFar=X.camera.far,i.pointShadow[g]=te,i.pointShadowMap[g]=B,i.pointShadowMatrix[g]=L.shadow.matrix,S++}i.point[g]=Z,g++}else if(L.isHemisphereLight){let Z=e.get(L);Z.skyColor.copy(L.color).multiplyScalar(q),Z.groundColor.copy(L.groundColor).multiplyScalar(q),i.hemi[M]=Z,M++}}v>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2):(i.rectAreaLTC1=ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let A=i.hash;(A.sunLength!==f||A.directionalLength!==m||A.pointLength!==g||A.spotLength!==_||A.rectAreaLength!==v||A.hemiLength!==M||A.numSunShadows!==p||A.numDirectionalShadows!==w||A.numPointShadows!==S||A.numSpotShadows!==b||A.numSpotMaps!==y)&&(i.sun.length=f,i.directional.length=m,i.spot.length=_,i.rectArea.length=v,i.point.length=g,i.hemi.length=M,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=b,i.spotShadowMap.length=b,i.spotLightMatrix.length=b+y-R,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=R,A.sunLength=f,A.directionalLength=m,A.pointLength=g,A.spotLength=_,A.rectAreaLength=v,A.hemiLength=M,A.numSunShadows=p,A.numDirectionalShadows=w,A.numPointShadows=S,A.numSpotShadows=b,A.numSpotMaps=y,i.version=C_++)}function l(c,h){let u=0,d=0,f=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let _=0,v=c.length;_<v;_++){let M=c[_];if(M.isSunLight){let w=i.sun[u];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(g),u++}else if(M.isDirectionalLight){let w=i.directional[d];w.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(g),d++}else if(M.isSpotLight){let w=i.spot[p];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let w=i.rectArea[x];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),a.identity(),s.copy(M.matrixWorld),s.premultiply(g),a.extractRotation(s),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let w=i.point[f];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){let w=i.hemi[m];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function rp(n){let e=new I_(n),t=[],i=[],r=[];function s(u){h.camera=u,t.length=0,i.length=0,r.length=0}function a(u){u.isLightProbeGrid?r.push(u):t.push(u)}function o(u){i.push(u)}function l(){e.setup(t),r.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function L_(n){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new rp(n),e.set(r,[o])):s>=a.length?(o=new rp(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var D_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,k_=`uniform sampler2D shadow_pass;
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
}`,N_=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],U_=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],sp=new gt,Ra=new V,ou=new V;function O_(n,e,t){let i=new Fr,r=new Ke,s=new Ke,a=new pt,o=new Qo,l=new el,c={},h=t.maxTextureSize,u={[Ei]:un,[un]:Ei,[xn]:xn},d=new gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ke},radius:{value:4}},vertexShader:D_,fragmentShader:k_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new On;p.setAttribute("position",new _i(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Dt(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ba;let g=this.type;this.render=function(S,b,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Qd&&(Be("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ba);let R=n.getRenderTarget(),A=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),D=n.state;D.setBlending(Br),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let L=g!==this.type;L&&b.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(q=>q.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,q=S.length;F<q;F++){let $=S[F],B=$.shadow;if(B===void 0){Be("WebGLShadowMap:",$,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);let Z=B.getFrameExtents();r.multiply(Z),s.copy(B.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/Z.x),r.x=s.x*Z.x,B.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/Z.y),r.y=s.y*Z.y,B.mapSize.y=s.y));let X=n.state.buffers.depth.getReversed();if(B.camera._reversedDepth=X,B.map===null||L===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Ts){if($.isPointLight){Be("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new wn(r.x,r.y,{format:hr,type:ti,minFilter:hn,magFilter:hn,generateMipmaps:!1}),B.map.texture.name=$.name+".shadowMap",B.map.depthTexture=new Vi(r.x,r.y,Bn),B.map.depthTexture.name=$.name+".shadowMapDepth",B.map.depthTexture.format=vi,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=_t,B.map.depthTexture.magFilter=_t}else $.isPointLight?(B.map=new Pa(r.x),B.map.depthTexture=new fa(r.x,ei)):(B.map=new wn(r.x,r.y),B.map.depthTexture=new Vi(r.x,r.y,ei)),B.map.depthTexture.name=$.name+".shadowMap",B.map.depthTexture.format=vi,this.type===ba?(B.map.depthTexture.compareFunction=X?jh:Kh,B.map.depthTexture.minFilter=hn,B.map.depthTexture.magFilter=hn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=_t,B.map.depthTexture.magFilter=_t);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==r.x||B.map.height!==r.y)&&B.map.setSize(r.x,r.y);let te=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();$.isPointLight!==!0&&B.updateMatrices($,y);let le=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:y.layers;for(let ge=0;ge<te;ge++){let Le=B.getCamera(ge);if($.isPointLight){let K=B.camera,pe=B.matrix,ye=$.distance||K.far;ye!==K.far&&(K.far=ye,K.updateProjectionMatrix()),Ra.setFromMatrixPosition($.matrixWorld),K.position.copy(Ra),ou.copy(K.position),ou.add(N_[ge]),K.up.copy(U_[ge]),K.lookAt(ou),K.updateMatrixWorld(),pe.makeTranslation(-Ra.x,-Ra.y,-Ra.z),sp.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),B._frustum.setFromProjectionMatrix(sp,K.coordinateSystem,K.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)n.setRenderTarget(B.map,ge),n.clear();else{ge===0&&(n.setRenderTarget(B.map),n.clear());let K=B.getViewport(ge);a.set(s.x*K.x,s.y*K.y,s.x*K.z,s.y*K.w),D.viewport(a)}i=B.getFrustum(ge),M(b,y,Le,$,le,this.type)}B.isPointLightShadow!==!0&&this.type===Ts&&_(B,y),B.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(R,A,P)};function _(S,b){let y=e.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new wn(r.x,r.y,{format:hr,type:ti}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(b,null,y,d,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(b,null,y,f,x,null)}function v(S,b,y,R){let A=null,P=y.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)A=P;else if(A=y.isPointLight===!0?l:o,n.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let D=A.uuid,L=b.uuid,F=c[D];F===void 0&&(F={},c[D]=F);let q=F[L];q===void 0&&(q=A.clone(),F[L]=q,b.addEventListener("dispose",w)),A=q}if(A.visible=b.visible,A.wireframe=b.wireframe,R===Ts?A.side=b.shadowSide!==null?b.shadowSide:b.side:A.side=b.shadowSide!==null?b.shadowSide:u[b.side],A.alphaMap=b.alphaMap,A.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,A.map=b.map,A.clipShadows=b.clipShadows,A.clippingPlanes=b.clippingPlanes,A.clipIntersection=b.clipIntersection,A.displacementMap=b.displacementMap,A.displacementScale=b.displacementScale,A.displacementBias=b.displacementBias,A.wireframeLinewidth=b.wireframeLinewidth,A.linewidth=b.linewidth,y.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let D=n.properties.get(A);D.light=y}return A}function M(S,b,y,R,A,P){if(S.visible===!1)return;if(S.layers.test(A)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&P===Ts)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,S.matrixWorld);let F=e.update(S),q=S.material;if(Array.isArray(q)){let $=F.groups;for(let B=0,Z=$.length;B<Z;B++){let X=$[B],te=q[X.materialIndex];if(te&&te.visible){let le=v(S,te,R,P);S.onBeforeShadow(n,S,b,y,F,le,X),n.renderBufferDirect(y,null,F,le,S,X),S.onAfterShadow(n,S,b,y,F,le,X)}}}else if(q.visible){let $=v(S,q,R,P);S.onBeforeShadow(n,S,b,y,F,$,null),n.renderBufferDirect(y,null,F,$,S,null),S.onAfterShadow(n,S,b,y,F,$,null)}}let L=S.children;for(let F=0,q=L.length;F<q;F++)M(L[F],b,y,R,A,P)}function w(S){S.target.removeEventListener("dispose",w);for(let y in c){let R=c[y],A=S.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function F_(n,e){function t(){let I=!1,J=new pt,ie=null,ae=new pt(0,0,0,0);return{setMask:function(me){ie!==me&&!I&&(n.colorMask(me,me,me,me),ie=me)},setLocked:function(me){I=me},setClear:function(me,be,Ue,re,Xe){Xe===!0&&(me*=re,be*=re,Ue*=re),J.set(me,be,Ue,re),ae.equals(J)===!1&&(n.clearColor(me,be,Ue,re),ae.copy(J))},reset:function(){I=!1,ie=null,ae.set(-1,0,0,0)}}}function i(){let I=!1,J=!1,ie=null,ae=null,me=null;return{setReversed:function(be){if(J!==be){let Ue=e.get("EXT_clip_control");be?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT),J=be;let re=me;me=null,this.setClear(re)}},getReversed:function(){return J},setTest:function(be){be?xe(n.DEPTH_TEST):ze(n.DEPTH_TEST)},setMask:function(be){ie!==be&&!I&&(n.depthMask(be),ie=be)},setFunc:function(be){if(J&&(be=kf[be]),ae!==be){switch(be){case ko:n.depthFunc(n.NEVER);break;case No:n.depthFunc(n.ALWAYS);break;case Uo:n.depthFunc(n.LESS);break;case xs:n.depthFunc(n.LEQUAL);break;case Oo:n.depthFunc(n.EQUAL);break;case Fo:n.depthFunc(n.GEQUAL);break;case Bo:n.depthFunc(n.GREATER);break;case zo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ae=be}},setLocked:function(be){I=be},setClear:function(be){me!==be&&(me=be,J&&(be=1-be),n.clearDepth(be))},reset:function(){I=!1,ie=null,ae=null,me=null,J=!1}}}function r(){let I=!1,J=null,ie=null,ae=null,me=null,be=null,Ue=null,re=null,Xe=null;return{setTest:function(Ce){I||(Ce?xe(n.STENCIL_TEST):ze(n.STENCIL_TEST))},setMask:function(Ce){J!==Ce&&!I&&(n.stencilMask(Ce),J=Ce)},setFunc:function(Ce,_e,qe){(ie!==Ce||ae!==_e||me!==qe)&&(n.stencilFunc(Ce,_e,qe),ie=Ce,ae=_e,me=qe)},setOp:function(Ce,_e,qe){(be!==Ce||Ue!==_e||re!==qe)&&(n.stencilOp(Ce,_e,qe),be=Ce,Ue=_e,re=qe)},setLocked:function(Ce){I=Ce},setClear:function(Ce){Xe!==Ce&&(n.clearStencil(Ce),Xe=Ce)},reset:function(){I=!1,J=null,ie=null,ae=null,me=null,be=null,Ue=null,re=null,Xe=null}}}let s=new t,a=new i,o=new r,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],x=null,m=!1,g=null,_=null,v=null,M=null,w=null,S=null,b=null,y=new st(0,0,0),R=0,A=!1,P=null,D=null,L=null,F=null,q=null,$=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,Z=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(X)[1]),B=Z>=1):X.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),B=Z>=2);let te=null,le={},ge=n.getParameter(n.SCISSOR_BOX),Le=n.getParameter(n.VIEWPORT),K=new pt().fromArray(ge),pe=new pt().fromArray(Le);function ye(I,J,ie,ae){let me=new Uint8Array(4),be=n.createTexture();n.bindTexture(I,be),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ue=0;Ue<ie;Ue++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(J,0,n.RGBA,1,1,ae,0,n.RGBA,n.UNSIGNED_BYTE,me):n.texImage2D(J+Ue,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,me);return be}let Pe={};Pe[n.TEXTURE_2D]=ye(n.TEXTURE_2D,n.TEXTURE_2D,1),Pe[n.TEXTURE_CUBE_MAP]=ye(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pe[n.TEXTURE_2D_ARRAY]=ye(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Pe[n.TEXTURE_3D]=ye(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xe(n.DEPTH_TEST),a.setFunc(xs),St(!1),qn(Ah),xe(n.CULL_FACE),Rt(Br);function xe(I){h[I]!==!0&&(n.enable(I),h[I]=!0)}function ze(I){h[I]!==!1&&(n.disable(I),h[I]=!1)}function At(I,J){return I===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===J&&d[n.READ_FRAMEBUFFER]===J?!1:(n.bindFramebuffer(n.FRAMEBUFFER,J),d[n.DRAW_FRAMEBUFFER]=J,d[n.READ_FRAMEBUFFER]=J,!0):d[I]===J?!1:(n.bindFramebuffer(I,J),d[I]=J,!0)}function De(I){return I===n.FRAMEBUFFER&&(I=n.DRAW_FRAMEBUFFER),d[I]||null}function at(I,J){let ie=p,ae=!1;if(I){ie=f.get(J),ie===void 0&&(ie=[],f.set(J,ie));let me=I.textures;if(ie.length!==me.length||ie[0]!==n.COLOR_ATTACHMENT0){for(let be=0,Ue=me.length;be<Ue;be++)ie[be]=n.COLOR_ATTACHMENT0+be;ie.length=me.length,ae=!0}}else ie[0]!==n.BACK&&(ie[0]=n.BACK,ae=!0);ae&&n.drawBuffers(ie)}function dt(I){return x!==I?(n.useProgram(I),x=I,!0):!1}let Qe={[zr]:n.FUNC_ADD,[tf]:n.FUNC_SUBTRACT,[nf]:n.FUNC_REVERSE_SUBTRACT};Qe[rf]=n.MIN,Qe[sf]=n.MAX;let qt={[af]:n.ZERO,[of]:n.ONE,[lf]:n.SRC_COLOR,[Ih]:n.SRC_ALPHA,[pf]:n.SRC_ALPHA_SATURATE,[df]:n.DST_COLOR,[hf]:n.DST_ALPHA,[cf]:n.ONE_MINUS_SRC_COLOR,[Lh]:n.ONE_MINUS_SRC_ALPHA,[ff]:n.ONE_MINUS_DST_COLOR,[uf]:n.ONE_MINUS_DST_ALPHA,[mf]:n.CONSTANT_COLOR,[gf]:n.ONE_MINUS_CONSTANT_COLOR,[xf]:n.CONSTANT_ALPHA,[bf]:n.ONE_MINUS_CONSTANT_ALPHA};function Rt(I,J,ie,ae,me,be,Ue,re,Xe,Ce){if(I===Br){m===!0&&(ze(n.BLEND),m=!1);return}if(m===!1&&(xe(n.BLEND),m=!0),I!==ef){if(I!==g||Ce!==A){if((_!==zr||w!==zr)&&(n.blendEquation(n.FUNC_ADD),_=zr,w=zr),Ce)switch(I){case As:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Rh:n.blendFunc(n.ONE,n.ONE);break;case Ch:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ph:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Oe("WebGLState: Invalid blending: ",I);break}else switch(I){case As:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Rh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ch:Oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ph:Oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Oe("WebGLState: Invalid blending: ",I);break}v=null,M=null,S=null,b=null,y.set(0,0,0),R=0,g=I,A=Ce}return}me=me||J,be=be||ie,Ue=Ue||ae,(J!==_||me!==w)&&(n.blendEquationSeparate(Qe[J],Qe[me]),_=J,w=me),(ie!==v||ae!==M||be!==S||Ue!==b)&&(n.blendFuncSeparate(qt[ie],qt[ae],qt[be],qt[Ue]),v=ie,M=ae,S=be,b=Ue),(re.equals(y)===!1||Xe!==R)&&(n.blendColor(re.r,re.g,re.b,Xe),y.copy(re),R=Xe),g=I,A=!1}function In(I,J){I.side===xn?ze(n.CULL_FACE):xe(n.CULL_FACE);let ie=I.side===un;J&&(ie=!ie),St(ie),I.blending===As&&I.transparent===!1?Rt(Br):Rt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),s.setMask(I.colorWrite);let ae=I.stencilWrite;o.setTest(ae),ae&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),_n(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?xe(n.SAMPLE_ALPHA_TO_COVERAGE):ze(n.SAMPLE_ALPHA_TO_COVERAGE)}function St(I){P!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),P=I)}function qn(I){I!==Kd?(xe(n.CULL_FACE),I!==D&&(I===Ah?n.cullFace(n.BACK):I===jd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ze(n.CULL_FACE),D=I}function Yt(I){I!==L&&(B&&n.lineWidth(I),L=I)}function _n(I,J,ie){I?(xe(n.POLYGON_OFFSET_FILL),(F!==J||q!==ie)&&(F=J,q=ie,a.getReversed()&&(J=-J,ie=-ie),n.polygonOffset(J,ie))):ze(n.POLYGON_OFFSET_FILL)}function Ln(I){I?xe(n.SCISSOR_TEST):ze(n.SCISSOR_TEST)}function Dn(I){I===void 0&&(I=n.TEXTURE0+$-1),te!==I&&(n.activeTexture(I),te=I)}function N(I,J,ie){ie===void 0&&(te===null?ie=n.TEXTURE0+$-1:ie=te);let ae=le[ie];ae===void 0&&(ae={type:void 0,texture:void 0},le[ie]=ae),(ae.type!==I||ae.texture!==J)&&(te!==ie&&(n.activeTexture(ie),te=ie),n.bindTexture(I,J||Pe[I]),ae.type=I,ae.texture=J)}function kn(){let I=le[te];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function wt(){try{n.compressedTexImage2D(...arguments)}catch(I){Oe("WebGLState:",I)}}function yt(){try{n.compressedTexImage3D(...arguments)}catch(I){Oe("WebGLState:",I)}}function he(){try{n.texSubImage2D(...arguments)}catch(I){Oe("WebGLState:",I)}}function Ut(){try{n.texSubImage3D(...arguments)}catch(I){Oe("WebGLState:",I)}}function Ne(){try{n.compressedTexSubImage2D(...arguments)}catch(I){Oe("WebGLState:",I)}}function Ve(){try{n.compressedTexSubImage3D(...arguments)}catch(I){Oe("WebGLState:",I)}}function C(){try{n.texStorage2D(...arguments)}catch(I){Oe("WebGLState:",I)}}function E(){try{n.texStorage3D(...arguments)}catch(I){Oe("WebGLState:",I)}}function z(){try{n.texImage2D(...arguments)}catch(I){Oe("WebGLState:",I)}}function ne(){try{n.texImage3D(...arguments)}catch(I){Oe("WebGLState:",I)}}function ee(I){return u[I]!==void 0?u[I]:n.getParameter(I)}function oe(I,J){u[I]!==J&&(n.pixelStorei(I,J),u[I]=J)}function ue(I){K.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),K.copy(I))}function j(I){pe.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),pe.copy(I))}function Q(I,J){let ie=c.get(J);ie===void 0&&(ie=new WeakMap,c.set(J,ie));let ae=ie.get(I);ae===void 0&&(ae=n.getUniformBlockIndex(J,I.name),n.uniformBlockBinding(J,ae,ae),ie.set(I,ae))}function ce(I,J,ie){let me=c.get(J).get(I);l[me]!==ie&&(n.bindBufferBase(n.UNIFORM_BUFFER,me,ie),l[me]=ie)}function Ee(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},te=null,le={},d={},l={},f=new WeakMap,p=[],x=null,m=!1,g=null,_=null,v=null,M=null,w=null,S=null,b=null,y=new st(0,0,0),R=0,A=!1,P=null,D=null,L=null,F=null,q=null,K.set(0,0,n.canvas.width,n.canvas.height),pe.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:xe,disable:ze,bindFramebuffer:At,getBoundFramebuffer:De,drawBuffers:at,useProgram:dt,setBlending:Rt,setMaterial:In,setFlipSided:St,setCullFace:qn,setLineWidth:Yt,setPolygonOffset:_n,setScissorTest:Ln,activeTexture:Dn,bindTexture:N,unbindTexture:kn,compressedTexImage2D:wt,compressedTexImage3D:yt,texImage2D:z,texImage3D:ne,pixelStorei:oe,getParameter:ee,updateUBOMapping:Q,uniformBlockBinding:ce,texStorage2D:C,texStorage3D:E,texSubImage2D:he,texSubImage3D:Ut,compressedTexSubImage2D:Ne,compressedTexSubImage3D:Ve,scissor:ue,viewport:j,reset:Ee}}function B_(n,e,t,i,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ke,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(C=>p.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,E){return m?new OffscreenCanvas(C,E):oa("canvas")}function _(C,E,z){let ne=1,ee=Ve(C);if((ee.width>z||ee.height>z)&&(ne=z/Math.max(ee.width,ee.height)),ne<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let oe=Math.floor(ne*ee.width),ue=Math.floor(ne*ee.height);d===void 0&&(d=g(oe,ue));let j=E?g(oe,ue):d;return j.width=oe,j.height=ue,j.getContext("2d").drawImage(C,0,0,oe,ue),Be("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+oe+"x"+ue+")."),j}else return"data"in C&&Be("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),C;return C}function v(C){return C.type===Bn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function M(C){n.generateMipmap(C)}function w(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(C,E,z,ne,ee,oe=!1){if(C!==null){if(n[C]!==void 0)return n[C];Be("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ue;ne&&(ue=e.get("EXT_texture_norm16"),ue||Be("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=E;if(E===n.RED&&(z===n.FLOAT&&(j=n.R32F),z===n.HALF_FLOAT&&(j=n.R16F),z===n.UNSIGNED_BYTE&&(j=n.R8),z===n.UNSIGNED_SHORT&&ue&&(j=ue.R16_EXT),z===n.SHORT&&ue&&(j=ue.R16_SNORM_EXT)),E===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(j=n.R8UI),z===n.UNSIGNED_SHORT&&(j=n.R16UI),z===n.UNSIGNED_INT&&(j=n.R32UI),z===n.BYTE&&(j=n.R8I),z===n.SHORT&&(j=n.R16I),z===n.INT&&(j=n.R32I)),E===n.RG&&(z===n.FLOAT&&(j=n.RG32F),z===n.HALF_FLOAT&&(j=n.RG16F),z===n.UNSIGNED_BYTE&&(j=n.RG8),z===n.UNSIGNED_SHORT&&ue&&(j=ue.RG16_EXT),z===n.SHORT&&ue&&(j=ue.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(j=n.RG8UI),z===n.UNSIGNED_SHORT&&(j=n.RG16UI),z===n.UNSIGNED_INT&&(j=n.RG32UI),z===n.BYTE&&(j=n.RG8I),z===n.SHORT&&(j=n.RG16I),z===n.INT&&(j=n.RG32I)),E===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(j=n.RGB8UI),z===n.UNSIGNED_SHORT&&(j=n.RGB16UI),z===n.UNSIGNED_INT&&(j=n.RGB32UI),z===n.BYTE&&(j=n.RGB8I),z===n.SHORT&&(j=n.RGB16I),z===n.INT&&(j=n.RGB32I)),E===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),z===n.UNSIGNED_INT&&(j=n.RGBA32UI),z===n.BYTE&&(j=n.RGBA8I),z===n.SHORT&&(j=n.RGBA16I),z===n.INT&&(j=n.RGBA32I)),E===n.RGB&&(z===n.UNSIGNED_SHORT&&ue&&(j=ue.RGB16_EXT),z===n.SHORT&&ue&&(j=ue.RGB16_SNORM_EXT),z===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),E===n.RGBA){let Q=oe?sa:Ze.getTransfer(ee);z===n.FLOAT&&(j=n.RGBA32F),z===n.HALF_FLOAT&&(j=n.RGBA16F),z===n.UNSIGNED_BYTE&&(j=Q===ht?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT&&ue&&(j=ue.RGBA16_EXT),z===n.SHORT&&ue&&(j=ue.RGBA16_SNORM_EXT),z===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function b(C,E){let z;return C?E===null||E===ei||E===Vr?z=n.DEPTH24_STENCIL8:E===Bn?z=n.DEPTH32F_STENCIL8:E===Rs&&(z=n.DEPTH24_STENCIL8,Be("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ei||E===Vr?z=n.DEPTH_COMPONENT24:E===Bn?z=n.DEPTH_COMPONENT32F:E===Rs&&(z=n.DEPTH_COMPONENT16),z}function y(C,E){return v(C)===!0||C.isFramebufferTexture&&C.minFilter!==_t&&C.minFilter!==hn?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function R(C){let E=new WeakRef(C);i.get(C).__ref=E,p.add(E),x.register(C,E,E)}function A(C){let E=i.get(C).__ref;E!==void 0&&(p.delete(E),x.unregister(E))}function P(C){L(C.target)}function D(C){F(C.target)}function L(C){C.removeEventListener("dispose",P),A(C),$(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function F(C){C.removeEventListener("dispose",D),A(C),Z(C)}function q(){for(let C of p){let E=C.deref();E!==void 0&&(E.isRenderTarget===!0?F(E):L(E))}p.clear(),u.clear()}function $(C){let E=i.get(C);if(E.__webglInit===void 0)return;let z=C.source,ne=f.get(z);if(ne){let ee=ne[E.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&B(C),Object.keys(ne).length===0&&f.delete(z)}i.remove(C)}function B(C){let E=i.get(C);n.deleteTexture(E.__webglTexture);let z=C.source,ne=f.get(z);delete ne[E.__cacheKey],a.memory.textures--}function Z(C){let E=i.get(C);E.__depthDisposeCallback&&E.__depthDisposeCallback();let z=C.depthTexture;if(z&&z.renderTarget===C&&L(z),C.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(E.__webglFramebuffer[ee]))for(let oe=0;oe<E.__webglFramebuffer[ee].length;oe++)n.deleteFramebuffer(E.__webglFramebuffer[ee][oe]);else n.deleteFramebuffer(E.__webglFramebuffer[ee]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[ee])}else{if(Array.isArray(E.__webglFramebuffer))for(let ee=0;ee<E.__webglFramebuffer.length;ee++)n.deleteFramebuffer(E.__webglFramebuffer[ee]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ee=0;ee<E.__webglColorRenderbuffer.length;ee++)E.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[ee]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let ne=C.textures;for(let ee=0,oe=ne.length;ee<oe;ee++){let ue=i.get(ne[ee]);ue.__webglTexture&&(n.deleteTexture(ue.__webglTexture),a.memory.textures--),i.remove(ne[ee])}i.remove(C)}let X=0;function te(){X=0}function le(){return X}function ge(C){X=C}function Le(){let C=X;return C>=r.maxTextures&&Be("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+r.maxTextures),X+=1,C}function K(C){let E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.mipmapsAutoUpdate),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function pe(C,E){let z=i.get(C);if(C.isVideoTexture&&Ut(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&z.__version!==C.version){let ne=C.image;if(ne===null)Be("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)Be("WebGLRenderer: Texture marked for update but image is incomplete");else{Rt(z,C,E);return}}else C.isExternalTexture&&(z.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+E)}function ye(C,E){let z=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){Rt(z,C,E);return}else C.isExternalTexture&&(z.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+E)}function Pe(C,E){let z=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){Rt(z,C,E);return}t.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+E)}function xe(C,E){let z=i.get(C);if(C.version>0&&z.__version!==C.version){In(z,C,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+E)}let ze={[Go]:n.REPEAT,[xi]:n.CLAMP_TO_EDGE,[Vo]:n.MIRRORED_REPEAT},At={[_t]:n.NEAREST,[dl]:n.NEAREST_MIPMAP_NEAREST,[Vh]:n.NEAREST_MIPMAP_LINEAR,[hn]:n.LINEAR,[Mf]:n.LINEAR_MIPMAP_NEAREST,[Gr]:n.LINEAR_MIPMAP_LINEAR},De={[Ef]:n.NEVER,[Qh]:n.ALWAYS,[Tf]:n.LESS,[Kh]:n.LEQUAL,[Af]:n.EQUAL,[jh]:n.GEQUAL,[Rf]:n.GREATER,[Cf]:n.NOTEQUAL};function at(C,E){let z=E.magFilter,ne=E.minFilter;if(E.type===Bn&&E.format!==vi&&E.format!==Ti&&e.has("OES_texture_float_linear")===!1&&((z!==_t||ne!==_t&&ne!==dl)&&bi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=_t,ne=ne!==_t&&ne!==hn&&E.mipmaps.length>0?dl:_t),n.texParameteri(C,n.TEXTURE_WRAP_S,ze[E.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,ze[E.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,ze[E.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,At[z]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,At[ne]),E.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,De[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===_t||E.minFilter!==Vh&&E.minFilter!==Gr||E.type===Bn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function dt(C,E){let z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",P),R(E));let ne=E.source,ee=f.get(ne);ee===void 0&&(ee={},f.set(ne,ee));let oe=K(E);if(oe!==C.__cacheKey){ee[oe]===void 0&&(ee[oe]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,z=!0),ee[oe].usedTimes++;let ue=ee[C.__cacheKey];ue!==void 0&&(ee[C.__cacheKey].usedTimes--,ue.usedTimes===0&&B(E)),C.__cacheKey=oe,C.__webglTexture=ee[oe].texture}return z}function Qe(C,E,z){return Math.floor(Math.floor(C/z)/E)}function qt(C,E,z,ne){let oe=C.updateRanges;if(oe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,z,ne,E.data);else{oe.sort((Ee,I)=>Ee.start-I.start);let ue=0;for(let Ee=1;Ee<oe.length;Ee++){let I=oe[ue],J=oe[Ee],ie=I.start+I.count,ae=Qe(J.start,E.width,4),me=Qe(I.start,E.width,4);J.start<=ie+1&&ae===me&&Qe(J.start+J.count-1,E.width,4)===ae?I.count=Math.max(I.count,J.start+J.count-I.start):(++ue,oe[ue]=J)}oe.length=ue+1;let j=t.getParameter(n.UNPACK_ROW_LENGTH),Q=t.getParameter(n.UNPACK_SKIP_PIXELS),ce=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let Ee=0,I=oe.length;Ee<I;Ee++){let J=oe[Ee],ie=Math.floor(J.start/4),ae=Math.ceil(J.count/4),me=ie%E.width,be=Math.floor(ie/E.width),Ue=ae,re=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,me),t.pixelStorei(n.UNPACK_SKIP_ROWS,be),t.texSubImage2D(n.TEXTURE_2D,0,me,be,Ue,re,z,ne,E.data)}C.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,j),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(n.UNPACK_SKIP_ROWS,ce)}}function Rt(C,E,z){let ne=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ne=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ne=n.TEXTURE_3D);let ee=dt(C,E),oe=E.source;t.bindTexture(ne,C.__webglTexture,n.TEXTURE0+z);let ue=i.get(oe);if(oe.version!==ue.__version||ee===!0){if(t.activeTexture(n.TEXTURE0+z),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let re=Ze.getPrimaries(Ze.workingColorSpace),Xe=E.colorSpace===Wi?null:Ze.getPrimaries(E.colorSpace),Ce=E.colorSpace===Wi||re===Xe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce)}t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let Q=_(E.image,!1,r.maxTextureSize);Q=Ne(E,Q);let ce=s.convert(E.format,E.colorSpace),Ee=s.convert(E.type),I=S(E.internalFormat,ce,Ee,E.normalized,E.colorSpace,E.isVideoTexture);at(ne,E);let J,ie=E.mipmaps,ae=E.isVideoTexture!==!0,me=ue.__version===void 0||ee===!0,be=oe.dataReady,Ue=y(E,Q);if(E.isDepthTexture)I=b(E.format===Ti,E.type),me&&(ae?t.texStorage2D(n.TEXTURE_2D,1,I,Q.width,Q.height):t.texImage2D(n.TEXTURE_2D,0,I,Q.width,Q.height,0,ce,Ee,null));else if(E.isDataTexture)if(ie.length>0){ae&&me&&t.texStorage2D(n.TEXTURE_2D,Ue,I,ie[0].width,ie[0].height);for(let re=0,Xe=ie.length;re<Xe;re++)J=ie[re],ae?be&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,J.width,J.height,ce,Ee,J.data):t.texImage2D(n.TEXTURE_2D,re,I,J.width,J.height,0,ce,Ee,J.data);E.generateMipmaps=!1}else ae?(me&&t.texStorage2D(n.TEXTURE_2D,Ue,I,Q.width,Q.height),be&&qt(E,Q,ce,Ee)):t.texImage2D(n.TEXTURE_2D,0,I,Q.width,Q.height,0,ce,Ee,Q.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ae&&me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ue,I,ie[0].width,ie[0].height,Q.depth);for(let re=0,Xe=ie.length;re<Xe;re++)if(J=ie[re],E.format!==En)if(ce!==null)if(ae){if(be)if(E.layerUpdates.size>0){let Ce=su(J.width,J.height,E.format,E.type);for(let _e of E.layerUpdates){let qe=J.data.subarray(_e*Ce/J.data.BYTES_PER_ELEMENT,(_e+1)*Ce/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,_e,J.width,J.height,1,ce,qe)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,J.width,J.height,Q.depth,ce,J.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,re,I,J.width,J.height,Q.depth,0,J.data,0,0);else Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?be&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,J.width,J.height,Q.depth,ce,Ee,J.data):t.texImage3D(n.TEXTURE_2D_ARRAY,re,I,J.width,J.height,Q.depth,0,ce,Ee,J.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ae&&me&&t.texStorage2D(n.TEXTURE_2D,Ue,I,ie[0].width,ie[0].height);for(let re=0,Xe=ie.length;re<Xe;re++)J=ie[re],E.format!==En?ce!==null?ae?be&&t.compressedTexSubImage2D(n.TEXTURE_2D,re,0,0,J.width,J.height,ce,J.data):t.compressedTexImage2D(n.TEXTURE_2D,re,I,J.width,J.height,0,J.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?be&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,J.width,J.height,ce,Ee,J.data):t.texImage2D(n.TEXTURE_2D,re,I,J.width,J.height,0,ce,Ee,J.data)}else if(E.isDataArrayTexture)if(ae){if(me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ue,I,Q.width,Q.height,Q.depth),be)if(E.layerUpdates.size>0){let re=su(Q.width,Q.height,E.format,E.type);for(let Xe of E.layerUpdates){let Ce=Q.data.subarray(Xe*re/Q.data.BYTES_PER_ELEMENT,(Xe+1)*re/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Xe,Q.width,Q.height,1,ce,Ee,Ce)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ce,Ee,Q.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,I,Q.width,Q.height,Q.depth,0,ce,Ee,Q.data);else if(E.isData3DTexture)ae?(me&&t.texStorage3D(n.TEXTURE_3D,Ue,I,Q.width,Q.height,Q.depth),be&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ce,Ee,Q.data)):t.texImage3D(n.TEXTURE_3D,0,I,Q.width,Q.height,Q.depth,0,ce,Ee,Q.data);else if(E.isFramebufferTexture){if(me)if(ae)t.texStorage2D(n.TEXTURE_2D,Ue,I,Q.width,Q.height);else{let re=Q.width,Xe=Q.height;for(let Ce=0;Ce<Ue;Ce++)t.texImage2D(n.TEXTURE_2D,Ce,I,re,Xe,0,ce,Ee,null),re>>=1,Xe>>=1}}else if(E.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let re=n.canvas;if(re.getAttribute("content")!=="drawable"&&re.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==re){re.appendChild(Q),u.add(E),re.onpaint=qe=>{let It=qe.changedElements;for(let Yn of u)It.includes(Yn.image)&&(Yn.needsUpdate=!0)},re.requestPaint();return}let Xe;try{Xe=re.getElementImageDefaultSize(Q)}catch(qe){if(qe.name!=="InvalidStateError")throw qe;re.requestPaint();return}let Ce=Math.ceil(Xe.width),_e=Math.ceil(Xe.height);if(Ce===0||_e===0)return;(me||C.__width!==Ce||C.__height!==_e)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ce,_e,0,n.RGBA,n.UNSIGNED_BYTE,null),C.__width=Ce,C.__height=_e),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Q,{width:Ce,height:_e}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ie.length>0){if(ae&&me){let re=Ve(ie[0]);t.texStorage2D(n.TEXTURE_2D,Ue,I,re.width,re.height)}for(let re=0,Xe=ie.length;re<Xe;re++)J=ie[re],ae?be&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,ce,Ee,J):t.texImage2D(n.TEXTURE_2D,re,I,ce,Ee,J);E.generateMipmaps=!1}else if(ae){if(me){let re=Ve(Q);t.texStorage2D(n.TEXTURE_2D,Ue,I,re.width,re.height)}be&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ce,Ee,Q)}else t.texImage2D(n.TEXTURE_2D,0,I,ce,Ee,Q);v(E)&&E.mipmapsAutoUpdate===!0&&M(ne),ue.__version=oe.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function In(C,E,z){if(E.image.length!==6)return;let ne=dt(C,E),ee=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+z);let oe=i.get(ee);if(ee.version!==oe.__version||ne===!0){t.activeTexture(n.TEXTURE0+z);let ue=Ze.getPrimaries(Ze.workingColorSpace),j=E.colorSpace===Wi?null:Ze.getPrimaries(E.colorSpace),Q=E.colorSpace===Wi||ue===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let ce=E.isCompressedTexture||E.image[0].isCompressedTexture,Ee=E.image[0]&&E.image[0].isDataTexture,I=[];for(let _e=0;_e<6;_e++)!ce&&!Ee?I[_e]=_(E.image[_e],!0,r.maxCubemapSize):I[_e]=Ee?E.image[_e].image:E.image[_e],I[_e]=Ne(E,I[_e]);let J=I[0],ie=s.convert(E.format,E.colorSpace),ae=s.convert(E.type),me=S(E.internalFormat,ie,ae,E.normalized,E.colorSpace),be=E.isVideoTexture!==!0,Ue=oe.__version===void 0||ne===!0,re=ee.dataReady,Xe=y(E,J);at(n.TEXTURE_CUBE_MAP,E);let Ce;if(E.isDepthTexture){if(me=b(E.format===Ti,E.type),Ue)if(be)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,me,J.width,J.height);else for(let _e=0;_e<6;_e++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,me,J.width,J.height,0,ie,ae,null)}else if(ce){be&&Ue&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Xe,me,J.width,J.height);for(let _e=0;_e<6;_e++){Ce=I[_e].mipmaps;for(let qe=0;qe<Ce.length;qe++){let It=Ce[qe];E.format!==En?ie!==null?be?re&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,qe,0,0,It.width,It.height,ie,It.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,qe,me,It.width,It.height,0,It.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):be?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,qe,0,0,It.width,It.height,ie,ae,It.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,qe,me,It.width,It.height,0,ie,ae,It.data)}}}else{if(Ce=E.mipmaps,be&&Ue){Ce.length>0&&Xe++;let _e=Ve(I[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Xe,me,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(Ee){be?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,I[_e].width,I[_e].height,ie,ae,I[_e].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,me,I[_e].width,I[_e].height,0,ie,ae,I[_e].data);for(let qe=0;qe<Ce.length;qe++){let Yn=Ce[qe].image[_e].image;be?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,qe+1,0,0,Yn.width,Yn.height,ie,ae,Yn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,qe+1,me,Yn.width,Yn.height,0,ie,ae,Yn.data)}}else{be?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,ie,ae,I[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,me,ie,ae,I[_e]);for(let qe=0;qe<Ce.length;qe++){let It=Ce[qe];be?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,qe+1,0,0,ie,ae,It.image[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,qe+1,me,ie,ae,It.image[_e])}}}v(E)&&E.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),oe.__version=ee.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function St(C,E,z,ne,ee,oe){let ue=s.convert(z.format,z.colorSpace),j=s.convert(z.type),Q=S(z.internalFormat,ue,j,z.normalized,z.colorSpace),ce=i.get(E),Ee=i.get(z);if(Ee.__renderTarget=E,!ce.__hasExternalTextures){let I=Math.max(1,E.width>>oe),J=Math.max(1,E.height>>oe);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,oe,Q,I,J,E.depth,0,ue,j,null):t.texImage2D(ee,oe,Q,I,J,0,ue,j,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),he(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ne,ee,Ee.__webglTexture,0,yt(E)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ne,ee,Ee.__webglTexture,oe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function qn(C,E,z){if(n.bindRenderbuffer(n.RENDERBUFFER,C),E.depthBuffer){let ne=E.depthTexture,ee=ne&&ne.isDepthTexture?ne.type:null,oe=b(E.stencilBuffer,ee),ue=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;he(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,yt(E),oe,E.width,E.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,yt(E),oe,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,oe,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,C)}else{let ne=E.textures;for(let ee=0;ee<ne.length;ee++){let oe=ne[ee],ue=s.convert(oe.format,oe.colorSpace),j=s.convert(oe.type),Q=S(oe.internalFormat,ue,j,oe.normalized,oe.colorSpace);he(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,yt(E),Q,E.width,E.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,yt(E),Q,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Q,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Yt(C,E,z){let ne=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=i.get(E.depthTexture);ee.__renderTarget=E;let oe=ne?E.depthTexture.image[0]:E.depthTexture.image;(!ee.__webglTexture||oe.width!==E.width||oe.height!==E.height)&&(oe.width=E.width,oe.height=E.height,E.depthTexture.needsUpdate=!0),ne?xe(E.depthTexture,0):pe(E.depthTexture,0);let ue=ee.__webglTexture,j=yt(E),Q=ne?n.TEXTURE_CUBE_MAP_POSITIVE_X+z:n.TEXTURE_2D,ce=E.depthTexture.format===Ti?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===vi)he(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,Q,ue,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,ce,Q,ue,0);else if(E.depthTexture.format===Ti)he(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,Q,ue,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,ce,Q,ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function _n(C){let E=i.get(C),z=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){let ne=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ne){let ee=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ne.removeEventListener("dispose",ee)};ne.addEventListener("dispose",ee),E.__depthDisposeCallback=ee}E.__boundDepthTexture=ne}if(C.depthTexture&&!E.__autoAllocateDepthBuffer)if(z)for(let ne=0;ne<6;ne++)Yt(E.__webglFramebuffer[ne],C,ne);else C.texture.mipmaps.length>0?Yt(E.__webglFramebuffer[0],C,0):Yt(E.__webglFramebuffer,C,0);else if(z){E.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[ne]),E.__webglDepthbuffer[ne]===void 0)E.__webglDepthbuffer[ne]=n.createRenderbuffer(),qn(E.__webglDepthbuffer[ne],C,!1);else{let ee=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=E.__webglDepthbuffer[ne];n.bindRenderbuffer(n.RENDERBUFFER,oe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,oe)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),qn(E.__webglDepthbuffer,C,!1);else{let ee=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,oe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,oe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ln(C,E,z){let ne=i.get(C);E!==void 0&&St(ne.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&_n(C)}function Dn(C){let E=C.texture,z=i.get(C),ne=i.get(E);C.addEventListener("dispose",D),R(C);let ee=C.textures,oe=C.isWebGLCubeRenderTarget===!0,ue=ee.length>1;if(ue||(ne.__webglTexture===void 0&&(ne.__webglTexture=n.createTexture()),ne.__version=E.version,a.memory.textures++),oe){z.__webglFramebuffer=[];for(let j=0;j<6;j++)if(E.mipmaps.length>0){z.__webglFramebuffer[j]=[];for(let Q=0;Q<E.mipmaps.length;Q++)z.__webglFramebuffer[j][Q]=n.createFramebuffer()}else z.__webglFramebuffer[j]=n.createFramebuffer()}else{if(E.mipmaps.length>0){z.__webglFramebuffer=[];for(let j=0;j<E.mipmaps.length;j++)z.__webglFramebuffer[j]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(ue)for(let j=0,Q=ee.length;j<Q;j++){let ce=i.get(ee[j]);ce.__webglTexture===void 0&&(ce.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&he(C)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let j=0;j<ee.length;j++){let Q=ee[j];z.__webglColorRenderbuffer[j]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[j]);let ce=s.convert(Q.format,Q.colorSpace),Ee=s.convert(Q.type),I=S(Q.internalFormat,ce,Ee,Q.normalized,Q.colorSpace,C.isXRRenderTarget===!0),J=yt(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,J,I,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,z.__webglColorRenderbuffer[j])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),qn(z.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(oe){t.bindTexture(n.TEXTURE_CUBE_MAP,ne.__webglTexture),at(n.TEXTURE_CUBE_MAP,E);for(let j=0;j<6;j++)if(E.mipmaps.length>0)for(let Q=0;Q<E.mipmaps.length;Q++)St(z.__webglFramebuffer[j][Q],C,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q);else St(z.__webglFramebuffer[j],C,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);v(E)?M(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(ue){for(let j=0,Q=ee.length;j<Q;j++){let ce=ee[j],Ee=i.get(ce),I=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(I=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(I,Ee.__webglTexture),at(I,ce),St(z.__webglFramebuffer,C,ce,n.COLOR_ATTACHMENT0+j,I,0),v(ce)&&M(I)}t.unbindTexture()}else{let j=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(j=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(j,ne.__webglTexture),at(j,E),E.mipmaps.length>0)for(let Q=0;Q<E.mipmaps.length;Q++)St(z.__webglFramebuffer[Q],C,E,n.COLOR_ATTACHMENT0,j,Q);else St(z.__webglFramebuffer,C,E,n.COLOR_ATTACHMENT0,j,0);v(E)?M(j):E.mipmaps.length>0&&n.texParameteri(j,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&_n(C)}function N(C){let E=C.textures;for(let z=0,ne=E.length;z<ne;z++){let ee=E[z];if(v(ee)&&ee.mipmapsAutoUpdate===!0){let oe=w(C),ue=i.get(ee).__webglTexture;t.bindTexture(oe,ue),M(oe),t.unbindTexture()}}}let kn=[];function wt(C){if(C.samples>0){if(he(C)===!1){let E=C.textures,z=C.width,ne=C.height,ee=n.COLOR_BUFFER_BIT,oe=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=i.get(C),j=E.length>1;if(j)for(let ce=0;ce<E.length;ce++)t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let ce=0;ce<E.length;ce++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),j){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ue.__webglColorRenderbuffer[ce]);let Ee=i.get(E[ce]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ee,0)}n.blitFramebuffer(0,0,z,ne,0,0,z,ne,ee,n.NEAREST),l===!0&&(kn.length=0,kn.push(n.COLOR_ATTACHMENT0+ce),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&kn.push(oe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,kn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),j)for(let ce=0;ce<E.length;ce++){t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,ue.__webglColorRenderbuffer[ce]);let Ee=i.get(E[ce]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.TEXTURE_2D,Ee,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let E=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function yt(C){return Math.min(r.maxSamples,C.samples)}function he(C){let E=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ut(C){let E=a.render.frame;h.get(C)!==E&&(h.set(C,E),C.update())}function Ne(C,E){let z=C.colorSpace,ne=C.format,ee=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||z!==Ur&&z!==Wi&&(Ze.getTransfer(z)===ht?(ne!==En||ee!==dn)&&Be("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Oe("WebGLTextures: Unsupported texture color space:",z)),E}function Ve(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Le,this.resetTextureUnits=te,this.getTextureUnits=le,this.setTextureUnits=ge,this.setTexture2D=pe,this.setTexture2DArray=ye,this.setTexture3D=Pe,this.setTextureCube=xe,this.rebindTextures=Ln,this.setupRenderTarget=Dn,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=wt,this.setupDepthRenderbuffer=_n,this.setupFrameBufferTexture=St,this.useMultisampledRTT=he,this.dispose=q}function z_(n,e){function t(i,r=Wi){let s,a=Ze.getTransfer(r);if(i===dn)return n.UNSIGNED_BYTE;if(i===pl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ml)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Xh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===qh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Hh)return n.BYTE;if(i===Wh)return n.SHORT;if(i===Rs)return n.UNSIGNED_SHORT;if(i===fl)return n.INT;if(i===ei)return n.UNSIGNED_INT;if(i===Bn)return n.FLOAT;if(i===ti)return n.HALF_FLOAT;if(i===Yh)return n.ALPHA;if(i===$h)return n.RGB;if(i===En)return n.RGBA;if(i===vi)return n.DEPTH_COMPONENT;if(i===Ti)return n.DEPTH_STENCIL;if(i===Zh)return n.RED;if(i===gl)return n.RED_INTEGER;if(i===hr)return n.RG;if(i===xl)return n.RG_INTEGER;if(i===bl)return n.RGBA_INTEGER;if(i===Ma||i===Sa||i===wa||i===ya)if(a===ht)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ma)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Sa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===wa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ya)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ma)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Sa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===wa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ya)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===_l||i===vl||i===Ml||i===Sl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===_l)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===vl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ml)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Sl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===wl||i===yl||i===El||i===Tl||i===Al||i===Ea||i===Rl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===wl||i===yl)return a===ht?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===El)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Tl)return s.COMPRESSED_R11_EAC;if(i===Al)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Ea)return s.COMPRESSED_RG11_EAC;if(i===Rl)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Cl||i===Pl||i===Il||i===Ll||i===Dl||i===kl||i===Nl||i===Ul||i===Ol||i===Fl||i===Bl||i===zl||i===Gl||i===Vl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Cl)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Pl)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Il)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ll)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Dl)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===kl)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Nl)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ul)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ol)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Fl)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Bl)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===zl)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Gl)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Vl)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Hl||i===Wl||i===Xl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Hl)return a===ht?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Wl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Xl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ql||i===Yl||i===Ta||i===$l)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===ql)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Yl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ta)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===$l)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Vr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var G_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,V_=`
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

}`,mu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new pa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new gn({vertexShader:G_,fragmentShader:V_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Dt(new ma(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gu=class extends Mi{constructor(e,t){super();let i=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new mu,g={},_=t.getContextAttributes(),v=null,M=null,w=[],S=[],b=new Ke,y=null,R=null,A=new ln;A.viewport=new pt;let P=new ln;P.viewport=new pt;let D=[A,P],L=new ul,F=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let pe=w[K];return pe===void 0&&(pe=new vs,w[K]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(K){let pe=w[K];return pe===void 0&&(pe=new vs,w[K]=pe),pe.getGripSpace()},this.getHand=function(K){let pe=w[K];return pe===void 0&&(pe=new vs,w[K]=pe),pe.getHandSpace()};function $(K){let pe=S.indexOf(K.inputSource);if(pe===-1)return;let ye=w[pe];ye!==void 0&&(ye.update(K.inputSource,K.frame,c||a),ye.dispatchEvent({type:K.type,data:K.inputSource}))}function B(){r.removeEventListener("select",$),r.removeEventListener("selectstart",$),r.removeEventListener("selectend",$),r.removeEventListener("squeeze",$),r.removeEventListener("squeezestart",$),r.removeEventListener("squeezeend",$),r.removeEventListener("end",B),r.removeEventListener("inputsourceschange",Z);for(let K=0;K<w.length;K++){let pe=S[K];pe!==null&&(S[K]=null,w[K].disconnect(pe))}F=null,q=null,m.reset();for(let K in g)delete g[K];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,M=null,Le.stop(),i.isPresenting=!1,e.setPixelRatio(y),e.setSize(b.width,b.height,!1),R!==null){let K=R.camera;K.fov=R.fov,K.zoom=R.zoom,K.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,i.isPresenting===!0&&Be("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&Be("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(v=e.getRenderTarget(),r.addEventListener("select",$),r.addEventListener("selectstart",$),r.addEventListener("selectend",$),r.addEventListener("squeeze",$),r.addEventListener("squeezestart",$),r.addEventListener("squeezeend",$),r.addEventListener("end",B),r.addEventListener("inputsourceschange",Z),_.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(b),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,Pe=null,xe=null;_.depth&&(xe=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=_.stencil?Ti:vi,Pe=_.stencil?Vr:ei);let ze={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(ze),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new wn(d.textureWidth,d.textureHeight,{format:En,type:dn,depthTexture:new Vi(d.textureWidth,d.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ye={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,ye),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new wn(f.framebufferWidth,f.framebufferHeight,{format:En,type:dn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Le.setContext(r),Le.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z(K){for(let pe=0;pe<K.removed.length;pe++){let ye=K.removed[pe],Pe=S.indexOf(ye);Pe>=0&&(S[Pe]=null,w[Pe].disconnect(ye))}for(let pe=0;pe<K.added.length;pe++){let ye=K.added[pe],Pe=S.indexOf(ye);if(Pe===-1){for(let ze=0;ze<w.length;ze++)if(ze>=S.length){S.push(ye),Pe=ze;break}else if(S[ze]===null){S[ze]=ye,Pe=ze;break}if(Pe===-1)break}let xe=w[Pe];xe&&xe.connect(ye)}}function X(K,pe){pe===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(pe.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let pe=K.near,ye=K.far;m.texture!==null&&(m.depthNear>0&&(pe=m.depthNear),m.depthFar>0&&(ye=m.depthFar)),L.near=P.near=A.near=pe,L.far=P.far=A.far=ye,(F!==L.near||q!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),F=L.near,q=L.far),L.layers.mask=K.layers.mask|6,A.layers.mask=L.layers.mask&-5,P.layers.mask=L.layers.mask&-3;let Pe=K.parent,xe=L.cameras;X(L,Pe);for(let ze=0;ze<xe.length;ze++)X(xe[ze],Pe);L.projectionMatrix.copy(A.projectionMatrix),L.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&K.isPerspectiveCamera&&(R={camera:K,fov:K.fov,zoom:K.zoom}),te(K,L,Pe)};function te(K,pe,ye){ye===null?K.matrix.copy(pe.matrixWorld):(K.matrix.copy(ye.matrixWorld),K.matrix.invert(),K.matrix.multiply(pe.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(pe.projectionMatrix),K.projectionMatrixInverse.copy(pe.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Wo*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(K){return g[K]};let le=null;function ge(K,pe){if(h=pe.getViewerPose(c||a),p=pe,h!==null){let ye=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let Pe=!1;ye.length!==L.cameras.length&&(L.cameras.length=0,Pe=!0);for(let De=0;De<ye.length;De++){let at=ye[De],dt=null;if(f!==null)dt=f.getViewport(at);else{let qt=u.getViewSubImage(d,at);dt=qt.viewport,De===0&&(e.setRenderTargetTextures(M,qt.colorTexture,qt.depthStencilTexture),e.setRenderTarget(M))}let Qe=D[De];Qe===void 0&&(Qe=new ln,Qe.layers.enable(De),Qe.viewport=new pt,D[De]=Qe),Qe.matrix.fromArray(at.transform.matrix),Qe.matrix.decompose(Qe.position,Qe.quaternion,Qe.scale),Qe.projectionMatrix.fromArray(at.projectionMatrix),Qe.projectionMatrixInverse.copy(Qe.projectionMatrix).invert(),Qe.viewport.set(dt.x,dt.y,dt.width,dt.height),De===0&&(L.matrix.copy(Qe.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Pe===!0&&L.cameras.push(Qe)}let xe=r.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let De=u.getDepthInformation(ye[0]);De&&De.isValid&&De.texture&&m.init(De,r.renderState)}if(xe&&xe.includes("camera-access")&&x){e.state.unbindTexture(),u=i.getBinding();for(let De=0;De<ye.length;De++){let at=ye[De].camera;if(at){let dt=g[at];dt||(dt=new pa,g[at]=dt);let Qe=u.getCameraImage(at);dt.sourceTexture=Qe}}}}for(let ye=0;ye<w.length;ye++){let Pe=S[ye],xe=w[ye];Pe!==null&&xe!==void 0&&xe.update(Pe,pe,c||a)}le&&le(K,pe),pe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pe}),p=null}let Le=new ap;Le.setAnimationLoop(ge),this.setAnimationLoop=function(K){le=K},this.dispose=function(){}}},H_=new gt,gp=new Ge;gp.set(-1,0,0,0,1,0,0,0,1);function W_(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,nu(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function r(m,g,_,v,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(m,g):g.isMeshLambertMaterial?(s(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(m,g),u(m,g)):g.isMeshPhongMaterial?(s(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,M)):g.isMeshMatcapMaterial?(s(m,g),p(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),x(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,_,v):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===un&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===un&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=e.get(g),v=_.envMap,M=_.envMapRotation;v&&(m.envMap.value=v,m.envMapRotation.value.setFromMatrix4(H_.makeRotationFromEuler(M)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(gp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,v){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=v*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===un&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let _=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function X_(n,e,t,i){let r={},s={};function a(_,v){let M=v.program;i.uniformBlockBinding(_,M,r[_.id])}function o(_,v){let M=r[_.id];M===void 0&&(p(_),M=l(_),r[_.id]=M,_.addEventListener("dispose",m));let w=v.program;i.updateUBOMapping(_,w);let S=e.render.frame;s[_.id]!==S&&(c(_),s[_.id]=S)}function l(_){let v=n.createBuffer(),M=_.__size,w=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,M,w),n.bindBuffer(n.UNIFORM_BUFFER,null),v}function c(_){let v=r[_.id],M=_.uniforms,w=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let S=0,b=M.length;S<b;S++){let y=M[S];if(Array.isArray(y))for(let R=0,A=y.length;R<A;R++)h(y[R],S,R,w);else h(y,S,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,v,M,w){if(d(_,v,M,w)===!0){let S=_.__offset,b=_.value;if(Array.isArray(b)){let y=0;for(let R=0;R<b.length;R++){let A=b[R],P=x(A,!0);u(A,_.__data,y),y+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else u(b,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,_.__data)}}function u(_,v,M){typeof _=="number"||typeof _=="boolean"?v[M]=_:_.isMatrix3?(v[M]=_.elements[0],v[M+1]=_.elements[1],v[M+2]=_.elements[2],v[M+3]=0,v[M+4]=_.elements[3],v[M+5]=_.elements[4],v[M+6]=_.elements[5],v[M+7]=0,v[M+8]=_.elements[6],v[M+9]=_.elements[7],v[M+10]=_.elements[8],v[M+11]=0):ArrayBuffer.isView(_)?v.set(_.subarray(0,v.length-M),M):_.toArray(v,M)}function d(_,v,M,w){let S=_.value,b=v+"_"+M;if(Array.isArray(S)){w[b]===void 0&&(w[b]=[]);let y=w[b],R=!1;for(let A=0;A<S.length;A++)f(S[A],y,A)===!0&&(R=!0);return R}return f(S,w,b)}function f(_,v,M){if(v[M]===void 0)return typeof _=="number"||typeof _=="boolean"?v[M]=_:ArrayBuffer.isView(_)?v[M]=_.slice():v[M]=_.clone(),!0;{let w=v[M];if(typeof _=="number"||typeof _=="boolean"){if(w!==_)return v[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(w.equals(_)===!1)return w.copy(_),!0}}return!1}function p(_){let v=_.uniforms,M=0,w=16;for(let b=0,y=v.length;b<y;b++){let R=Array.isArray(v[b])?v[b]:[v[b]];for(let A=0,P=R.length;A<P;A++){let D=R[A],L=Array.isArray(D.value)?D.value:[D.value],F=Array.isArray(v[b])||Array.isArray(D.value),q=M;for(let B=0,Z=L.length;B<Z;B++){let X=L[B],te=x(X,F),le=M%w,ge=le%te.boundary,Le=le+ge;M+=ge,Le!==0&&w-Le<te.storage&&(M+=w-Le),B===0&&(q=M),M+=te.storage}let $=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new $((M-q)/Float32Array.BYTES_PER_ELEMENT),D.__offset=q}}let S=M%w;return S>0&&(M+=w-S),_.__size=M,_.__cache={},this}function x(_,v){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?Be("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):Be("WebGLRenderer: Unsupported uniform value type.",_),v===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(_){let v=_.target;v.removeEventListener("dispose",m),n.deleteBuffer(r[v.id]),delete r[v.id],delete s[v.id]}function g(){for(let _ in r)n.deleteBuffer(r[_]);r={},s={}}return{bind:a,update:o,dispose:g}}var q_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ai=null;function Y_(){return Ai===null&&(Ai=new Jo(q_,16,16,hr,ti),Ai.name="DFG_LUT",Ai.minFilter=hn,Ai.magFilter=hn,Ai.wrapS=xi,Ai.wrapT=xi,Ai.generateMipmaps=!1,Ai.needsUpdate=!0),Ai}var tc=class{constructor(e={}){let{canvas:t=If(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=dn}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=f,m=new Set([bl,xl,gl]),g=new Set([dn,ei,Rs,Vr,pl,ml]),_=new Uint32Array(4),v=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,S=null,b=[],y=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,P=!1,D=null,L=null,F=null,q=null;this._outputColorSpace=Sn;let $=0,B=0,Z=null,X=-1,te=null,le=new pt,ge=new pt,Le=null,K=new st(0),pe=0,ye=t.width,Pe=t.height,xe=1,ze=null,At=null,De=new pt(0,0,ye,Pe),at=new pt(0,0,ye,Pe),dt=!1,Qe=new Fr,qt=new Ko,Rt=!1,In=!1,St=new gt,qn=new V,Yt=new pt,_n={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ln=!1;function Dn(){return Z===null?xe:1}let N=i;function kn(T,k){return t.getContext(T,k)}let wt,yt,he,Ut,Ne,Ve,C,E,z,ne,ee,oe,ue,j,Q,ce,Ee,I,J,ie,ae,me,be;try{let T={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Xe,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",_e,!1),N===null){let k="webgl2";if(N=kn(k,T),N===null)throw kn(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ue()}catch(T){throw t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),Oe("WebGLRenderer: "+T.message),T}function Ue(){wt=new rb(N),wt.init(),ae=new z_(N,wt),yt=new Yx(N,wt,e,ae),he=new F_(N,wt),yt.reversedDepthBuffer&&d&&he.buffers.depth.setReversed(!0),L=N.createFramebuffer(),F=N.createFramebuffer(),q=N.createFramebuffer(),Ut=new ob(N),Ne=new y_,Ve=new B_(N,wt,he,Ne,yt,ae,Ut),C=new ib(A),E=new ag(N),me=new Xx(N,E),z=new sb(N,E,Ut,me),ne=new cb(N,z,E,me,Ut),I=new lb(N,yt,Ve),Q=new $x(Ne),ee=new w_(A,C,wt,yt,me,Q),oe=new W_(A,Ne),ue=new T_,j=new L_(wt),Ee=new Wx(A,C,he,ne,p,l),ce=new O_(A,ne,yt),be=new X_(N,Ut,yt,he),J=new qx(N,wt,Ut),ie=new ab(N,wt,Ut),Ut.programs=ee.programs,A.capabilities=yt,A.extensions=wt,A.properties=Ne,A.renderLists=ue,A.shadowMap=ce,A.state=he,A.info=Ut}x!==dn&&(R=new ub(x,t.width,t.height,o,r,s));let re=new gu(A,N);this.xr=re,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let T=wt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=wt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(T){T===void 0||T===xe||(xe=T,this.setSize(ye,Pe,!1))},this.getSize=function(T){return T.set(ye,Pe)},this.setSize=function(T,k,Y=!0){if(re.isPresenting){Be("WebGLRenderer: Can't change size while VR device is presenting.");return}ye=T,Pe=k,t.width=Math.floor(T*xe),t.height=Math.floor(k*xe),Y===!0&&(t.style.width=T+"px",t.style.height=k+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,T,k)},this.getDrawingBufferSize=function(T){return T.set(ye*xe,Pe*xe).floor()},this.setDrawingBufferSize=function(T,k,Y){ye=T,Pe=k,xe=Y,t.width=Math.floor(T*Y),t.height=Math.floor(k*Y),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,T,k)},this.setEffects=function(T){if(x===dn){Oe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let k=0;k<T.length;k++)if(T[k].isOutputPass===!0){Be("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(le)},this.getViewport=function(T){return T.copy(De)},this.setViewport=function(T,k,Y,G){T.isVector4?De.set(T.x,T.y,T.z,T.w):De.set(T,k,Y,G),he.viewport(le.copy(De).multiplyScalar(Dn()).round())},this.getScissor=function(T){return T.copy(at)},this.setScissor=function(T,k,Y,G){T.isVector4?at.set(T.x,T.y,T.z,T.w):at.set(T,k,Y,G),he.scissor(ge.copy(at).multiplyScalar(Dn()).round())},this.getScissorTest=function(){return dt},this.setScissorTest=function(T){he.setScissorTest(dt=T)},this.setOpaqueSort=function(T){ze=T},this.setTransparentSort=function(T){At=T},this.getClearColor=function(T){return T.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor(...arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha(...arguments)},this.clear=function(T=!0,k=!0,Y=!0){let G=0;if(T){let H=!1;if(Z!==null){let de=Z.texture.format;H=m.has(de)}if(H){let de=Z.texture.type,Te=g.has(de),fe=Ee.getClearColor(),Me=Ee.getClearAlpha(),Ie=fe.r,Fe=fe.g,et=fe.b;Te?(_[0]=Ie,_[1]=Fe,_[2]=et,_[3]=Me,N.clearBufferuiv(N.COLOR,0,_)):(v[0]=Ie,v[1]=Fe,v[2]=et,v[3]=Me,N.clearBufferiv(N.COLOR,0,v))}else G|=N.COLOR_BUFFER_BIT}k&&(G|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(G|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&N.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),D=T},this.dispose=function(){t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),R!==null&&R.dispose(),Ee.dispose(),ue.dispose(),j.dispose(),Ve.dispose(),Ne.dispose(),C.dispose(),ne.dispose(),z.dispose(),me.dispose(),be.dispose(),ee.dispose(),re.dispose(),re.removeEventListener("sessionstart",xd),re.removeEventListener("sessionend",bd),Rr.stop()};function Xe(T){T.preventDefault(),eu("WebGLRenderer: Context Lost."),P=!0}function Ce(){eu("WebGLRenderer: Context Restored."),P=!1;let T=Ut.autoReset,k=ce.enabled,Y=ce.autoUpdate,G=ce.needsUpdate,H=ce.type;Ue(),Ut.autoReset=T,ce.enabled=k,ce.autoUpdate=Y,ce.needsUpdate=G,ce.type=H}function _e(T){Oe("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function qe(T){let k=T.target;k.removeEventListener("dispose",qe),It(k)}function It(T){Yn(T),Ne.remove(T)}function Yn(T){let k=Ne.get(T).programs;k!==void 0&&(k.forEach(function(Y){ee.releaseProgram(Y)}),(T.isShaderMaterial||T.isNodeMaterial)&&ee.releaseShaderCache(T))}this.renderBufferDirect=function(T,k,Y,G,H,de){k===null&&(k=_n);let Te=H.isMesh&&H.matrixWorld.determinantAffine()<0,fe=x0(T,k,Y,G,H);he.setMaterial(G,Te);let Me=Y.index,Ie=1;if(G.wireframe===!0){if(Me=z.getWireframeAttribute(Y),Me===void 0)return;Ie=2}let Fe=Y.drawRange,et=Y.attributes.position,Re=Fe.start*Ie,$e=(Fe.start+Fe.count)*Ie;de!==null&&(Re=Math.max(Re,de.start*Ie),$e=Math.min($e,(de.start+de.count)*Ie)),Me!==null?(Re=Math.max(Re,0),$e=Math.min($e,Me.count)):et!=null&&(Re=Math.max(Re,0),$e=Math.min($e,et.count));let Ct=$e-Re;if(Ct<0||Ct===1/0)return;me.setup(H,G,fe,Y,Me);let mt,ft=J;if(Me!==null&&(mt=E.get(Me),ft=ie,ft.setIndex(mt)),H.isMesh)G.wireframe===!0?(he.setLineWidth(G.wireframeLinewidth*Dn()),ft.setMode(N.LINES)):ft.setMode(N.TRIANGLES);else if(H.isLine){let jt=G.linewidth;jt===void 0&&(jt=1),he.setLineWidth(jt*Dn()),H.isLineSegments?ft.setMode(N.LINES):H.isLineLoop?ft.setMode(N.LINE_LOOP):ft.setMode(N.LINE_STRIP)}else H.isPoints?ft.setMode(N.POINTS):H.isSprite&&ft.setMode(N.TRIANGLES);if(H.isBatchedMesh)if(wt.get("WEBGL_multi_draw"))ft.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let jt=H._multiDrawStarts,Ae=H._multiDrawCounts,on=H._multiDrawCount,ot=Me?E.get(Me).bytesPerElement:1,Cr=Ne.get(G).currentProgram.getUniforms();for(let Qt=0;Qt<on;Qt++)Cr.setValue(N,"_gl_DrawID",Qt),ft.render(jt[Qt]/ot,Ae[Qt])}else if(H.isInstancedMesh)ft.renderInstances(Re,Ct,H.count);else if(Y.isInstancedBufferGeometry){let jt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ae=Math.min(Y.instanceCount,jt);ft.renderInstances(Re,Ct,Ae)}else ft.render(Re,Ct)};function gd(T,k,Y,G){D!==null&&T.isNodeMaterial&&D.setObject(G,T),Rt===!0&&Q.setState(T,Y,!1),T.transparent===!0&&T.side===xn&&T.forceSinglePass===!1?(T.side=un,T.needsUpdate=!0,Qs(T,k,G),T.side=Ei,T.needsUpdate=!0,Qs(T,k,G),T.side=xn):Qs(T,k,G)}this.compile=function(T,k,Y=null){Y===null&&(Y=T),D!==null&&D.renderStart(T,k,Y),S=j.get(Y),S.init(k),y.push(S),Y.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(S.pushLight(H),H.castShadow&&S.pushShadow(H))}),T!==Y&&T.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(S.pushLight(H),H.castShadow&&S.pushShadow(H))}),S.setupLights(),D!==null&&D.updateLights(S.state.lightsArray),In=this.localClippingEnabled,Rt=Q.init(this.clippingPlanes,In),Rt===!0&&Q.setGlobalState(this.clippingPlanes,k),D!==null&&ce.render(S.state.shadowsArray,Y,k);let G=new Set;return T.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let de=H.material;if(de)if(Array.isArray(de))for(let Te=0;Te<de.length;Te++){let fe=de[Te];gd(fe,Y,k,H),G.add(fe)}else gd(de,Y,k,H),G.add(de)}),S=y.pop(),D!==null&&D.renderEnd(),G},this.compileAsync=function(T,k,Y=null){let G=this.compile(T,k,Y);return new Promise(H=>{function de(){if(G.forEach(function(Te){let Me=Ne.get(Te).currentProgram;(Me===void 0||Me.isReady())&&G.delete(Te)}),G.size===0){H(T);return}setTimeout(de,10)}wt.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let Jc=null;function m0(T){Jc&&Jc(T)}function xd(){Rr.stop()}function bd(){Rr.start()}let Rr=new ap;Rr.setAnimationLoop(m0),typeof self<"u"&&Rr.setContext(self),this.setAnimationLoop=function(T){Jc=T,re.setAnimationLoop(T),T===null?Rr.stop():Rr.start()},re.addEventListener("sessionstart",xd),re.addEventListener("sessionend",bd),this.render=function(T,k){if(k!==void 0&&k.isCamera!==!0){Oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;D!==null&&D.renderStart(T,k);let Y=re.enabled===!0&&re.isPresenting===!0,G=R!==null&&(Z===null||Y)&&R.begin(A,Z);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(k),k=re.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,k,Z),S=j.get(T,y.length),S.init(k),S.state.textureUnits=Ve.getTextureUnits(),y.push(S),St.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?qt.setFromArrayCamera(k):Qe.setFromProjectionMatrix(St,Un,k.reversedDepth),In=this.localClippingEnabled,Rt=Q.init(this.clippingPlanes,In),w=ue.get(T,b.length),w.init(),b.push(w),this.info.render.frame++,re.enabled===!0&&re.isPresenting===!0){let Te=A.xr.getDepthSensingMesh();Te!==null&&Kc(Te,k,-1/0,A.sortObjects)}Kc(T,k,0,A.sortObjects),w.finish(),D!==null&&D.updateLights(S.state.lightsArray),A.sortObjects===!0&&w.sort(ze,At),Ln=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,Ln&&Ee.addToRenderList(w,T),this.info.autoReset===!0&&this.info.reset(),Rt===!0&&Q.beginShadows();let H=S.state.shadowsArray;if(ce.render(H,T,k),Rt===!0&&Q.endShadows(),(G&&R.hasRenderPass())===!1){let Te=w.opaque,fe=w.transmissive;if(S.setupLights(),k.isArrayCamera){let Me=k.cameras;if(fe.length>0)for(let Ie=0,Fe=Me.length;Ie<Fe;Ie++){let et=Me[Ie];vd(Te,fe,T,et)}Ln&&Ee.render(T);for(let Ie=0,Fe=Me.length;Ie<Fe;Ie++){let et=Me[Ie];_d(w,T,et,et.viewport)}}else fe.length>0&&vd(Te,fe,T,k),Ln&&Ee.render(T),_d(w,T,k)}Z!==null&&B===0&&(Ve.updateMultisampleRenderTarget(Z),Ve.updateRenderTargetMipmap(Z)),G&&R.end(A),T.isScene===!0&&T.onAfterRender(A,T,k),me.resetDefaultState(),X=-1,te=null,y.pop(),y.length>0?(S=y[y.length-1],Ve.setTextureUnits(S.state.textureUnits),Rt===!0&&Q.setGlobalState(A.clippingPlanes,S.state.camera)):S=null,b.pop(),b.length>0?w=b[b.length-1]:w=null,D!==null&&D.renderEnd()};function Kc(T,k,Y,G){if(T.visible===!1)return;if(T.layers.test(k.layers)){if(T.isGroup)Y=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(k);else if(T.isLight)S.pushLight(T),T.castShadow&&S.pushShadow(T);else if(T.isSprite){let Te=k.isArrayCamera?qt:Qe;if(!T.frustumCulled||T.intersectsFrustum(Te)){G&&Yt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(St);let fe=ne.update(T),Me=T.material;Me.visible&&w.push(T,fe,Me,Y,Yt.z,null,k)}}else if(T.isMesh||T.isLine||T.isPoints){let Te=k.isArrayCamera?qt:Qe;if(!T.frustumCulled||T.intersectsFrustum(Te)){let fe=ne.update(T),Me=T.material;if(G&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Yt.copy(T.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),Yt.copy(fe.boundingSphere.center)),Yt.applyMatrix4(T.matrixWorld).applyMatrix4(St)),Array.isArray(Me)){let Ie=fe.groups;for(let Fe=0,et=Ie.length;Fe<et;Fe++){let Re=Ie[Fe],$e=Me[Re.materialIndex];$e&&$e.visible&&w.push(T,fe,$e,Y,Yt.z,Re,k)}}else Me.visible&&w.push(T,fe,Me,Y,Yt.z,null,k)}}}let de=T.children;for(let Te=0,fe=de.length;Te<fe;Te++)Kc(de[Te],k,Y,G)}function _d(T,k,Y,G){let{opaque:H,transmissive:de,transparent:Te}=T;S.setupLightsView(Y),Rt===!0&&Q.setGlobalState(A.clippingPlanes,Y),G&&he.viewport(le.copy(G)),H.length>0&&ro(H,k,Y),de.length>0&&ro(de,k,Y),Te.length>0&&ro(Te,k,Y),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function vd(T,k,Y,G){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[G.id]===void 0){let Re=wt.has("EXT_color_buffer_half_float")||wt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[G.id]=new wn(1,1,{generateMipmaps:!0,type:Re?ti:dn,minFilter:Gr,samples:Math.max(4,yt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ze.workingColorSpace})}let de=S.state.transmissionRenderTarget[G.id],Te=G.viewport||le;de.setSize(Te.z*A.transmissionResolutionScale,Te.w*A.transmissionResolutionScale);let fe=A.getRenderTarget(),Me=A.getActiveCubeFace(),Ie=A.getActiveMipmapLevel();A.setRenderTarget(de),A.getClearColor(K),pe=A.getClearAlpha(),pe<1&&A.setClearColor(16777215,.5),A.clear(),Ln&&Ee.render(Y);let Fe=A.toneMapping;A.toneMapping=Fn;let et=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),S.setupLightsView(G),Rt===!0&&Q.setGlobalState(A.clippingPlanes,G),ro(T,Y,G),Ve.updateMultisampleRenderTarget(de),Ve.updateRenderTargetMipmap(de),wt.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let $e=0,Ct=k.length;$e<Ct;$e++){let mt=k[$e],{object:ft,geometry:jt,material:Ae,group:on}=mt;if(Ae.side===xn&&ft.layers.test(G.layers)){let ot=Ae.side;Ae.side=un,Ae.needsUpdate=!0,Md(ft,Y,G,jt,Ae,on),Ae.side=ot,Ae.needsUpdate=!0,Re=!0}}Re===!0&&(Ve.updateMultisampleRenderTarget(de),Ve.updateRenderTargetMipmap(de))}A.setRenderTarget(fe,Me,Ie),A.setClearColor(K,pe),et!==void 0&&(G.viewport=et),A.toneMapping=Fe}function ro(T,k,Y){let G=k.isScene===!0?k.overrideMaterial:null;for(let H=0,de=T.length;H<de;H++){let Te=T[H],{object:fe,geometry:Me,group:Ie}=Te,Fe=Te.material;Fe.allowOverride===!0&&G!==null&&(Fe=G),fe.layers.test(Y.layers)&&Md(fe,k,Y,Me,Fe,Ie)}}function Md(T,k,Y,G,H,de){D!==null&&H.isNodeMaterial&&D.setObject(T,H),T.onBeforeRender(A,k,Y,G,H,de),T.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),H.onBeforeRender(A,k,Y,G,T,de),H.transparent===!0&&H.side===xn&&H.forceSinglePass===!1?(H.side=un,H.needsUpdate=!0,A.renderBufferDirect(Y,k,G,H,T,de),H.side=Ei,H.needsUpdate=!0,A.renderBufferDirect(Y,k,G,H,T,de),H.side=xn):A.renderBufferDirect(Y,k,G,H,T,de),T.onAfterRender(A,k,Y,G,H,de)}function Sd(T){let k=0;for(let Y of T)Y.texture!==null&&k++;return k}function Qs(T,k,Y){k.isScene!==!0&&(k=_n);let G=Ne.get(T),H=S.state.lights,de=S.state.shadowsArray,Te=H.state.version,fe=ee.getParameters(T,H.state,de,k,Y,S.state.lightProbeGridArray),Me=ee.getProgramCacheKey(fe),Ie=G.programs;G.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?k.environment:null,G.fog=k.fog;let Fe=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;G.envMap=C.get(T.envMap||G.environment,Fe),G.envMapRotation=G.environment!==null&&T.envMap===null?k.environmentRotation:T.envMapRotation,Ie===void 0&&(T.addEventListener("dispose",qe),Ie=new Map,G.programs=Ie,G.programVariants=new Map);let et=Ie.get(Me);if(et!==void 0){if(G.currentProgram===et&&G.lightsStateVersion===Te)return yd(T,fe),et}else fe.uniforms=ee.getUniforms(T),D!==null&&T.isNodeMaterial&&D.build(T,Y,fe),T.onBeforeCompile(fe,A),et=ee.acquireProgram(fe,Me),Ie.set(Me,et),G.uniforms=fe.uniforms;let Re=G.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Re.clippingPlanes=Q.uniform),yd(T,fe),G.needsLights=_0(T),G.lightsStateVersion=Te,G.needsLights&&(Re.ambientLightColor.value=H.state.ambient,Re.sunLights.value=H.state.sun,Re.sunLightShadows.value=H.state.sunShadow,Re.directionalLights.value=H.state.directional,Re.directionalLightShadows.value=H.state.directionalShadow,Re.spotLights.value=H.state.spot,Re.spotLightShadows.value=H.state.spotShadow,Re.rectAreaLights.value=H.state.rectArea,Re.ltc_1.value=H.state.rectAreaLTC1,Re.ltc_2.value=H.state.rectAreaLTC2,Re.pointLights.value=H.state.point,Re.pointLightShadows.value=H.state.pointShadow,Re.hemisphereLights.value=H.state.hemi,Re.sunShadowMatrix.value=H.state.sunShadowMatrix,Re.sunShadowCascade.value=H.state.sunShadowCascade,Re.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Re.spotLightMatrix.value=H.state.spotLightMatrix,Re.spotLightMap.value=H.state.spotLightMap,Re.pointShadowMatrix.value=H.state.pointShadowMatrix),G.numLightProbeGrids=Sd(S.state.lightProbeGridArray),G.currentProgram=et,G.uniformsList=null,et}function g0(T,k,Y,G,H){let de=Ne.get(T),Te=de.currentProgram.id+","+G+","+H,fe=de.programVariants.get(Te);return fe===void 0?(fe=Qs(T,k,Y),de.programVariants.set(Te,fe)):(de.currentProgram=fe,de.uniformsList=null,de.outputColorSpace=G,de.toneMapping=H),fe}function wd(T){if(T.uniformsList===null){let k=T.currentProgram.getUniforms();T.uniformsList=Cs.seqWithValue(k.seq,T.uniforms)}return T.uniformsList}function yd(T,k){let Y=Ne.get(T);Y.outputColorSpace=k.outputColorSpace,Y.batching=k.batching,Y.batchingColor=k.batchingColor,Y.instancing=k.instancing,Y.instancingColor=k.instancingColor,Y.instancingMorph=k.instancingMorph,Y.skinning=k.skinning,Y.morphTargets=k.morphTargets,Y.morphNormals=k.morphNormals,Y.morphColors=k.morphColors,Y.morphTargetsCount=k.morphTargetsCount,Y.numClippingPlanes=k.numClippingPlanes,Y.numIntersection=k.numClipIntersection,Y.vertexAlphas=k.vertexAlphas,Y.vertexTangents=k.vertexTangents,Y.toneMapping=k.toneMapping}function x0(T,k,Y,G,H){k.isScene!==!0&&(k=_n),Ve.resetTextureUnits();let de=k.fog,Te=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?k.environment:null,fe=Z===null?A.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Ze.workingColorSpace,Me=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Ie=C.get(G.envMap||Te,Me),Fe=G.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,et=!!Y.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Re=!!Y.morphAttributes.position,$e=!!Y.morphAttributes.normal,Ct=!!Y.morphAttributes.color,mt=Fn;G.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(mt=A.toneMapping);let ft=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,jt=ft!==void 0?ft.length:0,Ae=Ne.get(G),on=S.state.lights;if(Rt===!0&&(In===!0||T!==te)){let xt=T===te&&G.id===X;Q.setState(G,T,xt)}let ot=!1,Cr=!1;G.version===Ae.__version?Ae.needsLights&&Ae.lightsStateVersion!==on.state.version||H.isBatchedMesh&&Ae.batching===!1||!H.isBatchedMesh&&Ae.batching===!0||H.isBatchedMesh&&Ae.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Ae.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Ae.instancing===!1||!H.isInstancedMesh&&Ae.instancing===!0||H.isSkinnedMesh&&Ae.skinning===!1||!H.isSkinnedMesh&&Ae.skinning===!0||H.isInstancedMesh&&Ae.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ae.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ae.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ae.instancingMorph===!1&&H.morphTexture!==null||Ae.envMap!==Ie||G.fog===!0&&Ae.fog!==de||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==Q.numPlanes||Ae.numIntersection!==Q.numIntersection)||Ae.vertexAlphas!==Fe||Ae.vertexTangents!==et||Ae.morphTargets!==Re||Ae.morphNormals!==$e||Ae.morphColors!==Ct||Ae.morphTargetsCount!==jt||Ae.numLightProbeGrids!==Sd(S.state.lightProbeGridArray)?ot=!0:(Ae.outputColorSpace!==fe||Ae.toneMapping!==mt)&&(Cr=!0):(ot=!0,Ae.__version=G.version);let Qt=Ae.currentProgram;(ot===!0||Cr===!0)&&(Qt=Cr===!0?g0(G,k,H,fe,mt):Qs(G,k,H),D&&G.isNodeMaterial&&D.onUpdateProgram(G,Qt,Ae));let so=!1,Qi=!1,Pr=!1,rt=Qt.getUniforms(),Gt=Ae.uniforms;if(he.useProgram(Qt.program)&&(so=!0,Qi=!0,Pr=!0),G.id!==X&&(X=G.id,Qi=!0),so||te!==T){he.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),rt.setValue(N,"projectionMatrix",T.projectionMatrix),rt.setValue(N,"viewMatrix",T.matrixWorldInverse);let Ot=rt.map.cameraPosition;Ot!==void 0&&Ot.setValue(N,qn.setFromMatrixPosition(T.matrixWorld)),yt.logarithmicDepthBuffer&&rt.setValue(N,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&rt.setValue(N,"isOrthographic",T.isOrthographicCamera===!0),te!==T&&(te=T,Qi=!0,Pr=!0)}if(Ae.needsLights&&(on.state.sunShadowMap.length>0&&rt.setValue(N,"sunShadowMap",on.state.sunShadowMap,Ve),on.state.directionalShadowMap.length>0&&rt.setValue(N,"directionalShadowMap",on.state.directionalShadowMap,Ve),on.state.spotShadowMap.length>0&&rt.setValue(N,"spotShadowMap",on.state.spotShadowMap,Ve),on.state.pointShadowMap.length>0&&rt.setValue(N,"pointShadowMap",on.state.pointShadowMap,Ve)),H.isSkinnedMesh){rt.setOptional(N,H,"bindMatrix"),rt.setOptional(N,H,"bindMatrixInverse");let xt=H.skeleton;xt&&(xt.boneTexture===null&&xt.computeBoneTexture(),rt.setValue(N,"boneTexture",xt.boneTexture,Ve))}H.isBatchedMesh&&(rt.setOptional(N,H,"batchingTexture"),rt.setValue(N,"batchingTexture",H._matricesTexture,Ve),rt.setOptional(N,H,"batchingIdTexture"),rt.setValue(N,"batchingIdTexture",H._indirectTexture,Ve),rt.setOptional(N,H,"batchingColorTexture"),H._colorsTexture!==null&&rt.setValue(N,"batchingColorTexture",H._colorsTexture,Ve));let $n=Y.morphAttributes;if(($n.position!==void 0||$n.normal!==void 0||$n.color!==void 0)&&I.update(H,Y,Qt),(Qi||Ae.receiveShadow!==H.receiveShadow)&&(Ae.receiveShadow=H.receiveShadow,rt.setValue(N,"receiveShadow",H.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&k.environment!==null&&(Gt.envMapIntensity.value=k.environmentIntensity),Gt.dfgLUT!==void 0&&(Gt.dfgLUT.value=Y_()),Qi){if(rt.setValue(N,"toneMappingExposure",A.toneMappingExposure),Ae.needsLights&&b0(Gt,Pr),de&&G.fog===!0&&oe.refreshFogUniforms(Gt,de),oe.refreshMaterialUniforms(Gt,G,xe,Pe,S.state.transmissionRenderTarget[T.id]),Ae.needsLights&&Ae.numLightProbeGrids>0){let xt=M,Ot=0;for(let pi of S.state.lightProbeGridArray)pi.texture!==null&&(xt.textures[Ot]=pi.texture,xt.min[Ot]=pi.boundingBox.min,xt.max[Ot]=pi.boundingBox.max,xt.resolution[Ot]=pi.resolution,xt.intensity[Ot]=pi.intensity,Ot++);for(let pi in xt)xt[pi].length=Ot;Gt.probesSH.value=xt.textures,Gt.probesMin.value=xt.min,Gt.probesMax.value=xt.max,Gt.probesResolution.value=xt.resolution,Gt.probesIntensity.value=xt.intensity}Cs.upload(N,wd(Ae),Gt,Ve)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Cs.upload(N,wd(Ae),Gt,Ve),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&rt.setValue(N,"center",H.center),rt.setValue(N,"modelViewMatrix",H.modelViewMatrix),rt.setValue(N,"normalMatrix",H.normalMatrix),rt.setValue(N,"modelMatrix",H.matrixWorld),G.uniformsGroups!==void 0){let xt=G.uniformsGroups;for(let Ot=0,pi=xt.length;Ot<pi;Ot++){let Td=xt[Ot];be.update(Td,Qt),be.bind(Td,Qt)}}return Qt}function b0(T,k){T.ambientLightColor.needsUpdate=k,T.sunLights.needsUpdate=k,T.sunLightShadows.needsUpdate=k,T.directionalLights.needsUpdate=k,T.directionalLightShadows.needsUpdate=k,T.pointLights.needsUpdate=k,T.pointLightShadows.needsUpdate=k,T.spotLights.needsUpdate=k,T.spotLightShadows.needsUpdate=k,T.rectAreaLights.needsUpdate=k,T.hemisphereLights.needsUpdate=k}function _0(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(T,k,Y){let G=Ne.get(T);G.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Ne.get(T.texture).__webglTexture=k,Ne.get(T.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:Y,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,k){let Y=Ne.get(T);Y.__webglFramebuffer=k,Y.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(T,k=0,Y=0){Z=T,$=k,B=Y;let G=null,H=!1,de=!1;if(T){let fe=Ne.get(T);if(fe.__useDefaultFramebuffer!==void 0){he.bindFramebuffer(N.FRAMEBUFFER,fe.__webglFramebuffer),le.copy(T.viewport),ge.copy(T.scissor),Le=T.scissorTest,he.viewport(le),he.scissor(ge),he.setScissorTest(Le),X=-1;return}else if(fe.__webglFramebuffer===void 0)Ve.setupRenderTarget(T);else if(fe.__hasExternalTextures)Ve.rebindTextures(T,Ne.get(T.texture).__webglTexture,Ne.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Fe=T.depthTexture;if(fe.__boundDepthTexture!==Fe){if(Fe!==null&&Ne.has(Fe)&&(T.width!==Fe.image.width||T.height!==Fe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(T)}}let Me=T.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(de=!0);let Ie=Ne.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ie[k])?G=Ie[k][Y]:G=Ie[k],H=!0):T.samples>0&&Ve.useMultisampledRTT(T)===!1?G=Ne.get(T).__webglMultisampledFramebuffer:Array.isArray(Ie)?G=Ie[Y]:G=Ie,le.copy(T.viewport),ge.copy(T.scissor),Le=T.scissorTest}else le.copy(De).multiplyScalar(xe).round(),ge.copy(at).multiplyScalar(xe).round(),Le=dt;if(Y!==0&&(G=L),he.bindFramebuffer(N.FRAMEBUFFER,G)&&he.drawBuffers(T,G),he.viewport(le),he.scissor(ge),he.setScissorTest(Le),H){let fe=Ne.get(T.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+k,fe.__webglTexture,Y)}else if(de){let fe=k;for(let Me=0;Me<T.textures.length;Me++){let Ie=Ne.get(T.textures[Me]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Me,Ie.__webglTexture,Y,fe)}}else if(T!==null&&Y!==0){let fe=Ne.get(T.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,fe.__webglTexture,Y)}X=-1};function Ed(T){let k=Ne.get(T);return(k.__readFormat!==T.format||k.__readType!==T.type)&&(k.__readFormat=T.format,k.__readType=T.type,k.__formatReadable=yt.textureFormatReadable(T.format),k.__typeReadable=yt.textureTypeReadable(T.type)),k}this.readRenderTargetPixels=function(T,k,Y,G,H,de,Te,fe=0){if(!(T&&T.isWebGLRenderTarget)){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=Ne.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Te!==void 0&&(Me=Me[Te]),Array.isArray(Me)&&(Me=Me[0]),Me){let Ie=he.getBoundFramebuffer(N.READ_FRAMEBUFFER);he.bindFramebuffer(N.READ_FRAMEBUFFER,Me);try{let Fe=T.textures[fe],et=Fe.format,Re=Fe.type;T.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+fe);let $e=Ed(Fe);if($e.__formatReadable===!1){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if($e.__typeReadable===!1){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=T.width-G&&Y>=0&&Y<=T.height-H&&N.readPixels(k,Y,G,H,ae.convert(et),ae.convert(Re),de)}finally{he.bindFramebuffer(N.READ_FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(T,k,Y,G,H,de,Te,fe=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Ne.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Te!==void 0&&(Me=Me[Te]),Array.isArray(Me)&&(Me=Me[0]),Me)if(k>=0&&k<=T.width-G&&Y>=0&&Y<=T.height-H){let Ie=he.getBoundFramebuffer(N.READ_FRAMEBUFFER);he.bindFramebuffer(N.READ_FRAMEBUFFER,Me);let Fe=T.textures[fe],et=Fe.format,Re=Fe.type;T.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+fe);let $e=Ed(Fe);if($e.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if($e.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ct=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Ct),N.bufferData(N.PIXEL_PACK_BUFFER,de.byteLength,N.STREAM_READ),N.readPixels(k,Y,G,H,ae.convert(et),ae.convert(Re),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),he.bindFramebuffer(N.READ_FRAMEBUFFER,Ie);let mt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Df(N,mt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Ct),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,de),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(Ct),N.deleteSync(mt),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,k=null,Y=0){let G=Math.pow(2,-Y),H=Math.floor(T.image.width*G),de=Math.floor(T.image.height*G),Te=k!==null?k.x:0,fe=k!==null?k.y:0;Ve.setTexture2D(T,0),he.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,Y,0,0,Te,fe,H,de),he.unbindTexture()},this.copyTextureToTexture=function(T,k,Y=null,G=null,H=0,de=0){let Te,fe,Me,Ie,Fe,et,Re,$e,Ct,mt=T.isCompressedTexture?T.mipmaps[de]:T.image;if(Y!==null)Te=Y.max.x-Y.min.x,fe=Y.max.y-Y.min.y,Me=Y.isBox3?Y.max.z-Y.min.z:1,Ie=Y.min.x,Fe=Y.min.y,et=Y.isBox3?Y.min.z:0;else{let rt=Math.pow(2,-H);Te=Math.floor(T.width*rt),fe=Math.floor(T.height*rt),T.isDataArrayTexture?Me=mt.depth:T.isData3DTexture?Me=Math.floor(mt.depth*rt):Me=1,Ie=0,Fe=0,et=0}G!==null?(Re=G.x,$e=G.y,Ct=G.z):(Re=0,$e=0,Ct=0);let ft=ae.convert(k.format),jt=ae.convert(k.type),Ae;k.isData3DTexture?(Ve.setTexture3D(k,0),Ae=N.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Ve.setTexture2DArray(k,0),Ae=N.TEXTURE_2D_ARRAY):(Ve.setTexture2D(k,0),Ae=N.TEXTURE_2D),he.activeTexture(N.TEXTURE0),he.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,k.flipY),he.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),he.pixelStorei(N.UNPACK_ALIGNMENT,k.unpackAlignment);let on=he.getParameter(N.UNPACK_ROW_LENGTH),ot=he.getParameter(N.UNPACK_IMAGE_HEIGHT),Cr=he.getParameter(N.UNPACK_SKIP_PIXELS),Qt=he.getParameter(N.UNPACK_SKIP_ROWS),so=he.getParameter(N.UNPACK_SKIP_IMAGES);he.pixelStorei(N.UNPACK_ROW_LENGTH,mt.width),he.pixelStorei(N.UNPACK_IMAGE_HEIGHT,mt.height),he.pixelStorei(N.UNPACK_SKIP_PIXELS,Ie),he.pixelStorei(N.UNPACK_SKIP_ROWS,Fe),he.pixelStorei(N.UNPACK_SKIP_IMAGES,et);let Qi=T.isDataArrayTexture||T.isData3DTexture,Pr=k.isDataArrayTexture||k.isData3DTexture;if(T.isDepthTexture){let rt=Ne.get(T),Gt=Ne.get(k),$n=Ne.get(rt.__renderTarget),xt=Ne.get(Gt.__renderTarget);he.bindFramebuffer(N.READ_FRAMEBUFFER,$n.__webglFramebuffer),he.bindFramebuffer(N.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let Ot=0;Ot<Me;Ot++)Qi&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ne.get(T).__webglTexture,H,et+Ot),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ne.get(k).__webglTexture,de,Ct+Ot)),N.blitFramebuffer(Ie,Fe,Ie+Te,Fe+fe,Re,$e,Re+Te,$e+fe,N.DEPTH_BUFFER_BIT,N.NEAREST);he.bindFramebuffer(N.READ_FRAMEBUFFER,null),he.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(H!==0||T.isRenderTargetTexture||Ne.has(T)){let rt=Ne.get(T),Gt=Ne.get(k);he.bindFramebuffer(N.READ_FRAMEBUFFER,F),he.bindFramebuffer(N.DRAW_FRAMEBUFFER,q);for(let $n=0;$n<Me;$n++)Qi?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,rt.__webglTexture,H,et+$n):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,rt.__webglTexture,H),Pr?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Gt.__webglTexture,de,Ct+$n):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Gt.__webglTexture,de),H!==0?N.blitFramebuffer(Ie,Fe,Ie+Te,Fe+fe,Re,$e,Re+Te,$e+fe,N.COLOR_BUFFER_BIT,N.NEAREST):Pr?N.copyTexSubImage3D(Ae,de,Re,$e,Ct+$n,Ie,Fe,Te,fe):N.copyTexSubImage2D(Ae,de,Re,$e,Ie,Fe,Te,fe);he.bindFramebuffer(N.READ_FRAMEBUFFER,null),he.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Pr?T.isDataTexture||T.isData3DTexture?N.texSubImage3D(Ae,de,Re,$e,Ct,Te,fe,Me,ft,jt,mt.data):k.isCompressedArrayTexture?N.compressedTexSubImage3D(Ae,de,Re,$e,Ct,mt.width,mt.height,Me,ft,mt.data):N.texSubImage3D(Ae,de,Re,$e,Ct,Te,fe,Me,ft,jt,mt):T.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,de,Re,$e,Te,fe,ft,jt,mt.data):T.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,de,Re,$e,mt.width,mt.height,ft,mt.data):N.texSubImage2D(N.TEXTURE_2D,de,Re,$e,Te,fe,ft,jt,mt);he.pixelStorei(N.UNPACK_ROW_LENGTH,on),he.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ot),he.pixelStorei(N.UNPACK_SKIP_PIXELS,Cr),he.pixelStorei(N.UNPACK_SKIP_ROWS,Qt),he.pixelStorei(N.UNPACK_SKIP_IMAGES,so),de===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&N.generateMipmap(Ae),he.unbindTexture()},this.initRenderTarget=function(T){Ne.get(T).__webglFramebuffer===void 0&&Ve.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ve.setTextureCube(T,0):T.isData3DTexture?Ve.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ve.setTexture2DArray(T,0):Ve.setTexture2D(T,0),he.unbindTexture()},this.resetState=function(){$=0,B=0,Z=null,he.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ze._getUnpackColorSpace()}};var xu=Math.PI/180,xp=(n,e)=>n.map((t,i)=>e[0].map((r,s)=>t.reduce((a,o,l)=>a+n[i][l]*e[l][s],0)));var bp=([n,e,t])=>{let i=Math.cos,r=Math.sin;return n*=xu,e*=xu,t*=xu,xp(xp([[1,0,0],[0,i(n),-r(n)],[0,r(n),i(n)]],[[i(e),0,r(e)],[0,1,0],[-r(e),0,i(e)]]),[[i(t),-r(t),0],[r(t),i(t),0],[0,0,1]])};var $_=()=>[1,0,0,0,0,1,0,0,0,0,1,0],we={id:$_,mul:(n,e)=>{let t=new Array(12);for(let i=0;i<3;i++)for(let r=0;r<4;r++)t[i*4+r]=n[i*4]*e[r]+n[i*4+1]*e[4+r]+n[i*4+2]*e[8+r]+(r===3?n[i*4+3]:0);return t},chain:(...n)=>n.reduce(we.mul),move:(n,e,t)=>[1,0,0,n,0,1,0,e,0,0,1,t],scale:(n,e=n,t=n)=>[n,0,0,0,0,e,0,0,0,0,t,0],rot:(n,e,t)=>{let i=bp([n,e,t]);return[...i[0],0,...i[1],0,...i[2],0]},pt:(n,e)=>[n[0]*e[0]+n[1]*e[1]+n[2]*e[2]+n[3],n[4]*e[0]+n[5]*e[1]+n[6]*e[2]+n[7],n[8]*e[0]+n[9]*e[1]+n[10]*e[2]+n[11]]};var Z_={south:(n,e)=>[[n[0],e[1],e[2]],[n[0],n[1],e[2]],[e[0],n[1],e[2]],[e[0],e[1],e[2]]],north:(n,e)=>[[e[0],e[1],n[2]],[e[0],n[1],n[2]],[n[0],n[1],n[2]],[n[0],e[1],n[2]]],east:(n,e)=>[[e[0],e[1],e[2]],[e[0],n[1],e[2]],[e[0],n[1],n[2]],[e[0],e[1],n[2]]],west:(n,e)=>[[n[0],e[1],n[2]],[n[0],n[1],n[2]],[n[0],n[1],e[2]],[n[0],e[1],e[2]]],up:(n,e)=>[[n[0],e[1],n[2]],[n[0],e[1],e[2]],[e[0],e[1],e[2]],[e[0],e[1],n[2]]],down:(n,e)=>[[n[0],n[1],e[2]],[n[0],n[1],n[2]],[e[0],n[1],n[2]],[e[0],n[1],e[2]]]},J_=(n,e)=>{if(!e)return n;let t="xyz".indexOf(e.axis),i=(t+1)%3,r=(t+2)%3,s=e.angle*Math.PI/180,a=n[i]-e.origin[i],o=n[r]-e.origin[r],l=n.slice();return l[i]=e.origin[i]+a*Math.cos(s)-o*Math.sin(s),l[r]=e.origin[r]+a*Math.sin(s)+o*Math.cos(s),l};function _p(n,e){let t=[],i=r=>e.px?e:e[r.slice(1)];for(let r of n.elements)for(let[s,a]of Object.entries(r.faces)){let[o,l,c,h]=a.uv,u=[[o,l],[o,h],[c,h],[c,l]],d=(a.rotation||0)/90;u=u.map((f,p)=>u[(p+d)%4]),t.push({p:Z_[s](r.from,r.to).map(f=>J_(f,r.rotation)),uv:u,tex:i(a.texture),glow:(r.light_emission||0)/15})}return t}var vp=n=>{let e=Math.hypot(...n);return n.map(t=>t/e)},Py=vp([.2,1,-.7]),Iy=vp([-.2,1,.7]);var zn=Uint8Array,Ls=Uint16Array,K_=Int32Array,Mp=new zn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Sp=new zn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),j_=new zn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),wp=function(n,e){for(var t=new Ls(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var r=new K_(t[30]),i=1;i<30;++i)for(var s=t[i];s<t[i+1];++s)r[s]=s-t[i]<<5|i;return{b:t,r}},yp=wp(Mp,2),Ep=yp.b,Q_=yp.r;Ep[28]=258,Q_[258]=28;var Tp=wp(Sp,0),ev=Tp.b,Dy=Tp.r,vu=new Ls(32768);for(lt=0;lt<32768;++lt)Xi=(lt&43690)>>1|(lt&21845)<<1,Xi=(Xi&52428)>>2|(Xi&13107)<<2,Xi=(Xi&61680)>>4|(Xi&3855)<<4,vu[lt]=((Xi&65280)>>8|(Xi&255)<<8)>>1;var Xi,lt,Ia=(function(n,e,t){for(var i=n.length,r=0,s=new Ls(e);r<i;++r)n[r]&&++s[n[r]-1];var a=new Ls(e);for(r=1;r<e;++r)a[r]=a[r-1]+s[r-1]<<1;var o;if(t){o=new Ls(1<<e);var l=15-e;for(r=0;r<i;++r)if(n[r])for(var c=r<<4|n[r],h=e-n[r],u=a[n[r]-1]++<<h,d=u|(1<<h)-1;u<=d;++u)o[vu[u]>>l]=c}else for(o=new Ls(i),r=0;r<i;++r)n[r]&&(o[r]=vu[a[n[r]-1]++]>>15-n[r]);return o}),La=new zn(288);for(lt=0;lt<144;++lt)La[lt]=8;var lt;for(lt=144;lt<256;++lt)La[lt]=9;var lt;for(lt=256;lt<280;++lt)La[lt]=7;var lt;for(lt=280;lt<288;++lt)La[lt]=8;var lt,Ap=new zn(32);for(lt=0;lt<32;++lt)Ap[lt]=5;var lt;var tv=Ia(La,9,1);var nv=Ia(Ap,5,1),bu=function(n){for(var e=n[0],t=1;t<n.length;++t)n[t]>e&&(e=n[t]);return e},ni=function(n,e,t){var i=e/8|0;return(n[i]|n[i+1]<<8)>>(e&7)&t},_u=function(n,e){var t=e/8|0;return(n[t]|n[t+1]<<8|n[t+2]<<16)>>(e&7)},iv=function(n){return(n+7)/8|0},rv=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new zn(n.subarray(e,t))};var sv=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],ii=function(n,e,t){var i=new Error(e||sv[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,ii),!t)throw i;return i},av=function(n,e,t,i){var r=n.length,s=i?i.length:0,a=r*8,o=!t,l=e.i,c=o||l!=2,h=e.f||0,u=e.p||0,d=e.b||0,f=e.l,p=e.d,x=e.m,m=e.n;if(!r||h&&!f)return o?new zn(0):t.subarray(0,e.b||0);o&&(t=new zn(r*3));var g=function(De){var at=t.length;if(De>at){var dt=new zn(Math.max(at*2,De));dt.set(t),t=dt}};do{if(!f){h=ni(n,u,1);var _=ni(n,u+1,3);if(u+=3,_)if(_==1)f=tv,p=nv,x=9,m=5;else if(_==2){var S=ni(n,u,31)+257,b=ni(n,u+10,15)+4,y=S+ni(n,u+5,31)+1;u+=14;for(var R=new zn(y),A=new zn(19),P=0;P<b;++P)A[j_[P]]=ni(n,u+P*3,7);u+=b*3;for(var D=bu(A),L=(1<<D)-1,F=Ia(A,D,1),P=0;P<y;){var q=F[ni(n,u,L)];u+=q&15;var v=q>>4;if(v<16)R[P++]=v;else{var $=0,B=0;for(v==16?(B=3+ni(n,u,3),u+=2,$=R[P-1]):v==17?(B=3+ni(n,u,7),u+=3):v==18&&(B=11+ni(n,u,127),u+=7);B--;)R[P++]=$}}var Z=R.subarray(0,S),X=R.subarray(S);x=bu(Z),m=bu(X),f=Ia(Z,x,1),p=Ia(X,m,1)}else ii(1);else{var v=iv(u)+4,M=n[v-4]|n[v-3]<<8,w=v+M;if(w>r){l&&ii(0);break}c&&g(d+M),t.set(n.subarray(v,Math.min(w,v+t.length-d)),d),e.b=d+=M,e.p=u=w*8,e.f=h;continue}if(u>a){l&&ii(0);break}}c&&g(d+131072);for(var te=(1<<x)-1,le=(1<<m)-1,ge=u;;ge=u){var $=f[_u(n,u)&te],Le=$>>4;if(u+=$&15,u>a){l&&ii(0);break}if($||ii(2),Le<256)t[d++]=Le;else if(Le==256){ge=u,f=null;break}else{var K=Le-254;if(Le>264){var P=Le-257,pe=Mp[P];K=ni(n,u,(1<<pe)-1)+Ep[P],u+=pe}var ye=p[_u(n,u)&le],Pe=ye>>4;ye||ii(3),u+=ye&15;var X=ev[Pe];if(Pe>3){var pe=Sp[Pe];X+=_u(n,u)&(1<<pe)-1,u+=pe}if(u>a){l&&ii(0);break}c&&g(d+131072);var xe=d+K;if(d<X){var ze=s-X,At=Math.min(X,xe);for(ze+d<0&&ii(3);d<At;++d)t[d]=i[ze+d]}for(;d<xe;++d)t[d]=t[d-X]}}e.l=f,e.p=ge,e.b=d,e.f=h,f&&(h=1,e.m=x,e.d=p,e.n=m)}while(!h&&(c||d<t.length));return d!=t.length&&o?rv(t,0,d):t.subarray(0,d)};var ov=new zn(0);var lv=function(n,e){return((n[0]&15)!=8||n[0]>>4>7||(n[0]<<8|n[1])%31)&&ii(6,"invalid zlib data"),(n[1]>>5&1)==+!e&&ii(6,"invalid zlib data: "+(n[1]&32?"need":"unexpected")+" dictionary"),(n[1]>>3&4)+2};function Rp(n,e){return av(n.subarray(lv(n,e&&e.dictionary),-4),{i:2},e&&e.out,e&&e.dictionary)}var cv=typeof TextDecoder<"u"&&new TextDecoder,hv=0;try{cv.decode(ov,{stream:!0}),hv=1}catch{}var Cp=n=>new TextDecoder().decode(n);function uv(n){let e=new DataView(n.buffer,n.byteOffset,n.byteLength),t=e.getUint32(16),i=e.getUint32(20);if(n[24]!==8||n[25]!==6)throw new Error("expected 8-bit RGBA");let r=8,s=0,a=[];for(;r<n.length;){let u=e.getUint32(r);Cp(n.subarray(r+4,r+8))==="IDAT"&&(a.push(n.subarray(r+8,r+8+u)),s+=u),r+=u+12}let o=new Uint8Array(s);s=0;for(let u of a)o.set(u,s),s+=u.length;let l=Rp(o),c=t*4,h=new Uint8Array(c*i);for(let u=0;u<i;u++){let d=l[u*(c+1)];for(let f=0;f<c;f++){let p=f>=4?h[u*c+f-4]:0,x=u?h[(u-1)*c+f]:0,m=f>=4&&u?h[(u-1)*c+f-4]:0,g=p+x-m,_=Math.abs(g-p),v=Math.abs(g-x),M=Math.abs(g-m);h[u*c+f]=l[u*(c+1)+1+f]+[0,p,x,p+x>>1,_<=v&&_<=M?p:v<=M?x:m][d]}}return{w:t,h:i,px:h}}function dv(n,e){let t=e?.animation,i=t?.width||(t?Math.min(n.w,n.h):n.w),r=t?.height||(t?t.width?n.h:Math.min(n.w,n.h):n.h),s=Math.max(1,Math.floor(n.h/r)),a=t?.frametime||1,o=(t?.frames||Array.from({length:s},(l,c)=>c)).map(l=>typeof l=="number"?{i:l,ticks:a}:{i:l.index,ticks:l.time||a});return{w:i,h:r,n:s,px:n.px,order:o,blend:!!t?.interpolate,total:o.reduce((l,c)=>l+c.ticks,0)}}function Pp(n){let e=r=>n[r]?JSON.parse(Cp(n[r])):null,t=(r,s,a)=>{let[o,l]=r.includes(":")?r.split(":"):["minecraft",r];return`assets/${o}/${s}/${l}.${a}`},i=[];for(let r of Object.keys(n).sort()){let s=r.match(/^assets\/minecraft\/models\/item\/([a-z_]+)\.json$/);if(!s)continue;let a=e(r),o=a.elements?a:e(t(a.parent,"models","json"));if(!o)throw new Error(`${r} names a model that is not there`);let l={};for(let[c,h]of Object.entries(o.textures)){if(h.startsWith("#"))continue;let u=t(h,"textures","png");l["#"+c]=dv(uv(n[u]),e(u+".mcmeta"))}for(let[c,h]of Object.entries(o.textures))h.startsWith("#")&&(l["#"+c]=l[h]);i.push({base:s[1],id:(a.parent||s[1]).split("/").pop(),model:o,tex:l})}return i}function Ip(n,e){if(n.order.length<2)return[n.order[0].i,n.order[0].i,0];let t=Math.floor(e)%n.total,i=0;for(;t>=n.order[i].ticks;)t-=n.order[i++].ticks;let r=n.order[i],s=n.order[(i+1)%n.order.length];return[r.i,s.i,n.blend?t/r.ticks:0]}var ur=n=>new gt().set(...n,0,0,0,1),rn=1/16,fv="centroid out vec2 vUv; flat out vec4 vBox; flat out int vT; in vec4 box; in float sheet; out vec3 vN; out vec3 vC; in vec3 tone; uniform bool world; void main() { vUv = uv; vBox = box; vT = int(sheet); vC = tone; mat3 m = mat3(modelMatrix); vN = world ? normalize(m * normal) : normalize(mat3(viewMatrix) * m * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",pv=n=>`if (vT == ${n}) { c = texture(t${n}, vec3(q, f${n}.x)); if (f${n}.z > 0.) c.rgb = mix(c.rgb, texture(t${n}, vec3(q, f${n}.y)).rgb, f${n}.z); }`,mv=`precision highp float; precision highp sampler2DArray; centroid in vec2 vUv; flat in vec4 vBox; flat in int vT; in vec3 vN; in vec3 vC; out vec4 o; uniform sampler2DArray t0, t1, t2, t3; uniform vec3 f0, f1, f2, f3; uniform bool world, tex;
void main() { vec3 n = normalize(vN); vec4 c = vec4(vC, 1.); if (tex) { vec2 q = clamp(vUv, vBox.xy, vBox.zw); ${[0,1,2,3].map(pv).join(" ")} if (c.a < .1) discard; }
float s = world ? min(1., .4 + .6 * (max(0., dot(vec3(.1617, .8085, -.5659), n)) + max(0., dot(vec3(-.1617, .8085, .5659), n)))) : min(1., .72 + .28 * max(0., n.z) + .1 * max(0., n.y)); o = vec4(c.rgb * s, c.a); }`,gv=()=>{let n=new rr(new Uint8Array(4),1,1,1);return n.needsUpdate=!0,n},xv=gv(),dr=(n,e,t,i=1)=>{let r=new rr(n,e,t,i);return r.format=En,r.type=dn,r.magFilter=r.minFilter=_t,r.generateMipmaps=!1,r.needsUpdate=!0,r},fr=(n,e)=>new gn({glslVersion:Hr,vertexShader:fv,fragmentShader:mv,transparent:!0,side:Ei,uniforms:{...Object.fromEntries([0,1,2,3].flatMap(t=>[["t"+t,{value:n?.[t]||xv}],["f"+t,{value:new V}]])),world:{value:e},tex:{value:!!n}}});function pr(n){let e=[],t=[],i=[],r=[],s=[],a=[],o=[],l=new V,c=new V;n.forEach((u,d)=>{l.fromArray(u.p[1]).sub(c.fromArray(u.p[0]));let f=new V().fromArray(u.p[2]).sub(c);l.cross(f).normalize();let p=u.uv||[[0,0]],x=2e-4,m=p.map(v=>v[0]/16),g=p.map(v=>v[1]/16),_=[Math.min(...m)+x,Math.min(...g)+x,Math.max(...m)-x,Math.max(...g)-x];u.p.forEach((v,M)=>{r.push(..._),a.push(u.sheet||0),e.push(...v),t.push(l.x,l.y,l.z),i.push(...u.uv?u.uv[M].map(w=>w/16):[0,0]),s.push(...(u.color||[255,255,255]).map(w=>w/255))}),o.push(d*4,d*4+1,d*4+2,d*4,d*4+2,d*4+3)});let h=new On;for(let[u,d,f]of[["position",e,3],["normal",t,3],["uv",i,2],["box",r,4],["sheet",a,1],["tone",s,3]])h.setAttribute(u,new Vt(d,f));return h.setIndex(o),h}var{sin:Ci,cos:Lp,sqrt:Mu,PI:Pi}=Math,Da=180/Pi,rc=(n,e,t)=>we.chain(we.rot(0,0,t*Da),we.rot(0,e*Da,0),we.rot(n*Da,0,0)),bv=we.chain(we.scale(.9375),we.scale(-1,-1,1),we.move(0,-1.501,0)),_v=n=>{let e=n?3:4;return{head:[[-4,-8,-4,8,8,8],[0,0],[32,0],.5],body:[[-4,0,-2,8,12,4],[16,16],[16,32],.25],armR:[[n?-2:-3,-2,-2,e,12,4],[40,16],[40,32],.25],armL:[[-1,-2,-2,e,12,4],[32,48],[48,48],.25],legR:[[-2,0,-2,4,12,4],[0,16],[0,32],.25],legL:[[-2,0,-2,4,12,4],[16,48],[0,48],.25]}};function vv([n,e,t,i,r,s],[a,o],l=0){let[c,h,u,d,f,p]=[n-l,e-l,t-l,n+i+l,e+r+l,t+s+l],x=(g,_)=>_?[g[0],g[3],g[2],g[1]]:g,m=(g,_,v,M,w,S)=>({p:x(g,S),uv:x([[_,v],[_,v+w],[_+M,v+w],[_+M,v]].map(b=>b.map(y=>y/4)),S)});return[m([[c,h,p],[c,h,u],[d,h,u],[d,h,p]],a+s,o,i,s),m([[c,f,p],[c,f,u],[d,f,u],[d,f,p]],a+s+i,o,i,s,!0),m([[c,h,p],[c,f,p],[c,f,u],[c,h,u]],a,o+s,s,r),m([[c,h,u],[c,f,u],[d,f,u],[d,h,u]],a+s,o+s,i,r),m([[d,h,u],[d,f,u],[d,f,p],[d,h,p]],a+s+i,o+s,s,r),m([[d,h,p],[d,f,p],[c,f,p],[c,h,p]],a+2*s+i,o+s,i,r)]}function Mv(n,e,t,i=0,r=!0,s=null){let a=n?2.5:2,o=Lp(e*.09)*.05+.05,l=Ci(e*.067)*.05,c=t?Ci(Mu(t)*2*Pi)*.2:0,h={x:r?-Pi/10:0,y:c,z:0},u={x:c,y:c,z:0};if(t){let g=1-(1-t)**4;h.x-=Ci(g*Pi)*1.2+Ci(t*Pi)*.7*.75,h.y+=c*2,h.z+=Ci(t*Pi)*-.4}s!=null&&(u.x-=(18+36*s)/Da,u.y+=30*s/Da),h.z+=o,h.x+=l,u.z-=o,u.x-=l;let d=(g,_,v,M)=>we.chain(bv,we.move(g*rn,_*rn,v*rn),M),f=rc(h.x,h.y,h.z),p=rc(u.x,u.y,u.z),x=-Lp(c)*5,m=Ci(c)*5;return{head:d(0,0,0,rc(0,i,0)),body:d(0,0,0,rc(0,c,0)),armR:d(x,a,m,f),armL:d(-x,a,-m,p),legR:d(-1.9,12,0,we.id()),legL:d(1.9,12,0,we.id()),hand:we.chain(d(x+(n?.5:0),a,m,f),we.rot(-90,0,0),we.rot(0,180,0),we.move(rn,.125,-.625)),off:we.chain(d(-x-(n?.5:0),a,-m,p),we.rot(-90,0,0),we.rot(0,180,0),we.move(-rn,.125,-.625))}}var ac=300;function Dp(n){let e=Ci(n*n*Pi),t=Ci(Mu(n)*Pi);return we.chain(we.move(-.4*t,.2*Ci(Mu(n)*2*Pi),-.2*Ci(n*Pi)),we.move(.56,-.52,-.72),we.rot(0,45-e*20,0),we.rot(0,0,-20*t),we.rot(-80*t,0,0),we.rot(0,-45,0))}var sc=class{constructor(){this.group=new cn,this.meshes={},this.slim=!1}wear({px:e,size:t,slim:i}){this.group.clear();for(let o of Object.values(this.meshes).flat())o.geometry.dispose(),o.material.dispose();this.tex?.dispose(),this.meshes={},this.slim=i;let r=t/64,s=new Uint8Array(e),a=Object.entries(_v(i));this.tex=dr(s,t,t);for(let[,[[,,,o,l,c],[h,u]]]of a)for(let d=u*r;d<(u+c+l)*r;d++)for(let f=h*r;f<(h+2*(o+c))*r;f++)s[(d*t+f)*4+3]=255;for(let[o,[l,c,h,u]]of a)this.meshes[o]=[[c,0],[h,u]].map(([d,f],p)=>{let x=new Dt(pr(vv(l,d,f)),fr([this.tex],!0));return x.material.transparent=!!p,p&&(x.material.side=xn),x.renderOrder=p+1,x.matrixAutoUpdate=!1,x.frustumCulled=!1,this.group.add(x),x})}hold(e,t,i,r,s){let a=Mv(this.slim,e,t,i,r,s);this.off=a.off;for(let[o,l]of Object.entries(this.meshes)){let c=ur(we.mul(a[o],we.scale(rn)));for(let h of l)h.matrix.copy(c),h.matrixWorldNeedsUpdate=!0}return a.hand}};var Sv=180/Math.PI,wv=we.chain(we.scale(-1,-1,1),we.move(0,-1.5,0)),oc=class{constructor(){this.group=new cn,this.parts=[],this.on=!1}wear({layers:e,poses:t}){this.group.clear();for(let i of this.parts)i.m.geometry.dispose(),i.m.material.dispose();this.pics?.forEach(i=>i.dispose()),this.parts=[],this.poses=t,this.pics=e.map((i,r)=>{let s=dr(new Uint8Array(i.data),i.width,i.height);for(let a of i.boxes){let o=a.faces.map(({p:c,u:h,v:u,r:d})=>{let f=(x,m)=>[0,1,2].map(g=>(c[g]+h[g]*x+u[g]*m)*rn),p=(x,m)=>[(d[0]+d[2]*x)/4,(d[1]+d[3]*m)/2];return{p:[f(0,0),f(0,1),f(1,1),f(1,0)],uv:[p(0,0),p(0,1),p(1,1),p(1,0)]}}),l=new Dt(pr(o),fr([s],!0));l.material.side=xn,l.renderOrder=1+r,l.matrixAutoUpdate=!1,l.frustumCulled=!1,this.group.add(l),this.parts.push({m:l,at:a.at})}return s}),this.on=!0}stand(e,t,i){let r=this.poses[t]||this.poses.stand,s=we.chain(i,wv),a=Math.sin(e*.55)*16*(.55+.45*Math.sin(e*.037)),o=Math.sin(e*.05)*2.5,l=Math.sin(e*.021)*9;for(let{m:c,at:h}of this.parts){let u=r[h],d=we.chain(s,we.move(u[0]*rn,u[1]*rn,u[2]*rn),h==="tail"?we.rot(0,a,0):h==="head"?we.chain(we.move(rn,0,0),we.rot(0,l,0),we.rot(o,0,0),we.move(-rn,0,0)):we.id(),we.rot(u[3]*Sv,0,0));c.matrix.copy(ur(d)),c.matrixWorldNeedsUpdate=!0}}};var lc=class{constructor(){this.group=new cn,this.on=!1,this.raised=!1,this.up=0}wear({quads:e,S:t,px:i,third:r,first:s}){this.tex?.dispose(),this.tex=dr(i,t,t),this.third=r,this.first=s,this.mesh||(this.mesh=new Dt(pr(e),fr([this.tex],!0)),this.mesh.matrixAutoUpdate=!1,this.mesh.frustumCulled=!1,this.mesh.renderOrder=2,this.group.add(this.mesh)),this.mesh.material.uniforms.t0.value=this.tex,this.on=!0}get guard(){return this.on?this.up*this.up*(3-2*this.up):null}pass(e,t){let i=this.raised?1:0;return!this.on||this.up===i?!1:(this.up=t?i:i?Math.min(1,this.up+e/240):Math.max(0,this.up-e/240),!0)}at(e){this.mesh.matrix.copy(ur(e)),this.mesh.matrixWorldNeedsUpdate=!0}};var kp={day:{sky:[168,208,236],grass:[126,178,92],tree:[122,92,66],leaf:[84,140,74]},night:{sky:[27,32,50],grass:[52,78,62],tree:[58,48,48],leaf:[38,62,54]},fog:{sky:[0,0,0],grass:[92,138,84],tree:[92,74,66],leaf:[66,112,74]}},Ds=26,yv=(n,e)=>{let t=Math.imul(n+97,374761393)^Math.imul(e+41,668265263);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296},Su=(n,e)=>{let t=Math.hypot(n,e),i=Math.abs(-.848*n+.53*e),r=Math.max(0,Math.min(1,(t-7)/9))*(-.53*n-.848*e>0?Math.max(0,Math.min(1,(i-3)/5)):1);return Math.round(r*(2.1*Math.sin(n*.27+1)+1.9*Math.cos(e*.23-.6)+1.2))},Ev=[[-3,-20],[7,-17],[-19,-5],[16,-9],[-13,13],[10,16],[18,6],[-19,4],[1,20]],Np=n=>kp[n?"night":"day"].sky;function Up(){let n=[],e=[],t=[],i=[],r=(h,u,d)=>{let f=n.length/3;h.forEach(p=>{n.push(...p),e.push(u),t.push(d)}),i.push(f,f+1,f+2,f,f+2,f+3)},s=(h,u,d,f,p,x,m,g=1)=>{r([[h,p,d],[h,p,x],[f,p,x],[f,p,d]],g,m),r([[h,p,x],[h,u,x],[f,u,x],[f,p,x]],.82*g,m),r([[f,p,d],[f,u,d],[h,u,d],[h,p,d]],.82*g,m),r([[f,p,x],[f,u,x],[f,u,d],[f,p,d]],.66*g,m),r([[h,p,d],[h,u,d],[h,u,x],[h,p,x]],.66*g,m),r([[h,u,x],[h,u,d],[f,u,d],[f,u,x]],.55*g,m)};for(let h=-Ds;h<Ds;h++)for(let u=-Ds;u<Ds;u++){if(Math.hypot(h+.5,u+.5)>Ds)continue;let d=Su(h,u),f=.955+.045*yv(h,u),p=h-.5,x=u-.5;r([[p,d,x],[p,d,x+1],[p+1,d,x+1],[p+1,d,x]],f,0);for(let[m,g,_,v]of[[0,1,.82,M=>[[p,d,x+1],[p,M,x+1],[p+1,M,x+1],[p+1,d,x+1]]],[0,-1,.82,M=>[[p+1,d,x],[p+1,M,x],[p,M,x],[p,d,x]]],[1,0,.66,M=>[[p+1,d,x+1],[p+1,M,x+1],[p+1,M,x],[p+1,d,x]]],[-1,0,.66,M=>[[p,d,x],[p,M,x],[p,M,x+1],[p,d,x+1]]]]){let M=Su(h+m,u+g);M<d&&r(v(M),_*f,0)}}for(let[h,u]of Ev){let d=Su(h,u),f=h-.5,p=u-.5;s(f,d,p,f+1,d+4,p+1,1),s(f-1,d+3,p-2,f+2,d+5,p+3,2),s(f-2,d+3,p-1,f+3,d+5,p+2,2,.985),s(f-1,d+5,p,f+2,d+6,p+1,2),s(f,d+5,p-1,f+1,d+6,p+2,2,.985)}let a=new On;a.setAttribute("position",new Vt(n,3)),a.setAttribute("tone",new Vt(e,1)),a.setAttribute("kind",new Vt(t,1)),a.setIndex(i);let o=new gn({glslVersion:Hr,uniforms:{sky:{value:new V},c:{value:[0,1,2].map(()=>new V)},feet:{value:0},fade:{value:new pt},pet:{value:new V},side:{value:new Ke(1,0)},slim:{value:new V(1,1,1)},open:{value:!1}},transparent:!1,vertexShader:"in float tone; in float kind; out vec3 at; out float l; flat out int k; void main() { at = position; l = tone; k = int(kind); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"precision highp float; in vec3 at; in float l; flat in int k; out vec4 o; uniform vec3 sky, c[3]; uniform float feet; uniform vec4 fade; uniform vec3 pet; uniform vec2 side; uniform vec3 slim; uniform bool open; void main() { float d = length(at.xz), s = max(feet * (1. - smoothstep(.18, .62, d)), pet.z * (1. - smoothstep(.2, .66, length(at.xz - pet.xy)))) * step(abs(at.y), .01); vec3 c1 = (k == 0 ? c[0] : k == 1 ? c[1] : c[2]) * l * (1. - .38 * s); vec2 p = at.xz - fade.zw; p = vec2(dot(p, side), dot(p, vec2(-side.y, side.x))); p *= vec2(p.x > 0. ? slim.x : slim.y, p.y > 0. ? slim.z : 1.); float f = smoothstep(fade.x, fade.y, length(p)); if (open && f >= 1.) discard; o = open ? vec4(c1 * (1. - f), 1. - f) : vec4(mix(c1, sky, f), 1.); }"}),l=new Dt(a,o);return l.frustumCulled=!1,l.renderOrder=0,{mesh:l,fit:h=>{let{fade:u,side:d,slim:f}=o.uniforms,{y:p,z:x,w:m}=u.value,g=h.matrixWorld.elements,_=h.projectionMatrix.elements,v=Math.hypot(g[0],g[2]),M=g[0]/v,w=g[2]/v,S=new V(x,0,m).applyMatrix4(h.matrixWorldInverse),b=(y,R,A,P)=>{let D=new V(y,0,R).transformDirection(h.matrixWorldInverse).toArray(),L=S.toArray(),F=_[A*5],q=_[8+A]+P,$=-(F*L[A]+q*L[2])/(F*D[A]+q*D[2]);return Math.min(3,Math.max(1,p/Math.max(.01,$*.9)))};d.value.set(M,w),f.value.set(b(M,w,0,1),b(-M,-w,0,-1),b(-w,M,1,-1))},look(h,u,d,f){o.uniforms.open.value=!!d;{let[m,g,_=0,v=0]=d||[9,Ds-2];o.uniforms.fade.value.set(m,g,_,v),o.uniforms.pet.value.set(...f?[f[0],f[1],1]:[0,0,0]),o.uniforms.slim.value.set(1,1,1)}let p=kp[d?"fog":h?"night":"day"],x=(m,g)=>m.set(...g.map(_=>_/255));x(o.uniforms.sky.value,p.sky),[p.grass,p.tree,p.leaf].forEach((m,g)=>x(o.uniforms.c.value[g],m)),o.uniforms.feet.value=u?1:0}}}var Op={light:7896455,dark:2369067},Tv={D:7.8,AIM:1.58,UP:5,SIDE:n=>n<480?.18:.1},Av=40,Rv=[.45,1.8],Cv=(n,e)=>[.7,Math.min(2.5,3*n/e),Math.max(0,16/9-n/e)*3.29,-4.7],Fp=[-1.02,-.02,-14],Pv=[-1.2,.3,12],Iv=[.95,2.1,-.42,.2],cc=class{constructor(e){this.r=e,e.autoClear=!1,e.outputColorSpace=Ur,e.toneMapping=Fn,Ze.enabled=!1,this.cam=new ln(28,1,.1,1e3),this.flat=new ys(-8,8,8,-8,-100,100),this.scene=new Ms,this.spot=new cn,this.spot.matrixAutoUpdate=!1,this.scene.add(this.spot),this.player=new sc,this.scene.add(this.player.group),this.pet=new oc,this.scene.add(this.pet.group),this.shield=new lc,this.by=Fp,this.scene.add(this.shield.group),this.left=!1,this.armed=!0,this.age=0,this.rest=0,this.lag=[0,0],this.pad=0,this.mode="free",this.night=!1,this.play=!0,this.tick=0,this.home(),this.swung=-1e4,this.dirty=!0}home(){this.az=-32,this.el=14,this.turned=[0,0],this.zoom=1,this.pan=[0,0],this.dirty=!0}show(e){this.mesh&&(this.spot.remove(this.mesh),this.mesh.geometry.dispose(),this.pics.forEach(a=>a.dispose()),this.mesh.material.dispose());let t=Object.keys(e.tex).filter(a=>a!=="#particle").slice(0,4),i=e.model.elements.flatMap(a=>Object.entries(a.faces).map(([o,l])=>({..._p({elements:[{...a,faces:{[o]:l}}]},{px:1})[0],name:a.name,sheet:Math.max(0,t.indexOf(l.texture))})));this.strips=t.map(a=>e.tex[a]),this.pics=this.strips.map(a=>dr(a.px.subarray(0,a.w*a.h*4*a.n),a.w,a.h,a.n));let r=pr(i);this.mids=i.map(a=>new V(...[0,1,2].map(o=>(a.p[0][o]+a.p[2][o])/2))),this.mesh=new Dt(r,fr(this.pics,!1)),this.mesh.frustumCulled=!1,this.mesh.renderOrder=3,this.spot.add(this.mesh),this.it=e,this.moving=this.strips.some(a=>a.order.length>1);let s=new yi;i.forEach(a=>{/^effect/.test(a.name||"")||a.p.forEach(o=>s.expandByPoint(new V(...o)))}),this.mid=s.getCenter(new V).toArray(),this.big=Av/(e.model.display?.thirdperson_righthand?.scale?.[0]||1),this.dirty=!0}sort(e){e.updateMatrixWorld(),this.spot.updateMatrixWorld(!0);let t=new gt().copy(e.matrixWorld).invert().multiply(this.spot.matrixWorld).elements,i=this.mids,r=i.length,s=this.mesh.geometry.index,a=s.array;this.far?.length!==r&&(this.far=new Float64Array(r),this.line=Array.from(i,(l,c)=>c));let o=this.far;for(let l=0;l<r;l++){let c=i[l],h=t[0]*c.x+t[4]*c.y+t[8]*c.z+t[12],u=t[1]*c.x+t[5]*c.y+t[9]*c.z+t[13],d=t[2]*c.x+t[6]*c.y+t[10]*c.z+t[14];o[l]=e.isPerspectiveCamera?Math.hypot(h,u,d):-d}this.line.sort((l,c)=>o[c]-o[l]||l-c);for(let l=0;l<r;l++){let c=this.line[l]*4,h=l*6;a[h]=a[h+3]=c,a[h+1]=c+1,a[h+2]=a[h+4]=c+2,a[h+5]=c+3}s.needsUpdate=!0}draw(e){this.sort(e),this.r.render(this.scene,e)}resize(e,t,i){this.w=e,this.h=t,this.r.setPixelRatio(i),this.r.setSize(e,t,!1),this.dirty=!0}size(){let e=Math.tan(14*Math.PI/180);return this.big*1.18/(2*e*Math.min(1,this.w/(this.h-this.pad)*1.02))}drag(e,t){if(this.mode!=="slot"){if(this.mode==="hand"){let[i,r]=this.turned;this.turned=[i-e*.2,Math.max(-50,Math.min(50,r-t*.2))]}else this.az+=e*.45,this.mode==="free"&&(this.el=Math.max(-89,Math.min(89,this.el+t*.45)));this.dirty=!0}}slide(e,t){this.mode==="free"&&(this.pan[0]+=e/this.h,this.pan[1]+=t/this.h,this.dirty=!0)}near(e){let[t,i]=this.mode==="body"?[.5,3]:[.5,9];this.zoom=Math.max(t,Math.min(i,this.zoom*e)),this.dirty=!0}wear(e){this.player.wear(e),this.dirty=!0}swing(e){e-this.swung<ac||(this.swung=e,this.dirty=!0)}busy(e){return e-this.swung<ac+60}pass(e,t){this.shield.pass(e,t)&&(this.dirty=!0);let i=this.shield.on?Pv:Fp;if(this.by!==i){let r=t?0:.5**(e/90),s=i.map((a,o)=>a+(this.by[o]-a)*r);this.by=Math.abs(s[2]-i[2])<.1?i:s,this.dirty=!0}if(this.play&&this.moving){let r=Math.floor(this.tick);this.tick+=e/50,Math.floor(this.tick)!==r&&(this.dirty=!0)}this.play&&!t&&this.mode==="body"&&(this.age+=e/50,this.rest+=e,this.rest>30&&(this.rest=0,this.dirty=!0)),this.mode==="hand"&&this.lag.forEach((r,s)=>{let a=this.turned[s];r!==a&&(this.lag[s]=Math.abs(a-r)<.05?a:a+(r-a)*.5**(e/50),this.dirty=!0)})}light(e){this.mesh.material.uniforms.world.value=e}frames(){let e=this.mesh.material.uniforms;this.strips.forEach((t,i)=>e["f"+i].value.set(...Ip(t,Math.floor(this.tick))))}outside(){let e=Up();return this.scape=new Ms,this.scape.add(e.mesh),e}render(e){let{r:t,w:i,h:r,cam:s,spot:a}=this;if(!this.mesh)return;this.frames();let o=this.it.model.display,l=this.mode==="body"||this.mode==="hand";if(t.setScissorTest(!1),t.setViewport(0,0,i,r),l){this.land||=this.outside(),this.land.look(this.night,this.mode==="body",this.open&&(this.mode==="body"?this.pet.on?Iv:Rv:Cv(i,Math.max(80,r-this.pad)).map((g,_)=>_===2&&this.left?-g:g)),this.mode==="body"&&this.pet.on?this.by:null);let m=Np(this.night);t.setClearColor(m[0]<<16|m[1]<<8|m[2],1)}else t.setClearColor(this.night?Op.dark:Op.light,1);this.open&&t.setClearColor(0,0),t.clear(),this.player.group.visible=this.mode==="body",this.pet.group.visible=this.pet.on&&this.mode==="body",a.visible=this.armed||this.mode!=="body"&&!this.left;let c=this.shield;c.group.visible=c.on&&l,s.clearViewOffset(),s.aspect=i/r;let h=m=>{a.matrix.copy(ur(m)),a.matrixWorldNeedsUpdate=!0},u=m=>{let g=o?.[m]||{},_=g.translation||[0,0,0],v=g.rotation||[0,0,0],M=g.scale||[1,1,1];return we.chain(we.move(_[0]/16,_[1]/16,_[2]/16),we.rot(...v),we.scale(...M),we.move(-.5,-.5,-.5),we.scale(rn))},d=Math.max(0,(e-this.swung)/ac),f=d>=1?0:d,p=Math.max(80,r-this.pad),x=(m,g)=>{let _=-this.az*Math.PI/180,v=this.el*Math.PI/180,M=g/this.zoom;s.fov=28,s.aspect=i/p,s.setViewOffset(i,p,0,0,i,r),s.near=Math.max(.02,M*.02),s.far=M*10+200;let w=new V(Math.sin(_)*Math.cos(v),Math.sin(v),Math.cos(_)*Math.cos(v)).multiplyScalar(M);s.position.set(...m).add(w),s.up.set(0,1,0),s.lookAt(...m),s.updateMatrixWorld();let S=2*M*Math.tan(14*Math.PI/180),b=s.matrixWorld.elements;s.position.addScaledVector(new V(b[0],b[1],b[2]),-this.pan[0]*S).addScaledVector(new V(b[4],b[5],b[6]),this.pan[1]*S),s.updateProjectionMatrix()};if(this.mode==="free")this.light(!1),h(we.id()),x(this.mid,this.size()),this.draw(s);else if(this.mode==="body"){this.light(!0);let m=this.az+32,{D:g,AIM:_,UP:v,SIDE:M}=Tv,w=g/Math.min(1,i/p/1.1),S=[this.az,this.el];this.pet.on&&this.pet.stand(this.age,this.pose||"stand",we.chain(we.move(this.by[0],0,this.by[1]),we.rot(0,this.by[2]+m,0))),h(we.chain(we.rot(0,m,0),this.player.hold(this.age,f,0,this.armed,c.guard),u("thirdperson_righthand"))),c.on&&c.at(we.chain(we.rot(0,m,0),this.player.off,c.third(c.guard))),this.player.group.rotation.y=m*Math.PI/180,[this.az,this.el]=[148,v],x([0,_,0],w),[this.az,this.el]=S,s.setViewOffset(i,p,-M(i)*p/2,0,i,r),s.updateMatrixWorld(),this.open&&this.land.fit(s),t.render(this.scape,s),this.draw(s)}else if(this.mode==="hand"){this.light(!0);let[m,g]=this.turned,[_,v]=this.lag;h(we.chain(we.rot((g-v)*.1,0,0),we.rot(0,(m-_)*.1,0),Dp(f),u("firstperson_righthand"))),c.on&&c.at(we.chain(we.rot((g-v)*.1,0,0),we.rot(0,(m-_)*.1,0),c.first(c.guard))),s.fov=70,s.near=.02,s.far=80;let M=Math.max(i,p*16/9);s.setViewOffset(M,p,this.left?0:M-i,0,i,r),s.aspect=M/p,s.updateProjectionMatrix(),s.position.set(0,1.62,0),s.rotation.set(-g*Math.PI/180,-m*Math.PI/180,0,"YXZ"),s.updateMatrixWorld(),t.render(this.scape,s),t.clearDepth(),s.position.set(0,0,0),s.rotation.set(0,0,0,"XYZ"),s.updateMatrixWorld(),this.draw(s)}else{this.light(!1),h(we.chain(we.scale(16),u("gui")));let m=8*1.12,g=this.flat;g.left=g.bottom=-m,g.right=g.top=m,g.updateProjectionMatrix();let _=Math.round(Math.min(i*.62,p*.58)),v=54,M=Math.round((i-_)/2),w=Math.round(r-p*.5-_*.4);t.setScissorTest(!0);let S=(b,y,R)=>{let A=Math.max(2,Math.round(R/18));for(let[P,D]of[[0,12106948],[A,3816772]])t.setScissor(b+P,y+P,R-P*2,R-P*2),t.setClearColor(D,1),t.clear();t.setViewport(b,y,R,R),this.draw(g)};S(M,w,_),S(Math.round((i-v)/2),Math.max(this.pad+4,w-v-18),v),t.setScissorTest(!1)}this.dirty=!1}};var Lv="grug.myskin.v1",Dv=/^data:image\/png;base64,([A-Za-z0-9+/]{40,4000000}={0,2})$/,kv=()=>{try{return localStorage.getItem(Lv)}catch{return null}};function Nv(n){let e=typeof n=="string"&&Dv.exec(n);if(!e)return 0;try{let t=atob(e[1].slice(0,32)),i=r=>(t.charCodeAt(r)<<24|t.charCodeAt(r+1)<<16|t.charCodeAt(r+2)<<8|t.charCodeAt(r+3))>>>0;return t.startsWith(`\x89PNG\r

`)&&atob(n.slice(-24)).includes("IEND")&&i(16)===i(20)&&[64,128,256,512,1024].includes(i(16))?i(16):0}catch{return 0}}async function Bp(n,e,t){let i=new Image;i.src=n,await i.decode();let r=i.naturalWidth,s=document.createElement("canvas");s.width=s.height=r;let a=s.getContext("2d",{willReadFrequently:!0});a.drawImage(i,0,0);let o=a.getImageData(0,0,r,r).data,l=0;for(let c=3;c<o.length;c+=4)o[c]&&l++;if(l<o.length/40)throw new Error("an empty skin");return{px:o,size:r,slim:e,mine:t}}var zp;async function Gp(n){let e=kv();if(e===zp)return null;zp=e;let t=null;try{t=JSON.parse(e)}catch{}if(t&&t.v===1&&Nv(t.png))try{return await Bp(t.png,t.slim===!0,!0)}catch{}return Bp(n,!1,!1)}var $t=null,mr=n=>{let e=$t;e&&($t=null,e.box.remove(),e.btn.setAttribute("aria-expanded","false"),n&&e.btn.focus({preventScroll:!0}))};addEventListener("pointerdown",n=>{$t&&!$t.box.contains(n.target)&&!$t.btn.contains(n.target)&&mr()},!0);addEventListener("resize",()=>mr());addEventListener("scroll",n=>{$t&&!$t.box.contains(n.target)&&requestAnimationFrame(Uv)},!0);function Uv(){if(!$t)return;$t.btn.isConnected||($t.btn=document.querySelector(`[data-f="${CSS.escape($t.btn.dataset.f)}"]`)||$t.btn);let n=$t.btn.getBoundingClientRect();Math.abs(n.left-$t.x)+Math.abs(n.top-$t.y)>6&&mr()}function wu(n,e,t){if($t?.btn===n)return mr(!0);mr(),e.setAttribute("popover","manual"),n.closest(".tm").append(e);try{e.showPopover()}catch{}let i=n.getBoundingClientRect(),r=Math.min(innerWidth-16,Math.max(i.width,e.offsetWidth));e.style.width=r+"px";let s=e.offsetHeight,a=innerHeight-i.bottom<s+16&&i.top>innerHeight-i.bottom;e.style.left=Math.max(8,Math.min(innerWidth-r-8,i.right-r))+"px",e.style.top=Math.max(8,a?i.top-s-8:Math.min(innerHeight-s-8,i.bottom+8))+"px",$t={btn:n,box:e,x:i.left,y:i.top},n.setAttribute("aria-expanded","true"),t.focus({preventScroll:!0}),e.addEventListener("keydown",o=>{o.key==="Escape"&&(o.stopPropagation(),o.preventDefault(),mr(!0))})}function yu(n,e,t,i,r,{cols:s=1,key:a=e}={}){let o=(h,u)=>[...h.pic?[n("i",{class:"tm-m-pic"},h.pic())]:[],n("span",{},h.label,...u&&h.note?[n("small",{},h.note)]:[])],l=n("button",{type:"button",class:"tm-menu","aria-haspopup":"listbox","aria-expanded":"false","aria-label":`${e}: ${t[i]?.label||""}`,"data-f":a,onclick:()=>c(),onkeydown:h=>{(h.key==="ArrowDown"||h.key==="ArrowUp")&&(h.preventDefault(),c())}},...o(t[i]||t[0]),n("b",{class:"tm-m-arrow"}));function c(){let h=t.map((x,m)=>n("button",{type:"button",role:"option",class:"tm-m-one",tabindex:"-1","aria-selected":String(m===i),onclick:()=>{mr(!0),r(m)}},...o(x,!0))),u=n("div",{class:"tm-m-box"+(t[0].pic?" has-pics":""),role:"listbox","aria-label":e,style:`--cols:${s}`},...h);wu(l,u,h[i]||h[0]);let d="",f=0,p=x=>h[Math.max(0,Math.min(h.length-1,x))].focus();u.addEventListener("keydown",x=>{let m=h.indexOf(document.activeElement),g={ArrowDown:s,ArrowUp:-s,ArrowRight:1,ArrowLeft:-1}[x.key];if(g)p(m+g);else if(x.key==="Home")p(0);else if(x.key==="End")p(h.length);else{if(x.key==="Tab")return mr(!0);if(x.key.length===1&&x.key!==" "){d=x.timeStamp-f<700?d+x.key:x.key,f=x.timeStamp;let _=t.findIndex(v=>v.label.toLowerCase().startsWith(d.toLowerCase()));_>=0&&p(_)}else return}x.preventDefault()})}return l}var Ov=n=>{let[e,t,i]=[1,3,5].map(a=>parseInt(n.slice(a,a+2),16)/255),r=Math.max(e,t,i),s=r-Math.min(e,t,i);return[s?(r===e?((t-i)/s+6)%6:r===t?(i-e)/s+2:(e-t)/s+4)*60:0,r?s/r:0,r]},hc=(n,e,t)=>"#"+[5,3,1].map(i=>{let r=(i+n/60)%6;return Math.round(255*(t-t*e*Math.max(0,Math.min(r,4-r,1)))).toString(16).padStart(2,"0")}).join(""),uc=n=>Math.max(0,Math.min(1,n));function Vp(n,e,t,i,r,s){let a=n("button",{type:"button",class:i.class,title:"Any color","aria-label":`${e}: any color`,"aria-haspopup":"dialog","aria-expanded":"false",style:i.style,"data-f":s,onclick:()=>o()},...i.inside);function o(){let[l,c,h]=Ov(t||"#3cf0ff"),u=t,d=n("i",{}),f=n("div",{class:"tm-c-field",tabindex:"0",role:"slider","aria-label":`${e}: strength and brightness`},d),p=n("input",{type:"range",class:"g-range tm-c-hue",min:0,max:359,step:1,value:Math.round(l),"aria-label":`${e}: hue`}),x=n("div",{class:"tm-c-box",role:"dialog","aria-label":e},f,p),m=()=>{let v=hc(l,c,h);f.style.backgroundColor=hc(l,1,1),d.style.cssText=`left:${c*100}%;top:${(1-h)*100}%;background:${v}`,f.setAttribute("aria-valuetext",v),f.setAttribute("aria-valuenow",Math.round(h*100)),p.style.setProperty("--thumb",hc(l,1,1))},g=()=>{let v=hc(l,c,h);v!==u&&r(u=v,!0)},_=v=>{let M=f.getBoundingClientRect();c=uc((v.clientX-M.left)/M.width),h=1-uc((v.clientY-M.top)/M.height),m()};f.addEventListener("pointerdown",v=>{f.setPointerCapture(v.pointerId),_(v)}),f.addEventListener("pointermove",v=>{f.hasPointerCapture(v.pointerId)&&_(v)}),f.addEventListener("pointerup",g),f.addEventListener("keydown",v=>{let M={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[v.key];M&&(v.preventDefault(),c=uc(c+M[0]*.05),h=uc(h+M[1]*.05),m())}),f.addEventListener("keyup",g),p.addEventListener("input",()=>{l=+p.value,m()}),p.addEventListener("change",g),m(),wu(a,x,f)}return a}function Hp({el:n,round:e,root:t,tab:i,on:r,calm:s}){let a=h=>t.querySelector(h),o={};function l(h,u){let d=h.clientHeight-parseFloat(getComputedStyle(h).paddingTop)-2,f=h.clientWidth;if(d<60)return;let p=[],x=null,m=0,g=(P,D)=>{(!x||m+D>d)&&(p.push(x=n("div",{class:"tm-page"})),m=0),x.append(P),m+=D},_=h.querySelector(".tm-designs"),v=0,M=0,w=1;if(_){let P=[..._.children],D=P[0].offsetTop,L=P.findIndex(F=>F.offsetTop>D);M=(L>0?P[L].offsetTop:D+P[0].offsetHeight+8)-D,w=Math.max(1,Math.round((d+8)/M)),M=Math.min(M*1.2,(d+8)/w),v=w*(L>0?L:P.length)}u=u.flatMap(P=>{let D=P.querySelector(".tm-seg"),L=P.querySelector(".tm-name");if(!D||P.offsetHeight<=d||L.querySelector("button"))return[P];let F=[...D.children],q=F.map(X=>X.offsetTop),$=[...new Set(q)],B=$[1]-$[0],Z=Math.max(1,Math.floor((d-P.offsetHeight+D.offsetHeight+5)/B));return!(B>0)||$.length<=Z?[P]:Array.from({length:Math.ceil($.length/Z)},(X,te)=>{let le=P.cloneNode(),ge=D.cloneNode();return ge.append(...F.filter((Le,K)=>Math.floor($.indexOf(q[K])/Z)===te)),le.append(L.cloneNode(!0),ge),le})}),h.append(...u);let S=new Map(u.map(P=>[P,P.offsetHeight]));for(let P of u)if(P===_){let D=[..._.children];for(let L=0;L<D.length;L+=v){let F=n("div",{class:_.className,style:`grid-auto-rows:${M-8}px`},...D.slice(L,L+v));x=null,g(F,Math.ceil(Math.min(v,D.length-L)/(v/w))*M)}}else g(P,S.get(P));h.replaceChildren(...p);let b=p.length,y=p.findIndex(P=>P.querySelector(".tm-design[aria-pressed=true]")),R=Math.min(b-1,o[i()]??=Math.max(0,y));h.scrollTo({left:R*f,behavior:"instant"});let A=P=>h.scrollTo({left:Math.max(0,Math.min(b-1,P))*f,behavior:s?"instant":"smooth"});b>1&&a(".tm-dots").replaceChildren(e("arrow_left","Previous page",()=>A(o[i()]-1)),b>9?n("b",{class:"tm-count g-num"},`${R+1} / ${b}`):n("span",{},...p.map((P,D)=>n("button",{type:"button",onclick:()=>A(D),"aria-label":`Page ${D+1} of ${b}`,"aria-current":String(D===R),tabindex:"-1"}))),e("arrow_right","Next page",()=>A(o[i()]+1)))}function c(){let h=a(".tm-body"),u=Math.round(h.scrollLeft/Math.max(1,h.clientWidth));if(!r()||u===o[i()])return;o[i()]=u;let d=a(".tm-count");d&&(d.textContent=d.textContent.replace(/^\d+/,u+1)),[...a(".tm-dots").querySelectorAll("span button")].forEach((f,p)=>f.setAttribute("aria-current",String(p===u)))}return{pages:o,deal:l,turned:c}}var Eu=n=>(n/=255)<=.04045?n/12.92:((n+.055)/1.055)**2.4,Tu=n=>Math.round(255*Math.min(1,Math.max(0,n<=.0031308?n*12.92:1.055*n**.4166666666666667-.055))),Au=([n,e,t])=>{n=Eu(n),e=Eu(e),t=Eu(t);let i=Math.cbrt(.4122214708*n+.5363325363*e+.0514459929*t),r=Math.cbrt(.2119034982*n+.6806995451*e+.1073969566*t),s=Math.cbrt(.0883024619*n+.2817188376*e+.6299787005*t);return[.2104542553*i+.793617785*r-.0040720468*s,1.9779984951*i-2.428592205*r+.4505937099*s,.0259040371*i+.7827717662*r-.808675766*s]},Ru=([n,e,t])=>{let i=(n+.3963377774*e+.2158037573*t)**3,r=(n-.1055613458*e-.0638541728*t)**3,s=(n-.0894841775*e-1.291485548*t)**3;return[Tu(4.0767416621*i-3.3077115913*r+.2309699292*s),Tu(-1.2684380046*i+2.6097574011*r-.3413193965*s),Tu(-.0041960863*i-.7034186147*r+1.707614701*s)]};var Se=(n,e,t=0)=>{let i=Math.imul(n+101,2654435761)^Math.imul(e+211,2246822519)^Math.imul(t+7,3266489917);return i=Math.imul(i^i>>>15,739982445),i^=i>>>13,i=Math.imul(i,695872825),((i^i>>>16)>>>0)/4294967296},Fv=(n,e,t,i)=>{let r=Math.hypot(n,e),s=Math.atan2(e,n),a=t-s;for(;a>Math.PI;)a-=2*Math.PI;for(;a<-Math.PI;)a+=2*Math.PI;let o=s+Math.max(-i,Math.min(i,a));return[Math.cos(o)*r,Math.sin(o)*r]};function Ua(n,{L:e,pop:t=1.25,span:i=1,min:r=0}={}){let[s,a,o]=Au(n);s=e??Math.min(.74,Math.max(.42,s+.04));let l=Math.hypot(a,o),c=l>.012?Math.max(t,r/l):1,h=[-.38,-.33,-.27,-.19,-.115,-.045,.04,.135,.25].map((u,d)=>{let f=d-2,p=f<3?(3-f)/3:0,x=f>3?(f-3)/3:0,[m,g]=Fv(a*c,o*c,p?-1.25:1.75,p?.42*Math.min(1.35,p):.3*x),_=1+p*.1-x*.35;return Ru([Math.min(.97,Math.max(d<2?.1:.13,s+u*i)),m*_+p*.012,g*_-p*.03+x*.012])});return{C:h,mid:h[6]}}var ut=(n,e)=>n.C[Math.max(0,Math.min(8,Math.round(e)+2))],W=(n,e,t)=>[n,Math.max(0,Math.min(6,e)),t],qr=n=>n==="up"?1:n==="down"?-2:n==="east"||n==="west"?-.4:0,Bv=!0;var dc=(n,e,t,i)=>Bv?(n.includes("u")&&e<i?-1.4:0)+(n.includes("d")&&e>=t-i?-1.1:0):0,Ht=(n,e)=>n===0?1:e>1&&n===1?.45:0,Gn=(n,{seed:e=1,joint:t="ud"}={})=>(i,r,s,a,o,l)=>{if(i==="up"||i==="down"){let g=Math.max(Math.abs(r+.5-a/2),Math.abs(s+.5-o/2));return W(n,3.4+qr(i)-(Math.floor(g)%2?1.3:0))}let c=i==="east"?17:i==="west"?31:i==="north"?47:0,h=(r+.5)/a,u=(5+Math.floor(Se(r+c,3,e)*6))*l,d=Math.floor((s+Se(r+c,9,e)*9*l)/u),f=Se(r+c,d,e+1),p=(l===1?r===0?4.5:r===a-1?1.9:3.5:4.7-2.6*h**1.25)+qr(i)+dc(t,s,o,l);l===1?p+=f>.72?.9:f<.3?-1.1:0:(p+=f>.76?.8:f<.26?-1.2:f<.42?-.45:0,r===0&&(p+=.8));let x=(Math.floor(Se(1+c,1,e)*(o/l-6))+3)*l,m=l===1?a>>1:1+Math.floor(Se(c,2,e)*(a-4));if(l===1)a>2&&r===m&&(s===x||s===x+1)&&(p=.8+(s===x?0:1));else{let g=r-m,_=s-x;g>=0&&g<3&&_>=0&&_<4?p=g===1&&(_===1||_===2)?.4:g===0||_===0?1.8:3:g>=-1&&g<4&&(_===-1||_===4)&&(p+=.8)}return W(n,p)};var U=(n,{glint:e=!0,soft:t=0,seed:i=3}={})=>(r,s,a,o,l,c)=>{if(r==="up")return W(n,c===1?5-(s===o-1||a===0?1:0)+(s===1&&a===l-1?1:0):4.6+Ht(l-1-a,c)*1.2-Ht(o-1-s,c)-Ht(a,c)*.8+(Se(s>>1,a,i)>.85?.7:0));if(r==="down")return W(n,1+Ht(s,c)*.6);let h=3.6+qr(r);if(c===1)return a===0?h+=1.7:a===l-1&&l>1&&(h-=1.9),s===0?h+=.8:s===o-1&&(h-=1.1),o>3&&l>3&&(h+=s>0&&s<o-1&&a>0&&a<l-1?s+a<(o+l)/2-1?.7:-.5:0),e&&s===Math.min(1,o-1)&&a===Math.min(1,l-1)&&o>2&&(h=6),W(n,h-t);if(h+=Ht(a,c)*1.9-(l>2?Ht(l-1-a,c)*2:0)+Ht(s,c)*.9-Ht(o-1-s,c)*1.1+(s+a<(o+l)*.42?.4:-.35),o>=10&&l>=10){let u=Math.min(s,a,o-1-s,l-1-a);u===3&&(h=s===3||a===3?1.6:2.2),u===4&&(h=a===l-5||s===o-5?5.2:3.4),u<2&&Math.min(s,o-1-s)<3&&Math.min(a,l-1-a)<3&&(h+=.3)}else l>3&&Se(s>>1,a,i)>.9&&(h+=.7);return e&&o>5&&(a===1&&(s===2||s===3)&&(h=6),a===2&&s===2&&(h=5.6)),W(n,h-t)},We=(n,{seed:e=4,joint:t="",band:i=9,groove:r=!1,dark:s=0}={})=>(a,o,l,c,h,u)=>{if(a==="up")return W(n,5);if(a==="down")return W(n,1);let d=i*u,f=((l*.5+o)%d+d)%d/u,p=3+(f<1.5?1.7:f<3?.8:f>i-2?-.9:0)+qr(a)-s+dc(t,l,h,u);return u===1?Se(o,l,e)>.93&&(p+=1):(Se(o>>2,l,e)>.93&&(p+=.8),Se(o,l>>2,e+9)>.965&&(p-=.9)),r&&(o<u?p=u===1?1.2:o?2:.6:o>=c-u&&(p=u===1?4.4:o===c-1?5.2:3.6)),W(n,p)},ri=(n,{seed:e=5,joint:t="",fall:i}={})=>(r,s,a,o,l,c)=>{if(r==="up")return W(n,4.6+(Se(s>>c-1,a,e)>.7?.9:0));if(r==="down")return W(n,.8);let h=i?i((a+.5)/c)+qr(r):2.9+qr(r)+Ht(a,c)*1.7-Ht(l-1-a,c)*1.4;if(h+=dc(t,a,l,c),c===1){let f=Se(s>>1,a>>1,e);return W(n,h+(f>.68?.7:f<.3?-.7:0))}let u=s+((a/3|0)%2?2:0);if(Se(u/4|0,a/3|0,e)>.45){let f=u%4,p=a%3;h+=f===0&&p===0?-.9:f===2&&p===2||f===1&&p===2?.8:f===1&&p===0?-.5:0}return W(n,h)},Tn=(n,{light:e=.9}={})=>(t,i,r,s,a,o)=>{let l=t==="up"?.6:t==="down"?-1.2:t==="east"||t==="west"?-.4:0;if(o===1||s<5){let p=i+r,x=(s+a)/2-1,m=p<x?4.3:p>x+.6?1.8:3.2;return i===0&&r===0&&(m=5.6),i===s-1&&r===a-1&&(m=4.6),s>2&&i===Math.floor(s/3)&&r===Math.floor(a/3)&&(m=6),W(n,m+l,e)}let c=Math.min(i,r,s-1-i,a-1-r),h=r===Math.min(i,r,s-1-i,a-1-r),u=i===Math.min(i,r,s-1-i,a-1-r),d=s>>2,f=c<d?h&&u?5.6:h?4.8:u?4.2:r>a/2&&i>s/2&&a-1-r===s-1-i?2.6:r===a-1-c?1.2:1.9:i+r<(s+a)/2-1?3.9:2.9;return c===d&&i===d&&r===d&&(f=6),c===d&&i===d+1&&r===d&&(f=5.5),i===s-1-d&&r===a-1-d&&(f=4.8),W(n,f+l,e)},gr=(n,{seed:e=6,joint:t="",chips:i=.05,bare:r}={})=>(s,a,o,l,c,h)=>{let u=3.4+qr(s)+dc(t,o,c,h)+Ht(a,h)*1.1-Ht(l-1-a,h)*1.2+Ht(o,h)*.9,d=a/h,f=o/h;l>3*h&&a===(h===1?1:2)&&o>1&&f<c/h*.6&&(u=5.3),h>1&&l>6&&a===3&&o>3&&f<c/h*.4&&(u+=.8);let p=a===0||o===0||a===l-1;return r&&p&&Se(a>>h-1,o>>h-1,e)<i*3?W(r,4.5):r&&h>1&&(a===1||o===1)&&Se(a-1>>1,o-1>>1,e)<i*1.6?W(r,2):W(n,u+(Se(a,o,e+1)>(h===1?.9:.98)?-.8:0))},Cu=n=>{let e=n.length,t=n[0].length,i=(s,a)=>s<0||a<0||s>=t||a>=e?0:n[a][s],r=Array.from({length:e*2},()=>new Array(t*2));for(let s=0;s<e;s++)for(let a=0;a<t;a++){let o=i(a,s),l=i(a,s-1),c=i(a+1,s),h=i(a-1,s),u=i(a,s+1);r[s*2][a*2]=h===l&&h!==u&&l!==c?l:o,r[s*2][a*2+1]=l===c&&l!==h&&c!==u?c:o,r[s*2+1][a*2]=u===h&&u!==c&&h!==l?h:o,r[s*2+1][a*2+1]=c===u&&c!==l&&u!==h?u:o}return r},fc=(n,e)=>{let t=n.map(i=>[...i].map(r=>r==="#"?1:0));return e===1?t:Cu(t)};var sn=(n,e)=>({1:n.split("|"),2:e.split("|")}),ks=[sn("#.#|##.|#..|##.|#.#","##...#|##..##|##.##.|####..|###...|####..|##.##.|##..##|##...#|##...."),sn("##.|#.#|##.|#.#|##.","##....|####..|##.##.|##..##|####..|####..|##.##.|##..##|##.##.|####.."),sn("#.#|#.#|###|#.#|#.#","##..##|##..##|##..##|###.##|######|##.###|##..##|##..##|##..##|##..##"),sn("##.|#.#|##.|#..|#..","##....|####..|##.##.|##..##|##.##.|####..|##....|##....|##....|##...."),sn("###|#..|##.|#..|#..","##..##|##.##.|####..|##..##|##.##.|####..|##....|##....|##....|##...."),sn("#.#|#.#|.#.|#.#|#.#","##..##|##..##|.#..#.|.####.|..##..|..##..|.####.|.#..#.|##..##|##..##"),sn("#..|##.|#.#|##.|#..","##....|##....|####..|##.##.|##..##|##..##|##.##.|####..|##....|##...."),sn("#.#|###|#.#|#.#|#.#","##..##|###.##|######|##.#.#|##..##|##..##|##..##|##..##|##..##|##..##"),sn("##.|#.#|##.|##.|#.#","####..|##.##.|##..##|##.##.|####..|###...|####..|##.##.|##..##|##...#"),sn("###|#..|###|#..|###","######|#####.|##....|##....|####..|####..|##....|##....|#####.|######")],Wp=[sn("#.#|##.|#.#","##..##|##.##.|####..|####..|##.##.|##..##"),sn("#.#|.#.|#.#","##..##|.#..#.|..##..|..##..|.#..#.|##..##"),sn("###|.#.|#.#","######|..##..|..##..|.####.|##..##|#....#"),sn("##.|#.#|##.","####..|##.##.|##..#.|####..|##.##.|#####."),sn("#.#|###|#.#","##..##|##..##|###.##|##.###|##..##|##..##")],ka=Wp,Na=(n,e)=>sn(n,e),Pu=[ka[0],ka[3],ka[4],Na("##.|##.|#..","####..|##.##.|##.##.|####..|##....|##...."),Na("###|##.|#..","##..##|##.##.|####..|##.##.|####..|##...."),ka[1],Na("#..|##.|#..","##....|####..|##.##.|##.##.|####..|##...."),ka[2],Na("##.|##.|#.#","####..|##.##.|####..|####..|##.##.|##..##"),Na("###|##.|###","######|##....|####..|####..|##....|######")],Ns="abcdefghij";var Xp=72,u3=Array.from({length:Xp},(n,e)=>{let t=(e+.5)/Xp,i=e*2.399963,r=Math.sqrt(t);return[r*Math.cos(i),r*Math.sin(i),Math.sqrt(1-t)]});var Yp=n=>[1,3,5].map(e=>parseInt(n.slice(e,e+2),16)),br={gold:{c:[246.55,213.9,144.15],L:.7,pop:1.35,min:.11},bronze:{c:[204.88,165.39,115.28],L:.62,pop:1.5,min:.1},brass:{c:[205,178,96],L:.68,pop:1.05,min:.1},copper:{c:[204,128,92],L:.61,pop:1.25,min:.11},steel:{c:[160,168,182],L:.64,pop:1.3,min:.022},silver:{c:[206,214,228],L:.74,pop:1.2,min:.022,span:.95},dark:{c:[84,86,102],L:.43,pop:1.3,min:.03,span:1.05},rose:{c:[226,168,156],L:.7,pop:1.3,min:.07}},_r={blued:{c:[89.84,97.81,120.78],L:.56,pop:1.9,min:.05,span:1.15},steel:{c:[150,160,176],L:.63,pop:1.3,min:.025,span:1.15},bright:{c:[196,208,222],L:.72,pop:1.2,min:.025,span:1.05},black:{c:[81.42,79.4,77.19],L:.47,pop:1.5,span:1.2},damask:{c:[132,134,146],L:.55,pop:1.4,min:.02,span:1.2},bronze:{c:[196,150,92],L:.62,pop:1.3,min:.09,span:1.1},gold:{c:[240,204,120],L:.72,pop:1.2,min:.11,span:1.1},frost:{c:[140,196,220],L:.72,pop:1.3,min:.06,span:1.1},violet:{c:[112,88,150],L:.52,pop:1.4,min:.09,span:1.15},crimson:{c:[140,60,66],L:.5,pop:1.3,min:.1,span:1.15},jade:{c:[92,156,120],L:.6,pop:1.3,min:.08,span:1.1}},pc={purple:{c:[70.9,45.21,89.39],L:.47,pop:1.5,min:.09},green:{c:[48.25,73.11,51.43],L:.46,pop:1.6,min:.09},red:{c:[136.9,36.56,30.99],L:.47,pop:1.4,min:.14},blue:{c:[44,76,122],L:.48,pop:1.5,min:.09},teal:{c:[38,98,98],L:.5,pop:1.5,min:.08},brown:{c:[112,72,42],L:.47,pop:1.4,min:.07},tan:{c:[168,118,70],L:.6,pop:1.3,min:.08},black:{c:[52,48,56],L:.37,pop:1.3,min:.018},white:{c:[214,204,184],L:.76,pop:1.2,min:.03},oxblood:{c:[96,32,34],L:.4,pop:1.4,min:.11}},vr={cherry:{c:[124,65.7,39.88],L:.5,pop:1.35,min:.08},ebony:{c:[40.28,30.43,24.59],L:.4,pop:1.3},ash:{c:[179.64,137.32,97.71],L:.62,pop:1.3,min:.07},oak:{c:[146,104,60],L:.56,pop:1.3,min:.08},walnut:{c:[98,64,42],L:.46,pop:1.35,min:.06},birch:{c:[206,184,146],L:.74,pop:1.2,min:.05},driftwood:{c:[139,129,117],L:.6,pop:1.3,min:.018}},Us={turquoise:{c:[31.63,135.67,132.94],L:.66,pop:1.5,min:.13,light:{L:.82,pop:1.5,min:.12,span:.7}},emerald:{c:[22.94,120.97,66.97],L:.64,pop:1.6,min:.15,light:{mid:1,L:.82,pop:1.3,min:.15,span:.7}},ruby:{c:[149.97,23.58,37.76],L:.55,pop:1.4,min:.17,light:{mid:1,L:.7,pop:1.3,min:.17,span:.8}},sapphire:{c:[40,88,190],L:.56,pop:1.3,min:.16,light:{mid:1,L:.76,pop:1.1,min:.12,span:.75}},amethyst:{c:[122,52,180],L:.56,pop:1.3,min:.16,light:{mid:1,L:.75,pop:1.1,min:.14,span:.75}},amber:{c:[214,134,32],L:.68,pop:1.25,min:.14,light:{mid:1,L:.82,pop:1.1,min:.14,span:.7}},moonstone:{c:[176,206,232],L:.78,pop:1.3,min:.05,light:{mid:1,L:.88,pop:1.2,min:.05,span:.6}},rose:{c:[222,84,140],L:.64,pop:1.3,min:.16,light:{mid:1,L:.78,pop:1.1,min:.14,span:.7}}},Oa={pink:{c:[200.55,104.14,140.65],L:.62,pop:1.35,min:.16},teal:{c:[40.25,129.67,125.28],L:.56,pop:1.4,min:.1},red:{c:[188,48,44],L:.56,pop:1.25,min:.17},yellow:{c:[230,178,46],L:.74,pop:1.1,min:.14},blue:{c:[46,100,186],L:.56,pop:1.25,min:.14},green:{c:[66,134,72],L:.56,pop:1.3,min:.12},orange:{c:[226,116,40],L:.66,pop:1.15,min:.15},white:{c:[224,222,214],L:.8,pop:1,min:.012,span:.9},lilac:{c:[160,122,200],L:.64,pop:1.2,min:.11}},Mr={granite:{c:[128,126,130],L:.6,pop:1.2,min:.012,span:1.05},flint:{c:[72,76,84],L:.46,pop:1.4,min:.02,span:1.2},obsidian:{c:[46,34,62],L:.38,pop:1.5,min:.05,span:1.25},sandstone:{c:[204,172,120],L:.72,pop:1.1,min:.05},slate:{c:[84,104,124],L:.54,pop:1.3,min:.03,span:1.1},moss:{c:[98,116,88],L:.56,pop:1.3,min:.04,span:1.05},bone:{c:[222,210,182],L:.8,pop:1.1,min:.035,span:1.05},redstone:{c:[150,84,70],L:.54,pop:1.2,min:.06,span:1.1}},Iu={red:{c:[186,44,48],L:.54,pop:1.2,min:.15},blue:{c:[52,92,170],L:.54,pop:1.2,min:.12},green:{c:[72,124,70],L:.55,pop:1.2,min:.1},gold:{c:[222,172,60],L:.75,pop:1.05,min:.12},white:{c:[226,220,208],L:.84,pop:1,min:.012},black:{c:[54,50,60],L:.38,pop:1.2,min:.015},purple:{c:[112,66,150],L:.5,pop:1.25,min:.12},orange:{c:[216,112,48],L:.66,pop:1.1,min:.13},pink:{c:[222,128,158],L:.73,pop:1.1,min:.1},linen:{c:[196,172,132],L:.74,pop:1.05,min:.045}};var xr={metal:br,blade:_r,leather:pc,wood:vr,gem:Us,paint:Oa,stone:Mr,cloth:Iu},se=(...n)=>globalThis.onMat?globalThis.onMat(qp(...n)):qp(...n),qp=(n,e,t={})=>{let i=xr[n][e]||{...Object.values(xr[n])[0],c:Yp(e)},{c:r,light:s,...a}=i;return Ua(r,{...a,...t})},Yr=(n,e={})=>{let t=Us[n]||{...Us.ruby,c:Yp(n)},{mid:i,...r}=t.light;return Ua(i?se("gem",n).mid:t.c,{...r,...e})};var $p=(n,e)=>{let t=Math.max(0,Math.min(1,e))*(n.length-1),i=Math.min(n.length-2,Math.floor(t+1e-9)),r=t-i;return Array.isArray(n[0])?n[i].map((s,a)=>s+(n[i+1][a]-s)*r):n[i]+(n[i+1]-n[i])*r},zv=[[-.1286,.1714],[-.126,.1689],[-.1234,.1664],[-.1197,.1627],[-.1146,.1577],[-.1095,.1527],[-.1058,.1489],[-.1023,.1453],[-.0995,.1422],[-.098,.1403],[-.0965,.1384],[-.095,.1365],[-.0935,.1346],[-.0927,.1334],[-.0921,.1322],[-.0915,.1311],[-.0909,.13],[-.0914,.1298],[-.0935,.1313],[-.0956,.1327],[-.0977,.1341],[-.0998,.1356],[-.105,.1398],[-.1104,.1444],[-.1159,.1489],[-.1214,.1535],[-.1269,.1581],[-.1349,.165],[-.1429,.1719],[-.1508,.1788],[-.1588,.1857],[-.1671,.193],[-.1772,.2021],[-.1872,.2112],[-.1973,.2203],[-.2073,.2294],[-.2183,.2395],[-.2313,.252],[-.2443,.2644],[-.2573,.2769],[-.271,.29],[-.2865,.3051],[-.302,.3201],[-.3175,.3352],[-.333,.3502],[-.3485,.365],[-.364,.3797],[-.3795,.3944],[-.3949,.4089],[-.4096,.422],[-.4242,.4351],[-.4389,.4478],[-.4536,.4604],[-.4683,.4729],[-.4829,.4854],[-.4976,.498],[-.4756,.4756],[-.4425,.4425],[-.4084,.4084],[-.3743,.3743],[-.3296,.3296],[-.2772,.2772],[-.2248,.2248],[-.1572,.1572],[0,0]],Gv=[0,.1168,.1974,.2664,.3289,.3877,.4376,.4874,.5345,.574,.6135,.6531,.6869,.7167,.7466,.7764,.8062,.8276,.848,.8683,.8887,.9091,.9244,.9352,.946,.9568,.9675,.9783,.9891,.992,.9931,.9942,.9953,.9964,.9975,.9986,.9997,.9989,.9974,.9959,.9945,.993,.9915,.99,.9886,.9871,.9856,.9842,.9827,.9812,.9798,.9783,.9768,.9753,.9739,.9724,.9709,.9695,.968,.9665,.9651,.9636,.9621,.9606,.9592,.9577,.9562,.9548,.9519],Vv=n=>$p(zv,n),Hv=n=>$p(Gv,n),Lu={battle:Vv,crescent:n=>{let e=.13+.37*Math.sin(Math.min(1,n/.82)*Math.PI/2)**2.6,t=n>.82?Math.sqrt(Math.max(0,1-((n-.82)/.18)**2)):1;return[-e*t,e*t]},bearded:n=>{let e=n>.88?Math.sqrt(Math.max(0,1-((n-.88)/.12)**2)):1,t=.2+.1*n*n;return[-(n<.34?.16:.16+.34*Math.min(1,(n-.34)/.16)**.7)*(n>.88?.35+.65*e:1),t*(n>.88?.5+.5*e:1)]},broad:n=>{let e=.17+.3*n**1.5,t=n>.86?1-.3*((n-.86)/.14)**2:1;return[-e*t,e*t]},winged:n=>{let e=.15+.1*n,t=n>.5?((n-.5)/.5)**1.3*.28:0,i=n>.9?Math.sqrt(Math.max(0,1-((n-.9)/.1)**2)):1,r=n>.22&&n<.42?.05:0;return[-(e+t-r)*(.4+.6*i),(e+t*.9-r)*(.4+.6*i)]}},Du={digging:Hv,spade:n=>n<.06?.72+4.6*n:1,pointed:n=>n<.55?.12+.88*Math.sin(n/.55*Math.PI/2)**1.05:1-.16*((n-.55)/.45)**2,scoop:n=>n<.3?.55+.45*Math.sqrt(1-(1-n/.3)**2):1-.1*((n-.3)/.7)**2,heart:n=>n<.72?.1+.9*(n/.72)**.8:1-.3*((n-.72)/.28)**2};function Zp(n){let e=2166136261;n=String(n);for(let t=0;t<n.length;t++)e^=n.charCodeAt(t),e=Math.imul(e,16777619);return e^=e>>>16,e=Math.imul(e,2246822507),e^=e>>>13,e=Math.imul(e,3266489909),e^=e>>>16,e>>>0}var Sr=class n{constructor(e){let t=typeof e=="number"?e>>>0:Zp(e);this.seed=t;let i=()=>{t=t+2654435769|0;let r=t^t>>>16;return r=Math.imul(r,569420461),r^=r>>>15,r=Math.imul(r,1935289751),(r^r>>>15)>>>0};this.a=i(),this.b=i(),this.c=i(),this.d=i();for(let r=0;r<8;r++)this.u32()}u32(){this.a|=0,this.b|=0,this.c|=0,this.d|=0;let e=(this.a+this.b|0)+this.d|0;return this.d=this.d+1|0,this.a=this.b^this.b>>>9,this.b=this.c+(this.c<<3)|0,this.c=this.c<<21|this.c>>>11,this.c=this.c+e|0,e>>>0}f(){return this.u32()/4294967296}range(e,t){return e+(t-e)*this.f()}int(e,t){return e+Math.floor(this.f()*(t-e+1))}chance(e){return this.f()<e}sign(){return this.f()<.5?-1:1}pick(e){return e[Math.floor(this.f()*e.length)]}weighted(e){let t=0;for(let r of e)t+=r[1];let i=this.f()*t;for(let r of e)if((i-=r[1])<0)return r[0];return e[0][0]}gauss(){return Math.sqrt(-2*Math.log(1-this.f()))*Math.cos(6.283185307179586*this.f())}shuffle(e){for(let t=e.length-1;t>0;t--){let i=Math.floor(this.f()*(t+1));[e[t],e[i]]=[e[i],e[t]]}return e}fork(e){return new n(Zp(this.seed+":"+e))}};var kt=32,Zt=kt,An=Math.PI*2,vt=(n,e)=>(n%e+e)%e,wr=(n,e,t)=>n+(e-n)*t,ku=n=>n*n*(3-2*n),qi=[255,255,255];var Nu=(n,e,t,i)=>{let r=Array.from({length:e*t*i},()=>n.f()),s=(a,o,l)=>r[(vt(l,i)*t+vt(o,t))*e+vt(a,e)];return(a,o,l)=>{let c=Math.floor(a),h=Math.floor(o),u=Math.floor(l),d=ku(a-c),f=ku(o-h),p=ku(l-u),x=m=>wr(wr(s(c,h,m),s(c+1,h,m),d),wr(s(c,h+1,m),s(c+1,h+1,m),d),f);return wr(x(u),x(u+1),p)}},$r={flame(n,e,{rng:t,C:i,amount:r}){let{w:s,h:a,d:o}=n,l=Nu(t,64,1,4),c=Nu(t,64,6,1),h=Nu(t,64,1,2);for(let u=0;u<Zt;u++){let d=u/kt;for(let f=0;f<s;f++){let p=e.crown(f);if(p===null)continue;let x=f/o,m=Math.min(1,Wv(e,f,s)/(3*o)),g=Math.min(1,p/(9*o)),_=l(x/1.9,0,d*4),v=h(x/4.5,0,d*2),M=o*r*12*Math.max(0,_*.75+v*.75-.42)*m*g;if(!(M<o*.7))for(let w=Math.min(a-1,p);w>=0;w--){let S=p-w,b=S/M;if(b>1.15)break;let y=c(x/1.4,w/o/2.4+d*6,0),R=b+(y-.5)*.7*Math.min(1,b*2);R>1||n.dot(u,f,w,R<.16?ut(i,6):R<.42?ut(i,5):R<.72?ut(i,3):ut(i,2),R<.16?.85:R<.42?.8:R<.72?.68:.5)}}}Xv(n),$r.embers(n,e,{rng:t,C:i,amount:r*.7})},embers(n,e,{rng:t,C:i,amount:r}){let{w:s,h:a,d:o}=n,l=Math.round(s*a/o/o/38*r);for(let c=0;c<l;c++){let h=t.range(.08,.92)*s,u=t.range(.35,1)*a,d=t.range(.35,.7)*a,f=t.f(),p=t.range(.6,1.6)*o,x=t.f();for(let m=0;m<Zt;m++){let g=vt(m/kt+f,1);if(g>.85)continue;let _=h+Math.sin((g*1.5+x)*An)*p,v=u-g*d;n.spot(m,_,v,o>1&&g<.4?2:1,ut(i,g<.25?6:g<.5?5:g<.7?3:2),g<.6?.95:.6)}}},sparkle(n,e,{rng:t,C:i,amount:r}){let{w:s,h:a,d:o}=n,l=t.shuffle(e.spots.slice()),c=Math.min(l.length,Math.max(1,Math.round(5*r)));for(let h=0;h<c;h++){let[u,d]=l[h],f=(h+t.range(-.2,.2))/c,p=h%3?1.5:2.5;for(let x=0;x<Zt;x++){let m=vt(x/kt+f,1)/.42;m<1&&n.star(x,u,d-m*1.5*o,Math.sin(m*Math.PI),i,p)}}$r.dust(n,e,{rng:t,C:i,amount:r*.6})},dust(n,e,{rng:t,C:i,amount:r}){let{w:s,h:a,d:o}=n,l=Math.round(s*a/o/o/40*r);for(let c=0;c<l;c++){let h=t.f()*s,u=t.range(.15,1)*a,d=t.f(),f=t.range(-1,1)*2*o;for(let p=0;p<Zt;p++){let x=vt(p/kt+d,1);x<.75&&n.dot(p,h+f*x,u-x*6*o,ut(i,x<.15||x>.55?3:6),x<.15||x>.55?.5:.9)}}},motes(n,e,{rng:t,C:i,amount:r}){let{w:s,h:a,d:o}=n,l=Math.max(2,Math.round(s*a/o/o/72*r));for(let c=0;c<l;c++){let h=2.5*o,u=wr(h,s-h,vt((c+.5)/l+t.range(-.08,.08),1)),d=t.range(.14,.86)*a,f=t.range(1,2.4)*o,p=t.range(1,2.4)*o,x=t.f(),m=t.f(),g=t.pick([1,1,2]);for(let _=0;_<Zt;_++){let v=_/kt,M=Math.round(u+Math.sin((v+x)*An)*f),w=Math.round(d+Math.sin((v*g+m)*An)*p),S=.5+.5*Math.sin((v+m)*An),b=o>1?S>.72?2:S>.25?1:0:S>.5?1:0;for(let y=-b;y<=b+o-1;y++)for(let R=-b;R<=b+o-1;R++){let A=Math.abs(R-(o-1)/2)+Math.abs(y-(o-1)/2)-(o-1);A<=b&&n.dot(_,M+R,w+y,ut(i,A<=0?S>.35?6:4:3),A<=0?.55+.4*S:A>b-1?.22:.4)}}}},glint(n,e,{rng:t,C:i,amount:r}){let{w:s,h:a,d:o}=n,l=e.spots[0]||[s/2,o*2],c=s+a*.6+6*o;for(let h=0;h<Zt;h++){let u=h/kt,d=u/.45;if(d<1){let p=-3*o+d*c;for(let x=0;x<a;x++)for(let m=0;m<s;m++){if(!e.on(m,x))continue;let g=(m+(a-x)*.6-p)/o;g>-2&&g<=0?n.dot(h,m,x,qi,.62):g>-3&&g<=-2?n.dot(h,m,x,ut(i,6),.34):g>1&&g<=2&&n.dot(h,m,x,qi,.36)}}let f=(u-.36)/.3;f>0&&f<1&&n.star(h,l[0],l[1],Math.sin(f*Math.PI)*Math.min(1.2,r),i,3)}},petals(n,e,{rng:t,C:i,amount:r}){let{w:s,h:a,d:o}=n,l=Math.max(2,Math.round(s*a/o/o/70*r));for(let c=0;c<l;c++){let h=t.range(.1,.9)*s,u=vt(c/l+t.range(-.1,.1),1),d=t.range(1.2,2.4)*o,f=t.f(),p=t.range(-1,1)*3*o;for(let x=0;x<Zt;x++){let m=vt(x/kt+u,1),g=m*(a+2*o)-o,_=h+p*m+Math.sin((m*2+f)*An)*d,v=Math.floor(vt(m*6+f,1)*3),M=m>.85?.6:.95;for(let[w,S,b]of(o>1?[[[0,0,5],[1,0,6],[2,0,5],[0,1,3],[1,1,5],[2,1,6],[3,1,4],[2,2,3]],[[0,1,5],[1,0,6],[1,1,4],[2,0,5]],[[0,1,4],[0,2,3],[1,0,6],[1,1,5],[1,2,4],[2,0,5],[2,1,4],[3,0,6]]]:[[[0,0,5],[1,0,6],[1,1,4]],[[0,0,6]],[[0,1,4],[0,0,5],[1,0,6]]])[v])n.dot(x,_+w,g+S,ut(i,b),M)}}},frost(n,e,{rng:t,C:i,amount:r}){let{w:s,h:a,d:o}=n,l=Math.max(5,Math.round(s*a/o/o/40*r)),c=[["..#..","#.#.#",".###.","#.#.#","..#.."],[".#.#.","#.#.#",".#.#.","#.#.#",".#.#."].map((u,d)=>d===2?".###.":u),["..#..",".###.","#####",".###.","..#.."].map((u,d)=>d%2?".#.#.":u)],h=[[".#.","###",".#."],["#.#",".#.","#.#"]];for(let u=0;u<l;u++){let d=vt(u/l+t.range(-.05,.05),1),[f,p]=Fa(e,t,s,a,o),x=(f<s/2?-1:1)*t.range(.3,2.2)*o,m=f+x,g=p-a*.12*(u%3),_=Math.sign(x)*t.range(0,1.5)*o,v=o>1&&u%3!==2,M=t.int(0,5);for(let w=0;w<Zt;w++){let S=vt(w/kt+d,1)/.7;if(S>=1)continue;let b=o===1?S>.2&&S<.75&&u%2?h[0]:["#"]:S<.1||S>.9?["#"]:S<.2||S>.8||!v?h[M+Math.floor(S*4)&1]:c[(M+Math.floor(S*6))%3],y=b.length>>1,R=Math.round(m+_*S),A=Math.round(g+S*3.5*o);b.forEach((P,D)=>[...P].forEach((L,F)=>{L==="#"&&n.dot(w,R+F-y,A+D-y,D===y&&F===y?qi:ut(i,D<y?6:5),(D===y&&F===y?.95:.62)*(S>.8?.6:1))}))}}$r.dust(n,e,{rng:t,C:i,amount:r*.5})},smoke(n,e,{rng:t,C:i,amount:r}){let{w:s,h:a,d:o}=n,l=Math.max(3,Math.round(s*a/o/o/60*r));for(let c=0;c<l;c++){let h=vt(c/l+t.range(-.06,.06),1),[u,d]=Fa(e,t,s,a,o),f=t.range(.5,1.1)*o,p=t.range(5,8.5)*o,x=t.range(5,8)*o,m=t.sign(),g=t.f(),_=t.int(2,4);for(let v=0;v<Zt;v++){let M=vt(v/kt+h,1)/.86;if(M>=1)continue;let w=p*Math.min(1,M*2.4),S=M<.6?1:1-(M-.6)/.4;for(let b=0;b<w;b++){let y=b/p,R=Math.round(d-M*x-b),A=u+m*Math.sin((b/o/8+g-M*.7)*An)*f*(.35+y)+m*y*o;if(y>.55&&(b+Math.floor(M*8))%(_*o)<o*(.5+(1-S))||S<.75&&(b+c)%3===0)continue;let P=o===1||y<.12?1:y<.5&&S>.5?3:y<.75?2:1;for(let D=0;D<P;D++)n.dot(v,A+D-(P>>1),R,ut(i,D===0&&P>1?4:D===2?1:2),Math.max(.18,(y<.5?.58:.4)*(.55+.45*S)*(D===1||P===1?1:.75)))}}}$r.dust(n,e,{rng:t,C:i,amount:r*.5})},bubbles(n,e,{rng:t,C:i,amount:r}){let{w:s,h:a,d:o}=n,l=Math.max(3,Math.round(s*a/o/o/58*r));for(let c=0;c<l;c++){let[h,u]=Fa(e,t,s,a,o),d=vt(c/l+t.range(-.06,.06),1),f=t.pick([1,1.5,2])*o,p=t.f();for(let x=0;x<Zt;x++){let m=vt(x/kt+d,1)/.85;if(m>=1)continue;let g=Math.round(h+Math.sin((m*1.5+p)*An)*o),_=Math.round(u-m*10*o),v=Math.max(.6,f*Math.min(1,.4+m*1.4));if(m>.92){for(let[w,S]of[[1,1],[-1,1],[1,-1],[-1,-1]])n.dot(x,g+w*(v+o),_+S*(v+o),ut(i,5),.7);continue}let M=Math.ceil(v);for(let w=-M;w<=M;w++)for(let S=-M;S<=M;S++){let b=Math.hypot(S,w);b<v+.5&&b>=v-.55?n.dot(x,g+S,_+w,S+w<0?ut(i,6):ut(i,3),.8):b<v&&n.dot(x,g+S,_+w,ut(i,5),.18)}n.dot(x,g-Math.floor(v/2),_-Math.floor(v/2),qi,.95)}}},arcs(n,e,{rng:t,C:i,amount:r}){let{w:s,h:a,d:o}=n,l=Math.max(3,Math.round(5*r)),c=Array.from({length:l*3},()=>Fa(e,t,s,a,o)),h=t.int(0,9999);for(let u=0;u<Zt;u++){let d=u%kt;for(let f=0;f<l*3;f++){let p=(d+f*3)%kt;if(p>5||p===3)continue;let x=new Sr(`${h}|${f}|${p>>1}`),[m,g]=c[f],_=x.range(0,An),v=Math.round(x.range(3,6));for(let M=0;M<v;M++){_+=x.range(-1.1,1.1);let w=m+Math.cos(_)*1.6*o,S=g+Math.sin(_)*1.6*o,b=Math.ceil(1.6*o);for(let y=0;y<=b;y++){let R=wr(m,w,y/b),A=wr(g,S,y/b);if(n.dot(u,R,A,M<v-1?qi:ut(i,6),.95),o>1)for(let[P,D]of[[1,0],[-1,0],[0,1],[0,-1]])n.dot(u,R+P,A+D,ut(i,4),.35)}m=w,g=S}}}},drips(n,e,{rng:t,C:i,amount:r}){let{w:s,h:a,d:o}=n,l=Math.max(3,Math.round(6*r)),c=[];for(let h=0;h<s;h++)for(let u=a-2;u>0;u--)if(e.on(h,u)){c.push([h,u+1]);break}for(let h=0;h<l;h++){let[u,d]=c.length?c[t.int(0,c.length-1)]:[t.int(0,s-1),a/2|0],f=vt(h/l+t.range(-.08,.08),1);for(let p=0;p<Zt;p++){let x=vt(p/kt+f,1),m=Math.max(0,x-.5)/.5,g=Math.round(d+(x<.5?x*3*o:1.5*o+m**2*16*o)),_=Math.round((x<.5?.6+x*3.4:2.4-m)*o);for(let v=0;v<_;v++)for(let M=0;M<o;M++)n.dot(p,u+M,x<.5?d+v:g-v,ut(i,v===0&&x>=.5?6:4),x>.9?.5:.9);if(x>=.5&&m<.9)for(let v=-1;v<=o;v++)n.dot(p,u+v,g,ut(i,v<0?6:v===o?2:5),.85)}}},hearts(n,e,t){Jp(n,e,t,[[".#.#.","#o###","#####",".###.","..#.."],["#.#","###",".#."]])},notes(n,e,t){Jp(n,e,t,[["..##.","..#.#","..#..",".##..","###..",".#..."],[".####",".#..#",".#..#","##.##","##.##"]])},butterflies(n,e,{rng:t,C:i,amount:r}){let{w:s,h:a,d:o}=n,l=Math.max(2,Math.round(s*a/o/o/190*r));for(let c=0;c<l;c++){let h=wr(5*o,s-5*o,vt((c+.5)/l+t.range(-.1,.1),1)),u=t.range(.2,.75)*a,d=t.range(2,4)*o,f=t.range(1.5,3)*o,p=t.f(),x=t.f(),m=t.pick([0,1]);for(let g=0;g<Zt;g++){let _=g/kt*An,v=Math.round(h+Math.sin(_+p*An)*d),M=Math.round(u+Math.sin(2*_+x*An)*f),w=[3,2,1,2][(g%kt>>1)%4],S=[[1,1],[2,1],[1,.6]];for(let b=-1.5*o;b<1.5*o;b++)for(let y=1;y<=w*o;y++){let R=Math.abs(b+.5)/(1.5*o),A=b<0;if(!(y>w*o*(A?1:.7)*(1-R*.35)+.3))for(let P of[1,-1])n.dot(g,v+P*y+(P<0&&o>1?1:0),M+b,ut(i,A?y===1?4:6-m:3),.92)}for(let b=-o;b<o;b++)for(let y=0;y<o;y++)n.dot(g,v+y,M+b,ut(i,0),.95)}}},orbit(n,e,{rng:t,C:i,amount:r}){let{w:s,h:a,d:o}=n,l=Math.max(3,Math.round(5*r)),c=e.spots.length?e.spots:[[s/2,a/2]],h=c.reduce((x,m)=>x+m[1],0)/c.length,u=s/2,d=s*.42,f=Math.min(a*.12,4*o),p=t.range(-.25,.25);for(let x=0;x<l;x++){let m=x/l,g=x%2===0;for(let _=0;_<Zt;_++)for(let v=0;v<6;v++){let M=(vt(_/kt+m,1)-v*.012)*An,w=u+Math.cos(M)*d,S=h+Math.sin(M)*f+Math.cos(M)*d*p,b=Math.sin(M)>-.15;!b&&e.on(Math.max(0,Math.min(s-1,Math.round(w))),Math.max(0,Math.min(a-1,Math.round(S))))||(v===0&&g?n.spot(_,w,S,o+1,ut(i,b?6:4),b?.95:.6):n.dot(_,w,S,v?ut(i,4):qi,(b?.8:.45)*(1-v/7)))}}},comets(n,e,{rng:t,C:i,amount:r}){let{w:s,h:a,d:o}=n,l=Math.max(3,Math.round(s*a/o/o/120*r));for(let c=0;c<l;c++){let h=t.range(.1,1.1)*s,u=t.range(0,.6)*a,d=vt(c/l+t.range(-.08,.08),1),f=t.range(9,14)*o;for(let p=0;p<Zt;p++){let x=vt(p/kt+d,1)/.4;if(x>=1)continue;let m=h-x*f,g=u+x*f*.8,_=Math.round(5*o*Math.min(1,x*3)*Math.min(1,(1-x)*4));for(let v=0;v<_;v++)n.dot(p,m+v,g-v*.8,v<o?qi:ut(i,5-v/o*.5),.95*(1-v/_*.75));x>.85&&n.star(p,m,g,.5,i,1.5)}}$r.dust(n,e,{rng:t,C:i,amount:r*.5})},shimmer(n,e,{rng:t,C:i,amount:r}){let{w:s,h:a,d:o}=n,l=Math.round(4*r);for(let c=0;c<l;c++){let h=c/l,u=c%2?1:-1;for(let d=0;d<Zt;d++){let f=vt(d/kt+h,1),p=Math.round(a-1-f*a),x=4*o;for(let m=0;m<x;m++){let g=p+m;if(g<0||g>=a)continue;let _=null;for(let v=0;v<s;v++){let M=u>0?s-1-v:v;if(e.on(M,g)){_=M;break}}_!==null&&(n.dot(d,_,g,m<o?qi:ut(i,5),m<o?.95:.85*(1-m/x)+.1),n.dot(d,_+u,g,ut(i,4),.4*(1-m/x)+.05))}}}$r.dust(n,e,{rng:t,C:i,amount:r*.5})}},Jp=(n,e,{rng:t,C:i,amount:r},s)=>{let{w:a,h:o,d:l}=n,c=Math.max(3,Math.round(a*o/l/l/90*r));for(let h=0;h<c;h++){let[u,d]=Fa(e,t,a,o,l),f=vt(h/c+t.range(-.06,.06),1),p=s[h%s.length],x=t.f(),m=p[0].length,g=l>1&&h%3===0?2:1;for(let _=0;_<Zt;_++){let v=vt(_/kt+f,1)/.85;if(v>=1)continue;let M=Math.round(u+Math.sin((v+x)*An)*1.4*l-m*g/2),w=Math.round(d-v*11*l-p.length*g/2),S=v<.12||v>.8?.5:.92;p.forEach((b,y)=>[...b].forEach((R,A)=>{if(R!==".")for(let P=0;P<g;P++)for(let D=0;D<g;D++)n.dot(_,M+A*g+P,w+y*g+D,R==="o"?qi:ut(i,y<p.length/2?5:3),S)}))}}},Fa=(n,e,t,i,r)=>{for(let s=0;s<40;s++){let a=e.int(r,t-1-r),o=e.int(Math.round(i*.22),i-1-r);if(n.on(a,o)&&(!n.on(a-r,o)||!n.on(a+r,o)||!n.on(a,o-r)))return[a+e.range(-1,1)*r,o]}return[e.range(.25,.75)*t,e.range(.35,.9)*i]},Wv=(n,e,t)=>{let i=0;for(;i<t&&e-i>=0&&e+i<t&&n.crown(e-i)!==null&&n.crown(e+i)!==null;)i++;return i},Xv=n=>{for(let e of n.f){let t=e.slice();for(let i=0;i<n.h;i++)for(let r=0;r<n.w;r++){let s=(i*n.w+r)*4;if(!t[s+3])continue;let a=0;for(let[o,l]of[[1,0],[-1,0],[0,1],[0,-1]]){let c=r+o,h=i+l;c>=0&&h>=0&&c<n.w&&h<n.h&&t[(h*n.w+c)*4+3]&&a++}a<(n.d>1?2:1)&&e.fill(0,s,s+4)}}},Os=Object.keys($r);var qv=Math.PI*2,I3=Math.PI/180,Kp=n=>n*n*(3-2*n),si={south:0,east:1,north:2,west:3},Ba=(n,e,t)=>{let i=Math.floor(n),r=Math.floor(e),s=Kp(n-i),a=Kp(e-r),o=(l,c)=>Se(i+l,r+c,t);return(o(0,0)*(1-s)+o(1,0)*s)*(1-a)+(o(0,1)*(1-s)+o(1,1)*s)*a},Rn=(n,e,t)=>.75-3.1*((n+.5)/e-.4)**2+(t==="east"?-.75:t==="west"?-.1:0),Yv=(n,e,t)=>{let i=[-40];for(let r=0;i.at(-1)<120;r++)i.push(i.at(-1)+e*(.82+.4*Se(r,3,n)));return(r,s,a,o)=>{let l=a+(si[r]*o+s)*t,c=1;for(;i[c]<=l;)c++;return[l-i[c-1],i[c]-i[c-1],c]}},Wt=(n,e,t,{seed:i=1,worn:r=1,len:s=10}={})=>{let a=Yv(i,n==="cloth"?3:3.7,n==="cloth"?.32:.5);return(o,l,c,h,u,d)=>{if(o==="up"||o==="down")return W(e,o==="up"?4.2:1.4);let f=l/d,p=c/d,x=h/d,m=Rn(l,h,o),g=si[o],_=3+m;if(n==="fur"){let R=Math.floor((si[o]*h+l)/(d>1?1.5:1)),A=3*d,P=(c+Math.floor(Se(R,1,i)*A))%A/A,D=Math.floor((c+Math.floor(Se(R,1,i)*A))/A);return _=3.2+m*.8+1.1-1.9*P+(Se(R,D,i+1)-.5)*1.2,W(Se(R,D,i+2)<.12*r?t:e,_)}if(n==="cord"){let R=(c+Math.floor((si[o]*h+l)/(3*d)))%(d>1?3:2);_+=d>1?[.75,.1,-.75][R]:[.45,-.45][R],Se(l>>1,c/3|0,i)>.9&&(_-=.6);let A=Ba(f*.4+g*9,p*.3,i+4);return W(A>.8-.1*r?t:e,_)}let[v,M,w]=a(o,f,p,x),S=1/d;if(n==="leather")_+=v<S?-1.25:v<S*2?.75:v<S*3&&d>1?.4:M-v<S?-.35:0,_+=(Ba(f*.9+g*7,p*.55+w*3,i)-.5)*.9,d>1&&Math.abs(M-v-1)<.26&&(l+w)%3===0&&(_+=.9);else{_+=v<S?-.8:M-v<S?.55:0;let R=Math.sin((v/M+f*.13+Se(w,1,i))*qv*1.5);_+=R*.4+(d>1&&(l+c)%2?.22:0)+(Ba(f*.7+g*7,p*.7,i)-.5)*.8,M-v<S&&Se(l+g*31,w,i)>.82&&(_+=1)}let b=Math.max(0,1-Math.abs((p+.5)/s-.45)*1.7),y=Ba(f*.55+g*5,p*.4,i+9)*.6+b*.32+(v>M*.25&&v<M*.75?.08:-.08);return W(y>.82-.11*r?t:e,_+(y>.82-.11*r?.15:0))}},Et=(n,{seed:e=1}={})=>(t,i,r,s,a,o)=>{if(t==="up")return W(n,4.8);if(t==="down")return W(n,1.6);let l=i/o,c=r/o,h=3.7+Rn(i,s,t)*1.05+(Ba(l*.6+si[t]*5,c*.22,e)-.5)*1.1;return Se(i+si[t]*40,r/(3*o)|0,e)>.93&&(h-=1.3),W(n,h)},ai=(n,{seed:e=1}={})=>(t,i,r,s,a,o)=>{let l=i/o+si[t]*11||i/o,c=r/o,h=2.8,u=Math.floor(l/h),d=Math.floor(c/h),f=[99];for(let x=-1;x<2;x++)for(let m=-1;m<2;m++){let g=(u+m+.15+.7*Se(u+m,d+x,e))*h,_=(d+x+.15+.7*Se(u+m,d+x,e+1))*h,v=Math.hypot(l-g,c-_);v<f[0]&&(f=[v,Se(u+m,d+x,e+2),l-g+c-_])}let p=Math.max(0,i===0?.7:0)+(r===0?1.1:0)-(i===s-1?.9:0)-(r===a-1?1:0);return W(n,2.1+f[1]*2.1+(f[2]<-1?.5:f[2]>1.4?-.5:0)+p+(t==="up"?1.2:t==="down"?-1.6:t==="east"?-.5:0))},Jt=(n,e)=>{let t=Gn(n,e);return(i,r,s,a,o,l)=>{let[c,h]=t(i,r,s,a,o,l);return W(c,3.3+(h-3.3)*.62+(i==="up"||i==="down"?0:Rn(r,a,i)*.5))}},jp=["leather","cloth","cord","fur","wood","crossed","studded","rope","scales","wire","ribbed","bamboo","vine","chain"],mc=(n,e)=>{let{P:t}=n,i=e==="cloth"?se("cloth",t.cloth||"linen",{span:.8}):se("leather",t.leather,{span:e==="fur"?.85:.68}),r=i.C[4];return[i,{C:i.C.map((s,a)=>s.map((o,l)=>Math.round(o+([206,184,152][l]-o)*(.26+a*.012)+4))),mid:r}]};function Zr(n,e,t,i,r,s,{skip:a=["up","down"],ends:o=!0,name:l="grip"}={}){let{M:c,P:h,sd:u}=n;if(e==="wood"||r<3){if(c.cube(l,[t,i,0],[s,r,s],Jt(se("wood",h.wood),{seed:u}),{skip:a}),r>6)for(let _ of[.3,.62])c.cube(l+" groove "+(_>.5?2:1),[t,i+Math.round(r*_),0],[s+1,1,s+1],Jt(se("wood",h.wood),{seed:u+3}),{});return}let d=se("metal",h.metal),f=(_,v,M,w=1,S=1,b)=>c.cube(`${l} ${_}`,[t,v,(c.parts.length%4-1.5)*.05],[s+S,w,s+S],M,b?{rot:["z",b,[t,v+w/2,0]]}:{});if(e==="crossed"){let[_]=mc(n,"leather"),v=se("leather",h.leather==="white"?"tan":"white",{L:.64,span:.6});if(c.cube(l,[t,i,0],[s,r,s],(M,w,S,b,y,R)=>{if(M==="up"||M==="down")return W(_,2);let A=4.4*R,P=Math.abs(w+.5-b/2),D=(S+(M==="east"||M==="west"?A/2:0))%A+.5-A/2,L=P+Math.abs(D),F=Rn(w,b,M);return L<R*1.25?W(v,3+F+(L<R*.7?.8:0)):W(_,3+F+(L<R*1.9?-1:L<R*2.7?.7:0))},{skip:a}),o){let M=Wt("leather",_,_,{seed:u});f("roll",i+r-1,M),f("foot roll",i,M)}return}if(e==="studded"){Zr(n,"leather",t,i,r,s,{skip:a,ends:!1,name:l});let _=M=>W(d,M==="south"||M==="up"||M==="west"?5.4:2.2),v=Math.max(2,Math.floor((r-1)/3));for(let M=0;M<v;M++){let w=i+1.5+M*(r-4)/(v-1);c.cube(`${l} stud ${M}`,[t,w,0],[1,1,s+1],_,{rot:["z",45,[t,w+.5,0]],skip:["up","down","east","west"]}),c.cube(`${l} side stud ${M}`,[t,w,0],[s+1,1,1],_,{rot:["x",45,[t,w+.5,0]],skip:["up","down","south","north"]})}return}if(e==="rope"){let _=se("cloth",h.cloth||"linen",{span:.8}),v=(w,S,b,y,R,A)=>{let P=(S+si[w]*y+b)%(3*A)/A;return W(_,(w==="up"?4.4:w==="down"?1.6:3.3+Rn(S,y,w))+(P<1?-.9:P<2?.5:0))};c.cube(l,[t,i,0],[s,r,s],v,{skip:a});let M=Math.min(6,Math.floor(r/2));for(let w=0;w<M;w++)f("turn "+(w+1),i+.4+w*(r-1.6)/Math.max(1,M-1),v,1,w%2?1:2,w%2?22.5:0);return}if(e==="scales"){let _=se("leather",h.leather,{span:.9});if(c.cube(l,[t,i,0],[s,r,s],(v,M,w,S,b,y)=>{if(v==="up"||v==="down")return W(_,2.4);let R=2*y,A=Math.floor(w/R),P=((M+A%2*y+si[v]*S)%R+R)%R,D=w%R;return W(_,3+Rn(M,S,v)*.8+(D===0?1.3:D>=R-1?-1.4:.2)+(y>1&&D>=R-1&&(P===1||P===2)?1.2:0)+(P===0&&D?-.9:0))},{skip:a}),o)for(let[v,M]of[["top",i+r-1],["foot",i]])f("ring "+v,M,U(d,{glint:!1}));return}if(e==="wire"){let[_]=mc(n,"leather");c.cube(l,[t,i,0],[Math.max(2,s-1),r,Math.max(2,s-1)],(v,M,w,S,b,y)=>{if(v==="up"||v==="down")return W(d,2);let R=2*y,A=((w+(M+si[v]*S>>1))%R+R)%R;return(w/y|0)%6===5?W(_,3+Rn(M,S,v)):W(d,(y===1?[4.2,2.6]:[4.8,4,3,2])[A]+Rn(M,S,v)*.5)},{skip:a});for(let v of[i,i+Math.floor(r/2),i+r-1])f("ring "+v,v,U(d,{glint:!1}),1,1);return}if(e==="ribbed"){let _=se("leather",h.leather,{span:.85}),v=(w,S,b,y,R,A)=>w==="up"?W(_,4.8):w==="down"?W(_,1):W(_,3.4+Rn(S,y,w)+(b<A?.8:b>=R-A?-.9:0));c.cube(l,[t,i,0],[Math.max(2,s-1),r,Math.max(2,s-1)],v,{skip:a});let M=Math.max(2,Math.floor(r/3));for(let w=0;w<M;w++)f("rib "+(w+1),i+Math.round(w*r/M+.3),v,2,w%2?0:1);return}if(e==="bamboo"){let _=se("cloth","linen",{c:[190,176,92],L:.7,span:.8}),v=(w,S,b,y,R,A)=>w==="up"||w==="down"?W(_,2.4):W(_,3.5+Rn(S,y,w)*1.1-(Se(S,b/(5*A)|0,u)>.8?.7:0));c.cube(l,[t,i,0],[s,r,s],v,{skip:a});let M=Math.max(2,Math.round(r/4));for(let w=0;w<M;w++)f("node "+(w+1),i+Math.round((w+.5)*r/M),(S,b,y,R)=>W(_,S==="up"?4.8:S==="down"?1:2.4+Rn(b,R,S)),1,1);return}if(e==="vine"){c.cube(l,[t,i,0],[s,r,s],Jt(se("wood",h.wood),{seed:u}),{skip:a});let _=se("blade","jade",{L:.5,span:.9}),v=(w,S,b,y,R,A)=>W(_,w==="up"?4.6:w==="down"?1.4:3+Rn(S,y,w)),M=Math.max(2,Math.floor(r/3));for(let w=0;w<M;w++){let S=i+.5+w*(r-2)/(M-1||1);if(f("vine "+(w+1),S,v,1,1,w%2?-22.5:22.5),w%2===0){let b=w%4?1:-1;c.card(`${l} vine leaf ${w}`,"z",[t+b*(s/2+1.6),S,.3],4,3,(y,R,A,P,D)=>{let L=Math.abs((R+.5)/P-.5)*2,F=b>0?(y+.5)/A:1-(y+.5)/A;return L>Math.sin(Math.min(1,F*1.05)*Math.PI)**.7?null:W(_,L<.3?2.2:R<P/2?5:3.6)},{rot:["z",b*22.5,[t+b*s/2,S+1,0]]})}}return}if(e==="chain"){c.cube(l,[t,i,0],[s,r,s],Wt("leather",...mc(n,"leather"),{seed:u,worn:0,len:r}),{skip:a});let _=se("metal","steel"),v=Math.max(3,Math.floor(r/2));for(let M=0;M<v;M++)f("link "+(M+1),i+.4+M*(r-1.6)/(v-1),(w,S,b,y,R,A)=>{let P=(S+si[w]*y+M*A)%(3*A)/A;return W(_,(w==="up"?4.8:w==="down"?1.4:3.6+Rn(S,y,w))+(P<1?-2.2:P<2?1:0))},1,1,M%2?-22.5:22.5);return}let[p,x]=mc(n,e),m=Wt(e,p,x,{seed:u,worn:h.worn??1,len:r});if(c.cube(l,[t,i,0],[s,r,s],m,{skip:a}),!o)return;if(e==="fur"){for(let[_,v]of[["top",i+r-3],["foot",i+1]]){c.cube(l+" cuff "+_,[t,v,0],[s+1,2,s+1],m,{});let M=(w,S,b,y,R)=>S<R+Se(w,3,u)*2.2*R?m("south",w,S+1,b,y,R):null;for(let[w,S]of[["z",1],["z",-1],["x",1],["x",-1]])c.card(`${l} fringe ${_} ${w}${S}`,w,[t+(w==="x"?S*(s+1)/2:0),v-3,w==="z"?S*(s+1)/2:0],s+1,3,M,{sides:S>0?"front":"back",rot:[w==="z"?"x":"z",w==="z"?-S*22.5:S*22.5,[t+(w==="x"?S*(s+1)/2:0),v,w==="z"?S*(s+1)/2:0]]})}return}let g=(_,v,M)=>c.cube(`${l} ${_}`,[t,v,0],[s+1,1,s+1],(w,S,b,y,R,A)=>{let[P,D]=m(w,S,b+2*A,y,R,A);return W(P,w==="up"?4.4:w==="down"?1.6:3.2+(D-3)*.5+(b===0?.7:-.2))},M?{rot:["z",M,[t,v+.5,0]]}:{});g("roll",i+r-1),r>6&&g("askew turn",i+Math.round(r*.34),22.5),e==="cord"&&r>8&&g("second roll",i+r-3),r>5&&e!=="cord"&&c.card(l+" loose end","z",[t+(s+1)/2+.5,i+r-5,0],2,4,(_,v,M,w,S)=>{let b=_/M,y=v/w,R=1-y*.35;return b>R*.8||y>.7&&Se(_,1,u)<(y-.7)*2.2?null:W(p,4.1-b*1.5-y*.5+(v%(2*S)<1?.4:0))},{rot:["z",22.5,[t+(s+1)/2,i+r-1,0]]})}var Qp=["none","tassel","ribbon","strip","knot","feathers","beads","teeth","bell","coins","key","leaves","banner","chain","charm"];var em=["straight","curved","joined","branch","bone","turned","rod"];var Je=(n,e=!1)=>{let t=n;if(e){t=[];let i=n.length;for(let r=0;r<i;r++){let[s,a,o,l]=[n[(r+i-1)%i],n[r],n[(r+1)%i],n[(r+2)%i]];for(let c=0;c<6;c++){let h=c/6;t.push([0,1].map(u=>.5*(2*a[u]+(o[u]-s[u])*h+(2*s[u]-5*a[u]+4*o[u]-l[u])*h*h+(3*a[u]-s[u]-3*o[u]+l[u])*h**3)))}}}return(i,r)=>{let s=!1;for(let a=0,o=t.length-1;a<t.length;o=a++){let[l,c]=t[a],[h,u]=t[o];c>r!=u>r&&i<(h-l)*(r-c)/(u-c)+l&&(s=!s)}return s}},zt=(n,e,t,i=t)=>(r,s)=>((r-n)/t)**2+((s-e)/i)**2<=1,Tt=(...n)=>(e,t)=>n.some(i=>i(e,t)),Cn=(n,e)=>(t,i)=>n(t,i)&&!e(t,i),Pt=n=>(e,t)=>n(Math.abs(e),t),it=(n,e=5)=>{let t=[];for(let i=0;i<n.length-1;i++){let[r,s,a,o]=[n[Math.max(0,i-1)],n[i],n[i+1],n[Math.min(n.length-1,i+2)]];for(let l=0;l<e;l++){let c=l/e;t.push([0,1,2].map(h=>h===2?s[2]+(a[2]-s[2])*c:.5*(2*s[h]+(a[h]-r[h])*c+(2*r[h]-5*s[h]+4*a[h]-o[h])*c*c+(3*s[h]-r[h]-3*a[h]+o[h])*c**3)))}}return t.push(n.at(-1)),(i,r)=>{for(let s=0;s<t.length-1;s++){let[a,o,l]=t[s],[c,h,u]=t[s+1],d=c-a,f=h-o,p=Math.max(0,Math.min(1,((i-a)*d+(r-o)*f)/(d*d+f*f||1)));if(Math.hypot(i-a-d*p,r-o-f*p)<=l+(u-l)*p)return!0}return!1}},tm=(n,e,t,i)=>{let r=Math.floor(n/t),s=Math.floor(e/t),a=[99,0,0,0];for(let o=-1;o<2;o++)for(let l=-1;l<2;l++){let c=(r+l+.15+.7*Se(r+l,s+o,i))*t,h=(s+o+.15+.7*Se(r+l,s+o,i+1))*t,u=Math.hypot(n-c,e-h);u<a[0]&&(a=[u,Se(r+l,s+o,i+2),n-c,e-h])}return a},$v={steel:(n,e,t,i)=>{let r=((n+e*.5)%9+9)%9;return 3+(r<1.5?1.5:r<3?.7:r>7?-.8:0)-(Se(n*i>>1,e*i|0,t)>.92?.7:0)},forged:(n,e,t)=>{let i=tm(n,e,2.6,t);return 2.8+(i[2]+i[3]<-.6?-.7:i[2]+i[3]>.9?.6:0)+(i[1]-.5)*.8},stone:(n,e,t)=>{let i=tm(n,e,3.6,t);return 2+i[1]*2.6+(i[3]>.9?.6:i[3]<-1?-.5:0)},bone:(n,e,t,i)=>4-(Se(Math.floor(n*i/2),Math.floor(e/3),t)>.84?1:0)-(Math.sin(n*.9+t)+Math.sin(e*.55+t*2))*.35,crystal:(n,e,t)=>{let i=((n*1.3-e*.42+t)%6+6)%6;return i<1?5.8:i<2.4?4.6:i<4?3.4:2.2},wood:(n,e,t,i)=>3.4+(Se(Math.floor(n*i),Math.floor((e+Se(Math.floor(n*i),1,t)*9)/6),t)-.5)*2.2,paint:(n,e,t,i)=>3.5-(Se(n*i|0,e*i|0,t)>.94?.8:0),leaf:(n,e,t)=>3.4+(((e-Math.abs(n)*.8)%3+3)%3<.8?-.9:.3)},Yi=(n,e,t,{kind:i="steel",sharp:r=()=>!1,edge:s=1.5,seed:a=1,light:o,chips:l,tone:c=0,vein:h}={})=>{let u={};return(d,f,p,x,m)=>{let g=u[m]||=(()=>{let P=new Uint8Array(p*x),D=new Float32Array(p*x).fill(99),L=new Float32Array(p*x),F=new Float32Array(p*x),q=(B,Z)=>B>=0&&Z>=0&&B<p&&Z<x&&P[Z*p+B];for(let B=0;B<x;B++)for(let Z=0;Z<p;Z++)P[B*p+Z]=e(t[0]+(Z+.5)/m,t[3]-(B+.5)/m)?1:0;let $=Math.ceil((s+1.2)*m)+1;for(let B=0;B<x;B++)for(let Z=0;Z<p;Z++){if(!q(Z,B))continue;let X=0,te=0;for(let le=-$;le<=$;le++)for(let ge=-$;ge<=$;ge++)if(!q(Z+ge,B+le)){let Le=Math.hypot(ge,le),K=B*p+Z;Le<D[K]&&(D[K]=Le),Le<2.9*Math.max(1,m*.8)&&(X+=ge/Le/Le,te+=le/Le/Le)}L[B*p+Z]=X,F[B*p+Z]=te}return{on:P,far:D,dx:L,dy:F}})(),_=f*p+d;if(!g.on[_])return null;let v=t[0]+(d+.5)/m,M=t[3]-(f+.5)/m,w=g.far[_]-1,S=g.dx[_],b=g.dy[_],y=Math.hypot(S,b)||1,R=(-S*.65-b)/y,A=$v[i](v,M,a,m);if(l&&w<1&&Se(d>>m-1,f>>m-1,a+5)<.3)return W(l,4.6+R);if(r(v,M)){let P=w/m;return w<.5?W(n,6-(R<-.5?.7:0)-(Se(d,f,a)<.08?1.2:0)):P<s?W(n,5+R*.3-P*.25):P<s+(m>1?.6:.9)?W(n,1.9):W(n,A+c)}return h?.(v,M)?W(n,5.6,o||0):(w<.5?A=3.5+R*1.9:m>1&&w<1.5&&(A=A*.4+(3.4+R*1.2)*.6),W(n,A+c,0))}};var oi=(n,e,t,i,r,s,a,o)=>n.cut(t,(l,c)=>i(l,c-e),[r[0],e+r[1],r[2],e+r[3]],s,{...a,sharp:a.sharp&&((l,c)=>a.sharp(l,c-e)),vein:a.vein&&((l,c)=>a.vein(l,c-e))},o),Uu=()=>!0;var gc=(n,e,t,i,r=5)=>{let s=Math.max(1,Math.min(n.count,Math.floor((i+1)/7))),a=We(n.S,{groove:!0,dark:1,seed:n.sd});n.M.cube("blade plate",[0,e+t,0],[r,i,2],n.P.runes==="none"||n.count===0?a:n.letters(a,n.S,n.deck.slice(0,s),{x:Math.floor((r-3)/2),y:Math.max(1,Math.floor((i-s*7+2)/2)),gap:2}),{skip:["down"]})},nm={flame(n,e,t){let i=n.P.width-.2,r=Math.min(12,t*.3),s=n.P.width+2,a=(l,c)=>l>t-r?(i-.4)*(1-((l-t+r)/r)**1.5):i-.4+(l>6?1.25*Math.sin(l*.72+c):0),o=(l,c)=>c>=0&&c<t&&(l>0?l<a(c,0):-l<a(c,Math.PI));return oi(n,e,"blade",o,[-s,0,s,t],n.S,{sharp:Uu,edge:1.2}),gc(n,e,0,Math.min(9,t-6),3+2*(n.P.width>3)),n.M.cube("blade ridge",[0,e+9,0],[1,Math.max(1,t-9-Math.round(r)),1],l=>W(n.S,l==="south"||l==="west"?5.2:1.8),{rot:["y",45,[0,e,0]],skip:["down"]}),{inside:o,wide:s,tips:[[0,t-3],[i,t*.6],[-i,t*.45],[i,t*.25]]}},falchion(n,e,t){let i=n.P.width,r=h=>-1.8-Math.max(0,h-t*.72)*.05,s=h=>{let u=h/t;return u<.8?1.6+(i+1.6)*u**1.6*1.25:(1.6+(i+1.6)*.8**1.6*1.25)*Math.sqrt(Math.max(0,1-((u-.8)/.2)**2))-1.8*((u-.8)/.2)**2},a=(h,u)=>u>t*.82&&h<-1.8+(u-t*.82)*.75,o=Math.ceil(i*1.6)+3,l=(h,u)=>u>=0&&u<t&&h>r(u)&&h<s(u)&&!a(h,u);oi(n,e,"blade",l,[-o,0,o,t],n.S,{sharp:(h,u)=>h>s(u)-3.2||u>t*.8,edge:1.7});let c=Math.round(t*.74);return n.M.cube("blade back",[-1.3,e,0],[2,c,2],U(n.S,{glint:!1}),{skip:["down"]}),n.M.cube("blade plate",[.6,e,0],[3,Math.min(10,c),1],We(n.S,{dark:.6,seed:n.sd}),{skip:["down"]}),{inside:l,wide:o,turn:!0,tips:[[1,t-3],[i,t*.8],[2,t*.55],[-1,t*.3]]}},twin(n,e,t){let i=n.P.width+1.4,r=Math.min(14,Math.round(t*.34)),s=Math.ceil(i)+2,a=u=>u>t-9?i-Math.max(0,u-t+9)*.16:i-(u<4?(4-u)*.4:0),o=u=>u<r?0:Math.min(1.7,(u-r)*.5+.4),h=Tt((u,d)=>{let f=Math.abs(u);return d<0||d>=t||f>a(d)||f<o(d)?!1:d>t-8?f>o(d)+(d-t+8)*.32&&f<a(d)+.2:!0},(u,d)=>{let f=Math.abs(u),p=d-r-3;return f>i-.6&&f<i+1.6-p*.7&&p>0&&p<3});oi(n,e,"blade",h,[-s,0,s,t],n.S,{sharp:(u,d)=>d>3,edge:1.1}),gc(n,e,0,r-1);for(let u of[1,-1])n.M.cube(u>0?"right spine":"left spine",[u*(i+1.7)/2,e+r,0],[1,Math.max(1,t-r-10),1],d=>W(n.S,d==="south"||d==="west"?5:1.8),{rot:["y",45,[u*(i+1.7)/2,e,0]]});return n.gemmed&&n.M.cube("blade stone",[0,e+r+1,0],[2,2,2],n.stone(1),{rot:["z",45,[0,e+r+2,0]]}),{inside:h,wide:s,tips:[[i-1,t-3],[-i+1,t-3],[i,t*.6],[-i,t*.45]]}},broken(n,e,t){let i=n.P.width+.2,r=Math.round(t*.52),s=Math.ceil(i)+3,a=u=>r+1.6*Math.sin(u*1.9+1)+u*.55,o=(u,d)=>d>=0&&Math.abs(u)<i&&d<a(u),l=(u,d)=>o(u,d)&&d>a(u)-1.1;oi(n,e,"blade",o,[-s,0,s,r+5],n.S,{sharp:Uu,edge:1.2,vein:(u,d)=>n.gemmed&&l(u,d),light:.6}),gc(n,e,0,Math.max(3,r-5));let c=t-r;return[[-.4,r+3,i*1.05,c*.3,8,0],[1,r+3+c*.36,i*.85,c*.24,-14,1],[-.8,r+3+c*.64,i*.72,c*.34,10,2]].forEach(([u,d,f,p,x,m])=>{if(p<2)return;let g=Math.tan(x*Math.PI/180),_=(v,M)=>{let w=M-d,S=v-u-w*g;return w>0&&w<p&&Math.abs(S)<(m===2?f*(1-(w/p)**1.4):f-.4*Math.sin(w*2))&&!(w<.9+.8*Math.sin(S*2+m))};oi(n,e,"blade piece "+(m+1),_,[-s,Math.floor(d),s,Math.ceil(d+p)],n.S,{sharp:Uu,edge:1,vein:(v,M)=>n.gemmed&&M-d<2&&_(v,M)&&!_(v,M-1),light:.5},{z:(m-1)*.4}),p>4&&n.M.cube("blade piece core "+(m+1),[Math.round(u*2)/2,e+Math.round(d+1),(m-1)*.4],[Math.max(1,Math.round(f)),Math.max(1,Math.round(p*.5)),1],We(n.S,{seed:n.sd+m}),{})}),{inside:(u,d)=>o(u,d)||d>r+3&&Math.abs(u)<i,wide:s,tips:[[0,t-2],[i,r],[-i,r-1],[1,r+c*.45]]}},crystal(n,e,t){let i=n.gemmed?n.P.gem:"moonstone",r=se("gem",i,{L:.64,span:1.05}),s=n.P.width+.2,a=Math.ceil(s)+4,o=Je([[-s+1,0],[-s-.2,t*.22],[-s+.7,t*.5],[-1.6,t*.84],[.4,t],[s-1.4,t*.74],[s+.2,t*.4],[s-.4,t*.12],[s-1.2,0]]),l=Je([[s-1,t*.1],[s+2.6,t*.34],[s+1.8,t*.42],[s-1,t*.3]]),c=Je([[-s+1,t*.3],[-s-2.4,t*.52],[-s-1.4,t*.58],[-s+1.6,t*.46]]),h=Tt(o,l,c);oi(n,e,"blade",h,[-a,0,a,t],r,{kind:"crystal",sharp:(u,d)=>d>t*.5,edge:.9,vein:(u,d)=>Math.abs(u+.2)<.5&&d>3&&d<t*.7&&Math.floor(d)%6<4,light:.5}),n.M.cube("blade body",[0,e,0],[3,Math.round(t*.6),3],(u,d,f,p,x,m)=>W(r,u==="south"||u==="west"?4.8-(d+.5)/p*1.3:u==="up"?5.6:2.6+((d+f)%(7*m)<m?1.4:0)),{rot:["y",45,[0,e,0]],skip:["down"]});for(let u of[1,-1])n.M.cube(u>0?"right shard":"left shard",[u*2,e,0],[2,7,2],(d,f,p,x,m,g)=>W(r,d==="up"?5.8:d==="south"||d==="west"?4.8:2.4),{rot:["z",-u*22.5,[u*2,e,0]],skip:["down"]});return{inside:h,wide:a,tips:[[0,t-2],[s+2,t*.38],[-s-2,t*.55],[0,t*.7]]}},sawbone(n,e,t){let i=se("stone","bone"),r=n.P.width*.6+.6,s=Math.ceil(r)+4,a=h=>r*(1-h/t*.35)*(h>t-4?Math.sqrt(Math.max(0,1-((h-t+4)/4)**2)):1),o=4,l=(h,u)=>{let d=(u-4+80)%o,f=2.8-u/t*.8;return u>4&&u<t-4&&d<2.4&&h<a(u)+f*(1-Math.abs(d-.9)/1.5)},c=(h,u)=>u>=0&&u<t&&(Math.abs(h)<a(u)||l(Math.abs(h),u));return oi(n,e,"blade",c,[-s,0,s,t],i,{kind:"bone",sharp:(h,u)=>Math.abs(h)>a(u)+.4,edge:.8}),n.M.cube("blade body",[0,e,0],[2,Math.round(t*.8),2],Et(i,{seed:n.sd}),{skip:["down"]}),n.M.cube("blade root",[0,e,0],[Math.max(3,Math.round(r*2)),4,3],Wt("cord",se("leather",n.P.leather,{span:.8}),se("leather","tan",{span:.7}),{seed:n.sd,len:4}),{}),{inside:c,wide:s,tips:[[0,t-2],[r+1,t*.6],[-r-1,t*.4],[0,t*.5]]}},headsman(n,e,t){let i=n.P.width+1.2,r=Math.ceil(i)+2,s=zt(0,t-6,1.3),a=(l,c)=>c>=0&&c<t-Math.max(0,Math.abs(l)-i+2)*.8&&Math.abs(l)<i-(c<3?(3-c)*.7:0)&&!s(l,c);oi(n,e,"blade",a,[-r,0,r,t],n.S,{sharp:(l,c)=>Math.abs(l)>i-3,edge:1.4});let o=t-11;return gc(n,e,0,o),{inside:a,wide:r,tips:[[i,t-2],[-i,t-2],[i,t*.5],[-i,t*.35]]}},toothed(n,e,t){let i=se("stone",n.P.stone||"obsidian"),r=n.P.width-.4,s=Math.ceil(r)+4,a=(u,d)=>d>=0&&d<t&&Math.abs(u)<r-Math.max(0,d-t+3)*.7-(d<5?(5-d)*.3:0),o=(u,d)=>{let f=Math.abs(u),p=Math.floor((d-5)/5),x=((d-5)/5-p)*5;return d>5&&d<t-2&&x<4.3&&f>r-.8&&f<r+2.4*(1-Math.abs(x-2.1)/2.9)+(Se(p,u>0?1:2,n.sd)-.5)*.8},l=Tt(a,o);oi(n,e,"blade",a,[-s,0,s,t],n.timber,{kind:"wood"}),oi(n,e,"blade flakes",o,[-s,0,s,t],i,{kind:"stone",sharp:u=>Math.abs(u)>r+.6,edge:.9},{z:.15});let c=Jt(n.timber,{seed:n.sd}),h=t-5;n.M.cube("blade board",[0,e,0],[Math.max(3,Math.round(r*2)-3|1),h,2],n.count&&n.P.runes!=="none"&&r>2.4?n.letters(c,n.timber,n.deck.slice(0,Math.max(1,Math.min(n.count,Math.floor(h/8)))),{x:Math.floor((Math.max(3,Math.round(r*2)-3|1)-3)/2),y:3}):c,{skip:["down"]});for(let u of[2,Math.round(t*.5)])n.M.cube("blade cord "+u,[0,e+u,0],[Math.round(r*2)+1,2,3],Wt("cord",se("leather",n.P.leather,{span:.8}),se("leather","tan",{span:.7}),{seed:n.sd,len:2}),{});return{inside:l,wide:s,tips:[[0,t-2],[r+2,t*.6],[-r-2,t*.4],[r+2,t*.25]]}},sickle(n,e,t){let i=n.P.width*.35+1.3,r=t*.42,s=t*.29,a=s*.55,o=r+s*.92,l=s+i*.9,c=Math.ceil(a+l)+1,h=(p,x)=>x>=0&&x<r+2&&Math.abs(p)<i-.2,u=(p,x)=>{let m=p-a,g=x-o,_=Math.hypot(m,g),v=Math.atan2(g,m),M=(v+Math.PI*2)%(Math.PI*2),w=M<.55?null:(Math.PI*1.32-M)/(Math.PI*1.32-.55);if(w===null||M>Math.PI*1.32)return!1;let S=i*(1.05+.55*Math.sin(Math.min(1,w*1.2)*Math.PI))*(w>.82?(1-w)/.18:1);return _<s+S*.55&&_>s-S*.75},d=Tt(h,u);oi(n,e,"blade",d,[-c,0,c,t+2],n.S,{sharp:(p,x)=>x>r&&Math.hypot(p-a,x-o)>s-.6,edge:1.4}),n.M.cube("blade stem",[0,e,0],[i>2?3:1,Math.round(r),2],n.S&&We(n.S,{groove:i>2,dark:.6,seed:n.sd}),{skip:["down"]});let f=5;for(let p=0;p<f;p++){let x=Math.PI*(1.18-p*.19),m=a+Math.cos(x)*(s-.4),g=o+Math.sin(x)*(s-.4),_=(x-Math.PI)*180/Math.PI,v=[-45,-22.5,0,22.5,45].reduce((w,S)=>Math.abs(S-_)<Math.abs(w-_)?S:w,0),M=Math.max(2,Math.round(s*.62));Math.abs(_)<60&&n.M.cube("blade back "+(p+1),[m,e+g-M/2,p%2?.05:-.05],[1,M,1],w=>W(n.S,w==="south"||w==="west"?4.8:1.8),{rot:["z",v,[m,e+g,0]]})}return{inside:d,wide:c,tips:[[a,t-1],[a-s,o],[a+s*.8,o+s*.5],[0,r*.6]]}}};var Zv=["up","down","east","west"],Fs=(n,e)=>n.gemmed?Tn(se("gem",n.P.gem),{light:e}):U(se("metal",n.P.metal)),an=n=>se("metal",n.P.metal),Bs=(n,e)=>se("cloth",n.P.cloth||"red",e),Vn=(n,e,t,i,r,s={},{axis:a="z",at:o=0,z:l=0,rot:c,sides:h}={})=>n.M.card(e,a,a==="z"?[(i[0]+i[2])/2+o,i[1],l]:[l+o,i[1],(i[0]+i[2])/2],i[2]-i[0],i[3]-i[1],Yi(r,t,i,{seed:n.sd,...s}),{rot:c,sides:h}),za={skull(n,e,t){let i=se("stone","bone"),r=Et(i,{seed:n.sd}),s=(a,o,l,c,h,u)=>{let d=Math.abs((o+.5)/u-c/u/2),f=l/u;return(a==="south"||a==="north")&&d>.5&&d<2&&f>1.4&&f<3.2?n.gemmed&&d>.9&&d<1.8&&f>1.9&&f<3?W(n.light,5,1):W(i,0):r(a,o,l,c,h,u)};n.M.cube("pommel skull",[e,-1,0],[5,4,5],s,{}),n.M.cube("pommel jaw",[e,-3,0],[3,2,4],(a,o,l,c,h,u)=>(a==="south"||a==="north")&&(o/u|0)%2?W(i,1):r(a,o,l,c,h,u),{}),n.M.cube("pommel collar",[e,2.4,0],[t+1,1,t+1],U(an(n),{glint:!1}),{})},star(n,e,t){let i=an(n);Vn(n,"pommel star",(s,a)=>{let o=s,l=a+1.5,c=Math.atan2(o,l),h=Math.hypot(o,l),u=Math.PI*2/5,d=Math.abs((c%u+u*1.5)%u-u/2)/(u/2);return h<2+3.4*(1-d)**1.1},[-6,-7,6,4],i,{tone:.5},{at:e}),n.M.cube("pommel star heart",[e,-3,0],[3,3,3],Fs(n,.8),{rot:["z",45,[e,-1.5,0]]}),n.M.cube("pommel collar",[e,2,0],[t+1,1,t+1],U(i,{glint:!1}),{})},crown(n,e,t){let i=an(n);n.M.cube("pommel crown",[e,1,0],[6,2,6],U(i),{});for(let[r,s]of[[2.5,2.5],[-2.5,2.5],[2.5,-2.5],[-2.5,-2.5]])n.M.cube(`pommel crown point ${r} ${s}`,[e+r,-1.5,s],[1,3,1],U(i,{glint:!1}),{});n.M.cube("pommel stone",[e,-2,0],[3,3,3],Fs(n,1),{rot:["y",45,[e,0,0]]})},moon(n,e,t){let i=an(n),r=Cn(zt(0,-2.6,4.6),zt(0,-4.8,3.9));Vn(n,"pommel moon",r,[-5,-7,5,3],i,{tone:.5},{at:e}),Vn(n,"pommel moon across",r,[-5,-7,5,3],i,{tone:.5},{axis:"x",at:e}),n.M.cube("pommel",[e,1,0],[t+1,2,t+1],U(i),{}),n.M.cube("pommel stone",[e,-3.5,0],[2,2,2],Fs(n,1),{rot:["z",45,[e,-2.5,0]]})},acorn(n,e,t){let i=se("wood",n.P.wood),r=Jt(i,{seed:n.sd}),s=se("wood","walnut");n.M.cube("pommel cup",[e,1,0],[6,2,6],(a,o,l,c,h,u)=>W(s,(a==="up"?4:a==="down"?1:2.8)+((o/u+l/u|0)%2?.9:-.4)),{}),n.M.cube("pommel nut",[e,-2,0],[5,3,5],r,{}),n.M.cube("pommel nut low",[e,-4,0],[3,2,3],r,{skip:["up"]}),n.M.cube("pommel nut tip",[e,-5,0],[1,1,1],r,{skip:["up"]})},paw(n,e,t){let i=se("leather",n.P.leather,{span:.85}),r=Wt("fur",i,i,{seed:n.sd,worn:0}),s=se("stone","bone");n.M.cube("pommel paw",[e,-1,0],[5,4,5],r,{}),n.M.cube("pommel paw wide",[e,-2,.5],[6,3,6],r,{});for(let a of[-2,0,2])n.M.cube("pommel claw "+(a+3),[e+a,-4,3.4],[1,3,1],o=>W(s,o==="south"||o==="west"?5:2.6),{rot:["x",-22.5,[e+a,-1,3.4]]})},bell(n,e,t){let i=an(n),r=U(i);n.M.cube("pommel loop",[e,2,0],[2,1,2],r,{}),n.M.cube("pommel bell top",[e,0,0],[4,2,4],r,{}),n.M.cube("pommel bell",[e,-3,0],[5,3,5],r,{}),n.M.cube("pommel bell rim",[e,-4,0],[7,1,7],U(i,{glint:!1}),{}),n.M.cube("pommel clapper",[e,-5.4,0],[2,2,2],Fs(n,.7),{rot:["y",45,[e,0,0]]})},gear(n,e,t){let i=an(n),r=(s,a)=>{let o=Math.hypot(s,a+1.6),l=Math.atan2(a+1.6,s);return o>1.5&&o<(Math.cos(l*8)>.1?5:3.9)};Vn(n,"pommel gear",r,[-6,-7,6,4],i,{tone:.3},{at:e,z:.8}),Vn(n,"pommel gear back",r,[-6,-7,6,4],i,{tone:-.4},{at:e,z:-.8}),n.M.cube("pommel axle",[e,-2.6,0],[2,2,4],U(se("metal","steel")),{rot:["z",45,[e,-1.6,0]]}),n.M.cube("pommel collar",[e,2,0],[t+1,1,t+1],U(i,{glint:!1}),{})},lantern(n,e,t){let i=an(n),r=U(i,{glint:!1}),s=n.gemmed?n.light:Yr("amber");n.M.cube("pommel lamp roof",[e,1.5,0],[5,1,5],r,{}),n.M.cube("pommel lamp light",[e,-2.5,0],[3,4,3],(a,o,l,c,h)=>W(s,3.6+(1-Math.abs((l+.5)/h-.5)*2)*2.2,1),{});for(let[a,o]of[[2,2],[-2,2],[2,-2],[-2,-2]])n.M.cube(`pommel lamp bar ${a} ${o}`,[e+a,-2.5,o],[1,4,1],r,{});n.M.cube("pommel lamp foot",[e,-3.5,0],[6,1,6],U(i),{})},tooth(n,e,t){let i=se("stone","bone"),r=it([[0,3,1.9],[.6,-1,1.7],[2.2,-5,.9],[4,-7,.3]]);Vn(n,"pommel tooth",r,[-3,-8,5,4],i,{kind:"bone"},{at:e}),n.M.cube("pommel tooth root",[e+.3,-2,0],[3,5,2],Et(i,{seed:n.sd}),{}),n.M.cube("pommel binding",[e,1.6,0],[t+1,2,t+1],Wt("cord",Bs(n,{span:.8}),Bs(n,{span:.8}),{seed:n.sd}),{})},cage(n,e,t){let i=an(n),r=Pt(it([[1.2,2.4,.5],[3.6,0,.6],[3.6,-3,.6],[1,-5.6,.5]]));Vn(n,"pommel cage",r,[-5,-7,5,3],i,{tone:.5},{at:e}),Vn(n,"pommel cage across",r,[-5,-7,5,3],i,{tone:.5},{axis:"x",at:e}),n.M.cube("pommel cage stone",[e,-3,0],[3,3,3],Fs(n,1),{rot:["y",45,[e,0,0]]}),n.M.cube("pommel cage top",[e,1.5,0],[t+1,2,t+1],U(i),{}),n.M.cube("pommel cage foot",[e,-6.5,0],[2,1,2],U(i),{})},sprout(n,e,t){let i=se("blade","jade"),r=se("wood",n.P.wood);n.M.cube("pommel root",[e,0,0],[t,3,t],Jt(r,{seed:n.sd}),{rot:["y",45,[e,0,0]]});let s=(a,o)=>Math.abs(a)<2*Math.sin(Math.max(0,Math.min(1,(1-o)/6.4))*Math.PI)**.7;for(let[a,o]of[["right",["z",45,[e,1,0]]],["left",["z",-45,[e,1,0]]]])Vn(n,"pommel leaf "+a,s,[-3,-6,3,2],i,{kind:"leaf"},{at:e,rot:o});Vn(n,"pommel leaf across",s,[-3,-6,3,2],i,{kind:"leaf"},{axis:"x",at:e})}},xc={none(){},bands(n,e,t,i){for(let r of[1,3,5])n.M.cube("collar band "+r,[e,t-r,0],[i+2,1,i+2],U(an(n),{glint:!1}),{})},spiked(n,e,t,i){let r=U(an(n));n.M.cube("collar",[e,t-3,0],[i+2,3,i+2],r,{});let s=a=>W(an(n),a==="up"||a==="south"?5.4:2.4);n.M.cube("collar spikes side",[e,t-2.5,0],[i+7,2,2],s,{}),n.M.cube("collar spikes front",[e,t-2.5,0],[2,2,i+7],s,{}),n.M.cube("collar tips side",[e,t-2,0],[i+11,1,1],s,{}),n.M.cube("collar tips front",[e,t-2,0],[1,1,i+11],s,{})},rope(n,e,t,i){let r=se("cloth","linen",{span:.85}),s=Wt("cord",r,r,{seed:n.sd,worn:0});for(let a=0;a<4;a++)n.M.cube("collar rope "+(a+1),[e,t-2-a*1.5,a%2?.05:-.05],[i+2,1,i+2],s,a%2?{rot:["z",22.5,[e,t-1.5-a*1.5,0]]}:{})},jeweled(n,e,t,i){n.M.cube("collar",[e,t-5,0],[i+2,5,i+2],U(an(n)),{});let r=Fs(n,.7),s=["z",45,[e,t-2.5,0]];n.M.cube("collar stone front",[e+.06,t-3.5,0],[2,2,i+3],r,{rot:s,skip:Zv}),n.M.cube("collar stone side",[e+.13,t-3.5,0],[i+3,2,2],r,{rot:["x",45,[e,t-2.5,0]]})},petals(n,e,t,i){let r=Bs(n),s=(a,o)=>Math.abs(a)<2.6*Math.sin(Math.max(.05,Math.min(1,(o-t+6)/7))*Math.PI*.75)&&o<t+1;for(let[a,o,l]of[["z","x",1],["z","x",-1],["x","z",1],["x","z",-1]]){let c=l*(i/2+.4);n.M.card(`collar petal ${a}${l}`,a,a==="z"?[e,t-6,c]:[e+c,t-6,0],6,7,Yi(r,s,[-3,t-6,3,t+1],{kind:"paint",seed:n.sd}),{rot:[o,(a==="z"?1:-1)*l*22.5,a==="z"?[e,t-6,c]:[e+c,t-6,0]]})}n.M.cube("collar ring",[e,t-6.5,0],[i+1,1,i+1],U(an(n)),{})},bones(n,e,t,i){let r=se("stone","bone"),s=Et(r,{seed:n.sd});for(let[a,o]of[[0,22.5],[1,-22.5]])n.M.cube("collar bone "+a,[e,t-4+a*.1,a?i/2+1:-i/2-1],[i+7,1,1],s,{rot:["z",o,[e,t-3.5,0]]});n.M.cube("collar cord",[e,t-4,0],[i+1,2,i+1],Wt("cord",Bs(n,{span:.8}),Bs(n,{span:.8}),{seed:n.sd}),{})},fur(n,e,t,i){let r=se("leather",n.P.leather,{span:.85}),s=Wt("fur",r,r,{seed:n.sd+3,worn:0}),a=(o,l,c,h,u)=>l<2*u+Se(o,3,n.sd)*2*u?s("south",o,l+1,c,h,u):null;n.M.cube("collar fur",[e,t-2,0],[i+3,2,i+3],s,{});for(let[o,l]of[["z",1],["z",-1],["x",1],["x",-1]]){let c=l*(i+3)/2,h=o==="z"?[e,t-2,c]:[e+c,t-2,0];n.M.card(`collar fringe ${o}${l}`,o,[h[0],t-6,h[2]],i+3,4,a,{sides:l>0?"front":"back",rot:[o==="z"?"x":"z",o==="z"?-l*22.5:l*22.5,h]})}}},Jv={heart:[".#.#.","#####","#####",".###.","..#.."],star:["...#...","...#...","#######",".#####.","..###..",".##.##.",".#...#."],drop:["..#..","..#..",".###.","#####","#####",".###."],eye:["..###..",".#####.","#######",".#####.","..###.."],moon:[".###..","###...","##....","##....","###...",".###.."]},im=["heart","star","drop","eye","moon","cluster"];function rm(n,e,t,i,r){let{M:s,P:a}=n,o=Tn(se("gem",a.gem),{light:r}),l=a.cut;if(l==="cluster")return[[0,0,0],[-1.6,-1.1,22.5],[1.7,-.8,-22.5]].forEach(([p,x,m],g)=>s.cube("stone "+(g+1),[p,e+x-1.5+(g?0:.6),0],[g?1:2,g?2:3,t+2-g*.5|0],o,{rot:["z",m,[p,e+x,0]],skip:["down"]})),!0;let c=Jv[l];if(!c)return!1;let h=(i+1<5&&l!=="eye",0),u=c[0].length,d=c.length,f={};for(let p of[1,-1])s.card(p>0?"stone":"stone back","z",[0,e-d/2,p*(t/2+.35)],u,d,(x,m,g,_,v)=>(f[v]||=fc(c,v))[m]?.[x]?l==="eye"&&Math.abs((x+.5)/v-u/2)<.8&&Math.abs((m+.5)/v-d/2)<2.1?W(se("stone","obsidian"),0):o("south",x,m,g,_,v):null,{sides:p>0?"front":"back"});return!0}var bc={none(){},rim(n,e,t,i){let r=an(n),s=i*.75+1.2,a=(l,c)=>{let h=Math.abs(l)+Math.abs(c-e);return h<s+1.3&&h>s-.2},o=[-6,Math.floor(e-6),6,Math.floor(e-6)+12];for(let l of[1,-1])Vn(n,l>0?"stone rim":"stone rim back",a,o,r,{tone:1},{z:l*(t/2+.22),sides:l>0?"front":"back"})},rays(n,e,t,i){let r=an(n),s=(o,l)=>{let c=o,h=l-e,u=Math.hypot(c,h),d=Math.atan2(h,c);return u<i*.8+.6+2.6*Math.max(0,Math.cos(d*8))},a=[-7,Math.floor(e-7),7,Math.floor(e-7)+14];for(let o of[1,-1])Vn(n,o>0?"stone rays":"stone rays back",s,a,r,{tone:.8},{z:o*(t/2+.16),sides:o>0?"front":"back"})},claws(n,e,t,i){let r=U(an(n),{glint:!1}),s=i/2+.6;for(let[a,o,l]of[[1,1,1],[2,-1,1],[3,1,-1],[4,-1,-1]])n.M.cube("stone claw "+a,[o*s,e+l*s-1,0],[1,2,t+2],r,{rot:["z",o*l*-45,[o*s,e+l*s,0]]})}},Jr=(n,e,t)=>{let i=Math.floor(n),r=Math.floor(e),s=c=>c*c*(3-2*c),a=s(n-i),o=s(e-r),l=(c,h)=>Se(i+c,r+h,t);return(l(0,0)*(1-a)+l(1,0)*a)*(1-o)+(l(0,1)*(1-a)+l(1,1)*a)*o},sm={plain:null,rust:n=>{let e=se("metal","copper",{c:[150,78,44],L:.5});return(t,i,r,s)=>{let a=Jr(t*.45,i*.45,s)*.7+Jr(t*1.3,i*1.3,s+1)*.3;return a>.54?[e,Math.min(5,r*.7+.6+(a>.66?-.8:.4))]:null}},cracked:n=>{let e=n.gemmed?n.light:Yr("amber");return(t,i,r,s)=>{let a=t*.3+Jr(t*.4,i*.25,s)*3,o=i*.15+Jr(t*.4,i*.5,s+2)*2.4,l=Math.abs(a%1-.5),c=Math.abs(o%1-.5),h=Math.min(l,c);return h<.045?[e,5,.3]:h<.1?[n.S,.1]:null}},gilded:n=>{let e=se("metal",n.P.metal==="gold"||n.P.metal==="dark"?"brass":n.P.metal);return(t,i,r)=>r>=5.4?[e,5]:r>=4.8?[e,3.4]:null},waves:()=>(n,e,t,i,r)=>{let s=Math.sin(e*.85+Math.sin(n*.9+i)*1.7+Jr(n*.4,e*.2,i)*4);return t>5.2?null:[r,t+(s>.55?1.5:s<-.55?-1.2:0)]},night:n=>{let e=se("stone","obsidian",{c:[44,38,96],L:.36,min:.09}),t=Yr("moonstone");return(i,r,s,a)=>s>5.2?null:Se(i*2|0,r*2|0,a+9)>.955?[t,5.6]:[e,s*.8+(Jr(i*.3,r*.22,a)>.6?1.6:0)]},mossy:()=>{let n=se("stone","moss",{c:[84,122,60],min:.08});return(e,t,i,r)=>{let s=Jr(e*.5,t*.42,r+4)+(Se(e*2|0,t*2|0,r)-.5)*.3;return s>.62?[n,2+(s-.62)*7+i*.2]:null}},tipped:n=>{let e=n.gemmed?se("gem",n.P.gem,{L:.66}):se("metal","copper",{c:[240,110,40],L:.66});return(t,i,r,s,a,o)=>o+(Se(t*2|0,i*2|0,s)-.5)*.16>.68?[e,r+.4]:null},striped:n=>{let e=Bs(n);return(t,i,r)=>{let s=((t+i)%7+7)%7;return r<5.4&&s<2.4?[e,r]:null}}};var Ou=["up","down","east","west"],am=Math.PI/180;var Ga=(n,e,t=5,i=2,r="collar")=>n.M.cube(r,[0,e,0],[t,i,t],U(n.gold,{glint:!1}),{});var Va=n=>(e,t,i,r,s,a)=>W(n,e==="up"||e==="west"?5.6:e==="down"||e==="east"?1.6:i<a?5.6:3.6),om=(n,e,t,i,{spikes:r=4,lite:s}={})=>{let{M:a,S:o,sd:l}=n,c=i*2,h=ri(o,{seed:l}),u=r;a.cube("ball",[e,t-i+1,0],[c-2,c-2,c-2],h,{});let d=Math.max(2,c-4),f=(c-d)/2;a.cube("ball side",[e,t-i+f,0],[c,d,d],h,{}),a.cube("ball tall",[e,t-i,0],[d,c,d],h,{}),s||a.cube("ball deep",[e,t-i+f,0],[d,d,c],h,{});let p=Va(o),x=c+u;a.cube("spike side",[e,t-1,0],[x,2,2],p,{}),a.cube("spike deep",[e,t-1,0],[2,2,x],p,{}),s||(a.cube("spike side tip",[e,t-.5,0],[x+3,1,1],p,{}),a.cube("spike deep tip",[e,t-.5,0],[1,1,x+3],p,{})),u>3&&(a.cube("spike up",[e,t+i,0],[2,2,2],p,{skip:["down"]}),a.cube("spike up tip",[e,t+i+2,0],[1,2,1],p,{skip:["down"]}));let m=(v,M)=>{v-=e,M-=t;let w=Math.atan2(M,v),S=Math.round(w/(Math.PI/4))*Math.PI/4,b=Math.hypot(v,M),y=b*Math.cos(w-S),R=Math.abs(b*Math.sin(w-S)),A=i+u-(Math.round(S/(Math.PI/4))%2?.2:0);return y>i*.8&&y<A&&R<1.8*(1-(y-i*.8)/(A-i*.8))+.28},g=Math.ceil(i+u),_=[e-g,t-g,e+g,t+g];n.cut("spikes",m,_,o,{kind:"steel",tone:.6}),n.cut("spikes across",(v,M)=>m(v+e,M),[-g,t-g,g,t+g],o,{kind:"steel",tone:.6},{axis:"x",z:e}),a.card("spikes round","y",[e,t,0],g*2,g*2,Yi(o,(v,M)=>m(v+e,M+t),[-g,-g,g,g],{seed:l,tone:.6}),{}),n.solid(e-i,t-i,e+i,t+i)},cm={flanged(n,e){let{M:t,S:i,gold:r,sd:s,P:a}=n,o=a.size+2.6,l=12;Ga(n,e-4),t.cube("core",[0,e-2,0],[4,l+1,4],U(r),{skip:["down"]});let c=Pt(Je([[0,e-1],[2,e-1],[o,e+4.5],[o+.4,e+7],[o-3,e+l-1],[0,e+l-1]])),h=[-Math.ceil(o+1),e-1,Math.ceil(o+1),e+l-1],u={sharp:p=>Math.abs(p)>3,edge:1.1};n.cut("flange",c,h,i,u),n.cut("flange across",c,h,i,u,{axis:"x"}),n.cut("flange turned",c,h,i,u,{rot:["y",45,[0,e,0]]}),n.cut("flange turned across",c,h,i,u,{axis:"x",rot:["y",45,[0,e,0]]});let d=We(i,{seed:s}),f=Math.round(o*2-3);return t.cube("flange rib",[0,e+3,0],[f,5,1],d,{}),t.cube("flange rib across",[0,e+3,0],[1,5,f],d,{}),t.cube("crown",[0,e+l-1,0],[5,2,5],U(r),{}),n.gemmed?(t.cube("crown stone",[0,e+l+1,0],[3,3,3],Tn(se("gem",a.gem),{light:1}),{rot:["y",45,[0,e,0]],skip:["down"]}),n.solid(-2,e+l,2,e+l+4),e+l+4):(t.cube("point",[0,e+l+1,0],[2,3,2],Va(r),{rot:["y",45,[0,e,0]],skip:["down"]}),e+l+4)},star(n,e){let{P:t}=n,i=t.size;return Ga(n,e-3),n.M.cube("neck",[0,e-1,0],[4,3,4],U(n.gold),{}),om(n,0,e+i+1,i),e+i*2+5},flail(n,e){let{M:t,S:i,P:r,gold:s,sd:a}=n,o=r.size-1,l=r.links*2+o+1,c=2.5,h=e+2;Ga(n,e-4),t.cube("cap",[0,e-1,0],[5,4,5],U(s),{}),t.cube("cap top",[0,e+3,0],[3,1,3],U(s,{glint:!1}),{skip:["down"]}),t.cube("eye",[c+.5,h-1.5,0],[2,3,1],U(i),{});let u=d=>{let f=Math.sin(d*am),p=Math.cos(d*am),x=M=>[c+1.5+M*f,h-M*p];for(let M=0;M<r.links;M++){let[w,S]=x(M*2+.8),b=["z",d>34?45:22.5,[w,S,0]];M%2?t.cube("link "+(M+1),[w,S-1.5,0],[1,3,2],U(i,{glint:!1}),{rot:b}):t.card("link "+(M+1),"z",[w,S-1.5,.15],3,3,n.cutout(i,["###","#.#","###"]),{rot:b})}let[m,g]=x(l),_=Math.round(m*2)/2,v=Math.round(g*2)/2;om(n,_,v,o,{spikes:3,lite:!0})};if(r.sway===!1)u(38);else{let d=[22,29,38,47,54],f=[2,3,3,4,4,4,3,3,2,1,1,0,0,0,1,1];d.forEach((p,x)=>{let m=f.flatMap((g,_)=>g===x?[_]:[]);t.pose(x,m,()=>u(p))})}return e+5},studded(n,e){let{M:t,gold:i,S:r,timber:s,sd:a,P:o}=n,l=Jt(s,{seed:a,joint:""}),c=o.size,h=e-1;[[4,4],[c+1,5],[c+2,5],[c+3,5]].forEach(([d,f],p)=>{n.box("club "+(p+1),0,h,0,d,f,d,l),h+=f}),t.cube("club end",[0,h,0],[c+1,1,c+1],l,{skip:["down"]}),t.cube("band low",[0,e+2,0],[c+2,1,c+2],U(i,{glint:!1}),{}),t.cube("band high",[0,h-6,0],[c+4,1,c+4],U(i,{glint:!1}),{});let u=Va(r);for(let[d,f,p]of[[1,e+5,c+2],[2,e+10,c+3],[3,e+15.5,c+4]])n.box("stud side "+d,0,f,0,p+2,2,2,u,{}),t.cube("stud front "+d,[0,f,0],[2,2,p+2],u,{skip:Ou});for(let d of[1,-1])t.cube("stud corner "+(d>0?1:2),[0,e+13,0],[1,1,c+7],u,{rot:["y",d*45,[0,e,0]]});return h+1},bat(n,e){let{M:t,S:i,timber:r,sd:s,P:a}=n,o=Jt(r,{seed:s,joint:""}),l=a.size;n.box("bat neck",0,e-1,0,4,6,4,o),n.box("bat",0,e+5,0,l+1,14,l+1,o),t.cube("bat turned",[0,e+6,0],[l,12,l],o,{rot:["y",45,[0,e,0]]}),t.cube("bat end",[0,e+19,0],[l-1,1,l-1],o,{skip:["down"]});let c=Va(se("metal",a.metal,{L:.5}));return[[e+7,22.5,"z"],[e+9,-22.5,"x"],[e+11,-22.5,"z"],[e+13,22.5,"x"],[e+15,22.5,"z"],[e+17,0,"x"],[e+17.5,-22.5,"z"]].forEach(([u,d,f],p)=>{let x=l+6+l%2;f==="z"?(n.box("nail "+p,0,u,0,x,1,1,c,{rot:["z",d,[0,u+.5,0]]}),t.cube("nail head "+p,[(p%2?1:-1)*x/2,u-.5,0],[1,2,2],c,{rot:["z",d,[0,u+.5,0]]})):t.cube("nail "+p,[0,u,0],[1,1,x],c,{rot:["x",d,[0,u+.5,0]]})}),t.cube("tape",[0,e+2,0],[5,3,5],Wt("cloth",se("cloth",a.cloth,{span:.8}),se("cloth","linen",{span:.8}),{seed:s,worn:a.worn,len:3}),{}),e+20},burl(n,e){let{M:t,timber:i,rock:r,sd:s,P:a}=n,o=Gn(i,{seed:s,joint:""}),l=a.size;n.box("burl",0,e-1,0,l+4,l+5,l+3,o,{rot:["z",22.5,[0,e+4,0]]}),t.cube("burl turned",[0,e+1,0],[l+3,l+2,l+3],o,{rot:["y",45,[0,e,0]]}),n.box("burl left",-l+.5,e+l-1,0,4,4,4,o,{rot:["z",-22.5,[-l,e+l,0]]}),n.box("burl right",l-.5,e,.5,4,4,5,o,{rot:["z",45,[l,e+2,0]]}),n.box("burl crown",1,e+l+3,0,4,3,4,o,{rot:["z",-22.5,[1,e+l+3,0]]});let c=ai(r,{seed:s});t.cube("stone front",[-1,e+2,0],[4,4,l+6],c,{rot:["z",45,[-1,e+4,0]],skip:Ou}),t.cube("stone side",[0,e+4,.5],[l+7,3,3],c,{rot:["x",45,[0,e+5.5,.5]]}),n.solid(-l-3,e+3,l+3,e+7);for(let h of[1,-1])t.cube("root "+(h>0?1:2),[h*2,e-5,0],[2,6,2],o,{rot:["z",-h*22.5,[h*2,e,0]]});return e+l+6},bone(n,e){let{M:t,sd:i,P:r}=n,s=se("stone","bone"),a=Et(s,{seed:i}),o=r.size;n.box("bone neck",0,e-3,0,5,8,4,a);for(let c of[1,-1])n.box(c>0?"right knuckle":"left knuckle",c*(o-.5),e+4,0,o+1,o+1,o+2,a,{rot:["z",c*45,[c*(o-.5),e+4+o/2,0]]}),n.box(c>0?"right bulge":"left bulge",c*(o-1),e+3.5,0,o,o+2,o+3,a,{});t.cube("bone saddle",[0,e+4,0],[4,o,o+1],a,{});let l=c=>Je(c,!0);return n.cut("teeth",Pt(Je([[o+1,e+9],[o+6,e+10.5],[o+2,e+6],[o+5.5,e+5],[o+1,e+3.5]])),[-o-7,e+3,o+7,e+12],s,{kind:"bone",tone:.5}),t.cube("binding",[0,e-1,0],[6,3,5],Wt("cloth",se("cloth",r.cloth,{span:.8}),se("cloth","linen",{span:.8}),{seed:i,worn:r.worn,len:3}),{}),e+o+7},sceptre(n,e){let{M:t,gold:i,P:r,sd:s}=n,a=r.size;Ga(n,e-5,4,1,"low ring"),Ga(n,e-2,5,2);let o=n.gemmed?Tn(se("gem",r.gem),{light:1}):U(i),l=Pt(it([[1,e-1,1.1],[a+1.5,e+2,1.2],[a+2.2,e+6,1.1],[a-.5,e+9.5,.7],[a+1,e+12,.35]])),c=[-a-4,e-2,a+4,e+13];n.cut("claws",l,c,i,{tone:.4}),n.cut("claws across",l,c,i,{tone:.4},{axis:"x"}),n.box("great stone",0,e+1.5,0,a,a+3,a,o,{rot:["y",45,[0,e,0]]}),t.cube("stone table",[0,e+2.5,0],[a-1,a+3,a-1],o,{}),t.cube("seat",[0,e,0],[a,2,a],U(i),{});for(let h of[1,-1])n.box(h>0?"right bead":"left bead",h*(a+2.2),e+4.5,0,2,2,2,U(i),{rot:["z",45,[h*(a+2.2),e+5.5,0]]});return e+13}};var jv=(n,e,t,i,{two:r}={})=>n.count?n.letters(e,n.S,n.deck.slice(0,1),{x:Math.floor((t-3)/2),y:Math.floor((i-5)/2)}):e,Fu={maul(n,e){let{M:t,S:i,gold:r,sd:s,P:a}=n,o=a.reach-6,l=Math.round(a.tall/2.3),c=e-l/2-1,h=We(i,{seed:s,band:11});t.cube("socket",[0,c-2,0],[6,l+4,6],U(r),{});for(let u of[1,-1]){let d=u>0?"right ":"left ",f=u*(3+o/2);n.box(d+"block",f,c,0,o,l,l,jv(n,h,o,l),{flipX:u<0&&a.runes==="none",skip:[u>0?"west":"east"]}),n.box(d+"rim",u*(3+o),c-1,0,2,l+2,l+2,U(r,{glint:!1}),{}),n.box(d+"face",u*(4.5+o),c+1,0,2,l-2,l-2,We(i,{seed:s+u,dark:-.8}),{}),t.cube(d+"edge",[f,c+l/2-1.5,0],[o,3,l+2],U(i,{glint:!1}),{rot:["x",45,[f,c+l/2,0]]})}return n.gemmed&&n.jewel(n,c+l/2,6,3,.9),t.cube("top",[0,c+l+2,0],[4,1,4],U(r,{glint:!1}),{skip:["down"]}),e+4},spiked(n,e){let{M:t,S:i,gold:r,sd:s,P:a}=n,o=e,l=a.reach-6;t.cube("eye",[0,o-3,0],[5,6,5],U(r),{});for(let u of[1,-1])t.cube(u>0?"right strap":"left strap",[u*1.9,o-12,0],[1,10,3],U(r,{glint:!1}),{});n.box("neck",2+l/2,o-2,0,l,4,4,ri(i,{seed:s}),{skip:["west"]}),n.box("hammer",3+l,o-3.5,0,4,7,7,We(i,{seed:s}),{});for(let u of[-2.5,1])for(let d of[-2,2])n.box(`tooth ${u}${d}`,6+l,o+u-.5,d,2,2,2,Va(i),{});let c=it([[-1,o+1,2.6],[-7,o+1.4,2.2],[-12,o-.6,1.5],[-15.5,o-4.5,.5]]);n.cut("beak",c,[-17,o-6,0,o+5],i,{sharp:(u,d)=>u<-11,edge:1}),n.box("beak core",-6,o-.5,0,8,3,2,ri(i,{seed:s+1}),{skip:["east"]}),t.cube("point foot",[0,o+3,0],[3,2,3],U(r),{skip:["down"]});let h=Pt(Je([[0,o+14],[1.6,o+8],[1.2,o+5],[0,o+5]]));return n.cut("point",h,[-2,o+5,2,o+14],i,{sharp:()=>!0,edge:.8}),n.cut("point across",h,[-2,o+5,2,o+14],i,{sharp:()=>!0,edge:.8},{axis:"x"}),n.gemmed&&n.jewel(n,o,5,2,.9),{height:e+14,hang:e-12}},runestone(n,e){let{M:t,rock:i,gold:r,sd:s,P:a}=n,o=a.reach+2,l=Math.round(a.tall/2.1),c=e-l+4,h=ai(i,{seed:s}),u=n.count?n.letters(h,i,n.deck.slice(0,1),{x:Math.floor(o/2)-2-(o%2,0),y:Math.floor((l-5)/2)}):h;n.box("stone",0,c,0,o,l,l-1,u,{}),n.box("stone left",-o/2,c+1.5,0,5,l-3,l-3,h,{rot:["z",22.5,[-o/2,c+l/2,0]]}),n.box("stone right",o/2,c+1.5,0,5,l-3,l-3,h,{rot:["z",-22.5,[o/2,c+l/2,0]]}),t.cube("stone top",[1,c+l-1.5,0],[o-5,3,l-4],h,{rot:["z",-22.5*0,[0,c,0]],skip:["down"]});for(let d of[1,-1])t.cube(d>0?"right band":"left band",[d*(o/2-2),c-.5,0],[2,l+1,l],U(r),{}),t.cube(d>0?"right brace":"left brace",[d*2.5,c-4,0],[2,6,3],U(r,{glint:!1}),{rot:["z",-d*45,[d*2,c-1,0]]});return t.cube("seat",[0,c-2,0],[6,2,6],U(r),{}),c+l+2},mallet(n,e){let{M:t,timber:i,sd:r,P:s}=n,a=s.reach+5,o=Math.round(s.tall/2.1),l=e-o+3,c=se("wood",s.wood==="ash"?"oak":"ash"),h=(u,d,f,p,x,m)=>{if(u==="east"||u==="west"){let v=Math.hypot(d+.5-p/2,f+.5-x/2)/m;return W(c,(v%2<1?4.6:3.2)-(u==="east"?.5:0)+(v>p/m/2-.6?-1:0))}let g=f/m|0,_=Se(Math.floor((d+Se(g,1,r)*40)/(6*m)),g,r);return W(c,3.5+(u==="up"?1:u==="down"?-1.6:(.4-f/x)*1.8)+(_>.75?.7:_<.22?-.8:0))};n.box("drum",0,l,0,a,o,o-4,h,{}),t.cube("drum round",[0,l+1,0],[a,o-2,o-2],h,{}),t.cube("drum wide",[0,l+2,0],[a,o-4,o],h,{});for(let u of[1,-1])n.box(u>0?"right hoop":"left hoop",u*(a/2-2.5),l-.5,0,2,o+1,o-3,U(n.gold,{glint:!1}),{}),t.cube(u>0?"right hoop wide":"left hoop wide",[u*(a/2-2.5),l+1.5,0],[2,o-3,o+1],U(n.gold,{glint:!1}),{});return t.cube("wedge",[0,l+o,0],[4,1,3],Jt(i,{seed:r}),{skip:["down"]}),l+o+1},barrel(n,e){let{M:t,timber:i,sd:r,P:s,gold:a}=n,o=s.reach+2,l=Math.round(s.tall/2)+1,c=e-l/2+1,h=(d,f,p,x,m,g)=>{if(d==="east"||d==="west"){let M=Math.min(f,p,x-1-f,m-1-p);return W(i,M<g?4.6:M<2*g?1.2:(f/g|0)%3===0?1.8:3)}let _=p%(3*g),v=_<1?-1.6:_===1&&g>1?.8:0;return W(i,3.5+v+(d==="up"?.9:d==="down"?-1.6:(.4-p/m)*1.6)+(Se(f/(4*g)|0,p/(3*g)|0,r)-.5)*1.4)};n.box("barrel",0,c-l/2,0,o,l,l,h,{}),n.box("barrel belly",0,c-l/2-1,0,o-6,l+2,l+2,h,{}),t.cube("barrel turned",[0,c-l/2+.5,0],[o-1,l-1,l-1],h,{rot:["x",45,[0,c,0]]});for(let d of[1,-1])t.cube(d>0?"right band":"left band",[d*(o/2-1.5),c-l/2-.5,0],[1,l+1,l+1],U(a,{glint:!1}),{});let u=Wt("cord",se("cloth","linen",{span:.8}),se("cloth","white",{span:.7}),{seed:r});return t.cube("rope",[0,c-l/2-1.5,0],[3,l+3,l+3],(d,f,p,x,m,g)=>d==="east"||d==="west"?W(se("cloth","linen"),2.4):u(d,p,f,m,x,g),{}),t.cube("bung",[0,c-1,0],[2,2,l+5],Jt(se("wood","walnut"),{seed:r}),{rot:["z",45,[0,c,0]],skip:Ou}),c+l/2+2}};var yr=(n,e,t,i,r,s,a={},o=0)=>n.M.card(e,"z",[(r[0]+r[2])/2,i+r[1],o],r[2]-r[0],r[3]-r[1],Yi(s,(l,c)=>t(l,c-i),[r[0],i+r[1],r[2],i+r[3]],{seed:n.sd,...a,sharp:a.sharp&&((l,c)=>a.sharp(l,c-i)),vein:a.vein&&((l,c)=>a.vein(l,c-i))}),{}),Ha=(n,e,t=5,i=4,r=4,s=n.gold)=>{n.M.cube("guard block",[0,e,0],[t,i,r],U(s),{}),n.gemmed&&n.jewel(n,e+i/2,r,2,.9)},_c=n=>{for(let e of[1,-1])n(e,e>0?"right":"left")},vc={bare(n,e){return n.M.cube("guard ring",[0,e,0],[5,1,5],U(n.gold),{}),n.M.cube("guard ring low",[0,e+1,0],[4,1,3],U(n.gold,{glint:!1}),{}),e+2},feather(n,e){let t=n.P.guard+4,i=Pt(Tt(it([[1.5,1.4,1.4],[t*.5,3.4,1.7],[t,8.6,.5]]),it([[2,.8,1.2],[t*.5,1.6,1.4],[t-.6,5,.5]]),it([[2,0,1],[t*.45,-.4,1.2],[t-2.4,1.6,.5]]),it([[1.6,-.6,.8],[t*.34,-1.8,.9],[t-5,-1.4,.4]])));return yr(n,"guard wings",i,e,[-t-2,-4,t+2,10],se("metal",n.P.metal),{tone:.4,vein:(r,s)=>!1}),Ha(n,e-.5,4,4,4),_c((r,s)=>n.M.cube(s+" wing bone",[r*(2+t*.2),e+1,0],[Math.max(2,Math.round(t*.4)),2,2],U(n.gold,{glint:!1}),{rot:["z",r*22.5,[r*2,e+1.5,0]]})),e+3},horns(n,e){let t=se("stone","bone"),i=n.P.guard+1,r=Pt(it([[1,1.4,1.7],[i*.6,.6,1.6],[i,3,1.1],[i-.4,7.4,.35]]));return yr(n,"horns",r,e,[-i-2,-2,i+2,9],t,{kind:"bone"}),_c((s,a)=>n.M.cube(a+" horn root",[s*i*.45,e,0],[Math.round(i*.6),2,3],Et(t,{seed:n.sd}),{rot:["z",s*-0,[0,e,0]]})),Ha(n,e-.5,4,4,5),e+3},skull(n,e){let t=se("stone","bone"),i=Et(t,{seed:n.sd}),r=(s,a,o,l,c,h)=>{let u=Math.abs((a+.5)/h-l/h/2),d=o/h;return(s==="south"||s==="north")&&u>.6&&u<2.3&&d>1.6&&d<3.8?n.gemmed&&u>1&&u<2&&d>2&&d<3.4?W(n.light,5,1):W(t,0):(s==="south"||s==="north")&&u<.5&&d>3.8&&d<4.8?W(t,.4):i(s,a,o,l,c,h)};return n.M.cube("guard skull",[0,e,0],[6,6,5],r,{}),n.M.cube("guard jaw",[0,e-1.4,0],[4,2,4],(s,a,o,l,c,h)=>(s==="south"||s==="north")&&(a/h|0)%2?W(t,1):i(s,a,o,l,c,h),{}),_c((s,a)=>{let o=["z",s*n.P.rise,[s*2,e+2,0]],l=n.P.guard;n.M.cube(a+" bone arm",[s*(3+l/2),e+1,0],[l,2,2],i,{rot:o,skip:[s>0?"west":"east"]});for(let c of[-.6,1.6])n.M.cube(a+" bone knob "+(c>0?1:2),[s*(3+l),e+1+c,0],[2,2,3],i,{rot:o})}),e+5},crescent(n,e){let t=n.P.guard+1.6,i=Cn(zt(0,4.6,t,t*.82),zt(0,7.4,t*.93,t*.8));return yr(n,"guard moon",(r,s)=>i(r,s)&&s<8,e,[-Math.ceil(t)-1,-4,Math.ceil(t)+1,9],n.gold,{tone:.4}),Ha(n,e-1,4,4,4),e+2},sun(n,e){let i=(s,a)=>{let o=a-2,l=Math.hypot(s,o),c=Math.atan2(o,s);return l<3.4+(n.P.guard-2.4)*Math.max(0,Math.cos(c*8))**1.6*(Math.abs(Math.sin(c))>.8?.5:1)},r=Math.ceil(3.4+n.P.guard-1);return yr(n,"guard sun",i,e,[-r,2-r,r,2+r],n.gold,{tone:.5}),n.M.cube("guard disc",[0,e-.5,0],[5,5,4],U(n.gold),{}),n.gemmed&&n.jewel(n,e+2,4,3,1),e+4},vines(n,e){let t=se("blade","jade"),i=n.P.guard+2,r=Pt(Tt(...[[.4,1],[.7,-1],[.95,1]].map(([a,o])=>{let l=i*a,c=1.5+a*2;return(h,u)=>{let d=h-l,f=(u-c)*o;return f>-.2&&f<3.6&&Math.abs(d-f*.4)<1.5*Math.sin(Math.min(1,(f+.3)/3.8)*Math.PI)**.7}}))),s=Pt(it([[1,1,1],[i*.5,2,.8],[i,4.4,.5]]));return yr(n,"guard branch",s,e,[-i-2|0,-1,i+2|0,7],n.timber,{kind:"wood"}),yr(n,"guard leaves",r,e,[-i-3|0,-4,i+3|0,9],t,{kind:"leaf"},.3),n.M.cube("guard burl",[0,e-.5,0],[5,4,5],Gn(n.timber,{seed:n.sd,joint:""}),{rot:["y",45,[0,e,0]]}),n.gemmed&&n.jewel(n,e+1.5,6,2,.9),e+3},shell(n,e){let t=n.P.guard+1,i=(s,a)=>{let o=Math.hypot(s,(a+3)*1.05),l=Math.atan2(a+3,s);return a>-2.4&&o<t+.8*Math.abs(Math.cos(l*7))},r=se("metal",n.P.metal);for(let s of[1,-1])n.M.card(s>0?"shell front":"shell back","z",[0,e-3,s*2],t*2+4,10,(a,o,l,c,h)=>{let u=(a+.5)/h-l/h/2,d=7-(o+.5)/h;if(!i(u,d))return null;let f=Math.atan2(d+3,u),p=Math.cos(f*14);return W(r,3.6+p*1.5+(Math.hypot(u,d+3)>t-.6?.9:0)-(u>0?.4:0))},{rot:["x",s*22.5,[0,e-1,s*2]]});return Ha(n,e-1.5,5,3,5),e+2},gear(n,e){let t=n.P.guard-.4,i=(s,a)=>{let o=Math.hypot(s,a-2),l=Math.atan2(a-2,s);return o>t*.55&&o<(Math.cos(l*10)>0?t+1.2:t)},r=Math.ceil(t+2);for(let s of[1,-1])yr(n,s>0?"gear front":"gear back",i,e,[-r,2-r,r,2+r],n.gold,{tone:s>0?.4:0},s*1.2);n.M.cube("gear hub",[0,e,0],[4,4,4],U(n.gold),{});for(let s of[45,-45])n.M.cube("gear spoke "+(s>0?1:2),[0,e+1.5,0],[Math.round(t*1.5),1,2],U(n.gold,{glint:!1}),{rot:["z",s,[0,e+2,0]]});return n.gemmed&&n.jewel(n,e+2,4,2,1),e+4},basket(n,e){let t=n.P.grip2,i=t+2,r=(s,a,o,l,c)=>{let h=(a+.5)/l,u=(o-1-s+.5)/c,d=.4+4*(1-(2*h-1)**2*.85),f=u-(o/c-1-d);return f<0||f>1.1+.2/c?null:W(n.gold,f<.55?2.4:5)};return n.M.cube("guard plate",[0,e,0],[n.P.guard*2-1,1,7],U(n.gold),{}),n.M.cube("guard plate top",[0,e+1,0],[6,1,5],U(n.gold,{glint:!1}),{}),n.M.card("basket right","z",[4.3,e-i,0],6,i,r,{}),n.M.card("basket front","z",[4.3,e-i,1.8],6,i,r,{rot:["y",-45,[0,e,0]]}),n.M.card("basket back","z",[4.3,e-i,-1.8],6,i,r,{rot:["y",45,[0,e,0]]}),n.gemmed&&n.jewel(n,e+1,5,2,.9),e+2},bat(n,e){let t=n.P.guard+4,i=se("leather",n.P.leather==="white"?"black":n.P.leather,{span:.9}),r=o=>1+o*.62,s=o=>-1.4+2.4*Math.abs(Math.sin(o/t*Math.PI*2.5))*(o/t+.3)+o*.12;return yr(n,"guard bat wings",(o,l)=>{let c=Math.abs(o);return c<t&&l<r(c)&&l>s(c)},e,[-t-1,-3,t+1,Math.ceil(t*.62)+2],i,{kind:"paint"}),_c((o,l)=>n.M.cube(l+" finger",[o*(1+t*.5),e+.6,0],[Math.round(t),1,2],U(n.gold,{glint:!1}),{rot:["z",o*22.5*1,[o*1,e+1,0]]})),Ha(n,e-.5,4,4,4),e+3}};var Ii=n=>Math.max(1,Math.round(n)),wc=["up","down","east","west"],Qv=n=>Math.sin(n*Math.PI/2),eM=Math.PI/180,Er=(n,e,t,i,r)=>{n.gemmed?bm(n,e,t,i,r):n.M.cube("boss",[0,e-i/2,0],[i,i,t+1],U(n.gold),{rot:["z",45,[0,e,0]],skip:wc})};var zs=(n,e,t,i)=>{let{S:r,sd:s}=n;return(a,o,l,c,h)=>{let u=c-1-o,d=a+.5-l/2,f=Math.abs(d),p=Math.ceil(e[u]-f)-1;if(p<0)return null;let x=d>0,m=u<c-1&&f>e[u+1],g=f>t(u)+.01;return u>=i*h?f<1?W(r,h===1?3.4:x?2.2:5):W(r,p===0?x?5:6:p<h?x?3.6:5.2:x?2:4.4):m?W(r,x?5.2:6):g?W(r,p===0?x?3:4.6:(x?2.2:3.6)+(h>1&&u<c-2&&f>e[u+2]?1:0)):p===0?W(r,Se(d|0,o,s)<.1?4:x?5:6):h>1?W(r,p===1?x?3.8:5:p===2?x?3:4.4:(x?2.2:3.8)-(Se(a,o>>2,s)>.86?.8:0)):W(r,x?2.4:4)}},Mc=(n,{seed:e=4,channel:t=1,dark:i=0}={})=>(r,s,a,o,l,c)=>{if(r==="up")return W(n,5);if(r==="down")return W(n,1);if(r==="east"||r==="west")return W(n,r==="east"?2:3);let h=(s+.5-o/2)/c,u=t/2,d;return Math.abs(h)<u?d=h<-u+1/c?.8:h>u-1/c&&c>1?2.8:1.8:d=h<0?c>1&&s===0?5:4:c>1&&s===o-1?2.2:Math.abs(h)<u+1/c?5.2:3.2,a<c&&(d+=.8),Se(s>>1,a>>2,e)>.9&&(d-=.7),W(n,d-i)},Gs=(n,e,t)=>Array.from({length:n*e},(i,r)=>{let s=t((r+.5)/e);return e===1?Math.max(.5,Math.round(s-.5)+.5):Math.max(1,Math.round(s*2*2)/2*e/2)}),tM={barbed(n,e,t){let{M:i,S:r,P:s,d:a,sd:o,deck:l}=n,c=s.width,h=Math.min(t>34?12:9,Math.round(t*.36)),u=t-h,d=[[],[8],[13,4],[15,9,3]][s.barbs].map(_=>u>22?Math.round(_*u/20):_).filter(_=>_<u-1),f=[c,c,c-1,c-1,2,2,1,1,0],p=c+3,x=2*p+1,m=Array.from({length:t*a},(_,v)=>{if(v/a>=u){let w=v-u*a;return a===1?h===9?Math.max(0,Math.min(c,f[w]))+.5:Math.max(.5,Math.round(c*(1-(w/h)**1.35))+.5):Math.max(1,Math.round((c+.5)*a*(1-(w/(h*a-1))**1.35)))}for(let w of d){let S=(w+1)*a-1-v;if(S>=0&&S<3*a)return(c+3+.5)*a-S}return(c+.5)*a});i.card("blade edges","z",[0,e,0],x,t,zs(n,m,()=>(c+.5)*a,u));let g=l.slice(0,Math.max(1,Math.min(n.count,Math.floor((u+1)/7))));return i.cube("blade core",[0,e,0],[5,u,2],s.runes==="none"?We(r,{groove:!0,joint:"d",dark:.6}):n.letters(We(r,{groove:!0,joint:"d",dark:1}),r,g,{x:1,y:2,gap:2}),{skip:["down"]}),i.cube("blade core tip",[0,e+u,0],[3,Math.min(4,h-3),1],We(r,{groove:!0,dark:.8}),{skip:["down"]}),{inside:(_,v)=>Math.abs(_)*a<(m[Math.floor(v*a)]??0),wide:p,tips:[[0,t-3],[-3.5,t*.7],[3,t*.58],[0,t*.45],[-4.5,t*.28],[4,t*.2]]}},knight(n,e,t){let{M:i,S:r,P:s,d:a,sd:o,deck:l}=n,c=s.width-.5,h=Math.min(t>34?9:6,Math.round(t*.3)),u=t-h,d=g=>g<u?c-g/u*.9:(c-.9)*(1-((g-u)/h)**1.6),f=Gs(t,a,d),p=Ii(c)*2+1;i.card("blade edges","z",[0,e,0],p,t,zs(n,f,()=>99,u));let x=Math.max(1,Math.min(n.count,Math.floor((u-1)/7),t>34?5:2)),m=s.runes==="none"?0:1+x*7;return i.cube("blade core",[0,e+m,0],[3,t-11-m,2],Mc(r,{seed:o}),{skip:m?[]:["down"]}),m&&i.cube("blade shoe",[0,e,0],[5,m,2],n.letters(We(r,{groove:!0,dark:1}),r,l.slice(0,x),{x:1,y:2,gap:2}),{skip:["down"]}),{inside:(g,_)=>Math.abs(g)*a<(f[Math.floor(_*a)]??0),wide:Ii(c)+1,tips:[[0,t-2],[-c,t*.66],[c,t*.45],[0,t*.3]]}},great(n,e,t){let{M:i,S:r,P:s,d:a,sd:o,deck:l}=n,c=s.width-.3,h=Math.min(t>40?15:10,Math.round(t*.38)),u=t-h,d=Math.min(7,u-1),f=_=>_<6?2.6:_<u?c-(_-6)/u*.7:(c-.7)*(1-((_-u)/h)**1.7),p=_=>_>=d-1.5&&_<d+1.5?c+3-Math.abs(_-d-.8)*1.4:f(_),x=Gs(t,a,p),m=Gs(t,a,f),g=Ii(c+3)*2+1;return i.card("blade edges","z",[0,e,0],g,t,zs(n,x,_=>m[_],u)),i.cube("blade root",[0,e,0],[5,Math.min(9,u+2),2],s.runes==="none"?We(r,{groove:!0,dark:.8}):n.letters(We(r,{groove:!0,dark:1}),r,[l[0]],{x:1,y:2}),{skip:["down"]}),i.cube("blade ridge",[0,e+Math.min(9,u+2),0],[3,t-9-Math.min(9,u+2),1],Mc(r,{seed:o,dark:.3}),{skip:["down"]}),{inside:(_,v)=>Math.abs(_)*a<(x[Math.floor(v*a)]??0),wide:Ii(c)+2,tips:[[0,t-3],[-c,t*.6],[c,t*.4],[-c-2,d]]}},broad(n,e,t){let{M:i,S:r,P:s,d:a,sd:o,deck:l}=n,c=s.width+.3,h=t-5,u=g=>g<h?c-g/h*.6:(c-.6)*Math.sqrt(Math.max(.02,1-((g-h)/5)**2)),d=Gs(t,a,u),f=Ii(c)*2+1,p=t-7,x=Math.max(1,Math.min(n.count,Math.floor((p-1)/7)));i.card("blade edges","z",[0,e,0],f,t,zs(n,d,()=>99,h));let m=Mc(r,{seed:o,channel:3,dark:-.2});return i.cube("blade core",[0,e,0],[5,p,2],s.runes==="none"?m:n.letters(m,r,l.slice(0,x),{x:1,y:p-x*7+1,gap:2}),{skip:["down"]}),{inside:(g,_)=>Math.abs(g)*a<(d[Math.floor(_*a)]??0),wide:Ii(c),tips:[[0,t-2],[-c,t*.7],[c,t*.5],[-c,t*.25]]}},leaf(n,e,t){let{M:i,S:r,P:s,d:a,sd:o,deck:l}=n,c=s.width+.4,h=Math.min(t>36?13:9,Math.round(t*.38)),u=t-h,d=m=>{let g=m/u;return m<u?c*(1-.24*Math.sin(Math.min(1,g/.72)*Math.PI)+.06*g):c*1.06*(1-((m-u)/h)**1.5)},f=Gs(t,a,d),p=Ii(c*1.06)*2+1;i.card("blade edges","z",[0,e,0],p,t,zs(n,f,()=>99,u));let x=s.runes==="none"?0:Math.min(9,u);return x&&i.cube("blade root",[0,e,0],[5,x,2],n.letters(We(r,{groove:!0,dark:.9}),r,[l[0]],{x:1,y:2}),{skip:["down"]}),i.cube("blade spine",[0,e+x,0],[1,t-5-x,1],(m,g,_)=>W(r,m==="south"||m==="west"?5.4:m==="up"?6:2+(Se(g,_>>2,o)>.8?1:0)),{rot:["y",45,[0,e,0]],skip:["down"]}),{inside:(m,g)=>Math.abs(m)*a<(f[Math.floor(g*a)]??0),wide:Ii(c),tips:[[0,t-2],[-c,t*.62],[c,t*.5],[0,t*.4]]}},needle(n,e,t){let{M:i,S:r,P:s,d:a,sd:o,deck:l}=n,c=Math.min(12,Math.round(t*.4)),h=.5+(s.width-3)*.4,u=p=>p<c?h+1:p<t-5?h+.4-(p-c)/t*.7:(h-.1)*(1-((p-t+5)/5)**1.4),d=Gs(t,a,u),f=Ii(h+1)*2+1;return i.card("blade edges","z",[0,e,0],f,t,zs(n,d,()=>99,t-5)),i.cube("blade root",[0,e,0],[3,c-1,2],Mc(r,{seed:o}),{skip:["down"]}),i.cube("blade line",[0,e+c-1,0],[1,t-c-4,1],(p,x,m)=>W(r,p==="west"||p==="up"?6:p==="south"||p==="north"?4.6-(Se(x,m>>2,o)>.8?1.4:0):2),{rot:["y",45,[0,e,0]],skip:["down"]}),{inside:(p,x)=>Math.abs(p)*a<(d[Math.floor(x*a)]??0)+a,wide:Ii(h)+2,tips:[[0,t-1],[0,t*.7],[0,t*.5],[0,t*.3]]}},curved(n,e,t){let{M:i,S:r,P:s,d:a,sd:o}=n,l=s.width*.5+2,c=s.bend*Math.max(1,t/32),h=v=>-c*(v/t)**1.8,u=v=>l*(1-.18*v/t),d=Math.ceil(l/2+c)+1,f=d*2,p=t*a,x=Array.from({length:p},(v,M)=>{let w=(M+.5)/a,S=Math.round((h(w)-l/2)*a),b=S+Math.round(u(w)*a),y=w>t-4.5?Math.round(((w-t+4.5)/4.5)**1.3*u(w)*a):0;return[S,Math.max(S+1,b-y)]}),m=(v,M)=>{let w=x[M];if(!w||v<w[0]||v>=w[1])return null;let S=v-w[0],b=w[1]-1-v,y=M/a,R=w[1]-w[0],A=y>t-4.5,P=a*(1.15+.5*Math.sin(y*1.25+o)+.3*Math.sin(y*2.9));if(M===p-1||x[M+1]&&v>=x[M+1][1])return W(r,6);if(b===0)return W(r,6);if(b<P||A)return W(r,A?5:5.2-b/a*.3);if(b<P+1)return W(r,a>1?4:3.2);if(S===0)return W(r,4.4);let D=Math.round(R*.42);return S===D?W(r,4.2):W(r,S<D?.8+(Se(v,M>>2,o)>.8?.8:0):2)};i.card("blade","z",[0,e,0],f,t,(v,M,w,S)=>m(v-w/2,S-1-M),{group:"blade"});let g=Math.max(3,Math.round(t/6)),_=Math.floor((t-5)/g);for(let v=0;v<g;v++){let M=v*_;i.cube("blade back "+(v+1),[Math.round((h(M+_/2)-l/2+1)*2)/2,e+M,0],[1,_,1],(w,S,b,y,R)=>W(r,w==="up"?5:w==="west"?3.6:w==="east"?1.4:a>1&&(w==="south"?S===0:S===y-1)?3:1.4),{group:"blade",skip:v?[]:["down"]})}return{inside:(v,M)=>!!m(Math.floor(v*a),Math.floor(M*a)),wide:d,z:1.45,turn:!0,tips:[[-c,t-2],[h(t*.7),t*.7],[h(t*.5)+1,t*.5],[0,t*.25]]}},sabre(n,e,t){let{M:i,S:r,P:s,d:a,sd:o,deck:l}=n,c=s.width*.5+2,h=t*(.16+s.bend*.03),u=S=>-h*(S/t)**2.1,d=S=>{let b=S/t;return b<.45?c:b<.74?c+2.2*Qv((b-.45)/.29):(c+2.2)*(1-((b-.74)/.26)**1.8)},f=t*a,p=Math.ceil(h+c/2)+1,x=p*2,m=Array.from({length:f},(S,b)=>{let y=(b+.5)/a,R=Math.round((u(y)-c/2)*a);return[R,R+Math.max(1,Math.round(d(y)*a))]}),g=(S,b)=>{let y=m[b];if(!y||S<y[0]||S>=y[1])return null;let R=S-y[0],A=y[1]-y[0],P=A-1-R,D=m[b+1],L=b===f-1||D&&S>=D[1];if(P===0||L)return W(r,6);if(P<a)return W(r,5.2);if(R===0)return W(r,2.2);let F=Math.round(A*.34);return b>10*a&&b<f*.8&&R===F?W(r,1.3):a>1&&R===F+1&&b>10*a&&b<f*.8?W(r,4.6):W(r,3.4+(((b*.6+R)/a%8+8)%8<1.6?.9:0)-(Se(R,b>>2,o)>.87?.7:0))};i.card("blade","z",[0,e,0],x,t,(S,b,y,R)=>g(S-y/2,R-1-b),{group:"blade"});let _=c>=4.5?5:3,v=Math.min(10,Math.round(t*.3));i.cube("blade root",[Math.round((u(v/2)-c/2+_/2)*2)/2,e,0],[_,v,2],s.runes==="none"||_<5?We(r,{groove:!0,dark:.7}):n.letters(We(r,{groove:!0,dark:.9}),r,[l[0]],{x:1,y:2}),{skip:["down"]});let M=Math.max(3,Math.round(t/7)),w=Math.floor((t*.9-v)/M);if(w>0)for(let S=0;S<M;S++){let b=v+S*w,y=Math.atan2(u(b)-u(b+w),w)/eM>13,R=u(b)-c/2+1;i.cube("blade back "+(S+1),[y?R:Math.round((u(b+w/2)-c/2+1)*2)/2,e+b,S%2?.04:-.04],[1,w+(y?1:0),1],(A,P,D,L,F)=>W(r,A==="up"?5:A==="west"?3.8:A==="east"?1.4:2.4),{group:"blade",...y?{rot:["z",22.5,[R,e+b,0]]}:{}})}return{inside:(S,b)=>!!g(Math.floor(S*a),Math.floor(b*a)),wide:p,z:1.55,turn:!0,tips:[[u(t)-c/2+.5,t-2],[u(t*.7)+1,t*.7],[u(t*.5)+1,t*.5],[c/2-1,t*.25]]}}},um={hook:["...##..","..####.","...####","....###",".....##","..#####","######.",".####..","..##..."],fang:[".....#.","....##.","...###.","..####.","..####.","#######","######.",".####..","..#...."],leaf:["...#...","..###..",".#####.",".######","#######","######.","#####..",".###...","......."],none:null},nM={hook:["..##.",".##..","..##.","...##","#####",".###."],fang:["...#.","..##.",".###.","####.","###..",".#..."],leaf:["..#..",".###.","#####","#####","####.",".##.."],none:null},hm=n=>(e,t,i,r,s)=>{let a=(t+.5)/r,o=(i-1-e+.5)/s,l=.8+3.6*(1-(2*a-.9)**2*.82),c=o-(i/s-1-l);return c<0||c>1.05+.3/s?null:W(n,c<.55?2.4:5)},iM={...vc,winged(n,e){let{M:t,P:i,gold:r,stone:s,slim:a}=n,o=i.guard,l=um[i.wing];t.cube("guard block",[0,e,0],[7-a*2,5-a,5-a],U(r),{}),Er(n,e+2.5-a/2,5-a,3-a,.9);for(let c of[1,-1]){let h=[c*(3-a),e+2.5-a/2,0],u=c>0?"right":"left",d=["z",c*i.rise,h];if(a){t.cube(u+" arm",[c*(2+o/2),e+1,0],[o,2,2],U(r),{rot:d,flipX:c<0,skip:[c>0?"west":"east"]}),l?t.card(u+" wing","z",[c*(2+o+1),e-.5,.25],5,6,Wa(r,nM[i.wing]),{rot:d,flipX:c<0}):t.cube(u+" end",[c*(2+o),e+.5,0],[2,3,3],U(r),{rot:d,flipX:c<0});continue}t.cube(u+" arm",[c*(3+o/2),e+1,0],[o,3,3],U(r),{rot:d,flipX:c<0,skip:[c>0?"west":"east"]}),l?t.card(u+" wing","z",[c*(3+o+1),e-1,.25],7,9,Wa(r,l),{rot:d,flipX:c<0}):t.cube(u+" end",[c*(3+o),e+.5,0],[3,4,4],U(r),{rot:d,flipX:c<0})}return e+4-a},cross(n,e){let{M:t,P:i,gold:r,stone:s,slim:a}=n,o=i.guard;t.cube("guard block",[0,e,0],[6-a,4-a,5-a],U(r),{}),Er(n,e+2-a/2,5-a,2,.9);for(let l of[1,-1]){let c=[l*2,e+2-a/2,0],h=l>0?"right":"left",u=["z",l*i.rise,c];t.cube(h+" arm",[l*(2+o/2),e+1-a/2,0],[o,2,3-a],U(r,{glint:!1}),{rot:u,flipX:l<0,skip:[l>0?"west":"east"]}),t.cube(h+" end",[l*(2+o),e,0],[2,4-a,4-a],U(r),{rot:u,flipX:l<0})}return e+3-a},vee(n,e){let{M:t,P:i,gold:r,stone:s}=n,a=i.guard+2,o=n.slim;t.cube("guard block",[0,e,0],[6-o,5-o,5-o],U(r),{}),Er(n,e+2.5-o/2,5-o,3-o,.9);for(let l of[1,-1]){let c=[l*2,e+2,0],h=l>0?"right":"left",u=["z",l*Math.max(22.5,i.rise),c];t.cube(h+" arm",[l*(2+a/2),e+1,0],[a,2,2],U(r,{glint:!1}),{rot:u,flipX:l<0,skip:[l>0?"west":"east"]}),t.card(h+" ring","z",[l*(2+a+2),e-1,.25],6,6,Wa(r,[".####.","######","##..##","##..##","######",".####."]),{rot:u,flipX:l<0}),t.cube(h+" ring heart",[l*(2+a+2),e+1,0],[2,2,2],s(.35),{rot:u,flipX:l<0,skip:["up","down","east","west"]})}return e+4},lobed(n,e){let{M:t,P:i,gold:r,stone:s}=n,a=i.guard*2+1|1,o=n.slim;t.cube("guard",[0,e,0],[a,3,5-o],(l,c,h,u,d,f)=>{let p=U(r)(l,c,h,u,d,f),x=c/f|0;return(l==="south"||l==="north")&&x>1&&x<a-2&&(h/f|0)===1&&(x+1)%3===0?W(r,f>1&&c%2&&h%2?2.4:.8):p},{});for(let l of[1,-1])t.cube(l>0?"right end":"left end",[l*(a/2),e-.5,0],[3-o,3-o,4-o],U(r),{rot:["z",45,[l*(a/2),e+1,0]]});return t.cube("band",[0,e+3,0],[7,1,4-o],U(r,{glint:!1}),{skip:["down"]}),Er(n,e+1.5,5-o,2,1),e+3},disc(n,e){let{M:t,gold:i,stone:r}=n;return n.slim?(t.cube("disc",[0,e,0],[7,1,7],U(i),{}),t.cube("disc turned",[0,e+.2,0],[6,1,6],U(i,{glint:!1}),{rot:["y",45,[0,e,0]]}),t.cube("collar",[0,e+1,0],[4,2,2],U(i),{skip:["down"]}),n.gemmed&&Er(n,e+2,2,2,1.1),e+2):(t.cube("seat",[0,e,0],[5,1,5],U(i,{glint:!1}),{}),t.cube("disc",[0,e+1,0],[9,2,9],U(i),{}),t.cube("disc turned",[0,e+1.5,0],[8,1,8],U(i,{glint:!1}),{rot:["y",45,[0,e,0]]}),t.cube("collar",[0,e+3,0],[5,3,3],(s,a,o,l,c,h)=>{let u=U(i)(s,a,o,l,c,h);return(s==="south"||s==="north")&&(a+o)%(2*h)<h?W(i,u[1]-1):u},{skip:["down"]}),Er(n,e+4.5,3,2,1.1),e+4)},swept(n,e){let{M:t,P:i,gold:r,stone:s}=n,a=i.guard-1,o=n.slim;t.cube("guard heart",[0,e-1,0],[6-o,7-o,5-o],U(r),{}),t.cube("heart point",[0,e+3.5,0],[4-o,4-o,4-o],U(r,{glint:!1}),{rot:["z",45,[0,e+5,0]]}),Er(n,e+2.5-o/2,5-o,3-o,1);for(let l of[1,-1]){let c=[l*2,e+2,0],h=l>0?"right":"left",u=["z",-22.5,c];t.cube(h+" arm",[l*(2+a/2),e+1,0],[a,2,2],U(r,{glint:!1}),{rot:u,flipX:l<0,skip:[l>0?"west":"east"]}),t.cube(h+" knob",[l*(2+a),e+.5,0],[3,3,3],U(r),{rot:u,flipX:l<0})}return e+4},cup(n,e){let{M:t,P:i,gold:r,stone:s}=n,a=i.grip2,o=i.guard*2+1;if(n.slim){t.cube("bowl",[0,e,0],[7,1,7],U(r),{}),t.cube("bowl turned",[0,e+.3,0],[6,1,6],U(r,{glint:!1}),{rot:["y",45,[0,e,0]]}),t.cube("bowl top",[0,e+1,0],[5,1,5],U(r),{skip:["down"]}),t.cube("bars",[0,e+2,0],[o,1,1],U(r,{glint:!1}),{});for(let c of[1,-1])t.cube(c>0?"right knob":"left knob",[c*o/2,e+1.5,0],[2,2,2],U(r),{rot:["z",45,[c*o/2,e+2.5,0]]});return t.cube("stone",[0,e+1.6,0],[2,2,2],s(1),{rot:["y",45,[0,e,0]],skip:["down"]}),t.card("hand bow","z",[3.5,2,0],5,a+2,hm(r),{}),e+3}t.cube("bowl",[0,e,0],[9,2,9],U(r),{}),t.cube("bowl turned",[0,e+.5,0],[8,1,8],U(r,{glint:!1}),{rot:["y",45,[0,e,0]]}),t.cube("bowl top",[0,e+2,0],[7,2,7],U(r),{skip:["down"]}),t.cube("bars",[0,e+4,0],[o,1,1],U(r,{glint:!1}),{});for(let c of[1,-1])t.cube(c>0?"right knob":"left knob",[c*o/2,e+3.5,0],[2,2,2],U(r),{rot:["z",45,[c*o/2,e+4.5,0]]});t.cube("stone",[0,e+4,0],[3,2,3],s(1),{rot:["y",45,[0,e,0]],skip:["down"]});let l=a+1;return t.card("hand bow","z",[4.5,3,0],5,l,hm(r),{}),e+5},block(n,e){let{M:t,P:i,gold:r,stone:s,timber:a,sd:o}=n,l=(i.guard-1)*2+1,c=Gn(a,{seed:o});t.cube("guard",[0,e,0],[l,4,6],(h,u,d,f,p,x)=>h==="up"||h==="down"?W(a,h==="up"?4.4:1):W(a,3.5+Ht(d,x)*1.4-Ht(p-1-d,x)*1.5+(Se(u>>2,d,o)>.6?.7:0)-(Se(u>>3,d,o+1)>.75?.9:0)+(h==="west"?.4:h==="east"?-.8:0)),{});for(let h of[1,-1])t.cube(h>0?"right end":"left end",[h*l/2,e+.5,0],[3,3,5],U(r,{glint:!1}),{rot:["z",45,[h*l/2,e+2,0]]});return t.cube("plate",[0,e+4,0],[l-2,1,5],U(r),{skip:["down"]}),Er(n,e+2,6,3,1),e+4}},Sc=(n,e,t,i)=>{let r=4-n.slim;Zr(n,e,0,t,i,r),n.M.cube("ring",[0,t+i-1,0],[r+1+(e==="fur"?2:0),1,r+1+(e==="fur"?2:0)],U(n.gold,{glint:!1}),{})},rM={leather(n,e,t){Sc(n,"leather",e,t)},cloth(n,e,t){Sc(n,"cloth",e,t)},cord(n,e,t){Sc(n,"cord",e,t)},fur(n,e,t){Sc(n,"fur",e,t)},double(n,e,t){let{M:i,gold:r,slim:s}=n,a=Math.floor(t/2);Zr(n,"leather",0,e,a+1,4-s,{name:"grip low",ends:!1}),Zr(n,"leather",0,e+a+1,t-a-1,4-s,{name:"grip high"}),i.cube("waist",[0,e+a,0],[5-s,2,5-s],U(r),{})},...Object.fromEntries(["crossed","studded","rope","scales","wire","ribbed","bamboo","vine","chain"].map(n=>[n,(e,t,i)=>{let r=4-e.slim;Zr(e,n,0,t,i,r),["ribbed","scales","wire","rope"].includes(n)||e.M.cube("ring",[0,t+i-1,0],[r+1,1,r+1],U(e.gold,{glint:!1}),{})}]))},dm={diamond({M:n,gold:e,stone:t,slim:i}){n.cube("pommel",[0,i/2,0],[4-i,4-i,5-i],U(e),{rot:["z",45,[0,2,0]]}),n.cube("pommel stone",[0,1,0],[2,2,6],t(.5),{rot:["z",45,[0,2,0]],skip:wc})},wheel({M:n,gold:e,stone:t,slim:i}){if(i){n.cube("pommel",[0,-1,0],[5,3,2],U(e),{}),n.cube("pommel tall",[0,-2,0],[3,5,1],U(e,{glint:!1}),{}),n.cube("pommel neck",[0,2,0],[2,1,2],U(e,{glint:!1}),{}),n.cube("pommel stone",[0,-.5,0],[2,2,3],t(.5),{rot:["z",45,[0,.5,0]],skip:wc});return}n.cube("pommel",[0,-1,0],[6,4,3],U(e),{}),n.cube("pommel tall",[0,-2,0],[4,6,2],U(e,{glint:!1}),{}),n.cube("pommel stone",[0,0,0],[2,2,4],t(.5),{rot:["z",45,[0,1,0]],skip:wc})},ball({M:n,gold:e,slim:t}){if(t){n.cube("pommel",[0,0,0],[3,3,3],U(e,{glint:!1}),{}),n.cube("pommel belt",[0,.5,0],[4,2,4],U(e),{});return}n.cube("pommel",[0,-1,0],[4,4,4],U(e,{glint:!1}),{}),n.cube("pommel belt",[0,0,0],[6,3,6],U(e),{})},lobes({M:n,gold:e,slim:t}){if(t){n.cube("pommel bar",[0,2,0],[7,1,4],U(e),{}),n.cube("pommel middle",[0,0,0],[3,2,3],U(e),{});for(let i of[1,-1])n.cube(i>0?"right lobe":"left lobe",[i*2.5,.5,0],[2,2,2],U(e,{glint:!1}),{rot:["z",45,[i*2.5,1.5,0]]});return}n.cube("pommel bar",[0,2,0],[9,2,5],U(e),{}),n.cube("pommel middle",[0,-1,0],[4,3,4],U(e),{});for(let i of[1,-1])n.cube(i>0?"right lobe":"left lobe",[i*3,0,0],[3,3,3],U(e,{glint:!1}),{rot:["z",45,[i*3,1.5,0]]})},cap({M:n,gold:e,slim:t}){n.cube("pommel",[0,1,0],[5-t,3-t,4],U(e),{}),n.cube("pommel foot",[0,t*.5,0],[3-t,1,2],U(e,{glint:!1}),{skip:["up"]})},hook({M:n,gold:e,stone:t}){n.cube("pommel",[0,1,0],[5,3,5],U(e),{rot:["z",-22.5,[0,3,0]]}),n.cube("pommel beak",[-3.5,0,0],[4,3,3],U(e,{glint:!1}),{rot:["z",-45,[-2,2,0]]})},ring({M:n,gold:e}){n.cube("pommel",[0,2,0],[5,2,5],U(e),{}),n.card("pommel ring","z",[0,-3,0],7,6,Wa(e,[".#####.","##...##","#.....#","#.....#","##...##",".#####."])),n.cube("pommel ring foot",[0,-3,0],[3,1,1],U(e,{glint:!1}),{})},spike({M:n,gold:e}){n.cube("pommel",[0,1,0],[5,3,5],U(e),{}),n.cube("pommel spike",[0,-2,0],[2,3,2],U(e,{soft:.4}),{rot:["y",45,[0,0,0]],skip:["up"]}),n.cube("pommel tip",[0,-4,0],[1,2,1],U(e,{glint:!1}),{skip:["up"]})},claw({M:n,gold:e,stone:t}){n.cube("pommel",[0,2,0],[5,2,5],U(e),{}),n.cube("pommel stone",[0,-2,0],[3,4,3],t(1),{rot:["y",45,[0,0,0]],skip:["up"]});for(let[i,r,s]of[["right",1,0],["left",-1,0],["front",0,1],["back",0,-1]])n.cube("pommel claw "+i,[r*2.5,-2,s*2.5],[1,4,1],U(e,{glint:!1}),{rot:[r?"z":"x",r?-r*22.5:s*22.5,[r*2.5,2,s*2.5]]})},globe({M:n,timber:e,gold:t,sd:i,slim:r}){let s=(a,o,l,c,h,u)=>W(e,(a==="up"?4.6:a==="down"?1:3.4+Ht(l,u)*1.3-Ht(h-1-l,u)*1.3+(o<c/3?.7:o>c*.7?-.9:0))+(Se(o>>2,l,i)>.8?.7:0));n.cube("pommel",[0,-2,0],[4-r,5,4-r],s,{}),n.cube("pommel belt",[0,-1,0],[6-r,3,6-r],s,{}),n.cube("pommel ring",[0,3,0],[5-r,1,5-r],U(t,{glint:!1}),{})}},fm=[...Object.keys(tM),...Object.keys(nm)],pm=[...Object.keys(iM).filter(n=>!vc[n]),...Object.keys(vc)],mm=Object.keys(rM),gm=[...Object.keys(dm),...Object.keys(za)],xm=Object.keys(um);var sM=n=>Cu(n.map(e=>[...e].map(t=>t==="#"?1:0))).map(e=>e.map(t=>t?"#":".").join("")),yc=(n,e)=>{let t=n.split("|");return{1:t,2:e?e.split("|"):sM(t)}},aM=[".#.|#.#|.#.|#.#|.#.","#..|##.|###|##.|#..","###|..#|###|#..|###",".#.|.#.|###|#.#|#.#","#.#|.#.|#.#|.#.|#.#","###|#.#|#.#|#.#|###","#.#|###|.#.|###|#.#","..#|.##|###|.##|..#","#.#|#.#|.#.|.#.|###","##.|.#.|.##|.#.|##."],oM=[".#.|#.#|.#.","#..|##.|###","###|..#|##.",".#.|#.#|#.#","#.#|.#.|#.#","###|#.#|###","#.#|###|.#.","..#|.##|###","#.#|.#.|###","##.|.##|##."],lM=[[".#.|###|#.#|###|.#.","..##..|#....#|..##..|.####.|##..##|##..##|.####.|..##..|#....#|..##.."],[".##|##.|#..|##.|.##","..###.|.###..|###...|##....|##....|##....|##....|###...|.###..|..###."],[".#.|###|.#.|#.#|...","..##..|..##..|..##..|######|######|.####.|.####.|##..##|#....#|......"],["...|.#.|###|###|...","......|..##..|.####.|.#####|######|######|......|.#.#..|..#.#.|......"],[".#.|.#.|###|###|.#.","..##..|..##..|.####.|.####.|######|##.###|##.###|###.##|.####.|..##.."],["#..|.#.|..#|.#.|#..","##....|####..|..####|....##|....##|..####|####..|##....|##....|####.."],["#..|#.#|###|###|.#.","..#...|..##..|.###..|.####.|####.#|######|##.###|##..##|.#..#.|..##.."],["..#|.##|###|##.|#..","....##|...###|..####|.###.#|.##.##|##.###|#.####|.####.|.##...|#....."],["...|###|#.#|###|...","......|..##..|.####.|##..##|#.##.#|#.##.#|##..##|.####.|..##..|......"],["...|.#.|.#.|###|###","......|...#..|..##..|..###.|.####.|.##.##|##..##|#....#|######|######"]],cM=[["###|#.#|###",".####.|##..##|#.##.#|#.##.#|##..##|.####."],[".##|#..|.##",".####.|###...|##....|##....|###...|.####."],[".#.|###|#.#","..##..|######|.####.|.####.|##..##|#....#"],[".#.|###|...","..##..|.####.|######|######|......|.#..#."],[".#.|###|###","..##..|..##..|.####.|##.###|##.###|.####."],["#..|.#.|#..","##....|####..|..####|..####|####..|##...."],["#..|###|.#.","..#...|.##.#.|.#####|######|##.##.|.####."],["..#|##.|#..","....##|..####|.###.#|##.##.|#.###.|.##..."],[".#.|#.#|.#.","..##..|.####.|##..##|##..##|.####.|..##.."],["...|.#.|###","......|..#...|.###..|.####.|##.###|######"]],Ec={letters:[ks,Pu],marks:[aM.map(n=>yc(n)),oM.map(n=>yc(n))],sky:[lM.map(n=>yc(...n)),cM.map(n=>yc(...n))]};var _m=()=>se("stone","bone");var vm={drill(n,e){let{M:t,S:i,gold:r,sd:s,P:a}=n,o=5,l=(d,f,p,x,m,g)=>d==="up"?W(i,4.4):d==="down"?W(i,.8):W(i,2.4+((p*1.6+f)%(4*g)<1.5*g?2.8:0)+(d==="south"||d==="west"?.4:-.8));t.cube("gearbox",[0,e-5,0],[9,7,8],U(r),{}),t.cube("gearbox side",[0,e-4,0],[12,5,5],U(r,{glint:!1}),{});for(let d of[1,-1])t.cube(d>0?"right crank":"left crank",[d*7,e-3,0],[2,3,3],We(i,{seed:s}),{});let c=e+2,h=a.point>10?5:4;for(let d=0;d<o;d++){let f=10-d*2;t.cube("drill "+(d+1),[0,c,0],[f,h,f],l,{rot:d%2?["y",45,[0,c,0]]:void 0,skip:["down"]}),c+=h}let u=(d,f)=>{let p=(f-e-2)/(o*h+2),x=6.6*(1-p)+.4;return p>=0&&p<=1&&Math.abs(d)<x+(((f*1+(d>0?0:2))%4+4)%4<1.6?1.5*(1-p):0)};return n.cut("drill thread",u,[-9,e+2,9,c+2],i,{edge:1,sharp:(d,f)=>Math.abs(d)>3}),n.gemmed&&n.jewel(n,e-1.5,8,3,1),{height:c+2,side:!1,hang:e-9}},anchor(n,e){let{M:t,S:i,gold:r,sd:s}=n,a=Pt(it([[0,e+5,2.2],[7,e+4,2.1],[12.6,e,1.8],[15.6,e-6,1.4]])),o=Pt(Je([[19.6,e-5.4],[15.8,e-13.4],[10.6,e-7.6],[14,e-7.4],[15.6,e-5]]));n.cut("anchor arms",Tt(a,o),[-21,e-14,21,e+9],i,{kind:"forged",sharp:(c,h)=>h<e-6,edge:1.4});let l=We(i,{seed:s,band:12});t.cube("crown",[0,e-1,0],[6,8,5],U(r),{});for(let c of[1,-1]){let h=c>0?"right":"left";n.box(h+" arm",c*5.5,e+2.6,0,7,3,3,l,{rot:["z",0,[0,e,0]]}),t.cube(h+" arm bend",[c*11,e+1,0],[6,3,3],l,{rot:["z",-c*45,[c*10.6,e+2,0]]})}return t.cube("crown point",[0,e+7,0],[3,3,3],U(r,{glint:!1}),{rot:["y",45,[0,e,0]]}),n.gemmed&&n.jewel(n,e+3,5,3,1),e+10},talon(n,e){let{M:t,gold:i,sd:r}=n,s=_m(),a=se("stone","flint"),o=(c,h,u)=>it([[0,e+h,u],[c*.5,e+h+1.6,u*.95],[c*.85,e+h-1.6,u*.7],[c,e+h-8,.3]]);n.cut("talons",Tt(o(20,5.5,2.1),o(14.5,-.6,1.9)),[-2,e-10,21,e+10],a,{kind:"bone",sharp:(c,h)=>c>12,edge:1});for(let c of[1,-1])n.cut(c>0?"talon front":"talon back",o(17,2.5,1.9),[-2,e-7,18,e+8],a,{kind:"bone",tone:.3},{z:c*1.6,rot:["y",-c*22.5,[0,e,0]]});let l=Et(s,{seed:r});n.box("paw",1,e-3,0,8,10,7,l,{});for(let[c,h]of[[1,e+4.4],[2,e-1.6]])t.cube("knuckle joint "+c,[6,h,0],[4,4,5],l,{rot:["z",45,[6,h+2,0]]});return n.cut("spur",it([[0,e+2,1.7],[-5,e+3,1.4],[-9,e+.4,.3]]),[-10,e-1,1,e+6],a,{kind:"bone"}),t.cube("cuff",[0,e-5,0],[6,2,6],U(i,{glint:!1}),{}),n.gemmed&&n.jewel(n,e+1.5,7,3,1),e+8},star(n,e){let{M:t,S:i,gold:r,sd:s,P:a}=n,o=a.point+6,l=e+3,c=(p,x)=>{let m=Math.cos(p),g=Math.sin(p);return(_,v)=>{let M=_*m+(v-l)*g,w=-_*g+(v-l)*m;return M>0&&M<x&&Math.abs(w)<2.9*(1-M/x)+.25}},h=Math.PI/180,u=[22.5,157.5,67.5,112.5].map((p,x)=>c(p*h,x>1?o*.72:o)),d=[-22.5,202.5].map(p=>c(p*h,o*.8));n.cut("spikes",Tt(...u,...d),[-o,l-8,o,Math.ceil(l+o*.75)],i,{sharp:(p,x)=>Math.hypot(p,x-l)>o*.5,edge:1});let f=We(i,{seed:s,band:9});for(let p of[1,-1])for(let x of[1,-1])n.box(`${p>0?"right":"left"} spike ${x>0?"high":"low"}`,p*(o*.28),l-1-(x>0,0),0,Math.round(o*.5),2,3,f,{rot:["z",p*x*22.5,[0,l,0]]});return t.cube("hub",[0,l-4,0],[7,8,6],U(r),{}),t.cube("hub turned",[0,l-3,0],[7,6,7],U(r,{glint:!1}),{rot:["y",45,[0,l,0]]}),n.gemmed&&n.jewel(n,l,7,3,1),Math.ceil(l+o*.75)},raven(n,e){let{M:t,S:i,gold:r,sd:s}=n,a=Tt(zt(0,e+3,7,6),Je([[-5,e+8],[-13,e+10.4],[-9.4,e+6.6],[-15,e+5.4],[-9.6,e+2.6],[-13.4,e-1],[-6,e-1]])),o=it([[3,e+4,4],[10,e+4,3.1],[16,e+.4,1.8],[19.4,e-6,.3]]);n.cut("feathers",a,[-16,e-4,8,e+11],i,{kind:"forged",sharp:h=>h<-8,edge:1}),n.cut("beak",Cn(o,(h,u)=>h>7&&Math.abs(u-(e+2.2-Math.max(0,h-9)*.8))<.5),[3,e-8,21,e+9],r,{tone:.5},{z:.06});let l=We(i,{seed:s,band:7}),c=n.gemmed?n.light:r;return n.box("raven head",0,e-2,0,9,9,7,(h,u,d,f,p,x)=>{let m=(u+.5)/x,g=(d+.5)/x;if(h==="south"||h==="north"){let _=h==="south"?m:f/x-m,v=Math.hypot(_-6,g-3.4);if(v<1)return W(c,5.6,n.gemmed?1:0);if(v<2)return W(i,0)}return l(h,u,d,f,p,x)},{}),n.box("beak body",7.5,e+1,0,7,5,5,U(r),{rot:["z",-22.5,[5,e+3,0]]}),n.box("beak middle",13.4,e-.4,0,5,3,3,U(r,{glint:!1}),{rot:["z",-45,[13,e+1,0]]}),t.cube("neck ring",[0,e-4,0],[7,2,7],U(r,{glint:!1}),{}),{height:e+11,side:!0}}},Mm={hand(n,e){let{M:t,gold:i,sd:r,P:s}=n,a=_m(),o=Et(a,{seed:r}),l=s.width,c=s.length,h=[-l,-l*.36,l*.3,l*.92],u=[.86,1.06,1,.8],d=h.map((m,g)=>it([[m*.72,e+6,1.3],[m*1.04,e+6+(c-4)*.5*u[g],1.25],[m*.96,e+5+(c-1)*u[g],.9]])),f=h.map((m,g)=>zt(m*1.02,e+6+(c-4)*.52*u[g],2.1,1.5)),p=Je([[-2,e-1],[-l*.9,e+4],[-l*.9,e+8],[l*.85,e+8],[l*.9,e+4],[2,e-1]],!0),x=it([[l*.6,e+2,1.5],[l+3,e+5,1.3],[l+5,e+10.6,.8]]);return n.cut("hand",Tt(p,x,...d,...f),[-l-3,e-2,l+7,Math.ceil(e+7+c)],a,{kind:"bone",sharp:(m,g)=>g>e+c,edge:1}),t.cube("palm",[0,e+1,0],[Math.round(l*1.3),5,3],o,{}),h.forEach((m,g)=>t.cube("finger "+(g+1),[m*.88,e+6,0],[2,Math.round((c-4)*.48*u[g]),2],o,{rot:["z",0,[m,e,0]]})),t.cube("wrist",[0,e-3,0],[4,4,4],o,{}),t.cube("bracelet",[0,e-5,0],[6,2,6],U(i),{}),n.gemmed&&n.jewel(n,e+3.4,3,3,1),{height:Math.ceil(e+6+c),at:4}},shell(n,e){let{M:t,S:i,gold:r,P:s}=n,a=s.width+2,o=s.length,l=(u,d)=>Math.atan2(u,d-e+2),c=(u,d)=>o*(.96+.05*Math.abs(Math.cos(l(u,d)*6))),h=(u,d)=>d>e-1&&Math.hypot(u*(o/a)*.92,d-e+2)<c(u,d)&&Math.abs(u)<2+(d-e+1)*1.05;n.cut("shell",h,[-a-2,e-1,a+2,e+o+1],i,{vein:(u,d)=>{let f=Math.abs((l(u,d)*6/Math.PI+60)%1-.5);return d>e+3&&f<.13},sharp:(u,d)=>d>e+o*.6,edge:1.2});for(let u of[1,-1])t.cube(u>0?"right ear":"left ear",[u*3.4,e-1,0],[4,3,3],U(r),{rot:["z",u*22.5,[0,e,0]]});return t.cube("shell foot",[0,e-3,0],[5,5,5],U(r,{glint:!1}),{}),t.cube("shell back",[0,e+1,0],[5,Math.round(o*.5),2],We(i,{seed:n.sd}),{}),n.gemmed&&n.jewel(n,e+2,5,3,1),e+o+1}};var wm=["up","down","east","west"],ym=n=>Wt("cord",se("leather",n.P.leather,{span:.8}),se("leather","tan",{span:.7}),{seed:n.sd,len:6}),Kr=(n,e,t=3,i=5,r=0)=>{let s=ym(n);for(let a=0;a<t;a++)n.M.cube("lashing "+(a+1),[r,e+a*2,(a%4-1.5)*.05],[i,1,i],s,{rot:["z",a%2?22.5:-22.5,[r,e+a*2+.5,0]]})},Xa=(n,e,t=2)=>{let i=Jt(n.timber,{seed:n.sd});return n.M.cube("handle end",[0,e,0],[3,t,3],i,{skip:["down"]}),n.solid(-1.5,e,1.5,e+t),e+t},Vs=()=>se("stone","bone"),Hs=n=>{let e=n.gemmed?n.P.gem:"moonstone";return{R:se("gem",e,{L:.64,span:1.05}),G:Yr(e)}},hM=(n,e,t,i,r,s,a,{z:o=0}={})=>{let{M:l,sd:c}=n,{R:h,G:u}=Hs(n),d=Math.max(1,r-s),f=["z",a,[t,i,o]],p=(g,_,v,M,w,S)=>{let b=(_+.5)/M,y=g==="up"?1:0;return W(h,g==="south"||g==="west"?4.9-b*1.6+(v<S?.7:0)+y:g==="up"?5.6:2.6-b*.9+((v+_)%(7*S)<S?1.6:0))},x=Math.ceil(s*1.5)+Math.ceil(s*1.5)%2,m=(g,_)=>{let v=Math.abs(g-t),M=_-i;return v<(M<d?s*.68:s*.72*(1-(M-d)/(s*1.7)))};return n.cut(e,m,[t-x/2,i,t+x/2,i+Math.ceil(d+s*1.7)],h,{kind:"crystal",tone:.3,vein:s>2?(g,_)=>Math.abs(g-t-.2)<.5&&_-i>1&&_-i<d&&Math.floor(_)%5<3:null,light:.5},{z:o,rot:f}),[p,f,d]},Li=(n,e,t,i,r,s,a,o={})=>{let[l,c,h]=hM(n,e,t,i,r,s,a,o);s>1&&n.M.cube(e+" body",[t,i,o.z||0],[Math.max(1,s-1),h,s],l,{rot:c,skip:["down"]})},Bu={...vm,classic(n,e){let{M:t,S:i,sd:r}=n,s=n.P.point-11,a=Tt(it([[-1,e+.6,2.5],[6,e+.7,2.3],[12+s*.5,e-1.6,1.7],[17+s,e-5.6,.8],[19+s,e-7.8,.3]]),it([[1,e+.6,2.5],[-6,e+.7,2.3],[-12,e-1.2,1.8],[-16.5,e-4.2,1.6],[-18.2,e-5.8,1.5]]));n.cut("bow",a,[-21,e-10,21+Math.max(0,s),e+4],i,{kind:"forged",sharp:l=>l>15+s||l<-16.4,edge:2});let o=ri(i,{seed:r});for(let l of[1,-1])n.box(l>0?"right arm":"left arm",l*5.5,e-1,0,7,3,3,o,{rot:["z",0,[0,e,0]]}),t.cube(l>0?"right fall":"left fall",[l*11.5,e-1,0],[6,2,2],o,{rot:["z",-l*22.5,[l*9,e,0]]});return t.cube("eye",[0,e-2.5,0],[5,6,5],o,{}),n.gemmed&&n.jewel(n,e+.5,5,2,.9),Xa(n,e+3.5)},mattock(n,e){let{M:t,S:i,gold:r,sd:s}=n,a=We(i,{seed:s,band:10}),o=(h,u,d,f,p,x)=>W(i,h==="up"?5:h==="east"?6:h==="down"?2:4.6);t.cube("eye",[0,e-4,0],[6,8,6],U(r),{}),n.box("adze arm",6,e-1.5,0,7,4,4,a,{skip:["west"]});let l=["z",-22.5,[8,e,0]];n.box("adze",13,e-1,0,9,2,7,a,{rot:l}),n.box("adze edge",18,e-.5,0,3,1,9,o,{rot:l});let c=Je([[-2,e+2.6],[-8,e+3.4],[-13,e+6.5],[-14.6,e+5],[-14.8,e-5],[-13,e-6.5],[-8,e-2.4],[-2,e-2]]);return n.cut("axe side",c,[-16,e-7,-1,e+7],i,{sharp:h=>h<-11.5,edge:1.6}),n.box("axe cheek",-6.5,e-2,0,7,4,3,a,{}),n.gemmed&&n.jewel(n,e,6,3,.9),t.cube("rim",[0,e+4,0],[4,1,4],U(r,{glint:!1}),{skip:["down"]}),e+5},ice(n,e){let{M:t,S:i,gold:r,sd:s}=n,a=it([[-1,e+1,1.9],[6,e+1.8,1.8],[12,e-.4,1.5],[17,e-6,1],[19.4,e-11,.3]]),o=h=>e+.4-Math.max(0,h-6)**1.75*.135,l=(h,u)=>h>5&&h<18&&u<o(h)+.2&&h*1.1%2<1;n.cut("beak",Cn(a,l),[-3,e-12,21,e+4],i,{sharp:h=>h>14,edge:1.2}),t.cube("beak core",[5,e,0],[8,2,2],We(i,{seed:s}),{rot:["z",0,[0,e,0]]}),t.cube("beak bend",[11.5,e,0],[5,2,1],We(i,{seed:s}),{rot:["z",-22.5,[9,e+1,0]]}),t.cube("head",[0,e-2,0],[4,6,4],U(r),{});let c=["z",22.5,[-3,e+1,0]];return n.box("scoop neck",-5,e,0,6,2,2,We(i,{seed:s}),{rot:c}),n.box("scoop",-10,e+.5,0,5,1,6,We(i,{seed:s}),{rot:c}),n.box("scoop edge",-13,e+.5,0,1,1,7,h=>W(i,h==="down"?3:6),{rot:c}),n.gemmed&&n.jewel(n,e+1,4,2,.9),t.cube("cap",[0,e+4,0],[3,1,3],U(r,{glint:!1}),{skip:["down"]}),e+5},flint(n,e){let{M:t,rock:i,sd:r}=n,s=Je([[-16.5,e-4.5],[-13,e-.5],[-8.5,e+2.6],[-3.5,e+4.4],[2,e+3.7],[6,e+4],[11,e+1.4],[15,e-2],[18,e-6.6],[13.6,e-4.4],[9,e-1.9],[4,e-2.9],[-1,e-2.5],[-6,e-3],[-11,e-2.4]]);n.cut("stone",s,[-18,e-8,19,e+5],i,{kind:"stone",sharp:o=>Math.abs(o)>12,edge:1.2});let a=ai(i,{seed:r});return n.box("stone core",5.5,e-1.5,0,7,4,4,a,{rot:["z",-22.5,[3,e,0]]}),n.box("stone core left",-6,e-1.5,0,7,4,3,a,{rot:["z",22.5,[-4,e,0]]}),t.cube("stone middle",[0,e-2,0],[6,6,5],a,{}),Kr(n,e-3,4,6),n.gemmed&&n.jewel(n,e+1,5,2,.9),e+6},hammer(n,e){let{M:t,S:i,gold:r,sd:s}=n,a=We(i,{seed:s,band:8});t.cube("eye",[0,e-3,0],[5,6,5],a,{}),n.box("neck",-4.5,e-1.5,0,4,4,4,a,{}),n.box("hammer",-8,e-3,0,5,7,7,a,{}),n.box("hammer face",-11,e-2,0,1,5,5,U(i,{glint:!1}),{});let o=Je([[2,e-1.6],[2,e+3],[8,e+2.8],[13,e+.6],[17,e-3.4],[16.2,e-4.4],[11,e-1.6],[7,e-.8]]);return n.cut("chisel",o,[1,e-5,18,e+4],i,{sharp:l=>l>13.5,edge:1.6}),n.box("chisel core",6.5,e-.5,0,8,3,4,a,{skip:["west"]}),n.box("chisel bend",12,e,0,6,2,5,a,{rot:["z",-22.5,[10,e+1,0]]}),t.cube("band",[0,e-5,.12],[5,2,5],U(r,{glint:!1}),{}),n.gemmed&&n.jewel(n,e+.5,5,2,.9),Xa(n,e+3,1)},crystal(n,e){let{M:t,rock:i,sd:r,P:s}=n,a=ai(i,{seed:r}),o=s.point;n.box("rock",0,e-3,0,8,8,7,a,{rot:["z",22.5,[0,e+1,0]]}),t.cube("rock turned",[0,e-2,0],[8,6,8],a,{rot:["y",45,[0,e,0]]}),Li(n,"right crystal",3,e+1,o+5,4,-45);for(let l of[1,-1]){n.box((l>0?"right":"left")+" long body",l*(3+(o+1)/2),e-1,0,o+1,3,3,(u,d,f,p,x,m)=>{let{R:g}=Hs(n);return W(g,(u==="up"||u==="south"?4.6:2.6)+((d+f)%(6*m)<m?1.2:0)-(f===x-1?.8:0)+(f===0?.8:0))},{rot:["x",45,[0,e+.5,0]]});let c=Je([[l*3,e+3],[l*(o+1),e+2.6],[l*(o+8),e-1.6],[l*(o+2),e-1.4],[l*3,e-2]]),h=l>0?[2,e-4,o+9,e+4]:[-o-9,e-4,-2,e+4];n.cut((l>0?"right":"left")+" long crystal",c,h,Hs(n).R,{kind:"crystal",vein:(u,d)=>Math.abs(d-e-.6)<.5&&Math.abs(u)<o&&Math.floor(Math.abs(u))%5<3,light:.5}),Li(n,(l>0?"right":"left")+" small crystal",l*3,e+3,7+(l>0?2:0),2,-l*22.5)}return Li(n,"top crystal",0,e+3,11,3,0),e+15},horn(n,e){let{M:t,sd:i}=n,r=Vs(),s=Et(r,{seed:i}),a=se("stone","flint"),o=Pt(it([[2,e+3,2.5],[8,e+5,2.3],[14,e+3.4,1.9],[18.4,e-2,1.3],[18.6,e-8,.4]]));n.cut("horns",o,[-21,e-9,21,e+8],a,{kind:"bone",tone:-.4});for(let h of[1,-1])t.cube(h>0?"right horn root":"left horn root",[h*5,e+2,0],[6,4,4],Et(a,{seed:i}),{rot:["z",h*22.5,[h*2,e+3,0]]}),t.cube(h>0?"right horn":"left horn",[h*12,e+3,0],[6,3,3],Et(a,{seed:i+1}),{rot:["z",-h*22.5,[h*9,e+5,0]]});let l=n.gemmed?se("gem",n.P.gem):null,c=(h,u,d,f,p,x)=>{let m=Math.abs((u+.5)/x-f/x/2),g=d/x;return(h==="south"||h==="north")&&m>.8&&m<2.9&&g>2.4&&g<5&&(g<4||m>1.2)?l&&m>1.2&&m<2.4&&g>3&&g<4.6?W(n.light,5,1):W(r,0):(h==="south"||h==="north")&&m<.6&&g>5.4&&g<7?W(r,.4):s(h,u,d,f,p,x)};return n.box("skull",0,e-2,0,7,8,6,c,{}),n.box("jaw",0,e-6,0,5,5,5,(h,u,d,f,p,x)=>(h==="south"||h==="north")&&d>=p-2*x&&(u/x|0)%2?W(r,1):s(h,u,d,f,p,x),{}),t.cube("skull top",[0,e+6,0],[5,1,4],s,{skip:["down"]}),e+8}},zu={felling(n,e){let{M:t,S:i,sd:r}=n,s=Je([[-1,e+3.4],[5,e+3.2],[10.5,e+5.6],[12.4,e+4],[13.2,e-1],[12,e-7],[10.6,e-8],[7.4,e-3.6],[4,e-2.6],[-1,e-2.6]]);n.cut("bit",s,[-2,e-9,14,e+7],i,{kind:"forged",sharp:o=>o>10,edge:2});let a=ri(i,{seed:r});return n.box("cheek",5,e-2,0,6,5,3,a,{skip:["west"]}),t.cube("eye",[0,e-2.5,0],[5,6,5],a,{}),n.box("poll",-4,e-2,0,3,5,5,a,{skip:["east"]}),n.gemmed&&n.jewel(n,e+.5,5,2,.9),Math.max(e+7,Xa(n,e+3.5))},hook(n,e){let{M:t,S:i,gold:r,sd:s}=n,a=Tt(Je([[1,e+3],[7,e+3.4],[13,e+6],[15.4,e+7],[16.4,e+1],[16,e-7],[14.6,e-13.6],[11.6,e-12.6],[10.4,e-7],[8,e-3.6],[1,e-3]]));n.cut("blade",a,[0,e-14,17,e+8],i,{sharp:l=>l>13,edge:1.8});let o=We(i,{seed:s,band:11});return n.box("cheek",7,e-3,0,9,6,2,n.count?n.letters(o,i,[n.deck3[0]],{x:4,y:1}):o,{skip:["west"]}),t.cube("eye",[0,e-4,0],[5,8,5],U(r),{}),t.cube("eye band",[0,e-1,0],[6,2,6],U(r,{glint:!1}),{}),t.cube("back lug",[-3,e-1.5,0],[3,3,3],U(r),{rot:["z",45,[-3,e,0]]}),n.gemmed&&n.jewel(n,e,6,2,.9),Math.max(e+8,Xa(n,e+4))},fire(n,e){let{M:t,S:i,sd:r,P:s}=n,a=se("paint",s.paint),o=Je([[0,e+3.4],[6,e+4],[12,e+7.4],[14.2,e+6.4],[15,e],[14.4,e-6.4],[12.4,e-8.4],[6,e-3.4],[0,e-3]]);n.cut("bit",(h,u)=>o(h,u)&&h<=11,[-1,e-9,12,e+9],a,{kind:"paint",chips:i}),n.cut("edge",(h,u)=>o(h,u)&&h>10.6,[10,e-9,16,e+9],i,{sharp:h=>h>11,edge:2.6});let l=gr(a,{seed:r,bare:i});n.box("cheek",5,e-2.5,0,7,6,3,l,{skip:["west"]}),t.cube("eye",[0,e-3.5,0],[5,8,5],l,{});let c=Je([[-2,e+3],[-7,e+1.8],[-14.5,e-4.4],[-13.6,e-5.4],[-7,e-2],[-2,e-2.4]]);return n.cut("spike",c,[-16,e-6,-1,e+4],a,{kind:"paint",chips:i,sharp:h=>h<-11,edge:1}),n.box("spike core",-5.5,e-1.5,0,6,3,3,l,{skip:["east"]}),t.cube("band",[0,e-6,0],[5,2,5],U(n.gold,{glint:!1}),{}),n.gemmed&&n.jewel(n,e+.5,5,2,.9),Math.max(e+9,Xa(n,e+4.5,1))},stone(n,e){let{M:t,rock:i,sd:r}=n,s=Je([[-7,e+1],[-5,e+4.6],[1,e+5.8],[8,e+6.4],[13,e+4.4],[15.2,e-.4],[13.4,e-5.8],[8,e-7],[1,e-5],[-5,e-3.6]],!0);n.cut("stone",s,[-9,e-9,17,e+8],i,{kind:"stone",sharp:l=>l>11.5,edge:1.8});let a=ai(i,{seed:r});n.box("stone core",5.5,e-3.5,0,8,7,4,a,{rot:["z",0,[0,e,0]]}),n.box("stone back",-4,e-2.5,0,5,5,4,a,{rot:["z",22.5,[-4,e,0]]});let o=Gn(n.timber,{seed:r,joint:""});for(let l of[1,-1])t.cube(l>0?"fork front":"fork back",[0,e-6,l*2.5],[3,13,2],o,{rot:["x",0,[0,e,0]]});return Kr(n,e-5,2,7),Kr(n,e+3,1,7),t.cube("binding",[0,e-1,0],[4,3,8],ym(n),{rot:["z",-22.5,[0,e,0]]}),n.gemmed&&n.jewel(n,e-2.5,7,2,.9),e+8},moon(n,e){let{M:t,S:i,gold:r,P:s}=n,a=12,o=e,l=Cn(zt(4.5,o,a),zt(-.6,o,11));n.cut("moon",(u,d)=>l(u,d)&&u>-1.5,[-2,o-13,17,o+13],i,{sharp:u=>u>2,edge:1.6});let c=it([[2,o+9,.5],[8.4,o+6,.9],[11,o,1.1],[8.4,o-6,.9],[2,o-9,.5]]);n.cut("gold line",c,[0,o-11,13,o+11],r,{tone:.4},{z:.3,sides:"front"}),n.cut("gold line back",c,[0,o-11,13,o+11],r,{tone:.4},{z:-.3,sides:"back"});for(let u of[1,-1])n.box(u>0?"high arm":"low arm",5.5,o-1+u*2,0,9,2,2,U(r,{glint:!1}),{rot:["z",u*22.5,[1,o+u*2,0]]});t.cube("eye",[0,o-4,0],[5,8,5],U(r),{}),t.cube("back point",[-4,o-1.5,0],[4,3,3],U(r),{rot:["z",45,[-3.5,o,0]]});let h=n.gemmed?Tn(se("gem",s.gem),{light:1}):U(r);n.box("moon stone",7,o-1.5,0,3,3,3,h,{rot:["z",45,[7,o,0]]}),t.cube("cap",[0,o+4,0],[3,2,3],U(r),{skip:["down"]});for(let u of["z","x"])t.card("cap point",u,[0,o+6,0],3,5,(d,f,p,x,m)=>Math.abs(d+.5-p/2)>Math.max(.6,f/x*p/2+.2)?null:W(r,d<p/2?5:2.6));return e+13},jaw(n,e){let{M:t,sd:i}=n,r=Vs(),s=(l,c)=>{let h=(c-e+40)%3.4/3.4;return l<10.6+4.6*(1-Math.abs(h-.4)/.6)-Math.abs(c-e)*.16},a=Je([[-2,e+4],[5,e+6],[16,e+9.6],[16,e-10],[7,e-7],[3,e-3],[-2,e-3.6]],!1);n.cut("jaw",(l,c)=>a(l,c)&&s(l,c),[-3,e-11,17,e+10],r,{kind:"bone",sharp:l=>l>10.8,edge:1});let o=Et(r,{seed:i});return n.box("jaw bone",5.5,e-2,0,7,5,4,o,{rot:["z",22.5*0,[0,e,0]]}),n.box("jaw ridge",8,e+3,0,8,3,3,o,{rot:["z",22.5,[4,e+3,0]]}),n.box("knuckle",-4,e-1.5,0,5,5,5,o,{rot:["z",45,[-4,e+1,0]]}),t.cube("socket",[0,e-4,0],[5,8,5],o,{}),Kr(n,e-4,3,6),n.gemmed&&n.jewel(n,e+.5,5,2,.9),e+10},crystal(n,e){let{M:t,rock:i,sd:r,P:s}=n,a=ai(i,{seed:r});n.box("rock",0,e-4,0,6,9,6,a,{}),t.cube("rock turned",[0,e-3,0],[6,7,6],a,{rot:["y",45,[0,e,0]]}),Li(n,"crystal high",2,e+1,15,4,-45);let{R:o}=Hs(n),l=Je([[1,e+5],[9,e+9],[14.6,e+12.5],[13.4,e+6.6],[18,e+3.6],[14,e-.6],[17,e-7],[11.6,e-6.2],[9.6,e-12.6],[6.4,e-5.6],[1,e-4]]);return n.cut("crystal fan",l,[0,e-13,19,e+13],o,{kind:"crystal",sharp:c=>c>11,edge:.9,vein:(c,h)=>Math.abs(h-e-.6)<.5&&c<12&&Math.floor(c)%5<3,light:.5}),n.box("fan body",6.5,e-2,0,9,4,3,(c,h,u,d,f,p)=>W(o,c==="up"?5.4:c==="down"?1.4:4.4-u/f*2+((h+u)%(6*p)<p?1.3:0)),{rot:["x",45,[0,e,0]]}),Li(n,"crystal back",-2,e+1,9,3,45),Li(n,"crystal top",0,e+4,9,3,0),t.cube("band",[0,e-6,0],[5,2,5],U(n.gold,{glint:!1}),{}),e+14},cleaver(n,e){let{M:t,S:i,gold:r,sd:s}=n,a=zt(12.6,e+5,1.5),o=(h,u)=>h>14.6&&[[e-3,1],[e+2.4,.7],[e-7.6,.8]].some(([d,f])=>Math.abs(u-d)<f-(15.6-h)*.5),l=Je([[0,e+7.6],[14.4,e+8.6],[16,e+6.6],[15.8,e-10],[3.4,e-9],[2.4,e-5],[0,e-4]]);n.cut("blade",Cn(l,(h,u)=>a(h,u)||o(h,u)),[-1,e-11,17,e+9],i,{sharp:h=>h>12.8,edge:2});let c=We(i,{seed:s,band:12});n.box("back",7.5,e+7,0,13,2,2,U(i,{glint:!1}),{}),n.box("cheek",6,e-3,0,8,8,2,n.count?n.letters(c,i,[n.deck[0]],{x:3,y:1}):c,{}),t.cube("eye",[0,e-5,0],[4,13,4],U(r),{});for(let h of[-3,1,5])t.cube("rivet "+h,[0,e+h,0],[2,2,5],U(i),{rot:["z",45,[0,e+h+1,0]],skip:wm});return e+9}},Tc=(n,e,t=6,i=4)=>{let{M:r,gold:s}=n;r.cube("socket",[0,e-2,0],[i,t,i],U(s),{}),r.cube("socket ring",[0,e-3,0],[i+1,1,i+1],U(s,{glint:!1}),{}),n.gemmed&&n.jewel(n,e+t/2-2,i,2,.9)},Ac=(n,e,t,i,r,s,a)=>{n.cut(e,t,i,r,{sharp:()=>!0,edge:1.2,...s},a)},Gu={...Mm,snow(n,e){let{M:t,S:i,sd:r,P:s}=n,a=se("paint",s.paint),o=s.width+3,l=s.length-2,c=(d,f)=>{let p=o-Math.max(0,f-e-l+3)**2*.25*0-Math.max(0,e+2.5-f)*1.2;return Math.abs(d)<p&&f<e+l},h=o*2-8,u={kind:"paint",chips:i};n.cut("scoop",c,[-h/2,e-1,h/2,e+l],a,u,{z:-1,group:"scoop"});for(let d of[1,-1])n.cut(d>0?"right side":"left side",c,d>0?[h/2,e-1,o,e+l]:[-o,e-1,-h/2,e+l],a,u,{z:-1,group:"scoop",rot:["y",-d*45,[d*h/2,e,-1]]});n.box("steel lip",0,e+l-2,-1,h,2,1,(d,f,p,x,m,g)=>W(i,d==="up"?6:p<g?5.6:3.4-(Se(f>>1,p,r)>.8?1:0)),{});for(let d of[-h/4,0,h/4])t.cube("rib "+d,[Math.round(d),e+2,-.5],[1,l-5,1],gr(a,{seed:r}),{});return t.cube("back wall",[0,e-1,.5],[h,3,2],gr(a,{seed:r,bare:i}),{rot:["x",22.5,[0,e,.5]]}),t.cube("socket",[0,e-5,0],[4,9,4],gr(a,{seed:r+1,bare:i}),{}),{height:e+l,at:0,z:2.2,side:!1}},trench(n,e){let{M:t,S:i,sd:r,P:s,gold:a}=n,o=se("paint",s.paint),l=s.length+1,c=s.width-1,h=Je([[0,e+l+1],[c*.55,e+l-3],[c,e+l-9],[c,e+3],[c-1.5,e+1],[-c+1.5,e+1],[-c,e+3],[-c,e+l-9],[-c*.55,e+l-3]]),u=(f,p)=>h(f,p)&&!(f>c-1.6&&p<e+l-8&&p>e+3&&(p-e)%2<1),d=(f,p)=>p>e+l-6-Math.abs(f)*.3;n.cut("blade",(f,p)=>u(f,p)&&!d(f,p),[-c-1,e,c+1,e+l+2],o,{kind:"paint",chips:i},{z:-.5}),n.cut("edge",(f,p)=>u(f,p)&&d(f,p),[-c-1,e+l-12,c+1,e+l+2],i,{sharp:()=>!0,edge:2},{z:-.4}),t.cube("spine",[0,e,0],[2,l-5,2],gr(o,{seed:r,bare:i}),{skip:["down"]}),t.cube("hinge",[0,e-3,0],[5,4,4],U(a),{}),n.box("hinge pin",0,e-2,0,8,2,2,U(i),{});for(let f of[1,-1])n.box(f>0?"right shoulder":"left shoulder",f*c*.55,e,0,c-1,2,2,gr(o,{seed:r,bare:i}),{rot:["z",f*22.5,[f*1,e+1,0]]});return{height:e+l+1,at:1,z:2,side:!1}},shod(n,e){let{M:t,timber:i,S:r,sd:s,P:a}=n,o=a.length+1,l=a.width-1,c=Je([[-l+1,e-1],[-l,e+2],[-l-.4,e+o-6],[-l*.6,e+o-1.6],[0,e+o],[l*.6,e+o-1.6],[l+.4,e+o-6],[l,e+2],[l-1,e-1]]),h=Je([[-l+2.2,e+3],[-l+2,e+o-7],[-l*.4,e+o-4],[l*.4,e+o-4],[l-2,e+o-7],[l-2.2,e+3]]),u=[-l-1,e-1,l+1,e+o];n.cut("board",c,u,i,{kind:"wood"});let d=(p,x)=>c(p,x)&&!h(p,x)&&x>e+3;for(let p of[1,-1])n.cut(p>0?"shoe front":"shoe back",d,u,r,{sharp:(x,m)=>m>e+o-5,edge:1.4},{z:p*.5,sides:p>0?"front":"back"});let f=Jt(i,{seed:s});n.box("spine",0,e-2,0,3,o-4,3,f,{});for(let p of[1,-1])t.cube(p>0?"right shoulder":"left shoulder",[p*l/2,e-1,0],[l-1,2,2],f,{rot:["z",p*-22.5*0,[0,e,0]]}),t.cube(p>0?"right nail":"left nail",[p*(l-1),e+o*.45,0],[1,1,3],U(r),{});return{height:e+o,at:1,z:2.4,side:!1}},scapula(n,e){let{M:t,sd:i,P:r}=n,s=Vs(),a=r.length+3,o=r.width,l=Je([[-1.6,e-1],[-3,e+3],[-o+1,e+9],[-o-.5,e+a-3],[-o*.4,e+a],[o*.35,e+a-.6],[o+.6,e+a-5],[o*.7,e+9],[2.4,e+3.6],[1.8,e-1]],!0);n.cut("bone",l,[-o-3,e-2,o+3,e+a+2],s,{kind:"bone",sharp:(h,u)=>u>e+a-4,edge:1});let c=Et(s,{seed:i});return n.box("bone ridge",1,e+1,.5,2,a-5,2,c,{rot:["z",-22.5*0,[0,e,0]]}),n.box("bone neck",0,e-3,0,4,6,4,c,{}),t.cube("bone knob",[-2,e-2,0],[3,3,4],c,{rot:["z",45,[-2,e,0]]}),Kr(n,e-6,4,5),n.gemmed&&n.jewel(n,e+1,4,2,.9),{height:e+a,at:2,z:2.6,side:!1}},leaf(n,e){let{M:t,S:i,sd:r,P:s}=n,a=s.length+6,o=s.width,l=Pt(Je([[0,e+a],[1.6,e+a-4],[o*.8,e+a*.62],[o,e+a*.4],[o*.7,e+3],[2,e],[0,e]],!0)),c=(h,u)=>{let d=Math.abs(h),f=(u-e-d*.8+60)%4.2;return d<.55||f<.8&&u>e+2&&u<e+a-4};n.cut("leaf",l,[-o-1,e-1,o+1,e+a+1],i,{kind:"leaf",sharp:()=>!1,vein:(h,u)=>l(h,u)&&c(h,u),light:0}),n.box("stalk",0,e-2,0,2,a-6,2,(h,u,d,f,p,x)=>W(n.timber,h==="west"||h==="south"?4.4-(Se(u,d>>2,r)>.7?1:0):2.6),{});for(let[h,u]of[[1,5],[-1,8]])n.cut(h>0?"small leaf right":"small leaf left",(d,f)=>Math.abs(f-e+3)<2*Math.sin(Math.max(0,Math.min(1,(h*d-1)/7))*Math.PI)**.7,h>0?[1,e-6,9,e]:[-9,e-6,-1,e],i,{kind:"leaf"},{rot:["z",h*22.5,[h,e-3,0]]});return n.gemmed&&n.box("dew",0,e+3,0,2,2,4,Tn(se("gem",s.gem),{light:1}),{rot:["z",45,[0,e+4,0]],skip:wm}),{height:e+a,at:0,z:2,side:!1}},crystal(n,e){let{M:t,rock:i,sd:r,P:s,gold:a}=n,{R:o}=Hs(n),l=s.length+7,c=s.width-1,h=Je([[-2,e],[-c,e+6],[-c+.6,e+l*.6],[-1,e+l],[c-1,e+l*.66],[c,e+7],[2.4,e]]);return n.cut("blade",h,[-c-1,e,c+1,e+l],o,{kind:"crystal",sharp:(u,d)=>d>e+l*.55,edge:1,vein:(u,d)=>Math.abs(u)<.5&&d>e+7&&d<e+l-5&&Math.floor(d)%5<3,light:.5}),n.box("crystal body",0,e,0,4,l-9,4,(u,d,f,p,x,m)=>W(o,u==="south"||u==="west"?4.8-(d+.5)/p*1.4:u==="up"?5.6:2.6+((d+f)%(6*m)<m?1.4:0)),{rot:["y",45,[0,e,0]]}),Li(n,"crystal left",-3,e,10,2,22.5),Li(n,"crystal right",3,e,8,2,-22.5),t.cube("rock",[0,e-3,0],[6,5,6],ai(i,{seed:r}),{}),t.cube("band",[0,e-5,0],[5,2,5],U(a,{glint:!1}),{}),{height:e+l,at:0,z:2.8,side:!1}},spear(n,e){let{M:t,S:i,gold:r,sd:s,P:a}=n,o=a.length+8,l=a.width*.45+.8,c=Pt(Je([[0,e+o],[1,e+o-4],[l*.82,e+o*.68],[l,e+o*.42],[l*.55,e+6.6],[1.2,e+4],[0,e+4]])),h=Math.ceil(l)+1;Ac(n,"blade",c,[-h,e+4,h,e+o],i,{edge:1.1}),t.cube("spine",[0,e+4,0],[1,o-8,1],(u,d,f)=>W(i,u==="south"||u==="west"?5.4:2),{rot:["y",45,[0,e,0]],skip:["down"]}),n.box("blade root",0,e+3,0,3,7,2,We(i,{seed:s,groove:!0}),{}),Tc(n,e,6);for(let u of[1,-1])n.box(u>0?"right lug":"left lug",u*4,e+.5,0,5,2,2,U(r),{rot:["z",u*22.5,[u*2,e+1.5,0]]});return{height:e+o,at:3,z:1.6,side:!1,hang:e-4}},trident(n,e){let{M:t,S:i,gold:r,sd:s,P:a}=n,o=a.length+7,l=a.width-1,c=it([[0,e+3,1.5],[l*.7,e+4,1.5],[l,e+8,1.3],[l,e+o-8,1.1],[l-.4,e+o-4,.3]]),h=Je([[l-1,e+o-4],[l+2.6,e+o-10],[l+.4,e+o-9.4],[l,e+o-8]]),u=Tt(it([[0,e+3,1.6],[0,e+o-6,1.3],[0,e+o,.3]]),Je([[0,e+o],[3.4,e+o-6.4],[1,e+o-5.6],[0,e+o-6]])),d=Pt(Tt(c,h,u));Ac(n,"tines",d,[-l-3,e+1,l+3,e+o],i,{sharp:(f,p)=>p>e+o-11,edge:.9});for(let f of[-l,0,l])n.box("tine "+(f<0?"left":f?"right":"middle"),f,e+6,0,1,o-13,2,We(i,{seed:s}),{});for(let f of[1,-1])t.cube(f>0?"right arm":"left arm",[f*l*.55,e+2.5,0],[l-1,2,3],U(r),{rot:["z",f*22.5,[f*1,e+3,0]]});return Tc(n,e+1,6,5),{height:e+o,at:1,z:2.2,side:!1,hang:e-4}},partisan(n,e){let{M:t,S:i,gold:r,sd:s,P:a}=n,o=a.length+8,l=a.width,c=Pt(Tt(Je([[0,e+o],[1.6,e+o-7],[3.4,e+11],[2,e+8],[0,e+8]]),Cn(zt(3.4,e+9,l-.6,7),zt(6.4,e+14.4,l-1,8.4))));Ac(n,"blade",c,[-l-4,e+1,l+4,e+o],i,{edge:1.1}),n.box("ridge",0,e+5,0,3,o-14,2,n.count>0&&a.runes!=="none"?We(i,{seed:s,groove:!0}):We(i,{seed:s,groove:!0}),{}),t.cube("ridge tip",[0,e+o-9,0],[1,5,1],We(i,{seed:s}),{skip:["down"]});for(let h of[1,-1])n.box(h>0?"right curl":"left curl",h*4.6,e+2,0,3,3,3,U(r),{rot:["z",45,[h*4.6,e+3.5,0]]});return Tc(n,e,7,5),{height:e+o,at:1,z:1.8,side:!1,hang:e-4}},glaive(n,e){let{M:t,S:i,gold:r,sd:s,P:a}=n,o=a.length+10,l=a.width*.5+2,c=Je([[-1.6,e+3],[-2,e+10],[-2.6,e+o*.6],[-4.6,e+o],[0,e+o-3.6],[l-.6,e+o*.62],[l,e+13],[l-1.4,e+8],[2.6,e+6.6],[2,e+3]]),h=Je([[-2,e+13],[-5.6,e+16.6],[-2.4,e+17]]);Ac(n,"blade",Tt(c,h),[-7,e+3,Math.ceil(l)+1,e+o],i,{sharp:(d,f)=>d>.4||f>e+o-5,edge:1.5});let u=We(i,{seed:s,groove:!0,dark:.6});return n.box("blade back",-.5,e+3,0,3,o-14,2,u,{}),t.cube("blade high",[-2,e+o-12,0],[1,8,1],u,{rot:["z",22.5*0,[0,e,0]]}),Tc(n,e,6,5),n.box("guard",.5,e+3,0,9,1,4,U(r),{}),{height:e+o,at:2,z:1.7,side:!0,hang:e-4}}},Rc=(n,e,{drop:t=9,thick:i=5.4,rise:r=3.4}={})=>{let s=o=>n+2+r*Math.sin(Math.min(1,o/e*1.25)*Math.PI*.62)-t*Math.max(0,o/e-.3)**1.9*2.1,a=o=>s(o)-i*(1-Math.max(0,o/e-.35)**1.6*2)*(o<3?.75+o*.083:1);return{back:s,edge:a,f:(o,l)=>o>-1.5&&o<e&&l<s(o)&&l>a(o),mid:o=>s(o)*.42+a(o)*.58}},Sm=(n,e)=>{let{M:t,timber:i,sd:r}=n,s=Jt(i,{seed:r+2});e.forEach(([a,o],l)=>{a<12||(t.cube("hand peg "+(l+1),[o*3.5,a,0],[6,2,2],s,{rot:["z",o*22.5,[0,a+1,0]]}),t.cube("hand peg end "+(l+1),[o*7,a-.5,0],[2,3,3],s,{rot:["z",o*22.5,[0,a+1,0]]}),t.cube("peg ring "+(l+1),[0,a-.5,0],[4,3,4],U(n.gold,{glint:!1}),{}))})},Cc=(n,e,t,i,r=3)=>{let s=Math.floor(t*.8/r);for(let a=0;a<r;a++){let o=1+a*s,l=e.back(o+s/2)-e.back(o),c=Math.atan2(l,s/2)*180/Math.PI,h=Math.max(-45,Math.min(45,Math.round(c/22.5)*22.5));n.M.cube("blade back "+(a+1),[o+s/2,e.back(o+s/2)-1.4,0],[s+1,1,2],i,{rot:["z",h,[o+s/2,e.back(o+s/2)-.9,0]]})}},Vu={field(n,e){let{M:t,S:i,sd:r,P:s}=n,a=s.width,o=s.blade2-1,l=s.reach,c=it([[0,e-2,1.3],[.6,e+3,1.2],[l*.5,e+5.4,1.1],[l-.6,e+3.4,1.1],[l,e-1,1]]);n.cut("neck",c,[-2,e-4,l+3,e+8],i,{kind:"forged"});let h=ri(i,{seed:r});t.cube("ferrule",[0,e-4,0],[4,5,4],h,{}),t.cube("neck foot",[0,e+1,0],[2,3,2],h,{}),t.cube("neck top",[l*.5,e+4.4,0],[Math.max(2,Math.round(l*.6)),2,2],h,{});let u=["z",-22.5,[l,e+1,0]];return t.card("blade","x",[l,e-o,0],a,o,Yi(i,(d,f)=>Math.abs(d)<a/2-Math.max(0,f-e+2)*.8&&f<e,[-a/2,e-o,a/2,e],{kind:"forged",sharp:(d,f)=>f<e-o+3,edge:1.4,seed:r}),{rot:u}),n.solid(l-1.5,e-o,l+1.5,e,u),t.cube("blade rib",[l,e-Math.floor(o/2),0],[1,Math.floor(o/2)+1,Math.max(2,a-5)],h,{rot:u}),n.gemmed&&n.jewel(n,e-1.5,4,2,.9),{height:e+7,at:-9,z:3}},claw(n,e){let{M:t,S:i,gold:r,sd:s,P:a}=n,o=a.reach+2,l=a.blade2,c=it([[1,e+1,1.5],[o*.55,e+2.6,1.4],[o,e,1.2],[o+.6,e-l*.55,1],[o-2,e-l,.3]]);for(let h of[-1,0,1]){let u=h?["y",-h*22.5,[0,e,h*1.5]]:void 0;n.cut(["left","middle","right"][h+1]+" claw",c,[0,e-l-1,o+3,e+5],i,{sharp:(d,f)=>f<e-l*.55,edge:.9},{z:h*1.5,rot:u}),t.cube(["left","middle","right"][h+1]+" claw core",[o*.5,e+1,h*1.5],[Math.round(o*.7),2,1],We(i,{seed:s+h}),{rot:u})}return t.cube("head",[0,e-3,0],[5,7,6],U(r),{}),t.cube("cap",[0,e+4,0],[4,1,4],U(r,{glint:!1}),{skip:["down"]}),n.gemmed&&n.jewel(n,e+.5,6,3,.9),{height:e+6,at:-l,z:3.4}},antler(n,e){let{M:t,sd:i,P:r}=n,s=Vs(),a=r.reach+3,o=r.blade2,l=Tt(it([[-2,e+1,1.9],[a*.5,e+2.4,1.8],[a,e-1,1.5],[a+.6,e-o*.6,1.1],[a-1.6,e-o,.3]]),it([[a*.55,e+2,1.4],[a*.8,e+6,1],[a*.75,e+10,.3]]),it([[a*.9,e,1.2],[a+4,e+2.6,.8],[a+6,e+6,.3]]),it([[a*.4,e+1,1.2],[a*.42,e-4,.8],[a*.3,e-7,.3]]));n.cut("antler",l,[-4,e-o-1,a+8,e+11],s,{kind:"bone"});let c=Et(s,{seed:i});return n.box("antler beam",a*.3,e,0,Math.round(a*.8),3,3,c,{rot:["z",22.5*0,[0,e,0]]}),t.cube("antler fall",[a,e-6,0],[2,7,2],c,{rot:["z",0,[0,e,0]]}),Kr(n,e-2,3,6),n.gemmed&&n.jewel(n,e+1.5,4,2,.9),{height:e+10,at:-o,z:2.6}},moon(n,e){let{M:t,S:i,gold:r,sd:s,P:a}=n,o=a.width*.95,l=a.reach,c=e-4,h=Cn(zt(l,c,o),zt(l-1.6,c+o*.55,o*.92));n.cut("crescent",h,[Math.floor(l-o-1),Math.floor(c-o-1),Math.ceil(l+o+1),Math.ceil(c+o+1)],i,{sharp:(d,f)=>f<c+1,edge:1.5});let u=(d,f)=>{let p=d,x=f-e-1,m=Math.hypot(p,x),g=Math.atan2(x,p);return m<4.6+3*Math.max(0,Math.cos(g*8))**1.5};return n.cut("sun",u,[-8,e-7,8,e+9],r,{tone:.5},{z:.2}),t.cube("sun face",[0,e-2,0],[6,6,5],U(r),{}),n.gemmed&&n.jewel(n,e+1,5,4,1),n.box("arm",l*.5+1,e,0,Math.round(l*.75),2,2,U(r,{glint:!1}),{rot:["z",-22.5,[2,e+1,0]]}),n.box("arm drop",l,e-9,0,2,7,2,U(r),{}),{height:e+9,at:-o-8,z:3.2}},sprout(n,e){let{M:t,S:i,timber:r,sd:s,P:a}=n,o=a.reach,l=a.blade2+2,c=a.width*.6,h=(x,m)=>{let g=Math.abs(x-o-1),_=(m-e+g*.8+60)%3.6;return g<.5||_<.7},u=(x,m)=>{let g=(e+1-m)/l;return g>0&&g<1&&Math.abs(x-o-1)<c*Math.sin(Math.min(1,g*1.15+.08)*Math.PI)**.75+.3};n.cut("leaf",u,[Math.floor(o-c),e-l,Math.ceil(o+2+c),e+1],i,{kind:"leaf",vein:(x,m)=>u(x,m)&&h(x,m),light:0});let d=it([[0,e-2,1.4],[1,e+3,1.3],[o*.5,e+5.6,1.2],[o,e+3.6,1.1],[o+1,e,.9]]),f=Gn(r,{seed:s,joint:""});n.cut("stem",d,[-2,e-4,o+4,e+8],r,{kind:"wood"}),t.cube("stem core",[o*.5,e+4.5,0],[Math.round(o*.6),2,2],f,{}),t.cube("stem foot",[0,e-3,0],[4,5,4],f,{rot:["y",45,[0,e,0]]}),n.box("blade back",o+1,e-Math.floor(l*.6),0,1,Math.floor(l*.6),2,(x,m,g)=>W(i,x==="west"||x==="south"?5:2.4),{});let p=(x,m)=>Math.abs(x+4)<2.4*Math.sin(Math.max(0,Math.min(1,(m-e-1)/7))*Math.PI)**.7;return n.cut("bud leaf",p,[-7,e+1,-1,e+8],i,{kind:"leaf"},{rot:["z",22.5,[-1,e+1,0]]}),n.gemmed&&n.box("dew",0,e+2.5,0,3,3,3,Tn(se("gem",a.gem),{light:1}),{rot:["z",45,[0,e+4,0]]}),{height:e+8,at:-l,z:2.6}},scythe(n,e){let{M:t,S:i,gold:r,sd:s,P:a}=n,o=a.reach*2+6,l=Rc(e,o,{thick:4.6,drop:7});return n.cut("blade",l.f,[-2,Math.floor(e-12),o,e+7],i,{sharp:(c,h)=>h<l.mid(c),edge:1.6}),Cc(n,l,o,U(i,{glint:!1})),t.cube("ring",[0,e-2,0],[5,5,5],U(r),{}),t.cube("ring band",[0,e-5,0],[4,2,4],U(r,{glint:!1}),{}),n.gemmed&&n.jewel(n,e+.5,5,2,.9),Sm(n,[[Math.round(e*.62),-1]]),{height:e+7,at:-12,z:1.8,hang:e-8}},reaper(n,e){let{M:t,S:i,gold:r,sd:s,P:a}=n,o=a.reach*2+9,l=Rc(e,o,{thick:7.4,drop:11,rise:4.4}),c=(f,p)=>{for(let[x,m,g]of[[5,5,2.6],[11,4.4,2.4],[17,3.4,2.2]]){let _=p-l.back(x)+1;if(_>0&&_<m&&f>x-g*(1-_/m)-_*.5&&f<x+g*(1-_/m)-_*.5)return!0}return!1};n.cut("blade",Tt(l.f,c),[-3,Math.floor(e-17),o,e+13],i,{sharp:(f,p)=>p<l.mid(f)-.4,edge:1.7,vein:a.runes==="none"?null:(f,p)=>f>5&&f<o*.62&&Math.abs(p-l.mid(f)-1.4)<.5&&Math.floor(f)%4<2,light:0}),Cc(n,l,o,ri(i,{seed:s}));let h=Vs(),u=Et(h,{seed:s}),d=(f,p,x,m,g,_)=>{let v=Math.abs((p+.5)/_-m/_/2),M=x/_;return(f==="south"||f==="north")&&v>.6&&v<2.6&&M>2&&M<4.4?n.gemmed&&v>1&&v<2.2&&M>2.5&&M<4?W(n.light,5,1):W(h,0):(f==="south"||f==="north")&&v<.5&&M>4.6&&M<5.8?W(h,.4):u(f,p,x,m,g,_)};return t.cube("skull",[0,e-2,0],[6,7,6],d,{}),t.cube("skull jaw",[0,e-5,0],[4,4,5],(f,p,x,m,g,_)=>(f==="south"||f==="north")&&x>=g-2*_&&(p/_|0)%2?W(h,.6):u(f,p,x,m,g,_),{}),n.box("back hook",-5,e+1,0,6,2,2,ri(i,{seed:s}),{rot:["z",-45,[-3,e+2,0]]}),Sm(n,[[Math.round(e*.6),-1]]),{height:e+12,at:-17,z:1.9,hang:e-6}},shardscythe(n,e){let{M:t,rock:i,gold:r,sd:s,P:a}=n,{R:o}=Hs(n),l=a.reach*2+7,c=Rc(e,l,{thick:6.6,drop:10,rise:4}),h=(u,d)=>d>c.edge(u)+(Math.abs(u*.32%1-.5)*2.2-.4)&&d<c.back(u)+Math.abs((u*.21+.2)%1-.5)*3-.6&&u>-1.5&&u<l;return n.cut("blade",h,[-2,Math.floor(e-15),l,e+9],o,{kind:"crystal",sharp:(u,d)=>d<c.mid(u)-1,edge:1,vein:(u,d)=>u>3&&u<l*.7&&Math.abs(d-c.mid(u)-1.6)<.5&&Math.floor(u)%5<3,light:.5}),Cc(n,c,l,(u,d,f,p,x,m)=>W(o,u==="up"?5.6:u==="down"?1.6:4.2+(d%(4*m)<m?1.2:0)),3),t.cube("rock",[0,e-3,0],[6,7,6],ai(i,{seed:s}),{}),t.cube("rock turned",[0,e-2,0],[6,5,6],ai(i,{seed:s+1}),{rot:["y",45,[0,e,0]]}),Li(n,"crystal back",-2,e+1,9,3,45),Li(n,"crystal top",0,e+3,8,2,0),t.cube("band",[0,e-5,0],[5,2,5],U(r,{glint:!1}),{}),{height:e+13,at:-15,z:2,hang:e-7}},ribscythe(n,e){let{M:t,sd:i,P:r}=n,s=Vs(),a=r.reach*2+6,o=Rc(e,a,{thick:5,drop:11,rise:4}),l=(h,u)=>h>5&&h<a-6&&u<o.edge(h)+1.2&&h*.5%1<.4;n.cut("blade",Cn(o.f,l),[-2,Math.floor(e-16),a,e+8],s,{kind:"bone",sharp:(h,u)=>u<o.mid(h)-.6,edge:1.1});let c=Et(s,{seed:i});Cc(n,o,a,c);for(let h=0;h<4;h++){let u=e-6-h*5;if(u<22)break;t.cube("spine "+(h+1),[0,u,0],[5,2,5],c,{rot:["y",45,[0,u,0]]}),t.cube("spine wing "+(h+1),[0,u+.5,0],[9-h,1,2],c,{})}return t.cube("hip",[0,e-2,0],[6,6,5],c,{}),n.box("hip left",-3.5,e-1,0,4,4,4,c,{rot:["z",45,[-3.5,e+1,0]]}),Kr(n,e-3,2,7),n.gemmed&&n.jewel(n,e+1,5,3,1),{height:e+8,at:-16,z:2,hang:e-7}}};var uM=["up","down","east","west"];var Wa=(n,e,{lit:t=6,low:i=1}={})=>{let r={};return(s,a,o,l,c)=>{let h=r[c]||=fc(e,c),u=(m,g)=>m>=0&&g>=0&&m<o&&g<l&&h[g][m];if(!u(s,a))return null;let d=!u(s,a-1),f=!u(s,a+1),p=!u(s-1,a),x=!u(s+1,a);return d?W(n,t):f?W(n,i):c>1?u(s,a-2)?u(s,a+2)?p?W(n,4.8):x?W(n,2.4):W(n,3.8-(Se(s>>1,a>>1,5)>.8?.8:0)):W(n,2.2):W(n,5):W(n,x?2.4:4)}};var bm=(n,e,t,i,r)=>{let{M:s,P:a}=n,o=Tn(se("gem",a.gem),{light:r}),l=Math.max(2,i+(a.gemSize||0)),c=[0,e,0];if(bc[a.gemMount]?.(n,e,t,l),rm(n,e,t,l,r))return;let h=(u,d,f,p,x)=>s.cube(u,[0,e-f/2,0],[d,f,p],o,{...x?{rot:["z",45,c]}:{},skip:uM});if(a.cut==="square")h("stone",l,l,t+1);else if(a.cut==="bar")h("stone",Math.max(2,l-1),l+1,t+1);else if(a.cut==="stepped")h("stone",l,l,t+1,!0),h("stone table",Math.max(1,l-1),Math.max(1,l-1),t+2);else if(a.cut==="round"){let u=l+1,d=(f,p,x,m,g)=>Math.hypot(f+.5-x/2,p+.5-m/2)/(x/2)>(g===1?1.02:.99)?null:o("south",f,p,x,m,g);for(let f of[1,-1])s.card(f>0?"stone":"stone back","z",[0,e-u/2,f*(t/2+.3)],u,u,d,{sides:f>0?"front":"back"})}else h("stone",l,l,t+1,!0)};var je=(n,e,t,i,r,s=1)=>({id:n,name:e,kind:"number",min:t,max:i,step:s,def:r}),nt=(n,e,t,i,r)=>({id:n,name:e,kind:"pick",list:t,def:i,...r?{like:r}:{}}),Hu=(n,e,t)=>({id:n,name:e,kind:"flag",def:t}),ct=(n,e,t,i,r)=>({id:n,name:e,kind:"color",list:[...Object.keys(t),...r?["none"]:[]],def:i}),Pc=(n,e)=>[nt("runes","Runes",["glow","inlay","none"],n,[5,2,2]),nt("runeSet","Rune set",["letters","marks","sky"],"letters"),...e>1?[je("count","How many runes",1,e,Math.min(3,e))]:[],{id:"letters",name:"Which runes",kind:"letters",list:[...Ns],most:e,def:""},{...je("shuffle","Rune shuffle",0,999,0),like:"any"},{id:"runeColor",name:"Rune color",kind:"color",list:["gem",...Object.keys(Us)],def:"gem"}],Ws=n=>[ct("gem","Gem",Us,n,!0),nt("cut","Gem cut",["diamond","square","stepped","round","bar",...im],"diamond",[4,2,2,2,1,2,2,2,2,2,2]),nt("gemMount","Gem setting",Object.keys(bc),"none"),je("gemSize","Gem size",-1,1,0)],qa=["block","ball","ring","spike","knob","none","diamond","wheel","lobes","cap","hook","claw","globe",...Object.keys(za)],Ya=(n,e,t)=>[nt("shaft","Shaft",em,n),nt("grip","Grip",jp,e),ct("leather","Grip color",pc,t),je("worn","Grip wear",0,3,1),je("low","Grip height",0,30,0)],Xs=(n,e)=>[nt("fabric","Hanging piece",Qp,n),ct("cloth","Fabric color",Iu,e),Hu("sway","Swings",!0),nt("neck","Collar",Object.keys(xc),"none"),nt("finish","Metal finish",Object.keys(sm),"plain")],li={sword:[nt("form","Blade",fm,"barbed"),je("length","Blade length",14,70,46),je("width","Blade width",2,5,3),je("barbs","Barbs",0,3,3),je("bend","Curve",2,5,4),nt("build","Hilt size",["slim","full"],"slim"),nt("hilt","Guard",pm,"winged"),je("guard","Guard length",4,9,6),nt("rise","Guard angle",[0,22.5,45,-22.5],22.5,[2,5,1,1]),nt("wing","Guard ends",xm,"hook"),nt("grip","Grip",mm,"leather"),je("grip2","Grip length",7,16,10),nt("pommel","Pommel",gm,"diamond"),ct("blade","Blade metal",_r,"blued"),ct("metal","Fittings",br,"gold"),ct("leather","Grip color",pc,"purple"),ct("wood","Wood",vr,"walnut"),ct("stone","Stone",Mr,"obsidian"),je("worn","Grip wear",0,3,1),...Xs("none","purple"),...Ws("turquoise"),...Pc("glow",5)],pickaxe:[nt("head","Head",["dwarven",...Object.keys(Bu)],"dwarven"),nt("bend","Head curve",[22.5,0],22.5,[3,1]),je("arm","Arm length",7,9,8),je("point","Point length",8,13,11),nt("back","Other side",["point","chisel","hammer"],"point",[4,2,3]),je("handle","Handle length",20,46,33),je("wrap","Wrap length",7,14,12),je("collars","Collars",0,2,1),nt("cap","Top",["block","spike","none"],"block"),nt("pommel","Lower end",qa,"block"),ct("blade","Head",_r,"black"),ct("metal","Fittings",br,"bronze"),...Ws("emerald"),ct("stone","Stone",Mr,"flint"),ct("wood","Handle wood",vr,"cherry"),...Ya("straight","leather","green"),...Xs("none","green"),...Pc("glow",2)],axe:[nt("head","Head",[...Object.keys(Lu),...Object.keys(zu),...Object.keys(Fu)],"battle"),nt("back","Other side",["blade","hammer","spike"],"blade",[3,2,2]),je("reach","Head reach",9,16,16),je("tall","Head height",14,26,23),je("handle","Handle length",24,60,34),je("wrap","Wrap length",7,14,12),je("collars","Collars",0,3,2),nt("cap","Top",["spike","block","none"],"spike"),nt("pommel","Lower end",qa,"block"),ct("blade","Head",_r,"blued"),ct("metal","Fittings",br,"gold"),ct("paint","Paint",Oa,"red"),...Ws("ruby"),ct("stone","Stone",Mr,"granite"),ct("wood","Handle wood",vr,"ebony"),...Ya("straight","leather","red"),...Xs("none","red"),...Pc("glow",2)],shovel:[nt("head","Blade",[...Object.keys(Du),...Object.keys(Gu)],"digging"),je("width","Half width",5,9,8),je("length","Blade length",14,22,17),nt("fold","Sides folded",[22.5,0],22.5,[3,1]),Hu("step","Foot steps",!0),je("wear","Paint left",4,12,7),je("handle","Handle length",17,66,21),nt("end","Handle end",["D","T","knob"],"D"),je("wrap","Wrap length",6,16,10),nt("pommel","Lower end",qa,"block"),ct("blade","Blade metal",_r,"steel"),Hu("band","Painted band",!0),ct("paint","Paint",Oa,"pink"),ct("paint2","Grip paint",Oa,"teal"),ct("metal","Fittings",br,"steel"),ct("wood","Handle wood",vr,"ash"),ct("stone","Stone",Mr,"granite"),...Ws("none"),...Ya("straight","wood","brown"),...Xs("none","red")],mace:[nt("head","Head",Object.keys(cm),"flanged"),je("size","Head size",3,6,4),je("links","Chain links",3,8,5),je("handle","Handle length",18,40,28),je("wrap","Wrap length",6,16,10),nt("pommel","Lower end",qa,"ball"),ct("blade","Head metal",_r,"steel"),ct("metal","Fittings",br,"gold"),ct("stone","Stone",Mr,"granite"),ct("wood","Wood",vr,"walnut"),...Ws("ruby"),...Ya("straight","leather","red"),...Xs("none","red")],hoe:[nt("head","Blade",["square","round","pointed","fork",...Object.keys(Vu)],"round"),je("width","Blade width",7,12,10),je("blade2","Blade length",9,14,12),nt("angle","Blade angle",[-22.5,0],-22.5),je("reach","Arm length",8,11,10),nt("back","Other side",["spike","knob","none"],"spike"),je("handle","Handle length",28,70,36),je("wrap","Wrap length",7,14,11),je("collars","Collars",0,2,2),nt("cap","Top",["block","spike","none"],"block"),nt("pommel","Lower end",qa,"ball"),ct("blade","Blade metal",_r,"jade"),ct("metal","Fittings",br,"copper"),...Ws("amber"),ct("stone","Stone",Mr,"granite"),ct("wood","Handle wood",vr,"birch"),...Ya("straight","leather","teal"),...Xs("none","orange"),...Pc("glow",1)]},ci={sword:{rune:{name:"Rune Sword",vary:{length:[30,56],width:[3,4],barbs:[1,3],hilt:["winged","swept"],pommel:["diamond","claw"],wing:["hook","fang","leaf"]},params:{},effect:{type:"sparkle"}},knight:{name:"Knight Sword",vary:{length:[38,62],width:[3,4],hilt:["cross","winged"],rise:[-22.5,0,22.5],wing:["none"],pommel:["wheel","ball","diamond"]},params:{form:"knight",hilt:"cross",grip:"leather",pommel:"wheel",length:52,width:3,grip2:9,guard:7,rise:-22.5,blade:"bright",metal:"brass",leather:"blue",gem:"sapphire",runes:"glow",count:2},effect:{type:"shimmer"}},claymore:{name:"Claymore",vary:{length:[50,70],width:[4,5],hilt:["vee","cross"],guard:[7,9],grip2:[12,16],pommel:["ball","wheel","spike"]},params:{form:"great",hilt:"vee",grip:"double",grip2:13,pommel:"ball",length:62,width:4,guard:8,rise:22.5,blade:"black",metal:"dark",leather:"tan",gem:"amethyst",runes:"glow"},effect:{type:"smoke"}},viking:{name:"Viking Sword",vary:{length:[28,50],width:[3,5],pommel:["lobes","ball","globe"]},params:{form:"broad",hilt:"lobed",grip:"leather",grip2:7,pommel:"lobes",length:40,width:4,guard:5,blade:"damask",metal:"bronze",leather:"oxblood",gem:"amber",runes:"glow"},effect:{type:"embers"}},katana:{name:"Katana",vary:{length:[40,64],width:[2,4],bend:[3,5],grip2:[12,16],pommel:["cap","ring"],runes:["none"]},params:{form:"curved",hilt:"disc",grip:"crossed",grip2:13,pommel:"cap",length:54,width:3,bend:4,blade:"steel",metal:"gold",leather:"black",gem:"rose",runes:"none"},effect:{type:"petals",color:"#f59ac0"}},scimitar:{name:"Scimitar",vary:{length:[30,56],width:[3,5],hilt:["swept","disc"],pommel:["hook","ball"]},params:{form:"sabre",hilt:"swept",grip:"leather",grip2:10,pommel:"hook",length:42,width:4,guard:6,blade:"steel",metal:"gold",leather:"teal",gem:"ruby",runes:"glow"},effect:{type:"dust",color:"#ffd873",strength:1.5}},rapier:{name:"Rapier",vary:{length:[48,70],width:[2,4],pommel:["ball","cap","claw"],hilt:["cup"],runes:["none"]},params:{form:"needle",hilt:"cup",grip:"wire",grip2:7,pommel:"ball",length:60,width:3,guard:6,blade:"frost",metal:"silver",leather:"blue",gem:"moonstone",runes:"none"},effect:{type:"frost",color:"#a8e4ff"}},flamberge:{name:"Flamberge",mood:"noble",vary:{length:[48,70],width:[3,5],hilt:["cross","vee"],guard:[6,9],grip2:[11,16],pommel:["ball","wheel","spike"]},params:{form:"flame",length:60,width:4,hilt:"cross",guard:8,rise:0,grip:"double",grip2:14,pommel:"ball",blade:"bright",metal:"gold",leather:"red",gem:"ruby",runes:"glow",count:1},effect:{type:"embers"}},falchion:{name:"Falchion",mood:"plain",vary:{length:[28,46],width:[3,5],hilt:["cross","lobed","disc"],grip:["cloth","cord"],pommel:["hook","cap","wheel"]},params:{form:"falchion",length:36,width:4,hilt:"cross",guard:5,rise:0,grip:"leather",grip2:9,pommel:"cap",blade:"steel",metal:"dark",leather:"brown",gem:"none",runes:"none"},effect:{type:"glint"}},twin:{name:"Twin Fang",mood:"magic",vary:{length:[34,58],width:[3,5],hilt:["winged","vee","swept"],pommel:["claw","diamond","spike"]},params:{form:"twin",length:46,width:4,hilt:"winged",wing:"fang",guard:6,rise:22.5,grip:"leather",grip2:10,pommel:"claw",blade:"black",metal:"silver",leather:"teal",gem:"turquoise",runes:"glow",count:1},effect:{type:"motes"}},broken:{name:"Shattered Sword",mood:"magic",vary:{length:[36,60],width:[3,5],hilt:["cross","winged","vee"],grip:["cloth","leather"],pommel:["wheel","diamond","ball"],fabric:["strip"]},params:{form:"broken",length:50,width:4,hilt:"cross",guard:7,rise:-22.5,grip:"cloth",grip2:10,pommel:"wheel",blade:"damask",metal:"bronze",cloth:"linen",fabric:"strip",gem:"amber",runes:"glow",count:2},effect:{type:"embers"}},crystal:{name:"Crystal Sword",mood:"magic",vary:{length:[32,58],width:[3,5],hilt:["swept","winged","disc"],pommel:["claw","diamond"],grip:["wire","cloth"]},params:{form:"crystal",length:44,width:4,hilt:"swept",guard:6,grip:"wire",grip2:9,pommel:"claw",metal:"silver",leather:"white",gem:"sapphire",runes:"none"},effect:{type:"sparkle"}},sawbone:{name:"Sawbone",mood:"rough",vary:{length:[32,58],width:[3,5],hilt:["lobed","block"],grip:["fur","cord","ribbed"],pommel:["globe","cap","ball"],fabric:["strip","knot"]},params:{form:"sawbone",length:44,width:4,hilt:"block",guard:5,grip:"fur",grip2:9,pommel:"globe",metal:"copper",leather:"brown",wood:"driftwood",gem:"none",runes:"none",cloth:"red",fabric:"strip"},effect:{type:"dust"}},headsman:{name:"Headsman's Sword",mood:"plain",vary:{length:[42,66],width:[4,5],hilt:["cross","lobed"],grip2:[12,16],grip:["cloth","cord"],pommel:["wheel","ball","cap"],fabric:["strip","tassel"]},params:{form:"headsman",length:54,width:5,hilt:"cross",guard:6,rise:0,grip:"cord",grip2:14,pommel:"wheel",blade:"steel",metal:"dark",leather:"black",gem:"none",runes:"inlay",count:3},effect:{type:"smoke"}},toothed:{name:"Glass-toothed Club Sword",mood:"rough",vary:{length:[28,46],width:[4,5],hilt:["block"],grip:["cord","cloth"],pommel:["globe","ring"],fabric:["strip","tassel"]},params:{form:"toothed",length:36,width:5,hilt:"block",guard:4,grip:"cord",grip2:10,pommel:"globe",metal:"copper",wood:"cherry",leather:"tan",stone:"obsidian",gem:"none",runes:"glow",count:2,cloth:"orange",fabric:"tassel"},colors:{stone:["obsidian","obsidian","flint","slate"]},effect:{type:"embers"}},khopesh:{name:"Sickle Sword",mood:"noble",vary:{length:[34,56],width:[3,5],hilt:["lobed","disc"],grip:["ribbed","wire","cloth"],pommel:["cap","ball","hook"]},params:{form:"sickle",length:44,width:4,hilt:"lobed",guard:4,grip:"cloth",cloth:"blue",grip2:10,pommel:"cap",blade:"bronze",metal:"gold",leather:"blue",gem:"turquoise",runes:"none"},effect:{type:"dust",color:"#ffd873"}},gladius:{name:"Gladius",vary:{length:[16,30],width:[4,5],pommel:["globe","ball","cap"],grip:["ribbed","wire"]},params:{form:"leaf",hilt:"block",grip:"ribbed",grip2:9,pommel:"globe",length:24,width:5,guard:5,build:"full",blade:"bronze",metal:"copper",leather:"white",wood:"cherry",gem:"ruby",runes:"glow"},effect:{type:"flame",strength:1.5}}},mace:{flanged:{name:"Flanged Mace",mood:"noble",params:{head:"flanged",size:4,handle:28,shaft:"rod",grip:"leather",pommel:"ball",blade:"steel",metal:"gold",leather:"red",gem:"ruby"},vary:{size:[3,5],handle:[24,34],shaft:["straight","joined"],grip:["cord"],pommel:["spike","ring"],fabric:["ribbon","tassel"]},effect:{type:"sparkle"}},star:{name:"Morning Star",mood:"plain",params:{head:"star",size:5,handle:30,shaft:"straight",grip:"cord",pommel:"block",blade:"black",metal:"dark",leather:"black",wood:"walnut",gem:"none"},vary:{size:[4,6],handle:[26,38],shaft:["joined","turned"],grip:["leather"],pommel:["ring","ball"],fabric:["strip","knot"]},effect:{type:"embers"}},flail:{name:"Flail",mood:"plain",params:{head:"flail",size:5,links:5,handle:30,shaft:"straight",grip:"leather",pommel:"ring",blade:"steel",metal:"bronze",leather:"brown",wood:"cherry",gem:"none"},vary:{size:[4,6],links:[4,7],handle:[28,36],shaft:["turned","joined"],grip:["cord","cloth"],pommel:["ball","block"],fabric:["strip"]},effect:{type:"dust"}},studded:{name:"Studded Club",mood:"rough",params:{head:"studded",size:5,handle:20,shaft:"straight",grip:"cloth",pommel:"knob",blade:"steel",metal:"dark",wood:"oak",leather:"tan",cloth:"linen",gem:"none"},vary:{size:[4,6],handle:[18,26],grip:["cord","leather"],pommel:["block"],fabric:["strip","knot"]},effect:{type:"dust"}},bat:{name:"Spiked Bat",mood:"plain",params:{head:"bat",size:4,handle:20,shaft:"straight",grip:"cloth",pommel:"knob",blade:"steel",metal:"steel",wood:"ash",cloth:"red",gem:"none"},vary:{size:[4,5],handle:[18,24],grip:["cord"],fabric:["strip"]},effect:{type:"embers"}},burl:{name:"Root Club",mood:"rough",params:{head:"burl",size:5,handle:28,shaft:"branch",grip:"fur",pommel:"none",wood:"driftwood",stone:"moss",leather:"brown",cloth:"green",gem:"none"},vary:{size:[4,6],handle:[26,34],grip:["cord","cloth"],fabric:["strip","knot"]},colors:{stone:["moss","granite","slate","redstone"]},effect:{type:"motes"}},bone:{name:"Bone Club",mood:"rough",params:{head:"bone",size:5,handle:26,shaft:"bone",grip:"fur",pommel:"knob",leather:"black",cloth:"red",gem:"none"},vary:{size:[4,6],handle:[22,30],grip:["cloth","leather"],fabric:["strip","knot"]},effect:{type:"smoke"}},sceptre:{name:"Royal Sceptre",mood:"royal",params:{head:"sceptre",size:4,handle:32,wrap:7,shaft:"rod",grip:"cord",pommel:"spike",metal:"gold",leather:"purple",cloth:"purple",fabric:"tassel",gem:"amethyst"},vary:{size:[3,5],handle:[28,38],shaft:["turned"],pommel:["ball","ring"],fabric:["tassel","ribbon"]},effect:{type:"motes"}}},axe:{battle:{name:"Battle Axe",params:{head:"battle"},vary:{reach:[13,16],tall:[19,24],cap:["spike","block"],collars:[0,3],pommel:["ball","spike"],fabric:["tassel"]},effect:{type:"flame"}},felling:{name:"Felling Axe",mood:"plain",params:{head:"felling",handle:40,wrap:9,shaft:"curved",grip:"wood",pommel:"none",blade:"steel",metal:"steel",wood:"ash",leather:"brown",gem:"none"},vary:{handle:[32,46],shaft:["straight"],grip:["cord","leather"],pommel:["knob"],fabric:["strip"]},effect:{type:"glint"}},hook:{name:"Bearded Axe",mood:"noble",params:{head:"hook",handle:36,wrap:11,shaft:"straight",grip:"leather",pommel:"ball",blade:"damask",metal:"bronze",wood:"walnut",leather:"blue",cloth:"blue",fabric:"knot",gem:"sapphire",runes:"glow",count:1},vary:{handle:[30,44],shaft:["turned","curved"],grip:["cord","fur"],pommel:["ring","block"],fabric:["tassel","strip"]},effect:{type:"shimmer"}},fire:{name:"Fire Axe",mood:"plain",params:{head:"fire",handle:38,wrap:13,shaft:"straight",grip:"cord",pommel:"knob",blade:"steel",metal:"steel",paint:"red",wood:"birch",leather:"black",gem:"none"},vary:{handle:[32,44],shaft:["curved"],grip:["cloth","wood"],pommel:["none"],fabric:["strip"]},colors:{paint:["red","yellow","orange","blue","green"]},effect:{type:"embers"}},stone:{name:"Stone Axe",mood:"rough",params:{head:"stone",handle:32,wrap:9,shaft:"branch",grip:"cord",pommel:"none",stone:"granite",wood:"driftwood",leather:"tan",cloth:"red",fabric:"strip",gem:"none"},vary:{handle:[28,38],shaft:["bone","curved"],grip:["fur","wood"],fabric:["knot","none"]},colors:{stone:["granite","slate","moss","redstone","flint"]},effect:{type:"dust"}},moon:{name:"Moon Axe",mood:"magic",params:{head:"moon",handle:40,wrap:11,shaft:"turned",grip:"leather",pommel:"spike",blade:"bright",metal:"gold",wood:"ebony",leather:"purple",cloth:"purple",fabric:"ribbon",gem:"moonstone"},vary:{handle:[34,48],shaft:["rod","joined"],grip:["cloth"],pommel:["ball","ring"],fabric:["tassel"]},effect:{type:"sparkle"}},jaw:{name:"Jawbone Axe",mood:"rough",params:{head:"jaw",handle:32,wrap:9,shaft:"bone",grip:"fur",pommel:"knob",leather:"black",cloth:"red",fabric:"none",gem:"none"},vary:{handle:[28,38],shaft:["branch"],grip:["cloth","leather"],fabric:["strip","knot"]},effect:{type:"smoke"}},crystal:{name:"Crystal Axe",mood:"magic",params:{head:"crystal",handle:34,wrap:9,shaft:"branch",grip:"cloth",pommel:"none",stone:"obsidian",wood:"ebony",metal:"silver",cloth:"white",gem:"amethyst"},vary:{handle:[30,40],shaft:["rod","straight"],grip:["leather","fur"],pommel:["spike"],fabric:["strip"]},colors:{stone:["obsidian","slate","granite"]},effect:{type:"sparkle"}},cleaver:{name:"Cleaver Axe",mood:"plain",params:{head:"cleaver",handle:30,wrap:10,shaft:"straight",grip:"cloth",pommel:"ring",blade:"steel",metal:"dark",wood:"walnut",cloth:"linen",gem:"none"},vary:{handle:[24,36],shaft:["joined","turned"],grip:["cord","leather"],pommel:["ball"],fabric:["strip","knot"]},effect:{type:"glint"}},maul:{name:"Great Maul",mood:"plain",params:{head:"maul",reach:13,tall:23,handle:46,wrap:14,shaft:"straight",grip:"leather",pommel:"block",blade:"damask",metal:"dark",leather:"brown",wood:"walnut",gem:"none"},vary:{reach:[12,15],tall:[21,26],handle:[40,54],shaft:["joined","turned"],grip:["cord","cloth"],pommel:["ring","spike"],fabric:["ribbon","strip"]},effect:{type:"embers"}},spiked:{name:"War Hammer",mood:"noble",params:{head:"spiked",reach:11,handle:44,wrap:12,shaft:"rod",grip:"leather",pommel:"spike",blade:"steel",metal:"brass",leather:"blue",cloth:"blue",fabric:"ribbon",gem:"none"},vary:{reach:[10,13],handle:[36,52],shaft:["straight","joined"],grip:["cord"],pommel:["ball","ring"],fabric:["tassel"]},effect:{type:"glint"}},runestone:{name:"Rune Hammer",mood:"magic",params:{head:"runestone",reach:14,tall:23,handle:38,wrap:12,shaft:"straight",grip:"fur",pommel:"ball",stone:"slate",metal:"gold",leather:"brown",wood:"ebony",gem:"turquoise",runes:"glow",count:1},vary:{reach:[11,16],tall:[21,26],handle:[32,46],shaft:["branch","joined"],grip:["leather"],pommel:["block","ring"],fabric:["strip","knot"],runes:["glow"]},effect:{type:"motes"}},mallet:{name:"Giant Mallet",mood:"plain",params:{head:"mallet",reach:14,tall:25,handle:40,wrap:11,shaft:"straight",grip:"cloth",pommel:"knob",wood:"cherry",metal:"steel",cloth:"orange",gem:"none"},vary:{reach:[11,16],tall:[22,26],handle:[34,48],shaft:["turned","curved"],grip:["cord","leather"],fabric:["strip","knot"]},effect:{type:"dust"}},barrel:{name:"Barrel Hammer",mood:"plain",params:{head:"barrel",reach:14,tall:22,handle:38,wrap:11,shaft:"curved",grip:"cord",pommel:"ring",wood:"oak",metal:"dark",leather:"tan",cloth:"red",fabric:"knot",gem:"none"},vary:{reach:[12,16],tall:[20,25],handle:[34,46],shaft:["straight","branch"],grip:["cloth","leather"],fabric:["strip","knot"]},effect:{type:"embers"}}},pickaxe:{dwarven:{name:"Dwarven Pickaxe",params:{head:"dwarven"},vary:{arm:[7,9],point:[9,13],back:["chisel","hammer","point"],bend:[22.5,0],cap:["spike","block"],collars:[0,2],pommel:["ball","spike"],fabric:["tassel"]},effect:{type:"motes"}},classic:{name:"Miner's Pickaxe",mood:"plain",params:{head:"classic",handle:36,wrap:9,shaft:"straight",grip:"wood",pommel:"none",blade:"steel",metal:"steel",wood:"ash",leather:"brown",gem:"none"},vary:{point:[10,13],handle:[32,42],shaft:["curved"],grip:["cloth","cord"],pommel:["knob"],fabric:["strip"]},effect:{type:"glint"}},mattock:{name:"Mattock",mood:"plain",params:{head:"mattock",handle:36,wrap:11,shaft:"curved",grip:"leather",pommel:"block",blade:"damask",metal:"bronze",wood:"oak",leather:"green",gem:"none"},vary:{handle:[32,42],shaft:["joined","straight"],grip:["cord","cloth"],pommel:["knob","ring"],fabric:["strip","knot"]},effect:{type:"dust"}},ice:{name:"Ice Axe",mood:"noble",params:{head:"ice",handle:34,wrap:12,shaft:"joined",grip:"cord",pommel:"spike",blade:"frost",metal:"dark",wood:"birch",leather:"blue",cloth:"orange",fabric:"knot",gem:"none"},vary:{handle:[28,40],shaft:["rod","curved"],grip:["cloth","leather"],pommel:["ring"],fabric:["ribbon","strip"]},effect:{type:"frost",color:"#a8e4ff"}},flint:{name:"Flint Pick",mood:"rough",params:{head:"flint",handle:32,wrap:8,shaft:"branch",grip:"cord",pommel:"none",stone:"flint",wood:"oak",leather:"tan",cloth:"red",fabric:"strip",gem:"none"},vary:{handle:[28,38],shaft:["bone","curved"],grip:["fur","wood"],fabric:["knot","none"]},colors:{stone:["flint","obsidian","redstone","slate"]},effect:{type:"embers"}},hammer:{name:"Rock Hammer",mood:"plain",params:{head:"hammer",handle:24,wrap:13,shaft:"straight",grip:"cloth",pommel:"knob",blade:"steel",metal:"brass",wood:"cherry",cloth:"blue",gem:"none"},vary:{handle:[21,30],shaft:["joined"],grip:["cord","leather"],pommel:["ball"],fabric:["knot"]},effect:{type:"glint"}},crystal:{name:"Crystal Pick",mood:"magic",params:{head:"crystal",point:10,handle:32,wrap:9,shaft:"branch",grip:"cloth",pommel:"none",stone:"slate",wood:"driftwood",cloth:"purple",metal:"silver",gem:"turquoise"},vary:{point:[8,12],handle:[28,38],shaft:["rod","straight"],grip:["leather","fur"],pommel:["spike"],fabric:["strip"]},colors:{stone:["obsidian","slate","granite","moss"]},effect:{type:"sparkle"}},horn:{name:"Horned Skull Pick",mood:"rough",params:{head:"horn",handle:32,wrap:10,shaft:"bone",grip:"fur",pommel:"knob",leather:"brown",cloth:"red",fabric:"strip",gem:"ruby"},vary:{gem:["ruby"],handle:[28,38],shaft:["branch"],grip:["leather","cloth"],fabric:["knot","none"]},effect:{type:"smoke"}},drill:{name:"Drill",mood:"rough",params:{head:"drill",point:11,handle:28,wrap:11,shaft:"joined",grip:"leather",pommel:"gear",blade:"steel",metal:"brass",wood:"walnut",leather:"brown",gem:"ruby"},vary:{point:[8,13],handle:[22,34],shaft:["rod","straight"],grip:["cord","cloth"],pommel:["ring"],fabric:["strip","none"]},effect:{type:"arcs"}},anchor:{name:"Anchor Pick",mood:"plain",params:{head:"anchor",handle:36,wrap:10,shaft:"straight",grip:"cord",pommel:"ring",blade:"black",metal:"bronze",wood:"driftwood",leather:"tan",cloth:"blue",fabric:"strip",gem:"none"},vary:{handle:[30,44],shaft:["turned","rod"],grip:["leather","cloth"],pommel:["knob"],fabric:["knot"]},effect:{type:"bubbles",color:"#a8e4ff"}},talon:{name:"Talon Pick",mood:"rough",params:{head:"talon",handle:32,wrap:9,shaft:"branch",grip:"fur",pommel:"paw",leather:"black",cloth:"red",metal:"dark",fabric:"feathers",gem:"none"},vary:{handle:[27,38],shaft:["bone","curved"],grip:["cord","leather"],pommel:["tooth","knob"],fabric:["strip"]},effect:{type:"drips"}},star:{name:"Star Pick",mood:"royal",params:{head:"star",point:11,handle:34,wrap:11,shaft:"turned",grip:"cloth",pommel:"star",blade:"bright",metal:"gold",wood:"ebony",cloth:"blue",fabric:"ribbon",gem:"sapphire"},vary:{point:[8,13],handle:[28,42],shaft:["rod","straight"],grip:["leather","cord"],pommel:["ball"],fabric:["tassel"]},effect:{type:"comets"}},raven:{name:"Raven Pick",mood:"magic",params:{head:"raven",handle:34,wrap:10,shaft:"curved",grip:"leather",pommel:"moon",blade:"blued",metal:"gold",wood:"ebony",leather:"black",cloth:"purple",fabric:"feathers",gem:"amethyst"},vary:{handle:[28,42],shaft:["branch","straight"],grip:["cord","cloth"],pommel:["ball"],fabric:["ribbon"]},effect:{type:"orbit"}}},shovel:{digging:{name:"Digging Shovel",mood:"plain",params:{head:"digging"},vary:{head:["digging","pointed","heart"],width:[6,9],length:[14,18],wear:[4,12],end:["T","D","knob"],grip:["cloth","cord"]},effect:{type:"glint"}},spade:{name:"Garden Spade",mood:"plain",params:{head:"spade",width:6,length:18,fold:0,step:!0,wear:3,handle:21,end:"T",band:!1,paint:"green",paint2:"yellow",wood:"oak",grip:"leather"},vary:{width:[5,7],length:[16,20],wear:[3,6],grip:["cloth","cord"]},effect:{type:"dust"}},snow:{name:"Snow Shovel",mood:"plain",params:{head:"snow",width:8,length:16,handle:36,wrap:9,shaft:"curved",grip:"cloth",pommel:"knob",paint:"blue",cloth:"white",blade:"steel",metal:"steel",wood:"birch"},vary:{width:[7,9],length:[14,18],handle:[30,44],shaft:["straight"],grip:["cord","wood"],pommel:["ring"],fabric:["strip"]},effect:{type:"frost",color:"#cfeaff"}},trench:{name:"Trench Shovel",mood:"plain",params:{head:"trench",width:7,length:16,handle:24,wrap:9,shaft:"joined",grip:"cloth",pommel:"block",paint:"green",cloth:"linen",blade:"steel",metal:"dark",wood:"oak"},vary:{width:[6,8],length:[14,18],handle:[20,30],shaft:["straight","rod"],grip:["cord","leather"],pommel:["ring","spike"],fabric:["strip","knot"]},effect:{type:"dust"}},shod:{name:"Castle Shovel",mood:"plain",params:{head:"shod",width:8,length:18,handle:34,wrap:9,shaft:"straight",grip:"cord",pommel:"knob",blade:"black",metal:"dark",wood:"oak",leather:"tan"},vary:{width:[6,9],length:[16,20],handle:[30,42],shaft:["turned","curved"],grip:["leather","wood"],fabric:["strip","knot"]},effect:{type:"embers"}},scapula:{name:"Bone Shovel",mood:"rough",params:{head:"scapula",width:7,length:16,handle:30,wrap:8,shaft:"branch",grip:"fur",pommel:"none",wood:"driftwood",leather:"brown",cloth:"red",fabric:"strip"},vary:{width:[6,9],length:[14,19],handle:[26,36],shaft:["bone"],grip:["cord","cloth"],fabric:["knot","none"]},effect:{type:"dust"}},leaf:{name:"Leaf Shovel",mood:"magic",params:{head:"leaf",width:7,length:17,handle:32,wrap:8,shaft:"branch",grip:"cloth",pommel:"none",blade:"jade",wood:"walnut",cloth:"green",metal:"gold",gem:"emerald"},vary:{width:[6,9],length:[15,21],handle:[28,40],shaft:["curved"],grip:["cord","wood"],fabric:["knot","ribbon"]},colors:{blade:["jade","jade","crimson","gold","violet"]},effect:{type:"petals"}},crystal:{name:"Crystal Shovel",mood:"magic",params:{head:"crystal",width:7,length:16,handle:30,wrap:9,shaft:"rod",grip:"leather",pommel:"spike",stone:"granite",metal:"silver",leather:"white",gem:"sapphire"},vary:{width:[6,9],length:[14,20],handle:[26,38],shaft:["branch","straight"],grip:["cloth"],pommel:["ring","ball"],fabric:["strip"]},colors:{stone:["obsidian","slate","granite"]},effect:{type:"sparkle"}},hand:{name:"Bone Hand",mood:"rough",params:{head:"hand",width:7,length:16,handle:32,wrap:9,shaft:"bone",grip:"cloth",pommel:"skull",metal:"gold",cloth:"purple",leather:"black",fabric:"strip",gem:"emerald"},vary:{width:[6,8],length:[14,19],handle:[27,40],shaft:["branch","rod"],grip:["cord","fur"],pommel:["knob"],fabric:["knot"]},effect:{type:"smoke"}},shell:{name:"Sea Shell Shovel",mood:"royal",params:{head:"shell",width:8,length:16,handle:34,wrap:9,shaft:"rod",grip:"cord",pommel:"ball",blade:"crimson",metal:"gold",leather:"teal",cloth:"teal",fabric:"beads",gem:"moonstone"},vary:{width:[7,9],length:[14,19],handle:[28,42],shaft:["turned","curved"],grip:["cloth","leather"],pommel:["ring"],fabric:["ribbon"]},colors:{blade:["crimson","jade","gold","violet","bright"]},effect:{type:"bubbles"}},spear:{name:"Leaf Spear",mood:"noble",params:{head:"spear",width:7,length:17,handle:56,low:16,wrap:12,shaft:"straight",grip:"leather",pommel:"spike",blade:"steel",metal:"gold",wood:"ash",leather:"red",cloth:"red",fabric:"tassel"},vary:{width:[5,9],length:[14,22],handle:[44,64],low:[10,20],shaft:["turned","joined"],grip:["cord","cloth"],pommel:["ball"],fabric:["ribbon","strip"]},effect:{type:"glint"}},trident:{name:"Trident",mood:"magic",params:{head:"trident",width:7,length:17,handle:52,low:14,wrap:12,shaft:"rod",grip:"cord",pommel:"spike",blade:"jade",metal:"gold",leather:"teal",cloth:"blue",gem:"turquoise"},vary:{width:[6,9],length:[14,20],handle:[44,60],low:[8,18],shaft:["joined","turned"],grip:["leather"],pommel:["ball","ring"],fabric:["ribbon","knot"]},effect:{type:"shimmer"}},partisan:{name:"Royal Partisan",mood:"royal",params:{head:"partisan",width:8,length:17,handle:52,low:14,wrap:11,shaft:"turned",grip:"cloth",pommel:"ball",blade:"bright",metal:"gold",wood:"ebony",cloth:"purple",fabric:"ribbon",gem:"amethyst"},vary:{width:[6,9],length:[15,21],handle:[44,60],low:[8,18],shaft:["straight","rod"],grip:["leather","cord"],pommel:["spike"],fabric:["tassel"]},effect:{type:"sparkle"}},glaive:{name:"Glaive",mood:"noble",params:{head:"glaive",width:7,length:18,handle:52,low:14,wrap:13,shaft:"straight",grip:"cord",pommel:"block",blade:"blued",metal:"silver",wood:"cherry",leather:"black",cloth:"red",fabric:"tassel",gem:"ruby"},vary:{width:[6,9],length:[15,22],handle:[42,60],low:[8,18],shaft:["joined","rod"],grip:["leather","cloth"],pommel:["ring","spike"],fabric:["strip"]},effect:{type:"embers"}}},hoe:{harvest:{name:"Harvest Hoe",params:{head:"round"},vary:{head:["round","square","pointed","fork"],width:[7,12],blade2:[9,14],reach:[8,11],back:["spike","knob","none"],collars:[0,2],pommel:["ball","block"],fabric:["ribbon"]},effect:{type:"petals",color:"#8fd04e"}},field:{name:"Field Hoe",mood:"plain",params:{head:"field",width:10,blade2:10,reach:10,handle:42,wrap:9,shaft:"straight",grip:"wood",pommel:"none",blade:"steel",metal:"steel",wood:"ash",gem:"none"},vary:{width:[8,12],blade2:[9,13],reach:[8,11],handle:[36,50],shaft:["curved"],grip:["cloth","cord"],pommel:["knob"],fabric:["strip"]},effect:{type:"dust"}},claw:{name:"Garden Claw",mood:"plain",params:{head:"claw",reach:10,blade2:12,handle:36,wrap:11,shaft:"straight",grip:"cord",pommel:"ring",blade:"black",metal:"copper",wood:"birch",leather:"green",gem:"none"},vary:{reach:[8,11],blade2:[9,14],handle:[30,44],shaft:["joined","turned"],grip:["leather","cloth"],pommel:["ball","knob"],fabric:["strip","knot"]},effect:{type:"motes"}},antler:{name:"Antler Hoe",mood:"rough",params:{head:"antler",reach:9,blade2:12,handle:32,wrap:9,shaft:"branch",grip:"fur",pommel:"none",wood:"oak",leather:"tan",cloth:"orange",fabric:"strip",gem:"none"},vary:{reach:[8,11],blade2:[10,14],handle:[28,38],shaft:["bone","curved"],grip:["cord","wood"],fabric:["knot","none"]},effect:{type:"motes"}},moon:{name:"Sun and Moon Hoe",mood:"royal",params:{head:"moon",width:9,reach:10,handle:40,wrap:10,shaft:"turned",grip:"leather",pommel:"ball",blade:"bright",metal:"gold",wood:"ebony",leather:"blue",cloth:"gold",fabric:"tassel",gem:"amber"},vary:{width:[8,11],reach:[9,11],handle:[34,46],shaft:["rod","joined"],grip:["cloth"],pommel:["spike","ring"],fabric:["ribbon"]},effect:{type:"sparkle"}},sprout:{name:"Sprout Hoe",mood:"magic",params:{head:"sprout",width:10,reach:9,blade2:13,handle:34,wrap:8,shaft:"branch",grip:"cloth",pommel:"none",blade:"jade",wood:"walnut",cloth:"green",gem:"rose"},vary:{width:[8,12],reach:[8,11],blade2:[11,14],handle:[30,40],shaft:["curved"],grip:["cord","wood"],fabric:["knot","ribbon"]},colors:{blade:["jade","jade","crimson","gold","violet"]},effect:{type:"petals"}},scythe:{name:"Farm Scythe",mood:"plain",params:{head:"scythe",reach:10,handle:60,low:10,wrap:10,shaft:"curved",grip:"cloth",pommel:"knob",blade:"steel",metal:"dark",wood:"oak",cloth:"linen",gem:"none"},vary:{reach:[9,11],handle:[50,68],low:[6,16],shaft:["straight"],grip:["cord","leather"],pommel:["none"],fabric:["strip"]},effect:{type:"glint"}},reaper:{name:"Reaper Scythe",mood:"magic",params:{head:"reaper",reach:11,handle:62,low:12,wrap:12,shaft:"branch",grip:"cloth",pommel:"spike",blade:"black",metal:"dark",wood:"ebony",cloth:"black",fabric:"strip",gem:"amethyst",runes:"glow"},vary:{reach:[9,11],handle:[52,70],low:[8,18],shaft:["curved","bone"],grip:["leather","cord"],pommel:["none"],fabric:["strip","ribbon"]},colors:{blade:["black","black","crimson","violet","blued"],cloth:["black","red","purple"]},effect:{type:"smoke"}},shardscythe:{name:"Crystal Scythe",mood:"magic",params:{head:"shardscythe",reach:10,handle:58,low:12,wrap:10,shaft:"rod",grip:"leather",pommel:"spike",stone:"obsidian",metal:"silver",leather:"purple",cloth:"white",fabric:"ribbon",gem:"turquoise"},vary:{reach:[9,11],handle:[48,66],low:[8,18],shaft:["branch","joined"],grip:["cloth"],pommel:["ball","ring"],fabric:["tassel"]},colors:{stone:["obsidian","slate","granite"]},effect:{type:"sparkle"}},ribscythe:{name:"Bone Scythe",mood:"rough",params:{head:"ribscythe",reach:10,handle:58,low:10,wrap:11,shaft:"bone",grip:"fur",pommel:"knob",leather:"black",cloth:"red",fabric:"strip",gem:"ruby"},vary:{gem:["ruby"],reach:[9,11],handle:[48,66],low:[6,16],grip:["cloth","leather"],fabric:["knot","none"]},effect:{type:"embers"}}}},dM=["sparkle","embers","motes","dust","smoke","frost","petals","glint","shimmer","flame","bubbles","arcs","drips","hearts","notes","butterflies","orbit","comets"],qs=(...n)=>[...n,...dM.filter(e=>!n.includes(e))],jr={sword:qs("sparkle","flame","frost","shimmer","arcs"),mace:qs("embers","orbit","arcs","motes"),pickaxe:qs("motes","embers","sparkle","arcs"),axe:qs("flame","embers","drips","frost"),shovel:qs("glint","bubbles","dust","comets"),hoe:qs("petals","butterflies","motes","bubbles")},$i=n=>Object.fromEntries(li[n].map(e=>[e.id,e.def])),Em={ruby:{metal:["gold","silver","dark","bronze"],leather:["black","red","oxblood","white","brown"],wood:["ebony","cherry","walnut","ash"],blade:["black","blued","steel","bright","damask","crimson","gold"],cloth:["red","black","white","gold"]},rose:{metal:["rose","silver","gold","dark"],leather:["white","black","purple","oxblood","teal"],wood:["birch","ebony","driftwood","cherry"],blade:["bright","black","violet","steel","frost","damask"],cloth:["pink","white","purple","black"]},amber:{metal:["dark","copper","bronze","gold","steel"],leather:["brown","tan","oxblood","black","blue","teal"],wood:["walnut","ebony","oak","birch"],blade:["black","damask","blued","bronze","steel","jade"],cloth:["orange","red","blue","linen"]},emerald:{metal:["gold","bronze","brass","silver","copper"],leather:["green","brown","black","tan","teal"],wood:["cherry","oak","ebony","ash"],blade:["black","steel","bright","jade","damask","gold"],cloth:["green","linen","gold","red"]},turquoise:{metal:["gold","copper","silver","rose","bronze"],leather:["teal","purple","brown","white","black","tan"],wood:["driftwood","birch","walnut","cherry"],blade:["blued","frost","bright","steel","black","damask"],cloth:["blue","orange","white","purple"]},sapphire:{metal:["silver","gold","steel","brass","copper"],leather:["blue","black","white","brown","oxblood"],wood:["ebony","driftwood","birch","walnut"],blade:["blued","bright","frost","steel","damask","gold"],cloth:["blue","white","red","gold"]},amethyst:{metal:["gold","silver","dark","rose","copper"],leather:["purple","black","white","teal","oxblood"],wood:["ebony","driftwood","birch","walnut"],blade:["violet","black","blued","bright","damask","steel"],cloth:["purple","pink","gold","black"]},moonstone:{metal:["silver","steel","dark","gold","rose"],leather:["white","blue","black","purple","brown"],wood:["birch","driftwood","ebony","ash"],blade:["frost","bright","black","blued","steel","violet"],cloth:["white","blue","purple","red"]}},Ic={plain:{metal:["steel","dark","bronze","copper"],leather:["brown","tan","black","oxblood","green","blue"],wood:["oak","ash","walnut","birch","cherry"],blade:["steel","black","damask","bronze","blued"],cloth:["linen","red","blue","green","orange"]},rough:{metal:["dark","copper","bronze"],leather:["brown","tan","oxblood","black"],wood:["driftwood","oak","walnut","ebony"],blade:["black","bronze","steel"],cloth:["red","linen","orange","blue","green"]}},fM={gold:["gold","bronze"],brass:["gold","bronze"],bronze:["bronze","gold"],copper:["bronze"],silver:["bright"],steel:["steel"],dark:["black"],rose:[]},pM={pink:["teal","white","lilac","yellow"],teal:["orange","pink","white","yellow"],red:["white","yellow","teal"],yellow:["blue","red","teal","lilac"],blue:["yellow","white","orange","red"],green:["yellow","white","orange"],orange:["blue","teal","white"],white:["red","blue","teal","orange","green"],lilac:["yellow","teal","white","orange"]};function Wu(n,e){let t=ci[n]||{classic:{params:{}}},i=e.pick(Object.keys(t)),r=t[i],s={...r.vary},a={...$i(n),...r.params},o=Object.fromEntries(li[n].map(S=>[S.id,S])),l=e.fork("shape"),c=e.fork("colors"),h=e.fork("effect");for(let S of li[n]){let b=s[S.id];S.kind==="number"&&S.id!=="shuffle"?b?a[S.id]=l.int(b[0],b[1]):S.id!=="gemSize"&&S.id!=="count"&&l.chance(.6)&&(a[S.id]=Math.max(S.min,Math.min(S.max,a[S.id]+l.int(-1,1)*S.step))):S.kind==="pick"&&b?a[S.id]=l.chance(.45)?a[S.id]:l.pick(b):S.kind==="flag"&&b&&(a[S.id]=l.chance(b))}let u=(S,b,y=[])=>{o[S]&&l.chance(b)&&(a[S]=l.pick(o[S].list.filter(R=>!y.includes(R))))},d=r.mood==="rough";u("pommel",.5,["none"]),s.grip?.fixed||u("grip",.5),u("fabric",.45,["none"]),u("neck",.4,["none"]),u("finish",.35,["plain"]),u("gemMount",.4,["none"]),n==="sword"&&(u("hilt",.35),u("wing",.4)),a.neck!=="none"&&o.collars&&(a.collars=0),o.shuffle&&(a.shuffle=l.int(1,999)),o.count&&(a.count=l.int(1,o.count.max)),o.gemSize&&(a.gemSize=l.pick([-1,0,0,0,1]),a.cut=l.weighted(o.cut.list.map((S,b)=>[S,o.cut.like[b]]))),o.runes&&a.runes!=="none"&&!s.runes&&(a.runes=l.weighted([["glow",6],["inlay",2],["none",2]])),o.runeSet&&(a.runeSet=l.pick(["letters","marks","sky"]));let f=a.gem==="none"&&!l.chance(.2),p=Object.keys(Em),x=c.pick(p),m=r.mood||"noble",g=f&&Ic[m]||Ic[m]&&c.chance(.5)?Ic[m]:Em[x],_=r.colors||{},v=(S,b,y=[])=>{if(o[S]?.kind!=="color")return;let R=(_[S]||g[b]||o[S].list).filter(P=>o[S].list.includes(P)),A=R.filter(P=>!y.includes(P));(A.length||R.length)&&(a[S]=c.pick(A.length?A:R))};o.gem&&(a.gem=f?"none":x),v("metal","metal"),v("blade","blade",fM[a.metal]),v("leather","leather"),v("wood","wood"),v("cloth","cloth"),v("stone","stone"),v("paint","paint"),o.paint2&&(a.paint2=c.pick(pM[a.paint]||o.paint2.list)),o.runeColor&&(a.runeColor=c.chance(.75)?"gem":c.pick(p));let M=r.effect?[r.effect.type,r.effect.type,r.effect.type,...jr[n]]:jr[n],w=h.pick(M);return{style:i,params:a,effect:{...r.effect?.type===w?r.effect:{},type:w,strength:+((r.effect?.type===w&&r.effect.strength||1)*h.range(.8,1.2)).toFixed(2)}}}var TT=new Uint32Array(256).map((n,e)=>{for(let t=0;t<8;t++)e=e&1?3988292384^e>>>1:e>>>1;return e>>>0});var Tm={namespace:"tools_and_weapons",title:"Tools and Weapons",items:[{id:"rune_sword",name:"Rune Sword",base:"diamond_sword",type:"sword",seed:"A1",effect:{type:"sparkle"}},{id:"dwarven_pickaxe",name:"Dwarven Pickaxe",base:"diamond_pickaxe",type:"pickaxe",seed:"A1",effect:{type:"motes"}},{id:"battle_axe",name:"Battle Axe",base:"diamond_axe",type:"axe",seed:"A1",effect:{type:"flame"}},{id:"digging_shovel",name:"Digging Shovel",base:"diamond_shovel",type:"shovel",seed:"A1",effect:{type:"glint"}},{id:"harvest_hoe",name:"Harvest Hoe",base:"diamond_hoe",type:"hoe",seed:"A1",effect:{type:"petals",color:"#8fd04e"}}]};var Am={stamp:"008b786e21f3526fc792c8b5b5d2e95e6d93ffbc",uses:{sword:{rune:["form","length","width","barbs","build","hilt","guard","rise","wing","grip","grip2","pommel","blade","metal","leather","worn","fabric","neck","finish","gem","cut","gemMount","gemSize","runes","runeSet","count","letters","shuffle","runeColor"],knight:["form","length","width","build","hilt","guard","rise","grip","grip2","pommel","blade","metal","leather","worn","fabric","neck","finish","gem","cut","gemMount","gemSize","runes","runeSet","count","letters","shuffle","runeColor"],claymore:["form","length","width","build","hilt","guard","rise","grip","grip2","pommel","blade","metal","leather","worn","fabric","neck","finish","gem","cut","gemMount","gemSize","runes","runeSet","count","letters","shuffle","runeColor"],viking:["form","length","width","build","hilt","guard","grip","grip2","pommel","blade","metal","leather","worn","fabric","neck","finish","gem","cut","gemMount","gemSize","runes","runeSet","count","letters","shuffle","runeColor"],katana:["form","length","width","bend","build","hilt","grip","grip2","pommel","blade","metal","leather","fabric","neck","finish","gem","cut","gemMount","gemSize"],scimitar:["form","length","width","bend","build","hilt","guard","grip","grip2","pommel","blade","metal","leather","worn","fabric","neck","finish","gem","cut","gemMount","gemSize","runes","runeSet","count","letters","shuffle","runeColor"],rapier:["form","length","width","build","hilt","guard","grip","grip2","pommel","blade","metal","leather","fabric","neck","finish","gem"],flamberge:["form","length","width","build","hilt","guard","rise","grip","grip2","pommel","blade","metal","leather","worn","fabric","neck","finish","gem","cut","gemMount","gemSize","runes","runeSet","count","letters","shuffle","runeColor"],falchion:["form","length","width","build","hilt","guard","rise","grip","grip2","pommel","blade","metal","leather","worn","fabric","neck","finish","gem"],twin:["form","length","width","build","hilt","guard","rise","wing","grip","grip2","pommel","blade","metal","leather","worn","fabric","neck","finish","gem","cut","gemMount","gemSize","runes","runeSet","count","letters","shuffle","runeColor"],broken:["form","length","width","build","hilt","guard","rise","grip","grip2","pommel","blade","metal","worn","fabric","cloth","sway","neck","finish","gem","cut","gemMount","gemSize","runes","runeSet","count","letters","shuffle","runeColor"],crystal:["form","length","width","build","hilt","guard","grip","grip2","pommel","metal","leather","fabric","neck","finish","gem","cut","gemMount","gemSize"],sawbone:["form","length","width","build","hilt","guard","grip","grip2","pommel","metal","leather","wood","worn","fabric","cloth","sway","neck","finish","gem"],headsman:["form","length","width","build","hilt","guard","rise","grip","grip2","pommel","blade","metal","leather","worn","fabric","neck","finish","gem","runes","runeSet","count","letters","shuffle"],toothed:["form","length","width","build","hilt","guard","grip","grip2","pommel","metal","leather","wood","stone","worn","fabric","cloth","sway","neck","finish","gem","runes","runeSet","count","letters","shuffle","runeColor"],khopesh:["form","length","width","build","hilt","guard","grip","grip2","pommel","blade","metal","worn","fabric","cloth","neck","finish","gem","cut","gemMount","gemSize"],gladius:["form","length","width","build","hilt","guard","grip","grip2","pommel","blade","metal","leather","wood","fabric","neck","finish","gem","cut","gemMount","gemSize","runes","runeSet","count","letters","shuffle","runeColor"]},pickaxe:{dwarven:["head","bend","arm","point","back","handle","wrap","collars","cap","pommel","blade","metal","gem","cut","gemMount","gemSize","wood","shaft","grip","leather","worn","low","fabric","neck","finish","runes","runeSet","count","letters","shuffle","runeColor"],classic:["head","point","handle","wrap","pommel","blade","gem","wood","shaft","grip","low","fabric","neck","finish"],mattock:["head","handle","wrap","pommel","blade","metal","gem","wood","shaft","grip","leather","worn","low","fabric","neck","finish"],ice:["head","handle","wrap","pommel","blade","metal","gem","wood","shaft","grip","leather","worn","low","fabric","cloth","sway","neck","finish"],flint:["head","handle","wrap","pommel","gem","stone","wood","shaft","grip","leather","worn","low","fabric","cloth","sway","neck","finish"],hammer:["head","handle","wrap","pommel","blade","metal","gem","wood","shaft","grip","worn","low","fabric","cloth","neck","finish"],crystal:["head","point","handle","wrap","pommel","gem","stone","wood","shaft","grip","worn","low","fabric","cloth","neck","finish"],horn:["head","handle","wrap","pommel","gem","shaft","grip","leather","worn","low","fabric","cloth","sway","neck","finish"],drill:["head","point","handle","wrap","pommel","blade","metal","gem","cut","gemMount","gemSize","wood","shaft","grip","leather","worn","low","fabric","neck","finish"],anchor:["head","handle","wrap","pommel","blade","metal","gem","wood","shaft","grip","leather","worn","low","fabric","cloth","sway","neck","finish"],talon:["head","handle","wrap","pommel","metal","gem","wood","shaft","grip","leather","worn","low","fabric","cloth","sway","neck","finish"],star:["head","point","handle","wrap","pommel","blade","metal","gem","cut","gemMount","gemSize","wood","shaft","grip","worn","low","fabric","cloth","sway","neck","finish"],raven:["head","handle","wrap","pommel","blade","metal","gem","wood","shaft","grip","leather","worn","low","fabric","cloth","sway","neck","finish"]},axe:{battle:["head","back","reach","tall","handle","wrap","collars","cap","pommel","blade","metal","gem","cut","gemMount","gemSize","wood","shaft","grip","leather","worn","low","fabric","neck","finish","runes","runeSet","count","letters","shuffle","runeColor"],felling:["head","handle","wrap","pommel","blade","gem","wood","shaft","grip","low","fabric","neck","finish"],hook:["head","handle","wrap","pommel","blade","metal","gem","cut","gemMount","gemSize","wood","shaft","grip","leather","worn","low","fabric","cloth","sway","neck","finish","runes","runeSet","count","letters","shuffle","runeColor"],fire:["head","handle","wrap","pommel","blade","metal","paint","gem","wood","shaft","grip","leather","worn","low","fabric","neck","finish"],stone:["head","handle","wrap","pommel","gem","stone","wood","shaft","grip","leather","worn","low","fabric","cloth","sway","neck","finish"],moon:["head","handle","wrap","pommel","blade","metal","gem","wood","shaft","grip","leather","worn","low","fabric","cloth","sway","neck","finish"],jaw:["head","handle","wrap","pommel","gem","shaft","grip","leather","worn","low","fabric","neck","finish"],crystal:["head","handle","wrap","pommel","metal","gem","stone","wood","shaft","grip","worn","low","fabric","cloth","neck","finish"],cleaver:["head","handle","wrap","pommel","blade","metal","gem","wood","shaft","grip","worn","low","fabric","cloth","neck","finish","runes","runeSet","count","letters","shuffle","runeColor"],maul:["head","reach","tall","handle","wrap","pommel","blade","metal","gem","wood","shaft","grip","leather","worn","low","fabric","neck","finish","runes","runeSet","count","letters","shuffle","runeColor"],spiked:["head","reach","tall","handle","wrap","pommel","blade","metal","gem","shaft","grip","leather","worn","low","fabric","cloth","sway","neck","finish"],runestone:["head","reach","tall","handle","wrap","pommel","metal","gem","stone","wood","shaft","grip","leather","worn","low","fabric","neck","finish","runes","runeSet","count","letters","shuffle","runeColor"],mallet:["head","reach","tall","handle","wrap","pommel","metal","gem","wood","shaft","grip","worn","low","fabric","cloth","neck","finish"],barrel:["head","reach","tall","handle","wrap","pommel","metal","gem","wood","shaft","grip","leather","worn","low","fabric","cloth","sway","neck","finish"]},shovel:{digging:["head","width","length","fold","step","wear","handle","end","band","paint","paint2","wood","gem","grip","fabric","finish"],spade:["head","width","length","fold","step","wear","handle","end","band","paint","paint2","metal","wood","gem","grip","leather","worn","fabric","finish"],snow:["head","width","length","handle","wrap","pommel","blade","paint","wood","gem","shaft","grip","worn","low","fabric","cloth","neck","finish"],trench:["head","width","length","handle","wrap","pommel","blade","paint","metal","wood","gem","shaft","grip","worn","low","fabric","cloth","neck","finish"],shod:["head","width","length","handle","wrap","pommel","blade","wood","gem","shaft","grip","leather","worn","low","fabric","neck","finish"],scapula:["head","width","length","handle","wrap","pommel","wood","gem","shaft","grip","leather","worn","low","fabric","cloth","sway","neck","finish"],leaf:["head","width","length","handle","wrap","pommel","blade","wood","gem","shaft","grip","worn","low","fabric","cloth","neck","finish"],crystal:["head","width","length","handle","wrap","pommel","metal","stone","gem","shaft","grip","leather","worn","low","fabric","neck","finish"],hand:["head","width","length","handle","wrap","pommel","metal","gem","cut","gemMount","gemSize","shaft","grip","worn","low","fabric","cloth","sway","neck","finish"],shell:["head","width","length","handle","wrap","pommel","blade","metal","gem","cut","gemMount","gemSize","shaft","grip","leather","worn","low","fabric","cloth","sway","neck","finish"],spear:["head","width","length","handle","wrap","pommel","blade","metal","wood","gem","shaft","grip","leather","worn","low","fabric","cloth","sway","neck","finish"],trident:["head","width","length","handle","wrap","pommel","blade","metal","gem","cut","gemMount","gemSize","shaft","grip","leather","worn","low","fabric","neck","finish"],partisan:["head","width","length","handle","wrap","pommel","blade","metal","wood","gem","cut","gemMount","gemSize","shaft","grip","worn","low","fabric","cloth","sway","neck","finish"],glaive:["head","width","length","handle","wrap","pommel","blade","metal","wood","gem","cut","gemMount","gemSize","shaft","grip","leather","worn","low","fabric","cloth","sway","neck","finish"]},mace:{flanged:["head","size","handle","wrap","pommel","blade","metal","gem","shaft","grip","leather","worn","low","fabric","neck","finish"],star:["head","size","handle","wrap","pommel","blade","metal","wood","gem","shaft","grip","leather","worn","low","fabric","neck","finish"],flail:["head","size","links","handle","wrap","pommel","blade","metal","wood","gem","shaft","grip","leather","worn","low","fabric","sway","neck","finish"],studded:["head","size","handle","wrap","pommel","blade","metal","wood","gem","shaft","grip","worn","low","fabric","cloth","neck","finish"],bat:["head","size","handle","wrap","pommel","metal","wood","gem","shaft","grip","worn","low","fabric","cloth","neck","finish"],burl:["head","size","handle","wrap","pommel","stone","wood","gem","shaft","grip","leather","worn","low","fabric","neck","finish"],bone:["head","size","handle","wrap","pommel","gem","shaft","grip","leather","worn","low","fabric","cloth","neck","finish"],sceptre:["head","size","handle","wrap","pommel","metal","gem","shaft","grip","leather","worn","low","fabric","cloth","sway","neck","finish"]},hoe:{harvest:["head","width","blade2","angle","reach","back","handle","wrap","collars","cap","pommel","blade","metal","gem","cut","gemMount","gemSize","wood","shaft","grip","leather","worn","low","fabric","neck","finish","runes","runeSet","letters","shuffle","runeColor"],field:["head","width","blade2","reach","handle","wrap","pommel","blade","gem","wood","shaft","grip","low","fabric","neck","finish"],claw:["head","blade2","reach","handle","wrap","pommel","blade","metal","gem","wood","shaft","grip","leather","worn","low","fabric","neck","finish"],antler:["head","blade2","reach","handle","wrap","pommel","gem","wood","shaft","grip","leather","worn","low","fabric","cloth","sway","neck","finish"],moon:["head","width","reach","handle","wrap","pommel","blade","metal","gem","cut","gemMount","gemSize","wood","shaft","grip","leather","worn","low","fabric","cloth","sway","neck","finish"],sprout:["head","width","blade2","reach","handle","wrap","pommel","blade","gem","wood","shaft","grip","worn","low","fabric","cloth","neck","finish"],scythe:["head","reach","handle","wrap","pommel","blade","metal","gem","wood","shaft","grip","worn","low","fabric","cloth","neck","finish"],reaper:["head","reach","handle","wrap","pommel","blade","metal","gem","wood","shaft","grip","worn","low","fabric","cloth","sway","neck","finish","runes","runeSet","letters","shuffle","runeColor"],shardscythe:["head","reach","handle","wrap","pommel","metal","gem","stone","shaft","grip","leather","worn","low","fabric","cloth","sway","neck","finish"],ribscythe:["head","reach","handle","wrap","pommel","gem","cut","gemMount","gemSize","shaft","grip","leather","worn","low","fabric","cloth","sway","neck","finish"]}}};var Zi=n=>ci[n]||{},hi=n=>{let e=Object.values(Zi(n)),t=$i(n);return e.length?li[n].find(i=>i.kind==="pick"&&new Set(e.map(r=>r.params[i.id]??t[i.id])).size===e.length)?.id:null},Lc=(n,e)=>({...$i(n),...Zi(n)[e].params}),Di=(n,e)=>{let t=hi(n),i=Zi(n),r=Object.keys(i);return t&&r.find(s=>Lc(n,s)[t]===e.params[t])||(i[e.style]?e.style:void 0)};var Rm=(n,e)=>Am.uses[n]?.[e],Cm=(n,e)=>{let t=Ns.indexOf(n);return Ec[e]?Ec[e][0][t][2]:ks[t][2]},xM=n=>n[0].toUpperCase()+n.slice(1),bM=n=>"#"+n.map(e=>Math.round(e).toString(16).padStart(2,"0")).join(""),_M=n=>xr[n]?n:xr[n.replace(/\d+$/,"")]?n.replace(/\d+$/,""):null,vM=(n,e)=>{let t=_M(n.id)||Object.keys(xr).find(i=>n.list.filter(r=>xr[i][r]).length>2);return t&&xr[t][e]?bM(se(t,e).C[5]):null},Tr=Object.entries(li).map(([n,e])=>({id:n,name:xM(n),controls:e.map(t=>t.kind==="color"?{...t,colors:Object.fromEntries(t.list.map(i=>[i,vM(t,i)]))}:t),ready:[...Tm.items.filter(t=>t.type===n).map(t=>({style:Object.keys(ci[n]||{}).find(i=>ci[n][i].name===t.name),...t,params:{...ci[n]?.[t.style]?.params,...t.params}})),...Object.entries(ci[n]||{}).map(([t,i])=>({type:n,style:t,name:i.name,seed:"A1",params:i.params,effect:i.effect}))].filter((t,i,r)=>r.findIndex(s=>s.name===t.name)===i)})),Ji=n=>Tr.find(e=>e.id===n);var MM=(n,e)=>({seed:e,made:n.seed,style:n.style,params:{...$i(n.type),...n.params},effect:{type:"none",strength:1,time:2,color:null,...n.effect}});function $a(n,e,t={}){let i=t.params||{},r=Ji(n).ready.find(l=>l.name.toLowerCase()===e.toLowerCase());if(r){let l=MM(r,r.name);return{...l,made:t.made||l.made,params:{...l.params,...i},effect:t.effect||l.effect}}let s=[hi(n),"gem","paint"].filter(l=>l&&i[l]!==void 0),a=l=>(!t.style||l.style===t.style)&&s.every(c=>l.params[c]===i[c]),o;for(let l=0;l<3e3;l++){let c=Wu(n,new Sr(`${n}|${e}${l?"|"+l:""}`));if(a(c)){o=c;break}(!o||t.style&&o.style!==t.style&&c.style===t.style)&&(o=c)}return{seed:e,made:t.made||e,style:o.style,params:{...o.params,...i},effect:t.effect||{strength:1,time:2,color:null,...o.effect}}}var qu=n=>["sword","pickaxe","axe","shovel","hoe"].includes(n)?n:"sword",Im=[["diamond","Diamond"],["netherite","Netherite"],["iron","Iron"],["golden","Golden"],["stone","Stone"],["wooden","Wooden"]],Lm={particles:!0,density:8,shade:1,glow:1,tint:null,breathe:1,pace:8},Pm=/^#[0-9a-f]{6}$/i,Qr=(n,e,t,i)=>typeof n=="number"&&Number.isFinite(n)?Math.min(t,Math.max(e,n)):i,Xu=(n,e)=>typeof n=="string"&&n?n.slice(0,40):e;function SM(n,e){return n.kind==="number"?Qr(e,n.min,n.max,n.def):n.kind==="flag"?typeof e=="boolean"?e:n.def:n.kind==="letters"?typeof e=="string"?[...new Set(e)].filter(t=>n.list.includes(t)).slice(0,n.most).join(""):n.def:n.list.includes(e)?e:n.def}function Dc(n){if(!n||!li[n.t])return null;let e=n.params||{},t=n.effect||{},i=n.look||{},r=$i(n.t);return{t:n.t,name:Xu(n.name,""),seed:Xu(n.seed,"A1"),made:Xu(n.made,"A1"),style:ci[n.t][n.style]?n.style:void 0,params:{...r,...Object.fromEntries(li[n.t].map(s=>[s.id,SM(s,e[s.id])]))},effect:{type:Os.includes(t.type)?t.type:"none",strength:Qr(t.strength,.4,2,1),time:Math.round(Qr(t.time,1,5,2)),color:Pm.test(t.color||"")?t.color:null},look:{particles:i.particles!==!1,density:i.density===16?16:8,shade:Qr(i.shade,0,2,1),glow:Qr(i.glow,0,2,1),tint:Pm.test(i.tint||"")?i.tint:null,breathe:Qr(i.breathe,0,2,1),pace:Math.round(Qr(i.pace,2,13,8))}}}var ld=document.currentScript.src.replace(/[^/]*$/,""),Ar=window.PackShack,wM=document.querySelector("#bench"),Xm="grug.packshack.tools.v1",Nt=Ar.flow||null,He=(n,e={},...t)=>{let i=document.createElement(n);for(let[r,s]of Object.entries(e))r==="class"?i.className=s:r.startsWith("on")?i.addEventListener(r.slice(2),s):s===!0?i.setAttribute(r,""):s!==!1&&s!==void 0&&i.setAttribute(r,s);return i.append(...t),i},Wn=n=>{let e=document.createElement("template");return e.innerHTML=window.GRUG.icon(n),e.content.firstChild},qm=n=>n[0].toUpperCase()+n.slice(1),fn=(n,e,t,...i)=>He("button",{type:"button",class:n,onclick:e,...t},...i),Xn=(n,e,t,i={})=>fn("tm-ic",t,{title:e,"aria-label":e,"data-f":e,...i},Wn(n)),ui=n=>({"aria-pressed":String(!!n)}),cd={sword:"sword",pickaxe:"pickaxe",axe:"axe",shovel:"shovel",mace:"sledgehammer",hoe:"sprout"},Ym=[["free","Tool","cube"],["body","Player","person_body"],["hand","First person","eye"],["slot","Slot","grid_fine"]],O={kind:"sword",tools:{},look:{...Lm},locks:{},tab:"Design",at:null,edit:!1,slot:null,night:!1,view:"free"},Za=[],yM=n=>$a(n,Ji(n).ready[0].name),hd=n=>({seed:n.seed,made:n.made,style:n.style,params:n.params,effect:n.effect});try{let n=JSON.parse(localStorage.getItem(Xm));if(n&&Ji(n.kind)){O.kind=n.kind;for(let e of Tr){let t=Dc({t:e.id,look:n.look,...n.tools?.[e.id]});n.tools?.[e.id]&&t&&(O.tools[e.id]=hd(t),O.look=t.look)}O.locks=n.locks&&typeof n.locks=="object"?n.locks:{},O.night=!!n.night,Ym.some(e=>e[0]===n.view)&&!Nt&&(O.view=n.view),O.at=typeof n.at=="string"?n.at:null,O.edit=!!n.edit}}catch{}for(let n of Tr)O.tools[n.id]||=yM(n.id);var ji=()=>{try{localStorage.setItem(Xm,JSON.stringify({kind:O.kind,tools:O.tools,look:O.look,locks:O.locks,night:O.night,view:O.view,at:O.at,edit:O.edit}))}catch{}},Kt=()=>O.tools[O.kind],$m=(n,e)=>Zi(n)[Di(n,e)]?.name||Ji(n).name,Js=(n=O.kind,e=Kt(),t=O.look)=>({t:n,name:$m(n,e),...hd(e),look:{...t}}),zc=n=>{let e=Dc(n);return e&&JSON.stringify([e.t,e.made,Tr.find(t=>t.id===e.t).controls.map(t=>e.params[t.id]),e.effect,e.look])},Xc=()=>{let n=Object.keys(O.locks[O.kind]||{}),e=Kt(),t=n.flatMap(i=>i==="design"?[hi(O.kind)]:i==="runes"?["runes","letters","shuffle"]:[i]).filter(i=>i&&i!=="effect"&&e.params[i]!==void 0);return{...n.includes("design")?{style:Di(O.kind,e)}:{},params:Object.fromEntries(t.map(i=>[i,e.params[i]])),...n.includes("effect")?{effect:e.effect}:{},...n.includes("runes")?{made:e.made}:{}}},Ys=(n=O.kind)=>Im.map(([e,t])=>[`${e}_${qu(n)}`,`${t} ${qu(n)}`]),ts=()=>Ar.items(),EM=()=>Ys().map(n=>n[0]).find(n=>!ts()[n])||Ys()[0][0],ed=n=>Ys().some(e=>e[0]===n),Zm=()=>O.slot&&ed(O.slot)?O.slot:O.at||EM(),eo=()=>{O.at&&(!ts()[O.at]||!ed(O.at))&&(O.at=null,O.edit=!1),O.slot&&!ed(O.slot)&&(O.slot=null)},Qa=()=>{O.at=O.slot=null,O.edit=!1},ud=()=>{O.edit||Qa()};function Jm(n){let e=Dc(ts()[n]);return e?(Ki(),O.kind=e.t,O.tools[e.t]=hd(e),O.look=e.look,O.at=n,O.edit=!0,O.slot=null,Ni[e.t]=null,io(),!0):!1}function kc(){eo();let n=Zm(),e=Js(),t=ts(),i=n!==O.at&&t[n],r={[n]:e};O.at&&O.at!==n&&(r[O.at]=i||null);let s=!O.at;Ar.put(r,s?i?"Swapped":"Added":"Saved",s&&!!i),O.at=n,O.slot=null,ji(),ns(),Km()}var Yu=new Set;function Km(){let n=ts();for(let e of Object.keys(n)){let t=n[e],i=zc(t);t.pic||!i||Yu.has(i)||(Yu.add(i),Qm({pic:t,size:96}).then(r=>{let s=He("canvas",{width:96,height:96});s.getContext("2d").putImageData(new ImageData(new Uint8ClampedArray(r.px.buffer),96,96),0,0);let a=s.toDataURL("image/png");for(let[o,l]of Object.entries(ts()))zc(l)===i&&Ar.picture(o,a)},()=>{}).finally(()=>Yu.delete(i)))}}var Ja,Gc=new Map,Vc=[],Xt=null,$s=null,Pn=null,$u=0,qc=!1,Zu=(n,e)=>{Xt=n,n.n=++$u,n.uses&&Gc.set($u,n.uses),Ja.postMessage({n:$u,ask:!!n.uses,...e})};function Yc(){if(!Xt)if($s){let n=$s;$s=null,Zu(n,{item:n.item,draft:qc})}else if(Vc.length){let n=Vc.shift();Zu(n,n.m)}else Pn&&!Pn.sent&&(Pn.sent=!0,Zu(Pn,{item:Pn.item}));s0(!!Xt&&Xt!==Pn&&!Xt.m)}function Dm(n,e){let t=Xt;Xt=null,n?t?.no?.(new Error(n)):t?.ok(e),Yc()}function jm(){Ja=new Worker(ld+"worker.js"),Ja.onmessage=({data:n})=>{if("uses"in n){let e=Gc.get(n.n);return Gc.delete(n.n),e?.(n.uses)}if(!(!Xt||n.n!==Xt.n)){if(n.draft)return Xt.drafted=!0,Xt.ok(n);n.ms&&(qc=n.ms>380),Dm(n.err,n)}},Ja.onerror=n=>Dm(n.message||"worker")}jm();var TM=()=>{qc&&Xt&&!Xt.m&&(Xt===Pn||Xt.drafted)&&(Ja.terminate(),Gc.clear(),Xt=null,jm())},Qm=n=>new Promise((e,t)=>{Vc.push({m:n,ok:e,no:t}),Yc()}),Hc=()=>Array.from(crypto.getRandomValues(new Uint8Array(5)),n=>"ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[n%32]).join(""),e0=()=>JSON.stringify([O.kind,O.look,O.locks[O.kind],Xc(),Di(O.kind,Kt())]);function fi(){ji(),TM(),Pn=null;let n=O.kind,e=Kt();$s={item:Js(),uses:t=>{O.tools[n]===e&&r0(n,t)},ok:t=>{O.kind===n&&(dd(t),!t.draft&&!$s&&to())},no:()=>Ar.say("That one didn't work")},Yc(),ns()}var t0=()=>{let n=Xc(),e=Di(O.kind,Kt()),t;for(let i=0;i<9&&(t=$a(O.kind,Hc(),n),!(O.locks[O.kind]?.design||Di(O.kind,t)!==e));i++);return t};function to(){let n=t0(),e=O.kind,t=Pn={mark:e0(),t:n,item:Js(e,n),uses:i=>{t.ids=i,O.tools[e]===n&&r0(e,i)},ok:i=>{t.d=i,t.go&&(Pn=null,dd(i),to())},no:()=>{t.go&&fi()}};Yc()}function n0(){Ki();let n=Pn;ud(),n&&n.mark===e0()&&n.sent?(O.tools[O.kind]=n.t,Ni[O.kind]=n.ids||null,ji(),n.d?(dd(n.d),to()):(n.go=!0,s0(!0))):(O.tools[O.kind]=t0(),Ni[O.kind]=null,fi()),js(),pn(),ns()}var Ki=()=>{Za.push(JSON.stringify([O.kind,O.tools[O.kind],O.look,O.at,O.edit])),Za.length>60&&Za.shift()};function AM(){let n=Za.pop();if(!n)return;let[e,t,i,r,s]=JSON.parse(n);Object.assign(O,{kind:e,look:i,at:r,edit:s,slot:null}),O.tools[e]=t,Ni[e]=null,eo(),io()}var Ni={},i0=n=>(Ni[O.kind]||Rm(O.kind,Di(O.kind,Kt())))?.includes(n)??!0,Wc=!1,td=!1;function r0(n,e){let t=n===O.kind&&e&&Ji(n).controls.every(i=>e.includes(i.id)===i0(i.id));e&&(Ni[n]=e),n===O.kind&&!t&&(Wc?td=!0:pn())}var Zs=He("div",{class:"tm-stage"},He("canvas",{class:"tm-gl",role:"img"}),He("div",{class:"tm-tl"}),He("div",{class:"tm-tr"}),He("div",{class:"tm-low"}),He("div",{class:"tm-busy"})),Mt=n=>Ks.querySelector(n),Ks=He("div",{class:"tm"+(Nt?" is-flow":"")},Zs,He("div",{class:"tm-side g-card"},He("div",{class:"tm-kinds",role:"group","aria-label":"Tool"}),He("div",{class:"tm-head"}),He("div",{class:"tm-tabs",role:"tablist"}),He("div",{class:"tm-body",onscroll:()=>kM()}),He("div",{class:"tm-dots"}),He("div",{class:"tm-foot"}))),s0=n=>Zs.classList.toggle("is-busy",n),Hn=Ks.querySelector(".tm-gl"),$c=matchMedia("(prefers-reduced-motion: reduce)").matches,ke=null,nd=null,Bc=!1,km=0,a0=!0,o0=!1,id=0;try{ke=new cc(new tc({canvas:Hn,antialias:!0,alpha:!!Nt,powerPreference:"high-performance"})),ke.play=!$c,ke.night=O.night,ke.open=!!Nt}catch{Zs.classList.add("is-flat")}function dd(n){if(Hn.setAttribute("aria-label",$m(O.kind,Kt())),!ke){n.draft||Qm({pic:Js(),size:512}).then(e=>{Hn.width=Hn.height=512,Hn.getContext("2d").putImageData(new ImageData(new Uint8ClampedArray(e.px.buffer),512,512),0,0)},()=>{});return}nd=Pp(n.files)[0],ke.show(nd),di()}var no=Nt?Nt.view:Zs;Nt&&no.append(Hn);var Nm=()=>{if(!ke)return;let n=no.getBoundingClientRect();ke.resize(Math.max(1,n.width),Math.max(1,n.height),Math.min(3,devicePixelRatio||1))},l0=n=>{if(!Ks.isConnected)return;let e=Math.min(100,n-km);km=n,a0&&(ke.pass(e,$c),Bc&&!ki.size&&(O.view==="free"||O.view==="body")&&(ke.az+=e*.03,ke.dirty=!0),(ke.dirty||ke.busy(n))&&ke.render(n)),requestAnimationFrame(l0)},c0=()=>{clearTimeout(id),ke.swing(performance.now())},fd=()=>Gp(ld+"player.png").then(n=>{n&&(ke.wear(n),o0=n.mine,di())},()=>{});async function pd(n,e){O.view=n,ji(),di(),n==="body"&&await fd(),!(O.view!==n||Nt&&!Nt.here())&&(ke.mode=n,ke.home(),clearTimeout(id),!$c&&(n==="body"||n==="hand")&&(id=setTimeout(()=>{O.view===n&&ke.swing(performance.now())},e?1200:450)))}var ki=new Map,Ju=0,es=null,Um=0,Om=()=>{let[n,e]=[...ki.values()];return{d:Math.hypot(n.x-e.x,n.y-e.y)||1,x:(n.x+e.x)/2,y:(n.y+e.y)/2}};if(ke){Hn.addEventListener("pointerdown",e=>{try{Hn.setPointerCapture(e.pointerId)}catch{}ki.set(e.pointerId,{x:e.clientX,y:e.clientY,pan:e.button>0||e.shiftKey}),ki.size===1&&(Ju=0),es=ki.size===2?Om():null}),Hn.addEventListener("pointermove",e=>{let t=ki.get(e.pointerId);if(!t)return;let i=e.clientX-t.x,r=e.clientY-t.y;if(t.x=e.clientX,t.y=e.clientY,Ju+=Math.abs(i)+Math.abs(r),ki.size===2){let s=Om();es&&(ke.near(s.d/es.d),ke.slide(s.x-es.x,s.y-es.y)),es=s}else ki.size===1&&(t.pan?ke.slide(i,r):ke.drag(i,r))});let n=e=>{let t=ki.delete(e.pointerId);if(es=null,!t||e.type!=="pointerup"||Ju>6||ki.size)return;let i=performance.now(),r=i-Um<320;r&&ke.mode!=="hand"?ke.home():(ke.mode==="hand"||ke.mode==="body")&&c0(),Um=r?0:i};for(let e of["pointerup","pointercancel"])Hn.addEventListener(e,n);Hn.addEventListener("wheel",e=>{ke.mode==="hand"||ke.mode==="slot"||(e.preventDefault(),ke.near(Math.exp(-e.deltaY*(e.deltaMode?.05:.0014))))},{passive:!1}),Hn.addEventListener("contextmenu",e=>e.preventDefault())}function RM(n){O.look={...O.look,particles:n},n&&Kt().effect.type==="none"?md(["effect"]):(di(),pn(),fi())}function di(){Zc(Zs,()=>{if(Mt(".tm-tl").replaceChildren(He("div",{class:"tm-pill",role:"group","aria-label":"Pixels"},...[8,16].map(t=>fn("",()=>{O.look={...O.look,density:t},di(),fi()},{...ui(O.look.density===t),"data-f":"x"+t},"x"+t))),fn("tm-fx",()=>RM(!O.look.particles),{...ui(O.look.particles),"data-f":"fx",title:"Particles","aria-label":"Particles"},Wn("stars"),He("span",{},"Particles"))),!ke)return;let n=O.view==="free"||O.view==="body",e=O.view==="body"||O.view==="hand";Mt(".tm-tr").replaceChildren(...n?[Xn("rotate","Spin",()=>{Bc=!Bc,di()},ui(Bc))]:[],...O.view!=="slot"?[Xn("expand","Reset view",()=>ke.home())]:[],...Nt?[]:[Xn("moon",e?"Night":"Dark background",()=>{ke.night=O.night=!ke.night,ke.dirty=!0,ji(),di()},{...ui(ke.night),"data-f":"night"})],...ke.moving?[Xn(ke.play?"pause":"play",ke.play?"Pause":"Play",()=>{ke.play=!ke.play,ke.dirty=!0,di()},{"data-f":"play"})]:[]),Mt(".tm-low").replaceChildren(...O.view==="body"&&!o0&&!Nt?[He("a",{class:"tm-fx tm-own",href:"/skins/","data-f":"own"},Wn("shirt"),"Use my skin")]:[],...e?[fn("g-btn g-btn--primary tm-swing",c0,{"data-f":"swing"},Wn(cd[O.kind]||"sword"),"Swing")]:[],He("div",{class:"tm-pill tm-views",role:"group","aria-label":"View"},...Ym.map(([t,i,r])=>fn("",()=>pd(t),{...ui(O.view===t),"data-f":"view"+t},Wn(r),i)))),Zs.classList.toggle("is-held",e),Mt(".tm-low").classList.toggle("is-hand",O.view==="hand"),no.classList.toggle("is-hand",O.view==="hand"&&Nt?.here()),(!Nt||Nt.here())&&(ke.pad=Mt(".tm-views").offsetHeight+16+(ke.pet.on&&O.view==="body"&&innerWidth<860&&Mt(".tm-swing").offsetTop+Mt(".tm-swing").offsetHeight<=Mt(".tm-views").offsetTop+2?Mt(".tm-swing").offsetHeight*.8:0)),ke.dirty=!0})}function Zc(n,e){let t=n.contains(document.activeElement)?document.activeElement.dataset.f:null;e(),t&&n.querySelector(`[data-f="${CSS.escape(t)}"]`)?.focus({preventScroll:!0})}var h0=!1,io=()=>{js(),pn(),di(),fi()};function js(){h0=O.edit,Zc(Mt(".tm-side"),()=>{Mt(".tm-kinds").replaceChildren(...Tr.map(e=>fn("tm-kind",()=>{O.kind!==e.id&&(Ki(),O.kind=e.id,Qa(),io())},{...ui(O.kind===e.id),"data-f":e.id},Wn(cd[e.id]||"cube"),e.name)));let n=Xn("arrow_uturn_up_left","Undo",AM,{class:"g-btn g-btn--icon"});n.disabled=!Za.length,Mt(".tm-head").replaceChildren(n,fn("g-btn g-btn--primary tm-random",n0,{"data-f":"random"},Wn("dice"),"Random"),...O.edit?[Xn("plus","Make a new one",()=>{Qa(),ji(),ns()},{class:"g-btn g-btn--icon"})]:[])})}var rd=(n,e,t)=>{let i=Kt();t||Ki(),O.tools[O.kind]={...i,params:{...i.params,[n]:e}},n===hi(O.kind)&&(Ni[O.kind]=null),fi()},u0=(n,e)=>{let t=O.locks[O.kind]||={},i=Xn(t[n]?"lock":"unlock",`Lock ${e.toLowerCase()}`,()=>{t[n]?delete t[n]:t[n]=1,ji(),to();let r=u0(n,e);i.replaceWith(r),r.focus()},ui(t[n]));return i};function md(n){Ki();let e=Kt(),t=JSON.stringify(n.map(a=>a==="effect"?e.effect:e.params[a])),i;for(let a=0;a<12;a++){let o=Object.fromEntries(Object.entries(e.params).filter(([l])=>!n.includes(l)));if(i=$a(O.kind,Hc(),{params:o,...n.includes(hi(O.kind)||"design")&&!O.locks[O.kind]?.design?{}:{style:Di(O.kind,e)},...n.includes("effect")?{}:{effect:e.effect}}),!(n.includes("gem")&&n.length===1&&i.params.gem==="none")&&JSON.stringify(n.map(l=>l==="effect"?i.effect:i.params[l]))!==t)break}let r=n.includes("runes"),s="shuffle"in e.params;r&&n.length===1&&(i.params.runes=e.params.runes==="none"?"glow":e.params.runes),r&&s&&(i.params.letters="",i.params.shuffle=1+Math.floor(Math.random()*999)),O.tools[O.kind]={seed:e.seed,made:r&&!s?Hc():e.made,style:i.style,params:i.params,effect:i.effect},n.includes(hi(O.kind))&&(Ni[O.kind]=null),js(),di(),pn(),fi()}function CM(n){Ki(),ud(),Ni[O.kind]=null;let e=Zi(O.kind)[n],t=Lc(O.kind,n),i=Xc(),r=hi(O.kind);O.tools[O.kind]={seed:e.name,made:"A1",style:n,params:{...t,...i.params,...r?{[r]:t[r]}:{}},effect:i.effect||{strength:1,time:2,color:null,...e.effect}},js(),pn(),fi()}var bn=(n,e,t,i)=>He("div",{class:"tm-row"},He("div",{class:"tm-name"},He("span",{},n),He("b",{class:"g-num"},e??""),...t.matches(".g-switch")?[t]:[],...i?[Xn("dice",`Shuffle ${n.toLowerCase()}`,()=>md([i])),u0(i,n)]:[]),...t.matches(".g-switch")?[]:[t]),Fm=n=>n.style.setProperty("--at",(n.value-n.min)/(n.max-n.min)),Ka=(n,e,t,i,r,s=o=>Math.round(o*100)+"%",a=(t-e)/50)=>{let o=He("input",{type:"range",class:"g-range",min:e,max:t,step:a,value:i,"aria-label":n,"data-f":n}),l=!1;o.addEventListener("input",()=>{Wc=!0,Fm(o),o.closest(".tm-row").querySelector("b").textContent=s(+o.value),r(+(+o.value).toFixed(3),l),l=!0}),Fm(o);for(let c of["change","pointerup","pointercancel","blur"])o.addEventListener(c,()=>{l=!1,Wc=!1,td&&(td=!1,setTimeout(pn))});return[s(i),o]},PM=(n,e,t,i)=>He("div",{class:"tm-seg",role:"group","aria-label":n},...e.map(([r,s])=>fn("",()=>i(r),{...ui(t===r),"data-f":n+s},s))),d0=(n,e,t,i)=>{let r=s=>i((t+s+e.length)%e.length);return He("div",{class:"tm-steps"},Xn("arrow_left",`Previous ${n.toLowerCase()}`,()=>r(-1)),yu(He,n,e.map(s=>({label:s})),t,i,{cols:e.length>7?2:1}),Xn("arrow_right",`Next ${n.toLowerCase()}`,()=>r(1)))},sd=(n,e,t,i,r,s)=>fn("tm-color",()=>s(e),{title:t,"aria-label":`${n}: ${t}`,"data-f":n+e,...ui(r===e),style:i?`background:${i}`:void 0},...i?[]:[Wn(e==="none"?"cross":"gem")]),Bm=[["#ff5a3c","Red"],["#ffb52e","Orange"],["#5dff7a","Green"],["#3cf0ff","Light blue"],["#5a7bff","Blue"],["#c05aff","Purple"],["#ff4fc4","Pink"],["#ffffff","White"]],zm=(n,e,t)=>{let i=e&&!Bm.some(r=>r[0]===e);return He("div",{class:"tm-colors"},sd(n,null,"Same as the gem",null,e,t),...Bm.map(([r,s])=>sd(n,r,s,r,e,t)),Vp(He,n,e,{class:"tm-color tm-any"+(i?" is-on":""),style:i?`background:${e}`:void 0,inside:i?[]:[Wn("pipette")]},t,n+"any"))},ad=n=>typeof n=="number"?n+"\xB0":n==="none"?"None":qm(String(n));function IM(n){let e=Kt().params[n.id]||"";return bn(n.name,null,He("div",{class:"tm-runes"},...n.list.map(t=>{let i=Cm(t,Kt().params.runeSet),r=document.createElement("template");r.innerHTML=`<svg viewBox="0 0 ${i[0].length} ${i.length}" aria-hidden="true"><path d="${i.flatMap((a,o)=>[...a].map((l,c)=>l==="#"?`M${c} ${o}h1v1h-1z`:"")).join("")}"/></svg>`;let s=e.includes(t);return fn("",()=>{rd(n.id,s?e.replace(t,""):(e+t).slice(-n.most)),pn()},{"aria-label":`Rune ${t.toUpperCase()}`,"data-f":"rune"+t,...ui(s)},r.content.firstChild)})))}function Nc(n){if(n.id==="shuffle"||!i0(n.id))return"";if(n.kind==="letters")return IM(n);let e=Kt().params[n.id],t=i=>{rd(n.id,i),pn()};if(n.kind==="number"){let[i,r]=Ka(n.name,n.min,n.max,e,(s,a)=>rd(n.id,s,a),String,n.step);return bn(n.name,i,r,n.id)}return n.kind==="flag"?bn(n.name,null,He("input",{type:"checkbox",class:"g-switch",checked:!!e,"aria-label":n.name,"data-f":n.id,onchange:()=>t(!e)}),n.id):n.kind==="color"?bn(n.name,null,He("div",{class:"tm-colors"},...n.list.map(i=>sd(n.name,i,qm(i),n.colors[i],e,t))),n.id):bn(n.name,null,n.list.length>6?d0(n.name,n.list.map(ad),n.list.indexOf(e),i=>t(n.list[i])):PM(n.name,n.list.map(i=>[i,ad(i)]),e,t),n.id)}var od=(n,e)=>{O.look={...O.look,[n]:e},fi()},Ku=(n,e)=>{let[t,i]=Ka(n,0,2,O.look[e],r=>od(e,r));return bn(n,t,i)},Uc=(n,e)=>fn("g-btn tm-mix",()=>{let t=O.locks[O.kind]||{},i=e.map(r=>r.id).filter(r=>!t[r]&&!(t.design&&r===hi(O.kind))&&!(t.runes&&(r==="letters"||r==="shuffle")));i.length&&md(i)},{"data-f":"mix"},Wn("dice"),"Shuffle "+n),ju=n=>/gem|rune|letter|cut|count|shuffle/i.test(n.id),Oc=["handle","shaft","end","grip","wrap","grip2","low","worn","pommel","neck","fabric","sway"],Gm=n=>n.kind==="color"||n.id==="finish",Fc=n=>Ji(O.kind).controls.filter(n),Qu=Tr.map(n=>n.id),Vm=Math.max(...Tr.map(n=>Object.keys(Zi(n.id)).length)),Hm={Design(){let n=Object.entries(Zi(O.kind)),e=Di(O.kind,Kt()),t=Qu.indexOf(O.kind)/(Qu.length-1)*100;return[He("div",{class:"tm-designs"},...n.map(([i,r],s)=>fn("tm-design",()=>CM(i),{...ui(i===e),"data-f":"d"+i},He("i",{style:`background-image:url(${ld}designs.webp);background-size:${Vm*100}% ${Qu.length*100}%;background-position:${s/(Vm-1)*100}% ${t}%`}),He("span",{},r.name)))),bn("Keep this design",null,He("input",{type:"checkbox",class:"g-switch",checked:!!O.locks[O.kind]?.design,"aria-label":"Keep this design","data-f":"keep",onchange:i=>{let r=O.locks[O.kind]||={};i.target.checked?r.design=1:delete r.design,ji(),to()}})),bn("Seed",null,He("input",{class:"g-input","aria-label":"Seed","data-f":"seed",value:Kt().seed,maxlength:24,autocomplete:"off",spellcheck:"false",onchange:i=>{let r=i.target.value.trim()||Hc();Ki(),ud(),Ni[O.kind]=null,O.tools[O.kind]=$a(O.kind,r,Xc()),js(),pn(),fi()}}))]},Shape(){let n=Fc(e=>!Gm(e)&&!ju(e)&&!Oc.includes(e.id));return[Uc("shape",n),...n.map(Nc)]},Handle(){let n=Fc(e=>Oc.includes(e.id)).sort((e,t)=>Oc.indexOf(e.id)-Oc.indexOf(t.id));return[Uc("handle",n),...n.map(Nc)]},Gem(){let n=Fc(ju),e=O.look,t=Ka("Pulse speed",1,12,14-e.pace,i=>od("pace",14-i),String,1);return[Uc(n.some(i=>i.id==="runes")?"gem and runes":"gem",n),...n.map(Nc),Ku("Glow","glow"),bn("Glow color",null,zm("Glow color",e.tint,i=>{od("tint",i),pn()})),Ku("Glow pulse","breathe"),bn("Pulse speed",t[0],t[1])]},Colors(){let n=Fc(e=>Gm(e)&&!ju(e));return[Uc("colors",n),...n.map(Nc),Ku("Shading","shade")]},Effects(){let n=Kt().effect,e=(a,o)=>{let l=Kt();o||Ki(),O.tools[O.kind]={...l,effect:{...l.effect,...a}},fi()},t=["none",...jr[O.kind],...Os.filter(a=>!jr[O.kind].includes(a))],i=!O.look.particles||n.type==="none",r=Ka("Strength",.4,2,n.strength,(a,o)=>e({strength:a},o)),s=Ka("Speed",1,5,6-n.time,(a,o)=>e({time:6-a},o),String,1);return[bn("Effect",null,d0("Effect",t.map(ad),i?0:t.indexOf(n.type),a=>{a&&(O.look={...O.look,particles:!0}),e({type:t[a]}),di(),pn()}),"effect"),...i?[]:[bn("Strength",r[0],r[1]),bn("Speed",s[0],s[1]),bn("Color",null,zm("Color",n.color,a=>{e({color:a}),pn()}))]]}},ja=()=>Nt||!matchMedia("(max-width:860px)").matches,{pages:LM,deal:DM,turned:kM}=Hp({el:He,round:Xn,root:Ks,tab:()=>O.tab,on:ja,calm:$c});function pn(){Zc(Mt(".tm-side"),()=>{Mt(".tm-tabs").replaceChildren(...Object.keys(Hm).map(t=>fn("",()=>{if(O.tab=t,delete LM[t],pn(),ja())return;let i=Mt(".tm-body").getBoundingClientRect().top-Mt(".tm-tabs").getBoundingClientRect().bottom;i<0&&scrollBy(0,i)},{role:"tab","aria-selected":String(O.tab===t),"data-f":"tab"+t},t)));let n=Mt(".tm-body"),e=Hm[O.tab]().filter(Boolean);Ks.classList.toggle("is-paged",!!ja()),n.replaceChildren(...e),Mt(".tm-dots").replaceChildren(),ja()&&DM(n,e)})}var NM={diamond:"#35c9c0",netherite:"#4b4247",iron:"#b9bdc2",golden:"#f0b92c",stone:"#85878a",wooden:"#9a6a3c"},UM=n=>{let e=Wn(cd[n.split("_")[1]]||"sword");return e.style.color=NM[n.split("_")[0]],e};function ns(){eo();let n=Zm(),e=ts(),t=n!==O.at&&e[n],i=O.at&&n===O.at&&zc(e[O.at])===zc(Js()),r=i?["checkmark","In my pack",()=>Ar.open()]:O.at?["checkmark","Save changes",kc]:t?["arrows_clockwise",`Swap with ${t.name||"it"}`,kc]:["backpack","Add to my pack",kc],s=Nt?[Xn("arrow_left","Back",()=>Nt.back(),{class:"g-btn g-btn--icon g-btn--lg"}),fn("g-btn g-btn--primary g-btn--lg",()=>{i||kc(),Nt.next()},{"data-f":"go"},"Next")]:[fn("g-btn g-btn--ink g-btn--lg",r[2],{"data-f":"go"},Wn(r[0]),He("span",{},r[1]))];Zc(Mt(".tm-side"),()=>Mt(".tm-foot").replaceChildren(He("div",{class:"tm-slot"},He("span",{"aria-hidden":"true"},"Replaces"),yu(He,"Replaces",Ys().map(([a,o])=>{let l=e[a]&&a!==O.at?e[a]:null;return{label:o,note:l?.name,pic:()=>UM(a)}}),Ys().findIndex(a=>a[0]===n),a=>{O.slot=Ys()[a][0],ns()},{cols:2,key:"slot"})),He("div",{class:"tm-go"},...s))),O.edit!==h0&&js()}function f0(){let n=location.hash.slice(1);return!n||Nt?!1:(history.replaceState(null,"",location.pathname+location.search),Jm(n)?!0:Ji(n)?(O.kind!==n&&(Ki(),O.kind=n,Qa()),io(),!0):!1)}wM.replaceChildren(Ks);var Wm=0,p0=new ResizeObserver(()=>{let n=(ja()?Mt(".tm-body"):Mt(".tm-side")).offsetHeight*1e4+Mt(".tm-side").offsetWidth;n!==Wm&&(Wm=n,Wc||pn())});p0.observe(Mt(".tm-side"));p0.observe(Mt(".tm-body"));ke&&(new ResizeObserver(Nm).observe(no),Nm(),requestAnimationFrame(l0));var OM=new URLSearchParams(location.search).get("skin")==="1";(OM||Nt)&&(O.view="body");eo();f0()||io();if(ke){new IntersectionObserver(e=>{a0=e[e.length-1].isIntersecting,ke.dirty=!0}).observe(no),pd(O.view,!0);let n=()=>{O.view==="body"&&fd()};addEventListener("storage",n),addEventListener("pageshow",e=>{e.persisted&&n()})}addEventListener("hashchange",()=>{f0()&&Ar.close()});Ar.change=()=>{eo(),ns()};Km();window.PackShackMaker={S:O,get V(){return ke},get idle(){return!$s&&!Vc.length&&(!Xt||Xt===Pn)&&!Pn?.go},get shown(){return nd},get slow(){return qc},item:Js,random:n0,dress:()=>ke&&fd(),view:(n=O.view)=>ke&&pd(n,!0),again:()=>{Qa(),ji(),ns()},open:n=>Jm(n)};})();
