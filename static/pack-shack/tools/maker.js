/* Written by src/minecraft/tool-maker/build.mjs: do not edit by hand. Holds three.js (MIT, threejs.org). */
(()=>{var Gd=0,gh=1,Vd=2;var ua=1,Hd=2,Ms=3,vi=0,on=1,Dn=2,kr=0,vs=1,xh=2,bh=3,_h=4,Wd=5;var Nr=100,Xd=101,qd=102,Yd=103,$d=104,Zd=200,Jd=201,Kd=202,jd=203,Mh=204,vh=205,Qd=206,ef=207,tf=208,nf=209,rf=210,sf=211,af=212,of=213,lf=214,yo=0,Eo=1,To=2,us=3,Ao=4,Ro=5,Co=6,Po=7,Sh=0,cf=1,hf=2,kn=0,wh=1,yh=2,Eh=3,Th=4,Ah=5,Rh=6,Ch=7;var Ph=300,zi=301,ar=302,da=303,fa=304,Io=1e3,fi=1001,Lo=1002,bt=1003,nl=1004;var Ih=1005;var an=1006,uf=1007;var Ur=1008;var ln=1009,Lh=1010,Dh=1011,Ss=1012,il=1013,Zn=1014,Nn=1015,Jn=1016,rl=1017,sl=1018,Or=1020,kh=35902,Nh=35899,Uh=1021,Oh=1022,Mn=1023,gi=1026,Si=1027,Fh=1028,al=1029,or=1030,ol=1031;var ll=1033,pa=33776,ma=33777,ga=33778,xa=33779,cl=35840,hl=35841,ul=35842,dl=35843,fl=36196,pl=37492,ml=37496,gl=37488,xl=37489,ba=37490,bl=37491,_l=37808,Ml=37809,vl=37810,Sl=37811,wl=37812,yl=37813,El=37814,Tl=37815,Al=37816,Rl=37817,Cl=37818,Pl=37819,Il=37820,Ll=37821,Dl=36492,kl=36494,Nl=36495,Ul=36283,Ol=36284,_a=36285,Fl=36286;var Ks=2300,Do=2301,So=2302,hh=2303,uh=2400,dh=2401,fh=2402;var df=3200;var Bh=0,ff=1,Gi="",xn="srgb",Ir="srgb-linear",js="linear",ht="srgb";var wo=7680;var pf=519,mf=512,gf=513,xf=514,zh=515,bf=516,_f=517,Gh=518,Vh=519,Mf=35044;var Fr="300 es",In=2e3,Qs=2001;function s0(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var a0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(a0.Float16Array=Float16Array);function o0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ea(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function vf(){let n=ea("canvas");return n.style.display="block",n}var xd={},ds=null;function Hh(...n){let e="THREE."+n.shift();ds?ds("log",e,...n):console.log(e,...n)}function Sf(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Oe(...n){n=Sf(n);let e="THREE."+n.shift();if(ds)ds("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ne(...n){n=Sf(n);let e="THREE."+n.shift();if(ds)ds("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function pi(...n){let e=n.join(" ");e in xd||(xd[e]=!0,Oe(...n))}function wf(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var yf={[yo]:yo,[To]:Co,[Ao]:Ao,[us]:Ro,[Eo]:Eo,[Co]:To,[Po]:Po,[Ro]:us},xi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},Kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Gc=Math.PI/180,ko=180/Math.PI;function Ma(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Kt[n&255]+Kt[n>>8&255]+Kt[n>>16&255]+Kt[n>>24&255]+"-"+Kt[e&255]+Kt[e>>8&255]+"-"+Kt[e>>16&15|64]+Kt[e>>24&255]+"-"+Kt[t&63|128]+Kt[t>>8&255]+"-"+Kt[t>>16&255]+Kt[t>>24&255]+Kt[i&255]+Kt[i>>8&255]+Kt[i>>16&255]+Kt[i>>24&255]).toLowerCase()}function et(n,e,t){return Math.max(e,Math.min(t,n))}function l0(n,e){return(n%e+e)%e}function Vc(n,e,t){return(1-t)*n+t*e}function Bl(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Wh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function c0(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Wh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function h0(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Wh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var nt=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bi=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],u=i[r+2],h=i[r+3],d=s[a+0],f=s[a+1],p=s[a+2],x=s[a+3];if(h!==x||l!==d||c!==f||u!==p){let m=l*d+c*f+u*p+h*x;m<0&&(d=-d,f=-f,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let _=Math.acos(m),M=Math.sin(_);g=Math.sin(g*_)/M,o=Math.sin(o*_)/M,l=l*g+d*o,c=c*g+f*o,u=u*g+p*o,h=h*g+x*o}else{l=l*g+d*o,c=c*g+f*o,u=u*g+p*o,h=h*g+x*o;let _=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=_,c*=_,u*=_,h*=_}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,a){let o=i[r],l=i[r+1],c=i[r+2],u=i[r+3],h=s[a],d=s[a+1],f=s[a+2],p=s[a+3];return e[t]=o*p+u*h+l*f-c*d,e[t+1]=l*p+u*d+c*h-o*f,e[t+2]=c*p+u*f+o*d-l*h,e[t+3]=u*p-o*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(r/2),h=o(s/2),d=l(i/2),f=l(r/2),p=l(s/2);switch(a){case"XYZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"YXZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"ZXY":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"ZYX":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"YZX":this._x=d*u*h+c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h-d*f*p;break;case"XZY":this._x=d*u*h-c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h+d*f*p;break;default:Oe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=i+o+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(a-r)*f}else if(i>o&&i>h){let f=2*Math.sqrt(1+i-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+c)/f}else if(o>h){let f=2*Math.sqrt(1+o-i-h);this._w=(s-c)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-i-o);this._w=(a-r)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-i*c,this._z=s*u+a*c+i*l-r*o,this._w=a*u-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),u=2*(o*t-s*r),h=2*(s*i-a*t);return this.x=t+l*c+a*h-o*u,this.y=i+l*u+o*c-s*h,this.z=r+l*h+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Hc.copy(this).projectOnVector(e),this.sub(Hc)}reflect(e){return this.sub(Hc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Hc=new V,bd=new bi,ze=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],f=i[5],p=i[8],x=r[0],m=r[3],g=r[6],_=r[1],M=r[4],S=r[7],w=r[2],v=r[5],b=r[8];return s[0]=a*x+o*_+l*w,s[3]=a*m+o*M+l*v,s[6]=a*g+o*S+l*b,s[1]=c*x+u*_+h*w,s[4]=c*m+u*M+h*v,s[7]=c*g+u*S+h*b,s[2]=d*x+f*_+p*w,s[5]=d*m+f*M+p*v,s[8]=d*g+f*S+p*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*s*u+i*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,d=o*l-u*s,f=c*s-a*l,p=t*h+i*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=h*x,e[1]=(r*c-u*i)*x,e[2]=(o*i-r*a)*x,e[3]=d*x,e[4]=(u*t-r*l)*x,e[5]=(r*s-o*t)*x,e[6]=f*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return pi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Wc.makeScale(e,t)),this}rotate(e){return pi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Wc.makeRotation(-e)),this}translate(e,t){return pi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Wc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Wc=new ze,_d=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Md=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function u0(){let n={enabled:!0,workingColorSpace:Ir,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ht&&(r.r=Fi(r.r),r.g=Fi(r.g),r.b=Fi(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ht&&(r.r=hs(r.r),r.g=hs(r.g),r.b=hs(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Gi?js:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ir]:{primaries:e,whitePoint:i,transfer:js,toXYZ:_d,fromXYZ:Md,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:xn},outputColorSpaceConfig:{drawingBufferColorSpace:xn}},[xn]:{primaries:e,whitePoint:i,transfer:ht,toXYZ:_d,fromXYZ:Md,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:xn}}}),n}var Ze=u0();function Fi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function hs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Kr,No=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Kr===void 0&&(Kr=ea("canvas")),Kr.width=e.width,Kr.height=e.height;let r=Kr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Kr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ea("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Fi(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Fi(t[i]/255)*255):t[i]=Fi(t[i]);return{data:t,width:e.width,height:e.height}}else return Oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},d0=0,fs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:d0++}),this.uuid=Ma(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Xc(r[a].image)):s.push(Xc(r[a]))}else s=Xc(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function Xc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?No.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Oe("Texture: Unable to serialize Texture."),{})}var f0=0,qc=new V,cn=class n extends xi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=fi,r=fi,s=an,a=Ur,o=Mn,l=ln,c=n.DEFAULT_ANISOTROPY,u=Gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:f0++}),this.uuid=Ma(),this.name="",this.source=new fs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(qc).x}get height(){return this.source.getSize(qc).y}get depth(){return this.source.getSize(qc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Oe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Oe(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ph)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Io:e.x=e.x-Math.floor(e.x);break;case fi:e.x=e.x<0?0:1;break;case Lo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Io:e.y=e.y-Math.floor(e.y);break;case fi:e.y=e.y<0?0:1;break;case Lo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=Ph;cn.DEFAULT_ANISOTROPY=1;var _t=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=et(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,S=(f+1)/2,w=(g+1)/2,v=(u+d)/4,b=(h+x)/4,y=(p+m)/4;return M>S&&M>w?M<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(M),r=v/i,s=b/i):S>w?S<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),i=v/r,s=y/r):w<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),i=b/s,r=y/s),this.set(i,r,s,t),this}let _=Math.sqrt((m-p)*(m-p)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(h-x)/_,this.z=(d-u)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Uo=class extends xi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new cn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:an,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++){let o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new fs(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},bn=class extends Uo{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},tr=class extends cn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=bt,this.minFilter=bt,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Oo=class extends cn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=bt,this.minFilter=bt,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var mt=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,r,s,a,o,l,c,u,h,d,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,u,h,d,f,p,x,m)}set(e,t,i,r,s,a,o,l,c,u,h,d,f,p,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=r,g[1]=s,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=d,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/jr.setFromMatrixColumn(e,0).length(),s=1/jr.setFromMatrixColumn(e,1).length(),a=1/jr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let d=a*u,f=a*h,p=o*u,x=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+p*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,p=c*u,x=c*h;t[0]=d+x*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=f*o-p,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,p=c*u,x=c*h;t[0]=d-x*o,t[4]=-a*h,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*u,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*u,f=a*h,p=o*u,x=o*h;t[0]=l*u,t[4]=p*c-f,t[8]=d*c+x,t[1]=l*h,t[5]=x*c+d,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,p=o*l,x=o*c;t[0]=l*u,t[4]=x-d*h,t[8]=p*h+f,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*h+p,t[10]=d-x*h}else if(e.order==="XZY"){let d=a*l,f=a*c,p=o*l,x=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+x,t[5]=a*u,t[9]=f*h-p,t[2]=p*h-f,t[6]=o*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(p0,e,m0)}lookAt(e,t,i){let r=this.elements;return mn.subVectors(e,t),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),Ki.crossVectors(i,mn),Ki.lengthSq()===0&&(Math.abs(i.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),Ki.crossVectors(i,mn)),Ki.normalize(),Ja.crossVectors(mn,Ki),r[0]=Ki.x,r[4]=Ja.x,r[8]=mn.x,r[1]=Ki.y,r[5]=Ja.y,r[9]=mn.y,r[2]=Ki.z,r[6]=Ja.z,r[10]=mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],f=i[13],p=i[2],x=i[6],m=i[10],g=i[14],_=i[3],M=i[7],S=i[11],w=i[15],v=r[0],b=r[4],y=r[8],C=r[12],A=r[1],I=r[5],U=r[9],D=r[13],B=r[2],Y=r[6],j=r[10],F=r[14],Z=r[3],q=r[7],te=r[11],fe=r[15];return s[0]=a*v+o*A+l*B+c*Z,s[4]=a*b+o*I+l*Y+c*q,s[8]=a*y+o*U+l*j+c*te,s[12]=a*C+o*D+l*F+c*fe,s[1]=u*v+h*A+d*B+f*Z,s[5]=u*b+h*I+d*Y+f*q,s[9]=u*y+h*U+d*j+f*te,s[13]=u*C+h*D+d*F+f*fe,s[2]=p*v+x*A+m*B+g*Z,s[6]=p*b+x*I+m*Y+g*q,s[10]=p*y+x*U+m*j+g*te,s[14]=p*C+x*D+m*F+g*fe,s[3]=_*v+M*A+S*B+w*Z,s[7]=_*b+M*I+S*Y+w*q,s[11]=_*y+M*U+S*j+w*te,s[15]=_*C+M*D+S*F+w*fe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],p=e[3],x=e[7],m=e[11],g=e[15],_=l*f-c*d,M=o*f-c*h,S=o*d-l*h,w=a*f-c*u,v=a*d-l*u,b=a*h-o*u;return t*(x*_-m*M+g*S)-i*(p*_-m*w+g*v)+r*(p*M-x*w+g*b)-s*(p*S-x*v+m*b)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-i*(s*u-o*l)+r*(s*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],p=e[12],x=e[13],m=e[14],g=e[15],_=t*o-i*a,M=t*l-r*a,S=t*c-s*a,w=i*l-r*o,v=i*c-s*o,b=r*c-s*l,y=u*x-h*p,C=u*m-d*p,A=u*g-f*p,I=h*m-d*x,U=h*g-f*x,D=d*g-f*m,B=_*D-M*U+S*I+w*A-v*C+b*y;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/B;return e[0]=(o*D-l*U+c*I)*Y,e[1]=(r*U-i*D-s*I)*Y,e[2]=(x*b-m*v+g*w)*Y,e[3]=(d*v-h*b-f*w)*Y,e[4]=(l*A-a*D-c*C)*Y,e[5]=(t*D-r*A+s*C)*Y,e[6]=(m*S-p*b-g*M)*Y,e[7]=(u*b-d*S+f*M)*Y,e[8]=(a*U-o*A+c*y)*Y,e[9]=(i*A-t*U-s*y)*Y,e[10]=(p*v-x*S+g*_)*Y,e[11]=(h*S-u*v-f*_)*Y,e[12]=(o*C-a*I-l*y)*Y,e[13]=(t*I-i*C+r*y)*Y,e[14]=(x*M-p*w-m*_)*Y,e[15]=(u*w-h*M+d*_)*Y,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+i,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,h=o+o,d=s*c,f=s*u,p=s*h,x=a*u,m=a*h,g=o*h,_=l*c,M=l*u,S=l*h,w=i.x,v=i.y,b=i.z;return r[0]=(1-(x+g))*w,r[1]=(f+S)*w,r[2]=(p-M)*w,r[3]=0,r[4]=(f-S)*v,r[5]=(1-(d+g))*v,r[6]=(m+_)*v,r[7]=0,r[8]=(p+M)*b,r[9]=(m-_)*b,r[10]=(1-(d+x))*b,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let a=jr.set(r[0],r[1],r[2]).length(),o=jr.set(r[4],r[5],r[6]).length(),l=jr.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Hn.copy(this);let c=1/a,u=1/o,h=1/l;return Hn.elements[0]*=c,Hn.elements[1]*=c,Hn.elements[2]*=c,Hn.elements[4]*=u,Hn.elements[5]*=u,Hn.elements[6]*=u,Hn.elements[8]*=h,Hn.elements[9]*=h,Hn.elements[10]*=h,t.setFromRotationMatrix(Hn),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,r,s,a,o=In,l=!1){let c=this.elements,u=2*s/(t-e),h=2*s/(i-r),d=(t+e)/(t-e),f=(i+r)/(i-r),p,x;if(l)p=s/(a-s),x=a*s/(a-s);else if(o===In)p=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===Qs)p=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=In,l=!1){let c=this.elements,u=2/(t-e),h=2/(i-r),d=-(t+e)/(t-e),f=-(i+r)/(i-r),p,x;if(l)p=1/(a-s),x=a/(a-s);else if(o===In)p=-2/(a-s),x=-(a+s)/(a-s);else if(o===Qs)p=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},jr=new V,Hn=new mt,p0=new V(0,0,0),m0=new V(1,1,1),Ki=new V,Ja=new V,mn=new V,vd=new mt,Sd=new bi,nr=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],h=r[2],d=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(et(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return vd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sd.setFromEuler(this),this.setFromQuaternion(Sd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};nr.DEFAULT_ORDER="XYZ";var ta=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},g0=0,wd=new V,Qr=new bi,Di=new mt,Ka=new V,Ys=new V,x0=new V,b0=new bi,yd=new V(1,0,0),Ed=new V(0,1,0),Td=new V(0,0,1),Ad={type:"added"},_0={type:"removed"},es={type:"childadded",child:null},Yc={type:"childremoved",child:null},$c=!0,Zc=!0,_i=class n extends xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=Ma(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new V,t=new nr,i=new bi,r=new V(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new mt},normalMatrix:{value:new ze}}),this.matrix=new mt,this.matrixWorld=new mt,this.matrixAutoUpdate=$c,this.matrixWorldAutoUpdate=Zc,this.matrixWorldNeedsUpdate=!1,this.layers=new ta,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Qr.setFromAxisAngle(e,t),this.quaternion.multiply(Qr),this}rotateOnWorldAxis(e,t){return Qr.setFromAxisAngle(e,t),this.quaternion.premultiply(Qr),this}rotateX(e){return this.rotateOnAxis(yd,e)}rotateY(e){return this.rotateOnAxis(Ed,e)}rotateZ(e){return this.rotateOnAxis(Td,e)}translateOnAxis(e,t){return wd.copy(e).applyQuaternion(this.quaternion),this.position.add(wd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(yd,e)}translateY(e){return this.translateOnAxis(Ed,e)}translateZ(e){return this.translateOnAxis(Td,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ka.copy(e):Ka.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Di.lookAt(Ys,Ka,this.up):Di.lookAt(Ka,Ys,this.up),this.quaternion.setFromRotationMatrix(Di),r&&(Di.extractRotation(r.matrixWorld),Qr.setFromRotationMatrix(Di),this.quaternion.premultiply(Qr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ne("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ad),es.child=e,this.dispatchEvent(es),es.child=null):Ne("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(_0),Yc.child=e,this.dispatchEvent(Yc),Yc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Di.multiply(e.parent.matrixWorld)),e.applyMatrix4(Di),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ad),es.child=e,this.dispatchEvent(es),es.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,e,x0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,b0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=r,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$c}static set DEFAULT_MATRIX_AUTO_UPDATE(e){pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$c=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Zc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Zc=e}};_i.DEFAULT_UP=new V(0,1,0);var $n=class extends _i{constructor(){super(),this.isGroup=!0,this.type="Group"}},M0={type:"move"},ps=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $n,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $n,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $n,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(M0)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new $n;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Ef={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wn={h:0,s:0,l:0},Tr={h:0,s:0,l:0};function Jc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var st=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ze.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Ze.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ze.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Ze.workingColorSpace){if(e=l0(e,1),t=et(t,0,1),i=et(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Jc(a,s,e+1/3),this.g=Jc(a,s,e),this.b=Jc(a,s,e-1/3)}return Ze.colorSpaceToWorking(this,r),this}setStyle(e,t=xn){function i(s){s!==void 0&&parseFloat(s)<1&&Oe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Oe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Oe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xn){let i=Ef[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Oe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fi(e.r),this.g=Fi(e.g),this.b=Fi(e.b),this}copyLinearToSRGB(e){return this.r=hs(e.r),this.g=hs(e.g),this.b=hs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xn){return Ze.workingToColorSpace(jt.copy(this),e),Math.round(et(jt.r*255,0,255))*65536+Math.round(et(jt.g*255,0,255))*256+Math.round(et(jt.b*255,0,255))}getHexString(e=xn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ze.workingColorSpace){Ze.workingToColorSpace(jt.copy(this),t);let i=jt.r,r=jt.g,s=jt.b,a=Math.max(i,r,s),o=Math.min(i,r,s),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Ze.workingColorSpace){return Ze.workingToColorSpace(jt.copy(this),t),e.r=jt.r,e.g=jt.g,e.b=jt.b,e}getStyle(e=xn){Ze.workingToColorSpace(jt.copy(this),e);let t=jt.r,i=jt.g,r=jt.b;return e!==xn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Wn),this.setHSL(Wn.h+e,Wn.s+t,Wn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Wn),e.getHSL(Tr),Wn.s===0&&(Wn.h=Tr.h),Tr.s===0&&(Tr.h=Wn.h);let i=Vc(Wn.h,Tr.h,t),r=Vc(Wn.s,Tr.s,t),s=Vc(Wn.l,Tr.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jt=new st;st.NAMES=Ef;var ms=class extends _i{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new nr,this.environmentIntensity=1,this.environmentRotation=new nr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Xn=new V,ki=new V,Kc=new V,Ni=new V,ts=new V,ns=new V,Rd=new V,jc=new V,Qc=new V,eh=new V,th=new _t,nh=new _t,ih=new _t,na=class n{constructor(e=new V,t=new V,i=new V){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Xn.subVectors(e,t),r.cross(Xn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Xn.subVectors(r,t),ki.subVectors(i,t),Kc.subVectors(e,t);let a=Xn.dot(Xn),o=Xn.dot(ki),l=Xn.dot(Kc),c=ki.dot(ki),u=ki.dot(Kc),h=a*c-o*o;if(h===0)return s.set(0,0,0),null;let d=1/h,f=(c*l-o*u)*d,p=(a*u-o*l)*d;return s.set(1-f-p,p,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,Ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ni.x),l.addScaledVector(a,Ni.y),l.addScaledVector(o,Ni.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return th.setScalar(0),nh.setScalar(0),ih.setScalar(0),th.fromBufferAttribute(e,t),nh.fromBufferAttribute(e,i),ih.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(th,s.x),a.addScaledVector(nh,s.y),a.addScaledVector(ih,s.z),a}static isFrontFacing(e,t,i,r){return Xn.subVectors(i,t),ki.subVectors(e,t),Xn.cross(ki).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Xn.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),Xn.cross(ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,a,o;ts.subVectors(r,i),ns.subVectors(s,i),jc.subVectors(e,i);let l=ts.dot(jc),c=ns.dot(jc);if(l<=0&&c<=0)return t.copy(i);Qc.subVectors(e,r);let u=ts.dot(Qc),h=ns.dot(Qc);if(u>=0&&h<=u)return t.copy(r);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(i).addScaledVector(ts,a);eh.subVectors(e,s);let f=ts.dot(eh),p=ns.dot(eh);if(p>=0&&f<=p)return t.copy(s);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(i).addScaledVector(ns,o);let m=u*p-f*h;if(m<=0&&h-u>=0&&f-p>=0)return Rd.subVectors(s,r),o=(h-u)/(h-u+(f-p)),t.copy(r).addScaledVector(Rd,o);let g=1/(m+x+d);return a=x*g,o=d*g,t.copy(i).addScaledVector(ts,a).addScaledVector(ns,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Mi=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,qn):qn.fromBufferAttribute(s,a),qn.applyMatrix4(e.matrixWorld),this.expandByPoint(qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ja.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ja.copy(i.boundingBox)),ja.applyMatrix4(e.matrixWorld),this.union(ja)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,qn),qn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter($s),Qa.subVectors(this.max,$s),is.subVectors(e.a,$s),rs.subVectors(e.b,$s),ss.subVectors(e.c,$s),!rh(v0,is,rs,ss,Qa)))return!1;ji.subVectors(rs,is),Qi.subVectors(ss,rs),Ar.subVectors(is,ss);let t=[0,-ji.z,ji.y,0,-Qi.z,Qi.y,0,-Ar.z,Ar.y,ji.z,0,-ji.x,Qi.z,0,-Qi.x,Ar.z,0,-Ar.x,-ji.y,ji.x,0,-Qi.y,Qi.x,0,-Ar.y,Ar.x,0];return rh(t,is,rs,ss,Qa)?(eo.crossVectors(ji,Qi),t=[eo.x,eo.y,eo.z],rh(t,is,rs,ss,Qa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ui=[new V,new V,new V,new V,new V,new V,new V,new V],qn=new V,ja=new Mi,is=new V,rs=new V,ss=new V,ji=new V,Qi=new V,Ar=new V,$s=new V,Qa=new V,eo=new V,Rr=new V,v0=[1,0,0,0,1,0,0,0,1];function rh(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Rr.fromArray(n,s);let o=r.x*Math.abs(Rr.x)+r.y*Math.abs(Rr.y)+r.z*Math.abs(Rr.z),l=e.dot(Rr),c=t.dot(Rr),u=i.dot(Rr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var It=new V,to=new nt,S0=0,mi=class extends xi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:S0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Mf,this.updateRanges=[],this.gpuType=Nn,this.version=0,this._normalizationScale=e!==void 0?Wh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)to.fromBufferAttribute(this,t),to.applyMatrix3(e),this.setXY(t,to.x,to.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.applyMatrix3(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.applyMatrix4(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.applyNormalMatrix(e),this.setXYZ(t,It.x,It.y,It.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.transformDirection(e),this.setXYZ(t,It.x,It.y,It.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):c0(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):h0(e,this.array)}};var ia=class extends mi{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ra=class extends mi{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Bt=class extends mi{constructor(e,t,i){super(new Float32Array(e),t,i)}},w0=new Mi,Zs=new V,sh=new V,gs=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):w0.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Zs.subVectors(e,this.center);let t=Zs.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Zs,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(sh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Zs.copy(e.center).add(sh)),this.expandByPoint(Zs.copy(e.center).sub(sh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},y0=0,Pn=new mt,ah=new _i,as=new V,gn=new Mi,Js=new Mi,ui=new V,no=new V,io=new V,Ln=class n extends xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:y0++}),this.uuid=Ma(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(s0(e)?ra:ia)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new ze().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Pn.makeRotationFromQuaternion(e),this.applyMatrix4(Pn),this}rotateX(e){return Pn.makeRotationX(e),this.applyMatrix4(Pn),this}rotateY(e){return Pn.makeRotationY(e),this.applyMatrix4(Pn),this}rotateZ(e){return Pn.makeRotationZ(e),this.applyMatrix4(Pn),this}translate(e,t,i){return Pn.makeTranslation(e,t,i),this.applyMatrix4(Pn),this}scale(e,t,i){return Pn.makeScale(e,t,i),this.applyMatrix4(Pn),this}lookAt(e){return ah.lookAt(e),ah.updateMatrix(),this.applyMatrix4(ah.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(as).negate(),this.translate(as.x,as.y,as.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Bt(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];gn.setFromBufferAttribute(s),this.morphTargetsRelative?(no.addVectors(this.boundingBox.min,gn.min),io.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(no),this.boundingBox.expandByPoint(io)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let i=this.boundingSphere.center;if(gn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Js.setFromBufferAttribute(o),this.morphTargetsRelative?(no.addVectors(gn.min,Js.min),io.addVectors(gn.max,Js.max),gn.expandByPoint(no),gn.expandByPoint(io)):(gn.expandByPoint(Js.min),gn.expandByPoint(Js.max))}gn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)ui.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(ui));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)ui.fromBufferAttribute(o,c),l&&(as.fromBufferAttribute(e,c),ui.add(as)),r=Math.max(r,i.distanceToSquared(ui))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new mi(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)o[C]=new V,l[C]=new V;let u=new V,h=new V,d=new V,f=new nt,p=new nt,x=new nt,m=new V,g=new V;function _(C,A,I){c[C]=c[A]=c[I]=1,u.fromBufferAttribute(i,C),h.fromBufferAttribute(i,A),d.fromBufferAttribute(i,I),f.fromBufferAttribute(s,C),p.fromBufferAttribute(s,A),x.fromBufferAttribute(s,I),h.sub(u),d.sub(u),p.sub(f),x.sub(f);let U=1/(p.x*x.y-x.x*p.y);isFinite(U)&&(m.copy(h).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(U),g.copy(d).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(U),o[C].add(m),o[A].add(m),o[I].add(m),l[C].add(g),l[A].add(g),l[I].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let C=0,A=M.length;C<A;++C){let I=M[C],U=I.start,D=I.count;for(let B=U,Y=Math.min(e.count,U+D);B<Y;B+=3)_(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let S=new V,w=new V,v=new V,b=new V;function y(C){v.fromBufferAttribute(r,C),b.copy(v);let A=o[C];S.copy(A),S.sub(v.multiplyScalar(v.dot(A))).normalize(),S.lengthSq()===0&&(Math.abs(b.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(b,S).normalize()),w.crossVectors(b,A);let U=w.dot(l[C])<0?-1:1;a.setXYZW(C,S.x,S.y,S.z,U)}for(let C=0,A=i.count;C<A;++C)c[C]&&y(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new mi(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let r=new V,s=new V,a=new V,o=new V,l=new V,c=new V,u=new V,h=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,p),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)ui.fromBufferAttribute(e,t),ui.normalize(),e.setXYZ(t,ui.x,ui.y,ui.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u),f=0,p=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*u;for(let g=0;g<u;g++)d[p++]=c[f++]}return new mi(d,u,h)}if(this.index===null)return Oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,i);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],h=s[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var oh=new V,E0=new V,T0=new ze,Yn=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=oh.subVectors(i,t).cross(E0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(oh),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||T0.getNormalMatrix(e),r=this.coplanarPoint(oh).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},A0=0,Lr=class extends xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:A0++}),this.uuid=Ma(),this.name="",this.type="Material",this.blending=vs,this.side=vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mh,this.blendDst=vh,this.blendEquation=Nr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new st(0,0,0),this.blendAlpha=0,this.depthFunc=us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wo,this.stencilZFail=wo,this.stencilZPass=wo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Oe(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Oe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new st().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Yn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new nt().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new nt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Oi=new V,lh=new V,ro=new V,so=new V,Fo=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Oi.copy(this.origin).addScaledVector(this.direction,t),Oi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){lh.copy(e).add(t).multiplyScalar(.5),ro.copy(t).sub(e).normalize(),so.copy(this.origin).sub(lh);let s=e.distanceTo(t)*.5,a=-this.direction.dot(ro),o=so.dot(this.direction),l=-so.dot(ro),c=so.lengthSq(),u=Math.abs(1-a*a),h,d,f,p;if(u>0)if(h=a*l-o,d=a*o-l,p=s*u,h>=0)if(d>=-p)if(d<=p){let x=1/u;h*=x,d*=x,f=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=s,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d=-s,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d<=-p?(h=Math.max(0,-(-a*s+o)),d=h>0?-s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c):d<=p?(h=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(h=Math.max(0,-(a*s+o)),d=h>0?s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c);else d=a>0?-s:s,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(lh).addScaledVector(ro,d),f}intersectSphere(e,t){if(e.radius<0)return null;Oi.subVectors(e.center,this.origin);let i=Oi.dot(this.direction),r=Oi.dot(Oi)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Oi)!==null}intersectTriangle(e,t,i,r,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,x=t.y-a.y,m=t.z-a.z,g=i.x-a.x,_=i.y-a.y,M=i.z-a.z,S=Math.abs(l),w=Math.abs(c),v=Math.abs(u),b,y,C,A,I,U,D,B,Y,j,F,Z;if(S>=w&&S>=v?(C=l,U=h,Y=p,Z=g,l>=0?(b=c,y=u,A=d,I=f,D=x,B=m,j=_,F=M):(b=u,y=c,A=f,I=d,D=m,B=x,j=M,F=_)):w>=v?(C=c,U=d,Y=x,Z=_,c>=0?(b=u,y=l,A=f,I=h,D=m,B=p,j=M,F=g):(b=l,y=u,A=h,I=f,D=p,B=m,j=g,F=M)):(C=u,U=f,Y=m,Z=M,u>=0?(b=l,y=c,A=h,I=d,D=p,B=x,j=g,F=_):(b=c,y=l,A=d,I=h,D=x,B=p,j=_,F=g)),C===0)return null;let q=b/C,te=y/C,fe=1/C,Me=A-q*U,Ie=I-te*U,J=D-q*Y,pe=B-te*Y,we=j-q*Z,Ce=F-te*Z,ge=we*pe-Ce*J,Be=Me*Ce-Ie*we,Tt=J*Ie-pe*Me;if(r){if(ge<0||Be<0||Tt<0)return null}else if((ge<0||Be<0||Tt<0)&&(ge>0||Be>0||Tt>0))return null;let Le=ge+Be+Tt;if(Le===0)return null;let at=fe*(ge*U+Be*Y+Tt*Z);return(Le>0?at<0:at>0)?null:this.at(at/Le,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Bo=class extends Lr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nr,this.combine=Sh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Cd=new mt,Cr=new Fo,ao=new gs,Pd=new V,oo=new V,lo=new V,co=new V,Id=new V,Ld=new V,Dd=new V,ho=new nt,uo=new nt,fo=new nt,ch=new _t,po=new _t,kd=new V,mo=new V,Qt=class extends _i{constructor(e=new Ln,t=new Bo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let r=this.geometry,s=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;i.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(a&&l){po.setScalar(0);for(let c=0,u=a.length;c<u;c++){let h=l[c];h!==0&&(ch.fromBufferAttribute(a[c],t),o?po.addScaledVector(ch,h):po.addScaledVector(ch.sub(i),h))}i.add(po)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ao.copy(i.boundingSphere),ao.applyMatrix4(s),Cr.copy(e.ray).recast(e.near),!(ao.containsPoint(Cr.origin)===!1&&(Cr.intersectSphere(ao,Pd)===null||Cr.origin.distanceToSquared(Pd)>(e.far-e.near)**2))&&(Cd.copy(s).invert(),Cr.copy(e.ray).applyMatrix4(Cd),!(i.boundingBox!==null&&Cr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Cr)))}_computeIntersections(e,t,i){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=a[m.materialIndex],_=Math.max(m.start,f.start),M=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let S=_,w=M;S<w;S+=3){let v=o.getX(S),b=o.getX(S+1),y=o.getX(S+2);r=go(this,g,e,i,c,u,h,v,b,y),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let _=o.getX(m),M=o.getX(m+1),S=o.getX(m+2);r=go(this,a,e,i,c,u,h,_,M,S),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=a[m.materialIndex],_=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let S=_,w=M;S<w;S+=3){let v=S,b=S+1,y=S+2;r=go(this,g,e,i,c,u,h,v,b,y),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let _=m,M=m+1,S=m+2;r=go(this,a,e,i,c,u,h,_,M,S),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function R0(n,e,t,i,r,s,a,o){let l;if(e.side===on?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===vi,o),l===null)return null;mo.copy(o),mo.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(mo);return c<t.near||c>t.far?null:{distance:c,point:mo.clone(),object:n}}function go(n,e,t,i,r,s,a,o,l,c){n.getVertexAttribute("position",o,oo),n.getVertexAttribute("position",l,lo),n.getVertexAttribute("position",c,co);let u=R0(n,e,t,i,oo,lo,co,kd);if(u){let h=new V;na.getBarycoord(kd,oo,lo,co,h),r&&(n.getVertexAttribute("uv",o,ho),n.getVertexAttribute("uv",l,uo),n.getVertexAttribute("uv",c,fo),u.uv=new nt().addScaledVector(ho,h.x).addScaledVector(uo,h.y).addScaledVector(fo,h.z)),s&&(n.getVertexAttribute("uv1",o,ho),n.getVertexAttribute("uv1",l,uo),n.getVertexAttribute("uv1",c,fo),u.uv1=new nt().addScaledVector(ho,h.x).addScaledVector(uo,h.y).addScaledVector(fo,h.z)),a&&(n.getVertexAttribute("normal",o,Id),n.getVertexAttribute("normal",l,Ld),n.getVertexAttribute("normal",c,Dd),u.normal=new V().addScaledVector(Id,h.x).addScaledVector(Ld,h.y).addScaledVector(Dd,h.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new V,materialIndex:0};na.getNormal(oo,lo,co,d.normal),u.face=d,u.barycoord=h}return u}var zo=class extends cn{constructor(e=null,t=1,i=1,r,s,a,o,l,c=bt,u=bt,h,d){super(null,a,o,l,c,u,r,s,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pr=new gs,C0=new nt(.5,.5),xo=new V,Dr=class{constructor(e=new Yn,t=new Yn,i=new Yn,r=new Yn,s=new Yn,a=new Yn){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=In,i=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],h=s[5],d=s[6],f=s[7],p=s[8],x=s[9],m=s[10],g=s[11],_=s[12],M=s[13],S=s[14],w=s[15];if(r[0].setComponents(c-a,f-u,g-p,w-_).normalize(),r[1].setComponents(c+a,f+u,g+p,w+_).normalize(),r[2].setComponents(c+o,f+h,g+x,w+M).normalize(),r[3].setComponents(c-o,f-h,g-x,w-M).normalize(),i)r[4].setComponents(l,d,m,S).normalize(),r[5].setComponents(c-l,f-d,g-m,w-S).normalize();else if(r[4].setComponents(c-l,f-d,g-m,w-S).normalize(),t===In)r[5].setComponents(c+l,f+d,g+m,w+S).normalize();else if(t===Qs)r[5].setComponents(l,d,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Pr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Pr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Pr)}intersectsSprite(e){Pr.center.set(0,0,0);let t=C0.distanceTo(e.center);return Pr.radius=.7071067811865476+t,Pr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Pr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(xo.x=r.normal.x>0?e.max.x:e.min.x,xo.y=r.normal.y>0?e.max.y:e.min.y,xo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(xo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Nd=new mt,Go=class n{constructor(){this.coordinateSystem=In,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];Nd.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Dr),i[r].setFromProjectionMatrix(Nd,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Dr),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}};var sa=class extends cn{constructor(e=[],t=zi,i,r,s,a,o,l,c,u){super(e,t,i,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Bi=class extends cn{constructor(e,t,i=Zn,r,s,a,o=bt,l=bt,c,u=gi,h=1){if(u!==gi&&u!==Si)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,r,s,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new fs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},aa=class extends Bi{constructor(e,t=Zn,i=zi,r,s,a=bt,o=bt,l,c=gi){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,r,s,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},oa=class extends cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},xs=class n extends Ln{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],u=[],h=[],d=0,f=0;p("z","y","x",-1,-1,i,t,e,a,s,0),p("z","y","x",1,-1,i,t,-e,a,s,1),p("x","z","y",1,1,e,i,t,r,a,2),p("x","z","y",1,-1,e,i,-t,r,a,3),p("x","y","z",1,-1,e,t,i,r,s,4),p("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(u,3)),this.setAttribute("uv",new Bt(h,2));function p(x,m,g,_,M,S,w,v,b,y,C){let A=S/b,I=w/y,U=S/2,D=w/2,B=v/2,Y=b+1,j=y+1,F=0,Z=0,q=new V;for(let te=0;te<j;te++){let fe=te*I-D;for(let Me=0;Me<Y;Me++){let Ie=Me*A-U;q[x]=Ie*_,q[m]=fe*M,q[g]=B,c.push(q.x,q.y,q.z),q[x]=0,q[m]=0,q[g]=v>0?1:-1,u.push(q.x,q.y,q.z),h.push(Me/b),h.push(1-te/y),F+=1}}for(let te=0;te<y;te++)for(let fe=0;fe<b;fe++){let Me=d+fe+Y*te,Ie=d+fe+Y*(te+1),J=d+(fe+1)+Y*(te+1),pe=d+(fe+1)+Y*te;l.push(Me,Ie,pe),l.push(Ie,J,pe),Z+=6}o.addGroup(f,Z,C),f+=Z,d+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var la=class n extends Ln{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,u=l+1,h=e/o,d=t/l,f=[],p=[],x=[],m=[];for(let g=0;g<u;g++){let _=g*d-a;for(let M=0;M<c;M++){let S=M*h-s;p.push(S,-_,0),x.push(0,0,1),m.push(M/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let M=_+c*g,S=_+c*(g+1),w=_+1+c*(g+1),v=_+1+c*g;f.push(M,S,v),f.push(S,w,v)}this.setIndex(f),this.setAttribute("position",new Bt(p,3)),this.setAttribute("normal",new Bt(x,3)),this.setAttribute("uv",new Bt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};function Br(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(Ud(r))r.isRenderTargetTexture?(Oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(Ud(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function en(n){let e={};for(let t=0;t<n.length;t++){let i=Br(n[t]);for(let r in i)e[r]=i[r]}return e}function Ud(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function P0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Xh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ze.workingColorSpace}var Tf={clone:Br,merge:en},I0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,L0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hn=class extends Lr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=I0,this.fragmentShader=L0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Br(e.uniforms),this.uniformsGroups=P0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new st().setHex(r.value);break;case"v2":this.uniforms[i].value=new nt().fromArray(r.value);break;case"v3":this.uniforms[i].value=new V().fromArray(r.value);break;case"v4":this.uniforms[i].value=new _t().fromArray(r.value);break;case"m3":this.uniforms[i].value=new ze().fromArray(r.value);break;case"m4":this.uniforms[i].value=new mt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Vo=class extends hn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ho=class extends Lr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=df,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Wo=class extends Lr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function os(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function bo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ir=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=t[++i],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Xo=class extends ir{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uh,endingEnd:uh}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case dh:s=e,o=2*t-i;break;case fh:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case dh:a=e,l=2*i-t;break;case fh:a=1,l=i+r[1]-r[0];break;default:a=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-t)/(r-t),x=p*p,m=x*p,g=-d*m+2*d*x-d*p,_=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*p+1,M=(-1-f)*m+(1.5+f)*x+.5*p,S=f*m-f*x;for(let w=0;w!==o;++w)s[w]=g*a[u+w]+_*a[c+w]+M*a[l+w]+S*a[h+w];return s}},qo=class extends ir{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(r-t),h=1-u;for(let d=0;d!==o;++d)s[d]=a[c+d]*h+a[l+d]*u;return s}},Yo=class extends ir{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},$o=class extends ir{interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(i-t)/(r-t),x=1-p;for(let m=0;m!==o;++m)s[m]=a[c+m]*x+a[l+m]*p;return s}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let x=a[c+p],m=a[l+p],g=f*d+p*2,_=h[g],M=h[g+1],S=e*d+p*2,w=u[S],v=u[S+1],b=k0(i,t,_,w,r);s[p]=Af(b,x,M,v,m)}return s}};function Af(n,e,t,i,r){let s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*r}function D0(n,e,t,i,r){let s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(r-i)}function k0(n,e,t,i,r){let s=(n-e)/(r-e);for(let a=0;a<8;a++){let o=Af(s,e,t,i,r)-n;if(Math.abs(o)<1e-10)break;let l=D0(s,e,t,i,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var _n=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=os(t,this.TimeBufferType),this.values=os(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:os(e.times,Array),values:os(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),bo(e.settings)&&(i.settings={inTangents:os(e.settings.inTangents,Array),outTangents:os(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Yo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new qo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Xo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new $o(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ks:t=this.InterpolantFactoryMethodDiscrete;break;case Do:t=this.InterpolantFactoryMethodLinear;break;case So:t=this.InterpolantFactoryMethodSmooth;break;case hh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Oe("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ks;case this.InterpolantFactoryMethodLinear:return Do;case this.InterpolantFactoryMethodSmooth:return So;case this.InterpolantFactoryMethodBezier:return hh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;bo(this.settings)&&(Od(this.settings.inTangents,e),Od(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;bo(this.settings)&&(Fd(this.settings.inTangents,e),Fd(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ne("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(Ne("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ne("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ne("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&o0(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){Ne("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===So,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(r)l=!0;else{let h=o*i,d=h-i,f=h+i;for(let p=0;p!==i;++p){let x=t[h+p];if(x!==t[d+p]||x!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*i,d=a*i;for(let f=0;f!==i;++f)t[d+f]=t[h+f]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,bo(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Od(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Fd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}_n.prototype.ValueTypeName="";_n.prototype.TimeBufferType=Float32Array;_n.prototype.ValueBufferType=Float32Array;_n.prototype.DefaultInterpolation=Do;var rr=class extends _n{constructor(e,t,i){super(e,t,i)}};rr.prototype.ValueTypeName="bool";rr.prototype.ValueBufferType=Array;rr.prototype.DefaultInterpolation=Ks;rr.prototype.InterpolantFactoryMethodLinear=void 0;rr.prototype.InterpolantFactoryMethodSmooth=void 0;var Zo=class extends _n{constructor(e,t,i,r){super(e,t,i,r)}};Zo.prototype.ValueTypeName="color";var Jo=class extends _n{constructor(e,t,i,r){super(e,t,i,r)}};Jo.prototype.ValueTypeName="number";var Ko=class extends ir{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t),c=e*o;for(let u=c+o;c!==u;c+=4)bi.slerpFlat(s,0,a,c-o,a,c,l);return s}},ca=class extends _n{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Ko(this.times,this.values,this.getValueSize(),e)}};ca.prototype.ValueTypeName="quaternion";ca.prototype.InterpolantFactoryMethodSmooth=void 0;var sr=class extends _n{constructor(e,t,i){super(e,t,i)}};sr.prototype.ValueTypeName="string";sr.prototype.ValueBufferType=Array;sr.prototype.DefaultInterpolation=Ks;sr.prototype.InterpolantFactoryMethodLinear=void 0;sr.prototype.InterpolantFactoryMethodSmooth=void 0;var jo=class extends _n{constructor(e,t,i,r){super(e,t,i,r)}};jo.prototype.ValueTypeName="vector";var Qo=class{constructor(e,t,i){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],p=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Rf=new Qo,el=class{constructor(e){this.manager=e!==void 0?e:Rf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};el.DEFAULT_MATERIAL_NAME="__DEFAULT";var _o=new V,Mo=new bi,di=new V,ha=class extends _i{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new mt,this.projectionMatrix=new mt,this.projectionMatrixInverse=new mt,this.coordinateSystem=In,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(_o,Mo,di),di.x===1&&di.y===1&&di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_o,Mo,di.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let r=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(_o,Mo,di),di.x===1&&di.y===1&&di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_o,Mo,di.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},er=new V,Bd=new nt,zd=new nt,sn=class extends ha{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ko*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Gc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ko*2*Math.atan(Math.tan(Gc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){er.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(er.x,er.y).multiplyScalar(-e/er.z),er.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(er.x,er.y).multiplyScalar(-e/er.z)}getViewSize(e,t){return this.getViewBounds(e,Bd,zd),t.subVectors(zd,Bd)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Gc*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var bs=class extends ha{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var ls=-90,cs=1,_s=class extends _i{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new sn(ls,cs,e,t);r.layers=this.layers,this.add(r);let s=new sn(ls,cs,e,t);s.layers=this.layers,this.add(s);let a=new sn(ls,cs,e,t);a.layers=this.layers,this.add(a);let o=new sn(ls,cs,e,t);o.layers=this.layers,this.add(o);let l=new sn(ls,cs,e,t);l.layers=this.layers,this.add(l);let c=new sn(ls,cs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===In)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Qs)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},tl=class extends sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var qh="\\[\\]\\.:\\/",N0=new RegExp("["+qh+"]","g"),Yh="[^"+qh+"]",U0="[^"+qh.replace("\\.","")+"]",O0=/((?:WC+[\/:])*)/.source.replace("WC",Yh),F0=/(WCOD+)?/.source.replace("WCOD",U0),B0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yh),z0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yh),G0=new RegExp("^"+O0+F0+B0+z0+"$"),V0=["material","materials","bones","map"],vo=["__proto__","constructor","prototype"],ph=class{constructor(e,t,i){let r=i||xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},xt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(N0,"")}static parseTrackName(e){let t=G0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);V0.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Oe("PropertyBinding: No target node found for track: "+this.path+".");return}if(vo.includes(i)||vo.includes(t.objectIndex)||vo.includes(r)||vo.includes(s)){Ne("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;Ne("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(a[s]===void 0){Ne("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xt.Composite=ph;xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xt.prototype.GetterByBindingType=[xt.prototype._getValue_direct,xt.prototype._getValue_array,xt.prototype._getValue_arrayElement,xt.prototype._getValue_toArray];xt.prototype.SetterByBindingTypeAndVersioning=[[xt.prototype._setValue_direct,xt.prototype._setValue_direct_setNeedsUpdate,xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_array,xt.prototype._setValue_array_setNeedsUpdate,xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_arrayElement,xt.prototype._setValue_arrayElement_setNeedsUpdate,xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_fromArray,xt.prototype._setValue_fromArray_setNeedsUpdate,xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var dv=new Float32Array(1);var mh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}};function $h(n,e,t,i){let r=H0(i);switch(t){case Uh:return n*e;case Fh:return n*e/r.components*r.byteLength;case al:return n*e/r.components*r.byteLength;case or:return n*e*2/r.components*r.byteLength;case ol:return n*e*2/r.components*r.byteLength;case Oh:return n*e*3/r.components*r.byteLength;case Mn:return n*e*4/r.components*r.byteLength;case ll:return n*e*4/r.components*r.byteLength;case pa:case ma:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ga:case xa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case hl:case dl:return Math.max(n,16)*Math.max(e,8)/4;case cl:case ul:return Math.max(n,8)*Math.max(e,8)/2;case fl:case pl:case gl:case xl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ml:case ba:case bl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case _l:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ml:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case vl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Sl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case wl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case yl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case El:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Tl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Al:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Rl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Cl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Pl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Il:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ll:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Dl:case kl:case Nl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ul:case Ol:return Math.ceil(n/4)*Math.ceil(e/4)*8;case _a:case Fl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function H0(n){switch(n){case ln:case Lh:return{byteLength:1,components:1};case Ss:case Dh:case Jn:return{byteLength:2,components:1};case rl:case sl:return{byteLength:2,components:4};case Zn:case il:case Nn:return{byteLength:4,components:1};case kh:case Nh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Jf(){let n=null,e=!1,t=null,i=null;function r(s,a){i=n.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function X0(n){let e=new WeakMap;function t(l,c){let u=l.array,h=l.usage,d=u.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,u,h),l.onUploadCallback();let p;if(u instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=n.HALF_FLOAT;else if(u instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=n.SHORT;else if(u instanceof Uint32Array)p=n.UNSIGNED_INT;else if(u instanceof Int32Array)p=n.INT;else if(u instanceof Int8Array)p=n.BYTE;else if(u instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,u){let h=c.array,d=c.updateRanges;if(n.bindBuffer(u,l),d.length===0)n.bufferSubData(u,0,h);else{d.sort(r);let f=0;for(let p=1;p<d.length;p++){let x=d[f],m=d[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++f,d[f]=m)}d.length=f+1;for(let p=0,x=d.length;p<x;p++){let m=d[p];n.bufferSubData(u,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:s,remove:a,update:o}}var q0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Y0=`#ifdef USE_ALPHAHASH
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
#endif`,$0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Z0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,J0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,K0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,j0=`#ifdef USE_AOMAP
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
#endif`,Q0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,eg=`#ifdef USE_BATCHING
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
#endif`,tg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ng=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ig=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sg=`#ifdef USE_IRIDESCENCE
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
#endif`,ag=`#ifdef USE_BUMPMAP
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
#endif`,og=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ug=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,dg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,fg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,pg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,mg=`#define PI 3.141592653589793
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
} // validated`,gg=`vec3 transformedNormal = objectNormal;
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
#endif`,xg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_g=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wg=`#ifdef USE_ENVMAP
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
#endif`,yg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Eg=`#ifdef USE_ENVMAP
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
#endif`,Tg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ag=`#ifdef USE_ENVMAP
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
#endif`,Rg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ig=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lg=`#ifdef USE_GRADIENTMAP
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
}`,Dg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ng=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ug=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Og=`#ifdef USE_ANISOTROPY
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
#endif`,Fg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vg=`PhysicalMaterial material;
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
#endif`,Hg=`uniform sampler2D dfgLUT;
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
}`,Wg=`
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
#endif`,Xg=`#if defined( RE_IndirectDiffuse )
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
#endif`,qg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,$g=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,e1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,t1=`#if defined( USE_POINTS_UV )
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
#endif`,n1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,i1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,r1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,s1=`#if defined( USE_MORPHCOLORS )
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
#endif`,a1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,o1=`#ifdef USE_MORPHTARGETS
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
#endif`,l1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,c1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,h1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,u1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,d1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,p1=`#ifdef USE_NORMALMAP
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
#endif`,m1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,g1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,x1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,b1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,M1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,v1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,S1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,w1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,y1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,E1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,T1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,A1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,R1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,C1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,P1=`float getShadowMask() {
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
}`,I1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,L1=`#ifdef USE_SKINNING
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
#endif`,D1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,k1=`#ifdef USE_SKINNING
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
#endif`,N1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,U1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,O1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,F1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,B1=`#ifdef USE_TRANSMISSION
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
#endif`,z1=`#ifdef USE_TRANSMISSION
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
#endif`,G1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,X1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,q1=`uniform sampler2D t2D;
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
}`,Y1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$1=`uniform float backgroundBlurriness;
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
}`,Z1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,J1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K1=`#include <common>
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
}`,j1=`#if DEPTH_PACKING == 3200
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
}`,Q1=`#define DISTANCE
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
}`,ex=`#define DISTANCE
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
}`,tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ix=`uniform float scale;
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
}`,rx=`uniform vec3 diffuse;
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
}`,sx=`#include <common>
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
}`,ax=`uniform vec3 diffuse;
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
}`,ox=`#define LAMBERT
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
}`,lx=`#define LAMBERT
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
}`,cx=`#define MATCAP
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
}`,hx=`#define MATCAP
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
}`,ux=`#define NORMAL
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
}`,dx=`#define NORMAL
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
}`,fx=`#define PHONG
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
}`,px=`#define PHONG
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
}`,mx=`#define STANDARD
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
}`,gx=`#define STANDARD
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
}`,xx=`#define TOON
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
}`,bx=`#define TOON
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
}`,_x=`uniform float size;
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
}`,Mx=`uniform vec3 diffuse;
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
}`,vx=`#include <common>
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
}`,Sx=`uniform vec3 color;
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
}`,wx=`uniform float rotation;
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
}`,yx=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:q0,alphahash_pars_fragment:Y0,alphamap_fragment:$0,alphamap_pars_fragment:Z0,alphatest_fragment:J0,alphatest_pars_fragment:K0,aomap_fragment:j0,aomap_pars_fragment:Q0,batching_pars_vertex:eg,batching_vertex:tg,begin_vertex:ng,beginnormal_vertex:ig,bsdfs:rg,iridescence_fragment:sg,bumpmap_pars_fragment:ag,clipping_planes_fragment:og,clipping_planes_pars_fragment:lg,clipping_planes_pars_vertex:cg,clipping_planes_vertex:hg,color_fragment:ug,color_pars_fragment:dg,color_pars_vertex:fg,color_vertex:pg,common:mg,defaultnormal_vertex:gg,displacementmap_pars_vertex:xg,displacementmap_vertex:bg,emissivemap_fragment:_g,emissivemap_pars_fragment:Mg,colorspace_fragment:vg,colorspace_pars_fragment:Sg,envmap_fragment:wg,envmap_common_pars_fragment:yg,envmap_pars_fragment:Eg,envmap_pars_vertex:Tg,envmap_physical_pars_fragment:Og,envmap_vertex:Ag,fog_vertex:Rg,fog_pars_vertex:Cg,fog_fragment:Pg,fog_pars_fragment:Ig,gradientmap_pars_fragment:Lg,lightmap_pars_fragment:Dg,lights_lambert_fragment:kg,lights_lambert_pars_fragment:Ng,lights_pars_begin:Ug,lights_toon_fragment:Fg,lights_toon_pars_fragment:Bg,lights_phong_fragment:zg,lights_phong_pars_fragment:Gg,lights_physical_fragment:Vg,lights_physical_pars_fragment:Hg,lights_fragment_begin:Wg,lights_fragment_maps:Xg,lights_fragment_end:qg,lightprobes_pars_fragment:Yg,logdepthbuf_fragment:$g,logdepthbuf_pars_fragment:Zg,logdepthbuf_pars_vertex:Jg,logdepthbuf_vertex:Kg,map_fragment:jg,map_pars_fragment:Qg,map_particle_fragment:e1,map_particle_pars_fragment:t1,metalnessmap_fragment:n1,metalnessmap_pars_fragment:i1,morphinstance_vertex:r1,morphcolor_vertex:s1,morphnormal_vertex:a1,morphtarget_pars_vertex:o1,morphtarget_vertex:l1,normal_fragment_begin:c1,normal_fragment_maps:h1,normal_pars_fragment:u1,normal_pars_vertex:d1,normal_vertex:f1,normalmap_pars_fragment:p1,clearcoat_normal_fragment_begin:m1,clearcoat_normal_fragment_maps:g1,clearcoat_pars_fragment:x1,iridescence_pars_fragment:b1,opaque_fragment:_1,packing:M1,premultiplied_alpha_fragment:v1,project_vertex:S1,dithering_fragment:w1,dithering_pars_fragment:y1,roughnessmap_fragment:E1,roughnessmap_pars_fragment:T1,shadowmap_pars_fragment:A1,shadowmap_pars_vertex:R1,shadowmap_vertex:C1,shadowmask_pars_fragment:P1,skinbase_vertex:I1,skinning_pars_vertex:L1,skinning_vertex:D1,skinnormal_vertex:k1,specularmap_fragment:N1,specularmap_pars_fragment:U1,tonemapping_fragment:O1,tonemapping_pars_fragment:F1,transmission_fragment:B1,transmission_pars_fragment:z1,uv_pars_fragment:G1,uv_pars_vertex:V1,uv_vertex:H1,worldpos_vertex:W1,background_vert:X1,background_frag:q1,backgroundCube_vert:Y1,backgroundCube_frag:$1,cube_vert:Z1,cube_frag:J1,depth_vert:K1,depth_frag:j1,distance_vert:Q1,distance_frag:ex,equirect_vert:tx,equirect_frag:nx,linedashed_vert:ix,linedashed_frag:rx,meshbasic_vert:sx,meshbasic_frag:ax,meshlambert_vert:ox,meshlambert_frag:lx,meshmatcap_vert:cx,meshmatcap_frag:hx,meshnormal_vert:ux,meshnormal_frag:dx,meshphong_vert:fx,meshphong_frag:px,meshphysical_vert:mx,meshphysical_frag:gx,meshtoon_vert:xx,meshtoon_frag:bx,points_vert:_x,points_frag:Mx,shadow_vert:vx,shadow_frag:Sx,sprite_vert:wx,sprite_frag:yx},wa=class extends bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new sa(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new xs(5,5,5),s=new hn({name:"CubemapFromEquirect",uniforms:Br(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:on,blending:kr});s.uniforms.tEquirect.value=t;let a=new Qt(r,s),o=t.minFilter;return t.minFilter===Ur&&(t.minFilter=an),new _s(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}},Vl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new _s(1,10,null),this._boxMesh=new Qt(new xs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===zi||e.mapping===ar?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pf(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Cf(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Hl(n,e,t){return new wa(n,{minFilter:Ur,generateMipmaps:e,type:Jn,colorSpace:Ir,depthBuffer:t})}function ys(n,e,t){return new hn({name:n,uniforms:e,vertexShader:Ye.cube_vert,fragmentShader:t,side:on,blending:kr,depthTest:!1,depthWrite:!1})}function Cf(n){return ys(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Pf(n){return ys(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ex=256,If=256,Tx=512,Kh=class{constructor(e){this._cubeMapGenerator=new Vl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,a=Math.min(Math.max(Bl(6/s),16),Ex),o=Math.min(2*a,If),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Hl(a,!1,!1),i.texture.minFilter=an);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Ax());let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(h.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===zi||e.mapping===ar?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Bl(r),If),Tx);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Hl(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Ax(){return ys("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var _e={common:{diffuse:{value:new st(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new st(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new st(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new st(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},yi={basic:{uniforms:en([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:en([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new st(0)},envMapIntensity:{value:1}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:en([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new st(0)},specular:{value:new st(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:en([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new st(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:en([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new st(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:en([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:en([_e.points,_e.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:en([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:en([_e.common,_e.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:en([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:en([_e.sprite,_e.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distance:{uniforms:en([_e.common,_e.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distance_vert,fragmentShader:Ye.distance_frag},shadow:{uniforms:en([_e.lights,_e.fog,{color:{value:new st(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};yi.physical={uniforms:en([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new st(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new st(0)},specularColor:{value:new st(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};var zl={r:0,b:0,g:0},Rx=new mt,Kf=new ze;Kf.set(-1,0,0,0,1,0,0,0,1);function Cx(n,e,t,i,r,s){let a=new st(0),o=r===!0?0:1,l,c,u=null,h=0,d=null,f=new WeakMap,p=null;function x(w){let v=w.isScene===!0?w.background:null;if(v&&v.isTexture){let b=v.mapping;(b===zi||b===ar||b===da||b===fa)&&w.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=m(w):v=e.get(v)}return v}function m(w){let v=w.background,b=f.get(w);b===void 0&&(b={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){b.texture.removeEventListener("dispose",b.onTextureDispose),b.texture=null,b.renderTarget.dispose(),b.renderTarget=null}},f.set(w,b));let y=w.backgroundBlurriness;if(b.texture!==v||b.version!==v.pmremVersion||b.blurriness!==y){let C=v.image;if(!(C&&(v.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;p===null&&(p=new Kh(n)),b.renderTarget=p.fromTexture(v,y,b.renderTarget),b.texture!==v&&(b.texture!==null&&b.texture.removeEventListener("dispose",b.onTextureDispose),v.addEventListener("dispose",b.onTextureDispose),b.texture=v),b.version=v.pmremVersion,b.blurriness=y}return b.renderTarget.texture}function g(w){let v=!1,b=x(w);b===null?M(a,o):b&&b.isColor&&(M(b,1),v=!0);let y=n.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,s):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(w,v){let b=x(v);b&&b.isCubeTexture?(c===void 0&&(c=new Qt(new xs(1,1,1),new hn({name:"BackgroundCubeMaterial",uniforms:Br(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Rx.makeRotationFromEuler(v.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Kf),c.material.toneMapped=Ze.getTransfer(b.colorSpace)!==ht,(u!==b||h!==b.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=b,h=b.version,d=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Qt(new la(2,2),new hn({name:"BackgroundMaterial",uniforms:Br(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Ze.getTransfer(b.colorSpace)!==ht,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||h!==b.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=b,h=b.version,d=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function M(w,v){w.getRGB(zl,Xh(n)),t.buffers.color.setClear(zl.r,zl.g,zl.b,v,s)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(w,v=1){a.set(w),o=v,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,M(a,o)},render:g,addToRenderList:_,dispose:S}}function Px(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,a=!1;function o(I,U,D,B,Y){let j=!1,F=h(I,B,D,U);s!==F&&(s=F,c(s.object)),j=f(I,B,D,Y),j&&p(I,B,D,Y),Y!==null&&e.update(Y,n.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,S(I,U,D,B),Y!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function l(){return n.createVertexArray()}function c(I){return n.bindVertexArray(I)}function u(I){return n.deleteVertexArray(I)}function h(I,U,D,B){let Y=B.wireframe===!0,j=i[U.id];j===void 0&&(j={},i[U.id]=j);let F=I.isInstancedMesh===!0?I.id:0,Z=j[F];Z===void 0&&(Z={},j[F]=Z);let q=Z[D.id];q===void 0&&(q={},Z[D.id]=q);let te=q[Y];return te===void 0&&(te=d(l()),q[Y]=te),te}function d(I){let U=[],D=[],B=[];for(let Y=0;Y<t;Y++)U[Y]=0,D[Y]=0,B[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:D,attributeDivisors:B,object:I,attributes:{},index:null}}function f(I,U,D,B){let Y=s.attributes,j=U.attributes,F=0,Z=D.getAttributes();for(let q in Z)if(Z[q].location>=0){let fe=Y[q],Me=j[q];if(Me===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&(Me=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&(Me=I.instanceColor)),fe===void 0||fe.attribute!==Me||Me&&fe.data!==Me.data)return!0;F++}return s.attributesNum!==F||s.index!==B}function p(I,U,D,B){let Y={},j=U.attributes,F=0,Z=D.getAttributes();for(let q in Z)if(Z[q].location>=0){let fe=j[q];fe===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&(fe=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&(fe=I.instanceColor));let Me={};Me.attribute=fe,fe&&fe.data&&(Me.data=fe.data),Y[q]=Me,F++}s.attributes=Y,s.attributesNum=F,s.index=B}function x(){let I=s.newAttributes;for(let U=0,D=I.length;U<D;U++)I[U]=0}function m(I){g(I,0)}function g(I,U){let D=s.newAttributes,B=s.enabledAttributes,Y=s.attributeDivisors;D[I]=1,B[I]===0&&(n.enableVertexAttribArray(I),B[I]=1),Y[I]!==U&&(n.vertexAttribDivisor(I,U),Y[I]=U)}function _(){let I=s.newAttributes,U=s.enabledAttributes;for(let D=0,B=U.length;D<B;D++)U[D]!==I[D]&&(n.disableVertexAttribArray(D),U[D]=0)}function M(I,U,D,B,Y,j,F){F===!0?n.vertexAttribIPointer(I,U,D,Y,j):n.vertexAttribPointer(I,U,D,B,Y,j)}function S(I,U,D,B){x();let Y=B.attributes,j=D.getAttributes(),F=U.defaultAttributeValues;for(let Z in j){let q=j[Z];if(q.location>=0){let te=Y[Z];if(te===void 0&&(Z==="instanceMatrix"&&I.instanceMatrix&&(te=I.instanceMatrix),Z==="instanceColor"&&I.instanceColor&&(te=I.instanceColor)),te!==void 0){let fe=te.normalized,Me=te.itemSize,Ie=e.get(te);if(Ie===void 0)continue;let J=Ie.buffer,pe=Ie.type,we=Ie.bytesPerElement,Ce=pe===n.INT||pe===n.UNSIGNED_INT||te.gpuType===il;if(te.isInterleavedBufferAttribute){let ge=te.data,Be=ge.isInterleavedBuffer===!0?ge.stride:ge.itemSize,Tt=te.offset;if(ge.isInstancedInterleavedBuffer||ge.isInstancedBufferAttribute){for(let Le=0;Le<q.locationSize;Le++)g(q.location+Le,ge.meshPerAttribute);I.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let Le=0;Le<q.locationSize;Le++)m(q.location+Le);n.bindBuffer(n.ARRAY_BUFFER,J);for(let Le=0;Le<q.locationSize;Le++)M(q.location+Le,Me/q.locationSize,pe,fe,Be*we,(Tt+Me/q.locationSize*Le)*we,Ce)}else{if(te.isInstancedBufferAttribute){for(let ge=0;ge<q.locationSize;ge++)g(q.location+ge,te.meshPerAttribute);I.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let ge=0;ge<q.locationSize;ge++)m(q.location+ge);n.bindBuffer(n.ARRAY_BUFFER,J);for(let ge=0;ge<q.locationSize;ge++)M(q.location+ge,Me/q.locationSize,pe,fe,Me*we,Me/q.locationSize*ge*we,Ce)}}else if(F!==void 0){let fe=F[Z];if(fe!==void 0)switch(fe.length){case 2:n.vertexAttrib2fv(q.location,fe);break;case 3:n.vertexAttrib3fv(q.location,fe);break;case 4:n.vertexAttrib4fv(q.location,fe);break;default:n.vertexAttrib1fv(q.location,fe)}}}}_()}function w(){C();for(let I in i){let U=i[I];for(let D in U){let B=U[D];for(let Y in B){let j=B[Y];for(let F in j)u(j[F].object),delete j[F];delete B[Y]}}delete i[I]}}function v(I){if(i[I.id]===void 0)return;let U=i[I.id];for(let D in U){let B=U[D];for(let Y in B){let j=B[Y];for(let F in j)u(j[F].object),delete j[F];delete B[Y]}}delete i[I.id]}function b(I){for(let U in i){let D=i[U];for(let B in D){let Y=D[B];if(Y[I.id]===void 0)continue;let j=Y[I.id];for(let F in j)u(j[F].object),delete j[F];delete Y[I.id]}}}function y(I){for(let U in i){let D=i[U],B=I.isInstancedMesh===!0?I.id:0,Y=D[B];if(Y!==void 0){for(let j in Y){let F=Y[j];for(let Z in F)u(F[Z].object),delete F[Z];delete Y[j]}delete D[B],Object.keys(D).length===0&&delete i[U]}}}function C(){A(),a=!0,s!==r&&(s=r,c(s.object))}function A(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:C,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:v,releaseStatesOfObject:y,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function Ix(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];t.update(d,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function Lx(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(b){return!(b!==Mn&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let y=b===Jn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==ln&&b!==Nn&&!y&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(b){if(b==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Oe("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),v=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:S,maxSamples:w,samples:v}}function Dx(n){let e=this,t=null,i=0,r=!1,s=!1,a=new Yn,o=new ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||i!==0||r;return r=d,i=h.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let p=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,g=n.get(h);if(!r||p===null||p.length===0||s&&!m)s?u(null):c();else{let _=s?0:i,M=_*4,S=g.clippingState||null;l.value=S,S=u(p,d,M,f);for(let w=0;w!==M;++w)S[w]=t[w];g.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,f,p){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=f+x*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,S=f;M!==x;++M,S+=4)a.copy(h[M]).applyMatrix4(_,o),a.normal.toArray(m,S),m[S+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var Lf=256,kx=3,Nx=20,jf=256,Qf=16,Ux=3,Ox=new V,Fx=new st,Wl=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Vl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){let{size:a=256,position:o=Ox}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(Fx));let m=new _s(i,r,u);return m.position.copy(o),m.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Lf,Bl(e))}_fromTexture(e,t){e.mapping===zi||e.mapping===ar?this._setSize(e.image.length===0?Lf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Hl(e,!1,!1),i=Math.log2(e)-kx;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Hl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Bx(),this._integrationMaterial=zx());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Qf);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Ux)s.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(jf*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Gx());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,i),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,i)}};function Bx(){return ys("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${jf}u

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
	`)}function zx(){return ys("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Qf}},`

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
	`)}function Gx(){return ys("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Nx}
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
	`)}function Vx(n){let e=new WeakMap,t=new WeakMap,i=null;function r(d,f=!1){return d==null?null:f?a(d):s(d)}function s(d){if(d&&d.isTexture){let f=d.mapping;if(f===da||f===fa)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new wa(p.height);return x.fromEquirectangularTexture(n,d),e.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===da||f===fa,x=f===zi||f===ar;if(p||x){let m=t.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new Wl(n)),m=p?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let _=d.image;return p&&_&&_.height>0||x&&_&&l(_)?(i===null&&(i=new Wl(n)),m=p?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function o(d,f){return f===da?d.mapping=zi:f===fa&&(d.mapping=ar),d}function l(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function Hx(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&pi("WebGLRenderer: "+i+" extension not supported."),r}}}function Wx(n,e,t,i){let r={},s=new WeakMap,a=new FinalizationRegistry(p=>delete r[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete r[p.id],a.unregister(p);let x=s.get(p);x&&(e.remove(x),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return r[x.id]!==void 0||(x.addEventListener("dispose",o),r[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function u(p){let x=p.attributes;for(let m in x)e.update(x[m],n.ARRAY_BUFFER)}function h(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let _=x!==null?x.count:m.count-1,M=m.count>=65535?ra:ia,S=new M(Math.ceil(_/3)*6,1),w=S.array;if(x!==null){let b=x.array;g=x.version;for(let y=0,C=0;y<_;y+=3){let A=b[y+0],I=b[y+1],U=b[y+2];w[C++]=A,w[C++]=I,w[C++]=I,w[C++]=U,w[C++]=U,w[C++]=A}}else{g=m.version;for(let b=0,y=0;b<_;b+=3){let C=b+0,A=b+1,I=b+2;w[y++]=C,w[y++]=A,w[y++]=A,w[y++]=I,w[y++]=I,w[y++]=C}}S.version=g;let v=s.get(p);v&&e.remove(v),s.set(p,S)}function d(p){let x=s.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&h(p)}else h(p);return s.get(p)}function f(){for(let p in r){let x=r[p].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function Xx(n,e,t){let i;function r(h){i=h}let s,a;function o(h){s=h.type,a=h.bytesPerElement}function l(h,d){n.drawElements(i,d,s,h*a),t.update(d,i,1)}function c(h,d,f){f!==0&&(n.drawElementsInstanced(i,d,s,h*a,f),t.update(d,i,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,h,0,f);let x=0;for(let m=0;m<f;m++)x+=d[m];t.update(x,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function qx(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:Ne("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Yx(n,e,t){let i=new WeakMap,r=new _t;function s(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(o);if(d===void 0||d.count!==h){let C=function(){b.dispose(),i.delete(o),o.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],M=0;f===!0&&(M=1),p===!0&&(M=2),x===!0&&(M=3);let S=o.attributes.position.count*M,w=1;S>e.maxTextureSize&&(w=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let v=new Float32Array(S*w*4*h),b=new tr(v,S,w,h);b.type=Nn,b.needsUpdate=!0;let y=M*4;for(let A=0;A<h;A++){let I=m[A],U=g[A],D=_[A],B=S*w*4*A;for(let Y=0;Y<I.count;Y++){let j=Y*y;f===!0&&(r.fromBufferAttribute(I,Y),v[B+j+0]=r.x,v[B+j+1]=r.y,v[B+j+2]=r.z,v[B+j+3]=0),p===!0&&(r.fromBufferAttribute(U,Y),v[B+j+4]=r.x,v[B+j+5]=r.y,v[B+j+6]=r.z,v[B+j+7]=0),x===!0&&(r.fromBufferAttribute(D,Y),v[B+j+8]=r.x,v[B+j+9]=r.y,v[B+j+10]=r.z,v[B+j+11]=D.itemSize===4?r.w:1)}}d={count:h,texture:b,size:new nt(S,w)},i.set(o,d),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function $x(n,e,t,i,r){let s=new WeakMap;function a(c){let u=r.render.frame,h=c.geometry,d=e.get(c,h);if(s.get(d)!==u&&(e.update(d),s.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==u&&(f.update(),s.set(f,u))}return d}function o(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var Zx={[wh]:"LINEAR_TONE_MAPPING",[yh]:"REINHARD_TONE_MAPPING",[Eh]:"CINEON_TONE_MAPPING",[Th]:"ACES_FILMIC_TONE_MAPPING",[Rh]:"AGX_TONE_MAPPING",[Ch]:"NEUTRAL_TONE_MAPPING",[Ah]:"CUSTOM_TONE_MAPPING"};function Jx(n,e,t,i,r,s){let a=new bn(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Ln;u.setAttribute("position",new Bt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Bt([0,2,0,0,2,0],2));let h=new Vo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Qt(u,h),f=new bs(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,_=null,M=[],S=!1,w=performance.now();this.setSize=function(v,b){a.setSize(v,b),o!==null&&o.setSize(v,b),l!==null&&l.setSize(v,b);for(let y=0;y<M.length;y++){let C=M[y];C.setSize&&C.setSize(v,b)}},this.setEffects=function(v){M=v,S=M.length>0&&M[0].isRenderPass===!0;let b=a.width,y=a.height;M.length>0&&o===null&&(o=new bn(b,y,{type:Jn,depthBuffer:!1,stencilBuffer:!1}),l=new bn(b,y,{type:Jn,depthBuffer:!1,stencilBuffer:!1}));let C=r===!0&&M.some(A=>A.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new Bi(b,y),s===!0&&(c.format=Si,c.type=Or)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let A=0;A<M.length;A++){let I=M[A];I.setSize&&I.setSize(b,y),C&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(v,b){if(m||v.toneMapping===kn&&M.length===0)return!1;if(_=b,b!==null){let y=b.width,C=b.height;(a.width!==y||a.height!==C)&&this.setSize(y,C)}return S===!1&&v.setRenderTarget(a),g=v.toneMapping,v.toneMapping=kn,!0},this.hasRenderPass=function(){return S},this.end=function(v){v.toneMapping=g,m=!0;let b=performance.now(),y=(b-w)/1e3;w=b;let C=a,A=o;for(let I=0;I<M.length;I++){let U=M[I];U.enabled!==!1&&(U.render(v,A,C,y),U.needsSwap!==!1&&(C=A,A=A===o?l:o))}if(p!==v.outputColorSpace||x!==v.toneMapping){p=v.outputColorSpace,x=v.toneMapping,h.defines={},Ze.getTransfer(p)===ht&&(h.defines.SRGB_TRANSFER="");let I=Zx[x];I&&(h.defines[I]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=C.texture,v.setRenderTarget(_),v.render(d,f),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var ep=new cn,tp=new Bi(1,1),np=new aa(1),ip=new tr,rp=new Oo,sp=new sa,Df=[],kf=[],Nf=new Float32Array(16),Uf=new Float32Array(9),Of=new Float32Array(4);function Es(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=Df[r];if(s===void 0&&(s=new Float32Array(r),Df[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function Nt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ut(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ql(n,e){let t=kf[e];t===void 0&&(t=new Int32Array(e),kf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Kx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function jx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;n.uniform2fv(this.addr,e),Ut(t,e)}}function Qx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nt(t,e))return;n.uniform3fv(this.addr,e),Ut(t,e)}}function eb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;n.uniform4fv(this.addr,e),Ut(t,e)}}function tb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Nt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ut(t,e)}else{if(Nt(t,i))return;Of.set(i),n.uniformMatrix2fv(this.addr,!1,Of),Ut(t,i)}}function nb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Nt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ut(t,e)}else{if(Nt(t,i))return;Uf.set(i),n.uniformMatrix3fv(this.addr,!1,Uf),Ut(t,i)}}function ib(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Nt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ut(t,e)}else{if(Nt(t,i))return;Nf.set(i),n.uniformMatrix4fv(this.addr,!1,Nf),Ut(t,i)}}function rb(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function sb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;n.uniform2iv(this.addr,e),Ut(t,e)}}function ab(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;n.uniform3iv(this.addr,e),Ut(t,e)}}function ob(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;n.uniform4iv(this.addr,e),Ut(t,e)}}function lb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function cb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;n.uniform2uiv(this.addr,e),Ut(t,e)}}function hb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;n.uniform3uiv(this.addr,e),Ut(t,e)}}function ub(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;n.uniform4uiv(this.addr,e),Ut(t,e)}}function Yl(n){return n.version===0&&(n.compareFunction=Vh,n.needsUpdate=!0),n}function db(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=Yl(tp):s=ep,t.setTexture2D(e||s,r)}function fb(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||rp,r)}function pb(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Yl(np):s=sp,t.setTextureCube(e||s,r)}function mb(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||ip,r)}function gb(n){switch(n){case 5126:return Kx;case 35664:return jx;case 35665:return Qx;case 35666:return eb;case 35674:return tb;case 35675:return nb;case 35676:return ib;case 5124:case 35670:return rb;case 35667:case 35671:return sb;case 35668:case 35672:return ab;case 35669:case 35673:return ob;case 5125:return lb;case 36294:return cb;case 36295:return hb;case 36296:return ub;case 35678:case 36198:case 36298:case 36306:case 35682:return db;case 35679:case 36299:case 36307:return fb;case 35680:case 36300:case 36308:case 36293:return pb;case 36289:case 36303:case 36311:case 36292:return mb}}function xb(n,e){n.uniform1fv(this.addr,e)}function bb(n,e){let t=Es(e,this.size,2);n.uniform2fv(this.addr,t)}function _b(n,e){let t=Es(e,this.size,3);n.uniform3fv(this.addr,t)}function Mb(n,e){let t=Es(e,this.size,4);n.uniform4fv(this.addr,t)}function vb(n,e){let t=Es(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Sb(n,e){let t=Es(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function wb(n,e){let t=Es(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function yb(n,e){n.uniform1iv(this.addr,e)}function Eb(n,e){n.uniform2iv(this.addr,e)}function Tb(n,e){n.uniform3iv(this.addr,e)}function Ab(n,e){n.uniform4iv(this.addr,e)}function Rb(n,e){n.uniform1uiv(this.addr,e)}function Cb(n,e){n.uniform2uiv(this.addr,e)}function Pb(n,e){n.uniform3uiv(this.addr,e)}function Ib(n,e){n.uniform4uiv(this.addr,e)}function Lb(n,e,t){let i=this.cache,r=e.length,s=ql(t,r);Nt(i,s)||(n.uniform1iv(this.addr,s),Ut(i,s));let a;this.type===n.SAMPLER_2D_SHADOW?a=Yl(tp):a=ep;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function Db(n,e,t){let i=this.cache,r=e.length,s=ql(t,r);Nt(i,s)||(n.uniform1iv(this.addr,s),Ut(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||rp,s[a])}function kb(n,e,t){let i=this.cache,r=e.length,s=ql(t,r);Nt(i,s)||(n.uniform1iv(this.addr,s),Ut(i,s));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Yl(np):a=sp;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function Nb(n,e,t){let i=this.cache,r=e.length,s=ql(t,r);Nt(i,s)||(n.uniform1iv(this.addr,s),Ut(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||ip,s[a])}function Ub(n){switch(n){case 5126:return xb;case 35664:return bb;case 35665:return _b;case 35666:return Mb;case 35674:return vb;case 35675:return Sb;case 35676:return wb;case 5124:case 35670:return yb;case 35667:case 35671:return Eb;case 35668:case 35672:return Tb;case 35669:case 35673:return Ab;case 5125:return Rb;case 36294:return Cb;case 36295:return Pb;case 36296:return Ib;case 35678:case 36198:case 36298:case 36306:case 35682:return Lb;case 35679:case 36299:case 36307:return Db;case 35680:case 36300:case 36308:case 36293:return kb;case 36289:case 36303:case 36311:case 36292:return Nb}}var jh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=gb(t.type)}},Qh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ub(t.type)}},eu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],i)}}},Zh=/(\w+)(\])?(\[|\.)?/g;function Ff(n,e){n.seq.push(e),n.map[e.id]=e}function Ob(n,e,t){let i=n.name,r=i.length;for(Zh.lastIndex=0;;){let s=Zh.exec(i),a=Zh.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Ff(t,c===void 0?new jh(o,n,e):new Qh(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new eu(o),Ff(t,h)),t=h}}}var ws=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Ob(o,l,this)}let r=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&i.push(a)}return i}};function Bf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Fb=37297,Bb=0;function zb(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var zf=new ze;function Gb(n){Ze._getMatrix(zf,Ze.workingColorSpace,n);let e=`mat3( ${zf.elements.map(t=>t.toFixed(4))} )`;switch(Ze.getTransfer(n)){case js:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return Oe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Gf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+zb(n.getShaderSource(e),o)}else return s}function Vb(n,e){let t=Gb(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Hb={[wh]:"Linear",[yh]:"Reinhard",[Eh]:"Cineon",[Th]:"ACESFilmic",[Rh]:"AgX",[Ch]:"Neutral",[Ah]:"Custom"};function Wb(n,e){let t=Hb[e];return t===void 0?(Oe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Gl=new V;function Xb(){Ze.getLuminanceCoefficients(Gl);let n=Gl.x.toFixed(4),e=Gl.y.toFixed(4),t=Gl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sa).join(`
`)}function Yb(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function $b(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),a=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Sa(n){return n!==""}function Vf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Hf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Zb=/^[ \t]*#include +<([\w\d./]+)>/gm;function tu(n){return n.replace(Zb,Jb)}function Jb(n,e){let t=Ye[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return tu(t)}var Kb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wf(n){return n.replace(Kb,jb)}function jb(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Xf(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var Qb={[ua]:"SHADOWMAP_TYPE_PCF",[Ms]:"SHADOWMAP_TYPE_VSM"};function e_(n){return Qb[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var t_={[ar]:"ENVMAP_MODE_REFRACTION"};function n_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":t_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var i_={[Sh]:"ENVMAP_BLENDING_MULTIPLY",[cf]:"ENVMAP_BLENDING_MIX",[hf]:"ENVMAP_BLENDING_ADD"};function r_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":i_[n.combine]||"ENVMAP_BLENDING_NONE"}function s_(n,e,t,i){let r=n.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=e_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=n_(t),h=r_(t),d=qb(t),f=Yb(s),p=r.createProgram(),x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Sa).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Sa).join(`
`),m.length>0&&(m+=`
`)):(x=[Xf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sa).join(`
`),m=[Xf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==kn?"#define TONE_MAPPING":"",t.toneMapping!==kn?Ye.tonemapping_pars_fragment:"",t.toneMapping!==kn?Wb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,Vb("linearToOutputTexel",t.outputColorSpace),Xb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Sa).join(`
`)),a=tu(a),a=Vf(a,t),a=Hf(a,t),o=tu(o),o=Vf(o,t),o=Hf(o,t),a=Wf(a),o=Wf(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===Fr?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Fr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+x+a,M=g+m+o,S=Bf(r,r.VERTEX_SHADER,_),w=Bf(r,r.FRAGMENT_SHADER,M);r.attachShader(p,S),r.attachShader(p,w),t.index0AttributeName!==void 0?r.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function v(A){if(n.debug.checkShaderErrors){let I=r.getProgramInfoLog(p)||"",U=r.getShaderInfoLog(S)||"",D=r.getShaderInfoLog(w)||"",B=I.trim(),Y=U.trim(),j=D.trim(),F=!0,Z=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,p,S,w);else{let q=Gf(r,S,"vertex"),te=Gf(r,w,"fragment");Ne("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+B+`
`+q+`
`+te)}else B!==""?Oe("WebGLProgram: Program Info Log:",B):(Y===""||j==="")&&(Z=!1);Z&&(A.diagnostics={runnable:F,programLog:B,vertexShader:{log:Y,prefix:x},fragmentShader:{log:j,prefix:m}})}r.deleteShader(S),r.deleteShader(w),b=new ws(r,p),y=$b(r,p)}let b;this.getUniforms=function(){return b===void 0&&v(this),b};let y;this.getAttributes=function(){return y===void 0&&v(this),y};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=r.getProgramParameter(p,Fb)),C},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Bb++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=w,this}var a_=0,nu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new iu(e),t.set(e,i)),i}},iu=class{constructor(e){this.id=a_++,this.code=e,this.usedTimes=0}};function o_(n){return n===or||n===ba||n===_a}function l_(n,e,t,i,r,s){let a=new ta,o=new nu,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(b){return l.add(b),b===0?"uv":`uv${b}`}function p(b,y,C,A,I,U){let D=A.fog,B=I.geometry,Y=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?A.environment:null,j=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,F=e.get(b.envMap||Y,j),Z=d[b.type],q=i.precision;b.precision!==null&&(q=i.getMaxPrecision(b.precision),q!==b.precision&&Oe("WebGLProgram.getParameters:",b.precision,"not supported, using",q,"instead."));let te=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,fe=te!==void 0?te.length:0,Me=0;B.morphAttributes.position!==void 0&&(Me=1),B.morphAttributes.normal!==void 0&&(Me=2),B.morphAttributes.color!==void 0&&(Me=3);let Ie,J,pe,we;if(Z){let be=yi[Z];Ie=be.vertexShader,J=be.fragmentShader}else{Ie=b.vertexShader,J=b.fragmentShader;let be=o.getVertexShaderStage(b),qe=o.getFragmentShaderStage(b);o.update(b,be,qe),pe=be.id,we=qe.id}let Ce=n.getRenderTarget(),ge=n.state.buffers.depth.getReversed(),Be=I.isInstancedMesh===!0,Tt=I.isBatchedMesh===!0,Le=!!b.map,at=!!b.matcap,dt=!!F,je=dt&&F.isPMREMTexture===!0,Wt=!!b.aoMap,At=!!b.lightMap,Tn=!!b.bumpMap&&b.wireframe===!1,vt=!!b.normalMap,zn=!!b.displacementMap,Xt=!!b.emissiveMap,pn=!!b.metalnessMap,An=!!b.roughnessMap,Rn=b.anisotropy>0,k=b.clearcoat>0,Cn=b.diffuseRoughness>0,St=b.dispersion>0,wt=b.retroreflectivity>0,ce=b.iridescence>0,Dt=b.sheen>0,De=b.transmission>0,Ge=Rn&&!!b.anisotropyMap,R=k&&!!b.clearcoatMap,E=k&&!!b.clearcoatNormalMap,z=k&&!!b.clearcoatRoughnessMap,ne=Cn&&!!b.diffuseRoughnessMap,ee=ce&&!!b.iridescenceMap,oe=ce&&!!b.iridescenceThicknessMap,he=Dt&&!!b.sheenColorMap,K=Dt&&!!b.sheenRoughnessMap,Q=!!b.specularMap,le=!!b.specularColorMap,ye=!!b.specularIntensityMap,P=De&&!!b.transmissionMap,$=De&&!!b.thicknessMap,ie=!!b.gradientMap,ae=!!b.alphaMap,me=b.alphaTest>0,xe=!!b.alphaHash,ke=!!b.extensions,re=kn;b.toneMapped&&(Ce===null||Ce.isXRRenderTarget===!0)&&(re=n.toneMapping);let Xe=je?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Re={shaderID:Z,shaderType:b.type,shaderName:b.name,vertexShader:Ie,fragmentShader:J,defines:b.defines,customVertexShaderID:pe,customFragmentShaderID:we,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:q,batching:Tt,batchingColor:Tt&&I._colorsTexture!==null,instancing:Be,instancingColor:Be&&I.instanceColor!==null,instancingMorph:Be&&I.morphTexture!==null,outputColorSpace:Ce===null?n.outputColorSpace:Ce.isXRRenderTarget===!0?Ce.texture.colorSpace:Ze.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Le,matcap:at,envMap:dt,envMapMode:dt&&F.mapping,envMapPMREM:je,envMapMaxLod:je?Xe.length-1:null,envMapSize:je?Xe[0].width:null,aoMap:Wt,lightMap:At,bumpMap:Tn,normalMap:vt,displacementMap:zn,emissiveMap:Xt,normalMapObjectSpace:vt&&b.normalMapType===ff,normalMapTangentSpace:vt&&b.normalMapType===Bh,packedNormalMap:vt&&b.normalMapType===Bh&&o_(b.normalMap.format),metalnessMap:pn,roughnessMap:An,anisotropy:Rn,anisotropyMap:Ge,clearcoat:k,clearcoatMap:R,clearcoatNormalMap:E,clearcoatRoughnessMap:z,diffuseRoughness:Cn,diffuseRoughnessMap:ne,dispersion:St,retroreflection:wt,iridescence:ce,iridescenceMap:ee,iridescenceThicknessMap:oe,sheen:Dt,sheenColorMap:he,sheenRoughnessMap:K,specularMap:Q,specularColorMap:le,specularIntensityMap:ye,transmission:De,transmissionMap:P,thicknessMap:$,gradientMap:ie,opaque:b.transparent===!1&&b.blending===vs&&b.alphaToCoverage===!1,alphaMap:ae,alphaTest:me,alphaHash:xe,combine:b.combine,mapUv:Le&&f(b.map.channel),aoMapUv:Wt&&f(b.aoMap.channel),lightMapUv:At&&f(b.lightMap.channel),bumpMapUv:Tn&&f(b.bumpMap.channel),normalMapUv:vt&&f(b.normalMap.channel),displacementMapUv:zn&&f(b.displacementMap.channel),emissiveMapUv:Xt&&f(b.emissiveMap.channel),metalnessMapUv:pn&&f(b.metalnessMap.channel),roughnessMapUv:An&&f(b.roughnessMap.channel),anisotropyMapUv:Ge&&f(b.anisotropyMap.channel),clearcoatMapUv:R&&f(b.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&f(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&f(b.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&f(b.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&f(b.iridescenceThicknessMap.channel),sheenColorMapUv:he&&f(b.sheenColorMap.channel),sheenRoughnessMapUv:K&&f(b.sheenRoughnessMap.channel),specularMapUv:Q&&f(b.specularMap.channel),specularColorMapUv:le&&f(b.specularColorMap.channel),specularIntensityMapUv:ye&&f(b.specularIntensityMap.channel),transmissionMapUv:P&&f(b.transmissionMap.channel),thicknessMapUv:$&&f(b.thicknessMap.channel),alphaMapUv:ae&&f(b.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(vt||Rn),vertexNormals:!!B.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!B.attributes.uv&&(Le||ae),fog:!!D,useFog:b.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||B.attributes.normal===void 0&&vt===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ge,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:Me,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(be=>be.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:re,decodeVideoTexture:Le&&b.map.isVideoTexture===!0&&Ze.getTransfer(b.map.colorSpace)===ht,decodeVideoTextureEmissive:Xt&&b.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(b.emissiveMap.colorSpace)===ht,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Dn,flipSided:b.side===on,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:ke&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&b.extensions.multiDraw===!0||Tt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Re.vertexUv1s=l.has(1),Re.vertexUv2s=l.has(2),Re.vertexUv3s=l.has(3),l.clear(),Re}function x(b){let y=[];if(b.shaderID?y.push(b.shaderID):(y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID)),b.defines!==void 0)for(let C in b.defines)y.push(C),y.push(b.defines[C]);return b.isRawShaderMaterial===!1&&(m(y,b),g(y,b)),y.push(b.customProgramCacheKey),y.join()}function m(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapPMREM),b.push(y.envMapMaxLod),b.push(y.envMapSize),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.diffuseRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.numSunLights),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numSunLightShadows),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbeGrids),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function g(b,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function _(b){let y=d[b.type],C;if(y){let A=yi[y];C=Tf.clone(A.uniforms)}else C=b.uniforms;return C}function M(b,y){let C=u.get(y);return C!==void 0?++C.usedTimes:(C=new s_(n,y,b,r),c.push(C),u.set(y,C)),C}function S(b){if(--b.usedTimes===0){let y=c.indexOf(b);c[y]=c[c.length-1],c.pop(),u.delete(b.cacheKey),b.destroy()}}function w(b){o.remove(b)}function v(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:_,acquireProgram:M,releaseProgram:S,releaseShaderCache:w,programs:c,dispose:v}}function c_(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function h_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function qf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Yf(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,x,m,g){let _=n[e];return _===void 0?(_={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},n[e]=_):(_.id=d.id,_.object=d,_.geometry=f,_.material=p,_.materialVariant=a(d),_.groupOrder=x,_.renderOrder=d.renderOrder,_.z=m,_.group=g),e++,_}function l(d,f,p,x,m,g,_){_.reversedDepth===!0&&(m=-m);let M=o(d,f,p,x,m,g);p.transmission>0?i.push(M):p.transparent===!0?r.push(M):t.push(M)}function c(d,f,p,x,m,g){let _=o(d,f,p,x,m,g);p.transmission>0?i.unshift(_):p.transparent===!0?r.unshift(_):t.unshift(_)}function u(d,f){t.length>1&&t.sort(d||h_),i.length>1&&i.sort(f||qf),r.length>1&&r.sort(f||qf)}function h(){for(let d=e,f=n.length;d<f;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:h,sort:u}}function u_(){let n=new WeakMap;function e(i,r){let s=n.get(i),a;return s===void 0?(a=new Yf,n.set(i,[a])):r>=s.length?(a=new Yf,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function d_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new st};break;case"SpotLight":t={position:new V,direction:new V,color:new st,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new st,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new st,groundColor:new st};break;case"RectAreaLight":t={color:new st,position:new V,halfWidth:new V,halfHeight:new V};break}return n[e.id]=t,t}}}function f_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var p_=0;function m_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function g_(n){let e=new d_,t=f_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new V,s=new mt,a=new mt;function o(c){let u=0,h=0,d=0,f=0,p=0,x=0,m=0,g=0,_=0,M=0,S=0,w=0,v=0,b=0,y=0,C=0;c.sort(m_);for(let I=0,U=c.length;I<U;I++){let D=c[I],B=D.color,Y=D.intensity,j=D.distance,F=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===or?F=D.shadow.map.texture:F=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=B.r*Y,h+=B.g*Y,d+=B.b*Y;else if(D.isSunLight){let Z=e.get(D);if(Z.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let q=D.shadow,te=t.get(D);te.shadowIntensity=q.intensity,te.shadowBias=q.bias,te.shadowNormalBias=q.normalBias,te.shadowRadius=q.radius,te.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[p]=te,i.sunShadowMap[p]=F;let fe=q.getViewportCount();for(let Me=0;Me<fe;Me++)i.sunShadowMatrix[x+Me]=q.getMatrix(Me),i.sunShadowCascade[x+Me]=q._cascadeData[Me];x+=fe,p++}i.sun[f]=Z,f++}else if(D.isDirectionalLight){let Z=e.get(D);if(Z.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let q=D.shadow,te=t.get(D);te.shadowIntensity=q.intensity,te.shadowBias=q.bias,te.shadowNormalBias=q.normalBias,te.shadowRadius=q.radius,te.shadowMapSize=q.mapSize,i.directionalShadow[m]=te,i.directionalShadowMap[m]=F,i.directionalShadowMatrix[m]=D.shadow.matrix,w++}i.directional[m]=Z,m++}else if(D.isSpotLight){let Z=e.get(D);Z.position.setFromMatrixPosition(D.matrixWorld),Z.color.copy(B).multiplyScalar(Y),Z.distance=j,Z.coneCos=Math.cos(D.angle),Z.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Z.decay=D.decay,i.spot[_]=Z;let q=D.shadow;if(D.map&&(i.spotLightMap[y]=D.map,y++,q.updateMatrices(D),D.castShadow&&C++),i.spotLightMatrix[_]=q.matrix,D.castShadow){let te=t.get(D);te.shadowIntensity=q.intensity,te.shadowBias=q.bias,te.shadowNormalBias=q.normalBias,te.shadowRadius=q.radius,te.shadowMapSize=q.mapSize,i.spotShadow[_]=te,i.spotShadowMap[_]=F,b++}_++}else if(D.isRectAreaLight){let Z=e.get(D);Z.color.copy(B).multiplyScalar(Y),Z.halfWidth.set(D.width*.5,0,0),Z.halfHeight.set(0,D.height*.5,0),i.rectArea[M]=Z,M++}else if(D.isPointLight){let Z=e.get(D);if(Z.color.copy(D.color).multiplyScalar(D.intensity),Z.distance=D.distance,Z.decay=D.decay,D.castShadow){let q=D.shadow,te=t.get(D);te.shadowIntensity=q.intensity,te.shadowBias=q.bias,te.shadowNormalBias=q.normalBias,te.shadowRadius=q.radius,te.shadowMapSize=q.mapSize,te.shadowCameraNear=q.camera.near,te.shadowCameraFar=q.camera.far,i.pointShadow[g]=te,i.pointShadowMap[g]=F,i.pointShadowMatrix[g]=D.shadow.matrix,v++}i.point[g]=Z,g++}else if(D.isHemisphereLight){let Z=e.get(D);Z.skyColor.copy(D.color).multiplyScalar(Y),Z.groundColor.copy(D.groundColor).multiplyScalar(Y),i.hemi[S]=Z,S++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_e.LTC_FLOAT_1,i.rectAreaLTC2=_e.LTC_FLOAT_2):(i.rectAreaLTC1=_e.LTC_HALF_1,i.rectAreaLTC2=_e.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let A=i.hash;(A.sunLength!==f||A.directionalLength!==m||A.pointLength!==g||A.spotLength!==_||A.rectAreaLength!==M||A.hemiLength!==S||A.numSunShadows!==p||A.numDirectionalShadows!==w||A.numPointShadows!==v||A.numSpotShadows!==b||A.numSpotMaps!==y)&&(i.sun.length=f,i.directional.length=m,i.spot.length=_,i.rectArea.length=M,i.point.length=g,i.hemi.length=S,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=v,i.pointShadowMap.length=v,i.pointShadowMatrix.length=v,i.spotShadow.length=b,i.spotShadowMap.length=b,i.spotLightMatrix.length=b+y-C,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=C,A.sunLength=f,A.directionalLength=m,A.pointLength=g,A.spotLength=_,A.rectAreaLength=M,A.hemiLength=S,A.numSunShadows=p,A.numDirectionalShadows=w,A.numPointShadows=v,A.numSpotShadows=b,A.numSpotMaps=y,i.version=p_++)}function l(c,u){let h=0,d=0,f=0,p=0,x=0,m=0,g=u.matrixWorldInverse;for(let _=0,M=c.length;_<M;_++){let S=c[_];if(S.isSunLight){let w=i.sun[h];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(g),h++}else if(S.isDirectionalLight){let w=i.directional[d];w.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(g),d++}else if(S.isSpotLight){let w=i.spot[p];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(g),p++}else if(S.isRectAreaLight){let w=i.rectArea[x];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(g),a.identity(),s.copy(S.matrixWorld),s.premultiply(g),a.extractRotation(s),w.halfWidth.set(S.width*.5,0,0),w.halfHeight.set(0,S.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(S.isPointLight){let w=i.point[f];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(g),f++}else if(S.isHemisphereLight){let w=i.hemi[m];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function $f(n){let e=new g_(n),t=[],i=[],r=[];function s(h){u.camera=h,t.length=0,i.length=0,r.length=0}function a(h){h.isLightProbeGrid?r.push(h):t.push(h)}function o(h){i.push(h)}function l(){e.setup(t),r.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function x_(n){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new $f(n),e.set(r,[o])):s>=a.length?(o=new $f(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var b_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,__=`uniform sampler2D shadow_pass;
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
}`,M_=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],v_=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Zf=new mt,va=new V,Jh=new V;function S_(n,e,t){let i=new Dr,r=new nt,s=new nt,a=new _t,o=new Ho,l=new Wo,c={},u=t.maxTextureSize,h={[vi]:on,[on]:vi,[Dn]:Dn},d=new hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:b_,fragmentShader:__}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Ln;p.setAttribute("position",new mi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Qt(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ua;let g=this.type;this.render=function(v,b,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||v.length===0)return;this.type===Hd&&(Oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ua);let C=n.getRenderTarget(),A=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),U=n.state;U.setBlending(kr),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let D=g!==this.type;D&&b.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(Y=>Y.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,Y=v.length;B<Y;B++){let j=v[B],F=j.shadow;if(F===void 0){Oe("WebGLShadowMap:",j,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;r.copy(F.mapSize);let Z=F.getFrameExtents();r.multiply(Z),s.copy(F.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/Z.x),r.x=s.x*Z.x,F.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/Z.y),r.y=s.y*Z.y,F.mapSize.y=s.y));let q=n.state.buffers.depth.getReversed();if(F.camera._reversedDepth=q,F.map===null||D===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===Ms){if(j.isPointLight){Oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new bn(r.x,r.y,{format:or,type:Jn,minFilter:an,magFilter:an,generateMipmaps:!1}),F.map.texture.name=j.name+".shadowMap",F.map.depthTexture=new Bi(r.x,r.y,Nn),F.map.depthTexture.name=j.name+".shadowMapDepth",F.map.depthTexture.format=gi,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=bt,F.map.depthTexture.magFilter=bt}else j.isPointLight?(F.map=new wa(r.x),F.map.depthTexture=new aa(r.x,Zn)):(F.map=new bn(r.x,r.y),F.map.depthTexture=new Bi(r.x,r.y,Zn)),F.map.depthTexture.name=j.name+".shadowMap",F.map.depthTexture.format=gi,this.type===ua?(F.map.depthTexture.compareFunction=q?Gh:zh,F.map.depthTexture.minFilter=an,F.map.depthTexture.magFilter=an):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=bt,F.map.depthTexture.magFilter=bt);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==r.x||F.map.height!==r.y)&&F.map.setSize(r.x,r.y);let te=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();j.isPointLight!==!0&&F.updateMatrices(j,y);let fe=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:y.layers;for(let Me=0;Me<te;Me++){let Ie=F.getCamera(Me);if(j.isPointLight){let J=F.camera,pe=F.matrix,we=j.distance||J.far;we!==J.far&&(J.far=we,J.updateProjectionMatrix()),va.setFromMatrixPosition(j.matrixWorld),J.position.copy(va),Jh.copy(J.position),Jh.add(M_[Me]),J.up.copy(v_[Me]),J.lookAt(Jh),J.updateMatrixWorld(),pe.makeTranslation(-va.x,-va.y,-va.z),Zf.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),F._frustum.setFromProjectionMatrix(Zf,J.coordinateSystem,J.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)n.setRenderTarget(F.map,Me),n.clear();else{Me===0&&(n.setRenderTarget(F.map),n.clear());let J=F.getViewport(Me);a.set(s.x*J.x,s.y*J.y,s.x*J.z,s.y*J.w),U.viewport(a)}i=F.getFrustum(Me),S(b,y,Ie,j,fe,this.type)}F.isPointLightShadow!==!0&&this.type===Ms&&_(F,y),F.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(C,A,I)};function _(v,b){let y=e.update(x);d.defines.VSM_SAMPLES!==v.blurSamples&&(d.defines.VSM_SAMPLES=v.blurSamples,f.defines.VSM_SAMPLES=v.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),v.mapPass===null?v.mapPass=new bn(r.x,r.y,{format:or,type:Jn}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),d.uniforms.shadow_pass.value=v.map.depthTexture,d.uniforms.resolution.value.set(v.map.width,v.map.height),d.uniforms.radius.value=v.radius,n.setRenderTarget(v.mapPass),n.clear(),n.renderBufferDirect(b,null,y,d,x,null),f.uniforms.shadow_pass.value=v.mapPass.texture,f.uniforms.resolution.value.set(v.map.width,v.map.height),f.uniforms.radius.value=v.radius,n.setRenderTarget(v.map),n.clear(),n.renderBufferDirect(b,null,y,f,x,null)}function M(v,b,y,C){let A=null,I=y.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(I!==void 0)A=I;else if(A=y.isPointLight===!0?l:o,n.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let U=A.uuid,D=b.uuid,B=c[U];B===void 0&&(B={},c[U]=B);let Y=B[D];Y===void 0&&(Y=A.clone(),B[D]=Y,b.addEventListener("dispose",w)),A=Y}if(A.visible=b.visible,A.wireframe=b.wireframe,C===Ms?A.side=b.shadowSide!==null?b.shadowSide:b.side:A.side=b.shadowSide!==null?b.shadowSide:h[b.side],A.alphaMap=b.alphaMap,A.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,A.map=b.map,A.clipShadows=b.clipShadows,A.clippingPlanes=b.clippingPlanes,A.clipIntersection=b.clipIntersection,A.displacementMap=b.displacementMap,A.displacementScale=b.displacementScale,A.displacementBias=b.displacementBias,A.wireframeLinewidth=b.wireframeLinewidth,A.linewidth=b.linewidth,y.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let U=n.properties.get(A);U.light=y}return A}function S(v,b,y,C,A,I){if(v.visible===!1)return;if(v.layers.test(A)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&I===Ms)&&(!v.frustumCulled||v.intersectsFrustum(i))){v.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,v.matrixWorld);let B=e.update(v),Y=v.material;if(Array.isArray(Y)){let j=B.groups;for(let F=0,Z=j.length;F<Z;F++){let q=j[F],te=Y[q.materialIndex];if(te&&te.visible){let fe=M(v,te,C,I);v.onBeforeShadow(n,v,b,y,B,fe,q),n.renderBufferDirect(y,null,B,fe,v,q),v.onAfterShadow(n,v,b,y,B,fe,q)}}}else if(Y.visible){let j=M(v,Y,C,I);v.onBeforeShadow(n,v,b,y,B,j,null),n.renderBufferDirect(y,null,B,j,v,null),v.onAfterShadow(n,v,b,y,B,j,null)}}let D=v.children;for(let B=0,Y=D.length;B<Y;B++)S(D[B],b,y,C,A,I)}function w(v){v.target.removeEventListener("dispose",w);for(let y in c){let C=c[y],A=v.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function w_(n,e){function t(){let P=!1,$=new _t,ie=null,ae=new _t(0,0,0,0);return{setMask:function(me){ie!==me&&!P&&(n.colorMask(me,me,me,me),ie=me)},setLocked:function(me){P=me},setClear:function(me,xe,ke,re,Xe){Xe===!0&&(me*=re,xe*=re,ke*=re),$.set(me,xe,ke,re),ae.equals($)===!1&&(n.clearColor(me,xe,ke,re),ae.copy($))},reset:function(){P=!1,ie=null,ae.set(-1,0,0,0)}}}function i(){let P=!1,$=!1,ie=null,ae=null,me=null;return{setReversed:function(xe){if($!==xe){let ke=e.get("EXT_clip_control");xe?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),$=xe;let re=me;me=null,this.setClear(re)}},getReversed:function(){return $},setTest:function(xe){xe?ge(n.DEPTH_TEST):Be(n.DEPTH_TEST)},setMask:function(xe){ie!==xe&&!P&&(n.depthMask(xe),ie=xe)},setFunc:function(xe){if($&&(xe=yf[xe]),ae!==xe){switch(xe){case yo:n.depthFunc(n.NEVER);break;case Eo:n.depthFunc(n.ALWAYS);break;case To:n.depthFunc(n.LESS);break;case us:n.depthFunc(n.LEQUAL);break;case Ao:n.depthFunc(n.EQUAL);break;case Ro:n.depthFunc(n.GEQUAL);break;case Co:n.depthFunc(n.GREATER);break;case Po:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ae=xe}},setLocked:function(xe){P=xe},setClear:function(xe){me!==xe&&(me=xe,$&&(xe=1-xe),n.clearDepth(xe))},reset:function(){P=!1,ie=null,ae=null,me=null,$=!1}}}function r(){let P=!1,$=null,ie=null,ae=null,me=null,xe=null,ke=null,re=null,Xe=null;return{setTest:function(Re){P||(Re?ge(n.STENCIL_TEST):Be(n.STENCIL_TEST))},setMask:function(Re){$!==Re&&!P&&(n.stencilMask(Re),$=Re)},setFunc:function(Re,be,qe){(ie!==Re||ae!==be||me!==qe)&&(n.stencilFunc(Re,be,qe),ie=Re,ae=be,me=qe)},setOp:function(Re,be,qe){(xe!==Re||ke!==be||re!==qe)&&(n.stencilOp(Re,be,qe),xe=Re,ke=be,re=qe)},setLocked:function(Re){P=Re},setClear:function(Re){Xe!==Re&&(n.clearStencil(Re),Xe=Re)},reset:function(){P=!1,$=null,ie=null,ae=null,me=null,xe=null,ke=null,re=null,Xe=null}}}let s=new t,a=new i,o=new r,l={},c=new WeakMap,u={},h={},d={},f=new WeakMap,p=[],x=null,m=!1,g=null,_=null,M=null,S=null,w=null,v=null,b=null,y=new st(0,0,0),C=0,A=!1,I=null,U=null,D=null,B=null,Y=null,j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,Z=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(q)[1]),F=Z>=1):q.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),F=Z>=2);let te=null,fe={},Me=n.getParameter(n.SCISSOR_BOX),Ie=n.getParameter(n.VIEWPORT),J=new _t().fromArray(Me),pe=new _t().fromArray(Ie);function we(P,$,ie,ae){let me=new Uint8Array(4),xe=n.createTexture();n.bindTexture(P,xe),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ke=0;ke<ie;ke++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D($,0,n.RGBA,1,1,ae,0,n.RGBA,n.UNSIGNED_BYTE,me):n.texImage2D($+ke,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,me);return xe}let Ce={};Ce[n.TEXTURE_2D]=we(n.TEXTURE_2D,n.TEXTURE_2D,1),Ce[n.TEXTURE_CUBE_MAP]=we(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ce[n.TEXTURE_2D_ARRAY]=we(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ce[n.TEXTURE_3D]=we(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ge(n.DEPTH_TEST),a.setFunc(us),vt(!1),zn(gh),ge(n.CULL_FACE),At(kr);function ge(P){u[P]!==!0&&(n.enable(P),u[P]=!0)}function Be(P){u[P]!==!1&&(n.disable(P),u[P]=!1)}function Tt(P,$){return P===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===$&&d[n.READ_FRAMEBUFFER]===$?!1:(n.bindFramebuffer(n.FRAMEBUFFER,$),d[n.DRAW_FRAMEBUFFER]=$,d[n.READ_FRAMEBUFFER]=$,!0):d[P]===$?!1:(n.bindFramebuffer(P,$),d[P]=$,!0)}function Le(P){return P===n.FRAMEBUFFER&&(P=n.DRAW_FRAMEBUFFER),d[P]||null}function at(P,$){let ie=p,ae=!1;if(P){ie=f.get($),ie===void 0&&(ie=[],f.set($,ie));let me=P.textures;if(ie.length!==me.length||ie[0]!==n.COLOR_ATTACHMENT0){for(let xe=0,ke=me.length;xe<ke;xe++)ie[xe]=n.COLOR_ATTACHMENT0+xe;ie.length=me.length,ae=!0}}else ie[0]!==n.BACK&&(ie[0]=n.BACK,ae=!0);ae&&n.drawBuffers(ie)}function dt(P){return x!==P?(n.useProgram(P),x=P,!0):!1}let je={[Nr]:n.FUNC_ADD,[Xd]:n.FUNC_SUBTRACT,[qd]:n.FUNC_REVERSE_SUBTRACT};je[Yd]=n.MIN,je[$d]=n.MAX;let Wt={[Zd]:n.ZERO,[Jd]:n.ONE,[Kd]:n.SRC_COLOR,[Mh]:n.SRC_ALPHA,[rf]:n.SRC_ALPHA_SATURATE,[tf]:n.DST_COLOR,[Qd]:n.DST_ALPHA,[jd]:n.ONE_MINUS_SRC_COLOR,[vh]:n.ONE_MINUS_SRC_ALPHA,[nf]:n.ONE_MINUS_DST_COLOR,[ef]:n.ONE_MINUS_DST_ALPHA,[sf]:n.CONSTANT_COLOR,[af]:n.ONE_MINUS_CONSTANT_COLOR,[of]:n.CONSTANT_ALPHA,[lf]:n.ONE_MINUS_CONSTANT_ALPHA};function At(P,$,ie,ae,me,xe,ke,re,Xe,Re){if(P===kr){m===!0&&(Be(n.BLEND),m=!1);return}if(m===!1&&(ge(n.BLEND),m=!0),P!==Wd){if(P!==g||Re!==A){if((_!==Nr||w!==Nr)&&(n.blendEquation(n.FUNC_ADD),_=Nr,w=Nr),Re)switch(P){case vs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xh:n.blendFunc(n.ONE,n.ONE);break;case bh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case _h:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ne("WebGLState: Invalid blending: ",P);break}else switch(P){case vs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case bh:Ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _h:Ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ne("WebGLState: Invalid blending: ",P);break}M=null,S=null,v=null,b=null,y.set(0,0,0),C=0,g=P,A=Re}return}me=me||$,xe=xe||ie,ke=ke||ae,($!==_||me!==w)&&(n.blendEquationSeparate(je[$],je[me]),_=$,w=me),(ie!==M||ae!==S||xe!==v||ke!==b)&&(n.blendFuncSeparate(Wt[ie],Wt[ae],Wt[xe],Wt[ke]),M=ie,S=ae,v=xe,b=ke),(re.equals(y)===!1||Xe!==C)&&(n.blendColor(re.r,re.g,re.b,Xe),y.copy(re),C=Xe),g=P,A=!1}function Tn(P,$){P.side===Dn?Be(n.CULL_FACE):ge(n.CULL_FACE);let ie=P.side===on;$&&(ie=!ie),vt(ie),P.blending===vs&&P.transparent===!1?At(kr):At(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),s.setMask(P.colorWrite);let ae=P.stencilWrite;o.setTest(ae),ae&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),pn(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?ge(n.SAMPLE_ALPHA_TO_COVERAGE):Be(n.SAMPLE_ALPHA_TO_COVERAGE)}function vt(P){I!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),I=P)}function zn(P){P!==Gd?(ge(n.CULL_FACE),P!==U&&(P===gh?n.cullFace(n.BACK):P===Vd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Be(n.CULL_FACE),U=P}function Xt(P){P!==D&&(F&&n.lineWidth(P),D=P)}function pn(P,$,ie){P?(ge(n.POLYGON_OFFSET_FILL),(B!==$||Y!==ie)&&(B=$,Y=ie,a.getReversed()&&($=-$,ie=-ie),n.polygonOffset($,ie))):Be(n.POLYGON_OFFSET_FILL)}function An(P){P?ge(n.SCISSOR_TEST):Be(n.SCISSOR_TEST)}function Rn(P){P===void 0&&(P=n.TEXTURE0+j-1),te!==P&&(n.activeTexture(P),te=P)}function k(P,$,ie){ie===void 0&&(te===null?ie=n.TEXTURE0+j-1:ie=te);let ae=fe[ie];ae===void 0&&(ae={type:void 0,texture:void 0},fe[ie]=ae),(ae.type!==P||ae.texture!==$)&&(te!==ie&&(n.activeTexture(ie),te=ie),n.bindTexture(P,$||Ce[P]),ae.type=P,ae.texture=$)}function Cn(){let P=fe[te];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function St(){try{n.compressedTexImage2D(...arguments)}catch(P){Ne("WebGLState:",P)}}function wt(){try{n.compressedTexImage3D(...arguments)}catch(P){Ne("WebGLState:",P)}}function ce(){try{n.texSubImage2D(...arguments)}catch(P){Ne("WebGLState:",P)}}function Dt(){try{n.texSubImage3D(...arguments)}catch(P){Ne("WebGLState:",P)}}function De(){try{n.compressedTexSubImage2D(...arguments)}catch(P){Ne("WebGLState:",P)}}function Ge(){try{n.compressedTexSubImage3D(...arguments)}catch(P){Ne("WebGLState:",P)}}function R(){try{n.texStorage2D(...arguments)}catch(P){Ne("WebGLState:",P)}}function E(){try{n.texStorage3D(...arguments)}catch(P){Ne("WebGLState:",P)}}function z(){try{n.texImage2D(...arguments)}catch(P){Ne("WebGLState:",P)}}function ne(){try{n.texImage3D(...arguments)}catch(P){Ne("WebGLState:",P)}}function ee(P){return h[P]!==void 0?h[P]:n.getParameter(P)}function oe(P,$){h[P]!==$&&(n.pixelStorei(P,$),h[P]=$)}function he(P){J.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),J.copy(P))}function K(P){pe.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),pe.copy(P))}function Q(P,$){let ie=c.get($);ie===void 0&&(ie=new WeakMap,c.set($,ie));let ae=ie.get(P);ae===void 0&&(ae=n.getUniformBlockIndex($,P.name),n.uniformBlockBinding($,ae,ae),ie.set(P,ae))}function le(P,$,ie){let me=c.get($).get(P);l[me]!==ie&&(n.bindBufferBase(n.UNIFORM_BUFFER,me,ie),l[me]=ie)}function ye(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},te=null,fe={},d={},l={},f=new WeakMap,p=[],x=null,m=!1,g=null,_=null,M=null,S=null,w=null,v=null,b=null,y=new st(0,0,0),C=0,A=!1,I=null,U=null,D=null,B=null,Y=null,J.set(0,0,n.canvas.width,n.canvas.height),pe.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ge,disable:Be,bindFramebuffer:Tt,getBoundFramebuffer:Le,drawBuffers:at,useProgram:dt,setBlending:At,setMaterial:Tn,setFlipSided:vt,setCullFace:zn,setLineWidth:Xt,setPolygonOffset:pn,setScissorTest:An,activeTexture:Rn,bindTexture:k,unbindTexture:Cn,compressedTexImage2D:St,compressedTexImage3D:wt,texImage2D:z,texImage3D:ne,pixelStorei:oe,getParameter:ee,updateUBOMapping:Q,uniformBlockBinding:le,texStorage2D:R,texStorage3D:E,texSubImage2D:ce,texSubImage3D:Dt,compressedTexSubImage2D:De,compressedTexSubImage3D:Ge,scissor:he,viewport:K,reset:ye}}function y_(n,e,t,i,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new nt,u=new WeakMap,h=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(R=>p.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,E){return m?new OffscreenCanvas(R,E):ea("canvas")}function _(R,E,z){let ne=1,ee=Ge(R);if((ee.width>z||ee.height>z)&&(ne=z/Math.max(ee.width,ee.height)),ne<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let oe=Math.floor(ne*ee.width),he=Math.floor(ne*ee.height);d===void 0&&(d=g(oe,he));let K=E?g(oe,he):d;return K.width=oe,K.height=he,K.getContext("2d").drawImage(R,0,0,oe,he),Oe("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+oe+"x"+he+")."),K}else return"data"in R&&Oe("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),R;return R}function M(R){return R.type===Nn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function S(R){n.generateMipmap(R)}function w(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(R,E,z,ne,ee,oe=!1){if(R!==null){if(n[R]!==void 0)return n[R];Oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let he;ne&&(he=e.get("EXT_texture_norm16"),he||Oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=E;if(E===n.RED&&(z===n.FLOAT&&(K=n.R32F),z===n.HALF_FLOAT&&(K=n.R16F),z===n.UNSIGNED_BYTE&&(K=n.R8),z===n.UNSIGNED_SHORT&&he&&(K=he.R16_EXT),z===n.SHORT&&he&&(K=he.R16_SNORM_EXT)),E===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(K=n.R8UI),z===n.UNSIGNED_SHORT&&(K=n.R16UI),z===n.UNSIGNED_INT&&(K=n.R32UI),z===n.BYTE&&(K=n.R8I),z===n.SHORT&&(K=n.R16I),z===n.INT&&(K=n.R32I)),E===n.RG&&(z===n.FLOAT&&(K=n.RG32F),z===n.HALF_FLOAT&&(K=n.RG16F),z===n.UNSIGNED_BYTE&&(K=n.RG8),z===n.UNSIGNED_SHORT&&he&&(K=he.RG16_EXT),z===n.SHORT&&he&&(K=he.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(K=n.RG8UI),z===n.UNSIGNED_SHORT&&(K=n.RG16UI),z===n.UNSIGNED_INT&&(K=n.RG32UI),z===n.BYTE&&(K=n.RG8I),z===n.SHORT&&(K=n.RG16I),z===n.INT&&(K=n.RG32I)),E===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(K=n.RGB8UI),z===n.UNSIGNED_SHORT&&(K=n.RGB16UI),z===n.UNSIGNED_INT&&(K=n.RGB32UI),z===n.BYTE&&(K=n.RGB8I),z===n.SHORT&&(K=n.RGB16I),z===n.INT&&(K=n.RGB32I)),E===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),z===n.UNSIGNED_INT&&(K=n.RGBA32UI),z===n.BYTE&&(K=n.RGBA8I),z===n.SHORT&&(K=n.RGBA16I),z===n.INT&&(K=n.RGBA32I)),E===n.RGB&&(z===n.UNSIGNED_SHORT&&he&&(K=he.RGB16_EXT),z===n.SHORT&&he&&(K=he.RGB16_SNORM_EXT),z===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),E===n.RGBA){let Q=oe?js:Ze.getTransfer(ee);z===n.FLOAT&&(K=n.RGBA32F),z===n.HALF_FLOAT&&(K=n.RGBA16F),z===n.UNSIGNED_BYTE&&(K=Q===ht?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT&&he&&(K=he.RGBA16_EXT),z===n.SHORT&&he&&(K=he.RGBA16_SNORM_EXT),z===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function b(R,E){let z;return R?E===null||E===Zn||E===Or?z=n.DEPTH24_STENCIL8:E===Nn?z=n.DEPTH32F_STENCIL8:E===Ss&&(z=n.DEPTH24_STENCIL8,Oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Zn||E===Or?z=n.DEPTH_COMPONENT24:E===Nn?z=n.DEPTH_COMPONENT32F:E===Ss&&(z=n.DEPTH_COMPONENT16),z}function y(R,E){return M(R)===!0||R.isFramebufferTexture&&R.minFilter!==bt&&R.minFilter!==an?Math.log2(Math.max(E.width,E.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?E.mipmaps.length:1}function C(R){let E=new WeakRef(R);i.get(R).__ref=E,p.add(E),x.register(R,E,E)}function A(R){let E=i.get(R).__ref;E!==void 0&&(p.delete(E),x.unregister(E))}function I(R){D(R.target)}function U(R){B(R.target)}function D(R){R.removeEventListener("dispose",I),A(R),j(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&h.delete(R)}function B(R){R.removeEventListener("dispose",U),A(R),Z(R)}function Y(){for(let R of p){let E=R.deref();E!==void 0&&(E.isRenderTarget===!0?B(E):D(E))}p.clear(),h.clear()}function j(R){let E=i.get(R);if(E.__webglInit===void 0)return;let z=R.source,ne=f.get(z);if(ne){let ee=ne[E.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&F(R),Object.keys(ne).length===0&&f.delete(z)}i.remove(R)}function F(R){let E=i.get(R);n.deleteTexture(E.__webglTexture);let z=R.source,ne=f.get(z);delete ne[E.__cacheKey],a.memory.textures--}function Z(R){let E=i.get(R);E.__depthDisposeCallback&&E.__depthDisposeCallback();let z=R.depthTexture;if(z&&z.renderTarget===R&&D(z),R.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(E.__webglFramebuffer[ee]))for(let oe=0;oe<E.__webglFramebuffer[ee].length;oe++)n.deleteFramebuffer(E.__webglFramebuffer[ee][oe]);else n.deleteFramebuffer(E.__webglFramebuffer[ee]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[ee])}else{if(Array.isArray(E.__webglFramebuffer))for(let ee=0;ee<E.__webglFramebuffer.length;ee++)n.deleteFramebuffer(E.__webglFramebuffer[ee]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ee=0;ee<E.__webglColorRenderbuffer.length;ee++)E.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[ee]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let ne=R.textures;for(let ee=0,oe=ne.length;ee<oe;ee++){let he=i.get(ne[ee]);he.__webglTexture&&(n.deleteTexture(he.__webglTexture),a.memory.textures--),i.remove(ne[ee])}i.remove(R)}let q=0;function te(){q=0}function fe(){return q}function Me(R){q=R}function Ie(){let R=q;return R>=r.maxTextures&&Oe("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+r.maxTextures),q+=1,R}function J(R){let E=[];return E.push(R.wrapS),E.push(R.wrapT),E.push(R.wrapR||0),E.push(R.magFilter),E.push(R.minFilter),E.push(R.anisotropy),E.push(R.internalFormat),E.push(R.format),E.push(R.type),E.push(R.generateMipmaps),E.push(R.mipmapsAutoUpdate),E.push(R.premultiplyAlpha),E.push(R.flipY),E.push(R.unpackAlignment),E.push(R.colorSpace),E.join()}function pe(R,E){let z=i.get(R);if(R.isVideoTexture&&Dt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&z.__version!==R.version){let ne=R.image;if(ne===null)Oe("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)Oe("WebGLRenderer: Texture marked for update but image is incomplete");else{At(z,R,E);return}}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+E)}function we(R,E){let z=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){At(z,R,E);return}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+E)}function Ce(R,E){let z=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){At(z,R,E);return}t.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+E)}function ge(R,E){let z=i.get(R);if(R.version>0&&z.__version!==R.version){Tn(z,R,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+E)}let Be={[Io]:n.REPEAT,[fi]:n.CLAMP_TO_EDGE,[Lo]:n.MIRRORED_REPEAT},Tt={[bt]:n.NEAREST,[nl]:n.NEAREST_MIPMAP_NEAREST,[Ih]:n.NEAREST_MIPMAP_LINEAR,[an]:n.LINEAR,[uf]:n.LINEAR_MIPMAP_NEAREST,[Ur]:n.LINEAR_MIPMAP_LINEAR},Le={[mf]:n.NEVER,[Vh]:n.ALWAYS,[gf]:n.LESS,[zh]:n.LEQUAL,[xf]:n.EQUAL,[Gh]:n.GEQUAL,[bf]:n.GREATER,[_f]:n.NOTEQUAL};function at(R,E){let z=E.magFilter,ne=E.minFilter;if(E.type===Nn&&E.format!==gi&&E.format!==Si&&e.has("OES_texture_float_linear")===!1&&((z!==bt||ne!==bt&&ne!==nl)&&pi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=bt,ne=ne!==bt&&ne!==an&&E.mipmaps.length>0?nl:bt),n.texParameteri(R,n.TEXTURE_WRAP_S,Be[E.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,Be[E.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,Be[E.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,Tt[z]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,Tt[ne]),E.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Le[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===bt||E.minFilter!==Ih&&E.minFilter!==Ur||E.type===Nn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function dt(R,E){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,E.addEventListener("dispose",I),C(E));let ne=E.source,ee=f.get(ne);ee===void 0&&(ee={},f.set(ne,ee));let oe=J(E);if(oe!==R.__cacheKey){ee[oe]===void 0&&(ee[oe]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,z=!0),ee[oe].usedTimes++;let he=ee[R.__cacheKey];he!==void 0&&(ee[R.__cacheKey].usedTimes--,he.usedTimes===0&&F(E)),R.__cacheKey=oe,R.__webglTexture=ee[oe].texture}return z}function je(R,E,z){return Math.floor(Math.floor(R/z)/E)}function Wt(R,E,z,ne){let oe=R.updateRanges;if(oe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,z,ne,E.data);else{oe.sort((ye,P)=>ye.start-P.start);let he=0;for(let ye=1;ye<oe.length;ye++){let P=oe[he],$=oe[ye],ie=P.start+P.count,ae=je($.start,E.width,4),me=je(P.start,E.width,4);$.start<=ie+1&&ae===me&&je($.start+$.count-1,E.width,4)===ae?P.count=Math.max(P.count,$.start+$.count-P.start):(++he,oe[he]=$)}oe.length=he+1;let K=t.getParameter(n.UNPACK_ROW_LENGTH),Q=t.getParameter(n.UNPACK_SKIP_PIXELS),le=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let ye=0,P=oe.length;ye<P;ye++){let $=oe[ye],ie=Math.floor($.start/4),ae=Math.ceil($.count/4),me=ie%E.width,xe=Math.floor(ie/E.width),ke=ae,re=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,me),t.pixelStorei(n.UNPACK_SKIP_ROWS,xe),t.texSubImage2D(n.TEXTURE_2D,0,me,xe,ke,re,z,ne,E.data)}R.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,K),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(n.UNPACK_SKIP_ROWS,le)}}function At(R,E,z){let ne=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ne=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ne=n.TEXTURE_3D);let ee=dt(R,E),oe=E.source;t.bindTexture(ne,R.__webglTexture,n.TEXTURE0+z);let he=i.get(oe);if(oe.version!==he.__version||ee===!0){if(t.activeTexture(n.TEXTURE0+z),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let re=Ze.getPrimaries(Ze.workingColorSpace),Xe=E.colorSpace===Gi?null:Ze.getPrimaries(E.colorSpace),Re=E.colorSpace===Gi||re===Xe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re)}t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let Q=_(E.image,!1,r.maxTextureSize);Q=De(E,Q);let le=s.convert(E.format,E.colorSpace),ye=s.convert(E.type),P=v(E.internalFormat,le,ye,E.normalized,E.colorSpace,E.isVideoTexture);at(ne,E);let $,ie=E.mipmaps,ae=E.isVideoTexture!==!0,me=he.__version===void 0||ee===!0,xe=oe.dataReady,ke=y(E,Q);if(E.isDepthTexture)P=b(E.format===Si,E.type),me&&(ae?t.texStorage2D(n.TEXTURE_2D,1,P,Q.width,Q.height):t.texImage2D(n.TEXTURE_2D,0,P,Q.width,Q.height,0,le,ye,null));else if(E.isDataTexture)if(ie.length>0){ae&&me&&t.texStorage2D(n.TEXTURE_2D,ke,P,ie[0].width,ie[0].height);for(let re=0,Xe=ie.length;re<Xe;re++)$=ie[re],ae?xe&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,$.width,$.height,le,ye,$.data):t.texImage2D(n.TEXTURE_2D,re,P,$.width,$.height,0,le,ye,$.data);E.generateMipmaps=!1}else ae?(me&&t.texStorage2D(n.TEXTURE_2D,ke,P,Q.width,Q.height),xe&&Wt(E,Q,le,ye)):t.texImage2D(n.TEXTURE_2D,0,P,Q.width,Q.height,0,le,ye,Q.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ae&&me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ke,P,ie[0].width,ie[0].height,Q.depth);for(let re=0,Xe=ie.length;re<Xe;re++)if($=ie[re],E.format!==Mn)if(le!==null)if(ae){if(xe)if(E.layerUpdates.size>0){let Re=$h($.width,$.height,E.format,E.type);for(let be of E.layerUpdates){let qe=$.data.subarray(be*Re/$.data.BYTES_PER_ELEMENT,(be+1)*Re/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,be,$.width,$.height,1,le,qe)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,$.width,$.height,Q.depth,le,$.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,re,P,$.width,$.height,Q.depth,0,$.data,0,0);else Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?xe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,$.width,$.height,Q.depth,le,ye,$.data):t.texImage3D(n.TEXTURE_2D_ARRAY,re,P,$.width,$.height,Q.depth,0,le,ye,$.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ae&&me&&t.texStorage2D(n.TEXTURE_2D,ke,P,ie[0].width,ie[0].height);for(let re=0,Xe=ie.length;re<Xe;re++)$=ie[re],E.format!==Mn?le!==null?ae?xe&&t.compressedTexSubImage2D(n.TEXTURE_2D,re,0,0,$.width,$.height,le,$.data):t.compressedTexImage2D(n.TEXTURE_2D,re,P,$.width,$.height,0,$.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?xe&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,$.width,$.height,le,ye,$.data):t.texImage2D(n.TEXTURE_2D,re,P,$.width,$.height,0,le,ye,$.data)}else if(E.isDataArrayTexture)if(ae){if(me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ke,P,Q.width,Q.height,Q.depth),xe)if(E.layerUpdates.size>0){let re=$h(Q.width,Q.height,E.format,E.type);for(let Xe of E.layerUpdates){let Re=Q.data.subarray(Xe*re/Q.data.BYTES_PER_ELEMENT,(Xe+1)*re/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Xe,Q.width,Q.height,1,le,ye,Re)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,le,ye,Q.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,P,Q.width,Q.height,Q.depth,0,le,ye,Q.data);else if(E.isData3DTexture)ae?(me&&t.texStorage3D(n.TEXTURE_3D,ke,P,Q.width,Q.height,Q.depth),xe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,le,ye,Q.data)):t.texImage3D(n.TEXTURE_3D,0,P,Q.width,Q.height,Q.depth,0,le,ye,Q.data);else if(E.isFramebufferTexture){if(me)if(ae)t.texStorage2D(n.TEXTURE_2D,ke,P,Q.width,Q.height);else{let re=Q.width,Xe=Q.height;for(let Re=0;Re<ke;Re++)t.texImage2D(n.TEXTURE_2D,Re,P,re,Xe,0,le,ye,null),re>>=1,Xe>>=1}}else if(E.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let re=n.canvas;if(re.getAttribute("content")!=="drawable"&&re.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==re){re.appendChild(Q),h.add(E),re.onpaint=qe=>{let Pt=qe.changedElements;for(let Gn of h)Pt.includes(Gn.image)&&(Gn.needsUpdate=!0)},re.requestPaint();return}let Xe;try{Xe=re.getElementImageDefaultSize(Q)}catch(qe){if(qe.name!=="InvalidStateError")throw qe;re.requestPaint();return}let Re=Math.ceil(Xe.width),be=Math.ceil(Xe.height);if(Re===0||be===0)return;(me||R.__width!==Re||R.__height!==be)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Re,be,0,n.RGBA,n.UNSIGNED_BYTE,null),R.__width=Re,R.__height=be),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Q,{width:Re,height:be}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ie.length>0){if(ae&&me){let re=Ge(ie[0]);t.texStorage2D(n.TEXTURE_2D,ke,P,re.width,re.height)}for(let re=0,Xe=ie.length;re<Xe;re++)$=ie[re],ae?xe&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,le,ye,$):t.texImage2D(n.TEXTURE_2D,re,P,le,ye,$);E.generateMipmaps=!1}else if(ae){if(me){let re=Ge(Q);t.texStorage2D(n.TEXTURE_2D,ke,P,re.width,re.height)}xe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,le,ye,Q)}else t.texImage2D(n.TEXTURE_2D,0,P,le,ye,Q);M(E)&&E.mipmapsAutoUpdate===!0&&S(ne),he.__version=oe.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function Tn(R,E,z){if(E.image.length!==6)return;let ne=dt(R,E),ee=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+z);let oe=i.get(ee);if(ee.version!==oe.__version||ne===!0){t.activeTexture(n.TEXTURE0+z);let he=Ze.getPrimaries(Ze.workingColorSpace),K=E.colorSpace===Gi?null:Ze.getPrimaries(E.colorSpace),Q=E.colorSpace===Gi||he===K?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let le=E.isCompressedTexture||E.image[0].isCompressedTexture,ye=E.image[0]&&E.image[0].isDataTexture,P=[];for(let be=0;be<6;be++)!le&&!ye?P[be]=_(E.image[be],!0,r.maxCubemapSize):P[be]=ye?E.image[be].image:E.image[be],P[be]=De(E,P[be]);let $=P[0],ie=s.convert(E.format,E.colorSpace),ae=s.convert(E.type),me=v(E.internalFormat,ie,ae,E.normalized,E.colorSpace),xe=E.isVideoTexture!==!0,ke=oe.__version===void 0||ne===!0,re=ee.dataReady,Xe=y(E,$);at(n.TEXTURE_CUBE_MAP,E);let Re;if(E.isDepthTexture){if(me=b(E.format===Si,E.type),ke)if(xe)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,me,$.width,$.height);else for(let be=0;be<6;be++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,me,$.width,$.height,0,ie,ae,null)}else if(le){xe&&ke&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Xe,me,$.width,$.height);for(let be=0;be<6;be++){Re=P[be].mipmaps;for(let qe=0;qe<Re.length;qe++){let Pt=Re[qe];E.format!==Mn?ie!==null?xe?re&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,qe,0,0,Pt.width,Pt.height,ie,Pt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,qe,me,Pt.width,Pt.height,0,Pt.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xe?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,qe,0,0,Pt.width,Pt.height,ie,ae,Pt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,qe,me,Pt.width,Pt.height,0,ie,ae,Pt.data)}}}else{if(Re=E.mipmaps,xe&&ke){Re.length>0&&Xe++;let be=Ge(P[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Xe,me,be.width,be.height)}for(let be=0;be<6;be++)if(ye){xe?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,P[be].width,P[be].height,ie,ae,P[be].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,me,P[be].width,P[be].height,0,ie,ae,P[be].data);for(let qe=0;qe<Re.length;qe++){let Gn=Re[qe].image[be].image;xe?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,qe+1,0,0,Gn.width,Gn.height,ie,ae,Gn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,qe+1,me,Gn.width,Gn.height,0,ie,ae,Gn.data)}}else{xe?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,ie,ae,P[be]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,me,ie,ae,P[be]);for(let qe=0;qe<Re.length;qe++){let Pt=Re[qe];xe?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,qe+1,0,0,ie,ae,Pt.image[be]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,qe+1,me,ie,ae,Pt.image[be])}}}M(E)&&E.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),oe.__version=ee.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function vt(R,E,z,ne,ee,oe){let he=s.convert(z.format,z.colorSpace),K=s.convert(z.type),Q=v(z.internalFormat,he,K,z.normalized,z.colorSpace),le=i.get(E),ye=i.get(z);if(ye.__renderTarget=E,!le.__hasExternalTextures){let P=Math.max(1,E.width>>oe),$=Math.max(1,E.height>>oe);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,oe,Q,P,$,E.depth,0,he,K,null):t.texImage2D(ee,oe,Q,P,$,0,he,K,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),ce(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ne,ee,ye.__webglTexture,0,wt(E)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ne,ee,ye.__webglTexture,oe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function zn(R,E,z){if(n.bindRenderbuffer(n.RENDERBUFFER,R),E.depthBuffer){let ne=E.depthTexture,ee=ne&&ne.isDepthTexture?ne.type:null,oe=b(E.stencilBuffer,ee),he=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ce(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,wt(E),oe,E.width,E.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,wt(E),oe,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,oe,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,R)}else{let ne=E.textures;for(let ee=0;ee<ne.length;ee++){let oe=ne[ee],he=s.convert(oe.format,oe.colorSpace),K=s.convert(oe.type),Q=v(oe.internalFormat,he,K,oe.normalized,oe.colorSpace);ce(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,wt(E),Q,E.width,E.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,wt(E),Q,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Q,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Xt(R,E,z){let ne=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=i.get(E.depthTexture);ee.__renderTarget=E;let oe=ne?E.depthTexture.image[0]:E.depthTexture.image;(!ee.__webglTexture||oe.width!==E.width||oe.height!==E.height)&&(oe.width=E.width,oe.height=E.height,E.depthTexture.needsUpdate=!0),ne?ge(E.depthTexture,0):pe(E.depthTexture,0);let he=ee.__webglTexture,K=wt(E),Q=ne?n.TEXTURE_CUBE_MAP_POSITIVE_X+z:n.TEXTURE_2D,le=E.depthTexture.format===Si?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===gi)ce(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,Q,he,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,le,Q,he,0);else if(E.depthTexture.format===Si)ce(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,Q,he,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,le,Q,he,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pn(R){let E=i.get(R),z=R.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==R.depthTexture){let ne=R.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ne){let ee=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ne.removeEventListener("dispose",ee)};ne.addEventListener("dispose",ee),E.__depthDisposeCallback=ee}E.__boundDepthTexture=ne}if(R.depthTexture&&!E.__autoAllocateDepthBuffer)if(z)for(let ne=0;ne<6;ne++)Xt(E.__webglFramebuffer[ne],R,ne);else R.texture.mipmaps.length>0?Xt(E.__webglFramebuffer[0],R,0):Xt(E.__webglFramebuffer,R,0);else if(z){E.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[ne]),E.__webglDepthbuffer[ne]===void 0)E.__webglDepthbuffer[ne]=n.createRenderbuffer(),zn(E.__webglDepthbuffer[ne],R,!1);else{let ee=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=E.__webglDepthbuffer[ne];n.bindRenderbuffer(n.RENDERBUFFER,oe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,oe)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),zn(E.__webglDepthbuffer,R,!1);else{let ee=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,oe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,oe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function An(R,E,z){let ne=i.get(R);E!==void 0&&vt(ne.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&pn(R)}function Rn(R){let E=R.texture,z=i.get(R),ne=i.get(E);R.addEventListener("dispose",U),C(R);let ee=R.textures,oe=R.isWebGLCubeRenderTarget===!0,he=ee.length>1;if(he||(ne.__webglTexture===void 0&&(ne.__webglTexture=n.createTexture()),ne.__version=E.version,a.memory.textures++),oe){z.__webglFramebuffer=[];for(let K=0;K<6;K++)if(E.mipmaps.length>0){z.__webglFramebuffer[K]=[];for(let Q=0;Q<E.mipmaps.length;Q++)z.__webglFramebuffer[K][Q]=n.createFramebuffer()}else z.__webglFramebuffer[K]=n.createFramebuffer()}else{if(E.mipmaps.length>0){z.__webglFramebuffer=[];for(let K=0;K<E.mipmaps.length;K++)z.__webglFramebuffer[K]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(he)for(let K=0,Q=ee.length;K<Q;K++){let le=i.get(ee[K]);le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&ce(R)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let K=0;K<ee.length;K++){let Q=ee[K];z.__webglColorRenderbuffer[K]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[K]);let le=s.convert(Q.format,Q.colorSpace),ye=s.convert(Q.type),P=v(Q.internalFormat,le,ye,Q.normalized,Q.colorSpace,R.isXRRenderTarget===!0),$=wt(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,$,P,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.RENDERBUFFER,z.__webglColorRenderbuffer[K])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),zn(z.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(oe){t.bindTexture(n.TEXTURE_CUBE_MAP,ne.__webglTexture),at(n.TEXTURE_CUBE_MAP,E);for(let K=0;K<6;K++)if(E.mipmaps.length>0)for(let Q=0;Q<E.mipmaps.length;Q++)vt(z.__webglFramebuffer[K][Q],R,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Q);else vt(z.__webglFramebuffer[K],R,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);M(E)?S(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(he){for(let K=0,Q=ee.length;K<Q;K++){let le=ee[K],ye=i.get(le),P=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(P=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(P,ye.__webglTexture),at(P,le),vt(z.__webglFramebuffer,R,le,n.COLOR_ATTACHMENT0+K,P,0),M(le)&&S(P)}t.unbindTexture()}else{let K=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(K=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(K,ne.__webglTexture),at(K,E),E.mipmaps.length>0)for(let Q=0;Q<E.mipmaps.length;Q++)vt(z.__webglFramebuffer[Q],R,E,n.COLOR_ATTACHMENT0,K,Q);else vt(z.__webglFramebuffer,R,E,n.COLOR_ATTACHMENT0,K,0);M(E)?S(K):E.mipmaps.length>0&&n.texParameteri(K,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&pn(R)}function k(R){let E=R.textures;for(let z=0,ne=E.length;z<ne;z++){let ee=E[z];if(M(ee)&&ee.mipmapsAutoUpdate===!0){let oe=w(R),he=i.get(ee).__webglTexture;t.bindTexture(oe,he),S(oe),t.unbindTexture()}}}let Cn=[];function St(R){if(R.samples>0){if(ce(R)===!1){let E=R.textures,z=R.width,ne=R.height,ee=n.COLOR_BUFFER_BIT,oe=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=i.get(R),K=E.length>1;if(K)for(let le=0;le<E.length;le++)t.bindFramebuffer(n.FRAMEBUFFER,he.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,he.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,he.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let le=0;le<E.length;le++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),K){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,he.__webglColorRenderbuffer[le]);let ye=i.get(E[le]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ye,0)}n.blitFramebuffer(0,0,z,ne,0,0,z,ne,ee,n.NEAREST),l===!0&&(Cn.length=0,Cn.push(n.COLOR_ATTACHMENT0+le),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Cn.push(oe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Cn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),K)for(let le=0;le<E.length;le++){t.bindFramebuffer(n.FRAMEBUFFER,he.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.RENDERBUFFER,he.__webglColorRenderbuffer[le]);let ye=i.get(E[le]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,he.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.TEXTURE_2D,ye,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let E=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function wt(R){return Math.min(r.maxSamples,R.samples)}function ce(R){let E=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Dt(R){let E=a.render.frame;u.get(R)!==E&&(u.set(R,E),R.update())}function De(R,E){let z=R.colorSpace,ne=R.format,ee=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==Ir&&z!==Gi&&(Ze.getTransfer(z)===ht?(ne!==Mn||ee!==ln)&&Oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ne("WebGLTextures: Unsupported texture color space:",z)),E}function Ge(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Ie,this.resetTextureUnits=te,this.getTextureUnits=fe,this.setTextureUnits=Me,this.setTexture2D=pe,this.setTexture2DArray=we,this.setTexture3D=Ce,this.setTextureCube=ge,this.rebindTextures=An,this.setupRenderTarget=Rn,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=St,this.setupDepthRenderbuffer=pn,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=ce,this.dispose=Y}function E_(n,e){function t(i,r=Gi){let s,a=Ze.getTransfer(r);if(i===ln)return n.UNSIGNED_BYTE;if(i===rl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===sl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===kh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Nh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Lh)return n.BYTE;if(i===Dh)return n.SHORT;if(i===Ss)return n.UNSIGNED_SHORT;if(i===il)return n.INT;if(i===Zn)return n.UNSIGNED_INT;if(i===Nn)return n.FLOAT;if(i===Jn)return n.HALF_FLOAT;if(i===Uh)return n.ALPHA;if(i===Oh)return n.RGB;if(i===Mn)return n.RGBA;if(i===gi)return n.DEPTH_COMPONENT;if(i===Si)return n.DEPTH_STENCIL;if(i===Fh)return n.RED;if(i===al)return n.RED_INTEGER;if(i===or)return n.RG;if(i===ol)return n.RG_INTEGER;if(i===ll)return n.RGBA_INTEGER;if(i===pa||i===ma||i===ga||i===xa)if(a===ht)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===pa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ma)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ga)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===xa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===pa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ma)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ga)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===xa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===cl||i===hl||i===ul||i===dl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===cl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===hl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ul)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===dl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===fl||i===pl||i===ml||i===gl||i===xl||i===ba||i===bl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===fl||i===pl)return a===ht?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===ml)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===gl)return s.COMPRESSED_R11_EAC;if(i===xl)return s.COMPRESSED_SIGNED_R11_EAC;if(i===ba)return s.COMPRESSED_RG11_EAC;if(i===bl)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===_l||i===Ml||i===vl||i===Sl||i===wl||i===yl||i===El||i===Tl||i===Al||i===Rl||i===Cl||i===Pl||i===Il||i===Ll)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===_l)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ml)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===vl)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Sl)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===wl)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===yl)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===El)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Tl)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Al)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Rl)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Cl)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Pl)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Il)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ll)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Dl||i===kl||i===Nl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Dl)return a===ht?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===kl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Nl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ul||i===Ol||i===_a||i===Fl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ul)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Ol)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===_a)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Fl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Or?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var T_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,A_=`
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

}`,ru=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new oa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new hn({vertexShader:T_,fragmentShader:A_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Qt(new la(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},su=class extends xi{constructor(e,t){super();let i=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new ru,g={},_=t.getContextAttributes(),M=null,S=null,w=[],v=[],b=new nt,y=null,C=null,A=new sn;A.viewport=new _t;let I=new sn;I.viewport=new _t;let U=[A,I],D=new tl,B=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let pe=w[J];return pe===void 0&&(pe=new ps,w[J]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(J){let pe=w[J];return pe===void 0&&(pe=new ps,w[J]=pe),pe.getGripSpace()},this.getHand=function(J){let pe=w[J];return pe===void 0&&(pe=new ps,w[J]=pe),pe.getHandSpace()};function j(J){let pe=v.indexOf(J.inputSource);if(pe===-1)return;let we=w[pe];we!==void 0&&(we.update(J.inputSource,J.frame,c||a),we.dispatchEvent({type:J.type,data:J.inputSource}))}function F(){r.removeEventListener("select",j),r.removeEventListener("selectstart",j),r.removeEventListener("selectend",j),r.removeEventListener("squeeze",j),r.removeEventListener("squeezestart",j),r.removeEventListener("squeezeend",j),r.removeEventListener("end",F),r.removeEventListener("inputsourceschange",Z);for(let J=0;J<w.length;J++){let pe=v[J];pe!==null&&(v[J]=null,w[J].disconnect(pe))}B=null,Y=null,m.reset();for(let J in g)delete g[J];if(e.setRenderTarget(M),f=null,d=null,h=null,r=null,S=null,Ie.stop(),i.isPresenting=!1,e.setPixelRatio(y),e.setSize(b.width,b.height,!1),C!==null){let J=C.camera;J.fov=C.fov,J.zoom=C.zoom,J.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,i.isPresenting===!0&&Oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&Oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(M=e.getRenderTarget(),r.addEventListener("select",j),r.addEventListener("selectstart",j),r.addEventListener("selectend",j),r.addEventListener("squeeze",j),r.addEventListener("squeezestart",j),r.addEventListener("squeezeend",j),r.addEventListener("end",F),r.addEventListener("inputsourceschange",Z),_.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(b),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,Ce=null,ge=null;_.depth&&(ge=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=_.stencil?Si:gi,Ce=_.stencil?Or:Zn);let Be={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(Be),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new bn(d.textureWidth,d.textureHeight,{format:Mn,type:ln,depthTexture:new Bi(d.textureWidth,d.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let we={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,we),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new bn(f.framebufferWidth,f.framebufferHeight,{format:Mn,type:ln,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Ie.setContext(r),Ie.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z(J){for(let pe=0;pe<J.removed.length;pe++){let we=J.removed[pe],Ce=v.indexOf(we);Ce>=0&&(v[Ce]=null,w[Ce].disconnect(we))}for(let pe=0;pe<J.added.length;pe++){let we=J.added[pe],Ce=v.indexOf(we);if(Ce===-1){for(let Be=0;Be<w.length;Be++)if(Be>=v.length){v.push(we),Ce=Be;break}else if(v[Be]===null){v[Be]=we,Ce=Be;break}if(Ce===-1)break}let ge=w[Ce];ge&&ge.connect(we)}}function q(J,pe){pe===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(pe.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(r===null)return;let pe=J.near,we=J.far;m.texture!==null&&(m.depthNear>0&&(pe=m.depthNear),m.depthFar>0&&(we=m.depthFar)),D.near=I.near=A.near=pe,D.far=I.far=A.far=we,(B!==D.near||Y!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),B=D.near,Y=D.far),D.layers.mask=J.layers.mask|6,A.layers.mask=D.layers.mask&-5,I.layers.mask=D.layers.mask&-3;let Ce=J.parent,ge=D.cameras;q(D,Ce);for(let Be=0;Be<ge.length;Be++)q(ge[Be],Ce);D.projectionMatrix.copy(A.projectionMatrix),D.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&J.isPerspectiveCamera&&(C={camera:J,fov:J.fov,zoom:J.zoom}),te(J,D,Ce)};function te(J,pe,we){we===null?J.matrix.copy(pe.matrixWorld):(J.matrix.copy(we.matrixWorld),J.matrix.invert(),J.matrix.multiply(pe.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(pe.projectionMatrix),J.projectionMatrixInverse.copy(pe.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=ko*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(J){return g[J]};let fe=null;function Me(J,pe){if(u=pe.getViewerPose(c||a),p=pe,u!==null){let we=u.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let Ce=!1;we.length!==D.cameras.length&&(D.cameras.length=0,Ce=!0);for(let Le=0;Le<we.length;Le++){let at=we[Le],dt=null;if(f!==null)dt=f.getViewport(at);else{let Wt=h.getViewSubImage(d,at);dt=Wt.viewport,Le===0&&(e.setRenderTargetTextures(S,Wt.colorTexture,Wt.depthStencilTexture),e.setRenderTarget(S))}let je=U[Le];je===void 0&&(je=new sn,je.layers.enable(Le),je.viewport=new _t,U[Le]=je),je.matrix.fromArray(at.transform.matrix),je.matrix.decompose(je.position,je.quaternion,je.scale),je.projectionMatrix.fromArray(at.projectionMatrix),je.projectionMatrixInverse.copy(je.projectionMatrix).invert(),je.viewport.set(dt.x,dt.y,dt.width,dt.height),Le===0&&(D.matrix.copy(je.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Ce===!0&&D.cameras.push(je)}let ge=r.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){h=i.getBinding();let Le=h.getDepthInformation(we[0]);Le&&Le.isValid&&Le.texture&&m.init(Le,r.renderState)}if(ge&&ge.includes("camera-access")&&x){e.state.unbindTexture(),h=i.getBinding();for(let Le=0;Le<we.length;Le++){let at=we[Le].camera;if(at){let dt=g[at];dt||(dt=new oa,g[at]=dt);let je=h.getCameraImage(at);dt.sourceTexture=je}}}}for(let we=0;we<w.length;we++){let Ce=v[we],ge=w[we];Ce!==null&&ge!==void 0&&ge.update(Ce,pe,c||a)}fe&&fe(J,pe),pe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pe}),p=null}let Ie=new Jf;Ie.setAnimationLoop(Me),this.setAnimationLoop=function(J){fe=J},this.dispose=function(){}}},R_=new mt,ap=new ze;ap.set(-1,0,0,0,1,0,0,0,1);function C_(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Xh(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function r(m,g,_,M,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(m,g):g.isMeshLambertMaterial?(s(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(m,g),h(m,g)):g.isMeshPhongMaterial?(s(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,S)):g.isMeshMatcapMaterial?(s(m,g),p(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),x(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,_,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===on&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===on&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=e.get(g),M=_.envMap,S=_.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(R_.makeRotationFromEuler(S)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(ap),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=M*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===on&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let _=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function P_(n,e,t,i){let r={},s={};function a(_,M){let S=M.program;i.uniformBlockBinding(_,S,r[_.id])}function o(_,M){let S=r[_.id];S===void 0&&(p(_),S=l(_),r[_.id]=S,_.addEventListener("dispose",m));let w=M.program;i.updateUBOMapping(_,w);let v=e.render.frame;s[_.id]!==v&&(c(_),s[_.id]=v)}function l(_){let M=n.createBuffer(),S=_.__size,w=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,S,w),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function c(_){let M=r[_.id],S=_.uniforms,w=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let v=0,b=S.length;v<b;v++){let y=S[v];if(Array.isArray(y))for(let C=0,A=y.length;C<A;C++)u(y[C],v,C,w);else u(y,v,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(_,M,S,w){if(d(_,M,S,w)===!0){let v=_.__offset,b=_.value;if(Array.isArray(b)){let y=0;for(let C=0;C<b.length;C++){let A=b[C],I=x(A,!0);h(A,_.__data,y),y+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else h(b,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,v,_.__data)}}function h(_,M,S){typeof _=="number"||typeof _=="boolean"?M[S]=_:_.isMatrix3?(M[S]=_.elements[0],M[S+1]=_.elements[1],M[S+2]=_.elements[2],M[S+3]=0,M[S+4]=_.elements[3],M[S+5]=_.elements[4],M[S+6]=_.elements[5],M[S+7]=0,M[S+8]=_.elements[6],M[S+9]=_.elements[7],M[S+10]=_.elements[8],M[S+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-S),S):_.toArray(M,S)}function d(_,M,S,w){let v=_.value,b=M+"_"+S;if(Array.isArray(v)){w[b]===void 0&&(w[b]=[]);let y=w[b],C=!1;for(let A=0;A<v.length;A++)f(v[A],y,A)===!0&&(C=!0);return C}return f(v,w,b)}function f(_,M,S){if(M[S]===void 0)return typeof _=="number"||typeof _=="boolean"?M[S]=_:ArrayBuffer.isView(_)?M[S]=_.slice():M[S]=_.clone(),!0;{let w=M[S];if(typeof _=="number"||typeof _=="boolean"){if(w!==_)return M[S]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(w.equals(_)===!1)return w.copy(_),!0}}return!1}function p(_){let M=_.uniforms,S=0,w=16;for(let b=0,y=M.length;b<y;b++){let C=Array.isArray(M[b])?M[b]:[M[b]];for(let A=0,I=C.length;A<I;A++){let U=C[A],D=Array.isArray(U.value)?U.value:[U.value],B=Array.isArray(M[b])||Array.isArray(U.value),Y=S;for(let F=0,Z=D.length;F<Z;F++){let q=D[F],te=x(q,B),fe=S%w,Me=fe%te.boundary,Ie=fe+Me;S+=Me,Ie!==0&&w-Ie<te.storage&&(S+=w-Ie),F===0&&(Y=S),S+=te.storage}let j=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new j((S-Y)/Float32Array.BYTES_PER_ELEMENT),U.__offset=Y}}let v=S%w;return v>0&&(S+=w-v),_.__size=S,_.__cache={},this}function x(_,M){let S={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(S.boundary=4,S.storage=4):_.isVector2?(S.boundary=8,S.storage=8):_.isVector3||_.isColor?(S.boundary=16,S.storage=12):_.isVector4?(S.boundary=16,S.storage=16):_.isMatrix3?(S.boundary=16,S.storage=48):_.isMatrix4?(S.boundary=16,S.storage=64):_.isTexture?Oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(S.boundary=16,S.storage=_.byteLength):Oe("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(_){let M=_.target;M.removeEventListener("dispose",m),n.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function g(){for(let _ in r)n.deleteBuffer(r[_]);r={},s={}}return{bind:a,update:o,dispose:g}}var I_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),wi=null;function L_(){return wi===null&&(wi=new zo(I_,16,16,or,Jn),wi.name="DFG_LUT",wi.minFilter=an,wi.magFilter=an,wi.wrapS=fi,wi.wrapT=fi,wi.generateMipmaps=!1,wi.needsUpdate=!0),wi}var Xl=class{constructor(e={}){let{canvas:t=vf(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ln}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=f,m=new Set([ll,ol,al]),g=new Set([ln,Zn,Ss,Or,rl,sl]),_=new Uint32Array(4),M=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,v=null,b=[],y=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,I=!1,U=null,D=null,B=null,Y=null;this._outputColorSpace=xn;let j=0,F=0,Z=null,q=-1,te=null,fe=new _t,Me=new _t,Ie=null,J=new st(0),pe=0,we=t.width,Ce=t.height,ge=1,Be=null,Tt=null,Le=new _t(0,0,we,Ce),at=new _t(0,0,we,Ce),dt=!1,je=new Dr,Wt=new Go,At=!1,Tn=!1,vt=new mt,zn=new V,Xt=new _t,pn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},An=!1;function Rn(){return Z===null?ge:1}let k=i;function Cn(T,L){return t.getContext(T,L)}let St,wt,ce,Dt,De,Ge,R,E,z,ne,ee,oe,he,K,Q,le,ye,P,$,ie,ae,me,xe;try{let T={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Xe,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",be,!1),k===null){let L="webgl2";if(k=Cn(L,T),k===null)throw Cn(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ke()}catch(T){throw t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",be,!1),Ne("WebGLRenderer: "+T.message),T}function ke(){St=new Hx(k),St.init(),ae=new E_(k,St),wt=new Lx(k,St,e,ae),ce=new w_(k,St),wt.reversedDepthBuffer&&d&&ce.buffers.depth.setReversed(!0),D=k.createFramebuffer(),B=k.createFramebuffer(),Y=k.createFramebuffer(),Dt=new qx(k),De=new c_,Ge=new y_(k,St,ce,De,wt,ae,Dt),R=new Vx(A),E=new X0(k),me=new Px(k,E),z=new Wx(k,E,Dt,me),ne=new $x(k,z,E,me,Dt),P=new Yx(k,wt,Ge),Q=new Dx(De),ee=new l_(A,R,St,wt,me,Q),oe=new C_(A,De),he=new u_,K=new x_(St),ye=new Cx(A,R,ce,ne,p,l),le=new S_(A,ne,wt),xe=new P_(k,Dt,wt,ce),$=new Ix(k,St,Dt),ie=new Xx(k,St,Dt),Dt.programs=ee.programs,A.capabilities=wt,A.extensions=St,A.properties=De,A.renderLists=he,A.shadowMap=le,A.state=ce,A.info=Dt}x!==ln&&(C=new Jx(x,t.width,t.height,o,r,s));let re=new su(A,k);this.xr=re,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let T=St.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=St.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(T){T===void 0||T===ge||(ge=T,this.setSize(we,Ce,!1))},this.getSize=function(T){return T.set(we,Ce)},this.setSize=function(T,L,X=!0){if(re.isPresenting){Oe("WebGLRenderer: Can't change size while VR device is presenting.");return}we=T,Ce=L,t.width=Math.floor(T*ge),t.height=Math.floor(L*ge),X===!0&&(t.style.width=T+"px",t.style.height=L+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,T,L)},this.getDrawingBufferSize=function(T){return T.set(we*ge,Ce*ge).floor()},this.setDrawingBufferSize=function(T,L,X){we=T,Ce=L,ge=X,t.width=Math.floor(T*X),t.height=Math.floor(L*X),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,T,L)},this.setEffects=function(T){if(x===ln){Ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let L=0;L<T.length;L++)if(T[L].isOutputPass===!0){Oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(fe)},this.getViewport=function(T){return T.copy(Le)},this.setViewport=function(T,L,X,G){T.isVector4?Le.set(T.x,T.y,T.z,T.w):Le.set(T,L,X,G),ce.viewport(fe.copy(Le).multiplyScalar(Rn()).round())},this.getScissor=function(T){return T.copy(at)},this.setScissor=function(T,L,X,G){T.isVector4?at.set(T.x,T.y,T.z,T.w):at.set(T,L,X,G),ce.scissor(Me.copy(at).multiplyScalar(Rn()).round())},this.getScissorTest=function(){return dt},this.setScissorTest=function(T){ce.setScissorTest(dt=T)},this.setOpaqueSort=function(T){Be=T},this.setTransparentSort=function(T){Tt=T},this.getClearColor=function(T){return T.copy(ye.getClearColor())},this.setClearColor=function(){ye.setClearColor(...arguments)},this.getClearAlpha=function(){return ye.getClearAlpha()},this.setClearAlpha=function(){ye.setClearAlpha(...arguments)},this.clear=function(T=!0,L=!0,X=!0){let G=0;if(T){let H=!1;if(Z!==null){let ue=Z.texture.format;H=m.has(ue)}if(H){let ue=Z.texture.type,Ee=g.has(ue),de=ye.getClearColor(),ve=ye.getClearAlpha(),Pe=de.r,Ue=de.g,Qe=de.b;Ee?(_[0]=Pe,_[1]=Ue,_[2]=Qe,_[3]=ve,k.clearBufferuiv(k.COLOR,0,_)):(M[0]=Pe,M[1]=Ue,M[2]=Qe,M[3]=ve,k.clearBufferiv(k.COLOR,0,M))}else G|=k.COLOR_BUFFER_BIT}L&&(G|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(G|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&k.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),U=T},this.dispose=function(){t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",be,!1),C!==null&&C.dispose(),ye.dispose(),he.dispose(),K.dispose(),Ge.dispose(),De.dispose(),R.dispose(),ne.dispose(),z.dispose(),me.dispose(),xe.dispose(),ee.dispose(),re.dispose(),re.removeEventListener("sessionstart",od),re.removeEventListener("sessionend",ld),wr.stop()};function Xe(T){T.preventDefault(),Hh("WebGLRenderer: Context Lost."),I=!0}function Re(){Hh("WebGLRenderer: Context Restored."),I=!1;let T=Dt.autoReset,L=le.enabled,X=le.autoUpdate,G=le.needsUpdate,H=le.type;ke(),Dt.autoReset=T,le.enabled=L,le.autoUpdate=X,le.needsUpdate=G,le.type=H}function be(T){Ne("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function qe(T){let L=T.target;L.removeEventListener("dispose",qe),Pt(L)}function Pt(T){Gn(T),De.remove(T)}function Gn(T){let L=De.get(T).programs;L!==void 0&&(L.forEach(function(X){ee.releaseProgram(X)}),(T.isShaderMaterial||T.isNodeMaterial)&&ee.releaseShaderCache(T))}this.renderBufferDirect=function(T,L,X,G,H,ue){L===null&&(L=pn);let Ee=H.isMesh&&H.matrixWorld.determinantAffine()<0,de=n0(T,L,X,G,H);ce.setMaterial(G,Ee);let ve=X.index,Pe=1;if(G.wireframe===!0){if(ve=z.getWireframeAttribute(X),ve===void 0)return;Pe=2}let Ue=X.drawRange,Qe=X.attributes.position,Ae=Ue.start*Pe,$e=(Ue.start+Ue.count)*Pe;ue!==null&&(Ae=Math.max(Ae,ue.start*Pe),$e=Math.min($e,(ue.start+ue.count)*Pe)),ve!==null?(Ae=Math.max(Ae,0),$e=Math.min($e,ve.count)):Qe!=null&&(Ae=Math.max(Ae,0),$e=Math.min($e,Qe.count));let Rt=$e-Ae;if(Rt<0||Rt===1/0)return;me.setup(H,G,de,X,ve);let pt,ft=$;if(ve!==null&&(pt=E.get(ve),ft=ie,ft.setIndex(pt)),H.isMesh)G.wireframe===!0?(ce.setLineWidth(G.wireframeLinewidth*Rn()),ft.setMode(k.LINES)):ft.setMode(k.TRIANGLES);else if(H.isLine){let Zt=G.linewidth;Zt===void 0&&(Zt=1),ce.setLineWidth(Zt*Rn()),H.isLineSegments?ft.setMode(k.LINES):H.isLineLoop?ft.setMode(k.LINE_LOOP):ft.setMode(k.LINE_STRIP)}else H.isPoints?ft.setMode(k.POINTS):H.isSprite&&ft.setMode(k.TRIANGLES);if(H.isBatchedMesh)if(St.get("WEBGL_multi_draw"))ft.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Zt=H._multiDrawStarts,Te=H._multiDrawCounts,rn=H._multiDrawCount,ot=ve?E.get(ve).bytesPerElement:1,yr=De.get(G).currentProgram.getUniforms();for(let Jt=0;Jt<rn;Jt++)yr.setValue(k,"_gl_DrawID",Jt),ft.render(Zt[Jt]/ot,Te[Jt])}else if(H.isInstancedMesh)ft.renderInstances(Ae,Rt,H.count);else if(X.isInstancedBufferGeometry){let Zt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Te=Math.min(X.instanceCount,Zt);ft.renderInstances(Ae,Rt,Te)}else ft.render(Ae,Rt)};function ad(T,L,X,G){U!==null&&T.isNodeMaterial&&U.setObject(G,T),At===!0&&Q.setState(T,X,!1),T.transparent===!0&&T.side===Dn&&T.forceSinglePass===!1?(T.side=on,T.needsUpdate=!0,qs(T,L,G),T.side=vi,T.needsUpdate=!0,qs(T,L,G),T.side=Dn):qs(T,L,G)}this.compile=function(T,L,X=null){X===null&&(X=T),U!==null&&U.renderStart(T,L,X),v=K.get(X),v.init(L),y.push(v),X.traverseVisible(function(H){H.isLight&&H.layers.test(L.layers)&&(v.pushLight(H),H.castShadow&&v.pushShadow(H))}),T!==X&&T.traverseVisible(function(H){H.isLight&&H.layers.test(L.layers)&&(v.pushLight(H),H.castShadow&&v.pushShadow(H))}),v.setupLights(),U!==null&&U.updateLights(v.state.lightsArray),Tn=this.localClippingEnabled,At=Q.init(this.clippingPlanes,Tn),At===!0&&Q.setGlobalState(this.clippingPlanes,L),U!==null&&le.render(v.state.shadowsArray,X,L);let G=new Set;return T.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let ue=H.material;if(ue)if(Array.isArray(ue))for(let Ee=0;Ee<ue.length;Ee++){let de=ue[Ee];ad(de,X,L,H),G.add(de)}else ad(ue,X,L,H),G.add(ue)}),v=y.pop(),U!==null&&U.renderEnd(),G},this.compileAsync=function(T,L,X=null){let G=this.compile(T,L,X);return new Promise(H=>{function ue(){if(G.forEach(function(Ee){let ve=De.get(Ee).currentProgram;(ve===void 0||ve.isReady())&&G.delete(Ee)}),G.size===0){H(T);return}setTimeout(ue,10)}St.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let Bc=null;function e0(T){Bc&&Bc(T)}function od(){wr.stop()}function ld(){wr.start()}let wr=new Jf;wr.setAnimationLoop(e0),typeof self<"u"&&wr.setContext(self),this.setAnimationLoop=function(T){Bc=T,re.setAnimationLoop(T),T===null?wr.stop():wr.start()},re.addEventListener("sessionstart",od),re.addEventListener("sessionend",ld),this.render=function(T,L){if(L!==void 0&&L.isCamera!==!0){Ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;U!==null&&U.renderStart(T,L);let X=re.enabled===!0&&re.isPresenting===!0,G=C!==null&&(Z===null||X)&&C.begin(A,Z);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(L),L=re.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,L,Z),v=K.get(T,y.length),v.init(L),v.state.textureUnits=Ge.getTextureUnits(),y.push(v),vt.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?Wt.setFromArrayCamera(L):je.setFromProjectionMatrix(vt,In,L.reversedDepth),Tn=this.localClippingEnabled,At=Q.init(this.clippingPlanes,Tn),w=he.get(T,b.length),w.init(),b.push(w),this.info.render.frame++,re.enabled===!0&&re.isPresenting===!0){let Ee=A.xr.getDepthSensingMesh();Ee!==null&&zc(Ee,L,-1/0,A.sortObjects)}zc(T,L,0,A.sortObjects),w.finish(),U!==null&&U.updateLights(v.state.lightsArray),A.sortObjects===!0&&w.sort(Be,Tt),An=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,An&&ye.addToRenderList(w,T),this.info.autoReset===!0&&this.info.reset(),At===!0&&Q.beginShadows();let H=v.state.shadowsArray;if(le.render(H,T,L),At===!0&&Q.endShadows(),(G&&C.hasRenderPass())===!1){let Ee=w.opaque,de=w.transmissive;if(v.setupLights(),L.isArrayCamera){let ve=L.cameras;if(de.length>0)for(let Pe=0,Ue=ve.length;Pe<Ue;Pe++){let Qe=ve[Pe];hd(Ee,de,T,Qe)}An&&ye.render(T);for(let Pe=0,Ue=ve.length;Pe<Ue;Pe++){let Qe=ve[Pe];cd(w,T,Qe,Qe.viewport)}}else de.length>0&&hd(Ee,de,T,L),An&&ye.render(T),cd(w,T,L)}Z!==null&&F===0&&(Ge.updateMultisampleRenderTarget(Z),Ge.updateRenderTargetMipmap(Z)),G&&C.end(A),T.isScene===!0&&T.onAfterRender(A,T,L),me.resetDefaultState(),q=-1,te=null,y.pop(),y.length>0?(v=y[y.length-1],Ge.setTextureUnits(v.state.textureUnits),At===!0&&Q.setGlobalState(A.clippingPlanes,v.state.camera)):v=null,b.pop(),b.length>0?w=b[b.length-1]:w=null,U!==null&&U.renderEnd()};function zc(T,L,X,G){if(T.visible===!1)return;if(T.layers.test(L.layers)){if(T.isGroup)X=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(L);else if(T.isLight)v.pushLight(T),T.castShadow&&v.pushShadow(T);else if(T.isSprite){let Ee=L.isArrayCamera?Wt:je;if(!T.frustumCulled||T.intersectsFrustum(Ee)){G&&Xt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(vt);let de=ne.update(T),ve=T.material;ve.visible&&w.push(T,de,ve,X,Xt.z,null,L)}}else if(T.isMesh||T.isLine||T.isPoints){let Ee=L.isArrayCamera?Wt:je;if(!T.frustumCulled||T.intersectsFrustum(Ee)){let de=ne.update(T),ve=T.material;if(G&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Xt.copy(T.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),Xt.copy(de.boundingSphere.center)),Xt.applyMatrix4(T.matrixWorld).applyMatrix4(vt)),Array.isArray(ve)){let Pe=de.groups;for(let Ue=0,Qe=Pe.length;Ue<Qe;Ue++){let Ae=Pe[Ue],$e=ve[Ae.materialIndex];$e&&$e.visible&&w.push(T,de,$e,X,Xt.z,Ae,L)}}else ve.visible&&w.push(T,de,ve,X,Xt.z,null,L)}}}let ue=T.children;for(let Ee=0,de=ue.length;Ee<de;Ee++)zc(ue[Ee],L,X,G)}function cd(T,L,X,G){let{opaque:H,transmissive:ue,transparent:Ee}=T;v.setupLightsView(X),At===!0&&Q.setGlobalState(A.clippingPlanes,X),G&&ce.viewport(fe.copy(G)),H.length>0&&$a(H,L,X),ue.length>0&&$a(ue,L,X),Ee.length>0&&$a(Ee,L,X),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function hd(T,L,X,G){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[G.id]===void 0){let Ae=St.has("EXT_color_buffer_half_float")||St.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[G.id]=new bn(1,1,{generateMipmaps:!0,type:Ae?Jn:ln,minFilter:Ur,samples:Math.max(4,wt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ze.workingColorSpace})}let ue=v.state.transmissionRenderTarget[G.id],Ee=G.viewport||fe;ue.setSize(Ee.z*A.transmissionResolutionScale,Ee.w*A.transmissionResolutionScale);let de=A.getRenderTarget(),ve=A.getActiveCubeFace(),Pe=A.getActiveMipmapLevel();A.setRenderTarget(ue),A.getClearColor(J),pe=A.getClearAlpha(),pe<1&&A.setClearColor(16777215,.5),A.clear(),An&&ye.render(X);let Ue=A.toneMapping;A.toneMapping=kn;let Qe=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),v.setupLightsView(G),At===!0&&Q.setGlobalState(A.clippingPlanes,G),$a(T,X,G),Ge.updateMultisampleRenderTarget(ue),Ge.updateRenderTargetMipmap(ue),St.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let $e=0,Rt=L.length;$e<Rt;$e++){let pt=L[$e],{object:ft,geometry:Zt,material:Te,group:rn}=pt;if(Te.side===Dn&&ft.layers.test(G.layers)){let ot=Te.side;Te.side=on,Te.needsUpdate=!0,ud(ft,X,G,Zt,Te,rn),Te.side=ot,Te.needsUpdate=!0,Ae=!0}}Ae===!0&&(Ge.updateMultisampleRenderTarget(ue),Ge.updateRenderTargetMipmap(ue))}A.setRenderTarget(de,ve,Pe),A.setClearColor(J,pe),Qe!==void 0&&(G.viewport=Qe),A.toneMapping=Ue}function $a(T,L,X){let G=L.isScene===!0?L.overrideMaterial:null;for(let H=0,ue=T.length;H<ue;H++){let Ee=T[H],{object:de,geometry:ve,group:Pe}=Ee,Ue=Ee.material;Ue.allowOverride===!0&&G!==null&&(Ue=G),de.layers.test(X.layers)&&ud(de,L,X,ve,Ue,Pe)}}function ud(T,L,X,G,H,ue){U!==null&&H.isNodeMaterial&&U.setObject(T,H),T.onBeforeRender(A,L,X,G,H,ue),T.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),H.onBeforeRender(A,L,X,G,T,ue),H.transparent===!0&&H.side===Dn&&H.forceSinglePass===!1?(H.side=on,H.needsUpdate=!0,A.renderBufferDirect(X,L,G,H,T,ue),H.side=vi,H.needsUpdate=!0,A.renderBufferDirect(X,L,G,H,T,ue),H.side=Dn):A.renderBufferDirect(X,L,G,H,T,ue),T.onAfterRender(A,L,X,G,H,ue)}function dd(T){let L=0;for(let X of T)X.texture!==null&&L++;return L}function qs(T,L,X){L.isScene!==!0&&(L=pn);let G=De.get(T),H=v.state.lights,ue=v.state.shadowsArray,Ee=H.state.version,de=ee.getParameters(T,H.state,ue,L,X,v.state.lightProbeGridArray),ve=ee.getProgramCacheKey(de),Pe=G.programs;G.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?L.environment:null,G.fog=L.fog;let Ue=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;G.envMap=R.get(T.envMap||G.environment,Ue),G.envMapRotation=G.environment!==null&&T.envMap===null?L.environmentRotation:T.envMapRotation,Pe===void 0&&(T.addEventListener("dispose",qe),Pe=new Map,G.programs=Pe,G.programVariants=new Map);let Qe=Pe.get(ve);if(Qe!==void 0){if(G.currentProgram===Qe&&G.lightsStateVersion===Ee)return pd(T,de),Qe}else de.uniforms=ee.getUniforms(T),U!==null&&T.isNodeMaterial&&U.build(T,X,de),T.onBeforeCompile(de,A),Qe=ee.acquireProgram(de,ve),Pe.set(ve,Qe),G.uniforms=de.uniforms;let Ae=G.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ae.clippingPlanes=Q.uniform),pd(T,de),G.needsLights=r0(T),G.lightsStateVersion=Ee,G.needsLights&&(Ae.ambientLightColor.value=H.state.ambient,Ae.sunLights.value=H.state.sun,Ae.sunLightShadows.value=H.state.sunShadow,Ae.directionalLights.value=H.state.directional,Ae.directionalLightShadows.value=H.state.directionalShadow,Ae.spotLights.value=H.state.spot,Ae.spotLightShadows.value=H.state.spotShadow,Ae.rectAreaLights.value=H.state.rectArea,Ae.ltc_1.value=H.state.rectAreaLTC1,Ae.ltc_2.value=H.state.rectAreaLTC2,Ae.pointLights.value=H.state.point,Ae.pointLightShadows.value=H.state.pointShadow,Ae.hemisphereLights.value=H.state.hemi,Ae.sunShadowMatrix.value=H.state.sunShadowMatrix,Ae.sunShadowCascade.value=H.state.sunShadowCascade,Ae.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ae.spotLightMatrix.value=H.state.spotLightMatrix,Ae.spotLightMap.value=H.state.spotLightMap,Ae.pointShadowMatrix.value=H.state.pointShadowMatrix),G.numLightProbeGrids=dd(v.state.lightProbeGridArray),G.currentProgram=Qe,G.uniformsList=null,Qe}function t0(T,L,X,G,H){let ue=De.get(T),Ee=ue.currentProgram.id+","+G+","+H,de=ue.programVariants.get(Ee);return de===void 0?(de=qs(T,L,X),ue.programVariants.set(Ee,de)):(ue.currentProgram=de,ue.uniformsList=null,ue.outputColorSpace=G,ue.toneMapping=H),de}function fd(T){if(T.uniformsList===null){let L=T.currentProgram.getUniforms();T.uniformsList=ws.seqWithValue(L.seq,T.uniforms)}return T.uniformsList}function pd(T,L){let X=De.get(T);X.outputColorSpace=L.outputColorSpace,X.batching=L.batching,X.batchingColor=L.batchingColor,X.instancing=L.instancing,X.instancingColor=L.instancingColor,X.instancingMorph=L.instancingMorph,X.skinning=L.skinning,X.morphTargets=L.morphTargets,X.morphNormals=L.morphNormals,X.morphColors=L.morphColors,X.morphTargetsCount=L.morphTargetsCount,X.numClippingPlanes=L.numClippingPlanes,X.numIntersection=L.numClipIntersection,X.vertexAlphas=L.vertexAlphas,X.vertexTangents=L.vertexTangents,X.toneMapping=L.toneMapping}function n0(T,L,X,G,H){L.isScene!==!0&&(L=pn),Ge.resetTextureUnits();let ue=L.fog,Ee=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?L.environment:null,de=Z===null?A.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Ze.workingColorSpace,ve=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Pe=R.get(G.envMap||Ee,ve),Ue=G.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Qe=!!X.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ae=!!X.morphAttributes.position,$e=!!X.morphAttributes.normal,Rt=!!X.morphAttributes.color,pt=kn;G.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(pt=A.toneMapping);let ft=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Zt=ft!==void 0?ft.length:0,Te=De.get(G),rn=v.state.lights;if(At===!0&&(Tn===!0||T!==te)){let gt=T===te&&G.id===q;Q.setState(G,T,gt)}let ot=!1,yr=!1;G.version===Te.__version?Te.needsLights&&Te.lightsStateVersion!==rn.state.version||H.isBatchedMesh&&Te.batching===!1||!H.isBatchedMesh&&Te.batching===!0||H.isBatchedMesh&&Te.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Te.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Te.instancing===!1||!H.isInstancedMesh&&Te.instancing===!0||H.isSkinnedMesh&&Te.skinning===!1||!H.isSkinnedMesh&&Te.skinning===!0||H.isInstancedMesh&&Te.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Te.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Te.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Te.instancingMorph===!1&&H.morphTexture!==null||Te.envMap!==Pe||G.fog===!0&&Te.fog!==ue||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==Q.numPlanes||Te.numIntersection!==Q.numIntersection)||Te.vertexAlphas!==Ue||Te.vertexTangents!==Qe||Te.morphTargets!==Ae||Te.morphNormals!==$e||Te.morphColors!==Rt||Te.morphTargetsCount!==Zt||Te.numLightProbeGrids!==dd(v.state.lightProbeGridArray)?ot=!0:(Te.outputColorSpace!==de||Te.toneMapping!==pt)&&(yr=!0):(ot=!0,Te.__version=G.version);let Jt=Te.currentProgram;(ot===!0||yr===!0)&&(Jt=yr===!0?t0(G,L,H,de,pt):qs(G,L,H),U&&G.isNodeMaterial&&U.onUpdateProgram(G,Jt,Te));let Za=!1,Ji=!1,Er=!1,rt=Jt.getUniforms(),Ft=Te.uniforms;if(ce.useProgram(Jt.program)&&(Za=!0,Ji=!0,Er=!0),G.id!==q&&(q=G.id,Ji=!0),Za||te!==T){ce.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),rt.setValue(k,"projectionMatrix",T.projectionMatrix),rt.setValue(k,"viewMatrix",T.matrixWorldInverse);let kt=rt.map.cameraPosition;kt!==void 0&&kt.setValue(k,zn.setFromMatrixPosition(T.matrixWorld)),wt.logarithmicDepthBuffer&&rt.setValue(k,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&rt.setValue(k,"isOrthographic",T.isOrthographicCamera===!0),te!==T&&(te=T,Ji=!0,Er=!0)}if(Te.needsLights&&(rn.state.sunShadowMap.length>0&&rt.setValue(k,"sunShadowMap",rn.state.sunShadowMap,Ge),rn.state.directionalShadowMap.length>0&&rt.setValue(k,"directionalShadowMap",rn.state.directionalShadowMap,Ge),rn.state.spotShadowMap.length>0&&rt.setValue(k,"spotShadowMap",rn.state.spotShadowMap,Ge),rn.state.pointShadowMap.length>0&&rt.setValue(k,"pointShadowMap",rn.state.pointShadowMap,Ge)),H.isSkinnedMesh){rt.setOptional(k,H,"bindMatrix"),rt.setOptional(k,H,"bindMatrixInverse");let gt=H.skeleton;gt&&(gt.boneTexture===null&&gt.computeBoneTexture(),rt.setValue(k,"boneTexture",gt.boneTexture,Ge))}H.isBatchedMesh&&(rt.setOptional(k,H,"batchingTexture"),rt.setValue(k,"batchingTexture",H._matricesTexture,Ge),rt.setOptional(k,H,"batchingIdTexture"),rt.setValue(k,"batchingIdTexture",H._indirectTexture,Ge),rt.setOptional(k,H,"batchingColorTexture"),H._colorsTexture!==null&&rt.setValue(k,"batchingColorTexture",H._colorsTexture,Ge));let Vn=X.morphAttributes;if((Vn.position!==void 0||Vn.normal!==void 0||Vn.color!==void 0)&&P.update(H,X,Jt),(Ji||Te.receiveShadow!==H.receiveShadow)&&(Te.receiveShadow=H.receiveShadow,rt.setValue(k,"receiveShadow",H.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&L.environment!==null&&(Ft.envMapIntensity.value=L.environmentIntensity),Ft.dfgLUT!==void 0&&(Ft.dfgLUT.value=L_()),Ji){if(rt.setValue(k,"toneMappingExposure",A.toneMappingExposure),Te.needsLights&&i0(Ft,Er),ue&&G.fog===!0&&oe.refreshFogUniforms(Ft,ue),oe.refreshMaterialUniforms(Ft,G,ge,Ce,v.state.transmissionRenderTarget[T.id]),Te.needsLights&&Te.numLightProbeGrids>0){let gt=S,kt=0;for(let hi of v.state.lightProbeGridArray)hi.texture!==null&&(gt.textures[kt]=hi.texture,gt.min[kt]=hi.boundingBox.min,gt.max[kt]=hi.boundingBox.max,gt.resolution[kt]=hi.resolution,gt.intensity[kt]=hi.intensity,kt++);for(let hi in gt)gt[hi].length=kt;Ft.probesSH.value=gt.textures,Ft.probesMin.value=gt.min,Ft.probesMax.value=gt.max,Ft.probesResolution.value=gt.resolution,Ft.probesIntensity.value=gt.intensity}ws.upload(k,fd(Te),Ft,Ge)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(ws.upload(k,fd(Te),Ft,Ge),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&rt.setValue(k,"center",H.center),rt.setValue(k,"modelViewMatrix",H.modelViewMatrix),rt.setValue(k,"normalMatrix",H.normalMatrix),rt.setValue(k,"modelMatrix",H.matrixWorld),G.uniformsGroups!==void 0){let gt=G.uniformsGroups;for(let kt=0,hi=gt.length;kt<hi;kt++){let gd=gt[kt];xe.update(gd,Jt),xe.bind(gd,Jt)}}return Jt}function i0(T,L){T.ambientLightColor.needsUpdate=L,T.sunLights.needsUpdate=L,T.sunLightShadows.needsUpdate=L,T.directionalLights.needsUpdate=L,T.directionalLightShadows.needsUpdate=L,T.pointLights.needsUpdate=L,T.pointLightShadows.needsUpdate=L,T.spotLights.needsUpdate=L,T.spotLightShadows.needsUpdate=L,T.rectAreaLights.needsUpdate=L,T.hemisphereLights.needsUpdate=L}function r0(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(T,L,X){let G=De.get(T);G.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),De.get(T.texture).__webglTexture=L,De.get(T.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:X,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,L){let X=De.get(T);X.__webglFramebuffer=L,X.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(T,L=0,X=0){Z=T,j=L,F=X;let G=null,H=!1,ue=!1;if(T){let de=De.get(T);if(de.__useDefaultFramebuffer!==void 0){ce.bindFramebuffer(k.FRAMEBUFFER,de.__webglFramebuffer),fe.copy(T.viewport),Me.copy(T.scissor),Ie=T.scissorTest,ce.viewport(fe),ce.scissor(Me),ce.setScissorTest(Ie),q=-1;return}else if(de.__webglFramebuffer===void 0)Ge.setupRenderTarget(T);else if(de.__hasExternalTextures)Ge.rebindTextures(T,De.get(T.texture).__webglTexture,De.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ue=T.depthTexture;if(de.__boundDepthTexture!==Ue){if(Ue!==null&&De.has(Ue)&&(T.width!==Ue.image.width||T.height!==Ue.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(T)}}let ve=T.texture;(ve.isData3DTexture||ve.isDataArrayTexture||ve.isCompressedArrayTexture)&&(ue=!0);let Pe=De.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Pe[L])?G=Pe[L][X]:G=Pe[L],H=!0):T.samples>0&&Ge.useMultisampledRTT(T)===!1?G=De.get(T).__webglMultisampledFramebuffer:Array.isArray(Pe)?G=Pe[X]:G=Pe,fe.copy(T.viewport),Me.copy(T.scissor),Ie=T.scissorTest}else fe.copy(Le).multiplyScalar(ge).round(),Me.copy(at).multiplyScalar(ge).round(),Ie=dt;if(X!==0&&(G=D),ce.bindFramebuffer(k.FRAMEBUFFER,G)&&ce.drawBuffers(T,G),ce.viewport(fe),ce.scissor(Me),ce.setScissorTest(Ie),H){let de=De.get(T.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+L,de.__webglTexture,X)}else if(ue){let de=L;for(let ve=0;ve<T.textures.length;ve++){let Pe=De.get(T.textures[ve]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+ve,Pe.__webglTexture,X,de)}}else if(T!==null&&X!==0){let de=De.get(T.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,de.__webglTexture,X)}q=-1};function md(T){let L=De.get(T);return(L.__readFormat!==T.format||L.__readType!==T.type)&&(L.__readFormat=T.format,L.__readType=T.type,L.__formatReadable=wt.textureFormatReadable(T.format),L.__typeReadable=wt.textureTypeReadable(T.type)),L}this.readRenderTargetPixels=function(T,L,X,G,H,ue,Ee,de=0){if(!(T&&T.isWebGLRenderTarget)){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=De.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ee!==void 0&&(ve=ve[Ee]),Array.isArray(ve)&&(ve=ve[0]),ve){let Pe=ce.getBoundFramebuffer(k.READ_FRAMEBUFFER);ce.bindFramebuffer(k.READ_FRAMEBUFFER,ve);try{let Ue=T.textures[de],Qe=Ue.format,Ae=Ue.type;T.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+de);let $e=md(Ue);if($e.__formatReadable===!1){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if($e.__typeReadable===!1){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=T.width-G&&X>=0&&X<=T.height-H&&k.readPixels(L,X,G,H,ae.convert(Qe),ae.convert(Ae),ue)}finally{ce.bindFramebuffer(k.READ_FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(T,L,X,G,H,ue,Ee,de=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=De.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ee!==void 0&&(ve=ve[Ee]),Array.isArray(ve)&&(ve=ve[0]),ve)if(L>=0&&L<=T.width-G&&X>=0&&X<=T.height-H){let Pe=ce.getBoundFramebuffer(k.READ_FRAMEBUFFER);ce.bindFramebuffer(k.READ_FRAMEBUFFER,ve);let Ue=T.textures[de],Qe=Ue.format,Ae=Ue.type;T.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+de);let $e=md(Ue);if($e.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if($e.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Rt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Rt),k.bufferData(k.PIXEL_PACK_BUFFER,ue.byteLength,k.STREAM_READ),k.readPixels(L,X,G,H,ae.convert(Qe),ae.convert(Ae),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),ce.bindFramebuffer(k.READ_FRAMEBUFFER,Pe);let pt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await wf(k,pt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Rt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ue),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Rt),k.deleteSync(pt),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,L=null,X=0){let G=Math.pow(2,-X),H=Math.floor(T.image.width*G),ue=Math.floor(T.image.height*G),Ee=L!==null?L.x:0,de=L!==null?L.y:0;Ge.setTexture2D(T,0),ce.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,X,0,0,Ee,de,H,ue),ce.unbindTexture()},this.copyTextureToTexture=function(T,L,X=null,G=null,H=0,ue=0){let Ee,de,ve,Pe,Ue,Qe,Ae,$e,Rt,pt=T.isCompressedTexture?T.mipmaps[ue]:T.image;if(X!==null)Ee=X.max.x-X.min.x,de=X.max.y-X.min.y,ve=X.isBox3?X.max.z-X.min.z:1,Pe=X.min.x,Ue=X.min.y,Qe=X.isBox3?X.min.z:0;else{let rt=Math.pow(2,-H);Ee=Math.floor(T.width*rt),de=Math.floor(T.height*rt),T.isDataArrayTexture?ve=pt.depth:T.isData3DTexture?ve=Math.floor(pt.depth*rt):ve=1,Pe=0,Ue=0,Qe=0}G!==null?(Ae=G.x,$e=G.y,Rt=G.z):(Ae=0,$e=0,Rt=0);let ft=ae.convert(L.format),Zt=ae.convert(L.type),Te;L.isData3DTexture?(Ge.setTexture3D(L,0),Te=k.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(Ge.setTexture2DArray(L,0),Te=k.TEXTURE_2D_ARRAY):(Ge.setTexture2D(L,0),Te=k.TEXTURE_2D),ce.activeTexture(k.TEXTURE0),ce.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,L.flipY),ce.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),ce.pixelStorei(k.UNPACK_ALIGNMENT,L.unpackAlignment);let rn=ce.getParameter(k.UNPACK_ROW_LENGTH),ot=ce.getParameter(k.UNPACK_IMAGE_HEIGHT),yr=ce.getParameter(k.UNPACK_SKIP_PIXELS),Jt=ce.getParameter(k.UNPACK_SKIP_ROWS),Za=ce.getParameter(k.UNPACK_SKIP_IMAGES);ce.pixelStorei(k.UNPACK_ROW_LENGTH,pt.width),ce.pixelStorei(k.UNPACK_IMAGE_HEIGHT,pt.height),ce.pixelStorei(k.UNPACK_SKIP_PIXELS,Pe),ce.pixelStorei(k.UNPACK_SKIP_ROWS,Ue),ce.pixelStorei(k.UNPACK_SKIP_IMAGES,Qe);let Ji=T.isDataArrayTexture||T.isData3DTexture,Er=L.isDataArrayTexture||L.isData3DTexture;if(T.isDepthTexture){let rt=De.get(T),Ft=De.get(L),Vn=De.get(rt.__renderTarget),gt=De.get(Ft.__renderTarget);ce.bindFramebuffer(k.READ_FRAMEBUFFER,Vn.__webglFramebuffer),ce.bindFramebuffer(k.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let kt=0;kt<ve;kt++)Ji&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,De.get(T).__webglTexture,H,Qe+kt),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,De.get(L).__webglTexture,ue,Rt+kt)),k.blitFramebuffer(Pe,Ue,Pe+Ee,Ue+de,Ae,$e,Ae+Ee,$e+de,k.DEPTH_BUFFER_BIT,k.NEAREST);ce.bindFramebuffer(k.READ_FRAMEBUFFER,null),ce.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(H!==0||T.isRenderTargetTexture||De.has(T)){let rt=De.get(T),Ft=De.get(L);ce.bindFramebuffer(k.READ_FRAMEBUFFER,B),ce.bindFramebuffer(k.DRAW_FRAMEBUFFER,Y);for(let Vn=0;Vn<ve;Vn++)Ji?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,rt.__webglTexture,H,Qe+Vn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,rt.__webglTexture,H),Er?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ft.__webglTexture,ue,Rt+Vn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ft.__webglTexture,ue),H!==0?k.blitFramebuffer(Pe,Ue,Pe+Ee,Ue+de,Ae,$e,Ae+Ee,$e+de,k.COLOR_BUFFER_BIT,k.NEAREST):Er?k.copyTexSubImage3D(Te,ue,Ae,$e,Rt+Vn,Pe,Ue,Ee,de):k.copyTexSubImage2D(Te,ue,Ae,$e,Pe,Ue,Ee,de);ce.bindFramebuffer(k.READ_FRAMEBUFFER,null),ce.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Er?T.isDataTexture||T.isData3DTexture?k.texSubImage3D(Te,ue,Ae,$e,Rt,Ee,de,ve,ft,Zt,pt.data):L.isCompressedArrayTexture?k.compressedTexSubImage3D(Te,ue,Ae,$e,Rt,pt.width,pt.height,ve,ft,pt.data):k.texSubImage3D(Te,ue,Ae,$e,Rt,Ee,de,ve,ft,Zt,pt):T.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,ue,Ae,$e,Ee,de,ft,Zt,pt.data):T.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,ue,Ae,$e,pt.width,pt.height,ft,pt.data):k.texSubImage2D(k.TEXTURE_2D,ue,Ae,$e,Ee,de,ft,Zt,pt);ce.pixelStorei(k.UNPACK_ROW_LENGTH,rn),ce.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ot),ce.pixelStorei(k.UNPACK_SKIP_PIXELS,yr),ce.pixelStorei(k.UNPACK_SKIP_ROWS,Jt),ce.pixelStorei(k.UNPACK_SKIP_IMAGES,Za),ue===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&k.generateMipmap(Te),ce.unbindTexture()},this.initRenderTarget=function(T){De.get(T).__webglFramebuffer===void 0&&Ge.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ge.setTextureCube(T,0):T.isData3DTexture?Ge.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ge.setTexture2DArray(T,0):Ge.setTexture2D(T,0),ce.unbindTexture()},this.resetState=function(){j=0,F=0,Z=null,ce.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ze._getUnpackColorSpace()}};var au=Math.PI/180,op=(n,e)=>n.map((t,i)=>e[0].map((r,s)=>t.reduce((a,o,l)=>a+n[i][l]*e[l][s],0)));var lp=([n,e,t])=>{let i=Math.cos,r=Math.sin;return n*=au,e*=au,t*=au,op(op([[1,0,0],[0,i(n),-r(n)],[0,r(n),i(n)]],[[i(e),0,r(e)],[0,1,0],[-r(e),0,i(e)]]),[[i(t),-r(t),0],[r(t),i(t),0],[0,0,1]])};var D_=()=>[1,0,0,0,0,1,0,0,0,0,1,0],We={id:D_,mul:(n,e)=>{let t=new Array(12);for(let i=0;i<3;i++)for(let r=0;r<4;r++)t[i*4+r]=n[i*4]*e[r]+n[i*4+1]*e[4+r]+n[i*4+2]*e[8+r]+(r===3?n[i*4+3]:0);return t},chain:(...n)=>n.reduce(We.mul),move:(n,e,t)=>[1,0,0,n,0,1,0,e,0,0,1,t],scale:(n,e=n,t=n)=>[n,0,0,0,0,e,0,0,0,0,t,0],rot:(n,e,t)=>{let i=lp([n,e,t]);return[...i[0],0,...i[1],0,...i[2],0]},pt:(n,e)=>[n[0]*e[0]+n[1]*e[1]+n[2]*e[2]+n[3],n[4]*e[0]+n[5]*e[1]+n[6]*e[2]+n[7],n[8]*e[0]+n[9]*e[1]+n[10]*e[2]+n[11]]};var k_={south:(n,e)=>[[n[0],e[1],e[2]],[n[0],n[1],e[2]],[e[0],n[1],e[2]],[e[0],e[1],e[2]]],north:(n,e)=>[[e[0],e[1],n[2]],[e[0],n[1],n[2]],[n[0],n[1],n[2]],[n[0],e[1],n[2]]],east:(n,e)=>[[e[0],e[1],e[2]],[e[0],n[1],e[2]],[e[0],n[1],n[2]],[e[0],e[1],n[2]]],west:(n,e)=>[[n[0],e[1],n[2]],[n[0],n[1],n[2]],[n[0],n[1],e[2]],[n[0],e[1],e[2]]],up:(n,e)=>[[n[0],e[1],n[2]],[n[0],e[1],e[2]],[e[0],e[1],e[2]],[e[0],e[1],n[2]]],down:(n,e)=>[[n[0],n[1],e[2]],[n[0],n[1],n[2]],[e[0],n[1],n[2]],[e[0],n[1],e[2]]]},N_=(n,e)=>{if(!e)return n;let t="xyz".indexOf(e.axis),i=(t+1)%3,r=(t+2)%3,s=e.angle*Math.PI/180,a=n[i]-e.origin[i],o=n[r]-e.origin[r],l=n.slice();return l[i]=e.origin[i]+a*Math.cos(s)-o*Math.sin(s),l[r]=e.origin[r]+a*Math.sin(s)+o*Math.cos(s),l};function cp(n,e){let t=[],i=r=>e.px?e:e[r.slice(1)];for(let r of n.elements)for(let[s,a]of Object.entries(r.faces)){let[o,l,c,u]=a.uv,h=[[o,l],[o,u],[c,u],[c,l]],d=(a.rotation||0)/90;h=h.map((f,p)=>h[(p+d)%4]),t.push({p:k_[s](r.from,r.to).map(f=>N_(f,r.rotation)),uv:h,tex:i(a.texture),glow:(r.light_emission||0)/15})}return t}var hp=n=>{let e=Math.hypot(...n);return n.map(t=>t/e)},ry=hp([.2,1,-.7]),sy=hp([-.2,1,.7]);var Un=Uint8Array,Ts=Uint16Array,U_=Int32Array,up=new Un([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),dp=new Un([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),O_=new Un([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),fp=function(n,e){for(var t=new Ts(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var r=new U_(t[30]),i=1;i<30;++i)for(var s=t[i];s<t[i+1];++s)r[s]=s-t[i]<<5|i;return{b:t,r}},pp=fp(up,2),mp=pp.b,F_=pp.r;mp[28]=258,F_[258]=28;var gp=fp(dp,0),B_=gp.b,oy=gp.r,cu=new Ts(32768);for(lt=0;lt<32768;++lt)Vi=(lt&43690)>>1|(lt&21845)<<1,Vi=(Vi&52428)>>2|(Vi&13107)<<2,Vi=(Vi&61680)>>4|(Vi&3855)<<4,cu[lt]=((Vi&65280)>>8|(Vi&255)<<8)>>1;var Vi,lt,Ea=(function(n,e,t){for(var i=n.length,r=0,s=new Ts(e);r<i;++r)n[r]&&++s[n[r]-1];var a=new Ts(e);for(r=1;r<e;++r)a[r]=a[r-1]+s[r-1]<<1;var o;if(t){o=new Ts(1<<e);var l=15-e;for(r=0;r<i;++r)if(n[r])for(var c=r<<4|n[r],u=e-n[r],h=a[n[r]-1]++<<u,d=h|(1<<u)-1;h<=d;++h)o[cu[h]>>l]=c}else for(o=new Ts(i),r=0;r<i;++r)n[r]&&(o[r]=cu[a[n[r]-1]++]>>15-n[r]);return o}),Ta=new Un(288);for(lt=0;lt<144;++lt)Ta[lt]=8;var lt;for(lt=144;lt<256;++lt)Ta[lt]=9;var lt;for(lt=256;lt<280;++lt)Ta[lt]=7;var lt;for(lt=280;lt<288;++lt)Ta[lt]=8;var lt,xp=new Un(32);for(lt=0;lt<32;++lt)xp[lt]=5;var lt;var z_=Ea(Ta,9,1);var G_=Ea(xp,5,1),ou=function(n){for(var e=n[0],t=1;t<n.length;++t)n[t]>e&&(e=n[t]);return e},Kn=function(n,e,t){var i=e/8|0;return(n[i]|n[i+1]<<8)>>(e&7)&t},lu=function(n,e){var t=e/8|0;return(n[t]|n[t+1]<<8|n[t+2]<<16)>>(e&7)},V_=function(n){return(n+7)/8|0},H_=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new Un(n.subarray(e,t))};var W_=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],jn=function(n,e,t){var i=new Error(e||W_[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,jn),!t)throw i;return i},X_=function(n,e,t,i){var r=n.length,s=i?i.length:0,a=r*8,o=!t,l=e.i,c=o||l!=2,u=e.f||0,h=e.p||0,d=e.b||0,f=e.l,p=e.d,x=e.m,m=e.n;if(!r||u&&!f)return o?new Un(0):t.subarray(0,e.b||0);o&&(t=new Un(r*3));var g=function(Le){var at=t.length;if(Le>at){var dt=new Un(Math.max(at*2,Le));dt.set(t),t=dt}};do{if(!f){u=Kn(n,h,1);var _=Kn(n,h+1,3);if(h+=3,_)if(_==1)f=z_,p=G_,x=9,m=5;else if(_==2){var v=Kn(n,h,31)+257,b=Kn(n,h+10,15)+4,y=v+Kn(n,h+5,31)+1;h+=14;for(var C=new Un(y),A=new Un(19),I=0;I<b;++I)A[O_[I]]=Kn(n,h+I*3,7);h+=b*3;for(var U=ou(A),D=(1<<U)-1,B=Ea(A,U,1),I=0;I<y;){var Y=B[Kn(n,h,D)];h+=Y&15;var M=Y>>4;if(M<16)C[I++]=M;else{var j=0,F=0;for(M==16?(F=3+Kn(n,h,3),h+=2,j=C[I-1]):M==17?(F=3+Kn(n,h,7),h+=3):M==18&&(F=11+Kn(n,h,127),h+=7);F--;)C[I++]=j}}var Z=C.subarray(0,v),q=C.subarray(v);x=ou(Z),m=ou(q),f=Ea(Z,x,1),p=Ea(q,m,1)}else jn(1);else{var M=V_(h)+4,S=n[M-4]|n[M-3]<<8,w=M+S;if(w>r){l&&jn(0);break}c&&g(d+S),t.set(n.subarray(M,Math.min(w,M+t.length-d)),d),e.b=d+=S,e.p=h=w*8,e.f=u;continue}if(h>a){l&&jn(0);break}}c&&g(d+131072);for(var te=(1<<x)-1,fe=(1<<m)-1,Me=h;;Me=h){var j=f[lu(n,h)&te],Ie=j>>4;if(h+=j&15,h>a){l&&jn(0);break}if(j||jn(2),Ie<256)t[d++]=Ie;else if(Ie==256){Me=h,f=null;break}else{var J=Ie-254;if(Ie>264){var I=Ie-257,pe=up[I];J=Kn(n,h,(1<<pe)-1)+mp[I],h+=pe}var we=p[lu(n,h)&fe],Ce=we>>4;we||jn(3),h+=we&15;var q=B_[Ce];if(Ce>3){var pe=dp[Ce];q+=lu(n,h)&(1<<pe)-1,h+=pe}if(h>a){l&&jn(0);break}c&&g(d+131072);var ge=d+J;if(d<q){var Be=s-q,Tt=Math.min(q,ge);for(Be+d<0&&jn(3);d<Tt;++d)t[d]=i[Be+d]}for(;d<ge;++d)t[d]=t[d-q]}}e.l=f,e.p=Me,e.b=d,e.f=u,f&&(u=1,e.m=x,e.d=p,e.n=m)}while(!u&&(c||d<t.length));return d!=t.length&&o?H_(t,0,d):t.subarray(0,d)};var q_=new Un(0);var Y_=function(n,e){return((n[0]&15)!=8||n[0]>>4>7||(n[0]<<8|n[1])%31)&&jn(6,"invalid zlib data"),(n[1]>>5&1)==+!e&&jn(6,"invalid zlib data: "+(n[1]&32?"need":"unexpected")+" dictionary"),(n[1]>>3&4)+2};function bp(n,e){return X_(n.subarray(Y_(n,e&&e.dictionary),-4),{i:2},e&&e.out,e&&e.dictionary)}var $_=typeof TextDecoder<"u"&&new TextDecoder,Z_=0;try{$_.decode(q_,{stream:!0}),Z_=1}catch{}var _p=n=>new TextDecoder().decode(n);function J_(n){let e=new DataView(n.buffer,n.byteOffset,n.byteLength),t=e.getUint32(16),i=e.getUint32(20);if(n[24]!==8||n[25]!==6)throw new Error("expected 8-bit RGBA");let r=8,s=0,a=[];for(;r<n.length;){let h=e.getUint32(r);_p(n.subarray(r+4,r+8))==="IDAT"&&(a.push(n.subarray(r+8,r+8+h)),s+=h),r+=h+12}let o=new Uint8Array(s);s=0;for(let h of a)o.set(h,s),s+=h.length;let l=bp(o),c=t*4,u=new Uint8Array(c*i);for(let h=0;h<i;h++){let d=l[h*(c+1)];for(let f=0;f<c;f++){let p=f>=4?u[h*c+f-4]:0,x=h?u[(h-1)*c+f]:0,m=f>=4&&h?u[(h-1)*c+f-4]:0,g=p+x-m,_=Math.abs(g-p),M=Math.abs(g-x),S=Math.abs(g-m);u[h*c+f]=l[h*(c+1)+1+f]+[0,p,x,p+x>>1,_<=M&&_<=S?p:M<=S?x:m][d]}}return{w:t,h:i,px:u}}function K_(n,e){let t=e?.animation,i=t?.width||(t?Math.min(n.w,n.h):n.w),r=t?.height||(t?t.width?n.h:Math.min(n.w,n.h):n.h),s=Math.max(1,Math.floor(n.h/r)),a=t?.frametime||1,o=(t?.frames||Array.from({length:s},(l,c)=>c)).map(l=>typeof l=="number"?{i:l,ticks:a}:{i:l.index,ticks:l.time||a});return{w:i,h:r,n:s,px:n.px,order:o,blend:!!t?.interpolate,total:o.reduce((l,c)=>l+c.ticks,0)}}function Mp(n){let e=r=>n[r]?JSON.parse(_p(n[r])):null,t=(r,s,a)=>{let[o,l]=r.includes(":")?r.split(":"):["minecraft",r];return`assets/${o}/${s}/${l}.${a}`},i=[];for(let r of Object.keys(n).sort()){let s=r.match(/^assets\/minecraft\/models\/item\/([a-z_]+)\.json$/);if(!s)continue;let a=e(r),o=a.elements?a:e(t(a.parent,"models","json"));if(!o)throw new Error(`${r} names a model that is not there`);let l={};for(let[c,u]of Object.entries(o.textures)){if(u.startsWith("#"))continue;let h=t(u,"textures","png");l["#"+c]=K_(J_(n[h]),e(h+".mcmeta"))}for(let[c,u]of Object.entries(o.textures))u.startsWith("#")&&(l["#"+c]=l[u]);i.push({base:s[1],id:(a.parent||s[1]).split("/").pop(),model:o,tex:l})}return i}function vp(n,e){if(n.order.length<2)return[n.order[0].i,n.order[0].i,0];let t=Math.floor(e)%n.total,i=0;for(;t>=n.order[i].ticks;)t-=n.order[i++].ticks;let r=n.order[i],s=n.order[(i+1)%n.order.length];return[r.i,s.i,n.blend?t/r.ticks:0]}var $l=n=>new mt().set(...n,0,0,0,1),lr=1/16,j_="centroid out vec2 vUv; flat out vec4 vBox; flat out int vT; in vec4 box; in float sheet; out vec3 vN; out vec3 vC; in vec3 tone; uniform bool world; void main() { vUv = uv; vBox = box; vT = int(sheet); vC = tone; mat3 m = mat3(modelMatrix); vN = world ? normalize(m * normal) : normalize(mat3(viewMatrix) * m * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",Q_=n=>`if (vT == ${n}) { c = texture(t${n}, vec3(q, f${n}.x)); if (f${n}.z > 0.) c.rgb = mix(c.rgb, texture(t${n}, vec3(q, f${n}.y)).rgb, f${n}.z); }`,eM=`precision highp float; precision highp sampler2DArray; centroid in vec2 vUv; flat in vec4 vBox; flat in int vT; in vec3 vN; in vec3 vC; out vec4 o; uniform sampler2DArray t0, t1, t2, t3; uniform vec3 f0, f1, f2, f3; uniform bool world, tex;
void main() { vec3 n = normalize(vN); vec4 c = vec4(vC, 1.); if (tex) { vec2 q = clamp(vUv, vBox.xy, vBox.zw); ${[0,1,2,3].map(Q_).join(" ")} if (c.a < .1) discard; }
float s = world ? min(1., .4 + .6 * (max(0., dot(vec3(.1617, .8085, -.5659), n)) + max(0., dot(vec3(-.1617, .8085, .5659), n)))) : min(1., .72 + .28 * max(0., n.z) + .1 * max(0., n.y)); o = vec4(c.rgb * s, c.a); }`,tM=()=>{let n=new tr(new Uint8Array(4),1,1,1);return n.needsUpdate=!0,n},nM=tM(),Zl=(n,e,t,i=1)=>{let r=new tr(n,e,t,i);return r.format=Mn,r.type=ln,r.magFilter=r.minFilter=bt,r.generateMipmaps=!1,r.needsUpdate=!0,r},Jl=(n,e)=>new hn({glslVersion:Fr,vertexShader:j_,fragmentShader:eM,transparent:!0,side:vi,uniforms:{...Object.fromEntries([0,1,2,3].flatMap(t=>[["t"+t,{value:n?.[t]||nM}],["f"+t,{value:new V}]])),world:{value:e},tex:{value:!!n}}});function Kl(n){let e=[],t=[],i=[],r=[],s=[],a=[],o=[],l=new V,c=new V;n.forEach((h,d)=>{l.fromArray(h.p[1]).sub(c.fromArray(h.p[0]));let f=new V().fromArray(h.p[2]).sub(c);l.cross(f).normalize();let p=h.uv||[[0,0]],x=2e-4,m=p.map(M=>M[0]/16),g=p.map(M=>M[1]/16),_=[Math.min(...m)+x,Math.min(...g)+x,Math.max(...m)-x,Math.max(...g)-x];h.p.forEach((M,S)=>{r.push(..._),a.push(h.sheet||0),e.push(...M),t.push(l.x,l.y,l.z),i.push(...h.uv?h.uv[S].map(w=>w/16):[0,0]),s.push(...(h.color||[255,255,255]).map(w=>w/255))}),o.push(d*4,d*4+1,d*4+2,d*4,d*4+2,d*4+3)});let u=new Ln;for(let[h,d,f]of[["position",e,3],["normal",t,3],["uv",i,2],["box",r,4],["sheet",a,1],["tone",s,3]])u.setAttribute(h,new Bt(d,f));return u.setIndex(o),u}var{sin:Ei,cos:Sp,sqrt:uu,PI:Ti}=Math,hu=180/Ti,jl=(n,e,t)=>We.chain(We.rot(0,0,t*hu),We.rot(0,e*hu,0),We.rot(n*hu,0,0)),iM=We.chain(We.scale(.9375),We.scale(-1,-1,1),We.move(0,-1.501,0)),rM=n=>{let e=n?3:4;return{head:[[-4,-8,-4,8,8,8],[0,0],[32,0],.5],body:[[-4,0,-2,8,12,4],[16,16],[16,32],.25],armR:[[n?-2:-3,-2,-2,e,12,4],[40,16],[40,32],.25],armL:[[-1,-2,-2,e,12,4],[32,48],[48,48],.25],legR:[[-2,0,-2,4,12,4],[0,16],[0,32],.25],legL:[[-2,0,-2,4,12,4],[16,48],[0,48],.25]}};function sM([n,e,t,i,r,s],[a,o],l=0){let[c,u,h,d,f,p]=[n-l,e-l,t-l,n+i+l,e+r+l,t+s+l],x=(g,_)=>_?[g[0],g[3],g[2],g[1]]:g,m=(g,_,M,S,w,v)=>({p:x(g,v),uv:x([[_,M],[_,M+w],[_+S,M+w],[_+S,M]].map(b=>b.map(y=>y/4)),v)});return[m([[c,u,p],[c,u,h],[d,u,h],[d,u,p]],a+s,o,i,s),m([[c,f,p],[c,f,h],[d,f,h],[d,f,p]],a+s+i,o,i,s,!0),m([[c,u,p],[c,f,p],[c,f,h],[c,u,h]],a,o+s,s,r),m([[c,u,h],[c,f,h],[d,f,h],[d,u,h]],a+s,o+s,i,r),m([[d,u,h],[d,f,h],[d,f,p],[d,u,p]],a+s+i,o+s,s,r),m([[d,u,p],[d,f,p],[c,f,p],[c,u,p]],a+2*s+i,o+s,i,r)]}function aM(n,e,t,i=0){let r=n?2.5:2,s=Sp(e*.09)*.05+.05,a=Ei(e*.067)*.05,o=t?Ei(uu(t)*2*Ti)*.2:0,l={x:-Ti/10,y:o,z:0},c={x:o,y:o,z:0};if(t){let p=1-(1-t)**4;l.x-=Ei(p*Ti)*1.2+Ei(t*Ti)*.7*.75,l.y+=o*2,l.z+=Ei(t*Ti)*-.4}l.z+=s,l.x+=a,c.z-=s,c.x-=a;let u=(p,x,m,g)=>We.chain(iM,We.move(p*lr,x*lr,m*lr),g),h=jl(l.x,l.y,l.z),d=-Sp(o)*5,f=Ei(o)*5;return{head:u(0,0,0,jl(0,i,0)),body:u(0,0,0,jl(0,o,0)),armR:u(d,r,f,h),armL:u(-d,r,-f,jl(c.x,c.y,c.z)),legR:u(-1.9,12,0,We.id()),legL:u(1.9,12,0,We.id()),hand:We.chain(u(d+(n?.5:0),r,f,h),We.rot(-90,0,0),We.rot(0,180,0),We.move(lr,.125,-.625))}}var ec=300;function wp(n){let e=Ei(n*n*Ti),t=Ei(uu(n)*Ti);return We.chain(We.move(-.4*t,.2*Ei(uu(n)*2*Ti),-.2*Ei(n*Ti)),We.move(.56,-.52,-.72),We.rot(0,45-e*20,0),We.rot(0,0,-20*t),We.rot(-80*t,0,0),We.rot(0,-45,0))}var Ql=class{constructor(){this.group=new $n,this.meshes={},this.slim=!1}wear({px:e,size:t,slim:i}){this.group.clear();for(let o of Object.values(this.meshes).flat())o.geometry.dispose(),o.material.dispose();this.tex?.dispose(),this.meshes={},this.slim=i;let r=t/64,s=new Uint8Array(e),a=Object.entries(rM(i));this.tex=Zl(s,t,t);for(let[,[[,,,o,l,c],[u,h]]]of a)for(let d=h*r;d<(h+c+l)*r;d++)for(let f=u*r;f<(u+2*(o+c))*r;f++)s[(d*t+f)*4+3]=255;for(let[o,[l,c,u,h]]of a)this.meshes[o]=[[c,0],[u,h]].map(([d,f],p)=>{let x=new Qt(Kl(sM(l,d,f)),Jl([this.tex],!0));return x.material.transparent=!!p,p&&(x.material.side=Dn),x.renderOrder=p+1,x.matrixAutoUpdate=!1,x.frustumCulled=!1,this.group.add(x),x})}hold(e,t,i){let r=aM(this.slim,e,t,i);for(let[s,a]of Object.entries(this.meshes)){let o=$l(We.mul(r[s],We.scale(lr)));for(let l of a)l.matrix.copy(o),l.matrixWorldNeedsUpdate=!0}return r.hand}};var yp={day:{sky:[168,208,236],grass:[126,178,92],tree:[122,92,66],leaf:[84,140,74]},night:{sky:[27,32,50],grass:[52,78,62],tree:[58,48,48],leaf:[38,62,54]}},As=26,oM=(n,e)=>{let t=Math.imul(n+97,374761393)^Math.imul(e+41,668265263);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296},du=(n,e)=>{let t=Math.hypot(n,e),i=Math.abs(-.848*n+.53*e),r=Math.max(0,Math.min(1,(t-7)/9))*(-.53*n-.848*e>0?Math.max(0,Math.min(1,(i-3)/5)):1);return Math.round(r*(2.1*Math.sin(n*.27+1)+1.9*Math.cos(e*.23-.6)+1.2))},lM=[[-3,-20],[7,-17],[-19,-5],[16,-9],[-13,13],[10,16],[18,6],[-19,4],[1,20]],Ep=n=>yp[n?"night":"day"].sky;function Tp(){let n=[],e=[],t=[],i=[],r=(c,u,h)=>{let d=n.length/3;c.forEach(f=>{n.push(...f),e.push(u),t.push(h)}),i.push(d,d+1,d+2,d,d+2,d+3)},s=(c,u,h,d,f,p,x,m=1)=>{r([[c,f,h],[c,f,p],[d,f,p],[d,f,h]],m,x),r([[c,f,p],[c,u,p],[d,u,p],[d,f,p]],.82*m,x),r([[d,f,h],[d,u,h],[c,u,h],[c,f,h]],.82*m,x),r([[d,f,p],[d,u,p],[d,u,h],[d,f,h]],.66*m,x),r([[c,f,h],[c,u,h],[c,u,p],[c,f,p]],.66*m,x),r([[c,u,p],[c,u,h],[d,u,h],[d,u,p]],.55*m,x)};for(let c=-As;c<As;c++)for(let u=-As;u<As;u++){if(Math.hypot(c+.5,u+.5)>As)continue;let h=du(c,u),d=.955+.045*oM(c,u),f=c-.5,p=u-.5;r([[f,h,p],[f,h,p+1],[f+1,h,p+1],[f+1,h,p]],d,0);for(let[x,m,g,_]of[[0,1,.82,M=>[[f,h,p+1],[f,M,p+1],[f+1,M,p+1],[f+1,h,p+1]]],[0,-1,.82,M=>[[f+1,h,p],[f+1,M,p],[f,M,p],[f,h,p]]],[1,0,.66,M=>[[f+1,h,p+1],[f+1,M,p+1],[f+1,M,p],[f+1,h,p]]],[-1,0,.66,M=>[[f,h,p],[f,M,p],[f,M,p+1],[f,h,p+1]]]]){let M=du(c+x,u+m);M<h&&r(_(M),g*d,0)}}for(let[c,u]of lM){let h=du(c,u),d=c-.5,f=u-.5;s(d,h,f,d+1,h+4,f+1,1),s(d-1,h+3,f-2,d+2,h+5,f+3,2),s(d-2,h+3,f-1,d+3,h+5,f+2,2,.985),s(d-1,h+5,f,d+2,h+6,f+1,2),s(d,h+5,f-1,d+1,h+6,f+2,2,.985)}let a=new Ln;a.setAttribute("position",new Bt(n,3)),a.setAttribute("tone",new Bt(e,1)),a.setAttribute("kind",new Bt(t,1)),a.setIndex(i);let o=new hn({glslVersion:Fr,uniforms:{sky:{value:new V},c:{value:[0,1,2].map(()=>new V)},feet:{value:0}},vertexShader:"in float tone; in float kind; out vec3 at; out float l; flat out int k; void main() { at = position; l = tone; k = int(kind); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`precision highp float; in vec3 at; in float l; flat in int k; out vec4 o; uniform vec3 sky, c[3]; uniform float feet; void main() { float d = length(at.xz), s = feet * (1. - smoothstep(.18, .62, d)) * step(abs(at.y), .01); o = vec4(mix((k == 0 ? c[0] : k == 1 ? c[1] : c[2]) * l * (1. - .38 * s), sky, smoothstep(9., ${As-2}., d)), 1.); }`}),l=new Qt(a,o);return l.frustumCulled=!1,l.renderOrder=0,{mesh:l,look(c,u){let h=yp[c?"night":"day"],d=(f,p)=>f.set(...p.map(x=>x/255));d(o.uniforms.sky.value,h.sky),[h.grass,h.tree,h.leaf].forEach((f,p)=>d(o.uniforms.c.value[p],f)),o.uniforms.feet.value=u?1:0}}}var Ap={light:7896455,dark:2369067},cM={D:7.8,AIM:1.58,UP:5,SIDE:n=>n<480?.18:.1},tc=class{constructor(e){this.r=e,e.autoClear=!1,e.outputColorSpace=Ir,e.toneMapping=kn,Ze.enabled=!1,this.cam=new sn(28,1,.1,1e3),this.flat=new bs(-8,8,8,-8,-100,100),this.scene=new ms,this.spot=new $n,this.spot.matrixAutoUpdate=!1,this.scene.add(this.spot),this.player=new Ql,this.scene.add(this.player.group),this.age=0,this.rest=0,this.lag=[0,0],this.pad=0,this.mode="free",this.night=!1,this.play=!0,this.tick=0,this.home(),this.swung=-1e4,this.dirty=!0}home(){this.az=-32,this.el=14,this.turned=[0,0],this.zoom=1,this.pan=[0,0],this.dirty=!0}show(e,t=1){this.mesh&&(this.spot.remove(this.mesh),this.mesh.geometry.dispose(),this.pics.forEach(o=>o.dispose()),this.mesh.material.dispose());let i=Object.keys(e.tex).filter(o=>o!=="#particle").slice(0,4),r=e.model.elements.flatMap(o=>Object.entries(o.faces).map(([l,c])=>({...cp({elements:[{...o,faces:{[l]:c}}]},{px:1})[0],name:o.name,sheet:Math.max(0,i.indexOf(c.texture))})));this.strips=i.map(o=>e.tex[o]),this.pics=this.strips.map(o=>Zl(o.px.subarray(0,o.w*o.h*4*o.n),o.w,o.h,o.n));let s=Kl(r);this.mids=r.map(o=>new V(...[0,1,2].map(l=>(o.p[0][l]+o.p[2][l])/2))),this.mesh=new Qt(s,Jl(this.pics,!1)),this.mesh.frustumCulled=!1,this.mesh.renderOrder=3,this.spot.add(this.mesh),this.it=e,this.moving=this.strips.some(o=>o.order.length>1);let a=new Mi;r.forEach(o=>{/^effect/.test(o.name||"")||o.p.forEach(l=>a.expandByPoint(new V(...l)))}),this.mid=a.getCenter(new V).toArray(),this.big=Math.max(46*t,...a.getSize(new V).toArray()),this.dirty=!0}sort(e){e.updateMatrixWorld(),this.spot.updateMatrixWorld(!0);let t=new mt().copy(e.matrixWorld).invert().multiply(this.spot.matrixWorld).elements,i=this.mids,r=i.length,s=this.mesh.geometry.index,a=s.array;this.far?.length!==r&&(this.far=new Float64Array(r),this.line=Array.from(i,(l,c)=>c));let o=this.far;for(let l=0;l<r;l++){let c=i[l],u=t[0]*c.x+t[4]*c.y+t[8]*c.z+t[12],h=t[1]*c.x+t[5]*c.y+t[9]*c.z+t[13],d=t[2]*c.x+t[6]*c.y+t[10]*c.z+t[14];o[l]=e.isPerspectiveCamera?Math.hypot(u,h,d):-d}this.line.sort((l,c)=>o[c]-o[l]||l-c);for(let l=0;l<r;l++){let c=this.line[l]*4,u=l*6;a[u]=a[u+3]=c,a[u+1]=c+1,a[u+2]=a[u+4]=c+2,a[u+5]=c+3}s.needsUpdate=!0}draw(e){this.sort(e),this.r.render(this.scene,e)}resize(e,t,i){this.w=e,this.h=t,this.r.setPixelRatio(i),this.r.setSize(e,t,!1),this.dirty=!0}size(){let e=Math.tan(14*Math.PI/180);return this.big*1.18/(2*e*Math.min(1,this.w/(this.h-this.pad)*1.02))}drag(e,t){if(this.mode!=="slot"){if(this.mode==="hand"){let[i,r]=this.turned;this.turned=[i-e*.2,Math.max(-50,Math.min(50,r-t*.2))]}else this.az+=e*.45,this.mode==="free"&&(this.el=Math.max(-89,Math.min(89,this.el+t*.45)));this.dirty=!0}}slide(e,t){this.mode==="free"&&(this.pan[0]+=e/this.h,this.pan[1]+=t/this.h,this.dirty=!0)}near(e){let[t,i]=this.mode==="body"?[.5,3]:[.5,9];this.zoom=Math.max(t,Math.min(i,this.zoom*e)),this.dirty=!0}wear(e){this.player.wear(e),this.dirty=!0}swing(e){e-this.swung<ec||(this.swung=e,this.dirty=!0)}busy(e){return e-this.swung<ec+60}pass(e,t){if(this.play&&this.moving){let i=Math.floor(this.tick);this.tick+=e/50,Math.floor(this.tick)!==i&&(this.dirty=!0)}this.play&&!t&&this.mode==="body"&&(this.age+=e/50,this.rest+=e,this.rest>30&&(this.rest=0,this.dirty=!0)),this.mode==="hand"&&this.lag.forEach((i,r)=>{let s=this.turned[r];i!==s&&(this.lag[r]=Math.abs(s-i)<.05?s:s+(i-s)*.5**(e/50),this.dirty=!0)})}light(e){this.mesh.material.uniforms.world.value=e}frames(){let e=this.mesh.material.uniforms;this.strips.forEach((t,i)=>e["f"+i].value.set(...vp(t,Math.floor(this.tick))))}outside(){let e=Tp();return this.scape=new ms,this.scape.add(e.mesh),e}render(e){let{r:t,w:i,h:r,cam:s,spot:a}=this;if(!this.mesh)return;this.frames();let o=this.it.model.display,l=this.mode==="body"||this.mode==="hand";if(t.setScissorTest(!1),t.setViewport(0,0,i,r),l){this.land||=this.outside(),this.land.look(this.night,this.mode==="body");let x=Ep(this.night);t.setClearColor(x[0]<<16|x[1]<<8|x[2],1)}else t.setClearColor(this.night?Ap.dark:Ap.light,1);t.clear(),this.player.group.visible=this.mode==="body",s.clearViewOffset(),s.aspect=i/r;let c=x=>{a.matrix.copy($l(x)),a.matrixWorldNeedsUpdate=!0},u=x=>{let m=o?.[x]||{},g=m.translation||[0,0,0],_=m.rotation||[0,0,0],M=m.scale||[1,1,1];return We.chain(We.move(g[0]/16,g[1]/16,g[2]/16),We.rot(..._),We.scale(...M),We.move(-.5,-.5,-.5),We.scale(lr))},h=Math.max(0,(e-this.swung)/ec),d=h>=1?0:h,f=Math.max(80,r-this.pad),p=(x,m)=>{let g=-this.az*Math.PI/180,_=this.el*Math.PI/180,M=m/this.zoom;s.fov=28,s.aspect=i/f,s.setViewOffset(i,f,0,0,i,r),s.near=Math.max(.02,M*.02),s.far=M*10+200;let S=new V(Math.sin(g)*Math.cos(_),Math.sin(_),Math.cos(g)*Math.cos(_)).multiplyScalar(M);s.position.set(...x).add(S),s.up.set(0,1,0),s.lookAt(...x),s.updateMatrixWorld();let w=2*M*Math.tan(14*Math.PI/180),v=s.matrixWorld.elements;s.position.addScaledVector(new V(v[0],v[1],v[2]),-this.pan[0]*w).addScaledVector(new V(v[4],v[5],v[6]),this.pan[1]*w),s.updateProjectionMatrix()};if(this.mode==="free")this.light(!1),c(We.id()),p(this.mid,this.size()),this.draw(s);else if(this.mode==="body"){this.light(!0);let x=this.az+32,{D:m,AIM:g,UP:_,SIDE:M}=cM,S=m/Math.min(1,i/f/1.1),w=[this.az,this.el];c(We.chain(We.rot(0,x,0),this.player.hold(this.age,d),u("thirdperson_righthand"))),this.player.group.rotation.y=x*Math.PI/180,[this.az,this.el]=[148,_],p([0,g,0],S),[this.az,this.el]=w,s.setViewOffset(i,f,-M(i)*f/2,0,i,r),s.updateMatrixWorld(),t.render(this.scape,s),this.draw(s)}else if(this.mode==="hand"){this.light(!0);let[x,m]=this.turned,[g,_]=this.lag;c(We.chain(We.rot((m-_)*.1,0,0),We.rot(0,(x-g)*.1,0),wp(d),u("firstperson_righthand"))),s.fov=70,s.near=.02,s.far=80;let M=Math.max(i,f*16/9);s.setViewOffset(M,f,M-i,0,i,r),s.aspect=M/f,s.updateProjectionMatrix(),s.position.set(0,1.62,0),s.rotation.set(-m*Math.PI/180,-x*Math.PI/180,0,"YXZ"),s.updateMatrixWorld(),t.render(this.scape,s),t.clearDepth(),s.position.set(0,0,0),s.rotation.set(0,0,0,"XYZ"),s.updateMatrixWorld(),this.draw(s)}else{this.light(!1),c(We.chain(We.scale(16),u("gui")));let x=8*1.12,m=this.flat;m.left=m.bottom=-x,m.right=m.top=x,m.updateProjectionMatrix();let g=Math.round(Math.min(i*.62,f*.58)),_=54,M=Math.round((i-g)/2),S=Math.round(r-f*.5-g*.4);t.setScissorTest(!0);let w=(v,b,y)=>{let C=Math.max(2,Math.round(y/18));for(let[A,I]of[[0,12106948],[C,3816772]])t.setScissor(v+A,b+A,y-A*2,y-A*2),t.setClearColor(I,1),t.clear();t.setViewport(v,b,y,y),this.draw(m)};w(M,S,g),w(Math.round((i-_)/2),Math.max(this.pad+4,S-_-18),_),t.setScissorTest(!1)}this.dirty=!1}};var hM="grug.myskin.v1",uM=/^data:image\/png;base64,([A-Za-z0-9+/]{40,4000000}={0,2})$/,dM=()=>{try{return localStorage.getItem(hM)}catch{return null}};function fM(n){let e=typeof n=="string"&&uM.exec(n);if(!e)return 0;try{let t=atob(e[1].slice(0,32)),i=r=>(t.charCodeAt(r)<<24|t.charCodeAt(r+1)<<16|t.charCodeAt(r+2)<<8|t.charCodeAt(r+3))>>>0;return t.startsWith(`\x89PNG\r

`)&&atob(n.slice(-24)).includes("IEND")&&i(16)===i(20)&&[64,128,256,512,1024].includes(i(16))?i(16):0}catch{return 0}}async function Rp(n,e,t){let i=new Image;i.src=n,await i.decode();let r=i.naturalWidth,s=document.createElement("canvas");s.width=s.height=r;let a=s.getContext("2d",{willReadFrequently:!0});a.drawImage(i,0,0);let o=a.getImageData(0,0,r,r).data,l=0;for(let c=3;c<o.length;c+=4)o[c]&&l++;if(l<o.length/40)throw new Error("an empty skin");return{px:o,size:r,slim:e,mine:t}}var Cp;async function Pp(n){let e=dM();if(e===Cp)return null;Cp=e;let t=null;try{t=JSON.parse(e)}catch{}if(t&&t.v===1&&fM(t.png))try{return await Rp(t.png,t.slim===!0,!0)}catch{}return Rp(n,!1,!1)}var Hi=null,cr=n=>{let e=Hi;e&&(Hi=null,e.box.remove(),e.btn.setAttribute("aria-expanded","false"),n&&e.btn.focus({preventScroll:!0}))};addEventListener("pointerdown",n=>{Hi&&!Hi.box.contains(n.target)&&!Hi.btn.contains(n.target)&&cr()},!0);addEventListener("resize",()=>cr());addEventListener("scroll",n=>{Hi&&!Hi.box.contains(n.target)&&cr()},!0);function fu(n,e,t,i,r,{cols:s=1,key:a=e,host:o}={}){let l=(h,d)=>[...h.pic?[n("i",{class:"tm-m-pic"},h.pic())]:[],n("span",{},h.label,...d&&h.note?[n("small",{},h.note)]:[])],c=n("button",{type:"button",class:"tm-menu","aria-haspopup":"listbox","aria-expanded":"false","aria-label":`${e}: ${t[i]?.label||""}`,"data-f":a,onclick:()=>Hi?.btn===c?cr(!0):u(),onkeydown:h=>{(h.key==="ArrowDown"||h.key==="ArrowUp")&&(h.preventDefault(),u())}},...l(t[i]||t[0]),n("b",{class:"tm-m-arrow"}));function u(){cr();let h=t.map((S,w)=>n("button",{type:"button",role:"option",class:"tm-m-one",tabindex:"-1","aria-selected":String(w===i),onclick:()=>{cr(!0),r(w)}},...l(S,!0))),d=n("div",{class:"tm-m-box"+(t[0].pic?" has-pics":""),role:"listbox","aria-label":e,popover:"manual",style:`--cols:${s}`},...h);(o||c.closest(".tm")).append(d);try{d.showPopover()}catch{}let f=c.getBoundingClientRect(),p=Math.min(innerWidth-16,Math.max(f.width,d.offsetWidth));d.style.width=p+"px";let x=d.offsetHeight,m=innerHeight-f.bottom<x+16&&f.top>innerHeight-f.bottom;d.style.left=Math.max(8,Math.min(innerWidth-p-8,f.right-p))+"px",d.style.top=Math.max(8,m?f.top-x-8:Math.min(innerHeight-x-8,f.bottom+8))+"px",d.dataset.up=m,Hi={btn:c,box:d},c.setAttribute("aria-expanded","true");let g="",_=0,M=S=>h[Math.max(0,Math.min(h.length-1,S))].focus({preventScroll:!1});M(i),d.addEventListener("keydown",S=>{let w=h.indexOf(document.activeElement),v={ArrowDown:s,ArrowUp:-s,ArrowRight:1,ArrowLeft:-1}[S.key];if(v)M(w+v);else if(S.key==="Home")M(0);else if(S.key==="End")M(h.length);else if(S.key==="Escape")S.stopPropagation(),cr(!0);else{if(S.key==="Tab")return cr(!0);if(S.key.length===1&&S.key!==" "){g=S.timeStamp-_<700?g+S.key:S.key,_=S.timeStamp;let b=t.findIndex(y=>y.label.toLowerCase().startsWith(g.toLowerCase()));b>=0&&M(b)}else return}S.preventDefault()})}return c}var pu=n=>(n/=255)<=.04045?n/12.92:((n+.055)/1.055)**2.4,mu=n=>Math.round(255*Math.min(1,Math.max(0,n<=.0031308?n*12.92:1.055*n**.4166666666666667-.055))),gu=([n,e,t])=>{n=pu(n),e=pu(e),t=pu(t);let i=Math.cbrt(.4122214708*n+.5363325363*e+.0514459929*t),r=Math.cbrt(.2119034982*n+.6806995451*e+.1073969566*t),s=Math.cbrt(.0883024619*n+.2817188376*e+.6299787005*t);return[.2104542553*i+.793617785*r-.0040720468*s,1.9779984951*i-2.428592205*r+.4505937099*s,.0259040371*i+.7827717662*r-.808675766*s]},xu=([n,e,t])=>{let i=(n+.3963377774*e+.2158037573*t)**3,r=(n-.1055613458*e-.0638541728*t)**3,s=(n-.0894841775*e-1.291485548*t)**3;return[mu(4.0767416621*i-3.3077115913*r+.2309699292*s),mu(-1.2684380046*i+2.6097574011*r-.3413193965*s),mu(-.0041960863*i-.7034186147*r+1.707614701*s)]};var Se=(n,e,t=0)=>{let i=Math.imul(n+101,2654435761)^Math.imul(e+211,2246822519)^Math.imul(t+7,3266489917);return i=Math.imul(i^i>>>15,739982445),i^=i>>>13,i=Math.imul(i,695872825),((i^i>>>16)>>>0)/4294967296},pM=(n,e,t,i)=>{let r=Math.hypot(n,e),s=Math.atan2(e,n),a=t-s;for(;a>Math.PI;)a-=2*Math.PI;for(;a<-Math.PI;)a+=2*Math.PI;let o=s+Math.max(-i,Math.min(i,a));return[Math.cos(o)*r,Math.sin(o)*r]};function Ca(n,{L:e,pop:t=1.25,span:i=1,min:r=0}={}){let[s,a,o]=gu(n);s=e??Math.min(.74,Math.max(.42,s+.04));let l=Math.hypot(a,o),c=l>.012?Math.max(t,r/l):1,u=[-.38,-.33,-.27,-.19,-.115,-.045,.04,.135,.25].map((h,d)=>{let f=d-2,p=f<3?(3-f)/3:0,x=f>3?(f-3)/3:0,[m,g]=pM(a*c,o*c,p?-1.25:1.75,p?.42*Math.min(1.35,p):.3*x),_=1+p*.1-x*.35;return xu([Math.min(.97,Math.max(d<2?.1:.13,s+h*i)),m*_+p*.012,g*_-p*.03+x*.012])});return{C:u,mid:u[6]}}var ut=(n,e)=>n.C[Math.max(0,Math.min(8,Math.round(e)+2))],W=(n,e,t)=>[n,Math.max(0,Math.min(6,e)),t],zr=n=>n==="up"?1:n==="down"?-2:n==="east"||n==="west"?-.4:0,mM=!0;var nc=(n,e,t,i)=>mM?(n.includes("u")&&e<i?-1.4:0)+(n.includes("d")&&e>=t-i?-1.1:0):0,zt=(n,e)=>n===0?1:e>1&&n===1?.45:0,On=(n,{seed:e=1,joint:t="ud"}={})=>(i,r,s,a,o,l)=>{if(i==="up"||i==="down"){let g=Math.max(Math.abs(r+.5-a/2),Math.abs(s+.5-o/2));return W(n,3.4+zr(i)-(Math.floor(g)%2?1.3:0))}let c=i==="east"?17:i==="west"?31:i==="north"?47:0,u=(r+.5)/a,h=(5+Math.floor(Se(r+c,3,e)*6))*l,d=Math.floor((s+Se(r+c,9,e)*9*l)/h),f=Se(r+c,d,e+1),p=(l===1?r===0?4.5:r===a-1?1.9:3.5:4.7-2.6*u**1.25)+zr(i)+nc(t,s,o,l);l===1?p+=f>.72?.9:f<.3?-1.1:0:(p+=f>.76?.8:f<.26?-1.2:f<.42?-.45:0,r===0&&(p+=.8));let x=(Math.floor(Se(1+c,1,e)*(o/l-6))+3)*l,m=l===1?a>>1:1+Math.floor(Se(c,2,e)*(a-4));if(l===1)a>2&&r===m&&(s===x||s===x+1)&&(p=.8+(s===x?0:1));else{let g=r-m,_=s-x;g>=0&&g<3&&_>=0&&_<4?p=g===1&&(_===1||_===2)?.4:g===0||_===0?1.8:3:g>=-1&&g<4&&(_===-1||_===4)&&(p+=.8)}return W(n,p)};var N=(n,{glint:e=!0,soft:t=0,seed:i=3}={})=>(r,s,a,o,l,c)=>{if(r==="up")return W(n,c===1?5-(s===o-1||a===0?1:0)+(s===1&&a===l-1?1:0):4.6+zt(l-1-a,c)*1.2-zt(o-1-s,c)-zt(a,c)*.8+(Se(s>>1,a,i)>.85?.7:0));if(r==="down")return W(n,1+zt(s,c)*.6);let u=3.6+zr(r);if(c===1)return a===0?u+=1.7:a===l-1&&l>1&&(u-=1.9),s===0?u+=.8:s===o-1&&(u-=1.1),o>3&&l>3&&(u+=s>0&&s<o-1&&a>0&&a<l-1?s+a<(o+l)/2-1?.7:-.5:0),e&&s===Math.min(1,o-1)&&a===Math.min(1,l-1)&&o>2&&(u=6),W(n,u-t);if(u+=zt(a,c)*1.9-(l>2?zt(l-1-a,c)*2:0)+zt(s,c)*.9-zt(o-1-s,c)*1.1+(s+a<(o+l)*.42?.4:-.35),o>=10&&l>=10){let h=Math.min(s,a,o-1-s,l-1-a);h===3&&(u=s===3||a===3?1.6:2.2),h===4&&(u=a===l-5||s===o-5?5.2:3.4),h<2&&Math.min(s,o-1-s)<3&&Math.min(a,l-1-a)<3&&(u+=.3)}else l>3&&Se(s>>1,a,i)>.9&&(u+=.7);return e&&o>5&&(a===1&&(s===2||s===3)&&(u=6),a===2&&s===2&&(u=5.6)),W(n,u-t)},Ve=(n,{seed:e=4,joint:t="",band:i=9,groove:r=!1,dark:s=0}={})=>(a,o,l,c,u,h)=>{if(a==="up")return W(n,5);if(a==="down")return W(n,1);let d=i*h,f=((l*.5+o)%d+d)%d/h,p=3+(f<1.5?1.7:f<3?.8:f>i-2?-.9:0)+zr(a)-s+nc(t,l,u,h);return h===1?Se(o,l,e)>.93&&(p+=1):(Se(o>>2,l,e)>.93&&(p+=.8),Se(o,l>>2,e+9)>.965&&(p-=.9)),r&&(o<h?p=h===1?1.2:o?2:.6:o>=c-h&&(p=h===1?4.4:o===c-1?5.2:3.6)),W(n,p)},Qn=(n,{seed:e=5,joint:t="",fall:i}={})=>(r,s,a,o,l,c)=>{if(r==="up")return W(n,4.6+(Se(s>>c-1,a,e)>.7?.9:0));if(r==="down")return W(n,.8);let u=i?i((a+.5)/c)+zr(r):2.9+zr(r)+zt(a,c)*1.7-zt(l-1-a,c)*1.4;if(u+=nc(t,a,l,c),c===1){let f=Se(s>>1,a>>1,e);return W(n,u+(f>.68?.7:f<.3?-.7:0))}let h=s+((a/3|0)%2?2:0);if(Se(h/4|0,a/3|0,e)>.45){let f=h%4,p=a%3;u+=f===0&&p===0?-.9:f===2&&p===2||f===1&&p===2?.8:f===1&&p===0?-.5:0}return W(n,u)},vn=(n,{light:e=.9}={})=>(t,i,r,s,a,o)=>{let l=t==="up"?.6:t==="down"?-1.2:t==="east"||t==="west"?-.4:0;if(o===1||s<5){let p=i+r,x=(s+a)/2-1,m=p<x?4.3:p>x+.6?1.8:3.2;return i===0&&r===0&&(m=5.6),i===s-1&&r===a-1&&(m=4.6),s>2&&i===Math.floor(s/3)&&r===Math.floor(a/3)&&(m=6),W(n,m+l,e)}let c=Math.min(i,r,s-1-i,a-1-r),u=r===Math.min(i,r,s-1-i,a-1-r),h=i===Math.min(i,r,s-1-i,a-1-r),d=s>>2,f=c<d?u&&h?5.6:u?4.8:h?4.2:r>a/2&&i>s/2&&a-1-r===s-1-i?2.6:r===a-1-c?1.2:1.9:i+r<(s+a)/2-1?3.9:2.9;return c===d&&i===d&&r===d&&(f=6),c===d&&i===d+1&&r===d&&(f=5.5),i===s-1-d&&r===a-1-d&&(f=4.8),W(n,f+l,e)},hr=(n,{seed:e=6,joint:t="",chips:i=.05,bare:r}={})=>(s,a,o,l,c,u)=>{let h=3.4+zr(s)+nc(t,o,c,u)+zt(a,u)*1.1-zt(l-1-a,u)*1.2+zt(o,u)*.9,d=a/u,f=o/u;l>3*u&&a===(u===1?1:2)&&o>1&&f<c/u*.6&&(h=5.3),u>1&&l>6&&a===3&&o>3&&f<c/u*.4&&(h+=.8);let p=a===0||o===0||a===l-1;return r&&p&&Se(a>>u-1,o>>u-1,e)<i*3?W(r,4.5):r&&u>1&&(a===1||o===1)&&Se(a-1>>1,o-1>>1,e)<i*1.6?W(r,2):W(n,h+(Se(a,o,e+1)>(u===1?.9:.98)?-.8:0))},bu=n=>{let e=n.length,t=n[0].length,i=(s,a)=>s<0||a<0||s>=t||a>=e?0:n[a][s],r=Array.from({length:e*2},()=>new Array(t*2));for(let s=0;s<e;s++)for(let a=0;a<t;a++){let o=i(a,s),l=i(a,s-1),c=i(a+1,s),u=i(a-1,s),h=i(a,s+1);r[s*2][a*2]=u===l&&u!==h&&l!==c?l:o,r[s*2][a*2+1]=l===c&&l!==u&&c!==h?c:o,r[s*2+1][a*2]=h===u&&h!==c&&u!==l?u:o,r[s*2+1][a*2+1]=c===h&&c!==l&&h!==u?h:o}return r},ic=(n,e)=>{let t=n.map(i=>[...i].map(r=>r==="#"?1:0));return e===1?t:bu(t)};var tn=(n,e)=>({1:n.split("|"),2:e.split("|")}),Rs=[tn("#.#|##.|#..|##.|#.#","##...#|##..##|##.##.|####..|###...|####..|##.##.|##..##|##...#|##...."),tn("##.|#.#|##.|#.#|##.","##....|####..|##.##.|##..##|####..|####..|##.##.|##..##|##.##.|####.."),tn("#.#|#.#|###|#.#|#.#","##..##|##..##|##..##|###.##|######|##.###|##..##|##..##|##..##|##..##"),tn("##.|#.#|##.|#..|#..","##....|####..|##.##.|##..##|##.##.|####..|##....|##....|##....|##...."),tn("###|#..|##.|#..|#..","##..##|##.##.|####..|##..##|##.##.|####..|##....|##....|##....|##...."),tn("#.#|#.#|.#.|#.#|#.#","##..##|##..##|.#..#.|.####.|..##..|..##..|.####.|.#..#.|##..##|##..##"),tn("#..|##.|#.#|##.|#..","##....|##....|####..|##.##.|##..##|##..##|##.##.|####..|##....|##...."),tn("#.#|###|#.#|#.#|#.#","##..##|###.##|######|##.#.#|##..##|##..##|##..##|##..##|##..##|##..##"),tn("##.|#.#|##.|##.|#.#","####..|##.##.|##..##|##.##.|####..|###...|####..|##.##.|##..##|##...#"),tn("###|#..|###|#..|###","######|#####.|##....|##....|####..|####..|##....|##....|#####.|######")],Ip=[tn("#.#|##.|#.#","##..##|##.##.|####..|####..|##.##.|##..##"),tn("#.#|.#.|#.#","##..##|.#..#.|..##..|..##..|.#..#.|##..##"),tn("###|.#.|#.#","######|..##..|..##..|.####.|##..##|#....#"),tn("##.|#.#|##.","####..|##.##.|##..#.|####..|##.##.|#####."),tn("#.#|###|#.#","##..##|##..##|###.##|##.###|##..##|##..##")],Aa=Ip,Ra=(n,e)=>tn(n,e),_u=[Aa[0],Aa[3],Aa[4],Ra("##.|##.|#..","####..|##.##.|##.##.|####..|##....|##...."),Ra("###|##.|#..","##..##|##.##.|####..|##.##.|####..|##...."),Aa[1],Ra("#..|##.|#..","##....|####..|##.##.|##.##.|####..|##...."),Aa[2],Ra("##.|##.|#.#","####..|##.##.|####..|####..|##.##.|##..##"),Ra("###|##.|###","######|##....|####..|####..|##....|######")],Cs="abcdefghij";var Lp=72,Cy=Array.from({length:Lp},(n,e)=>{let t=(e+.5)/Lp,i=e*2.399963,r=Math.sqrt(t);return[r*Math.cos(i),r*Math.sin(i),Math.sqrt(1-t)]});var kp=n=>[1,3,5].map(e=>parseInt(n.slice(e,e+2),16)),dr={gold:{c:[246.55,213.9,144.15],L:.7,pop:1.35,min:.11},bronze:{c:[204.88,165.39,115.28],L:.62,pop:1.5,min:.1},brass:{c:[205,178,96],L:.68,pop:1.05,min:.1},copper:{c:[204,128,92],L:.61,pop:1.25,min:.11},steel:{c:[160,168,182],L:.64,pop:1.3,min:.022},silver:{c:[206,214,228],L:.74,pop:1.2,min:.022,span:.95},dark:{c:[84,86,102],L:.43,pop:1.3,min:.03,span:1.05},rose:{c:[226,168,156],L:.7,pop:1.3,min:.07}},fr={blued:{c:[89.84,97.81,120.78],L:.56,pop:1.9,min:.05,span:1.15},steel:{c:[150,160,176],L:.63,pop:1.3,min:.025,span:1.15},bright:{c:[196,208,222],L:.72,pop:1.2,min:.025,span:1.05},black:{c:[81.42,79.4,77.19],L:.47,pop:1.5,span:1.2},damask:{c:[132,134,146],L:.55,pop:1.4,min:.02,span:1.2},bronze:{c:[196,150,92],L:.62,pop:1.3,min:.09,span:1.1},gold:{c:[240,204,120],L:.72,pop:1.2,min:.11,span:1.1},frost:{c:[140,196,220],L:.72,pop:1.3,min:.06,span:1.1},violet:{c:[112,88,150],L:.52,pop:1.4,min:.09,span:1.15},crimson:{c:[140,60,66],L:.5,pop:1.3,min:.1,span:1.15},jade:{c:[92,156,120],L:.6,pop:1.3,min:.08,span:1.1}},rc={purple:{c:[70.9,45.21,89.39],L:.47,pop:1.5,min:.09},green:{c:[48.25,73.11,51.43],L:.46,pop:1.6,min:.09},red:{c:[136.9,36.56,30.99],L:.47,pop:1.4,min:.14},blue:{c:[44,76,122],L:.48,pop:1.5,min:.09},teal:{c:[38,98,98],L:.5,pop:1.5,min:.08},brown:{c:[112,72,42],L:.47,pop:1.4,min:.07},tan:{c:[168,118,70],L:.6,pop:1.3,min:.08},black:{c:[52,48,56],L:.37,pop:1.3,min:.018},white:{c:[214,204,184],L:.76,pop:1.2,min:.03},oxblood:{c:[96,32,34],L:.4,pop:1.4,min:.11}},pr={cherry:{c:[124,65.7,39.88],L:.5,pop:1.35,min:.08},ebony:{c:[40.28,30.43,24.59],L:.4,pop:1.3},ash:{c:[179.64,137.32,97.71],L:.62,pop:1.3,min:.07},oak:{c:[146,104,60],L:.56,pop:1.3,min:.08},walnut:{c:[98,64,42],L:.46,pop:1.35,min:.06},birch:{c:[206,184,146],L:.74,pop:1.2,min:.05},driftwood:{c:[139,129,117],L:.6,pop:1.3,min:.018}},Ps={turquoise:{c:[31.63,135.67,132.94],L:.66,pop:1.5,min:.13,light:{L:.82,pop:1.5,min:.12,span:.7}},emerald:{c:[22.94,120.97,66.97],L:.64,pop:1.6,min:.15,light:{mid:1,L:.82,pop:1.3,min:.15,span:.7}},ruby:{c:[149.97,23.58,37.76],L:.55,pop:1.4,min:.17,light:{mid:1,L:.7,pop:1.3,min:.17,span:.8}},sapphire:{c:[40,88,190],L:.56,pop:1.3,min:.16,light:{mid:1,L:.76,pop:1.1,min:.12,span:.75}},amethyst:{c:[122,52,180],L:.56,pop:1.3,min:.16,light:{mid:1,L:.75,pop:1.1,min:.14,span:.75}},amber:{c:[214,134,32],L:.68,pop:1.25,min:.14,light:{mid:1,L:.82,pop:1.1,min:.14,span:.7}},moonstone:{c:[176,206,232],L:.78,pop:1.3,min:.05,light:{mid:1,L:.88,pop:1.2,min:.05,span:.6}},rose:{c:[222,84,140],L:.64,pop:1.3,min:.16,light:{mid:1,L:.78,pop:1.1,min:.14,span:.7}}},Pa={pink:{c:[200.55,104.14,140.65],L:.62,pop:1.35,min:.16},teal:{c:[40.25,129.67,125.28],L:.56,pop:1.4,min:.1},red:{c:[188,48,44],L:.56,pop:1.25,min:.17},yellow:{c:[230,178,46],L:.74,pop:1.1,min:.14},blue:{c:[46,100,186],L:.56,pop:1.25,min:.14},green:{c:[66,134,72],L:.56,pop:1.3,min:.12},orange:{c:[226,116,40],L:.66,pop:1.15,min:.15},white:{c:[224,222,214],L:.8,pop:1,min:.012,span:.9},lilac:{c:[160,122,200],L:.64,pop:1.2,min:.11}},mr={granite:{c:[128,126,130],L:.6,pop:1.2,min:.012,span:1.05},flint:{c:[72,76,84],L:.46,pop:1.4,min:.02,span:1.2},obsidian:{c:[46,34,62],L:.38,pop:1.5,min:.05,span:1.25},sandstone:{c:[204,172,120],L:.72,pop:1.1,min:.05},slate:{c:[84,104,124],L:.54,pop:1.3,min:.03,span:1.1},moss:{c:[98,116,88],L:.56,pop:1.3,min:.04,span:1.05},bone:{c:[222,210,182],L:.8,pop:1.1,min:.035,span:1.05},redstone:{c:[150,84,70],L:.54,pop:1.2,min:.06,span:1.1}},Mu={red:{c:[186,44,48],L:.54,pop:1.2,min:.15},blue:{c:[52,92,170],L:.54,pop:1.2,min:.12},green:{c:[72,124,70],L:.55,pop:1.2,min:.1},gold:{c:[222,172,60],L:.75,pop:1.05,min:.12},white:{c:[226,220,208],L:.84,pop:1,min:.012},black:{c:[54,50,60],L:.38,pop:1.2,min:.015},purple:{c:[112,66,150],L:.5,pop:1.25,min:.12},orange:{c:[216,112,48],L:.66,pop:1.1,min:.13},pink:{c:[222,128,158],L:.73,pop:1.1,min:.1},linen:{c:[196,172,132],L:.74,pop:1.05,min:.045}};var ur={metal:dr,blade:fr,leather:rc,wood:pr,gem:Ps,paint:Pa,stone:mr,cloth:Mu},se=(...n)=>globalThis.onMat?globalThis.onMat(Dp(...n)):Dp(...n),Dp=(n,e,t={})=>{let i=ur[n][e]||{...Object.values(ur[n])[0],c:kp(e)},{c:r,light:s,...a}=i;return Ca(r,{...a,...t})},Gr=(n,e={})=>{let t=Ps[n]||{...Ps.ruby,c:kp(n)},{mid:i,...r}=t.light;return Ca(i?se("gem",n).mid:t.c,{...r,...e})};var Np=(n,e)=>{let t=Math.max(0,Math.min(1,e))*(n.length-1),i=Math.min(n.length-2,Math.floor(t+1e-9)),r=t-i;return Array.isArray(n[0])?n[i].map((s,a)=>s+(n[i+1][a]-s)*r):n[i]+(n[i+1]-n[i])*r},gM=[[-.1286,.1714],[-.126,.1689],[-.1234,.1664],[-.1197,.1627],[-.1146,.1577],[-.1095,.1527],[-.1058,.1489],[-.1023,.1453],[-.0995,.1422],[-.098,.1403],[-.0965,.1384],[-.095,.1365],[-.0935,.1346],[-.0927,.1334],[-.0921,.1322],[-.0915,.1311],[-.0909,.13],[-.0914,.1298],[-.0935,.1313],[-.0956,.1327],[-.0977,.1341],[-.0998,.1356],[-.105,.1398],[-.1104,.1444],[-.1159,.1489],[-.1214,.1535],[-.1269,.1581],[-.1349,.165],[-.1429,.1719],[-.1508,.1788],[-.1588,.1857],[-.1671,.193],[-.1772,.2021],[-.1872,.2112],[-.1973,.2203],[-.2073,.2294],[-.2183,.2395],[-.2313,.252],[-.2443,.2644],[-.2573,.2769],[-.271,.29],[-.2865,.3051],[-.302,.3201],[-.3175,.3352],[-.333,.3502],[-.3485,.365],[-.364,.3797],[-.3795,.3944],[-.3949,.4089],[-.4096,.422],[-.4242,.4351],[-.4389,.4478],[-.4536,.4604],[-.4683,.4729],[-.4829,.4854],[-.4976,.498],[-.4756,.4756],[-.4425,.4425],[-.4084,.4084],[-.3743,.3743],[-.3296,.3296],[-.2772,.2772],[-.2248,.2248],[-.1572,.1572],[0,0]],xM=[0,.1168,.1974,.2664,.3289,.3877,.4376,.4874,.5345,.574,.6135,.6531,.6869,.7167,.7466,.7764,.8062,.8276,.848,.8683,.8887,.9091,.9244,.9352,.946,.9568,.9675,.9783,.9891,.992,.9931,.9942,.9953,.9964,.9975,.9986,.9997,.9989,.9974,.9959,.9945,.993,.9915,.99,.9886,.9871,.9856,.9842,.9827,.9812,.9798,.9783,.9768,.9753,.9739,.9724,.9709,.9695,.968,.9665,.9651,.9636,.9621,.9606,.9592,.9577,.9562,.9548,.9519],bM=n=>Np(gM,n),_M=n=>Np(xM,n),vu={battle:bM,crescent:n=>{let e=.13+.37*Math.sin(Math.min(1,n/.82)*Math.PI/2)**2.6,t=n>.82?Math.sqrt(Math.max(0,1-((n-.82)/.18)**2)):1;return[-e*t,e*t]},bearded:n=>{let e=n>.88?Math.sqrt(Math.max(0,1-((n-.88)/.12)**2)):1,t=.2+.1*n*n;return[-(n<.34?.16:.16+.34*Math.min(1,(n-.34)/.16)**.7)*(n>.88?.35+.65*e:1),t*(n>.88?.5+.5*e:1)]},broad:n=>{let e=.17+.3*n**1.5,t=n>.86?1-.3*((n-.86)/.14)**2:1;return[-e*t,e*t]},winged:n=>{let e=.15+.1*n,t=n>.5?((n-.5)/.5)**1.3*.28:0,i=n>.9?Math.sqrt(Math.max(0,1-((n-.9)/.1)**2)):1,r=n>.22&&n<.42?.05:0;return[-(e+t-r)*(.4+.6*i),(e+t*.9-r)*(.4+.6*i)]}},Su={digging:_M,spade:n=>n<.06?.72+4.6*n:1,pointed:n=>n<.55?.12+.88*Math.sin(n/.55*Math.PI/2)**1.05:1-.16*((n-.55)/.45)**2,scoop:n=>n<.3?.55+.45*Math.sqrt(1-(1-n/.3)**2):1-.1*((n-.3)/.7)**2,heart:n=>n<.72?.1+.9*(n/.72)**.8:1-.3*((n-.72)/.28)**2};function Up(n){let e=2166136261;n=String(n);for(let t=0;t<n.length;t++)e^=n.charCodeAt(t),e=Math.imul(e,16777619);return e^=e>>>16,e=Math.imul(e,2246822507),e^=e>>>13,e=Math.imul(e,3266489909),e^=e>>>16,e>>>0}var gr=class n{constructor(e){let t=typeof e=="number"?e>>>0:Up(e);this.seed=t;let i=()=>{t=t+2654435769|0;let r=t^t>>>16;return r=Math.imul(r,569420461),r^=r>>>15,r=Math.imul(r,1935289751),(r^r>>>15)>>>0};this.a=i(),this.b=i(),this.c=i(),this.d=i();for(let r=0;r<8;r++)this.u32()}u32(){this.a|=0,this.b|=0,this.c|=0,this.d|=0;let e=(this.a+this.b|0)+this.d|0;return this.d=this.d+1|0,this.a=this.b^this.b>>>9,this.b=this.c+(this.c<<3)|0,this.c=this.c<<21|this.c>>>11,this.c=this.c+e|0,e>>>0}f(){return this.u32()/4294967296}range(e,t){return e+(t-e)*this.f()}int(e,t){return e+Math.floor(this.f()*(t-e+1))}chance(e){return this.f()<e}sign(){return this.f()<.5?-1:1}pick(e){return e[Math.floor(this.f()*e.length)]}weighted(e){let t=0;for(let r of e)t+=r[1];let i=this.f()*t;for(let r of e)if((i-=r[1])<0)return r[0];return e[0][0]}gauss(){return Math.sqrt(-2*Math.log(1-this.f()))*Math.cos(6.283185307179586*this.f())}shuffle(e){for(let t=e.length-1;t>0;t--){let i=Math.floor(this.f()*(t+1));[e[t],e[i]]=[e[i],e[t]]}return e}fork(e){return new n(Up(this.seed+":"+e))}};var Lt=32,qt=Lt,Sn=Math.PI*2,Mt=(n,e)=>(n%e+e)%e,xr=(n,e,t)=>n+(e-n)*t,wu=n=>n*n*(3-2*n),Wi=[255,255,255];var yu=(n,e,t,i)=>{let r=Array.from({length:e*t*i},()=>n.f()),s=(a,o,l)=>r[(Mt(l,i)*t+Mt(o,t))*e+Mt(a,e)];return(a,o,l)=>{let c=Math.floor(a),u=Math.floor(o),h=Math.floor(l),d=wu(a-c),f=wu(o-u),p=wu(l-h),x=m=>xr(xr(s(c,u,m),s(c+1,u,m),d),xr(s(c,u+1,m),s(c+1,u+1,m),d),f);return xr(x(h),x(h+1),p)}},Vr={flame(n,e,{rng:t,C:i,amount:r}){let{w:s,h:a,d:o}=n,l=yu(t,64,1,4),c=yu(t,64,6,1),u=yu(t,64,1,2);for(let h=0;h<qt;h++){let d=h/Lt;for(let f=0;f<s;f++){let p=e.crown(f);if(p===null)continue;let x=f/o,m=Math.min(1,MM(e,f,s)/(3*o)),g=Math.min(1,p/(9*o)),_=l(x/1.9,0,d*4),M=u(x/4.5,0,d*2),S=o*r*12*Math.max(0,_*.75+M*.75-.42)*m*g;if(!(S<o*.7))for(let w=Math.min(a-1,p);w>=0;w--){let v=p-w,b=v/S;if(b>1.15)break;let y=c(x/1.4,w/o/2.4+d*6,0),C=b+(y-.5)*.7*Math.min(1,b*2);C>1||n.dot(h,f,w,C<.16?ut(i,6):C<.42?ut(i,5):C<.72?ut(i,3):ut(i,2),C<.16?.85:C<.42?.8:C<.72?.68:.5)}}}vM(n),Vr.embers(n,e,{rng:t,C:i,amount:r*.7})},embers(n,e,{rng:t,C:i,amount:r}){let{w:s,h:a,d:o}=n,l=Math.round(s*a/o/o/38*r);for(let c=0;c<l;c++){let u=t.range(.08,.92)*s,h=t.range(.35,1)*a,d=t.range(.35,.7)*a,f=t.f(),p=t.range(.6,1.6)*o,x=t.f();for(let m=0;m<qt;m++){let g=Mt(m/Lt+f,1);if(g>.85)continue;let _=u+Math.sin((g*1.5+x)*Sn)*p,M=h-g*d;n.spot(m,_,M,o>1&&g<.4?2:1,ut(i,g<.25?6:g<.5?5:g<.7?3:2),g<.6?.95:.6)}}},sparkle(n,e,{rng:t,C:i,amount:r}){let{w:s,h:a,d:o}=n,l=t.shuffle(e.spots.slice()),c=Math.min(l.length,Math.max(1,Math.round(5*r)));for(let u=0;u<c;u++){let[h,d]=l[u],f=(u+t.range(-.2,.2))/c,p=u%3?1.5:2.5;for(let x=0;x<qt;x++){let m=Mt(x/Lt+f,1)/.42;m<1&&n.star(x,h,d-m*1.5*o,Math.sin(m*Math.PI),i,p)}}Vr.dust(n,e,{rng:t,C:i,amount:r*.6})},dust(n,e,{rng:t,C:i,amount:r}){let{w:s,h:a,d:o}=n,l=Math.round(s*a/o/o/40*r);for(let c=0;c<l;c++){let u=t.f()*s,h=t.range(.15,1)*a,d=t.f(),f=t.range(-1,1)*2*o;for(let p=0;p<qt;p++){let x=Mt(p/Lt+d,1);x<.75&&n.dot(p,u+f*x,h-x*6*o,ut(i,x<.15||x>.55?3:6),x<.15||x>.55?.5:.9)}}},motes(n,e,{rng:t,C:i,amount:r}){let{w:s,h:a,d:o}=n,l=Math.max(2,Math.round(s*a/o/o/72*r));for(let c=0;c<l;c++){let u=2.5*o,h=xr(u,s-u,Mt((c+.5)/l+t.range(-.08,.08),1)),d=t.range(.14,.86)*a,f=t.range(1,2.4)*o,p=t.range(1,2.4)*o,x=t.f(),m=t.f(),g=t.pick([1,1,2]);for(let _=0;_<qt;_++){let M=_/Lt,S=Math.round(h+Math.sin((M+x)*Sn)*f),w=Math.round(d+Math.sin((M*g+m)*Sn)*p),v=.5+.5*Math.sin((M+m)*Sn),b=o>1?v>.72?2:v>.25?1:0:v>.5?1:0;for(let y=-b;y<=b+o-1;y++)for(let C=-b;C<=b+o-1;C++){let A=Math.abs(C-(o-1)/2)+Math.abs(y-(o-1)/2)-(o-1);A<=b&&n.dot(_,S+C,w+y,ut(i,A<=0?v>.35?6:4:3),A<=0?.55+.4*v:A>b-1?.22:.4)}}}},glint(n,e,{rng:t,C:i,amount:r}){let{w:s,h:a,d:o}=n,l=e.spots[0]||[s/2,o*2],c=s+a*.6+6*o;for(let u=0;u<qt;u++){let h=u/Lt,d=h/.45;if(d<1){let p=-3*o+d*c;for(let x=0;x<a;x++)for(let m=0;m<s;m++){if(!e.on(m,x))continue;let g=(m+(a-x)*.6-p)/o;g>-2&&g<=0?n.dot(u,m,x,Wi,.62):g>-3&&g<=-2?n.dot(u,m,x,ut(i,6),.34):g>1&&g<=2&&n.dot(u,m,x,Wi,.36)}}let f=(h-.36)/.3;f>0&&f<1&&n.star(u,l[0],l[1],Math.sin(f*Math.PI)*Math.min(1.2,r),i,3)}},petals(n,e,{rng:t,C:i,amount:r}){let{w:s,h:a,d:o}=n,l=Math.max(2,Math.round(s*a/o/o/70*r));for(let c=0;c<l;c++){let u=t.range(.1,.9)*s,h=Mt(c/l+t.range(-.1,.1),1),d=t.range(1.2,2.4)*o,f=t.f(),p=t.range(-1,1)*3*o;for(let x=0;x<qt;x++){let m=Mt(x/Lt+h,1),g=m*(a+2*o)-o,_=u+p*m+Math.sin((m*2+f)*Sn)*d,M=Math.floor(Mt(m*6+f,1)*3),S=m>.85?.6:.95;for(let[w,v,b]of(o>1?[[[0,0,5],[1,0,6],[2,0,5],[0,1,3],[1,1,5],[2,1,6],[3,1,4],[2,2,3]],[[0,1,5],[1,0,6],[1,1,4],[2,0,5]],[[0,1,4],[0,2,3],[1,0,6],[1,1,5],[1,2,4],[2,0,5],[2,1,4],[3,0,6]]]:[[[0,0,5],[1,0,6],[1,1,4]],[[0,0,6]],[[0,1,4],[0,0,5],[1,0,6]]])[M])n.dot(x,_+w,g+v,ut(i,b),S)}}},frost(n,e,{rng:t,C:i,amount:r}){let{w:s,h:a,d:o}=n,l=Math.max(5,Math.round(s*a/o/o/40*r)),c=[["..#..","#.#.#",".###.","#.#.#","..#.."],[".#.#.","#.#.#",".#.#.","#.#.#",".#.#."].map((h,d)=>d===2?".###.":h),["..#..",".###.","#####",".###.","..#.."].map((h,d)=>d%2?".#.#.":h)],u=[[".#.","###",".#."],["#.#",".#.","#.#"]];for(let h=0;h<l;h++){let d=Mt(h/l+t.range(-.05,.05),1),[f,p]=Ia(e,t,s,a,o),x=(f<s/2?-1:1)*t.range(.3,2.2)*o,m=f+x,g=p-a*.12*(h%3),_=Math.sign(x)*t.range(0,1.5)*o,M=o>1&&h%3!==2,S=t.int(0,5);for(let w=0;w<qt;w++){let v=Mt(w/Lt+d,1)/.7;if(v>=1)continue;let b=o===1?v>.2&&v<.75&&h%2?u[0]:["#"]:v<.1||v>.9?["#"]:v<.2||v>.8||!M?u[S+Math.floor(v*4)&1]:c[(S+Math.floor(v*6))%3],y=b.length>>1,C=Math.round(m+_*v),A=Math.round(g+v*3.5*o);b.forEach((I,U)=>[...I].forEach((D,B)=>{D==="#"&&n.dot(w,C+B-y,A+U-y,U===y&&B===y?Wi:ut(i,U<y?6:5),(U===y&&B===y?.95:.62)*(v>.8?.6:1))}))}}Vr.dust(n,e,{rng:t,C:i,amount:r*.5})},smoke(n,e,{rng:t,C:i,amount:r}){let{w:s,h:a,d:o}=n,l=Math.max(3,Math.round(s*a/o/o/60*r));for(let c=0;c<l;c++){let u=Mt(c/l+t.range(-.06,.06),1),[h,d]=Ia(e,t,s,a,o),f=t.range(.5,1.1)*o,p=t.range(5,8.5)*o,x=t.range(5,8)*o,m=t.sign(),g=t.f(),_=t.int(2,4);for(let M=0;M<qt;M++){let S=Mt(M/Lt+u,1)/.86;if(S>=1)continue;let w=p*Math.min(1,S*2.4),v=S<.6?1:1-(S-.6)/.4;for(let b=0;b<w;b++){let y=b/p,C=Math.round(d-S*x-b),A=h+m*Math.sin((b/o/8+g-S*.7)*Sn)*f*(.35+y)+m*y*o;if(y>.55&&(b+Math.floor(S*8))%(_*o)<o*(.5+(1-v))||v<.75&&(b+c)%3===0)continue;let I=o===1||y<.12?1:y<.5&&v>.5?3:y<.75?2:1;for(let U=0;U<I;U++)n.dot(M,A+U-(I>>1),C,ut(i,U===0&&I>1?4:U===2?1:2),Math.max(.18,(y<.5?.58:.4)*(.55+.45*v)*(U===1||I===1?1:.75)))}}}Vr.dust(n,e,{rng:t,C:i,amount:r*.5})},bubbles(n,e,{rng:t,C:i,amount:r}){let{w:s,h:a,d:o}=n,l=Math.max(3,Math.round(s*a/o/o/58*r));for(let c=0;c<l;c++){let[u,h]=Ia(e,t,s,a,o),d=Mt(c/l+t.range(-.06,.06),1),f=t.pick([1,1.5,2])*o,p=t.f();for(let x=0;x<qt;x++){let m=Mt(x/Lt+d,1)/.85;if(m>=1)continue;let g=Math.round(u+Math.sin((m*1.5+p)*Sn)*o),_=Math.round(h-m*10*o),M=Math.max(.6,f*Math.min(1,.4+m*1.4));if(m>.92){for(let[w,v]of[[1,1],[-1,1],[1,-1],[-1,-1]])n.dot(x,g+w*(M+o),_+v*(M+o),ut(i,5),.7);continue}let S=Math.ceil(M);for(let w=-S;w<=S;w++)for(let v=-S;v<=S;v++){let b=Math.hypot(v,w);b<M+.5&&b>=M-.55?n.dot(x,g+v,_+w,v+w<0?ut(i,6):ut(i,3),.8):b<M&&n.dot(x,g+v,_+w,ut(i,5),.18)}n.dot(x,g-Math.floor(M/2),_-Math.floor(M/2),Wi,.95)}}},arcs(n,e,{rng:t,C:i,amount:r}){let{w:s,h:a,d:o}=n,l=Math.max(3,Math.round(5*r)),c=Array.from({length:l*3},()=>Ia(e,t,s,a,o)),u=t.int(0,9999);for(let h=0;h<qt;h++){let d=h%Lt;for(let f=0;f<l*3;f++){let p=(d+f*3)%Lt;if(p>5||p===3)continue;let x=new gr(`${u}|${f}|${p>>1}`),[m,g]=c[f],_=x.range(0,Sn),M=Math.round(x.range(3,6));for(let S=0;S<M;S++){_+=x.range(-1.1,1.1);let w=m+Math.cos(_)*1.6*o,v=g+Math.sin(_)*1.6*o,b=Math.ceil(1.6*o);for(let y=0;y<=b;y++){let C=xr(m,w,y/b),A=xr(g,v,y/b);if(n.dot(h,C,A,S<M-1?Wi:ut(i,6),.95),o>1)for(let[I,U]of[[1,0],[-1,0],[0,1],[0,-1]])n.dot(h,C+I,A+U,ut(i,4),.35)}m=w,g=v}}}},drips(n,e,{rng:t,C:i,amount:r}){let{w:s,h:a,d:o}=n,l=Math.max(3,Math.round(6*r)),c=[];for(let u=0;u<s;u++)for(let h=a-2;h>0;h--)if(e.on(u,h)){c.push([u,h+1]);break}for(let u=0;u<l;u++){let[h,d]=c.length?c[t.int(0,c.length-1)]:[t.int(0,s-1),a/2|0],f=Mt(u/l+t.range(-.08,.08),1);for(let p=0;p<qt;p++){let x=Mt(p/Lt+f,1),m=Math.max(0,x-.5)/.5,g=Math.round(d+(x<.5?x*3*o:1.5*o+m**2*16*o)),_=Math.round((x<.5?.6+x*3.4:2.4-m)*o);for(let M=0;M<_;M++)for(let S=0;S<o;S++)n.dot(p,h+S,x<.5?d+M:g-M,ut(i,M===0&&x>=.5?6:4),x>.9?.5:.9);if(x>=.5&&m<.9)for(let M=-1;M<=o;M++)n.dot(p,h+M,g,ut(i,M<0?6:M===o?2:5),.85)}}},hearts(n,e,t){Op(n,e,t,[[".#.#.","#o###","#####",".###.","..#.."],["#.#","###",".#."]])},notes(n,e,t){Op(n,e,t,[["..##.","..#.#","..#..",".##..","###..",".#..."],[".####",".#..#",".#..#","##.##","##.##"]])},butterflies(n,e,{rng:t,C:i,amount:r}){let{w:s,h:a,d:o}=n,l=Math.max(2,Math.round(s*a/o/o/190*r));for(let c=0;c<l;c++){let u=xr(5*o,s-5*o,Mt((c+.5)/l+t.range(-.1,.1),1)),h=t.range(.2,.75)*a,d=t.range(2,4)*o,f=t.range(1.5,3)*o,p=t.f(),x=t.f(),m=t.pick([0,1]);for(let g=0;g<qt;g++){let _=g/Lt*Sn,M=Math.round(u+Math.sin(_+p*Sn)*d),S=Math.round(h+Math.sin(2*_+x*Sn)*f),w=[3,2,1,2][(g%Lt>>1)%4],v=[[1,1],[2,1],[1,.6]];for(let b=-1.5*o;b<1.5*o;b++)for(let y=1;y<=w*o;y++){let C=Math.abs(b+.5)/(1.5*o),A=b<0;if(!(y>w*o*(A?1:.7)*(1-C*.35)+.3))for(let I of[1,-1])n.dot(g,M+I*y+(I<0&&o>1?1:0),S+b,ut(i,A?y===1?4:6-m:3),.92)}for(let b=-o;b<o;b++)for(let y=0;y<o;y++)n.dot(g,M+y,S+b,ut(i,0),.95)}}},orbit(n,e,{rng:t,C:i,amount:r}){let{w:s,h:a,d:o}=n,l=Math.max(3,Math.round(5*r)),c=e.spots.length?e.spots:[[s/2,a/2]],u=c.reduce((x,m)=>x+m[1],0)/c.length,h=s/2,d=s*.42,f=Math.min(a*.12,4*o),p=t.range(-.25,.25);for(let x=0;x<l;x++){let m=x/l,g=x%2===0;for(let _=0;_<qt;_++)for(let M=0;M<6;M++){let S=(Mt(_/Lt+m,1)-M*.012)*Sn,w=h+Math.cos(S)*d,v=u+Math.sin(S)*f+Math.cos(S)*d*p,b=Math.sin(S)>-.15;!b&&e.on(Math.max(0,Math.min(s-1,Math.round(w))),Math.max(0,Math.min(a-1,Math.round(v))))||(M===0&&g?n.spot(_,w,v,o+1,ut(i,b?6:4),b?.95:.6):n.dot(_,w,v,M?ut(i,4):Wi,(b?.8:.45)*(1-M/7)))}}},comets(n,e,{rng:t,C:i,amount:r}){let{w:s,h:a,d:o}=n,l=Math.max(3,Math.round(s*a/o/o/120*r));for(let c=0;c<l;c++){let u=t.range(.1,1.1)*s,h=t.range(0,.6)*a,d=Mt(c/l+t.range(-.08,.08),1),f=t.range(9,14)*o;for(let p=0;p<qt;p++){let x=Mt(p/Lt+d,1)/.4;if(x>=1)continue;let m=u-x*f,g=h+x*f*.8,_=Math.round(5*o*Math.min(1,x*3)*Math.min(1,(1-x)*4));for(let M=0;M<_;M++)n.dot(p,m+M,g-M*.8,M<o?Wi:ut(i,5-M/o*.5),.95*(1-M/_*.75));x>.85&&n.star(p,m,g,.5,i,1.5)}}Vr.dust(n,e,{rng:t,C:i,amount:r*.5})},shimmer(n,e,{rng:t,C:i,amount:r}){let{w:s,h:a,d:o}=n,l=Math.round(4*r);for(let c=0;c<l;c++){let u=c/l,h=c%2?1:-1;for(let d=0;d<qt;d++){let f=Mt(d/Lt+u,1),p=Math.round(a-1-f*a),x=4*o;for(let m=0;m<x;m++){let g=p+m;if(g<0||g>=a)continue;let _=null;for(let M=0;M<s;M++){let S=h>0?s-1-M:M;if(e.on(S,g)){_=S;break}}_!==null&&(n.dot(d,_,g,m<o?Wi:ut(i,5),m<o?.95:.85*(1-m/x)+.1),n.dot(d,_+h,g,ut(i,4),.4*(1-m/x)+.05))}}}Vr.dust(n,e,{rng:t,C:i,amount:r*.5})}},Op=(n,e,{rng:t,C:i,amount:r},s)=>{let{w:a,h:o,d:l}=n,c=Math.max(3,Math.round(a*o/l/l/90*r));for(let u=0;u<c;u++){let[h,d]=Ia(e,t,a,o,l),f=Mt(u/c+t.range(-.06,.06),1),p=s[u%s.length],x=t.f(),m=p[0].length,g=l>1&&u%3===0?2:1;for(let _=0;_<qt;_++){let M=Mt(_/Lt+f,1)/.85;if(M>=1)continue;let S=Math.round(h+Math.sin((M+x)*Sn)*1.4*l-m*g/2),w=Math.round(d-M*11*l-p.length*g/2),v=M<.12||M>.8?.5:.92;p.forEach((b,y)=>[...b].forEach((C,A)=>{if(C!==".")for(let I=0;I<g;I++)for(let U=0;U<g;U++)n.dot(_,S+A*g+I,w+y*g+U,C==="o"?Wi:ut(i,y<p.length/2?5:3),v)}))}}},Ia=(n,e,t,i,r)=>{for(let s=0;s<40;s++){let a=e.int(r,t-1-r),o=e.int(Math.round(i*.22),i-1-r);if(n.on(a,o)&&(!n.on(a-r,o)||!n.on(a+r,o)||!n.on(a,o-r)))return[a+e.range(-1,1)*r,o]}return[e.range(.25,.75)*t,e.range(.35,.9)*i]},MM=(n,e,t)=>{let i=0;for(;i<t&&e-i>=0&&e+i<t&&n.crown(e-i)!==null&&n.crown(e+i)!==null;)i++;return i},vM=n=>{for(let e of n.f){let t=e.slice();for(let i=0;i<n.h;i++)for(let r=0;r<n.w;r++){let s=(i*n.w+r)*4;if(!t[s+3])continue;let a=0;for(let[o,l]of[[1,0],[-1,0],[0,1],[0,-1]]){let c=r+o,u=i+l;c>=0&&u>=0&&c<n.w&&u<n.h&&t[(u*n.w+c)*4+3]&&a++}a<(n.d>1?2:1)&&e.fill(0,s,s+4)}}},Is=Object.keys(Vr);var SM=Math.PI*2,Zy=Math.PI/180,Fp=n=>n*n*(3-2*n),ei={south:0,east:1,north:2,west:3},La=(n,e,t)=>{let i=Math.floor(n),r=Math.floor(e),s=Fp(n-i),a=Fp(e-r),o=(l,c)=>Se(i+l,r+c,t);return(o(0,0)*(1-s)+o(1,0)*s)*(1-a)+(o(0,1)*(1-s)+o(1,1)*s)*a},wn=(n,e,t)=>.75-3.1*((n+.5)/e-.4)**2+(t==="east"?-.75:t==="west"?-.1:0),wM=(n,e,t)=>{let i=[-40];for(let r=0;i.at(-1)<120;r++)i.push(i.at(-1)+e*(.82+.4*Se(r,3,n)));return(r,s,a,o)=>{let l=a+(ei[r]*o+s)*t,c=1;for(;i[c]<=l;)c++;return[l-i[c-1],i[c]-i[c-1],c]}},Gt=(n,e,t,{seed:i=1,worn:r=1,len:s=10}={})=>{let a=wM(i,n==="cloth"?3:3.7,n==="cloth"?.32:.5);return(o,l,c,u,h,d)=>{if(o==="up"||o==="down")return W(e,o==="up"?4.2:1.4);let f=l/d,p=c/d,x=u/d,m=wn(l,u,o),g=ei[o],_=3+m;if(n==="fur"){let C=Math.floor((ei[o]*u+l)/(d>1?1.5:1)),A=3*d,I=(c+Math.floor(Se(C,1,i)*A))%A/A,U=Math.floor((c+Math.floor(Se(C,1,i)*A))/A);return _=3.2+m*.8+1.1-1.9*I+(Se(C,U,i+1)-.5)*1.2,W(Se(C,U,i+2)<.12*r?t:e,_)}if(n==="cord"){let C=(c+Math.floor((ei[o]*u+l)/(3*d)))%(d>1?3:2);_+=d>1?[.75,.1,-.75][C]:[.45,-.45][C],Se(l>>1,c/3|0,i)>.9&&(_-=.6);let A=La(f*.4+g*9,p*.3,i+4);return W(A>.8-.1*r?t:e,_)}let[M,S,w]=a(o,f,p,x),v=1/d;if(n==="leather")_+=M<v?-1.25:M<v*2?.75:M<v*3&&d>1?.4:S-M<v?-.35:0,_+=(La(f*.9+g*7,p*.55+w*3,i)-.5)*.9,d>1&&Math.abs(S-M-1)<.26&&(l+w)%3===0&&(_+=.9);else{_+=M<v?-.8:S-M<v?.55:0;let C=Math.sin((M/S+f*.13+Se(w,1,i))*SM*1.5);_+=C*.4+(d>1&&(l+c)%2?.22:0)+(La(f*.7+g*7,p*.7,i)-.5)*.8,S-M<v&&Se(l+g*31,w,i)>.82&&(_+=1)}let b=Math.max(0,1-Math.abs((p+.5)/s-.45)*1.7),y=La(f*.55+g*5,p*.4,i+9)*.6+b*.32+(M>S*.25&&M<S*.75?.08:-.08);return W(y>.82-.11*r?t:e,_+(y>.82-.11*r?.15:0))}},yt=(n,{seed:e=1}={})=>(t,i,r,s,a,o)=>{if(t==="up")return W(n,4.8);if(t==="down")return W(n,1.6);let l=i/o,c=r/o,u=3.7+wn(i,s,t)*1.05+(La(l*.6+ei[t]*5,c*.22,e)-.5)*1.1;return Se(i+ei[t]*40,r/(3*o)|0,e)>.93&&(u-=1.3),W(n,u)},ti=(n,{seed:e=1}={})=>(t,i,r,s,a,o)=>{let l=i/o+ei[t]*11||i/o,c=r/o,u=2.8,h=Math.floor(l/u),d=Math.floor(c/u),f=[99];for(let x=-1;x<2;x++)for(let m=-1;m<2;m++){let g=(h+m+.15+.7*Se(h+m,d+x,e))*u,_=(d+x+.15+.7*Se(h+m,d+x,e+1))*u,M=Math.hypot(l-g,c-_);M<f[0]&&(f=[M,Se(h+m,d+x,e+2),l-g+c-_])}let p=Math.max(0,i===0?.7:0)+(r===0?1.1:0)-(i===s-1?.9:0)-(r===a-1?1:0);return W(n,2.1+f[1]*2.1+(f[2]<-1?.5:f[2]>1.4?-.5:0)+p+(t==="up"?1.2:t==="down"?-1.6:t==="east"?-.5:0))},Yt=(n,e)=>{let t=On(n,e);return(i,r,s,a,o,l)=>{let[c,u]=t(i,r,s,a,o,l);return W(c,3.3+(u-3.3)*.62+(i==="up"||i==="down"?0:wn(r,a,i)*.5))}},Bp=["leather","cloth","cord","fur","wood","crossed","studded","rope","scales","wire","ribbed","bamboo","vine","chain"],sc=(n,e)=>{let{P:t}=n,i=e==="cloth"?se("cloth",t.cloth||"linen",{span:.8}):se("leather",t.leather,{span:e==="fur"?.85:.68}),r=i.C[4];return[i,{C:i.C.map((s,a)=>s.map((o,l)=>Math.round(o+([206,184,152][l]-o)*(.26+a*.012)+4))),mid:r}]};function Hr(n,e,t,i,r,s,{skip:a=["up","down"],ends:o=!0,name:l="grip"}={}){let{M:c,P:u,sd:h}=n;if(e==="wood"||r<3){if(c.cube(l,[t,i,0],[s,r,s],Yt(se("wood",u.wood),{seed:h}),{skip:a}),r>6)for(let _ of[.3,.62])c.cube(l+" groove "+(_>.5?2:1),[t,i+Math.round(r*_),0],[s+1,1,s+1],Yt(se("wood",u.wood),{seed:h+3}),{});return}let d=se("metal",u.metal),f=(_,M,S,w=1,v=1,b)=>c.cube(`${l} ${_}`,[t,M,(c.parts.length%4-1.5)*.05],[s+v,w,s+v],S,b?{rot:["z",b,[t,M+w/2,0]]}:{});if(e==="crossed"){let[_]=sc(n,"leather"),M=se("leather",u.leather==="white"?"tan":"white",{L:.64,span:.6});if(c.cube(l,[t,i,0],[s,r,s],(S,w,v,b,y,C)=>{if(S==="up"||S==="down")return W(_,2);let A=4.4*C,I=Math.abs(w+.5-b/2),U=(v+(S==="east"||S==="west"?A/2:0))%A+.5-A/2,D=I+Math.abs(U),B=wn(w,b,S);return D<C*1.25?W(M,3+B+(D<C*.7?.8:0)):W(_,3+B+(D<C*1.9?-1:D<C*2.7?.7:0))},{skip:a}),o){let S=Gt("leather",_,_,{seed:h});f("roll",i+r-1,S),f("foot roll",i,S)}return}if(e==="studded"){Hr(n,"leather",t,i,r,s,{skip:a,ends:!1,name:l});let _=S=>W(d,S==="south"||S==="up"||S==="west"?5.4:2.2),M=Math.max(2,Math.floor((r-1)/3));for(let S=0;S<M;S++){let w=i+1.5+S*(r-4)/(M-1);c.cube(`${l} stud ${S}`,[t,w,0],[1,1,s+1],_,{rot:["z",45,[t,w+.5,0]],skip:["up","down","east","west"]}),c.cube(`${l} side stud ${S}`,[t,w,0],[s+1,1,1],_,{rot:["x",45,[t,w+.5,0]],skip:["up","down","south","north"]})}return}if(e==="rope"){let _=se("cloth",u.cloth||"linen",{span:.8}),M=(w,v,b,y,C,A)=>{let I=(v+ei[w]*y+b)%(3*A)/A;return W(_,(w==="up"?4.4:w==="down"?1.6:3.3+wn(v,y,w))+(I<1?-.9:I<2?.5:0))};c.cube(l,[t,i,0],[s,r,s],M,{skip:a});let S=Math.min(6,Math.floor(r/2));for(let w=0;w<S;w++)f("turn "+(w+1),i+.4+w*(r-1.6)/Math.max(1,S-1),M,1,w%2?1:2,w%2?22.5:0);return}if(e==="scales"){let _=se("leather",u.leather,{span:.9});if(c.cube(l,[t,i,0],[s,r,s],(M,S,w,v,b,y)=>{if(M==="up"||M==="down")return W(_,2.4);let C=2*y,A=Math.floor(w/C),I=((S+A%2*y+ei[M]*v)%C+C)%C,U=w%C;return W(_,3+wn(S,v,M)*.8+(U===0?1.3:U>=C-1?-1.4:.2)+(y>1&&U>=C-1&&(I===1||I===2)?1.2:0)+(I===0&&U?-.9:0))},{skip:a}),o)for(let[M,S]of[["top",i+r-1],["foot",i]])f("ring "+M,S,N(d,{glint:!1}));return}if(e==="wire"){let[_]=sc(n,"leather");c.cube(l,[t,i,0],[Math.max(2,s-1),r,Math.max(2,s-1)],(M,S,w,v,b,y)=>{if(M==="up"||M==="down")return W(d,2);let C=2*y,A=((w+(S+ei[M]*v>>1))%C+C)%C;return(w/y|0)%6===5?W(_,3+wn(S,v,M)):W(d,(y===1?[4.2,2.6]:[4.8,4,3,2])[A]+wn(S,v,M)*.5)},{skip:a});for(let M of[i,i+Math.floor(r/2),i+r-1])f("ring "+M,M,N(d,{glint:!1}),1,1);return}if(e==="ribbed"){let _=se("leather",u.leather,{span:.85}),M=(w,v,b,y,C,A)=>w==="up"?W(_,4.8):w==="down"?W(_,1):W(_,3.4+wn(v,y,w)+(b<A?.8:b>=C-A?-.9:0));c.cube(l,[t,i,0],[Math.max(2,s-1),r,Math.max(2,s-1)],M,{skip:a});let S=Math.max(2,Math.floor(r/3));for(let w=0;w<S;w++)f("rib "+(w+1),i+Math.round(w*r/S+.3),M,2,w%2?0:1);return}if(e==="bamboo"){let _=se("cloth","linen",{c:[190,176,92],L:.7,span:.8}),M=(w,v,b,y,C,A)=>w==="up"||w==="down"?W(_,2.4):W(_,3.5+wn(v,y,w)*1.1-(Se(v,b/(5*A)|0,h)>.8?.7:0));c.cube(l,[t,i,0],[s,r,s],M,{skip:a});let S=Math.max(2,Math.round(r/4));for(let w=0;w<S;w++)f("node "+(w+1),i+Math.round((w+.5)*r/S),(v,b,y,C)=>W(_,v==="up"?4.8:v==="down"?1:2.4+wn(b,C,v)),1,1);return}if(e==="vine"){c.cube(l,[t,i,0],[s,r,s],Yt(se("wood",u.wood),{seed:h}),{skip:a});let _=se("blade","jade",{L:.5,span:.9}),M=(w,v,b,y,C,A)=>W(_,w==="up"?4.6:w==="down"?1.4:3+wn(v,y,w)),S=Math.max(2,Math.floor(r/3));for(let w=0;w<S;w++){let v=i+.5+w*(r-2)/(S-1||1);if(f("vine "+(w+1),v,M,1,1,w%2?-22.5:22.5),w%2===0){let b=w%4?1:-1;c.card(`${l} vine leaf ${w}`,"z",[t+b*(s/2+1.6),v,.3],4,3,(y,C,A,I,U)=>{let D=Math.abs((C+.5)/I-.5)*2,B=b>0?(y+.5)/A:1-(y+.5)/A;return D>Math.sin(Math.min(1,B*1.05)*Math.PI)**.7?null:W(_,D<.3?2.2:C<I/2?5:3.6)},{rot:["z",b*22.5,[t+b*s/2,v+1,0]]})}}return}if(e==="chain"){c.cube(l,[t,i,0],[s,r,s],Gt("leather",...sc(n,"leather"),{seed:h,worn:0,len:r}),{skip:a});let _=se("metal","steel"),M=Math.max(3,Math.floor(r/2));for(let S=0;S<M;S++)f("link "+(S+1),i+.4+S*(r-1.6)/(M-1),(w,v,b,y,C,A)=>{let I=(v+ei[w]*y+S*A)%(3*A)/A;return W(_,(w==="up"?4.8:w==="down"?1.4:3.6+wn(v,y,w))+(I<1?-2.2:I<2?1:0))},1,1,S%2?-22.5:22.5);return}let[p,x]=sc(n,e),m=Gt(e,p,x,{seed:h,worn:u.worn??1,len:r});if(c.cube(l,[t,i,0],[s,r,s],m,{skip:a}),!o)return;if(e==="fur"){for(let[_,M]of[["top",i+r-3],["foot",i+1]]){c.cube(l+" cuff "+_,[t,M,0],[s+1,2,s+1],m,{});let S=(w,v,b,y,C)=>v<C+Se(w,3,h)*2.2*C?m("south",w,v+1,b,y,C):null;for(let[w,v]of[["z",1],["z",-1],["x",1],["x",-1]])c.card(`${l} fringe ${_} ${w}${v}`,w,[t+(w==="x"?v*(s+1)/2:0),M-3,w==="z"?v*(s+1)/2:0],s+1,3,S,{sides:v>0?"front":"back",rot:[w==="z"?"x":"z",w==="z"?-v*22.5:v*22.5,[t+(w==="x"?v*(s+1)/2:0),M,w==="z"?v*(s+1)/2:0]]})}return}let g=(_,M,S)=>c.cube(`${l} ${_}`,[t,M,0],[s+1,1,s+1],(w,v,b,y,C,A)=>{let[I,U]=m(w,v,b+2*A,y,C,A);return W(I,w==="up"?4.4:w==="down"?1.6:3.2+(U-3)*.5+(b===0?.7:-.2))},S?{rot:["z",S,[t,M+.5,0]]}:{});g("roll",i+r-1),r>6&&g("askew turn",i+Math.round(r*.34),22.5),e==="cord"&&r>8&&g("second roll",i+r-3),r>5&&e!=="cord"&&c.card(l+" loose end","z",[t+(s+1)/2+.5,i+r-5,0],2,4,(_,M,S,w,v)=>{let b=_/S,y=M/w,C=1-y*.35;return b>C*.8||y>.7&&Se(_,1,h)<(y-.7)*2.2?null:W(p,4.1-b*1.5-y*.5+(M%(2*v)<1?.4:0))},{rot:["z",22.5,[t+(s+1)/2,i+r-1,0]]})}var zp=["none","tassel","ribbon","strip","knot","feathers","beads","teeth","bell","coins","key","leaves","banner","chain","charm"];var Gp=["straight","curved","joined","branch","bone","turned","rod"];var Je=(n,e=!1)=>{let t=n;if(e){t=[];let i=n.length;for(let r=0;r<i;r++){let[s,a,o,l]=[n[(r+i-1)%i],n[r],n[(r+1)%i],n[(r+2)%i]];for(let c=0;c<6;c++){let u=c/6;t.push([0,1].map(h=>.5*(2*a[h]+(o[h]-s[h])*u+(2*s[h]-5*a[h]+4*o[h]-l[h])*u*u+(3*a[h]-s[h]-3*o[h]+l[h])*u**3)))}}}return(i,r)=>{let s=!1;for(let a=0,o=t.length-1;a<t.length;o=a++){let[l,c]=t[a],[u,h]=t[o];c>r!=h>r&&i<(u-l)*(r-c)/(h-c)+l&&(s=!s)}return s}},Ot=(n,e,t,i=t)=>(r,s)=>((r-n)/t)**2+((s-e)/i)**2<=1,Et=(...n)=>(e,t)=>n.some(i=>i(e,t)),yn=(n,e)=>(t,i)=>n(t,i)&&!e(t,i),Ct=n=>(e,t)=>n(Math.abs(e),t),it=(n,e=5)=>{let t=[];for(let i=0;i<n.length-1;i++){let[r,s,a,o]=[n[Math.max(0,i-1)],n[i],n[i+1],n[Math.min(n.length-1,i+2)]];for(let l=0;l<e;l++){let c=l/e;t.push([0,1,2].map(u=>u===2?s[2]+(a[2]-s[2])*c:.5*(2*s[u]+(a[u]-r[u])*c+(2*r[u]-5*s[u]+4*a[u]-o[u])*c*c+(3*s[u]-r[u]-3*a[u]+o[u])*c**3)))}}return t.push(n.at(-1)),(i,r)=>{for(let s=0;s<t.length-1;s++){let[a,o,l]=t[s],[c,u,h]=t[s+1],d=c-a,f=u-o,p=Math.max(0,Math.min(1,((i-a)*d+(r-o)*f)/(d*d+f*f||1)));if(Math.hypot(i-a-d*p,r-o-f*p)<=l+(h-l)*p)return!0}return!1}},Vp=(n,e,t,i)=>{let r=Math.floor(n/t),s=Math.floor(e/t),a=[99,0,0,0];for(let o=-1;o<2;o++)for(let l=-1;l<2;l++){let c=(r+l+.15+.7*Se(r+l,s+o,i))*t,u=(s+o+.15+.7*Se(r+l,s+o,i+1))*t,h=Math.hypot(n-c,e-u);h<a[0]&&(a=[h,Se(r+l,s+o,i+2),n-c,e-u])}return a},yM={steel:(n,e,t,i)=>{let r=((n+e*.5)%9+9)%9;return 3+(r<1.5?1.5:r<3?.7:r>7?-.8:0)-(Se(n*i>>1,e*i|0,t)>.92?.7:0)},forged:(n,e,t)=>{let i=Vp(n,e,2.6,t);return 2.8+(i[2]+i[3]<-.6?-.7:i[2]+i[3]>.9?.6:0)+(i[1]-.5)*.8},stone:(n,e,t)=>{let i=Vp(n,e,3.6,t);return 2+i[1]*2.6+(i[3]>.9?.6:i[3]<-1?-.5:0)},bone:(n,e,t,i)=>4-(Se(Math.floor(n*i/2),Math.floor(e/3),t)>.84?1:0)-(Math.sin(n*.9+t)+Math.sin(e*.55+t*2))*.35,crystal:(n,e,t)=>{let i=((n*1.3-e*.42+t)%6+6)%6;return i<1?5.8:i<2.4?4.6:i<4?3.4:2.2},wood:(n,e,t,i)=>3.4+(Se(Math.floor(n*i),Math.floor((e+Se(Math.floor(n*i),1,t)*9)/6),t)-.5)*2.2,paint:(n,e,t,i)=>3.5-(Se(n*i|0,e*i|0,t)>.94?.8:0),leaf:(n,e,t)=>3.4+(((e-Math.abs(n)*.8)%3+3)%3<.8?-.9:.3)},Xi=(n,e,t,{kind:i="steel",sharp:r=()=>!1,edge:s=1.5,seed:a=1,light:o,chips:l,tone:c=0,vein:u}={})=>{let h={};return(d,f,p,x,m)=>{let g=h[m]||=(()=>{let I=new Uint8Array(p*x),U=new Float32Array(p*x).fill(99),D=new Float32Array(p*x),B=new Float32Array(p*x),Y=(F,Z)=>F>=0&&Z>=0&&F<p&&Z<x&&I[Z*p+F];for(let F=0;F<x;F++)for(let Z=0;Z<p;Z++)I[F*p+Z]=e(t[0]+(Z+.5)/m,t[3]-(F+.5)/m)?1:0;let j=Math.ceil((s+1.2)*m)+1;for(let F=0;F<x;F++)for(let Z=0;Z<p;Z++){if(!Y(Z,F))continue;let q=0,te=0;for(let fe=-j;fe<=j;fe++)for(let Me=-j;Me<=j;Me++)if(!Y(Z+Me,F+fe)){let Ie=Math.hypot(Me,fe),J=F*p+Z;Ie<U[J]&&(U[J]=Ie),Ie<2.9*Math.max(1,m*.8)&&(q+=Me/Ie/Ie,te+=fe/Ie/Ie)}D[F*p+Z]=q,B[F*p+Z]=te}return{on:I,far:U,dx:D,dy:B}})(),_=f*p+d;if(!g.on[_])return null;let M=t[0]+(d+.5)/m,S=t[3]-(f+.5)/m,w=g.far[_]-1,v=g.dx[_],b=g.dy[_],y=Math.hypot(v,b)||1,C=(-v*.65-b)/y,A=yM[i](M,S,a,m);if(l&&w<1&&Se(d>>m-1,f>>m-1,a+5)<.3)return W(l,4.6+C);if(r(M,S)){let I=w/m;return w<.5?W(n,6-(C<-.5?.7:0)-(Se(d,f,a)<.08?1.2:0)):I<s?W(n,5+C*.3-I*.25):I<s+(m>1?.6:.9)?W(n,1.9):W(n,A+c)}return u?.(M,S)?W(n,5.6,o||0):(w<.5?A=3.5+C*1.9:m>1&&w<1.5&&(A=A*.4+(3.4+C*1.2)*.6),W(n,A+c,0))}};var ni=(n,e,t,i,r,s,a,o)=>n.cut(t,(l,c)=>i(l,c-e),[r[0],e+r[1],r[2],e+r[3]],s,{...a,sharp:a.sharp&&((l,c)=>a.sharp(l,c-e)),vein:a.vein&&((l,c)=>a.vein(l,c-e))},o),Eu=()=>!0;var ac=(n,e,t,i,r=5)=>{let s=Math.max(1,Math.min(n.count,Math.floor((i+1)/7))),a=Ve(n.S,{groove:!0,dark:1,seed:n.sd});n.M.cube("blade plate",[0,e+t,0],[r,i,2],n.P.runes==="none"||n.count===0?a:n.letters(a,n.S,n.deck.slice(0,s),{x:Math.floor((r-3)/2),y:Math.max(1,Math.floor((i-s*7+2)/2)),gap:2}),{skip:["down"]})},Hp={flame(n,e,t){let i=n.P.width-.2,r=Math.min(12,t*.3),s=n.P.width+2,a=(l,c)=>l>t-r?(i-.4)*(1-((l-t+r)/r)**1.5):i-.4+(l>6?1.25*Math.sin(l*.72+c):0),o=(l,c)=>c>=0&&c<t&&(l>0?l<a(c,0):-l<a(c,Math.PI));return ni(n,e,"blade",o,[-s,0,s,t],n.S,{sharp:Eu,edge:1.2}),ac(n,e,0,Math.min(9,t-6),3+2*(n.P.width>3)),n.M.cube("blade ridge",[0,e+9,0],[1,Math.max(1,t-9-Math.round(r)),1],l=>W(n.S,l==="south"||l==="west"?5.2:1.8),{rot:["y",45,[0,e,0]],skip:["down"]}),{inside:o,wide:s,tips:[[0,t-3],[i,t*.6],[-i,t*.45],[i,t*.25]]}},falchion(n,e,t){let i=n.P.width,r=u=>-1.8-Math.max(0,u-t*.72)*.05,s=u=>{let h=u/t;return h<.8?1.6+(i+1.6)*h**1.6*1.25:(1.6+(i+1.6)*.8**1.6*1.25)*Math.sqrt(Math.max(0,1-((h-.8)/.2)**2))-1.8*((h-.8)/.2)**2},a=(u,h)=>h>t*.82&&u<-1.8+(h-t*.82)*.75,o=Math.ceil(i*1.6)+3,l=(u,h)=>h>=0&&h<t&&u>r(h)&&u<s(h)&&!a(u,h);ni(n,e,"blade",l,[-o,0,o,t],n.S,{sharp:(u,h)=>u>s(h)-3.2||h>t*.8,edge:1.7});let c=Math.round(t*.74);return n.M.cube("blade back",[-1.3,e,0],[2,c,2],N(n.S,{glint:!1}),{skip:["down"]}),n.M.cube("blade plate",[.6,e,0],[3,Math.min(10,c),1],Ve(n.S,{dark:.6,seed:n.sd}),{skip:["down"]}),{inside:l,wide:o,turn:!0,tips:[[1,t-3],[i,t*.8],[2,t*.55],[-1,t*.3]]}},twin(n,e,t){let i=n.P.width+1.4,r=Math.min(14,Math.round(t*.34)),s=Math.ceil(i)+2,a=h=>h>t-9?i-Math.max(0,h-t+9)*.16:i-(h<4?(4-h)*.4:0),o=h=>h<r?0:Math.min(1.7,(h-r)*.5+.4),u=Et((h,d)=>{let f=Math.abs(h);return d<0||d>=t||f>a(d)||f<o(d)?!1:d>t-8?f>o(d)+(d-t+8)*.32&&f<a(d)+.2:!0},(h,d)=>{let f=Math.abs(h),p=d-r-3;return f>i-.6&&f<i+1.6-p*.7&&p>0&&p<3});ni(n,e,"blade",u,[-s,0,s,t],n.S,{sharp:(h,d)=>d>3,edge:1.1}),ac(n,e,0,r-1);for(let h of[1,-1])n.M.cube(h>0?"right spine":"left spine",[h*(i+1.7)/2,e+r,0],[1,Math.max(1,t-r-10),1],d=>W(n.S,d==="south"||d==="west"?5:1.8),{rot:["y",45,[h*(i+1.7)/2,e,0]]});return n.gemmed&&n.M.cube("blade stone",[0,e+r+1,0],[2,2,2],n.stone(1),{rot:["z",45,[0,e+r+2,0]]}),{inside:u,wide:s,tips:[[i-1,t-3],[-i+1,t-3],[i,t*.6],[-i,t*.45]]}},broken(n,e,t){let i=n.P.width+.2,r=Math.round(t*.52),s=Math.ceil(i)+3,a=h=>r+1.6*Math.sin(h*1.9+1)+h*.55,o=(h,d)=>d>=0&&Math.abs(h)<i&&d<a(h),l=(h,d)=>o(h,d)&&d>a(h)-1.1;ni(n,e,"blade",o,[-s,0,s,r+5],n.S,{sharp:Eu,edge:1.2,vein:(h,d)=>n.gemmed&&l(h,d),light:.6}),ac(n,e,0,Math.max(3,r-5));let c=t-r;return[[-.4,r+3,i*1.05,c*.3,8,0],[1,r+3+c*.36,i*.85,c*.24,-14,1],[-.8,r+3+c*.64,i*.72,c*.34,10,2]].forEach(([h,d,f,p,x,m])=>{if(p<2)return;let g=Math.tan(x*Math.PI/180),_=(M,S)=>{let w=S-d,v=M-h-w*g;return w>0&&w<p&&Math.abs(v)<(m===2?f*(1-(w/p)**1.4):f-.4*Math.sin(w*2))&&!(w<.9+.8*Math.sin(v*2+m))};ni(n,e,"blade piece "+(m+1),_,[-s,Math.floor(d),s,Math.ceil(d+p)],n.S,{sharp:Eu,edge:1,vein:(M,S)=>n.gemmed&&S-d<2&&_(M,S)&&!_(M,S-1),light:.5},{z:(m-1)*.4}),p>4&&n.M.cube("blade piece core "+(m+1),[Math.round(h*2)/2,e+Math.round(d+1),(m-1)*.4],[Math.max(1,Math.round(f)),Math.max(1,Math.round(p*.5)),1],Ve(n.S,{seed:n.sd+m}),{})}),{inside:(h,d)=>o(h,d)||d>r+3&&Math.abs(h)<i,wide:s,tips:[[0,t-2],[i,r],[-i,r-1],[1,r+c*.45]]}},crystal(n,e,t){let i=n.gemmed?n.P.gem:"moonstone",r=se("gem",i,{L:.64,span:1.05}),s=n.P.width+.2,a=Math.ceil(s)+4,o=Je([[-s+1,0],[-s-.2,t*.22],[-s+.7,t*.5],[-1.6,t*.84],[.4,t],[s-1.4,t*.74],[s+.2,t*.4],[s-.4,t*.12],[s-1.2,0]]),l=Je([[s-1,t*.1],[s+2.6,t*.34],[s+1.8,t*.42],[s-1,t*.3]]),c=Je([[-s+1,t*.3],[-s-2.4,t*.52],[-s-1.4,t*.58],[-s+1.6,t*.46]]),u=Et(o,l,c);ni(n,e,"blade",u,[-a,0,a,t],r,{kind:"crystal",sharp:(h,d)=>d>t*.5,edge:.9,vein:(h,d)=>Math.abs(h+.2)<.5&&d>3&&d<t*.7&&Math.floor(d)%6<4,light:.5}),n.M.cube("blade body",[0,e,0],[3,Math.round(t*.6),3],(h,d,f,p,x,m)=>W(r,h==="south"||h==="west"?4.8-(d+.5)/p*1.3:h==="up"?5.6:2.6+((d+f)%(7*m)<m?1.4:0)),{rot:["y",45,[0,e,0]],skip:["down"]});for(let h of[1,-1])n.M.cube(h>0?"right shard":"left shard",[h*2,e,0],[2,7,2],(d,f,p,x,m,g)=>W(r,d==="up"?5.8:d==="south"||d==="west"?4.8:2.4),{rot:["z",-h*22.5,[h*2,e,0]],skip:["down"]});return{inside:u,wide:a,tips:[[0,t-2],[s+2,t*.38],[-s-2,t*.55],[0,t*.7]]}},sawbone(n,e,t){let i=se("stone","bone"),r=n.P.width*.6+.6,s=Math.ceil(r)+4,a=u=>r*(1-u/t*.35)*(u>t-4?Math.sqrt(Math.max(0,1-((u-t+4)/4)**2)):1),o=4,l=(u,h)=>{let d=(h-4+80)%o,f=2.8-h/t*.8;return h>4&&h<t-4&&d<2.4&&u<a(h)+f*(1-Math.abs(d-.9)/1.5)},c=(u,h)=>h>=0&&h<t&&(Math.abs(u)<a(h)||l(Math.abs(u),h));return ni(n,e,"blade",c,[-s,0,s,t],i,{kind:"bone",sharp:(u,h)=>Math.abs(u)>a(h)+.4,edge:.8}),n.M.cube("blade body",[0,e,0],[2,Math.round(t*.8),2],yt(i,{seed:n.sd}),{skip:["down"]}),n.M.cube("blade root",[0,e,0],[Math.max(3,Math.round(r*2)),4,3],Gt("cord",se("leather",n.P.leather,{span:.8}),se("leather","tan",{span:.7}),{seed:n.sd,len:4}),{}),{inside:c,wide:s,tips:[[0,t-2],[r+1,t*.6],[-r-1,t*.4],[0,t*.5]]}},headsman(n,e,t){let i=n.P.width+1.2,r=Math.ceil(i)+2,s=Ot(0,t-6,1.3),a=(l,c)=>c>=0&&c<t-Math.max(0,Math.abs(l)-i+2)*.8&&Math.abs(l)<i-(c<3?(3-c)*.7:0)&&!s(l,c);ni(n,e,"blade",a,[-r,0,r,t],n.S,{sharp:(l,c)=>Math.abs(l)>i-3,edge:1.4});let o=t-11;return ac(n,e,0,o),{inside:a,wide:r,tips:[[i,t-2],[-i,t-2],[i,t*.5],[-i,t*.35]]}},toothed(n,e,t){let i=se("stone",n.P.stone||"obsidian"),r=n.P.width-.4,s=Math.ceil(r)+4,a=(h,d)=>d>=0&&d<t&&Math.abs(h)<r-Math.max(0,d-t+3)*.7-(d<5?(5-d)*.3:0),o=(h,d)=>{let f=Math.abs(h),p=Math.floor((d-5)/5),x=((d-5)/5-p)*5;return d>5&&d<t-2&&x<4.3&&f>r-.8&&f<r+2.4*(1-Math.abs(x-2.1)/2.9)+(Se(p,h>0?1:2,n.sd)-.5)*.8},l=Et(a,o);ni(n,e,"blade",a,[-s,0,s,t],n.timber,{kind:"wood"}),ni(n,e,"blade flakes",o,[-s,0,s,t],i,{kind:"stone",sharp:h=>Math.abs(h)>r+.6,edge:.9},{z:.15});let c=Yt(n.timber,{seed:n.sd}),u=t-5;n.M.cube("blade board",[0,e,0],[Math.max(3,Math.round(r*2)-3|1),u,2],n.count&&n.P.runes!=="none"&&r>2.4?n.letters(c,n.timber,n.deck.slice(0,Math.max(1,Math.min(n.count,Math.floor(u/8)))),{x:Math.floor((Math.max(3,Math.round(r*2)-3|1)-3)/2),y:3}):c,{skip:["down"]});for(let h of[2,Math.round(t*.5)])n.M.cube("blade cord "+h,[0,e+h,0],[Math.round(r*2)+1,2,3],Gt("cord",se("leather",n.P.leather,{span:.8}),se("leather","tan",{span:.7}),{seed:n.sd,len:2}),{});return{inside:l,wide:s,tips:[[0,t-2],[r+2,t*.6],[-r-2,t*.4],[r+2,t*.25]]}},sickle(n,e,t){let i=n.P.width*.35+1.3,r=t*.42,s=t*.29,a=s*.55,o=r+s*.92,l=s+i*.9,c=Math.ceil(a+l)+1,u=(p,x)=>x>=0&&x<r+2&&Math.abs(p)<i-.2,h=(p,x)=>{let m=p-a,g=x-o,_=Math.hypot(m,g),M=Math.atan2(g,m),S=(M+Math.PI*2)%(Math.PI*2),w=S<.55?null:(Math.PI*1.32-S)/(Math.PI*1.32-.55);if(w===null||S>Math.PI*1.32)return!1;let v=i*(1.05+.55*Math.sin(Math.min(1,w*1.2)*Math.PI))*(w>.82?(1-w)/.18:1);return _<s+v*.55&&_>s-v*.75},d=Et(u,h);ni(n,e,"blade",d,[-c,0,c,t+2],n.S,{sharp:(p,x)=>x>r&&Math.hypot(p-a,x-o)>s-.6,edge:1.4}),n.M.cube("blade stem",[0,e,0],[i>2?3:1,Math.round(r),2],n.S&&Ve(n.S,{groove:i>2,dark:.6,seed:n.sd}),{skip:["down"]});let f=5;for(let p=0;p<f;p++){let x=Math.PI*(1.18-p*.19),m=a+Math.cos(x)*(s-.4),g=o+Math.sin(x)*(s-.4),_=(x-Math.PI)*180/Math.PI,M=[-45,-22.5,0,22.5,45].reduce((w,v)=>Math.abs(v-_)<Math.abs(w-_)?v:w,0),S=Math.max(2,Math.round(s*.62));Math.abs(_)<60&&n.M.cube("blade back "+(p+1),[m,e+g-S/2,p%2?.05:-.05],[1,S,1],w=>W(n.S,w==="south"||w==="west"?4.8:1.8),{rot:["z",M,[m,e+g,0]]})}return{inside:d,wide:c,tips:[[a,t-1],[a-s,o],[a+s*.8,o+s*.5],[0,r*.6]]}}};var EM=["up","down","east","west"],Ls=(n,e)=>n.gemmed?vn(se("gem",n.P.gem),{light:e}):N(se("metal",n.P.metal)),nn=n=>se("metal",n.P.metal),Ds=(n,e)=>se("cloth",n.P.cloth||"red",e),Fn=(n,e,t,i,r,s={},{axis:a="z",at:o=0,z:l=0,rot:c,sides:u}={})=>n.M.card(e,a,a==="z"?[(i[0]+i[2])/2+o,i[1],l]:[l+o,i[1],(i[0]+i[2])/2],i[2]-i[0],i[3]-i[1],Xi(r,t,i,{seed:n.sd,...s}),{rot:c,sides:u}),Da={skull(n,e,t){let i=se("stone","bone"),r=yt(i,{seed:n.sd}),s=(a,o,l,c,u,h)=>{let d=Math.abs((o+.5)/h-c/h/2),f=l/h;return(a==="south"||a==="north")&&d>.5&&d<2&&f>1.4&&f<3.2?n.gemmed&&d>.9&&d<1.8&&f>1.9&&f<3?W(n.light,5,1):W(i,0):r(a,o,l,c,u,h)};n.M.cube("pommel skull",[e,-1,0],[5,4,5],s,{}),n.M.cube("pommel jaw",[e,-3,0],[3,2,4],(a,o,l,c,u,h)=>(a==="south"||a==="north")&&(o/h|0)%2?W(i,1):r(a,o,l,c,u,h),{}),n.M.cube("pommel collar",[e,2.4,0],[t+1,1,t+1],N(nn(n),{glint:!1}),{})},star(n,e,t){let i=nn(n);Fn(n,"pommel star",(s,a)=>{let o=s,l=a+1.5,c=Math.atan2(o,l),u=Math.hypot(o,l),h=Math.PI*2/5,d=Math.abs((c%h+h*1.5)%h-h/2)/(h/2);return u<2+3.4*(1-d)**1.1},[-6,-7,6,4],i,{tone:.5},{at:e}),n.M.cube("pommel star heart",[e,-3,0],[3,3,3],Ls(n,.8),{rot:["z",45,[e,-1.5,0]]}),n.M.cube("pommel collar",[e,2,0],[t+1,1,t+1],N(i,{glint:!1}),{})},crown(n,e,t){let i=nn(n);n.M.cube("pommel crown",[e,1,0],[6,2,6],N(i),{});for(let[r,s]of[[2.5,2.5],[-2.5,2.5],[2.5,-2.5],[-2.5,-2.5]])n.M.cube(`pommel crown point ${r} ${s}`,[e+r,-1.5,s],[1,3,1],N(i,{glint:!1}),{});n.M.cube("pommel stone",[e,-2,0],[3,3,3],Ls(n,1),{rot:["y",45,[e,0,0]]})},moon(n,e,t){let i=nn(n),r=yn(Ot(0,-2.6,4.6),Ot(0,-4.8,3.9));Fn(n,"pommel moon",r,[-5,-7,5,3],i,{tone:.5},{at:e}),Fn(n,"pommel moon across",r,[-5,-7,5,3],i,{tone:.5},{axis:"x",at:e}),n.M.cube("pommel",[e,1,0],[t+1,2,t+1],N(i),{}),n.M.cube("pommel stone",[e,-3.5,0],[2,2,2],Ls(n,1),{rot:["z",45,[e,-2.5,0]]})},acorn(n,e,t){let i=se("wood",n.P.wood),r=Yt(i,{seed:n.sd}),s=se("wood","walnut");n.M.cube("pommel cup",[e,1,0],[6,2,6],(a,o,l,c,u,h)=>W(s,(a==="up"?4:a==="down"?1:2.8)+((o/h+l/h|0)%2?.9:-.4)),{}),n.M.cube("pommel nut",[e,-2,0],[5,3,5],r,{}),n.M.cube("pommel nut low",[e,-4,0],[3,2,3],r,{skip:["up"]}),n.M.cube("pommel nut tip",[e,-5,0],[1,1,1],r,{skip:["up"]})},paw(n,e,t){let i=se("leather",n.P.leather,{span:.85}),r=Gt("fur",i,i,{seed:n.sd,worn:0}),s=se("stone","bone");n.M.cube("pommel paw",[e,-1,0],[5,4,5],r,{}),n.M.cube("pommel paw wide",[e,-2,.5],[6,3,6],r,{});for(let a of[-2,0,2])n.M.cube("pommel claw "+(a+3),[e+a,-4,3.4],[1,3,1],o=>W(s,o==="south"||o==="west"?5:2.6),{rot:["x",-22.5,[e+a,-1,3.4]]})},bell(n,e,t){let i=nn(n),r=N(i);n.M.cube("pommel loop",[e,2,0],[2,1,2],r,{}),n.M.cube("pommel bell top",[e,0,0],[4,2,4],r,{}),n.M.cube("pommel bell",[e,-3,0],[5,3,5],r,{}),n.M.cube("pommel bell rim",[e,-4,0],[7,1,7],N(i,{glint:!1}),{}),n.M.cube("pommel clapper",[e,-5.4,0],[2,2,2],Ls(n,.7),{rot:["y",45,[e,0,0]]})},gear(n,e,t){let i=nn(n),r=(s,a)=>{let o=Math.hypot(s,a+1.6),l=Math.atan2(a+1.6,s);return o>1.5&&o<(Math.cos(l*8)>.1?5:3.9)};Fn(n,"pommel gear",r,[-6,-7,6,4],i,{tone:.3},{at:e,z:.8}),Fn(n,"pommel gear back",r,[-6,-7,6,4],i,{tone:-.4},{at:e,z:-.8}),n.M.cube("pommel axle",[e,-2.6,0],[2,2,4],N(se("metal","steel")),{rot:["z",45,[e,-1.6,0]]}),n.M.cube("pommel collar",[e,2,0],[t+1,1,t+1],N(i,{glint:!1}),{})},lantern(n,e,t){let i=nn(n),r=N(i,{glint:!1}),s=n.gemmed?n.light:Gr("amber");n.M.cube("pommel lamp roof",[e,1.5,0],[5,1,5],r,{}),n.M.cube("pommel lamp light",[e,-2.5,0],[3,4,3],(a,o,l,c,u)=>W(s,3.6+(1-Math.abs((l+.5)/u-.5)*2)*2.2,1),{});for(let[a,o]of[[2,2],[-2,2],[2,-2],[-2,-2]])n.M.cube(`pommel lamp bar ${a} ${o}`,[e+a,-2.5,o],[1,4,1],r,{});n.M.cube("pommel lamp foot",[e,-3.5,0],[6,1,6],N(i),{})},tooth(n,e,t){let i=se("stone","bone"),r=it([[0,3,1.9],[.6,-1,1.7],[2.2,-5,.9],[4,-7,.3]]);Fn(n,"pommel tooth",r,[-3,-8,5,4],i,{kind:"bone"},{at:e}),n.M.cube("pommel tooth root",[e+.3,-2,0],[3,5,2],yt(i,{seed:n.sd}),{}),n.M.cube("pommel binding",[e,1.6,0],[t+1,2,t+1],Gt("cord",Ds(n,{span:.8}),Ds(n,{span:.8}),{seed:n.sd}),{})},cage(n,e,t){let i=nn(n),r=Ct(it([[1.2,2.4,.5],[3.6,0,.6],[3.6,-3,.6],[1,-5.6,.5]]));Fn(n,"pommel cage",r,[-5,-7,5,3],i,{tone:.5},{at:e}),Fn(n,"pommel cage across",r,[-5,-7,5,3],i,{tone:.5},{axis:"x",at:e}),n.M.cube("pommel cage stone",[e,-3,0],[3,3,3],Ls(n,1),{rot:["y",45,[e,0,0]]}),n.M.cube("pommel cage top",[e,1.5,0],[t+1,2,t+1],N(i),{}),n.M.cube("pommel cage foot",[e,-6.5,0],[2,1,2],N(i),{})},sprout(n,e,t){let i=se("blade","jade"),r=se("wood",n.P.wood);n.M.cube("pommel root",[e,0,0],[t,3,t],Yt(r,{seed:n.sd}),{rot:["y",45,[e,0,0]]});let s=(a,o)=>Math.abs(a)<2*Math.sin(Math.max(0,Math.min(1,(1-o)/6.4))*Math.PI)**.7;for(let[a,o]of[["right",["z",45,[e,1,0]]],["left",["z",-45,[e,1,0]]]])Fn(n,"pommel leaf "+a,s,[-3,-6,3,2],i,{kind:"leaf"},{at:e,rot:o});Fn(n,"pommel leaf across",s,[-3,-6,3,2],i,{kind:"leaf"},{axis:"x",at:e})}},oc={none(){},bands(n,e,t,i){for(let r of[1,3,5])n.M.cube("collar band "+r,[e,t-r,0],[i+2,1,i+2],N(nn(n),{glint:!1}),{})},spiked(n,e,t,i){let r=N(nn(n));n.M.cube("collar",[e,t-3,0],[i+2,3,i+2],r,{});let s=a=>W(nn(n),a==="up"||a==="south"?5.4:2.4);n.M.cube("collar spikes side",[e,t-2.5,0],[i+7,2,2],s,{}),n.M.cube("collar spikes front",[e,t-2.5,0],[2,2,i+7],s,{}),n.M.cube("collar tips side",[e,t-2,0],[i+11,1,1],s,{}),n.M.cube("collar tips front",[e,t-2,0],[1,1,i+11],s,{})},rope(n,e,t,i){let r=se("cloth","linen",{span:.85}),s=Gt("cord",r,r,{seed:n.sd,worn:0});for(let a=0;a<4;a++)n.M.cube("collar rope "+(a+1),[e,t-2-a*1.5,a%2?.05:-.05],[i+2,1,i+2],s,a%2?{rot:["z",22.5,[e,t-1.5-a*1.5,0]]}:{})},jeweled(n,e,t,i){n.M.cube("collar",[e,t-5,0],[i+2,5,i+2],N(nn(n)),{});let r=Ls(n,.7),s=["z",45,[e,t-2.5,0]];n.M.cube("collar stone front",[e+.06,t-3.5,0],[2,2,i+3],r,{rot:s,skip:EM}),n.M.cube("collar stone side",[e+.13,t-3.5,0],[i+3,2,2],r,{rot:["x",45,[e,t-2.5,0]]})},petals(n,e,t,i){let r=Ds(n),s=(a,o)=>Math.abs(a)<2.6*Math.sin(Math.max(.05,Math.min(1,(o-t+6)/7))*Math.PI*.75)&&o<t+1;for(let[a,o,l]of[["z","x",1],["z","x",-1],["x","z",1],["x","z",-1]]){let c=l*(i/2+.4);n.M.card(`collar petal ${a}${l}`,a,a==="z"?[e,t-6,c]:[e+c,t-6,0],6,7,Xi(r,s,[-3,t-6,3,t+1],{kind:"paint",seed:n.sd}),{rot:[o,(a==="z"?1:-1)*l*22.5,a==="z"?[e,t-6,c]:[e+c,t-6,0]]})}n.M.cube("collar ring",[e,t-6.5,0],[i+1,1,i+1],N(nn(n)),{})},bones(n,e,t,i){let r=se("stone","bone"),s=yt(r,{seed:n.sd});for(let[a,o]of[[0,22.5],[1,-22.5]])n.M.cube("collar bone "+a,[e,t-4+a*.1,a?i/2+1:-i/2-1],[i+7,1,1],s,{rot:["z",o,[e,t-3.5,0]]});n.M.cube("collar cord",[e,t-4,0],[i+1,2,i+1],Gt("cord",Ds(n,{span:.8}),Ds(n,{span:.8}),{seed:n.sd}),{})},fur(n,e,t,i){let r=se("leather",n.P.leather,{span:.85}),s=Gt("fur",r,r,{seed:n.sd+3,worn:0}),a=(o,l,c,u,h)=>l<2*h+Se(o,3,n.sd)*2*h?s("south",o,l+1,c,u,h):null;n.M.cube("collar fur",[e,t-2,0],[i+3,2,i+3],s,{});for(let[o,l]of[["z",1],["z",-1],["x",1],["x",-1]]){let c=l*(i+3)/2,u=o==="z"?[e,t-2,c]:[e+c,t-2,0];n.M.card(`collar fringe ${o}${l}`,o,[u[0],t-6,u[2]],i+3,4,a,{sides:l>0?"front":"back",rot:[o==="z"?"x":"z",o==="z"?-l*22.5:l*22.5,u]})}}},TM={heart:[".#.#.","#####","#####",".###.","..#.."],star:["...#...","...#...","#######",".#####.","..###..",".##.##.",".#...#."],drop:["..#..","..#..",".###.","#####","#####",".###."],eye:["..###..",".#####.","#######",".#####.","..###.."],moon:[".###..","###...","##....","##....","###...",".###.."]},Wp=["heart","star","drop","eye","moon","cluster"];function Xp(n,e,t,i,r){let{M:s,P:a}=n,o=vn(se("gem",a.gem),{light:r}),l=a.cut;if(l==="cluster")return[[0,0,0],[-1.6,-1.1,22.5],[1.7,-.8,-22.5]].forEach(([p,x,m],g)=>s.cube("stone "+(g+1),[p,e+x-1.5+(g?0:.6),0],[g?1:2,g?2:3,t+2-g*.5|0],o,{rot:["z",m,[p,e+x,0]],skip:["down"]})),!0;let c=TM[l];if(!c)return!1;let u=(i+1<5&&l!=="eye",0),h=c[0].length,d=c.length,f={};for(let p of[1,-1])s.card(p>0?"stone":"stone back","z",[0,e-d/2,p*(t/2+.35)],h,d,(x,m,g,_,M)=>(f[M]||=ic(c,M))[m]?.[x]?l==="eye"&&Math.abs((x+.5)/M-h/2)<.8&&Math.abs((m+.5)/M-d/2)<2.1?W(se("stone","obsidian"),0):o("south",x,m,g,_,M):null,{sides:p>0?"front":"back"});return!0}var lc={none(){},rim(n,e,t,i){let r=nn(n),s=i*.75+1.2,a=(l,c)=>{let u=Math.abs(l)+Math.abs(c-e);return u<s+1.3&&u>s-.2},o=[-6,Math.floor(e-6),6,Math.floor(e-6)+12];for(let l of[1,-1])Fn(n,l>0?"stone rim":"stone rim back",a,o,r,{tone:1},{z:l*(t/2+.22),sides:l>0?"front":"back"})},rays(n,e,t,i){let r=nn(n),s=(o,l)=>{let c=o,u=l-e,h=Math.hypot(c,u),d=Math.atan2(u,c);return h<i*.8+.6+2.6*Math.max(0,Math.cos(d*8))},a=[-7,Math.floor(e-7),7,Math.floor(e-7)+14];for(let o of[1,-1])Fn(n,o>0?"stone rays":"stone rays back",s,a,r,{tone:.8},{z:o*(t/2+.16),sides:o>0?"front":"back"})},claws(n,e,t,i){let r=N(nn(n),{glint:!1}),s=i/2+.6;for(let[a,o,l]of[[1,1,1],[2,-1,1],[3,1,-1],[4,-1,-1]])n.M.cube("stone claw "+a,[o*s,e+l*s-1,0],[1,2,t+2],r,{rot:["z",o*l*-45,[o*s,e+l*s,0]]})}},Wr=(n,e,t)=>{let i=Math.floor(n),r=Math.floor(e),s=c=>c*c*(3-2*c),a=s(n-i),o=s(e-r),l=(c,u)=>Se(i+c,r+u,t);return(l(0,0)*(1-a)+l(1,0)*a)*(1-o)+(l(0,1)*(1-a)+l(1,1)*a)*o},qp={plain:null,rust:n=>{let e=se("metal","copper",{c:[150,78,44],L:.5});return(t,i,r,s)=>{let a=Wr(t*.45,i*.45,s)*.7+Wr(t*1.3,i*1.3,s+1)*.3;return a>.54?[e,Math.min(5,r*.7+.6+(a>.66?-.8:.4))]:null}},cracked:n=>{let e=n.gemmed?n.light:Gr("amber");return(t,i,r,s)=>{let a=t*.3+Wr(t*.4,i*.25,s)*3,o=i*.15+Wr(t*.4,i*.5,s+2)*2.4,l=Math.abs(a%1-.5),c=Math.abs(o%1-.5),u=Math.min(l,c);return u<.045?[e,5,.3]:u<.1?[n.S,.1]:null}},gilded:n=>{let e=se("metal",n.P.metal==="gold"||n.P.metal==="dark"?"brass":n.P.metal);return(t,i,r)=>r>=5.4?[e,5]:r>=4.8?[e,3.4]:null},waves:()=>(n,e,t,i,r)=>{let s=Math.sin(e*.85+Math.sin(n*.9+i)*1.7+Wr(n*.4,e*.2,i)*4);return t>5.2?null:[r,t+(s>.55?1.5:s<-.55?-1.2:0)]},night:n=>{let e=se("stone","obsidian",{c:[44,38,96],L:.36,min:.09}),t=Gr("moonstone");return(i,r,s,a)=>s>5.2?null:Se(i*2|0,r*2|0,a+9)>.955?[t,5.6]:[e,s*.8+(Wr(i*.3,r*.22,a)>.6?1.6:0)]},mossy:()=>{let n=se("stone","moss",{c:[84,122,60],min:.08});return(e,t,i,r)=>{let s=Wr(e*.5,t*.42,r+4)+(Se(e*2|0,t*2|0,r)-.5)*.3;return s>.62?[n,2+(s-.62)*7+i*.2]:null}},tipped:n=>{let e=n.gemmed?se("gem",n.P.gem,{L:.66}):se("metal","copper",{c:[240,110,40],L:.66});return(t,i,r,s,a,o)=>o+(Se(t*2|0,i*2|0,s)-.5)*.16>.68?[e,r+.4]:null},striped:n=>{let e=Ds(n);return(t,i,r)=>{let s=((t+i)%7+7)%7;return r<5.4&&s<2.4?[e,r]:null}}};var Tu=["up","down","east","west"],Yp=Math.PI/180;var ka=(n,e,t=5,i=2,r="collar")=>n.M.cube(r,[0,e,0],[t,i,t],N(n.gold,{glint:!1}),{});var Na=n=>(e,t,i,r,s,a)=>W(n,e==="up"||e==="west"?5.6:e==="down"||e==="east"?1.6:i<a?5.6:3.6),$p=(n,e,t,i,{spikes:r=4,lite:s}={})=>{let{M:a,S:o,sd:l}=n,c=i*2,u=Qn(o,{seed:l}),h=r;a.cube("ball",[e,t-i+1,0],[c-2,c-2,c-2],u,{});let d=Math.max(2,c-4),f=(c-d)/2;a.cube("ball side",[e,t-i+f,0],[c,d,d],u,{}),a.cube("ball tall",[e,t-i,0],[d,c,d],u,{}),s||a.cube("ball deep",[e,t-i+f,0],[d,d,c],u,{});let p=Na(o),x=c+h;a.cube("spike side",[e,t-1,0],[x,2,2],p,{}),a.cube("spike deep",[e,t-1,0],[2,2,x],p,{}),s||(a.cube("spike side tip",[e,t-.5,0],[x+3,1,1],p,{}),a.cube("spike deep tip",[e,t-.5,0],[1,1,x+3],p,{})),h>3&&(a.cube("spike up",[e,t+i,0],[2,2,2],p,{skip:["down"]}),a.cube("spike up tip",[e,t+i+2,0],[1,2,1],p,{skip:["down"]}));let m=(M,S)=>{M-=e,S-=t;let w=Math.atan2(S,M),v=Math.round(w/(Math.PI/4))*Math.PI/4,b=Math.hypot(M,S),y=b*Math.cos(w-v),C=Math.abs(b*Math.sin(w-v)),A=i+h-(Math.round(v/(Math.PI/4))%2?.2:0);return y>i*.8&&y<A&&C<1.8*(1-(y-i*.8)/(A-i*.8))+.28},g=Math.ceil(i+h),_=[e-g,t-g,e+g,t+g];n.cut("spikes",m,_,o,{kind:"steel",tone:.6}),n.cut("spikes across",(M,S)=>m(M+e,S),[-g,t-g,g,t+g],o,{kind:"steel",tone:.6},{axis:"x",z:e}),a.card("spikes round","y",[e,t,0],g*2,g*2,Xi(o,(M,S)=>m(M+e,S+t),[-g,-g,g,g],{seed:l,tone:.6}),{}),n.solid(e-i,t-i,e+i,t+i)},Jp={flanged(n,e){let{M:t,S:i,gold:r,sd:s,P:a}=n,o=a.size+2.6,l=12;ka(n,e-4),t.cube("core",[0,e-2,0],[4,l+1,4],N(r),{skip:["down"]});let c=Ct(Je([[0,e-1],[2,e-1],[o,e+4.5],[o+.4,e+7],[o-3,e+l-1],[0,e+l-1]])),u=[-Math.ceil(o+1),e-1,Math.ceil(o+1),e+l-1],h={sharp:p=>Math.abs(p)>3,edge:1.1};n.cut("flange",c,u,i,h),n.cut("flange across",c,u,i,h,{axis:"x"}),n.cut("flange turned",c,u,i,h,{rot:["y",45,[0,e,0]]}),n.cut("flange turned across",c,u,i,h,{axis:"x",rot:["y",45,[0,e,0]]});let d=Ve(i,{seed:s}),f=Math.round(o*2-3);return t.cube("flange rib",[0,e+3,0],[f,5,1],d,{}),t.cube("flange rib across",[0,e+3,0],[1,5,f],d,{}),t.cube("crown",[0,e+l-1,0],[5,2,5],N(r),{}),n.gemmed?(t.cube("crown stone",[0,e+l+1,0],[3,3,3],vn(se("gem",a.gem),{light:1}),{rot:["y",45,[0,e,0]],skip:["down"]}),n.solid(-2,e+l,2,e+l+4),e+l+4):(t.cube("point",[0,e+l+1,0],[2,3,2],Na(r),{rot:["y",45,[0,e,0]],skip:["down"]}),e+l+4)},star(n,e){let{P:t}=n,i=t.size;return ka(n,e-3),n.M.cube("neck",[0,e-1,0],[4,3,4],N(n.gold),{}),$p(n,0,e+i+1,i),e+i*2+5},flail(n,e){let{M:t,S:i,P:r,gold:s,sd:a}=n,o=r.size-1,l=r.links*2+o+1,c=2.5,u=e+2;ka(n,e-4),t.cube("cap",[0,e-1,0],[5,4,5],N(s),{}),t.cube("cap top",[0,e+3,0],[3,1,3],N(s,{glint:!1}),{skip:["down"]}),t.cube("eye",[c+.5,u-1.5,0],[2,3,1],N(i),{});let h=d=>{let f=Math.sin(d*Yp),p=Math.cos(d*Yp),x=S=>[c+1.5+S*f,u-S*p];for(let S=0;S<r.links;S++){let[w,v]=x(S*2+.8),b=["z",d>34?45:22.5,[w,v,0]];S%2?t.cube("link "+(S+1),[w,v-1.5,0],[1,3,2],N(i,{glint:!1}),{rot:b}):t.card("link "+(S+1),"z",[w,v-1.5,.15],3,3,n.cutout(i,["###","#.#","###"]),{rot:b})}let[m,g]=x(l),_=Math.round(m*2)/2,M=Math.round(g*2)/2;$p(n,_,M,o,{spikes:3,lite:!0})};if(r.sway===!1)h(38);else{let d=[22,29,38,47,54],f=[2,3,3,4,4,4,3,3,2,1,1,0,0,0,1,1];d.forEach((p,x)=>{let m=f.flatMap((g,_)=>g===x?[_]:[]);t.pose(x,m,()=>h(p))})}return e+5},studded(n,e){let{M:t,gold:i,S:r,timber:s,sd:a,P:o}=n,l=Yt(s,{seed:a,joint:""}),c=o.size,u=e-1;[[4,4],[c+1,5],[c+2,5],[c+3,5]].forEach(([d,f],p)=>{n.box("club "+(p+1),0,u,0,d,f,d,l),u+=f}),t.cube("club end",[0,u,0],[c+1,1,c+1],l,{skip:["down"]}),t.cube("band low",[0,e+2,0],[c+2,1,c+2],N(i,{glint:!1}),{}),t.cube("band high",[0,u-6,0],[c+4,1,c+4],N(i,{glint:!1}),{});let h=Na(r);for(let[d,f,p]of[[1,e+5,c+2],[2,e+10,c+3],[3,e+15.5,c+4]])n.box("stud side "+d,0,f,0,p+2,2,2,h,{}),t.cube("stud front "+d,[0,f,0],[2,2,p+2],h,{skip:Tu});for(let d of[1,-1])t.cube("stud corner "+(d>0?1:2),[0,e+13,0],[1,1,c+7],h,{rot:["y",d*45,[0,e,0]]});return u+1},bat(n,e){let{M:t,S:i,timber:r,sd:s,P:a}=n,o=Yt(r,{seed:s,joint:""}),l=a.size;n.box("bat neck",0,e-1,0,4,6,4,o),n.box("bat",0,e+5,0,l+1,14,l+1,o),t.cube("bat turned",[0,e+6,0],[l,12,l],o,{rot:["y",45,[0,e,0]]}),t.cube("bat end",[0,e+19,0],[l-1,1,l-1],o,{skip:["down"]});let c=Na(se("metal",a.metal,{L:.5}));return[[e+7,22.5,"z"],[e+9,-22.5,"x"],[e+11,-22.5,"z"],[e+13,22.5,"x"],[e+15,22.5,"z"],[e+17,0,"x"],[e+17.5,-22.5,"z"]].forEach(([h,d,f],p)=>{let x=l+6+l%2;f==="z"?(n.box("nail "+p,0,h,0,x,1,1,c,{rot:["z",d,[0,h+.5,0]]}),t.cube("nail head "+p,[(p%2?1:-1)*x/2,h-.5,0],[1,2,2],c,{rot:["z",d,[0,h+.5,0]]})):t.cube("nail "+p,[0,h,0],[1,1,x],c,{rot:["x",d,[0,h+.5,0]]})}),t.cube("tape",[0,e+2,0],[5,3,5],Gt("cloth",se("cloth",a.cloth,{span:.8}),se("cloth","linen",{span:.8}),{seed:s,worn:a.worn,len:3}),{}),e+20},burl(n,e){let{M:t,timber:i,rock:r,sd:s,P:a}=n,o=On(i,{seed:s,joint:""}),l=a.size;n.box("burl",0,e-1,0,l+4,l+5,l+3,o,{rot:["z",22.5,[0,e+4,0]]}),t.cube("burl turned",[0,e+1,0],[l+3,l+2,l+3],o,{rot:["y",45,[0,e,0]]}),n.box("burl left",-l+.5,e+l-1,0,4,4,4,o,{rot:["z",-22.5,[-l,e+l,0]]}),n.box("burl right",l-.5,e,.5,4,4,5,o,{rot:["z",45,[l,e+2,0]]}),n.box("burl crown",1,e+l+3,0,4,3,4,o,{rot:["z",-22.5,[1,e+l+3,0]]});let c=ti(r,{seed:s});t.cube("stone front",[-1,e+2,0],[4,4,l+6],c,{rot:["z",45,[-1,e+4,0]],skip:Tu}),t.cube("stone side",[0,e+4,.5],[l+7,3,3],c,{rot:["x",45,[0,e+5.5,.5]]}),n.solid(-l-3,e+3,l+3,e+7);for(let u of[1,-1])t.cube("root "+(u>0?1:2),[u*2,e-5,0],[2,6,2],o,{rot:["z",-u*22.5,[u*2,e,0]]});return e+l+6},bone(n,e){let{M:t,sd:i,P:r}=n,s=se("stone","bone"),a=yt(s,{seed:i}),o=r.size;n.box("bone neck",0,e-3,0,5,8,4,a);for(let c of[1,-1])n.box(c>0?"right knuckle":"left knuckle",c*(o-.5),e+4,0,o+1,o+1,o+2,a,{rot:["z",c*45,[c*(o-.5),e+4+o/2,0]]}),n.box(c>0?"right bulge":"left bulge",c*(o-1),e+3.5,0,o,o+2,o+3,a,{});t.cube("bone saddle",[0,e+4,0],[4,o,o+1],a,{});let l=c=>Je(c,!0);return n.cut("teeth",Ct(Je([[o+1,e+9],[o+6,e+10.5],[o+2,e+6],[o+5.5,e+5],[o+1,e+3.5]])),[-o-7,e+3,o+7,e+12],s,{kind:"bone",tone:.5}),t.cube("binding",[0,e-1,0],[6,3,5],Gt("cloth",se("cloth",r.cloth,{span:.8}),se("cloth","linen",{span:.8}),{seed:i,worn:r.worn,len:3}),{}),e+o+7},sceptre(n,e){let{M:t,gold:i,P:r,sd:s}=n,a=r.size;ka(n,e-5,4,1,"low ring"),ka(n,e-2,5,2);let o=n.gemmed?vn(se("gem",r.gem),{light:1}):N(i),l=Ct(it([[1,e-1,1.1],[a+1.5,e+2,1.2],[a+2.2,e+6,1.1],[a-.5,e+9.5,.7],[a+1,e+12,.35]])),c=[-a-4,e-2,a+4,e+13];n.cut("claws",l,c,i,{tone:.4}),n.cut("claws across",l,c,i,{tone:.4},{axis:"x"}),n.box("great stone",0,e+1.5,0,a,a+3,a,o,{rot:["y",45,[0,e,0]]}),t.cube("stone table",[0,e+2.5,0],[a-1,a+3,a-1],o,{}),t.cube("seat",[0,e,0],[a,2,a],N(i),{});for(let u of[1,-1])n.box(u>0?"right bead":"left bead",u*(a+2.2),e+4.5,0,2,2,2,N(i),{rot:["z",45,[u*(a+2.2),e+5.5,0]]});return e+13}};var RM=(n,e,t,i,{two:r}={})=>n.count?n.letters(e,n.S,n.deck.slice(0,1),{x:Math.floor((t-3)/2),y:Math.floor((i-5)/2)}):e,Au={maul(n,e){let{M:t,S:i,gold:r,sd:s,P:a}=n,o=a.reach-6,l=Math.round(a.tall/2.3),c=e-l/2-1,u=Ve(i,{seed:s,band:11});t.cube("socket",[0,c-2,0],[6,l+4,6],N(r),{});for(let h of[1,-1]){let d=h>0?"right ":"left ",f=h*(3+o/2);n.box(d+"block",f,c,0,o,l,l,RM(n,u,o,l),{flipX:h<0&&a.runes==="none",skip:[h>0?"west":"east"]}),n.box(d+"rim",h*(3+o),c-1,0,2,l+2,l+2,N(r,{glint:!1}),{}),n.box(d+"face",h*(4.5+o),c+1,0,2,l-2,l-2,Ve(i,{seed:s+h,dark:-.8}),{}),t.cube(d+"edge",[f,c+l/2-1.5,0],[o,3,l+2],N(i,{glint:!1}),{rot:["x",45,[f,c+l/2,0]]})}return n.gemmed&&n.jewel(n,c+l/2,6,3,.9),t.cube("top",[0,c+l+2,0],[4,1,4],N(r,{glint:!1}),{skip:["down"]}),e+4},spiked(n,e){let{M:t,S:i,gold:r,sd:s,P:a}=n,o=e,l=a.reach-6;t.cube("eye",[0,o-3,0],[5,6,5],N(r),{});for(let h of[1,-1])t.cube(h>0?"right strap":"left strap",[h*1.9,o-12,0],[1,10,3],N(r,{glint:!1}),{});n.box("neck",2+l/2,o-2,0,l,4,4,Qn(i,{seed:s}),{skip:["west"]}),n.box("hammer",3+l,o-3.5,0,4,7,7,Ve(i,{seed:s}),{});for(let h of[-2.5,1])for(let d of[-2,2])n.box(`tooth ${h}${d}`,6+l,o+h-.5,d,2,2,2,Na(i),{});let c=it([[-1,o+1,2.6],[-7,o+1.4,2.2],[-12,o-.6,1.5],[-15.5,o-4.5,.5]]);n.cut("beak",c,[-17,o-6,0,o+5],i,{sharp:(h,d)=>h<-11,edge:1}),n.box("beak core",-6,o-.5,0,8,3,2,Qn(i,{seed:s+1}),{skip:["east"]}),t.cube("point foot",[0,o+3,0],[3,2,3],N(r),{skip:["down"]});let u=Ct(Je([[0,o+14],[1.6,o+8],[1.2,o+5],[0,o+5]]));return n.cut("point",u,[-2,o+5,2,o+14],i,{sharp:()=>!0,edge:.8}),n.cut("point across",u,[-2,o+5,2,o+14],i,{sharp:()=>!0,edge:.8},{axis:"x"}),n.gemmed&&n.jewel(n,o,5,2,.9),{height:e+14,hang:e-12}},runestone(n,e){let{M:t,rock:i,gold:r,sd:s,P:a}=n,o=a.reach+2,l=Math.round(a.tall/2.1),c=e-l+4,u=ti(i,{seed:s}),h=n.count?n.letters(u,i,n.deck.slice(0,1),{x:Math.floor(o/2)-2-(o%2,0),y:Math.floor((l-5)/2)}):u;n.box("stone",0,c,0,o,l,l-1,h,{}),n.box("stone left",-o/2,c+1.5,0,5,l-3,l-3,u,{rot:["z",22.5,[-o/2,c+l/2,0]]}),n.box("stone right",o/2,c+1.5,0,5,l-3,l-3,u,{rot:["z",-22.5,[o/2,c+l/2,0]]}),t.cube("stone top",[1,c+l-1.5,0],[o-5,3,l-4],u,{rot:["z",-22.5*0,[0,c,0]],skip:["down"]});for(let d of[1,-1])t.cube(d>0?"right band":"left band",[d*(o/2-2),c-.5,0],[2,l+1,l],N(r),{}),t.cube(d>0?"right brace":"left brace",[d*2.5,c-4,0],[2,6,3],N(r,{glint:!1}),{rot:["z",-d*45,[d*2,c-1,0]]});return t.cube("seat",[0,c-2,0],[6,2,6],N(r),{}),c+l+2},mallet(n,e){let{M:t,timber:i,sd:r,P:s}=n,a=s.reach+5,o=Math.round(s.tall/2.1),l=e-o+3,c=se("wood",s.wood==="ash"?"oak":"ash"),u=(h,d,f,p,x,m)=>{if(h==="east"||h==="west"){let M=Math.hypot(d+.5-p/2,f+.5-x/2)/m;return W(c,(M%2<1?4.6:3.2)-(h==="east"?.5:0)+(M>p/m/2-.6?-1:0))}let g=f/m|0,_=Se(Math.floor((d+Se(g,1,r)*40)/(6*m)),g,r);return W(c,3.5+(h==="up"?1:h==="down"?-1.6:(.4-f/x)*1.8)+(_>.75?.7:_<.22?-.8:0))};n.box("drum",0,l,0,a,o,o-4,u,{}),t.cube("drum round",[0,l+1,0],[a,o-2,o-2],u,{}),t.cube("drum wide",[0,l+2,0],[a,o-4,o],u,{});for(let h of[1,-1])n.box(h>0?"right hoop":"left hoop",h*(a/2-2.5),l-.5,0,2,o+1,o-3,N(n.gold,{glint:!1}),{}),t.cube(h>0?"right hoop wide":"left hoop wide",[h*(a/2-2.5),l+1.5,0],[2,o-3,o+1],N(n.gold,{glint:!1}),{});return t.cube("wedge",[0,l+o,0],[4,1,3],Yt(i,{seed:r}),{skip:["down"]}),l+o+1},barrel(n,e){let{M:t,timber:i,sd:r,P:s,gold:a}=n,o=s.reach+2,l=Math.round(s.tall/2)+1,c=e-l/2+1,u=(d,f,p,x,m,g)=>{if(d==="east"||d==="west"){let S=Math.min(f,p,x-1-f,m-1-p);return W(i,S<g?4.6:S<2*g?1.2:(f/g|0)%3===0?1.8:3)}let _=p%(3*g),M=_<1?-1.6:_===1&&g>1?.8:0;return W(i,3.5+M+(d==="up"?.9:d==="down"?-1.6:(.4-p/m)*1.6)+(Se(f/(4*g)|0,p/(3*g)|0,r)-.5)*1.4)};n.box("barrel",0,c-l/2,0,o,l,l,u,{}),n.box("barrel belly",0,c-l/2-1,0,o-6,l+2,l+2,u,{}),t.cube("barrel turned",[0,c-l/2+.5,0],[o-1,l-1,l-1],u,{rot:["x",45,[0,c,0]]});for(let d of[1,-1])t.cube(d>0?"right band":"left band",[d*(o/2-1.5),c-l/2-.5,0],[1,l+1,l+1],N(a,{glint:!1}),{});let h=Gt("cord",se("cloth","linen",{span:.8}),se("cloth","white",{span:.7}),{seed:r});return t.cube("rope",[0,c-l/2-1.5,0],[3,l+3,l+3],(d,f,p,x,m,g)=>d==="east"||d==="west"?W(se("cloth","linen"),2.4):h(d,p,f,m,x,g),{}),t.cube("bung",[0,c-1,0],[2,2,l+5],Yt(se("wood","walnut"),{seed:r}),{rot:["z",45,[0,c,0]],skip:Tu}),c+l/2+2}};var br=(n,e,t,i,r,s,a={},o=0)=>n.M.card(e,"z",[(r[0]+r[2])/2,i+r[1],o],r[2]-r[0],r[3]-r[1],Xi(s,(l,c)=>t(l,c-i),[r[0],i+r[1],r[2],i+r[3]],{seed:n.sd,...a,sharp:a.sharp&&((l,c)=>a.sharp(l,c-i)),vein:a.vein&&((l,c)=>a.vein(l,c-i))}),{}),Ua=(n,e,t=5,i=4,r=4,s=n.gold)=>{n.M.cube("guard block",[0,e,0],[t,i,r],N(s),{}),n.gemmed&&n.jewel(n,e+i/2,r,2,.9)},cc=n=>{for(let e of[1,-1])n(e,e>0?"right":"left")},hc={bare(n,e){return n.M.cube("guard ring",[0,e,0],[5,1,5],N(n.gold),{}),n.M.cube("guard ring low",[0,e+1,0],[4,1,3],N(n.gold,{glint:!1}),{}),e+2},feather(n,e){let t=n.P.guard+4,i=Ct(Et(it([[1.5,1.4,1.4],[t*.5,3.4,1.7],[t,8.6,.5]]),it([[2,.8,1.2],[t*.5,1.6,1.4],[t-.6,5,.5]]),it([[2,0,1],[t*.45,-.4,1.2],[t-2.4,1.6,.5]]),it([[1.6,-.6,.8],[t*.34,-1.8,.9],[t-5,-1.4,.4]])));return br(n,"guard wings",i,e,[-t-2,-4,t+2,10],se("metal",n.P.metal),{tone:.4,vein:(r,s)=>!1}),Ua(n,e-.5,4,4,4),cc((r,s)=>n.M.cube(s+" wing bone",[r*(2+t*.2),e+1,0],[Math.max(2,Math.round(t*.4)),2,2],N(n.gold,{glint:!1}),{rot:["z",r*22.5,[r*2,e+1.5,0]]})),e+3},horns(n,e){let t=se("stone","bone"),i=n.P.guard+1,r=Ct(it([[1,1.4,1.7],[i*.6,.6,1.6],[i,3,1.1],[i-.4,7.4,.35]]));return br(n,"horns",r,e,[-i-2,-2,i+2,9],t,{kind:"bone"}),cc((s,a)=>n.M.cube(a+" horn root",[s*i*.45,e,0],[Math.round(i*.6),2,3],yt(t,{seed:n.sd}),{rot:["z",s*-0,[0,e,0]]})),Ua(n,e-.5,4,4,5),e+3},skull(n,e){let t=se("stone","bone"),i=yt(t,{seed:n.sd}),r=(s,a,o,l,c,u)=>{let h=Math.abs((a+.5)/u-l/u/2),d=o/u;return(s==="south"||s==="north")&&h>.6&&h<2.3&&d>1.6&&d<3.8?n.gemmed&&h>1&&h<2&&d>2&&d<3.4?W(n.light,5,1):W(t,0):(s==="south"||s==="north")&&h<.5&&d>3.8&&d<4.8?W(t,.4):i(s,a,o,l,c,u)};return n.M.cube("guard skull",[0,e,0],[6,6,5],r,{}),n.M.cube("guard jaw",[0,e-1.4,0],[4,2,4],(s,a,o,l,c,u)=>(s==="south"||s==="north")&&(a/u|0)%2?W(t,1):i(s,a,o,l,c,u),{}),cc((s,a)=>{let o=["z",s*n.P.rise,[s*2,e+2,0]],l=n.P.guard;n.M.cube(a+" bone arm",[s*(3+l/2),e+1,0],[l,2,2],i,{rot:o,skip:[s>0?"west":"east"]});for(let c of[-.6,1.6])n.M.cube(a+" bone knob "+(c>0?1:2),[s*(3+l),e+1+c,0],[2,2,3],i,{rot:o})}),e+5},crescent(n,e){let t=n.P.guard+1.6,i=yn(Ot(0,4.6,t,t*.82),Ot(0,7.4,t*.93,t*.8));return br(n,"guard moon",(r,s)=>i(r,s)&&s<8,e,[-Math.ceil(t)-1,-4,Math.ceil(t)+1,9],n.gold,{tone:.4}),Ua(n,e-1,4,4,4),e+2},sun(n,e){let i=(s,a)=>{let o=a-2,l=Math.hypot(s,o),c=Math.atan2(o,s);return l<3.4+(n.P.guard-2.4)*Math.max(0,Math.cos(c*8))**1.6*(Math.abs(Math.sin(c))>.8?.5:1)},r=Math.ceil(3.4+n.P.guard-1);return br(n,"guard sun",i,e,[-r,2-r,r,2+r],n.gold,{tone:.5}),n.M.cube("guard disc",[0,e-.5,0],[5,5,4],N(n.gold),{}),n.gemmed&&n.jewel(n,e+2,4,3,1),e+4},vines(n,e){let t=se("blade","jade"),i=n.P.guard+2,r=Ct(Et(...[[.4,1],[.7,-1],[.95,1]].map(([a,o])=>{let l=i*a,c=1.5+a*2;return(u,h)=>{let d=u-l,f=(h-c)*o;return f>-.2&&f<3.6&&Math.abs(d-f*.4)<1.5*Math.sin(Math.min(1,(f+.3)/3.8)*Math.PI)**.7}}))),s=Ct(it([[1,1,1],[i*.5,2,.8],[i,4.4,.5]]));return br(n,"guard branch",s,e,[-i-2|0,-1,i+2|0,7],n.timber,{kind:"wood"}),br(n,"guard leaves",r,e,[-i-3|0,-4,i+3|0,9],t,{kind:"leaf"},.3),n.M.cube("guard burl",[0,e-.5,0],[5,4,5],On(n.timber,{seed:n.sd,joint:""}),{rot:["y",45,[0,e,0]]}),n.gemmed&&n.jewel(n,e+1.5,6,2,.9),e+3},shell(n,e){let t=n.P.guard+1,i=(s,a)=>{let o=Math.hypot(s,(a+3)*1.05),l=Math.atan2(a+3,s);return a>-2.4&&o<t+.8*Math.abs(Math.cos(l*7))},r=se("metal",n.P.metal);for(let s of[1,-1])n.M.card(s>0?"shell front":"shell back","z",[0,e-3,s*2],t*2+4,10,(a,o,l,c,u)=>{let h=(a+.5)/u-l/u/2,d=7-(o+.5)/u;if(!i(h,d))return null;let f=Math.atan2(d+3,h),p=Math.cos(f*14);return W(r,3.6+p*1.5+(Math.hypot(h,d+3)>t-.6?.9:0)-(h>0?.4:0))},{rot:["x",s*22.5,[0,e-1,s*2]]});return Ua(n,e-1.5,5,3,5),e+2},gear(n,e){let t=n.P.guard-.4,i=(s,a)=>{let o=Math.hypot(s,a-2),l=Math.atan2(a-2,s);return o>t*.55&&o<(Math.cos(l*10)>0?t+1.2:t)},r=Math.ceil(t+2);for(let s of[1,-1])br(n,s>0?"gear front":"gear back",i,e,[-r,2-r,r,2+r],n.gold,{tone:s>0?.4:0},s*1.2);n.M.cube("gear hub",[0,e,0],[4,4,4],N(n.gold),{});for(let s of[45,-45])n.M.cube("gear spoke "+(s>0?1:2),[0,e+1.5,0],[Math.round(t*1.5),1,2],N(n.gold,{glint:!1}),{rot:["z",s,[0,e+2,0]]});return n.gemmed&&n.jewel(n,e+2,4,2,1),e+4},basket(n,e){let t=n.P.grip2,i=t+2,r=(s,a,o,l,c)=>{let u=(a+.5)/l,h=(o-1-s+.5)/c,d=.4+4*(1-(2*u-1)**2*.85),f=h-(o/c-1-d);return f<0||f>1.1+.2/c?null:W(n.gold,f<.55?2.4:5)};return n.M.cube("guard plate",[0,e,0],[n.P.guard*2-1,1,7],N(n.gold),{}),n.M.cube("guard plate top",[0,e+1,0],[6,1,5],N(n.gold,{glint:!1}),{}),n.M.card("basket right","z",[4.3,e-i,0],6,i,r,{}),n.M.card("basket front","z",[4.3,e-i,1.8],6,i,r,{rot:["y",-45,[0,e,0]]}),n.M.card("basket back","z",[4.3,e-i,-1.8],6,i,r,{rot:["y",45,[0,e,0]]}),n.gemmed&&n.jewel(n,e+1,5,2,.9),e+2},bat(n,e){let t=n.P.guard+4,i=se("leather",n.P.leather==="white"?"black":n.P.leather,{span:.9}),r=o=>1+o*.62,s=o=>-1.4+2.4*Math.abs(Math.sin(o/t*Math.PI*2.5))*(o/t+.3)+o*.12;return br(n,"guard bat wings",(o,l)=>{let c=Math.abs(o);return c<t&&l<r(c)&&l>s(c)},e,[-t-1,-3,t+1,Math.ceil(t*.62)+2],i,{kind:"paint"}),cc((o,l)=>n.M.cube(l+" finger",[o*(1+t*.5),e+.6,0],[Math.round(t),1,2],N(n.gold,{glint:!1}),{rot:["z",o*22.5*1,[o*1,e+1,0]]})),Ua(n,e-.5,4,4,4),e+3}};var Ai=n=>Math.max(1,Math.round(n)),fc=["up","down","east","west"],CM=n=>Math.sin(n*Math.PI/2),PM=Math.PI/180,_r=(n,e,t,i,r)=>{n.gemmed?sm(n,e,t,i,r):n.M.cube("boss",[0,e-i/2,0],[i,i,t+1],N(n.gold),{rot:["z",45,[0,e,0]],skip:fc})};var ks=(n,e,t,i)=>{let{S:r,sd:s}=n;return(a,o,l,c,u)=>{let h=c-1-o,d=a+.5-l/2,f=Math.abs(d),p=Math.ceil(e[h]-f)-1;if(p<0)return null;let x=d>0,m=h<c-1&&f>e[h+1],g=f>t(h)+.01;return h>=i*u?f<1?W(r,u===1?3.4:x?2.2:5):W(r,p===0?x?5:6:p<u?x?3.6:5.2:x?2:4.4):m?W(r,x?5.2:6):g?W(r,p===0?x?3:4.6:(x?2.2:3.6)+(u>1&&h<c-2&&f>e[h+2]?1:0)):p===0?W(r,Se(d|0,o,s)<.1?4:x?5:6):u>1?W(r,p===1?x?3.8:5:p===2?x?3:4.4:(x?2.2:3.8)-(Se(a,o>>2,s)>.86?.8:0)):W(r,x?2.4:4)}},uc=(n,{seed:e=4,channel:t=1,dark:i=0}={})=>(r,s,a,o,l,c)=>{if(r==="up")return W(n,5);if(r==="down")return W(n,1);if(r==="east"||r==="west")return W(n,r==="east"?2:3);let u=(s+.5-o/2)/c,h=t/2,d;return Math.abs(u)<h?d=u<-h+1/c?.8:u>h-1/c&&c>1?2.8:1.8:d=u<0?c>1&&s===0?5:4:c>1&&s===o-1?2.2:Math.abs(u)<h+1/c?5.2:3.2,a<c&&(d+=.8),Se(s>>1,a>>2,e)>.9&&(d-=.7),W(n,d-i)},Ns=(n,e,t)=>Array.from({length:n*e},(i,r)=>{let s=t((r+.5)/e);return e===1?Math.max(.5,Math.round(s-.5)+.5):Math.max(1,Math.round(s*2*2)/2*e/2)}),IM={barbed(n,e,t){let{M:i,S:r,P:s,d:a,sd:o,deck:l}=n,c=s.width,u=Math.min(t>34?12:9,Math.round(t*.36)),h=t-u,d=[[],[8],[13,4],[15,9,3]][s.barbs].map(_=>h>22?Math.round(_*h/20):_).filter(_=>_<h-1),f=[c,c,c-1,c-1,2,2,1,1,0],p=c+3,x=2*p+1,m=Array.from({length:t*a},(_,M)=>{if(M/a>=h){let w=M-h*a;return a===1?u===9?Math.max(0,Math.min(c,f[w]))+.5:Math.max(.5,Math.round(c*(1-(w/u)**1.35))+.5):Math.max(1,Math.round((c+.5)*a*(1-(w/(u*a-1))**1.35)))}for(let w of d){let v=(w+1)*a-1-M;if(v>=0&&v<3*a)return(c+3+.5)*a-v}return(c+.5)*a});i.card("blade edges","z",[0,e,0],x,t,ks(n,m,()=>(c+.5)*a,h));let g=l.slice(0,Math.max(1,Math.min(n.count,Math.floor((h+1)/7))));return i.cube("blade core",[0,e,0],[5,h,2],s.runes==="none"?Ve(r,{groove:!0,joint:"d",dark:.6}):n.letters(Ve(r,{groove:!0,joint:"d",dark:1}),r,g,{x:1,y:2,gap:2}),{skip:["down"]}),i.cube("blade core tip",[0,e+h,0],[3,Math.min(4,u-3),1],Ve(r,{groove:!0,dark:.8}),{skip:["down"]}),{inside:(_,M)=>Math.abs(_)*a<(m[Math.floor(M*a)]??0),wide:p,tips:[[0,t-3],[-3.5,t*.7],[3,t*.58],[0,t*.45],[-4.5,t*.28],[4,t*.2]]}},knight(n,e,t){let{M:i,S:r,P:s,d:a,sd:o,deck:l}=n,c=s.width-.5,u=Math.min(t>34?9:6,Math.round(t*.3)),h=t-u,d=g=>g<h?c-g/h*.9:(c-.9)*(1-((g-h)/u)**1.6),f=Ns(t,a,d),p=Ai(c)*2+1;i.card("blade edges","z",[0,e,0],p,t,ks(n,f,()=>99,h));let x=Math.max(1,Math.min(n.count,Math.floor((h-1)/7),t>34?5:2)),m=s.runes==="none"?0:1+x*7;return i.cube("blade core",[0,e+m,0],[3,t-11-m,2],uc(r,{seed:o}),{skip:m?[]:["down"]}),m&&i.cube("blade shoe",[0,e,0],[5,m,2],n.letters(Ve(r,{groove:!0,dark:1}),r,l.slice(0,x),{x:1,y:2,gap:2}),{skip:["down"]}),{inside:(g,_)=>Math.abs(g)*a<(f[Math.floor(_*a)]??0),wide:Ai(c)+1,tips:[[0,t-2],[-c,t*.66],[c,t*.45],[0,t*.3]]}},great(n,e,t){let{M:i,S:r,P:s,d:a,sd:o,deck:l}=n,c=s.width-.3,u=Math.min(t>40?15:10,Math.round(t*.38)),h=t-u,d=Math.min(7,h-1),f=_=>_<6?2.6:_<h?c-(_-6)/h*.7:(c-.7)*(1-((_-h)/u)**1.7),p=_=>_>=d-1.5&&_<d+1.5?c+3-Math.abs(_-d-.8)*1.4:f(_),x=Ns(t,a,p),m=Ns(t,a,f),g=Ai(c+3)*2+1;return i.card("blade edges","z",[0,e,0],g,t,ks(n,x,_=>m[_],h)),i.cube("blade root",[0,e,0],[5,Math.min(9,h+2),2],s.runes==="none"?Ve(r,{groove:!0,dark:.8}):n.letters(Ve(r,{groove:!0,dark:1}),r,[l[0]],{x:1,y:2}),{skip:["down"]}),i.cube("blade ridge",[0,e+Math.min(9,h+2),0],[3,t-9-Math.min(9,h+2),1],uc(r,{seed:o,dark:.3}),{skip:["down"]}),{inside:(_,M)=>Math.abs(_)*a<(x[Math.floor(M*a)]??0),wide:Ai(c)+2,tips:[[0,t-3],[-c,t*.6],[c,t*.4],[-c-2,d]]}},broad(n,e,t){let{M:i,S:r,P:s,d:a,sd:o,deck:l}=n,c=s.width+.3,u=t-5,h=g=>g<u?c-g/u*.6:(c-.6)*Math.sqrt(Math.max(.02,1-((g-u)/5)**2)),d=Ns(t,a,h),f=Ai(c)*2+1,p=t-7,x=Math.max(1,Math.min(n.count,Math.floor((p-1)/7)));i.card("blade edges","z",[0,e,0],f,t,ks(n,d,()=>99,u));let m=uc(r,{seed:o,channel:3,dark:-.2});return i.cube("blade core",[0,e,0],[5,p,2],s.runes==="none"?m:n.letters(m,r,l.slice(0,x),{x:1,y:p-x*7+1,gap:2}),{skip:["down"]}),{inside:(g,_)=>Math.abs(g)*a<(d[Math.floor(_*a)]??0),wide:Ai(c),tips:[[0,t-2],[-c,t*.7],[c,t*.5],[-c,t*.25]]}},leaf(n,e,t){let{M:i,S:r,P:s,d:a,sd:o,deck:l}=n,c=s.width+.4,u=Math.min(t>36?13:9,Math.round(t*.38)),h=t-u,d=m=>{let g=m/h;return m<h?c*(1-.24*Math.sin(Math.min(1,g/.72)*Math.PI)+.06*g):c*1.06*(1-((m-h)/u)**1.5)},f=Ns(t,a,d),p=Ai(c*1.06)*2+1;i.card("blade edges","z",[0,e,0],p,t,ks(n,f,()=>99,h));let x=s.runes==="none"?0:Math.min(9,h);return x&&i.cube("blade root",[0,e,0],[5,x,2],n.letters(Ve(r,{groove:!0,dark:.9}),r,[l[0]],{x:1,y:2}),{skip:["down"]}),i.cube("blade spine",[0,e+x,0],[1,t-5-x,1],(m,g,_)=>W(r,m==="south"||m==="west"?5.4:m==="up"?6:2+(Se(g,_>>2,o)>.8?1:0)),{rot:["y",45,[0,e,0]],skip:["down"]}),{inside:(m,g)=>Math.abs(m)*a<(f[Math.floor(g*a)]??0),wide:Ai(c),tips:[[0,t-2],[-c,t*.62],[c,t*.5],[0,t*.4]]}},needle(n,e,t){let{M:i,S:r,P:s,d:a,sd:o,deck:l}=n,c=Math.min(12,Math.round(t*.4)),u=.5+(s.width-3)*.4,h=p=>p<c?u+1:p<t-5?u+.4-(p-c)/t*.7:(u-.1)*(1-((p-t+5)/5)**1.4),d=Ns(t,a,h),f=Ai(u+1)*2+1;return i.card("blade edges","z",[0,e,0],f,t,ks(n,d,()=>99,t-5)),i.cube("blade root",[0,e,0],[3,c-1,2],uc(r,{seed:o}),{skip:["down"]}),i.cube("blade line",[0,e+c-1,0],[1,t-c-4,1],(p,x,m)=>W(r,p==="west"||p==="up"?6:p==="south"||p==="north"?4.6-(Se(x,m>>2,o)>.8?1.4:0):2),{rot:["y",45,[0,e,0]],skip:["down"]}),{inside:(p,x)=>Math.abs(p)*a<(d[Math.floor(x*a)]??0)+a,wide:Ai(u)+2,tips:[[0,t-1],[0,t*.7],[0,t*.5],[0,t*.3]]}},curved(n,e,t){let{M:i,S:r,P:s,d:a,sd:o}=n,l=s.width*.5+2,c=s.bend*Math.max(1,t/32),u=M=>-c*(M/t)**1.8,h=M=>l*(1-.18*M/t),d=Math.ceil(l/2+c)+1,f=d*2,p=t*a,x=Array.from({length:p},(M,S)=>{let w=(S+.5)/a,v=Math.round((u(w)-l/2)*a),b=v+Math.round(h(w)*a),y=w>t-4.5?Math.round(((w-t+4.5)/4.5)**1.3*h(w)*a):0;return[v,Math.max(v+1,b-y)]}),m=(M,S)=>{let w=x[S];if(!w||M<w[0]||M>=w[1])return null;let v=M-w[0],b=w[1]-1-M,y=S/a,C=w[1]-w[0],A=y>t-4.5,I=a*(1.15+.5*Math.sin(y*1.25+o)+.3*Math.sin(y*2.9));if(S===p-1||x[S+1]&&M>=x[S+1][1])return W(r,6);if(b===0)return W(r,6);if(b<I||A)return W(r,A?5:5.2-b/a*.3);if(b<I+1)return W(r,a>1?4:3.2);if(v===0)return W(r,4.4);let U=Math.round(C*.42);return v===U?W(r,4.2):W(r,v<U?.8+(Se(M,S>>2,o)>.8?.8:0):2)};i.card("blade","z",[0,e,0],f,t,(M,S,w,v)=>m(M-w/2,v-1-S),{group:"blade"});let g=Math.max(3,Math.round(t/6)),_=Math.floor((t-5)/g);for(let M=0;M<g;M++){let S=M*_;i.cube("blade back "+(M+1),[Math.round((u(S+_/2)-l/2+1)*2)/2,e+S,0],[1,_,1],(w,v,b,y,C)=>W(r,w==="up"?5:w==="west"?3.6:w==="east"?1.4:a>1&&(w==="south"?v===0:v===y-1)?3:1.4),{group:"blade",skip:M?[]:["down"]})}return{inside:(M,S)=>!!m(Math.floor(M*a),Math.floor(S*a)),wide:d,z:1.45,turn:!0,tips:[[-c,t-2],[u(t*.7),t*.7],[u(t*.5)+1,t*.5],[0,t*.25]]}},sabre(n,e,t){let{M:i,S:r,P:s,d:a,sd:o,deck:l}=n,c=s.width*.5+2,u=t*(.16+s.bend*.03),h=v=>-u*(v/t)**2.1,d=v=>{let b=v/t;return b<.45?c:b<.74?c+2.2*CM((b-.45)/.29):(c+2.2)*(1-((b-.74)/.26)**1.8)},f=t*a,p=Math.ceil(u+c/2)+1,x=p*2,m=Array.from({length:f},(v,b)=>{let y=(b+.5)/a,C=Math.round((h(y)-c/2)*a);return[C,C+Math.max(1,Math.round(d(y)*a))]}),g=(v,b)=>{let y=m[b];if(!y||v<y[0]||v>=y[1])return null;let C=v-y[0],A=y[1]-y[0],I=A-1-C,U=m[b+1],D=b===f-1||U&&v>=U[1];if(I===0||D)return W(r,6);if(I<a)return W(r,5.2);if(C===0)return W(r,2.2);let B=Math.round(A*.34);return b>10*a&&b<f*.8&&C===B?W(r,1.3):a>1&&C===B+1&&b>10*a&&b<f*.8?W(r,4.6):W(r,3.4+(((b*.6+C)/a%8+8)%8<1.6?.9:0)-(Se(C,b>>2,o)>.87?.7:0))};i.card("blade","z",[0,e,0],x,t,(v,b,y,C)=>g(v-y/2,C-1-b),{group:"blade"});let _=c>=4.5?5:3,M=Math.min(10,Math.round(t*.3));i.cube("blade root",[Math.round((h(M/2)-c/2+_/2)*2)/2,e,0],[_,M,2],s.runes==="none"||_<5?Ve(r,{groove:!0,dark:.7}):n.letters(Ve(r,{groove:!0,dark:.9}),r,[l[0]],{x:1,y:2}),{skip:["down"]});let S=Math.max(3,Math.round(t/7)),w=Math.floor((t*.9-M)/S);if(w>0)for(let v=0;v<S;v++){let b=M+v*w,y=Math.atan2(h(b)-h(b+w),w)/PM>13,C=h(b)-c/2+1;i.cube("blade back "+(v+1),[y?C:Math.round((h(b+w/2)-c/2+1)*2)/2,e+b,v%2?.04:-.04],[1,w+(y?1:0),1],(A,I,U,D,B)=>W(r,A==="up"?5:A==="west"?3.8:A==="east"?1.4:2.4),{group:"blade",...y?{rot:["z",22.5,[C,e+b,0]]}:{}})}return{inside:(v,b)=>!!g(Math.floor(v*a),Math.floor(b*a)),wide:p,z:1.55,turn:!0,tips:[[h(t)-c/2+.5,t-2],[h(t*.7)+1,t*.7],[h(t*.5)+1,t*.5],[c/2-1,t*.25]]}}},jp={hook:["...##..","..####.","...####","....###",".....##","..#####","######.",".####..","..##..."],fang:[".....#.","....##.","...###.","..####.","..####.","#######","######.",".####..","..#...."],leaf:["...#...","..###..",".#####.",".######","#######","######.","#####..",".###...","......."],none:null},LM={hook:["..##.",".##..","..##.","...##","#####",".###."],fang:["...#.","..##.",".###.","####.","###..",".#..."],leaf:["..#..",".###.","#####","#####","####.",".##.."],none:null},Kp=n=>(e,t,i,r,s)=>{let a=(t+.5)/r,o=(i-1-e+.5)/s,l=.8+3.6*(1-(2*a-.9)**2*.82),c=o-(i/s-1-l);return c<0||c>1.05+.3/s?null:W(n,c<.55?2.4:5)},DM={...hc,winged(n,e){let{M:t,P:i,gold:r,stone:s,slim:a}=n,o=i.guard,l=jp[i.wing];t.cube("guard block",[0,e,0],[7-a*2,5-a,5-a],N(r),{}),_r(n,e+2.5-a/2,5-a,3-a,.9);for(let c of[1,-1]){let u=[c*(3-a),e+2.5-a/2,0],h=c>0?"right":"left",d=["z",c*i.rise,u];if(a){t.cube(h+" arm",[c*(2+o/2),e+1,0],[o,2,2],N(r),{rot:d,flipX:c<0,skip:[c>0?"west":"east"]}),l?t.card(h+" wing","z",[c*(2+o+1),e-.5,.25],5,6,Oa(r,LM[i.wing]),{rot:d,flipX:c<0}):t.cube(h+" end",[c*(2+o),e+.5,0],[2,3,3],N(r),{rot:d,flipX:c<0});continue}t.cube(h+" arm",[c*(3+o/2),e+1,0],[o,3,3],N(r),{rot:d,flipX:c<0,skip:[c>0?"west":"east"]}),l?t.card(h+" wing","z",[c*(3+o+1),e-1,.25],7,9,Oa(r,l),{rot:d,flipX:c<0}):t.cube(h+" end",[c*(3+o),e+.5,0],[3,4,4],N(r),{rot:d,flipX:c<0})}return e+4-a},cross(n,e){let{M:t,P:i,gold:r,stone:s,slim:a}=n,o=i.guard;t.cube("guard block",[0,e,0],[6-a,4-a,5-a],N(r),{}),_r(n,e+2-a/2,5-a,2,.9);for(let l of[1,-1]){let c=[l*2,e+2-a/2,0],u=l>0?"right":"left",h=["z",l*i.rise,c];t.cube(u+" arm",[l*(2+o/2),e+1-a/2,0],[o,2,3-a],N(r,{glint:!1}),{rot:h,flipX:l<0,skip:[l>0?"west":"east"]}),t.cube(u+" end",[l*(2+o),e,0],[2,4-a,4-a],N(r),{rot:h,flipX:l<0})}return e+3-a},vee(n,e){let{M:t,P:i,gold:r,stone:s}=n,a=i.guard+2,o=n.slim;t.cube("guard block",[0,e,0],[6-o,5-o,5-o],N(r),{}),_r(n,e+2.5-o/2,5-o,3-o,.9);for(let l of[1,-1]){let c=[l*2,e+2,0],u=l>0?"right":"left",h=["z",l*Math.max(22.5,i.rise),c];t.cube(u+" arm",[l*(2+a/2),e+1,0],[a,2,2],N(r,{glint:!1}),{rot:h,flipX:l<0,skip:[l>0?"west":"east"]}),t.card(u+" ring","z",[l*(2+a+2),e-1,.25],6,6,Oa(r,[".####.","######","##..##","##..##","######",".####."]),{rot:h,flipX:l<0}),t.cube(u+" ring heart",[l*(2+a+2),e+1,0],[2,2,2],s(.35),{rot:h,flipX:l<0,skip:["up","down","east","west"]})}return e+4},lobed(n,e){let{M:t,P:i,gold:r,stone:s}=n,a=i.guard*2+1|1,o=n.slim;t.cube("guard",[0,e,0],[a,3,5-o],(l,c,u,h,d,f)=>{let p=N(r)(l,c,u,h,d,f),x=c/f|0;return(l==="south"||l==="north")&&x>1&&x<a-2&&(u/f|0)===1&&(x+1)%3===0?W(r,f>1&&c%2&&u%2?2.4:.8):p},{});for(let l of[1,-1])t.cube(l>0?"right end":"left end",[l*(a/2),e-.5,0],[3-o,3-o,4-o],N(r),{rot:["z",45,[l*(a/2),e+1,0]]});return t.cube("band",[0,e+3,0],[7,1,4-o],N(r,{glint:!1}),{skip:["down"]}),_r(n,e+1.5,5-o,2,1),e+3},disc(n,e){let{M:t,gold:i,stone:r}=n;return n.slim?(t.cube("disc",[0,e,0],[7,1,7],N(i),{}),t.cube("disc turned",[0,e+.2,0],[6,1,6],N(i,{glint:!1}),{rot:["y",45,[0,e,0]]}),t.cube("collar",[0,e+1,0],[4,2,2],N(i),{skip:["down"]}),n.gemmed&&_r(n,e+2,2,2,1.1),e+2):(t.cube("seat",[0,e,0],[5,1,5],N(i,{glint:!1}),{}),t.cube("disc",[0,e+1,0],[9,2,9],N(i),{}),t.cube("disc turned",[0,e+1.5,0],[8,1,8],N(i,{glint:!1}),{rot:["y",45,[0,e,0]]}),t.cube("collar",[0,e+3,0],[5,3,3],(s,a,o,l,c,u)=>{let h=N(i)(s,a,o,l,c,u);return(s==="south"||s==="north")&&(a+o)%(2*u)<u?W(i,h[1]-1):h},{skip:["down"]}),_r(n,e+4.5,3,2,1.1),e+4)},swept(n,e){let{M:t,P:i,gold:r,stone:s}=n,a=i.guard-1,o=n.slim;t.cube("guard heart",[0,e-1,0],[6-o,7-o,5-o],N(r),{}),t.cube("heart point",[0,e+3.5,0],[4-o,4-o,4-o],N(r,{glint:!1}),{rot:["z",45,[0,e+5,0]]}),_r(n,e+2.5-o/2,5-o,3-o,1);for(let l of[1,-1]){let c=[l*2,e+2,0],u=l>0?"right":"left",h=["z",-22.5,c];t.cube(u+" arm",[l*(2+a/2),e+1,0],[a,2,2],N(r,{glint:!1}),{rot:h,flipX:l<0,skip:[l>0?"west":"east"]}),t.cube(u+" knob",[l*(2+a),e+.5,0],[3,3,3],N(r),{rot:h,flipX:l<0})}return e+4},cup(n,e){let{M:t,P:i,gold:r,stone:s}=n,a=i.grip2,o=i.guard*2+1;if(n.slim){t.cube("bowl",[0,e,0],[7,1,7],N(r),{}),t.cube("bowl turned",[0,e+.3,0],[6,1,6],N(r,{glint:!1}),{rot:["y",45,[0,e,0]]}),t.cube("bowl top",[0,e+1,0],[5,1,5],N(r),{skip:["down"]}),t.cube("bars",[0,e+2,0],[o,1,1],N(r,{glint:!1}),{});for(let c of[1,-1])t.cube(c>0?"right knob":"left knob",[c*o/2,e+1.5,0],[2,2,2],N(r),{rot:["z",45,[c*o/2,e+2.5,0]]});return t.cube("stone",[0,e+1.6,0],[2,2,2],s(1),{rot:["y",45,[0,e,0]],skip:["down"]}),t.card("hand bow","z",[3.5,2,0],5,a+2,Kp(r),{}),e+3}t.cube("bowl",[0,e,0],[9,2,9],N(r),{}),t.cube("bowl turned",[0,e+.5,0],[8,1,8],N(r,{glint:!1}),{rot:["y",45,[0,e,0]]}),t.cube("bowl top",[0,e+2,0],[7,2,7],N(r),{skip:["down"]}),t.cube("bars",[0,e+4,0],[o,1,1],N(r,{glint:!1}),{});for(let c of[1,-1])t.cube(c>0?"right knob":"left knob",[c*o/2,e+3.5,0],[2,2,2],N(r),{rot:["z",45,[c*o/2,e+4.5,0]]});t.cube("stone",[0,e+4,0],[3,2,3],s(1),{rot:["y",45,[0,e,0]],skip:["down"]});let l=a+1;return t.card("hand bow","z",[4.5,3,0],5,l,Kp(r),{}),e+5},block(n,e){let{M:t,P:i,gold:r,stone:s,timber:a,sd:o}=n,l=(i.guard-1)*2+1,c=On(a,{seed:o});t.cube("guard",[0,e,0],[l,4,6],(u,h,d,f,p,x)=>u==="up"||u==="down"?W(a,u==="up"?4.4:1):W(a,3.5+zt(d,x)*1.4-zt(p-1-d,x)*1.5+(Se(h>>2,d,o)>.6?.7:0)-(Se(h>>3,d,o+1)>.75?.9:0)+(u==="west"?.4:u==="east"?-.8:0)),{});for(let u of[1,-1])t.cube(u>0?"right end":"left end",[u*l/2,e+.5,0],[3,3,5],N(r,{glint:!1}),{rot:["z",45,[u*l/2,e+2,0]]});return t.cube("plate",[0,e+4,0],[l-2,1,5],N(r),{skip:["down"]}),_r(n,e+2,6,3,1),e+4}},dc=(n,e,t,i)=>{let r=4-n.slim;Hr(n,e,0,t,i,r),n.M.cube("ring",[0,t+i-1,0],[r+1+(e==="fur"?2:0),1,r+1+(e==="fur"?2:0)],N(n.gold,{glint:!1}),{})},kM={leather(n,e,t){dc(n,"leather",e,t)},cloth(n,e,t){dc(n,"cloth",e,t)},cord(n,e,t){dc(n,"cord",e,t)},fur(n,e,t){dc(n,"fur",e,t)},double(n,e,t){let{M:i,gold:r,slim:s}=n,a=Math.floor(t/2);Hr(n,"leather",0,e,a+1,4-s,{name:"grip low",ends:!1}),Hr(n,"leather",0,e+a+1,t-a-1,4-s,{name:"grip high"}),i.cube("waist",[0,e+a,0],[5-s,2,5-s],N(r),{})},...Object.fromEntries(["crossed","studded","rope","scales","wire","ribbed","bamboo","vine","chain"].map(n=>[n,(e,t,i)=>{let r=4-e.slim;Hr(e,n,0,t,i,r),["ribbed","scales","wire","rope"].includes(n)||e.M.cube("ring",[0,t+i-1,0],[r+1,1,r+1],N(e.gold,{glint:!1}),{})}]))},Qp={diamond({M:n,gold:e,stone:t,slim:i}){n.cube("pommel",[0,i/2,0],[4-i,4-i,5-i],N(e),{rot:["z",45,[0,2,0]]}),n.cube("pommel stone",[0,1,0],[2,2,6],t(.5),{rot:["z",45,[0,2,0]],skip:fc})},wheel({M:n,gold:e,stone:t,slim:i}){if(i){n.cube("pommel",[0,-1,0],[5,3,2],N(e),{}),n.cube("pommel tall",[0,-2,0],[3,5,1],N(e,{glint:!1}),{}),n.cube("pommel neck",[0,2,0],[2,1,2],N(e,{glint:!1}),{}),n.cube("pommel stone",[0,-.5,0],[2,2,3],t(.5),{rot:["z",45,[0,.5,0]],skip:fc});return}n.cube("pommel",[0,-1,0],[6,4,3],N(e),{}),n.cube("pommel tall",[0,-2,0],[4,6,2],N(e,{glint:!1}),{}),n.cube("pommel stone",[0,0,0],[2,2,4],t(.5),{rot:["z",45,[0,1,0]],skip:fc})},ball({M:n,gold:e,slim:t}){if(t){n.cube("pommel",[0,0,0],[3,3,3],N(e,{glint:!1}),{}),n.cube("pommel belt",[0,.5,0],[4,2,4],N(e),{});return}n.cube("pommel",[0,-1,0],[4,4,4],N(e,{glint:!1}),{}),n.cube("pommel belt",[0,0,0],[6,3,6],N(e),{})},lobes({M:n,gold:e,slim:t}){if(t){n.cube("pommel bar",[0,2,0],[7,1,4],N(e),{}),n.cube("pommel middle",[0,0,0],[3,2,3],N(e),{});for(let i of[1,-1])n.cube(i>0?"right lobe":"left lobe",[i*2.5,.5,0],[2,2,2],N(e,{glint:!1}),{rot:["z",45,[i*2.5,1.5,0]]});return}n.cube("pommel bar",[0,2,0],[9,2,5],N(e),{}),n.cube("pommel middle",[0,-1,0],[4,3,4],N(e),{});for(let i of[1,-1])n.cube(i>0?"right lobe":"left lobe",[i*3,0,0],[3,3,3],N(e,{glint:!1}),{rot:["z",45,[i*3,1.5,0]]})},cap({M:n,gold:e,slim:t}){n.cube("pommel",[0,1,0],[5-t,3-t,4],N(e),{}),n.cube("pommel foot",[0,t*.5,0],[3-t,1,2],N(e,{glint:!1}),{skip:["up"]})},hook({M:n,gold:e,stone:t}){n.cube("pommel",[0,1,0],[5,3,5],N(e),{rot:["z",-22.5,[0,3,0]]}),n.cube("pommel beak",[-3.5,0,0],[4,3,3],N(e,{glint:!1}),{rot:["z",-45,[-2,2,0]]})},ring({M:n,gold:e}){n.cube("pommel",[0,2,0],[5,2,5],N(e),{}),n.card("pommel ring","z",[0,-3,0],7,6,Oa(e,[".#####.","##...##","#.....#","#.....#","##...##",".#####."])),n.cube("pommel ring foot",[0,-3,0],[3,1,1],N(e,{glint:!1}),{})},spike({M:n,gold:e}){n.cube("pommel",[0,1,0],[5,3,5],N(e),{}),n.cube("pommel spike",[0,-2,0],[2,3,2],N(e,{soft:.4}),{rot:["y",45,[0,0,0]],skip:["up"]}),n.cube("pommel tip",[0,-4,0],[1,2,1],N(e,{glint:!1}),{skip:["up"]})},claw({M:n,gold:e,stone:t}){n.cube("pommel",[0,2,0],[5,2,5],N(e),{}),n.cube("pommel stone",[0,-2,0],[3,4,3],t(1),{rot:["y",45,[0,0,0]],skip:["up"]});for(let[i,r,s]of[["right",1,0],["left",-1,0],["front",0,1],["back",0,-1]])n.cube("pommel claw "+i,[r*2.5,-2,s*2.5],[1,4,1],N(e,{glint:!1}),{rot:[r?"z":"x",r?-r*22.5:s*22.5,[r*2.5,2,s*2.5]]})},globe({M:n,timber:e,gold:t,sd:i,slim:r}){let s=(a,o,l,c,u,h)=>W(e,(a==="up"?4.6:a==="down"?1:3.4+zt(l,h)*1.3-zt(u-1-l,h)*1.3+(o<c/3?.7:o>c*.7?-.9:0))+(Se(o>>2,l,i)>.8?.7:0));n.cube("pommel",[0,-2,0],[4-r,5,4-r],s,{}),n.cube("pommel belt",[0,-1,0],[6-r,3,6-r],s,{}),n.cube("pommel ring",[0,3,0],[5-r,1,5-r],N(t,{glint:!1}),{})}},em=[...Object.keys(IM),...Object.keys(Hp)],tm=[...Object.keys(DM).filter(n=>!hc[n]),...Object.keys(hc)],nm=Object.keys(kM),im=[...Object.keys(Qp),...Object.keys(Da)],rm=Object.keys(jp);var NM=n=>bu(n.map(e=>[...e].map(t=>t==="#"?1:0))).map(e=>e.map(t=>t?"#":".").join("")),pc=(n,e)=>{let t=n.split("|");return{1:t,2:e?e.split("|"):NM(t)}},UM=[".#.|#.#|.#.|#.#|.#.","#..|##.|###|##.|#..","###|..#|###|#..|###",".#.|.#.|###|#.#|#.#","#.#|.#.|#.#|.#.|#.#","###|#.#|#.#|#.#|###","#.#|###|.#.|###|#.#","..#|.##|###|.##|..#","#.#|#.#|.#.|.#.|###","##.|.#.|.##|.#.|##."],OM=[".#.|#.#|.#.","#..|##.|###","###|..#|##.",".#.|#.#|#.#","#.#|.#.|#.#","###|#.#|###","#.#|###|.#.","..#|.##|###","#.#|.#.|###","##.|.##|##."],FM=[[".#.|###|#.#|###|.#.","..##..|#....#|..##..|.####.|##..##|##..##|.####.|..##..|#....#|..##.."],[".##|##.|#..|##.|.##","..###.|.###..|###...|##....|##....|##....|##....|###...|.###..|..###."],[".#.|###|.#.|#.#|...","..##..|..##..|..##..|######|######|.####.|.####.|##..##|#....#|......"],["...|.#.|###|###|...","......|..##..|.####.|.#####|######|######|......|.#.#..|..#.#.|......"],[".#.|.#.|###|###|.#.","..##..|..##..|.####.|.####.|######|##.###|##.###|###.##|.####.|..##.."],["#..|.#.|..#|.#.|#..","##....|####..|..####|....##|....##|..####|####..|##....|##....|####.."],["#..|#.#|###|###|.#.","..#...|..##..|.###..|.####.|####.#|######|##.###|##..##|.#..#.|..##.."],["..#|.##|###|##.|#..","....##|...###|..####|.###.#|.##.##|##.###|#.####|.####.|.##...|#....."],["...|###|#.#|###|...","......|..##..|.####.|##..##|#.##.#|#.##.#|##..##|.####.|..##..|......"],["...|.#.|.#.|###|###","......|...#..|..##..|..###.|.####.|.##.##|##..##|#....#|######|######"]],BM=[["###|#.#|###",".####.|##..##|#.##.#|#.##.#|##..##|.####."],[".##|#..|.##",".####.|###...|##....|##....|###...|.####."],[".#.|###|#.#","..##..|######|.####.|.####.|##..##|#....#"],[".#.|###|...","..##..|.####.|######|######|......|.#..#."],[".#.|###|###","..##..|..##..|.####.|##.###|##.###|.####."],["#..|.#.|#..","##....|####..|..####|..####|####..|##...."],["#..|###|.#.","..#...|.##.#.|.#####|######|##.##.|.####."],["..#|##.|#..","....##|..####|.###.#|##.##.|#.###.|.##..."],[".#.|#.#|.#.","..##..|.####.|##..##|##..##|.####.|..##.."],["...|.#.|###","......|..#...|.###..|.####.|##.###|######"]],mc={letters:[Rs,_u],marks:[UM.map(n=>pc(n)),OM.map(n=>pc(n))],sky:[FM.map(n=>pc(...n)),BM.map(n=>pc(...n))]};var am=()=>se("stone","bone");var om={drill(n,e){let{M:t,S:i,gold:r,sd:s,P:a}=n,o=5,l=(d,f,p,x,m,g)=>d==="up"?W(i,4.4):d==="down"?W(i,.8):W(i,2.4+((p*1.6+f)%(4*g)<1.5*g?2.8:0)+(d==="south"||d==="west"?.4:-.8));t.cube("gearbox",[0,e-5,0],[9,7,8],N(r),{}),t.cube("gearbox side",[0,e-4,0],[12,5,5],N(r,{glint:!1}),{});for(let d of[1,-1])t.cube(d>0?"right crank":"left crank",[d*7,e-3,0],[2,3,3],Ve(i,{seed:s}),{});let c=e+2,u=a.point>10?5:4;for(let d=0;d<o;d++){let f=10-d*2;t.cube("drill "+(d+1),[0,c,0],[f,u,f],l,{rot:d%2?["y",45,[0,c,0]]:void 0,skip:["down"]}),c+=u}let h=(d,f)=>{let p=(f-e-2)/(o*u+2),x=6.6*(1-p)+.4;return p>=0&&p<=1&&Math.abs(d)<x+(((f*1+(d>0?0:2))%4+4)%4<1.6?1.5*(1-p):0)};return n.cut("drill thread",h,[-9,e+2,9,c+2],i,{edge:1,sharp:(d,f)=>Math.abs(d)>3}),n.gemmed&&n.jewel(n,e-1.5,8,3,1),{height:c+2,side:!1,hang:e-9}},anchor(n,e){let{M:t,S:i,gold:r,sd:s}=n,a=Ct(it([[0,e+5,2.2],[7,e+4,2.1],[12.6,e,1.8],[15.6,e-6,1.4]])),o=Ct(Je([[19.6,e-5.4],[15.8,e-13.4],[10.6,e-7.6],[14,e-7.4],[15.6,e-5]]));n.cut("anchor arms",Et(a,o),[-21,e-14,21,e+9],i,{kind:"forged",sharp:(c,u)=>u<e-6,edge:1.4});let l=Ve(i,{seed:s,band:12});t.cube("crown",[0,e-1,0],[6,8,5],N(r),{});for(let c of[1,-1]){let u=c>0?"right":"left";n.box(u+" arm",c*5.5,e+2.6,0,7,3,3,l,{rot:["z",0,[0,e,0]]}),t.cube(u+" arm bend",[c*11,e+1,0],[6,3,3],l,{rot:["z",-c*45,[c*10.6,e+2,0]]})}return t.cube("crown point",[0,e+7,0],[3,3,3],N(r,{glint:!1}),{rot:["y",45,[0,e,0]]}),n.gemmed&&n.jewel(n,e+3,5,3,1),e+10},talon(n,e){let{M:t,gold:i,sd:r}=n,s=am(),a=se("stone","flint"),o=(c,u,h)=>it([[0,e+u,h],[c*.5,e+u+1.6,h*.95],[c*.85,e+u-1.6,h*.7],[c,e+u-8,.3]]);n.cut("talons",Et(o(20,5.5,2.1),o(14.5,-.6,1.9)),[-2,e-10,21,e+10],a,{kind:"bone",sharp:(c,u)=>c>12,edge:1});for(let c of[1,-1])n.cut(c>0?"talon front":"talon back",o(17,2.5,1.9),[-2,e-7,18,e+8],a,{kind:"bone",tone:.3},{z:c*1.6,rot:["y",-c*22.5,[0,e,0]]});let l=yt(s,{seed:r});n.box("paw",1,e-3,0,8,10,7,l,{});for(let[c,u]of[[1,e+4.4],[2,e-1.6]])t.cube("knuckle joint "+c,[6,u,0],[4,4,5],l,{rot:["z",45,[6,u+2,0]]});return n.cut("spur",it([[0,e+2,1.7],[-5,e+3,1.4],[-9,e+.4,.3]]),[-10,e-1,1,e+6],a,{kind:"bone"}),t.cube("cuff",[0,e-5,0],[6,2,6],N(i,{glint:!1}),{}),n.gemmed&&n.jewel(n,e+1.5,7,3,1),e+8},star(n,e){let{M:t,S:i,gold:r,sd:s,P:a}=n,o=a.point+6,l=e+3,c=(p,x)=>{let m=Math.cos(p),g=Math.sin(p);return(_,M)=>{let S=_*m+(M-l)*g,w=-_*g+(M-l)*m;return S>0&&S<x&&Math.abs(w)<2.9*(1-S/x)+.25}},u=Math.PI/180,h=[22.5,157.5,67.5,112.5].map((p,x)=>c(p*u,x>1?o*.72:o)),d=[-22.5,202.5].map(p=>c(p*u,o*.8));n.cut("spikes",Et(...h,...d),[-o,l-8,o,Math.ceil(l+o*.75)],i,{sharp:(p,x)=>Math.hypot(p,x-l)>o*.5,edge:1});let f=Ve(i,{seed:s,band:9});for(let p of[1,-1])for(let x of[1,-1])n.box(`${p>0?"right":"left"} spike ${x>0?"high":"low"}`,p*(o*.28),l-1-(x>0,0),0,Math.round(o*.5),2,3,f,{rot:["z",p*x*22.5,[0,l,0]]});return t.cube("hub",[0,l-4,0],[7,8,6],N(r),{}),t.cube("hub turned",[0,l-3,0],[7,6,7],N(r,{glint:!1}),{rot:["y",45,[0,l,0]]}),n.gemmed&&n.jewel(n,l,7,3,1),Math.ceil(l+o*.75)},raven(n,e){let{M:t,S:i,gold:r,sd:s}=n,a=Et(Ot(0,e+3,7,6),Je([[-5,e+8],[-13,e+10.4],[-9.4,e+6.6],[-15,e+5.4],[-9.6,e+2.6],[-13.4,e-1],[-6,e-1]])),o=it([[3,e+4,4],[10,e+4,3.1],[16,e+.4,1.8],[19.4,e-6,.3]]);n.cut("feathers",a,[-16,e-4,8,e+11],i,{kind:"forged",sharp:u=>u<-8,edge:1}),n.cut("beak",yn(o,(u,h)=>u>7&&Math.abs(h-(e+2.2-Math.max(0,u-9)*.8))<.5),[3,e-8,21,e+9],r,{tone:.5},{z:.06});let l=Ve(i,{seed:s,band:7}),c=n.gemmed?n.light:r;return n.box("raven head",0,e-2,0,9,9,7,(u,h,d,f,p,x)=>{let m=(h+.5)/x,g=(d+.5)/x;if(u==="south"||u==="north"){let _=u==="south"?m:f/x-m,M=Math.hypot(_-6,g-3.4);if(M<1)return W(c,5.6,n.gemmed?1:0);if(M<2)return W(i,0)}return l(u,h,d,f,p,x)},{}),n.box("beak body",7.5,e+1,0,7,5,5,N(r),{rot:["z",-22.5,[5,e+3,0]]}),n.box("beak middle",13.4,e-.4,0,5,3,3,N(r,{glint:!1}),{rot:["z",-45,[13,e+1,0]]}),t.cube("neck ring",[0,e-4,0],[7,2,7],N(r,{glint:!1}),{}),{height:e+11,side:!0}}},lm={hand(n,e){let{M:t,gold:i,sd:r,P:s}=n,a=am(),o=yt(a,{seed:r}),l=s.width,c=s.length,u=[-l,-l*.36,l*.3,l*.92],h=[.86,1.06,1,.8],d=u.map((m,g)=>it([[m*.72,e+6,1.3],[m*1.04,e+6+(c-4)*.5*h[g],1.25],[m*.96,e+5+(c-1)*h[g],.9]])),f=u.map((m,g)=>Ot(m*1.02,e+6+(c-4)*.52*h[g],2.1,1.5)),p=Je([[-2,e-1],[-l*.9,e+4],[-l*.9,e+8],[l*.85,e+8],[l*.9,e+4],[2,e-1]],!0),x=it([[l*.6,e+2,1.5],[l+3,e+5,1.3],[l+5,e+10.6,.8]]);return n.cut("hand",Et(p,x,...d,...f),[-l-3,e-2,l+7,Math.ceil(e+7+c)],a,{kind:"bone",sharp:(m,g)=>g>e+c,edge:1}),t.cube("palm",[0,e+1,0],[Math.round(l*1.3),5,3],o,{}),u.forEach((m,g)=>t.cube("finger "+(g+1),[m*.88,e+6,0],[2,Math.round((c-4)*.48*h[g]),2],o,{rot:["z",0,[m,e,0]]})),t.cube("wrist",[0,e-3,0],[4,4,4],o,{}),t.cube("bracelet",[0,e-5,0],[6,2,6],N(i),{}),n.gemmed&&n.jewel(n,e+3.4,3,3,1),{height:Math.ceil(e+6+c),at:4}},shell(n,e){let{M:t,S:i,gold:r,P:s}=n,a=s.width+2,o=s.length,l=(h,d)=>Math.atan2(h,d-e+2),c=(h,d)=>o*(.96+.05*Math.abs(Math.cos(l(h,d)*6))),u=(h,d)=>d>e-1&&Math.hypot(h*(o/a)*.92,d-e+2)<c(h,d)&&Math.abs(h)<2+(d-e+1)*1.05;n.cut("shell",u,[-a-2,e-1,a+2,e+o+1],i,{vein:(h,d)=>{let f=Math.abs((l(h,d)*6/Math.PI+60)%1-.5);return d>e+3&&f<.13},sharp:(h,d)=>d>e+o*.6,edge:1.2});for(let h of[1,-1])t.cube(h>0?"right ear":"left ear",[h*3.4,e-1,0],[4,3,3],N(r),{rot:["z",h*22.5,[0,e,0]]});return t.cube("shell foot",[0,e-3,0],[5,5,5],N(r,{glint:!1}),{}),t.cube("shell back",[0,e+1,0],[5,Math.round(o*.5),2],Ve(i,{seed:n.sd}),{}),n.gemmed&&n.jewel(n,e+2,5,3,1),e+o+1}};var hm=["up","down","east","west"],um=n=>Gt("cord",se("leather",n.P.leather,{span:.8}),se("leather","tan",{span:.7}),{seed:n.sd,len:6}),Xr=(n,e,t=3,i=5,r=0)=>{let s=um(n);for(let a=0;a<t;a++)n.M.cube("lashing "+(a+1),[r,e+a*2,(a%4-1.5)*.05],[i,1,i],s,{rot:["z",a%2?22.5:-22.5,[r,e+a*2+.5,0]]})},Fa=(n,e,t=2)=>{let i=Yt(n.timber,{seed:n.sd});return n.M.cube("handle end",[0,e,0],[3,t,3],i,{skip:["down"]}),n.solid(-1.5,e,1.5,e+t),e+t},Us=()=>se("stone","bone"),Os=n=>{let e=n.gemmed?n.P.gem:"moonstone";return{R:se("gem",e,{L:.64,span:1.05}),G:Gr(e)}},zM=(n,e,t,i,r,s,a,{z:o=0}={})=>{let{M:l,sd:c}=n,{R:u,G:h}=Os(n),d=Math.max(1,r-s),f=["z",a,[t,i,o]],p=(g,_,M,S,w,v)=>{let b=(_+.5)/S,y=g==="up"?1:0;return W(u,g==="south"||g==="west"?4.9-b*1.6+(M<v?.7:0)+y:g==="up"?5.6:2.6-b*.9+((M+_)%(7*v)<v?1.6:0))},x=Math.ceil(s*1.5)+Math.ceil(s*1.5)%2,m=(g,_)=>{let M=Math.abs(g-t),S=_-i;return M<(S<d?s*.68:s*.72*(1-(S-d)/(s*1.7)))};return n.cut(e,m,[t-x/2,i,t+x/2,i+Math.ceil(d+s*1.7)],u,{kind:"crystal",tone:.3,vein:s>2?(g,_)=>Math.abs(g-t-.2)<.5&&_-i>1&&_-i<d&&Math.floor(_)%5<3:null,light:.5},{z:o,rot:f}),[p,f,d]},Ri=(n,e,t,i,r,s,a,o={})=>{let[l,c,u]=zM(n,e,t,i,r,s,a,o);s>1&&n.M.cube(e+" body",[t,i,o.z||0],[Math.max(1,s-1),u,s],l,{rot:c,skip:["down"]})},Ru={...om,classic(n,e){let{M:t,S:i,sd:r}=n,s=n.P.point-11,a=Et(it([[-1,e+.6,2.5],[6,e+.7,2.3],[12+s*.5,e-1.6,1.7],[17+s,e-5.6,.8],[19+s,e-7.8,.3]]),it([[1,e+.6,2.5],[-6,e+.7,2.3],[-12,e-1.2,1.8],[-16.5,e-4.2,1.6],[-18.2,e-5.8,1.5]]));n.cut("bow",a,[-21,e-10,21+Math.max(0,s),e+4],i,{kind:"forged",sharp:l=>l>15+s||l<-16.4,edge:2});let o=Qn(i,{seed:r});for(let l of[1,-1])n.box(l>0?"right arm":"left arm",l*5.5,e-1,0,7,3,3,o,{rot:["z",0,[0,e,0]]}),t.cube(l>0?"right fall":"left fall",[l*11.5,e-1,0],[6,2,2],o,{rot:["z",-l*22.5,[l*9,e,0]]});return t.cube("eye",[0,e-2.5,0],[5,6,5],o,{}),n.gemmed&&n.jewel(n,e+.5,5,2,.9),Fa(n,e+3.5)},mattock(n,e){let{M:t,S:i,gold:r,sd:s}=n,a=Ve(i,{seed:s,band:10}),o=(u,h,d,f,p,x)=>W(i,u==="up"?5:u==="east"?6:u==="down"?2:4.6);t.cube("eye",[0,e-4,0],[6,8,6],N(r),{}),n.box("adze arm",6,e-1.5,0,7,4,4,a,{skip:["west"]});let l=["z",-22.5,[8,e,0]];n.box("adze",13,e-1,0,9,2,7,a,{rot:l}),n.box("adze edge",18,e-.5,0,3,1,9,o,{rot:l});let c=Je([[-2,e+2.6],[-8,e+3.4],[-13,e+6.5],[-14.6,e+5],[-14.8,e-5],[-13,e-6.5],[-8,e-2.4],[-2,e-2]]);return n.cut("axe side",c,[-16,e-7,-1,e+7],i,{sharp:u=>u<-11.5,edge:1.6}),n.box("axe cheek",-6.5,e-2,0,7,4,3,a,{}),n.gemmed&&n.jewel(n,e,6,3,.9),t.cube("rim",[0,e+4,0],[4,1,4],N(r,{glint:!1}),{skip:["down"]}),e+5},ice(n,e){let{M:t,S:i,gold:r,sd:s}=n,a=it([[-1,e+1,1.9],[6,e+1.8,1.8],[12,e-.4,1.5],[17,e-6,1],[19.4,e-11,.3]]),o=u=>e+.4-Math.max(0,u-6)**1.75*.135,l=(u,h)=>u>5&&u<18&&h<o(u)+.2&&u*1.1%2<1;n.cut("beak",yn(a,l),[-3,e-12,21,e+4],i,{sharp:u=>u>14,edge:1.2}),t.cube("beak core",[5,e,0],[8,2,2],Ve(i,{seed:s}),{rot:["z",0,[0,e,0]]}),t.cube("beak bend",[11.5,e,0],[5,2,1],Ve(i,{seed:s}),{rot:["z",-22.5,[9,e+1,0]]}),t.cube("head",[0,e-2,0],[4,6,4],N(r),{});let c=["z",22.5,[-3,e+1,0]];return n.box("scoop neck",-5,e,0,6,2,2,Ve(i,{seed:s}),{rot:c}),n.box("scoop",-10,e+.5,0,5,1,6,Ve(i,{seed:s}),{rot:c}),n.box("scoop edge",-13,e+.5,0,1,1,7,u=>W(i,u==="down"?3:6),{rot:c}),n.gemmed&&n.jewel(n,e+1,4,2,.9),t.cube("cap",[0,e+4,0],[3,1,3],N(r,{glint:!1}),{skip:["down"]}),e+5},flint(n,e){let{M:t,rock:i,sd:r}=n,s=Je([[-16.5,e-4.5],[-13,e-.5],[-8.5,e+2.6],[-3.5,e+4.4],[2,e+3.7],[6,e+4],[11,e+1.4],[15,e-2],[18,e-6.6],[13.6,e-4.4],[9,e-1.9],[4,e-2.9],[-1,e-2.5],[-6,e-3],[-11,e-2.4]]);n.cut("stone",s,[-18,e-8,19,e+5],i,{kind:"stone",sharp:o=>Math.abs(o)>12,edge:1.2});let a=ti(i,{seed:r});return n.box("stone core",5.5,e-1.5,0,7,4,4,a,{rot:["z",-22.5,[3,e,0]]}),n.box("stone core left",-6,e-1.5,0,7,4,3,a,{rot:["z",22.5,[-4,e,0]]}),t.cube("stone middle",[0,e-2,0],[6,6,5],a,{}),Xr(n,e-3,4,6),n.gemmed&&n.jewel(n,e+1,5,2,.9),e+6},hammer(n,e){let{M:t,S:i,gold:r,sd:s}=n,a=Ve(i,{seed:s,band:8});t.cube("eye",[0,e-3,0],[5,6,5],a,{}),n.box("neck",-4.5,e-1.5,0,4,4,4,a,{}),n.box("hammer",-8,e-3,0,5,7,7,a,{}),n.box("hammer face",-11,e-2,0,1,5,5,N(i,{glint:!1}),{});let o=Je([[2,e-1.6],[2,e+3],[8,e+2.8],[13,e+.6],[17,e-3.4],[16.2,e-4.4],[11,e-1.6],[7,e-.8]]);return n.cut("chisel",o,[1,e-5,18,e+4],i,{sharp:l=>l>13.5,edge:1.6}),n.box("chisel core",6.5,e-.5,0,8,3,4,a,{skip:["west"]}),n.box("chisel bend",12,e,0,6,2,5,a,{rot:["z",-22.5,[10,e+1,0]]}),t.cube("band",[0,e-5,.12],[5,2,5],N(r,{glint:!1}),{}),n.gemmed&&n.jewel(n,e+.5,5,2,.9),Fa(n,e+3,1)},crystal(n,e){let{M:t,rock:i,sd:r,P:s}=n,a=ti(i,{seed:r}),o=s.point;n.box("rock",0,e-3,0,8,8,7,a,{rot:["z",22.5,[0,e+1,0]]}),t.cube("rock turned",[0,e-2,0],[8,6,8],a,{rot:["y",45,[0,e,0]]}),Ri(n,"right crystal",3,e+1,o+5,4,-45);for(let l of[1,-1]){n.box((l>0?"right":"left")+" long body",l*(3+(o+1)/2),e-1,0,o+1,3,3,(h,d,f,p,x,m)=>{let{R:g}=Os(n);return W(g,(h==="up"||h==="south"?4.6:2.6)+((d+f)%(6*m)<m?1.2:0)-(f===x-1?.8:0)+(f===0?.8:0))},{rot:["x",45,[0,e+.5,0]]});let c=Je([[l*3,e+3],[l*(o+1),e+2.6],[l*(o+8),e-1.6],[l*(o+2),e-1.4],[l*3,e-2]]),u=l>0?[2,e-4,o+9,e+4]:[-o-9,e-4,-2,e+4];n.cut((l>0?"right":"left")+" long crystal",c,u,Os(n).R,{kind:"crystal",vein:(h,d)=>Math.abs(d-e-.6)<.5&&Math.abs(h)<o&&Math.floor(Math.abs(h))%5<3,light:.5}),Ri(n,(l>0?"right":"left")+" small crystal",l*3,e+3,7+(l>0?2:0),2,-l*22.5)}return Ri(n,"top crystal",0,e+3,11,3,0),e+15},horn(n,e){let{M:t,sd:i}=n,r=Us(),s=yt(r,{seed:i}),a=se("stone","flint"),o=Ct(it([[2,e+3,2.5],[8,e+5,2.3],[14,e+3.4,1.9],[18.4,e-2,1.3],[18.6,e-8,.4]]));n.cut("horns",o,[-21,e-9,21,e+8],a,{kind:"bone",tone:-.4});for(let u of[1,-1])t.cube(u>0?"right horn root":"left horn root",[u*5,e+2,0],[6,4,4],yt(a,{seed:i}),{rot:["z",u*22.5,[u*2,e+3,0]]}),t.cube(u>0?"right horn":"left horn",[u*12,e+3,0],[6,3,3],yt(a,{seed:i+1}),{rot:["z",-u*22.5,[u*9,e+5,0]]});let l=n.gemmed?se("gem",n.P.gem):null,c=(u,h,d,f,p,x)=>{let m=Math.abs((h+.5)/x-f/x/2),g=d/x;return(u==="south"||u==="north")&&m>.8&&m<2.9&&g>2.4&&g<5&&(g<4||m>1.2)?l&&m>1.2&&m<2.4&&g>3&&g<4.6?W(n.light,5,1):W(r,0):(u==="south"||u==="north")&&m<.6&&g>5.4&&g<7?W(r,.4):s(u,h,d,f,p,x)};return n.box("skull",0,e-2,0,7,8,6,c,{}),n.box("jaw",0,e-6,0,5,5,5,(u,h,d,f,p,x)=>(u==="south"||u==="north")&&d>=p-2*x&&(h/x|0)%2?W(r,1):s(u,h,d,f,p,x),{}),t.cube("skull top",[0,e+6,0],[5,1,4],s,{skip:["down"]}),e+8}},Cu={felling(n,e){let{M:t,S:i,sd:r}=n,s=Je([[-1,e+3.4],[5,e+3.2],[10.5,e+5.6],[12.4,e+4],[13.2,e-1],[12,e-7],[10.6,e-8],[7.4,e-3.6],[4,e-2.6],[-1,e-2.6]]);n.cut("bit",s,[-2,e-9,14,e+7],i,{kind:"forged",sharp:o=>o>10,edge:2});let a=Qn(i,{seed:r});return n.box("cheek",5,e-2,0,6,5,3,a,{skip:["west"]}),t.cube("eye",[0,e-2.5,0],[5,6,5],a,{}),n.box("poll",-4,e-2,0,3,5,5,a,{skip:["east"]}),n.gemmed&&n.jewel(n,e+.5,5,2,.9),Math.max(e+7,Fa(n,e+3.5))},hook(n,e){let{M:t,S:i,gold:r,sd:s}=n,a=Et(Je([[1,e+3],[7,e+3.4],[13,e+6],[15.4,e+7],[16.4,e+1],[16,e-7],[14.6,e-13.6],[11.6,e-12.6],[10.4,e-7],[8,e-3.6],[1,e-3]]));n.cut("blade",a,[0,e-14,17,e+8],i,{sharp:l=>l>13,edge:1.8});let o=Ve(i,{seed:s,band:11});return n.box("cheek",7,e-3,0,9,6,2,n.count?n.letters(o,i,[n.deck3[0]],{x:4,y:1}):o,{skip:["west"]}),t.cube("eye",[0,e-4,0],[5,8,5],N(r),{}),t.cube("eye band",[0,e-1,0],[6,2,6],N(r,{glint:!1}),{}),t.cube("back lug",[-3,e-1.5,0],[3,3,3],N(r),{rot:["z",45,[-3,e,0]]}),n.gemmed&&n.jewel(n,e,6,2,.9),Math.max(e+8,Fa(n,e+4))},fire(n,e){let{M:t,S:i,sd:r,P:s}=n,a=se("paint",s.paint),o=Je([[0,e+3.4],[6,e+4],[12,e+7.4],[14.2,e+6.4],[15,e],[14.4,e-6.4],[12.4,e-8.4],[6,e-3.4],[0,e-3]]);n.cut("bit",(u,h)=>o(u,h)&&u<=11,[-1,e-9,12,e+9],a,{kind:"paint",chips:i}),n.cut("edge",(u,h)=>o(u,h)&&u>10.6,[10,e-9,16,e+9],i,{sharp:u=>u>11,edge:2.6});let l=hr(a,{seed:r,bare:i});n.box("cheek",5,e-2.5,0,7,6,3,l,{skip:["west"]}),t.cube("eye",[0,e-3.5,0],[5,8,5],l,{});let c=Je([[-2,e+3],[-7,e+1.8],[-14.5,e-4.4],[-13.6,e-5.4],[-7,e-2],[-2,e-2.4]]);return n.cut("spike",c,[-16,e-6,-1,e+4],a,{kind:"paint",chips:i,sharp:u=>u<-11,edge:1}),n.box("spike core",-5.5,e-1.5,0,6,3,3,l,{skip:["east"]}),t.cube("band",[0,e-6,0],[5,2,5],N(n.gold,{glint:!1}),{}),n.gemmed&&n.jewel(n,e+.5,5,2,.9),Math.max(e+9,Fa(n,e+4.5,1))},stone(n,e){let{M:t,rock:i,sd:r}=n,s=Je([[-7,e+1],[-5,e+4.6],[1,e+5.8],[8,e+6.4],[13,e+4.4],[15.2,e-.4],[13.4,e-5.8],[8,e-7],[1,e-5],[-5,e-3.6]],!0);n.cut("stone",s,[-9,e-9,17,e+8],i,{kind:"stone",sharp:l=>l>11.5,edge:1.8});let a=ti(i,{seed:r});n.box("stone core",5.5,e-3.5,0,8,7,4,a,{rot:["z",0,[0,e,0]]}),n.box("stone back",-4,e-2.5,0,5,5,4,a,{rot:["z",22.5,[-4,e,0]]});let o=On(n.timber,{seed:r,joint:""});for(let l of[1,-1])t.cube(l>0?"fork front":"fork back",[0,e-6,l*2.5],[3,13,2],o,{rot:["x",0,[0,e,0]]});return Xr(n,e-5,2,7),Xr(n,e+3,1,7),t.cube("binding",[0,e-1,0],[4,3,8],um(n),{rot:["z",-22.5,[0,e,0]]}),n.gemmed&&n.jewel(n,e-2.5,7,2,.9),e+8},moon(n,e){let{M:t,S:i,gold:r,P:s}=n,a=12,o=e,l=yn(Ot(4.5,o,a),Ot(-.6,o,11));n.cut("moon",(h,d)=>l(h,d)&&h>-1.5,[-2,o-13,17,o+13],i,{sharp:h=>h>2,edge:1.6});let c=it([[2,o+9,.5],[8.4,o+6,.9],[11,o,1.1],[8.4,o-6,.9],[2,o-9,.5]]);n.cut("gold line",c,[0,o-11,13,o+11],r,{tone:.4},{z:.3,sides:"front"}),n.cut("gold line back",c,[0,o-11,13,o+11],r,{tone:.4},{z:-.3,sides:"back"});for(let h of[1,-1])n.box(h>0?"high arm":"low arm",5.5,o-1+h*2,0,9,2,2,N(r,{glint:!1}),{rot:["z",h*22.5,[1,o+h*2,0]]});t.cube("eye",[0,o-4,0],[5,8,5],N(r),{}),t.cube("back point",[-4,o-1.5,0],[4,3,3],N(r),{rot:["z",45,[-3.5,o,0]]});let u=n.gemmed?vn(se("gem",s.gem),{light:1}):N(r);n.box("moon stone",7,o-1.5,0,3,3,3,u,{rot:["z",45,[7,o,0]]}),t.cube("cap",[0,o+4,0],[3,2,3],N(r),{skip:["down"]});for(let h of["z","x"])t.card("cap point",h,[0,o+6,0],3,5,(d,f,p,x,m)=>Math.abs(d+.5-p/2)>Math.max(.6,f/x*p/2+.2)?null:W(r,d<p/2?5:2.6));return e+13},jaw(n,e){let{M:t,sd:i}=n,r=Us(),s=(l,c)=>{let u=(c-e+40)%3.4/3.4;return l<10.6+4.6*(1-Math.abs(u-.4)/.6)-Math.abs(c-e)*.16},a=Je([[-2,e+4],[5,e+6],[16,e+9.6],[16,e-10],[7,e-7],[3,e-3],[-2,e-3.6]],!1);n.cut("jaw",(l,c)=>a(l,c)&&s(l,c),[-3,e-11,17,e+10],r,{kind:"bone",sharp:l=>l>10.8,edge:1});let o=yt(r,{seed:i});return n.box("jaw bone",5.5,e-2,0,7,5,4,o,{rot:["z",22.5*0,[0,e,0]]}),n.box("jaw ridge",8,e+3,0,8,3,3,o,{rot:["z",22.5,[4,e+3,0]]}),n.box("knuckle",-4,e-1.5,0,5,5,5,o,{rot:["z",45,[-4,e+1,0]]}),t.cube("socket",[0,e-4,0],[5,8,5],o,{}),Xr(n,e-4,3,6),n.gemmed&&n.jewel(n,e+.5,5,2,.9),e+10},crystal(n,e){let{M:t,rock:i,sd:r,P:s}=n,a=ti(i,{seed:r});n.box("rock",0,e-4,0,6,9,6,a,{}),t.cube("rock turned",[0,e-3,0],[6,7,6],a,{rot:["y",45,[0,e,0]]}),Ri(n,"crystal high",2,e+1,15,4,-45);let{R:o}=Os(n),l=Je([[1,e+5],[9,e+9],[14.6,e+12.5],[13.4,e+6.6],[18,e+3.6],[14,e-.6],[17,e-7],[11.6,e-6.2],[9.6,e-12.6],[6.4,e-5.6],[1,e-4]]);return n.cut("crystal fan",l,[0,e-13,19,e+13],o,{kind:"crystal",sharp:c=>c>11,edge:.9,vein:(c,u)=>Math.abs(u-e-.6)<.5&&c<12&&Math.floor(c)%5<3,light:.5}),n.box("fan body",6.5,e-2,0,9,4,3,(c,u,h,d,f,p)=>W(o,c==="up"?5.4:c==="down"?1.4:4.4-h/f*2+((u+h)%(6*p)<p?1.3:0)),{rot:["x",45,[0,e,0]]}),Ri(n,"crystal back",-2,e+1,9,3,45),Ri(n,"crystal top",0,e+4,9,3,0),t.cube("band",[0,e-6,0],[5,2,5],N(n.gold,{glint:!1}),{}),e+14},cleaver(n,e){let{M:t,S:i,gold:r,sd:s}=n,a=Ot(12.6,e+5,1.5),o=(u,h)=>u>14.6&&[[e-3,1],[e+2.4,.7],[e-7.6,.8]].some(([d,f])=>Math.abs(h-d)<f-(15.6-u)*.5),l=Je([[0,e+7.6],[14.4,e+8.6],[16,e+6.6],[15.8,e-10],[3.4,e-9],[2.4,e-5],[0,e-4]]);n.cut("blade",yn(l,(u,h)=>a(u,h)||o(u,h)),[-1,e-11,17,e+9],i,{sharp:u=>u>12.8,edge:2});let c=Ve(i,{seed:s,band:12});n.box("back",7.5,e+7,0,13,2,2,N(i,{glint:!1}),{}),n.box("cheek",6,e-3,0,8,8,2,n.count?n.letters(c,i,[n.deck[0]],{x:3,y:1}):c,{}),t.cube("eye",[0,e-5,0],[4,13,4],N(r),{});for(let u of[-3,1,5])t.cube("rivet "+u,[0,e+u,0],[2,2,5],N(i),{rot:["z",45,[0,e+u+1,0]],skip:hm});return e+9}},gc=(n,e,t=6,i=4)=>{let{M:r,gold:s}=n;r.cube("socket",[0,e-2,0],[i,t,i],N(s),{}),r.cube("socket ring",[0,e-3,0],[i+1,1,i+1],N(s,{glint:!1}),{}),n.gemmed&&n.jewel(n,e+t/2-2,i,2,.9)},xc=(n,e,t,i,r,s,a)=>{n.cut(e,t,i,r,{sharp:()=>!0,edge:1.2,...s},a)},Pu={...lm,snow(n,e){let{M:t,S:i,sd:r,P:s}=n,a=se("paint",s.paint),o=s.width+3,l=s.length-2,c=(d,f)=>{let p=o-Math.max(0,f-e-l+3)**2*.25*0-Math.max(0,e+2.5-f)*1.2;return Math.abs(d)<p&&f<e+l},u=o*2-8,h={kind:"paint",chips:i};n.cut("scoop",c,[-u/2,e-1,u/2,e+l],a,h,{z:-1,group:"scoop"});for(let d of[1,-1])n.cut(d>0?"right side":"left side",c,d>0?[u/2,e-1,o,e+l]:[-o,e-1,-u/2,e+l],a,h,{z:-1,group:"scoop",rot:["y",-d*45,[d*u/2,e,-1]]});n.box("steel lip",0,e+l-2,-1,u,2,1,(d,f,p,x,m,g)=>W(i,d==="up"?6:p<g?5.6:3.4-(Se(f>>1,p,r)>.8?1:0)),{});for(let d of[-u/4,0,u/4])t.cube("rib "+d,[Math.round(d),e+2,-.5],[1,l-5,1],hr(a,{seed:r}),{});return t.cube("back wall",[0,e-1,.5],[u,3,2],hr(a,{seed:r,bare:i}),{rot:["x",22.5,[0,e,.5]]}),t.cube("socket",[0,e-5,0],[4,9,4],hr(a,{seed:r+1,bare:i}),{}),{height:e+l,at:0,z:2.2,side:!1}},trench(n,e){let{M:t,S:i,sd:r,P:s,gold:a}=n,o=se("paint",s.paint),l=s.length+1,c=s.width-1,u=Je([[0,e+l+1],[c*.55,e+l-3],[c,e+l-9],[c,e+3],[c-1.5,e+1],[-c+1.5,e+1],[-c,e+3],[-c,e+l-9],[-c*.55,e+l-3]]),h=(f,p)=>u(f,p)&&!(f>c-1.6&&p<e+l-8&&p>e+3&&(p-e)%2<1),d=(f,p)=>p>e+l-6-Math.abs(f)*.3;n.cut("blade",(f,p)=>h(f,p)&&!d(f,p),[-c-1,e,c+1,e+l+2],o,{kind:"paint",chips:i},{z:-.5}),n.cut("edge",(f,p)=>h(f,p)&&d(f,p),[-c-1,e+l-12,c+1,e+l+2],i,{sharp:()=>!0,edge:2},{z:-.4}),t.cube("spine",[0,e,0],[2,l-5,2],hr(o,{seed:r,bare:i}),{skip:["down"]}),t.cube("hinge",[0,e-3,0],[5,4,4],N(a),{}),n.box("hinge pin",0,e-2,0,8,2,2,N(i),{});for(let f of[1,-1])n.box(f>0?"right shoulder":"left shoulder",f*c*.55,e,0,c-1,2,2,hr(o,{seed:r,bare:i}),{rot:["z",f*22.5,[f*1,e+1,0]]});return{height:e+l+1,at:1,z:2,side:!1}},shod(n,e){let{M:t,timber:i,S:r,sd:s,P:a}=n,o=a.length+1,l=a.width-1,c=Je([[-l+1,e-1],[-l,e+2],[-l-.4,e+o-6],[-l*.6,e+o-1.6],[0,e+o],[l*.6,e+o-1.6],[l+.4,e+o-6],[l,e+2],[l-1,e-1]]),u=Je([[-l+2.2,e+3],[-l+2,e+o-7],[-l*.4,e+o-4],[l*.4,e+o-4],[l-2,e+o-7],[l-2.2,e+3]]),h=[-l-1,e-1,l+1,e+o];n.cut("board",c,h,i,{kind:"wood"});let d=(p,x)=>c(p,x)&&!u(p,x)&&x>e+3;for(let p of[1,-1])n.cut(p>0?"shoe front":"shoe back",d,h,r,{sharp:(x,m)=>m>e+o-5,edge:1.4},{z:p*.5,sides:p>0?"front":"back"});let f=Yt(i,{seed:s});n.box("spine",0,e-2,0,3,o-4,3,f,{});for(let p of[1,-1])t.cube(p>0?"right shoulder":"left shoulder",[p*l/2,e-1,0],[l-1,2,2],f,{rot:["z",p*-22.5*0,[0,e,0]]}),t.cube(p>0?"right nail":"left nail",[p*(l-1),e+o*.45,0],[1,1,3],N(r),{});return{height:e+o,at:1,z:2.4,side:!1}},scapula(n,e){let{M:t,sd:i,P:r}=n,s=Us(),a=r.length+3,o=r.width,l=Je([[-1.6,e-1],[-3,e+3],[-o+1,e+9],[-o-.5,e+a-3],[-o*.4,e+a],[o*.35,e+a-.6],[o+.6,e+a-5],[o*.7,e+9],[2.4,e+3.6],[1.8,e-1]],!0);n.cut("bone",l,[-o-3,e-2,o+3,e+a+2],s,{kind:"bone",sharp:(u,h)=>h>e+a-4,edge:1});let c=yt(s,{seed:i});return n.box("bone ridge",1,e+1,.5,2,a-5,2,c,{rot:["z",-22.5*0,[0,e,0]]}),n.box("bone neck",0,e-3,0,4,6,4,c,{}),t.cube("bone knob",[-2,e-2,0],[3,3,4],c,{rot:["z",45,[-2,e,0]]}),Xr(n,e-6,4,5),n.gemmed&&n.jewel(n,e+1,4,2,.9),{height:e+a,at:2,z:2.6,side:!1}},leaf(n,e){let{M:t,S:i,sd:r,P:s}=n,a=s.length+6,o=s.width,l=Ct(Je([[0,e+a],[1.6,e+a-4],[o*.8,e+a*.62],[o,e+a*.4],[o*.7,e+3],[2,e],[0,e]],!0)),c=(u,h)=>{let d=Math.abs(u),f=(h-e-d*.8+60)%4.2;return d<.55||f<.8&&h>e+2&&h<e+a-4};n.cut("leaf",l,[-o-1,e-1,o+1,e+a+1],i,{kind:"leaf",sharp:()=>!1,vein:(u,h)=>l(u,h)&&c(u,h),light:0}),n.box("stalk",0,e-2,0,2,a-6,2,(u,h,d,f,p,x)=>W(n.timber,u==="west"||u==="south"?4.4-(Se(h,d>>2,r)>.7?1:0):2.6),{});for(let[u,h]of[[1,5],[-1,8]])n.cut(u>0?"small leaf right":"small leaf left",(d,f)=>Math.abs(f-e+3)<2*Math.sin(Math.max(0,Math.min(1,(u*d-1)/7))*Math.PI)**.7,u>0?[1,e-6,9,e]:[-9,e-6,-1,e],i,{kind:"leaf"},{rot:["z",u*22.5,[u,e-3,0]]});return n.gemmed&&n.box("dew",0,e+3,0,2,2,4,vn(se("gem",s.gem),{light:1}),{rot:["z",45,[0,e+4,0]],skip:hm}),{height:e+a,at:0,z:2,side:!1}},crystal(n,e){let{M:t,rock:i,sd:r,P:s,gold:a}=n,{R:o}=Os(n),l=s.length+7,c=s.width-1,u=Je([[-2,e],[-c,e+6],[-c+.6,e+l*.6],[-1,e+l],[c-1,e+l*.66],[c,e+7],[2.4,e]]);return n.cut("blade",u,[-c-1,e,c+1,e+l],o,{kind:"crystal",sharp:(h,d)=>d>e+l*.55,edge:1,vein:(h,d)=>Math.abs(h)<.5&&d>e+7&&d<e+l-5&&Math.floor(d)%5<3,light:.5}),n.box("crystal body",0,e,0,4,l-9,4,(h,d,f,p,x,m)=>W(o,h==="south"||h==="west"?4.8-(d+.5)/p*1.4:h==="up"?5.6:2.6+((d+f)%(6*m)<m?1.4:0)),{rot:["y",45,[0,e,0]]}),Ri(n,"crystal left",-3,e,10,2,22.5),Ri(n,"crystal right",3,e,8,2,-22.5),t.cube("rock",[0,e-3,0],[6,5,6],ti(i,{seed:r}),{}),t.cube("band",[0,e-5,0],[5,2,5],N(a,{glint:!1}),{}),{height:e+l,at:0,z:2.8,side:!1}},spear(n,e){let{M:t,S:i,gold:r,sd:s,P:a}=n,o=a.length+8,l=a.width*.45+.8,c=Ct(Je([[0,e+o],[1,e+o-4],[l*.82,e+o*.68],[l,e+o*.42],[l*.55,e+6.6],[1.2,e+4],[0,e+4]])),u=Math.ceil(l)+1;xc(n,"blade",c,[-u,e+4,u,e+o],i,{edge:1.1}),t.cube("spine",[0,e+4,0],[1,o-8,1],(h,d,f)=>W(i,h==="south"||h==="west"?5.4:2),{rot:["y",45,[0,e,0]],skip:["down"]}),n.box("blade root",0,e+3,0,3,7,2,Ve(i,{seed:s,groove:!0}),{}),gc(n,e,6);for(let h of[1,-1])n.box(h>0?"right lug":"left lug",h*4,e+.5,0,5,2,2,N(r),{rot:["z",h*22.5,[h*2,e+1.5,0]]});return{height:e+o,at:3,z:1.6,side:!1,hang:e-4}},trident(n,e){let{M:t,S:i,gold:r,sd:s,P:a}=n,o=a.length+7,l=a.width-1,c=it([[0,e+3,1.5],[l*.7,e+4,1.5],[l,e+8,1.3],[l,e+o-8,1.1],[l-.4,e+o-4,.3]]),u=Je([[l-1,e+o-4],[l+2.6,e+o-10],[l+.4,e+o-9.4],[l,e+o-8]]),h=Et(it([[0,e+3,1.6],[0,e+o-6,1.3],[0,e+o,.3]]),Je([[0,e+o],[3.4,e+o-6.4],[1,e+o-5.6],[0,e+o-6]])),d=Ct(Et(c,u,h));xc(n,"tines",d,[-l-3,e+1,l+3,e+o],i,{sharp:(f,p)=>p>e+o-11,edge:.9});for(let f of[-l,0,l])n.box("tine "+(f<0?"left":f?"right":"middle"),f,e+6,0,1,o-13,2,Ve(i,{seed:s}),{});for(let f of[1,-1])t.cube(f>0?"right arm":"left arm",[f*l*.55,e+2.5,0],[l-1,2,3],N(r),{rot:["z",f*22.5,[f*1,e+3,0]]});return gc(n,e+1,6,5),{height:e+o,at:1,z:2.2,side:!1,hang:e-4}},partisan(n,e){let{M:t,S:i,gold:r,sd:s,P:a}=n,o=a.length+8,l=a.width,c=Ct(Et(Je([[0,e+o],[1.6,e+o-7],[3.4,e+11],[2,e+8],[0,e+8]]),yn(Ot(3.4,e+9,l-.6,7),Ot(6.4,e+14.4,l-1,8.4))));xc(n,"blade",c,[-l-4,e+1,l+4,e+o],i,{edge:1.1}),n.box("ridge",0,e+5,0,3,o-14,2,n.count>0&&a.runes!=="none"?Ve(i,{seed:s,groove:!0}):Ve(i,{seed:s,groove:!0}),{}),t.cube("ridge tip",[0,e+o-9,0],[1,5,1],Ve(i,{seed:s}),{skip:["down"]});for(let u of[1,-1])n.box(u>0?"right curl":"left curl",u*4.6,e+2,0,3,3,3,N(r),{rot:["z",45,[u*4.6,e+3.5,0]]});return gc(n,e,7,5),{height:e+o,at:1,z:1.8,side:!1,hang:e-4}},glaive(n,e){let{M:t,S:i,gold:r,sd:s,P:a}=n,o=a.length+10,l=a.width*.5+2,c=Je([[-1.6,e+3],[-2,e+10],[-2.6,e+o*.6],[-4.6,e+o],[0,e+o-3.6],[l-.6,e+o*.62],[l,e+13],[l-1.4,e+8],[2.6,e+6.6],[2,e+3]]),u=Je([[-2,e+13],[-5.6,e+16.6],[-2.4,e+17]]);xc(n,"blade",Et(c,u),[-7,e+3,Math.ceil(l)+1,e+o],i,{sharp:(d,f)=>d>.4||f>e+o-5,edge:1.5});let h=Ve(i,{seed:s,groove:!0,dark:.6});return n.box("blade back",-.5,e+3,0,3,o-14,2,h,{}),t.cube("blade high",[-2,e+o-12,0],[1,8,1],h,{rot:["z",22.5*0,[0,e,0]]}),gc(n,e,6,5),n.box("guard",.5,e+3,0,9,1,4,N(r),{}),{height:e+o,at:2,z:1.7,side:!0,hang:e-4}}},bc=(n,e,{drop:t=9,thick:i=5.4,rise:r=3.4}={})=>{let s=o=>n+2+r*Math.sin(Math.min(1,o/e*1.25)*Math.PI*.62)-t*Math.max(0,o/e-.3)**1.9*2.1,a=o=>s(o)-i*(1-Math.max(0,o/e-.35)**1.6*2)*(o<3?.75+o*.083:1);return{back:s,edge:a,f:(o,l)=>o>-1.5&&o<e&&l<s(o)&&l>a(o),mid:o=>s(o)*.42+a(o)*.58}},cm=(n,e)=>{let{M:t,timber:i,sd:r}=n,s=Yt(i,{seed:r+2});e.forEach(([a,o],l)=>{a<12||(t.cube("hand peg "+(l+1),[o*3.5,a,0],[6,2,2],s,{rot:["z",o*22.5,[0,a+1,0]]}),t.cube("hand peg end "+(l+1),[o*7,a-.5,0],[2,3,3],s,{rot:["z",o*22.5,[0,a+1,0]]}),t.cube("peg ring "+(l+1),[0,a-.5,0],[4,3,4],N(n.gold,{glint:!1}),{}))})},_c=(n,e,t,i,r=3)=>{let s=Math.floor(t*.8/r);for(let a=0;a<r;a++){let o=1+a*s,l=e.back(o+s/2)-e.back(o),c=Math.atan2(l,s/2)*180/Math.PI,u=Math.max(-45,Math.min(45,Math.round(c/22.5)*22.5));n.M.cube("blade back "+(a+1),[o+s/2,e.back(o+s/2)-1.4,0],[s+1,1,2],i,{rot:["z",u,[o+s/2,e.back(o+s/2)-.9,0]]})}},Iu={field(n,e){let{M:t,S:i,sd:r,P:s}=n,a=s.width,o=s.blade2-1,l=s.reach,c=it([[0,e-2,1.3],[.6,e+3,1.2],[l*.5,e+5.4,1.1],[l-.6,e+3.4,1.1],[l,e-1,1]]);n.cut("neck",c,[-2,e-4,l+3,e+8],i,{kind:"forged"});let u=Qn(i,{seed:r});t.cube("ferrule",[0,e-4,0],[4,5,4],u,{}),t.cube("neck foot",[0,e+1,0],[2,3,2],u,{}),t.cube("neck top",[l*.5,e+4.4,0],[Math.max(2,Math.round(l*.6)),2,2],u,{});let h=["z",-22.5,[l,e+1,0]];return t.card("blade","x",[l,e-o,0],a,o,Xi(i,(d,f)=>Math.abs(d)<a/2-Math.max(0,f-e+2)*.8&&f<e,[-a/2,e-o,a/2,e],{kind:"forged",sharp:(d,f)=>f<e-o+3,edge:1.4,seed:r}),{rot:h}),n.solid(l-1.5,e-o,l+1.5,e,h),t.cube("blade rib",[l,e-Math.floor(o/2),0],[1,Math.floor(o/2)+1,Math.max(2,a-5)],u,{rot:h}),n.gemmed&&n.jewel(n,e-1.5,4,2,.9),{height:e+7,at:-9,z:3}},claw(n,e){let{M:t,S:i,gold:r,sd:s,P:a}=n,o=a.reach+2,l=a.blade2,c=it([[1,e+1,1.5],[o*.55,e+2.6,1.4],[o,e,1.2],[o+.6,e-l*.55,1],[o-2,e-l,.3]]);for(let u of[-1,0,1]){let h=u?["y",-u*22.5,[0,e,u*1.5]]:void 0;n.cut(["left","middle","right"][u+1]+" claw",c,[0,e-l-1,o+3,e+5],i,{sharp:(d,f)=>f<e-l*.55,edge:.9},{z:u*1.5,rot:h}),t.cube(["left","middle","right"][u+1]+" claw core",[o*.5,e+1,u*1.5],[Math.round(o*.7),2,1],Ve(i,{seed:s+u}),{rot:h})}return t.cube("head",[0,e-3,0],[5,7,6],N(r),{}),t.cube("cap",[0,e+4,0],[4,1,4],N(r,{glint:!1}),{skip:["down"]}),n.gemmed&&n.jewel(n,e+.5,6,3,.9),{height:e+6,at:-l,z:3.4}},antler(n,e){let{M:t,sd:i,P:r}=n,s=Us(),a=r.reach+3,o=r.blade2,l=Et(it([[-2,e+1,1.9],[a*.5,e+2.4,1.8],[a,e-1,1.5],[a+.6,e-o*.6,1.1],[a-1.6,e-o,.3]]),it([[a*.55,e+2,1.4],[a*.8,e+6,1],[a*.75,e+10,.3]]),it([[a*.9,e,1.2],[a+4,e+2.6,.8],[a+6,e+6,.3]]),it([[a*.4,e+1,1.2],[a*.42,e-4,.8],[a*.3,e-7,.3]]));n.cut("antler",l,[-4,e-o-1,a+8,e+11],s,{kind:"bone"});let c=yt(s,{seed:i});return n.box("antler beam",a*.3,e,0,Math.round(a*.8),3,3,c,{rot:["z",22.5*0,[0,e,0]]}),t.cube("antler fall",[a,e-6,0],[2,7,2],c,{rot:["z",0,[0,e,0]]}),Xr(n,e-2,3,6),n.gemmed&&n.jewel(n,e+1.5,4,2,.9),{height:e+10,at:-o,z:2.6}},moon(n,e){let{M:t,S:i,gold:r,sd:s,P:a}=n,o=a.width*.95,l=a.reach,c=e-4,u=yn(Ot(l,c,o),Ot(l-1.6,c+o*.55,o*.92));n.cut("crescent",u,[Math.floor(l-o-1),Math.floor(c-o-1),Math.ceil(l+o+1),Math.ceil(c+o+1)],i,{sharp:(d,f)=>f<c+1,edge:1.5});let h=(d,f)=>{let p=d,x=f-e-1,m=Math.hypot(p,x),g=Math.atan2(x,p);return m<4.6+3*Math.max(0,Math.cos(g*8))**1.5};return n.cut("sun",h,[-8,e-7,8,e+9],r,{tone:.5},{z:.2}),t.cube("sun face",[0,e-2,0],[6,6,5],N(r),{}),n.gemmed&&n.jewel(n,e+1,5,4,1),n.box("arm",l*.5+1,e,0,Math.round(l*.75),2,2,N(r,{glint:!1}),{rot:["z",-22.5,[2,e+1,0]]}),n.box("arm drop",l,e-9,0,2,7,2,N(r),{}),{height:e+9,at:-o-8,z:3.2}},sprout(n,e){let{M:t,S:i,timber:r,sd:s,P:a}=n,o=a.reach,l=a.blade2+2,c=a.width*.6,u=(x,m)=>{let g=Math.abs(x-o-1),_=(m-e+g*.8+60)%3.6;return g<.5||_<.7},h=(x,m)=>{let g=(e+1-m)/l;return g>0&&g<1&&Math.abs(x-o-1)<c*Math.sin(Math.min(1,g*1.15+.08)*Math.PI)**.75+.3};n.cut("leaf",h,[Math.floor(o-c),e-l,Math.ceil(o+2+c),e+1],i,{kind:"leaf",vein:(x,m)=>h(x,m)&&u(x,m),light:0});let d=it([[0,e-2,1.4],[1,e+3,1.3],[o*.5,e+5.6,1.2],[o,e+3.6,1.1],[o+1,e,.9]]),f=On(r,{seed:s,joint:""});n.cut("stem",d,[-2,e-4,o+4,e+8],r,{kind:"wood"}),t.cube("stem core",[o*.5,e+4.5,0],[Math.round(o*.6),2,2],f,{}),t.cube("stem foot",[0,e-3,0],[4,5,4],f,{rot:["y",45,[0,e,0]]}),n.box("blade back",o+1,e-Math.floor(l*.6),0,1,Math.floor(l*.6),2,(x,m,g)=>W(i,x==="west"||x==="south"?5:2.4),{});let p=(x,m)=>Math.abs(x+4)<2.4*Math.sin(Math.max(0,Math.min(1,(m-e-1)/7))*Math.PI)**.7;return n.cut("bud leaf",p,[-7,e+1,-1,e+8],i,{kind:"leaf"},{rot:["z",22.5,[-1,e+1,0]]}),n.gemmed&&n.box("dew",0,e+2.5,0,3,3,3,vn(se("gem",a.gem),{light:1}),{rot:["z",45,[0,e+4,0]]}),{height:e+8,at:-l,z:2.6}},scythe(n,e){let{M:t,S:i,gold:r,sd:s,P:a}=n,o=a.reach*2+6,l=bc(e,o,{thick:4.6,drop:7});return n.cut("blade",l.f,[-2,Math.floor(e-12),o,e+7],i,{sharp:(c,u)=>u<l.mid(c),edge:1.6}),_c(n,l,o,N(i,{glint:!1})),t.cube("ring",[0,e-2,0],[5,5,5],N(r),{}),t.cube("ring band",[0,e-5,0],[4,2,4],N(r,{glint:!1}),{}),n.gemmed&&n.jewel(n,e+.5,5,2,.9),cm(n,[[Math.round(e*.62),-1]]),{height:e+7,at:-12,z:1.8,hang:e-8}},reaper(n,e){let{M:t,S:i,gold:r,sd:s,P:a}=n,o=a.reach*2+9,l=bc(e,o,{thick:7.4,drop:11,rise:4.4}),c=(f,p)=>{for(let[x,m,g]of[[5,5,2.6],[11,4.4,2.4],[17,3.4,2.2]]){let _=p-l.back(x)+1;if(_>0&&_<m&&f>x-g*(1-_/m)-_*.5&&f<x+g*(1-_/m)-_*.5)return!0}return!1};n.cut("blade",Et(l.f,c),[-3,Math.floor(e-17),o,e+13],i,{sharp:(f,p)=>p<l.mid(f)-.4,edge:1.7,vein:a.runes==="none"?null:(f,p)=>f>5&&f<o*.62&&Math.abs(p-l.mid(f)-1.4)<.5&&Math.floor(f)%4<2,light:0}),_c(n,l,o,Qn(i,{seed:s}));let u=Us(),h=yt(u,{seed:s}),d=(f,p,x,m,g,_)=>{let M=Math.abs((p+.5)/_-m/_/2),S=x/_;return(f==="south"||f==="north")&&M>.6&&M<2.6&&S>2&&S<4.4?n.gemmed&&M>1&&M<2.2&&S>2.5&&S<4?W(n.light,5,1):W(u,0):(f==="south"||f==="north")&&M<.5&&S>4.6&&S<5.8?W(u,.4):h(f,p,x,m,g,_)};return t.cube("skull",[0,e-2,0],[6,7,6],d,{}),t.cube("skull jaw",[0,e-5,0],[4,4,5],(f,p,x,m,g,_)=>(f==="south"||f==="north")&&x>=g-2*_&&(p/_|0)%2?W(u,.6):h(f,p,x,m,g,_),{}),n.box("back hook",-5,e+1,0,6,2,2,Qn(i,{seed:s}),{rot:["z",-45,[-3,e+2,0]]}),cm(n,[[Math.round(e*.6),-1]]),{height:e+12,at:-17,z:1.9,hang:e-6}},shardscythe(n,e){let{M:t,rock:i,gold:r,sd:s,P:a}=n,{R:o}=Os(n),l=a.reach*2+7,c=bc(e,l,{thick:6.6,drop:10,rise:4}),u=(h,d)=>d>c.edge(h)+(Math.abs(h*.32%1-.5)*2.2-.4)&&d<c.back(h)+Math.abs((h*.21+.2)%1-.5)*3-.6&&h>-1.5&&h<l;return n.cut("blade",u,[-2,Math.floor(e-15),l,e+9],o,{kind:"crystal",sharp:(h,d)=>d<c.mid(h)-1,edge:1,vein:(h,d)=>h>3&&h<l*.7&&Math.abs(d-c.mid(h)-1.6)<.5&&Math.floor(h)%5<3,light:.5}),_c(n,c,l,(h,d,f,p,x,m)=>W(o,h==="up"?5.6:h==="down"?1.6:4.2+(d%(4*m)<m?1.2:0)),3),t.cube("rock",[0,e-3,0],[6,7,6],ti(i,{seed:s}),{}),t.cube("rock turned",[0,e-2,0],[6,5,6],ti(i,{seed:s+1}),{rot:["y",45,[0,e,0]]}),Ri(n,"crystal back",-2,e+1,9,3,45),Ri(n,"crystal top",0,e+3,8,2,0),t.cube("band",[0,e-5,0],[5,2,5],N(r,{glint:!1}),{}),{height:e+13,at:-15,z:2,hang:e-7}},ribscythe(n,e){let{M:t,sd:i,P:r}=n,s=Us(),a=r.reach*2+6,o=bc(e,a,{thick:5,drop:11,rise:4}),l=(u,h)=>u>5&&u<a-6&&h<o.edge(u)+1.2&&u*.5%1<.4;n.cut("blade",yn(o.f,l),[-2,Math.floor(e-16),a,e+8],s,{kind:"bone",sharp:(u,h)=>h<o.mid(u)-.6,edge:1.1});let c=yt(s,{seed:i});_c(n,o,a,c);for(let u=0;u<4;u++){let h=e-6-u*5;if(h<22)break;t.cube("spine "+(u+1),[0,h,0],[5,2,5],c,{rot:["y",45,[0,h,0]]}),t.cube("spine wing "+(u+1),[0,h+.5,0],[9-u,1,2],c,{})}return t.cube("hip",[0,e-2,0],[6,6,5],c,{}),n.box("hip left",-3.5,e-1,0,4,4,4,c,{rot:["z",45,[-3.5,e+1,0]]}),Xr(n,e-3,2,7),n.gemmed&&n.jewel(n,e+1,5,3,1),{height:e+8,at:-16,z:2,hang:e-7}}};var GM=["up","down","east","west"];var Oa=(n,e,{lit:t=6,low:i=1}={})=>{let r={};return(s,a,o,l,c)=>{let u=r[c]||=ic(e,c),h=(m,g)=>m>=0&&g>=0&&m<o&&g<l&&u[g][m];if(!h(s,a))return null;let d=!h(s,a-1),f=!h(s,a+1),p=!h(s-1,a),x=!h(s+1,a);return d?W(n,t):f?W(n,i):c>1?h(s,a-2)?h(s,a+2)?p?W(n,4.8):x?W(n,2.4):W(n,3.8-(Se(s>>1,a>>1,5)>.8?.8:0)):W(n,2.2):W(n,5):W(n,x?2.4:4)}};var sm=(n,e,t,i,r)=>{let{M:s,P:a}=n,o=vn(se("gem",a.gem),{light:r}),l=Math.max(2,i+(a.gemSize||0)),c=[0,e,0];if(lc[a.gemMount]?.(n,e,t,l),Xp(n,e,t,l,r))return;let u=(h,d,f,p,x)=>s.cube(h,[0,e-f/2,0],[d,f,p],o,{...x?{rot:["z",45,c]}:{},skip:GM});if(a.cut==="square")u("stone",l,l,t+1);else if(a.cut==="bar")u("stone",Math.max(2,l-1),l+1,t+1);else if(a.cut==="stepped")u("stone",l,l,t+1,!0),u("stone table",Math.max(1,l-1),Math.max(1,l-1),t+2);else if(a.cut==="round"){let h=l+1,d=(f,p,x,m,g)=>Math.hypot(f+.5-x/2,p+.5-m/2)/(x/2)>(g===1?1.02:.99)?null:o("south",f,p,x,m,g);for(let f of[1,-1])s.card(f>0?"stone":"stone back","z",[0,e-h/2,f*(t/2+.3)],h,h,d,{sides:f>0?"front":"back"})}else u("stone",l,l,t+1,!0)};var Ke=(n,e,t,i,r,s=1)=>({id:n,name:e,kind:"number",min:t,max:i,step:s,def:r}),tt=(n,e,t,i,r)=>({id:n,name:e,kind:"pick",list:t,def:i,...r?{like:r}:{}}),Lu=(n,e,t)=>({id:n,name:e,kind:"flag",def:t}),ct=(n,e,t,i,r)=>({id:n,name:e,kind:"color",list:[...Object.keys(t),...r?["none"]:[]],def:i}),Mc=(n,e)=>[tt("runes","Runes",["glow","inlay","none"],n,[5,2,2]),tt("runeSet","Rune set",["letters","marks","sky"],"letters"),...e>1?[Ke("count","How many runes",1,e,Math.min(3,e))]:[],{id:"letters",name:"Which runes",kind:"letters",list:[...Cs],most:e,def:""},{...Ke("shuffle","Rune shuffle",0,999,0),like:"any"},{id:"runeColor",name:"Rune color",kind:"color",list:["gem",...Object.keys(Ps)],def:"gem"}],Fs=n=>[ct("gem","Gem",Ps,n,!0),tt("cut","Gem cut",["diamond","square","stepped","round","bar",...Wp],"diamond",[4,2,2,2,1,2,2,2,2,2,2]),tt("gemMount","Gem setting",Object.keys(lc),"none"),Ke("gemSize","Gem size",-1,1,0)],Ba=["block","ball","ring","spike","knob","none","diamond","wheel","lobes","cap","hook","claw","globe",...Object.keys(Da)],za=(n,e,t)=>[tt("shaft","Shaft",Gp,n),tt("grip","Grip",Bp,e),ct("leather","Grip color",rc,t),Ke("worn","Grip wear",0,3,1),Ke("low","Grip height",0,30,0)],Bs=(n,e)=>[tt("fabric","Hanging piece",zp,n),ct("cloth","Fabric color",Mu,e),Lu("sway","Swings",!0),tt("neck","Collar",Object.keys(oc),"none"),tt("finish","Metal finish",Object.keys(qp),"plain")],ii={sword:[tt("form","Blade",em,"barbed"),Ke("length","Blade length",14,70,46),Ke("width","Blade width",2,5,3),Ke("barbs","Barbs",0,3,3),Ke("bend","Curve",2,5,4),tt("build","Hilt size",["slim","full"],"slim"),tt("hilt","Guard",tm,"winged"),Ke("guard","Guard length",4,9,6),tt("rise","Guard angle",[0,22.5,45,-22.5],22.5,[2,5,1,1]),tt("wing","Guard ends",rm,"hook"),tt("grip","Grip",nm,"leather"),Ke("grip2","Grip length",7,16,10),tt("pommel","Pommel",im,"diamond"),ct("blade","Blade metal",fr,"blued"),ct("metal","Fittings",dr,"gold"),ct("leather","Grip color",rc,"purple"),ct("wood","Wood",pr,"walnut"),ct("stone","Stone",mr,"obsidian"),Ke("worn","Grip wear",0,3,1),...Bs("none","purple"),...Fs("turquoise"),...Mc("glow",5)],pickaxe:[tt("head","Head",["dwarven",...Object.keys(Ru)],"dwarven"),tt("bend","Head curve",[22.5,0],22.5,[3,1]),Ke("arm","Arm length",7,9,8),Ke("point","Point length",8,13,11),tt("back","Other side",["point","chisel","hammer"],"point",[4,2,3]),Ke("handle","Handle length",20,46,33),Ke("wrap","Wrap length",7,14,12),Ke("collars","Collars",0,2,1),tt("cap","Top",["block","spike","none"],"block"),tt("pommel","Lower end",Ba,"block"),ct("blade","Head",fr,"black"),ct("metal","Fittings",dr,"bronze"),...Fs("emerald"),ct("stone","Stone",mr,"flint"),ct("wood","Handle wood",pr,"cherry"),...za("straight","leather","green"),...Bs("none","green"),...Mc("glow",2)],axe:[tt("head","Head",[...Object.keys(vu),...Object.keys(Cu),...Object.keys(Au)],"battle"),tt("back","Other side",["blade","hammer","spike"],"blade",[3,2,2]),Ke("reach","Head reach",9,16,16),Ke("tall","Head height",14,26,23),Ke("handle","Handle length",24,60,34),Ke("wrap","Wrap length",7,14,12),Ke("collars","Collars",0,3,2),tt("cap","Top",["spike","block","none"],"spike"),tt("pommel","Lower end",Ba,"block"),ct("blade","Head",fr,"blued"),ct("metal","Fittings",dr,"gold"),ct("paint","Paint",Pa,"red"),...Fs("ruby"),ct("stone","Stone",mr,"granite"),ct("wood","Handle wood",pr,"ebony"),...za("straight","leather","red"),...Bs("none","red"),...Mc("glow",2)],shovel:[tt("head","Blade",[...Object.keys(Su),...Object.keys(Pu)],"digging"),Ke("width","Half width",5,9,8),Ke("length","Blade length",14,22,17),tt("fold","Sides folded",[22.5,0],22.5,[3,1]),Lu("step","Foot steps",!0),Ke("wear","Paint left",4,12,7),Ke("handle","Handle length",17,66,21),tt("end","Handle end",["D","T","knob"],"D"),Ke("wrap","Wrap length",6,16,10),tt("pommel","Lower end",Ba,"block"),ct("blade","Blade metal",fr,"steel"),Lu("band","Painted band",!0),ct("paint","Paint",Pa,"pink"),ct("paint2","Grip paint",Pa,"teal"),ct("metal","Fittings",dr,"steel"),ct("wood","Handle wood",pr,"ash"),ct("stone","Stone",mr,"granite"),...Fs("none"),...za("straight","wood","brown"),...Bs("none","red")],mace:[tt("head","Head",Object.keys(Jp),"flanged"),Ke("size","Head size",3,6,4),Ke("links","Chain links",3,8,5),Ke("handle","Handle length",18,40,28),Ke("wrap","Wrap length",6,16,10),tt("pommel","Lower end",Ba,"ball"),ct("blade","Head metal",fr,"steel"),ct("metal","Fittings",dr,"gold"),ct("stone","Stone",mr,"granite"),ct("wood","Wood",pr,"walnut"),...Fs("ruby"),...za("straight","leather","red"),...Bs("none","red")],hoe:[tt("head","Blade",["square","round","pointed","fork",...Object.keys(Iu)],"round"),Ke("width","Blade width",7,12,10),Ke("blade2","Blade length",9,14,12),tt("angle","Blade angle",[-22.5,0],-22.5),Ke("reach","Arm length",8,11,10),tt("back","Other side",["spike","knob","none"],"spike"),Ke("handle","Handle length",28,70,36),Ke("wrap","Wrap length",7,14,11),Ke("collars","Collars",0,2,2),tt("cap","Top",["block","spike","none"],"block"),tt("pommel","Lower end",Ba,"ball"),ct("blade","Blade metal",fr,"jade"),ct("metal","Fittings",dr,"copper"),...Fs("amber"),ct("stone","Stone",mr,"granite"),ct("wood","Handle wood",pr,"birch"),...za("straight","leather","teal"),...Bs("none","orange"),...Mc("glow",1)]},ri={sword:{rune:{name:"Rune Sword",vary:{length:[30,56],width:[3,4],barbs:[1,3],hilt:["winged","swept"],pommel:["diamond","claw"],wing:["hook","fang","leaf"]},params:{},effect:{type:"sparkle"}},knight:{name:"Knight Sword",vary:{length:[38,62],width:[3,4],hilt:["cross","winged"],rise:[-22.5,0,22.5],wing:["none"],pommel:["wheel","ball","diamond"]},params:{form:"knight",hilt:"cross",grip:"leather",pommel:"wheel",length:52,width:3,grip2:9,guard:7,rise:-22.5,blade:"bright",metal:"brass",leather:"blue",gem:"sapphire",runes:"glow",count:2},effect:{type:"shimmer"}},claymore:{name:"Claymore",vary:{length:[50,70],width:[4,5],hilt:["vee","cross"],guard:[7,9],grip2:[12,16],pommel:["ball","wheel","spike"]},params:{form:"great",hilt:"vee",grip:"double",grip2:13,pommel:"ball",length:62,width:4,guard:8,rise:22.5,blade:"black",metal:"dark",leather:"tan",gem:"amethyst",runes:"glow"},effect:{type:"smoke"}},viking:{name:"Viking Sword",vary:{length:[28,50],width:[3,5],pommel:["lobes","ball","globe"]},params:{form:"broad",hilt:"lobed",grip:"leather",grip2:7,pommel:"lobes",length:40,width:4,guard:5,blade:"damask",metal:"bronze",leather:"oxblood",gem:"amber",runes:"glow"},effect:{type:"embers"}},katana:{name:"Katana",vary:{length:[40,64],width:[2,4],bend:[3,5],grip2:[12,16],pommel:["cap","ring"],runes:["none"]},params:{form:"curved",hilt:"disc",grip:"crossed",grip2:13,pommel:"cap",length:54,width:3,bend:4,blade:"steel",metal:"gold",leather:"black",gem:"rose",runes:"none"},effect:{type:"petals",color:"#f59ac0"}},scimitar:{name:"Scimitar",vary:{length:[30,56],width:[3,5],hilt:["swept","disc"],pommel:["hook","ball"]},params:{form:"sabre",hilt:"swept",grip:"leather",grip2:10,pommel:"hook",length:42,width:4,guard:6,blade:"steel",metal:"gold",leather:"teal",gem:"ruby",runes:"glow"},effect:{type:"dust",color:"#ffd873",strength:1.5}},rapier:{name:"Rapier",vary:{length:[48,70],width:[2,4],pommel:["ball","cap","claw"],hilt:["cup"],runes:["none"]},params:{form:"needle",hilt:"cup",grip:"wire",grip2:7,pommel:"ball",length:60,width:3,guard:6,blade:"frost",metal:"silver",leather:"blue",gem:"moonstone",runes:"none"},effect:{type:"frost",color:"#a8e4ff"}},flamberge:{name:"Flamberge",mood:"noble",vary:{length:[48,70],width:[3,5],hilt:["cross","vee"],guard:[6,9],grip2:[11,16],pommel:["ball","wheel","spike"]},params:{form:"flame",length:60,width:4,hilt:"cross",guard:8,rise:0,grip:"double",grip2:14,pommel:"ball",blade:"bright",metal:"gold",leather:"red",gem:"ruby",runes:"glow",count:1},effect:{type:"embers"}},falchion:{name:"Falchion",mood:"plain",vary:{length:[28,46],width:[3,5],hilt:["cross","lobed","disc"],grip:["cloth","cord"],pommel:["hook","cap","wheel"]},params:{form:"falchion",length:36,width:4,hilt:"cross",guard:5,rise:0,grip:"leather",grip2:9,pommel:"cap",blade:"steel",metal:"dark",leather:"brown",gem:"none",runes:"none"},effect:{type:"glint"}},twin:{name:"Twin Fang",mood:"magic",vary:{length:[34,58],width:[3,5],hilt:["winged","vee","swept"],pommel:["claw","diamond","spike"]},params:{form:"twin",length:46,width:4,hilt:"winged",wing:"fang",guard:6,rise:22.5,grip:"leather",grip2:10,pommel:"claw",blade:"black",metal:"silver",leather:"teal",gem:"turquoise",runes:"glow",count:1},effect:{type:"motes"}},broken:{name:"Shattered Sword",mood:"magic",vary:{length:[36,60],width:[3,5],hilt:["cross","winged","vee"],grip:["cloth","leather"],pommel:["wheel","diamond","ball"],fabric:["strip"]},params:{form:"broken",length:50,width:4,hilt:"cross",guard:7,rise:-22.5,grip:"cloth",grip2:10,pommel:"wheel",blade:"damask",metal:"bronze",cloth:"linen",fabric:"strip",gem:"amber",runes:"glow",count:2},effect:{type:"embers"}},crystal:{name:"Crystal Sword",mood:"magic",vary:{length:[32,58],width:[3,5],hilt:["swept","winged","disc"],pommel:["claw","diamond"],grip:["wire","cloth"]},params:{form:"crystal",length:44,width:4,hilt:"swept",guard:6,grip:"wire",grip2:9,pommel:"claw",metal:"silver",leather:"white",gem:"sapphire",runes:"none"},effect:{type:"sparkle"}},sawbone:{name:"Sawbone",mood:"rough",vary:{length:[32,58],width:[3,5],hilt:["lobed","block"],grip:["fur","cord","ribbed"],pommel:["globe","cap","ball"],fabric:["strip","knot"]},params:{form:"sawbone",length:44,width:4,hilt:"block",guard:5,grip:"fur",grip2:9,pommel:"globe",metal:"copper",leather:"brown",wood:"driftwood",gem:"none",runes:"none",cloth:"red",fabric:"strip"},effect:{type:"dust"}},headsman:{name:"Headsman's Sword",mood:"plain",vary:{length:[42,66],width:[4,5],hilt:["cross","lobed"],grip2:[12,16],grip:["cloth","cord"],pommel:["wheel","ball","cap"],fabric:["strip","tassel"]},params:{form:"headsman",length:54,width:5,hilt:"cross",guard:6,rise:0,grip:"cord",grip2:14,pommel:"wheel",blade:"steel",metal:"dark",leather:"black",gem:"none",runes:"inlay",count:3},effect:{type:"smoke"}},toothed:{name:"Glass-toothed Club Sword",mood:"rough",vary:{length:[28,46],width:[4,5],hilt:["block"],grip:["cord","cloth"],pommel:["globe","ring"],fabric:["strip","tassel"]},params:{form:"toothed",length:36,width:5,hilt:"block",guard:4,grip:"cord",grip2:10,pommel:"globe",metal:"copper",wood:"cherry",leather:"tan",stone:"obsidian",gem:"none",runes:"glow",count:2,cloth:"orange",fabric:"tassel"},colors:{stone:["obsidian","obsidian","flint","slate"]},effect:{type:"embers"}},khopesh:{name:"Sickle Sword",mood:"noble",vary:{length:[34,56],width:[3,5],hilt:["lobed","disc"],grip:["ribbed","wire","cloth"],pommel:["cap","ball","hook"]},params:{form:"sickle",length:44,width:4,hilt:"lobed",guard:4,grip:"cloth",cloth:"blue",grip2:10,pommel:"cap",blade:"bronze",metal:"gold",leather:"blue",gem:"turquoise",runes:"none"},effect:{type:"dust",color:"#ffd873"}},gladius:{name:"Gladius",vary:{length:[16,30],width:[4,5],pommel:["globe","ball","cap"],grip:["ribbed","wire"]},params:{form:"leaf",hilt:"block",grip:"ribbed",grip2:9,pommel:"globe",length:24,width:5,guard:5,build:"full",blade:"bronze",metal:"copper",leather:"white",wood:"cherry",gem:"ruby",runes:"glow"},effect:{type:"flame",strength:1.5}}},mace:{flanged:{name:"Flanged Mace",mood:"noble",params:{head:"flanged",size:4,handle:28,shaft:"rod",grip:"leather",pommel:"ball",blade:"steel",metal:"gold",leather:"red",gem:"ruby"},vary:{size:[3,5],handle:[24,34],shaft:["straight","joined"],grip:["cord"],pommel:["spike","ring"],fabric:["ribbon","tassel"]},effect:{type:"sparkle"}},star:{name:"Morning Star",mood:"plain",params:{head:"star",size:5,handle:30,shaft:"straight",grip:"cord",pommel:"block",blade:"black",metal:"dark",leather:"black",wood:"walnut",gem:"none"},vary:{size:[4,6],handle:[26,38],shaft:["joined","turned"],grip:["leather"],pommel:["ring","ball"],fabric:["strip","knot"]},effect:{type:"embers"}},flail:{name:"Flail",mood:"plain",params:{head:"flail",size:5,links:5,handle:30,shaft:"straight",grip:"leather",pommel:"ring",blade:"steel",metal:"bronze",leather:"brown",wood:"cherry",gem:"none"},vary:{size:[4,6],links:[4,7],handle:[28,36],shaft:["turned","joined"],grip:["cord","cloth"],pommel:["ball","block"],fabric:["strip"]},effect:{type:"dust"}},studded:{name:"Studded Club",mood:"rough",params:{head:"studded",size:5,handle:20,shaft:"straight",grip:"cloth",pommel:"knob",blade:"steel",metal:"dark",wood:"oak",leather:"tan",cloth:"linen",gem:"none"},vary:{size:[4,6],handle:[18,26],grip:["cord","leather"],pommel:["block"],fabric:["strip","knot"]},effect:{type:"dust"}},bat:{name:"Spiked Bat",mood:"plain",params:{head:"bat",size:4,handle:20,shaft:"straight",grip:"cloth",pommel:"knob",blade:"steel",metal:"steel",wood:"ash",cloth:"red",gem:"none"},vary:{size:[4,5],handle:[18,24],grip:["cord"],fabric:["strip"]},effect:{type:"embers"}},burl:{name:"Root Club",mood:"rough",params:{head:"burl",size:5,handle:28,shaft:"branch",grip:"fur",pommel:"none",wood:"driftwood",stone:"moss",leather:"brown",cloth:"green",gem:"none"},vary:{size:[4,6],handle:[26,34],grip:["cord","cloth"],fabric:["strip","knot"]},colors:{stone:["moss","granite","slate","redstone"]},effect:{type:"motes"}},bone:{name:"Bone Club",mood:"rough",params:{head:"bone",size:5,handle:26,shaft:"bone",grip:"fur",pommel:"knob",leather:"black",cloth:"red",gem:"none"},vary:{size:[4,6],handle:[22,30],grip:["cloth","leather"],fabric:["strip","knot"]},effect:{type:"smoke"}},sceptre:{name:"Royal Sceptre",mood:"royal",params:{head:"sceptre",size:4,handle:32,wrap:7,shaft:"rod",grip:"cord",pommel:"spike",metal:"gold",leather:"purple",cloth:"purple",fabric:"tassel",gem:"amethyst"},vary:{size:[3,5],handle:[28,38],shaft:["turned"],pommel:["ball","ring"],fabric:["tassel","ribbon"]},effect:{type:"motes"}}},axe:{battle:{name:"Battle Axe",params:{head:"battle"},vary:{reach:[13,16],tall:[19,24],cap:["spike","block"],collars:[0,3],pommel:["ball","spike"],fabric:["tassel"]},effect:{type:"flame"}},felling:{name:"Felling Axe",mood:"plain",params:{head:"felling",handle:40,wrap:9,shaft:"curved",grip:"wood",pommel:"none",blade:"steel",metal:"steel",wood:"ash",leather:"brown",gem:"none"},vary:{handle:[32,46],shaft:["straight"],grip:["cord","leather"],pommel:["knob"],fabric:["strip"]},effect:{type:"glint"}},hook:{name:"Bearded Axe",mood:"noble",params:{head:"hook",handle:36,wrap:11,shaft:"straight",grip:"leather",pommel:"ball",blade:"damask",metal:"bronze",wood:"walnut",leather:"blue",cloth:"blue",fabric:"knot",gem:"sapphire",runes:"glow",count:1},vary:{handle:[30,44],shaft:["turned","curved"],grip:["cord","fur"],pommel:["ring","block"],fabric:["tassel","strip"]},effect:{type:"shimmer"}},fire:{name:"Fire Axe",mood:"plain",params:{head:"fire",handle:38,wrap:13,shaft:"straight",grip:"cord",pommel:"knob",blade:"steel",metal:"steel",paint:"red",wood:"birch",leather:"black",gem:"none"},vary:{handle:[32,44],shaft:["curved"],grip:["cloth","wood"],pommel:["none"],fabric:["strip"]},colors:{paint:["red","yellow","orange","blue","green"]},effect:{type:"embers"}},stone:{name:"Stone Axe",mood:"rough",params:{head:"stone",handle:32,wrap:9,shaft:"branch",grip:"cord",pommel:"none",stone:"granite",wood:"driftwood",leather:"tan",cloth:"red",fabric:"strip",gem:"none"},vary:{handle:[28,38],shaft:["bone","curved"],grip:["fur","wood"],fabric:["knot","none"]},colors:{stone:["granite","slate","moss","redstone","flint"]},effect:{type:"dust"}},moon:{name:"Moon Axe",mood:"magic",params:{head:"moon",handle:40,wrap:11,shaft:"turned",grip:"leather",pommel:"spike",blade:"bright",metal:"gold",wood:"ebony",leather:"purple",cloth:"purple",fabric:"ribbon",gem:"moonstone"},vary:{handle:[34,48],shaft:["rod","joined"],grip:["cloth"],pommel:["ball","ring"],fabric:["tassel"]},effect:{type:"sparkle"}},jaw:{name:"Jawbone Axe",mood:"rough",params:{head:"jaw",handle:32,wrap:9,shaft:"bone",grip:"fur",pommel:"knob",leather:"black",cloth:"red",fabric:"none",gem:"none"},vary:{handle:[28,38],shaft:["branch"],grip:["cloth","leather"],fabric:["strip","knot"]},effect:{type:"smoke"}},crystal:{name:"Crystal Axe",mood:"magic",params:{head:"crystal",handle:34,wrap:9,shaft:"branch",grip:"cloth",pommel:"none",stone:"obsidian",wood:"ebony",metal:"silver",cloth:"white",gem:"amethyst"},vary:{handle:[30,40],shaft:["rod","straight"],grip:["leather","fur"],pommel:["spike"],fabric:["strip"]},colors:{stone:["obsidian","slate","granite"]},effect:{type:"sparkle"}},cleaver:{name:"Cleaver Axe",mood:"plain",params:{head:"cleaver",handle:30,wrap:10,shaft:"straight",grip:"cloth",pommel:"ring",blade:"steel",metal:"dark",wood:"walnut",cloth:"linen",gem:"none"},vary:{handle:[24,36],shaft:["joined","turned"],grip:["cord","leather"],pommel:["ball"],fabric:["strip","knot"]},effect:{type:"glint"}},maul:{name:"Great Maul",mood:"plain",params:{head:"maul",reach:13,tall:23,handle:46,wrap:14,shaft:"straight",grip:"leather",pommel:"block",blade:"damask",metal:"dark",leather:"brown",wood:"walnut",gem:"none"},vary:{reach:[12,15],tall:[21,26],handle:[40,54],shaft:["joined","turned"],grip:["cord","cloth"],pommel:["ring","spike"],fabric:["ribbon","strip"]},effect:{type:"embers"}},spiked:{name:"War Hammer",mood:"noble",params:{head:"spiked",reach:11,handle:44,wrap:12,shaft:"rod",grip:"leather",pommel:"spike",blade:"steel",metal:"brass",leather:"blue",cloth:"blue",fabric:"ribbon",gem:"none"},vary:{reach:[10,13],handle:[36,52],shaft:["straight","joined"],grip:["cord"],pommel:["ball","ring"],fabric:["tassel"]},effect:{type:"glint"}},runestone:{name:"Rune Hammer",mood:"magic",params:{head:"runestone",reach:14,tall:23,handle:38,wrap:12,shaft:"straight",grip:"fur",pommel:"ball",stone:"slate",metal:"gold",leather:"brown",wood:"ebony",gem:"turquoise",runes:"glow",count:1},vary:{reach:[11,16],tall:[21,26],handle:[32,46],shaft:["branch","joined"],grip:["leather"],pommel:["block","ring"],fabric:["strip","knot"],runes:["glow"]},effect:{type:"motes"}},mallet:{name:"Giant Mallet",mood:"plain",params:{head:"mallet",reach:14,tall:25,handle:40,wrap:11,shaft:"straight",grip:"cloth",pommel:"knob",wood:"cherry",metal:"steel",cloth:"orange",gem:"none"},vary:{reach:[11,16],tall:[22,26],handle:[34,48],shaft:["turned","curved"],grip:["cord","leather"],fabric:["strip","knot"]},effect:{type:"dust"}},barrel:{name:"Barrel Hammer",mood:"plain",params:{head:"barrel",reach:14,tall:22,handle:38,wrap:11,shaft:"curved",grip:"cord",pommel:"ring",wood:"oak",metal:"dark",leather:"tan",cloth:"red",fabric:"knot",gem:"none"},vary:{reach:[12,16],tall:[20,25],handle:[34,46],shaft:["straight","branch"],grip:["cloth","leather"],fabric:["strip","knot"]},effect:{type:"embers"}}},pickaxe:{dwarven:{name:"Dwarven Pickaxe",params:{head:"dwarven"},vary:{arm:[7,9],point:[9,13],back:["chisel","hammer","point"],bend:[22.5,0],cap:["spike","block"],collars:[0,2],pommel:["ball","spike"],fabric:["tassel"]},effect:{type:"motes"}},classic:{name:"Miner's Pickaxe",mood:"plain",params:{head:"classic",handle:36,wrap:9,shaft:"straight",grip:"wood",pommel:"none",blade:"steel",metal:"steel",wood:"ash",leather:"brown",gem:"none"},vary:{point:[10,13],handle:[32,42],shaft:["curved"],grip:["cloth","cord"],pommel:["knob"],fabric:["strip"]},effect:{type:"glint"}},mattock:{name:"Mattock",mood:"plain",params:{head:"mattock",handle:36,wrap:11,shaft:"curved",grip:"leather",pommel:"block",blade:"damask",metal:"bronze",wood:"oak",leather:"green",gem:"none"},vary:{handle:[32,42],shaft:["joined","straight"],grip:["cord","cloth"],pommel:["knob","ring"],fabric:["strip","knot"]},effect:{type:"dust"}},ice:{name:"Ice Axe",mood:"noble",params:{head:"ice",handle:34,wrap:12,shaft:"joined",grip:"cord",pommel:"spike",blade:"frost",metal:"dark",wood:"birch",leather:"blue",cloth:"orange",fabric:"knot",gem:"none"},vary:{handle:[28,40],shaft:["rod","curved"],grip:["cloth","leather"],pommel:["ring"],fabric:["ribbon","strip"]},effect:{type:"frost",color:"#a8e4ff"}},flint:{name:"Flint Pick",mood:"rough",params:{head:"flint",handle:32,wrap:8,shaft:"branch",grip:"cord",pommel:"none",stone:"flint",wood:"oak",leather:"tan",cloth:"red",fabric:"strip",gem:"none"},vary:{handle:[28,38],shaft:["bone","curved"],grip:["fur","wood"],fabric:["knot","none"]},colors:{stone:["flint","obsidian","redstone","slate"]},effect:{type:"embers"}},hammer:{name:"Rock Hammer",mood:"plain",params:{head:"hammer",handle:24,wrap:13,shaft:"straight",grip:"cloth",pommel:"knob",blade:"steel",metal:"brass",wood:"cherry",cloth:"blue",gem:"none"},vary:{handle:[21,30],shaft:["joined"],grip:["cord","leather"],pommel:["ball"],fabric:["knot"]},effect:{type:"glint"}},crystal:{name:"Crystal Pick",mood:"magic",params:{head:"crystal",point:10,handle:32,wrap:9,shaft:"branch",grip:"cloth",pommel:"none",stone:"slate",wood:"driftwood",cloth:"purple",metal:"silver",gem:"turquoise"},vary:{point:[8,12],handle:[28,38],shaft:["rod","straight"],grip:["leather","fur"],pommel:["spike"],fabric:["strip"]},colors:{stone:["obsidian","slate","granite","moss"]},effect:{type:"sparkle"}},horn:{name:"Horned Skull Pick",mood:"rough",params:{head:"horn",handle:32,wrap:10,shaft:"bone",grip:"fur",pommel:"knob",leather:"brown",cloth:"red",fabric:"strip",gem:"ruby"},vary:{gem:["ruby"],handle:[28,38],shaft:["branch"],grip:["leather","cloth"],fabric:["knot","none"]},effect:{type:"smoke"}},drill:{name:"Drill",mood:"rough",params:{head:"drill",point:11,handle:28,wrap:11,shaft:"joined",grip:"leather",pommel:"gear",blade:"steel",metal:"brass",wood:"walnut",leather:"brown",gem:"ruby"},vary:{point:[8,13],handle:[22,34],shaft:["rod","straight"],grip:["cord","cloth"],pommel:["ring"],fabric:["strip","none"]},effect:{type:"arcs"}},anchor:{name:"Anchor Pick",mood:"plain",params:{head:"anchor",handle:36,wrap:10,shaft:"straight",grip:"cord",pommel:"ring",blade:"black",metal:"bronze",wood:"driftwood",leather:"tan",cloth:"blue",fabric:"strip",gem:"none"},vary:{handle:[30,44],shaft:["turned","rod"],grip:["leather","cloth"],pommel:["knob"],fabric:["knot"]},effect:{type:"bubbles",color:"#a8e4ff"}},talon:{name:"Talon Pick",mood:"rough",params:{head:"talon",handle:32,wrap:9,shaft:"branch",grip:"fur",pommel:"paw",leather:"black",cloth:"red",metal:"dark",fabric:"feathers",gem:"none"},vary:{handle:[27,38],shaft:["bone","curved"],grip:["cord","leather"],pommel:["tooth","knob"],fabric:["strip"]},effect:{type:"drips"}},star:{name:"Star Pick",mood:"royal",params:{head:"star",point:11,handle:34,wrap:11,shaft:"turned",grip:"cloth",pommel:"star",blade:"bright",metal:"gold",wood:"ebony",cloth:"blue",fabric:"ribbon",gem:"sapphire"},vary:{point:[8,13],handle:[28,42],shaft:["rod","straight"],grip:["leather","cord"],pommel:["ball"],fabric:["tassel"]},effect:{type:"comets"}},raven:{name:"Raven Pick",mood:"magic",params:{head:"raven",handle:34,wrap:10,shaft:"curved",grip:"leather",pommel:"moon",blade:"blued",metal:"gold",wood:"ebony",leather:"black",cloth:"purple",fabric:"feathers",gem:"amethyst"},vary:{handle:[28,42],shaft:["branch","straight"],grip:["cord","cloth"],pommel:["ball"],fabric:["ribbon"]},effect:{type:"orbit"}}},shovel:{digging:{name:"Digging Shovel",mood:"plain",params:{head:"digging"},vary:{head:["digging","pointed","heart"],width:[6,9],length:[14,18],wear:[4,12],end:["T","D","knob"],grip:["cloth","cord"]},effect:{type:"glint"}},spade:{name:"Garden Spade",mood:"plain",params:{head:"spade",width:6,length:18,fold:0,step:!0,wear:3,handle:21,end:"T",band:!1,paint:"green",paint2:"yellow",wood:"oak",grip:"leather"},vary:{width:[5,7],length:[16,20],wear:[3,6],grip:["cloth","cord"]},effect:{type:"dust"}},snow:{name:"Snow Shovel",mood:"plain",params:{head:"snow",width:8,length:16,handle:36,wrap:9,shaft:"curved",grip:"cloth",pommel:"knob",paint:"blue",cloth:"white",blade:"steel",metal:"steel",wood:"birch"},vary:{width:[7,9],length:[14,18],handle:[30,44],shaft:["straight"],grip:["cord","wood"],pommel:["ring"],fabric:["strip"]},effect:{type:"frost",color:"#cfeaff"}},trench:{name:"Trench Shovel",mood:"plain",params:{head:"trench",width:7,length:16,handle:24,wrap:9,shaft:"joined",grip:"cloth",pommel:"block",paint:"green",cloth:"linen",blade:"steel",metal:"dark",wood:"oak"},vary:{width:[6,8],length:[14,18],handle:[20,30],shaft:["straight","rod"],grip:["cord","leather"],pommel:["ring","spike"],fabric:["strip","knot"]},effect:{type:"dust"}},shod:{name:"Castle Shovel",mood:"plain",params:{head:"shod",width:8,length:18,handle:34,wrap:9,shaft:"straight",grip:"cord",pommel:"knob",blade:"black",metal:"dark",wood:"oak",leather:"tan"},vary:{width:[6,9],length:[16,20],handle:[30,42],shaft:["turned","curved"],grip:["leather","wood"],fabric:["strip","knot"]},effect:{type:"embers"}},scapula:{name:"Bone Shovel",mood:"rough",params:{head:"scapula",width:7,length:16,handle:30,wrap:8,shaft:"branch",grip:"fur",pommel:"none",wood:"driftwood",leather:"brown",cloth:"red",fabric:"strip"},vary:{width:[6,9],length:[14,19],handle:[26,36],shaft:["bone"],grip:["cord","cloth"],fabric:["knot","none"]},effect:{type:"dust"}},leaf:{name:"Leaf Shovel",mood:"magic",params:{head:"leaf",width:7,length:17,handle:32,wrap:8,shaft:"branch",grip:"cloth",pommel:"none",blade:"jade",wood:"walnut",cloth:"green",metal:"gold",gem:"emerald"},vary:{width:[6,9],length:[15,21],handle:[28,40],shaft:["curved"],grip:["cord","wood"],fabric:["knot","ribbon"]},colors:{blade:["jade","jade","crimson","gold","violet"]},effect:{type:"petals"}},crystal:{name:"Crystal Shovel",mood:"magic",params:{head:"crystal",width:7,length:16,handle:30,wrap:9,shaft:"rod",grip:"leather",pommel:"spike",stone:"granite",metal:"silver",leather:"white",gem:"sapphire"},vary:{width:[6,9],length:[14,20],handle:[26,38],shaft:["branch","straight"],grip:["cloth"],pommel:["ring","ball"],fabric:["strip"]},colors:{stone:["obsidian","slate","granite"]},effect:{type:"sparkle"}},hand:{name:"Bone Hand",mood:"rough",params:{head:"hand",width:7,length:16,handle:32,wrap:9,shaft:"bone",grip:"cloth",pommel:"skull",metal:"gold",cloth:"purple",leather:"black",fabric:"strip",gem:"emerald"},vary:{width:[6,8],length:[14,19],handle:[27,40],shaft:["branch","rod"],grip:["cord","fur"],pommel:["knob"],fabric:["knot"]},effect:{type:"smoke"}},shell:{name:"Sea Shell Shovel",mood:"royal",params:{head:"shell",width:8,length:16,handle:34,wrap:9,shaft:"rod",grip:"cord",pommel:"ball",blade:"crimson",metal:"gold",leather:"teal",cloth:"teal",fabric:"beads",gem:"moonstone"},vary:{width:[7,9],length:[14,19],handle:[28,42],shaft:["turned","curved"],grip:["cloth","leather"],pommel:["ring"],fabric:["ribbon"]},colors:{blade:["crimson","jade","gold","violet","bright"]},effect:{type:"bubbles"}},spear:{name:"Leaf Spear",mood:"noble",params:{head:"spear",width:7,length:17,handle:56,low:16,wrap:12,shaft:"straight",grip:"leather",pommel:"spike",blade:"steel",metal:"gold",wood:"ash",leather:"red",cloth:"red",fabric:"tassel"},vary:{width:[5,9],length:[14,22],handle:[44,64],low:[10,20],shaft:["turned","joined"],grip:["cord","cloth"],pommel:["ball"],fabric:["ribbon","strip"]},effect:{type:"glint"}},trident:{name:"Trident",mood:"magic",params:{head:"trident",width:7,length:17,handle:52,low:14,wrap:12,shaft:"rod",grip:"cord",pommel:"spike",blade:"jade",metal:"gold",leather:"teal",cloth:"blue",gem:"turquoise"},vary:{width:[6,9],length:[14,20],handle:[44,60],low:[8,18],shaft:["joined","turned"],grip:["leather"],pommel:["ball","ring"],fabric:["ribbon","knot"]},effect:{type:"shimmer"}},partisan:{name:"Royal Partisan",mood:"royal",params:{head:"partisan",width:8,length:17,handle:52,low:14,wrap:11,shaft:"turned",grip:"cloth",pommel:"ball",blade:"bright",metal:"gold",wood:"ebony",cloth:"purple",fabric:"ribbon",gem:"amethyst"},vary:{width:[6,9],length:[15,21],handle:[44,60],low:[8,18],shaft:["straight","rod"],grip:["leather","cord"],pommel:["spike"],fabric:["tassel"]},effect:{type:"sparkle"}},glaive:{name:"Glaive",mood:"noble",params:{head:"glaive",width:7,length:18,handle:52,low:14,wrap:13,shaft:"straight",grip:"cord",pommel:"block",blade:"blued",metal:"silver",wood:"cherry",leather:"black",cloth:"red",fabric:"tassel",gem:"ruby"},vary:{width:[6,9],length:[15,22],handle:[42,60],low:[8,18],shaft:["joined","rod"],grip:["leather","cloth"],pommel:["ring","spike"],fabric:["strip"]},effect:{type:"embers"}}},hoe:{harvest:{name:"Harvest Hoe",params:{head:"round"},vary:{head:["round","square","pointed","fork"],width:[7,12],blade2:[9,14],reach:[8,11],back:["spike","knob","none"],collars:[0,2],pommel:["ball","block"],fabric:["ribbon"]},effect:{type:"petals",color:"#8fd04e"}},field:{name:"Field Hoe",mood:"plain",params:{head:"field",width:10,blade2:10,reach:10,handle:42,wrap:9,shaft:"straight",grip:"wood",pommel:"none",blade:"steel",metal:"steel",wood:"ash",gem:"none"},vary:{width:[8,12],blade2:[9,13],reach:[8,11],handle:[36,50],shaft:["curved"],grip:["cloth","cord"],pommel:["knob"],fabric:["strip"]},effect:{type:"dust"}},claw:{name:"Garden Claw",mood:"plain",params:{head:"claw",reach:10,blade2:12,handle:36,wrap:11,shaft:"straight",grip:"cord",pommel:"ring",blade:"black",metal:"copper",wood:"birch",leather:"green",gem:"none"},vary:{reach:[8,11],blade2:[9,14],handle:[30,44],shaft:["joined","turned"],grip:["leather","cloth"],pommel:["ball","knob"],fabric:["strip","knot"]},effect:{type:"motes"}},antler:{name:"Antler Hoe",mood:"rough",params:{head:"antler",reach:9,blade2:12,handle:32,wrap:9,shaft:"branch",grip:"fur",pommel:"none",wood:"oak",leather:"tan",cloth:"orange",fabric:"strip",gem:"none"},vary:{reach:[8,11],blade2:[10,14],handle:[28,38],shaft:["bone","curved"],grip:["cord","wood"],fabric:["knot","none"]},effect:{type:"motes"}},moon:{name:"Sun and Moon Hoe",mood:"royal",params:{head:"moon",width:9,reach:10,handle:40,wrap:10,shaft:"turned",grip:"leather",pommel:"ball",blade:"bright",metal:"gold",wood:"ebony",leather:"blue",cloth:"gold",fabric:"tassel",gem:"amber"},vary:{width:[8,11],reach:[9,11],handle:[34,46],shaft:["rod","joined"],grip:["cloth"],pommel:["spike","ring"],fabric:["ribbon"]},effect:{type:"sparkle"}},sprout:{name:"Sprout Hoe",mood:"magic",params:{head:"sprout",width:10,reach:9,blade2:13,handle:34,wrap:8,shaft:"branch",grip:"cloth",pommel:"none",blade:"jade",wood:"walnut",cloth:"green",gem:"rose"},vary:{width:[8,12],reach:[8,11],blade2:[11,14],handle:[30,40],shaft:["curved"],grip:["cord","wood"],fabric:["knot","ribbon"]},colors:{blade:["jade","jade","crimson","gold","violet"]},effect:{type:"petals"}},scythe:{name:"Farm Scythe",mood:"plain",params:{head:"scythe",reach:10,handle:60,low:10,wrap:10,shaft:"curved",grip:"cloth",pommel:"knob",blade:"steel",metal:"dark",wood:"oak",cloth:"linen",gem:"none"},vary:{reach:[9,11],handle:[50,68],low:[6,16],shaft:["straight"],grip:["cord","leather"],pommel:["none"],fabric:["strip"]},effect:{type:"glint"}},reaper:{name:"Reaper Scythe",mood:"magic",params:{head:"reaper",reach:11,handle:62,low:12,wrap:12,shaft:"branch",grip:"cloth",pommel:"spike",blade:"black",metal:"dark",wood:"ebony",cloth:"black",fabric:"strip",gem:"amethyst",runes:"glow"},vary:{reach:[9,11],handle:[52,70],low:[8,18],shaft:["curved","bone"],grip:["leather","cord"],pommel:["none"],fabric:["strip","ribbon"]},colors:{blade:["black","black","crimson","violet","blued"],cloth:["black","red","purple"]},effect:{type:"smoke"}},shardscythe:{name:"Crystal Scythe",mood:"magic",params:{head:"shardscythe",reach:10,handle:58,low:12,wrap:10,shaft:"rod",grip:"leather",pommel:"spike",stone:"obsidian",metal:"silver",leather:"purple",cloth:"white",fabric:"ribbon",gem:"turquoise"},vary:{reach:[9,11],handle:[48,66],low:[8,18],shaft:["branch","joined"],grip:["cloth"],pommel:["ball","ring"],fabric:["tassel"]},colors:{stone:["obsidian","slate","granite"]},effect:{type:"sparkle"}},ribscythe:{name:"Bone Scythe",mood:"rough",params:{head:"ribscythe",reach:10,handle:58,low:10,wrap:11,shaft:"bone",grip:"fur",pommel:"knob",leather:"black",cloth:"red",fabric:"strip",gem:"ruby"},vary:{gem:["ruby"],reach:[9,11],handle:[48,66],low:[6,16],grip:["cloth","leather"],fabric:["knot","none"]},effect:{type:"embers"}}}},VM=["sparkle","embers","motes","dust","smoke","frost","petals","glint","shimmer","flame","bubbles","arcs","drips","hearts","notes","butterflies","orbit","comets"],zs=(...n)=>[...n,...VM.filter(e=>!n.includes(e))],qr={sword:zs("sparkle","flame","frost","shimmer","arcs"),mace:zs("embers","orbit","arcs","motes"),pickaxe:zs("motes","embers","sparkle","arcs"),axe:zs("flame","embers","drips","frost"),shovel:zs("glint","bubbles","dust","comets"),hoe:zs("petals","butterflies","motes","bubbles")},qi=n=>Object.fromEntries(ii[n].map(e=>[e.id,e.def])),dm={ruby:{metal:["gold","silver","dark","bronze"],leather:["black","red","oxblood","white","brown"],wood:["ebony","cherry","walnut","ash"],blade:["black","blued","steel","bright","damask","crimson","gold"],cloth:["red","black","white","gold"]},rose:{metal:["rose","silver","gold","dark"],leather:["white","black","purple","oxblood","teal"],wood:["birch","ebony","driftwood","cherry"],blade:["bright","black","violet","steel","frost","damask"],cloth:["pink","white","purple","black"]},amber:{metal:["dark","copper","bronze","gold","steel"],leather:["brown","tan","oxblood","black","blue","teal"],wood:["walnut","ebony","oak","birch"],blade:["black","damask","blued","bronze","steel","jade"],cloth:["orange","red","blue","linen"]},emerald:{metal:["gold","bronze","brass","silver","copper"],leather:["green","brown","black","tan","teal"],wood:["cherry","oak","ebony","ash"],blade:["black","steel","bright","jade","damask","gold"],cloth:["green","linen","gold","red"]},turquoise:{metal:["gold","copper","silver","rose","bronze"],leather:["teal","purple","brown","white","black","tan"],wood:["driftwood","birch","walnut","cherry"],blade:["blued","frost","bright","steel","black","damask"],cloth:["blue","orange","white","purple"]},sapphire:{metal:["silver","gold","steel","brass","copper"],leather:["blue","black","white","brown","oxblood"],wood:["ebony","driftwood","birch","walnut"],blade:["blued","bright","frost","steel","damask","gold"],cloth:["blue","white","red","gold"]},amethyst:{metal:["gold","silver","dark","rose","copper"],leather:["purple","black","white","teal","oxblood"],wood:["ebony","driftwood","birch","walnut"],blade:["violet","black","blued","bright","damask","steel"],cloth:["purple","pink","gold","black"]},moonstone:{metal:["silver","steel","dark","gold","rose"],leather:["white","blue","black","purple","brown"],wood:["birch","driftwood","ebony","ash"],blade:["frost","bright","black","blued","steel","violet"],cloth:["white","blue","purple","red"]}},vc={plain:{metal:["steel","dark","bronze","copper"],leather:["brown","tan","black","oxblood","green","blue"],wood:["oak","ash","walnut","birch","cherry"],blade:["steel","black","damask","bronze","blued"],cloth:["linen","red","blue","green","orange"]},rough:{metal:["dark","copper","bronze"],leather:["brown","tan","oxblood","black"],wood:["driftwood","oak","walnut","ebony"],blade:["black","bronze","steel"],cloth:["red","linen","orange","blue","green"]}},HM={gold:["gold","bronze"],brass:["gold","bronze"],bronze:["bronze","gold"],copper:["bronze"],silver:["bright"],steel:["steel"],dark:["black"],rose:[]},WM={pink:["teal","white","lilac","yellow"],teal:["orange","pink","white","yellow"],red:["white","yellow","teal"],yellow:["blue","red","teal","lilac"],blue:["yellow","white","orange","red"],green:["yellow","white","orange"],orange:["blue","teal","white"],white:["red","blue","teal","orange","green"],lilac:["yellow","teal","white","orange"]};function Du(n,e){let t=ri[n]||{classic:{params:{}}},i=e.pick(Object.keys(t)),r=t[i],s={...r.vary},a={...qi(n),...r.params},o=Object.fromEntries(ii[n].map(v=>[v.id,v])),l=e.fork("shape"),c=e.fork("colors"),u=e.fork("effect");for(let v of ii[n]){let b=s[v.id];v.kind==="number"&&v.id!=="shuffle"?b?a[v.id]=l.int(b[0],b[1]):v.id!=="gemSize"&&v.id!=="count"&&l.chance(.6)&&(a[v.id]=Math.max(v.min,Math.min(v.max,a[v.id]+l.int(-1,1)*v.step))):v.kind==="pick"&&b?a[v.id]=l.chance(.45)?a[v.id]:l.pick(b):v.kind==="flag"&&b&&(a[v.id]=l.chance(b))}let h=(v,b,y=[])=>{o[v]&&l.chance(b)&&(a[v]=l.pick(o[v].list.filter(C=>!y.includes(C))))},d=r.mood==="rough";h("pommel",.5,["none"]),s.grip?.fixed||h("grip",.5),h("fabric",.45,["none"]),h("neck",.4,["none"]),h("finish",.35,["plain"]),h("gemMount",.4,["none"]),n==="sword"&&(h("hilt",.35),h("wing",.4)),a.neck!=="none"&&o.collars&&(a.collars=0),o.shuffle&&(a.shuffle=l.int(1,999)),o.count&&(a.count=l.int(1,o.count.max)),o.gemSize&&(a.gemSize=l.pick([-1,0,0,0,1]),a.cut=l.weighted(o.cut.list.map((v,b)=>[v,o.cut.like[b]]))),o.runes&&a.runes!=="none"&&!s.runes&&(a.runes=l.weighted([["glow",6],["inlay",2],["none",2]])),o.runeSet&&(a.runeSet=l.pick(["letters","marks","sky"]));let f=a.gem==="none"&&!l.chance(.2),p=Object.keys(dm),x=c.pick(p),m=r.mood||"noble",g=f&&vc[m]||vc[m]&&c.chance(.5)?vc[m]:dm[x],_=r.colors||{},M=(v,b,y=[])=>{if(o[v]?.kind!=="color")return;let C=(_[v]||g[b]||o[v].list).filter(I=>o[v].list.includes(I)),A=C.filter(I=>!y.includes(I));(A.length||C.length)&&(a[v]=c.pick(A.length?A:C))};o.gem&&(a.gem=f?"none":x),M("metal","metal"),M("blade","blade",HM[a.metal]),M("leather","leather"),M("wood","wood"),M("cloth","cloth"),M("stone","stone"),M("paint","paint"),o.paint2&&(a.paint2=c.pick(WM[a.paint]||o.paint2.list)),o.runeColor&&(a.runeColor=c.chance(.75)?"gem":c.pick(p));let S=r.effect?[r.effect.type,r.effect.type,r.effect.type,...qr[n]]:qr[n],w=u.pick(S);return{style:i,params:a,effect:{...r.effect?.type===w?r.effect:{},type:w,strength:+((r.effect?.type===w&&r.effect.strength||1)*u.range(.8,1.2)).toFixed(2)}}}var WE=new Uint32Array(256).map((n,e)=>{for(let t=0;t<8;t++)e=e&1?3988292384^e>>>1:e>>>1;return e>>>0});var fm={namespace:"tools_and_weapons",title:"Tools and Weapons",items:[{id:"rune_sword",name:"Rune Sword",base:"diamond_sword",type:"sword",seed:"A1",effect:{type:"sparkle"}},{id:"dwarven_pickaxe",name:"Dwarven Pickaxe",base:"diamond_pickaxe",type:"pickaxe",seed:"A1",effect:{type:"motes"}},{id:"battle_axe",name:"Battle Axe",base:"diamond_axe",type:"axe",seed:"A1",effect:{type:"flame"}},{id:"digging_shovel",name:"Digging Shovel",base:"diamond_shovel",type:"shovel",seed:"A1",effect:{type:"glint"}},{id:"harvest_hoe",name:"Harvest Hoe",base:"diamond_hoe",type:"hoe",seed:"A1",effect:{type:"petals",color:"#8fd04e"}}]};var pm={stamp:"008b786e21f3526fc792c8b5b5d2e95e6d93ffbc",uses:{sword:{rune:["form","length","width","barbs","build","hilt","guard","rise","wing","grip","grip2","pommel","blade","metal","leather","worn","fabric","neck","finish","gem","cut","gemMount","gemSize","runes","runeSet","count","letters","shuffle","runeColor"],knight:["form","length","width","build","hilt","guard","rise","grip","grip2","pommel","blade","metal","leather","worn","fabric","neck","finish","gem","cut","gemMount","gemSize","runes","runeSet","count","letters","shuffle","runeColor"],claymore:["form","length","width","build","hilt","guard","rise","grip","grip2","pommel","blade","metal","leather","worn","fabric","neck","finish","gem","cut","gemMount","gemSize","runes","runeSet","count","letters","shuffle","runeColor"],viking:["form","length","width","build","hilt","guard","grip","grip2","pommel","blade","metal","leather","worn","fabric","neck","finish","gem","cut","gemMount","gemSize","runes","runeSet","count","letters","shuffle","runeColor"],katana:["form","length","width","bend","build","hilt","grip","grip2","pommel","blade","metal","leather","fabric","neck","finish","gem","cut","gemMount","gemSize"],scimitar:["form","length","width","bend","build","hilt","guard","grip","grip2","pommel","blade","metal","leather","worn","fabric","neck","finish","gem","cut","gemMount","gemSize","runes","runeSet","count","letters","shuffle","runeColor"],rapier:["form","length","width","build","hilt","guard","grip","grip2","pommel","blade","metal","leather","fabric","neck","finish","gem"],flamberge:["form","length","width","build","hilt","guard","rise","grip","grip2","pommel","blade","metal","leather","worn","fabric","neck","finish","gem","cut","gemMount","gemSize","runes","runeSet","count","letters","shuffle","runeColor"],falchion:["form","length","width","build","hilt","guard","rise","grip","grip2","pommel","blade","metal","leather","worn","fabric","neck","finish","gem"],twin:["form","length","width","build","hilt","guard","rise","wing","grip","grip2","pommel","blade","metal","leather","worn","fabric","neck","finish","gem","cut","gemMount","gemSize","runes","runeSet","count","letters","shuffle","runeColor"],broken:["form","length","width","build","hilt","guard","rise","grip","grip2","pommel","blade","metal","worn","fabric","cloth","sway","neck","finish","gem","cut","gemMount","gemSize","runes","runeSet","count","letters","shuffle","runeColor"],crystal:["form","length","width","build","hilt","guard","grip","grip2","pommel","metal","leather","fabric","neck","finish","gem","cut","gemMount","gemSize"],sawbone:["form","length","width","build","hilt","guard","grip","grip2","pommel","metal","leather","wood","worn","fabric","cloth","sway","neck","finish","gem"],headsman:["form","length","width","build","hilt","guard","rise","grip","grip2","pommel","blade","metal","leather","worn","fabric","neck","finish","gem","runes","runeSet","count","letters","shuffle"],toothed:["form","length","width","build","hilt","guard","grip","grip2","pommel","metal","leather","wood","stone","worn","fabric","cloth","sway","neck","finish","gem","runes","runeSet","count","letters","shuffle","runeColor"],khopesh:["form","length","width","build","hilt","guard","grip","grip2","pommel","blade","metal","worn","fabric","cloth","neck","finish","gem","cut","gemMount","gemSize"],gladius:["form","length","width","build","hilt","guard","grip","grip2","pommel","blade","metal","leather","wood","fabric","neck","finish","gem","cut","gemMount","gemSize","runes","runeSet","count","letters","shuffle","runeColor"]},pickaxe:{dwarven:["head","bend","arm","point","back","handle","wrap","collars","cap","pommel","blade","metal","gem","cut","gemMount","gemSize","wood","shaft","grip","leather","worn","low","fabric","neck","finish","runes","runeSet","count","letters","shuffle","runeColor"],classic:["head","point","handle","wrap","pommel","blade","gem","wood","shaft","grip","low","fabric","neck","finish"],mattock:["head","handle","wrap","pommel","blade","metal","gem","wood","shaft","grip","leather","worn","low","fabric","neck","finish"],ice:["head","handle","wrap","pommel","blade","metal","gem","wood","shaft","grip","leather","worn","low","fabric","cloth","sway","neck","finish"],flint:["head","handle","wrap","pommel","gem","stone","wood","shaft","grip","leather","worn","low","fabric","cloth","sway","neck","finish"],hammer:["head","handle","wrap","pommel","blade","metal","gem","wood","shaft","grip","worn","low","fabric","cloth","neck","finish"],crystal:["head","point","handle","wrap","pommel","gem","stone","wood","shaft","grip","worn","low","fabric","cloth","neck","finish"],horn:["head","handle","wrap","pommel","gem","shaft","grip","leather","worn","low","fabric","cloth","sway","neck","finish"],drill:["head","point","handle","wrap","pommel","blade","metal","gem","cut","gemMount","gemSize","wood","shaft","grip","leather","worn","low","fabric","neck","finish"],anchor:["head","handle","wrap","pommel","blade","metal","gem","wood","shaft","grip","leather","worn","low","fabric","cloth","sway","neck","finish"],talon:["head","handle","wrap","pommel","metal","gem","wood","shaft","grip","leather","worn","low","fabric","cloth","sway","neck","finish"],star:["head","point","handle","wrap","pommel","blade","metal","gem","cut","gemMount","gemSize","wood","shaft","grip","worn","low","fabric","cloth","sway","neck","finish"],raven:["head","handle","wrap","pommel","blade","metal","gem","wood","shaft","grip","leather","worn","low","fabric","cloth","sway","neck","finish"]},axe:{battle:["head","back","reach","tall","handle","wrap","collars","cap","pommel","blade","metal","gem","cut","gemMount","gemSize","wood","shaft","grip","leather","worn","low","fabric","neck","finish","runes","runeSet","count","letters","shuffle","runeColor"],felling:["head","handle","wrap","pommel","blade","gem","wood","shaft","grip","low","fabric","neck","finish"],hook:["head","handle","wrap","pommel","blade","metal","gem","cut","gemMount","gemSize","wood","shaft","grip","leather","worn","low","fabric","cloth","sway","neck","finish","runes","runeSet","count","letters","shuffle","runeColor"],fire:["head","handle","wrap","pommel","blade","metal","paint","gem","wood","shaft","grip","leather","worn","low","fabric","neck","finish"],stone:["head","handle","wrap","pommel","gem","stone","wood","shaft","grip","leather","worn","low","fabric","cloth","sway","neck","finish"],moon:["head","handle","wrap","pommel","blade","metal","gem","wood","shaft","grip","leather","worn","low","fabric","cloth","sway","neck","finish"],jaw:["head","handle","wrap","pommel","gem","shaft","grip","leather","worn","low","fabric","neck","finish"],crystal:["head","handle","wrap","pommel","metal","gem","stone","wood","shaft","grip","worn","low","fabric","cloth","neck","finish"],cleaver:["head","handle","wrap","pommel","blade","metal","gem","wood","shaft","grip","worn","low","fabric","cloth","neck","finish","runes","runeSet","count","letters","shuffle","runeColor"],maul:["head","reach","tall","handle","wrap","pommel","blade","metal","gem","wood","shaft","grip","leather","worn","low","fabric","neck","finish","runes","runeSet","count","letters","shuffle","runeColor"],spiked:["head","reach","tall","handle","wrap","pommel","blade","metal","gem","shaft","grip","leather","worn","low","fabric","cloth","sway","neck","finish"],runestone:["head","reach","tall","handle","wrap","pommel","metal","gem","stone","wood","shaft","grip","leather","worn","low","fabric","neck","finish","runes","runeSet","count","letters","shuffle","runeColor"],mallet:["head","reach","tall","handle","wrap","pommel","metal","gem","wood","shaft","grip","worn","low","fabric","cloth","neck","finish"],barrel:["head","reach","tall","handle","wrap","pommel","metal","gem","wood","shaft","grip","leather","worn","low","fabric","cloth","sway","neck","finish"]},shovel:{digging:["head","width","length","fold","step","wear","handle","end","band","paint","paint2","wood","gem","grip","fabric","finish"],spade:["head","width","length","fold","step","wear","handle","end","band","paint","paint2","metal","wood","gem","grip","leather","worn","fabric","finish"],snow:["head","width","length","handle","wrap","pommel","blade","paint","wood","gem","shaft","grip","worn","low","fabric","cloth","neck","finish"],trench:["head","width","length","handle","wrap","pommel","blade","paint","metal","wood","gem","shaft","grip","worn","low","fabric","cloth","neck","finish"],shod:["head","width","length","handle","wrap","pommel","blade","wood","gem","shaft","grip","leather","worn","low","fabric","neck","finish"],scapula:["head","width","length","handle","wrap","pommel","wood","gem","shaft","grip","leather","worn","low","fabric","cloth","sway","neck","finish"],leaf:["head","width","length","handle","wrap","pommel","blade","wood","gem","shaft","grip","worn","low","fabric","cloth","neck","finish"],crystal:["head","width","length","handle","wrap","pommel","metal","stone","gem","shaft","grip","leather","worn","low","fabric","neck","finish"],hand:["head","width","length","handle","wrap","pommel","metal","gem","cut","gemMount","gemSize","shaft","grip","worn","low","fabric","cloth","sway","neck","finish"],shell:["head","width","length","handle","wrap","pommel","blade","metal","gem","cut","gemMount","gemSize","shaft","grip","leather","worn","low","fabric","cloth","sway","neck","finish"],spear:["head","width","length","handle","wrap","pommel","blade","metal","wood","gem","shaft","grip","leather","worn","low","fabric","cloth","sway","neck","finish"],trident:["head","width","length","handle","wrap","pommel","blade","metal","gem","cut","gemMount","gemSize","shaft","grip","leather","worn","low","fabric","neck","finish"],partisan:["head","width","length","handle","wrap","pommel","blade","metal","wood","gem","cut","gemMount","gemSize","shaft","grip","worn","low","fabric","cloth","sway","neck","finish"],glaive:["head","width","length","handle","wrap","pommel","blade","metal","wood","gem","cut","gemMount","gemSize","shaft","grip","leather","worn","low","fabric","cloth","sway","neck","finish"]},mace:{flanged:["head","size","handle","wrap","pommel","blade","metal","gem","shaft","grip","leather","worn","low","fabric","neck","finish"],star:["head","size","handle","wrap","pommel","blade","metal","wood","gem","shaft","grip","leather","worn","low","fabric","neck","finish"],flail:["head","size","links","handle","wrap","pommel","blade","metal","wood","gem","shaft","grip","leather","worn","low","fabric","sway","neck","finish"],studded:["head","size","handle","wrap","pommel","blade","metal","wood","gem","shaft","grip","worn","low","fabric","cloth","neck","finish"],bat:["head","size","handle","wrap","pommel","metal","wood","gem","shaft","grip","worn","low","fabric","cloth","neck","finish"],burl:["head","size","handle","wrap","pommel","stone","wood","gem","shaft","grip","leather","worn","low","fabric","neck","finish"],bone:["head","size","handle","wrap","pommel","gem","shaft","grip","leather","worn","low","fabric","cloth","neck","finish"],sceptre:["head","size","handle","wrap","pommel","metal","gem","shaft","grip","leather","worn","low","fabric","cloth","sway","neck","finish"]},hoe:{harvest:["head","width","blade2","angle","reach","back","handle","wrap","collars","cap","pommel","blade","metal","gem","cut","gemMount","gemSize","wood","shaft","grip","leather","worn","low","fabric","neck","finish","runes","runeSet","letters","shuffle","runeColor"],field:["head","width","blade2","reach","handle","wrap","pommel","blade","gem","wood","shaft","grip","low","fabric","neck","finish"],claw:["head","blade2","reach","handle","wrap","pommel","blade","metal","gem","wood","shaft","grip","leather","worn","low","fabric","neck","finish"],antler:["head","blade2","reach","handle","wrap","pommel","gem","wood","shaft","grip","leather","worn","low","fabric","cloth","sway","neck","finish"],moon:["head","width","reach","handle","wrap","pommel","blade","metal","gem","cut","gemMount","gemSize","wood","shaft","grip","leather","worn","low","fabric","cloth","sway","neck","finish"],sprout:["head","width","blade2","reach","handle","wrap","pommel","blade","gem","wood","shaft","grip","worn","low","fabric","cloth","neck","finish"],scythe:["head","reach","handle","wrap","pommel","blade","metal","gem","wood","shaft","grip","worn","low","fabric","cloth","neck","finish"],reaper:["head","reach","handle","wrap","pommel","blade","metal","gem","wood","shaft","grip","worn","low","fabric","cloth","sway","neck","finish","runes","runeSet","letters","shuffle","runeColor"],shardscythe:["head","reach","handle","wrap","pommel","metal","gem","stone","shaft","grip","leather","worn","low","fabric","cloth","sway","neck","finish"],ribscythe:["head","reach","handle","wrap","pommel","gem","cut","gemMount","gemSize","shaft","grip","leather","worn","low","fabric","cloth","sway","neck","finish"]}}};var Yi=n=>ri[n]||{},si=n=>{let e=Object.values(Yi(n)),t=qi(n);return e.length?ii[n].find(i=>i.kind==="pick"&&new Set(e.map(r=>r.params[i.id]??t[i.id])).size===e.length)?.id:null},Sc=(n,e)=>({...qi(n),...Yi(n)[e].params}),Ci=(n,e)=>{let t=si(n),i=Yi(n),r=Object.keys(i);return t&&r.find(s=>Sc(n,s)[t]===e.params[t])||(i[e.style]?e.style:void 0)};var mm=(n,e)=>pm.uses[n]?.[e],gm=(n,e)=>{let t=Cs.indexOf(n);return mc[e]?mc[e][0][t][2]:Rs[t][2]},YM=n=>n[0].toUpperCase()+n.slice(1),$M=n=>"#"+n.map(e=>Math.round(e).toString(16).padStart(2,"0")).join(""),ZM=n=>ur[n]?n:ur[n.replace(/\d+$/,"")]?n.replace(/\d+$/,""):null,JM=(n,e)=>{let t=ZM(n.id)||Object.keys(ur).find(i=>n.list.filter(r=>ur[i][r]).length>2);return t&&ur[t][e]?$M(se(t,e).C[5]):null},Mr=Object.entries(ii).map(([n,e])=>({id:n,name:YM(n),controls:e.map(t=>t.kind==="color"?{...t,colors:Object.fromEntries(t.list.map(i=>[i,JM(t,i)]))}:t),ready:[...fm.items.filter(t=>t.type===n).map(t=>({style:Object.keys(ri[n]||{}).find(i=>ri[n][i].name===t.name),...t,params:{...ri[n]?.[t.style]?.params,...t.params}})),...Object.entries(ri[n]||{}).map(([t,i])=>({type:n,style:t,name:i.name,seed:"A1",params:i.params,effect:i.effect}))].filter((t,i,r)=>r.findIndex(s=>s.name===t.name)===i)})),$i=n=>Mr.find(e=>e.id===n);var KM=(n,e)=>({seed:e,made:n.seed,style:n.style,params:{...qi(n.type),...n.params},effect:{type:"none",strength:1,time:2,color:null,...n.effect}});function Ga(n,e,t={}){let i=t.params||{},r=$i(n).ready.find(l=>l.name.toLowerCase()===e.toLowerCase());if(r){let l=KM(r,r.name);return{...l,made:t.made||l.made,params:{...l.params,...i},effect:t.effect||l.effect}}let s=[si(n),"gem","paint"].filter(l=>l&&i[l]!==void 0),a=l=>(!t.style||l.style===t.style)&&s.every(c=>l.params[c]===i[c]),o;for(let l=0;l<3e3;l++){let c=Du(n,new gr(`${n}|${e}${l?"|"+l:""}`));if(a(c)){o=c;break}(!o||t.style&&o.style!==t.style&&c.style===t.style)&&(o=c)}return{seed:e,made:t.made||e,style:o.style,params:{...o.params,...i},effect:t.effect||{strength:1,time:2,color:null,...o.effect}}}var Nu=n=>["sword","pickaxe","axe","shovel","hoe"].includes(n)?n:"sword",bm=[["diamond","Diamond"],["netherite","Netherite"],["iron","Iron"],["golden","Golden"],["stone","Stone"],["wooden","Wooden"]],_m={particles:!0,density:8,shade:1,glow:1,tint:null,breathe:1,pace:8},xm=/^#[0-9a-f]{6}$/i,Yr=(n,e,t,i)=>typeof n=="number"&&Number.isFinite(n)?Math.min(t,Math.max(e,n)):i,ku=(n,e)=>typeof n=="string"&&n?n.slice(0,40):e;function jM(n,e){return n.kind==="number"?Yr(e,n.min,n.max,n.def):n.kind==="flag"?typeof e=="boolean"?e:n.def:n.kind==="letters"?typeof e=="string"?[...new Set(e)].filter(t=>n.list.includes(t)).slice(0,n.most).join(""):n.def:n.list.includes(e)?e:n.def}function wc(n){if(!n||!ii[n.t])return null;let e=n.params||{},t=n.effect||{},i=n.look||{},r=qi(n.t);return{t:n.t,name:ku(n.name,""),seed:ku(n.seed,"A1"),made:ku(n.made,"A1"),style:ri[n.t][n.style]?n.style:void 0,params:{...r,...Object.fromEntries(ii[n.t].map(s=>[s.id,jM(s,e[s.id])]))},effect:{type:Is.includes(t.type)?t.type:"none",strength:Yr(t.strength,.4,2,1),time:Math.round(Yr(t.time,1,5,2)),color:xm.test(t.color||"")?t.color:null},look:{particles:i.particles!==!1,density:i.density===16?16:8,shade:Yr(i.shade,0,2,1),glow:Yr(i.glow,0,2,1),tint:xm.test(i.tint||"")?i.tint:null,breathe:Yr(i.breathe,0,2,1),pace:Math.round(Yr(i.pace,2,13,8))}}}var Qu=document.currentScript.src.replace(/[^/]*$/,""),Jr=window.PackShack,QM=document.querySelector("#bench"),Pm="grug.packshack.tools.v1",He=(n,e={},...t)=>{let i=document.createElement(n);for(let[r,s]of Object.entries(e))r==="class"?i.className=s:r.startsWith("on")?i.addEventListener(r.slice(2),s):s===!0?i.setAttribute(r,""):s!==!1&&s!==void 0&&i.setAttribute(r,s);return i.append(...t),i},Bn=n=>{let e=document.createElement("template");return e.innerHTML=window.GRUG.icon(n),e.content.firstChild},Im=n=>n[0].toUpperCase()+n.slice(1),dn=(n,e,t,...i)=>He("button",{type:"button",class:n,onclick:e,...t},...i),Ii=(n,e,t,i={})=>dn("tm-ic",t,{title:e,"aria-label":e,"data-f":e,...i},Bn(n)),oi=n=>({"aria-pressed":String(!!n)}),ed={sword:"sword",pickaxe:"pickaxe",axe:"axe",shovel:"shovel",mace:"sledgehammer",hoe:"sprout"},Lm=[["free","Tool","cube"],["body","Player","person_body"],["hand","First person","eye"],["slot","Slot","grid_fine"]],O={kind:"sword",tools:{},look:{..._m},locks:{},tab:"Design",at:null,edit:!1,slot:null,night:!1,view:"free"},Va=[],ev=n=>Ga(n,$i(n).ready[0].name),td=n=>({seed:n.seed,made:n.made,style:n.style,params:n.params,effect:n.effect});try{let n=JSON.parse(localStorage.getItem(Pm));if(n&&$i(n.kind)){O.kind=n.kind;for(let e of Mr){let t=wc({t:e.id,look:n.look,...n.tools?.[e.id]});n.tools?.[e.id]&&t&&(O.tools[e.id]=td(t),O.look=t.look)}O.locks=n.locks&&typeof n.locks=="object"?n.locks:{},O.night=!!n.night,Lm.some(e=>e[0]===n.view)&&(O.view=n.view),O.at=typeof n.at=="string"?n.at:null,O.edit=!!n.edit}}catch{}for(let n of Mr)O.tools[n.id]||=ev(n.id);var Sr=()=>{try{localStorage.setItem(Pm,JSON.stringify({kind:O.kind,tools:O.tools,look:O.look,locks:O.locks,night:O.night,view:O.view,at:O.at,edit:O.edit}))}catch{}},$t=()=>O.tools[O.kind],Dm=(n,e)=>Yi(n)[Ci(n,e)]?.name||$i(n).name,Hs=(n=O.kind,e=$t(),t=O.look)=>({t:n,name:Dm(n,e),...td(e),look:{...t}}),Cc=n=>{let e=wc(n);return e&&JSON.stringify([e.t,e.made,Mr.find(t=>t.id===e.t).controls.map(t=>e.params[t.id]),e.effect,e.look])},kc=()=>{let n=Object.keys(O.locks[O.kind]||{}),e=$t(),t=n.flatMap(i=>i==="design"?[si(O.kind)]:i==="runes"?["runes","letters","shuffle"]:[i]).filter(i=>i&&i!=="effect"&&e.params[i]!==void 0);return{...n.includes("design")?{style:Ci(O.kind,e)}:{},params:Object.fromEntries(t.map(i=>[i,e.params[i]])),...n.includes("effect")?{effect:e.effect}:{},...n.includes("runes")?{made:e.made}:{}}},Gs=(n=O.kind)=>bm.map(([e,t])=>[`${e}_${Nu(n)}`,`${t} ${Nu(n)}`]),Zr=()=>Jr.items(),tv=()=>Gs().map(n=>n[0]).find(n=>!Zr()[n])||Gs()[0][0],Wu=n=>Gs().some(e=>e[0]===n),km=()=>O.slot&&Wu(O.slot)?O.slot:O.at||tv(),Xa=()=>{O.at&&(!Zr()[O.at]||!Wu(O.at))&&(O.at=null,O.edit=!1),O.slot&&!Wu(O.slot)&&(O.slot=null)},Pc=()=>{O.at=O.slot=null,O.edit=!1},nd=()=>{O.edit||Pc()};function nv(n){let e=wc(Zr()[n]);return e?(Zi(),O.kind=e.t,O.tools[e.t]=td(e),O.look=e.look,O.at=n,O.edit=!0,O.slot=null,Li[e.t]=null,Ya(),!0):!1}function Uu(){Xa();let n=km(),e=Hs(),t=Zr(),i=n!==O.at&&t[n],r={[n]:e};O.at&&O.at!==n&&(r[O.at]=i||null);let s=!O.at;Jr.put(r,s?i?"Swapped":"Added":"Saved",s&&!!i),O.at=n,O.slot=null,Sr(),Xs(),Nm()}var Ou=new Set;function Nm(){let n=Zr();for(let e of Object.keys(n)){let t=n[e],i=Cc(t);t.pic||!i||Ou.has(i)||(Ou.add(i),Om({pic:t,size:96}).then(r=>{let s=He("canvas",{width:96,height:96});s.getContext("2d").putImageData(new ImageData(new Uint8ClampedArray(r.px.buffer),96,96),0,0);let a=s.toDataURL("image/png");for(let[o,l]of Object.entries(Zr()))Cc(l)===i&&Jr.picture(o,a)},()=>{}).finally(()=>Ou.delete(i)))}}var Ha,Ic=new Map,Lc=[],Ht=null,Vs=null,En=null,Fu=0,Nc=!1,Bu=(n,e)=>{Ht=n,n.n=++Fu,n.uses&&Ic.set(Fu,n.uses),Ha.postMessage({n:Fu,ask:!!n.uses,...e})};function Uc(){if(!Ht)if(Vs){let n=Vs;Vs=null,Bu(n,{item:n.item,draft:Nc})}else if(Lc.length){let n=Lc.shift();Bu(n,n.m)}else En&&!En.sent&&(En.sent=!0,Bu(En,{item:En.item}));Hm(!!Ht&&Ht!==En&&!Ht.m)}function Mm(n,e){let t=Ht;Ht=null,n?t?.no?.(new Error(n)):t?.ok(e),Uc()}function Um(){Ha=new Worker(Qu+"worker.js"),Ha.onmessage=({data:n})=>{if("uses"in n){let e=Ic.get(n.n);return Ic.delete(n.n),e?.(n.uses)}if(!(!Ht||n.n!==Ht.n)){if(n.draft)return Ht.drafted=!0,Ht.ok(n);n.ms&&(Nc=n.ms>380),Mm(n.err,n)}},Ha.onerror=n=>Mm(n.message||"worker")}Um();var iv=()=>{Nc&&Ht&&!Ht.m&&(Ht===En||Ht.drafted)&&(Ha.terminate(),Ic.clear(),Ht=null,Um())},Om=n=>new Promise((e,t)=>{Lc.push({m:n,ok:e,no:t}),Uc()}),Dc=()=>Array.from(crypto.getRandomValues(new Uint8Array(5)),n=>"ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[n%32]).join(""),Fm=()=>JSON.stringify([O.kind,O.look,O.locks[O.kind],kc(),Ci(O.kind,$t())]);function ci(){Sr(),iv(),En=null;let n=O.kind,e=$t();Vs={item:Hs(),uses:t=>{O.tools[n]===e&&Vm(n,t)},ok:t=>{O.kind===n&&(rd(t),!t.draft&&!Vs&&qa())},no:()=>Jr.say("That one didn't work")},Uc(),Xs()}var Bm=()=>{let n=kc(),e=Ci(O.kind,$t()),t;for(let i=0;i<9&&(t=Ga(O.kind,Dc(),n),!(O.locks[O.kind]?.design||Ci(O.kind,t)!==e));i++);return t};function qa(){let n=Bm(),e=O.kind,t=En={mark:Fm(),t:n,item:Hs(e,n),uses:i=>{t.ids=i,O.tools[e]===n&&Vm(e,i)},ok:i=>{t.d=i,t.go&&(En=null,rd(i),qa())},no:()=>{t.go&&ci()}};Uc()}function zm(){Zi();let n=En;nd(),n&&n.mark===Fm()&&n.sent?(O.tools[O.kind]=n.t,Li[O.kind]=n.ids||null,Sr(),n.d?(rd(n.d),qa()):(n.go=!0,Hm(!0))):(O.tools[O.kind]=Bm(),Li[O.kind]=null,ci()),Ws(),fn(),Xs()}var Zi=()=>{Va.push(JSON.stringify([O.kind,O.tools[O.kind],O.look,O.at,O.edit])),Va.length>60&&Va.shift()};function rv(){let n=Va.pop();if(!n)return;let[e,t,i,r,s]=JSON.parse(n);Object.assign(O,{kind:e,look:i,at:r,edit:s,slot:null}),O.tools[e]=t,Li[e]=null,Xa(),Ya()}var Li={},Gm=n=>(Li[O.kind]||mm(O.kind,Ci(O.kind,$t())))?.includes(n)??!0,Xu=!1,qu=!1;function Vm(n,e){let t=n===O.kind&&e&&$i(n).controls.every(i=>e.includes(i.id)===Gm(i.id));e&&(Li[n]=e),n===O.kind&&!t&&(Xu?qu=!0:fn())}var vr=He("div",{class:"tm-stage"},He("canvas",{class:"tm-gl",role:"img"}),He("div",{class:"tm-tl"}),He("div",{class:"tm-tr"}),He("div",{class:"tm-low"}),He("div",{class:"tm-busy"})),Vt=n=>Oc.querySelector(n),Oc=He("div",{class:"tm"},vr,He("div",{class:"tm-side g-card"},He("div",{class:"tm-kinds",role:"group","aria-label":"Tool"}),He("div",{class:"tm-head"}),He("div",{class:"tm-tabs",role:"tablist"}),He("div",{class:"tm-body"}),He("div",{class:"tm-foot"}))),Hm=n=>vr.classList.toggle("is-busy",n),ai=Oc.querySelector(".tm-gl"),id=matchMedia("(prefers-reduced-motion: reduce)").matches,Fe=null,Yu=null,Rc=!1,vm=0,Wm=!0,Xm=!1,$u=0;try{Fe=new tc(new Xl({canvas:ai,antialias:!0,powerPreference:"high-performance"})),Fe.play=!id,Fe.night=O.night}catch{vr.classList.add("is-flat")}function rd(n){if(ai.setAttribute("aria-label",Dm(O.kind,$t())),!Fe){n.draft||Om({pic:Hs(),size:512}).then(e=>{ai.width=ai.height=512,ai.getContext("2d").putImageData(new ImageData(new Uint8ClampedArray(e.px.buffer),512,512),0,0)},()=>{});return}Yu=Mp(n.files)[0],Fe.show(Yu,n.unit),li()}var Sm=()=>{if(!Fe)return;let n=vr.getBoundingClientRect();Fe.resize(Math.max(1,n.width),Math.max(1,n.height),Math.min(3,devicePixelRatio||1))},qm=n=>{if(!Oc.isConnected)return;let e=Math.min(100,n-vm);vm=n,Wm&&(Fe.pass(e,id),Rc&&!Pi.size&&(O.view==="free"||O.view==="body")&&(Fe.az+=e*.03,Fe.dirty=!0),(Fe.dirty||Fe.busy(n))&&Fe.render(n)),requestAnimationFrame(qm)},Ym=()=>{clearTimeout($u),Fe.swing(performance.now())},$m=()=>Pp(Qu+"player.png").then(n=>{n&&(Fe.wear(n),Xm=n.mine,li())},()=>{});async function Zm(n,e){O.view=n,Sr(),li(),n==="body"&&await $m(),O.view===n&&(Fe.mode=n,Fe.home(),clearTimeout($u),!id&&(n==="body"||n==="hand")&&($u=setTimeout(()=>{O.view===n&&Fe.swing(performance.now())},e?1200:450)))}var Pi=new Map,zu=0,$r=null,wm=0,ym=()=>{let[n,e]=[...Pi.values()];return{d:Math.hypot(n.x-e.x,n.y-e.y)||1,x:(n.x+e.x)/2,y:(n.y+e.y)/2}};if(Fe){ai.addEventListener("pointerdown",e=>{try{ai.setPointerCapture(e.pointerId)}catch{}Pi.set(e.pointerId,{x:e.clientX,y:e.clientY,pan:e.button>0||e.shiftKey}),Pi.size===1&&(zu=0),$r=Pi.size===2?ym():null}),ai.addEventListener("pointermove",e=>{let t=Pi.get(e.pointerId);if(!t)return;let i=e.clientX-t.x,r=e.clientY-t.y;if(t.x=e.clientX,t.y=e.clientY,zu+=Math.abs(i)+Math.abs(r),Pi.size===2){let s=ym();$r&&(Fe.near(s.d/$r.d),Fe.slide(s.x-$r.x,s.y-$r.y)),$r=s}else Pi.size===1&&(t.pan?Fe.slide(i,r):Fe.drag(i,r))});let n=e=>{let t=Pi.delete(e.pointerId);if($r=null,!t||e.type!=="pointerup"||zu>6||Pi.size)return;let i=performance.now(),r=i-wm<320;r&&Fe.mode!=="hand"?Fe.home():(Fe.mode==="hand"||Fe.mode==="body")&&Ym(),wm=r?0:i};for(let e of["pointerup","pointercancel"])ai.addEventListener(e,n);ai.addEventListener("wheel",e=>{Fe.mode==="hand"||Fe.mode==="slot"||(e.preventDefault(),Fe.near(Math.exp(-e.deltaY*(e.deltaMode?.05:.0014))))},{passive:!1}),ai.addEventListener("contextmenu",e=>e.preventDefault())}function sv(n){O.look={...O.look,particles:n},n&&$t().effect.type==="none"?sd(["effect"]):(li(),fn(),ci())}function li(){Fc(vr,()=>{if(Vt(".tm-tl").replaceChildren(He("div",{class:"tm-pill",role:"group","aria-label":"Pixels"},...[8,16].map(t=>dn("",()=>{O.look={...O.look,density:t},li(),ci()},{...oi(O.look.density===t),"data-f":"x"+t},"x"+t))),dn("tm-fx",()=>sv(!O.look.particles),{...oi(O.look.particles),"data-f":"fx",title:"Particles","aria-label":"Particles"},Bn("stars"),He("span",{},"Particles"))),!Fe)return;let n=O.view==="free"||O.view==="body",e=O.view==="body"||O.view==="hand";Vt(".tm-tr").replaceChildren(...n?[Ii("rotate","Spin",()=>{Rc=!Rc,li()},oi(Rc))]:[],...O.view!=="slot"?[Ii("expand","Reset view",()=>Fe.home())]:[],Ii("moon",e?"Night":"Dark background",()=>{Fe.night=O.night=!Fe.night,Fe.dirty=!0,Sr(),li()},{...oi(Fe.night),"data-f":"night"}),...Fe.moving?[Ii(Fe.play?"pause":"play",Fe.play?"Pause":"Play",()=>{Fe.play=!Fe.play,Fe.dirty=!0,li()},{"data-f":"play"})]:[]),Vt(".tm-low").replaceChildren(...O.view==="body"&&!Xm?[He("a",{class:"tm-fx tm-own",href:"/skins/","data-f":"own"},Bn("shirt"),"Use my skin")]:[],...e?[dn("g-btn g-btn--primary tm-swing",Ym,{"data-f":"swing"},Bn(ed[O.kind]||"sword"),"Swing")]:[],He("div",{class:"tm-pill tm-views",role:"group","aria-label":"View"},...Lm.map(([t,i,r])=>dn("",()=>Zm(t),{...oi(O.view===t),"data-f":"view"+t},Bn(r),i)))),vr.classList.toggle("is-held",e),Vt(".tm-low").classList.toggle("is-hand",O.view==="hand"),Fe.pad=Vt(".tm-views").offsetHeight+16,Fe.dirty=!0})}function Fc(n,e){let t=n.contains(document.activeElement)?document.activeElement.dataset.f:null;e(),t&&n.querySelector(`[data-f="${CSS.escape(t)}"]`)?.focus({preventScroll:!0})}var Jm=!1,Ya=()=>{Ws(),fn(),li(),ci()};function Ws(){Jm=O.edit,Fc(Vt(".tm-side"),()=>{Vt(".tm-kinds").replaceChildren(...Mr.map(e=>dn("tm-kind",()=>{O.kind!==e.id&&(Zi(),O.kind=e.id,Pc(),Ya())},{...oi(O.kind===e.id),"data-f":e.id},Bn(ed[e.id]||"cube"),e.name)));let n=Ii("arrow_uturn_up_left","Undo",rv,{class:"g-btn g-btn--icon"});n.disabled=!Va.length,Vt(".tm-head").replaceChildren(n,dn("g-btn g-btn--primary tm-random",zm,{"data-f":"random"},Bn("dice"),"Random"),...O.edit?[Ii("plus","Make a new one",()=>{Pc(),Sr(),Xs()},{class:"g-btn g-btn--icon"})]:[])})}var Zu=(n,e,t)=>{let i=$t();t||Zi(),O.tools[O.kind]={...i,params:{...i.params,[n]:e}},n===si(O.kind)&&(Li[O.kind]=null),ci()},Km=(n,e)=>{let t=O.locks[O.kind]||={},i=Ii(t[n]?"lock":"unlock",`Lock ${e.toLowerCase()}`,()=>{t[n]?delete t[n]:t[n]=1,Sr(),qa();let r=Km(n,e);i.replaceWith(r),r.focus()},oi(t[n]));return i};function sd(n){Zi();let e=$t(),t=JSON.stringify(n.map(a=>a==="effect"?e.effect:e.params[a])),i;for(let a=0;a<12;a++){let o=Object.fromEntries(Object.entries(e.params).filter(([l])=>!n.includes(l)));if(i=Ga(O.kind,Dc(),{params:o,...n.includes(si(O.kind)||"design")&&!O.locks[O.kind]?.design?{}:{style:Ci(O.kind,e)},...n.includes("effect")?{}:{effect:e.effect}}),!(n.includes("gem")&&n.length===1&&i.params.gem==="none")&&JSON.stringify(n.map(l=>l==="effect"?i.effect:i.params[l]))!==t)break}let r=n.includes("runes"),s="shuffle"in e.params;r&&n.length===1&&(i.params.runes=e.params.runes==="none"?"glow":e.params.runes),r&&s&&(i.params.letters="",i.params.shuffle=1+Math.floor(Math.random()*999)),O.tools[O.kind]={seed:e.seed,made:r&&!s?Dc():e.made,style:i.style,params:i.params,effect:i.effect},n.includes(si(O.kind))&&(Li[O.kind]=null),Ws(),li(),fn(),ci()}function av(n){Zi(),nd(),Li[O.kind]=null;let e=Yi(O.kind)[n],t=Sc(O.kind,n),i=kc(),r=si(O.kind);O.tools[O.kind]={seed:e.name,made:"A1",style:n,params:{...t,...i.params,...r?{[r]:t[r]}:{}},effect:i.effect||{strength:1,time:2,color:null,...e.effect}},Ws(),fn(),ci()}var un=(n,e,t,i)=>He("div",{class:"tm-row"},He("div",{class:"tm-name"},He("span",{},n),He("b",{class:"g-num"},e??""),...t.matches(".g-switch")?[t]:[],...i?[Ii("dice",`Shuffle ${n.toLowerCase()}`,()=>sd([i])),Km(i,n)]:[]),...t.matches(".g-switch")?[]:[t]),Wa=(n,e,t,i,r,s=o=>Math.round(o*100)+"%",a=(t-e)/50)=>{let o=He("input",{type:"range",class:"g-range",min:e,max:t,step:a,value:i,"aria-label":n,"data-f":n}),l=!1;o.addEventListener("input",()=>{Xu=!0,o.closest(".tm-row").querySelector("b").textContent=s(+o.value),r(+(+o.value).toFixed(3),l),l=!0});for(let c of["change","pointerup","pointercancel","blur"])o.addEventListener(c,()=>{l=!1,Xu=!1,qu&&(qu=!1,setTimeout(fn))});return[s(i),o]},ov=(n,e,t,i)=>He("div",{class:"tm-seg",role:"group","aria-label":n},...e.map(([r,s])=>dn("",()=>i(r),{...oi(t===r),"data-f":n+s},s))),jm=(n,e,t,i)=>{let r=s=>i((t+s+e.length)%e.length);return He("div",{class:"tm-steps"},Ii("arrow_left",`Previous ${n.toLowerCase()}`,()=>r(-1)),fu(He,n,e.map(s=>({label:s})),t,i,{cols:e.length>7?2:1}),Ii("arrow_right",`Next ${n.toLowerCase()}`,()=>r(1)))},Ju=(n,e,t,i,r,s)=>dn("tm-color",()=>s(e),{title:t,"aria-label":`${n}: ${t}`,"data-f":n+e,...oi(r===e),style:i?`background:${i}`:void 0},...i?[]:[Bn(e==="none"?"cross":"gem")]),Em=[["#ff5a3c","Red"],["#ffb52e","Orange"],["#5dff7a","Green"],["#3cf0ff","Light blue"],["#5a7bff","Blue"],["#c05aff","Purple"],["#ff4fc4","Pink"],["#ffffff","White"]],Tm=(n,e,t)=>{let i=e&&!Em.some(r=>r[0]===e);return He("div",{class:"tm-colors"},Ju(n,null,"Same as the gem",null,e,t),...Em.map(([r,s])=>Ju(n,r,s,r,e,t)),He("label",{class:"tm-color"+(i?" is-on":""),title:"Any color",style:i?`background:${e}`:void 0},...i?[]:[Bn("pipette")],He("input",{type:"color","aria-label":`${n}: any color`,value:e||"#3cf0ff",onchange:r=>t(r.target.value)})))},Ku=n=>typeof n=="number"?n+"\xB0":n==="none"?"None":Im(String(n));function lv(n){let e=$t().params[n.id]||"";return un(n.name,null,He("div",{class:"tm-runes"},...n.list.map(t=>{let i=gm(t,$t().params.runeSet),r=document.createElement("template");r.innerHTML=`<svg viewBox="0 0 ${i[0].length} ${i.length}" aria-hidden="true"><path d="${i.flatMap((a,o)=>[...a].map((l,c)=>l==="#"?`M${c} ${o}h1v1h-1z`:"")).join("")}"/></svg>`;let s=e.includes(t);return dn("",()=>{Zu(n.id,s?e.replace(t,""):(e+t).slice(-n.most)),fn()},{"aria-label":`Rune ${t.toUpperCase()}`,"data-f":"rune"+t,...oi(s)},r.content.firstChild)})))}function yc(n){if(n.id==="shuffle"||!Gm(n.id))return"";if(n.kind==="letters")return lv(n);let e=$t().params[n.id],t=i=>{Zu(n.id,i),fn()};if(n.kind==="number"){let[i,r]=Wa(n.name,n.min,n.max,e,(s,a)=>Zu(n.id,s,a),String,n.step);return un(n.name,i,r,n.id)}return n.kind==="flag"?un(n.name,null,He("input",{type:"checkbox",class:"g-switch",checked:!!e,"aria-label":n.name,"data-f":n.id,onchange:()=>t(!e)}),n.id):n.kind==="color"?un(n.name,null,He("div",{class:"tm-colors"},...n.list.map(i=>Ju(n.name,i,Im(i),n.colors[i],e,t))),n.id):un(n.name,null,n.list.length>6?jm(n.name,n.list.map(Ku),n.list.indexOf(e),i=>t(n.list[i])):ov(n.name,n.list.map(i=>[i,Ku(i)]),e,t),n.id)}var ju=(n,e)=>{O.look={...O.look,[n]:e},ci()},Gu=(n,e)=>{let[t,i]=Wa(n,0,2,O.look[e],r=>ju(e,r));return un(n,t,i)},Ec=(n,e)=>dn("g-btn tm-mix",()=>{let t=O.locks[O.kind]||{},i=e.map(r=>r.id).filter(r=>!t[r]&&!(t.design&&r===si(O.kind))&&!(t.runes&&(r==="letters"||r==="shuffle")));i.length&&sd(i)},{"data-f":"mix"},Bn("dice"),"Shuffle "+n),Vu=n=>/gem|rune|letter|cut|count|shuffle/i.test(n.id),Tc=["handle","shaft","end","grip","wrap","grip2","low","worn","pommel","neck","fabric","sway"],Am=n=>n.kind==="color"||n.id==="finish",Ac=n=>$i(O.kind).controls.filter(n),Hu=Mr.map(n=>n.id),Rm=Math.max(...Mr.map(n=>Object.keys(Yi(n.id)).length)),Cm={Design(){let n=Object.entries(Yi(O.kind)),e=Ci(O.kind,$t()),t=Hu.indexOf(O.kind)/(Hu.length-1)*100;return[He("div",{class:"tm-designs"},...n.map(([i,r],s)=>dn("tm-design",()=>av(i),{...oi(i===e),"data-f":"d"+i},He("i",{style:`background-image:url(${Qu}designs.webp);background-size:${Rm*100}% ${Hu.length*100}%;background-position:${s/(Rm-1)*100}% ${t}%`}),He("span",{},r.name)))),un("Keep this design",null,He("input",{type:"checkbox",class:"g-switch",checked:!!O.locks[O.kind]?.design,"aria-label":"Keep this design","data-f":"keep",onchange:i=>{let r=O.locks[O.kind]||={};i.target.checked?r.design=1:delete r.design,Sr(),qa()}})),un("Seed",null,He("input",{class:"g-input","aria-label":"Seed","data-f":"seed",value:$t().seed,maxlength:24,autocomplete:"off",spellcheck:"false",onchange:i=>{let r=i.target.value.trim()||Dc();Zi(),nd(),Li[O.kind]=null,O.tools[O.kind]=Ga(O.kind,r,kc()),Ws(),fn(),ci()}}))]},Shape(){let n=Ac(e=>!Am(e)&&!Vu(e)&&!Tc.includes(e.id));return[Ec("shape",n),...n.map(yc)]},Handle(){let n=Ac(e=>Tc.includes(e.id)).sort((e,t)=>Tc.indexOf(e.id)-Tc.indexOf(t.id));return[Ec("handle",n),...n.map(yc)]},Gem(){let n=Ac(Vu),e=O.look,t=Wa("Pulse speed",1,12,14-e.pace,i=>ju("pace",14-i),String,1);return[Ec(n.some(i=>i.id==="runes")?"gem and runes":"gem",n),...n.map(yc),Gu("Glow","glow"),un("Glow color",null,Tm("Glow color",e.tint,i=>{ju("tint",i),fn()})),Gu("Glow pulse","breathe"),un("Pulse speed",t[0],t[1])]},Colors(){let n=Ac(e=>Am(e)&&!Vu(e));return[Ec("colors",n),...n.map(yc),Gu("Shading","shade")]},Effects(){let n=$t().effect,e=(a,o)=>{let l=$t();o||Zi(),O.tools[O.kind]={...l,effect:{...l.effect,...a}},ci()},t=["none",...qr[O.kind],...Is.filter(a=>!qr[O.kind].includes(a))],i=!O.look.particles||n.type==="none",r=Wa("Strength",.4,2,n.strength,(a,o)=>e({strength:a},o)),s=Wa("Speed",1,5,6-n.time,(a,o)=>e({time:6-a},o),String,1);return[un("Effect",null,jm("Effect",t.map(Ku),i?0:t.indexOf(n.type),a=>{a&&(O.look={...O.look,particles:!0}),e({type:t[a]}),li(),fn()}),"effect"),...i?[]:[un("Strength",r[0],r[1]),un("Speed",s[0],s[1]),un("Color",null,Tm("Color",n.color,a=>{e({color:a}),fn()}))]]}};function fn(){Fc(Vt(".tm-side"),()=>{Vt(".tm-tabs").replaceChildren(...Object.keys(Cm).map(e=>dn("",()=>{O.tab=e,fn(),Vt(".tm-body").scrollTop=0;let t=Vt(".tm-body").getBoundingClientRect().top-Vt(".tm-tabs").getBoundingClientRect().bottom;t<0&&scrollBy(0,t)},{role:"tab","aria-selected":String(O.tab===e),"data-f":"tab"+e},e)));let n=Vt(".tm-body").scrollTop;Vt(".tm-body").replaceChildren(...Cm[O.tab]()),Vt(".tm-body").scrollTop=n})}var cv={diamond:"#35c9c0",netherite:"#4b4247",iron:"#b9bdc2",golden:"#f0b92c",stone:"#85878a",wooden:"#9a6a3c"},hv=n=>{let e=Bn(ed[n.split("_")[1]]||"sword");return e.style.color=cv[n.split("_")[0]],e};function Xs(){Xa();let n=km(),e=Zr(),t=n!==O.at&&e[n],r=O.at&&n===O.at&&Cc(e[O.at])===Cc(Hs())?["checkmark","In my pack",()=>Jr.open()]:O.at?["checkmark","Save changes",Uu]:t?["arrows_clockwise",`Swap with ${t.name||"it"}`,Uu]:["backpack","Add to my pack",Uu];Fc(Vt(".tm-side"),()=>Vt(".tm-foot").replaceChildren(He("div",{class:"tm-slot"},He("span",{"aria-hidden":"true"},"Replaces"),fu(He,"Replaces",Gs().map(([s,a])=>{let o=e[s]&&s!==O.at?e[s]:null;return{label:a,note:o?.name,pic:()=>hv(s)}}),Gs().findIndex(s=>s[0]===n),s=>{O.slot=Gs()[s][0],Xs()},{cols:2,key:"slot"})),He("div",{class:"tm-go"},dn("g-btn g-btn--ink g-btn--lg",r[2],{"data-f":"go"},Bn(r[0]),He("span",{},r[1]))))),O.edit!==Jm&&Ws()}function Qm(){let n=location.hash.slice(1);return n?(history.replaceState(null,"",location.pathname+location.search),nv(n)?!0:$i(n)?(O.kind!==n&&(Zi(),O.kind=n,Pc()),Ya(),!0):!1):!1}QM.replaceChildren(Oc);Fe&&(new ResizeObserver(Sm).observe(vr),Sm(),requestAnimationFrame(qm));var uv=new URLSearchParams(location.search).get("skin")==="1";uv&&(O.view="body");Xa();Qm()||Ya();if(Fe){new IntersectionObserver(e=>{Wm=e[e.length-1].isIntersecting,Fe.dirty=!0}).observe(vr),Zm(O.view,!0);let n=()=>{O.view==="body"&&$m()};addEventListener("storage",n),addEventListener("pageshow",e=>{e.persisted&&n()})}addEventListener("hashchange",()=>{Qm()&&Jr.close()});Jr.change=()=>{Xa(),Xs()};Nm();window.PackShackMaker={S:O,get V(){return Fe},get idle(){return!Vs&&!Lc.length&&(!Ht||Ht===En)&&!En?.go},get shown(){return Yu},get slow(){return Nc},item:Hs,random:zm};})();
