/* Written by src/minecraft/tool-maker/build.mjs: do not edit by hand. Holds three.js (MIT, threejs.org). */
(()=>{var df=0,Uh=1,ff=2;var Ea=1,pf=2,Cs=3,Gn=0,pn=1,Je=2,Vr=0,Ps=1,Oh=2,Fh=3,Bh=4,mf=5;var Wr=100,gf=101,xf=102,bf=103,_f=104,vf=200,Mf=201,wf=202,Sf=203,zh=204,Gh=205,yf=206,Ef=207,Tf=208,Af=209,Rf=210,Cf=211,Pf=212,If=213,Lf=214,Go=0,Ho=1,Vo=2,vs=3,Wo=4,Xo=5,qo=6,Yo=7,Hh=0,Df=1,kf=2,Hn=0,Vh=1,Wh=2,Xh=3,qh=4,Yh=5,$h=6,Zh=7;var Jh=300,qi=301,gr=302,Ta=303,Aa=304,$o=1e3,wi=1001,Zo=1002,ve=1003,_l=1004;var Kh=1005;var fn=1006,Nf=1007;var Xr=1008;var mn=1009,jh=1010,Qh=1011,Is=1012,vl=1013,ri=1014,Vn=1015,si=1016,Ml=1017,wl=1018,qr=1020,tu=35902,eu=35899,nu=1021,iu=1022,Rn=1023,yi=1026,Ci=1027,ru=1028,Sl=1029,xr=1030,yl=1031;var El=1033,Ra=33776,Ca=33777,Pa=33778,Ia=33779,Tl=35840,Al=35841,Rl=35842,Cl=35843,Pl=36196,Il=37492,Ll=37496,Dl=37488,kl=37489,La=37490,Nl=37491,Ul=37808,Ol=37809,Fl=37810,Bl=37811,zl=37812,Gl=37813,Hl=37814,Vl=37815,Wl=37816,Xl=37817,ql=37818,Yl=37819,$l=37820,Zl=37821,Jl=36492,Kl=36494,jl=36495,Ql=36283,tc=36284,Da=36285,ec=36286;var la=2300,Jo=2301,Bo=2302,Ph=2303,Ih=2400,Lh=2401,Dh=2402;var Uf=3200;var su=0,Of=1,Yi="",yn="srgb",zr="srgb-linear",ca="linear",he="srgb";var zo=7680;var Ff=519,Bf=512,zf=513,Gf=514,au=515,Hf=516,Vf=517,ou=518,lu=519,cu=35044;var $i="300 es",zn=2e3,ha=2001;function N0(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var U0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(U0.Float16Array=Float16Array);function O0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ua(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Wf(){let n=ua("canvas");return n.style.display="block",n}var zd={},Ms=null;function da(...n){let t="THREE."+n.shift();Ms?Ms("log",t,...n):console.log(t,...n)}function Xf(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Bt(...n){n=Xf(n);let t="THREE."+n.shift();if(Ms)Ms("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Ot(...n){n=Xf(n);let t="THREE."+n.shift();if(Ms)Ms("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Si(...n){let t=n.join(" ");t in zd||(zd[t]=!0,Bt(...n))}function qf(n,t,e){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}var Yf={[Go]:Go,[Vo]:qo,[Wo]:Wo,[vs]:Xo,[Ho]:Ho,[qo]:Vo,[Yo]:Yo,[Xo]:vs},Ei=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let r=i[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,t);t.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var oh=Math.PI/180,Ko=180/Math.PI;function Yr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]+"-"+rn[t&255]+rn[t>>8&255]+"-"+rn[t>>16&15|64]+rn[t>>24&255]+"-"+rn[e&63|128]+rn[e>>8&255]+"-"+rn[e>>16&255]+rn[e>>24&255]+rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]).toLowerCase()}function ee(n,t,e){return Math.max(t,Math.min(e,n))}function F0(n,t){return(n%t+t)%t}function lh(n,t,e){return(1-e)*n+e*t}function nc(n){return Math.pow(2,Math.floor(Math.log2(n)))}function ic(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function $f(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=ic(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Zf(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=ic(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Kt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),r=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*i-a*r+t.x,this.y=s*r+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ti=class{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,s,a,o){let l=i[r+0],c=i[r+1],h=i[r+2],u=i[r+3],d=s[a+0],f=s[a+1],p=s[a+2],x=s[a+3];if(u!==x||l!==d||c!==f||h!==p){let m=l*d+c*f+h*p+u*x;m<0&&(d=-d,f=-f,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let _=Math.acos(m),v=Math.sin(_);g=Math.sin(g*_)/v,o=Math.sin(o*_)/v,l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+x*o}else{l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+x*o;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,r,s,a){let o=i[r],l=i[r+1],c=i[r+2],h=i[r+3],u=s[a],d=s[a+1],f=s[a+2],p=s[a+3];return t[e]=o*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-o*f,t[e+2]=c*p+h*f+o*d-l*u,t[e+3]=h*p-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,r=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(r/2),u=o(s/2),d=l(i/2),f=l(r/2),p=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:Bt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],r=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(a-r)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(s-c)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-r)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,r=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-r*o,this._w=a*h-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,r=t._y,s=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Gd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Gd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*r,this.y=s[1]*e+s[4]*i+s[7]*r,this.z=s[2]*e+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=t.elements,a=1/(s[3]*e+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*e+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*e+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,r=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*r-o*i),h=2*(o*e-s*r),u=2*(s*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-s*u,this.z=r+l*u+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r,this.y=s[1]*e+s[5]*i+s[9]*r,this.z=s[2]*e+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,r=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ch.copy(this).projectOnVector(t),this.sub(ch)}reflect(t){return this.sub(ch.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ch=new z,Gd=new Ti,Gt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,a,o,l,c)}set(t,e,i,r,s,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=r,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],x=r[0],m=r[3],g=r[6],_=r[1],v=r[4],M=r[7],S=r[2],w=r[5],b=r[8];return s[0]=a*x+o*_+l*S,s[3]=a*m+o*v+l*w,s[6]=a*g+o*M+l*b,s[1]=c*x+h*_+u*S,s[4]=c*m+h*v+u*w,s[7]=c*g+h*M+u*b,s[2]=d*x+f*_+p*S,s[5]=d*m+f*v+p*w,s[8]=d*g+f*M+p*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*s*h+i*o*l+r*s*c-r*a*l}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*s,f=c*s-a*l,p=e*u+i*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(r*c-h*i)*x,t[2]=(o*i-r*a)*x,t[3]=d*x,t[4]=(h*e-r*l)*x,t[5]=(r*s-o*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-r*c,r*l,-r*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Si("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(hh.makeScale(t,e)),this}rotate(t){return Si("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(hh.makeRotation(-t)),this}translate(t,e){return Si("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(hh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},hh=new Gt,Hd=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vd=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function B0(){let n={enabled:!0,workingColorSpace:zr,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===he&&(r.r=Wi(r.r),r.g=Wi(r.g),r.b=Wi(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===he&&(r.r=_s(r.r),r.g=_s(r.g),r.b=_s(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Yi?ca:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[zr]:{primaries:t,whitePoint:i,transfer:ca,toXYZ:Hd,fromXYZ:Vd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:yn},outputColorSpaceConfig:{drawingBufferColorSpace:yn}},[yn]:{primaries:t,whitePoint:i,transfer:he,toXYZ:Hd,fromXYZ:Vd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:yn}}}),n}var Zt=B0();function Wi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function _s(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var as,jo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{as===void 0&&(as=ua("canvas")),as.width=t.width,as.height=t.height;let r=as.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=as}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ua("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Wi(s[a]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Wi(e[i]/255)*255):e[i]=Wi(e[i]);return{data:e,width:t.width,height:t.height}}else return Bt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},z0=0,ws=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=Yr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(uh(r[a].image)):s.push(uh(r[a]))}else s=uh(r);i.url=s}return e||(t.images[this.uuid]=i),i}};function uh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?jo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Bt("Texture: Unable to serialize Texture."),{})}var G0=0,dh=new z,bn=class n extends Ei{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=wi,r=wi,s=fn,a=Xr,o=Rn,l=mn,c=n.DEFAULT_ANISOTROPY,h=Yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:G0++}),this.uuid=Yr(),this.name="",this.source=new ws(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Kt(0,0),this.repeat=new Kt(1,1),this.center=new Kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(dh).x}get height(){return this.source.getSize(dh).y}get depth(){return this.source.getSize(dh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Bt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){Bt(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Jh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $o:t.x=t.x-Math.floor(t.x);break;case wi:t.x=t.x<0?0:1;break;case Zo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $o:t.y=t.y-Math.floor(t.y);break;case wi:t.y=t.y<0?0:1;break;case Zo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=Jh;bn.DEFAULT_ANISOTROPY=1;var pe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,r=1){this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*e+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*e+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*e+a[7]*i+a[11]*r+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ee(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,r,s,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,M=(f+1)/2,S=(g+1)/2,w=(h+d)/4,b=(u+x)/4,y=(p+m)/4;return v>M&&v>S?v<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(v),r=w/i,s=b/i):M>S?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=w/r,s=y/r):S<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(S),i=b/s,r=y/s),this.set(i,r,s,e),this}let _=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(u-x)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Qo=class extends Ei{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new bn({width:t,height:e,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:fn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++){let o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=t,r.image.height=e,r.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new ws(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tn=class extends Qo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ur=class extends bn{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=ve,this.minFilter=ve,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var tl=class extends bn{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=ve,this.minFilter=ve,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ge=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,r,s,a,o,l,c,h,u,d,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,a,o,l,c,h,u,d,f,p,x,m)}set(t,e,i,r,s,a,o,l,c,h,u,d,f,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=r,g[1]=s,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,r=1/os.setFromMatrixColumn(t,0).length(),s=1/os.setFromMatrixColumn(t,1).length(),a=1/os.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,r=t.y,s=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let d=a*h,f=a*u,p=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,p=c*h,x=c*u;e[0]=d+x*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,p=c*h,x=c*u;e[0]=d-x*o,e[4]=-a*u,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,p=o*h,x=o*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=x-d*u,e[8]=p*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-x*u}else if(t.order==="XZY"){let d=a*l,f=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=a*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(H0,t,V0)}lookAt(t,e,i){let r=this.elements;return wn.subVectors(t,e),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),or.crossVectors(i,wn),or.lengthSq()===0&&(Math.abs(i.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),or.crossVectors(i,wn)),or.normalize(),po.crossVectors(wn,or),r[0]=or.x,r[4]=po.x,r[8]=wn.x,r[1]=or.y,r[5]=po.y,r[9]=wn.y,r[2]=or.z,r[6]=po.z,r[10]=wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],x=i[6],m=i[10],g=i[14],_=i[3],v=i[7],M=i[11],S=i[15],w=r[0],b=r[4],y=r[8],R=r[12],A=r[1],P=r[5],D=r[9],L=r[13],N=r[2],X=r[6],$=r[10],B=r[14],Z=r[3],q=r[7],nt=r[11],ct=r[15];return s[0]=a*w+o*A+l*N+c*Z,s[4]=a*b+o*P+l*X+c*q,s[8]=a*y+o*D+l*$+c*nt,s[12]=a*R+o*L+l*B+c*ct,s[1]=h*w+u*A+d*N+f*Z,s[5]=h*b+u*P+d*X+f*q,s[9]=h*y+u*D+d*$+f*nt,s[13]=h*R+u*L+d*B+f*ct,s[2]=p*w+x*A+m*N+g*Z,s[6]=p*b+x*P+m*X+g*q,s[10]=p*y+x*D+m*$+g*nt,s[14]=p*R+x*L+m*B+g*ct,s[3]=_*w+v*A+M*N+S*Z,s[7]=_*b+v*P+M*X+S*q,s[11]=_*y+v*D+M*$+S*nt,s[15]=_*R+v*L+M*B+S*ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],r=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],x=t[7],m=t[11],g=t[15],_=l*f-c*d,v=o*f-c*u,M=o*d-l*u,S=a*f-c*h,w=a*d-l*h,b=a*u-o*h;return e*(x*_-m*v+g*M)-i*(p*_-m*S+g*w)+r*(p*v-x*S+g*b)-s*(p*M-x*w+m*b)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],r=t[8],s=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(s*h-o*l)+r*(s*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],x=t[13],m=t[14],g=t[15],_=e*o-i*a,v=e*l-r*a,M=e*c-s*a,S=i*l-r*o,w=i*c-s*o,b=r*c-s*l,y=h*x-u*p,R=h*m-d*p,A=h*g-f*p,P=u*m-d*x,D=u*g-f*x,L=d*g-f*m,N=_*L-v*D+M*P+S*A-w*R+b*y;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/N;return t[0]=(o*L-l*D+c*P)*X,t[1]=(r*D-i*L-s*P)*X,t[2]=(x*b-m*w+g*S)*X,t[3]=(d*w-u*b-f*S)*X,t[4]=(l*A-a*L-c*R)*X,t[5]=(e*L-r*A+s*R)*X,t[6]=(m*M-p*b-g*v)*X,t[7]=(h*b-d*M+f*v)*X,t[8]=(a*D-o*A+c*y)*X,t[9]=(i*A-e*D-s*y)*X,t[10]=(p*w-x*M+g*_)*X,t[11]=(u*M-h*w-f*_)*X,t[12]=(o*R-a*P-l*y)*X,t[13]=(e*P-i*R+r*y)*X,t[14]=(x*v-p*S-m*_)*X,t[15]=(h*S-u*v+d*_)*X,this}scale(t){let e=this.elements,i=t.x,r=t.y,s=t.z;return e[0]*=i,e[4]*=r,e[8]*=s,e[1]*=i,e[5]*=r,e[9]*=s,e[2]*=i,e[6]*=r,e[10]*=s,e[3]*=i,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),r=Math.sin(e),s=1-i,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+i,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,s,a){return this.set(1,i,s,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){let r=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,u=o+o,d=s*c,f=s*h,p=s*u,x=a*h,m=a*u,g=o*u,_=l*c,v=l*h,M=l*u,S=i.x,w=i.y,b=i.z;return r[0]=(1-(x+g))*S,r[1]=(f+M)*S,r[2]=(p-v)*S,r[3]=0,r[4]=(f-M)*w,r[5]=(1-(d+g))*w,r[6]=(m+_)*w,r[7]=0,r[8]=(p+v)*b,r[9]=(m-_)*b,r[10]=(1-(d+x))*b,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),e.identity(),this;let a=os.set(r[0],r[1],r[2]).length(),o=os.set(r[4],r[5],r[6]).length(),l=os.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Qn.copy(this);let c=1/a,h=1/o,u=1/l;return Qn.elements[0]*=c,Qn.elements[1]*=c,Qn.elements[2]*=c,Qn.elements[4]*=h,Qn.elements[5]*=h,Qn.elements[6]*=h,Qn.elements[8]*=u,Qn.elements[9]*=u,Qn.elements[10]*=u,e.setFromRotationMatrix(Qn),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,r,s,a,o=zn,l=!1){let c=this.elements,h=2*s/(e-t),u=2*s/(i-r),d=(e+t)/(e-t),f=(i+r)/(i-r),p,x;if(l)p=s/(a-s),x=a*s/(a-s);else if(o===zn)p=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===ha)p=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,r,s,a,o=zn,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-r),d=-(e+t)/(e-t),f=-(i+r)/(i-r),p,x;if(l)p=1/(a-s),x=a/(a-s);else if(o===zn)p=-2/(a-s),x=-(a+s)/(a-s);else if(o===ha)p=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},os=new z,Qn=new ge,H0=new z(0,0,0),V0=new z(1,1,1),or=new z,po=new z,wn=new z,Wd=new ge,Xd=new Ti,dr=class n{constructor(t=0,e=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let r=t.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],u=r[2],d=r[6],f=r[10];switch(e){case"XYZ":this._y=Math.asin(ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ee(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ee(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Bt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Wd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Wd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Xd.setFromEuler(this),this.setFromQuaternion(Xd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};dr.DEFAULT_ORDER="XYZ";var fa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},W0=0,qd=new z,ls=new Ti,Bi=new ge,mo=new z,ra=new z,X0=new z,q0=new Ti,Yd=new z(1,0,0),$d=new z(0,1,0),Zd=new z(0,0,1),Jd={type:"added"},Y0={type:"removed"},cs={type:"childadded",child:null},fh={type:"childremoved",child:null},ph=!0,mh=!0,Ai=class n extends Ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:W0++}),this.uuid=Yr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new z,e=new dr,i=new Ti,r=new z(1,1,1);function s(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ge},normalMatrix:{value:new Gt}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=ph,this.matrixWorldAutoUpdate=mh,this.matrixWorldNeedsUpdate=!1,this.layers=new fa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ls.setFromAxisAngle(t,e),this.quaternion.multiply(ls),this}rotateOnWorldAxis(t,e){return ls.setFromAxisAngle(t,e),this.quaternion.premultiply(ls),this}rotateX(t){return this.rotateOnAxis(Yd,t)}rotateY(t){return this.rotateOnAxis($d,t)}rotateZ(t){return this.rotateOnAxis(Zd,t)}translateOnAxis(t,e){return qd.copy(t).applyQuaternion(this.quaternion),this.position.add(qd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Yd,t)}translateY(t){return this.translateOnAxis($d,t)}translateZ(t){return this.translateOnAxis(Zd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?mo.copy(t):mo.set(t,e,i);let r=this.parent;this.updateWorldMatrix(!0,!1),ra.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(ra,mo,this.up):Bi.lookAt(mo,ra,this.up),this.quaternion.setFromRotationMatrix(Bi),r&&(Bi.extractRotation(r.matrixWorld),ls.setFromRotationMatrix(Bi),this.quaternion.premultiply(ls.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ot("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Jd),cs.child=t,this.dispatchEvent(cs),cs.child=null):Ot("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Y0),fh.child=t,this.dispatchEvent(fh),fh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Bi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Jd),cs.child=t,this.dispatchEvent(cs),cs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,t,X0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,q0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,r=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*i-s[8]*r,s[13]+=i-s[1]*e-s[5]*i-s[9]*r,s[14]+=r-s[2]*e-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));r.material=o}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=r,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let r=t.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ph}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ph=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),mh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),mh=t}};Ai.DEFAULT_UP=new z(0,1,0);var Be=class extends Ai{constructor(){super(),this.isGroup=!0,this.type="Group"}},$0={type:"move"},Ss=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Be,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Be,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Be,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent($0)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Be;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Jf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ti={h:0,s:0,l:0},Nr={h:0,s:0,l:0};function gh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var se=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=yn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Zt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,r=Zt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Zt.colorSpaceToWorking(this,r),this}setHSL(t,e,i,r=Zt.workingColorSpace){if(t=F0(t,1),e=ee(e,0,1),i=ee(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,a=2*i-s;this.r=gh(a,s,t+1/3),this.g=gh(a,s,t),this.b=gh(a,s,t-1/3)}return Zt.colorSpaceToWorking(this,r),this}setStyle(t,e=yn){function i(s){s!==void 0&&parseFloat(s)<1&&Bt("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Bt("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);Bt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=yn){let i=Jf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Bt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Wi(t.r),this.g=Wi(t.g),this.b=Wi(t.b),this}copyLinearToSRGB(t){return this.r=_s(t.r),this.g=_s(t.g),this.b=_s(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=yn){return Zt.workingToColorSpace(sn.copy(this),t),Math.round(ee(sn.r*255,0,255))*65536+Math.round(ee(sn.g*255,0,255))*256+Math.round(ee(sn.b*255,0,255))}getHexString(t=yn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Zt.workingColorSpace){Zt.workingToColorSpace(sn.copy(this),e);let i=sn.r,r=sn.g,s=sn.b,a=Math.max(i,r,s),o=Math.min(i,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-i)/u+2;break;case s:l=(i-r)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Zt.workingColorSpace){return Zt.workingToColorSpace(sn.copy(this),e),t.r=sn.r,t.g=sn.g,t.b=sn.b,t}getStyle(t=yn){Zt.workingToColorSpace(sn.copy(this),t);let e=sn.r,i=sn.g,r=sn.b;return t!==yn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(ti),this.setHSL(ti.h+t,ti.s+e,ti.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ti),t.getHSL(Nr),ti.s===0&&(ti.h=Nr.h),Nr.s===0&&(Nr.h=ti.h);let i=lh(ti.h,Nr.h,e),r=lh(ti.s,Nr.s,e),s=lh(ti.l,Nr.l,e);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*r,this.g=s[1]*e+s[4]*i+s[7]*r,this.b=s[2]*e+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new se;se.NAMES=Jf;var ys=class extends Ai{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dr,this.environmentIntensity=1,this.environmentRotation=new dr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ei=new z,zi=new z,xh=new z,Gi=new z,hs=new z,us=new z,Kd=new z,bh=new z,_h=new z,vh=new z,Mh=new pe,wh=new pe,Sh=new pe,pa=class n{constructor(t=new z,e=new z,i=new z){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),ei.subVectors(t,e),r.cross(ei);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,i,r,s){ei.subVectors(r,e),zi.subVectors(i,e),xh.subVectors(t,e);let a=ei.dot(ei),o=ei.dot(zi),l=ei.dot(xh),c=zi.dot(zi),h=zi.dot(xh),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return s.set(1-f-p,p,f)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,Gi)===null?!1:Gi.x>=0&&Gi.y>=0&&Gi.x+Gi.y<=1}static getInterpolation(t,e,i,r,s,a,o,l){return this.getBarycoord(t,e,i,r,Gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Gi.x),l.addScaledVector(a,Gi.y),l.addScaledVector(o,Gi.z),l)}static getInterpolatedAttribute(t,e,i,r,s,a){return Mh.setScalar(0),wh.setScalar(0),Sh.setScalar(0),Mh.fromBufferAttribute(t,e),wh.fromBufferAttribute(t,i),Sh.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(Mh,s.x),a.addScaledVector(wh,s.y),a.addScaledVector(Sh,s.z),a}static isFrontFacing(t,e,i,r){return ei.subVectors(i,e),zi.subVectors(t,e),ei.cross(zi).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ei.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),ei.cross(zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,s){return n.getInterpolation(t,this.a,this.b,this.c,e,i,r,s)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,r=this.b,s=this.c,a,o;hs.subVectors(r,i),us.subVectors(s,i),bh.subVectors(t,i);let l=hs.dot(bh),c=us.dot(bh);if(l<=0&&c<=0)return e.copy(i);_h.subVectors(t,r);let h=hs.dot(_h),u=us.dot(_h);if(h>=0&&u<=h)return e.copy(r);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(hs,a);vh.subVectors(t,s);let f=hs.dot(vh),p=us.dot(vh);if(p>=0&&f<=p)return e.copy(s);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(us,o);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return Kd.subVectors(s,r),o=(u-h)/(u-h+(f-p)),e.copy(r).addScaledVector(Kd,o);let g=1/(m+x+d);return a=x*g,o=d*g,e.copy(i).addScaledVector(hs,a).addScaledVector(us,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ri=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ni.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ni.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ni.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ni):ni.fromBufferAttribute(s,a),ni.applyMatrix4(t.matrixWorld),this.expandByPoint(ni);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),go.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),go.copy(i.boundingBox)),go.applyMatrix4(t.matrixWorld),this.union(go)}let r=t.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ni),ni.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(sa),xo.subVectors(this.max,sa),ds.subVectors(t.a,sa),fs.subVectors(t.b,sa),ps.subVectors(t.c,sa),!yh(Z0,ds,fs,ps,xo)))return!1;lr.subVectors(fs,ds),cr.subVectors(ps,fs),Ur.subVectors(ds,ps);let e=[0,-lr.z,lr.y,0,-cr.z,cr.y,0,-Ur.z,Ur.y,lr.z,0,-lr.x,cr.z,0,-cr.x,Ur.z,0,-Ur.x,-lr.y,lr.x,0,-cr.y,cr.x,0,-Ur.y,Ur.x,0];return yh(e,ds,fs,ps,xo)?(bo.crossVectors(lr,cr),e=[bo.x,bo.y,bo.z],yh(e,ds,fs,ps,xo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ni).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ni).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Hi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Hi=[new z,new z,new z,new z,new z,new z,new z,new z],ni=new z,go=new Ri,ds=new z,fs=new z,ps=new z,lr=new z,cr=new z,Ur=new z,sa=new z,xo=new z,bo=new z,Or=new z,Z0=[1,0,0,0,1,0,0,0,1];function yh(n,t,e,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Or.fromArray(n,s);let o=r.x*Math.abs(Or.x)+r.y*Math.abs(Or.y)+r.z*Math.abs(Or.z),l=t.dot(Or),c=e.dot(Or),h=i.dot(Or);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var ke=new z,_o=new Kt,J0=0,En=class extends Ei{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:J0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=cu,this.updateRanges=[],this.gpuType=Vn,this.version=0,this._normalizationScale=t!==void 0?ic(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)_o.fromBufferAttribute(this,e),_o.applyMatrix3(t),this.setXY(e,_o.x,_o.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):$f(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Zf(t,this.array)}};var ma=class extends En{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ga=class extends En{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var We=class extends En{constructor(t,e,i){super(new Float32Array(t),e,i)}},K0=new Ri,aa=new z,Eh=new z,Es=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):K0.setFromPoints(t).getCenter(i);let r=0;for(let s=0,a=t.length;s<a;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;aa.subVectors(t,this.center);let e=aa.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(aa,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Eh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(aa.copy(t.center).add(Eh)),this.expandByPoint(aa.copy(t.center).sub(Eh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},j0=0,Bn=new ge,Th=new Ai,ms=new z,Sn=new Ri,oa=new Ri,vi=new z,vo=new z,Mo=new z,_n=class n extends Ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:j0++}),this.uuid=Yr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(N0(t)?ga:ma)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Gt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Bn.makeRotationFromQuaternion(t),this.applyMatrix4(Bn),this}rotateX(t){return Bn.makeRotationX(t),this.applyMatrix4(Bn),this}rotateY(t){return Bn.makeRotationY(t),this.applyMatrix4(Bn),this}rotateZ(t){return Bn.makeRotationZ(t),this.applyMatrix4(Bn),this}translate(t,e,i){return Bn.makeTranslation(t,e,i),this.applyMatrix4(Bn),this}scale(t,e,i){return Bn.makeScale(t,e,i),this.applyMatrix4(Bn),this}lookAt(t){return Th.lookAt(t),Th.updateMatrix(),this.applyMatrix4(Th.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ms).negate(),this.translate(ms.x,ms.y,ms.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let r=0,s=t.length;r<s;r++){let a=t[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new We(i,3))}else{let i=Math.min(t.length,e.count);for(let r=0;r<i;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&Bt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){let s=e[i];Sn.setFromBufferAttribute(s),this.morphTargetsRelative?(vo.addVectors(this.boundingBox.min,Sn.min),Mo.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(vo),this.boundingBox.expandByPoint(Mo)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Es);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let i=this.boundingSphere.center;if(Sn.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];oa.setFromBufferAttribute(o),this.morphTargetsRelative?(vo.addVectors(Sn.min,oa.min),Mo.addVectors(Sn.max,oa.max),Sn.expandByPoint(vo),Sn.expandByPoint(Mo)):(Sn.expandByPoint(oa.min),Sn.expandByPoint(oa.max))}Sn.getCenter(i);let r=0;for(let s=0,a=t.count;s<a;s++)vi.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(vi));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)vi.fromBufferAttribute(o,c),l&&(ms.fromBufferAttribute(t,c),vi.add(ms)),r=Math.max(r,i.distanceToSquared(vi))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,r=e.normal,s=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new En(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let R=0;R<i.count;R++)o[R]=new z,l[R]=new z;let h=new z,u=new z,d=new z,f=new Kt,p=new Kt,x=new Kt,m=new z,g=new z;function _(R,A,P){c[R]=c[A]=c[P]=1,h.fromBufferAttribute(i,R),u.fromBufferAttribute(i,A),d.fromBufferAttribute(i,P),f.fromBufferAttribute(s,R),p.fromBufferAttribute(s,A),x.fromBufferAttribute(s,P),u.sub(h),d.sub(h),p.sub(f),x.sub(f);let D=1/(p.x*x.y-x.x*p.y);isFinite(D)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(D),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(D),o[R].add(m),o[A].add(m),o[P].add(m),l[R].add(g),l[A].add(g),l[P].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let R=0,A=v.length;R<A;++R){let P=v[R],D=P.start,L=P.count;for(let N=D,X=Math.min(t.count,D+L);N<X;N+=3)_(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let M=new z,S=new z,w=new z,b=new z;function y(R){w.fromBufferAttribute(r,R),b.copy(w);let A=o[R];M.copy(A),M.sub(w.multiplyScalar(w.dot(A))).normalize(),M.lengthSq()===0&&(Math.abs(b.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(b,M).normalize()),S.crossVectors(b,A);let D=S.dot(l[R])<0?-1:1;a.setXYZW(R,M.x,M.y,M.z,D)}for(let R=0,A=i.count;R<A;++R)c[R]&&y(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new En(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let r=new z,s=new z,a=new z,o=new z,l=new z,c=new z,h=new z,u=new z;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);r.fromBufferAttribute(e,p),s.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)r.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)vi.fromBufferAttribute(t,e),vi.normalize(),t.setXYZ(e,vi.x,vi.y,vi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new En(d,h,u)}if(this.index===null)return Bt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=t(l,i);e.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(r[l]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let r=t.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},xa=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=cu,this.updateRanges=[],this.version=0,this.uuid=Yr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[i+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=jd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=jd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function jd(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Yr()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var un=new z,ba=class n{constructor(t,e,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=r,this._normalizationScale=t!==void 0?ic(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)un.fromBufferAttribute(this,e),un.applyMatrix4(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)un.fromBufferAttribute(this,e),un.applyNormalMatrix(t),this.setXYZ(e,un.x,un.y,un.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)un.fromBufferAttribute(this,e),un.transformDirection(t),this.setXYZ(e,un.x,un.y,un.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){da("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new En(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){da("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):$f(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Zf(t,this.data.array)}},Ah=new z,Q0=new z,tg=new Gt,ii=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let r=Ah.subVectors(i,e).cross(Q0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let r=t.delta(Ah),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(r,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||tg.getNormalMatrix(t),r=this.coplanarPoint(Ah).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},eg=0,Gr=class extends Ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:eg++}),this.uuid=Yr(),this.name="",this.type="Material",this.blending=Ps,this.side=Gn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zh,this.blendDst=Gh,this.blendEquation=Wr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new se(0,0,0),this.blendAlpha=0,this.depthFunc=vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ff,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zo,this.stencilZFail=zo,this.stencilZPass=zo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Bt(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){Bt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(e){let s=r(t.textures),a=r(t.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new se().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new ii().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Kt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Kt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let r=e.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Vi=new z,Rh=new z,wo=new z,So=new z,el=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Vi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Vi.copy(this.origin).addScaledVector(this.direction,e),Vi.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){Rh.copy(t).add(e).multiplyScalar(.5),wo.copy(e).sub(t).normalize(),So.copy(this.origin).sub(Rh);let s=t.distanceTo(e)*.5,a=-this.direction.dot(wo),o=So.dot(this.direction),l=-So.dot(wo),c=So.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=s*h,u>=0)if(d>=-p)if(d<=p){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Rh).addScaledVector(wo,d),f}intersectSphere(t,e){if(t.radius<0)return null;Vi.subVectors(t.center,this.origin);let i=Vi.dot(this.direction),r=Vi.dot(Vi)-i*i,s=t.radius*t.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,r=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,r=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,Vi)!==null}intersectTriangle(t,e,i,r,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,p=e.x-a.x,x=e.y-a.y,m=e.z-a.z,g=i.x-a.x,_=i.y-a.y,v=i.z-a.z,M=Math.abs(l),S=Math.abs(c),w=Math.abs(h),b,y,R,A,P,D,L,N,X,$,B,Z;if(M>=S&&M>=w?(R=l,D=u,X=p,Z=g,l>=0?(b=c,y=h,A=d,P=f,L=x,N=m,$=_,B=v):(b=h,y=c,A=f,P=d,L=m,N=x,$=v,B=_)):S>=w?(R=c,D=d,X=x,Z=_,c>=0?(b=h,y=l,A=f,P=u,L=m,N=p,$=v,B=g):(b=l,y=h,A=u,P=f,L=p,N=m,$=g,B=v)):(R=h,D=f,X=m,Z=v,h>=0?(b=l,y=c,A=u,P=d,L=p,N=x,$=g,B=_):(b=c,y=l,A=d,P=u,L=x,N=p,$=_,B=g)),R===0)return null;let q=b/R,nt=y/R,ct=1/R,xt=A-q*D,Dt=P-nt*D,K=L-q*X,mt=N-nt*X,yt=$-q*Z,It=B-nt*Z,bt=yt*mt-It*K,zt=xt*It-Dt*yt,Ce=K*Dt-mt*xt;if(r){if(bt<0||zt<0||Ce<0)return null}else if((bt<0||zt<0||Ce<0)&&(bt>0||zt>0||Ce>0))return null;let kt=bt+zt+Ce;if(kt===0)return null;let ae=ct*(bt*D+zt*X+Ce*Z);return(kt>0?ae<0:ae>0)?null:this.at(ae/kt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},nl=class extends Gr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dr,this.combine=Hh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Qd=new ge,Fr=new el,yo=new Es,tf=new z,Eo=new z,To=new z,Ao=new z,ef=new z,nf=new z,rf=new z,Ro=new Kt,Co=new Kt,Po=new Kt,Ch=new pe,Io=new pe,sf=new z,Lo=new z,Te=class extends Ai{constructor(t=new _n,e=new nl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let r=this.geometry,s=r.attributes[t],a=r.morphAttributes[t],o=r.morphTargetsRelative;i.fromBufferAttribute(s,e);let l=this.morphTargetInfluences;if(a&&l){Io.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(Ch.fromBufferAttribute(a[c],e),o?Io.addScaledVector(Ch,u):Io.addScaledVector(Ch.sub(i),u))}i.add(Io)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),yo.copy(i.boundingSphere),yo.applyMatrix4(s),Fr.copy(t.ray).recast(t.near),!(yo.containsPoint(Fr.origin)===!1&&(Fr.intersectSphere(yo,tf)===null||Fr.origin.distanceToSquared(tf)>(t.far-t.near)**2))&&(Qd.copy(s).invert(),Fr.copy(t.ray).applyMatrix4(Qd),!(i.boundingBox!==null&&Fr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Fr)))}_computeIntersections(t,e,i){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=a[m.materialIndex],_=Math.max(m.start,f.start),v=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let M=_,S=v;M<S;M+=3){let w=o.getX(M),b=o.getX(M+1),y=o.getX(M+2);r=Do(this,g,t,i,c,h,u,w,b,y),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let _=o.getX(m),v=o.getX(m+1),M=o.getX(m+2);r=Do(this,a,t,i,c,h,u,_,v,M),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=a[m.materialIndex],_=Math.max(m.start,f.start),v=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=_,S=v;M<S;M+=3){let w=M,b=M+1,y=M+2;r=Do(this,g,t,i,c,h,u,w,b,y),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let _=m,v=m+1,M=m+2;r=Do(this,a,t,i,c,h,u,_,v,M),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}};function ng(n,t,e,i,r,s,a,o){let l;if(t.side===pn?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,t.side===Gn,o),l===null)return null;Lo.copy(o),Lo.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Lo);return c<e.near||c>e.far?null:{distance:c,point:Lo.clone(),object:n}}function Do(n,t,e,i,r,s,a,o,l,c){n.getVertexAttribute("position",o,Eo),n.getVertexAttribute("position",l,To),n.getVertexAttribute("position",c,Ao);let h=ng(n,t,e,i,Eo,To,Ao,sf);if(h){let u=new z;pa.getBarycoord(sf,Eo,To,Ao,u),r&&(n.getVertexAttribute("uv",o,Ro),n.getVertexAttribute("uv",l,Co),n.getVertexAttribute("uv",c,Po),h.uv=new Kt().addScaledVector(Ro,u.x).addScaledVector(Co,u.y).addScaledVector(Po,u.z)),s&&(n.getVertexAttribute("uv1",o,Ro),n.getVertexAttribute("uv1",l,Co),n.getVertexAttribute("uv1",c,Po),h.uv1=new Kt().addScaledVector(Ro,u.x).addScaledVector(Co,u.y).addScaledVector(Po,u.z)),a&&(n.getVertexAttribute("normal",o,ef),n.getVertexAttribute("normal",l,nf),n.getVertexAttribute("normal",c,rf),h.normal=new z().addScaledVector(ef,u.x).addScaledVector(nf,u.y).addScaledVector(rf,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new z,materialIndex:0};pa.getNormal(Eo,To,Ao,d.normal),h.face=d,h.barycoord=u}return h}var il=class extends bn{constructor(t=null,e=1,i=1,r,s,a,o,l,c=ve,h=ve,u,d){super(null,a,o,l,c,h,r,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Br=new Es,ig=new Kt(.5,.5),ko=new z,Hr=class{constructor(t=new ii,e=new ii,i=new ii,r=new ii,s=new ii,a=new ii){this.planes=[t,e,i,r,s,a]}set(t,e,i,r,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=zn,i=!1){let r=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],u=s[5],d=s[6],f=s[7],p=s[8],x=s[9],m=s[10],g=s[11],_=s[12],v=s[13],M=s[14],S=s[15];if(r[0].setComponents(c-a,f-h,g-p,S-_).normalize(),r[1].setComponents(c+a,f+h,g+p,S+_).normalize(),r[2].setComponents(c+o,f+u,g+x,S+v).normalize(),r[3].setComponents(c-o,f-u,g-x,S-v).normalize(),i)r[4].setComponents(l,d,m,M).normalize(),r[5].setComponents(c-l,f-d,g-m,S-M).normalize();else if(r[4].setComponents(c-l,f-d,g-m,S-M).normalize(),e===zn)r[5].setComponents(c+l,f+d,g+m,S+M).normalize();else if(e===ha)r[5].setComponents(l,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Br.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Br.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Br)}intersectsSprite(t){Br.center.set(0,0,0);let e=ig.distanceTo(t.center);return Br.radius=.7071067811865476+e,Br.applyMatrix4(t.matrixWorld),this.intersectsSphere(Br)}intersectsSphere(t){let e=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let r=e[i];if(ko.x=r.normal.x>0?t.max.x:t.min.x,ko.y=r.normal.y>0?t.max.y:t.min.y,ko.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(ko)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},af=new ge,rl=class n{constructor(){this.coordinateSystem=zn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let r=0;r<e.length;r++){let s=e[r];af.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Hr),i[r].setFromProjectionMatrix(af,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let r=0;r<t._count;r++)e[r]===void 0&&(e[r]=new Hr),e[r].copy(i[r]);return this._count=t._count,this}clone(){return new n().copy(this)}};var _a=class extends bn{constructor(t=[],e=qi,i,r,s,a,o,l,c,h){super(t,e,i,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Xi=class extends bn{constructor(t,e,i=ri,r,s,a,o=ve,l=ve,c,h=yi,u=1){if(h!==yi&&h!==Ci)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,r,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ws(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},va=class extends Xi{constructor(t,e=ri,i=qi,r,s,a=ve,o=ve,l,c=yi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,r,s,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ma=class extends bn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ts=class n extends _n{constructor(t=1,e=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,i,e,t,a,s,0),p("z","y","x",1,-1,i,e,-t,a,s,1),p("x","z","y",1,1,t,i,e,r,a,2),p("x","z","y",1,-1,t,i,-e,r,a,3),p("x","y","z",1,-1,t,e,i,r,s,4),p("x","y","z",-1,-1,t,e,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new We(c,3)),this.setAttribute("normal",new We(h,3)),this.setAttribute("uv",new We(u,2));function p(x,m,g,_,v,M,S,w,b,y,R){let A=M/b,P=S/y,D=M/2,L=S/2,N=w/2,X=b+1,$=y+1,B=0,Z=0,q=new z;for(let nt=0;nt<$;nt++){let ct=nt*P-L;for(let xt=0;xt<X;xt++){let Dt=xt*A-D;q[x]=Dt*_,q[m]=ct*v,q[g]=N,c.push(q.x,q.y,q.z),q[x]=0,q[m]=0,q[g]=w>0?1:-1,h.push(q.x,q.y,q.z),u.push(xt/b),u.push(1-nt/y),B+=1}}for(let nt=0;nt<y;nt++)for(let ct=0;ct<b;ct++){let xt=d+ct+X*nt,Dt=d+ct+X*(nt+1),K=d+(ct+1)+X*(nt+1),mt=d+(ct+1)+X*nt;l.push(xt,Dt,mt),l.push(Dt,K,mt),Z+=6}o.addGroup(f,Z,R),f+=Z,d+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var wa=class n extends _n{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};let s=t/2,a=e/2,o=Math.floor(i),l=Math.floor(r),c=o+1,h=l+1,u=t/o,d=e/l,f=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let _=g*d-a;for(let v=0;v<c;v++){let M=v*u-s;p.push(M,-_,0),x.push(0,0,1),m.push(v/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let v=_+c*g,M=_+c*(g+1),S=_+1+c*(g+1),w=_+1+c*g;f.push(v,M,w),f.push(M,S,w)}this.setIndex(f),this.setAttribute("position",new We(p,3)),this.setAttribute("normal",new We(x,3)),this.setAttribute("uv",new We(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};function $r(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let r=n[e][i];if(of(r))r.isRenderTargetTexture?(Bt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone();else if(Array.isArray(r))if(of(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();t[e][i]=s}else t[e][i]=r.slice();else t[e][i]=r}}return t}function on(n){let t={};for(let e=0;e<n.length;e++){let i=$r(n[e]);for(let r in i)t[r]=i[r]}return t}function of(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function rg(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function hu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Zt.workingColorSpace}var Kf={clone:$r,merge:on},sg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ag=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,an=class extends Gr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sg,this.fragmentShader=ag,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=$r(t.uniforms),this.uniformsGroups=rg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?e.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[r]={type:"m4",value:a.toArray()}:e.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let r=t.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=e[r.value]||null;break;case"c":this.uniforms[i].value=new se().setHex(r.value);break;case"v2":this.uniforms[i].value=new Kt().fromArray(r.value);break;case"v3":this.uniforms[i].value=new z().fromArray(r.value);break;case"v4":this.uniforms[i].value=new pe().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Gt().fromArray(r.value);break;case"m4":this.uniforms[i].value=new ge().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},sl=class extends an{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var al=class extends Gr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Uf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ol=class extends Gr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function gs(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function No(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var fr=class{constructor(t,e,i,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,r=e[i],s=e[i-1];n:{t:{let a;e:{i:if(!(t<r)){for(let o=i+2;;){if(r===void 0){if(t<s)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=e[++i],t<r)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=e[--i-1],t>=s)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(r=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=t*r;for(let a=0;a!==r;++a)e[a]=i[s+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ll=class extends fr{constructor(t,e,i,r){super(t,e,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ih,endingEnd:Ih}}intervalChanged_(t,e,i){let r=this.parameterPositions,s=t-2,a=t+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Lh:s=t,o=2*e-i;break;case Dh:s=r.length-2,o=e+r[s]-r[s+1];break;default:s=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Lh:a=t,l=2*i-e;break;case Dh:a=1,l=i+r[1]-r[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(t,e,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-e)/(r-e),x=p*p,m=x*p,g=-d*m+2*d*x-d*p,_=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*p+1,v=(-1-f)*m+(1.5+f)*x+.5*p,M=f*m-f*x;for(let S=0;S!==o;++S)s[S]=g*a[h+S]+_*a[c+S]+v*a[l+S]+M*a[u+S];return s}},cl=class extends fr{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(r-e),u=1-h;for(let d=0;d!==o;++d)s[d]=a[c+d]*u+a[l+d]*h;return s}},hl=class extends fr{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t){return this.copySampleValue_(t-1)}},ul=class extends fr{interpolate_(t,e,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-e)/(r-e),x=1-p;for(let m=0;m!==o;++m)s[m]=a[c+m]*x+a[l+m]*p;return s}let d=o*2,f=t-1;for(let p=0;p!==o;++p){let x=a[c+p],m=a[l+p],g=f*d+p*2,_=u[g],v=u[g+1],M=t*d+p*2,S=h[M],w=h[M+1],b=lg(i,e,_,S,r);s[p]=jf(b,x,v,w,m)}return s}};function jf(n,t,e,i,r){let s=1-n;return s*s*s*t+3*s*s*n*e+3*s*n*n*i+n*n*n*r}function og(n,t,e,i,r){let s=1-n;return 3*s*s*(e-t)+6*s*n*(i-e)+3*n*n*(r-i)}function lg(n,t,e,i,r){let s=(n-t)/(r-t);for(let a=0;a<8;a++){let o=jf(s,t,e,i,r)-n;if(Math.abs(o)<1e-10)break;let l=og(s,t,e,i,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var An=class{constructor(t,e,i,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=gs(e,this.TimeBufferType),this.values=gs(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:gs(t.times,Array),values:gs(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(i.interpolation=r),No(t.settings)&&(i.settings={inTangents:gs(t.settings.inTangents,Array),outTangents:gs(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new hl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new cl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ll(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ul(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case la:e=this.InterpolantFactoryMethodDiscrete;break;case Jo:e=this.InterpolantFactoryMethodLinear;break;case Bo:e=this.InterpolantFactoryMethodSmooth;break;case Ph:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Bt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return la;case this.InterpolantFactoryMethodLinear:return Jo;case this.InterpolantFactoryMethodSmooth:return Bo;case this.InterpolantFactoryMethodBezier:return Ph}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]+=t;No(this.settings)&&(lf(this.settings.inTangents,t),lf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]*=t;No(this.settings)&&(cf(this.settings.inTangents,t),cf(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<t;)++s;for(;a!==-1&&i[a]>e;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ot("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,r=this.values,s=i.length;s===0&&(Ot("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ot("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ot("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(r!==void 0&&O0(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){Ot("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Bo,s=t.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(r)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let x=e[u+p];if(x!==e[d+p]||x!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++a}}if(s>0){t[a]=t[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,r=new i(this.name,t,e);return r.createInterpolant=this.createInterpolant,No(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function lf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function cf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}An.prototype.ValueTypeName="";An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=Jo;var pr=class extends An{constructor(t,e,i){super(t,e,i)}};pr.prototype.ValueTypeName="bool";pr.prototype.ValueBufferType=Array;pr.prototype.DefaultInterpolation=la;pr.prototype.InterpolantFactoryMethodLinear=void 0;pr.prototype.InterpolantFactoryMethodSmooth=void 0;var dl=class extends An{constructor(t,e,i,r){super(t,e,i,r)}};dl.prototype.ValueTypeName="color";var fl=class extends An{constructor(t,e,i,r){super(t,e,i,r)}};fl.prototype.ValueTypeName="number";var pl=class extends fr{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(r-e),c=t*o;for(let h=c+o;c!==h;c+=4)Ti.slerpFlat(s,0,a,c-o,a,c,l);return s}},Sa=class extends An{constructor(t,e,i,r){super(t,e,i,r)}InterpolantFactoryMethodLinear(t){return new pl(this.times,this.values,this.getValueSize(),t)}};Sa.prototype.ValueTypeName="quaternion";Sa.prototype.InterpolantFactoryMethodSmooth=void 0;var mr=class extends An{constructor(t,e,i){super(t,e,i)}};mr.prototype.ValueTypeName="string";mr.prototype.ValueBufferType=Array;mr.prototype.DefaultInterpolation=la;mr.prototype.InterpolantFactoryMethodLinear=void 0;mr.prototype.InterpolantFactoryMethodSmooth=void 0;var ml=class extends An{constructor(t,e,i,r){super(t,e,i,r)}};ml.prototype.ValueTypeName="vector";var gl=class{constructor(t,e,i){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Qf=new gl,xl=class{constructor(t){this.manager=t!==void 0?t:Qf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(r,s){i.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};xl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Uo=new z,Oo=new Ti,Mi=new z,ya=class extends Ai{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Uo,Oo,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Uo,Oo,Mi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let r=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Uo,Oo,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Uo,Oo,Mi.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},hr=new z,hf=new Kt,uf=new Kt,dn=class extends ya{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ko*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(oh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ko*2*Math.atan(Math.tan(oh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){hr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(hr.x,hr.y).multiplyScalar(-t/hr.z),hr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(hr.x,hr.y).multiplyScalar(-t/hr.z)}getViewSize(t,e){return this.getViewBounds(t,hf,uf),e.subVectors(uf,hf)}setViewOffset(t,e,i,r,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(oh*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,e-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var As=class extends ya{constructor(t=-1,e=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-t,a=i+t,o=r+e,l=r-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var xs=-90,bs=1,Rs=class extends Ai{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new dn(xs,bs,t,e);r.layers=this.layers,this.add(r);let s=new dn(xs,bs,t,e);s.layers=this.layers,this.add(s);let a=new dn(xs,bs,t,e);a.layers=this.layers,this.add(a);let o=new dn(xs,bs,t,e);o.layers=this.layers,this.add(o);let l=new dn(xs,bs,t,e);l.layers=this.layers,this.add(l);let c=new dn(xs,bs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,r,s,a,o,l]=e;for(let c of e)this.remove(c);if(t===zn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ha)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(i,1,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},bl=class extends dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var uu="\\[\\]\\.:\\/",cg=new RegExp("["+uu+"]","g"),du="[^"+uu+"]",hg="[^"+uu.replace("\\.","")+"]",ug=/((?:WC+[\/:])*)/.source.replace("WC",du),dg=/(WCOD+)?/.source.replace("WCOD",hg),fg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",du),pg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",du),mg=new RegExp("^"+ug+dg+fg+pg+"$"),gg=["material","materials","bones","map"],Fo=["__proto__","constructor","prototype"],kh=class{constructor(t,e,i){let r=i||_e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},_e=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(cg,"")}static parseTrackName(t){let e=mg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);gg.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},r=i(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)t[e++]=i[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Bt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Fo.includes(i)||Fo.includes(e.objectIndex)||Fo.includes(r)||Fo.includes(s)){Ot("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ot("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ot("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ot("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Ot("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Ot("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[r];if(a===void 0){let c=e.nodeName;Ot("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}if(a[s]===void 0){Ot("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_e.Composite=kh;_e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_e.prototype.GetterByBindingType=[_e.prototype._getValue_direct,_e.prototype._getValue_array,_e.prototype._getValue_arrayElement,_e.prototype._getValue_toArray];_e.prototype.SetterByBindingTypeAndVersioning=[[_e.prototype._setValue_direct,_e.prototype._setValue_direct_setNeedsUpdate,_e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_array,_e.prototype._setValue_array_setNeedsUpdate,_e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_arrayElement,_e.prototype._setValue_arrayElement_setNeedsUpdate,_e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_fromArray,_e.prototype._setValue_fromArray_setNeedsUpdate,_e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var n2=new Float32Array(1);var Nh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,r){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,r){let s=this.elements;return s[0]=t,s[2]=e,s[1]=i,s[3]=r,this}};function fu(n,t,e,i){let r=xg(i);switch(e){case nu:return n*t;case ru:return n*t/r.components*r.byteLength;case Sl:return n*t/r.components*r.byteLength;case xr:return n*t*2/r.components*r.byteLength;case yl:return n*t*2/r.components*r.byteLength;case iu:return n*t*3/r.components*r.byteLength;case Rn:return n*t*4/r.components*r.byteLength;case El:return n*t*4/r.components*r.byteLength;case Ra:case Ca:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Pa:case Ia:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Al:case Cl:return Math.max(n,16)*Math.max(t,8)/4;case Tl:case Rl:return Math.max(n,8)*Math.max(t,8)/2;case Pl:case Il:case Dl:case kl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ll:case La:case Nl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ul:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ol:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Fl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case zl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Gl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Vl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Wl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Xl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case ql:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Yl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case $l:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Zl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Jl:case Kl:case jl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Ql:case tc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Da:case ec:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function xg(n){switch(n){case mn:case jh:return{byteLength:1,components:1};case Is:case Qh:case si:return{byteLength:2,components:1};case Ml:case wl:return{byteLength:2,components:4};case ri:case vl:case Vn:return{byteLength:4,components:1};case tu:case eu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Bt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Mp(){let n=null,t=!1,e=null,i=null;function r(s,a){i=n.requestAnimationFrame(r),e(s,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function _g(n){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=n.HALF_FLOAT;else if(h instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=n.SHORT;else if(h instanceof Uint32Array)p=n.UNSIGNED_INT;else if(h instanceof Int32Array)p=n.INT;else if(h instanceof Int8Array)p=n.BYTE;else if(h instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let u=c.array,d=c.updateRanges;if(n.bindBuffer(h,l),d.length===0)n.bufferSubData(h,0,u);else{d.sort(r);let f=0;for(let p=1;p<d.length;p++){let x=d[f],m=d[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++f,d[f]=m)}d.length=f+1;for(let p=0,x=d.length;p<x;p++){let m=d[p];n.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:s,remove:a,update:o}}var vg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mg=`#ifdef USE_ALPHAHASH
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
#endif`,wg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Eg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tg=`#ifdef USE_AOMAP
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
#endif`,Ag=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rg=`#ifdef USE_BATCHING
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
#endif`,Cg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ig=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dg=`#ifdef USE_IRIDESCENCE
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
#endif`,kg=`#ifdef USE_BUMPMAP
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
#endif`,Ng=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ug=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Og=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,zg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Gg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Hg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Vg=`#define PI 3.141592653589793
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
} // validated`,Wg=`vec3 transformedNormal = objectNormal;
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
#endif`,Xg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$g=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Kg=`#ifdef USE_ENVMAP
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
#endif`,jg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Qg=`#ifdef USE_ENVMAP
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
#endif`,t1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,e1=`#ifdef USE_ENVMAP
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
#endif`,n1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,i1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,r1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,s1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,a1=`#ifdef USE_GRADIENTMAP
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
}`,o1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,l1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,c1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,h1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,u1=`#ifdef USE_ANISOTROPY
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
#endif`,d1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,f1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,p1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,m1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,g1=`PhysicalMaterial material;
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
#endif`,x1=`uniform sampler2D dfgLUT;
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
}`,b1=`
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
#endif`,_1=`#if defined( RE_IndirectDiffuse )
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
#endif`,v1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,M1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,w1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,S1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,T1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,A1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,R1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,C1=`#if defined( USE_POINTS_UV )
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
#endif`,P1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,I1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,L1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,D1=`#if defined( USE_MORPHCOLORS )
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
#endif`,k1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N1=`#ifdef USE_MORPHTARGETS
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
#endif`,U1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,F1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,B1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,H1=`#ifdef USE_NORMALMAP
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
#endif`,V1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,W1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,X1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,q1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Y1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Z1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,J1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,K1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,j1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Q1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ex=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ix=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rx=`float getShadowMask() {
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
}`,sx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ax=`#ifdef USE_SKINNING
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
#endif`,ox=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lx=`#ifdef USE_SKINNING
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
#endif`,cx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ux=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fx=`#ifdef USE_TRANSMISSION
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
#endif`,px=`#ifdef USE_TRANSMISSION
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
#endif`,mx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_x=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vx=`uniform sampler2D t2D;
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
}`,Mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wx=`uniform float backgroundBlurriness;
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
}`,Sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ex=`#include <common>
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
}`,Tx=`#if DEPTH_PACKING == 3200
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
}`,Ax=`#define DISTANCE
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
}`,Rx=`#define DISTANCE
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
}`,Cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Px=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ix=`uniform float scale;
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
}`,Lx=`uniform vec3 diffuse;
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
}`,Dx=`#include <common>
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
}`,kx=`uniform vec3 diffuse;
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
}`,Nx=`#define LAMBERT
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
}`,Ux=`#define LAMBERT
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
}`,Ox=`#define MATCAP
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
}`,Fx=`#define MATCAP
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
}`,Bx=`#define NORMAL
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
}`,zx=`#define NORMAL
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
}`,Gx=`#define PHONG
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
}`,Hx=`#define PHONG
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
}`,Vx=`#define STANDARD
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
}`,Wx=`#define STANDARD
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
}`,Xx=`#define TOON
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
}`,qx=`#define TOON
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
}`,Yx=`uniform float size;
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
}`,$x=`uniform vec3 diffuse;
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
}`,Zx=`#include <common>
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
}`,Jx=`uniform vec3 color;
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
}`,Kx=`uniform float rotation;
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
}`,jx=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:vg,alphahash_pars_fragment:Mg,alphamap_fragment:wg,alphamap_pars_fragment:Sg,alphatest_fragment:yg,alphatest_pars_fragment:Eg,aomap_fragment:Tg,aomap_pars_fragment:Ag,batching_pars_vertex:Rg,batching_vertex:Cg,begin_vertex:Pg,beginnormal_vertex:Ig,bsdfs:Lg,iridescence_fragment:Dg,bumpmap_pars_fragment:kg,clipping_planes_fragment:Ng,clipping_planes_pars_fragment:Ug,clipping_planes_pars_vertex:Og,clipping_planes_vertex:Fg,color_fragment:Bg,color_pars_fragment:zg,color_pars_vertex:Gg,color_vertex:Hg,common:Vg,defaultnormal_vertex:Wg,displacementmap_pars_vertex:Xg,displacementmap_vertex:qg,emissivemap_fragment:Yg,emissivemap_pars_fragment:$g,colorspace_fragment:Zg,colorspace_pars_fragment:Jg,envmap_fragment:Kg,envmap_common_pars_fragment:jg,envmap_pars_fragment:Qg,envmap_pars_vertex:t1,envmap_physical_pars_fragment:u1,envmap_vertex:e1,fog_vertex:n1,fog_pars_vertex:i1,fog_fragment:r1,fog_pars_fragment:s1,gradientmap_pars_fragment:a1,lightmap_pars_fragment:o1,lights_lambert_fragment:l1,lights_lambert_pars_fragment:c1,lights_pars_begin:h1,lights_toon_fragment:d1,lights_toon_pars_fragment:f1,lights_phong_fragment:p1,lights_phong_pars_fragment:m1,lights_physical_fragment:g1,lights_physical_pars_fragment:x1,lights_fragment_begin:b1,lights_fragment_maps:_1,lights_fragment_end:v1,lightprobes_pars_fragment:M1,logdepthbuf_fragment:w1,logdepthbuf_pars_fragment:S1,logdepthbuf_pars_vertex:y1,logdepthbuf_vertex:E1,map_fragment:T1,map_pars_fragment:A1,map_particle_fragment:R1,map_particle_pars_fragment:C1,metalnessmap_fragment:P1,metalnessmap_pars_fragment:I1,morphinstance_vertex:L1,morphcolor_vertex:D1,morphnormal_vertex:k1,morphtarget_pars_vertex:N1,morphtarget_vertex:U1,normal_fragment_begin:O1,normal_fragment_maps:F1,normal_pars_fragment:B1,normal_pars_vertex:z1,normal_vertex:G1,normalmap_pars_fragment:H1,clearcoat_normal_fragment_begin:V1,clearcoat_normal_fragment_maps:W1,clearcoat_pars_fragment:X1,iridescence_pars_fragment:q1,opaque_fragment:Y1,packing:$1,premultiplied_alpha_fragment:Z1,project_vertex:J1,dithering_fragment:K1,dithering_pars_fragment:j1,roughnessmap_fragment:Q1,roughnessmap_pars_fragment:tx,shadowmap_pars_fragment:ex,shadowmap_pars_vertex:nx,shadowmap_vertex:ix,shadowmask_pars_fragment:rx,skinbase_vertex:sx,skinning_pars_vertex:ax,skinning_vertex:ox,skinnormal_vertex:lx,specularmap_fragment:cx,specularmap_pars_fragment:hx,tonemapping_fragment:ux,tonemapping_pars_fragment:dx,transmission_fragment:fx,transmission_pars_fragment:px,uv_pars_fragment:mx,uv_pars_vertex:gx,uv_vertex:xx,worldpos_vertex:bx,background_vert:_x,background_frag:vx,backgroundCube_vert:Mx,backgroundCube_frag:wx,cube_vert:Sx,cube_frag:yx,depth_vert:Ex,depth_frag:Tx,distance_vert:Ax,distance_frag:Rx,equirect_vert:Cx,equirect_frag:Px,linedashed_vert:Ix,linedashed_frag:Lx,meshbasic_vert:Dx,meshbasic_frag:kx,meshlambert_vert:Nx,meshlambert_frag:Ux,meshmatcap_vert:Ox,meshmatcap_frag:Fx,meshnormal_vert:Bx,meshnormal_frag:zx,meshphong_vert:Gx,meshphong_frag:Hx,meshphysical_vert:Vx,meshphysical_frag:Wx,meshtoon_vert:Xx,meshtoon_frag:qx,points_vert:Yx,points_frag:$x,shadow_vert:Zx,shadow_frag:Jx,sprite_vert:Kx,sprite_frag:jx},Ua=class extends Tn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new _a(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ts(5,5,5),s=new an({name:"CubemapFromEquirect",uniforms:$r(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:pn,blending:Vr});s.uniforms.tEquirect.value=e;let a=new Te(r,s),o=e.minFilter;return e.minFilter===Xr&&(e.minFilter=fn),new Rs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,r=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,r);t.setRenderTarget(s)}},ac=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Rs(1,10,null),this._boxMesh=new Te(new Ts(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===qi||t.mapping===gr?(this._cubemapMaterial===null&&(this._cubemapMaterial=ep(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=tp(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=t,s.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),s.update(this._renderer,r),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ep(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function oc(n,t,e){return new Ua(n,{minFilter:Xr,generateMipmaps:t,type:si,colorSpace:zr,depthBuffer:e})}function Ds(n,t,e){return new an({name:n,uniforms:t,vertexShader:Yt.cube_vert,fragmentShader:e,side:pn,blending:Vr,depthTest:!1,depthWrite:!1})}function tp(n){return Ds(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ep(n){return Ds(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Qx=256,np=256,tb=512,gu=class{constructor(t){this._cubeMapGenerator=new ac(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let r=e*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,a=Math.min(Math.max(nc(6/s),16),Qx),o=Math.min(2*a,np),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=oc(a,!1,!1),i.texture.minFilter=fn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=eb());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,r=t.mapping===qi||t.mapping===gr?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(nc(r),np),tb);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=oc(s,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function eb(){return Ds("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Mt={common:{diffuse:{value:new se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new Kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new se(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new se(16777215)},opacity:{value:1},center:{value:new Kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},Ii={basic:{uniforms:on([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:on([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new se(0)},envMapIntensity:{value:1}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:on([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new se(0)},specular:{value:new se(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:on([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:on([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new se(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:on([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:on([Mt.points,Mt.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:on([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:on([Mt.common,Mt.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:on([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:on([Mt.sprite,Mt.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distance:{uniforms:on([Mt.common,Mt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distance_vert,fragmentShader:Yt.distance_frag},shadow:{uniforms:on([Mt.lights,Mt.fog,{color:{value:new se(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};Ii.physical={uniforms:on([Ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new Kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Gt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new Kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new se(0)},specularColor:{value:new se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new Kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};var rc={r:0,b:0,g:0},nb=new ge,wp=new Gt;wp.set(-1,0,0,0,1,0,0,0,1);function ib(n,t,e,i,r,s){let a=new se(0),o=r===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,p=null;function x(S){let w=S.isScene===!0?S.background:null;if(w&&w.isTexture){let b=w.mapping;(b===qi||b===gr||b===Ta||b===Aa)&&S.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(S):w=t.get(w)}return w}function m(S){let w=S.background,b=f.get(S);b===void 0&&(b={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){b.texture.removeEventListener("dispose",b.onTextureDispose),b.texture=null,b.renderTarget.dispose(),b.renderTarget=null}},f.set(S,b));let y=S.backgroundBlurriness;if(b.texture!==w||b.version!==w.pmremVersion||b.blurriness!==y){let R=w.image;if(!(R&&(w.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;p===null&&(p=new gu(n)),b.renderTarget=p.fromTexture(w,y,b.renderTarget),b.texture!==w&&(b.texture!==null&&b.texture.removeEventListener("dispose",b.onTextureDispose),w.addEventListener("dispose",b.onTextureDispose),b.texture=w),b.version=w.pmremVersion,b.blurriness=y}return b.renderTarget.texture}function g(S){let w=!1,b=x(S);b===null?v(a,o):b&&b.isColor&&(v(b,1),w=!0);let y=n.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,s):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(n.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(S,w){let b=x(w);b&&b.isCubeTexture?(c===void 0&&(c=new Te(new Ts(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:$r(Ii.backgroundCube.uniforms),vertexShader:Ii.backgroundCube.vertexShader,fragmentShader:Ii.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(nb.makeRotationFromEuler(w.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(wp),c.material.toneMapped=Zt.getTransfer(b.colorSpace)!==he,(h!==b||u!==b.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=b,u=b.version,d=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Te(new wa(2,2),new an({name:"BackgroundMaterial",uniforms:$r(Ii.background.uniforms),vertexShader:Ii.background.vertexShader,fragmentShader:Ii.background.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Zt.getTransfer(b.colorSpace)!==he,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||u!==b.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=b,u=b.version,d=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function v(S,w){S.getRGB(rc,hu(n)),e.buffers.color.setClear(rc.r,rc.g,rc.b,w,s)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(S,w=1){a.set(S),o=w,v(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,v(a,o)},render:g,addToRenderList:_,dispose:M}}function rb(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,a=!1;function o(P,D,L,N,X){let $=!1,B=u(P,N,L,D);s!==B&&(s=B,c(s.object)),$=f(P,N,L,X),$&&p(P,N,L,X),X!==null&&t.update(X,n.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,M(P,D,L,N),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return n.createVertexArray()}function c(P){return n.bindVertexArray(P)}function h(P){return n.deleteVertexArray(P)}function u(P,D,L,N){let X=N.wireframe===!0,$=i[D.id];$===void 0&&($={},i[D.id]=$);let B=P.isInstancedMesh===!0?P.id:0,Z=$[B];Z===void 0&&(Z={},$[B]=Z);let q=Z[L.id];q===void 0&&(q={},Z[L.id]=q);let nt=q[X];return nt===void 0&&(nt=d(l()),q[X]=nt),nt}function d(P){let D=[],L=[],N=[];for(let X=0;X<e;X++)D[X]=0,L[X]=0,N[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:L,attributeDivisors:N,object:P,attributes:{},index:null}}function f(P,D,L,N){let X=s.attributes,$=D.attributes,B=0,Z=L.getAttributes();for(let q in Z)if(Z[q].location>=0){let ct=X[q],xt=$[q];if(xt===void 0&&(q==="instanceMatrix"&&P.instanceMatrix&&(xt=P.instanceMatrix),q==="instanceColor"&&P.instanceColor&&(xt=P.instanceColor)),ct===void 0||ct.attribute!==xt||xt&&ct.data!==xt.data)return!0;B++}return s.attributesNum!==B||s.index!==N}function p(P,D,L,N){let X={},$=D.attributes,B=0,Z=L.getAttributes();for(let q in Z)if(Z[q].location>=0){let ct=$[q];ct===void 0&&(q==="instanceMatrix"&&P.instanceMatrix&&(ct=P.instanceMatrix),q==="instanceColor"&&P.instanceColor&&(ct=P.instanceColor));let xt={};xt.attribute=ct,ct&&ct.data&&(xt.data=ct.data),X[q]=xt,B++}s.attributes=X,s.attributesNum=B,s.index=N}function x(){let P=s.newAttributes;for(let D=0,L=P.length;D<L;D++)P[D]=0}function m(P){g(P,0)}function g(P,D){let L=s.newAttributes,N=s.enabledAttributes,X=s.attributeDivisors;L[P]=1,N[P]===0&&(n.enableVertexAttribArray(P),N[P]=1),X[P]!==D&&(n.vertexAttribDivisor(P,D),X[P]=D)}function _(){let P=s.newAttributes,D=s.enabledAttributes;for(let L=0,N=D.length;L<N;L++)D[L]!==P[L]&&(n.disableVertexAttribArray(L),D[L]=0)}function v(P,D,L,N,X,$,B){B===!0?n.vertexAttribIPointer(P,D,L,X,$):n.vertexAttribPointer(P,D,L,N,X,$)}function M(P,D,L,N){x();let X=N.attributes,$=L.getAttributes(),B=D.defaultAttributeValues;for(let Z in $){let q=$[Z];if(q.location>=0){let nt=X[Z];if(nt===void 0&&(Z==="instanceMatrix"&&P.instanceMatrix&&(nt=P.instanceMatrix),Z==="instanceColor"&&P.instanceColor&&(nt=P.instanceColor)),nt!==void 0){let ct=nt.normalized,xt=nt.itemSize,Dt=t.get(nt);if(Dt===void 0)continue;let K=Dt.buffer,mt=Dt.type,yt=Dt.bytesPerElement,It=mt===n.INT||mt===n.UNSIGNED_INT||nt.gpuType===vl;if(nt.isInterleavedBufferAttribute){let bt=nt.data,zt=bt.isInterleavedBuffer===!0?bt.stride:bt.itemSize,Ce=nt.offset;if(bt.isInstancedInterleavedBuffer||bt.isInstancedBufferAttribute){for(let kt=0;kt<q.locationSize;kt++)g(q.location+kt,bt.meshPerAttribute);P.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let kt=0;kt<q.locationSize;kt++)m(q.location+kt);n.bindBuffer(n.ARRAY_BUFFER,K);for(let kt=0;kt<q.locationSize;kt++)v(q.location+kt,xt/q.locationSize,mt,ct,zt*yt,(Ce+xt/q.locationSize*kt)*yt,It)}else{if(nt.isInstancedBufferAttribute){for(let bt=0;bt<q.locationSize;bt++)g(q.location+bt,nt.meshPerAttribute);P.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let bt=0;bt<q.locationSize;bt++)m(q.location+bt);n.bindBuffer(n.ARRAY_BUFFER,K);for(let bt=0;bt<q.locationSize;bt++)v(q.location+bt,xt/q.locationSize,mt,ct,xt*yt,xt/q.locationSize*bt*yt,It)}}else if(B!==void 0){let ct=B[Z];if(ct!==void 0)switch(ct.length){case 2:n.vertexAttrib2fv(q.location,ct);break;case 3:n.vertexAttrib3fv(q.location,ct);break;case 4:n.vertexAttrib4fv(q.location,ct);break;default:n.vertexAttrib1fv(q.location,ct)}}}}_()}function S(){R();for(let P in i){let D=i[P];for(let L in D){let N=D[L];for(let X in N){let $=N[X];for(let B in $)h($[B].object),delete $[B];delete N[X]}}delete i[P]}}function w(P){if(i[P.id]===void 0)return;let D=i[P.id];for(let L in D){let N=D[L];for(let X in N){let $=N[X];for(let B in $)h($[B].object),delete $[B];delete N[X]}}delete i[P.id]}function b(P){for(let D in i){let L=i[D];for(let N in L){let X=L[N];if(X[P.id]===void 0)continue;let $=X[P.id];for(let B in $)h($[B].object),delete $[B];delete X[P.id]}}}function y(P){for(let D in i){let L=i[D],N=P.isInstancedMesh===!0?P.id:0,X=L[N];if(X!==void 0){for(let $ in X){let B=X[$];for(let Z in B)h(B[Z].object),delete B[Z];delete X[$]}delete L[N],Object.keys(L).length===0&&delete i[D]}}}function R(){A(),a=!0,s!==r&&(s=r,c(s.object))}function A(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:R,resetDefaultState:A,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfObject:y,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function sb(n,t,e){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function ab(n,t,e,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let b=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(b){return!(b!==Rn&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let y=b===si&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==mn&&b!==Vn&&!y&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(b){if(b==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Bt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Bt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Bt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:M,maxSamples:S,samples:w}}function ob(n){let t=this,e=null,i=0,r=!1,s=!1,a=new ii,o=new Gt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||r;return r=d,i=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=n.get(u);if(!r||p===null||p.length===0||s&&!m)s?h(null):c();else{let _=s?0:i,v=_*4,M=g.clippingState||null;l.value=M,M=h(p,d,v,f);for(let S=0;S!==v;++S)M[S]=e[S];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=f+x*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let v=0,M=f;v!==x;++v,M+=4)a.copy(u[v]).applyMatrix4(_,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var ip=256,lb=3,cb=20,Sp=256,yp=16,hb=3,ub=new z,db=new se,lc=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ac(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,r=100,s={}){let{size:a=256,position:o=ub}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(db));let m=new Rs(i,r,h);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ip,nc(t))}_fromTexture(t,e){t.mapping===qi||t.mapping===gr?this._setSize(t.image.length===0?ip:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=oc(t,!1,!1),i=Math.log2(t)-lb;for(let r=0;r<=i;r++)e.texture.mipmaps.push({width:t>>r,height:t>>r});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=oc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=fb(),this._integrationMaterial=pb());let e=this._cubeSize,i=t.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/yp);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-hb)s.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Sp*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=mb());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,i),r.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,i)}};function fb(){return Ds("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Sp}u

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
	`)}function pb(){return Ds("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:yp}},`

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
	`)}function mb(){return Ds("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${cb}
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
	`)}function gb(n){let t=new WeakMap,e=new WeakMap,i=null;function r(d,f=!1){return d==null?null:f?a(d):s(d)}function s(d){if(d&&d.isTexture){let f=d.mapping;if(f===Ta||f===Aa)if(t.has(d)){let p=t.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new Ua(p.height);return x.fromEquirectangularTexture(n,d),t.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Ta||f===Aa,x=f===qi||f===gr;if(p||x){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new lc(n)),m=p?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let _=d.image;return p&&_&&_.height>0||x&&_&&l(_)?(i===null&&(i=new lc(n)),m=p?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===Ta?d.mapping=qi:f===Aa&&(d.mapping=gr),d}function l(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:u}}function xb(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let r=n.getExtension(i);return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let r=e(i);return r===null&&Si("WebGLRenderer: "+i+" extension not supported."),r}}}function bb(n,t,e,i){let r={},s=new WeakMap,a=new FinalizationRegistry(p=>delete r[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete r[p.id],a.unregister(p);let x=s.get(p);x&&(t.remove(x),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return r[x.id]!==void 0||(x.addEventListener("dispose",o),r[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)t.update(x[m],n.ARRAY_BUFFER)}function u(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let _=x!==null?x.count:m.count-1,v=m.count>=65535?ga:ma,M=new v(Math.ceil(_/3)*6,1),S=M.array;if(x!==null){let b=x.array;g=x.version;for(let y=0,R=0;y<_;y+=3){let A=b[y+0],P=b[y+1],D=b[y+2];S[R++]=A,S[R++]=P,S[R++]=P,S[R++]=D,S[R++]=D,S[R++]=A}}else{g=m.version;for(let b=0,y=0;b<_;b+=3){let R=b+0,A=b+1,P=b+2;S[y++]=R,S[y++]=A,S[y++]=A,S[y++]=P,S[y++]=P,S[y++]=R}}M.version=g;let w=s.get(p);w&&t.remove(w),s.set(p,M)}function d(p){let x=s.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return s.get(p)}function f(){for(let p in r){let x=r[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function _b(n,t,e){let i;function r(u){i=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function l(u,d){n.drawElements(i,d,s,u*a),e.update(d,i,1)}function c(u,d,f){f!==0&&(n.drawElementsInstanced(i,d,s,u*a,f),e.update(d,i,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,u,0,f);let x=0;for(let m=0;m<f;m++)x+=d[m];e.update(x,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function vb(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(s/3);break;case n.LINES:e.lines+=o*(s/2);break;case n.LINE_STRIP:e.lines+=o*(s-1);break;case n.LINE_LOOP:e.lines+=o*s;break;case n.POINTS:e.points+=o*s;break;default:Ot("WebGLInfo: Unknown draw mode:",a);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function Mb(n,t,e){let i=new WeakMap,r=new pe;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let R=function(){b.dispose(),i.delete(o),o.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],v=0;f===!0&&(v=1),p===!0&&(v=2),x===!0&&(v=3);let M=o.attributes.position.count*v,S=1;M>t.maxTextureSize&&(S=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let w=new Float32Array(M*S*4*u),b=new ur(w,M,S,u);b.type=Vn,b.needsUpdate=!0;let y=v*4;for(let A=0;A<u;A++){let P=m[A],D=g[A],L=_[A],N=M*S*4*A;for(let X=0;X<P.count;X++){let $=X*y;f===!0&&(r.fromBufferAttribute(P,X),w[N+$+0]=r.x,w[N+$+1]=r.y,w[N+$+2]=r.z,w[N+$+3]=0),p===!0&&(r.fromBufferAttribute(D,X),w[N+$+4]=r.x,w[N+$+5]=r.y,w[N+$+6]=r.z,w[N+$+7]=0),x===!0&&(r.fromBufferAttribute(L,X),w[N+$+8]=r.x,w[N+$+9]=r.y,w[N+$+10]=r.z,w[N+$+11]=L.itemSize===4?r.w:1)}}d={count:u,texture:b,size:new Kt(M,S)},i.set(o,d),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function wb(n,t,e,i,r){let s=new WeakMap;function a(c){let h=r.render.frame,u=c.geometry,d=t.get(c,u);if(s.get(d)!==h&&(t.update(d),s.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return d}function o(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Sb={[Vh]:"LINEAR_TONE_MAPPING",[Wh]:"REINHARD_TONE_MAPPING",[Xh]:"CINEON_TONE_MAPPING",[qh]:"ACES_FILMIC_TONE_MAPPING",[$h]:"AGX_TONE_MAPPING",[Zh]:"NEUTRAL_TONE_MAPPING",[Yh]:"CUSTOM_TONE_MAPPING"};function yb(n,t,e,i,r,s){let a=new Tn(t,e,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new _n;h.setAttribute("position",new We([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new We([0,2,0,0,2,0],2));let u=new sl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Te(h,u),f=new As(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,_=null,v=[],M=!1,S=performance.now();this.setSize=function(w,b){a.setSize(w,b),o!==null&&o.setSize(w,b),l!==null&&l.setSize(w,b);for(let y=0;y<v.length;y++){let R=v[y];R.setSize&&R.setSize(w,b)}},this.setEffects=function(w){v=w,M=v.length>0&&v[0].isRenderPass===!0;let b=a.width,y=a.height;v.length>0&&o===null&&(o=new Tn(b,y,{type:si,depthBuffer:!1,stencilBuffer:!1}),l=new Tn(b,y,{type:si,depthBuffer:!1,stencilBuffer:!1}));let R=r===!0&&v.some(A=>A.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new Xi(b,y),s===!0&&(c.format=Ci,c.type=qr)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let A=0;A<v.length;A++){let P=v[A];P.setSize&&P.setSize(b,y),R&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(w,b){if(m||w.toneMapping===Hn&&v.length===0)return!1;if(_=b,b!==null){let y=b.width,R=b.height;(a.width!==y||a.height!==R)&&this.setSize(y,R)}return M===!1&&w.setRenderTarget(a),g=w.toneMapping,w.toneMapping=Hn,!0},this.hasRenderPass=function(){return M},this.end=function(w){w.toneMapping=g,m=!0;let b=performance.now(),y=(b-S)/1e3;S=b;let R=a,A=o;for(let P=0;P<v.length;P++){let D=v[P];D.enabled!==!1&&(D.render(w,A,R,y),D.needsSwap!==!1&&(R=A,A=A===o?l:o))}if(p!==w.outputColorSpace||x!==w.toneMapping){p=w.outputColorSpace,x=w.toneMapping,u.defines={},Zt.getTransfer(p)===he&&(u.defines.SRGB_TRANSFER="");let P=Sb[x];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=R.texture,w.setRenderTarget(_),w.render(d,f),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Ep=new bn,Tp=new Xi(1,1),Ap=new va(1),Rp=new ur,Cp=new tl,Pp=new _a,rp=[],sp=[],ap=new Float32Array(16),op=new Float32Array(9),lp=new Float32Array(4);function ks(n,t,e){let i=n[0];if(i<=0||i>0)return n;let r=t*e,s=rp[r];if(s===void 0&&(s=new Float32Array(r),rp[r]=s),t!==0){i.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(s,o)}return s}function ze(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ge(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function hc(n,t){let e=sp[t];e===void 0&&(e=new Int32Array(t),sp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Eb(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Tb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;n.uniform2fv(this.addr,t),Ge(e,t)}}function Ab(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ze(e,t))return;n.uniform3fv(this.addr,t),Ge(e,t)}}function Rb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;n.uniform4fv(this.addr,t),Ge(e,t)}}function Cb(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ge(e,t)}else{if(ze(e,i))return;lp.set(i),n.uniformMatrix2fv(this.addr,!1,lp),Ge(e,i)}}function Pb(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ge(e,t)}else{if(ze(e,i))return;op.set(i),n.uniformMatrix3fv(this.addr,!1,op),Ge(e,i)}}function Ib(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ge(e,t)}else{if(ze(e,i))return;ap.set(i),n.uniformMatrix4fv(this.addr,!1,ap),Ge(e,i)}}function Lb(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Db(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;n.uniform2iv(this.addr,t),Ge(e,t)}}function kb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;n.uniform3iv(this.addr,t),Ge(e,t)}}function Nb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;n.uniform4iv(this.addr,t),Ge(e,t)}}function Ub(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Ob(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;n.uniform2uiv(this.addr,t),Ge(e,t)}}function Fb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;n.uniform3uiv(this.addr,t),Ge(e,t)}}function Bb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;n.uniform4uiv(this.addr,t),Ge(e,t)}}function uc(n){return n.version===0&&(n.compareFunction=lu,n.needsUpdate=!0),n}function zb(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=uc(Tp):s=Ep,e.setTexture2D(t||s,r)}function Gb(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||Cp,r)}function Hb(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=uc(Ap):s=Pp,e.setTextureCube(t||s,r)}function Vb(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||Rp,r)}function Wb(n){switch(n){case 5126:return Eb;case 35664:return Tb;case 35665:return Ab;case 35666:return Rb;case 35674:return Cb;case 35675:return Pb;case 35676:return Ib;case 5124:case 35670:return Lb;case 35667:case 35671:return Db;case 35668:case 35672:return kb;case 35669:case 35673:return Nb;case 5125:return Ub;case 36294:return Ob;case 36295:return Fb;case 36296:return Bb;case 35678:case 36198:case 36298:case 36306:case 35682:return zb;case 35679:case 36299:case 36307:return Gb;case 35680:case 36300:case 36308:case 36293:return Hb;case 36289:case 36303:case 36311:case 36292:return Vb}}function Xb(n,t){n.uniform1fv(this.addr,t)}function qb(n,t){let e=ks(t,this.size,2);n.uniform2fv(this.addr,e)}function Yb(n,t){let e=ks(t,this.size,3);n.uniform3fv(this.addr,e)}function $b(n,t){let e=ks(t,this.size,4);n.uniform4fv(this.addr,e)}function Zb(n,t){let e=ks(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Jb(n,t){let e=ks(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Kb(n,t){let e=ks(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function jb(n,t){n.uniform1iv(this.addr,t)}function Qb(n,t){n.uniform2iv(this.addr,t)}function t_(n,t){n.uniform3iv(this.addr,t)}function e_(n,t){n.uniform4iv(this.addr,t)}function n_(n,t){n.uniform1uiv(this.addr,t)}function i_(n,t){n.uniform2uiv(this.addr,t)}function r_(n,t){n.uniform3uiv(this.addr,t)}function s_(n,t){n.uniform4uiv(this.addr,t)}function a_(n,t,e){let i=this.cache,r=t.length,s=hc(e,r);ze(i,s)||(n.uniform1iv(this.addr,s),Ge(i,s));let a;this.type===n.SAMPLER_2D_SHADOW?a=uc(Tp):a=Ep;for(let o=0;o!==r;++o)e.setTexture2D(t[o]||a,s[o])}function o_(n,t,e){let i=this.cache,r=t.length,s=hc(e,r);ze(i,s)||(n.uniform1iv(this.addr,s),Ge(i,s));for(let a=0;a!==r;++a)e.setTexture3D(t[a]||Cp,s[a])}function l_(n,t,e){let i=this.cache,r=t.length,s=hc(e,r);ze(i,s)||(n.uniform1iv(this.addr,s),Ge(i,s));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=uc(Ap):a=Pp;for(let o=0;o!==r;++o)e.setTextureCube(t[o]||a,s[o])}function c_(n,t,e){let i=this.cache,r=t.length,s=hc(e,r);ze(i,s)||(n.uniform1iv(this.addr,s),Ge(i,s));for(let a=0;a!==r;++a)e.setTexture2DArray(t[a]||Rp,s[a])}function h_(n){switch(n){case 5126:return Xb;case 35664:return qb;case 35665:return Yb;case 35666:return $b;case 35674:return Zb;case 35675:return Jb;case 35676:return Kb;case 5124:case 35670:return jb;case 35667:case 35671:return Qb;case 35668:case 35672:return t_;case 35669:case 35673:return e_;case 5125:return n_;case 36294:return i_;case 36295:return r_;case 36296:return s_;case 35678:case 36198:case 36298:case 36306:case 35682:return a_;case 35679:case 36299:case 36307:return o_;case 35680:case 36300:case 36308:case 36293:return l_;case 36289:case 36303:case 36311:case 36292:return c_}}var xu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Wb(e.type)}},bu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=h_(e.type)}},_u=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(t,e[o.id],i)}}},pu=/(\w+)(\])?(\[|\.)?/g;function cp(n,t){n.seq.push(t),n.map[t.id]=t}function u_(n,t,e){let i=n.name,r=i.length;for(pu.lastIndex=0;;){let s=pu.exec(i),a=pu.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){cp(e,c===void 0?new xu(o,n,t):new bu(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new _u(o),cp(e,u)),e=u}}}var Ls=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);u_(o,l,this)}let r=[],s=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(t,e,i,r){let s=this.map[e];s!==void 0&&s.setValue(t,i,r)}setOptional(t,e,i){let r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let s=0,a=e.length;s!==a;++s){let o=e[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,r)}}static seqWithValue(t,e){let i=[];for(let r=0,s=t.length;r!==s;++r){let a=t[r];a.id in e&&i.push(a)}return i}};function hp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var d_=37297,f_=0;function p_(n,t){let e=n.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var up=new Gt;function m_(n){Zt._getMatrix(up,Zt.workingColorSpace,n);let t=`mat3( ${up.elements.map(e=>e.toFixed(4))} )`;switch(Zt.getTransfer(n)){case ca:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return Bt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function dp(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=(n.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+p_(n.getShaderSource(t),o)}else return s}function g_(n,t){let e=m_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var x_={[Vh]:"Linear",[Wh]:"Reinhard",[Xh]:"Cineon",[qh]:"ACESFilmic",[$h]:"AgX",[Zh]:"Neutral",[Yh]:"Custom"};function b_(n,t){let e=x_[t];return e===void 0?(Bt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var sc=new z;function __(){Zt.getLuminanceCoefficients(sc);let n=sc.x.toFixed(4),t=sc.y.toFixed(4),e=sc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function v_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Na).join(`
`)}function M_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function w_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(t,r),a=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Na(n){return n!==""}function fp(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function pp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var S_=/^[ \t]*#include +<([\w\d./]+)>/gm;function vu(n){return n.replace(S_,y_)}function y_(n,t){let e=Yt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return vu(e)}var E_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mp(n){return n.replace(E_,T_)}function T_(n,t,e,i){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function gp(n){let t=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var A_={[Ea]:"SHADOWMAP_TYPE_PCF",[Cs]:"SHADOWMAP_TYPE_VSM"};function R_(n){return A_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var C_={[gr]:"ENVMAP_MODE_REFRACTION"};function P_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":C_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var I_={[Hh]:"ENVMAP_BLENDING_MULTIPLY",[Df]:"ENVMAP_BLENDING_MIX",[kf]:"ENVMAP_BLENDING_ADD"};function L_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":I_[n.combine]||"ENVMAP_BLENDING_NONE"}function D_(n,t,e,i){let r=n.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,l=R_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=P_(e),u=L_(e),d=v_(e),f=M_(s),p=r.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Na).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Na).join(`
`),m.length>0&&(m+=`
`)):(x=[gp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Na).join(`
`),m=[gp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Hn?"#define TONE_MAPPING":"",e.toneMapping!==Hn?Yt.tonemapping_pars_fragment:"",e.toneMapping!==Hn?b_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,g_("linearToOutputTexel",e.outputColorSpace),__(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Na).join(`
`)),a=vu(a),a=fp(a,e),a=pp(a,e),o=vu(o),o=fp(o,e),o=pp(o,e),a=mp(a),o=mp(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===$i?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===$i?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+x+a,v=g+m+o,M=hp(r,r.VERTEX_SHADER,_),S=hp(r,r.FRAGMENT_SHADER,v);r.attachShader(p,M),r.attachShader(p,S),e.index0AttributeName!==void 0?r.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function w(A){if(n.debug.checkShaderErrors){let P=r.getProgramInfoLog(p)||"",D=r.getShaderInfoLog(M)||"",L=r.getShaderInfoLog(S)||"",N=P.trim(),X=D.trim(),$=L.trim(),B=!0,Z=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,p,M,S);else{let q=dp(r,M,"vertex"),nt=dp(r,S,"fragment");Ot("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+N+`
`+q+`
`+nt)}else N!==""?Bt("WebGLProgram: Program Info Log:",N):(X===""||$==="")&&(Z=!1);Z&&(A.diagnostics={runnable:B,programLog:N,vertexShader:{log:X,prefix:x},fragmentShader:{log:$,prefix:m}})}r.deleteShader(M),r.deleteShader(S),b=new Ls(r,p),y=w_(r,p)}let b;this.getUniforms=function(){return b===void 0&&w(this),b};let y;this.getAttributes=function(){return y===void 0&&w(this),y};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=r.getProgramParameter(p,d_)),R},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=f_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=S,this}var k_=0,Mu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let r=this._getShaderCacheForMaterial(t);return r.has(e)===!1&&(r.add(e),e.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new wu(t),e.set(t,i)),i}},wu=class{constructor(t){this.id=k_++,this.code=t,this.usedTimes=0}};function N_(n){return n===xr||n===La||n===Da}function U_(n,t,e,i,r,s){let a=new fa,o=new Mu,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(b){return l.add(b),b===0?"uv":`uv${b}`}function p(b,y,R,A,P,D){let L=A.fog,N=P.geometry,X=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?A.environment:null,$=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,B=t.get(b.envMap||X,$),Z=d[b.type],q=i.precision;b.precision!==null&&(q=i.getMaxPrecision(b.precision),q!==b.precision&&Bt("WebGLProgram.getParameters:",b.precision,"not supported, using",q,"instead."));let nt=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ct=nt!==void 0?nt.length:0,xt=0;N.morphAttributes.position!==void 0&&(xt=1),N.morphAttributes.normal!==void 0&&(xt=2),N.morphAttributes.color!==void 0&&(xt=3);let Dt,K,mt,yt;if(Z){let vt=Ii[Z];Dt=vt.vertexShader,K=vt.fragmentShader}else{Dt=b.vertexShader,K=b.fragmentShader;let vt=o.getVertexShaderStage(b),qt=o.getFragmentShaderStage(b);o.update(b,vt,qt),mt=vt.id,yt=qt.id}let It=n.getRenderTarget(),bt=n.state.buffers.depth.getReversed(),zt=P.isInstancedMesh===!0,Ce=P.isBatchedMesh===!0,kt=!!b.map,ae=!!b.matcap,de=!!B,Qt=de&&B.isPMREMTexture===!0,$e=!!b.aoMap,Pe=!!b.lightMap,Nn=!!b.bumpMap&&b.wireframe===!1,Se=!!b.normalMap,Jn=!!b.displacementMap,Ze=!!b.emissiveMap,Mn=!!b.metalnessMap,Un=!!b.roughnessMap,On=b.anisotropy>0,U=b.clearcoat>0,Fn=b.diffuseRoughness>0,ye=b.dispersion>0,Ee=b.retroreflectivity>0,ut=b.iridescence>0,Oe=b.sheen>0,Nt=b.transmission>0,Ht=On&&!!b.anisotropyMap,C=U&&!!b.clearcoatMap,E=U&&!!b.clearcoatNormalMap,G=U&&!!b.clearcoatRoughnessMap,it=Fn&&!!b.diffuseRoughnessMap,tt=ut&&!!b.iridescenceMap,lt=ut&&!!b.iridescenceThicknessMap,dt=Oe&&!!b.sheenColorMap,j=Oe&&!!b.sheenRoughnessMap,Q=!!b.specularMap,ht=!!b.specularColorMap,Et=!!b.specularIntensityMap,I=Nt&&!!b.transmissionMap,J=Nt&&!!b.thicknessMap,rt=!!b.gradientMap,ot=!!b.alphaMap,gt=b.alphaTest>0,_t=!!b.alphaHash,Ut=!!b.extensions,st=Hn;b.toneMapped&&(It===null||It.isXRRenderTarget===!0)&&(st=n.toneMapping);let Xt=Qt?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Ct={shaderID:Z,shaderType:b.type,shaderName:b.name,vertexShader:Dt,fragmentShader:K,defines:b.defines,customVertexShaderID:mt,customFragmentShaderID:yt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:q,batching:Ce,batchingColor:Ce&&P._colorsTexture!==null,instancing:zt,instancingColor:zt&&P.instanceColor!==null,instancingMorph:zt&&P.morphTexture!==null,outputColorSpace:It===null?n.outputColorSpace:It.isXRRenderTarget===!0?It.texture.colorSpace:Zt.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:kt,matcap:ae,envMap:de,envMapMode:de&&B.mapping,envMapPMREM:Qt,envMapMaxLod:Qt?Xt.length-1:null,envMapSize:Qt?Xt[0].width:null,aoMap:$e,lightMap:Pe,bumpMap:Nn,normalMap:Se,displacementMap:Jn,emissiveMap:Ze,normalMapObjectSpace:Se&&b.normalMapType===Of,normalMapTangentSpace:Se&&b.normalMapType===su,packedNormalMap:Se&&b.normalMapType===su&&N_(b.normalMap.format),metalnessMap:Mn,roughnessMap:Un,anisotropy:On,anisotropyMap:Ht,clearcoat:U,clearcoatMap:C,clearcoatNormalMap:E,clearcoatRoughnessMap:G,diffuseRoughness:Fn,diffuseRoughnessMap:it,dispersion:ye,retroreflection:Ee,iridescence:ut,iridescenceMap:tt,iridescenceThicknessMap:lt,sheen:Oe,sheenColorMap:dt,sheenRoughnessMap:j,specularMap:Q,specularColorMap:ht,specularIntensityMap:Et,transmission:Nt,transmissionMap:I,thicknessMap:J,gradientMap:rt,opaque:b.transparent===!1&&b.blending===Ps&&b.alphaToCoverage===!1,alphaMap:ot,alphaTest:gt,alphaHash:_t,combine:b.combine,mapUv:kt&&f(b.map.channel),aoMapUv:$e&&f(b.aoMap.channel),lightMapUv:Pe&&f(b.lightMap.channel),bumpMapUv:Nn&&f(b.bumpMap.channel),normalMapUv:Se&&f(b.normalMap.channel),displacementMapUv:Jn&&f(b.displacementMap.channel),emissiveMapUv:Ze&&f(b.emissiveMap.channel),metalnessMapUv:Mn&&f(b.metalnessMap.channel),roughnessMapUv:Un&&f(b.roughnessMap.channel),anisotropyMapUv:Ht&&f(b.anisotropyMap.channel),clearcoatMapUv:C&&f(b.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&f(b.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&f(b.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&f(b.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&f(b.sheenColorMap.channel),sheenRoughnessMapUv:j&&f(b.sheenRoughnessMap.channel),specularMapUv:Q&&f(b.specularMap.channel),specularColorMapUv:ht&&f(b.specularColorMap.channel),specularIntensityMapUv:Et&&f(b.specularIntensityMap.channel),transmissionMapUv:I&&f(b.transmissionMap.channel),thicknessMapUv:J&&f(b.thicknessMap.channel),alphaMapUv:ot&&f(b.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Se||On),vertexNormals:!!N.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!N.attributes.uv&&(kt||ot),fog:!!L,useFog:b.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||N.attributes.normal===void 0&&Se===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:bt,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:xt,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(vt=>vt.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:st,decodeVideoTexture:kt&&b.map.isVideoTexture===!0&&Zt.getTransfer(b.map.colorSpace)===he,decodeVideoTextureEmissive:Ze&&b.emissiveMap.isVideoTexture===!0&&Zt.getTransfer(b.emissiveMap.colorSpace)===he,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Je,flipSided:b.side===pn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ut&&b.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&b.extensions.multiDraw===!0||Ce)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ct.vertexUv1s=l.has(1),Ct.vertexUv2s=l.has(2),Ct.vertexUv3s=l.has(3),l.clear(),Ct}function x(b){let y=[];if(b.shaderID?y.push(b.shaderID):(y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID)),b.defines!==void 0)for(let R in b.defines)y.push(R),y.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(m(y,b),g(y,b)),y.push(b.customProgramCacheKey),y.join()}function m(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapPMREM),b.push(y.envMapMaxLod),b.push(y.envMapSize),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.diffuseRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.numSunLights),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numSunLightShadows),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbeGrids),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function g(b,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function _(b){let y=d[b.type],R;if(y){let A=Ii[y];R=Kf.clone(A.uniforms)}else R=b.uniforms;return R}function v(b,y){let R=h.get(y);return R!==void 0?++R.usedTimes:(R=new D_(n,y,b,r),c.push(R),h.set(y,R)),R}function M(b){if(--b.usedTimes===0){let y=c.indexOf(b);c[y]=c[c.length-1],c.pop(),h.delete(b.cacheKey),b.destroy()}}function S(b){o.remove(b)}function w(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:_,acquireProgram:v,releaseProgram:M,releaseShaderCache:S,programs:c,dispose:w}}function O_(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:s}}function F_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function xp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function bp(){let n=[],t=0,e=[],i=[],r=[];function s(){t=0,e.length=0,i.length=0,r.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,x,m,g){let _=n[t];return _===void 0?(_={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},n[t]=_):(_.id=d.id,_.object=d,_.geometry=f,_.material=p,_.materialVariant=a(d),_.groupOrder=x,_.renderOrder=d.renderOrder,_.z=m,_.group=g),t++,_}function l(d,f,p,x,m,g,_){_.reversedDepth===!0&&(m=-m);let v=o(d,f,p,x,m,g);p.transmission>0?i.push(v):p.transparent===!0?r.push(v):e.push(v)}function c(d,f,p,x,m,g){let _=o(d,f,p,x,m,g);p.transmission>0?i.unshift(_):p.transparent===!0?r.unshift(_):e.unshift(_)}function h(d,f){e.length>1&&e.sort(d||F_),i.length>1&&i.sort(f||xp),r.length>1&&r.sort(f||xp)}function u(){for(let d=t,f=n.length;d<f;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:u,sort:h}}function B_(){let n=new WeakMap;function t(i,r){let s=n.get(i),a;return s===void 0?(a=new bp,n.set(i,[a])):r>=s.length?(a=new bp,s.push(a)):a=s[r],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function z_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new z,color:new se};break;case"SpotLight":e={position:new z,direction:new z,color:new se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new se,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new se,groundColor:new se};break;case"RectAreaLight":e={color:new se,position:new z,halfWidth:new z,halfHeight:new z};break}return n[t.id]=e,e}}}function G_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var H_=0;function V_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function W_(n){let t=new z_,e=G_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new z,s=new ge,a=new ge;function o(c){let h=0,u=0,d=0,f=0,p=0,x=0,m=0,g=0,_=0,v=0,M=0,S=0,w=0,b=0,y=0,R=0;c.sort(V_);for(let P=0,D=c.length;P<D;P++){let L=c[P],N=L.color,X=L.intensity,$=L.distance,B=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===xr?B=L.shadow.map.texture:B=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=N.r*X,u+=N.g*X,d+=N.b*X;else if(L.isSunLight){let Z=t.get(L);if(Z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let q=L.shadow,nt=e.get(L);nt.shadowIntensity=q.intensity,nt.shadowBias=q.bias,nt.shadowNormalBias=q.normalBias,nt.shadowRadius=q.radius,nt.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[p]=nt,i.sunShadowMap[p]=B;let ct=q.getViewportCount();for(let xt=0;xt<ct;xt++)i.sunShadowMatrix[x+xt]=q.getMatrix(xt),i.sunShadowCascade[x+xt]=q._cascadeData[xt];x+=ct,p++}i.sun[f]=Z,f++}else if(L.isDirectionalLight){let Z=t.get(L);if(Z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let q=L.shadow,nt=e.get(L);nt.shadowIntensity=q.intensity,nt.shadowBias=q.bias,nt.shadowNormalBias=q.normalBias,nt.shadowRadius=q.radius,nt.shadowMapSize=q.mapSize,i.directionalShadow[m]=nt,i.directionalShadowMap[m]=B,i.directionalShadowMatrix[m]=L.shadow.matrix,S++}i.directional[m]=Z,m++}else if(L.isSpotLight){let Z=t.get(L);Z.position.setFromMatrixPosition(L.matrixWorld),Z.color.copy(N).multiplyScalar(X),Z.distance=$,Z.coneCos=Math.cos(L.angle),Z.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Z.decay=L.decay,i.spot[_]=Z;let q=L.shadow;if(L.map&&(i.spotLightMap[y]=L.map,y++,q.updateMatrices(L),L.castShadow&&R++),i.spotLightMatrix[_]=q.matrix,L.castShadow){let nt=e.get(L);nt.shadowIntensity=q.intensity,nt.shadowBias=q.bias,nt.shadowNormalBias=q.normalBias,nt.shadowRadius=q.radius,nt.shadowMapSize=q.mapSize,i.spotShadow[_]=nt,i.spotShadowMap[_]=B,b++}_++}else if(L.isRectAreaLight){let Z=t.get(L);Z.color.copy(N).multiplyScalar(X),Z.halfWidth.set(L.width*.5,0,0),Z.halfHeight.set(0,L.height*.5,0),i.rectArea[v]=Z,v++}else if(L.isPointLight){let Z=t.get(L);if(Z.color.copy(L.color).multiplyScalar(L.intensity),Z.distance=L.distance,Z.decay=L.decay,L.castShadow){let q=L.shadow,nt=e.get(L);nt.shadowIntensity=q.intensity,nt.shadowBias=q.bias,nt.shadowNormalBias=q.normalBias,nt.shadowRadius=q.radius,nt.shadowMapSize=q.mapSize,nt.shadowCameraNear=q.camera.near,nt.shadowCameraFar=q.camera.far,i.pointShadow[g]=nt,i.pointShadowMap[g]=B,i.pointShadowMatrix[g]=L.shadow.matrix,w++}i.point[g]=Z,g++}else if(L.isHemisphereLight){let Z=t.get(L);Z.skyColor.copy(L.color).multiplyScalar(X),Z.groundColor.copy(L.groundColor).multiplyScalar(X),i.hemi[M]=Z,M++}}v>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Mt.LTC_FLOAT_1,i.rectAreaLTC2=Mt.LTC_FLOAT_2):(i.rectAreaLTC1=Mt.LTC_HALF_1,i.rectAreaLTC2=Mt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let A=i.hash;(A.sunLength!==f||A.directionalLength!==m||A.pointLength!==g||A.spotLength!==_||A.rectAreaLength!==v||A.hemiLength!==M||A.numSunShadows!==p||A.numDirectionalShadows!==S||A.numPointShadows!==w||A.numSpotShadows!==b||A.numSpotMaps!==y)&&(i.sun.length=f,i.directional.length=m,i.spot.length=_,i.rectArea.length=v,i.point.length=g,i.hemi.length=M,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=b,i.spotShadowMap.length=b,i.spotLightMatrix.length=b+y-R,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=R,A.sunLength=f,A.directionalLength=m,A.pointLength=g,A.spotLength=_,A.rectAreaLength=v,A.hemiLength=M,A.numSunShadows=p,A.numDirectionalShadows=S,A.numPointShadows=w,A.numSpotShadows=b,A.numSpotMaps=y,i.version=H_++)}function l(c,h){let u=0,d=0,f=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let _=0,v=c.length;_<v;_++){let M=c[_];if(M.isSunLight){let S=i.sun[u];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(g),u++}else if(M.isDirectionalLight){let S=i.directional[d];S.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(g),d++}else if(M.isSpotLight){let S=i.spot[p];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let S=i.rectArea[x];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),a.identity(),s.copy(M.matrixWorld),s.premultiply(g),a.extractRotation(s),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let S=i.point[f];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){let S=i.hemi[m];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function _p(n){let t=new W_(n),e=[],i=[],r=[];function s(u){h.camera=u,e.length=0,i.length=0,r.length=0}function a(u){u.isLightProbeGrid?r.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),r.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function X_(n){let t=new WeakMap;function e(r,s=0){let a=t.get(r),o;return a===void 0?(o=new _p(n),t.set(r,[o])):s>=a.length?(o=new _p(n),a.push(o)):o=a[s],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var q_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Y_=`uniform sampler2D shadow_pass;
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
}`,$_=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],Z_=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],vp=new ge,ka=new z,mu=new z;function J_(n,t,e){let i=new Hr,r=new Kt,s=new Kt,a=new pe,o=new al,l=new ol,c={},h=e.maxTextureSize,u={[Gn]:pn,[pn]:Gn,[Je]:Je},d=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Kt},radius:{value:4}},vertexShader:q_,fragmentShader:Y_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new _n;p.setAttribute("position",new En(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Te(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ea;let g=this.type;this.render=function(w,b,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===pf&&(Bt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ea);let R=n.getRenderTarget(),A=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),D=n.state;D.setBlending(Vr),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let L=g!==this.type;L&&b.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(X=>X.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,X=w.length;N<X;N++){let $=w[N],B=$.shadow;if(B===void 0){Bt("WebGLShadowMap:",$,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);let Z=B.getFrameExtents();r.multiply(Z),s.copy(B.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/Z.x),r.x=s.x*Z.x,B.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/Z.y),r.y=s.y*Z.y,B.mapSize.y=s.y));let q=n.state.buffers.depth.getReversed();if(B.camera._reversedDepth=q,B.map===null||L===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Cs){if($.isPointLight){Bt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Tn(r.x,r.y,{format:xr,type:si,minFilter:fn,magFilter:fn,generateMipmaps:!1}),B.map.texture.name=$.name+".shadowMap",B.map.depthTexture=new Xi(r.x,r.y,Vn),B.map.depthTexture.name=$.name+".shadowMapDepth",B.map.depthTexture.format=yi,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=ve,B.map.depthTexture.magFilter=ve}else $.isPointLight?(B.map=new Ua(r.x),B.map.depthTexture=new va(r.x,ri)):(B.map=new Tn(r.x,r.y),B.map.depthTexture=new Xi(r.x,r.y,ri)),B.map.depthTexture.name=$.name+".shadowMap",B.map.depthTexture.format=yi,this.type===Ea?(B.map.depthTexture.compareFunction=q?ou:au,B.map.depthTexture.minFilter=fn,B.map.depthTexture.magFilter=fn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=ve,B.map.depthTexture.magFilter=ve);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==r.x||B.map.height!==r.y)&&B.map.setSize(r.x,r.y);let nt=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();$.isPointLight!==!0&&B.updateMatrices($,y);let ct=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:y.layers;for(let xt=0;xt<nt;xt++){let Dt=B.getCamera(xt);if($.isPointLight){let K=B.camera,mt=B.matrix,yt=$.distance||K.far;yt!==K.far&&(K.far=yt,K.updateProjectionMatrix()),ka.setFromMatrixPosition($.matrixWorld),K.position.copy(ka),mu.copy(K.position),mu.add($_[xt]),K.up.copy(Z_[xt]),K.lookAt(mu),K.updateMatrixWorld(),mt.makeTranslation(-ka.x,-ka.y,-ka.z),vp.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),B._frustum.setFromProjectionMatrix(vp,K.coordinateSystem,K.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)n.setRenderTarget(B.map,xt),n.clear();else{xt===0&&(n.setRenderTarget(B.map),n.clear());let K=B.getViewport(xt);a.set(s.x*K.x,s.y*K.y,s.x*K.z,s.y*K.w),D.viewport(a)}i=B.getFrustum(xt),M(b,y,Dt,$,ct,this.type)}B.isPointLightShadow!==!0&&this.type===Cs&&_(B,y),B.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(R,A,P)};function _(w,b){let y=t.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new Tn(r.x,r.y,{format:xr,type:si}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(b,null,y,d,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(b,null,y,f,x,null)}function v(w,b,y,R){let A=null,P=y.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)A=P;else if(A=y.isPointLight===!0?l:o,n.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let D=A.uuid,L=b.uuid,N=c[D];N===void 0&&(N={},c[D]=N);let X=N[L];X===void 0&&(X=A.clone(),N[L]=X,b.addEventListener("dispose",S)),A=X}if(A.visible=b.visible,A.wireframe=b.wireframe,R===Cs?A.side=b.shadowSide!==null?b.shadowSide:b.side:A.side=b.shadowSide!==null?b.shadowSide:u[b.side],A.alphaMap=b.alphaMap,A.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,A.map=b.map,A.clipShadows=b.clipShadows,A.clippingPlanes=b.clippingPlanes,A.clipIntersection=b.clipIntersection,A.displacementMap=b.displacementMap,A.displacementScale=b.displacementScale,A.displacementBias=b.displacementBias,A.wireframeLinewidth=b.wireframeLinewidth,A.linewidth=b.linewidth,y.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let D=n.properties.get(A);D.light=y}return A}function M(w,b,y,R,A,P){if(w.visible===!1)return;if(w.layers.test(A)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&P===Cs)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,w.matrixWorld);let N=t.update(w),X=w.material;if(Array.isArray(X)){let $=N.groups;for(let B=0,Z=$.length;B<Z;B++){let q=$[B],nt=X[q.materialIndex];if(nt&&nt.visible){let ct=v(w,nt,R,P);w.onBeforeShadow(n,w,b,y,N,ct,q),n.renderBufferDirect(y,null,N,ct,w,q),w.onAfterShadow(n,w,b,y,N,ct,q)}}}else if(X.visible){let $=v(w,X,R,P);w.onBeforeShadow(n,w,b,y,N,$,null),n.renderBufferDirect(y,null,N,$,w,null),w.onAfterShadow(n,w,b,y,N,$,null)}}let L=w.children;for(let N=0,X=L.length;N<X;N++)M(L[N],b,y,R,A,P)}function S(w){w.target.removeEventListener("dispose",S);for(let y in c){let R=c[y],A=w.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function K_(n,t){function e(){let I=!1,J=new pe,rt=null,ot=new pe(0,0,0,0);return{setMask:function(gt){rt!==gt&&!I&&(n.colorMask(gt,gt,gt,gt),rt=gt)},setLocked:function(gt){I=gt},setClear:function(gt,_t,Ut,st,Xt){Xt===!0&&(gt*=st,_t*=st,Ut*=st),J.set(gt,_t,Ut,st),ot.equals(J)===!1&&(n.clearColor(gt,_t,Ut,st),ot.copy(J))},reset:function(){I=!1,rt=null,ot.set(-1,0,0,0)}}}function i(){let I=!1,J=!1,rt=null,ot=null,gt=null;return{setReversed:function(_t){if(J!==_t){let Ut=t.get("EXT_clip_control");_t?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),J=_t;let st=gt;gt=null,this.setClear(st)}},getReversed:function(){return J},setTest:function(_t){_t?bt(n.DEPTH_TEST):zt(n.DEPTH_TEST)},setMask:function(_t){rt!==_t&&!I&&(n.depthMask(_t),rt=_t)},setFunc:function(_t){if(J&&(_t=Yf[_t]),ot!==_t){switch(_t){case Go:n.depthFunc(n.NEVER);break;case Ho:n.depthFunc(n.ALWAYS);break;case Vo:n.depthFunc(n.LESS);break;case vs:n.depthFunc(n.LEQUAL);break;case Wo:n.depthFunc(n.EQUAL);break;case Xo:n.depthFunc(n.GEQUAL);break;case qo:n.depthFunc(n.GREATER);break;case Yo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ot=_t}},setLocked:function(_t){I=_t},setClear:function(_t){gt!==_t&&(gt=_t,J&&(_t=1-_t),n.clearDepth(_t))},reset:function(){I=!1,rt=null,ot=null,gt=null,J=!1}}}function r(){let I=!1,J=null,rt=null,ot=null,gt=null,_t=null,Ut=null,st=null,Xt=null;return{setTest:function(Ct){I||(Ct?bt(n.STENCIL_TEST):zt(n.STENCIL_TEST))},setMask:function(Ct){J!==Ct&&!I&&(n.stencilMask(Ct),J=Ct)},setFunc:function(Ct,vt,qt){(rt!==Ct||ot!==vt||gt!==qt)&&(n.stencilFunc(Ct,vt,qt),rt=Ct,ot=vt,gt=qt)},setOp:function(Ct,vt,qt){(_t!==Ct||Ut!==vt||st!==qt)&&(n.stencilOp(Ct,vt,qt),_t=Ct,Ut=vt,st=qt)},setLocked:function(Ct){I=Ct},setClear:function(Ct){Xt!==Ct&&(n.clearStencil(Ct),Xt=Ct)},reset:function(){I=!1,J=null,rt=null,ot=null,gt=null,_t=null,Ut=null,st=null,Xt=null}}}let s=new e,a=new i,o=new r,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],x=null,m=!1,g=null,_=null,v=null,M=null,S=null,w=null,b=null,y=new se(0,0,0),R=0,A=!1,P=null,D=null,L=null,N=null,X=null,$=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,Z=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(q)[1]),B=Z>=1):q.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),B=Z>=2);let nt=null,ct={},xt=n.getParameter(n.SCISSOR_BOX),Dt=n.getParameter(n.VIEWPORT),K=new pe().fromArray(xt),mt=new pe().fromArray(Dt);function yt(I,J,rt,ot){let gt=new Uint8Array(4),_t=n.createTexture();n.bindTexture(I,_t),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ut=0;Ut<rt;Ut++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(J,0,n.RGBA,1,1,ot,0,n.RGBA,n.UNSIGNED_BYTE,gt):n.texImage2D(J+Ut,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,gt);return _t}let It={};It[n.TEXTURE_2D]=yt(n.TEXTURE_2D,n.TEXTURE_2D,1),It[n.TEXTURE_CUBE_MAP]=yt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),It[n.TEXTURE_2D_ARRAY]=yt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),It[n.TEXTURE_3D]=yt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),bt(n.DEPTH_TEST),a.setFunc(vs),Se(!1),Jn(Uh),bt(n.CULL_FACE),Pe(Vr);function bt(I){h[I]!==!0&&(n.enable(I),h[I]=!0)}function zt(I){h[I]!==!1&&(n.disable(I),h[I]=!1)}function Ce(I,J){return I===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===J&&d[n.READ_FRAMEBUFFER]===J?!1:(n.bindFramebuffer(n.FRAMEBUFFER,J),d[n.DRAW_FRAMEBUFFER]=J,d[n.READ_FRAMEBUFFER]=J,!0):d[I]===J?!1:(n.bindFramebuffer(I,J),d[I]=J,!0)}function kt(I){return I===n.FRAMEBUFFER&&(I=n.DRAW_FRAMEBUFFER),d[I]||null}function ae(I,J){let rt=p,ot=!1;if(I){rt=f.get(J),rt===void 0&&(rt=[],f.set(J,rt));let gt=I.textures;if(rt.length!==gt.length||rt[0]!==n.COLOR_ATTACHMENT0){for(let _t=0,Ut=gt.length;_t<Ut;_t++)rt[_t]=n.COLOR_ATTACHMENT0+_t;rt.length=gt.length,ot=!0}}else rt[0]!==n.BACK&&(rt[0]=n.BACK,ot=!0);ot&&n.drawBuffers(rt)}function de(I){return x!==I?(n.useProgram(I),x=I,!0):!1}let Qt={[Wr]:n.FUNC_ADD,[gf]:n.FUNC_SUBTRACT,[xf]:n.FUNC_REVERSE_SUBTRACT};Qt[bf]=n.MIN,Qt[_f]=n.MAX;let $e={[vf]:n.ZERO,[Mf]:n.ONE,[wf]:n.SRC_COLOR,[zh]:n.SRC_ALPHA,[Rf]:n.SRC_ALPHA_SATURATE,[Tf]:n.DST_COLOR,[yf]:n.DST_ALPHA,[Sf]:n.ONE_MINUS_SRC_COLOR,[Gh]:n.ONE_MINUS_SRC_ALPHA,[Af]:n.ONE_MINUS_DST_COLOR,[Ef]:n.ONE_MINUS_DST_ALPHA,[Cf]:n.CONSTANT_COLOR,[Pf]:n.ONE_MINUS_CONSTANT_COLOR,[If]:n.CONSTANT_ALPHA,[Lf]:n.ONE_MINUS_CONSTANT_ALPHA};function Pe(I,J,rt,ot,gt,_t,Ut,st,Xt,Ct){if(I===Vr){m===!0&&(zt(n.BLEND),m=!1);return}if(m===!1&&(bt(n.BLEND),m=!0),I!==mf){if(I!==g||Ct!==A){if((_!==Wr||S!==Wr)&&(n.blendEquation(n.FUNC_ADD),_=Wr,S=Wr),Ct)switch(I){case Ps:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Oh:n.blendFunc(n.ONE,n.ONE);break;case Fh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Bh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ot("WebGLState: Invalid blending: ",I);break}else switch(I){case Ps:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Oh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Fh:Ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bh:Ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ot("WebGLState: Invalid blending: ",I);break}v=null,M=null,w=null,b=null,y.set(0,0,0),R=0,g=I,A=Ct}return}gt=gt||J,_t=_t||rt,Ut=Ut||ot,(J!==_||gt!==S)&&(n.blendEquationSeparate(Qt[J],Qt[gt]),_=J,S=gt),(rt!==v||ot!==M||_t!==w||Ut!==b)&&(n.blendFuncSeparate($e[rt],$e[ot],$e[_t],$e[Ut]),v=rt,M=ot,w=_t,b=Ut),(st.equals(y)===!1||Xt!==R)&&(n.blendColor(st.r,st.g,st.b,Xt),y.copy(st),R=Xt),g=I,A=!1}function Nn(I,J){I.side===Je?zt(n.CULL_FACE):bt(n.CULL_FACE);let rt=I.side===pn;J&&(rt=!rt),Se(rt),I.blending===Ps&&I.transparent===!1?Pe(Vr):Pe(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),s.setMask(I.colorWrite);let ot=I.stencilWrite;o.setTest(ot),ot&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Mn(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?bt(n.SAMPLE_ALPHA_TO_COVERAGE):zt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Se(I){P!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),P=I)}function Jn(I){I!==df?(bt(n.CULL_FACE),I!==D&&(I===Uh?n.cullFace(n.BACK):I===ff?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):zt(n.CULL_FACE),D=I}function Ze(I){I!==L&&(B&&n.lineWidth(I),L=I)}function Mn(I,J,rt){I?(bt(n.POLYGON_OFFSET_FILL),(N!==J||X!==rt)&&(N=J,X=rt,a.getReversed()&&(J=-J,rt=-rt),n.polygonOffset(J,rt))):zt(n.POLYGON_OFFSET_FILL)}function Un(I){I?bt(n.SCISSOR_TEST):zt(n.SCISSOR_TEST)}function On(I){I===void 0&&(I=n.TEXTURE0+$-1),nt!==I&&(n.activeTexture(I),nt=I)}function U(I,J,rt){rt===void 0&&(nt===null?rt=n.TEXTURE0+$-1:rt=nt);let ot=ct[rt];ot===void 0&&(ot={type:void 0,texture:void 0},ct[rt]=ot),(ot.type!==I||ot.texture!==J)&&(nt!==rt&&(n.activeTexture(rt),nt=rt),n.bindTexture(I,J||It[I]),ot.type=I,ot.texture=J)}function Fn(){let I=ct[nt];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function ye(){try{n.compressedTexImage2D(...arguments)}catch(I){Ot("WebGLState:",I)}}function Ee(){try{n.compressedTexImage3D(...arguments)}catch(I){Ot("WebGLState:",I)}}function ut(){try{n.texSubImage2D(...arguments)}catch(I){Ot("WebGLState:",I)}}function Oe(){try{n.texSubImage3D(...arguments)}catch(I){Ot("WebGLState:",I)}}function Nt(){try{n.compressedTexSubImage2D(...arguments)}catch(I){Ot("WebGLState:",I)}}function Ht(){try{n.compressedTexSubImage3D(...arguments)}catch(I){Ot("WebGLState:",I)}}function C(){try{n.texStorage2D(...arguments)}catch(I){Ot("WebGLState:",I)}}function E(){try{n.texStorage3D(...arguments)}catch(I){Ot("WebGLState:",I)}}function G(){try{n.texImage2D(...arguments)}catch(I){Ot("WebGLState:",I)}}function it(){try{n.texImage3D(...arguments)}catch(I){Ot("WebGLState:",I)}}function tt(I){return u[I]!==void 0?u[I]:n.getParameter(I)}function lt(I,J){u[I]!==J&&(n.pixelStorei(I,J),u[I]=J)}function dt(I){K.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),K.copy(I))}function j(I){mt.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),mt.copy(I))}function Q(I,J){let rt=c.get(J);rt===void 0&&(rt=new WeakMap,c.set(J,rt));let ot=rt.get(I);ot===void 0&&(ot=n.getUniformBlockIndex(J,I.name),n.uniformBlockBinding(J,ot,ot),rt.set(I,ot))}function ht(I,J,rt){let gt=c.get(J).get(I);l[gt]!==rt&&(n.bindBufferBase(n.UNIFORM_BUFFER,gt,rt),l[gt]=rt)}function Et(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},nt=null,ct={},d={},l={},f=new WeakMap,p=[],x=null,m=!1,g=null,_=null,v=null,M=null,S=null,w=null,b=null,y=new se(0,0,0),R=0,A=!1,P=null,D=null,L=null,N=null,X=null,K.set(0,0,n.canvas.width,n.canvas.height),mt.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:bt,disable:zt,bindFramebuffer:Ce,getBoundFramebuffer:kt,drawBuffers:ae,useProgram:de,setBlending:Pe,setMaterial:Nn,setFlipSided:Se,setCullFace:Jn,setLineWidth:Ze,setPolygonOffset:Mn,setScissorTest:Un,activeTexture:On,bindTexture:U,unbindTexture:Fn,compressedTexImage2D:ye,compressedTexImage3D:Ee,texImage2D:G,texImage3D:it,pixelStorei:lt,getParameter:tt,updateUBOMapping:Q,uniformBlockBinding:ht,texStorage2D:C,texStorage3D:E,texSubImage2D:ut,texSubImage3D:Oe,compressedTexSubImage2D:Nt,compressedTexSubImage3D:Ht,scissor:dt,viewport:j,reset:Et}}function j_(n,t,e,i,r,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Kt,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(C=>p.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,E){return m?new OffscreenCanvas(C,E):ua("canvas")}function _(C,E,G){let it=1,tt=Ht(C);if((tt.width>G||tt.height>G)&&(it=G/Math.max(tt.width,tt.height)),it<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let lt=Math.floor(it*tt.width),dt=Math.floor(it*tt.height);d===void 0&&(d=g(lt,dt));let j=E?g(lt,dt):d;return j.width=lt,j.height=dt,j.getContext("2d").drawImage(C,0,0,lt,dt),Bt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+lt+"x"+dt+")."),j}else return"data"in C&&Bt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),C;return C}function v(C){return C.type===Vn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function M(C){n.generateMipmap(C)}function S(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(C,E,G,it,tt,lt=!1){if(C!==null){if(n[C]!==void 0)return n[C];Bt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let dt;it&&(dt=t.get("EXT_texture_norm16"),dt||Bt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=E;if(E===n.RED&&(G===n.FLOAT&&(j=n.R32F),G===n.HALF_FLOAT&&(j=n.R16F),G===n.UNSIGNED_BYTE&&(j=n.R8),G===n.UNSIGNED_SHORT&&dt&&(j=dt.R16_EXT),G===n.SHORT&&dt&&(j=dt.R16_SNORM_EXT)),E===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(j=n.R8UI),G===n.UNSIGNED_SHORT&&(j=n.R16UI),G===n.UNSIGNED_INT&&(j=n.R32UI),G===n.BYTE&&(j=n.R8I),G===n.SHORT&&(j=n.R16I),G===n.INT&&(j=n.R32I)),E===n.RG&&(G===n.FLOAT&&(j=n.RG32F),G===n.HALF_FLOAT&&(j=n.RG16F),G===n.UNSIGNED_BYTE&&(j=n.RG8),G===n.UNSIGNED_SHORT&&dt&&(j=dt.RG16_EXT),G===n.SHORT&&dt&&(j=dt.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(j=n.RG8UI),G===n.UNSIGNED_SHORT&&(j=n.RG16UI),G===n.UNSIGNED_INT&&(j=n.RG32UI),G===n.BYTE&&(j=n.RG8I),G===n.SHORT&&(j=n.RG16I),G===n.INT&&(j=n.RG32I)),E===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(j=n.RGB8UI),G===n.UNSIGNED_SHORT&&(j=n.RGB16UI),G===n.UNSIGNED_INT&&(j=n.RGB32UI),G===n.BYTE&&(j=n.RGB8I),G===n.SHORT&&(j=n.RGB16I),G===n.INT&&(j=n.RGB32I)),E===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),G===n.UNSIGNED_INT&&(j=n.RGBA32UI),G===n.BYTE&&(j=n.RGBA8I),G===n.SHORT&&(j=n.RGBA16I),G===n.INT&&(j=n.RGBA32I)),E===n.RGB&&(G===n.UNSIGNED_SHORT&&dt&&(j=dt.RGB16_EXT),G===n.SHORT&&dt&&(j=dt.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),E===n.RGBA){let Q=lt?ca:Zt.getTransfer(tt);G===n.FLOAT&&(j=n.RGBA32F),G===n.HALF_FLOAT&&(j=n.RGBA16F),G===n.UNSIGNED_BYTE&&(j=Q===he?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&dt&&(j=dt.RGBA16_EXT),G===n.SHORT&&dt&&(j=dt.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function b(C,E){let G;return C?E===null||E===ri||E===qr?G=n.DEPTH24_STENCIL8:E===Vn?G=n.DEPTH32F_STENCIL8:E===Is&&(G=n.DEPTH24_STENCIL8,Bt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ri||E===qr?G=n.DEPTH_COMPONENT24:E===Vn?G=n.DEPTH_COMPONENT32F:E===Is&&(G=n.DEPTH_COMPONENT16),G}function y(C,E){return v(C)===!0||C.isFramebufferTexture&&C.minFilter!==ve&&C.minFilter!==fn?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function R(C){let E=new WeakRef(C);i.get(C).__ref=E,p.add(E),x.register(C,E,E)}function A(C){let E=i.get(C).__ref;E!==void 0&&(p.delete(E),x.unregister(E))}function P(C){L(C.target)}function D(C){N(C.target)}function L(C){C.removeEventListener("dispose",P),A(C),$(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function N(C){C.removeEventListener("dispose",D),A(C),Z(C)}function X(){for(let C of p){let E=C.deref();E!==void 0&&(E.isRenderTarget===!0?N(E):L(E))}p.clear(),u.clear()}function $(C){let E=i.get(C);if(E.__webglInit===void 0)return;let G=C.source,it=f.get(G);if(it){let tt=it[E.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&B(C),Object.keys(it).length===0&&f.delete(G)}i.remove(C)}function B(C){let E=i.get(C);n.deleteTexture(E.__webglTexture);let G=C.source,it=f.get(G);delete it[E.__cacheKey],a.memory.textures--}function Z(C){let E=i.get(C);E.__depthDisposeCallback&&E.__depthDisposeCallback();let G=C.depthTexture;if(G&&G.renderTarget===C&&L(G),C.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(E.__webglFramebuffer[tt]))for(let lt=0;lt<E.__webglFramebuffer[tt].length;lt++)n.deleteFramebuffer(E.__webglFramebuffer[tt][lt]);else n.deleteFramebuffer(E.__webglFramebuffer[tt]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[tt])}else{if(Array.isArray(E.__webglFramebuffer))for(let tt=0;tt<E.__webglFramebuffer.length;tt++)n.deleteFramebuffer(E.__webglFramebuffer[tt]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let tt=0;tt<E.__webglColorRenderbuffer.length;tt++)E.__webglColorRenderbuffer[tt]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[tt]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let it=C.textures;for(let tt=0,lt=it.length;tt<lt;tt++){let dt=i.get(it[tt]);dt.__webglTexture&&(n.deleteTexture(dt.__webglTexture),a.memory.textures--),i.remove(it[tt])}i.remove(C)}let q=0;function nt(){q=0}function ct(){return q}function xt(C){q=C}function Dt(){let C=q;return C>=r.maxTextures&&Bt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+r.maxTextures),q+=1,C}function K(C){let E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.mipmapsAutoUpdate),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function mt(C,E){let G=i.get(C);if(C.isVideoTexture&&Oe(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&G.__version!==C.version){let it=C.image;if(it===null)Bt("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)Bt("WebGLRenderer: Texture marked for update but image is incomplete");else{Pe(G,C,E);return}}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+E)}function yt(C,E){let G=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){Pe(G,C,E);return}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+E)}function It(C,E){let G=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){Pe(G,C,E);return}e.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+E)}function bt(C,E){let G=i.get(C);if(C.version>0&&G.__version!==C.version){Nn(G,C,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+E)}let zt={[$o]:n.REPEAT,[wi]:n.CLAMP_TO_EDGE,[Zo]:n.MIRRORED_REPEAT},Ce={[ve]:n.NEAREST,[_l]:n.NEAREST_MIPMAP_NEAREST,[Kh]:n.NEAREST_MIPMAP_LINEAR,[fn]:n.LINEAR,[Nf]:n.LINEAR_MIPMAP_NEAREST,[Xr]:n.LINEAR_MIPMAP_LINEAR},kt={[Bf]:n.NEVER,[lu]:n.ALWAYS,[zf]:n.LESS,[au]:n.LEQUAL,[Gf]:n.EQUAL,[ou]:n.GEQUAL,[Hf]:n.GREATER,[Vf]:n.NOTEQUAL};function ae(C,E){let G=E.magFilter,it=E.minFilter;if(E.type===Vn&&E.format!==yi&&E.format!==Ci&&t.has("OES_texture_float_linear")===!1&&((G!==ve||it!==ve&&it!==_l)&&Si("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=ve,it=it!==ve&&it!==fn&&E.mipmaps.length>0?_l:ve),n.texParameteri(C,n.TEXTURE_WRAP_S,zt[E.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,zt[E.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,zt[E.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,Ce[G]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,Ce[it]),E.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,kt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===ve||E.minFilter!==Kh&&E.minFilter!==Xr||E.type===Vn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let tt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function de(C,E){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",P),R(E));let it=E.source,tt=f.get(it);tt===void 0&&(tt={},f.set(it,tt));let lt=K(E);if(lt!==C.__cacheKey){tt[lt]===void 0&&(tt[lt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,G=!0),tt[lt].usedTimes++;let dt=tt[C.__cacheKey];dt!==void 0&&(tt[C.__cacheKey].usedTimes--,dt.usedTimes===0&&B(E)),C.__cacheKey=lt,C.__webglTexture=tt[lt].texture}return G}function Qt(C,E,G){return Math.floor(Math.floor(C/G)/E)}function $e(C,E,G,it){let lt=C.updateRanges;if(lt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,G,it,E.data);else{lt.sort((Et,I)=>Et.start-I.start);let dt=0;for(let Et=1;Et<lt.length;Et++){let I=lt[dt],J=lt[Et],rt=I.start+I.count,ot=Qt(J.start,E.width,4),gt=Qt(I.start,E.width,4);J.start<=rt+1&&ot===gt&&Qt(J.start+J.count-1,E.width,4)===ot?I.count=Math.max(I.count,J.start+J.count-I.start):(++dt,lt[dt]=J)}lt.length=dt+1;let j=e.getParameter(n.UNPACK_ROW_LENGTH),Q=e.getParameter(n.UNPACK_SKIP_PIXELS),ht=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let Et=0,I=lt.length;Et<I;Et++){let J=lt[Et],rt=Math.floor(J.start/4),ot=Math.ceil(J.count/4),gt=rt%E.width,_t=Math.floor(rt/E.width),Ut=ot,st=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(n.UNPACK_SKIP_ROWS,_t),e.texSubImage2D(n.TEXTURE_2D,0,gt,_t,Ut,st,G,it,E.data)}C.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,j),e.pixelStorei(n.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(n.UNPACK_SKIP_ROWS,ht)}}function Pe(C,E,G){let it=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(it=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(it=n.TEXTURE_3D);let tt=de(C,E),lt=E.source;e.bindTexture(it,C.__webglTexture,n.TEXTURE0+G);let dt=i.get(lt);if(lt.version!==dt.__version||tt===!0){if(e.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let st=Zt.getPrimaries(Zt.workingColorSpace),Xt=E.colorSpace===Yi?null:Zt.getPrimaries(E.colorSpace),Ct=E.colorSpace===Yi||st===Xt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct)}e.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let Q=_(E.image,!1,r.maxTextureSize);Q=Nt(E,Q);let ht=s.convert(E.format,E.colorSpace),Et=s.convert(E.type),I=w(E.internalFormat,ht,Et,E.normalized,E.colorSpace,E.isVideoTexture);ae(it,E);let J,rt=E.mipmaps,ot=E.isVideoTexture!==!0,gt=dt.__version===void 0||tt===!0,_t=lt.dataReady,Ut=y(E,Q);if(E.isDepthTexture)I=b(E.format===Ci,E.type),gt&&(ot?e.texStorage2D(n.TEXTURE_2D,1,I,Q.width,Q.height):e.texImage2D(n.TEXTURE_2D,0,I,Q.width,Q.height,0,ht,Et,null));else if(E.isDataTexture)if(rt.length>0){ot&&gt&&e.texStorage2D(n.TEXTURE_2D,Ut,I,rt[0].width,rt[0].height);for(let st=0,Xt=rt.length;st<Xt;st++)J=rt[st],ot?_t&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,J.width,J.height,ht,Et,J.data):e.texImage2D(n.TEXTURE_2D,st,I,J.width,J.height,0,ht,Et,J.data);E.generateMipmaps=!1}else ot?(gt&&e.texStorage2D(n.TEXTURE_2D,Ut,I,Q.width,Q.height),_t&&$e(E,Q,ht,Et)):e.texImage2D(n.TEXTURE_2D,0,I,Q.width,Q.height,0,ht,Et,Q.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ot&&gt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ut,I,rt[0].width,rt[0].height,Q.depth);for(let st=0,Xt=rt.length;st<Xt;st++)if(J=rt[st],E.format!==Rn)if(ht!==null)if(ot){if(_t)if(E.layerUpdates.size>0){let Ct=fu(J.width,J.height,E.format,E.type);for(let vt of E.layerUpdates){let qt=J.data.subarray(vt*Ct/J.data.BYTES_PER_ELEMENT,(vt+1)*Ct/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,vt,J.width,J.height,1,ht,qt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,J.width,J.height,Q.depth,ht,J.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,st,I,J.width,J.height,Q.depth,0,J.data,0,0);else Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?_t&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,J.width,J.height,Q.depth,ht,Et,J.data):e.texImage3D(n.TEXTURE_2D_ARRAY,st,I,J.width,J.height,Q.depth,0,ht,Et,J.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ot&&gt&&e.texStorage2D(n.TEXTURE_2D,Ut,I,rt[0].width,rt[0].height);for(let st=0,Xt=rt.length;st<Xt;st++)J=rt[st],E.format!==Rn?ht!==null?ot?_t&&e.compressedTexSubImage2D(n.TEXTURE_2D,st,0,0,J.width,J.height,ht,J.data):e.compressedTexImage2D(n.TEXTURE_2D,st,I,J.width,J.height,0,J.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?_t&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,J.width,J.height,ht,Et,J.data):e.texImage2D(n.TEXTURE_2D,st,I,J.width,J.height,0,ht,Et,J.data)}else if(E.isDataArrayTexture)if(ot){if(gt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ut,I,Q.width,Q.height,Q.depth),_t)if(E.layerUpdates.size>0){let st=fu(Q.width,Q.height,E.format,E.type);for(let Xt of E.layerUpdates){let Ct=Q.data.subarray(Xt*st/Q.data.BYTES_PER_ELEMENT,(Xt+1)*st/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Xt,Q.width,Q.height,1,ht,Et,Ct)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ht,Et,Q.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,I,Q.width,Q.height,Q.depth,0,ht,Et,Q.data);else if(E.isData3DTexture)ot?(gt&&e.texStorage3D(n.TEXTURE_3D,Ut,I,Q.width,Q.height,Q.depth),_t&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ht,Et,Q.data)):e.texImage3D(n.TEXTURE_3D,0,I,Q.width,Q.height,Q.depth,0,ht,Et,Q.data);else if(E.isFramebufferTexture){if(gt)if(ot)e.texStorage2D(n.TEXTURE_2D,Ut,I,Q.width,Q.height);else{let st=Q.width,Xt=Q.height;for(let Ct=0;Ct<Ut;Ct++)e.texImage2D(n.TEXTURE_2D,Ct,I,st,Xt,0,ht,Et,null),st>>=1,Xt>>=1}}else if(E.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let st=n.canvas;if(st.getAttribute("content")!=="drawable"&&st.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==st){st.appendChild(Q),u.add(E),st.onpaint=qt=>{let De=qt.changedElements;for(let Kn of u)De.includes(Kn.image)&&(Kn.needsUpdate=!0)},st.requestPaint();return}let Xt;try{Xt=st.getElementImageDefaultSize(Q)}catch(qt){if(qt.name!=="InvalidStateError")throw qt;st.requestPaint();return}let Ct=Math.ceil(Xt.width),vt=Math.ceil(Xt.height);if(Ct===0||vt===0)return;(gt||C.__width!==Ct||C.__height!==vt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ct,vt,0,n.RGBA,n.UNSIGNED_BYTE,null),C.__width=Ct,C.__height=vt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Q,{width:Ct,height:vt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(rt.length>0){if(ot&&gt){let st=Ht(rt[0]);e.texStorage2D(n.TEXTURE_2D,Ut,I,st.width,st.height)}for(let st=0,Xt=rt.length;st<Xt;st++)J=rt[st],ot?_t&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,ht,Et,J):e.texImage2D(n.TEXTURE_2D,st,I,ht,Et,J);E.generateMipmaps=!1}else if(ot){if(gt){let st=Ht(Q);e.texStorage2D(n.TEXTURE_2D,Ut,I,st.width,st.height)}_t&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ht,Et,Q)}else e.texImage2D(n.TEXTURE_2D,0,I,ht,Et,Q);v(E)&&E.mipmapsAutoUpdate===!0&&M(it),dt.__version=lt.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function Nn(C,E,G){if(E.image.length!==6)return;let it=de(C,E),tt=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+G);let lt=i.get(tt);if(tt.version!==lt.__version||it===!0){e.activeTexture(n.TEXTURE0+G);let dt=Zt.getPrimaries(Zt.workingColorSpace),j=E.colorSpace===Yi?null:Zt.getPrimaries(E.colorSpace),Q=E.colorSpace===Yi||dt===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let ht=E.isCompressedTexture||E.image[0].isCompressedTexture,Et=E.image[0]&&E.image[0].isDataTexture,I=[];for(let vt=0;vt<6;vt++)!ht&&!Et?I[vt]=_(E.image[vt],!0,r.maxCubemapSize):I[vt]=Et?E.image[vt].image:E.image[vt],I[vt]=Nt(E,I[vt]);let J=I[0],rt=s.convert(E.format,E.colorSpace),ot=s.convert(E.type),gt=w(E.internalFormat,rt,ot,E.normalized,E.colorSpace),_t=E.isVideoTexture!==!0,Ut=lt.__version===void 0||it===!0,st=tt.dataReady,Xt=y(E,J);ae(n.TEXTURE_CUBE_MAP,E);let Ct;if(E.isDepthTexture){if(gt=b(E.format===Ci,E.type),Ut)if(_t)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,gt,J.width,J.height);else for(let vt=0;vt<6;vt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,gt,J.width,J.height,0,rt,ot,null)}else if(ht){_t&&Ut&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Xt,gt,J.width,J.height);for(let vt=0;vt<6;vt++){Ct=I[vt].mipmaps;for(let qt=0;qt<Ct.length;qt++){let De=Ct[qt];E.format!==Rn?rt!==null?_t?st&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,qt,0,0,De.width,De.height,rt,De.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,qt,gt,De.width,De.height,0,De.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_t?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,qt,0,0,De.width,De.height,rt,ot,De.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,qt,gt,De.width,De.height,0,rt,ot,De.data)}}}else{if(Ct=E.mipmaps,_t&&Ut){Ct.length>0&&Xt++;let vt=Ht(I[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Xt,gt,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(Et){_t?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,I[vt].width,I[vt].height,rt,ot,I[vt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,gt,I[vt].width,I[vt].height,0,rt,ot,I[vt].data);for(let qt=0;qt<Ct.length;qt++){let Kn=Ct[qt].image[vt].image;_t?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,qt+1,0,0,Kn.width,Kn.height,rt,ot,Kn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,qt+1,gt,Kn.width,Kn.height,0,rt,ot,Kn.data)}}else{_t?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,rt,ot,I[vt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,gt,rt,ot,I[vt]);for(let qt=0;qt<Ct.length;qt++){let De=Ct[qt];_t?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,qt+1,0,0,rt,ot,De.image[vt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,qt+1,gt,rt,ot,De.image[vt])}}}v(E)&&E.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),lt.__version=tt.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function Se(C,E,G,it,tt,lt){let dt=s.convert(G.format,G.colorSpace),j=s.convert(G.type),Q=w(G.internalFormat,dt,j,G.normalized,G.colorSpace),ht=i.get(E),Et=i.get(G);if(Et.__renderTarget=E,!ht.__hasExternalTextures){let I=Math.max(1,E.width>>lt),J=Math.max(1,E.height>>lt);tt===n.TEXTURE_3D||tt===n.TEXTURE_2D_ARRAY?e.texImage3D(tt,lt,Q,I,J,E.depth,0,dt,j,null):e.texImage2D(tt,lt,Q,I,J,0,dt,j,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),ut(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,it,tt,Et.__webglTexture,0,Ee(E)):(tt===n.TEXTURE_2D||tt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,it,tt,Et.__webglTexture,lt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Jn(C,E,G){if(n.bindRenderbuffer(n.RENDERBUFFER,C),E.depthBuffer){let it=E.depthTexture,tt=it&&it.isDepthTexture?it.type:null,lt=b(E.stencilBuffer,tt),dt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ut(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ee(E),lt,E.width,E.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ee(E),lt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,lt,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,dt,n.RENDERBUFFER,C)}else{let it=E.textures;for(let tt=0;tt<it.length;tt++){let lt=it[tt],dt=s.convert(lt.format,lt.colorSpace),j=s.convert(lt.type),Q=w(lt.internalFormat,dt,j,lt.normalized,lt.colorSpace);ut(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ee(E),Q,E.width,E.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ee(E),Q,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Q,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ze(C,E,G){let it=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=i.get(E.depthTexture);tt.__renderTarget=E;let lt=it?E.depthTexture.image[0]:E.depthTexture.image;(!tt.__webglTexture||lt.width!==E.width||lt.height!==E.height)&&(lt.width=E.width,lt.height=E.height,E.depthTexture.needsUpdate=!0),it?bt(E.depthTexture,0):mt(E.depthTexture,0);let dt=tt.__webglTexture,j=Ee(E),Q=it?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,ht=E.depthTexture.format===Ci?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===yi)ut(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ht,Q,dt,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,ht,Q,dt,0);else if(E.depthTexture.format===Ci)ut(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ht,Q,dt,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,ht,Q,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Mn(C){let E=i.get(C),G=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){let it=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),it){let tt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,it.removeEventListener("dispose",tt)};it.addEventListener("dispose",tt),E.__depthDisposeCallback=tt}E.__boundDepthTexture=it}if(C.depthTexture&&!E.__autoAllocateDepthBuffer)if(G)for(let it=0;it<6;it++)Ze(E.__webglFramebuffer[it],C,it);else C.texture.mipmaps.length>0?Ze(E.__webglFramebuffer[0],C,0):Ze(E.__webglFramebuffer,C,0);else if(G){E.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[it]),E.__webglDepthbuffer[it]===void 0)E.__webglDepthbuffer[it]=n.createRenderbuffer(),Jn(E.__webglDepthbuffer[it],C,!1);else{let tt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=E.__webglDepthbuffer[it];n.bindRenderbuffer(n.RENDERBUFFER,lt),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,lt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),Jn(E.__webglDepthbuffer,C,!1);else{let tt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,lt),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,lt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Un(C,E,G){let it=i.get(C);E!==void 0&&Se(it.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&Mn(C)}function On(C){let E=C.texture,G=i.get(C),it=i.get(E);C.addEventListener("dispose",D),R(C);let tt=C.textures,lt=C.isWebGLCubeRenderTarget===!0,dt=tt.length>1;if(dt||(it.__webglTexture===void 0&&(it.__webglTexture=n.createTexture()),it.__version=E.version,a.memory.textures++),lt){G.__webglFramebuffer=[];for(let j=0;j<6;j++)if(E.mipmaps.length>0){G.__webglFramebuffer[j]=[];for(let Q=0;Q<E.mipmaps.length;Q++)G.__webglFramebuffer[j][Q]=n.createFramebuffer()}else G.__webglFramebuffer[j]=n.createFramebuffer()}else{if(E.mipmaps.length>0){G.__webglFramebuffer=[];for(let j=0;j<E.mipmaps.length;j++)G.__webglFramebuffer[j]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(dt)for(let j=0,Q=tt.length;j<Q;j++){let ht=i.get(tt[j]);ht.__webglTexture===void 0&&(ht.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&ut(C)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let j=0;j<tt.length;j++){let Q=tt[j];G.__webglColorRenderbuffer[j]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[j]);let ht=s.convert(Q.format,Q.colorSpace),Et=s.convert(Q.type),I=w(Q.internalFormat,ht,Et,Q.normalized,Q.colorSpace,C.isXRRenderTarget===!0),J=Ee(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,J,I,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,G.__webglColorRenderbuffer[j])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),Jn(G.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(lt){e.bindTexture(n.TEXTURE_CUBE_MAP,it.__webglTexture),ae(n.TEXTURE_CUBE_MAP,E);for(let j=0;j<6;j++)if(E.mipmaps.length>0)for(let Q=0;Q<E.mipmaps.length;Q++)Se(G.__webglFramebuffer[j][Q],C,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q);else Se(G.__webglFramebuffer[j],C,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);v(E)?M(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(dt){for(let j=0,Q=tt.length;j<Q;j++){let ht=tt[j],Et=i.get(ht),I=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(I=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(I,Et.__webglTexture),ae(I,ht),Se(G.__webglFramebuffer,C,ht,n.COLOR_ATTACHMENT0+j,I,0),v(ht)&&M(I)}e.unbindTexture()}else{let j=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(j=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(j,it.__webglTexture),ae(j,E),E.mipmaps.length>0)for(let Q=0;Q<E.mipmaps.length;Q++)Se(G.__webglFramebuffer[Q],C,E,n.COLOR_ATTACHMENT0,j,Q);else Se(G.__webglFramebuffer,C,E,n.COLOR_ATTACHMENT0,j,0);v(E)?M(j):E.mipmaps.length>0&&n.texParameteri(j,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&Mn(C)}function U(C){let E=C.textures;for(let G=0,it=E.length;G<it;G++){let tt=E[G];if(v(tt)&&tt.mipmapsAutoUpdate===!0){let lt=S(C),dt=i.get(tt).__webglTexture;e.bindTexture(lt,dt),M(lt),e.unbindTexture()}}}let Fn=[];function ye(C){if(C.samples>0){if(ut(C)===!1){let E=C.textures,G=C.width,it=C.height,tt=n.COLOR_BUFFER_BIT,lt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=i.get(C),j=E.length>1;if(j)for(let ht=0;ht<E.length;ht++)e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let ht=0;ht<E.length;ht++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(tt|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(tt|=n.STENCIL_BUFFER_BIT)),j){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,dt.__webglColorRenderbuffer[ht]);let Et=i.get(E[ht]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Et,0)}n.blitFramebuffer(0,0,G,it,0,0,G,it,tt,n.NEAREST),l===!0&&(Fn.length=0,Fn.push(n.COLOR_ATTACHMENT0+ht),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Fn.push(lt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Fn))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),j)for(let ht=0;ht<E.length;ht++){e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,dt.__webglColorRenderbuffer[ht]);let Et=i.get(E[ht]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,Et,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let E=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function Ee(C){return Math.min(r.maxSamples,C.samples)}function ut(C){let E=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Oe(C){let E=a.render.frame;h.get(C)!==E&&(h.set(C,E),C.update())}function Nt(C,E){let G=C.colorSpace,it=C.format,tt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==zr&&G!==Yi&&(Zt.getTransfer(G)===he?(it!==Rn||tt!==mn)&&Bt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ot("WebGLTextures: Unsupported texture color space:",G)),E}function Ht(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Dt,this.resetTextureUnits=nt,this.getTextureUnits=ct,this.setTextureUnits=xt,this.setTexture2D=mt,this.setTexture2DArray=yt,this.setTexture3D=It,this.setTextureCube=bt,this.rebindTextures=Un,this.setupRenderTarget=On,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=Mn,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=ut,this.dispose=X}function Q_(n,t){function e(i,r=Yi){let s,a=Zt.getTransfer(r);if(i===mn)return n.UNSIGNED_BYTE;if(i===Ml)return n.UNSIGNED_SHORT_4_4_4_4;if(i===wl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===tu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===eu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===jh)return n.BYTE;if(i===Qh)return n.SHORT;if(i===Is)return n.UNSIGNED_SHORT;if(i===vl)return n.INT;if(i===ri)return n.UNSIGNED_INT;if(i===Vn)return n.FLOAT;if(i===si)return n.HALF_FLOAT;if(i===nu)return n.ALPHA;if(i===iu)return n.RGB;if(i===Rn)return n.RGBA;if(i===yi)return n.DEPTH_COMPONENT;if(i===Ci)return n.DEPTH_STENCIL;if(i===ru)return n.RED;if(i===Sl)return n.RED_INTEGER;if(i===xr)return n.RG;if(i===yl)return n.RG_INTEGER;if(i===El)return n.RGBA_INTEGER;if(i===Ra||i===Ca||i===Pa||i===Ia)if(a===he)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ra)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ca)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Pa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ia)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ra)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ca)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Pa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ia)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Tl||i===Al||i===Rl||i===Cl)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Tl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Al)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Rl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Cl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Pl||i===Il||i===Ll||i===Dl||i===kl||i===La||i===Nl)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Pl||i===Il)return a===he?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Ll)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Dl)return s.COMPRESSED_R11_EAC;if(i===kl)return s.COMPRESSED_SIGNED_R11_EAC;if(i===La)return s.COMPRESSED_RG11_EAC;if(i===Nl)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ul||i===Ol||i===Fl||i===Bl||i===zl||i===Gl||i===Hl||i===Vl||i===Wl||i===Xl||i===ql||i===Yl||i===$l||i===Zl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Ul)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ol)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Fl)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Bl)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===zl)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Gl)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Hl)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Vl)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Wl)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Xl)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ql)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Yl)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===$l)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Zl)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Jl||i===Kl||i===jl)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Jl)return a===he?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Kl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===jl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ql||i===tc||i===Da||i===ec)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ql)return s.COMPRESSED_RED_RGTC1_EXT;if(i===tc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Da)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ec)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===qr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var tv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ev=`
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

}`,Su=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ma(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new an({vertexShader:tv,fragmentShader:ev,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Te(new wa(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yu=class extends Ei{constructor(t,e){super();let i=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new Su,g={},_=e.getContextAttributes(),v=null,M=null,S=[],w=[],b=new Kt,y=null,R=null,A=new dn;A.viewport=new pe;let P=new dn;P.viewport=new pe;let D=[A,P],L=new bl,N=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let mt=S[K];return mt===void 0&&(mt=new Ss,S[K]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(K){let mt=S[K];return mt===void 0&&(mt=new Ss,S[K]=mt),mt.getGripSpace()},this.getHand=function(K){let mt=S[K];return mt===void 0&&(mt=new Ss,S[K]=mt),mt.getHandSpace()};function $(K){let mt=w.indexOf(K.inputSource);if(mt===-1)return;let yt=S[mt];yt!==void 0&&(yt.update(K.inputSource,K.frame,c||a),yt.dispatchEvent({type:K.type,data:K.inputSource}))}function B(){r.removeEventListener("select",$),r.removeEventListener("selectstart",$),r.removeEventListener("selectend",$),r.removeEventListener("squeeze",$),r.removeEventListener("squeezestart",$),r.removeEventListener("squeezeend",$),r.removeEventListener("end",B),r.removeEventListener("inputsourceschange",Z);for(let K=0;K<S.length;K++){let mt=w[K];mt!==null&&(w[K]=null,S[K].disconnect(mt))}N=null,X=null,m.reset();for(let K in g)delete g[K];if(t.setRenderTarget(v),f=null,d=null,u=null,r=null,M=null,Dt.stop(),i.isPresenting=!1,t.setPixelRatio(y),t.setSize(b.width,b.height,!1),R!==null){let K=R.camera;K.fov=R.fov,K.zoom=R.zoom,K.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,i.isPresenting===!0&&Bt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&Bt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(r,e)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(v=t.getRenderTarget(),r.addEventListener("select",$),r.addEventListener("selectstart",$),r.addEventListener("selectend",$),r.addEventListener("squeeze",$),r.addEventListener("squeezestart",$),r.addEventListener("squeezeend",$),r.addEventListener("end",B),r.addEventListener("inputsourceschange",Z),_.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(b),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,It=null,bt=null;_.depth&&(bt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=_.stencil?Ci:yi,It=_.stencil?qr:ri);let zt={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(zt),r.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new Tn(d.textureWidth,d.textureHeight,{format:Rn,type:mn,depthTexture:new Xi(d.textureWidth,d.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let yt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,e,yt),r.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Tn(f.framebufferWidth,f.framebufferHeight,{format:Rn,type:mn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Dt.setContext(r),Dt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z(K){for(let mt=0;mt<K.removed.length;mt++){let yt=K.removed[mt],It=w.indexOf(yt);It>=0&&(w[It]=null,S[It].disconnect(yt))}for(let mt=0;mt<K.added.length;mt++){let yt=K.added[mt],It=w.indexOf(yt);if(It===-1){for(let zt=0;zt<S.length;zt++)if(zt>=w.length){w.push(yt),It=zt;break}else if(w[zt]===null){w[zt]=yt,It=zt;break}if(It===-1)break}let bt=S[It];bt&&bt.connect(yt)}}function q(K,mt){mt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(mt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let mt=K.near,yt=K.far;m.texture!==null&&(m.depthNear>0&&(mt=m.depthNear),m.depthFar>0&&(yt=m.depthFar)),L.near=P.near=A.near=mt,L.far=P.far=A.far=yt,(N!==L.near||X!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),N=L.near,X=L.far),L.layers.mask=K.layers.mask|6,A.layers.mask=L.layers.mask&-5,P.layers.mask=L.layers.mask&-3;let It=K.parent,bt=L.cameras;q(L,It);for(let zt=0;zt<bt.length;zt++)q(bt[zt],It);L.projectionMatrix.copy(A.projectionMatrix),L.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&K.isPerspectiveCamera&&(R={camera:K,fov:K.fov,zoom:K.zoom}),nt(K,L,It)};function nt(K,mt,yt){yt===null?K.matrix.copy(mt.matrixWorld):(K.matrix.copy(yt.matrixWorld),K.matrix.invert(),K.matrix.multiply(mt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(mt.projectionMatrix),K.projectionMatrixInverse.copy(mt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Ko*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(K){return g[K]};let ct=null;function xt(K,mt){if(h=mt.getViewerPose(c||a),p=mt,h!==null){let yt=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let It=!1;yt.length!==L.cameras.length&&(L.cameras.length=0,It=!0);for(let kt=0;kt<yt.length;kt++){let ae=yt[kt],de=null;if(f!==null)de=f.getViewport(ae);else{let $e=u.getViewSubImage(d,ae);de=$e.viewport,kt===0&&(t.setRenderTargetTextures(M,$e.colorTexture,$e.depthStencilTexture),t.setRenderTarget(M))}let Qt=D[kt];Qt===void 0&&(Qt=new dn,Qt.layers.enable(kt),Qt.viewport=new pe,D[kt]=Qt),Qt.matrix.fromArray(ae.transform.matrix),Qt.matrix.decompose(Qt.position,Qt.quaternion,Qt.scale),Qt.projectionMatrix.fromArray(ae.projectionMatrix),Qt.projectionMatrixInverse.copy(Qt.projectionMatrix).invert(),Qt.viewport.set(de.x,de.y,de.width,de.height),kt===0&&(L.matrix.copy(Qt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),It===!0&&L.cameras.push(Qt)}let bt=r.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let kt=u.getDepthInformation(yt[0]);kt&&kt.isValid&&kt.texture&&m.init(kt,r.renderState)}if(bt&&bt.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let kt=0;kt<yt.length;kt++){let ae=yt[kt].camera;if(ae){let de=g[ae];de||(de=new Ma,g[ae]=de);let Qt=u.getCameraImage(ae);de.sourceTexture=Qt}}}}for(let yt=0;yt<S.length;yt++){let It=w[yt],bt=S[yt];It!==null&&bt!==void 0&&bt.update(It,mt,c||a)}ct&&ct(K,mt),mt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:mt}),p=null}let Dt=new Mp;Dt.setAnimationLoop(xt),this.setAnimationLoop=function(K){ct=K},this.dispose=function(){}}},nv=new ge,Ip=new Gt;Ip.set(-1,0,0,0,1,0,0,0,1);function iv(n,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,hu(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function r(m,g,_,v,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(m,g):g.isMeshLambertMaterial?(s(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(m,g),u(m,g)):g.isMeshPhongMaterial?(s(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,M)):g.isMeshMatcapMaterial?(s(m,g),p(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),x(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,_,v):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===pn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===pn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=t.get(g),v=_.envMap,M=_.envMapRotation;v&&(m.envMap.value=v,m.envMapRotation.value.setFromMatrix4(nv.makeRotationFromEuler(M)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Ip),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,v){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=v*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===pn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function rv(n,t,e,i){let r={},s={};function a(_,v){let M=v.program;i.uniformBlockBinding(_,M,r[_.id])}function o(_,v){let M=r[_.id];M===void 0&&(p(_),M=l(_),r[_.id]=M,_.addEventListener("dispose",m));let S=v.program;i.updateUBOMapping(_,S);let w=t.render.frame;s[_.id]!==w&&(c(_),s[_.id]=w)}function l(_){let v=n.createBuffer(),M=_.__size,S=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,M,S),n.bindBuffer(n.UNIFORM_BUFFER,null),v}function c(_){let v=r[_.id],M=_.uniforms,S=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let w=0,b=M.length;w<b;w++){let y=M[w];if(Array.isArray(y))for(let R=0,A=y.length;R<A;R++)h(y[R],w,R,S);else h(y,w,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,v,M,S){if(d(_,v,M,S)===!0){let w=_.__offset,b=_.value;if(Array.isArray(b)){let y=0;for(let R=0;R<b.length;R++){let A=b[R],P=x(A,!0);u(A,_.__data,y),y+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else u(b,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,_.__data)}}function u(_,v,M){typeof _=="number"||typeof _=="boolean"?v[M]=_:_.isMatrix3?(v[M]=_.elements[0],v[M+1]=_.elements[1],v[M+2]=_.elements[2],v[M+3]=0,v[M+4]=_.elements[3],v[M+5]=_.elements[4],v[M+6]=_.elements[5],v[M+7]=0,v[M+8]=_.elements[6],v[M+9]=_.elements[7],v[M+10]=_.elements[8],v[M+11]=0):ArrayBuffer.isView(_)?v.set(_.subarray(0,v.length-M),M):_.toArray(v,M)}function d(_,v,M,S){let w=_.value,b=v+"_"+M;if(Array.isArray(w)){S[b]===void 0&&(S[b]=[]);let y=S[b],R=!1;for(let A=0;A<w.length;A++)f(w[A],y,A)===!0&&(R=!0);return R}return f(w,S,b)}function f(_,v,M){if(v[M]===void 0)return typeof _=="number"||typeof _=="boolean"?v[M]=_:ArrayBuffer.isView(_)?v[M]=_.slice():v[M]=_.clone(),!0;{let S=v[M];if(typeof _=="number"||typeof _=="boolean"){if(S!==_)return v[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(S.equals(_)===!1)return S.copy(_),!0}}return!1}function p(_){let v=_.uniforms,M=0,S=16;for(let b=0,y=v.length;b<y;b++){let R=Array.isArray(v[b])?v[b]:[v[b]];for(let A=0,P=R.length;A<P;A++){let D=R[A],L=Array.isArray(D.value)?D.value:[D.value],N=Array.isArray(v[b])||Array.isArray(D.value),X=M;for(let B=0,Z=L.length;B<Z;B++){let q=L[B],nt=x(q,N),ct=M%S,xt=ct%nt.boundary,Dt=ct+xt;M+=xt,Dt!==0&&S-Dt<nt.storage&&(M+=S-Dt),B===0&&(X=M),M+=nt.storage}let $=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new $((M-X)/Float32Array.BYTES_PER_ELEMENT),D.__offset=X}}let w=M%S;return w>0&&(M+=S-w),_.__size=M,_.__cache={},this}function x(_,v){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?Bt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):Bt("WebGLRenderer: Unsupported uniform value type.",_),v===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(_){let v=_.target;v.removeEventListener("dispose",m),n.deleteBuffer(r[v.id]),delete r[v.id],delete s[v.id]}function g(){for(let _ in r)n.deleteBuffer(r[_]);r={},s={}}return{bind:a,update:o,dispose:g}}var sv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Pi=null;function av(){return Pi===null&&(Pi=new il(sv,16,16,xr,si),Pi.name="DFG_LUT",Pi.minFilter=fn,Pi.magFilter=fn,Pi.wrapS=wi,Pi.wrapT=wi,Pi.generateMipmaps=!1,Pi.needsUpdate=!0),Pi}var cc=class{constructor(t={}){let{canvas:e=Wf(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=mn}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=f,m=new Set([El,yl,Sl]),g=new Set([mn,ri,Is,qr,Ml,wl]),_=new Uint32Array(4),v=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,w=null,b=[],y=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,P=!1,D=null,L=null,N=null,X=null;this._outputColorSpace=yn;let $=0,B=0,Z=null,q=-1,nt=null,ct=new pe,xt=new pe,Dt=null,K=new se(0),mt=0,yt=e.width,It=e.height,bt=1,zt=null,Ce=null,kt=new pe(0,0,yt,It),ae=new pe(0,0,yt,It),de=!1,Qt=new Hr,$e=new rl,Pe=!1,Nn=!1,Se=new ge,Jn=new z,Ze=new pe,Mn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Un=!1;function On(){return Z===null?bt:1}let U=i;function Fn(T,k){return e.getContext(T,k)}let ye,Ee,ut,Oe,Nt,Ht,C,E,G,it,tt,lt,dt,j,Q,ht,Et,I,J,rt,ot,gt,_t;try{let T={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Xt,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",vt,!1),U===null){let k="webgl2";if(U=Fn(k,T),U===null)throw Fn(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ut()}catch(T){throw e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Ot("WebGLRenderer: "+T.message),T}function Ut(){ye=new xb(U),ye.init(),ot=new Q_(U,ye),Ee=new ab(U,ye,t,ot),ut=new K_(U,ye),Ee.reversedDepthBuffer&&d&&ut.buffers.depth.setReversed(!0),L=U.createFramebuffer(),N=U.createFramebuffer(),X=U.createFramebuffer(),Oe=new vb(U),Nt=new O_,Ht=new j_(U,ye,ut,Nt,Ee,ot,Oe),C=new gb(A),E=new _g(U),gt=new rb(U,E),G=new bb(U,E,Oe,gt),it=new wb(U,G,E,gt,Oe),I=new Mb(U,Ee,Ht),Q=new ob(Nt),tt=new U_(A,C,ye,Ee,gt,Q),lt=new iv(A,Nt),dt=new B_,j=new X_(ye),Et=new ib(A,C,ut,it,p,l),ht=new J_(A,it,Ee),_t=new rv(U,Oe,Ee,ut),J=new sb(U,ye,Oe),rt=new _b(U,ye,Oe),Oe.programs=tt.programs,A.capabilities=Ee,A.extensions=ye,A.properties=Nt,A.renderLists=dt,A.shadowMap=ht,A.state=ut,A.info=Oe}x!==mn&&(R=new yb(x,e.width,e.height,o,r,s));let st=new yu(A,U);this.xr=st,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let T=ye.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ye.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return bt},this.setPixelRatio=function(T){T===void 0||T===bt||(bt=T,this.setSize(yt,It,!1))},this.getSize=function(T){return T.set(yt,It)},this.setSize=function(T,k,Y=!0){if(st.isPresenting){Bt("WebGLRenderer: Can't change size while VR device is presenting.");return}yt=T,It=k,e.width=Math.floor(T*bt),e.height=Math.floor(k*bt),Y===!0&&(e.style.width=T+"px",e.style.height=k+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,T,k)},this.getDrawingBufferSize=function(T){return T.set(yt*bt,It*bt).floor()},this.setDrawingBufferSize=function(T,k,Y){yt=T,It=k,bt=Y,e.width=Math.floor(T*Y),e.height=Math.floor(k*Y),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,T,k)},this.setEffects=function(T){if(x===mn){Ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let k=0;k<T.length;k++)if(T[k].isOutputPass===!0){Bt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ct)},this.getViewport=function(T){return T.copy(kt)},this.setViewport=function(T,k,Y,H){T.isVector4?kt.set(T.x,T.y,T.z,T.w):kt.set(T,k,Y,H),ut.viewport(ct.copy(kt).multiplyScalar(On()).round())},this.getScissor=function(T){return T.copy(ae)},this.setScissor=function(T,k,Y,H){T.isVector4?ae.set(T.x,T.y,T.z,T.w):ae.set(T,k,Y,H),ut.scissor(xt.copy(ae).multiplyScalar(On()).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(T){ut.setScissorTest(de=T)},this.setOpaqueSort=function(T){zt=T},this.setTransparentSort=function(T){Ce=T},this.getClearColor=function(T){return T.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(T=!0,k=!0,Y=!0){let H=0;if(T){let V=!1;if(Z!==null){let ft=Z.texture.format;V=m.has(ft)}if(V){let ft=Z.texture.type,Tt=g.has(ft),pt=Et.getClearColor(),wt=Et.getClearAlpha(),Lt=pt.r,Ft=pt.g,te=pt.b;Tt?(_[0]=Lt,_[1]=Ft,_[2]=te,_[3]=wt,U.clearBufferuiv(U.COLOR,0,_)):(v[0]=Lt,v[1]=Ft,v[2]=te,v[3]=wt,U.clearBufferiv(U.COLOR,0,v))}else H|=U.COLOR_BUFFER_BIT}k&&(H|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(H|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&U.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),D=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),R!==null&&R.dispose(),Et.dispose(),dt.dispose(),j.dispose(),Ht.dispose(),Nt.dispose(),C.dispose(),it.dispose(),G.dispose(),gt.dispose(),_t.dispose(),tt.dispose(),st.dispose(),st.removeEventListener("sessionstart",Pd),st.removeEventListener("sessionend",Id),Lr.stop()};function Xt(T){T.preventDefault(),da("WebGLRenderer: Context Lost."),P=!0}function Ct(){da("WebGLRenderer: Context Restored."),P=!1;let T=Oe.autoReset,k=ht.enabled,Y=ht.autoUpdate,H=ht.needsUpdate,V=ht.type;Ut(),Oe.autoReset=T,ht.enabled=k,ht.autoUpdate=Y,ht.needsUpdate=H,ht.type=V}function vt(T){Ot("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function qt(T){let k=T.target;k.removeEventListener("dispose",qt),De(k)}function De(T){Kn(T),Nt.remove(T)}function Kn(T){let k=Nt.get(T).programs;k!==void 0&&(k.forEach(function(Y){tt.releaseProgram(Y)}),(T.isShaderMaterial||T.isNodeMaterial)&&tt.releaseShaderCache(T))}this.renderBufferDirect=function(T,k,Y,H,V,ft){k===null&&(k=Mn);let Tt=V.isMesh&&V.matrixWorld.determinantAffine()<0,pt=L0(T,k,Y,H,V);ut.setMaterial(H,Tt);let wt=Y.index,Lt=1;if(H.wireframe===!0){if(wt=G.getWireframeAttribute(Y),wt===void 0)return;Lt=2}let Ft=Y.drawRange,te=Y.attributes.position,Rt=Ft.start*Lt,$t=(Ft.start+Ft.count)*Lt;ft!==null&&(Rt=Math.max(Rt,ft.start*Lt),$t=Math.min($t,(ft.start+ft.count)*Lt)),wt!==null?(Rt=Math.max(Rt,0),$t=Math.min($t,wt.count)):te!=null&&(Rt=Math.max(Rt,0),$t=Math.min($t,te.count));let Ie=$t-Rt;if(Ie<0||Ie===1/0)return;gt.setup(V,H,pt,Y,wt);let me,fe=J;if(wt!==null&&(me=E.get(wt),fe=rt,fe.setIndex(me)),V.isMesh)H.wireframe===!0?(ut.setLineWidth(H.wireframeLinewidth*On()),fe.setMode(U.LINES)):fe.setMode(U.TRIANGLES);else if(V.isLine){let en=H.linewidth;en===void 0&&(en=1),ut.setLineWidth(en*On()),V.isLineSegments?fe.setMode(U.LINES):V.isLineLoop?fe.setMode(U.LINE_LOOP):fe.setMode(U.LINE_STRIP)}else V.isPoints?fe.setMode(U.POINTS):V.isSprite&&fe.setMode(U.TRIANGLES);if(V.isBatchedMesh)if(ye.get("WEBGL_multi_draw"))fe.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let en=V._multiDrawStarts,At=V._multiDrawCounts,hn=V._multiDrawCount,oe=wt?E.get(wt).bytesPerElement:1,Dr=Nt.get(H).currentProgram.getUniforms();for(let nn=0;nn<hn;nn++)Dr.setValue(U,"_gl_DrawID",nn),fe.render(en[nn]/oe,At[nn])}else if(V.isInstancedMesh)fe.renderInstances(Rt,Ie,V.count);else if(Y.isInstancedBufferGeometry){let en=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,At=Math.min(Y.instanceCount,en);fe.renderInstances(Rt,Ie,At)}else fe.render(Rt,Ie)};function Cd(T,k,Y,H){D!==null&&T.isNodeMaterial&&D.setObject(H,T),Pe===!0&&Q.setState(T,Y,!1),T.transparent===!0&&T.side===Je&&T.forceSinglePass===!1?(T.side=pn,T.needsUpdate=!0,ia(T,k,H),T.side=Gn,T.needsUpdate=!0,ia(T,k,H),T.side=Je):ia(T,k,H)}this.compile=function(T,k,Y=null){Y===null&&(Y=T),D!==null&&D.renderStart(T,k,Y),w=j.get(Y),w.init(k),y.push(w),Y.traverseVisible(function(V){V.isLight&&V.layers.test(k.layers)&&(w.pushLight(V),V.castShadow&&w.pushShadow(V))}),T!==Y&&T.traverseVisible(function(V){V.isLight&&V.layers.test(k.layers)&&(w.pushLight(V),V.castShadow&&w.pushShadow(V))}),w.setupLights(),D!==null&&D.updateLights(w.state.lightsArray),Nn=this.localClippingEnabled,Pe=Q.init(this.clippingPlanes,Nn),Pe===!0&&Q.setGlobalState(this.clippingPlanes,k),D!==null&&ht.render(w.state.shadowsArray,Y,k);let H=new Set;return T.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let ft=V.material;if(ft)if(Array.isArray(ft))for(let Tt=0;Tt<ft.length;Tt++){let pt=ft[Tt];Cd(pt,Y,k,V),H.add(pt)}else Cd(ft,Y,k,V),H.add(ft)}),w=y.pop(),D!==null&&D.renderEnd(),H},this.compileAsync=function(T,k,Y=null){let H=this.compile(T,k,Y);return new Promise(V=>{function ft(){if(H.forEach(function(Tt){let wt=Nt.get(Tt).currentProgram;(wt===void 0||wt.isReady())&&H.delete(Tt)}),H.size===0){V(T);return}setTimeout(ft,10)}ye.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let sh=null;function P0(T){sh&&sh(T)}function Pd(){Lr.stop()}function Id(){Lr.start()}let Lr=new Mp;Lr.setAnimationLoop(P0),typeof self<"u"&&Lr.setContext(self),this.setAnimationLoop=function(T){sh=T,st.setAnimationLoop(T),T===null?Lr.stop():Lr.start()},st.addEventListener("sessionstart",Pd),st.addEventListener("sessionend",Id),this.render=function(T,k){if(k!==void 0&&k.isCamera!==!0){Ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;D!==null&&D.renderStart(T,k);let Y=st.enabled===!0&&st.isPresenting===!0,H=R!==null&&(Z===null||Y)&&R.begin(A,Z);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(k),k=st.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,k,Z),w=j.get(T,y.length),w.init(k),w.state.textureUnits=Ht.getTextureUnits(),y.push(w),Se.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?$e.setFromArrayCamera(k):Qt.setFromProjectionMatrix(Se,zn,k.reversedDepth),Nn=this.localClippingEnabled,Pe=Q.init(this.clippingPlanes,Nn),S=dt.get(T,b.length),S.init(),b.push(S),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let Tt=A.xr.getDepthSensingMesh();Tt!==null&&ah(Tt,k,-1/0,A.sortObjects)}ah(T,k,0,A.sortObjects),S.finish(),D!==null&&D.updateLights(w.state.lightsArray),A.sortObjects===!0&&S.sort(zt,Ce),Un=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,Un&&Et.addToRenderList(S,T),this.info.autoReset===!0&&this.info.reset(),Pe===!0&&Q.beginShadows();let V=w.state.shadowsArray;if(ht.render(V,T,k),Pe===!0&&Q.endShadows(),(H&&R.hasRenderPass())===!1){let Tt=S.opaque,pt=S.transmissive;if(w.setupLights(),k.isArrayCamera){let wt=k.cameras;if(pt.length>0)for(let Lt=0,Ft=wt.length;Lt<Ft;Lt++){let te=wt[Lt];Dd(Tt,pt,T,te)}Un&&Et.render(T);for(let Lt=0,Ft=wt.length;Lt<Ft;Lt++){let te=wt[Lt];Ld(S,T,te,te.viewport)}}else pt.length>0&&Dd(Tt,pt,T,k),Un&&Et.render(T),Ld(S,T,k)}Z!==null&&B===0&&(Ht.updateMultisampleRenderTarget(Z),Ht.updateRenderTargetMipmap(Z)),H&&R.end(A),T.isScene===!0&&T.onAfterRender(A,T,k),gt.resetDefaultState(),q=-1,nt=null,y.pop(),y.length>0?(w=y[y.length-1],Ht.setTextureUnits(w.state.textureUnits),Pe===!0&&Q.setGlobalState(A.clippingPlanes,w.state.camera)):w=null,b.pop(),b.length>0?S=b[b.length-1]:S=null,D!==null&&D.renderEnd()};function ah(T,k,Y,H){if(T.visible===!1)return;if(T.layers.test(k.layers)){if(T.isGroup)Y=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(k);else if(T.isLight)w.pushLight(T),T.castShadow&&w.pushShadow(T);else if(T.isSprite){let Tt=k.isArrayCamera?$e:Qt;if(!T.frustumCulled||T.intersectsFrustum(Tt)){H&&Ze.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Se);let pt=it.update(T),wt=T.material;wt.visible&&S.push(T,pt,wt,Y,Ze.z,null,k)}}else if(T.isMesh||T.isLine||T.isPoints){let Tt=k.isArrayCamera?$e:Qt;if(!T.frustumCulled||T.intersectsFrustum(Tt)){let pt=it.update(T),wt=T.material;if(H&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ze.copy(T.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),Ze.copy(pt.boundingSphere.center)),Ze.applyMatrix4(T.matrixWorld).applyMatrix4(Se)),Array.isArray(wt)){let Lt=pt.groups;for(let Ft=0,te=Lt.length;Ft<te;Ft++){let Rt=Lt[Ft],$t=wt[Rt.materialIndex];$t&&$t.visible&&S.push(T,pt,$t,Y,Ze.z,Rt,k)}}else wt.visible&&S.push(T,pt,wt,Y,Ze.z,null,k)}}}let ft=T.children;for(let Tt=0,pt=ft.length;Tt<pt;Tt++)ah(ft[Tt],k,Y,H)}function Ld(T,k,Y,H){let{opaque:V,transmissive:ft,transparent:Tt}=T;w.setupLightsView(Y),Pe===!0&&Q.setGlobalState(A.clippingPlanes,Y),H&&ut.viewport(ct.copy(H)),V.length>0&&uo(V,k,Y),ft.length>0&&uo(ft,k,Y),Tt.length>0&&uo(Tt,k,Y),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function Dd(T,k,Y,H){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[H.id]===void 0){let Rt=ye.has("EXT_color_buffer_half_float")||ye.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[H.id]=new Tn(1,1,{generateMipmaps:!0,type:Rt?si:mn,minFilter:Xr,samples:Math.max(4,Ee.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Zt.workingColorSpace})}let ft=w.state.transmissionRenderTarget[H.id],Tt=H.viewport||ct;ft.setSize(Tt.z*A.transmissionResolutionScale,Tt.w*A.transmissionResolutionScale);let pt=A.getRenderTarget(),wt=A.getActiveCubeFace(),Lt=A.getActiveMipmapLevel();A.setRenderTarget(ft),A.getClearColor(K),mt=A.getClearAlpha(),mt<1&&A.setClearColor(16777215,.5),A.clear(),Un&&Et.render(Y);let Ft=A.toneMapping;A.toneMapping=Hn;let te=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),w.setupLightsView(H),Pe===!0&&Q.setGlobalState(A.clippingPlanes,H),uo(T,Y,H),Ht.updateMultisampleRenderTarget(ft),Ht.updateRenderTargetMipmap(ft),ye.has("WEBGL_multisampled_render_to_texture")===!1){let Rt=!1;for(let $t=0,Ie=k.length;$t<Ie;$t++){let me=k[$t],{object:fe,geometry:en,material:At,group:hn}=me;if(At.side===Je&&fe.layers.test(H.layers)){let oe=At.side;At.side=pn,At.needsUpdate=!0,kd(fe,Y,H,en,At,hn),At.side=oe,At.needsUpdate=!0,Rt=!0}}Rt===!0&&(Ht.updateMultisampleRenderTarget(ft),Ht.updateRenderTargetMipmap(ft))}A.setRenderTarget(pt,wt,Lt),A.setClearColor(K,mt),te!==void 0&&(H.viewport=te),A.toneMapping=Ft}function uo(T,k,Y){let H=k.isScene===!0?k.overrideMaterial:null;for(let V=0,ft=T.length;V<ft;V++){let Tt=T[V],{object:pt,geometry:wt,group:Lt}=Tt,Ft=Tt.material;Ft.allowOverride===!0&&H!==null&&(Ft=H),pt.layers.test(Y.layers)&&kd(pt,k,Y,wt,Ft,Lt)}}function kd(T,k,Y,H,V,ft){D!==null&&V.isNodeMaterial&&D.setObject(T,V),T.onBeforeRender(A,k,Y,H,V,ft),T.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),V.onBeforeRender(A,k,Y,H,T,ft),V.transparent===!0&&V.side===Je&&V.forceSinglePass===!1?(V.side=pn,V.needsUpdate=!0,A.renderBufferDirect(Y,k,H,V,T,ft),V.side=Gn,V.needsUpdate=!0,A.renderBufferDirect(Y,k,H,V,T,ft),V.side=Je):A.renderBufferDirect(Y,k,H,V,T,ft),T.onAfterRender(A,k,Y,H,V,ft)}function Nd(T){let k=0;for(let Y of T)Y.texture!==null&&k++;return k}function ia(T,k,Y){k.isScene!==!0&&(k=Mn);let H=Nt.get(T),V=w.state.lights,ft=w.state.shadowsArray,Tt=V.state.version,pt=tt.getParameters(T,V.state,ft,k,Y,w.state.lightProbeGridArray),wt=tt.getProgramCacheKey(pt),Lt=H.programs;H.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?k.environment:null,H.fog=k.fog;let Ft=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;H.envMap=C.get(T.envMap||H.environment,Ft),H.envMapRotation=H.environment!==null&&T.envMap===null?k.environmentRotation:T.envMapRotation,Lt===void 0&&(T.addEventListener("dispose",qt),Lt=new Map,H.programs=Lt,H.programVariants=new Map);let te=Lt.get(wt);if(te!==void 0){if(H.currentProgram===te&&H.lightsStateVersion===Tt)return Od(T,pt),te}else pt.uniforms=tt.getUniforms(T),D!==null&&T.isNodeMaterial&&D.build(T,Y,pt),T.onBeforeCompile(pt,A),te=tt.acquireProgram(pt,wt),Lt.set(wt,te),H.uniforms=pt.uniforms;let Rt=H.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Rt.clippingPlanes=Q.uniform),Od(T,pt),H.needsLights=k0(T),H.lightsStateVersion=Tt,H.needsLights&&(Rt.ambientLightColor.value=V.state.ambient,Rt.sunLights.value=V.state.sun,Rt.sunLightShadows.value=V.state.sunShadow,Rt.directionalLights.value=V.state.directional,Rt.directionalLightShadows.value=V.state.directionalShadow,Rt.spotLights.value=V.state.spot,Rt.spotLightShadows.value=V.state.spotShadow,Rt.rectAreaLights.value=V.state.rectArea,Rt.ltc_1.value=V.state.rectAreaLTC1,Rt.ltc_2.value=V.state.rectAreaLTC2,Rt.pointLights.value=V.state.point,Rt.pointLightShadows.value=V.state.pointShadow,Rt.hemisphereLights.value=V.state.hemi,Rt.sunShadowMatrix.value=V.state.sunShadowMatrix,Rt.sunShadowCascade.value=V.state.sunShadowCascade,Rt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Rt.spotLightMatrix.value=V.state.spotLightMatrix,Rt.spotLightMap.value=V.state.spotLightMap,Rt.pointShadowMatrix.value=V.state.pointShadowMatrix),H.numLightProbeGrids=Nd(w.state.lightProbeGridArray),H.currentProgram=te,H.uniformsList=null,te}function I0(T,k,Y,H,V){let ft=Nt.get(T),Tt=ft.currentProgram.id+","+H+","+V,pt=ft.programVariants.get(Tt);return pt===void 0?(pt=ia(T,k,Y),ft.programVariants.set(Tt,pt)):(ft.currentProgram=pt,ft.uniformsList=null,ft.outputColorSpace=H,ft.toneMapping=V),pt}function Ud(T){if(T.uniformsList===null){let k=T.currentProgram.getUniforms();T.uniformsList=Ls.seqWithValue(k.seq,T.uniforms)}return T.uniformsList}function Od(T,k){let Y=Nt.get(T);Y.outputColorSpace=k.outputColorSpace,Y.batching=k.batching,Y.batchingColor=k.batchingColor,Y.instancing=k.instancing,Y.instancingColor=k.instancingColor,Y.instancingMorph=k.instancingMorph,Y.skinning=k.skinning,Y.morphTargets=k.morphTargets,Y.morphNormals=k.morphNormals,Y.morphColors=k.morphColors,Y.morphTargetsCount=k.morphTargetsCount,Y.numClippingPlanes=k.numClippingPlanes,Y.numIntersection=k.numClipIntersection,Y.vertexAlphas=k.vertexAlphas,Y.vertexTangents=k.vertexTangents,Y.toneMapping=k.toneMapping}function L0(T,k,Y,H,V){k.isScene!==!0&&(k=Mn),Ht.resetTextureUnits();let ft=k.fog,Tt=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?k.environment:null,pt=Z===null?A.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Zt.workingColorSpace,wt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Lt=C.get(H.envMap||Tt,wt),Ft=H.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,te=!!Y.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Rt=!!Y.morphAttributes.position,$t=!!Y.morphAttributes.normal,Ie=!!Y.morphAttributes.color,me=Hn;H.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(me=A.toneMapping);let fe=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,en=fe!==void 0?fe.length:0,At=Nt.get(H),hn=w.state.lights;if(Pe===!0&&(Nn===!0||T!==nt)){let be=T===nt&&H.id===q;Q.setState(H,T,be)}let oe=!1,Dr=!1;H.version===At.__version?At.needsLights&&At.lightsStateVersion!==hn.state.version||V.isBatchedMesh&&At.batching===!1||!V.isBatchedMesh&&At.batching===!0||V.isBatchedMesh&&At.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&At.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&At.instancing===!1||!V.isInstancedMesh&&At.instancing===!0||V.isSkinnedMesh&&At.skinning===!1||!V.isSkinnedMesh&&At.skinning===!0||V.isInstancedMesh&&At.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&At.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&At.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&At.instancingMorph===!1&&V.morphTexture!==null||At.envMap!==Lt||H.fog===!0&&At.fog!==ft||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==Q.numPlanes||At.numIntersection!==Q.numIntersection)||At.vertexAlphas!==Ft||At.vertexTangents!==te||At.morphTargets!==Rt||At.morphNormals!==$t||At.morphColors!==Ie||At.morphTargetsCount!==en||At.numLightProbeGrids!==Nd(w.state.lightProbeGridArray)?oe=!0:(At.outputColorSpace!==pt||At.toneMapping!==me)&&(Dr=!0):(oe=!0,At.__version=H.version);let nn=At.currentProgram;(oe===!0||Dr===!0)&&(nn=Dr===!0?I0(H,k,V,pt,me):ia(H,k,V),D&&H.isNodeMaterial&&D.onUpdateProgram(H,nn,At));let fo=!1,ar=!1,kr=!1,re=nn.getUniforms(),Ve=At.uniforms;if(ut.useProgram(nn.program)&&(fo=!0,ar=!0,kr=!0),H.id!==q&&(q=H.id,ar=!0),fo||nt!==T){ut.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),re.setValue(U,"projectionMatrix",T.projectionMatrix),re.setValue(U,"viewMatrix",T.matrixWorldInverse);let Fe=re.map.cameraPosition;Fe!==void 0&&Fe.setValue(U,Jn.setFromMatrixPosition(T.matrixWorld)),Ee.logarithmicDepthBuffer&&re.setValue(U,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&re.setValue(U,"isOrthographic",T.isOrthographicCamera===!0),nt!==T&&(nt=T,ar=!0,kr=!0)}if(At.needsLights&&(hn.state.sunShadowMap.length>0&&re.setValue(U,"sunShadowMap",hn.state.sunShadowMap,Ht),hn.state.directionalShadowMap.length>0&&re.setValue(U,"directionalShadowMap",hn.state.directionalShadowMap,Ht),hn.state.spotShadowMap.length>0&&re.setValue(U,"spotShadowMap",hn.state.spotShadowMap,Ht),hn.state.pointShadowMap.length>0&&re.setValue(U,"pointShadowMap",hn.state.pointShadowMap,Ht)),V.isSkinnedMesh){re.setOptional(U,V,"bindMatrix"),re.setOptional(U,V,"bindMatrixInverse");let be=V.skeleton;be&&(be.boneTexture===null&&be.computeBoneTexture(),re.setValue(U,"boneTexture",be.boneTexture,Ht))}V.isBatchedMesh&&(re.setOptional(U,V,"batchingTexture"),re.setValue(U,"batchingTexture",V._matricesTexture,Ht),re.setOptional(U,V,"batchingIdTexture"),re.setValue(U,"batchingIdTexture",V._indirectTexture,Ht),re.setOptional(U,V,"batchingColorTexture"),V._colorsTexture!==null&&re.setValue(U,"batchingColorTexture",V._colorsTexture,Ht));let jn=Y.morphAttributes;if((jn.position!==void 0||jn.normal!==void 0||jn.color!==void 0)&&I.update(V,Y,nn),(ar||At.receiveShadow!==V.receiveShadow)&&(At.receiveShadow=V.receiveShadow,re.setValue(U,"receiveShadow",V.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&k.environment!==null&&(Ve.envMapIntensity.value=k.environmentIntensity),Ve.dfgLUT!==void 0&&(Ve.dfgLUT.value=av()),ar){if(re.setValue(U,"toneMappingExposure",A.toneMappingExposure),At.needsLights&&D0(Ve,kr),ft&&H.fog===!0&&lt.refreshFogUniforms(Ve,ft),lt.refreshMaterialUniforms(Ve,H,bt,It,w.state.transmissionRenderTarget[T.id]),At.needsLights&&At.numLightProbeGrids>0){let be=M,Fe=0;for(let _i of w.state.lightProbeGridArray)_i.texture!==null&&(be.textures[Fe]=_i.texture,be.min[Fe]=_i.boundingBox.min,be.max[Fe]=_i.boundingBox.max,be.resolution[Fe]=_i.resolution,be.intensity[Fe]=_i.intensity,Fe++);for(let _i in be)be[_i].length=Fe;Ve.probesSH.value=be.textures,Ve.probesMin.value=be.min,Ve.probesMax.value=be.max,Ve.probesResolution.value=be.resolution,Ve.probesIntensity.value=be.intensity}Ls.upload(U,Ud(At),Ve,Ht)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Ls.upload(U,Ud(At),Ve,Ht),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&re.setValue(U,"center",V.center),re.setValue(U,"modelViewMatrix",V.modelViewMatrix),re.setValue(U,"normalMatrix",V.normalMatrix),re.setValue(U,"modelMatrix",V.matrixWorld),H.uniformsGroups!==void 0){let be=H.uniformsGroups;for(let Fe=0,_i=be.length;Fe<_i;Fe++){let Bd=be[Fe];_t.update(Bd,nn),_t.bind(Bd,nn)}}return nn}function D0(T,k){T.ambientLightColor.needsUpdate=k,T.sunLights.needsUpdate=k,T.sunLightShadows.needsUpdate=k,T.directionalLights.needsUpdate=k,T.directionalLightShadows.needsUpdate=k,T.pointLights.needsUpdate=k,T.pointLightShadows.needsUpdate=k,T.spotLights.needsUpdate=k,T.spotLightShadows.needsUpdate=k,T.rectAreaLights.needsUpdate=k,T.hemisphereLights.needsUpdate=k}function k0(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(T,k,Y){let H=Nt.get(T);H.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Nt.get(T.texture).__webglTexture=k,Nt.get(T.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:Y,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,k){let Y=Nt.get(T);Y.__webglFramebuffer=k,Y.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(T,k=0,Y=0){Z=T,$=k,B=Y;let H=null,V=!1,ft=!1;if(T){let pt=Nt.get(T);if(pt.__useDefaultFramebuffer!==void 0){ut.bindFramebuffer(U.FRAMEBUFFER,pt.__webglFramebuffer),ct.copy(T.viewport),xt.copy(T.scissor),Dt=T.scissorTest,ut.viewport(ct),ut.scissor(xt),ut.setScissorTest(Dt),q=-1;return}else if(pt.__webglFramebuffer===void 0)Ht.setupRenderTarget(T);else if(pt.__hasExternalTextures)Ht.rebindTextures(T,Nt.get(T.texture).__webglTexture,Nt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ft=T.depthTexture;if(pt.__boundDepthTexture!==Ft){if(Ft!==null&&Nt.has(Ft)&&(T.width!==Ft.image.width||T.height!==Ft.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ht.setupDepthRenderbuffer(T)}}let wt=T.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(ft=!0);let Lt=Nt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Lt[k])?H=Lt[k][Y]:H=Lt[k],V=!0):T.samples>0&&Ht.useMultisampledRTT(T)===!1?H=Nt.get(T).__webglMultisampledFramebuffer:Array.isArray(Lt)?H=Lt[Y]:H=Lt,ct.copy(T.viewport),xt.copy(T.scissor),Dt=T.scissorTest}else ct.copy(kt).multiplyScalar(bt).round(),xt.copy(ae).multiplyScalar(bt).round(),Dt=de;if(Y!==0&&(H=L),ut.bindFramebuffer(U.FRAMEBUFFER,H)&&ut.drawBuffers(T,H),ut.viewport(ct),ut.scissor(xt),ut.setScissorTest(Dt),V){let pt=Nt.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+k,pt.__webglTexture,Y)}else if(ft){let pt=k;for(let wt=0;wt<T.textures.length;wt++){let Lt=Nt.get(T.textures[wt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+wt,Lt.__webglTexture,Y,pt)}}else if(T!==null&&Y!==0){let pt=Nt.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,pt.__webglTexture,Y)}q=-1};function Fd(T){let k=Nt.get(T);return(k.__readFormat!==T.format||k.__readType!==T.type)&&(k.__readFormat=T.format,k.__readType=T.type,k.__formatReadable=Ee.textureFormatReadable(T.format),k.__typeReadable=Ee.textureTypeReadable(T.type)),k}this.readRenderTargetPixels=function(T,k,Y,H,V,ft,Tt,pt=0){if(!(T&&T.isWebGLRenderTarget)){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=Nt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Tt!==void 0&&(wt=wt[Tt]),Array.isArray(wt)&&(wt=wt[0]),wt){let Lt=ut.getBoundFramebuffer(U.READ_FRAMEBUFFER);ut.bindFramebuffer(U.READ_FRAMEBUFFER,wt);try{let Ft=T.textures[pt],te=Ft.format,Rt=Ft.type;T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+pt);let $t=Fd(Ft);if($t.__formatReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if($t.__typeReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=T.width-H&&Y>=0&&Y<=T.height-V&&U.readPixels(k,Y,H,V,ot.convert(te),ot.convert(Rt),ft)}finally{ut.bindFramebuffer(U.READ_FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(T,k,Y,H,V,ft,Tt,pt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=Nt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Tt!==void 0&&(wt=wt[Tt]),Array.isArray(wt)&&(wt=wt[0]),wt)if(k>=0&&k<=T.width-H&&Y>=0&&Y<=T.height-V){let Lt=ut.getBoundFramebuffer(U.READ_FRAMEBUFFER);ut.bindFramebuffer(U.READ_FRAMEBUFFER,wt);let Ft=T.textures[pt],te=Ft.format,Rt=Ft.type;T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+pt);let $t=Fd(Ft);if($t.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if($t.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ie=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ie),U.bufferData(U.PIXEL_PACK_BUFFER,ft.byteLength,U.STREAM_READ),U.readPixels(k,Y,H,V,ot.convert(te),ot.convert(Rt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),ut.bindFramebuffer(U.READ_FRAMEBUFFER,Lt);let me=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await qf(U,me,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ie),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ft),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Ie),U.deleteSync(me),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,k=null,Y=0){let H=Math.pow(2,-Y),V=Math.floor(T.image.width*H),ft=Math.floor(T.image.height*H),Tt=k!==null?k.x:0,pt=k!==null?k.y:0;Ht.setTexture2D(T,0),ut.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,Y,0,0,Tt,pt,V,ft),ut.unbindTexture()},this.copyTextureToTexture=function(T,k,Y=null,H=null,V=0,ft=0){let Tt,pt,wt,Lt,Ft,te,Rt,$t,Ie,me=T.isCompressedTexture?T.mipmaps[ft]:T.image;if(Y!==null)Tt=Y.max.x-Y.min.x,pt=Y.max.y-Y.min.y,wt=Y.isBox3?Y.max.z-Y.min.z:1,Lt=Y.min.x,Ft=Y.min.y,te=Y.isBox3?Y.min.z:0;else{let re=Math.pow(2,-V);Tt=Math.floor(T.width*re),pt=Math.floor(T.height*re),T.isDataArrayTexture?wt=me.depth:T.isData3DTexture?wt=Math.floor(me.depth*re):wt=1,Lt=0,Ft=0,te=0}H!==null?(Rt=H.x,$t=H.y,Ie=H.z):(Rt=0,$t=0,Ie=0);let fe=ot.convert(k.format),en=ot.convert(k.type),At;k.isData3DTexture?(Ht.setTexture3D(k,0),At=U.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Ht.setTexture2DArray(k,0),At=U.TEXTURE_2D_ARRAY):(Ht.setTexture2D(k,0),At=U.TEXTURE_2D),ut.activeTexture(U.TEXTURE0),ut.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,k.flipY),ut.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),ut.pixelStorei(U.UNPACK_ALIGNMENT,k.unpackAlignment);let hn=ut.getParameter(U.UNPACK_ROW_LENGTH),oe=ut.getParameter(U.UNPACK_IMAGE_HEIGHT),Dr=ut.getParameter(U.UNPACK_SKIP_PIXELS),nn=ut.getParameter(U.UNPACK_SKIP_ROWS),fo=ut.getParameter(U.UNPACK_SKIP_IMAGES);ut.pixelStorei(U.UNPACK_ROW_LENGTH,me.width),ut.pixelStorei(U.UNPACK_IMAGE_HEIGHT,me.height),ut.pixelStorei(U.UNPACK_SKIP_PIXELS,Lt),ut.pixelStorei(U.UNPACK_SKIP_ROWS,Ft),ut.pixelStorei(U.UNPACK_SKIP_IMAGES,te);let ar=T.isDataArrayTexture||T.isData3DTexture,kr=k.isDataArrayTexture||k.isData3DTexture;if(T.isDepthTexture){let re=Nt.get(T),Ve=Nt.get(k),jn=Nt.get(re.__renderTarget),be=Nt.get(Ve.__renderTarget);ut.bindFramebuffer(U.READ_FRAMEBUFFER,jn.__webglFramebuffer),ut.bindFramebuffer(U.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let Fe=0;Fe<wt;Fe++)ar&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Nt.get(T).__webglTexture,V,te+Fe),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Nt.get(k).__webglTexture,ft,Ie+Fe)),U.blitFramebuffer(Lt,Ft,Lt+Tt,Ft+pt,Rt,$t,Rt+Tt,$t+pt,U.DEPTH_BUFFER_BIT,U.NEAREST);ut.bindFramebuffer(U.READ_FRAMEBUFFER,null),ut.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(V!==0||T.isRenderTargetTexture||Nt.has(T)){let re=Nt.get(T),Ve=Nt.get(k);ut.bindFramebuffer(U.READ_FRAMEBUFFER,N),ut.bindFramebuffer(U.DRAW_FRAMEBUFFER,X);for(let jn=0;jn<wt;jn++)ar?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,re.__webglTexture,V,te+jn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,re.__webglTexture,V),kr?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ve.__webglTexture,ft,Ie+jn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ve.__webglTexture,ft),V!==0?U.blitFramebuffer(Lt,Ft,Lt+Tt,Ft+pt,Rt,$t,Rt+Tt,$t+pt,U.COLOR_BUFFER_BIT,U.NEAREST):kr?U.copyTexSubImage3D(At,ft,Rt,$t,Ie+jn,Lt,Ft,Tt,pt):U.copyTexSubImage2D(At,ft,Rt,$t,Lt,Ft,Tt,pt);ut.bindFramebuffer(U.READ_FRAMEBUFFER,null),ut.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else kr?T.isDataTexture||T.isData3DTexture?U.texSubImage3D(At,ft,Rt,$t,Ie,Tt,pt,wt,fe,en,me.data):k.isCompressedArrayTexture?U.compressedTexSubImage3D(At,ft,Rt,$t,Ie,me.width,me.height,wt,fe,me.data):U.texSubImage3D(At,ft,Rt,$t,Ie,Tt,pt,wt,fe,en,me):T.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ft,Rt,$t,Tt,pt,fe,en,me.data):T.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ft,Rt,$t,me.width,me.height,fe,me.data):U.texSubImage2D(U.TEXTURE_2D,ft,Rt,$t,Tt,pt,fe,en,me);ut.pixelStorei(U.UNPACK_ROW_LENGTH,hn),ut.pixelStorei(U.UNPACK_IMAGE_HEIGHT,oe),ut.pixelStorei(U.UNPACK_SKIP_PIXELS,Dr),ut.pixelStorei(U.UNPACK_SKIP_ROWS,nn),ut.pixelStorei(U.UNPACK_SKIP_IMAGES,fo),ft===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&U.generateMipmap(At),ut.unbindTexture()},this.initRenderTarget=function(T){Nt.get(T).__webglFramebuffer===void 0&&Ht.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ht.setTextureCube(T,0):T.isData3DTexture?Ht.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ht.setTexture2DArray(T,0):Ht.setTexture2D(T,0),ut.unbindTexture()},this.resetState=function(){$=0,B=0,Z=null,ut.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Zt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Zt._getUnpackColorSpace()}};var Eu=Math.PI/180,Lp=(n,t)=>n.map((e,i)=>t[0].map((r,s)=>e.reduce((a,o,l)=>a+n[i][l]*t[l][s],0)));var Dp=([n,t,e])=>{let i=Math.cos,r=Math.sin;return n*=Eu,t*=Eu,e*=Eu,Lp(Lp([[1,0,0],[0,i(n),-r(n)],[0,r(n),i(n)]],[[i(t),0,r(t)],[0,1,0],[-r(t),0,i(t)]]),[[i(e),-r(e),0],[r(e),i(e),0],[0,0,1]])};var ov=()=>[1,0,0,0,0,1,0,0,0,0,1,0],et={id:ov,mul:(n,t)=>{let e=new Array(12);for(let i=0;i<3;i++)for(let r=0;r<4;r++)e[i*4+r]=n[i*4]*t[r]+n[i*4+1]*t[4+r]+n[i*4+2]*t[8+r]+(r===3?n[i*4+3]:0);return e},chain:(...n)=>n.reduce(et.mul),move:(n,t,e)=>[1,0,0,n,0,1,0,t,0,0,1,e],scale:(n,t=n,e=n)=>[n,0,0,0,0,t,0,0,0,0,e,0],rot:(n,t,e)=>{let i=Dp([n,t,e]);return[...i[0],0,...i[1],0,...i[2],0]},pt:(n,t)=>[n[0]*t[0]+n[1]*t[1]+n[2]*t[2]+n[3],n[4]*t[0]+n[5]*t[1]+n[6]*t[2]+n[7],n[8]*t[0]+n[9]*t[1]+n[10]*t[2]+n[11]]},Oa=(n={},t=!1)=>{let e=n.rotation||[0,0,0],i=n.translation||[0,0,0],r=n.scale||[1,1,1],s=t?-1:1;return et.chain(et.move(s*i[0]/16,i[1]/16,i[2]/16),et.rot(e[0],s*e[1],s*e[2]),et.scale(...r),et.move(-.5,-.5,-.5),et.scale(1/16))},lv={south:(n,t)=>[[n[0],t[1],t[2]],[n[0],n[1],t[2]],[t[0],n[1],t[2]],[t[0],t[1],t[2]]],north:(n,t)=>[[t[0],t[1],n[2]],[t[0],n[1],n[2]],[n[0],n[1],n[2]],[n[0],t[1],n[2]]],east:(n,t)=>[[t[0],t[1],t[2]],[t[0],n[1],t[2]],[t[0],n[1],n[2]],[t[0],t[1],n[2]]],west:(n,t)=>[[n[0],t[1],n[2]],[n[0],n[1],n[2]],[n[0],n[1],t[2]],[n[0],t[1],t[2]]],up:(n,t)=>[[n[0],t[1],n[2]],[n[0],t[1],t[2]],[t[0],t[1],t[2]],[t[0],t[1],n[2]]],down:(n,t)=>[[n[0],n[1],t[2]],[n[0],n[1],n[2]],[t[0],n[1],n[2]],[t[0],n[1],t[2]]]},cv=(n,t)=>{if(!t)return n;let e="xyz".indexOf(t.axis),i=(e+1)%3,r=(e+2)%3,s=t.angle*Math.PI/180,a=n[i]-t.origin[i],o=n[r]-t.origin[r],l=n.slice();return l[i]=t.origin[i]+a*Math.cos(s)-o*Math.sin(s),l[r]=t.origin[r]+a*Math.sin(s)+o*Math.cos(s),l};function kp(n,t){let e=[],i=r=>t.px?t:t[r.slice(1)];for(let r of n.elements)for(let[s,a]of Object.entries(r.faces)){let[o,l,c,h]=a.uv,u=[[o,l],[o,h],[c,h],[c,l]],d=(a.rotation||0)/90;u=u.map((f,p)=>u[(p+d)%4]),e.push({p:lv[s](r.from,r.to).map(f=>cv(f,r.rotation)),uv:u,tex:i(a.texture),glow:(r.light_emission||0)/15})}return e}var Np=n=>{let t=Math.hypot(...n);return n.map(e=>e/t)},qy=Np([.2,1,-.7]),Yy=Np([-.2,1,.7]);var Wn=Uint8Array,Ns=Uint16Array,hv=Int32Array,Up=new Wn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Op=new Wn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),uv=new Wn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Fp=function(n,t){for(var e=new Ns(31),i=0;i<31;++i)e[i]=t+=1<<n[i-1];for(var r=new hv(e[30]),i=1;i<30;++i)for(var s=e[i];s<e[i+1];++s)r[s]=s-e[i]<<5|i;return{b:e,r}},Bp=Fp(Up,2),zp=Bp.b,dv=Bp.r;zp[28]=258,dv[258]=28;var Gp=Fp(Op,0),fv=Gp.b,Zy=Gp.r,Ru=new Ns(32768);for(le=0;le<32768;++le)Zi=(le&43690)>>1|(le&21845)<<1,Zi=(Zi&52428)>>2|(Zi&13107)<<2,Zi=(Zi&61680)>>4|(Zi&3855)<<4,Ru[le]=((Zi&65280)>>8|(Zi&255)<<8)>>1;var Zi,le,Fa=(function(n,t,e){for(var i=n.length,r=0,s=new Ns(t);r<i;++r)n[r]&&++s[n[r]-1];var a=new Ns(t);for(r=1;r<t;++r)a[r]=a[r-1]+s[r-1]<<1;var o;if(e){o=new Ns(1<<t);var l=15-t;for(r=0;r<i;++r)if(n[r])for(var c=r<<4|n[r],h=t-n[r],u=a[n[r]-1]++<<h,d=u|(1<<h)-1;u<=d;++u)o[Ru[u]>>l]=c}else for(o=new Ns(i),r=0;r<i;++r)n[r]&&(o[r]=Ru[a[n[r]-1]++]>>15-n[r]);return o}),Ba=new Wn(288);for(le=0;le<144;++le)Ba[le]=8;var le;for(le=144;le<256;++le)Ba[le]=9;var le;for(le=256;le<280;++le)Ba[le]=7;var le;for(le=280;le<288;++le)Ba[le]=8;var le,Hp=new Wn(32);for(le=0;le<32;++le)Hp[le]=5;var le;var pv=Fa(Ba,9,1);var mv=Fa(Hp,5,1),Tu=function(n){for(var t=n[0],e=1;e<n.length;++e)n[e]>t&&(t=n[e]);return t},ai=function(n,t,e){var i=t/8|0;return(n[i]|n[i+1]<<8)>>(t&7)&e},Au=function(n,t){var e=t/8|0;return(n[e]|n[e+1]<<8|n[e+2]<<16)>>(t&7)},gv=function(n){return(n+7)/8|0},xv=function(n,t,e){return(t==null||t<0)&&(t=0),(e==null||e>n.length)&&(e=n.length),new Wn(n.subarray(t,e))};var bv=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],oi=function(n,t,e){var i=new Error(t||bv[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,oi),!e)throw i;return i},_v=function(n,t,e,i){var r=n.length,s=i?i.length:0,a=r*8,o=!e,l=t.i,c=o||l!=2,h=t.f||0,u=t.p||0,d=t.b||0,f=t.l,p=t.d,x=t.m,m=t.n;if(!r||h&&!f)return o?new Wn(0):e.subarray(0,t.b||0);o&&(e=new Wn(r*3));var g=function(kt){var ae=e.length;if(kt>ae){var de=new Wn(Math.max(ae*2,kt));de.set(e),e=de}};do{if(!f){h=ai(n,u,1);var _=ai(n,u+1,3);if(u+=3,_)if(_==1)f=pv,p=mv,x=9,m=5;else if(_==2){var w=ai(n,u,31)+257,b=ai(n,u+10,15)+4,y=w+ai(n,u+5,31)+1;u+=14;for(var R=new Wn(y),A=new Wn(19),P=0;P<b;++P)A[uv[P]]=ai(n,u+P*3,7);u+=b*3;for(var D=Tu(A),L=(1<<D)-1,N=Fa(A,D,1),P=0;P<y;){var X=N[ai(n,u,L)];u+=X&15;var v=X>>4;if(v<16)R[P++]=v;else{var $=0,B=0;for(v==16?(B=3+ai(n,u,3),u+=2,$=R[P-1]):v==17?(B=3+ai(n,u,7),u+=3):v==18&&(B=11+ai(n,u,127),u+=7);B--;)R[P++]=$}}var Z=R.subarray(0,w),q=R.subarray(w);x=Tu(Z),m=Tu(q),f=Fa(Z,x,1),p=Fa(q,m,1)}else oi(1);else{var v=gv(u)+4,M=n[v-4]|n[v-3]<<8,S=v+M;if(S>r){l&&oi(0);break}c&&g(d+M),e.set(n.subarray(v,Math.min(S,v+e.length-d)),d),t.b=d+=M,t.p=u=S*8,t.f=h;continue}if(u>a){l&&oi(0);break}}c&&g(d+131072);for(var nt=(1<<x)-1,ct=(1<<m)-1,xt=u;;xt=u){var $=f[Au(n,u)&nt],Dt=$>>4;if(u+=$&15,u>a){l&&oi(0);break}if($||oi(2),Dt<256)e[d++]=Dt;else if(Dt==256){xt=u,f=null;break}else{var K=Dt-254;if(Dt>264){var P=Dt-257,mt=Up[P];K=ai(n,u,(1<<mt)-1)+zp[P],u+=mt}var yt=p[Au(n,u)&ct],It=yt>>4;yt||oi(3),u+=yt&15;var q=fv[It];if(It>3){var mt=Op[It];q+=Au(n,u)&(1<<mt)-1,u+=mt}if(u>a){l&&oi(0);break}c&&g(d+131072);var bt=d+K;if(d<q){var zt=s-q,Ce=Math.min(q,bt);for(zt+d<0&&oi(3);d<Ce;++d)e[d]=i[zt+d]}for(;d<bt;++d)e[d]=e[d-q]}}t.l=f,t.p=xt,t.b=d,t.f=h,f&&(h=1,t.m=x,t.d=p,t.n=m)}while(!h&&(c||d<e.length));return d!=e.length&&o?xv(e,0,d):e.subarray(0,d)};var vv=new Wn(0);var Mv=function(n,t){return((n[0]&15)!=8||n[0]>>4>7||(n[0]<<8|n[1])%31)&&oi(6,"invalid zlib data"),(n[1]>>5&1)==+!t&&oi(6,"invalid zlib data: "+(n[1]&32?"need":"unexpected")+" dictionary"),(n[1]>>3&4)+2};function Vp(n,t){return _v(n.subarray(Mv(n,t&&t.dictionary),-4),{i:2},t&&t.out,t&&t.dictionary)}var wv=typeof TextDecoder<"u"&&new TextDecoder,Sv=0;try{wv.decode(vv,{stream:!0}),Sv=1}catch{}var Wp=n=>new TextDecoder().decode(n);function yv(n){let t=new DataView(n.buffer,n.byteOffset,n.byteLength),e=t.getUint32(16),i=t.getUint32(20);if(n[24]!==8||n[25]!==6)throw new Error("expected 8-bit RGBA");let r=8,s=0,a=[];for(;r<n.length;){let u=t.getUint32(r);Wp(n.subarray(r+4,r+8))==="IDAT"&&(a.push(n.subarray(r+8,r+8+u)),s+=u),r+=u+12}let o=new Uint8Array(s);s=0;for(let u of a)o.set(u,s),s+=u.length;let l=Vp(o),c=e*4,h=new Uint8Array(c*i);for(let u=0;u<i;u++){let d=l[u*(c+1)];for(let f=0;f<c;f++){let p=f>=4?h[u*c+f-4]:0,x=u?h[(u-1)*c+f]:0,m=f>=4&&u?h[(u-1)*c+f-4]:0,g=p+x-m,_=Math.abs(g-p),v=Math.abs(g-x),M=Math.abs(g-m);h[u*c+f]=l[u*(c+1)+1+f]+[0,p,x,p+x>>1,_<=v&&_<=M?p:v<=M?x:m][d]}}return{w:e,h:i,px:h}}function Ev(n,t){let e=t?.animation,i=e?.width||(e?Math.min(n.w,n.h):n.w),r=e?.height||(e?e.width?n.h:Math.min(n.w,n.h):n.h),s=Math.max(1,Math.floor(n.h/r)),a=e?.frametime||1,o=(e?.frames||Array.from({length:s},(l,c)=>c)).map(l=>typeof l=="number"?{i:l,ticks:a}:{i:l.index,ticks:l.time||a});return{w:i,h:r,n:s,px:n.px,order:o,blend:!!e?.interpolate,total:o.reduce((l,c)=>l+c.ticks,0)}}function Xp(n){let t=r=>n[r]?JSON.parse(Wp(n[r])):null,e=(r,s,a)=>{let[o,l]=r.includes(":")?r.split(":"):["minecraft",r];return`assets/${o}/${s}/${l}.${a}`},i=[];for(let r of Object.keys(n).sort()){let s=r.match(/^assets\/minecraft\/models\/item\/([a-z_]+)\.json$/);if(!s)continue;let a=t(r),o=a.elements?a:t(e(a.parent,"models","json"));if(!o)throw new Error(`${r} names a model that is not there`);let l={};for(let[c,h]of Object.entries(o.textures)){if(h.startsWith("#"))continue;let u=e(h,"textures","png");l["#"+c]=Ev(yv(n[u]),t(u+".mcmeta"))}for(let[c,h]of Object.entries(o.textures))h.startsWith("#")&&(l["#"+c]=l[h]);i.push({base:s[1],id:(a.parent||s[1]).split("/").pop(),model:o,tex:l})}return i}function qp(n,t){if(n.order.length<2)return[n.order[0].i,n.order[0].i,0];let e=Math.floor(t)%n.total,i=0;for(;e>=n.order[i].ticks;)e-=n.order[i++].ticks;let r=n.order[i],s=n.order[(i+1)%n.order.length];return[r.i,s.i,n.blend?e/r.ticks:0]}var Cn=n=>new ge().set(...n,0,0,0,1),xe=1/16,Tv="centroid out vec2 vUv; flat out vec4 vBox; flat out int vT; in vec4 box; in float sheet; out vec3 vN; out vec3 vC; in vec3 tone; uniform bool world; void main() { vUv = uv; vBox = box; vT = int(sheet); vC = tone; mat3 m = mat3(modelMatrix); vN = world ? normalize(m * normal) : normalize(mat3(viewMatrix) * m * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",Av=n=>`if (vT == ${n}) { c = texture(t${n}, vec3(q, f${n}.x)); if (f${n}.z > 0.) c.rgb = mix(c.rgb, texture(t${n}, vec3(q, f${n}.y)).rgb, f${n}.z); }`,Rv=`precision highp float; precision highp sampler2DArray; centroid in vec2 vUv; flat in vec4 vBox; flat in int vT; in vec3 vN; in vec3 vC; out vec4 o; uniform sampler2DArray t0, t1, t2, t3; uniform vec3 f0, f1, f2, f3; uniform bool world, tex;
void main() { vec3 n = normalize(vN); vec4 c = vec4(vC, 1.); if (tex) { vec2 q = clamp(vUv, vBox.xy, vBox.zw); ${[0,1,2,3].map(Av).join(" ")} if (c.a < .1) discard; }
float s = world ? min(1., .4 + .6 * (max(0., dot(vec3(.1617, .8085, -.5659), n)) + max(0., dot(vec3(-.1617, .8085, .5659), n)))) : min(1., .72 + .28 * max(0., n.z) + .1 * max(0., n.y)); o = vec4(c.rgb * s, c.a); }`,Cv=()=>{let n=new ur(new Uint8Array(4),1,1,1);return n.needsUpdate=!0,n},Pv=Cv(),li=(n,t,e,i=1)=>{let r=new ur(n,t,e,i);return r.format=Rn,r.type=mn,r.magFilter=r.minFilter=ve,r.generateMipmaps=!1,r.needsUpdate=!0,r},Ji=(n,t)=>new an({glslVersion:$i,vertexShader:Tv,fragmentShader:Rv,transparent:!0,side:Gn,uniforms:{...Object.fromEntries([0,1,2,3].flatMap(e=>[["t"+e,{value:n?.[e]||Pv}],["f"+e,{value:new z}]])),world:{value:t},tex:{value:!!n}}});function Ki(n){let t=[],e=[],i=[],r=[],s=[],a=[],o=[],l=new z,c=new z;n.forEach((u,d)=>{l.fromArray(u.p[1]).sub(c.fromArray(u.p[0]));let f=new z().fromArray(u.p[2]).sub(c);l.cross(f).normalize();let p=u.uv||[[0,0]],x=2e-4,m=p.map(v=>v[0]/16),g=p.map(v=>v[1]/16),_=[Math.min(...m)+x,Math.min(...g)+x,Math.max(...m)-x,Math.max(...g)-x];u.p.forEach((v,M)=>{r.push(..._),a.push(u.sheet||0),t.push(...v),e.push(l.x,l.y,l.z),i.push(...u.uv?u.uv[M].map(S=>S/16):[0,0]),s.push(...(u.color||[255,255,255]).map(S=>S/255))}),o.push(d*4,d*4+1,d*4+2,d*4,d*4+2,d*4+3)});let h=new _n;for(let[u,d,f]of[["position",t,3],["normal",e,3],["uv",i,2],["box",r,4],["sheet",a,1],["tone",s,3]])h.setAttribute(u,new We(d,f));return h.setIndex(o),h}var{sin:Li,cos:Yp,sqrt:Cu,PI:Di}=Math,za=180/Di,dc=(n,t,e)=>et.chain(et.rot(0,0,e*za),et.rot(0,t*za,0),et.rot(n*za,0,0)),Iv=et.chain(et.scale(.9375),et.scale(-1,-1,1),et.move(0,-1.501,0)),Lv=n=>{let t=n?3:4;return{head:[[-4,-8,-4,8,8,8],[0,0],[32,0],.5],body:[[-4,0,-2,8,12,4],[16,16],[16,32],.25],armR:[[n?-2:-3,-2,-2,t,12,4],[40,16],[40,32],.25],armL:[[-1,-2,-2,t,12,4],[32,48],[48,48],.25],legR:[[-2,0,-2,4,12,4],[0,16],[0,32],.25],legL:[[-2,0,-2,4,12,4],[16,48],[0,48],.25]}};function Dv([n,t,e,i,r,s],[a,o],l=0){let[c,h,u,d,f,p]=[n-l,t-l,e-l,n+i+l,t+r+l,e+s+l],x=(g,_)=>_?[g[0],g[3],g[2],g[1]]:g,m=(g,_,v,M,S,w)=>({p:x(g,w),uv:x([[_,v],[_,v+S],[_+M,v+S],[_+M,v]].map(b=>b.map(y=>y/4)),w)});return[m([[c,h,p],[c,h,u],[d,h,u],[d,h,p]],a+s,o,i,s),m([[c,f,p],[c,f,u],[d,f,u],[d,f,p]],a+s+i,o,i,s,!0),m([[c,h,p],[c,f,p],[c,f,u],[c,h,u]],a,o+s,s,r),m([[c,h,u],[c,f,u],[d,f,u],[d,h,u]],a+s,o+s,i,r),m([[d,h,u],[d,f,u],[d,f,p],[d,h,p]],a+s+i,o+s,s,r),m([[d,h,p],[d,f,p],[c,f,p],[c,h,p]],a+2*s+i,o+s,i,r)]}function kv(n,t,e,i=0,r=!0,s=null,a=null){let o=n?2.5:2,l=Yp(t*.09)*.05+.05,c=Li(t*.067)*.05,h=e?Li(Cu(e)*2*Di)*.2:0,u={x:r?-Di/10:0,y:h,z:0},d={x:h,y:h,z:0};if(e){let _=1-(1-e)**4;u.x-=Li(_*Di)*1.2+Li(e*Di)*.7*.75,u.y+=h*2,u.z+=Li(e*Di)*-.4}s!=null&&(d.x-=(18+36*s)/za,d.y+=30*s/za),a?[u,d]=a.map(([_,v,M])=>({x:_,y:v,z:M})):(u.z+=l,u.x+=c,d.z-=l,d.x-=c);let f=(_,v,M,S)=>et.chain(Iv,et.move(_*xe,v*xe,M*xe),S),p=dc(u.x,u.y,u.z),x=dc(d.x,d.y,d.z),m=-Yp(h)*5,g=Li(h)*5;return{head:f(0,0,0,dc(0,i,0)),body:f(0,0,0,dc(0,h,0)),armR:f(m,o,g,p),armL:f(-m,o,-g,x),legR:f(-1.9,12,0,et.id()),legL:f(1.9,12,0,et.id()),hand:et.chain(f(m+(n?.5:0),o,g,p),et.rot(-90,0,0),et.rot(0,180,0),et.move(xe,.125,-.625)),off:et.chain(f(-m-(n?.5:0),o,-g,x),et.rot(-90,0,0),et.rot(0,180,0),et.move(-xe,.125,-.625))}}var pc=300;function Pu(n){let t=Li(n*n*Di),e=Li(Cu(n)*Di);return et.chain(et.move(-.4*e,.2*Li(Cu(n)*2*Di),-.2*Li(n*Di)),et.move(.56,-.52,-.72),et.rot(0,45-t*20,0),et.rot(0,0,-20*e),et.rot(-80*e,0,0),et.rot(0,-45,0))}var fc=class{constructor(){this.group=new Be,this.meshes={},this.over=[],this.suit=null,this.slim=!1}wear({px:t,size:e,slim:i}){this.group.clear();for(let o of Object.values(this.meshes).flat())o.geometry.dispose(),o.material.dispose();this.tex?.dispose(),this.meshes={},this.slim=i;let r=e/64,s=new Uint8Array(t),a=Object.entries(Lv(i));this.tex=li(s,e,e);for(let[,[[,,,o,l,c],[h,u]]]of a)for(let d=u*r;d<(u+c+l)*r;d++)for(let f=h*r;f<(h+2*(o+c))*r;f++)s[(d*e+f)*4+3]=255;for(let[o,[l,c,h,u]]of a)this.meshes[o]=[[c,0],[h,u]].map(([d,f],p)=>{let x=new Te(Ki(Dv(l,d,f)),Ji([this.tex],!0));return x.material.transparent=!!p,p&&(x.material.side=Je),x.renderOrder=p+1,x.matrixAutoUpdate=!1,x.frustumCulled=!1,this.group.add(x),x});this.dress(this.suit)}dress(t){for(let[,e]of this.over)this.group.remove(e),e.geometry.dispose(),e.material.dispose();this.worn?.forEach(e=>e.dispose()),this.over=[],this.worn=[],this.suit=t;for(let e of t||[])for(let i of["inner","outer"]){let r=e[i],s=li(r.px,r.w,r.h);this.worn.push(s);for(let[a,o]of Object.entries(e.shapes))if(o[i]){let l=new Te(Ki(o[i]),Ji([s],!0));l.material.transparent=!1,l.material.side=Je,l.renderOrder=1,l.matrixAutoUpdate=!1,l.frustumCulled=!1,this.group.add(l),this.over.push([a,l])}}}hold(t,e,i,r,s,a){let o=kv(this.slim,t,e,i,r,s,a);this.off=o.off,this.top=o.head;for(let[l,c]of Object.entries(this.meshes)){let h=Cn(et.mul(o[l],et.scale(xe)));for(let u of c)u.matrix.copy(h),u.matrixWorldNeedsUpdate=!0;for(let[u,d]of this.over)u===l&&(d.matrix.copy(h),d.matrixWorldNeedsUpdate=!0)}return o.hand}};var Iu=180/Math.PI,Lu=et.chain(et.scale(-1,-1,1),et.move(0,-1.5,0)),Nv=et.chain(et.scale(.8),Lu),Uv=et.chain(et.scale(1.1),Lu),Us=class{constructor(t){this.cat=t==="cat",this.horse=t==="horse",this.group=new Be,this.parts=[],this.on=!1}wear({layers:t,poses:e}){this.group.clear();for(let i of this.parts)i.m.geometry.dispose(),i.m.material.dispose();this.pics?.forEach(i=>i.dispose()),this.parts=[],this.poses=e,this.pics=t.map((i,r)=>{let s=li(new Uint8Array(i.data),i.width,i.height);for(let a of i.boxes){let o=a.faces.map(({p:c,u:h,v:u,r:d})=>{let f=(x,m)=>[0,1,2].map(g=>(c[g]+h[g]*x+u[g]*m)*xe),p=(x,m)=>[(d[0]+d[2]*x)/4,(d[1]+d[3]*m)/(4*i.height/i.width)];return{p:[f(0,0),f(0,1),f(1,1),f(1,0)],uv:[p(0,0),p(0,1),p(1,1),p(1,0)]}}),l=new Te(Ki(o),Ji([s],!0));l.material.side=Je,l.renderOrder=1+r,l.matrixAutoUpdate=!1,l.frustumCulled=!1,this.group.add(l),this.parts.push({m:l,at:a.at})}return s}),this.on=!0}stand(t,e,i){let r=this.poses[e]||this.poses.stand;if(this.cat)return this.prowl(t,r,i);if(this.horse)return this.still(r,i);let s=et.chain(i,Lu),a=Math.sin(t*.55)*16*(.55+.45*Math.sin(t*.037)),o=Math.sin(t*.05)*2.5,l=Math.sin(t*.021)*9;for(let{m:c,at:h}of this.parts){let u=r[h],d=et.chain(s,et.move(u[0]*xe,u[1]*xe,u[2]*xe),h==="tail"?et.rot(0,a,0):h==="head"?et.chain(et.move(xe,0,0),et.rot(0,l,0),et.rot(o,0,0),et.move(-xe,0,0)):et.id(),et.rot(u[3]*Iu,0,0));c.matrix.copy(Cn(d)),c.matrixWorldNeedsUpdate=!0}}still(t,e){let i=et.chain(e,Uv);for(let{m:r,at:s}of this.parts){let a=t[s];r.matrix.copy(Cn(et.chain(i,et.move(a[0]*xe,a[1]*xe,a[2]*xe),et.rot(a[3]*Iu,0,0)))),r.matrixWorldNeedsUpdate=!0}}prowl(t,e,i){let r=et.chain(i,Nv),s=Math.sin(t*.06)*12,a=Math.sin(t*.06-.9)*16,o=Math.sin(t*.019)*11,l=Math.sin(t*.043)*3,c=e.tail,h=([d,f,p],x)=>et.chain(et.move(d*xe,f*xe,p*xe),x,et.move(-d*xe,-f*xe,-p*xe)),u=h(c,et.rot(0,s,0));for(let{m:d,at:f}of this.parts){let p=e[f],x=et.chain(et.move(p[0]*xe,p[1]*xe,p[2]*xe),f==="head"?et.chain(et.rot(0,o,0),et.rot(l,0,0)):et.id(),et.rot(p[3]*Iu,0,0)),m=et.chain(r,f==="tail"?u:f==="tip"?et.chain(u,h(p,et.rot(0,a,0))):et.id(),x);d.matrix.copy(Cn(m)),d.matrixWorldNeedsUpdate=!0}}};var mc=class{constructor(){this.group=new Be,this.on=!1,this.raised=!1,this.up=0}wear({quads:t,S:e,px:i,third:r,first:s}){this.tex?.dispose(),this.tex=li(i,e,e),this.third=r,this.first=s,this.mesh||(this.mesh=new Te(Ki(t),Ji([this.tex],!0)),this.mesh.matrixAutoUpdate=!1,this.mesh.frustumCulled=!1,this.mesh.renderOrder=2,this.group.add(this.mesh)),this.mesh.material.uniforms.t0.value=this.tex,this.on=!0}get guard(){return this.on?this.up*this.up*(3-2*this.up):null}pass(t,e){let i=this.raised?1:0;return!this.on||this.up===i?!1:(this.up=e?i:i?Math.min(1,this.up+t/240):Math.max(0,this.up-t/240),!0)}at(t){this.mesh.matrix.copy(Cn(t)),this.mesh.matrixWorldNeedsUpdate=!0}};var Ov=`centroid out vec2 vUv; flat out vec4 vBox; out float s; in vec4 box; in float own; uniform float glow; void main() { vUv = uv; vBox = box; vec3 n = normalize(mat3(modelMatrix) * normal);
float day = min(1., .4 + .6 * (max(0., dot(vec3(.1617, .8085, -.5659), n)) + max(0., dot(vec3(-.1617, .8085, .5659), n)))); s = max(day, own * glow); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,Fv=`precision highp float; precision highp sampler2DArray; centroid in vec2 vUv; flat in vec4 vBox; in float s; out vec4 o; uniform sampler2DArray pic; uniform vec3 film;
void main() { vec2 u = clamp(vUv, vBox.xy, vBox.zw); vec4 a = texture(pic, vec3(u, film.x)); if (a.a < .1) discard; if (film.z > 0.) a = mix(a, texture(pic, vec3(u, film.y)), film.z); o = vec4(a.rgb * s, 1.); }`,Bv=(n,t,e)=>{if(!n)return[0,0,0];let i=n.frames,r=i?i.length:t,s=e/n.frametime,a=Math.floor(s),o=l=>i?i[l%r]:l%r;return[o(a),o(a+1),n.interpolate?s-a:0]},ji=class{constructor(t=0,e=!1){this.both=e,this.group=new Be,this.group.visible=!1,this.on=!1,this.glow=t,this.parts=[],this.tick=0}wear(t){if(this.on=!0,this.last!==t){this.last=t,this.group.clear();for(let{m:e,t:i}of this.parts)e.geometry.dispose(),e.material.dispose(),i.dispose();this.display=t.display,this.parts=t.groups.filter(e=>e.data.length).map(e=>{let i=e.data.length/64,r=new xa(e.data,16),s=new _n,a=new Uint32Array(i*6),o=e.steps||1,l=li(e.px,e.S,e.S,o),c=0;for(let[u,d]of[["position",3],["normal",3],["uv",2],["box",4],["own",1]])s.setAttribute(u,new ba(r,d,c)),c+=d;for(let u=0;u<i;u++)a.set([0,1,2,0,2,3].map(d=>d+u*4),u*6);s.setIndex(new En(a,1));let h=new Te(s,new an({glslVersion:$i,vertexShader:Ov,fragmentShader:Fv,side:this.both?Je:Gn,uniforms:{pic:{value:l},film:{value:new z},glow:{value:this.glow}}}));return h.matrixAutoUpdate=!1,h.frustumCulled=!1,h.renderOrder=1,this.group.add(h),{m:h,t:l,film:e.film,steps:o}}),this.moving=this.parts.some(e=>e.film),this.film()}}film(){for(let t of this.parts)t.m.material.uniforms.film.value.set(...Bv(t.film,t.steps,this.tick))}pass(t,e){if(!this.on||!this.moving||e)return!1;let i=Math.floor(this.tick*2);return this.tick=(this.tick+t/50)%9600,Math.floor(this.tick*2)===i?!1:(this.film(),!0)}at(t){let e=Cn(t);for(let i of this.parts)i.m.matrix.copy(e),i.m.matrixWorldNeedsUpdate=!0}};var zv={bow:20,crossbow:25},Gv=26,gc=class{constructor(t){this.group=t,this.group.visible=!1,this.steps=[],this.props=[],this.on=!1,this.i=0,this.t=0,this.clock=-1}wear(t){if(this.on=!0,this.how===t)return;let e=this.how?.steps[0]===t.steps[0];this.how=t,e||this.stop(),t.steps.forEach((i,r)=>{let s=this.props[r]||=new ji(1);s.group.parent||this.group.add(s.group),s.wear(i)}),this.show()}get full(){return this.how?.steps.length>1}stop(){this.clock=-1,this.i=0,this.t=0,this.show()}load(){this.full&&this.clock<0&&(this.clock=0)}show(){this.props.forEach((t,e)=>{t.group.visible=e===this.i})}pass(t,e){if(!this.on||this.clock<0)return!1;let i=this.how.steps,r=zv[this.how.kind],{i:s,t:a}=this;if(this.clock+=t/50,this.clock>=r+Gv)return this.stop(),!0;if(this.clock>=r||e)this.t=1,this.i=i.length-1;else{this.t=this.clock/r;let o=1;i.forEach((l,c)=>{c&&l.use!=="aim"&&this.t>=l.at&&(o=c)}),this.i=o}return this.show(),s!==this.i||a!==this.t}get step(){return this.how.steps[this.i]}get display(){return this.step.display}get use(){return this.step.use}arms(){return this.use==="rest"?null:this.how.arms(this.use,this.t)}eyes(){return this.how.eyes(this.use,this.t)}at(t){this.props[this.i].at(t)}};var Hv=900,xc=class{constructor(t){this.group=t,this.group.visible=!1,this.props=[],this.on=!1,this.to=0,this.k=0}wear(t){this.on=!0,this.how!==t&&(this.how=t,t.parts.forEach((e,i)=>{let r=this.props[i]||=new ji(0,!0);r.group.parent||this.group.add(r.group),r.group.visible=!0,r.wear(r.of?.[0]===e?r.last:(r.of=[e],{groups:e}))}),this.props.slice(t.parts.length).forEach(e=>{e.group.visible=!1}))}open(t){this.to=t?1:0}get lies(){return this.on&&this.to===1&&this.how?.lie||null}pass(t,e){if(!this.on||this.k===this.to)return!1;let i=e?1:t/Hv;return this.k=this.to>this.k?Math.min(1,this.k+i):Math.max(0,this.k-i),!0}put(t){let[e,i,r]=this.how.at,s=et.chain(t,et.move(e,0,i),et.rot(0,r,0)),a=this.how.moves(this.k*this.k*(3-2*this.k));return this.props.forEach((o,l)=>{a[l]&&o.at(et.chain(s,a[l]))}),s}};var $p={day:{sky:[168,208,236],grass:[126,178,92],tree:[122,92,66],leaf:[84,140,74]},night:{sky:[27,32,50],grass:[52,78,62],tree:[58,48,48],leaf:[38,62,54]},fog:{sky:[0,0,0],grass:[92,138,84],tree:[92,74,66],leaf:[66,112,74]}},Os=26,Vv=(n,t)=>{let e=Math.imul(n+97,374761393)^Math.imul(t+41,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296},Du=(n,t)=>{let e=Math.hypot(n,t),i=Math.abs(-.848*n+.53*t),r=Math.max(0,Math.min(1,(e-7)/9))*(-.53*n-.848*t>0?Math.max(0,Math.min(1,(i-3)/5)):1);return Math.round(r*(2.1*Math.sin(n*.27+1)+1.9*Math.cos(t*.23-.6)+1.2))},Wv=[[-3,-20],[7,-17],[-19,-5],[16,-9],[-13,13],[10,16],[18,6],[-19,4],[1,20]],Zp=n=>$p[n?"night":"day"].sky;function Jp(){let n=[],t=[],e=[],i=[],r=(h,u,d)=>{let f=n.length/3;h.forEach(p=>{n.push(...p),t.push(u),e.push(d)}),i.push(f,f+1,f+2,f,f+2,f+3)},s=(h,u,d,f,p,x,m,g=1)=>{r([[h,p,d],[h,p,x],[f,p,x],[f,p,d]],g,m),r([[h,p,x],[h,u,x],[f,u,x],[f,p,x]],.82*g,m),r([[f,p,d],[f,u,d],[h,u,d],[h,p,d]],.82*g,m),r([[f,p,x],[f,u,x],[f,u,d],[f,p,d]],.66*g,m),r([[h,p,d],[h,u,d],[h,u,x],[h,p,x]],.66*g,m),r([[h,u,x],[h,u,d],[f,u,d],[f,u,x]],.55*g,m)};for(let h=-Os;h<Os;h++)for(let u=-Os;u<Os;u++){if(Math.hypot(h+.5,u+.5)>Os)continue;let d=Du(h,u),f=.955+.045*Vv(h,u),p=h-.5,x=u-.5;r([[p,d,x],[p,d,x+1],[p+1,d,x+1],[p+1,d,x]],f,0);for(let[m,g,_,v]of[[0,1,.82,M=>[[p,d,x+1],[p,M,x+1],[p+1,M,x+1],[p+1,d,x+1]]],[0,-1,.82,M=>[[p+1,d,x],[p+1,M,x],[p,M,x],[p,d,x]]],[1,0,.66,M=>[[p+1,d,x+1],[p+1,M,x+1],[p+1,M,x],[p+1,d,x]]],[-1,0,.66,M=>[[p,d,x],[p,M,x],[p,M,x+1],[p,d,x+1]]]]){let M=Du(h+m,u+g);M<d&&r(v(M),_*f,0)}}for(let[h,u]of Wv){let d=Du(h,u),f=h-.5,p=u-.5;s(f,d,p,f+1,d+4,p+1,1),s(f-1,d+3,p-2,f+2,d+5,p+3,2),s(f-2,d+3,p-1,f+3,d+5,p+2,2,.985),s(f-1,d+5,p,f+2,d+6,p+1,2),s(f,d+5,p-1,f+1,d+6,p+2,2,.985)}let a=new _n;a.setAttribute("position",new We(n,3)),a.setAttribute("tone",new We(t,1)),a.setAttribute("kind",new We(e,1)),a.setIndex(i);let o=new an({glslVersion:$i,uniforms:{sky:{value:new z},c:{value:[0,1,2].map(()=>new z)},feet:{value:0},fade:{value:new pe},pet:{value:new z},side:{value:new Kt(1,0)},slim:{value:new z(1,1,1)},open:{value:!1}},transparent:!1,vertexShader:"in float tone; in float kind; out vec3 at; out float l; flat out int k; void main() { at = position; l = tone; k = int(kind); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"precision highp float; in vec3 at; in float l; flat in int k; out vec4 o; uniform vec3 sky, c[3]; uniform float feet; uniform vec4 fade; uniform vec3 pet; uniform vec2 side; uniform vec3 slim; uniform bool open; void main() { float d = length(at.xz), s = max(feet * (1. - smoothstep(.18, .62, d)), pet.z * (1. - smoothstep(.2, .66, length(at.xz - pet.xy)))) * step(abs(at.y), .01); vec3 c1 = (k == 0 ? c[0] : k == 1 ? c[1] : c[2]) * l * (1. - .38 * s); vec2 p = at.xz - fade.zw; p = vec2(dot(p, side), dot(p, vec2(-side.y, side.x))); p *= vec2(p.x > 0. ? slim.x : slim.y, p.y > 0. ? slim.z : 1.); float f = smoothstep(fade.x, fade.y, length(p)); if (open && f >= 1.) discard; o = open ? vec4(c1 * (1. - f), 1. - f) : vec4(mix(c1, sky, f), 1.); }"}),l=new Te(a,o);return l.frustumCulled=!1,l.renderOrder=0,{mesh:l,fit:h=>{let{fade:u,side:d,slim:f}=o.uniforms,{y:p,z:x,w:m}=u.value,g=h.matrixWorld.elements,_=h.projectionMatrix.elements,v=Math.hypot(g[0],g[2]),M=g[0]/v,S=g[2]/v,w=new z(x,0,m).applyMatrix4(h.matrixWorldInverse),b=(y,R,A,P)=>{let D=new z(y,0,R).transformDirection(h.matrixWorldInverse).toArray(),L=w.toArray(),N=_[A*5],X=_[8+A]+P,$=-(N*L[A]+X*L[2])/(N*D[A]+X*D[2]);return Math.min(3,Math.max(1,p/Math.max(.01,$*.9)))};d.value.set(M,S),f.value.set(b(M,S,0,1),b(-M,-S,0,-1),b(-S,M,1,-1))},look(h,u,d,f){o.uniforms.open.value=!!d;{let[m,g,_=0,v=0]=d||[9,Os-2];o.uniforms.fade.value.set(m,g,_,v),o.uniforms.pet.value.set(...f?[f[0],f[1],1]:[0,0,0]),o.uniforms.slim.value.set(1,1,1)}let p=$p[d?"fog":h?"night":"day"],x=(m,g)=>m.set(...g.map(_=>_/255));x(o.uniforms.sky.value,p.sky),[p.grass,p.tree,p.leaf].forEach((m,g)=>x(o.uniforms.c.value[g],m)),o.uniforms.feet.value=u?1:0}}}var Kp={light:7896455,dark:2369067},ku={D:7.8,AIM:1.58,UP:5,SIDE:n=>n<480?.18:.1},Xv=40,qv=[.45,1.8],Yv=(n,t)=>[.7,Math.min(2.5,3*n/t),Math.max(0,16/9-n/t)*3.29,-4.7],jp=[-1.02,-.02,-14],$v=[-1.2,.3,12],Zv=[.95,2.1,-.42,.2],Nu=[.68,-.2,24],Qp={far:[1.62,.85,16],near:[-.98,.95,2],back:[2.9,2.2,16]},bc=class{constructor(t){this.r=t,t.autoClear=!1,t.outputColorSpace=zr,t.toneMapping=Hn,Zt.enabled=!1,this.cam=new dn(28,1,.1,1e3),this.flat=new As(-8,8,8,-8,-100,100),this.scene=new ys,this.spot=new Be,this.spot.matrixAutoUpdate=!1,this.scene.add(this.spot),this.player=new fc,this.scene.add(this.player.group),this.pet=new Us,this.scene.add(this.pet.group),this.cat=new Us("cat"),this.scene.add(this.cat.group),this.horse=new Us("horse"),this.scene.add(this.horse.group),this.places=Qp,this.lead=!1,this.crown=new ji(1),this.wand=new ji(1),this.gun=new gc(new Be),this.stand=new xc(new Be),this.scene.add(this.crown.group,this.wand.group,this.gun.group,this.stand.group),this.close=1,this.shield=new mc,this.by=jp,this.scene.add(this.shield.group),this.left=!1,this.armed=!0,this.age=0,this.rest=0,this.lag=[0,0],this.pad=0,this.mode="free",this.night=!1,this.play=!0,this.tick=0,this.home(),this.swung=-1e4,this.dirty=!0}get front(){return this.behind?148:-32}get landed(){return this.open&&!!globalThis.GrugLand?.on}home(){if(this.landed&&this.mode==="body"&&this.look&&!this.fast){this.homing=!0,this.dirty=!0;return}this.homing=!1,this.tilt=0,this.az=this.front,this.el=14,this.turned=[0,0],this.zoom=this.close,this.pan=[0,0],this.dirty=!0}show(t){this.mesh&&(this.spot.remove(this.mesh),this.mesh.geometry.dispose(),this.pics.forEach(a=>a.dispose()),this.mesh.material.dispose());let e=Object.keys(t.tex).filter(a=>a!=="#particle").slice(0,4),i=t.model.elements.flatMap(a=>Object.entries(a.faces).map(([o,l])=>({...kp({elements:[{...a,faces:{[o]:l}}]},{px:1})[0],name:a.name,sheet:Math.max(0,e.indexOf(l.texture))})));this.strips=e.map(a=>t.tex[a]),this.pics=this.strips.map(a=>li(a.px.subarray(0,a.w*a.h*4*a.n),a.w,a.h,a.n));let r=Ki(i);this.mids=i.map(a=>new z(...[0,1,2].map(o=>(a.p[0][o]+a.p[2][o])/2))),this.mesh=new Te(r,Ji(this.pics,!1)),this.mesh.frustumCulled=!1,this.mesh.renderOrder=3,this.spot.add(this.mesh),this.it=t,this.moving=this.strips.some(a=>a.order.length>1);let s=new Ri;i.forEach(a=>{/^effect/.test(a.name||"")||a.p.forEach(o=>s.expandByPoint(new z(...o)))}),this.mid=s.getCenter(new z).toArray(),this.big=Xv/(t.model.display?.thirdperson_righthand?.scale?.[0]||1),this.dirty=!0}sort(t){t.updateMatrixWorld(),this.spot.updateMatrixWorld(!0);let e=new ge().copy(t.matrixWorld).invert().multiply(this.spot.matrixWorld).elements,i=this.mids,r=i.length,s=this.mesh.geometry.index,a=s.array;this.far?.length!==r&&(this.far=new Float64Array(r),this.line=Array.from(i,(l,c)=>c));let o=this.far;for(let l=0;l<r;l++){let c=i[l],h=e[0]*c.x+e[4]*c.y+e[8]*c.z+e[12],u=e[1]*c.x+e[5]*c.y+e[9]*c.z+e[13],d=e[2]*c.x+e[6]*c.y+e[10]*c.z+e[14];o[l]=t.isPerspectiveCamera?Math.hypot(h,u,d):-d}this.line.sort((l,c)=>o[c]-o[l]||l-c);for(let l=0;l<r;l++){let c=this.line[l]*4,h=l*6;a[h]=a[h+3]=c,a[h+1]=c+1,a[h+2]=a[h+4]=c+2,a[h+5]=c+3}s.needsUpdate=!0}draw(t){this.sort(t),this.r.render(this.scene,t)}resize(t,e,i){this.w=t,this.h=e,this.r.setPixelRatio(i),this.r.setSize(t,e,!1),this.dirty=!0}size(){let t=Math.tan(14*Math.PI/180);return this.big*1.18/(2*t*Math.min(1,this.w/(this.h-this.pad)*1.02))}drag(t,e){if(this.homing=!1,this.mode!=="slot"){if(this.mode==="hand"){let[i,r]=this.turned;this.turned=[i-t*.2,Math.max(-50,Math.min(50,r-e*.2))]}else this.az+=t*.45,this.mode==="free"?this.el=Math.max(-89,Math.min(89,this.el+e*.45)):this.landed&&(this.tilt=Math.max(-8,Math.min(48,this.tilt+e*.3)));this.dirty=!0}}slide(t,e){this.mode==="free"&&(this.pan[0]+=t/this.h,this.pan[1]+=e/this.h,this.dirty=!0)}near(t){this.homing=!1;let[e,i]=this.mode==="body"?[this.landed?.66:.5,3]:[.5,9];this.zoom=Math.max(e,Math.min(i,this.zoom*t)),this.dirty=!0}wear(t){this.player.wear(t),this.dirty=!0}swing(t){t-this.swung<pc||(this.swung=t,this.dirty=!0)}busy(t){return t-this.swung<pc+60}pass(t,e){if([this.shield,this.crown,this.wand,this.gun,this.stand].filter(r=>r.pass(t,e)).length&&(this.dirty=!0),this.homing){let r=e?0:.5**(t/85),s=this.front,a=s+360*Math.round((this.az-s)/360),o=(l,c)=>c+(l-c)*r;this.az=o(this.az,a),this.tilt=o(this.tilt,0),this.zoom=o(this.zoom,this.close),this.pan=this.pan.map(l=>o(l,0)),Math.abs(this.az-a)+Math.abs(this.tilt)+Math.abs(this.zoom-this.close)*50<.1&&(this.homing=!1,this.az=s,this.tilt=0,this.zoom=this.close,this.pan=[0,0]),this.dirty=!0}let i=this.shield.on?$v:jp;if(this.by!==i){let r=e?0:.5**(t/90),s=i.map((a,o)=>a+(this.by[o]-a)*r);this.by=Math.abs(s[2]-i[2])<.1?i:s,this.dirty=!0}if(this.play&&this.moving){let r=Math.floor(this.tick);this.tick+=t/50,Math.floor(this.tick)!==r&&(this.dirty=!0)}this.play&&!e&&this.mode==="body"&&(this.age+=t/50,this.rest+=t,this.rest>30&&(this.rest=0,this.dirty=!0)),this.mode==="hand"&&this.lag.forEach((r,s)=>{let a=this.turned[s];r!==a&&(this.lag[s]=Math.abs(a-r)<.05?a:a+(r-a)*.5**(t/50),this.dirty=!0)})}light(t){this.mesh.material.uniforms.world.value=t}frames(){let t=this.mesh.material.uniforms;this.strips.forEach((e,i)=>t["f"+i].value.set(...qp(e,Math.floor(this.tick))))}outside(){let t=Jp();return this.scape=new ys,this.scape.add(t.mesh),t}render(t){let{r:e,w:i,h:r,cam:s,spot:a}=this;if(!this.mesh)return;this.frames();let o=this.it.model.display,l=this.mode==="body"||this.mode==="hand";e.setScissorTest(!1),e.setViewport(0,0,i,r);let c=this.landed;if(l&&!c){this.land||=this.outside(),this.land.look(this.night,this.mode==="body",this.open&&(this.mode==="body"?this.pet.on||this.cat.on||this.horse.on?Zv:qv:Yv(i,Math.max(80,r-this.pad)).map((y,R)=>R===2&&this.left?-y:y)),this.mode==="body"&&this.pet.on?this.by:null);let b=Zp(this.night);e.setClearColor(b[0]<<16|b[1]<<8|b[2],1)}else e.setClearColor(this.night?Kp.dark:Kp.light,1);this.open&&e.setClearColor(0,0),e.clear(),this.player.group.visible=this.mode==="body",this.pet.group.visible=this.pet.on&&this.mode==="body",this.cat.group.visible=this.cat.on&&this.mode==="body",this.horse.group.visible=this.horse.on&&this.mode==="body";let h=this.crown,u=this.gun,d=u.on?u:this.wand;h.group.visible=h.on&&this.mode==="body"&&!this.stand.lies,this.wand.group.visible=this.wand.on&&!u.on&&l&&!(this.mode==="body"&&this.stand.lies);let f=this.stand,p=this.mode==="body"&&f.lies;f.group.visible=f.on&&this.mode==="body",u.group.visible=u.on&&l&&!p,a.visible=!p&&!d.on&&this.armed||!d.on&&this.mode!=="body"&&!this.left;let x=this.shield;x.group.visible=x.on&&l&&!p,s.clearViewOffset(),s.aspect=i/r;let m=b=>{a.matrix.copy(Cn(b)),a.matrixWorldNeedsUpdate=!0},g=b=>Oa(o?.[b]),_=Math.max(0,(t-this.swung)/pc),v=_>=1?0:_,M=Math.max(80,r-this.pad),S=(b,y)=>{let R=-this.az*Math.PI/180,A=this.el*Math.PI/180,P=y/this.zoom;s.fov=28,s.aspect=i/M,s.setViewOffset(i,M,0,0,i,r),s.near=Math.max(.02,P*.02),s.far=P*10+200;let D=new z(Math.sin(R)*Math.cos(A),Math.sin(A),Math.cos(R)*Math.cos(A)).multiplyScalar(P);s.position.set(...b).add(D),s.up.set(0,1,0),s.lookAt(...b),s.updateMatrixWorld();let L=2*P*Math.tan(14*Math.PI/180),N=s.matrixWorld.elements;s.position.addScaledVector(new z(N[0],N[1],N[2]),-this.pan[0]*L).addScaledVector(new z(N[4],N[5],N[6]),this.pan[1]*L),s.updateProjectionMatrix()},w=b=>{c&&(this.look={view:s.matrixWorldInverse.elements.slice(),proj:s.projectionMatrix.elements.slice(),turn:b*Math.PI/180,mode:this.mode})};if(this.mode==="free"){if(this.light(!1),m(et.id()),S(this.mid,this.size()),this.draw(s),c){let b=[this.az,this.el,this.zoom,this.pan];[this.az,this.el,this.zoom,this.pan]=[148,Math.max(1,Math.min(60,b[1]-6)),1,[0,0]],S([0,ku.AIM,0],ku.D/Math.min(1,i/M/1.1)),[this.az,this.el,this.zoom,this.pan]=b,w(this.az+32)}}else if(this.mode==="body"){this.light(!0);let b=this.az+32,{D:y,AIM:R,UP:A,SIDE:P}=ku,D=y/Math.min(1,i/M/1.1),L=[this.az,this.el];if(this.pet.on&&this.pet.stand(this.age,this.pose||"stand",et.chain(et.move(this.by[0],0,this.by[1]),et.rot(0,this.by[2]+b,0))),this.cat.on&&this.cat.stand(this.age,this.sits||"stand",et.chain(et.rot(0,b,0),et.move(Nu[0],0,Nu[1]),et.rot(0,Nu[2],0))),this.horse.on){let[$,B,Z]=Qp[this.lead?"near":u.on?"back":"far"];this.horse.stand(this.age,"stand",et.chain(et.rot(0,b,0),et.move($,0,B),et.rot(0,Z,0)))}let N=et.rot(0,b,0);if(f.on){let $=f.put(N);p&&(N=et.chain($,p))}let X=this.player.hold(this.age,v,0,!p&&(this.armed||d.on),p?null:x.guard,u.on&&!p?u.arms():null);m(et.chain(et.rot(0,b,0),X,g("thirdperson_righthand"))),d.on&&d.at(et.chain(et.rot(0,b,0),X,Oa(d.display.thirdperson_righthand))),h.on&&h.at(et.chain(N,this.player.top,et.move(0,-.25,0),et.rot(0,180,0),et.scale(.625,-.625,-.625),Oa(h.display.head))),x.on&&x.at(et.chain(et.rot(0,b,0),this.player.off,x.third(x.guard))),this.player.group.matrixAutoUpdate=!1,this.player.group.matrix.copy(Cn(N)),this.player.group.matrixWorldNeedsUpdate=!0,[this.az,this.el]=[148,A+(c?this.tilt:0)],S([0,R,0],D),[this.az,this.el]=L,s.setViewOffset(i,M,-P(i)*M/2,0,i,r),s.updateMatrixWorld(),c?w(b):(this.open&&this.land.fit(s),e.render(this.scape,s)),this.draw(s)}else if(this.mode==="hand"){this.light(!0);let[b,y]=this.turned,[R,A]=this.lag;m(et.chain(et.rot((y-A)*.1,0,0),et.rot(0,(b-R)*.1,0),Pu(v),g("firstperson_righthand"))),d.on&&d.at(et.chain(et.rot((y-A)*.1,0,0),et.rot(0,(b-R)*.1,0),u.on?u.eyes():Pu(v),Oa(d.display.firstperson_righthand))),x.on&&x.at(et.chain(et.rot((y-A)*.1,0,0),et.rot(0,(b-R)*.1,0),x.first(x.guard))),s.fov=70,s.near=.02,s.far=80;let P=Math.max(i,M*16/9);s.setViewOffset(P,M,this.left?0:P-i,0,i,r),s.aspect=P/M,s.updateProjectionMatrix(),s.position.set(0,1.62,0),s.rotation.set(-y*Math.PI/180,-b*Math.PI/180,0,"YXZ"),s.updateMatrixWorld(),c?w(0):(e.render(this.scape,s),e.clearDepth()),s.position.set(0,0,0),s.rotation.set(0,0,0,"XYZ"),s.updateMatrixWorld(),this.draw(s)}else{this.light(!1),m(et.chain(et.scale(16),g("gui")));let b=8*1.12,y=this.flat;y.left=y.bottom=-b,y.right=y.top=b,y.updateProjectionMatrix();let R=Math.round(Math.min(i*.62,M*.58)),A=54,P=Math.round((i-R)/2),D=Math.round(r-M*.5-R*.4);e.setScissorTest(!0);let L=(N,X,$)=>{let B=Math.max(2,Math.round($/18));for(let[Z,q]of[[0,12106948],[B,3816772]])e.setScissor(N+Z,X+Z,$-Z*2,$-Z*2),e.setClearColor(q,1),e.clear();e.setViewport(N,X,$,$),this.draw(y)};L(P,D,R),L(Math.round((i-A)/2),Math.max(this.pad+4,D-A-18),A),e.setScissorTest(!1)}this.dirty=!1}};var Jv="grug.myskin.v1",Kv=/^data:image\/png;base64,([A-Za-z0-9+/]{40,4000000}={0,2})$/,jv=()=>{try{return localStorage.getItem(Jv)}catch{return null}};function Qv(n){let t=typeof n=="string"&&Kv.exec(n);if(!t)return 0;try{let e=atob(t[1].slice(0,32)),i=r=>(e.charCodeAt(r)<<24|e.charCodeAt(r+1)<<16|e.charCodeAt(r+2)<<8|e.charCodeAt(r+3))>>>0;return e.startsWith(`\x89PNG\r

`)&&atob(n.slice(-24)).includes("IEND")&&i(16)===i(20)&&[64,128,256,512,1024].includes(i(16))?i(16):0}catch{return 0}}async function tm(n,t,e){let i=new Image;i.src=n,await i.decode();let r=i.naturalWidth,s=document.createElement("canvas");s.width=s.height=r;let a=s.getContext("2d",{willReadFrequently:!0});a.drawImage(i,0,0);let o=a.getImageData(0,0,r,r).data,l=0;for(let c=3;c<o.length;c+=4)o[c]&&l++;if(l<o.length/40)throw new Error("an empty skin");return{px:o,size:r,slim:t,mine:e}}var em;async function nm(n){let t=jv();if(t===em)return null;em=t;let e=null;try{e=JSON.parse(t)}catch{}if(e&&e.v===1&&Qv(e.png))try{return await tm(e.png,e.slim===!0,!0)}catch{}return tm(n,!1,!1)}var Ke=null,_r=n=>{let t=Ke;t&&(Ke=null,t.box.remove(),t.btn.setAttribute("aria-expanded","false"),n&&t.btn.focus({preventScroll:!0}))};addEventListener("pointerdown",n=>{Ke&&!Ke.box.contains(n.target)&&!Ke.btn.contains(n.target)&&_r()},!0);addEventListener("resize",()=>_r());addEventListener("scroll",n=>{Ke&&!Ke.box.contains(n.target)&&requestAnimationFrame(tM)},!0);function tM(){if(!Ke)return;Ke.btn.isConnected||(Ke.btn=document.querySelector(`[data-f="${CSS.escape(Ke.btn.dataset.f)}"]`)||Ke.btn);let n=Ke.btn.getBoundingClientRect();Math.abs(n.left-Ke.x)+Math.abs(n.top-Ke.y)>6&&_r()}function Uu(n,t,e){if(Ke?.btn===n)return _r(!0);_r(),t.setAttribute("popover","manual"),n.closest(".tm").append(t);try{t.showPopover()}catch{}let i=n.getBoundingClientRect(),r=Math.min(innerWidth-16,Math.max(i.width,t.offsetWidth));t.style.width=r+"px";let s=t.offsetHeight,a=innerHeight-i.bottom<s+16&&i.top>innerHeight-i.bottom;t.style.left=Math.max(8,Math.min(innerWidth-r-8,i.right-r))+"px",t.style.top=Math.max(8,a?i.top-s-8:Math.min(innerHeight-s-8,i.bottom+8))+"px",Ke={btn:n,box:t,x:i.left,y:i.top},n.setAttribute("aria-expanded","true"),e.focus({preventScroll:!0}),t.addEventListener("keydown",o=>{o.key==="Escape"&&(o.stopPropagation(),o.preventDefault(),_r(!0))})}function Ou(n,t,e,i,r,{cols:s=1,key:a=t}={}){let o=(h,u)=>[...h.pic?[n("i",{class:"tm-m-pic"},h.pic())]:[],n("span",{},h.label,...u&&h.note?[n("small",{},h.note)]:[])],l=n("button",{type:"button",class:"tm-menu","aria-haspopup":"listbox","aria-expanded":"false","aria-label":`${t}: ${e[i]?.label||""}`,"data-f":a,onclick:()=>c(),onkeydown:h=>{(h.key==="ArrowDown"||h.key==="ArrowUp")&&(h.preventDefault(),c())}},...o(e[i]||e[0]),n("b",{class:"tm-m-arrow"}));function c(){let h=e.map((x,m)=>n("button",{type:"button",role:"option",class:"tm-m-one",tabindex:"-1","aria-selected":String(m===i),onclick:()=>{_r(!0),r(m)}},...o(x,!0))),u=n("div",{class:"tm-m-box"+(e[0].pic?" has-pics":""),role:"listbox","aria-label":t,style:`--cols:${s}`},...h);Uu(l,u,h[i]||h[0]);let d="",f=0,p=x=>h[Math.max(0,Math.min(h.length-1,x))].focus();u.addEventListener("keydown",x=>{let m=h.indexOf(document.activeElement),g={ArrowDown:s,ArrowUp:-s,ArrowRight:1,ArrowLeft:-1}[x.key];if(g)p(m+g);else if(x.key==="Home")p(0);else if(x.key==="End")p(h.length);else{if(x.key==="Tab")return _r(!0);if(x.key.length===1&&x.key!==" "){d=x.timeStamp-f<700?d+x.key:x.key,f=x.timeStamp;let _=e.findIndex(v=>v.label.toLowerCase().startsWith(d.toLowerCase()));_>=0&&p(_)}else return}x.preventDefault()})}return l}var eM=n=>{let[t,e,i]=[1,3,5].map(a=>parseInt(n.slice(a,a+2),16)/255),r=Math.max(t,e,i),s=r-Math.min(t,e,i);return[s?(r===t?((e-i)/s+6)%6:r===e?(i-t)/s+2:(t-e)/s+4)*60:0,r?s/r:0,r]},_c=(n,t,e)=>"#"+[5,3,1].map(i=>{let r=(i+n/60)%6;return Math.round(255*(e-e*t*Math.max(0,Math.min(r,4-r,1)))).toString(16).padStart(2,"0")}).join(""),vc=n=>Math.max(0,Math.min(1,n));function im(n,t,e,i,r,s){let a=n("button",{type:"button",class:i.class,title:"Any color","aria-label":`${t}: any color`,"aria-haspopup":"dialog","aria-expanded":"false",style:i.style,"data-f":s,onclick:()=>o()},...i.inside);function o(){let[l,c,h]=eM(e||"#3cf0ff"),u=e,d=n("i",{}),f=n("div",{class:"tm-c-field",tabindex:"0",role:"slider","aria-label":`${t}: strength and brightness`},d),p=n("input",{type:"range",class:"g-range tm-c-hue",min:0,max:359,step:1,value:Math.round(l),"aria-label":`${t}: hue`}),x=n("div",{class:"tm-c-box",role:"dialog","aria-label":t},f,p),m=()=>{let v=_c(l,c,h);f.style.backgroundColor=_c(l,1,1),d.style.cssText=`left:${c*100}%;top:${(1-h)*100}%;background:${v}`,f.setAttribute("aria-valuetext",v),f.setAttribute("aria-valuenow",Math.round(h*100)),p.style.setProperty("--thumb",_c(l,1,1))},g=()=>{let v=_c(l,c,h);v!==u&&r(u=v,!0)},_=v=>{let M=f.getBoundingClientRect();c=vc((v.clientX-M.left)/M.width),h=1-vc((v.clientY-M.top)/M.height),m()};f.addEventListener("pointerdown",v=>{f.setPointerCapture(v.pointerId),_(v)}),f.addEventListener("pointermove",v=>{f.hasPointerCapture(v.pointerId)&&_(v)}),f.addEventListener("pointerup",g),f.addEventListener("keydown",v=>{let M={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[v.key];M&&(v.preventDefault(),c=vc(c+M[0]*.05),h=vc(h+M[1]*.05),m())}),f.addEventListener("keyup",g),p.addEventListener("input",()=>{l=+p.value,m()}),p.addEventListener("change",g),m(),Uu(a,x,f)}return a}function rm({el:n,round:t,root:e,tab:i,on:r,calm:s}){let a=h=>e.querySelector(h),o={};function l(h,u){let d=h.clientHeight-parseFloat(getComputedStyle(h).paddingTop)-2,f=h.clientWidth;if(d<60)return;let p=[],x=null,m=0,g=(P,D)=>{(!x||m+D>d)&&(p.push(x=n("div",{class:"tm-page"})),m=0),x.append(P),m+=D},_=h.querySelector(".tm-designs"),v=0,M=0,S=1;if(_){let P=[..._.children],D=P[0].offsetTop,L=P.findIndex(N=>N.offsetTop>D);M=(L>0?P[L].offsetTop:D+P[0].offsetHeight+8)-D,S=Math.max(1,Math.round((d+8)/M)),M=Math.min(M*1.2,(d+8)/S),v=S*(L>0?L:P.length)}u=u.flatMap(P=>{let D=P.querySelector(".tm-seg"),L=P.querySelector(".tm-name");if(!D||P.offsetHeight<=d||L.querySelector("button"))return[P];let N=[...D.children],X=N.map(q=>q.offsetTop),$=[...new Set(X)],B=$[1]-$[0],Z=Math.max(1,Math.floor((d-P.offsetHeight+D.offsetHeight+5)/B));return!(B>0)||$.length<=Z?[P]:Array.from({length:Math.ceil($.length/Z)},(q,nt)=>{let ct=P.cloneNode(),xt=D.cloneNode();return xt.append(...N.filter((Dt,K)=>Math.floor($.indexOf(X[K])/Z)===nt)),ct.append(L.cloneNode(!0),xt),ct})}),h.append(...u);let w=new Map(u.map(P=>[P,P.offsetHeight]));for(let P of u)if(P===_){let D=[..._.children];for(let L=0;L<D.length;L+=v){let N=n("div",{class:_.className,style:`grid-auto-rows:${M-8}px`},...D.slice(L,L+v));x=null,g(N,Math.ceil(Math.min(v,D.length-L)/(v/S))*M)}}else g(P,w.get(P));h.replaceChildren(...p);let b=p.length,y=p.findIndex(P=>P.querySelector(".tm-design[aria-pressed=true]")),R=Math.min(b-1,o[i()]??=Math.max(0,y));h.scrollTo({left:R*f,behavior:"instant"});let A=P=>h.scrollTo({left:Math.max(0,Math.min(b-1,P))*f,behavior:s?"instant":"smooth"});b>1&&a(".tm-dots").replaceChildren(t("arrow_left","Previous page",()=>A(o[i()]-1)),b>9?n("b",{class:"tm-count g-num"},`${R+1} / ${b}`):n("span",{},...p.map((P,D)=>n("button",{type:"button",onclick:()=>A(D),"aria-label":`Page ${D+1} of ${b}`,"aria-current":String(D===R),tabindex:"-1"}))),t("arrow_right","Next page",()=>A(o[i()]+1)))}function c(){let h=a(".tm-body"),u=Math.round(h.scrollLeft/Math.max(1,h.clientWidth));if(!r()||u===o[i()])return;o[i()]=u;let d=a(".tm-count");d&&(d.textContent=d.textContent.replace(/^\d+/,u+1)),[...a(".tm-dots").querySelectorAll("span button")].forEach((f,p)=>f.setAttribute("aria-current",String(p===u)))}return{pages:o,deal:l,turned:c}}var Fu=n=>(n/=255)<=.04045?n/12.92:((n+.055)/1.055)**2.4,Bu=n=>Math.round(255*Math.min(1,Math.max(0,n<=.0031308?n*12.92:1.055*n**.4166666666666667-.055))),zu=([n,t,e])=>{n=Fu(n),t=Fu(t),e=Fu(e);let i=Math.cbrt(.4122214708*n+.5363325363*t+.0514459929*e),r=Math.cbrt(.2119034982*n+.6806995451*t+.1073969566*e),s=Math.cbrt(.0883024619*n+.2817188376*t+.6299787005*e);return[.2104542553*i+.793617785*r-.0040720468*s,1.9779984951*i-2.428592205*r+.4505937099*s,.0259040371*i+.7827717662*r-.808675766*s]},Gu=([n,t,e])=>{let i=(n+.3963377774*t+.2158037573*e)**3,r=(n-.1055613458*t-.0638541728*e)**3,s=(n-.0894841775*t-1.291485548*e)**3;return[Bu(4.0767416621*i-3.3077115913*r+.2309699292*s),Bu(-1.2684380046*i+2.6097574011*r-.3413193965*s),Bu(-.0041960863*i-.7034186147*r+1.707614701*s)]};var St=(n,t,e=0)=>{let i=Math.imul(n+101,2654435761)^Math.imul(t+211,2246822519)^Math.imul(e+7,3266489917);return i=Math.imul(i^i>>>15,739982445),i^=i>>>13,i=Math.imul(i,695872825),((i^i>>>16)>>>0)/4294967296},nM=(n,t,e,i)=>{let r=Math.hypot(n,t),s=Math.atan2(t,n),a=e-s;for(;a>Math.PI;)a-=2*Math.PI;for(;a<-Math.PI;)a+=2*Math.PI;let o=s+Math.max(-i,Math.min(i,a));return[Math.cos(o)*r,Math.sin(o)*r]};function Va(n,{L:t,pop:e=1.25,span:i=1,min:r=0}={}){let[s,a,o]=zu(n);s=t??Math.min(.74,Math.max(.42,s+.04));let l=Math.hypot(a,o),c=l>.012?Math.max(e,r/l):1,h=[-.38,-.33,-.27,-.19,-.115,-.045,.04,.135,.25].map((u,d)=>{let f=d-2,p=f<3?(3-f)/3:0,x=f>3?(f-3)/3:0,[m,g]=nM(a*c,o*c,p?-1.25:1.75,p?.42*Math.min(1.35,p):.3*x),_=1+p*.1-x*.35;return Gu([Math.min(.97,Math.max(d<2?.1:.13,s+u*i)),m*_+p*.012,g*_-p*.03+x*.012])});return{C:h,mid:h[6]}}var ue=(n,t)=>n.C[Math.max(0,Math.min(8,Math.round(t)+2))],W=(n,t,e)=>[n,Math.max(0,Math.min(6,t)),e],Zr=n=>n==="up"?1:n==="down"?-2:n==="east"||n==="west"?-.4:0,iM=!0;var Mc=(n,t,e,i)=>iM?(n.includes("u")&&t<i?-1.4:0)+(n.includes("d")&&t>=e-i?-1.1:0):0,Xe=(n,t)=>n===0?1:t>1&&n===1?.45:0,Xn=(n,{seed:t=1,joint:e="ud"}={})=>(i,r,s,a,o,l)=>{if(i==="up"||i==="down"){let g=Math.max(Math.abs(r+.5-a/2),Math.abs(s+.5-o/2));return W(n,3.4+Zr(i)-(Math.floor(g)%2?1.3:0))}let c=i==="east"?17:i==="west"?31:i==="north"?47:0,h=(r+.5)/a,u=(5+Math.floor(St(r+c,3,t)*6))*l,d=Math.floor((s+St(r+c,9,t)*9*l)/u),f=St(r+c,d,t+1),p=(l===1?r===0?4.5:r===a-1?1.9:3.5:4.7-2.6*h**1.25)+Zr(i)+Mc(e,s,o,l);l===1?p+=f>.72?.9:f<.3?-1.1:0:(p+=f>.76?.8:f<.26?-1.2:f<.42?-.45:0,r===0&&(p+=.8));let x=(Math.floor(St(1+c,1,t)*(o/l-6))+3)*l,m=l===1?a>>1:1+Math.floor(St(c,2,t)*(a-4));if(l===1)a>2&&r===m&&(s===x||s===x+1)&&(p=.8+(s===x?0:1));else{let g=r-m,_=s-x;g>=0&&g<3&&_>=0&&_<4?p=g===1&&(_===1||_===2)?.4:g===0||_===0?1.8:3:g>=-1&&g<4&&(_===-1||_===4)&&(p+=.8)}return W(n,p)};var O=(n,{glint:t=!0,soft:e=0,seed:i=3}={})=>(r,s,a,o,l,c)=>{if(r==="up")return W(n,c===1?5-(s===o-1||a===0?1:0)+(s===1&&a===l-1?1:0):4.6+Xe(l-1-a,c)*1.2-Xe(o-1-s,c)-Xe(a,c)*.8+(St(s>>1,a,i)>.85?.7:0));if(r==="down")return W(n,1+Xe(s,c)*.6);let h=3.6+Zr(r);if(c===1)return a===0?h+=1.7:a===l-1&&l>1&&(h-=1.9),s===0?h+=.8:s===o-1&&(h-=1.1),o>3&&l>3&&(h+=s>0&&s<o-1&&a>0&&a<l-1?s+a<(o+l)/2-1?.7:-.5:0),t&&s===Math.min(1,o-1)&&a===Math.min(1,l-1)&&o>2&&(h=6),W(n,h-e);if(h+=Xe(a,c)*1.9-(l>2?Xe(l-1-a,c)*2:0)+Xe(s,c)*.9-Xe(o-1-s,c)*1.1+(s+a<(o+l)*.42?.4:-.35),o>=10&&l>=10){let u=Math.min(s,a,o-1-s,l-1-a);u===3&&(h=s===3||a===3?1.6:2.2),u===4&&(h=a===l-5||s===o-5?5.2:3.4),u<2&&Math.min(s,o-1-s)<3&&Math.min(a,l-1-a)<3&&(h+=.3)}else l>3&&St(s>>1,a,i)>.9&&(h+=.7);return t&&o>5&&(a===1&&(s===2||s===3)&&(h=6),a===2&&s===2&&(h=5.6)),W(n,h-e)},Wt=(n,{seed:t=4,joint:e="",band:i=9,groove:r=!1,dark:s=0}={})=>(a,o,l,c,h,u)=>{if(a==="up")return W(n,5);if(a==="down")return W(n,1);let d=i*u,f=((l*.5+o)%d+d)%d/u,p=3+(f<1.5?1.7:f<3?.8:f>i-2?-.9:0)+Zr(a)-s+Mc(e,l,h,u);return u===1?St(o,l,t)>.93&&(p+=1):(St(o>>2,l,t)>.93&&(p+=.8),St(o,l>>2,t+9)>.965&&(p-=.9)),r&&(o<u?p=u===1?1.2:o?2:.6:o>=c-u&&(p=u===1?4.4:o===c-1?5.2:3.6)),W(n,p)},ci=(n,{seed:t=5,joint:e="",fall:i}={})=>(r,s,a,o,l,c)=>{if(r==="up")return W(n,4.6+(St(s>>c-1,a,t)>.7?.9:0));if(r==="down")return W(n,.8);let h=i?i((a+.5)/c)+Zr(r):2.9+Zr(r)+Xe(a,c)*1.7-Xe(l-1-a,c)*1.4;if(h+=Mc(e,a,l,c),c===1){let f=St(s>>1,a>>1,t);return W(n,h+(f>.68?.7:f<.3?-.7:0))}let u=s+((a/3|0)%2?2:0);if(St(u/4|0,a/3|0,t)>.45){let f=u%4,p=a%3;h+=f===0&&p===0?-.9:f===2&&p===2||f===1&&p===2?.8:f===1&&p===0?-.5:0}return W(n,h)},Pn=(n,{light:t=.9}={})=>(e,i,r,s,a,o)=>{let l=e==="up"?.6:e==="down"?-1.2:e==="east"||e==="west"?-.4:0;if(o===1||s<5){let p=i+r,x=(s+a)/2-1,m=p<x?4.3:p>x+.6?1.8:3.2;return i===0&&r===0&&(m=5.6),i===s-1&&r===a-1&&(m=4.6),s>2&&i===Math.floor(s/3)&&r===Math.floor(a/3)&&(m=6),W(n,m+l,t)}let c=Math.min(i,r,s-1-i,a-1-r),h=r===Math.min(i,r,s-1-i,a-1-r),u=i===Math.min(i,r,s-1-i,a-1-r),d=s>>2,f=c<d?h&&u?5.6:h?4.8:u?4.2:r>a/2&&i>s/2&&a-1-r===s-1-i?2.6:r===a-1-c?1.2:1.9:i+r<(s+a)/2-1?3.9:2.9;return c===d&&i===d&&r===d&&(f=6),c===d&&i===d+1&&r===d&&(f=5.5),i===s-1-d&&r===a-1-d&&(f=4.8),W(n,f+l,t)},vr=(n,{seed:t=6,joint:e="",chips:i=.05,bare:r}={})=>(s,a,o,l,c,h)=>{let u=3.4+Zr(s)+Mc(e,o,c,h)+Xe(a,h)*1.1-Xe(l-1-a,h)*1.2+Xe(o,h)*.9,d=a/h,f=o/h;l>3*h&&a===(h===1?1:2)&&o>1&&f<c/h*.6&&(u=5.3),h>1&&l>6&&a===3&&o>3&&f<c/h*.4&&(u+=.8);let p=a===0||o===0||a===l-1;return r&&p&&St(a>>h-1,o>>h-1,t)<i*3?W(r,4.5):r&&h>1&&(a===1||o===1)&&St(a-1>>1,o-1>>1,t)<i*1.6?W(r,2):W(n,u+(St(a,o,t+1)>(h===1?.9:.98)?-.8:0))},Hu=n=>{let t=n.length,e=n[0].length,i=(s,a)=>s<0||a<0||s>=e||a>=t?0:n[a][s],r=Array.from({length:t*2},()=>new Array(e*2));for(let s=0;s<t;s++)for(let a=0;a<e;a++){let o=i(a,s),l=i(a,s-1),c=i(a+1,s),h=i(a-1,s),u=i(a,s+1);r[s*2][a*2]=h===l&&h!==u&&l!==c?l:o,r[s*2][a*2+1]=l===c&&l!==h&&c!==u?c:o,r[s*2+1][a*2]=u===h&&u!==c&&h!==l?h:o,r[s*2+1][a*2+1]=c===u&&c!==l&&u!==h?u:o}return r},wc=(n,t)=>{let e=n.map(i=>[...i].map(r=>r==="#"?1:0));return t===1?e:Hu(e)};var ln=(n,t)=>({1:n.split("|"),2:t.split("|")}),Fs=[ln("#.#|##.|#..|##.|#.#","##...#|##..##|##.##.|####..|###...|####..|##.##.|##..##|##...#|##...."),ln("##.|#.#|##.|#.#|##.","##....|####..|##.##.|##..##|####..|####..|##.##.|##..##|##.##.|####.."),ln("#.#|#.#|###|#.#|#.#","##..##|##..##|##..##|###.##|######|##.###|##..##|##..##|##..##|##..##"),ln("##.|#.#|##.|#..|#..","##....|####..|##.##.|##..##|##.##.|####..|##....|##....|##....|##...."),ln("###|#..|##.|#..|#..","##..##|##.##.|####..|##..##|##.##.|####..|##....|##....|##....|##...."),ln("#.#|#.#|.#.|#.#|#.#","##..##|##..##|.#..#.|.####.|..##..|..##..|.####.|.#..#.|##..##|##..##"),ln("#..|##.|#.#|##.|#..","##....|##....|####..|##.##.|##..##|##..##|##.##.|####..|##....|##...."),ln("#.#|###|#.#|#.#|#.#","##..##|###.##|######|##.#.#|##..##|##..##|##..##|##..##|##..##|##..##"),ln("##.|#.#|##.|##.|#.#","####..|##.##.|##..##|##.##.|####..|###...|####..|##.##.|##..##|##...#"),ln("###|#..|###|#..|###","######|#####.|##....|##....|####..|####..|##....|##....|#####.|######")],sm=[ln("#.#|##.|#.#","##..##|##.##.|####..|####..|##.##.|##..##"),ln("#.#|.#.|#.#","##..##|.#..#.|..##..|..##..|.#..#.|##..##"),ln("###|.#.|#.#","######|..##..|..##..|.####.|##..##|#....#"),ln("##.|#.#|##.","####..|##.##.|##..#.|####..|##.##.|#####."),ln("#.#|###|#.#","##..##|##..##|###.##|##.###|##..##|##..##")],Ga=sm,Ha=(n,t)=>ln(n,t),Vu=[Ga[0],Ga[3],Ga[4],Ha("##.|##.|#..","####..|##.##.|##.##.|####..|##....|##...."),Ha("###|##.|#..","##..##|##.##.|####..|##.##.|####..|##...."),Ga[1],Ha("#..|##.|#..","##....|####..|##.##.|##.##.|####..|##...."),Ga[2],Ha("##.|##.|#.#","####..|##.##.|####..|####..|##.##.|##..##"),Ha("###|##.|###","######|##....|####..|####..|##....|######")],Bs="abcdefghij";var am=72,F3=Array.from({length:am},(n,t)=>{let e=(t+.5)/am,i=t*2.399963,r=Math.sqrt(e);return[r*Math.cos(i),r*Math.sin(i),Math.sqrt(1-e)]});var lm=n=>[1,3,5].map(t=>parseInt(n.slice(t,t+2),16)),wr={gold:{c:[246.55,213.9,144.15],L:.7,pop:1.35,min:.11},bronze:{c:[204.88,165.39,115.28],L:.62,pop:1.5,min:.1},brass:{c:[205,178,96],L:.68,pop:1.05,min:.1},copper:{c:[204,128,92],L:.61,pop:1.25,min:.11},steel:{c:[160,168,182],L:.64,pop:1.3,min:.022},silver:{c:[206,214,228],L:.74,pop:1.2,min:.022,span:.95},dark:{c:[84,86,102],L:.43,pop:1.3,min:.03,span:1.05},rose:{c:[226,168,156],L:.7,pop:1.3,min:.07}},Sr={blued:{c:[89.84,97.81,120.78],L:.56,pop:1.9,min:.05,span:1.15},steel:{c:[150,160,176],L:.63,pop:1.3,min:.025,span:1.15},bright:{c:[196,208,222],L:.72,pop:1.2,min:.025,span:1.05},black:{c:[81.42,79.4,77.19],L:.47,pop:1.5,span:1.2},damask:{c:[132,134,146],L:.55,pop:1.4,min:.02,span:1.2},bronze:{c:[196,150,92],L:.62,pop:1.3,min:.09,span:1.1},gold:{c:[240,204,120],L:.72,pop:1.2,min:.11,span:1.1},frost:{c:[140,196,220],L:.72,pop:1.3,min:.06,span:1.1},violet:{c:[112,88,150],L:.52,pop:1.4,min:.09,span:1.15},crimson:{c:[140,60,66],L:.5,pop:1.3,min:.1,span:1.15},jade:{c:[92,156,120],L:.6,pop:1.3,min:.08,span:1.1}},Sc={purple:{c:[70.9,45.21,89.39],L:.47,pop:1.5,min:.09},green:{c:[48.25,73.11,51.43],L:.46,pop:1.6,min:.09},red:{c:[136.9,36.56,30.99],L:.47,pop:1.4,min:.14},blue:{c:[44,76,122],L:.48,pop:1.5,min:.09},teal:{c:[38,98,98],L:.5,pop:1.5,min:.08},brown:{c:[112,72,42],L:.47,pop:1.4,min:.07},tan:{c:[168,118,70],L:.6,pop:1.3,min:.08},black:{c:[52,48,56],L:.37,pop:1.3,min:.018},white:{c:[214,204,184],L:.76,pop:1.2,min:.03},oxblood:{c:[96,32,34],L:.4,pop:1.4,min:.11}},yr={cherry:{c:[124,65.7,39.88],L:.5,pop:1.35,min:.08},ebony:{c:[40.28,30.43,24.59],L:.4,pop:1.3},ash:{c:[179.64,137.32,97.71],L:.62,pop:1.3,min:.07},oak:{c:[146,104,60],L:.56,pop:1.3,min:.08},walnut:{c:[98,64,42],L:.46,pop:1.35,min:.06},birch:{c:[206,184,146],L:.74,pop:1.2,min:.05},driftwood:{c:[139,129,117],L:.6,pop:1.3,min:.018}},zs={turquoise:{c:[31.63,135.67,132.94],L:.66,pop:1.5,min:.13,light:{L:.82,pop:1.5,min:.12,span:.7}},emerald:{c:[22.94,120.97,66.97],L:.64,pop:1.6,min:.15,light:{mid:1,L:.82,pop:1.3,min:.15,span:.7}},ruby:{c:[149.97,23.58,37.76],L:.55,pop:1.4,min:.17,light:{mid:1,L:.7,pop:1.3,min:.17,span:.8}},sapphire:{c:[40,88,190],L:.56,pop:1.3,min:.16,light:{mid:1,L:.76,pop:1.1,min:.12,span:.75}},amethyst:{c:[122,52,180],L:.56,pop:1.3,min:.16,light:{mid:1,L:.75,pop:1.1,min:.14,span:.75}},amber:{c:[214,134,32],L:.68,pop:1.25,min:.14,light:{mid:1,L:.82,pop:1.1,min:.14,span:.7}},moonstone:{c:[176,206,232],L:.78,pop:1.3,min:.05,light:{mid:1,L:.88,pop:1.2,min:.05,span:.6}},rose:{c:[222,84,140],L:.64,pop:1.3,min:.16,light:{mid:1,L:.78,pop:1.1,min:.14,span:.7}}},Wa={pink:{c:[200.55,104.14,140.65],L:.62,pop:1.35,min:.16},teal:{c:[40.25,129.67,125.28],L:.56,pop:1.4,min:.1},red:{c:[188,48,44],L:.56,pop:1.25,min:.17},yellow:{c:[230,178,46],L:.74,pop:1.1,min:.14},blue:{c:[46,100,186],L:.56,pop:1.25,min:.14},green:{c:[66,134,72],L:.56,pop:1.3,min:.12},orange:{c:[226,116,40],L:.66,pop:1.15,min:.15},white:{c:[224,222,214],L:.8,pop:1,min:.012,span:.9},lilac:{c:[160,122,200],L:.64,pop:1.2,min:.11}},Er={granite:{c:[128,126,130],L:.6,pop:1.2,min:.012,span:1.05},flint:{c:[72,76,84],L:.46,pop:1.4,min:.02,span:1.2},obsidian:{c:[46,34,62],L:.38,pop:1.5,min:.05,span:1.25},sandstone:{c:[204,172,120],L:.72,pop:1.1,min:.05},slate:{c:[84,104,124],L:.54,pop:1.3,min:.03,span:1.1},moss:{c:[98,116,88],L:.56,pop:1.3,min:.04,span:1.05},bone:{c:[222,210,182],L:.8,pop:1.1,min:.035,span:1.05},redstone:{c:[150,84,70],L:.54,pop:1.2,min:.06,span:1.1}},Wu={red:{c:[186,44,48],L:.54,pop:1.2,min:.15},blue:{c:[52,92,170],L:.54,pop:1.2,min:.12},green:{c:[72,124,70],L:.55,pop:1.2,min:.1},gold:{c:[222,172,60],L:.75,pop:1.05,min:.12},white:{c:[226,220,208],L:.84,pop:1,min:.012},black:{c:[54,50,60],L:.38,pop:1.2,min:.015},purple:{c:[112,66,150],L:.5,pop:1.25,min:.12},orange:{c:[216,112,48],L:.66,pop:1.1,min:.13},pink:{c:[222,128,158],L:.73,pop:1.1,min:.1},linen:{c:[196,172,132],L:.74,pop:1.05,min:.045}};var Mr={metal:wr,blade:Sr,leather:Sc,wood:yr,gem:zs,paint:Wa,stone:Er,cloth:Wu},at=(...n)=>globalThis.onMat?globalThis.onMat(om(...n)):om(...n),om=(n,t,e={})=>{let i=Mr[n][t]||{...Object.values(Mr[n])[0],c:lm(t)},{c:r,light:s,...a}=i;return Va(r,{...a,...e})},Jr=(n,t={})=>{let e=zs[n]||{...zs.ruby,c:lm(n)},{mid:i,...r}=e.light;return Va(i?at("gem",n).mid:e.c,{...r,...t})};var cm=(n,t)=>{let e=Math.max(0,Math.min(1,t))*(n.length-1),i=Math.min(n.length-2,Math.floor(e+1e-9)),r=e-i;return Array.isArray(n[0])?n[i].map((s,a)=>s+(n[i+1][a]-s)*r):n[i]+(n[i+1]-n[i])*r},rM=[[-.1286,.1714],[-.126,.1689],[-.1234,.1664],[-.1197,.1627],[-.1146,.1577],[-.1095,.1527],[-.1058,.1489],[-.1023,.1453],[-.0995,.1422],[-.098,.1403],[-.0965,.1384],[-.095,.1365],[-.0935,.1346],[-.0927,.1334],[-.0921,.1322],[-.0915,.1311],[-.0909,.13],[-.0914,.1298],[-.0935,.1313],[-.0956,.1327],[-.0977,.1341],[-.0998,.1356],[-.105,.1398],[-.1104,.1444],[-.1159,.1489],[-.1214,.1535],[-.1269,.1581],[-.1349,.165],[-.1429,.1719],[-.1508,.1788],[-.1588,.1857],[-.1671,.193],[-.1772,.2021],[-.1872,.2112],[-.1973,.2203],[-.2073,.2294],[-.2183,.2395],[-.2313,.252],[-.2443,.2644],[-.2573,.2769],[-.271,.29],[-.2865,.3051],[-.302,.3201],[-.3175,.3352],[-.333,.3502],[-.3485,.365],[-.364,.3797],[-.3795,.3944],[-.3949,.4089],[-.4096,.422],[-.4242,.4351],[-.4389,.4478],[-.4536,.4604],[-.4683,.4729],[-.4829,.4854],[-.4976,.498],[-.4756,.4756],[-.4425,.4425],[-.4084,.4084],[-.3743,.3743],[-.3296,.3296],[-.2772,.2772],[-.2248,.2248],[-.1572,.1572],[0,0]],sM=[0,.1168,.1974,.2664,.3289,.3877,.4376,.4874,.5345,.574,.6135,.6531,.6869,.7167,.7466,.7764,.8062,.8276,.848,.8683,.8887,.9091,.9244,.9352,.946,.9568,.9675,.9783,.9891,.992,.9931,.9942,.9953,.9964,.9975,.9986,.9997,.9989,.9974,.9959,.9945,.993,.9915,.99,.9886,.9871,.9856,.9842,.9827,.9812,.9798,.9783,.9768,.9753,.9739,.9724,.9709,.9695,.968,.9665,.9651,.9636,.9621,.9606,.9592,.9577,.9562,.9548,.9519],aM=n=>cm(rM,n),oM=n=>cm(sM,n),Xu={battle:aM,crescent:n=>{let t=.13+.37*Math.sin(Math.min(1,n/.82)*Math.PI/2)**2.6,e=n>.82?Math.sqrt(Math.max(0,1-((n-.82)/.18)**2)):1;return[-t*e,t*e]},bearded:n=>{let t=n>.88?Math.sqrt(Math.max(0,1-((n-.88)/.12)**2)):1,e=.2+.1*n*n;return[-(n<.34?.16:.16+.34*Math.min(1,(n-.34)/.16)**.7)*(n>.88?.35+.65*t:1),e*(n>.88?.5+.5*t:1)]},broad:n=>{let t=.17+.3*n**1.5,e=n>.86?1-.3*((n-.86)/.14)**2:1;return[-t*e,t*e]},winged:n=>{let t=.15+.1*n,e=n>.5?((n-.5)/.5)**1.3*.28:0,i=n>.9?Math.sqrt(Math.max(0,1-((n-.9)/.1)**2)):1,r=n>.22&&n<.42?.05:0;return[-(t+e-r)*(.4+.6*i),(t+e*.9-r)*(.4+.6*i)]}},qu={digging:oM,spade:n=>n<.06?.72+4.6*n:1,pointed:n=>n<.55?.12+.88*Math.sin(n/.55*Math.PI/2)**1.05:1-.16*((n-.55)/.45)**2,scoop:n=>n<.3?.55+.45*Math.sqrt(1-(1-n/.3)**2):1-.1*((n-.3)/.7)**2,heart:n=>n<.72?.1+.9*(n/.72)**.8:1-.3*((n-.72)/.28)**2};function hm(n){let t=2166136261;n=String(n);for(let e=0;e<n.length;e++)t^=n.charCodeAt(e),t=Math.imul(t,16777619);return t^=t>>>16,t=Math.imul(t,2246822507),t^=t>>>13,t=Math.imul(t,3266489909),t^=t>>>16,t>>>0}var Tr=class n{constructor(t){let e=typeof t=="number"?t>>>0:hm(t);this.seed=e;let i=()=>{e=e+2654435769|0;let r=e^e>>>16;return r=Math.imul(r,569420461),r^=r>>>15,r=Math.imul(r,1935289751),(r^r>>>15)>>>0};this.a=i(),this.b=i(),this.c=i(),this.d=i();for(let r=0;r<8;r++)this.u32()}u32(){this.a|=0,this.b|=0,this.c|=0,this.d|=0;let t=(this.a+this.b|0)+this.d|0;return this.d=this.d+1|0,this.a=this.b^this.b>>>9,this.b=this.c+(this.c<<3)|0,this.c=this.c<<21|this.c>>>11,this.c=this.c+t|0,t>>>0}f(){return this.u32()/4294967296}range(t,e){return t+(e-t)*this.f()}int(t,e){return t+Math.floor(this.f()*(e-t+1))}chance(t){return this.f()<t}sign(){return this.f()<.5?-1:1}pick(t){return t[Math.floor(this.f()*t.length)]}weighted(t){let e=0;for(let r of t)e+=r[1];let i=this.f()*e;for(let r of t)if((i-=r[1])<0)return r[0];return t[0][0]}gauss(){return Math.sqrt(-2*Math.log(1-this.f()))*Math.cos(6.283185307179586*this.f())}shuffle(t){for(let e=t.length-1;e>0;e--){let i=Math.floor(this.f()*(e+1));[t[e],t[i]]=[t[i],t[e]]}return t}fork(t){return new n(hm(this.seed+":"+t))}};var Ne=32,je=Ne,In=Math.PI*2,Me=(n,t)=>(n%t+t)%t,Ar=(n,t,e)=>n+(t-n)*e,Yu=n=>n*n*(3-2*n),Qi=[255,255,255];var $u=(n,t,e,i)=>{let r=Array.from({length:t*e*i},()=>n.f()),s=(a,o,l)=>r[(Me(l,i)*e+Me(o,e))*t+Me(a,t)];return(a,o,l)=>{let c=Math.floor(a),h=Math.floor(o),u=Math.floor(l),d=Yu(a-c),f=Yu(o-h),p=Yu(l-u),x=m=>Ar(Ar(s(c,h,m),s(c+1,h,m),d),Ar(s(c,h+1,m),s(c+1,h+1,m),d),f);return Ar(x(u),x(u+1),p)}},Kr={flame(n,t,{rng:e,C:i,amount:r}){let{w:s,h:a,d:o}=n,l=$u(e,64,1,4),c=$u(e,64,6,1),h=$u(e,64,1,2);for(let u=0;u<je;u++){let d=u/Ne;for(let f=0;f<s;f++){let p=t.crown(f);if(p===null)continue;let x=f/o,m=Math.min(1,lM(t,f,s)/(3*o)),g=Math.min(1,p/(9*o)),_=l(x/1.9,0,d*4),v=h(x/4.5,0,d*2),M=o*r*12*Math.max(0,_*.75+v*.75-.42)*m*g;if(!(M<o*.7))for(let S=Math.min(a-1,p);S>=0;S--){let w=p-S,b=w/M;if(b>1.15)break;let y=c(x/1.4,S/o/2.4+d*6,0),R=b+(y-.5)*.7*Math.min(1,b*2);R>1||n.dot(u,f,S,R<.16?ue(i,6):R<.42?ue(i,5):R<.72?ue(i,3):ue(i,2),R<.16?.85:R<.42?.8:R<.72?.68:.5)}}}cM(n),Kr.embers(n,t,{rng:e,C:i,amount:r*.7})},embers(n,t,{rng:e,C:i,amount:r}){let{w:s,h:a,d:o}=n,l=Math.round(s*a/o/o/38*r);for(let c=0;c<l;c++){let h=e.range(.08,.92)*s,u=e.range(.35,1)*a,d=e.range(.35,.7)*a,f=e.f(),p=e.range(.6,1.6)*o,x=e.f();for(let m=0;m<je;m++){let g=Me(m/Ne+f,1);if(g>.85)continue;let _=h+Math.sin((g*1.5+x)*In)*p,v=u-g*d;n.spot(m,_,v,o>1&&g<.4?2:1,ue(i,g<.25?6:g<.5?5:g<.7?3:2),g<.6?.95:.6)}}},sparkle(n,t,{rng:e,C:i,amount:r}){let{w:s,h:a,d:o}=n,l=e.shuffle(t.spots.slice()),c=Math.min(l.length,Math.max(1,Math.round(5*r)));for(let h=0;h<c;h++){let[u,d]=l[h],f=(h+e.range(-.2,.2))/c,p=h%3?1.5:2.5;for(let x=0;x<je;x++){let m=Me(x/Ne+f,1)/.42;m<1&&n.star(x,u,d-m*1.5*o,Math.sin(m*Math.PI),i,p)}}Kr.dust(n,t,{rng:e,C:i,amount:r*.6})},dust(n,t,{rng:e,C:i,amount:r}){let{w:s,h:a,d:o}=n,l=Math.round(s*a/o/o/40*r);for(let c=0;c<l;c++){let h=e.f()*s,u=e.range(.15,1)*a,d=e.f(),f=e.range(-1,1)*2*o;for(let p=0;p<je;p++){let x=Me(p/Ne+d,1);x<.75&&n.dot(p,h+f*x,u-x*6*o,ue(i,x<.15||x>.55?3:6),x<.15||x>.55?.5:.9)}}},motes(n,t,{rng:e,C:i,amount:r}){let{w:s,h:a,d:o}=n,l=Math.max(2,Math.round(s*a/o/o/72*r));for(let c=0;c<l;c++){let h=2.5*o,u=Ar(h,s-h,Me((c+.5)/l+e.range(-.08,.08),1)),d=e.range(.14,.86)*a,f=e.range(1,2.4)*o,p=e.range(1,2.4)*o,x=e.f(),m=e.f(),g=e.pick([1,1,2]);for(let _=0;_<je;_++){let v=_/Ne,M=Math.round(u+Math.sin((v+x)*In)*f),S=Math.round(d+Math.sin((v*g+m)*In)*p),w=.5+.5*Math.sin((v+m)*In),b=o>1?w>.72?2:w>.25?1:0:w>.5?1:0;for(let y=-b;y<=b+o-1;y++)for(let R=-b;R<=b+o-1;R++){let A=Math.abs(R-(o-1)/2)+Math.abs(y-(o-1)/2)-(o-1);A<=b&&n.dot(_,M+R,S+y,ue(i,A<=0?w>.35?6:4:3),A<=0?.55+.4*w:A>b-1?.22:.4)}}}},glint(n,t,{rng:e,C:i,amount:r}){let{w:s,h:a,d:o}=n,l=t.spots[0]||[s/2,o*2],c=s+a*.6+6*o;for(let h=0;h<je;h++){let u=h/Ne,d=u/.45;if(d<1){let p=-3*o+d*c;for(let x=0;x<a;x++)for(let m=0;m<s;m++){if(!t.on(m,x))continue;let g=(m+(a-x)*.6-p)/o;g>-2&&g<=0?n.dot(h,m,x,Qi,.62):g>-3&&g<=-2?n.dot(h,m,x,ue(i,6),.34):g>1&&g<=2&&n.dot(h,m,x,Qi,.36)}}let f=(u-.36)/.3;f>0&&f<1&&n.star(h,l[0],l[1],Math.sin(f*Math.PI)*Math.min(1.2,r),i,3)}},petals(n,t,{rng:e,C:i,amount:r}){let{w:s,h:a,d:o}=n,l=Math.max(2,Math.round(s*a/o/o/70*r));for(let c=0;c<l;c++){let h=e.range(.1,.9)*s,u=Me(c/l+e.range(-.1,.1),1),d=e.range(1.2,2.4)*o,f=e.f(),p=e.range(-1,1)*3*o;for(let x=0;x<je;x++){let m=Me(x/Ne+u,1),g=m*(a+2*o)-o,_=h+p*m+Math.sin((m*2+f)*In)*d,v=Math.floor(Me(m*6+f,1)*3),M=m>.85?.6:.95;for(let[S,w,b]of(o>1?[[[0,0,5],[1,0,6],[2,0,5],[0,1,3],[1,1,5],[2,1,6],[3,1,4],[2,2,3]],[[0,1,5],[1,0,6],[1,1,4],[2,0,5]],[[0,1,4],[0,2,3],[1,0,6],[1,1,5],[1,2,4],[2,0,5],[2,1,4],[3,0,6]]]:[[[0,0,5],[1,0,6],[1,1,4]],[[0,0,6]],[[0,1,4],[0,0,5],[1,0,6]]])[v])n.dot(x,_+S,g+w,ue(i,b),M)}}},frost(n,t,{rng:e,C:i,amount:r}){let{w:s,h:a,d:o}=n,l=Math.max(5,Math.round(s*a/o/o/40*r)),c=[["..#..","#.#.#",".###.","#.#.#","..#.."],[".#.#.","#.#.#",".#.#.","#.#.#",".#.#."].map((u,d)=>d===2?".###.":u),["..#..",".###.","#####",".###.","..#.."].map((u,d)=>d%2?".#.#.":u)],h=[[".#.","###",".#."],["#.#",".#.","#.#"]];for(let u=0;u<l;u++){let d=Me(u/l+e.range(-.05,.05),1),[f,p]=Xa(t,e,s,a,o),x=(f<s/2?-1:1)*e.range(.3,2.2)*o,m=f+x,g=p-a*.12*(u%3),_=Math.sign(x)*e.range(0,1.5)*o,v=o>1&&u%3!==2,M=e.int(0,5);for(let S=0;S<je;S++){let w=Me(S/Ne+d,1)/.7;if(w>=1)continue;let b=o===1?w>.2&&w<.75&&u%2?h[0]:["#"]:w<.1||w>.9?["#"]:w<.2||w>.8||!v?h[M+Math.floor(w*4)&1]:c[(M+Math.floor(w*6))%3],y=b.length>>1,R=Math.round(m+_*w),A=Math.round(g+w*3.5*o);b.forEach((P,D)=>[...P].forEach((L,N)=>{L==="#"&&n.dot(S,R+N-y,A+D-y,D===y&&N===y?Qi:ue(i,D<y?6:5),(D===y&&N===y?.95:.62)*(w>.8?.6:1))}))}}Kr.dust(n,t,{rng:e,C:i,amount:r*.5})},smoke(n,t,{rng:e,C:i,amount:r}){let{w:s,h:a,d:o}=n,l=Math.max(3,Math.round(s*a/o/o/60*r));for(let c=0;c<l;c++){let h=Me(c/l+e.range(-.06,.06),1),[u,d]=Xa(t,e,s,a,o),f=e.range(.5,1.1)*o,p=e.range(5,8.5)*o,x=e.range(5,8)*o,m=e.sign(),g=e.f(),_=e.int(2,4);for(let v=0;v<je;v++){let M=Me(v/Ne+h,1)/.86;if(M>=1)continue;let S=p*Math.min(1,M*2.4),w=M<.6?1:1-(M-.6)/.4;for(let b=0;b<S;b++){let y=b/p,R=Math.round(d-M*x-b),A=u+m*Math.sin((b/o/8+g-M*.7)*In)*f*(.35+y)+m*y*o;if(y>.55&&(b+Math.floor(M*8))%(_*o)<o*(.5+(1-w))||w<.75&&(b+c)%3===0)continue;let P=o===1||y<.12?1:y<.5&&w>.5?3:y<.75?2:1;for(let D=0;D<P;D++)n.dot(v,A+D-(P>>1),R,ue(i,D===0&&P>1?4:D===2?1:2),Math.max(.18,(y<.5?.58:.4)*(.55+.45*w)*(D===1||P===1?1:.75)))}}}Kr.dust(n,t,{rng:e,C:i,amount:r*.5})},bubbles(n,t,{rng:e,C:i,amount:r}){let{w:s,h:a,d:o}=n,l=Math.max(3,Math.round(s*a/o/o/58*r));for(let c=0;c<l;c++){let[h,u]=Xa(t,e,s,a,o),d=Me(c/l+e.range(-.06,.06),1),f=e.pick([1,1.5,2])*o,p=e.f();for(let x=0;x<je;x++){let m=Me(x/Ne+d,1)/.85;if(m>=1)continue;let g=Math.round(h+Math.sin((m*1.5+p)*In)*o),_=Math.round(u-m*10*o),v=Math.max(.6,f*Math.min(1,.4+m*1.4));if(m>.92){for(let[S,w]of[[1,1],[-1,1],[1,-1],[-1,-1]])n.dot(x,g+S*(v+o),_+w*(v+o),ue(i,5),.7);continue}let M=Math.ceil(v);for(let S=-M;S<=M;S++)for(let w=-M;w<=M;w++){let b=Math.hypot(w,S);b<v+.5&&b>=v-.55?n.dot(x,g+w,_+S,w+S<0?ue(i,6):ue(i,3),.8):b<v&&n.dot(x,g+w,_+S,ue(i,5),.18)}n.dot(x,g-Math.floor(v/2),_-Math.floor(v/2),Qi,.95)}}},arcs(n,t,{rng:e,C:i,amount:r}){let{w:s,h:a,d:o}=n,l=Math.max(3,Math.round(5*r)),c=Array.from({length:l*3},()=>Xa(t,e,s,a,o)),h=e.int(0,9999);for(let u=0;u<je;u++){let d=u%Ne;for(let f=0;f<l*3;f++){let p=(d+f*3)%Ne;if(p>5||p===3)continue;let x=new Tr(`${h}|${f}|${p>>1}`),[m,g]=c[f],_=x.range(0,In),v=Math.round(x.range(3,6));for(let M=0;M<v;M++){_+=x.range(-1.1,1.1);let S=m+Math.cos(_)*1.6*o,w=g+Math.sin(_)*1.6*o,b=Math.ceil(1.6*o);for(let y=0;y<=b;y++){let R=Ar(m,S,y/b),A=Ar(g,w,y/b);if(n.dot(u,R,A,M<v-1?Qi:ue(i,6),.95),o>1)for(let[P,D]of[[1,0],[-1,0],[0,1],[0,-1]])n.dot(u,R+P,A+D,ue(i,4),.35)}m=S,g=w}}}},drips(n,t,{rng:e,C:i,amount:r}){let{w:s,h:a,d:o}=n,l=Math.max(3,Math.round(6*r)),c=[];for(let h=0;h<s;h++)for(let u=a-2;u>0;u--)if(t.on(h,u)){c.push([h,u+1]);break}for(let h=0;h<l;h++){let[u,d]=c.length?c[e.int(0,c.length-1)]:[e.int(0,s-1),a/2|0],f=Me(h/l+e.range(-.08,.08),1);for(let p=0;p<je;p++){let x=Me(p/Ne+f,1),m=Math.max(0,x-.5)/.5,g=Math.round(d+(x<.5?x*3*o:1.5*o+m**2*16*o)),_=Math.round((x<.5?.6+x*3.4:2.4-m)*o);for(let v=0;v<_;v++)for(let M=0;M<o;M++)n.dot(p,u+M,x<.5?d+v:g-v,ue(i,v===0&&x>=.5?6:4),x>.9?.5:.9);if(x>=.5&&m<.9)for(let v=-1;v<=o;v++)n.dot(p,u+v,g,ue(i,v<0?6:v===o?2:5),.85)}}},hearts(n,t,e){um(n,t,e,[[".#.#.","#o###","#####",".###.","..#.."],["#.#","###",".#."]])},notes(n,t,e){um(n,t,e,[["..##.","..#.#","..#..",".##..","###..",".#..."],[".####",".#..#",".#..#","##.##","##.##"]])},butterflies(n,t,{rng:e,C:i,amount:r}){let{w:s,h:a,d:o}=n,l=Math.max(2,Math.round(s*a/o/o/190*r));for(let c=0;c<l;c++){let h=Ar(5*o,s-5*o,Me((c+.5)/l+e.range(-.1,.1),1)),u=e.range(.2,.75)*a,d=e.range(2,4)*o,f=e.range(1.5,3)*o,p=e.f(),x=e.f(),m=e.pick([0,1]);for(let g=0;g<je;g++){let _=g/Ne*In,v=Math.round(h+Math.sin(_+p*In)*d),M=Math.round(u+Math.sin(2*_+x*In)*f),S=[3,2,1,2][(g%Ne>>1)%4],w=[[1,1],[2,1],[1,.6]];for(let b=-1.5*o;b<1.5*o;b++)for(let y=1;y<=S*o;y++){let R=Math.abs(b+.5)/(1.5*o),A=b<0;if(!(y>S*o*(A?1:.7)*(1-R*.35)+.3))for(let P of[1,-1])n.dot(g,v+P*y+(P<0&&o>1?1:0),M+b,ue(i,A?y===1?4:6-m:3),.92)}for(let b=-o;b<o;b++)for(let y=0;y<o;y++)n.dot(g,v+y,M+b,ue(i,0),.95)}}},orbit(n,t,{rng:e,C:i,amount:r}){let{w:s,h:a,d:o}=n,l=Math.max(3,Math.round(5*r)),c=t.spots.length?t.spots:[[s/2,a/2]],h=c.reduce((x,m)=>x+m[1],0)/c.length,u=s/2,d=s*.42,f=Math.min(a*.12,4*o),p=e.range(-.25,.25);for(let x=0;x<l;x++){let m=x/l,g=x%2===0;for(let _=0;_<je;_++)for(let v=0;v<6;v++){let M=(Me(_/Ne+m,1)-v*.012)*In,S=u+Math.cos(M)*d,w=h+Math.sin(M)*f+Math.cos(M)*d*p,b=Math.sin(M)>-.15;!b&&t.on(Math.max(0,Math.min(s-1,Math.round(S))),Math.max(0,Math.min(a-1,Math.round(w))))||(v===0&&g?n.spot(_,S,w,o+1,ue(i,b?6:4),b?.95:.6):n.dot(_,S,w,v?ue(i,4):Qi,(b?.8:.45)*(1-v/7)))}}},comets(n,t,{rng:e,C:i,amount:r}){let{w:s,h:a,d:o}=n,l=Math.max(3,Math.round(s*a/o/o/120*r));for(let c=0;c<l;c++){let h=e.range(.1,1.1)*s,u=e.range(0,.6)*a,d=Me(c/l+e.range(-.08,.08),1),f=e.range(9,14)*o;for(let p=0;p<je;p++){let x=Me(p/Ne+d,1)/.4;if(x>=1)continue;let m=h-x*f,g=u+x*f*.8,_=Math.round(5*o*Math.min(1,x*3)*Math.min(1,(1-x)*4));for(let v=0;v<_;v++)n.dot(p,m+v,g-v*.8,v<o?Qi:ue(i,5-v/o*.5),.95*(1-v/_*.75));x>.85&&n.star(p,m,g,.5,i,1.5)}}Kr.dust(n,t,{rng:e,C:i,amount:r*.5})},shimmer(n,t,{rng:e,C:i,amount:r}){let{w:s,h:a,d:o}=n,l=Math.round(4*r);for(let c=0;c<l;c++){let h=c/l,u=c%2?1:-1;for(let d=0;d<je;d++){let f=Me(d/Ne+h,1),p=Math.round(a-1-f*a),x=4*o;for(let m=0;m<x;m++){let g=p+m;if(g<0||g>=a)continue;let _=null;for(let v=0;v<s;v++){let M=u>0?s-1-v:v;if(t.on(M,g)){_=M;break}}_!==null&&(n.dot(d,_,g,m<o?Qi:ue(i,5),m<o?.95:.85*(1-m/x)+.1),n.dot(d,_+u,g,ue(i,4),.4*(1-m/x)+.05))}}}Kr.dust(n,t,{rng:e,C:i,amount:r*.5})}},um=(n,t,{rng:e,C:i,amount:r},s)=>{let{w:a,h:o,d:l}=n,c=Math.max(3,Math.round(a*o/l/l/90*r));for(let h=0;h<c;h++){let[u,d]=Xa(t,e,a,o,l),f=Me(h/c+e.range(-.06,.06),1),p=s[h%s.length],x=e.f(),m=p[0].length,g=l>1&&h%3===0?2:1;for(let _=0;_<je;_++){let v=Me(_/Ne+f,1)/.85;if(v>=1)continue;let M=Math.round(u+Math.sin((v+x)*In)*1.4*l-m*g/2),S=Math.round(d-v*11*l-p.length*g/2),w=v<.12||v>.8?.5:.92;p.forEach((b,y)=>[...b].forEach((R,A)=>{if(R!==".")for(let P=0;P<g;P++)for(let D=0;D<g;D++)n.dot(_,M+A*g+P,S+y*g+D,R==="o"?Qi:ue(i,y<p.length/2?5:3),w)}))}}},Xa=(n,t,e,i,r)=>{for(let s=0;s<40;s++){let a=t.int(r,e-1-r),o=t.int(Math.round(i*.22),i-1-r);if(n.on(a,o)&&(!n.on(a-r,o)||!n.on(a+r,o)||!n.on(a,o-r)))return[a+t.range(-1,1)*r,o]}return[t.range(.25,.75)*e,t.range(.35,.9)*i]},lM=(n,t,e)=>{let i=0;for(;i<e&&t-i>=0&&t+i<e&&n.crown(t-i)!==null&&n.crown(t+i)!==null;)i++;return i},cM=n=>{for(let t of n.f){let e=t.slice();for(let i=0;i<n.h;i++)for(let r=0;r<n.w;r++){let s=(i*n.w+r)*4;if(!e[s+3])continue;let a=0;for(let[o,l]of[[1,0],[-1,0],[0,1],[0,-1]]){let c=r+o,h=i+l;c>=0&&h>=0&&c<n.w&&h<n.h&&e[(h*n.w+c)*4+3]&&a++}a<(n.d>1?2:1)&&t.fill(0,s,s+4)}}},Gs=Object.keys(Kr);var hM=Math.PI*2,rE=Math.PI/180,dm=n=>n*n*(3-2*n),hi={south:0,east:1,north:2,west:3},qa=(n,t,e)=>{let i=Math.floor(n),r=Math.floor(t),s=dm(n-i),a=dm(t-r),o=(l,c)=>St(i+l,r+c,e);return(o(0,0)*(1-s)+o(1,0)*s)*(1-a)+(o(0,1)*(1-s)+o(1,1)*s)*a},Ln=(n,t,e)=>.75-3.1*((n+.5)/t-.4)**2+(e==="east"?-.75:e==="west"?-.1:0),uM=(n,t,e)=>{let i=[-40];for(let r=0;i.at(-1)<120;r++)i.push(i.at(-1)+t*(.82+.4*St(r,3,n)));return(r,s,a,o)=>{let l=a+(hi[r]*o+s)*e,c=1;for(;i[c]<=l;)c++;return[l-i[c-1],i[c]-i[c-1],c]}},qe=(n,t,e,{seed:i=1,worn:r=1,len:s=10}={})=>{let a=uM(i,n==="cloth"?3:3.7,n==="cloth"?.32:.5);return(o,l,c,h,u,d)=>{if(o==="up"||o==="down")return W(t,o==="up"?4.2:1.4);let f=l/d,p=c/d,x=h/d,m=Ln(l,h,o),g=hi[o],_=3+m;if(n==="fur"){let R=Math.floor((hi[o]*h+l)/(d>1?1.5:1)),A=3*d,P=(c+Math.floor(St(R,1,i)*A))%A/A,D=Math.floor((c+Math.floor(St(R,1,i)*A))/A);return _=3.2+m*.8+1.1-1.9*P+(St(R,D,i+1)-.5)*1.2,W(St(R,D,i+2)<.12*r?e:t,_)}if(n==="cord"){let R=(c+Math.floor((hi[o]*h+l)/(3*d)))%(d>1?3:2);_+=d>1?[.75,.1,-.75][R]:[.45,-.45][R],St(l>>1,c/3|0,i)>.9&&(_-=.6);let A=qa(f*.4+g*9,p*.3,i+4);return W(A>.8-.1*r?e:t,_)}let[v,M,S]=a(o,f,p,x),w=1/d;if(n==="leather")_+=v<w?-1.25:v<w*2?.75:v<w*3&&d>1?.4:M-v<w?-.35:0,_+=(qa(f*.9+g*7,p*.55+S*3,i)-.5)*.9,d>1&&Math.abs(M-v-1)<.26&&(l+S)%3===0&&(_+=.9);else{_+=v<w?-.8:M-v<w?.55:0;let R=Math.sin((v/M+f*.13+St(S,1,i))*hM*1.5);_+=R*.4+(d>1&&(l+c)%2?.22:0)+(qa(f*.7+g*7,p*.7,i)-.5)*.8,M-v<w&&St(l+g*31,S,i)>.82&&(_+=1)}let b=Math.max(0,1-Math.abs((p+.5)/s-.45)*1.7),y=qa(f*.55+g*5,p*.4,i+9)*.6+b*.32+(v>M*.25&&v<M*.75?.08:-.08);return W(y>.82-.11*r?e:t,_+(y>.82-.11*r?.15:0))}},Ae=(n,{seed:t=1}={})=>(e,i,r,s,a,o)=>{if(e==="up")return W(n,4.8);if(e==="down")return W(n,1.6);let l=i/o,c=r/o,h=3.7+Ln(i,s,e)*1.05+(qa(l*.6+hi[e]*5,c*.22,t)-.5)*1.1;return St(i+hi[e]*40,r/(3*o)|0,t)>.93&&(h-=1.3),W(n,h)},ui=(n,{seed:t=1}={})=>(e,i,r,s,a,o)=>{let l=i/o+hi[e]*11||i/o,c=r/o,h=2.8,u=Math.floor(l/h),d=Math.floor(c/h),f=[99];for(let x=-1;x<2;x++)for(let m=-1;m<2;m++){let g=(u+m+.15+.7*St(u+m,d+x,t))*h,_=(d+x+.15+.7*St(u+m,d+x,t+1))*h,v=Math.hypot(l-g,c-_);v<f[0]&&(f=[v,St(u+m,d+x,t+2),l-g+c-_])}let p=Math.max(0,i===0?.7:0)+(r===0?1.1:0)-(i===s-1?.9:0)-(r===a-1?1:0);return W(n,2.1+f[1]*2.1+(f[2]<-1?.5:f[2]>1.4?-.5:0)+p+(e==="up"?1.2:e==="down"?-1.6:e==="east"?-.5:0))},Qe=(n,t)=>{let e=Xn(n,t);return(i,r,s,a,o,l)=>{let[c,h]=e(i,r,s,a,o,l);return W(c,3.3+(h-3.3)*.62+(i==="up"||i==="down"?0:Ln(r,a,i)*.5))}},fm=["leather","cloth","cord","fur","wood","crossed","studded","rope","scales","wire","ribbed","bamboo","vine","chain"],yc=(n,t)=>{let{P:e}=n,i=t==="cloth"?at("cloth",e.cloth||"linen",{span:.8}):at("leather",e.leather,{span:t==="fur"?.85:.68}),r=i.C[4];return[i,{C:i.C.map((s,a)=>s.map((o,l)=>Math.round(o+([206,184,152][l]-o)*(.26+a*.012)+4))),mid:r}]};function jr(n,t,e,i,r,s,{skip:a=["up","down"],ends:o=!0,name:l="grip"}={}){let{M:c,P:h,sd:u}=n;if(t==="wood"||r<3){if(c.cube(l,[e,i,0],[s,r,s],Qe(at("wood",h.wood),{seed:u}),{skip:a}),r>6)for(let _ of[.3,.62])c.cube(l+" groove "+(_>.5?2:1),[e,i+Math.round(r*_),0],[s+1,1,s+1],Qe(at("wood",h.wood),{seed:u+3}),{});return}let d=at("metal",h.metal),f=(_,v,M,S=1,w=1,b)=>c.cube(`${l} ${_}`,[e,v,(c.parts.length%4-1.5)*.05],[s+w,S,s+w],M,b?{rot:["z",b,[e,v+S/2,0]]}:{});if(t==="crossed"){let[_]=yc(n,"leather"),v=at("leather",h.leather==="white"?"tan":"white",{L:.64,span:.6});if(c.cube(l,[e,i,0],[s,r,s],(M,S,w,b,y,R)=>{if(M==="up"||M==="down")return W(_,2);let A=4.4*R,P=Math.abs(S+.5-b/2),D=(w+(M==="east"||M==="west"?A/2:0))%A+.5-A/2,L=P+Math.abs(D),N=Ln(S,b,M);return L<R*1.25?W(v,3+N+(L<R*.7?.8:0)):W(_,3+N+(L<R*1.9?-1:L<R*2.7?.7:0))},{skip:a}),o){let M=qe("leather",_,_,{seed:u});f("roll",i+r-1,M),f("foot roll",i,M)}return}if(t==="studded"){jr(n,"leather",e,i,r,s,{skip:a,ends:!1,name:l});let _=M=>W(d,M==="south"||M==="up"||M==="west"?5.4:2.2),v=Math.max(2,Math.floor((r-1)/3));for(let M=0;M<v;M++){let S=i+1.5+M*(r-4)/(v-1);c.cube(`${l} stud ${M}`,[e,S,0],[1,1,s+1],_,{rot:["z",45,[e,S+.5,0]],skip:["up","down","east","west"]}),c.cube(`${l} side stud ${M}`,[e,S,0],[s+1,1,1],_,{rot:["x",45,[e,S+.5,0]],skip:["up","down","south","north"]})}return}if(t==="rope"){let _=at("cloth",h.cloth||"linen",{span:.8}),v=(S,w,b,y,R,A)=>{let P=(w+hi[S]*y+b)%(3*A)/A;return W(_,(S==="up"?4.4:S==="down"?1.6:3.3+Ln(w,y,S))+(P<1?-.9:P<2?.5:0))};c.cube(l,[e,i,0],[s,r,s],v,{skip:a});let M=Math.min(6,Math.floor(r/2));for(let S=0;S<M;S++)f("turn "+(S+1),i+.4+S*(r-1.6)/Math.max(1,M-1),v,1,S%2?1:2,S%2?22.5:0);return}if(t==="scales"){let _=at("leather",h.leather,{span:.9});if(c.cube(l,[e,i,0],[s,r,s],(v,M,S,w,b,y)=>{if(v==="up"||v==="down")return W(_,2.4);let R=2*y,A=Math.floor(S/R),P=((M+A%2*y+hi[v]*w)%R+R)%R,D=S%R;return W(_,3+Ln(M,w,v)*.8+(D===0?1.3:D>=R-1?-1.4:.2)+(y>1&&D>=R-1&&(P===1||P===2)?1.2:0)+(P===0&&D?-.9:0))},{skip:a}),o)for(let[v,M]of[["top",i+r-1],["foot",i]])f("ring "+v,M,O(d,{glint:!1}));return}if(t==="wire"){let[_]=yc(n,"leather");c.cube(l,[e,i,0],[Math.max(2,s-1),r,Math.max(2,s-1)],(v,M,S,w,b,y)=>{if(v==="up"||v==="down")return W(d,2);let R=2*y,A=((S+(M+hi[v]*w>>1))%R+R)%R;return(S/y|0)%6===5?W(_,3+Ln(M,w,v)):W(d,(y===1?[4.2,2.6]:[4.8,4,3,2])[A]+Ln(M,w,v)*.5)},{skip:a});for(let v of[i,i+Math.floor(r/2),i+r-1])f("ring "+v,v,O(d,{glint:!1}),1,1);return}if(t==="ribbed"){let _=at("leather",h.leather,{span:.85}),v=(S,w,b,y,R,A)=>S==="up"?W(_,4.8):S==="down"?W(_,1):W(_,3.4+Ln(w,y,S)+(b<A?.8:b>=R-A?-.9:0));c.cube(l,[e,i,0],[Math.max(2,s-1),r,Math.max(2,s-1)],v,{skip:a});let M=Math.max(2,Math.floor(r/3));for(let S=0;S<M;S++)f("rib "+(S+1),i+Math.round(S*r/M+.3),v,2,S%2?0:1);return}if(t==="bamboo"){let _=at("cloth","linen",{c:[190,176,92],L:.7,span:.8}),v=(S,w,b,y,R,A)=>S==="up"||S==="down"?W(_,2.4):W(_,3.5+Ln(w,y,S)*1.1-(St(w,b/(5*A)|0,u)>.8?.7:0));c.cube(l,[e,i,0],[s,r,s],v,{skip:a});let M=Math.max(2,Math.round(r/4));for(let S=0;S<M;S++)f("node "+(S+1),i+Math.round((S+.5)*r/M),(w,b,y,R)=>W(_,w==="up"?4.8:w==="down"?1:2.4+Ln(b,R,w)),1,1);return}if(t==="vine"){c.cube(l,[e,i,0],[s,r,s],Qe(at("wood",h.wood),{seed:u}),{skip:a});let _=at("blade","jade",{L:.5,span:.9}),v=(S,w,b,y,R,A)=>W(_,S==="up"?4.6:S==="down"?1.4:3+Ln(w,y,S)),M=Math.max(2,Math.floor(r/3));for(let S=0;S<M;S++){let w=i+.5+S*(r-2)/(M-1||1);if(f("vine "+(S+1),w,v,1,1,S%2?-22.5:22.5),S%2===0){let b=S%4?1:-1;c.card(`${l} vine leaf ${S}`,"z",[e+b*(s/2+1.6),w,.3],4,3,(y,R,A,P,D)=>{let L=Math.abs((R+.5)/P-.5)*2,N=b>0?(y+.5)/A:1-(y+.5)/A;return L>Math.sin(Math.min(1,N*1.05)*Math.PI)**.7?null:W(_,L<.3?2.2:R<P/2?5:3.6)},{rot:["z",b*22.5,[e+b*s/2,w+1,0]]})}}return}if(t==="chain"){c.cube(l,[e,i,0],[s,r,s],qe("leather",...yc(n,"leather"),{seed:u,worn:0,len:r}),{skip:a});let _=at("metal","steel"),v=Math.max(3,Math.floor(r/2));for(let M=0;M<v;M++)f("link "+(M+1),i+.4+M*(r-1.6)/(v-1),(S,w,b,y,R,A)=>{let P=(w+hi[S]*y+M*A)%(3*A)/A;return W(_,(S==="up"?4.8:S==="down"?1.4:3.6+Ln(w,y,S))+(P<1?-2.2:P<2?1:0))},1,1,M%2?-22.5:22.5);return}let[p,x]=yc(n,t),m=qe(t,p,x,{seed:u,worn:h.worn??1,len:r});if(c.cube(l,[e,i,0],[s,r,s],m,{skip:a}),!o)return;if(t==="fur"){for(let[_,v]of[["top",i+r-3],["foot",i+1]]){c.cube(l+" cuff "+_,[e,v,0],[s+1,2,s+1],m,{});let M=(S,w,b,y,R)=>w<R+St(S,3,u)*2.2*R?m("south",S,w+1,b,y,R):null;for(let[S,w]of[["z",1],["z",-1],["x",1],["x",-1]])c.card(`${l} fringe ${_} ${S}${w}`,S,[e+(S==="x"?w*(s+1)/2:0),v-3,S==="z"?w*(s+1)/2:0],s+1,3,M,{sides:w>0?"front":"back",rot:[S==="z"?"x":"z",S==="z"?-w*22.5:w*22.5,[e+(S==="x"?w*(s+1)/2:0),v,S==="z"?w*(s+1)/2:0]]})}return}let g=(_,v,M)=>c.cube(`${l} ${_}`,[e,v,0],[s+1,1,s+1],(S,w,b,y,R,A)=>{let[P,D]=m(S,w,b+2*A,y,R,A);return W(P,S==="up"?4.4:S==="down"?1.6:3.2+(D-3)*.5+(b===0?.7:-.2))},M?{rot:["z",M,[e,v+.5,0]]}:{});g("roll",i+r-1),r>6&&g("askew turn",i+Math.round(r*.34),22.5),t==="cord"&&r>8&&g("second roll",i+r-3),r>5&&t!=="cord"&&c.card(l+" loose end","z",[e+(s+1)/2+.5,i+r-5,0],2,4,(_,v,M,S,w)=>{let b=_/M,y=v/S,R=1-y*.35;return b>R*.8||y>.7&&St(_,1,u)<(y-.7)*2.2?null:W(p,4.1-b*1.5-y*.5+(v%(2*w)<1?.4:0))},{rot:["z",22.5,[e+(s+1)/2,i+r-1,0]]})}var pm=["none","tassel","ribbon","strip","knot","feathers","beads","teeth","bell","coins","key","leaves","banner","chain","charm"];var mm=["straight","curved","joined","branch","bone","turned","rod"];var Jt=(n,t=!1)=>{let e=n;if(t){e=[];let i=n.length;for(let r=0;r<i;r++){let[s,a,o,l]=[n[(r+i-1)%i],n[r],n[(r+1)%i],n[(r+2)%i]];for(let c=0;c<6;c++){let h=c/6;e.push([0,1].map(u=>.5*(2*a[u]+(o[u]-s[u])*h+(2*s[u]-5*a[u]+4*o[u]-l[u])*h*h+(3*a[u]-s[u]-3*o[u]+l[u])*h**3)))}}}return(i,r)=>{let s=!1;for(let a=0,o=e.length-1;a<e.length;o=a++){let[l,c]=e[a],[h,u]=e[o];c>r!=u>r&&i<(h-l)*(r-c)/(u-c)+l&&(s=!s)}return s}},He=(n,t,e,i=e)=>(r,s)=>((r-n)/e)**2+((s-t)/i)**2<=1,Re=(...n)=>(t,e)=>n.some(i=>i(t,e)),Dn=(n,t)=>(e,i)=>n(e,i)&&!t(e,i),Le=n=>(t,e)=>n(Math.abs(t),e),ie=(n,t=5)=>{let e=[];for(let i=0;i<n.length-1;i++){let[r,s,a,o]=[n[Math.max(0,i-1)],n[i],n[i+1],n[Math.min(n.length-1,i+2)]];for(let l=0;l<t;l++){let c=l/t;e.push([0,1,2].map(h=>h===2?s[2]+(a[2]-s[2])*c:.5*(2*s[h]+(a[h]-r[h])*c+(2*r[h]-5*s[h]+4*a[h]-o[h])*c*c+(3*s[h]-r[h]-3*a[h]+o[h])*c**3)))}}return e.push(n.at(-1)),(i,r)=>{for(let s=0;s<e.length-1;s++){let[a,o,l]=e[s],[c,h,u]=e[s+1],d=c-a,f=h-o,p=Math.max(0,Math.min(1,((i-a)*d+(r-o)*f)/(d*d+f*f||1)));if(Math.hypot(i-a-d*p,r-o-f*p)<=l+(u-l)*p)return!0}return!1}},gm=(n,t,e,i)=>{let r=Math.floor(n/e),s=Math.floor(t/e),a=[99,0,0,0];for(let o=-1;o<2;o++)for(let l=-1;l<2;l++){let c=(r+l+.15+.7*St(r+l,s+o,i))*e,h=(s+o+.15+.7*St(r+l,s+o,i+1))*e,u=Math.hypot(n-c,t-h);u<a[0]&&(a=[u,St(r+l,s+o,i+2),n-c,t-h])}return a},dM={steel:(n,t,e,i)=>{let r=((n+t*.5)%9+9)%9;return 3+(r<1.5?1.5:r<3?.7:r>7?-.8:0)-(St(n*i>>1,t*i|0,e)>.92?.7:0)},forged:(n,t,e)=>{let i=gm(n,t,2.6,e);return 2.8+(i[2]+i[3]<-.6?-.7:i[2]+i[3]>.9?.6:0)+(i[1]-.5)*.8},stone:(n,t,e)=>{let i=gm(n,t,3.6,e);return 2+i[1]*2.6+(i[3]>.9?.6:i[3]<-1?-.5:0)},bone:(n,t,e,i)=>4-(St(Math.floor(n*i/2),Math.floor(t/3),e)>.84?1:0)-(Math.sin(n*.9+e)+Math.sin(t*.55+e*2))*.35,crystal:(n,t,e)=>{let i=((n*1.3-t*.42+e)%6+6)%6;return i<1?5.8:i<2.4?4.6:i<4?3.4:2.2},wood:(n,t,e,i)=>3.4+(St(Math.floor(n*i),Math.floor((t+St(Math.floor(n*i),1,e)*9)/6),e)-.5)*2.2,paint:(n,t,e,i)=>3.5-(St(n*i|0,t*i|0,e)>.94?.8:0),leaf:(n,t,e)=>3.4+(((t-Math.abs(n)*.8)%3+3)%3<.8?-.9:.3)},tr=(n,t,e,{kind:i="steel",sharp:r=()=>!1,edge:s=1.5,seed:a=1,light:o,chips:l,tone:c=0,vein:h}={})=>{let u={};return(d,f,p,x,m)=>{let g=u[m]||=(()=>{let P=new Uint8Array(p*x),D=new Float32Array(p*x).fill(99),L=new Float32Array(p*x),N=new Float32Array(p*x),X=(B,Z)=>B>=0&&Z>=0&&B<p&&Z<x&&P[Z*p+B];for(let B=0;B<x;B++)for(let Z=0;Z<p;Z++)P[B*p+Z]=t(e[0]+(Z+.5)/m,e[3]-(B+.5)/m)?1:0;let $=Math.ceil((s+1.2)*m)+1;for(let B=0;B<x;B++)for(let Z=0;Z<p;Z++){if(!X(Z,B))continue;let q=0,nt=0;for(let ct=-$;ct<=$;ct++)for(let xt=-$;xt<=$;xt++)if(!X(Z+xt,B+ct)){let Dt=Math.hypot(xt,ct),K=B*p+Z;Dt<D[K]&&(D[K]=Dt),Dt<2.9*Math.max(1,m*.8)&&(q+=xt/Dt/Dt,nt+=ct/Dt/Dt)}L[B*p+Z]=q,N[B*p+Z]=nt}return{on:P,far:D,dx:L,dy:N}})(),_=f*p+d;if(!g.on[_])return null;let v=e[0]+(d+.5)/m,M=e[3]-(f+.5)/m,S=g.far[_]-1,w=g.dx[_],b=g.dy[_],y=Math.hypot(w,b)||1,R=(-w*.65-b)/y,A=dM[i](v,M,a,m);if(l&&S<1&&St(d>>m-1,f>>m-1,a+5)<.3)return W(l,4.6+R);if(r(v,M)){let P=S/m;return S<.5?W(n,6-(R<-.5?.7:0)-(St(d,f,a)<.08?1.2:0)):P<s?W(n,5+R*.3-P*.25):P<s+(m>1?.6:.9)?W(n,1.9):W(n,A+c)}return h?.(v,M)?W(n,5.6,o||0):(S<.5?A=3.5+R*1.9:m>1&&S<1.5&&(A=A*.4+(3.4+R*1.2)*.6),W(n,A+c,0))}};var di=(n,t,e,i,r,s,a,o)=>n.cut(e,(l,c)=>i(l,c-t),[r[0],t+r[1],r[2],t+r[3]],s,{...a,sharp:a.sharp&&((l,c)=>a.sharp(l,c-t)),vein:a.vein&&((l,c)=>a.vein(l,c-t))},o),Zu=()=>!0;var Ec=(n,t,e,i,r=5)=>{let s=Math.max(1,Math.min(n.count,Math.floor((i+1)/7))),a=Wt(n.S,{groove:!0,dark:1,seed:n.sd});n.M.cube("blade plate",[0,t+e,0],[r,i,2],n.P.runes==="none"||n.count===0?a:n.letters(a,n.S,n.deck.slice(0,s),{x:Math.floor((r-3)/2),y:Math.max(1,Math.floor((i-s*7+2)/2)),gap:2}),{skip:["down"]})},xm={flame(n,t,e){let i=n.P.width-.2,r=Math.min(12,e*.3),s=n.P.width+2,a=(l,c)=>l>e-r?(i-.4)*(1-((l-e+r)/r)**1.5):i-.4+(l>6?1.25*Math.sin(l*.72+c):0),o=(l,c)=>c>=0&&c<e&&(l>0?l<a(c,0):-l<a(c,Math.PI));return di(n,t,"blade",o,[-s,0,s,e],n.S,{sharp:Zu,edge:1.2}),Ec(n,t,0,Math.min(9,e-6),3+2*(n.P.width>3)),n.M.cube("blade ridge",[0,t+9,0],[1,Math.max(1,e-9-Math.round(r)),1],l=>W(n.S,l==="south"||l==="west"?5.2:1.8),{rot:["y",45,[0,t,0]],skip:["down"]}),{inside:o,wide:s,tips:[[0,e-3],[i,e*.6],[-i,e*.45],[i,e*.25]]}},falchion(n,t,e){let i=n.P.width,r=h=>-1.8-Math.max(0,h-e*.72)*.05,s=h=>{let u=h/e;return u<.8?1.6+(i+1.6)*u**1.6*1.25:(1.6+(i+1.6)*.8**1.6*1.25)*Math.sqrt(Math.max(0,1-((u-.8)/.2)**2))-1.8*((u-.8)/.2)**2},a=(h,u)=>u>e*.82&&h<-1.8+(u-e*.82)*.75,o=Math.ceil(i*1.6)+3,l=(h,u)=>u>=0&&u<e&&h>r(u)&&h<s(u)&&!a(h,u);di(n,t,"blade",l,[-o,0,o,e],n.S,{sharp:(h,u)=>h>s(u)-3.2||u>e*.8,edge:1.7});let c=Math.round(e*.74);return n.M.cube("blade back",[-1.3,t,0],[2,c,2],O(n.S,{glint:!1}),{skip:["down"]}),n.M.cube("blade plate",[.6,t,0],[3,Math.min(10,c),1],Wt(n.S,{dark:.6,seed:n.sd}),{skip:["down"]}),{inside:l,wide:o,turn:!0,tips:[[1,e-3],[i,e*.8],[2,e*.55],[-1,e*.3]]}},twin(n,t,e){let i=n.P.width+1.4,r=Math.min(14,Math.round(e*.34)),s=Math.ceil(i)+2,a=u=>u>e-9?i-Math.max(0,u-e+9)*.16:i-(u<4?(4-u)*.4:0),o=u=>u<r?0:Math.min(1.7,(u-r)*.5+.4),h=Re((u,d)=>{let f=Math.abs(u);return d<0||d>=e||f>a(d)||f<o(d)?!1:d>e-8?f>o(d)+(d-e+8)*.32&&f<a(d)+.2:!0},(u,d)=>{let f=Math.abs(u),p=d-r-3;return f>i-.6&&f<i+1.6-p*.7&&p>0&&p<3});di(n,t,"blade",h,[-s,0,s,e],n.S,{sharp:(u,d)=>d>3,edge:1.1}),Ec(n,t,0,r-1);for(let u of[1,-1])n.M.cube(u>0?"right spine":"left spine",[u*(i+1.7)/2,t+r,0],[1,Math.max(1,e-r-10),1],d=>W(n.S,d==="south"||d==="west"?5:1.8),{rot:["y",45,[u*(i+1.7)/2,t,0]]});return n.gemmed&&n.M.cube("blade stone",[0,t+r+1,0],[2,2,2],n.stone(1),{rot:["z",45,[0,t+r+2,0]]}),{inside:h,wide:s,tips:[[i-1,e-3],[-i+1,e-3],[i,e*.6],[-i,e*.45]]}},broken(n,t,e){let i=n.P.width+.2,r=Math.round(e*.52),s=Math.ceil(i)+3,a=u=>r+1.6*Math.sin(u*1.9+1)+u*.55,o=(u,d)=>d>=0&&Math.abs(u)<i&&d<a(u),l=(u,d)=>o(u,d)&&d>a(u)-1.1;di(n,t,"blade",o,[-s,0,s,r+5],n.S,{sharp:Zu,edge:1.2,vein:(u,d)=>n.gemmed&&l(u,d),light:.6}),Ec(n,t,0,Math.max(3,r-5));let c=e-r;return[[-.4,r+3,i*1.05,c*.3,8,0],[1,r+3+c*.36,i*.85,c*.24,-14,1],[-.8,r+3+c*.64,i*.72,c*.34,10,2]].forEach(([u,d,f,p,x,m])=>{if(p<2)return;let g=Math.tan(x*Math.PI/180),_=(v,M)=>{let S=M-d,w=v-u-S*g;return S>0&&S<p&&Math.abs(w)<(m===2?f*(1-(S/p)**1.4):f-.4*Math.sin(S*2))&&!(S<.9+.8*Math.sin(w*2+m))};di(n,t,"blade piece "+(m+1),_,[-s,Math.floor(d),s,Math.ceil(d+p)],n.S,{sharp:Zu,edge:1,vein:(v,M)=>n.gemmed&&M-d<2&&_(v,M)&&!_(v,M-1),light:.5},{z:(m-1)*.4}),p>4&&n.M.cube("blade piece core "+(m+1),[Math.round(u*2)/2,t+Math.round(d+1),(m-1)*.4],[Math.max(1,Math.round(f)),Math.max(1,Math.round(p*.5)),1],Wt(n.S,{seed:n.sd+m}),{})}),{inside:(u,d)=>o(u,d)||d>r+3&&Math.abs(u)<i,wide:s,tips:[[0,e-2],[i,r],[-i,r-1],[1,r+c*.45]]}},crystal(n,t,e){let i=n.gemmed?n.P.gem:"moonstone",r=at("gem",i,{L:.64,span:1.05}),s=n.P.width+.2,a=Math.ceil(s)+4,o=Jt([[-s+1,0],[-s-.2,e*.22],[-s+.7,e*.5],[-1.6,e*.84],[.4,e],[s-1.4,e*.74],[s+.2,e*.4],[s-.4,e*.12],[s-1.2,0]]),l=Jt([[s-1,e*.1],[s+2.6,e*.34],[s+1.8,e*.42],[s-1,e*.3]]),c=Jt([[-s+1,e*.3],[-s-2.4,e*.52],[-s-1.4,e*.58],[-s+1.6,e*.46]]),h=Re(o,l,c);di(n,t,"blade",h,[-a,0,a,e],r,{kind:"crystal",sharp:(u,d)=>d>e*.5,edge:.9,vein:(u,d)=>Math.abs(u+.2)<.5&&d>3&&d<e*.7&&Math.floor(d)%6<4,light:.5}),n.M.cube("blade body",[0,t,0],[3,Math.round(e*.6),3],(u,d,f,p,x,m)=>W(r,u==="south"||u==="west"?4.8-(d+.5)/p*1.3:u==="up"?5.6:2.6+((d+f)%(7*m)<m?1.4:0)),{rot:["y",45,[0,t,0]],skip:["down"]});for(let u of[1,-1])n.M.cube(u>0?"right shard":"left shard",[u*2,t,0],[2,7,2],(d,f,p,x,m,g)=>W(r,d==="up"?5.8:d==="south"||d==="west"?4.8:2.4),{rot:["z",-u*22.5,[u*2,t,0]],skip:["down"]});return{inside:h,wide:a,tips:[[0,e-2],[s+2,e*.38],[-s-2,e*.55],[0,e*.7]]}},sawbone(n,t,e){let i=at("stone","bone"),r=n.P.width*.6+.6,s=Math.ceil(r)+4,a=h=>r*(1-h/e*.35)*(h>e-4?Math.sqrt(Math.max(0,1-((h-e+4)/4)**2)):1),o=4,l=(h,u)=>{let d=(u-4+80)%o,f=2.8-u/e*.8;return u>4&&u<e-4&&d<2.4&&h<a(u)+f*(1-Math.abs(d-.9)/1.5)},c=(h,u)=>u>=0&&u<e&&(Math.abs(h)<a(u)||l(Math.abs(h),u));return di(n,t,"blade",c,[-s,0,s,e],i,{kind:"bone",sharp:(h,u)=>Math.abs(h)>a(u)+.4,edge:.8}),n.M.cube("blade body",[0,t,0],[2,Math.round(e*.8),2],Ae(i,{seed:n.sd}),{skip:["down"]}),n.M.cube("blade root",[0,t,0],[Math.max(3,Math.round(r*2)),4,3],qe("cord",at("leather",n.P.leather,{span:.8}),at("leather","tan",{span:.7}),{seed:n.sd,len:4}),{}),{inside:c,wide:s,tips:[[0,e-2],[r+1,e*.6],[-r-1,e*.4],[0,e*.5]]}},headsman(n,t,e){let i=n.P.width+1.2,r=Math.ceil(i)+2,s=He(0,e-6,1.3),a=(l,c)=>c>=0&&c<e-Math.max(0,Math.abs(l)-i+2)*.8&&Math.abs(l)<i-(c<3?(3-c)*.7:0)&&!s(l,c);di(n,t,"blade",a,[-r,0,r,e],n.S,{sharp:(l,c)=>Math.abs(l)>i-3,edge:1.4});let o=e-11;return Ec(n,t,0,o),{inside:a,wide:r,tips:[[i,e-2],[-i,e-2],[i,e*.5],[-i,e*.35]]}},toothed(n,t,e){let i=at("stone",n.P.stone||"obsidian"),r=n.P.width-.4,s=Math.ceil(r)+4,a=(u,d)=>d>=0&&d<e&&Math.abs(u)<r-Math.max(0,d-e+3)*.7-(d<5?(5-d)*.3:0),o=(u,d)=>{let f=Math.abs(u),p=Math.floor((d-5)/5),x=((d-5)/5-p)*5;return d>5&&d<e-2&&x<4.3&&f>r-.8&&f<r+2.4*(1-Math.abs(x-2.1)/2.9)+(St(p,u>0?1:2,n.sd)-.5)*.8},l=Re(a,o);di(n,t,"blade",a,[-s,0,s,e],n.timber,{kind:"wood"}),di(n,t,"blade flakes",o,[-s,0,s,e],i,{kind:"stone",sharp:u=>Math.abs(u)>r+.6,edge:.9},{z:.15});let c=Qe(n.timber,{seed:n.sd}),h=e-5;n.M.cube("blade board",[0,t,0],[Math.max(3,Math.round(r*2)-3|1),h,2],n.count&&n.P.runes!=="none"&&r>2.4?n.letters(c,n.timber,n.deck.slice(0,Math.max(1,Math.min(n.count,Math.floor(h/8)))),{x:Math.floor((Math.max(3,Math.round(r*2)-3|1)-3)/2),y:3}):c,{skip:["down"]});for(let u of[2,Math.round(e*.5)])n.M.cube("blade cord "+u,[0,t+u,0],[Math.round(r*2)+1,2,3],qe("cord",at("leather",n.P.leather,{span:.8}),at("leather","tan",{span:.7}),{seed:n.sd,len:2}),{});return{inside:l,wide:s,tips:[[0,e-2],[r+2,e*.6],[-r-2,e*.4],[r+2,e*.25]]}},sickle(n,t,e){let i=n.P.width*.35+1.3,r=e*.42,s=e*.29,a=s*.55,o=r+s*.92,l=s+i*.9,c=Math.ceil(a+l)+1,h=(p,x)=>x>=0&&x<r+2&&Math.abs(p)<i-.2,u=(p,x)=>{let m=p-a,g=x-o,_=Math.hypot(m,g),v=Math.atan2(g,m),M=(v+Math.PI*2)%(Math.PI*2),S=M<.55?null:(Math.PI*1.32-M)/(Math.PI*1.32-.55);if(S===null||M>Math.PI*1.32)return!1;let w=i*(1.05+.55*Math.sin(Math.min(1,S*1.2)*Math.PI))*(S>.82?(1-S)/.18:1);return _<s+w*.55&&_>s-w*.75},d=Re(h,u);di(n,t,"blade",d,[-c,0,c,e+2],n.S,{sharp:(p,x)=>x>r&&Math.hypot(p-a,x-o)>s-.6,edge:1.4}),n.M.cube("blade stem",[0,t,0],[i>2?3:1,Math.round(r),2],n.S&&Wt(n.S,{groove:i>2,dark:.6,seed:n.sd}),{skip:["down"]});let f=5;for(let p=0;p<f;p++){let x=Math.PI*(1.18-p*.19),m=a+Math.cos(x)*(s-.4),g=o+Math.sin(x)*(s-.4),_=(x-Math.PI)*180/Math.PI,v=[-45,-22.5,0,22.5,45].reduce((S,w)=>Math.abs(w-_)<Math.abs(S-_)?w:S,0),M=Math.max(2,Math.round(s*.62));Math.abs(_)<60&&n.M.cube("blade back "+(p+1),[m,t+g-M/2,p%2?.05:-.05],[1,M,1],S=>W(n.S,S==="south"||S==="west"?4.8:1.8),{rot:["z",v,[m,t+g,0]]})}return{inside:d,wide:c,tips:[[a,e-1],[a-s,o],[a+s*.8,o+s*.5],[0,r*.6]]}}};var fM=["up","down","east","west"],Hs=(n,t)=>n.gemmed?Pn(at("gem",n.P.gem),{light:t}):O(at("metal",n.P.metal)),cn=n=>at("metal",n.P.metal),Vs=(n,t)=>at("cloth",n.P.cloth||"red",t),qn=(n,t,e,i,r,s={},{axis:a="z",at:o=0,z:l=0,rot:c,sides:h}={})=>n.M.card(t,a,a==="z"?[(i[0]+i[2])/2+o,i[1],l]:[l+o,i[1],(i[0]+i[2])/2],i[2]-i[0],i[3]-i[1],tr(r,e,i,{seed:n.sd,...s}),{rot:c,sides:h}),Ya={skull(n,t,e){let i=at("stone","bone"),r=Ae(i,{seed:n.sd}),s=(a,o,l,c,h,u)=>{let d=Math.abs((o+.5)/u-c/u/2),f=l/u;return(a==="south"||a==="north")&&d>.5&&d<2&&f>1.4&&f<3.2?n.gemmed&&d>.9&&d<1.8&&f>1.9&&f<3?W(n.light,5,1):W(i,0):r(a,o,l,c,h,u)};n.M.cube("pommel skull",[t,-1,0],[5,4,5],s,{}),n.M.cube("pommel jaw",[t,-3,0],[3,2,4],(a,o,l,c,h,u)=>(a==="south"||a==="north")&&(o/u|0)%2?W(i,1):r(a,o,l,c,h,u),{}),n.M.cube("pommel collar",[t,2.4,0],[e+1,1,e+1],O(cn(n),{glint:!1}),{})},star(n,t,e){let i=cn(n);qn(n,"pommel star",(s,a)=>{let o=s,l=a+1.5,c=Math.atan2(o,l),h=Math.hypot(o,l),u=Math.PI*2/5,d=Math.abs((c%u+u*1.5)%u-u/2)/(u/2);return h<2+3.4*(1-d)**1.1},[-6,-7,6,4],i,{tone:.5},{at:t}),n.M.cube("pommel star heart",[t,-3,0],[3,3,3],Hs(n,.8),{rot:["z",45,[t,-1.5,0]]}),n.M.cube("pommel collar",[t,2,0],[e+1,1,e+1],O(i,{glint:!1}),{})},crown(n,t,e){let i=cn(n);n.M.cube("pommel crown",[t,1,0],[6,2,6],O(i),{});for(let[r,s]of[[2.5,2.5],[-2.5,2.5],[2.5,-2.5],[-2.5,-2.5]])n.M.cube(`pommel crown point ${r} ${s}`,[t+r,-1.5,s],[1,3,1],O(i,{glint:!1}),{});n.M.cube("pommel stone",[t,-2,0],[3,3,3],Hs(n,1),{rot:["y",45,[t,0,0]]})},moon(n,t,e){let i=cn(n),r=Dn(He(0,-2.6,4.6),He(0,-4.8,3.9));qn(n,"pommel moon",r,[-5,-7,5,3],i,{tone:.5},{at:t}),qn(n,"pommel moon across",r,[-5,-7,5,3],i,{tone:.5},{axis:"x",at:t}),n.M.cube("pommel",[t,1,0],[e+1,2,e+1],O(i),{}),n.M.cube("pommel stone",[t,-3.5,0],[2,2,2],Hs(n,1),{rot:["z",45,[t,-2.5,0]]})},acorn(n,t,e){let i=at("wood",n.P.wood),r=Qe(i,{seed:n.sd}),s=at("wood","walnut");n.M.cube("pommel cup",[t,1,0],[6,2,6],(a,o,l,c,h,u)=>W(s,(a==="up"?4:a==="down"?1:2.8)+((o/u+l/u|0)%2?.9:-.4)),{}),n.M.cube("pommel nut",[t,-2,0],[5,3,5],r,{}),n.M.cube("pommel nut low",[t,-4,0],[3,2,3],r,{skip:["up"]}),n.M.cube("pommel nut tip",[t,-5,0],[1,1,1],r,{skip:["up"]})},paw(n,t,e){let i=at("leather",n.P.leather,{span:.85}),r=qe("fur",i,i,{seed:n.sd,worn:0}),s=at("stone","bone");n.M.cube("pommel paw",[t,-1,0],[5,4,5],r,{}),n.M.cube("pommel paw wide",[t,-2,.5],[6,3,6],r,{});for(let a of[-2,0,2])n.M.cube("pommel claw "+(a+3),[t+a,-4,3.4],[1,3,1],o=>W(s,o==="south"||o==="west"?5:2.6),{rot:["x",-22.5,[t+a,-1,3.4]]})},bell(n,t,e){let i=cn(n),r=O(i);n.M.cube("pommel loop",[t,2,0],[2,1,2],r,{}),n.M.cube("pommel bell top",[t,0,0],[4,2,4],r,{}),n.M.cube("pommel bell",[t,-3,0],[5,3,5],r,{}),n.M.cube("pommel bell rim",[t,-4,0],[7,1,7],O(i,{glint:!1}),{}),n.M.cube("pommel clapper",[t,-5.4,0],[2,2,2],Hs(n,.7),{rot:["y",45,[t,0,0]]})},gear(n,t,e){let i=cn(n),r=(s,a)=>{let o=Math.hypot(s,a+1.6),l=Math.atan2(a+1.6,s);return o>1.5&&o<(Math.cos(l*8)>.1?5:3.9)};qn(n,"pommel gear",r,[-6,-7,6,4],i,{tone:.3},{at:t,z:.8}),qn(n,"pommel gear back",r,[-6,-7,6,4],i,{tone:-.4},{at:t,z:-.8}),n.M.cube("pommel axle",[t,-2.6,0],[2,2,4],O(at("metal","steel")),{rot:["z",45,[t,-1.6,0]]}),n.M.cube("pommel collar",[t,2,0],[e+1,1,e+1],O(i,{glint:!1}),{})},lantern(n,t,e){let i=cn(n),r=O(i,{glint:!1}),s=n.gemmed?n.light:Jr("amber");n.M.cube("pommel lamp roof",[t,1.5,0],[5,1,5],r,{}),n.M.cube("pommel lamp light",[t,-2.5,0],[3,4,3],(a,o,l,c,h)=>W(s,3.6+(1-Math.abs((l+.5)/h-.5)*2)*2.2,1),{});for(let[a,o]of[[2,2],[-2,2],[2,-2],[-2,-2]])n.M.cube(`pommel lamp bar ${a} ${o}`,[t+a,-2.5,o],[1,4,1],r,{});n.M.cube("pommel lamp foot",[t,-3.5,0],[6,1,6],O(i),{})},tooth(n,t,e){let i=at("stone","bone"),r=ie([[0,3,1.9],[.6,-1,1.7],[2.2,-5,.9],[4,-7,.3]]);qn(n,"pommel tooth",r,[-3,-8,5,4],i,{kind:"bone"},{at:t}),n.M.cube("pommel tooth root",[t+.3,-2,0],[3,5,2],Ae(i,{seed:n.sd}),{}),n.M.cube("pommel binding",[t,1.6,0],[e+1,2,e+1],qe("cord",Vs(n,{span:.8}),Vs(n,{span:.8}),{seed:n.sd}),{})},cage(n,t,e){let i=cn(n),r=Le(ie([[1.2,2.4,.5],[3.6,0,.6],[3.6,-3,.6],[1,-5.6,.5]]));qn(n,"pommel cage",r,[-5,-7,5,3],i,{tone:.5},{at:t}),qn(n,"pommel cage across",r,[-5,-7,5,3],i,{tone:.5},{axis:"x",at:t}),n.M.cube("pommel cage stone",[t,-3,0],[3,3,3],Hs(n,1),{rot:["y",45,[t,0,0]]}),n.M.cube("pommel cage top",[t,1.5,0],[e+1,2,e+1],O(i),{}),n.M.cube("pommel cage foot",[t,-6.5,0],[2,1,2],O(i),{})},sprout(n,t,e){let i=at("blade","jade"),r=at("wood",n.P.wood);n.M.cube("pommel root",[t,0,0],[e,3,e],Qe(r,{seed:n.sd}),{rot:["y",45,[t,0,0]]});let s=(a,o)=>Math.abs(a)<2*Math.sin(Math.max(0,Math.min(1,(1-o)/6.4))*Math.PI)**.7;for(let[a,o]of[["right",["z",45,[t,1,0]]],["left",["z",-45,[t,1,0]]]])qn(n,"pommel leaf "+a,s,[-3,-6,3,2],i,{kind:"leaf"},{at:t,rot:o});qn(n,"pommel leaf across",s,[-3,-6,3,2],i,{kind:"leaf"},{axis:"x",at:t})}},Tc={none(){},bands(n,t,e,i){for(let r of[1,3,5])n.M.cube("collar band "+r,[t,e-r,0],[i+2,1,i+2],O(cn(n),{glint:!1}),{})},spiked(n,t,e,i){let r=O(cn(n));n.M.cube("collar",[t,e-3,0],[i+2,3,i+2],r,{});let s=a=>W(cn(n),a==="up"||a==="south"?5.4:2.4);n.M.cube("collar spikes side",[t,e-2.5,0],[i+7,2,2],s,{}),n.M.cube("collar spikes front",[t,e-2.5,0],[2,2,i+7],s,{}),n.M.cube("collar tips side",[t,e-2,0],[i+11,1,1],s,{}),n.M.cube("collar tips front",[t,e-2,0],[1,1,i+11],s,{})},rope(n,t,e,i){let r=at("cloth","linen",{span:.85}),s=qe("cord",r,r,{seed:n.sd,worn:0});for(let a=0;a<4;a++)n.M.cube("collar rope "+(a+1),[t,e-2-a*1.5,a%2?.05:-.05],[i+2,1,i+2],s,a%2?{rot:["z",22.5,[t,e-1.5-a*1.5,0]]}:{})},jeweled(n,t,e,i){n.M.cube("collar",[t,e-5,0],[i+2,5,i+2],O(cn(n)),{});let r=Hs(n,.7),s=["z",45,[t,e-2.5,0]];n.M.cube("collar stone front",[t+.06,e-3.5,0],[2,2,i+3],r,{rot:s,skip:fM}),n.M.cube("collar stone side",[t+.13,e-3.5,0],[i+3,2,2],r,{rot:["x",45,[t,e-2.5,0]]})},petals(n,t,e,i){let r=Vs(n),s=(a,o)=>Math.abs(a)<2.6*Math.sin(Math.max(.05,Math.min(1,(o-e+6)/7))*Math.PI*.75)&&o<e+1;for(let[a,o,l]of[["z","x",1],["z","x",-1],["x","z",1],["x","z",-1]]){let c=l*(i/2+.4);n.M.card(`collar petal ${a}${l}`,a,a==="z"?[t,e-6,c]:[t+c,e-6,0],6,7,tr(r,s,[-3,e-6,3,e+1],{kind:"paint",seed:n.sd}),{rot:[o,(a==="z"?1:-1)*l*22.5,a==="z"?[t,e-6,c]:[t+c,e-6,0]]})}n.M.cube("collar ring",[t,e-6.5,0],[i+1,1,i+1],O(cn(n)),{})},bones(n,t,e,i){let r=at("stone","bone"),s=Ae(r,{seed:n.sd});for(let[a,o]of[[0,22.5],[1,-22.5]])n.M.cube("collar bone "+a,[t,e-4+a*.1,a?i/2+1:-i/2-1],[i+7,1,1],s,{rot:["z",o,[t,e-3.5,0]]});n.M.cube("collar cord",[t,e-4,0],[i+1,2,i+1],qe("cord",Vs(n,{span:.8}),Vs(n,{span:.8}),{seed:n.sd}),{})},fur(n,t,e,i){let r=at("leather",n.P.leather,{span:.85}),s=qe("fur",r,r,{seed:n.sd+3,worn:0}),a=(o,l,c,h,u)=>l<2*u+St(o,3,n.sd)*2*u?s("south",o,l+1,c,h,u):null;n.M.cube("collar fur",[t,e-2,0],[i+3,2,i+3],s,{});for(let[o,l]of[["z",1],["z",-1],["x",1],["x",-1]]){let c=l*(i+3)/2,h=o==="z"?[t,e-2,c]:[t+c,e-2,0];n.M.card(`collar fringe ${o}${l}`,o,[h[0],e-6,h[2]],i+3,4,a,{sides:l>0?"front":"back",rot:[o==="z"?"x":"z",o==="z"?-l*22.5:l*22.5,h]})}}},pM={heart:[".#.#.","#####","#####",".###.","..#.."],star:["...#...","...#...","#######",".#####.","..###..",".##.##.",".#...#."],drop:["..#..","..#..",".###.","#####","#####",".###."],eye:["..###..",".#####.","#######",".#####.","..###.."],moon:[".###..","###...","##....","##....","###...",".###.."]},bm=["heart","star","drop","eye","moon","cluster"];function _m(n,t,e,i,r){let{M:s,P:a}=n,o=Pn(at("gem",a.gem),{light:r}),l=a.cut;if(l==="cluster")return[[0,0,0],[-1.6,-1.1,22.5],[1.7,-.8,-22.5]].forEach(([p,x,m],g)=>s.cube("stone "+(g+1),[p,t+x-1.5+(g?0:.6),0],[g?1:2,g?2:3,e+2-g*.5|0],o,{rot:["z",m,[p,t+x,0]],skip:["down"]})),!0;let c=pM[l];if(!c)return!1;let h=(i+1<5&&l!=="eye",0),u=c[0].length,d=c.length,f={};for(let p of[1,-1])s.card(p>0?"stone":"stone back","z",[0,t-d/2,p*(e/2+.35)],u,d,(x,m,g,_,v)=>(f[v]||=wc(c,v))[m]?.[x]?l==="eye"&&Math.abs((x+.5)/v-u/2)<.8&&Math.abs((m+.5)/v-d/2)<2.1?W(at("stone","obsidian"),0):o("south",x,m,g,_,v):null,{sides:p>0?"front":"back"});return!0}var Ac={none(){},rim(n,t,e,i){let r=cn(n),s=i*.75+1.2,a=(l,c)=>{let h=Math.abs(l)+Math.abs(c-t);return h<s+1.3&&h>s-.2},o=[-6,Math.floor(t-6),6,Math.floor(t-6)+12];for(let l of[1,-1])qn(n,l>0?"stone rim":"stone rim back",a,o,r,{tone:1},{z:l*(e/2+.22),sides:l>0?"front":"back"})},rays(n,t,e,i){let r=cn(n),s=(o,l)=>{let c=o,h=l-t,u=Math.hypot(c,h),d=Math.atan2(h,c);return u<i*.8+.6+2.6*Math.max(0,Math.cos(d*8))},a=[-7,Math.floor(t-7),7,Math.floor(t-7)+14];for(let o of[1,-1])qn(n,o>0?"stone rays":"stone rays back",s,a,r,{tone:.8},{z:o*(e/2+.16),sides:o>0?"front":"back"})},claws(n,t,e,i){let r=O(cn(n),{glint:!1}),s=i/2+.6;for(let[a,o,l]of[[1,1,1],[2,-1,1],[3,1,-1],[4,-1,-1]])n.M.cube("stone claw "+a,[o*s,t+l*s-1,0],[1,2,e+2],r,{rot:["z",o*l*-45,[o*s,t+l*s,0]]})}},Qr=(n,t,e)=>{let i=Math.floor(n),r=Math.floor(t),s=c=>c*c*(3-2*c),a=s(n-i),o=s(t-r),l=(c,h)=>St(i+c,r+h,e);return(l(0,0)*(1-a)+l(1,0)*a)*(1-o)+(l(0,1)*(1-a)+l(1,1)*a)*o},vm={plain:null,rust:n=>{let t=at("metal","copper",{c:[150,78,44],L:.5});return(e,i,r,s)=>{let a=Qr(e*.45,i*.45,s)*.7+Qr(e*1.3,i*1.3,s+1)*.3;return a>.54?[t,Math.min(5,r*.7+.6+(a>.66?-.8:.4))]:null}},cracked:n=>{let t=n.gemmed?n.light:Jr("amber");return(e,i,r,s)=>{let a=e*.3+Qr(e*.4,i*.25,s)*3,o=i*.15+Qr(e*.4,i*.5,s+2)*2.4,l=Math.abs(a%1-.5),c=Math.abs(o%1-.5),h=Math.min(l,c);return h<.045?[t,5,.3]:h<.1?[n.S,.1]:null}},gilded:n=>{let t=at("metal",n.P.metal==="gold"||n.P.metal==="dark"?"brass":n.P.metal);return(e,i,r)=>r>=5.4?[t,5]:r>=4.8?[t,3.4]:null},waves:()=>(n,t,e,i,r)=>{let s=Math.sin(t*.85+Math.sin(n*.9+i)*1.7+Qr(n*.4,t*.2,i)*4);return e>5.2?null:[r,e+(s>.55?1.5:s<-.55?-1.2:0)]},night:n=>{let t=at("stone","obsidian",{c:[44,38,96],L:.36,min:.09}),e=Jr("moonstone");return(i,r,s,a)=>s>5.2?null:St(i*2|0,r*2|0,a+9)>.955?[e,5.6]:[t,s*.8+(Qr(i*.3,r*.22,a)>.6?1.6:0)]},mossy:()=>{let n=at("stone","moss",{c:[84,122,60],min:.08});return(t,e,i,r)=>{let s=Qr(t*.5,e*.42,r+4)+(St(t*2|0,e*2|0,r)-.5)*.3;return s>.62?[n,2+(s-.62)*7+i*.2]:null}},tipped:n=>{let t=n.gemmed?at("gem",n.P.gem,{L:.66}):at("metal","copper",{c:[240,110,40],L:.66});return(e,i,r,s,a,o)=>o+(St(e*2|0,i*2|0,s)-.5)*.16>.68?[t,r+.4]:null},striped:n=>{let t=Vs(n);return(e,i,r)=>{let s=((e+i)%7+7)%7;return r<5.4&&s<2.4?[t,r]:null}}};var Ju=["up","down","east","west"],Mm=Math.PI/180;var $a=(n,t,e=5,i=2,r="collar")=>n.M.cube(r,[0,t,0],[e,i,e],O(n.gold,{glint:!1}),{});var Za=n=>(t,e,i,r,s,a)=>W(n,t==="up"||t==="west"?5.6:t==="down"||t==="east"?1.6:i<a?5.6:3.6),wm=(n,t,e,i,{spikes:r=4,lite:s}={})=>{let{M:a,S:o,sd:l}=n,c=i*2,h=ci(o,{seed:l}),u=r;a.cube("ball",[t,e-i+1,0],[c-2,c-2,c-2],h,{});let d=Math.max(2,c-4),f=(c-d)/2;a.cube("ball side",[t,e-i+f,0],[c,d,d],h,{}),a.cube("ball tall",[t,e-i,0],[d,c,d],h,{}),s||a.cube("ball deep",[t,e-i+f,0],[d,d,c],h,{});let p=Za(o),x=c+u;a.cube("spike side",[t,e-1,0],[x,2,2],p,{}),a.cube("spike deep",[t,e-1,0],[2,2,x],p,{}),s||(a.cube("spike side tip",[t,e-.5,0],[x+3,1,1],p,{}),a.cube("spike deep tip",[t,e-.5,0],[1,1,x+3],p,{})),u>3&&(a.cube("spike up",[t,e+i,0],[2,2,2],p,{skip:["down"]}),a.cube("spike up tip",[t,e+i+2,0],[1,2,1],p,{skip:["down"]}));let m=(v,M)=>{v-=t,M-=e;let S=Math.atan2(M,v),w=Math.round(S/(Math.PI/4))*Math.PI/4,b=Math.hypot(v,M),y=b*Math.cos(S-w),R=Math.abs(b*Math.sin(S-w)),A=i+u-(Math.round(w/(Math.PI/4))%2?.2:0);return y>i*.8&&y<A&&R<1.8*(1-(y-i*.8)/(A-i*.8))+.28},g=Math.ceil(i+u),_=[t-g,e-g,t+g,e+g];n.cut("spikes",m,_,o,{kind:"steel",tone:.6}),n.cut("spikes across",(v,M)=>m(v+t,M),[-g,e-g,g,e+g],o,{kind:"steel",tone:.6},{axis:"x",z:t}),a.card("spikes round","y",[t,e,0],g*2,g*2,tr(o,(v,M)=>m(v+t,M+e),[-g,-g,g,g],{seed:l,tone:.6}),{}),n.solid(t-i,e-i,t+i,e+i)},ym={flanged(n,t){let{M:e,S:i,gold:r,sd:s,P:a}=n,o=a.size+2.6,l=12;$a(n,t-4),e.cube("core",[0,t-2,0],[4,l+1,4],O(r),{skip:["down"]});let c=Le(Jt([[0,t-1],[2,t-1],[o,t+4.5],[o+.4,t+7],[o-3,t+l-1],[0,t+l-1]])),h=[-Math.ceil(o+1),t-1,Math.ceil(o+1),t+l-1],u={sharp:p=>Math.abs(p)>3,edge:1.1};n.cut("flange",c,h,i,u),n.cut("flange across",c,h,i,u,{axis:"x"}),n.cut("flange turned",c,h,i,u,{rot:["y",45,[0,t,0]]}),n.cut("flange turned across",c,h,i,u,{axis:"x",rot:["y",45,[0,t,0]]});let d=Wt(i,{seed:s}),f=Math.round(o*2-3);return e.cube("flange rib",[0,t+3,0],[f,5,1],d,{}),e.cube("flange rib across",[0,t+3,0],[1,5,f],d,{}),e.cube("crown",[0,t+l-1,0],[5,2,5],O(r),{}),n.gemmed?(e.cube("crown stone",[0,t+l+1,0],[3,3,3],Pn(at("gem",a.gem),{light:1}),{rot:["y",45,[0,t,0]],skip:["down"]}),n.solid(-2,t+l,2,t+l+4),t+l+4):(e.cube("point",[0,t+l+1,0],[2,3,2],Za(r),{rot:["y",45,[0,t,0]],skip:["down"]}),t+l+4)},star(n,t){let{P:e}=n,i=e.size;return $a(n,t-3),n.M.cube("neck",[0,t-1,0],[4,3,4],O(n.gold),{}),wm(n,0,t+i+1,i),t+i*2+5},flail(n,t){let{M:e,S:i,P:r,gold:s,sd:a}=n,o=r.size-1,l=r.links*2+o+1,c=2.5,h=t+2;$a(n,t-4),e.cube("cap",[0,t-1,0],[5,4,5],O(s),{}),e.cube("cap top",[0,t+3,0],[3,1,3],O(s,{glint:!1}),{skip:["down"]}),e.cube("eye",[c+.5,h-1.5,0],[2,3,1],O(i),{});let u=d=>{let f=Math.sin(d*Mm),p=Math.cos(d*Mm),x=M=>[c+1.5+M*f,h-M*p];for(let M=0;M<r.links;M++){let[S,w]=x(M*2+.8),b=["z",d>34?45:22.5,[S,w,0]];M%2?e.cube("link "+(M+1),[S,w-1.5,0],[1,3,2],O(i,{glint:!1}),{rot:b}):e.card("link "+(M+1),"z",[S,w-1.5,.15],3,3,n.cutout(i,["###","#.#","###"]),{rot:b})}let[m,g]=x(l),_=Math.round(m*2)/2,v=Math.round(g*2)/2;wm(n,_,v,o,{spikes:3,lite:!0})};if(r.sway===!1)u(38);else{let d=[22,29,38,47,54],f=[2,3,3,4,4,4,3,3,2,1,1,0,0,0,1,1];d.forEach((p,x)=>{let m=f.flatMap((g,_)=>g===x?[_]:[]);e.pose(x,m,()=>u(p))})}return t+5},studded(n,t){let{M:e,gold:i,S:r,timber:s,sd:a,P:o}=n,l=Qe(s,{seed:a,joint:""}),c=o.size,h=t-1;[[4,4],[c+1,5],[c+2,5],[c+3,5]].forEach(([d,f],p)=>{n.box("club "+(p+1),0,h,0,d,f,d,l),h+=f}),e.cube("club end",[0,h,0],[c+1,1,c+1],l,{skip:["down"]}),e.cube("band low",[0,t+2,0],[c+2,1,c+2],O(i,{glint:!1}),{}),e.cube("band high",[0,h-6,0],[c+4,1,c+4],O(i,{glint:!1}),{});let u=Za(r);for(let[d,f,p]of[[1,t+5,c+2],[2,t+10,c+3],[3,t+15.5,c+4]])n.box("stud side "+d,0,f,0,p+2,2,2,u,{}),e.cube("stud front "+d,[0,f,0],[2,2,p+2],u,{skip:Ju});for(let d of[1,-1])e.cube("stud corner "+(d>0?1:2),[0,t+13,0],[1,1,c+7],u,{rot:["y",d*45,[0,t,0]]});return h+1},bat(n,t){let{M:e,S:i,timber:r,sd:s,P:a}=n,o=Qe(r,{seed:s,joint:""}),l=a.size;n.box("bat neck",0,t-1,0,4,6,4,o),n.box("bat",0,t+5,0,l+1,14,l+1,o),e.cube("bat turned",[0,t+6,0],[l,12,l],o,{rot:["y",45,[0,t,0]]}),e.cube("bat end",[0,t+19,0],[l-1,1,l-1],o,{skip:["down"]});let c=Za(at("metal",a.metal,{L:.5}));return[[t+7,22.5,"z"],[t+9,-22.5,"x"],[t+11,-22.5,"z"],[t+13,22.5,"x"],[t+15,22.5,"z"],[t+17,0,"x"],[t+17.5,-22.5,"z"]].forEach(([u,d,f],p)=>{let x=l+6+l%2;f==="z"?(n.box("nail "+p,0,u,0,x,1,1,c,{rot:["z",d,[0,u+.5,0]]}),e.cube("nail head "+p,[(p%2?1:-1)*x/2,u-.5,0],[1,2,2],c,{rot:["z",d,[0,u+.5,0]]})):e.cube("nail "+p,[0,u,0],[1,1,x],c,{rot:["x",d,[0,u+.5,0]]})}),e.cube("tape",[0,t+2,0],[5,3,5],qe("cloth",at("cloth",a.cloth,{span:.8}),at("cloth","linen",{span:.8}),{seed:s,worn:a.worn,len:3}),{}),t+20},burl(n,t){let{M:e,timber:i,rock:r,sd:s,P:a}=n,o=Xn(i,{seed:s,joint:""}),l=a.size;n.box("burl",0,t-1,0,l+4,l+5,l+3,o,{rot:["z",22.5,[0,t+4,0]]}),e.cube("burl turned",[0,t+1,0],[l+3,l+2,l+3],o,{rot:["y",45,[0,t,0]]}),n.box("burl left",-l+.5,t+l-1,0,4,4,4,o,{rot:["z",-22.5,[-l,t+l,0]]}),n.box("burl right",l-.5,t,.5,4,4,5,o,{rot:["z",45,[l,t+2,0]]}),n.box("burl crown",1,t+l+3,0,4,3,4,o,{rot:["z",-22.5,[1,t+l+3,0]]});let c=ui(r,{seed:s});e.cube("stone front",[-1,t+2,0],[4,4,l+6],c,{rot:["z",45,[-1,t+4,0]],skip:Ju}),e.cube("stone side",[0,t+4,.5],[l+7,3,3],c,{rot:["x",45,[0,t+5.5,.5]]}),n.solid(-l-3,t+3,l+3,t+7);for(let h of[1,-1])e.cube("root "+(h>0?1:2),[h*2,t-5,0],[2,6,2],o,{rot:["z",-h*22.5,[h*2,t,0]]});return t+l+6},bone(n,t){let{M:e,sd:i,P:r}=n,s=at("stone","bone"),a=Ae(s,{seed:i}),o=r.size;n.box("bone neck",0,t-3,0,5,8,4,a);for(let c of[1,-1])n.box(c>0?"right knuckle":"left knuckle",c*(o-.5),t+4,0,o+1,o+1,o+2,a,{rot:["z",c*45,[c*(o-.5),t+4+o/2,0]]}),n.box(c>0?"right bulge":"left bulge",c*(o-1),t+3.5,0,o,o+2,o+3,a,{});e.cube("bone saddle",[0,t+4,0],[4,o,o+1],a,{});let l=c=>Jt(c,!0);return n.cut("teeth",Le(Jt([[o+1,t+9],[o+6,t+10.5],[o+2,t+6],[o+5.5,t+5],[o+1,t+3.5]])),[-o-7,t+3,o+7,t+12],s,{kind:"bone",tone:.5}),e.cube("binding",[0,t-1,0],[6,3,5],qe("cloth",at("cloth",r.cloth,{span:.8}),at("cloth","linen",{span:.8}),{seed:i,worn:r.worn,len:3}),{}),t+o+7},sceptre(n,t){let{M:e,gold:i,P:r,sd:s}=n,a=r.size;$a(n,t-5,4,1,"low ring"),$a(n,t-2,5,2);let o=n.gemmed?Pn(at("gem",r.gem),{light:1}):O(i),l=Le(ie([[1,t-1,1.1],[a+1.5,t+2,1.2],[a+2.2,t+6,1.1],[a-.5,t+9.5,.7],[a+1,t+12,.35]])),c=[-a-4,t-2,a+4,t+13];n.cut("claws",l,c,i,{tone:.4}),n.cut("claws across",l,c,i,{tone:.4},{axis:"x"}),n.box("great stone",0,t+1.5,0,a,a+3,a,o,{rot:["y",45,[0,t,0]]}),e.cube("stone table",[0,t+2.5,0],[a-1,a+3,a-1],o,{}),e.cube("seat",[0,t,0],[a,2,a],O(i),{});for(let h of[1,-1])n.box(h>0?"right bead":"left bead",h*(a+2.2),t+4.5,0,2,2,2,O(i),{rot:["z",45,[h*(a+2.2),t+5.5,0]]});return t+13}};var gM=(n,t,e,i,{two:r}={})=>n.count?n.letters(t,n.S,n.deck.slice(0,1),{x:Math.floor((e-3)/2),y:Math.floor((i-5)/2)}):t,Ku={maul(n,t){let{M:e,S:i,gold:r,sd:s,P:a}=n,o=a.reach-6,l=Math.round(a.tall/2.3),c=t-l/2-1,h=Wt(i,{seed:s,band:11});e.cube("socket",[0,c-2,0],[6,l+4,6],O(r),{});for(let u of[1,-1]){let d=u>0?"right ":"left ",f=u*(3+o/2);n.box(d+"block",f,c,0,o,l,l,gM(n,h,o,l),{flipX:u<0&&a.runes==="none",skip:[u>0?"west":"east"]}),n.box(d+"rim",u*(3+o),c-1,0,2,l+2,l+2,O(r,{glint:!1}),{}),n.box(d+"face",u*(4.5+o),c+1,0,2,l-2,l-2,Wt(i,{seed:s+u,dark:-.8}),{}),e.cube(d+"edge",[f,c+l/2-1.5,0],[o,3,l+2],O(i,{glint:!1}),{rot:["x",45,[f,c+l/2,0]]})}return n.gemmed&&n.jewel(n,c+l/2,6,3,.9),e.cube("top",[0,c+l+2,0],[4,1,4],O(r,{glint:!1}),{skip:["down"]}),t+4},spiked(n,t){let{M:e,S:i,gold:r,sd:s,P:a}=n,o=t,l=a.reach-6;e.cube("eye",[0,o-3,0],[5,6,5],O(r),{});for(let u of[1,-1])e.cube(u>0?"right strap":"left strap",[u*1.9,o-12,0],[1,10,3],O(r,{glint:!1}),{});n.box("neck",2+l/2,o-2,0,l,4,4,ci(i,{seed:s}),{skip:["west"]}),n.box("hammer",3+l,o-3.5,0,4,7,7,Wt(i,{seed:s}),{});for(let u of[-2.5,1])for(let d of[-2,2])n.box(`tooth ${u}${d}`,6+l,o+u-.5,d,2,2,2,Za(i),{});let c=ie([[-1,o+1,2.6],[-7,o+1.4,2.2],[-12,o-.6,1.5],[-15.5,o-4.5,.5]]);n.cut("beak",c,[-17,o-6,0,o+5],i,{sharp:(u,d)=>u<-11,edge:1}),n.box("beak core",-6,o-.5,0,8,3,2,ci(i,{seed:s+1}),{skip:["east"]}),e.cube("point foot",[0,o+3,0],[3,2,3],O(r),{skip:["down"]});let h=Le(Jt([[0,o+14],[1.6,o+8],[1.2,o+5],[0,o+5]]));return n.cut("point",h,[-2,o+5,2,o+14],i,{sharp:()=>!0,edge:.8}),n.cut("point across",h,[-2,o+5,2,o+14],i,{sharp:()=>!0,edge:.8},{axis:"x"}),n.gemmed&&n.jewel(n,o,5,2,.9),{height:t+14,hang:t-12}},runestone(n,t){let{M:e,rock:i,gold:r,sd:s,P:a}=n,o=a.reach+2,l=Math.round(a.tall/2.1),c=t-l+4,h=ui(i,{seed:s}),u=n.count?n.letters(h,i,n.deck.slice(0,1),{x:Math.floor(o/2)-2-(o%2,0),y:Math.floor((l-5)/2)}):h;n.box("stone",0,c,0,o,l,l-1,u,{}),n.box("stone left",-o/2,c+1.5,0,5,l-3,l-3,h,{rot:["z",22.5,[-o/2,c+l/2,0]]}),n.box("stone right",o/2,c+1.5,0,5,l-3,l-3,h,{rot:["z",-22.5,[o/2,c+l/2,0]]}),e.cube("stone top",[1,c+l-1.5,0],[o-5,3,l-4],h,{rot:["z",-22.5*0,[0,c,0]],skip:["down"]});for(let d of[1,-1])e.cube(d>0?"right band":"left band",[d*(o/2-2),c-.5,0],[2,l+1,l],O(r),{}),e.cube(d>0?"right brace":"left brace",[d*2.5,c-4,0],[2,6,3],O(r,{glint:!1}),{rot:["z",-d*45,[d*2,c-1,0]]});return e.cube("seat",[0,c-2,0],[6,2,6],O(r),{}),c+l+2},mallet(n,t){let{M:e,timber:i,sd:r,P:s}=n,a=s.reach+5,o=Math.round(s.tall/2.1),l=t-o+3,c=at("wood",s.wood==="ash"?"oak":"ash"),h=(u,d,f,p,x,m)=>{if(u==="east"||u==="west"){let v=Math.hypot(d+.5-p/2,f+.5-x/2)/m;return W(c,(v%2<1?4.6:3.2)-(u==="east"?.5:0)+(v>p/m/2-.6?-1:0))}let g=f/m|0,_=St(Math.floor((d+St(g,1,r)*40)/(6*m)),g,r);return W(c,3.5+(u==="up"?1:u==="down"?-1.6:(.4-f/x)*1.8)+(_>.75?.7:_<.22?-.8:0))};n.box("drum",0,l,0,a,o,o-4,h,{}),e.cube("drum round",[0,l+1,0],[a,o-2,o-2],h,{}),e.cube("drum wide",[0,l+2,0],[a,o-4,o],h,{});for(let u of[1,-1])n.box(u>0?"right hoop":"left hoop",u*(a/2-2.5),l-.5,0,2,o+1,o-3,O(n.gold,{glint:!1}),{}),e.cube(u>0?"right hoop wide":"left hoop wide",[u*(a/2-2.5),l+1.5,0],[2,o-3,o+1],O(n.gold,{glint:!1}),{});return e.cube("wedge",[0,l+o,0],[4,1,3],Qe(i,{seed:r}),{skip:["down"]}),l+o+1},barrel(n,t){let{M:e,timber:i,sd:r,P:s,gold:a}=n,o=s.reach+2,l=Math.round(s.tall/2)+1,c=t-l/2+1,h=(d,f,p,x,m,g)=>{if(d==="east"||d==="west"){let M=Math.min(f,p,x-1-f,m-1-p);return W(i,M<g?4.6:M<2*g?1.2:(f/g|0)%3===0?1.8:3)}let _=p%(3*g),v=_<1?-1.6:_===1&&g>1?.8:0;return W(i,3.5+v+(d==="up"?.9:d==="down"?-1.6:(.4-p/m)*1.6)+(St(f/(4*g)|0,p/(3*g)|0,r)-.5)*1.4)};n.box("barrel",0,c-l/2,0,o,l,l,h,{}),n.box("barrel belly",0,c-l/2-1,0,o-6,l+2,l+2,h,{}),e.cube("barrel turned",[0,c-l/2+.5,0],[o-1,l-1,l-1],h,{rot:["x",45,[0,c,0]]});for(let d of[1,-1])e.cube(d>0?"right band":"left band",[d*(o/2-1.5),c-l/2-.5,0],[1,l+1,l+1],O(a,{glint:!1}),{});let u=qe("cord",at("cloth","linen",{span:.8}),at("cloth","white",{span:.7}),{seed:r});return e.cube("rope",[0,c-l/2-1.5,0],[3,l+3,l+3],(d,f,p,x,m,g)=>d==="east"||d==="west"?W(at("cloth","linen"),2.4):u(d,p,f,m,x,g),{}),e.cube("bung",[0,c-1,0],[2,2,l+5],Qe(at("wood","walnut"),{seed:r}),{rot:["z",45,[0,c,0]],skip:Ju}),c+l/2+2}};var Rr=(n,t,e,i,r,s,a={},o=0)=>n.M.card(t,"z",[(r[0]+r[2])/2,i+r[1],o],r[2]-r[0],r[3]-r[1],tr(s,(l,c)=>e(l,c-i),[r[0],i+r[1],r[2],i+r[3]],{seed:n.sd,...a,sharp:a.sharp&&((l,c)=>a.sharp(l,c-i)),vein:a.vein&&((l,c)=>a.vein(l,c-i))}),{}),Ja=(n,t,e=5,i=4,r=4,s=n.gold)=>{n.M.cube("guard block",[0,t,0],[e,i,r],O(s),{}),n.gemmed&&n.jewel(n,t+i/2,r,2,.9)},Rc=n=>{for(let t of[1,-1])n(t,t>0?"right":"left")},Cc={bare(n,t){return n.M.cube("guard ring",[0,t,0],[5,1,5],O(n.gold),{}),n.M.cube("guard ring low",[0,t+1,0],[4,1,3],O(n.gold,{glint:!1}),{}),t+2},feather(n,t){let e=n.P.guard+4,i=Le(Re(ie([[1.5,1.4,1.4],[e*.5,3.4,1.7],[e,8.6,.5]]),ie([[2,.8,1.2],[e*.5,1.6,1.4],[e-.6,5,.5]]),ie([[2,0,1],[e*.45,-.4,1.2],[e-2.4,1.6,.5]]),ie([[1.6,-.6,.8],[e*.34,-1.8,.9],[e-5,-1.4,.4]])));return Rr(n,"guard wings",i,t,[-e-2,-4,e+2,10],at("metal",n.P.metal),{tone:.4,vein:(r,s)=>!1}),Ja(n,t-.5,4,4,4),Rc((r,s)=>n.M.cube(s+" wing bone",[r*(2+e*.2),t+1,0],[Math.max(2,Math.round(e*.4)),2,2],O(n.gold,{glint:!1}),{rot:["z",r*22.5,[r*2,t+1.5,0]]})),t+3},horns(n,t){let e=at("stone","bone"),i=n.P.guard+1,r=Le(ie([[1,1.4,1.7],[i*.6,.6,1.6],[i,3,1.1],[i-.4,7.4,.35]]));return Rr(n,"horns",r,t,[-i-2,-2,i+2,9],e,{kind:"bone"}),Rc((s,a)=>n.M.cube(a+" horn root",[s*i*.45,t,0],[Math.round(i*.6),2,3],Ae(e,{seed:n.sd}),{rot:["z",s*-0,[0,t,0]]})),Ja(n,t-.5,4,4,5),t+3},skull(n,t){let e=at("stone","bone"),i=Ae(e,{seed:n.sd}),r=(s,a,o,l,c,h)=>{let u=Math.abs((a+.5)/h-l/h/2),d=o/h;return(s==="south"||s==="north")&&u>.6&&u<2.3&&d>1.6&&d<3.8?n.gemmed&&u>1&&u<2&&d>2&&d<3.4?W(n.light,5,1):W(e,0):(s==="south"||s==="north")&&u<.5&&d>3.8&&d<4.8?W(e,.4):i(s,a,o,l,c,h)};return n.M.cube("guard skull",[0,t,0],[6,6,5],r,{}),n.M.cube("guard jaw",[0,t-1.4,0],[4,2,4],(s,a,o,l,c,h)=>(s==="south"||s==="north")&&(a/h|0)%2?W(e,1):i(s,a,o,l,c,h),{}),Rc((s,a)=>{let o=["z",s*n.P.rise,[s*2,t+2,0]],l=n.P.guard;n.M.cube(a+" bone arm",[s*(3+l/2),t+1,0],[l,2,2],i,{rot:o,skip:[s>0?"west":"east"]});for(let c of[-.6,1.6])n.M.cube(a+" bone knob "+(c>0?1:2),[s*(3+l),t+1+c,0],[2,2,3],i,{rot:o})}),t+5},crescent(n,t){let e=n.P.guard+1.6,i=Dn(He(0,4.6,e,e*.82),He(0,7.4,e*.93,e*.8));return Rr(n,"guard moon",(r,s)=>i(r,s)&&s<8,t,[-Math.ceil(e)-1,-4,Math.ceil(e)+1,9],n.gold,{tone:.4}),Ja(n,t-1,4,4,4),t+2},sun(n,t){let i=(s,a)=>{let o=a-2,l=Math.hypot(s,o),c=Math.atan2(o,s);return l<3.4+(n.P.guard-2.4)*Math.max(0,Math.cos(c*8))**1.6*(Math.abs(Math.sin(c))>.8?.5:1)},r=Math.ceil(3.4+n.P.guard-1);return Rr(n,"guard sun",i,t,[-r,2-r,r,2+r],n.gold,{tone:.5}),n.M.cube("guard disc",[0,t-.5,0],[5,5,4],O(n.gold),{}),n.gemmed&&n.jewel(n,t+2,4,3,1),t+4},vines(n,t){let e=at("blade","jade"),i=n.P.guard+2,r=Le(Re(...[[.4,1],[.7,-1],[.95,1]].map(([a,o])=>{let l=i*a,c=1.5+a*2;return(h,u)=>{let d=h-l,f=(u-c)*o;return f>-.2&&f<3.6&&Math.abs(d-f*.4)<1.5*Math.sin(Math.min(1,(f+.3)/3.8)*Math.PI)**.7}}))),s=Le(ie([[1,1,1],[i*.5,2,.8],[i,4.4,.5]]));return Rr(n,"guard branch",s,t,[-i-2|0,-1,i+2|0,7],n.timber,{kind:"wood"}),Rr(n,"guard leaves",r,t,[-i-3|0,-4,i+3|0,9],e,{kind:"leaf"},.3),n.M.cube("guard burl",[0,t-.5,0],[5,4,5],Xn(n.timber,{seed:n.sd,joint:""}),{rot:["y",45,[0,t,0]]}),n.gemmed&&n.jewel(n,t+1.5,6,2,.9),t+3},shell(n,t){let e=n.P.guard+1,i=(s,a)=>{let o=Math.hypot(s,(a+3)*1.05),l=Math.atan2(a+3,s);return a>-2.4&&o<e+.8*Math.abs(Math.cos(l*7))},r=at("metal",n.P.metal);for(let s of[1,-1])n.M.card(s>0?"shell front":"shell back","z",[0,t-3,s*2],e*2+4,10,(a,o,l,c,h)=>{let u=(a+.5)/h-l/h/2,d=7-(o+.5)/h;if(!i(u,d))return null;let f=Math.atan2(d+3,u),p=Math.cos(f*14);return W(r,3.6+p*1.5+(Math.hypot(u,d+3)>e-.6?.9:0)-(u>0?.4:0))},{rot:["x",s*22.5,[0,t-1,s*2]]});return Ja(n,t-1.5,5,3,5),t+2},gear(n,t){let e=n.P.guard-.4,i=(s,a)=>{let o=Math.hypot(s,a-2),l=Math.atan2(a-2,s);return o>e*.55&&o<(Math.cos(l*10)>0?e+1.2:e)},r=Math.ceil(e+2);for(let s of[1,-1])Rr(n,s>0?"gear front":"gear back",i,t,[-r,2-r,r,2+r],n.gold,{tone:s>0?.4:0},s*1.2);n.M.cube("gear hub",[0,t,0],[4,4,4],O(n.gold),{});for(let s of[45,-45])n.M.cube("gear spoke "+(s>0?1:2),[0,t+1.5,0],[Math.round(e*1.5),1,2],O(n.gold,{glint:!1}),{rot:["z",s,[0,t+2,0]]});return n.gemmed&&n.jewel(n,t+2,4,2,1),t+4},basket(n,t){let e=n.P.grip2,i=e+2,r=(s,a,o,l,c)=>{let h=(a+.5)/l,u=(o-1-s+.5)/c,d=.4+4*(1-(2*h-1)**2*.85),f=u-(o/c-1-d);return f<0||f>1.1+.2/c?null:W(n.gold,f<.55?2.4:5)};return n.M.cube("guard plate",[0,t,0],[n.P.guard*2-1,1,7],O(n.gold),{}),n.M.cube("guard plate top",[0,t+1,0],[6,1,5],O(n.gold,{glint:!1}),{}),n.M.card("basket right","z",[4.3,t-i,0],6,i,r,{}),n.M.card("basket front","z",[4.3,t-i,1.8],6,i,r,{rot:["y",-45,[0,t,0]]}),n.M.card("basket back","z",[4.3,t-i,-1.8],6,i,r,{rot:["y",45,[0,t,0]]}),n.gemmed&&n.jewel(n,t+1,5,2,.9),t+2},bat(n,t){let e=n.P.guard+4,i=at("leather",n.P.leather==="white"?"black":n.P.leather,{span:.9}),r=o=>1+o*.62,s=o=>-1.4+2.4*Math.abs(Math.sin(o/e*Math.PI*2.5))*(o/e+.3)+o*.12;return Rr(n,"guard bat wings",(o,l)=>{let c=Math.abs(o);return c<e&&l<r(c)&&l>s(c)},t,[-e-1,-3,e+1,Math.ceil(e*.62)+2],i,{kind:"paint"}),Rc((o,l)=>n.M.cube(l+" finger",[o*(1+e*.5),t+.6,0],[Math.round(e),1,2],O(n.gold,{glint:!1}),{rot:["z",o*22.5*1,[o*1,t+1,0]]})),Ja(n,t-.5,4,4,4),t+3}};var ki=n=>Math.max(1,Math.round(n)),Lc=["up","down","east","west"],xM=n=>Math.sin(n*Math.PI/2),bM=Math.PI/180,Cr=(n,t,e,i,r)=>{n.gemmed?Dm(n,t,e,i,r):n.M.cube("boss",[0,t-i/2,0],[i,i,e+1],O(n.gold),{rot:["z",45,[0,t,0]],skip:Lc})};var Ws=(n,t,e,i)=>{let{S:r,sd:s}=n;return(a,o,l,c,h)=>{let u=c-1-o,d=a+.5-l/2,f=Math.abs(d),p=Math.ceil(t[u]-f)-1;if(p<0)return null;let x=d>0,m=u<c-1&&f>t[u+1],g=f>e(u)+.01;return u>=i*h?f<1?W(r,h===1?3.4:x?2.2:5):W(r,p===0?x?5:6:p<h?x?3.6:5.2:x?2:4.4):m?W(r,x?5.2:6):g?W(r,p===0?x?3:4.6:(x?2.2:3.6)+(h>1&&u<c-2&&f>t[u+2]?1:0)):p===0?W(r,St(d|0,o,s)<.1?4:x?5:6):h>1?W(r,p===1?x?3.8:5:p===2?x?3:4.4:(x?2.2:3.8)-(St(a,o>>2,s)>.86?.8:0)):W(r,x?2.4:4)}},Pc=(n,{seed:t=4,channel:e=1,dark:i=0}={})=>(r,s,a,o,l,c)=>{if(r==="up")return W(n,5);if(r==="down")return W(n,1);if(r==="east"||r==="west")return W(n,r==="east"?2:3);let h=(s+.5-o/2)/c,u=e/2,d;return Math.abs(h)<u?d=h<-u+1/c?.8:h>u-1/c&&c>1?2.8:1.8:d=h<0?c>1&&s===0?5:4:c>1&&s===o-1?2.2:Math.abs(h)<u+1/c?5.2:3.2,a<c&&(d+=.8),St(s>>1,a>>2,t)>.9&&(d-=.7),W(n,d-i)},Xs=(n,t,e)=>Array.from({length:n*t},(i,r)=>{let s=e((r+.5)/t);return t===1?Math.max(.5,Math.round(s-.5)+.5):Math.max(1,Math.round(s*2*2)/2*t/2)}),_M={barbed(n,t,e){let{M:i,S:r,P:s,d:a,sd:o,deck:l}=n,c=s.width,h=Math.min(e>34?12:9,Math.round(e*.36)),u=e-h,d=[[],[8],[13,4],[15,9,3]][s.barbs].map(_=>u>22?Math.round(_*u/20):_).filter(_=>_<u-1),f=[c,c,c-1,c-1,2,2,1,1,0],p=c+3,x=2*p+1,m=Array.from({length:e*a},(_,v)=>{if(v/a>=u){let S=v-u*a;return a===1?h===9?Math.max(0,Math.min(c,f[S]))+.5:Math.max(.5,Math.round(c*(1-(S/h)**1.35))+.5):Math.max(1,Math.round((c+.5)*a*(1-(S/(h*a-1))**1.35)))}for(let S of d){let w=(S+1)*a-1-v;if(w>=0&&w<3*a)return(c+3+.5)*a-w}return(c+.5)*a});i.card("blade edges","z",[0,t,0],x,e,Ws(n,m,()=>(c+.5)*a,u));let g=l.slice(0,Math.max(1,Math.min(n.count,Math.floor((u+1)/7))));return i.cube("blade core",[0,t,0],[5,u,2],s.runes==="none"?Wt(r,{groove:!0,joint:"d",dark:.6}):n.letters(Wt(r,{groove:!0,joint:"d",dark:1}),r,g,{x:1,y:2,gap:2}),{skip:["down"]}),i.cube("blade core tip",[0,t+u,0],[3,Math.min(4,h-3),1],Wt(r,{groove:!0,dark:.8}),{skip:["down"]}),{inside:(_,v)=>Math.abs(_)*a<(m[Math.floor(v*a)]??0),wide:p,tips:[[0,e-3],[-3.5,e*.7],[3,e*.58],[0,e*.45],[-4.5,e*.28],[4,e*.2]]}},knight(n,t,e){let{M:i,S:r,P:s,d:a,sd:o,deck:l}=n,c=s.width-.5,h=Math.min(e>34?9:6,Math.round(e*.3)),u=e-h,d=g=>g<u?c-g/u*.9:(c-.9)*(1-((g-u)/h)**1.6),f=Xs(e,a,d),p=ki(c)*2+1;i.card("blade edges","z",[0,t,0],p,e,Ws(n,f,()=>99,u));let x=Math.max(1,Math.min(n.count,Math.floor((u-1)/7),e>34?5:2)),m=s.runes==="none"?0:1+x*7;return i.cube("blade core",[0,t+m,0],[3,e-11-m,2],Pc(r,{seed:o}),{skip:m?[]:["down"]}),m&&i.cube("blade shoe",[0,t,0],[5,m,2],n.letters(Wt(r,{groove:!0,dark:1}),r,l.slice(0,x),{x:1,y:2,gap:2}),{skip:["down"]}),{inside:(g,_)=>Math.abs(g)*a<(f[Math.floor(_*a)]??0),wide:ki(c)+1,tips:[[0,e-2],[-c,e*.66],[c,e*.45],[0,e*.3]]}},great(n,t,e){let{M:i,S:r,P:s,d:a,sd:o,deck:l}=n,c=s.width-.3,h=Math.min(e>40?15:10,Math.round(e*.38)),u=e-h,d=Math.min(7,u-1),f=_=>_<6?2.6:_<u?c-(_-6)/u*.7:(c-.7)*(1-((_-u)/h)**1.7),p=_=>_>=d-1.5&&_<d+1.5?c+3-Math.abs(_-d-.8)*1.4:f(_),x=Xs(e,a,p),m=Xs(e,a,f),g=ki(c+3)*2+1;return i.card("blade edges","z",[0,t,0],g,e,Ws(n,x,_=>m[_],u)),i.cube("blade root",[0,t,0],[5,Math.min(9,u+2),2],s.runes==="none"?Wt(r,{groove:!0,dark:.8}):n.letters(Wt(r,{groove:!0,dark:1}),r,[l[0]],{x:1,y:2}),{skip:["down"]}),i.cube("blade ridge",[0,t+Math.min(9,u+2),0],[3,e-9-Math.min(9,u+2),1],Pc(r,{seed:o,dark:.3}),{skip:["down"]}),{inside:(_,v)=>Math.abs(_)*a<(x[Math.floor(v*a)]??0),wide:ki(c)+2,tips:[[0,e-3],[-c,e*.6],[c,e*.4],[-c-2,d]]}},broad(n,t,e){let{M:i,S:r,P:s,d:a,sd:o,deck:l}=n,c=s.width+.3,h=e-5,u=g=>g<h?c-g/h*.6:(c-.6)*Math.sqrt(Math.max(.02,1-((g-h)/5)**2)),d=Xs(e,a,u),f=ki(c)*2+1,p=e-7,x=Math.max(1,Math.min(n.count,Math.floor((p-1)/7)));i.card("blade edges","z",[0,t,0],f,e,Ws(n,d,()=>99,h));let m=Pc(r,{seed:o,channel:3,dark:-.2});return i.cube("blade core",[0,t,0],[5,p,2],s.runes==="none"?m:n.letters(m,r,l.slice(0,x),{x:1,y:p-x*7+1,gap:2}),{skip:["down"]}),{inside:(g,_)=>Math.abs(g)*a<(d[Math.floor(_*a)]??0),wide:ki(c),tips:[[0,e-2],[-c,e*.7],[c,e*.5],[-c,e*.25]]}},leaf(n,t,e){let{M:i,S:r,P:s,d:a,sd:o,deck:l}=n,c=s.width+.4,h=Math.min(e>36?13:9,Math.round(e*.38)),u=e-h,d=m=>{let g=m/u;return m<u?c*(1-.24*Math.sin(Math.min(1,g/.72)*Math.PI)+.06*g):c*1.06*(1-((m-u)/h)**1.5)},f=Xs(e,a,d),p=ki(c*1.06)*2+1;i.card("blade edges","z",[0,t,0],p,e,Ws(n,f,()=>99,u));let x=s.runes==="none"?0:Math.min(9,u);return x&&i.cube("blade root",[0,t,0],[5,x,2],n.letters(Wt(r,{groove:!0,dark:.9}),r,[l[0]],{x:1,y:2}),{skip:["down"]}),i.cube("blade spine",[0,t+x,0],[1,e-5-x,1],(m,g,_)=>W(r,m==="south"||m==="west"?5.4:m==="up"?6:2+(St(g,_>>2,o)>.8?1:0)),{rot:["y",45,[0,t,0]],skip:["down"]}),{inside:(m,g)=>Math.abs(m)*a<(f[Math.floor(g*a)]??0),wide:ki(c),tips:[[0,e-2],[-c,e*.62],[c,e*.5],[0,e*.4]]}},needle(n,t,e){let{M:i,S:r,P:s,d:a,sd:o,deck:l}=n,c=Math.min(12,Math.round(e*.4)),h=.5+(s.width-3)*.4,u=p=>p<c?h+1:p<e-5?h+.4-(p-c)/e*.7:(h-.1)*(1-((p-e+5)/5)**1.4),d=Xs(e,a,u),f=ki(h+1)*2+1;return i.card("blade edges","z",[0,t,0],f,e,Ws(n,d,()=>99,e-5)),i.cube("blade root",[0,t,0],[3,c-1,2],Pc(r,{seed:o}),{skip:["down"]}),i.cube("blade line",[0,t+c-1,0],[1,e-c-4,1],(p,x,m)=>W(r,p==="west"||p==="up"?6:p==="south"||p==="north"?4.6-(St(x,m>>2,o)>.8?1.4:0):2),{rot:["y",45,[0,t,0]],skip:["down"]}),{inside:(p,x)=>Math.abs(p)*a<(d[Math.floor(x*a)]??0)+a,wide:ki(h)+2,tips:[[0,e-1],[0,e*.7],[0,e*.5],[0,e*.3]]}},curved(n,t,e){let{M:i,S:r,P:s,d:a,sd:o}=n,l=s.width*.5+2,c=s.bend*Math.max(1,e/32),h=v=>-c*(v/e)**1.8,u=v=>l*(1-.18*v/e),d=Math.ceil(l/2+c)+1,f=d*2,p=e*a,x=Array.from({length:p},(v,M)=>{let S=(M+.5)/a,w=Math.round((h(S)-l/2)*a),b=w+Math.round(u(S)*a),y=S>e-4.5?Math.round(((S-e+4.5)/4.5)**1.3*u(S)*a):0;return[w,Math.max(w+1,b-y)]}),m=(v,M)=>{let S=x[M];if(!S||v<S[0]||v>=S[1])return null;let w=v-S[0],b=S[1]-1-v,y=M/a,R=S[1]-S[0],A=y>e-4.5,P=a*(1.15+.5*Math.sin(y*1.25+o)+.3*Math.sin(y*2.9));if(M===p-1||x[M+1]&&v>=x[M+1][1])return W(r,6);if(b===0)return W(r,6);if(b<P||A)return W(r,A?5:5.2-b/a*.3);if(b<P+1)return W(r,a>1?4:3.2);if(w===0)return W(r,4.4);let D=Math.round(R*.42);return w===D?W(r,4.2):W(r,w<D?.8+(St(v,M>>2,o)>.8?.8:0):2)};i.card("blade","z",[0,t,0],f,e,(v,M,S,w)=>m(v-S/2,w-1-M),{group:"blade"});let g=Math.max(3,Math.round(e/6)),_=Math.floor((e-5)/g);for(let v=0;v<g;v++){let M=v*_;i.cube("blade back "+(v+1),[Math.round((h(M+_/2)-l/2+1)*2)/2,t+M,0],[1,_,1],(S,w,b,y,R)=>W(r,S==="up"?5:S==="west"?3.6:S==="east"?1.4:a>1&&(S==="south"?w===0:w===y-1)?3:1.4),{group:"blade",skip:v?[]:["down"]})}return{inside:(v,M)=>!!m(Math.floor(v*a),Math.floor(M*a)),wide:d,z:1.45,turn:!0,tips:[[-c,e-2],[h(e*.7),e*.7],[h(e*.5)+1,e*.5],[0,e*.25]]}},sabre(n,t,e){let{M:i,S:r,P:s,d:a,sd:o,deck:l}=n,c=s.width*.5+2,h=e*(.16+s.bend*.03),u=w=>-h*(w/e)**2.1,d=w=>{let b=w/e;return b<.45?c:b<.74?c+2.2*xM((b-.45)/.29):(c+2.2)*(1-((b-.74)/.26)**1.8)},f=e*a,p=Math.ceil(h+c/2)+1,x=p*2,m=Array.from({length:f},(w,b)=>{let y=(b+.5)/a,R=Math.round((u(y)-c/2)*a);return[R,R+Math.max(1,Math.round(d(y)*a))]}),g=(w,b)=>{let y=m[b];if(!y||w<y[0]||w>=y[1])return null;let R=w-y[0],A=y[1]-y[0],P=A-1-R,D=m[b+1],L=b===f-1||D&&w>=D[1];if(P===0||L)return W(r,6);if(P<a)return W(r,5.2);if(R===0)return W(r,2.2);let N=Math.round(A*.34);return b>10*a&&b<f*.8&&R===N?W(r,1.3):a>1&&R===N+1&&b>10*a&&b<f*.8?W(r,4.6):W(r,3.4+(((b*.6+R)/a%8+8)%8<1.6?.9:0)-(St(R,b>>2,o)>.87?.7:0))};i.card("blade","z",[0,t,0],x,e,(w,b,y,R)=>g(w-y/2,R-1-b),{group:"blade"});let _=c>=4.5?5:3,v=Math.min(10,Math.round(e*.3));i.cube("blade root",[Math.round((u(v/2)-c/2+_/2)*2)/2,t,0],[_,v,2],s.runes==="none"||_<5?Wt(r,{groove:!0,dark:.7}):n.letters(Wt(r,{groove:!0,dark:.9}),r,[l[0]],{x:1,y:2}),{skip:["down"]});let M=Math.max(3,Math.round(e/7)),S=Math.floor((e*.9-v)/M);if(S>0)for(let w=0;w<M;w++){let b=v+w*S,y=Math.atan2(u(b)-u(b+S),S)/bM>13,R=u(b)-c/2+1;i.cube("blade back "+(w+1),[y?R:Math.round((u(b+S/2)-c/2+1)*2)/2,t+b,w%2?.04:-.04],[1,S+(y?1:0),1],(A,P,D,L,N)=>W(r,A==="up"?5:A==="west"?3.8:A==="east"?1.4:2.4),{group:"blade",...y?{rot:["z",22.5,[R,t+b,0]]}:{}})}return{inside:(w,b)=>!!g(Math.floor(w*a),Math.floor(b*a)),wide:p,z:1.55,turn:!0,tips:[[u(e)-c/2+.5,e-2],[u(e*.7)+1,e*.7],[u(e*.5)+1,e*.5],[c/2-1,e*.25]]}}},Tm={hook:["...##..","..####.","...####","....###",".....##","..#####","######.",".####..","..##..."],fang:[".....#.","....##.","...###.","..####.","..####.","#######","######.",".####..","..#...."],leaf:["...#...","..###..",".#####.",".######","#######","######.","#####..",".###...","......."],none:null},vM={hook:["..##.",".##..","..##.","...##","#####",".###."],fang:["...#.","..##.",".###.","####.","###..",".#..."],leaf:["..#..",".###.","#####","#####","####.",".##.."],none:null},Em=n=>(t,e,i,r,s)=>{let a=(e+.5)/r,o=(i-1-t+.5)/s,l=.8+3.6*(1-(2*a-.9)**2*.82),c=o-(i/s-1-l);return c<0||c>1.05+.3/s?null:W(n,c<.55?2.4:5)},MM={...Cc,winged(n,t){let{M:e,P:i,gold:r,stone:s,slim:a}=n,o=i.guard,l=Tm[i.wing];e.cube("guard block",[0,t,0],[7-a*2,5-a,5-a],O(r),{}),Cr(n,t+2.5-a/2,5-a,3-a,.9);for(let c of[1,-1]){let h=[c*(3-a),t+2.5-a/2,0],u=c>0?"right":"left",d=["z",c*i.rise,h];if(a){e.cube(u+" arm",[c*(2+o/2),t+1,0],[o,2,2],O(r),{rot:d,flipX:c<0,skip:[c>0?"west":"east"]}),l?e.card(u+" wing","z",[c*(2+o+1),t-.5,.25],5,6,Ka(r,vM[i.wing]),{rot:d,flipX:c<0}):e.cube(u+" end",[c*(2+o),t+.5,0],[2,3,3],O(r),{rot:d,flipX:c<0});continue}e.cube(u+" arm",[c*(3+o/2),t+1,0],[o,3,3],O(r),{rot:d,flipX:c<0,skip:[c>0?"west":"east"]}),l?e.card(u+" wing","z",[c*(3+o+1),t-1,.25],7,9,Ka(r,l),{rot:d,flipX:c<0}):e.cube(u+" end",[c*(3+o),t+.5,0],[3,4,4],O(r),{rot:d,flipX:c<0})}return t+4-a},cross(n,t){let{M:e,P:i,gold:r,stone:s,slim:a}=n,o=i.guard;e.cube("guard block",[0,t,0],[6-a,4-a,5-a],O(r),{}),Cr(n,t+2-a/2,5-a,2,.9);for(let l of[1,-1]){let c=[l*2,t+2-a/2,0],h=l>0?"right":"left",u=["z",l*i.rise,c];e.cube(h+" arm",[l*(2+o/2),t+1-a/2,0],[o,2,3-a],O(r,{glint:!1}),{rot:u,flipX:l<0,skip:[l>0?"west":"east"]}),e.cube(h+" end",[l*(2+o),t,0],[2,4-a,4-a],O(r),{rot:u,flipX:l<0})}return t+3-a},vee(n,t){let{M:e,P:i,gold:r,stone:s}=n,a=i.guard+2,o=n.slim;e.cube("guard block",[0,t,0],[6-o,5-o,5-o],O(r),{}),Cr(n,t+2.5-o/2,5-o,3-o,.9);for(let l of[1,-1]){let c=[l*2,t+2,0],h=l>0?"right":"left",u=["z",l*Math.max(22.5,i.rise),c];e.cube(h+" arm",[l*(2+a/2),t+1,0],[a,2,2],O(r,{glint:!1}),{rot:u,flipX:l<0,skip:[l>0?"west":"east"]}),e.card(h+" ring","z",[l*(2+a+2),t-1,.25],6,6,Ka(r,[".####.","######","##..##","##..##","######",".####."]),{rot:u,flipX:l<0}),e.cube(h+" ring heart",[l*(2+a+2),t+1,0],[2,2,2],s(.35),{rot:u,flipX:l<0,skip:["up","down","east","west"]})}return t+4},lobed(n,t){let{M:e,P:i,gold:r,stone:s}=n,a=i.guard*2+1|1,o=n.slim;e.cube("guard",[0,t,0],[a,3,5-o],(l,c,h,u,d,f)=>{let p=O(r)(l,c,h,u,d,f),x=c/f|0;return(l==="south"||l==="north")&&x>1&&x<a-2&&(h/f|0)===1&&(x+1)%3===0?W(r,f>1&&c%2&&h%2?2.4:.8):p},{});for(let l of[1,-1])e.cube(l>0?"right end":"left end",[l*(a/2),t-.5,0],[3-o,3-o,4-o],O(r),{rot:["z",45,[l*(a/2),t+1,0]]});return e.cube("band",[0,t+3,0],[7,1,4-o],O(r,{glint:!1}),{skip:["down"]}),Cr(n,t+1.5,5-o,2,1),t+3},disc(n,t){let{M:e,gold:i,stone:r}=n;return n.slim?(e.cube("disc",[0,t,0],[7,1,7],O(i),{}),e.cube("disc turned",[0,t+.2,0],[6,1,6],O(i,{glint:!1}),{rot:["y",45,[0,t,0]]}),e.cube("collar",[0,t+1,0],[4,2,2],O(i),{skip:["down"]}),n.gemmed&&Cr(n,t+2,2,2,1.1),t+2):(e.cube("seat",[0,t,0],[5,1,5],O(i,{glint:!1}),{}),e.cube("disc",[0,t+1,0],[9,2,9],O(i),{}),e.cube("disc turned",[0,t+1.5,0],[8,1,8],O(i,{glint:!1}),{rot:["y",45,[0,t,0]]}),e.cube("collar",[0,t+3,0],[5,3,3],(s,a,o,l,c,h)=>{let u=O(i)(s,a,o,l,c,h);return(s==="south"||s==="north")&&(a+o)%(2*h)<h?W(i,u[1]-1):u},{skip:["down"]}),Cr(n,t+4.5,3,2,1.1),t+4)},swept(n,t){let{M:e,P:i,gold:r,stone:s}=n,a=i.guard-1,o=n.slim;e.cube("guard heart",[0,t-1,0],[6-o,7-o,5-o],O(r),{}),e.cube("heart point",[0,t+3.5,0],[4-o,4-o,4-o],O(r,{glint:!1}),{rot:["z",45,[0,t+5,0]]}),Cr(n,t+2.5-o/2,5-o,3-o,1);for(let l of[1,-1]){let c=[l*2,t+2,0],h=l>0?"right":"left",u=["z",-22.5,c];e.cube(h+" arm",[l*(2+a/2),t+1,0],[a,2,2],O(r,{glint:!1}),{rot:u,flipX:l<0,skip:[l>0?"west":"east"]}),e.cube(h+" knob",[l*(2+a),t+.5,0],[3,3,3],O(r),{rot:u,flipX:l<0})}return t+4},cup(n,t){let{M:e,P:i,gold:r,stone:s}=n,a=i.grip2,o=i.guard*2+1;if(n.slim){e.cube("bowl",[0,t,0],[7,1,7],O(r),{}),e.cube("bowl turned",[0,t+.3,0],[6,1,6],O(r,{glint:!1}),{rot:["y",45,[0,t,0]]}),e.cube("bowl top",[0,t+1,0],[5,1,5],O(r),{skip:["down"]}),e.cube("bars",[0,t+2,0],[o,1,1],O(r,{glint:!1}),{});for(let c of[1,-1])e.cube(c>0?"right knob":"left knob",[c*o/2,t+1.5,0],[2,2,2],O(r),{rot:["z",45,[c*o/2,t+2.5,0]]});return e.cube("stone",[0,t+1.6,0],[2,2,2],s(1),{rot:["y",45,[0,t,0]],skip:["down"]}),e.card("hand bow","z",[3.5,2,0],5,a+2,Em(r),{}),t+3}e.cube("bowl",[0,t,0],[9,2,9],O(r),{}),e.cube("bowl turned",[0,t+.5,0],[8,1,8],O(r,{glint:!1}),{rot:["y",45,[0,t,0]]}),e.cube("bowl top",[0,t+2,0],[7,2,7],O(r),{skip:["down"]}),e.cube("bars",[0,t+4,0],[o,1,1],O(r,{glint:!1}),{});for(let c of[1,-1])e.cube(c>0?"right knob":"left knob",[c*o/2,t+3.5,0],[2,2,2],O(r),{rot:["z",45,[c*o/2,t+4.5,0]]});e.cube("stone",[0,t+4,0],[3,2,3],s(1),{rot:["y",45,[0,t,0]],skip:["down"]});let l=a+1;return e.card("hand bow","z",[4.5,3,0],5,l,Em(r),{}),t+5},block(n,t){let{M:e,P:i,gold:r,stone:s,timber:a,sd:o}=n,l=(i.guard-1)*2+1,c=Xn(a,{seed:o});e.cube("guard",[0,t,0],[l,4,6],(h,u,d,f,p,x)=>h==="up"||h==="down"?W(a,h==="up"?4.4:1):W(a,3.5+Xe(d,x)*1.4-Xe(p-1-d,x)*1.5+(St(u>>2,d,o)>.6?.7:0)-(St(u>>3,d,o+1)>.75?.9:0)+(h==="west"?.4:h==="east"?-.8:0)),{});for(let h of[1,-1])e.cube(h>0?"right end":"left end",[h*l/2,t+.5,0],[3,3,5],O(r,{glint:!1}),{rot:["z",45,[h*l/2,t+2,0]]});return e.cube("plate",[0,t+4,0],[l-2,1,5],O(r),{skip:["down"]}),Cr(n,t+2,6,3,1),t+4}},Ic=(n,t,e,i)=>{let r=4-n.slim;jr(n,t,0,e,i,r),n.M.cube("ring",[0,e+i-1,0],[r+1+(t==="fur"?2:0),1,r+1+(t==="fur"?2:0)],O(n.gold,{glint:!1}),{})},wM={leather(n,t,e){Ic(n,"leather",t,e)},cloth(n,t,e){Ic(n,"cloth",t,e)},cord(n,t,e){Ic(n,"cord",t,e)},fur(n,t,e){Ic(n,"fur",t,e)},double(n,t,e){let{M:i,gold:r,slim:s}=n,a=Math.floor(e/2);jr(n,"leather",0,t,a+1,4-s,{name:"grip low",ends:!1}),jr(n,"leather",0,t+a+1,e-a-1,4-s,{name:"grip high"}),i.cube("waist",[0,t+a,0],[5-s,2,5-s],O(r),{})},...Object.fromEntries(["crossed","studded","rope","scales","wire","ribbed","bamboo","vine","chain"].map(n=>[n,(t,e,i)=>{let r=4-t.slim;jr(t,n,0,e,i,r),["ribbed","scales","wire","rope"].includes(n)||t.M.cube("ring",[0,e+i-1,0],[r+1,1,r+1],O(t.gold,{glint:!1}),{})}]))},Am={diamond({M:n,gold:t,stone:e,slim:i}){n.cube("pommel",[0,i/2,0],[4-i,4-i,5-i],O(t),{rot:["z",45,[0,2,0]]}),n.cube("pommel stone",[0,1,0],[2,2,6],e(.5),{rot:["z",45,[0,2,0]],skip:Lc})},wheel({M:n,gold:t,stone:e,slim:i}){if(i){n.cube("pommel",[0,-1,0],[5,3,2],O(t),{}),n.cube("pommel tall",[0,-2,0],[3,5,1],O(t,{glint:!1}),{}),n.cube("pommel neck",[0,2,0],[2,1,2],O(t,{glint:!1}),{}),n.cube("pommel stone",[0,-.5,0],[2,2,3],e(.5),{rot:["z",45,[0,.5,0]],skip:Lc});return}n.cube("pommel",[0,-1,0],[6,4,3],O(t),{}),n.cube("pommel tall",[0,-2,0],[4,6,2],O(t,{glint:!1}),{}),n.cube("pommel stone",[0,0,0],[2,2,4],e(.5),{rot:["z",45,[0,1,0]],skip:Lc})},ball({M:n,gold:t,slim:e}){if(e){n.cube("pommel",[0,0,0],[3,3,3],O(t,{glint:!1}),{}),n.cube("pommel belt",[0,.5,0],[4,2,4],O(t),{});return}n.cube("pommel",[0,-1,0],[4,4,4],O(t,{glint:!1}),{}),n.cube("pommel belt",[0,0,0],[6,3,6],O(t),{})},lobes({M:n,gold:t,slim:e}){if(e){n.cube("pommel bar",[0,2,0],[7,1,4],O(t),{}),n.cube("pommel middle",[0,0,0],[3,2,3],O(t),{});for(let i of[1,-1])n.cube(i>0?"right lobe":"left lobe",[i*2.5,.5,0],[2,2,2],O(t,{glint:!1}),{rot:["z",45,[i*2.5,1.5,0]]});return}n.cube("pommel bar",[0,2,0],[9,2,5],O(t),{}),n.cube("pommel middle",[0,-1,0],[4,3,4],O(t),{});for(let i of[1,-1])n.cube(i>0?"right lobe":"left lobe",[i*3,0,0],[3,3,3],O(t,{glint:!1}),{rot:["z",45,[i*3,1.5,0]]})},cap({M:n,gold:t,slim:e}){n.cube("pommel",[0,1,0],[5-e,3-e,4],O(t),{}),n.cube("pommel foot",[0,e*.5,0],[3-e,1,2],O(t,{glint:!1}),{skip:["up"]})},hook({M:n,gold:t,stone:e}){n.cube("pommel",[0,1,0],[5,3,5],O(t),{rot:["z",-22.5,[0,3,0]]}),n.cube("pommel beak",[-3.5,0,0],[4,3,3],O(t,{glint:!1}),{rot:["z",-45,[-2,2,0]]})},ring({M:n,gold:t}){n.cube("pommel",[0,2,0],[5,2,5],O(t),{}),n.card("pommel ring","z",[0,-3,0],7,6,Ka(t,[".#####.","##...##","#.....#","#.....#","##...##",".#####."])),n.cube("pommel ring foot",[0,-3,0],[3,1,1],O(t,{glint:!1}),{})},spike({M:n,gold:t}){n.cube("pommel",[0,1,0],[5,3,5],O(t),{}),n.cube("pommel spike",[0,-2,0],[2,3,2],O(t,{soft:.4}),{rot:["y",45,[0,0,0]],skip:["up"]}),n.cube("pommel tip",[0,-4,0],[1,2,1],O(t,{glint:!1}),{skip:["up"]})},claw({M:n,gold:t,stone:e}){n.cube("pommel",[0,2,0],[5,2,5],O(t),{}),n.cube("pommel stone",[0,-2,0],[3,4,3],e(1),{rot:["y",45,[0,0,0]],skip:["up"]});for(let[i,r,s]of[["right",1,0],["left",-1,0],["front",0,1],["back",0,-1]])n.cube("pommel claw "+i,[r*2.5,-2,s*2.5],[1,4,1],O(t,{glint:!1}),{rot:[r?"z":"x",r?-r*22.5:s*22.5,[r*2.5,2,s*2.5]]})},globe({M:n,timber:t,gold:e,sd:i,slim:r}){let s=(a,o,l,c,h,u)=>W(t,(a==="up"?4.6:a==="down"?1:3.4+Xe(l,u)*1.3-Xe(h-1-l,u)*1.3+(o<c/3?.7:o>c*.7?-.9:0))+(St(o>>2,l,i)>.8?.7:0));n.cube("pommel",[0,-2,0],[4-r,5,4-r],s,{}),n.cube("pommel belt",[0,-1,0],[6-r,3,6-r],s,{}),n.cube("pommel ring",[0,3,0],[5-r,1,5-r],O(e,{glint:!1}),{})}},Rm=[...Object.keys(_M),...Object.keys(xm)],Cm=[...Object.keys(MM).filter(n=>!Cc[n]),...Object.keys(Cc)],Pm=Object.keys(wM),Im=[...Object.keys(Am),...Object.keys(Ya)],Lm=Object.keys(Tm);var SM=n=>Hu(n.map(t=>[...t].map(e=>e==="#"?1:0))).map(t=>t.map(e=>e?"#":".").join("")),Dc=(n,t)=>{let e=n.split("|");return{1:e,2:t?t.split("|"):SM(e)}},yM=[".#.|#.#|.#.|#.#|.#.","#..|##.|###|##.|#..","###|..#|###|#..|###",".#.|.#.|###|#.#|#.#","#.#|.#.|#.#|.#.|#.#","###|#.#|#.#|#.#|###","#.#|###|.#.|###|#.#","..#|.##|###|.##|..#","#.#|#.#|.#.|.#.|###","##.|.#.|.##|.#.|##."],EM=[".#.|#.#|.#.","#..|##.|###","###|..#|##.",".#.|#.#|#.#","#.#|.#.|#.#","###|#.#|###","#.#|###|.#.","..#|.##|###","#.#|.#.|###","##.|.##|##."],TM=[[".#.|###|#.#|###|.#.","..##..|#....#|..##..|.####.|##..##|##..##|.####.|..##..|#....#|..##.."],[".##|##.|#..|##.|.##","..###.|.###..|###...|##....|##....|##....|##....|###...|.###..|..###."],[".#.|###|.#.|#.#|...","..##..|..##..|..##..|######|######|.####.|.####.|##..##|#....#|......"],["...|.#.|###|###|...","......|..##..|.####.|.#####|######|######|......|.#.#..|..#.#.|......"],[".#.|.#.|###|###|.#.","..##..|..##..|.####.|.####.|######|##.###|##.###|###.##|.####.|..##.."],["#..|.#.|..#|.#.|#..","##....|####..|..####|....##|....##|..####|####..|##....|##....|####.."],["#..|#.#|###|###|.#.","..#...|..##..|.###..|.####.|####.#|######|##.###|##..##|.#..#.|..##.."],["..#|.##|###|##.|#..","....##|...###|..####|.###.#|.##.##|##.###|#.####|.####.|.##...|#....."],["...|###|#.#|###|...","......|..##..|.####.|##..##|#.##.#|#.##.#|##..##|.####.|..##..|......"],["...|.#.|.#.|###|###","......|...#..|..##..|..###.|.####.|.##.##|##..##|#....#|######|######"]],AM=[["###|#.#|###",".####.|##..##|#.##.#|#.##.#|##..##|.####."],[".##|#..|.##",".####.|###...|##....|##....|###...|.####."],[".#.|###|#.#","..##..|######|.####.|.####.|##..##|#....#"],[".#.|###|...","..##..|.####.|######|######|......|.#..#."],[".#.|###|###","..##..|..##..|.####.|##.###|##.###|.####."],["#..|.#.|#..","##....|####..|..####|..####|####..|##...."],["#..|###|.#.","..#...|.##.#.|.#####|######|##.##.|.####."],["..#|##.|#..","....##|..####|.###.#|##.##.|#.###.|.##..."],[".#.|#.#|.#.","..##..|.####.|##..##|##..##|.####.|..##.."],["...|.#.|###","......|..#...|.###..|.####.|##.###|######"]],kc={letters:[Fs,Vu],marks:[yM.map(n=>Dc(n)),EM.map(n=>Dc(n))],sky:[TM.map(n=>Dc(...n)),AM.map(n=>Dc(...n))]};var km=()=>at("stone","bone");var Nm={drill(n,t){let{M:e,S:i,gold:r,sd:s,P:a}=n,o=5,l=(d,f,p,x,m,g)=>d==="up"?W(i,4.4):d==="down"?W(i,.8):W(i,2.4+((p*1.6+f)%(4*g)<1.5*g?2.8:0)+(d==="south"||d==="west"?.4:-.8));e.cube("gearbox",[0,t-5,0],[9,7,8],O(r),{}),e.cube("gearbox side",[0,t-4,0],[12,5,5],O(r,{glint:!1}),{});for(let d of[1,-1])e.cube(d>0?"right crank":"left crank",[d*7,t-3,0],[2,3,3],Wt(i,{seed:s}),{});let c=t+2,h=a.point>10?5:4;for(let d=0;d<o;d++){let f=10-d*2;e.cube("drill "+(d+1),[0,c,0],[f,h,f],l,{rot:d%2?["y",45,[0,c,0]]:void 0,skip:["down"]}),c+=h}let u=(d,f)=>{let p=(f-t-2)/(o*h+2),x=6.6*(1-p)+.4;return p>=0&&p<=1&&Math.abs(d)<x+(((f*1+(d>0?0:2))%4+4)%4<1.6?1.5*(1-p):0)};return n.cut("drill thread",u,[-9,t+2,9,c+2],i,{edge:1,sharp:(d,f)=>Math.abs(d)>3}),n.gemmed&&n.jewel(n,t-1.5,8,3,1),{height:c+2,side:!1,hang:t-9}},anchor(n,t){let{M:e,S:i,gold:r,sd:s}=n,a=Le(ie([[0,t+5,2.2],[7,t+4,2.1],[12.6,t,1.8],[15.6,t-6,1.4]])),o=Le(Jt([[19.6,t-5.4],[15.8,t-13.4],[10.6,t-7.6],[14,t-7.4],[15.6,t-5]]));n.cut("anchor arms",Re(a,o),[-21,t-14,21,t+9],i,{kind:"forged",sharp:(c,h)=>h<t-6,edge:1.4});let l=Wt(i,{seed:s,band:12});e.cube("crown",[0,t-1,0],[6,8,5],O(r),{});for(let c of[1,-1]){let h=c>0?"right":"left";n.box(h+" arm",c*5.5,t+2.6,0,7,3,3,l,{rot:["z",0,[0,t,0]]}),e.cube(h+" arm bend",[c*11,t+1,0],[6,3,3],l,{rot:["z",-c*45,[c*10.6,t+2,0]]})}return e.cube("crown point",[0,t+7,0],[3,3,3],O(r,{glint:!1}),{rot:["y",45,[0,t,0]]}),n.gemmed&&n.jewel(n,t+3,5,3,1),t+10},talon(n,t){let{M:e,gold:i,sd:r}=n,s=km(),a=at("stone","flint"),o=(c,h,u)=>ie([[0,t+h,u],[c*.5,t+h+1.6,u*.95],[c*.85,t+h-1.6,u*.7],[c,t+h-8,.3]]);n.cut("talons",Re(o(20,5.5,2.1),o(14.5,-.6,1.9)),[-2,t-10,21,t+10],a,{kind:"bone",sharp:(c,h)=>c>12,edge:1});for(let c of[1,-1])n.cut(c>0?"talon front":"talon back",o(17,2.5,1.9),[-2,t-7,18,t+8],a,{kind:"bone",tone:.3},{z:c*1.6,rot:["y",-c*22.5,[0,t,0]]});let l=Ae(s,{seed:r});n.box("paw",1,t-3,0,8,10,7,l,{});for(let[c,h]of[[1,t+4.4],[2,t-1.6]])e.cube("knuckle joint "+c,[6,h,0],[4,4,5],l,{rot:["z",45,[6,h+2,0]]});return n.cut("spur",ie([[0,t+2,1.7],[-5,t+3,1.4],[-9,t+.4,.3]]),[-10,t-1,1,t+6],a,{kind:"bone"}),e.cube("cuff",[0,t-5,0],[6,2,6],O(i,{glint:!1}),{}),n.gemmed&&n.jewel(n,t+1.5,7,3,1),t+8},star(n,t){let{M:e,S:i,gold:r,sd:s,P:a}=n,o=a.point+6,l=t+3,c=(p,x)=>{let m=Math.cos(p),g=Math.sin(p);return(_,v)=>{let M=_*m+(v-l)*g,S=-_*g+(v-l)*m;return M>0&&M<x&&Math.abs(S)<2.9*(1-M/x)+.25}},h=Math.PI/180,u=[22.5,157.5,67.5,112.5].map((p,x)=>c(p*h,x>1?o*.72:o)),d=[-22.5,202.5].map(p=>c(p*h,o*.8));n.cut("spikes",Re(...u,...d),[-o,l-8,o,Math.ceil(l+o*.75)],i,{sharp:(p,x)=>Math.hypot(p,x-l)>o*.5,edge:1});let f=Wt(i,{seed:s,band:9});for(let p of[1,-1])for(let x of[1,-1])n.box(`${p>0?"right":"left"} spike ${x>0?"high":"low"}`,p*(o*.28),l-1-(x>0,0),0,Math.round(o*.5),2,3,f,{rot:["z",p*x*22.5,[0,l,0]]});return e.cube("hub",[0,l-4,0],[7,8,6],O(r),{}),e.cube("hub turned",[0,l-3,0],[7,6,7],O(r,{glint:!1}),{rot:["y",45,[0,l,0]]}),n.gemmed&&n.jewel(n,l,7,3,1),Math.ceil(l+o*.75)},raven(n,t){let{M:e,S:i,gold:r,sd:s}=n,a=Re(He(0,t+3,7,6),Jt([[-5,t+8],[-13,t+10.4],[-9.4,t+6.6],[-15,t+5.4],[-9.6,t+2.6],[-13.4,t-1],[-6,t-1]])),o=ie([[3,t+4,4],[10,t+4,3.1],[16,t+.4,1.8],[19.4,t-6,.3]]);n.cut("feathers",a,[-16,t-4,8,t+11],i,{kind:"forged",sharp:h=>h<-8,edge:1}),n.cut("beak",Dn(o,(h,u)=>h>7&&Math.abs(u-(t+2.2-Math.max(0,h-9)*.8))<.5),[3,t-8,21,t+9],r,{tone:.5},{z:.06});let l=Wt(i,{seed:s,band:7}),c=n.gemmed?n.light:r;return n.box("raven head",0,t-2,0,9,9,7,(h,u,d,f,p,x)=>{let m=(u+.5)/x,g=(d+.5)/x;if(h==="south"||h==="north"){let _=h==="south"?m:f/x-m,v=Math.hypot(_-6,g-3.4);if(v<1)return W(c,5.6,n.gemmed?1:0);if(v<2)return W(i,0)}return l(h,u,d,f,p,x)},{}),n.box("beak body",7.5,t+1,0,7,5,5,O(r),{rot:["z",-22.5,[5,t+3,0]]}),n.box("beak middle",13.4,t-.4,0,5,3,3,O(r,{glint:!1}),{rot:["z",-45,[13,t+1,0]]}),e.cube("neck ring",[0,t-4,0],[7,2,7],O(r,{glint:!1}),{}),{height:t+11,side:!0}}},Um={hand(n,t){let{M:e,gold:i,sd:r,P:s}=n,a=km(),o=Ae(a,{seed:r}),l=s.width,c=s.length,h=[-l,-l*.36,l*.3,l*.92],u=[.86,1.06,1,.8],d=h.map((m,g)=>ie([[m*.72,t+6,1.3],[m*1.04,t+6+(c-4)*.5*u[g],1.25],[m*.96,t+5+(c-1)*u[g],.9]])),f=h.map((m,g)=>He(m*1.02,t+6+(c-4)*.52*u[g],2.1,1.5)),p=Jt([[-2,t-1],[-l*.9,t+4],[-l*.9,t+8],[l*.85,t+8],[l*.9,t+4],[2,t-1]],!0),x=ie([[l*.6,t+2,1.5],[l+3,t+5,1.3],[l+5,t+10.6,.8]]);return n.cut("hand",Re(p,x,...d,...f),[-l-3,t-2,l+7,Math.ceil(t+7+c)],a,{kind:"bone",sharp:(m,g)=>g>t+c,edge:1}),e.cube("palm",[0,t+1,0],[Math.round(l*1.3),5,3],o,{}),h.forEach((m,g)=>e.cube("finger "+(g+1),[m*.88,t+6,0],[2,Math.round((c-4)*.48*u[g]),2],o,{rot:["z",0,[m,t,0]]})),e.cube("wrist",[0,t-3,0],[4,4,4],o,{}),e.cube("bracelet",[0,t-5,0],[6,2,6],O(i),{}),n.gemmed&&n.jewel(n,t+3.4,3,3,1),{height:Math.ceil(t+6+c),at:4}},shell(n,t){let{M:e,S:i,gold:r,P:s}=n,a=s.width+2,o=s.length,l=(u,d)=>Math.atan2(u,d-t+2),c=(u,d)=>o*(.96+.05*Math.abs(Math.cos(l(u,d)*6))),h=(u,d)=>d>t-1&&Math.hypot(u*(o/a)*.92,d-t+2)<c(u,d)&&Math.abs(u)<2+(d-t+1)*1.05;n.cut("shell",h,[-a-2,t-1,a+2,t+o+1],i,{vein:(u,d)=>{let f=Math.abs((l(u,d)*6/Math.PI+60)%1-.5);return d>t+3&&f<.13},sharp:(u,d)=>d>t+o*.6,edge:1.2});for(let u of[1,-1])e.cube(u>0?"right ear":"left ear",[u*3.4,t-1,0],[4,3,3],O(r),{rot:["z",u*22.5,[0,t,0]]});return e.cube("shell foot",[0,t-3,0],[5,5,5],O(r,{glint:!1}),{}),e.cube("shell back",[0,t+1,0],[5,Math.round(o*.5),2],Wt(i,{seed:n.sd}),{}),n.gemmed&&n.jewel(n,t+2,5,3,1),t+o+1}};var Fm=["up","down","east","west"],Bm=n=>qe("cord",at("leather",n.P.leather,{span:.8}),at("leather","tan",{span:.7}),{seed:n.sd,len:6}),ts=(n,t,e=3,i=5,r=0)=>{let s=Bm(n);for(let a=0;a<e;a++)n.M.cube("lashing "+(a+1),[r,t+a*2,(a%4-1.5)*.05],[i,1,i],s,{rot:["z",a%2?22.5:-22.5,[r,t+a*2+.5,0]]})},ja=(n,t,e=2)=>{let i=Qe(n.timber,{seed:n.sd});return n.M.cube("handle end",[0,t,0],[3,e,3],i,{skip:["down"]}),n.solid(-1.5,t,1.5,t+e),t+e},qs=()=>at("stone","bone"),Ys=n=>{let t=n.gemmed?n.P.gem:"moonstone";return{R:at("gem",t,{L:.64,span:1.05}),G:Jr(t)}},RM=(n,t,e,i,r,s,a,{z:o=0}={})=>{let{M:l,sd:c}=n,{R:h,G:u}=Ys(n),d=Math.max(1,r-s),f=["z",a,[e,i,o]],p=(g,_,v,M,S,w)=>{let b=(_+.5)/M,y=g==="up"?1:0;return W(h,g==="south"||g==="west"?4.9-b*1.6+(v<w?.7:0)+y:g==="up"?5.6:2.6-b*.9+((v+_)%(7*w)<w?1.6:0))},x=Math.ceil(s*1.5)+Math.ceil(s*1.5)%2,m=(g,_)=>{let v=Math.abs(g-e),M=_-i;return v<(M<d?s*.68:s*.72*(1-(M-d)/(s*1.7)))};return n.cut(t,m,[e-x/2,i,e+x/2,i+Math.ceil(d+s*1.7)],h,{kind:"crystal",tone:.3,vein:s>2?(g,_)=>Math.abs(g-e-.2)<.5&&_-i>1&&_-i<d&&Math.floor(_)%5<3:null,light:.5},{z:o,rot:f}),[p,f,d]},Ni=(n,t,e,i,r,s,a,o={})=>{let[l,c,h]=RM(n,t,e,i,r,s,a,o);s>1&&n.M.cube(t+" body",[e,i,o.z||0],[Math.max(1,s-1),h,s],l,{rot:c,skip:["down"]})},ju={...Nm,classic(n,t){let{M:e,S:i,sd:r}=n,s=n.P.point-11,a=Re(ie([[-1,t+.6,2.5],[6,t+.7,2.3],[12+s*.5,t-1.6,1.7],[17+s,t-5.6,.8],[19+s,t-7.8,.3]]),ie([[1,t+.6,2.5],[-6,t+.7,2.3],[-12,t-1.2,1.8],[-16.5,t-4.2,1.6],[-18.2,t-5.8,1.5]]));n.cut("bow",a,[-21,t-10,21+Math.max(0,s),t+4],i,{kind:"forged",sharp:l=>l>15+s||l<-16.4,edge:2});let o=ci(i,{seed:r});for(let l of[1,-1])n.box(l>0?"right arm":"left arm",l*5.5,t-1,0,7,3,3,o,{rot:["z",0,[0,t,0]]}),e.cube(l>0?"right fall":"left fall",[l*11.5,t-1,0],[6,2,2],o,{rot:["z",-l*22.5,[l*9,t,0]]});return e.cube("eye",[0,t-2.5,0],[5,6,5],o,{}),n.gemmed&&n.jewel(n,t+.5,5,2,.9),ja(n,t+3.5)},mattock(n,t){let{M:e,S:i,gold:r,sd:s}=n,a=Wt(i,{seed:s,band:10}),o=(h,u,d,f,p,x)=>W(i,h==="up"?5:h==="east"?6:h==="down"?2:4.6);e.cube("eye",[0,t-4,0],[6,8,6],O(r),{}),n.box("adze arm",6,t-1.5,0,7,4,4,a,{skip:["west"]});let l=["z",-22.5,[8,t,0]];n.box("adze",13,t-1,0,9,2,7,a,{rot:l}),n.box("adze edge",18,t-.5,0,3,1,9,o,{rot:l});let c=Jt([[-2,t+2.6],[-8,t+3.4],[-13,t+6.5],[-14.6,t+5],[-14.8,t-5],[-13,t-6.5],[-8,t-2.4],[-2,t-2]]);return n.cut("axe side",c,[-16,t-7,-1,t+7],i,{sharp:h=>h<-11.5,edge:1.6}),n.box("axe cheek",-6.5,t-2,0,7,4,3,a,{}),n.gemmed&&n.jewel(n,t,6,3,.9),e.cube("rim",[0,t+4,0],[4,1,4],O(r,{glint:!1}),{skip:["down"]}),t+5},ice(n,t){let{M:e,S:i,gold:r,sd:s}=n,a=ie([[-1,t+1,1.9],[6,t+1.8,1.8],[12,t-.4,1.5],[17,t-6,1],[19.4,t-11,.3]]),o=h=>t+.4-Math.max(0,h-6)**1.75*.135,l=(h,u)=>h>5&&h<18&&u<o(h)+.2&&h*1.1%2<1;n.cut("beak",Dn(a,l),[-3,t-12,21,t+4],i,{sharp:h=>h>14,edge:1.2}),e.cube("beak core",[5,t,0],[8,2,2],Wt(i,{seed:s}),{rot:["z",0,[0,t,0]]}),e.cube("beak bend",[11.5,t,0],[5,2,1],Wt(i,{seed:s}),{rot:["z",-22.5,[9,t+1,0]]}),e.cube("head",[0,t-2,0],[4,6,4],O(r),{});let c=["z",22.5,[-3,t+1,0]];return n.box("scoop neck",-5,t,0,6,2,2,Wt(i,{seed:s}),{rot:c}),n.box("scoop",-10,t+.5,0,5,1,6,Wt(i,{seed:s}),{rot:c}),n.box("scoop edge",-13,t+.5,0,1,1,7,h=>W(i,h==="down"?3:6),{rot:c}),n.gemmed&&n.jewel(n,t+1,4,2,.9),e.cube("cap",[0,t+4,0],[3,1,3],O(r,{glint:!1}),{skip:["down"]}),t+5},flint(n,t){let{M:e,rock:i,sd:r}=n,s=Jt([[-16.5,t-4.5],[-13,t-.5],[-8.5,t+2.6],[-3.5,t+4.4],[2,t+3.7],[6,t+4],[11,t+1.4],[15,t-2],[18,t-6.6],[13.6,t-4.4],[9,t-1.9],[4,t-2.9],[-1,t-2.5],[-6,t-3],[-11,t-2.4]]);n.cut("stone",s,[-18,t-8,19,t+5],i,{kind:"stone",sharp:o=>Math.abs(o)>12,edge:1.2});let a=ui(i,{seed:r});return n.box("stone core",5.5,t-1.5,0,7,4,4,a,{rot:["z",-22.5,[3,t,0]]}),n.box("stone core left",-6,t-1.5,0,7,4,3,a,{rot:["z",22.5,[-4,t,0]]}),e.cube("stone middle",[0,t-2,0],[6,6,5],a,{}),ts(n,t-3,4,6),n.gemmed&&n.jewel(n,t+1,5,2,.9),t+6},hammer(n,t){let{M:e,S:i,gold:r,sd:s}=n,a=Wt(i,{seed:s,band:8});e.cube("eye",[0,t-3,0],[5,6,5],a,{}),n.box("neck",-4.5,t-1.5,0,4,4,4,a,{}),n.box("hammer",-8,t-3,0,5,7,7,a,{}),n.box("hammer face",-11,t-2,0,1,5,5,O(i,{glint:!1}),{});let o=Jt([[2,t-1.6],[2,t+3],[8,t+2.8],[13,t+.6],[17,t-3.4],[16.2,t-4.4],[11,t-1.6],[7,t-.8]]);return n.cut("chisel",o,[1,t-5,18,t+4],i,{sharp:l=>l>13.5,edge:1.6}),n.box("chisel core",6.5,t-.5,0,8,3,4,a,{skip:["west"]}),n.box("chisel bend",12,t,0,6,2,5,a,{rot:["z",-22.5,[10,t+1,0]]}),e.cube("band",[0,t-5,.12],[5,2,5],O(r,{glint:!1}),{}),n.gemmed&&n.jewel(n,t+.5,5,2,.9),ja(n,t+3,1)},crystal(n,t){let{M:e,rock:i,sd:r,P:s}=n,a=ui(i,{seed:r}),o=s.point;n.box("rock",0,t-3,0,8,8,7,a,{rot:["z",22.5,[0,t+1,0]]}),e.cube("rock turned",[0,t-2,0],[8,6,8],a,{rot:["y",45,[0,t,0]]}),Ni(n,"right crystal",3,t+1,o+5,4,-45);for(let l of[1,-1]){n.box((l>0?"right":"left")+" long body",l*(3+(o+1)/2),t-1,0,o+1,3,3,(u,d,f,p,x,m)=>{let{R:g}=Ys(n);return W(g,(u==="up"||u==="south"?4.6:2.6)+((d+f)%(6*m)<m?1.2:0)-(f===x-1?.8:0)+(f===0?.8:0))},{rot:["x",45,[0,t+.5,0]]});let c=Jt([[l*3,t+3],[l*(o+1),t+2.6],[l*(o+8),t-1.6],[l*(o+2),t-1.4],[l*3,t-2]]),h=l>0?[2,t-4,o+9,t+4]:[-o-9,t-4,-2,t+4];n.cut((l>0?"right":"left")+" long crystal",c,h,Ys(n).R,{kind:"crystal",vein:(u,d)=>Math.abs(d-t-.6)<.5&&Math.abs(u)<o&&Math.floor(Math.abs(u))%5<3,light:.5}),Ni(n,(l>0?"right":"left")+" small crystal",l*3,t+3,7+(l>0?2:0),2,-l*22.5)}return Ni(n,"top crystal",0,t+3,11,3,0),t+15},horn(n,t){let{M:e,sd:i}=n,r=qs(),s=Ae(r,{seed:i}),a=at("stone","flint"),o=Le(ie([[2,t+3,2.5],[8,t+5,2.3],[14,t+3.4,1.9],[18.4,t-2,1.3],[18.6,t-8,.4]]));n.cut("horns",o,[-21,t-9,21,t+8],a,{kind:"bone",tone:-.4});for(let h of[1,-1])e.cube(h>0?"right horn root":"left horn root",[h*5,t+2,0],[6,4,4],Ae(a,{seed:i}),{rot:["z",h*22.5,[h*2,t+3,0]]}),e.cube(h>0?"right horn":"left horn",[h*12,t+3,0],[6,3,3],Ae(a,{seed:i+1}),{rot:["z",-h*22.5,[h*9,t+5,0]]});let l=n.gemmed?at("gem",n.P.gem):null,c=(h,u,d,f,p,x)=>{let m=Math.abs((u+.5)/x-f/x/2),g=d/x;return(h==="south"||h==="north")&&m>.8&&m<2.9&&g>2.4&&g<5&&(g<4||m>1.2)?l&&m>1.2&&m<2.4&&g>3&&g<4.6?W(n.light,5,1):W(r,0):(h==="south"||h==="north")&&m<.6&&g>5.4&&g<7?W(r,.4):s(h,u,d,f,p,x)};return n.box("skull",0,t-2,0,7,8,6,c,{}),n.box("jaw",0,t-6,0,5,5,5,(h,u,d,f,p,x)=>(h==="south"||h==="north")&&d>=p-2*x&&(u/x|0)%2?W(r,1):s(h,u,d,f,p,x),{}),e.cube("skull top",[0,t+6,0],[5,1,4],s,{skip:["down"]}),t+8}},Qu={felling(n,t){let{M:e,S:i,sd:r}=n,s=Jt([[-1,t+3.4],[5,t+3.2],[10.5,t+5.6],[12.4,t+4],[13.2,t-1],[12,t-7],[10.6,t-8],[7.4,t-3.6],[4,t-2.6],[-1,t-2.6]]);n.cut("bit",s,[-2,t-9,14,t+7],i,{kind:"forged",sharp:o=>o>10,edge:2});let a=ci(i,{seed:r});return n.box("cheek",5,t-2,0,6,5,3,a,{skip:["west"]}),e.cube("eye",[0,t-2.5,0],[5,6,5],a,{}),n.box("poll",-4,t-2,0,3,5,5,a,{skip:["east"]}),n.gemmed&&n.jewel(n,t+.5,5,2,.9),Math.max(t+7,ja(n,t+3.5))},hook(n,t){let{M:e,S:i,gold:r,sd:s}=n,a=Re(Jt([[1,t+3],[7,t+3.4],[13,t+6],[15.4,t+7],[16.4,t+1],[16,t-7],[14.6,t-13.6],[11.6,t-12.6],[10.4,t-7],[8,t-3.6],[1,t-3]]));n.cut("blade",a,[0,t-14,17,t+8],i,{sharp:l=>l>13,edge:1.8});let o=Wt(i,{seed:s,band:11});return n.box("cheek",7,t-3,0,9,6,2,n.count?n.letters(o,i,[n.deck3[0]],{x:4,y:1}):o,{skip:["west"]}),e.cube("eye",[0,t-4,0],[5,8,5],O(r),{}),e.cube("eye band",[0,t-1,0],[6,2,6],O(r,{glint:!1}),{}),e.cube("back lug",[-3,t-1.5,0],[3,3,3],O(r),{rot:["z",45,[-3,t,0]]}),n.gemmed&&n.jewel(n,t,6,2,.9),Math.max(t+8,ja(n,t+4))},fire(n,t){let{M:e,S:i,sd:r,P:s}=n,a=at("paint",s.paint),o=Jt([[0,t+3.4],[6,t+4],[12,t+7.4],[14.2,t+6.4],[15,t],[14.4,t-6.4],[12.4,t-8.4],[6,t-3.4],[0,t-3]]);n.cut("bit",(h,u)=>o(h,u)&&h<=11,[-1,t-9,12,t+9],a,{kind:"paint",chips:i}),n.cut("edge",(h,u)=>o(h,u)&&h>10.6,[10,t-9,16,t+9],i,{sharp:h=>h>11,edge:2.6});let l=vr(a,{seed:r,bare:i});n.box("cheek",5,t-2.5,0,7,6,3,l,{skip:["west"]}),e.cube("eye",[0,t-3.5,0],[5,8,5],l,{});let c=Jt([[-2,t+3],[-7,t+1.8],[-14.5,t-4.4],[-13.6,t-5.4],[-7,t-2],[-2,t-2.4]]);return n.cut("spike",c,[-16,t-6,-1,t+4],a,{kind:"paint",chips:i,sharp:h=>h<-11,edge:1}),n.box("spike core",-5.5,t-1.5,0,6,3,3,l,{skip:["east"]}),e.cube("band",[0,t-6,0],[5,2,5],O(n.gold,{glint:!1}),{}),n.gemmed&&n.jewel(n,t+.5,5,2,.9),Math.max(t+9,ja(n,t+4.5,1))},stone(n,t){let{M:e,rock:i,sd:r}=n,s=Jt([[-7,t+1],[-5,t+4.6],[1,t+5.8],[8,t+6.4],[13,t+4.4],[15.2,t-.4],[13.4,t-5.8],[8,t-7],[1,t-5],[-5,t-3.6]],!0);n.cut("stone",s,[-9,t-9,17,t+8],i,{kind:"stone",sharp:l=>l>11.5,edge:1.8});let a=ui(i,{seed:r});n.box("stone core",5.5,t-3.5,0,8,7,4,a,{rot:["z",0,[0,t,0]]}),n.box("stone back",-4,t-2.5,0,5,5,4,a,{rot:["z",22.5,[-4,t,0]]});let o=Xn(n.timber,{seed:r,joint:""});for(let l of[1,-1])e.cube(l>0?"fork front":"fork back",[0,t-6,l*2.5],[3,13,2],o,{rot:["x",0,[0,t,0]]});return ts(n,t-5,2,7),ts(n,t+3,1,7),e.cube("binding",[0,t-1,0],[4,3,8],Bm(n),{rot:["z",-22.5,[0,t,0]]}),n.gemmed&&n.jewel(n,t-2.5,7,2,.9),t+8},moon(n,t){let{M:e,S:i,gold:r,P:s}=n,a=12,o=t,l=Dn(He(4.5,o,a),He(-.6,o,11));n.cut("moon",(u,d)=>l(u,d)&&u>-1.5,[-2,o-13,17,o+13],i,{sharp:u=>u>2,edge:1.6});let c=ie([[2,o+9,.5],[8.4,o+6,.9],[11,o,1.1],[8.4,o-6,.9],[2,o-9,.5]]);n.cut("gold line",c,[0,o-11,13,o+11],r,{tone:.4},{z:.3,sides:"front"}),n.cut("gold line back",c,[0,o-11,13,o+11],r,{tone:.4},{z:-.3,sides:"back"});for(let u of[1,-1])n.box(u>0?"high arm":"low arm",5.5,o-1+u*2,0,9,2,2,O(r,{glint:!1}),{rot:["z",u*22.5,[1,o+u*2,0]]});e.cube("eye",[0,o-4,0],[5,8,5],O(r),{}),e.cube("back point",[-4,o-1.5,0],[4,3,3],O(r),{rot:["z",45,[-3.5,o,0]]});let h=n.gemmed?Pn(at("gem",s.gem),{light:1}):O(r);n.box("moon stone",7,o-1.5,0,3,3,3,h,{rot:["z",45,[7,o,0]]}),e.cube("cap",[0,o+4,0],[3,2,3],O(r),{skip:["down"]});for(let u of["z","x"])e.card("cap point",u,[0,o+6,0],3,5,(d,f,p,x,m)=>Math.abs(d+.5-p/2)>Math.max(.6,f/x*p/2+.2)?null:W(r,d<p/2?5:2.6));return t+13},jaw(n,t){let{M:e,sd:i}=n,r=qs(),s=(l,c)=>{let h=(c-t+40)%3.4/3.4;return l<10.6+4.6*(1-Math.abs(h-.4)/.6)-Math.abs(c-t)*.16},a=Jt([[-2,t+4],[5,t+6],[16,t+9.6],[16,t-10],[7,t-7],[3,t-3],[-2,t-3.6]],!1);n.cut("jaw",(l,c)=>a(l,c)&&s(l,c),[-3,t-11,17,t+10],r,{kind:"bone",sharp:l=>l>10.8,edge:1});let o=Ae(r,{seed:i});return n.box("jaw bone",5.5,t-2,0,7,5,4,o,{rot:["z",22.5*0,[0,t,0]]}),n.box("jaw ridge",8,t+3,0,8,3,3,o,{rot:["z",22.5,[4,t+3,0]]}),n.box("knuckle",-4,t-1.5,0,5,5,5,o,{rot:["z",45,[-4,t+1,0]]}),e.cube("socket",[0,t-4,0],[5,8,5],o,{}),ts(n,t-4,3,6),n.gemmed&&n.jewel(n,t+.5,5,2,.9),t+10},crystal(n,t){let{M:e,rock:i,sd:r,P:s}=n,a=ui(i,{seed:r});n.box("rock",0,t-4,0,6,9,6,a,{}),e.cube("rock turned",[0,t-3,0],[6,7,6],a,{rot:["y",45,[0,t,0]]}),Ni(n,"crystal high",2,t+1,15,4,-45);let{R:o}=Ys(n),l=Jt([[1,t+5],[9,t+9],[14.6,t+12.5],[13.4,t+6.6],[18,t+3.6],[14,t-.6],[17,t-7],[11.6,t-6.2],[9.6,t-12.6],[6.4,t-5.6],[1,t-4]]);return n.cut("crystal fan",l,[0,t-13,19,t+13],o,{kind:"crystal",sharp:c=>c>11,edge:.9,vein:(c,h)=>Math.abs(h-t-.6)<.5&&c<12&&Math.floor(c)%5<3,light:.5}),n.box("fan body",6.5,t-2,0,9,4,3,(c,h,u,d,f,p)=>W(o,c==="up"?5.4:c==="down"?1.4:4.4-u/f*2+((h+u)%(6*p)<p?1.3:0)),{rot:["x",45,[0,t,0]]}),Ni(n,"crystal back",-2,t+1,9,3,45),Ni(n,"crystal top",0,t+4,9,3,0),e.cube("band",[0,t-6,0],[5,2,5],O(n.gold,{glint:!1}),{}),t+14},cleaver(n,t){let{M:e,S:i,gold:r,sd:s}=n,a=He(12.6,t+5,1.5),o=(h,u)=>h>14.6&&[[t-3,1],[t+2.4,.7],[t-7.6,.8]].some(([d,f])=>Math.abs(u-d)<f-(15.6-h)*.5),l=Jt([[0,t+7.6],[14.4,t+8.6],[16,t+6.6],[15.8,t-10],[3.4,t-9],[2.4,t-5],[0,t-4]]);n.cut("blade",Dn(l,(h,u)=>a(h,u)||o(h,u)),[-1,t-11,17,t+9],i,{sharp:h=>h>12.8,edge:2});let c=Wt(i,{seed:s,band:12});n.box("back",7.5,t+7,0,13,2,2,O(i,{glint:!1}),{}),n.box("cheek",6,t-3,0,8,8,2,n.count?n.letters(c,i,[n.deck[0]],{x:3,y:1}):c,{}),e.cube("eye",[0,t-5,0],[4,13,4],O(r),{});for(let h of[-3,1,5])e.cube("rivet "+h,[0,t+h,0],[2,2,5],O(i),{rot:["z",45,[0,t+h+1,0]],skip:Fm});return t+9}},Nc=(n,t,e=6,i=4)=>{let{M:r,gold:s}=n;r.cube("socket",[0,t-2,0],[i,e,i],O(s),{}),r.cube("socket ring",[0,t-3,0],[i+1,1,i+1],O(s,{glint:!1}),{}),n.gemmed&&n.jewel(n,t+e/2-2,i,2,.9)},Uc=(n,t,e,i,r,s,a)=>{n.cut(t,e,i,r,{sharp:()=>!0,edge:1.2,...s},a)},td={...Um,snow(n,t){let{M:e,S:i,sd:r,P:s}=n,a=at("paint",s.paint),o=s.width+3,l=s.length-2,c=(d,f)=>{let p=o-Math.max(0,f-t-l+3)**2*.25*0-Math.max(0,t+2.5-f)*1.2;return Math.abs(d)<p&&f<t+l},h=o*2-8,u={kind:"paint",chips:i};n.cut("scoop",c,[-h/2,t-1,h/2,t+l],a,u,{z:-1,group:"scoop"});for(let d of[1,-1])n.cut(d>0?"right side":"left side",c,d>0?[h/2,t-1,o,t+l]:[-o,t-1,-h/2,t+l],a,u,{z:-1,group:"scoop",rot:["y",-d*45,[d*h/2,t,-1]]});n.box("steel lip",0,t+l-2,-1,h,2,1,(d,f,p,x,m,g)=>W(i,d==="up"?6:p<g?5.6:3.4-(St(f>>1,p,r)>.8?1:0)),{});for(let d of[-h/4,0,h/4])e.cube("rib "+d,[Math.round(d),t+2,-.5],[1,l-5,1],vr(a,{seed:r}),{});return e.cube("back wall",[0,t-1,.5],[h,3,2],vr(a,{seed:r,bare:i}),{rot:["x",22.5,[0,t,.5]]}),e.cube("socket",[0,t-5,0],[4,9,4],vr(a,{seed:r+1,bare:i}),{}),{height:t+l,at:0,z:2.2,side:!1}},trench(n,t){let{M:e,S:i,sd:r,P:s,gold:a}=n,o=at("paint",s.paint),l=s.length+1,c=s.width-1,h=Jt([[0,t+l+1],[c*.55,t+l-3],[c,t+l-9],[c,t+3],[c-1.5,t+1],[-c+1.5,t+1],[-c,t+3],[-c,t+l-9],[-c*.55,t+l-3]]),u=(f,p)=>h(f,p)&&!(f>c-1.6&&p<t+l-8&&p>t+3&&(p-t)%2<1),d=(f,p)=>p>t+l-6-Math.abs(f)*.3;n.cut("blade",(f,p)=>u(f,p)&&!d(f,p),[-c-1,t,c+1,t+l+2],o,{kind:"paint",chips:i},{z:-.5}),n.cut("edge",(f,p)=>u(f,p)&&d(f,p),[-c-1,t+l-12,c+1,t+l+2],i,{sharp:()=>!0,edge:2},{z:-.4}),e.cube("spine",[0,t,0],[2,l-5,2],vr(o,{seed:r,bare:i}),{skip:["down"]}),e.cube("hinge",[0,t-3,0],[5,4,4],O(a),{}),n.box("hinge pin",0,t-2,0,8,2,2,O(i),{});for(let f of[1,-1])n.box(f>0?"right shoulder":"left shoulder",f*c*.55,t,0,c-1,2,2,vr(o,{seed:r,bare:i}),{rot:["z",f*22.5,[f*1,t+1,0]]});return{height:t+l+1,at:1,z:2,side:!1}},shod(n,t){let{M:e,timber:i,S:r,sd:s,P:a}=n,o=a.length+1,l=a.width-1,c=Jt([[-l+1,t-1],[-l,t+2],[-l-.4,t+o-6],[-l*.6,t+o-1.6],[0,t+o],[l*.6,t+o-1.6],[l+.4,t+o-6],[l,t+2],[l-1,t-1]]),h=Jt([[-l+2.2,t+3],[-l+2,t+o-7],[-l*.4,t+o-4],[l*.4,t+o-4],[l-2,t+o-7],[l-2.2,t+3]]),u=[-l-1,t-1,l+1,t+o];n.cut("board",c,u,i,{kind:"wood"});let d=(p,x)=>c(p,x)&&!h(p,x)&&x>t+3;for(let p of[1,-1])n.cut(p>0?"shoe front":"shoe back",d,u,r,{sharp:(x,m)=>m>t+o-5,edge:1.4},{z:p*.5,sides:p>0?"front":"back"});let f=Qe(i,{seed:s});n.box("spine",0,t-2,0,3,o-4,3,f,{});for(let p of[1,-1])e.cube(p>0?"right shoulder":"left shoulder",[p*l/2,t-1,0],[l-1,2,2],f,{rot:["z",p*-22.5*0,[0,t,0]]}),e.cube(p>0?"right nail":"left nail",[p*(l-1),t+o*.45,0],[1,1,3],O(r),{});return{height:t+o,at:1,z:2.4,side:!1}},scapula(n,t){let{M:e,sd:i,P:r}=n,s=qs(),a=r.length+3,o=r.width,l=Jt([[-1.6,t-1],[-3,t+3],[-o+1,t+9],[-o-.5,t+a-3],[-o*.4,t+a],[o*.35,t+a-.6],[o+.6,t+a-5],[o*.7,t+9],[2.4,t+3.6],[1.8,t-1]],!0);n.cut("bone",l,[-o-3,t-2,o+3,t+a+2],s,{kind:"bone",sharp:(h,u)=>u>t+a-4,edge:1});let c=Ae(s,{seed:i});return n.box("bone ridge",1,t+1,.5,2,a-5,2,c,{rot:["z",-22.5*0,[0,t,0]]}),n.box("bone neck",0,t-3,0,4,6,4,c,{}),e.cube("bone knob",[-2,t-2,0],[3,3,4],c,{rot:["z",45,[-2,t,0]]}),ts(n,t-6,4,5),n.gemmed&&n.jewel(n,t+1,4,2,.9),{height:t+a,at:2,z:2.6,side:!1}},leaf(n,t){let{M:e,S:i,sd:r,P:s}=n,a=s.length+6,o=s.width,l=Le(Jt([[0,t+a],[1.6,t+a-4],[o*.8,t+a*.62],[o,t+a*.4],[o*.7,t+3],[2,t],[0,t]],!0)),c=(h,u)=>{let d=Math.abs(h),f=(u-t-d*.8+60)%4.2;return d<.55||f<.8&&u>t+2&&u<t+a-4};n.cut("leaf",l,[-o-1,t-1,o+1,t+a+1],i,{kind:"leaf",sharp:()=>!1,vein:(h,u)=>l(h,u)&&c(h,u),light:0}),n.box("stalk",0,t-2,0,2,a-6,2,(h,u,d,f,p,x)=>W(n.timber,h==="west"||h==="south"?4.4-(St(u,d>>2,r)>.7?1:0):2.6),{});for(let[h,u]of[[1,5],[-1,8]])n.cut(h>0?"small leaf right":"small leaf left",(d,f)=>Math.abs(f-t+3)<2*Math.sin(Math.max(0,Math.min(1,(h*d-1)/7))*Math.PI)**.7,h>0?[1,t-6,9,t]:[-9,t-6,-1,t],i,{kind:"leaf"},{rot:["z",h*22.5,[h,t-3,0]]});return n.gemmed&&n.box("dew",0,t+3,0,2,2,4,Pn(at("gem",s.gem),{light:1}),{rot:["z",45,[0,t+4,0]],skip:Fm}),{height:t+a,at:0,z:2,side:!1}},crystal(n,t){let{M:e,rock:i,sd:r,P:s,gold:a}=n,{R:o}=Ys(n),l=s.length+7,c=s.width-1,h=Jt([[-2,t],[-c,t+6],[-c+.6,t+l*.6],[-1,t+l],[c-1,t+l*.66],[c,t+7],[2.4,t]]);return n.cut("blade",h,[-c-1,t,c+1,t+l],o,{kind:"crystal",sharp:(u,d)=>d>t+l*.55,edge:1,vein:(u,d)=>Math.abs(u)<.5&&d>t+7&&d<t+l-5&&Math.floor(d)%5<3,light:.5}),n.box("crystal body",0,t,0,4,l-9,4,(u,d,f,p,x,m)=>W(o,u==="south"||u==="west"?4.8-(d+.5)/p*1.4:u==="up"?5.6:2.6+((d+f)%(6*m)<m?1.4:0)),{rot:["y",45,[0,t,0]]}),Ni(n,"crystal left",-3,t,10,2,22.5),Ni(n,"crystal right",3,t,8,2,-22.5),e.cube("rock",[0,t-3,0],[6,5,6],ui(i,{seed:r}),{}),e.cube("band",[0,t-5,0],[5,2,5],O(a,{glint:!1}),{}),{height:t+l,at:0,z:2.8,side:!1}},spear(n,t){let{M:e,S:i,gold:r,sd:s,P:a}=n,o=a.length+8,l=a.width*.45+.8,c=Le(Jt([[0,t+o],[1,t+o-4],[l*.82,t+o*.68],[l,t+o*.42],[l*.55,t+6.6],[1.2,t+4],[0,t+4]])),h=Math.ceil(l)+1;Uc(n,"blade",c,[-h,t+4,h,t+o],i,{edge:1.1}),e.cube("spine",[0,t+4,0],[1,o-8,1],(u,d,f)=>W(i,u==="south"||u==="west"?5.4:2),{rot:["y",45,[0,t,0]],skip:["down"]}),n.box("blade root",0,t+3,0,3,7,2,Wt(i,{seed:s,groove:!0}),{}),Nc(n,t,6);for(let u of[1,-1])n.box(u>0?"right lug":"left lug",u*4,t+.5,0,5,2,2,O(r),{rot:["z",u*22.5,[u*2,t+1.5,0]]});return{height:t+o,at:3,z:1.6,side:!1,hang:t-4}},trident(n,t){let{M:e,S:i,gold:r,sd:s,P:a}=n,o=a.length+7,l=a.width-1,c=ie([[0,t+3,1.5],[l*.7,t+4,1.5],[l,t+8,1.3],[l,t+o-8,1.1],[l-.4,t+o-4,.3]]),h=Jt([[l-1,t+o-4],[l+2.6,t+o-10],[l+.4,t+o-9.4],[l,t+o-8]]),u=Re(ie([[0,t+3,1.6],[0,t+o-6,1.3],[0,t+o,.3]]),Jt([[0,t+o],[3.4,t+o-6.4],[1,t+o-5.6],[0,t+o-6]])),d=Le(Re(c,h,u));Uc(n,"tines",d,[-l-3,t+1,l+3,t+o],i,{sharp:(f,p)=>p>t+o-11,edge:.9});for(let f of[-l,0,l])n.box("tine "+(f<0?"left":f?"right":"middle"),f,t+6,0,1,o-13,2,Wt(i,{seed:s}),{});for(let f of[1,-1])e.cube(f>0?"right arm":"left arm",[f*l*.55,t+2.5,0],[l-1,2,3],O(r),{rot:["z",f*22.5,[f*1,t+3,0]]});return Nc(n,t+1,6,5),{height:t+o,at:1,z:2.2,side:!1,hang:t-4}},partisan(n,t){let{M:e,S:i,gold:r,sd:s,P:a}=n,o=a.length+8,l=a.width,c=Le(Re(Jt([[0,t+o],[1.6,t+o-7],[3.4,t+11],[2,t+8],[0,t+8]]),Dn(He(3.4,t+9,l-.6,7),He(6.4,t+14.4,l-1,8.4))));Uc(n,"blade",c,[-l-4,t+1,l+4,t+o],i,{edge:1.1}),n.box("ridge",0,t+5,0,3,o-14,2,n.count>0&&a.runes!=="none"?Wt(i,{seed:s,groove:!0}):Wt(i,{seed:s,groove:!0}),{}),e.cube("ridge tip",[0,t+o-9,0],[1,5,1],Wt(i,{seed:s}),{skip:["down"]});for(let h of[1,-1])n.box(h>0?"right curl":"left curl",h*4.6,t+2,0,3,3,3,O(r),{rot:["z",45,[h*4.6,t+3.5,0]]});return Nc(n,t,7,5),{height:t+o,at:1,z:1.8,side:!1,hang:t-4}},glaive(n,t){let{M:e,S:i,gold:r,sd:s,P:a}=n,o=a.length+10,l=a.width*.5+2,c=Jt([[-1.6,t+3],[-2,t+10],[-2.6,t+o*.6],[-4.6,t+o],[0,t+o-3.6],[l-.6,t+o*.62],[l,t+13],[l-1.4,t+8],[2.6,t+6.6],[2,t+3]]),h=Jt([[-2,t+13],[-5.6,t+16.6],[-2.4,t+17]]);Uc(n,"blade",Re(c,h),[-7,t+3,Math.ceil(l)+1,t+o],i,{sharp:(d,f)=>d>.4||f>t+o-5,edge:1.5});let u=Wt(i,{seed:s,groove:!0,dark:.6});return n.box("blade back",-.5,t+3,0,3,o-14,2,u,{}),e.cube("blade high",[-2,t+o-12,0],[1,8,1],u,{rot:["z",22.5*0,[0,t,0]]}),Nc(n,t,6,5),n.box("guard",.5,t+3,0,9,1,4,O(r),{}),{height:t+o,at:2,z:1.7,side:!0,hang:t-4}}},Oc=(n,t,{drop:e=9,thick:i=5.4,rise:r=3.4}={})=>{let s=o=>n+2+r*Math.sin(Math.min(1,o/t*1.25)*Math.PI*.62)-e*Math.max(0,o/t-.3)**1.9*2.1,a=o=>s(o)-i*(1-Math.max(0,o/t-.35)**1.6*2)*(o<3?.75+o*.083:1);return{back:s,edge:a,f:(o,l)=>o>-1.5&&o<t&&l<s(o)&&l>a(o),mid:o=>s(o)*.42+a(o)*.58}},Om=(n,t)=>{let{M:e,timber:i,sd:r}=n,s=Qe(i,{seed:r+2});t.forEach(([a,o],l)=>{a<12||(e.cube("hand peg "+(l+1),[o*3.5,a,0],[6,2,2],s,{rot:["z",o*22.5,[0,a+1,0]]}),e.cube("hand peg end "+(l+1),[o*7,a-.5,0],[2,3,3],s,{rot:["z",o*22.5,[0,a+1,0]]}),e.cube("peg ring "+(l+1),[0,a-.5,0],[4,3,4],O(n.gold,{glint:!1}),{}))})},Fc=(n,t,e,i,r=3)=>{let s=Math.floor(e*.8/r);for(let a=0;a<r;a++){let o=1+a*s,l=t.back(o+s/2)-t.back(o),c=Math.atan2(l,s/2)*180/Math.PI,h=Math.max(-45,Math.min(45,Math.round(c/22.5)*22.5));n.M.cube("blade back "+(a+1),[o+s/2,t.back(o+s/2)-1.4,0],[s+1,1,2],i,{rot:["z",h,[o+s/2,t.back(o+s/2)-.9,0]]})}},ed={field(n,t){let{M:e,S:i,sd:r,P:s}=n,a=s.width,o=s.blade2-1,l=s.reach,c=ie([[0,t-2,1.3],[.6,t+3,1.2],[l*.5,t+5.4,1.1],[l-.6,t+3.4,1.1],[l,t-1,1]]);n.cut("neck",c,[-2,t-4,l+3,t+8],i,{kind:"forged"});let h=ci(i,{seed:r});e.cube("ferrule",[0,t-4,0],[4,5,4],h,{}),e.cube("neck foot",[0,t+1,0],[2,3,2],h,{}),e.cube("neck top",[l*.5,t+4.4,0],[Math.max(2,Math.round(l*.6)),2,2],h,{});let u=["z",-22.5,[l,t+1,0]];return e.card("blade","x",[l,t-o,0],a,o,tr(i,(d,f)=>Math.abs(d)<a/2-Math.max(0,f-t+2)*.8&&f<t,[-a/2,t-o,a/2,t],{kind:"forged",sharp:(d,f)=>f<t-o+3,edge:1.4,seed:r}),{rot:u}),n.solid(l-1.5,t-o,l+1.5,t,u),e.cube("blade rib",[l,t-Math.floor(o/2),0],[1,Math.floor(o/2)+1,Math.max(2,a-5)],h,{rot:u}),n.gemmed&&n.jewel(n,t-1.5,4,2,.9),{height:t+7,at:-9,z:3}},claw(n,t){let{M:e,S:i,gold:r,sd:s,P:a}=n,o=a.reach+2,l=a.blade2,c=ie([[1,t+1,1.5],[o*.55,t+2.6,1.4],[o,t,1.2],[o+.6,t-l*.55,1],[o-2,t-l,.3]]);for(let h of[-1,0,1]){let u=h?["y",-h*22.5,[0,t,h*1.5]]:void 0;n.cut(["left","middle","right"][h+1]+" claw",c,[0,t-l-1,o+3,t+5],i,{sharp:(d,f)=>f<t-l*.55,edge:.9},{z:h*1.5,rot:u}),e.cube(["left","middle","right"][h+1]+" claw core",[o*.5,t+1,h*1.5],[Math.round(o*.7),2,1],Wt(i,{seed:s+h}),{rot:u})}return e.cube("head",[0,t-3,0],[5,7,6],O(r),{}),e.cube("cap",[0,t+4,0],[4,1,4],O(r,{glint:!1}),{skip:["down"]}),n.gemmed&&n.jewel(n,t+.5,6,3,.9),{height:t+6,at:-l,z:3.4}},antler(n,t){let{M:e,sd:i,P:r}=n,s=qs(),a=r.reach+3,o=r.blade2,l=Re(ie([[-2,t+1,1.9],[a*.5,t+2.4,1.8],[a,t-1,1.5],[a+.6,t-o*.6,1.1],[a-1.6,t-o,.3]]),ie([[a*.55,t+2,1.4],[a*.8,t+6,1],[a*.75,t+10,.3]]),ie([[a*.9,t,1.2],[a+4,t+2.6,.8],[a+6,t+6,.3]]),ie([[a*.4,t+1,1.2],[a*.42,t-4,.8],[a*.3,t-7,.3]]));n.cut("antler",l,[-4,t-o-1,a+8,t+11],s,{kind:"bone"});let c=Ae(s,{seed:i});return n.box("antler beam",a*.3,t,0,Math.round(a*.8),3,3,c,{rot:["z",22.5*0,[0,t,0]]}),e.cube("antler fall",[a,t-6,0],[2,7,2],c,{rot:["z",0,[0,t,0]]}),ts(n,t-2,3,6),n.gemmed&&n.jewel(n,t+1.5,4,2,.9),{height:t+10,at:-o,z:2.6}},moon(n,t){let{M:e,S:i,gold:r,sd:s,P:a}=n,o=a.width*.95,l=a.reach,c=t-4,h=Dn(He(l,c,o),He(l-1.6,c+o*.55,o*.92));n.cut("crescent",h,[Math.floor(l-o-1),Math.floor(c-o-1),Math.ceil(l+o+1),Math.ceil(c+o+1)],i,{sharp:(d,f)=>f<c+1,edge:1.5});let u=(d,f)=>{let p=d,x=f-t-1,m=Math.hypot(p,x),g=Math.atan2(x,p);return m<4.6+3*Math.max(0,Math.cos(g*8))**1.5};return n.cut("sun",u,[-8,t-7,8,t+9],r,{tone:.5},{z:.2}),e.cube("sun face",[0,t-2,0],[6,6,5],O(r),{}),n.gemmed&&n.jewel(n,t+1,5,4,1),n.box("arm",l*.5+1,t,0,Math.round(l*.75),2,2,O(r,{glint:!1}),{rot:["z",-22.5,[2,t+1,0]]}),n.box("arm drop",l,t-9,0,2,7,2,O(r),{}),{height:t+9,at:-o-8,z:3.2}},sprout(n,t){let{M:e,S:i,timber:r,sd:s,P:a}=n,o=a.reach,l=a.blade2+2,c=a.width*.6,h=(x,m)=>{let g=Math.abs(x-o-1),_=(m-t+g*.8+60)%3.6;return g<.5||_<.7},u=(x,m)=>{let g=(t+1-m)/l;return g>0&&g<1&&Math.abs(x-o-1)<c*Math.sin(Math.min(1,g*1.15+.08)*Math.PI)**.75+.3};n.cut("leaf",u,[Math.floor(o-c),t-l,Math.ceil(o+2+c),t+1],i,{kind:"leaf",vein:(x,m)=>u(x,m)&&h(x,m),light:0});let d=ie([[0,t-2,1.4],[1,t+3,1.3],[o*.5,t+5.6,1.2],[o,t+3.6,1.1],[o+1,t,.9]]),f=Xn(r,{seed:s,joint:""});n.cut("stem",d,[-2,t-4,o+4,t+8],r,{kind:"wood"}),e.cube("stem core",[o*.5,t+4.5,0],[Math.round(o*.6),2,2],f,{}),e.cube("stem foot",[0,t-3,0],[4,5,4],f,{rot:["y",45,[0,t,0]]}),n.box("blade back",o+1,t-Math.floor(l*.6),0,1,Math.floor(l*.6),2,(x,m,g)=>W(i,x==="west"||x==="south"?5:2.4),{});let p=(x,m)=>Math.abs(x+4)<2.4*Math.sin(Math.max(0,Math.min(1,(m-t-1)/7))*Math.PI)**.7;return n.cut("bud leaf",p,[-7,t+1,-1,t+8],i,{kind:"leaf"},{rot:["z",22.5,[-1,t+1,0]]}),n.gemmed&&n.box("dew",0,t+2.5,0,3,3,3,Pn(at("gem",a.gem),{light:1}),{rot:["z",45,[0,t+4,0]]}),{height:t+8,at:-l,z:2.6}},scythe(n,t){let{M:e,S:i,gold:r,sd:s,P:a}=n,o=a.reach*2+6,l=Oc(t,o,{thick:4.6,drop:7});return n.cut("blade",l.f,[-2,Math.floor(t-12),o,t+7],i,{sharp:(c,h)=>h<l.mid(c),edge:1.6}),Fc(n,l,o,O(i,{glint:!1})),e.cube("ring",[0,t-2,0],[5,5,5],O(r),{}),e.cube("ring band",[0,t-5,0],[4,2,4],O(r,{glint:!1}),{}),n.gemmed&&n.jewel(n,t+.5,5,2,.9),Om(n,[[Math.round(t*.62),-1]]),{height:t+7,at:-12,z:1.8,hang:t-8}},reaper(n,t){let{M:e,S:i,gold:r,sd:s,P:a}=n,o=a.reach*2+9,l=Oc(t,o,{thick:7.4,drop:11,rise:4.4}),c=(f,p)=>{for(let[x,m,g]of[[5,5,2.6],[11,4.4,2.4],[17,3.4,2.2]]){let _=p-l.back(x)+1;if(_>0&&_<m&&f>x-g*(1-_/m)-_*.5&&f<x+g*(1-_/m)-_*.5)return!0}return!1};n.cut("blade",Re(l.f,c),[-3,Math.floor(t-17),o,t+13],i,{sharp:(f,p)=>p<l.mid(f)-.4,edge:1.7,vein:a.runes==="none"?null:(f,p)=>f>5&&f<o*.62&&Math.abs(p-l.mid(f)-1.4)<.5&&Math.floor(f)%4<2,light:0}),Fc(n,l,o,ci(i,{seed:s}));let h=qs(),u=Ae(h,{seed:s}),d=(f,p,x,m,g,_)=>{let v=Math.abs((p+.5)/_-m/_/2),M=x/_;return(f==="south"||f==="north")&&v>.6&&v<2.6&&M>2&&M<4.4?n.gemmed&&v>1&&v<2.2&&M>2.5&&M<4?W(n.light,5,1):W(h,0):(f==="south"||f==="north")&&v<.5&&M>4.6&&M<5.8?W(h,.4):u(f,p,x,m,g,_)};return e.cube("skull",[0,t-2,0],[6,7,6],d,{}),e.cube("skull jaw",[0,t-5,0],[4,4,5],(f,p,x,m,g,_)=>(f==="south"||f==="north")&&x>=g-2*_&&(p/_|0)%2?W(h,.6):u(f,p,x,m,g,_),{}),n.box("back hook",-5,t+1,0,6,2,2,ci(i,{seed:s}),{rot:["z",-45,[-3,t+2,0]]}),Om(n,[[Math.round(t*.6),-1]]),{height:t+12,at:-17,z:1.9,hang:t-6}},shardscythe(n,t){let{M:e,rock:i,gold:r,sd:s,P:a}=n,{R:o}=Ys(n),l=a.reach*2+7,c=Oc(t,l,{thick:6.6,drop:10,rise:4}),h=(u,d)=>d>c.edge(u)+(Math.abs(u*.32%1-.5)*2.2-.4)&&d<c.back(u)+Math.abs((u*.21+.2)%1-.5)*3-.6&&u>-1.5&&u<l;return n.cut("blade",h,[-2,Math.floor(t-15),l,t+9],o,{kind:"crystal",sharp:(u,d)=>d<c.mid(u)-1,edge:1,vein:(u,d)=>u>3&&u<l*.7&&Math.abs(d-c.mid(u)-1.6)<.5&&Math.floor(u)%5<3,light:.5}),Fc(n,c,l,(u,d,f,p,x,m)=>W(o,u==="up"?5.6:u==="down"?1.6:4.2+(d%(4*m)<m?1.2:0)),3),e.cube("rock",[0,t-3,0],[6,7,6],ui(i,{seed:s}),{}),e.cube("rock turned",[0,t-2,0],[6,5,6],ui(i,{seed:s+1}),{rot:["y",45,[0,t,0]]}),Ni(n,"crystal back",-2,t+1,9,3,45),Ni(n,"crystal top",0,t+3,8,2,0),e.cube("band",[0,t-5,0],[5,2,5],O(r,{glint:!1}),{}),{height:t+13,at:-15,z:2,hang:t-7}},ribscythe(n,t){let{M:e,sd:i,P:r}=n,s=qs(),a=r.reach*2+6,o=Oc(t,a,{thick:5,drop:11,rise:4}),l=(h,u)=>h>5&&h<a-6&&u<o.edge(h)+1.2&&h*.5%1<.4;n.cut("blade",Dn(o.f,l),[-2,Math.floor(t-16),a,t+8],s,{kind:"bone",sharp:(h,u)=>u<o.mid(h)-.6,edge:1.1});let c=Ae(s,{seed:i});Fc(n,o,a,c);for(let h=0;h<4;h++){let u=t-6-h*5;if(u<22)break;e.cube("spine "+(h+1),[0,u,0],[5,2,5],c,{rot:["y",45,[0,u,0]]}),e.cube("spine wing "+(h+1),[0,u+.5,0],[9-h,1,2],c,{})}return e.cube("hip",[0,t-2,0],[6,6,5],c,{}),n.box("hip left",-3.5,t-1,0,4,4,4,c,{rot:["z",45,[-3.5,t+1,0]]}),ts(n,t-3,2,7),n.gemmed&&n.jewel(n,t+1,5,3,1),{height:t+8,at:-16,z:2,hang:t-7}}};var CM=["up","down","east","west"];var Ka=(n,t,{lit:e=6,low:i=1}={})=>{let r={};return(s,a,o,l,c)=>{let h=r[c]||=wc(t,c),u=(m,g)=>m>=0&&g>=0&&m<o&&g<l&&h[g][m];if(!u(s,a))return null;let d=!u(s,a-1),f=!u(s,a+1),p=!u(s-1,a),x=!u(s+1,a);return d?W(n,e):f?W(n,i):c>1?u(s,a-2)?u(s,a+2)?p?W(n,4.8):x?W(n,2.4):W(n,3.8-(St(s>>1,a>>1,5)>.8?.8:0)):W(n,2.2):W(n,5):W(n,x?2.4:4)}};var Dm=(n,t,e,i,r)=>{let{M:s,P:a}=n,o=Pn(at("gem",a.gem),{light:r}),l=Math.max(2,i+(a.gemSize||0)),c=[0,t,0];if(Ac[a.gemMount]?.(n,t,e,l),_m(n,t,e,l,r))return;let h=(u,d,f,p,x)=>s.cube(u,[0,t-f/2,0],[d,f,p],o,{...x?{rot:["z",45,c]}:{},skip:CM});if(a.cut==="square")h("stone",l,l,e+1);else if(a.cut==="bar")h("stone",Math.max(2,l-1),l+1,e+1);else if(a.cut==="stepped")h("stone",l,l,e+1,!0),h("stone table",Math.max(1,l-1),Math.max(1,l-1),e+2);else if(a.cut==="round"){let u=l+1,d=(f,p,x,m,g)=>Math.hypot(f+.5-x/2,p+.5-m/2)/(x/2)>(g===1?1.02:.99)?null:o("south",f,p,x,m,g);for(let f of[1,-1])s.card(f>0?"stone":"stone back","z",[0,t-u/2,f*(e/2+.3)],u,u,d,{sides:f>0?"front":"back"})}else h("stone",l,l,e+1,!0)};var jt=(n,t,e,i,r,s=1)=>({id:n,name:t,kind:"number",min:e,max:i,step:s,def:r}),ne=(n,t,e,i,r)=>({id:n,name:t,kind:"pick",list:e,def:i,...r?{like:r}:{}}),nd=(n,t,e)=>({id:n,name:t,kind:"flag",def:e}),ce=(n,t,e,i,r)=>({id:n,name:t,kind:"color",list:[...Object.keys(e),...r?["none"]:[]],def:i}),Bc=(n,t)=>[ne("runes","Runes",["glow","inlay","none"],n,[5,2,2]),ne("runeSet","Rune set",["letters","marks","sky"],"letters"),...t>1?[jt("count","How many runes",1,t,Math.min(3,t))]:[],{id:"letters",name:"Which runes",kind:"letters",list:[...Bs],most:t,def:""},{...jt("shuffle","Rune shuffle",0,999,0),like:"any"},{id:"runeColor",name:"Rune color",kind:"color",list:["gem",...Object.keys(zs)],def:"gem"}],$s=n=>[ce("gem","Gem",zs,n,!0),ne("cut","Gem cut",["diamond","square","stepped","round","bar",...bm],"diamond",[4,2,2,2,1,2,2,2,2,2,2]),ne("gemMount","Gem setting",Object.keys(Ac),"none"),jt("gemSize","Gem size",-1,1,0)],Qa=["block","ball","ring","spike","knob","none","diamond","wheel","lobes","cap","hook","claw","globe",...Object.keys(Ya)],to=(n,t,e)=>[ne("shaft","Shaft",mm,n),ne("grip","Grip",fm,t),ce("leather","Grip color",Sc,e),jt("worn","Grip wear",0,3,1),jt("low","Grip height",0,30,0)],Zs=(n,t)=>[ne("fabric","Hanging piece",pm,n),ce("cloth","Fabric color",Wu,t),nd("sway","Swings",!0),ne("neck","Collar",Object.keys(Tc),"none"),ne("finish","Metal finish",Object.keys(vm),"plain")],fi={sword:[ne("form","Blade",Rm,"barbed"),jt("length","Blade length",14,70,46),jt("width","Blade width",2,5,3),jt("barbs","Barbs",0,3,3),jt("bend","Curve",2,5,4),ne("build","Hilt size",["slim","full"],"slim"),ne("hilt","Guard",Cm,"winged"),jt("guard","Guard length",4,9,6),ne("rise","Guard angle",[0,22.5,45,-22.5],22.5,[2,5,1,1]),ne("wing","Guard ends",Lm,"hook"),ne("grip","Grip",Pm,"leather"),jt("grip2","Grip length",7,16,10),ne("pommel","Pommel",Im,"diamond"),ce("blade","Blade metal",Sr,"blued"),ce("metal","Fittings",wr,"gold"),ce("leather","Grip color",Sc,"purple"),ce("wood","Wood",yr,"walnut"),ce("stone","Stone",Er,"obsidian"),jt("worn","Grip wear",0,3,1),...Zs("none","purple"),...$s("turquoise"),...Bc("glow",5)],pickaxe:[ne("head","Head",["dwarven",...Object.keys(ju)],"dwarven"),ne("bend","Head curve",[22.5,0],22.5,[3,1]),jt("arm","Arm length",7,9,8),jt("point","Point length",8,13,11),ne("back","Other side",["point","chisel","hammer"],"point",[4,2,3]),jt("handle","Handle length",20,46,33),jt("wrap","Wrap length",7,14,12),jt("collars","Collars",0,2,1),ne("cap","Top",["block","spike","none"],"block"),ne("pommel","Lower end",Qa,"block"),ce("blade","Head",Sr,"black"),ce("metal","Fittings",wr,"bronze"),...$s("emerald"),ce("stone","Stone",Er,"flint"),ce("wood","Handle wood",yr,"cherry"),...to("straight","leather","green"),...Zs("none","green"),...Bc("glow",2)],axe:[ne("head","Head",[...Object.keys(Xu),...Object.keys(Qu),...Object.keys(Ku)],"battle"),ne("back","Other side",["blade","hammer","spike"],"blade",[3,2,2]),jt("reach","Head reach",9,16,16),jt("tall","Head height",14,26,23),jt("handle","Handle length",24,60,34),jt("wrap","Wrap length",7,14,12),jt("collars","Collars",0,3,2),ne("cap","Top",["spike","block","none"],"spike"),ne("pommel","Lower end",Qa,"block"),ce("blade","Head",Sr,"blued"),ce("metal","Fittings",wr,"gold"),ce("paint","Paint",Wa,"red"),...$s("ruby"),ce("stone","Stone",Er,"granite"),ce("wood","Handle wood",yr,"ebony"),...to("straight","leather","red"),...Zs("none","red"),...Bc("glow",2)],shovel:[ne("head","Blade",[...Object.keys(qu),...Object.keys(td)],"digging"),jt("width","Half width",5,9,8),jt("length","Blade length",14,22,17),ne("fold","Sides folded",[22.5,0],22.5,[3,1]),nd("step","Foot steps",!0),jt("wear","Paint left",4,12,7),jt("handle","Handle length",17,66,21),ne("end","Handle end",["D","T","knob"],"D"),jt("wrap","Wrap length",6,16,10),ne("pommel","Lower end",Qa,"block"),ce("blade","Blade metal",Sr,"steel"),nd("band","Painted band",!0),ce("paint","Paint",Wa,"pink"),ce("paint2","Grip paint",Wa,"teal"),ce("metal","Fittings",wr,"steel"),ce("wood","Handle wood",yr,"ash"),ce("stone","Stone",Er,"granite"),...$s("none"),...to("straight","wood","brown"),...Zs("none","red")],mace:[ne("head","Head",Object.keys(ym),"flanged"),jt("size","Head size",3,6,4),jt("links","Chain links",3,8,5),jt("handle","Handle length",18,40,28),jt("wrap","Wrap length",6,16,10),ne("pommel","Lower end",Qa,"ball"),ce("blade","Head metal",Sr,"steel"),ce("metal","Fittings",wr,"gold"),ce("stone","Stone",Er,"granite"),ce("wood","Wood",yr,"walnut"),...$s("ruby"),...to("straight","leather","red"),...Zs("none","red")],hoe:[ne("head","Blade",["square","round","pointed","fork",...Object.keys(ed)],"round"),jt("width","Blade width",7,12,10),jt("blade2","Blade length",9,14,12),ne("angle","Blade angle",[-22.5,0],-22.5),jt("reach","Arm length",8,11,10),ne("back","Other side",["spike","knob","none"],"spike"),jt("handle","Handle length",28,70,36),jt("wrap","Wrap length",7,14,11),jt("collars","Collars",0,2,2),ne("cap","Top",["block","spike","none"],"block"),ne("pommel","Lower end",Qa,"ball"),ce("blade","Blade metal",Sr,"jade"),ce("metal","Fittings",wr,"copper"),...$s("amber"),ce("stone","Stone",Er,"granite"),ce("wood","Handle wood",yr,"birch"),...to("straight","leather","teal"),...Zs("none","orange"),...Bc("glow",1)]},pi={sword:{rune:{name:"Rune Sword",vary:{length:[30,56],width:[3,4],barbs:[1,3],hilt:["winged","swept"],pommel:["diamond","claw"],wing:["hook","fang","leaf"]},params:{},effect:{type:"sparkle"}},knight:{name:"Knight Sword",vary:{length:[38,62],width:[3,4],hilt:["cross","winged"],rise:[-22.5,0,22.5],wing:["none"],pommel:["wheel","ball","diamond"]},params:{form:"knight",hilt:"cross",grip:"leather",pommel:"wheel",length:52,width:3,grip2:9,guard:7,rise:-22.5,blade:"bright",metal:"brass",leather:"blue",gem:"sapphire",runes:"glow",count:2},effect:{type:"shimmer"}},claymore:{name:"Claymore",vary:{length:[50,70],width:[4,5],hilt:["vee","cross"],guard:[7,9],grip2:[12,16],pommel:["ball","wheel","spike"]},params:{form:"great",hilt:"vee",grip:"double",grip2:13,pommel:"ball",length:62,width:4,guard:8,rise:22.5,blade:"black",metal:"dark",leather:"tan",gem:"amethyst",runes:"glow"},effect:{type:"smoke"}},viking:{name:"Viking Sword",vary:{length:[28,50],width:[3,5],pommel:["lobes","ball","globe"]},params:{form:"broad",hilt:"lobed",grip:"leather",grip2:7,pommel:"lobes",length:40,width:4,guard:5,blade:"damask",metal:"bronze",leather:"oxblood",gem:"amber",runes:"glow"},effect:{type:"embers"}},katana:{name:"Katana",vary:{length:[40,64],width:[2,4],bend:[3,5],grip2:[12,16],pommel:["cap","ring"],runes:["none"]},params:{form:"curved",hilt:"disc",grip:"crossed",grip2:13,pommel:"cap",length:54,width:3,bend:4,blade:"steel",metal:"gold",leather:"black",gem:"rose",runes:"none"},effect:{type:"petals",color:"#f59ac0"}},scimitar:{name:"Scimitar",vary:{length:[30,56],width:[3,5],hilt:["swept","disc"],pommel:["hook","ball"]},params:{form:"sabre",hilt:"swept",grip:"leather",grip2:10,pommel:"hook",length:42,width:4,guard:6,blade:"steel",metal:"gold",leather:"teal",gem:"ruby",runes:"glow"},effect:{type:"dust",color:"#ffd873",strength:1.5}},rapier:{name:"Rapier",vary:{length:[48,70],width:[2,4],pommel:["ball","cap","claw"],hilt:["cup"],runes:["none"]},params:{form:"needle",hilt:"cup",grip:"wire",grip2:7,pommel:"ball",length:60,width:3,guard:6,blade:"frost",metal:"silver",leather:"blue",gem:"moonstone",runes:"none"},effect:{type:"frost",color:"#a8e4ff"}},flamberge:{name:"Flamberge",mood:"noble",vary:{length:[48,70],width:[3,5],hilt:["cross","vee"],guard:[6,9],grip2:[11,16],pommel:["ball","wheel","spike"]},params:{form:"flame",length:60,width:4,hilt:"cross",guard:8,rise:0,grip:"double",grip2:14,pommel:"ball",blade:"bright",metal:"gold",leather:"red",gem:"ruby",runes:"glow",count:1},effect:{type:"embers"}},falchion:{name:"Falchion",mood:"plain",vary:{length:[28,46],width:[3,5],hilt:["cross","lobed","disc"],grip:["cloth","cord"],pommel:["hook","cap","wheel"]},params:{form:"falchion",length:36,width:4,hilt:"cross",guard:5,rise:0,grip:"leather",grip2:9,pommel:"cap",blade:"steel",metal:"dark",leather:"brown",gem:"none",runes:"none"},effect:{type:"glint"}},twin:{name:"Twin Fang",mood:"magic",vary:{length:[34,58],width:[3,5],hilt:["winged","vee","swept"],pommel:["claw","diamond","spike"]},params:{form:"twin",length:46,width:4,hilt:"winged",wing:"fang",guard:6,rise:22.5,grip:"leather",grip2:10,pommel:"claw",blade:"black",metal:"silver",leather:"teal",gem:"turquoise",runes:"glow",count:1},effect:{type:"motes"}},broken:{name:"Shattered Sword",mood:"magic",vary:{length:[36,60],width:[3,5],hilt:["cross","winged","vee"],grip:["cloth","leather"],pommel:["wheel","diamond","ball"],fabric:["strip"]},params:{form:"broken",length:50,width:4,hilt:"cross",guard:7,rise:-22.5,grip:"cloth",grip2:10,pommel:"wheel",blade:"damask",metal:"bronze",cloth:"linen",fabric:"strip",gem:"amber",runes:"glow",count:2},effect:{type:"embers"}},crystal:{name:"Crystal Sword",mood:"magic",vary:{length:[32,58],width:[3,5],hilt:["swept","winged","disc"],pommel:["claw","diamond"],grip:["wire","cloth"]},params:{form:"crystal",length:44,width:4,hilt:"swept",guard:6,grip:"wire",grip2:9,pommel:"claw",metal:"silver",leather:"white",gem:"sapphire",runes:"none"},effect:{type:"sparkle"}},sawbone:{name:"Sawbone",mood:"rough",vary:{length:[32,58],width:[3,5],hilt:["lobed","block"],grip:["fur","cord","ribbed"],pommel:["globe","cap","ball"],fabric:["strip","knot"]},params:{form:"sawbone",length:44,width:4,hilt:"block",guard:5,grip:"fur",grip2:9,pommel:"globe",metal:"copper",leather:"brown",wood:"driftwood",gem:"none",runes:"none",cloth:"red",fabric:"strip"},effect:{type:"dust"}},headsman:{name:"Headsman's Sword",mood:"plain",vary:{length:[42,66],width:[4,5],hilt:["cross","lobed"],grip2:[12,16],grip:["cloth","cord"],pommel:["wheel","ball","cap"],fabric:["strip","tassel"]},params:{form:"headsman",length:54,width:5,hilt:"cross",guard:6,rise:0,grip:"cord",grip2:14,pommel:"wheel",blade:"steel",metal:"dark",leather:"black",gem:"none",runes:"inlay",count:3},effect:{type:"smoke"}},toothed:{name:"Glass-toothed Club Sword",mood:"rough",vary:{length:[28,46],width:[4,5],hilt:["block"],grip:["cord","cloth"],pommel:["globe","ring"],fabric:["strip","tassel"]},params:{form:"toothed",length:36,width:5,hilt:"block",guard:4,grip:"cord",grip2:10,pommel:"globe",metal:"copper",wood:"cherry",leather:"tan",stone:"obsidian",gem:"none",runes:"glow",count:2,cloth:"orange",fabric:"tassel"},colors:{stone:["obsidian","obsidian","flint","slate"]},effect:{type:"embers"}},khopesh:{name:"Sickle Sword",mood:"noble",vary:{length:[34,56],width:[3,5],hilt:["lobed","disc"],grip:["ribbed","wire","cloth"],pommel:["cap","ball","hook"]},params:{form:"sickle",length:44,width:4,hilt:"lobed",guard:4,grip:"cloth",cloth:"blue",grip2:10,pommel:"cap",blade:"bronze",metal:"gold",leather:"blue",gem:"turquoise",runes:"none"},effect:{type:"dust",color:"#ffd873"}},gladius:{name:"Gladius",vary:{length:[16,30],width:[4,5],pommel:["globe","ball","cap"],grip:["ribbed","wire"]},params:{form:"leaf",hilt:"block",grip:"ribbed",grip2:9,pommel:"globe",length:24,width:5,guard:5,build:"full",blade:"bronze",metal:"copper",leather:"white",wood:"cherry",gem:"ruby",runes:"glow"},effect:{type:"flame",strength:1.5}}},mace:{flanged:{name:"Flanged Mace",mood:"noble",params:{head:"flanged",size:4,handle:28,shaft:"rod",grip:"leather",pommel:"ball",blade:"steel",metal:"gold",leather:"red",gem:"ruby"},vary:{size:[3,5],handle:[24,34],shaft:["straight","joined"],grip:["cord"],pommel:["spike","ring"],fabric:["ribbon","tassel"]},effect:{type:"sparkle"}},star:{name:"Morning Star",mood:"plain",params:{head:"star",size:5,handle:30,shaft:"straight",grip:"cord",pommel:"block",blade:"black",metal:"dark",leather:"black",wood:"walnut",gem:"none"},vary:{size:[4,6],handle:[26,38],shaft:["joined","turned"],grip:["leather"],pommel:["ring","ball"],fabric:["strip","knot"]},effect:{type:"embers"}},flail:{name:"Flail",mood:"plain",params:{head:"flail",size:5,links:5,handle:30,shaft:"straight",grip:"leather",pommel:"ring",blade:"steel",metal:"bronze",leather:"brown",wood:"cherry",gem:"none"},vary:{size:[4,6],links:[4,7],handle:[28,36],shaft:["turned","joined"],grip:["cord","cloth"],pommel:["ball","block"],fabric:["strip"]},effect:{type:"dust"}},studded:{name:"Studded Club",mood:"rough",params:{head:"studded",size:5,handle:20,shaft:"straight",grip:"cloth",pommel:"knob",blade:"steel",metal:"dark",wood:"oak",leather:"tan",cloth:"linen",gem:"none"},vary:{size:[4,6],handle:[18,26],grip:["cord","leather"],pommel:["block"],fabric:["strip","knot"]},effect:{type:"dust"}},bat:{name:"Spiked Bat",mood:"plain",params:{head:"bat",size:4,handle:20,shaft:"straight",grip:"cloth",pommel:"knob",blade:"steel",metal:"steel",wood:"ash",cloth:"red",gem:"none"},vary:{size:[4,5],handle:[18,24],grip:["cord"],fabric:["strip"]},effect:{type:"embers"}},burl:{name:"Root Club",mood:"rough",params:{head:"burl",size:5,handle:28,shaft:"branch",grip:"fur",pommel:"none",wood:"driftwood",stone:"moss",leather:"brown",cloth:"green",gem:"none"},vary:{size:[4,6],handle:[26,34],grip:["cord","cloth"],fabric:["strip","knot"]},colors:{stone:["moss","granite","slate","redstone"]},effect:{type:"motes"}},bone:{name:"Bone Club",mood:"rough",params:{head:"bone",size:5,handle:26,shaft:"bone",grip:"fur",pommel:"knob",leather:"black",cloth:"red",gem:"none"},vary:{size:[4,6],handle:[22,30],grip:["cloth","leather"],fabric:["strip","knot"]},effect:{type:"smoke"}},sceptre:{name:"Royal Sceptre",mood:"royal",params:{head:"sceptre",size:4,handle:32,wrap:7,shaft:"rod",grip:"cord",pommel:"spike",metal:"gold",leather:"purple",cloth:"purple",fabric:"tassel",gem:"amethyst"},vary:{size:[3,5],handle:[28,38],shaft:["turned"],pommel:["ball","ring"],fabric:["tassel","ribbon"]},effect:{type:"motes"}}},axe:{battle:{name:"Battle Axe",params:{head:"battle"},vary:{reach:[13,16],tall:[19,24],cap:["spike","block"],collars:[0,3],pommel:["ball","spike"],fabric:["tassel"]},effect:{type:"flame"}},felling:{name:"Felling Axe",mood:"plain",params:{head:"felling",handle:40,wrap:9,shaft:"curved",grip:"wood",pommel:"none",blade:"steel",metal:"steel",wood:"ash",leather:"brown",gem:"none"},vary:{handle:[32,46],shaft:["straight"],grip:["cord","leather"],pommel:["knob"],fabric:["strip"]},effect:{type:"glint"}},hook:{name:"Bearded Axe",mood:"noble",params:{head:"hook",handle:36,wrap:11,shaft:"straight",grip:"leather",pommel:"ball",blade:"damask",metal:"bronze",wood:"walnut",leather:"blue",cloth:"blue",fabric:"knot",gem:"sapphire",runes:"glow",count:1},vary:{handle:[30,44],shaft:["turned","curved"],grip:["cord","fur"],pommel:["ring","block"],fabric:["tassel","strip"]},effect:{type:"shimmer"}},fire:{name:"Fire Axe",mood:"plain",params:{head:"fire",handle:38,wrap:13,shaft:"straight",grip:"cord",pommel:"knob",blade:"steel",metal:"steel",paint:"red",wood:"birch",leather:"black",gem:"none"},vary:{handle:[32,44],shaft:["curved"],grip:["cloth","wood"],pommel:["none"],fabric:["strip"]},colors:{paint:["red","yellow","orange","blue","green"]},effect:{type:"embers"}},stone:{name:"Stone Axe",mood:"rough",params:{head:"stone",handle:32,wrap:9,shaft:"branch",grip:"cord",pommel:"none",stone:"granite",wood:"driftwood",leather:"tan",cloth:"red",fabric:"strip",gem:"none"},vary:{handle:[28,38],shaft:["bone","curved"],grip:["fur","wood"],fabric:["knot","none"]},colors:{stone:["granite","slate","moss","redstone","flint"]},effect:{type:"dust"}},moon:{name:"Moon Axe",mood:"magic",params:{head:"moon",handle:40,wrap:11,shaft:"turned",grip:"leather",pommel:"spike",blade:"bright",metal:"gold",wood:"ebony",leather:"purple",cloth:"purple",fabric:"ribbon",gem:"moonstone"},vary:{handle:[34,48],shaft:["rod","joined"],grip:["cloth"],pommel:["ball","ring"],fabric:["tassel"]},effect:{type:"sparkle"}},jaw:{name:"Jawbone Axe",mood:"rough",params:{head:"jaw",handle:32,wrap:9,shaft:"bone",grip:"fur",pommel:"knob",leather:"black",cloth:"red",fabric:"none",gem:"none"},vary:{handle:[28,38],shaft:["branch"],grip:["cloth","leather"],fabric:["strip","knot"]},effect:{type:"smoke"}},crystal:{name:"Crystal Axe",mood:"magic",params:{head:"crystal",handle:34,wrap:9,shaft:"branch",grip:"cloth",pommel:"none",stone:"obsidian",wood:"ebony",metal:"silver",cloth:"white",gem:"amethyst"},vary:{handle:[30,40],shaft:["rod","straight"],grip:["leather","fur"],pommel:["spike"],fabric:["strip"]},colors:{stone:["obsidian","slate","granite"]},effect:{type:"sparkle"}},cleaver:{name:"Cleaver Axe",mood:"plain",params:{head:"cleaver",handle:30,wrap:10,shaft:"straight",grip:"cloth",pommel:"ring",blade:"steel",metal:"dark",wood:"walnut",cloth:"linen",gem:"none"},vary:{handle:[24,36],shaft:["joined","turned"],grip:["cord","leather"],pommel:["ball"],fabric:["strip","knot"]},effect:{type:"glint"}},maul:{name:"Great Maul",mood:"plain",params:{head:"maul",reach:13,tall:23,handle:46,wrap:14,shaft:"straight",grip:"leather",pommel:"block",blade:"damask",metal:"dark",leather:"brown",wood:"walnut",gem:"none"},vary:{reach:[12,15],tall:[21,26],handle:[40,54],shaft:["joined","turned"],grip:["cord","cloth"],pommel:["ring","spike"],fabric:["ribbon","strip"]},effect:{type:"embers"}},spiked:{name:"War Hammer",mood:"noble",params:{head:"spiked",reach:11,handle:44,wrap:12,shaft:"rod",grip:"leather",pommel:"spike",blade:"steel",metal:"brass",leather:"blue",cloth:"blue",fabric:"ribbon",gem:"none"},vary:{reach:[10,13],handle:[36,52],shaft:["straight","joined"],grip:["cord"],pommel:["ball","ring"],fabric:["tassel"]},effect:{type:"glint"}},runestone:{name:"Rune Hammer",mood:"magic",params:{head:"runestone",reach:14,tall:23,handle:38,wrap:12,shaft:"straight",grip:"fur",pommel:"ball",stone:"slate",metal:"gold",leather:"brown",wood:"ebony",gem:"turquoise",runes:"glow",count:1},vary:{reach:[11,16],tall:[21,26],handle:[32,46],shaft:["branch","joined"],grip:["leather"],pommel:["block","ring"],fabric:["strip","knot"],runes:["glow"]},effect:{type:"motes"}},mallet:{name:"Giant Mallet",mood:"plain",params:{head:"mallet",reach:14,tall:25,handle:40,wrap:11,shaft:"straight",grip:"cloth",pommel:"knob",wood:"cherry",metal:"steel",cloth:"orange",gem:"none"},vary:{reach:[11,16],tall:[22,26],handle:[34,48],shaft:["turned","curved"],grip:["cord","leather"],fabric:["strip","knot"]},effect:{type:"dust"}},barrel:{name:"Barrel Hammer",mood:"plain",params:{head:"barrel",reach:14,tall:22,handle:38,wrap:11,shaft:"curved",grip:"cord",pommel:"ring",wood:"oak",metal:"dark",leather:"tan",cloth:"red",fabric:"knot",gem:"none"},vary:{reach:[12,16],tall:[20,25],handle:[34,46],shaft:["straight","branch"],grip:["cloth","leather"],fabric:["strip","knot"]},effect:{type:"embers"}}},pickaxe:{dwarven:{name:"Dwarven Pickaxe",params:{head:"dwarven"},vary:{arm:[7,9],point:[9,13],back:["chisel","hammer","point"],bend:[22.5,0],cap:["spike","block"],collars:[0,2],pommel:["ball","spike"],fabric:["tassel"]},effect:{type:"motes"}},classic:{name:"Miner's Pickaxe",mood:"plain",params:{head:"classic",handle:36,wrap:9,shaft:"straight",grip:"wood",pommel:"none",blade:"steel",metal:"steel",wood:"ash",leather:"brown",gem:"none"},vary:{point:[10,13],handle:[32,42],shaft:["curved"],grip:["cloth","cord"],pommel:["knob"],fabric:["strip"]},effect:{type:"glint"}},mattock:{name:"Mattock",mood:"plain",params:{head:"mattock",handle:36,wrap:11,shaft:"curved",grip:"leather",pommel:"block",blade:"damask",metal:"bronze",wood:"oak",leather:"green",gem:"none"},vary:{handle:[32,42],shaft:["joined","straight"],grip:["cord","cloth"],pommel:["knob","ring"],fabric:["strip","knot"]},effect:{type:"dust"}},ice:{name:"Ice Axe",mood:"noble",params:{head:"ice",handle:34,wrap:12,shaft:"joined",grip:"cord",pommel:"spike",blade:"frost",metal:"dark",wood:"birch",leather:"blue",cloth:"orange",fabric:"knot",gem:"none"},vary:{handle:[28,40],shaft:["rod","curved"],grip:["cloth","leather"],pommel:["ring"],fabric:["ribbon","strip"]},effect:{type:"frost",color:"#a8e4ff"}},flint:{name:"Flint Pick",mood:"rough",params:{head:"flint",handle:32,wrap:8,shaft:"branch",grip:"cord",pommel:"none",stone:"flint",wood:"oak",leather:"tan",cloth:"red",fabric:"strip",gem:"none"},vary:{handle:[28,38],shaft:["bone","curved"],grip:["fur","wood"],fabric:["knot","none"]},colors:{stone:["flint","obsidian","redstone","slate"]},effect:{type:"embers"}},hammer:{name:"Rock Hammer",mood:"plain",params:{head:"hammer",handle:24,wrap:13,shaft:"straight",grip:"cloth",pommel:"knob",blade:"steel",metal:"brass",wood:"cherry",cloth:"blue",gem:"none"},vary:{handle:[21,30],shaft:["joined"],grip:["cord","leather"],pommel:["ball"],fabric:["knot"]},effect:{type:"glint"}},crystal:{name:"Crystal Pick",mood:"magic",params:{head:"crystal",point:10,handle:32,wrap:9,shaft:"branch",grip:"cloth",pommel:"none",stone:"slate",wood:"driftwood",cloth:"purple",metal:"silver",gem:"turquoise"},vary:{point:[8,12],handle:[28,38],shaft:["rod","straight"],grip:["leather","fur"],pommel:["spike"],fabric:["strip"]},colors:{stone:["obsidian","slate","granite","moss"]},effect:{type:"sparkle"}},horn:{name:"Horned Skull Pick",mood:"rough",params:{head:"horn",handle:32,wrap:10,shaft:"bone",grip:"fur",pommel:"knob",leather:"brown",cloth:"red",fabric:"strip",gem:"ruby"},vary:{gem:["ruby"],handle:[28,38],shaft:["branch"],grip:["leather","cloth"],fabric:["knot","none"]},effect:{type:"smoke"}},drill:{name:"Drill",mood:"rough",params:{head:"drill",point:11,handle:28,wrap:11,shaft:"joined",grip:"leather",pommel:"gear",blade:"steel",metal:"brass",wood:"walnut",leather:"brown",gem:"ruby"},vary:{point:[8,13],handle:[22,34],shaft:["rod","straight"],grip:["cord","cloth"],pommel:["ring"],fabric:["strip","none"]},effect:{type:"arcs"}},anchor:{name:"Anchor Pick",mood:"plain",params:{head:"anchor",handle:36,wrap:10,shaft:"straight",grip:"cord",pommel:"ring",blade:"black",metal:"bronze",wood:"driftwood",leather:"tan",cloth:"blue",fabric:"strip",gem:"none"},vary:{handle:[30,44],shaft:["turned","rod"],grip:["leather","cloth"],pommel:["knob"],fabric:["knot"]},effect:{type:"bubbles",color:"#a8e4ff"}},talon:{name:"Talon Pick",mood:"rough",params:{head:"talon",handle:32,wrap:9,shaft:"branch",grip:"fur",pommel:"paw",leather:"black",cloth:"red",metal:"dark",fabric:"feathers",gem:"none"},vary:{handle:[27,38],shaft:["bone","curved"],grip:["cord","leather"],pommel:["tooth","knob"],fabric:["strip"]},effect:{type:"drips"}},star:{name:"Star Pick",mood:"royal",params:{head:"star",point:11,handle:34,wrap:11,shaft:"turned",grip:"cloth",pommel:"star",blade:"bright",metal:"gold",wood:"ebony",cloth:"blue",fabric:"ribbon",gem:"sapphire"},vary:{point:[8,13],handle:[28,42],shaft:["rod","straight"],grip:["leather","cord"],pommel:["ball"],fabric:["tassel"]},effect:{type:"comets"}},raven:{name:"Raven Pick",mood:"magic",params:{head:"raven",handle:34,wrap:10,shaft:"curved",grip:"leather",pommel:"moon",blade:"blued",metal:"gold",wood:"ebony",leather:"black",cloth:"purple",fabric:"feathers",gem:"amethyst"},vary:{handle:[28,42],shaft:["branch","straight"],grip:["cord","cloth"],pommel:["ball"],fabric:["ribbon"]},effect:{type:"orbit"}}},shovel:{digging:{name:"Digging Shovel",mood:"plain",params:{head:"digging"},vary:{head:["digging","pointed","heart"],width:[6,9],length:[14,18],wear:[4,12],end:["T","D","knob"],grip:["cloth","cord"]},effect:{type:"glint"}},spade:{name:"Garden Spade",mood:"plain",params:{head:"spade",width:6,length:18,fold:0,step:!0,wear:3,handle:21,end:"T",band:!1,paint:"green",paint2:"yellow",wood:"oak",grip:"leather"},vary:{width:[5,7],length:[16,20],wear:[3,6],grip:["cloth","cord"]},effect:{type:"dust"}},snow:{name:"Snow Shovel",mood:"plain",params:{head:"snow",width:8,length:16,handle:36,wrap:9,shaft:"curved",grip:"cloth",pommel:"knob",paint:"blue",cloth:"white",blade:"steel",metal:"steel",wood:"birch"},vary:{width:[7,9],length:[14,18],handle:[30,44],shaft:["straight"],grip:["cord","wood"],pommel:["ring"],fabric:["strip"]},effect:{type:"frost",color:"#cfeaff"}},trench:{name:"Trench Shovel",mood:"plain",params:{head:"trench",width:7,length:16,handle:24,wrap:9,shaft:"joined",grip:"cloth",pommel:"block",paint:"green",cloth:"linen",blade:"steel",metal:"dark",wood:"oak"},vary:{width:[6,8],length:[14,18],handle:[20,30],shaft:["straight","rod"],grip:["cord","leather"],pommel:["ring","spike"],fabric:["strip","knot"]},effect:{type:"dust"}},shod:{name:"Castle Shovel",mood:"plain",params:{head:"shod",width:8,length:18,handle:34,wrap:9,shaft:"straight",grip:"cord",pommel:"knob",blade:"black",metal:"dark",wood:"oak",leather:"tan"},vary:{width:[6,9],length:[16,20],handle:[30,42],shaft:["turned","curved"],grip:["leather","wood"],fabric:["strip","knot"]},effect:{type:"embers"}},scapula:{name:"Bone Shovel",mood:"rough",params:{head:"scapula",width:7,length:16,handle:30,wrap:8,shaft:"branch",grip:"fur",pommel:"none",wood:"driftwood",leather:"brown",cloth:"red",fabric:"strip"},vary:{width:[6,9],length:[14,19],handle:[26,36],shaft:["bone"],grip:["cord","cloth"],fabric:["knot","none"]},effect:{type:"dust"}},leaf:{name:"Leaf Shovel",mood:"magic",params:{head:"leaf",width:7,length:17,handle:32,wrap:8,shaft:"branch",grip:"cloth",pommel:"none",blade:"jade",wood:"walnut",cloth:"green",metal:"gold",gem:"emerald"},vary:{width:[6,9],length:[15,21],handle:[28,40],shaft:["curved"],grip:["cord","wood"],fabric:["knot","ribbon"]},colors:{blade:["jade","jade","crimson","gold","violet"]},effect:{type:"petals"}},crystal:{name:"Crystal Shovel",mood:"magic",params:{head:"crystal",width:7,length:16,handle:30,wrap:9,shaft:"rod",grip:"leather",pommel:"spike",stone:"granite",metal:"silver",leather:"white",gem:"sapphire"},vary:{width:[6,9],length:[14,20],handle:[26,38],shaft:["branch","straight"],grip:["cloth"],pommel:["ring","ball"],fabric:["strip"]},colors:{stone:["obsidian","slate","granite"]},effect:{type:"sparkle"}},hand:{name:"Bone Hand",mood:"rough",params:{head:"hand",width:7,length:16,handle:32,wrap:9,shaft:"bone",grip:"cloth",pommel:"skull",metal:"gold",cloth:"purple",leather:"black",fabric:"strip",gem:"emerald"},vary:{width:[6,8],length:[14,19],handle:[27,40],shaft:["branch","rod"],grip:["cord","fur"],pommel:["knob"],fabric:["knot"]},effect:{type:"smoke"}},shell:{name:"Sea Shell Shovel",mood:"royal",params:{head:"shell",width:8,length:16,handle:34,wrap:9,shaft:"rod",grip:"cord",pommel:"ball",blade:"crimson",metal:"gold",leather:"teal",cloth:"teal",fabric:"beads",gem:"moonstone"},vary:{width:[7,9],length:[14,19],handle:[28,42],shaft:["turned","curved"],grip:["cloth","leather"],pommel:["ring"],fabric:["ribbon"]},colors:{blade:["crimson","jade","gold","violet","bright"]},effect:{type:"bubbles"}},spear:{name:"Leaf Spear",mood:"noble",params:{head:"spear",width:7,length:17,handle:56,low:16,wrap:12,shaft:"straight",grip:"leather",pommel:"spike",blade:"steel",metal:"gold",wood:"ash",leather:"red",cloth:"red",fabric:"tassel"},vary:{width:[5,9],length:[14,22],handle:[44,64],low:[10,20],shaft:["turned","joined"],grip:["cord","cloth"],pommel:["ball"],fabric:["ribbon","strip"]},effect:{type:"glint"}},trident:{name:"Trident",mood:"magic",params:{head:"trident",width:7,length:17,handle:52,low:14,wrap:12,shaft:"rod",grip:"cord",pommel:"spike",blade:"jade",metal:"gold",leather:"teal",cloth:"blue",gem:"turquoise"},vary:{width:[6,9],length:[14,20],handle:[44,60],low:[8,18],shaft:["joined","turned"],grip:["leather"],pommel:["ball","ring"],fabric:["ribbon","knot"]},effect:{type:"shimmer"}},partisan:{name:"Royal Partisan",mood:"royal",params:{head:"partisan",width:8,length:17,handle:52,low:14,wrap:11,shaft:"turned",grip:"cloth",pommel:"ball",blade:"bright",metal:"gold",wood:"ebony",cloth:"purple",fabric:"ribbon",gem:"amethyst"},vary:{width:[6,9],length:[15,21],handle:[44,60],low:[8,18],shaft:["straight","rod"],grip:["leather","cord"],pommel:["spike"],fabric:["tassel"]},effect:{type:"sparkle"}},glaive:{name:"Glaive",mood:"noble",params:{head:"glaive",width:7,length:18,handle:52,low:14,wrap:13,shaft:"straight",grip:"cord",pommel:"block",blade:"blued",metal:"silver",wood:"cherry",leather:"black",cloth:"red",fabric:"tassel",gem:"ruby"},vary:{width:[6,9],length:[15,22],handle:[42,60],low:[8,18],shaft:["joined","rod"],grip:["leather","cloth"],pommel:["ring","spike"],fabric:["strip"]},effect:{type:"embers"}}},hoe:{harvest:{name:"Harvest Hoe",params:{head:"round"},vary:{head:["round","square","pointed","fork"],width:[7,12],blade2:[9,14],reach:[8,11],back:["spike","knob","none"],collars:[0,2],pommel:["ball","block"],fabric:["ribbon"]},effect:{type:"petals",color:"#8fd04e"}},field:{name:"Field Hoe",mood:"plain",params:{head:"field",width:10,blade2:10,reach:10,handle:42,wrap:9,shaft:"straight",grip:"wood",pommel:"none",blade:"steel",metal:"steel",wood:"ash",gem:"none"},vary:{width:[8,12],blade2:[9,13],reach:[8,11],handle:[36,50],shaft:["curved"],grip:["cloth","cord"],pommel:["knob"],fabric:["strip"]},effect:{type:"dust"}},claw:{name:"Garden Claw",mood:"plain",params:{head:"claw",reach:10,blade2:12,handle:36,wrap:11,shaft:"straight",grip:"cord",pommel:"ring",blade:"black",metal:"copper",wood:"birch",leather:"green",gem:"none"},vary:{reach:[8,11],blade2:[9,14],handle:[30,44],shaft:["joined","turned"],grip:["leather","cloth"],pommel:["ball","knob"],fabric:["strip","knot"]},effect:{type:"motes"}},antler:{name:"Antler Hoe",mood:"rough",params:{head:"antler",reach:9,blade2:12,handle:32,wrap:9,shaft:"branch",grip:"fur",pommel:"none",wood:"oak",leather:"tan",cloth:"orange",fabric:"strip",gem:"none"},vary:{reach:[8,11],blade2:[10,14],handle:[28,38],shaft:["bone","curved"],grip:["cord","wood"],fabric:["knot","none"]},effect:{type:"motes"}},moon:{name:"Sun and Moon Hoe",mood:"royal",params:{head:"moon",width:9,reach:10,handle:40,wrap:10,shaft:"turned",grip:"leather",pommel:"ball",blade:"bright",metal:"gold",wood:"ebony",leather:"blue",cloth:"gold",fabric:"tassel",gem:"amber"},vary:{width:[8,11],reach:[9,11],handle:[34,46],shaft:["rod","joined"],grip:["cloth"],pommel:["spike","ring"],fabric:["ribbon"]},effect:{type:"sparkle"}},sprout:{name:"Sprout Hoe",mood:"magic",params:{head:"sprout",width:10,reach:9,blade2:13,handle:34,wrap:8,shaft:"branch",grip:"cloth",pommel:"none",blade:"jade",wood:"walnut",cloth:"green",gem:"rose"},vary:{width:[8,12],reach:[8,11],blade2:[11,14],handle:[30,40],shaft:["curved"],grip:["cord","wood"],fabric:["knot","ribbon"]},colors:{blade:["jade","jade","crimson","gold","violet"]},effect:{type:"petals"}},scythe:{name:"Farm Scythe",mood:"plain",params:{head:"scythe",reach:10,handle:60,low:10,wrap:10,shaft:"curved",grip:"cloth",pommel:"knob",blade:"steel",metal:"dark",wood:"oak",cloth:"linen",gem:"none"},vary:{reach:[9,11],handle:[50,68],low:[6,16],shaft:["straight"],grip:["cord","leather"],pommel:["none"],fabric:["strip"]},effect:{type:"glint"}},reaper:{name:"Reaper Scythe",mood:"magic",params:{head:"reaper",reach:11,handle:62,low:12,wrap:12,shaft:"branch",grip:"cloth",pommel:"spike",blade:"black",metal:"dark",wood:"ebony",cloth:"black",fabric:"strip",gem:"amethyst",runes:"glow"},vary:{reach:[9,11],handle:[52,70],low:[8,18],shaft:["curved","bone"],grip:["leather","cord"],pommel:["none"],fabric:["strip","ribbon"]},colors:{blade:["black","black","crimson","violet","blued"],cloth:["black","red","purple"]},effect:{type:"smoke"}},shardscythe:{name:"Crystal Scythe",mood:"magic",params:{head:"shardscythe",reach:10,handle:58,low:12,wrap:10,shaft:"rod",grip:"leather",pommel:"spike",stone:"obsidian",metal:"silver",leather:"purple",cloth:"white",fabric:"ribbon",gem:"turquoise"},vary:{reach:[9,11],handle:[48,66],low:[8,18],shaft:["branch","joined"],grip:["cloth"],pommel:["ball","ring"],fabric:["tassel"]},colors:{stone:["obsidian","slate","granite"]},effect:{type:"sparkle"}},ribscythe:{name:"Bone Scythe",mood:"rough",params:{head:"ribscythe",reach:10,handle:58,low:10,wrap:11,shaft:"bone",grip:"fur",pommel:"knob",leather:"black",cloth:"red",fabric:"strip",gem:"ruby"},vary:{gem:["ruby"],reach:[9,11],handle:[48,66],low:[6,16],grip:["cloth","leather"],fabric:["knot","none"]},effect:{type:"embers"}}}},PM=["sparkle","embers","motes","dust","smoke","frost","petals","glint","shimmer","flame","bubbles","arcs","drips","hearts","notes","butterflies","orbit","comets"],Js=(...n)=>[...n,...PM.filter(t=>!n.includes(t))],es={sword:Js("sparkle","flame","frost","shimmer","arcs"),mace:Js("embers","orbit","arcs","motes"),pickaxe:Js("motes","embers","sparkle","arcs"),axe:Js("flame","embers","drips","frost"),shovel:Js("glint","bubbles","dust","comets"),hoe:Js("petals","butterflies","motes","bubbles")},er=n=>Object.fromEntries(fi[n].map(t=>[t.id,t.def])),zm={ruby:{metal:["gold","silver","dark","bronze"],leather:["black","red","oxblood","white","brown"],wood:["ebony","cherry","walnut","ash"],blade:["black","blued","steel","bright","damask","crimson","gold"],cloth:["red","black","white","gold"]},rose:{metal:["rose","silver","gold","dark"],leather:["white","black","purple","oxblood","teal"],wood:["birch","ebony","driftwood","cherry"],blade:["bright","black","violet","steel","frost","damask"],cloth:["pink","white","purple","black"]},amber:{metal:["dark","copper","bronze","gold","steel"],leather:["brown","tan","oxblood","black","blue","teal"],wood:["walnut","ebony","oak","birch"],blade:["black","damask","blued","bronze","steel","jade"],cloth:["orange","red","blue","linen"]},emerald:{metal:["gold","bronze","brass","silver","copper"],leather:["green","brown","black","tan","teal"],wood:["cherry","oak","ebony","ash"],blade:["black","steel","bright","jade","damask","gold"],cloth:["green","linen","gold","red"]},turquoise:{metal:["gold","copper","silver","rose","bronze"],leather:["teal","purple","brown","white","black","tan"],wood:["driftwood","birch","walnut","cherry"],blade:["blued","frost","bright","steel","black","damask"],cloth:["blue","orange","white","purple"]},sapphire:{metal:["silver","gold","steel","brass","copper"],leather:["blue","black","white","brown","oxblood"],wood:["ebony","driftwood","birch","walnut"],blade:["blued","bright","frost","steel","damask","gold"],cloth:["blue","white","red","gold"]},amethyst:{metal:["gold","silver","dark","rose","copper"],leather:["purple","black","white","teal","oxblood"],wood:["ebony","driftwood","birch","walnut"],blade:["violet","black","blued","bright","damask","steel"],cloth:["purple","pink","gold","black"]},moonstone:{metal:["silver","steel","dark","gold","rose"],leather:["white","blue","black","purple","brown"],wood:["birch","driftwood","ebony","ash"],blade:["frost","bright","black","blued","steel","violet"],cloth:["white","blue","purple","red"]}},zc={plain:{metal:["steel","dark","bronze","copper"],leather:["brown","tan","black","oxblood","green","blue"],wood:["oak","ash","walnut","birch","cherry"],blade:["steel","black","damask","bronze","blued"],cloth:["linen","red","blue","green","orange"]},rough:{metal:["dark","copper","bronze"],leather:["brown","tan","oxblood","black"],wood:["driftwood","oak","walnut","ebony"],blade:["black","bronze","steel"],cloth:["red","linen","orange","blue","green"]}},IM={gold:["gold","bronze"],brass:["gold","bronze"],bronze:["bronze","gold"],copper:["bronze"],silver:["bright"],steel:["steel"],dark:["black"],rose:[]},LM={pink:["teal","white","lilac","yellow"],teal:["orange","pink","white","yellow"],red:["white","yellow","teal"],yellow:["blue","red","teal","lilac"],blue:["yellow","white","orange","red"],green:["yellow","white","orange"],orange:["blue","teal","white"],white:["red","blue","teal","orange","green"],lilac:["yellow","teal","white","orange"]};function id(n,t){let e=pi[n]||{classic:{params:{}}},i=t.pick(Object.keys(e)),r=e[i],s={...r.vary},a={...er(n),...r.params},o=Object.fromEntries(fi[n].map(w=>[w.id,w])),l=t.fork("shape"),c=t.fork("colors"),h=t.fork("effect");for(let w of fi[n]){let b=s[w.id];w.kind==="number"&&w.id!=="shuffle"?b?a[w.id]=l.int(b[0],b[1]):w.id!=="gemSize"&&w.id!=="count"&&l.chance(.6)&&(a[w.id]=Math.max(w.min,Math.min(w.max,a[w.id]+l.int(-1,1)*w.step))):w.kind==="pick"&&b?a[w.id]=l.chance(.45)?a[w.id]:l.pick(b):w.kind==="flag"&&b&&(a[w.id]=l.chance(b))}let u=(w,b,y=[])=>{o[w]&&l.chance(b)&&(a[w]=l.pick(o[w].list.filter(R=>!y.includes(R))))},d=r.mood==="rough";u("pommel",.5,["none"]),s.grip?.fixed||u("grip",.5),u("fabric",.45,["none"]),u("neck",.4,["none"]),u("finish",.35,["plain"]),u("gemMount",.4,["none"]),n==="sword"&&(u("hilt",.35),u("wing",.4)),a.neck!=="none"&&o.collars&&(a.collars=0),o.shuffle&&(a.shuffle=l.int(1,999)),o.count&&(a.count=l.int(1,o.count.max)),o.gemSize&&(a.gemSize=l.pick([-1,0,0,0,1]),a.cut=l.weighted(o.cut.list.map((w,b)=>[w,o.cut.like[b]]))),o.runes&&a.runes!=="none"&&!s.runes&&(a.runes=l.weighted([["glow",6],["inlay",2],["none",2]])),o.runeSet&&(a.runeSet=l.pick(["letters","marks","sky"]));let f=a.gem==="none"&&!l.chance(.2),p=Object.keys(zm),x=c.pick(p),m=r.mood||"noble",g=f&&zc[m]||zc[m]&&c.chance(.5)?zc[m]:zm[x],_=r.colors||{},v=(w,b,y=[])=>{if(o[w]?.kind!=="color")return;let R=(_[w]||g[b]||o[w].list).filter(P=>o[w].list.includes(P)),A=R.filter(P=>!y.includes(P));(A.length||R.length)&&(a[w]=c.pick(A.length?A:R))};o.gem&&(a.gem=f?"none":x),v("metal","metal"),v("blade","blade",IM[a.metal]),v("leather","leather"),v("wood","wood"),v("cloth","cloth"),v("stone","stone"),v("paint","paint"),o.paint2&&(a.paint2=c.pick(LM[a.paint]||o.paint2.list)),o.runeColor&&(a.runeColor=c.chance(.75)?"gem":c.pick(p));let M=r.effect?[r.effect.type,r.effect.type,r.effect.type,...es[n]]:es[n],S=h.pick(M);return{style:i,params:a,effect:{...r.effect?.type===S?r.effect:{},type:S,strength:+((r.effect?.type===S&&r.effect.strength||1)*h.range(.8,1.2)).toFixed(2)}}}var QT=new Uint32Array(256).map((n,t)=>{for(let e=0;e<8;e++)t=t&1?3988292384^t>>>1:t>>>1;return t>>>0});var Gm={namespace:"tools_and_weapons",title:"Tools and Weapons",items:[{id:"rune_sword",name:"Rune Sword",base:"diamond_sword",type:"sword",seed:"A1",effect:{type:"sparkle"}},{id:"dwarven_pickaxe",name:"Dwarven Pickaxe",base:"diamond_pickaxe",type:"pickaxe",seed:"A1",effect:{type:"motes"}},{id:"battle_axe",name:"Battle Axe",base:"diamond_axe",type:"axe",seed:"A1",effect:{type:"flame"}},{id:"digging_shovel",name:"Digging Shovel",base:"diamond_shovel",type:"shovel",seed:"A1",effect:{type:"glint"}},{id:"harvest_hoe",name:"Harvest Hoe",base:"diamond_hoe",type:"hoe",seed:"A1",effect:{type:"petals",color:"#8fd04e"}}]};var Hm={stamp:"008b786e21f3526fc792c8b5b5d2e95e6d93ffbc",uses:{sword:{rune:["form","length","width","barbs","build","hilt","guard","rise","wing","grip","grip2","pommel","blade","metal","leather","worn","fabric","neck","finish","gem","cut","gemMount","gemSize","runes","runeSet","count","letters","shuffle","runeColor"],knight:["form","length","width","build","hilt","guard","rise","grip","grip2","pommel","blade","metal","leather","worn","fabric","neck","finish","gem","cut","gemMount","gemSize","runes","runeSet","count","letters","shuffle","runeColor"],claymore:["form","length","width","build","hilt","guard","rise","grip","grip2","pommel","blade","metal","leather","worn","fabric","neck","finish","gem","cut","gemMount","gemSize","runes","runeSet","count","letters","shuffle","runeColor"],viking:["form","length","width","build","hilt","guard","grip","grip2","pommel","blade","metal","leather","worn","fabric","neck","finish","gem","cut","gemMount","gemSize","runes","runeSet","count","letters","shuffle","runeColor"],katana:["form","length","width","bend","build","hilt","grip","grip2","pommel","blade","metal","leather","fabric","neck","finish","gem","cut","gemMount","gemSize"],scimitar:["form","length","width","bend","build","hilt","guard","grip","grip2","pommel","blade","metal","leather","worn","fabric","neck","finish","gem","cut","gemMount","gemSize","runes","runeSet","count","letters","shuffle","runeColor"],rapier:["form","length","width","build","hilt","guard","grip","grip2","pommel","blade","metal","leather","fabric","neck","finish","gem"],flamberge:["form","length","width","build","hilt","guard","rise","grip","grip2","pommel","blade","metal","leather","worn","fabric","neck","finish","gem","cut","gemMount","gemSize","runes","runeSet","count","letters","shuffle","runeColor"],falchion:["form","length","width","build","hilt","guard","rise","grip","grip2","pommel","blade","metal","leather","worn","fabric","neck","finish","gem"],twin:["form","length","width","build","hilt","guard","rise","wing","grip","grip2","pommel","blade","metal","leather","worn","fabric","neck","finish","gem","cut","gemMount","gemSize","runes","runeSet","count","letters","shuffle","runeColor"],broken:["form","length","width","build","hilt","guard","rise","grip","grip2","pommel","blade","metal","worn","fabric","cloth","sway","neck","finish","gem","cut","gemMount","gemSize","runes","runeSet","count","letters","shuffle","runeColor"],crystal:["form","length","width","build","hilt","guard","grip","grip2","pommel","metal","leather","fabric","neck","finish","gem","cut","gemMount","gemSize"],sawbone:["form","length","width","build","hilt","guard","grip","grip2","pommel","metal","leather","wood","worn","fabric","cloth","sway","neck","finish","gem"],headsman:["form","length","width","build","hilt","guard","rise","grip","grip2","pommel","blade","metal","leather","worn","fabric","neck","finish","gem","runes","runeSet","count","letters","shuffle"],toothed:["form","length","width","build","hilt","guard","grip","grip2","pommel","metal","leather","wood","stone","worn","fabric","cloth","sway","neck","finish","gem","runes","runeSet","count","letters","shuffle","runeColor"],khopesh:["form","length","width","build","hilt","guard","grip","grip2","pommel","blade","metal","worn","fabric","cloth","neck","finish","gem","cut","gemMount","gemSize"],gladius:["form","length","width","build","hilt","guard","grip","grip2","pommel","blade","metal","leather","wood","fabric","neck","finish","gem","cut","gemMount","gemSize","runes","runeSet","count","letters","shuffle","runeColor"]},pickaxe:{dwarven:["head","bend","arm","point","back","handle","wrap","collars","cap","pommel","blade","metal","gem","cut","gemMount","gemSize","wood","shaft","grip","leather","worn","low","fabric","neck","finish","runes","runeSet","count","letters","shuffle","runeColor"],classic:["head","point","handle","wrap","pommel","blade","gem","wood","shaft","grip","low","fabric","neck","finish"],mattock:["head","handle","wrap","pommel","blade","metal","gem","wood","shaft","grip","leather","worn","low","fabric","neck","finish"],ice:["head","handle","wrap","pommel","blade","metal","gem","wood","shaft","grip","leather","worn","low","fabric","cloth","sway","neck","finish"],flint:["head","handle","wrap","pommel","gem","stone","wood","shaft","grip","leather","worn","low","fabric","cloth","sway","neck","finish"],hammer:["head","handle","wrap","pommel","blade","metal","gem","wood","shaft","grip","worn","low","fabric","cloth","neck","finish"],crystal:["head","point","handle","wrap","pommel","gem","stone","wood","shaft","grip","worn","low","fabric","cloth","neck","finish"],horn:["head","handle","wrap","pommel","gem","shaft","grip","leather","worn","low","fabric","cloth","sway","neck","finish"],drill:["head","point","handle","wrap","pommel","blade","metal","gem","cut","gemMount","gemSize","wood","shaft","grip","leather","worn","low","fabric","neck","finish"],anchor:["head","handle","wrap","pommel","blade","metal","gem","wood","shaft","grip","leather","worn","low","fabric","cloth","sway","neck","finish"],talon:["head","handle","wrap","pommel","metal","gem","wood","shaft","grip","leather","worn","low","fabric","cloth","sway","neck","finish"],star:["head","point","handle","wrap","pommel","blade","metal","gem","cut","gemMount","gemSize","wood","shaft","grip","worn","low","fabric","cloth","sway","neck","finish"],raven:["head","handle","wrap","pommel","blade","metal","gem","wood","shaft","grip","leather","worn","low","fabric","cloth","sway","neck","finish"]},axe:{battle:["head","back","reach","tall","handle","wrap","collars","cap","pommel","blade","metal","gem","cut","gemMount","gemSize","wood","shaft","grip","leather","worn","low","fabric","neck","finish","runes","runeSet","count","letters","shuffle","runeColor"],felling:["head","handle","wrap","pommel","blade","gem","wood","shaft","grip","low","fabric","neck","finish"],hook:["head","handle","wrap","pommel","blade","metal","gem","cut","gemMount","gemSize","wood","shaft","grip","leather","worn","low","fabric","cloth","sway","neck","finish","runes","runeSet","count","letters","shuffle","runeColor"],fire:["head","handle","wrap","pommel","blade","metal","paint","gem","wood","shaft","grip","leather","worn","low","fabric","neck","finish"],stone:["head","handle","wrap","pommel","gem","stone","wood","shaft","grip","leather","worn","low","fabric","cloth","sway","neck","finish"],moon:["head","handle","wrap","pommel","blade","metal","gem","wood","shaft","grip","leather","worn","low","fabric","cloth","sway","neck","finish"],jaw:["head","handle","wrap","pommel","gem","shaft","grip","leather","worn","low","fabric","neck","finish"],crystal:["head","handle","wrap","pommel","metal","gem","stone","wood","shaft","grip","worn","low","fabric","cloth","neck","finish"],cleaver:["head","handle","wrap","pommel","blade","metal","gem","wood","shaft","grip","worn","low","fabric","cloth","neck","finish","runes","runeSet","count","letters","shuffle","runeColor"],maul:["head","reach","tall","handle","wrap","pommel","blade","metal","gem","wood","shaft","grip","leather","worn","low","fabric","neck","finish","runes","runeSet","count","letters","shuffle","runeColor"],spiked:["head","reach","tall","handle","wrap","pommel","blade","metal","gem","shaft","grip","leather","worn","low","fabric","cloth","sway","neck","finish"],runestone:["head","reach","tall","handle","wrap","pommel","metal","gem","stone","wood","shaft","grip","leather","worn","low","fabric","neck","finish","runes","runeSet","count","letters","shuffle","runeColor"],mallet:["head","reach","tall","handle","wrap","pommel","metal","gem","wood","shaft","grip","worn","low","fabric","cloth","neck","finish"],barrel:["head","reach","tall","handle","wrap","pommel","metal","gem","wood","shaft","grip","leather","worn","low","fabric","cloth","sway","neck","finish"]},shovel:{digging:["head","width","length","fold","step","wear","handle","end","band","paint","paint2","wood","gem","grip","fabric","finish"],spade:["head","width","length","fold","step","wear","handle","end","band","paint","paint2","metal","wood","gem","grip","leather","worn","fabric","finish"],snow:["head","width","length","handle","wrap","pommel","blade","paint","wood","gem","shaft","grip","worn","low","fabric","cloth","neck","finish"],trench:["head","width","length","handle","wrap","pommel","blade","paint","metal","wood","gem","shaft","grip","worn","low","fabric","cloth","neck","finish"],shod:["head","width","length","handle","wrap","pommel","blade","wood","gem","shaft","grip","leather","worn","low","fabric","neck","finish"],scapula:["head","width","length","handle","wrap","pommel","wood","gem","shaft","grip","leather","worn","low","fabric","cloth","sway","neck","finish"],leaf:["head","width","length","handle","wrap","pommel","blade","wood","gem","shaft","grip","worn","low","fabric","cloth","neck","finish"],crystal:["head","width","length","handle","wrap","pommel","metal","stone","gem","shaft","grip","leather","worn","low","fabric","neck","finish"],hand:["head","width","length","handle","wrap","pommel","metal","gem","cut","gemMount","gemSize","shaft","grip","worn","low","fabric","cloth","sway","neck","finish"],shell:["head","width","length","handle","wrap","pommel","blade","metal","gem","cut","gemMount","gemSize","shaft","grip","leather","worn","low","fabric","cloth","sway","neck","finish"],spear:["head","width","length","handle","wrap","pommel","blade","metal","wood","gem","shaft","grip","leather","worn","low","fabric","cloth","sway","neck","finish"],trident:["head","width","length","handle","wrap","pommel","blade","metal","gem","cut","gemMount","gemSize","shaft","grip","leather","worn","low","fabric","neck","finish"],partisan:["head","width","length","handle","wrap","pommel","blade","metal","wood","gem","cut","gemMount","gemSize","shaft","grip","worn","low","fabric","cloth","sway","neck","finish"],glaive:["head","width","length","handle","wrap","pommel","blade","metal","wood","gem","cut","gemMount","gemSize","shaft","grip","leather","worn","low","fabric","cloth","sway","neck","finish"]},mace:{flanged:["head","size","handle","wrap","pommel","blade","metal","gem","shaft","grip","leather","worn","low","fabric","neck","finish"],star:["head","size","handle","wrap","pommel","blade","metal","wood","gem","shaft","grip","leather","worn","low","fabric","neck","finish"],flail:["head","size","links","handle","wrap","pommel","blade","metal","wood","gem","shaft","grip","leather","worn","low","fabric","sway","neck","finish"],studded:["head","size","handle","wrap","pommel","blade","metal","wood","gem","shaft","grip","worn","low","fabric","cloth","neck","finish"],bat:["head","size","handle","wrap","pommel","metal","wood","gem","shaft","grip","worn","low","fabric","cloth","neck","finish"],burl:["head","size","handle","wrap","pommel","stone","wood","gem","shaft","grip","leather","worn","low","fabric","neck","finish"],bone:["head","size","handle","wrap","pommel","gem","shaft","grip","leather","worn","low","fabric","cloth","neck","finish"],sceptre:["head","size","handle","wrap","pommel","metal","gem","shaft","grip","leather","worn","low","fabric","cloth","sway","neck","finish"]},hoe:{harvest:["head","width","blade2","angle","reach","back","handle","wrap","collars","cap","pommel","blade","metal","gem","cut","gemMount","gemSize","wood","shaft","grip","leather","worn","low","fabric","neck","finish","runes","runeSet","letters","shuffle","runeColor"],field:["head","width","blade2","reach","handle","wrap","pommel","blade","gem","wood","shaft","grip","low","fabric","neck","finish"],claw:["head","blade2","reach","handle","wrap","pommel","blade","metal","gem","wood","shaft","grip","leather","worn","low","fabric","neck","finish"],antler:["head","blade2","reach","handle","wrap","pommel","gem","wood","shaft","grip","leather","worn","low","fabric","cloth","sway","neck","finish"],moon:["head","width","reach","handle","wrap","pommel","blade","metal","gem","cut","gemMount","gemSize","wood","shaft","grip","leather","worn","low","fabric","cloth","sway","neck","finish"],sprout:["head","width","blade2","reach","handle","wrap","pommel","blade","gem","wood","shaft","grip","worn","low","fabric","cloth","neck","finish"],scythe:["head","reach","handle","wrap","pommel","blade","metal","gem","wood","shaft","grip","worn","low","fabric","cloth","neck","finish"],reaper:["head","reach","handle","wrap","pommel","blade","metal","gem","wood","shaft","grip","worn","low","fabric","cloth","sway","neck","finish","runes","runeSet","letters","shuffle","runeColor"],shardscythe:["head","reach","handle","wrap","pommel","metal","gem","stone","shaft","grip","leather","worn","low","fabric","cloth","sway","neck","finish"],ribscythe:["head","reach","handle","wrap","pommel","gem","cut","gemMount","gemSize","shaft","grip","leather","worn","low","fabric","cloth","sway","neck","finish"]}}};var nr=n=>pi[n]||{},mi=n=>{let t=Object.values(nr(n)),e=er(n);return t.length?fi[n].find(i=>i.kind==="pick"&&new Set(t.map(r=>r.params[i.id]??e[i.id])).size===t.length)?.id:null},Gc=(n,t)=>({...er(n),...nr(n)[t].params}),Ui=(n,t)=>{let e=mi(n),i=nr(n),r=Object.keys(i);return e&&r.find(s=>Gc(n,s)[e]===t.params[e])||(i[t.style]?t.style:void 0)};var Vm=(n,t)=>Hm.uses[n]?.[t],Wm=(n,t)=>{let e=Bs.indexOf(n);return kc[t]?kc[t][0][e][2]:Fs[e][2]},NM=n=>n[0].toUpperCase()+n.slice(1),UM=n=>"#"+n.map(t=>Math.round(t).toString(16).padStart(2,"0")).join(""),OM=n=>Mr[n]?n:Mr[n.replace(/\d+$/,"")]?n.replace(/\d+$/,""):null,FM=(n,t)=>{let e=OM(n.id)||Object.keys(Mr).find(i=>n.list.filter(r=>Mr[i][r]).length>2);return e&&Mr[e][t]?UM(at(e,t).C[5]):null},Pr=Object.entries(fi).map(([n,t])=>({id:n,name:NM(n),controls:t.map(e=>e.kind==="color"?{...e,colors:Object.fromEntries(e.list.map(i=>[i,FM(e,i)]))}:e),ready:[...Gm.items.filter(e=>e.type===n).map(e=>({style:Object.keys(pi[n]||{}).find(i=>pi[n][i].name===e.name),...e,params:{...pi[n]?.[e.style]?.params,...e.params}})),...Object.entries(pi[n]||{}).map(([e,i])=>({type:n,style:e,name:i.name,seed:"A1",params:i.params,effect:i.effect}))].filter((e,i,r)=>r.findIndex(s=>s.name===e.name)===i)})),ir=n=>Pr.find(t=>t.id===n);var BM=(n,t)=>({seed:t,made:n.seed,style:n.style,params:{...er(n.type),...n.params},effect:{type:"none",strength:1,time:2,color:null,...n.effect}});function eo(n,t,e={}){let i=e.params||{},r=ir(n).ready.find(l=>l.name.toLowerCase()===t.toLowerCase());if(r){let l=BM(r,r.name);return{...l,made:e.made||l.made,params:{...l.params,...i},effect:e.effect||l.effect}}let s=[mi(n),"gem","paint"].filter(l=>l&&i[l]!==void 0),a=l=>(!e.style||l.style===e.style)&&s.every(c=>l.params[c]===i[c]),o;for(let l=0;l<3e3;l++){let c=id(n,new Tr(`${n}|${t}${l?"|"+l:""}`));if(a(c)){o=c;break}(!o||e.style&&o.style!==e.style&&c.style===e.style)&&(o=c)}return{seed:t,made:e.made||t,style:o.style,params:{...o.params,...i},effect:e.effect||{strength:1,time:2,color:null,...o.effect}}}var sd=n=>["sword","pickaxe","axe","shovel","hoe"].includes(n)?n:"sword",qm=[["diamond","Diamond"],["netherite","Netherite"],["iron","Iron"],["golden","Golden"],["stone","Stone"],["wooden","Wooden"]],Ym={particles:!0,density:8,shade:1,glow:1,tint:null,breathe:1,pace:8},Xm=/^#[0-9a-f]{6}$/i,ns=(n,t,e,i)=>typeof n=="number"&&Number.isFinite(n)?Math.min(e,Math.max(t,n)):i,rd=(n,t)=>typeof n=="string"&&n?n.slice(0,40):t;function zM(n,t){return n.kind==="number"?ns(t,n.min,n.max,n.def):n.kind==="flag"?typeof t=="boolean"?t:n.def:n.kind==="letters"?typeof t=="string"?[...new Set(t)].filter(e=>n.list.includes(e)).slice(0,n.most).join(""):n.def:n.list.includes(t)?t:n.def}function Hc(n){if(!n||!fi[n.t])return null;let t=n.params||{},e=n.effect||{},i=n.look||{},r=er(n.t);return{t:n.t,name:rd(n.name,""),seed:rd(n.seed,"A1"),made:rd(n.made,"A1"),style:pi[n.t][n.style]?n.style:void 0,params:{...r,...Object.fromEntries(fi[n.t].map(s=>[s.id,zM(s,t[s.id])]))},effect:{type:Gs.includes(e.type)?e.type:"none",strength:ns(e.strength,.4,2,1),time:Math.round(ns(e.time,1,5,2)),color:Xm.test(e.color||"")?e.color:null},look:{particles:i.particles!==!1,density:i.density===16?16:8,shade:ns(i.shade,0,2,1),glow:ns(i.glow,0,2,1),tint:Xm.test(i.tint||"")?i.tint:null,breathe:ns(i.breathe,0,2,1),pace:Math.round(ns(i.pace,2,13,8))}}}var Md=document.currentScript.src.replace(/[^/]*$/,""),Ir=window.PackShack,GM=document.querySelector("#bench"),a0="grug.packshack.tools.v1",Ue=Ir.flow||null,Vt=(n,t={},...e)=>{let i=document.createElement(n);for(let[r,s]of Object.entries(t))r==="class"?i.className=s:r.startsWith("on")?i.addEventListener(r.slice(2),s):s===!0?i.setAttribute(r,""):s!==!1&&s!==void 0&&i.setAttribute(r,s);return i.append(...e),i},$n=n=>{let t=document.createElement("template");return t.innerHTML=window.GRUG.icon(n),t.content.firstChild},o0=n=>n[0].toUpperCase()+n.slice(1),gn=(n,t,e,...i)=>Vt("button",{type:"button",class:n,onclick:t,...e},...i),Zn=(n,t,e,i={})=>gn("tm-ic",e,{title:t,"aria-label":t,"data-f":t,...i},$n(n)),gi=n=>({"aria-pressed":String(!!n)}),wd={sword:"sword",pickaxe:"pickaxe",axe:"axe",shovel:"shovel",mace:"sledgehammer",hoe:"sprout"},l0=[["free","Tool","cube"],["body","Player","person_body"],["hand","First person","eye"],["slot","Slot","grid_fine"]],F={kind:"sword",tools:{},look:{...Ym},locks:{},tab:"Design",at:null,edit:!1,slot:null,night:!1,view:"free"},no=[],HM=n=>eo(n,ir(n).ready[0].name),Sd=n=>({seed:n.seed,made:n.made,style:n.style,params:n.params,effect:n.effect});try{let n=JSON.parse(localStorage.getItem(a0));if(n&&ir(n.kind)){F.kind=n.kind;for(let t of Pr){let e=Hc({t:t.id,look:n.look,...n.tools?.[t.id]});n.tools?.[t.id]&&e&&(F.tools[t.id]=Sd(e),F.look=e.look)}F.locks=n.locks&&typeof n.locks=="object"?n.locks:{},F.night=!!n.night,l0.some(t=>t[0]===n.view)&&!Ue&&(F.view=n.view),F.at=typeof n.at=="string"?n.at:null,F.edit=!!n.edit}}catch{}for(let n of Pr)F.tools[n.id]||=HM(n.id);var sr=()=>{try{localStorage.setItem(a0,JSON.stringify({kind:F.kind,tools:F.tools,look:F.look,locks:F.locks,night:F.night,view:F.view,at:F.at,edit:F.edit}))}catch{}},tn=()=>F.tools[F.kind],c0=(n,t)=>nr(n)[Ui(n,t)]?.name||ir(n).name,ta=(n=F.kind,t=tn(),e=F.look)=>({t:n,name:c0(n,t),...Sd(t),look:{...e}}),Zc=n=>{let t=Hc(n);return t&&JSON.stringify([t.t,t.made,Pr.find(e=>e.id===t.t).controls.map(e=>t.params[e.id]),t.effect,t.look])},th=()=>{let n=Object.keys(F.locks[F.kind]||{}),t=tn(),e=n.flatMap(i=>i==="design"?[mi(F.kind)]:i==="runes"?["runes","letters","shuffle"]:[i]).filter(i=>i&&i!=="effect"&&t.params[i]!==void 0);return{...n.includes("design")?{style:Ui(F.kind,t)}:{},params:Object.fromEntries(e.map(i=>[i,t.params[i]])),...n.includes("effect")?{effect:t.effect}:{},...n.includes("runes")?{made:t.made}:{}}},Ks=(n=F.kind)=>qm.map(([t,e])=>[`${t}_${sd(n)}`,`${e} ${sd(n)}`]),rs=()=>Ir.items(),VM=()=>Ks().map(n=>n[0]).find(n=>!rs()[n])||Ks()[0][0],fd=n=>Ks().some(t=>t[0]===n),h0=()=>F.slot&&fd(F.slot)?F.slot:F.at||VM(),oo=()=>{F.at&&(!rs()[F.at]||!fd(F.at))&&(F.at=null,F.edit=!1),F.slot&&!fd(F.slot)&&(F.slot=null)},ao=()=>{F.at=F.slot=null,F.edit=!1},yd=()=>{F.edit||ao()};function u0(n){let t=Hc(rs()[n]);return t?(rr(),F.kind=t.t,F.tools[t.t]=Sd(t),F.look=t.look,F.at=n,F.edit=!0,F.slot=null,Fi[t.t]=null,ho(),!0):!1}function Vc(){oo();let n=h0(),t=ta(),e=rs(),i=n!==F.at&&e[n],r={[n]:t};F.at&&F.at!==n&&(r[F.at]=i||null);let s=!F.at;Ir.put(r,s?i?"Swapped":"Added":"Saved",s&&!!i),F.at=n,F.slot=null,sr(),ss(),d0()}var ad=new Set;function d0(){let n=rs();for(let t of Object.keys(n)){let e=n[t],i=Zc(e);e.pic||!i||ad.has(i)||(ad.add(i),p0({pic:e,size:96}).then(r=>{let s=Vt("canvas",{width:96,height:96});s.getContext("2d").putImageData(new ImageData(new Uint8ClampedArray(r.px.buffer),96,96),0,0);let a=s.toDataURL("image/png");for(let[o,l]of Object.entries(rs()))Zc(l)===i&&Ir.picture(o,a)},()=>{}).finally(()=>ad.delete(i)))}}var io,Jc=new Map,Kc=[],Ye=null,js=null,kn=null,od=0,eh=!1,ld=(n,t)=>{Ye=n,n.n=++od,n.uses&&Jc.set(od,n.uses),io.postMessage({n:od,ask:!!n.uses,...t})};function nh(){if(!Ye)if(js){let n=js;js=null,ld(n,{item:n.item,draft:eh})}else if(Kc.length){let n=Kc.shift();ld(n,n.m)}else kn&&!kn.sent&&(kn.sent=!0,ld(kn,{item:kn.item}));v0(!!Ye&&Ye!==kn&&!Ye.m)}function $m(n,t){let e=Ye;Ye=null,n?e?.no?.(new Error(n)):e?.ok(t),nh()}function f0(){io=new Worker(Md+"worker.js"),io.onmessage=({data:n})=>{if("uses"in n){let t=Jc.get(n.n);return Jc.delete(n.n),t?.(n.uses)}if(!(!Ye||n.n!==Ye.n)){if(n.draft)return Ye.drafted=!0,Ye.ok(n);n.ms&&(eh=n.ms>380),$m(n.err,n)}},io.onerror=n=>$m(n.message||"worker")}f0();var WM=()=>{eh&&Ye&&!Ye.m&&(Ye===kn||Ye.drafted)&&(io.terminate(),Jc.clear(),Ye=null,f0())},p0=n=>new Promise((t,e)=>{Kc.push({m:n,ok:t,no:e}),nh()}),jc=()=>Array.from(crypto.getRandomValues(new Uint8Array(5)),n=>"ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[n%32]).join(""),m0=()=>JSON.stringify([F.kind,F.look,F.locks[F.kind],th(),Ui(F.kind,tn())]);function bi(){sr(),WM(),kn=null;let n=F.kind,t=tn();js={item:ta(),uses:e=>{F.tools[n]===t&&_0(n,e)},ok:e=>{F.kind===n&&(Ed(e),!e.draft&&!js&&lo())},no:()=>Ir.say("That one didn't work")},nh(),ss()}var g0=()=>{let n=th(),t=Ui(F.kind,tn()),e;for(let i=0;i<9&&(e=eo(F.kind,jc(),n),!(F.locks[F.kind]?.design||Ui(F.kind,e)!==t));i++);return e};function lo(){let n=g0(),t=F.kind,e=kn={mark:m0(),t:n,item:ta(t,n),uses:i=>{e.ids=i,F.tools[t]===n&&_0(t,i)},ok:i=>{e.d=i,e.go&&(kn=null,Ed(i),lo())},no:()=>{e.go&&bi()}};nh()}function x0(){rr();let n=kn;yd(),n&&n.mark===m0()&&n.sent?(F.tools[F.kind]=n.t,Fi[F.kind]=n.ids||null,sr(),n.d?(Ed(n.d),lo()):(n.go=!0,v0(!0))):(F.tools[F.kind]=g0(),Fi[F.kind]=null,bi()),na(),xn(),ss()}var rr=()=>{no.push(JSON.stringify([F.kind,F.tools[F.kind],F.look,F.at,F.edit])),no.length>60&&no.shift()};function XM(){let n=no.pop();if(!n)return;let[t,e,i,r,s]=JSON.parse(n);Object.assign(F,{kind:t,look:i,at:r,edit:s,slot:null}),F.tools[t]=e,Fi[t]=null,oo(),ho()}var Fi={},b0=n=>(Fi[F.kind]||Vm(F.kind,Ui(F.kind,tn())))?.includes(n)??!0,Qc=!1,pd=!1;function _0(n,t){let e=n===F.kind&&t&&ir(n).controls.every(i=>t.includes(i.id)===b0(i.id));t&&(Fi[n]=t),n===F.kind&&!e&&(Qc?pd=!0:xn())}var Qs=Vt("div",{class:"tm-stage"},Vt("canvas",{class:"tm-gl",role:"img"}),Vt("div",{class:"tm-tl"}),Vt("div",{class:"tm-tr"}),Vt("div",{class:"tm-low"}),Vt("div",{class:"tm-busy"})),we=n=>ea.querySelector(n),ea=Vt("div",{class:"tm"+(Ue?" is-flow":"")},Qs,Vt("div",{class:"tm-side g-card"},Vt("div",{class:"tm-kinds",role:"group","aria-label":"Tool"}),Vt("div",{class:"tm-head"}),Vt("div",{class:"tm-tabs",role:"tablist"}),Vt("div",{class:"tm-body",onscroll:()=>jM()}),Vt("div",{class:"tm-dots"}),Vt("div",{class:"tm-foot"}))),v0=n=>Qs.classList.toggle("is-busy",n),Yn=ea.querySelector(".tm-gl"),ih=matchMedia("(prefers-reduced-motion: reduce)").matches,Pt=null,md=null,$c=!1,Zm=0,M0=!0,w0=!1,gd=0;try{Pt=new bc(new cc({canvas:Yn,antialias:!0,alpha:!!Ue,powerPreference:"high-performance"})),Pt.play=!ih,Pt.night=F.night,Pt.open=!!Ue}catch{Qs.classList.add("is-flat")}function Ed(n){if(Yn.setAttribute("aria-label",c0(F.kind,tn())),!Pt){n.draft||p0({pic:ta(),size:512}).then(t=>{Yn.width=Yn.height=512,Yn.getContext("2d").putImageData(new ImageData(new Uint8ClampedArray(t.px.buffer),512,512),0,0)},()=>{});return}md=Xp(n.files)[0],Pt.show(md),xi()}var co=Ue?Ue.view:Qs;Ue&&co.append(Yn);var Jm=()=>{if(!Pt)return;let n=co.getBoundingClientRect();Pt.resize(Math.max(1,n.width),Math.max(1,n.height),Math.min(3,devicePixelRatio||1))},S0=n=>{if(!ea.isConnected)return;let t=Math.min(100,n-Zm);Zm=n,M0&&(Pt.pass(t,ih),$c&&!Oi.size&&(F.view==="free"||F.view==="body")&&(Pt.az+=t*.03,Pt.dirty=!0),(Pt.dirty||Pt.busy(n))&&Pt.render(n),Pt.after?.()),requestAnimationFrame(S0)},y0=()=>{clearTimeout(gd),Pt.swing(performance.now())},Td=()=>nm(Md+"player.png").then(n=>{n&&(Pt.wear(n),w0=n.mine,xi())},()=>{});async function Ad(n,t){F.view=n,sr(),xi(),n==="body"&&await Td(),!(F.view!==n||Ue&&!Ue.here())&&(Pt.fast=Pt.mode!==n,Pt.mode=n,Pt.home(),Pt.fast=!1,clearTimeout(gd),!ih&&(n==="body"||n==="hand")&&(gd=setTimeout(()=>{F.view===n&&Pt.swing(performance.now())},t?1200:450)))}var Oi=new Map,cd=0,is=null,Km=0,jm=()=>{let[n,t]=[...Oi.values()];return{d:Math.hypot(n.x-t.x,n.y-t.y)||1,x:(n.x+t.x)/2,y:(n.y+t.y)/2}};if(Pt){Yn.addEventListener("pointerdown",t=>{try{Yn.setPointerCapture(t.pointerId)}catch{}Oi.set(t.pointerId,{x:t.clientX,y:t.clientY,pan:t.button>0||t.shiftKey}),Oi.size===1&&(cd=0),is=Oi.size===2?jm():null}),Yn.addEventListener("pointermove",t=>{let e=Oi.get(t.pointerId);if(!e)return;let i=t.clientX-e.x,r=t.clientY-e.y;if(e.x=t.clientX,e.y=t.clientY,cd+=Math.abs(i)+Math.abs(r),Oi.size===2){let s=jm();is&&(Pt.near(s.d/is.d),Pt.slide(s.x-is.x,s.y-is.y)),is=s}else Oi.size===1&&(e.pan?Pt.slide(i,r):Pt.drag(i,r))});let n=t=>{let e=Oi.delete(t.pointerId);if(is=null,!e||t.type!=="pointerup"||cd>6||Oi.size)return;let i=performance.now(),r=i-Km<320;r&&Pt.mode!=="hand"?Pt.home():(Pt.mode==="hand"||Pt.mode==="body")&&y0(),Km=r?0:i};for(let t of["pointerup","pointercancel"])Yn.addEventListener(t,n);Yn.addEventListener("wheel",t=>{Pt.mode==="hand"||Pt.mode==="slot"||(t.preventDefault(),Pt.near(Math.exp(-t.deltaY*(t.deltaMode?.05:.0014))))},{passive:!1}),Yn.addEventListener("contextmenu",t=>t.preventDefault())}function qM(n){F.look={...F.look,particles:n},n&&tn().effect.type==="none"?Rd(["effect"]):(xi(),xn(),bi())}function xi(){rh(Qs,()=>{if(we(".tm-tl").replaceChildren(Vt("div",{class:"tm-pill",role:"group","aria-label":"Pixels"},...[8,16].map(e=>gn("",()=>{F.look={...F.look,density:e},xi(),bi()},{...gi(F.look.density===e),"data-f":"x"+e},"x"+e))),gn("tm-fx",()=>qM(!F.look.particles),{...gi(F.look.particles),"data-f":"fx",title:"Particles","aria-label":"Particles"},$n("stars"),Vt("span",{},"Particles"))),!Pt)return;let n=F.view==="free"||F.view==="body",t=F.view==="body"||F.view==="hand";we(".tm-tr").replaceChildren(...n?[Zn("rotate","Spin",()=>{$c=!$c,xi()},gi($c))]:[],...F.view!=="slot"?[Zn("expand","Reset view",()=>Pt.home())]:[],...Ue?[]:[Zn("moon",t?"Night":"Dark background",()=>{Pt.night=F.night=!Pt.night,Pt.dirty=!0,sr(),xi()},{...gi(Pt.night),"data-f":"night"})],...Pt.moving?[Zn(Pt.play?"pause":"play",Pt.play?"Pause":"Play",()=>{Pt.play=!Pt.play,Pt.dirty=!0,xi()},{"data-f":"play"})]:[]),we(".tm-low").replaceChildren(...F.view==="body"&&!w0&&!Ue?[Vt("a",{class:"tm-fx tm-own",href:"/skins/","data-f":"own"},$n("shirt"),"Use my skin")]:[],...t?[gn("g-btn g-btn--primary tm-swing",y0,{"data-f":"swing"},$n(wd[F.kind]||"sword"),"Swing")]:[],Vt("div",{class:"tm-pill tm-views",role:"group","aria-label":"View"},...l0.map(([e,i,r])=>gn("",()=>Ad(e),{...gi(F.view===e),"data-f":"view"+e},$n(r),i)))),Qs.classList.toggle("is-held",t),we(".tm-low").classList.toggle("is-hand",F.view==="hand"),co.classList.toggle("is-hand",F.view==="hand"&&Ue?.here()),(!Ue||Ue.here())&&(Pt.pad=we(".tm-views").offsetHeight+16+(Pt.pet.on&&F.view==="body"&&innerWidth<860&&we(".tm-swing").offsetTop+we(".tm-swing").offsetHeight<=we(".tm-views").offsetTop+2?we(".tm-swing").offsetHeight*.8:0)),Pt.dirty=!0})}function rh(n,t){let e=n.contains(document.activeElement)?document.activeElement.dataset.f:null;t(),e&&n.querySelector(`[data-f="${CSS.escape(e)}"]`)?.focus({preventScroll:!0})}var E0=!1,ho=()=>{na(),xn(),xi(),bi()};function na(){E0=F.edit,rh(we(".tm-side"),()=>{we(".tm-kinds").replaceChildren(...Pr.map(t=>gn("tm-kind",()=>{F.kind!==t.id&&(rr(),F.kind=t.id,ao(),ho())},{...gi(F.kind===t.id),"data-f":t.id},$n(wd[t.id]||"cube"),t.name)));let n=Zn("arrow_uturn_up_left","Undo",XM,{class:"g-btn g-btn--icon"});n.disabled=!no.length,we(".tm-head").replaceChildren(n,gn("g-btn g-btn--primary tm-random",x0,{"data-f":"random"},$n("dice"),"Random"),...F.edit?[Zn("plus","Make a new one",()=>{ao(),sr(),ss()},{class:"g-btn g-btn--icon"})]:[])})}var xd=(n,t,e)=>{let i=tn();e||rr(),F.tools[F.kind]={...i,params:{...i.params,[n]:t}},n===mi(F.kind)&&(Fi[F.kind]=null),bi()},T0=(n,t)=>{let e=F.locks[F.kind]||={},i=Zn(e[n]?"lock":"unlock",`Lock ${t.toLowerCase()}`,()=>{e[n]?delete e[n]:e[n]=1,sr(),lo();let r=T0(n,t);i.replaceWith(r),r.focus()},gi(e[n]));return i};function Rd(n){rr();let t=tn(),e=JSON.stringify(n.map(a=>a==="effect"?t.effect:t.params[a])),i;for(let a=0;a<12;a++){let o=Object.fromEntries(Object.entries(t.params).filter(([l])=>!n.includes(l)));if(i=eo(F.kind,jc(),{params:o,...n.includes(mi(F.kind)||"design")&&!F.locks[F.kind]?.design?{}:{style:Ui(F.kind,t)},...n.includes("effect")?{}:{effect:t.effect}}),!(n.includes("gem")&&n.length===1&&i.params.gem==="none")&&JSON.stringify(n.map(l=>l==="effect"?i.effect:i.params[l]))!==e)break}let r=n.includes("runes"),s="shuffle"in t.params;r&&n.length===1&&(i.params.runes=t.params.runes==="none"?"glow":t.params.runes),r&&s&&(i.params.letters="",i.params.shuffle=1+Math.floor(Math.random()*999)),F.tools[F.kind]={seed:t.seed,made:r&&!s?jc():t.made,style:i.style,params:i.params,effect:i.effect},n.includes(mi(F.kind))&&(Fi[F.kind]=null),na(),xi(),xn(),bi()}function YM(n){rr(),yd(),Fi[F.kind]=null;let t=nr(F.kind)[n],e=Gc(F.kind,n),i=th(),r=mi(F.kind);F.tools[F.kind]={seed:t.name,made:"A1",style:n,params:{...e,...i.params,...r?{[r]:e[r]}:{}},effect:i.effect||{strength:1,time:2,color:null,...t.effect}},na(),xn(),bi()}var vn=(n,t,e,i)=>Vt("div",{class:"tm-row"},Vt("div",{class:"tm-name"},Vt("span",{},n),Vt("b",{class:"g-num"},t??""),...e.matches(".g-switch")?[e]:[],...i?[Zn("dice",`Shuffle ${n.toLowerCase()}`,()=>Rd([i])),T0(i,n)]:[]),...e.matches(".g-switch")?[]:[e]),Qm=n=>n.style.setProperty("--at",(n.value-n.min)/(n.max-n.min)),ro=(n,t,e,i,r,s=o=>Math.round(o*100)+"%",a=(e-t)/50)=>{let o=Vt("input",{type:"range",class:"g-range",min:t,max:e,step:a,value:i,"aria-label":n,"data-f":n}),l=!1;o.addEventListener("input",()=>{Qc=!0,Qm(o),o.closest(".tm-row").querySelector("b").textContent=s(+o.value),r(+(+o.value).toFixed(3),l),l=!0}),Qm(o);for(let c of["change","pointerup","pointercancel","blur"])o.addEventListener(c,()=>{l=!1,Qc=!1,pd&&(pd=!1,setTimeout(xn))});return[s(i),o]},$M=(n,t,e,i)=>Vt("div",{class:"tm-seg",role:"group","aria-label":n},...t.map(([r,s])=>gn("",()=>i(r),{...gi(e===r),"data-f":n+s},s))),A0=(n,t,e,i)=>{let r=s=>i((e+s+t.length)%t.length);return Vt("div",{class:"tm-steps"},Zn("arrow_left",`Previous ${n.toLowerCase()}`,()=>r(-1)),Ou(Vt,n,t.map(s=>({label:s})),e,i,{cols:t.length>7?2:1}),Zn("arrow_right",`Next ${n.toLowerCase()}`,()=>r(1)))},bd=(n,t,e,i,r,s)=>gn("tm-color",()=>s(t),{title:e,"aria-label":`${n}: ${e}`,"data-f":n+t,...gi(r===t),style:i?`background:${i}`:void 0},...i?[]:[$n(t==="none"?"cross":"gem")]),t0=[["#ff5a3c","Red"],["#ffb52e","Orange"],["#5dff7a","Green"],["#3cf0ff","Light blue"],["#5a7bff","Blue"],["#c05aff","Purple"],["#ff4fc4","Pink"],["#ffffff","White"]],e0=(n,t,e)=>{let i=t&&!t0.some(r=>r[0]===t);return Vt("div",{class:"tm-colors"},bd(n,null,"Same as the gem",null,t,e),...t0.map(([r,s])=>bd(n,r,s,r,t,e)),im(Vt,n,t,{class:"tm-color tm-any"+(i?" is-on":""),style:i?`background:${t}`:void 0,inside:i?[]:[$n("pipette")]},e,n+"any"))},_d=n=>typeof n=="number"?n+"\xB0":n==="none"?"None":o0(String(n));function ZM(n){let t=tn().params[n.id]||"";return vn(n.name,null,Vt("div",{class:"tm-runes"},...n.list.map(e=>{let i=Wm(e,tn().params.runeSet),r=document.createElement("template");r.innerHTML=`<svg viewBox="0 0 ${i[0].length} ${i.length}" aria-hidden="true"><path d="${i.flatMap((a,o)=>[...a].map((l,c)=>l==="#"?`M${c} ${o}h1v1h-1z`:"")).join("")}"/></svg>`;let s=t.includes(e);return gn("",()=>{xd(n.id,s?t.replace(e,""):(t+e).slice(-n.most)),xn()},{"aria-label":`Rune ${e.toUpperCase()}`,"data-f":"rune"+e,...gi(s)},r.content.firstChild)})))}function Wc(n){if(n.id==="shuffle"||!b0(n.id))return"";if(n.kind==="letters")return ZM(n);let t=tn().params[n.id],e=i=>{xd(n.id,i),xn()};if(n.kind==="number"){let[i,r]=ro(n.name,n.min,n.max,t,(s,a)=>xd(n.id,s,a),String,n.step);return vn(n.name,i,r,n.id)}return n.kind==="flag"?vn(n.name,null,Vt("input",{type:"checkbox",class:"g-switch",checked:!!t,"aria-label":n.name,"data-f":n.id,onchange:()=>e(!t)}),n.id):n.kind==="color"?vn(n.name,null,Vt("div",{class:"tm-colors"},...n.list.map(i=>bd(n.name,i,o0(i),n.colors[i],t,e))),n.id):vn(n.name,null,n.list.length>6?A0(n.name,n.list.map(_d),n.list.indexOf(t),i=>e(n.list[i])):$M(n.name,n.list.map(i=>[i,_d(i)]),t,e),n.id)}var vd=(n,t)=>{F.look={...F.look,[n]:t},bi()},hd=(n,t)=>{let[e,i]=ro(n,0,2,F.look[t],r=>vd(t,r));return vn(n,e,i)},Xc=(n,t)=>gn("g-btn tm-mix",()=>{let e=F.locks[F.kind]||{},i=t.map(r=>r.id).filter(r=>!e[r]&&!(e.design&&r===mi(F.kind))&&!(e.runes&&(r==="letters"||r==="shuffle")));i.length&&Rd(i)},{"data-f":"mix"},$n("dice"),"Shuffle "+n),ud=n=>/gem|rune|letter|cut|count|shuffle/i.test(n.id),qc=["handle","shaft","end","grip","wrap","grip2","low","worn","pommel","neck","fabric","sway"],n0=n=>n.kind==="color"||n.id==="finish",Yc=n=>ir(F.kind).controls.filter(n),dd=Pr.map(n=>n.id),i0=Math.max(...Pr.map(n=>Object.keys(nr(n.id)).length)),r0={Design(){let n=Object.entries(nr(F.kind)),t=Ui(F.kind,tn()),e=dd.indexOf(F.kind)/(dd.length-1)*100;return[Vt("div",{class:"tm-designs"},...n.map(([i,r],s)=>gn("tm-design",()=>YM(i),{...gi(i===t),"data-f":"d"+i},Vt("i",{style:`background-image:url(${Md}designs.webp);background-size:${i0*100}% ${dd.length*100}%;background-position:${s/(i0-1)*100}% ${e}%`}),Vt("span",{},r.name)))),vn("Keep this design",null,Vt("input",{type:"checkbox",class:"g-switch",checked:!!F.locks[F.kind]?.design,"aria-label":"Keep this design","data-f":"keep",onchange:i=>{let r=F.locks[F.kind]||={};i.target.checked?r.design=1:delete r.design,sr(),lo()}})),vn("Seed",null,Vt("input",{class:"g-input","aria-label":"Seed","data-f":"seed",value:tn().seed,maxlength:24,autocomplete:"off",spellcheck:"false",onchange:i=>{let r=i.target.value.trim()||jc();rr(),yd(),Fi[F.kind]=null,F.tools[F.kind]=eo(F.kind,r,th()),na(),xn(),bi()}}))]},Shape(){let n=Yc(t=>!n0(t)&&!ud(t)&&!qc.includes(t.id));return[Xc("shape",n),...n.map(Wc)]},Handle(){let n=Yc(t=>qc.includes(t.id)).sort((t,e)=>qc.indexOf(t.id)-qc.indexOf(e.id));return[Xc("handle",n),...n.map(Wc)]},Gem(){let n=Yc(ud),t=F.look,e=ro("Pulse speed",1,12,14-t.pace,i=>vd("pace",14-i),String,1);return[Xc(n.some(i=>i.id==="runes")?"gem and runes":"gem",n),...n.map(Wc),hd("Glow","glow"),vn("Glow color",null,e0("Glow color",t.tint,i=>{vd("tint",i),xn()})),hd("Glow pulse","breathe"),vn("Pulse speed",e[0],e[1])]},Colors(){let n=Yc(t=>n0(t)&&!ud(t));return[Xc("colors",n),...n.map(Wc),hd("Shading","shade")]},Effects(){let n=tn().effect,t=(a,o)=>{let l=tn();o||rr(),F.tools[F.kind]={...l,effect:{...l.effect,...a}},bi()},e=["none",...es[F.kind],...Gs.filter(a=>!es[F.kind].includes(a))],i=!F.look.particles||n.type==="none",r=ro("Strength",.4,2,n.strength,(a,o)=>t({strength:a},o)),s=ro("Speed",1,5,6-n.time,(a,o)=>t({time:6-a},o),String,1);return[vn("Effect",null,A0("Effect",e.map(_d),i?0:e.indexOf(n.type),a=>{a&&(F.look={...F.look,particles:!0}),t({type:e[a]}),xi(),xn()}),"effect"),...i?[]:[vn("Strength",r[0],r[1]),vn("Speed",s[0],s[1]),vn("Color",null,e0("Color",n.color,a=>{t({color:a}),xn()}))]]}},so=()=>Ue||!matchMedia("(max-width:860px)").matches,{pages:JM,deal:KM,turned:jM}=rm({el:Vt,round:Zn,root:ea,tab:()=>F.tab,on:so,calm:ih});function xn(){rh(we(".tm-side"),()=>{we(".tm-tabs").replaceChildren(...Object.keys(r0).map(e=>gn("",()=>{if(F.tab=e,delete JM[e],xn(),so())return;let i=we(".tm-body").getBoundingClientRect().top-we(".tm-tabs").getBoundingClientRect().bottom;i<0&&scrollBy(0,i)},{role:"tab","aria-selected":String(F.tab===e),"data-f":"tab"+e},e)));let n=we(".tm-body"),t=r0[F.tab]().filter(Boolean);ea.classList.toggle("is-paged",!!so()),n.replaceChildren(...t),we(".tm-dots").replaceChildren(),so()&&KM(n,t)})}var QM={diamond:"#35c9c0",netherite:"#4b4247",iron:"#b9bdc2",golden:"#f0b92c",stone:"#85878a",wooden:"#9a6a3c"},t2=n=>{let t=$n(wd[n.split("_")[1]]||"sword");return t.style.color=QM[n.split("_")[0]],t};function ss(){oo();let n=h0(),t=rs(),e=n!==F.at&&t[n],i=F.at&&n===F.at&&Zc(t[F.at])===Zc(ta()),r=i?["checkmark","In my pack",()=>Ir.open()]:F.at?["checkmark","Save changes",Vc]:e?["arrows_clockwise",`Swap with ${e.name||"it"}`,Vc]:["backpack","Add to my pack",Vc],s=Ue?[Zn("arrow_left","Back",()=>Ue.back(),{class:"g-btn g-btn--icon g-btn--lg"}),gn("g-btn g-btn--primary g-btn--lg",()=>{i||Vc(),Ue.next()},{"data-f":"go"},"Next")]:[gn("g-btn g-btn--ink g-btn--lg",r[2],{"data-f":"go"},$n(r[0]),Vt("span",{},r[1]))];rh(we(".tm-side"),()=>we(".tm-foot").replaceChildren(Vt("div",{class:"tm-slot"},Vt("span",{"aria-hidden":"true"},"Replaces"),Ou(Vt,"Replaces",Ks().map(([a,o])=>{let l=t[a]&&a!==F.at?t[a]:null;return{label:o,note:l?.name,pic:()=>t2(a)}}),Ks().findIndex(a=>a[0]===n),a=>{F.slot=Ks()[a][0],ss()},{cols:2,key:"slot"})),Vt("div",{class:"tm-go"},...s))),F.edit!==E0&&na()}function R0(){let n=location.hash.slice(1);return!n||Ue?!1:(history.replaceState(null,"",location.pathname+location.search),u0(n)?!0:ir(n)?(F.kind!==n&&(rr(),F.kind=n,ao()),ho(),!0):!1)}GM.replaceChildren(ea);var s0=0,C0=new ResizeObserver(()=>{let n=(so()?we(".tm-body"):we(".tm-side")).offsetHeight*1e4+we(".tm-side").offsetWidth;n!==s0&&(s0=n,Qc||xn())});C0.observe(we(".tm-side"));C0.observe(we(".tm-body"));Pt&&(new ResizeObserver(Jm).observe(co),Jm(),requestAnimationFrame(S0));var e2=new URLSearchParams(location.search).get("skin")==="1";(e2||Ue)&&(F.view="body");oo();R0()||ho();if(Pt){new IntersectionObserver(t=>{M0=t[t.length-1].isIntersecting,Pt.dirty=!0}).observe(co),Ad(F.view,!0);let n=()=>{F.view==="body"&&Td()};addEventListener("storage",n),addEventListener("pageshow",t=>{t.persisted&&n()})}addEventListener("hashchange",()=>{R0()&&Ir.close()});Ir.change=()=>{oo(),ss()};d0();window.PackShackMaker={S:F,get V(){return Pt},get idle(){return!js&&!Kc.length&&(!Ye||Ye===kn)&&!kn?.go},get shown(){return md},get slow(){return eh},item:ta,random:x0,dress:()=>Pt&&Td(),view:(n=F.view)=>Pt&&Ad(n,!0),again:()=>{ao(),sr(),ss()},open:n=>u0(n)};})();
